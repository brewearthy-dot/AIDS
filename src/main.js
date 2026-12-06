import { html, ReactDOM } from './lib/reactBridge.js';
import { App } from './App.js';

const rootEl = document.getElementById('root');
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(html`<${App} />`);
}
