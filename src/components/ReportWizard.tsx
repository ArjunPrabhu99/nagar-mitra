import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Camera,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Loader2,
  MapPin,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  BELAGAVI_LOCALITIES,
  ISSUE_CATEGORIES,
  ISSUE_PRIORITIES,
} from '../constants/belagavi';
import {
  translateCategory,
  translateDepartment,
  translatePriority,
} from '../constants/translations';
import { CivicReport, IssueCategory, IssuePriority } from '../types/civic';
import {
  extractPinCodeFromAddress,
  findPotentialDuplicates,
  matchBelagaviLocality,
} from '../utils/civicLogic';
import { CategoryIcon } from './CategoryIcon';
import { BelagaviMap } from './BelagaviMap';

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format.'));
      img.onload = () => {
        const maxDim = 960;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function ReportWizard() {
  const {
    draft,
    saveDraft,
    clearDraft,
    reports,
    submitNewReport,
    openReportDetail,
    supportReport,
    supportedIds,
    firebaseUser,
    language,
    t,
  } = useApp();

  const [step, setStep] = useState<number>(draft.step || 1);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiHint, setAiHint] = useState<string | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedReport, setSubmittedReport] = useState<CivicReport | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  const updateStep = (next: number) => {
    setErrorMsg(null);
    setStep(next);
    saveDraft({ step: next });
  };

  const potentialDuplicates = useMemo(
    () =>
      findPotentialDuplicates(
        {
          title: draft.title,
          description: draft.description,
          category: draft.category,
          latitude: draft.latitude,
          longitude: draft.longitude,
        },
        reports,
        2
      ),
    [draft.title, draft.description, draft.category, draft.latitude, draft.longitude, reports]
  );

  const handleAiAssist = async () => {
    setErrorMsg(null);
    setAiHint(null);
    if (!draft.title.trim() && !draft.description.trim()) {
      setErrorMsg(t.aiEmptyPromptError);
      return;
    }

    setAiLoading(true);
    try {
      const res = await fetch('/api/ai/assist-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: draft.title,
          description: draft.description,
          locality: draft.locality || 'Belagavi',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || t.aiProcessError);
        return;
      }
      const nextCat = (data.suggestedCategory as IssueCategory) || draft.category;
      const nextPrio = (data.suggestedPriority as IssuePriority) || draft.priority;
      saveDraft({
        category: nextCat,
        priority: nextPrio,
        description: data.improvedDescription || draft.description,
      });
      setAiHint(
        `${t.aiSuggestedPrefix} ${nextCat ? translateCategory(language, nextCat) : ''} (${translatePriority(
          language,
          nextPrio
        )} ${t.prioritySuffix}): ${data.reasoning}`
      );
    } catch {
      setErrorMsg(t.aiReachError);
    } finally {
      setAiLoading(false);
    }
  };

  const handleImageFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setErrorMsg(null);
    const remaining = 4 - draft.imageUrls.length;
    if (remaining <= 0) {
      setErrorMsg(t.maxPhotosError);
      return;
    }

    const selected = Array.from(files).slice(0, remaining);
    try {
      const compressed = await Promise.all(selected.map(compressImageFile));
      saveDraft({ imageUrls: [...draft.imageUrls, ...compressed] });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.errSubmitFailed);
    }
  };

  const removeImage = (idx: number) => {
    saveDraft({ imageUrls: draft.imageUrls.filter((_, i) => i !== idx) });
  };

  const resolveCoordinates = async (lat: number, lng: number) => {
    const matched = matchBelagaviLocality('', lat, lng);
    saveDraft({
      latitude: Number(lat.toFixed(6)),
      longitude: Number(lng.toFixed(6)),
      locality: matched.locality,
      ward: matched.ward,
      pinCode: matched.pinCode,
      address: draft.address || `${matched.locality}, ${matched.ward}, Belagavi, Karnataka ${matched.pinCode}`,
    });

    try {
      const resp = await fetch(`/api/geocode/reverse?lat=${lat}&lng=${lng}`);
      if (resp.status === 429) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        return;
      }
      if (resp.ok) {
        const data = (await resp.json()) as {
          formattedAddress?: string;
          pinCode?: string;
          localityHint?: string;
        };
        const formatted = data.formattedAddress || '';
        const locMatch = matchBelagaviLocality(`${formatted} ${data.localityHint ?? ''}`, lat, lng);
        const pin = data.pinCode || extractPinCodeFromAddress(formatted) || locMatch.pinCode;
        saveDraft({
          latitude: Number(lat.toFixed(6)),
          longitude: Number(lng.toFixed(6)),
          address: formatted || `${locMatch.locality}, Belagavi ${pin}`,
          locality: locMatch.locality,
          ward: locMatch.ward,
          pinCode: pin,
        });
      }
    } catch {
      // Keep local Belagavi locality match if reverse geocoding unavailable
    }
  };

  const handleUseCurrentGps = () => {
    setErrorMsg(null);
    if (!('geolocation' in navigator)) {
      setGpsStatus(t.gpsUnsupported);
      return;
    }

    setGpsLoading(true);
    setGpsStatus(t.gpsRequesting);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        await resolveCoordinates(latitude, longitude);
        setGpsLoading(false);
        setGpsStatus(
          `${t.gpsCapturedPrefix} (${latitude.toFixed(5)}° N, ${longitude.toFixed(5)}° E · ±${Math.round(accuracy)}m).`
        );
      },
      (err) => {
        setGpsLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setGpsStatus(t.gpsPermissionDenied);
        } else {
          setGpsStatus(t.gpsSignalError);
        }
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleNextFromStep = () => {
    setErrorMsg(null);
    if (step === 1) {
      if (!draft.category) {
        setErrorMsg(t.errSelectCategory);
        return;
      }
      updateStep(2);
    } else if (step === 2) {
      if (draft.title.trim().length < 4) {
        setErrorMsg(t.errShortTitle);
        return;
      }
      if (draft.description.trim().length < 10) {
        setErrorMsg(t.errShortDesc);
        return;
      }
      updateStep(3);
    } else if (step === 3) {
      updateStep(4);
    } else if (step === 4) {
      if (draft.latitude === null || draft.longitude === null) {
        setErrorMsg(t.errMissingCoords);
        return;
      }
      if (draft.address.trim().length < 3) {
        setErrorMsg(t.errShortAddress);
        return;
      }
      updateStep(5);
    }
  };

  const handleSubmit = async () => {
    if (!draft.category || draft.latitude === null || draft.longitude === null) {
      setErrorMsg(t.errMissingCatOrCoords);
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);
    try {
      const created = await submitNewReport({
        title: draft.title,
        description: draft.description,
        category: draft.category,
        priority: draft.priority,
        imageUrls: draft.imageUrls,
        latitude: draft.latitude,
        longitude: draft.longitude,
        address: draft.address,
        locality: draft.locality || 'Tilakwadi',
        ward: draft.ward || 'Ward 14',
        pinCode: draft.pinCode || '590006',
      });
      clearDraft();
      setSubmittedReport(created);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.errSubmitFailed);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedReport) {
    return (
      <div className="max-w-2xl mx-auto bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-6 sm:p-8 text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#EEF5F0] dark:bg-[#1B2B21] text-[#146B45] dark:text-[#34D399] flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold text-[#202923] dark:text-[#EDF2EE]">
          {t.successTitle}
        </h1>
        <p className="mt-2 text-sm text-[#5B675F] dark:text-[#98A69D]">
          {t.successPrefix} ({submittedReport.locality}, {submittedReport.ward}){' '}
          {submittedReport.isDemo ? t.successDemoSuffix : t.successLiveSuffix}
        </p>

        <div className="mt-5 p-4 rounded-xl bg-[#F7F9F7] dark:bg-[#0D1410] border border-[#E2E8E3] dark:border-[#243229]">
          <span className="text-xs text-[#78847D] dark:text-[#98A69D] block">
            {t.uniqueTrackingId}
          </span>
          <span className="mt-1 block font-mono text-xl font-bold tracking-wide text-[#146B45] dark:text-[#34D399]">
            {submittedReport.trackingCode}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              const id = submittedReport.reportId;
              setSubmittedReport(null);
              setStep(1);
              openReportDetail(id);
            }}
            className="px-5 py-2.5 rounded-lg bg-[#146B45] hover:bg-[#105738] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {t.viewComplaintDetails}
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmittedReport(null);
              setStep(1);
            }}
            className="px-4 py-2.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] text-sm font-medium text-[#202923] dark:text-[#EDF2EE] hover:bg-[#F7F9F7] dark:hover:bg-[#1B2B21] cursor-pointer"
          >
            {t.submitAnotherReport}
          </button>
        </div>
      </div>
    );
  }

  const stepTitles = [
    t.step1Short,
    t.step2Short,
    t.step3Short,
    t.step4Short,
    t.step5Short,
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#202923] dark:text-[#EDF2EE]">
            {t.wizardTitle}
          </h1>
          <p className="text-sm text-[#5B675F] dark:text-[#98A69D]">
            {t.wizardSubtitle}
          </p>
        </div>
        {(draft.title || draft.category || draft.imageUrls.length > 0) && (
          <button
            type="button"
            onClick={() => {
              clearDraft();
              setStep(1);
              setAiHint(null);
              setGpsStatus(null);
            }}
            className="text-xs font-medium text-[#78847D] hover:text-red-600 underline self-start sm:self-auto cursor-pointer"
          >
            {t.resetDraft}
          </button>
        )}
      </div>

      {/* Stepper */}
      <nav aria-label={t.wizardTitle} className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-3 sm:p-4">
        <ol className="grid grid-cols-5 gap-2">
          {stepTitles.map((label, idx) => {
            const num = idx + 1;
            const active = step === num;
            const done = step > num;
            return (
              <li key={idx}>
                <button
                  type="button"
                  onClick={() => num <= step && updateStep(num)}
                  disabled={num > step}
                  className={`w-full flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2 p-1.5 rounded-lg text-left transition-colors ${
                    active
                      ? 'bg-[#EEF5F0] dark:bg-[#1B2B21] text-[#146B45] dark:text-[#34D399]'
                      : done
                      ? 'text-[#146B45] dark:text-[#34D399] cursor-pointer'
                      : 'text-[#78847D] dark:text-[#98A69D] opacity-70'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-mono font-semibold flex items-center justify-center shrink-0 ${
                      active || done
                        ? 'bg-[#146B45] text-white'
                        : 'bg-[#E2E8E3] dark:bg-[#243229] text-[#4B5850] dark:text-[#98A69D]'
                    }`}
                  >
                    {done ? <Check className="w-3.5 h-3.5" /> : num}
                  </span>
                  <span className="hidden md:inline text-xs font-semibold truncate">{label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {errorMsg && (
        <div
          role="alert"
          className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl p-3.5 flex items-start gap-2.5 text-sm text-red-800 dark:text-red-300"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Step Content */}
      <div className="bg-white dark:bg-[#141E18] border border-[#E2E8E3] dark:border-[#243229] rounded-xl p-5 sm:p-6">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#202923] dark:text-[#EDF2EE]">
                {t.step1Heading}
              </h2>
              <p className="text-xs text-[#78847D] dark:text-[#98A69D] mt-0.5">
                {t.step1Sub}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {ISSUE_CATEGORIES.map((cat) => {
                const selected = draft.category === cat.name;
                return (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => saveDraft({ category: cat.name })}
                    aria-pressed={selected}
                    className={`p-3.5 rounded-xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                      selected
                        ? 'border-[#146B45] bg-[#EEF5F0] dark:bg-[#1B2B21] ring-1 ring-[#146B45]'
                        : 'border-[#E2E8E3] dark:border-[#243229] hover:border-[#9EB3A6] dark:hover:border-[#395042]'
                    }`}
                  >
                    <span
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-white shrink-0"
                      style={{ backgroundColor: cat.color }}
                    >
                      <CategoryIcon category={cat.name} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-sm font-semibold text-[#202923] dark:text-[#EDF2EE] leading-snug">
                        {translateCategory(language, cat.name)}
                      </span>
                      <span className="block text-[11px] text-[#78847D] dark:text-[#98A69D] mt-0.5">
                        {translateDepartment(language, cat.department)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#202923] dark:text-[#EDF2EE]">
                  {t.step2Heading}
                </h2>
                <p className="text-xs text-[#78847D] dark:text-[#98A69D]">
                  {t.step2Sub}
                </p>
              </div>
              <button
                type="button"
                onClick={handleAiAssist}
                disabled={aiLoading}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#146B45] text-[#146B45] dark:text-[#34D399] dark:border-[#34D399] text-xs font-semibold hover:bg-[#EEF5F0] dark:hover:bg-[#1B2B21] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                {aiLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5" />
                )}
                <span>{aiLoading ? t.aiAnalyzing : t.aiAssistBtn}</span>
              </button>
            </div>

            {aiHint && (
              <div className="p-3 rounded-lg bg-[#EEF5F0] dark:bg-[#1B2B21] text-xs text-[#146B45] dark:text-[#34D399]">
                {aiHint}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="report-title"
                  className="block text-xs font-semibold text-[#202923] dark:text-[#EDF2EE] mb-1.5"
                >
                  {t.problemTitleLabel}
                </label>
                <input
                  id="report-title"
                  type="text"
                  maxLength={160}
                  value={draft.title}
                  onChange={(e) => saveDraft({ title: e.target.value })}
                  placeholder={t.problemTitlePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-sm text-[#202923] dark:text-[#EDF2EE] focus:outline-none focus:ring-2 focus:ring-[#146B45]"
                />
              </div>

              <div>
                <label
                  htmlFor="report-desc"
                  className="block text-xs font-semibold text-[#202923] dark:text-[#EDF2EE] mb-1.5"
                >
                  {t.descriptionLabel}
                </label>
                <textarea
                  id="report-desc"
                  rows={4}
                  maxLength={2000}
                  value={draft.description}
                  onChange={(e) => saveDraft({ description: e.target.value })}
                  placeholder={t.descriptionPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-sm text-[#202923] dark:text-[#EDF2EE] focus:outline-none focus:ring-2 focus:ring-[#146B45]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="report-category"
                    className="block text-xs font-semibold text-[#202923] dark:text-[#EDF2EE] mb-1.5"
                  >
                    {t.categoryLabel}
                  </label>
                  <select
                    id="report-category"
                    value={draft.category}
                    onChange={(e) => saveDraft({ category: e.target.value as IssueCategory })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-sm text-[#202923] dark:text-[#EDF2EE]"
                  >
                    <option value="">{t.selectCategoryPlaceholder}</option>
                    {ISSUE_CATEGORIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {translateCategory(language, c.name)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#202923] dark:text-[#EDF2EE] mb-1.5">
                    {t.priorityLevelLabel}
                  </span>
                  <div className="grid grid-cols-4 gap-1.5 p-1 bg-[#F7F9F7] dark:bg-[#0D1410] rounded-lg border border-[#E2E8E3] dark:border-[#243229]">
                    {ISSUE_PRIORITIES.map((p) => {
                      const active = draft.priority === p;
                      return (
                        <button
                          key={p}
                          type="button"
                          onClick={() => saveDraft({ priority: p })}
                          className={`py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#146B45] text-white'
                              : 'text-[#5B675F] dark:text-[#98A69D] hover:text-[#202923] dark:hover:text-[#EDF2EE]'
                          }`}
                        >
                          {translatePriority(language, p)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Duplicate Suggestions */}
              {potentialDuplicates.length > 0 && (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 space-y-2">
                  <p className="text-xs font-semibold text-amber-900 dark:text-amber-300">
                    {t.duplicateWarningTitle}
                  </p>
                  <div className="space-y-2">
                    {potentialDuplicates.map(({ report, distanceKm }) => (
                      <div
                        key={report.reportId}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white dark:bg-[#141E18] p-2.5 rounded-lg border border-amber-200/70 dark:border-amber-900/50 text-xs"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[#146B45] dark:text-[#34D399] font-semibold">
                            {report.trackingCode}
                          </span>{' '}
                          · {report.locality}
                          {distanceKm < 50 ? ` (${distanceKm.toFixed(1)} km)` : ''}
                          <p className="font-medium text-[#202923] dark:text-[#EDF2EE] truncate">
                            {report.title}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => supportReport(report)}
                            disabled={supportedIds.includes(report.reportId)}
                            className="px-2.5 py-1 rounded bg-[#EEF5F0] dark:bg-[#1B2B21] text-[#146B45] dark:text-[#34D399] font-semibold cursor-pointer"
                          >
                            {supportedIds.includes(report.reportId) ? t.confirmedAction : t.confirmExisting}
                          </button>
                          <button
                            type="button"
                            onClick={() => openReportDetail(report.reportId)}
                            className="underline text-[#5B675F] cursor-pointer"
                          >
                            {t.viewAction}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#202923] dark:text-[#EDF2EE]">
                {t.step3Heading}
              </h2>
              <p className="text-xs text-[#78847D] dark:text-[#98A69D]">
                {t.step3Sub}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => void handleImageFiles(e.target.files)}
                className="hidden"
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => void handleImageFiles(e.target.files)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-sm font-medium text-[#202923] dark:text-[#EDF2EE] hover:border-[#146B45] cursor-pointer"
              >
                <Upload className="w-4 h-4 text-[#146B45]" />
                <span>{t.uploadPhotosBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-sm font-medium text-[#202923] dark:text-[#EDF2EE] hover:border-[#146B45] cursor-pointer"
              >
                <Camera className="w-4 h-4 text-[#146B45]" />
                <span>{t.cameraPhotoBtn}</span>
              </button>
            </div>

            {draft.imageUrls.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {draft.imageUrls.map((src, idx) => (
                  <div
                    key={idx}
                    className="relative group rounded-lg overflow-hidden border border-[#E2E8E3] dark:border-[#243229] aspect-[4/3] bg-[#F7F9F7]"
                  >
                    <img
                      src={src}
                      alt={`${t.photographsLabel} ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      aria-label={`${t.photographsLabel} ${idx + 1}`}
                      className="absolute top-1.5 right-1.5 p-1.5 rounded-md bg-black/70 text-white hover:bg-red-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-10 px-4 border border-dashed border-[#C9D3CC] dark:border-[#2C3E33] rounded-xl text-center text-xs text-[#78847D] dark:text-[#98A69D]">
                {t.noPhotosYet}
              </div>
            )}
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#202923] dark:text-[#EDF2EE]">
                  {t.step4Heading}
                </h2>
                <p className="text-xs text-[#78847D] dark:text-[#98A69D]">
                  {t.step4Sub}
                </p>
              </div>
              <button
                type="button"
                onClick={handleUseCurrentGps}
                disabled={gpsLoading}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#146B45] hover:bg-[#105738] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                {gpsLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Crosshair className="w-3.5 h-3.5" />
                )}
                <span>{t.useCurrentLocation}</span>
              </button>
            </div>

            {gpsStatus && (
              <p className="text-xs text-[#146B45] dark:text-[#34D399] font-medium">{gpsStatus}</p>
            )}

            {/* Quick Belagavi Locality Picker */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-[#78847D] mr-1">{t.quickBelagaviAreas}</span>
              {BELAGAVI_LOCALITIES.slice(0, 7).map((loc) => (
                <button
                  key={loc.name}
                  type="button"
                  onClick={() => {
                    saveDraft({
                      latitude: loc.lat,
                      longitude: loc.lng,
                      locality: loc.name,
                      ward: loc.ward,
                      pinCode: loc.pinCode,
                      address: `${loc.name}, ${loc.ward}, Belagavi, Karnataka ${loc.pinCode}`,
                    });
                    setGpsStatus(`${t.pinPlacedPrefix} ${loc.name} (${loc.pinCode}). ${t.pinPlacedSuffix}`);
                  }}
                  className={`px-2 py-1 rounded text-xs border transition-colors cursor-pointer ${
                    draft.locality === loc.name && draft.latitude !== null
                      ? 'border-[#146B45] bg-[#EEF5F0] dark:bg-[#1B2B21] text-[#146B45] dark:text-[#34D399] font-medium'
                      : 'border-[#E2E8E3] dark:border-[#243229] text-[#5B675F] dark:text-[#98A69D] hover:border-[#146B45]'
                  }`}
                >
                  {loc.name}
                </button>
              ))}
            </div>

            <BelagaviMap
              pickerPosition={
                draft.latitude !== null && draft.longitude !== null
                  ? { lat: draft.latitude, lng: draft.longitude }
                  : null
              }
              onPickPosition={(lat, lng) => void resolveCoordinates(lat, lng)}
              onAddressResolved={(info) => saveDraft(info)}
              heightClass="h-[340px]"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="sm:col-span-2">
                <label
                  htmlFor="report-address"
                  className="block text-xs font-semibold text-[#202923] dark:text-[#EDF2EE] mb-1"
                >
                  {t.streetAddressLabel}
                </label>
                <input
                  id="report-address"
                  type="text"
                  value={draft.address}
                  onChange={(e) => saveDraft({ address: e.target.value })}
                  placeholder={t.streetAddressPlaceholder}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-sm text-[#202923] dark:text-[#EDF2EE]"
                />
              </div>

              <div>
                <label
                  htmlFor="report-pincode"
                  className="block text-xs font-semibold text-[#202923] dark:text-[#EDF2EE] mb-1"
                >
                  {t.pinAndWardLabel}
                </label>
                <div className="flex gap-2">
                  <input
                    id="report-pincode"
                    type="text"
                    maxLength={6}
                    value={draft.pinCode}
                    onChange={(e) => saveDraft({ pinCode: e.target.value })}
                    placeholder="590006"
                    className="w-24 px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-sm font-mono tabular-nums text-[#202923] dark:text-[#EDF2EE]"
                  />
                  <input
                    aria-label={t.belagaviWardLabel}
                    type="text"
                    value={draft.ward}
                    onChange={(e) => saveDraft({ ward: e.target.value })}
                    className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] bg-[#F7F9F7] dark:bg-[#0D1410] text-sm text-[#202923] dark:text-[#EDF2EE]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#5B675F] dark:text-[#98A69D] font-mono tabular-nums">
              <span>
                {t.latitudeLabel}: {draft.latitude !== null ? `${draft.latitude.toFixed(6)}° N` : t.notSet}
              </span>
              <span>
                {t.longitudeLabel}: {draft.longitude !== null ? `${draft.longitude.toFixed(6)}° E` : t.notSet}
              </span>
              <span>{t.localityLabel}: {draft.locality || 'Belagavi'}</span>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#202923] dark:text-[#EDF2EE]">
                {t.step5Heading}
              </h2>
              <p className="text-xs text-[#78847D] dark:text-[#98A69D]">
                {t.step5Sub}
              </p>
            </div>

            {!firebaseUser && (
              <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs text-amber-900 dark:text-amber-300">
                {t.guestNotice}
              </div>
            )}

            <dl className="divide-y divide-[#EDF1EE] dark:divide-[#1E2B23] text-sm">
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-xs font-semibold text-[#78847D]">{t.categoryAndPriority}</dt>
                <dd className="sm:col-span-2 font-medium text-[#202923] dark:text-[#EDF2EE]">
                  {draft.category ? translateCategory(language, draft.category as IssueCategory) : ''} ·{' '}
                  {translatePriority(language, draft.priority)} {t.prioritySuffix}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-xs font-semibold text-[#78847D]">{t.problemTitleLabel.replace(' *', '')}</dt>
                <dd className="sm:col-span-2 font-semibold text-[#202923] dark:text-[#EDF2EE]">
                  {draft.title}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-xs font-semibold text-[#78847D]">{t.descriptionLabel.replace(' *', '')}</dt>
                <dd className="sm:col-span-2 text-[#4B5850] dark:text-[#BCC8C0]">
                  {draft.description}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-xs font-semibold text-[#78847D]">{t.belagaviLocation}</dt>
                <dd className="sm:col-span-2 text-[#202923] dark:text-[#EDF2EE]">
                  <p>{draft.address}</p>
                  <p className="mt-1 text-xs font-mono text-[#78847D] tabular-nums">
                    {draft.locality}, {draft.ward} · {t.pinCodeLabel} {draft.pinCode} · ({draft.latitude?.toFixed(6)},{' '}
                    {draft.longitude?.toFixed(6)})
                  </p>
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-xs font-semibold text-[#78847D]">{t.photographsLabel}</dt>
                <dd className="sm:col-span-2">
                  {draft.imageUrls.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {draft.imageUrls.map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt={`${t.photographsLabel} ${i + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-20 h-16 object-cover rounded-lg border border-[#E2E8E3] dark:border-[#243229]"
                        />
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs text-[#78847D]">{t.noPhotosAttached}</span>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        )}

        {/* Footer Controls */}
        <div className="mt-6 pt-4 border-t border-[#EDF1EE] dark:border-[#1E2B23] flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => updateStep(step - 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E2E8E3] dark:border-[#243229] text-sm font-medium text-[#202923] dark:text-[#EDF2EE] hover:bg-[#F7F9F7] dark:hover:bg-[#1B2B21] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{t.previousBtn}</span>
            </button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <button
              type="button"
              onClick={handleNextFromStep}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#146B45] hover:bg-[#105738] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>{t.continueBtn}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#146B45] hover:bg-[#105738] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <MapPin className="w-4 h-4" />
              )}
              <span>{submitting ? t.submittingBtn : t.submitReport}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
