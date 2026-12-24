import { ShieldCheck, Award, BadgeCheck, type LucideIcon } from 'lucide-react';

/**
 * Standards band on the homepage.
 *
 * These describe how Click Mind works day to day. To link a real certificate
 * or policy document, add its URL to `certificateUrl`; entries without one
 * simply omit the link (no placeholder buttons).
 */
export type Credential = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Optional real certificate/policy URL; empty hides the action. */
  certificateUrl: string;
};

export const credentials: Credential[] = [
  {
    id: 'data-protection',
    title: 'Data Protection & Privacy',
    description:
      'We handle customer and business information securely and ethically.',
    icon: ShieldCheck,
    certificateUrl: '',
  },
  {
    id: 'quality-delivery',
    title: 'Quality Delivery',
    description:
      'Every project is reviewed and tested before handover.',
    icon: Award,
    certificateUrl: '',
  },
  {
    id: 'professional-practice',
    title: 'Professional Practice',
    description:
      'Clear communication, written quotes and structured project steps on every engagement.',
    icon: BadgeCheck,
    certificateUrl: '',
  },
];
