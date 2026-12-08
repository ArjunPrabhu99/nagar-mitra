import { BelagaviLocality, Department, IssueCategory, IssuePriority, IssueStatus } from '../types/civic';

export const BELAGAVI_CENTER = {
  lat: 15.8497,
  lng: 74.4977,
};

export const BELAGAVI_BOUNDS = {
  north: 15.92,
  south: 15.78,
  east: 74.58,
  west: 74.42,
};

export const BELAGAVI_LOCALITIES: BelagaviLocality[] = [
  { name: 'Tilakwadi', ward: 'Ward 14', pinCode: '590006', lat: 15.8384, lng: 74.5046 },
  { name: 'Shahapur', ward: 'Ward 22', pinCode: '590003', lat: 15.8463, lng: 74.5186 },
  { name: 'Camp', ward: 'Ward 08', pinCode: '590001', lat: 15.8594, lng: 74.4882 },
  { name: 'Sadashiv Nagar', ward: 'Ward 11', pinCode: '590019', lat: 15.8705, lng: 74.4968 },
  { name: 'Angol', ward: 'Ward 29', pinCode: '590006', lat: 15.8229, lng: 74.4972 },
  { name: 'Vadgaon', ward: 'Ward 25', pinCode: '590005', lat: 15.8321, lng: 74.5245 },
  { name: 'Udyambag', ward: 'Ward 34', pinCode: '590008', lat: 15.8142, lng: 74.4875 },
  { name: 'Hindalga', ward: 'Ward 03', pinCode: '590011', lat: 15.8628, lng: 74.4621 },
  { name: 'Hanuman Nagar', ward: 'Ward 12', pinCode: '590019', lat: 15.8768, lng: 74.4824 },
  { name: 'Nehru Nagar', ward: 'Ward 18', pinCode: '590010', lat: 15.8812, lng: 74.5162 },
  { name: 'Bhagya Nagar', ward: 'Ward 15', pinCode: '590006', lat: 15.8315, lng: 74.5082 },
  { name: 'RPD Cross', ward: 'Ward 16', pinCode: '590006', lat: 15.8351, lng: 74.5008 },
  { name: 'College Road', ward: 'Ward 09', pinCode: '590001', lat: 15.8562, lng: 74.5015 },
  { name: 'Khade Bazar', ward: 'Ward 19', pinCode: '590001', lat: 15.8518, lng: 74.5112 },
];

export const ISSUE_CATEGORIES: {
  name: IssueCategory;
  knName: string;
  color: string;
  department: string;
}[] = [
  { name: 'Roads & Potholes', knName: 'ರಸ್ತೆಗಳು ಮತ್ತು ಗುಂಡಿಗಳು', color: '#D97706', department: 'Roads Department' },
  { name: 'Garbage & Waste Management', knName: 'ಕಸ ಮತ್ತು ತ್ಯಾಜ್ಯ ನಿರ್ವಹಣೆ', color: '#65A30D', department: 'Sanitation Department' },
  { name: 'Water Supply & Leakage', knName: 'ನೀರು ಸರಬರಾಜು ಮತ್ತು ಸೋರಿಕೆ', color: '#0284C7', department: 'Water Supply Department' },
  { name: 'Drainage & Sewage', knName: 'ಒಳಚರಂಡಿ ಮತ್ತು ಕೊಳಚೆ', color: '#0F766E', department: 'Drainage Department' },
  { name: 'Streetlights & Electricity', knName: 'ಬೀದಿ ದೀಪಗಳು ಮತ್ತು ವಿದ್ಯುತ್', color: '#CA8A04', department: 'Electricity Department' },
  { name: 'Traffic & Road Signals', knName: 'ಸಂಚಾರ ಮತ್ತು ರಸ್ತೆ ಸಿಗ್ನಲ್‌ಗಳು', color: '#DC2626', department: 'Public Works Department' },
  { name: 'Public Toilets', knName: 'ಸಾರ್ವಜನಿಕ ಶೌಚಾಲಯಗಳು', color: '#4F46E5', department: 'Sanitation Department' },
  { name: 'Parks & Public Spaces', knName: 'ಉದ್ಯಾನವನಗಳು ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳು', color: '#146B45', department: 'Public Works Department' },
  { name: 'Pollution', knName: 'ಮಾಲಿನ್ಯ', color: '#7C3AED', department: 'Sanitation Department' },
  { name: 'Stray Animals', knName: 'ಬೀದಿ ಪ್ರಾಣಿಗಳು', color: '#B45309', department: 'Sanitation Department' },
  { name: 'Damaged Public Property', knName: 'ಹಾನಿಗೊಳಗಾದ ಸಾರ್ವಜನಿಕ ಆಸ್ತಿ', color: '#BE123C', department: 'Public Works Department' },
  { name: 'Construction Issues', knName: 'ನಿರ್ಮಾಣ ಸಮಸ್ಯೆಗಳು', color: '#475569', department: 'Public Works Department' },
  { name: 'Other', knName: 'ಇತರೆ', color: '#64748B', department: 'Public Works Department' },
];

export const ISSUE_STATUSES: IssueStatus[] = [
  'Submitted',
  'Under Review',
  'Assigned to Department',
  'Work in Progress',
  'Resolved',
  'Closed',
];

export const ISSUE_PRIORITIES: IssuePriority[] = ['Low', 'Medium', 'High', 'Critical'];

export const STATUS_COLORS: Record<IssueStatus, { text: string; dot: string; bg: string }> = {
  Submitted: { text: 'text-slate-700 dark:text-slate-300', dot: 'bg-slate-500', bg: 'bg-slate-100 dark:bg-slate-800' },
  'Under Review': { text: 'text-sky-700 dark:text-sky-300', dot: 'bg-sky-600', bg: 'bg-sky-50 dark:bg-sky-950/40' },
  'Assigned to Department': { text: 'text-indigo-700 dark:text-indigo-300', dot: 'bg-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-950/40' },
  'Work in Progress': { text: 'text-amber-700 dark:text-amber-300', dot: 'bg-amber-600', bg: 'bg-amber-50 dark:bg-amber-950/40' },
  Resolved: { text: 'text-[#146B45] dark:text-[#34D399]', dot: 'bg-[#20A66B]', bg: 'bg-emerald-50 dark:bg-emerald-950/40' },
  Closed: { text: 'text-[#202923] dark:text-slate-400', dot: 'bg-neutral-500', bg: 'bg-neutral-100 dark:bg-neutral-800' },
};

export const PRIORITY_STYLES: Record<IssuePriority, string> = {
  Low: 'text-slate-600 dark:text-slate-400',
  Medium: 'text-sky-700 dark:text-sky-400',
  High: 'text-amber-700 dark:text-amber-400 font-semibold',
  Critical: 'text-red-700 dark:text-red-400 font-semibold',
};

export const DEFAULT_DEPARTMENTS: Department[] = [
  {
    departmentId: 'dept-roads',
    departmentName: 'Roads Department',
    description: 'Asphalt maintenance, pothole patching, footpath repair, and speed breakers across Belagavi City Corporation wards.',
    headOfficer: 'Eng. Ramesh Patil',
    slaHours: 48,
  },
  {
    departmentId: 'dept-sanitation',
    departmentName: 'Sanitation Department',
    description: 'Door-to-door solid waste collection, market bin clearance, public toilet hygiene, and street sweeping.',
    headOfficer: 'Dr. Kavita Kulkarni',
    slaHours: 24,
  },
  {
    departmentId: 'dept-water',
    departmentName: 'Water Supply Department',
    description: '24x7 pipeline repair, valve leaks, overhead tank pressure balancing, and potable water quality.',
    headOfficer: 'Eng. Suresh Deshpande',
    slaHours: 18,
  },
  {
    departmentId: 'dept-electricity',
    departmentName: 'Electricity Department',
    description: 'LED streetlight maintenance, feeder pillar faults, timer calibration, and pole safety.',
    headOfficer: 'Eng. Prakash Naik',
    slaHours: 24,
  },
  {
    departmentId: 'dept-drainage',
    departmentName: 'Drainage Department',
    description: 'Stormwater desilting, underground UGD manhole covers, and monsoon flood prevention.',
    headOfficer: 'Eng. Anand Joshi',
    slaHours: 36,
  },
  {
    departmentId: 'dept-pwd',
    departmentName: 'Public Works Department',
    description: 'Parks, civic buildings, traffic islands, signage, and municipal asset restoration.',
    headOfficer: 'Eng. Meenakshi Biradar',
    slaHours: 72,
  },
];
