import { cpSync, writeFileSync } from 'node:fs';

const output = new URL('./dist/', import.meta.url);
cpSync(new URL('./public/', import.meta.url), output, { recursive: true });
writeFileSync(new URL('site-mode.js', output), 'export const browserDemo = true;\n');
writeFileSync(new URL('.nojekyll', output), '');
