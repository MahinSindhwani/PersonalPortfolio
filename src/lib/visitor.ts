import { PROFILE } from '../data/profile';
import { DARK_MODE_REMARK, LATE_NIGHT_REMARK, LIGHT_MODE_REMARK } from '../data/terminal';
import { detectPlatform, type Platform } from './platform';

/** What the visitor has told us. Kept until the page closes, and sent to analytics as it is answered. */
export interface Visitor {
  /** Null until they answer. */
  isRecruiter: boolean | null;
  /** Null until they answer, empty when they skip. */
  name: string | null;
}

const SYSTEM_NAMES: Record<Platform, string> = {
  mac: 'macOS',
  windows: 'Windows',
  linux: 'Linux',
  mobile: 'a phone or tablet',
};

// Order matters: Edge, Opera and Samsung Internet also say Chrome, and Chrome also says Safari.
const BROWSERS: [pattern: RegExp, name: string][] = [
  [/Edg\//, 'Edge'],
  [/OPR\//, 'Opera'],
  [/SamsungBrowser\//, 'Samsung Internet'],
  [/Firefox\//, 'Firefox'],
  [/Chrome\//, 'Chrome'],
  [/Safari\//, 'Safari'],
];

// Some browsers still report a time zone by its city's old name.
const RENAMED_CITIES: Record<string, string> = {
  Calcutta: 'Kolkata',
  Katmandu: 'Kathmandu',
  Kiev: 'Kyiv',
  Rangoon: 'Yangon',
  Saigon: 'Ho Chi Minh City',
};

const NIGHT_ENDS_HOUR = 5;
const MAX_NAME_LENGTH = 40;

function browserName(): string {
  // Brave calls itself Chrome everywhere else.
  if ('brave' in navigator) return 'Brave';
  return BROWSERS.find(([pattern]) => pattern.test(navigator.userAgent))?.[1] ?? 'a browser I do not recognise';
}

function describePlace(): string | null {
  const { timeZone } = Intl.DateTimeFormat().resolvedOptions();
  if (timeZone === PROFILE.timeZone) return 'same time zone as me';
  if (!timeZone?.includes('/') || timeZone.startsWith('Etc/')) return null;
  const city = timeZone.slice(timeZone.lastIndexOf('/') + 1).replaceAll('_', ' ');
  return `somewhere near ${RENAMED_CITIES[city] ?? city}`;
}

function describeReferrer(): string | null {
  if (!document.referrer) return null;
  const { hostname } = new URL(document.referrer);
  if (!hostname || hostname === window.location.hostname) return null;
  return `sent here by ${hostname.replace(/^www\./, '')}`;
}

function describeTheme(): string {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? DARK_MODE_REMARK : LIGHT_MODE_REMARK;
}

function visitorTitle({ isRecruiter, name }: Visitor): string {
  if (name) return isRecruiter ? `${name} the recruiter` : name;
  return isRecruiter ? 'recruiter' : 'guest';
}

export function describeVisitor(visitor: Visitor, now: Date): string {
  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const origin = [describePlace(), describeReferrer()].filter((fact) => fact !== null).join(', ');
  const lines = [
    `${visitorTitle(visitor)}, on ${SYSTEM_NAMES[detectPlatform()]}, in ${browserName()}, at ${time}`,
    origin,
    describeTheme(),
    now.getHours() < NIGHT_ENDS_HOUR ? LATE_NIGHT_REMARK : '',
  ];
  return lines.filter((line) => line !== '').join('\n');
}

/** Takes the name out of an answer such as "iam sam" or "my name is sam". */
export function readName(answer: string): string {
  const name = answer.trim().replace(/^(?:i am|i['’]?m|iam|my name is)\s+/i, '');
  return name.slice(0, MAX_NAME_LENGTH).trim();
}
