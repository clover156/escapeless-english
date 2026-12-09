import React, { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  X,
  Copy,
  Check,
  Send,
  Mail,
  Loader2,
  CheckCircle2,
  AlertCircle,
  LogIn,
} from 'lucide-react';
import { LanguageMode } from '../types/curriculum';
import { submitCoachingRequestCloud } from '../lib/firebase';

interface LiveCoachingModalProps {
  isOpen: boolean;
  onClose: () => void;
  languageMode: LanguageMode;
  completedCount: number;
  user: User | null;
  onSignIn: () => void;
}

const SCHEDULE_OPTIONS = [
  { id: 'sat-morning', vi: 'Thứ 7 · Buổi sáng (8:00–11:30)', en: 'Saturday Morning (8:00–11:30)' },
  { id: 'sat-afternoon', vi: 'Thứ 7 · Buổi chiều / tối', en: 'Saturday Afternoon / Evening' },
  { id: 'sun-morning', vi: 'Chủ nhật · Buổi sáng (8:00–11:30)', en: 'Sunday Morning (8:00–11:30)' },
  { id: 'sun-afternoon', vi: 'Chủ nhật · Buổi chiều / tối', en: 'Sunday Afternoon / Evening' },
  { id: 'flexible', vi: 'Cuối tuần linh hoạt (Admin gợi ý giờ)', en: 'Flexible Weekend (Admin suggests slot)' },
];

const ADMIN_DIRECT_EMAIL = 'vothithuthao15677@gmail.com';

export const LiveCoachingModal: React.FC<LiveCoachingModalProps> = ({
  isOpen,
  onClose,
  languageMode,
  completedCount,
  user,
  onSignIn,
}) => {
  const [learnerName, setLearnerName] = useState('');
  const [contact, setContact] = useState('');
  const [scheduleId, setScheduleId] = useState('flexible');
  const [trickySounds, setTrickySounds] = useState('Âm cuối (/s/, /t/, /d/), nhấn âm & phản xạ nói tự nhiên');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{
    savedToCloud: boolean;
    emailedAdmin: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    setSubmittedInfo(null);
    if (user?.displayName && !learnerName) {
      setLearnerName(user.displayName);
    }
    if (user?.email && !contact) {
      setContact(user.email);
    }
  }, [isOpen, user?.displayName, user?.email, learnerName, contact]);

  useEffect(() => {
    if (languageMode === 'en' && trickySounds.startsWith('Âm cuối')) {
      setTrickySounds('Ending sounds (/s/, /t/, /d/), word stress & natural speaking flow');
    } else if (languageMode !== 'en' && trickySounds.startsWith('Ending sounds')) {
      setTrickySounds('Âm cuối (/s/, /t/, /d/), nhấn âm & phản xạ nói tự nhiên');
    }
  }, [languageMode, trickySounds]);

  if (!isOpen) return null;

  const selectedSchedule =
    SCHEDULE_OPTIONS.find((opt) => opt.id === scheduleId) || SCHEDULE_OPTIONS[4];
  const scheduleLabel = languageMode === 'en' ? selectedSchedule.en : selectedSchedule.vi;

  const messageDraft =
    languageMode === 'en'
      ? `Hi Escapeless! I'm ${learnerName.trim() || '[Your Name]'} (${contact.trim() || '[Email / Zalo]'}). I've finished ${completedCount} lessons so far and would love to book a 1-on-1 weekend coaching session (${scheduleLabel}). Focus areas: ${trickySounds.trim() || 'Speaking & pronunciation'}.`
      : `Chào Escapeless! Mình là ${learnerName.trim() || '[Tên của bạn]'} (Liên hệ: ${contact.trim() || '[Email / Zalo]'}). Mình đã hoàn thành ${completedCount} bài học và muốn đăng ký buổi kèm 1-on-1 cuối tuần (${scheduleLabel}). Phần muốn được chỉnh kỹ: ${trickySounds.trim() || 'Phát âm & tập nói'}.`;

  const mailtoSubject = encodeURIComponent(
    `[Escapeless 1-on-1] ${learnerName.trim() || 'Học viên'} đăng ký buổi kèm cuối tuần`
  );
  const mailtoBody = encodeURIComponent(messageDraft);
  const mailtoHref = `mailto:${ADMIN_DIRECT_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(messageDraft);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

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
          ? 'Please enter your Email, Zalo, or phone number so Admin can confirm your slot.'
          : 'Vui lòng nhập Email, Zalo hoặc số điện thoại để Admin gửi lịch học lại nhé.'
      );
      return;
    }

    setSubmitting(true);
    let savedToCloud = false;
    let emailedAdmin = false;

    try {
      // 1. Save directly to Firestore Admin Inbox if learner is signed in with verified Google account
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
          savedToCloud = true;
        } catch {
          // Non-fatal: still attempt email delivery below
        }
      }

      // 2. Trigger backend email notification to Admin (with 15s weak-network timeout)
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 15000);
      try {
        const res = await fetch('/api/coaching-request', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            learnerName: cleanName,
            contact: cleanContact,
            schedule: scheduleLabel,
            trickySounds: trickySounds.trim(),
            completedCount,
            languageMode,
          }),
          signal: controller.signal,
        });
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          emailed?: boolean;
          error?: string;
        };
        if (res.status === 429) {
          setErrorMsg(
            data.error ||
              (languageMode === 'en'
                ? 'Too many requests in a short time. Please wait a few minutes.'
                : 'Bạn gửi hơi nhanh, vui lòng đợi vài phút rồi thử lại nhé.')
          );
          return;
        }
        if (res.ok && data.emailed === true) {
          emailedAdmin = true;
        }
      } catch {
        // Network issue or timeout — still show helpful status if saved to Firestore or offer mailto
      } finally {
        window.clearTimeout(timeoutId);
      }

      if (!savedToCloud && !emailedAdmin) {
        setSubmittedInfo({ savedToCloud: false, emailedAdmin: false });
      } else {
        setSubmittedInfo({ savedToCloud, emailedAdmin });
      }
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
              Escapeless · {languageMode === 'en' ? '1-on-1 Live Coaching' : 'Kèm trực tiếp 1-on-1'}
            </div>
            <h2
              id="coaching-modal-title"
              className="text-xl font-bold text-slate-900 dark:text-white"
            >
              {languageMode === 'en'
                ? 'Weekend 1-on-1 Speaking & Pronunciation Session'
                : 'Đăng ký kèm 1-on-1 cuối tuần: Sửa phát âm & Tập nói'}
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
            ? 'Study Days 1–5 at your own pace, then book a friendly 60-minute weekend session to fine-tune pronunciation, ending sounds, and real conversation directly with Admin.'
            : 'Bạn tự học thoải mái từ Ngày 1 đến Ngày 5, cuối tuần đặt lịch 1 buổi kèm 60 phút để Admin chỉnh khẩu hình, âm cuối và tập hội thoại trực tiếp cùng bạn.'}
        </p>

        {submittedInfo ? (
          <div className="space-y-4">
            <div
              className={`rounded-xl border p-4 space-y-2 ${
                submittedInfo.savedToCloud || submittedInfo.emailedAdmin
                  ? 'bg-[#ECFDF5] dark:bg-emerald-950/40 border-[#A7F3D0] dark:border-emerald-800'
                  : 'bg-[#FFFBEB] dark:bg-amber-950/40 border-[#FDE68A] dark:border-amber-800'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {submittedInfo.savedToCloud || submittedInfo.emailedAdmin ? (
                  <CheckCircle2 className="w-5 h-5 text-[#059669] dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-[#D97706] dark:text-amber-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1 text-sm">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {submittedInfo.emailedAdmin && submittedInfo.savedToCloud
                      ? languageMode === 'en'
                        ? 'Request sent to Admin email & dashboard!'
                        : 'Đã gửi yêu cầu tới Email & Hộp thư Admin!'
                      : submittedInfo.emailedAdmin
                        ? languageMode === 'en'
                          ? 'Request emailed directly to Admin!'
                          : 'Đã gửi email đăng ký trực tiếp cho Admin!'
                        : submittedInfo.savedToCloud
                          ? languageMode === 'en'
                            ? 'Request saved to Admin Dashboard inbox!'
                            : 'Đã gửi yêu cầu vào Hộp thư Quản trị của Admin!'
                          : languageMode === 'en'
                            ? 'Your draft is ready — send via email below or sign in to send directly.'
                            : 'Bản đăng ký đã sẵn sàng — bấm gửi nhanh qua Email bên dưới hoặc đăng nhập Google để gửi thẳng vào Hộp thư Admin.'}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {submittedInfo.savedToCloud || submittedInfo.emailedAdmin
                      ? languageMode === 'en'
                        ? `Admin will reach back via ${contact.trim()} to confirm your ${scheduleLabel} slot.`
                        : `Admin sẽ liên hệ lại qua ${contact.trim()} để xác nhận khung giờ (${scheduleLabel}) sớm nhất nhé.`
                      : languageMode === 'en'
                        ? 'Instant email push is not enabled on this server yet, so you can open your Email app in 1 tap or copy the message below.'
                        : 'Máy chủ chưa bật gửi email tự động nên bạn có thể bấm nút Mở ứng dụng Email (đã điền sẵn nội dung) hoặc Đăng nhập Google để gửi thẳng vào hệ thống Admin.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-xl transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>
                  {languageMode === 'en' ? 'Open Email App (Pre-filled)' : 'Mở ứng dụng Email gửi ngay'}
                </span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#10A37F]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>
                  {copied
                    ? languageMode === 'en'
                      ? 'Copied'
                      : 'Đã chép'
                    : languageMode === 'en'
                      ? 'Copy text'
                      : 'Chép nội dung'}
                </span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="ml-auto px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl transition-colors"
              >
                {languageMode === 'en' ? 'Done' : 'Đóng'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {!user && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs text-slate-600 dark:text-slate-300">
                <span>
                  {languageMode === 'en'
                    ? 'Sign in with Google so your booking also saves in Admin Dashboard.'
                    : 'Đăng nhập Google để yêu cầu lưu thẳng vào Hộp thư Admin & tự điền email.'}
                </span>
                <button
                  type="button"
                  onClick={onSignIn}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg transition-colors whitespace-nowrap"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{languageMode === 'en' ? 'Sign in with Google' : 'Đăng nhập Google'}</span>
                </button>
              </div>
            )}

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
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-[#10A37F]"
                />
              </div>

              <div>
                <label
                  htmlFor="learner-contact"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
                >
                  {languageMode === 'en' ? 'Email / Zalo / Phone *' : 'Email / Zalo / SĐT *'}
                </label>
                <input
                  id="learner-contact"
                  type="text"
                  required
                  maxLength={160}
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={languageMode === 'en' ? 'you@gmail.com or Zalo' : 'Email hoặc số Zalo'}
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-[#10A37F]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="coaching-schedule"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
              >
                {languageMode === 'en' ? 'Preferred weekend slot' : 'Khung giờ cuối tuần mong muốn'}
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
                rows={2}
                maxLength={500}
                value={trickySounds}
                onChange={(e) => setTrickySounds(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-[#10A37F]"
              />
            </div>

            {errorMsg && (
              <div className="text-xs text-[#B91C1C] dark:text-rose-300 bg-[#FEF2F2] dark:bg-rose-950/50 border border-[#FECACA] dark:border-rose-800 rounded-xl px-3 py-2">
                {errorMsg}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-2">
                <a
                  href={mailtoHref}
                  title={
                    languageMode === 'en'
                      ? 'Or send via your Email app'
                      : 'Hoặc gửi trực tiếp qua ứng dụng Email'
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-xl transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-xl transition-colors"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#10A37F]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? (languageMode === 'en' ? 'Copied' : 'Đã chép') : languageMode === 'en' ? 'Copy' : 'Chép'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl transition-colors"
                >
                  {languageMode === 'en' ? 'Close' : 'Đóng'}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] disabled:opacity-60 rounded-xl transition-colors whitespace-nowrap"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{languageMode === 'en' ? 'Sending…' : 'Đang gửi…'}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>
                        {languageMode === 'en' ? 'Send Request to Admin' : 'Gửi yêu cầu cho Admin'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
