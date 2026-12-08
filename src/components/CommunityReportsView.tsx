import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BELAGAVI_LOCALITIES, ISSUE_CATEGORIES } from '../constants/belagavi';
import { translateCategory } from '../constants/translations';
import { ReportFilters } from '../types/civic';
import { filterReports } from '../utils/civicLogic';
import { ReportCard } from './ReportCard';

export function CommunityReportsView() {
  const { reports, openReportDetail, supportReport, supportedIds, t, language } = useApp();
  const [filters, setFilters] = useState<ReportFilters>({
    query: '',
    category: 'All',
    status: 'All',
    priority: 'All',
    locality: 'All',
    ward: 'All',
  });

  const filtered = useMemo(() => filterReports(reports, filters), [reports, filters]);

  const hasActiveFilters =
    filters.query.trim() !== '' || filters.locality !== 'All' || filters.category !== 'All';

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1A241E] dark:text-[#ECF2EE]">
            {t.communityTitle}
          </h1>
          <p className="mt-0.5 text-sm text-[#4C5951] dark:text-[#9AA9A0]">
            {t.communitySub}
          </p>
        </div>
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
            className="text-xs font-semibold text-[#146B45] dark:text-[#34D399] hover:underline self-start sm:self-auto cursor-pointer"
          >
            {t.resetFiltersBtn} ({filtered.length})
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="civic-surface rounded-xl p-3.5 grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#6B7870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
            placeholder={t.communitySearchPlaceholder}
            aria-label={t.communitySearchPlaceholder}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-[#F8FAF8] dark:bg-[#0D1510] text-sm text-[#1A241E] dark:text-[#ECF2EE]"
          />
        </div>

        <select
          aria-label={t.allBelagaviLocalities}
          value={filters.locality}
          onChange={(e) => setFilters((f) => ({ ...f, locality: e.target.value }))}
          className="px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-sm text-[#202923] dark:text-[#EDF2EE]"
        >
          <option value="All">{t.allBelagaviLocalities}</option>
          {BELAGAVI_LOCALITIES.map((l) => (
            <option key={l.name} value={l.name}>
              {l.name} ({l.ward})
            </option>
          ))}
        </select>

        <select
          aria-label={t.allCategories}
          value={filters.category}
          onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value as ReportFilters['category'] }))}
          className="px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-sm text-[#202923] dark:text-[#EDF2EE]"
        >
          <option value="All">{t.allCategories}</option>
          {ISSUE_CATEGORIES.map((c) => (
            <option key={c.name} value={c.name}>
              {translateCategory(language, c.name)}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-10 text-center text-sm text-[#78847D]">
          {t.noCommunityMatches}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((report) => (
            <ReportCard
              key={report.reportId}
              report={report}
              onOpen={openReportDetail}
              onSupport={supportReport}
              isSupported={supportedIds.includes(report.reportId)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
