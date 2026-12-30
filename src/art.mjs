// Original vector artwork, drawn locally.
export const mark='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="15" fill="#2758eb"/><path d="M7 22 41 9 29 39 22 26Z" fill="white"/><path fill="#8fb7ff" d="M22 26 41 9 19 24 17 34Z"/></svg>'
const P=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
const R=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const C=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const L=(d,c,w=2,dash='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-dasharray="'+dash+'"/>'
const G=(x,y,s,body,a=0)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')">'+body+'</g>'
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const cloud=(x,y,s)=>G(x,y,s,P('M0 42Q2 28 27 29Q31 14 53 19Q74 -21 107 16Q133 9 140 28Q160 26 175 42Z','#fffdf3'))
const pine=(x,y,s,col='#155659')=>G(x,y,s,R(-1,0,2,10,'#22444a')+P('M0 -56Q20 -1 5 2L-7 1Q-17 -12 0 -56',col))
const house=(x,y,s)=>G(x,y,s,R(0,0,70,40,'#fff1c9')+R(30,0,42,40,'#f2c791')+P('M-6 0 16 -22 37 1Z','#fff1c9')+P('M16 -22H59L79 1H33Z','#e7572c')+R(9,17,10,23,'#245157')+R(43,12,7,11,'#204a5a')+R(56,12,7,11,'#204a5a')+R(13,-6,5,7,'#734e33'))
const plane=G(0,0,1,P('M0 17 110 0 32 39Z','#ff8354')+P('M32 39 110 0 40 62Z','#b63824')+P('M40 62 61 42 42 36Z','#e45337')+P('M41 37 110 0 76 61Z','#ff572f'))
const grain='<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".64" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#grain)" opacity=".06" style="mix-blend-mode:multiply"/>'
export const landscape='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 380" preserveAspectRatio="none"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#a9d8ff"/><stop offset=".86" stop-color="#f1f9ff"/></linearGradient></defs>'+
R(0,0,1440,380,'url(#sky)')+C(1284,115,51,'#ffdc77')+cloud(-72,64,1.8)+cloud(121,104,.73)+cloud(1000,84,.56)+cloud(1169,119,1.24)+cloud(1344,98,1.3)+cloud(280,34,.44)+cloud(810,12,.38)+
L('M-12 158 C122 187 139 50 216 77 C287 104 202 152 207 106 C210 74 264 74 336 69','#5285b6',2,'6 8')+G(327,59,.72,plane,-19)+
P('M0 234Q107 169 174 213T448 225T872 250Q993 225 1097 193T1240 215Q1365 140 1440 191V380H0Z','#94cbd3')+
P('M0 205Q147 216 290 265T660 257T1075 249Q1269 243 1440 177V380H0Z','#57afb2')+
R(0,265,1440,115,'#b2e3e5')+many(20,i=>R((i*339)%1440,268+i*4,62+(i*93)%80,2,'#f7ffed',1))+
P('M0 215 Q150 228 310 312T718 382H0Z','#4ca581')+P('M1440 213Q1268 194 1109 281T805 380H1440Z','#74b783')+
pine(1240,243,1.2)+pine(1213,251,.84)+house(1256,201,.82)+house(1320,190,1)+pine(1403,230,1.65)+
P('M1440 218Q1288 219 1174 282T950 367L827 382H1440Z','#a5ce6e')+
P('M0 222Q116 198 278 308T498 380H0Z','#8ec969')+
pine(50,236,2)+pine(90,242,1.4)+pine(120,249,.98)+house(139,228,.93)+pine(231,286,1.3)+
P('M0 263Q136 226 267 302T475 380H0Z','#5caf65')+
P('M0 254Q161 311 268 329T442 380H0Z','#207d64')+
P('M1440 266Q1333 259 1228 332Q1145 305 946 380H1440Z','#46a269')+
P('M1328 228Q1375 244 1293 273Q1158 316 1393 380H1304Q1170 310 1288 268Q1366 247 1328 228Z','#ffe2a0')+
pine(1389,325,1.8)+pine(1423,306,2.3)+pine(30,340,2.6)+pine(76,356,1.94)+
many(68,i=>C(i%2?90+i*173%190:1300+i*123%140,323+i*37%57,i%3+1,['#ffc05c','#fdf6dc','#ff8860'][i%3]))+
many(5,i=>G(1080+i*22,59+(i*i*17)%39,.6+i*.052,L('M0 0 Q6 -2 9 5 Q13 -2 20 0','#235681',2.2),-12))+grain+'</svg>'
const ink='#193453',pale='#fff0d3',white='#fffdf1',red='#ff6745',gold='#ffca50'
const mug=R(0,0,41,34,red,6)+L('M40 4Q67 4 38 25',red,6)+L('M15 -7Q8 -15 15 -24M25 -10Q34 -18 26 -27',white,3)
const die=(c,nums)=>R(0,0,74,74,c,14)+R(0,0,74,66,white,14)+nums.map(j=>C(17+20*(j%3),13+20*Math.floor(j/3),6,c)).join('')
export function art(p){
 const id=p.art,k=Number(p.id.slice(1))
 let a='',bg='#ffdb81'
 if(['film','love','noir'].includes(id)){
  const dark=id==='noir',city=dark?'#142644':id==='love'?'#965671':'#354879'
  bg=(dark?['#485789','#246576','#765e86','#495272']:id==='love'?['#f39187','#ef9baf','#efad76','#c586b3']:['#ecae67','#e2a078','#7dbab2','#ea936b'])[k%4]
  a=C(236,60,38,dark?'#c5e0fe':'#fff5cb')+many(16,i=>{let h=28+(i*23+8*k)%63;return R(i*26,180-h,27,h,city)+many(3,j=>R(5+i*26,187-h+j*16,5,8,'#ffd984'))})+R(0,147,400,43,'#182541')+
  (k%3===1?G(200,90,1,C(0,0,69,'#1c3451')+C(0,0,61,'#f3cf88')+many(6,i=>G(0,0,1,C(0,-38,14,city),i*60))+C(0,0,8,ink)+L('M0 66H131',ink,8)):k%3===2?G(191,91,1,R(-65,-39,130,86,ink,9)+C(-34,-52,31,white)+C(23,-52,26,white)+C(-34,-52,16,ink)+C(23,-52,13,ink)+P('M65 -10L116 -44V41L65 17Z',gold)+R(-46,-18,29,9,red,4)+L('M-36 47l-18 25M28 47L44 72',ink,7)):G(121,57,.95,R(0,0,152,98,'#101d36',7)+R(0,29,152,4,white)+R(12,46,120,2,white)+L('M13 73H138M63 48V90',white,2)+G(0,-4,1,R(0,0,152,21,ink,3)+many(5,i=>G(i*29+4,0,1,P('M0 0H14L25 21H11Z',white))),-11)+many(5,i=>G(i*29+4,0,1,P('M11 2H25L14 22H0Z',white)))+P('M72 51L72 72 93 61Z',gold),-5))+
  G(72,99,.72,P('M0 0H73L63 88H10Z',red)+P('M11 0H24L28 88H20ZM42 0H57L53 88H44Z',white)+many(18,i=>C(6+i*17%62,-(i*7%29),11,i%3?white:gold)),9)
 }else if(id==='park'){
  bg='#95daff';a=cloud(9,16,.94)+C(300,42,26,'#fff187')+P('M0 130Q97 26 201 102Q328 32 400 102V180H0Z','#4ca782')+R(0,112,400,45,'#74bcd8')+P('M0 111Q154 150 400 109V190H0Z','#a3cc58')+pine(349,122,1.7)+pine(305,124,1)+pine(62,119,1.4)+P('M108 131H231L286 166H68Z',white)+many(8,i=>L('M'+(104+i*18)+' 132l'+(i*9-34)+' 32',red,7))+G(170,133,.6,mug)
 }else if(id==='museum'){
  bg='#ffb69c';a=C(285,56,43,pale)+cloud(24,15,.63)+R(0,147,400,65,'#5e839f')+pine(63,137,1.7)+pine(342,141,2)+G(75,42,1,R(10,22,230,85,'#875f58')+P('M0 25 125 -24 250 25Z',white)+P('M23 20 125 -15 227 20Z','#e6af7d')+R(0,26,250,12,pale)+many(7,i=>R(9+36*i,36,16,69,white)+R(9+36*i,36,5,69,'#e4bb98'))+many(3,i=>R(2-i*7,103+8*i,246+i*14,7,pale)))
 }else if(id==='fish'||id==='plant'){
  bg=id==='fish'?'#2377ac':'#80ccba'
  a=many(9,i=>G(3+i*53,178,.6+.09*i,P('M0 0Q-40 -35 0 -94Q23 -73 0 0',i%2?'#166664':'#1a5369'),(i%4-2)*14))+
  (id==='fish'?many(5,i=>G([171,307,68,100,299][i],[85,44,61,126,119][i],i===0?1:.35,P('M-59 0Q-18 -46 50 -7L80 -34 75 33 49 6Q-18 44 -59 0',i%2?gold:'#ff9161')+C(-36,-4,4,ink)+L('M-9 -17Q-1 1 -10 17M12 -12Q24 0 13 12',pale,7)))+many(13,i=>L('M'+(i*57%400)+' '+(8+i*19%145)+'a4 4 0 1 0 1 0',white,1)):C(222,70,48,'#ffdf8b')+L('M83 155V104A117 89 0 0 1 317 104V155M136 155V95A64 80 0 0 1 264 95V155M83 99H317M200 15V155',white,5)+many(7,i=>pine(100+i*32,158,1+.4*(i%3),'#236a55')))
 }else if(id==='book'){
  bg='#82bdc3';a=R(0,121,400,60,'#df9a5f')+many(8,i=>R(14+i*19,20+i*13%29,17,104-i*13%29,[red,ink,gold,pale][i%4],2))+R(0,121,400,8,'#915b47')+G(132,89,1.1,P('M-5 0Q34 -2 60 17Q99 -7 128 0V66Q83 59 60 75Q26 62 -5 67Z','#184469')+P('M0 -6Q34 -9 60 10Q93 -14 122 -7V58Q81 54 60 69Q24 55 0 60Z',white)+L('M60 12V69','#d1ac76')+many(5,i=>L('M10 '+(6+9*i)+'l38 9M73 '+(15+9*i)+'l39 -10','#bfa783')),-4)+G(302,110,1.2,mug)
 }else if(id==='dice'||id==='key'){
  bg=id==='key'?'#7869b5':'#ffca63';a=C(210,90,128,id==='key'?'#6053a1':'#ffb13e')+G(66,45,1,R(0,0,72,103,'#304e82',9)+R(4,4,64,95,pale,7)+C(35,50,16,red),-19)+G(245,16,1,R(0,0,72,103,ink,8)+R(5,5,62,92,'#367d74',7)+P('M34 27L53 51 34 74 15 51Z',pale),19)+
  (id==='dice'?G(121,80,1.05,die('#e34a35',[0,2,4,6,8]),-14)+G(215,55,1.02,die('#2851ac',[0,4,8]),13):G(132,47,1,C(0,0,32,gold)+C(0,0,16,'#af6747')+R(22,-7,107,17,gold)+R(93,8,12,19,gold)+R(115,8,14,25,gold),35))
 }else if(id==='clay'){
  bg='#ffc9ad';a=R(0,135,400,50,'#b07353')+G(186,37,1,P('M-24 0H24Q11 18 37 41Q61 66 28 108H-28Q-66 63 -37 40Q-12 19 -24 0','#b55636')+L('M-38 51Q0 72 38 51M-43 77Q0 93 43 77',pale,6)+L('M-21 1H21',ink,4))+G(277,114,1,mug)+L('M89 142L125 22M90 131L84 41M98 122L141 55','#1d7259',6)+P('M53 80H133L119 152H67Z','#398295')
 }else if(id==='music'){
  bg='#9e9ce1';a=C(179,89,78,ink)+C(179,89,34,red)+C(179,89,8,pale)+many(6,i=>L('M179 '+(53-i*6)+'a'+(36+i*6)+' '+(36+i*6)+' 0 1 0 .2 0','#687498',1))+G(252,63,.86,C(0,0,31,white)+P('M-19 22H19L11 125H-11Z','#264360')+R(-29,-5,58,8,gold,2),-28)+L('M79 67V28L111 21V62',pale,6)+C(70,68,11,pale)+C(102,60,11,pale)
 }else if(id==='sport'||id==='climb'){
  bg='#72c3b7';a=L('M0 153L245 18H399M148 190L412 44M99 95L319 190',white,4)+C(180,90,67,'#23447a')+L('M135 63Q158 47 181 44',white,6)+G(151,74,1,C(22,0,6,ink)+C(0,18,6,ink)+C(25,25,6,ink))+G(265,23,1,P('M0 0Q-17 4 -10 36Q-4 57 -21 78Q-36 105 -20 128H20Q36 105 21 78Q4 57 10 36Q17 4 0 0',white)+R(-11,37,22,14,red,3),-12)
 }else{bg='#ffb885';a=cloud(39,9,.74)+C(261,48,28,gold)+P('M0 148L294 90L400 140V190H0Z','#218166')+G(120,58,2,house(0,0,1))+pine(93,134,1.6)}
 return '<svg aria-hidden="true" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice">'+R(0,0,400,180,bg)+a+'</svg>'
}
