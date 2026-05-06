import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.css';
import { installTracking } from './tracking';

installTracking();

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('root element missing');
createRoot(rootEl).render(<App />);
