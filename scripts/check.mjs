import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { build, buildPages, dist, loadContent } from './build.mjs';

await build();
const failures = [];
const pages = new Map();
for (const route of buildPages) {
  const html = await readFile(join(dist, route.href, 'index.html'), 'utf8');
  pages.set(route.href, html);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) failures.push(`${route.href}: verwacht één h1`);
  if (!html.includes('noindex, nofollow')) failures.push(`${route.href}: preview moet noindex blijven`);
  if (!/<title>[^<]+<\/title>/.test(html)) failures.push(`${route.href}: title ontbreekt`);
  if (!/<meta name="description" content="[^"]+">/.test(html)) failures.push(`${route.href}: description ontbreekt`);
  if (/href="#"|undefined|\[object Object\]/.test(html)) failures.push(`${route.href}: ongeldige content of lege link`);
}

for (const [path, html] of pages) {
  for (const match of html.matchAll(/(?:href|src|action)="(\/[^"]*)"/g)) {
    const [file, anchor] = match[1].split('#');
    let target = join(dist, file);
    if (file.endsWith('/')) target = join(target, 'index.html');
    try { await stat(target); } catch { failures.push(`${path}: ontbrekende bestemming ${match[1]}`); }
    if (anchor && pages.has(file) && !pages.get(file).includes(`id="${anchor}"`)) failures.push(`${path}: ontbrekend anker ${match[1]}`);
  }
}

// Netlify needs the full intake form in the published HTML to register it.
const educationForm = pages.get('/education/')?.match(/<form\b[^>]*\bname="education-intake"[^>]*>[\s\S]*?<\/form>/)?.[0] ?? '';
const educationFormTag = educationForm.split('>', 1)[0];
for (const attribute of ['data-netlify="true"', 'netlify-honeypot="bot-field"', 'action="/education/bedankt/"']) {
  if (!educationFormTag.includes(attribute)) failures.push(`/education/: ontbrekend formulierattribuut ${attribute}`);
}
if (!/\bmethod="post"/i.test(educationFormTag)) failures.push('/education/: het intakeformulier moet POST gebruiken');
for (const name of ['bot-field', 'traject', 'naam', 'email', 'telefoon', 'leerdoel']) {
  if (!educationForm.includes(`name="${name}"`)) failures.push(`/education/: ontbrekend formulierveld ${name}`);
}

const content = await loadContent();
for (const field of ['bookingUrl', 'instagramUrl']) {
  const value = content.brand[field];
  if (value !== null) {
    try { if (new URL(value).protocol !== 'https:') failures.push(`${field}: verwacht HTTPS`); }
    catch { failures.push(`${field}: ongeldige URL`); }
  }
}
if (failures.length) { console.error(failures.join('\n')); process.exitCode = 1; }
else console.log(`OK: ${pages.size} pagina’s, metadata, preview-indexatie, interne links, ankers, lokale assets en Education-intake.`);
