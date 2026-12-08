import React from 'react';
import { ClipboardList, LayoutDashboard, MapPin, Plus, UserCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ActiveTab } from '../types/civic';

export function MobileBottomNav() {
  const { activeTab, setActiveTab, startReportWithCategory, t } = useApp();

  const items: { id: ActiveTab; label: string; icon: React.ReactNode; isPrimary?: boolean }[] = [
    { id: 'dashboard', label: t.mobileHome, icon: <LayoutDashboard className="w-[18px] h-[18px]" /> },
    { id: 'map', label: t.mobileMap, icon: <MapPin className="w-[18px] h-[18px]" /> },
    { id: 'report', label: t.mobileReport, icon: <Plus className="w-5 h-5 stroke-[2.4]" />, isPrimary: true },
    { id: 'my-reports', label: t.mobileTrack, icon: <ClipboardList className="w-[18px] h-[18px]" /> },
    { id: 'profile', label: t.mobileProfile, icon: <UserCircle className="w-[18px] h-[18px]" /> },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-[58px] bg-white/95 dark:bg-[#111B15]/95 backdrop-blur-md border-t border-[#DDE5DF] dark:border-[#1E2C23] px-1.5 flex items-center justify-around"
    >
      {items.map((item) => {
        const active = activeTab === item.id;
        if (item.isPrimary) {
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => startReportWithCategory()}
              aria-current={active ? 'page' : undefined}
              className="min-h-[44px] min-w-[58px] flex flex-col items-center justify-center gap-0.5 rounded-lg px-2 text-[10.5px] font-semibold text-[#146B45] dark:text-[#34D399] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="w-9 h-7 rounded-lg bg-[#146B45] text-white flex items-center justify-center shadow-[0_1px_3px_rgba(20,107,69,0.35)]">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveTab(item.id)}
            aria-current={active ? 'page' : undefined}
            className={`min-h-[44px] min-w-[56px] flex flex-col items-center justify-center gap-0.5 rounded-lg px-2 text-[10.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              active
                ? 'text-[#146B45] dark:text-[#34D399] font-semibold'
                : 'text-[#6B7870] dark:text-[#8E9E94] font-medium'
            }`}
          >
            <span
              className={`w-9 h-6 rounded-md flex items-center justify-center transition-colors ${
                active ? 'bg-[#EAF3ED] dark:bg-[#18291F]' : ''
              }`}
            >
              {item.icon}
            </span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
