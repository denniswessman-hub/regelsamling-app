import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {aspirantData} from '../aspirant-data.mjs';
import {buildIndex} from '../core.mjs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

test('each aspirant topic has usable, sourced cases with unique IDs', () => {
  const {topics, cases} = aspirantData;
  assert.deepEqual(topics.map(t => t.id), ['pl13', 'pl19', 'pl20a', 'lpt', 'lob', 'alkohol']);
  assert.equal(new Set(cases.map(c => c.id)).size, cases.length);
  const knownRecords = new Set(buildIndex(JSON.parse(read('assets/regelsamling.json'))).map(({id}) => id));
  for (const topic of topics) assert.ok(cases.some(c => c.topic === topic.id), topic.id);
  for (const c of cases) {
    for (const field of ['title','scenario','question','answer']) assert.ok(c[field].trim(), c.id);
    assert.ok(c.references.length > 0, c.id);
    for (const {url, record} of c.references) {
      assert.match(url, /^https:\/\/(www|data)\.riksdagen\.se\//);
      if (record) assert.ok(knownRecords.has(record), record);
    }
  }
});

test('the aspirant view and its modules are covered by the offline app shell', () => {
  const page = read('index.html');
  assert.match(page, /id="aspirant-view"/);
  assert.match(page, /data-view="aspirant"/);
  const sw = read('sw.js');
  const app = page.match(/src="(\.\/app\.mjs\?v=[^"]+)"/)[1];
  assert.ok(sw.includes(app));
  assert.ok(sw.includes('./aspirant.mjs'));
  assert.ok(sw.includes('./aspirant-data.mjs'));
});
