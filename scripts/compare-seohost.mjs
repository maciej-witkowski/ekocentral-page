import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, relative } from 'node:path';

const target = process.env.SEOHOST_SSH_TARGET;
if (!/^[a-zA-Z0-9_][a-zA-Z0-9_-]*@[a-zA-Z0-9.-]+$/.test(target || '')) {
  throw Error('Set SEOHOST_SSH_TARGET to user@host');
}
const ssh = join(homedir(), '.ssh');
const root = process.argv[2] || 'out';
const files = readdirSync(root, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile() && !['.DS_Store', 'Archiwum.zip'].includes(entry.name));
const output = execFileSync('ssh', [
  '-T', '-oBatchMode=yes', '-oIdentitiesOnly=yes', '-oStrictHostKeyChecking=yes',
  '-oConnectTimeout=10', '-oUserKnownHostsFile=' + join(ssh, 'ekocentral_hosts'),
  '-i', join(ssh, 'ekocentral_seohost'), '-p', '57185',
  target, 'echo unexpected-shell',
], { encoding: 'utf8' });
const live = new Map();
for (const line of output.trimEnd().split('\n')) {
  const match = /^([a-f0-9]{64})  \.\/(.+)$/.exec(line);
  if (!match) throw Error('Expected only the restricted SHA-256 manifest');
  live.set(match[2], match[1]);
}
let matched = 0;
for (const entry of files) {
  const path = join(entry.parentPath, entry.name);
  const name = relative(root, path);
  const hash = createHash('sha256').update(readFileSync(path)).digest('hex');
  if (live.get(name) === hash) matched++;
  else console.log(live.has(name) ? 'Changed' : 'Local only', name);
  live.delete(name);
}
let metadata = 0;
for (const name of live.keys()) {
  if (name.startsWith('__MACOSX/')) metadata++;
  else console.log('Server only', name);
}
console.log({ matched, local: files.length, serverOnly: live.size - metadata, metadata });
if (matched !== files.length || live.size !== metadata) process.exitCode = 1;
