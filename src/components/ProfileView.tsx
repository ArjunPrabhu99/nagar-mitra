import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Globe,
  LogOut,
  Mail,
  Monitor,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BELAGAVI_LOCALITIES } from '../constants/belagavi';
import { LANGUAGE_OPTIONS } from '../constants/translations';
import { Language } from '../types/civic';
import { PWAInstallButton } from './PWAInstallButton';

const EXE_CMD = 'npm install --no-save electron electron-builder && npm run desktop:build:exe';
const APK_CMD =
  'npm install --no-save @capacitor/core @capacitor/cli @capacitor/android && npx cap add android && npm run android:build:apk';

export function ProfileView() {
  const {
    firebaseUser,
    userProfile,
    isAdmin,
    demoOfficerMode,
    setDemoOfficerMode,
    setActiveTab,
    authError,
    clearAuthError,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    logout,
    updateUserProfile,
    reports,
    language,
    setLanguage,
    t,
  } = useApp();

  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [busy, setBusy] = useState(false);

  const [editName, setEditName] = useState(userProfile?.name || '');
  const [editPhone, setEditPhone] = useState(userProfile?.phone || '+91 ');
  const [editWard, setEditWard] = useState(userProfile?.ward || 'Ward 14');
  const [editPin, setEditPin] = useState(userProfile?.pinCode || '590006');
  const [notifyEmail, setNotifyEmail] = useState(userProfile?.notifyEmail ?? true);
  const [notifyPush, setNotifyPush] = useState(userProfile?.notifyPush ?? true);
  const [notifySms, setNotifySms] = useState(userProfile?.notifySms ?? false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [copiedTarget, setCopiedTarget] = useState<'exe' | 'apk' | null>(null);

  React.useEffect(() => {
    if (userProfile) {
      setEditName(userProfile.name);
      setEditPhone(userProfile.phone || '+91 ');
      setEditWard(userProfile.ward || 'Ward 14');
      setEditPin(userProfile.pinCode || '590006');
      setNotifyEmail(userProfile.notifyEmail);
      setNotifyPush(userProfile.notifyPush);
      setNotifySms(userProfile.notifySms);
    }
  }, [userProfile]);

  const userStats = useMemo(() => {
    const mine = firebaseUser
      ? reports.filter((r) => r.userId === firebaseUser.uid)
      : reports.filter((r) => !r.isDemo);
    const resolved = mine.filter((r) => r.status === 'Resolved' || r.status === 'Closed').length;
    return { total: mine.length, resolved };
  }, [firebaseUser, reports]);

  const handleCopyCommand = async (target: 'exe' | 'apk', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      window.setTimeout(() => setCopiedTarget((cur) => (cur === target ? null : cur)), 2000);
    } catch {
      // Clipboard API unavailable in restricted iframe
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAuthError();
    setBusy(true);
    try {
      if (authMode === 'signin') {
        await signInWithEmail(emailInput, passwordInput);
      } else {
        await signUpWithEmail(nameInput || t.citizen, emailInput, passwordInput);
      }
    } catch {
      // handled in AppContext authError
    } finally {
      setBusy(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveMessage(null);
    setBusy(true);
    try {
      await updateUserProfile({
        name: editName,
        phone: editPhone,
        ward: editWard,
        pinCode: editPin,
        notifyEmail,
        notifyPush,
        notifySms,
      });
      setSaveMessage(t.profileSavedMsg);
    } catch (err) {
      setSaveMessage(err instanceof Error ? err.message : t.profileSaveError);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#1A241E] dark:text-[#ECF2EE]">
          {t.profileTitle}
        </h1>
        <p className="mt-0.5 text-sm text-[#4C5951] dark:text-[#9AA9A0]">
          {t.profileSub}
        </p>
      </div>

      {/* Language Preference Card */}
      <div className="civic-surface rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#EAF3ED] dark:bg-[#17281E] text-[#146B45] dark:text-[#34D399] flex items-center justify-center shrink-0">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <label htmlFor="profile-language" className="block text-sm font-semibold text-[#1A241E] dark:text-[#ECF2EE]">
              {t.languagePrefLabel}
            </label>
            <p className="text-xs text-[#6B7870] dark:text-[#8E9E94]">
              English · हिन्दी · मराठी · ಕನ್ನಡ
            </p>
          </div>
        </div>
        <select
          id="profile-language"
          aria-label={t.selectLanguage}
          value={language}
          onChange={(e) => setLanguage(e.target.value as Language)}
          className="px-3.5 py-2 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-[#F8FAF8] dark:bg-[#0D1510] text-sm font-medium text-[#1A241E] dark:text-[#ECF2EE] cursor-pointer"
        >
          {LANGUAGE_OPTIONS.map((opt) => (
            <option key={opt.code} value={opt.code}>
              {opt.nativeLabel} ({opt.englishName})
            </option>
          ))}
        </select>
      </div>

      {/* Authentication / Account Card */}
      {!firebaseUser ? (
        <div className="civic-surface rounded-xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#1A241E] dark:text-[#ECF2EE]">
              {t.signInHeading}
            </h2>
            <p className="text-xs text-[#4C5951] dark:text-[#9AA9A0] leading-relaxed">
              {t.signInDesc}
            </p>

            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#146B45] hover:bg-[#105738] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              <span>{t.continueWithGoogle}</span>
            </button>

            {authError && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-800 dark:text-red-300"
              >
                {authError}
              </div>
            )}
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-3 border-t md:border-t-0 md:border-l border-[#E8EEEA] dark:border-[#1B2820] pt-4 md:pt-0 md:pl-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#1A241E] dark:text-[#ECF2EE]">
                {authMode === 'signin' ? t.emailSignIn : t.createCitizenAccount}
              </span>
              <button
                type="button"
                onClick={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')}
                className="text-xs font-medium text-[#146B45] dark:text-[#34D399] underline cursor-pointer"
              >
                {authMode === 'signin' ? t.newAccountLink : t.haveAccountLink}
              </button>
            </div>

            {authMode === 'signup' && (
              <div>
                <label htmlFor="auth-name" className="block text-xs font-medium mb-1">
                  {t.fullNameLabel}
                </label>
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-[#F8FAF8] dark:bg-[#0D1510] text-sm"
                />
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-medium mb-1">
                {t.emailAddressLabel}
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-[#F8FAF8] dark:bg-[#0D1510] text-sm"
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-xs font-medium mb-1">
                {t.passwordLabel}
              </label>
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-[#F8FAF8] dark:bg-[#0D1510] text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] text-sm font-semibold text-[#1A241E] dark:text-[#ECF2EE] hover:bg-[#F3F7F4] dark:hover:bg-[#18291F] transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>{authMode === 'signin' ? t.signInWithEmailBtn : t.registerAccountBtn}</span>
            </button>
          </form>
        </div>
      ) : (
        <form
          onSubmit={handleSaveProfile}
          className="civic-surface rounded-xl p-6 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E8EEEA] dark:border-[#1B2820]">
            <div className="flex items-center gap-4">
              <img
                src={userProfile?.photoUrl || '/src/assets/images/citizen_avatar_profile_1795007935682.jpg'}
                alt={userProfile?.name || t.citizen}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-full object-cover border border-[#DDE5DF] dark:border-[#1E2C23]"
              />
              <div>
                <h2 className="font-display text-lg font-bold text-[#1A241E] dark:text-[#ECF2EE]">
                  {userProfile?.name || firebaseUser.displayName || t.citizen}
                </h2>
                <p className="text-xs text-[#4C5951] dark:text-[#9AA9A0]">
                  {firebaseUser.email} · {userProfile?.role === 'admin' ? t.roleAdmin : t.roleCitizen}
                </p>
                <p className="mt-1 text-xs font-mono tabular-nums text-[#146B45] dark:text-[#34D399]">
                  {userStats.total} {t.totalReportsLabel} · {userStats.resolved} {t.resolvedLabel}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 self-start sm:self-auto cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t.signOutBtn}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-semibold mb-1">
                {t.fullNameLabel}
              </label>
              <input
                id="prof-name"
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-[#F8FAF8] dark:bg-[#0D1510] text-sm"
              />
            </div>

            <div>
              <label htmlFor="prof-phone" className="block text-xs font-semibold mb-1">
                {t.indianMobileLabel}
              </label>
              <input
                id="prof-phone"
                type="tel"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                placeholder="+91 98450 12345"
                className="w-full px-3 py-2 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-[#F8FAF8] dark:bg-[#0D1510] text-sm font-mono"
              />
            </div>

            <div>
              <label htmlFor="prof-ward" className="block text-xs font-semibold mb-1">
                {t.belagaviWardLabel}
              </label>
              <select
                id="prof-ward"
                value={editWard}
                onChange={(e) => {
                  const found = BELAGAVI_LOCALITIES.find((l) => l.ward === e.target.value);
                  setEditWard(e.target.value);
                  if (found) setEditPin(found.pinCode);
                }}
                className="w-full px-3 py-2 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-[#F8FAF8] dark:bg-[#0D1510] text-sm"
              >
                {BELAGAVI_LOCALITIES.map((l) => (
                  <option key={l.name} value={l.ward}>
                    {l.ward} — {l.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="prof-pin" className="block text-xs font-semibold mb-1">
                {t.pinCodeLabel}
              </label>
              <input
                id="prof-pin"
                type="text"
                maxLength={6}
                value={editPin}
                onChange={(e) => setEditPin(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-[#F8FAF8] dark:bg-[#0D1510] text-sm font-mono tabular-nums"
              />
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#E8EEEA] dark:border-[#1B2820]">
            <p className="text-xs font-semibold text-[#1A241E] dark:text-[#ECF2EE]">
              {t.notificationPrefsLabel}
            </p>
            <div className="flex flex-wrap gap-4 text-xs">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifyPush}
                  onChange={(e) => setNotifyPush(e.target.checked)}
                  className="accent-[#146B45]"
                />
                <span>{t.notifyInApp}</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifyEmail}
                  onChange={(e) => setNotifyEmail(e.target.checked)}
                  className="accent-[#146B45]"
                />
                <span>{t.notifyEmailDigest}</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifySms}
                  onChange={(e) => setNotifySms(e.target.checked)}
                  className="accent-[#146B45]"
                />
                <span>{t.notifySmsCritical}</span>
              </label>
            </div>
          </div>

          {saveMessage && (
            <p className="text-xs font-medium text-[#146B45] dark:text-[#34D399]">{saveMessage}</p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="px-5 py-2.5 rounded-lg bg-[#146B45] hover:bg-[#105738] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {t.saveProfileBtn}
          </button>
        </form>
      )}

      {/* Install App (PWA) & Native Desktop (.exe) / Mobile (.apk) Packaging */}
      <section className="civic-surface rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-base font-semibold text-[#1A241E] dark:text-[#ECF2EE]">
              {t.nativeAppsTitle}
            </h3>
            <p className="mt-1 text-xs text-[#4C5951] dark:text-[#9AA9A0] leading-relaxed max-w-2xl">
              {t.nativeAppsDesc}
            </p>
          </div>
          <PWAInstallButton variant="card" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#E8EEEA] dark:border-[#1B2820]">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#1A241E] dark:text-[#ECF2EE]">
                <Monitor className="w-4 h-4 text-[#146B45] dark:text-[#34D399]" />
                {t.nativeExeLabel}
              </span>
              <button
                type="button"
                onClick={() => void handleCopyCommand('exe', EXE_CMD)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#146B45] dark:text-[#34D399] hover:underline cursor-pointer"
              >
                {copiedTarget === 'exe' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copiedTarget === 'exe' ? t.copiedCmdBtn : t.copyCmdBtn}</span>
              </button>
            </div>
            <pre className="p-3 rounded-lg bg-[#F4F7F5] dark:bg-[#0B120E] text-[11px] font-mono text-[#2A3830] dark:text-[#BFD0C5] overflow-x-auto whitespace-pre-wrap break-all">
              {EXE_CMD}
            </pre>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#1A241E] dark:text-[#ECF2EE]">
                <Smartphone className="w-4 h-4 text-[#146B45] dark:text-[#34D399]" />
                {t.nativeApkLabel}
              </span>
              <button
                type="button"
                onClick={() => void handleCopyCommand('apk', APK_CMD)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#146B45] dark:text-[#34D399] hover:underline cursor-pointer"
              >
                {copiedTarget === 'apk' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copiedTarget === 'apk' ? t.copiedCmdBtn : t.copyCmdBtn}</span>
              </button>
            </div>
            <pre className="p-3 rounded-lg bg-[#F4F7F5] dark:bg-[#0B120E] text-[11px] font-mono text-[#2A3830] dark:text-[#BFD0C5] overflow-x-auto whitespace-pre-wrap break-all">
              {APK_CMD}
            </pre>
          </div>
        </div>

        <p className="text-[11.5px] text-[#6B7870] dark:text-[#8E9E94]">
          {t.nativeBuildNote}
        </p>
      </section>

      {/* Municipal Officer / Admin Demonstration Access */}
      <div className="civic-surface rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#EAF3ED] dark:bg-[#17281E] text-[#146B45] dark:text-[#34D399] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-display text-sm font-semibold text-[#1A241E] dark:text-[#ECF2EE]">
              {t.officerConsoleTitle}
            </h3>
            <p className="text-xs text-[#4C5951] dark:text-[#9AA9A0] mt-0.5 leading-relaxed">
              {t.officerConsoleDesc}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {isAdmin ? (
            <button
              type="button"
              onClick={() => setActiveTab('admin')}
              className="px-4 py-2 rounded-lg bg-[#146B45] text-white text-xs font-semibold hover:bg-[#105738] whitespace-nowrap cursor-pointer"
            >
              {t.openAdminConsoleBtn}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setDemoOfficerMode(!demoOfficerMode);
                setActiveTab('admin');
              }}
              className="px-4 py-2 rounded-lg border border-[#146B45] dark:border-[#34D399] text-[#146B45] dark:text-[#34D399] text-xs font-semibold hover:bg-[#EAF3ED] dark:hover:bg-[#18291F] transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.previewOfficerConsoleBtn}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
