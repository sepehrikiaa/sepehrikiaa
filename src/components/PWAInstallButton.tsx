import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types';

interface PWAInstallButtonProps {
  language: Language;
  label: string;
  compact?: boolean;
  fullWidth?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  language,
  label,
  compact = false,
  fullWidth = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
          fullWidth ? 'w-full px-4 py-2.5 text-sm' : compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-xs'
        } bg-emerald-600 hover:bg-emerald-500 text-white`}
      >
        {isIOS ? <Smartphone className="w-4 h-4 shrink-0" /> : <Download className="w-4 h-4 shrink-0" />}
        <span>{label}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-2xl animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {language === 'fa'
                  ? 'نصب Sepehrikia VPN روی گوشی'
                  : language === 'ja'
                  ? 'スマートフォンへのインストール'
                  : 'Install Sepehrikia VPN on Mobile'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="min-w-[36px] min-h-[36px] rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {language === 'fa' ? (
              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>
                  <strong className="text-slate-900 dark:text-white">اندروید (Chrome / Firefox / Edge):</strong>{' '}
                  منوی سه‌نقطه مرورگر را بزنید و گزینه <strong>Install app</strong> یا <strong>Add to Home screen</strong> را انتخاب کنید.
                </p>
                <p>
                  <strong className="text-slate-900 dark:text-white">آیفون و آیپد (Safari):</strong>{' '}
                  دکمه <strong>Share</strong> را بزنید و گزینه <strong>Add to Home Screen</strong> را انتخاب کنید.
                </p>
              </div>
            ) : language === 'ja' ? (
              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>
                  <strong className="text-slate-900 dark:text-white">Android (Chrome / Firefox):</strong>{' '}
                  ブラウザ右上のメニューから <strong>「ホーム画面に追加」</strong> または <strong>「アプリをインストール」</strong> を選択してください。
                </p>
                <p>
                  <strong className="text-slate-900 dark:text-white">iPhone / iPad (Safari):</strong>{' '}
                  共有ボタンをタップし、<strong>「ホーム画面に追加」</strong> を選択してください。
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>
                  <strong className="text-slate-900 dark:text-white">Android (Chrome / Firefox / Edge):</strong>{' '}
                  Open the browser menu and tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                </p>
                <p>
                  <strong className="text-slate-900 dark:text-white">iPhone / iPad (Safari):</strong>{' '}
                  Tap <strong>Share</strong> in the Safari toolbar, then select <strong>Add to Home Screen</strong>.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full min-h-[44px] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {language === 'fa' ? 'متوجه شدم' : language === 'ja' ? '閉じる' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
