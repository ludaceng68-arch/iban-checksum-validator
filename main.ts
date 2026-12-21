// Bulk IBAN checksum validator: /input/*.in -> /output/*.out, else stdin -> stdout.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function check(line: string): string {
  const s = line.replace(/\r$/, '').replaceAll(' ', '').toUpperCase();
  const cc = /^[A-Z]{2}/.test(s) ? s.slice(0, 2) : 'XX';
  let valid = s.length >= 15 && s.length <= 34 && /^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(s);
  if (valid) {
    let rem = 0;
    const t = s.slice(4) + s.slice(0, 4);
    for (const ch of t) {
      const c = ch.charCodeAt(0);
      rem = c <= 57 ? (rem * 10 + c - 48) % 97 : (rem * 100 + c - 55) % 97;
    }
    valid = rem === 1;
  }
  return cc + (valid ? ' VALID' : ' INVALID');
}

function run(text: string): string {
  const lines = text.split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
  return lines.length ? lines.map(check).join('\n') + '\n' : '';
}

const files = existsSync('/input')
  ? readdirSync('/input').filter((f) => f.endsWith('.in')).sort()
  : [];
if (files.length) {
  mkdirSync('/output', { recursive: true });
  for (const f of files) {
    writeFileSync(join('/output', f.slice(0, -3) + '.out'), run(readFileSync(join('/input', f), 'utf8')));
  }
} else {
  process.stdout.write(run(readFileSync(0, 'utf8')));
}
