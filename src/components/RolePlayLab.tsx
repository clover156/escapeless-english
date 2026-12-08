import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Square,
  Volume2,
  Eye,
  EyeOff,
  Users,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { LanguageMode, RolePlayLine } from '../types/curriculum';
import {
  fetchDialogueAudioUrl,
  getPartnerVoice,
  getSelectedVoice,
  prefetchSpeech,
  speakText,
  stopSpeaking,
} from '../utils/speech';

interface RolePlayLabProps {
  scenario: { vi: string; en: string };
  partnerName: string;
  learnerRole: string;
  lines: RolePlayLine[];
  languageMode: LanguageMode;
  lessonId: string;
}

export const RolePlayLab: React.FC<RolePlayLabProps> = ({
  scenario,
  partnerName,
  lines,
  languageMode,
  lessonId,
}) => {
  const [mode, setMode] = useState<'listen' | 'roleplay'>('roleplay');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [userTimeLeft, setUserTimeLeft] = useState<number>(0);
  const [userTimeTotal, setUserTimeTotal] = useState<number>(0);
  const [showScriptHints, setShowScriptHints] = useState(true);
  const [fullModelUrl, setFullModelUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const cancelRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setFullModelUrl(null);
    setErrorMsg(null);
    return () => {
      stopSession();
    };
  }, [lessonId]);

  const stopSession = () => {
    cancelRef.current = true;
    stopSpeaking();
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
    setIsLoadingAudio(false);
    setActiveIdx(null);
    setUserTimeLeft(0);
    setUserTimeTotal(0);
  };

  const playFullNaturalDialogue = async () => {
    stopSession();
    setErrorMsg(null);
    setIsLoadingAudio(true);
    try {
      const voiceA = getSelectedVoice();
      const voiceB = getPartnerVoice(voiceA);
      const url = await fetchDialogueAudioUrl({
        lines: lines.map((l) => ({ speaker: l.speaker, text: l.textEn })),
        voiceA,
        voiceB,
      });
      setFullModelUrl(url);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to generate 2-voice dialogue.'
      );
    } finally {
      setIsLoadingAudio(false);
    }
  };

  const startRolePlay = () => {
    stopSession();
    setMode('roleplay');
    setErrorMsg(null);
    cancelRef.current = false;
    setIsPlaying(true);

    const runLine = (idx: number) => {
      if (cancelRef.current || idx >= lines.length) {
        setIsPlaying(false);
        setIsLoadingAudio(false);
        setActiveIdx(null);
        setUserTimeLeft(0);
        setUserTimeTotal(0);
        return;
      }

      const line = lines[idx];
      setActiveIdx(idx);

      // Prefetch Sarah's next upcoming line while the learner is speaking Role B
      if (line.speaker === 'B') {
        const nextPartnerLine = lines[idx + 1];
        if (nextPartnerLine && nextPartnerLine.speaker === 'A') {
          prefetchSpeech(nextPartnerLine.textEn, { speaker: 'A', pace: 'natural' });
        }

        const waitSec = line.pauseForUserSec ?? 6;
        setUserTimeTotal(waitSec);
        let remaining = waitSec;
        setUserTimeLeft(remaining);

        timerRef.current = window.setInterval(() => {
          if (cancelRef.current) {
            if (timerRef.current) window.clearInterval(timerRef.current);
            return;
          }
          remaining = Math.max(0, +(remaining - 0.1).toFixed(1));
          setUserTimeLeft(remaining);
          if (remaining <= 0) {
            if (timerRef.current) {
              window.clearInterval(timerRef.current);
              timerRef.current = null;
            }
            runLine(idx + 1);
          }
        }, 100);
        return;
      }

      // Speak Sarah's line with natural AI voice
      setUserTimeLeft(0);
      setUserTimeTotal(0);
      speakText(line.textEn, {
        rate: 0.94,
        speaker: 'A',
        onLoading: () => {
          if (!cancelRef.current) setIsLoadingAudio(true);
        },
        onStart: () => {
          if (!cancelRef.current) setIsLoadingAudio(false);
        },
        onEnd: () => {
          if (cancelRef.current) return;
          setIsLoadingAudio(false);
          window.setTimeout(() => {
            if (!cancelRef.current) runLine(idx + 1);
          }, 450);
        },
        onError: (msg) => {
          setIsPlaying(false);
          setIsLoadingAudio(false);
          setActiveIdx(null);
          setErrorMsg(msg);
        },
      });
    };

    runLine(0);
  };

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            <span>
              {languageMode === 'en'
                ? `Everyday Conversation · Practice with ${partnerName}`
                : `Hội thoại thực tế · Tập nói cùng ${partnerName}`}
            </span>
          </div>
          <h3 className="text-xl font-semibold text-slate-900">
            {languageMode === 'en'
              ? 'Role-Play: Meeting a New Colleague'
              : 'Đóng vai: Làm quen với đồng nghiệp mới'}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {languageMode === 'en' ? scenario.en : scenario.vi}
          </p>
        </div>

        {/* Mode Segmented Control */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
          <button
            type="button"
            onClick={() => {
              stopSession();
              setMode('listen');
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              mode === 'listen'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {languageMode === 'en' ? 'Listen 2-Voice Model' : 'Nghe mẫu 2 giọng'}
          </button>
          <button
            type="button"
            onClick={() => {
              stopSession();
              setMode('roleplay');
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              mode === 'roleplay'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {languageMode === 'en' ? 'You Play Role B' : 'Bạn đóng vai B'}
          </button>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {mode === 'listen' ? (
              <button
                type="button"
                onClick={playFullNaturalDialogue}
                disabled={isLoadingAudio}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {isLoadingAudio ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
                <span>
                  {isLoadingAudio
                    ? languageMode === 'en'
                      ? 'Opening conversation…'
                      : 'Đang mở đoạn hội thoại…'
                    : languageMode === 'en'
                      ? 'Listen to Full Conversation'
                      : 'Nghe trọn đoạn hội thoại mẫu'}
                </span>
              </button>
            ) : !isPlaying ? (
              <button
                type="button"
                onClick={startRolePlay}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>
                  {languageMode === 'en'
                    ? 'Start Role-Play (You Reply as B)'
                    : 'Bắt đầu tập nói (Bạn đóng vai B)'}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={stopSession}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Square className="w-4 h-4 fill-current" />
                <span>{languageMode === 'en' ? 'Stop' : 'Dừng lại'}</span>
              </button>
            )}

            {mode === 'roleplay' && (
              <button
                type="button"
                onClick={() => setShowScriptHints((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {showScriptHints ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>
                  {showScriptHints
                    ? languageMode === 'en'
                      ? 'Hide My Lines (Challenge)'
                      : 'Ẩn lời của mình (Tự phản xạ)'
                    : languageMode === 'en'
                      ? 'Show My Lines'
                      : 'Hiện gợi ý câu trả lời'}
                </span>
              </button>
            )}
          </div>

          {isPlaying && activeIdx !== null && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono tabular-nums text-slate-600">
              {isLoadingAudio && <Loader2 className="w-3.5 h-3.5 animate-spin text-[#10A37F]" />}
              {isLoadingAudio
                ? languageMode === 'en'
                  ? 'Getting ready…'
                  : 'Đang chuẩn bị…'
                : userTimeLeft > 0
                  ? languageMode === 'en'
                    ? `Your turn to reply · ${userTimeLeft.toFixed(1)}s`
                    : `Đến lượt bạn trả lời nhé · ${userTimeLeft.toFixed(1)}s`
                  : `${lines[activeIdx].roleName} ${languageMode === 'en' ? 'is speaking…' : 'đang nói…'}`}
            </span>
          )}
        </div>

        {mode === 'listen' && fullModelUrl && (
          <audio
            key={fullModelUrl}
            controls
            playsInline
            preload="metadata"
            src={fullModelUrl}
            className="w-full h-10"
          />
        )}

        {errorMsg && (
          <div className="flex items-start gap-2 text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Dialogue Script Cards */}
      <div className="space-y-3">
        {lines.map((line, idx) => {
          const isActive = activeIdx === idx;
          const isUserTurn = mode === 'roleplay' && line.speaker === 'B';
          const hideAnswer = isUserTurn && !showScriptHints;

          return (
            <div
              key={line.id}
              className={`rounded-xl border p-4 transition-colors ${
                isActive
                  ? isUserTurn
                    ? 'bg-[#EFF6FF] border-[#93C5FD]'
                    : 'bg-slate-100 border-slate-300'
                  : line.speaker === 'B'
                    ? 'bg-slate-50/70 border-slate-200 ml-0 md:ml-8'
                    : 'bg-white border-slate-200 mr-0 md:mr-8'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-800">{line.roleName}</span>
                    {isActive && isUserTurn && userTimeLeft > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums font-semibold text-[#1D4ED8]">
                          {languageMode === 'en'
                            ? `Speak now (${userTimeLeft.toFixed(1)}s)`
                            : `Nói ngay (${userTimeLeft.toFixed(1)}s)`}
                        </span>
                      </>
                    )}
                  </div>

                  {hideAnswer ? (
                    <p className="text-sm italic text-slate-500">
                      {languageMode === 'en'
                        ? `Speak your response aloud (${line.hintEn || 'use your own details'})`
                        : `Tự trả lời bằng thông tin thật của bạn (${line.textVi})`}
                    </p>
                  ) : (
                    <>
                      <p className="text-base font-semibold text-slate-900">{line.textEn}</p>
                      {languageMode !== 'en' && (
                        <p className="text-sm text-slate-600">{line.textVi}</p>
                      )}
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    speakText(line.textEn, {
                      rate: 0.94,
                      speaker: line.speaker,
                      onError: (msg) => setErrorMsg(msg),
                    })
                  }
                  aria-label={`Listen to ${line.roleName}`}
                  className="p-2 text-slate-500 hover:text-[#1D4ED8] hover:bg-white rounded-lg transition-colors shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {isActive && isUserTurn && userTimeTotal > 0 && (
                <div className="mt-3 w-full h-1.5 bg-blue-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1D4ED8] transition-all duration-100"
                    style={{ width: `${Math.max(0, (userTimeLeft / userTimeTotal) * 100)}%` }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
