import test from 'node:test';
import assert from 'node:assert/strict';
import {links,localTargets,checkLocal,checkRemote,checkRequired} from './profile-consistency.mjs';
test('extracts nested image links and deduplicates',()=>assert.deepEqual(links('[![x](a.svg)](https://example.com) [x](a.svg)'),['a.svg','https://example.com']));
test('resolves relative links and ignores external links',()=>assert.deepEqual(localTargets('[x](../a.md#section) [y](https://example.com) [z](#x)','/repo/docs/a.md'),['/repo/a.md']));
test('missing local target fails',async()=>assert.rejects(checkLocal('[x](missing.md)','/repo/README.md',async()=>{throw Error('missing')}),/missing/));
test('required links cannot disappear',()=>assert.throws(()=>checkRequired(''),/Missing required/));
test('remote errors and wrong PDF type fail',async()=>{
  await assert.rejects(checkRemote('https://rahimhashemi.github.io/a.pdf',async()=>new Response('missing',{status:404})),/404/);
  await assert.rejects(checkRemote('https://rahimhashemi.github.io/a.pdf',async()=>new Response('html',{headers:{'content-type':'text/html'}})),/expected PDF/);
  await checkRemote('https://rahimhashemi.github.io/a.pdf',async()=>new Response('pdf',{headers:{'content-type':'application/pdf'}}));
});

test('English-only profile does not require Persian links',()=>assert.doesNotThrow(()=>checkRequired('[Resume](https://rahimhashemi.github.io/resume/) [CV](https://rahimhashemi.github.io/rahim-hashemi-cv.pdf) [Article](https://rahimhashemi.github.io/blog/example/)')));
