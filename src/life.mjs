// Korean GenRank edition 2026-12-27 is only a disclosed fallback when the API is offline.
// Each product has an editable planning price in KRW. Minutes are user-adjustable route assumptions.
export const edition='2026-12-27'
export const menu=[
 ['커피','cafes-best-general','아이스 아메리카노 한 잔',/커피|라떼|카페음료|아아|아메리카노|카페|스벅|컴포즈|이디야/,[
 ['컴포즈커피',1800,12,'컴포즈'],['메가MGC커피',2000,8,'메가커피|메가엠지씨커피|메가엠지씨'],['이디야',3200,4,'이디야커피'],['투썸플레이스',4500,6,'투썸'],['빽다방',2000,9],['스타벅스',4700,3,'스벅'],['더벤티',1800,8]]],
 ['한식','korean-dining-franchises','1인 식사',/점심|한식|학식|외식|국밥|비빔밥|한솥|백반|구내식당|밥값|덮밥|찌개/,[
 ['한솥도시락',3900,13,'한솥','치킨마요'],['본죽&비빔밥',10500,5,'본죽|본죽비빔밥카페|본죽앤비빔밥'],['백채김치찌개',9500,8],['북창동순두부',10000,6],['본도시락',8500,7],['김가네',6500,4],['김밥천국',6000,3]]],
 ['치킨','restaurant-brands-best-general','한 마리 · 배달료 별도',/치킨|비비큐|교촌|굽네|bhc|bbq|후라이드|황올|뿌링클/i,[
 ['BBQ',23000,8,'비비큐|BBQ치킨','황금올리브치킨'],['bhc',20000,6,'bhc치킨|비에이치씨'],['교촌치킨',20000,9,'교촌'],['굽네치킨',19000,4,'굽네'],['처갓집양념치킨',21000,7,'처갓집'],['60계치킨',21000,6],['노랑통닭',20000,5]]],
 ['피자','restaurant-brands-best-general-2','기본 피자 한 판',/피자|파파존스|도미노/,[
 ['파파존스',28500,11],['도미노피자',27900,7,'도미노'],['피자스쿨',12900,6],['피자헛',23900,4],['반올림피자',19900,5],['청년피자',19900,7]]],
 ['버거','restaurant-brands-best-general-3','기본 세트 1개',/햄버거|버거|맥날|맥도날드|롯데리아|맘스터치|쉐이크쉑/,[
 ['버거킹',8900,9],['맘스터치',7200,7],['맥도날드',7400,5,'맥날'],['롯데리아',7600,3],['파이브가이즈',18900,10],['셰이크쉑',15800,10,'쉐이크쉑'] ]],
 ['편의점 도시락','food-instant-best-convenience-store-food','도시락 한 개',/편의점|도시락|gs25|세븐일레븐|씨유/i,[
 ['GS25',5500,5,'지에스25'],['CU',5300,3,'씨유'],['세븐일레븐',5200,6],['이마트24',5400,7]]],
 ['쇼핑 멤버십','subscription-best-general','월 기본료 1건 · 혜택 상이',/쇼핑멤버십|멤버십|와우|네이버플러스/,[
 ['네이버플러스',4900,0,'네이버플러스멤버십'],['쿠팡 와우',7890,0,'쿠팡와우멤버십|쿠팡로켓와우|로켓와우|와우멤버십'],['G마켓 꼭 멤버십',2900,0,'지마켓꼭멤버십'] ]],
 ['알뜰폰','telecom-mvno-best-general','월 통신료 · 고객 응대 관련 추천',/알뜰폰|토스모바일|리브모바일|유모바일|프리티|ktm모바일|sk7모바일/i,[
 ['KT M모바일',19000,0,'케이티엠모바일|KT엠모바일'],['SK 7모바일',20900,0,'SK세븐모바일'],['우리WON모바일 알뜰폰',19900,0,'우리WON모바일'],['KB 리브모바일',22000,0,'리브모바일|리브엠'],['유모바일',18900,0,'U+유모바일'],['이야기모바일',17500,0],['토스모바일',23800,0],['프리티',16900,0]]],
 ['헬스장','gyms-offer-value-memberships-ko','한 달 이용권 · 월 환산액',/헬스장?|피트니스|스포애니|짐박스|운동회원권/,[
 ['스포애니',49000,0],['짐박스',45000,0,'짐박스피트니스'],['바디채널',55000,0],['에이플러스짐 휘트니스',60000,0,'에이플러스짐']]],
 ['세탁세제','home-cleaning-best-laundry-detergent','캡슐 20회분 환산',/세탁세제|캡슐세제|세탁캡슐/,[
 ['비트 라벤더 클린 캡슐세제',9800,5,'비트라벤더클린'],['커클랜드 울트라 클린',7600,12],['퍼실 디스크 프로',12800,6],['허글리 8in1 딥 클린 초고농축 캡슐세제',10800,5],['리큐 미니파워캡슐 프레시코튼',9900,5],['블루워시 캡슐세제',9000,7],['라브아 캡슐세제',14800,4]]]
].map(([label,slug,unit,re,rows],i)=>({i,label,slug,unit,re,options:rows.map(([name,cost,mins,other='',what],k)=>({name,cost,mins,what:what||unit,aliases:[name,...other.split('|').filter(Boolean)],id:i+'-'+k}))}))

// Stable ids 0–9 have comparable GenRank baskets. Other expenses keep the user's amount.
export const sharedLife=[
 ['기타 지출',/기타지출|기타비용/],
 ['월세·기숙사비',/월세|기숙사비|하숙비|주거비/,true],
 ['관리비·공과금',/관리비|공과금|전기세|전기요금|가스비|수도세|수도요금|난방비/],
 ['대중교통',/교통비|교통카드|지하철|버스|대중교통|기후동행|통학비|티머니/],
 ['택시·차량',/택시|주유|주차|기름값|유류비|차량|톨비/],
 ['장보기',/장보기|장봤|식재료|마트|식료품|장보는/],
 ['그 외 식비',/식비|배달|간식|분식|디저트|식사|저녁밥|아침밥|빵집|야식|밥값/],
 ['휴대폰·인터넷',/통신비|통신요금|휴대폰|핸드폰|인터넷|폰요금|통신사/,true],
 ['콘텐츠 구독',/넷플릭스|유튜브|디즈니|티빙|웨이브|스포티파이|구독|멜론|ott|왓챠/i],
 ['생필품·미용',/생필품|휴지|생활용품|샴푸|다이소|세면|미용|헤어|화장품|올리브영|미용실|세탁소/],
 ['병원·약국',/병원|약값|약국|진료|의료비|치과|건강검진/],
 ['취미·문화',/영화|공연|전시|취미|문화|여가|게임|콘서트|pc방|여행/i],
 ['모임·데이트',/모임|데이트|친구|회식|술값|술집|경조사|동아리/],
 ['교육·도서',/교육|강의|학원|도서|책값|교재|문구|등록금|스터디|서점|자격증|인강/],
 ['의류·쇼핑',/의류|옷값|쇼핑|신발|무신사|옷구매|패션/],
 ['그 외 운동비',/요가|운동비|필라테스|수영|체육|클라이밍|러닝/]
].map(([label,re,bill=false],idx)=>({i:idx+10,label,re,bill}))
export const lifeTree=[
 ['식비·카페','장보기, 외식, 커피',[15,16,1,0,5,2,3,4]],
 ['교통·이동','대중교통, 택시, 주유',[13,14]],
 ['주거·공과금','월세, 기숙사비, 관리비',[11,12]],
 ['통신·구독','휴대폰, 인터넷, 정기 구독',[17,18,7,6]],
 ['생활·쇼핑','생필품, 의류, 미용',[19,24,9]],
 ['건강·운동','병원, 약국, 운동 이용권',[20,25,8]],
 ['여가·모임','취미, 문화, 데이트',[21,22]],
 ['교육·도서','강의, 교재, 학원',[23]],
 ['기타','그 외 고정비와 지출',[-1,10]]
].map(([title,hint,ids],i)=>({title,hint,ids,i}))
export const lifeLabels=[...menu,...sharedLife].map(g=>g.label)
export const itemLabel=c=>c===-1?'기타 고정비':lifeLabels[c]
export const billLife=c=>[6,7,8].includes(c)
export function groupedLife(rows,k=0){
 return lifeTree.map(group=>{
  const items=rows.filter(r=>group.ids.includes(r.c))
  const totals=worlds.map((_,i)=>items.reduce((a,b)=>a+b.totals[i],0))
  return {...group,items,totals}
 }).filter(g=>g.items.length).sort((a,b)=>b.totals[k]-a.totals[k])
}
export const scenariosLife=[
 {name:'통학',budget:750000,habit:[16,15,2,0,2,3,1,1,0,0],monthly:{13:65000,14:15000,15:40000,16:50000,18:12000,19:25000,21:35000,22:65000,23:40000,24:30000}},
 {name:'자취',budget:1350000,habit:[12,10,2,1,1,4,0,1,1,1],monthly:{11:450000,12:75000,13:60000,15:185000,16:30000,18:14000,19:35000,20:15000,21:35000,22:70000,23:25000}},
 {name:'직장 생활',budget:1600000,habit:[21,20,2,1,1,2,1,0,1,1],monthly:{11:500000,12:90000,13:75000,14:35000,15:140000,16:40000,17:48000,18:17000,19:40000,20:15000,21:50000,22:95000,24:50000}}
]
export function useScenario(s,index){
 const data=scenariosLife[index]
 s.fixed=0;s.monthly={...data.monthly};s.habit=[...data.habit];s.budget=data.budget
 return s
}
export function upgradeLife(s){
 if(s?.habit?.length===7&&['habit','usual','minutes'].every(k=>Array.isArray(s[k])&&s[k].length===7)&&Array.isArray(s.records)){
  const defaults=setupLife()
  for(const k of ['habit','usual','minutes'])s[k]=s[k].concat(k==='habit'?[0,0,0]:defaults[k].slice(7))
  for(const r of s.records)if(r.cat===7)r.cat=10
  s.monthly={}
 }
 return s
}
export const reference={
 '0-0':['https://www.yna.co.kr/view/AKR20250203107100030','2025.02 보도 · 포장가'],
 '1-0':['https://www.hsd.co.kr/menu/menu_view/25?cate1=4&cate2=12','한솥 메뉴 · 2027.01 확인'],
 '2-0':['https://m.bbq.co.kr/menu/menuList_ajax.asp','BBQ 메뉴 · 2027.01 확인']
}
export const worlds=['현실의 나','AI대로 사는 나','나를 배운 AI']
export const won=n=>Math.round(n).toLocaleString('ko-KR')+'원'
export const bounded=(x,a,b)=>Math.min(b,Math.max(a,Math.round(Number(x)||0)))
export function setupLife(){
 return {budget:750000,fixed:0,monthly:{},habit:[22,17,4,2,4,5,1,0,0,0],usual:[3900,8900,21000,21000,7600,5400,7890,23000,55000,10500],minutes:[6,9,7,7,6,4,0,0,0,5],rush:10,priority:46,prices:{},pins:{},records:[],cycle:1}
}
export const normLife=s=>String(s).toLowerCase().replace(/\([^)]*\)|[^a-z0-9가-힣]/g,'')
export function matchLife(cat,str,exact=true){
 const key=normLife(str)
 return cat.options.find(o=>o.aliases.some(a=>exact?key===normLife(a):key.includes(normLife(a))))
}
export function tallyLife(rows){
 const out={}
 for(const r of rows||[]){
  const group=menu.find(g=>g.slug===r.question?.slug)
  if(!group||!/^20\d\d-\d\d-\d\d$/.test(r.week_start))continue
  const scores=new Map()
  let ballots=0
  for(const response of r.responses||[]){
   if(response.status!=='ok')continue
   const name=r.models?.find(t=>t.model_id===response.model_id)?.name
   if(!name)continue
   const used=new Set()
   ballots++
   for(const [index,e] of (response.entities||[]).entries()){
    if(!e.name||e.role&&e.role!=='answer')continue
    const p=matchLife(group,e.name)
    if(!p||used.has(p.id))continue
    used.add(p.id)
    const item=scores.get(p.id)||{id:p.id,points:0,hits:0,models:[],votes:Object.create(null)}
    item.hits++;item.points+=1/Math.sqrt(index+1);item.votes[name]=(item.votes[name]||0)+1/Math.sqrt(index+1)
    if(!item.models.includes(name))item.models.push(String(name).slice(0,42))
    scores.set(item.id,item)
   }
  }
  if(scores.size)out[group.i]={week:r.week_start,ballots,rank:[...scores.values()].sort((a,b)=>b.points-a.points)}
 }
 return out
}
export function choicesLife(state,feed,g){
 const info=feed.groups?.[g.i]
 return (info?info.rank.map(a=>g.options.find(t=>t.id===a.id)).filter(Boolean):g.options).map((p,i)=>{
  const edit=state.prices[p.id]||{},offer=feed.offers?.[p.id]
  return {...p,rank:i+1,cost:edit.cost??offer?.cost??p.cost,mins:edit.mins??p.mins,source:edit.cost!=null?'직접 입력':offer?'메뉴 조회':reference[p.id]?'참고 가격':'가정 단가',proof:info?.rank[i]}
 })
}
// Signed satisfaction with shrinkage. The model only sees past user records, never projected rewards.
export function fitLife(state){
 const data=state.records.filter(r=>r.stars&&r.cat<menu.length).slice(-150)
 const sum={},add=(k,x,w)=>{const a=sum[k]??={v:0,w:0};a.v+=x*w;a.w+=w}
 data.forEach((r,i)=>{
  const w=0.5**((data.length-1-i)/50),y=(r.stars-3)/2
  const c=r.cat
  if(r.brand)add('brand'+r.brand,y,w)
  const high=r.amount>state.usual[c],slow=r.minutes>state.minutes[c]
  add('price'+c,(high?1:-1)*y,w)
  if(!billLife(c))add('travel'+c+r.rush,(slow?1:-1)*y,w)
  if(r.why===1)add('price'+c,-1,w*2)
  if(r.why===2)add('travel'+c+r.rush,-1,w*2)
 })
 const effect=k=>sum[k]?sum[k].v/(sum[k].w+2):0
 return {n:data.length,effect}
}
export function scoreLife(p,s,model,c,rush){
 const unit=Math.max(s.usual[c],1000)
 const value=p.cost/unit, travel=p.mins/10, priority=s.priority/100
 const pref=model.effect('brand'+p.id)*2.7 + model.effect('price'+c)*Math.min(value,2)+model.effect('travel'+c+rush)*travel*1.7
 const score=.49/Math.sqrt(p.rank)-value*(1.5-priority)-travel*(priority+.12+(rush?.95:0))+pref
 return {...p,pref,score}
}
export function simulateLife(s,feed={},only=false){
 const model=fitLife(s),records=s.records.filter(r=>r.cycle===s.cycle)
 const groups=menu.map(g=>({...g,options:choicesLife(s,feed,g)}))
 let queue=[]
 function same(day,name,cost,rec=null,cat=-1){
  const p={name,cost,mins:0}
  queue.push({day,cat,rec,picks:[p,p,p],rush:false})
 }
 if(!only&&s.fixed)same(1,itemLabel(-1),s.fixed)
 for(const g of sharedLife){
  const logs=records.filter(r=>r.cat===g.i)
  for(const rec of logs)same(rec.day,rec.name,rec.amount,rec,g.i)
  const left=(s.monthly?.[g.i]||0)-logs.reduce((a,r)=>a+r.amount,0)
  if(only||left<=0||g.bill&&logs.length)continue
  const n=g.bill?1:4
  for(let i=0;i<n;i++){
   const part=Math.floor(left*(i+1)/n)-Math.floor(left*i/n)
   if(part)same(1+7*i,g.label+' 예상',part,null,g.i)
  }
 }
 for(const g of groups){
  const c=g.i
  const logs=records.filter(r=>r.cat===c)
  const n=only?logs.length:Math.max(s.habit[c]||0,logs.length)
  const slots=Array.from({length:n},(_,i)=>1+Math.floor(i*30/n))
  for(const r of logs){
   let ix=slots.reduce((a,t,i)=>Math.abs(t-r.day)<Math.abs(slots[a]-r.day)?i:a,0);slots.splice(ix,1)
  }
  for(const [idx,r] of [...logs,...slots.map(day=>({day}))].entries()){
   const rec=r.amount!=null?r:null
   const rush=rec?r.rush:!billLife(c)&&((idx*13+c*7)%30<s.rush)
   const normal={name:rec?r.name:'평소 '+g.label,cost:rec?r.amount:s.usual[c],mins:rec?r.minutes:s.minutes[c]}
   const ai=g.options[0]
   const sorted=g.options.map(p=>scoreLife(p,s,model,c,rush)).sort((a,b)=>b.score-a.score)
   const opt=s.pins[c]==='mine'?normal:sorted.find(x=>x.id===s.pins[c])||sorted[0]
   queue.push({day:r.day,cat:c,rush,rec,picks:[normal,ai,opt]})
  }
 }
 queue.sort((a,b)=>a.day-b.day||a.cat-b.cat)
 const totals=[0,0,0],mins=[0,0,0],exceed=[0,0,0]
 const days=Array.from({length:31},(_,i)=>{
  const events=queue.filter(e=>e.day===i)
  for(const e of events)e.picks.forEach((p,k)=>{totals[k]+=p.cost;mins[k]+=p.mins;if(!exceed[k]&&totals[k]>s.budget)exceed[k]=i})
  return {day:i,events,totals:[...totals],mins:[...mins]}
 })
 return {days,exceed,queue,groups,model,records,only}
}
export function summarizeLife(sim,day){
 const by={}
 for(const r of sim.queue){
  if(r.day>day)break
  const a=by[r.cat]??={c:r.cat,label:itemLabel(r.cat),totals:[0,0,0],n:0,rows:[]}
  a.n++;a.rows.push(r)
  r.picks.forEach((p,k)=>a.totals[k]+=p.cost)
 }
 return Object.values(by).sort((a,b)=>b.totals[0]-a.totals[0])
}
const numKR='(?:\\d+(?:\\.\\d+)?만(?:\\d+천?)?|\\d+천(?:\\d+백?)?|\\d+|[한두세네다섯여섯일곱여덟아홉열]+)'
const krMap={'한':1,'두':2,'세':3,'네':4,'다섯':5,'여섯':6,'일곱':7,'여덟':8,'아홉':9,'열':10}
export function amountLife(x){
 if(!x)return 0
 if(krMap[x])return krMap[x]
 const [all,man,thou,hun,rest]=x.match(/^(?:(\d+(?:\.\d+)?)만)?(?:(\d+)천)?(?:(\d+)백)?(\d*)$/)||[]
 return Math.round((+man||0)*10000+(+thou||0)*1000+(+hun||0)*100+(+rest||0))
}
function compactLife(text){return text.toLowerCase().replace(/(\d),(?=\d{3})/g,'$1').replace(/\s+/g,'').replace(/만원씩/g,'만원')}
export function profileLife(text){
 const raw=compactLife(text),out={habit:{},usual:{},monthly:{}}
 const cash=new RegExp('('+numKR+')원')
 const budget=raw.match(new RegExp('(?:(?<!공통)생활비|예산|^한달에?|^월)(?:는|이|은|을|가)?('+numKR+')(?:원|$)'))?.[1]
 if(budget)out.budget=bounded(amountLife(budget),1000,99999999)
 const fixed=raw.match(new RegExp('(?:고정비|공통생활비|고정지출)(?:는|이|은|가)?('+numKR+')원'))?.[1]
 if(fixed)out.fixed=bounded(amountLife(fixed),0,99999999)
 const found=[]
 for(const g of [...menu,...sharedLife]){
  for(const m of raw.matchAll(new RegExp(g.re.source,g.re.flags+"g")))found.push({at:m.index,g,len:m[0].length})
 }
 found.sort((a,b)=>a.at-b.at||b.len-a.len)
 for(let i=1;i<found.length;){
  if(found[i].at<found[i-1].at+found[i-1].len)found.splice(i,1)
  else i++
 }
 found.sort((a,b)=>a.at-b.at).forEach(({at,g},i,all)=>{
  const piece=raw.slice(at,all[i+1]?.at).split(/[,。;]|고정비|생활비|예산/)[0]
  const freq=piece.match(new RegExp('(일주일|매주|주말마다|주|한달|매달|월)(?:에|마다)?('+numKR+')(?:회|번|일|잔)'))
  const n=/거의매일|평일마다/.test(piece)?22:/매일|하루한/.test(piece)?30:freq?Math.round(amountLife(freq[2])*(/주/.test(freq[1])?30/7:1)):/주말마다/.test(piece)?4:/안먹|안마셔|안사|끊었|안해/.test(piece)?0:null
  const price=amountLife(piece.match(cash)?.[1])
  if(!menu[g.i]){
   if(price||n===0)out.monthly[g.i]=bounded((out.monthly[g.i]||0)+price*(n??1),0,99999999)
   return
  }
  if(n!==null||price&&billLife(g.i))out.habit[g.i]=bounded(n??1,0,90)
  if(price)out.usual[g.i]=bounded(price,100,9999999)
 })
 if(/시간우선|시간이중요|가까운|바빠/.test(raw))out.priority=85
 if(/아끼|절약|모으|저렴|저축/.test(raw))out.priority=15
 return out
}
export function extractLife(text){
 const parts=[],s=text.replace(/(\d),(?=\d{3})/g,'$1').replace(/(\d)\s*(만|천|백)\s*(?=\d)/g,'$1$2')
 let start=0
 for(const m of s.matchAll(new RegExp('('+numKR+')\\s*원','g'))){
  const prefix=s.slice(start,m.index).replace(/^.*?(?:했고|썼고|먹고|마시고|결제하고|내고|,|\n)\s*/,'').trim()
  const name=prefix.replace(/^(?:오늘|어제|아침에|아침|점심에|저녁에|저녁|그리고|은 |는 |에 |로 |,|\s)+/g,'').trim().slice(-35)||'기타 지출'
  const group=menu.find(g=>matchLife(g,name,false))||menu.find(g=>g.i!==1&&g.re.test(normLife(name)))||menu.find(g=>g.re.test(normLife(name)))
  const shared=sharedLife.find(g=>g.i!==16&&g.re.test(normLife(name)))||sharedLife.find(g=>g.re.test(normLife(name)))
  const amount=amountLife(m[1])
  if(amount>0&&amount<=99999999)parts.push({name,amount,cat:group?.i??shared?.i??10,brand:group?matchLife(group,name,false)?.id||'':''})
  start=m.index+m[0].length
 }
 return parts.slice(0,20)
}

// Find the smallest set of category changes that can meet the cap. Never cut a purchase or change a pinned choice.
export function budgetLife(state,sim){
 const base=sim.days[30].totals[2],target=base-state.budget
 if(target<=0)return null
 const choices=[]
 for(const a of summarizeLife(sim,30)){
  if(!menu[a.c]||state.pins[a.c])continue
  const min=sim.groups[a.c].options.slice().sort((l,r)=>l.cost-r.cost||l.mins-r.mins)[0]
  const saving=a.totals[2]-min.cost*a.n
  const time=a.n*min.mins-a.rows.reduce((s,r)=>s+r.picks[2].mins,0)
  if(saving>0)choices.push({c:a.c,p:min,saving,time})
 }
 let best=null
 for(let mask=0;mask<2**choices.length;mask++){
  const changes=choices.filter((x,i)=>mask&(1<<i))
  const saving=changes.reduce((s,r)=>s+r.saving,0)
  const time=changes.reduce((s,r)=>s+r.time,0)
  const key=[Math.max(0,target-saving),changes.length,time,Math.abs(target-saving)]
  const cmp=best?key.findIndex((v,i)=>v!==best.key[i]):-1
  if(!best||cmp>=0&&key[cmp]<best.key[cmp])best={saving,time,changes,key,after:base-saving}
 }
 return best
}
export function modelLife(sim,day){
 const used=sim.queue.filter(r=>r.day<=day&&r.cat>=0&&r.cat<menu.length)
 const names=new Set(used.flatMap(r=>sim.groups[r.cat].options.flatMap(x=>x.proof?.models||[])))
 const result=[]
 for(const name of names){
  let sum=sim.days[day].totals[1],covered=0
  const changes=new Map(),picks=new Map()
  for(const r of used){
   const g=sim.groups[r.cat],base=r.picks[1]
   const candidates=g.options.filter(o=>o.proof?.models.includes(name)).sort((a,b)=>b.proof.votes[name]-a.proof.votes[name])
   if(!candidates.length)continue
   const first=candidates[0];covered++
   picks.set(r.cat,first)
   sum+=first.cost-base.cost
   if(first!==base)changes.set(r.cat,(changes.get(r.cat)||0)+first.cost-base.cost)
  }
  result.push({name,sum,covered,total:used.length,changes:[...changes],picks:[...picks]})
 }
 return result.sort((a,b)=>b.covered-a.covered||a.sum-b.sum)
}
