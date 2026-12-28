// M3·E1: context window limits. 20,000 notes x 150 words = 3 million words, about 4 million tokens (made-up dig, real rule of thumb).
const D=id=>L[id].t+L[id].d;
const tFall=.1,tMiss=ev('buzz',at('g1','miss'));
const tLay=[0,1,2,3].map(i=>ev('pop',at('g2','every')+.1+i*.22)),tRec=[0,1,2,3].map(i=>ev('tick',at('g2','own')+i*.2)),cEx=at('g2','In')-.09,tArc=ev('pop',at('g2','archaeologist')),tTw=ev('ding',at('g2','twenty'));
const tAsk=ev('pop',at('g3','asks')),tPot=ev('ding',at('g3','blue'));
const tEz=ev('pop',L.m1.t);
const tCw=ev('ding',at('g4','context')),tAll=ev('pop',at('g4','text')),cDk=at('g4','Think')-.09,tDk=ev('pop',at('g4','desk')-.15);
const tOne=ev('ding',at('g5','one')),tTok=ev('pop',at('g5','tokens')),tNeed=ev('pop',at('g5','notes')),tFour=[0,1,2,3].map(i=>ev('tick',at('g5','four')+i*.14));
const tNf=ev('buzz',at('g6','not')),cMi=at('g6','Here')-.09,tMi=ev('pop',at('g6','mistake')),tBg=ev('whoosh',at('g6','bigger'));
const tHold=ev('pop',at('g7','more')),tHard=ev('buzz',at('g7','harder'));
const cCh=at('g8','Choose')-.09,tCh=ev('ding',at('g8','Choose')),tFew=[0,1,2].map(i=>ev('whoosh',at('g8','few')+i*.2)),tAs=ev('pop',at('g8','ask'));
const tFo=ev('ding',at('m3','found'));
const tNo=ev('buzz',at('g9','everything')),tRi=ev('ding',at('g9','right'));
const tFl=ev('pop',at('g10','Follow')+.2),cPu=at('g10','where')-.09,tP1=ev('tick',at('g10','switches')),tP2=ev('buzz',at('g10','twice'));
const cut=[L.g2.t-.09,cEx,L.g3.t-.09,L.m1.t-.09,L.g4.t-.09,cDk,L.g5.t-.09,L.g6.t-.09,cMi,L.g7.t-.09,L.g8.t-.09,cCh,L.m3.t-.09,L.g9.t-.09,L.g10.t-.09,cPu].map(t=>ev('whoosh',t));

// the archaeologist: sun hat, grey hair, khaki vest, no earrings
const arch=(x,y,s,o={})=>S(x,y,0,s,`<path d="M-84 250L-92 560H-10L0 330L10 560H92L84 250Z" fill="#7a5a3a"/><path d="M-100 552h90v34h-104q-6-22 14-34zM10 552h90q20 12 14 34H10z" fill="#4a2f20"/><path d="M-34-20h68v50h-68z" fill="#c98f66"/><path d="M-104 36Q-60 6-36 4Q0 44 36 4Q60 6 104 36L94 290H-94Z" fill="#fffdf6"/><path d="M-104 36Q-66 8-40 4L-30 120L-36 292H-96ZM104 36Q66 8 40 4L30 120L36 292H96Z" fill="#b8a066"/><path d="M104 36Q66 8 40 4L30 120L36 292H96Z" fill="url(#ht)"/><rect x="-86" y="170" width="42" height="50" rx="6" fill="#978150"/><rect x="44" y="170" width="42" height="50" rx="6" fill="#978150"/><path d="M-100 42Q-140 100-126 214L-92 220L-78 92Z" fill="#a38c55"/><circle cx="-110" cy="236" r="22" fill="#c98f66"/><g transform="translate(88 62) rotate(${o.arm||0})"><path d="M-22-14Q30-20 118-92L142-62Q70 22-8 40Z" fill="#a38c55"/><circle cx="146" cy="-92" r="26" fill="#c98f66"/></g>`)
 +S(x,y,o.tilt||0,s,`<path d="M-158-250Q-186-120-128-60H128Q186-120 158-250Z" fill="#a9a6a8"/><path d="M-146-230C-150-330 150-330 146-230C148-110 106-34 50-6Q0 16-50-6C-106-34-148-110-146-230Z" fill="#dba67c"/><path d="M60-300C130-290 146-260 146-230C148-110 106-34 50-6Q30 6 0 8C90-60 110-200 60-300Z" fill="url(#ht)"/><path d="M-4-168Q-16-128-14-116Q0-104 16-114" fill="none" stroke="#a86f49" stroke-width="7" stroke-linecap="round"/>`+eyes(o.m)+`<path d="M-104-238Q-70-258-36-240M36-240Q70-258 104-238" fill="none" stroke="#7d797c" stroke-width="13" stroke-linecap="round"/>`+mouth(0,o.m)+`<path d="M-120-290Q-116-440 0-440Q116-440 120-290Z" fill="#e6cf94"/><path d="M-122-318H122V-286H-122Z" fill="#e4412b"/><path d="M-236-268Q0-352 236-268Q240-246 200-250Q0-296-200-250Q-240-246-236-268Z" fill="#d9bd78"/>`);
const page=(c='#c9b98f',bg='#fffdf6')=>`<rect x="-85" y="-105" width="170" height="210" rx="8" fill="${bg}"/>`+[-62,-30,2,34,66].map((y,i)=>`<rect x="-60" y="${y}" width="${i%2?86:120}" height="11" rx="5" fill="${c}"/>`).join('');
const potS=(c='#2f7fd1')=>`<path d="M-44-104H44V-84Q100-50 92 14Q82 82 34 96H-34Q-82 82-92 14Q-100-50-44-84Z" fill="${c}"/><path d="M20-104H44V-84Q100-50 92 14Q82 82 34 96H6Q60 0 20-104Z" fill="url(#ht)"/><path d="M-90-8L-60-30L-30-8L0-30L30-8L60-30L90-8" fill="none" stroke="#fffdf6" stroke-width="11"/>`;
const potNote=`<rect x="-85" y="-105" width="170" height="210" rx="8" fill="#fffdf6"/><g transform="translate(0 -28) scale(.55)">${potS()}</g><rect x="-60" y="46" width="120" height="11" rx="5" fill="#c9b98f"/><rect x="-60" y="72" width="86" height="11" rx="5" fill="#c9b98f"/>`;
// one sheet cutout per row keeps big piles cheap to draw
const pile=(x,y,cols,rows,s=1,dx=118,dy=78)=>{let g='';for(let r=0;r<rows;r++){let q='';for(let c=0;c<cols;c++)q+=`<g transform="translate(${(c-(cols-1)/2)*dx+(r%2)*22-11} 0) rotate(${((r*5+c)*37%15)-7})">${page()}</g>`;g+=S(x,y-105*s-r*dy*s,0,s,q)}return g};
const deskT=(x,y,w,s=1,h=250)=>S(x,y,0,s,`<rect x="${-w/2+30}" y="20" width="44" height="${h}" fill="#7d4a2b"/><rect x="${w/2-74}" y="20" width="44" height="${h}" fill="#7d4a2b"/><rect x="${-w/2}" y="-24" width="${w}" height="58" rx="12" fill="#b9754a"/><path d="M0-24H${w/2-12}q12 0 12 12V22q0 12-12 12H60Z" fill="url(#ht)"/>`);
const X=(s=1)=>`<path d="M${-60*s}-${60*s}L${60*s} ${60*s}M${60*s}-${60*s}L${-60*s} ${60*s}" stroke="#e4412b" stroke-width="${28*s}" stroke-linecap="round"/>`;
const OK=(s=1)=>`<path d="M${-62*s} ${4*s}L${-16*s} ${50*s}L${66*s}-${52*s}" fill="none" stroke="#16776d" stroke-width="${28*s}" stroke-linecap="round" stroke-linejoin="round"/>`;
const pump=(on,t)=>`<rect x="-120" y="-150" width="240" height="150" rx="22" fill="#e4412b"/><path d="M20-150H98q22 0 22 22V-22q0 22-22 22H-20Z" fill="url(#ht)"/><rect x="-140" y="-16" width="280" height="34" rx="10" fill="#14213d"/><path d="M-70-150V-215H-176V-150" fill="none" stroke="#5b6478" stroke-width="46" stroke-linejoin="round"/><circle cx="20" cy="-80" r="46" fill="#fffdf6"/><g transform="translate(20 -80) rotate(${on?t*400:0})"><path d="M-32 0H32M0-32V32" stroke="#14213d" stroke-width="13" stroke-linecap="round"/></g>`;

const SC=[
t=>{const w=Math.sin(t*9),x=t>=tMiss,n=Math.min(7,Math.floor(1+t*2.4));let g=BG('url(#str)')+burst(t,540,1180,570,'#fff3c4')+ground('#c9954f',1640);
 g+=M(540,1690,1.75,t,{lx:x?16:Math.round(w)*14,ly:x?-12:-4,ra:-50+w*12,la:-14-w*10});
 for(let i=0;i<9;i++){const p=(i*.37+t*1.15)%1;g+=S(90+(i*211)%920,640+p*900,-30+i*17+w*6,.72,page())}
 g+=pile(540,1950,9,Math.min(4,n),1,128,92);
 return g+(x?S(800,820,8,1.25*pop(t,tMiss),potNote)+zap(t,tMiss,800,820,'#e4412b',190)+S(400,800,-3,pop(t,tMiss+.08),tag(380,120,tx(0,22,60,'missed it!',{c:'#fff'}),'#e4412b')):'')},
t=>{const w=Math.sin(t*9);let g=BG('url(#chkb)');
 g+=`<g filter="url(#st)">`+['#c9954f','#8d5a35','#b9754a','#6b4226'].map((c,i)=>{const y=930+i*180,p=pop(t,tLay[i]);return p?`<path d="M${420+(1-p)*700} ${y}Q700 ${y+(i%2?26:-26)} 1120 ${y}V${i==3?1980:y+200}H${420+(1-p)*700}Z" fill="${c}"/><circle cx="${520+i*60}" cy="${y+90}" r="14" fill="#fff3c4" opacity=".5"/><circle cx="${650+i*25}" cy="${y+130}" r="10" fill="#14213d" opacity=".25"/>`:''}).join('')+'</g>';
 g+=ground('#4fae62',1720).replace('H-40Z','H-40Z');
 [0,1,2,3].forEach(i=>g+=S(870+(i%2)*70,1022+i*180,(i%2?4:-4),.72*pop(t,tRec[i]),page()+`<circle cx="-70" cy="-90" r="38" fill="#e4412b"/>`+tx(-70,-72,50,i+1,{c:'#fff'})));
 return g+arch(235,1210,.86,{m:t%2.9<.1?'blink':'side',tilt:w*2,arm:-10+w*5})},
t=>{const w=Math.sin(t*9);let g=BG('url(#strt)')+ground('#c9954f',1600);
 const r=Math.min(7,Math.floor((t-cEx)*3.2)+1);
 g+=pile(765,1700,5,r,.92,112,92)+arch(250,1230,.92*pop(t,tArc-.3)||.001,{m:'open',tilt:w*2.5,arm:-6+w*4});
 return g+S(765,885,3,1.05*pop(t,tTw),tag(550,150,tx(0,26,72,'20,000 notes',{c:'#fff'}),'#e4412b'))+zap(t,tTw,765,885,'#14213d',300)+S(540,700,-2,pop(t,at('g2','example')),tag(500,96,tx(0,17,50,'made-up example')))},
t=>{const w=Math.sin(t*9);let g=BG('url(#chk)')+burst(t,540,1160,560,'#fff3c4')+ground('#c9954f',1620);
 g+=arch(270,1240,.95,{m:t%2.7<.1?'blink':'open',tilt:w*3,arm:-14+w*4});
 return g+S(745,870,2,pop(t,tAsk),bub(580,260,tx(0,-26,54,'Where did we')+tx(0,50,54,'find the blue pot?',{c:'#1f5fa6'})))+S(790,1400,w*4,2.0*pop(t,tPot),potS())+zap(t,tPot,790,1400,'#e4412b',250)},
t=>{const w=Math.sin(t*9);let g=BG('url(#str)')+ground('#23a094',1640)+pile(800,1700,4,8,.9,112,92);
 g+=M(350,1740,1.5,t,{ra:-55+w*12,la:-20-w*8,lx:14,ly:-6});
 return g+S(410,880,-3,1.1*pop(t,tEz),bub(560,180,tx(0,24,72,'Easy! All of it!')))},
t=>{const w=Math.sin(t*9);let g=BG('url(#strt)')+ground('#23a094',1620);
 g+=GG(290,1260,.92,t,{arm:-14+w*3})+M(810,1700,1.1,t,{lx:-4,ly:-14,ra:-25,la:20});
 g+=S(540,730,-1.5,pop(t,tCw),tag(720,140,tx(0,26,76,'context window',{c:'#fff'}),'#14213d'));
 return g+S(790,1080,2,pop(t,tAll),`<rect x="-235" y="-170" width="470" height="340" rx="22" fill="#2f7fd1"/><rect x="-205" y="-140" width="410" height="280" rx="10" fill="#fffdf6"/>`+tx(0,-22,54,'all the text')+tx(0,50,54,'it can see'))},
t=>{const w=Math.sin(t*9);let g=BG('url(#chk)')+burst(t,540,1120,540,'#fff3c4')+ground('#2f7fd1',1640);
 g+=M(540,1490,1.4,t,{lx:0,ly:14,ra:-20+w*4,la:14});
 g+=[-1,0,1].map(i=>S(540+i*230,1392,i*4,.8*pop(t,cDk+.25+i*.12),page())).join('')+deskT(540,1500,900,1);
 return g+S(540,730,-2,pop(t,tDk),tag(620,120,tx(0,22,60,"the model's desk",{c:'#fff'}),'#16776d'))},
t=>{const w=Math.sin(t*9);let g=BG('url(#str)')+ground('#ffc21a',1660);
 const blk=(x,y,c)=>`<g transform="translate(${x} ${y})"><rect x="-100" y="-72" width="200" height="144" rx="16" fill="${c}"/><rect x="0" y="-72" width="100" height="144" rx="16" fill="url(#ht)"/>${tx(0,12,56,'1M',{c:'#fff'})}</g>`;
 g+=S(320,730,-1.5,pop(t,L.g5.t+.15),tag(520,96,tx(0,18,52,'room on the desk')));
 g+=S(175,880,0,pop(t,tOne),blk(0,0,'#16776d'))+S(590,880,1.5,pop(t,tTok),tag(540,110,tx(0,19,54,'1 million tokens',{c:'#fff'}),'#16776d'));
 g+=S(270,1070,-1.5,pop(t,tNeed),tag(440,96,tx(0,18,52,'the dig notes')))+S(775,1070,1,pop(t,tNeed+.3),tag(500,96,tx(0,15,42,'20,000 × 150 words',{f:'B,DejaVu Sans'})));
 [0,1,2,3].forEach(i=>g+=S(175+i*243,1225,0,pop(t,tFour[i]),blk(0,0,'#e4412b')));
 g+=S(330,1400,-2,pop(t,tFour[3]+.1),tag(540,110,tx(0,19,54,'4 million tokens',{c:'#fff'}),'#e4412b'));
 return g+M(840,1790,.92,t,{lx:-12,ly:-14,ra:t>tFour[0]?14:-25,la:t>tFour[0]?44:20})},
t=>{const w=Math.sin(t*9),x=t>=tNf;let g=BG('url(#strr)')+ground('#e4412b',1640);
 g+=pile(560,1500,6,x?7:5,.9,112,84)+deskT(560,1500,700);
 if(x)for(let i=0;i<6;i++){const p=((t-tNf)*1.1+i/6)%1,s=i%2?1:-1;g+=S(560+s*(330+p*170),1100+p*p*520,s*p*90,.8,page())}
 g+=M(150,1780,.85,t,{lx:14,ly:-12,ra:-45+w*8,la:20});
 return g+S(540,740,-2,1.05*pop(t,tNf),tag(600,130,tx(0,24,72,'does not fit',{c:'#fff'}),'#e4412b'))+zap(t,tNf,540,740,'#14213d',330)},
t=>{const w=Math.sin(t*9),q=out((t-tBg)/.45);let g=BG('url(#strr)')+ground('#e4412b',1640);
 g+=deskT(620-q*20,1430,480+q*440,1,240);
 g+=S(610,1330,0,1,`<g transform="translate(-90 0) rotate(-4)">${page()}</g><g transform="translate(90 0) rotate(4)">${page()}</g>`);
 g+=GG(215,1540,.72,t,{brow:14,arm:-6})+M(820,1800,.95,t,{lx:-8,ly:-14,ra:-45+w*8});
 return g+S(540,740,-2,pop(t,tMi),tag(600,120,tx(0,22,62,'common mistake',{c:'#fff'}),'#e4412b'))+S(640,1010,2,pop(t,tBg),tag(500,120,tx(0,22,60,'a bigger desk?')))},
t=>{const w=Math.sin(t*9),h=t>=tHard,m=t>=L.m2.t-.08;let g=BG('url(#strr)')+ground('#e4412b',1660);
 const r=Math.min(5,1+Math.floor(Math.max(0,t-L.g7.t)*3.4));
 if(h)g+=M(540,m?1185:1375,1.15,t,{lx:Math.round(Math.sin(t*5))*14,ly:4,ra:-50+w*8,la:-20});
 g+=pile(540,1530,8,r,.92,122,78);
 if(r>3)g+=S(770,1292,-10,.95,potNote);if(h)g+=S(735,1310,6,1.05*pop(t,tHard),page())+S(835,1290,-8,1.05*pop(t,tHard+.12),page());
 g+=deskT(540,1530,1010,1,240);
 if(m)[0,1].forEach(i=>g+=S(165+i*750,850,-10+i*20+w*4,pop(t,L.m2.t+i*.12),tx(0,50,170,'?',{c:'#e4412b'})));
 else g+=S(540,740,-2,pop(t,tHard),tag(600,120,tx(0,22,62,'harder to find',{c:'#fff'}),'#e4412b'));
 return g},
t=>{const w=Math.sin(t*9);let g=BG('url(#chk)')+burst(t,540,1120,540,'#fff3c4')+ground('#23a094',1620);
 return g+GG(320,1190,.95,t,{arm:-14+w*3})+M(800,1700,1.1,t,{ra:14,la:42,lx:-10,ly:-6})+S(790,980,3,pop(t,L.g8.t+.5),tag(400,120,tx(0,22,58,'the fix',{c:'#fff'}),'#16776d'))},
t=>{const w=Math.sin(t*9);let g=BG('url(#chk)')+ground('#23a094',1660);
 g+=S(540,720,-1.5,pop(t,tCh),tag(560,130,tx(0,26,74,'choose first',{c:'#fff'}),'#16776d'));
 g+=pile(215,1640,3,8,.75,112,84)+deskT(740,1500,600);
 g+=M(930,1800,.0001,t);
 [0,1,2].forEach(i=>{const q=out((t-tFew[i]+.1)/.5);if(q>0)g+=S(215+q*(345+i*180),1030+q*350-Math.sin(q*3.14)*170,-20+q*(20+(i-1)*5),.75+q*.2,i==1?potNote:page())});
 return g+S(740,1000,2,pop(t,tAs-.1),bub(520,210,tx(0,-14,54,'Where is the')+tx(0,54,54,'blue pot?',{c:'#1f5fa6'})))},
t=>{const w=Math.sin(t*9);let g=BG('url(#strt)')+burst(t,540,1160,560,'#fff3c4')+ground('#4fae62',1620);
 g+=arch(850,1300,.72,{m:t>tFo?'happy':'open',tilt:w*3,arm:-20+w*6})+M(330,1710,1.3,t,{ra:-60+w*6,la:-15,lx:10,ly:-8});
 return g+S(590,1130,6+w*2,1.25*pop(t,tFo),potNote)+zap(t,tFo,590,1130,'#e4412b',200)+S(350,790,-2,pop(t,at('m3','old')-.1),bub(530,170,tx(0,24,68,'by the old wall')))},
t=>{const w=Math.sin(t*9),r=t>=tRi;let g=BG('url(#str)')+ground('#2f7fd1',1640);
 g+=GG(275,1270,.88,t,{arm:r?-20+w*4:8,m:r&&t>D('g9')-.25?'happy':undefined});
 const c=(ic,l)=>tag(470,340,`<g transform="translate(0 -44)">${ic}</g>`+tx(0,136,54,l));
 g+=S(785,900,2,pop(t,at('g9','give')),c([-2,-1,0,1,2].map(i=>`<g transform="translate(${i*62} 0) rotate(${i*6}) scale(.85)">${page('#c9b98f','#efe6cf')}</g>`).join('')+(t>=tNo?`<g transform="scale(${pop(t,tNo)})">${X(1.4)}</g>`:''),'everything'));
 return g+S(785,1300,-2,pop(t,at('g9','right')-.1),c(`<g transform="translate(-80 0) rotate(-5) scale(.85)">${page()}</g><g transform="translate(30 0) rotate(3) scale(.85)">${potNote}</g><g transform="translate(150 30)">${OK(.8)}</g>`,'the right few pages').replace('font-size="54"','font-size="46"'))+zap(t,tRi,785,1300,'#e4412b',290)},
t=>{const w=Math.sin(t*9);let g=BG('url(#strt)')+ground('#4fae62',1580)+burst(t,540,1120,540,'#fff3c4')+GG(540,1180,.98,t,{arm:-16+w*4,m:t>tFl+.3?'happy':undefined});
 return g+S(540,1610,-2,pop(t,tFl),tag(600,120,tx(0,24,66,'@agentic.bytes',{c:'#fff'}),'#14213d'))},
t=>{const w=Math.sin(t*9),a=t>=tP1,b=t>=tP2;let g=BG(b?'url(#strr)':'url(#chkb)')+ground('#4fae62',1500);
 if(a)for(let i=0;i<(b?16:6);i++){const p=(i*.37+t*1.5)%1;g+=u('drop',T(440-p*(b?330:200)+(i%3)*12,1215+p*p*330,20,b?1.9:1.3))}
 g+=S(620,1480,b?w*2.5:a?w:0,1.35,pump(a,t));
 g+=M(930,1500,.72,t,{lx:-14,ly:b?6:-4,ra:b?-55+w*10:-10,la:b?-20:34});
 g+=S(290,850,-3,pop(t,tP1),tag(330,140,tx(0,28,80,'ON',{c:'#fff'}),'#16776d'))+S(750,850,3,1.05*pop(t,tP2),tag(430,140,tx(0,28,80,'ON again',{c:'#fff'}),'#e4412b'))+zap(t,tP2,740,850,'#14213d',240);
 return g+S(540,1610,-2,1,tag(600,120,tx(0,24,66,'@agentic.bytes',{c:'#fff'}),'#14213d'))}];
const KEY={g1:['more','miss'],g2:['every','layer','record','archaeologist','twenty','thousand'],g3:['one','question','blue','pot'],m1:['easy','everything'],g4:['context','window','desk'],g5:['one','million','tokens','four'],g6:['not','fit','mistake','bigger'],g7:['more','harder'],m2:['somewhere'],g8:['fix','choose','few','ask'],m3:['found','wall'],g9:['everything','right','few'],g10:['next','pump','twice']};
const PH={g1:[5,2,5],g2:[3,4,3,2,3,2,4],g3:[4,4,3],m1:[1,4],g4:[4,3,5,6,3,3],g5:[3,4,3,6,3,3],g6:[3,3,5,3,4],g7:[3,3,4,4],m2:[3,2],g8:[4,2,2,5,2,3,3],m3:[3,3,3],g9:[1,3,3,3,3],g10:[5,3,2,5]};
play(SC,cut,captions(PH,KEY));
