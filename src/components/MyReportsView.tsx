import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  Search,
  Share2,
  ThumbsUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ISSUE_STATUSES, PRIORITY_STYLES, STATUS_COLORS } from '../constants/belagavi';
import {
  translateCategory,
  translateDepartment,
  translatePriority,
  translateStatus,
} from '../constants/translations';
import { CategoryIcon } from './CategoryIcon';

export function MyReportsView() {
  const {
    reports,
    selectedReportId,
    setSelectedReportId,
    reportUpdates,
    firebaseUser,
    supportReport,
    supportedIds,
    t,
    language,
  } = useApp();

  const [searchId, setSearchId] = useState('');
  const [scope, setScope] = useState<'all' | 'mine'>('all');

  const dateLocale =
    language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : language === 'kn' ? 'kn-IN' : 'en-IN';

  const filteredList = useMemo(() => {
    const q = searchId.trim().toLowerCase();
    return reports.filter((r) => {
      if (scope === 'mine' && firebaseUser && r.userId !== firebaseUser.uid) return false;
      if (q) {
        return (
          r.trackingCode.toLowerCase().includes(q) ||
          r.title.toLowerCase().includes(q) ||
          r.locality.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [reports, scope, firebaseUser, searchId]);

  const activeReport = useMemo(() => {
    if (selectedReportId) {
      return reports.find((r) => r.reportId === selectedReportId) ?? filteredList[0] ?? null;
    }
    return filteredList[0] ?? null;
  }, [reports, selectedReportId, filteredList]);

  const updates = useMemo(() => {
    if (!activeReport) return [];
    const existing = reportUpdates[activeReport.reportId] ?? [];
    if (existing.length > 0) return existing;
    return [
      {
        updateId: `auto-${activeReport.reportId}`,
        reportId: activeReport.reportId,
        status: activeReport.status,
        comment:
          activeReport.officialRemarks ||
          `${t.complaintLoggedPrefix} ${activeReport.locality} (${activeReport.ward}).`,
        updatedBy: activeReport.userId,
        updatedByName: activeReport.reporterName,
        timestamp: activeReport.updatedAt,
      },
    ];
  }, [activeReport, reportUpdates, t.complaintLoggedPrefix]);

  const activeStepIndex = activeReport ? ISSUE_STATUSES.indexOf(activeReport.status) : 0;

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#202923] dark:text-[#EDF2EE]">
            {t.myReportsTitle}
          </h1>
          <p className="text-sm text-[#5B675F] dark:text-[#98A69D]">
            {t.myReportsSub}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-[#78847D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder={t.searchIdPlaceholder}
              aria-label={t.searchIdPlaceholder}
              className="pl-9 pr-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-white dark:bg-[#141E18] text-sm text-[#202923] dark:text-[#EDF2EE] w-64"
            />
          </div>
          {firebaseUser && (
            <div className="flex items-center p-1 rounded-lg bg-[#E6ECE8] dark:bg-[#16231B] text-xs font-medium">
              <button
                type="button"
                onClick={() => setScope('all')}
                className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                  scope === 'all'
                    ? 'bg-white dark:bg-[#111B15] text-[#1A241E] dark:text-[#ECF2EE] shadow-xs'
                    : 'text-[#4C5951] dark:text-[#9AA9A0]'
                }`}
              >
                {t.allTrackable}
              </button>
              <button
                type="button"
                onClick={() => setScope('mine')}
                className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                  scope === 'mine'
                    ? 'bg-white dark:bg-[#111B15] text-[#1A241E] dark:text-[#ECF2EE] shadow-xs'
                    : 'text-[#4C5951] dark:text-[#9AA9A0]'
                }`}
              >
                {t.submittedByMe}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left List */}
        <div className="lg:col-span-5 civic-surface rounded-xl divide-y divide-[#E8EEEA] dark:divide-[#1B2820] max-h-[680px] overflow-y-auto">
          {filteredList.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#78847D]">
              {t.noMatchingComplaints}
            </div>
          ) : (
            filteredList.map((r) => {
              const selected = activeReport?.reportId === r.reportId;
              return (
                <button
                  key={r.reportId}
                  type="button"
                  onClick={() => setSelectedReportId(r.reportId)}
                  className={`w-full p-4 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#EEF5F0] dark:bg-[#1B2B21]'
                      : 'hover:bg-[#F7F9F7] dark:hover:bg-[#18241C]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#146B45] dark:text-[#34D399] whitespace-nowrap">
                      {r.trackingCode}
                    </span>
                    <span className={`font-medium ${STATUS_COLORS[r.status].text}`}>
                      {translateStatus(language, r.status)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#202923] dark:text-[#EDF2EE] line-clamp-1">
                    {r.title}
                  </p>
                  <p className="mt-1 text-xs text-[#78847D] dark:text-[#98A69D]">
                    {r.locality}, {r.ward} · {translateCategory(language, r.category)}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detail & Vertical Progress Timeline */}
        <div className="lg:col-span-7">
          {!activeReport ? (
            <div className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-8 text-center text-sm text-[#78847D]">
              {t.selectComplaintPrompt}
            </div>
          ) : (
            <div className="civic-surface rounded-xl p-5 sm:p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#78847D]">
                    <span className="font-mono font-semibold text-[#146B45] dark:text-[#34D399] whitespace-nowrap">
                      {activeReport.trackingCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className={PRIORITY_STYLES[activeReport.priority]}>
                      {translatePriority(language, activeReport.priority)} {t.prioritySuffix}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeReport.isDemo ? t.demoBadge : t.liveBadge}</span>
                  </div>
                  <h2 className="mt-1.5 font-display text-xl font-bold text-[#202923] dark:text-[#EDF2EE]">
                    {activeReport.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => supportReport(activeReport)}
                    disabled={supportedIds.includes(activeReport.reportId)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] text-xs font-semibold text-[#146B45] dark:text-[#34D399] cursor-pointer"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span className="tabular-nums">
                      {supportedIds.includes(activeReport.reportId) ? t.confirmedAction : t.confirmAction} (
                      {activeReport.supportCount})
                    </span>
                  </button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `${t.whatsappAlertPrefix} (${activeReport.trackingCode}): ${activeReport.title} (${translateStatus(language, activeReport.status)})`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] text-xs font-medium text-[#4B5850] dark:text-[#A9B7AE]"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <p className="text-sm text-[#4B5850] dark:text-[#BCC8C0] leading-relaxed">
                {activeReport.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#F4F7F5] dark:bg-[#0C1410] p-4 rounded-xl">
                <div className="flex items-start gap-2">
                  <CategoryIcon category={activeReport.category} className="w-4 h-4 text-[#146B45] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[#78847D]">{t.categoryAndDept}</span>
                    <span className="font-semibold text-[#202923] dark:text-[#EDF2EE]">
                      {translateCategory(language, activeReport.category)} ·{' '}
                      {activeReport.assignedDepartment
                        ? translateDepartment(language, activeReport.assignedDepartment)
                        : t.pendingAssignment}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#146B45] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[#78847D]">{t.locationLabel}</span>
                    <span className="font-semibold text-[#202923] dark:text-[#EDF2EE]">
                      {activeReport.address}
                    </span>
                    <span className="block font-mono text-[11px] text-[#78847D] tabular-nums">
                      {activeReport.latitude.toFixed(5)}° N, {activeReport.longitude.toFixed(5)}° E
                    </span>
                  </div>
                </div>
              </div>

              {/* Photos */}
              {activeReport.imageUrls.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-[#78847D] mb-2">{t.submittedEvidence}</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {activeReport.imageUrls.map((url, idx) => (
                      <img
                        key={idx}
                        src={url}
                        alt={`${activeReport.title} ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-28 object-cover rounded-lg border border-[#E2E8E3] dark:border-[#243229]"
                      />
                    ))}
                  </div>
                </div>
              )}

              {activeReport.resolutionImageUrls && activeReport.resolutionImageUrls.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-[#146B45] dark:text-[#34D399] mb-2">
                    {t.officialResolutionPhotos}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {activeReport.resolutionImageUrls.map((url, idx) => (
                      <img
                        key={idx}
                        src={url}
                        alt={`${t.officialResolutionPhotos} ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-28 object-cover rounded-lg border border-[#20A66B]"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* 6-Stage Vertical Progress Timeline */}
              <div>
                <h3 className="font-display text-sm font-semibold text-[#202923] dark:text-[#EDF2EE] mb-3">
                  {t.officialResolutionProgress}
                </h3>
                <ol className="relative space-y-4 pl-6 before:content-[''] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-px before:bg-[#DCE5DF] dark:before:bg-[#243229]">
                  {ISSUE_STATUSES.map((st, index) => {
                    const completed = index <= activeStepIndex;
                    const isCurrent = index === activeStepIndex;
                    const logEntry = updates.find((u) => u.status === st);
                    return (
                      <li key={st} className="relative">
                        <span
                          className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center border ${
                            completed
                              ? 'bg-[#146B45] border-[#146B45] text-white'
                              : 'bg-white dark:bg-[#141E18] border-[#C9D3CC] dark:border-[#2C3E33] text-[#78847D]'
                          }`}
                        >
                          {completed ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )}
                        </span>
                        <div>
                          <p
                            className={`text-sm font-semibold ${
                              isCurrent
                                ? 'text-[#146B45] dark:text-[#34D399]'
                                : completed
                                ? 'text-[#202923] dark:text-[#EDF2EE]'
                                : 'text-[#78847D]'
                            }`}
                          >
                            {translateStatus(language, st)}
                          </p>
                          {logEntry && (
                            <p className="mt-0.5 text-xs text-[#5B675F] dark:text-[#98A69D]">
                              {logEntry.comment} —{' '}
                              <span className="font-mono">
                                {new Date(logEntry.timestamp).toLocaleDateString(dateLocale, {
                                  day: 'numeric',
                                  month: 'short',
                                })}
                              </span>
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
