import { useCallback, useEffect, useRef, useState } from 'react';
import {
  INITIAL_CHARGERS,
  INITIAL_INCIDENTS,
  INITIAL_LEDGER,
  INITIAL_NOTIFICATIONS,
  INITIAL_TIME_SLOTS,
  INITIAL_WEEKLY_SLOTS,
} from './data/initialData';
import type {
  Charger,
  IncidentCase,
  LedgerEntry,
  NavTarget,
  NotificationItem,
  UserRole,
  ViewId,
  WeeklySlot,
} from './types';
import { Navbar } from './components/Navbar';
import { WorkspaceBar } from './components/WorkspaceBar';
import { OverviewView } from './components/OverviewView';
import { DiscoverView } from './components/DiscoverView';
import { DetailsView } from './components/DetailsView';
import { SessionView } from './components/SessionView';
import { OwnerStudioView } from './components/OwnerStudioView';
import { TrustSafetyView } from './components/TrustSafetyView';
import { PaymentsView } from './components/PaymentsView';

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('overview');
  const [activeNav, setActiveNav] = useState<NavTarget>('overview');
  const [activeRole, setActiveRole] = useState<UserRole>('Driver');
  const [discoverSearchLoc, setDiscoverSearchLoc] = useState<string>('');

  const [chargers, setChargers] = useState<Charger[]>(INITIAL_CHARGERS);
  const [selectedChargerId, setSelectedChargerId] = useState<string>(INITIAL_CHARGERS[0].id);
  const [activeChargerId, setActiveChargerId] = useState<string>(INITIAL_CHARGERS[0].id);
  const [selectedSlotId, setSelectedSlotId] = useState<string>('slot-18');

  const [bookingId, setBookingId] = useState<string>('CS-BLR-8841');
  const [chargingActive, setChargingActive] = useState<boolean>(true);
  const [sessionSeconds, setSessionSeconds] = useState<number>(4725); // 01:18:45
  const [sessionKwh, setSessionKwh] = useState<number>(14.2);

  const [weeklySlots, setWeeklySlots] = useState<WeeklySlot[]>(INITIAL_WEEKLY_SLOTS);
  const [ownerTotalEarnings, setOwnerTotalEarnings] = useState<number>(18450);

  const [ledger, setLedger] = useState<LedgerEntry[]>(INITIAL_LEDGER);
  const [incidents, setIncidents] = useState<IncidentCase[]>(INITIAL_INCIDENTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Live charging session simulation ticker
  useEffect(() => {
    if (!chargingActive) return;
    const interval = window.setInterval(() => {
      setSessionSeconds((prev) => (prev > 0 ? prev - 1 : 0));
      setSessionKwh((prev) => prev + 0.002);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [chargingActive]);

  const activeCharger =
    chargers.find((c) => c.id === activeChargerId) || chargers[0];

  function handleNavigate(view: ViewId, scrollToRoadmap = false) {
    setActiveView(view);
    setActiveNav(scrollToRoadmap ? 'roadmap' : view);
    if (scrollToRoadmap) {
      window.setTimeout(() => {
        document.getElementById('roadmapSection')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleSwitchRole(role: UserRole) {
    setActiveRole(role);
    if (role === 'Driver') handleNavigate('discover');
    if (role === 'Owner') handleNavigate('owner');
    if (role === 'Ops') handleNavigate('trust');
  }

  function handleSelectRoleAndNavigate(role: UserRole, view: ViewId) {
    setActiveRole(role);
    handleNavigate(view);
  }

  function handleSearchNeighbourhood(neighbourhood: string) {
    setDiscoverSearchLoc(neighbourhood);
    setActiveRole('Driver');
    handleNavigate('discover');
    if (neighbourhood) {
      showToast(`Filtered Bengaluru chargers for ${neighbourhood}`);
    }
  }

  function handleOpenCharger(id: string) {
    setSelectedChargerId(id);
    setActiveChargerId(id);
    handleNavigate('details');
  }

  function handleConfirmBooking(_totalPayable: number, slotSummary: string) {
    const nextBookingNum = 8850 + ledger.length;
    const nextId = `CS-BLR-${nextBookingNum}`;
    setBookingId(nextId);
    setChargingActive(true);
    setSessionSeconds(4725);
    setSessionKwh(14.2);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Booking Confirmed · ${activeCharger.neighbourhood}`,
        description: `${slotSummary} · Smart Lock PIN #4829 active.`,
        unread: true,
      },
      ...prev,
    ]);
    handleNavigate('session');
    showToast('Booking confirmed! Smart Lock PIN #4829 unlocked.');
  }

  function handleToggleCharging(active: boolean) {
    setChargingActive(active);
    showToast(active ? 'Charging session active' : 'Charging paused');
  }

  function handleCompleteSession() {
    const subtotal = sessionKwh * activeCharger.price;
    const cost = Number((subtotal + 18).toFixed(2));
    const fee = Number((subtotal * 0.0826).toFixed(2));
    const payout = Number((cost - fee).toFixed(2));
    const newEntryId = bookingId === 'CS-BLR-8841' ? `CS-BLR-${8850 + ledger.length}` : bookingId;

    const entry: LedgerEntry = {
      id: newEntryId,
      driverPayment: cost,
      platformFeeGst: fee,
      ownerNetPayout: payout,
      paymentMethod: 'UPI Autopay',
      status: 'Reconciled ✓',
      isNew: true,
    };

    setLedger((prev) => [entry, ...prev.map((item) => ({ ...item, isNew: false }))]);
    setOwnerTotalEarnings((prev) => Math.round(prev + payout));
    setChargingActive(false);
    showToast(`Review submitted & ₹${payout.toFixed(2)} settled!`);
    handleNavigate('payments');
  }

  function handleReportIncident(summary: string) {
    const nextCaseNum = 2050 + incidents.length;
    const newCase: IncidentCase = {
      id: `INC-${nextCaseNum}`,
      sessionAndNeighbourhood: `${bookingId} · ${activeCharger.neighbourhood}`,
      issueSummary: summary,
      status: 'Open Review',
      timeline: [
        `Now — Incident logged from Active Session (${bookingId}) at ${activeCharger.title}.`,
        'Queued for Bengaluru human ops desk triage.',
      ],
      auditLog: `Case INC-${nextCaseNum} created by user · Linked to ${bookingId}.`,
    };
    setIncidents((prev) => [newCase, ...prev]);
    showToast('Incident ticket opened for human ops review.');
  }

  function handleToggleWeeklySlot(day: string) {
    setWeeklySlots((prev) =>
      prev.map((slot) => (slot.day === day ? { ...slot, open: !slot.open } : slot))
    );
  }

  function handleApplyRate(newRate: number) {
    setChargers((prev) =>
      prev.map((c, idx) => (idx === 0 ? { ...c, price: newRate } : c))
    );
    showToast(`Updated listing rate to ₹${newRate}/kWh`);
  }

  function handleUpdateChargerDetails(updates: Partial<Charger>) {
    setChargers((prev) =>
      prev.map((c, idx) => (idx === 0 ? { ...c, ...updates } : c))
    );
  }

  function handleResolveIncident(id: string) {
    setIncidents((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'Resolved ✓' } : item
      )
    );
    showToast(`${id} marked resolved`);
  }

  function handleMarkNotificationsRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }

  return (
    <div className="min-h-screen flex flex-col page-lightning-bg text-light-on-background">
      <Navbar
        activeNav={activeNav}
        activeRole={activeRole}
        onNavigate={handleNavigate}
        onSwitchRole={handleSwitchRole}
      />

      {activeView !== 'overview' && (
        <WorkspaceBar
          activeNav={activeNav}
          activeRole={activeRole}
          notifications={notifications}
          onNavigate={handleNavigate}
          onSwitchRole={handleSwitchRole}
          onMarkNotificationsRead={handleMarkNotificationsRead}
        />
      )}

      {activeView === 'overview' && (
        <OverviewView
          featuredCharger={chargers[0]}
          onNavigate={handleNavigate}
          onSearchNeighbourhood={handleSearchNeighbourhood}
          onOpenFeaturedCharger={handleOpenCharger}
          onSelectRoleAndNavigate={handleSelectRoleAndNavigate}
        />
      )}

      {activeView === 'discover' && (
        <DiscoverView
          chargers={chargers}
          selectedChargerId={selectedChargerId}
          initialSearchLoc={discoverSearchLoc}
          onSelectPin={(id) => setSelectedChargerId(id)}
          onOpenCharger={handleOpenCharger}
          onNavigate={handleNavigate}
          onShowToast={showToast}
        />
      )}

      {activeView === 'details' && (
        <DetailsView
          charger={activeCharger}
          timeSlots={INITIAL_TIME_SLOTS}
          selectedSlotId={selectedSlotId}
          onSelectSlot={setSelectedSlotId}
          onBack={() => handleNavigate('discover')}
          onNavigate={handleNavigate}
          onConfirmBooking={handleConfirmBooking}
        />
      )}

      {activeView === 'session' && (
        <SessionView
          bookingId={bookingId}
          charger={activeCharger}
          chargingActive={chargingActive}
          sessionSeconds={sessionSeconds}
          sessionKwh={sessionKwh}
          onToggleCharging={handleToggleCharging}
          onCompleteSession={handleCompleteSession}
          onReportIncident={handleReportIncident}
          onNavigate={handleNavigate}
          onShowToast={showToast}
        />
      )}

      {activeView === 'owner' && (
        <OwnerStudioView
          primaryCharger={chargers[0]}
          totalEarnings={ownerTotalEarnings}
          weeklySlots={weeklySlots}
          onToggleWeeklySlot={handleToggleWeeklySlot}
          onApplyRate={handleApplyRate}
          onUpdateChargerDetails={handleUpdateChargerDetails}
          onShowToast={showToast}
        />
      )}

      {activeView === 'trust' && (
        <TrustSafetyView
          incidents={incidents}
          onResolveIncident={handleResolveIncident}
        />
      )}

      {activeView === 'payments' && <PaymentsView ledger={ledger} />}

      <footer className="mt-12 border-t border-border-subtle bg-[#E6EFF8]/90 backdrop-blur-sm">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-7 flex flex-col md:flex-row items-center justify-between gap-4 text-body-sm text-light-on-surface-variant">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-[18px] text-light-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              bolt
            </span>
            <span className="font-display font-bold text-light-on-surface">
              ChargeShare Bengaluru
            </span>
            <span aria-hidden="true">·</span>
            <span>Peer-to-Peer EV Charging Network</span>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 font-label text-label-md">
            <button
              type="button"
              onClick={() => handleNavigate('overview')}
              className="hover:text-light-on-surface transition-colors duration-150"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('discover')}
              className="hover:text-light-on-surface transition-colors duration-150"
            >
              Discover Chargers
            </button>
            <button
              type="button"
              onClick={() => handleSelectRoleAndNavigate('Owner', 'owner')}
              className="hover:text-light-on-surface transition-colors duration-150"
            >
              Host a Charger
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('session')}
              className="hover:text-light-on-surface transition-colors duration-150"
            >
              Live Session
            </button>
            <button
              type="button"
              onClick={() => handleSelectRoleAndNavigate('Ops', 'trust')}
              className="hover:text-light-on-surface transition-colors duration-150"
            >
              Trust &amp; Safety
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('payments', true)}
              className="hover:text-light-on-surface transition-colors duration-150"
            >
              Payments &amp; Roadmap
            </button>
          </nav>
        </div>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 bg-light-on-surface text-light-surface px-4 py-3 rounded-DEFAULT shadow-lg flex items-center gap-2.5 font-label text-label-md"
        >
          <span
            className="material-symbols-outlined text-[18px] text-emerald-bright"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            check_circle
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
