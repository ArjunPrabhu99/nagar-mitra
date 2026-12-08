import React from 'react';
import { Bell, Globe, Moon, Sun, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGE_OPTIONS } from '../constants/translations';
import { Language } from '../types/civic';
import { BrandLogo } from './BrandLogo';

export function TopHeader() {
  const {
    activeTab,
    setActiveTab,
    language,
    setLanguage,
    t,
    darkMode,
    toggleDarkMode,
    unreadCount,
    firebaseUser,
    userProfile,
  } = useApp();

  const pageLabels: Record<string, string> = {
    dashboard: t.pageDashboard,
    report: t.pageReport,
    map: t.pageMap,
    'my-reports': t.pageMyReports,
    community: t.pageCommunity,
    notifications: t.pageNotifications,
    profile: t.pageProfile,
    admin: t.pageAdmin,
  };

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-[#111B15]/90 backdrop-blur-md border-b border-[#DDE5DF] dark:border-[#1E2C23] px-3 sm:px-5 lg:px-8 h-14 flex items-center justify-between gap-2 sm:gap-4">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={() => setActiveTab('dashboard')}
          className="lg:hidden flex items-center shrink-0 cursor-pointer"
          aria-label={t.brand}
        >
          <BrandLogo className="w-7 h-7" />
        </button>
        <div className="flex items-center gap-2 text-xs sm:text-[13.5px] min-w-0">
          <span className="hidden sm:inline text-[#6B7870] dark:text-[#8E9E94] whitespace-nowrap">
            {t.cityShort}
          </span>
          <span className="hidden sm:inline text-[#C6D1C9] dark:text-[#2D4034]" aria-hidden="true">
            /
          </span>
          <span className="font-display font-semibold text-[#1A241E] dark:text-[#ECF2EE] truncate">
            {pageLabels[activeTab] ?? t.brand}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          onClick={() => setActiveTab('community')}
          className="lg:hidden inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-[#445249] dark:text-[#A4B3A9] hover:bg-[#F3F7F4] dark:hover:bg-[#18291F] transition-colors cursor-pointer"
          aria-label={t.navCommunity}
        >
          <Users className="w-4 h-4" />
        </button>

        <div className="relative inline-flex items-center">
          <Globe className="w-3.5 h-3.5 text-[#146B45] dark:text-[#34D399] absolute left-2 sm:left-2.5 pointer-events-none" />
          <select
            aria-label={t.selectLanguage}
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="h-8 sm:h-9 pl-6 sm:pl-7 pr-1.5 sm:pr-2.5 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-[#F8FAF8] dark:bg-[#15211A] text-[11px] sm:text-xs font-medium text-[#1A241E] dark:text-[#ECF2EE] hover:border-[#B9C9BE] dark:hover:border-[#314739] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.nativeLabel}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={toggleDarkMode}
          aria-label={darkMode ? t.switchLightMode : t.switchDarkMode}
          className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-[#F8FAF8] dark:bg-[#15211A] text-[#445249] dark:text-[#A4B3A9] hover:border-[#B9C9BE] dark:hover:border-[#314739] hover:text-[#1A241E] dark:hover:text-[#ECF2EE] transition-colors cursor-pointer"
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('notifications')}
          aria-label={`${t.openNotificationsLabel} (${unreadCount})`}
          className="relative inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-[#F8FAF8] dark:bg-[#15211A] text-[#445249] dark:text-[#A4B3A9] hover:border-[#B9C9BE] dark:hover:border-[#314739] hover:text-[#1A241E] dark:hover:text-[#ECF2EE] transition-colors cursor-pointer"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#146B45] text-white text-[10px] font-mono tabular-nums font-semibold flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('profile')}
          className="hidden sm:inline-flex items-center gap-2 h-9 pl-1.5 pr-3 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-[#F8FAF8] dark:bg-[#15211A] hover:border-[#B9C9BE] dark:hover:border-[#314739] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <img
            src={userProfile?.photoUrl || '/src/assets/images/citizen_avatar_profile_1795007935682.jpg'}
            alt={userProfile?.name || t.citizen}
            referrerPolicy="no-referrer"
            className="w-6 h-6 rounded-full object-cover"
          />
          <span className="text-xs font-medium text-[#1A241E] dark:text-[#ECF2EE] max-w-[110px] truncate">
            {firebaseUser ? userProfile?.name || firebaseUser.displayName || t.citizen : t.signIn}
          </span>
        </button>
      </div>
    </header>
  );
}
