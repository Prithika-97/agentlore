// Shared characters, props, captions and timing. Episodes only write scenes.
const T=(x,y,r=0,s=1,sx)=>`translate(${x} ${y}) rotate(${r}) scale(${(sx??1)*s} ${s})`;
const u=(id,t='')=>`<use href="#${id}" transform="${t}"/>`;
const cl=x=>Math.max(0,Math.min(1,x));
const pop=(t,t0,d=.3)=>{const x=(t-t0)/d;if(x<=0)return 0;if(x>=1)return 1;return x<.6?1.12*Math.sin(x/.6*Math.PI/2):1.12-.12*(x-.6)/.4};
const out=x=>1-Math.pow(1-cl(x),3);
function eyes(m){ if(m=='happy')return `<path d="M-98-186Q-68-222-38-186M38-186Q68-222 98-186" fill="none" stroke="#2a1d24" stroke-width="13" stroke-linecap="round"/>`;
 const big=m=='wow'?1.2:1,lx=m=='side'?13:0;return [-68,68].map(x=>`<ellipse cx="${x}" cy="-190" rx="${35*big}" ry="${25*big*(m=='blink'?.12:1)}" fill="#fff"/>${m=='blink'?'':`<circle cx="${x+lx}" cy="-189" r="19" fill="#3a2119"/><circle cx="${x+lx+6}" cy="-196" r="6" fill="#fff"/>`}<path d="M${x-40}-${m=='blink'?188:196}Q${x}-${m=='blink'?184:190+34*big} ${x+40}-${m=='blink'?188:196}" fill="none" stroke="#2a1d24" stroke-width="10" stroke-linecap="round"/>`).join('')}
function mouth(v,m){ if(m=='wow')return `<ellipse cx="0" cy="-66" rx="23" ry="28" fill="#6b1a1a"/><path d="M-17-50Q0-62 17-50Q0-34-17-50" fill="#e4694f"/>`;
 if(m=='happy')return `<path d="M-58-84Q0-70 58-84Q46-26 0-26Q-46-26-58-84Z" fill="#6b1a1a"/><path d="M-52-80Q0-68 52-80L46-64Q0-54-46-64Z" fill="#fff"/>`;
 if(v<.16)return `<path d="M-36-70Q0-52 36-70" fill="none" stroke="#9c332b" stroke-width="12" stroke-linecap="round"/>`;
 const h=v<.45?15:28;return `<path d="M-40-76Q0-86 40-76Q34-${76-h*2} 0-${76-h*2}Q-34-${76-h*2}-40-76Z" fill="#6b1a1a"/><path d="M-30-77Q0-83 30-77L26-69Q0-73-26-69Z" fill="#fff"/>`}
function girl(x,y,s,o){const b=o.brow||0;return `<g filter="url(#st)" transform="${T(x,y,o.lean||0,s)}">${u('body')}<g transform="translate(84 62) rotate(${o.arm||0})">${u('arm')}</g></g><g filter="url(#st)" transform="${T(x,y+(o.dy||0),o.tilt||0,s)}">${u('headback')}${u('face')}${eyes(o.m)}<path d="M-104-${238+b}Q-70-${262+b}-36-${240+b}M36-${240+b}Q70-${262+b} 104-${238+b}" fill="none" stroke="#2a1d24" stroke-width="13" stroke-linecap="round"/>${mouth(o.v||0,o.m)}${u('hairfront')}</g>`}
function masc(x,y,s,o){const h=o.v>.45?46:o.v>.16?26:0;return `<g filter="url(#st)" transform="${T(x,y,o.r||0,s)}"><g transform="translate(-140 -170) scale(-1 1) rotate(${o.la||30})">${u('marm')}</g>${u('mbody')}<g transform="translate(140 -150) rotate(${o.ra||0})">${u('marm')}</g>
<circle cx="-60" cy="-226" r="31" fill="#fff"/><circle cx="32" cy="-226" r="31" fill="#fff"/><circle cx="${-60+(o.lx||0)}" cy="${-224+(o.ly||0)}" r="16" fill="#14213d"/><circle cx="${32+(o.lx||0)}" cy="${-224+(o.ly||0)}" r="16" fill="#14213d"/>
${h?`<path d="M-62-158Q-14-168 34-158Q26-${158-h*1.5}-14-${158-h*1.5}Q-54-${158-h*1.5}-62-158Z" fill="#14213d"/>`:`<path d="M-54-152Q-14-116 26-152" fill="none" stroke="#14213d" stroke-width="12" stroke-linecap="round"/>`}</g>`}
const L={};TL.lines.forEach(l=>L[l.id]=l);
const nz=s=>s.toLowerCase().replace(/[^a-z]/g,'');
const at=(id,w,n=0)=>{const h=L[id].w.filter(q=>nz(q[0])==nz(w));if(!h[n])throw id+w;return h[n][1]};
const lv=(who,t)=>{for(const l of TL.lines)if(l.who==who&&t>=l.t&&t<l.t+l.d)return ENVS[l.id][Math.floor((t-l.t)*30)]||0;return 0};
const S=(x,y,r,s,inner,sx)=>s?`<g filter="url(#st)" transform="${T(x,y,r,s,sx)}">${inner}</g>`:'';
const tx=(x,y,z,t,o={})=>`<text x="${x}" y="${y}" font-family="${o.f||'B'}" font-size="${z}" fill="${o.c||'#14213d'}" text-anchor="${o.a||'middle'}" ${o.l?`letter-spacing="${o.l}"`:''}>${t}</text>`;
const BG=f=>`<rect width="1080" height="1920" fill="${f}"/>`;
const ground=(c,y=1610)=>`<g filter="url(#st)"><path d="M-40 ${y}Q260 ${y+40} 560 ${y-4}T1120 ${y+30}V1980H-40Z" fill="${c}"/></g>`;
const burst=(t,x,y,R,c)=>{let p='';for(let i=0;i<32;i++){const a=i/32*6.283+Math.floor(t*4)*.05,r=i%2?R*.73:R;p+=`${x+Math.cos(a)*r},${y+Math.sin(a)*r} `}return `<g filter="url(#st)"><polygon points="${p}" fill="${c}"/></g>`};
const zap=(t,t0,x,y,c='#e4412b',r0=170)=>{if(t<t0||t>t0+.42)return'';let g='';for(let i=0;i<9;i++){const a=-2.9+i*.33,r=r0+(t-t0)*330;g+=`<g transform="translate(${x+Math.cos(a)*r} ${y+Math.sin(a)*r}) rotate(${a*57.3})"><rect x="-26" y="-7" width="52" height="14" rx="7" fill="${c}"/></g>`}return g};
const rain=(t,k=14)=>{let g='';for(let i=0;i<k;i++){const p=(i*.37+t*.75)%1;g+=u('drop',T(40+i*80,620+p*1100,8,1.2))}return g};
function farmer(x,y,s,o){const w=o.w||0;return S(x,y,0,s,u('fbody')+`<g transform="translate(88 62) rotate(${o.arm||0})">${u('farm')}</g>`)+S(x,y+(o.dy||0),o.tilt||0,s,u('fhead')+eyes(o.m).replaceAll('#2a1d24','#4b3a33')+`<path d="M-108-236Q-70-262-34-238M34-238Q70-262 108-236" fill="none" stroke="#8f8a86" stroke-width="17" stroke-linecap="round"/>`+mouth(o.v||0,o.m=='happy'?'happy':'')+u('stache'))}
const BC={M:'#e4412b',V:'#ffc21a',R:'#2f7fd1',S:'#23a094',P:'#e4412b',X:'#8b93a7'},IC={M:'icM',V:'icV',R:'icR',S:'icS',P:'icP'},NM={M:'Mic',V:'Speaker',R:'Rain forecast',S:'Soil sensor',P:'Market price'};
function box(k,o={}){const c=o.c||BC[k];return `<path d="M-150-300H150L162-262H-162Z" fill="#14213d"/><rect x="-150" y="-272" width="300" height="272" rx="16" fill="${c}"/><path d="M60-272H134Q150-272 150-256V-16Q150 0 134 0H20Z" fill="url(#ht)"/>`+(o.noicon?'':u(IC[k],T(0,-176,0,.92)))+`<rect x="-132" y="-84" width="264" height="66" rx="12" fill="#fffdf6"/>`+tx(0,-39,o.z||35,o.t||NM[k])}
function bub(w,h,inner,c='#fffdf6',tail=-1){return `<path d="M${-w/2+30} ${-h/2}H${w/2-30}q30 0 30 30V${h/2-30}q0 30-30 30H${tail<0?-w/2+110:w/2-50}L${tail<0?-w/2+40:w/2-40} ${h/2+52}L${tail<0?-w/2+56:w/2-110} ${h/2}H${-w/2+30}q-30 0-30-30V${-h/2+30}q0-30 30-30Z" fill="${c}"/>`+inner}
const tag=(w,h,inner,c='#fffdf6')=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="26" fill="${c}"/>`+inner;
const GG=(x,y,s,t,o={})=>{const v=lv('g',t),w=Math.sin(t*9);return girl(x,y,s,{m:o.m||(t%3.1<.1?'blink':'open'),v,tilt:(v>.2?w*3:w)+(o.tl||0),dy:v>.4?-7:0,arm:(o.arm??30)+(v>.2?w*3:0),brow:o.brow||0})};
const M=(x,y,s,t,o={})=>{const v=lv('m',t),w=Math.sin(t*9);return masc(x,y+(v>.4?-10:0),s,{v,r:w*2.2,ra:o.ra??-8,la:o.la??34,lx:o.lx||0,ly:o.ly??4})};

const wave=(t,x,y,n,c,on,h=70)=>{let g='';for(let i=0;i<n;i++){const q=on?14+Math.abs(Math.sin(t*11+i*1.7)*Math.cos(i*.9+t*4))*h:9;g+=`<rect x="${x+(i-n/2)*24}" y="${y-q}" width="13" height="${2*q}" rx="6" fill="${c}"/>`}return g};
const EV=window.EV=[];const ev=(k,t)=>{EV.push([k,t]);return t};window.TOTAL=TL.total;
const captions=(PH,KEY)=>{const CH=[];TL.lines.forEach(l=>{let i=0;const n=PH[l.id];if(!n||n.reduce((a,b)=>a+b)!=l.w.length)throw Error(`PH.${l.id} must add up to ${l.w.length} words`);n.forEach(k=>{const c=l.w.slice(i,i+k).map(q=>[q[0],q[1],(KEY[l.id]||[]).includes(nz(q[0]))]);CH.push({w:c,who:l.who,t:c[0][1]});i+=k})});
CH.forEach((c,i)=>{const n=CH[i+1];c.e=n?n.t:TL.total;
 // two-line split
 const tot=c.w.reduce((a,z)=>a+z[0].length+1,0);let a=0,b=-1;if(tot>13){let best=99;c.w.forEach((z,j)=>{a+=z[0].length+1;if(j<c.w.length-1&&Math.abs(a-tot/2)<best){best=Math.abs(a-tot/2);b=j}})}c.br=b});
return CH};
const S0=document.getElementById('G');
function play(SC,cut,CH){window.CH=CH;
window.seek=time=>{const t=Math.floor(time*12+1e-6)/12;let k=0;while(k<cut.length&&t>=cut[k]-.001)k++;
 S0.innerHTML=SC[k](t);let h='';const c=[...CH].reverse().find(c=>t>=c.t-.05);
 if(c&&t<c.e)c.w.forEach((z,j)=>{const p=pop(t,z[1]-.09,.2);h+=`<span class="${z[2]?'k':''}" style="transform:scale(${p||.001}) rotate(${z[2]?-4:0}deg);${{m:'color:#16776d',t:'color:#16776d',f:'color:#1f5fa6'}[c.who]||''}">${z[0].replace(/[.,:]$/,'')}</span>`+(j==c.br?'<br>':'')});
 cap.innerHTML=h};
}
