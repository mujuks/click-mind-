import { services } from './services';
import { classes } from './classes';

/**
 * Animated stat counters (homepage band + about page).
 *
 * Every value is derived from real catalogue data or product rules — no
 * invented business claims. Update the counts automatically by editing
 * `services.ts` / `classes.ts`, or change a value directly for a confirmed
 * business figure.
 */
export type Stat = {
  id: string;
  /** Numeric value to count up to, or a plain string. */
  value: number | string;
  /** Suffix appended after the number (e.g. "+", "%"). */
  suffix?: string;
  label: string;
};

const courseUnits = classes.reduce((total, course) => total + course.units.length, 0);

export const stats: Stat[] = [
  { id: 'services', value: services.length, label: 'Core service areas' },
  { id: 'classes', value: classes.length, label: 'Training classes' },
  { id: 'course-units', value: courseUnits, label: 'Course units across classes' },
  { id: 'quote-validity', value: 14, label: 'Days every quote is valid' },
];
