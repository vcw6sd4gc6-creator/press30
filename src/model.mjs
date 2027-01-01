import {extra,nearby} from './choices.mjs'
// 후보 이름의 기준은 GenRank 한국어 질문 페이지. 소요 시간, 분위기, 비용은 편집용 추정값.
export const questions=[
 ['social-best-general','친구들이랑 하기 좋은 놀거리'],
 ['travel-attractions-best-general-2','비 오는 날 실내 명소'],
 ['film-hollywood-best-general-3','할리우드 로맨틱 코미디'],
 ['film-korean-best-general-3','한국 로맨스 영화'],
 ['film-korean-best-general-2','한국 범죄 스릴러'],
 ['travel-attractions-best-general','국내 관광 명소'],
 ['cafes-best-general','카페 프랜차이즈'],
 ['restaurant-brands-best-general','치킨 프랜차이즈'],
 ['korean-dining-franchises','한식 프랜차이즈']
]
export const groups=['전체','놀거리','여행·명소','영화','음식','카페·디저트','선물','동네 탐색','책']
export const people=['혼자','연인','친구','가족']
export const moods=['지친 날','보통','활기찬 날']
export const defaults={who:1,mood:1,time:180,money:30000,rain:0,group:0,home:0,like:[],avoid:[],goal:''}
// question, name, duration, planning budget (KRW 1000), effort 0..2, company, theme, illustration, description, aliases
const rows=[
[0,'보드게임 카페',90,10,1,'123','게임','dice','짧은 게임으로 몸을 풀고, 마지막 한 판은 협력 게임으로.','보드게임카페'],
[0,'방탈출',80,25,2,'12','추리','key','제한 시간 안에 단서를 모으는 실내 미션. 입장 전 난이도를 확인하세요.','방탈출 카페'],
[0,'노래방',45,7,1,'0123','음악','music','좋아하는 노래 세 곡을 먼저 정해 두고 가볍게 불러 보세요.','코인노래방'],
[0,'볼링',60,10,2,'0123','운동','sport','신발을 빌려 한 게임만. 점수보다 서로의 폼을 보는 재미가 있어요.','볼링장'],
[0,'도예',120,45,1,'0123','공방','clay','작은 컵 하나를 빚어 봐요. 굽는 기간과 수령 방법을 먼저 확인하세요.','도자기 만들기|도예 공방'],
[0,'클라이밍',90,25,2,'012','운동','climb','초보 강습이 있는 실내 암장에서 쉬운 코스부터 도전해 봐요.','실내 클라이밍'],
[0,'원데이 클래스',120,40,1,'0123','공방','clay','한 번에 완성할 수 있는 소품을 골라 보세요. 재료비를 먼저 확인해요.','원데이클래스'],
[0,'만화카페',60,6,0,'0123','휴식','book','각자 책 한 권을 고르고 푹신한 자리에서 쉬어 가요.','만화 카페'],
[0,'홈파티',120,20,1,'123','집에서','home','각자 좋아하는 음식을 하나씩 가져와 취향을 나눠 봐요.','홈 파티'],
[0,'한강 피크닉',90,10,0,'0123','야외','park','돗자리와 음료를 챙겨 가까운 한강공원에서 느긋하게 쉬어요.','한강공원 피크닉'],
[0,'야외 피크닉',45,0,0,'0123','야외','park','집에 있는 간식만 챙겨 가까운 공원 벤치에 앉아 봐요.','피크닉|공원 피크닉'],
[0,'배드민턴',40,0,2,'123','운동','sport','라켓이 있다면 근처 야외 코트에서 11점 한 게임.','배드민턴 치기'],
[0,'루미큐브',40,0,1,'123','게임','dice','집에 게임이 있다면 타일을 꺼내 한 판만 즐겨 보세요.',''],
[0,'탁구',45,8,2,'123','운동','sport','짧게 두세 세트를 치거나 둘이서 랠리 기록을 세워요.','탁구장'],
[0,'사이클링',60,4,2,'0123','운동','park','자전거 도로에서 돌아오는 길까지 감안해 짧게 달려요.','자전거 타기|자전거'],
[0,'할리갈리',20,0,1,'123','게임','dice','집에 카드가 있다면 짧은 한 판으로 분위기를 바꿔요.',''],
[0,'공원 산책',25,0,0,'0123','야외','park','가장 가까운 공원에서 천천히 한 바퀴. 돌아오는 시간까지 정하고 출발해요.','산책|공원 산책하기'],
[0,'사진 찍기',20,0,0,'0123','창작','camera','휴대폰으로 같은 색을 가진 장면 다섯 개를 찾아보세요.','사진 촬영|사진찍기'],
[0,'보드게임',30,0,1,'123','게임','dice','이미 가진 게임 중 규칙 설명이 가장 짧은 것을 골라요.','보드 게임'],
[0,'그림 그리기',20,0,0,'0123','창작','clay','손 닿는 종이와 펜으로 눈앞의 물건 하나를 그려 봐요.','드로잉'],
[0,'음악 감상',15,0,0,'0123','음악','music','좋아하는 앨범에서 연달아 세 곡을 골라 화면을 끄고 들어요.','음악 듣기'],
[0,'독서',25,0,0,'0123','휴식','book','잠시 알림을 끄고 읽던 책 한 챕터를 마저 읽어요.','책 읽기'],
[1,'국립중앙박물관',100,0,1,'0123','전시','museum','용산에서 상설전 한 구역만 천천히 보고 마음에 든 작품을 적어 봐요.'],
[1,'별마당 도서관',45,0,0,'0123','휴식','book','코엑스의 높은 책장 사이에서 평소 읽지 않던 잡지를 펼쳐 봐요.','별마당도서관'],
[1,'코엑스 아쿠아리움',100,35,1,'0123','자연','fish','수조를 따라 걸으며 같은 물고기를 어디서 또 만나는지 찾아봐요.','씨라이프 코엑스 아쿠아리움'],
[1,'서울식물원',80,5,1,'0123','자연','plant','마곡의 온실에서 가장 큰 잎과 가장 작은 꽃을 찾아봐요.','서울식물원 온실'],
[1,'국립현대미술관 서울',90,5,1,'0123','전시','museum','삼청로에서 한 전시만 골라 감상하고 기억나는 작품 하나를 남겨요.','국립현대미술관 서울관'],
[1,'롯데월드 어드벤처',180,65,2,'123','놀이','fair','잠실 실내 놀이공원에서 꼭 타고 싶은 놀이기구 두 개를 먼저 정해요.','롯데월드'],
[1,'더현대 서울',90,10,1,'0123','쇼핑','fair','여의도 실내 정원과 팝업 공간을 구경하고 작은 간식 하나를 골라요.','여의도 더현대 서울'],
[1,'빛의 시어터',70,30,0,'0123','전시','museum','광진구에서 대형 화면과 음악으로 감상하는 전시. 상영 일정을 확인하세요.'],
[1,'서울공예박물관',60,0,0,'0123','전시','clay','안국역 근처 상설전에서 손으로 만든 생활 도구를 살펴봐요.'],
[1,'서울시립미술관',75,0,1,'0123','전시','museum','서소문 본관에서 무료로 볼 수 있는 전시가 있는지 확인하고 출발해요.','서울시립미술관 본관'],
[1,'롯데월드 아쿠아리움',95,35,1,'0123','자연','fish','잠실에서 물속 터널을 지나며 해양 생물을 가까이 살펴봐요.'],
[1,'DDP',55,0,1,'0123','전시','museum','동대문디자인플라자 실내 무료 개방 공간의 곡선을 따라 걸어 봐요.','동대문디자인플라자']
]
const films=[
 [2,'해리가 샐리를 만났을 때',96,'오랫동안 친구로 지낸 두 사람의 대화를 따라가는 로맨틱 코미디.'],
 [2,'노팅힐',124,'작은 서점과 영화배우의 만남으로 시작하는 가벼운 로맨스.'],
 [2,'크레이지 리치 아시안',121,'싱가포르에서 펼쳐지는 연애와 가족 이야기.'],
 [2,'더 프로포절',108,'가짜 약혼을 둘러싼 소동을 유쾌하게 그린 코미디.'],
 [2,'로맨틱 홀리데이',136,'집을 바꿔 지내며 낯선 곳에서 다시 시작하는 두 사람.'],
 [2,'브리짓 존스의 일기',97,'평범한 일상을 유머로 기록하는 주인공의 연애담.'],
 [2,'어바웃 타임',123,'시간을 되돌릴 수 있는 남자가 발견하는 일상의 가치.'],
 [2,'내가 널 사랑할 수 없는 10가지 이유',97,'두 자매를 둘러싼 엇갈린 계획과 풋풋한 학교 로맨스.'],
 [2,'유브 갓 메일',119,'이메일로 시작된 인연과 서점을 둘러싼 경쟁.'],
 [2,'귀여운 여인',119,'우연한 만남으로 서로의 세계를 엿보는 두 사람.'],
 [3,'8월의 크리스마스',97,'사진관에 찾아온 인연을 조용하게 그리는 영화.'],
 [3,'건축학개론',118,'집을 지어 달라는 부탁으로 돌아온 첫사랑의 기억.'],
 [3,'봄날은 간다',106,'자연의 소리를 녹음하며 가까워진 두 사람의 계절.'],
 [3,'클래식',132,'오래된 편지에서 발견한 두 세대의 사랑 이야기.'],
 [3,'내 머리 속의 지우개',117,'기억을 잃어 가는 연인과 함께하는 애틋한 시간.'],
 [3,'엽기적인 그녀',123,'우연히 만난 두 사람의 예측하기 어려운 연애담.'],
 [3,'시월애',96,'시간을 건너는 우편함으로 연결된 두 사람의 이야기.'],
 [3,'너의 결혼식',110,'수없이 엇갈리는 첫사랑의 타이밍.'],
 [4,'추격자',123,'실종 사건을 뒤쫓는 긴박한 범죄극. 강한 폭력 묘사가 있어요.'],
 [4,'살인의 추억',132,'연쇄 사건의 단서를 쫓는 형사들을 그린 미스터리.'],
 [4,'신세계',134,'조직에 잠입한 경찰의 갈등을 다룬 느와르.'],
 [4,'끝까지 간다',111,'한 가지 선택이 다음 사건으로 이어지는 긴장감 높은 추격극.'],
 [4,'악마를 보았다',144,'복수와 추격을 그린 강도 높은 범죄극. 잔혹한 장면에 유의하세요.'],
 [4,'살인자의 기억법',118,'기억이 흔들리는 주인공의 시점으로 전개되는 심리 스릴러.'],
 [4,'화차',117,'사라진 사람의 과거를 추적하는 미스터리.'],
 [4,'감시자들',119,'감시 전문가와 범죄 조직의 두뇌 싸움.'],
 [4,'황해',156,'국경을 넘어 이어지는 추격과 생존 이야기.'],
 [4,'올드보이',120,'오랜 감금의 이유를 찾는 어두운 미스터리.']
]
for(const [q,n,t,d] of films) rows.push([q,n,t,0,q===4?2:q===2?0:1,'0123',['로맨틱 코미디','로맨스','스릴러'][q-2],['love','film','noir'][q-2],d])
export const catalog=rows.map(([q,n,t,b,e,w,tag,art,d,a=''],ix)=>({id:'p'+ix,q,n,t,b:b*1000,e,w,tag,art,d,names:[n,...a.split('|').filter(Boolean)],g:q>=2?3:q+1,home:q>=2||[8,12,15,17,18,19,20,21].includes(ix),outside:[9,10,11,14,16].includes(ix)}))
const districts=['서울 용산 이촌','서울 코엑스 삼성 강남구','서울 코엑스 삼성 강남구','서울 마곡 강서구','서울 안국 삼청동 종로 북촌','서울 잠실 송파구','서울 여의도','서울 광진구 광나루','서울 안국 종로 북촌','서울 시청 덕수궁 정동','서울 잠실 송파구','서울 동대문 을지로']
for(const [i,p] of catalog.entries()){
 p.labels=[p.tag,p.n,...p.names]
 if(i>=22&&i<34)p.area=districts[i-22]
 if(i===9)p.area='서울 한강'
 if([7,19,20,21,23,26,30,31].includes(i))p.labels.push('조용','차분')
 if(i===16)p.labels.push('산책')
 if(i===0||i===18)p.labels.push('보드게임')
 if(p.q===2)p.labels.push('로맨스')
 if(p.q===4)p.labels.push('범죄')
 if([4,6,17,19,20,21].includes(i))p.labels.push('취미')
}
for(const p of extra){
 if(p.g===4){
  if(p.labels.some(k=>['돼지','소고기','닭'].includes(k)))p.labels.push('고기')
  if(p.labels.some(k=>['생선','참치','연어'].includes(k)))p.labels.push('해산물')
  if(p.labels.includes('비건'))p.labels.push('채식')
 }
 if(p.g===8)p.home=true
}
catalog.push(...extra)
export const byId=Object.fromEntries(catalog.map(p=>[p.id,p]))
export const simplify=x=>x.toLowerCase().replace(/\s+|\(.*?\)|[·!:.,]/g,'')
export function digest(rows){
 const sources={},weeks={},brands={},models=new Set()
 for(const row of rows||[]){
  const q=questions.findIndex(([s])=>s===row.question?.slug)
  if(q<0||!/^\d{4}-\d\d-\d\d$/.test(row.week_start))continue
  for(const reply of row.responses||[]){
   const ai=row.models?.find(x=>x.model_id===reply.model_id)?.name
   if(!ai||reply.status!=='ok')continue
   models.add(ai);weeks[q]=row.week_start
   for(const [index,entity] of (reply.entities||[]).entries()){
    if(!entity.name||entity.role&&entity.role!=='answer')continue
    if(q>=6&&typeof entity.name==='string'&&entity.name.length<50){
     const items=brands[q]??=[]
     let brand=items.find(b=>b.name===entity.name)
     if(!brand){brand={name:entity.name,mentions:[]};items.push(brand)}
     if(!brand.mentions.includes(ai))brand.mentions.push(ai)
     continue
    }
    const p=catalog.find(a=>a.q===q&&a.names.some(n=>simplify(n)===simplify(entity.name)))
    if(!p)continue
    const list=sources[p.id]??=[]
    if(!list.some(x=>x.ai===ai))list.push({ai,pos:index+1})
   }
  }
 }
 return {sources,weeks,brands,models:[...models]}
}
export const traits=[
 [/스릴러|긴장|추리|범죄|미스터리|반전/,'스릴러'],[/힐링|조용|느긋|쉬고|편안|차분|잔잔/,'휴식'],[/코미디|웃고|웃긴|유쾌|재밌는|가벼운 영화/,'로맨틱 코미디'],[/로맨스|멜로|감성|감동/,'로맨스'],[/운동|활동적|땀|몸을 움직/,'운동'],[/자연|식물|물고기/,'자연'],[/산책|소풍|야외|피크닉/,'야외'],[/게임/,'게임'],[/음악|노래/,'음악'],[/공방|만들기|만들고/,'공방'],[/미술|전시|박물관/,'전시'],[/그림|그리기|사진/,'창작']]
export function parse(input,base=defaults){
 let x={...base,like:[],avoid:[],goal:''},s=input.toLowerCase().trim()
 const match=(re,k,val)=>{if(re.test(s))x[k]=val}
 match(/혼자|나홀로|혼영/,'who',0);match(/연인|애인|여자친구|남자친구|남친|여친|둘이|커플|데이트|남편|아내/,'who',1)
 match(/친구|동료|모임|동기/,'who',2);match(/여자친구|남자친구/,'who',1);match(/가족|부모|엄마|아빠|아이랑|아이와|자녀/,'who',3)
 match(/피곤|힘이 없|지침|피로|야근|지쳤|지친|지쳐|힘들|잠깐|쉬고|기운이 없|휴식|녹초|졸려/,'mood',0)
 match(/활기|신나|활동적|에너지 넘|기운이 넘|몰입|짜릿|쌩쌩|상쾌|피곤하지 않/,'mood',2)
 match(/비가|비오|비 오|실내|미세먼지|눈이 와|장마|비오는/,'rain',1)
 match(/맑|야외|화창/,'rain',0);match(/집에서|집콕|집안|외출.*싫/,'home',1);match(/밖에서|외출하고|나들이|나가고/,'home',2)
 match(/영화|스릴러|로맨스|로맨틱|코미디|넷플|혼영|멜로/,'group',3)
 match(/나들이|명소|서울|전시|박물관|미술관|아쿠아리움|식물원/,'group',2)
 match(/놀거리|운동|게임|공방|노래방|방탈출|볼링|만화카페/,'group',1)
 match(/집에서.*영화|집에서.*스릴러/,'group',3)
 match(/영화\s*(말고|제외|빼고|싫)/,'group',0);if(/영화\s*(말고|제외|빼고|싫)/.test(s))x.avoid.push('영화')
 let t=s.replace(/한\s*시간/g,'1시간').replace(/두\s*시간/g,'2시간').replace(/세\s*시간/g,'3시간').replace(/네\s*시간/g,'4시간')
 const m=t.match(/(\d+(?:\.\d+)?)\s*시간\s*(?:(반)|(\d+)\s*분)?|([0-9]+)\s*분/)
 if(m)x.time=Math.round(Number(m[1]||0)*60+(m[2]?30:Number(m[3]||m[4]||0)))
 if(/반 ?시간/.test(s)&&!m)x.time=30
 if(/하루종일|시간 (많|충분|무제한)|하루 종일/.test(s))x.time=0
 let money=s.replace(/,/g,'').replace(/한\s*만\s*원/g,'1만원').replace(/([이삼사오육칠팔구])만\s*원/g,(_,d)=>('일이삼사오육칠팔구'.indexOf(d)+1)+'만원').replace(/(?![0-9])(?<![0-9])만\s*원/g,'1만원').match(/(\d+(?:\.\d+)?)\s*만\s*(?:(\d)\s*천)?\s*원?|(\d+)\s*천\s*원|(\d+)\s*원/)
 if(money)x.money=Math.round(Number(money[1]||0)*1e4+Number(money[2]||money[3]||0)*1e3+Number(money[4]||0))
 if(/무료|공짜|돈 안|무지출|돈을? 쓰지/.test(s))x.money=0
 for(const [regex,tag] of traits){
  const mt=s.match(regex)
  if(mt)(/^(은|는|이|가|도)?\s*(싫|말고|빼|제외|아니|피하)/.test(s.slice(mt.index+mt[0].length))?x.avoid:x.like).push(tag)
 }
 for(const p of catalog)if(s.includes(p.n.toLowerCase())){
   if(/^(은|는|이|가|도)?\s*(싫|말고|빼|제외)/.test(s.split(p.n.toLowerCase())[1]))x.avoid.push(p.id)
   else if(!x.goal||p.n.length>byId[x.goal].n.length)x.goal=p.id
 }
 if(x.goal&&!x.group)x.group=byId[x.goal].g
 if(!x.group&&/집에서.*볼만|영화나|볼 영화/.test(s))x.group=3
 return x
}
export const reasons=['너무 길었어요','비쌌어요','기운이 빠졌어요','지루했어요','취향에 안 맞아요']
export function similar(a,b){
 let sim=(a.who===b.who?1:.64)*(1-.32*Math.abs(a.mood-b.mood))*(a.rain===b.rain?1:.84)
 if(a.time&&b.time)sim*=.6+.4*Math.min(a.time,b.time)/Math.max(a.time,b.time)
 if(a.home!==b.home)sim*=.85
 return sim
}
export function relation(p,q){
 return p.id===q.id?1:p.tag===q.tag ? .65 : p.g===q.g&&p.e===q.e ? .26 : p.art===q.art ? .23 : p.g===q.g ? .09 : 0
}
export function eligible(p,c){
 return (!c.topic||matches(p,c))&&(!c.time||p.t<=c.time)&&(c.money<0||p.b<=c.money)&&(!c.group||p.g===c.group)&&p.w.includes(c.who)&&(!c.rain||!p.outside)&&(!c.home||p.g===6||p.g===4&&c.home===1&&p.labels.includes('배달')||(c.home===1)===p.home)&&!c.avoid.some(k=>[p.tag,p.id,groups[p.g]].includes(k))
}
// Event-sourced, context-weighted online estimates. 2 neutral prior observations for satisfaction, 4 for AI.
export function rank(c,events,feed,now=Date.now()){
 const aiStats=new Map(),visits=events.filter(r=>r.stars),learner=fit(visits,now)
 const requests=events.filter(r=>r.query).slice(-60)
 // Train per-topic AI profiles from current entity order, then compare with this person's experience.
 const profile=new Map()
 for(const p of catalog)for(const {ai,pos} of feed.sources[p.id]||[]){
  if(!profile.has(ai))profile.set(ai,{count:0,mass:0})
  const a=profile.get(ai);a.count++;a.mass+=1/Math.sqrt(pos)
 }
 for(const r of visits){
  const w=similar(c,r.c)*Math.pow(.5,Math.max(0,now-r.at)/15552000000)/Math.max(1,r.ai.length)
  for(const name of r.ai){
   const key=name+'/'+byId[r.id].g
   const a=aiStats.get(key)||{sum:0,w:0}
   a.w+=w;a.sum+=w*(r.stars-3)/2;aiStats.set(key,a)
  }
 }
 return catalog.filter(p=>eligible(p,c)).map(p=>{
  const refs=feed.sources[p.id]||[]
  const align=c.like.includes(p.tag)||(c.like.includes('휴식')&&p.e===0)||(c.like.includes('스릴러')&&p.tag==='추리')
  let base=(c.topic?relevance(p,c):0)+65-9*Math.abs(c.mood-p.e)+(align?14:0)+(p.id===c.goal?15:0)+(c.who===1&&[2,3].includes(p.q)?3:0)+(c.who===2&&p.g===1?4:0)+(c.rain&&!p.outside&&p.g===2?3:0)
  let prior=Math.min(10,refs.reduce((s,x)=>s+1.2+1.2/Math.sqrt(x.pos),0))
  const ai=refs.reduce((s,{ai:name,pos})=>{
   const a=aiStats.get(name+'/'+p.g),profileAI=profile.get(name)
   const weight=Math.min(1.5,(.35+1/Math.sqrt(pos))/(.35+profileAI.mass/profileAI.count))
   return a?s+weight*12*a.sum/(4+a.w):s
  },0)/Math.max(1,refs.length)
  let interest=0,attention=0
  for(const q of requests){
   const w=similar(q.c,c)**2 * Math.pow(.5,Math.max(0,now-q.at)/2592000000)
   const match=q.c.goal===p.id?1:(q.c.refine||[]).some(k=>has(p,k))?.95:q.c.like.some(k=>has(p,k))?.85:q.c.group===p.g?.6:0
   const avoid=q.c.ban?.some(t=>has(p,t))||q.c.avoid.some(k=>[p.tag,p.id,groups[p.g]].includes(k))
   interest+=w*(avoid?-1:match);attention+=w
  }
  const carry=7*interest/(2+attention)
  let hits=0,total=0,sum=0,pref=0,prefN=0,pen=0,depth=0,closest=null,top=0,seen=0
  for(const r of events){
   if(r.query)continue
   const other=byId[r.id],sim=similar(c,r.c),rel=relation(p,other)
   const wt=sim*Math.pow(.5,Math.max(0,now-r.at)/15552000000)
   if(r.stars){
    if(r.id===p.id)seen++
    const w=wt*rel*rel
    total+=w;sum+=w*(r.stars-3)/2
    if(rel>=.6&&sim>=.5)hits++
    if(w>top&&w>.12){closest=r;top=w}
    if(r.stars<=2&&r.why){
      const same=r.why===reasons[0]?p.t>=other.t:r.why===reasons[1]?p.b>=other.b&&p.b>0:r.why===reasons[2]?p.e>=other.e&&p.e>0:r.why===reasons[3]?p.tag===other.tag:false
      if(same)pen+=wt*(.35+.65*rel)
    }
   }else{
    const diff=rel-(r.other?relation(p,byId[r.other]):0)
    pref+=diff*wt;prefN+=Math.abs(diff)*wt
   }
  }
  const blend=.82*learner.mass/(learner.mass+8)
  const sat=(1-blend)*48*sum/(2+total)+blend*35*learner.predict(p,c),draw=11*pref/(1+prefN),risk=pen?-10*pen/(1+pen):0
  const parts={조건:base,언급:prior,관심:draw+carry,경험:sat,후회:risk,AI:ai}
  const raw=base+prior+sat+draw+risk+ai+carry
  return {p,raw,score:Math.round(raw>80?80+20*Math.tanh((raw-80)/20):Math.max(0,raw)),parts,refs,hits,total,closest,seen,align}
 }).sort((a,b)=>b.raw-a.raw||a.p.id.slice(1)-Number(b.p.id.slice(1)))
}
export function select(list){
 const a=list[0];if(!a)return []
 const b=list.find(i=>i!==a&&i.p.tag!==a.p.tag&&i.raw>=a.raw-22)||list.find(i=>i!==a&&!i.seen)||list[1]
 const rest=list.filter(x=>x!==a&&x!==b)
 const fresh=rest.filter(x=>!x.seen)
 const explore=(fresh.length?fresh:rest).sort((x,y)=>bonus(y)-bonus(x))[0]
 function bonus(x){return x.raw+6/(1+x.total)+(!x.seen?4:0)+(![a.p.art,b?.p.art].includes(x.p.art)?6:0)}
 return [a,b,explore].filter(Boolean)
}

// Sparse cross-features. Fit weighted ridge regression with cyclic coordinate descent.
// Scores use no synthetic or shared user records. Refit deterministically after edits.
export function features(p,c){
 const z={}
 for(const k of p.labels||[])z['label/'+p.g+'/'+k]=.43
 if(c.slot)z['slot/'+c.slot+'/'+p.tag]=.65
 z['item/'+p.id]=1.05
 z['tag/'+p.tag]=.75
 z['mood/'+c.mood+'/'+p.tag]=1.45
 z['who/'+c.who+'/'+p.tag]=1.1
 z['effort/'+c.mood+'/'+p.e]=.65
 z['group/'+c.who+'/'+p.g]=.5
 z['rain/'+c.rain+'/'+p.g]=.4
 z['time/'+c.mood]=Math.min(1,p.t/(c.time||210))
 z['cost/'+c.who]=Math.min(1,p.b/Math.max(c.money,10000))
 return z
}
export function fit(visits,now=Date.now()){
 const columns=new Map(),resid=[],weights=new Map()
 let mass=0
 for(const [i,v] of visits.entries()){
  const decay=Math.pow(.5,Math.max(0,now-v.at)/15552000000)
  mass+=decay
  resid.push((v.stars-3)/2)
  for(const [k,x] of Object.entries(features(byId[v.id],v.c))){
    if(!columns.has(k))columns.set(k,[])
    columns.get(k).push([i,x,decay])
  }
 }
 for(let pass=0;pass<14;pass++)for(const [k,col] of columns){
  const prev=weights.get(k)||0
  let xx=3,xy=0
  for(const [i,x,d] of col){xx+=x*x*d;xy+=x*d*(resid[i]+prev*x)}
  const w=xy/xx
  weights.set(k,w)
  for(const [i,x] of col)resid[i]-=x*(w-prev)
 }
 return {mass,weights,predict(p,c){let y=0;for(const [k,x] of Object.entries(features(p,c)))y+=x*(weights.get(k)||0);return Math.max(-1,Math.min(1,y))}}
}
export function memoryHint(s,c){
 const p=catalog.filter(p=>s.includes(p.n)).sort((a,b)=>b.n.length-a.n.length)[0]
 if(!p)return null
 const stars=s.match(/(?<![0-9])(?:별점\s*)?([1-5])\s*점/)?.[1]
 const low=/아쉬|싫었|별로|실망|후회|힘들었|재미없|길었|비쌌|지루|안 좋/.test(s)
 const high=/좋았|만족했|재밌었|재미있었|즐거웠|최고였|행복했/.test(s)
 if(!stars&&!low&&!high)return null
 const why=/길었/.test(s)?reasons[0]:/비쌌/.test(s)?reasons[1]:/힘들었/.test(s)?reasons[2]:/지루/.test(s)?reasons[3]:''
 return {id:p.id,stars:stars?+stars:low?2:4,why,c:{...c,goal:'',like:[],avoid:[]},at:Date.now()}
}

// Structured parsing keeps the topic separate from weather, people and hard requirements.
const places='강남역 강남구 강남 성수동 성수 연남동 연남 서울숲 부산진구 부산 해운대 광안리 서면 영도 기장 남포동 전포 수영구 대구 대전 광주 울산 세종 송도 인천 구월동 부평 청라 제주도 제주 애월 한림 협재 성산 서귀포 강원도 강릉 경포 안목 속초 양양 춘천 원주 평창 동해 강원 경주 포항 안동 거제 여수 순천 통영 목포 담양 전주 군산 천안 청주 수원 행궁동 용인 화성 부천 성남 판교 분당 정자 야탑 수지 광교 동탄 일산 고양 파주 김포 인제 안양 의정부 구리 남양주 양평 하남 가평 대부도 서울 홍대 합정 망원 신촌 이대 여의도 영등포 건대 건대입구 잠실 송리단길 송파구 문정 석촌호수 석촌 종로 익선동 혜화 한남동 대학로 북촌 안국 삼청동 인사동 광화문 을지로 명동 이태원 용산 이촌 압구정 신사 가로수길 청담 신림 노량진 강서구 삼성동 삼성역 코엑스 마곡 서촌 해방촌 동대문 뚝섬 광진구 사당 신도림 노원 왕십리 한강 남산 서울역 상수 상암 서초 신논현 교대 고속터미널 동묘 문래 경기도'.split(' ')
const aliases={성수역:'성수',홍대입구역:'홍대',연남동:'연남',성수동:'성수',제주도:'제주',삼성역:'삼성',삼성동:'삼성',석촌호수:'잠실',석촌:'잠실',서울숲:'성수',강원:'강원도'}
const deny=/^(?:음식|메뉴|음식점|음식은|한거|한건|하는거|요리|것|걸|거|게|맛|곳|집|류|은|는|이|가|을|를|도|만|건|한건|한거|한음식|한것|한걸|한게|한맛|운거|운음식|운건|운것|종류|으로|로|에서|고기|한){0,3}(?:없이|없는|싫|말고|제외|빼|아닌|아니(?!면)|말구|금지|사절|안먹|피하|피해|안돼|안되|안땡|못먹|못해|말아|별로|안좋아)/
const stopTerms=[
 ['매운','매운|맵지|매콤|매운맛|칼칼|얼큰|불닭|빨간국물|매워|매웁|매운걸|매움|매콤한|맵게'],
 ['국물','국물|국밥류|탕요리|뜨끈한거|뜨끈한음식'],['밥','밥류|밥으로|밥종류|쌀밥|(?<![국김])밥말고|밥빼고'],
 ['면','면요리|면류|면으로|면종류|면말고|면빼고|면은|면이먹|면먹|면제외|면싫|면땡'],
 ['돼지','돼지|돈육'],['소고기','소고기|쇠고기'],['고기','육류|(?<!소|돼지|불|닭|물)고기(?!국수)'],['해산물','해물|해산물|해산|해산류'],['생선','생선'],['닭','닭고기'],
 ['채식','채식|채식주의|베지테리언'],['비건','비건|비건식'],['가벼운','가벼운|부담없는|가볍게'],['다이어트','다이어트|저칼로리|저칼|건강식'],['단백질','단백질'],['시원한','시원한|차가운|차갑게'],['배달','배달|시켜먹|시킬|시켜줘'],['요리','요리해|집밥|만들어먹|직접해먹|레시피|해먹|자취요리|냉장고'],
 ...'된장찌개 오므라이스 로제 낙지볶음 곱창 샤브샤브 횟집 생선회 죽 닭강정 제육 김치찌개 짜장면 한식 중식 일식 양식 분식 국밥 국수 찌개 김밥 떡볶이 덮밥 닭갈비 김치찌개 순두부 설렁탕 삼겹살 비빔밥 칼국수 불고기 냉면 라면 라멘 김치볶음밥 볶음밥 돈가스 치킨 피자 햄버거 샐러드 파스타 크림 마라 짜장면 짬뽕 포케 우동 카레 쌀국수 초밥 연어 태국 베트남 브런치 스테이크 샌드위치 두부 간단 해장 야식'.split(' ').map(t=>[t,t]),
 ['일식','일본음식'],['한식','한국음식'],['중식','중국집|중화요리|중국음식'],['양식','이탈리안|이탈리아음식'],['초밥','스시'],['돈가스','돈까스'],['햄버거','버거'],['짜장면','자장면'],['파스타','스파게티'],['요리','집에서만들'],
]
const caffeine=[['공부','공부|카공|작업|노트북'],['디저트','디저트|달달|달콤'],['커피','커피|로스터리'],['디카페인','디카페인'],['빵','빵집|베이커리'],['차','찻집|전통차'],['뷰','전망|뷰맛집|뷰좋|뷰가좋'],['케이크','케이크|케익'],['북카페','북카페'],['빙수','빙수'],['아이스크림','젤라토|아이스크림']]
const acts=[['산책','산책|걷고|걷기|걸을|걷는'],['공원','공원'],['바다','바다|바닷가|해변|해수욕장'],['전시','전시|미술관|갤러리'],['공방','공방|원데이클래스'],['운동','운동|액티비티|땀나는|스포츠|헬스'],['러닝','러닝|달리기|조깅'],['독서','독서|책읽|서점'],['사진','사진'],['야경','야경'],['쇼핑','쇼핑|편집숍'],['음악','노래|음악'],['게임','게임'],['취미','취미'],['홈트','홈트'],['박물관','박물관'],['피크닉','피크닉|소풍'],['휴식','힐링|쉬고|휴식'],['공연','공연'],['실내','실내에서만']]
const filmspec=[['스릴러','스릴러|범죄|반전|느와르|미스터리'],['로맨스','로맨스|멜로'],['로맨틱 코미디','로코|로맨틱코미디|코미디|웃긴']]
function extractArea(s){
 const station=s.match(/(?:^|\s)([가-힣0-9]{2,7}역)(?:에서|근처|주변|쪽|인근|에|\s|$)/)?.[1]
 if(station&&!/지역|영역/.test(station))return aliases[station]||station
 const known=places.filter(t=>s.includes(t)).sort((a,b)=>s.lastIndexOf(b)-s.lastIndexOf(a)||b.length-a.length)
 const other=s.match(/(?:^|\s)([가-힣]{2,7})(?:에서|근처|주변|인근)(?=\s|$)/)?.[1]
 if(other&&!/집|밖|실내|야외|학교|회사|직장|카페|서점|공원|도서관|근처|여기|동네|식당|편의점|주방|안방|숙소|방안|안|거실|헬스장|아파트|침대|방구석|혼자|둘이|주말|내일|퇴근|연인|친구|엄마|아빠|가족|운동|우리|여행/.test(other)&&!known.some(t=>other.includes(t)))return other
 const t=known[0]
 return aliases[t]||t||s.match(/(?:^|\s)([가-힣]{2,6}(?:동|시|구|읍|면|리|군|로|대))(?:에서|근처|주변|인근|쪽)/)?.[1]||''
}
function termSet(s,defs){
 const yes=[],no=[]
 for(const [label,expr] of defs){
  const m=s.match(new RegExp(expr));if(!m)continue
  const tail=s.slice(m.index+m[0].length)
  const neg=deny.test(tail)||label==='매운'&&/안매|맵지않|맵지안|맵지않게|맵찔|매운.*못먹|매운.*싫|순한맛|안맵|안매운/.test(s)
  ;(neg?no:yes).push(label)
 }
 return [[...new Set(yes)],[...new Set(no)]]
}
export function interpret(text){
 const raw=text.trim().toLowerCase(),s=raw.replace(/\s|[,.!?~]/g,'')
 const x=parse(raw,{...defaults,who:0,time:0,money:-1})
 x.area=extractArea(raw)
 if(/집밥|집콕|집에서|홈데이트/.test(s))x.home=1
 if(/소개팅|썸남|썸녀|첫만남/.test(s)){x.who=1;x.quiet=true}
 if(/혼밥|혼술|혼자|혼영|혼카페|혼놀/.test(s))x.who=0
 if(/데이트|커플|둘이|여친|남친|여자친구|남자친구|애인|기념일/.test(s)&&!s.includes('친구랑둘'))x.who=1
 if(/아이와|아기랑|아이랑|부모님|가족|아이들|애기랑/.test(s))x.who=3
 if(/동료|회식|모임|친구/.test(s)&&!/(여자|남자)친구/.test(s))x.who=2
 const party=+(s.match(/(\d{1,2})(?:명|인(?!당|분|기준)|사람)/)?.[1]||(/세명|셋이/.test(s)?3:/네명|넷이/.test(s)?4:0))
 x.size=Math.max(1,(party===1&&x.who?0:party)||(x.who?2:1))
 if(x.size>1&&!x.who)x.who=2
 if(/혼자|혼밥/.test(s)){x.size=1;x.who=0}
 const value=raw.replaceAll(",","").replaceAll(" ","").match(/(?<![.0-9])(\d+)만(?:(\d)천|([0-9]{4}))?원/)
 if(value)x.money=+value[1]*10000+(+value[2]||0)*1000+(+value[3]||0)
 if(/돈이?없|돈안쓰|무지출|돈들이지않/.test(s))x.money=0
 if(/미만/.test(s)&&x.money>0)x.money--
 x.total=x.size>1&&x.money>=0&&!/1인|인당|한명당|각자|한사람당|원씩|한사람에/.test(s)&&/총|합쳐|합계|다해서|모두|둘이서?|두명|\d+[인명]|전체예산/.test(s)
 x.limit=x.money
 if(x.total)x.money=Math.floor(x.limit/x.size)
 const start=raw.match(/(?:(오전|오후|저녁|밤|아침|낮)\s*)?(\d{1,2})\s*(?:시(?!간)\s*(?:(반)|(\d{1,2})분)?|:(\d{2}))/)
 if(start){let h=+start[2];if(/오후|저녁|밤|낮/.test(start[1])&&h<12)h+=12;if(start[1]==='오전'&&h===12)h=0
 x.start=h*60+(start[3]?30:+(start[4]||start[5]||0));if(!raw.includes('시간'))x.time=parse(raw.replace(start[0],''),{...defaults,time:0}).time}
 x.slot=s.match(/아침|점심|저녁|야식|해장|브런치|회식|간식/)?.[0]||''
 x.quiet=/소개팅|조용|차분|잔잔|아늑/.test(s);x.special=/생일|기념일|분위기|고급|로맨틱/.test(s)
 x.cheap=/저렴|가성비|싸게|저예산|돈아끼|학생/.test(s)
 x.rain=+(/비오는|비가오|비와|비온|비올|비내|실내|야외.{0,2}(싫|말고|빼|제외)|미세먼지|장마|우천|눈오는/.test(s)&&!/실내말고/.test(s))
 x.out=/야외|실외|밖에서/.test(s)&&!x.rain
 const [foods,badFood]=termSet(s,stopTerms),[cafes,badCafe]=termSet(s,caffeine),[outings,badOut]=termSet(s,acts),[cinema,badFilm]=termSet(s,filmspec)
 if(/요리|만들어먹|레시피/.test(s)&&!/면요리|중국요리|일본요리|고기요리|생선요리|해물요리|태국요리|요리집/.test(s)&&(!foods.length||/집에서|집밥|레시피/.test(s))&&!foods.includes('요리'))foods.push('요리')
 if(/오션뷰|바다뷰/.test(s)){cafes.push('오션뷰');if(!/바다산책|바다보|바닷가|해변|해수욕장/.test(s)&&outings.includes('바다'))outings.splice(outings.indexOf('바다'),1)}
 if(/안맵|순한맛|맵찔|매운거못/.test(s))badFood.push('매운')
 const skip=(re)=>{const m=s.match(re);return m&&deny.test(s.slice(m.index+m[0].length))}
 const book=/(^책$|^책좀|^책을|도서추천|(?<!산)책추천|(?<!산)책좀|읽을.*책|읽기좋은책|소설|에세이|자기계발서|추천도서|무슨책|[가-힣]+책읽|독서목록)/.test(s)||byId[x.goal]?.g===8
 if(/토마토/.test(s))foods.push('토마토')
 if(/오일파스타/.test(s))foods.push('오일')
 if(/매운거|매운음식/.test(s)&&/못먹|싫|안먹|빼|제외|말고/.test(s)&&badFood.includes('매운')){const pos=foods.indexOf('매운');if(pos>=0)foods.splice(pos,1)}
 const namedFood=byId[x.goal]?.g===4
 const mealRE=/혼밥|맛집|식당|레스토랑|음식|식사|뭐먹|먹을|먹는|먹고|먹자|먹지|먹기|먹을까|먹으|먹어|메뉴|배고|한끼|밥먹|밥집|먹방|요리|저메추|점메추|밥$|배달/
 const isPresent=regex=>regex.test(s)&&!skip(regex)
 const food=namedFood||/시원한거|시원한음식|매운거|맵지않은거|배고프|배고파/.test(s)||/저녁(으로|에)?(밥|식|메뉴|먹|뭘|뭐)|아침메뉴|아침추천|간식|(?<![김국비덮])밥추천|한끼|먹을만|점메추|아점|안주/.test(s)||isPresent(mealRE)||foods.some(t=>!['가벼운','간단','시원한'].includes(t))||/안매운|국물|맵지않|점심|아침밥|저녁밥|회식|야식/.test(s)||/저녁(추천|뭐|$)/.test(s)
 const cafe=isPresent(/(?<!만화|보드게임|pc)카페|커피숍|카공|디저트|케이크|찻집|커피|베이커리|빵집|젤라토|빙수|아이스크림/)
 const gift=/선물|집들이|생일용|생신용|답례품/.test(s)
 const film=isPresent(/영화|넷플|혼영|시네마/ )||cinema.length||byId[x.goal]?.g===3
 const travel=isPresent(/여행|관광|명소|나들이|가볼|갈만|가고싶|갈곳|갈데|어디가|어디갈|드라이브|당일치기|놀러|여행지/)
 const date=/소개팅|첫만남|썸남|썸녀|데이트|커플|놀거리|놀까|뭐할|심심|뭐하|할만|놀고|어디서놀|주말|놀자|둘이서|코스|동선|일정|플랜|하루|계획/.test(s)
 const explicit=/코스|일정|동선|플랜|계획|데이투어|당일치기|하루종일/.test(s)
 const named=byId[x.goal]
 const activity=outings.length||named?.g===1||named?.g===2||/놀거리|실내놀|취미|할일|클래스|놀만|노래방|방탈출|볼링|보드게임|헬스|요가|도자기|도예|활동|만화카페|클라이밍/.test(s)
 if(/야외/.test(s)&&x.rain) x.out=false
 x.wants={food:foods,cafe:cafes,fun:outings.filter(t=>t!=='실내'),film:cinema,gift:[]}
 x.ban=[...new Set([...badFood,...badCafe,...badOut,...badFilm])]
 if(/(?<!매운|한|운|은|는|운맛)음식말고|(?<![국김비덮볶음])밥말고|식사말고|맛집말고|식사없이|식사제외|밥빼고/.test(s))x.ban.push('음식')
 if(skip(/카페/))x.ban.push('카페')
 if(skip(/영화/))x.ban.push('영화')
 x.avoid=x.avoid.filter(a=>a.startsWith('p')||a==='영화')
 if(/국물없는|국물없이/.test(s))x.ban.push('국물')
 if(/집에서|집콕|홈데이트/.test(s))x.home=1
 if(/(?:맛|밥|고깃|술|파스타|카페|식당|빵|커피|국수|초밥)집에서/.test(s))x.home=0
 if(foods.includes('요리'))x.home=1
 if(!cafe&&/공부|학습|영어/.test(s))x.wants.fun.push(s.includes('영어')?'영어':'공부')
 if(!cafe&&/공부|학습|영어/.test(s))x.wants.cafe=[]
 if(gift){x.wants.gift=['커피','꽃','지갑','텀블러','전자기기','문구','핸드크림','식품','실용'].filter(k=>s.includes(k))
 x.recipient=s.match(/부모님|직장|동료|집들이|연인|친구|아이|어린이|졸업|생일/)?.[0]||(['','연인','친구','부모님'][x.who]);x.home=0}
 if(book)x.wants.book=['소설','에세이','자기계발','과학','추리','스릴러','힐링','단편','장편'].filter(t=>s.includes(t))
 const single=book&&!gift?'book':gift?'gift':cafe&&(!food||!foods.length&&!/식사|밥먹|먹고|점심|저녁/.test(s))?'cafe':food?'food':film?'film':activity||x.wants.fun.length?'fun':travel||x.area?'trip':named?({4:'food',5:'cafe',6:'gift'}[named.g]||'fun'):date||x.quiet||x.home||x.rain||x.out||x.mood!==1?'fun':'unknown'
 let relevant=[food&&'food',cafe&&'cafe',activity&&'fun',film&&'film'].filter(Boolean)
 const chain=(!book||explicit)&&!gift&&(explicit||food&&cafe&&/식사|밥집|맛집|파스타|한식|일식|초밥|스테이크|점심/.test(s)&&!/카페메뉴|브런치카페|카페에서|카페맛집|카페추천만/.test(s)||(/소개팅|첫만남|썸남|썸녀|데이트|커플/.test(s)&&!relevant.length)||relevant.length>1&&/먹고|하고|보고|이랑|다음|먹은뒤|먹은후|마시고|순서|후카페|후산책|다녀온뒤|가서|갔다|들렀|들러|갔다가|이후|가고|와|랑|그리고|이어서|후에|까지|[+→]|데이트/.test(s))
 const separate=x.wants.fun.filter(k=>['산책','공방','전시','운동','영화','게임','공연','쇼핑','독서'].includes(k)).sort((a,b)=>s.indexOf(a)-s.indexOf(b))
 const closed={food:'음식',cafe:'카페',film:'영화'}
 if(chain&&x.who===1&&x.money>=0&&x.size>1&&!x.total&&!/1인|인당|한명당|각자|한사람당|원씩|한사람에/.test(s)){x.total=true;x.money=Math.floor(x.limit/x.size)}
 let steps=[]
 if(chain){
  const which={food:/밥|식사|맛집|레스토랑|점심|저녁|먹|브런치|파스타|한식|고기|초밥|음식/,cafe:/카페|커피|디저트|케이크|찻집/,fun:/산책|전시|공방|활동|쇼핑|바다|사진|운동|게임|야경|미술관|공원|방탈출|볼링|놀거리/,film:/영화|넷플/}
  steps=relevant.sort((a,b)=>(s.search(which[a])<0?100:s.search(which[a]))-(s.search(which[b])<0?100:s.search(which[b])))
  if(separate.length>=2&&/하고|보고|갔다|먹고|다음|후|[+→]/.test(s)){
   const parts=steps.filter(t=>t!=='fun').map(t=>[t,s.search(which[t]),null])
   for(const kind of separate.slice(0,2))parts.push(['fun',s.indexOf(kind),kind])
   parts.sort((a,b)=>a[1]-b[1])
   steps=parts.map(p=>p[0]);x.activities=parts.filter(p=>p[2]).map(p=>p[2])
  }
  if(steps.length<2){
   const preferred=travel||x.area?'trip':'fun'
   steps=steps.length===0?[preferred,'food',x.home===1?'film':'cafe']:steps[0]==='food'?['food',x.home===1?'film':'cafe']:steps[0]==='cafe'?['food','cafe']:['food',steps[0]]
   if((!x.time||x.time>=150)&&steps.length===2&&!steps.includes(preferred)&&!steps.includes('fun')&&!steps.includes('film'))steps.unshift(preferred)
  }
  steps=steps.filter(t=>!x.ban.includes(closed[t]))
  if(steps.length<2)steps.push(!steps.includes('fun')?'fun':'trip')
 }
 if(steps.length===3&&!relevant.length&&x.time&&x.time<=130)steps=steps.slice(1)
 if(chain&&steps.length>=2&&/새벽|심야|밤늦게/.test(s))x.late=true
 if(x.home===1)steps=steps.map(t=>t==='trip'?'fun':t)
 if(!chain&&single==='fun'&&x.area&&x.home===0)x.home=2
 if(!chain&&single==='food'&&/카페말고/.test(s))x.wants.cafe=[]
 if(!chain&&single==='cafe'&&/카페/.test(s)&&!cafes.length)x.wants.cafe.push('카페')
 if(!chain&&single==='food'&&s.includes('간식')&&!foods.length)foods.push('간식')
 if(!chain&&single==='food'&&s.includes('안주')&&!foods.length)foods.push('야식')
 if(!chain&&single==='food'&&!x.slot&&s.includes('아침'))x.slot='아침'
 x.steps=steps;x.topic=chain?'plan':single;x.group=topicId[single]||0
 if(chain)x.group=0
 if(/또는|아니면|혹은|이나|[가-힣]나[가-힣]/.test(s))x.either=foods.filter(t=>['한식','양식','일식','중식','파스타','국수','피자','치킨','마라','떡볶이','초밥','샐러드','햄버거'].includes(t))
 x.like=[...new Set((chain?steps:[single]).flatMap(t=>x.wants[t]||[]))]
 x.matchName=named&&s.includes(named.n.replace(/\s/g,''))&&!x.avoid.includes(named.id)&&named.n.length>=2?named.id:''
 if(x.activities)x.matchName=''
 if(x.matchName&&!chain&&topicId[single]&&topicId[single]!==named.g)x.matchName=''
 if(x.matchName&&x.ban.some(t=>has(named,t)))x.matchName=''
 if(!chain&&x.topic==='food'&&!foods.length&&!x.matchName&&!badFood.length){
  const hint=raw.match(/([가-힣a-z]{2,14})(?:을|를)?\s*(?:맛집|전문점|먹고\s*싶|먹을\s*곳)/)?.[1]?.replace(/[을를]$/,'')
  if(hint&&!/추천|여친|남친|이랑|랑|엄마|아빠|가성비|저렴|비싸|분위기|저녁|아침|점심|근처|주변|여기|진짜|혼밥|데이트|에서|친구|오늘|가족|괜찮|좋은|맛있|조용|주말|한끼|뭔가|뭐가|음식|메뉴|있는|싶은|배달|뜨끈|따뜻|맛난|든든|가까운|회사|적당|동네|유명|숨은|괜춘|먹는|가고|비오는|이하|이내/.test(hint)&&!x.area.includes(hint)&&!hint.includes(x.area||'--'))x.lookup=hint
 }
 if(/가격비교|호텔|숙소추천|펜션|항공권|주식|노트북추천|스마트폰추천|휴대폰추천|자동차추천|신발추천/.test(s)&&!gift){x.topic='unknown';x.steps=[]}
 if(/알레르기|알러지/.test(s))x.safety=true
 return x
}
export const topicId={book:8,fun:0,food:4,film:3,cafe:5,gift:6,trip:0}
export const titles={book:'책',fun:'취미·놀거리',food:'음식',cafe:'카페·디저트',film:'영화',gift:'선물',trip:'여행·나들이',plan:'맞춤 코스',unknown:'조건 확인'}
const has=(p,t)=>p.labels.includes(t)||(t.length>=2&&p.n.replace(/\s/g,'').includes(t))
function matches(p,c){
 const k=c.topic
 if(c.topic==='cafe'&&c.steps.length&&!c.wants.cafe.length&&!has(p,'카페'))return false
 if(c.refine?.some(t=>!has(p,t)))return false
 if(!({book:[8],fun:[1,2,7],trip:[2,7],food:[4],cafe:[5],film:[3],gift:[6]}[k]||[]).includes(p.g))return false
 if(c.area&&p.area&&!p.area.split(' ').includes(c.area)&&!p.area.split(' ').includes(c.area.replace(/역$/,'')))return false
 if(c.out&&[1,2,7].includes(p.g)&&!p.outside)return false
 if(c.ban.some(t=>has(p,t)||groups[p.g].startsWith(t)))return false
 if(c.matchName&&byId[c.matchName].g===p.g&&c.matchName!==p.id)return false
 if(c.matchName&&byId[c.matchName].g===1&&k==='fun'&&p.g!==1)return false
 if(c.matchName&&byId[c.matchName].g===2&&[1,7].includes(p.g))return false
 if(k==='food'&&p.home&&c.home!==1&&!c.wants.food.includes('요리'))return false
 if(k==='food'&&c.home===1&&!c.wants.food.includes('배달')&&c.wants.food.includes('요리')&&!p.home)return false
 if(k==='food'&&c.slot==='아침'&&!c.wants.food.length&&!has(p,'아침'))return false
 if(c.quiet&&k==='cafe'&&c.wants.cafe.every(t=>['카페','공부'].includes(t))&&!has(p,'조용'))return false
 if(c.quiet&&['fun','trip'].includes(k)&&p.e===2)return false
 if(p.g===7&&p.n==='강변 산책로'&&!/한강|강변|여의도|망원|뚝섬|반포/.test(c.area))return false
 if(p.g===7&&has(p,'바다')&&!c.wants.fun.includes('바다'))return false
 if(k==='gift'&&c.recipient==='아이'&&!has(p,'아이'))return false
 if(p.g===6&&has(p,'아이')&&!['아이','어린이'].includes(c.recipient))return false
 const must=(c.wants[k]||[]).filter(t=>!['가벼운','간단','시원한','휴식','취미'].includes(t)||c.wants[k].length===1)
 if(c.either?.length&&!c.either.some(t=>has(p,t))&&c.either.some(t=>must.includes(t)))return false
 return must.every(t=>c.either?.includes(t)||has(p,t))
}
function relevance(p,c){
 let plus=0
 if(p.area)plus+=c.area?15:c.topic==='trip'?6:-6
 if(p.g===7)plus-=12
 if(c.area&&has(p,c.area))plus+=23
 if(c.area&&nearby.some(([a,n])=>a.split(' ').includes(c.area)&&n.split('|').includes(p.n)))plus+=9
 if(c.area==='해운대'&&p.n==='돼지국밥')plus+=16
 if(c.area==='부산'&&p.labels.includes('바다'))plus+=10
 if(c.topic==='food'&&c.who===1&&has(p,'파스타'))plus+=5
 if(c.topic==='food'&&c.who===1&&has(p,'부모님'))plus-=5
 if(c.topic==='cafe'&&c.quiet&&has(p,'조용'))plus+=12
 if(c.who===1&&has(p,'기념일'))plus+=6
 if(c.like)plus+=c.like.filter(t=>has(p,t)).length*3
 if(c.slot&&has(p,c.slot))plus+=11
 if(c.recipient&&has(p,c.recipient))plus+=14
 if(c.quiet&&has(p,'조용'))plus+=10
 if(c.special&&has(p,'기념일'))plus+=10
 if(c.cheap)plus+=Math.max(-15,13-p.b/850)
 if(c.matchName===p.id)plus+=18
 if(c.topic==='food'&&c.who===3&&has(p,'부모님'))plus+=9
 if(c.topic==='food'&&c.rain&&has(p,'국물'))plus+=5
 if(c.topic==='food'&&c.home===1&&p.home)plus+=7
 if(c.topic==='food'&&!c.slot&&has(p,'야식'))plus-=5
 if(c.topic==='cafe'&&c.who===1&&has(p,'기념일'))plus+=6
 if(c.topic==='fun'&&!c.wants.fun.length&&c.who===1&&has(p,'기념일'))plus+=8
 return plus
}
export function solve(c,events,feed,locked=[],omit=[],seen=[]){
 if(c.lookup||c.safety||c.late)return {list:[],pools:[],plan:null}
 if(!c.steps?.length){
  const list=rank(c,events,feed)
  return {list,pools:[list],plan:null}
 }
 const gap=c.home===1?0:15
 let activityIndex=0
 const pools=c.steps.map(topic=>{
  const ctx={...c,topic,group:topicId[topic]}
  if(c.activities&&topic==='fun')ctx.wants={...c.wants,fun:[c.activities[activityIndex++]]}
  if((c.area||c.steps.includes('food'))&&c.home!==1&&topic==='fun')ctx.home=2
  return rank(ctx,events,feed)
 })
 const viable=pools.map((pool,i)=>pool.filter(x=>!omit.includes(x.p.id)&&(!locked[i]||x.p.id===locked[i])))
 let beam=[{items:[],b:0,t:0,v:0}]
 for(const [i,pool] of viable.entries()){
  const next=[]
  for(const a of beam)for(const r of pool){
   const b=a.b+r.p.b,t=a.t+r.p.t+(i?gap:0)
   if((c.money>=0&&b>c.money)||(c.time&&t>c.time)||a.items.some(x=>x.p.id===r.p.id))continue
   if(r.p.area&&a.items.some(x=>x.p.area&&!x.p.area.split(' ').slice(1).some(t=>r.p.area.split(' ').slice(1).includes(t))))continue
   next.push({items:[...a.items,r],b,t,v:a.v+r.raw})
  }
  next.sort((a,b)=>b.v-a.v)
  // Keep both high-score and low-resource prefixes, including the Pareto frontier.
  const best=new Map()
  beam=next.filter((a,i)=>{
   const key=a.b+'/'+a.t
   if(best.has(key))return i<100
   best.set(key,true);return true
  })
 }
 const fresh=seen.length?beam.filter(b=>!seen.includes(b.items.map(x=>x.p.id).join('/'))):beam
 const used=new Set(seen.slice(-4).flatMap(s=>s.split('/')))
 const merit=b=>b.v-10*b.items.filter(x=>used.has(x.p.id)).length
 const top=fresh.reduce((a,b)=>!a||merit(b)>merit(a)?b:a,null)
 return {list:pools.flat(),pools,remaining:fresh.length-1,exhausted:!fresh.length&&!!beam.length,plan:top?.items||[],mins:top?.t||0,cost:top?.b||0,gap}
}
