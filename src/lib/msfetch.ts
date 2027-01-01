import { DEGREE, GPA, GRADUATION, INTERESTS } from '../data/about';
import { PROFILE } from '../data/profile';

export interface LogoRow {
  leftBracket: string;
  letters: string;
  rightBracket: string;
}

export interface FetchFact {
  label: string;
  value: string;
}

const LIST_SEPARATOR = ' · ';

export const LOGO_ROWS: LogoRow[] = [
  { leftBracket: '     ___', letters: '                 ', rightBracket: '___' },
  { leftBracket: '    / _/', letters: ' ___ ___  _____ ', rightBracket: '/  /' },
  { leftBracket: '   / /', letters: ' / __ `__ \\/ ___/ ', rightBracket: '/ /' },
  { leftBracket: '  / /', letters: ' / / / / / (__  ) ', rightBracket: '/ /' },
  { leftBracket: ' / /', letters: ' /_/ /_/ /_/____/', rightBracket: '_/ /' },
  { leftBracket: '/__/', letters: '                ', rightBracket: '/__/' },
];

export const FETCH_FACTS: FetchFact[] = [
  { label: 'Role', value: PROFILE.role },
  { label: 'Home', value: PROFILE.region },
  { label: 'Degree', value: DEGREE },
  { label: 'GPA', value: GPA },
  { label: 'Grad', value: GRADUATION },
  { label: 'Interests', value: INTERESTS.join(LIST_SEPARATOR) },
];
