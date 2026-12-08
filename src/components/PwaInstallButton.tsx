import React, { useEffect, useState } from 'react';
import { Download, Share, PlusSquare, Smartphone, X } from 'lucide-react';
import { LanguageMode } from '../types/curriculum';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface PwaInstallButtonProps {
  languageMode: LanguageMode;
}

function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function isIosDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const iOS = /iPad|iPhone|iPod/.test(ua);
  const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  return iOS || iPadOS;
}

export const PwaInstallButton: React.FC<PwaInstallButtonProps> = ({ languageMode }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState<boolean>(() => isStandaloneMode());
  const [showIosGuide, setShowIosGuide] = useState(false);

  const ios = isIosDevice();

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  if (installed) return null;
  if (!deferredPrompt && !ios) return null;

  const handleClick = async () => {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          setInstalled(true);
        }
        setDeferredPrompt(null);
      } catch {
        // ignore prompt errors
      }
      return;
    }
    if (ios) {
      setShowIosGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs font-semibold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] hover:bg-[#D1FAE5] rounded-lg transition-colors whitespace-nowrap shrink-0"
      >
        {ios ? <Smartphone className="w-3.5 h-3.5 shrink-0" /> : <Download className="w-3.5 h-3.5 shrink-0" />}
        <span>
          {ios
            ? languageMode === 'en'
              ? 'Add to iPhone/iPad'
              : 'Cài lên iPhone/iPad'
            : languageMode === 'en'
              ? 'Install App'
              : 'Cài App'}
        </span>
      </button>

      {showIosGuide && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowIosGuide(false)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#10A37F]">
                  {languageMode === 'en' ? 'Install as App (PWA)' : 'Cài ra màn hình chính như App'}
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  {languageMode === 'en'
                    ? 'Add Escapeless to iPhone / iPad'
                    : 'Cài Escapeless lên iPhone / iPad'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowIosGuide(false)}
                aria-label="Close"
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ol className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-3">
                <Share className="w-5 h-5 text-[#10A37F] shrink-0 mt-0.5" />
                <span>
                  {languageMode === 'en'
                    ? '1. Tap the Share icon at the bottom (iPhone) or top-right (iPad) in Safari.'
                    : '1. Mở trang bằng Safari rồi bấm biểu tượng Chia sẻ (Share) ở cạnh dưới (iPhone) hoặc góc trên (iPad).'}
                </span>
              </li>
              <li className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-3">
                <PlusSquare className="w-5 h-5 text-[#10A37F] shrink-0 mt-0.5" />
                <span>
                  {languageMode === 'en'
                    ? '2. Scroll down and tap “Add to Home Screen”, then tap “Add”.'
                    : '2. Cuộn xuống chọn “Thêm vào MH chính” (Add to Home Screen), sau đó bấm “Thêm”.'}
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIosGuide(false)}
              className="w-full py-2.5 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg transition-colors"
            >
              {languageMode === 'en' ? 'Got it' : 'Đã hiểu'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
