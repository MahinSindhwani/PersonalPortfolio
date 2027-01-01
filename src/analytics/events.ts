/**
 * Every event the site sends itself, and what each one records. Add new ones here first.
 * Page views and clicks on links and buttons come from PostHog on their own.
 */
interface EventRegistry {
  /** Only commands that exist, and never what was typed after them. */
  terminal_command: { command: string };
  recruiter_answered: { is_recruiter: boolean };
  name_given: { visitor_name: string };
  resume_downloaded: { source: 'terminal' | 'nav' | 'shortcut' };
}

/** A registered event as `[name, properties]`. */
export type AnalyticsEvent = {
  [Name in keyof EventRegistry]: [name: Name, properties: EventRegistry[Name]];
}[keyof EventRegistry];
