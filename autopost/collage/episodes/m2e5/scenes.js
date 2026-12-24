// M2·E5: working offline. Matches get_rain_forecast() in agentlore-examples: save the forecast with its day, use it only for that day.
const D=id=>L[id].t+L[id].d;
const tBa=ev('buzz',at('g1','Zero')),tNe=ev('pop',at('g1','network')),tQ=ev('pop',at('g1','asks'));
const tAg=ev('pop',at('g2','agent')),tWk=ev('ding',at('g2','works')),tRa=ev('pop',at('g2','rain')),tIn=ev('pop',at('g2','internet')),tFa=ev('buzz',at('g2','fails'));
const tT=[0,1,2].map(i=>ev('buzz',at('m1','tried')+i*.32)),tSn=ev('pop',at('m1','Still'));
const tMi=ev('pop',at('g3','mistake')),tOl=ev('whoosh',at('g3','finds')),tNw=ev('pop',at('g3','new')),tMo=ev('buzz',at('m2','Monday'));
const tDi=ev('buzz',at('g4','different')),tBe=ev('ding',at('g4','better'));
const b1=ev('tick',at('g5','save')),tOn=ev('pop',at('g5','network')),tKe=ev('whoosh',at('g5','keep')),tPh=ev('ding',at('g5','phone'));
const b2=ev('tick',at('g6','write')),tDa=ev('pop',at('g6','day')),tFr=ev('ding',at('g6','which'));
const b3=ev('tick',at('g7','check')),tMa=ev('pop',at('g7','matches')),tUs=ev('ding',at('g7','use')),tNt=ev('pop',at('g7','does')),tSu=ev('buzz',at('g7','sure'));
const tSv=ev('pop',at('m3','saved')),tRn=ev('pop',at('m3','Rain'));
const r1=ev('tick',at('g8','save')),r2=ev('tick',at('g8','write')),r3=ev('ding',at('g8','check'));
const tTo=['rain','soil'].map(k=>ev('pop',at('g9',k))),tOne=ev('ding',at('g9','one')),tFl=ev('pop',at('g9','Follow')+.2);
const cut=['g2','m1','g3','g4','g5','g6','g7','m3','g8','g9'].map(k=>ev('whoosh',L[k].t-.09));

const field=(t,y=1690,n=8)=>{let g='';for(let i=0;i<n;i++)g+=u('tuft',T(70+i*140,y+(i%2)*90,Math.sin(t*4+i)*5,1.15));return g};
const X=(s=1)=>`<path d="M${-60*s}-${60*s}L${60*s} ${60*s}M${60*s}-${60*s}L${-60*s} ${60*s}" stroke="#e4412b" stroke-width="${28*s}" stroke-linecap="round"/>`;
const OK=(s=1)=>`<path d="M${-62*s} ${4*s}L${-16*s} ${50*s}L${66*s}-${52*s}" fill="none" stroke="#16776d" stroke-width="${28*s}" stroke-linecap="round" stroke-linejoin="round"/>`;
const badge=(n,l,t,t0,c)=>S(540,700,-1.5,pop(t,t0),tag(820,120,`<circle cx="-330" r="44" fill="${c}"/>`+tx(-330,18,54,n,{c:'#fff'})+tx(44,20,60,l)));
const bars=on=>[0,1,2,3].map(i=>`<rect x="${-88+i*48}" y="${-24-i*26}" width="34" height="${44+i*26}" rx="8" fill="${on?'#23a094':'none'}" stroke="${on?'#23a094':'#8b93a7'}" stroke-width="8"/>`).join('');
const phone=inner=>`<rect x="-160" y="-290" width="320" height="580" rx="46" fill="#14213d"/><rect x="-138" y="-262" width="276" height="524" rx="26" fill="#eaf5fb"/><rect x="-40" y="-252" width="80" height="16" rx="8" fill="#14213d"/>`+inner;
const cloud=`<path d="M-64 26a34 34 0 0 1 5-68 48 48 0 0 1 91-12 40 40 0 0 1 30 80Z" fill="#8fa5b8"/>`+[-38,2,42].map((x,i)=>u('drop',T(x,58+(i%2)*10,0,.75))).join('');
// forecast card: the day it is for, the weather, the rain chance
const card=(day,wet,c='#2f7fd1')=>tag(330,370,`<path d="M-165-159q0-26 26-26H139q26 0 26 26V-88H-165Z" fill="${c}"/>`+tx(0,-118,48,day,{c:'#fff'})+(wet?`<g transform="translate(0 0) scale(1.1)">${cloud}</g>`:`<g transform="translate(0 10) scale(.52)">${u('sun')}</g>`)+tx(0,146,46,wet?'rain 85%':'sunny'));
const pen=`<path d="M-20-190H20V-20L0 26L-20-20Z" fill="#ffc21a"/><path d="M4-190H20V-20L0 26Z" fill="url(#ht)"/><path d="M-20-20H20L0 26Z" fill="#f3d9b1"/><path d="M-8 8H8L0 26Z" fill="#14213d"/><rect x="-20" y="-214" width="40" height="32" rx="8" fill="#e4412b"/>`;
const link=(x1,y1,x2,y2,c)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#fffdf6" stroke-width="30" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="14" stroke-dasharray="4 30" stroke-linecap="round"/>`;

const SC=[
t=>{const w=Math.sin(t*9);let g=BG('url(#chkb)')+ground('#2c8f4e',1560)+field(t);
 g+=farmer(270,1210,.95,{m:t>1&&t%2.7<.1?'blink':'side',tilt:w*2,arm:-8+w*3,v:0});
 g+=S(770,1190,3+(t<tBa+.5?w*2:0),1.4,phone(`<g transform="translate(0 -110) scale(1.15)">${bars(0)}</g>`+(t>tBa?`<g transform="translate(0 -138) scale(${pop(t,tBa)})">${X(.95)}</g>`:'')+(t>tNe?tx(0,4,42,'No network',{c:'#e4412b'}):'')+(t>tQ?`<g transform="translate(0 120) scale(${pop(t,tQ)})"><rect x="-122" y="-70" width="244" height="140" rx="28" fill="#2f7fd1"/>${tx(0,-10,42,'Rain',{c:'#fff'})+tx(0,42,42,'tomorrow?',{c:'#fff'})}</g>`:'')));
 return g+S(960,1590,3,1,tag(180,64,tx(0,13,36,'example')))},
t=>{const w=Math.sin(t*9),f=t>=tFa;let g=BG('url(#str)')+ground('#23a094',1640);
 if(t>tRa)g+=link(450,1110,680,1110,f?'#8b93a7':'#2f7fd1');
 g+=S(265,1110,-2,1.25,phone(`<g transform="translate(6 120) scale(.72)">${masc(0,0,.95,{v:0,r:w*2.2,ra:t>tWk?-50+w*6:-8,la:t>tWk?-10:34,lx:6,ly:-4}).replaceAll('url(#st)','none')}</g>`+tx(0,206,44,'agent')));
 g+=S(265,775,-3,pop(t,tWk),tag(340,100,tx(0,20,54,'still works',{c:'#fff'}),'#16776d'));
 g+=S(850,1310,f&&t<tFa+.5?w*5:0,1.2*pop(t,tRa),box('R',f?{c:'#8b93a7'}:{}));
 g+=S(835,845,3,pop(t,tIn),tag(390,100,tx(0,20,50,'on the internet')));
 if(f)g+=S(565,1110,0,pop(t,tFa),X(.95))+zap(t,tFa,565,1110,'#e4412b',120);
 return g+GG(570,1830,.62,t,{arm:-10,m:f?'side':undefined})},
t=>{const w=Math.sin(t*9);let g=BG('url(#chkb)')+ground('#ffc21a',1640);
 [0,1,2].forEach(i=>g+=S(205+i*335,850,(i-1)*3,pop(t,tT[i]-.08),tag(290,250,tx(0,-58,54,'try '+(i+1),{c:'#5b6478'})+`<g transform="translate(0 46) scale(${pop(t,tT[i]+.08)})">${X(.85)}</g>`)));
 return g+M(540,1700,1.5,t,{lx:t>tSn?0:-6,ly:t>tSn?8:-14,ra:t>tSn?14:-40+w*8,la:t>tSn?44:-6})},
t=>{const w=Math.sin(t*9),m=t>=L.m2.t-.08,q=out((t-tOl)/.45),mo=t>=tMo;let g=BG('url(#strr)')+ground('#e4412b',1640);
 g+=GG(235,1520,.8,t,{brow:14,m:m?'side':undefined,tl:-4});
 g+=M(750,1790,1.2,t,{ra:t>tOl?-55+w*3:-12,la:t>tOl?-25:30,lx:m?Math.round(w)*10:-6,ly:-10});
 if(t<tOl)g+=S(720,980,-3,pop(t,tMi),tag(520,150,tx(0,26,76,'the mistake',{c:'#e4412b'})));
 if(t>tOl)g+=S(730,1370-q*350,(1-q)*-20+3+w*.6,1.25*(.4+.6*q),card('for: Monday',0,mo?'#e4412b':'#8b93a7'));
 if(!mo)g+=S(455,1030,-9,pop(t,tNw),`<circle r="86" fill="#ffc21a"/>`+tx(0,20,62,'new?'));
 return g+zap(t,tMo,730,800,'#14213d',200)},
t=>{const w=Math.sin(t*9),b=t>=tBe-.35;if(b){let g=BG('url(#chk)')+burst(t,540,1120,540,'#fff3c4')+ground('#23a094',1620);
  return g+GG(700,1200,.95,t,{arm:-14+w*3})+M(310,1700,1.05,t,{ra:-30,lx:12,ly:0})+S(290,1040,-3,pop(t,tBe),tag(420,120,tx(0,22,58,'better way',{c:'#fff'}),'#16776d'))}
 let g=BG('url(#strr)')+ground('#e4412b',1640);
 g+=S(290,960,-3,1.2,card('for: Monday',0,'#e4412b'))+S(800,960,3,pop(t,L.g4.t+.15),tag(400,250,tx(0,-30,48,'he asked about',{c:'#5b6478'})+tx(0,62,84,'Friday')));
 if(t>tDi)g+=S(540,1225,-3,1.1*pop(t,tDi),`<rect x="-250" y="-62" width="500" height="124" rx="18" fill="#fffdf6" stroke="#e4412b" stroke-width="14"/>`+tx(0,24,70,'wrong day',{c:'#e4412b'}));
 return g+GG(270,1740,.62,t,{brow:14})+M(790,1800,1.05,t,{lx:-8,ly:t>tDi?8:-12,ra:t>tDi?14:-20,la:t>tDi?44:20})},
t=>{const w=Math.sin(t*9),on=t>=tOn,q=out((t-tKe)/.8);let g=BG('url(#strt)')+ground('#23a094',1660)+badge(1,'save a copy',t,b1,'#e4412b');
 g+=link(420,1080,640,1080,on?'#23a094':'#8b93a7');
 g+=S(250,1250,0,1.2,box('R',on?{}:{c:'#8b93a7'}));
 g+=S(810,1215,2,1.18,phone(`<g transform="translate(0 -170) scale(.5)">${bars(on)}</g>`+(t>tPh?tx(0,216,46,'saved',{c:'#16776d'}):'')));
 if(t>tKe-.05)g+=S(250+q*562,1060+q*155-Math.sin(q*3.1)*150,(1-q)*-8,.5+q*.24,card('forecast',1));
 if(t>tPh)g+=zap(t,tPh,812,1215,'#e4412b',250);
 return g+M(330,1840,.95,t,{lx:14,ly:-12,ra:-35+w*4,la:20})},
t=>{const w=Math.sin(t*9),wr=t>=tDa&&t<tFr+.1;let g=BG('url(#chk)')+burst(t,540,1120,470,'#fff3c4')+ground('#2f7fd1',1660)+badge(2,'write the day on it',t,b2,'#2f7fd1');
 const n='for: Friday',k=Math.round(cl((t-tDa)/(tFr-tDa))*n.length);
 g+=S(540,1165,-2,1.45,card(t>tDa?n.slice(0,k):'',1));
 if(t<tFr+.1)g+=S(556+(t>tDa?k/n.length*185:0),965+(wr?w*8:0),42,.8*pop(t,b2+.1),pen);
 g+=zap(t,tFr,540,985,'#e4412b',270);
 return g+GG(180,1810,.6,t,{arm:-8})+M(860,1830,.9,t,{lx:-10,ly:-14,ra:-35+w*5,la:t>tFr?-15:30})},
t=>{const w=Math.sin(t*9);let g=BG('url(#chkb)')+ground('#ffc21a',1680)+badge(3,'check that day',t,b3,'#16776d');
 g+=S(540,835,1,pop(t,b3+.3),tag(560,96,tx(0,18,50,'tomorrow is Friday',{c:'#fff'}),'#14213d'));
 g+=S(280,1115,-2,1.05*pop(t,tMa-.1),card('for: Friday',1,t>tUs?'#16776d':'#2f7fd1'))+S(800,1115,2,1.05*pop(t,tNt-.1),card('for: Monday',0,t>tSu?'#e4412b':'#8b93a7'));
 g+=S(280,1375,-3,pop(t,tUs),tag(340,110,tx(0,22,62,'use it',{c:'#fff'}),'#16776d'))+S(800,1375,3,pop(t,tSu-.5),tag(400,110,tx(0,20,54,"“I'm not sure”",{c:'#fff'}),'#e4412b'));
 g+=zap(t,tUs,280,1115,'#16776d',250);
 return g+GG(250,1850,.6,t,{arm:-8})+M(800,1850,.95,t,{lx:t>tNt?4:-14,ly:-14,ra:-35+w*4,la:t>tSu?44:20})},
t=>{const w=Math.sin(t*9);let g=BG('#a9b9d6')+rain(t,14)+ground('#2c8f4e',1580)+field(t);
 g+=farmer(265,1240,.92,{m:t>tRn+.5?'happy':'open',tilt:w*2,arm:t>tRn?-20+w*4:-4,v:0})+M(800,1770,1.12,t,{lx:-14,ra:-30+w*5,la:0});
 return g+S(740,930,-1.5,pop(t,L.m3.t),bub(600,390,tx(0,-112,46,'saved forecast',{c:'#5b6478'})+(t>tSv?tx(0,-52,52,'for tomorrow'):'')+(t>tRn-.1?tx(0,46,58,'Rain is likely.',{c:'#1f5fa6'})+tx(0,122,58,"Don't water.",{c:'#16776d'}):''),'#fffdf6',1))},
t=>{const w=Math.sin(t*9),e=t>r3;let g=BG('url(#str)')+burst(t,540,1160,580,'#fff3c4')+ground('#e4412b',1640);
 g+=GG(790,1290,.86,t,{arm:-14,m:e&&t>D('g8')-.2?'happy':undefined});
 [['1','save a copy','#e4412b',r1],['2','write the day','#2f7fd1',r2],['3','check it first','#16776d',r3]].forEach(([n,l,c,q],i)=>g+=S(310,790+i*155,(i-1)*1.5,pop(t,q),tag(500,124,`<circle cx="-186" r="42" fill="${c}"/>`+tx(-186,18,52,n,{c:'#fff'})+tx(44,19,52,l))));
 return g+M(310,1750,1.05,t,{lx:12,ra:e?-45+w*10:-12,la:e?-15:34})},
t=>{const w=Math.sin(t*9),o=t>=tOne-.1;let g=BG('url(#chk)')+ground('#4fae62',1520);
 ['R','S'].forEach((k,i)=>g+=S(300+i*480,1010,i?-2:2,1.1*pop(t,tTo[i]),box(k)));
 if(o)[0,1].forEach(i=>g+=S(400+i*280,1088,[45,135][i],.62*pop(t,tOne-.1),u('arr')));
 g+=S(540,1230,-1.5,pop(t,tOne),tag(700,150,tx(0,24,68,'one honest answer',{c:'#16776d'})))+(t<tTo[0]-.05?GG(540,1230,.95,t,{arm:-16+w*4}):M(540,1540,.6,t,{ly:-14,ra:-40+w*8,la:-10}));
 return g+S(540,1610,-2,pop(t,tFl),tag(600,120,tx(0,24,66,'@agentic.bytes',{c:'#fff'}),'#14213d'))}];
const KEY={g1:['zero','network','rain'],g2:['phone','works','internet','fails'],m1:['three','nothing'],g3:['mistake','old','new'],m2:['sunshine','monday'],g4:['different','better'],g5:['copy','network','newest','phone'],g6:['day','knows'],g7:['check','matches','use','sure'],m3:['saved','rain'],g8:['save','write','check'],g9:['six','one','honest']};
const PH={g1:[4,3,3,3,3],g2:[6,4,4,4,4],m1:[4,2],g3:[5,3,3,4,5],m2:[2,2,2],g4:[3,4,3,3],g5:[5,4,4,3],g6:[2,5,4,2,4],g7:[5,4,2,4,5],m3:[3,3,3,3],g8:[4,5,3,4],g9:[4,3,4,5]};
play(SC,cut,captions(PH,KEY));
