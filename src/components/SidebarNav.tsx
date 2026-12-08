import React from 'react';
import {
  Bell,
  ClipboardList,
  LayoutDashboard,
  MapPin,
  Plus,
  ShieldCheck,
  UserCircle,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ActiveTab } from '../types/civic';
import { BrandLogo } from './BrandLogo';
import { PWAInstallButton } from './PWAInstallButton';

export function SidebarNav() {
  const { activeTab, setActiveTab, startReportWithCategory, unreadCount, isAdmin, t } = useApp();

  const navItems: {
    id: ActiveTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    { id: 'dashboard', label: t.navDashboard, icon: <LayoutDashboard className="w-[17px] h-[17px]" /> },
    { id: 'report', label: t.navReport, icon: <Plus className="w-[17px] h-[17px]" /> },
    { id: 'map', label: t.navMap, icon: <MapPin className="w-[17px] h-[17px]" /> },
    { id: 'my-reports', label: t.navMyReports, icon: <ClipboardList className="w-[17px] h-[17px]" /> },
    { id: 'community', label: t.navCommunity, icon: <Users className="w-[17px] h-[17px]" /> },
    {
      id: 'notifications',
      label: t.navNotifications,
      icon: <Bell className="w-[17px] h-[17px]" />,
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
    { id: 'profile', label: t.navProfile, icon: <UserCircle className="w-[17px] h-[17px]" /> },
  ];

  return (
    <aside
      aria-label="Primary Navigation"
      className="hidden lg:flex lg:flex-col lg:w-[252px] lg:shrink-0 bg-white dark:bg-[#111B15] border-r border-[#DDE5DF] dark:border-[#1E2C23] h-screen sticky top-0"
    >
      <div className="px-4 pt-5 pb-4 border-b border-[#E8EEEA] dark:border-[#1B2820]">
        <button
          type="button"
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-3 px-1 text-left w-full rounded-lg cursor-pointer"
        >
          <BrandLogo className="w-9 h-9 shrink-0" />
          <div className="min-w-0">
            <span className="block font-display text-[15px] font-bold tracking-tight text-[#1A241E] dark:text-[#ECF2EE] truncate">
              {t.brand}
            </span>
            <span className="block text-[11.5px] text-[#6B7870] dark:text-[#8E9E94] truncate">
              {t.portalSubtitle}
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => startReportWithCategory()}
          className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#146B45] hover:bg-[#105738] active:scale-[0.99] text-white text-[13px] font-semibold transition-all duration-150 shadow-[0_1px_2px_rgba(20,107,69,0.28)] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.25]" />
          <span>{t.reportIssueBtn.replace(/^\+\s*/, '')}</span>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3.5 space-y-0.5">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.id === 'report') {
                  startReportWithCategory();
                } else {
                  setActiveTab(item.id);
                }
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[13.5px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#EAF3ED] dark:bg-[#18291F] text-[#146B45] dark:text-[#34D399] font-semibold'
                  : 'text-[#445249] dark:text-[#A4B3A9] font-medium hover:bg-[#F3F7F4] dark:hover:bg-[#16231B] hover:text-[#1A241E] dark:hover:text-[#ECF2EE]'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <span
                  className={`shrink-0 ${
                    isActive ? 'text-[#146B45] dark:text-[#34D399]' : 'text-[#6B7870] dark:text-[#7F8F85]'
                  }`}
                >
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span className="ml-2 text-xs font-mono tabular-nums font-semibold text-[#146B45] dark:text-[#34D399]">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {isAdmin && (
          <div className="pt-3 mt-3 border-t border-[#E8EEEA] dark:border-[#1B2820]">
            <button
              type="button"
              onClick={() => setActiveTab('admin')}
              aria-current={activeTab === 'admin' ? 'page' : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'admin'
                  ? 'bg-[#EAF3ED] dark:bg-[#18291F] text-[#146B45] dark:text-[#34D399] font-semibold'
                  : 'text-[#445249] dark:text-[#A4B3A9] font-medium hover:bg-[#F3F7F4] dark:hover:bg-[#16231B]'
              }`}
            >
              <ShieldCheck className="w-[17px] h-[17px] shrink-0" />
              <span className="truncate">{t.navAdmin}</span>
            </button>
          </div>
        )}
      </nav>

      <div className="px-4 py-4 border-t border-[#E8EEEA] dark:border-[#1B2820] space-y-3 text-xs text-[#6B7870] dark:text-[#8E9E94]">
        <PWAInstallButton variant="sidebar" />
        <div className="px-1">
          <p className="font-semibold text-[#1A241E] dark:text-[#ECF2EE] text-[12px]">
            {t.municipalCorp}
          </p>
          <p className="mt-0.5 text-[11px] leading-relaxed">{t.tagline}</p>
        </div>
      </div>
    </aside>
  );
}
