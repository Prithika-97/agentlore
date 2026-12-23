// M2·E4: tool errors and retries. Matches call_tool() in agentlore-examples: three tries, then an honest answer.
const D=id=>L[id].t+L[id].d;
const tS=ev('pop',at('g1','soil')),tN=ev('buzz',at('g1','not')),tH=ev('pop',at('m1','Hello')+.05);
const tFa=ev('buzz',at('g2','fails')),tEr=ev('pop',at('g2','tool',1)),tC1=ev('tick',at('g2','two')),tC2=ev('tick',at('g2','choices')+.12);
const tHi=ev('whoosh',at('g3','hides')),tMk=ev('pop',at('g3','makes')),tFo=ev('pop',at('m2','forty'));
const tNb=ev('buzz',at('g4','nobody')),tBe=ev('ding',at('g4','better'));
const b1=ev('tick',at('g5','try')),tF1=ev('buzz',at('g5','failures')),tTw=ev('whoosh',at('g5','second')),tOk=ev('ding',at('g5','works'));
const b2=ev('tick',at('g6','limit')),tT=[0,1,2].map(i=>ev('buzz',at('g6','tries')+i*.4)),tSt=ev('pop',at('g6','stops'));
const b3=ev('tick',at('g7','tell')),tGv=ev('whoosh',at('g7','went')),tHo=ev('pop',at('g7','honest'));
const tNo=ev('pop',at('m3','not')),tPl=ev('pop',at('m3','check'));
const r1=ev('tick',at('g8','try')),r2=ev('tick',at('g8','limit')),r3=ev('ding',at('g8','never'));
const tVi=ev('pop',at('g9','village')),tLo=ev('buzz',at('g9','loses')),tFl=ev('pop',at('g9','Follow')+.2);
const cut=['m1','g2','g3','g4','g5','g6','g7','m3','g8','g9'].map(k=>ev('whoosh',L[k].t-.09));

const field=(t,n=8)=>{let g='';for(let i=0;i<n;i++)g+=u('tuft',T(70+i*140,1690+(i%2)*90,Math.sin(t*4+i)*5,1.15));return g};
const NIGHT=BG('#8fa3d6')+[[120,640],[300,720],[960,660],[620,650],[1010,900],[60,880]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="#fffdf6"/>`).join('');
const moon=(x,y,s)=>S(x,y,0,s,`<path d="M20-90A92 92 0 1 0 88 40A76 76 0 0 1 20-90Z" fill="#ffd23f"/>`);
const X=(s=1)=>`<path d="M${-60*s}-${60*s}L${60*s} ${60*s}M${60*s}-${60*s}L${-60*s} ${60*s}" stroke="#e4412b" stroke-width="${28*s}" stroke-linecap="round"/>`;
const OK=(s=1)=>`<path d="M${-62*s} ${4*s}L${-16*s} ${50*s}L${66*s}-${52*s}" fill="none" stroke="#16776d" stroke-width="${28*s}" stroke-linecap="round" stroke-linejoin="round"/>`;
const badge=(n,l,t,t0,c)=>S(540,700,-1.5,pop(t,t0),tag(820,120,`<circle cx="-330" r="44" fill="${c}"/>`+tx(-330,18,54,n,{c:'#fff'})+tx(44,20,60,l)));
const err=(w=430)=>tag(w,220,`<path d="M${-w/2}-84q0-26 26-26H${w/2-26}q26 0 26 26V-34H${-w/2}Z" fill="#e4412b"/>`+tx(0,-54,46,'error',{c:'#fff'})+tx(0,24,44,'soil sensor')+tx(0,78,44,'did not answer'));
const sens=dead=>box('S',dead?{c:'#8b93a7'}:{})+(dead?'<circle cy="-229" r="11" fill="#e4412b"/>':'');
const house=(c,r,lit)=>`<path d="M-90-120H90V0H-90Z" fill="${c}"/><path d="M-116-112L0-212L116-112Z" fill="${r}"/><path d="M20-120H90V0H20Z" fill="url(#ht)"/><rect x="-62" y="-92" width="50" height="46" rx="5" fill="${lit?'#ffd23f':'#14213d'}"/><rect x="14" y="-76" width="46" height="76" rx="5" fill="#6b4226"/>`;
const tower=on=>`<path d="M-70 0L0-360L70 0M-52-92H52M-36-176H36M-20-258H20M-52-92L36-176M52-92L-36-176" fill="none" stroke="#14213d" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><circle cy="-372" r="22" fill="${on?'#23a094':'#8b93a7'}"/>`+(on?`<path d="M42-410Q66-372 42-334M80-436Q122-372 80-308M-42-410Q-66-372-42-334M-80-436Q-122-372-80-308" fill="none" stroke="#e4412b" stroke-width="16" stroke-linecap="round"/>`:'');

const SC=[
t=>{const w=Math.sin(t*9),d=t>=tN;let g=NIGHT+moon(900,770,.95)+ground('#2c8f4e',1560)+field(t);
 g+=farmer(300,1180,.98,{m:t%2.7<.1?'blink':d?'open':'side',tilt:w*2,arm:-6+w*3,v:0});
 g+=S(780,1640,d&&t<tN+.5?w*5:0,1.3*pop(t,tS),sens(d));
 return g+(d?S(800,1110,-3,pop(t,tN),tag(420,120,tx(0,22,60,'no answer',{c:'#fff'}),'#e4412b')):'')},
t=>{const w=Math.sin(t*9);let g=NIGHT+ground('#6b4226',1500);
 g+=S(330,1650,0,1.7,sens(1))+M(790,1660,1.25,t,{lx:-15,ly:10,ra:-52+w*4,la:14});
 return g+S(390,960,-4,pop(t,tH),bub(420,190,tx(0,24,84,'Hello?'),'#fffdf6',1))},
t=>{const w=Math.sin(t*9),d=t>=tFa,q=t>=tC1;let g=BG('url(#str)')+ground('#23a094',1640);
 if(!q){g+=burst(t,540,1080,460,'#fff3c4')+S(540,1290,d&&t<tFa+.5?w*5:0,1.4,sens(d))+(d?zap(t,tFa,540,1080,'#e4412b',290):'');
  g+=S(540,800,-3,pop(t,tEr),tag(560,140,tx(0,28,84,'tool error',{c:'#fff'}),'#e4412b'))}
 else{g+=S(540,800,-2,1,tag(560,140,tx(0,28,84,'tool error',{c:'#fff'}),'#e4412b'));
  const c=(n,a,b,k)=>tag(430,300,`<circle cy="-76" r="50" fill="${k}"/>`+tx(0,-56,60,n,{c:'#fff'})+tx(0,78,64,a));
  g+=S(275,1080,-3,pop(t,tC1),c(1,'hide it','','#8b93a7'))+S(805,1080,3,pop(t,tC2),c(2,'handle it','','#16776d'))}
 return g+GG(260,1760,.68,t,{arm:-10})+M(810,1810,.95,t,{ly:-14,lx:q?-6:-12,ra:-30})},
t=>{const w=Math.sin(t*9),m=t>=L.m2.t-.08,h=out((t-tHi)/.4);let g=BG('url(#strr)')+ground('#e4412b',1640);
 g+=GG(230,1500,.76,t,{brow:14,m:m?'side':undefined,tl:-4});
 if(t<tMk)g+=S(730-h*0,1060+h*420,-3+h*8,1-h*.25,err());
 g+=M(750,1770,1.25,t,{ra:t>tMk?-55+w*4:-12,la:t>tMk?-12:30,lx:m?Math.round(w)*12:-10,ly:m?-8:4});
 if(h>=1)g+=S(490,1690,-12,.62,err());
 if(t>tMk)g+=S(730,1010,3+w,pop(t,tMk),tag(480,230,tx(0,-34,52,'soil is',{c:'#5b6478'})+tx(0,72,104,t>tFo?'40% wet':'? ? ?')))+zap(t,tFo,730,1010,'#14213d',290);
 if(m)g+=u('drop',T(960,1330+((t*2)%1)*60,0,1));return g},
t=>{const w=Math.sin(t*9),x=t>=tNb,b=t>=tBe-.35;if(b){let g=BG('url(#chk)')+burst(t,540,1120,540,'#fff3c4')+ground('#23a094',1620);
  return g+GG(320,1190,.95,t,{arm:-14+w*3})+M(790,1700,1.1,t,{ra:-30,lx:-10,ly:0})+S(780,1050,3,pop(t,tBe),tag(420,120,tx(0,22,58,'better way',{c:'#fff'}),'#16776d'))}
 let g=BG('url(#strr)')+ground('#e4412b',1640);
 g+=S(540,980,-2+w*.5,1.3,tag(480,230,tx(0,-34,52,'soil is',{c:'#5b6478'})+tx(0,72,104,'40% wet')));
 if(x)g+=S(560,1185,-5,1.0*pop(t,tNb),`<rect x="-300" y="-62" width="600" height="124" rx="18" fill="#fffdf6" stroke="#e4412b" stroke-width="14"/>`+tx(0,24,68,'made-up number',{c:'#e4412b'}));
 return g+GG(290,1640,.78,t,{brow:14})+M(790,1790,1.05,t,{lx:-8,ly:x?8:-12,ra:x?14:-30,la:x?44:20})},
t=>{const w=Math.sin(t*9),two=t>=tTw,ok=t>=tOk-.12;let g=BG('url(#strt)')+ground('#23a094',1640)+badge(1,'try again',t,b1,'#e4412b');
 const c=(n,on,i)=>tag(400,240,tx(0,-54,54,'try '+n,{c:'#5b6478'})+`<g transform="translate(0 44) scale(${pop(t,on)})">${i}</g>`);
 g+=S(290,960,-3,pop(t,tF1-.3),c(1,tF1,X(.8)))+u('arr',T(540+w*6,960,0,pop(t,tTw)))+S(790,960,3,pop(t,tTw+.1),c(2,tOk-.12,OK(.9)));
 g+=S(290,1590,two&&!ok?w*4:0,1.35,sens(!ok))+(ok?zap(t,tOk-.12,290,1390,'#e4412b',260):'')+(ok?S(300,1165,-3,pop(t,tOk),tag(330,110,tx(0,24,66,'24% wet'),'#d9f0e6')):'');
 return g+M(790,1790,1.1,t,{lx:-14,ly:-4,ra:-40+w*(two?10:3),la:ok?-20:20})},
t=>{const w=Math.sin(t*9),s=t>=tSt;let g=BG('url(#chkb)')+ground('#ffc21a',1640)+badge(2,'set a limit',t,b2,'#2f7fd1');
 [0,1,2].forEach(i=>g+=S(205+i*335,985,(i-1)*3,pop(t,b2+.25+i*.12),tag(290,250,tx(0,-58,54,'try '+(i+1),{c:'#5b6478'})+`<g transform="translate(0 46) scale(${pop(t,tT[i])})">${X(.85)}</g>`)));
 g+=S(300,1610,0,1.25,sens(1));
 g+=M(800,1780,1.05,t,{lx:-10,ly:s?0:-12,ra:s?12:-35,la:s?40:18});
 return g+(s?S(610,1262,w*.6,.95*pop(t,tSt),`<polygon points="-50,-120 50,-120 120,-50 120,50 50,120 -50,120 -120,50 -120,-50" fill="#e4412b"/>`+tx(0,24,72,'STOP',{c:'#fff'})):'')},
t=>{const w=Math.sin(t*9),q=out((t-tGv)/.5);let g=BG('url(#chk)')+ground('#2f7fd1',1640)+badge(3,'tell the model',t,b3,'#16776d');
 g+=S(210,1600,0,1.1,sens(1))+GG(300,1270,.0001,t);
 g+=M(780,1770,1.2,t,{lx:t>tHo?-4:-14,ly:q<1?-6:-12,ra:-45+w*4,la:q>.8?-10:24});
 g+=S(290+q*400,1130-Math.sin(q*3.1)*90,-4+q*6,1.05*pop(t,L.g7.t+.3),err());
 return g+S(330,960,-3,pop(t,tHo),tag(440,110,tx(0,22,60,'now it knows',{c:'#fff'}),'#16776d'))},
t=>{const w=Math.sin(t*9);let g=NIGHT+moon(920,690,.7)+ground('#2c8f4e',1580)+field(t);
 g+=farmer(270,1220,.92,{m:t>tPl+.4?'happy':'open',tilt:w*2,arm:t>tPl?-20+w*4:-4,v:0})+M(800,1760,1.12,t,{lx:-14,ra:-30+w*5,la:0});
 return g+S(765,930,-1.5,pop(t,L.m3.t),bub(540,350,tx(0,-92,50,"I couldn't read")+tx(0,-30,50,'the soil sensor.')+(t>tPl-.1?tx(0,62,50,'Please check the',{c:'#16776d'})+tx(0,122,50,'soil yourself.',{c:'#16776d'}):''),'#fffdf6',1))},
t=>{const w=Math.sin(t*9),e=t>r3;let g=BG('url(#str)')+burst(t,540,1160,580,'#fff3c4')+ground('#e4412b',1640);
 g+=GG(275,1290,.86,t,{arm:-14,m:e&&t>D('g8')-.2?'happy':undefined})+M(300,1840,.0001,t);
 [['1','try again','#e4412b',r1],['2','set a limit','#2f7fd1',r2],['3','never hide it','#16776d',r3]].forEach(([n,l,c,q],i)=>g+=S(770,790+i*155,(i-1)*1.5,pop(t,q),tag(500,124,`<circle cx="-186" r="42" fill="${c}"/>`+tx(-186,18,52,n,{c:'#fff'})+tx(44,19,54,l))));
 return g+M(790,1740,1.1,t,{lx:-6,ra:e?-45+w*10:-12,la:e?-15:34})},
t=>{const w=Math.sin(t*9),x=t>=tLo;let g=(x?NIGHT:BG('url(#chkb)'))+ground('#4fae62',1500);
 g+=S(850,1500,x&&t<tLo+.5?w*2:0,1.45*pop(t,L.g9.t+.1),tower(!x));
 [['#ffc21a','#e4412b',170,1520,1.15],['#fffdf6','#2f7fd1',450,1500,1.0],['#f6b9a6','#16776d',620,1560,1.1]].forEach(([c,r,a,b,s],i)=>g+=S(a,b,0,s*pop(t,tVi+i*.12),house(c,r,!x)));
 if(x)g+=S(850,960,0,pop(t,tLo),X(1.3))+zap(t,tLo,850,960,'#e4412b',160)+S(330,960,-3,pop(t,tLo+.2),tag(500,130,tx(0,24,68,'no network',{c:'#fff'}),'#e4412b'));
 return g+S(540,1610,-2,pop(t,tFl),tag(600,120,tx(0,24,66,'@agentic.bytes',{c:'#fff'}),'#14213d'))}];
const KEY={g1:['farmer','soil','sensor','not'],m1:['hello'],g2:['fails','error','two'],g3:['mistake','hides','number'],m2:['forty'],g4:['nobody','better'],g5:['again','second','works'],g6:['limit','three','stops'],g7:['tell','wrong','honest'],m3:['not','yourself'],g8:['again','limit','never'],g9:['five','loses','network']};
const PH={g1:[5,3,3,2],m1:[1,3],g2:[4,3,5,5],g3:[5,4,5],m2:[1,3,3],g4:[3,4,6],g5:[4,4,3,5],g6:[5,5,4],g7:[5,4,4,3],m3:[4,3,3,2],g8:[3,3,5],g9:[4,4,3]};
play(SC,cut,captions(PH,KEY));
