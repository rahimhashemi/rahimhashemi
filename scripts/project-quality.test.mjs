import test from 'node:test';
import assert from 'node:assert/strict';
import { classify, collect, render, projects } from './project-quality.mjs';

test('distinguishes success, failure, unfinished and missing', () => {
  assert.equal(classify({status:'completed', conclusion:'success'}), 'Passed');
  assert.equal(classify({status:'completed', conclusion:'failure'}), 'Failed');
  assert.equal(classify({status:'queued'}), 'In progress');
  assert.equal(classify(null), 'Unknown');
  assert.equal(classify({status:'completed', conclusion:'unexpected'}), 'Unknown');
});
test('queries only configured public master push workflows', async () => {
  const entries = await collect(async url => {
    assert.match(url, /branch=master&event=push&per_page=1$/);
    return {ok:true, json:async()=>({workflow_runs:[]})};
  });
  assert.equal(entries.length, projects.length);
  assert.match(render(entries,'2026-12-12'), /Unknown/);
});
test('API failure or malformed response prevents publication', async () => {
  await assert.rejects(collect(async()=>({ok:false,status:403})), /403/);
  await assert.rejects(collect(async()=>({ok:true,json:async()=>({})})), /invalid response/);
});
test('run links are constructed from trusted configuration', () => {
  const output = render([{project:projects[0],run:{id:123,status:'completed',conclusion:'failure',html_url:'https://example.com'}}], '2026-12-12');
  assert.match(output,/actions\/runs\/123/);
  assert.doesNotMatch(output,/example.com/);
});
