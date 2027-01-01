const el=id=>document.getElementById(id),root=el('root'),sheet=el('sheet')
const safe=x=>String(x??'').replace(/[<>$&"']/g,c=>'&#'+c.charCodeAt(0)+';')
const button=(a,t,cl='light',attrs='')=>'<button type="button" data-go="'+a+'" class="'+cl+'" '+attrs+'>'+t+'</button>'
const anchor=(url,label)=>'<a rel="noreferrer noopener" target="_blank" href="'+safe(url)+'">'+safe(label)+'</a>'
const srcLife=g=>anchor('https://www.genrank.com/ko-kr/q/'+g.slug,'GenRank.com · '+g.label)
const inputNum=(k,v,max=99999999,min=0)=>'<input id="'+k+'" type="number" required min="'+min+'" max="'+max+'" step="1" inputmode="numeric" value="'+v+'">'
const fieldLife=(t,s)=>'<label class="field">'+safe(t)+s+'</label>'
const optLife=(k,options,v)=>'<select id="'+k+'">'+options.map(([a,t])=>'<option value="'+a+'" '+(String(a)===String(v)?'selected':'')+'>'+safe(t)+'</option>').join('')+'</select>'

const costDiff=(n)=>n===0?'같은 금액':won(Math.abs(n))+(n>0?' 더 씀':' 덜 씀')
const dates=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date())
const storageKey='parallel-life-01'
let lastPins=null,modelsNow=[],profileWas='',instantMode=false
let user=null,example=useScenario(setupLife(),1),feedLife={loading:true},current=30,only=false,screen='home',sim,interval,timer,draft,batch,editAt=-1,focusDay=false,demoMode=true,backup=null,saveOK=true,activeReceipt=0
try{user=upgradeLife(JSON.parse(localStorage.getItem(storageKey)));if(user&&validBackup(user))demoMode=false;else user=null}catch{saveOK=false}
const active=()=>demoMode?example:user
const open=(title,html)=>{
 sheet.innerHTML='<div class="modtop row"><h2 id="dialogTitle">'+safe(title)+'</h2>'+button('close',ico('close'),'','aria-label="닫기"')+'</div><div class="inside">'+html+'</div>'
 sheet.setAttribute('aria-labelledby','dialogTitle');if(!sheet.open)sheet.showModal();sheet.scrollTop=0
}
function announce(msg){
 clearTimeout(timer);const t=el('notice');t.hidden=false;t.textContent=msg;timer=setTimeout(()=>t.hidden=true,3200)
}
function saveNow(){
 if(!demoMode)try{localStorage.setItem(storageKey,JSON.stringify(user));saveOK=true}catch{saveOK=false}
}
function syncLife(msg=''){
 saveNow();sheet.close();renderLife();if(msg)announce(msg+(demoMode?' · 예시 모드':''))
}
function demoFill(){
 const a=example
 ;[[0,1,1800,12,true,2,2,0],[0,2,3200,4,true,5,0,2],[1,2,8500,6,false,4,0,4],[0,3,1800,12,false,4,0,0],[2,4,22000,9,false,2,1,1],[0,5,3100,3,true,5,0,2],[7,1,23000,0,false,4,0,0],[8,1,55000,0,false,5,0,1],[9,5,10500,6,false,4,0,2]].forEach(([cat,day,amount,minutes,rush,stars,why,k])=>{
 const item=menu[cat].options[k]
 a.records.push({cat,day,amount,minutes,rush,stars,why,brand:item.id,name:item.name,cycle:1})})
}
demoFill()
const limitDay=()=>Math.max(1,Math.min(30,1+Math.round((Date.parse(dates())-Date.parse(active().start||dates()))/86400000)))
function badge(g){
 const d=feedLife.groups?.[g.i]
 return '출처 '+srcLife(g)+' · '+(d?d.week+(feedLife.stale?.includes(g.i)?' 저장본':' 주간')+' · 답변 '+d.ballots+'건':edition+' 공개 순위 저장본')
}
function sourceLine(){
 const n=Object.keys(feedLife.groups||{}).length
 return '데이터 출처 '+(feedLife.loading?'GenRank.com 주간 응답을 확인하고 있어요. 현재는 저장한 공개 순위로 계산해요.':n?'GenRank.com '+n+'개 분야 · '+[...new Set(Object.values(feedLife.groups).map(x=>x.week))].join(' / ')+(n<menu.length?' · 나머지는 공개 순위 저장본':'')+(feedLife.stale?.length?' · 이전 응답 포함':''):'GenRank.com 연결 지연 · '+edition+' 공개 순위 저장본 사용 중')
}
function uniqueFindings(){
 const s=active(),d=sim.days[current],extra=d.mins[1]-d.mins[0],saved=d.totals[0]-d.totals[1]
 let out=''
 if(saved>0&&extra>0||saved<0&&extra<0){
  out+='<section class="box"><h2>한 시간을 얼마에 바꿨을까요?</h2><p>AI 경로에서는 '+won(Math.abs(saved))+(saved>0?'을 덜 쓰고 ':'을 더 쓰고 ')+Math.abs(extra)+'분을 '+(extra>0?'더 써요.':'아껴요.')+' 한 시간으로 환산하면 <strong>'+won(Math.abs(saved*60/extra))+'</strong>이에요. 입력한 시간과 단가에 따른 추정이에요.</p></section>'
 }
 const b=current===30&&budgetLife(s,sim)
 if(b?.changes.length)out+='<section class="box"><h2>횟수를 줄이지 않고 '+won(b.saving)+' 아끼기</h2><p>맞춤 경로에서 '+b.changes.map(t=>menu[t.c].label+' · '+t.p.name).join(', ')+' 선택을 고정하면 '+won(b.after)+'이에요. 이동·구매 시간은 '+(b.time===0?'같아요.':Math.abs(b.time)+'분 '+(b.time>0?'늘어요.':'줄어요.'))+(b.after>s.budget?' 그래도 예산을 '+won(b.after-s.budget)+' 넘어요.':'')+'</p>'+button('economy','이 조합 적용하기','green gap')+'</section>'
 if(lastPins?.owner===s)out+='<div class="box row"><b>절약 조합을 적용했어요.</b>'+button('undo','적용 취소')+'</div>'
 modelsNow=modelLife(sim,current)
 if(modelsNow.length){
  const sample=modelsNow.filter(r=>r.covered===r.total)
  const spread=sample.length>1?sample.at(-1).sum-sample[0].sum:0
  out+='<section class="box"><div class="row"><h2>어느 AI를 따르느냐에 따라</h2>'+button('sources','GenRank.com 근거','bare')+'</div><p>'+(spread?'비교 대상 전부에 답한 AI '+sample.length+'곳 사이에서 최대 '+won(spread)+' 차이가 나요.':'같은 지출 횟수에 AI별 첫 추천을 대입했어요.')+' 답변이 없는 항목은 전체 AI 선택을 유지했어요.</p>'+modelsNow.map((r,i)=>button('model:'+i,'<div><b>'+safe(r.name)+'</b><small>'+r.total+'건 중 '+r.covered+'건 비교</small></div><div><b>'+won(r.sum)+'</b><small>현실보다 '+costDiff(r.sum-d.totals[0])+'</small></div>','flat')).join('')+'</section>'
 }
 return out
}
function renderLife(){
 stopLife();sim=simulateLife(active(),feedLife,only)
 document.querySelectorAll('nav button').forEach(b=>{b.classList.toggle('active',b.dataset.go===screen);if(b.dataset.go===screen)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})
 if(screen==='home')homeLife()
 else if(screen==='ledger')ledgerLife()
 else learnLife()
 if(!saveOK)root.insertAdjacentHTML('afterbegin','<p class="alert">저장 공간을 사용할 수 없어요. 탭을 닫기 전에 내 데이터를 내보내세요.</p>')
}
function homeLife(){
 const s=active()
 root.innerHTML='<div class="head"><div><h1>같은 한 달, 세 가지 영수증</h1><p>'+(demoMode?'자취 생활 예시예요. 월세는 그대로 두고 식사와 통신사, 운동 시설을 바꾸면 얼마나 달라질까요?':s.cycle+'회차 · '+s.start+' 시작　'+sim.records.length+'건을 기록했어요.')+'</p></div><div class="toolbar">'+button('settings',ico('settings')+'생활 설정','outline')+(demoMode?button(user?'mine':'setup',user?'내 생활로 돌아가기':'내 생활로 시작','green'):button('share',ico('share')+'결과 저장','green'))+'</div></div>'+
 '<section class="stage"><div class="street" id="street"><div class="hud"><span id="counter"></span><span><small>월 예산</small>'+won(s.budget)+'</span></div>'+worlds.map((t,k)=>button('ticket:'+k,'<label>'+t+'</label>'+sprite(k),'actor w'+k,'aria-label="'+t+' 영수증 보기"')).join('')+'</div>'+
 '<div class="timebar">'+button('play',ico('play')+'<span>30일 재생</span>','play','id="playButton" aria-label="30일 재생"')+'<div class="timeline">1일<input id="timeline" aria-label="비교 날짜" type="range" min="1" max="30" value="'+current+'">30일</div>'+button('first',ico('replay')+'<span class="hideS">첫날로</span>','bare','aria-label="첫날로"')+'</div></section>'+
 '<div id="todayLine" hidden></div><div class="row section"><div><h2 id="dayHead"></h2><div class="small">'+(only?'기록한 항목과 그 대안만 비교':'미기록분은 평소 단가와 횟수로 계산')+'</div></div><div class="tabs">'+button('all','30일 예상',only?'':'sel')+button('actual','기록만',only?'sel':'')+'</div></div>'+
 '<div class="tickets" id="tickets"></div><div id="details"></div><div id="meta" class="meta"></div>'
 el('timeline').oninput=e=>{stopLife();current=+e.target.value;paintDay()}
 paintDay()
}
function paintDay(){
 const d=sim.days[current],s=active(),rows=summarizeLife(sim,current)
 el('counter').textContent='DAY '+String(current).padStart(2,'0')+' / 30'
 el('timeline').value=current;el('timeline').style.setProperty('--at',((current-1)/29*100)+'%')
 el('timeline').setAttribute('aria-valuetext',current+'일 차')
 el('street').style.setProperty('--tint',interval?String(.17*Math.abs(Math.sin(current/3))):'0')
 el('dayHead').innerHTML=current+'일 차 누적 지출'+(demoMode?'<span class="chip">예시</span>':'')
 el('tickets').innerHTML=worlds.map((w,k)=>{
  const left=s.budget-d.totals[k]
  return '<section class="ticket w'+k+'"><div class="row"><b>'+w+'</b><span class="chip">'+[only?'기록':'기록 + 예상',feedLife.loading?'불러오는 중':Object.keys(feedLife.groups||{}).length?'주간 AI 응답':'저장 순위','개인 맞춤'][k]+'</span></div><div class="big">'+won(d.totals[k])+'</div><div class="balance '+(left<0?'red':'')+'"><span>'+(left<0?'예산 초과':'남은 예산')+'</span> <b>'+won(Math.abs(left))+'</b></div><div class="meter"><div style="width:'+Math.min(d.totals[k]/s.budget*100,100)+'%"></div></div>'+button('ticket:'+k,ico('bill')+'영수증<span class="hideS"> 보기</span>','','aria-label="'+w+' 상세 영수증"')+'</section>'
 }).join('')
 document.querySelectorAll('.actor label').forEach((label,k)=>{
  const activeRows=d.events.filter(x=>x.cat!==-1).sort((a,b)=>Number(!!menu[b.cat])-Number(!!menu[a.cat]))
  const first=activeRows[0]
  if(interval&&first){
   const labelText=first.picks[k].name
   label.textContent=(labelText.length>7?labelText.slice(0,6)+'…':labelText)+(activeRows.length>1?' 외 '+(activeRows.length-1):'')
  }else label.textContent=worlds[k]
 })
 const change=d.totals[1]-d.totals[0],balance=d.totals[2]-d.totals[0],mins=d.mins[2]-d.mins[0]
 const caseTags=[...new Set(d.events.map(e=>parentLife(e.cat).title))]
 el('todayLine').hidden=!interval;el('todayLine').textContent=caseTags.length?current+'일 차 · '+caseTags.join(' · '):current+'일 차 · 예정된 소비 없음'
 const largest=rows.filter(a=>menu[a.c]).sort((a,b)=>Math.abs(b.totals[1]-b.totals[0])-Math.abs(a.totals[1]-a.totals[0]))[0]
 const main=largest?'<section class="box focus"><div class="row"><h2>AI대로 살면 <strong>'+ (change?won(Math.abs(change))+(change>0?' 더 써요':' 덜 써요'):'지출이 같아요')+'</strong></h2>'+button('share',ico('share')+'결과 저장','bare')+'</div><p>'+ (largest.totals[1]!==largest.totals[0]?'가장 큰 차이는 '+largest.label+' '+largest.n+'회예요. 평소보다 '+won(Math.abs(largest.totals[1]-largest.totals[0]))+(largest.totals[1]>largest.totals[0]?' 더 들어요.':' 덜 들어요.'):'비교한 항목의 비용이 같아요.')+' '+(mins?'맞춤 경로는 현실 경로보다 이동·구매 시간이 약 '+Math.abs(mins)+'분 '+(mins>0?'늘어요.':'줄어요.'):'')+'</p><div class="toolbar" style="justify-content:start;flex-wrap:wrap">'+button('branch:'+largest.c,largest.label+' 선택 바꿔보기','green')+button('day',current+'일 차 하루 보기','outline')+'</div></section>':
 rows.length?'<section class="box focus"><h2>세 경로 모두 '+won(d.totals[0])+'이에요</h2><p>현재는 공통 지출만 있어요. 생활 설정에서 AI 비교 항목을 추가하면 선택별 차이가 보여요.</p>'+button('settings','생활 설정','green gap')+'</section>':
 '<section class="box focus"><h2>비교할 지출이 아직 없어요</h2><p>커피나 식사 한 건을 기록하거나 30일 예상으로 바꿔 보세요.</p>'+button('add','지출 기록하기','green')+'</section>'
 const warnings=sim.exceed.map((t,k)=>t&&t<=current?worlds[k]+' · '+t+'일 차에 예산 초과':'').filter(Boolean)
 el('details').innerHTML='<div class="credit">'+button('sources',ico('info')+safe(sourceLine()),'bare')+'</div>'+main+(warnings.length?'<div class="alert">'+warnings.join('　')+'</div>':'')+
 (rows.length?'<section class="box"><div class="row"><h2>생활비는 어디에 썼을까?</h2>'+button('settings','항목 수정','bare')+'</div><p class="small">현실의 나 기준이에요. 항목을 펼치면 AI 경로와의 차이와 선택 근거를 볼 수 있어요.</p><div class="families gap">'+groupedPanel(rows,null,a=>button(menu[a.c]?'branch:'+a.c:only?'ledger':'settings','<div><b>'+a.label+(menu[a.c]?' · '+a.n+'회':'')+'</b><small>'+ (menu[a.c]?safe(a.rows[0].picks[1].name)+' · '+(s.pins[a.c]?'직접 고정':'자동 선택'):'세 경로 공통')+'</small></div><div><b>'+won(a.totals[0])+'</b>'+(menu[a.c]?'<small>AI '+costDiff(a.totals[1]-a.totals[0])+'<br>맞춤 '+costDiff(a.totals[2]-a.totals[0])+'</small>':'')+'</div>','flat'))+'</div><div class="line"><b>맞춤 경로 합계</b><b>'+costDiff(balance)+'</b></div></section>':'')+
 uniqueFindings()+'<section class="box"><div class="row"><h2>시간이 지날수록</h2>'+button('day',current+'일 차 세부 내역','bare')+'</div>'+chartLife()+'<div class="legend">'+worlds.map((w,k)=>'<span class="w'+k+'"><i></i>'+w+'</span>').join('')+'</div><p class="small gap">누적 지출 · 점선은 월 예산이에요. '+(only?'직접 기록한 항목만 포함했어요.':'월세 등 고정비는 첫날, 장보기 등 월 지출은 4회로 나눠 반영해요.')+'</p></section>'
 el('meta').innerHTML=button('sources',ico('info')+'자료 확인','bare')+'<span>금액과 소요 시간은 가정이 포함된 시뮬레이션이에요. '+(demoMode?'예시 기록은 내 학습에 들어가지 않아요.':'')+'</span>'
}
function chartLife(){
 const max=Math.max(1,...sim.days[30].totals,active().budget)*1.05
 const x=i=>18+(i-1)*624/29,y=v=>163-148*v/max
 return '<svg class="graph" role="img" aria-label="세 경로의 일자별 누적 지출" viewBox="0 0 660 194"><path d="M18 163H642M18 110H642M18 57H642" stroke="#e5ebe5"/><path d="M18 '+y(active().budget)+'H642" stroke="#88908b" stroke-dasharray="5 4"/><path d="M'+x(current)+' 10V163" stroke="#a1aba2"/>'+['#df5631','#8858d8','#119270'].map((color,k)=>'<polyline points="'+sim.days.slice(1,current+1).map(d=>x(d.day)+','+y(d.totals[k])).join(' ')+'" fill="none" stroke="'+color+'" stroke-width="3" stroke-linejoin="round"/><circle cx="'+x(current)+'" cy="'+y(sim.days[current].totals[k])+'" fill="'+color+'" r="5"/>').join('')+[1,7,15,22,30].map(t=>'<text x="'+x(t)+'" y="186" font-size="16" text-anchor="middle" fill="#566157">'+t+'일</text>').join('')+'</svg>'
}
function stopLife(){
 clearInterval(interval);interval=0
 document.querySelectorAll('.actor label').forEach((label,k)=>label.textContent=worlds[k]);if(el('todayLine'))el('todayLine').hidden=true;if(el('playButton')){el('street').classList.remove('walking');el('playButton').innerHTML=ico('play')+'<span>'+(current===30?'30일 재생':'계속 재생')+'</span>';el('playButton').setAttribute('aria-label','30일 재생')}
}
function playLife(){
 if(interval)return stopLife()
 if(current>=30)current=1
 el('street').classList.add('walking')
 el('playButton').innerHTML=ico('pause')+'<span>일시정지</span>';el('playButton').setAttribute('aria-label','일시정지')
 interval=setInterval(()=>{current++;if(current>=30)stopLife();paintDay()},550)
 paintDay()
}
function ticketLife(k){
 activeReceipt=k
 const s=active(),d=sim.days[current],list=summarizeLife(sim,current),left=s.budget-d.totals[k]
 open(worlds[k]+' 영수증','<div class="tabs">'+worlds.map((t,i)=>button('ticket:'+i,t,i===k?'sel':'')).join('')+'</div><div class="slot w'+k+'"><span class="small">'+(demoMode?'예시 · ':'')+'1~'+current+'일 누적 · '+(k?'대안 시뮬레이션':only?'기록만':'기록 + 예상')+'</span><div class="big">'+won(d.totals[k])+'</div>'+(left<0?'초과 ':'잔액 ')+won(Math.abs(left))+' · 이동·구매 약 '+d.mins[k]+'분</div>'+
 '<div class="families gap">'+groupedPanel(list,k,a=>{
  const types={}
  for(const r of a.rows){const p=r.picks[k],kind=r.rec&&(!k||!menu[r.cat]||p===r.picks[0])?'기록':p.source||'가정',key=p.name+'/'+p.cost+'/'+kind
   types[key]??={p,n:0,kind};types[key].n++}
  return '<div class="line"><b>'+a.label+(menu[a.c]?' · '+a.n+'회':'')+'</b><b>'+won(a.totals[k])+'</b></div>'+Object.values(types).map(t=>'<p class="small">'+safe(t.p.name)+'　'+won(t.p.cost)+' × '+t.n+' · '+t.kind+'</p>').join('')+(menu[a.c]?'<div class="meta"><span>'+badge(menu[a.c])+'</span>'+button('branch:'+a.c,'근거와 대안','bare')+'</div>':'')
 })+'</div><p class="small gap">시간은 입력한 가정값입니다. 멤버십 등은 같은 용도의 비용만 비교하고 혜택 차이는 계산하지 않아요.</p>'+button('share','세 영수증 저장','green full'))
}
function dayLife(){
 const d=sim.days[current]
 open(current+'일 차의 선택','<div class="row">'+button('dayprev','전날','light',current===1?'disabled':'')+button('daynext','다음 날','light',current===30?'disabled':'')+'</div>'+(d.events.map(r=>'<h3>'+pathLife(r.cat)+(r.rec?' · 기록':r.rush?' · 바쁜 날':'')+'</h3>'+r.picks.map((x,k)=>'<div class="line w'+k+'"><div><b><i class="dot"></i> '+worlds[k]+'</b><small>'+safe(x.name)+' · '+x.mins+'분</small></div>'+won(x.cost)+'</div>').join('')+(menu[r.cat]?button('branch:'+r.cat,'선택 근거 보기','bare'):'')).join('')||'<p class="gap">이날은 예정된 지출이 없어요.</p>')+button('add:'+current,'이날 지출 기록','green full'))
}
function branch(c){
 const s=active(),g=sim.groups[c],a=summarizeLife(sim,current).find(v=>v.c===c)
 const groupRows=sim.queue.filter(r=>r.cat===c&&r.day<=current)
 const selected=[...new Set(groupRows.map(r=>r.picks[2].name))]
 const ai=g.options[0]
 const diff=a?a.totals[1]-a.totals[0]:0
 const unitNote=g.i===1?'가격이 다른 1인 식사끼리 비교해요. 양과 구성은 다를 수 있어요.':g.i===7?'고객 응대에 관한 질문이에요. 요금은 예시이며 데이터 용량과 할인 기간이 다를 수 있어요.':g.i===8?'가성비 관련 응답을 사용해요. 지점, 약정, 가입비에 따라 실제 금액이 달라요.':g.i===9?'20회분으로 맞춘 가정 단가예요. 실제 포장과 사용량에 따라 달라요.':g.i===6?'멤버십 혜택과 월 사용 빈도는 다를 수 있어요.':'주문 옵션, 지점, 할인, 배달료는 별도예요.'
 open(g.label+' 선택 실험','<div class="meta">'+badge(g)+'</div><p class="small">'+g.unit+' · '+groupRows.length+'회 비교</p><p class="small">'+unitNote+'</p><div class="slot"><b>AI 경로는 '+safe(ai.name)+'</b><p>현실 경로와 비교하면 '+costDiff(diff)+'. '+(s.pins[c]?'맞춤 경로는 선택한 항목으로 고정했어요.':'맞춤 경로는 가격, 거리, 바쁜 날과 내 평가를 함께 반영해요.')+'</p><p>맞춤 선택　'+safe(selected.join(', ')||'해당 기간 지출 없음')+'</p></div>'+
 '<h3>맞춤 경로의 '+g.label+' 바꾸기</h3><p class="small">이번 비교 기간의 모든 '+g.label+' 선택이 바뀌어요. 아래 차액은 현재 맞춤 합계 기준이에요.</p><div class="actions">'+button('pin:'+c+':auto','자동 선택',!s.pins[c]?'green':'light')+button('pin:'+c+':mine','현실과 같게',s.pins[c]==='mine'?'green':'light')+'</div>'+
 g.options.map(p=>{
 const delta=p.cost*groupRows.length-(a?.totals[2]||0)
 const ref=reference[p.id],proof=p.proof
 const example=scoreLife(p,s,sim.model,c,false)
 return '<div class="opt"><div class="row"><b>'+p.rank+'. '+safe(p.name)+'</b>'+button('pin:'+c+':'+p.id,s.pins[c]===p.id?'고정 중':'이걸로 고정',s.pins[c]===p.id?'green':'outline')+'</div><p>'+safe(p.what)+' · '+won(p.cost)+' · '+p.mins+'분</p><p class="'+(delta<0?'gain':'')+'">'+costDiff(delta)+(Math.abs(example.pref)>.01?' · 내 평가 반영 '+(example.pref>0?'↑':'↓'):'')+'</p><p>'+(proof?proof.hits+'건에서 언급 · '+safe(proof.models.join(', ')):'공개 순위 저장본')+'</p><div class="meta">'+button('price:'+p.id,ico('edit')+p.source+' 수정','bare')+(ref?anchor(ref[0],p.source==='메뉴 조회'?'공식 메뉴':ref[1]):anchor('https://search.naver.com/search.naver?query='+encodeURIComponent(p.name+' '+p.what+' 가격'),'가격 찾아보기'))+'</div></div>'
 }).join('')+'<p class="small gap">현재 단가가 있는 후보만 비교해요. AI 경로는 응답에 자주, 앞쪽에 등장한 브랜드를 골라요. 공식 종합 순위와 다를 수 있어요. 이동·구매 시간은 수정 가능한 가정이에요.</p>'+button('close','비교 화면으로','black full gap'))
}
function priceLife(id){
 const p=sim.groups[+id[0]].options.find(x=>x.id===id)
 open(p.name+' 단가와 시간','<p>'+safe(p.what)+'</p><p class="small">이 가격은 두 AI 경로에 모두 적용돼요. 현실에서 결제한 금액은 바뀌지 않아요.</p><div class="grid2 gap">'+fieldLife('한 번에 내는 금액(원)',inputNum('itemcost',p.cost))+fieldLife('왕복·구매 시간(분)',inputNum('itemmins',p.mins,1440))+'</div><div class="actions">'+button('default:'+id,'기본값 복원')+button('applyprice:'+id,'변경 적용','green')+'</div>'+(feedLife.research?'<div id="research" class="slot">'+button('research:'+id,'웹에서 가격 검토')+'<p class="small">공개 메뉴명만 OpenAI에 전송해요. 기록과 예산은 보내지 않아요.</p></div>':''))
}
function sourcesLife(){
 open('추천과 단가의 출처','<p>'+sourceLine()+'</p><p class="small">각 질문에서 가격이 있는 브랜드를 골라 AI별 답변 순서와 언급 횟수를 합산해요. 가격과 이동 시간은 AI 추천 순위에 포함되지 않아요.</p>'+sim.groups.map(g=>'<div class="opt"><b>'+g.label+' · '+g.options[0].name+'</b><p>'+badge(g)+'</p>'+button('branch:'+g.i,'단가와 순서 확인','bare')+'　'+anchor('/compare/'+g.slug,'항목별 설명')+'</div>').join('')+'<p class="gap">공식 메뉴 조회 '+Object.keys(feedLife.offers||{}).length+'건 / 2건 · 자동으로 확인되지 않은 단가는 참고 가격이나 가정값을 써요. 선택 근거에서 직접 수정할 수 있어요.</p><div class="actions">'+button('refresh','다시 불러오기','light')+anchor('/method','전체 계산 원리')+'</div>')
}
const iconsFamily=[
 'M4 3v5a3 3 0 0 0 6 0V3M7 3v18M19 21V3q-5 2-5 10h5',
 'M5 18V6q0-3 7-3t7 3v12H5ZM5 12h14M8 15h1m6 0h1M5 7h14M7 18v3m10-3v3',
 'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',
 'M6 3h12v18H6zM10 6h4m-3 12h2',
 'M4 8h16l1 13H3zM8 10V6a4 4 0 0 1 8 0v4',
 'M12 21 4 13C-3 5 7 0 12 7c5-7 15-2 8 6zM4 12h4l2-3 3 6 2-3h5',
 'M4 5h16v5a2 2 0 0 0 0 4v5H4v-5a2 2 0 0 0 0-4zM14 5v2m0 4v2m0 4v2',
 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 'M3 6h18v14H3zM3 6l13-3v3M21 11h-6v4h6'
]
const familyMark=g=>'<span class="emblem f'+g.i+'"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+iconsFamily[g.i]+'"/></svg></span>'
const parentLife=c=>lifeTree.find(g=>g.ids.includes(c))
const pathLife=c=>parentLife(c).title+' · '+itemLabel(c)
const commonField=c=>c===-1?'fixed':'common'+c
function selectCategory(i,v){
 return '<select id="cat'+i+'">'+lifeTree.map(g=>'<optgroup label="'+g.title+'">'+g.ids.filter(c=>c>=0).map(c=>'<option value="'+c+'" '+(c===v?'selected':'')+'>'+itemLabel(c)+'</option>').join('')+'</optgroup>').join('')+'</select>'
}
function familySummary(g,note,cost){
 return '<summary>'+familyMark(g)+'<span class="familyTitle"><b>'+g.title+'</b><small>'+note+'</small></span>'+cost+'<span aria-hidden="true" class="arrowLife"></span></summary>'
}
function groupedPanel(rows,k,fn){
 return groupedLife(rows,k??0).map(g=>{
  const n=g.items.filter(r=>menu[r.c]).length
  const note=k===null?n?'AI '+costDiff(g.totals[1]-g.totals[0]):'세 경로 동일':g.items.map(a=>a.label).join(', ')
  return '<details class="family">'+familySummary(g,note,'<b>'+won(g.totals[k??0])+'</b>')+'<div class="subLife">'+g.items.map(fn).join('')+'</div></details>'
 }).join('')
}
function configure(newStart=false){
 draft=structuredClone(newStart?setupLife():active())
 profileWas='';if(newStart){draft.start=dates();draft.habit.fill(0);draft.fixed=0}
 draft.fresh=newStart
 const context=newStart?'생활 패턴을 고르면 예시 금액이 채워져요. 내 상황에 맞게 바꿔 보세요.':demoMode?'예시 생활을 편집 중이에요. 내 기록과는 별개예요.':'이미 기록한 결제와 별점은 그대로 유지해요.'
 const groupSettings=lifeTree.map(g=>{
  const standard=g.ids.filter(c=>!menu[c]),compare=g.ids.filter(c=>menu[c])
  const monthly=standard.map(c=>'<label class="monthly"><span>'+itemLabel(c)+'</span><span>'+inputNum(commonField(c),c===-1?draft.fixed:draft.monthly[c]||0)+' 원</span></label>').join('')
  const choices=compare.map(c=>{
   const recurring=billLife(c)
   const input=(k,i)=>inputNum(k+c,draft[k][c],[90,9999999,1440][i]).replace('<input','<input aria-label="'+itemLabel(c)+' '+['월 횟수','회당 원','시간 분'][i]+'"')
   return '<div class="habitRow"><div><b>'+itemLabel(c)+'</b><small>'+(recurring?'월 이용료':c===9?'캡슐 20회분':c===1?'한 끼':c===0?'한 잔':c===2?'한 마리':c===3?'한 판':c===4?'세트':'한 개')+'</small></div><span>'+input('habit',0)+(recurring?'건':'회')+'</span><span>'+input('usual',1)+'원</span></div>'
  }).join('')
  return '<details class="family" id="family'+g.i+'">'+familySummary(g,g.hint,'<b id="sub'+g.i+'"></b>')+'<div class="subLife"><div class="tinyTitle">월 지출 · 세 경로 동일</div>'+monthly+
   (compare.length?'<div class="tinyTitle compareTitle">AI 비교 · 월 횟수 × 한 번에 쓰는 금액</div>'+choices+'<p class="small">'+(g.i===3?'휴대폰 요금은 통신비 또는 알뜰폰 중 한 곳에만 입력하세요. ':g.i===0?'그 외 식비에는 아래에서 비교하는 메뉴를 제외하세요. ':'')+'0회인 항목은 건너뛰어요.</p>':'')+
   (g.i===8?'<p class="small">기타 고정비는 기존 공통 생활비예요. 다른 항목에 옮겨 적은 금액은 여기서 빼 주세요.</p>':'')+'</div></details>'
 }).join('')
 open(newStart?'내 한 달 시작하기':'생활 설정','<div class="plan"><p class="small">'+context+'</p>'+
 (newStart?'<div class="presets">'+[...scenariosLife.map(a=>a.name),'직접 입력'].map((name,i)=>button('preset:'+i,name,'','aria-pressed="'+(i===3)+'"')).join('')+'</div>':'')+
 '<label class="budgetLine">월 생활비 예산<span>'+inputNum('budget',draft.budget,99999999,1000)+' 원</span></label>'+
 '<details class="textEntry" id="textEntry"><summary>문장으로 한 번에 입력하기<span class="arrowLife"></span></summary>'+
 '<label class="field">평소 생활<textarea id="profile" rows="3" maxlength="400" placeholder="예산 120만원, 월세 45만원, 교통비 6만원, 커피 주 3회 3500원"></textarea></label><div class="actions">'+button('parse','문장 반영하기','light')+button('example','예문 넣기','bare')+'</div></details><div id="parsed" role="status"></div>'+
 '<div class="row listTitle"><b>어디에 얼마나 쓰나요?</b><small>한 달 기준</small></div><div class="families">'+groupSettings+'</div>'+
 '<details class="textEntry"><summary>시간과 추천 기준 조정<span class="arrowLife"></span></summary>'+
 '<div class="grid2 gap">'+fieldLife('바쁜 날(월)',inputNum('rush',draft.rush,30))+fieldLife('맞춤 추천 기준','<input id="priority" type="range" min="0" max="100" value="'+draft.priority+'">')+'</div><div class="row small"><span>바쁜 날엔 시간에 가중치를 둬요.</span><span id="priorLabel"></span></div>'+
 '<div class="tinyTitle">한 번에 걸리는 왕복·구매 시간</div>'+menu.map(g=>'<label class="monthly" '+(billLife(g.i)?'hidden':'')+'>'+g.label+'<span>'+inputNum('minutes'+g.i,draft.minutes[g.i],1440)+' 분</span></label>').join('')+'</details>'+
 '<div class="sticky planBottom"><div><small>30일 예상 지출</small><b id="costPreview"></b></div>'+button('apply','30일 비교하기','green')+'</div></div>')
 sheet.querySelectorAll('input').forEach(i=>i.oninput=previewLife)
 previewLife()
}
function presetLife(i){
 const s=setupLife()
 if(i===3)s.habit.fill(0);else useScenario(s,i)
 for(const k of ['budget','fixed'])el(k).value=s[k]
 for(const g of sharedLife)el(commonField(g.i)).value=s.monthly[g.i]||0
 for(const k of ['habit','usual'])for(const g of menu)el(k+g.i).value=s[k][g.i]
 sheet.querySelectorAll('.presets button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.go==='preset:'+i))
 el('parsed').textContent='';profileWas=el('profile').value=''
 previewLife()
}
function readSettings(){
 const s={...draft,monthly:{}}
 for(const k of ['budget','fixed','priority','rush'])s[k]=Number(el(k).value)
 for(const k of ['habit','usual','minutes'])s[k]=menu.map(g=>Number(el(k+g.i).value))
 for(const g of sharedLife)s.monthly[g.i]=Number(el(commonField(g.i)).value)
 return s
}
function previewLife(){
 const s=readSettings()
 s.habit=s.habit.map(x=>bounded(x,0,90))
 const simNow=simulateLife(s,feedLife)
 const sums=groupedLife(summarizeLife(simNow,30))
 for(const g of lifeTree){
  const value=sums.find(t=>t.i===g.i)?.totals[0]||0
  el('sub'+g.i).textContent=value?won(value):'입력'
  el('sub'+g.i).className=value?'':'unset'
 }
 const amount=simNow.days[30].totals[0]
 el('costPreview').textContent=won(amount);el('costPreview').className=amount>s.budget?'red':''
 el('priorLabel').textContent='' + (s.priority<35?'가격 우선':s.priority>65?'시간 우선':'균형 있게')
}
function parseLife(){
 profileWas=el('profile').value;const t=profileLife(profileWas)
 const changed=[]
 for(const [i,v] of Object.entries(t.monthly)){el(commonField(+i)).value=v;changed.push(itemLabel(+i))}
 for(const [k,name] of Object.entries({budget:'월 예산',fixed:'기타 고정비',priority:'우선순위'}))if(t[k]!=null){el(k).value=t[k];changed.push(name)}
 for(const k of ['habit','usual'])for(const [i,v] of Object.entries(t[k])){el(k+i).value=v;changed.push(menu[i].label)}
 el('parsed').innerHTML='<p class="alert">'+(changed.length?[...new Set(changed)].join(' · ')+' 반영. 목록에 없는 조건도 있으니 숫자를 확인해 주세요.':'월 예산이나 주·월 횟수, 회당 금액을 인식하지 못했어요. 예문을 참고해 주세요.')+'</p>'
 previewLife()
}
function validLife(){
 for(const field of sheet.querySelectorAll('input,select,textarea'))if(!field.checkValidity()){if(field.closest('details'))field.closest('details').open=true;field.reportValidity();return false}
 return true
}
function applyLife(){
 if(el('profile').value.trim()&&profileWas!==el('profile').value){
  parseLife();el('parsed').scrollIntoView({block:'center'});el('parsed').innerHTML+='<b>반영한 숫자를 확인한 뒤 비교하기를 한 번 더 눌러 주세요.</b>';return
 }
 if(!validLife())return
 draft=readSettings()
 if(!draft.habit.some(Boolean)&&!draft.records.length&&!draft.fixed&&!Object.values(draft.monthly).some(Boolean)){
  el('parsed').innerHTML='<p class="alert">한 가지 이상 금액이나 횟수를 입력해 주세요.</p>';el('parsed').scrollIntoView({block:'center'});return
 }
 if(draft.fresh){demoMode=false;delete draft.fresh}
 if(demoMode)example=draft;else user=draft
 only=false;screen='home';current=30;syncLife('같은 횟수로 한 달을 비교했어요');window.scrollTo(0,0)
}
function dataSourceNotice(){
 return demoMode?'<p class="alert">예시 체험 중이에요. 여기서 추가한 기록은 개인 데이터에 남지 않아요. '+button(user?'mine':'setup',user?'내 생활로 돌아가기':'내 생활로 시작','bare')+'</p>':''
}
function ledgerLife(){
 const s=active(),list=s.records.map((r,i)=>({...r,i})).reverse()
 root.innerHTML='<div class="head"><div><h1>소비 기록</h1><p>항목별로 실제 지출을 반영해 예상액을 조정해요.</p></div>'+button('add',ico('plus')+'기록 추가','green')+'</div>'+dataSourceNotice()+'<div class="box"><h2>이번 30일 · '+sim.records.length+'건</h2><div class="big">'+won(sim.records.reduce((n,r)=>n+r.amount,0))+'</div><p class="small">기록한 결제 금액만 더했어요. 미리 설정한 예상 지출은 제외했어요.</p><div class="actions">'+button('actual','기록만 비교')+button('cycle','새 30일 시작','outline')+'</div></div><section class="box"><h2>전체 내역</h2>'+ (list.map(r=>button('edit:'+r.i,'<div><b>'+safe(r.name)+'</b><small>'+r.cycle+'회차 · '+r.day+'일 차 · '+pathLife(r.cat)+'</small></div><div><b>'+won(r.amount)+'</b><small>'+(!menu[r.cat]?'공통':r.stars?'★ '+r.stars+'점':'평가하기')+' · 수정</small></div>','flat')).join('')||'<p>커피 한 잔부터 기록해 보세요.</p>')+'</section>'
}
function learnLife(){
 const s=active(),rated=s.records.filter(r=>r.stars&&menu[r.cat])
 const untrained=simulateLife({...s,records:s.records.map(r=>({...r,stars:0}))},feedLife,only)
 const shifts=sim.queue.map((r,i)=>({r,p:untrained.queue[i].picks[2]})).filter(({r,p})=>r.picks[2].id!==p.id)
 const diff=sim.days[30].totals[2]-untrained.days[30].totals[2]
 root.innerHTML='<div class="head"><div><h1>학습 노트</h1><p>같은 생활에서 내 평가만 뺐을 때와 비교합니다.</p></div>'+button('add','경험 평가하기','green')+'</div>'+dataSourceNotice()+'<section class="box"><h2>평가가 바꾼 선택</h2><div class="stats"><div><small>학습한 경험</small><b>'+sim.model.n+'건</b></div><div><small>달라진 선택</small><b>'+shifts.length+'회</b></div><div><small>30일 비용 차이</small><b>'+costDiff(diff)+'</b></div></div>'+
 (shifts.length?shifts.slice(0,5).map(({r,p})=>'<div class="line"><div><b>'+r.day+'일 차 · '+menu[r.cat].label+'</b><small>'+safe(p.name)+' 대신 '+safe(r.picks[2].name)+'</small></div>'+costDiff(r.picks[2].cost-p.cost)+'</div>').join(''):'<p class="gap">아직 1순위가 바뀌지 않았어요. 실제 경험에 별점을 남기면 다음 비교에 반영해요.</p>')+'</section>'+
 '<section class="box"><h2>내가 만족한 조건</h2><p class="small">브랜드와 비용, 시간의 영향은 최근 기록을 더 중요하게 반영해요. 직접 고정한 항목은 바꾸지 않아요.</p>'+menu.map(g=>{
 const rows=rated.filter(r=>r.cat===g.i);if(!rows.length)return ''
 const by=(rush)=>rows.filter(x=>x.rush===rush)
 const avg=z=>z.length?(z.reduce((t,x)=>t+x.stars,0)/z.length).toFixed(1)+'점 ('+z.length+'건)':'기록 없음'
 return button('branch:'+g.i,'<div><b>'+pathLife(g.i)+' · '+avg(rows)+'</b><small>바쁠 때 '+avg(by(true))+' / 여유 있을 때 '+avg(by(false))+'</small></div><span>선택 근거</span>','flat')
 }).join('')+button('ledger','내 별점 수정하기','light gap')+'</section><div class="box"><h2>배우는 것과 모르는 것</h2><p>별점 3점을 기준으로 좋아한 브랜드와 가격·시간 조건을 배웁니다. 최근 평가 150건을 쓰며, 기록이 적을수록 영향은 작아요. 선택하지 않은 대안에는 별점을 만들지 않아요.</p>'+anchor('/method','계산 자세히 보기')+'</div>'
}
function makeEntry(day){
 instantMode=demoMode&&!user
 editAt=-1
 open('지출 기록하기',(instantMode?'<p class="slot">저장하면 예시와 별개로 내 기록을 시작해요. 월 예산은 생활 설정에서 바꿀 수 있어요.</p>':dataSourceNotice())+'<p class="small">여러 건을 적어도 돼요. 금액 뒤에 원을 붙여 주세요.</p><label class="field gap">오늘 쓴 돈<textarea rows="3" id="sentence" maxlength="700" placeholder="버스 1,500원, 학식 5500원, 교재 2만 2천원"></textarea></label><div class="actions">'+button('extract:'+day,'내역 확인','green')+button('manual:'+day,'직접 입력','outline')+'</div><div id="entryStatus"></div><div class="slot"><label class="btn outline">'+ico('camera')+'영수증 사진 읽기<input hidden id="photo" type="file" accept="image/jpeg,image/png,image/webp"></label><p class="small">한국어 인식 도구를 처음에 내려받아요. 사진은 기기에서 처리합니다. 카드번호와 개인정보는 가려 주세요.</p><div id="photoState" role="status"></div></div>')
 el('photo').onchange=e=>readReceipt(e.target.files[0],day)
 el('sentence').focus()
}
let ocrJob=0
async function readReceipt(file,day){
 if(!file)return
 const node=el('photoState'),job=++ocrJob
 let worker
 try{
  if(file.size>12000000)throw Error('size')
  node.textContent='인식 도구 준비 중…'
  if(!window.Tesseract)await new Promise((resolve,reject)=>{const t=document.createElement('script');t.src='/ocr.js';t.onload=resolve;t.onerror=reject;document.head.appendChild(t)})
  worker=await window.Tesseract.createWorker('kor',1,{logger:m=>{node.textContent=m.status==='recognizing text'?'영수증 읽는 중 '+Math.round(100*m.progress)+'%':'한글 인식 파일 준비 중…'}})
  if(job!==ocrJob||!node.isConnected)return
  const {data}=await worker.recognize(file)
  const lines=data.text.split('\n').filter(t=>/합계|총액|결제|받을금액|승인금액/.test(t.replace(/\s/g,'')))
  const price=lines.map(l=>l.match(/(?:\d{1,3}(?:,\d{3})+|\d{3,7})/g)?.at(-1)).filter(Boolean)[0]
  const item=menu.flatMap(g=>g.options).find(p=>p.aliases.some(n=>normLife(data.text).includes(normLife(n))))
  if(job!==ocrJob||!node.isConnected)return
  if(price)el('sentence').value=(item?.name||'기타 지출')+' '+price+'원'
  node.textContent=price?'결제액 후보를 찾았어요. 금액과 항목을 확인하고 내역 확인을 눌러 주세요.':'총액을 읽기 어려워요. 직접 입력하거나 더 선명한 사진을 골라 주세요.'
 }catch(e){node.textContent=e.message==='size'?'12MB 이하 사진을 선택해 주세요.':'인식 파일이나 사진을 읽지 못했어요. 직접 입력을 이용해 주세요.'}
 finally{worker?.terminate()}
}
function entryEditor(){
 open(editAt<0?'기록 확인 · '+batch.length+'건':'기록 수정','<p class="small">분류와 금액을 확인해 주세요. AI 비교 항목은 별점도 남길 수 있어요.</p>'+
 batch.map((r,i)=>'<section class="slot"><div class="grid2">'+fieldLife('항목명','<input maxlength="42" required id="name'+i+'" value="'+safe(r.name)+'">')+fieldLife('결제액(원)',inputNum('amount'+i,r.amount||'',99999999,1))+'</div><div class="grid2 gap">'+fieldLife('분야',selectCategory(i,r.cat))+fieldLife('며칠 차',inputNum('day'+i,r.day,30,1))+'</div><div class="grid2 gap">'+fieldLife('브랜드',brandPicker(i,r.cat,r.brand))+fieldLife('이동·구매(분)',inputNum('minutes'+i,r.minutes,1440))+'</div><label class="checkline"><input type="checkbox" id="rush'+i+'" '+(r.rush?'checked':'')+'>시간이 빠듯했어요</label><div class="grid2 gap">'+fieldLife('만족도',optLife('stars'+i,['미평가','1점 · 매우 불만','2점','3점 · 보통','4점','5점 · 매우 만족'].map((x,j)=>[j,x]),r.stars))+fieldLife('아쉬웠던 점',optLife('why'+i,[[0,'없음'],[1,'비쌌어요'],[2,'오래 걸렸어요']],r.why))+'</div><p class="small" id="hint'+i+'"></p></section>').join('')+
 '<div class="sticky row">'+(editAt>=0?button('delete','삭제','outline red'):'')+button('commit','확인하고 저장','green')+'</div>')
 batch.forEach((r,i)=>{
  const change=()=>{
   const c=+el('cat'+i).value
   for(const k of ['brand','minutes','rush','stars','why']){
    const field=el(k+i)
    field.disabled=!menu[c]||(billLife(c)&&['minutes','rush'].includes(k))
    field.closest('label').hidden=field.disabled
   }
   el('hint'+i).textContent=!menu[c]?pathLife(c)+' · 세 경로에 같은 금액을 반영해요. AI 학습에서 제외해요.':'이번 달 예상 '+pathLife(c)+' 한 건을 대체해요. 예상 횟수를 넘으면 세 경로에 추가돼요.'
  }
  change()
  el('cat'+i).onchange=()=>{const c=+el('cat'+i).value;el('brand'+i).outerHTML=brandPicker(i,c,'');el('minutes'+i).value=active().minutes[c]||0;change()}
 })
}
function brandPicker(i,c,v){return optLife('brand'+i,[['','그 외·모름'],...(menu[c]?.options||[]).map(p=>[p.id,p.name])],v)}
function readBatch(day,manual){
 const parts=manual?[{name:'',amount:0,cat:10,brand:''}]:extractLife(el('sentence').value)
 if(!parts.length){el('entryStatus').innerHTML='<p class="alert">결제 금액을 찾지 못했어요. 예를 들어 커피 3500원처럼 적어 주세요.</p>';return}
 batch=parts.map(r=>({...r,minutes:active().minutes[r.cat]||0,day,cycle:active().cycle,stars:0,why:0,rush:false}));entryEditor()
}
function commitEntry(){
 if(!validLife())return
 const entries=batch.map((r,i)=>{
  const get=k=>el(k+i).value
  return {name:get('name').trim()||'기타',amount:+get('amount'),day:+get('day'),minutes:el('minutes'+i).disabled?0:+get('minutes'),cycle:r.cycle,cat:+get('cat'),brand:get('brand'),stars:menu[+get('cat')]?+get('stars'):0,why:menu[+get('cat')]?+get('why'):0,rush:!el('rush'+i).disabled&&el('rush'+i).checked}
 })
 if(instantMode){instantMode=false;user=setupLife();user.fixed=0;user.habit.fill(0);user.start=dates();user.cycle=active().cycle;demoMode=false;only=true}
 if(editAt<0)active().records.push(...entries);else active().records[editAt]=entries[0]
 current=30;syncLife('기록 '+entries.length+'건 반영 · '+entries.filter(r=>r.stars&&menu[r.cat]).length+'건 학습')
}
function shareLife(){
 const d=sim.days[current],s=active(),text='AI대로 살면 · '+current+'일 차 '+(demoMode?'예시 ':'')+(only?'기록 비교':'생활비 예상')+'\n'+worlds.map((w,k)=>w+'　'+won(d.totals[k])).join('\n')+'\nAI 추천대로라면 '+costDiff(d.totals[1]-d.totals[0])+'\n'+sourceLine()+'\n'+location.origin
 open('비교 결과 저장','<p class="small">금액이 포함된 요약이에요. 이름과 개별 기록은 포함하지 않아요.</p><div class="slot" style="white-space:pre-line">'+safe(text)+'</div><div class="actions">'+button('savepic','이미지 저장','green')+button('copyresult','텍스트 복사','outline')+button('print','인쇄','outline')+'</div><p id="copyState"></p>')
 el('sheet').dataset.summary=text
}
async function pictureLife(){
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1330
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#fafbf6';ctx.fillRect(0,0,1080,1330)
 const t=(text,y,size,x=65,color='#1c2524',weight=750)=>{ctx.fillStyle=color;ctx.font=weight+' '+size+'px sans-serif';ctx.fillText(text,x,y,950)}
 t('AI대로 살면',112,65);t('같은 한 달, 세 가지 영수증',183,42)
 async function bitmap(src){const img=new Image();img.src=src;await img.decode();return img}
 try{
 ctx.drawImage(await bitmap('/seoul.webp'),0,230,1080,360)
 for(let i=0;i<3;i++){
  const svg=sprite(i).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="88" height="100" ')
  ctx.drawImage(await bitmap('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)),136+360*i,445,88,100)
 }
 }catch{}
 t((demoMode?'예시 · ':'')+current+'일 차 · '+(only?'기록만 비교':'30일 예상 중 누적 지출'),671,34)
 worlds.forEach((w,k)=>{
  const y=772+k*118
  t(w,y,40,65,['#b94a2a','#754bc2','#077254'][k]);ctx.textAlign='right';t(won(sim.days[current].totals[k]),y,50,1015);ctx.textAlign='left'
  ctx.fillStyle='#dce1dc';ctx.fillRect(65,y+36,950,2)
 })
 const stamp=Object.values(feedLife.groups||{})[0]?.week||edition
 t('출처 GenRank.com API · '+stamp+' 주간 자료 기반 · 가격 및 시간 가정 포함',1150,28,65,'#516159',500)
 t(location.host,1234,30)
 const link=document.createElement('a');link.download='AI대로-살면-'+current+'일.png';link.href=canvas.toDataURL();link.click()
}
function manageData(){
 open('내 데이터 관리','<p>생활 설정, 지출, 별점은 이 브라우저에만 저장해요. 다른 기기로 옮기려면 백업을 내보내세요. 예시 기록은 저장하지 않아요.</p><p class="gap">GenRank와 메뉴 조회에는 정해진 공개 질문과 메뉴만 사용합니다. 영수증 인식은 브라우저에서 실행하며 인식용 파일을 외부에서 내려받아요.</p><div class="actions">'+(user?button('backup','내보내기','green')+button('wipe','내 기록 지우기','outline red'):'')+'<label class="btn outline">백업 복원<input id="restore" type="file" accept=".json" hidden></label></div><p id="backupState" class="small"></p>'+button(demoMode&&user?'mine':'demo',demoMode&&user?'내 생활로 돌아가기':'예시 체험으로 전환','light full gap'))
 el('restore').onchange=async e=>{
 try{
  const f=e.target.files[0];if(!f||f.size>5000000)throw Error()
  const obj=JSON.parse(await f.text())
  if(obj.version!==1||!validBackup(upgradeLife(obj.state)))throw Error()
  backup=obj.state
  confirmLife('백업을 복원할까요?',backup.records.length+'건의 기록으로 현재 설정과 기록이 대체됩니다.','doRestore','복원')
 }catch{el('backupState').textContent='이 서비스에서 내보낸 올바른 백업 파일을 선택하세요.'}
 }
}
function validBackup(s){
 const int=(n,m=99999999)=>Number.isInteger(n)&&n>=0&&n<=m
 const opt=k=>typeof k==='string'&&menu.some(g=>g.options.some(o=>o.id===k))
 return s&&int(s.budget)&&s.budget>=1000&&int(s.fixed)&&int(s.cycle)&&int(s.priority,100)&&int(s.rush,30)&&/^\d{4}-\d{2}-\d{2}$/.test(s.start)&&['habit','usual','minutes'].every((k,i)=>Array.isArray(s[k])&&s[k].length===menu.length&&s[k].every(v=>int(v,[90,9999999,1440][i])))&&s.monthly&&typeof s.monthly==="object"&&Object.entries(s.monthly).every(([c,n])=>sharedLife.some(g=>String(g.i)===c)&&int(n))&&Array.isArray(s.records)&&s.records.length<20000&&s.records.every(r=>int(r.day,30)&&r.day>0&&int(r.cycle)&&int(r.amount)&&int(r.minutes,1440)&&int(r.stars,5)&&int(r.why,2)&&int(r.cat,lifeLabels.length-1)&&typeof r.rush==='boolean'&&typeof r.name==='string'&&r.name.length<=42&&(!r.brand||opt(r.brand)))&&Object.entries(s.prices).every(([k,v])=>opt(k)&&int(v.cost)&&int(v.mins,1440))&&Object.entries(s.pins).every(([k,v])=>/^[0-9]$/.test(k)&&(v==='mine'||opt(v)&&v[0]===k))
}
function confirmLife(title,desc,act,label){
 open(title,'<p>'+safe(desc)+'</p><div class="actions">'+button('close','취소')+button(act,label,'black')+'</div>')
}
const busySwitch=()=>sheet.open&&el('dialogTitle')?.textContent==='추천과 단가의 출처'
async function loadLife(){
 try{
  const r=await fetch('/api/receipt',{cache:'no-store',signal:AbortSignal.timeout(15800)})
  if(!r.ok)throw Error()
  feedLife=await r.json()
 }catch{feedLife={}}
 if(!sheet.open&&!interval){
  const expanded=Array.from(root.querySelectorAll('.family[open]')).map(d=>d.querySelector('.familyTitle b')?.textContent)
  renderLife()
  root.querySelectorAll('.family').forEach(d=>{if(expanded.includes(d.querySelector('.familyTitle b')?.textContent))d.open=true})
 }
 else{sim=simulateLife(active(),feedLife,only);if(screen==='home')paintDay();if(busySwitch())sourcesLife()}
}
document.addEventListener('click',async ev=>{
 const b=ev.target.closest('[data-go]');if(!b)return
 const [a,arg,val]=b.dataset.go.split(':'),c=Number(arg),s=active()
 if(a==='play')return playLife()
 stopLife()
 if(a==='close'){sheet.close();return}
 if(['home','ledger','learn','actual','all','mine','demo'].includes(a)){
  sheet.close()
  if(a==='actual'||a==='all'){if(screen!=='home')window.scrollTo(0,0);only=a==='actual';current=30}
  if(a==='demo'||a==='mine'){demoMode=a==='demo';only=false;current=30}
  screen=['learn','ledger'].includes(a)?a:'home';renderLife()
  if(!['actual','all'].includes(a))window.scrollTo(0,0)
  return
 }
 if(a==='economy'){
  const plan=budgetLife(s,sim);if(!plan)return
  lastPins={owner:s,pins:{...s.pins}}
  for(const t of plan.changes)s.pins[t.c]=t.p.id
  syncLife('맞춤 경로에만 반영했어요')
 }
 if(a==='undo'&&lastPins?.owner===s){s.pins=lastPins.pins;lastPins=null;syncLife('기존 선택으로 돌아왔어요')}
 if(a==='model'){
  const m=modelsNow[c]
  open(m.name+'의 영수증','<div class="big">'+won(m.sum)+'</div><p>모든 AI를 합친 경로보다 '+costDiff(m.sum-sim.days[current].totals[1])+'. 아래에는 이 AI가 응답한 분야만 표시합니다.</p>'+m.picks.map(([i,p])=>'<div class="opt"><b>'+menu[i].label+' · '+safe(p.name)+'</b><p>한 번에 '+won(p.cost)+' · 누적 '+costDiff(new Map(m.changes).get(i)||0)+'</p><p class="small">'+badge(menu[i])+'</p></div>').join('')+'<p class="small gap">같은 AI의 응답이 여러 개면 등장 순서의 역제곱근을 더해 최고점을 고릅니다. 직접 답변을 생성한 결과와 다를 수 있어요.</p>')
 }
 if(a==='first'){current=1;paintDay()}
 if(a==='ticket')ticketLife(c)
 if(a==='day'||a==='dayprev'||a==='daynext'){current=bounded(current+(a==='dayprev'?-1:a==='daynext'?1:0),1,30);paintDay();dayLife()}
 if(a==='sources')sourcesLife()
 if(a==='refresh'){b.disabled=true;b.textContent='조회 중…';await loadLife();if(sheet.open&&b.isConnected)sourcesLife()}
 if(a==='branch')branch(c)
 if(a==='pin'){
  lastPins=null
  if(val==='auto')delete s.pins[c];else s.pins[c]=val
  const before=sim.days[current].totals[2];saveNow();renderLife();const after=sim.days[current].totals[2]
  sheet.close();announce('맞춤 경로 변경 · '+costDiff(after-before)+(demoMode?' · 예시':''))
 }
 if(a==='price')priceLife(arg)
 if(a==='research'){
  b.disabled=true;b.textContent='공개 메뉴 조회 중…';const dest=el('research')
  try{const result=await(await fetch('/api/price/'+arg)).json()
   if(!result.sources)throw Error()
   dest.innerHTML='<p>'+safe(result.note)+'</p>'+result.sources.map(x=>anchor(x.url,x.title)).join(' · ')
  }catch{dest.textContent='근거가 있는 가격을 확인하지 못했어요. 직접 입력해 주세요.'}
 }
 if(a==='applyprice'||a==='default'){
  if(a==='default')delete s.prices[arg]
  else{if(!validLife())return;s.prices[arg]={mins:+el('itemmins').value,cost:+el('itemcost').value}}
  saveNow();renderLife();branch(+arg[0])
 }
 if(a==='setup'||a==='settings')configure(a==='setup')
 if(a==='preset')presetLife(c)
 if(a==='example')el('profile').value='생활비 120만원, 월세 45만원, 교통비 6만원, 통신비 3만원, 장보기 15만원, 한식 주 3회 8500원, 커피 주 4회 3000원, 헬스장 5만원'
 if(a==='parse')parseLife()
 if(a==='apply')applyLife()
 if(a==='add')makeEntry(c||(demoMode?1:limitDay()))
 if(a==='manual'||a==='extract')readBatch(c,a==='manual')
 if(a==='edit'){instantMode=false;editAt=c;batch=[{...s.records[c]}];entryEditor()}
 if(a==='commit')commitEntry()
 if(a==='delete')confirmLife('이 기록을 지울까요?','남은 기록으로 학습 결과를 다시 계산해요.','erase','삭제')
 if(a==='erase'){s.records.splice(editAt,1);syncLife('기록을 삭제했어요')}
 if(a==='cycle')confirmLife('새 30일을 시작할까요?','직전 기록은 학습에 남고, 이번 지출 합계는 새로 시작합니다. 직접 고정한 선택은 해제해요.','nextcycle','시작')
 if(a==='nextcycle'){lastPins=null;s.cycle++;s.start=dates();s.pins={};syncLife('새로운 30일을 시작합니다')}
 if(a==='share')shareLife()
 if(a==='savepic')await pictureLife()
 if(a==='print'){sheet.close();window.print()}
 if(a==='copyresult'){
  try{await navigator.clipboard.writeText(sheet.dataset.summary);el('copyState').textContent='복사했어요.'}
  catch{el('copyState').innerHTML='<textarea rows="5" readonly>'+safe(sheet.dataset.summary)+'</textarea>';el('copyState').querySelector('textarea').select()}
 }
 if(a==='privacy')manageData()
 if(a==='backup'){
  const u=URL.createObjectURL(new Blob([JSON.stringify({version:1,state:user})],{type:'application/json'}));const l=document.createElement('a');l.download='parallel-'+dates()+'.json';l.href=u;l.click();setTimeout(()=>URL.revokeObjectURL(u),5000)
 }
 if(a==='wipe')confirmLife('개인 기록을 모두 삭제할까요?','이 기기의 생활 설정과 지출, 평가가 삭제돼요. 백업이 없으면 복구할 수 없어요.','wiped','영구 삭제')
 if(a==='wiped'){
  try{localStorage.removeItem(storageKey)}catch{open('삭제 실패','기기 저장소에 접근할 수 없어요.');return}
  user=null;demoMode=true;only=false;current=30;screen='home';syncLife('개인 기록을 삭제했어요')
 }
 if(a==='doRestore'){user=backup;demoMode=false;only=false;current=30;screen='home';syncLife('백업을 복원했어요')}
})
sheet.addEventListener('click',ev=>{const r=sheet.getBoundingClientRect();if(ev.target===sheet&&(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom))sheet.close()})
renderLife()
loadLife()

const directItem=menu.find(g=>g.slug===new URLSearchParams(location.search).get('item'))
if(directItem){
 configure(!user)
 const section=el('family'+parentLife(directItem.i).i)
 section.open=true
 const field=el('habit'+directItem.i)
 field.scrollIntoView({block:'center'});field.focus({preventScroll:true})
}
