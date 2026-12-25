// M2·E6: one honest answer. Matches MockModel.next_step() in agentlore-examples: rain first, then soil, "not sure" if a needed result is missing.
const D=id=>L[id].t+L[id].d;
const tDr=ev('pop',at('g1','dry')),tWa=ev('pop',at('g1','water')),tNo=ev('buzz',at('g1','Not'));
const tMi=ev('pop',at('g2','mistake')),tOt=ev('pop',at('g2','one')),tAn=ev('pop',at('g2','answers')),tEv=ev('whoosh',at('m1','Water'));
const tNe=ev('buzz',at('g3','never')),tEn=ev('whoosh',at('g3','enough')),tNn=ev('ding',at('g3','not'));
const tBe=ev('ding',at('g4','better')),tTo=ev('pop',at('g4','tool')),tTg=ev('ding',at('g4','together')),tTh=[0,1,2].map(i=>ev('tick',at('g4','three')+i*.16));
const b1=ev('tick',at('g5','check')),tEr=ev('pop',at('g5','enough')),tDw=ev('ding',at('g5','water'));
const b2=ev('tick',at('g6','check')),tDs=ev('pop',at('g6','Dry')),tW2=ev('ding',at('g6','water')),tMs=ev('pop',at('g6','Moist')),tNd=ev('ding',at('g6','no'));
const b3=ev('tick',at('g7','never')),tRe=ev('pop',at('g7','result')),tMg=ev('buzz',at('g7','missing')),tSy=ev('pop',at('g7','says'));
const tNs=ev('pop',at('m2','not')),tFc=ev('pop',at('m2','get'));
const tFw=ev('pop',at('g8','forecast')),tWk=ev('ding',at('g8','works')),tCl=ev('pop',at('g8','clear'));
const tDn=ev('pop',at('m3','water')),tRl=ev('pop',at('m3','Rain'));
const tF1=ev('pop',at('g9','one')),tJo=ev('whoosh',at('g9','joins')),tAd=ev('ding',at('g9','admits'));
const tFl=ev('pop',at('g10','Follow')+.2),tRp=ev('pop',at('g10','repair')),tLl=ev('pop',at('g10','landlord'));
const cut=['g2','m1','g3','g4','g5','g6','g7','m2','g8','m3','g9','g10'].map(k=>ev('whoosh',L[k].t-.09));

const field=(t,dry,n=8)=>{let g='';for(let i=0;i<n;i++)g+=u('tuft',T(70+i*140,1690+(i%2)*90,Math.sin(t*4+i)*5,dry?.7:1.15));return g};
const cracks=`<path d="M60 1660L170 1700L150 1780M170 1700L290 1690M420 1640L470 1720L600 1740L640 1820M470 1720L400 1790M760 1660L830 1730L960 1710M830 1730L810 1820M960 1710L1040 1760" fill="none" stroke="#7d4f2a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
const X=(s=1)=>`<path d="M${-60*s}-${60*s}L${60*s} ${60*s}M${60*s}-${60*s}L${-60*s} ${60*s}" stroke="#e4412b" stroke-width="${28*s}" stroke-linecap="round"/>`;
const OK=(s=1)=>`<path d="M${-62*s} ${4*s}L${-16*s} ${50*s}L${66*s}-${52*s}" fill="none" stroke="#16776d" stroke-width="${28*s}" stroke-linecap="round" stroke-linejoin="round"/>`;
const badge=(n,l,t,t0,c)=>S(540,700,-1.5,pop(t,t0),tag(820,120,`<circle cx="-330" r="44" fill="${c}"/>`+tx(-330,18,54,n,{c:'#fff'})+tx(44,20,60,l)));
const cloud=`<path d="M-64 26a34 34 0 0 1 5-68 48 48 0 0 1 91-12 40 40 0 0 1 30 80Z" fill="#8fa5b8"/>`+[-38,2,42].map((x,i)=>u('drop',T(x,58+(i%2)*10,0,.75))).join('');
const plot=wet=>`<path d="M-120 0Q0-22 120 0V64Q0 84-120 64Z" fill="${wet?'#5a3820':'#c98f55'}"/>`+(wet?u('tuft',T(-50,4,0,.8))+u('tuft',T(40,2,4,.9))+u('drop',T(-8,36,0,.6))+u('drop',T(72,34,0,.6)):`<path d="M-90 14L-50 34L-60 62M-50 34L0 26L40 50M0 26L16 4M40 50L96 34" fill="none" stroke="#7d4f2a" stroke-width="8" stroke-linecap="round"/>`);
const head=(l,c,w=400,h=360)=>`<path d="M${-w/2} ${-h/2+26}q0-26 26-26H${w/2-26}q26 0 26 26V${-h/2+80}H${-w/2}Z" fill="${c}"/>`+tx(0,-h/2+57,44,l,{c:'#fff'});
const rainCard=(l='rain',b='85% chance')=>tag(400,360,head(l,'#2f7fd1')+`<g transform="translate(0 -14) scale(1.1)">${cloud}</g>`+tx(0,146,50,b));
const soilCard=(l,wet,c,b)=>tag(400,360,head(l,c)+`<g transform="translate(0 -14)">${plot(wet)}</g>`+tx(0,146,50,b));
const can=`<path d="M-70-60H70V60Q70 80 50 80H-50Q-70 80-70 60Z" fill="#e4412b"/><path d="M10-60H70V60Q70 80 50 80H10Z" fill="url(#ht)"/><path d="M-66 40L-170-50" stroke="#b92f1d" stroke-width="26" stroke-linecap="round"/><path d="M-200-34L-146-88" stroke="#b92f1d" stroke-width="22" stroke-linecap="round"/><path d="M-40-64Q0-140 62-64Q130-40 72 40" fill="none" stroke="#b92f1d" stroke-width="20"/>`;
const wrench=`<path d="M-62 74L18-6M18-6Q4-52 40-78L40-44L62-28L88-46Q92-4 50 10Q34 14 18-6Z" fill="none" stroke="#fffdf6" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"/>`;
const home=`<path d="M-150-190H150V0H-150Z" fill="#fffdf6"/><path d="M40-190H150V0H40Z" fill="url(#ht)"/><path d="M-190-180L0-330L190-180Z" fill="#e4412b"/><rect x="-110" y="-144" width="80" height="70" rx="6" fill="#ffd23f"/><rect x="30" y="-126" width="74" height="126" rx="6" fill="#6b4226"/>`;
const pill=(x,y,r,p,w,l,c,z=58)=>S(x,y,r,p,tag(w,112,tx(0,20,z,l,{c:'#fff'}),c));

const SC=[
t=>{const w=Math.sin(t*9),n=t>=tNo;let g=BG('url(#chkb)')+S(900,760,t*8,.8,u('sun'))+ground('#c98f55',1560)+cracks;
 g+=farmer(290,1190,.96,{m:t%2.7<.1?'blink':n?'open':'side',tilt:w*2,arm:-8+w*3,v:0});
 g+=S(800,1610,0,1.25,box('S'))+pill(800,1165,-3,pop(t,tDr),330,'dry soil','#6b4226');
 if(t>tWa)g+=S(785,990,2,pop(t,tWa),tag(480,130,tx(0,22,58,'water tomorrow?')));
 if(n)g+=pill(790,990,-6,1.05*pop(t,tNo),450,'not so fast','#e4412b',70)+zap(t,tNo,790,990,'#14213d',270);
 return g+S(960,1720,3,1,tag(180,64,tx(0,13,36,'example')))},
t=>{const w=Math.sin(t*9),a=t>=tAn;let g=BG('url(#strr)')+ground('#e4412b',1640);
 g+=pill(720,730,-2,pop(t,tMi),520,'the mistake','#e4412b',72);
 g+=GG(225,1500,.78,t,{brow:14,tl:-4});
 g+=S(900,1170,0,.85,box('R',{c:'#8b93a7'}))+S(585,1170,t>tOt&&t<tOt+.5?w*3:0,.85*(t>tOt?1.08:1),box('S',t>tOt?{}:{c:'#8b93a7'}));
 if(t>tOt)g+=S(585,872,0,.6*pop(t,tOt),OK(.95))+S(900,870,3,pop(t,tOt+.25),tag(230,90,tx(0,16,44,'skipped')));
 g+=M(760,1810,1.2,t,{ra:a?-55+w*5:-14,la:a?-20:46,lx:-16,ly:a?-4:-12});
 return g+zap(t,tOt,590,1000,'#14213d',190)},
t=>{const w=Math.sin(t*9),p=t>=tEv;let g=BG('url(#chk)')+S(180,760,t*8,.7,u('sun'))+ground('#c98f55',1600)+cracks;
 g+=M(740,1720,1.45,t,{ra:-40+w*8,la:-14,lx:-12,ly:p?8:-6});
 g+=S(400,1290,p?-26+w*4:0,1.25,can);
 if(p)for(let i=0;i<14;i++){const q=(i*.37+t*1.7)%1;g+=u('drop',T(190-q*70-(i%4)*22,1330+q*330,14,1.1))}
 return g+pill(760,960,3,pop(t,L.m1.t+.05),470,'one fact only','#e4412b')},
t=>{const w=Math.sin(t*9),r=t>=tEn;let g=BG(r?'#a9b9d6':'url(#strr)');if(r)g+=rain(t,14);
 g+=ground('#6b4226',1600)+field(t);
 const q=out((t-tEn)/.5);if(r)g+=S(1300-q*560,830,0,2.1,`<path d="M-64 26a34 34 0 0 1 5-68 48 48 0 0 1 91-12 40 40 0 0 1 30 80Z" fill="#6f879c"/>`);
 g+=M(770,1760,1.1,t,{lx:-4,ly:r?-14:4,ra:r?-8:-30,la:r?44:20})+GG(290,1330,.88,t,{brow:r?0:12,arm:r?-20:20});
 if(!r)g+=S(760,960,3,pop(t,tNe-.1),box('R',{c:'#8b93a7'}))+S(760,1070,-4,pop(t,tNe),tag(440,112,tx(0,20,58,'never checked',{c:'#fff'}),'#e4412b'));
 else g+=S(750,1110,-2,pop(t,tEn+.35),tag(400,112,tx(0,20,56,'enough rain')))+pill(310,1590,-3,pop(t,tNn),470,'no need to water','#16776d',54)+zap(t,tNn,330,1590,'#e4412b',270);
 return g},
t=>{const w=Math.sin(t*9),b=t>=tTo-.1,q=out((t-tTg+.25)/.4);let g=BG('url(#chk)')+burst(t,540,1120,560,'#fff3c4')+ground('#23a094',1640);
 if(!b)return g+GG(330,1240,.98,t,{arm:-14+w*3})+M(800,1710,1.1,t,{ra:-30,lx:-10,ly:0})+pill(780,1050,3,pop(t,tBe),420,'better way','#16776d');
 g+=S(250+q*95,1110,-4+q*4,1.12*pop(t,tTo),box('R'))+S(830-q*95,1110,4-q*4,1.12*pop(t,tTo+.15),box('S'));
 if(q>.9)g+=zap(t,tTg,540,980,'#e4412b',330);
 g+=S(540,1205,-1.5,pop(t,tTg),tag(560,112,tx(0,20,58,'one answer',{c:'#16776d'})));
 [0,1,2].forEach(i=>g+=S(400+i*140,1340,0,pop(t,tTh[i]),`<circle r="54" fill="${['#e4412b','#2f7fd1','#16776d'][i]}"/>`+tx(0,22,64,i+1,{c:'#fff'})));
 return g+GG(210,1830,.6,t,{arm:-10})+M(830,1840,.95,t,{lx:-10,ly:-14,ra:-35+w*4})},
t=>{const w=Math.sin(t*9),e=t>=tEr,d=t>=tDw-.15;let g=BG('url(#chkb)')+ground('#2f7fd1',1660)+badge(1,'check the rain',t,b1,'#e4412b');
 g+=S(260,1250,0,1.25,box('R'));if(e)g+=u('arr',T(510+w*5,1060,0,.9*pop(t,tEr)));
 g+=S(790,1050,2,1.12*pop(t,tEr),rainCard('tomorrow'));
 g+=S(770,1320,-1.5,pop(t,tEr+.4),tag(500,90,tx(0,15,40,'example: 18 mm is enough')));
 g+=pill(390,1455,-3,1.1*pop(t,tDw),440,"don't water",'#16776d',66)+(d?zap(t,tDw,390,1455,'#e4412b',270):'');
 return g+GG(170,1830,.58,t,{arm:-8})+M(850,1850,.95,t,{lx:-10,ly:-14,ra:-35+w*4,la:d?-15:24})},
t=>{const w=Math.sin(t*9);let g=BG('url(#strt)')+ground('#ffc21a',1660)+badge(2,'check the soil',t,b2,'#2f7fd1');
 if(t<tDs-.05)return g+S(540,1290,0,1.6,box('S'))+GG(190,1830,.6,t,{arm:-8})+M(840,1850,.95,t,{lx:-10,ly:-14,ra:-35+w*4});
 g+=S(280,1000,-2,1.1*pop(t,tDs),soilCard('dry soil',0,'#b9754a','24% wet'))+S(800,1000,2,1.1*pop(t,tMs),soilCard('moist soil',1,'#16776d','45% wet'));
 g+=pill(280,1290,-3,pop(t,tW2),330,'water','#2f7fd1',64)+pill(800,1290,3,pop(t,tNd),330,'no need','#16776d',64);
 g+=zap(t,tW2,280,1290,'#e4412b',210)+zap(t,tNd,800,1290,'#e4412b',210);
 return g+GG(230,1830,.6,t,{arm:-8})+M(820,1850,.98,t,{lx:t>tMs?2:-14,ly:-14,ra:-35+w*4})},
t=>{const w=Math.sin(t*9),m=t>=tMg;let g=BG('url(#chk)')+ground('#e4412b',1660)+badge(3,'never guess',t,b3,'#16776d');
 g+=S(280,1010,-2,1.1*pop(t,tRe),soilCard('soil',0,'#b9754a','24% wet'));
 g+=S(800,1010,2+(m&&t<tMg+.5?w*2:0),1.1*pop(t,tRe+.15),`<rect x="-196" y="-176" width="392" height="352" rx="26" fill="#fffdf6" stroke="${m?'#e4412b':'#8b93a7'}" stroke-width="12" stroke-dasharray="34 22"/>`+tx(0,-104,46,'rain',{c:'#5b6478'})+tx(0,72,190,'?',{c:m?'#e4412b':'#8b93a7'}));
 g+=pill(800,1255,-3,pop(t,tMg),340,'missing','#e4412b',62)+pill(800,1385,2,pop(t,tSy),280,'say so','#16776d',62);
 return g+GG(230,1830,.6,t,{arm:-8})+M(790,1850,1,t,{lx:4,ly:-14,ra:m?-4:-35,la:m?42:20})},
t=>{const w=Math.sin(t*9);let g=BG('url(#strt)')+ground('#23a094',1640);
 g+=S(225,1640,0,1.2,box('R',{c:'#8b93a7'}))+S(225,1425,0,pop(t,tFc),X(.9));
 g+=M(740,1760,1.25,t,{lx:-8,ly:-10,ra:-20+w*5,la:-18});
 return g+S(600,880,-1.5,pop(t,L.m2.t),bub(720,330,tx(0,-46,80,"I'm not sure.",{c:'#e4412b'})+(t>tFc-.3?tx(0,36,52,"I couldn't get")+tx(0,98,52,'the rain forecast.'):''),'#fffdf6',1))},
t=>{const w=Math.sin(t*9),k=t>=tWk;let g=BG('#8fa3d6')+[[120,640],[960,660],[620,650],[1010,900],[60,880]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="#fffdf6"/>`).join('')+ground('#2c8f4e',1600)+field(t);
 g+=S(270,1130,-2,1.2*pop(t,tFw),box('R'))+S(270,730,0,.8*pop(t,tWk),OK(1))+zap(t,tWk,270,930,'#ffc21a',230);
 if(k)g+=u('arr',T(530+w*5,980,0,.9*pop(t,tWk+.2)));
 g+=S(790,980,2,pop(t,tCl),tag(440,220,tx(0,-14,62,'one clear')+tx(0,62,62,'answer',{c:'#16776d'})));
 return g+GG(300,1530,.66,t,{arm:-14})+M(790,1760,1.1,t,{lx:-10,ly:-12,ra:-35+w*4})},
t=>{const w=Math.sin(t*9);let g=BG('#a9b9d6')+rain(t,14)+ground('#2c8f4e',1580)+field(t);
 g+=farmer(265,1240,.92,{m:t>tRl?'happy':'open',tilt:w*2,arm:t>tRl?-20+w*4:-4,v:0})+M(800,1770,1.15,t,{lx:-14,ra:-30+w*5,la:0});
 return g+S(700,900,-1.5,pop(t,L.m3.t),bub(620,320,tx(0,-52,78,"Don't water",{c:'#16776d'})+tx(0,26,62,'tomorrow.',{c:'#16776d'})+(t>tRl-.1?tx(0,108,56,'Rain is likely.',{c:'#1f5fa6'}):''),'#fffdf6',1))},
t=>{const w=Math.sin(t*9),j=t>=tJo,q=out((t-tJo)/.4);let g=BG('url(#str)')+burst(t,540,1160,580,'#fff3c4')+ground('#e4412b',1640);
 g+=S(250+q*20,960,-3,.95*pop(t,tF1),rainCard('one fact'));
 g+=S(830-q*20,960,3,.95*pop(t,j?tJo-.4:tF1+.35),soilCard('one fact',0,'#b9754a','24% wet'));
 if(j)g+=S(540,960,0,pop(t,tJo),`<circle r="62" fill="#ffc21a"/>`+`<path d="M-34 0H34M0-34V34" stroke="#14213d" stroke-width="18" stroke-linecap="round"/>`);
 g+=S(540,1210,-1.5,pop(t,tJo+.15),tag(560,112,tx(0,20,58,'join the facts',{c:'#16776d'})))+pill(540,1350,1.5,pop(t,tAd),680,'say what is missing','#e4412b');
 return g+GG(240,1840,.6,t,{arm:-12,m:t>D('g9')-.25?'happy':undefined})+M(820,1850,.95,t,{lx:-8,ly:-14,ra:t>tAd?-45+w*8:-14,la:t>tAd?-15:30})},
t=>{const w=Math.sin(t*9),n=t>=tRp-.3;let g=BG('url(#chk)')+ground('#4fae62',1520);
 if(!n)g+=burst(t,540,1120,540,'#fff3c4')+GG(540,1180,.98,t,{arm:-16+w*4,m:t<tFl+.5?'happy':undefined});
 else{g+=S(330,1500,0,1.3*pop(t,tRp-.3),home)+S(330,820,-3,pop(t,tRp),tag(440,112,tx(0,20,58,'repair desk',{c:'#fff'}),'#14213d'));
  g+=S(330,990,w*8,pop(t,tRp+.1),`<circle r="96" fill="#2f7fd1"/><g transform="scale(.8)">${wrench}</g>`);
  g+=M(810,1475,.95,t,{lx:-14,ra:-35+w*8,la:-6})+S(790,1000,3,pop(t,tLl),bub(400,170,tx(0,20,56,'pipe burst!'),'#fffdf6',1))}
 return g+S(540,1610,-2,pop(t,tFl),tag(600,120,tx(0,24,66,'@agentic.bytes',{c:'#fff'}),'#14213d'))}];
const KEY={g1:['dry','water','fast'],g2:['mistake','one','sensor','answers'],m1:['dry','everything'],g3:['never','enough','not'],g4:['better','together','three'],g5:['rain','enough'],g6:['soil','dry','moist'],g7:['never','missing'],m2:['sure','forecast'],g8:['works','clear'],m3:['tomorrow','rain'],g9:['fact','joins','missing'],g10:['next','repair','landlord']};
const PH={g1:[4,4,5,3],g2:[5,5,3,4],m1:[2,2],g3:[3,3,5,3,5],g4:[4,3,6,3],g5:[2,3,5,3,2],g6:[4,3,4,3,4],g7:[2,2,4,3,4],m2:[3,5],g8:[4,3,4],m3:[3,3],g9:[1,6,3,3,5],g10:[5,3,4,3]};
play(SC,cut,captions(PH,KEY));
