import test from 'node:test'
import assert from 'node:assert/strict'
import {interpret} from '../src/model.mjs'
import {discoveryIntent,rankExternal,packExternal,fromWiki,findCategories} from '../src/discovery.mjs'
const intent=text=>discoveryIntent(text,interpret(text))
const fake=(n,tags=[])=>({n,key:n,tags,hints:[],origins:[]})
test('new weekly titles enter results, the answer itself is not returned',()=>{
 const rows=packExternal('film',[{question:{slug:'film-korean-best-general'},week_start:'2026-11-22',models:[{model_id:'id',name:'model'}],responses:[{model_id:'id',status:'ok',response_text:'외부신작은 액션 코미디가 절묘하다.',entities:[{name:'외부신작',role:'answer'}]}]}])
 assert.equal(rankExternal(rows,intent('재밌는 영화'))[0].n,'외부신작')
 assert(!JSON.stringify(rows).includes('절묘'))
 assert(!rankExternal(rows,intent('액션 말고 코미디 영화')).length)
})
test('broad mood, negative genre, unverified duration and unseen batches',()=>{
 const all=[fake('클래식',['로맨스']),fake('다른작품',['코미디','로맨스']),...Array.from({length:7},(_,i)=>fake('새작품'+i,['액션']))]
 const x=intent('로맨스 빼고 재밌는 영화')
 const first=rankExternal(all,x).slice(0,3)
 assert.equal(first.length,3)
 assert(first.every(r=>r.n.startsWith('새작품')))
 assert.equal(rankExternal(all,x,[],first.map(p=>p.key)).length,4)
 assert.equal(rankExternal(all,intent('90분 이내 액션 영화')).length,0)
 assert.equal(rankExternal(all,intent('재밌는 영화')).length,8)
})
test('feedback is scoped to a topic, hides rated items, updates related titles',()=>{
 const data=[fake('가',['액션']),fake('나',['코미디']),fake('다',['코미디'])]
 const h=[{key:'다',tags:['코미디'],type:'film',stars:5}]
 assert.deepEqual(rankExternal(data,intent('영화 추천'),h).map(p=>p.n),['나','가'])
 assert.equal(rankExternal(data,intent('게임 추천'),h).length,3)
})
test('evidence, routes and category matching',()=>{
 assert.equal(intent('비오는 날 카페에서 책 읽고 밥 먹는 데이트 코스'),null)
 assert.equal(intent('일본 추리소설 추천').type,'book')
 assert.equal(intent('가벼운 모바일 게임').type,'game')
 assert.equal(intent('재밌는 드라마').type,'tv')
 assert.equal(findCategories([{label:'무선 이어폰',key:'abc'}],'무선 이어폰 추천').length,1)
 assert.equal(fromWiki('kr-액션',[{title:'새 영화',ns:0,pageid:1,categories:[{title:'분류:대한민국의 공포 영화'}]}]).length,0)
})
import {questionArea,nearestQuestion} from '../src/discovery.mjs'
test('retrieval uses the best current question, not arbitrary neighbouring categories',()=>{
 const options=[{label:'무선 헤드폰 뭐가 좋아?'},{label:'노이즈캔슬링 잘 되는 무선 이어폰 뭐야?'},{label:'가성비 좋은 이어폰 추천해줘'}]
 assert.equal(nearestQuestion('노캔 무선 이어폰 추천',options),options[1])
 assert.equal(nearestQuestion('저렴한 이어폰 추천',options),options[2])
 assert.equal(nearestQuestion('치킨',options),null)
 assert.equal(questionArea('무선 이어폰 추천',{}),'tech')
 assert.equal(questionArea('노트북으로 작업할 카페',{topic:'cafe'}),'coffee')
 assert.equal(questionArea('피자 말고 치킨 추천',{topic:'food'}),'')
})
import {solve} from '../src/model.mjs'
test('asking for a date again varies the itinerary within the same constraints',()=>{
 const c=interpret('비 오는 날 성수 실내 데이트 코스 둘이 총 5만원')
 const a=solve(c,[],{sources:{}}), key=x=>x.plan.map(p=>p.p.id).join('/')
 const b=solve(c,[],{sources:{}},[],[],[key(a)])
 assert(a.plan.length>1&&b.plan.length>1)
 assert.notEqual(key(a),key(b))
 assert(b.cost*2<=50000)
})
test('only a slug in the public directory may request an answer',async t=>{
 const worker=(await import('../dist/server/index.js')).default
 const calls=[]
 t.mock.method(globalThis,'fetch',async url=>{
  calls.push(url)
  return Response.json({questions:[{slug:'headphones',text:'헤드폰 추천',status:'active',intent:'best'}],results:[]})
 })
 const get=q=>worker.fetch(new Request('https://test.site/discover/match-tech-'+q),{GENRANK_API_KEY:'unit-test'})
 await get('unlisted')
 assert.equal(calls.length,1)
 await get('headphones')
 assert.equal(calls.length,2)
 assert(calls[1].endsWith('slugs=headphones'))
})
test('no broad industry substitution when a user names a type of food',()=>{
 const x=[{label:'외식 프랜차이즈',key:'wide'},{label:'치킨 프랜차이즈',key:'exact'}]
 assert.equal(findCategories(x.slice(0,1),'치킨 프랜차이즈 추천').length,0)
 assert.equal(findCategories(x,'치킨 프랜차이즈 추천')[0].key,'exact')
 assert.equal(intent('영화 말고 볼만한 드라마').type,'tv')
})
