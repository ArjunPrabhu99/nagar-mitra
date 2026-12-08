import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import {
  ActiveTab,
  AppNotification,
  CivicReport,
  Department,
  IssueCategory,
  IssuePriority,
  IssueStatus,
  Language,
  ReportDraft,
  ReportUpdate,
  UserProfile,
} from '../types/civic';
import { DEFAULT_DEPARTMENTS } from '../constants/belagavi';
import { DEMO_NOTIFICATIONS, DEMO_REPORTS, DEMO_REPORT_UPDATES } from '../data/demoReports';
import { TRANSLATIONS, TranslationSchema } from '../constants/translations';
import { generateTrackingCode, validateReportPayload } from '../utils/civicLogic';

const DRAFT_STORAGE_KEY = 'nagar_mitra_belagavi_draft_v1';
const LOCAL_REPORTS_KEY = 'nagar_mitra_local_reports_v1';
const LOCAL_SUPPORT_KEY = 'nagar_mitra_local_support_v1';
const LANG_STORAGE_KEY = 'nagar_mitra_lang_v1';
const BOOTSTRAPPED_ADMIN_EMAIL = 'guyinroblox7777@gmail.com';

interface AppContextValue {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  selectedReportId: string | null;
  setSelectedReportId: (id: string | null) => void;
  openReportDetail: (reportId: string) => void;
  quickStartCategory: IssueCategory | '';
  startReportWithCategory: (cat?: IssueCategory) => void;

  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationSchema;
  darkMode: boolean;
  toggleDarkMode: () => void;

  authReady: boolean;
  firebaseUser: User | null;
  userProfile: UserProfile | null;
  isAdmin: boolean;
  demoOfficerMode: boolean;
  setDemoOfficerMode: (val: boolean) => void;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (patch: Partial<UserProfile>) => Promise<void>;

  reports: CivicReport[];
  reportsLoading: boolean;
  reportUpdates: Record<string, ReportUpdate[]>;
  notifications: AppNotification[];
  unreadCount: number;
  departments: Department[];
  supportedIds: string[];

  submitNewReport: (input: {
    title: string;
    description: string;
    category: IssueCategory;
    priority: IssuePriority;
    imageUrls: string[];
    latitude: number;
    longitude: number;
    address: string;
    locality: string;
    ward: string;
    pinCode: string;
  }) => Promise<CivicReport>;

  supportReport: (report: CivicReport) => Promise<void>;
  markNotificationRead: (notificationId: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;

  adminUpdateReport: (
    report: CivicReport,
    updates: {
      status?: IssueStatus;
      assignedDepartment?: string;
      officialRemarks?: string;
      priority?: IssuePriority;
      resolutionImageUrls?: string[];
    }
  ) => Promise<void>;
  addDepartment: (dept: Omit<Department, 'departmentId'>) => Promise<void>;

  draft: ReportDraft;
  saveDraft: (next: Partial<ReportDraft>) => void;
  clearDraft: () => void;

  gmpQuotaExceeded: boolean;
}

const DEFAULT_DRAFT: ReportDraft = {
  category: '',
  title: '',
  description: '',
  priority: 'Medium',
  imageUrls: [],
  latitude: null,
  longitude: null,
  address: '',
  locality: 'Tilakwadi',
  ward: 'Ward 14',
  pinCode: '590006',
  step: 1,
  savedAt: '',
};

const AppContext = createContext<AppContextValue | null>(null);

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function toIsoTimestamp(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val && typeof (val as { toDate: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  return new Date().toISOString();
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [quickStartCategory, setQuickStartCategory] = useState<IssueCategory | ''>('');

  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'hi' || saved === 'mr' || saved === 'kn') return saved;
    } catch {
      // ignore
    }
    return 'en';
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('nagar_mitra_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAdminDoc, setIsAdminDoc] = useState(false);
  const [demoOfficerMode, setDemoOfficerMode] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [liveReports, setLiveReports] = useState<CivicReport[]>([]);
  const [localSubmittedReports, setLocalSubmittedReports] = useState<CivicReport[]>(() =>
    loadStoredJson<CivicReport[]>(LOCAL_REPORTS_KEY, [])
  );
  const [demoMutations, setDemoMutations] = useState<Record<string, Partial<CivicReport>>>({});
  const [reportsLoading, setReportsLoading] = useState(false);

  const [liveUpdates, setLiveUpdates] = useState<Record<string, ReportUpdate[]>>({});
  const [localUpdates, setLocalUpdates] = useState<Record<string, ReportUpdate[]>>({});
  const [liveNotifications, setLiveNotifications] = useState<AppNotification[]>([]);
  const [localNotifications, setLocalNotifications] = useState<AppNotification[]>(DEMO_NOTIFICATIONS);
  const [departments, setDepartments] = useState<Department[]>(DEFAULT_DEPARTMENTS);
  const [supportedIds, setSupportedIds] = useState<string[]>(() =>
    loadStoredJson<string[]>(LOCAL_SUPPORT_KEY, [])
  );

  const [draft, setDraft] = useState<ReportDraft>(() =>
    loadStoredJson<ReportDraft>(DRAFT_STORAGE_KEY, DEFAULT_DRAFT)
  );
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // ignore
    }
  }, [language]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('nagar_mitra_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    const handler = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  const toggleDarkMode = useCallback(() => setDarkMode((prev) => !prev), []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  // Auth State & Profile Sync
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (!user) {
        setUserProfile(null);
        setIsAdminDoc(false);
        setAuthReady(true);
        return;
      }

      try {
        // Check admin collection
        const adminSnap = await getDoc(doc(db, 'admins', user.uid));
        setIsAdminDoc(adminSnap.exists());

        const userRef = doc(db, 'users', user.uid);
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          const data = snap.data();
          setUserProfile({
            userId: data.userId,
            name: data.name,
            email: data.email,
            phone: data.phone ?? '',
            role: data.role ?? 'citizen',
            city: data.city ?? 'Belagavi',
            ward: data.ward ?? 'Ward 14',
            pinCode: data.pinCode ?? '590006',
            photoUrl: data.photoUrl ?? '/src/assets/images/citizen_avatar_profile_1795007935682.jpg',
            notifyEmail: data.notifyEmail ?? true,
            notifyPush: data.notifyPush ?? true,
            notifySms: data.notifySms ?? false,
            createdAt: toIsoTimestamp(data.createdAt),
            updatedAt: toIsoTimestamp(data.updatedAt),
          });
        } else if (user.emailVerified) {
          const fallbackProfile: UserProfile = {
            userId: user.uid,
            name: user.displayName || user.email?.split('@')[0] || 'Belagavi Citizen',
            email: user.email || '',
            phone: '',
            role: 'citizen',
            city: 'Belagavi',
            ward: 'Ward 14',
            pinCode: '590006',
            photoUrl: user.photoURL || '/src/assets/images/citizen_avatar_profile_1795007935682.jpg',
            notifyEmail: true,
            notifyPush: true,
            notifySms: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          await setDoc(userRef, {
            userId: fallbackProfile.userId,
            name: fallbackProfile.name,
            email: fallbackProfile.email,
            phone: fallbackProfile.phone,
            role: 'citizen',
            city: fallbackProfile.city,
            ward: fallbackProfile.ward,
            pinCode: fallbackProfile.pinCode,
            photoUrl: fallbackProfile.photoUrl,
            notifyEmail: true,
            notifyPush: true,
            notifySms: false,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          setUserProfile(fallbackProfile);
        }
      } catch (err) {
        console.warn('Profile sync note:', err);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsub();
  }, []);

  // Firestore Real-Time Listeners (only when signed in)
  useEffect(() => {
    if (!authReady || !firebaseUser) {
      setLiveReports([]);
      setLiveNotifications([]);
      return;
    }

    setReportsLoading(true);
    const reportsQuery = query(
      collection(db, 'reports'),
      orderBy('createdAt', 'desc')
    );

    const unsubReports = onSnapshot(
      reportsQuery,
      (snap) => {
        const items: CivicReport[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            reportId: d.id,
            trackingCode: data.trackingCode,
            userId: data.userId,
            reporterName: data.reporterName,
            title: data.title,
            description: data.description,
            category: data.category,
            priority: data.priority,
            imageUrls: Array.isArray(data.imageUrls) ? data.imageUrls : [],
            resolutionImageUrls: Array.isArray(data.resolutionImageUrls) ? data.resolutionImageUrls : [],
            latitude: Number(data.latitude),
            longitude: Number(data.longitude),
            address: data.address,
            locality: data.locality,
            ward: data.ward,
            pinCode: data.pinCode ?? '',
            status: data.status,
            assignedDepartment: data.assignedDepartment,
            officialRemarks: data.officialRemarks,
            supportCount: Number(data.supportCount ?? 0),
            createdAt: toIsoTimestamp(data.createdAt),
            updatedAt: toIsoTimestamp(data.updatedAt),
            isDemo: false,
          };
        });
        setLiveReports(items);
        setReportsLoading(false);
      },
      (err) => {
        setReportsLoading(false);
        handleFirestoreError(err, OperationType.LIST, 'reports');
      }
    );

    const notifQuery = query(
      collection(db, 'notifications'),
      where('userId', '==', firebaseUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubNotifs = onSnapshot(
      notifQuery,
      (snap) => {
        const items: AppNotification[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            notificationId: d.id,
            userId: data.userId,
            reportId: data.reportId,
            trackingCode: data.trackingCode,
            title: data.title,
            message: data.message,
            isRead: Boolean(data.isRead),
            createdAt: toIsoTimestamp(data.createdAt),
            isDemo: false,
          };
        });
        setLiveNotifications(items);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'notifications');
      }
    );

    const updatesQuery = query(
      collection(db, 'reportUpdates'),
      orderBy('timestamp', 'asc')
    );

    const unsubUpdates = onSnapshot(
      updatesQuery,
      (snap) => {
        const grouped: Record<string, ReportUpdate[]> = {};
        snap.docs.forEach((d) => {
          const data = d.data();
          const entry: ReportUpdate = {
            updateId: d.id,
            reportId: data.reportId,
            status: data.status,
            comment: data.comment,
            updatedBy: data.updatedBy,
            updatedByName: data.updatedByName,
            timestamp: toIsoTimestamp(data.timestamp),
            isDemo: false,
          };
          if (!grouped[entry.reportId]) grouped[entry.reportId] = [];
          grouped[entry.reportId].push(entry);
        });
        setLiveUpdates(grouped);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'reportUpdates');
      }
    );

    const supportQuery = query(
      collection(db, 'communitySupport'),
      where('userId', '==', firebaseUser.uid)
    );
    const unsubSupport = onSnapshot(
      supportQuery,
      (snap) => {
        const ids = snap.docs.map((d) => String(d.data().reportId));
        setSupportedIds((prev) => Array.from(new Set([...prev, ...ids])));
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'communitySupport');
      }
    );

    const deptQuery = collection(db, 'departments');
    const unsubDepts = onSnapshot(
      deptQuery,
      (snap) => {
        if (snap.docs.length > 0) {
          const liveDepts: Department[] = snap.docs.map((d) => {
            const data = d.data();
            return {
              departmentId: d.id,
              departmentName: data.departmentName,
              description: data.description,
              headOfficer: data.headOfficer,
              slaHours: data.slaHours,
            };
          });
          setDepartments(liveDepts);
        }
      },
      () => {
        // Fallback to default Belagavi departments
      }
    );

    return () => {
      unsubReports();
      unsubNotifs();
      unsubUpdates();
      unsubSupport();
      unsubDepts();
    };
  }, [authReady, firebaseUser]);

  const isRealAdmin = Boolean(
    firebaseUser &&
      firebaseUser.emailVerified &&
      (firebaseUser.email === BOOTSTRAPPED_ADMIN_EMAIL || isAdminDoc || userProfile?.role === 'admin' || userProfile?.role === 'officer')
  );

  const isAdmin = isRealAdmin || demoOfficerMode;

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Google sign-in failed.';
      setAuthError(msg);
      throw err;
    }
  }, []);

  const signInWithEmail = useCallback(
    async (email: string, password: string) => {
      setAuthError(null);
      try {
        await signInWithEmailAndPassword(auth, email, password);
      } catch (err: unknown) {
        const code = (err as { code?: string })?.code ?? '';
        if (code === 'auth/operation-not-allowed') {
          setAuthError(TRANSLATIONS[language].authEmailDisabledSignIn);
        } else {
          setAuthError(err instanceof Error ? err.message : 'Email sign-in failed.');
        }
        throw err;
      }
    },
    [language]
  );

  const signUpWithEmail = useCallback(
    async (name: string, email: string, password: string) => {
      setAuthError(null);
      try {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(cred.user, { displayName: name });
        await sendEmailVerification(cred.user);
      } catch (err: unknown) {
        const code = (err as { code?: string })?.code ?? '';
        if (code === 'auth/operation-not-allowed') {
          setAuthError(TRANSLATIONS[language].authEmailDisabledSignUp);
        } else {
          setAuthError(err instanceof Error ? err.message : 'Sign-up failed.');
        }
        throw err;
      }
    },
    [language]
  );

  const logout = useCallback(async () => {
    await signOut(auth);
    setDemoOfficerMode(false);
  }, []);

  const updateUserProfile = useCallback(
    async (patch: Partial<UserProfile>) => {
      if (!firebaseUser || !userProfile) {
        throw new Error('Sign in with a verified account to save profile changes.');
      }
      const next: UserProfile = {
        ...userProfile,
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      const userRef = doc(db, 'users', firebaseUser.uid);
      try {
        await updateDoc(userRef, {
          name: next.name.slice(0, 100),
          phone: next.phone.slice(0, 20),
          city: next.city.slice(0, 80),
          ward: next.ward.slice(0, 80),
          pinCode: next.pinCode.slice(0, 10),
          photoUrl: next.photoUrl.slice(0, 500),
          notifyEmail: Boolean(next.notifyEmail),
          notifyPush: Boolean(next.notifyPush),
          notifySms: Boolean(next.notifySms),
          updatedAt: serverTimestamp(),
        });
        setUserProfile(next);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${firebaseUser.uid}`);
      }
    },
    [firebaseUser, userProfile]
  );

  // Merge Live Firestore Reports + Local Submitted Reports + Demo Reports (with any local demo edits)
  const reports = useMemo(() => {
    const mutatedDemos = DEMO_REPORTS.map((d) =>
      demoMutations[d.reportId] ? { ...d, ...demoMutations[d.reportId] } : d
    );
    const liveIds = new Set(liveReports.map((r) => r.reportId));
    const mergedLocals = localSubmittedReports
      .filter((r) => !liveIds.has(r.reportId))
      .map((r) => (demoMutations[r.reportId] ? { ...r, ...demoMutations[r.reportId] } : r));

    return [...liveReports, ...mergedLocals, ...mutatedDemos].sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
    );
  }, [liveReports, localSubmittedReports, demoMutations]);

  const reportUpdates = useMemo(() => {
    const merged: Record<string, ReportUpdate[]> = { ...DEMO_REPORT_UPDATES };
    for (const [k, v] of Object.entries(localUpdates)) {
      merged[k] = [...(merged[k] ?? []), ...v];
    }
    for (const [k, v] of Object.entries(liveUpdates)) {
      merged[k] = v;
    }
    return merged;
  }, [liveUpdates, localUpdates]);

  const notifications = useMemo(() => {
    return [...liveNotifications, ...localNotifications].sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
    );
  }, [liveNotifications, localNotifications]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.isRead).length,
    [notifications]
  );

  const submitNewReport = useCallback<AppContextValue['submitNewReport']>(
    async (input) => {
      const nowIso = new Date().toISOString();
      const reportId = `rep-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const trackingCode = generateTrackingCode();
      const reporterId = firebaseUser?.uid ?? 'guest-citizen';
      const reporterName = userProfile?.name || firebaseUser?.displayName || 'Belagavi Citizen';

      const newReport: CivicReport = {
        reportId,
        trackingCode,
        userId: reporterId,
        reporterName: reporterName.slice(0, 100),
        title: input.title.trim().slice(0, 160),
        description: input.description.trim().slice(0, 2000),
        category: input.category,
        priority: input.priority,
        imageUrls: input.imageUrls.slice(0, 4),
        latitude: input.latitude,
        longitude: input.longitude,
        address: input.address.trim().slice(0, 300),
        locality: input.locality.trim().slice(0, 100),
        ward: input.ward.trim().slice(0, 80),
        pinCode: input.pinCode.trim().slice(0, 10),
        status: 'Submitted',
        supportCount: 0,
        createdAt: nowIso,
        updatedAt: nowIso,
        isDemo: !firebaseUser || !firebaseUser.emailVerified,
      };

      const validation = validateReportPayload(newReport);
      if (!validation.valid) {
        throw new Error(validation.errors[0] || 'Invalid complaint data.');
      }

      const initialUpdate: ReportUpdate = {
        updateId: `upd-${Date.now()}`,
        reportId,
        status: 'Submitted',
        comment: `Complaint registered at ${newReport.locality} (${newReport.ward}) with GPS coordinates.`,
        updatedBy: reporterId,
        updatedByName: newReport.reporterName,
        timestamp: nowIso,
        isDemo: newReport.isDemo,
      };

      const newNotif: AppNotification = {
        notificationId: `notif-${Date.now()}`,
        userId: reporterId,
        reportId,
        trackingCode,
        title: `Report Submitted — ${trackingCode}`,
        message: `Your complaint "${newReport.title}" in ${newReport.locality} has been logged for municipal review.`,
        isRead: false,
        createdAt: nowIso,
        isDemo: newReport.isDemo,
      };

      if (firebaseUser && firebaseUser.emailVerified) {
        const batch = writeBatch(db);
        const reportRef = doc(db, 'reports', reportId);
        const updateRef = doc(db, 'reportUpdates', initialUpdate.updateId);
        const notifRef = doc(db, 'notifications', newNotif.notificationId);

        batch.set(reportRef, {
          reportId,
          trackingCode,
          userId: firebaseUser.uid,
          reporterName: newReport.reporterName,
          title: newReport.title,
          description: newReport.description,
          category: newReport.category,
          priority: newReport.priority,
          imageUrls: newReport.imageUrls,
          latitude: newReport.latitude,
          longitude: newReport.longitude,
          address: newReport.address,
          locality: newReport.locality,
          ward: newReport.ward,
          pinCode: newReport.pinCode ?? '',
          status: 'Submitted',
          supportCount: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        batch.set(updateRef, {
          updateId: initialUpdate.updateId,
          reportId,
          status: 'Submitted',
          comment: initialUpdate.comment,
          updatedBy: firebaseUser.uid,
          updatedByName: newReport.reporterName,
          timestamp: serverTimestamp(),
        });

        batch.set(notifRef, {
          notificationId: newNotif.notificationId,
          userId: firebaseUser.uid,
          reportId,
          trackingCode,
          title: newNotif.title,
          message: newNotif.message,
          isRead: false,
          createdAt: serverTimestamp(),
        });

        try {
          await batch.commit();
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `reports/${reportId}`);
        }
      } else {
        setLocalSubmittedReports((prev) => {
          const next = [newReport, ...prev];
          try {
            localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify(next.slice(0, 20)));
          } catch {
            // ignore quota
          }
          return next;
        });
        setLocalUpdates((prev) => ({ ...prev, [reportId]: [initialUpdate] }));
        setLocalNotifications((prev) => [newNotif, ...prev]);
      }

      return newReport;
    },
    [firebaseUser, userProfile]
  );

  const supportReport = useCallback(
    async (report: CivicReport) => {
      if (supportedIds.includes(report.reportId)) return;

      if (!report.isDemo && firebaseUser && firebaseUser.emailVerified) {
        const supportId = `${report.reportId}_${firebaseUser.uid}`;
        const batch = writeBatch(db);
        batch.set(doc(db, 'communitySupport', supportId), {
          supportId,
          reportId: report.reportId,
          userId: firebaseUser.uid,
          createdAt: serverTimestamp(),
        });
        batch.update(doc(db, 'reports', report.reportId), {
          supportCount: report.supportCount + 1,
        });
        try {
          await batch.commit();
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `communitySupport/${supportId}`);
        }
      } else {
        setDemoMutations((prev) => ({
          ...prev,
          [report.reportId]: {
            ...prev[report.reportId],
            supportCount: report.supportCount + 1,
          },
        }));
      }

      setSupportedIds((prev) => {
        const next = Array.from(new Set([...prev, report.reportId]));
        try {
          localStorage.setItem(LOCAL_SUPPORT_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [firebaseUser, supportedIds]
  );

  const markNotificationRead = useCallback(
    async (notificationId: string) => {
      const target = notifications.find((n) => n.notificationId === notificationId);
      if (!target || target.isRead) return;

      if (!target.isDemo && firebaseUser && firebaseUser.emailVerified) {
        try {
          await updateDoc(doc(db, 'notifications', notificationId), { isRead: true });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `notifications/${notificationId}`);
        }
      } else {
        setLocalNotifications((prev) =>
          prev.map((n) => (n.notificationId === notificationId ? { ...n, isRead: true } : n))
        );
      }
    },
    [firebaseUser, notifications]
  );

  const markAllNotificationsRead = useCallback(async () => {
    const unreadLive = liveNotifications.filter((n) => !n.isRead);
    if (unreadLive.length > 0 && firebaseUser && firebaseUser.emailVerified) {
      const batch = writeBatch(db);
      unreadLive.forEach((n) => {
        batch.update(doc(db, 'notifications', n.notificationId), { isRead: true });
      });
      try {
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, 'notifications');
      }
    }
    setLocalNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }, [firebaseUser, liveNotifications]);

  const adminUpdateReport = useCallback<AppContextValue['adminUpdateReport']>(
    async (report, updates) => {
      const nowIso = new Date().toISOString();
      const nextStatus = updates.status ?? report.status;
      const updateId = `upd-${Date.now()}`;
      const actorId = firebaseUser?.uid ?? 'demo-officer';
      const actorName = userProfile?.name || 'Belagavi Municipal Officer';

      const commentText =
        updates.officialRemarks?.trim() ||
        `Status updated to ${nextStatus}${updates.assignedDepartment ? ` · Assigned to ${updates.assignedDepartment}` : ''}.`;

      if (!report.isDemo && isRealAdmin && firebaseUser) {
        const batch = writeBatch(db);
        const reportRef = doc(db, 'reports', report.reportId);
        const payload: Record<string, unknown> = {
          updatedAt: serverTimestamp(),
        };
        if (updates.status) payload.status = updates.status;
        if (updates.assignedDepartment !== undefined) payload.assignedDepartment = updates.assignedDepartment;
        if (updates.officialRemarks !== undefined) payload.officialRemarks = updates.officialRemarks;
        if (updates.priority) payload.priority = updates.priority;
        if (updates.resolutionImageUrls) payload.resolutionImageUrls = updates.resolutionImageUrls;

        batch.update(reportRef, payload);

        batch.set(doc(db, 'reportUpdates', updateId), {
          updateId,
          reportId: report.reportId,
          status: nextStatus,
          comment: commentText.slice(0, 500),
          updatedBy: actorId,
          updatedByName: actorName.slice(0, 100),
          timestamp: serverTimestamp(),
        });

        const notifId = `notif-${Date.now()}`;
        batch.set(doc(db, 'notifications', notifId), {
          notificationId: notifId,
          userId: report.userId,
          reportId: report.reportId,
          trackingCode: report.trackingCode,
          title: `${nextStatus} — ${report.trackingCode}`,
          message: commentText.slice(0, 500),
          isRead: false,
          createdAt: serverTimestamp(),
        });

        try {
          await batch.commit();
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `reports/${report.reportId}`);
        }
      } else {
        setDemoMutations((prev) => ({
          ...prev,
          [report.reportId]: {
            ...prev[report.reportId],
            ...updates,
            updatedAt: nowIso,
          },
        }));
        const entry: ReportUpdate = {
          updateId,
          reportId: report.reportId,
          status: nextStatus,
          comment: commentText,
          updatedBy: actorId,
          updatedByName: actorName,
          timestamp: nowIso,
          isDemo: true,
        };
        setLocalUpdates((prev) => ({
          ...prev,
          [report.reportId]: [...(prev[report.reportId] ?? []), entry],
        }));
        setLocalNotifications((prev) => [
          {
            notificationId: `notif-${Date.now()}`,
            userId: report.userId,
            reportId: report.reportId,
            trackingCode: report.trackingCode,
            title: `${nextStatus} — ${report.trackingCode}`,
            message: commentText,
            isRead: false,
            createdAt: nowIso,
            isDemo: true,
          },
          ...prev,
        ]);
      }
    },
    [firebaseUser, isRealAdmin, userProfile]
  );

  const addDepartment = useCallback(
    async (dept: Omit<Department, 'departmentId'>) => {
      const id = `dept-${Date.now()}`;
      const newDept: Department = { departmentId: id, ...dept };
      if (isRealAdmin) {
        try {
          await setDoc(doc(db, 'departments', id), newDept);
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `departments/${id}`);
        }
      } else {
        setDepartments((prev) => [...prev, newDept]);
      }
    },
    [isRealAdmin]
  );

  const saveDraft = useCallback((next: Partial<ReportDraft>) => {
    setDraft((prev) => {
      const updated = { ...prev, ...next, savedAt: new Date().toISOString() };
      try {
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  }, []);

  const clearDraft = useCallback(() => {
    setDraft(DEFAULT_DRAFT);
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const openReportDetail = useCallback((reportId: string) => {
    setSelectedReportId(reportId);
    setActiveTab('my-reports');
  }, []);

  const startReportWithCategory = useCallback(
    (cat?: IssueCategory) => {
      if (cat) {
        setQuickStartCategory(cat);
        saveDraft({ category: cat, step: 2 });
      } else {
        setQuickStartCategory('');
      }
      setActiveTab('report');
    },
    [saveDraft]
  );

  const t = TRANSLATIONS[language];

  const value: AppContextValue = {
    activeTab,
    setActiveTab,
    selectedReportId,
    setSelectedReportId,
    openReportDetail,
    quickStartCategory,
    startReportWithCategory,
    language,
    setLanguage,
    t,
    darkMode,
    toggleDarkMode,
    authReady,
    firebaseUser,
    userProfile,
    isAdmin,
    demoOfficerMode,
    setDemoOfficerMode,
    authError,
    clearAuthError,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    logout,
    updateUserProfile,
    reports,
    reportsLoading,
    reportUpdates,
    notifications,
    unreadCount,
    departments,
    supportedIds,
    submitNewReport,
    supportReport,
    markNotificationRead,
    markAllNotificationsRead,
    adminUpdateReport,
    addDepartment,
    draft,
    saveDraft,
    clearDraft,
    gmpQuotaExceeded,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
