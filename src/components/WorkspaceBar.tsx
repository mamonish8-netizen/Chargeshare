import { useEffect, useRef, useState } from 'react';
import type { NavTarget, NotificationItem, UserRole, ViewId } from '../types';

interface WorkspaceBarProps {
  activeNav: NavTarget;
  activeRole: UserRole;
  notifications: NotificationItem[];
  onNavigate: (view: ViewId, scrollToRoadmap?: boolean) => void;
  onSwitchRole: (role: UserRole) => void;
  onMarkNotificationsRead: () => void;
}

const ROLES: UserRole[] = ['Driver', 'Owner', 'Ops'];

const WORKSPACE_TABS: { id: NavTarget; view: ViewId; label: string; roadmap?: boolean }[] = [
  { id: 'discover', view: 'discover', label: 'Discover' },
  { id: 'owner', view: 'owner', label: 'Owner Studio' },
  { id: 'session', view: 'session', label: 'Active Session' },
  { id: 'trust', view: 'trust', label: 'Trust & Safety' },
  { id: 'payments', view: 'payments', label: 'Payments & Ledger' },
  { id: 'roadmap', view: 'payments', label: 'Roadmap', roadmap: true },
];

export function WorkspaceBar({
  activeNav,
  activeRole,
  notifications,
  onNavigate,
  onSwitchRole,
  onMarkNotificationsRead,
}: WorkspaceBarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifContainerRef = useRef<HTMLDivElement>(null);

  const hasUnread = notifications.some((n) => n.unread);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (notifContainerRef.current && !notifContainerRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    if (notifOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [notifOpen]);

  function handleToggleNotif() {
    const next = !notifOpen;
    setNotifOpen(next);
    if (next && hasUnread) {
      onMarkNotificationsRead();
    }
  }

  return (
    <div className="relative z-30 border-b border-border-subtle bg-[#E1ECFA]/90 backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {WORKSPACE_TABS.map((tab) => {
            const isCurrent =
              activeNav === tab.id || (tab.id === 'discover' && activeNav === 'details');
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.view, tab.roadmap)}
                className={
                  isCurrent
                    ? 'px-3 py-1 rounded-DEFAULT bg-ocean-container text-on-ocean-container border border-ocean/25 font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150'
                    : 'px-3 py-1 rounded-DEFAULT text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150'
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 shrink-0 relative" ref={notifContainerRef}>
          <div
            role="group"
            aria-label="Workspace role switcher"
            className="hidden sm:flex items-center bg-light-surface-container p-0.5 rounded-DEFAULT border border-border-subtle"
          >
            {ROLES.map((role) => {
              const active = activeRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => onSwitchRole(role)}
                  className={
                    active
                      ? 'px-2.5 py-1 rounded-sm bg-light-surface text-light-on-surface font-label text-label-md shadow-sm whitespace-nowrap shrink-0 transition-colors duration-150'
                      : 'px-2.5 py-1 rounded-sm text-light-on-surface-variant hover:text-light-on-surface font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150'
                  }
                >
                  {role}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleToggleNotif}
            aria-label="Notifications"
            aria-expanded={notifOpen}
            className="relative inline-flex items-center justify-center w-8 h-8 rounded-DEFAULT bg-light-surface hover:bg-light-surface-container text-light-on-surface-variant border border-border-subtle transition-colors duration-150"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              notifications
            </span>
            {hasUnread && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-electric" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('trust')}
            className="inline-flex items-center gap-1.5 text-on-emerald-container hover:text-light-primary font-label text-label-md whitespace-nowrap shrink-0 px-2 py-1 rounded-DEFAULT hover:bg-emerald-container/60 transition-colors duration-150"
          >
            <span
              className="material-symbols-outlined text-[16px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              verified
            </span>
            <span>Verified Account</span>
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-10 w-80 bg-white border border-[#9BBCE0] rounded-md shadow-[0_18px_38px_-8px_rgba(11,19,36,0.22),0_4px_12px_rgba(3,105,161,0.12)] p-4 z-50 flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-border-subtle pb-2">
                <span className="font-title text-label-lg text-light-on-surface">Notifications</span>
                <button
                  type="button"
                  onClick={() => setNotifOpen(false)}
                  className="text-label-sm font-label text-light-secondary hover:underline"
                >
                  Close
                </button>
              </div>
              <div className="text-body-sm text-light-on-surface-variant flex flex-col gap-2.5 max-h-72 overflow-y-auto">
                {notifications.map((item) => (
                  <div
                    key={item.id}
                    className="p-2.5 rounded-DEFAULT bg-[#F2F7FE] border border-border-subtle"
                  >
                    <p className="font-label text-label-md text-light-on-surface">{item.title}</p>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
