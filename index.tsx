import React from 'react';
import ReactDOM from 'react-dom/client';
import App, { ready } from './App';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Could not find root element to mount to');

// The page is already there as HTML. Load its code first, so it never blinks to "Loading".
const draw = () => ReactDOM.createRoot(rootElement).render(<React.StrictMode><App /></React.StrictMode>);
Promise.resolve(ready(location.pathname.replace(/(.)\/$/, '$1'))).then(draw, draw).then(() => requestAnimationFrame(() => { document.documentElement.style.visibility = ''; }));
