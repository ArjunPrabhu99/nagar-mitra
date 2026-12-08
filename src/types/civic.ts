export type IssueCategory =
  | 'Roads & Potholes'
  | 'Garbage & Waste Management'
  | 'Water Supply & Leakage'
  | 'Drainage & Sewage'
  | 'Streetlights & Electricity'
  | 'Traffic & Road Signals'
  | 'Public Toilets'
  | 'Parks & Public Spaces'
  | 'Pollution'
  | 'Stray Animals'
  | 'Damaged Public Property'
  | 'Construction Issues'
  | 'Other';

export type IssuePriority = 'Low' | 'Medium' | 'High' | 'Critical';

export type IssueStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Assigned to Department'
  | 'Work in Progress'
  | 'Resolved'
  | 'Closed';

export type UserRole = 'citizen' | 'officer' | 'admin';

export type Language = 'en' | 'hi' | 'mr' | 'kn';

export type ActiveTab =
  | 'dashboard'
  | 'report'
  | 'map'
  | 'my-reports'
  | 'community'
  | 'notifications'
  | 'profile'
  | 'admin';

export interface CivicReport {
  reportId: string;
  trackingCode: string;
  userId: string;
  reporterName: string;
  title: string;
  description: string;
  category: IssueCategory;
  priority: IssuePriority;
  imageUrls: string[];
  resolutionImageUrls?: string[];
  latitude: number;
  longitude: number;
  address: string;
  locality: string;
  ward: string;
  pinCode?: string;
  status: IssueStatus;
  assignedDepartment?: string;
  officialRemarks?: string;
  supportCount: number;
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
  isDemo?: boolean;
}

export interface ReportUpdate {
  updateId: string;
  reportId: string;
  status: IssueStatus;
  comment: string;
  updatedBy: string;
  updatedByName: string;
  timestamp: string;
  isDemo?: boolean;
}

export interface UserProfile {
  userId: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  city: string;
  ward: string;
  pinCode: string;
  photoUrl: string;
  notifyEmail: boolean;
  notifyPush: boolean;
  notifySms: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AppNotification {
  notificationId: string;
  userId: string;
  reportId?: string;
  trackingCode?: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  isDemo?: boolean;
}

export interface Department {
  departmentId: string;
  departmentName: string;
  description: string;
  headOfficer?: string;
  slaHours?: number;
}

export interface BelagaviLocality {
  name: string;
  ward: string;
  pinCode: string;
  lat: number;
  lng: number;
}

export interface ReportDraft {
  category: IssueCategory | '';
  title: string;
  description: string;
  priority: IssuePriority;
  imageUrls: string[];
  latitude: number | null;
  longitude: number | null;
  address: string;
  locality: string;
  ward: string;
  pinCode: string;
  step: number;
  savedAt: string;
}

export interface ReportFilters {
  query: string;
  category: IssueCategory | 'All';
  status: IssueStatus | 'All';
  priority: IssuePriority | 'All';
  locality: string;
  ward: string;
}
