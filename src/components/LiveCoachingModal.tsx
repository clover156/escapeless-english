import React, { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  X,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { LanguageMode } from '../types/curriculum';
import {
  submitCoachingRequestCloud,
  submitCoachingRequestDirect,
} from '../lib/firebase';

interface LiveCoachingModalProps {
  isOpen: boolean;
  onClose: () => void;
  languageMode: LanguageMode;
  completedCount: number;
  user: User | null;
  onSignIn: () => void;
}

const SCHEDULE_OPTIONS = [
  { id: 'flexible', vi: 'Linh hoạt (Admin gợi ý giờ)', en: 'Flexible (Admin suggests slot)' },
  { id: 'weekend', vi: 'Cuối tuần (Thứ 7 / Chủ nhật)', en: 'Weekend (Saturday / Sunday)' },
  { id: 'weekday-evening', vi: 'Buổi tối trong tuần', en: 'Weekday evenings' },
];

export const LiveCoachingModal: React.FC<LiveCoachingModalProps> = ({
  isOpen,
  onClose,
  languageMode,
  completedCount,
  user,
}) => {
  const [learnerName, setLearnerName] = useState('');
  const [contact, setContact] = useState('');
  const [scheduleId, setScheduleId] = useState('flexible');
  const [trickySounds, setTrickySounds] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    setSubmitted(false);
    if (user?.displayName && !learnerName) {
      setLearnerName(user.displayName);
    }
    if (user?.email && !contact) {
      setContact(user.email);
    }
  }, [isOpen, user?.displayName, user?.email, learnerName, contact]);

  if (!isOpen) return null;

  const selectedSchedule =
    SCHEDULE_OPTIONS.find((opt) => opt.id === scheduleId) || SCHEDULE_OPTIONS[0];
  const scheduleLabel = languageMode === 'en' ? selectedSchedule.en : selectedSchedule.vi;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanName = learnerName.trim();
    const cleanContact = contact.trim();
    if (!cleanName) {
      setErrorMsg(
        languageMode === 'en'
          ? 'Please enter your name so Admin knows who is booking.'
          : 'Vui lòng nhập tên của bạn để Admin tiện xưng hô nhé.'
      );
      return;
    }
    if (cleanContact.length < 3) {
      setErrorMsg(
        languageMode === 'en'
          ? 'Please enter your Zalo, phone number, or Gmail so Admin can confirm your slot.'
          : 'Vui lòng nhập Zalo, số điện thoại hoặc Gmail để Admin nhắn chốt lịch lại nhé.'
      );
      return;
    }

    setSubmitting(true);
    try {
      let saved = false;
      if (user && user.emailVerified) {
        try {
          await submitCoachingRequestCloud({
            uid: user.uid,
            learnerName: cleanName,
            contact: cleanContact,
            schedule: scheduleLabel,
            trickySounds: trickySounds.trim(),
            completedCount,
            languageMode,
          });
          saved = true;
        } catch {
          // Fall back to direct server inbox seamlessly
        }
      }

      if (!saved) {
        await submitCoachingRequestDirect({
          uid: user?.uid ?? null,
          learnerName: cleanName,
          contact: cleanContact,
          schedule: scheduleLabel,
          trickySounds: trickySounds.trim(),
          completedCount,
          languageMode,
        });
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error && err.message
          ? err.message
          : languageMode === 'en'
            ? 'Could not send your request right now. Please try again.'
            : 'Chưa gửi được đăng ký lúc này. Bạn kiểm tra mạng và thử lại nhé.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="coaching-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[92vh] overflow-y-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-[#0F766E] dark:text-emerald-400">
              Escapeless · {languageMode === 'en' ? '1-on-1 Coaching' : 'Kèm 1-on-1'}
            </div>
            <h2
              id="coaching-modal-title"
              className="text-xl font-bold text-slate-900 dark:text-white"
            >
              {languageMode === 'en'
                ? 'Book a 60-Min 1-on-1 Session'
                : 'Đặt lịch kèm 1-on-1 (60 phút)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {languageMode === 'en'
            ? 'Pick your preferred schedule and what you want to work on — Admin will reach out to confirm.'
            : 'Chọn khung giờ thuận tiện và phần bạn muốn sửa, Admin sẽ liên hệ xác nhận lịch.'}
        </p>

        {submitted ? (
          <div className="space-y-4">
            <div className="rounded-xl border p-4 space-y-2 bg-[#ECFDF5] dark:bg-emerald-950/40 border-[#A7F3D0] dark:border-emerald-800">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#059669] dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-sm">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {languageMode === 'en'
                      ? 'Request sent to Admin!'
                      : 'Đã gửi đăng ký tới Admin!'}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {languageMode === 'en'
                      ? `Admin has received your booking and will contact you via ${contact.trim()} to confirm your slot (${scheduleLabel}).`
                      : `Yêu cầu của bạn đã được gửi tới Admin. Admin sẽ liên hệ lại qua ${contact.trim()} để xác nhận lịch (${scheduleLabel}) sớm nhất nhé.`}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-xl transition-colors"
              >
                {languageMode === 'en' ? 'Done' : 'Xong'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="learner-name"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
                >
                  {languageMode === 'en' ? 'Your name *' : 'Tên của bạn *'}
                </label>
                <input
                  id="learner-name"
                  type="text"
                  required
                  maxLength={100}
                  value={learnerName}
                  onChange={(e) => setLearnerName(e.target.value)}
                  placeholder={languageMode === 'en' ? 'e.g. Linh' : 'Ví dụ: Linh'}
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-[#10A37F]"
                />
              </div>

              <div>
                <label
                  htmlFor="learner-contact"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
                >
                  {languageMode === 'en' ? 'Zalo / Phone / Gmail *' : 'Zalo / SĐT / Gmail *'}
                </label>
                <input
                  id="learner-contact"
                  type="text"
                  required
                  maxLength={160}
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={languageMode === 'en' ? 'Zalo, phone, or Gmail' : 'Số Zalo, SĐT hoặc Gmail'}
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-[#10A37F]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="coaching-schedule"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
              >
                {languageMode === 'en' ? 'Preferred schedule' : 'Khung giờ mong muốn'}
              </label>
              <select
                id="coaching-schedule"
                value={scheduleId}
                onChange={(e) => setScheduleId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-[#10A37F]"
              >
                {SCHEDULE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {languageMode === 'en' ? opt.en : opt.vi}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="tricky-sounds"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
              >
                {languageMode === 'en'
                  ? 'Sounds or speaking goals you want feedback on'
                  : 'Điểm bạn muốn được sửa kỹ nhất'}
              </label>
              <textarea
                id="tricky-sounds"
                rows={3}
                maxLength={500}
                value={trickySounds}
                onChange={(e) => setTrickySounds(e.target.value)}
                placeholder={
                  languageMode === 'en'
                    ? 'e.g. Ending sounds (/s/, /t/, /d/), word stress & natural speaking flow'
                    : 'Ví dụ: Âm cuối (/s/, /t/, /d/), nhấn âm & phản xạ nói tự nhiên'
                }
                className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-[#10A37F]"
              />
            </div>

            {errorMsg && (
              <div className="flex items-start gap-2 text-xs text-[#B91C1C] dark:text-rose-300 bg-[#FEF2F2] dark:bg-rose-950/50 border border-[#FECACA] dark:border-rose-800 rounded-xl px-3 py-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl transition-colors"
              >
                {languageMode === 'en' ? 'Close' : 'Đóng'}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] disabled:opacity-60 rounded-xl transition-colors whitespace-nowrap"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>{languageMode === 'en' ? 'Sending…' : 'Đang gửi…'}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>{languageMode === 'en' ? 'Send Request' : 'Gửi đăng ký'}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
