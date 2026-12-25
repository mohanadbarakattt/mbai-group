import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { ready } from './App';
import { page } from './components/Seo';

/** Draws one page as HTML. Used by scripts/prerender.mjs after the build. */
export async function render(path: string) {
  await ready(path);
  page.current = null;
  const html = renderToString(<App path={path} />);
  return { html, seo: page.current! };
}
