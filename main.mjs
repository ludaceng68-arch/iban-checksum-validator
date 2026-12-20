// Fastest Bulk IBAN Checksum Validator in Node
// Reads one candidate IBAN per line from /input/<id>.in and writes
// '<CC> VALID' / '<CC> INVALID' (XX when fewer than two leading ASCII
// letters) per line to /output/<id>.out. With no /input/*.in files it
// falls back to stdin -> stdout (the public sample mode).
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

function validateText(text) {
  const lines = text.split('\n');
  // A trailing newline terminates the last line; it is not an extra line.
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  const out = new Array(lines.length);
  for (let i = 0; i < lines.length; i++) {
    let s = lines[i];
    if (s.endsWith('\r')) s = s.slice(0, -1);
    // Strip spaces and uppercase first, per the brief. Bulk inputs are
    // usually already compact uppercase, so only pay for the rewrite
    // when a space or lowercase letter is actually present.
    if (s.includes(' ') || /[a-z]/.test(s)) {
      s = s.replace(/ /g, '').toUpperCase();
    }
    const c0 = s.charCodeAt(0), c1 = s.charCodeAt(1);
    const cc = (c0 >= 65 && c0 <= 90 && c1 >= 65 && c1 <= 90)
      ? s.slice(0, 2) : 'XX';
    let valid = false;
    const n = s.length;
    if (n >= 15 && n <= 34 && cc !== 'XX') {
      const d2 = s.charCodeAt(2), d3 = s.charCodeAt(3);
      if (d2 >= 48 && d2 <= 57 && d3 >= 48 && d3 <= 57) {
        valid = true;
        // ISO 13616 mod-97 over the rearranged string (first 4 moved to
        // the end), letters counting as 10..35. One pass both checks
        // /^[A-Z]{2}\d{2}[A-Z0-9]+$/ and accumulates the remainder.
        let rem = 0;
        for (let k = 0; k < n; k++) {
          const code = s.charCodeAt(k < n - 4 ? k + 4 : k - (n - 4));
          if (code >= 48 && code <= 57) {
            rem = (rem * 10 + (code - 48)) % 97;
          } else if (code >= 65 && code <= 90) {
            rem = (rem * 100 + (code - 55)) % 97;
          } else {
            valid = false;
            break;
          }
        }
        if (valid && rem !== 1) valid = false;
      }
    }
    out[i] = cc + (valid ? ' VALID' : ' INVALID');
  }
  return out.length ? out.join('\n') + '\n' : '';
}

let inputFiles = [];
try {
  if (existsSync('/input')) {
    inputFiles = readdirSync('/input').filter((f) => f.endsWith('.in')).sort();
  }
} catch { inputFiles = []; }

if (inputFiles.length) {
  mkdirSync('/output', { recursive: true });
  for (const f of inputFiles) {
    const text = readFileSync(join('/input', f), 'utf8');
    writeFileSync(join('/output', f.slice(0, -3) + '.out'), validateText(text));
  }
} else {
  process.stdout.write(validateText(readFileSync(0, 'utf8')));
}
