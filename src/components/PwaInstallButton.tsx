import React, { useState } from 'react';
import {
  Download,
  Share,
  PlusSquare,
  MonitorDown,
  MoreVertical,
  WifiOff,
  X,
} from 'lucide-react';
import { LanguageMode } from '../types/curriculum';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PwaInstallButtonProps {
  languageMode: LanguageMode;
}

export const PwaInstallButton: React.FC<PwaInstallButtonProps> = ({ languageMode }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  // Suppress automatically once the app is already running as an installed PWA
  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        title={
          languageMode === 'en'
            ? 'Install Escapeless English as an app on your device'
            : 'Cài Escapeless English thành ứng dụng trên máy tính hoặc điện thoại'
        }
        className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-[#047857] dark:text-emerald-300 bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-800 hover:bg-[#D1FAE5] dark:hover:bg-emerald-900/60 rounded-xl transition-colors whitespace-nowrap shrink-0"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>{languageMode === 'en' ? 'Install App' : 'Cài App'}</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/pwa-192x192.png"
                  alt="Escapeless English"
                  className="w-11 h-11 rounded-xl shrink-0 border border-slate-200 dark:border-slate-700"
                />
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold text-[#10A37F] dark:text-emerald-400">
                    {languageMode === 'en' ? 'Install App (PWA)' : 'Cài như ứng dụng (PWA)'}
                  </span>
                  <h3
                    id="pwa-install-guide-title"
                    className="text-base font-bold text-slate-900 dark:text-white"
                  >
                    {isIOS
                      ? languageMode === 'en'
                        ? 'Add Escapeless to iPhone / iPad'
                        : 'Cài Escapeless lên iPhone / iPad'
                      : languageMode === 'en'
                        ? 'Install Escapeless on Your Device'
                        : 'Cài Escapeless lên máy của bạn'}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close"
                className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {languageMode === 'en'
                ? 'Open Escapeless in its own clean window with one tap—faster daily practice without browser tabs.'
                : 'Mở Escapeless thành cửa sổ riêng ngay trên màn hình chính chỉ với 1 chạm, học nhanh hơn không vướng tab trình duyệt.'}
            </p>

            {isIOS ? (
              <ol className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                <li className="flex items-start gap-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3">
                  <Share className="w-5 h-5 text-[#10A37F] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {languageMode === 'en'
                      ? '1. Open this page in Safari and tap the Share icon in the toolbar.'
                      : '1. Mở trang bằng Safari rồi bấm biểu tượng Chia sẻ (Share) ở cạnh dưới (iPhone) hoặc góc trên (iPad).'}
                  </span>
                </li>
                <li className="flex items-start gap-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3">
                  <PlusSquare className="w-5 h-5 text-[#10A37F] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {languageMode === 'en'
                      ? '2. Scroll down, tap “Add to Home Screen”, then tap “Add”.'
                      : '2. Cuộn xuống chọn “Thêm vào MH chính” (Add to Home Screen), rồi bấm “Thêm”.'}
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                <li className="flex items-start gap-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3">
                  <MonitorDown className="w-5 h-5 text-[#10A37F] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {languageMode === 'en'
                      ? '1. Open the published link directly in Chrome or Edge and click the Install icon on the right side of the address bar.'
                      : '1. Mở trực tiếp đường dẫn trang web bằng Chrome hoặc Edge, sau đó bấm biểu tượng Cài đặt (màn hình có mũi tên xuống) ở góc phải thanh địa chỉ.'}
                  </span>
                </li>
                <li className="flex items-start gap-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3">
                  <MoreVertical className="w-5 h-5 text-[#10A37F] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {languageMode === 'en'
                      ? '2. Or open the browser menu (⋮) → “Cast, save, and share” → “Install Escapeless English”.'
                      : '2. Hoặc bấm menu trình duyệt (⋮) → “Lưu và chia sẻ” / “Thêm vào màn hình chính” → chọn “Cài đặt Escapeless English”.'}
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full py-2.5 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-xl transition-colors"
            >
              {languageMode === 'en' ? 'Got it' : 'Đã hiểu'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC<{ languageMode: LanguageMode }> = ({ languageMode }) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>
        {languageMode === 'en'
          ? 'Offline Mode — Cached lessons remain available.'
          : 'Đang ngoại tuyến — Các bài đã tải vẫn học được bình thường.'}
      </span>
    </div>
  );
};
