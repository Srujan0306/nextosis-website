export interface PlatformTabItem {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  url: string;
  tone: 'teal' | 'violet' | 'info' | 'success' | 'warning';
}

/**
 * Product card mini preview metadata mapped strictly to real existing screenshots.
 */
export const PRODUCT_PREVIEW_MAP: Record<
  string,
  {
    tone: 'teal' | 'violet' | 'info' | 'success' | 'warning';
    image: string;
    alt: string;
  }
> = {
  'nextosis-clinic': {
    tone: 'teal',
    image: '/img/hero/doctor.webp',
    alt: 'Nextosis Clinic Doctor Desk queue preview (sample data)',
  },
  'nextosis-hospital': {
    tone: 'teal',
    image: '/img/hero/home.webp',
    alt: 'Nextosis Hospital inpatient and dashboard overview (sample data)',
  },
  'nextosis-queue': {
    tone: 'warning',
    image: '/img/hero/appointments.webp',
    alt: 'Nextosis Queue appointments and token list (sample data)',
  },
  'nextosis-secure': {
    tone: 'info',
    image: '/img/hero/patrols.webp',
    alt: 'Nextosis Secure live guard patrols view (sample data)',
  },
  'nextosis-visitor': {
    tone: 'warning',
    image: '/img/hero/visitor-passes.webp',
    alt: 'Nextosis Visitor passes check-in log (sample data)',
  },
  'nextosis-workforce': {
    tone: 'success',
    image: '/img/hero/nurse-rota.webp',
    alt: 'Nextosis Workforce weekly nurse rota (sample data)',
  },
  'nextosis-asset-inventory': {
    tone: 'teal',
    image: '/img/hero/lab-orders.webp',
    alt: 'Nextosis Asset & Inventory batch tracking view (sample data)',
  },
  'nextosis-ai-integration': {
    tone: 'violet',
    image: '/img/hero/home.webp',
    alt: 'Nextosis AI connected document and policy workspace (sample data)',
  },
  'nextosis-mobile': {
    tone: 'success',
    image: '/img/hero/doctor.webp',
    alt: 'Nextosis Mobile ward and doctor desk preview (sample data)',
  },
};

export const PLATFORM_TABS: PlatformTabItem[] = [
  {
    id: 'front-desk',
    label: 'Front Desk',
    eyebrow: 'REGISTRATION & QUEUES',
    title: 'Register, collect fees, and print receipts on one screen',
    description:
      'Bookings from reception, WhatsApp, phone, and kiosk land in a single list. Staff issue tokens and OPD sheets without entering the same patient details twice.',
    highlights: [
      'One-screen registration, receipt & labels',
      'Token screens for calmer waiting halls',
      'Visitor & attendant passes in seconds',
    ],
    image: '/img/hero/appointments.webp',
    imageAlt: 'Appointments and registration queue list (sample data)',
    url: 'app.nextosis.com/appointments',
    tone: 'teal',
  },
  {
    id: 'doctor',
    label: 'Doctor',
    eyebrow: 'DOCTOR DESK',
    title: 'Call the next patient, prescribe, and order tests cleanly',
    description:
      'Doctors see their live patient queue, write prescriptions, and send orders directly to the lab and pharmacy with a clear digital trail.',
    highlights: [
      'Clear calling order & senior priority flags',
      'Prescriptions linked to pharmacy & lab',
      'Pen-on-tablet notes in local language or English',
    ],
    image: '/img/hero/doctor.webp',
    imageAlt: "Doctor Desk with today's patient queue (sample data)",
    url: 'app.nextosis.com/doctor',
    tone: 'teal',
  },
  {
    id: 'nursing',
    label: 'Nursing',
    eyebrow: 'WARDS & ROSTERS',
    title: 'Bedside tablet notes, consent forms, and clear shift handovers',
    description:
      'Nurses capture ward notes and patient signatures on a tablet while morning, evening, and night duty rosters stay organized in the same app.',
    highlights: [
      'Pen-on-tablet notes & thumb impressions',
      'Ward orders automatically reach the bill',
      'Shift-by-shift nurse rota & attendance',
    ],
    image: '/img/hero/nurse-rota.webp',
    imageAlt: 'Weekly nurse rota with shifts (sample data)',
    url: 'app.nextosis.com/nurse-schedule-assignments',
    tone: 'success',
  },
  {
    id: 'lab',
    label: 'Lab',
    eyebrow: 'DIAGNOSTICS',
    title: 'Track every lab order from sample collection to signed report',
    description:
      'Orders placed at the clinic desk or inpatient ward reach the lab immediately — fewer missed samples, faster turnaround, and traceable status at every step.',
    highlights: [
      'Instant orders from OPD & inpatient wards',
      'Clear status from collection to signed report',
      'Connects with existing labs & systems',
    ],
    image: '/img/hero/lab-orders.webp',
    imageAlt: 'Lab orders tracking from sample to report (sample data)',
    url: 'app.nextosis.com/lab-orders',
    tone: 'info',
  },
  {
    id: 'pharmacy',
    label: 'Pharmacy',
    eyebrow: 'STOCK & BATCHES',
    title: 'See stock across every store and track each batch to the patient',
    description:
      'Prescriptions arrive straight from the doctor desk. Reorder on time, catch approaching expiry dates early, and keep clean multi-store inventory records.',
    highlights: [
      'Multi-store stock visibility in one place',
      'Expiry alerts before stock goes to waste',
      'Batch tracking from purchase to patient',
    ],
    image: '/img/hero/home.webp',
    imageAlt: 'Connected operations workspace for pharmacy and stores (sample data)',
    url: 'app.nextosis.com',
    tone: 'teal',
  },
  {
    id: 'billing',
    label: 'Billing',
    eyebrow: 'REVENUE & DISCHARGE',
    title: 'Every charge from your own price list — nothing billed twice',
    description:
      'OPD fees, admissions, advances, and ward orders flow automatically into one clean bill so discharge is quicker and inspections are easier.',
    highlights: [
      'Charges pulled from your hospital price list',
      'Every bill edit recorded with user & time',
      'One-go admission advance & receipt',
    ],
    image: '/img/hero/appointments.webp',
    imageAlt: 'Unified visit and billing status overview (sample data)',
    url: 'app.nextosis.com/billing',
    tone: 'warning',
  },
  {
    id: 'administration',
    label: 'Administration',
    eyebrow: 'OWNERS & OPERATIONS',
    title: 'Your entire hospital at a glance from anywhere',
    description:
      'Owners and administrators see daily activity, role-based access controls, guard rounds, visitor logs, and honest staff attendance under one login.',
    highlights: [
      'Role-based access & full audit history',
      'Guard patrol verification & visitor logs',
      'Cloud or on-premise — accessible on mobile',
    ],
    image: '/img/hero/patrols.webp',
    imageAlt: 'Live campus patrols and operations view (sample data)',
    url: 'app.nextosis.com/patrols',
    tone: 'info',
  },
];
