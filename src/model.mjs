// 후보 이름의 기준은 GenRank 한국어 질문 페이지. 소요 시간, 분위기, 비용은 편집용 추정값.
export const questions=[
 ['social-best-general','친구들이랑 하기 좋은 놀거리'],
 ['travel-attractions-best-general-2','비 오는 날 실내 명소'],
 ['film-hollywood-best-general-3','할리우드 로맨틱 코미디'],
 ['film-korean-best-general-3','한국 로맨스 영화'],
 ['film-korean-best-general-2','한국 범죄 스릴러']
]
export const groups=['전체','놀거리','서울 나들이','영화']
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
export const byId=Object.fromEntries(catalog.map(p=>[p.id,p]))
export const simplify=x=>x.toLowerCase().replace(/\s+|\(.*?\)|[·!:.,]/g,'')
export function digest(rows){
 const sources={},weeks={},models=new Set()
 for(const row of rows||[]){
  const q=questions.findIndex(([s])=>s===row.question?.slug)
  if(q<0||!/^\d{4}-\d\d-\d\d$/.test(row.week_start))continue
  for(const reply of row.responses||[]){
   const ai=row.models?.find(x=>x.model_id===reply.model_id)?.name
   if(!ai||reply.status!=='ok')continue
   models.add(ai);weeks[q]=row.week_start
   for(const [index,entity] of (reply.entities||[]).entries()){
    if(!entity.name||entity.role&&entity.role!=='answer')continue
    const p=catalog.find(a=>a.q===q&&a.names.some(n=>simplify(n)===simplify(entity.name)))
    if(!p)continue
    const list=sources[p.id]??=[]
    if(!list.some(x=>x.ai===ai))list.push({ai,pos:index+1})
   }
  }
 }
 return {sources,weeks,models:[...models]}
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
 return (!c.time||p.t<=c.time)&&(c.money<0||p.b<=c.money)&&(!c.group||p.g===c.group)&&p.w.includes(c.who)&&(!c.rain||!p.outside)&&(!c.home||(c.home===1)===p.home)&&!c.avoid.some(k=>[p.tag,p.id,groups[p.g]].includes(k))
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
  let base=65-9*Math.abs(c.mood-p.e)+(align?14:0)+(p.id===c.goal?15:0)+(c.who===1&&[2,3].includes(p.q)?3:0)+(c.who===2&&p.g===1?4:0)+(c.rain&&!p.outside&&p.g===2?3:0)
  let prior=Math.min(10,refs.reduce((s,x)=>s+1.2+1.2/Math.sqrt(x.pos),0))
  const ai=refs.reduce((s,{ai:name,pos})=>{
   const a=aiStats.get(name+'/'+p.g),profileAI=profile.get(name)
   const weight=Math.min(1.5,(.35+1/Math.sqrt(pos))/(.35+profileAI.mass/profileAI.count))
   return a?s+weight*12*a.sum/(4+a.w):s
  },0)/Math.max(1,refs.length)
  let interest=0,attention=0
  for(const q of requests){
   const w=similar(q.c,c)**2 * Math.pow(.5,Math.max(0,now-q.at)/2592000000)
   const match=q.c.goal===p.id?1:q.c.like.includes(p.tag)?.85:q.c.group===p.g?.6:0
   const avoid=q.c.avoid.some(k=>[p.tag,p.id,groups[p.g]].includes(k))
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
 }).sort((a,b)=>b.raw-a.raw||a.p.id.localeCompare(b.p.id))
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
 const stars=s.match(/(?:별점\s*)?([1-5])\s*점/)?.[1]
 const low=/아쉬|싫었|별로|실망|후회|힘들었|재미없|길었|비쌌|지루|안 좋/.test(s)
 const high=/좋았|만족했|재밌었|재미있었|즐거웠|최고였|행복했/.test(s)
 if(!stars&&!low&&!high)return null
 const why=/길었/.test(s)?reasons[0]:/비쌌/.test(s)?reasons[1]:/힘들었/.test(s)?reasons[2]:/지루/.test(s)?reasons[3]:''
 return {id:p.id,stars:stars?+stars:low?2:4,why,c:{...c,goal:'',like:[],avoid:[]},at:Date.now()}
}
