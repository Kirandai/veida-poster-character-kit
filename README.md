# veida-poster-character-kit

Unlimited free AI image generator. Sign in with Google to make pictures and edit your own photos on Veida AI Image v1 with no limit and no card.

Zero-dependency Node ESM SDK, CLI, Agent Skill (`SKILL.md`), and interactive GitHub Pages studio for building print-ready poster prompts, consistent multi-view character turnaround sheets, and Streamable HTTP MCP configs for [Veida AI](https://veida.ai/).

- **Interactive Browser Studio (GitHub Pages)**: https://kirandai.github.io/veida-poster-character-kit/
- **Official Studio**: [Veida AI](https://veida.ai/)
- **Remote MCP Endpoint**: https://veida.ai/api/mcp

## Features

1. **Poster Layout Spec Builder (`buildPosterPrompt`)**: Reserves headline safe zones, aspect ratios (`2:3`, `3:4`, `4:5`, `16:9`), and limited-ink color harmony before rendering.
2. **Character Turnaround Spec Builder (`buildCharacterSheetPrompt`)**: Locks horizontal baselines, front/side/back views, and expression insets for consistent concept art.
3. **Streamable HTTP MCP Client (`callVeidaMcp` & `createMcpClientConfig`)**: Connects Cursor, Windsurf, Claude Desktop, or Node scripts directly to `https://veida.ai/api/mcp` with zero external packages.

## Quick Start

```bash
git clone https://github.com/Kirandai/veida-poster-character-kit.git
cd veida-poster-character-kit
npm test

# Build a structured poster prompt
node bin/veida-kit.mjs poster --subject "autumn jazz quartet under warm spotlight" --headline "OCTOBER LIVE" --ratio 2:3

# Build a multi-view character turnaround prompt
node bin/veida-kit.mjs character-sheet --character "skyship navigator in brass goggles and linen coat"

# Output ready-to-paste MCP client JSON
node bin/veida-kit.mjs mcp-config --client cursor
```

## Direct Studio & Reference Endpoints

Explore image creation, photo editing, and generation-limit references directly on [Veida AI](https://veida.ai/):

- Official studio home: https://veida.ai/
- All image generators & photo editor: https://veida.ai/image
- Poster creation workflow: https://veida.ai/image/ai-poster-generator
- Character turnaround reference sheets: https://veida.ai/image/ai-character-sheet-generator
- Grok image generation limit breakdown: https://veida.ai/image/grok-image-generation-limit
- Gemini image generation limit breakdown: https://veida.ai/image/gemini-image-generation-limit
- One-sentence person removal: https://veida.ai/image/remove-person-from-photo
- Remote Streamable HTTP MCP: https://veida.ai/api/mcp
- Machine-readable `llms.txt`: https://veida.ai/llms.txt

## Ecosystem Companions

- Photo Edit MCP SDK & Workbench: https://github.com/Kirandai/veida-photo-edit-mcp
- Ed25519-Signed Agent Skill on Skilo: https://skilo.xyz/s/yCnCLnBd
- French Interactive Prompt Artifact: https://botbin.io/xvg4x4
- Belgian RSS Feed & Updates: https://rsc.rmdes.be/u/veidaai

## License

MIT
