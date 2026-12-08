import React, { useState } from 'react';
import { MapPin, ThumbsUp, ArrowUpRight, Share2 } from 'lucide-react';
import { CivicReport } from '../types/civic';
import { PRIORITY_STYLES, STATUS_COLORS } from '../constants/belagavi';
import { translateCategory, translatePriority, translateStatus } from '../constants/translations';
import { useApp } from '../context/AppContext';
import { CategoryIcon } from './CategoryIcon';

interface ReportCardProps {
  report: CivicReport;
  onOpen: (reportId: string) => void;
  onSupport?: (report: CivicReport) => void;
  isSupported?: boolean;
  compact?: boolean;
}

export function ReportCard({
  report,
  onOpen,
  onSupport,
  isSupported = false,
  compact = false,
}: ReportCardProps) {
  const { language, t } = useApp();
  const [imgError, setImgError] = useState(false);

  const statusStyle = STATUS_COLORS[report.status];
  const dateLocale =
    language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : language === 'kn' ? 'kn-IN' : 'en-IN';
  const dateLabel = new Date(report.createdAt).toLocaleDateString(dateLocale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const statusText = translateStatus(language, report.status);
  const categoryText = translateCategory(language, report.category);
  const priorityText = translatePriority(language, report.priority);

  const handleWhatsAppShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `${t.whatsappAlertPrefix} (${report.trackingCode}): ${report.title} — ${report.locality} (${report.ward}). ${t.statusLabel}: ${statusText}.`;
    const href = `https://wa.me/?text=${encodeURIComponent(text)}`;
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const hasPhoto = Boolean(report.imageUrls && report.imageUrls.length > 0 && !imgError);

  return (
    <article className="group civic-surface rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#AEC2B5] dark:hover:border-[#32493B]">
      <div className="p-4 flex gap-3.5 sm:gap-4">
        {!compact && (
          <div className="w-22 h-20 sm:w-26 sm:h-24 rounded-lg overflow-hidden shrink-0 bg-[#EAF3ED] dark:bg-[#16251C] flex items-center justify-center">
            {hasPhoto ? (
              <img
                src={report.imageUrls[0]}
                alt={report.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-[#146B45] dark:text-[#34D399] p-2 text-center">
                <CategoryIcon category={report.category} className="w-6 h-6" />
              </div>
            )}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11.5px] text-[#6B7870] dark:text-[#8E9E94]">
            <span className="font-mono tabular-nums font-semibold text-[#1A241E] dark:text-[#DCE6DF] whitespace-nowrap shrink-0">
              {report.trackingCode}
            </span>
            <span className="flex items-center gap-1.5 shrink-0">
              {report.isDemo && <span>{t.demoTag}</span>}
              {report.isDemo && <span aria-hidden="true">·</span>}
              <span className={`font-semibold ${statusStyle.text}`}>{statusText}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpen(report.reportId)}
            className="mt-1.5 text-left w-full cursor-pointer"
          >
            <h3 className="font-display text-sm sm:text-[15px] font-semibold text-[#1A241E] dark:text-[#ECF2EE] group-hover:text-[#146B45] dark:group-hover:text-[#34D399] line-clamp-2 leading-snug transition-colors">
              {report.title}
            </h3>
          </button>

          {!compact && (
            <p className="mt-1 text-xs text-[#4C5951] dark:text-[#9AA9A0] line-clamp-2 leading-relaxed">
              {report.description}
            </p>
          )}

          <div className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11.5px] text-[#6B7870] dark:text-[#8E9E94]">
            <span className="inline-flex items-center gap-1 text-[#3E4C44] dark:text-[#B8C6BD]">
              <CategoryIcon category={report.category} className="w-3.5 h-3.5 text-[#146B45] dark:text-[#34D399]" />
              {categoryText}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {report.locality}, {report.ward}
            </span>
            <span aria-hidden="true">·</span>
            <span className={PRIORITY_STYLES[report.priority]}>{priorityText}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{dateLabel}</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#F8FAF8]/80 dark:bg-[#0E1712]/60 border-t border-[#E8EEEA] dark:border-[#1B2820] flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2.5">
          {onSupport && (
            <button
              type="button"
              onClick={() => onSupport(report)}
              disabled={isSupported}
              aria-pressed={isSupported}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSupported
                  ? 'bg-[#EAF3ED] dark:bg-[#18291F] text-[#146B45] dark:text-[#34D399]'
                  : 'text-[#445249] dark:text-[#A4B3A9] hover:bg-[#EAF3ED] dark:hover:bg-[#18291F] hover:text-[#146B45] dark:hover:text-[#34D399]'
              }`}
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span className="tabular-nums">
                {isSupported ? t.confirmedAction : t.confirmAction} ({report.supportCount})
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={handleWhatsAppShare}
            aria-label={`${t.shareAction} ${report.trackingCode}`}
            className="inline-flex items-center gap-1 text-[#6B7870] dark:text-[#8E9E94] hover:text-[#146B45] dark:hover:text-[#34D399] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{t.shareAction}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpen(report.reportId)}
          className="inline-flex items-center gap-1 font-semibold text-[#146B45] dark:text-[#34D399] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{t.trackDetails}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
}
