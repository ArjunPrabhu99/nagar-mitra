import { BELAGAVI_LOCALITIES } from '../constants/belagavi';
import {
  CivicReport,
  IssueCategory,
  IssuePriority,
  IssueStatus,
  ReportFilters,
} from '../types/civic';

const VALID_CATEGORIES: IssueCategory[] = [
  'Roads & Potholes',
  'Garbage & Waste Management',
  'Water Supply & Leakage',
  'Drainage & Sewage',
  'Streetlights & Electricity',
  'Traffic & Road Signals',
  'Public Toilets',
  'Parks & Public Spaces',
  'Pollution',
  'Stray Animals',
  'Damaged Public Property',
  'Construction Issues',
  'Other',
];

const VALID_PRIORITIES: IssuePriority[] = ['Low', 'Medium', 'High', 'Critical'];

const VALID_STATUSES: IssueStatus[] = [
  'Submitted',
  'Under Review',
  'Assigned to Department',
  'Work in Progress',
  'Resolved',
  'Closed',
];

export function haversineDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function tokenize(text: string): Set<string> {
  const stop = new Set(['the', 'and', 'for', 'near', 'with', 'this', 'that', 'from', 'road', 'area', 'issue']);
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !stop.has(w))
  );
}

export function textSimilarityScore(a: string, b: string): number {
  const tokensA = tokenize(a);
  const tokensB = tokenize(b);
  if (tokensA.size === 0 || tokensB.size === 0) return 0;
  let intersection = 0;
  for (const t of tokensA) {
    if (tokensB.has(t)) intersection++;
  }
  const union = tokensA.size + tokensB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

export interface DuplicateCandidate {
  report: CivicReport;
  distanceKm: number;
  similarity: number;
  score: number;
}

export function findPotentialDuplicates(
  draft: {
    title: string;
    description: string;
    category: IssueCategory | '';
    latitude: number | null;
    longitude: number | null;
  },
  existingReports: CivicReport[],
  maxResults = 3
): DuplicateCandidate[] {
  const combinedDraft = `${draft.title} ${draft.description}`.trim();
  if (combinedDraft.length < 4) return [];

  const candidates: DuplicateCandidate[] = [];

  for (const report of existingReports) {
    if (report.status === 'Closed') continue;

    const similarity = textSimilarityScore(
      combinedDraft,
      `${report.title} ${report.description} ${report.locality}`
    );

    const distanceKm =
      draft.latitude !== null && draft.longitude !== null
        ? haversineDistanceKm(draft.latitude, draft.longitude, report.latitude, report.longitude)
        : 999;

    const categoryMatch = draft.category && draft.category === report.category ? 0.2 : 0;
    const proximityBoost = distanceKm <= 0.6 ? 0.35 : distanceKm <= 1.5 ? 0.2 : 0;
    const score = similarity * 0.65 + categoryMatch + proximityBoost;

    if ((distanceKm <= 1.5 && (similarity >= 0.12 || categoryMatch > 0)) || similarity >= 0.28) {
      candidates.push({ report, distanceKm, similarity, score });
    }
  }

  return candidates.sort((a, b) => b.score - a.score).slice(0, maxResults);
}

export interface DashboardStats {
  total: number;
  resolved: number;
  inProgress: number;
  awaitingAction: number;
  critical: number;
  resolutionRatePercent: number;
  avgResolutionHours: number;
  totalCommunityConfirmations: number;
}

export function calculateDashboardStats(reports: CivicReport[]): DashboardStats {
  const total = reports.length;
  let resolved = 0;
  let inProgress = 0;
  let awaitingAction = 0;
  let critical = 0;
  let resolutionHoursSum = 0;
  let resolutionCount = 0;
  let totalCommunityConfirmations = 0;

  for (const r of reports) {
    totalCommunityConfirmations += r.supportCount || 0;
    if (r.priority === 'Critical' && r.status !== 'Resolved' && r.status !== 'Closed') {
      critical++;
    }
    if (r.status === 'Resolved' || r.status === 'Closed') {
      resolved++;
      const created = Date.parse(r.createdAt);
      const updated = Date.parse(r.updatedAt);
      if (!Number.isNaN(created) && !Number.isNaN(updated) && updated >= created) {
        resolutionHoursSum += (updated - created) / (1000 * 60 * 60);
        resolutionCount++;
      }
    } else if (
      r.status === 'Under Review' ||
      r.status === 'Assigned to Department' ||
      r.status === 'Work in Progress'
    ) {
      inProgress++;
    } else {
      awaitingAction++;
    }
  }

  const resolutionRatePercent = total === 0 ? 0 : Math.round((resolved / total) * 100);
  const avgResolutionHours =
    resolutionCount === 0 ? 34 : Math.max(4, Math.round(resolutionHoursSum / resolutionCount));

  return {
    total,
    resolved,
    inProgress,
    awaitingAction,
    critical,
    resolutionRatePercent,
    avgResolutionHours,
    totalCommunityConfirmations,
  };
}

export interface LocalityStat {
  locality: string;
  ward: string;
  total: number;
  unresolved: number;
  resolved: number;
  critical: number;
}

export function computeLocalityHotspots(reports: CivicReport[]): LocalityStat[] {
  const map: Record<string, LocalityStat> = {};

  for (const r of reports) {
    const key = r.locality || 'Belagavi Central';
    if (!map[key]) {
      map[key] = {
        locality: key,
        ward: r.ward || 'Ward 01',
        total: 0,
        unresolved: 0,
        resolved: 0,
        critical: 0,
      };
    }
    map[key].total++;
    if (r.status === 'Resolved' || r.status === 'Closed') {
      map[key].resolved++;
    } else {
      map[key].unresolved++;
      if (r.priority === 'Critical') {
        map[key].critical++;
      }
    }
  }

  return Object.values(map).sort((a, b) => b.unresolved - a.unresolved || b.total - a.total);
}

export interface CategoryStat {
  category: IssueCategory;
  count: number;
  resolved: number;
}

export function computeCategoryStats(reports: CivicReport[]): CategoryStat[] {
  const counts: Record<string, CategoryStat> = {};
  for (const r of reports) {
    if (!counts[r.category]) {
      counts[r.category] = { category: r.category, count: 0, resolved: 0 };
    }
    counts[r.category].count++;
    if (r.status === 'Resolved' || r.status === 'Closed') {
      counts[r.category].resolved++;
    }
  }
  return Object.values(counts).sort((a, b) => b.count - a.count);
}

export function filterReports(reports: CivicReport[], filters: ReportFilters): CivicReport[] {
  const q = filters.query.trim().toLowerCase();
  return reports.filter((r) => {
    if (filters.category !== 'All' && r.category !== filters.category) return false;
    if (filters.status !== 'All' && r.status !== filters.status) return false;
    if (filters.priority !== 'All' && r.priority !== filters.priority) return false;
    if (filters.locality !== 'All' && filters.locality !== '' && r.locality !== filters.locality) {
      return false;
    }
    if (filters.ward !== 'All' && filters.ward !== '' && r.ward !== filters.ward) {
      return false;
    }
    if (q) {
      const hay = `${r.trackingCode} ${r.title} ${r.description} ${r.locality} ${r.ward} ${r.address} ${r.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function generateTrackingCode(date = new Date(), suffixNum?: number): string {
  const year = date.getFullYear();
  const num = suffixNum ?? Math.floor(1000 + Math.random() * 9000);
  return `NM-BLG-${year}-${String(num).padStart(4, '0')}`;
}

export function extractPinCodeFromAddress(address: string): string {
  const match = address.match(/\b(590\d{3})\b/) || address.match(/\b(\d{6})\b/);
  return match ? match[1] : '';
}

export function matchBelagaviLocality(
  address: string,
  lat?: number,
  lng?: number
): { locality: string; ward: string; pinCode: string } {
  const lower = address.toLowerCase();
  for (const loc of BELAGAVI_LOCALITIES) {
    if (lower.includes(loc.name.toLowerCase())) {
      return { locality: loc.name, ward: loc.ward, pinCode: loc.pinCode };
    }
  }

  if (typeof lat === 'number' && typeof lng === 'number') {
    let best = BELAGAVI_LOCALITIES[0];
    let bestDist = Infinity;
    for (const loc of BELAGAVI_LOCALITIES) {
      const d = haversineDistanceKm(lat, lng, loc.lat, loc.lng);
      if (d < bestDist) {
        bestDist = d;
        best = loc;
      }
    }
    return { locality: best.name, ward: best.ward, pinCode: best.pinCode };
  }

  return { locality: 'Tilakwadi', ward: 'Ward 14', pinCode: '590006' };
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

/**
 * Mirrors firebase-blueprint.json & firestore.rules constraints for defensive client validation.
 */
export function validateReportPayload(payload: Partial<CivicReport>): ValidationResult {
  const errors: string[] = [];
  const idRegex = /^[a-zA-Z0-9_-]+$/;

  if (!payload.reportId || !idRegex.test(payload.reportId) || payload.reportId.length > 128) {
    errors.push('Invalid reportId format.');
  }
  if (!payload.userId || !idRegex.test(payload.userId) || payload.userId.length > 128) {
    errors.push('Invalid userId format.');
  }
  if (!payload.title || payload.title.trim().length < 4 || payload.title.trim().length > 160) {
    errors.push('Title must be between 4 and 160 characters.');
  }
  if (!payload.description || payload.description.trim().length < 10 || payload.description.trim().length > 2000) {
    errors.push('Description must be between 10 and 2000 characters.');
  }
  if (!payload.category || !VALID_CATEGORIES.includes(payload.category)) {
    errors.push('Select a valid issue category.');
  }
  if (!payload.priority || !VALID_PRIORITIES.includes(payload.priority)) {
    errors.push('Select a valid priority level.');
  }
  if (!payload.status || !VALID_STATUSES.includes(payload.status)) {
    errors.push('Invalid complaint status.');
  }
  if (
    typeof payload.latitude !== 'number' ||
    Number.isNaN(payload.latitude) ||
    payload.latitude < -90 ||
    payload.latitude > 90
  ) {
    errors.push('Valid GPS latitude is required.');
  }
  if (
    typeof payload.longitude !== 'number' ||
    Number.isNaN(payload.longitude) ||
    payload.longitude < -180 ||
    payload.longitude > 180
  ) {
    errors.push('Valid GPS longitude is required.');
  }
  if (!payload.address || payload.address.trim().length < 3 || payload.address.trim().length > 300) {
    errors.push('Address must be between 3 and 300 characters.');
  }
  if (!payload.locality || payload.locality.trim().length < 2 || payload.locality.trim().length > 100) {
    errors.push('Locality is required.');
  }
  if (payload.imageUrls && payload.imageUrls.length > 4) {
    errors.push('Maximum 4 photographs allowed.');
  }

  return { valid: errors.length === 0, errors };
}

export function reportsToCsv(reports: CivicReport[]): string {
  const headers = [
    'Tracking ID',
    'Title',
    'Category',
    'Priority',
    'Status',
    'Locality',
    'Ward',
    'PIN Code',
    'Address',
    'Latitude',
    'Longitude',
    'Assigned Department',
    'Confirmations',
    'Created At',
    'Updated At',
  ];

  const escapeCsv = (val: unknown) => {
    const str = String(val ?? '');
    if (/[",\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = reports.map((r) =>
    [
      r.trackingCode,
      r.title,
      r.category,
      r.priority,
      r.status,
      r.locality,
      r.ward,
      r.pinCode ?? '',
      r.address,
      r.latitude,
      r.longitude,
      r.assignedDepartment ?? 'Unassigned',
      r.supportCount,
      r.createdAt,
      r.updatedAt,
    ]
      .map(escapeCsv)
      .join(',')
  );

  return [headers.join(','), ...rows].join('\n');
}
