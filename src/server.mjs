let last,requesting
async function feed(env,origin){
 const empty={sources:{},weeks:{},models:[],state:'local'}
 if(!env.GENRANK_API_KEY)return empty
 if(last?.until>Date.now())return last.feed
 if(requesting)return requesting
 requesting=(async()=>{
  const cache=globalThis.caches?.default
  const ck=new Request(origin+'/cache/week-v1')
  const cached=await cache?.match(ck).then(r=>r?.json()).catch(()=>null)
  const prev=cached||last
  if(prev?.until>Date.now()){last=prev;return prev.feed}
  try{
   const r=await fetch('https://www.genrank.com/api/v2/questions/results?language=ko&slugs='+questions.map(x=>x[0]).join(','),{headers:{Authorization:'Bearer '+env.GENRANK_API_KEY},signal:AbortSignal.timeout(8000),redirect:'error'})
   if(!r.ok)throw new Error('service')
   const pack=digest((await r.json()).results)
   if(!Object.keys(pack.sources).length)throw new Error('missing')
   pack.state=Object.keys(pack.weeks).length===questions.length?'live':'partial'
   last={feed:pack,until:Date.now()+24*36e5}
  }catch(e){last={feed:{...(prev?.feed||empty),state:prev?.feed.models.length?'stale':'offline'},until:Date.now()+1800000}}
  await cache?.put(ck,new Response(JSON.stringify(last),{headers:{'Cache-Control':'public, max-age=1209600'}})).catch(()=>{})
  return last.feed
 })().finally(()=>{requesting=null})
 return requesting
}
function respond(body,type='text/html',ttl=0,status=200){
 return new Response(body,{status,headers:{'Content-Type':type+'; charset=utf-8','Cache-Control':ttl?'public,max-age='+ttl:'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'}})
}
export default {async fetch(req,env={}){
 const {origin,pathname}=new URL(req.url)
 if(!['GET','HEAD'].includes(req.method))return respond('허용하지 않는 요청','text/plain',0,405)
 if(pathname==='/demo.mp4')return movie(req)
 if(pathname==='/demo'||pathname==='/demo/')return respond(demoPage)
 if(pathname==='/weekly.json')return respond(JSON.stringify(await feed(env,origin)),'application/json',300)
 if(pathname==='/app.js')return respond(client,'text/javascript',120)
 if(pathname==='/icon.svg')return respond(mark,'image/svg+xml',86400)
 if(pathname==='/cover.svg')return respond(landscape,'image/svg+xml',86400)
 if(pathname==='/robots.txt')return respond('User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml','text/plain',3600)
 if(pathname==='/sitemap.xml')return respond('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/',...catalog.map(p=>'/pick/'+p.id)].map(x=>'<url><loc>'+origin+x+'</loc></url>').join('')+'</urlset>','application/xml',3600)
 const p=byId[pathname.match(/^\/pick\/(p\d+)$/)?.[1]]
 if(!p&&pathname!=='/')return respond('<a href="/">오늘의 추천 보기</a>','text/html',0,404)
 const title=p?p.n+' · '+p.tag+' | 후회학습':'후회학습 — 오늘 뭐 할까?'
 const desc=p?p.d:'끌렸던 선택과 실제로 만족한 경험을 따로 배워, 오늘의 여가를 추천해요.'
 return respond(template.replaceAll('%%TITLE%%',title).replaceAll('%%DESC%%',desc).replaceAll('%%ORIGIN%%',origin).replace('%%PATH%%',pathname).replace('%%MAIN%%',p?'<h1>'+p.n+'</h1><p>'+desc+'</p><a href="https://www.genrank.com/ko-kr/q/'+questions[p.q][0]+'">관련 GenRank.com 질문</a>':'<h1>오늘 뭐 할까?</h1><p>'+desc+'</p>').replace('%%LIST%%',catalog.map(p=>'<a href="/pick/'+p.id+'">'+p.n+'</a>').join(' · ')))
}}

function movie(req){
 const size=film.length/4*3-(film.endsWith('==')?2:film.endsWith('=')?1:0)
 const range=req.headers.get('Range')
 const match=range?.match(/^bytes=(\d*)-(\d*)$/)
 let a=0,b=size-1
 if(match){
  if(match[1]){
   a=Number(match[1])
   if(match[2]) b=Math.min(b,Number(match[2]))
  }else a=Math.max(0,size-Number(match[2]))
  if(a>b)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 }
 const headers={'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Length':String(b-a+1),'Cache-Control':'public, max-age=3600'}
 if(match)headers['Content-Range']='bytes '+a+'-'+b+'/'+size
 let bytes=null
 if(req.method!=='HEAD'){
  const data=atob(film.slice(Math.floor(a/3)*4,Math.ceil((b+1)/3)*4))
  bytes=new Uint8Array(b-a+1)
  for(let i=0;i<bytes.length;i++)bytes[i]=data.charCodeAt(i+a%3)
 }
 return new Response(bytes,{status:match?206:200,headers})
}

const demoPage=`<!doctype html><html lang="ko"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>별점 하나가 추천을 바꿀까? | 후회학습 시연</title>
<meta name="description" content="후회학습이 나의 컨디션과 실제 만족도를 배우는 과정을 43초 안에 확인하세요.">
<link rel="icon" href="/icon.svg"><style>
body{margin:0;background:#f4f7fc;color:#0a1e42;font-family:system-ui,sans-serif;word-break:keep-all}
main{width:min(1040px,92%);margin:4vh auto}header{display:flex;align-items:center;gap:10px;font-size:20px}
a{color:#1550cc;text-decoration:none;font-size:16px;font-weight:700;margin-left:auto}
h1{font-size:clamp(24px,4vw,40px);letter-spacing:-.04em;margin:1em 0 .5em}
video{display:block;width:100%;aspect-ratio:16/9;max-height:68vh;background:#0a1e42;border-radius:16px}
p{line-height:1.65;color:#445b7a}details{padding-bottom:24px}summary{cursor:pointer}
</style></head><body><main><header><img src="/icon.svg" alt="" width="36" height="36"><b>후회학습</b><a href="/">직접 체험하기 →</a></header>
<h1>별점 하나가 추천을 바꿀까?</h1>
<video controls playsinline preload="metadata" aria-label="후회학습 예시 기록 시연" src="/demo.mp4#t=0.05"></video>
<p>43초 · 무음 자막 영상 · 예시 기록 12건을 사용했어요. 주간 AI 응답에 따라 순위가 달라질 수 있어요.</p>
<details><summary>영상 내용을 글로 보기</summary><p>GenRank.com에서 가져온 AI 6곳의 응답과 개인 기록을 함께 사용해요. 예시 사용자는 스릴러에 지친 날에는 평균 1.7점, 활기찬 날에는 4.7점을 줬어요. 혼자 집에서 볼 영화를 찾을 때 컨디션을 바꾸자 1위가 《해리가 샐리를 만났을 때》에서 《신세계》로 바뀌었어요. 《신세계》에 1점과 ‘너무 길었어요’를 남기자 94점에서 79점으로, 1위에서 8위로 내려갔어요. 새 1위는 《끝까지 간다》예요. 취향 고르기에서 선택한 관심과 별점으로 기록한 만족도는 구분해서 배워요.</p></details>
<a href="/demo.mp4">MP4로 열기</a></main></body></html>`
