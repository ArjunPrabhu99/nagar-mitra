import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Construction,
  Droplets,
  FileWarning,
  Lightbulb,
  MapPin,
  Navigation,
  Plus,
  Trash2,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BELAGAVI_CENTER } from '../constants/belagavi';
import { translateCategory, translateStatus } from '../constants/translations';
import { calculateDashboardStats, haversineDistanceKm } from '../utils/civicLogic';
import { CategoryIcon } from './CategoryIcon';
import { ReportCard } from './ReportCard';

const HERO_IMAGE_URL = '/src/assets/images/belagavi_civic_hero_1796702454541.jpg';

export function DashboardView() {
  const {
    reports,
    t,
    language,
    openReportDetail,
    startReportWithCategory,
    setActiveTab,
    supportReport,
    supportedIds,
  } = useApp();

  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsNoticeKey, setGpsNoticeKey] = useState<'unavailable' | 'declined' | null>(null);
  const [gpsCoordsLabel, setGpsCoordsLabel] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const stats = useMemo(() => calculateDashboardStats(reports), [reports]);

  const recentReports = useMemo(() => reports.slice(0, 4), [reports]);

  const nearbyReports = useMemo(() => {
    const ref = userCoords ?? BELAGAVI_CENTER;
    return [...reports]
      .filter((r) => r.status !== 'Closed')
      .map((r) => ({
        report: r,
        distanceKm: haversineDistanceKm(ref.lat, ref.lng, r.latitude, r.longitude),
      }))
      .sort((a, b) => a.distanceKm - b.distanceKm)
      .slice(0, 4);
  }, [reports, userCoords]);

  const detectNearbyGps = () => {
    if (!('geolocation' in navigator)) {
      setGpsCoordsLabel(null);
      setGpsNoticeKey('unavailable');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGpsNoticeKey(null);
        setGpsCoordsLabel(
          `(${pos.coords.latitude.toFixed(4)}° N, ${pos.coords.longitude.toFixed(4)}° E)`
        );
      },
      () => {
        setGpsCoordsLabel(null);
        setGpsNoticeKey('declined');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const gpsNoticeText = gpsCoordsLabel
    ? `${t.gpsSortedPrefix} ${gpsCoordsLabel}.`
    : gpsNoticeKey === 'unavailable'
    ? t.gpsUnavailable
    : gpsNoticeKey === 'declined'
    ? t.gpsDeclined
    : null;

  const totalSafe = Math.max(1, stats.total);
  const resolvedPct = Math.round((stats.resolved / totalSafe) * 100);
  const activePct = Math.round((stats.inProgress / totalSafe) * 100);
  const queuedPct = Math.max(0, 100 - resolvedPct - activePct);

  return (
    <div className="space-y-6">
      {/* Editorial 2-Column Hero Split */}
      <section className="civic-surface rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[#146B45] dark:text-[#34D399]">
              {t.portalBadge}
            </p>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl xl:text-[34px] font-bold tracking-tight leading-[1.16] text-[#1A241E] dark:text-[#ECF2EE]">
              {t.greeting}
            </h1>
            <p className="mt-2.5 text-sm sm:text-[15px] text-[#4C5951] dark:text-[#9AA9A0] max-w-xl leading-relaxed">
              {t.subGreeting}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6B7870] dark:text-[#8E9E94] tabular-nums">
              <span className="font-semibold text-[#146B45] dark:text-[#34D399]">
                {stats.resolutionRatePercent}% {t.resolvedLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {stats.total} {t.totalReportsLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {stats.totalCommunityConfirmations} {t.citizenConfirmations}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => startReportWithCategory()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#146B45] hover:bg-[#105738] active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 shadow-[0_1px_2px_rgba(20,107,69,0.28)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.25]" />
              <span>{t.reportIssueBtn.replace(/^\+\s*/, '')}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('map')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#D4DFD7] dark:border-[#24352B] bg-[#F8FAF8] dark:bg-[#15211A] text-sm font-medium text-[#1A241E] dark:text-[#ECF2EE] hover:border-[#146B45] dark:hover:border-[#34D399] hover:bg-[#EFF5F1] dark:hover:bg-[#1A2B21] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#146B45] dark:text-[#34D399]" />
              <span>{t.navMap}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[190px] sm:min-h-[220px] lg:min-h-0 bg-[#143726] overflow-hidden">
          {!heroImgFailed ? (
            <img
              src={HERO_IMAGE_URL}
              alt={t.heroCaptionWards}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-48 sm:h-56 lg:h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-48 sm:h-56 lg:h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#146B45] to-[#0D3D28] text-white/90 p-6">
              <Building2 className="w-9 h-9" />
              <span className="font-display text-sm font-semibold">{t.municipalCorp}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
          <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white/95">
            <span className="font-medium truncate">{t.heroCaptionWards}</span>
            <span className="font-mono text-[11px] text-white/80 whitespace-nowrap shrink-0 ml-2">
              590001–590019
            </span>
          </div>
        </div>
      </section>

      {/* 4-Column KPI Strip */}
      <section aria-label={t.kpiTotal} className="grid grid-cols-2 xl:grid-cols-4 gap-3.5 sm:gap-4">
        <div className="civic-surface rounded-xl p-4 sm:p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#6B7870] dark:text-[#8E9E94]">
            <span className="truncate">{t.kpiTotal}</span>
            <span className="w-7 h-7 rounded-lg bg-[#EAF3ED] dark:bg-[#17281E] text-[#146B45] dark:text-[#34D399] flex items-center justify-center shrink-0">
              <FileWarning className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-[#1A241E] dark:text-[#ECF2EE]">
            {stats.total}
          </p>
          <div className="mt-3 space-y-1.5">
            <div className="h-[3px] w-full rounded-full bg-[#E8EEEA] dark:bg-[#1D2B22] overflow-hidden">
              <div className="h-full w-full bg-[#146B45] dark:bg-[#20A66B] rounded-full" />
            </div>
            <p className="text-[11.5px] text-[#6B7870] dark:text-[#8E9E94] truncate">
              {t.kpiTotalSub}
            </p>
          </div>
        </div>

        <div className="civic-surface rounded-xl p-4 sm:p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#6B7870] dark:text-[#8E9E94]">
            <span className="truncate">{t.kpiResolved}</span>
            <span className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-[#146B45] dark:text-[#34D399] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-[#146B45] dark:text-[#34D399]">
            {stats.resolved}
          </p>
          <div className="mt-3 space-y-1.5">
            <div className="h-[3px] w-full rounded-full bg-[#E8EEEA] dark:bg-[#1D2B22] overflow-hidden">
              <div
                className="h-full bg-[#20A66B] rounded-full"
                style={{ width: `${resolvedPct}%` }}
              />
            </div>
            <p className="text-[11.5px] text-[#6B7870] dark:text-[#8E9E94] tabular-nums truncate">
              {t.kpiResolvedSubPrefix} {stats.avgResolutionHours}h
            </p>
          </div>
        </div>

        <div className="civic-surface rounded-xl p-4 sm:p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#6B7870] dark:text-[#8E9E94]">
            <span className="truncate">{t.kpiInProgress}</span>
            <span className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Clock className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-[#1A241E] dark:text-[#ECF2EE]">
            {stats.inProgress}
          </p>
          <div className="mt-3 space-y-1.5">
            <div className="h-[3px] w-full rounded-full bg-[#E8EEEA] dark:bg-[#1D2B22] overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full"
                style={{ width: `${activePct}%` }}
              />
            </div>
            <p className="text-[11.5px] text-[#6B7870] dark:text-[#8E9E94] truncate">
              {t.kpiInProgressSub}
            </p>
          </div>
        </div>

        <div className="civic-surface rounded-xl p-4 sm:p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#6B7870] dark:text-[#8E9E94]">
            <span className="truncate">{t.kpiAwaiting}</span>
            <span className="w-7 h-7 rounded-lg bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-400 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-[#1A241E] dark:text-[#ECF2EE]">
            {stats.awaitingAction}
          </p>
          <div className="mt-3 space-y-1.5">
            <div className="h-[3px] w-full rounded-full bg-[#E8EEEA] dark:bg-[#1D2B22] overflow-hidden">
              <div
                className="h-full bg-red-500 rounded-full"
                style={{ width: `${queuedPct}%` }}
              />
            </div>
            <p className="text-[11.5px] text-[#6B7870] dark:text-[#8E9E94] tabular-nums truncate">
              {stats.critical} {t.kpiAwaitingSubSuffix}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Actions + City Improvement + Community Impact */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Quick Actions */}
        <div className="civic-surface rounded-xl p-5">
          <h2 className="font-display text-[15px] font-semibold text-[#1A241E] dark:text-[#ECF2EE]">
            {t.quickActions}
          </h2>
          <p className="mt-0.5 text-xs text-[#6B7870] dark:text-[#8E9E94]">
            {t.quickActionsSub}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => startReportWithCategory('Roads & Potholes')}
              className="group flex flex-col items-start gap-2.5 p-3 rounded-lg bg-[#F6F9F7] dark:bg-[#15211A] hover:bg-[#EAF3ED] dark:hover:bg-[#1A2B21] transition-colors duration-150 text-left cursor-pointer"
            >
              <span className="w-8 h-8 rounded-lg bg-amber-100/80 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                <Construction className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-[#1A241E] dark:text-[#ECF2EE] leading-snug">
                {t.quickPothole}
              </span>
            </button>
            <button
              type="button"
              onClick={() => startReportWithCategory('Garbage & Waste Management')}
              className="group flex flex-col items-start gap-2.5 p-3 rounded-lg bg-[#F6F9F7] dark:bg-[#15211A] hover:bg-[#EAF3ED] dark:hover:bg-[#1A2B21] transition-colors duration-150 text-left cursor-pointer"
            >
              <span className="w-8 h-8 rounded-lg bg-lime-100/80 dark:bg-lime-950/60 text-lime-700 dark:text-lime-400 flex items-center justify-center">
                <Trash2 className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-[#1A241E] dark:text-[#ECF2EE] leading-snug">
                {t.quickGarbage}
              </span>
            </button>
            <button
              type="button"
              onClick={() => startReportWithCategory('Water Supply & Leakage')}
              className="group flex flex-col items-start gap-2.5 p-3 rounded-lg bg-[#F6F9F7] dark:bg-[#15211A] hover:bg-[#EAF3ED] dark:hover:bg-[#1A2B21] transition-colors duration-150 text-left cursor-pointer"
            >
              <span className="w-8 h-8 rounded-lg bg-sky-100/80 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400 flex items-center justify-center">
                <Droplets className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-[#1A241E] dark:text-[#ECF2EE] leading-snug">
                {t.quickWater}
              </span>
            </button>
            <button
              type="button"
              onClick={() => startReportWithCategory('Streetlights & Electricity')}
              className="group flex flex-col items-start gap-2.5 p-3 rounded-lg bg-[#F6F9F7] dark:bg-[#15211A] hover:bg-[#EAF3ED] dark:hover:bg-[#1A2B21] transition-colors duration-150 text-left cursor-pointer"
            >
              <span className="w-8 h-8 rounded-lg bg-yellow-100/80 dark:bg-yellow-950/60 text-yellow-700 dark:text-yellow-400 flex items-center justify-center">
                <Lightbulb className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-[#1A241E] dark:text-[#ECF2EE] leading-snug">
                {t.quickStreetlight}
              </span>
            </button>
          </div>
        </div>

        {/* City Improvement Progress (3-segment proportional pipeline) */}
        <div className="civic-surface rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-[15px] font-semibold text-[#1A241E] dark:text-[#ECF2EE]">
                {t.cityImprovement}
              </h2>
              <span className="font-display text-2xl font-bold tabular-nums text-[#146B45] dark:text-[#34D399]">
                {stats.resolutionRatePercent}%
              </span>
            </div>
            <p className="mt-1 text-xs text-[#6B7870] dark:text-[#8E9E94] leading-relaxed">
              {t.cityImprovementSub}
            </p>

            <div
              className="mt-5 h-3 w-full rounded-full bg-[#E8EEEA] dark:bg-[#1D2B22] overflow-hidden flex gap-0.5"
              role="img"
              aria-label={`${t.resolvedLabel} ${resolvedPct}%, ${t.activeLabel} ${activePct}%, ${t.queuedLabel} ${queuedPct}%`}
            >
              <div
                className="h-full bg-[#20A66B] transition-all duration-300"
                style={{ width: `${resolvedPct}%` }}
              />
              <div
                className="h-full bg-amber-500 transition-all duration-300"
                style={{ width: `${activePct}%` }}
              />
              <div
                className="h-full bg-[#9AA9A0] dark:bg-[#495C50] transition-all duration-300"
                style={{ width: `${queuedPct}%` }}
              />
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E8EEEA] dark:border-[#1B2820] grid grid-cols-3 gap-3 text-xs">
            <div>
              <span className="block text-[#6B7870] dark:text-[#8E9E94]">{t.resolvedLabel}</span>
              <span className="mt-0.5 block font-mono text-sm font-semibold tabular-nums text-[#146B45] dark:text-[#34D399]">
                {stats.resolved}
              </span>
            </div>
            <div>
              <span className="block text-[#6B7870] dark:text-[#8E9E94]">{t.activeLabel}</span>
              <span className="mt-0.5 block font-mono text-sm font-semibold tabular-nums text-amber-700 dark:text-amber-400">
                {stats.inProgress}
              </span>
            </div>
            <div>
              <span className="block text-[#6B7870] dark:text-[#8E9E94]">{t.queuedLabel}</span>
              <span className="mt-0.5 block font-mono text-sm font-semibold tabular-nums text-[#1A241E] dark:text-[#ECF2EE]">
                {stats.awaitingAction}
              </span>
            </div>
          </div>
        </div>

        {/* Community Impact */}
        <div className="civic-surface rounded-xl p-5 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-[15px] font-semibold text-[#1A241E] dark:text-[#ECF2EE]">
              {t.communityImpact}
            </h2>
            <p className="mt-1 text-xs text-[#6B7870] dark:text-[#8E9E94] leading-relaxed">
              {t.communityImpactSub}
            </p>
            <div className="mt-5 grid grid-cols-2 divide-x divide-[#E8EEEA] dark:divide-[#1B2820]">
              <div className="pr-4">
                <p className="font-display text-3xl font-bold tracking-tight tabular-nums text-[#1A241E] dark:text-[#ECF2EE]">
                  {stats.totalCommunityConfirmations}
                </p>
                <p className="mt-1 text-xs text-[#6B7870] dark:text-[#8E9E94]">
                  {t.citizenConfirmations}
                </p>
              </div>
              <div className="pl-4">
                <p className="font-display text-3xl font-bold tracking-tight tabular-nums text-[#146B45] dark:text-[#34D399]">
                  {stats.resolved}
                </p>
                <p className="mt-1 text-xs text-[#6B7870] dark:text-[#8E9E94]">
                  {t.kpiResolved}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-[#E8EEEA] dark:border-[#1B2820]">
            <button
              type="button"
              onClick={() => setActiveTab('community')}
              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#146B45] dark:text-[#34D399] hover:underline cursor-pointer"
            >
              <span>{t.exploreCommunityFeed}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Recent Reports & Nearby Issues */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-[#1A241E] dark:text-[#ECF2EE]">
              {t.recentReports}
            </h2>
            <button
              type="button"
              onClick={() => setActiveTab('my-reports')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#146B45] dark:text-[#34D399] hover:underline cursor-pointer"
            >
              <span>{t.viewAllReports}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentReports.map((report) => (
              <ReportCard
                key={report.reportId}
                report={report}
                onOpen={openReportDetail}
                onSupport={supportReport}
                isSupported={supportedIds.includes(report.reportId)}
              />
            ))}
          </div>
        </div>

        {/* Nearby Issues */}
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-semibold text-[#1A241E] dark:text-[#ECF2EE]">
              {t.nearbyIssues}
            </h2>
            <button
              type="button"
              onClick={detectNearbyGps}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#146B45] dark:text-[#34D399] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>{t.useGps}</span>
            </button>
          </div>

          {gpsNoticeText && (
            <p className="text-xs text-[#4C5951] dark:text-[#9AA9A0]">{gpsNoticeText}</p>
          )}

          <div className="civic-surface rounded-xl divide-y divide-[#E8EEEA] dark:divide-[#1B2820] overflow-hidden">
            {nearbyReports.map(({ report, distanceKm }) => (
              <button
                key={report.reportId}
                type="button"
                onClick={() => openReportDetail(report.reportId)}
                className="group w-full p-3.5 text-left hover:bg-[#F5F9F6] dark:hover:bg-[#16231B] transition-colors duration-150 flex items-start gap-3 cursor-pointer"
              >
                <span className="w-8 h-8 rounded-lg bg-[#EAF3ED] dark:bg-[#17281E] text-[#146B45] dark:text-[#34D399] flex items-center justify-center shrink-0 mt-0.5">
                  <CategoryIcon category={report.category} className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11.5px] font-mono tabular-nums text-[#6B7870] dark:text-[#8E9E94]">
                    {report.locality} · {distanceKm.toFixed(1)} {t.kmAway}
                  </p>
                  <p className="mt-0.5 text-[13.5px] font-semibold text-[#1A241E] dark:text-[#ECF2EE] group-hover:text-[#146B45] dark:group-hover:text-[#34D399] line-clamp-1 transition-colors">
                    {report.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B7870] dark:text-[#8E9E94] truncate">
                    {translateCategory(language, report.category)} · {translateStatus(language, report.status)}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#8B9890] group-hover:text-[#146B45] dark:group-hover:text-[#34D399] transition-transform duration-150 group-hover:translate-x-0.5 shrink-0 mt-2" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
