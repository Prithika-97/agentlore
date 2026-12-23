const TA=['நாளைக்கு','தண்ணீர்','பாய்ச்சலாமா?'];
const ta=(x,y,z,l,c)=>tx(x,y,z,l,{f:'Ta',c});
const ME=(x,y,s,t,o={})=>{const v=Math.max(lv('m',t),lv('t',t)),w=Math.sin(t*9);return masc(x,y+(v>.4?-10:0),s,{v,r:w*2.2+(o.r||0),ra:o.ra??-8,la:o.la??34,lx:o.lx||0,ly:o.ly??4})};
const badge=(n,l,t,t0,c)=>S(540,690,-1.5,pop(t,t0),tag(820,120,`<circle cx="-330" r="44" fill="${c}"/>`+tx(-330,18,54,n,{c:'#fff'})+tx(44,20,l.length>16?56:64,l)));
const paperQ=(z=1)=>tag(380,330,ta(0,-62,42,TA[0])+ta(0,16,42,TA[1])+ta(0,94,42,TA[2]));
const D=id=>L[id].t+L[id].d;
const tq=ev('pop',.45),tNew=ev('pop',at('g1','new')),tType=ev('pop',at('g1','type')),tTalk=ev('pop',at('g1','talks')),tSame=ev('ding',L.m1.t+.1);
const tSt=ev('pop',at('g2','stays')),tEar=ev('pop',at('g2','ear')),tMo=ev('pop',at('g2','mouth'));
const b1=ev('tick',at('g3','speech')),tW1=ev('whoosh',at('g3','becomes')),b2=ev('tick',at('g4','same')),tRd=ev('pop',at('g4','reads')),tPk=ev('ding',at('g4','rain'));
const b3=ev('tick',at('g5','reply')),tTx=ev('pop',at('g5','First')+.1),tAl=ev('pop',at('g5','speech'));
const tR=ev('pop',at('g6','rain')),tP=ev('pop',at('g6','heard')),tBad=ev('buzz',at('g6','wrong'));
const tSh=ev('pop',at('g7','text')),tCf=ev('ding',at('g7','confirm'));
const tIn=ev('pop',at('g8','in')),tOut=ev('pop',at('g8','out')),tSoil=ev('pop',at('g9','soil')),tStop=ev('buzz',at('g9','stops')),tF=ev('pop',at('g9','Follow')+.2);
const cut=['g1','g2','g3','g4','g5','g6','g7','g8','g9'].map(k=>ev('whoosh',L[k].t-.09));
const field=t=>{let g='';for(let i=0;i<8;i++)g+=u('tuft',T(70+i*140,1690+(i%2)*90,Math.sin(t*4+i)*5,1.15));return g};
const table=`<g filter="url(#st)"><path d="M-40 1560H1120V1980H-40Z" fill="#2f7fd1"/><path d="M-40 1560H1120V1592H-40Z" fill="#1f5fa6"/></g>`;
const SC=[
t=>{const v=lv('f',t),w=Math.sin(t*9);let g=BG('url(#str)')+S(900,740,Math.floor(t*6)*6,.8,u('sun'))+ground('#4fae62',1560)+field(t);
 g+=farmer(320,1180,1.02,{m:'open',tilt:v>.2?w*4:w,dy:v>.4?-9:0,arm:-8+w*3,v});
 return g+S(800,1080,-3+w*.6,1.12*pop(t,tq),bub(440,340,ta(0,-70,47,TA[0])+ta(0,14,47,TA[1])+ta(0,98,47,TA[2])))+S(800,1440,3,pop(t,.3),tag(400,130,wave(t,0,0,13,'#e4412b',v>.1,46)))},
t=>{const w=Math.sin(t*9);let g=BG('url(#chk)')+burst(t,540,1120,560,'#fff3c4')+ground('#23a094',1640);
 g+=GG(300,1190,.92,t,{arm:-8,brow:t>tNew&&t<tSame?14:0,m:t>tSame+.3?'happy':undefined});
 g+=S(800,850,-4,pop(t,tType),tag(360,120,tx(0,20,58,'typing'))+(t>tType+.15?`<path d="M-140 0H140" stroke="#e4412b" stroke-width="16" stroke-linecap="round"/>`:''));
 g+=S(800,1010,3,pop(t,tTalk),tag(360,130,wave(t,0,0,12,'#e4412b',t<L.m1.t,46)));
 g+=S(800,1190,-3,pop(t,tNew),tag(400,130,tx(0,22,62,t<tSame?'new agent?':'same agent',{c:'#fff'}),t<tSame?'#e4412b':'#16776d'))+zap(t,tSame,800,1190,'#e4412b',240);
 return g+ME(800,1740,1.1,t,{ra:t>tSame?-50+w*10:-8,la:t>tSame?-15:34,lx:-10})},
t=>{const w=Math.sin(t*9);let g=BG('url(#chkb)')+burst(t,540,1330,470,'#fff3c4')+GG(540,990,.62,t,{arm:-8})+table;
 g+=ME(540,1640,1.02,t,{ra:-20+w*3,la:-10,ly:t>tEar&&t<tMo?2:4,lx:t>tMo?12:t>tEar?-12:0});
 g+=S(172,1640,-3,.98*pop(t,tEar),box('M',{t:'ear',z:48}))+S(908,1640,3,.98*pop(t,tMo),box('V',{t:'mouth',z:48}));
 return g},
t=>{const w=Math.sin(t*9);let g=BG('url(#strt)')+ground('#23a094',1640)+badge(1,'speech to text',t,b1,'#e4412b');
 g+=S(250,1050,-3,pop(t,L.g3.t+.1),tag(390,330,u('icM',T(0,-70,0,1.0))+wave(t,0,96,13,'#e4412b',t<tW1+1,42),'#ffd9cf'));
 g+=u('arr',T(540+w*8,1050,0,1.05*pop(t,tW1)))+S(825,1050,3,pop(t,tW1+.2),paperQ());
 return g+GG(250,1800,.78,t,{tl:-3})+ME(820,1800,.86,t,{ly:-12,lx:4,ra:-35})},
t=>{const w=Math.sin(t*9),ok=t>=tPk;let g=BG('url(#chk)')+badge(2,'same agent',t,b2,'#2f7fd1')+GG(890,1200,.6,t,{arm:20})+table;
 g+=S(250,1010,-3,pop(t,tRd),paperQ())+u('arr',T(520,1080,38,.85*pop(t,tRd+.2)));
 g+=ME(640,1600,1.02,t,{ly:ok?6:-10,lx:ok?-10:-14,ra:-30+w*5,la:ok?-25:20});
 g+=S(230,1640,ok&&t<tPk+.4?w*4:0,1.18,box('R'))+zap(t,tPk,230,1450,'#e4412b',250);
 return g},
t=>{const w=Math.sin(t*9),sp=lv('t',t);const a=t>=L.a1.t-.08;let g=BG('url(#str)')+(a?rain(t):'')+ground('#4fae62',1600)+field(t);
 if(!a)g+=badge(3,'reply in his language',t,b3,'#16776d');
 const y=a?960:990;g+=S(780,y-10,a?1.5:-1.5,pop(t,tTx),bub(500,390,ta(0,-108,44,'நாளை தண்ணீர்')+ta(0,-30,44,'பாய்ச்ச வேண்டாம்.')+ta(0,48,44,'மழை வர')+ta(0,126,44,'வாய்ப்பு உள்ளது.'),'#fffdf6',1));
 g+=S(780,1275,2,pop(t,tAl),tag(420,130,wave(t,30,0,12,'#16776d',a?sp>.1:true,46)+u('icV',T(-165,0,0,.5)),'#d9f0e6'));
 if(a)g+=farmer(235,1210,.9,{m:t>L.a1.t+1.6?'happy':'side',tilt:w*2,arm:t>L.a1.t+1.6?-20+w*5:30,v:0});else g+=GG(230,1230,.86,t,{arm:-10});
 return g+ME(790,1800,1.0,t,{ra:-35+w*8,la:a?-10:25,lx:-10})},
t=>{const w=Math.sin(t*9),bad=t>=tBad;let g=BG('url(#strr)')+ground('#e4412b',1640);
 const c=(k,l,e,cc)=>tag(420,370,tx(0,-120,42,k,{c:'#5b6478'})+ta(0,8,104,l,cc)+tx(0,116,56,e));
 g+=S(270,860,-3,pop(t,tR),c('he said','மழை','rain','#2f7fd1'))+S(810,860,3,pop(t,tP),c('it heard','விலை','price','#e4412b'));
 g+=u('arr',T(540+w*6,860,0,.8*pop(t,tP)));
 g+=GG(260,1590,.86,t,{brow:12,m:bad?'side':undefined})+ME(790,1770,1.02,t,{ra:t>tP+.6?-55:-8,la:t>tP+.6?-10:34,ly:-8});
 if(t>tP+.6)g+=S(905,1290,6+w*2,1.35*pop(t,tP+.6),u('icP'));
 if(bad)g+=S(905,1290,0,0.8*pop(t,tBad),`<path d="M-84-84L84 84M84-84L-84 84" stroke="#e4412b" stroke-width="32" stroke-linecap="round"/>`);
 return g},
t=>{const w=Math.sin(t*9),ok=t>=tCf;let g=BG('url(#strt)')+ground('#4fae62',1600)+field(t);
 g+=farmer(265,1200,.95,{m:ok?'happy':'side',tilt:w*2,arm:ok?-22+w*5:-4,v:0});
 let c=tag(500,720,`<path d="M-250-334q0-26 26-26H224q26 0 26 26V-250H-250Z" fill="#14213d"/>`+tx(0,-286,52,'Did you say?',{c:'#fff'})+ta(0,-150,52,TA[0])+ta(0,-60,52,TA[1])+ta(0,30,52,TA[2])
  +`<rect x="-214" y="130" width="428" height="86" rx="24" fill="${ok?'#23a094':'#a5dbcb'}"/>`+tx(0,190,50,ok?'✓ yes':'yes',{c:ok?'#fff':'#14213d',f:'B,DejaVu Sans'})+`<rect x="-214" y="236" width="428" height="86" rx="24" fill="#fde3d8"/>`+tx(0,295,50,'say it again'));
 g+=S(780,1050,2,pop(t,tSh),c)+(ok?zap(t,tCf,780,1230,'#e4412b',280):'');
 return g+ME(820,1790,.72,t,{ly:-14,ra:-30,la:ok?-20:30})},
t=>{const w=Math.sin(t*9);let g=BG('url(#chkb)')+burst(t,540,1130,580,'#fff3c4')+ground('#e4412b');
 const e=t>D('g8')-.35;g+=GG(300,1130,.9,t,{arm:-12,m:e?'happy':undefined})+ME(770,1690,1.12,t,{lx:-6,ra:e?-45+w*10:-10,la:e?-15:34});
 return g+S(610,860,-5,.62*pop(t,tIn),box('M',{t:'way in',z:48}))+S(870,860,5,.62*pop(t,tOut),box('V',{t:'way out',z:46}))},
t=>{const w=Math.sin(t*9),x=t>=tStop;let g=BG('url(#chk)')+ground('#6b4226',1580);
 g+=S(350,1610,x&&t<tStop+.5?w*4:0,1.55*pop(t,tSoil),box('S',x?{c:'#8b93a7'}:{}));
 if(x)g+=S(350,1050,-4,pop(t,tStop),tag(440,120,tx(0,22,62,'no answer',{c:'#fff'}),'#e4412b'))+zap(t,tStop,350,1050,'#14213d',250);
 g+=ME(820,1660,1.05,t,{lx:-12,ly:x?-6:4,ra:x?-55:-8,la:x?-30:34});if(x)g+=u('drop',T(960,1290+((t*2)%1)*60,0,.9));
 return g+S(540,760,-2,pop(t,tF),tag(600,120,tx(0,24,66,'@agentic.bytes',{c:'#fff'}),'#14213d'))}];
const KEY={f1:['tomorrow'],g1:['tamil','talks','new'],m1:['me'],g2:['same','ear','mouth'],g3:['speech','written','words'],g4:['same','rain','forecast'],g5:['language','text','aloud'],a1:['dont','rain'],g6:['mistake','rain','price','wrong'],g7:['text','confirm'],g8:['same','in','out'],g9:['four','stops']};
const PH={f1:[3,3],g1:[3,2,4,2,4,3],m1:[1,3],g2:[2,3,3,2,3],g3:[2,3,3,3],g4:[2,3,4,3,3],g5:[2,4,3,5,3],a1:[3,3],g6:[5,3,2,3,4,3,3],g7:[3,2,5,4],g8:[1,5,3,3,4],g9:[2,2,4,2]};
play(SC,cut,captions(PH,KEY));
