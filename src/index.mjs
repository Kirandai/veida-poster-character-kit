export const DEFAULT_MCP_ENDPOINT = 'https://veida.ai/api/mcp';

const POSTER_RATIOS = {
  '2:3': 'cinema / concert vertical poster (2:3)',
  '3:4': 'gallery exhibition print (3:4)',
  '4:5': 'social campaign vertical poster (4:5)',
  '16:9': 'widescreen event banner (16:9)',
};

export function buildPosterPrompt({
  subject,
  headline = '',
  style = 'Swiss editorial grid, clean typography margins',
  aspectRatio = '2:3',
  palette = 'warm off-white paper stock, deep charcoal ink, cobalt accent',
} = {}) {
  if (!subject || !String(subject).trim()) {
    throw new Error('subject is required');
  }
  const ratioDesc = POSTER_RATIOS[aspectRatio] || `custom poster ratio (${aspectRatio})`;
  const titleSlot = headline
    ? `Reserve the top 22% negative space for display headline "${headline.trim()}".`
    : 'Reserve the top 22% clean negative space for a display headline.';
  return [
    `Create a print-ready ${ratioDesc} featuring ${subject.trim()}.`,
    titleSlot,
    `Visual direction: ${style.trim()}.`,
    `Color palette: ${palette.trim()}.`,
    'Keep focal silhouette high-contrast with crisp outer safe margins and zero unintended garbled text.',
  ].join(' ');
}

export function buildCharacterSheetPrompt({
  character,
  genre = 'stylized animation concept art',
  views = ['front view', 'side profile', 'back view'],
  expressions = ['neutral', 'determined', 'smiling'],
  outfit = 'consistent silhouette with clearly readable seam lines and color blocks',
} = {}) {
  if (!character || !String(character).trim()) {
    throw new Error('character is required');
  }
  const viewList = Array.isArray(views) && views.length ? views.join(', ') : 'front view, side profile, back view';
  const exprList = Array.isArray(expressions) && expressions.length ? expressions.join(', ') : 'neutral, smiling';
  return [
    `Full-body character turnaround reference sheet of ${character.trim()} in ${genre.trim()} style.`,
    `Layout: ${viewList} aligned on a single horizontal baseline on a neutral light gray studio background.`,
    `Expression inset row: ${exprList}.`,
    `Costume consistency: ${outfit.trim()}.`,
    'Maintain identical height, head-to-body proportions, eye color, and wardrobe markings across every pose.',
  ].join(' ');
}

export function createMcpClientConfig({ client = 'cursor', endpoint = DEFAULT_MCP_ENDPOINT } = {}) {
  if (client === 'claude-desktop') {
    return {
      mcpServers: {
        'veida-ai': {
          command: 'npx',
          args: ['-y', 'mcp-remote', endpoint],
        },
      },
    };
  }
  return {
    mcpServers: {
      'veida-ai': {
        url: endpoint,
        transport: 'streamable-http',
      },
    },
  };
}

export async function callVeidaMcp(method, params = {}, { endpoint = DEFAULT_MCP_ENDPOINT, fetchImpl = globalThis.fetch } = {}) {
  if (typeof fetchImpl !== 'function') {
    throw new Error('fetch implementation required');
  }
  const res = await fetchImpl(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: Date.now(),
      method,
      params,
    }),
  });
  if (!res.ok) {
    throw new Error(`MCP endpoint returned HTTP ${res.status}`);
  }
  return res.json();
}
