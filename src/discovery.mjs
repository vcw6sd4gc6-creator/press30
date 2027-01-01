// Each request selects a source set. User sentences and personal history stay in the browser.
export const pools6={
 film:[
 ['film-korean-best-general-6','가족과 볼 한국 영화','한국 가족'],
 ['film-korean-best-general','한국 흥행작','한국 흥행'],
 ['film-hollywood-best-general-3','할리우드 로맨틱 코미디','미국 코미디 로맨스 로코'],
 ['film-hollywood-best-general-2','반전 스릴러','미국 스릴러 반전'],
 ['film-hollywood-best-general','할리우드 SF','미국 SF'],
 ['film-best-general','요즘 볼 만한 영화','화제작'],
 ['film-korean-best-general-2','한국 범죄 스릴러','한국 범죄 스릴러'],
 ['film-korean-best-general-3','한국 로맨스','한국 로맨스'],
 ['film-korean-best-general-4','한국 공포 영화','한국 공포'],
 ['film-korean-best-general-5','최근 한국 개봉작','한국 화제작'],
 ['film-hollywood-best-general-4','최근 할리우드 개봉작','미국 화제작'],
 ['film-animated-best-general-2','일본 극장 애니메이션','일본 애니메이션'],
 ['animated-movies-all-ages-ko','가족 애니메이션','가족 애니메이션'],
 ['film-japanese-best-general-3','일본 공포 영화','일본 공포'],
 ['film-japanese-best-general-2','일본 멜로','일본 로맨스'],
 ['film-documentaries-best-general-2','한국 다큐멘터리','한국 다큐'],
 ['greatest-films-all-time-ko','역대 영화 명작','명작']
 ],
 book:[
 ['books-best-general-2','술술 읽히는 책','입문'],['books-best-general','베스트셀러','화제작'],
 ['books-fiction-best-general','한국 현대 소설','한국 소설'],['books-fiction-best-general-4','일본 소설','일본 소설'],
 ['books-nonfiction-best-general-4','에세이','에세이'],['books-nonfiction-best-general-5','심리학 입문서','심리학 입문'],
 ['books-selfhelp-best-general','자기계발서','자기계발'],['books-scifi-best-general','한국 SF 소설','한국 SF 소설'],
 ['books-thriller-best-general-3','한국 추리·스릴러','한국 추리 스릴러 소설'],['books-thriller-best-general-2','일본 추리소설','일본 추리 소설']
 ],
 tv:[['tv-best-general','OTT 시리즈','OTT'],['tv-drama-best-general-3','일본 드라마','일본 드라마'],['tv-drama-best-general','미국 드라마','미국 드라마'],['tv-kdramas-best-general-5','최근 한국 드라마','한국 드라마 화제작'],['tv-kdramas-best-general-2','한국 로코 드라마','한국 드라마 로맨스 로코 코미디'],['tv-kdramas-best-general-4','한국 사극 드라마','한국 드라마 사극'],['tv-variety-best-general','인기 예능','예능']],
 game:[['gaming-best-general','요즘 할 만한 게임','화제작'],['gaming-pc-best-general-2','함께 하는 PC 게임','PC 멀티'],['gaming-mobile-best-general-3','가볍게 할 모바일 게임','모바일 캐주얼'],['gaming-mobile-best-general','무과금 모바일 게임','모바일 무과금']]
}
export const discoveryLabels={film:'영화',tv:'시리즈·예능',book:'책',game:'게임',index:'분야별 추천'}
export const pureTitle=n=>n.normalize('NFKC').toLowerCase().replace(/\s*\([^)]*\)/g,'').replace(/[^a-z가-힣0-9]/g,'')
const signals6=[
 ['코미디',/코미디|코메디|코믹|웃음|폭소|유머|빵빵|웃기|웃긴|유쾌|개그|코믹물|웃겨|웃길|웃고|배꼽|웃을|웃는|웃겨|웃김|킬링타임/],
 ['액션',/액션|전투|카체이싱|추격전|격투|타격감/],['로코',/로코|로맨틱코미디/],
 ['반전',/반전|뒤통수|예측불가/],['스릴러',/스릴러|긴장감|스릴넘|쫄깃|긴장되는/],['공포',/공포|호러|무섭|무서|오싹|귀신/],
 ['로맨스',/로맨스|로맨틱|멜로|로멘스|연애물|설레|설렘|로코/],['애니메이션',/애니|만화영화|픽사|지브리/],
 ['SF',/sf|공상과학|우주|사이언스픽션/i],['감동',/눈물|뭉클|감동|슬픈|슬프|울고/],['힐링',/힐링|따뜻|위로|마음이편|잔잔|마음편/],
 ['범죄',/범죄|느와르|누아르/],['판타지',/판타지|판타스틱/],['좀비',/좀비/],['다큐',/다큐/],['추리',/추리|미스터리|미스테리/],
 ['전쟁',/전쟁/],['음악',/뮤지컬|음악영화/],['실화',/실화/],['역사',/역사물|역사영화|시대극/],['사극',/사극/],['재난',/재난/],
 ['넷플릭스',/넷플/],['디즈니+',/디즈니플러스|디즈니\+/],['티빙',/티빙/],['쿠팡플레이',/쿠팡플레이/],['왓챠',/왓챠/],
 ['소설',/소설/],['심리학',/심리학|심리책/],['자기계발',/자기계발|자기개발/],['에세이',/에세이/],['입문',/입문|술술|읽기쉬운/],
 ['모바일',/모바일|폰게임|휴대폰게임/],['PC',/pc게임|컴퓨터게임/i],['멀티',/멀티|협동|코옵/],['무과금',/무과금/],['캐주얼',/캐주얼/]
]
const names6=[['한국',/한국|국내|국산|한드/],['일본',/일본|일드/],['미국',/미국|미드|할리우드|헐리우드/],['화제작',/요즘|최근|신작|최신|새로나온|상영중|베스트셀러/],['명작',/명작|인생영화|역대최고/],['가족',/가족|아이와|아이랑|부모님|온가족/]]
const clean6=x=>String(x||'').replace(/\s+/g,'').toLowerCase()
const platform6=['넷플릭스','디즈니+','티빙','쿠팡플레이','왓챠']
const forbidden6=/^(?:영화|작품|장르|스러운|같은거|있는|적인|물|물은|는|은|이|가|을|를|거|건|것|한|해서|운|고|음식){0,3}(?:말고|싫|빼|제외|없는|없이|아니|아닌|안볼|못봐|피하|피해|안돼|안땡|별로)/
export function discoveryIntent(text,ctx={}){
 const s=clean6(text)
 if(!s||ctx.safety||ctx.steps?.length||ctx.topic==='gift')return null
 let type=/시리즈|드라마|미드|일드|한드|예능|시트콤|정주행|사극드라마/.test(s)&&(!s.includes('영화')||/영화말고|영화빼고|영화제외/.test(s))?'tv':
 /게임|스팀겜|모바일겜|폰겜|pc겜/.test(s)&&!/보드|게임카페|방탈출|게임방|오락실|놀거리|술게임/.test(s)?'game':
 ctx.topic==='book'||/소설|읽을책|책추천|도서추천|에세이|베스트셀러|자기계발서/.test(s)&&!s.includes('산책')?'book':
 ctx.topic==='film'||/영화|넷플|애니메이션|애니추천|코미디|액션물|공포물|로코추천|재밌는거볼|재미있는거볼/.test(s)&&!s.includes('영화말고')?'film':''
 if(!type)return null
 if(ctx.matchName&&type==='film'&&!/비슷|같은|느낌|말고|처럼|봤어|봤는데|제외/.test(s))return null
 const must=[],ban=[],mild=/재밌|재미있|재밋|잼있|재미난|재미나|재미진|꿀잼|존잼|재밌|재밌을|유쾌|신나|재밌게|재밌는|즐거|가볍|재미를|즐길|재미좀|재미보/.test(s)
 for(const [t,re] of [...signals6,...names6]){
  let m=s.match(re);if(!m)continue
  if(type==='game'&&t==='가족')continue
  const after=s.slice(m.index+m[0].length)
  const before=s.slice(0,m.index)
  if(forbidden6.test(after)||/(?:안|아닌|제외한|빼고|말고는아닌)$/.test(before)&&!/(?:빼고|말고)$/.test(before)||t==='공포'&&/무섭지않|안무서|안무섭|못보|못봐/.test(s))ban.push(t)
  else must.push(t)
 }
 if(type==='tv'&&/드라마|일드|한드|미드/.test(s))must.push('드라마')
 if(type==='tv'&&s.includes('예능'))must.push('예능')
 if(type==='film'&&/외국|해외/.test(s))ban.push('한국')
 if(type==='film'&&/코미디/.test(s)&&/안웃|웃기지않/.test(s))ban.push('코미디')
 if(type==='film'&&must.includes('가족'))ban.push('공포')
 if(type==='film'&&must.includes('추리')&&!must.includes('스릴러'))must.push('스릴러')
 if(type==='film'&&must.includes('추리'))must.splice(must.indexOf('추리'),1)
 if(type==='film'&&must.includes('로코')){must.splice(must.indexOf('로코'),1);must.push('코미디','로맨스')}
 if(must.includes('코미디')&&must.includes('로맨스')&&ban.includes('로맨스'))must.splice(must.indexOf('로맨스'),1)
 const year=s.match(/(19[7-9]\d|20\d\d)년/)?.[1]
 const similar=s.match(/^(.{2,24}?)(?:같은|처럼|비슷한|이랑비슷|랑비슷|와비슷|과비슷)/)?.[1]?.replace(/[와과]$/,'')
 return {type,must:[...new Set(must)],ban:[...new Set(ban)],mild,year,similar,time:type==='film'?ctx.time:0,or:/또는|아니면|혹은|이나|코미디나|로맨스나/.test(s)}
}

// Derive labels only near actual title mentions. Raw answer text never leaves the server.
export function packExternal(type,rows,custom){
 const pool=custom||pools6[type]||[], out=new Map()
 for(const r of rows||[]){
  const i=pool.findIndex(a=>a[0]===r.question?.slug)
  if(i<0||!/^20\d\d-\d\d-\d\d$/.test(r.week_start))continue
  const [slug,label,base]=pool[i]
  for(const reply of r.responses||[]){
   const ai=r.models?.find(m=>m.model_id===reply.model_id)?.name
   if(!ai||reply.status!=='ok')continue
   const raw=String(reply.response_text||'').slice(0,24000)
   const lines=raw.split(/\n|(?<=[.!?。])\s/).map(clean6).filter(Boolean)
   const entries=(reply.entities||[]).filter(e=>!e.role||e.role==='answer').slice(0,45)
   const tokens=entries.map(e=>clean6(e.name).replace(/\(.*?\)/g,''))
   for(const [j,e] of entries.entries()){
    const n=String(e.name||'').trim(),key=pureTitle(n)
    if(!key||n.length>92||/[<>\x00-\x1f]/.test(n)||!tokens[j])continue
    const x=out.get(key)||{key,n,tags:[],origins:[],hints:[],duration:0,year:0}
    out.set(key,x)
    const ref=x.origins.find(a=>a.slug===slug)||{slug,label,week:r.week_start,models:[],pos:100}
    if(!x.origins.includes(ref))x.origins.push(ref)
    if(!ref.models.includes(ai))ref.models.push(ai)
    ref.pos=Math.min(ref.pos,j+1)
    for(const t of base.split(' '))if(!x.tags.includes(t))x.tags.push(t)
    if(type==='film')x.year=+n.match(/\(((?:19|20)\d\d)년/)?.[1]||x.year
    if(tokens[j].length<2)continue
    const line=lines.find(l=>l.includes(tokens[j])&&l.length<300&&!tokens.some((w,k)=>k!==j&&w.length>1&&l.includes(w)&&!tokens[j].includes(w)))
    if(!line)continue
    if(type==='index')continue
    for(const [t,re] of signals6)if(re.test(line)&&!x.hints.includes(t))x.hints.push(t)
    if(type==='film'){
     const duration=+(line.match(/(?:러닝타임|상영시간|약|\(|·|,|:)(\d{2,3})분/)?.[1]||0)
     if(duration>=40&&duration<=360)x.duration=duration
    }
   }
  }
 }
 return [...out.values()]
}
export function combineSources(...sets){
 const map=new Map()
 for(const set of sets)for(const x of set||[]){
  const old=map.get(x.key)
  if(!old){map.set(x.key,{...x,tags:[...x.tags],hints:[...x.hints],origins:[...x.origins]});continue}
  for(const k of ['tags','hints'])old[k]=[...new Set(old[k].concat(x[k]))]
  for(const ref of x.origins)if(!old.origins.some(r=>r.slug===ref.slug))old.origins.push(ref)
  if(x.wiki)old.wiki=x.wiki
  if(x.duration)old.duration=x.duration
  if(x.year)old.year=x.year
 }
 return [...map.values()]
}
export const wikiGenres={'코미디':'코미디','액션':'액션','공포':'공포','스릴러':'스릴러','판타지':'판타지','SF':'SF','범죄':'범죄','애니메이션':'애니메이션','전쟁':'전쟁','좀비':'좀비','로맨스':'로맨스','재난':'재난'}
export function wikiSelect(intent){
 if(intent.type!=='film')return ''
 const t=intent.must.find(t=>wikiGenres[t])||((intent.mild||!intent.must.length)&&!intent.ban.includes('코미디')?'코미디':'')
 if(!t||intent.must.includes('화제작')||intent.must.includes('일본'))return ''
 return (intent.must.includes('미국')||intent.ban.includes('한국')?'us':'kr')+'-'+t
}
export function fromWiki(genre,pages){
 const [country,g]=genre.split('-'),label=country==='kr'?'대한민국':'미국'
 if(!wikiGenres[g])return []
 return (pages||[]).flatMap(p=>{
  const n=p.title,classes=(p.categories||[]).map(t=>t.title).join(' ')
  if(!n||!p.pageid||p.ns!==0||!classes.includes(label+'의 '+g+' 영화')||/목록|분류:|틀:/.test(n))return []
  const tags=[g,country==='kr'?'한국':'미국']
  for(const t of Object.keys(wikiGenres))if(classes.includes('의 '+t+' 영화')&&!tags.includes(t))tags.push(t)
  return [{key:pureTitle(n),n,tags,hints:[],wiki:p.pageid,origins:[],duration:0,year:+classes.match(/((?:19|20)\d\d)년 영화/)?.[1]||0}]
 })
}

// Rank source-backed candidates against language, mood and actual user reactions.
export function rankExternal(data,intent,history=[],exclude=[],filter=''){
 const {ban,must,mild,type,time,year,similar}=intent
 const taste=new Map(),excluded=new Set(exclude),ratings=new Map()
 for(const h of history.filter(x=>x.type===type)){
  ratings.set(h.key,h)
  if(h.hidden||h.stars)excluded.add(h.key)
  for(const t of h.tags){
   const a=taste.get(t)||[0,0]
   a[0]+=h.stars?(h.stars-3)/2:h.hidden?-.5:h.like?.35:h.requested?.12:0
   a[1]++;taste.set(t,a)
  }
 }
 const reference=similar&&data.find(p=>p.key===pureTitle(similar))
 if(reference)excluded.add(reference.key)
 const rows=[]
 const extra=filter&&filter!=='전체'?[filter]:[]
 for(const p of data){
  if(excluded.has(p.key)||intent.hide?.some(t=>t===p.key))continue
  const tags=[...new Set([...p.tags,...p.hints])]
  if(type==='film'&&tags.includes('한국')&&tags.includes('미국')&&p.origins.some(o=>o.slug==='film-korean-best-general-5')&&!p.origins.some(o=>o.slug.startsWith('film-korean-')&&o.slug!=='film-korean-best-general-5')&&!p.wiki)tags.splice(tags.indexOf('한국'),1)
  if(extra.some(t=>!tags.includes(t))||ban.some(t=>tags.includes(t)))continue
  if(year&&+year!==p.year)continue
  if(time&&(!p.duration||p.duration>time))continue
  const orTags=intent.or?must.filter(t=>!['한국','일본','미국','화제작','가족','넷플릭스','디즈니+','왓챠','티빙'].includes(t)):[]
  if(orTags.length&&!orTags.some(t=>tags.includes(t)))continue
  if(must.some(t=>!orTags.includes(t)&&!tags.includes(t)))continue
  if(type==='film'&&mild&&!must.some(t=>!['한국','미국','일본','화제작','가족','명작'].includes(t))&&!tags.some(t=>['액션','코미디','반전','로코','애니메이션'].includes(t)))continue
  const common=reference?tags.filter(t=>[...reference.tags,...reference.hints].includes(t)&&!['한국','미국','일본','명작','화제작','흥행'].includes(t)):[]
  if(similar&&!common.length)continue
  const models=[...new Set(p.origins.flatMap(o=>o.models))]
  const weight=tags.reduce((v,t)=>{const a=taste.get(t);return v+(a?9*a[0]/(3+a[1]):0)},0)
  const mean=p.origins.reduce((v,o)=>v+1/Math.sqrt(o.pos),0)/Math.max(1,p.origins.length)
  let score=2.5*models.length+mean*4+Math.min(3,p.origins.length)*1.5+weight+common.length*4+(p.wiki?2:0)
  if(mild){if(tags.includes('코미디'))score+=13;if(tags.includes('액션'))score+=6;if(tags.includes('반전'))score+=4;if(tags.includes('공포')&&!must.includes('공포'))score-=13}
  if(must.includes('코미디')&&p.wiki)score+=5
  if((must.includes('코미디')||mild)&&!must.includes('로맨스')&&tags.includes('로맨스'))score-=6
  if(must.includes('화제작')&&p.year&&p.year<new Date().getFullYear()-2)continue
  if(tags.includes('흥행')&&mild)score+=3
  const specific=p.origins.filter(o=>must.some(t=>pools6[type]?.some(q=>q[0]===o.slug&&q[2].split(' ').includes(t))))
  if(specific.length)score+=4
  if(type==='film'&&!must.includes('화제작')&&p.origins.length&&p.origins.every(o=>o.label.includes('개봉작')||o.label.includes('요즘')))score-=12
  if((must.includes('코미디')||mild)&&!must.includes('공포')&&tags.includes('공포'))score-=10
  if(mild&&tags.includes('감동')&&!must.includes('감동'))score-=3
  if(must.includes('추리')&&p.tags.includes('추리'))score+=12
  if(type==='film'&&must.includes('코미디')&&tags.includes('스릴러')&&!must.includes('스릴러'))score-=6
  if(ratings.get(p.key)?.like)score+=2
  if(p.tags.includes('화제작')&&must.length===0)score+=2
  if(type==='film'&&mild&&!must.includes('스릴러')&&tags.includes('스릴러')&&!tags.includes('반전'))score-=6
  const lead=tags.find(t=>['코미디','액션','애니메이션','반전','SF','스릴러','로맨스','공포','추리','에세이','소설','모바일','PC','가족'].includes(t))||tags[0]
  rows.push({...p,allTags:tags,models,weight,score,lead,common})
 }
 const result=[],counts=new Map()
 while(rows.length){
  let best=0,max=-Infinity
  for(let i=0;i<rows.length;i++){
   const z=rows[i],v=z.score-(counts.get(z.lead)||0)*(mild?8:4)
   if(v>max){best=i;max=v}
  }
  const [r]=rows.splice(best,1);result.push(r);counts.set(r.lead,(counts.get(r.lead)||0)+1)
 }
 return result
}
export function findCategories(items,text){
 const s=clean6(text).replace(/(좀|괜찮은|추천해줘|추천해|추천|유명한|좋은|인기있는|알려줘|괜찮은거|브랜드|순위|살만한|필요해|써볼|어떤게|어디가|어디서|뭐가|있을까|좋을까|좋아|궁금해|원해|찾아줘|해줘|[?!.,])/g,'')
 if(!s||s.length<2||/진료|의료|병원|건강|투자|보험|대출|코인|약국|계좌|법률|의사|치과|증상|변호|성형|주식|진단|치료|총기|담배|카지노/.test(s))return []
 const subject=clean6(text).match(/치킨|피자|한식|떡볶이|족발|샐러드|햄버거|샌드위치|삼겹살|초밥|이어폰|헤드폰|노트북|에어컨|청소기|스마트폰|태블릿|키보드|마우스/)?.[0]
 const parts=text.toLowerCase().split(/[\s,]+/).map(x=>x.replace(/(은|는|을|를|이랑|으로|하고|에서|추천)$/,'')).filter(x=>x.length>=2&&!/추천|저렴|가성비|찾아|알려|오늘|좋은|궁금|유명|어떤|브랜드|이하|저녁|맛있는|원해|있을까|친구|어디|알려|내일|아침|찾고|좋아/.test(x))
 const scores=items.map(x=>{
  const name=clean6(x.label).replace(/[^가-힣a-z0-9]/g,''),en=clean6(x.en)
  let v=0
  if(!name||name.length<2||subject&&!name.includes(subject)||/의료|치료|병원|약품|법률|금융|성인용|보험|가상화폐|증권|카지노|대출/.test(name))return {x,v}
  if(s===name||s===en)v=100
  else if(s.includes(name))v=50+name.length
  else if(name.includes(s)||en.includes(s))v=37+s.length
  else v=parts.filter(t=>name.includes(t)||en.includes(t)).reduce((a,t)=>a+10+t.length,0)
  return {x,v}
 }).filter(e=>e.v>0).sort((a,b)=>b.v-a.v)
 return scores.slice(0,4).map(x=>x.x)
}

// Find a matching question *at request time*. Its slug must appear in the
// server's public question directory. No user-supplied sentence goes upstream.
export const shelves7={tech:'products-electronics',dining:'services-restaurant-brands',coffee:'places-cafes',places:'places-travel-attractions',social:'activities-social'}
export function questionArea(value,c){
 const s=clean6(value)
 if(c.safety||c.ban?.length||c.steps?.length||c.late||/말고|빼고|제외|아닌|없이|싫|알레르기|알러지/.test(s))return ''
 if(/이어폰|헤드폰|헤드셋|스피커|노트북|태블릿|스마트폰|공기청정기|세탁기|로봇청소기|모니터|키보드|마우스|냉장고|스마트워치|휴대폰|충전기|보조배터리|티비|에어컨|카메라|에어프라이어/.test(s)&&!/(카페|작업|공부|할만한곳)/.test(s))return 'tech'
 if(c.area&&!/전국|프랜차이즈/.test(s))return ''
 return c.topic==='food'?'dining':c.topic==='cafe'?'coffee':c.topic==='trip'?'places':c.topic==='fun'?'social':''
}
function lex7(text){
 return clean6(text).replace(/블투/g,'블루투스').replace(/노캔|anc/g,'노이즈캔슬링').replace(/랩탑/g,'노트북').replace(/헤드셋/g,'헤드폰').replace(/핸드폰|휴대폰/g,'스마트폰').replace(/싼|저렴한|합리적인가격/g,'가성비').replace(/비오는날|비올때/g,'실내').replace(/추천좀|추천해줘|추천해줄래|추천해주세요|추천해|어떤게|어디가|어디야|원해|뭐야|뭘까|있어|괜찮은|괜찮아|갈만한|가볼만한|가기좋은|쓰기좋은|유명한|좋은|좋을까|맛있는|찾아줘|알려줘|추천|베스트|요즘|진짜|가장|브랜드|인기|뭐가|있을까|[?!.,~]/g,'')
}
export function nearestQuestion(value,rows){
 const phrase=lex7(value)
 if(phrase.length<2)return null
 const required=phrase.match(/이어폰|헤드폰|스피커|노트북|태블릿|스마트폰|공기청정기|세탁기|로봇청소기|모니터|키보드|마우스|냉장고|스마트워치|충전기|보조배터리|에어컨|카메라|에어프라이어|치킨|피자|햄버거|한식|도넛|커피|떡볶이|중식|일식|파스타|케이크|디저트|베이커리|초밥|마라탕|스테이크|돈까스|찜닭|삼겹살|족발|닭갈비|보쌈|순대국|국밥|샐러드|김밥|라면|실내|야경|놀이공원|수목원|등산|전시|공방|보드게임|방탈출|카페/)?.[0]
 let best=null,max=0
 for(const row of rows){
  const q=lex7(row.label)
  if(required&&!q.includes(required))continue
  if(!required&&(phrase.length<3||!q.includes(phrase)))continue
  let v=required?4:1
  for(let n=2;n<=Math.min(5,phrase.length);n++){
   for(let i=0;i<=phrase.length-n;i++)if(q.includes(phrase.slice(i,i+n)))v+=n
  }
  if(q.includes(phrase))v+=16
  if(phrase.includes('가성비')&&q.includes('가성비'))v+=16
  if(!phrase.includes('가성비')&&q.includes('가성비'))v*=.72
  if(v>max){best=row;max=v}
 }
 return best
}
