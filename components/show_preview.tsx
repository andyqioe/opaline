// The frame of each preview: the stone, and one example on it.

import { Stone } from 'opaline';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import './example.css';
import './show_preview.css';

export function show_preview(example: ReactNode): void {
  createRoot(document.getElementById('root')!).render(<><Stone /><div className="preview_frame">{example}</div></>);
}
