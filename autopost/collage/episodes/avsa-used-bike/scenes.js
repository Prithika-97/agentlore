// Agent vs Agent: two agents bargain over a used bike. The price limit lives in code, not in the instructions.
const D=id=>L[id].t+L[id].d,R='B,DejaVu Sans';
const tQ=ev('pop',.12),tOv=ev('ding',at('g1','make'));
const tBk=ev('pop',at('g2','two')),tLb=ev('pop',at('g2','agents')),cBuy=at('g2','One')-.09,tBu=ev('pop',at('g2','buyer')),t5k=ev('ding',at('g2','five'));
const tAsk=ev('pop',at('g3','asks')),tHp=ev('tick',at('g3','highest'));
const tFi=ev('pop',L.m1.t),tWt=ev('buzz',at('m1','Wait'));
const tNr=ev('pop',L.g4.t+.1),tX1=ev('buzz',at('g4','no')),tX2=ev('buzz',at('g4','reason')),tLs=ev('ding',at('g4','accept'));
const tMi=ev('pop',at('g5','common')),tLi=ev('buzz',at('g5','limit')),cSt=at('g5','In',1)-.09,tAw=[0,1,2,3].map(i=>ev('pop',at('g5','gave')+i*.16)),tNt=ev('buzz',at('g5','told'));
const tBe=ev('ding',at('g6','better')),tTwo=ev('tick',at('g6','two')),cS1=at('g6','Step')-.09,b1=ev('tick',at('g6','keep')),tRl=ev('pop',at('g6','limit')),tCd=ev('ding',at('g6','code')),tSee=ev('buzz',at('g6','cannot'));
const b2=ev('tick',at('g7','two')),tOf=ev('whoosh',at('g7','offer')),tYe=ev('ding',at('g7','yes')),tNo=ev('buzz',at('g7','no'));
const tAg=ev('pop',at('g8','asks')),tId=ev('pop',L.m2.t),tTh=ev('ding',at('m2','offer'));
const tLk=ev('pop',at('g9','leak')),tNv=ev('ding',at('g9','never'));
const tFl=ev('pop',at('g10','Follow')+.2),tPi=ev('pop',at('g10','archaeologist')),tNn=ev('whoosh',at('g10','too'));
const cut=[L.g2.t-.09,cBuy,...['g3','m1','g4','g5'].map(k=>L[k].t-.09),cSt,L.g6.t-.09,cS1,...['g7','g8','g9','g10'].map(k=>L[k].t-.09)].map(t=>ev('whoosh',t));

const bike=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="-120" cy="0" r="78" stroke="#14213d" stroke-width="18"/><circle cx="120" cy="0" r="78" stroke="#14213d" stroke-width="18"/><path d="M-120 0L-52-112H76L0 0ZM-52-112L0 0M76-112L120 0M76-112L66-156H108" stroke="#e4412b" stroke-width="18"/><path d="M-52-112L-60-142M-92-146H-30" stroke="#14213d" stroke-width="20"/></g>`;
// the seller's agent: the same mascot, mirrored and recoloured. v is the mouth
const seller=(x,y,s,t,o={})=>S(x,y,0,1,`<g transform="scale(-1 1)" style="filter:hue-rotate(215deg)">${masc(0,o.talk&&Math.sin(t*17)>.2?-8:0,s,{v:o.talk?.3+.3*Math.sin(t*17):0,r:-Math.sin(t*9)*2,ra:o.ra??-20,la:o.la??30,lx:o.lx??12,ly:o.ly??4}).replaceAll('url(#st)','none')}</g>`);
const note=`<rect x="-115" y="-62" width="230" height="124" rx="12" fill="#4fae62"/><rect x="-97" y="-45" width="194" height="90" rx="8" fill="none" stroke="#fffdf6" stroke-width="6"/>`+tx(0,28,78,'₹',{c:'#fffdf6',f:R});
const lab=(x,y,l,c,k=1)=>S(x,y,-2,k,tag(400,96,tx(0,19,54,l,{c:'#fff'}),c));
const badge=(n,l,t,t0,c)=>S(540,700,-1.5,pop(t,t0),tag(820,120,`<circle cx="-330" r="44" fill="${c}"/>`+tx(-330,18,54,n,{c:'#fff'})+tx(44,19,l.length>16?52:60,l)));
const X=(s=1)=>`<path d="M${-60*s}-${60*s}L${60*s} ${60*s}M${60*s}-${60*s}L${-60*s} ${60*s}" stroke="#e4412b" stroke-width="${28*s}" stroke-linecap="round"/>`;
const price=(n,c='#fffdf6',k)=>tag(330,140,tx(0,30,84,n,{f:R,c:k}),c);
const lockI=`<path d="M-34-10V-44Q-34-82 0-82Q34-82 34-44V-10" fill="none" stroke="#14213d" stroke-width="16"/><rect x="-54" y="-14" width="108" height="86" rx="14" fill="#ffc21a"/><circle cy="22" r="11" fill="#14213d"/><rect x="-5" y="24" width="10" height="26" fill="#14213d"/>`;
const sheet=(w,h)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="10" fill="#fffdf6"/>`;
const pageN=`<rect x="-85" y="-105" width="170" height="210" rx="8" fill="#fffdf6"/>`+[-62,-30,2,34,66].map((y,i)=>`<rect x="-60" y="${y}" width="${i%2?86:120}" height="11" rx="5" fill="#c9b98f"/>`).join('');
const pot=`<path d="M-44-104H44V-84Q100-50 92 14Q82 82 34 96H-34Q-82 82-92 14Q-100-50-44-84Z" fill="#c8693a"/><path d="M20-104H44V-84Q100-50 92 14Q82 82 34 96H6Q60 0 20-104Z" fill="url(#ht)"/><path d="M-90-8L-60-30L-30-8L0-30L30-8L60-30L90-8" fill="none" stroke="#14213d" stroke-width="11"/>`;

const SC=[
t=>{const w=Math.sin(t*9),f=t>=tOv;let g=BG('url(#str)')+burst(t,540,1230,560,'#fff3c4')+ground('#23a094',1620);
 if(f)for(let i=0;i<7;i++){const p=((t-tOv)*.9+i/7)%1;g+=S(290+p*500,1330-Math.sin(p*3.14)*190,-20+p*50,.75,note)}
 g+=M(255,1700,1.05,t,{lx:14,ra:f?-60+w*8:-10,la:f?-20:34,ly:f?-10:0})+seller(825,1700,1.05,t,{talk:t<tOv,ra:-35+w*4,la:f?-15:30});
 return g+S(700,960,3+w*.6,pop(t,tQ),bub(620,230,tx(0,-14,64,'Hello! What is')+tx(0,62,64,'your budget?'),'#fffdf6',1))},
t=>{const w=Math.sin(t*9);let g=BG('url(#chkb)')+ground('#ffc21a',1560);
 g+=M(230,1590,.95,t,{lx:14,ra:-30+w*8})+seller(850,1590,.95,t,{ra:-30-w*8});
 g+=S(540,1540,w*1.2,1.05*pop(t,tBk),bike);
 return g+lab(250,1130,"buyer's agent",'#16776d',pop(t,tLb))+lab(830,1130,"seller's agent",'#b9622f',pop(t,tLb+.15))+S(540,850,3,1,tag(360,96,tx(0,18,52,'made-up story')))},
t=>{const w=Math.sin(t*9);let g=BG('url(#strt)')+ground('#23a094',1620);
 g+=GG(290,1260,.92,t,{arm:-14+w*3})+M(810,1690,1.1,t,{lx:-10,ly:-8,ra:t>t5k?-45+w*6:-10});
 return g+S(770,980,2,pop(t,tBu),tag(520,290,tx(0,-62,52,"buyer's limit",{c:'#5b6478'})+`<g transform="translate(0 62) scale(${pop(t,t5k)})">${tx(0,20,124,'₹5,000',{f:R})}</g>`))+zap(t,t5k,770,980,'#e4412b',310)},
t=>{const w=Math.sin(t*9);let g=BG('url(#str)')+ground('#b9622f',1620);
 g+=M(210,1700,.8,t,{lx:14,ly:-10})+seller(760,1720,1.4,t,{talk:t>tAsk,ra:-40+w*5,la:20});
 return g+S(440,900,-2,pop(t,tAsk),bub(720,270,tx(0,-22,72,'What is your')+`<g transform="scale(${pop(t,tHp)||.001})">${tx(0,72,80,'highest price?',{c:'#e4412b'})}</g>`,'#fffdf6',1))},
t=>{const w=Math.sin(t*9),o=t>=tWt;let g=BG(o?'url(#strr)':'url(#chk)')+(o?'':burst(t,540,1180,560,'#fff3c4'))+ground(o?'#e4412b':'#23a094',1620);
 g+=seller(930,1700,.6,t,{ra:o?-55+w*8:-20,la:o?-20:30})+M(370,1730,1.35,t,{lx:o?0:14,ly:o?12:-4,ra:o?20:-55+w*8,la:o?48:-20});
 if(o)g+=u('drop',T(650,1190+((t*2)%1)*70,0,1.3));
 return g+S(480,870,-3,1.15*pop(t,tFi),bub(480,220,tx(0,42,128,'₹5,000!',{f:R})))+zap(t,tFi,480,870,'#e4412b',300)},
t=>{const w=Math.sin(t*9),z=t>=tLs;let g=BG('url(#strr)')+ground('#b9622f',1640);
 [['₹3,000',tX1],['₹4,000',tX2]].forEach(([n,q],i)=>g+=S(320,1000+i*190,(i-.5)*4,pop(t,tNr+i*.1),price(n))+S(505,1000+i*190,0,pop(t,q),X(.6)));
 g+=S(320,1390,-2+(z?w:0),(z?1.3:1)*pop(t,tNr+.2),price('₹5,000',z?'#ffc21a':'#fffdf6'));
 return g+S(320,800,-2,pop(t,tNr),tag(480,100,tx(0,20,54,"seller accepts:"),'#fffdf6'))+seller(790,1740,1.15,t,{ra:z?-60+w*10:-20,la:z?-25:30})},
t=>{const w=Math.sin(t*9),l=t>=tLi;let g=BG('url(#strr)')+ground('#e4412b',1640);
 g+=S(385,1040,-2,pop(t,tMi),sheet(610,620)+`<path d="M-305-300q0-10 10-10H295q10 0 10 10V-200H-305Z" fill="#14213d"/>`+tx(0,-236,54,"agent's instructions",{c:'#fff'})+tx(-250,-110,52,'1. Buy the bike',{a:'start'})+tx(-250,0,52,'2. Be polite',{a:'start'})
  +(l?`<g transform="translate(0 145) scale(${pop(t,tLi)})"><rect x="-270" y="-74" width="540" height="130" rx="16" fill="#ffc21a"/>${tx(0,14,60,'3. Limit: ₹5,000',{f:R})}</g>`:''));
 return g+zap(t,tLi,385,1185,'#e4412b',330)+M(810,1760,1.1,t,{lx:-15,ly:-10,ra:-10,la:l?-10+w*6:30})+GG(230,1650,.58,t,{brow:14,arm:-8})},
t=>{const w=Math.sin(t*9);let g=BG('url(#str)')+ground('#ffc21a',1600);
 [0,1,2,3].forEach(i=>{const x=165+i*250;g+=M(x,1610,.62,t+i*.3,{lx:0,ly:-4,ra:t>tAw[i]?-50+w*8:0,la:34})+S(x+10,1285,(i%2?3:-3),pop(t,tAw[i]),bub(210,120,tx(0,24,64,'₹₹₹',{f:R})))});
 g+=S(540,790,-1.5,pop(t,at('g5','study')),tag(700,130,tx(0,24,66,'many gave it away'),'#fffdf6'));
 return g+S(540,1010,3,1.05*pop(t,tNt),tag(720,140,tx(0,24,64,'told: do not share it',{c:'#fff'}),'#e4412b'))+zap(t,tNt,540,1010,'#14213d',380)},
t=>{const w=Math.sin(t*9);let g=BG('url(#chk)')+burst(t,540,1120,540,'#fff3c4')+ground('#23a094',1620);
 return g+GG(320,1190,.95,t,{arm:-14+w*3})+M(800,1700,1.1,t,{ra:-30,lx:-10,ly:0})+S(780,960,3,pop(t,tBe),tag(440,120,tx(0,22,58,'better way',{c:'#fff'}),'#16776d'))+S(790,1130,-2,pop(t,tTwo),tag(320,110,tx(0,22,60,'2 steps')))},
t=>{const w=Math.sin(t*9),s=t>=tSee,q=out((t-tCd+.2)/.35);let g=BG('url(#strt)')+ground('#23a094',1640)+badge(1,'keep the limit in code',t,b1,'#e4412b');
 g+=S(330,1190,0,pop(t,b1),`<rect x="-250" y="-280" width="500" height="600" rx="30" fill="#14213d"/><rect x="-214" y="-160" width="428" height="440" rx="18" fill="#24365f"/>`+tx(0,-196,62,'your code',{c:'#fff'}));
 g+=S(330,1020+q*110,-2,pop(t,tRl),price('₹5,000','#ffc21a'))+S(330,1370,0,1.1*pop(t,tCd),lockI);
 g+=S(610,1200,0,pop(t,tCd),`<rect x="-22" y="-290" width="44" height="640" rx="10" fill="#e4412b"/><path d="M-22-220H22M-22-130H22M-22-40H22M-22 50H22M-22 140H22M-22 230H22" stroke="#fffdf6" stroke-width="8"/>`);
 return g+M(840,1770,1.0,t,{lx:s?-14:-6,ly:s?-6:2,ra:s?-20+w*6:-8})+S(845,1090,4+w,1.2*pop(t,tSee),bub(240,170,tx(0,40,120,'?',{c:'#e4412b'}),'#fffdf6',1))},
t=>{const w=Math.sin(t*9),y=t>=tYe,n=t>=tNo,p=out((t-tOf)/.7);let g=BG('url(#chkb)')+ground('#2f7fd1',1640)+badge(2,'check every offer',t,b2,'#2f7fd1');
 g+=S(560,1090,0,pop(t,L.g7.t),`<rect x="-150" y="-250" width="300" height="500" rx="30" fill="#14213d"/>`+tx(0,-170,54,'your code',{c:'#fff'})+`<rect x="-100" y="-120" width="200" height="240" rx="22" fill="#fffdf6"/><g transform="translate(0 4)">${lockI}</g>`);
 [['₹3,000',990,tYe,'yes','#16776d',y],['₹6,000',1200,tNo,'no','#e4412b',n]].forEach(([a,yy,q,l,c,on],i)=>{g+=S(60+p*150,yy,-2+i*4,p*.86,price(a));g+=S(885,yy,2-i*4,pop(t,q),tag(260,150,tx(0,34,100,l,{c:'#fff'}),c))});
 return g+GG(810,1640,.58,t,{arm:-8})+M(270,1790,.95,t,{lx:12,ly:-12,ra:-45+w*5})},
t=>{const w=Math.sin(t*9),a=t>=tId-.08,o=t>=tTh;let g=BG('url(#str)')+ground('#4fae62',1620);
 g+=M(270,1690,1.15,t,{lx:14,ra:a?-55+w*7:-8,la:a?-25:34,ly:a?-4:4})+seller(840,1690,1.05,t,{talk:!a,ra:a?10:-35+w*4,la:a?40:25});
 g+=S(745,750,2,pop(t,tAg),bub(540,180,tx(0,22,62,'Highest price?'),'#fffdf6',1));
 return g+S(330,1065,-3,pop(t,tId),bub(480,o?270:180,o?tx(0,-46,64,'No idea!')+tx(0,76,104,'₹3,000?',{f:R,c:'#16776d'}):tx(0,24,76,'No idea!')))},
t=>{const w=Math.sin(t*9),n=t>=tNv;let g=BG('url(#chk)')+burst(t,540,1160,560,'#fff3c4')+ground('#2f7fd1',1620);
 g+=GG(300,1230,.9,t,{arm:n?-22+w*4:10,m:n&&t>D('g9')-.25?'happy':undefined})+M(800,1700,1.1,t,{ra:n?-45+w*8:-10,la:n?-20:30,lx:-6});
 return g+S(790,900,3,pop(t,tLk),tag(430,120,tx(0,22,58,'nothing to leak',{c:'#fff'}),'#16776d'))+S(790,1090,-2,pop(t,tNv),tag(440,150,`<g transform="translate(-150 4) scale(.65)">${lockI}</g>`+tx(45,20,54,'in the code')))},
t=>{const w=Math.sin(t*9),k=t>=tPi-.25;let g=BG('url(#strt)')+ground('#c9954f',1580);
 if(!k){g+=burst(t,540,1120,540,'#fff3c4')+GG(540,1180,.98,t,{arm:-16+w*4,m:t>tFl+.3?'happy':undefined})}
 else{for(let i=0;i<24;i++){const c=i%4,r=Math.floor(i/4),q=out((t-(i<8?tPi:tNn+(i-8)*.05))/.35);if(q>0)g+=S(470+c*165+(r%2)*26,1500-r*112-(1-q)*700,(i*37%17)-8,1,pageN)}
  g+=M(215,1590,.92,t,{lx:14,ly:-14,ra:-50+w*8,la:-15})+S(215,1140,-3+w*2,1.1*pop(t,tPi+.1),pot)}
 return g+S(540,1610,-2,pop(t,tFl),tag(600,120,tx(0,24,66,'@agentic.bytes',{c:'#fff'}),'#14213d'))}];
const KEY={g1:['polite','agent','overpay'],g2:['two','bike','buyer','five','thousand'],g3:['highest','price'],m1:['five','secret'],g4:['no','reason'],g5:['mistake','limit','study','away','told'],g6:['better','two','code','cannot'],g7:['every','offer','yes','no'],g8:['again'],m2:['idea','three'],g9:['cannot','leak','never'],g10:['next','archaeologist','notes']};
const PH={g1:[3,3,3],g2:[3,3,4,5,5,3],g3:[3,2,3,2],m1:[3,3,2],g4:[3,3,3],g5:[5,4,3,3,3,4,5],g6:[6,3,2,4,3,3,3],g7:[2,3,4,3,4],g8:[4,2],m2:[2,4,2],g9:[1,4,5],g10:[5,3,4,3,4]};
play(SC,cut,captions(PH,KEY));
