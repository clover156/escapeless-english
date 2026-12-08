import React, { useMemo, useState } from 'react';
import {
  Award,
  BookMarked,
  CheckCircle2,
  Flame,
  Layers,
  RotateCcw,
  Trash2,
  Volume2,
} from 'lucide-react';
import { LanguageMode } from '../types/curriculum';
import { EarnedBadge, SavedVocabWord, SrsRating } from '../utils/learningState';
import { speakText } from '../utils/speech';

interface VocabNotebookProps {
  languageMode: LanguageMode;
  savedWords: SavedVocabWord[];
  badges: EarnedBadge[];
  streak: number;
  onReviewWord: (wordId: string, rating: SrsRating) => void;
  onRemoveWord: (wordId: string) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenCheckpoint?: () => void;
}

export const VocabNotebook: React.FC<VocabNotebookProps> = ({
  languageMode,
  savedWords,
  badges,
  streak,
  onReviewWord,
  onRemoveWord,
  onOpenLesson,
  onOpenCheckpoint,
}) => {
  const [tab, setTab] = useState<'list' | 'srs' | 'badges'>('list');
  const [filter, setFilter] = useState<'all' | 'due' | 'mastered'>('all');
  const [srsIdx, setSrsIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const now = Date.now();
  const dueWords = useMemo(
    () => savedWords.filter((w) => !w.nextReviewAt || w.nextReviewAt <= now),
    [savedWords, now]
  );
  const masteredCount = useMemo(
    () => savedWords.filter((w) => w.mastered).length,
    [savedWords]
  );

  const filteredWords = useMemo(() => {
    if (filter === 'due') return dueWords;
    if (filter === 'mastered') return savedWords.filter((w) => w.mastered);
    return savedWords;
  }, [savedWords, dueWords, filter]);

  const srsDeck = dueWords.length > 0 ? dueWords : savedWords;
  const activeCard = srsDeck.length > 0 ? srsDeck[srsIdx % srsDeck.length] : null;

  const handleRate = (rating: SrsRating) => {
    if (!activeCard) return;
    onReviewWord(activeCard.id, rating);
    setFlipped(false);
    setSrsIdx((i) => (srsDeck.length > 1 ? (i + 1) % srsDeck.length : 0));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[#10A37F]">
            {languageMode === 'en'
              ? 'Synced across Phone, iPad & Laptop'
              : 'Đồng bộ đám mây giữa Điện thoại, iPad & Máy tính'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {languageMode === 'en' ? 'My Wordbook & CEFR Badges' : 'Sổ từ của tôi & Huy hiệu CEFR'}
          </h1>
          <p className="text-sm text-slate-600">
            {languageMode === 'en'
              ? 'Save tricky words right inside any lesson and review them with Spaced Repetition (SRS) flashcards.'
              : 'Lưu từ khó ngay trong từng bài học và ôn lật thẻ SRS thông minh để nhớ lâu.'}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309] font-semibold">
            <Flame className="w-3.5 h-3.5" />
            <span>
              {streak} {languageMode === 'en' ? 'day streak' : 'ngày liên tiếp'}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] font-semibold">
            <Award className="w-3.5 h-3.5" />
            <span>
              {badges.length} {languageMode === 'en' ? 'badges' : 'huy hiệu'}
            </span>
          </span>
        </div>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        {[
          {
            id: 'list' as const,
            icon: BookMarked,
            vi: `Danh sách từ (${savedWords.length})`,
            en: `Saved Words (${savedWords.length})`,
          },
          {
            id: 'srs' as const,
            icon: Layers,
            vi: `Ôn lật thẻ SRS (${dueWords.length} cần ôn)`,
            en: `SRS Flashcards (${dueWords.length} due)`,
          },
          {
            id: 'badges' as const,
            icon: Award,
            vi: `Huy hiệu CEFR (${badges.length})`,
            en: `CEFR Badges (${badges.length})`,
          },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setFlipped(false);
                setSrsIdx(0);
              }}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                active
                  ? 'bg-slate-900 border-slate-900 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{languageMode === 'en' ? t.en : t.vi}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Saved Word List */}
      {tab === 'list' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {[
                { id: 'all' as const, vi: `Tất cả (${savedWords.length})`, en: `All (${savedWords.length})` },
                { id: 'due' as const, vi: `Cần ôn (${dueWords.length})`, en: `Due (${dueWords.length})` },
                { id: 'mastered' as const, vi: `Đã thuộc (${masteredCount})`, en: `Mastered (${masteredCount})` },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
                    filter === f.id
                      ? 'bg-[#ECFDF5] border-[#10A37F] text-[#047857]'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {languageMode === 'en' ? f.en : f.vi}
                </button>
              ))}
            </div>

            {savedWords.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setTab('srs');
                  setFlipped(false);
                  setSrsIdx(0);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg transition-colors"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{languageMode === 'en' ? 'Start SRS Review' : 'Ôn lật thẻ ngay'}</span>
              </button>
            )}
          </div>

          {filteredWords.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-800">
                {languageMode === 'en'
                  ? 'No saved words here yet.'
                  : 'Chưa có từ nào trong mục này.'}
              </p>
              <p className="text-xs text-slate-500">
                {languageMode === 'en'
                  ? 'Tap the Bookmark icon on any vocabulary card inside a lesson to save it to your Wordbook.'
                  : 'Khi học bài, bạn bấm nút Lưu (dấu trang) ở bất kỳ từ vựng nào để gom vào Sổ từ nhé.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredWords.map((w) => (
                <div
                  key={w.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold text-slate-900">{w.word}</span>
                        {w.mastered && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#047857] text-xs font-medium">
                            <CheckCircle2 className="w-3 h-3" />
                            {languageMode === 'en' ? 'Mastered' : 'Đã thuộc'}
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-mono text-[#0D8A6B]">{w.ipa}</div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakText(w.word, { rate: 1.0, speaker: 'A' })}
                        aria-label={`Listen to ${w.word}`}
                        className="p-2 text-slate-600 hover:text-[#0D8A6B] bg-slate-50 hover:bg-[#ECFDF5] border border-slate-200 rounded-lg"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveWord(w.id)}
                        aria-label={`Remove ${w.word}`}
                        className="p-2 text-slate-400 hover:text-[#DC2626] bg-slate-50 border border-slate-200 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-sm font-medium text-slate-700">{w.meaningVi}</p>

                  {w.exampleEn && (
                    <div className="pt-2.5 border-t border-slate-100 flex items-start justify-between gap-2 text-xs">
                      <div className="space-y-0.5">
                        <p className="text-slate-800 font-medium">{w.exampleEn}</p>
                        {w.exampleVi && <p className="text-slate-500">{w.exampleVi}</p>}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenLesson(w.lessonId)}
                        className="text-xs font-medium text-[#10A37F] hover:underline whitespace-nowrap shrink-0"
                      >
                        {languageMode === 'en' ? `Week ${w.weekNumber}` : `Tuần ${w.weekNumber}`}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: SRS Flashcard Review */}
      {tab === 'srs' && (
        <div className="max-w-xl mx-auto space-y-5">
          {!activeCard ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-800">
                {languageMode === 'en'
                  ? 'Save a few words from your lessons to start SRS flashcards!'
                  : 'Hãy lưu vài từ khó trong bài học để bắt đầu ôn lật thẻ SRS nhé!'}
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  {dueWords.length > 0
                    ? languageMode === 'en'
                      ? `${dueWords.length} cards due for review`
                      : `Còn ${dueWords.length} thẻ cần ôn hôm nay`
                    : languageMode === 'en'
                      ? 'All caught up! Practicing full deck'
                      : 'Bạn đã ôn hết thẻ đến hạn · Đang ôn lại toàn bộ sổ từ'}
                </span>
                <span className="font-mono tabular-nums">
                  {(srsIdx % srsDeck.length) + 1}/{srsDeck.length}
                </span>
              </div>

              <div
                onClick={() => setFlipped((f) => !f)}
                className="cursor-pointer bg-white border-2 border-slate-200 hover:border-[#10A37F] rounded-2xl p-8 min-h-[260px] flex flex-col items-center justify-center text-center gap-4 transition-all shadow-xs"
              >
                <div className="space-y-1.5">
                  <div className="text-3xl font-bold text-slate-900">{activeCard.word}</div>
                  <div className="text-sm font-mono text-[#0D8A6B]">{activeCard.ipa}</div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakText(activeCard.word, { rate: 0.95, speaker: 'A' });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#047857] bg-[#ECFDF5] hover:bg-[#D1FAE5] rounded-full"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{languageMode === 'en' ? 'Listen' : 'Nghe phát âm'}</span>
                </button>

                {flipped ? (
                  <div className="pt-4 border-t border-slate-100 w-full space-y-2">
                    <p className="text-base font-semibold text-slate-800">{activeCard.meaningVi}</p>
                    {activeCard.exampleEn && (
                      <p className="text-sm text-slate-600">“{activeCard.exampleEn}”</p>
                    )}
                    {activeCard.exampleVi && (
                      <p className="text-xs text-slate-500">{activeCard.exampleVi}</p>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 pt-2">
                    {languageMode === 'en'
                      ? 'Tap the card to reveal meaning & example'
                      : 'Chạm vào thẻ để lật xem nghĩa và câu ví dụ'}
                  </p>
                )}
              </div>

              {flipped && (
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleRate('again')}
                    className="py-3 px-3 text-xs font-semibold text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] hover:bg-[#FEE2E2] rounded-xl transition-colors"
                  >
                    <div>{languageMode === 'en' ? 'Again' : 'Chưa nhớ'}</div>
                    <div className="text-xs font-normal opacity-80">10p</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('good')}
                    className="py-3 px-3 text-xs font-semibold text-[#B45309] bg-[#FFFBEB] border border-[#FDE68A] hover:bg-[#FEF3C7] rounded-xl transition-colors"
                  >
                    <div>{languageMode === 'en' ? 'Good' : 'Hơi nhớ'}</div>
                    <div className="text-xs font-normal opacity-80">
                      {activeCard.intervalDays < 1 ? '1d' : `${Math.min(30, Math.round(activeCard.intervalDays * 2))}d`}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('easy')}
                    className="py-3 px-3 text-xs font-semibold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] hover:bg-[#D1FAE5] rounded-xl transition-colors"
                  >
                    <div>{languageMode === 'en' ? 'Mastered' : 'Đã thuộc'}</div>
                    <div className="text-xs font-normal opacity-80">
                      {activeCard.intervalDays < 1 ? '4d' : `${Math.min(60, Math.round(activeCard.intervalDays * 2.5))}d`}
                    </div>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* TAB 3: CEFR Checkpoint Badges */}
      {tab === 'badges' && (
        <div className="space-y-4">
          {badges.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
              <Award className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-800">
                {languageMode === 'en'
                  ? 'No CEFR Checkpoint badges earned yet'
                  : 'Bạn chưa mở khóa huy hiệu Checkpoint CEFR nào'}
              </p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {languageMode === 'en'
                  ? 'Score 8/10 or higher on any timed 8-minute CEFR Checkpoint exam (Weeks 12–286) to earn and sync your badge.'
                  : 'Đạt từ 8/10 trở lên ở bất kỳ bài thi thử mốc Checkpoint 8 phút nào (Tuần 12 – Tuần 286) để nhận huy hiệu và đồng bộ lên tài khoản.'}
              </p>
              {onOpenCheckpoint && (
                <button
                  type="button"
                  onClick={onOpenCheckpoint}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{languageMode === 'en' ? 'Take a Checkpoint Exam' : 'Thi thử Checkpoint ngay'}</span>
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {badges.map((b) => (
                <div
                  key={b.id}
                  className="bg-white border-2 border-[#A7F3D0] rounded-2xl p-5 space-y-2.5 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#047857] text-xs font-bold">
                      <Award className="w-3.5 h-3.5" />
                      {b.code}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#10A37F]">
                      {b.bestScore}/{b.total}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {languageMode === 'en' ? b.titleEn : b.titleVi}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {languageMode === 'en' ? `Milestone: Week ${b.weekNumber}` : `Mốc hoàn thành: Tuần ${b.weekNumber}`}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
