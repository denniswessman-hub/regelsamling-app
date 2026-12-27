import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const read = path => readFile(new URL('../' + path, import.meta.url));

test('offline installation includes every local stylesheet, script, illustration and font', async () => {
  const handlers = {};
  let installation, urls;
  runInNewContext(String(await read('sw.js')), {
    self: {addEventListener: (event, handler) => { handlers[event] = handler; }},
    caches: {open: async () => ({addAll: paths => { urls = [...paths]; }})}
  });
  handlers.install({waitUntil: promise => { installation = promise; }});
  await installation;
  for (const url of urls) {
    assert.equal(typeof url, 'string', 'no empty entries in the offline cache list');
    assert.match(url, /^\.\//);
    if (url !== './') assert.ok((await read(url)).length, url);
  }
  for (const file of ['index.html', 'styles.css', 'slutovning.css', 'app.mjs', 'aspirant.mjs', 'slutovning.mjs']) {
    const source = String(await read(file));
    for (const [, path] of source.matchAll(/(?:src=|href=|url\(|from\s*)["'](\.\/[^"']+)["']/g)) {
      assert.ok(urls.includes(path), file + ' needs ' + path + ' offline');
    }
  }
});
