import type { LedgerEntry } from '../types';
import { FUNNEL_STAGES, ROADMAP_PHASES, SUPPLY_DEMAND_DATA } from '../data/initialData';

interface PaymentsViewProps {
  ledger: LedgerEntry[];
}

export function PaymentsView({ ledger }: PaymentsViewProps) {
  return (
    <section className="flex-1 max-w-[1280px] w-full mx-auto px-4 lg:px-6 py-10 flex flex-col gap-8 animate-reveal">
      <div>
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          Financial Settlement, Marketplace Analytics &amp; Roadmap
        </h1>
        <p className="text-body-md text-light-on-surface-variant">
          Real-time UPI/card reconciliation, Bengaluru supply-demand balance, and platform evolution.
        </p>
      </div>

      {/* Session Settlement & Ledger */}
      <div className="bg-light-surface border border-border-subtle rounded-md shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between gap-2">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Session Settlement &amp; Ledger
          </h2>
          <span className="font-mono text-mono-md text-light-primary whitespace-nowrap">
            100% Reconciled Today
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-border-subtle">
              <tr>
                <th className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                  Booking ID
                </th>
                <th className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                  Driver Payment (₹)
                </th>
                <th className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                  Platform Fee &amp; GST (₹)
                </th>
                <th className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                  Owner Net Payout (₹)
                </th>
                <th className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                  Payment Method
                </th>
                <th className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle tabular-nums">
              {ledger.map((row) => (
                <tr
                  key={row.id}
                  className={
                    row.isNew
                      ? 'bg-emerald-container/30 hover:bg-emerald-container/40'
                      : 'hover:bg-light-surface-container-low'
                  }
                >
                  <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface whitespace-nowrap">
                    {row.id}
                  </td>
                  <td className="px-5 py-3.5 text-body-md text-light-on-surface">
                    ₹{row.driverPayment.toFixed(2)}
                  </td>
                  <td className="px-5 py-3.5 text-body-md text-light-on-surface-variant">
                    ₹{row.platformFeeGst.toFixed(2)}
                  </td>
                  <td className="px-5 py-3.5 font-label text-label-lg text-light-primary">
                    ₹{row.ownerNetPayout.toFixed(2)}
                  </td>
                  <td className="px-5 py-3.5 text-body-md text-light-on-surface">
                    {row.paymentMethod}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="font-label text-label-md text-light-primary whitespace-nowrap">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-light-surface-container-low border-t border-border-subtle tabular-nums">
              <tr>
                <td className="px-5 py-3 font-label text-label-md text-light-on-surface">
                  Total ({ledger.length} sessions)
                </td>
                <td className="px-5 py-3 font-mono text-mono-md text-light-on-surface">
                  ₹{ledger.reduce((sum, r) => sum + r.driverPayment, 0).toFixed(2)}
                </td>
                <td className="px-5 py-3 font-mono text-mono-md text-light-on-surface-variant">
                  ₹{ledger.reduce((sum, r) => sum + r.platformFeeGst, 0).toFixed(2)}
                </td>
                <td className="px-5 py-3 font-mono text-mono-md text-light-primary">
                  ₹{ledger.reduce((sum, r) => sum + r.ownerNetPayout, 0).toFixed(2)}
                </td>
                <td colSpan={2} className="px-5 py-3 text-body-sm text-light-on-surface-variant">
                  Auto-settled via UPI / IMPS
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <details className="px-6 py-3 border-t border-border-subtle bg-light-surface-container-low text-body-sm text-light-on-surface-variant">
          <summary className="font-label text-label-md text-light-on-surface cursor-pointer select-none">
            Fee &amp; GST reconciliation formula
          </summary>
          <p className="mt-1.5">
            Platform fee is 7% of energy subtotal + 18% GST on platform fee only. Net owner payout settles via IMPS/UPI within 2 hours of session completion.
          </p>
        </details>
      </div>

      {/* Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-light-surface border border-border-subtle rounded-md p-6 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-md text-light-on-surface">
              Supply vs. Demand (kWh)
            </h2>
            <div className="flex items-center gap-3 text-label-sm">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald" />
                Available
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-ocean" />
                Search Demand
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            {SUPPLY_DEMAND_DATA.map((item) => (
              <div key={item.neighbourhood} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-label-md">
                  <span>{item.neighbourhood}</span>
                  <span className="font-mono text-light-on-surface-variant tabular-nums">
                    {item.availableKwh} / {item.demandKwh} kWh
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald"
                      style={{ width: `${item.availablePct}%` }}
                    />
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className="h-full rounded-full bg-ocean"
                      style={{ width: `${item.demandPct}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 bg-light-surface border border-border-subtle rounded-md p-6 shadow-sm flex flex-col justify-between gap-4">
          <h2 className="font-title text-title-md text-light-on-surface">
            6-Stage Booking Funnel
          </h2>
          <div className="flex flex-col gap-2.5 tabular-nums">
            {FUNNEL_STAGES.map((stage) => (
              <div key={stage.stage} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-body-sm">
                  <span>{stage.stage}</span>
                  <span className={`font-mono text-mono-md ${stage.textColorClass ?? ''}`}>
                    {stage.count.toLocaleString('en-US')} ({stage.pctLabel})
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className={`h-full rounded-full ${stage.barColorClass}`}
                    style={{ width: `${stage.widthPct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-4 justify-between">
          <article className="bg-light-surface border border-border-subtle rounded-md p-5 hover-lift flex items-center justify-between gap-3">
            <div>
              <span className="font-label text-label-md text-light-on-surface-variant block">
                Search Latency
              </span>
              <span className="font-headline text-headline-lg text-light-secondary tabular-nums">
                85ms
              </span>
            </div>
            <span className="font-mono text-label-sm text-light-on-surface-variant whitespace-nowrap">
              P95 Fast
            </span>
          </article>

          <article className="bg-light-surface border border-border-subtle rounded-md p-5 hover-lift flex items-center justify-between gap-3">
            <div>
              <span className="font-label text-label-md text-light-on-surface-variant block">
                Charger Uptime
              </span>
              <span className="font-headline text-headline-lg text-light-primary tabular-nums">
                99.2%
              </span>
            </div>
            <span className="font-label text-label-sm text-light-primary whitespace-nowrap">
              Healthy ✓
            </span>
          </article>

          <article className="bg-light-surface border border-border-subtle rounded-md p-5 hover-lift flex items-center justify-between gap-3">
            <div>
              <span className="font-label text-label-md text-light-on-surface-variant block">
                Booking Success
              </span>
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                94.8%
              </span>
            </div>
            <span className="font-mono text-label-sm text-light-secondary whitespace-nowrap tabular-nums">
              +1.4% WoW
            </span>
          </article>
        </div>
      </div>

      {/* Product Roadmap */}
      <div id="roadmapSection" className="flex flex-col gap-4 scroll-mt-24">
        <div className="bg-light-surface border border-border-subtle rounded-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
          <div>
            <span className="font-label text-label-md text-light-secondary uppercase tracking-wide">
              Product Roadmap
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              More charging access. Less idle infrastructure.
            </h2>
          </div>
          <span className="font-mono text-mono-md text-light-on-surface-variant self-start sm:self-auto whitespace-nowrap">
            Bengaluru Rollout 2026
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {ROADMAP_PHASES.map((phase) => {
            const badgeClass =
              phase.badgeStyle === 'emerald'
                ? 'font-label text-label-sm text-light-primary whitespace-nowrap'
                : phase.badgeStyle === 'ocean'
                  ? 'font-label text-label-sm text-light-secondary whitespace-nowrap'
                  : 'font-label text-label-sm text-light-on-surface-variant whitespace-nowrap';

            const phaseClass =
              phase.badgeStyle === 'emerald'
                ? 'font-mono text-mono-md text-light-primary'
                : phase.badgeStyle === 'ocean'
                  ? 'font-mono text-mono-md text-light-secondary'
                  : 'font-mono text-mono-md text-light-on-surface-variant';

            return (
              <article
                key={phase.phase}
                className={`bg-light-surface border ${
                  phase.borderHighlight ? 'border-ocean' : 'border-border-subtle'
                } rounded-md p-5 hover-lift flex flex-col justify-between gap-3`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={phaseClass}>{phase.phase}</span>
                    <span className={badgeClass}>{phase.status}</span>
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface">{phase.title}</h3>
                  <p className="text-body-sm text-light-on-surface-variant mt-1">
                    {phase.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
