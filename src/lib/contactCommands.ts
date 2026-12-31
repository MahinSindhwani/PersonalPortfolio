import { PROFILE } from '../data/profile';

export interface ContactCommand {
  id: string;
  value: string;
  href: string;
  download?: boolean;
}

function withoutProtocol(url: string): string {
  return url.replace(/^https?:\/\//, '');
}

function withoutLeadingSlash(path: string): string {
  return path.replace(/^\//, '');
}

export const CONTACT_COMMANDS: ContactCommand[] = [
  { id: 'email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { id: 'github', value: withoutProtocol(PROFILE.githubUrl), href: PROFILE.githubUrl },
  { id: 'linkedin', value: withoutProtocol(PROFILE.linkedinUrl), href: PROFILE.linkedinUrl },
  {
    id: 'resume',
    value: withoutLeadingSlash(PROFILE.resumePath),
    href: PROFILE.resumePath,
    download: true,
  },
];
