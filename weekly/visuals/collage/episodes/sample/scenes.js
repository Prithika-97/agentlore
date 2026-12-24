const Z=hTip(0),D=hTip(1);
const tB=ev('pop',at('g1','button')),tP1=ev('tick',at('g1','gate')+.15);
const tF1=ev('whoosh',at('g2','leaves')),tDg=ev('pop',at('g2','diagonally')+.1),tHf=ev('pop',at('g2','halfway'));
const c0=ev('pop',at('g3','zero')),c1=ev('pop',at('g3','one')),tFf=ev('pop',at('g3','fiftyfifty')),tCo=ev('whoosh',at('g3','coin')-.35);
const tNo=ev('buzz',at('g4','look')),tP2=ev('tick',at('g4','button'));
const tZ=ev('ding',at('g5','zero')),tEv=at('g5','Every'),zs=[0,1,2,3,4,5,6].map(i=>ev('tick',tEv+i*.17));
const tTu=ev('buzz',at('g6','turn')+.1),tFl=ev('pop',at('g6','flip')),tMi=ev('pop',at('g6','mirror'));
const f1=ev('whoosh',at('g7','once')-.1),f2=ev('whoosh',at('g7','again')-.1),tBk=ev('ding',at('g7','back'));
const p1=ev('pop',at('g8','plus')),p2=ev('pop',at('g8','minus')),tNt=ev('whoosh',at('g8','Nothing')-.15),tCa=ev('pop',at('g8','cancelled'));
const q1=ev('pop',at('g9','plus')),q2=ev('pop',at('g9','plus',1)),tWh=ev('whoosh',at('g9','one')-.1),tHu=ev('ding',at('g9','hundred'));
const cut=['g2','g3','g4','g5','g6','g7','g8','g9'].map(k=>ev('whoosh',L[k].t-.09));
const wb=t=>Math.sin(t*9);
const bar=(w,h,c,s,up)=>`<rect x="${-w/2}" y="${up?-h:0}" width="${w}" height="${h}" rx="22" fill="${c}"/><path d="M${w*.1} ${up?-h:0}H${w/2-22}q22 0 22 22V${up?-22:h-22}q0 22-22 22H${-w*.05}Z" fill="url(#ht)"/>`+tx(0,up?-h/2+34:h/2+34,96,s,{c:'#fff'});
const line=(x,y,w)=>S(x,y,0,1,`<rect x="${-w/2}" y="-9" width="${w}" height="18" rx="9" fill="${NV}"/>`);
const SC=[
// 1. presenter on camera, drawing beside
t=>{const dn=t>=tP1&&t<tP1+.3;let g=BG('url(#str)')+ground('#23a094');
 g+=S(470,500,-1.5,1,`<rect x="-390" y="-400" width="780" height="800" rx="20" fill="#fffdf6"/><rect x="-355" y="-365" width="710" height="640" rx="8" fill="#cfe7df"/>`+tx(0,352,54,'you, on camera'))+`<clipPath id="cam"><rect x="118" y="130" width="704" height="650"/></clipPath><g clip-path="url(#cam)">${GG(470,650,1.02,t,{arm:26})}</g>`;
 g+=S(470,838,-1.5,1,`<path d="M-372-60H372V52H-372Z" fill="#fffdf6"/>`+tx(0,22,54,'you, on camera'));
 g+=dial(1320,500,270,Z);
 return g+(t>tB?hbtn(1040,900,.95*pop(t,tB),dn):'')+zap(t,tP1,1040,840)},
// 2. the flip, full screen
t=>{const k=flip(t,tF1),h=t>tHf;let g=BG('url(#chkb)')+ground('#2f7fd1')+dial(1090,560,340,hTip(k),{ghost:k>0?Z:0,legs:out((t-tHf)/.4)});
 g+=GG(330,600,.86,t,{arm:24,m:h?undefined:'side'});
 if(h)g+=lab(1640,290,480,'about 0.7 up',{s:pop(t,tHf+.25),c:Q1,r:2})+lab(1650,760,500,'about 0.7 across',{z:52,s:pop(t,tHf+.05),c:Q0,tc:'#fff',r:-2});
 return g+(t<tHf+.1&&t>tDg?zap(t,tDg,1090+D[0]*340,560-D[1]*340,'#e4412b',90):'')},
// 3. like the coin
t=>{const up=cl((t-tCo)/.9),y=690-Math.sin(up*3.14)*380;let g=BG('url(#strt)')+ground('#ffc21a');
 const c=(n,t0,x)=>S(x,400,n?2:-2,pop(t,t0),tag(400,430,`<g transform="translate(0 -90)">${chip(n,1.35)}</g>`+(t>tFf?tx(0,140,120*pop(t,tFf)+.1,'50%'):tx(0,140,100,'?',{c:'#8b93a7'}))));
 g+=c(0,c0,360)+c(1,c1,820);
 g+=M(1450,960,1.45,t,{ra:t>tCo?-60:-30,la:20,lx:t>tCo?8:-14,ly:t>tCo?-14:-6});
 return g+(t>tCo-.2?coin(1700,y,1.15*pop(t,tCo-.2),Math.cos((t-tCo)*(up<1?16:0))):'')},
// 4. no peeking, press again
t=>{const dn=t>=tP2&&t<tP2+.35;let g=BG('url(#str)')+ground('#e4412b');
 g+=S(640,520,0,1,`<circle r="352" fill="#14213d"/><circle r="318" fill="none" stroke="#5b6478" stroke-width="7" stroke-dasharray="4 22" stroke-linecap="round"/>`+tx(0,118,340,'?',{c:'#fffdf6'}));
 g+=lab(640,790,560,"don't look yet",{s:pop(t,tNo),c:Q1,r:-3,z:66,h:130});
 g+=hbtn(1190,880,1.35,dn)+zap(t,tP2,1190,790,NV,200);
 return g+M(1590,970,1.25,t,{la:t>tP2-.35?(dn?-4:14):50,lx:-14,ly:6})},
// 5. zero, every time
t=>{const k=flip(t,L.g5.t-.05,.45);let g=BG('url(#chk)')+burst(t,1290,470,560,'#fff3c4')+ground('#23a094');
 g+=dial(1290,470,290,hTip(1-k),{ghost:k<1?D:0});
 g+=GG(300,560,.82,t,{arm:-14,m:t>tEv?'happy':'wow'});
 return g+zs.map((z,i)=>S(640+i*175,945,(i%2?3:-3),.98*pop(t,z),chip(0,1.15))).join('')},
// 6. not a turn, a flip
t=>{let g=BG('url(#strr)')+ground('#2f7fd1');
 const x=t>tTu?`<path d="M-120-120L120 120M120-120L-120 120" stroke="${MN}" stroke-width="40" stroke-linecap="round" transform="translate(0 -60) scale(${pop(t,tTu)})"/>`:'';
 g+=S(500,470,-2,1,tag(700,640,`<path d="M-150 20A170 170 0 1 1 60 90" fill="none" stroke="#8b93a7" stroke-width="34" stroke-linecap="round" transform="translate(20 -70)"/><path d="M0-50L70 0L0 50Z" fill="#8b93a7" transform="translate(72 22) rotate(165) scale(1.3)"/>`+tx(0,262,92,'a turn')+x));
 const m=t>=tMi-.1;
 g+=S(1400,470,2,pop(t,tFl),tag(700,640,`<g transform="translate(-200 -60)">${arrow(0,0,190,[0,1],NV)}</g><g transform="translate(-105 40)"></g><path d="M0-250V130" stroke="#23a094" stroke-width="18" stroke-dasharray="34 22" stroke-linecap="round"/>`+tx(0,262,92,'a flip',{c:PL})).replace(/<g transform="translate\(-200 -60\)">.*?<\/g><\/g>/,`<path d="M-60-60L-150-160V-105H-250V-15H-150V40Z" fill="${NV}"/><path d="M60-60L150-160V-105H250V-15H150V40Z" fill="#2f7fd1" opacity="${m?1:.12}"/>`));
 return g+M(950,990,.8,t,{lx:m?12:-12,ra:m?-50:-8})},
// 7. flip once, flip again
t=>{const k=flip(t,f1)-flip(t,f2),a=t>f2,b=t>tBk;let g=BG(b?'url(#chk)':'url(#chkb)')+(b?burst(t,1130,540,620,'#fff3c4'):'')+ground('#23a094')+dial(1130,560,340,hTip(k),{mirror:1,ghost:k>.02&&k<.98?(a?D:Z):0});
 g+=lab(1690,350,300,'mirror',{c:'#23a094',tc:'#fff',r:-6,z:60});
 g+=GG(330,600,.86,t,{arm:-4+(b?-10:0),m:b?'happy':undefined});
 return g+lab(1680,800,400,t<f1?'ready':a?'flip 2':'flip 1',{z:72,h:140,r:3,s:t<f1?0:a?pop(t,f2):pop(t,f1)})},
// 8. for one: cancels
t=>{const j=out((t-tNt)/.4),gone=t>tNt+.4;let g=BG('url(#strr)')+ground('#14213d',985);
 g+=S(250,250,-4,1,tag(330,250,tx(-60,34,84,'for')+`<g transform="translate(85 5)">${chip(1,1.05)}</g>`));
 g+=line(960,560,900);
 const f=1-cl((t-tNt-.3)/.15);
 if(f>0){g+=S(760+j*200,548,0,pop(t,p1)*1,bar(250,300,PL,'+ ½',1).replace(/$/,''),1);g+=S(1160-j*200,572,0,pop(t,p2),bar(250,300,MN,'− ½',0))}
 if(gone)g+=zap(t,tNt+.4,960,560,MN,150)+S(960,430,0,pop(t,tNt+.45),tx(0,40,210,'0',{c:NV}));
 g+=lab(960,730,620,'cancelled out',{s:pop(t,tCa),c:MN,tc:'#fff',r:-2,z:76,h:150});
 return g+M(1690,975,.92,t,{lx:-14,ly:gone?6:-4,ra:gone?-60:-14,la:gone?-20:34})},
// 9. for zero: adds up
t=>{const j=out((t-tWh)/.35),h=t>tHu;let g=BG('url(#chk)')+(h?burst(t,1000,520,560,'#fff3c4'):'')+ground('#23a094',985);
 g+=S(250,250,-4,1,tag(330,250,tx(-60,34,84,'for')+`<g transform="translate(85 5)">${chip(0,1.05)}</g>`));
 g+=line(1000,860,800);
 g+=S(800+j*200,848,0,pop(t,q1),bar(250,300,PL,'+ ½',1))+S(1200-j*200,848-j*306,0,pop(t,q2),bar(250,300,PL,'+ ½',1));
 g+=lab(1420,420,420,'100%',{s:pop(t,tHu),c:Q0,tc:'#fff',r:4,z:130,h:220});
 return g+GG(400,760,.62,t,{arm:-10,m:h?'happy':undefined})+M(1680,970,1.0,t,{lx:-12,ra:h?-60+wb(t)*8:-14,la:h?-20:34})}
];
play(SC,cut,[]);
