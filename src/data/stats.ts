import { projects } from './projects';
import type { Stat } from './types';

const START_YEAR = 2022;

export const stats: Stat[] = [
  { label: 'CGPA', value: 3.64, decimals: 2 },
  { label: 'Projects', value: projects.length },
  { label: 'Started CSE', value: START_YEAR },
  { label: 'Events volunteered', value: 2 },
];
