import React, { useState } from 'react';
import { CheckCircle2, Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useApp } from '../context/AppContext';

interface PWAInstallButtonProps {
  variant?: 'sidebar' | 'card';
}

export function PWAInstallButton({ variant = 'sidebar' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { t } = useApp();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    if (variant === 'card') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#146B45] dark:text-[#34D399]">
          <CheckCircle2 className="w-4 h-4" />
          <span>{t.pwaInstalledStatus}</span>
        </span>
      );
    }
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  // In sidebar mode, only render when native Chromium prompt or iOS Safari flow is available
  if (variant === 'sidebar' && !isInstallable && !isIOS) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={() => void handleClick()}
        className={
          variant === 'sidebar'
            ? 'w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-[#D4E2D8] dark:border-[#24362B] bg-[#F2F7F4] dark:bg-[#16231B] text-[#146B45] dark:text-[#34D399] hover:bg-[#E5F0E9] dark:hover:bg-[#1D2F24] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer'
            : 'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#146B45] hover:bg-[#105738] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer'
        }
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>{isIOS ? t.pwaInstallIosBtn : t.pwaInstallBtn}</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.pwaGuideTitle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#111B15] border border-[#DDE5DF] dark:border-[#1E2C23] p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#EAF4EE] dark:bg-[#17281E] text-[#146B45] dark:text-[#34D399] flex items-center justify-center shrink-0">
                  {isIOS ? <Share className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                </div>
                <h3 className="font-display text-base font-bold text-[#1A241E] dark:text-[#ECF2EE]">
                  {t.pwaGuideTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={t.closeBtn}
                className="p-1 rounded-md text-[#6B7870] hover:text-[#1A241E] dark:text-[#96A59B] dark:hover:text-[#ECF2EE] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs leading-relaxed text-[#4C5951] dark:text-[#A8B7AD]">
              {isIOS ? t.pwaGuideIosBody : t.pwaGuideDesktopBody}
            </p>
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full py-2 rounded-lg bg-[#146B45] hover:bg-[#105738] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {t.closeBtn}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
