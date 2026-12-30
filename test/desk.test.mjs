import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import app,{weekly,edition} from '../worker/index.js';
const get=(path,opts={})=>app.fetch(new Request('https://demo.example'+path,opts),{});
const fixture=(names=['A','A','B','A','B','C'])=>({results:[{week_start:'2026-12-27',question:{slug:'museums-world-ko',text:'테스트용 질문'},models:names.map((_,i)=>({model_id:i,name:'model '+i})),responses:names.map((name,i)=>({model_id:i,status:'ok',entities:[{id:name,role:'answer',name}]}))}]});
test('All fixed articles are rendered, sourced and executable',async()=>{
 const titles=new Set();
 for(const id of ['louvre','app','trip','camera','gym','pram']){
   const r=await get('/case/'+id);assert.equal(r.status,200);const h=await r.text();
   const start=h.split('<script>')[0];assert.match(start,/출처: /);assert.match(start,/2026.12.27/);assert.match(start,/GenRank.com/);
   assert.match(start,/<h1/);assert.match(start,/og:image/);
   titles.add(start.match(/<title>(.*?)<\/title>/)[1]);
   new Function(h.split('<script>')[1].split('</script>')[0]);
   assert.equal((await get('/cover/'+id+'.svg')).status,200);
 }
 assert.equal(titles.size,6);
});
test('No API key uses historical issue only',async()=>{const f=await get('/');assert.match(await f.text(),/아직 연결되지/);assert.equal((await get('/case/unknown')).status,404)});
test('New first names change the correct replacement',()=>{
 for(const [names,expected] of [[undefined,3],[['A','A','A'],3],[['A','B','C'],1],[['A','A','C'],2]]){
  const p=weekly(fixture(names))[0];const options=[p.line,...p.alts];
  assert.equal(new Set(options).size,3);assert.ok(options[p.ok].includes('중 '+expected+'곳'));
 }
});
test('Partial, missing or failed responses are not votes',()=>{
 const r=fixture();r.results[0].responses[0].status='failed';assert.deepEqual(weekly(r),[]);assert.deepEqual(weekly({}),[]);
});
test('Fetch deduplication, clean payload and cache',async t=>{
 let calls=0;
 t.mock.method(globalThis,'fetch',async(url,o)=>{calls++;assert.ok(url.includes('/api/v2/questions/results?language=ko'));assert.equal(o.headers.Authorization,'Bearer unit-test-only');return Response.json(fixture())});
 const run=()=>edition({GENRANK_API_KEY:'unit-test-only'},'https://demo.example');
 const [a,b]=await Promise.all([run(),run()]);await run();assert.equal(calls,1);assert.equal(a.items.length,1);assert.deepEqual(a,b);assert.ok(!JSON.stringify(a).includes('unit-test-only'));
});
test('MP4 playback, seek, ZIP and 416',async()=>{
 const film=await readFile('Press30.mp4');
 const v=await get('/demo.mp4');assert.equal(v.status,200);assert.deepEqual(Buffer.from(await v.arrayBuffer()),film);
 for(const [range,expected] of [['bytes=0-3',film.subarray(0,4)],['bytes=13-999',film.subarray(13,1000)],['bytes=-777',film.subarray(-777)]]){
   const r=await get('/demo.mp4',{headers:{Range:range}});assert.equal(r.status,206);assert.deepEqual(Buffer.from(await r.arrayBuffer()),expected)
 }
 assert.equal((await get('/demo.mp4',{headers:{range:'bytes=999999999-'}})).status,416);
 assert.deepEqual(Buffer.from(await (await get('/source.zip')).arrayBuffer()),await readFile('Press30.zip'));
});
test('Transient API error and empty response degrade safely',async t=>{
 for(const [n,code,status] of [[1,429,'offline'],[2,200,'empty']]){
  const {edition:read}=await import('../worker/index.js?test='+n);
  t.mock.method(globalThis,'fetch',async()=>Response.json({results:[]},{status:code}));
  const saved=await read({GENRANK_API_KEY:'unit-test-only'},'https://demo.example');
  assert.equal(saved.status,status);assert.deepEqual(saved.items,[]);t.mock.restoreAll();
 }
});

