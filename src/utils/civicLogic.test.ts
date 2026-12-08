import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDashboardStats,
  computeLocalityHotspots,
  extractPinCodeFromAddress,
  filterReports,
  findPotentialDuplicates,
  generateTrackingCode,
  haversineDistanceKm,
  matchBelagaviLocality,
  reportsToCsv,
  validateReportPayload,
} from './civicLogic';
import { CivicReport } from '../types/civic';

const sampleReports: CivicReport[] = [
  {
    reportId: 'rep-1',
    trackingCode: 'NM-BLG-2026-1001',
    userId: 'user-1',
    reporterName: 'Asha Kulkarni',
    title: 'Deep waterlogged pothole near Tilakwadi 1st Gate',
    description: 'Large crater near railway crossing causing two-wheeler skids during evening traffic.',
    category: 'Roads & Potholes',
    priority: 'High',
    imageUrls: [],
    latitude: 15.8384,
    longitude: 74.5046,
    address: 'Khanapur Road, Tilakwadi, Belagavi 590006',
    locality: 'Tilakwadi',
    ward: 'Ward 14',
    pinCode: '590006',
    status: 'Work in Progress',
    assignedDepartment: 'Roads Department',
    supportCount: 18,
    createdAt: '2026-11-14T08:00:00.000Z',
    updatedAt: '2026-11-16T10:00:00.000Z',
  },
  {
    reportId: 'rep-2',
    trackingCode: 'NM-BLG-2026-1002',
    userId: 'user-2',
    reporterName: 'Vikram Patil',
    title: 'LED streetlight outage at Camp Bus Stand lane',
    description: 'Four consecutive streetlamps unlit near Camp circle since Monday.',
    category: 'Streetlights & Electricity',
    priority: 'Critical',
    imageUrls: [],
    latitude: 15.8594,
    longitude: 74.4882,
    address: 'Camp Main Road, Belagavi 590001',
    locality: 'Camp',
    ward: 'Ward 08',
    pinCode: '590001',
    status: 'Resolved',
    assignedDepartment: 'Electricity Department',
    supportCount: 9,
    createdAt: '2026-11-10T09:00:00.000Z',
    updatedAt: '2026-11-11T15:00:00.000Z',
  },
  {
    reportId: 'rep-3',
    trackingCode: 'NM-BLG-2026-1003',
    userId: 'user-3',
    reporterName: 'Meera Desai',
    title: 'Overflowing market bin in Khade Bazar',
    description: 'Waste container full near vegetable stalls creating odor.',
    category: 'Garbage & Waste Management',
    priority: 'Critical',
    imageUrls: [],
    latitude: 15.8518,
    longitude: 74.5112,
    address: 'Khade Bazar, Belagavi 590001',
    locality: 'Khade Bazar',
    ward: 'Ward 19',
    pinCode: '590001',
    status: 'Submitted',
    supportCount: 12,
    createdAt: '2026-11-17T07:00:00.000Z',
    updatedAt: '2026-11-17T07:00:00.000Z',
  },
];

test('haversineDistanceKm calculates realistic distance across Belagavi', () => {
  const dist = haversineDistanceKm(15.8384, 74.5046, 15.8594, 74.4882);
  assert.ok(dist > 2.5 && dist < 3.5);
});

test('calculateDashboardStats computes accurate counts and resolution percentage', () => {
  const stats = calculateDashboardStats(sampleReports);
  assert.equal(stats.total, 3);
  assert.equal(stats.resolved, 1);
  assert.equal(stats.inProgress, 1);
  assert.equal(stats.awaitingAction, 1);
  assert.equal(stats.critical, 1);
  assert.equal(stats.resolutionRatePercent, 33);
  assert.equal(stats.totalCommunityConfirmations, 39);
});

test('findPotentialDuplicates flags nearby similar reports in Tilakwadi', () => {
  const matches = findPotentialDuplicates(
    {
      title: 'Waterlogged pothole near Tilakwadi railway gate',
      description: 'Big pothole on Khanapur road near Tilakwadi crossing',
      category: 'Roads & Potholes',
      latitude: 15.8388,
      longitude: 74.5049,
    },
    sampleReports
  );
  assert.equal(matches.length, 1);
  assert.equal(matches[0].report.reportId, 'rep-1');
});

test('computeLocalityHotspots ranks unresolved areas accurately', () => {
  const hotspots = computeLocalityHotspots(sampleReports);
  assert.equal(hotspots.length, 3);
  assert.equal(hotspots[0].unresolved, 1);
});

test('filterReports filters by trackingCode, locality, and priority', () => {
  const filtered = filterReports(sampleReports, {
    query: 'NM-BLG-2026-1003',
    category: 'All',
    status: 'All',
    priority: 'Critical',
    locality: 'Khade Bazar',
    ward: 'All',
  });
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].reportId, 'rep-3');
});

test('extractPinCodeFromAddress and matchBelagaviLocality resolve Belagavi areas', () => {
  assert.equal(extractPinCodeFromAddress('RPD Cross, Belagavi, Karnataka 590006'), '590006');
  const loc = matchBelagaviLocality('Near Shahapur Market, Belagavi');
  assert.equal(loc.locality, 'Shahapur');
  assert.equal(loc.ward, 'Ward 22');
});

test('generateTrackingCode formats NM-BLG-YYYY-NNNN', () => {
  const code = generateTrackingCode(new Date('2026-11-18T00:00:00Z'), 42);
  assert.equal(code, 'NM-BLG-2026-0042');
});

test('validateReportPayload enforces required fields and rejects malformed payloads', () => {
  const invalid = validateReportPayload({
    reportId: '../bad-id',
    title: 'ab',
    description: 'short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.length >= 4);

  const valid = validateReportPayload(sampleReports[0]);
  assert.equal(valid.valid, true);
});

test('reportsToCsv escapes commas and outputs expected columns', () => {
  const csv = reportsToCsv(sampleReports);
  assert.ok(csv.includes('NM-BLG-2026-1001'));
  assert.ok(csv.includes('"Khanapur Road, Tilakwadi, Belagavi 590006"'));
});
