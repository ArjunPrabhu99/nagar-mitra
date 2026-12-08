import React from 'react';
import { motion } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SidebarNav } from './components/SidebarNav';
import { MobileBottomNav } from './components/MobileBottomNav';
import { TopHeader } from './components/TopHeader';
import { OfflineIndicator } from './components/OfflineIndicator';
import { DashboardView } from './components/DashboardView';
import { ReportWizard } from './components/ReportWizard';
import { ExploreMapView } from './components/ExploreMapView';
import { MyReportsView } from './components/MyReportsView';
import { CommunityReportsView } from './components/CommunityReportsView';
import { NotificationsView } from './components/NotificationsView';
import { ProfileView } from './components/ProfileView';
import { AdminDashboardView } from './components/AdminDashboardView';

function MainLayout() {
  const { activeTab, gmpQuotaExceeded } = useApp();

  return (
    <div className="min-h-screen flex bg-[#F4F7F5] dark:bg-[#0A110D] text-[#1A241E] dark:text-[#ECF2EE]">
      <SidebarNav />

      <div className="flex-1 min-w-0 flex flex-col">
        {gmpQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <TopHeader />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10 max-w-[1380px] w-full mx-auto">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'dashboard' && <DashboardView />}
            {activeTab === 'report' && <ReportWizard />}
            {activeTab === 'map' && <ExploreMapView />}
            {activeTab === 'my-reports' && <MyReportsView />}
            {activeTab === 'community' && <CommunityReportsView />}
            {activeTab === 'notifications' && <NotificationsView />}
            {activeTab === 'profile' && <ProfileView />}
            {activeTab === 'admin' && <AdminDashboardView />}
          </motion.div>
        </main>
      </div>

      <OfflineIndicator />
      <MobileBottomNav />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <MainLayout />
      </AppProvider>
    </ErrorBoundary>
  );
}
