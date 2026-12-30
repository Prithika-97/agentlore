// M3·E2: RAG. A search sits between the question and the model and hands over three notes. Made-up dig, no example code yet.
// the voice needs lower case to say it as a word, the caption shows capitals
L.g9.w.find(q=>nz(q[0])=='rag')[0]='RAG,';
const D=id=>L[id].t+L[id].d;
const tTw=ev('ding',at('g1','twenty')),tRd=[0,1,2].map(i=>ev('pop',at('g1','read')+i*.2)),tTh=ev('ding',at('g1','three'));
const cWh=at('g2','Where')-.09,tAr=ev('pop',at('g2','archaeologist')-.2),tPo=ev('ding',at('g2','blue'));
const tEg=ev('pop',at('m1','Maybe'));
const tMi=ev('pop',at('g3','mistake')),cPe=at('g3','People')-.09,tDi=ev('whoosh',at('g3','ask')),tGu=ev('buzz',at('g3','guess'));
const tFx=ev('ding',at('g4','fix')),cPu=at('g4','Put')-.09,tSe=ev('ding',at('g4','search')),tQu=ev('pop',at('g4','question')),tMo=ev('pop',at('g4','model'));
const b1=ev('tick',at('g5','one')),cGo=at('g5','A')-.09,tCl=ev('ding',at('g5','close')),tSa=ev('pop',at('g5','same'));
const tTu=ev('pop',at('g6','turquoise')),tMa=ev('ding',at('g6','match')),tBl=ev('pop',at('g6','blue'));
const b2=ev('tick',at('g7','two')),tBe=[0,1,2].map(i=>ev('whoosh',at('g7','best')+i*.18));
const b3=ev('tick',at('g8','three')),tAn=ev('ding',at('g8','answers'));
const tTr=ev('pop',L.m2.t+.05),tWa=ev('ding',at('m2','wall'));
const tRa=ev('ding',at('g9','RAG')),tR3=['retrieval','augmented','generation'].map(w=>ev('pop',at('g9',w))),cRe=at('g9','Retrieval',1)-.09,tRi=ev('ding',at('g9','right'));
const cIf=at('g10','If')-.09,tCa=ev('buzz',at('g10','careful')),tW1=ev('buzz',at('g10','wrong')),tW2=ev('buzz',at('g10','wrong',1));
const tS1=ev('ding',at('g11','search')),tS2=ev('ding',at('g11','answer'));
const tFl=ev('pop',at('g12','Follow')+.2),cNo=at('g12','where')-.09,tEm=ev('pop',at('g12','email')),tHi=ev('buzz',at('g12','hidden'));
const cut=[L.g2.t-.09,cWh,L.m1.t-.09,L.g3.t-.09,cPe,L.g4.t-.09,cPu,L.g5.t-.09,cGo,L.g6.t-.09,L.g7.t-.09,L.g8.t-.09,L.m2.t-.09,L.g9.t-.09,cRe,L.g10.t-.09,cIf,L.g11.t-.09,L.g12.t-.09,cNo].map(t=>ev('whoosh',t));

// the archaeologist: sun hat, grey hair, khaki vest, no earrings
const arch=(x,y,s,o={})=>S(x,y,0,s,`<path d="M-84 250L-92 560H-10L0 330L10 560H92L84 250Z" fill="#7a5a3a"/><path d="M-100 552h90v34h-104q-6-22 14-34zM10 552h90q20 12 14 34H10z" fill="#4a2f20"/><path d="M-34-20h68v50h-68z" fill="#c98f66"/><path d="M-104 36Q-60 6-36 4Q0 44 36 4Q60 6 104 36L94 290H-94Z" fill="#fffdf6"/><path d="M-104 36Q-66 8-40 4L-30 120L-36 292H-96ZM104 36Q66 8 40 4L30 120L36 292H96Z" fill="#b8a066"/><path d="M104 36Q66 8 40 4L30 120L36 292H96Z" fill="url(#ht)"/><rect x="-86" y="170" width="42" height="50" rx="6" fill="#978150"/><rect x="44" y="170" width="42" height="50" rx="6" fill="#978150"/><path d="M-100 42Q-140 100-126 214L-92 220L-78 92Z" fill="#a38c55"/><circle cx="-110" cy="236" r="22" fill="#c98f66"/><g transform="translate(88 62) rotate(${o.arm||0})"><path d="M-22-14Q30-20 118-92L142-62Q70 22-8 40Z" fill="#a38c55"/><circle cx="146" cy="-92" r="26" fill="#c98f66"/></g>`)
 +S(x,y,o.tilt||0,s,`<path d="M-158-250Q-186-120-128-60H128Q186-120 158-250Z" fill="#a9a6a8"/><path d="M-146-230C-150-330 150-330 146-230C148-110 106-34 50-6Q0 16-50-6C-106-34-148-110-146-230Z" fill="#dba67c"/><path d="M60-300C130-290 146-260 146-230C148-110 106-34 50-6Q30 6 0 8C90-60 110-200 60-300Z" fill="url(#ht)"/><path d="M-4-168Q-16-128-14-116Q0-104 16-114" fill="none" stroke="#a86f49" stroke-width="7" stroke-linecap="round"/>`+eyes(o.m)+`<path d="M-104-238Q-70-258-36-240M36-240Q70-258 104-238" fill="none" stroke="#7d797c" stroke-width="13" stroke-linecap="round"/>`+mouth(0,o.m)+`<path d="M-120-290Q-116-440 0-440Q116-440 120-290Z" fill="#e6cf94"/><path d="M-122-318H122V-286H-122Z" fill="#e4412b"/><path d="M-236-268Q0-352 236-268Q240-246 200-250Q0-296-200-250Q-240-246-236-268Z" fill="#d9bd78"/>`);
const page=(c='#c9b98f',bg='#fffdf6')=>`<rect x="-85" y="-105" width="170" height="210" rx="8" fill="${bg}"/>`+[-62,-30,2,34,66].map((y,i)=>`<rect x="-60" y="${y}" width="${i%2?86:120}" height="11" rx="5" fill="${c}"/>`).join('');
const potS=(c='#2f7fd1')=>`<path d="M-44-104H44V-84Q100-50 92 14Q82 82 34 96H-34Q-82 82-92 14Q-100-50-44-84Z" fill="${c}"/><path d="M20-104H44V-84Q100-50 92 14Q82 82 34 96H6Q60 0 20-104Z" fill="url(#ht)"/><path d="M-90-8L-60-30L-30-8L0-30L30-8L60-30L90-8" fill="none" stroke="#fffdf6" stroke-width="11"/>`;
const potNote=`<rect x="-85" y="-105" width="170" height="210" rx="8" fill="#fffdf6"/><g transform="translate(0 -28) scale(.55)">${potS()}</g><rect x="-60" y="46" width="120" height="11" rx="5" fill="#c9b98f"/><rect x="-60" y="72" width="86" height="11" rx="5" fill="#c9b98f"/>`;
const pile=(x,y,cols,rows,s=1,dx=118,dy=78)=>{let g='';for(let r=0;r<rows;r++){let q='';for(let c=0;c<cols;c++)q+=`<g transform="translate(${(c-(cols-1)/2)*dx+(r%2)*22-11} 0) rotate(${((r*5+c)*37%15)-7})">${page()}</g>`;g+=S(x,y-105*s-r*dy*s,0,s,q)}return g};
const deskT=(x,y,w,s=1,h=250)=>S(x,y,0,s,`<rect x="${-w/2+30}" y="20" width="44" height="${h}" fill="#7d4a2b"/><rect x="${w/2-74}" y="20" width="44" height="${h}" fill="#7d4a2b"/><rect x="${-w/2}" y="-24" width="${w}" height="58" rx="12" fill="#b9754a"/><path d="M0-24H${w/2-12}q12 0 12 12V22q0 12-12 12H60Z" fill="url(#ht)"/>`);
const X=(s=1)=>`<path d="M${-60*s}-${60*s}L${60*s} ${60*s}M${60*s}-${60*s}L${-60*s} ${60*s}" stroke="#e4412b" stroke-width="${28*s}" stroke-linecap="round"/>`;
const OK=(s=1)=>`<path d="M${-62*s} ${4*s}L${-16*s} ${50*s}L${66*s}-${52*s}" fill="none" stroke="#16776d" stroke-width="${28*s}" stroke-linecap="round" stroke-linejoin="round"/>`;
const lens=`<path d="M70 70L150 150" stroke="#14213d" stroke-width="40" stroke-linecap="round"/><circle r="100" fill="#eaf5fb" stroke="#14213d" stroke-width="26"/>`;
const badge=(n,l,t,t0,c)=>S(540,700,-1.5,pop(t,t0),tag(840,120,`<circle cx="-340" r="44" fill="${c}"/>`+tx(-340,18,54,n,{c:'#fff'})+tx(44,20,58,l)));
const handle=t=>S(540,1580,-2,pop(t,tFl),tag(600,110,tx(0,22,66,'@agentic.bytes',{c:'#fff'}),'#14213d'));
const TQ='#2bb5ad';
const bowl=`<path d="M-110-50H110Q104 50 44 74V92H-44V74Q-104 50-110-50Z" fill="${TQ}"/><path d="M20-50H110Q104 50 44 74V92H0Q60 40 20-50Z" fill="url(#ht)"/><ellipse cx="0" cy="-50" rx="110" ry="24" fill="#1b847a"/><path d="M-92 6Q0 44 92 6" fill="none" stroke="#fffdf6" stroke-width="10"/>`;
const bowlNote=`<rect x="-85" y="-105" width="170" height="210" rx="8" fill="#fffdf6"/><g transform="translate(0 -30) scale(.6)">${bowl}</g><rect x="-60" y="46" width="120" height="11" rx="5" fill="#c9b98f"/><rect x="-60" y="72" width="86" height="11" rx="5" fill="#c9b98f"/>`;
const bone=`<rect x="-85" y="-105" width="170" height="210" rx="8" fill="#fffdf6"/><g transform="translate(0 -32) rotate(-24)" fill="#d9c9a0"><rect x="-44" y="-11" width="88" height="22"/><circle cx="-46" cy="-13" r="17"/><circle cx="-46" cy="13" r="17"/><circle cx="46" cy="-13" r="17"/><circle cx="46" cy="13" r="17"/></g><rect x="-60" y="46" width="120" height="11" rx="5" fill="#c9b98f"/><rect x="-60" y="72" width="86" height="11" rx="5" fill="#c9b98f"/>`;
const three=[potNote,bowlNote,potNote];
// the search step: a card with a lens, the new part of the Module 3 diagram
const find=(s=1)=>`<g transform="scale(${s})"><rect x="-190" y="-120" width="380" height="240" rx="30" fill="#ffc21a"/><path d="M60-120H160q30 0 30 30V90q0 30-30 30H0Z" fill="url(#ht)"/><g transform="translate(-104 -12) scale(.46)">${lens}</g>${tx(72,18,56,'search')}</g>`;
const down=(x,y,s=1,c='#14213d')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16-50H16V6H46L0 58L-46 6H-16Z" fill="${c}"/></g>`;
const mail=`<rect x="-250" y="-160" width="500" height="320" rx="22" fill="#fffdf6"/><path d="M-250-140L0 40L250-140" fill="none" stroke="#14213d" stroke-width="16" stroke-linejoin="round"/>`;

const SC=[
t=>{const w=Math.sin(t*9),r=t>=tRd[0];let g=BG('url(#str)')+burst(t,540,1160,570,'#fff3c4')+ground('#c9954f',1640);
 g+=pile(540,1900,9,7,.95,122,86);
 g+=M(250,1290,1.05,t,{ra:-30+w*8,la:20,lx:Math.round(Math.sin(t*5))*12,ly:8});
 if(!r)g+=S(620+Math.sin(t*4.2)*260,1330+Math.cos(t*3)*70,0,1.5,lens);
 g+=S(720,800,2,1.05*pop(t,.02),tag(560,140,tx(0,26,76,'20,000 notes',{c:'#fff'}),'#14213d'));
 [0,1,2].forEach(i=>g+=S(560+i*195,1110,(i-1)*6,1.05*pop(t,tRd[i]),three[i]));
 return g+S(755,1330,-2,1.1*pop(t,tTh),tag(440,130,tx(0,25,72,'only 3 read',{c:'#fff'}),'#e4412b'))+zap(t,tTh,755,1330,'#14213d',290)},
t=>{const w=Math.sin(t*9);let g=BG('url(#chkb)')+ground('#c9954f',1620);
 g+=pile(790,1720,5,7,.9,112,92)+arch(290,1230,.95*pop(t,tAr)||.001,{m:t%2.9<.1?'blink':'side',tilt:w*2.5,arm:-10+w*5});
 return g+S(735,800,3,pop(t,at('g2','example')),tag(560,120,tx(0,21,58,'made-up example')))},
t=>{const w=Math.sin(t*9);let g=BG('url(#chk)')+burst(t,540,1160,560,'#fff3c4')+ground('#c9954f',1620);
 g+=arch(270,1240,.95,{m:t%2.7<.1?'blink':'open',tilt:w*3,arm:-14+w*4});
 return g+S(745,870,2,pop(t,cWh+.15),bub(580,260,tx(0,-26,54,'Where did we find')+tx(0,50,54,'the blue pottery?',{c:'#1f5fa6'})))+S(790,1400,w*4,2.0*pop(t,tPo),potS())+zap(t,tPo,790,1400,'#e4412b',250)},
t=>{const w=Math.sin(t*9);let g=BG('url(#strt)')+ground('#ffc21a',1640);
 g+=M(330,1740,1.6,t,{ra:-50+w*10,la:-16-w*8,lx:t>tEg?14:0,ly:-10});
 g+=S(800,1560,0,1.3*pop(t,tEg),`<path d="M-190 60L0-230L190 60Z" fill="#e0b65c"/><path d="M0-230L190 60H50Z" fill="url(#ht)"/><path d="M-126-38H126M-64-132H64" stroke="#b98a35" stroke-width="9"/>`);
 return g+S(400,860,-3,1.05*pop(t,L.m1.t+.1),bub(620,190,tx(0,24,64,'never saw them!')))+S(820,1080,4,1.05*pop(t,tEg),tag(330,130,tx(0,25,74,'Egypt?',{c:'#fff'}),'#e4412b'))},
t=>{const w=Math.sin(t*9);let g=BG('url(#strr)')+ground('#e4412b',1640);
 return g+GG(540,1230,1.0,t,{brow:14,arm:-8})+S(540,1530,-2,1.1*pop(t,tMi),tag(640,130,tx(0,24,68,'common mistake',{c:'#fff'}),'#e4412b'))},
t=>{const w=Math.sin(t*9),q=out((t-tDi)/.5),z=t>=tGu;let g=BG('url(#strr)')+ground('#e4412b',1640);
 g+=arch(210,1330,.68,{m:'side',tilt:w*2,arm:-6+w*4})+M(820,1700,1.25,t,{lx:z?0:-12,ly:-10,ra:z?-50+w*8:-10,la:z?-14:34});
 g+=S(230+q*190,850,-3,pop(t,cPe+.15),bub(400,150,tx(0,20,54,'blue pottery?',{c:'#1f5fa6'})));
 g+=S(445,1665,0,.62,[0,1,2].map(i=>`<g transform="translate(${i*24-24} ${-i*26}) rotate(${i*5-5})">${page()}</g>`).join(''))+S(445,1500,-3,pop(t,at('g3','directly')),tag(330,90,tx(0,17,46,'notes unread')));
 return g+S(810,1010,3,1.1*pop(t,tGu),tag(420,140,tx(0,27,80,'a guess',{c:'#fff'}),'#14213d'))+zap(t,tGu,810,1010,'#e4412b',270)},
t=>{const w=Math.sin(t*9);let g=BG('url(#chk)')+burst(t,540,1120,540,'#fff3c4')+ground('#23a094',1620);
 return g+GG(320,1190,.95,t,{arm:-14+w*3})+M(800,1700,1.1,t,{ra:14,la:42,lx:-10,ly:-6})+S(790,980,3,pop(t,tFx),tag(400,120,tx(0,22,58,'the fix',{c:'#fff'}),'#16776d'))},
t=>{const w=Math.sin(t*9);let g=BG('url(#chkb)')+ground('#23a094',1660);
 g+=S(660,745,-1,pop(t,cPu+.1),bub(560,150,tx(0,20,56,'the question',{c:'#1f5fa6'}),'#fffdf6'));
 if(t>=tSe)g+=S(660,905,0,pop(t,tSe+.1),down(0,0))+S(660,1220,0,pop(t,tSe+.2),down(0,0));
 g+=S(660,1065,w*1.2,1.1*pop(t,tSe),find())+zap(t,tSe,660,1065,'#e4412b',300);
 g+=M(660,1640,.95,t,{ra:-20+w*5,la:20,lx:0,ly:-14})+S(930,1500,3,pop(t,tMo),tag(250,96,tx(0,18,52,'model',{c:'#fff'}),'#16776d'));
 return g+GG(205,1530,.66,t,{arm:-16+w*3})},
t=>{const w=Math.sin(t*9);let g=BG('url(#str)')+ground('#c9954f',1640)+badge(1,'search all the notes',t,b1,'#e4412b');
 g+=pile(540,1700,8,7,.95,118,96);
 return g+S(540+Math.sin((t-L.g5.t)*4)*330,1290+Math.cos(t*3.1)*130,0,1.9*pop(t,at('g5','search')),lens)},
t=>{const w=Math.sin(t*9);let g=BG('url(#chk)')+ground('#23a094',1640);
 g+=S(540,720,-1.5,pop(t,cGo+.12),tag(520,120,tx(0,23,64,'a good search'))) ;
 g+=S(690,970,2,1.05*pop(t,tCl),tag(640,150,tx(-54,24,66,'close meaning',{c:'#fff'})+`<g transform="translate(252 0)">${OK(.6).replace('#16776d','#fff')}</g>`,'#16776d'))+zap(t,tCl,660,970,'#e4412b',360);
 g+=S(715,1200,-2,pop(t,tSa),tag(590,130,tx(0,19,52,'not only same words')));
 return g+GG(200,1440,.68,t,{arm:-16+w*4})+M(760,1770,1.1,t,{ra:-40+w*7,la:20,lx:-4,ly:-14})},
t=>{const w=Math.sin(t*9),m=t>=tMa;let g=BG('url(#strt)')+(m?burst(t,540,1090,560,'#fff3c4'):'')+ground('#c9954f',1640);
 g+=S(280,1010,-4,2*pop(t,L.g6.t+.12),bowlNote)+S(280,1290,-3,pop(t,tTu),tag(470,110,tx(0,19,54,'turquoise bowl',{c:'#fff'}),'#1b847a'));
 g+=S(800,1010,4,1.75*pop(t,L.g6.t+.3),potS())+S(800,1290,3,pop(t,tBl-.1),tag(420,110,tx(0,20,56,'blue pottery',{c:'#fff'}),'#1f5fa6'));
 g+=M(540,1790,1.1,t,{ra:m?-55+w*8:-10,la:m?-15-w*8:34,lx:Math.round(w)*10,ly:-14});
 return g+S(540,740,-2,1.1*pop(t,tMa),tag(420,130,tx(0,25,74,'a match!',{c:'#fff'}),'#e4412b'))+zap(t,tMa,540,740,'#14213d',270)},
t=>{const w=Math.sin(t*9);let g=BG('url(#chkb)')+ground('#ffc21a',1660)+badge(2,'give the best three',t,b2,'#2f7fd1');
 g+=S(250,1000,w,1.0*pop(t,b2+.15),find());
 g+=pile(215,1700,3,6,.75,112,84)+M(770,1470,1.1,t,{lx:-10,ly:t>tBe[2]?12:-8,ra:-20+w*5,la:20})+deskT(770,1500,560,1,220);
 [0,1,2].forEach(i=>{const q=out((t-tBe[i]+.05)/.5);if(q>0)g+=S(270+q*(330+i*170),1060+q*330-Math.sin(q*3.14)*190,-20+q*(20+(i-1)*6),.7+q*.2,three[i])});
 return g},
t=>{const w=Math.sin(t*9),a=t>=tAn;let g=BG('url(#chk)')+burst(t,540,1160,540,'#fff3c4')+ground('#23a094',1660)+badge(3,'the model answers',t,b3,'#16776d');
 g+=M(540,1460,1.45,t,{lx:Math.round(Math.sin(t*5))*12,ly:14,ra:-20+w*5,la:16})+deskT(540,1500,860,1,220);
 [0,1,2].forEach(i=>g+=S(330+i*210,1385,(i-1)*5,.95,three[i]));
 return g+(a?S(860,960,5,pop(t,tAn),`<circle r="105" fill="#e4412b"/>`+tx(0,46,140,'!',{c:'#fff'})):'')},
t=>{const w=Math.sin(t*9);let g=BG('url(#str)')+ground('#c9954f',1500);
 g+=S(660,1330,0,1,`<path d="M-330 40H330V210H-330Z" fill="#8d5a35"/><path d="M-250 60H250V190H-250Z" fill="#6b4226"/>`+[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${70+c*86+(r%2)*20}" y="${-34-r*62}" width="80" height="56" rx="10" fill="${(r+c)%2?'#b8b2a6':'#a39c8e'}"/>`).join('')).join(''));
 g+=S(530,1420,-6+w*2,1.1*pop(t,tTr),bowl);
 g+=M(200,1760,1.15,t,{ra:-58+w*8,la:-16,lx:14,ly:-8})+arch(880,1610,.001,{});
 return g+S(330,850,-3,1.05*pop(t,tTr),bub(420,170,tx(0,27,78,'trench 4')))+S(810,980,3,pop(t,at('m2','old')),tag(380,120,tx(0,22,62,'the old wall',{c:'#fff'}),'#16776d'))},
t=>{const w=Math.sin(t*9);let g=BG('url(#chkb)')+burst(t,600,1100,580,'#fff3c4')+ground('#2f7fd1',1640);
 g+=S(640,780,-3,1.1*pop(t,tRa),tag(520,240,tx(0,66,190,'RAG',{c:'#fff',l:8}),'#14213d'))+zap(t,tRa,640,780,'#e4412b',330);
 ['Retrieval','Augmented','Generation'].forEach((l,i)=>g+=S(680,1030+i*165,i%2?1.5:-1.5,pop(t,tR3[i]),tag(620,130,`<rect x="-310" y="-65" width="130" height="130" rx="26" fill="${['#e4412b','#ffc21a','#23a094'][i]}"/>`+tx(-245,34,96,l[0],{c:i==1?'#14213d':'#fff'})+tx(65,22,66,l))));
 return g+GG(180,1500,.64,t,{arm:-16+w*3})},
t=>{const w=Math.sin(t*9);let g=BG('url(#strt)')+ground('#c9954f',1640)+pile(700,1740,5,6,.9,116,92);
 g+=GG(240,1270,.84,t,{arm:-14+w*4,m:t>D('g9')-.25?'happy':undefined});
 g+=S(720,1010,w*2,1.75*pop(t,cRe+.15),lens+`<g transform="scale(${.72*pop(t,tRi)||.001})">${bowlNote}</g>`)+zap(t,tRi,720,1010,'#e4412b',260);
 return g+S(700,1370,-2,pop(t,at('g9','finding')),tag(600,120,tx(0,22,60,'find the right text',{c:'#fff'}),'#16776d'))},
t=>{const w=Math.sin(t*9);let g=BG('url(#strr)')+burst(t,540,1120,540,'#fff3c4')+ground('#ffc21a',1640);
 return g+GG(330,1220,.95,t,{brow:16,arm:-22+w*4})+S(800,1130,w*2,1.5*pop(t,tCa-.15),`<path d="M0-150L160 120H-160Z" fill="#ffc21a" stroke="#14213d" stroke-width="22" stroke-linejoin="round"/>`+tx(0,88,170,'!'))},
t=>{const w=Math.sin(t*9),a=t>=tW1,b=t>=tW2;let g=BG('url(#strr)')+ground('#e4412b',1640);
 g+=S(300,810,w,1.0*pop(t,cIf+.12),find())+u('arr',T(560,810,0,pop(t,tW1-.1)));
 [0,1,2].forEach(i=>g+=S(690+i*130,810,(i-1)*7,.95*pop(t,tW1-.1+i*.09),bone));
 g+=S(780,985,-2,pop(t,tW1+.15),tag(440,110,tx(0,20,58,'wrong notes',{c:'#fff'}),'#e4412b'));
 g+=M(330,1730,1.35,t,{lx:12,ly:-6,ra:-45+w*7,la:b?-14:20});
 g+=S(745,1240,3,1.05*pop(t,at('g10','answer')),bub(480,180,tx(0,24,66,b?'a dog bone!':'. . .')));
 return g+(b?S(780,1475,-3,1.05*pop(t,tW2),tag(480,120,tx(0,22,60,'wrong answer',{c:'#fff'}),'#14213d')):'')},
t=>{const w=Math.sin(t*9);let g=BG('url(#str)')+ground('#2f7fd1',1640);
 g+=GG(270,1270,.88,t,{arm:t>tS2?-20+w*4:8,m:t>D('g11')-.2?'happy':undefined});
 const c=(ic,l,n,k)=>tag(480,340,`<g transform="translate(20 -46)">${ic}</g>`+tx(0,138,58,l)+`<circle cx="-226" cy="-150" r="48" fill="${k}"/>`+tx(-226,-130,58,n,{c:'#fff'}));
 g+=S(785,880,2,pop(t,tS1),c(`<g transform="translate(-16 -20) scale(.72)">${lens}</g>`,'search first',1,'#e4412b'));
 return g+S(785,1300,-2,pop(t,tS2),c(`<g transform="translate(-20 -4) scale(.9)">${bub(300,150,OK(.7),'#d9f0e6')}</g>`,'then answer',2,'#16776d'))+zap(t,tS2,785,1300,'#e4412b',290)},
t=>{const w=Math.sin(t*9);let g=BG('url(#strt)')+ground('#4fae62',1560)+burst(t,540,1120,540,'#fff3c4')+GG(540,1160,.98,t,{arm:-16+w*4,m:t>tFl+.3?'happy':undefined});return g+handle(t)},
t=>{const w=Math.sin(t*9),h=t>=tHi;let g=BG(h?'url(#strr)':'url(#chkb)')+ground('#2f7fd1',1420);
 g+=M(240,1430,1.1,t,{lx:14,ly:-8,ra:-40+w*7,la:h?-14:24});
 g+=S(700,960,3,1.15*pop(t,tEm-.1),mail+(h?`<g transform="translate(0 76) scale(${pop(t,tHi)})"><rect x="-200" y="-52" width="400" height="104" rx="16" fill="#e4412b"/>${tx(0,19,54,'hidden order',{c:'#fff'})}</g>`:''))+zap(t,tHi,700,1040,'#14213d',330);
 return g+S(690,1290,-2,pop(t,at('g12','agent')),tag(480,110,tx(0,20,56,'one new email')))+handle(t)}];
const KEY={g1:['twenty','thousand','three'],g2:['one','question','blue','pottery'],m1:['never','egypt'],g3:['mistake','directly','guess'],g4:['fix','search'],g5:['all','close','meaning'],g6:['turquoise','match','blue'],g7:['best','three'],g8:['answers'],m2:['four','wall'],g9:['rag','right'],g10:['careful','wrong'],g11:['search','answer'],g12:['next','email','hidden']};
const PH={g1:[3,3,5],g2:[3,2,3,5,2],m1:[4,2,3],g3:[5,5,5],g4:[6,3,3,3],g5:[2,4,3,4,4,2],g6:[4,3,3,2],g7:[2,5,4],g8:[2,3,3],m2:[3,5],g9:[4,4,2,5],g10:[3,4,3,4,2],g11:[1,2,3],g12:[5,3,3,4]};
play(SC,cut,captions(PH,KEY));
