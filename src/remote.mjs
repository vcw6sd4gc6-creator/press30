// Fixed source routes, coalesced in flight and cached across visitors.
// One batch per topic per cache period, never a user-supplied upstream URL.
const sourcesInFlight=new Map(),snapshots=new Map()
function requestGen(url,env){
 return fetch('https://www.genrank.com/api/v2/'+url,{headers:{Authorization:'Bearer '+env.GENRANK_API_KEY},redirect:'error',signal:AbortSignal.timeout(12000)})
}
const verified7=topic=>topic==='tech'?[{slug:'electronics-audio-best-general-3',label:'노이즈캔슬링 잘 되는 무선 이어폰 뭐야?'}]:[]
async function sourceItems(group,env,origin){
 if(group.startsWith('questions-')){
  const topic=group.slice(10)
  const r=await requestGen('categories/'+shelves7[topic]+'/questions?language=ko&limit=200',env)
  if(!r.ok)return verified7(topic)
  const topics=(await r.json()).questions.filter(q=>q.status==='active'&&!q.region_id&&q.intent==='best'&&/^[a-z0-9-]{2,100}$/.test(q.slug)).map(q=>({slug:q.slug,label:q.text}))
  return topics.concat(verified7(topic).filter(x=>!topics.some(q=>q.slug===x.slug)))
 }
 if(group.startsWith('match-')){
  const [,topic,slug]=group.match(/^match-([a-z]+)-(.+)$/)
  const list=await (await remote('questions-'+topic,env,origin)).json()
  const q=list.items.find(x=>x.slug===slug)||verified7(topic).find(x=>x.slug===slug)
  if(!q)throw Error('unknown')
  const r=await requestGen('questions/results?language=ko&slugs='+q.slug,env)
  if(!r.ok)throw Error('unavailable')
  return packExternal('index',(await r.json()).results,[[q.slug,q.label,'분야별추천']])
 }
 if(group.startsWith('wiki-')){
  const [,region,g]=group.split('-')
  const category=(region==='kr'?'대한민국':'미국')+'의 '+g+' 영화'
  const args=new URLSearchParams({action:'query',format:'json',formatversion:'2',generator:'search',gsrnamespace:'0',gsrsearch:'incategory:"'+category+'"',gsrlimit:'30',prop:'categories',cllimit:'max',clshow:'!hidden',maxlag:'5'})
  const r=await fetch('https://ko.wikipedia.org/w/api.php?'+args,{headers:{'User-Agent':'NextPickRecommendation/1.0 (https://nextpick-genrank.workspace-987980.chatgpt.site/; web application)'},redirect:'error',signal:AbortSignal.timeout(6500)})
  if(!r.ok)throw Error('unavailable')
  return fromWiki(group.slice(5),(await r.json()).query?.pages)
 }
 if(!env.GENRANK_API_KEY)throw Error('missing provider')
 if(group==='index'){
  const r=await requestGen('categories?language=ko&limit=1000',env)
  if(!r.ok)throw Error('service')
  return (await r.json()).categories.filter(k=>k.level>=1&&k.leaders?.length&&/^[a-z0-9-]+$/.test(k.key)).map(k=>({label:k.name_ko,key:k.key,en:k.name_en,names:k.leaders.map(e=>e.name).filter(n=>typeof n==='string'&&n.length<=90)}))
 }
 const slugs=pools6[group].map(x=>x[0]).join(',')
 const r=await requestGen('questions/results?language=ko&slugs='+slugs,env)
 if(!r.ok)throw Error('service')
 return packExternal(group,(await r.json()).results)
}
async function remote(group,env,origin){
 const dynamic=group.match(/^(?:questions-([a-z]+)|match-([a-z]+)-[a-z0-9-]{2,100})$/)
 if(!(dynamic&&Object.hasOwn(shelves7,dynamic[1]||dynamic[2]))&&!Object.hasOwn(pools6,group)&&group!=='index'&&!Object.keys(wikiGenres).some(t=>['wiki-kr-'+t,'wiki-us-'+t].includes(group)))return respond('{}','application/json',0,404)
 const key=origin+(group.startsWith('questions-')?'/cache/dir-2/':group==='index'?'/cache/topics-2/':'/cache/external-1/')+encodeURIComponent(group)
 const get=async()=>{
  const cache=globalThis.caches?.default
  let prev=snapshots.get(key)
  if(!prev&&cache)try{prev=await(await cache.match(key))?.json()}catch{}
  if(prev?.until>Date.now())return prev
  let x
  try{
   const items=await sourceItems(group,env,origin)
   if(!items?.length)throw Error('no data')
   const now=Date.now(),weekday=new Date(now+9*36e5).getUTCDay()
   const nextWeek=now+((7-weekday)*24+4)*36e5
   x={items,checked:now,until:group.startsWith('wiki-')?now+86400000:Math.min(nextWeek,now+4*86400000),state:'ok'}
  }catch{
   x={items:prev?.items||[],checked:prev?.checked||0,until:Date.now()+1800000,state:prev?.items?.length?'stale':'offline'}
  }
  if(snapshots.size>35)snapshots.clear()
  snapshots.set(key,x)
  if(cache)try{await cache.put(key,new Response(JSON.stringify(x),{headers:{'Cache-Control':'public,max-age=1209600'}}))}catch{}
  return x
 }
 if(!sourcesInFlight.has(key))sourcesInFlight.set(key,get().finally(()=>sourcesInFlight.delete(key)))
 const pack=await sourcesInFlight.get(key)
 return respond(JSON.stringify(pack),'application/json',pack.state==='ok'?1800:90)
}
