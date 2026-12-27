import type { IndustryItem } from '../types/sections';

export const INDUSTRIES_HEADER = {
  eyebrow: 'Industries',
  title: 'Who We Build For',
  subtitle:
    'Places that serve many people every day and want less chaos, fewer mistakes and a clear view of the day.',
};

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: 'clinics-hospitals',
    iconName: 'hospital',
    title: 'Clinics & Hospitals',
    description:
      'From a single doctor’s clinic to a multi-speciality hospital: shorter queues, faster discharge and no missed charges.',
    products: 'Clinic · Hospital · Queue',
  },
  {
    id: 'warehouses',
    iconName: 'warehouse',
    title: 'Warehouses & Distribution',
    description:
      'The right stock in the right place, honest shift attendance and a secure gate.',
    products: 'Asset & Inventory · Workforce · Secure',
  },
  {
    id: 'corporate',
    iconName: 'building',
    title: 'Corporate Offices & Campuses',
    description:
      'Welcome visitors smoothly and know who is on site at any moment.',
    products: 'Secure · Visitor · Workforce',
  },
  {
    id: 'government',
    iconName: 'landmark',
    title: 'Government & Public Services',
    description: 'Orderly service counters and secure public buildings.',
    products: 'Queue · Secure · Visitor',
  },
  {
    id: 'banking',
    iconName: 'banknote',
    title: 'Banking & Finance',
    description: 'Calm branches, shorter waits and safer premises.',
    products: 'Queue · Secure',
  },
  {
    id: 'residential',
    iconName: 'home',
    title: 'Residential & Gated Communities',
    description: 'Know every visitor and vehicle at the gate.',
    products: 'Visitor · Secure',
  },
];
