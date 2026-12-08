import React, { useState } from 'react';
import { Bell, Check, CheckCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function NotificationsView() {
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    openReportDetail,
    t,
    language,
  } = useApp();

  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const items =
    filter === 'unread' ? notifications.filter((n) => !n.isRead) : notifications;

  const localeTag =
    language === 'hi'
      ? 'hi-IN'
      : language === 'mr'
      ? 'mr-IN'
      : language === 'kn'
      ? 'kn-IN'
      : 'en-IN';

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#202923] dark:text-[#EDF2EE]">
            {t.notificationsTitle}
          </h1>
          <p className="text-sm text-[#5B675F] dark:text-[#98A69D]">
            {t.notificationsSubPrefix} ({unreadCount} {t.unreadLabel})
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center p-1 rounded-lg bg-[#E6ECE8] dark:bg-[#16231B] text-xs font-medium">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-white dark:bg-[#111B15] text-[#1A241E] dark:text-[#ECF2EE] shadow-xs'
                  : 'text-[#4C5951] dark:text-[#9AA9A0]'
              }`}
            >
              {t.allFilter}
            </button>
            <button
              type="button"
              onClick={() => setFilter('unread')}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                filter === 'unread'
                  ? 'bg-white dark:bg-[#111B15] text-[#1A241E] dark:text-[#ECF2EE] shadow-xs'
                  : 'text-[#4C5951] dark:text-[#9AA9A0]'
              }`}
            >
              {t.unreadLabel} ({unreadCount})
            </button>
          </div>

          {unreadCount > 0 && (
            <button
              type="button"
              onClick={() => void markAllNotificationsRead()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DDE5DF] dark:border-[#1E2C23] bg-white dark:bg-[#111B15] text-xs font-semibold text-[#146B45] dark:text-[#34D399] hover:bg-[#EFF5F1] dark:hover:bg-[#18291F] transition-colors cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>{t.markAllRead}</span>
            </button>
          )}
        </div>
      </div>

      <div className="civic-surface rounded-xl divide-y divide-[#E8EEEA] dark:divide-[#1B2820] overflow-hidden">
        {items.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Bell className="w-8 h-8 mx-auto text-[#9EB3A6]" />
            <p className="text-sm text-[#78847D]">{t.noNotifications}</p>
          </div>
        ) : (
          items.map((n) => (
            <div
              key={n.notificationId}
              className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                !n.isRead ? 'bg-[#F5FAF7] dark:bg-[#18261E]' : ''
              }`}
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2 text-xs text-[#78847D]">
                  {n.trackingCode && (
                    <span className="font-mono font-semibold text-[#146B45] dark:text-[#34D399]">
                      {n.trackingCode}
                    </span>
                  )}
                  <span aria-hidden="true">·</span>
                  <span>
                    {new Date(n.createdAt).toLocaleString(localeTag, {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  {!n.isRead && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#146B45] dark:text-[#34D399]">{t.unreadLabel}</span>
                    </>
                  )}
                </div>
                <p className="text-sm font-semibold text-[#202923] dark:text-[#EDF2EE]">{n.title}</p>
                <p className="text-xs text-[#5B675F] dark:text-[#98A69D]">{n.message}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {n.reportId && (
                  <button
                    type="button"
                    onClick={() => {
                      void markNotificationRead(n.notificationId);
                      openReportDetail(n.reportId!);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#146B45] text-white text-xs font-medium hover:bg-[#105738] cursor-pointer"
                  >
                    {t.openReportBtn}
                  </button>
                )}
                {!n.isRead && (
                  <button
                    type="button"
                    onClick={() => void markNotificationRead(n.notificationId)}
                    aria-label={`${t.markReadBtn}: ${n.title}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8E3] dark:border-[#243229] text-xs text-[#4B5850] dark:text-[#A9B7AE] cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{t.markReadBtn}</span>
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
