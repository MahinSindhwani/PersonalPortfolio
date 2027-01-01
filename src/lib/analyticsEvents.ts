export type ResumeSource = 'terminal' | 'nav' | 'shortcut';

export type AnalyticsEvent =
  /** Only commands that exist, and never what was typed after them. */
  | { name: 'terminal_command'; properties: { command: string } }
  | { name: 'recruiter_answered'; properties: { is_recruiter: boolean } }
  | { name: 'name_given'; properties: { visitor_name: string } }
  | { name: 'resume_downloaded'; properties: { source: ResumeSource } };
