import type { HeroSlide, NavLinkItem } from '../types/sections';

export const BRAND = {
  name: 'Nextosis Technologies',
  shortName: 'Nextosis',
  trademark: 'Nextosis™',
  tagline: 'Smart Software & System Integration',
  logoSrc: '/brand-mark.png',
  logoAlt: 'Nextosis Technologies logo',
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#projects' },
  { label: 'Platform', href: '#platform' },
  { label: 'Security', href: '#security' },
  { label: 'Industries', href: '#industries' },
  { label: 'Services', href: '#services' },
  { label: 'Careers', href: '/careers', isRoute: true },
  { label: 'Blog', href: '/blog', isRoute: true },
];

export const NAV_CTA: NavLinkItem = {
  label: 'Request a Demo',
  href: '#contact',
};

export const HERO_DATA = {
  badge: 'Made in India • Quick to set up',
  headline:
    'Run your whole hospital on one simple system, from the front desk to discharge',
  description:
    'Stop juggling separate software for registration, billing, the wards, the lab and the pharmacy. With Nextosis, every desk works in one place: patients move faster, nothing is billed twice or forgotten, and you see your whole hospital at a glance. The same team also runs your queues, visitors, security and staff attendance.',
  primaryCta: {
    label: 'Request a Demo',
    href: '#contact',
  },
  secondaryCta: {
    label: 'Explore Products',
    href: '#projects',
  },
  highlights: [
    'Every charge from your own price list',
    'Doctors and nurses write with a pen on a tablet',
    'Forms in your local language and English',
  ],
  carouselCaption: 'Screens from the app with sample data.',
  stripEyebrow: 'ONE TEAM, EVERY SYSTEM YOU NEED',
  stripProducts: [
    { label: 'Clinic', href: '#nextosis-clinic' },
    { label: 'Hospital', href: '#nextosis-hospital' },
    { label: 'Queue', href: '#nextosis-queue' },
    { label: 'Secure', href: '#nextosis-secure' },
    { label: 'Visitor', href: '#nextosis-visitor' },
    { label: 'Workforce', href: '#nextosis-workforce' },
    { label: 'Asset & Inventory', href: '#nextosis-asset-inventory' },
    { label: 'AI', href: '#nextosis-ai-integration' },
  ],
};

export const HERO_SLIDES: (HeroSlide & { alt: string; width: number; height: number })[] = [
  {
    id: 'home',
    title: 'Dashboard',
    url: 'app.nextosis.com',
    image: '/img/hero/home.webp',
    caption: "Every desk's day at a glance: appointments, queues and visits.",
    alt: "Nextosis dashboard with today's appointments (sample data)",
    width: 1100,
    height: 588,
  },
  {
    id: 'doctor',
    title: 'Nextosis Clinic',
    url: 'app.nextosis.com/doctor',
    image: '/img/hero/doctor.webp',
    caption: 'Doctor Desk: call the next patient, prescribe and sign.',
    alt: "Doctor Desk with the doctor's patient queue (sample data)",
    width: 1100,
    height: 588,
  },
  {
    id: 'appointments',
    title: 'Appointments',
    url: 'app.nextosis.com/appointments',
    image: '/img/hero/appointments.webp',
    caption: 'Bookings from reception, WhatsApp, phone and kiosk in one list.',
    alt: "Appointments list with the day's bookings (sample data)",
    width: 1100,
    height: 588,
  },
  {
    id: 'lab-orders',
    title: 'Laboratory',
    url: 'app.nextosis.com/lab-orders',
    image: '/img/hero/lab-orders.webp',
    caption: 'Lab orders from sample collection to the signed report.',
    alt: 'Lab orders moving from sample to report (sample data)',
    width: 1100,
    height: 588,
  },
  {
    id: 'nurse-rota',
    title: 'Nextosis Workforce',
    url: 'app.nextosis.com/nurse-schedule-assignments',
    image: '/img/hero/nurse-rota.webp',
    caption: 'Nurse rota and staff attendance, shift by shift.',
    alt: 'Weekly nurse rota with morning, evening and night shifts (sample data)',
    width: 1100,
    height: 588,
  },
  {
    id: 'patrols',
    title: 'Nextosis Secure',
    url: 'app.nextosis.com/patrols',
    image: '/img/hero/patrols.webp',
    caption: 'Guard patrols proved by checkpoint scans, watched live.',
    alt: 'Live guard patrols with rounds and guards (sample data)',
    width: 1100,
    height: 588,
  },
  {
    id: 'visitor-passes',
    title: 'Nextosis Visitor',
    url: 'app.nextosis.com/visitor-passes',
    image: '/img/hero/visitor-passes.webp',
    caption: 'Visitor passes from check-in to check-out.',
    alt: 'Visitor passes with check-in status (sample data)',
    width: 1100,
    height: 588,
  },
];
