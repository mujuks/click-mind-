/**
 * "Who we build for" marquee on the homepage.
 *
 * These are the sectors and audiences our services are designed for — not
 * client names, partner logos or endorsements. Entries never render as links.
 */
export type Audience = {
  id: string;
  name: string;
};

export const audiences: Audience[] = [
  { id: 'retail-ecommerce', name: 'Retail & E-commerce' },
  { id: 'food-hospitality', name: 'Food & Hospitality' },
  { id: 'health-wellness', name: 'Health & Wellness' },
  { id: 'education-training', name: 'Education & Training' },
  { id: 'creative-media', name: 'Creative & Media' },
  { id: 'professional-services', name: 'Professional Services' },
  { id: 'logistics-trade', name: 'Logistics & Trade' },
  { id: 'community-ngos', name: 'Community & NGOs' },
];
