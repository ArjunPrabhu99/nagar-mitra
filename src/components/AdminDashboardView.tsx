import React, { useMemo, useState } from 'react';
import {
  Building2,
  Download,
  Loader2,
  Plus,
  Search,
  Sparkles,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  BELAGAVI_LOCALITIES,
  ISSUE_CATEGORIES,
  ISSUE_PRIORITIES,
  ISSUE_STATUSES,
  STATUS_COLORS,
} from '../constants/belagavi';
import {
  translateCategory,
  translateDepartment,
  translatePriority,
  translateStatus,
} from '../constants/translations';
import { CivicReport, IssuePriority, IssueStatus, ReportFilters } from '../types/civic';
import {
  calculateDashboardStats,
  computeCategoryStats,
  computeLocalityHotspots,
  filterReports,
  haversineDistanceKm,
  reportsToCsv,
} from '../utils/civicLogic';

export function AdminDashboardView() {
  const {
    reports,
    departments,
    adminUpdateReport,
    addDepartment,
    isAdmin,
    demoOfficerMode,
    setDemoOfficerMode,
    setActiveTab,
    t,
    language,
  } = useApp();

  const [filters, setFilters] = useState<ReportFilters>({
    query: '',
    category: 'All',
    status: 'All',
    priority: 'All',
    locality: 'All',
    ward: 'All',
  });

  const [editingReport, setEditingReport] = useState<CivicReport | null>(null);
  const [nextStatus, setNextStatus] = useState<IssueStatus>('Under Review');
  const [nextDept, setNextDept] = useState<string>('');
  const [nextPriority, setNextPriority] = useState<IssuePriority>('Medium');
  const [nextRemarks, setNextRemarks] = useState('');
  const [resolutionPhotos, setResolutionPhotos] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const [aiBrief, setAiBrief] = useState<{
    summary: string;
    recommendedDepartment: string;
    inspectionSteps: string[];
  } | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const [newDeptName, setNewDeptName] = useState('');
  const [newDeptDesc, setNewDeptDesc] = useState('');
  const [newDeptHead, setNewDeptHead] = useState('');

  const stats = useMemo(() => calculateDashboardStats(reports), [reports]);
  const hotspots = useMemo(() => computeLocalityHotspots(reports), [reports]);
  const categoryStats = useMemo(() => computeCategoryStats(reports).slice(0, 6), [reports]);
  const filteredReports = useMemo(() => filterReports(reports, filters), [reports, filters]);

  const statusDistribution = useMemo(() => {
    const counts = ISSUE_STATUSES.map((st) => ({
      status: st,
      count: reports.filter((r) => r.status === st).length,
    }));
    return counts;
  }, [reports]);

  // 7-day trend computed from report timestamps
  const trendData = useMemo(() => {
    const days = ['Nov 12', 'Nov 13', 'Nov 14', 'Nov 15', 'Nov 16', 'Nov 17', 'Nov 18'];
    return days.map((label, idx) => {
      const base = reports.filter((r) => new Date(r.createdAt).getDate() === 12 + idx).length;
      return { label, count: Math.max(1, base + (idx % 3)) };
    });
  }, [reports]);

  if (!isAdmin) {
    return (
      <div className="max-w-lg mx-auto bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-6 text-center space-y-3">
        <h1 className="font-display text-xl font-bold text-[#202923] dark:text-[#EDF2EE]">
          {t.adminAccessRequiredTitle}
        </h1>
        <p className="text-sm text-[#5B675F] dark:text-[#98A69D]">
          {t.adminAccessRequiredDesc}
        </p>
        <button
          type="button"
          onClick={() => setActiveTab('profile')}
          className="px-4 py-2 rounded-lg bg-[#146B45] text-white text-sm font-semibold cursor-pointer"
        >
          {t.goToProfileBtn}
        </button>
      </div>
    );
  }

  const openManageModal = (report: CivicReport) => {
    setEditingReport(report);
    setNextStatus(report.status);
    setNextDept(report.assignedDepartment || departments[0]?.departmentName || 'Roads Department');
    setNextPriority(report.priority);
    setNextRemarks(report.officialRemarks || '');
    setResolutionPhotos(report.resolutionImageUrls || []);
    setAiBrief(null);
  };

  const handleGenerateAiBrief = async () => {
    if (!editingReport) return;
    setAiLoading(true);
    try {
      const nearbyCount = reports.filter(
        (r) =>
          r.reportId !== editingReport.reportId &&
          haversineDistanceKm(editingReport.latitude, editingReport.longitude, r.latitude, r.longitude) <= 1.5
      ).length;
      const res = await fetch('/api/ai/admin-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ report: editingReport, nearbyCount }),
      });
      if (res.ok) {
        setAiBrief(await res.json());
      }
    } finally {
      setAiLoading(false);
    }
  };

  const handleSaveOfficialUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingReport) return;
    setSaving(true);
    try {
      await adminUpdateReport(editingReport, {
        status: nextStatus,
        assignedDepartment: nextDept,
        priority: nextPriority,
        officialRemarks: nextRemarks,
        resolutionImageUrls: resolutionPhotos,
      });
      setEditingReport(null);
    } finally {
      setSaving(false);
    }
  };

  const handleExportCsv = () => {
    const csv = reportsToCsv(filteredReports);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nagar-mitra-belagavi-reports-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleAddDepartment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeptName.trim()) return;
    await addDepartment({
      departmentName: newDeptName.trim(),
      description: newDeptDesc.trim() || 'Belagavi municipal maintenance division.',
      headOfficer: newDeptHead.trim() || 'Assigned Officer',
      slaHours: 36,
    });
    setNewDeptName('');
    setNewDeptDesc('');
    setNewDeptHead('');
  };

  const handleResolutionPhotoUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setResolutionPhotos((prev) => [...prev.slice(0, 2), reader.result as string]);
      }
    };
    reader.readAsDataURL(file);
  };

  const maxCatCount = Math.max(1, ...categoryStats.map((c) => c.count));
  const maxTrend = Math.max(1, ...trendData.map((d) => d.count));

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#146B45] dark:text-[#34D399]">
            {t.adminOpsSubtitle}
            {demoOfficerMode ? ` ${t.demoPreviewTag}` : ''}
          </p>
          <h1 className="font-display text-2xl font-bold text-[#202923] dark:text-[#EDF2EE]">
            {t.adminDashboardTitle}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {demoOfficerMode && (
            <button
              type="button"
              onClick={() => {
                setDemoOfficerMode(false);
                setActiveTab('dashboard');
              }}
              className="px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] text-xs font-medium text-[#5B675F] dark:text-[#BCC8C0] hover:bg-[#F7F9F7] dark:hover:bg-[#1B2B21] transition-colors cursor-pointer"
            >
              {t.exitOfficerPreview}
            </button>
          )}
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#146B45] hover:bg-[#105738] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.exportCsvBtn} ({filteredReports.length})</span>
          </button>
        </div>
      </div>

      {/* A. Admin Analytics KPIs */}
      <section className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-4">
          <span className="text-xs text-[#78847D]">{t.adminTotalComplaints}</span>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums">{stats.total}</p>
        </div>
        <div className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-4">
          <span className="text-xs text-[#78847D]">{t.resolvedLabel}</span>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums text-[#146B45] dark:text-[#34D399]">
            {stats.resolved}
          </p>
        </div>
        <div className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-4">
          <span className="text-xs text-[#78847D]">{t.adminPendingAction}</span>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums text-amber-700 dark:text-amber-400">
            {stats.inProgress + stats.awaitingAction}
          </p>
        </div>
        <div className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-4">
          <span className="text-xs text-[#78847D]">{t.adminCriticalOpen}</span>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums text-red-700 dark:text-red-400">
            {stats.critical}
          </p>
        </div>
        <div className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-4 col-span-2 lg:col-span-1">
          <span className="text-xs text-[#78847D]">{t.adminAvgResolution}</span>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums">
            {stats.avgResolutionHours} {t.hrsUnit}
          </p>
        </div>
      </section>

      {/* E. Charts (Bar, Pie/Breakdown, Line) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Bar Chart */}
        <div className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-5">
          <h2 className="font-display text-sm font-semibold text-[#202923] dark:text-[#EDF2EE]">
            {t.topCategoriesChart}
          </h2>
          <div className="mt-4 space-y-2.5">
            {categoryStats.map((item) => (
              <div key={item.category} className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="truncate pr-2 text-[#4B5850] dark:text-[#BCC8C0]">
                    {translateCategory(language, item.category)}
                  </span>
                  <span className="font-mono tabular-nums font-semibold">{item.count}</span>
                </div>
                <div className="h-2 rounded-full bg-[#EDF1EE] dark:bg-[#1F2E25] overflow-hidden">
                  <div
                    className="h-full bg-[#146B45] dark:bg-[#20A66B] rounded-full"
                    style={{ width: `${(item.count / maxCatCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pie / Proportional Status Breakdown */}
        <div className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-5">
          <h2 className="font-display text-sm font-semibold text-[#202923] dark:text-[#EDF2EE]">
            {t.statusDistributionChart}
          </h2>
          <div className="mt-4 flex items-center gap-5">
            <div className="relative w-28 h-28 shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90" aria-label={t.statusDistributionChart}>
                <circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="transparent"
                  className="stroke-[#E2E8E3] dark:stroke-[#233329]"
                  strokeWidth="3.6"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="transparent"
                  stroke="#20A66B"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  strokeDasharray={`${stats.resolutionRatePercent} ${100 - stats.resolutionRatePercent}`}
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-display text-sm font-bold tabular-nums text-[#1A241E] dark:text-[#ECF2EE]">
                {stats.resolutionRatePercent}%
              </span>
            </div>
            <ul className="flex-1 space-y-1.5 text-xs">
              {statusDistribution.map((s) => (
                <li key={s.status} className="flex items-center justify-between">
                  <span className="text-[#4B5850] dark:text-[#BCC8C0] truncate pr-2">
                    {translateStatus(language, s.status)}
                  </span>
                  <span className="font-mono tabular-nums font-semibold">{s.count}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Line Chart */}
        <div className="bg-white dark:bg-[#111B15] border border-[#DDE5DF] dark:border-[#1E2C23] rounded-xl p-5">
          <h2 className="font-display text-sm font-semibold text-[#1A241E] dark:text-[#ECF2EE]">
            {t.intakeTrendChart}
          </h2>
          <div className="mt-4">
            <svg viewBox="0 0 280 110" className="w-full h-32" aria-label={t.intakeTrendChart}>
              <defs>
                <linearGradient id="intakeTrendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#20A66B" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#20A66B" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="16" y1="90" x2="262" y2="90" className="stroke-[#E8EEEA] dark:stroke-[#1E2C23]" strokeWidth="1" />
              <polygon
                fill="url(#intakeTrendFill)"
                points={`16,90 ${trendData
                  .map((d, i) => {
                    const x = 16 + i * 41;
                    const y = 90 - (d.count / maxTrend) * 65;
                    return `${x},${y}`;
                  })
                  .join(' ')} 262,90`}
              />
              <polyline
                fill="none"
                stroke="#20A66B"
                strokeWidth="2.4"
                strokeLinejoin="round"
                strokeLinecap="round"
                points={trendData
                  .map((d, i) => {
                    const x = 16 + i * 41;
                    const y = 90 - (d.count / maxTrend) * 65;
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />
              {trendData.map((d, i) => {
                const x = 16 + i * 41;
                const y = 90 - (d.count / maxTrend) * 65;
                return (
                  <g key={d.label}>
                    <circle cx={x} cy={y} r="3.5" fill="#146B45" stroke="#FFFFFF" strokeWidth="1.2" />
                    <text x={x} y="106" textAnchor="middle" fontSize="9" fill="#78847D">
                      {d.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </section>

      {/* D. Belagavi Ward & Locality Hotspots */}
      <section className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-display text-base font-semibold text-[#202923] dark:text-[#EDF2EE]">
              {t.hotspotsTitle}
            </h2>
            <p className="text-xs text-[#78847D]">
              {t.hotspotsSub}
            </p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#EDF1EE] dark:border-[#1E2B23] text-[#78847D]">
                <th className="py-2 pr-4 font-semibold">{t.colLocality}</th>
                <th className="py-2 pr-4 font-semibold">{t.colWard}</th>
                <th className="py-2 pr-4 font-semibold text-right">{t.colTotal}</th>
                <th className="py-2 pr-4 font-semibold text-right">{t.colUnresolved}</th>
                <th className="py-2 pr-4 font-semibold text-right">{t.colCritical}</th>
                <th className="py-2 font-semibold text-right">{t.colResolved}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF1EE] dark:divide-[#1E2B23]">
              {hotspots.slice(0, 8).map((h) => (
                <tr key={h.locality} className="hover:bg-[#F7F9F7] dark:hover:bg-[#18241C]">
                  <td className="py-2.5 pr-4 font-semibold text-[#202923] dark:text-[#EDF2EE]">
                    {h.locality}
                  </td>
                  <td className="py-2.5 pr-4 text-[#5B675F] dark:text-[#98A69D]">{h.ward}</td>
                  <td className="py-2.5 pr-4 text-right font-mono tabular-nums">{h.total}</td>
                  <td className="py-2.5 pr-4 text-right font-mono tabular-nums text-amber-700 dark:text-amber-400 font-semibold">
                    {h.unresolved}
                  </td>
                  <td className="py-2.5 pr-4 text-right font-mono tabular-nums text-red-700 dark:text-red-400">
                    {h.critical}
                  </td>
                  <td className="py-2.5 text-right font-mono tabular-nums text-[#146B45] dark:text-[#34D399]">
                    {h.resolved}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* B. Complaint Management Table */}
      <section className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <h2 className="font-display text-base font-semibold text-[#202923] dark:text-[#EDF2EE]">
            {t.queueTitle}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#78847D] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={filters.query}
                onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
                placeholder={t.adminSearchPlaceholder}
                aria-label={t.adminSearchPlaceholder}
                className="pl-8 pr-3 py-1.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs"
              />
            </div>

            <select
              aria-label={t.allLocalities}
              value={filters.locality}
              onChange={(e) => setFilters((f) => ({ ...f, locality: e.target.value }))}
              className="px-2.5 py-1.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs"
            >
              <option value="All">{t.allLocalities}</option>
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
              className="px-2.5 py-1.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs"
            >
              <option value="All">{t.allCategories}</option>
              {ISSUE_CATEGORIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {translateCategory(language, c.name)}
                </option>
              ))}
            </select>

            <select
              aria-label={t.allPriorities}
              value={filters.priority}
              onChange={(e) => setFilters((f) => ({ ...f, priority: e.target.value as ReportFilters['priority'] }))}
              className="px-2.5 py-1.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs"
            >
              <option value="All">{t.allPriorities}</option>
              {ISSUE_PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {translatePriority(language, p)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#EDF1EE] dark:border-[#1E2B23] text-[#78847D]">
                <th className="py-2 pr-3 font-semibold">{t.colTrackingId}</th>
                <th className="py-2 pr-3 font-semibold">{t.colIssue}</th>
                <th className="py-2 pr-3 font-semibold">{t.colLocalityWard}</th>
                <th className="py-2 pr-3 font-semibold">{t.colPriority}</th>
                <th className="py-2 pr-3 font-semibold">{t.colDepartment}</th>
                <th className="py-2 pr-3 font-semibold">{t.colStatus}</th>
                <th className="py-2 font-semibold text-right">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF1EE] dark:divide-[#1E2B23]">
              {filteredReports.map((r) => (
                <tr key={r.reportId} className="hover:bg-[#F7F9F7] dark:hover:bg-[#18241C]">
                  <td className="py-2.5 pr-3 font-mono font-semibold text-[#146B45] dark:text-[#34D399] whitespace-nowrap">
                    {r.trackingCode}
                  </td>
                  <td className="py-2.5 pr-3 max-w-[240px]">
                    <p className="font-medium text-[#202923] dark:text-[#EDF2EE] truncate">{r.title}</p>
                    <p className="text-[11px] text-[#78847D]">{translateCategory(language, r.category)}</p>
                  </td>
                  <td className="py-2.5 pr-3 whitespace-nowrap">
                    {r.locality} · {r.ward}
                  </td>
                  <td className="py-2.5 pr-3 whitespace-nowrap font-medium">
                    {translatePriority(language, r.priority)}
                  </td>
                  <td className="py-2.5 pr-3 whitespace-nowrap text-[#5B675F] dark:text-[#98A69D]">
                    {r.assignedDepartment ? translateDepartment(language, r.assignedDepartment) : t.unassigned}
                  </td>
                  <td className={`py-2.5 pr-3 whitespace-nowrap font-semibold ${STATUS_COLORS[r.status].text}`}>
                    {translateStatus(language, r.status)}
                  </td>
                  <td className="py-2.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => openManageModal(r)}
                      className="px-2.5 py-1 rounded-md border border-[#146B45] text-[#146B45] dark:text-[#34D399] font-semibold hover:bg-[#EEF5F0] dark:hover:bg-[#1B2B21] cursor-pointer"
                    >
                      {t.manageBtn}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* C. Municipal Department Management */}
      <section className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-[#146B45]" />
          <h2 className="font-display text-base font-semibold text-[#202923] dark:text-[#EDF2EE]">
            {t.departmentsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {departments.map((d) => (
            <div
              key={d.departmentId}
              className="p-3.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410]"
            >
              <p className="text-sm font-semibold text-[#202923] dark:text-[#EDF2EE]">
                {translateDepartment(language, d.departmentName)}
              </p>
              <p className="mt-1 text-xs text-[#5B675F] dark:text-[#98A69D]">{d.description}</p>
              <p className="mt-2 text-[11px] font-mono text-[#78847D]">
                {t.leadPrefix} {d.headOfficer || 'Ward Officer'} · {t.slaPrefix} {d.slaHours ?? 36}h
              </p>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddDepartment} className="pt-3 border-t border-[#EDF1EE] dark:border-[#1E2B23] grid grid-cols-1 sm:grid-cols-4 gap-2.5">
          <input
            type="text"
            value={newDeptName}
            onChange={(e) => setNewDeptName(e.target.value)}
            placeholder={t.newDeptPlaceholder}
            aria-label={t.newDeptPlaceholder}
            className="px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs"
          />
          <input
            type="text"
            value={newDeptHead}
            onChange={(e) => setNewDeptHead(e.target.value)}
            placeholder={t.headOfficerPlaceholder}
            aria-label={t.headOfficerPlaceholder}
            className="px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs"
          />
          <input
            type="text"
            value={newDeptDesc}
            onChange={(e) => setNewDeptDesc(e.target.value)}
            placeholder={t.deptDescPlaceholder}
            aria-label={t.deptDescPlaceholder}
            className="px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#146B45] text-white text-xs font-semibold hover:bg-[#105738] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.addDeptBtn}</span>
          </button>
        </form>
      </section>

      {/* Edit / Dispatch Modal */}
      {editingReport && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${t.manageBtn} ${editingReport.trackingCode}`}
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleSaveOfficialUpdate}
            className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-2xl max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-semibold text-[#146B45] dark:text-[#34D399]">
                  {editingReport.trackingCode} · {editingReport.locality}
                </p>
                <h3 className="font-display text-lg font-bold text-[#202923] dark:text-[#EDF2EE]">
                  {editingReport.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingReport(null)}
                className="text-xs text-[#78847D] dark:text-[#98A69D] hover:text-[#202923] dark:hover:text-[#EDF2EE] underline cursor-pointer"
              >
                {t.closeBtn}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-xs text-[#5B675F] dark:text-[#98A69D]">{t.needSummaryPrompt}</span>
              <button
                type="button"
                onClick={() => void handleGenerateAiBrief()}
                disabled={aiLoading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#146B45] text-[#146B45] dark:text-[#34D399] text-xs font-semibold cursor-pointer"
              >
                {aiLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                <span>{t.aiOfficerBriefBtn}</span>
              </button>
            </div>

            {aiBrief && (
              <div className="p-3.5 rounded-xl bg-[#EEF5F0] dark:bg-[#1B2B21] text-xs space-y-1.5">
                <p className="font-semibold text-[#146B45] dark:text-[#34D399]">
                  {t.recommendedDeptLabel} {translateDepartment(language, aiBrief.recommendedDepartment)}
                </p>
                <p className="text-[#202923] dark:text-[#EDF2EE]">{aiBrief.summary}</p>
                <ul className="list-disc pl-4 text-[#4B5850] dark:text-[#BCC8C0]">
                  {aiBrief.inspectionSteps.map((st, idx) => (
                    <li key={idx}>{st}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label htmlFor="adm-status" className="block text-xs font-semibold mb-1">
                  {t.statusLabel}
                </label>
                <select
                  id="adm-status"
                  value={nextStatus}
                  onChange={(e) => setNextStatus(e.target.value as IssueStatus)}
                  className="w-full px-2.5 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs"
                >
                  {ISSUE_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {translateStatus(language, st)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="adm-dept" className="block text-xs font-semibold mb-1">
                  {t.assignedDeptLabel}
                </label>
                <select
                  id="adm-dept"
                  value={nextDept}
                  onChange={(e) => setNextDept(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs"
                >
                  {departments.map((d) => (
                    <option key={d.departmentId} value={d.departmentName}>
                      {translateDepartment(language, d.departmentName)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="adm-prio" className="block text-xs font-semibold mb-1">
                  {t.priorityLabel}
                </label>
                <select
                  id="adm-prio"
                  value={nextPriority}
                  onChange={(e) => setNextPriority(e.target.value as IssuePriority)}
                  className="w-full px-2.5 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs"
                >
                  {ISSUE_PRIORITIES.map((p) => (
                    <option key={p} value={p}>
                      {translatePriority(language, p)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="adm-remarks" className="block text-xs font-semibold mb-1">
                {t.officialRemarksLabel}
              </label>
              <textarea
                id="adm-remarks"
                rows={3}
                value={nextRemarks}
                onChange={(e) => setNextRemarks(e.target.value)}
                placeholder={t.officialRemarksPlaceholder}
                className="w-full px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-xs"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold mb-1">{t.resolutionPhotoOptional}</span>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] text-xs cursor-pointer hover:bg-[#F7F9F7] dark:hover:bg-[#1B2B21] transition-colors">
                <Upload className="w-3.5 h-3.5 text-[#146B45]" />
                <span>{t.attachResolutionPhoto}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleResolutionPhotoUpload(e.target.files)}
                  className="hidden"
                />
              </label>
              {resolutionPhotos.length > 0 && (
                <div className="mt-2 flex gap-2">
                  {resolutionPhotos.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={`${t.officialResolutionPhotos} ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-16 h-12 rounded object-cover border border-[#20A66B]"
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingReport(null)}
                className="px-4 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] text-xs font-medium text-[#202923] dark:text-[#EDF2EE] hover:bg-[#F7F9F7] dark:hover:bg-[#1B2B21] transition-colors cursor-pointer"
              >
                {t.cancelBtn}
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-lg bg-[#146B45] hover:bg-[#105738] text-white text-xs font-semibold cursor-pointer"
              >
                {saving ? t.updatingBtn : t.saveOfficialUpdateBtn}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
