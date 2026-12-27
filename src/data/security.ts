import type { FeatureCardItem } from '../types/sections';

export const SECURITY_HEADER = {
  eyebrow: 'SECURITY & TRUST',
  title: 'Your patients’ trust, protected',
  subtitle:
    'Medical records are private. Nextosis keeps them safe and helps you meet India’s data protection law, without your staff having to think about it.',
};

export const SECURITY_CARDS: FeatureCardItem[] = [
  {
    id: 'locked-down',
    iconName: 'lock',
    title: 'Locked down',
    description:
      'Everything is sent securely and sensitive details are stored scrambled, so even a stolen copy is useless to anyone else.',
  },
  {
    id: 'right-people',
    iconName: 'key-round',
    title: 'Only the right people get in',
    description:
      'Strong passwords, an optional second step on the phone, and accounts that lock after repeated wrong tries.',
  },
  {
    id: 'role-access',
    iconName: 'user-check',
    title: 'Each person sees their part',
    description:
      'Reception sees reception, nurses see their ward, and only the owner sees the money. You decide.',
  },
  {
    id: 'records-stay-yours',
    iconName: 'database',
    title: 'Your records stay yours',
    description:
      'Your hospital’s records are kept apart from everyone else’s, always.',
  },
  {
    id: 'audit-trail',
    iconName: 'file-check',
    title: 'Every change recorded',
    description:
      'Who changed a bill, opened a record or signed a page, and when. A great help for NABH and other inspections.',
  },
  {
    id: 'nightly-backups',
    iconName: 'hard-drive-download',
    title: 'Nothing is ever lost',
    description: 'A full backup every night, checked before it is kept.',
  },
  {
    id: 'monitoring',
    iconName: 'activity',
    title: 'We keep watch',
    description:
      'We watch the system around the clock and act before a problem reaches your desk.',
  },
  {
    id: 'safe-cameras',
    iconName: 'shield',
    title: 'Safe camera connections',
    description:
      'Your cameras and door controllers connect safely without opening your network to the internet.',
  },
  {
    id: 'your-choice',
    iconName: 'server',
    title: 'Your Data, Your Choice',
    description:
      'Keep everything on your own servers, or let us run it for you in our cloud. The features are the same.',
  },
];
