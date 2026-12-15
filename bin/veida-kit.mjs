#!/usr/bin/env node
import { buildPosterPrompt, buildCharacterSheetPrompt, createMcpClientConfig } from '../src/index.mjs';

const [cmd, ...rest] = process.argv.slice(2);

function getFlag(name, fallback = '') {
  const idx = rest.indexOf(`--${name}`);
  return idx >= 0 && rest[idx + 1] ? rest[idx + 1] : fallback;
}

if (cmd === 'poster') {
  const subject = getFlag('subject', 'a minimalist jazz quartet silhouetted under warm spotlight');
  const headline = getFlag('headline', 'AUTUMN SESSIONS');
  const ratio = getFlag('ratio', '2:3');
  console.log(buildPosterPrompt({ subject, headline, aspectRatio: ratio }));
} else if (cmd === 'character-sheet') {
  const character = getFlag('character', 'a courier ranger wearing a weatherproof cloak and brass compass');
  const genre = getFlag('genre', '2D cel-shaded adventure game concept art');
  console.log(buildCharacterSheetPrompt({ character, genre }));
} else if (cmd === 'mcp-config') {
  const client = getFlag('client', 'cursor');
  console.log(JSON.stringify(createMcpClientConfig({ client }), null, 2));
} else {
  console.log([
    'veida-kit — Zero-dependency poster, character sheet & MCP helper for Veida AI (https://veida.ai/)',
    '',
    'Commands:',
    '  veida-kit poster --subject "..." [--headline "..."] [--ratio 2:3]',
    '  veida-kit character-sheet --character "..." [--genre "..."]',
    '  veida-kit mcp-config [--client cursor|claude-desktop]',
  ].join('\n'));
}
