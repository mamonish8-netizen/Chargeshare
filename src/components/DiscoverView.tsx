import { useEffect, useMemo, useState } from 'react';
import type { Charger, RankingWeights, ViewId } from '../types';
import { SafeImage } from './SafeImage';
import { JourneyBar } from './JourneyBar';

interface DiscoverViewProps {
  chargers: Charger[];
  selectedChargerId: string;
  initialSearchLoc?: string;
  onSelectPin: (id: string) => void;
  onOpenCharger: (id: string) => void;
  onNavigate: (view: ViewId) => void;
  onShowToast: (msg: string) => void;
}

const NEIGHBOURHOOD_TABS = ['All', 'Indiranagar', 'Koramangala', 'HSR Layout', 'Whitefield'] as const;

const DEFAULT_WEIGHTS: RankingWeights = {
  distance: 85,
  price: 70,
  speed: 60,
  trust: 90,
  showMatch: true,
};

const TIME_WINDOWS = [
  'Today · 6:00 PM – 8:00 PM',
  'Today · 8:30 PM – 10:30 PM',
  'Tonight · 10:30 PM – 11:30 PM',
  'Tomorrow · 9:00 AM – 11:00 AM',
];

export function DiscoverView({
  chargers,
  selectedChargerId,
  initialSearchLoc = '',
  onSelectPin,
  onOpenCharger,
  onNavigate,
  onShowToast,
}: DiscoverViewProps) {
  const [searchLoc, setSearchLoc] = useState(initialSearchLoc);
  const [searchWindow, setSearchWindow] = useState(TIME_WINDOWS[0]);
  const [connectorFilter, setConnectorFilter] = useState<'all' | 'Type 2' | 'CCS2'>('all');
  const [minKw, setMinKw] = useState<number>(0);
  const [maxPriceInput, setMaxPriceInput] = useState<string>('25');

  const [weights, setWeights] = useState<RankingWeights>(DEFAULT_WEIGHTS);

  useEffect(() => {
    setSearchLoc(initialSearchLoc);
  }, [initialSearchLoc]);

  const parsedMaxPrice = maxPriceInput.trim() === '' ? 99 : Number(maxPriceInput);
  const hasActiveFilters =
    searchLoc.trim() !== '' ||
    connectorFilter !== 'all' ||
    minKw > 0 ||
    (maxPriceInput.trim() !== '' && parsedMaxPrice < 25);

  const scoredAndFilteredChargers = useMemo(() => {
    const query = searchLoc.trim().toLowerCase();
    const totalWeight =
      weights.distance + weights.price + weights.speed + weights.trust || 1;

    return chargers
      .map((c) => {
        const distScore = Math.max(10, 100 - (c.distanceKm - 0.8) * 20);
        const priceScore = Math.max(15, 100 - (c.price - 15) * 14);
        const speedScore = Math.min(100, Math.max(20, (c.kw / 30) * 100));
        const trustScore = Math.min(100, Math.max(30, (c.rating - 4.5) * 200));

        const weighted =
          (distScore * weights.distance +
            priceScore * weights.price +
            speedScore * weights.speed +
            trustScore * weights.trust) /
          totalWeight;

        const dynamicMatch = Math.max(62, Math.min(99, Math.round(weighted)));

        return { ...c, dynamicMatch };
      })
      .filter((c) => {
        const matchesConnector = connectorFilter === 'all' || c.connector === connectorFilter;
        const matchesKw = c.kw >= minKw;
        const matchesPrice = c.price <= parsedMaxPrice;
        const matchesLoc =
          !query ||
          query === 'bengaluru' ||
          query === 'bangalore' ||
          c.title.toLowerCase().includes(query) ||
          c.neighbourhood.toLowerCase().includes(query) ||
          c.address.toLowerCase().includes(query) ||
          c.access.toLowerCase().includes(query);
        return matchesConnector && matchesKw && matchesPrice && matchesLoc;
      })
      .sort((a, b) => (weights.showMatch ? b.dynamicMatch - a.dynamicMatch : 0));
  }, [chargers, connectorFilter, minKw, parsedMaxPrice, searchLoc, weights]);

  const selectedCharger =
    scoredAndFilteredChargers.find((c) => c.id === selectedChargerId) ||
    scoredAndFilteredChargers[0] ||
    chargers.find((c) => c.id === selectedChargerId) ||
    chargers[0];

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const count = scoredAndFilteredChargers.length;
    onShowToast(
      count === 0
        ? 'No slots match your current filters'
        : `Showing ${count} open ${count === 1 ? 'slot' : 'slots'} for ${searchWindow}`
    );
  }

  function handleResetFilters() {
    setSearchLoc('');
    setSearchWindow(TIME_WINDOWS[0]);
    setConnectorFilter('all');
    setMinKw(0);
    setMaxPriceInput('25');
    onShowToast('Filters reset to all Bengaluru chargers');
  }

  function handleResetWeights() {
    setWeights(DEFAULT_WEIGHTS);
    onShowToast('Ranking weights reset to defaults');
  }

  return (
    <section className="flex-1 max-w-[1280px] w-full mx-auto px-4 lg:px-6 py-10 flex flex-col gap-8 animate-reveal">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Turn idle private chargers into a shared network
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Book verified residential &amp; apartment EV chargers across Bengaluru.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start md:self-auto text-light-on-surface-variant font-label text-label-md whitespace-nowrap">
            <span
              className="material-symbols-outlined text-[16px] text-light-secondary"
              aria-hidden="true"
            >
              schedule
            </span>
            <span>Bookable only during owner-opened time slots</span>
          </span>
        </div>

        {/* 5-Step Journey Bar */}
        <JourneyBar currentStep={2} onNavigate={onNavigate} />

        {/* Hero Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          className="bg-light-surface border border-border-subtle rounded-md p-5 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
        >
          <label className="lg:col-span-3 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">Location</span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined text-[18px] text-slate-subtle absolute left-3 pointer-events-none"
                aria-hidden="true"
              >
                location_on
              </span>
              <input
                type="text"
                value={searchLoc}
                onChange={(e) => setSearchLoc(e.target.value)}
                placeholder="All Bengaluru (Indiranagar, HSR...)"
                className="w-full bg-light-surface-container-low border border-border-subtle rounded-DEFAULT pl-9 pr-8 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-ocean focus:ring-1 focus:ring-ocean"
              />
              {searchLoc && (
                <button
                  type="button"
                  onClick={() => setSearchLoc('')}
                  aria-label="Clear location search"
                  className="absolute right-2.5 text-slate-subtle hover:text-light-on-surface"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    close
                  </span>
                </button>
              )}
            </div>
          </label>

          <label className="lg:col-span-3 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Date &amp; Time Window
            </span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined text-[18px] text-slate-subtle absolute left-3 pointer-events-none"
                aria-hidden="true"
              >
                calendar_today
              </span>
              <select
                value={searchWindow}
                onChange={(e) => setSearchWindow(e.target.value)}
                className="w-full bg-light-surface-container-low border border-border-subtle rounded-DEFAULT pl-9 pr-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-ocean focus:ring-1 focus:ring-ocean"
              >
                {TIME_WINDOWS.map((win) => (
                  <option key={win} value={win}>
                    {win}
                  </option>
                ))}
              </select>
            </div>
          </label>

          <label className="lg:col-span-2 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">Connector</span>
            <select
              value={connectorFilter}
              onChange={(e) => setConnectorFilter(e.target.value as 'all' | 'Type 2' | 'CCS2')}
              className="w-full bg-light-surface-container-low border border-border-subtle rounded-DEFAULT px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-ocean focus:ring-1 focus:ring-ocean"
            >
              <option value="all">All Connectors</option>
              <option value="Type 2">Type 2 (AC)</option>
              <option value="CCS2">CCS2 (DC Fast)</option>
            </select>
          </label>

          <label className="lg:col-span-1 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">Min kW</span>
            <select
              value={minKw}
              onChange={(e) => setMinKw(parseFloat(e.target.value) || 0)}
              className="w-full bg-light-surface-container-low border border-border-subtle rounded-DEFAULT px-2.5 py-2 text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-ocean focus:ring-1 focus:ring-ocean"
            >
              <option value={0}>Any</option>
              <option value={7.4}>7.4+</option>
              <option value={22}>22+</option>
            </select>
          </label>

          <label className="lg:col-span-1 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">Max ₹</span>
            <input
              type="number"
              value={maxPriceInput}
              min={10}
              max={40}
              onChange={(e) => setMaxPriceInput(e.target.value)}
              className="w-full bg-light-surface-container-low border border-border-subtle rounded-DEFAULT px-3 py-2 text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-ocean focus:ring-1 focus:ring-ocean"
            />
          </label>

          <div className="lg:col-span-2 flex items-center gap-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-light-primary hover:bg-emerald text-light-on-primary px-4 py-2 rounded-DEFAULT font-label text-label-lg transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                search
              </span>
              <span>Search Slots</span>
            </button>
          </div>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Ranking Weights Sidebar */}
        <aside className="lg:col-span-3 bg-light-surface border border-border-subtle rounded-md p-6 flex flex-col gap-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-border-subtle">
            <div>
              <h2 className="font-title text-title-md text-light-on-surface">Ranking Weights</h2>
              <p className="text-body-sm text-light-on-surface-variant">Tune your Smart Match</p>
            </div>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={weights.showMatch}
                onChange={(e) => setWeights((prev) => ({ ...prev, showMatch: e.target.checked }))}
                className="rounded-sm text-light-primary focus:ring-emerald border-border-subtle cursor-pointer"
              />
              <span className="font-label text-label-md text-on-emerald-container">Match %</span>
            </label>
          </div>

          <div className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface">Distance</span>
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                  {weights.distance}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={weights.distance}
                onChange={(e) =>
                  setWeights((prev) => ({ ...prev, distance: Number(e.target.value) }))
                }
                className="w-full accent-ocean cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface">Price (₹/kWh)</span>
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                  {weights.price}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={weights.price}
                onChange={(e) =>
                  setWeights((prev) => ({ ...prev, price: Number(e.target.value) }))
                }
                className="w-full accent-ocean cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface">
                  Charging Speed (kW)
                </span>
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                  {weights.speed}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={weights.speed}
                onChange={(e) =>
                  setWeights((prev) => ({ ...prev, speed: Number(e.target.value) }))
                }
                className="w-full accent-ocean cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface">Trust Rating</span>
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                  {weights.trust}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={weights.trust}
                onChange={(e) =>
                  setWeights((prev) => ({ ...prev, trust: Number(e.target.value) }))
                }
                className="w-full accent-ocean cursor-pointer"
              />
            </label>
          </div>

          <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleResetWeights}
              className="text-label-md font-label text-light-secondary hover:underline"
            >
              Reset Weights
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-label-md font-label text-light-primary hover:underline"
              >
                Reset Filters
              </button>
            )}
          </div>
        </aside>

        {/* Charger List & Live Map */}
        <div className="lg:col-span-9 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-7 flex flex-col gap-4">
            {/* Neighbourhood Quick Filter Bar */}
            <div className="bg-light-surface border border-border-subtle rounded-md p-2 flex flex-wrap items-center gap-1.5 shadow-sm">
              {NEIGHBOURHOOD_TABS.map((area) => {
                const isActive =
                  area === 'All'
                    ? searchLoc.trim() === ''
                    : searchLoc.trim().toLowerCase() === area.toLowerCase();
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setSearchLoc(area === 'All' ? '' : area)}
                    className={
                      isActive
                        ? 'px-3 py-1.5 rounded-DEFAULT bg-ocean-container text-on-ocean-container font-label text-label-md whitespace-nowrap transition-colors'
                        : 'px-3 py-1.5 rounded-DEFAULT text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low font-label text-label-md whitespace-nowrap transition-colors'
                    }
                  >
                    {area}
                  </button>
                );
              })}
            </div>

            {scoredAndFilteredChargers.length === 0 ? (
              <div className="bg-light-surface border border-border-subtle rounded-md p-8 text-center flex flex-col items-center gap-3 shadow-sm">
                <span className="material-symbols-outlined text-[32px] text-slate-subtle" aria-hidden="true">
                  ev_station
                </span>
                <div>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    No matching charger slots found
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant mt-1">
                    Try clearing your location query, increasing max ₹/kWh, or choosing All Connectors.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="bg-light-primary hover:bg-emerald text-light-on-primary px-4 py-2 rounded-DEFAULT font-label text-label-md transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              scoredAndFilteredChargers.map((c) => {
                const isFeatured = c.id === selectedCharger.id;
                return (
                  <article
                    key={c.id}
                    onClick={() => onSelectPin(c.id)}
                    className={`${
                      isFeatured
                        ? 'border-light-primary ring-1 ring-light-primary/30'
                        : 'border-border-subtle hover:border-ocean'
                    } bg-light-surface border rounded-md p-5 hover-lift flex flex-col sm:flex-row gap-4 cursor-pointer`}
                  >
                    <SafeImage
                      src={c.img}
                      alt={c.title}
                      fallbackLabel={c.neighbourhood}
                      className="w-full sm:w-36 h-32 object-cover rounded-DEFAULT shrink-0 border border-border-subtle"
                    />
                    <div className="flex-1 flex flex-col justify-between gap-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-title text-label-lg text-light-on-surface">{c.title}</h3>
                          <p className="text-body-sm text-light-on-surface-variant">
                            {c.distance} · {c.access} · {c.rating.toFixed(1)}★
                          </p>
                        </div>
                        {weights.showMatch && (
                          <span
                            className={`font-mono text-mono-md tabular-nums shrink-0 ${
                              isFeatured ? 'text-light-primary' : 'text-light-secondary'
                            }`}
                          >
                            {c.dynamicMatch}% Match
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-border-subtle">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="font-mono text-mono-md text-light-secondary whitespace-nowrap">
                            {c.kw} kW · {c.connector}
                          </span>
                          <span className="text-border-subtle" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-title text-title-md text-light-on-surface tabular-nums whitespace-nowrap">
                            ₹{c.price}/kWh
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenCharger(c.id);
                          }}
                          className={
                            isFeatured
                              ? 'bg-light-primary hover:bg-emerald text-light-on-primary px-4 py-1.5 rounded-DEFAULT font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150'
                              : 'bg-light-surface-container-low hover:bg-light-surface-container text-light-on-surface border border-border-subtle px-4 py-1.5 rounded-DEFAULT font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150'
                          }
                        >
                          {isFeatured ? 'Book Slot' : 'Select'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>

          {/* Interactive Bengaluru Map Pin View */}
          <div className="xl:col-span-5 bg-light-surface border border-border-subtle rounded-md overflow-hidden shadow-sm sticky top-24">
            <div className="px-5 py-3.5 bg-light-surface-container border-b border-border-subtle flex items-center justify-between">
              <span className="font-title text-title-md text-light-on-surface">Bengaluru Live Map</span>
              <span className="font-label text-label-md text-light-primary tabular-nums">
                {scoredAndFilteredChargers.length}{' '}
                {scoredAndFilteredChargers.length === 1 ? 'slot' : 'slots'} open now
              </span>
            </div>

            <div className="relative h-[480px] bg-light-surface-container-low overflow-hidden">
              <svg viewBox="0 0 400 480" className="w-full h-full" aria-label="Bengaluru EV charger map">
                <rect width="400" height="480" fill="#E4EFFC" />
                {/* Subtle Bengaluru green parks & lakes */}
                <ellipse cx="105" cy="145" rx="34" ry="22" fill="#D4EDE1" opacity="0.8" />
                <ellipse cx="305" cy="285" rx="44" ry="24" fill="#CBE2FA" opacity="0.85" />
                <rect x="175" y="320" width="46" height="28" rx="8" fill="#D4EDE1" opacity="0.75" />
                {/* Major road grid */}
                <path
                  d="M0 90 L400 120 M0 230 L400 200 M0 350 L400 380 M90 0 L120 480 M240 0 L215 480 M340 0 L360 480"
                  stroke="#CEE0F5"
                  strokeWidth="6"
                  fill="none"
                />
                {/* Outer Ring Road arterial curve */}
                <path
                  d="M50 0 Q180 220 390 310"
                  stroke="#B8D0EC"
                  strokeWidth="10"
                  fill="none"
                />
                <circle
                  cx="170"
                  cy="180"
                  r="112"
                  fill="#0284C7"
                  fillOpacity="0.07"
                  stroke="#0284C7"
                  strokeOpacity="0.3"
                  strokeDasharray="4 4"
                />
                <text x="122" y="88" fill="#334155" fontSize="11" fontFamily="Lato" fontWeight="700" letterSpacing="0.6">
                  INDIRANAGAR
                </text>
                <text x="82" y="295" fill="#334155" fontSize="11" fontFamily="Lato" fontWeight="700" letterSpacing="0.6">
                  KORAMANGALA
                </text>
                <text x="195" y="405" fill="#334155" fontSize="11" fontFamily="Lato" fontWeight="700" letterSpacing="0.6">
                  HSR LAYOUT
                </text>
                <text x="282" y="155" fill="#334155" fontSize="11" fontFamily="Lato" fontWeight="700" letterSpacing="0.6">
                  WHITEFIELD
                </text>
              </svg>

              {chargers.map((c) => {
                const isSelected = c.id === selectedCharger.id;
                const isVisibleInFilter = scoredAndFilteredChargers.some((item) => item.id === c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSelectPin(c.id)}
                    style={{ top: c.pinPosition.top, left: c.pinPosition.left }}
                    className={`absolute px-2.5 py-1 rounded-full font-mono text-label-md shadow-md flex items-center gap-1 transition-transform ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary border-2 border-light-surface scale-105 z-10 ring-4 ring-emerald/25'
                        : 'bg-light-surface text-light-on-surface border border-ocean hover:scale-105'
                    } ${!isVisibleInFilter ? 'opacity-45' : ''}`}
                  >
                    <span>₹{c.price}</span>
                    <span className={isSelected ? '' : 'text-light-secondary'}>{c.kw}kW</span>
                  </button>
                );
              })}

              <div className="absolute bottom-3 left-3 right-3 bg-light-surface border border-border-subtle rounded-DEFAULT p-3.5 shadow-md flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-title text-label-lg text-light-on-surface truncate">
                    {selectedCharger.title}
                  </p>
                  <p className="text-body-sm text-light-on-surface-variant truncate">
                    {selectedCharger.distance} · {searchWindow}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenCharger(selectedCharger.id)}
                  className="bg-light-primary hover:bg-emerald text-light-on-primary px-3 py-1.5 rounded-DEFAULT font-label text-label-md shrink-0 transition-colors"
                >
                  Book
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
