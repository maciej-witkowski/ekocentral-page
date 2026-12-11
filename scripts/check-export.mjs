import { existsSync, readFileSync, readdirSync, unlinkSync } from 'node:fs';
import assert from 'node:assert/strict';

const target = process.argv[2];
assert(['pages', 'seohost'].includes(target));
const pages = target === 'pages';
const prefix = pages ? '/ekocentral-page' : '';
const read = file => readFileSync('out/' + file, 'utf8');
if (pages && existsSync('out/send-email.php')) unlinkSync('out/send-email.php');
if (!pages) assert(read('send-email.php').includes('<?php'));
for (const path of ['kontakt/', 'privacy-policy/']) {
  const html = read(path + 'index.html');
  assert(html.includes('0001246214') && html.includes('967-149-96-00'), path);
}
assert.equal(read('kontakt/index.html').includes('<form'), !pages);
assert(read('index.html').includes('href="' + prefix + '/kontakt/"'));
for (const file of readdirSync('out', { recursive: true })) {
  assert(!/\.(zip|pem|env)$/i.test(file), file);
  if (!file.endsWith('.html')) continue;
  const html = read(file);
  for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
    const path = url.split(/[?#]/)[0];
    assert(path.startsWith(prefix + '/'), file + ' ' + path);
    const local = 'out' + path.slice(prefix.length);
    assert(existsSync(local), file + ' ' + local);
  }
}
console.log('Verified export for ' + target);
