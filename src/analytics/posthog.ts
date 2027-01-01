import type { PostHog, PostHogConfig } from 'posthog-js';
import type { AnalyticsEvent } from './events';

// Made to be public: it can only send events, not read them.
const PROJECT_KEY = 'phc_BbDJa4QmdM49nRvR6es9QApBg4wMEVZawmdMQaJ6fRzH';
const LIVE_HOSTNAME = 'msindhwani.dev';

const CONFIG: Partial<PostHogConfig> = {
  // PostHog's managed proxy, set up as a CNAME record on the domain.
  api_host: 'https://e.msindhwani.dev',
  ui_host: 'https://us.posthog.com',
  defaults: '2026-08-30',
  autocapture: { dom_event_allowlist: ['click'], element_allowlist: ['a', 'button'] },
  // No cookies, profiles or recordings, as the README says.
  persistence: 'memory',
  person_profiles: 'never',
  disable_session_recording: true,
  // Nothing extra from PostHog's servers: no flags, surveys or add-on scripts.
  advanced_disable_flags: true,
  disable_external_dependency_loading: true,
  // No location from the IP address. The time zone is recorded instead.
  loaded: (posthog) => posthog.register({ $geoip_disable: true }),
};

let client: Promise<PostHog | null> | null = null;

async function loadClient(): Promise<PostHog | null> {
  try {
    const { default: posthog } = await import('posthog-js');
    return posthog.init(PROJECT_KEY, CONFIG);
  } catch {
    // Blocked or offline. The site works the same without it.
    return null;
  }
}

/** Runs on the live site only, so local work and previews stay out of the numbers. */
export function startAnalytics() {
  if (window.location.hostname === LIVE_HOSTNAME) client = loadClient();
}

export async function track(...[name, properties]: AnalyticsEvent) {
  (await client)?.capture(name, properties);
}
