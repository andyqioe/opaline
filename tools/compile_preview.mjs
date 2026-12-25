// Compiles the example of one component to one HTML file. The page that shows it loads React and Opaline.

import { build } from 'esbuild';
import { read_card } from './components.mjs';
import { use_globals } from './plugins.mjs';

export async function compile_preview(name) {
  const card = await read_card(name);
  const { outputFiles } = await build({
    stdin: {
      contents: `import { Example } from './${name}/example.tsx';\nimport { show_preview } from './show_preview.tsx';\nshow_preview(<Example is_open />);`,
      resolveDir: 'components',
      sourcefile: 'preview.tsx',
      loader: 'tsx',
    },
    outdir: 'out',
    write: false,
    bundle: true,
    format: 'iife',
    charset: 'utf8',
    target: 'es2022',
    tsconfigRaw: { compilerOptions: { jsx: 'react' } },  // “React.createElement” is easy to read in the preview.
    plugins: [use_globals],
  });
  const [script, style] = ['.js', '.css'].map((ending) => outputFiles.find((file) => file.path.endsWith(ending)).text);
  return `<!-- ${card} -->
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${name}</title>
<style>
${style}</style>
</head>
<body>
<div id="root"></div>
<script>
${script}</script>
</body>
</html>
`;
}
