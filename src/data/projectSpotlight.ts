/**
 * Featured project spotlight shown above the commitments carousel.
 *
 * Describes how a typical Click Mind website project runs, grounded in the
 * published process, services and quote rules — no client names, quotes or
 * performance figures are claimed.
 */
export const projectSpotlight = {
  eyebrow: 'Project spotlight',
  title: 'A website project, from first idea to launch day',
  summary:
    'Every Click Mind website follows the same clear path: we listen to your ideas and requirements, plan and design a solution around your brand, build it as a responsive experience, then test and refine it before delivery. You get a written quote before work begins, so you know what is included from the start.',
  name: 'Click Mind',
  role: 'Websites, branding & digital solutions',
  service: 'Website Development',
  metrics: [
    {
      id: 'process',
      value: '4 steps',
      label: 'Discovery, design, development, delivery',
    },
    {
      id: 'responsive',
      value: 'Responsive',
      label: 'Designed for phones, tablets and desktops',
    },
    {
      id: 'quote',
      value: '14 days',
      label: 'Validity on every written quote',
    },
  ],
} as const;
