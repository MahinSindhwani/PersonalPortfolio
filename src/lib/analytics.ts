import type { PostHog } from 'posthog-js/dist/module.slim.no-external';
import type { AnalyticsEvent } from './analyticsEvents';

// Made to be public: it can only send events, not read them.
const PROJECT_KEY = 'phc_BbDJa4QmdM49nRvR6es9QApBg4wMEVZawmdMQaJ6fRzH';
// PostHog's managed proxy, set up as a CNAME record on the domain.
const API_HOST = 'https://e.msindhwani.dev';
const APP_HOST = 'https://us.posthog.com';
const LIVE_HOSTNAME = 'msindhwani.dev';

let client: Promise<PostHog | null> | null = null;

async function loadClient(): Promise<PostHog | null> {
  try {
    const { default: posthog } = await import('posthog-js/dist/module.slim.no-external');
    posthog.init(PROJECT_KEY, {
      api_host: API_HOST,
      ui_host: APP_HOST,
      defaults: '2026-08-30',
      persistence: 'memory',
      person_profiles: 'never',
      capture_pageview: true,
      capture_pageleave: true,
      autocapture: false,
      rageclick: false,
      capture_dead_clicks: false,
      capture_performance: false,
      capture_exceptions: false,
      disable_session_recording: true,
      disable_surveys: true,
      advanced_disable_flags: true,
      disable_external_dependency_loading: true,
      loaded: (loaded) => {
        // No location from the IP address. The time zone is recorded instead.
        loaded.register({ $geoip_disable: true });
      },
    });
    return posthog;
  } catch {
    // Blocked or offline. The site works the same without it.
    return null;
  }
}

/** Counts visits on the live site only, so local work and previews stay out of the numbers. */
export function startAnalytics() {
  if (window.location.hostname === LIVE_HOSTNAME) client = loadClient();
}

export async function track({ name, properties }: AnalyticsEvent) {
  (await client)?.capture(name, properties);
}
