// The module that the build makes from the folders of the components.

declare module 'catalog' {
  import type { ComponentType } from 'react';

  export interface Part {
    name: string;
    group: string;
    /** The height of the example, in px. */
    height: number;
    /** The first sentence of the guide. */
    summary: string;
    /** The first code sample of the guide. */
    sample: string;
    Example: ComponentType;
  }

  export const PARTS: readonly Part[];
}
