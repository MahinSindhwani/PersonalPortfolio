import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-700.css';
import './styles/global.css';
import App from './App';
import { startAnalytics } from './lib/analytics';
import { trackClicks } from './lib/clickTracking';
import { printConsoleMessage } from './lib/consoleMessage';

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

printConsoleMessage();
startAnalytics();
trackClicks();
