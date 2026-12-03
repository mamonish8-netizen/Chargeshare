import { useState } from 'react';
import type { IncidentCase } from '../types';

interface TrustSafetyViewProps {
  incidents: IncidentCase[];
  onResolveIncident: (id: string) => void;
}

const VERIFICATION_CHECKS = [
  {
    title: 'Phone / Email Verified',
    detail: '+91 98450 •••21 · OTP & DKIM confirmed',
  },
  {
    title: 'Payment Verified',
    detail: 'UPI Autopay & penny-drop bank check',
  },
  {
    title: 'Host Site Verified',
    detail: 'GPS-tagged meter & earthing check',
  },
  {
    title: 'Emergency Contact Added',
    detail: '24×7 escalation & RWA desk linked',
  },
];

const RISK_SIGNALS = [
  { id: 'new_account', label: 'New Account (< 7 days)', weight: 18 },
  { id: 'device_change', label: 'Device Change Detected', weight: 14 },
  { id: 'payment_mismatch', label: 'Payment Method Mismatch', weight: 28 },
  { id: 'failed_bookings', label: 'Repeated Failed Bookings', weight: 22 },
];

export function TrustSafetyView({ incidents, onResolveIncident }: TrustSafetyViewProps) {
  const [selectedSignals, setSelectedSignals] = useState<Record<string, boolean>>({});
  const [inspectedCase, setInspectedCase] = useState<IncidentCase | null>(null);
  const [modalMode, setModalMode] = useState<'timeline' | 'audit'>('timeline');

  const rawScore =
    12 +
    RISK_SIGNALS.reduce(
      (sum, signal) => sum + (selectedSignals[signal.id] ? signal.weight : 0),
      0
    );
  const score = Math.min(rawScore, 96);
  const arcOffset = 201 - (201 * score) / 100;

  let riskStroke = '#059669';
  let pillClass =
    'text-light-primary font-mono text-mono-md tabular-nums';
  let pillText = `Low Risk: ${score}%`;
  let labelClass = 'font-label text-label-md text-on-emerald-container mt-2';
  let labelText = 'Low Risk · Auto-Cleared';

  if (score >= 60) {
    riskStroke = '#DC2626';
    pillClass =
      'text-light-error font-mono text-mono-md tabular-nums';
    pillText = `Elevated: ${score}%`;
    labelClass = 'font-label text-label-md text-light-on-error-container mt-2';
    labelText = 'Flagged for Ops Review';
  } else if (score >= 30) {
    riskStroke = '#D97706';
    pillClass =
      'text-on-amber-container font-mono text-mono-md tabular-nums';
    pillText = `Moderate: ${score}%`;
    labelClass = 'font-label text-label-md text-on-amber-container mt-2';
    labelText = 'Moderate · Human Review';
  }

  const activeCount = incidents.filter((c) => c.status !== 'Resolved ✓').length;

  function toggleSignal(id: string) {
    setSelectedSignals((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section className="flex-1 max-w-[1280px] w-full mx-auto px-4 lg:px-6 py-10 flex flex-col gap-8 animate-reveal">
      <div>
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          Trust, Safety &amp; Fraud Risk Console
        </h1>
        <p className="text-body-md text-light-on-surface-variant">
          Verification checks, Bayesian session risk scoring, and human-led dispute resolution.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Account & Listing Verification */}
        <div className="lg:col-span-5 bg-light-surface border border-border-subtle rounded-md p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Account &amp; Listing Verification
            </h2>
            <span className="font-mono text-mono-md text-light-primary whitespace-nowrap">
              4 / 4 Complete
            </span>
          </div>

          <ul className="flex flex-col gap-3">
            {VERIFICATION_CHECKS.map((check) => (
              <li
                key={check.title}
                className="flex items-center justify-between gap-3 p-3.5 rounded-DEFAULT bg-light-surface-container-low border border-border-subtle"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary shrink-0"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <div>
                    <p className="font-label text-label-lg text-light-on-surface">{check.title}</p>
                    <p className="text-body-sm text-light-on-surface-variant">{check.detail}</p>
                  </div>
                </div>
                <span className="font-label text-label-md text-on-emerald-container shrink-0">
                  Verified
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bayesian Risk & Review Inspector */}
        <div className="lg:col-span-7 bg-light-surface border border-border-subtle rounded-md p-6 shadow-sm flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Bayesian Risk &amp; Review Inspector
              </h2>
              <span className={pillClass}>{pillText}</span>
            </div>
            <div className="bg-ocean-container border border-ocean/30 rounded-DEFAULT p-3.5 flex items-center gap-3">
              <span
                className="material-symbols-outlined text-[20px] text-on-ocean-container shrink-0"
                aria-hidden="true"
              >
                info
              </span>
              <p className="font-label text-label-md text-on-ocean-container">
                Flags sessions for human review — never auto-accuses users
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 flex flex-col items-center justify-center bg-light-surface-container-low border border-border-subtle rounded-DEFAULT p-5">
              <div className="relative w-36 h-24 overflow-hidden flex items-end justify-center">
                <svg viewBox="0 0 160 90" className="w-full h-full" aria-label="Session risk gauge">
                  <path
                    d="M 16 80 A 64 64 0 0 1 144 80"
                    stroke="#E2E8F0"
                    strokeWidth="14"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M 16 80 A 64 64 0 0 1 144 80"
                    stroke={riskStroke}
                    strokeWidth="14"
                    strokeLinecap="round"
                    strokeDasharray="201"
                    strokeDashoffset={arcOffset.toFixed(1)}
                    fill="none"
                    className="transition-all duration-300"
                  />
                </svg>
                <span className="absolute bottom-1 font-display text-headline-lg text-light-on-surface tabular-nums">
                  {score}%
                </span>
              </div>
              <span className={labelClass}>{labelText}</span>
            </div>

            <div className="md:col-span-7 flex flex-col gap-2.5">
              {RISK_SIGNALS.map((signal) => (
                <label
                  key={signal.id}
                  className="flex items-center justify-between p-3 rounded-DEFAULT border border-border-subtle hover:bg-light-surface-container-low cursor-pointer transition-colors"
                >
                  <span className="font-label text-label-md text-light-on-surface">
                    {signal.label}
                  </span>
                  <input
                    type="checkbox"
                    checked={Boolean(selectedSignals[signal.id])}
                    onChange={() => toggleSignal(signal.id)}
                    className="w-4 h-4 rounded-sm text-ocean focus:ring-ocean border-border-subtle cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="border-t border-border-subtle pt-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2 text-body-sm text-light-on-surface-variant">
            <details className="flex-1">
              <summary className="font-label text-label-md text-light-on-surface cursor-pointer select-none">
                Bayesian prior &amp; signal weights
              </summary>
              <p className="mt-2">
                Baseline prior P(flag) = 0.12. Posterior updates combine account tenure (+0.18), device fingerprint (+0.14), UPI mismatch (+0.28), and failed retries (+0.22) for human ops triage.
              </p>
            </details>
            {Object.values(selectedSignals).some(Boolean) && (
              <button
                type="button"
                onClick={() => setSelectedSignals({})}
                className="font-label text-label-md text-light-secondary hover:underline shrink-0"
              >
                Reset Signals
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Active Disputes & Incident Resolution */}
      <div className="bg-light-surface border border-border-subtle rounded-md shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Active Disputes &amp; Incident Resolution
            </h2>
            <p className="text-body-sm text-light-on-surface-variant">
              Human ops queue for gate access delays, meter discrepancies, and bay overstays.
            </p>
          </div>
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            {incidents.length} cases · {activeCount} open
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-border-subtle">
              <tr>
                <th className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                  Case ID
                </th>
                <th className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                  Session &amp; Neighbourhood
                </th>
                <th className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                  Issue Summary
                </th>
                <th className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                  Status
                </th>
                <th className="px-5 py-3 font-label text-label-md text-light-on-surface-variant text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {incidents.map((item) => {
                const statusBadge =
                  item.status === 'Resolved ✓'
                    ? 'text-light-primary font-label text-label-md whitespace-nowrap'
                    : item.status === 'Escalated'
                      ? 'text-light-error font-label text-label-md whitespace-nowrap'
                      : 'text-on-amber-container font-label text-label-md whitespace-nowrap';

                return (
                  <tr key={item.id} className="hover:bg-light-surface-container-low">
                    <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface whitespace-nowrap">
                      {item.id}
                    </td>
                    <td className="px-5 py-3.5 text-body-md text-light-on-surface">
                      {item.sessionAndNeighbourhood}
                    </td>
                    <td className="px-5 py-3.5 text-body-md text-light-on-surface-variant">
                      {item.issueSummary}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={statusBadge}>{item.status}</span>
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      {item.status === 'Escalated' ? (
                        <button
                          type="button"
                          onClick={() => onResolveIncident(item.id)}
                          className="px-3 py-1.5 rounded-DEFAULT bg-light-secondary hover:opacity-90 text-light-on-secondary font-label text-label-md transition-opacity"
                        >
                          Resolve
                        </button>
                      ) : item.status === 'Open Review' ? (
                        <button
                          type="button"
                          onClick={() => {
                            setModalMode('timeline');
                            setInspectedCase(item);
                          }}
                          className="px-3 py-1.5 rounded-DEFAULT border border-border-subtle hover:bg-light-surface-container font-label text-label-md text-light-on-surface transition-colors"
                        >
                          Inspect
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setModalMode('audit');
                            setInspectedCase(item);
                          }}
                          className="px-3 py-1.5 rounded-DEFAULT border border-border-subtle hover:bg-light-surface-container font-label text-label-md text-light-on-surface-variant transition-colors"
                        >
                          View Log
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Case Inspection / Audit Log Modal */}
      {inspectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="caseModalTitle"
          className="fixed inset-0 z-50 bg-light-on-surface/40 flex items-center justify-center p-4"
        >
          <div className="bg-light-surface border border-border-subtle rounded-md shadow-xl max-w-lg w-full p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
              <div>
                <h3 id="caseModalTitle" className="font-headline text-headline-md text-light-on-surface">
                  {inspectedCase.id} · {modalMode === 'timeline' ? 'Case Timeline' : 'Audit Log'}
                </h3>
                <p className="text-body-sm text-light-on-surface-variant">
                  {inspectedCase.sessionAndNeighbourhood}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectedCase(null)}
                className="text-label-md text-light-secondary hover:underline"
              >
                Close
              </button>
            </div>

            {modalMode === 'timeline' ? (
              <ul className="flex flex-col gap-2.5 text-body-sm text-light-on-surface">
                {inspectedCase.timeline.map((event) => (
                  <li
                    key={event}
                    className="p-3 rounded-DEFAULT bg-light-surface-container-low border border-border-subtle"
                  >
                    {event}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-4 rounded-DEFAULT bg-light-surface-container-low border border-border-subtle font-mono text-mono-md text-light-on-surface">
                {inspectedCase.auditLog}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              {inspectedCase.status !== 'Resolved ✓' && (
                <button
                  type="button"
                  onClick={() => {
                    onResolveIncident(inspectedCase.id);
                    setInspectedCase(null);
                  }}
                  className="px-4 py-2 rounded-DEFAULT bg-light-primary hover:bg-emerald text-light-on-primary font-label text-label-md"
                >
                  Mark Resolved
                </button>
              )}
              <button
                type="button"
                onClick={() => setInspectedCase(null)}
                className="px-4 py-2 rounded-DEFAULT border border-border-subtle hover:bg-light-surface-container font-label text-label-md text-light-on-surface"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
