#!/usr/bin/env node
// Stdio bridge to CreateMod.com's remote MCP server. Clients that only
// speak stdio run `npx createmod-mcp`; everything is proxied to the
// streamable-http endpoint by mcp-remote.
const { spawn } = require('node:child_process');
const path = require('node:path');

const URL = 'https://createmod.com/api/mcp';

// Resolve mcp-remote's bin entry from its own package metadata so we don't
// depend on its internal file layout.
const pkg = require('mcp-remote/package.json');
const binRel = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin['mcp-remote'];
const bin = path.join(path.dirname(require.resolve('mcp-remote/package.json')), binRel);

const child = spawn(process.execPath, [bin, URL, ...process.argv.slice(2)], {
  stdio: 'inherit',
});
child.on('exit', (code) => process.exit(code ?? 0));
child.on('error', (err) => {
  console.error('createmod-mcp: failed to start mcp-remote:', err.message);
  process.exit(1);
});
