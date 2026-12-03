import { useState } from 'react';
import type { NavTarget, UserRole, ViewId } from '../types';

interface NavbarProps {
  activeNav: NavTarget;
  activeRole: UserRole;
  onNavigate: (view: ViewId, scrollToRoadmap?: boolean) => void;
  onSwitchRole: (role: UserRole) => void;
}

const PRIMARY_LINKS: { id: NavTarget; view: ViewId; label: string }[] = [
  { id: 'overview', view: 'overview', label: 'Overview' },
  { id: 'discover', view: 'discover', label: 'Discover' },
  { id: 'owner', view: 'owner', label: 'Owner Studio' },
  { id: 'session', view: 'session', label: 'Live Session' },
  { id: 'trust', view: 'trust', label: 'Trust & Ops' },
];

const MOBILE_ALL_LINKS: { id: NavTarget; view: ViewId; label: string; roadmap?: boolean }[] = [
  { id: 'overview', view: 'overview', label: 'Overview' },
  { id: 'discover', view: 'discover', label: 'Discover Chargers' },
  { id: 'owner', view: 'owner', label: 'Owner Studio' },
  { id: 'session', view: 'session', label: 'Live Session' },
  { id: 'trust', view: 'trust', label: 'Trust & Safety' },
  { id: 'payments', view: 'payments', label: 'Payments & Ledger' },
];

const ROLES: UserRole[] = ['Driver', 'Owner', 'Ops'];

export function Navbar({
  activeNav,
  activeRole,
  onNavigate,
  onSwitchRole,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-4 lg:px-6 pt-2.5 pb-1 pointer-events-none">
      <div className="pointer-events-auto max-w-[1280px] mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-8 rounded-[14px] border border-[#A5C5E8] bg-gradient-to-r from-[#F4F9FF]/95 via-[#EAF3FE]/92 to-[#ECFDF5]/90 backdrop-blur-md shadow-[0_10px_28px_-8px_rgba(11,19,36,0.14),inset_0_1px_0_rgba(255,255,255,0.92)]">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-DEFAULT border border-border-subtle bg-white/80 text-light-on-surface hover:bg-light-surface-container transition-colors duration-150"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigate('overview');
              setMobileMenuOpen(false);
            }}
            className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap text-left rounded-DEFAULT focus-visible:outline-2 focus-visible:outline-ocean group"
          >
            <span className="w-8 h-8 rounded-DEFAULT bg-gradient-to-br from-[#047857] to-[#0284C7] text-white inline-flex items-center justify-center shadow-[0_2px_6px_rgba(4,120,87,0.28)] shrink-0">
              <span
                className="material-symbols-outlined text-[19px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                bolt
              </span>
            </span>
            <span className="font-display text-[20px] font-bold tracking-tight text-light-on-surface whitespace-nowrap">
              ChargeShare
            </span>
          </button>
        </div>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {PRIMARY_LINKS.map((item) => {
            const isCurrent =
              activeNav === item.id ||
              (item.id === 'trust' && (activeNav === 'payments' || activeNav === 'roadmap')) ||
              (item.id === 'discover' && activeNav === 'details');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.view)}
                className={
                  isCurrent
                    ? 'relative py-1.5 font-label text-label-lg text-[#047857] whitespace-nowrap shrink-0 after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2.5px] after:bg-gradient-to-r after:from-[#047857] after:to-[#0284C7] after:rounded-full transition-colors duration-150'
                    : 'relative py-1.5 font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface whitespace-nowrap shrink-0 after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:bg-ocean after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-150 after:origin-left transition-colors duration-150'
                }
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => {
              onNavigate('discover');
              setMobileMenuOpen(false);
            }}
            className="group inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#047857] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white px-4 py-2 rounded-DEFAULT font-label text-label-lg whitespace-nowrap shrink-0 shadow-[0_3px_10px_rgba(4,120,87,0.28)] transition-all duration-150"
          >
            <span>Find Chargers</span>
            <span
              className="material-symbols-outlined text-[17px] transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="pointer-events-auto lg:hidden max-w-[1280px] mx-auto mt-2 rounded-[14px] border border-[#A5C5E8] bg-[#F4F9FF]/95 backdrop-blur-md shadow-lg px-4 py-4 flex flex-col gap-4">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {MOBILE_ALL_LINKS.map((item) => {
              const isCurrent = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.view, item.roadmap);
                    setMobileMenuOpen(false);
                  }}
                  className={
                    isCurrent
                      ? 'px-3 py-2.5 rounded-DEFAULT bg-ocean-container text-on-ocean-container border border-ocean/30 font-label text-label-md text-left whitespace-nowrap'
                      : 'px-3 py-2.5 rounded-DEFAULT bg-light-surface-container-low text-light-on-surface-variant border border-border-subtle hover:text-light-on-surface font-label text-label-md text-left whitespace-nowrap transition-colors duration-150'
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Workspace Mode
            </span>
            <div className="flex items-center bg-light-surface-container p-1 rounded-DEFAULT border border-border-subtle">
              {ROLES.map((role) => {
                const active = activeRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => {
                      onSwitchRole(role);
                      setMobileMenuOpen(false);
                    }}
                    className={
                      active
                        ? 'px-2.5 py-1 rounded-sm bg-light-surface text-light-on-surface font-label text-label-md shadow-sm'
                        : 'px-2.5 py-1 rounded-sm text-light-on-surface-variant font-label text-label-md'
                    }
                  >
                    {role}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
