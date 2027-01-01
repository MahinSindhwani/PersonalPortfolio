export interface Project {
  name: string;
  description: string;
  stack: string[];
  award?: string;
  githubUrl?: string;
  liveUrl?: string;
  screenshot?: string;
}

/** What the notes.md preview shows for a project that is not live. */
export interface ProjectNotes {
  status: string;
  text: string;
  /** What is done and what comes next, such as "built" or "next". */
  progress: { label: string; text: string }[];
}

export interface NotebookProject extends Project {
  notes: ProjectNotes;
}

export const SHIPPED: Project[] = [
  {
    name: 'Court IQ',
    description: 'Badminton app for friends that makes fair teams, records matches and ranks players.',
    stack: ['flutter', 'dart', 'firebase'],
    githubUrl: 'https://github.com/MahinSindhwani/court-iq',
  },
  {
    name: 'IntuitiveCS',
    description: 'Interactive logic visualizer, co-developed and used in COMP 1002 at Memorial.',
    stack: ['react', 'javascript', 'reactflow'],
    liveUrl: 'https://intuitivecs.ca',
    githubUrl: 'https://github.com/Intuitive-CS-Organisation/IntuitiveCS',
  },
  {
    name: 'Marketplace Negotiator',
    description: 'Scrapes Facebook Marketplace and drafts personalized inquiries with the OpenAI API.',
    stack: ['python', 'selenium', 'openai'],
    githubUrl: 'https://github.com/MahinSindhwani/Marketplace-Negotiator-for-students',
  },
  {
    name: 'This website',
    description: 'Rebuilt from vanilla JS into React and TypeScript. No video backgrounds were harmed.',
    stack: ['react', 'typescript', 'vite'],
    githubUrl: 'https://github.com/MahinSindhwani/PersonalPortfolio',
  },
];

/** Building, planned or concluded. A project moves to SHIPPED once it is live. */
export const NOTEBOOK: NotebookProject[] = [
  {
    name: 'Yoyu',
    description: 'A personal agent that turns deadlines, calendar and to-dos into what to do next.',
    stack: ['react', 'fastify', 'typescript'],
    notes: {
      status: 'building',
      text: 'Yoyu means breathing room. It brings assignments, calendar and to-dos into one dashboard, on top of the apps you already use.',
      progress: [
        { label: 'first', text: 'Sync Notion, Google Calendar and Brightspace' },
        { label: 'next', text: 'Suggest priorities from due dates and grades' },
        { label: 'later', text: 'An all-clear view when nothing needs attention' },
      ],
    },
  },
  {
    name: 'Atelier',
    description: 'A Claude Code plugin where one lead model directs cheaper apprentices, and I still learn the code.',
    stack: ['claude code plugin'],
    notes: {
      status: 'planned',
      text: 'AI can write code faster than I can understand it. Atelier keeps me in control and teaches me what gets built.',
      progress: [
        { label: 'first', text: 'A lead model that hands work to apprentices' },
        { label: 'next', text: 'A concept map of the CS ideas I run into' },
        { label: 'later', text: 'A live dashboard of decisions and results' },
      ],
    },
  },
  {
    name: "B'y Your Side",
    award: '1st at IBM watsonx Hackathon 2026',
    description:
      'Healthcare AI assistant that blends patient records with wearable vitals to personalize health alerts.',
    stack: ['ibm watsonx', 'python', 'react', 'javascript'],
    notes: {
      status: 'prototype, concluded',
      text: 'We won, spent some time taking it further, and decided to stop there.',
      progress: [{ label: 'built', text: 'Alerts personalized from records and vitals' }],
    },
  },
];
