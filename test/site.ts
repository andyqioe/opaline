// Serves the built files and opens them in a browser, as the Design System page does.

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname } from 'node:path';
import { type Browser, type BrowserContextOptions, type Page, chromium } from 'playwright';

export type Theme = 'light' | 'dark';
export const THEMES: readonly Theme[] = ['light', 'dark'];

const _DIST = new URL('../dist/', import.meta.url);
const _MODULES = new URL('../node_modules/', import.meta.url);
const _MEDIA_TYPES: Readonly<Record<string, string>> = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2',
};
/** The development files of React write a warning when a component does something that is not correct. */
const _LIBRARIES: Readonly<Record<string, string>> = {
  '/components/lib/react.production.min.js': 'react/umd/react.development.js',
  '/components/lib/react-dom.production.min.js': 'react-dom/umd/react-dom.development.js',
};
const _HEAD = `<link rel="stylesheet" href="/tokens.css"><link rel="stylesheet" href="/components/bundle.css">
${Object.keys(_LIBRARIES).map((path) => `<script src="${path}"></script>`).join('\n')}
<script src="/components/bundle.js"></script>`;
const _BLANK = '<!DOCTYPE html><html lang="en"><head><title>Test</title></head><body><div id="root"></div></body></html>';
/** Chromium reports the GL calls that are slow on a computer without a GPU. */
const _KNOWN_MESSAGE = /GL Driver Message|React DevTools/;

declare global {
  interface Window {
    spy: { draw_count: number; contexts: WebGL2RenderingContext[] };
  }
}

function _read_file(path: string): Promise<Buffer> {
  const library = _LIBRARIES[path];
  return readFile(library ? new URL(library, _MODULES) : new URL(`.${path}`, _DIST));
}

async function _read_page(path: string): Promise<string | Buffer> {
  if (path === '/blank.html') return _BLANK.replace('<head>', `<head>${_HEAD}`);
  const body = await _read_file(path);
  return path.endsWith('/preview.html') ? String(body).replace('<head>', `<head>${_HEAD}`) : body;
}

/** Counts the draw calls and keeps the GPU contexts, so that a test can look at them. */
function _watch_gpu(): void {
  window.spy = { draw_count: 0, contexts: [] };
  const { drawArrays: draw } = WebGL2RenderingContext.prototype;
  WebGL2RenderingContext.prototype.drawArrays = function (...area) {
    window.spy.draw_count++;
    draw.apply(this, area);
  };
  const open_context = HTMLCanvasElement.prototype.getContext as (...values: unknown[]) => unknown;
  HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, ...values: unknown[]) {
    const context = open_context.apply(this, values);
    if (context instanceof WebGL2RenderingContext) window.spy.contexts.push(context);
    return context;
  } as typeof HTMLCanvasElement.prototype.getContext;
}

/** Removes WebGL2, as a browser without a GPU does. */
export function remove_gpu(): void {
  const open_context = HTMLCanvasElement.prototype.getContext as (...values: unknown[]) => unknown;
  HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, ...values: unknown[]) {
    return String(values[0]).startsWith('webgl') ? null : open_context.apply(this, values);
  } as typeof HTMLCanvasElement.prototype.getContext;
}

export interface Visit extends BrowserContextOptions {
  readonly theme?: Theme;
  /** The state of the bench. */
  readonly state?: object;
  /** Runs in the page before all other scripts. */
  readonly before?: () => void;
}

/** An error or a warning in the page stops the test. */
async function _open_page(browser: Browser, url: string, { theme = 'light', state, before, ...options }: Visit): Promise<Page> {
  const context = await browser.newContext({ viewport: { width: 760, height: 480 }, colorScheme: theme, ...options });
  const page = await context.newPage();
  page.on('pageerror', (error) => assert.fail(error.message));
  page.on('console', (message) => {
    const is_problem = ['error', 'warning'].includes(message.type()) && !_KNOWN_MESSAGE.test(message.text());
    if (is_problem) assert.fail(message.text());
  });
  await page.addInitScript(_watch_gpu);
  if (before) await page.addInitScript(before);
  await page.addInitScript((data) => {
    Object.assign(window, { claude: { hot: { data, snapshot() {} } } });
  }, state);
  await page.addInitScript((id) => {
    document.addEventListener('readystatechange', () => { document.documentElement.dataset['theme'] ??= id; }, { once: true });
  }, theme);
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  return page;
}

export interface Site {
  open(path: string, visit?: Visit): Promise<Page>;
  stop(): Promise<void>;
}

export async function start_site(): Promise<Site> {
  const server = createServer(async (request, response) => {
    const { pathname } = new URL(request.url!, 'http://local');
    const body = await _read_page(pathname).catch(() => null);
    response.writeHead(body ? 200 : 404, { 'content-type': _MEDIA_TYPES[extname(pathname)] ?? 'text/plain' });
    response.end(body);
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  const browser = await chromium.launch();
  return {
    open: (path, visit = {}) => _open_page(browser, `http://127.0.0.1:${port}${path}`, visit),
    stop: async () => {
      await browser.close();
      server.close();
    },
  };
}

/** Waits until the stone is on the page and the GPU draws no frame for the given time. Without a rest, the test stops. */
export async function wait_rest(page: Page, rest_ms = 500): Promise<void> {
  await page.waitForSelector('[data-glisse-backdrop]', { state: 'attached' });
  await page.waitForFunction((time_ms) => new Promise((resolve) => {
    const { draw_count } = window.spy;
    setTimeout(() => resolve(draw_count > 0 && draw_count === window.spy.draw_count), time_ms);
  }), rest_ms);
}
