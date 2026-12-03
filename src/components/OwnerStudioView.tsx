import { useState } from 'react';
import type { Charger, WeeklySlot } from '../types';
import { IMAGES } from '../data/initialData';
import { SafeImage } from './SafeImage';

interface OwnerStudioViewProps {
  primaryCharger: Charger;
  totalEarnings: number;
  weeklySlots: WeeklySlot[];
  onToggleWeeklySlot: (day: string) => void;
  onApplyRate: (newRate: number) => void;
  onUpdateChargerDetails: (updates: Partial<Charger>) => void;
  onShowToast: (msg: string) => void;
}

export function OwnerStudioView({
  primaryCharger,
  totalEarnings,
  weeklySlots,
  onToggleWeeklySlot,
  onApplyRate,
  onUpdateChargerDetails,
  onShowToast,
}: OwnerStudioViewProps) {
  const [chargerName, setChargerName] = useState(primaryCharger.title);
  const [neighbourhoodPin, setNeighbourhoodPin] = useState('Indiranagar, Bengaluru 560038');
  const [connectorType, setConnectorType] = useState<'Type 2 (AC Wallbox)' | 'CCS2 (DC)'>(
    primaryCharger.connector === 'CCS2' ? 'CCS2 (DC)' : 'Type 2 (AC Wallbox)'
  );
  const [powerRating, setPowerRating] = useState(`${primaryCharger.kw} kW`);
  const [accessRules, setAccessRules] = useState(
    'Covered driveway Bay B2. Smart lock PIN sent 15 mins before slot.'
  );
  const [extraPhotoAdded, setExtraPhotoAdded] = useState(false);

  // Smart Pricing Studio state
  const [peakBoost, setPeakBoost] = useState(true);
  const [demandLevel, setDemandLevel] = useState(8);
  const [supplyLevel, setSupplyLevel] = useState(4);
  const [capacityKw, setCapacityKw] = useState(7);
  const [priceFloor, setPriceFloor] = useState(14);

  const recommendedRate = Math.max(
    priceFloor || 14,
    13 + (peakBoost ? 2 : 0) + Math.round((demandLevel - supplyLevel * 0.4) * 0.6)
  );

  const demandPct = Math.min(98, 40 + demandLevel * 6);
  const demandLabel = demandLevel >= 7 ? 'High' : demandLevel >= 4 ? 'Moderate' : 'Steady';

  function handleSaveListing() {
    const parsedKw = parseFloat(powerRating) || primaryCharger.kw;
    onUpdateChargerDetails({
      title: chargerName.trim() || primaryCharger.title,
      connector: connectorType.startsWith('CCS2') ? 'CCS2' : 'Type 2',
      kw: parsedKw,
    });
    onShowToast('Saved charger listing updates');
  }

  return (
    <section className="flex-1 max-w-[1280px] w-full mx-auto px-4 lg:px-6 py-10 flex flex-col gap-8 animate-reveal">
      <div>
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          Owner Listing Manager &amp; Dynamic Rate Studio
        </h1>
        <p className="text-body-md text-light-on-surface-variant">
          Manage your charger availability windows and optimize ₹/kWh pricing for Bengaluru demand.
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        <article className="bg-light-surface border border-border-subtle rounded-md p-5 hover-lift flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Total Earnings
            </span>
            <span className="font-mono text-label-sm text-light-primary tabular-nums">
              +18% MoM
            </span>
          </div>
          <p className="font-display text-display-lg-mobile text-light-on-surface tabular-nums">
            ₹{totalEarnings.toLocaleString('en-IN')}
          </p>
        </article>

        <article className="bg-light-surface border border-border-subtle rounded-md p-5 hover-lift flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Idle Hours Shared
            </span>
            <span className="material-symbols-outlined text-[18px] text-light-secondary" aria-hidden="true">
              schedule
            </span>
          </div>
          <p className="font-display text-display-lg-mobile text-light-on-surface tabular-nums">
            64 hrs
          </p>
        </article>

        <article className="bg-light-surface border border-border-subtle rounded-md p-5 hover-lift flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Utilization Rate
            </span>
            <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
              Target 40%
            </span>
          </div>
          <p className="font-display text-display-lg-mobile text-light-secondary tabular-nums">
            42%
          </p>
        </article>

        <article className="bg-light-surface border border-border-subtle rounded-md p-5 hover-lift flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Host Rating
            </span>
            <span
              className="material-symbols-outlined text-[18px] text-amber"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              star
            </span>
          </div>
          <p className="font-display text-display-lg-mobile text-light-on-surface tabular-nums">
            4.9 ★
          </p>
        </article>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Add / Edit Charger */}
        <div className="lg:col-span-7 bg-light-surface border border-border-subtle rounded-md p-6 shadow-sm flex flex-col gap-6">
          <div className="flex items-center justify-between pb-4 border-b border-border-subtle">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Add / Edit Charger
            </h2>
            <div className="flex items-center gap-3">
              <span className="font-label text-label-md text-light-primary">
                Live Listing
              </span>
              <button
                type="button"
                onClick={handleSaveListing}
                className="px-3 py-1 rounded-DEFAULT border border-border-subtle hover:bg-light-surface-container font-label text-label-md text-light-on-surface transition-colors duration-150"
              >
                Save Changes
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Charger Name</span>
              <input
                type="text"
                value={chargerName}
                onChange={(e) => setChargerName(e.target.value)}
                className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-ocean"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Neighbourhood &amp; Pin
              </span>
              <input
                type="text"
                value={neighbourhoodPin}
                onChange={(e) => setNeighbourhoodPin(e.target.value)}
                className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-ocean"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Connector Type</span>
              <select
                value={connectorType}
                onChange={(e) =>
                  setConnectorType(e.target.value as 'Type 2 (AC Wallbox)' | 'CCS2 (DC)')
                }
                className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-ocean"
              >
                <option value="Type 2 (AC Wallbox)">Type 2 (AC Wallbox)</option>
                <option value="CCS2 (DC)">CCS2 (DC)</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Power Rating (kW)
              </span>
              <input
                type="text"
                value={powerRating}
                onChange={(e) => setPowerRating(e.target.value)}
                className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT px-3 py-2 text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-ocean"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Parking Access Rules
            </span>
            <input
              type="text"
              value={accessRules}
              onChange={(e) => setAccessRules(e.target.value)}
              className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-ocean"
            />
          </label>

          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-light-on-surface">
              Charger &amp; Bay Photos
            </span>
            <div className="grid grid-cols-3 gap-3">
              <SafeImage
                src={IMAGES.indiranagar}
                alt="Driveway charger photo"
                fallbackLabel="Bay B2"
                className="h-24 w-full object-cover rounded-DEFAULT border border-border-subtle"
              />
              <SafeImage
                src={IMAGES.koramangala}
                alt="Bay signage photo"
                fallbackLabel="Signage"
                className="h-24 w-full object-cover rounded-DEFAULT border border-border-subtle"
              />
              {extraPhotoAdded ? (
                <SafeImage
                  src={IMAGES.hsr}
                  alt="Added meter photo"
                  fallbackLabel="Meter View"
                  className="h-24 w-full object-cover rounded-DEFAULT border border-border-subtle"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setExtraPhotoAdded(true);
                    onShowToast('Bay photo added to listing');
                  }}
                  className="h-24 rounded-DEFAULT border border-dashed border-border-subtle hover:border-ocean flex flex-col items-center justify-center gap-1 text-light-on-surface-variant transition-colors"
                >
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    add_a_photo
                  </span>
                  <span className="font-label text-label-sm">Add Photo</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-3 border-t border-border-subtle">
            <div className="flex items-center justify-between gap-2">
              <span className="font-title text-title-md text-light-on-surface">
                Weekly Availability Slot Builder
              </span>
              <span className="text-body-sm text-light-on-surface-variant">
                Click to toggle Open vs Blocked
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-7 gap-2 text-center">
              {weeklySlots.map((slot) => (
                <button
                  key={slot.day}
                  type="button"
                  onClick={() => onToggleWeeklySlot(slot.day)}
                  className={
                    slot.open
                      ? 'p-2 rounded-DEFAULT border border-light-primary bg-emerald-container text-on-emerald-container flex flex-col gap-0.5 transition-colors'
                      : 'p-2 rounded-DEFAULT border border-border-subtle bg-light-surface-container text-light-on-surface-variant flex flex-col gap-0.5 transition-colors'
                  }
                >
                  <span className="font-label text-label-md">{slot.day}</span>
                  <span className="font-mono text-label-sm">{slot.hours}</span>
                  <span className="font-label text-label-sm">
                    {slot.open ? 'Open' : 'Blocked'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Smart Pricing Studio */}
        <aside className="lg:col-span-5 bg-light-surface border border-border-subtle rounded-md p-6 shadow-sm flex flex-col gap-5 sticky top-24">
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-border-subtle">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Smart Pricing Studio
              </h2>
              <p className="text-body-sm text-light-on-surface-variant">
                Dynamic ₹/kWh guidance for Indiranagar
              </p>
            </div>
            <span className="font-label text-label-md text-light-secondary whitespace-nowrap">
              Rate Guidance
            </span>
          </div>

          <div className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT p-4 flex items-center justify-between gap-3">
            <div>
              <span className="font-label text-label-md text-light-on-surface-variant block">
                Recommended Rate
              </span>
              <span className="font-display text-display-lg text-light-on-surface tabular-nums">
                ₹{recommendedRate}/kWh
              </span>
            </div>
            <span className="font-mono text-mono-md text-light-primary whitespace-nowrap tabular-nums">
              +12% est. earnings
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between bg-light-surface-container-low border border-border-subtle rounded-DEFAULT p-3.5 gap-3">
              <div>
                <span className="font-label text-label-md text-light-on-surface block">
                  Evening Peak-Hour Boost (6–9 PM)
                </span>
                <span className="text-body-sm text-light-on-surface-variant">
                  Adds +₹2/kWh during commute demand
                </span>
              </div>
              <input
                type="checkbox"
                checked={peakBoost}
                onChange={(e) => setPeakBoost(e.target.checked)}
                className="w-5 h-5 rounded-sm text-light-primary focus:ring-emerald border-border-subtle cursor-pointer"
              />
            </div>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface">
                  Local Neighbourhood Demand
                </span>
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                  {demandLabel} ({demandPct}%)
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={demandLevel}
                onChange={(e) => setDemandLevel(Number(e.target.value))}
                className="w-full accent-ocean cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface">
                  Nearby Supply Density
                </span>
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                  {supplyLevel} chargers / km²
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={supplyLevel}
                onChange={(e) => setSupplyLevel(Number(e.target.value))}
                className="w-full accent-ocean cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface">
                  Charger Capacity (kW)
                </span>
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                  {capacityKw === 7 ? '7.4' : capacityKw} kW
                </span>
              </div>
              <input
                type="range"
                min={3}
                max={30}
                value={capacityKw}
                onChange={(e) => setCapacityKw(Number(e.target.value))}
                className="w-full accent-ocean cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-1.5 pt-2 border-t border-border-subtle">
              <span className="font-label text-label-md text-light-on-surface">
                Owner Minimum Acceptable Price Floor (₹/kWh)
              </span>
              <input
                type="number"
                value={priceFloor}
                min={10}
                max={30}
                onChange={(e) => setPriceFloor(parseInt(e.target.value, 10) || 10)}
                className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT px-3.5 py-2 font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus:border-ocean"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={() => onApplyRate(recommendedRate)}
            className="w-full inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-emerald text-light-on-primary px-5 py-3 rounded-DEFAULT font-label text-label-lg transition-colors"
          >
            <span>Apply Rate (₹{recommendedRate}/kWh)</span>
          </button>

          <details className="border-t border-border-subtle pt-3 text-body-sm text-light-on-surface-variant">
            <summary className="font-label text-label-md text-light-on-surface cursor-pointer select-none">
              How recommended rate is calculated
            </summary>
            <p className="mt-2">
              Combines BESCOM domestic slab baseline (₹8.20/kWh) + local demand index + peak-hour multiplier, clamped above your price floor.
            </p>
          </details>
        </aside>
      </div>
    </section>
  );
}
