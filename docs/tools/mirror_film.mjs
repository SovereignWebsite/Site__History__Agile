#!/usr/bin/env node
// Copy one signed version of a studio film into this site, byte for byte, in the studio's own layout.
// Usage: node docs/tools/mirror_film.mjs <production> <version> <signed digest> [--out site/productions]
// Refuses unless the manifest's own digest equals the signed digest AND every file's SHA-256 matches the manifest.
// Nothing is written unless every check passes.
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
const [prod, ver, signed] = process.argv.slice(2);
const out = process.argv.includes('--out') ? process.argv[process.argv.indexOf('--out') + 1] : 'site/productions';
const BASE = 'https://studio.agents.sovereignweb.site/productions/';
if (!prod || !/^v\d+\.\d+(-[a-z]+)?$/.test(ver || '') || !/^[0-9a-f]{64}$/.test(signed || '')) { console.error('usage: mirror_film.mjs <production> <version> <signed sha256 digest>'); process.exit(2); }
const sha = b => createHash('sha256').update(b).digest('hex');
const get = async u => { const r = await fetch(u); if (r.status !== 200) throw new Error(`${r.status} ${u}`); return Buffer.from(await r.arrayBuffer()); };
const mBuf = await get(`${BASE}${prod}/${ver}/manifest.json`); const m = JSON.parse(mBuf);
if (m.production !== prod || m.version !== ver) throw new Error('the manifest names another production or version');
const lines = m.files.map(f => `${f.sha256}  ${f.path}\n`).join('');
if (sha(lines) !== m.digest) throw new Error(`the manifest's digest does not match its own file list`);
if (m.digest !== signed) throw new Error(`the manifest's digest ${m.digest} is not the signed digest ${signed}`);
const files = [];
for (const f of m.files) {
  if (f.path.includes('..') || f.path.startsWith('/')) throw new Error(`unsafe path ${f.path}`);
  const b = await get(BASE + f.path); if (sha(b) !== f.sha256) throw new Error(`${f.path} does not match the manifest`);
  files.push([f.path, b]);
}
for (const [p, b] of [...files, [`${prod}/${ver}/manifest.json`, mBuf]]) { const t = join(out, p); mkdirSync(dirname(t), { recursive: true }); writeFileSync(t, b); }
console.log(`mirrored ${prod} ${ver}: ${files.length} files, every SHA-256 matches, manifest digest ${m.digest} = the signed digest`);
