const $=x=>document.getElementById(x),dlg=$('modal')
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const icons={plus:'M12 5v14M5 12h14',book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',x:'M5 5l14 14M19 5L5 19',down:'M6 9l6 6 6-6',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2',coin:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M6 11h12M7 8l2 8 3-7 3 7 2-8',people:'M14 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M2 20v-1a8 6 0 0 1 16 0v1M17 5q5 3 0 6M19 14q4 1 3 6',mood:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M8 9h.1M16 9h.1M8 14q4 5 8 0',sliders:'M3 7h5M12 7h9M3 17h11M18 17h3M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',heart:'M12 21 3 12C-2 4 8 1 12 7 16 1 26 4 21 12Z',note:'M5 19l1-5 12-12 4 4-12 12-5 1M15 5l4 4M4 22h16',check:'M4 12l5 5L20 6',info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 11v5M12 8h.01',home:'M3 10 12 3l9 7v10h-7v-7h-4v7H3Z',refresh:'M20 10a8.5 8.5 0 1 0-2 8M20 4v6h-6',pin:'M12 22s8-8 8-13a8 8 0 1 0-16 0c0 5 8 13 8 13M15 9a3 3 0 1 0-6 0 3 3 0 1 0 6 0',share:'M8 11l8-5M8 13l8 5M8 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0',chart:'M4 20V9h3v11zm7 0V4h3v16zm7 0V12h3v8z'}
const ic=k=>'<svg class="ic" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
const btn=(act,label,cl='',more='')=>'<button type="button" data-act="'+act+'" class="'+cl+'" '+more+'>'+label+'</button>'
const link=(url,title)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a>'
const time=n=>!n?'시간 무관':(n>=60?Math.floor(n/60)+'시간 ':'')+(n%60?n%60+'분':'')
const money=n=>n<0?'예산 무관':!n?'추가비 없음':(n%10000===0?n/10000+'만원':n.toLocaleString('ko-KR')+'원')
const src=q=>link('https://www.genrank.com/ko-kr/q/'+questions[q][0],questions[q][1])
const stamp=r=>new Date(r.at).toLocaleDateString('ko-KR',{month:'short',day:'numeric'})
const moodShort=['피곤해요','보통이에요','활기차요']
const fixed={...defaults}
let c={...fixed},input='',page=0,demo=false,live={state:'loading',sources:{},weeks:{},models:[]},all=[],showAll=false,toastId,safe=true,events=[],my=[],saved=null,pairNo=0,form={},lastChange=null,editing=null,delIndex,delay,trialEvents=[]
const storeKey='huhoe-01'
try{my=JSON.parse(localStorage.getItem(storeKey)||'[]');if(!Array.isArray(my))my=[]}catch{safe=false}
events=my
function save(){if(demo)return;my=events;try{localStorage.setItem(storeKey,JSON.stringify(my));safe=true}catch{safe=false;toast('저장이 차단됐어요. 이 탭에서만 유지됩니다.')}}
function toast(s){clearTimeout(toastId);$('toast').textContent=s;$('toast').hidden=false;toastId=setTimeout(()=>$('toast').hidden=true,2700)}
function pop(title,html,cls=''){
 const opened=dlg.open
 dlg.className=cls;dlg.innerHTML='<div class="modhead"><h2 id="mt">'+title+'</h2>'+btn('close',ic('x'),'bare','aria-label="닫기"')+'</div>'+html
 dlg.setAttribute('aria-labelledby','mt')
 if(!opened)dlg.showModal()
 dlg.scrollTop=0
}
function close(){dlg.close()}
const sourceState=()=>({loading:'GenRank 데이터 불러오는 중',local:'로컬 미리보기 · 기본 후보',live:'GenRank.com API 연결됨',partial:'일부 질문만 연결됨',stale:'연결 지연 · 이전 자료 사용',offline:'연결 지연 · 기본 후보로 추천'})[live.state]
const ideas=[
 ['음식','퇴근길, 뜨끈한 한 그릇','강남역 근처 혼밥, 만원 이하 매운 음식 말고 따뜻한 국물'],
 ['데이트 코스','성수에서 보내는 오후','오후 2시부터 성수에서 서울숲 산책하고 파스타에 카페까지 둘이 총 5만원 데이트 코스'],
 ['국내 여행','부산 바다로 당일치기','친구와 부산 해운대 바다 산책 후 점심 먹고 오션뷰 카페 가는 당일치기 코스'],
 ['선물','부담 없는 생일 선물','직장 동료 생일 선물, 1인 2만원 이하'],
 ['카페·디저트','조용히 집중할 곳','홍대에서 혼자 노트북 작업하기 좋은 조용한 카페'],
 ['취미·체험','손으로 만드는 취미','비 오는 주말에 친구랑 실내 공방 1인 4만원'],
 ['영화','잠들기 전 영화 한 편','혼자 집에서 2시간 안에 볼 수 있는 스릴러 영화'],
 ['운동','오늘은 가볍게 몸 풀기','혼자 30분 안에 할 수 있는 무료 운동']
]
const promptExamples=['오늘 저녁 혼자 만원 이하 한식','비 오는 날 성수 실내 데이트 코스 둘이 총 5만원','부산 당일치기 여행 코스','집에서 혼자 할 수 있는 취미','직장 동료 선물 3만원 이하','재밌는 영화']
let searched=false,solution=null,locks=[],omit=[],bookmarks=[],demoMarks=[],pending=false
try{bookmarks=JSON.parse(localStorage.getItem('huhoe-schedules')||'[]');if(!Array.isArray(bookmarks))bookmarks=[]}catch{}
const marks=()=>demo?demoMarks:bookmarks
const count=()=>events.filter(r=>r.stars).length
function nav(){
 $('nav').innerHTML='<div class="wrap top">'+btn('reset',mark+'후회학습','brand')+'<nav>'+btn('main','오늘의 추천',page?'':'on')+btn('shelf','보관함',page===2?'on':'')+btn('note','학습 노트',page===1?'on':'')+'</nav>'+btn('record',ic('plus')+'<span>경험 기록</span>','add','aria-label="경험 기록"')+'</div>'+
 (!safe?'<div class="banner">브라우저 저장이 꺼져 있어요. 현재 탭에서만 학습합니다.</div>':'')+(demo?'<div class="banner">예시 기록 체험 중 · 내 기록은 그대로예요. '+btn('trial','체험 종료')+'</div>':'')
 $('foot').innerHTML='<div class="wrap"><div>'+btn('source',ic('info')+sourceState(),'source')+'<span> · '+esc(Object.values(live.weeks).sort().at(-1)||'기본 후보')+'</span></div>'+btn('how','학습 원리 및 개인정보','bare')+'</div>'
}
function option(key,label,values,value,icon){
 const arr=Array.isArray(values)?values.map((n,i)=>[i,n]):Object.entries(values)
 return '<label class="field">'+(icon?ic(icon):'')+'<span>'+esc(arr.find(([n])=>+n===value)?.[1]||'선택')+'</span>'+ic('down')+'<select aria-label="'+label+'" data-field="'+key+'">'+arr.map(([n,title])=>'<option value="'+n+'" '+(+n===value?'selected':'')+'>'+esc(title)+'</option>').join('')+'</select></label>'
}
function fields(o){
 const times=Object.fromEntries([...new Set([0,15,30,45,60,90,120,150,180,240,o.time])].map(t=>[t,time(t)]))
 const costs=Object.fromEntries([-1,0,5000,10000,20000,30000,50000,70000,o.money].map(t=>[t,money(t)]))
 return option('who','동행',people,o.who,'people')+option('mood','에너지',moodShort,o.mood,'mood')+option('time','여유 시간',times,o.time,'clock')+option('money','1인 예산',costs,o.money,'coin')
}
function landing(){
 $('main').innerHTML='<section class="scene '+(searched?'short':'')+'"><div class="wrap lead">'+(!searched?'<h1>오늘, 뭐가 좋을까요?</h1><p>지금 상황을 알려주세요. 내 취향과 경험을 반영해 추천할게요.</p>':'')+
 '<form id="query">'+ic('search')+'<textarea id="sentence" rows="1" aria-label="원하는 추천 입력" maxlength="320" placeholder="예) 성수에서 둘이 5만원으로 파스타 먹고 카페 갈래">'+esc(input)+'</textarea><button class="primary" type="submit">추천받기</button></form><div id="hints"></div>'+
 (!searched?'<div class="quick">'+['저녁 메뉴','실내 데이트','당일치기 여행','집에서 할 취미','선물 추천','재밌는 영화'].map((t,i)=>btn('ex:'+i,t)).join('')+'</div>':'')+'</div></section><div class="wrap results" id="results"></div>'
 const box=$('sentence')
 function resize(){box.style.height='auto';box.style.height=Math.min(box.scrollHeight,124)+'px'}
 $('query').onsubmit=e=>{e.preventDefault();runQuery(box.value)}
 box.oninput=()=>{input=box.value;resize();pending=true
  $('hints').textContent=input.trim()&&searched?'수정한 내용은 추천받기를 누르면 반영돼요.':''
 }
 box.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey){e.preventDefault();$('query').requestSubmit()}}
 resize();refresh()
}
function runQuery(value,existing=null,ids=[]){
 if(!value.trim()&&!existing){toast('원하는 메뉴나 활동, 장소를 적어주세요.');$('sentence').focus();return}
 close();page=0;input=value;c=existing?structuredClone(existing):interpret(input);pending=false
 searched=true;lastChange=null;showAll=false;locks=ids.slice();omit=[]
 if(startOutside(value)){solution=null;all=[];render();window.scrollTo(0,0);return}
 solution=solve(c,events,live,locks)
 if(!memoryHint(input,c)&&solution.list.length&&(!solution.plan||solution.plan.length)){
  const ctx=structuredClone(c);delete ctx.lookup
  const recent=events.at(-1)
  if(!recent?.query||JSON.stringify(recent.c)!==JSON.stringify(ctx)){
   events.push({query:true,id:c.goal||null,stars:0,c:ctx,ai:[],at:Date.now()})
   save()
  }
 }
 render();window.scrollTo(0,0)
}

function why(r){
 const {p,closest:h,parts}=r
 if(h&&Math.abs(parts.경험)>=2&&(h.stars-3)*parts.경험>0)return moods[h.c.mood]+'에 '+byId[h.id].n+'에 '+h.stars+'점을 줬어요. '+(parts.경험>0?'비슷한 경험에 가점을 줬어요.':'아쉬웠던 경험을 반영해 감점했어요.')
 if(Math.abs(parts.관심)>1.5)return parts.관심>0?'최근 관심을 보인 유형이에요.':'비교에서 다른 쪽을 더 자주 골랐어요.'
 return ''
}
function meta(p){return '<div class="meta"><span>'+ic('clock')+time(p.t)+'</span><span>'+ic('coin')+(p.g===3?'구독 시':p.g===8?'대출 기준':money(p.b))+'</span><span>'+esc(p.tag)+'</span></div>'}
function liked(id){return events.some(e=>!e.query&&!e.stars&&!e.other&&e.id===id)}
function cover(p){return [0,p.labels.includes('운동')?7:5,2,6,0,4,3,1][p.g]}
function art(p){return '<img class="thumb" alt="" src="/media/'+cover(p)+'.webp">'}
function tags(x){
 const values=[x.area,x.topic==='gift'?x.recipient:people[x.who]+(x.size>1?' '+x.size+'인':''),x.mood!==1?moods[x.mood]:'',x.slot,x.time?time(x.time)+' 이내':'',x.money>=0?(x.total?'총 ':'1인 ')+money(x.total?x.limit:x.money):'',x.home?x.home===1?'집에서':'외출':'',x.rain?'실내만':x.out?'야외':'',x.quiet?'조용한 곳':'',x.cheap?'가성비':'',...(x.like||[]),...(x.refine||[]),...(x.ban||[]).map(n=>n+' 제외'),...(x.avoid||[]).map(i=>byId[i]?.n?byId[i].n+' 제외':'')]
 return [...new Set(values.filter(Boolean))].map(t=>'<span>'+esc(t)+'</span>').join('')
}
function homeGrid(){
 return '<div class="heading"><h2>상황별 추천</h2>'+btn('blind',ic('heart')+'취향 고르기','bare blue')+'</div><div class="ideas">'+ideas.map(([label,title,prompt],i)=>btn('idea:'+i,'<div class="photobox"><img alt="" src="/media/'+i+'.webp"></div><small>'+label+'</small><strong>'+title+'</strong>','idea','title="'+esc(prompt)+'"')).join('')+'</div><div class="promptbox"><div><h3>뭘 좋아했는지 기억해요</h3><p>관심과 실제 만족도를 구분해서 다음 추천에 반영해요.</p></div><div>'+btn('note','학습 노트','soft')+btn('trial',demo?'체험 종료':'예시 기록 체험','outline')+'</div></div>'
}
function findLink(p,x,area=''){
 const web=p.g===3||p.g===6||p.g===8||p.home
 const base=web?'https://search.naver.com/search.naver?query=':'https://map.naver.com/p/search/'
 const name=p.g===4?p.n.replace('맑은 ','').replace('모둠 ','')+' 맛집':p.g===5?({'케이크와 커피':'디저트 카페','작업하기 좋은 카페':'노트북 카페','디카페인 라떼 바':'디카페인 카페'}[p.n]||p.n):p.n
 const phrase=(p.area?p.area.split(' ')[0]:web?'':area||x.area||'')+' '+name+(p.g===3?' 영화':p.g===6?' 선물':p.g===8?' 도서':p.home?' 방법':'')
 return link(base+encodeURIComponent(phrase.trim()),web?p.g===3?'영화 정보':p.g===6?'상품 찾기':p.g===8?'도서 정보':'방법 보기':'지도에서 찾기')
}
const clockAt=t=>[Math.floor(t/60)%24,t%60].map(x=>('0'+x).slice(-2)).join(':')
function placeExample(p){
 if(c.home===1||c.ban?.length&&p.g!==4||c.ban?.some(t=>['해산물','고기','돼지','소고기','닭','생선'].includes(t)))return ''
 const spot=nearby.find(([areas,items])=>areas.split(' ').includes(c.area)&&items.split('|').includes(p.n))
 if(!spot)return ''
 const [, ,name,address,source]=spot
 return '<div class="sample"><span>같은 종류의 매장 예시</span><b>'+link('https://map.naver.com/p/search/'+encodeURIComponent(name+' '+address),name)+'</b> · '+esc(address)+(source?' · '+link(source,'정보 출처'):'')+'<small>매장의 메뉴 구성과 실제 가격은 위 예상과 다를 수 있어요.</small></div>'
}
function item(r,i,when='',area=''){
 const p=r.p,l=liked(p.id)
 const context=why(r)
 const linked=r.refs.length?'<span class="aiRef">GenRank · AI '+r.refs.length+'곳 언급</span>':''
 const label=when||((p.area?p.area.split(' ').slice(0,2).join(' ')+' · ':c.area&&[1,4,5,7].includes(p.g)?esc(c.area)+' · ':'')+groups[p.g])
 return '<article class="pick"><div class="pickline"><div><small>'+label+'</small><h3>'+btn('detail:'+p.id,esc(p.n),'name')+'</h3></div>'+btn('like:'+p.id,ic('heart'),'love'+(l?' liked':''),'aria-label="'+esc(p.n)+' 저장" aria-pressed="'+l+'"')+'</div>'+
 meta(p)+'<p>'+esc(p.d)+'</p>'+(context?'<p class="why">'+esc(context)+'</p>':'')+linked+placeExample(p)+
 '<div class="tools">'+findLink(p,c,area)+btn('detail:'+p.id,r.score+'점 · 추천 근거','plain')+btn('record:'+p.id,'경험 기록','plain')+(when?btn('swap:'+i,ic('refresh')+'교체','soft blue'):'')+'</div></article>'
}
function itinerary(){
 const {plan,mins,cost,gap}=solution
 const area=plan.find(x=>x.p.area)?.p.area.split(' ').slice(0,2).join(' ')||c.area||''
 const amount=c.size*cost
 let cursor=c.start??0
 return '<div class="total"><div><small>'+esc(area||'한 동네에서 즐기는 일정')+' · '+plan.length+'곳</small><h3>'+time(mins)+' · '+(c.size>1?c.size+'인 합계 ':'')+money(amount)+'</h3><p>1인 '+money(cost)+(gap?' · 구간마다 이동 '+gap+'분 포함':'')+'</p></div><div class="chips">'+btn('copy','일정 복사','outline')+btn('keep',ic('book')+'코스 저장','primary')+'</div></div><div class="timeline">'+plan.map((r,i)=>{
  const t=cursor;cursor+=r.p.t+gap
  return item(r,i,(c.start==null?(i?time(t)+'후':'시작'):clockAt(t)+' – '+clockAt(t+r.p.t))+' · '+titles[c.steps[i]],area)
 }).join('')+'</div>'
}
function noResults(){
 const missing=(solution.pools||[]).map((v,i)=>!v.length?titles[c.steps[i]||c.topic]:'').filter(Boolean)
 const msg=c.late?'실시간 영업시간을 확인할 수 없어 심야 코스를 확정할 수 없어요. 시간을 바꾸거나 원하는 메뉴를 직접 검색해 주세요.':c.safety?'메뉴별 알레르기 유발 성분과 교차 접촉 여부를 확인할 수 없어 추천을 보류했어요.':c.lookup?'등록된 메뉴에 ‘'+esc(c.lookup)+'’ 정보가 없어요. 해당 메뉴를 지도로 찾아보세요.':c.topic==='unknown'?'원하는 분야를 선택하거나, 원하는 음식이나 활동을 조금 더 구체적으로 적어주세요.':missing.length?missing.join(', ')+' 후보 중 모든 조건을 만족하는 선택이 없어요.':'각각 가능한 후보는 있지만 합산한 예산과 시간 안에 일정을 완성하기 어려워요.'
 return '<div class="empty"><h3>'+(c.topic==='unknown'?'어떤 추천을 원하세요?':'조건을 다시 확인해 주세요')+'</h3><p>'+msg+'</p><div class="chips">'+(c.lookup?link('https://map.naver.com/p/search/'+encodeURIComponent((c.area+' '+c.lookup+' 맛집').trim()),'지도에서 찾기'):c.topic==='unknown'?['음식','데이트 코스','선물','여행','운동','카페','영화','책 추천'].map((t,i)=>btn('clarify:'+i,t,'outline')).join(''):btn('filters','시간·예산 변경','soft blue'))+btn('revise','문장 수정','outline')+'</div></div>'
}
function references(){
 const sections=[]
 for(const [k,t,applies] of [[6,'카페',solution.list.some(x=>x.p.g===5)],[7,'치킨',solution.list.slice(0,6).some(x=>x.p.tag==='치킨')],[8,'한식',solution.list.slice(0,6).some(x=>x.p.tag==='한식')]]){
  if(!applies||!live.brands?.[k]?.length)continue
  const names=live.brands[k].slice().sort((a,b)=>b.mentions.length-a.mentions.length).slice(0,4)
  sections.push('<section><h3>'+t+' 브랜드도 비교해 보세요</h3><p>GenRank.com · '+esc(live.weeks[k])+'<br>전국 AI 응답에 나온 브랜드예요. 지점과 메뉴는 지도에서 확인하세요.</p>'+names.map(b=>'<div class="split">'+link('https://map.naver.com/p/search/'+encodeURIComponent((c.area+' '+b.name).trim()),b.name)+'<small>'+b.mentions.length+'곳 언급</small></div>').join('')+'</section>')
 }
 return sections.join('')
}
const narrow={food:['한식','일식','양식','중식','국물','면','밥','매운','배달','채식','고기','간단'],cafe:['커피','디저트','케이크','공부','조용','전망'],fun:['운동','공방','산책','전시','게임','취미','휴식','공부'],trip:['산책','바다','전시','자연','야경','역사'],film:['로맨스','스릴러','로맨틱 코미디'],book:['소설','에세이','추리','힐링'],gift:['실용','직장','생활','식품','기념일','친구']}
function refiners(){
 const keys=(narrow[c.topic]||[]).filter(t=>all.some(r=>has(r.p,t))&&!all.every(r=>has(r.p,t)))
 const options=keys.map(t=>btn('narrow:'+t,t,'refiner')).join('')
 return options||c.refine?'<div class="narrow"><b>더 좁히기</b>'+(c.refine?btn('unrefine','선택 해제','refiner blue'):'')+options+'</div>':''
}
function refresh(){
 if(!$('results'))return
 if(!searched){$('results').innerHTML=homeGrid();return}
 if(outside?.primary){$('results').innerHTML=outsideMarkup();return}
 const repeatPlan=c.steps?.length&&local6.sig&&!locks.some(Boolean)&&!omit.length
 solution=solve(c,events,live,locks,omit,repeatPlan?local6.prior:[]);all=solution.list
 if(repeatPlan&&solution.plan?.length)mark6(local6.sig,local6.prior.concat(solution.plan.map(x=>x.p.id).join('/')))
 const chosen=solution.plan||localList(all),plan=!!solution.plan
 const memory=memoryHint(input,c)
 const title=(c.area?esc(c.area)+' ':'')+(c.topic==='plan'&&c.who===1?'데이트 코스':titles[c.topic]||groups[c.group])
 const intro='<div class="heading"><h2>'+title+'</h2>'+btn('reset',ic('refresh')+'새 추천','bare')+'</div><div class="conditions">'+tags(c)+btn('filters',ic('sliders')+'조건 수정','outline')+'</div>'
 const body=solution.exhausted?'<div class="empty"><h3>이 조건의 코스를 모두 봤어요.</h3>'+btn('localAgain','처음부터 보기','outline')+'</div>':chosen.length?plan?itinerary()+(repeatPlan&&solution.remaining?btn('localNext','다른 코스 보기','primary full'):''):chosen.map((r,i)=>item(r,i)).join('')+localButtons():!plan&&all.length?'<div class="empty"><h3>이 조건의 새 결과를 다 봤어요.</h3>'+localButtons()+'</div>':noResults()
 const focus=plan?(c.who===1?1:2):({food:0,cafe:4,gift:3,trip:2,film:6,book:4,fun:c.like.includes('운동')?7:5}[c.topic]??1)
 const side='<aside><img alt="" src="/media/'+focus+'.webp"><section><h3>내 추천 기준</h3><p>'+esc((c.steps?.length?c.steps.map(s=>titles[s]).join(' · ')+' 순서로 구성했어요. ':c.topic==='unknown'?'분야를 확인하고 있어요. ':titles[c.topic]+' 안에서 비교해요. ')+(count()?'별점 '+count()+'건을 반영했어요.':'경험을 기록하면 다음 추천에 반영돼요.'))+'</p>'+btn('note','학습 노트','soft blue')+'</section>'+indexExtra()+references()+'</aside>'
 $('results').innerHTML=intro+(outside?.noExact?'<p class="status6">외부에서 정확히 맞는 분야를 찾지 못했어요. 다른 업종의 순위는 표시하지 않아요.</p>':'')+(memory?'<div class="change"><b>'+byId[memory.id].n+' · '+memory.stars+'점으로 기억할까요?</b>'+btn('memory','확인하기','soft')+'</div>':'')+(lastChange?changeLine():'')+refiners()+'<div class="answer"><section class="picks">'+body+extraQuestion()+'<p class="fine">비용과 시간은 계획용 추정치예요. 교통비와 배달비는 별도예요. 지도 링크는 검색 결과로 연결되며 실제 거리, 영업시간, 가격은 방문 전에 확인해 주세요.</p></section>'+side+'</div>'
}
function changeLine(){
 const h=lastChange
 return '<div class="change" role="status"><div><b>'+esc(h.title)+'</b><p>'+esc(h.msg)+'</p></div>'+btn('note','학습 노트','soft')+'</div>'
}
function recalc(mutate,id,title){
 const before=comparison();mutate();save()
 let after=comparison();const samePool=l=>l.filter(r=>r.p.g===byId[id]?.g);if(c.topic==='plan'){after=samePool(after);before.splice(0,before.length,...samePool(before))}const a=before.find(x=>x.p.id===id),b=after.find(x=>x.p.id===id)
 const msg=(a&&b?a.p.n+' '+a.score+'점 → '+b.score+'점 · '+(before.indexOf(a)+1)+'위 → '+(after.indexOf(b)+1)+'위. ':'현재 조건 밖의 경험도 다음 추천에 반영해요. ')+(before[0]&&after[0]&&before[0].p.id!==after[0].p.id?'새 1순위는 '+after[0].p.n+'!':'')
 lastChange={title,msg}
 nav();if(page===2)shelf();else if(page)note();else refresh()
}
function shelf(){
 const list=[...new Set(events.filter(e=>!e.query&&!e.stars&&!e.other).map(e=>e.id))]
 $('main').innerHTML='<section class="wrap notebook"><h1>보관함</h1>'+extLog(true)+'<section class="panel history"><h2>저장한 코스</h2>'+ (marks().map((m,i)=>'<section><div><strong>'+esc(m.ids.map(id=>byId[id].n).join(' · '))+'</strong><p>'+esc(m.c.area)+' '+m.c.size+'인 · '+stamp(m)+'</p></div><div>'+btn('restore:'+i,'열기','soft blue')+btn('drop:'+i,'삭제','bare')+'</div></section>').join('')||'<p>마음에 드는 일정을 코스째 저장할 수 있어요.</p>')+'</section><section class="panel history"><h2>관심 목록</h2>'+(list.map(id=>'<section><strong>'+byId[id].n+'</strong><div>'+btn('detail:'+id,'상세','soft')+btn('record:'+id,'평가','soft blue')+btn('like:'+id,'해제','bare')+'</div></section>').join('')||'<p>추천 옆의 하트를 누르면 이곳에 모여요.</p>')+'</section><p class="fine">이 브라우저에만 보관해요. 학습 기록과 저장한 코스는 별도로 관리돼요.</p></section>'
}
function persistPlans(){if(!demo)try{localStorage.setItem('huhoe-schedules',JSON.stringify(bookmarks))}catch{toast('이 탭에서만 유지돼요.')}}
function exchange(i){
 const pinned=solution.plan.map(r=>r.p.id)
 pinned[i]=null
 const next=solve(c,events,live,pinned,[...omit,solution.plan[i].p.id])
 if(!next.plan.length){toast('나머지 일정을 유지할 수 있는 대안이 없어요.');return}
 omit.push(solution.plan[i].p.id);locks=next.plan.map(x=>x.p.id);refresh();toast('다른 일정은 그대로 두고 한 곳만 바꿨어요.')
}
function comparison(){
 if(!searched&&byId[form.id]&&form.c)return rank({...defaults,who:form.c.who,group:byId[form.id].g,time:0,money:-1},events,live)
 return solve(c,events,live).list
}
function detail(id){
 const p=byId[id]
 const r=all.find(x=>x.p.id===id)||rank({...defaults,group:p.g,who:+p.w[0],money:-1,time:0},events,live).find(x=>x.p.id===id)
 if(!r)return
 pop(esc(p.n),meta(p)+'<p>'+esc(p.d)+'</p><div class="split"><strong>개인 추천 점수</strong><strong class="accent">'+r.score+'점</strong></div><p>'+esc(why(r))+'</p>'+
 '<div class="breaks">'+Object.entries(r.parts).map(([k,v])=>'<div>'+k+'<b>'+(v>0&&k!=='조건'?'+':'')+(+v.toFixed(1))+'</b></div>').join('')+'</div><p class="fine">비슷한 평가 '+r.hits+'건 · 80점을 넘는 합계는 차이를 완만하게 줄여요. 만족할 확률과 달라요.'+(!all.includes(r)?' 현재 조건과 맞지 않아 기본 조건에서 계산했어요.':'')+'</p>'+
 (p.q>=0?'<div class="sources"><b>GenRank.com · '+esc(live.weeks[p.q]||'관련 질문')+'</b><p>'+src(p.q)+'</p>'+(r.refs.length?'<p>'+r.refs.map(x=>esc(x.ai)+' · '+x.pos+'번째').join('<br>')+'</p>':'<p>이번 자료에서는 AI 가점 없이 계산했어요.</p>')+'</div>':'<p class="fine">직접 구성한 후보예요. 예상 비용과 시간, 입력 조건, 이 브라우저의 기록으로 점수를 계산해요.</p>')+
 '<div class="actions">'+btn('like:'+id,ic('heart')+(liked(id)?'저장 해제':'관심 저장'),'soft')+btn('record:'+id,'경험 기록','primary')+'</div><div class="out">'+findLink(p,c)+btn('share:'+id,'링크 복사','bare')+'</div>')
}
function record(id,idx=null){
 editing=idx
 const h=idx==null?null:events[idx]
 form=h?structuredClone(h):{c:structuredClone(c),id,stars:0,why:'',at:Date.now()}
 if(!id&&!h){
  pop('어떤 경험이었나요?','<input id="lookup" type="search" placeholder="메뉴, 장소, 선물, 영화 등 검색" aria-label="경험 검색"><div id="options"></div>')
  const show=s=>{const list=catalog.filter(p=>simplify(p.n+p.tag+groups[p.g]).includes(simplify(s)))
   $('options').innerHTML=groups.slice(1).map((g,i)=>{const z=list.filter(p=>p.g===i+1);return z.length?'<h3>'+g+'</h3><div class="chips">'+z.map(p=>btn('record:'+p.id,p.n,'outline')).join('')+'</div>':''}).join('')||'<p>일치하는 후보가 없어요. 활동 유형이나 짧은 제목으로 찾아보세요.</p>'}
  show('');$('lookup').oninput=e=>show(e.target.value);return
 }
 if(!byId[form.id].w.includes(form.c.who))form.c.who=+byId[form.id].w[0]
 rating()
}
function rating(){
 const p=byId[form.id]
 pop(editing==null?'경험 기록':'경험 수정','<div class="rhead"><div>'+art(p)+'</div><strong>'+p.n+'</strong></div><h3>그때의 상황</h3><div class="rfields">'+fields(form.c)+option('rain','날씨',['날씨 무관','실내만'],form.c.rain,'sliders')+option('home','장소',['장소 무관','집에서','외출'],form.c.home,'home')+'</div><h3>해보니 어땠어요?</h3><div class="stars">'+[1,2,3,4,5].map(n=>btn('star:'+n,'★',form.stars>=n?'filled':'','aria-label="'+n+'점" aria-pressed="'+(form.stars===n)+'"')).join('')+'</div><p class="center">'+['별점으로 만족도를 알려주세요','많이 후회해요','아쉬워요','그저 그래요','좋았어요','다시 하고 싶어요'][form.stars]+'</p>'+
 (form.stars&&form.stars<3?'<h3>무엇이 아쉬웠나요? <small>선택</small></h3><div class="chips">'+reasons.map((s,i)=>btn('why:'+i,s,'outline '+(form.why===s?'active':''))).join('')+'</div>':'')+
 '<p class="fine">경험은 이 브라우저에만 저장돼요. '+(demo?'체험을 끝내면 예시와 함께 사라져요.':'학습 노트에서 수정하거나 삭제할 수 있어요.')+'</p>'+btn('submit','저장하고 추천에 반영','primary full',form.stars?'':'disabled'))
}
function submit(){
 if(!form.stars)return
 const {id,stars}=form
 form.ai=form.ai??(live.sources[id]||[]).map(x=>x.ai)
 if(stars>2)form.why=''
 const prev=editing===null?null:events[editing]
 if(!prev&&memoryHint(input,c)?.id===id){input='';c={...form.c};if($('sentence'))$('sentence').value=''}
 close()
 recalc(()=>{if(prev)events[editing]=form;else events.push(form)},id,stars+'점 경험을 반영했어요')
 pop('다시 계산한 추천',changeLine()+'<div class="ranks">'+comparison().filter(x=>c.topic!=='plan'||x.p.g===byId[id].g).slice(0,3).map((r,i)=>'<p><strong>'+(i+1)+'위　'+r.p.n+'</strong><b>'+r.score+'점</b></p>').join('')+'</div><p class="fine">현재 설정한 조건에서 다시 계산했어요. 순위는 다른 후보와의 점수 차이에 따라 유지될 수 있어요.</p><div class="actions">'+btn('record','하나 더 기록','soft')+btn('main','추천 확인','primary')+'</div>')
}
const pairs=[[62,71],[74,89],[0,23],[36,52],[3,7],[25,30],[4,6],[39,44],[9,1],[10,2],[13,19],[56,40]]
function blind(){
 const [a,b]=pairs[pairNo%pairs.length].map(i=>catalog[i])
 pop('더 끌리는 쪽은?', (pairNo&&lastChange?.title==='블라인드 선택 반영'?'<p class="feedback">'+esc(lastChange.msg)+'</p>':'')+'<p>AI 이름을 가리고 고르는 취향 테스트예요. 매번 선택할 때마다 바로 반영돼요.</p><div class="pair">'+[a,b].map(p=>btn('vs:'+p.id+':'+(p===a?b:a).id,art(p)+'<strong>'+p.n+'</strong><span>'+p.tag+' · '+time(p.t)+'</span>')).join('')+'</div><p class="fine">'+(pairNo+1)+' / '+pairs.length+' · 언제든 끝낼 수 있어요. 실제 만족도는 별점으로 따로 배워요.</p><div class="actions">'+btn('skip','건너뛰기','soft')+btn('main','추천 확인','primary')+'</div>')
}
function trial(){
 close()
 if(demo){({outside,local6,past6}=saved6);demo=false;searched=saved.searched;locks=saved.locks;omit=saved.omit;c=saved.c;input=saved.input;events=my;lastChange=saved.last;showAll=false}
 else{
  saved6={outside,local6,past6};outside=null;local6={};past6={};trial6=[];demoInterest7=[];demo=true;demoMarks=[];saved={searched,locks,omit,c:structuredClone(c),input,last:lastChange}
  input='야근하고 피곤해. 혼자 집에서 영화 보고 싶어';searched=true;locks=[];omit=[];c=interpret(input);events=[];lastChange=null;showAll=false
  const list=[[52,1,0],[53,2,0],[54,5,2],[55,5,2],[34,5,0],[35,4,0],[36,5,0],[38,2,2],[57,2,0],[40,5,0],[56,4,2],[39,4,0]]
  list.forEach(([ix,stars,m],i)=>{
   const p=catalog[ix],ctx={...c,mood:m}
   const common={id:p.id,c:ctx,ai:(live.sources[p.id]||[]).map(x=>x.ai),at:Date.now()-(12-i)*86400000}
   if(p.q===4||i===4)events.push({...common,stars:0})
   events.push({...common,stars,why:stars<3?(m===0?reasons[2]:reasons[3]):''})
  })
 }
 page=0;render();window.scrollTo(0,0)
}
function note(){
 const past=events.filter(x=>x.stars),likes=events.filter(x=>!x.stars&&!x.query),ai={},tags={},cnt=past.length
 for(const r of events){
  if(r.query)continue
  const p=byId[r.id],s=tags[p.tag]??={n:0,sum:0,likes:0}
  if(r.stars){s.sum+=r.stars;s.n++}else s.likes++
  for(const name of r.ai){
   const a=ai[name]??={sum:0,n:0,likes:0,raw:0}
   if(r.stars){a.sum+=(r.stars-3)/2/r.ai.length;a.n+=1/r.ai.length;a.raw++}else a.likes++
  }
 }
 const stats=Object.entries(tags).sort((a,b)=>b[1].likes-a[1].likes||b[1].n-a[1].n)
 const groupsBy=[]
 for(const [tag] of stats)for(const m of [0,1,2]){
  const hits=past.filter(x=>x.c.mood===m&&byId[x.id].tag===tag)
  if(hits.length>1)groupsBy.push([tag,m,hits,hits.reduce((s,x)=>s+x.stars,0)/hits.length])
 }
 const patterns=groupsBy.sort((a,b)=>Math.abs(b[3]-3)-Math.abs(a[3]-3))
 let insight='비슷한 상황의 경험을 두 번 이상 기록하면 패턴을 찾아드려요.'
 if(patterns.length){const [t,m,h,v]=patterns[0],contrast=patterns.find(a=>a[0]===t&&a[1]!==m)
  insight=moods[m]+'의 '+t+' 평균은 '+v.toFixed(1)+'점이에요 ('+h.length+'건). '+(contrast?moods[contrast[1]]+'에는 '+contrast[3].toFixed(1)+'점이었어요 ('+contrast[2].length+'건).':'다른 컨디션에서도 기록해 비교해 보세요.')}
 const aiRows=Object.entries(ai).sort((a,b)=>b[1].sum/(4+b[1].n)-a[1].sum/(4+a[1].n))
 $('main').innerHTML='<section class="wrap notebook"><div class="heading"><h1>학습 노트</h1>'+btn('record',ic('note')+'경험 기록','primary')+'</div>'+extLog(false)+'<section class="panel introNote"><small>'+(demo?'예시 데이터 · ':'')+'기본 추천 경험 '+cnt+'건　끌림 '+likes.length+'건</small><h2>'+insight+'</h2><p>후보 '+new Set(past.map(x=>x.id)).size+'개 · 동행 '+new Set(past.map(x=>x.c.who)).size+'종 · 컨디션 '+new Set(past.map(x=>x.c.mood)).size+'/3종 기록</p><div class="chips">'+btn('blind','취향 고르기','soft blue')+btn('trial',demo?'체험 종료':'예시 기록 체험','outline')+'</div></section>'+
 '<div class="two"><section class="panel"><h2>끌림과 실제 만족</h2><p>선택 횟수와 별점 평균을 비교해 보세요.</p>'+ (stats.length?'<table><thead><tr><th>유형</th><th>끌림</th><th>경험</th><th>별점</th></tr></thead><tbody>'+stats.map(([t,s])=>'<tr><td>'+t+'</td><td>'+s.likes+'회</td><td>'+s.n+'건</td><td>'+(s.n?(s.sum/s.n).toFixed(1):'—')+'</td></tr>').join('')+'</tbody></table>':'<p class="quiet">끌리는 후보에 하트를 눌러 시작해요.</p>')+'</section>'+
 '<section class="panel"><h2>나와 맞는 AI</h2><p>내가 평가한 활동을 언급했던 AI별 기록이에요.</p>'+(aiRows.length?'<table><thead><tr><th>AI</th><th>끌림</th><th>경험</th><th>보정점수</th></tr></thead><tbody>'+aiRows.map(([n,s])=>'<tr><td>'+esc(n)+'</td><td>'+s.likes+'</td><td>'+s.raw+'</td><td>'+(s.n?Math.round(50+50*s.sum/(4+s.n)):'—')+'</td></tr>').join('')+'</tbody></table>':'<p class="quiet">AI가 언급한 후보를 고르면 여기에 쌓여요.</p>')+'<p class="fine">한 경험을 언급한 AI 수로 나눈 뒤 중립 기록 4건을 더해 보정해요. 50점이 중립이며 표본이 적으면 차이가 작습니다. 전체 AI 성능 평가와는 다릅니다.</p></section></div>'+
 '<section class="panel history"><div class="split"><h2>내 기록</h2>'+(events.length||ratings6().length||(demo?demoInterest7:interest7).length?btn('clear','전체 삭제','bare'):'')+'</div>'+(events.length?events.map((r,i)=>'<section><div><strong>'+(r.query?'추천 요청 · '+esc(titles[r.c.topic]||groups[r.c.group]):byId[r.id].n)+'</strong> <b>'+(r.query?'':r.stars?'★ '+r.stars:'♡ 끌림')+'</b><p>'+stamp(r)+' · '+people[r.c.who]+' · '+moods[r.c.mood]+(r.why?' · '+r.why:'')+(r.other?' · '+byId[r.other].n+'와 비교':'')+'</p></div><div>'+(r.query?'':r.stars?btn('edit:'+i,'수정','bare'):btn('record:'+r.id,'평가','bare'))+btn('del:'+i,'삭제','bare')+'</div></section>').reverse().join(''):'<p>아직 남긴 기록이 없어요.</p>')+'</section><p class="fine">이 기기의 현재 브라우저에 저장돼요. 기록을 삭제하면 그 기록의 영향도 사라져요.</p></section>'
}
function render(){nav();if(page===2)shelf();else if(page)note();else landing()}
function filters(){
 const c=form.c
 const old=['ct','cm','zone','size','energy','company'].map(id=>$(id)?.value)
 const selectBox=(id,values,n)=>'<select id="'+id+'">'+values.map((v,i)=>'<option value="'+i+'" '+(i===n?'selected':'')+'>'+v+'</option>').join('')+'</select>'
 pop('상세 조건','<div class="rfields"><label>검색 지역<input maxlength="20" id="zone" value="'+esc(c.area)+'" placeholder="예) 성수"></label><label>인원<input type="number" id="size" min="1" max="99" required value="'+(c.size||1)+'"></label><label>동행'+selectBox('company',people,c.who)+'</label><label>컨디션'+selectBox('energy',moods,c.mood)+'</label></div><h3>장소</h3><div class="chips">'+['어디든','집에서','외출'].map((t,i)=>btn('home:'+i,t,'outline '+(i===c.home?'active':''))).join('')+'</div><h3>날씨</h3><div class="chips">'+['날씨 무관','실내만'].map((t,i)=>btn('rain:'+i,t,'outline '+(i===c.rain?'active':''))).join('')+'</div><h3>직접 입력</h3><div class="actions"><label>여유 시간(분)<input id="ct" type="number" min="0" max="1440" value="'+c.time+'"></label><label>1인 예산(원)<input id="cm" type="number" min="-1" value="'+c.money+'"></label></div><p class="fine">시간 0은 제한 없음, 예산 0은 추가비 없음, -1은 제한 없음입니다. 코스는 구간당 15분을 더해요.</p>'+btn('apply','조건 적용','primary full'))
 ;['ct','cm','zone','size','energy','company'].forEach((id,i)=>{if(old[i]!=null)$(id).value=old[i]})
}
function explain(){
 pop('어떻게 학습하나요?','<h3>외부 자료에서 찾는 추천</h3><p>영화, 책, 시리즈, 게임은 GenRank.com 주간 AI 답변에서 제목을 수집해요. 일부 영화는 위키백과 분류도 함께 조회해요. 검색 분야, 장르나 일치하는 공개 질문의 식별자만 서버에 보내요. 검색할 때마다 AI에게 직접 묻지는 않아요. 영화·책·시리즈·게임에서 찾은 최근 조건 30건을 브라우저에 보관해 약한 가점을 줘요. 관심과 별점에 따라 같은 분야의 키워드별 가중치가 바뀝니다. 같은 탭에서는 이미 보여 준 후보를 건너뛰어요.</p><h3>한 문장으로 상황을 정해요</h3><p>동행, 피로도, 실내, 시간, 1인 예산, 장르 등을 한국어 규칙으로 읽어요. 추천받기를 누르면 인식한 조건을 기록해 최근 60개 요청의 유형·장르에 약한 가점을 줍니다. 같은 요청을 연달아 눌러도 한 번만 기록해요. 문장을 다시 쓰면 기본값으로부터 새로 해석합니다. 인식된 조건을 확인하고 직접 고쳐 주세요.</p><h3>끌림과 경험을 분리해요</h3><p>하트와 블라인드 선택은 취향을, 별점은 실제 경험을 학습해요. 같은 후보와 비슷한 유형, 비슷한 컨디션에서 남긴 기록을 더 반영해요. 오래된 경험의 영향은 180일마다 절반으로 줄어요. 별점마다 활동, 장르와 컨디션, 동행과 장르의 조합 등을 학습하는 릿지 회귀 모델을 다시 계산해요. 기록이 늘면 단순 유사 경험보다 이 모델의 비중이 커집니다.</p><h3>왜 점수가 바뀔까요?</h3><p>시간·비용·동행 조건으로 먼저 걸러요. 그다음 조건 점수에 실제 언급 순서와 수, 끌림, 만족도, 후회 이유, 개인별 AI 기록을 더하고 0~100점으로 표시해요. 별점은 3점이 중립이에요. 표본이 적으면 중립 쪽으로 보정합니다.</p><p>단일 추천은 점수순으로 보여줘요. 코스는 순서를 지키면서 합산 시간과 비용을 통과한 조합을 비교해요. 일부 브랜드 정보는 지도 검색에만 사용해요.</p><h3>저장 범위</h3><p>상황 문장 원본은 전송하거나 저장하지 않아요. 검색 지역과 추출된 조건은 기록해요. 지도나 검색 링크를 누르면 해당 검색어가 외부 서비스로 전달돼요. 기록한 조건과 후보, 평가, 당시 언급한 AI 이름은 이 브라우저에만 저장돼요. 사이트 데이터를 지우면 사라져요. 예시 체험은 별도 메모리에서만 동작해요.</p>'+btn('source','출처와 데이터 범위','soft blue full'))
}
function sources(){
 pop('데이터 출처','<h3>'+sourceState()+'</h3><p>영화·책·게임·시리즈는 분야별로 GenRank.com 주간 답변을 읽고, 후보마다 출처를 표시해요. 일부 영화에는 위키백과 분류도 사용합니다. 그 외 분야는 GenRank.com의 분야별 순위와 기본 자료를 활용해요.</p><h3>기본 추천 자료</h3><p>GenRank.com의 한국어 질문 9개를 하루 단위로 캐시해요. 응답에 등장한 이름을 후보와 대조해 언급한 AI 수와 순서를 반영합니다.</p>'+questions.map(([s,t],i)=>'<p>'+src(i)+'<br><small>'+(live.weeks[i]||'이번 자료 없음')+' · '+(i>=6?(live.brands?.[i]?.length||0)+'개 브랜드':catalog.filter(p=>p.q===i&&live.sources[p.id]).length+'개 후보 일치')+'</small></p>').join('')+'<p>총 '+catalog.length+'개 중 '+Object.keys(live.sources).length+'개 후보에서 AI 언급을 확인했어요. 미연결 후보는 기본 제안으로만 활용합니다. 브랜드 자료는 지도 검색 참고용이며 메뉴 점수에는 들어가지 않아요. 사진은 분위기를 보여주는 생성 이미지입니다. 직접 작성한 태그, 소요 시간과 예상 비용, 개인 추천 결과는 GenRank.com의 공식 순위가 아닙니다.</p>'+btn('retry','데이터 다시 확인','outline full'))
}
document.addEventListener('change',e=>{
 const key=e.target.dataset.field;if(!key)return
 if(dlg.open){form.c[key]=+e.target.value;rating()}
 else{c[key]=+e.target.value;showAll=false;lastChange=null;refresh()}
})
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b)return
 const [a,id,other]=b.dataset.act.split(':')
 if(a==='relatedNext'||a==='relatedAgain'){
  const j=outside
  if(!j?.question)return
  j.prior=a==='relatedNext'?past6[j.sig]||[]:[]
  rank6(j);refresh();return
 }
 if(a.startsWith('ext'))return extAction(a,id,other)
 if(a==='localNext'||a==='localAgain'){
  local6.prior=a==='localNext'?past6[local6.sig]||[]:[]
  showAll=false;refresh();$('results').scrollIntoView();return
 }
 if(a==='close')return close()
 if(['main','note','reset'].includes(a)){close();page=+(a==='note');if(a==='reset'){outside=null;local6={};pending=false;searched=false;locks=[];omit=[];all=[];c={...fixed};input='';lastChange=null;showAll=false}if(location.pathname!=='/classic')history.replaceState(null,'','/classic');render();window.scrollTo(0,0);return}

 if(a==='filters'){form={c:structuredClone(c),originalWho:c.who};filters()}
 if(['rain','home'].includes(a)){form.c[a]=+id;const t=$('ct').value,m=$('cm').value;filters();$('ct').value=t;$('cm').value=m}
 if(a==='apply'){if(!$('size').reportValidity()||!$('ct').reportValidity()||!$('cm').reportValidity())return;c=form.c;c.time=+$('ct').value;c.money=+$('cm').value;c.total=false;c.limit=c.money;c.area=$('zone').value.trim();c.size=+$('size').value;c.who=+$('company').value;if(c.size===1&&c.who&&c.who!==form.originalWho)c.size=2;if(c.who===0&&form.originalWho)c.size=1;c.mood=+$('energy').value;if(c.size===1)c.who=0;else if(c.who===0)c.who=2;locks=[];omit=[];localStart();close();lastChange=null;showAll=false;refresh()}
  if(a==='narrow'||a==='unrefine'){
  c.refine=a==='narrow'?[...(c.refine||[]),id]:null
  showAll=false;lastChange=null;localStart();refresh();return
 }
 if(a==='shelf'){close();page=2;render();window.scrollTo(0,0);return}
 if(a==='swap')return exchange(+id)
 if(a==='idea')return runQuery(ideas[id][2])
 if(a==='ex')return runQuery(promptExamples[id])
 if(a==='clarify')return runQuery(b.textContent)
 if(a==='revise'){$('sentence').focus();$('sentence').select();return}
 if(a==='keep'){
  const ids=solution.plan.map(r=>r.p.id)
  if(marks().some(x=>JSON.stringify(x.ids)===JSON.stringify(ids)&&JSON.stringify(x.c)===JSON.stringify(c)))return toast('이미 저장한 코스예요.')
  marks().unshift({ids,c:structuredClone(c),at:Date.now()});toast('보관함에서 코스를 다시 열 수 있어요.');persistPlans();return
 }
 if(a==='restore'){const m=marks()[id];return runQuery([m.c.area,m.c.size+'인',m.c.steps.map(t=>titles[t]).join(' · '),'코스'].join(' '),m.c,m.ids)}
 if(a==='drop'){pop('저장한 코스를 지울까요?','<p>별점과 관심 목록은 그대로 남아요.</p><div class="actions">'+btn('close','취소','soft')+btn('removePlan:'+id,'삭제','primary')+'</div>');return}
 if(a==='removePlan'){marks().splice(+id,1);persistPlans();close();shelf();return}
 if(a==='copy'){
  let at=c.start??0
  const msg=[c.area+' '+c.size+'인 · '+time(solution.mins)+' · 총 '+money(c.size*solution.cost),...solution.plan.map((r,i)=>{
   const t=c.start==null?(i?time(at)+'후':'시작'):clockAt(at);at+=r.p.t+solution.gap
   return t+' '+r.p.n+' ('+time(r.p.t)+', 1인 '+money(r.p.b)+')'
  }),'예상 금액 · 교통비 별도'].join('\n')
  try{await navigator.clipboard.writeText(msg);toast('일정을 복사했어요.')}catch{pop('일정 복사','<textarea id="copytext" rows="7" readonly>'+esc(msg)+'</textarea>');$('copytext').select()}return
 }

 if(a==='detail')detail(id)
 if(a==='more'){showAll=!showAll;refresh();if(!showAll)$('results').scrollIntoView()}
 if(a==='like'){
  const l=liked(id)
  recalc(()=>{if(l)events=events.filter(e=>e.query||e.stars||e.other||e.id!==id);else events.push({id,c:structuredClone(c),ai:(live.sources[id]||[]).map(x=>x.ai),stars:0,at:Date.now()})},id,l?'끌림을 취소했어요':'끌림을 반영했어요')
  if(dlg.open)detail(id)
 }
 if(a==='memory'){editing=null;form=memoryHint(input,c);if(form)rating()}
 if(a==='record')record(id)
 if(a==='star'){form.stars=+id;rating()}
 if(a==='why'){form.why=form.why===reasons[id]?'':reasons[id];rating()}
 if(a==='submit')submit()
 if(a==='edit')record(null,+id)
 if(a==='del'||a==='clear'){delIndex=id;pop(id?'이 기록을 지울까요?':'기록을 모두 지울까요?','<p>삭제한 기록은 복구할 수 없어요. 남은 기록으로 점수를 다시 계산합니다.</p><div class="actions">'+btn('close','취소','soft')+btn('confirm','삭제','primary')+'</div>')}
 if(a==='confirm'){if(delIndex)events.splice(+delIndex,1);else{events=[];clear6();if(outside?.primary&&!outside.busy){outside.prior=[];rank6(outside)}localStart()}save();lastChange=null;close();render()}
 if(a==='blind'){pairNo=0;blind()}
 if(a==='vs'||a==='skip'){
  if(a==='vs'){recalc(()=>events.push({id,other,c:structuredClone(c),at:Date.now(),stars:0,ai:(live.sources[id]||[]).map(x=>x.ai)}),id,'블라인드 선택 반영');toast(byId[id].n+' 선택 반영')}
  if(++pairNo<pairs.length)blind();else{close();page=0;render();$('results').scrollIntoView()}
 }
 if(a==='trial')trial()
 if(a==='how')explain()
 if(a==='source')sources()
 if(a==='retry'){b.disabled=true;await fetchFeed();sources()}
 if(a==='share'){const url=location.origin+'/pick/'+id;try{await navigator.clipboard.writeText(url);b.textContent='복사 완료'}catch{b.replaceWith(url)}}
})
dlg.addEventListener('click',e=>{if(e.target===dlg){const box=dlg.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY>box.bottom||e.clientY<box.top)close()}})
async function fetchFeed(){
 try{const r=await fetch('/weekly-v4.json',{cache:'no-store',signal:AbortSignal.timeout(11000)});if(!r.ok)throw Error();live=await r.json();if(live.state==='live'&&Object.keys(live.weeks).length!==questions.length)live.state='partial'}
 catch{live.state='offline'}
 nav();refresh()
 if(dlg.open&&$('mt')?.textContent==='데이터 출처')sources()
}
render()
const deep=location.pathname.split('/')[2]
if(byId[deep])detail(deep)
const initialFeed=fetchFeed().then(()=>{if(dlg.open&&deep&&$('mt')?.textContent===byId[deep]?.n)detail(deep)})
