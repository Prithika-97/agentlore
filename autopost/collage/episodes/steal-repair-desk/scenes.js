// Steal This Agent: a repair desk. Triage, routing, quote, then a stop for the landlord.
const D=id=>L[id].t+L[id].d;
const tDrip=.2,t11=ev('pop',at('g1','eleven')),tW=ev('whoosh',at('g1','water'));
const tMsg=ev('pop',at('g2','message')),tAg=ev('pop',at('g2','desk')),tJ=[0,1,2].map(i=>ev('tick',at('g2','three')+i*.22));
const b1=ev('tick',at('g3','triage')),tU=ev('pop',at('g3','deciding')),tPi=ev('pop',at('g3','pipe')),tDo=ev('pop',at('g3','squeaky')),tRk=ev('ding',D('g3')-.1);
const b2=ev('tick',at('g4','routing')),tPe=ev('pop',at('g4','person')),tLe=ev('pop',at('g4','leak')),tPl=ev('ding',at('g4','plumber')),tNo=ev('buzz',at('m1','paint'));
const b3=ev('tick',at('g5','price')),tFo=ev('pop',at('g5','four')),tHa=ev('pop',at('g5','hard'));
const tSp=ev('pop',at('g6','spend')),tAp=ev('buzz',at('m2','Approved')),tGo=ev('ding',at('m2','golden'));
const tSt=ev('pop',at('g7','stop')),tWa=ev('pop',at('g7','waits')),tLa=ev('pop',at('g7','landlord')),r1=ev('tick',at('g7','problem')),r2=ev('tick',at('g7','price')),r3=ev('pop',at('g7','button'));
const tSo=ev('pop',at('g8','sort')),tPp=ev('ding',at('g8','approve'));
const tFl=ev('pop',at('g9','follow')),tTw=ev('pop',at('g9','two')),tBk=ev('pop',at('g9','bike'));
const cut=['g2','g3','g4','g5','g6','g7','g8','g9'].map(k=>ev('whoosh',L[k].t-.09));

const tenant=(x,y,s,o={})=>S(x,y,0,s,`<path d="M-84 250L-92 560H-10L0 330L10 560H92L84 250Z" fill="#14213d"/><path d="M-100 552h90v34h-104q-6-22 14-34zM10 552h90q20 12 14 34H10z" fill="#fffdf6"/><path d="M-34-20h68v50h-68z" fill="#8f5636"/><path d="M-106 36Q-60 6-36 4Q0 44 36 4Q60 6 106 36L96 290H-96Z" fill="#23a094"/><path d="M36 4Q60 6 106 36L96 290H20Z" fill="url(#ht)"/><path d="M-46 8Q0 66 46 8Q30 78 0 78Q-30 78-46 8Z" fill="#1b847a"/><path d="M-16 66V130M16 66V130" stroke="#fffdf6" stroke-width="8" stroke-linecap="round"/><path d="M-58 180H58L70 250H-70Z" fill="#1b847a"/><path d="M-102 42Q-142 100-128 214L-94 220L-80 92Z" fill="#1b847a"/><circle cx="-112" cy="236" r="22" fill="#a4663f"/><g transform="translate(88 62) rotate(${o.arm||0})"><path d="M-22-14Q30-20 118-92L142-62Q70 22-8 40Z" fill="#1b847a"/><circle cx="146" cy="-92" r="27" fill="#a4663f"/></g>`)
 +S(x,y,o.tilt||0,s,`<ellipse cx="-150" cy="-170" rx="24" ry="38" fill="#a4663f"/><ellipse cx="150" cy="-170" rx="24" ry="38" fill="#a4663f"/><path d="M-150-220C-150-340 150-340 150-220C152-110 110-34 52-6Q0 18-52-6C-110-34-152-110-150-220Z" fill="#b87748"/><path d="M60-300C130-290 150-260 150-220C152-110 110-34 52-6Q30 6 0 8C90-60 110-200 60-300Z" fill="url(#ht)"/><path d="M-4-168Q-16-128-14-116Q0-104 16-114" fill="none" stroke="#7a4527" stroke-width="7" stroke-linecap="round"/>`+eyes(o.m)+`<path d="M-104-${240+(o.brow||0)}Q-70-${262+(o.brow||0)}-36-${242+(o.brow||0)}M36-${242+(o.brow||0)}Q70-${262+(o.brow||0)} 104-${240+(o.brow||0)}" fill="none" stroke="#2a1d24" stroke-width="17" stroke-linecap="round"/>`+mouth(0,o.m)+`<path d="M-164-196Q-190-330-116-376L-96-420L-54-396L-24-440L18-402L62-434L84-388Q190-350 164-196L140-268Q60-312-20-292Q-90-280-140-262Z" fill="#2a1d24"/>`);
const icWr=`<path d="M-62 74L18-6M18-6Q4-52 40-78L40-44L62-28L88-46Q92-4 50 10Q34 14 18-6Z" fill="none" stroke="#fffdf6" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"/>`;
const icRo=`<rect x="-76" y="-78" width="136" height="54" rx="14" fill="#fffdf6"/><path d="M60-52H86V-2H0V26" fill="none" stroke="#14213d" stroke-width="14" stroke-linejoin="round"/><rect x="-14" y="22" width="28" height="66" rx="10" fill="#14213d"/>`;
const icBo=`<path d="M18-88L-56 14H-8L-22 88L56-20H6Z" fill="#fffdf6"/>`;
const who=(ic,l,c,z=50)=>tag(300,330,`<path d="M-150-139q0-26 26-26H124q26 0 26 26V70H-150Z" fill="${c}"/><g transform="translate(0 -48) scale(1.05)">${ic}</g>`+tx(0,134,z,l));
const pipe=(t)=>`<path d="M-120-10H-22M22-10H120" stroke="#8b93a7" stroke-width="46"/><path d="M-34-42V22M34-42V22" stroke="#5b6478" stroke-width="20" stroke-linecap="round"/><path d="M-14-20L4-4L-6 12L14 22" stroke="#14213d" stroke-width="9" fill="none"/>`+[0,1,2].map(i=>u('drop',T(-26+i*26,34+((t*1.8+i*.33)%1)*58,0,.8))).join('');
const door=`<rect x="-52" y="-84" width="104" height="172" rx="6" fill="#b9754a"/><rect x="-34" y="-66" width="68" height="58" rx="4" fill="#8d4f2c"/><rect x="-34" y="10" width="68" height="58" rx="4" fill="#8d4f2c"/><circle cx="36" cy="2" r="8" fill="#ffc21a"/><path d="M74-50Q92-34 74-18M94-66Q124-34 94-2" fill="none" stroke="#e4412b" stroke-width="10" stroke-linecap="round"/>`;
const tap=c=>`<path d="M-80-20H20Q70-20 70 30V56H22V38Q22 28 10 28H-80Z" fill="${c}"/><rect x="-100" y="-40" width="28" height="88" rx="8" fill="${c}"/><path d="M-20-20V-56M-58-62H18" stroke="${c}" stroke-width="24" stroke-linecap="round"/><path d="M-60-8H14" stroke="#fffdf6" stroke-width="9" stroke-linecap="round" opacity=".7"/>`;
const bike=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="-120" cy="0" r="78" stroke="#14213d" stroke-width="18"/><circle cx="120" cy="0" r="78" stroke="#14213d" stroke-width="18"/><path d="M-120 0L-52-112H76L0 0ZM-52-112L0 0M76-112L120 0M76-112L66-156H108" stroke="#e4412b" stroke-width="18"/><path d="M-52-112L-60-142M-92-146H-30" stroke="#14213d" stroke-width="20"/></g>`;
const badge=(n,l,t,t0,c)=>S(540,700,-1.5,pop(t,t0),tag(820,120,`<circle cx="-330" r="44" fill="${c}"/>`+tx(-330,18,54,n,{c:'#fff'})+tx(44,20,l.length>16?56:64,l)));
const no=`<path d="M-84-84L84 84M84-84L-84 84" stroke="#e4412b" stroke-width="32" stroke-linecap="round"/>`;
const desk=(y=1590)=>`<g filter="url(#st)"><path d="M-40 ${y}H1120V1980H-40Z" fill="#2f7fd1"/><path d="M-40 ${y}H1120V${y+32}H-40Z" fill="#1f5fa6"/></g>`;

const SC=[
t=>{const w=Math.sin(t*9);let g=BG('#a9b9e0')+`<rect y="0" width="1080" height="690" fill="#fff8e6"/><rect y="672" width="1080" height="30" fill="#14213d"/>`;
 g+=S(205,900,0,1,`<rect x="-125" y="-130" width="250" height="260" rx="14" fill="#14213d"/><circle cx="40" cy="-40" r="42" fill="#ffd23f"/><circle cx="60" cy="-52" r="36" fill="#14213d"/><path d="M0-130V130M-125 0H125" stroke="#fffdf6" stroke-width="13"/>`);
 g+=ground('#b9754a',1600)+`<path d="M640 702L700 748L740 716L790 760L850 702Z" fill="#5b6478"/>`;
 const n=t>tW?26:9;for(let i=0;i<n;i++){const p=(i*.618+t*1.25)%1;g+=u('drop',T(690+(i*53)%130,740+p*760,0,t>tW?1.7:1.2))}
 g+=S(755,1660,w*(t>tW?1.5:0),1.25,`<path d="M-120-130H120L92 40H-92Z" fill="#e4412b"/><path d="M20-130H120L92 40H20Z" fill="url(#ht)"/><ellipse cy="-130" rx="120" ry="24" fill="#2f7fd1"/>`);
 g+=tenant(330,1200,.98,{m:'wow',brow:16,tilt:w*3,arm:-14+w*6});
 return g+S(840,880,3,pop(t,t11),tag(330,130,tx(0,26,72,'11:00 pm',{c:'#fff'}),'#14213d'))+S(945,1440,4,1,tag(190,70,tx(0,14,40,'example')))},
t=>{const w=Math.sin(t*9);let g=BG('url(#str)')+ground('#23a094',1640);
 g+=S(250,1180,-4+w*.6,1.12*pop(t,L.g2.t),u('phone'))+S(330,1010,-3,pop(t,tMsg),bub(480,210,tx(0,-14,56,'Water from my')+tx(0,54,56,'ceiling. Help!')));
 g+=M(780,1700,1.2,t,{lx:-12,ra:t>tAg?-40+w*8:-8,la:t>tAg?-10:34});
 g+=S(780,1150,2,pop(t,tAg),tag(460,110,tx(0,22,60,'repair desk',{c:'#fff'}),'#14213d'));
 [0,1,2].forEach(i=>g+=S(650+i*140,850,(i-1)*4,pop(t,tJ[i]),`<circle r="58" fill="${['#e4412b','#2f7fd1','#16776d'][i]}"/>`+tx(0,24,70,i+1,{c:'#fff'})));return g},
t=>{const w=Math.sin(t*9),rk=t>=tRk-.35;let g=BG('url(#strt)')+ground('#23a094',1660)+badge(1,'triage',t,b1,'#e4412b');
 const card=(ic,l)=>tag(400,390,`<g transform="translate(0 -56) scale(1.25)">${ic}</g>`+tx(0,158,50,l));
 g+=S(280,1080,-2,pop(t,tPi),card(pipe(t),'burst pipe'))+S(800,1080,2,pop(t,tDo),card(door,'squeaky door'));
 if(t<tPi+.05)g+=S(540,1040,-2,pop(t,tU),tag(620,150,tx(0,28,78,'How urgent?')));
 g+=S(280,1330,-3,pop(t,tDo+.35),tag(290,110,tx(0,24,64,'now',{c:'#fff'}),'#e4412b'))+S(800,1330,3,pop(t,tDo+.55),tag(290,110,tx(0,24,64,'later',{c:'#fff'}),'#5b6478'));
 return g+GG(235,1810,.6,t,{tl:-3,arm:-8})+M(800,1830,.8,t,{lx:t>tDo?6:-12,ly:-14,ra:-35+w*4})},
t=>{const w=Math.sin(t*9),mm=t>=L.m1.t-.08,x=t>=tNo;let g=BG('url(#chkb)')+ground('#ffc21a',1660)+badge(2,'routing',t,b2,'#2f7fd1');
 const hit=t>=tPl;
 g+=S(200,1010,-2+(hit&&t<tPl+.4?w*4:0),(hit&&!mm?1.12:1)*pop(t,tPe-.1),who(icWr,'plumber','#2f7fd1'))+S(540,1010,(mm&&!x)?w*2:0,(mm?1.1:1)*pop(t,tPe),who(icRo,'painter','#ffc21a'))+S(880,1010,2,pop(t,tPe+.12),who(icBo,'electrician','#e4412b',46));
 g+=zap(t,tPl,200,1010,'#e4412b',240);
 const q=out((t-tPl+.25)/.35);if(t>tLe)g+=S(560-q*360,1400-q*120,-3,pop(t,tLe)*(1-q*.15),tag(300,220,`<g transform="translate(0 -20) scale(.95)">${pipe(t)}</g>`));
 if(x)g+=S(540,960,0,pop(t,tNo),no);
 g+=M(790,1810,1.0,t,{lx:mm?-10:-12,ly:-14,ra:mm?-50:-10,la:mm?-15:34});if(!mm)g+=GG(270,1830,.55,t);else g+=GG(270,1830,.55,t,{m:'side',brow:12});return g},
t=>{const w=Math.sin(t*9);let g=BG('url(#str)')+badge(3,'the price',t,b3,'#16776d')+ground('#e4412b',1640);
 g+=S(250,1080,-3,1.1*pop(t,L.g5.t+.2),who(icWr,'plumber','#2f7fd1'));
 g+=S(730,1060,3+w*.5,pop(t,tFo),bub(500,300,tx(0,-50,48,'fix the pipe',{c:'#5b6478'})+tx(0,72,112,'₹4,000',{f:'B,DejaVu Sans'})))+zap(t,tFo,730,1060,'#e4412b',300);
 g+=S(740,1320,-3,pop(t,tHa),tag(480,110,tx(0,22,62,'the hard part',{c:'#fff'}),'#e4412b'));
 return g+GG(270,1600,.74,t,{brow:t>tHa?14:0,arm:-8})+M(800,1810,.9,t,{ly:-14,lx:-8,ra:-30})},
t=>{const w=Math.sin(t*9),a=t>=tAp-.08;let g=BG('url(#strr)')+ground('#e4412b',1640);
 for(let i=0;i<5;i++){const p=a?((t-tAp)*.8+i*.2)%1:0;if(t>tSp)g+=S(a?760-p*560:640+i*26,a?1130-Math.sin(p*3.1)*260:1120-i*16,-12+i*7+(a?w*8:0),pop(t,tSp)*(a?.9:1),`<rect x="-115" y="-62" width="230" height="124" rx="12" fill="#4fae62"/><rect x="-97" y="-45" width="194" height="90" rx="8" fill="none" stroke="#fffdf6" stroke-width="6"/>`+tx(0,28,78,'₹',{c:'#fffdf6',f:'B,DejaVu Sans'}))}
 g+=M(720,1760,1.2,t,{ra:a?-55+w*10:-30,la:a?-30:20,ly:-10,lx:a?0:-8});
 if(t>tGo-.05)g+=S(800,800,6+w*2,1.35*pop(t,tGo),tap('#ffc21a'))+zap(t,tGo,800,800,'#14213d',190);
 return g+GG(235,1500,.8,t,{m:a?'wow':undefined,brow:14,tl:-4,arm:a?-10:30})},
t=>{const w=Math.sin(t*9),l=t>=tLa-.1;let g=BG('url(#chk)')+ground('#23a094',1640);
 if(!l){g+=burst(t,540,1060,470,'#fff3c4')+S(540,1010,w,1.5*pop(t,tSt),`<polygon points="-62,-150 62,-150 150,-62 150,62 62,150 -62,150 -150,62 -150,-62" fill="#e4412b"/>`+tx(0,28,84,'WAIT',{c:'#fff'}))+zap(t,tSt,540,1010,'#14213d',280);
  return g+GG(230,1640,.7,t,{arm:-14})+M(800,1790,1.0,t,{ra:t>tWa?10:-35,la:t>tWa?40:20,lx:-8,ly:t>tWa?2:-12})}
 const c=tag(620,840,`<path d="M-310-394q0-26 26-26H284q26 0 26 26V-300H-310Z" fill="#14213d"/>`+tx(0,-340,54,"landlord's phone",{c:'#fff'})
  +(t>r1?`<g transform="translate(-190 -190) scale(.8)">${pipe(t)}</g>`+tx(-60,-196,46,'Burst pipe',{a:'start'})+tx(-60,-142,40,'sent 11:00 pm',{a:'start',c:'#5b6478'}):'')
  +(t>r2?`<path d="M-260-80H260" stroke="#e6dfcb" stroke-width="6"/>`+tx(0,60,120,'₹4,000',{f:'B,DejaVu Sans'})+tx(0,118,42,'plumber can come tonight',{c:'#5b6478'}):'')
  +(t>r3-.05?`<g transform="translate(0 270) scale(${pop(t,r3)})"><rect x="-240" y="-76" width="480" height="152" rx="40" fill="#23a094"/>${tx(0,26,76,'Approve',{c:'#fff'})}</g>`:''));
 g+=S(400,1110,-1.5,pop(t,tLa),c);
 return g+M(860,1780,.92,t,{lx:-14,ly:-8,ra:12,la:36})},
t=>{const w=Math.sin(t*9),p=t>=tPp;let g=BG('url(#chkb)')+burst(t,540,1160,560,'#fff3c4')+ground('#2f7fd1',1620);
 g+=GG(300,1230,.9,t,{arm:p?-22+w*4:10,m:p&&t>D('g8')-.2?'happy':undefined})+M(790,1700,1.1,t,{ra:-20,la:t>tSo&&!p?-20+w*8:24,lx:-6});
 g+=S(790,1180,3,pop(t,tSo),tag(400,120,tx(0,22,56,'agent sorts',{c:'#fff'}),'#16776d'));
 return g+S(330,1640,-3,1.05*pop(t,tPp),tag(500,120,tx(0,22,56,'person approves',{c:'#fff'}),'#e4412b'))+zap(t,tPp,330,1640,'#14213d',290)},
t=>{const w=Math.sin(t*9),n=t>=tTw-.2;let g=BG('url(#str)')+ground('#4fae62',1560);
 if(!n)g+=burst(t,540,1120,540,'#fff3c4')+GG(540,1180,.98,t,{arm:-16+w*4,m:t>tFl?'happy':undefined});
 else{g+=M(220,1590,.86,t,{lx:14,ra:-35+w*10,la:20})+S(860,1590,0,1,`<g transform="scale(-1 1)" style="filter:hue-rotate(215deg)">${masc(0,0,.86,{v:0,r:-w*2,ra:-35-w*10,la:20,lx:14,ly:4}).replaceAll('url(#st)','none')}</g>`);
  g+=S(540,1440,0,1.08*pop(t,tBk-.35),bike)+S(230,1090,-4,pop(t,tTw+.1),bub(300,150,tx(0,24,70,'₹3,000?',{f:'B,DejaVu Sans'})))+S(840,1090,4,pop(t,tTw+.5),bub(300,150,tx(0,24,70,'₹5,000!',{f:'B,DejaVu Sans'}),'#fffdf6',1))}
 return g+S(540,1610,-2,pop(t,tFl),tag(600,120,tx(0,24,66,'@agentic.bytes',{c:'#fff'}),'#14213d'))}];
const KEY={g1:['eleven','water','ceiling'],g2:['message','three','jobs'],g3:['triage','urgent','burst','squeaky'],g4:['routing','right','leak','plumber'],m1:['painter','paint'],g5:['price','four','thousand','hard'],g6:['mistake','spend'],m2:['approved','golden'],g7:['stop','waits','problem','price','button'],g8:['agent','person','approve'],g9:['steal','two','bike']};
const PH={g1:[3,2,3,5],g2:[4,5,3],g3:[4,3,5,4,4],g4:[4,3,5,3,4],m1:[3,4],g5:[4,2,5,4,4],g6:[4,3,2,3],m2:[1,3,3],g7:[4,4,4,4,2,4],g8:[1,5,4,4],g9:[3,4,3,3,3]};
play(SC,cut,captions(PH,KEY));
