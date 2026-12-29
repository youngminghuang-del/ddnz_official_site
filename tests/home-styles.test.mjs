import test from 'node:test';
import assert from 'node:assert/strict';
import { initialStyles, prepareHomeStyles } from '../scripts/lib/home-styles.mjs';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

test('keeps dynamic states, escaped classes, layers and alternative selectors', () => {
 const css = '@layer base,components;@media(max-width:900px){.unused{color:red}.menu:not(.open),.alt{color:blue}.sm\\:flex:hover{display:flex}}';
 const initial = initialStyles(css,new Set(['menu','sm:flex']));
 assert.equal(initial,css.replace('.unused{color:red}',''));
 assert.throws(()=>initialStyles('body{background:url(../image.png)}',new Set()));
 assert.throws(()=>initialStyles('body{content:"</style>"}',new Set()));
});

test('only early home pages get responsive styles and nonblocking fallback stylesheets', t => {
 const folder=mkdtempSync(path.join(tmpdir(),'home-css-'));
 t.after(()=>rmSync(folder,{recursive:true,force:true}));
 mkdirSync(path.join(folder,'assets'));
 writeFileSync(path.join(folder,'assets/index-123.css'),'.menu{color:blue}.unused{color:pink}');
 const html='<script type="module" data-home-start></script><style data-home-navigation></style><link rel="stylesheet" crossorigin href="/assets/index-123.css"><header data-early-home="true" class="menu"></header><section class="ddnz-ribbon-home-hero"></section>';
 const other=html.replace('data-early-home','data-other');
 assert.equal(prepareHomeStyles(other,folder),other);
 assert.throws(()=>prepareHomeStyles(html.replace('data-home-start','data-other'),folder),/bootstrap/);
 assert.throws(()=>prepareHomeStyles(html.replace('rel="stylesheet"','rel="alternate"'),folder),/markup/);
 const out=prepareHomeStyles(html,folder);
 assert.equal(prepareHomeStyles(out,folder),out);
 assert(out.includes("link.rel = 'stylesheet'"));
 assert.match(out,/<style data-home-css>\.menu\{color:blue\}<\/style>/);
 assert.match(out,/data-home-rest crossorigin href="\/assets\/index-123.css"/);
});

test('does not ship unused route animation keyframes in the initial styles', () => {
 const css = '.card{animation:enter 1s}@keyframes enter{to{opacity:1}}';
 const other = '.product{animation:spin 1s}@keyframes spin{to{transform:rotate(180deg)}}';
 assert.equal(initialStyles(css + other,new Set(['card'])),css);
});
