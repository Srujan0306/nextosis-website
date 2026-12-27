export const CONTACT_DATA = {
  eyebrow: 'Get in Touch',
  title: 'Talk to Our Solutions Team',
  subtitle:
    'Tell us about your organization. We’ll arrange a live demonstration of the products that fit, in our cloud or on your own servers.',
  endpoint: 'https://api.nextosis.com/api/v1/public/enquiries',
  channels: [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      sublabel: 'Chat with our team',
      href: 'https://wa.me/919743876871?text=Hi%20Nextosis%2C%20I%27d%20like%20to%20know%20more%20about%20Nextosis%20Platform.',
      isExternal: true,
    },
    {
      id: 'phone',
      label: '+91 97438 76871',
      sublabel: 'Call us directly',
      href: 'tel:+919743876871',
      isExternal: false,
    },
    {
      id: 'email',
      label: 'info@nextosis.com',
      sublabel: 'Email us anytime',
      href: 'mailto:info@nextosis.com',
      isExternal: false,
    },
    {
      id: 'brochure',
      label: 'Product brochure',
      sublabel: 'Request it and we’ll send it to you',
      href: '#contact',
      isBrochureTrigger: true,
    },
  ],
  form: {
    heading: 'Request a Demo',
    subtitle: 'Fields marked * are required.',
    interestOptions: [
      'Select a product',
      'Product brochure',
      'Nextosis Clinic',
      'Nextosis Hospital',
      'Nextosis Queue',
      'Nextosis Secure',
      'Nextosis Visitor',
      'Nextosis Workforce (HR attendance)',
      'Nextosis Asset & Inventory',
      'Nextosis AI & Integration',
      'Custom development',
      'Not sure yet',
    ],
    deploymentOptions: [
      'Select an option',
      'SaaS (cloud)',
      'On-premises',
      'Not sure yet',
    ],
    consentText:
      'I consent to Nextosis Technologies processing the details above to respond to this request, as described in the Privacy Policy. I can withdraw consent at any time. *',
    submitLabel: 'Send Request',
    submittingLabel: 'Sending…',
    disabledHint: 'Tick the consent box to send your request.',
  },
};

export interface ChatProductInfo {
  name: string;
  text: string;
  link: string;
  form?: string;
}

export const CHATBOT_PRODUCTS: Record<string, ChatProductInfo> = {
  clinic: {
    name: 'Nextosis Clinic',
    text: 'Nextosis Clinic runs an outpatient clinic: patient registration, appointments, triage and vitals, doctor consultations, e-prescriptions, lab orders and results, pharmacy, and billing.',
    link: '#nextosis-clinic',
  },
  hospital: {
    name: 'Nextosis Hospital',
    text: 'Nextosis Hospital covers inpatient care: admissions, wards, rooms and beds, bed transfers, doctor rounds, nursing charts, medication administration, discharge summaries, and nurse rostering.',
    link: '#nextosis-hospital',
  },
  queue: {
    name: 'Nextosis Queue',
    text: 'Nextosis Queue is token-based queue management for hospitals, banks and government service centres: self-service kiosks, counter and display screens with voice calling, priority for senior citizens, patient flow routing, and wait-time estimates.',
    link: '#nextosis-queue',
  },
  secure: {
    name: 'Nextosis Secure',
    text: 'Nextosis Secure connects your on-site NVRs, cameras and access controllers through a secure, outbound-only Site Agent. It includes video analytics, number plate recognition, occupancy and traffic counts, alarms, incidents, and guard patrols with checkpoint scanning.',
    link: '#nextosis-secure',
  },
  visitor: {
    name: 'Nextosis Visitor',
    text: 'Nextosis Visitor handles visitor registration, digital passes, access groups and schedules, and vehicle entry and presence tracking at the gate.',
    link: '#nextosis-visitor',
  },
  workforce: {
    name: 'Nextosis Workforce',
    text: 'Nextosis Workforce takes staff attendance from biometric terminals and GPS check-in on the mobile app, with face verification, field duty tracking, shifts, holidays and leave across departments and locations.',
    link: '#nextosis-workforce',
    form: 'Nextosis Workforce (HR attendance)',
  },
  inventory: {
    name: 'Nextosis Asset & Inventory',
    text: 'Nextosis Asset & Inventory manages stock across warehouses: suppliers, purchases, goods receipts, batch tracking, stock transfers and adjustments.',
    link: '#nextosis-asset-inventory',
  },
  ai: {
    name: 'Nextosis AI & Integration',
    text: 'Nextosis AI & Integration adds OCR and document processing, AI chat over your own knowledge base, and predictions, with open integration through REST APIs, API keys, webhooks, HL7, FHIR and MQTT.',
    link: '#nextosis-ai-integration',
  },
  mobile: {
    name: 'Nextosis Mobile',
    text: 'Nextosis Mobile is the Android and iPhone app for staff, with Face ID and fingerprint unlock, role-based home screens, GPS attendance, and a mobile Doctor Desk.',
    link: '#nextosis-mobile',
    form: 'Not sure yet',
  },
};

export interface ChatTopic {
  words: string[];
  reply?: string;
  product?: string;
}

export const CHATBOT_TOPICS: ChatTopic[] = [
  { words: ['product', 'products', 'offer', 'modules', 'what do you', 'solutions'], reply: 'products' },
  { words: ['clinic', 'opd', 'outpatient', 'prescription', 'doctor', 'consultation', 'emr', 'pharmacy', 'billing', 'lab'], product: 'clinic' },
  { words: ['hospital', 'inpatient', 'ipd', 'admission', 'ward', 'bed', 'nursing', 'discharge'], product: 'hospital' },
  { words: ['queue', 'token', 'kiosk', 'display', 'counter', 'waiting', 'bank', 'calling'], product: 'queue' },
  { words: ['cctv', 'camera', 'nvr', 'security', 'access control', 'alarm', 'patrol', 'guard', 'anpr', 'number plate', 'video'], product: 'secure' },
  { words: ['visitor', 'gate pass', 'pass', 'vehicle', 'gate'], product: 'visitor' },
  { words: ['attendance', 'biometric', 'hr', 'staff', 'employee', 'leave', 'shift', 'gps', 'face'], product: 'workforce' },
  { words: ['inventory', 'stock', 'warehouse', 'purchase', 'supplier', 'asset', 'batch'], product: 'inventory' },
  { words: ['ai', 'ocr', 'api', 'integration', 'hl7', 'fhir', 'webhook', 'mqtt', 'integrate'], product: 'ai' },
  { words: ['app', 'mobile', 'android', 'iphone', 'ios'], product: 'mobile' },
  { words: ['price', 'pricing', 'cost', 'quote', 'rate', 'charges', 'how much', 'fee', 'license', 'licence'], reply: 'pricing' },
  { words: ['cloud', 'saas', 'on-prem', 'on premise', 'on-premises', 'own server', 'install', 'hosting', 'deploy', 'offline'], reply: 'deploy' },
  { words: ['secure', 'data', 'privacy', 'encryption', 'safe', 'dpdp', 'gdpr', 'two-step', '2fa', 'backup'], reply: 'trust' },
  { words: ['demo', 'trial', 'try', 'see it', 'walkthrough', 'presentation'], reply: 'demo' },
  { words: ['brochure', 'pdf', 'document', 'catalogue', 'catalog'], reply: 'brochure' },
  { words: ['hardware', 'device', 'biometric terminal', 'printer', 'tv', 'screen'], reply: 'hardware' },
  { words: ['custom', 'customise', 'customize', 'develop', 'new module', 'report'], reply: 'custom' },
  { words: ['support', 'training', 'implementation', 'go-live', 'go live', 'setup', 'migration'], reply: 'support' },
  { words: ['contact', 'call', 'phone', 'email', 'whatsapp', 'talk', 'human', 'person', 'someone'], reply: 'contact' },
  { words: ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good evening'], reply: 'hello' },
];

export const CHATBOT_FITS = [
  { label: 'Clinic', products: ['clinic', 'queue', 'workforce'] },
  { label: 'Hospital', products: ['hospital', 'clinic', 'queue', 'secure'] },
  { label: 'Bank or government office', products: ['queue', 'secure', 'visitor'] },
  { label: 'Corporate office or campus', products: ['visitor', 'secure', 'workforce'] },
  { label: 'Warehouse or factory', products: ['inventory', 'workforce', 'secure'] },
  { label: 'Gated community', products: ['visitor', 'secure'] },
  { label: 'Something else', products: [] as string[] },
];

export const CHATBOT_MAIN_CHIPS = [
  'Products',
  'Which product fits me?',
  'Cloud or own servers?',
  'Security & data',
  'Pricing',
  'Book a demo',
  'WhatsApp us',
];
