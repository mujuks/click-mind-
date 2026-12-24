import {
  BadgePercent,
  Timer,
  MessagesSquare,
  HeartHandshake,
  GraduationCap,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';

/**
 * Standalone promises shown in the carousel on the homepage.
 * These describe how Click Mind works — they are not client reviews,
 * star ratings or named testimonials.
 */
export type Commitment = {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: LucideIcon;
};

export const commitments: Commitment[] = [
  {
    id: 'clear-pricing',
    title: 'Clear pricing before work starts',
    description:
      'Pick the items you need and get a written quote with starting prices up front — so you know what is included before we begin.',
    category: 'Pricing',
    icon: BadgePercent,
  },
  {
    id: 'on-time-delivery',
    title: 'Delivery against agreed timelines',
    description:
      'We agree project timelines together and work toward delivering within them, keeping you updated as each stage moves forward.',
    category: 'Delivery',
    icon: Timer,
  },
  {
    id: 'plain-language',
    title: 'Plain-language updates',
    description:
      'Every stage is explained in everyday terms — from the first call to handover — so you always know where your project stands.',
    category: 'Communication',
    icon: MessagesSquare,
  },
  {
    id: 'post-launch-support',
    title: 'Support after launch',
    description:
      'After handover we stay reachable for questions, small fixes and practical guidance as your business grows.',
    category: 'Support',
    icon: HeartHandshake,
  },
  {
    id: 'practical-classes',
    title: 'Practical, project-based classes',
    description:
      'Classes focus on real skills and practical projects, available in person or online on weekday and weekend schedules.',
    category: 'Classes',
    icon: GraduationCap,
  },
  {
    id: 'responsive-build',
    title: 'Built for every screen',
    description:
      'Websites and digital tools are designed to work smoothly across phones, tablets, laptops and desktops.',
    category: 'Websites',
    icon: Smartphone,
  },
];
