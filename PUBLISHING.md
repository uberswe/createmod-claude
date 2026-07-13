# Publishing checklist

Distribution channels for the CreateMod.com MCP server, in order of impact.
The remote server itself lives in the main site codebase (`/api/mcp`).

## 1. Official MCP Registry (registry.modelcontextprotocol.io)

Registers `com.createmod/schematics` (remote-only — no package required)
using [server.json](./server.json). Aggregators like PulseMCP and Glama
crawl this registry, so one publish propagates to several directories.

**Prerequisite:** the site must serve
`https://createmod.com/.well-known/mcp-registry-auth` (shipped with the
`release/tools-and-fixes` deploy). The matching Ed25519 private key is at
`~/.createmod-mcp-registry/key.pem` on the maintainer's machine — keep it
out of git; back it up in a password manager.

```bash
brew install mcp-publisher

cd createmod-claude   # directory containing server.json

PRIVATE_KEY="$(openssl pkey -in ~/.createmod-mcp-registry/key.pem -noout -text | grep -A3 'priv:' | tail -n +2 | tr -d ' :\n')"
mcp-publisher login http --domain createmod.com --private-key "${PRIVATE_KEY}"
mcp-publisher publish

# verify
curl "https://registry.modelcontextprotocol.io/v0.1/servers?search=com.createmod"
```

Re-run `mcp-publisher publish` after bumping `version` in server.json
whenever the server's tools change materially.

## 2. npm (createmod-mcp)

A stdio bridge for clients without remote MCP support, and npm-search
visibility. From `npm/`:

```bash
cd npm
npm install        # sanity check
npm publish --access public   # needs your npm account (npm adduser first)
```

## 3. Claude Code plugin (done)

This repo is the marketplace: `/plugin marketplace add uberswe/createmod-claude`.

## 4. Claude Connectors Directory (claude.ai / Desktop)

Biggest consumer reach, but submission requires a Team or Enterprise
Claude org. If that ever exists: submit at the claude.ai admin directory
portal; the server qualifies for the no-auth read-only fast path. First
add `readOnlyHint: true` tool annotations to `mcpToolDefs` in the site's
`internal/pages/mcp.go`.

## 5. Community lists (optional, PR/self-serve)

- awesome-mcp-servers (GitHub PR)
- mcp.so, Smithery, PulseMCP, Glama — most of these auto-index the
  official registry (step 1); submit manually only if a listing hasn't
  appeared after a week or two.
