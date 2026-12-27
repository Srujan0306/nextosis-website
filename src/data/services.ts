import type { FeatureCardItem, NumberedCardItem } from '../types/sections';

export const SERVICES_HEADER = {
  eyebrow: 'What We Do',
  title: 'We do the setting up. You just start using it.',
  subtitle:
    'No long IT project. We bring the software, set it up around your hospital, train your team and stay with you after go-live.',
};

export const SERVICES_LIST: NumberedCardItem[] = [
  {
    number: '01',
    title: 'Ready to use',
    description:
      'Everything is already built, so you start quickly instead of waiting months for custom software.',
  },
  {
    number: '02',
    title: 'Set up for you',
    description:
      'We enter your departments, staff, price list and forms, bring over your old patient records and train every desk.',
  },
  {
    number: '03',
    title: 'Your machines connected',
    description:
      'Cameras, attendance machines, printers, token kiosks and waiting-hall screens, all working with Nextosis.',
  },
  {
    number: '04',
    title: 'Smart cameras',
    description:
      'Crowd and intruder alerts, vehicle logs and documents read automatically.',
  },
  {
    number: '05',
    title: 'Made to fit',
    description:
      'Need a special report, form or connection? Our team builds it for you.',
  },
  {
    number: '06',
    title: 'Always there',
    description:
      'Help on call and WhatsApp, regular improvements and backups, long after go-live.',
  },
];

export const PROCESS_HEADER = {
  eyebrow: 'How We Work',
  title: 'Four simple steps to go live',
  subtitle: 'We keep it simple, so your team never feels lost.',
};

export const PROCESS_STEPS: NumberedCardItem[] = [
  {
    number: '01',
    title: 'We listen',
    description:
      'We visit, see how your desks work today and note what slows them down.',
  },
  {
    number: '02',
    title: 'We show you',
    description:
      'A live demo with your own departments and prices, so you see exactly what you get.',
  },
  {
    number: '03',
    title: 'We set it up',
    description: 'Your price list, forms, staff and machines, ready before day one.',
  },
  {
    number: '04',
    title: 'We stay with you',
    description:
      'Training at every desk, someone beside your team on go-live day, and help whenever you need it.',
  },
];

export const WHY_NEXTOSIS_HEADER = {
  eyebrow: 'Why Nextosis',
  title: 'Why hospitals choose Nextosis',
  subtitle: 'Software that fits Indian hospitals, from people who answer the phone.',
};

export const WHY_NEXTOSIS_CARDS: FeatureCardItem[] = [
  {
    id: 'one-system',
    iconName: 'layers',
    title: 'One system, not five',
    description:
      'Front desk, wards, lab, pharmacy and billing share the same records, so nothing is typed twice or lost between desks.',
  },
  {
    id: 'stops-leakage',
    iconName: 'receipt',
    title: 'Stops revenue leakage',
    description:
      'Every charge comes from your own price list and every order reaches the bill. Staff can’t change a price at the counter.',
  },
  {
    id: 'paper-like',
    iconName: 'pen-tool',
    title: 'Paper-like, without paper',
    description:
      'Doctors and nurses keep writing by hand, on a tablet, on forms in the local language. Nothing to retrain, nothing to lose.',
  },
  {
    id: 'your-hardware',
    iconName: 'cpu',
    title: 'Works With Your Hardware',
    description:
      'We connect the cameras, attendance machines and printers you already own instead of asking you to buy new ones.',
  },
  {
    id: 'talk-to-makers',
    iconName: 'headphones',
    title: 'Talk to the makers',
    description:
      'You talk to the people who build the product, so questions and changes don’t get lost in a ticket queue.',
  },
  {
    id: 'grows-with-you',
    iconName: 'trending-up',
    title: 'Grows with you',
    description:
      'Start with the front desk and add the wards, lab, pharmacy and more whenever you are ready.',
  },
];

export const BUILT_TO_LAST_DATA = {
  eyebrow: 'Built to Last',
  title: 'Choose once, use for years',
  description:
    'Nextosis keeps getting better with regular updates at no extra effort for you, and it is built on trusted, widely used technology that will be supported for years.',
  pills: [
    'Regular free updates',
    'Works on computer, tablet & phone',
    'Live updates across desks',
    'Local language forms',
    'WhatsApp messages to patients',
    'Ready for India’s health systems',
    'Our cloud or your servers',
  ],
};
