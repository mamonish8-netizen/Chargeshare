export type ViewId =
  | 'overview'
  | 'discover'
  | 'details'
  | 'session'
  | 'owner'
  | 'trust'
  | 'payments';

export type UserRole = 'Driver' | 'Owner' | 'Ops';
export type NavTarget = ViewId | 'roadmap';

export interface Charger {
  id: string;
  title: string;
  neighbourhood: string;
  distanceKm: number;
  distance: string;
  access: string;
  address: string;
  kw: number;
  connector: 'Type 2' | 'CCS2';
  price: number;
  rating: number;
  match: number;
  host: string;
  hostAvatar: string;
  img: string;
  pinPosition: { top: string; left: string };
}

export interface TimeSlot {
  id: string;
  label: string;
  summaryLabel: string;
  hours: number;
  status: 'open' | 'reserved' | 'in_use' | 'blocked';
  statusText: string;
}

export interface RankingWeights {
  distance: number;
  price: number;
  speed: number;
  trust: number;
  showMatch: boolean;
}

export interface WeeklySlot {
  day: string;
  hours: string;
  open: boolean;
}

export interface LedgerEntry {
  id: string;
  driverPayment: number;
  platformFeeGst: number;
  ownerNetPayout: number;
  paymentMethod: string;
  status: string;
  isNew?: boolean;
}

export interface IncidentCase {
  id: string;
  sessionAndNeighbourhood: string;
  issueSummary: string;
  status: 'Open Review' | 'Escalated' | 'Resolved ✓';
  timeline: string[];
  auditLog: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  unread: boolean;
}

export interface SupplyDemandItem {
  neighbourhood: string;
  availableKwh: number;
  demandKwh: number;
  availablePct: number;
  demandPct: number;
}

export interface FunnelStage {
  stage: string;
  count: number;
  pctLabel: string;
  widthPct: number;
  barColorClass: string;
  textColorClass?: string;
}

export interface RoadmapPhase {
  phase: string;
  status: string;
  title: string;
  description: string;
  badgeStyle: 'emerald' | 'ocean' | 'neutral';
  borderHighlight?: boolean;
}
