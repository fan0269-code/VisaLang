const assert = require('node:assert/strict');
const fs = require('node:fs');

const css = fs.readFileSync('src/styles/global.css', 'utf8');

function blockAfter(selector) {
  const start = css.indexOf(selector);
  assert.notEqual(start, -1, `missing ${selector}`);
  const open = css.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    else if (css[i] === '}') {
      depth -= 1;
      if (depth === 0) return css.slice(open + 1, i);
    }
  }
  assert.fail(`unclosed ${selector}`);
}

function declarations(block) {
  const tokens = new Map();
  for (const match of block.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
    tokens.set(match[1], match[2].trim());
  }
  return tokens;
}

function resolve(tokens, name, seen = new Set()) {
  assert.ok(!seen.has(name), `token cycle at ${name}`);
  seen.add(name);
  const value = tokens.get(name);
  assert.ok(value, `missing ${name}`);
  const variable = value.match(/^var\((--[a-z0-9-]+)\)$/i);
  if (variable) return resolve(tokens, variable[1], seen);
  const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  assert.ok(hex, `${name} is not a hex color: ${value}`);
  const digits = hex[1].length === 3 ? hex[1].replace(/./g, (channel) => channel + channel) : hex[1];
  return digits.toLowerCase();
}

function luminance(hex) {
  const channels = [0, 2, 4].map((offset) => {
    const channel = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(foreground, background) {
  const lighter = Math.max(luminance(foreground), luminance(background));
  const darker = Math.min(luminance(foreground), luminance(background));
  return (lighter + 0.05) / (darker + 0.05);
}

const light = declarations(blockAfter(':root {'));
const dark = new Map(light);
for (const [name, value] of declarations(blockAfter(':root:not([data-theme="light"])'))) {
  dark.set(name, value);
}

const pairs = [
  ['ink/bg', '--od-ink', '--od-bg'],
  ['ink/surface', '--od-ink', '--od-surface'],
  ['copy/bg', '--od-copy', '--od-bg'],
  ['copy/surface', '--od-copy', '--od-surface'],
  ['muted/surface', '--od-muted', '--od-surface'],
  ['muted/surface-alt', '--od-muted', '--od-surface-alt'],
  ['primary/bg', '--od-primary', '--od-bg'],
  ['primary/surface', '--od-primary', '--od-surface'],
  ['on-primary/primary', '--on-primary', '--od-primary'],
  ['success/success-soft', '--success', '--success-soft'],
  ['risk/risk-soft', '--risk', '--risk-soft'],
  ['warning/warning-soft', '--warning', '--warning-soft'],
  ['focus/bg', '--focus', '--od-bg'],
];

for (const [theme, tokens] of [['light', light], ['dark', dark]]) {
  for (const [name, foreground, background] of pairs) {
    const ratio = contrast(resolve(tokens, foreground), resolve(tokens, background));
    assert.ok(ratio >= 4.5, `${theme} ${name} is ${ratio.toFixed(2)}:1`);
  }
}

assert.equal(resolve(light, '--od-muted'), '6d655a', 'light muted is the phase-2 value');
assert.equal(resolve(dark, '--od-muted'), '94949a', 'dark muted is the phase-2 value');
assert.equal(resolve(light, '--on-primary'), 'ffffff', 'light on-primary stays white');
assert.equal(resolve(dark, '--on-primary'), '0d1725', 'dark on-primary stays dark');

console.log('contrast pairs passed');
