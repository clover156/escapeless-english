import React, { useState } from 'react';
import { X, Copy, Check } from 'lucide-react';
import { LanguageMode } from '../types/curriculum';

interface LiveCoachingModalProps {
  isOpen: boolean;
  onClose: () => void;
  languageMode: LanguageMode;
  completedCount: number;
}

export const LiveCoachingModal: React.FC<LiveCoachingModalProps> = ({
  isOpen,
  onClose,
  languageMode,
  completedCount,
}) => {
  const [learnerName, setLearnerName] = useState('');
  const [trickySounds, setTrickySounds] = useState('name (/m/), live (/v/), years old (/z/)');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const messageDraft =
    languageMode === 'en'
      ? `Hi Escapeless! I'm ${learnerName || '[Your Name]'}. I've finished ${completedCount} lessons so far and would love to book a 1-on-1 weekend session to practice speaking and pronunciation. Parts I'd like extra help with: ${trickySounds}.`
      : `Chào Escapeless! Mình là ${learnerName || '[Tên của bạn]'}. Mình đã học xong ${completedCount} bài đầu tiên và muốn đăng ký buổi kèm 1-on-1 cuối tuần để sửa phát âm và tập nói cùng giáo viên. Phần mình muốn được chỉnh kỹ hơn: ${trickySounds}.`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(messageDraft);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="coaching-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs text-slate-500">
              Escapeless · {languageMode === 'en' ? '1-on-1 Live Coaching' : 'Kèm trực tiếp 1-on-1'}
            </div>
            <h2 id="coaching-modal-title" className="text-xl font-semibold text-slate-900">
              {languageMode === 'en'
                ? 'Weekend 1-on-1 Speaking & Pronunciation Session'
                : 'Buổi kèm 1-on-1 cuối tuần: Sửa phát âm & Tập nói'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          {languageMode === 'en'
            ? 'Study Days 1–5 comfortably at your own pace (about 20 minutes a day), then join a friendly 60-minute weekend session to fine-tune your pronunciation and practice real conversation together.'
            : 'Bạn cứ tự học thoải mái từ Ngày 1 đến Ngày 5 (mỗi ngày khoảng 20 phút), cuối tuần ghép thêm 1 buổi kèm 60 phút để giáo viên chỉnh khẩu hình, âm cuối và tập hội thoại trực tiếp cùng bạn.'}
        </p>

        <div className="space-y-3">
          <div>
            <label htmlFor="learner-name" className="block text-xs font-medium text-slate-700 mb-1">
              {languageMode === 'en' ? 'Your name' : 'Tên của bạn'}
            </label>
            <input
              id="learner-name"
              type="text"
              value={learnerName}
              onChange={(e) => setLearnerName(e.target.value)}
              placeholder={languageMode === 'en' ? 'e.g. Linh' : 'Ví dụ: Linh'}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#10A37F]"
            />
          </div>

          <div>
            <label htmlFor="tricky-sounds" className="block text-xs font-medium text-slate-700 mb-1">
              {languageMode === 'en'
                ? 'Sounds or parts you want feedback on'
                : 'Điểm bạn muốn được sửa kỹ nhất'}
            </label>
            <input
              id="tricky-sounds"
              type="text"
              value={trickySounds}
              onChange={(e) => setTrickySounds(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#10A37F]"
            />
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-700 leading-relaxed">
            {messageDraft}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg transition-colors"
          >
            {languageMode === 'en' ? 'Close' : 'Đóng'}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg transition-colors whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>{languageMode === 'en' ? 'Copied Message' : 'Đã chép tin nhắn mẫu'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>
                  {languageMode === 'en' ? 'Copy Booking Note' : 'Chép tin nhắn đăng ký'}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
