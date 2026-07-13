# createmod-mcp

MCP server for [CreateMod.com](https://createmod.com) — search and reference
Minecraft Create Mod schematics from any MCP client.

This package is a thin stdio bridge (via
[mcp-remote](https://www.npmjs.com/package/mcp-remote)) to the public,
read-only remote server at `https://createmod.com/api/mcp`. If your client
supports remote MCP servers over streamable HTTP, connect to that URL
directly instead — no package needed, no authentication required.

## Usage

```jsonc
// For stdio-only MCP clients:
{
  "mcpServers": {
    "createmod": {
      "command": "npx",
      "args": ["-y", "createmod-mcp"]
    }
  }
}
```

Claude Code (direct remote connection, preferred):

```
claude mcp add --transport http createmod https://createmod.com/api/mcp
```

## Tools

- `search_schematics` — search the schematic library by terms and category
- `get_schematic` — details for one schematic: description, author, rating,
  game versions, required mods, video

Schematic (.nbt) files are deliberately not exposed to agents — users are
directed to the schematic page to download.

## License

MIT
