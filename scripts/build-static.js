#!/usr/bin/env node
/* Beyond Achebe — writes the counts and a plain country list from books.js into
   index.html, so search tools and no-script readers don't see an empty page.
   The cards replace the list when atlas.js runs.
   Run from the repo root after editing books.js:   node scripts/build-static.js
   With --check it changes nothing and exits 1 if index.html is out of date. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const page = path.join(root, 'index.html');
const ctx = {};
vm.runInNewContext(fs.readFileSync(path.join(root, 'books.js'), 'utf8') + '\n;this.books = books;', ctx);
const books = ctx.books;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const item = b => {
  const list = b.books || (b.book && b.book !== 'Future read' ? [b] : []);
  const titles = list.map(x => `<em>${esc(x.title || x.book)}</em>, ${esc(x.author)}${x.label ? ` (${esc(x.label)})` : ''}`).join('; ');
  const poem = b.poem ? ` Poem: “${esc(b.poem.title)},” ${esc(b.poem.author)}.` : '';
  return `<li><strong>${esc(b.country)}</strong>${b.reviewed ? '' : ' (still to read)'}: ${titles || 'not yet chosen'}.${poem}</li>`;
};
const read = books.filter(b => b.reviewed).length;
const swap = (html, re, text) => {
  if (!re.test(html)) { console.error('ERROR  index.html is missing the marker ' + re); process.exit(1); }
  return html.replace(re, (m, a, z) => a + text + z);
};
const before = fs.readFileSync(page, 'utf8');
let html = swap(before, /(id="stat-reviewed">)[^<]*(<)/, String(read));
html = swap(html, /(id="stat-remaining">)[^<]*(<)/, String(books.length - read));
html = swap(html, /(<!-- static-list:start -->)[\s\S]*?(<!-- static-list:end -->)/,
  '\n<ul class="static-list">\n' + books.map(item).join('\n') + '\n</ul>\n');

if (html === before) console.log('✓ index.html is up to date');
else if (process.argv.includes('--check')) { console.error('index.html is out of date — run: node scripts/build-static.js'); process.exit(1); }
else { fs.writeFileSync(page, html); console.log(`✓ index.html updated: ${read} read, ${books.length - read} to go`); }
