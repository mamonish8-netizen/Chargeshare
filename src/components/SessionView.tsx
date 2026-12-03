import { useState } from 'react';
import type { Charger, ViewId } from '../types';
import { IMAGES } from '../data/initialData';
import { SafeImage } from './SafeImage';
import { JourneyBar } from './JourneyBar';

interface SessionViewProps {
  bookingId: string;
  charger: Charger;
  chargingActive: boolean;
  sessionSeconds: number;
  sessionKwh: number;
  onToggleCharging: (active: boolean) => void;
  onCompleteSession: () => void;
  onReportIncident: (summary: string) => void;
  onNavigate: (view: ViewId) => void;
  onShowToast: (msg: string) => void;
}

function formatTimer(totalSeconds: number) {
  const h = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const s = String(totalSeconds % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export function SessionView({
  bookingId,
  charger,
  chargingActive,
  sessionSeconds,
  sessionKwh,
  onToggleCharging,
  onCompleteSession,
  onReportIncident,
  onNavigate,
  onShowToast,
}: SessionViewProps) {
  const [hostRating, setHostRating] = useState(5);
  const [driverRating, setDriverRating] = useState(5);
  const [hostReview, setHostReview] = useState(
    'Clean covered bay, PIN worked right away, steady 7.2 kW charge.'
  );
  const [driverReview, setDriverReview] = useState(
    'Arrived on schedule, parked cleanly, unplugged 10 mins before slot end.'
  );
  const [incidentModalOpen, setIncidentModalOpen] = useState(false);
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);
  const [incidentNote, setIncidentNote] = useState('');

  const targetKwh = 18.7;
  const progressRatio = Math.min(1, sessionKwh / targetKwh);
  const pct = Math.min(100, Math.round(progressRatio * 100));
  const circumference = 477.5;
  const dashOffset = circumference * (1 - progressRatio);

  const liveRateKw = chargingActive ? Math.min(charger.kw, 7.2) : 0.0;
  const liveCost = sessionKwh * charger.price;

  function handleIncidentSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = incidentNote.trim() || 'Gate access / bay clearance support requested';
    onReportIncident(cleaned);
    setIncidentNote('');
    setIncidentModalOpen(false);
  }

  return (
    <section className="flex-1 max-w-[1280px] w-full mx-auto px-4 lg:px-6 py-10 flex flex-col gap-8 animate-reveal">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Active Charging Session
          </h1>
          <p className="text-body-md text-light-on-surface-variant">
            Booking <span className="font-mono text-mono-md text-light-on-surface">{bookingId}</span> ·{' '}
            <span>{charger.title}</span>
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-2 self-start font-label text-label-md ${
            chargingActive ? 'text-light-primary' : 'text-on-amber-container'
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              chargingActive ? 'bg-emerald-bright' : 'bg-amber'
            }`}
          />
          <span>
            {chargingActive ? `Charging Active · ${liveRateKw.toFixed(1)} kW` : 'Session Paused'}
          </span>
        </span>
      </div>

      <JourneyBar currentStep={4} onNavigate={onNavigate} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-light-surface border border-border-subtle rounded-md p-6 shadow-sm flex flex-col sm:flex-row items-center gap-8">
          <div className="relative w-48 h-48 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90" aria-label="Charging progress">
              <defs>
                <linearGradient id="chargeRing" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#059669" />
                  <stop offset="100%" stopColor="#0284C7" />
                </linearGradient>
              </defs>
              <circle cx="90" cy="90" r="76" stroke="#E2E8F0" strokeWidth="14" fill="none" />
              <circle
                cx="90"
                cy="90"
                r="76"
                stroke="url(#chargeRing)"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset.toFixed(1)}
                fill="none"
                className="transition-all duration-300"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span
                className="material-symbols-outlined text-[18px] text-light-primary mb-0.5"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                bolt
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Delivered
              </span>
              <span className="font-display text-display-lg-mobile text-light-on-surface tabular-nums">
                {sessionKwh.toFixed(1)} kWh
              </span>
              <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                {pct}% Target
              </span>
            </div>
          </div>

          <div className="flex-1 w-full grid grid-cols-2 gap-4">
            <div className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT p-4">
              <span className="font-label text-label-md text-light-on-surface-variant block">
                Current Rate
              </span>
              <span className="font-headline text-headline-lg text-light-secondary tabular-nums">
                {liveRateKw.toFixed(1)} kW
              </span>
            </div>
            <div className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT p-4">
              <span className="font-label text-label-md text-light-on-surface-variant block">
                Remaining Window
              </span>
              <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
                {formatTimer(sessionSeconds)}
              </span>
            </div>
            <div className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT p-4">
              <span className="font-label text-label-md text-light-on-surface-variant block">
                Live Session Cost
              </span>
              <span className="font-headline text-headline-lg text-light-primary tabular-nums">
                ₹{liveCost.toFixed(2)}
              </span>
            </div>
            <div className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT p-4">
              <span className="font-label text-label-md text-light-on-surface-variant block">
                Tariff
              </span>
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                ₹{charger.price}/kWh
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-light-surface border border-border-subtle rounded-md p-6 shadow-sm flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Verified Access &amp; Safety
              </h2>
              <span className="font-label text-label-md text-light-primary">
                Gate Verified ✓
              </span>
            </div>
            <div className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT p-4 flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface">
                Driveway &amp; Bay Access
              </span>
              <p className="text-body-sm text-light-on-surface-variant">
                Smart Lock PIN: <span className="font-mono text-mono-md text-light-on-surface">#4829</span> ·{' '}
                Covered Bay B2.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onToggleCharging(true)}
              className="inline-flex items-center justify-center gap-1.5 bg-light-surface hover:bg-light-surface-container text-light-on-surface border border-border-subtle px-4 py-2.5 rounded-DEFAULT font-label text-label-md transition-colors"
            >
              <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                play_arrow
              </span>
              <span>Start Session</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleCharging(false)}
              className="inline-flex items-center justify-center gap-1.5 bg-light-error hover:bg-light-on-error-container text-light-on-error px-4 py-2.5 rounded-DEFAULT font-label text-label-md transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                stop
              </span>
              <span>Stop Session</span>
            </button>
            <button
              type="button"
              onClick={() => setEmergencyModalOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 bg-light-surface-container-low hover:bg-light-surface-container text-light-on-surface border border-border-subtle px-4 py-2 rounded-DEFAULT font-label text-label-md transition-colors"
            >
              <span className="material-symbols-outlined text-[18px] text-light-secondary" aria-hidden="true">
                call
              </span>
              <span>Emergency Contact</span>
            </button>
            <button
              type="button"
              onClick={() => setIncidentModalOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 bg-light-surface hover:bg-light-error-container text-light-error border border-border-subtle px-4 py-2 rounded-DEFAULT font-label text-label-md transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                flag
              </span>
              <span>Report Incident</span>
            </button>
          </div>
        </div>
      </div>

      {/* Post-Session Two-Way Review */}
      <div className="bg-light-surface border border-border-subtle rounded-md p-6 shadow-sm flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-border-subtle">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Post-Session Two-Way Review
            </h2>
            <p className="text-body-sm text-light-on-surface-variant">
              Mutual ratings keep Bengaluru’s peer-to-peer charging network trustworthy.
            </p>
          </div>
          <span className="font-label text-label-md text-light-on-surface-variant">
            Unlocks instant settlement
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <SafeImage
                  src={IMAGES.hostAvatar}
                  alt="Ananya Rao"
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                />
                <div>
                  <p className="font-title text-title-md text-light-on-surface">
                    Rate Host: Ananya Rao
                  </p>
                  <p className="text-body-sm text-light-on-surface-variant">
                    Driver view · Charger &amp; access clarity
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-0.5" role="group" aria-label="Rate Host">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setHostRating(star)}
                    aria-label={`Rate host ${star} stars`}
                    className={star <= hostRating ? 'text-amber' : 'text-border-subtle'}
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <textarea
              rows={2}
              value={hostReview}
              onChange={(e) => setHostReview(e.target.value)}
              className="w-full bg-light-surface border border-border-subtle rounded-DEFAULT px-3 py-2 text-body-sm text-light-on-surface focus:outline-none focus:border-ocean"
            />
          </div>

          <div className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <SafeImage
                  src={IMAGES.driverAvatar}
                  alt="Rohan Menon"
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                />
                <div>
                  <p className="font-title text-title-md text-light-on-surface">
                    Rate Driver: Rohan Menon
                  </p>
                  <p className="text-body-sm text-light-on-surface-variant">
                    Owner view · Punctuality &amp; bay care
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-0.5" role="group" aria-label="Rate Driver">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setDriverRating(star)}
                    aria-label={`Rate driver ${star} stars`}
                    className={star <= driverRating ? 'text-amber' : 'text-border-subtle'}
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <textarea
              rows={2}
              value={driverReview}
              onChange={(e) => setDriverReview(e.target.value)}
              className="w-full bg-light-surface border border-border-subtle rounded-DEFAULT px-3 py-2 text-body-sm text-light-on-surface focus:outline-none focus:border-ocean"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onCompleteSession}
            className="inline-flex items-center gap-2 bg-light-primary hover:bg-emerald text-light-on-primary px-5 py-2.5 rounded-DEFAULT font-label text-label-lg transition-colors"
          >
            <span>Submit Review &amp; Complete Session</span>
          </button>
        </div>
      </div>

      {/* Incident Report Modal */}
      {incidentModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="incidentModalTitle"
          className="fixed inset-0 z-50 bg-light-on-surface/40 flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleIncidentSubmit}
            className="bg-light-surface border border-border-subtle rounded-md shadow-xl max-w-md w-full p-6 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
              <h3 id="incidentModalTitle" className="font-headline text-headline-md text-light-on-surface">
                Report Session Incident
              </h3>
              <button
                type="button"
                onClick={() => setIncidentModalOpen(false)}
                className="text-label-md text-light-on-surface-variant hover:text-light-on-surface"
              >
                Close
              </button>
            </div>
            <p className="text-body-sm text-light-on-surface-variant">
              Log a bay access, charger hardware, or meter discrepancy issue for immediate Bengaluru human ops review.
            </p>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Issue Summary</span>
              <textarea
                rows={3}
                value={incidentNote}
                onChange={(e) => setIncidentNote(e.target.value)}
                placeholder="Describe gate delay, connector fault, or bay obstruction..."
                className="w-full bg-light-surface-container-low border border-border-subtle rounded-DEFAULT px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-ocean"
              />
            </label>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIncidentModalOpen(false)}
                className="px-4 py-2 rounded-DEFAULT border border-border-subtle font-label text-label-md text-light-on-surface hover:bg-light-surface-container"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-DEFAULT bg-light-error hover:bg-light-on-error-container text-light-on-error font-label text-label-md"
              >
                Submit to Ops Queue
              </button>
            </div>
          </form>
        </div>
      )}
      {/* Emergency Contact Modal */}
      {emergencyModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="emergencyModalTitle"
          className="fixed inset-0 z-50 bg-light-on-surface/40 flex items-center justify-center p-4"
        >
          <div className="bg-light-surface border border-border-subtle rounded-md shadow-xl max-w-md w-full p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
              <h3 id="emergencyModalTitle" className="font-headline text-headline-md text-light-on-surface">
                24×7 Bengaluru Safety Desk
              </h3>
              <button
                type="button"
                onClick={() => setEmergencyModalOpen(false)}
                className="text-label-md text-light-secondary hover:underline"
              >
                Close
              </button>
            </div>
            <div className="flex flex-col gap-3 text-body-sm">
              <div className="p-3.5 rounded-DEFAULT bg-light-surface-container-low border border-border-subtle flex items-center justify-between">
                <div>
                  <p className="font-label text-label-md text-light-on-surface">ChargeShare Rapid Support</p>
                  <p className="text-light-on-surface-variant">Electrical &amp; bay unlock emergencies</p>
                </div>
                <span className="font-mono text-mono-md text-light-secondary">+91 80 4123 9800</span>
              </div>
              <div className="p-3.5 rounded-DEFAULT bg-light-surface-container-low border border-border-subtle flex items-center justify-between">
                <div>
                  <p className="font-label text-label-md text-light-on-surface">Host &amp; RWA Gate Desk</p>
                  <p className="text-light-on-surface-variant">{charger.host}</p>
                </div>
                <span className="font-mono text-mono-md text-light-primary">Verified Line</span>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEmergencyModalOpen(false)}
                className="px-4 py-2 rounded-DEFAULT border border-border-subtle font-label text-label-md text-light-on-surface hover:bg-light-surface-container"
              >
                Dismiss
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmergencyModalOpen(false);
                  onShowToast('Priority safety callback requested for ' + bookingId);
                }}
                className="px-4 py-2 rounded-DEFAULT bg-light-primary hover:bg-emerald text-light-on-primary font-label text-label-md"
              >
                Request Priority Callback
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
