import {test} from 'node:test'
import assert from 'node:assert/strict'
import {catalog,byId,questions,defaults,parse,rank,select,fit,memoryHint,digest,eligible} from '../src/model.mjs'
import worker from '../dist/server/index.js'
const now=Date.now(),news={sources:{}}
const c={...defaults,who:0,group:3}
const row=(id,stars,ctx=c)=>({id,stars,c:ctx,ai:[],at:now})
const get=(id,h,ctx=c,f=news)=>rank(ctx,h,f,now).find(x=>x.p.id===id)
test('62 unique choices with consistent budgets and contexts',()=>{
 assert.equal(new Set(catalog.map(x=>x.n)).size,62)
 for(const p of catalog)assert.ok(p.t>0&&p.b>=0&&p.w.length&&questions[p.q])
})
test('Korean phrases, amounts, duration, constraints',()=>{
 for(const [s,expected] of [
 ['비 오는 날 여자친구랑 3만 5천원 두 시간 반',{rain:1,who:1,time:150,money:35000}],
 ['야근하고 집에서 피곤해 혼자 두 시간 영화',{mood:0,time:120,home:1,who:0,group:3}],
 ['가족과 5천원 1시간 30분',{who:3,time:90,money:5000}],
 ['친구들과 만원으로 45분 놀거리',{who:2,time:45,money:10000,group:1}],
 ['삼만원으로 서울 나들이',{money:30000,group:2}],
 ['퇴근 후 12,000원',{money:12000}]]){
  const v=parse(s);for(const [k,n] of Object.entries(expected))assert.equal(v[k],n,s+' '+k)
 }
})
test('review text is only converted on explicit opt-in',()=>{
 assert.equal(memoryHint('추격자 보고 싶어',c),null)
 assert.equal(memoryHint('어제 추격자 별로였어 1점',c).stars,1)
})
test('feedback changes the winner, removing it restores results',()=>{
 const first=rank(c,[],news)[0],bad=row(first.p.id,1),after=rank(c,[bad],news)
 assert.notEqual(after[0].p.id,first.p.id);assert.ok(get(bad.id,[bad]).score<first.score)
 assert.equal(get(bad.id,[]).score,first.score)
})
test('paired choices influence attraction, never fabricate satisfaction',()=>{
 const vote={...row('p52',0),other:'p34'}
 assert.ok(get('p52',[vote]).parts.관심>0&&get('p34',[vote]).parts.관심<0)
 assert.equal(get('p52',[vote]).parts.경험,0)
})
test('same film genre can help on active days but hurt when tired, unseen titles generalize',()=>{
 const log=[]
 for(let i=0;i<12;i++){
  log.push(row('p'+(52+i%7),1,{...c,mood:0}),row('p'+(52+i%7),5,{...c,mood:2}))
 }
 const model=fit(log,now)
 assert.ok(model.predict(byId.p60,{...c,mood:2})>.5)
 assert.ok(model.predict(byId.p60,{...c,mood:0})<-.5)
 assert.ok(get('p60',log,{...c,mood:0}).parts.경험<0&&get('p60',log,{...c,mood:2}).parts.경험>0)
})
test('cold start, short histories and stale observations are regularized',()=>{
 const x=row('p52',5),old={...x,at:now-365*86400000}
 assert.equal(fit([]).predict(byId.p52,c),0)
 assert.ok(get('p52',[old]).parts.경험<get('p52',[x]).parts.경험)
 assert.ok(get('p52',[x]).parts.경험<get('p52',[x,x,x]).parts.경험)
})
test('each source receives fractional credit and no duplicate mentions',()=>{
 const resp={week_start:'2026-12-27',question:{slug:questions[4][0]},models:[{model_id:'1',name:'Example'}],responses:[{model_id:'1',status:'ok',entities:[{name:'추격자'},{name:'추격자'}]}]}
 const d=digest([resp]);assert.equal(d.sources.p52.length,1)
 const visit={...row('p52',5),ai:['Example']};assert.ok(get('p52',[visit],c,d).parts.AI>get('p52',[{...visit,ai:['Example','B']}],c,d).parts.AI)
})
test('learning cannot override exclusions, time, budget or rain',()=>{
 const log=Array.from({length:24},()=>row('p9',5))
 for(const who of [0,1,2,3])for(const time of [15,45,120,180])for(const money of [0,5000,20000]){
  const cc={...defaults,who,time,money,rain:1},list=rank(cc,log,news)
  assert.ok(list.every(({p})=>p.b<=money&&p.t<=time&&p.w.includes(who)&&!p.outside))
  const shown=select(list);assert.equal(new Set(shown).size,shown.length)
 }
 assert.equal(eligible(byId.p52,parse('영화 말고 산책')),false)
})
test('a reason for regret transfers beyond the individual item',()=>{
 const h={...row('p0',1,defaults),why:'비쌌어요'}
 assert.ok(get('p1',[h],defaults).parts.후회<0)
 assert.equal(get('p10',[h],defaults).parts.후회,0)
})
test('public HTML and client JS contain no secrets and all details have canonical links',async()=>{
 for(const p of catalog){
  const res=await worker.fetch(new Request('https://site.test/pick/'+p.id),{GENRANK_API_KEY:'test-only'})
  const html=await res.text();assert.ok(html.includes(p.n)&&html.includes('canonical')&&!html.includes('test-only'))
 }
 const script=await (await worker.fetch(new Request('https://site.test/app.js'))).text()
 assert.ok(!script.includes('GENRANK_API_KEY'))
 new Function(script)
})
test('single upstream fetch for concurrent requests, sanitize responses',async t=>{
 let n=0
 t.mock.method(globalThis,'fetch',async (url,opts)=>{
 n++;assert.ok(url.startsWith('https://www.genrank.com/api/v2/questions/results?'));assert.equal(opts.headers.Authorization,'Bearer unit-only')
 return Response.json({results:[{week_start:'2026-12-27',question:{slug:questions[0][0]},models:[{name:'A',model_id:1}],responses:[{model_id:1,status:'ok',response_text:'private raw text',entities:[{name:'노래방'}]}]}]})})
 const load=()=>worker.fetch(new Request('https://site.test/weekly.json'),{GENRANK_API_KEY:'unit-only'}).then(r=>r.json())
 const a=await Promise.all([load(),load(),load()])
 assert.equal(n,1);assert.equal(a[0].state,'partial');assert.equal(a[0].sources.p2[0].ai,'A')
 assert.doesNotMatch(JSON.stringify(a),/unit-only|private raw text/)
})
test('offline fallback',async t=>{
 const w=(await import('../dist/server/index.js?offline')).default
 t.mock.method(globalThis,'fetch',async()=>new Response('slow',{status:429}))
 const r=await w.fetch(new Request('https://site.test/weekly.json'),{GENRANK_API_KEY:'unit-only'})
 assert.equal((await r.json()).state,'offline')
})
test('request context contributes interest and never implies a positive review',()=>{
 const log=[{id:null,query:true,stars:0,c:parse('피곤해도 스릴러'),ai:[],at:now}]
 const r=get('p52',log)
 assert.ok(r.parts.관심>0);assert.equal(r.parts.경험,0)
})
test('exploration includes an unseen choice when available',()=>{
 const log=Array.from({length:3},(_,i)=>row('p'+(52+i),5,c))
 const top=select(rank(c,log,news));assert.equal(top[2].seen,0)
})
test('public video page, playback, seeking and invalid ranges',async()=>{
 const {readFileSync}=await import('node:fs')
 const mp4=readFileSync('demo.mp4')
 const request=(range,method='GET')=>worker.fetch(new Request('https://test.example/demo.mp4',{method,headers:range?{Range:range}:{}}))
 const page=await worker.fetch(new Request('https://test.example/demo'))
 assert.match(await page.text(),/<video.*src="\/demo.mp4/)
 assert.equal((await request(null,'HEAD')).headers.get('Content-Length'),String(mp4.length))
 assert.deepEqual(Buffer.from(await (await request()).arrayBuffer()),mp4)
 for(const [r,a,b] of [['bytes=0-1',0,2],['bytes=11-256',11,257],['bytes=-100',mp4.length-100,mp4.length]]){
  const part=await request(r)
  assert.equal(part.status,206)
  assert.equal(part.headers.get('Content-Range'),'bytes '+a+'-'+(b-1)+'/'+mp4.length)
  assert.deepEqual(Buffer.from(await part.arrayBuffer()),mp4.subarray(a,b))
 }
 assert.equal((await request('bytes=99999999-')).status,416)
})
