// The files that esbuild loads and that are not TypeScript.

declare module '*.glsl' {
  const source: string;
  export default source;
}

declare module '*.css';
