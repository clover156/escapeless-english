import React, { useState } from 'react';
import { Volume2, CheckCircle2, XCircle, RotateCcw, Loader2, AlertCircle } from 'lucide-react';
import { LanguageMode, ListeningQuizItem } from '../types/curriculum';
import { speakText } from '../utils/speech';

interface ListeningQuizProps {
  instruction: { vi: string; en: string };
  items: ListeningQuizItem[];
  languageMode: LanguageMode;
}

export const ListeningQuiz: React.FC<ListeningQuizProps> = ({
  instruction,
  items,
  languageMode,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const playSentence = (itemKey: string, text: string) => {
    setErrorMsg(null);
    setPlayingId(itemKey);
    speakText(text, {
      rate: 0.88,
      speaker: 'A',
      onLoading: () => setLoadingId(itemKey),
      onStart: () => setLoadingId(null),
      onEnd: () => {
        setLoadingId(null);
        setPlayingId(null);
      },
      onError: (msg) => {
        setLoadingId(null);
        setPlayingId(null);
        setErrorMsg(msg);
      },
    });
  };

  const getCorrectOption = (item: ListeningQuizItem): string => {
    if (typeof item.correctIndex === 'number') {
      return item.options[item.correctIndex] ?? '';
    }
    return item.targetWord ?? '';
  };

  const correctCount = items.filter(
    (item) => answers[String(item.id)] === getCorrectOption(item)
  ).length;
  const answeredCount = Object.keys(answers).length;
  const isWordRecognitionMode = items.every((item) => Boolean(item.audioText && item.targetWord));

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="text-xs text-slate-500">
            {languageMode === 'en'
              ? 'Listening Check · Listen first without peeking'
              : 'Bài nghe luyện tai · Thử nghe trước khi nhìn chữ'}
          </div>
          <h3 className="text-xl font-semibold text-slate-900">
            {isWordRecognitionMode
              ? languageMode === 'en'
                ? `Listen & Pick the Right Word (${items.length} Sentences)`
                : `Nghe và chọn đúng từ bạn nghe được (${items.length} câu)`
              : languageMode === 'en'
                ? `Quick Listening Check (${items.length} Questions)`
                : `Kiểm tra nghe hiểu nhanh (${items.length} câu)`}
          </h3>
          <p className="text-sm text-slate-600">
            {languageMode === 'en' ? instruction.en : instruction.vi}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {checked && (
            <span className="text-sm font-mono tabular-nums font-semibold text-slate-900">
              {correctCount}/{items.length}
            </span>
          )}
          {!checked ? (
            <button
              type="button"
              onClick={() => setChecked(true)}
              disabled={answeredCount === 0}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] disabled:bg-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {languageMode === 'en' ? 'Check Answers' : 'Xem kết quả'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setChecked(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{languageMode === 'en' ? 'Try Again' : 'Làm lại'}</span>
            </button>
          )}
        </div>
      </div>

      {errorMsg && (
        <div className="flex items-start gap-2 text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item, idx) => {
          const itemKey = String(item.id);
          const correctOpt = getCorrectOption(item);
          const picked = answers[itemKey];
          const isCorrect = picked === correctOpt;
          const isLoading = loadingId === itemKey;
          const numLabel = String(idx + 1).padStart(2, '0');

          return (
            <div
              key={itemKey}
              className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono tabular-nums font-semibold text-slate-500">
                  {languageMode === 'en' ? `Question ${numLabel}` : `Câu ${numLabel}`}
                </span>
                {item.audioText && (
                  <button
                    type="button"
                    onClick={() => playSentence(itemKey, item.audioText!)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                      playingId === itemKey
                        ? 'bg-[#10A37F] text-white border-[#10A37F]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-[#10A37F]'
                    }`}
                  >
                    {isLoading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {isLoading
                        ? languageMode === 'en'
                          ? 'Opening…'
                          : 'Đang mở…'
                        : languageMode === 'en'
                          ? 'Listen'
                          : 'Nghe'}
                    </span>
                  </button>
                )}
              </div>

              {item.question && (
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-slate-900 leading-snug">
                    {languageMode === 'en' ? item.question.en : item.question.vi}
                  </p>
                  {languageMode === 'bilingual' && (
                    <p className="text-xs text-slate-500">{item.question.en}</p>
                  )}
                </div>
              )}

              <div className={item.options.length === 4 && isWordRecognitionMode ? 'grid grid-cols-2 gap-2' : 'space-y-2'}>
                {item.options.map((opt) => {
                  const isSelected = picked === opt;
                  let btnClass =
                    'bg-white border-slate-200 text-slate-700 hover:border-slate-400';
                  if (checked) {
                    if (opt === correctOpt) {
                      btnClass = 'bg-[#ECFDF5] border-[#047857] text-[#065F46] font-semibold';
                    } else if (isSelected && opt !== correctOpt) {
                      btnClass = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B] font-semibold';
                    }
                  } else if (isSelected) {
                    btnClass = 'bg-[#ECFDF5] border-[#10A37F] text-[#065F46] font-semibold';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={checked}
                      onClick={() => setAnswers((prev) => ({ ...prev, [itemKey]: opt }))}
                      className={`w-full px-3 py-2 text-xs rounded-lg border text-left transition-colors ${btnClass}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {checked && (
                <div className="flex items-start gap-2 text-xs pt-1">
                  {isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                  )}
                  <span className="text-slate-700 font-medium leading-relaxed">
                    {item.explanation
                      ? languageMode === 'en'
                        ? item.explanation.en
                        : item.explanation.vi
                      : item.audioText || correctOpt}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
