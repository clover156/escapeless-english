import React, { useMemo, useState } from 'react';
import { Check, Coffee, Copy, Shuffle, X } from 'lucide-react';
import { LanguageMode } from '../types/curriculum';

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
  languageMode: LanguageMode;
}

const BANK_ID = 'MB';
const BANK_NAME = 'MB Bank (Ngân hàng Quân đội)';
const ACCOUNT_NO = '7815060708';
const ACCOUNT_NAME = 'VO THI THU THAO';

interface FunnyMemo {
  bankText: string;
  previewVi: string;
  previewEn: string;
}

const FUNNY_MEMOS: FunnyMemo[] = [
  {
    bankText: 'Chuc nguoi chuyen khoan noi tieng Anh nhu gio',
    previewVi: 'Chúc người chuyển khoản nói tiếng Anh như gió 🌪️',
    previewEn: 'Wishing the sender fluent English like the wind 🌪️',
  },
  {
    bankText: 'Moi admin ly ca phe chong buon ngu',
    previewVi: 'Mời admin ly cà phê chống buồn ngủ ☕',
    previewEn: 'Buying the creator a coffee to stay awake ☕',
  },
  {
    bankText: 'Chuc minh som dat B2 khong can Google Dich',
    previewVi: 'Chúc mình sớm đạt B2 không cần Google Dịch 🚀',
    previewEn: 'May I hit B2 soon without Google Translate 🚀',
  },
  {
    bankText: 'Chuc nguoi donate som tang luong gap doi',
    previewVi: 'Chúc người donate sớm tăng lương gấp đôi 💸',
    previewEn: 'Wishing the donor a 2x salary raise soon 💸',
  },
  {
    bankText: 'Moi admin ly tra sua full topping',
    previewVi: 'Mời admin ly trà sữa full topping 🧋',
    previewEn: 'Treating the creator to a milk tea with full toppings 🧋',
  },
  {
    bankText: 'Chuc ban hoc dau nho do khong quen am cuoi',
    previewVi: 'Chúc bạn học đâu nhớ đó, không bao giờ quên âm cuối 😄',
    previewEn: 'May every word stick and every ending sound stay crisp 😄',
  },
  {
    bankText: 'Tiep suc web free chay muot nhu giong Ava',
    previewVi: 'Tiếp sức web free chạy mượt như giọng Ava 🎧',
    previewEn: 'Fueling this free app to stay as smooth as Ava’s voice 🎧',
  },
  {
    bankText: 'Chuc nguoi gui mo mieng la chuan giong ban xu',
    previewVi: 'Chúc người gửi mở miệng là chuẩn giọng bản xứ 🎙️',
    previewEn: 'May you sound like a natural speaker every time you talk 🎙️',
  },
  {
    bankText: 'Moi admin ly tra da cho mat long',
    previewVi: 'Mời admin ly trà đá cho mát lòng 🧊',
    previewEn: 'A refreshing iced tea for the creator 🧊',
  },
  {
    bankText: 'Cam on web free chuc admin mai vui ve',
    previewVi: 'Cảm ơn web free, chúc admin mãi vui vẻ 💚',
    previewEn: 'Thank you for the free app — stay happy always 💚',
  },
  {
    bankText: 'Moi ca phe chuc som tu tin phong van tieng Anh',
    previewVi: 'Mời cà phê — chúc sớm tự tin phỏng vấn tiếng Anh ✨',
    previewEn: 'Wishing myself confidence for my next English interview ✨',
  },
  {
    bankText: 'Chuc nguoi chuyen khoan giu streak 365 ngay',
    previewVi: 'Chúc người chuyển khoản giữ streak 365 ngày 🔥',
    previewEn: 'Wishing the sender a 365-day learning streak 🔥',
  },
];

const QUICK_AMOUNTS = [
  { value: 0, labelVi: 'Nhập tự chọn', labelEn: 'Any amount' },
  { value: 15000, labelVi: '15k · Trà đá', labelEn: '15k · Iced Tea' },
  { value: 30000, labelVi: '30k · Cà phê', labelEn: '30k · Coffee' },
  { value: 50000, labelVi: '50k · Trà sữa', labelEn: '50k · Milk Tea' },
];

export const DonateModal: React.FC<DonateModalProps> = ({ isOpen, onClose, languageMode }) => {
  const [memoIdx, setMemoIdx] = useState<number>(() =>
    Math.floor(Math.random() * FUNNY_MEMOS.length)
  );
  const [customMemo, setCustomMemo] = useState<string>('');
  const [amount, setAmount] = useState<number>(0);
  const [copiedField, setCopiedField] = useState<'account' | 'memo' | null>(null);
  const [qrFallback, setQrFallback] = useState<boolean>(false);

  const activeMemoObj = FUNNY_MEMOS[memoIdx % FUNNY_MEMOS.length];
  const effectiveBankMemo = (customMemo.trim() || activeMemoObj.bankText).slice(0, 80);

  const vietQrUrl = useMemo(() => {
    const params = new URLSearchParams({
      addInfo: effectiveBankMemo,
      accountName: ACCOUNT_NAME,
    });
    if (amount > 0) {
      params.set('amount', String(amount));
    }
    return `https://img.vietqr.io/image/${BANK_ID}-${ACCOUNT_NO}-compact2.png?${params.toString()}`;
  }, [effectiveBankMemo, amount]);

  if (!isOpen) return null;

  const handleRandomMemo = () => {
    setCustomMemo('');
    setQrFallback(false);
    setMemoIdx((prev) => {
      let next = Math.floor(Math.random() * FUNNY_MEMOS.length);
      if (next === prev) next = (prev + 1) % FUNNY_MEMOS.length;
      return next;
    });
  };

  const handleCopy = async (text: string, field: 'account' | 'memo') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 bg-[#FFFBEB]/80 dark:bg-amber-950/30">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#92400E] dark:text-amber-300">
              <Coffee className="w-3.5 h-3.5" />
              <span>
                {languageMode === 'en' ? '100% Free Forever' : 'Web học miễn phí 100%'}
              </span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {languageMode === 'en' ? 'Buy the Creator a Coffee ☕' : 'Mời Admin ly cà phê tiếp sức ☕'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {languageMode === 'en'
              ? 'Escapeless English is completely free for everyone. If it helps you speak English more confidently each day, feel free to buy me a coffee — or just generate a funny blessing note for fun!'
              : 'Escapeless English hoàn toàn miễn phí cho mọi người tự học. Nếu web giúp bạn tự tin mở miệng nói tiếng Anh mỗi ngày, bạn có thể mời Admin ly cà phê — bấm nút bên dưới để tạo lời chúc chuyển khoản siêu vui nhé!'}
          </p>

          {/* Optional quick amount pills */}
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {languageMode === 'en' ? 'Choose a coffee treat (optional):' : 'Chọn ly nước mời (không bắt buộc):'}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {QUICK_AMOUNTS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setAmount(opt.value);
                    setQrFallback(false);
                  }}
                  className={`px-2.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                    amount === opt.value
                      ? 'bg-[#10A37F] border-[#10A37F] text-white'
                      : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#10A37F]'
                  }`}
                >
                  {languageMode === 'en' ? opt.labelEn : opt.labelVi}
                </button>
              ))}
            </div>
          </div>

          {/* Funny Random Transfer Memo Generator */}
          <div className="bg-[#FFFBEB]/80 dark:bg-amber-950/30 border border-[#FDE68A] dark:border-amber-800 rounded-xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#B45309] dark:text-amber-300">
                {languageMode === 'en'
                  ? 'Lucky / Funny Transfer Note'
                  : 'Nội dung chuyển khoản / Lời chúc vui'}
              </span>
              <button
                type="button"
                onClick={handleRandomMemo}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[#047857] dark:text-emerald-300 bg-white dark:bg-slate-900 border border-[#A7F3D0] dark:border-emerald-800 hover:bg-[#ECFDF5] dark:hover:bg-emerald-950/60 rounded-lg transition-colors"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>{languageMode === 'en' ? 'Randomize' : 'Đổi câu vui'}</span>
              </button>
            </div>

            {!customMemo && (
              <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                “{languageMode === 'en' ? activeMemoObj.previewEn : activeMemoObj.previewVi}”
              </p>
            )}

            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={customMemo}
                onChange={(e) => {
                  setCustomMemo(e.target.value);
                  setQrFallback(false);
                }}
                placeholder={activeMemoObj.bankText}
                maxLength={80}
                className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:border-[#10A37F]"
              />
              <button
                type="button"
                onClick={() => handleCopy(effectiveBankMemo, 'memo')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg shrink-0"
              >
                {copiedField === 'memo' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#10A37F]" />
                    <span className="text-[#047857] dark:text-emerald-400">OK</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{languageMode === 'en' ? 'Copy' : 'Chép'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* QR Code + Bank Details */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <div className="sm:col-span-6 flex flex-col items-center">
              <img
                src={qrFallback ? '/assets/donate-qr.jpg' : vietQrUrl}
                alt="VietQR MB Bank VO THI THU THAO 7815060708"
                onError={() => setQrFallback(true)}
                className="w-full max-w-[210px] rounded-xl border border-slate-200 bg-white shadow-xs"
              />
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-2 text-center">
                {languageMode === 'en'
                  ? 'Scan with any VN banking app (auto-fills note)'
                  : 'Quét bằng app ngân hàng (tự điền sẵn lời chúc)'}
              </span>
            </div>

            <div className="sm:col-span-6 space-y-3 text-xs">
              <div className="space-y-0.5">
                <div className="text-slate-500 dark:text-slate-400">
                  {languageMode === 'en' ? 'Bank' : 'Ngân hàng'}
                </div>
                <div className="font-bold text-slate-900 dark:text-white">{BANK_NAME}</div>
              </div>

              <div className="space-y-0.5">
                <div className="text-slate-500 dark:text-slate-400">
                  {languageMode === 'en' ? 'Account Holder' : 'Chủ tài khoản'}
                </div>
                <div className="font-bold text-slate-900 dark:text-white">{ACCOUNT_NAME}</div>
              </div>

              <div className="space-y-1">
                <div className="text-slate-500 dark:text-slate-400">
                  {languageMode === 'en' ? 'Account Number' : 'Số tài khoản'}
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-[#047857] dark:text-emerald-400 tracking-wide">
                    {ACCOUNT_NO}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(ACCOUNT_NO, 'account')}
                    className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#10A37F] rounded-md"
                  >
                    {copiedField === 'account' ? (
                      <>
                        <Check className="w-3 h-3 text-[#10A37F]" />
                        <span className="text-[#047857] dark:text-emerald-400">
                          {languageMode === 'en' ? 'Copied' : 'Đã chép'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>{languageMode === 'en' ? 'Copy' : 'Chép'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Coffee className="w-3.5 h-3.5 text-[#10A37F] shrink-0" />
                <span>
                  {languageMode === 'en'
                    ? 'Thank you for keeping this project alive!'
                    : 'Cảm ơn bạn đã tiếp thêm động lực cho dự án!'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
