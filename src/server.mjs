let last,requesting
async function feed(env,origin){
 const empty={sources:{},weeks:{},models:[],state:'local'}
 if(!env.GENRANK_API_KEY)return empty
 if(last?.until>Date.now())return last.feed
 if(requesting)return requesting
 requesting=(async()=>{
  const cache=globalThis.caches?.default
  const ck=new Request(origin+'/cache/week-v4')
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
 if(pathname==='/')return respond(lifeAssets['life.html'].replaceAll('%%ORIGIN%%',origin))
 if(pathname==='/method')return respond(lifeAssets.guide.replaceAll('%%ORIGIN%%',origin).replace('%%TOPICS%%',topicLinks()))
 if(pathname.startsWith('/compare/')){
  const topic=menu.find(g=>pathname==='/compare/'+g.slug)
  return topic?respond(comparePage(topic,origin)):respond('비교 항목을 찾지 못했습니다.','text/plain',0,404)
 }
 if(pathname==='/life.js')return respond(lifeAssets['life.js'],'text/javascript',0)
 if(pathname==='/ocr.js')return respond(lifeAssets['ocr.js'],'text/javascript',86400)
 if(pathname==='/life.css')return respond(lifeAssets['life.css'],'text/css',0)
 if(pathname==='/life-icon.svg')return respond(lifeAssets['life-icon.svg'],'image/svg+xml',3600)
 if(pathname==='/seoul.webp')return new Response(Uint8Array.from(atob(lifeAssets['seoul.webp']),v=>v.charCodeAt(0)),{headers:{'Content-Type':'image/webp','Cache-Control':'public,max-age=86400'}})
 if(pathname==='/api/receipt')return respond(JSON.stringify(await receiptFeed(env,origin)),'application/json',120)
 if(pathname.startsWith('/api/price/'))return priceResearch(env,origin,pathname.split('/')[3])
 if(pathname.startsWith('/discover/')){
  let g
  try{g=decodeURIComponent(pathname.slice(10))}catch{return respond('{}','application/json',0,400)}
  return remote(g,env,origin)
 }
 if(pathname==='/watch.mp4')return movie(req,lifeFilm)
 if(pathname==='/watch'||pathname==='/watch/')return respond(lifeAssets.watch.replaceAll('%%ORIGIN%%',origin))
 if(pathname==='/demo.mp4')return movie(req)
 if(pathname==='/demo'||pathname==='/demo/')return respond(demoPage)
 const pic=pathname.match(/^\/media\/(sky|[0-7])\.webp$/)?.[1]
 if(pic)return new Response(Uint8Array.from(atob(media[pic]),v=>v.charCodeAt(0)),{headers:{'Content-Type':'image/webp','Cache-Control':'public,max-age=86400'}})
 if(pathname==='/weekly.json'||pathname==='/weekly-v4.json')return respond(JSON.stringify(await feed(env,origin)),'application/json',300)
 if(pathname==='/app.js')return respond(client,'text/javascript',120)
 if(pathname==='/icon.svg')return respond(mark,'image/svg+xml',86400)
 if(pathname==='/cover.svg')return respond(landscape,'image/svg+xml',86400)
 if(pathname==='/robots.txt')return respond('User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml','text/plain',3600)
 if(pathname==='/sitemap.xml')return respond('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/','/method','/watch',...menu.map(g=>'/compare/'+g.slug),'/classic',...catalog.map(p=>'/pick/'+p.id)].map(x=>'<url><loc>'+origin+x+'</loc></url>').join('')+'</urlset>','application/xml',3600)
 const p=byId[pathname.match(/^\/pick\/(p\d+)$/)?.[1]]
 if(!p&&pathname!=='/classic')return respond('<a href="/">오늘의 추천 보기</a>','text/html',0,404)
 const title=p?p.n+' · '+p.tag+' | 후회학습':'후회학습 — 음식부터 여행까지, 오늘의 맞춤 추천'
 const desc=p?p.d:'조건과 경험을 반영해 식사 메뉴, 데이트 코스, 여행, 선물, 취미를 추천해요.'
 return respond(template.replaceAll('%%TITLE%%',title).replaceAll('%%DESC%%',desc).replaceAll('%%ORIGIN%%',origin).replace('%%PATH%%',pathname).replace('%%MAIN%%',p?'<h1>'+p.n+'</h1><p>'+desc+'</p><a href="https://www.genrank.com/ko-kr/q/'+(questions[p.q]||questions[0])[0]+'">관련 GenRank.com 질문</a>':'<h1>오늘 뭐 할까?</h1><p>'+desc+'</p>').replace('%%LIST%%',catalog.map(p=>'<a href="/pick/'+p.id+'">'+p.n+'</a>').join(' · ')))
}}

function movie(req,filmBytes=film){
 const size=filmBytes.length/4*3-(filmBytes.endsWith('==')?2:filmBytes.endsWith('=')?1:0)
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
  const data=atob(filmBytes.slice(Math.floor(a/3)*4,Math.ceil((b+1)/3)*4))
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


function topicLinks(){
 return menu.map(g=>'<li><a href="/compare/'+g.slug+'">'+g.label+' · '+g.unit+'</a></li>').join('')
}
function comparePage(g,origin){
 const title=g.label+' 한 달 비용 비교 | AI대로 살면'
 const body=g.unit+' 기준으로, 평소 금액에 GenRank.com 주간 AI 추천을 대입해 30일 차이를 계산합니다.'
 const price=setupLife().usual[g.i],n=billLife(g.i)||g.i===9?1:g.i===0?20:4
 return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
 <title>${title}</title><meta name="description" content="${body}"><link rel="canonical" href="${origin}/compare/${g.slug}">
 <meta property="og:title" content="${title}"><meta property="og:description" content="${body}"><meta property="og:image" content="${origin}/seoul.webp">
 <link rel="icon" href="/life-icon.svg"><link rel="stylesheet" href="/life.css?v=4"></head><body>
 <main class="guide"><a class="brand" href="/"><img alt="" src="/life-icon.svg" width="34" height="36">AI대로 살면</a>
 <h1 class="gap">${g.label}에 한 달에 얼마나 쓰나요?</h1><p>${body}</p>
 <section class="box"><h2>평소 금액으로 계산해 보기</h2><p>예를 들어 ${won(price)}씩 ${n}회라면 한 달에 ${won(price*n)}입니다. 한 번에 1,000원씩 달라지면 한 달에는 ${won(1000*n)} 차이가 납니다. 예시 금액은 직접 수정할 수 있습니다.</p>
 <h2>어떤 선택을 비교하나요?</h2><p>${g.options.map(p=>p.name.replaceAll('&','&amp;')).sort().join(', ')} 중 AI 응답에서 확인한 후보를 비교합니다. 위 목록은 이름순입니다. 가격은 가정이 포함되며 상품 구성과 계약 조건은 다를 수 있습니다.</p>
 <p>출처 <a href="https://www.genrank.com/ko-kr/q/${g.slug}">GenRank.com · ${g.label} 질문</a></p>
 <p>비교 화면의 자료 확인에서 측정한 주와 응답 수를 볼 수 있습니다. 언급 순서는 품질이나 판매량을 나타내지 않습니다.</p></section>
 <a class="btn black full" href="/?item=${g.slug}">내 ${g.label} 지출 입력하기</a><p><a href="/method">계산 원리와 출처</a></p></main></body></html>`
}
