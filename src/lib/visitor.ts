import { LATE_NIGHT_REMARK } from '../data/terminal';
import { detectPlatform, type Platform } from './platform';

const SYSTEM_NAMES: Record<Platform, string> = {
  mac: 'macOS',
  windows: 'Windows',
  linux: 'Linux',
  mobile: 'a phone or tablet',
};

// Order matters: Edge and Opera also say Chrome, and Chrome also says Safari.
const BROWSERS: [pattern: RegExp, name: string][] = [
  [/Edg\//, 'Edge'],
  [/OPR\//, 'Opera'],
  [/Firefox\//, 'Firefox'],
  [/Chrome\//, 'Chrome'],
  [/Safari\//, 'Safari'],
];

const NIGHT_ENDS_HOUR = 5;

function browserName(userAgent: string): string {
  return BROWSERS.find(([pattern]) => pattern.test(userAgent))?.[1] ?? 'a browser I do not recognise';
}

/** Read in the browser and only printed. Nothing is stored or sent. */
export function describeVisitor(now: Date): string {
  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const facts = `guest, on ${SYSTEM_NAMES[detectPlatform()]}, in ${browserName(navigator.userAgent)}, at ${time}`;
  return now.getHours() < NIGHT_ENDS_HOUR ? `${facts}\n${LATE_NIGHT_REMARK}` : facts;
}
