import { projects } from './projects';
import type { Stat } from './types';

export const stats: Stat[] = [
  { label: 'CGPA', value: 3.64, decimals: 2 },
  { label: 'Projects', value: projects.length },
  { label: 'Expected graduation', value: 'Feb 2027' },
  { label: 'Events volunteered', value: 2 },
];
