const tQ=ev('pop',at('g1','should')),tB=[ev('pop',at('g2','rain')),ev('pop',at('g2','soil')),ev('pop',at('g2','market'))];
const tN=ev('whoosh',at('g3','never')),tLab=ev('pop',at('m1','labels'));
const tC=ev('pop',at('g4','tool')-.05),t1=ev('tick',at('g4','One')),t2=ev('tick',at('g4','Two')),t3=ev('tick',at('g4','Three',1)); 
const t3b=at('g4','Three',1);
const tG=ev('pop',at('g5','gets')),tW=ev('buzz',at('m2','paddy'));
const tCl=ev('pop',at('g6','clear')),tD1=ev('tick',at('g6',"Tomorrow's")),tD2=ev('tick',at('g6','Use')),tOK=ev('ding',at('m3','Got')),t85=ev('pop',at('m3','Eighty-five')),tNo=ev('pop',at('m3',"Don't"));
const tOnly=ev('pop',at('g7','Only')),tSo=ev('whoosh',at('g7','So')),tT=ev('pop',at('g8','our')+.1),tF=ev('pop',at('g8','Follow')+.15);
const cut=['g2','g3','g4','g5','g6','g7','g8'].map(k=>ev('whoosh',L[k].t-.09));
const SC=[
t=>{let g=BG('url(#str)')+S(890,760,Math.floor(t*6)*6,.95,u('sun'))+ground('#4fae62',1560);for(let i=0;i<8;i++)g+=u('tuft',T(70+i*140,1690+(i%2)*90,Math.sin(t*4+i)*5,1.15));
 const v=t>tQ?lv('g',t)*0:0,w=Math.sin(t*9);g+=farmer(330,1170,.98,{m:t%2.6<.1?'blink':'side',tilt:w*2,arm:-6+w*3,v});
 g+=S(812,1250,7+w,.98*pop(t,.5),u('phone'))+S(770,1235,-4-w,pop(t,tQ),bub(520,210,tx(0,-14,62,'Should I water')+tx(0,58,62,'tomorrow?')));return g},
t=>{let g=BG('url(#chk)')+burst(t,540,1040,520,'#fff3c4')+GG(540,1100,.88,t,{arm:t>tB[0]?-10:30,m:t%3<.1?'blink':'open'});
 g+=`<g filter="url(#st)"><path d="M-40 1520H1120V1980H-40Z" fill="#2f7fd1"/><path d="M-40 1520H1120V1552H-40Z" fill="#1f5fa6"/></g>`;
 ['R','S','P'].forEach((k,i)=>g+=S(196+i*344,1600,(i-1)*2,1.06*pop(t,tB[i]),box(k))+zap(t,tB[i]+.08,196+i*344,1440,'#14213d',210));return g},
t=>{let g=BG('url(#chkb)')+ground('#ffc21a');const q=cl((t-tN)/.45),w=Math.sin(t*9);
 g+=GG(225,1120,.74,t,{arm:-6,brow:12});
 const sheet=`<rect x="-120" y="-430" width="240" height="290" rx="10" fill="#14213d"/>`+[0,1,2,3,4].map(i=>`<rect x="${-94+(i%3)*18}" y="${-376+i*36}" width="${[150,110,130,90,120][i]}" height="13" rx="6" fill="${['#7be0c8','#ffd23f','#fff','#ff9d86','#7be0c8'][i]}"/>`).join('')+tx(0,-392,30,'{ code }',{c:'#fff'});
 const sy=q*128;
 g+=S(745,1640,0,1.55,`<g transform="translate(0 ${sy})">${sheet}</g>`)+S(745,1640,0,1.55,box('R'));
 if(q>=1)g+=S(745,1120,-6,pop(t,tN+.45),tag(400,96,tx(0,22,60,'code hidden',{c:'#fff'}),'#14213d'));
 g+=zap(t,tLab,745,1560,'#e4412b',300);
 g+=M(300,1735,.92,t,{lx:12,ly:-2,ra:-20});if(t>L.m1.t-.5)g+=u('glass',T(690+w*110,1572,0,1.45*pop(t,L.m1.t-.5)));return g},
t=>{let g=BG('url(#strt)')+ground('#23a094',1660);const p=pop(t,tC);
 let c=tag(900,760,`<path d="M-450-354q0-26 26-26H424q26 0 26 26V-268H-450Z" fill="#e4412b"/>`+tx(0,-302,64,'Tool schema',{c:'#fff'}));
 const row=(i,y,h,a,ls,tt)=>{const q=pop(t,tt);return q?`<g transform="translate(-370 ${y}) scale(${q})"><circle r="44" fill="${['#2f7fd1','#23a094','#ffc21a'][i]}"/>${tx(0,18,52,i+1,{c:i==2?'#14213d':'#fff'})}</g><g opacity="${cl((t-tt)*8)}">${tx(-296,y-14,38,a,{a:'start',c:'#5b6478'})}${ls.map((l,j)=>tx(-296,y+40+j*52,47,l,{a:'start'})).join('')}</g>`:''};
 c+=row(0,-190,0,'name',['get_mandi_price'],t1)+row(1,-20,0,'what it does, when to use it',["Today's crop price. Use only",'for selling or prices.'],t2)+row(2,230,0,'inputs',['crop: paddy or groundnut'],t3);
 g+=S(540,1030,-1,p,c);
 g+=GG(230,1800,.7,t,{tl:-3})+M(850,1830,.8,t,{ly:-10,lx:-8,ra:-30});return g},
t=>{let g=BG('url(#strr)')+ground('#e4412b',1640);const w=Math.sin(t*9);
 [0,1,2].forEach(i=>{const wrong=i==2&&t>=tW;g+=S(196+i*344,1190,(i-1)*2+(t>tG&&t<tG+.4?w*2:0),1.06*pop(t,L.g5.t+.15+i*.17),box('X',{noicon:1,t:t>tG?'get_data':'?',z:46})+(wrong?'':tx(0,-140,110,'?',{c:'#fff'})))});
 if(t>tG)g+=S(540,1290,-2,pop(t,tG+.3),tag(620,96,tx(0,20,54,'"Gets data."')));
 g+=GG(240,1720,.74,t,{brow:12,tl:-4,m:t>tW?'side':undefined});
 const h=t>at('g5','guess')-.1;
 g+=M(730,1790,.98,t,{lx:t<tW?Math.round(Math.sin(t*5))*12:8,ly:-10,ra:t>tW?-55:h?-30:-8,la:h?-10:34});
 if(h&&t<tW)g+=u('drop',T(910,1440+((t*2)%1)*60,0,.9));
 if(t>=tW)g+=S(884,1000,8+w*2,1.5*pop(t,tW),u('icP'))+S(884,1010,0,pop(t,tW+.5),`<path d="M-84-84L84 84M84-84L-84 84" stroke="#e4412b" stroke-width="34" stroke-linecap="round"/>`);
 return g},
t=>{let g=BG('url(#chk)')+ground('#23a094',1640);const w=Math.sin(t*9),ok=t>=tOK;
 const c=tag(920,330,`<path d="M-460-139q0-26 26-26H434q26 0 26 26V-66H-460Z" fill="#2f7fd1"/>`+tx(0,-96,56,'get_rain_forecast',{c:'#fff'})+(t>tD1?tx(0,-2,49,"Tomorrow's rain at the farm."):'')+(t>tD2?tx(0,68,49,'Use it for any question')+tx(0,126,49,'about watering or rain.'):''));
 if(!ok)g+=GG(300,1285,.56,t,{arm:-14});
 g+=S(540,810,-1,pop(t,tCl),c);
 g+=S(300,1700,0,1.3*(ok&&t<tOK+.2?1.06:1),box('R'))+zap(t,tOK,300,1480,'#e4412b',260);
 g+=M(790,1775,.95,t,{lx:-12,ly:ok?0:-14,ra:t>tNo?-50+w*8:-8,la:ok?-22:30});
 if(t>t85)g+=S(300,1165,-4+w,pop(t,t85),bub(420,200,tx(0,-8,76,'85% rain')+tx(0,60,50,'18 mm',{c:'#2f7fd1'})));
 if(t>tNo)g+=S(800,1220,w*3,1.25*pop(t,tNo),`<g transform="scale(3.1)">${u('drop')}</g><circle r="96" fill="none" stroke="#e4412b" stroke-width="24"/><path d="M-66-66L66 66" stroke="#e4412b" stroke-width="24"/>`);
 return g},
t=>{const w=Math.sin(t*9);if(t<tSo){let g=BG('url(#str)')+ground('#2f7fd1');
 g+=S(300,1610,0,1.3,box('X',{noicon:1,t:'get_data',z:46})+tx(0,-150,54,'{ code }',{c:'#fff'}));
 const p=pop(t,tOnly);g+=S(780,1610,0,1.3,box(t>=tOnly?'R':'X',{noicon:1,t:t>=tOnly?'rain forecast':'get_data',z:t>=tOnly?37:46})+tx(0,-150,54,'{ code }',{c:'#fff'}))+zap(t,tOnly,780,1560,'#e4412b',240);
 g+=S(540,1070,-3,pop(t,L.g7.t+.35),tag(560,120,tx(0,24,68,'same code',{c:'#fff'}),'#14213d'));
 if(p)g+=S(780,1690,-3,p,tag(400,96,tx(0,20,54,'new label')));
 g+=S(300,1690,3,p,tag(360,96,tx(0,20,54,'old label')));
 return g+GG(540,960,.0001,t)}
 let g=BG('url(#chkb)')+burst(t,540,1160,580,'#fff3c4')+ground('#e4412b');const e=t>at('g7','describe');
 return g+GG(320,1160,.98,t,{arm:-12,m:e&&t>L.g7.t+L.g7.d-.2?'happy':undefined})+M(790,1720,1.15,t,{lx:-6,ra:e?-45+w*10:-10,la:e?-15:34})},
t=>{const w=Math.sin(t*9);let g=BG('url(#str)')+rain(t)+ground('#4fae62',1560);for(let i=0;i<8;i++)g+=u('tuft',T(70+i*140,1690+(i%2)*90,Math.sin(t*5+i)*7,1.25));
 g+=farmer(275,1180,.92,{m:t>tT+1?'happy':'open',tilt:w*2.5,arm:-20+w*5,v:0})+M(880,1500,.62,t,{ra:-45+w*12,la:-10,lx:-10});
 g+=S(790,960,-3+w*.6,pop(t,tT),bub(470,340,tx(0,-74,54,'நாளைக்கு',{f:'Ta'})+tx(0,14,54,'தண்ணீர்',{f:'Ta'})+tx(0,102,54,'பாய்ச்சலாமா?',{f:'Ta'})));
 g+=S(600,1590,-2,pop(t,tF),tag(600,120,tx(0,24,66,'@agentic.bytes',{c:'#fff'}),'#14213d'));return g}];
const KEY={g1:['agent','tomorrow'],g2:['three','tools','forecast','sensor','price'],g3:['surprise','never','inside'],m1:['labels'],g4:['schema','three','name','does','use','inputs'],g5:['mistake','data','guess'],m2:['paddy','price'],g6:['clear','label','rain','watering'],m3:['rain','dont'],g7:['never','label','remember','describe'],g8:['three','tamil']};
const PH={g1:[3,3,3,3],g2:[3,2,3,3,3,2],g3:[5,4,3,2],m1:[4,2],g4:[4,3,3,4,3,3,4,5,3,2],g5:[5,3,4,2,3],m2:[3,3],g6:[5,2,3,3,3,3],m3:[2,2,3,3],g7:[3,2,4,2,4,3],g8:[2,2,3,3]};
play(SC,cut,captions(PH,KEY));
