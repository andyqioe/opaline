// Converts tokens.json to CSS. The layout is the same as the Design System page writes.

const _ALIAS = /^\{(.+)\}$/;

function _write_value(value) {
  const alias = _ALIAS.exec(value);
  return alias ? `var(--${alias[1]})` : value;
}

function _read_theme(token, theme_id) {
  return typeof token.value === 'string' ? token.value : token.value[theme_id];
}

function _write_block(selector, lines) {
  return `${selector} {\n${lines.map((line) => `  ${line}`).join('\n')}\n}\n`;
}

function _write_theme({ color }, theme, index) {
  const selector = index === 0 ? `:root, [data-theme="${theme.id}"]` : `[data-theme="${theme.id}"]`;
  const lines = color.tokens
    .filter((token) => index === 0 || typeof token.value !== 'string')
    .map((token) => `--${token.name}: ${_write_value(_read_theme(token, theme.id))};`);
  return _write_block(selector, lines);
}

function _write_lengths(tokens) {
  const { color, type, ...families } = tokens;
  const lines = Object.values(families)
    .filter((family) => Array.isArray(family.tokens))
    .flatMap((family) => family.tokens)
    .map((token) => `--${token.name}: ${token.value};`);
  const fonts = Object.entries(type.families).map(([key, stack]) => `--font-${key}: ${stack};`);
  return _write_block(':root', [...lines, ...fonts]);
}

function _write_font({ family, file, weight, style }) {
  return _write_block('@font-face', [
    `font-family: "${family}";`,
    `src: url("${file}") format("woff2");`,
    `font-weight: ${weight};`,
    `font-style: ${style};`,
    'font-display: swap;',
  ]);
}

function _write_style(group, style) {
  return _write_block(`.${style.name}`, [
    `font-family: var(--font-${style.family ?? group.family});`,
    `font-size: ${style.fontSize};`,
    `line-height: ${style.lineHeight};`,
    `font-weight: ${style.fontWeight};`,
    ...(style.letterSpacing ? [`letter-spacing: ${style.letterSpacing};`] : []),
  ]);
}

/** Returns the complete text of tokens.css. */
export function compile_tokens(tokens) {
  const themes = tokens.color.themes.map((theme, index) => _write_theme(tokens, theme, index));
  const styles = tokens.type.groups.flatMap((group) => group.styles.map((style) => _write_style(group, style)));
  return [
    `/* ${tokens.name} — generated from tokens.json */\n`,
    ...themes,
    _write_lengths(tokens),
    ...tokens.type.fonts.map(_write_font),
    ...styles,
  ].join('\n');
}
