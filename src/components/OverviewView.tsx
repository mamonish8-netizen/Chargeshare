import { useState } from 'react';
import type { Charger, ViewId } from '../types';
import { IMAGES } from '../data/initialData';
import { SafeImage } from './SafeImage';

interface OverviewViewProps {
  featuredCharger: Charger;
  onNavigate: (view: ViewId, scrollToRoadmap?: boolean) => void;
  onSearchNeighbourhood: (neighbourhood: string) => void;
  onOpenFeaturedCharger: (id: string) => void;
  onSelectRoleAndNavigate: (role: 'Driver' | 'Owner' | 'Ops', view: ViewId) => void;
}

const QUICK_AREAS = [
  { label: 'Indiranagar', meta: '0.8 km · ₹16/kWh' },
  { label: 'Koramangala', meta: '22 kW · ₹18/kWh' },
  { label: 'HSR Layout', meta: '7.4 kW · ₹15/kWh' },
  { label: 'Whitefield', meta: '30 kW CCS2' },
];

const SOCIAL_METRICS = [
  {
    value: '1,420+',
    label: 'Verified Residential Bays',
    detail: 'Across Indiranagar, Koramangala, HSR & Whitefield',
  },
  {
    value: '99.2%',
    label: 'Measured Charger Uptime',
    detail: 'GPS-verified meters & live OCPP health checks',
  },
  {
    value: '₹15–20',
    label: 'Transparent /kWh Tariff',
    detail: 'Owner-set rates benchmarked to BESCOM slabs',
  },
  {
    value: '< 5 min',
    label: 'Unused kWh Auto-Refund',
    detail: 'Instant UPI return when you unplug early',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Search Open Slots',
    description:
      'Filter Bengaluru driveways and apartment bays by connector type, kW speed, and your weighted Smart Match preferences.',
    actionLabel: 'Browse Live Map',
    view: 'discover' as ViewId,
  },
  {
    step: '02',
    title: 'Unlock Smart PIN',
    description:
      'Reserve a contiguous owner-opened window and receive a time-bound Smart Lock PIN plus visitor gate approval 15 mins prior.',
    actionLabel: 'Preview Slot Calendar',
    view: 'details' as ViewId,
  },
  {
    step: '03',
    title: 'Charge & Monitor Live',
    description:
      'Track real-time kWh delivery, live tariff cost, and remaining window on your phone—or reach our 24×7 Bengaluru safety desk.',
    actionLabel: 'Open Live Session',
    view: 'session' as ViewId,
  },
  {
    step: '04',
    title: 'Auto-Settle via UPI',
    description:
      'Submit your mutual host-driver review to release instant UPI settlement with full GST breakdown and automatic unused-kWh refund.',
    actionLabel: 'Inspect Ledger',
    view: 'payments' as ViewId,
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Public fast-chargers near 100ft Road always had a 40-minute queue. Now I book Ananya’s covered bay on my walk home and pay ₹16/kWh.',
    name: 'Rohan Menon',
    meta: 'Tata Nexon EV · Indiranagar · 38 sessions',
    avatar: IMAGES.driverAvatar,
  },
  {
    quote:
      'My 7.4 kW wallbox sat idle every weekday from 10 AM to 5 PM. Opening just those weekday slots covers my entire home BESCOM bill plus ₹18,450/mo.',
    name: 'Ananya Rao',
    meta: 'Residential Host · HAL 2nd Stage · 4.9★',
    avatar: IMAGES.hostAvatar,
  },
  {
    quote:
      'Visitor security codes used to block EV guests at our gate. ChargeShare syncs time-bound PINs and splits electricity payouts automatically.',
    name: 'Vikram Shetty',
    meta: 'Apartment RWA Lead · Koramangala 4th Block · 14 bays',
    avatar: IMAGES.hostAvatar,
  },
];

const FAQS = [
  {
    q: 'Is sharing a residential EV charger compliant with BESCOM domestic tariffs?',
    a: 'Yes. Hosts set per-kWh pricing above BESCOM slab baselines with full meter separation guidance, and ChargeShare issues itemized GST invoices on the 7% platform facilitation fee.',
  },
  {
    q: 'How does Smart Lock PIN and gated apartment entry work?',
    a: 'Once your booking confirms, a time-bound 4-digit PIN activates 15 minutes before your window and expires immediately after checkout. Gated communities receive an automated MyGate/RWA visitor pass.',
  },
  {
    q: 'What happens if I finish charging early or deliver fewer kWh than estimated?',
    a: 'Your UPI authorization only settles for the actual metered kWh delivered plus the ₹18 disclosed booking fee. Any unused reserve returns automatically to your UPI handle within 5 minutes.',
  },
  {
    q: 'Can hosts block overnight or personal family hours?',
    a: 'Yes. In Owner Studio, hosts control a weekly slot builder and can block any day or hour instantly. Drivers can only reserve explicitly opened time windows.',
  },
  {
    q: 'What if a driver overstays or a bay is blocked on arrival?',
    a: 'Every live session includes one-tap Emergency Contact and Report Incident controls routed directly to our Bengaluru human ops queue—never automated AI penalties.',
  },
];

export function OverviewView({
  featuredCharger,
  onNavigate,
  onSearchNeighbourhood,
  onOpenFeaturedCharger,
  onSelectRoleAndNavigate,
}: OverviewViewProps) {
  const [heroQuery, setHeroQuery] = useState('');
  const [previewSlotOpen, setPreviewSlotOpen] = useState<Record<string, boolean>>({
    '10 AM – 1 PM': true,
    '2 PM – 5 PM': true,
    '6 PM – 9 PM': true,
    'Overnight': false,
  });
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  function handleHeroSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSearchNeighbourhood(heroQuery.trim());
  }

  return (
    <main className="flex-1">
      {/* Full-Viewport Editorial Hero */}
      <section className="max-w-[1280px] mx-auto px-4 lg:px-6 pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 animate-reveal">
            <div className="flex flex-col gap-5">
              <p className="font-label text-label-md uppercase tracking-[0.1em] text-light-secondary">
                Bengaluru Peer-to-Peer EV Charging Network
              </p>

              <h1
                className="font-display font-bold text-light-on-surface tracking-[-0.025em] leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Turn idle private chargers into Bengaluru’s smartest grid.
              </h1>

              <p className="font-body text-[17px] leading-[1.6] text-light-on-surface-variant max-w-xl">
                Book verified residential driveways and apartment wallboxes across Indiranagar,
                Koramangala, HSR, and Whitefield—with Smart Lock PIN access and 5-minute unused
                kWh UPI auto-refunds.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <form
                onSubmit={handleHeroSearchSubmit}
                className="bg-light-surface border border-border-subtle rounded-md p-2.5 shadow-sm flex flex-col sm:flex-row gap-2.5"
              >
                <div className="relative flex-1 flex items-center">
                  <span
                    className="material-symbols-outlined text-[19px] text-slate-subtle absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <input
                    type="text"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Search Indiranagar, Koramangala, HSR, Whitefield..."
                    aria-label="Search Bengaluru neighbourhood"
                    className="w-full bg-light-surface-container-low border border-border-subtle rounded-DEFAULT pl-9 pr-3 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-ocean"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-emerald text-light-on-primary px-5 py-2.5 rounded-DEFAULT font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150"
                >
                  <span>Explore Chargers</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-body-sm">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Popular hubs:
                </span>
                {QUICK_AREAS.map((area) => (
                  <button
                    key={area.label}
                    type="button"
                    onClick={() => onSearchNeighbourhood(area.label)}
                    className="font-label text-label-md text-light-secondary hover:text-light-on-surface hover:underline transition-colors duration-150"
                  >
                    {area.label}
                  </button>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectRoleAndNavigate('Owner', 'owner')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-DEFAULT bg-light-surface border border-border-subtle hover:border-ocean text-light-on-surface font-label text-label-lg transition-colors duration-150"
                >
                  <span className="material-symbols-outlined text-[18px] text-light-secondary" aria-hidden="true">
                    home_work
                  </span>
                  <span>Host Your Charger</span>
                </button>
                <span className="text-body-sm text-light-on-surface-variant">
                  Hosts earn ₹14,000–₹24,000/mo sharing weekday daytime slots
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-md overflow-hidden border border-border-subtle shadow-sm min-h-[340px] lg:min-h-[470px] flex flex-col justify-end animate-reveal">
            <SafeImage
              src="/src/assets/images/hero_ev_driveway_1796291319872.jpg"
              alt="Electric SUV charging at a private covered residential driveway in Bengaluru"
              fallbackLabel="Bengaluru Residential Charging Bay"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0B1324]/92 via-[#0B1324]/40 to-transparent"
              aria-hidden="true"
            />
            <div className="relative z-10 p-6 lg:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
              <div className="flex flex-col gap-1.5">
                <p className="font-label text-label-sm uppercase tracking-[0.08em] text-[#A7F3D0]">
                  Live Featured Bay · Ready Now
                </p>
                <h2 className="font-headline text-headline-md text-white">
                  {featuredCharger.title}
                </h2>
                <p className="text-body-sm text-slate-200 tabular-nums">
                  {featuredCharger.kw} kW {featuredCharger.connector} · ₹{featuredCharger.price}/kWh ·{' '}
                  {featuredCharger.distance} · {featuredCharger.rating.toFixed(1)}★
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenFeaturedCharger(featuredCharger.id)}
                className="inline-flex items-center gap-1.5 bg-white text-[#0B1324] hover:bg-[#DCFCE7] px-4 py-2 rounded-DEFAULT font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150"
              >
                <span>Inspect Slot</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="max-w-[1280px] mx-auto px-4 lg:px-6 pb-14 lg:pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SOCIAL_METRICS.map((item) => (
            <article
              key={item.label}
              className="bg-light-surface border border-border-subtle rounded-md p-5 hover-lift flex flex-col gap-1.5"
            >
              <span className="font-display text-[28px] leading-tight font-bold text-light-on-surface tabular-nums">
                {item.value}
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">{item.label}</h3>
              <p className="text-body-sm text-light-on-surface-variant">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Asymmetric 3-Column Feature Bento Grid */}
      <section className="max-w-[1280px] mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl flex flex-col gap-2">
            <p className="font-label text-label-md uppercase tracking-[0.08em] text-light-secondary">
              Platform Architecture
            </p>
            <h2 className="font-headline text-[28px] lg:text-[32px] leading-tight font-bold tracking-tight text-light-on-surface">
              Built for residential trust, predictable availability, and zero billing friction.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('discover')}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline self-start md:self-auto whitespace-nowrap"
          >
            <span>Open Live Marketplace</span>
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Bento Card 1 (2-Col Span) */}
          <article className="md:col-span-2 bg-light-surface border border-border-subtle rounded-md p-6 lg:p-7 hover-lift flex flex-col justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex flex-col gap-2 max-w-lg">
                <span className="font-mono text-mono-md text-light-secondary">
                  01 · Owner-Controlled Scheduling
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Drivers only see slots you explicitly open
                </h3>
                <p className="text-body-md text-light-on-surface-variant">
                  Toggle daytime work hours open and keep evenings or family days blocked. Try
                  toggling a sample host window below:
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectRoleAndNavigate('Owner', 'owner')}
                className="font-label text-label-md text-light-primary hover:underline whitespace-nowrap shrink-0"
              >
                Open Owner Studio →
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {Object.entries(previewSlotOpen).map(([label, isOpen]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() =>
                    setPreviewSlotOpen((prev) => ({ ...prev, [label]: !prev[label] }))
                  }
                  className={
                    isOpen
                      ? 'p-3.5 rounded-DEFAULT border border-light-primary bg-emerald-container text-on-emerald-container text-left transition-colors duration-150'
                      : 'p-3.5 rounded-DEFAULT border border-border-subtle bg-light-surface-container-low text-light-on-surface-variant text-left transition-colors duration-150'
                  }
                >
                  <span className="font-mono text-mono-md block">{label}</span>
                  <span className="font-label text-label-sm mt-0.5 block">
                    {isOpen ? 'Open for Booking' : 'Blocked by Host'}
                  </span>
                </button>
              ))}
            </div>
          </article>

          {/* Bento Card 2 (1-Col Span) */}
          <article className="md:col-span-1 bg-light-surface border border-border-subtle rounded-md p-6 lg:p-7 hover-lift flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-md text-light-secondary">
                02 · Smart Match Ranking
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Tune distance, tariff, speed, and host rating
              </h3>
              <p className="text-body-md text-light-on-surface-variant">
                Real-time ranking sliders re-score nearby bays instantaneously so you never hunt
                through static map pins.
              </p>
            </div>
            <div className="pt-4 border-t border-border-subtle flex items-center justify-between">
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                85ms P95 search
              </span>
              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="font-label text-label-md text-light-primary hover:underline"
              >
                Tune Weights →
              </button>
            </div>
          </article>

          {/* Bento Card 3 (1-Col Span) */}
          <article className="md:col-span-1 bg-light-surface border border-border-subtle rounded-md p-6 lg:p-7 hover-lift flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-md text-light-secondary">
                03 · Bayesian Trust &amp; Human Ops
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Flags sessions for human review, never auto-accuses
              </h3>
              <p className="text-body-md text-light-on-surface-variant">
                Every host site completes GPS meter and earthing verification, backed by a 24×7
                Bengaluru ops desk.
              </p>
            </div>
            <div className="pt-4 border-t border-border-subtle flex items-center justify-between">
              <span className="font-mono text-mono-md text-light-on-surface">
                4 / 4 KYC Verified
              </span>
              <button
                type="button"
                onClick={() => onSelectRoleAndNavigate('Ops', 'trust')}
                className="font-label text-label-md text-light-primary hover:underline"
              >
                Inspect Console →
              </button>
            </div>
          </article>

          {/* Bento Card 4 (2-Col Span) */}
          <article className="md:col-span-2 bg-light-surface border border-border-subtle rounded-md p-6 lg:p-7 hover-lift flex flex-col justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex flex-col gap-2 max-w-lg">
                <span className="font-mono text-mono-md text-light-secondary">
                  04 · Transparent UPI &amp; Auto-Refund Settlement
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Pay only for metered kWh delivered, reconciled in real time
                </h3>
                <p className="text-body-md text-light-on-surface-variant">
                  Disclosed ₹18 booking fee and 7% facilitation fee + GST—owners receive net UPI /
                  IMPS payouts within two hours of session completion.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('payments')}
                className="font-label text-label-md text-light-primary hover:underline whitespace-nowrap shrink-0"
              >
                View Live Ledger →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-border-subtle tabular-nums">
              <div>
                <span className="text-body-sm text-light-on-surface-variant block">Sample Session</span>
                <span className="font-mono text-mono-md text-light-on-surface">
                  14.8 kWh @ ₹16/kWh
                </span>
              </div>
              <div>
                <span className="text-body-sm text-light-on-surface-variant block">
                  Platform Fee + GST
                </span>
                <span className="font-mono text-mono-md text-light-on-surface">₹21.24</span>
              </div>
              <div>
                <span className="text-body-sm text-light-on-surface-variant block">
                  Net Owner Payout
                </span>
                <span className="font-mono text-mono-md text-light-primary">₹233.56 Settled ✓</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-[1280px] mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="max-w-2xl flex flex-col gap-2 mb-8">
          <p className="font-label text-label-md uppercase tracking-[0.08em] text-light-secondary">
            How ChargeShare Works
          </p>
          <h2 className="font-headline text-[28px] lg:text-[32px] leading-tight font-bold tracking-tight text-light-on-surface">
            Four steps from searching a bay to instant UPI settlement.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOW_IT_WORKS.map((item) => (
            <button
              key={item.step}
              type="button"
              onClick={() => onNavigate(item.view)}
              className="bg-light-surface border border-border-subtle rounded-md p-6 hover-lift text-left flex flex-col justify-between gap-5 group"
            >
              <div className="flex flex-col gap-2.5">
                <span className="font-mono text-mono-md text-light-primary">{item.step}</span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  {item.title}
                </h3>
                <p className="text-body-sm text-light-on-surface-variant">{item.description}</p>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-label-md text-light-secondary group-hover:text-light-primary transition-colors duration-150">
                <span>{item.actionLabel}</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-[1280px] mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="max-w-2xl flex flex-col gap-2 mb-8">
          <p className="font-label text-label-md uppercase tracking-[0.08em] text-light-secondary">
            Bengaluru Community Stories
          </p>
          <h2 className="font-headline text-[28px] lg:text-[32px] leading-tight font-bold tracking-tight text-light-on-surface">
            Trusted by daily EV commuters, villa hosts, and apartment RWAs.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="bg-light-surface border border-border-subtle rounded-md p-6 hover-lift flex flex-col justify-between gap-6"
            >
              <p className="text-body-md text-light-on-surface leading-[1.6]">“{item.quote}”</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border-subtle">
                <SafeImage
                  src={item.avatar}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover shrink-0 border border-border-subtle"
                />
                <div className="min-w-0">
                  <p className="font-title text-title-md text-light-on-surface">{item.name}</p>
                  <p className="text-body-sm text-light-on-surface-variant truncate">{item.meta}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="max-w-[1280px] mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="max-w-2xl flex flex-col gap-2 mb-8">
          <p className="font-label text-label-md uppercase tracking-[0.08em] text-light-secondary">
            Transparent Pricing
          </p>
          <h2 className="font-headline text-[28px] lg:text-[32px] leading-tight font-bold tracking-tight text-light-on-surface">
            Zero subscription lock-in. Pay or earn strictly per session.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Driver Tier */}
          <article className="bg-light-surface border border-border-subtle rounded-md p-6 lg:p-7 hover-lift flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-md text-light-secondary">EV Drivers</span>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Pay-Per-kWh Access
              </h3>
              <div className="flex items-baseline gap-1.5 pt-1">
                <span className="font-display text-[32px] font-bold text-light-on-surface tabular-nums">
                  ₹18
                </span>
                <span className="text-body-sm text-light-on-surface-variant">
                  flat booking fee + owner ₹/kWh
                </span>
              </div>
              <ul className="flex flex-col gap-2.5 pt-4 border-t border-border-subtle text-body-sm text-light-on-surface-variant">
                <li>• Instant Smart Lock PIN &amp; visitor gate code</li>
                <li>• 5-minute automatic refund for unused kWh</li>
                <li>• Live session telemetry &amp; 24×7 safety line</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onSelectRoleAndNavigate('Driver', 'discover')}
              className="w-full py-2.5 px-4 rounded-DEFAULT bg-light-surface-container-low hover:bg-light-surface-container border border-border-subtle font-label text-label-lg text-light-on-surface transition-colors duration-150"
            >
              Find Nearby Chargers
            </button>
          </article>

          {/* Recommended Host Tier */}
          <article className="bg-[#FAFCFF] border-2 border-light-primary rounded-md p-6 lg:p-7 hover-lift flex flex-col justify-between gap-6 shadow-md">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md text-light-primary">
                  Recommended · Residential Hosts
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Community Host Studio
              </h3>
              <div className="flex items-baseline gap-1.5 pt-1">
                <span className="font-display text-[32px] font-bold text-light-on-surface tabular-nums">
                  7%
                </span>
                <span className="text-body-sm text-light-on-surface-variant">
                  facilitation fee · ₹0 listing cost
                </span>
              </div>
              <ul className="flex flex-col gap-2.5 pt-4 border-t border-border-subtle text-body-sm text-light-on-surface">
                <li>• Keep 93% of energy revenue via 2-hour UPI payout</li>
                <li>• Weekly availability builder &amp; dynamic rate guidance</li>
                <li>• Bayesian renter screening &amp; damage protection</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onSelectRoleAndNavigate('Owner', 'owner')}
              className="w-full py-3 px-4 rounded-DEFAULT bg-light-primary hover:bg-emerald text-light-on-primary font-label text-label-lg transition-colors duration-150"
            >
              List Your Charger Free
            </button>
          </article>

          {/* RWA Tier */}
          <article className="bg-light-surface border border-border-subtle rounded-md p-6 lg:p-7 hover-lift flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-md text-light-secondary">
                Apartments &amp; RWAs
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Multi-Bay RWA Fleet
              </h3>
              <div className="flex items-baseline gap-1.5 pt-1">
                <span className="font-display text-[32px] font-bold text-light-on-surface tabular-nums">
                  5%
                </span>
                <span className="text-body-sm text-light-on-surface-variant">
                  volume fee · 5+ shared bays
                </span>
              </div>
              <ul className="flex flex-col gap-2.5 pt-4 border-t border-border-subtle text-body-sm text-light-on-surface-variant">
                <li>• Automated common-area BESCOM reconciliation</li>
                <li>• Security gate visitor log &amp; OCPP meter sync</li>
                <li>• Dedicated Bengaluru ops &amp; dispute desk</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('payments', true)}
              className="w-full py-2.5 px-4 rounded-DEFAULT bg-light-surface-container-low hover:bg-light-surface-container border border-border-subtle font-label text-label-lg text-light-on-surface transition-colors duration-150"
            >
              View RWA Rollout
            </button>
          </article>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="max-w-[1280px] mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <p className="font-label text-label-md uppercase tracking-[0.08em] text-light-secondary">
              Common Questions
            </p>
            <h2 className="font-headline text-[28px] leading-tight font-bold tracking-tight text-light-on-surface">
              Everything drivers and hosts ask before plugging in.
            </h2>
            <p className="text-body-md text-light-on-surface-variant">
              Need help with a live session or meter audit? Jump directly into our Trust &amp; Ops
              console.
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className="bg-light-surface border border-border-subtle rounded-md overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-light-surface-container-low transition-colors duration-150"
                  >
                    <span className="font-title text-title-md text-light-on-surface">{item.q}</span>
                    <span
                      className={`material-symbols-outlined text-[20px] text-light-secondary shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-body-md text-light-on-surface-variant border-t border-border-subtle">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
