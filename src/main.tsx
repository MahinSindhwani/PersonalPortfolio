import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-700.css';
import { startAnalytics } from './analytics/posthog';
import { printConsoleMessage } from './lib/consoleMessage';
import { showsNewSite } from './lib/preview';

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element');

const isNewSite = showsNewSite();
// Each version brings its own styles, so only the one being shown is loaded.
const { default: App } = isNewSite ? await import('./App') : await import('./legacy/App');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

if (isNewSite) printConsoleMessage();
startAnalytics();
