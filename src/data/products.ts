import type { ProductItem } from '../types/sections';

export const PRODUCTS_HEADER = {
  eyebrow: 'PRODUCTS',
  title: 'Everything your hospital needs, working together',
  subtitle:
    'Take the parts you need today and add more as you grow. They all share the same patients, staff and prices, so nothing is entered twice.',
  brochureCta: 'Request the Product Brochure',
};

export const FEATURED_PLATFORM_CARD = {
  badge: 'ONE SYSTEM',
  title: 'Nextosis™: one login for every desk',
  description:
    'Reception, doctors, nurses, the lab, the pharmacy, billing and the owner all work in the same system. Each person sees only what their job needs, and every change is recorded, so you always know who did what.',
  deployments: [
    {
      iconName: 'cloud',
      title: 'From our cloud',
      description:
        'Nothing to install. A simple monthly plan, with updates, nightly backups and monitoring taken care of by us.',
    },
    {
      iconName: 'server',
      title: 'On your own servers',
      description:
        'For hospitals and offices that want every record to stay inside their own building. Same features, same support.',
    },
  ],
  pills: [
    'Easy to learn',
    'Right access for each role',
    'Every change recorded',
    'Computer, tablet & phone',
  ],
};

export const PRODUCTS_LIST: ProductItem[] = [
  {
    id: 'nextosis-clinic',
    slug: 'clinic',
    name: 'Nextosis Clinic',
    category: 'Clinic',
    iconName: 'stethoscope',
    description:
      'Register the patient, take the consultation fee and print the receipt, OPD sheet and labels on one screen. The doctor sees the queue, writes the prescription and orders tests, and the lab and pharmacy get them at once.',
    tags: ['One-screen registration', 'Doctor desk', 'Lab & pharmacy'],
    accentColor: 'blue',
    sceneHook: { sceneId: 'clinic-wing', cameraAnchor: 'opd-desk' },
  },
  {
    id: 'nextosis-hospital',
    slug: 'hospital',
    name: 'Nextosis Hospital',
    category: 'Hospital',
    iconName: 'building-2',
    description:
      'Admit in one go: bed, attendant, advance and receipt. Doctors and nurses write notes and consent forms with a pen on a tablet, in the local language, and patients sign or give a thumb impression right there. Orders written on the ward reach the bill automatically, so discharge is quick and nothing is missed.',
    tags: ['Pen on tablet', 'Patient signatures', 'Faster discharge'],
    accentColor: 'blue',
    sceneHook: { sceneId: 'inpatient-ward', cameraAnchor: 'ward-beds' },
  },
  {
    id: 'nextosis-queue',
    slug: 'queue',
    name: 'Nextosis Queue',
    category: 'Queue',
    iconName: 'list-ordered',
    description:
      'No more crowded waiting halls. Patients take a token, see their turn on the screen and know how long they will wait, while staff call the next person with one click.',
    tags: ['Calm waiting areas', 'Token screens', 'Shorter waits'],
    accentColor: 'orange',
    sceneHook: { sceneId: 'waiting-hall', cameraAnchor: 'token-kiosk' },
  },
  {
    id: 'nextosis-secure',
    slug: 'secure',
    name: 'Nextosis Secure',
    category: 'Secure',
    iconName: 'shield-alert',
    description:
      'Make the cameras you already have work for you: alerts when an area gets crowded or someone enters after hours, a log of every vehicle by its number plate, and proof that guards did their rounds.',
    tags: ['Uses your cameras', 'Smart alerts', 'Guard rounds'],
    accentColor: 'blue',
    sceneHook: { sceneId: 'campus-perimeter', cameraAnchor: 'security-cam' },
  },
  {
    id: 'nextosis-visitor',
    slug: 'visitor',
    name: 'Nextosis Visitor',
    category: 'Visitor',
    iconName: 'id-card',
    description:
      'Know who is inside at any moment. Visitors and attendants get a pass in seconds, and the gate knows which vehicles are in and for how long.',
    tags: ['Passes in seconds', 'Vehicle log'],
    accentColor: 'orange',
    sceneHook: { sceneId: 'main-gate', cameraAnchor: 'visitor-gate' },
  },
  {
    id: 'nextosis-workforce',
    slug: 'workforce',
    name: 'Nextosis Workforce',
    category: 'Workforce',
    iconName: 'users',
    description:
      'Honest attendance without arguments. Staff check in on the machines you have or on their phone, only at the right place and with their own face, and duty rosters and leave sit in the same app.',
    tags: ['No proxy attendance', 'Rosters & leave'],
    accentColor: 'green',
    sceneHook: { sceneId: 'staff-station', cameraAnchor: 'roster-board' },
  },
  {
    id: 'nextosis-asset-inventory',
    slug: 'asset-inventory',
    name: 'Nextosis Asset & Inventory',
    category: 'Asset & Inventory',
    iconName: 'boxes',
    description:
      'Never run out of what matters, and never lose stock to expiry. See what you have in every store, order on time, and track each batch from purchase to patient.',
    tags: ['No stock-outs', 'Expiry alerts'],
    accentColor: 'blue',
    sceneHook: { sceneId: 'pharmacy-store', cameraAnchor: 'inventory-rack' },
  },
  {
    id: 'nextosis-ai-integration',
    slug: 'ai',
    name: 'Nextosis AI',
    category: 'AI',
    iconName: 'sparkles',
    description:
      'Let the computer do the dull work: read scanned documents, answer staff questions from your own policies, and connect with the government health systems and labs you already deal with.',
    tags: ['Reads documents', 'Answers questions'],
    accentColor: 'orange',
    sceneHook: { sceneId: 'ai-core', cameraAnchor: 'neural-hub' },
  },
  {
    id: 'nextosis-mobile',
    slug: 'mobile',
    name: 'Nextosis Mobile',
    category: 'Mobile',
    iconName: 'smartphone',
    description:
      'Your hospital in your pocket. Doctors see their patients, nurses write on the ward tablet, and owners check the day from anywhere, on Android or iPhone.',
    tags: ['Android & iPhone', 'Ward tablet'],
    accentColor: 'green',
    sceneHook: { sceneId: 'mobile-round', cameraAnchor: 'ward-tablet' },
  },
];
