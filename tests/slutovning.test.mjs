import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {exercise, topics, sources} from '../slutovning-data.mjs';
import {readProgress, sourceFor} from '../slutovning.mjs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const {cases} = exercise;

test('all twelve cases have matching scenarios, answers and alternative interpretations', () => {
  assert.equal(cases.length, 12);
  for (const [i, c] of cases.entries()) {
    assert.equal(c.id, i + 1);
    assert.equal(c.page, 21 + Math.floor(i / 6));
    assert.equal(c.answerPage, 23 + Math.floor(i / 3));
    for (const text of [c.title, c.scenario, c.question, c.alternative, ...c.answer]) assert.ok(text.trim(), c.title);
    assert.equal(c.answer.length, 2);
    assert.ok(c.answer.every((text, j) => text.startsWith(c.emphasis[j])), c.title);
    assert.ok(topics.some(t => t.cases.includes(c.id)), c.title);
  }
});

test('theory and source pages retain valid links to cases and other pages', () => {
  const pages = [...topics, ...sources];
  assert.deepEqual(topics.map(t => t.page), Array.from({length: 17}, (_, i) => i + 2));
  assert.deepEqual(sources.map(t => t.page), [19, 20]);
  for (const t of topics) {
    assert.ok(t.cases.length && t.sections.length, t.topic);
    for (const id of t.cases) assert.equal(cases[id - 1]?.id, id, t.topic);
    for (const s of t.sections) assert.ok(s.title.trim() && (s.paragraphs.length || s.rows.length), t.topic);
  }
  for (const [, page] of JSON.stringify(pages).matchAll(/(?:sidan |på s\. )(\d+)/g)) {
    assert.ok(pages.some(t => t.page === Number(page)), page);
  }
});

test('answer references map to their specific sources, including SFS, FAP and JO', () => {
  const rows = sources.flatMap(p => p.sections.flatMap(s => s.rows));
  assert.equal(rows.length, 37);
  for (const row of rows) assert.equal(new URL(row.url).protocol, 'https:', row.label);
  for (const c of cases) {
    assert.ok(c.refs.length, c.title);
    for (const ref of c.refs) {
      const url = sourceFor(ref);
      const row = rows.find(row => row.url === url);
      assert.ok(row, ref);
      const label = row.label.split(' · ')[0].replace(/^Dnr /, 'JO ');
      assert.ok(ref.replace(/^SFS /, '').startsWith(label), ref);
    }
  }
});

test('progress keeps only valid ratings for known cases and tolerates damaged storage', () => {
  for (const bad of [null, '', '{', 'null', '[null,"known"]']) assert.deepEqual(readProgress(bad), {});
  const raw = {0: 'again', 1: 'known', 2: 'toString', 3: {toString: null}, 4: ['known'], 12: 'again', 13: 'known'};
  assert.deepEqual(readProgress(JSON.stringify(raw)), {1: 'known', 12: 'again'});
});

test('desktop and mobile navigation expose all exercise parts and the app caches their assets', async () => {
  const page = read('index.html');
  assert.match(page, /id="slutovning-view"/);
  const menus = page.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/g);
  assert.equal(menus.filter(nav => nav.includes('data-view="slutovning"')).length, 2);
  for (const part of ['cases', 'topics', 'sources']) {
    assert.ok(page.includes(`data-part="${part}"`) && page.includes(`id="so-${part}"`), part);
  }
  const handlers = {};
  let installing, cached;
  runInNewContext(read('sw.js'), {
    self: {addEventListener: (type, fn) => handlers[type] = fn},
    caches: {open: async () => ({addAll: files => { cached = new Set(files); }})}
  });
  handlers.install({waitUntil: task => { installing = task; }});
  await installing;
  const app = page.match(/src="(\.\/app\.mjs[^"]*)"/)[1];
  const css = page.match(/href="(\.\/slutovning\.css[^"]*)"/)[1];
  for (const asset of [app, css, './slutovning.mjs', './slutovning-data.mjs']) {
    assert.ok(cached.has(asset), asset);
    assert.ok(read(asset).length, asset);
  }
});
