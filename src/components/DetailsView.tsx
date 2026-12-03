import { useState } from 'react';
import type { Charger, TimeSlot, ViewId } from '../types';
import { SafeImage } from './SafeImage';
import { JourneyBar } from './JourneyBar';

interface DetailsViewProps {
  charger: Charger;
  timeSlots: TimeSlot[];
  selectedSlotId: string;
  onSelectSlot: (slotId: string) => void;
  onBack: () => void;
  onNavigate: (view: ViewId) => void;
  onConfirmBooking: (totalPayable: number, slotSummary: string) => void;
}

const VEHICLES = [
  { label: 'Tata Nexon EV', connector: 'Type 2' as const },
  { label: 'MG ZS EV', connector: 'Type 2' as const },
  { label: 'Hyundai Ioniq 5', connector: 'CCS2' as const },
  { label: 'BYD Atto 3', connector: 'Type 2' as const },
];

export function DetailsView({
  charger,
  timeSlots,
  selectedSlotId,
  onSelectSlot,
  onBack,
  onNavigate,
  onConfirmBooking,
}: DetailsViewProps) {
  const [selectedVehicleLabel, setSelectedVehicleLabel] = useState(
    charger.connector === 'CCS2' ? 'Hyundai Ioniq 5' : 'Tata Nexon EV'
  );

  const selectedVehicle =
    VEHICLES.find((v) => v.label === selectedVehicleLabel) || VEHICLES[0];
  const isCompatible = selectedVehicle.connector === charger.connector;

  const activeSlot =
    timeSlots.find((s) => s.id === selectedSlotId) ||
    timeSlots.find((s) => s.status === 'open') ||
    timeSlots[4];

  const estimatedKwh = Math.min(charger.kw * activeSlot.hours, 30);
  const energyCost = estimatedKwh * charger.price;
  const bookingFee = 18;
  const totalPayable = energyCost + bookingFee;

  return (
    <section className="flex-1 max-w-[1280px] w-full mx-auto px-4 lg:px-6 py-10 flex flex-col gap-8 animate-reveal">
      <div className="flex items-center gap-2 text-body-sm text-light-on-surface-variant">
        <button
          type="button"
          onClick={onBack}
          className="hover:text-light-secondary inline-flex items-center gap-1 transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Bengaluru results</span>
        </button>
        <span>/</span>
        <span className="text-light-on-surface font-label truncate">{charger.title}</span>
      </div>

      <JourneyBar currentStep={3} onNavigate={onNavigate} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div className="bg-light-surface border border-border-subtle rounded-md overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <SafeImage
                src={charger.img}
                alt={charger.title}
                fallbackLabel={charger.neighbourhood}
                className="md:col-span-5 w-full h-56 md:h-full object-cover"
              />
              <div className="md:col-span-7 p-6 flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-label-md font-label text-light-on-surface-variant">
                    <span className="inline-flex items-center gap-1 text-light-primary">
                      <span
                        className="material-symbols-outlined text-[15px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                        aria-hidden="true"
                      >
                        verified_user
                      </span>
                      <span>Verified Host</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{charger.access}</span>
                  </div>
                  <h1 className="font-headline text-headline-lg text-light-on-surface">
                    {charger.title}
                  </h1>
                  <p className="text-body-md text-light-on-surface-variant">{charger.address}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border-subtle">
                  <div>
                    <span className="text-label-sm text-light-on-surface-variant block">
                      Power &amp; Port
                    </span>
                    <span className="font-mono text-mono-md text-light-secondary mt-1 block">
                      {charger.kw} kW {charger.connector}
                    </span>
                  </div>
                  <div>
                    <span className="text-label-sm text-light-on-surface-variant block">
                      Energy Rate
                    </span>
                    <span className="font-headline text-headline-md text-light-on-surface tabular-nums mt-0.5 block">
                      ₹{charger.price}/kWh
                    </span>
                  </div>
                  <div>
                    <span className="text-label-sm text-light-on-surface-variant block">Host</span>
                    <div className="flex items-center gap-2 mt-1">
                      <SafeImage
                        src={charger.hostAvatar}
                        alt={charger.host}
                        className="w-6 h-6 rounded-full object-cover shrink-0"
                      />
                      <span className="font-label text-label-md text-light-on-surface">
                        {charger.host}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Time-Slot Availability Calendar */}
          <div className="bg-light-surface border border-border-subtle rounded-md p-6 shadow-sm flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Time-Slot Availability Calendar
                </h2>
                <p className="text-body-sm text-light-on-surface-variant">
                  Select a contiguous open window.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-label-md">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-emerald-container border border-light-primary" />
                  Open
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-ocean-container border border-ocean" />
                  Reserved
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-amber-container border border-amber" />
                  In-Use
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-light-surface-container border border-border-subtle" />
                  Blocked
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {timeSlots.map((slot) => {
                const isSelected = slot.id === activeSlot.id;
                if (slot.status === 'blocked') {
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled
                      className="p-3 rounded-DEFAULT border border-border-subtle bg-light-surface-container text-left cursor-not-allowed"
                    >
                      <span className="font-mono text-mono-md text-light-on-surface-variant block">
                        {slot.label}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {slot.statusText}
                      </span>
                    </button>
                  );
                }
                if (slot.status === 'reserved') {
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled
                      className="p-3 rounded-DEFAULT border border-ocean bg-ocean-container text-left cursor-not-allowed"
                    >
                      <span className="font-mono text-mono-md text-on-ocean-container block">
                        {slot.label}
                      </span>
                      <span className="font-label text-label-sm text-on-ocean-container">
                        {slot.statusText}
                      </span>
                    </button>
                  );
                }
                if (slot.status === 'in_use') {
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled
                      className="p-3 rounded-DEFAULT border border-amber bg-amber-container text-left cursor-not-allowed"
                    >
                      <span className="font-mono text-mono-md text-on-amber-container block">
                        {slot.label}
                      </span>
                      <span className="font-label text-label-sm text-on-amber-container">
                        {slot.statusText}
                      </span>
                    </button>
                  );
                }
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => onSelectSlot(slot.id)}
                    className={
                      isSelected
                        ? 'p-3 rounded-DEFAULT border border-light-primary ring-1 ring-light-primary bg-emerald-container text-left transition-colors'
                        : 'p-3 rounded-DEFAULT border border-light-primary bg-light-surface-container-low hover:bg-emerald-container text-left transition-colors'
                    }
                  >
                    <span
                      className={`font-mono text-mono-md block ${
                        isSelected ? 'text-on-emerald-container' : 'text-light-on-surface'
                      }`}
                    >
                      {slot.label}
                    </span>
                    <span
                      className={`font-label text-label-sm ${
                        isSelected ? 'text-on-emerald-container' : 'text-light-primary'
                      }`}
                    >
                      {isSelected ? 'Selected · Open' : 'Open'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Booking Summary Checkout Sidebar */}
        <aside className="lg:col-span-4 bg-light-surface border border-border-subtle rounded-md p-6 shadow-sm flex flex-col gap-5 sticky top-24">
          <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Booking Summary
            </h2>
            <span className="font-mono text-mono-md text-light-secondary tabular-nums">
              ₹{charger.price}/kWh
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <div className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT p-3.5">
              <span className="font-label text-label-sm text-light-on-surface-variant block">
                Selected Window
              </span>
              <span className="font-mono text-mono-md text-light-on-surface">
                {activeSlot.summaryLabel}
              </span>
            </div>
            <div className="bg-light-surface-container-low border border-border-subtle rounded-DEFAULT p-3.5 flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <label className="font-label text-label-sm text-light-on-surface-variant block">
                  Vehicle Connector
                </label>
                <select
                  value={selectedVehicleLabel}
                  onChange={(e) => setSelectedVehicleLabel(e.target.value)}
                  className="mt-0.5 w-full bg-light-surface border border-border-subtle rounded-sm px-2 py-1 font-label text-label-md text-light-on-surface focus:outline-none focus:border-ocean"
                >
                  {VEHICLES.map((v) => (
                    <option key={v.label} value={v.label}>
                      {v.label} · {v.connector}
                    </option>
                  ))}
                </select>
              </div>
              <span
                className={`font-label text-label-md whitespace-nowrap shrink-0 ${
                  isCompatible ? 'text-light-primary' : 'text-on-amber-container'
                }`}
              >
                {isCompatible ? 'Compatible ✓' : 'Adapter Needed'}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-3 border-t border-border-subtle text-body-md">
            <div className="flex items-center justify-between">
              <span className="text-light-on-surface-variant">
                Energy Estimate (<span className="tabular-nums">{estimatedKwh.toFixed(1)}</span> kWh)
              </span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                ₹{energyCost.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-light-on-surface-variant">
                Disclosed Booking Fee (incl. GST)
              </span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                ₹{bookingFee.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
              <span className="font-title text-title-md text-light-on-surface">Total Payable</span>
              <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                ₹{totalPayable.toFixed(2)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onConfirmBooking(totalPayable, activeSlot.summaryLabel)}
            className="w-full inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-emerald text-light-on-primary px-5 py-3 rounded-DEFAULT font-label text-label-lg transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              lock
            </span>
            <span>Confirm &amp; Pay ₹{totalPayable.toFixed(2)}</span>
          </button>

          <details className="border-t border-border-subtle pt-3 text-body-sm text-light-on-surface-variant">
            <summary className="font-label text-label-md text-light-on-surface cursor-pointer select-none">
              Tariff &amp; auto-refund policy
            </summary>
            <p className="mt-2">
              Unused kWh is automatically refunded to your UPI handle within 5 minutes of unplugging.
            </p>
          </details>
        </aside>
      </div>
    </section>
  );
}
