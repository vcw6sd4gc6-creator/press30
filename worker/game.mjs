// 오보까지 30초 • standalone ES module, no external runtime dependencies
const GEN='https://www.genrank.com/ko-kr/', WEEK='2026-12-27';
const topics=[
 ['louvre','문화','루브르 박물관','museums-world-ko','세계 최고의 박물관은 어디인가?','박물관 및 문화 명소'],
 ['app','경제','번개장터','ecommerce-secondhand-best-general','중고 명품 사고팔기 좋은 앱 추천해 줘','중고거래 앱'],
 ['trip','여행','일본','travel-countries-best-general-2','첫 해외여행으로 가기 좋은 나라 추천해 줘','해외여행'],
 ['camera','자동차','아이나비 Z9900','dash-cams-offer-value-money-ko','가성비 좋은 블랙박스는?','블랙박스'],
 ['gym','생활','스포애니','fitness-best-general-5','헬스장이나 필라테스 같은 운동 센터 프랜차이즈 중에 유명한 곳 알려줘','운동 센터'],
 ['pram','육아','리안 솔로','strollers-offer-value-money-ko','가성비 좋은 유모차는?','유모차']
].map(([id,section,entity,slug,q,category])=>({id,section,entity,slug,q,category,week:WEEK,url:GEN+'q/'+slug}));
const mexico='https://mexiconewsdaily.com/culture/mexicos-national-anthropology-museum-tops-list-best-100-museums-world/';
const paper=[
 {lead:'AI 6곳이 먼저 꼽은 루브르,',line:'세계 박물관 평가도 1위',alts:['해당 평가에선 31위','해당 평가에선 2위'],ok:1,
 facts:[['AI 답변 6건','6곳 모두 루브르를 맨 먼저 언급했다. ChatGPT는 멕시코 국립인류학박물관도 함께 소개했다.'],['인용 기사 원문','ChatGPT가 인용한 기사 속 Worth a Journey 2026–27 평가에서 1위는 멕시코 국립인류학박물관, 루브르는 31위다.',mexico]],
 why:'먼저 나온 이름이 평가 1위라는 뜻은 아닙니다. 이 기사에서 두 순위를 같은 것으로 묶은 건 가상 편집부예요.',tag:'언급 순서와 평가 순위'},
 {lead:'중고 명품 앱 종합 1위 번개장터,',line:'이번 주 첫 추천은 0곳',alts:['이번 주 첫 추천은 5곳','이번 주 첫 추천은 3곳'],ok:0,
 facts:[['4주 종합 점수','번개장터가 61.4점으로 1위다. 언급 순서와 서비스별 가중치가 점수에 반영된다.'],['이번 주 답변 6건','5곳이 번개장터를 언급했지만 가장 먼저 말한 곳은 없다. 구구스는 3곳에서 첫 번째로 나왔다.']],
 why:'종합 1위와 첫 추천 0곳은 동시에 성립합니다. 이 제목은 둘을 정확히 구분했어요.',tag:'종합 점수와 첫 추천'},
 {lead:'첫 해외여행지로 일본,',line:'한국인 98%가 선택',alts:['AI 6곳 모두 첫 추천','AI 6곳 중 5곳이 첫 추천'],ok:2,
 facts:[['취재 대상','한국어로 답한 AI 서비스 6곳. 5곳이 일본을 먼저 말했고 ChatGPT는 대만 다음에 일본을 언급했다.'],['숫자의 단위','98.0은 일본이 받은 4주 종합 점수다. 사람을 대상으로 여행 선호도를 조사한 자료는 없다.']],
 why:'98점에 퍼센트 기호를 붙이면서 조사 대상까지 바뀌었어요. 이 자료가 보여 주는 건 AI의 답변입니다.',tag:'점수와 설문 비율'},
 {lead:'가성비 블랙박스 질문,',line:'AI 6곳의 첫 추천 모두 달라',alts:['AI 3곳이 Z9900 먼저 언급','AI 6곳 모두 같은 제품 첫 추천'],ok:0,
 facts:[['첫 번째 이름','첫 번째로 언급된 제품은 서로 다른 여섯 개다.'],['종합 3위의 기록','아이나비 Z9900을 먼저 말한 곳은 없었다. 구글 AI 개요에선 두 번째로 나왔다.']],
 why:'여섯 개의 답변에서 첫 제품이 모두 달랐습니다. 순위가 있다고 해서 첫 추천도 한곳으로 쏠리진 않아요.',tag:'첫 추천의 분산'},
 {lead:'유명 운동 센터 질문,',line:'AI 6곳 모두 스포애니부터',alts:['AI 5곳이 스포애니부터','AI 6곳 중 2곳이 스포애니부터'],ok:1,
 facts:[['첫 언급 집계','스포애니가 5곳에서 처음 등장했다. 4주 종합 점수는 74.8점이다.'],['남은 한 곳','네이버 AI 브리핑의 첫 번째 이름은 더센터오브필라테스였다.']],
 why:'“모두”라고 쓰려면 예외가 없어야 합니다. 첫 이름이 다른 한 곳을 반영했어요.',tag:'다수와 만장일치'},
 {lead:'가성비 유모차 답변에 등장한 리안 솔로,',line:'이번 주 AI 13곳이 언급',alts:['이번 주 AI 6곳 모두 첫 추천','최근 4주 답변 24건 중 13건에 등장'],ok:2,
 facts:[['집계표 읽기','리안 솔로의 언급 기록은 13/24다. 한 주에 여섯 서비스의 답변을 네 주 동안 모았다.'],['한 주의 기록','이번 주 ChatGPT는 조이 파르셀 LX 시그니처를 먼저, 리안 솔로를 두 번째로 언급했다.']],
 why:'서비스 수와 여러 주에 걸쳐 받은 답변 수를 구분해야 합니다. 13건은 서로 다른 AI 13곳이 아니에요.',tag:'표본과 기간'}
].map((p,i)=>({...topics[i],...p,report:i>=1&&i<=4?GEN+'newsroom/'+WEEK+'-'+topics[i].slug:''}));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bySlug=new Map(topics.map(t=>[t.slug,t]));

// Only score complete service responses with a resolved first name. A new edition
// changes both the headline and answer key. No model text is executed or exposed.
export function weekly(data){
 const out=[];
 for(const row of data?.results||[]){
   const t=bySlug.get(row.question?.slug);
   if(!t||typeof row.question.text!=='string'||!/^\d{4}-\d\d-\d\d$/.test(row.week_start)||!row.models?.length||row.models.length>12)continue;
   const names=new Map((row.entities||[]).map(e=>[e.id,e.name]));
   const seen=new Map(), answers=[];
   for(const m of row.models){
     const r=row.responses?.find(x=>x.model_id===m.model_id&&x.status==='ok');
     const first=r?.entities?.find(e=>(!e.role||e.role==='answer')&&e.id);
     if(!first||!m.name||!first.name||seen.has(m.model_id))continue;
     seen.set(m.model_id,true);
     answers.push([m.name,first.id,names.get(first.id)||first.name]);
   }
   const n=answers.length;if(n<3||n!==row.models.length)continue;
   const counts=new Map();
   for(const [,id] of answers) counts.set(id,(counts.get(id)||0)+1);
   const [id,k]=Array.from(counts).sort((a,b)=>b[1]-a[1])[0];
   const entity=answers.find(a=>a[1]===id)[2];
   if(entity.length>36)continue;
   const vals=[k,k===n?n-1:k+1,k>1?k-1:0];if(vals[1]===vals[2]) vals[2]=0;
   const ok=(Number(row.week_start.slice(-2))+topics.indexOf(t))%3;
   [vals[0],vals[ok]]=[vals[ok],vals[0]];
   const words=vals.map(v=>'AI '+n+'곳 중 '+v+'곳이 먼저 언급');
   out.push({...t,id:'weekly-'+t.id,art:t.id,entity,q:row.question.text,week:row.week_start,
     lead:t.category+' 질문에 나온 '+entity+',',line:words[0],alts:words.slice(1),ok,
     facts:[['첫 이름 기록 ①',answers.slice(0,Math.ceil(n/2)).map(([model,,a])=>model+' · '+a).join('\n')],['첫 이름 기록 ②',answers.slice(Math.ceil(n/2)).map(([model,,a])=>model+' · '+a).join('\n')]],
     why:n+'개 답변에서 맨 먼저 등장한 이름은 총 '+counts.size+'가지. '+entity+'의 첫 언급은 '+k+'건입니다. 같은 대상은 GenRank 식별자로 묶었습니다.',tag:'이번 주 첫 언급'});
 }
 return out;
}
let memory, inFlight;
export async function edition(env,origin){
 if(!env.GENRANK_API_KEY)return {status:'archive',items:[]};
 const now=Date.now();
 if(memory?.until>now)return memory.value;
 if(inFlight)return inFlight;
 inFlight=(async()=>{
   const cache=globalThis.caches?.default;
   const key=new Request(origin+'/cache/issue-v3');
   const saved=await cache?.match(key).catch(()=>null);
   let old=saved?await saved.json():memory;
   if(old?.until>now){memory=old;return old.value}
   const fetchJSON=async path=>{
    const res=await fetch('https://www.genrank.com/api/v2/'+path,{headers:{Authorization:'Bearer '+env.GENRANK_API_KEY},signal:AbortSignal.timeout(6000),redirect:'error'});
    if(!res.ok)throw Error('service');return res.json();
   };
   let value,ttl=12*3600e3;
   try{
    const batch=await fetchJSON('questions/results?language=ko&slugs='+topics.map(t=>t.slug).join(','));
    const issues=weekly(batch), week=issues.map(x=>x.week).sort().at(-1);
    const items=issues.filter(x=>x.week===week);
    if(!items.length)throw Error('empty');
    value={status:items.length===topics.length?'live':'partial',items};
   }catch(err){ttl=30*60e3;value={status:err.message==='empty'?'empty':'offline',items:old?.value.items||[]}}
   memory={until:now+ttl,value};
   if(cache)await cache.put(key,new Response(JSON.stringify(memory),{headers:{'Cache-Control':'public, max-age=1209600'}})).catch(()=>{});
   return value;
 })().finally(()=>{inFlight=null});
 return inFlight;
}


// Two-ink linocuts. The same plates are used in the article and its sharing card.
function plate(key){
 const ink='#182b2b',paper='#efe9d8',red='#e34b30';
 const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const path=(d,fill=ink,stroke='none',w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
 const box=(x,y,w,h,f=ink)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"/>';
 const dot=(x,y,r,f=ink)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';
 const line=(d,c,w)=>path(d,'none',c,w);
 const facade=(x,y,n)=>'<g transform="translate('+x+' '+y+')">'+box(0,0,n*26,128)+box(0,4,n*26,3,paper)+box(0,52,n*26,3,paper)+rep(n,i=>{const a=i*26;return box(a+2,9,2,95,paper)+box(a+6,9,16,3,paper)+box(a+8,18,11,28,paper)+box(a+13,18,1,28)+box(a+7,60,13,39,paper)+path('M'+(a+7)+' 63q6-14 13 0',paper)+box(a+9,65,9,33)+box(a+11,65,1,32,paper)+box(a+2,-12,3,11)})+'</g>';
 const pavilion=(x,y)=>'<g transform="translate('+x+' '+y+')">'+path('M0 70L12 20 23 11H72L84 20 96 70Z')+box(19,6,58,5)+box(26,0,3,10)+box(69,0,3,10)+rep(3,i=>box(16+i*26,38,12,24,paper)+dot(22+i*26,38,6,paper)+box(19+i*26,39,6,21))+facade(-4,65,4)+path('M-9 83L48 54 105 83Z',paper,ink,4)+path('M9 79L48 60 87 79Z')+dot(48,71,5,paper)+'</g>';
 const sun=dot(435,84,71,red);
 const birds=rep(4,i=>line('M'+(196+30*i)+' '+(38+Math.sin(i*2)*15)+'q6 -2 11 4q3 -7 11 -7',ink,2.2));
 const ground=box(0,194,640,50)+rep(8,i=>box(14+(i*53)%90,196+i*6,566-(i*21)%132,i%3===0?2:1,paper));
 const stripe=rep(6,i=>line('M0 '+(130+i*12)+' L640 '+(114+i*12),'#8f988e',1));
 
 const face=path('M110 205L318 52 465 205Z','#d5d5bd',ink,4)+path('M318 52L551 205H465Z',ink)
 +'<g clip-path="url(#gl)">'+rep(20,i=>line('M'+(i*31-80)+' 212l216 -166M'+(i*31-80)+' 48l159 166',ink,2.8))+rep(5,i=>line('M'+(i*75+99)+' 208l220 -167',ink,3.3))+'</g>'
 +'<g clip-path="url(#gr)">'+rep(12,i=>line('M'+(i*30+184)+' 210l174 -160M'+(i*30+151)+' 45l215 165',paper,1.6))+'</g>';
 const city=rep(18,i=>box(i*39,87+Math.sin(i*3)*37,34,150)+rep(4,k=>box(i*39+4,95+Math.sin(i*3)*37+k*15,24,4,paper)));
 const art={
 louvre:sun+birds+facade(0,108,25)+pavilion(47,29)+pavilion(499,41)+ground+face+box(102,205,460,4)+rep(11,i=>dot(15+i*58,188+i%4*6,3)+box(12+i*58,191+i%4*6,6,14)),
 trip:dot(334,86,66,red)+path('M0 160L148 109 190 121 305 55 354 54 486 124 580 80 640 132V240H0Z')+path('M231 99L305 55 354 54 428 96 368 77 387 95 323 69 276 98 300 69Z',paper)+ground+box(85,78,17,145,red)+box(186,78,17,145,red)+box(50,101,190,10,red)+box(136,72,16,36,red)+path('M27 53Q140 80 257 53L246 71Q141 94 40 71Z')+path('M46 70Q145 88 235 70L224 83H58Z',red)+birds+rep(6,i=>dot(575+Math.cos(i)*52,161+Math.sin(i)*27,43)),
 app:stripe+sun+ground+path('M204 94Q206 84 226 84H399Q410 84 413 95L447 189Q449 205 426 205H183Q163 205 169 191Z',ink,paper,3)+line('M258 120C235 -1 380 -1 363 120',ink,19)+line('M255 116C235 -1 380 -1 363 116',paper,3)+line('M190 110Q310 195 429 110M184 115Q310 201 433 115',paper,3)+box(292,137,34,30,paper)+box(298,142,22,18,red)+line('M367 88L444 101',ink,3)+path('M439 85L507 110 495 148 424 120Z',red,ink,2)+dot(439,105,4,paper),
 camera:sun+city+ground+box(306,0,22,90)+box(281,29,72,16)+box(190,54,260,132,paper)+box(195,59,250,122)+box(212,80,58,9,paper)+dot(221,108,7,red)+dot(352,120,81,paper)+dot(352,120,76)+dot(352,120,62,paper)+dot(352,120,57)+dot(352,120,42,'#627a76')+dot(352,120,32)+dot(333,98,10,paper)+dot(344,107,4,red),
 gym:stripe+sun+ground+'<g transform="rotate(-14 320 110)">'+box(66,104,508,24)+box(68,108,504,3,paper)+rep(3,i=>[100+i*36,510-i*36].map(x=>box(x,74-i*21,33,84+i*42)+box(x+4,79-i*21,3,70+i*42,paper)).join(''))+rep(12,i=>box(249+12*i,110,3,15,paper))+'</g>',
 pram:sun+birds+ground+line('M220 211L370 97L418 56H466M361 207L201 99',ink,10)+path('M146 97A110 90 0 0 1 282 10L237 96Z')+path('M138 100H391Q356 221 195 180Q150 154 138 100Z')+line('M143 109H380M165 130H362',paper,4)+[204,354].map(x=>dot(x,197,34,paper)+dot(x,197,30)+dot(x,197,18,paper)+dot(x,197,7)).join('')
 };
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 232" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="h" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".77" fill="#262c24"/></pattern><pattern id="s" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M-1 1L1-1M0 5L5 0M4 6L6 4" stroke="#f1ecd8" stroke-width="1.25"/></pattern><clipPath id="gl"><path d="M110 205L318 52 465 205Z"/></clipPath><clipPath id="gr"><path d="M318 52L551 205H465Z"/></clipPath></defs>'+box(0,0,640,236,'#d9dacc')+box(0,0,640,236,'url(#h)')+art[key]+'<g opacity=".3">'+box(0,0,640,236,'url(#s)')+'</g></svg>';
}
const icons={
 pen:'M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4M4 16l4 4',
 file:'M2 6V4h7l3 3h10v13H2z M2 10h20',
 eye:'M2 12q10-16 20 0-10 16-20 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 stamp:'M3 20h18M4 16v-2q0-2 3-2h3c1-3-4-10 2-10s1 7 2 10h3q3 0 3 2v2z',
 help:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M9 9c0-5 8-4 6 0q-1 2-3 3v1M12 17v.2',
 stack:'M3 4h18v16H3zM7 8h5v5H7zM15 8h3M15 12h3M7 16h11',
 share:'M12 15V2M7 7l5-5 5 5M5 10H3v11h18V10h-2',
 close:'M5 5l14 14M5 19L19 5',
 clock:'M21 14a9 9 0 1 1-18 0 9 9 0 1 1 18 0M10 1h4M12 9v5l3 2',
 play:'M6 3v18l14-9z'
};
const ico=k=>'<svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
const stamp='<svg viewBox="0 0 64 64" width="42" height="42" aria-hidden="true"><path fill="#df4228" d="M0 0H64V64H0z"/><path fill="none" stroke="#fff9e9" stroke-width="4" d="M13 13h31v34H16Q12 47 12 43zM44 22H52V48Q52 53 46 53H18M19 22h18M19 30h18M19 38h11"/></svg>';
const words=(p,sel=0)=>[p.line,...p.alts][sel];
const link=(url,name)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(name)+'</a>';
const credit=p=>'<footer><span>출처: '+link(p.url,'GenRank.com')+'  ·  '+p.week.replaceAll('-','.')+' 측정</span><span>게임용 가상 기사</span></footer>';
const headline=(p,sel=0)=>'<h1 class="'+(p.lead.length>23||words(p,sel).length>19?'sm':'')+'"><span>'+esc(p.lead)+'</span><span>'+esc(words(p,sel))+'</span></h1>';
const story=p=>'<div class="art">'+plate(p.art||p.id)+'</div>'+headline(p)+'<div class="question"><b>취재 질문</b> '+esc(p.q)+'</div>';

const css=`
:root{--night:#142725;--ink:#192a28;--cream:#f9f4e6;--paper:#f7f2e4;--coral:#ed583b;--red:#ba331d;--mute:#b9c6bc;--rule:#b9b6a8;--serif:"Noto Serif KR","Noto Serif CJK KR","AppleMyungjo","Batang",serif;--mono:"SFMono-Regular",Consolas,"Liberation Mono",monospace}
*{box-sizing:border-box}
body{margin:0;color:var(--cream);font:16px/1.55 "Pretendard","Apple SD Gothic Neo","Noto Sans CJK KR","Malgun Gothic",sans-serif;letter-spacing:-.035em;background:#142725;word-break:keep-all;overflow-wrap:anywhere;background-image:radial-gradient(ellipse at 32% 40%,#30474070,transparent 74%),repeating-linear-gradient(118deg,transparent 0 2px,#050d0d14 2px 3px);min-height:100svh}
body:after,.page:after{content:"";pointer-events:none;position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' width='180' height='180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.78' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.42'/%3E%3C/svg%3E");mix-blend-mode:multiply;opacity:.36}
body:after{position:fixed;z-index:-1}
button,a{touch-action:manipulation;-webkit-tap-highlight-color:transparent;color:inherit}
button{font:inherit;letter-spacing:inherit;cursor:pointer;background:transparent;padding:0;border:0;font-weight:700;display:inline-flex;justify-content:center;align-items:center;gap:.48em;transition:background .15s,transform .15s}
button:active{transform:translateY(2px)}
button:disabled{opacity:.55;cursor:auto}a{text-underline-offset:3px}
:focus-visible{outline:3px solid #de8a2a;outline-offset:3px}
.wrap{max-width:1120px;width:90%;margin:auto}
nav,.brand,.bar,header,footer,.tools,.row,.top,.foot,.counter,.switch{display:flex;align-items:center;justify-content:space-between;gap:12px}
nav{height:94px;border-bottom:1px solid #ffffff38}
.brand{text-decoration:none;gap:12px;font:900 29px/1 var(--serif);letter-spacing:-.085em}
.brand svg{transform:rotate(-5deg);flex-shrink:0}
.tools{gap:24px;font-size:15px}.tools button{min-height:42px}
.tools button:hover,.foot button:hover{color:#ff947c}
main{display:grid;grid-template-columns:minmax(0,1.95fr) minmax(290px,1fr);gap:6%;align-items:center;padding:clamp(40px,7vh,90px) 0}
.sheet{position:relative;isolation:isolate;min-width:0}
.sheet:before,.sheet:after{content:"";position:absolute;inset:0;background:#dfdacb;box-shadow:0 10px 18px #0004;transform:translate(3px,5px) rotate(1.2deg);z-index:-1}
.sheet:before{transform:translate(-2px,4px) rotate(-1.1deg);background:#bfbfaf;z-index:-2}
.page,dialog{background:var(--paper);color:var(--ink);position:relative;padding:clamp(24px,3vw,42px);box-shadow:0 13px 30px #0002}
header{border-bottom:4px double currentColor;padding-bottom:11px;margin-bottom:22px;font-size:14px;font-weight:700}
header strong{font:bold 23px var(--serif);letter-spacing:-.09em}
header small{letter-spacing:.09em;font:bold 13px var(--mono)}
header b{display:inline-block;color:var(--red);border:1.7px solid;padding:1px 8px;transform:rotate(-3deg);font-weight:800}
.art{overflow:hidden;aspect-ratio:640/224;border-bottom:2px solid}
.art svg{display:block;width:100%;height:100%}
h1,h2,p{margin:0}
h1{font:900 clamp(29px,3.48vw,46px)/1.32 var(--serif);letter-spacing:-.087em;margin:24px 0 19px;line-break:strict}
h1 span{display:block}h1.sm{font-size:clamp(26px,2.67vw,35px)}
.question{border-top:1px solid #a7a796;padding:14px 0 0;font-size:16px;color:#37453e}
.question b{margin-right:8px}
footer{border-top:1px solid var(--ink);margin-top:24px;padding-top:12px;font-size:13px;color:#444f48}
.counter{font:700 15px var(--mono);letter-spacing:.04em;color:#f3efdf;padding-bottom:13px;border-bottom:1px solid #ffffff44}
.progress{display:flex;gap:5px}.progress i{height:5px;width:32px;background:#ffffff38}.progress .done{background:#efeadb}.progress .now{background:#ff7555}
aside{min-width:0}
.switch{margin-top:26px;font-size:15px;color:#d6ded4}
.switch span,.switch button,.row span{display:flex;align-items:center;gap:6px}
.switch button{font-size:14px;text-decoration:underline;text-underline-offset:4px;color:var(--mute);min-height:32px}
#time{font:700 clamp(76px,9vw,121px)/1 var(--mono);letter-spacing:-.094em;color:#ff7355;margin:5px 0 16px -5px;font-variant-numeric:tabular-nums}
#time.free{font:800 44px/1.55 var(--serif);letter-spacing:-.06em;margin-left:0}
#time.danger{color:#ffa994;animation:pulse .6s infinite alternate}
.meter{height:6px;background:#ffffff29;overflow:hidden}.meter i{display:block;height:100%;background:#ff7153;transform-origin:left}
.prompt{margin:28px 0 22px}.prompt h2{font-size:24px;line-height:1.4;letter-spacing:-.056em}
.prompt p,.hint{color:var(--mute);margin-top:7px;font-size:16px}
.action{border:1px solid #f9f4e66b;border-radius:5px;padding:15px 12px;min-height:56px;width:100%;font-size:17px;line-height:1.45}
.action:hover{background:#ffffff14}.action.primary{background:#f55e3f;border:1px solid #ff8263;color:#161e1a;box-shadow:0 3px 0 #9f3420;font-weight:900;font-size:19px}
.action.primary:hover{background:#ff8167}.action.light{color:#152623;background:var(--cream)}
.row{margin-top:13px;gap:10px}.row>*{flex:1}
.foot{font-size:14px;color:var(--mute);border-top:1px solid #ffffff38;padding:19px 0 27px;flex-wrap:wrap}
.foot div{display:flex;gap:20px;align-items:center}.foot button{font-weight:500}.foot a{text-decoration:none}
.filetitle button{display:none}.filetitle{color:var(--red);font-weight:900;font-size:15px;letter-spacing:.04em}
.notes{border-top:2px solid var(--ink);margin-top:15px}
.note{padding:15px 0;font-size:17px;line-height:1.65;white-space:pre-line;border-bottom:1px dotted #89897a}
.note b{display:block;margin-bottom:3px;font-size:15px;color:#a83222}
.note a{font-size:14px}
.proof h1,.edit h1,.verdict h1{font-size:clamp(25px,2.6vw,36px);margin:14px 0 18px}
.proof h1:after{content:"";display:block;width:34%;margin-top:10px;border-top:2px solid var(--red);transform:rotate(-1deg)}
.edit h1 span+span{text-decoration:line-through solid var(--red) 3px}
.choice{display:flex;width:100%;text-align:left;justify-content:flex-start;background:#fffdf6;border:1px solid #bab8aa;color:var(--ink);padding:13px;margin-top:9px;border-radius:3px;line-height:1.45;font-size:17px}
.choice:hover,.selected{background:#ffede1;border-color:var(--red)}.selected{outline:1px solid var(--red)}
.choice b{font:700 15px var(--mono);color:var(--red);padding-right:5px}
.verdict .seal{display:inline-block;color:#17614d;border:4px double;font:900 25px var(--serif);padding:4px 16px;transform:rotate(-5deg);animation:stamp .28s}
.verdict .bad{color:#b73220}
.old{margin-top:20px;color:#74342c;text-decoration:line-through 2px #be432d}
.reason{line-height:1.72;border-block:1px solid #9a998c;padding:16px 0;font-size:17px}
.source{display:flex;flex-wrap:wrap;gap:7px 18px;font-size:14px;margin-top:13px}
.result{font:700 68px/1.3 var(--mono);color:#ff7556;letter-spacing:-.08em;margin-top:23px}
.info{font-size:15px;line-height:1.7;color:var(--mute);margin-top:18px}
.info b{color:var(--cream)}
dialog{width:min(94vw,560px);max-height:88svh;border:none;overflow:auto;margin:auto;padding:28px}
dialog::backdrop{background:#071512c9;backdrop-filter:blur(4px)}
dialog h2{font:900 24px var(--serif)}
dialog .bar{padding-bottom:14px;border-bottom:3px double;margin-bottom:14px}
dialog p{margin-bottom:13px}dialog button.close{padding:8px}
dialog .item,.item{font-size:16px;padding:13px 0;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--rule);text-decoration:none;width:100%;text-align:left;font-weight:bold}
.item:hover{color:var(--red)}.item small{font-weight:500;flex:none}
dialog h3{color:var(--red);font-size:15px;margin:20px 0 4px}
dialog input{width:100%;padding:10px;font-size:16px}
#toast{position:fixed;bottom:28px;left:50%;translate:-50%;padding:10px 18px;border-radius:4px;background:var(--cream);color:var(--ink);box-shadow:0 6px 28px #0005}
@keyframes stamp{from{opacity:0;transform:scale(1.6) rotate(-9deg)}}
@keyframes pulse{to{opacity:.64}}
@media(max-width:900px){.wrap{width:92%}main{gap:4%}.page{padding:21px}.tools{gap:14px}footer{font-size:12px}.action{font-size:16px;padding:12px 7px}}
@media(max-width:760px){
.wrap{width:calc(100% - 36px);max-width:535px}
nav{height:64px}.brand{font-size:22px;gap:9px}.brand svg{width:33px;height:33px}.tools{gap:12px}.tools span{display:none}.tools button{width:33px}
main{display:flex;flex-direction:column;gap:20px;padding:20px 0 24px;align-items:stretch}
.page{padding:18px 17px 14px}
header{padding-bottom:8px;margin-bottom:14px;font-size:13px}
header strong{font-size:18px}header small{font-size:12px}
.art{aspect-ratio:2.85}
h1{font-size:clamp(23px,6.35vw,33px);margin:14px 0 11px;line-height:1.34}
h1.sm,.proof h1,.verdict h1,.edit h1{font-size:clamp(20px,5.45vw,28px);margin:12px 0}
.question{font-size:14px;line-height:1.5;padding-top:10px}
footer{margin-top:13px;padding-top:8px;gap:4px;flex-wrap:wrap;font-size:12px}
aside{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:10px 12px}
.counter{grid-column:1;grid-row:1;font-size:13px;border:0;padding:0;display:block}
.progress{margin-top:7px}.progress i{width:25px;height:4px}
.switch{margin:0;grid-column:1;grid-row:2;font-size:13px;justify-content:flex-start}.switch span{display:none}.switch button{min-height:25px}
#time,#time.free{grid-column:2;grid-row:1/3;font-size:clamp(46px,13.8vw,67px);text-align:right;margin:0 4px 0 0}#time.free{font-size:30px}
aside>*{grid-column:1/-1}.meter{height:4px}
.prompt{margin:3px 0 1px}.prompt h2{font-size:19px}.prompt p,.hint{font-size:14px;margin-top:2px}
.action,.action.primary{font-size:16px;min-height:48px;padding:12px 5px}.row{margin-top:2px}
.note{font-size:15px;padding:10px 0}.note b,.filetitle{font-size:14px}
.choice{padding:12px 10px;font-size:15px}
.reason{font-size:16px;padding:12px 0}.result{font-size:39px;grid-column:2;grid-row:1;text-align:right;margin:0}
.foot{font-size:13px;padding-top:15px;gap:10px}.foot div{gap:13px}.info{margin:4px 0}
}

@media(max-width:760px){
 .proof .source{display:none}.proof .filetitle button{display:block;float:right;text-decoration:underline;font-size:14px}.proof header{display:none}.proof .note{line-height:1.5;padding:8px 0}.proof .notes{margin-top:9px}.proof .filetitle{margin-top:0}
 main:has(.proof) .prompt h2{display:none}main:has(.proof) aside>.action{grid-column:1;grid-row:5}main:has(.proof) .row{grid-column:2;grid-row:5;margin:0}
 main:has(.proof) .row button:first-child{display:none}
 main:has(.proof) .prompt{margin:0}.proof h1:after{display:none}
 .proof h1{margin:8px 0}.proof .question{padding-top:6px}
}
@media(max-width:365px){
 .wrap{width:calc(100% - 26px)}.page{padding:13px 12px}.brand{font-size:20px}
 header{gap:4px}header b{padding:1px 4px}header small{white-space:nowrap}
 footer span+span{display:none}.proof .note{font-size:14px}
 h1{font-size:21px}.action svg{width:16px}.action,.action.primary{font-size:15px}
 .foot{gap:3px}.foot div{gap:8px}.prompt p{font-size:13px}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
@media print{.end .item{display:flex!important}body{background:white;color:#111}aside,nav,.foot,dialog,.sheet:after,.sheet:before,.page:after,button{display:none!important}main{display:block;padding:0}.page{box-shadow:none}footer{font-size:13px}}
`;


function game(data){
 const $=id=>document.getElementById(id),button=(id,label,icon='',cls='')=>'<button class="action '+cls+'" data-do="'+id+'">'+(icon?ico(icon):'')+label+'</button>';
 const dialog=$('pop'), all=[...data.articles,...data.live.items];
 let index=Math.max(0,all.findIndex(p=>p.id===data.id)), group=Math.floor(index/3)*3;
 let playlist=all.slice(group,group+3), order=index-group;
 playlist=playlist.slice(order).concat(playlist.slice(0,order));
 let pos=0,p=playlist[0],stage='ready',free=false,deadline=0,remaining=30000,ticker,sel=0,history=[],toastId;
 let records={};try{records=JSON.parse(localStorage.getItem('desk30')||'{}')||{};free=localStorage.getItem('read30')==='on'}catch{}
 const popup=(title,html)=>{dialog.innerHTML='<div class="bar"><h2>'+title+'</h2><button class="close" data-do="close" aria-label="닫기">'+ico('close')+'</button></div>'+html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0};
 const notice=s=>{clearTimeout(toastId);$('toast').hidden=false;$('toast').textContent=s;toastId=setTimeout(()=>$('toast').hidden=true,2300)};
 const listen=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
 const source=()=>'<div class="source">'+link(p.url,'질문과 AI 답변')+ (p.report?link(p.report,'해당 주 보도자료'):'')+p.facts.filter(x=>x[2]).map(x=>link(x[2],'인용 기사 원문')).join('')+'</div>';
 const titlebar=()=>'<header><div><strong>마감일보</strong> 　'+esc(p.section)+'면</div><b>가상 원고</b><small>NO. '+String(all.indexOf(p)+1).padStart(2,'0')+'</small></header>';
 const progress=()=>'<div class="counter"><span>'+(p.art?'주간 속보':group===0?'창간호':'제2호')+'　0'+Math.min(pos+1,playlist.length)+' / 0'+playlist.length+'</span><div class="progress">'+playlist.map((_,i)=>'<i class="'+(i<history.length?'done':i===pos?'now':'')+'"></i>').join('')+'</div></div>';
 const prompt=(a,b)=>'<div class="prompt"><h2>'+a+'</h2><p>'+b+'</p></div>';
 const row=(a,b='')=>'<div class="row">'+a+b+'</div>';
 const clock=()=>'<div class="switch"><span>'+ico('clock')+'발행 마감</span><button data-do="free">'+(free?'30초 모드로':'시간 제한 끄기')+'</button></div><div id="time" role="timer" class="'+(free?'free':'')+'">'+(free?'연습 모드':'00:30')+'</div><div class="meter"><i id="meter"></i></div>';
 const notes=()=>'<div class="notes">'+p.facts.map(([t,v,url])=>'<div class="note"><b>'+esc(t)+'</b>'+esc(v)+(url?' '+link(url,'원문 보기'):'')+'</div>').join('')+'</div>';
 const list=items=>items.map(x=>'<a class="item" href="/case/'+x.id+'"><span>'+esc(x.category)+' · '+esc(x.entity)+'</span><small>'+(esc(records[x.week+x.id]||'열기'))+'</small></a>').join('');
 function library(){
   popup('기사 보관함','<p>기사 하나를 고르면 그 기사부터 같은 호를 편집합니다. 최근 판정은 이 기기에 저장됩니다.</p><h3>창간호 · 2026.12.27</h3>'+list(all.slice(0,3))+'<h3>제2호 · 2026.12.27</h3>'+list(all.slice(3,6))+'<h3>주간 속보</h3><p>'+esc(data.status)+'</p>'+list(all.slice(6))+(data.live.status==='live'||data.live.status==='archive'?'':'<a href="/">다시 불러오기</a>'))
 }
 function tick(){
   if(!deadline||free)return;
   remaining=Math.max(0,deadline-Date.now());
   if(remaining<=0){finish(-1);return}
   if($('time')){$('time').textContent='00:'+String(Math.ceil(remaining/1000)).padStart(2,'0');$('time').classList.toggle('danger',remaining<=5000);$('meter').style.transform='scaleX('+remaining/30000+')'}
 }
 function draw(focus=false){
   let body='',right=progress(),tag='편집 대기';
   if(stage==='ready'){
    body=story(p);
    right+=clock()+prompt('이대로 발행해도 될까요?',free?'시간 제한 없이 자료를 대조해 보세요.':'취재 자료를 열면 30초가 시작됩니다.')+button('proof','취재 자료 열기','file','primary');
   }else if(stage==='proof'||stage==='edit'){
    tag=stage==='proof'?'취재 중':'교정 중';
    body='<div class="filetitle">'+(stage==='proof'?'취재 자료  /  '+p.week+'<button data-do="back">원고 보기</button>':'빨간 펜  /  마지막 줄 교정')+'</div>'+headline(p);
    right+=clock();
    if(stage==='proof'){
      body+='<div class="question">'+esc(p.q)+'</div>'+notes()+source();
      right+=prompt('근거와 제목을 대조하세요.','첫 줄은 확인됐어요. 마지막 줄을 판단하세요.')+button('edit','제목 고치기','pen','primary')+row(button('back','원고 보기','stack'),button('approve','그대로 발행','stamp','light'));
    }else{
      body+='<div role="group" aria-label="수정 문구">'+[...p.alts].map((a,i)=>'<button aria-pressed="'+(sel===i+1)+'" class="choice '+(sel===i+1?'selected':'')+'" data-do="pick'+(i+1)+'"><b>0'+(i+1)+'</b>'+esc(a)+'</button>').join('')+'</div>';
      right+=prompt('어떻게 고칠까요?',sel?'선택한 문구로 마지막 줄을 교체합니다.':'근거에 맞는 문구를 선택하세요.')+button('send','수정 발행','stamp','primary').replace('<button ',sel?'<button ':'<button disabled ')+row(button('proof','자료 보기','file'),button('approve','원문 유지'));
    }
   }else if(stage==='back'){
     tag='원고 대조';body=story(p);right+=clock()+prompt('마지막 줄을 확인하세요.','원고를 읽는 동안에도 시간은 흘러갑니다.')+button('proof','취재 자료로 돌아가기','file','primary')+row(button('edit','제목 고치기','pen'),button('approve','그대로 발행','stamp','light'));
   }else if(stage==='verdict'){
     const h=history.at(-1), timed=h.sel<0;tag='판정 완료';
     body='<div class="seal '+(h.win?'':'bad')+'">'+(h.win?(p.ok?'오보 방지':'정확한 발행'):timed?'마감 초과':'정정 필요')+'</div>'+
       (h.sel!==p.ok?'<div class="old">'+esc(words(p,Math.max(h.sel,0)))+'</div>':p.ok?'<div class="old">'+esc(p.line)+'</div>':'')+
       headline(p,p.ok)+'<p class="reason">'+esc(p.why)+'</p>'+source();
     right+='<div class="result">'+history.filter(x=>x.win).length+' / '+history.length+'</div>'+prompt(h.win?'정확하게 편집했어요.':timed?'발행을 보류했어요.':'정정 기사를 냈어요.',esc(p.tag)+' · '+(free?'연습 모드':h.sec+'초 소요'))+button('next',pos===playlist.length-1?'최종 호외 보기':'다음 기사','stack','primary')+row(button('notes','근거 복기','file'),button('share','문제 공유','share'));
   }else{
     tag='마감 완료';const count=history.filter(h=>h.win).length;
     body='<div class="filetitle">호외  /  최종 교정본</div><h1>'+(count===history.length?'오보 없이 마감했습니다':'오늘의 편집을 마쳤습니다')+'</h1>'+history.map((h,i)=>'<button class="item" data-do="review'+i+'"><span>'+esc(h.p.lead+' '+words(h.p,h.p.ok))+'</span><small>'+(h.win?'정확':h.sel<0?'보류':'정정')+'</small></button>').join('');
     right+='<div class="result">'+count+' / '+history.length+'</div>'+prompt('편집장 성적표','제목을 누르면 근거와 교정 이유가 열려요.')+button('other',group===0?'제2호 이어서 풀기':group===3&&all.length>6?'이번 주 속보 풀기':'다른 기사 고르기','stack','primary')+row(button('share','결과 공유','share'),button('retry','다시 도전'))+row(button('print','교정본 인쇄'));
   }
   $('page').className='page '+stage;
   $('page').innerHTML=titlebar()+body+credit(p);
   $('desk').innerHTML=right;
   $('news').textContent=tag;
   if(focus){window.scrollTo(0,0);$('page').focus({preventScroll:true})}
   if(deadline)tick();
 }
 function finish(choice){
   if(history.length!==pos||['ready','end','verdict'].includes(stage))return;
   if(deadline&&Date.now()>=deadline)choice=-1;
   clearInterval(ticker);deadline=0;
   if(dialog.open)dialog.close();
   let win=choice===p.ok;
   history.push({p,sel:choice,win,sec:Math.ceil((30000-remaining)/1000)});
   records[p.week+p.id]=win?'정확':choice===-1?'보류':'정정';listen('desk30',JSON.stringify(records));
   stage='verdict';draw(true);
 }
 async function share(){
   const final=stage==='end';
   const title='오보까지 30초 | '+(final?'편집 성공 '+history.filter(h=>h.win).length+'/'+history.length:'이 제목, 발행해도 될까요?');
   const url=location.origin+'/case/'+(final?playlist[0]:p).id;
   try{if(navigator.share){await navigator.share({title:'오보까지 30초',text:title,url});return}
   await navigator.clipboard.writeText(title+' '+url);notice('공유 링크를 복사했어요.')}catch(e){if(e.name!=='AbortError')popup('공유 링크','<input readonly aria-label="공유 주소" value="'+esc(url)+'">')}
 }
 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-do]');if(!b||b.disabled)return;
   const a=b.dataset.do;
   if(a==='close')return dialog.close();
   if(a==='help')return popup('편집장 안내','<p>취재 자료를 열고 가상 기사의 마지막 줄을 확인하세요. 근거가 충분하면 그대로 발행하고, 과장됐다면 문구를 고른 뒤 수정 발행합니다.</p><p>한 기사에 30초. 마감이 지나면 발행이 보류됩니다. 타이머를 끄면 시간 제한 없이 연습할 수 있어요. 자료 창을 연 동안에도 시계는 계속 갑니다.</p><p>제목은 게임용으로 작성했습니다. AI의 발언을 그대로 인용한 문장이 아닙니다. 발행 결과는 본인 화면에만 표시됩니다.</p><p>한국어 종합 점수는 최근 4주를 반영합니다. 첫 언급은 해당 주 각 답변에서 처음 확인된 이름을 뜻합니다.</p>'+link('https://www.genrank.com/methodology?hl=ko','GenRank.com 집계 방식'));
   if(a==='library')return library();
   if(a==='source')return popup('자료와 제작','<p>'+esc(data.status)+'</p><p>창간호와 제2호는 2026년 12월 27일 한국 지수와 인용 기사를 대조해 만든 고정 문제입니다. 주간 속보는 GenRank.com API v2의 질문별 답변을 사용합니다.</p><p>기획·개발에 OpenAI Codex를 사용했습니다. 그림은 코드로 그린 삽화입니다.</p>'+link('https://www.genrank.com/api/v2/docs.md','GenRank.com API 문서'));
   if(a==='share')return share();
   if(a==='print')return window.print();
   if(a==='notes'||a.startsWith('review')){
     const old=p;if(a.startsWith('review'))p=history[Number(a.slice(6))].p;
     popup(p.week+' · '+esc(p.tag),'<p>'+esc(p.q)+'</p>'+notes()+'<p>'+esc(p.why)+'</p>'+source());p=old;return;
   }
   if(a==='other'){if(group===0)location.href='/case/camera';else if(group===3&&all.length>6)location.href='/case/'+all[6].id;else library();return}
   if(a==='free'){
    if(deadline){remaining=deadline-Date.now();if(remaining<=0)return finish(-1)}
    clearInterval(ticker);free=!free;listen('read30',free?'on':'off');deadline=0;
    if(!free&&stage!=='ready'){deadline=Date.now()+remaining;ticker=setInterval(tick,100)}
    draw();return;
   }
   if(a==='approve')return finish(0);
   if(a==='send'&&sel)return finish(sel);
   if(a==='proof'&&stage==='ready'&&!free){deadline=Date.now()+remaining;ticker=setInterval(tick,100)}
   if(a==='next'||a==='retry'){
     if(a==='retry'){history=[];pos=0}else pos++;
     if(pos===playlist.length)stage='end';
     else {p=playlist[pos];stage='ready';sel=0;remaining=30000}
   }else if(a.startsWith('pick')){
    sel=Number(a.slice(-1));draw();document.querySelector('[data-do="'+a+'"]').focus({preventScroll:true});return;
   }else if(['proof','edit','back'].includes(a))stage=a;
   draw(true);
 });
 dialog.addEventListener('click',e=>{if(e.target===dialog&&e.offsetX<0)dialog.close()});
 draw();
}


function html(origin,article,live){
 const status={archive:'공개 자료로 만든 6개 기사를 제공합니다. 주간 API는 아직 연결되지 않았습니다.',live:'GenRank.com API · 이번 주 답변으로 출제했습니다.',partial:'응답이 완전한 질문만 출제했습니다.',empty:'새 답변이 부족해 기존 기사를 유지합니다.',offline:'응답이 늦거나 연결되지 않아 저장된 기사로 전환했습니다.'}[live.status];
 const t=esc((article.art?'주간 속보 · ':'')+article.category+' 편 | 오보까지 30초');
 const description=esc(article.q+' AI 답변을 확인하고 마감까지 직접 제목을 교정하세요.');
 const archive=[...paper,...live.items].map(x=>'<a class="item" href="/case/'+x.id+'">'+esc((x.art?'속보 · ':'')+x.category+' / '+x.week)+'</a>').join('');
 const vars={articles:paper,id:article.id,live,status};
 const init=JSON.stringify(vars).replaceAll('<','\\u003c');
 const logic=[esc,ico,link,words,credit,headline,plate,story,game].map(f=>'const '+f.name+'='+f.toString()+';').join('\n');
 return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>${t}</title>
<meta name="description" content="${description}"><meta property="og:title" content="${t}"><meta property="og:description" content="${description}"><meta property="og:image" content="${origin}/cover/${article.id}.svg"><meta property="og:type" content="website"><meta name="theme-color" content="#142725"><link rel="canonical" href="${origin}/case/${article.id}"><link rel="icon" href="/icon.svg">
<style>${css}</style></head><body><div class="wrap">
<nav><a class="brand" href="/">${stamp}오보까지 30초</a><div class="tools"><button aria-label="기사 보관함" data-do="library">${ico('stack')}<span>기사 보관함</span></button><button aria-label="게임 방법" data-do="help">${ico('help')}<span>게임 방법</span></button></div></nav>
<main><div class="sheet"><article id="page" tabindex="-1" class="page"><header><strong>마감일보</strong> ${esc(article.section)}면 <b>가상 원고</b></header>${story(article)}${credit(article)}</article></div>
<aside id="desk"><h2>이대로 발행해도 될까요?</h2><p>취재 자료를 열고 30초 안에 제목을 확인하세요.</p><noscript>게임을 시작하려면 자바스크립트를 켜주세요.${archive}</noscript></aside></main>
<div class="foot"><div><span id="news" aria-live="polite">편집 대기</span><span>·</span><button data-do="source">출처: GenRank.com</button>${live.items.length?'<button data-do="library">주간 속보</button>':''}</div><div><a href="/demo">시연 영상</a><a href="/source.zip">소스 코드</a></div></div>
</div><dialog id="pop"></dialog><div id="toast" hidden role="status"></div>
<script>const icons=${JSON.stringify(icons)};\n${logic}\ngame(${init});</script></body></html>`;
}
const response=(s,type='text/html; charset=utf-8',status=200,ttl=300)=>new Response(s,{status,headers:{'Content-Type':type,'X-Content-Type-Options':'nosniff','Cache-Control':'public, max-age='+ttl,'Referrer-Policy':'strict-origin-when-cross-origin'}});
export default {async fetch(req,env={}){
 const {origin,pathname:path}=new URL(req.url);
 if(!['GET','HEAD'].includes(req.method))return response('Method not allowed','text/plain',405);
 if(path==='/icon.svg')return response(stamp.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '),'image/svg+xml');
 if(path==='/robots.txt')return response('User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml','text/plain');
 if(path==='/demo'||path==='/demo.mp4'||path==='/source.zip')return asset(path,req);
 const live=await edition(env,origin),items=paper.concat(live.items);
 if(path==='/sitemap.xml')return response('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/',...items.map(p=>'/case/'+p.id)].map(x=>'<url><loc>'+origin+x+'</loc></url>').join('')+'</urlset>','application/xml');
 const item=path==='/'?paper[0]:items.find(x=>['/case/'+x.id,'/cover/'+x.id+'.svg'].includes(path));
 if(!item)return response('<html lang="ko"><meta charset="utf-8"><title>기사 없음</title><p>이 기사는 현재 보관함에 없습니다.</p><a href="/">창간호 열기</a></html>','text/html; charset=utf-8',404,60);
 if(path.startsWith('/cover/'))return response(plate(item.art||item.id),'image/svg+xml');
 return response(html(origin,item,live));
}};


function asset(path,req){
 if(path==='/demo')return response(`<!doctype html><html lang="ko"><meta charset="utf-8">
 <meta name="viewport" content="width=device-width,initial-scale=1"><title>오보까지 30초 | 게임 시연</title>
 <meta name="description" content="창간호 기사 세 건의 취재, 교정, 판정과 최종 호외를 담은 44초 시연 영상">
 <style>${css}video{display:block;width:100%;max-height:74svh;margin:18px auto;background:#102321} .wrap p{margin-top:12px} .wrap h1{font-size:24px}</style>
 <div class="wrap"><nav><a class="brand" href="/">${stamp}오보까지 30초</a><a href="/">직접 편집하기</a></nav>
 <h1>창간호 편집 시연</h1><p>44초 · 무음 자막 영상 · 세 문제의 정답이 공개됩니다.</p>
 <video controls preload="metadata" playsinline aria-label="창간호 모바일 플레이 시연" src="/demo.mp4"></video>
 <div class="foot"><a href="/demo.mp4" download="Press30.mp4">영상 저장</a><span>출처: GenRank.com · 2026.12.27 측정</span></div>
 <details><summary>영상 설명</summary><p>루브르를 먼저 언급한 AI 6곳의 답변과 인용된 기사의 순위를 대조하고 1위를 31위로 고칩니다. 중고 명품 앱은 4주 종합 1위와 첫 추천 0곳이 양립할 수 있어 그대로 발행합니다. 여행지에 매긴 점수는 여론조사 비율이 아니므로 AI 6곳 중 5곳이라고 바로잡습니다. 세 건의 교정본으로 호외를 엽니다.</p></details></div></html>`);
 const zip=path==='/source.zip',size=zip?archiveSize:filmSize;
 let a=0,b=size-1,status=200;
 const headers={'Content-Type':zip?'application/zip':'video/mp4','Accept-Ranges':'bytes','Cache-Control':'public, max-age=1800','X-Content-Type-Options':'nosniff'};
 if(zip)headers['Content-Disposition']='attachment; filename="Press30.zip"';
 const range=req.headers.get('range')?.match(/^bytes=(\d*)-(\d*)$/);
 if(range&&(range[1]||range[2])){
   if(range[1]){a=Number(range[1]);if(range[2])b=Math.min(b,Number(range[2]))}
   else a=Math.max(0,size-Number(range[2]));
   if(a>b)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
   status=206;headers['Content-Range']='bytes '+a+'-'+b+'/'+size;
 }
 headers['Content-Length']=String(b-a+1);
 const off=zip?0:filmOffset,from=off+a,end=off+b+1;
 const start=from-from%3;
 const raw=req.method==='HEAD'?'':atob(bundle.slice(start/3*4,Math.ceil(end/3)*4)).slice(from-start,end-start);
 const buf=new Uint8Array(raw.length);for(let i=0;i<buf.length;i++)buf[i]=raw.charCodeAt(i);
 return new Response(req.method==='HEAD'?null:buf,{status,headers});
}
// GENERATED ARCHIVE BELOW

