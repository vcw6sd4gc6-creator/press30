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
const promptExamples=['야근하고 지쳤어. 혼자 집에서 두 시간 영화 볼래','비 오는 날 친구랑 실내에서 1인 2만원','주말에 연인이랑 조용한 서울 나들이']
const count=()=>events.filter(r=>r.stars).length
function nav(){
 $('nav').innerHTML='<div class="wrap top">'+btn('main',mark+'후회학습','brand')+'<nav>'+btn('main','오늘의 추천',page?'':'on')+btn('note','학습 노트 <b>'+count()+'</b>',page?'on':'')+'</nav>'+btn('record',ic('plus')+'경험 기록','add')+'</div>'+
 (!safe?'<div class="banner">브라우저 저장이 꺼져 있어요. 현재 탭에서만 학습합니다.</div>':'')+(demo?'<div class="banner">예시 기록 체험 중 · 개인 기록은 그대로예요. '+btn('trial','체험 종료')+'</div>':'')
 $('foot').innerHTML='<div class="wrap"><div>'+btn('source',ic('info')+sourceState(),'source')+'<span> · '+(Object.values(live.weeks).sort().at(-1)||'기본 후보')+'</span></div>'+'<a href="/demo" style="color:#1656da;padding:12px">시연 영상</a>'+btn('how','학습 원리 및 개인정보','bare')+'</div>'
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
 $('main').innerHTML='<section class="hero"><div class="scenery">'+landscape+'</div><div class="wrap intro"><h1>오늘은 뭘 하면 좋을까?</h1><p>끌렸던 선택과 해보니 좋았던 경험을 따로 배워요.</p><form id="query"><div class="ask"><textarea id="sentence" aria-label="오늘의 상황" rows="2" maxlength="320" placeholder="예) 비 오는 날, 연인이랑 3만원 안에서 놀고 싶어">'+esc(input)+'</textarea><button class="primary" type="submit">'+ic('search')+'추천받기</button></div><div id="controls"></div></form><div class="quick">'+btn('ex:0','야근 후 혼자')+btn('ex:1','비 오는 날 친구와')+btn('ex:2','주말 데이트')+'</div></div></section><section class="wrap results" id="results"></section>'
 $('query').onsubmit=e=>{e.preventDefault();clearTimeout(delay)
 if(!memoryHint(input,c)&&rank(c,events,live).length){
   const item={query:true,id:c.goal||null,stars:0,c:structuredClone(c),ai:[],at:Date.now()}
   const recent=events.at(-1)
   if(!recent?.query||JSON.stringify(recent.c)!==JSON.stringify(c)){
    events.push(item);save()
    lastChange=null
   }
 }
 refresh();$('results').scrollIntoView({behavior:'smooth',block:'start'})}
 $('sentence').oninput=e=>{input=e.target.value;c=parse(input,fixed);showAll=false;lastChange=null;controls();clearTimeout(delay);delay=setTimeout(refresh,140)}
 $('sentence').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey){e.preventDefault();$('query').requestSubmit()}}
 controls();refresh()
}
function controls(){if($('controls'))$('controls').innerHTML=fields(c)+btn('filters',ic('sliders')+(c.rain||c.home?'조건 적용':'상세 조건'),c.rain||c.home?'filter active':'filter')}
function why(r){
 const {p,closest:h,parts}=r
 if(h&&Math.abs(parts.경험)>=2&&(h.stars-3)*parts.경험>0)return moods[h.c.mood]+'에 〈'+byId[h.id].n+'〉에 '+h.stars+'점을 줬어요. '+(parts.경험>0?'비슷한 선택에 가점을 줬어요.':'아쉬웠던 경험을 반영해 감점했어요.')
 if(r.align)return '지금 원하는 분위기에 맞아요. '+p.d.split('. ')[0]+(p.d.includes('. ')?'.':'')
 if(parts.관심>1)return '전에 관심을 보인 유형이에요. '+p.d
 if(c.mood===0&&p.e===0)return '피곤한 날에도 부담이 적어요. '+p.d
 return p.d
}
function meta(p){return '<div class="meta"><span>'+ic('clock')+time(p.t)+'</span><span>'+ic('coin')+(p.q>1?'구독 시':money(p.b))+'</span><span>'+esc(p.tag)+'</span></div>'}
function liked(id){return events.some(e=>!e.query&&!e.stars&&!e.other&&e.id===id)}
const labelNames=['오늘의 1순위','다른 선택','새로운 발견']
function card(r,i){
 const p=r.p,l=liked(p.id),idx=all.indexOf(r)+1
 return '<article class="card"><button data-act="detail:'+p.id+'" class="picture" aria-label="'+p.n+' 자세히 보기">'+art(p)+'<span class="badge b'+i+'">'+(showAll?idx+'위':(i===2&&r.seen?'한 번 더':labelNames[i]))+'</span></button>'+
 btn('like:'+p.id,ic('heart'),'heart'+(l?' liked':''),'aria-label="'+p.n+' 끌림" aria-pressed="'+l+'"')+'<div class="body"><button data-act="detail:'+p.id+'" class="title"><strong>'+p.n+'</strong><b>'+r.score+'<small>점</small></b></button>'+meta(p)+'<p>'+esc(why(r))+'</p><div class="actions">'+btn('detail:'+p.id,'추천 근거','soft')+btn('record:'+p.id,ic('note')+'해봤어요','soft blue')+'</div></div></article>'
}
function refresh(){
 if(!$('results'))return
 all=rank(c,events,live)
 const chosen=showAll?all:select(all)
 const learn=count(),qs=events.filter(x=>x.query).length,act=events.length-learn-qs
 const tags=[...(c.like||[]),...c.avoid.map(a=>(byId[a]?.n||a)+' 제외'),...c.home?[c.home===1?'집에서':'외출']:[],...c.rain?['실내']:[]]
 $('results').innerHTML='<div class="heading"><div><h2>오늘의 추천</h2>'+btn('how',ic('info'),'hint','aria-label="점수는 어떻게 계산하나요?"')+'</div><div class="tabs">'+groups.map((g,i)=>btn('group:'+i,g,c.group===i?'sel':'')).join('')+'</div></div>'+
 '<div class="subline"><span id="status" role="status">'+(learn||act||qs?'경험 '+learn+'건 · 끌림 '+act+'건 · 요청 '+qs+'건':'추천 요청은 조건만 이 기기에 기억해요.')+' '+tags.map(esc).join(' · ')+'</span>'+btn('reset',ic('refresh')+'조건 초기화','bare')+'</div>'+
 (memoryHint(input,c)?'<div class="change"><div><b>이 경험을 기억할까요?</b><p>'+byId[memoryHint(input,c).id].n+' · '+memoryHint(input,c).stars+'점으로 읽었어요. 저장 전에 수정할 수 있어요.</p></div>'+btn('memory','확인하기','soft')+'</div>':'')+
 (lastChange?changeLine():'')+
 (chosen.length?'<div class="cards">'+chosen.map(card).join('')+'</div>':'<div class="empty"><h3>조건에 맞는 후보가 없어요.</h3><p>시간을 늘리거나 1인 예산, 동행, 장소를 바꿔 보세요.</p>'+btn('filters','조건 바꾸기','soft blue')+btn('reset','모든 조건 초기화','soft')+'</div>')+
 '<div class="after">'+(all.length>3?btn('more',showAll?'세 가지로 접기':'후보 '+all.length+'개 모두 보기 '+ic('down'),'outline'):'')+'</div>'+
 '<div class="promptbox"><div><h3>고른 것과 좋았던 건 다를 수 있어요.</h3><p>바로 끌리는 쪽을 고른 뒤 경험에 별점을 주세요. 두 기록은 따로 반영돼요.</p></div><div>'+btn('blind','취향 고르기','primary')+btn('trial',demo?'내 기록으로 돌아가기':'예시 기록 체험','outline')+'</div></div>'+
 '<p class="fine">시간과 1인 예산은 계획용 추정치예요. 이동 시간·교통비·식비는 제외하며 영화는 이미 이용권이 있을 때를 가정해요. 서울 나들이는 운영 시간과 입장료를 확인해 주세요.</p>'
}
function changeLine(){
 const h=lastChange
 return '<div class="change" role="status"><div><b>'+esc(h.title)+'</b><p>'+esc(h.msg)+'</p></div>'+btn('note','학습 노트','soft')+'</div>'
}
function recalc(mutate,id,title){
 const before=rank(c,events,live);mutate();save()
 const after=rank(c,events,live),a=before.find(x=>x.p.id===id),b=after.find(x=>x.p.id===id)
 const msg=(a&&b?a.p.n+' '+a.score+'점 → '+b.score+'점 · '+(before.indexOf(a)+1)+'위 → '+(after.indexOf(b)+1)+'위. ':'현재 조건 밖의 경험도 다음 추천에 반영해요. ')+(before[0]&&after[0]&&before[0].p.id!==after[0].p.id?'새 1순위는 '+after[0].p.n+'!':'')
 lastChange={title,msg}
 nav();if(page)note();else refresh()
}
function detail(id){
 const p=byId[id]
 const r=all.find(x=>x.p.id===id)||rank({...defaults,group:p.g,who:+p.w[0],money:-1,time:0},events,live).find(x=>x.p.id===id)
 if(!r)return
 const film=p.q>1,fee=film?'보유 이용권 기준 · 관람 등급과 제공처를 먼저 확인하세요.':p.home?'갖고 있는 준비물을 활용하는 기준이에요.':'이동 시간과 교통비 제외 · 방문 전 요금과 운영 시간을 확인하세요.'
 pop(p.n,'<div class="detailArt">'+art(p)+'</div>'+meta(p)+'<p>'+esc(p.d)+'</p><p class="fine">'+fee+'</p><div class="split"><strong>개인 추천 점수</strong><strong class="accent">'+r.score+'점</strong></div><p>'+esc(why(r))+'</p>'+
 '<div class="breaks">'+Object.entries(r.parts).map(([k,v])=>'<div>'+k+'<b>'+(v>0&&k!=='조건'?'+':'')+(+v.toFixed(1))+'</b></div>').join('')+'</div><p class="fine">비슷한 평가 '+r.hits+'건 · 관심은 추천 요청과 끌림을 합친 값이에요. 합계가 80점을 넘으면 점수 차이를 완만하게 줄여요. 만족 확률과 달라요.'+(!all.includes(r)?' 현재 조건과 맞지 않아 기본 조건에서 계산했어요.':'')+'</p>'+
 '<div class="sources"><b>GenRank.com · '+esc(live.weeks[p.q]||'관련 질문')+'</b><p>'+src(p.q)+'</p>'+(r.refs.length?'<p>'+r.refs.map(x=>esc(x.ai)+' · '+x.pos+'번째').join('<br>')+'</p>':'<p>이번 응답에서 이름을 확인하지 못해 AI 가점 없이 계산했어요.</p>')+'<small>질문 응답에서 이름이 나온 순서입니다. 개인 점수는 후회학습에서 계산해요.</small></div>'+
 '<div class="actions">'+btn('like:'+id,ic('heart')+(liked(id)?'끌림 취소':'끌려요'),'soft')+btn('record:'+id,'경험 기록','primary')+'</div><div class="out">'+link((p.home||film?'https://search.naver.com/search.naver?query=':'https://map.naver.com/p/search/')+encodeURIComponent(p.n+(film?' 영화 보러가기':'')),film?'영화 정보 찾기':p.home?'준비 방법 찾기':'지도에서 찾기')+btn('share:'+id,ic('share')+'후보 링크 복사','bare')+'</div>')
}
function record(id,idx=null){
 editing=idx
 const h=idx==null?null:events[idx]
 form=h?structuredClone(h):{c:structuredClone(c),id,stars:0,why:'',at:Date.now()}
 if(!id&&!h){
  pop('어떤 경험이었나요?','<input id="lookup" type="search" placeholder="영화 제목, 활동, 장소 검색" aria-label="경험 검색"><div id="options"></div>')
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
 if(!prev&&memoryHint(input,c)?.id===id){input='';c={...form.c};if($('sentence'))$('sentence').value='';controls()}
 close()
 recalc(()=>{if(prev)events[editing]=form;else events.push(form)},id,stars+'점 경험을 반영했어요')
 pop('다시 계산한 추천',changeLine()+'<div class="ranks">'+rank(c,events,live).slice(0,3).map((r,i)=>'<p><strong>'+(i+1)+'위　'+r.p.n+'</strong><b>'+r.score+'점</b></p>').join('')+'</div><p class="fine">현재 설정한 조건에서 다시 계산했어요. 순위는 다른 후보와의 점수 차이에 따라 유지될 수 있어요.</p><div class="actions">'+btn('record','하나 더 기록','soft')+btn('main','추천 확인','primary')+'</div>')
}
const pairs=[[0,23],[36,52],[3,7],[25,30],[4,6],[39,44],[9,1],[10,2],[13,19],[56,40]]
function blind(){
 const [a,b]=pairs[pairNo%pairs.length].map(i=>catalog[i])
 pop('더 끌리는 쪽은?', (pairNo&&lastChange?.title==='블라인드 선택 반영'?'<p class="feedback">'+esc(lastChange.msg)+'</p>':'')+'<p>AI 이름을 가리고 고르는 취향 테스트예요. 매번 선택할 때마다 바로 반영돼요.</p><div class="pair">'+[a,b].map(p=>btn('vs:'+p.id+':'+(p===a?b:a).id,art(p)+'<strong>'+p.n+'</strong><span>'+p.tag+' · '+time(p.t)+'</span>')).join('')+'</div><p class="fine">'+(pairNo+1)+' / '+pairs.length+' · 언제든 끝낼 수 있어요. 실제 만족도는 별점으로 따로 배워요.</p><div class="actions">'+btn('skip','건너뛰기','soft')+btn('main','추천 확인','primary')+'</div>')
}
function trial(){
 close()
 if(demo){demo=false;c=saved.c;input=saved.input;events=my;lastChange=saved.last;showAll=false}
 else{
  demo=true;saved={c:structuredClone(c),input,last:lastChange}
  input='야근하고 피곤해. 혼자 집에서 영화 보고 싶어';c=parse(input);events=[];lastChange=null;showAll=false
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
 $('main').innerHTML='<section class="wrap notebook"><div class="heading"><h1>학습 노트</h1>'+btn('record',ic('note')+'경험 기록','primary')+'</div><section class="panel introNote"><small>'+(demo?'예시 데이터 · ':'')+'경험 '+cnt+'건　끌림 '+likes.length+'건</small><h2>'+insight+'</h2><p>후보 '+new Set(past.map(x=>x.id)).size+'개 · 동행 '+new Set(past.map(x=>x.c.who)).size+'종 · 컨디션 '+new Set(past.map(x=>x.c.mood)).size+'/3종 기록</p><div class="chips">'+btn('blind','취향 고르기','soft blue')+btn('trial',demo?'체험 종료':'예시 기록 체험','outline')+'</div></section>'+
 '<div class="two"><section class="panel"><h2>끌림과 실제 만족</h2><p>선택 횟수와 별점 평균을 비교해 보세요.</p>'+ (stats.length?'<table><thead><tr><th>유형</th><th>끌림</th><th>경험</th><th>별점</th></tr></thead><tbody>'+stats.map(([t,s])=>'<tr><td>'+t+'</td><td>'+s.likes+'회</td><td>'+s.n+'건</td><td>'+(s.n?(s.sum/s.n).toFixed(1):'—')+'</td></tr>').join('')+'</tbody></table>':'<p class="quiet">끌리는 후보에 하트를 눌러 시작해요.</p>')+'</section>'+
 '<section class="panel"><h2>나와 맞는 AI</h2><p>내가 평가한 활동을 언급했던 AI별 기록이에요.</p>'+(aiRows.length?'<table><thead><tr><th>AI</th><th>끌림</th><th>경험</th><th>보정점수</th></tr></thead><tbody>'+aiRows.map(([n,s])=>'<tr><td>'+esc(n)+'</td><td>'+s.likes+'</td><td>'+s.raw+'</td><td>'+(s.n?Math.round(50+50*s.sum/(4+s.n)):'—')+'</td></tr>').join('')+'</tbody></table>':'<p class="quiet">AI가 언급한 후보를 고르면 여기에 쌓여요.</p>')+'<p class="fine">한 경험을 언급한 AI 수로 나눈 뒤 중립 기록 4건을 더해 보정해요. 50점이 중립이며 표본이 적으면 차이가 작습니다. 전체 AI 성능 평가와는 다릅니다.</p></section></div>'+
 '<section class="panel history"><div class="split"><h2>내 기록</h2>'+(events.length?btn('clear','전체 삭제','bare'):'')+'</div>'+(events.length?events.map((r,i)=>'<section><div><strong>'+(r.query?'추천 요청 · '+groups[r.c.group]:byId[r.id].n)+'</strong> <b>'+(r.query?'':r.stars?'★ '+r.stars:'♡ 끌림')+'</b><p>'+stamp(r)+' · '+people[r.c.who]+' · '+moods[r.c.mood]+(r.why?' · '+r.why:'')+(r.other?' · '+byId[r.other].n+'와 비교':'')+'</p></div><div>'+(r.query?'':r.stars?btn('edit:'+i,'수정','bare'):btn('record:'+r.id,'평가','bare'))+btn('del:'+i,'삭제','bare')+'</div></section>').reverse().join(''):'<p>아직 남긴 기록이 없어요.</p>')+'</section><p class="fine">이 기기의 현재 브라우저에 저장돼요. 기록을 삭제하면 그 기록의 영향도 사라져요.</p></section>'
}
function render(){nav();if(page)note();else landing()}
function filters(){
 pop('상세 조건','<h3>장소</h3><div class="chips">'+['어디든','집에서','외출'].map((t,i)=>btn('home:'+i,t,'outline '+(i===c.home?'active':''))).join('')+'</div><h3>날씨</h3><div class="chips">'+['날씨 무관','실내만'].map((t,i)=>btn('rain:'+i,t,'outline '+(i===c.rain?'active':''))).join('')+'</div><h3>직접 입력</h3><div class="actions"><label>여유 시간(분)<input id="ct" type="number" min="0" max="1440" value="'+c.time+'"></label><label>1인 예산(원)<input id="cm" type="number" min="-1" value="'+c.money+'"></label></div><p class="fine">시간 0은 제한 없음, 예산 0은 추가비 없음, -1은 제한 없음입니다. 이동 시간은 제외해요.</p>'+btn('apply','조건 적용','primary full'))
}
function explain(){
 pop('어떻게 학습하나요?','<h3>한 문장으로 상황을 정해요</h3><p>동행, 피로도, 실내, 시간, 1인 예산, 장르 등을 한국어 규칙으로 읽어요. 추천받기를 누르면 인식한 조건을 기록해 최근 60개 요청의 유형·장르에 약한 가점을 줍니다. 같은 요청을 연달아 눌러도 한 번만 기록해요. 문장을 다시 쓰면 기본값으로부터 새로 해석합니다. 인식된 조건을 확인하고 직접 고쳐 주세요.</p><h3>끌림과 경험을 분리해요</h3><p>하트와 블라인드 선택은 취향을, 별점은 실제 경험을 학습해요. 같은 후보와 비슷한 유형, 비슷한 컨디션에서 남긴 기록을 더 반영해요. 오래된 경험의 영향은 180일마다 절반으로 줄어요. 별점마다 활동, 장르와 컨디션, 동행과 장르의 조합 등을 학습하는 릿지 회귀 모델을 다시 계산해요. 기록이 늘면 단순 유사 경험보다 이 모델의 비중이 커집니다.</p><h3>왜 점수가 바뀔까요?</h3><p>시간·비용·동행 조건으로 먼저 걸러요. 그다음 조건 점수에 실제 언급 순서와 수, 끌림, 만족도, 후회 이유, 개인별 AI 기록을 더하고 0~100점으로 표시해요. 별점은 3점이 중립이에요. 표본이 적으면 중립 쪽으로 보정합니다.</p><p>첫 후보는 최고점, 두 번째는 가급적 다른 유형, 세 번째는 경험하지 않은 후보를 우선해 골라요. 전체 보기는 점수순이에요.</p><h3>저장 범위</h3><p>상황 문장은 전송하거나 저장하지 않아요. 기록한 조건과 후보, 평가, 당시 언급한 AI 이름은 이 브라우저에만 저장돼요. 사이트 데이터를 지우면 사라져요. 예시 체험은 별도 메모리에서만 동작해요.</p>'+btn('source','출처와 데이터 범위','soft blue full'))
}
function sources(){
 pop('데이터 출처','<h3>'+sourceState()+'</h3><p>GenRank.com의 한국어 질문 5개를 하루 단위로 캐시해요. 응답에 등장한 이름을 후보와 대조해 언급한 AI 수와 순서를 반영합니다.</p>'+questions.map(([s,t],i)=>'<p>'+src(i)+'<br><small>'+(live.weeks[i]||'이번 자료 없음')+' · '+catalog.filter(p=>p.q===i&&live.sources[p.id]).length+'개 후보 일치</small></p>').join('')+'<p>총 '+catalog.length+'개 중 '+Object.keys(live.sources).length+'개 후보에서 AI 언급을 확인했어요. 미연결 후보는 기본 제안으로만 활용합니다. 직접 작성한 태그, 소요 시간과 예상 비용, 개인 추천 결과는 GenRank.com의 공식 순위가 아닙니다.</p>'+btn('retry','데이터 다시 확인','outline full'))
}
document.addEventListener('change',e=>{
 const key=e.target.dataset.field;if(!key)return
 if(dlg.open){form.c[key]=+e.target.value;rating()}
 else{c[key]=+e.target.value;controls();showAll=false;lastChange=null;refresh()}
})
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b)return
 const [a,id,other]=b.dataset.act.split(':')
 if(a==='close')return close()
 if(['main','note','reset'].includes(a)){close();page=+(a==='note');if(a==='reset'){c={...fixed};input='';lastChange=null;showAll=false}if(location.pathname!=='/')history.replaceState(null,'','/');render();window.scrollTo(0,0);return}
 if(a==='group'){c.group=+id;lastChange=null;showAll=false;refresh()}
 if(a==='filters')filters()
 if(['rain','home'].includes(a)){c[a]=+id;controls();lastChange=null;showAll=false;refresh();const t=$('ct').value,m=$('cm').value;filters();$('ct').value=t;$('cm').value=m}
 if(a==='apply'){if(!$('ct').reportValidity()||!$('cm').reportValidity())return;c.time=+$('ct').value;c.money=+$('cm').value;close();controls();lastChange=null;showAll=false;refresh()}
 if(a==='ex'){input=promptExamples[id];c=parse(input);showAll=false;lastChange=null;landing()}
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
 if(a==='confirm'){if(delIndex)events.splice(+delIndex,1);else events=[];save();lastChange=null;close();render()}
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
 try{const r=await fetch('/weekly.json',{signal:AbortSignal.timeout(11000)});if(!r.ok)throw Error();live=await r.json()}
 catch{live.state='offline'}
 nav();refresh()
 if(dlg.open&&$('mt')?.textContent==='데이터 출처')sources()
}
render()
const deep=location.pathname.split('/')[2]
if(byId[deep])detail(deep)
fetchFeed().then(()=>{if(dlg.open&&deep&&$('mt')?.textContent===byId[deep]?.n)detail(deep)})
