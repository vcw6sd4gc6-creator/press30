// These records use stable, normalized external titles, not indexes in the curated collection.
let interest7=[],demoInterest7=[]
try{interest7=JSON.parse(localStorage.getItem('np-interests')||'[]').filter(x=>x.type&&Array.isArray(x.tags))}catch{}
let outside=null,profile6=[],trial6=[],past6={},local6={},saved6
try{profile6=JSON.parse(localStorage.getItem('np-feedback')||'[]').filter(x=>x&&Array.isArray(x.tags)&&x.key)}catch{}
try{past6=JSON.parse(sessionStorage.getItem('np-shown')||'{}')||{}}catch{}
const ratings6=()=>demo?trial6:profile6
function store6(){
 if(demo)return
 try{localStorage.setItem('np-feedback',JSON.stringify(profile6));localStorage.setItem('np-interests',JSON.stringify(interest7))}catch{toast('이 탭에서만 보관할 수 있어요.')}
}
function mark6(sig,keys){
 past6[sig]=[...new Set(keys)]
 if(Object.keys(past6).length>60)delete past6[Object.keys(past6)[0]]
 if(!demo)try{sessionStorage.setItem('np-shown',JSON.stringify(past6))}catch{}
}
function clear6(){
 if(demo){trial6=[];demoInterest7=[]}else{profile6=[];interest7=[]}
 past6={};mark6('reset',[]);store6()
}
function localStart(){
 const sig=JSON.stringify([c.topic,c.like,c.who,c.mood,c.area,c.ban,c.time,c.money,c.rain,c.home,c.matchName,c.slot,c.avoid,c.refine,c.out,c.lookup,c.steps,c.activities,c.size,c.quiet,c.cheap,c.special,c.wants])
 local6={sig,prior:past6[sig]||[]}
}
function localList(rows){
 if(!local6.sig||c.matchName||c.goal&&memoryHint(input,c))return rows.slice(0,showAll?rows.length:5)
 const remain=rows.filter(x=>!local6.prior.includes(x.p.id))
 const list=remain.slice(0,showAll?remain.length:5)
 local6.more=remain.length-list.length
 mark6(local6.sig,local6.prior.concat(list.map(x=>x.p.id)))
 return list
}
function localButtons(){
 if(!local6.sig||c.matchName)return ''
 return '<div class="paging">'+(local6.more?btn('localNext','다른 추천 보기','primary')+btn('more','남은 '+local6.more+'개 모두 보기','outline'):showAll?btn('more','접기','outline'):'')+(local6.prior.length?btn('localAgain','처음부터 보기','plain'):'')+'</div>'
}
function extLocal(type){
 return catalog.filter(p=>p.g===(type==='film'?3:type==='book'?8:-1)).map(p=>{
  const tags=type==='book'?p.labels.filter(t=>t!==p.n):p.q===2?['로코','코미디','로맨스','미국']:['한국',p.tag]
  return {key:pureTitle(p.n),n:p.n,duration:type==='film'?p.t:0,tags,hints:[],origins:[],description:p.d,localId:p.id}
 })
}
function merged6(intent,remote){
 const local=extLocal(intent.type),db=new Map(local.map(p=>[p.key,p]))
 const records=combineSources(...remote)
 for(const x of records){
  const p=db.get(x.key)
  if(p){
   x.localId=p.localId;x.duration=p.duration;x.description=p.description
   x.tags=[...new Set(x.tags.concat(p.tags.filter(t=>!['미국','한국'].includes(t))))]
  }
 }
 if(!records.length||intent.time)records.push(...local.filter(p=>!records.some(r=>r.key===p.key)))
 return records
}
function prep6(j){
 j.sig=JSON.stringify([j.intent.type,...j.intent.must.slice().sort(),j.intent.ban,j.intent.mild,j.intent.year,j.intent.time,j.intent.or,j.filter,j.intent.hide,j.intent.similar?pureTitle(j.intent.similar):''])
 j.prior=past6[j.sig]||[]
}
async function get6(group){
 try{
  const res=await fetch('/discover/'+encodeURIComponent(group),{signal:AbortSignal.timeout(14500)})
  if(res.ok)return await res.json()
 }catch{}
 return {items:[],state:'offline'}
}
function startOutside(value){
 outside=null;localStart()
 let intent=discoveryIntent(value,c)
 if(c.safety)return false
 const area=!intent&&questionArea(value,c)
 const category=!intent&&(c.topic==='unknown'||area==='tech'||area&&/브랜드|프랜차이즈/.test(value))
 const supplement=!intent&&!category&&(area||['food','cafe','gift'].includes(c.topic))&&!c.ban?.length&&!c.area
 if(!intent&&!category&&!supplement)return false
 if(!intent)intent={type:'index',must:[],ban:[]}
 const j=outside={intent,primary:!supplement,busy:true,filter:'',shown:[],value}
 if(intent.type==='index'){
  fetchNearbyQuestion(j,area).then(pack=>{
   if(j!==outside||!pack)return
   j.busy=false;j.status=pack.state
   j.cats=findCategories(pack.items,c.lookup||value)
   if(j.primary&&!j.cats.length){j.primary=false;j.noExact=true}
   if(j.primary){
    j.intent.must=j.cats.map(t=>t.label)
    j.data=combineSources(j.cats.flatMap(k=>k.names.map(n=>({key:pureTitle(n),n,tags:[k.label],hints:[],origins:[],category:k.key}))))
    prep6(j);rank6(j)
   }
   refresh()
  })
 }else{
  j.filmPromise=get6(intent.type)
  load6(j)
 }
 return j.primary
}
async function load6(j){
 const key=wikiSelect({...j.intent,must:j.filter?[j.filter,...j.intent.must]:j.intent.must})
 const [base,wiki]=await Promise.all([j.filmPromise,key?get6('wiki-'+key):null])
 if(outside!==j)return
 j.busy=false;j.status=base.state;j.wiki=wiki?.items.length||0
 j.data=merged6(j.intent,[base.items,wiki?.items||[]])
 j.size=base.items.length
 const clean=clean6(j.value)
 j.intent.hide=j.data.filter(x=>x.key.length>1&&[x.key,clean6(x.n)].some(n=>clean.includes(n)&&/^(은|는|도|이|을|를|말고는)?(봤|해봤|읽었|제외|싫|말고|빼)/.test(clean.split(n).at(-1)))).map(x=>x.key)
 prep6(j);rank6(j);refresh()
}
function rank6(j){
 const ctx=j.intent
 const history=ratings6().slice()
 const pool=demo?demoInterest7:interest7
 for(const item of pool.slice(-30))history.push({...item,requested:true})
 if(!j.learned&&ctx.type!=='index'&&ctx.must.length){
  j.learned=true
  const record={type:ctx.type,tags:ctx.must}
  if(JSON.stringify(pool.at(-1))!==JSON.stringify(record)){
   pool.push(record);if(pool.length>30)pool.shift()
   store6()
  }
 }
 for(const x of j.data.filter(x=>x.localId)){
  const r=events.filter(e=>!e.query&&e.id===x.localId&&!e.other).at(-1)
  if(r)history.push({type:ctx.type,key:x.key,tags:x.tags,stars:r.stars,like:!r.stars})
 }
 const options=rankExternal(j.data,ctx.type==='index'?{...ctx,must:[]}:ctx,history,[],j.filter)
 const eligible=options.filter(p=>!j.prior.includes(p.key))
 j.total=options.length;j.left=Math.max(0,eligible.length-3)
 j.shown=eligible.slice(0,3)
 mark6(j.sig,j.prior.concat(j.shown.map(x=>x.key)))
}
async function fetchNearbyQuestion(j,area){
 if(!area)return get6('index')
 const weekly=area==='dining'?(/치킨/.test(j.value)?7:/한식/.test(j.value)?8:null):area==='coffee'&&/카페/.test(j.value)&&!/빵|디저트|베이커리/.test(j.value)?6:null
 if(weekly!==null){
  if(live.state==='loading')await initialFeed
  if(outside!==j)return
  const brands=live.brands?.[weekly]
  if(brands?.length){
   const [slug,label]=questions[weekly]
   j.status=live.state;j.busy=false;j.question={slug,label};j.intent.must=[label]
   j.data=combineSources(brands.map((b,i)=>({key:pureTitle(b.name),n:b.name,tags:[label],hints:[],origins:[{slug,label,week:live.weeks[weekly],models:b.mentions,pos:i+1}]})))
   prep6(j);rank6(j);refresh();return
  }
 }
 const list=await get6('questions-'+area)
 if(j!==outside)return
 const match=nearestQuestion(j.value,list.items)
 if(!match)return get6('index')
 const pack=await get6('match-'+area+'-'+match.slug)
 if(j!==outside)return
 if(!pack.items?.length)return get6('index')
 j.status=pack.state;j.busy=false;j.question=match;j.data=pack.items
 j.intent.must=[match.label]
 for(const x of j.data)x.tags=[match.label]
 prep6(j);rank6(j);refresh()
}
function extraQuestion(){
 const j=outside
 if(!j||j.primary||!j.question||questions.slice(6).some(q=>q[0]===j.question.slug))return ''
 if(!j.shown.length)return '<section class="panel">관련 질문의 후보를 모두 봤어요. '+btn('relatedAgain','다시 보기','soft')+'</section>'
 const q=j.question
 return '<section class="panel additional"><small>GenRank.com · 관련 질문</small><h3>'+link('https://www.genrank.com/ko-kr/q/'+q.slug,q.label)+'</h3><p>아래는 이 질문의 AI 답변이에요. 내 예산과 지역은 따로 확인해 주세요.</p>'+j.shown.map(x=>'<div class="split">'+info6(x,'index')+'<small>'+x.models.length+'곳 언급</small></div>').join('')+(j.left?btn('relatedNext','다른 답변 보기','soft blue'):btn('relatedAgain','처음부터 보기','soft'))+'</section>'
}
function indexExtra(){
 const j=outside
 if(!j||j.primary||!j.cats?.length||c.topic==='unknown')return ''
 const k=j.cats[0]
 return '<section><h3>'+esc(k.label)+' 분야 상위 후보</h3><p>GenRank.com 전국 순위예요. 지역과 가격은 별도로 확인하세요.</p>'+k.names.map(n=>'<p>'+link('https://search.naver.com/search.naver?query='+encodeURIComponent(n+' '+k.label),n)+'</p>').join('')+'</section>'
}
const info6=(x,type)=>link('https://search.naver.com/search.naver?query='+encodeURIComponent(x.n+' '+(type==='index'?x.tags[0]:discoveryLabels[type])),type==='index'?'정보 검색':discoveryLabels[type]+' 정보')
const recorded6=(x,type)=>ratings6().find(r=>r.type===type&&r.key===x.key)
function card6(x,i,j){
 const type=j.intent.type,l=!!recorded6(x,type)?.like
 const names=j.question?[]:x.allTags.filter(t=>t!=='로코').sort((a,b)=>+j.intent.must.includes(b)-+j.intent.must.includes(a))
 const main=[x.year||'',x.duration?time(x.duration):'',...names].filter(Boolean).slice(0,6)
 const sourceScore=o=>o.models.length+10*j.intent.must.filter(t=>o.label.includes(t)).length
 const origin=x.origins.slice().sort((a,b)=>sourceScore(b)-sourceScore(a))[0]
 const basis=j.question?'이 질문에 답한 '+x.models.slice(0,3).join(', ')+(x.models.length>3?' 등':'')+'에서 언급했어요.':x.common.length?j.intent.similar+'과 겹치는 키워드 · '+x.common.join(' · '):origin?'‘'+origin.label+'’ 답변에서 찾았어요.':x.wiki?'위키백과의 영화 장르 분류에 포함돼요.':x.category?'GenRank.com의 ‘'+x.tags[0]+'’ 분야 상위 목록에 있어요.':''
 return '<article class="pick external"><div class="pickline"><div><small>'+esc(x.category?x.tags[0]:x.models.length?'GenRank.com · AI '+x.models.length+'곳 언급':x.wiki?'위키백과':'기본 자료')+'</small><h3>'+esc(x.n)+'</h3></div>'+btn('extLike:'+i,ic('heart'),'love'+(l?' liked':''),'aria-label="'+esc(x.n)+' 저장" aria-pressed="'+l+'"')+'</div>'+
 '<div class="filmtags">'+main.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>'+
 (x.description?'<p>'+esc(x.description)+'</p>':'')+'<p class="why">'+esc(basis)+(x.weight>.25?' 내 취향과도 잘 맞아요.':'')+'</p>'+
 '<div class="tools">'+info6(x,type)+btn('extInfo:'+i,'추천 근거','plain')+btn('extRate:'+i,'평가','plain')+btn('extHide:'+i,'관심 없음','soft')+'</div></article>'
}
function outsideMarkup(){
 const j=outside,t=j.intent,type=t.type
 const headline='<div class="heading"><h2>'+esc(j.question&&type==='index'?(j.question.label.length<15?j.question.label:'관련 질문 추천'):discoveryLabels[type])+'</h2>'+btn('reset',ic('refresh')+'새 검색','bare')+'</div>'
 if(j.busy)return headline+'<div class="loading6" role="status">외부 자료에서 조건에 맞는 후보를 찾고 있어요…</div>'
 const label=type==='film'&&t.mild&&!t.must.some(t=>['코미디','액션','반전','로맨스','공포','스릴러','SF','다큐'].includes(t))?'웃음 · 액션 · 반전 중심':''
 const cond=[label,...t.must,...t.ban.map(t=>t+' 제외'),t.time?time(t.time)+' 이내':'',t.year?t.year+'년':'',t.similar?t.similar+' 비슷한 작품':''].filter(Boolean)
 const count=j.data.length
 const week=j.data.flatMap(x=>x.origins.map(o=>o.week)).sort().at(-1)
 const provider=(j.status==='offline'?'GenRank.com 연결 지연':j.status==='stale'?'GenRank.com 이전 자료':'GenRank.com')+(week?' · '+week+' 주간':'')+(j.wiki?' + 위키백과':'')
 const filter=({film:['코미디','액션','반전','스릴러','SF','로맨스','애니메이션','공포'],tv:['로맨스','사극','일본','미국','예능'],book:['소설','에세이','추리','입문','심리학','SF'],game:['모바일','PC','멀티','무과금']}[type]||[]).filter(k=>!t.must.includes(k)&&!t.ban.includes(k)&&j.data.some(x=>x.tags.includes(k)||x.hints.includes(k)))
 const refine=filter.length||j.filter?'<div class="narrow">'+[...new Set(['전체',...(j.filter?[j.filter]:[]),...filter])].map(k=>btn('extFilter:'+k,k,'refiner '+(k===(j.filter||'전체')?'picked':''))).join('')+'</div>':''
 const header=headline+'<div class="conditions">'+cond.map(x=>'<span>'+esc(x)+'</span>').join('')+btn('revise',ic('sliders')+'문장 수정','outline')+'</div>'+refine+
 '<p class="status6" role="status">'+esc(provider)+' · '+count+(type==='index'?'개 후보':'개 중 '+j.total+'개 일치')+(j.prior.length?' · 본 후보 제외':'')+'</p>'
 const notice=j.question?'입력과 가장 가까운 GenRank.com 질문의 결과예요. 가격과 재고, 영업 여부는 실시간 정보가 아니에요.':type==='index'?'분야별 상위 브랜드·제품이에요. 세부 사양이나 가격을 대조한 결과는 아니에요.':t.must.some(x=>platform6.includes(x))?'플랫폼은 답변에 언급된 정보예요. 현재 제공 여부는 직접 확인해 주세요.':t.must.includes('화제작')?'최근 질문에 등장한 작품이에요. 개봉일과 상영 여부는 확인해 주세요.':''
 const body=j.shown.map((x,i)=>card6(x,i,j)).join('')||'<div class="empty"><h3>'+(j.total?'이 조건의 새 결과를 다 봤어요.':'조건을 모두 확인할 수 있는 결과가 없어요.')+'</h3><p>'+(j.total?'앞에서 본 후보를 다시 볼 수 있어요.':'원하는 장르나 조건을 바꿔 보세요. 평가했거나 관심 없다고 한 후보도 제외돼요.')+'</p>'+btn('revise','검색어 수정','outline')+'</div>'
 const actions='<div class="paging">'+(j.left?btn('extNext',ic('refresh')+'다른 추천 보기','primary'):'')+(j.prior.length?btn('extAgain','처음부터 다시 보기','outline'):'')+'</div>'
 const guide='<aside><section><h3>어떻게 골랐나요?</h3><p>'+(j.question?'입력한 단어로 GenRank.com의 질문을 비교했어요. 가장 가까운 질문의 답변을 가져와 언급 순서와 횟수, 내 반응을 반영했어요.':type==='index'?'입력한 단어와 가까운 분야를 찾고 해당 분야의 상위 후보를 가져왔어요.':'주간 AI 답변에서 제목을 모으고, 질문 주제와 작품 주변에 나온 단어로 조건을 비교해요. '+(j.wiki?'위키백과의 장르 분류도 함께 봤어요. ':''))+'</p><p>하트와 별점은 비슷한 후보의 순서에 영향을 줘요. 평가한 항목은 추천에서 빠져요.</p>'+btn('note','내 학습 노트','soft blue')+'</section></aside>'
 return header+(notice?'<p class="fine">'+notice+'</p>':'')+'<div class="answer"><section class="picks">'+body+actions+'</section>'+guide+'</div>'
}
function details6(x,j){
 const links=x.origins.map(o=>'<p>'+link('https://www.genrank.com/ko-kr/q/'+o.slug,o.label)+'<br>'+esc(o.models.join(' · '))+'<br><small>'+esc(o.week)+' 주간 · GenRank.com</small></p>').join('')
 pop(esc(x.n),'<h3>자료에서 찾은 단서</h3><p>'+esc(x.tags.join(' · '))+'</p>'+(x.hints.length?'<p>AI가 제목과 함께 언급한 키워드<br>'+esc(x.hints.join(' · '))+'</p>':'')+links+(x.wiki?'<p>'+link('https://ko.wikipedia.org/?curid='+x.wiki,'위키백과에서 분류 확인')+'</p>':'')+(x.category?'<p>'+link('https://www.genrank.com/ko-kr','GenRank.com')+' · 분야별 상위 세 곳</p>':'')+(x.localId?'<p>기본 자료에서 같은 제목의 설명과 시간을 가져왔어요.</p>':'')+'<p>취향에 따른 순위 보정　'+(x.weight>0?'+':'')+x.weight.toFixed(1)+'점</p>'+info6(x,j.intent.type))
}
function extLog(shelfOnly){
 const cards=ratings6().map((r,i)=>shelfOnly&&!r.like?'':'<section><div><strong>'+esc(r.n)+'</strong><p>'+esc([r.like?'♥':'',r.hidden?'관심 없음':'',r.stars?'★ '+r.stars:'',...r.tags.slice(0,4)].filter(Boolean).join(' · '))+'</p></div><div>'+info6(r,r.type)+btn('extDel:'+i,shelfOnly?'해제':'기록 삭제','bare')+'</div></section>').reverse().join('')
 const interests=shelfOnly?'':(demo?demoInterest7:interest7).slice(-5).reverse().map(x=>x.tags.join(' · ')).join(' / ')
 return cards||interests?'<section class="panel history"><h2>외부 추천 '+(shelfOnly?'관심 목록':'학습 기록')+'</h2>'+(interests?'<p>최근 관심 조건　'+esc(interests)+'</p>':'')+cards+'</section>':''
}
function extAction(a,id,v){
 const j=outside
 if(a==='extDel'){
  const r=ratings6()[id]
  if(page===2&&(r.stars||r.hidden))r.like=false;else ratings6().splice(+id,1)
  store6();if(j?.primary&&!j.busy)rank6(j);render();return
 }
 if(!j||j.busy||(!j.primary&&!j.question))return
 if(a==='extNext'||a==='extAgain'){
  j.prior=a==='extNext'?past6[j.sig]||[]:[]
  rank6(j);refresh();$('results').scrollIntoView();return
 }
 if(a==='extFilter'){
  outside={...j,filter:id==='전체'?'':id,busy:true};load6(outside);refresh();return
 }
 const x=j.shown[id],type=j.intent.type
 if(!x)return
 if(a==='extInfo')return details6(x,j)
 if(a==='extRate')return pop(esc(x.n),'<p>실제로 경험해 보니 어땠나요?</p><div class="chips">'+[1,2,3,4,5].map(s=>btn('extStar:'+id+':'+s,s+'점','outline')).join('')+'</div><p class="fine">3점은 보통이에요. 평가한 항목은 다음 추천에서 제외해요.</p>')
 const r=recorded6(x,type)||{type,key:x.key,n:x.n,tags:x.allTags}
 if(a==='extLike')r.like=!r.like
 if(a==='extStar'){r.stars=+v;close()}
 if(a==='extHide')r.hidden=true
 if(!ratings6().includes(r))ratings6().push(r)
 if(!r.like&&!r.stars&&!r.hidden)ratings6().splice(ratings6().indexOf(r),1)
 store6()
 if(a!=='extLike'){rank6(j);toast('취향을 반영했어요. 학습 노트에서 취소할 수 있어요.')}
 else toast(r.like?'보관함에 저장했어요.':'보관함에서 해제했어요.')
 refresh()
}
