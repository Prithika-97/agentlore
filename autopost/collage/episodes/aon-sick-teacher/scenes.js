// Agent or Not?: a teacher is sick and four classes need cover. Fixed steps in code, one model step to read the message. Made-up school.
const D=id=>L[id].t+L[id].d;
const tSk=ev('pop',at('g1','sick')-.1),cFo=at('g1','four')-.12,t4=[0,1,2,3].map(i=>ev('pop',cFo+.05+i*.16)),tNb=ev('buzz',at('g1','nobody'));
const tMu=ev('pop',at('g2','made-up')),tFx=ev('pop',at('g2','fix')),tBe=ev('ding',at('g2','first'));
const tQ=ev('pop',at('g3','agent')),tDe=ev('ding',at('g3','Decide'));
const tPk=ev('pop',at('m1','Pick')),tPk2=ev('pop',at('m1','Pick',1));
const tTe=ev('pop',at('g4','test')),tWr=[0,1,2,3,4].map(i=>ev('tick',at('g4','write')+i*.24)),tBf=ev('ding',at('g4','before'));
const b1=ev('tick',at('g5','one')),tMs=ev('pop',at('g5','message')),b2=ev('tick',at('g5','two')),tCl=[0,1,2,3].map(i=>ev('pop',at('g5','her')+i*.17));
const b3=ev('tick',at('g6','three')),tFr=ev('ding',at('g6','free')),b4=ev('tick',at('g6','four')),tSa=ev('ding',at('g6','same'));
const b5=ev('tick',at('g7','five')),tYe=ev('ding',at('g7','yes'));
const tAl=[0,1,2,3,4].map(i=>ev('tick',at('g8','write')+i*.17)),tNo=ev('buzz',at('g8','not'));
const tWf=ev('ding',at('g9','workflow')),tCo=ev('pop',at('g9','code'));
const tMw=[0,1,2].map(i=>ev('pop',at('g10','messages')+i*.24)),cLe=at('g10','let')-.12,tOn=ev('ding',at('g10','one'));
const tRe=ev('pop',at('m2','read')),tSt=ev('buzz',at('m2','stop'));
const tMi=ev('pop',at('g11','mistake')),tA5=ev('buzz',at('g11','all')),cCo=at('g11','That')-.09,tTi=ev('pop',at('g11','time')),tMo=ev('pop',at('g11','money'));
const tNk=ev('pop',at('g12','nobody')),tKn=ev('pop',at('g12','steps'));
const tR1=ev('pop',at('g13','write')),tR2=ev('ding',at('g13','workflow'));
const tFl=ev('pop',at('g14','Follow')+.2),cDi=at('g14','where')-.09,tFg=ev('buzz',at('g14','forgets')),tDg=ev('pop',at('g14','last'));
const cut=[cFo,L.g2.t-.09,L.g3.t-.09,L.m1.t-.09,L.g4.t-.09,L.g5.t-.09,at('g5','Step',1)-.09,L.g6.t-.09,at('g6','Step',1)-.09,L.g7.t-.09,L.g8.t-.09,L.g9.t-.09,L.g10.t-.09,cLe,L.m2.t-.09,L.g11.t-.09,cCo,L.g12.t-.09,L.g13.t-.09,L.g14.t-.09,cDi].map(t=>ev('whoosh',t));

// shared body for the two new people
const torso=(c,d,sk,pant,mid)=>`<path d="M-84 250L-92 560H-10L0 330L10 560H92L84 250Z" fill="${pant}"/><path d="M-100 552h90v34h-104q-6-22 14-34zM10 552h90q20 12 14 34H10z" fill="#14213d"/><path d="M-34-20h68v50h-68z" fill="${sk}"/><path d="M-106 36Q-60 6-36 4Q0 44 36 4Q60 6 106 36L96 290H-96Z" fill="${c}"/><path d="M36 4Q60 6 106 36L96 290H20Z" fill="url(#ht)"/>${mid}<path d="M-102 42Q-142 100-128 214L-94 220L-80 92Z" fill="${d}"/><circle cx="-112" cy="236" r="22" fill="${sk}"/>`;
const armOf=(d,sk,a)=>`<g transform="translate(88 62) rotate(${a||0})"><path d="M-22-14Q30-20 118-92L142-62Q70 22-8 40Z" fill="${d}"/><circle cx="146" cy="-92" r="27" fill="${sk}"/></g>`;
const headOf=(c,d)=>`<ellipse cx="-148" cy="-176" rx="22" ry="34" fill="${d}"/><ellipse cx="148" cy="-176" rx="22" ry="34" fill="${d}"/><path d="M-148-220C-150-340 150-340 148-220C150-110 108-34 52-6Q0 18-52-6C-108-34-150-110-148-220Z" fill="${c}"/><path d="M60-300C130-290 148-260 148-220C150-110 108-34 52-6Q30 6 0 8C90-60 110-200 60-300Z" fill="url(#ht)"/><path d="M-4-160Q-16-124-14-114Q0-102 16-112" fill="none" stroke="#8f5a38" stroke-width="7" stroke-linecap="round"/>`;
const brows=(c,b=0,sad=0)=>`<path d="M-106-${252+b-sad}Q-70-${274+b}-36-${252+b+sad}M36-${252+b+sad}Q70-${274+b} 106-${252+b-sad}" fill="none" stroke="${c}" stroke-width="14" stroke-linecap="round"/>`;
// the sick teacher: bob hair, purple dressing gown, scarf, thermometer
const teacher=(x,y,s,o={})=>S(x,y,0,s,torso('#7b5bb5','#64479b','#c98f6a','#8b93a7',`<path d="M0 30V290" stroke="#64479b" stroke-width="10"/>`)+armOf('#64479b','#c98f6a',o.arm))
 +S(x,y,o.tilt||0,s,`<path d="M-176 10Q-206-380 0-392Q206-380 176 10Q120 40 96-20H-96Q-120 40-176 10Z" fill="#5a2f22"/>`+headOf('#dda27c','#c98f6a')+eyes(o.m)+brows('#5a2f22',0,14)+`<ellipse cx="0" cy="-112" rx="24" ry="17" fill="#e4412b" opacity=".75"/><ellipse cx="-96" cy="-112" rx="32" ry="20" fill="#e4694f" opacity=".6"/><ellipse cx="96" cy="-112" rx="32" ry="20" fill="#e4694f" opacity=".6"/><path d="M-34-58Q0-78 34-58" fill="none" stroke="#9c332b" stroke-width="11" stroke-linecap="round"/><g transform="translate(20 -62) rotate(24)"><rect x="0" y="-11" width="140" height="22" rx="11" fill="#fff" stroke="#14213d" stroke-width="6"/><rect x="10" y="-4" width="96" height="8" rx="4" fill="#e4412b"/></g><path d="M-160-190Q-170-372 0-378Q170-372 160-190Q130-290 40-306Q-60-300-90-270Q-140-250-160-190Z" fill="#5a2f22"/><path d="M-108-10Q0 54 108-10L116 50Q0 110-116 50Z" fill="#ffc21a"/><path d="M50 40L92 34L104 170H44Z" fill="#ffc21a"/><path d="M48 120H100M46 146H102" stroke="#e4412b" stroke-width="12"/>`);
// the office person: grey side parting, moustache, green vest, tie
const clerk=(x,y,s,o={})=>S(x,y,0,s,torso('#eaf5fb','#c5dbe8','#a96f49','#33415f',`<path d="M-100 40Q-70 14-44 6L0 150L44 6Q70 14 100 40L94 290H-94Z" fill="#2c8f4e"/><path d="M-14 34H14L22 128L0 158L-22 128Z" fill="#e4412b"/>`)+armOf('#c5dbe8','#a96f49',o.arm))
 +S(x,y,o.tilt||0,s,headOf('#bf8258','#a96f49')+eyes(o.m)+brows('#8b8f9b',o.brow||0)+mouth(0,o.m=='happy'?'happy':o.m=='wow'?'wow':'')+(o.m=='wow'?'':`<path d="M0-98Q34-114 62-84Q32-80 0-86Q-32-80-62-84Q-34-114 0-98Z" fill="#8b8f9b"/>`)+`<path d="M-160-196Q-178-372-40-392Q150-410 160-196L140-256Q120-300 60-310Q-20-300-70-340Q-120-300-140-256Z" fill="#a9adb9"/>`);
const X=(s=1)=>`<path d="M${-60*s}-${60*s}L${60*s} ${60*s}M${60*s}-${60*s}L${-60*s} ${60*s}" stroke="#e4412b" stroke-width="${28*s}" stroke-linecap="round"/>`;
const OK=(s=1,c='#16776d')=>`<path d="M${-62*s} ${4*s}L${-16*s} ${50*s}L${66*s}-${52*s}" fill="none" stroke="${c}" stroke-width="${28*s}" stroke-linecap="round" stroke-linejoin="round"/>`;
const badge=(n,l,t,t0,c)=>S(540,700,-1.5,pop(t,t0),tag(840,120,`<circle cx="-340" r="44" fill="${c}"/>`+tx(-340,18,54,n,{c:'#fff'})+tx(44,20,58,l)));
const handle=t=>S(540,1580,-2,pop(t,tFl),tag(600,110,tx(0,22,66,'@agentic.bytes',{c:'#fff'}),'#14213d'));
const kid=(x,c,h,t,i)=>`<g transform="translate(${x} ${168+Math.sin(t*9+i*2)*6})"><path d="M-46 40Q-44-6 0-6T46 40Z" fill="${c}"/><circle cy="-40" r="38" fill="${['#c98f66','#a96f49','#e0aa84'][i%3]}"/><path d="M-40-36Q-44-84 0-84T40-36Q20-62-40-36Z" fill="${h}"/></g>`;
// a classroom with nobody at the front
const room=(n,t,q,c)=>`<rect x="-225" y="-205" width="450" height="410" rx="24" fill="${c}"/><rect x="-195" y="-178" width="390" height="196" rx="12" fill="#b9754a"/><rect x="-181" y="-164" width="362" height="168" rx="6" fill="#1f5c4d"/>`+tx(-88,-58,76,n,{c:'#fffdf6'})
 +`<g transform="translate(92 -60)" opacity="${q?1:.55}"><path d="M-56 62Q-54-2 0-2T56 62Z" fill="none" stroke="#ffd23f" stroke-width="7" stroke-dasharray="14 10"/><circle cy="-38" r="36" fill="none" stroke="#ffd23f" stroke-width="7" stroke-dasharray="14 10"/>${q?tx(0,2,84,'?',{c:'#ffd23f'}):''}</g>`
 +[-140,-47,47,140].map((x,i)=>kid(x,['#e4412b','#2f7fd1','#ffc21a','#7b5bb5'][i],['#2a1d24','#5a2f22','#14213d','#6b3a22'][i],t,i)).join('');
const clock=(h,m,c='#fffdf6')=>`<circle r="130" fill="#14213d"/><circle r="108" fill="${c}"/>`+[...Array(12)].map((_,i)=>`<rect x="-5" y="-98" width="10" height="20" rx="4" fill="#14213d" transform="rotate(${i*30})"/>`).join('')+`<path d="M0 0V-52" stroke="#14213d" stroke-width="16" stroke-linecap="round" transform="rotate(${h*30+m/2})"/><path d="M0 0V-80" stroke="#e4412b" stroke-width="11" stroke-linecap="round" transform="rotate(${m*6})"/><circle r="12" fill="#14213d"/>`;
const bell=`<path d="M-100 60Q-76 20-76-40Q-70-130 0-134Q70-130 76-40Q76 20 100 60Z" fill="#ffc21a"/><path d="M20-130Q70-120 76-40Q76 20 100 60H30Z" fill="url(#ht)"/><circle cy="78" r="26" fill="#14213d"/><rect x="-112" y="50" width="224" height="28" rx="14" fill="#d99a10"/><circle cy="-146" r="20" fill="#14213d"/>`;
const STEP=['read the message','find her classes','find who is free','same subject first','office says yes'],SC5=['#e4412b','#2f7fd1','#23a094','#7b5bb5','#d99a10'];
// five-step list; done(i) = scale of the tick, shown(i) = scale of the row text
const list=(shown,done,o={})=>`<rect x="-345" y="-390" width="690" height="780" rx="28" fill="#fffdf6"/><path d="M-345-362q0-28 28-28H317q28 0 28 28V-282H-345Z" fill="#14213d"/>`+tx(0,-316,54,'every step',{c:'#fff'})
 +STEP.map((l,i)=>`<g transform="translate(0 ${-210+i*128})">${o.hi===i?`<rect x="-325" y="-58" width="650" height="116" rx="20" fill="#d9f0e6"/>`:''}<circle cx="-274" r="38" fill="${SC5[i]}"/>${tx(-274,17,48,i+1,{c:'#fff'})}<g transform="scale(${shown(i)||.001} 1)">${tx(-218,17,48,l,{a:'start'})}</g><g transform="translate(290 0) scale(${done(i)||.001})">${OK(.4)}</g></g>`).join('');
const fc=(n,sub,sk,hair,c,o={})=>tag(300,330,`<path d="M-150-139q0-26 26-26H124q26 0 26 26V60H-150Z" fill="${c}"/>`+(o.long?`<path d="M-80 60V-60Q-76-142 0-142T80-60V60Z" fill="${hair}"/>`:'')+`<path d="M-68 60Q-64 16 0 16T68 60Z" fill="#fffdf6"/><circle cy="-40" r="60" fill="${sk}"/><path d="M-62-46Q-58-108 0-108T62-46Q20-76-10-74Q-40-70-62-46Z" fill="${hair}"/><circle cx="-21" cy="-34" r="7" fill="#2a1d24"/><circle cx="21" cy="-34" r="7" fill="#2a1d24"/><path d="M-16-10Q0 6 16-10" fill="none" stroke="#9c332b" stroke-width="6" stroke-linecap="round"/>`+tx(0,128,o.z||52,sub||n));
const F=[['#d99f78','#6b3a22','#d9f0e6',{long:1}],['#a96f49','#14213d','#f6cfc6',{}],['#c98f66','#2a1d24','#d9f0e6',{}],['#e0aa84','#8b8f9b','#f6cfc6',{long:1}]];
const pf=(i,l,c,z)=>fc('',l,F[i][0],F[i][1],c||F[i][2],{...F[i][3],z});
const icMsg=`<path d="M-56-44H56q14 0 14 14V24q0 14-14 14H-16L-44 62V38H-56q-14 0-14-14V-30q0-14 14-14Z" fill="#fffdf6"/><path d="M-42-16H42M-42 10H16" stroke="#14213d" stroke-width="10" stroke-linecap="round"/>`;
const node=(i,on)=>`<circle r="84" fill="${on?SC5[i]:'#c6cad6'}"/>`+(i==0?`<g transform="scale(.85)">${icMsg}</g>`:tx(0,32,92,i+1,{c:'#fff'}));
const coin=`<circle r="86" fill="#ffc21a"/><circle r="64" fill="none" stroke="#d99a10" stroke-width="10"/>`+tx(0,34,96,'₹',{c:'#14213d',f:'B,DejaVu Sans'});

const SC=[
t=>{const w=Math.sin(t*9);let g=BG('url(#str)')+burst(t,540,1100,600,'#fff3c4')+ground('#2f7fd1',1640);
 g+=teacher(480,1210,1.12*Math.max(.75,pop(t,0)),{m:t%1.3<.15?'blink':'open',tilt:-5+w*3,arm:20+w*4});
 return g+S(850,820,5+w,1.05*Math.max(.7,pop(t,.02)),tag(330,130,tx(0,26,76,'sick!',{c:'#fff'}),'#e4412b'))+zap(t,tSk,850,820,'#14213d',210)+S(540,1560,-2,pop(t,.3),tag(520,120,tx(0,22,60,'teacher at home')))},
t=>{const w=Math.sin(t*9),n=t>=tNb;let g=BG(n?'url(#strr)':'url(#chk)');
 [[285,850],[795,850],[285,1310],[795,1310]].forEach(([x,y],i)=>g+=S(x,y,(i%2?1.5:-1.5),pop(t,t4[i]),room(['6A','6B','7A','7C'][i],t,n,['#fffdf6','#eaf5fb','#eaf5fb','#fffdf6'][i])));
 return g+S(540,1582,-1.5,pop(t,tNb),tag(600,106,tx(0,20,58,'no teacher in class',{c:'#fff'}),'#e4412b'))},
t=>{const w=Math.sin(t*9),b=t>=tBe;let g=BG('url(#chkb)')+ground('#ffc21a',1640);
 g+=clerk(330,1200,1.0,{m:b?'wow':t%2.9<.1?'blink':'side',tilt:w*2.5,arm:-12+w*5,brow:b?14:0});
 g+=S(810,850,0,1.1*pop(t,L.g2.t),clock(7,40+Math.min(19,(t-L.g2.t)*5)));
 g+=S(810,1260,b?w*14:0,1.25*pop(t,tFx),bell)+zap(t,tBe,810,1240,'#e4412b',210);
 return g+S(330,1590,-2,pop(t,at('g2','office')),tag(420,110,tx(0,21,58,'school office',{c:'#fff'}),'#2c8f4e'))+S(800,1560,3,pop(t,tMu),tag(440,110,tx(0,19,52,'made-up school')))},
t=>{const w=Math.sin(t*9),d=t>=tDe;let g=BG(d?'url(#chk)':'url(#strt)')+burst(t,690,1100,480,'#fff3c4')+ground('#23a094',1640);
 g+=GG(220,1380,.8,t,{arm:-16+w*3});
 g+=S(720,830,-2,1.05*pop(t,tQ),tag(560,140,tx(0,26,76,'agent or not?',{c:'#fff'}),'#14213d'));
 g+=S(720,1090,2+(d?w*2:0),1.05*pop(t,tQ+.2),tag(480,190,tx(0,34,100,'agent',{c:'#fff'}),'#e4412b'))+S(720,1345,-2-(d?w*2:0),1.05*pop(t,tQ+.38),tag(480,190,tx(0,34,100,'not',{c:'#fff'}),'#2f7fd1'));
 return g+zap(t,tDe,720,1210,'#14213d',340)},
t=>{const w=Math.sin(t*9),j=Math.abs(Math.sin(t*10))*70;let g=BG('url(#str)')+burst(t,540,1120,580,'#fff3c4')+ground('#ffc21a',1640);
 g+=M(540,1700-j,1.7,t,{ra:-60+w*12,la:-34-w*12,ly:-12});
 return g+S(540,850,-3+w*2,1.15*pop(t,tPk),tag(560,170,tx(0,38,104,'pick me!',{c:'#fff'}),'#e4412b'))+zap(t,tPk2,540,1000,'#14213d',330)},
t=>{const w=Math.sin(t*9);let g=BG('url(#chkb)')+ground('#23a094',1640);
 g+=S(680,1110,1.5,pop(t,L.g4.t),list(i=>out((t-tWr[i])/.25),()=>0))+GG(165,1450,.68,t,{arm:-16+w*3});
 g+=S(170,800,-4,1.0*pop(t,tTe),tag(300,120,tx(0,22,62,'the test',{c:'#fff'}),'#e4412b'));
 return g+S(680,1568,-2,pop(t,tBf),tag(560,110,tx(0,20,56,'before you start',{c:'#fff'}),'#16776d'))},
t=>{const w=Math.sin(t*9);let g=BG('url(#chk)')+ground('#2f7fd1',1640)+badge(1,'read the message',t,b1,SC5[0]);
 g+=S(330,1170,-3+w*.6,1.3*pop(t,L.g5.t-.05),u('phone'));
 g+=S(440,1080,-2,1.1*pop(t,at('g5','read')),bub(590,290,tx(0,-58,52,"Hi, I have a fever.")+tx(0,10,52,"I can't come today.")+tx(0,80,48,'Ms. Lee',{c:'#1f5fa6'})));
 return g+M(835,1740,1.05,t,{lx:-13,ly:-14,ra:-20+w*6})+S(330,1520,-2,pop(t,tMs),tag(500,110,tx(0,20,54,'who? which day?',{c:'#fff'}),'#14213d'))},
t=>{const w=Math.sin(t*9),C=[[0,1],[1,3],[2,0],[3,2]],hr=['8:00','9:00','10:00','11:00'],rm=['6A','7C','6B','7A'];let g=BG('url(#strt)')+ground('#2f7fd1',1640)+badge(2,'find her classes',t,b2,SC5[1]);
 let k=tx(0,-292,54,"Ms. Lee's day",{c:'#fff'});
 for(let i=0;i<4;i++){const y=-180+i*136,p=pop(t,tCl[i]);k+=`<rect x="-310" y="${y-54}" width="620" height="112" rx="16" fill="#eaf5fb"/>`+tx(-190,y+20,54,hr[i])+`<g transform="translate(130 ${y+2}) scale(${p||.001})"><rect x="-160" y="-46" width="320" height="92" rx="16" fill="${SC5[1]}"/>${tx(0,18,52,'maths '+rm[i],{c:'#fff'})}</g>`}
 g+=S(630,1160,1.5,pop(t,at('g5','Step',1)-.1),`<rect x="-345" y="-370" width="690" height="700" rx="28" fill="#fffdf6"/><path d="M-345-342q0-28 28-28H317q28 0 28 28V-262H-345Z" fill="#14213d"/>`+k);
 return g+GG(160,1490,.62,t,{arm:-14+w*3})+S(680,1565,-2,pop(t,tCl[3]+.15),tag(560,104,tx(0,20,54,'4 classes to cover',{c:'#fff'}),'#e4412b'))},
t=>{const w=Math.sin(t*9),f=t>=tFr;let g=BG('url(#chkb)')+ground('#23a094',1640)+badge(3,'find who is free',t,b3,SC5[2]);
 [[290,990],[790,990],[290,1400],[790,1400]].forEach(([x,y],i)=>{const fr=i%3!=1&&i!=3;g+=S(x,y,i%2?2:-2,1.12*pop(t,at('g6','find')-.15+i*.1),pf(i,f?(fr?'free':'teaching'):'...',f?(fr?'#a5dbcb':'#f6b9a6'):'#eaf5fb'));
  if(f)g+=S(x+150,y-150,0,pop(t,tFr+i*.07),`<circle r="52" fill="#fffdf6"/>`+(fr?OK(.5):X(.4)))});
 return g+zap(t,tFr,540,1190,'#e4412b',260)},
t=>{const w=Math.sin(t*9),s=t>=tSa;let g=BG('url(#chk)')+ground('#7b5bb5',1640)+badge(4,'same subject first',t,b4,SC5[3]);
 g+=S(300,1060,-2+(s?w*1.5:0),(s?1.42:1.25)*pop(t,at('g6','pick')-.2),pf(0,'maths','#a5dbcb',60))+S(800,980,2,(s?1.1:1.2)*pop(t,at('g6','pick')-.05),pf(2,'art','#d5d8e0',60));
 g+=zap(t,tSa,300,1060,'#e4412b',290);
 g+=S(300,1390,-3,pop(t,tSa+.1),tag(360,120,tx(0,24,66,'first pick',{c:'#fff'}),'#16776d'));
 return g+GG(800,1530,.62,t,{arm:-16+w*3,m:s&&t>D('g6')-.15?'happy':undefined})+S(320,1550,2,pop(t,tSa+.25),tag(520,96,tx(0,15,44,'no match? anyone free')))},
t=>{const w=Math.sin(t*9),y=t>=tYe;let g=BG('url(#str)')+ground('#ffc21a',1640)+badge(5,'office says yes',t,b5,SC5[4]);
 g+=clerk(270,1310,.9,{m:y?'happy':'side',tilt:w*2.5,arm:y?-24+w*3:-4});
 g+=S(745,1170,2,1.05*pop(t,at('g7','person')-.1),tag(520,660,tx(0,-250,48,'Cover for 6A')+`<g transform="translate(0 -40) scale(1.0)">${pf(0,'maths','#a5dbcb',56)}</g><g transform="translate(0 226) scale(${y?1+.08*Math.max(0,1-(t-tYe)*3):1})"><rect x="-190" y="-66" width="380" height="132" rx="36" fill="${y?'#16776d':'#8b93a7'}"/>${tx(0,28,80,'Yes',{c:'#fff'})}</g>`));
 return g},
t=>{const w=Math.sin(t*9),n=t>=tNo;let g=BG(n?'url(#chk)':'url(#chkb)')+ground('#23a094',1640);
 g+=S(660,1120,1.5,1.0,list(()=>1,i=>pop(t,tAl[i])))+GG(150,1470,.66,t,{arm:-16+w*3,m:n&&t>D('g8')-.15?'happy':undefined});
 return g+S(650,1160,-7,1.08*pop(t,tNo),tag(700,180,tx(0,34,98,'not an agent',{c:'#fff'}),'#e4412b'))+zap(t,tNo,620,1160,'#14213d',400)},
t=>{const w=Math.sin(t*9),P=[[190,930],[540,930],[890,930],[715,1210],[365,1210]],lit=t<tCo?-1:Math.floor((t-tCo)/.34)%7;let g=BG('url(#strt)')+ground('#2f7fd1',1640);
 g+=`<g fill="none" stroke="#14213d" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><path d="M190 930H890L715 1210H365"/></g>`;
 P.forEach(([x,y],i)=>g+=S(x,y,0,1.15*(i<=lit?1.08:1)*pop(t,L.g9.t+i*.06),node(i,t<tCo||i<=lit)));
 g+=S(540,1390,-2,pop(t,tWf),tag(500,130,tx(0,26,80,'workflow',{c:'#fff'}),'#e4412b'));
 return g+GG(150,1620,.5,t,{arm:-16+w*3})+S(660,1560,1.5,pop(t,tCo),tag(640,110,tx(0,19,52,'your code runs the steps')))},
t=>{const w=Math.sin(t*9);let g=BG('url(#chkb)')+ground('#ffc21a',1640);
 g+=GG(190,1420,.72,t,{m:'side',arm:-10+w*3});
 g+=S(650,820,-2,1.05*pop(t,tMw[0]),bub(640,170,tx(0,20,56,"I can't come today")))+S(700,1090,2,1.05*pop(t,tMw[1]),bub(600,170,tx(0,20,56,'Fever, so sorry!'),'#d9f0e6'));
 return g+S(680,1360,-2,1.05*pop(t,tMw[2]),bub(640,170,tx(0,20,56,'Not well, 6A is at 8'),'#fff3c4'))},
t=>{const w=Math.sin(t*9);let g=BG('url(#chk)')+ground('#23a094',1640);
 g+=`<path d="M150 860H930" stroke="#14213d" stroke-width="18"/>`;
 [0,1,2,3,4].forEach(i=>g+=S(150+i*195,860,0,(i?.92:1.12)*pop(t,cLe+i*.06),node(i,1)));
 g+=M(285,1690,1.25,t,{lx:0,ly:-16,ra:-30,la:-34-w*6});
 g+=S(210,1055,-2,pop(t,at('g10','AI')),tag(290,110,tx(0,21,56,'AI model',{c:'#fff'}),'#16776d'));
 return g+S(700,1055,1,pop(t,at('g10','only')),tag(590,110,tx(0,21,54,'code does the rest',{c:'#fff'}),'#14213d'))+GG(730,1480,.66,t,{arm:-16+w*3})},
t=>{const w=Math.sin(t*9),s=t>=tSt;let g=BG('url(#str)')+burst(t,540,1160,560,'#fff3c4')+ground('#2f7fd1',1640);
 g+=M(340,1740,1.35,t,{lx:14,ly:-8,ra:s?-60:-20,la:30});
 g+=S(740,940,2,1.1*pop(t,tRe-.1),tag(520,360,tx(0,-100,48,'from the message',{c:'#5b6478'})+tx(-210,-8,60,'who:',{a:'start'})+tx(210,-8,60,'Ms. Lee',{a:'end',c:'#1f5fa6'})+tx(-210,90,60,'day:',{a:'start'})+tx(210,90,60,'today',{a:'end',c:'#1f5fa6'})));
 return g+S(840,1380,w*2,1.1*pop(t,tSt),`<polygon points="-62,-150 62,-150 150,-62 150,62 62,150 -62,150 -150,62 -150,-62" fill="#e4412b"/>`+tx(0,28,88,'STOP',{c:'#fff'}))+zap(t,tSt,840,1380,'#14213d',210)},
t=>{const w=Math.sin(t*9),a=t>=tA5;let g=BG('url(#strr)')+ground('#e4412b',1640);
 g+=M(540,1740,1.35,t,{lx:a?Math.round(Math.sin(t*12))*13:0,ly:a?Math.round(Math.cos(t*12))*13:-10,ra:-50+w*12,la:-24-w*12});
 [0,1,2,3,4].forEach(i=>{const an=a?-2.75+((i/5+(t-tA5)*.28)%1)*2.36:-2.75+i*.59;g+=S(540+Math.cos(an)*410,1400+Math.sin(an)*420,a?w*8:0,.9*pop(t,tMi+.1+i*.08),node(i,1))});
 return g+S(540,735,-2,1.1*pop(t,tMi),tag(560,120,tx(0,22,60,'common mistake',{c:'#fff'}),'#14213d'))},
t=>{const w=Math.sin(t*9);let g=BG('url(#strr)')+ground('#e4412b',1640);
 g+=M(540,1740,1.05,t,{lx:0,ly:-14,ra:-10,la:30});
 g+=S(290,930,-3,1.35*pop(t,tTi-.15),clock(8+(t-tTi)*1.5,(t-tTi)*90))+S(290,1200,-2,pop(t,tTi),tag(380,116,tx(0,22,62,'more time')));
 [0,1,2].forEach(i=>g+=S(700+i*85,980-i*55,-8+i*8+w*2,1.15*pop(t,tMo-.15+i*.1),coin));
 return g+S(790,1200,2,pop(t,tMo),tag(400,116,tx(0,22,62,'more money')))},
t=>{const w=Math.sin(t*9);let g=BG('url(#strt)')+ground('#ffc21a',1640);
 g+=`<g fill="none" stroke="#14213d" stroke-width="22" stroke-linecap="round" stroke-dasharray="4 44"><path d="M330 1500Q520 1300 300 1100T260 900"/><path d="M330 1500Q560 1280 560 1100T560 880"/><path d="M330 1500Q700 1420 720 1180T860 920"/></g>`;
 [[250,850],[560,830],[870,850]].forEach(([x,y],i)=>g+=S(x,y,(i-1)*5+w,1.15*pop(t,tNk+i*.12),`<circle r="96" fill="${SC5[i]}"/>`+tx(0,44,128,'?',{c:'#fff'})));
 g+=M(240,1740,1.0,t,{lx:6,ly:-16,ra:-40+w*8,la:20});
 return g+S(740,1300,-2,pop(t,at('g12','agent')),tag(480,130,tx(0,24,68,'agent job',{c:'#fff'}),'#16776d'))+S(740,1480,2,pop(t,tKn),tag(560,110,tx(0,19,52,'steps not known yet')))},
t=>{const w=Math.sin(t*9);let g=BG('url(#str)')+ground('#2f7fd1',1640);
 g+=GG(240,1330,.84,t,{arm:t>tR2?-22+w*4:4,m:t>D('g13')-.2?'happy':undefined});
 g+=S(740,930,2,1.05*pop(t,tR1-.1),tag(540,300,tx(0,-46,58,'You can write')+tx(0,28,58,'every step?')+`<g transform="translate(0 92)">${OK(.5)}</g>`));
 g+=S(740,1185,0,pop(t,at('g13','start')),`<g transform="rotate(90)">${u('arr')}</g>`);
 return g+S(740,1380,-2,1.1*pop(t,tR2),tag(540,210,tx(0,-24,52,'start with a',{c:'#fff'})+tx(0,62,92,'workflow',{c:'#ffc21a'}),'#14213d'))+zap(t,tR2,740,1380,'#e4412b',320)},
t=>{const w=Math.sin(t*9);let g=BG('url(#strt)')+ground('#4fae62',1560)+burst(t,540,1120,540,'#fff3c4')+GG(540,1160,.98,t,{arm:-16+w*4,m:t>tFl+.3?'happy':undefined});return g+handle(t)},
t=>{const w=Math.sin(t*9),f=t>=tFg;let g=BG('url(#chk)')+`<g filter="url(#st)"><path d="M-40 1330H330L380 1480H1120V1980H-40Z" fill="#b9754a"/><path d="M-40 1400H350L372 1470H1120V1510H-40Z" fill="#8d4f2c"/></g>`;
 g+=M(235,1390,1.0,t,{lx:f?Math.round(w)*12:14,ly:f?-14:-6,ra:f?-60:-25+w*6,la:f?-30:24});
 g+=S(745,1020,2,1.05*pop(t,cDi+.05),`<rect x="-290" y="-260" width="580" height="500" rx="20" fill="#7d4a2b"/><rect x="-262" y="-236" width="524" height="452" rx="12" fill="#fffdf6"/>`+tx(0,-150,58,"last year's dig")+[-70,0,70,140].map((y,i)=>`<rect x="-200" y="${y}" width="${[400,330,380,260][i]*(f?Math.max(0,1-(t-tFg-i*.1)*3):1)}" height="20" rx="10" fill="#c9b98f"/>`).join('')+(f?`<g transform="translate(0 50) scale(${pop(t,tFg+.35)||.001})">${tx(0,46,170,'?',{c:'#e4412b'})}</g>`:''));
 return g+S(730,1400,-2,pop(t,tDg),tag(520,110,tx(0,21,58,'all forgotten!',{c:'#fff'}),'#e4412b'))+handle(t)}];
const KEY={g1:['sick','four','nobody'],g2:['office','first','bell'],g3:['agent','decide'],m1:[],g4:['test','every','before'],g5:['read','message','her','classes'],g6:['free','same','subject'],g7:['person','yes'],g8:['all','five','not'],g9:['workflow','same'],g10:['many','only','one'],m2:['stop'],g11:['mistake','all','time','money'],g12:['nobody'],g13:['write','workflow'],g14:['next','forgets']};
const PH={g1:[3,4,4],g2:[4,5,4],g3:[4,3,2],m1:[2,2],g4:[4,5,4],g5:[2,4,2,3],g6:[2,4,2,3,4],g7:[2,5,2],g8:[4,2,4,3],g9:[4,4,3,3],g10:[4,3,3,4],m2:[3,4],g11:[3,4,3,3,4],g12:[3,3,3,2],g13:[4,3,4],g14:[5,4,2,3]};
play(SC,cut,captions(PH,KEY));
