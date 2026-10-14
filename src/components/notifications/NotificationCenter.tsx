import React, { useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext.js';
import {
  Bell,
  Check,
  CheckCheck,
  ExternalLink,
  Gift,
  Sparkles,
  X,
  Volume2
} from 'lucide-react';

interface NotificationCenterProps {
  compact?: boolean;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({ compact = false }) => {
  const {
    notifications,
    unreadNotificationsCount,
    showNotificationCenter,
    setShowNotificationCenter,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    setModule,
    setPayTab,
    language
  } = useApp() as any;

  const isFr = language === 'fr';
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowNotificationCenter(false);
      }
    }
    if (showNotificationCenter) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showNotificationCenter, setShowNotificationCenter]);

  const handleOpenReferralTab = (notificationId?: string) => {
    if (notificationId) {
      markNotificationAsRead(notificationId);
    }
    setShowNotificationCenter(false);
    setModule('pay');
    setPayTab('referral');
  };

  return (
    <div ref={containerRef} className="relative inline-block text-left font-mono">
      {/* BELL TRIGGER BUTTON */}
      <button
        id="btn-header-notifications-bell"
        onClick={() => setShowNotificationCenter(!showNotificationCenter)}
        className={`relative p-1.5 transition-all cursor-pointer border flex items-center justify-center ${
          unreadNotificationsCount > 0
            ? 'bg-[#EFF6FF] hover:bg-[#DBEAFE] border-[#2563EB] text-[#2563EB] shadow-xs'
            : 'bg-white hover:bg-[#F8FAFC] border-[#CBD5E1] text-[#64748B]'
        }`}
        title={isFr ? "Centre de notifications et alertes de parrainage" : "Notifications & Referral Alerts"}
        aria-label={isFr ? "Notifications" : "Notifications"}
      >
        <Bell className={`w-4 h-4 ${unreadNotificationsCount > 0 ? 'text-[#2563EB] animate-wiggle' : 'text-[#64748B]'}`} />
        
        {unreadNotificationsCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] px-1 items-center justify-center rounded-full bg-rose-600 text-white font-mono font-black text-[9px] shadow-sm animate-pulse">
            {unreadNotificationsCount}
          </span>
        )}
      </button>

      {/* NOTIFICATIONS DROPDOWN PANEL */}
      {showNotificationCenter && (
        <div
          id="popover-notification-center"
          className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border-2 border-[#2563EB] shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#0F172A] text-white p-3 flex items-center justify-between border-b border-[#334155]">
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 bg-[#2563EB] text-white flex items-center justify-center font-black text-xs">
                <Bell className="w-3 h-3" />
              </div>
              <div>
                <h4 className="font-display font-black text-xs uppercase tracking-wider">
                  {isFr ? 'Notifications du Compte' : 'Account Notifications'}
                </h4>
                <p className="text-[9px] text-slate-400 font-mono">
                  {unreadNotificationsCount > 0
                    ? (isFr ? `${unreadNotificationsCount} non lue(s) • Push 24h` : `${unreadNotificationsCount} unread • 24h Push`)
                    : (isFr ? 'Toutes les alertes sont lues' : 'All alerts caught up')}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1.5">
              {unreadNotificationsCount > 0 && (
                <button
                  onClick={markAllNotificationsAsRead}
                  className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-[9px] font-bold uppercase transition-colors cursor-pointer border border-slate-700 flex items-center space-x-1"
                  title={isFr ? "Tout marquer comme lu" : "Mark all as read"}
                >
                  <CheckCheck className="w-3 h-3 text-emerald-400" />
                  <span className="hidden sm:inline">{isFr ? 'Tout marquer' : 'Mark all'}</span>
                </button>
              )}
              <button
                onClick={() => setShowNotificationCenter(false)}
                className="p-1 text-slate-400 hover:text-white cursor-pointer transition-colors"
                title={isFr ? "Fermer" : "Close"}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Push Banner Notice */}
          <div className="bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-blue-500/10 border-b border-[#E2E8F0] p-2.5 flex items-center justify-between text-[10px]">
            <div className="flex items-center space-x-1.5 text-[#0F172A]">
              <Gift className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
              <span className="font-bold">
                {isFr ? 'Missions de parrainage actives' : 'Daily referral missions active'}
              </span>
            </div>
            <button
              onClick={() => handleOpenReferralTab()}
              className="text-[#2563EB] hover:text-[#1D4ED8] font-black uppercase text-[9px] flex items-center space-x-0.5 cursor-pointer underline"
            >
              <span>{isFr ? 'Voir les gains' : 'View rewards'}</span>
              <ExternalLink className="w-2.5 h-2.5 ml-0.5" />
            </button>
          </div>

          {/* Notification List */}
          <div className="max-h-80 overflow-y-auto divide-y divide-[#E2E8F0]">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-[#64748B] text-xs space-y-1">
                <Bell className="w-6 h-6 mx-auto text-slate-300" />
                <p>{isFr ? 'Aucune notification pour le moment.' : 'No notifications yet.'}</p>
              </div>
            ) : (
              notifications.map((notif: any) => {
                const isUnread = !notif.read;
                const isDailyReferral = notif.type === 'referral_missions_daily';

                return (
                  <div
                    key={notif.id}
                    className={`p-3 transition-colors ${
                      isUnread
                        ? 'bg-blue-50/70 hover:bg-blue-50'
                        : 'bg-white hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start space-x-2">
                        <div
                          className={`w-6 h-6 shrink-0 mt-0.5 flex items-center justify-center text-xs ${
                            isDailyReferral
                              ? 'bg-blue-100 text-blue-800 border border-blue-300'
                              : 'bg-blue-100 text-blue-800 border border-blue-300'
                          }`}
                        >
                          {isDailyReferral ? (
                            <Gift className="w-3.5 h-3.5 text-[#2563EB]" />
                          ) : (
                            <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
                          )}
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center space-x-1.5 flex-wrap">
                            <h5 className="font-display font-black text-xs text-[#0F172A] uppercase leading-tight">
                              {isFr ? notif.title : notif.titleEn || notif.title}
                            </h5>
                            {isUnread && (
                              <span className="w-2 h-2 rounded-full bg-rose-600 shrink-0" title="Non lu" />
                            )}
                          </div>

                          <p className="text-[11px] text-[#334155] font-sans leading-relaxed">
                            {isFr ? notif.body : notif.bodyEn || notif.body}
                          </p>

                          <div className="flex items-center space-x-3 pt-1 text-[9px] text-[#64748B]">
                            <span>
                              {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>

                            <button
                              onClick={() => handleOpenReferralTab(notif.id)}
                              className="font-black text-[#2563EB] hover:text-[#1D4ED8] uppercase cursor-pointer flex items-center space-x-0.5"
                            >
                              <span>{isFr ? 'Ouvrir l\'onglet Parrainage' : 'Open Referrals'}</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {isUnread && (
                        <button
                          onClick={() => markNotificationAsRead(notif.id)}
                          className="text-[#94A3B8] hover:text-emerald-600 p-1 transition-colors cursor-pointer shrink-0"
                          title={isFr ? "Marquer comme lu" : "Mark read"}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer with Push Permission & Direct Shortcut */}
          <div className="bg-[#F8FAFC] border-t border-[#E2E8F0] p-2.5 flex items-center justify-between text-[10px]">
            <span className="text-[#64748B] flex items-center space-x-1">
              <Volume2 className="w-3 h-3 text-[#2563EB]" />
              <span>{isFr ? 'Alertes 24h synchronisées' : '24h Push active'}</span>
            </span>

            <button
              onClick={() => handleOpenReferralTab()}
              className="px-2.5 py-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black uppercase text-[9px] tracking-wider cursor-pointer shadow-2xs"
            >
              {isFr ? 'Accéder au Parrainage' : 'Go to Referrals'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
