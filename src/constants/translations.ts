import { IssueCategory, IssuePriority, IssueStatus, Language } from '../types/civic';

export const LANGUAGE_OPTIONS: { code: Language; nativeLabel: string; englishName: string }[] = [
  { code: 'en', nativeLabel: 'English', englishName: 'English' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishName: 'Hindi' },
  { code: 'mr', nativeLabel: 'मराठी', englishName: 'Marathi' },
  { code: 'kn', nativeLabel: 'ಕನ್ನಡ', englishName: 'Kannada' },
];

export interface TranslationSchema {
  brand: string;
  portalSubtitle: string;
  municipalCorp: string;
  cityShort: string;
  tagline: string;

  // Navigation
  navDashboard: string;
  navReport: string;
  navMap: string;
  navMyReports: string;
  navCommunity: string;
  navNotifications: string;
  navProfile: string;
  navAdmin: string;
  reportIssueBtn: string;
  mobileHome: string;
  mobileMap: string;
  mobileReport: string;
  mobileTrack: string;
  mobileProfile: string;

  // Header & Page Titles
  pageDashboard: string;
  pageReport: string;
  pageMap: string;
  pageMyReports: string;
  pageCommunity: string;
  pageNotifications: string;
  pageProfile: string;
  pageAdmin: string;
  selectLanguage: string;
  switchDarkMode: string;
  switchLightMode: string;
  openNotificationsLabel: string;
  signIn: string;
  citizen: string;

  // Dashboard
  portalBadge: string;
  greeting: string;
  subGreeting: string;
  kpiTotal: string;
  kpiTotalSub: string;
  kpiResolved: string;
  kpiResolvedSubPrefix: string;
  kpiInProgress: string;
  kpiInProgressSub: string;
  kpiAwaiting: string;
  kpiAwaitingSubSuffix: string;
  quickActions: string;
  quickActionsSub: string;
  quickPothole: string;
  quickGarbage: string;
  quickWater: string;
  quickStreetlight: string;
  cityImprovement: string;
  cityImprovementSub: string;
  resolvedLabel: string;
  activeLabel: string;
  queuedLabel: string;
  communityImpact: string;
  communityImpactSub: string;
  citizenConfirmations: string;
  exploreCommunityFeed: string;
  recentReports: string;
  viewAllReports: string;
  nearbyIssues: string;
  useGps: string;
  kmAway: string;
  gpsUnavailable: string;
  gpsSortedPrefix: string;
  gpsDeclined: string;

  // Report Card & Common
  demoBadge: string;
  liveBadge: string;
  demoTag: string;
  confirmAction: string;
  confirmedAction: string;
  shareAction: string;
  trackDetails: string;
  prioritySuffix: string;
  whatsappAlertPrefix: string;

  // Report Wizard
  wizardTitle: string;
  wizardSubtitle: string;
  resetDraft: string;
  step1Short: string;
  step2Short: string;
  step3Short: string;
  step4Short: string;
  step5Short: string;
  step1Heading: string;
  step1Sub: string;
  step2Heading: string;
  step2Sub: string;
  aiAssistBtn: string;
  aiAnalyzing: string;
  aiSuggestedPrefix: string;
  aiEmptyPromptError: string;
  aiProcessError: string;
  aiReachError: string;
  problemTitleLabel: string;
  problemTitlePlaceholder: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  categoryLabel: string;
  selectCategoryPlaceholder: string;
  priorityLevelLabel: string;
  duplicateWarningTitle: string;
  confirmExisting: string;
  viewAction: string;
  step3Heading: string;
  step3Sub: string;
  uploadPhotosBtn: string;
  cameraPhotoBtn: string;
  noPhotosYet: string;
  maxPhotosError: string;
  step4Heading: string;
  step4Sub: string;
  useCurrentLocation: string;
  quickBelagaviAreas: string;
  pinPlacedPrefix: string;
  pinPlacedSuffix: string;
  streetAddressLabel: string;
  streetAddressPlaceholder: string;
  pinAndWardLabel: string;
  latitudeLabel: string;
  longitudeLabel: string;
  localityLabel: string;
  notSet: string;
  gpsRequesting: string;
  gpsCapturedPrefix: string;
  gpsPermissionDenied: string;
  gpsSignalError: string;
  gpsUnsupported: string;
  step5Heading: string;
  step5Sub: string;
  guestNotice: string;
  categoryAndPriority: string;
  belagaviLocation: string;
  photographsLabel: string;
  noPhotosAttached: string;
  previousBtn: string;
  continueBtn: string;
  submitReport: string;
  submittingBtn: string;
  errSelectCategory: string;
  errShortTitle: string;
  errShortDesc: string;
  errMissingCoords: string;
  errShortAddress: string;
  errMissingCatOrCoords: string;
  errSubmitFailed: string;
  successTitle: string;
  successPrefix: string;
  successDemoSuffix: string;
  successLiveSuffix: string;
  uniqueTrackingId: string;
  viewComplaintDetails: string;
  submitAnotherReport: string;

  // Map View & BelagaviMap
  exploreMapTitle: string;
  exploreMapSubPrefix: string;
  exploreMapSubSuffix: string;
  showMyLocation: string;
  liveGpsActive: string;
  mapFiltersLabel: string;
  allLocalities: string;
  allCategories: string;
  allStatuses: string;
  allPriorities: string;
  mapLegendTitle: string;
  mapLegendSub: string;
  visibleReportsTitle: string;
  noMapFilterMatches: string;
  searchLocationPlaceholder: string;
  searchingLocations: string;
  centerBelagaviBtn: string;
  fallbackGridNotice: string;
  viewFullDetails: string;
  closeBtn: string;

  // My Reports & Tracking
  myReportsTitle: string;
  myReportsSub: string;
  searchIdPlaceholder: string;
  allTrackable: string;
  submittedByMe: string;
  noMatchingComplaints: string;
  selectComplaintPrompt: string;
  categoryAndDept: string;
  pendingAssignment: string;
  locationLabel: string;
  submittedEvidence: string;
  officialResolutionPhotos: string;
  officialResolutionProgress: string;
  complaintLoggedPrefix: string;

  // Community Feed
  communityTitle: string;
  communitySub: string;
  communitySearchPlaceholder: string;
  allBelagaviLocalities: string;
  noCommunityMatches: string;

  // Notifications
  notificationsTitle: string;
  notificationsSubPrefix: string;
  unreadLabel: string;
  allFilter: string;
  markAllRead: string;
  noNotifications: string;
  openReportBtn: string;
  markReadBtn: string;

  // Profile & Settings
  profileTitle: string;
  profileSub: string;
  languagePrefLabel: string;
  signInHeading: string;
  signInDesc: string;
  continueWithGoogle: string;
  emailSignIn: string;
  createCitizenAccount: string;
  newAccountLink: string;
  haveAccountLink: string;
  fullNameLabel: string;
  emailAddressLabel: string;
  passwordLabel: string;
  signInWithEmailBtn: string;
  registerAccountBtn: string;
  roleAdmin: string;
  roleCitizen: string;
  totalReportsLabel: string;
  signOutBtn: string;
  indianMobileLabel: string;
  belagaviWardLabel: string;
  pinCodeLabel: string;
  notificationPrefsLabel: string;
  notifyInApp: string;
  notifyEmailDigest: string;
  notifySmsCritical: string;
  saveProfileBtn: string;
  profileSavedMsg: string;
  profileSaveError: string;
  officerConsoleTitle: string;
  officerConsoleDesc: string;
  openAdminConsoleBtn: string;
  previewOfficerConsoleBtn: string;
  authEmailDisabledSignIn: string;
  authEmailDisabledSignUp: string;
  pwaInstallBtn: string;
  pwaInstallIosBtn: string;
  pwaInstalledStatus: string;
  pwaGuideTitle: string;
  pwaGuideIosBody: string;
  pwaGuideDesktopBody: string;
  offlineBannerText: string;
  nativeAppsTitle: string;
  nativeAppsDesc: string;
  nativeExeLabel: string;
  nativeApkLabel: string;
  nativeBuildNote: string;
  copyCmdBtn: string;
  copiedCmdBtn: string;
  resetFiltersBtn: string;
  heroCaptionWards: string;

  // Admin Console
  adminAccessRequiredTitle: string;
  adminAccessRequiredDesc: string;
  goToProfileBtn: string;
  adminOpsSubtitle: string;
  demoPreviewTag: string;
  adminDashboardTitle: string;
  exitOfficerPreview: string;
  exportCsvBtn: string;
  adminTotalComplaints: string;
  adminPendingAction: string;
  adminCriticalOpen: string;
  adminAvgResolution: string;
  hrsUnit: string;
  topCategoriesChart: string;
  statusDistributionChart: string;
  intakeTrendChart: string;
  hotspotsTitle: string;
  hotspotsSub: string;
  colLocality: string;
  colWard: string;
  colTotal: string;
  colUnresolved: string;
  colCritical: string;
  colResolved: string;
  queueTitle: string;
  adminSearchPlaceholder: string;
  colTrackingId: string;
  colIssue: string;
  colLocalityWard: string;
  colPriority: string;
  colDepartment: string;
  colStatus: string;
  colAction: string;
  unassigned: string;
  manageBtn: string;
  departmentsTitle: string;
  leadPrefix: string;
  slaPrefix: string;
  newDeptPlaceholder: string;
  headOfficerPlaceholder: string;
  deptDescPlaceholder: string;
  addDeptBtn: string;
  needSummaryPrompt: string;
  aiOfficerBriefBtn: string;
  recommendedDeptLabel: string;
  statusLabel: string;
  assignedDeptLabel: string;
  priorityLabel: string;
  officialRemarksLabel: string;
  officialRemarksPlaceholder: string;
  resolutionPhotoOptional: string;
  attachResolutionPhoto: string;
  cancelBtn: string;
  saveOfficialUpdateBtn: string;
  updatingBtn: string;

  // Categories, Priorities, Statuses, Departments
  categories: Record<IssueCategory, string>;
  priorities: Record<IssuePriority, string>;
  statuses: Record<IssueStatus, string>;
  departments: Record<string, string>;
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    brand: 'Nagar Mitra',
    portalSubtitle: 'Belagavi Civic Portal',
    municipalCorp: 'Belagavi City Corporation',
    cityShort: 'Belagavi, KA',
    tagline: 'Your City. Your Voice. Your Responsibility.',

    navDashboard: 'Dashboard',
    navReport: 'Report a Problem',
    navMap: 'Explore City Map',
    navMyReports: 'My Reports',
    navCommunity: 'Community Reports',
    navNotifications: 'Notifications',
    navProfile: 'Profile & Settings',
    navAdmin: 'Admin Console',
    reportIssueBtn: '+ Report Issue',
    mobileHome: 'Home',
    mobileMap: 'Map',
    mobileReport: 'Report',
    mobileTrack: 'Track',
    mobileProfile: 'Profile',

    pageDashboard: 'Citizen Dashboard',
    pageReport: 'Report a Problem',
    pageMap: 'Explore Belagavi City Map',
    pageMyReports: 'My Reports & Tracking',
    pageCommunity: 'Community Reports',
    pageNotifications: 'Notifications',
    pageProfile: 'Profile & Settings',
    pageAdmin: 'Municipal Admin Console',
    selectLanguage: 'Select language',
    switchDarkMode: 'Switch to dark mode',
    switchLightMode: 'Switch to light mode',
    openNotificationsLabel: 'Open notifications',
    signIn: 'Sign In',
    citizen: 'Citizen',

    portalBadge: 'Belagavi City Corporation · Smart Civic Portal',
    greeting: 'Good Morning, Citizen!',
    subGreeting: "Together, let's make our city better.",
    kpiTotal: 'Total Issues Reported',
    kpiTotalSub: 'Across 14+ Belagavi localities',
    kpiResolved: 'Issues Resolved',
    kpiResolvedSubPrefix: 'Avg. resolution time',
    kpiInProgress: 'Issues In Progress',
    kpiInProgressSub: 'Assigned to field crews',
    kpiAwaiting: 'Issues Awaiting Action',
    kpiAwaitingSubSuffix: 'critical priority open',
    quickActions: 'Quick Actions',
    quickActionsSub: 'Start a geo-tagged report in one tap',
    quickPothole: 'Report a Pothole',
    quickGarbage: 'Report Garbage',
    quickWater: 'Report Water Leakage',
    quickStreetlight: 'Report Streetlight Issue',
    cityImprovement: 'City Improvement',
    cityImprovementSub: 'Percentage of reported Belagavi complaints resolved or closed',
    resolvedLabel: 'Resolved',
    activeLabel: 'Active',
    queuedLabel: 'Queued',
    communityImpact: 'Community Impact',
    communityImpactSub: 'Citizen participation across Belagavi City Corporation wards',
    citizenConfirmations: 'Citizen Confirmations',
    exploreCommunityFeed: 'Explore Community Feed',
    recentReports: 'Recent Reports',
    viewAllReports: 'View All Reports',
    nearbyIssues: 'Nearby Issues in Belagavi',
    useGps: 'Use GPS',
    kmAway: 'km away',
    gpsUnavailable: 'Browser geolocation unavailable. Showing issues near Belagavi City Centre.',
    gpsSortedPrefix: 'Sorted by distance from your GPS',
    gpsDeclined: 'Location permission declined. Showing issues nearest to Belagavi City Centre.',

    demoBadge: 'Demo Sample',
    liveBadge: 'Verified Live',
    demoTag: 'Demo',
    confirmAction: 'Confirm',
    confirmedAction: 'Confirmed',
    shareAction: 'Share',
    trackDetails: 'Track Details',
    prioritySuffix: 'Priority',
    whatsappAlertPrefix: 'Nagar Mitra Belagavi Alert',

    wizardTitle: 'Report a Civic Problem',
    wizardSubtitle: 'Belagavi Municipal Issue Intake · Draft auto-saved locally',
    resetDraft: 'Reset Draft',
    step1Short: 'Select Category',
    step2Short: 'Problem Details',
    step3Short: 'Upload Photos',
    step4Short: 'Geo-Tag Location',
    step5Short: 'Review & Submit',
    step1Heading: 'Step 1: Select Problem Category',
    step1Sub: 'Choose the infrastructure category that best describes the issue',
    step2Heading: 'Step 2: Problem Details',
    step2Sub: 'Describe the issue clearly for Belagavi municipal engineers',
    aiAssistBtn: 'AI Assist & Suggest',
    aiAnalyzing: 'Analyzing...',
    aiSuggestedPrefix: 'Suggested',
    aiEmptyPromptError: 'Enter a short title or brief notes first so AI can assist you.',
    aiProcessError: 'AI Assistant could not process this request.',
    aiReachError: 'Unable to reach AI Assistant right now. You can continue filling manually.',
    problemTitleLabel: 'Problem Title *',
    problemTitlePlaceholder: 'e.g., Large waterlogged pothole near Tilakwadi 1st Gate',
    descriptionLabel: 'Detailed Description *',
    descriptionPlaceholder: 'Explain exact landmark, safety risk, duration of issue, and impact on commuters or residents...',
    categoryLabel: 'Category *',
    selectCategoryPlaceholder: 'Select category...',
    priorityLevelLabel: 'Priority Level *',
    duplicateWarningTitle: 'Possible Existing Report Nearby — Check Before Submitting Duplicate',
    confirmExisting: 'Confirm Existing',
    viewAction: 'View',
    step3Heading: 'Step 3: Upload Photographs',
    step3Sub: 'Attach up to 4 clear photos from your gallery or device camera (automatically optimized)',
    uploadPhotosBtn: 'Upload Photographs',
    cameraPhotoBtn: 'Take Photo with Camera',
    noPhotosYet: 'No photos uploaded yet. Photos help Belagavi ward engineers verify and resolve issues faster (optional).',
    maxPhotosError: 'You can attach up to 4 photographs per complaint.',
    step4Heading: 'Step 4: Geo-Tag Location in Belagavi',
    step4Sub: 'Use your live GPS, search a Belagavi landmark, or click/drag the pin on the map',
    useCurrentLocation: 'Use My Current Location',
    quickBelagaviAreas: 'Quick Belagavi Areas:',
    pinPlacedPrefix: 'Pin placed at',
    pinPlacedSuffix: 'Click map to fine-tune.',
    streetAddressLabel: 'Street Address / Landmark *',
    streetAddressPlaceholder: 'Street, cross road, landmark in Belagavi',
    pinAndWardLabel: 'PIN Code & Ward',
    latitudeLabel: 'Latitude',
    longitudeLabel: 'Longitude',
    localityLabel: 'Locality',
    notSet: 'Not set',
    gpsRequesting: 'Requesting device GPS coordinates...',
    gpsCapturedPrefix: 'Captured real GPS location',
    gpsPermissionDenied: 'GPS permission denied. Please search for your Belagavi street/PIN or click on the map to place a pin manually.',
    gpsSignalError: 'Could not acquire GPS signal. Please search your Belagavi locality or click on the map to select your location.',
    gpsUnsupported: 'GPS geolocation is not supported by your browser. Please search or click the Belagavi map below.',
    step5Heading: 'Step 5: Review and Submit',
    step5Sub: 'Verify your complaint details before filing with Belagavi City Corporation',
    guestNotice: 'You are currently browsing without signing in. Your submission will be saved locally as a demonstration report. Sign in on the Profile page to persist directly to Firestore.',
    categoryAndPriority: 'Category & Priority',
    belagaviLocation: 'Belagavi Location',
    photographsLabel: 'Photographs',
    noPhotosAttached: 'No photographs attached',
    previousBtn: 'Previous',
    continueBtn: 'Continue',
    submitReport: 'Submit Report',
    submittingBtn: 'Submitting...',
    errSelectCategory: 'Please select a problem category to proceed.',
    errShortTitle: 'Please enter a problem title (at least 4 characters).',
    errShortDesc: 'Please provide a clear description (at least 10 characters).',
    errMissingCoords: 'Location coordinates are required. Click "Use My Current Location", search an address, or click on the Belagavi map to place your pin.',
    errShortAddress: 'Please provide a street address or landmark description.',
    errMissingCatOrCoords: 'Missing category or GPS coordinates.',
    errSubmitFailed: 'Failed to submit report.',
    successTitle: 'Complaint Registered Successfully',
    successPrefix: 'Your civic issue in',
    successDemoSuffix: 'has been logged in local demonstration mode (sign in with a verified Google account to sync live to Firestore).',
    successLiveSuffix: 'has been logged to the live Belagavi municipal database.',
    uniqueTrackingId: 'Unique Complaint Tracking ID',
    viewComplaintDetails: 'View Complaint Details',
    submitAnotherReport: 'Submit Another Report',

    exploreMapTitle: 'Explore Belagavi City Map',
    exploreMapSubPrefix: 'Showing',
    exploreMapSubSuffix: 'reported civic issues across Belagavi wards',
    showMyLocation: 'Show My Location',
    liveGpsActive: 'Live GPS active',
    mapFiltersLabel: 'Map Filters',
    allLocalities: 'All Localities',
    allCategories: 'All Categories',
    allStatuses: 'All Statuses',
    allPriorities: 'All Priorities',
    mapLegendTitle: 'Map Legend',
    mapLegendSub: 'Marker colors denote civic issue category',
    visibleReportsTitle: 'Visible Reports',
    noMapFilterMatches: 'No reports match your selected filters.',
    searchLocationPlaceholder: 'Search Belagavi locality, road, landmark, or PIN (e.g. Tilakwadi, 590006)',
    searchingLocations: 'Searching Belagavi locations...',
    centerBelagaviBtn: 'Belagavi',
    fallbackGridNotice: 'Interactive Google Map tiles unavailable right now. Using Belagavi ward coordinate selector.',
    viewFullDetails: 'View Full Details',
    closeBtn: 'Close',

    myReportsTitle: 'My Reports & Complaint Tracking',
    myReportsSub: 'Search by Complaint ID (e.g. NM-BLG-2026-1041) to inspect status updates',
    searchIdPlaceholder: 'Search Complaint ID or area...',
    allTrackable: 'All Trackable',
    submittedByMe: 'Submitted by Me',
    noMatchingComplaints: 'No matching complaints found.',
    selectComplaintPrompt: 'Select a complaint from the list to inspect its full timeline.',
    categoryAndDept: 'Category & Department',
    pendingAssignment: 'Pending Assignment',
    locationLabel: 'Location',
    submittedEvidence: 'Submitted Evidence',
    officialResolutionPhotos: 'Official Resolution Photographs',
    officialResolutionProgress: 'Official Resolution Progress',
    complaintLoggedPrefix: 'Complaint logged in',

    communityTitle: 'Community Reports Feed',
    communitySub: 'Confirm existing civic problems in your Belagavi neighbourhood to help authorities prioritize repairs',
    communitySearchPlaceholder: 'Search by keyword, road, or ID...',
    allBelagaviLocalities: 'All Belagavi Localities',
    noCommunityMatches: 'No civic reports match these filters. Try resetting locality or category.',

    notificationsTitle: 'Notifications',
    notificationsSubPrefix: 'Real-time status alerts on your Belagavi civic complaints',
    unreadLabel: 'Unread',
    allFilter: 'All',
    markAllRead: 'Mark All Read',
    noNotifications: 'No notifications in this view.',
    openReportBtn: 'Open Report',
    markReadBtn: 'Read',

    profileTitle: 'Profile & Settings',
    profileSub: 'Manage your Nagar Mitra citizen identity, Belagavi ward details, and alert preferences',
    languagePrefLabel: 'Interface Language',
    signInHeading: 'Sign In to Nagar Mitra',
    signInDesc: 'Sign in with Google or email to submit verified complaints to Cloud Firestore, receive live status notifications, and manage your Belagavi ward profile.',
    continueWithGoogle: 'Continue with Google',
    emailSignIn: 'Email Sign In',
    createCitizenAccount: 'Create Citizen Account',
    newAccountLink: 'New account?',
    haveAccountLink: 'Have an account?',
    fullNameLabel: 'Full Name',
    emailAddressLabel: 'Email Address',
    passwordLabel: 'Password',
    signInWithEmailBtn: 'Sign In with Email',
    registerAccountBtn: 'Register Account',
    roleAdmin: 'Administrator',
    roleCitizen: 'Verified Citizen',
    totalReportsLabel: 'Total Reports',
    signOutBtn: 'Sign Out',
    indianMobileLabel: 'Indian Mobile Number',
    belagaviWardLabel: 'Belagavi Ward / Locality',
    pinCodeLabel: 'PIN Code',
    notificationPrefsLabel: 'Notification Preferences',
    notifyInApp: 'In-app real-time updates',
    notifyEmailDigest: 'Email resolution digests',
    notifySmsCritical: 'SMS alerts for Critical issues',
    saveProfileBtn: 'Save Profile & Preferences',
    profileSavedMsg: 'Profile and notification preferences saved to Firestore.',
    profileSaveError: 'Unable to update profile.',
    officerConsoleTitle: 'Municipal Authority & Ward Officer Console',
    officerConsoleDesc: 'Role-based access control restricts live Firestore administrative writes strictly to verified administrator accounts. You can also preview the Officer Console on demonstration records.',
    openAdminConsoleBtn: 'Open Admin Console',
    previewOfficerConsoleBtn: 'Preview Officer Console (Demo)',
    authEmailDisabledSignIn: 'Email/Password sign-in is not yet enabled in Firebase Console. Please use Google Sign-In or enable Email/Password provider in Firebase Console.',
    authEmailDisabledSignUp: 'Email/Password sign-up requires enabling the Email/Password provider in Firebase Console. You can sign in immediately using Google Sign-In.',
    pwaInstallBtn: 'Install App',
    pwaInstallIosBtn: 'Install on iOS',
    pwaInstalledStatus: 'Installed as standalone app',
    pwaGuideTitle: 'Install Nagar Mitra App',
    pwaGuideIosBody: 'Open this page in Safari, tap the Share button in the toolbar, then choose "Add to Home Screen" to launch Nagar Mitra like a native app.',
    pwaGuideDesktopBody: 'Open this page in Chrome or Edge and click the Install icon in the address bar (or Menu → Save and share → Install page as app) for standalone desktop or Android access.',
    offlineBannerText: 'Offline mode — showing cached Belagavi civic data.',
    nativeAppsTitle: 'Desktop (.exe) & Mobile (.apk) Apps',
    nativeAppsDesc: 'Install Nagar Mitra immediately as a standalone app from your browser, or compile signed Windows .exe (Electron) and Android .apk (Capacitor) binaries using the included build configs and GitHub Actions workflow.',
    nativeExeLabel: 'Windows Desktop (.exe)',
    nativeApkLabel: 'Android Mobile (.apk)',
    nativeBuildNote: 'See BUILD_DESKTOP_AND_MOBILE.md or run the GitHub Actions "Build Windows (.exe) & Android (.apk)" workflow to download compiled binaries.',
    copyCmdBtn: 'Copy',
    copiedCmdBtn: 'Copied',
    resetFiltersBtn: 'Reset filters',
    heroCaptionWards: 'Belagavi, Karnataka · 14+ Municipal Wards',

    adminAccessRequiredTitle: 'Authorized Municipal Access Required',
    adminAccessRequiredDesc: 'Ordinary citizen accounts cannot access municipal administrative workflows. Sign in with an authorized administrator account on Profile & Settings.',
    goToProfileBtn: 'Go to Profile & Settings',
    adminOpsSubtitle: 'Belagavi City Corporation · Ward Officer Operations',
    demoPreviewTag: '(Demonstration Preview)',
    adminDashboardTitle: 'Municipal Admin Dashboard',
    exitOfficerPreview: 'Exit Officer Preview',
    exportCsvBtn: 'Export CSV',
    adminTotalComplaints: 'Total Complaints',
    adminPendingAction: 'Pending Action',
    adminCriticalOpen: 'Critical Open',
    adminAvgResolution: 'Avg. Resolution Time',
    hrsUnit: 'hrs',
    topCategoriesChart: 'Top Categories (Bar Chart)',
    statusDistributionChart: 'Status Distribution (Pie Breakdown)',
    intakeTrendChart: '7-Day Intake Trend (Line Chart)',
    hotspotsTitle: 'Belagavi Locality & Ward Hotspots',
    hotspotsSub: 'Areas ranked by unresolved civic complaints',
    colLocality: 'Locality',
    colWard: 'Ward',
    colTotal: 'Total',
    colUnresolved: 'Unresolved',
    colCritical: 'Critical',
    colResolved: 'Resolved',
    queueTitle: 'Complaint Management Queue',
    adminSearchPlaceholder: 'Search ID or keyword...',
    colTrackingId: 'Tracking ID',
    colIssue: 'Issue',
    colLocalityWard: 'Locality / Ward',
    colPriority: 'Priority',
    colDepartment: 'Department',
    colStatus: 'Status',
    colAction: 'Action',
    unassigned: 'Unassigned',
    manageBtn: 'Manage',
    departmentsTitle: 'Belagavi Municipal Departments',
    leadPrefix: 'Lead:',
    slaPrefix: 'SLA',
    newDeptPlaceholder: 'New department name',
    headOfficerPlaceholder: 'Head officer',
    deptDescPlaceholder: 'Responsibility summary',
    addDeptBtn: 'Add Department',
    needSummaryPrompt: 'Need a quick executive summary?',
    aiOfficerBriefBtn: 'AI Officer Brief',
    recommendedDeptLabel: 'Recommended Dept:',
    statusLabel: 'Status',
    assignedDeptLabel: 'Assigned Department',
    priorityLabel: 'Priority',
    officialRemarksLabel: 'Official Officer Remarks',
    officialRemarksPlaceholder: 'Describe inspection findings, crew dispatch, or resolution work completed...',
    resolutionPhotoOptional: 'Resolution Photograph (Optional)',
    attachResolutionPhoto: 'Attach Resolution Photo',
    cancelBtn: 'Cancel',
    saveOfficialUpdateBtn: 'Save Official Update',
    updatingBtn: 'Updating...',

    categories: {
      'Roads & Potholes': 'Roads & Potholes',
      'Garbage & Waste Management': 'Garbage & Waste Management',
      'Water Supply & Leakage': 'Water Supply & Leakage',
      'Drainage & Sewage': 'Drainage & Sewage',
      'Streetlights & Electricity': 'Streetlights & Electricity',
      'Traffic & Road Signals': 'Traffic & Road Signals',
      'Public Toilets': 'Public Toilets',
      'Parks & Public Spaces': 'Parks & Public Spaces',
      Pollution: 'Pollution',
      'Stray Animals': 'Stray Animals',
      'Damaged Public Property': 'Damaged Public Property',
      'Construction Issues': 'Construction Issues',
      Other: 'Other',
    },
    priorities: {
      Low: 'Low',
      Medium: 'Medium',
      High: 'High',
      Critical: 'Critical',
    },
    statuses: {
      Submitted: 'Submitted',
      'Under Review': 'Under Review',
      'Assigned to Department': 'Assigned to Department',
      'Work in Progress': 'Work in Progress',
      Resolved: 'Resolved',
      Closed: 'Closed',
    },
    departments: {
      'Roads Department': 'Roads Department',
      'Sanitation Department': 'Sanitation Department',
      'Water Supply Department': 'Water Supply Department',
      'Electricity Department': 'Electricity Department',
      'Drainage Department': 'Drainage Department',
      'Public Works Department': 'Public Works Department',
    },
  },

  hi: {
    brand: 'नगर मित्र',
    portalSubtitle: 'बेलगावी नागरिक पोर्टल',
    municipalCorp: 'बेलगावी महानगरपालिका',
    cityShort: 'बेलगावी, कर्नाटक',
    tagline: 'आपका शहर. आपकी आवाज़. आपकी ज़िम्मेदारी.',

    navDashboard: 'डैशबोर्ड',
    navReport: 'समस्या दर्ज करें',
    navMap: 'शहर का मानचित्र',
    navMyReports: 'मेरी शिकायतें',
    navCommunity: 'सामुदायिक शिकायतें',
    navNotifications: 'सूचनाएं',
    navProfile: 'प्रोफ़ाइल और सेटिंग्स',
    navAdmin: 'प्रशासनिक कंसोल',
    reportIssueBtn: '+ शिकायत दर्ज करें',
    mobileHome: 'होम',
    mobileMap: 'मानचित्र',
    mobileReport: 'शिकायत',
    mobileTrack: 'ट्रैक',
    mobileProfile: 'प्रोफ़ाइल',

    pageDashboard: 'नागरिक डैशबोर्ड',
    pageReport: 'समस्या दर्ज करें',
    pageMap: 'बेलगावी शहर मानचित्र देखें',
    pageMyReports: 'मेरी शिकायतें और ट्रैकिंग',
    pageCommunity: 'सामुदायिक शिकायतें',
    pageNotifications: 'सूचनाएं',
    pageProfile: 'प्रोफ़ाइल और सेटिंग्स',
    pageAdmin: 'नगरपालिका प्रशासन कंसोल',
    selectLanguage: 'भाषा चुनें',
    switchDarkMode: 'डार्क मोड चालू करें',
    switchLightMode: 'लाइट मोड चालू करें',
    openNotificationsLabel: 'सूचनाएं खोलें',
    signIn: 'साइन इन',
    citizen: 'नागरिक',

    portalBadge: 'बेलगावी महानगरपालिका · स्मार्ट नागरिक पोर्टल',
    greeting: 'सुप्रभात, नागरिक!',
    subGreeting: 'आइए, मिलकर अपने शहर को बेहतर बनाएं।',
    kpiTotal: 'कुल दर्ज शिकायतें',
    kpiTotalSub: 'बेलगावी के 14+ क्षेत्रों में',
    kpiResolved: 'सुलझाई गई समस्याएं',
    kpiResolvedSubPrefix: 'औसत समाधान समय',
    kpiInProgress: 'प्रगति पर कार्य',
    kpiInProgressSub: 'फील्ड टीम को सौंपा गया',
    kpiAwaiting: 'कार्रवाई की प्रतीक्षा में',
    kpiAwaitingSubSuffix: 'अति-गंभीर मामले खुले हैं',
    quickActions: 'त्वरित कार्रवाई',
    quickActionsSub: 'एक टैप में जीपीएस-टैग की गई शिकायत दर्ज करें',
    quickPothole: 'गड्ढे की शिकायत',
    quickGarbage: 'कचरे की शिकायत',
    quickWater: 'पानी रिसाव की शिकायत',
    quickStreetlight: 'स्ट्रीटलाइट की शिकायत',
    cityImprovement: 'शहर सुधार प्रगति',
    cityImprovementSub: 'बेलगावी में दर्ज शिकायतों का सुलझाया या बंद किया गया प्रतिशत',
    resolvedLabel: 'सुलझाई गईं',
    activeLabel: 'सक्रिय',
    queuedLabel: 'प्रतीक्षारत',
    communityImpact: 'सामुदायिक प्रभाव',
    communityImpactSub: 'बेलगावी महानगरपालिका वार्डों में नागरिकों की भागीदारी',
    citizenConfirmations: 'नागरिक समर्थन',
    exploreCommunityFeed: 'सामुदायिक फ़ीड देखें',
    recentReports: 'हालिया शिकायतें',
    viewAllReports: 'सभी शिकायतें देखें',
    nearbyIssues: 'बेलगावी में आस-पास की समस्याएं',
    useGps: 'GPS उपयोग करें',
    kmAway: 'किमी दूर',
    gpsUnavailable: 'ब्राउज़र लोकेशन उपलब्ध नहीं है। बेलगावी केंद्र के पास की समस्याएं दिखाई जा रही हैं।',
    gpsSortedPrefix: 'आपके GPS स्थान से दूरी के अनुसार क्रमबद्ध',
    gpsDeclined: 'लोकेशन अनुमति अस्वीकृत। बेलगावी शहर केंद्र के निकट की समस्याएं दिखाई जा रही हैं।',

    demoBadge: 'डेमो उदाहरण',
    liveBadge: 'सत्यापित लाइव',
    demoTag: 'डेमो',
    confirmAction: 'समर्थन करें',
    confirmedAction: 'समर्थित',
    shareAction: 'साझा करें',
    trackDetails: 'विवरण ट्रैक करें',
    prioritySuffix: 'प्राथमिकता',
    whatsappAlertPrefix: 'नगर मित्र बेलगावी अलर्ट',

    wizardTitle: 'नागरिक समस्या दर्ज करें',
    wizardSubtitle: 'बेलगावी नगरपालिका शिकायत पंजीकरण · ड्राफ़्ट स्वतः सहेजा जाता है',
    resetDraft: 'ड्राफ़्ट रीसेट करें',
    step1Short: 'श्रेणी चुनें',
    step2Short: 'समस्या विवरण',
    step3Short: 'फ़ोटो अपलोड',
    step4Short: 'स्थान टैग करें',
    step5Short: 'समीक्षा और सबमिट',
    step1Heading: 'चरण 1: समस्या की श्रेणी चुनें',
    step1Sub: 'उस बुनियादी सुविधा श्रेणी को चुनें जो समस्या का सबसे सही वर्णन करती हो',
    step2Heading: 'चरण 2: समस्या का विवरण',
    step2Sub: 'बेलगावी नगरपालिका इंजीनियरों के लिए समस्या का स्पष्ट विवरण लिखें',
    aiAssistBtn: 'AI सहायता और सुझाव',
    aiAnalyzing: 'विश्लेषण जारी...',
    aiSuggestedPrefix: 'सुझावित',
    aiEmptyPromptError: 'AI सहायता के लिए पहले संक्षिप्त शीर्षक या विवरण दर्ज करें।',
    aiProcessError: 'AI सहायक इस अनुरोध को संसाधित नहीं कर सका।',
    aiReachError: 'अभी AI सहायक उपलब्ध नहीं है। आप मैन्युअल रूप से विवरण भर सकते हैं।',
    problemTitleLabel: 'समस्या का शीर्षक *',
    problemTitlePlaceholder: 'जैसे: तिलकवाड़ी पहले गेट के पास जलभराव वाला बड़ा गड्ढा',
    descriptionLabel: 'विस्तृत विवरण *',
    descriptionPlaceholder: 'सटीक स्थान, सुरक्षा जोखिम, समस्या की अवधि और नागरिकों पर प्रभाव बताएं...',
    categoryLabel: 'श्रेणी *',
    selectCategoryPlaceholder: 'श्रेणी चुनें...',
    priorityLevelLabel: 'प्राथमिकता स्तर *',
    duplicateWarningTitle: 'आस-पास संभवतः पहले से मौजूद शिकायत — दोहराव से पहले जांचें',
    confirmExisting: 'मौजूदा का समर्थन करें',
    viewAction: 'देखें',
    step3Heading: 'चरण 3: फ़ोटो अपलोड करें',
    step3Sub: 'गैलरी या डिवाइस कैमरे से अधिकतम 4 स्पष्ट फ़ोटो संलग्न करें',
    uploadPhotosBtn: 'फ़ोटो अपलोड करें',
    cameraPhotoBtn: 'कैमरे से फ़ोटो लें',
    noPhotosYet: 'अभी कोई फ़ोटो अपलोड नहीं की गई है। फ़ोटो से वार्ड इंजीनियरों को समस्या जल्दी हल करने में मदद मिलती है (वैकल्पिक)।',
    maxPhotosError: 'आप प्रति शिकायत अधिकतम 4 फ़ोटो संलग्न कर सकते हैं।',
    step4Heading: 'चरण 4: बेलगावी में स्थान जीओ-टैग करें',
    step4Sub: 'लाइव GPS का उपयोग करें, स्थान खोजें, या मानचित्र पर पिन लगाएं',
    useCurrentLocation: 'मेरा वर्तमान स्थान उपयोग करें',
    quickBelagaviAreas: 'प्रमुख बेलगावी क्षेत्र:',
    pinPlacedPrefix: 'पिन लगाया गया:',
    pinPlacedSuffix: 'सटीक सुधार के लिए मानचित्र पर क्लिक करें।',
    streetAddressLabel: 'सड़क का पता / पहचान चिह्न *',
    streetAddressPlaceholder: 'बेलगावी में सड़क, क्रॉस रोड या प्रमुख स्थान',
    pinAndWardLabel: 'पिन कोड और वार्ड',
    latitudeLabel: 'अक्षांश',
    longitudeLabel: 'देशांतर',
    localityLabel: 'क्षेत्र',
    notSet: 'सेट नहीं',
    gpsRequesting: 'डिवाइस GPS निर्देशांक प्राप्त किए जा रहे हैं...',
    gpsCapturedPrefix: 'वास्तविक GPS स्थान कैप्चर किया गया',
    gpsPermissionDenied: 'GPS अनुमति अस्वीकृत। कृपया अपना बेलगावी क्षेत्र खोजें या मानचित्र पर पिन लगाएं।',
    gpsSignalError: 'GPS सिग्नल नहीं मिल सका। कृपया मानचित्र पर क्लिक करके स्थान चुनें।',
    gpsUnsupported: 'इस ब्राउज़र में GPS जियोलोकेशन समर्थित नहीं है। कृपया मानचित्र पर स्थान चुनें।',
    step5Heading: 'चरण 5: समीक्षा करें और सबमिट करें',
    step5Sub: 'बेलगावी महानगरपालिका को भेजने से पहले अपनी शिकायत का विवरण सत्यापित करें',
    guestNotice: 'आप बिना साइन इन किए ब्राउज़ कर रहे हैं। आपकी शिकायत स्थानीय डेमो रिपोर्ट के रूप में सहेजी जाएगी। लाइव Firestore में सहेजने के लिए प्रोफ़ाइल पेज पर साइन इन करें।',
    categoryAndPriority: 'श्रेणी और प्राथमिकता',
    belagaviLocation: 'बेलगावी स्थान',
    photographsLabel: 'फ़ोटो',
    noPhotosAttached: 'कोई फ़ोटो संलग्न नहीं',
    previousBtn: 'पिछला',
    continueBtn: 'आगे बढ़ें',
    submitReport: 'शिकायत सबमिट करें',
    submittingBtn: 'सबमिट हो रहा है...',
    errSelectCategory: 'आगे बढ़ने के लिए कृपया समस्या की श्रेणी चुनें।',
    errShortTitle: 'कृपया समस्या का शीर्षक दर्ज करें (कम से कम 4 अक्षर)।',
    errShortDesc: 'कृपया स्पष्ट विवरण दें (कम से कम 10 अक्षर)।',
    errMissingCoords: 'स्थान निर्देशांक आवश्यक हैं। "मेरा वर्तमान स्थान उपयोग करें" दबाएं या मानचित्र पर पिन चुनें।',
    errShortAddress: 'कृपया सड़क का पता या नज़दीकी पहचान चिह्न दर्ज करें।',
    errMissingCatOrCoords: 'श्रेणी या GPS निर्देशांक अनुपलब्ध हैं।',
    errSubmitFailed: 'शिकायत सबमिट करने में विफल।',
    successTitle: 'शिकायत सफलतापूर्वक दर्ज हो गई',
    successPrefix: 'आपकी नागरिक समस्या',
    successDemoSuffix: 'स्थानीय डेमो मोड में दर्ज की गई है (लाइव Firestore सिंक के लिए सत्यापित Google खाते से साइन इन करें)।',
    successLiveSuffix: 'बेलगावी नगरपालिका के लाइव डेटाबेस में दर्ज कर ली गई है।',
    uniqueTrackingId: 'विशिष्ट शिकायत ट्रैकिंग आईडी',
    viewComplaintDetails: 'शिकायत विवरण देखें',
    submitAnotherReport: 'एक और शिकायत दर्ज करें',

    exploreMapTitle: 'बेलगावी शहर मानचित्र देखें',
    exploreMapSubPrefix: 'बेलगावी वार्डों में कुल',
    exploreMapSubSuffix: 'दर्ज नागरिक समस्याएं दिखाई जा रही हैं',
    showMyLocation: 'मेरा स्थान दिखाएं',
    liveGpsActive: 'लाइव GPS सक्रिय',
    mapFiltersLabel: 'मानचित्र फ़िल्टर',
    allLocalities: 'सभी क्षेत्र',
    allCategories: 'सभी श्रेणियां',
    allStatuses: 'सभी स्थितियां',
    allPriorities: 'सभी प्राथमिकताएं',
    mapLegendTitle: 'मानचित्र संकेत',
    mapLegendSub: 'पिन के रंग समस्या की श्रेणी दर्शाते हैं',
    visibleReportsTitle: 'दिखाई गई शिकायतें',
    noMapFilterMatches: 'चयनित फ़िल्टर से कोई शिकायत मेल नहीं खाती।',
    searchLocationPlaceholder: 'बेलगावी क्षेत्र, सड़क, या पिन कोड खोजें (जैसे: Tilakwadi, 590006)',
    searchingLocations: 'बेलगावी स्थान खोजे जा रहे हैं...',
    centerBelagaviBtn: 'बेलगावी',
    fallbackGridNotice: 'इंटरैक्टिव Google मानचित्र अभी उपलब्ध नहीं है। बेलगावी वार्ड निर्देशांक चयनकर्ता उपयोग किया जा रहा है।',
    viewFullDetails: 'पूरा विवरण देखें',
    closeBtn: 'बंद करें',

    myReportsTitle: 'मेरी शिकायतें और ट्रैकिंग',
    myReportsSub: 'स्थिति अपडेट देखने के लिए शिकायत आईडी (जैसे NM-BLG-2026-1041) से खोजें',
    searchIdPlaceholder: 'शिकायत आईडी या क्षेत्र खोजें...',
    allTrackable: 'सभी शिकायतें',
    submittedByMe: 'मेरे द्वारा दर्ज',
    noMatchingComplaints: 'कोई मिलती-जुलती शिकायत नहीं मिली।',
    selectComplaintPrompt: 'पूरी समयरेखा देखने के लिए सूची से कोई शिकायत चुनें।',
    categoryAndDept: 'श्रेणी और विभाग',
    pendingAssignment: 'आवंटन लंबित',
    locationLabel: 'स्थान',
    submittedEvidence: 'संलग्न प्रमाण फ़ोटो',
    officialResolutionPhotos: 'आधिकारिक समाधान फ़ोटो',
    officialResolutionProgress: 'आधिकारिक समाधान प्रगति',
    complaintLoggedPrefix: 'शिकायत दर्ज स्थान:',

    communityTitle: 'सामुदायिक शिकायत फ़ीड',
    communitySub: 'अधिकारियों को प्राथमिकता तय करने में मदद करने के लिए अपने बेलगावी क्षेत्र की मौजूदा समस्याओं का समर्थन करें',
    communitySearchPlaceholder: 'कीवर्ड, सड़क या आईडी से खोजें...',
    allBelagaviLocalities: 'सभी बेलगावी क्षेत्र',
    noCommunityMatches: 'इन फ़िल्टर से कोई नागरिक शिकायत नहीं मिली।',

    notificationsTitle: 'सूचनाएं',
    notificationsSubPrefix: 'आपकी बेलगावी नागरिक शिकायतों पर रीयल-टाइम अपडेट',
    unreadLabel: 'अपठित',
    allFilter: 'सभी',
    markAllRead: 'सभी को पठित चिह्नित करें',
    noNotifications: 'इस दृश्य में कोई सूचना नहीं है।',
    openReportBtn: 'शिकायत खोलें',
    markReadBtn: 'पठित',

    profileTitle: 'प्रोफ़ाइल और सेटिंग्स',
    profileSub: 'अपनी नगर मित्र नागरिक पहचान, बेलगावी वार्ड विवरण और अलर्ट प्राथमिकताएं प्रबंधित करें',
    languagePrefLabel: 'इंटरफ़ेस भाषा',
    signInHeading: 'नगर मित्र में साइन इन करें',
    signInDesc: 'Cloud Firestore में सत्यापित शिकायतें दर्ज करने, लाइव अपडेट पाने और अपना बेलगावी वार्ड प्रोफ़ाइल सहेजने के लिए Google या ईमेल से साइन इन करें।',
    continueWithGoogle: 'Google के साथ जारी रखें',
    emailSignIn: 'ईमेल साइन इन',
    createCitizenAccount: 'नया नागरिक खाता बनाएं',
    newAccountLink: 'नया खाता?',
    haveAccountLink: 'पहले से खाता है?',
    fullNameLabel: 'पूरा नाम',
    emailAddressLabel: 'ईमेल पता',
    passwordLabel: 'पासवर्ड',
    signInWithEmailBtn: 'ईमेल से साइन इन करें',
    registerAccountBtn: 'खाता पंजीकृत करें',
    roleAdmin: 'प्रशासक',
    roleCitizen: 'सत्यापित नागरिक',
    totalReportsLabel: 'कुल शिकायतें',
    signOutBtn: 'साइन आउट',
    indianMobileLabel: 'भारतीय मोबाइल नंबर',
    belagaviWardLabel: 'बेलगावी वार्ड / क्षेत्र',
    pinCodeLabel: 'पिन कोड',
    notificationPrefsLabel: 'सूचना प्राथमिकताएं',
    notifyInApp: 'इन-ऐप रीयल-टाइम अपडेट',
    notifyEmailDigest: 'ईमेल समाधान सारांश',
    notifySmsCritical: 'अति-गंभीर समस्याओं के लिए SMS अलर्ट',
    saveProfileBtn: 'प्रोफ़ाइल और प्राथमिकताएं सहेजें',
    profileSavedMsg: 'प्रोफ़ाइल और सूचना प्राथमिकताएं Firestore में सहेजी गईं।',
    profileSaveError: 'प्रोफ़ाइल अपडेट करने में असमर्थ।',
    officerConsoleTitle: 'नगरपालिका प्राधिकरण एवं वार्ड अधिकारी कंसोल',
    officerConsoleDesc: 'रोल-आधारित सुरक्षा लाइव Firestore प्रशासनिक बदलाव केवल सत्यापित अधिकारियों तक सीमित रखती है। आप डेमो रिकॉर्ड पर अधिकारी कंसोल का पूर्वावलोकन कर सकते हैं।',
    openAdminConsoleBtn: 'एडमिन कंसोल खोलें',
    previewOfficerConsoleBtn: 'अधिकारी कंसोल प्रीव्यू (डेमो)',
    authEmailDisabledSignIn: 'Firebase कंसोल में ईमेल/पासवर्ड साइन-इन अभी सक्रिय नहीं है। कृपया Google साइन-इन का उपयोग करें।',
    authEmailDisabledSignUp: 'ईमेल/पासवर्ड पंजीकरण के लिए Firebase कंसोल में इसे सक्रिय करना आवश्यक है। आप Google साइन-इन से तुरंत लॉगिन कर सकते हैं।',
    pwaInstallBtn: 'ऐप इंस्टॉल करें',
    pwaInstallIosBtn: 'iOS पर इंस्टॉल करें',
    pwaInstalledStatus: 'स्टैंडअलोन ऐप के रूप में इंस्टॉल है',
    pwaGuideTitle: 'नगर मित्र ऐप इंस्टॉल करें',
    pwaGuideIosBody: 'इस पेज को Safari में खोलें, टूलबार में Share बटन दबाएँ, और फिर "Add to Home Screen" चुनें ताकि नगर मित्र एक नेटिव ऐप की तरह चले।',
    pwaGuideDesktopBody: 'Chrome या Edge में खोलें और एड्रेस बार में इंस्टॉल आइकन (या मेन्यू → ऐप के रूप में इंस्टॉल करें) चुनकर डेस्कटॉप या Android पर तुरंत इंस्टॉल करें।',
    offlineBannerText: 'ऑफ़लाइन मोड — कैश्ड बेलगावी नागरिक डेटा दिखाया जा रहा है।',
    nativeAppsTitle: 'डेस्कटॉप (.exe) और मोबाइल (.apk) ऐप',
    nativeAppsDesc: 'ब्राउज़र से तुरंत स्टैंडअलोन ऐप इंस्टॉल करें, या साथ दिए गए Electron और Capacitor बिल्ड कॉन्फ़िग व GitHub Actions वर्कफ़्लो से Windows .exe व Android .apk बनाएँ।',
    nativeExeLabel: 'Windows डेस्कटॉप (.exe)',
    nativeApkLabel: 'Android मोबाइल (.apk)',
    nativeBuildNote: 'कंपाइल्ड बाइनरी डाउनलोड करने के लिए BUILD_DESKTOP_AND_MOBILE.md देखें या GitHub Actions वर्कफ़्लो चलाएँ।',
    copyCmdBtn: 'कॉपी करें',
    copiedCmdBtn: 'कॉपी हुआ',
    resetFiltersBtn: 'फ़िल्टर रीसेट करें',
    heroCaptionWards: 'बेलगावी, कर्नाटक · 14+ नगर निगम वार्ड',

    adminAccessRequiredTitle: 'अधिकृत नगरपालिका पहुँच आवश्यक',
    adminAccessRequiredDesc: 'सामान्य नागरिक खाते प्रशासनिक कार्यप्रवाह तक नहीं पहुँच सकते। कृपया प्रोफ़ाइल और सेटिंग्स से अधिकृत अधिकारी खाते से साइन इन करें।',
    goToProfileBtn: 'प्रोफ़ाइल और सेटिंग्स पर जाएं',
    adminOpsSubtitle: 'बेलगावी महानगरपालिका · वार्ड अधिकारी संचालन',
    demoPreviewTag: '(डेमो पूर्वावलोकन)',
    adminDashboardTitle: 'नगरपालिका प्रशासन डैशबोर्ड',
    exitOfficerPreview: 'अधिकारी प्रीव्यू बंद करें',
    exportCsvBtn: 'CSV निर्यात करें',
    adminTotalComplaints: 'कुल शिकायतें',
    adminPendingAction: 'लंबित कार्रवाई',
    adminCriticalOpen: 'खुले अति-गंभीर मामले',
    adminAvgResolution: 'औसत समाधान समय',
    hrsUnit: 'घंटे',
    topCategoriesChart: 'शीर्ष श्रेणियां (बार चार्ट)',
    statusDistributionChart: 'स्थिति वितरण (पाई चार्ट)',
    intakeTrendChart: '7-दिन शिकायत प्रवृत्ति (लाइन चार्ट)',
    hotspotsTitle: 'बेलगावी क्षेत्र और वार्ड हॉटस्पॉट',
    hotspotsSub: 'अनसुलझी नागरिक शिकायतों के अनुसार क्रमबद्ध क्षेत्र',
    colLocality: 'क्षेत्र',
    colWard: 'वार्ड',
    colTotal: 'कुल',
    colUnresolved: 'अनसुलझी',
    colCritical: 'अति-गंभीर',
    colResolved: 'सुलझी',
    queueTitle: 'शिकायत प्रबंधन कतार',
    adminSearchPlaceholder: 'आईडी या कीवर्ड खोजें...',
    colTrackingId: 'ट्रैकिंग आईडी',
    colIssue: 'समस्या',
    colLocalityWard: 'क्षेत्र / वार्ड',
    colPriority: 'प्राथमिकता',
    colDepartment: 'विभाग',
    colStatus: 'स्थिति',
    colAction: 'कार्रवाई',
    unassigned: 'अनावंटित',
    manageBtn: 'प्रबंधित करें',
    departmentsTitle: 'बेलगावी नगरपालिका विभाग',
    leadPrefix: 'प्रमुख:',
    slaPrefix: 'SLA',
    newDeptPlaceholder: 'नए विभाग का नाम',
    headOfficerPlaceholder: 'प्रमुख अधिकारी',
    deptDescPlaceholder: 'कार्य विवरण',
    addDeptBtn: 'विभाग जोड़ें',
    needSummaryPrompt: 'त्वरित कार्यकारी सारांश चाहिए?',
    aiOfficerBriefBtn: 'AI अधिकारी संक्षिप्त विवरण',
    recommendedDeptLabel: 'अनुशंसित विभाग:',
    statusLabel: 'स्थिति',
    assignedDeptLabel: 'आवंटित विभाग',
    priorityLabel: 'प्राथमिकता',
    officialRemarksLabel: 'आधिकारिक अधिकारी टिप्पणी',
    officialRemarksPlaceholder: 'निरीक्षण निष्कर्ष, टीम भेजने या पूर्ण कार्य का विवरण लिखें...',
    resolutionPhotoOptional: 'समाधान फ़ोटो (वैकल्पिक)',
    attachResolutionPhoto: 'समाधान फ़ोटो संलग्न करें',
    cancelBtn: 'रद्द करें',
    saveOfficialUpdateBtn: 'आधिकारिक अपडेट सहेजें',
    updatingBtn: 'अपडेट हो रहा है...',

    categories: {
      'Roads & Potholes': 'सड़कें और गड्ढे',
      'Garbage & Waste Management': 'कचरा और अपशिष्ट प्रबंधन',
      'Water Supply & Leakage': 'जल आपूर्ति और रिसाव',
      'Drainage & Sewage': 'नाली और सीवेज',
      'Streetlights & Electricity': 'स्ट्रीटलाइट और बिजली',
      'Traffic & Road Signals': 'यातायात और सड़क सिग्नल',
      'Public Toilets': 'सार्वजनिक शौचालय',
      'Parks & Public Spaces': 'पार्क और सार्वजनिक स्थान',
      Pollution: 'प्रदूषण',
      'Stray Animals': 'आवारा पशु',
      'Damaged Public Property': 'क्षतिग्रस्त सार्वजनिक संपत्ति',
      'Construction Issues': 'निर्माण संबंधी समस्याएं',
      Other: 'अन्य',
    },
    priorities: {
      Low: 'कम',
      Medium: 'मध्यम',
      High: 'उच्च',
      Critical: 'अति-गंभीर',
    },
    statuses: {
      Submitted: 'दर्ज किया गया',
      'Under Review': 'समीक्षाधीन',
      'Assigned to Department': 'विभाग को सौंपा गया',
      'Work in Progress': 'कार्य प्रगति पर है',
      Resolved: 'सुलझाया गया',
      Closed: 'बंद किया गया',
    },
    departments: {
      'Roads Department': 'सड़क विभाग',
      'Sanitation Department': 'स्वच्छता विभाग',
      'Water Supply Department': 'जल आपूर्ति विभाग',
      'Electricity Department': 'विद्युत विभाग',
      'Drainage Department': 'जल निकासी विभाग',
      'Public Works Department': 'लोक निर्माण विभाग',
    },
  },

  mr: {
    brand: 'नगर मित्र',
    portalSubtitle: 'बेळगाव नागरी पोर्टल',
    municipalCorp: 'बेळगाव महानगरपालिका',
    cityShort: 'बेळगाव, कर्नाटक',
    tagline: 'तुमचे शहर. तुमचा आवाज. तुमची जबाबदारी.',

    navDashboard: 'डॅशबोर्ड',
    navReport: 'तक्रार नोंदवा',
    navMap: 'शहर नकाशा पहा',
    navMyReports: 'माझ्या तक्रारी',
    navCommunity: 'सामुदायिक तक्रारी',
    navNotifications: 'सूचना',
    navProfile: 'प्रोफाइल आणि सेटिंग्ज',
    navAdmin: 'प्रशासन कन्सोल',
    reportIssueBtn: '+ तक्रार नोंदवा',
    mobileHome: 'मुख्यपृष्ठ',
    mobileMap: 'नकाशा',
    mobileReport: 'तक्रार',
    mobileTrack: 'ट्रॅक',
    mobileProfile: 'प्रोफाइल',

    pageDashboard: 'नागरिक डॅशबोर्ड',
    pageReport: 'समस्या नोंदवा',
    pageMap: 'बेळगाव शहर नकाशा पहा',
    pageMyReports: 'माझ्या तक्रारी आणि ट्रॅकिंग',
    pageCommunity: 'सामुदायिक तक्रारी',
    pageNotifications: 'सूचना',
    pageProfile: 'प्रोफाइल आणि सेटिंग्ज',
    pageAdmin: 'महानगरपालिका प्रशासन कन्सोल',
    selectLanguage: 'भाषा निवडा',
    switchDarkMode: 'डार्क मोड सुरू करा',
    switchLightMode: 'लाइट मोड सुरू करा',
    openNotificationsLabel: 'सूचना उघडा',
    signIn: 'साइन इन',
    citizen: 'नागरिक',

    portalBadge: 'बेळगाव महानगरपालिका · स्मार्ट नागरी पोर्टल',
    greeting: 'सुप्रभात, नागरिक!',
    subGreeting: 'चला, मिळून आपले बेळगाव शहर अधिक उत्तम बनवूया.',
    kpiTotal: 'एकूण नोंदवलेल्या तक्रारी',
    kpiTotalSub: 'बेळगावमधील 14+ भागांमध्ये',
    kpiResolved: 'सोडवलेल्या तक्रारी',
    kpiResolvedSubPrefix: 'सरासरी निवारण वेळ',
    kpiInProgress: 'प्रगतीपथावरील कामे',
    kpiInProgressSub: 'फील्ड पथकाकडे सोपवलेले',
    kpiAwaiting: 'कारवाईच्या प्रतीक्षेत',
    kpiAwaitingSubSuffix: 'अत्यंत तातडीच्या तक्रारी प्रलंबित',
    quickActions: 'त्वरित कारवाई',
    quickActionsSub: 'एका टॅपमध्ये जीपीएस-टॅग तक्रार नोंदवा',
    quickPothole: 'खड्ड्याची तक्रार',
    quickGarbage: 'कचऱ्याची तक्रार',
    quickWater: 'पाणी गळती तक्रार',
    quickStreetlight: 'पथदिव्याची तक्रार',
    cityImprovement: 'शहर सुधारणा प्रगती',
    cityImprovementSub: 'बेळगावमध्ये नोंदवलेल्या तक्रारींपैकी सोडवलेल्या किंवा बंद केलेल्या तक्रारींची टक्केवारी',
    resolvedLabel: 'सोडवलेल्या',
    activeLabel: 'सक्रिय',
    queuedLabel: 'प्रतीक्षेत',
    communityImpact: 'सामुदायिक सहभाग',
    communityImpactSub: 'बेळगाव महानगरपालिका प्रभागांमधील नागरिकांचा सहभाग',
    citizenConfirmations: 'नागरिकांची पुष्टी',
    exploreCommunityFeed: 'सामुदायिक फीड पहा',
    recentReports: 'अलीकडील तक्रारी',
    viewAllReports: 'सर्व तक्रारी पहा',
    nearbyIssues: 'बेळगावमधील जवळपासच्या समस्या',
    useGps: 'GPS वापरा',
    kmAway: 'किमी दूर',
    gpsUnavailable: 'ब्राउझर लोकेशन उपलब्ध नाही. बेळगाव शहर केंद्राजवळील समस्या दाखवत आहोत.',
    gpsSortedPrefix: 'तुमच्या GPS ठिकाणापासूनच्या अंतरानुसार क्रमवारी',
    gpsDeclined: 'लोकेशन परवानगी नाकारली. बेळगाव शहर केंद्राजवळील समस्या दाखवत आहोत.',

    demoBadge: 'डेमो नमुना',
    liveBadge: 'सत्यापित लाइव्ह',
    demoTag: 'डेमो',
    confirmAction: 'पुष्टी करा',
    confirmedAction: 'पुष्टी केली',
    shareAction: 'शेअर करा',
    trackDetails: 'तपशील ट्रॅक करा',
    prioritySuffix: 'प्राधान्य',
    whatsappAlertPrefix: 'नगर मित्र बेळगाव सूचना',

    wizardTitle: 'नागरी समस्या नोंदवा',
    wizardSubtitle: 'बेळगाव महानगरपालिका तक्रार नोंदणी · मसुदा स्थानिक पातळीवर जतन केला जातो',
    resetDraft: 'मसुदा रीसेट करा',
    step1Short: 'श्रेणी निवडा',
    step2Short: 'तक्रार तपशील',
    step3Short: 'फोटो अपलोड',
    step4Short: 'ठिकाण टॅग करा',
    step5Short: 'पुनरावलोकन आणि सबमिट',
    step1Heading: 'पायरी 1: समस्येची श्रेणी निवडा',
    step1Sub: 'समस्येचे अचूक वर्णन करणारी पायाभूत सुविधा श्रेणी निवडा',
    step2Heading: 'पायरी 2: समस्येचा तपशील',
    step2Sub: 'बेळगाव महानगरपालिका अभियंत्यांसाठी समस्येचे स्पष्ट वर्णन लिहा',
    aiAssistBtn: 'AI मदत व सूचना',
    aiAnalyzing: 'विश्लेषण सुरू आहे...',
    aiSuggestedPrefix: 'सुचवलेले',
    aiEmptyPromptError: 'AI मदतीसाठी प्रथम लहान शीर्षक किंवा टिपण प्रविष्ट करा.',
    aiProcessError: 'AI सहाय्यक ही विनंती प्रक्रिया करू शकला नाही.',
    aiReachError: 'सध्या AI सहाय्यक उपलब्ध नाही. तुम्ही स्वतः तपशील भरू शकता.',
    problemTitleLabel: 'तक्रारीचे शीर्षक *',
    problemTitlePlaceholder: 'उदा. टिळकवाडी पहिल्या गेटजवळ पाणी साचलेला मोठा खड्डा',
    descriptionLabel: 'सविस्तर वर्णन *',
    descriptionPlaceholder: 'नेमके ठिकाण, सुरक्षिततेचा धोका, समस्येचा कालावधी आणि नागरिकांवर होणारा परिणाम लिहा...',
    categoryLabel: 'श्रेणी *',
    selectCategoryPlaceholder: 'श्रेणी निवडा...',
    priorityLevelLabel: 'प्राधान्य पातळी *',
    duplicateWarningTitle: 'जवळपास आधीच नोंदवलेली तक्रार असू शकते — नवीन नोंद करण्यापूर्वी तपासा',
    confirmExisting: 'विद्यमान तक्रारीस पुष्टी द्या',
    viewAction: 'पहा',
    step3Heading: 'पायरी 3: छायाचित्रे अपलोड करा',
    step3Sub: 'तुमच्या गॅलरीतून किंवा कॅमेऱ्यातून कमाल 4 स्पष्ट फोटो जोडा',
    uploadPhotosBtn: 'फोटो अपलोड करा',
    cameraPhotoBtn: 'कॅमेऱ्याने फोटो काढा',
    noPhotosYet: 'अद्याप कोणतेही फोटो अपलोड केलेले नाहीत. फोटोंमुळे प्रभाग अभियंत्यांना समस्या लवकर सोडवण्यास मदत होते (ऐच्छिक).',
    maxPhotosError: 'तुम्ही प्रति तक्रार कमाल 4 फोटो जोडू शकता.',
    step4Heading: 'पायरी 4: बेळगावमधील ठिकाण जीओ-टॅग करा',
    step4Sub: 'लाइव्ह GPS वापरा, बेळगावमधील ठिकाण शोधा, किंवा नकाशावर पिन लावा',
    useCurrentLocation: 'माझे सध्याचे ठिकाण वापरा',
    quickBelagaviAreas: 'प्रमुख बेळगाव भाग:',
    pinPlacedPrefix: 'पिन निश्चित केला:',
    pinPlacedSuffix: 'अचूक बदलासाठी नकाशावर क्लिक करा.',
    streetAddressLabel: 'रस्त्याचा पत्ता / खूण *',
    streetAddressPlaceholder: 'बेळगावमधील रस्ता, क्रॉस रोड किंवा ओळखीची खूण',
    pinAndWardLabel: 'पिन कोड आणि प्रभाग',
    latitudeLabel: 'अक्षांश',
    longitudeLabel: 'रेखांश',
    localityLabel: 'परिसर',
    notSet: 'निश्चित नाही',
    gpsRequesting: 'डिव्हाइस GPS निर्देशांक मिळवत आहे...',
    gpsCapturedPrefix: 'अचूक GPS ठिकाण नोंदवले गेले',
    gpsPermissionDenied: 'GPS परवानगी नाकारली. कृपया तुमचा बेळगाव परिसर शोधा किंवा नकाशावर क्लिक करून पिन लावा.',
    gpsSignalError: 'GPS सिग्नल मिळू शकला नाही. कृपया नकाशावर क्लिक करून ठिकाण निवडा.',
    gpsUnsupported: 'या ब्राउझरमध्ये GPS लोकेशन उपलब्ध नाही. कृपया नकाशावर ठिकाण निवडा.',
    step5Heading: 'पायरी 5: पुनरावलोकन आणि सबमिट',
    step5Sub: 'बेळगाव महानगरपालिकेकडे पाठवण्यापूर्वी तक्रारीचा तपशील तपासा',
    guestNotice: 'तुम्ही साइन इन न करता वापरत आहात. तुमची तक्रार स्थानिक डेमो नोंद म्हणून जतन केली जाईल. थेट Firestore मध्ये जतन करण्यासाठी प्रोफाइल पृष्ठावर साइन इन करा.',
    categoryAndPriority: 'श्रेणी आणि प्राधान्य',
    belagaviLocation: 'बेळगाव ठिकाण',
    photographsLabel: 'छायाचित्रे',
    noPhotosAttached: 'कोणतेही फोटो जोडलेले नाहीत',
    previousBtn: 'मागे',
    continueBtn: 'पुढे जा',
    submitReport: 'तक्रार सबमिट करा',
    submittingBtn: 'सबमिट होत आहे...',
    errSelectCategory: 'पुढे जाण्यासाठी कृपया समस्येची श्रेणी निवडा.',
    errShortTitle: 'कृपया तक्रारीचे शीर्षक प्रविष्ट करा (किमान 4 अक्षरे).',
    errShortDesc: 'कृपया स्पष्ट वर्णन द्या (किमान 10 अक्षरे).',
    errMissingCoords: 'ठिकाणाचे निर्देशांक आवश्यक आहेत. "माझे सध्याचे ठिकाण वापरा" क्लिक करा किंवा नकाशावर पिन लावा.',
    errShortAddress: 'कृपया रस्त्याचा पत्ता किंवा जवळची खूण प्रविष्ट करा.',
    errMissingCatOrCoords: 'श्रेणी किंवा GPS निर्देशांक गहाळ आहेत.',
    errSubmitFailed: 'तक्रार सबमिट करण्यात अयशस्वी.',
    successTitle: 'तक्रार यशस्वीरित्या नोंदवली गेली',
    successPrefix: 'तुमची नागरी तक्रार',
    successDemoSuffix: 'स्थानिक डेमो मोडमध्ये नोंदवली गेली आहे (लाइव्ह Firestore साठी सत्यापित Google खात्याने साइन इन करा).',
    successLiveSuffix: 'बेळगाव महानगरपालिकेच्या लाइव्ह डेटाबेसमध्ये नोंदवली गेली आहे.',
    uniqueTrackingId: 'विशिष्ट तक्रार ट्रॅकिंग आयडी',
    viewComplaintDetails: 'तक्रारीचा तपशील पहा',
    submitAnotherReport: 'आणखी एक तक्रार नोंदवा',

    exploreMapTitle: 'बेळगाव शहर नकाशा पहा',
    exploreMapSubPrefix: 'बेळगाव प्रभागांमधील एकूण',
    exploreMapSubSuffix: 'नोंदवलेल्या नागरी समस्या दाखवत आहोत',
    showMyLocation: 'माझे ठिकाण दाखवा',
    liveGpsActive: 'लाइव्ह GPS सक्रिय',
    mapFiltersLabel: 'नकाशा फिल्टर',
    allLocalities: 'सर्व परिसर',
    allCategories: 'सर्व श्रेणी',
    allStatuses: 'सर्व स्थिती',
    allPriorities: 'सर्व प्राधान्ये',
    mapLegendTitle: 'नकाशा सूची',
    mapLegendSub: 'पिनचे रंग समस्येची श्रेणी दर्शवतात',
    visibleReportsTitle: 'दिसणाऱ्या तक्रारी',
    noMapFilterMatches: 'निवडलेल्या फिल्टरशी जुळणारी तक्रार नाही.',
    searchLocationPlaceholder: 'बेळगाव परिसर, रस्ता किंवा पिन कोड शोधा (उदा. Tilakwadi, 590006)',
    searchingLocations: 'बेळगाव ठिकाणे शोधत आहे...',
    centerBelagaviBtn: 'बेळगाव',
    fallbackGridNotice: 'इंटरअॅक्टिव्ह Google नकाशा सध्या उपलब्ध नाही. बेळगाव प्रभाग निर्देशांक निवडक वापरला जात आहे.',
    viewFullDetails: 'संपूर्ण तपशील पहा',
    closeBtn: 'बंद करा',

    myReportsTitle: 'माझ्या तक्रारी आणि ट्रॅकिंग',
    myReportsSub: 'स्थिती तपासण्यासाठी तक्रार आयडी (उदा. NM-BLG-2026-1041) द्वारे शोधा',
    searchIdPlaceholder: 'तक्रार आयडी किंवा भाग शोधा...',
    allTrackable: 'सर्व तक्रारी',
    submittedByMe: 'मी नोंदवलेल्या',
    noMatchingComplaints: 'जुळणाऱ्या तक्रारी आढळल्या नाहीत.',
    selectComplaintPrompt: 'संपूर्ण टाइमलाइन पाहण्यासाठी यादीतून एक तक्रार निवडा.',
    categoryAndDept: 'श्रेणी आणि विभाग',
    pendingAssignment: 'नेमणूक प्रलंबित',
    locationLabel: 'ठिकाण',
    submittedEvidence: 'जोडलेले पुरावे फोटो',
    officialResolutionPhotos: 'अधिकृत निवारण छायाचित्रे',
    officialResolutionProgress: 'अधिकृत निवारण प्रगती',
    complaintLoggedPrefix: 'तक्रार नोंदवलेले ठिकाण:',

    communityTitle: 'सामुदायिक तक्रार फीड',
    communitySub: 'अधिकाऱ्यांना दुरुस्तीचे प्राधान्य ठरवण्यास मदत करण्यासाठी तुमच्या बेळगाव परिसरातील तक्रारींना पुष्टी द्या',
    communitySearchPlaceholder: 'शब्द, रस्ता किंवा आयडीने शोधा...',
    allBelagaviLocalities: 'सर्व बेळगाव परिसर',
    noCommunityMatches: 'या फिल्टरशी जुळणारी नागरी तक्रार आढळली नाही.',

    notificationsTitle: 'सूचना',
    notificationsSubPrefix: 'तुमच्या बेळगाव नागरी तक्रारींवरील रिअल-टाइम अपडेट्स',
    unreadLabel: 'न वाचलेल्या',
    allFilter: 'सर्व',
    markAllRead: 'सर्व वाचलेल्या चिन्हांकित करा',
    noNotifications: 'या विभागात कोणत्याही सूचना नाहीत.',
    openReportBtn: 'तक्रार उघडा',
    markReadBtn: 'वाचले',

    profileTitle: 'प्रोफाइल आणि सेटिंग्ज',
    profileSub: 'तुमची नगर मित्र नागरिक ओळख, बेळगाव प्रभाग तपशील आणि सूचना प्राधान्ये व्यवस्थापित करा',
    languagePrefLabel: 'इंटरफेस भाषा',
    signInHeading: 'नगर मित्रमध्ये साइन इन करा',
    signInDesc: 'Cloud Firestore मध्ये सत्यापित तक्रारी नोंदवण्यासाठी, लाइव्ह सूचना मिळवण्यासाठी आणि तुमचा बेळगाव प्रभाग प्रोफाइल जतन करण्यासाठी Google किंवा ईमेलने साइन इन करा.',
    continueWithGoogle: 'Google सह सुरू ठेवा',
    emailSignIn: 'ईमेल साइन इन',
    createCitizenAccount: 'नवीन नागरिक खाते तयार करा',
    newAccountLink: 'नवीन खाते?',
    haveAccountLink: 'आधीपासून खाते आहे?',
    fullNameLabel: 'पूर्ण नाव',
    emailAddressLabel: 'ईमेल पत्ता',
    passwordLabel: 'पासवर्ड',
    signInWithEmailBtn: 'ईमेलने साइन इन करा',
    registerAccountBtn: 'खाते नोंदणी करा',
    roleAdmin: 'प्रशासक',
    roleCitizen: 'सत्यापित नागरिक',
    totalReportsLabel: 'एकूण तक्रारी',
    signOutBtn: 'साइन आउट',
    indianMobileLabel: 'भारतीय मोबाइल क्रमांक',
    belagaviWardLabel: 'बेळगाव प्रभाग / परिसर',
    pinCodeLabel: 'पिन कोड',
    notificationPrefsLabel: 'सूचना प्राधान्ये',
    notifyInApp: 'अॅपमधील रिअल-टाइम अपडेट्स',
    notifyEmailDigest: 'ईमेल निवारण सारांश',
    notifySmsCritical: 'तातडीच्या तक्रारींसाठी SMS सूचना',
    saveProfileBtn: 'प्रोफाइल आणि प्राधान्ये जतन करा',
    profileSavedMsg: 'प्रोफाइल आणि सूचना प्राधान्ये Firestore मध्ये जतन केली.',
    profileSaveError: 'प्रोफाइल अद्यतनित करता आले नाही.',
    officerConsoleTitle: 'महानगरपालिका प्राधिकरण व प्रभाग अधिकारी कन्सोल',
    officerConsoleDesc: 'रोल-आधारित सुरक्षा लाइव्ह Firestore प्रशासकीय बदल केवळ सत्यापित अधिकाऱ्यांपुरते मर्यादित ठेवते. तुम्ही डेमो नोंदींवर अधिकारी कन्सोलचे पूर्वावलोकन करू शकता.',
    openAdminConsoleBtn: 'प्रशासन कन्सोल उघडा',
    previewOfficerConsoleBtn: 'अधिकारी कन्सोल पूर्वावलोकन (डेमो)',
    authEmailDisabledSignIn: 'Firebase कन्सोलमध्ये ईमेल/पासवर्ड साइन-इन अद्याप सक्षम केलेले नाही. कृपया Google साइन-इन वापरा.',
    authEmailDisabledSignUp: 'ईमेल/पासवर्ड नोंदणीसाठी Firebase कन्सोलमध्ये ते सक्षम करणे आवश्यक आहे. तुम्ही Google साइन-इनद्वारे त्वरित प्रवेश करू शकता.',
    pwaInstallBtn: 'अ‍ॅप इन्स्टॉल करा',
    pwaInstallIosBtn: 'iOS वर इन्स्टॉल करा',
    pwaInstalledStatus: 'स्टँडअलोन अ‍ॅप म्हणून इन्स्टॉल आहे',
    pwaGuideTitle: 'नगर मित्र अ‍ॅप इन्स्टॉल करा',
    pwaGuideIosBody: 'हे पृष्ठ Safari मध्ये उघडा, टूलबारमधील Share बटणावर टॅप करा आणि नगर मित्र नेटिव्ह अ‍ॅपसारखे वापरण्यासाठी "Add to Home Screen" निवडा.',
    pwaGuideDesktopBody: 'Chrome किंवा Edge मध्ये उघडा आणि अ‍ॅड्रेस बारमधील इन्स्टॉल चिन्हावर क्लिक करून डेस्कटॉप किंवा Android वर त्वरित स्टँडअलोन अ‍ॅप इन्स्टॉल करा.',
    offlineBannerText: 'ऑफलाइन मोड — कॅश केलेला बेळगाव नागरी डेटा दाखवला जात आहे.',
    nativeAppsTitle: 'डेस्कटॉप (.exe) आणि मोबाइल (.apk) अ‍ॅप्स',
    nativeAppsDesc: 'ब्राउझरमधून त्वरित स्टँडअलोन अ‍ॅप इन्स्टॉल करा, किंवा समाविष्ट Electron व Capacitor बिल्ड कॉन्फिग आणि GitHub Actions द्वारे Windows .exe व Android .apk तयार करा.',
    nativeExeLabel: 'Windows डेस्कटॉप (.exe)',
    nativeApkLabel: 'Android मोबाइल (.apk)',
    nativeBuildNote: 'तयार बायनरी डाउनलोड करण्यासाठी BUILD_DESKTOP_AND_MOBILE.md पहा किंवा GitHub Actions वर्कफ्लो चालवा.',
    copyCmdBtn: 'कॉपी करा',
    copiedCmdBtn: 'कॉपी झाले',
    resetFiltersBtn: 'फिल्टर रीसेट करा',
    heroCaptionWards: 'बेळगाव, कर्नाटक · 14+ महापालिका प्रभाग',

    adminAccessRequiredTitle: 'अधिकृत महानगरपालिका प्रवेश आवश्यक',
    adminAccessRequiredDesc: 'सामान्य नागरिक खात्यांना प्रशासकीय कार्यात प्रवेश नाही. कृपया प्रोफाइल आणि सेटिंग्जवरून अधिकृत अधिकारी खात्याने साइन इन करा.',
    goToProfileBtn: 'प्रोफाइल आणि सेटिंग्जवर जा',
    adminOpsSubtitle: 'बेळगाव महानगरपालिका · प्रभाग अधिकारी कामकाज',
    demoPreviewTag: '(डेमो पूर्वावलोकन)',
    adminDashboardTitle: 'महानगरपालिका प्रशासन डॅशबोर्ड',
    exitOfficerPreview: 'अधिकारी पूर्वावलोकन बंद करा',
    exportCsvBtn: 'CSV डाउनलोड करा',
    adminTotalComplaints: 'एकूण तक्रारी',
    adminPendingAction: 'प्रलंबित कारवाई',
    adminCriticalOpen: 'अत्यंत तातडीच्या खुल्या',
    adminAvgResolution: 'सरासरी निवारण वेळ',
    hrsUnit: 'तास',
    topCategoriesChart: 'प्रमुख श्रेणी (बार चार्ट)',
    statusDistributionChart: 'स्थिती वितरण (पाय चार्ट)',
    intakeTrendChart: '7-दिवसांचा तक्रार कल (लाइन चार्ट)',
    hotspotsTitle: 'बेळगाव परिसर आणि प्रभाग हॉटस्पॉट्स',
    hotspotsSub: 'न सोडवलेल्या नागरी तक्रारींनुसार क्रमवारीत भाग',
    colLocality: 'परिसर',
    colWard: 'प्रभाग',
    colTotal: 'एकूण',
    colUnresolved: 'प्रलंबित',
    colCritical: 'तातडीचे',
    colResolved: 'सोडवलेले',
    queueTitle: 'तक्रार व्यवस्थापन रांग',
    adminSearchPlaceholder: 'आयडी किंवा शब्द शोधा...',
    colTrackingId: 'ट्रॅकिंग आयडी',
    colIssue: 'समस्या',
    colLocalityWard: 'परिसर / प्रभाग',
    colPriority: 'प्राधान्य',
    colDepartment: 'विभाग',
    colStatus: 'स्थिती',
    colAction: 'कारवाई',
    unassigned: 'नेमणूक नाही',
    manageBtn: 'व्यवस्थापन',
    departmentsTitle: 'बेळगाव महानगरपालिका विभाग',
    leadPrefix: 'प्रमुख:',
    slaPrefix: 'SLA',
    newDeptPlaceholder: 'नवीन विभागाचे नाव',
    headOfficerPlaceholder: 'प्रमुख अधिकारी',
    deptDescPlaceholder: 'जबाबदारीचा सारांश',
    addDeptBtn: 'विभाग जोडा',
    needSummaryPrompt: 'जलद कार्यकारी सारांश हवा आहे का?',
    aiOfficerBriefBtn: 'AI अधिकारी सारांश',
    recommendedDeptLabel: 'शिफारस केलेला विभाग:',
    statusLabel: 'स्थिती',
    assignedDeptLabel: 'नेमलेला विभाग',
    priorityLabel: 'प्राधान्य',
    officialRemarksLabel: 'अधिकृत अधिकारी शेरा',
    officialRemarksPlaceholder: 'तपासणी निष्कर्ष, पथक रवानगी किंवा पूर्ण केलेल्या दुरुस्ती कामाचे वर्णन लिहा...',
    resolutionPhotoOptional: 'निवारण छायाचित्र (ऐच्छिक)',
    attachResolutionPhoto: 'निवारण फोटो जोडा',
    cancelBtn: 'रद्द करा',
    saveOfficialUpdateBtn: 'अधिकृत अद्यतन जतन करा',
    updatingBtn: 'अद्यतनित होत आहे...',

    categories: {
      'Roads & Potholes': 'रस्ते आणि खड्डे',
      'Garbage & Waste Management': 'कचरा आणि घनकचरा व्यवस्थापन',
      'Water Supply & Leakage': 'पाणीपुरवठा आणि गळती',
      'Drainage & Sewage': 'गटार आणि सांडपाणी',
      'Streetlights & Electricity': 'पथदिवे आणि वीज',
      'Traffic & Road Signals': 'वाहतूक आणि रस्ता सिग्नल',
      'Public Toilets': 'सार्वजनिक स्वच्छतागृहे',
      'Parks & Public Spaces': 'उद्याने आणि सार्वजनिक जागा',
      Pollution: 'प्रदूषण',
      'Stray Animals': 'भटकी जनावरे',
      'Damaged Public Property': 'नुकसान झालेली सार्वजनिक मालमत्ता',
      'Construction Issues': 'बांधकाम विषयक समस्या',
      Other: 'इतर',
    },
    priorities: {
      Low: 'कमी',
      Medium: 'मध्यम',
      High: 'उच्च',
      Critical: 'अत्यंत तातडीचे',
    },
    statuses: {
      Submitted: 'नोंदवलेली',
      'Under Review': 'तपासणीखाली',
      'Assigned to Department': 'विभागाकडे सोपवली',
      'Work in Progress': 'काम सुरू आहे',
      Resolved: 'सोडवलेली',
      Closed: 'बंद केलेली',
    },
    departments: {
      'Roads Department': 'रस्ते विभाग',
      'Sanitation Department': 'स्वच्छता विभाग',
      'Water Supply Department': 'पाणीपुरवठा विभाग',
      'Electricity Department': 'विद्युत विभाग',
      'Drainage Department': 'जलनिस्सारण विभाग',
      'Public Works Department': 'सार्वजनिक बांधकाम विभाग',
    },
  },

  kn: {
    brand: 'ನಗರ ಮಿತ್ರ',
    portalSubtitle: 'ಬೆಳಗಾವಿ ನಾಗರಿಕ ಪೋರ್ಟಲ್',
    municipalCorp: 'ಬೆಳಗಾವಿ ಮಹಾನಗರ ಪಾಲಿಕೆ',
    cityShort: 'ಬೆಳಗಾವಿ, ಕರ್ನಾಟಕ',
    tagline: 'ನಿಮ್ಮ ನಗರ. ನಿಮ್ಮ ಧ್ವನಿ. ನಿಮ್ಮ ಜವಾಬ್ದಾರಿ.',

    navDashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    navReport: 'ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ',
    navMap: 'ನಗರ ನಕ್ಷೆ ನೋಡಿ',
    navMyReports: 'ನನ್ನ ವರದಿಗಳು',
    navCommunity: 'ಸಮುದಾಯ ವರದಿಗಳು',
    navNotifications: 'ಸೂಚನೆಗಳು',
    navProfile: 'ಪ್ರೊಫೈಲ್ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    navAdmin: 'ಆಡಳಿತ ಕನ್ಸೋಲ್',
    reportIssueBtn: '+ ಸಮಸ್ಯೆ ವರದಿ',
    mobileHome: 'ಮುಖಪುಟ',
    mobileMap: 'ನಕ್ಷೆ',
    mobileReport: 'ವರದಿ',
    mobileTrack: 'ಟ್ರ್ಯಾಕ್',
    mobileProfile: 'ಪ್ರೊಫೈಲ್',

    pageDashboard: 'ನಾಗರಿಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    pageReport: 'ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ',
    pageMap: 'ಬೆಳಗಾವಿ ನಗರ ನಕ್ಷೆ',
    pageMyReports: 'ನನ್ನ ವರದಿಗಳು ಮತ್ತು ಟ್ರ್ಯಾಕಿಂಗ್',
    pageCommunity: 'ಸಮುದಾಯ ವರದಿಗಳು',
    pageNotifications: 'ಸೂಚನೆಗಳು',
    pageProfile: 'ಪ್ರೊಫೈಲ್ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    pageAdmin: 'ಪಾಲಿಕೆ ಆಡಳಿತ ಕನ್ಸೋಲ್',
    selectLanguage: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    switchDarkMode: 'ಡಾರ್ಕ್ ಮೋಡ್ ಆನ್ ಮಾಡಿ',
    switchLightMode: 'ಲೈಟ್ ಮೋಡ್ ಆನ್ ಮಾಡಿ',
    openNotificationsLabel: 'ಸೂಚನೆಗಳನ್ನು ತೆರೆಯಿರಿ',
    signIn: 'ಸೈನ್ ಇನ್',
    citizen: 'ನಾಗರಿಕ',

    portalBadge: 'ಬೆಳಗಾವಿ ಮಹಾನಗರ ಪಾಲಿಕೆ · ಸ್ಮಾರ್ಟ್ ನಾಗರಿಕ ಪೋರ್ಟಲ್',
    greeting: 'ಶುಭೋದಯ, ನಾಗರಿಕರೇ!',
    subGreeting: 'ಒಟ್ಟಾಗಿ ನಮ್ಮ ಬೆಳಗಾವಿ ನಗರವನ್ನು ಉತ್ತಮಗೊಳಿಸೋಣ.',
    kpiTotal: 'ಒಟ್ಟು ವರದಿಯಾದ ಸಮಸ್ಯೆಗಳು',
    kpiTotalSub: 'ಬೆಳಗಾವಿಯ 14+ ಪ್ರದೇಶಗಳಲ್ಲಿ',
    kpiResolved: 'ಪರಿಹರಿಸಲಾದ ಸಮಸ್ಯೆಗಳು',
    kpiResolvedSubPrefix: 'ಸರಾಸರಿ ಪರಿಹಾರ ಸಮಯ',
    kpiInProgress: 'ಪ್ರಗತಿಯಲ್ಲಿರುವ ಸಮಸ್ಯೆಗಳು',
    kpiInProgressSub: 'ಕ್ಷೇತ್ರ ತಂಡಗಳಿಗೆ ನಿಯೋಜಿಸಲಾಗಿದೆ',
    kpiAwaiting: 'ಕ್ರಮಕ್ಕೆ ಕಾಯುತ್ತಿರುವ ಸಮಸ್ಯೆಗಳು',
    kpiAwaitingSubSuffix: 'ತುರ್ತು ಆದ್ಯತೆಯ ದೂರುಗಳು ಬಾಕಿ ಇವೆ',
    quickActions: 'ತ್ವರಿತ ಕ್ರಮಗಳು',
    quickActionsSub: 'ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ಜಿಪಿಎಸ್ ಟ್ಯಾಗ್ ವರದಿ ಪ್ರಾರಂಭಿಸಿ',
    quickPothole: 'ರಸ್ತೆ ಗುಂಡಿ ವರದಿ',
    quickGarbage: 'ಕಸದ ಸಮಸ್ಯೆ ವರದಿ',
    quickWater: 'ನೀರಿನ ಸೋರಿಕೆ ವರದಿ',
    quickStreetlight: 'ಬೀದಿ ದೀಪ ಸಮಸ್ಯೆ ವರದಿ',
    cityImprovement: 'ನಗರ ಸುಧಾರಣೆ ಪ್ರಗತಿ',
    cityImprovementSub: 'ಬೆಳಗಾವಿಯಲ್ಲಿ ವರದಿಯಾದ ದೂರುಗಳಲ್ಲಿ ಪರಿಹರಿಸಿದ ಅಥವಾ ಮುಚ್ಚಿದ ಶೇಕಡಾವಾರು ಪ್ರಮಾಣ',
    resolvedLabel: 'ಪರಿಹರಿಸಿದವು',
    activeLabel: 'ಸಕ್ರಿಯ',
    queuedLabel: 'ಸಾಲಿನಲ್ಲಿವೆ',
    communityImpact: 'ಸಮುದಾಯದ ಪ್ರಭಾವ',
    communityImpactSub: 'ಬೆಳಗಾವಿ ಮಹಾನಗರ ಪಾಲಿಕೆ ವಾರ್ಡ್‌ಗಳಲ್ಲಿ ನಾಗರಿಕರ ಭಾಗವಹಿಸುವಿಕೆ',
    citizenConfirmations: 'ನಾಗರಿಕರ ದೃಢೀಕರಣಗಳು',
    exploreCommunityFeed: 'ಸಮುದಾಯ ಫೀಡ್ ನೋಡಿ',
    recentReports: 'ಇತ್ತೀಚಿನ ವರದಿಗಳು',
    viewAllReports: 'ಎಲ್ಲಾ ವರದಿಗಳನ್ನು ನೋಡಿ',
    nearbyIssues: 'ಬೆಳಗಾವಿಯ ಹತ್ತಿರದ ಸಮಸ್ಯೆಗಳು',
    useGps: 'GPS ಬಳಸಿ',
    kmAway: 'ಕಿ.ಮೀ ದೂರದಲ್ಲಿ',
    gpsUnavailable: 'ಬ್ರೌಸರ್ ಜಿಪಿಎಸ್ ಲಭ್ಯವಿಲ್ಲ. ಬೆಳಗಾವಿ ನಗರ ಕೇಂದ್ರದ ಹತ್ತಿರದ ಸಮಸ್ಯೆಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
    gpsSortedPrefix: 'ನಿಮ್ಮ GPS ಸ್ಥಳದಿಂದ ದೂರದ ಪ್ರಕಾರ ವಿಂಗಡಿಸಲಾಗಿದೆ',
    gpsDeclined: 'ಸ್ಥಳ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಬೆಳಗಾವಿ ನಗರ ಕೇಂದ್ರದ ಸಮೀಪದ ಸಮಸ್ಯೆಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.',

    demoBadge: 'ಡೆಮೊ ಮಾದರಿ',
    liveBadge: 'ಪರಿಶೀಲಿಸಿದ ಲೈವ್',
    demoTag: 'ಡೆಮೊ',
    confirmAction: 'ದೃಢೀಕರಿಸಿ',
    confirmedAction: 'ದೃಢೀಕರಿಸಲಾಗಿದೆ',
    shareAction: 'ಹಂಚಿಕೊಳ್ಳಿ',
    trackDetails: 'ವಿವರಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
    prioritySuffix: 'ಆದ್ಯತೆ',
    whatsappAlertPrefix: 'ನಗರ ಮಿತ್ರ ಬೆಳಗಾವಿ ಎಚ್ಚರಿಕೆ',

    wizardTitle: 'ನಾಗರಿಕ ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ',
    wizardSubtitle: 'ಬೆಳಗಾವಿ ಪಾಲಿಕೆ ದೂರು ನೋಂದಣಿ · ಕರಡು ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಲಾಗಿದೆ',
    resetDraft: 'ಕರಡು ಮರುಹೊಂದಿಸಿ',
    step1Short: 'ವರ್ಗ ಆಯ್ಕೆ',
    step2Short: 'ಸಮಸ್ಯೆಯ ವಿವರ',
    step3Short: 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್',
    step4Short: 'ಸ್ಥಳ ಟ್ಯಾಗ್ ಮಾಡಿ',
    step5Short: 'ಪರಿಶೀಲಿಸಿ ಸಲ್ಲಿಸಿ',
    step1Heading: 'ಹಂತ 1: ಸಮಸ್ಯೆಯ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    step1Sub: 'ಸಮಸ್ಯೆಯನ್ನು ಉತ್ತಮವಾಗಿ ವಿವರಿಸುವ ಮೂಲಸೌಕರ್ಯ ವರ್ಗವನ್ನು ಆರಿಸಿ',
    step2Heading: 'ಹಂತ 2: ಸಮಸ್ಯೆಯ ವಿವರಗಳು',
    step2Sub: 'ಬೆಳಗಾವಿ ಪಾಲಿಕೆ ಎಂಜಿನಿಯರ್‌ಗಳಿಗಾಗಿ ಸಮಸ್ಯೆಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ವಿವರಿಸಿ',
    aiAssistBtn: 'AI ಸಹಾಯ ಮತ್ತು ಸಲಹೆ',
    aiAnalyzing: 'ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
    aiSuggestedPrefix: 'ಸೂಚಿಸಿದ ವರ್ಗ:',
    aiEmptyPromptError: 'AI ಸಹಾಯ ಪಡೆಯಲು ಮೊದಲು ಚಿಕ್ಕ ಶೀರ್ಷಿಕೆ ಅಥವಾ ವಿವರವನ್ನು ನಮೂದಿಸಿ.',
    aiProcessError: 'AI ಸಹಾಯಕ ಈ ವಿನಂತಿಯನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    aiReachError: 'ಪ್ರಸ್ತುತ AI ಸಹಾಯಕ ಲಭ್ಯವಿಲ್ಲ. ನೀವು ಕೈಯಾರೆ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಬಹುದು.',
    problemTitleLabel: 'ಸಮಸ್ಯೆಯ ಶೀರ್ಷಿಕೆ *',
    problemTitlePlaceholder: 'ಉದಾ: ತಿಲಕವಾಡಿ 1ನೇ ಗೇಟ್ ಬಳಿ ನೀರು ತುಂಬಿದ ದೊಡ್ಡ ರಸ್ತೆ ಗುಂಡಿ',
    descriptionLabel: 'ವಿವರವಾದ ವಿವರಣೆ *',
    descriptionPlaceholder: 'ನಿಖರವಾದ ಸ್ಥಳ, ಸುರಕ್ಷತಾ ಅಪಾಯ, ಸಮಸ್ಯೆಯ ಅವಧಿ ಮತ್ತು ನಾಗರಿಕರ ಮೇಲಿನ ಪರಿಣಾಮವನ್ನು ವಿವರಿಸಿ...',
    categoryLabel: 'ವರ್ಗ *',
    selectCategoryPlaceholder: 'ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ...',
    priorityLevelLabel: 'ಆದ್ಯತೆಯ ಮಟ್ಟ *',
    duplicateWarningTitle: 'ಹತ್ತಿರದಲ್ಲಿ ಈಗಾಗಲೇ ವರದಿಯಾಗಿರುವ ಸಾಧ್ಯತೆ ಇದೆ — ಸಲ್ಲಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ',
    confirmExisting: 'ಅಸ್ತಿತ್ವದಲ್ಲಿರುವುದನ್ನು ದೃಢೀಕರಿಸಿ',
    viewAction: 'ನೋಡಿ',
    step3Heading: 'ಹಂತ 3: ಫೋಟೋಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    step3Sub: 'ನಿಮ್ಮ ಗ್ಯಾಲರಿ ಅಥವಾ ಕ್ಯಾಮೆರಾದಿಂದ ಗರಿಷ್ಠ 4 ಸ್ಪಷ್ಟ ಫೋಟೋಗಳನ್ನು ಲಗತ್ತಿಸಿ',
    uploadPhotosBtn: 'ಫೋಟೋಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    cameraPhotoBtn: 'ಕ್ಯಾಮೆರಾದಿಂದ ಫೋಟೋ ತೆಗೆಯಿರಿ',
    noPhotosYet: 'ಇನ್ನೂ ಯಾವುದೇ ಫೋಟೋಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿಲ್ಲ. ಫೋಟೋಗಳು ವಾರ್ಡ್ ಎಂಜಿನಿಯರ್‌ಗಳಿಗೆ ಸಮಸ್ಯೆಯನ್ನು ವೇಗವಾಗಿ ಪರಿಹರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ (ಐಚ್ಛಿಕ).',
    maxPhotosError: 'ಪ್ರತಿ ದೂರಿಗೆ ಗರಿಷ್ಠ 4 ಫೋಟೋಗಳನ್ನು ಮಾತ್ರ ಲಗತ್ತಿಸಬಹುದು.',
    step4Heading: 'ಹಂತ 4: ಬೆಳಗಾವಿಯಲ್ಲಿ ಸ್ಥಳವನ್ನು ಜಿಯೋ-ಟ್ಯಾಗ್ ಮಾಡಿ',
    step4Sub: 'ನಿಮ್ಮ ಲೈವ್ GPS ಬಳಸಿ, ಬೆಳಗಾವಿ ಸ್ಥಳವನ್ನು ಹುಡುಕಿ ಅಥವಾ ನಕ್ಷೆಯಲ್ಲಿ ಪಿನ್ ಇರಿಸಿ',
    useCurrentLocation: 'ನನ್ನ ಪ್ರಸ್ತುತ ಸ್ಥಳ ಬಳಸಿ',
    quickBelagaviAreas: 'ಪ್ರಮುಖ ಬೆಳಗಾವಿ ಪ್ರದೇಶಗಳು:',
    pinPlacedPrefix: 'ಪಿನ್ ಇರಿಸಲಾಗಿದೆ:',
    pinPlacedSuffix: 'ನಿಖರ ಸ್ಥಳಕ್ಕಾಗಿ ನಕ್ಷೆಯ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ.',
    streetAddressLabel: 'ರಸ್ತೆ ವಿಳಾಸ / ಗುರುತು *',
    streetAddressPlaceholder: 'ಬೆಳಗಾವಿಯಲ್ಲಿ ರಸ್ತೆ, ಕ್ರಾಸ್ ರೋಡ್ ಅಥವಾ ಪ್ರಮುಖ ಗುರುತು',
    pinAndWardLabel: 'ಪಿನ್ ಕೋಡ್ ಮತ್ತು ವಾರ್ಡ್',
    latitudeLabel: 'ಅಕ್ಷಾಂಶ',
    longitudeLabel: 'ರೇಖಾಂಶ',
    localityLabel: 'ಪ್ರದೇಶ',
    notSet: 'ಹೊಂದಿಸಲಾಗಿಲ್ಲ',
    gpsRequesting: 'ಸಾಧನದ GPS ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...',
    gpsCapturedPrefix: 'ನೈಜ GPS ಸ್ಥಳವನ್ನು ಸೆರೆಹಿಡಿಯಲಾಗಿದೆ',
    gpsPermissionDenied: 'GPS ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಬೆಳಗಾವಿ ಬೀದಿಯನ್ನು ಹುಡುಕಿ ಅಥವಾ ನಕ್ಷೆಯಲ್ಲಿ ಪಿನ್ ಇರಿಸಿ.',
    gpsSignalError: 'GPS ಸಿಗ್ನಲ್ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಕ್ಷೆಯಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ.',
    gpsUnsupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ GPS ಜಿಯೋಲೋಕೇಶನ್ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ನಕ್ಷೆಯಲ್ಲಿ ಸ್ಥಳವನ್ನು ಆರಿಸಿ.',
    step5Heading: 'ಹಂತ 5: ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಸಲ್ಲಿಸಿ',
    step5Sub: 'ಬೆಳಗಾವಿ ಮಹಾನಗರ ಪಾಲಿಕೆಗೆ ಸಲ್ಲಿಸುವ ಮೊದಲು ನಿಮ್ಮ ದೂರಿನ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
    guestNotice: 'ನೀವು ಸೈನ್ ಇನ್ ಮಾಡದೆ ಬ್ರೌಸ್ ಮಾಡುತ್ತಿದ್ದೀರಿ. ನಿಮ್ಮ ದೂರು ಸ್ಥಳೀಯ ಡೆಮೊ ವರದಿಯಾಗಿ ಉಳಿಸಲಾಗುತ್ತದೆ. ನೇರವಾಗಿ Firestore ನಲ್ಲಿ ಉಳಿಸಲು ಪ್ರೊಫೈಲ್ ಪುಟದಲ್ಲಿ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
    categoryAndPriority: 'ವರ್ಗ ಮತ್ತು ಆದ್ಯತೆ',
    belagaviLocation: 'ಬೆಳಗಾವಿ ಸ್ಥಳ',
    photographsLabel: 'ಛಾಯಾಚಿತ್ರಗಳು',
    noPhotosAttached: 'ಯಾವುದೇ ಫೋಟೋ ಲಗತ್ತಿಸಲಾಗಿಲ್ಲ',
    previousBtn: 'ಹಿಂದೆ',
    continueBtn: 'ಮುಂದುವರಿಸಿ',
    submitReport: 'ವರದಿ ಸಲ್ಲಿಸಿ',
    submittingBtn: 'ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...',
    errSelectCategory: 'ಮುಂದುವರಿಯಲು ದಯವಿಟ್ಟು ಸಮಸ್ಯೆಯ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    errShortTitle: 'ದಯವಿಟ್ಟು ಸಮಸ್ಯೆಯ ಶೀರ್ಷಿಕೆಯನ್ನು ನಮೂದಿಸಿ (ಕನಿಷ್ಠ 4 ಅಕ್ಷರಗಳು).',
    errShortDesc: 'ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟ ವಿವರಣೆಯನ್ನು ನೀಡಿ (ಕನಿಷ್ಠ 10 ಅಕ್ಷರಗಳು).',
    errMissingCoords: 'ಸ್ಥಳದ ನಿರ್ದೇಶಾಂಕಗಳು ಅಗತ್ಯವಿದೆ. "ನನ್ನ ಪ್ರಸ್ತುತ ಸ್ಥಳ ಬಳಸಿ" ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ನಕ್ಷೆಯಲ್ಲಿ ಪಿನ್ ಇರಿಸಿ.',
    errShortAddress: 'ದಯವಿಟ್ಟು ರಸ್ತೆ ವಿಳಾಸ ಅಥವಾ ಹತ್ತಿರದ ಗುರುತನ್ನು ನಮೂದಿಸಿ.',
    errMissingCatOrCoords: 'ವರ್ಗ ಅಥವಾ GPS ನಿರ್ದೇಶಾಂಕಗಳು ಕಾಣೆಯಾಗಿವೆ.',
    errSubmitFailed: 'ವರದಿ ಸಲ್ಲಿಸಲು ವಿಫಲವಾಗಿದೆ.',
    successTitle: 'ದೂರು ಯಶಸ್ವಿಯಾಗಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ',
    successPrefix: 'ನಿಮ್ಮ ನಾಗರಿಕ ಸಮಸ್ಯೆ',
    successDemoSuffix: 'ಸ್ಥಳೀಯ ಡೆಮೊ ಮೋಡ್‌ನಲ್ಲಿ ದಾಖಲಾಗಿದೆ (ಲೈವ್ Firestore ಸಿಂಕ್‌ಗಾಗಿ ಪರಿಶೀಲಿಸಿದ Google ಖಾತೆಯೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ).',
    successLiveSuffix: 'ಬೆಳಗಾವಿ ಪಾಲಿಕೆಯ ಲೈವ್ ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ದಾಖಲಾಗಿದೆ.',
    uniqueTrackingId: 'ವಿಶಿಷ್ಟ ದೂರು ಟ್ರ್ಯಾಕಿಂಗ್ ಐಡಿ',
    viewComplaintDetails: 'ದೂರಿನ ವಿವರಗಳನ್ನು ನೋಡಿ',
    submitAnotherReport: 'ಮತ್ತೊಂದು ವರದಿ ಸಲ್ಲಿಸಿ',

    exploreMapTitle: 'ಬೆಳಗಾವಿ ನಗರ ನಕ್ಷೆ ನೋಡಿ',
    exploreMapSubPrefix: 'ಬೆಳಗಾವಿ ವಾರ್ಡ್‌ಗಳಲ್ಲಿ ಒಟ್ಟು',
    exploreMapSubSuffix: 'ವರದಿಯಾದ ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ',
    showMyLocation: 'ನನ್ನ ಸ್ಥಳ ತೋರಿಸಿ',
    liveGpsActive: 'ಲೈವ್ GPS ಸಕ್ರಿಯವಾಗಿದೆ',
    mapFiltersLabel: 'ನಕ್ಷೆ ಫಿಲ್ಟರ್‌ಗಳು',
    allLocalities: 'ಎಲ್ಲಾ ಪ್ರದೇಶಗಳು',
    allCategories: 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
    allStatuses: 'ಎಲ್ಲಾ ಸ್ಥಿತಿಗಳು',
    allPriorities: 'ಎಲ್ಲಾ ಆದ್ಯತೆಗಳು',
    mapLegendTitle: 'ನಕ್ಷೆ ಸೂಚಿ',
    mapLegendSub: 'ಪಿನ್ ಬಣ್ಣಗಳು ಸಮಸ್ಯೆಯ ವರ್ಗವನ್ನು ಸೂಚಿಸುತ್ತವೆ',
    visibleReportsTitle: 'ಗೋಚರಿಸುವ ವರದಿಗಳು',
    noMapFilterMatches: 'ಆಯ್ಕೆಮಾಡಿದ ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಯಾವುದೇ ವರದಿಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
    searchLocationPlaceholder: 'ಬೆಳಗಾವಿ ಪ್ರದೇಶ, ರಸ್ತೆ ಅಥವಾ ಪಿನ್ ಕೋಡ್ ಹುಡುಕಿ (ಉದಾ. Tilakwadi, 590006)',
    searchingLocations: 'ಬೆಳಗಾವಿ ಸ್ಥಳಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...',
    centerBelagaviBtn: 'ಬೆಳಗಾವಿ',
    fallbackGridNotice: 'ಸಂವಾದಾತ್ಮಕ Google ನಕ್ಷೆ ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ. ಬೆಳಗಾವಿ ವಾರ್ಡ್ ನಿರ್ದೇಶಾಂಕ ಆಯ್ಕೆದಾರವನ್ನು ಬಳಸಲಾಗುತ್ತಿದೆ.',
    viewFullDetails: 'ಸಂಪೂರ್ಣ ವಿವರಗಳನ್ನು ನೋಡಿ',
    closeBtn: 'ಮುಚ್ಚಿ',

    myReportsTitle: 'ನನ್ನ ವರದಿಗಳು ಮತ್ತು ದೂರು ಟ್ರ್ಯಾಕಿಂಗ್',
    myReportsSub: 'ಸ್ಥಿತಿ ನವೀಕರಣಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ದೂರು ಐಡಿ (ಉದಾ. NM-BLG-2026-1041) ಮೂಲಕ ಹುಡುಕಿ',
    searchIdPlaceholder: 'ದೂರು ಐಡಿ ಅಥವಾ ಪ್ರದೇಶ ಹುಡುಕಿ...',
    allTrackable: 'ಎಲ್ಲಾ ವರದಿಗಳು',
    submittedByMe: 'ನಾನು ಸಲ್ಲಿಸಿದವು',
    noMatchingComplaints: 'ಹೊಂದಾಣಿಕೆಯ ದೂರುಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
    selectComplaintPrompt: 'ಸಂಪೂರ್ಣ ಟೈಮ್‌ಲೈನ್ ವೀಕ್ಷಿಸಲು ಪಟ್ಟಿಯಿಂದ ದೂರನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    categoryAndDept: 'ವರ್ಗ ಮತ್ತು ಇಲಾಖೆ',
    pendingAssignment: 'ನಿಯೋಜನೆ ಬಾಕಿ ಇದೆ',
    locationLabel: 'ಸ್ಥಳ',
    submittedEvidence: 'ಸಲ್ಲಿಸಿದ ಸಾಕ್ಷ್ಯ ಫೋಟೋಗಳು',
    officialResolutionPhotos: 'ಅಧಿಕೃತ ಪರಿಹಾರ ಛಾಯಾಚಿತ್ರಗಳು',
    officialResolutionProgress: 'ಅಧಿಕೃತ ಪರಿಹಾರ ಪ್ರಗತಿ',
    complaintLoggedPrefix: 'ದೂರು ದಾಖಲಾದ ಸ್ಥಳ:',

    communityTitle: 'ಸಮುದಾಯ ವರದಿಗಳ ಫೀಡ್',
    communitySub: 'ಅಧಿಕಾರಿಗಳು ದುರಸ್ತಿಗೆ ಆದ್ಯತೆ ನೀಡಲು ಸಹಾಯ ಮಾಡಲು ನಿಮ್ಮ ಬೆಳಗಾವಿ ಪ್ರದೇಶದ ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಸಮಸ್ಯೆಗಳನ್ನು ದೃಢೀಕರಿಸಿ',
    communitySearchPlaceholder: 'ಪದ, ರಸ್ತೆ ಅಥವಾ ಐಡಿ ಮೂಲಕ ಹುಡುಕಿ...',
    allBelagaviLocalities: 'ಎಲ್ಲಾ ಬೆಳಗಾವಿ ಪ್ರದೇಶಗಳು',
    noCommunityMatches: 'ಈ ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಯಾವುದೇ ನಾಗರಿಕ ವರದಿಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',

    notificationsTitle: 'ಸೂಚನೆಗಳು',
    notificationsSubPrefix: 'ನಿಮ್ಮ ಬೆಳಗಾವಿ ನಾಗರಿಕ ದೂರುಗಳ ನೈಜ-ಸಮಯದ ಸ್ಥಿತಿ ಎಚ್ಚರಿಕೆಗಳು',
    unreadLabel: 'ಓದದಿರುವವು',
    allFilter: 'ಎಲ್ಲಾ',
    markAllRead: 'ಎಲ್ಲವನ್ನೂ ಓದಿದಂತೆ ಗುರುತಿಸಿ',
    noNotifications: 'ಈ ವೀಕ್ಷಣೆಯಲ್ಲಿ ಯಾವುದೇ ಸೂಚನೆಗಳಿಲ್ಲ.',
    openReportBtn: 'ವರದಿ ತೆರೆಯಿರಿ',
    markReadBtn: 'ಓದಲಾಗಿದೆ',

    profileTitle: 'ಪ್ರೊಫೈಲ್ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    profileSub: 'ನಿಮ್ಮ ನಗರ ಮಿತ್ರ ನಾಗರಿಕ ಗುರುತು, ಬೆಳಗಾವಿ ವಾರ್ಡ್ ವಿವರಗಳು ಮತ್ತು ಎಚ್ಚರಿಕೆ ಆದ್ಯತೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ',
    languagePrefLabel: 'ಇಂಟರ್ಫೇಸ್ ಭಾಷೆ',
    signInHeading: 'ನಗರ ಮಿತ್ರಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ',
    signInDesc: 'Cloud Firestore ಗೆ ಪರಿಶೀಲಿಸಿದ ದೂರುಗಳನ್ನು ಸಲ್ಲಿಸಲು, ಲೈವ್ ಸ್ಥಿತಿ ಸೂಚನೆಗಳನ್ನು ಪಡೆಯಲು ಮತ್ತು ನಿಮ್ಮ ಬೆಳಗಾವಿ ವಾರ್ಡ್ ಪ್ರೊಫೈಲ್ ಉಳಿಸಲು Google ಅಥವಾ ಇಮೇಲ್ ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
    continueWithGoogle: 'Google ನೊಂದಿಗೆ ಮುಂದುವರಿಸಿ',
    emailSignIn: 'ಇಮೇಲ್ ಸೈನ್ ಇನ್',
    createCitizenAccount: 'ಹೊಸ ನಾಗರಿಕ ಖಾತೆ ರಚಿಸಿ',
    newAccountLink: 'ಹೊಸ ಖಾತೆಯೇ?',
    haveAccountLink: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?',
    fullNameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
    emailAddressLabel: 'ಇಮೇಲ್ ವಿಳಾಸ',
    passwordLabel: 'ಪಾಸ್‌ವರ್ಡ್',
    signInWithEmailBtn: 'ಇಮೇಲ್ ಮೂಲಕ ಸೈನ್ ಇನ್ ಮಾಡಿ',
    registerAccountBtn: 'ಖಾತೆ ನೋಂದಾಯಿಸಿ',
    roleAdmin: 'ಆಡಳಿತಾಧಿಕಾರಿ',
    roleCitizen: 'ಪರಿಶೀಲಿಸಿದ ನಾಗರಿಕ',
    totalReportsLabel: 'ಒಟ್ಟು ವರದಿಗಳು',
    signOutBtn: 'ಸೈನ್ ಔಟ್',
    indianMobileLabel: 'ಭಾರತೀಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    belagaviWardLabel: 'ಬೆಳಗಾವಿ ವಾರ್ಡ್ / ಪ್ರದೇಶ',
    pinCodeLabel: 'ಪಿನ್ ಕೋಡ್',
    notificationPrefsLabel: 'ಸೂಚನೆ ಆದ್ಯತೆಗಳು',
    notifyInApp: 'ಅಪ್ಲಿಕೇಶನ್‌ನಲ್ಲಿ ನೈಜ-ಸಮಯದ ನವೀಕರಣಗಳು',
    notifyEmailDigest: 'ಇಮೇಲ್ ಪರಿಹಾರ ಸಾರಾಂಶಗಳು',
    notifySmsCritical: 'ತುರ್ತು ಸಮಸ್ಯೆಗಳಿಗೆ SMS ಎಚ್ಚರಿಕೆಗಳು',
    saveProfileBtn: 'ಪ್ರೊಫೈಲ್ ಮತ್ತು ಆದ್ಯತೆಗಳನ್ನು ಉಳಿಸಿ',
    profileSavedMsg: 'ಪ್ರೊಫೈಲ್ ಮತ್ತು ಸೂಚನೆ ಆದ್ಯತೆಗಳನ್ನು Firestore ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.',
    profileSaveError: 'ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    officerConsoleTitle: 'ಪಾಲಿಕೆ ಪ್ರಾಧಿಕಾರ ಮತ್ತು ವಾರ್ಡ್ ಅಧಿಕಾರಿ ಕನ್ಸೋಲ್',
    officerConsoleDesc: 'ಪಾತ್ರ-ಆಧಾರಿತ ಪ್ರವೇಶ ನಿಯಂತ್ರಣವು ಲೈವ್ Firestore ಆಡಳಿತ ಬದಲಾವಣೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿದ ಅಧಿಕಾರಿಗಳಿಗೆ ಮಾತ್ರ ಸೀಮಿತಗೊಳಿಸುತ್ತದೆ. ಡೆಮೊ ದಾಖಲೆಗಳಲ್ಲಿ ಅಧಿಕಾರಿ ಕನ್ಸೋಲ್ ಅನ್ನು ಪೂರ್ವವೀಕ್ಷಿಸಬಹುದು.',
    openAdminConsoleBtn: 'ಆಡಳಿತ ಕನ್ಸೋಲ್ ತೆರೆಯಿರಿ',
    previewOfficerConsoleBtn: 'ಅಧಿಕಾರಿ ಕನ್ಸೋಲ್ ಪೂರ್ವವೀಕ್ಷಣೆ (ಡೆಮೊ)',
    authEmailDisabledSignIn: 'Firebase ಕನ್ಸೋಲ್‌ನಲ್ಲಿ ಇಮೇಲ್/ಪಾಸ್‌ವರ್ಡ್ ಸೈನ್-ಇನ್ ಇನ್ನೂ ಸಕ್ರಿಯವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು Google ಸೈನ್-ಇನ್ ಬಳಸಿ.',
    authEmailDisabledSignUp: 'ಇಮೇಲ್/ಪಾಸ್‌ವರ್ಡ್ ನೋಂದಣಿಗಾಗಿ Firebase ಕನ್ಸೋಲ್‌ನಲ್ಲಿ ಅದನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಬೇಕು. ನೀವು Google ಸೈನ್-ಇನ್ ಮೂಲಕ ತಕ್ಷಣ ಪ್ರವೇಶಿಸಬಹುದು.',
    pwaInstallBtn: 'ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
    pwaInstallIosBtn: 'iOS ನಲ್ಲಿ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
    pwaInstalledStatus: 'ಸ್ಟ್ಯಾಂಡ್‌ಅಲೋನ್ ಆ್ಯಪ್ ಆಗಿ ಇನ್‌ಸ್ಟಾಲ್ ಆಗಿದೆ',
    pwaGuideTitle: 'ನಗರ ಮಿತ್ರ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
    pwaGuideIosBody: 'ಈ ಪುಟವನ್ನು Safari ಯಲ್ಲಿ ತೆರೆಯಿರಿ, ಟೂಲ್‌ಬಾರ್‌ನಲ್ಲಿ Share ಬಟನ್ ಒತ್ತಿ ಮತ್ತು ನಗರ ಮಿತ್ರವನ್ನು ಆ್ಯಪ್‌ನಂತೆ ಬಳಸಲು "Add to Home Screen" ಆಯ್ಕೆಮಾಡಿ.',
    pwaGuideDesktopBody: 'Chrome ಅಥವಾ Edge ನಲ್ಲಿ ತೆರೆಯಿರಿ ಮತ್ತು ವಿಳಾಸ ಪಟ್ಟಿಯಲ್ಲಿನ Install ಐಕಾನ್ ಕ್ಲಿಕ್ ಮಾಡಿ ಡೆಸ್ಕ್‌ಟಾಪ್ ಅಥವಾ Android ನಲ್ಲಿ ತಕ್ಷಣ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ.',
    offlineBannerText: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ — ಕ್ಯಾಶ್ ಮಾಡಿದ ಬೆಳಗಾವಿ ನಾಗರಿಕ ಡೇಟಾ ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
    nativeAppsTitle: 'ಡೆಸ್ಕ್‌ಟಾಪ್ (.exe) ಮತ್ತು ಮೊಬೈಲ್ (.apk) ಆ್ಯಪ್‌ಗಳು',
    nativeAppsDesc: 'ಬ್ರೌಸರ್‌ನಿಂದ ತಕ್ಷಣ ಸ್ಟ್ಯಾಂಡ್‌ಅಲೋನ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ, ಅಥವಾ ಒಳಗೊಂಡಿರುವ Electron ಮತ್ತು Capacitor ಕಾನ್ಫಿಗರೇಶನ್ ಹಾಗೂ GitHub Actions ಮೂಲಕ Windows .exe ಮತ್ತು Android .apk ನಿರ್ಮಿಸಿ.',
    nativeExeLabel: 'Windows ಡೆಸ್ಕ್‌ಟಾಪ್ (.exe)',
    nativeApkLabel: 'Android ಮೊಬೈಲ್ (.apk)',
    nativeBuildNote: 'ಬೈನರಿಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು BUILD_DESKTOP_AND_MOBILE.md ನೋಡಿ ಅಥವಾ GitHub Actions ವರ್ಕ್‌ಫ್ಲೋ ಚಾಲನೆ ಮಾಡಿ.',
    copyCmdBtn: 'ಕಾಪಿ',
    copiedCmdBtn: 'ಕಾಪಿ ಆಯಿತು',
    resetFiltersBtn: 'ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ',
    heroCaptionWards: 'ಬೆಳಗಾವಿ, ಕರ್ನಾಟಕ · 14+ ಪಾಲಿಕೆ ವಾರ್ಡ್‌ಗಳು',

    adminAccessRequiredTitle: 'ಅಧಿಕೃತ ಪಾಲಿಕೆ ಪ್ರವೇಶ ಅಗತ್ಯವಿದೆ',
    adminAccessRequiredDesc: 'ಸಾಮಾನ್ಯ ನಾಗರಿಕ ಖಾತೆಗಳು ಪಾಲಿಕೆ ಆಡಳಿತಾತ್ಮಕ ಕಾರ್ಯಗಳಿಗೆ ಪ್ರವೇಶವನ್ನು ಹೊಂದಿರುವುದಿಲ್ಲ. ಪ್ರೊಫೈಲ್ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅಧಿಕೃತ ಅಧಿಕಾರಿ ಖಾತೆಯಿಂದ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
    goToProfileBtn: 'ಪ್ರೊಫೈಲ್ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳಿಗೆ ಹೋಗಿ',
    adminOpsSubtitle: 'ಬೆಳಗಾವಿ ಮಹಾನಗರ ಪಾಲಿಕೆ · ವಾರ್ಡ್ ಅಧಿಕಾರಿ ಕಾರ್ಯಾಚರಣೆ',
    demoPreviewTag: '(ಡೆಮೊ ಪೂರ್ವವೀಕ್ಷಣೆ)',
    adminDashboardTitle: 'ಪಾಲಿಕೆ ಆಡಳಿತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    exitOfficerPreview: 'ಅಧಿಕಾರಿ ಪೂರ್ವವೀಕ್ಷಣೆ ನಿರ್ಗಮಿಸಿ',
    exportCsvBtn: 'CSV ರಫ್ತು ಮಾಡಿ',
    adminTotalComplaints: 'ಒಟ್ಟು ದೂರುಗಳು',
    adminPendingAction: 'ಬಾಕಿ ಇರುವ ಕ್ರಮ',
    adminCriticalOpen: 'ತೆರೆದಿರುವ ತುರ್ತು ದೂರುಗಳು',
    adminAvgResolution: 'ಸರಾಸರಿ ಪರಿಹಾರ ಸಮಯ',
    hrsUnit: 'ಗಂಟೆಗಳು',
    topCategoriesChart: 'ಪ್ರಮುಖ ವರ್ಗಗಳು (ಬಾರ್ ಚಾರ್ಟ್)',
    statusDistributionChart: 'ಸ್ಥಿತಿ ವಿತರಣೆ (ಪೈ ಚಾರ್ಟ್)',
    intakeTrendChart: '7-ದಿನದ ದೂರು ಪ್ರವೃತ್ತಿ (ಲೈನ್ ಚಾರ್ಟ್)',
    hotspotsTitle: 'ಬೆಳಗಾವಿ ಪ್ರದೇಶ ಮತ್ತು ವಾರ್ಡ್ ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳು',
    hotspotsSub: 'ಪರಿಹರಿಸದ ನಾಗರಿಕ ದೂರುಗಳ ಪ್ರಕಾರ ಶ್ರೇಣೀಕರಿಸಿದ ಪ್ರದೇಶಗಳು',
    colLocality: 'ಪ್ರದೇಶ',
    colWard: 'ವಾರ್ಡ್',
    colTotal: 'ಒಟ್ಟು',
    colUnresolved: 'ಪರಿಹರಿಸದ',
    colCritical: 'ತುರ್ತು',
    colResolved: 'ಪರಿಹರಿಸಿದ',
    queueTitle: 'ದೂರು ನಿರ್ವಹಣೆ ಸರತಿ',
    adminSearchPlaceholder: 'ಐಡಿ ಅಥವಾ ಪದ ಹುಡುಕಿ...',
    colTrackingId: 'ಟ್ರ್ಯಾಕಿಂಗ್ ಐಡಿ',
    colIssue: 'ಸಮಸ್ಯೆ',
    colLocalityWard: 'ಪ್ರದೇಶ / ವಾರ್ಡ್',
    colPriority: 'ಆದ್ಯತೆ',
    colDepartment: 'ಇಲಾಖೆ',
    colStatus: 'ಸ್ಥಿತಿ',
    colAction: 'ಕ್ರಮ',
    unassigned: 'ನಿಯೋಜಿಸಿಲ್ಲ',
    manageBtn: 'ನಿರ್ವಹಿಸಿ',
    departmentsTitle: 'ಬೆಳಗಾವಿ ಪಾಲಿಕೆ ಇಲಾಖೆಗಳು',
    leadPrefix: 'ಮುಖ್ಯಸ್ಥರು:',
    slaPrefix: 'SLA',
    newDeptPlaceholder: 'ಹೊಸ ಇಲಾಖೆಯ ಹೆಸರು',
    headOfficerPlaceholder: 'ಮುಖ್ಯ ಅಧಿಕಾರಿ',
    deptDescPlaceholder: 'ಜವಾಬ್ದಾರಿ ಸಾರಾಂಶ',
    addDeptBtn: 'ಇಲಾಖೆ ಸೇರಿಸಿ',
    needSummaryPrompt: 'ತ್ವರಿತ ಕಾರ್ಯನಿರ್ವಾಹಕ ಸಾರಾಂಶ ಬೇಕೇ?',
    aiOfficerBriefBtn: 'AI ಅಧಿಕಾರಿ ಸಾರಾಂಶ',
    recommendedDeptLabel: 'ಶಿಫಾರಸು ಮಾಡಿದ ಇಲಾಖೆ:',
    statusLabel: 'ಸ್ಥಿತಿ',
    assignedDeptLabel: 'ನಿಯೋಜಿತ ಇಲಾಖೆ',
    priorityLabel: 'ಆದ್ಯತೆ',
    officialRemarksLabel: 'ಅಧಿಕೃತ ಅಧಿಕಾರಿ ಷರಾ',
    officialRemarksPlaceholder: 'ತಪಾಸಣೆ ವಿವರಗಳು, ತಂಡ ಕಳುಹಿಸುವಿಕೆ ಅಥವಾ ಪೂರ್ಣಗೊಂಡ ದುರಸ್ತಿ ಕಾರ್ಯವನ್ನು ವಿವರಿಸಿ...',
    resolutionPhotoOptional: 'ಪರಿಹಾರ ಛಾಯಾಚಿತ್ರ (ಐಚ್ಛಿಕ)',
    attachResolutionPhoto: 'ಪರಿಹಾರ ಫೋಟೋ ಲಗತ್ತಿಸಿ',
    cancelBtn: 'ರದ್ದುಮಾಡಿ',
    saveOfficialUpdateBtn: 'ಅಧಿಕೃತ ನವೀಕರಣ ಉಳಿಸಿ',
    updatingBtn: 'ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ...',

    categories: {
      'Roads & Potholes': 'ರಸ್ತೆಗಳು ಮತ್ತು ಗುಂಡಿಗಳು',
      'Garbage & Waste Management': 'ಕಸ ಮತ್ತು ತ್ಯಾಜ್ಯ ನಿರ್ವಹಣೆ',
      'Water Supply & Leakage': 'ನೀರು ಸರಬರಾಜು ಮತ್ತು ಸೋರಿಕೆ',
      'Drainage & Sewage': 'ಒಳಚರಂಡಿ ಮತ್ತು ಕೊಳಚೆ',
      'Streetlights & Electricity': 'ಬೀದಿ ದೀಪಗಳು ಮತ್ತು ವಿದ್ಯುತ್',
      'Traffic & Road Signals': 'ಸಂಚಾರ ಮತ್ತು ರಸ್ತೆ ಸಿಗ್ನಲ್‌ಗಳು',
      'Public Toilets': 'ಸಾರ್ವಜನಿಕ ಶೌಚಾಲಯಗಳು',
      'Parks & Public Spaces': 'ಉದ್ಯಾನವನಗಳು ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳು',
      Pollution: 'ಮಾಲಿನ್ಯ',
      'Stray Animals': 'ಬೀದಿ ಪ್ರಾಣಿಗಳು',
      'Damaged Public Property': 'ಹಾನಿಗೊಳಗಾದ ಸಾರ್ವಜನಿಕ ಆಸ್ತಿ',
      'Construction Issues': 'ನಿರ್ಮಾಣ ಸಮಸ್ಯೆಗಳು',
      Other: 'ಇತರೆ',
    },
    priorities: {
      Low: 'ಕಡಿಮೆ',
      Medium: 'ಮಧ್ಯಮ',
      High: 'ಹೆಚ್ಚು',
      Critical: 'ಅತ್ಯಂತ ತುರ್ತು',
    },
    statuses: {
      Submitted: 'ಸಲ್ಲಿಸಲಾಗಿದೆ',
      'Under Review': 'ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ',
      'Assigned to Department': 'ಇಲಾಖೆಗೆ ನಿಯೋಜಿಸಲಾಗಿದೆ',
      'Work in Progress': 'ಕೆಲಸ ಪ್ರಗತಿಯಲ್ಲಿದೆ',
      Resolved: 'ಪರಿಹರಿಸಲಾಗಿದೆ',
      Closed: 'ಮುಚ್ಚಲಾಗಿದೆ',
    },
    departments: {
      'Roads Department': 'ರಸ್ತೆ ಇಲಾಖೆ',
      'Sanitation Department': 'ನೈರ್ಮಲ್ಯ ಇಲಾಖೆ',
      'Water Supply Department': 'ನೀರು ಸರಬರಾಜು ಇಲಾಖೆ',
      'Electricity Department': 'ವಿದ್ಯುತ್ ಇಲಾಖೆ',
      'Drainage Department': 'ಒಳಚರಂಡಿ ಇಲಾಖೆ',
      'Public Works Department': 'ಲೋಕೋಪಯೋಗಿ ಇಲಾಖೆ',
    },
  },
};

export function translateCategory(lang: Language, category: IssueCategory): string {
  return TRANSLATIONS[lang]?.categories[category] ?? category;
}

export function translatePriority(lang: Language, priority: IssuePriority): string {
  return TRANSLATIONS[lang]?.priorities[priority] ?? priority;
}

export function translateStatus(lang: Language, status: IssueStatus): string {
  return TRANSLATIONS[lang]?.statuses[status] ?? status;
}

export function translateDepartment(lang: Language, departmentName: string): string {
  return TRANSLATIONS[lang]?.departments[departmentName] ?? departmentName;
}
