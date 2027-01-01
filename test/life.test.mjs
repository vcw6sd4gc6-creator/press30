import {test} from 'node:test'
import assert from 'node:assert/strict'
import {menu,setupLife,simulateLife,tallyLife,profileLife,extractLife,summarizeLife,modelLife,budgetLife} from '../src/life.mjs'
import worker from '../dist/server/index.js'
const state=()=>({...setupLife(),habit:[2,0,0,0,0,0,0],fixed:10000,rush:0})
const record={cycle:1,day:4,cat:0,name:'coffee',brand:'0-2',amount:3200,minutes:3,rush:false,stars:5,why:0}
const sample={week_start:'2026-12-27',question:{slug:menu[0].slug},models:[{name:'A',model_id:'a'},{name:'B',model_id:'b'}],responses:['이디야','컴포즈커피'].map((name,i)=>({model_id:i?'a':'b',status:'ok',response_text:'private-raw',entities:[{name},{name}]}))}
test('numbers, frequency, multiple payments and Korean units',()=>{
 const t=profileLife('월 생활비 75만원, 고정비 30만원, 커피 주 5회 3500원, 한식 주 4회 8000원, 치킨 월 3회 22000원, 버거 주 1회 7500원')
 assert.equal(t.budget,750000);assert.equal(t.fixed,300000);assert.equal(t.habit[0],21);assert.equal(t.habit[1],17)
 assert.deepEqual(extractLife('이디야 커피 3,200원, 학식 5500원, 치킨 2만 2천원').map(r=>[r.cat,r.amount]),[[0,3200],[1,5500],[2,22000]])
})
test('record replaces planned purchase; only real records counted in actual mode',()=>{
 const s=state();s.records=[record]
 const x=simulateLife(s); assert.equal(x.days[30].totals[0],17100);assert.equal(x.queue.length,3)
 assert.equal(simulateLife(s,{},true).days[30].totals[0],3200)
 s.records.push(record,record);assert.equal(simulateLife(s).queue.length,4)
})
test('user preference can change a recommendation and survive the next cycle',()=>{
 const s=state(),prior=simulateLife(s).days[30].totals
 s.records=[{...record,cycle:0}]
 const next=simulateLife(s).days[30].totals
 assert.deepEqual(next.slice(0,2),prior.slice(0,2))
 assert.notEqual(next[2],prior[2])
 s.records[0].stars=0;assert.deepEqual(simulateLife(s).days[30].totals,prior)
})
test('external responses, distinct model totals and duplicate suppression',()=>{
 const s=state(),groups=tallyLife([sample]);assert.equal(groups[0].rank[0].hits,1)
 const sim=simulateLife(s,{groups})
 assert.equal(sim.days[30].totals[1],16400)
 assert.deepEqual(modelLife(sim,30).map(x=>x.sum),[13600,16400])
})
test('locked choices and price edits',()=>{
 const s=state();s.pins[0]='mine';s.prices['0-0']={cost:700,mins:2}
 assert.deepEqual(simulateLife(s).days[30].totals,[17800,11400,17800])
})
test('infeasible budgets keep the same events, protect explicit choices and show a shortfall',()=>{
 const s=state();s.budget=3000
 const sim=simulateLife(s),b=budgetLife(s,sim)
 for(const a of b.changes)s.pins[a.c]=a.p.id
 const after=simulateLife(s)
 assert.equal(after.days[30].totals[2],b.after);assert.equal(after.queue.length,sim.queue.length)
 assert.equal(after.exceed[2],1);assert.equal(budgetLife(s,after).saving,0)
})
test('summaries reconcile for all days across different spending profiles',()=>{
 for(let j=0;j<15;j++){
 const s=setupLife();s.fixed=j*10000;s.habit=s.habit.map((x,i)=>(i+j)*2);s.records=[record,{...record,cat:7}]
 const sim=simulateLife(s)
 for(const d of sim.days)for(let k=0;k<3;k++)assert.equal(summarizeLife(sim,d.day).reduce((acc,g)=>acc+g.totals[k],0),d.totals[k])
 }
})
test('API data sanitized, menu price bounded, no paid feature on default',async t=>{
 t.mock.method(globalThis,'fetch',async url=>url.includes('genrank.com')?Response.json({results:[sample]}):new Response('황금올리브치킨™ 가격 23,000원 마요 치킨마요 상품+옵션 3,900 0 3,900원'))
 const r=await worker.fetch(new Request('https://test.site/api/receipt'),{GENRANK_API_KEY:'secret-test'})
 const x=await r.json()
 assert.equal(x.groups[0].ballots,2);assert.equal(x.offers['2-0'].cost,23000);assert.equal(x.offers['1-0'].cost,3900);assert.equal(x.research,false)
 assert.doesNotMatch(JSON.stringify(x),/secret-test|private-raw/)
 assert.equal((await worker.fetch(new Request('https://test.site/api/price/0-0'))).status,404)
})
test('all entry pages are accessible and the browser bundle parses',async()=>{
 for(const path of ['/','/method','/classic','/life.js','/life.css','/seoul.webp','/ocr.js']){
 const r=await worker.fetch(new Request('https://test.site'+path));assert.equal(r.status,200)
 if(path==='/life.js'){const src=await r.text();assert.doesNotMatch(src,/API_KEY/);new Function(src)}
 if(path==='/method')assert.match(await r.text(),/GenRank.com/)
 }
})

import {lifeTree,lifeLabels,groupedLife,upgradeLife,useScenario} from '../src/life.mjs'
test('category coverage is complete, unique and group totals match all three receipts',()=>{
 assert.deepEqual(lifeTree.flatMap(t=>t.ids).sort((a,b)=>a-b),Array.from({length:lifeLabels.length+1},(_,i)=>i-1))
 for(let i=0;i<3;i++){
  const s=useScenario(setupLife(),i)
  s.records=[record,{...record,cat:13,amount:1500,brand:''}]
  for(const only of [true,false]){
   const x=simulateLife(s,{},only)
   for(const d of x.days){
    const groups=groupedLife(summarizeLife(x,d.day))
    for(let k=0;k<3;k++)assert.equal(groups.reduce((t,g)=>t+g.totals[k],0),d.totals[k])
   }
  }
 }
})
test('old profiles preserve monthly costs, records and ratings without turning other into a phone plan',()=>{
 const s=state()
 s.usual.length=s.minutes.length=7;delete s.monthly
 s.records=[record,{...record,cat:7,brand:'',amount:12500}]
 const upgraded=upgradeLife(s)
 assert.equal(upgraded.records[1].cat,10);assert.deepEqual(upgraded.habit.slice(7),[0,0,0])
 const x=simulateLife(upgradeLife(upgraded))
 assert.equal(x.model.n,1);assert.equal(x.days[30].totals[0],29600)
 assert.equal(x.groups[7].label,'알뜰폰')
})
test('fixed bills are replaced, variable monthly costs consume the remaining allowance',()=>{
 const s=setupLife();s.habit.fill(0);s.monthly={11:450000,13:60001}
 s.records=[{...record,cat:11,amount:430000},{...record,cat:13,amount:1500}]
 const x=simulateLife(s)
 assert.deepEqual(x.days[30].totals,[490001,490001,490001])
 assert.equal(simulateLife(s,{},true).days[30].totals[0],431500)
 assert.equal(x.model.n,0);assert.deepEqual(modelLife(x,30),[])
 s.records.push({...record,cat:13,amount:62000})
 assert.equal(simulateLife(s).days[30].totals[0],493500)
})
test('daily life phrases map to separate bills, variable spending, and comparable baskets',()=>{
 const x=profileLife('생활비 120만원, 월세 45만원, 관리비 5만원, 전기세 2만원, 교통비 6만원, 통신비 3만원, 장보기 15만원, 한식 주 3회 8500원, 커피 주 4회 3000원, 헬스장 5만원')
 assert.equal(x.budget,1200000)
 assert.deepEqual(x.monthly,{11:450000,12:70000,13:60000,15:150000,17:30000})
 assert.deepEqual(x.habit,{0:17,1:13,8:1})
 assert.equal(profileLife('교통비 월 6만원').budget,undefined)
 const lines=extractLife('지하철 1,500원, 점심 9000원, 넷플릭스 13500원, 월세 45만원, 교재 2만원, 영화 15000원, 약국 4500원, 세탁 세제 9000원, 다이소 3000원, 알뜰폰 1만9천원')
 assert.deepEqual(lines.map(r=>r.cat),[13,1,18,11,23,21,20,9,19,7])
})
test('non-food brand rankings are used and shared bills do not inflate model coverage',()=>{
 const s=setupLife();s.habit.fill(0);s.habit[8]=1;s.monthly={11:450000}
 const q={...sample,question:{slug:menu[8].slug},responses:[{model_id:'b',status:'ok',entities:[{name:'짐박스'}]}]}
 const x=simulateLife(s,{groups:tallyLife([q])})
 assert.equal(x.days[30].totals[1],495000);assert.equal(modelLife(x,30)[0].total,1)
})
test('public landing page, method and every comparison expose attribution and usable links',async()=>{
 const html=async path=>{const res=await worker.fetch(new Request('https://test.site'+path));assert.equal(res.status,200);return res.text()}
 const map=await html('/sitemap.xml'),method=await html('/method')
 assert.match(await html('/'),/출처 GenRank\.com/)
 assert.match(method,/출처 GenRank\.com/)
 assert.doesNotMatch(method,/%%TOPICS%%|%%ORIGIN%%/)
 for(const g of menu){
  const url='/compare/'+g.slug
  assert.ok(map.includes(url));assert.ok(method.includes(url))
  const item=await html(url)
  assert.ok(item.includes('/?item='+g.slug))
  assert.ok(item.includes('www.genrank.com/ko-kr/q/'+g.slug))
  assert.ok(item.includes('og:image')&&item.includes(g.label))
 }
 assert.equal((await worker.fetch(new Request('https://test.site/compare/invalid'))).status,404)
})

test('public narrated film, byte range seeking and HTML',async()=>{
 const get=(path,args)=>worker.fetch(new Request('https://example.org'+path,args),{})
 assert.match(await (await get('/')).text(),/href="\/watch"/)
 const page=await (await get('/watch')).text()
 assert.match(page,/watch\.mp4/)
 assert.match(page,/출처 GenRank.com API/)
 const head=await get('/watch.mp4',{method:'HEAD'})
 assert.equal(head.headers.get('content-type'),'video/mp4')
 assert.ok(Number(head.headers.get('content-length'))>1000000)
 const part=await get('/watch.mp4',{headers:{Range:'bytes=4-7'}})
 assert.equal(part.status,206)
 assert.equal(await part.text(),'ftyp')
 const bad=await get('/watch.mp4',{headers:{Range:'bytes=999999999-'}})
 assert.equal(bad.status,416)
})
