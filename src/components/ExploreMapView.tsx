import React, { useMemo, useState } from 'react';
import { Navigation, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  BELAGAVI_LOCALITIES,
  ISSUE_CATEGORIES,
  ISSUE_PRIORITIES,
  ISSUE_STATUSES,
} from '../constants/belagavi';
import {
  translateCategory,
  translatePriority,
  translateStatus,
} from '../constants/translations';
import { CivicReport, ReportFilters } from '../types/civic';
import { filterReports } from '../utils/civicLogic';
import { BelagaviMap } from './BelagaviMap';

export function ExploreMapView() {
  const { reports, openReportDetail, t, language } = useApp();
  const [filters, setFilters] = useState<ReportFilters>({
    query: '',
    category: 'All',
    status: 'All',
    priority: 'All',
    locality: 'All',
    ward: 'All',
  });
  const [selectedReport, setSelectedReport] = useState<CivicReport | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsNoticeKey, setGpsNoticeKey] = useState<'unsupported' | 'denied' | null>(null);
  const [gpsCoords, setGpsCoords] = useState<string | null>(null);

  const filteredReports = useMemo(() => filterReports(reports, filters), [reports, filters]);

  const handleUseMyLocation = () => {
    if (!('geolocation' in navigator)) {
      setGpsCoords(null);
      setGpsNoticeKey('unsupported');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGpsNoticeKey(null);
        setGpsCoords(`(${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)})`);
      },
      () => {
        setGpsCoords(null);
        setGpsNoticeKey('denied');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const gpsStatusText = gpsCoords
    ? `${t.liveGpsActive} ${gpsCoords}`
    : gpsNoticeKey === 'unsupported'
    ? t.gpsUnsupported
    : gpsNoticeKey === 'denied'
    ? t.gpsDeclined
    : null;

  const hasActiveFilters =
    filters.locality !== 'All' ||
    filters.category !== 'All' ||
    filters.status !== 'All' ||
    filters.priority !== 'All';

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1A241E] dark:text-[#ECF2EE]">
            {t.exploreMapTitle}
          </h1>
          <p className="text-sm text-[#4C5951] dark:text-[#9AA9A0] tabular-nums">
            {t.exploreMapSubPrefix} {filteredReports.length} {t.exploreMapSubSuffix}
          </p>
        </div>
        <button
          type="button"
          onClick={handleUseMyLocation}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-white dark:bg-[#111B15] text-xs font-semibold text-[#146B45] dark:text-[#34D399] hover:bg-[#EFF5F1] dark:hover:bg-[#18291F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>{t.showMyLocation}</span>
        </button>
      </div>

      {gpsStatusText && <p className="text-xs text-[#4C5951] dark:text-[#9AA9A0]">{gpsStatusText}</p>}

      {/* Filter Toolbar */}
      <div className="civic-surface rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="flex items-center justify-between lg:justify-start gap-2 text-xs font-semibold text-[#6B7870] dark:text-[#8E9E94] sm:col-span-2 lg:col-span-1">
          <span className="inline-flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#146B45] dark:text-[#34D399]" />
            <span>{t.mapFiltersLabel}</span>
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() =>
                setFilters({
                  query: '',
                  category: 'All',
                  status: 'All',
                  priority: 'All',
                  locality: 'All',
                  ward: 'All',
                })
              }
              className="text-[11px] font-semibold text-[#146B45] dark:text-[#34D399] hover:underline whitespace-nowrap cursor-pointer"
            >
              {t.resetFiltersBtn}
            </button>
          )}
        </div>

        <select
          aria-label={t.allLocalities}
          value={filters.locality}
          onChange={(e) => setFilters((f) => ({ ...f, locality: e.target.value }))}
          className="px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs font-medium text-[#202923] dark:text-[#EDF2EE]"
        >
          <option value="All">{t.allLocalities}</option>
          {BELAGAVI_LOCALITIES.map((l) => (
            <option key={l.name} value={l.name}>
              {l.name} ({l.pinCode})
            </option>
          ))}
        </select>

        <select
          aria-label={t.allCategories}
          value={filters.category}
          onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value as ReportFilters['category'] }))}
          className="px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs font-medium text-[#202923] dark:text-[#EDF2EE]"
        >
          <option value="All">{t.allCategories}</option>
          {ISSUE_CATEGORIES.map((c) => (
            <option key={c.name} value={c.name}>
              {translateCategory(language, c.name)}
            </option>
          ))}
        </select>

        <select
          aria-label={t.allStatuses}
          value={filters.status}
          onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value as ReportFilters['status'] }))}
          className="px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs font-medium text-[#202923] dark:text-[#EDF2EE]"
        >
          <option value="All">{t.allStatuses}</option>
          {ISSUE_STATUSES.map((s) => (
            <option key={s} value={s}>
              {translateStatus(language, s)}
            </option>
          ))}
        </select>

        <select
          aria-label={t.allPriorities}
          value={filters.priority}
          onChange={(e) => setFilters((f) => ({ ...f, priority: e.target.value as ReportFilters['priority'] }))}
          className="px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs font-medium text-[#202923] dark:text-[#EDF2EE]"
        >
          <option value="All">{t.allPriorities}</option>
          {ISSUE_PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {translatePriority(language, p)}
            </option>
          ))}
        </select>
      </div>

      {/* Main Map + Legend & Nearby Drawer */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        <div className="xl:col-span-3">
          <BelagaviMap
            reports={filteredReports}
            selectedReport={selectedReport}
            onSelectReport={setSelectedReport}
            onOpenDetails={openReportDetail}
            userLocation={userLocation}
            heightClass="h-[520px] lg:h-[600px]"
          />
        </div>

        <aside className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-4 space-y-4 h-fit">
          <div>
            <h2 className="font-display text-sm font-semibold text-[#202923] dark:text-[#EDF2EE]">
              {t.mapLegendTitle}
            </h2>
            <p className="text-xs text-[#78847D] dark:text-[#98A69D] mt-0.5">
              {t.mapLegendSub}
            </p>
            <ul className="mt-3 space-y-1.5 text-xs">
              {ISSUE_CATEGORIES.slice(0, 8).map((cat) => (
                <li key={cat.name} className="flex items-center gap-2 text-[#4B5850] dark:text-[#BCC8C0]">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="truncate">{translateCategory(language, cat.name)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-3 border-t border-[#EDF1EE] dark:border-[#1E2B23]">
            <h3 className="font-display text-sm font-semibold text-[#202923] dark:text-[#EDF2EE]">
              {t.visibleReportsTitle} ({filteredReports.length})
            </h3>
            <div className="mt-2 max-h-64 overflow-y-auto divide-y divide-[#EDF1EE] dark:divide-[#1E2B23]">
              {filteredReports.length === 0 ? (
                <p className="py-4 text-xs text-[#78847D]">{t.noMapFilterMatches}</p>
              ) : (
                filteredReports.map((r) => (
                  <button
                    key={r.reportId}
                    type="button"
                    onClick={() => setSelectedReport(r)}
                    className={`w-full py-2.5 text-left hover:bg-[#F7F9F7] dark:hover:bg-[#1B2B21] px-2 rounded transition-colors cursor-pointer ${
                      selectedReport?.reportId === r.reportId ? 'bg-[#EEF5F0] dark:bg-[#1B2B21]' : ''
                    }`}
                  >
                    <p className="text-[11px] font-mono text-[#146B45] dark:text-[#34D399]">
                      {r.trackingCode} · {r.locality}
                    </p>
                    <p className="text-xs font-medium text-[#202923] dark:text-[#EDF2EE] line-clamp-1">
                      {r.title}
                    </p>
                  </button>
                ))
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
