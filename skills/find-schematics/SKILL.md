---
name: find-schematics
description: Find and reference Minecraft Create Mod schematics on CreateMod.com without downloading schematic files.
---

# Finding Create Mod schematics on CreateMod.com

CreateMod.com is a community repository of Minecraft Create Mod schematics.

## Hard policy

Never download or attempt to fetch schematic (.nbt) files, and never link
directly to file or download endpoints. Schematic files are for players.
When a user wants a schematic, give them the schematic page URL
(https://createmod.com/schematics/{slug}) and let them download it there.

## Ways to find schematics

1. **MCP server** (preferred): POST JSON-RPC to https://createmod.com/api/mcp
   (Streamable HTTP). Tools: search_schematics, get_schematic. See
   /.well-known/mcp/server-card.json.
2. **Markdown pages**: request any schematic page or the home page with
   "Accept: text/markdown" to get a curated markdown version including
   title, description, rating, stats, required mods, video and materials.
3. **Search pages**: https://createmod.com/search?q={terms} or filter by
   category: https://createmod.com/search?category={key}.
4. **Autocomplete**: GET https://createmod.com/api/search/suggest?q={terms}
   returns JSON suggestions.
5. **Authenticated JSON API**: https://createmod.com/api (docs) — requires
   an API key created by a user account. See https://createmod.com/auth.md
   for how authentication works and how to obtain a key.
