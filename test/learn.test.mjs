import {test} from 'node:test'
import assert from 'node:assert/strict'
import {catalog,byId,questions,defaults,parse,rank,select,fit,memoryHint,digest,eligible} from '../src/model.mjs'
import worker from '../dist/server/index.js'
const now=Date.now(),news={sources:{}}
const c={...defaults,who:0,group:3}
const row=(id,stars,ctx=c)=>({id,stars,c:ctx,ai:[],at:now})
const get=(id,h,ctx=c,f=news)=>rank(ctx,h,f,now).find(x=>x.p.id===id)
test('expanded unique choices with consistent budgets and contexts',()=>{
 assert.equal(new Set(catalog.map(x=>x.n)).size,catalog.length);assert.ok(catalog.length>=200)
 for(const p of catalog)assert.ok(p.t>0&&p.b>=0&&p.w.length&&(p.q===-1||questions[p.q]))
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

import {interpret,solve} from '../src/model.mjs'
const rec=(s,e=[])=>solve(interpret(s),e,news)
test('meal requests never fall back to films, respect negatives and cap',()=>{
 const items=rec('강남역 혼밥 1만원 이하 따뜻한 국물, 매운 음식 말고').list
 assert.ok(items.length>=3)
 assert.ok(items.every(({p})=>p.g===4&&p.b<=10000&&p.labels.includes('국물')&&!p.labels.includes('매운')))
 assert.equal(items[0].p.n,'맑은 콩나물국밥')
 assert.ok(rec('강남역 혼밥 1만원').list.every(({p})=>p.g===4&&p.w.includes(0)))
})
test('meal constraints and alternatives',()=>{
 for(const [s,k] of [['야식 배달','배달'],['퇴근 후 혼자 맵지 않은 일식','일식'],['비건 음식','비건'],['로제 파스타','로제'],['오늘 점심 한식','한식'],['집에서 해먹을 요리','요리']]){
  const a=rec(s).list;assert.ok(a.length&&a.every(r=>r.p.labels.includes(k)),s)
 }
 const a=rec('저녁 치킨이나 피자').list
 assert.ok(a.some(r=>r.p.tag==='치킨')&&a.some(r=>r.p.labels.includes('피자')))
 assert.ok(rec('치킨 말고 피자').list.every(r=>r.p.labels.includes('피자')))
})
test('division of total vs individual costs and decimal money',()=>{
 for(const [s,n] of [['2인 총 5만원',25000],['3명이서 2만원씩',20000],['친구랑 1인당 1.5만원',15000],['둘이 합쳐 45,000원',22500]])assert.equal(interpret(s+' 데이트 코스').money,n,s)
})
test('Seongsu itinerary with timeline, single replacement and pinned neighbors',()=>{
 const ctx=interpret('오후 2시부터 성수에서 서울숲 산책하고 파스타에 카페까지 둘이 총 5만원 3시간 데이트 코스')
 assert.equal(ctx.start,840)
 const res=solve(ctx,[],news)
 assert.deepEqual(res.plan.map(r=>r.p.g),[2,4,5])
 assert.ok(res.cost*2<=50000&&res.mins<=180)
 assert.equal(res.mins,res.plan.reduce((a,r)=>a+r.p.t,30))
 const [a,b,d]=res.plan.map(r=>r.p.id)
 const changed=solve(ctx,[],news,[a,null,d],[b])
 assert.ok(changed.cost*2<=50000&&changed.mins<=180)
 assert.equal(changed.plan[0].p.id,a);assert.equal(changed.plan[2].p.id,d);assert.notEqual(changed.plan[1].p.id,b)
})
test('order, repeated activities and no surprise detours in the rain',()=>{
 const bus=rec('친구랑 부산 해운대 바다 산책 후 카페 갔다가 저녁 먹는 코스')
 assert.deepEqual(bus.plan.map(r=>r.p.g),[2,5,4]);assert.equal(bus.plan[0].p.n,'해운대')
 const rainy=rec('성수 실내 데이트 코스 비 오는 날 3시간 둘이 5만원')
 assert.ok(rainy.plan.length&&rainy.plan.every(({p})=>!p.outside&&!p.home))
 const arts=rec('종로에서 전시 보고 파스타 먹고 산책하는 데이트')
 assert.equal(arts.plan.length,3);assert.ok(arts.plan[0].p.labels.includes('전시'));assert.ok(arts.plan[2].p.labels.includes('산책'))
})
test('separate themes and unknown, no fake fallback',()=>{
 for(const [s,g] of [['직장 동료 생일선물 2만원',6],['추리 소설 추천',8],['집에서 영화',3],['노트북 작업할 조용한 카페',5],['반전 있는 스릴러 영화',3],['부모님 집들이 선물',6]]){
  const a=rec(s).list;assert.ok(a.length&&a.every(r=>r.p.g===g),s)
 }
 assert.equal(rec('알수없는문구').list.length,0)
 assert.equal(rec('알레르기 있는 사람 음식 추천').list.length,0)
 assert.equal(rec('둘이 총 1만원 파스타 먹고 카페 코스').plan.length,0)
})
test('learning from meal feedback generalizes across similar menus',()=>{
 const ctx=interpret('한식 혼밥'),before=solve(ctx,[],news).list
 const a=before[0],review=row(a.p.id,1,ctx)
 const after=solve(ctx,[review],news).list
 assert.notEqual(a.p.id,after[0].p.id)
 assert.ok(after.find(x=>x.p.id===a.p.id).score<a.score)
 assert.ok(after.some(x=>x.p.id!==a.p.id&&x.parts.경험<0))
})
test('all curated prompts land on relevant options',()=>{
 for(const q of ['강남역 근처 혼밥, 만원 이하 매운 음식 말고 따뜻한 국물','오후 2시부터 성수에서 서울숲 산책하고 파스타에 카페까지 둘이 총 5만원 데이트 코스','친구와 부산 해운대 바다 산책 후 점심 먹고 오션뷰 카페 가는 당일치기 코스','직장 동료 생일 선물, 1인 2만원 이하','홍대에서 혼자 노트북 작업하기 좋은 조용한 카페','비 오는 주말에 친구랑 실내 공방 1인 4만원','혼자 집에서 2시간 안에 볼 수 있는 스릴러 영화','혼자 30분 안에 할 수 있는 무료 운동']){
  const r=rec(q);assert.ok((r.plan||r.list).length,q)
 }
})
test('new feed supports brand references independent of menu scores',async()=>{
 const rows=[6,7,8].map(q=>({week_start:'2026-12-27',question:{slug:questions[q][0]},models:[{model_id:'1',name:'one'},{model_id:'2',name:'two'}],responses:['1','2'].map(model_id=>({model_id,status:'ok',entities:[{name:'example'}]}))}))
 const d=digest(rows)
 for(const k of [6,7,8])assert.equal(d.brands[k][0].mentions.length,2)
 assert.deepEqual(d.sources,{})
 const r=await worker.fetch(new Request('https://test.site/weekly-v4.json'))
 assert.equal(r.status,200)
})
