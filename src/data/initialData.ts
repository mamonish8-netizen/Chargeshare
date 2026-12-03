import type {
  Charger,
  FunnelStage,
  IncidentCase,
  LedgerEntry,
  NotificationItem,
  RoadmapPhase,
  SupplyDemandItem,
  TimeSlot,
  WeeklySlot,
} from '../types';

export const IMAGES = {
  indiranagar:
    'https://lh3.googleusercontent.com/aida/ALJJyrApPEXbMMWe3U6PGChwZr7cjQWmNrzWzXoDf8JAm4C8X9DeIolIfWEpCKPNmHqAXNXe8FFPvMKgw2d7udvxWyJ_GGpYhzJ6cU8_uRnSrCua1oYwu5d-HiBSDGd_h4tRP9NiTX-8pbbF1xwpnR-TdW1BmHvXfrTFnwSl66aLdc1IGPjfwqfFPu6CMhULGYhLL7Z_6LDQg718iPqWdNiPIfjgazJoFoCgNirsftlovEswmPSwkYBe1gcuNGtL77V8',
  koramangala:
    'https://lh3.googleusercontent.com/aida/ALJJyrDFiyIyuYA86URzKSA-4wtM1oW_vmG8WhM8A-PiSUsWudkiZtbjaBvOVni-SkTDWxhsBVXIwZ1iuLjU-XZtitfOaMWUDvmNb5reeuTlu8TJscx_xmQ_CTjf8Fp-mXo8DjZMGf7uhujQoQFADZpw_ktHk9fiFj7DPFp9kb8y8m_3oZ53X-F7FThB_iLon0KUDLxFQeRCqpqlyfkRkRupKrBJuDdSQwL2HOhcMPL0ZQbzE2zyzC52Z4Lu20_qkt8',
  hsr:
    'https://lh3.googleusercontent.com/aida/ALJJyrDcxZb5qltUwrOyAXZs6Si5NdQ6Bqfclw771doh4fpVpVrd0kvHUWh4skdG3gVgwxT4_evXP57HpsI2xYYApIjReigJHFKbSqdS7NEeXmlfJBMBxxcFZubWWu8OAm2_5Xh2BTdSGRwL01lRLH5YcwEX8gCSLc1dLDUJPCkSSkGZC8dMoixgEpYn6WTLCcNwzJghPyd6mZE-YH0HKY6_A1QrOgMd7TULJlBZUIAzQIVCGnFLRVf5',
  whitefield:
    'https://lh3.googleusercontent.com/aida/ALJJyrCvjCdRQiyB4NiOuwO495v6oZ9C_6S2yyNNhJXh36opm3RGJPuAh0Z6G1w2HxmSSBWrpwaJ7XX0Wbe2o0cMBdpZP_lj_JC5Ztl795w_5wvR_ILx4A8KFicYbHDflJxkn1v3uCwg73hCYBSC_IUDOuyxG4l15ZiggFTINykUbL5O0h4tLi4Bc7PbgJhn6JMpLGHpF9QYe7tl48lJirMPaayl2T1edNzJTS8hM6VQQO1dbaTZUd9XZpjqBRpgF_o',
  hostAvatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrBmDo4EXhAjrurX5ZkMLxKS0eL4bXiL0K2VmL9W1kr27B8WG6_z1NrfRgvwSypQy_OA6k_UJNyd2bZse_fCwp_6AdVRaJxs7-71JHZQvZJdRqQYdKltzSZwpH1vGSkHnj-BR9iPNWvuXF-B-g6KVq6c3HkcLfwHCojUkadF66MaNRK61rlm5k_wZZ2SEpb8sngaHGsAxZh2gUVTb81ZdFnnVTMcSqMIj-apB6V2GFzWzdnMGRA',
  driverAvatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrBreP5BbkXebxoesg9P5gpLFbFfNtDX7WsmnP0p5LW9t98XzfTq0VAUROm3d6qLdzV1JEywROjSpZlygEekt3kXtPHn4t9wW3QnNrzHbjrDIMYJibN83JQgvAWP4yfAyGkXIQzyAVf1q-lpWmRUTkBeXeZcbHA5smZOD0kokQYxBhHNchMkINaQz4mimMOxGrf3y0oBdZaKfBxsASFvLLBYv2BqT5RMHBho5Y5zi60kFIE-Tp8019U',
};

export const INITIAL_CHARGERS: Charger[] = [
  {
    id: 'indiranagar-100ft',
    title: 'Indiranagar 100ft Rd Driveway',
    neighbourhood: 'Indiranagar',
    distanceKm: 0.8,
    distance: '0.8 km',
    access: 'Covered Driveway',
    address: '12th Main, HAL 2nd Stage, Indiranagar · 0.8 km away',
    kw: 7.4,
    connector: 'Type 2',
    price: 16,
    rating: 4.9,
    match: 96,
    host: 'Ananya R. · 4.9★',
    hostAvatar: IMAGES.hostAvatar,
    img: IMAGES.indiranagar,
    pinPosition: { top: '7rem', left: '8rem' },
  },
  {
    id: 'koramangala-4th',
    title: 'Koramangala 4th Block Stilt Bay',
    neighbourhood: 'Koramangala',
    distanceKm: 2.1,
    distance: '2.1 km',
    access: 'Gated Apartment',
    address: '80ft Road, Koramangala 4th Block · 2.1 km away',
    kw: 22,
    connector: 'Type 2',
    price: 18,
    rating: 4.8,
    match: 92,
    host: 'Vikram S. · 4.8★',
    hostAvatar: IMAGES.hostAvatar,
    img: IMAGES.koramangala,
    pinPosition: { top: '16rem', left: '6rem' },
  },
  {
    id: 'hsr-sector-2',
    title: 'HSR Sector 2 Villa Porch',
    neighbourhood: 'HSR Layout',
    distanceKm: 3.4,
    distance: '3.4 km',
    access: 'Open Porch',
    address: '19th Main, HSR Sector 2 · 3.4 km away',
    kw: 7.4,
    connector: 'Type 2',
    price: 15,
    rating: 4.7,
    match: 88,
    host: 'Meera K. · 4.7★',
    hostAvatar: IMAGES.hostAvatar,
    img: IMAGES.hsr,
    pinPosition: { top: '20rem', left: '13rem' },
  },
  {
    id: 'whitefield-palm',
    title: 'Whitefield Palm Meadows Hub',
    neighbourhood: 'Whitefield',
    distanceKm: 4.8,
    distance: '4.8 km',
    access: 'Community Bay',
    address: 'ITPL Main Rd, Whitefield · 4.8 km away',
    kw: 30,
    connector: 'CCS2',
    price: 20,
    rating: 4.9,
    match: 84,
    host: 'Arjun N. · 4.9★',
    hostAvatar: IMAGES.hostAvatar,
    img: IMAGES.whitefield,
    pinPosition: { top: '10rem', left: '16rem' },
  },
];

export const INITIAL_TIME_SLOTS: TimeSlot[] = [
  {
    id: 'slot-09',
    label: '09:00 – 11:00 AM',
    summaryLabel: '9:00 AM – 11:00 AM (2 hrs)',
    hours: 2,
    status: 'blocked',
    statusText: 'Blocked by Owner',
  },
  {
    id: 'slot-1130',
    label: '11:30 – 01:30 PM',
    summaryLabel: '11:30 AM – 1:30 PM (2 hrs)',
    hours: 2,
    status: 'reserved',
    statusText: 'Reserved',
  },
  {
    id: 'slot-14',
    label: '02:00 – 04:00 PM',
    summaryLabel: '2:00 PM – 4:00 PM (2 hrs)',
    hours: 2,
    status: 'in_use',
    statusText: 'In-Use Now',
  },
  {
    id: 'slot-16',
    label: '04:00 – 05:30 PM',
    summaryLabel: '4:00 PM – 5:30 PM (1.5 hrs)',
    hours: 1.5,
    status: 'blocked',
    statusText: 'Buffer / Blocked',
  },
  {
    id: 'slot-18',
    label: '06:00 – 08:00 PM',
    summaryLabel: '6:00 PM – 8:00 PM (2 hrs)',
    hours: 2,
    status: 'open',
    statusText: 'Open',
  },
  {
    id: 'slot-2030',
    label: '08:30 – 10:30 PM',
    summaryLabel: '8:30 PM – 10:30 PM (2 hrs)',
    hours: 2,
    status: 'open',
    statusText: 'Open',
  },
  {
    id: 'slot-2230',
    label: '10:30 – 11:30 PM',
    summaryLabel: '10:30 PM – 11:30 PM (1 hr)',
    hours: 1,
    status: 'open',
    statusText: 'Open',
  },
  {
    id: 'slot-2330',
    label: '11:30 – 06:00 AM',
    summaryLabel: '11:30 PM – 6:00 AM (6.5 hrs)',
    hours: 6.5,
    status: 'blocked',
    statusText: 'Owner Overnight',
  },
];

export const INITIAL_WEEKLY_SLOTS: WeeklySlot[] = [
  { day: 'Mon', hours: '10–4 PM', open: true },
  { day: 'Tue', hours: '10–4 PM', open: true },
  { day: 'Wed', hours: '10–4 PM', open: true },
  { day: 'Thu', hours: 'All Day', open: false },
  { day: 'Fri', hours: '6–10 PM', open: true },
  { day: 'Sat', hours: '12–8 PM', open: true },
  { day: 'Sun', hours: 'All Day', open: false },
];

export const INITIAL_LEDGER: LedgerEntry[] = [
  {
    id: 'CS-BLR-8841',
    driverPayment: 254.8,
    platformFeeGst: 21.24,
    ownerNetPayout: 233.56,
    paymentMethod: 'UPI Autopay (GPay)',
    status: 'Reconciled ✓',
  },
  {
    id: 'CS-BLR-8837',
    driverPayment: 412.0,
    platformFeeGst: 34.3,
    ownerNetPayout: 377.7,
    paymentMethod: 'PhonePe UPI',
    status: 'Reconciled ✓',
  },
  {
    id: 'CS-BLR-8829',
    driverPayment: 198.4,
    platformFeeGst: 16.5,
    ownerNetPayout: 181.9,
    paymentMethod: 'HDFC RuPay Card',
    status: 'Reconciled ✓',
  },
];

export const INITIAL_INCIDENTS: IncidentCase[] = [
  {
    id: 'INC-2049',
    sessionAndNeighbourhood: 'CS-BLR-8812 · Koramangala 4th Block',
    issueSummary: 'Gate security delayed entry by 12 mins',
    status: 'Open Review',
    timeline: [
      '05:58 PM — Driver arrived at Koramangala 4th Block main gate.',
      '06:04 PM — Security register lacked pre-approved visitor code.',
      '06:10 PM — Host Vikram S. verified entry over intercom; 12-min grace extension granted.',
    ],
    auditLog: 'Case INC-2049 opened 06:12 PM IST · Assigned to Bengaluru Ops Desk · Auto-grace +15m applied.',
  },
  {
    id: 'INC-2044',
    sessionAndNeighbourhood: 'CS-BLR-8790 · Whitefield ITPL',
    issueSummary: 'Driver overstayed slot by 25 mins',
    status: 'Escalated',
    timeline: [
      '03:30 PM — Booked window ended for CS-BLR-8790.',
      '03:40 PM — Automated WhatsApp & SMS bay-clear reminder sent.',
      '03:55 PM — Vehicle unplugged; ₹45 idle grace fee assessed for ops verification.',
    ],
    auditLog: 'Case INC-2044 escalated 03:56 PM IST · Pending human ops sign-off on idle bay fee.',
  },
  {
    id: 'INC-2038',
    sessionAndNeighbourhood: 'CS-BLR-8745 · HSR Layout Sector 2',
    issueSummary: 'kWh meter sync mismatch (0.4 kWh)',
    status: 'Resolved ✓',
    timeline: [
      '01:15 PM — Session ended with 11.4 kWh vehicle telemetry vs 11.8 kWh smart plug log.',
      '01:18 PM — Ops reconciled difference using OCPP calibrated meter reading.',
      '01:22 PM — ₹6.00 refunded automatically to driver UPI handle.',
    ],
    auditLog: 'Case INC-2038 resolved 01:22 PM IST · Calibration ticket closed · Driver refund UTR904812.',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Slot Ready · Indiranagar 100ft Rd',
    description: 'Smart Lock PIN #4829 active for 6:00 PM – 8:00 PM.',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'UPI Settlement Complete',
    description: '₹233.56 settled for CS-BLR-8841.',
    unread: true,
  },
];

export const SUPPLY_DEMAND_DATA: SupplyDemandItem[] = [
  {
    neighbourhood: 'Indiranagar',
    availableKwh: 420,
    demandKwh: 480,
    availablePct: 78,
    demandPct: 90,
  },
  {
    neighbourhood: 'Koramangala',
    availableKwh: 390,
    demandKwh: 410,
    availablePct: 72,
    demandPct: 76,
  },
  {
    neighbourhood: 'HSR Layout',
    availableKwh: 310,
    demandKwh: 285,
    availablePct: 62,
    demandPct: 56,
  },
  {
    neighbourhood: 'Whitefield',
    availableKwh: 510,
    demandKwh: 540,
    availablePct: 88,
    demandPct: 95,
  },
];

export const FUNNEL_STAGES: FunnelStage[] = [
  {
    stage: '1. Browsing',
    count: 12400,
    pctLabel: '100%',
    widthPct: 100,
    barColorClass: 'bg-ocean',
  },
  {
    stage: '2. Started',
    count: 6820,
    pctLabel: '55%',
    widthPct: 55,
    barColorClass: 'bg-ocean',
  },
  {
    stage: '3. Booked',
    count: 3940,
    pctLabel: '32%',
    widthPct: 32,
    barColorClass: 'bg-electric',
  },
  {
    stage: '4. Charging',
    count: 3740,
    pctLabel: '30%',
    widthPct: 30,
    barColorClass: 'bg-emerald',
  },
  {
    stage: '5. Completed',
    count: 3610,
    pctLabel: '29%',
    widthPct: 29,
    barColorClass: 'bg-light-primary',
    textColorClass: 'text-light-primary',
  },
  {
    stage: '6. Cancelled',
    count: 130,
    pctLabel: '1.0%',
    widthPct: 3,
    barColorClass: 'bg-light-error',
    textColorClass: 'text-light-error',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 1',
    status: 'Shipped',
    title: 'MVP Marketplace',
    description: 'Owner slot calendar, Type 2 / CCS2 search, and instant UPI settlement.',
    badgeStyle: 'emerald',
  },
  {
    phase: 'Phase 2',
    status: 'Active',
    title: 'Trust & Safety',
    description: 'Site verification, Bayesian risk flags, and two-way driver-host reviews.',
    badgeStyle: 'ocean',
    borderHighlight: true,
  },
  {
    phase: 'Phase 3',
    status: 'Q3 Planned',
    title: 'Intelligence',
    description: 'Dynamic ₹/kWh rate studio, BESCOM off-peak sync, and smart match weights.',
    badgeStyle: 'neutral',
  },
  {
    phase: 'Phase 4',
    status: 'Q4 Horizon',
    title: 'Scale & RWA Fleets',
    description: 'Multi-bay apartment RWA billing and automated OCPP 2.0.1 hardware bridge.',
    badgeStyle: 'neutral',
  },
];
