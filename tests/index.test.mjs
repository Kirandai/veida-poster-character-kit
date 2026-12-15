import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_MCP_ENDPOINT,
  buildPosterPrompt,
  buildCharacterSheetPrompt,
  createMcpClientConfig,
  callVeidaMcp,
} from '../src/index.mjs';

test('buildPosterPrompt structures headline slot and ratio', () => {
  const out = buildPosterPrompt({
    subject: 'retro train crossing alpine bridge',
    headline: 'ALPINE EXPRESS',
    aspectRatio: '2:3',
  });
  assert.match(out, /2:3/);
  assert.match(out, /ALPINE EXPRESS/);
  assert.match(out, /retro train crossing alpine bridge/);
});

test('buildCharacterSheetPrompt locks views and expressions', () => {
  const out = buildCharacterSheetPrompt({
    character: 'cybernetic botanist with copper satchel',
    views: ['front view', 'three-quarter view', 'back view'],
    expressions: ['calm', 'focused'],
  });
  assert.match(out, /three-quarter view/);
  assert.match(out, /cybernetic botanist/);
  assert.match(out, /identical height/);
});

test('createMcpClientConfig targets official Streamable HTTP endpoint', () => {
  const cursorCfg = createMcpClientConfig({ client: 'cursor' });
  assert.equal(cursorCfg.mcpServers['veida-ai'].url, DEFAULT_MCP_ENDPOINT);
  const claudeCfg = createMcpClientConfig({ client: 'claude-desktop' });
  assert.ok(claudeCfg.mcpServers['veida-ai'].args.includes(DEFAULT_MCP_ENDPOINT));
});

test('callVeidaMcp posts JSON-RPC 2.0 payload', async () => {
  let captured = null;
  const mockFetch = async (url, init) => {
    captured = { url, body: JSON.parse(init.body) };
    return { ok: true, json: async () => ({ jsonrpc: '2.0', id: 1, result: { tools: [] } }) };
  };
  const res = await callVeidaMcp('tools/list', {}, { fetchImpl: mockFetch });
  assert.equal(captured.url, DEFAULT_MCP_ENDPOINT);
  assert.equal(captured.body.method, 'tools/list');
  assert.deepEqual(res.result.tools, []);
});
