// Agent Clinic: a retry runs the same water pump twice. The fix is one ticket number per order (an idempotency key).
// Made-up farm. The example repo has no pump tool: its retry code only covers tools that read.
const D=id=>L[id].t+L[id].d;
const tTw=ev('pop',at('g1','twice')),tLo=ev('buzz',at('g1','lost'));
const tSg=ev('pop',at('g2','Agent')),cEx=at('g2','In')-.09,tOr=ev('ding',at('g2','order'));
const tAsk=ev('pop',L.m1.t);
const tRun=ev('pop',at('g3','starts')),tRe=ev('whoosh',at('g3','reply')),tGo=ev('buzz',at('g3','lost')),cTh=at('g3','So')-.09,tFa=ev('buzz',at('g3','failed'));
const tMi=ev('pop',at('g4','mistake')),tAg=ev('whoosh',at('g4','sends')),tNe=ev('buzz',at('g4','new'));
const tJu=ev('pop',at('m2','ask'));
const tFo=ev('buzz',at('g5','forty')),cTe=at('g5','The',1)-.09,tS1=ev('pop',at('g5','try')),tS2=ev('pop',at('g5','order'));
const c1=at('g6','Step')-.09,tNu=ev('ding',at('g6','number'));
const b2=ev('tick',at('g7','two')),tA1=ev('pop',at('g7','again')),tSa=ev('ding',at('g7','same'));
const b3=ev('tick',at('g8','three')),tLi=ev('pop',at('g8','pump')),tSe=ev('ding',at('g8','seen')),tRp=ev('whoosh',at('g8','repeats'));
const tId=ev('ding',at('g9','idempotency')),tT1=ev('pop',at('g9','called')),tT2=ev('pop',at('g9','twice')),tOn=ev('ding',at('g9','once'));
const tSt=ev('buzz',at('g10','tries')),tOk=ev('ding',at('g10','safe'));
const tFl=ev('pop',at('g11','Follow')+.2),cNo=at('g11','where')-.09,tPo=ev('ding',at('g11','blue'));
const cut=[L.g2.t-.09,cEx,L.m1.t-.09,L.g3.t-.09,cTh,L.g4.t-.09,L.m2.t-.09,L.g5.t-.09,cTe,L.g6.t-.09,c1,L.g7.t-.09,L.g8.t-.09,L.m3.t-.09,L.g9.t-.09,L.g10.t-.09,L.g11.t-.09,cNo].map(t=>ev('whoosh',t));

const pump=(on,t)=>`<rect x="-120" y="-150" width="240" height="150" rx="22" fill="#e4412b"/><path d="M20-150H98q22 0 22 22V-22q0 22-22 22H-20Z" fill="url(#ht)"/><rect x="-140" y="-16" width="280" height="34" rx="10" fill="#14213d"/><path d="M-70-150V-215H-176V-150" fill="none" stroke="#5b6478" stroke-width="46" stroke-linejoin="round"/><circle cx="20" cy="-80" r="46" fill="#fffdf6"/><g transform="translate(20 -80) rotate(${on?t*400:0})"><path d="M-32 0H32M0-32V32" stroke="#14213d" stroke-width="13" stroke-linecap="round"/></g>`;
// pump with its water; the spout sits 176 left and 150 up from the base
const PU=(x,y,s,t,on,big=0)=>{let g='';if(on)for(let i=0;i<(big?18:9);i++){const p=(i*.37+t*1.5)%1;g+=u('drop',T(x-176*s-p*(big?150:60)+(i%3-1)*14,y-130*s+p*p*170*s,14,(big?1.7:1.2)*s))}
 return g+S(x,y,on?Math.sin(t*9)*(big?2:1):0,s,pump(on,t))};
const pool=(y,c='#2f7fd1')=>`<g filter="url(#st)"><path d="M-40 ${y}q70-34 140 0t140 0 140 0 140 0 140 0 140 0 140 0 140 0V1980H-40Z" fill="${c}"/></g>`;
const crops=(y,s=1,t=0,n=8)=>{let g='';for(let i=0;i<n;i++)g+=u('tuft',T(70+i*140,y+(i%2)*40,Math.sin(t*4+i)*5,s));return g};
const X=(s=1)=>`<path d="M${-60*s}-${60*s}L${60*s} ${60*s}M${60*s}-${60*s}L${-60*s} ${60*s}" stroke="#e4412b" stroke-width="${28*s}" stroke-linecap="round"/>`;
const OK=(s=1)=>`<path d="M${-62*s} ${4*s}L${-16*s} ${50*s}L${66*s}-${52*s}" fill="none" stroke="#16776d" stroke-width="${28*s}" stroke-linecap="round" stroke-linejoin="round"/>`;
const badge=(n,l,t,t0,c)=>S(540,700,-1.5,pop(t,t0),tag(840,120,`<circle cx="-340" r="44" fill="${c}"/>`+tx(-340,18,54,n,{c:'#fff'})+tx(44,20,58,l)));
// order ticket, 400 x 220, with an optional number stub
const tick=(n,c='#ffc21a')=>`<path d="M-200-110H200V-34a34 34 0 0 0 0 68V110H-200V34a34 34 0 0 0 0-68Z" fill="#fffdf6"/>`+(n?`<path d="M200-110H70V110H200V34a34 34 0 0 1 0-68Z" fill="${c}"/><path d="M70-100V100" stroke="#14213d" stroke-width="6" stroke-dasharray="14 12"/>`+tx(132,30,84,n):'')+tx(n?-62:0,-20,44,'run pump',{c:'#5b6478'})+tx(n?-62:0,54,n?62:70,'20 min');
const reply=(l='started',c='#d9f0e6')=>`<rect x="-150" y="-80" width="300" height="160" rx="16" fill="${c}"/><path d="M-150-66L0 14L150-66" fill="none" stroke="#16776d" stroke-width="10" stroke-linejoin="round"/>`+tx(0,60,46,l,{c:'#16776d'});
const plaster=`<g transform="rotate(-28)"><rect x="-62" y="-22" width="124" height="44" rx="22" fill="#f6b9a6"/><rect x="-22" y="-22" width="44" height="44" fill="#fffdf6"/></g>`;
const board=(inner)=>`<rect x="-170" y="-210" width="340" height="420" rx="20" fill="#b9754a"/><rect x="-146" y="-176" width="292" height="362" rx="8" fill="#fffdf6"/><rect x="-60" y="-232" width="120" height="52" rx="14" fill="#5b6478"/>`+inner;
const page=(c='#c9b98f')=>`<rect x="-85" y="-105" width="170" height="210" rx="8" fill="#fffdf6"/>`+[-62,-30,2,34,66].map((y,i)=>`<rect x="-60" y="${y}" width="${i%2?86:120}" height="11" rx="5" fill="${c}"/>`).join('');
const potS=`<path d="M-44-104H44V-84Q100-50 92 14Q82 82 34 96H-34Q-82 82-92 14Q-100-50-44-84Z" fill="#2f7fd1"/><path d="M20-104H44V-84Q100-50 92 14Q82 82 34 96H6Q60 0 20-104Z" fill="url(#ht)"/><path d="M-90-8L-60-30L-30-8L0-30L30-8L60-30L90-8" fill="none" stroke="#fffdf6" stroke-width="11"/>`;
const lens=`<path d="M70 70L150 150" stroke="#14213d" stroke-width="40" stroke-linecap="round"/><circle r="100" fill="#eaf5fb" stroke="#14213d" stroke-width="26"/>`;
const pile=(x,y,cols,rows,s=1,dx=118,dy=78)=>{let g='';for(let r=0;r<rows;r++){let q='';for(let c=0;c<cols;c++)q+=`<g transform="translate(${(c-(cols-1)/2)*dx+(r%2)*22-11} 0) rotate(${((r*5+c)*37%15)-7})">${page()}</g>`;g+=S(x,y-105*s-r*dy*s,0,s,q)}return g};
const handle=t=>S(540,1580,-2,pop(t,tFl),tag(600,110,tx(0,22,66,'@agentic.bytes',{c:'#fff'}),'#14213d'));

const SC=[
t=>{const w=Math.sin(t*9);let g=BG('url(#str)')+ground('#4fae62',1500)+crops(1560,1.2,t);
 g+=farmer(270,1190,.9,{m:t%2.7<.1?'blink':'wow',tilt:w*3,arm:-14+w*6,v:0});
 g+=PU(800,1520,1.45,t,1,1)+pool(1800-out(t/2.6)*170+w*5);
 g+=S(800,850,4,1.15*pop(t,tTw),tag(330,190,tx(0,44,130,'× 2',{c:'#fff',f:'B,DejaVu Sans'}),'#e4412b'))+zap(t,tTw,800,850,'#14213d',220);
 const q=cl((t-at('g1','message'))/1);if(q>0&&t<L.g2.t)g+=S(640+q*20,1070-q*20,-8+q*18,.9*pop(t,at('g1','message')),reply('message'));
 return g+(t>=tLo?S(890,1105,-5,pop(t,tLo),tag(240,100,tx(0,20,58,'lost',{c:'#fff'}),'#14213d')):'')},
t=>{const w=Math.sin(t*9);let g=BG('url(#chkb)')+ground('#23a094',1620);
 g+=S(540,740,-2,1.05*pop(t,tSg),tag(660,150,tx(30,28,80,'Agent Clinic',{c:'#fff'})+`<g transform="translate(-268 0) scale(.8)">${plaster}</g>`,'#e4412b'));
 g+=GG(300,1230,.92,t,{arm:-14+w*4})+M(840,1700,1.12,t,{lx:-12,ly:-6,ra:12,la:42})+S(909,1322,0,.86,plaster);
 return g+S(545,1490,-5,.66*pop(t,L.g2.t+.35),board(tx(0,-110,46,'patient')+tx(0,-20,56,'a farm')+tx(0,50,56,'agent')+tx(0,140,42,'(example)',{c:'#5b6478'})))},
t=>{const w=Math.sin(t*9);let g=BG('url(#chk)')+burst(t,540,1160,560,'#fff3c4')+ground('#4fae62',1600)+crops(1660,1.1,t);
 g+=M(310,1700,1.35,t,{ra:-50+w*5,la:20,lx:14,ly:-8})+PU(840,1640,1.05,t,0);
 if(t<tOr)g+=S(560,960,-2,pop(t,at('g2','example')),tag(560,230,tx(0,-26,50,'example',{c:'#5b6478'})+tx(0,56,72,'a farm agent')));
 return g+S(640,1000,4,1.35*pop(t,tOr),tick())+zap(t,tOr,640,1000,'#e4412b',300)+S(300,800,-3,pop(t,tOr+.12),tag(380,110,tx(0,22,62,'one order',{c:'#fff'}),'#16776d'))},
t=>{const w=Math.sin(t*9),q=out((t-L.m1.t-.5)/.6);let g=BG('url(#str)')+ground('#4fae62',1560)+crops(1620,1.1,t);
 g+=PU(830,1640,1.2,t,0)+M(310,1700,1.4,t,{ra:-58+w*8,la:-10,lx:14,ly:-4});
 return g+S(400,840,-3,1.05*pop(t,tAsk),bub(620,200,tx(0,26,78,'20 minutes!')))+S(480+q*330,1090+q*80-Math.sin(q*3.1)*60,-8+q*12,.8*pop(t,L.m1.t+.35),tick())},
t=>{const w=Math.sin(t*9),on=t>=tRun,q=out((t-tRe)/.8),x=t>=tGo;let g=BG('url(#strt)')+ground('#4fae62',1560)+crops(1620,1.1,t);
 g+=PU(830,1640,1.3,t,on)+M(230,1700,1.15,t,{lx:14,ly:-10,ra:-20,la:30});
 g+=S(820,1130,2,pop(t,tRun),tag(420,110,tx(0,22,60,'pump is on',{c:'#fff'}),'#16776d'));
 if(t>=tRe-.05){const f=x?cl((t-tGo)/1.1):0;g+=S(800-q*280-f*60,950-q*70-f*170+0,-q*14-f*50,1.1*pop(t,tRe)*(1-f*.55),reply())}
 return g+(x?S(300,1080,-4,1.05*pop(t,tGo),tag(400,120,tx(0,22,60,'reply lost',{c:'#fff'}),'#e4412b'))+zap(t,tGo,300,1080,'#14213d',230):'')},
t=>{const w=Math.sin(t*9),x=t>=tFa;let g=BG('url(#strr)')+ground('#2f7fd1',1640);
 g+=M(300,1740,1.5,t,{lx:x?0:Math.round(w)*12,ly:-12,ra:x?14:-40,la:x?44:20});
 g+=S(740,930,3,1.1*pop(t,cTh+.15),`<circle cx="-300" cy="190" r="22" fill="#fffdf6"/><circle cx="-250" cy="130" r="34" fill="#fffdf6"/>`+tag(500,250,tx(0,-40,50,'my order',{c:'#5b6478'})+tx(0,56,84,x?'failed?':'. . .',{c:x?'#e4412b':'#14213d'})));
 return g+PU(860,1680,.95,t,1)+S(800,1390,3,pop(t,tFa+.15),tag(340,96,tx(0,18,50,'but it runs!')))},
t=>{const w=Math.sin(t*9),q=out((t-tAg)/.6),n=t>=tNe;let g=BG('url(#strr)')+ground('#e4412b',1640);
 g+=S(540,720,-2,pop(t,tMi),tag(620,120,tx(0,22,62,'common mistake',{c:'#fff'}),'#e4412b'));
 g+=GG(215,1440,.74,t,{brow:14,arm:-6,m:n?'side':undefined})+M(535,1790,.85,t,{ra:-30+w*7,la:40,lx:12,ly:-10})+PU(900,1700,.85,t,1);
 if(t>tAg-.05)g+=S(430+q*250,1190-q*110,-10+q*13,1.15*pop(t,tAg),tick());
 return g+(n?S(700,935,-6,1.05*pop(t,tNe),tag(380,100,tx(0,20,58,'a new order?'))):'')},
t=>{const w=Math.sin(t*9);let g=BG('url(#strr)')+burst(t,540,1180,560,'#fff3c4')+ground('#e4412b',1640);
 g+=M(540,1740,1.9,t,{ra:-58+w*12,la:-24-w*10,lx:Math.round(w)*10,ly:-8});
 for(let i=0;i<4;i++){const p=t-tJu-i*.14;if(p>0)g+=S(180+i*240,800+(i%2)*50+Math.sin(t*6+i)*14,-14+i*9,.72*pop(t,tJu+i*.14),tick())}return g},
t=>{const w=Math.sin(t*9),x=t>=tFo;let g=BG('url(#chkb)')+ground('#4fae62',1480)+crops(1540,1.2,t);
 g+=PU(850,1500,1.2,t,1,1)+farmer(240,1290,.8,{m:x?'wow':'open',tilt:w*3,arm:-8+w*5,v:0})+pool(1700-(x?out((t-tFo)/.8)*110:0)+w*5);
 g+=S(250,790,-3,.8*pop(t,L.g5.t+.1),tick())+S(540,790,0,pop(t,L.g5.t+.35),tx(0,34,120,'+'))+S(830,790,3,.8*pop(t,L.g5.t+.45),tick());
 return g+S(735,1030,-2,1.0*pop(t,tFo),tag(520,170,tx(0,38,108,'40 min',{c:'#fff'}),'#e4412b'))+zap(t,tFo,735,1030,'#14213d',320)},
t=>{const w=Math.sin(t*9);let g=BG('url(#str)')+ground('#4fae62',1600);
 g+=S(280,960,-3,1.1*pop(t,cTe+.15),tick())+S(800,960,3,1.1*pop(t,cTe+.3),tick());
 g+=S(280,1155,-3,pop(t,tS1),tag(420,100,tx(0,19,54,'second try',{c:'#fff'}),'#16776d'))+S(800,1155,3,pop(t,tS2),tag(420,100,tx(0,19,54,'second order',{c:'#fff'}),'#e4412b'));
 g+=S(540,745,-1.5,pop(t,at('g5','cannot')),tag(640,110,tx(0,21,60,'they look the same')));
 return g+PU(560,1680,1.45,t,1)+[0,1].map(i=>S(200+i*730,1420,-12+i*24+w*4,pop(t,tS2+.15),tx(0,50,150,'?',{c:'#e4412b'}))).join('')},
t=>{const w=Math.sin(t*9);let g=BG('url(#chk)')+burst(t,540,1120,540,'#fff3c4')+ground('#23a094',1620);
 return g+GG(320,1190,.95,t,{arm:-14+w*3})+M(800,1700,1.1,t,{ra:14,la:42,lx:-10,ly:-6})+S(888,1329,0,.85,plaster)+S(790,980,3,pop(t,L.g6.t+.5),tag(400,120,tx(0,22,58,'the fix',{c:'#fff'}),'#16776d'))},
t=>{const w=Math.sin(t*9),n=t>=tNu;let g=BG('url(#chk)')+ground('#23a094',1640)+badge(1,'number every order',t,c1+.1,'#e4412b');
 g+=S(540,1060,-3+w*.6,1.75*pop(t,c1+.35),tick(n?'7':' '))+zap(t,tNu,760,1050,'#e4412b',220);
 return g+GG(230,1520,.72,t,{arm:-20+w*4})+M(790,1780,1.1,t,{ra:-50+w*6,la:20,lx:-4,ly:-14})},
t=>{const w=Math.sin(t*9),s=t>=tSa;let g=BG('url(#chkb)')+ground('#ffc21a',1640)+badge(2,'use the same number',t,b2,'#2f7fd1');
 g+=S(280,1010,-3,1.1*pop(t,b2+.2),tick('7'))+S(800,1010,3,1.1*pop(t,tA1),tick(s?'7':' '));
 g+=S(280,1195,-3,pop(t,b2+.35),tag(330,96,tx(0,18,52,'first try')))+S(800,1195,3,pop(t,tA1+.12),tag(330,96,tx(0,18,52,'second try')));
 if(s)g+=S(945,1016,0,pop(t,tSa),`<circle r="82" fill="none" stroke="#e4412b" stroke-width="15"/>`)+S(425,1000,0,pop(t,tSa+.1),`<circle r="82" fill="none" stroke="#e4412b" stroke-width="15"/>`);
 return g+M(540,1790,1.3,t,{ra:-55+w*6,la:-20-w*4,lx:s?0:12,ly:-14})},
t=>{const w=Math.sin(t*9),s=t>=tSe,q=out((t-tRp)/.7);let g=BG('url(#strt)')+ground('#4fae62',1600)+badge(3,'the pump checks',t,b3,'#16776d');
 g+=PU(340,1640,1.1,t,1);
 g+=S(730,1090,2,1.25*pop(t,tLi),board(tx(0,-112,46,'orders seen',{c:'#5b6478'})+['5','6','7'].map((n,i)=>`<g transform="translate(0 ${-50+i*82})">`+(i==2&&s?`<rect x="-134" y="-38" width="268" height="78" rx="12" fill="#ffc21a"/>`:'')+tx(-70,22,60,n)+`<g transform="translate(50 0)">${OK(.42)}</g></g>`).join('')));
 g+=S(250,960,-4,.9*pop(t,b3+.3),tick('7'))+(s?zap(t,tSe,730,1230,'#e4412b',280):'');
 g+=M(870,1810,.8,t,{lx:-12,ly:-12,ra:-20,la:20});
 return g+(t>=tRp-.05?S(330+q*260,1330+q*110,-6+q*8,1.15*pop(t,tRp),reply()):'')},
t=>{const w=Math.sin(t*9);let g=BG('url(#chk)')+burst(t,540,1160,560,'#fff3c4')+ground('#4fae62',1600)+crops(1650,1.1,t);
 g+=PU(885,1650,1.0,t,1)+M(320,1720,1.4,t,{ra:-60+w*8,la:-24-w*8,lx:10,ly:-4});
 return g+S(790,960,4,1.2*pop(t,L.m3.t+.1),reply())+S(790,1140,-2,pop(t,at('m3','already')),tag(420,110,tx(0,21,58,'only 20 min',{c:'#fff'}),'#16776d'))},
t=>{const w=Math.sin(t*9),o=t>=tOn;let g=BG('url(#str)')+ground('#4fae62',1600)+S(540,725,-1.5,pop(t,tId),tag(720,140,tx(0,24,80,'idempotency',{c:'#fff'}),'#14213d'));
 g+=S(260,985,-4,pop(t,tT1),tick('7'))+S(260,1235,3,pop(t,tT2),tick('7'))+u('arr',T(545+w*6,1110,0,1.2*pop(t,tT2+.2)));
 g+=PU(860,1290,1.0,t,1)+S(820,1420,-2,1.05*pop(t,tOn),tag(420,130,tx(0,25,68,'runs once',{c:'#fff'}),'#16776d'));
 return g+GG(230,1610,.52,t,{arm:-14})},
t=>{const w=Math.sin(t*9),o=t>=tOk;let g=BG('url(#chkb)')+burst(t,540,1160,560,'#fff3c4')+ground('#2f7fd1',1620);
 g+=GG(300,1230,.9,t,{arm:o?-22+w*4:4,m:o&&t>D('g10')-.25?'happy':undefined})+M(800,1720,1.2,t,{ra:o?-50+w*8:-10,la:o?-15:34,lx:-8,ly:-8});
 g+=S(770,850,3,1.1*pop(t,tSt),tick(o?'7':0))+S(770,1050,-2,pop(t,tSt+.1),tag(330,96,tx(0,18,54,'try again')));
 return g+(o?S(780,1185,3,1.05*pop(t,tOk),tag(400,120,tx(-55,24,72,'safe',{c:'#fff'})+`<g transform="translate(110 0)">${OK(.62).replace('#16776d','#fff')}</g>`,'#16776d')):'')},
t=>{const w=Math.sin(t*9);let g=BG('url(#strt)')+ground('#4fae62',1560)+burst(t,540,1120,540,'#fff3c4')+GG(540,1160,.98,t,{arm:-16+w*4,m:t>tFl+.3?'happy':undefined});return g+handle(t)},
t=>{const w=Math.sin(t*9),p=t>=tPo;let g=BG('url(#str)')+ground('#c9954f',1500);
 g+=pile(640,1500,7,5,.95,112,84)+M(180,1450,.9,t,{lx:14,ly:-4,ra:-40+w*6,la:20});
 const a=p?0:1;g+=S(690+a*Math.sin(t*3)*170,1130+a*Math.cos(t*2.3)*60,0,1.25,lens+(p?`<g transform="scale(${.68*pop(t,tPo)})">${potS}</g>`:''))+(p?zap(t,tPo,690,1130,'#e4412b',210):'');
 return g+S(690,800,-2,pop(t,at('g11','thousands')),tag(640,120,tx(0,22,60,'thousands of notes')))+handle(t)}];
const KEY={g1:['twice','lost'],g2:['clinic','one','order'],m1:['twenty'],g3:['starts','lost','failed'],g4:['mistake','again','new'],m2:['again'],g5:['forty','minutes','second'],g6:['fix','number','ticket'],g7:['same'],g8:['list','seen','old'],m3:['already'],g9:['idempotency','twice','once'],g10:['again','safe'],g11:['next','blue','pottery']};
const PH={g1:[3,3,5],g2:[4,3,3,3],m1:[3,3],g3:[3,3,6,4,3],g4:[5,5,5],m2:[2,5],g5:[4,4,3,4,4],g6:[6,2,3,3,3],g7:[2,4,3,2],g8:[2,5,5,4,3],m3:[1,4],g9:[4,3,3,5],g10:[1,5,4],g11:[5,3,3,2,2]};
play(SC,cut,captions(PH,KEY));
