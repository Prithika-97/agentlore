
// Qubit drawing kit. 0 is always blue and to the right, 1 is always yellow and up. Plus is teal, minus is red.
const Q0='#2f7fd1',Q1='#ffc21a',PL='#16776d',MN='#e4412b',NV='#14213d';
const chip=(n,s=1)=>`<circle r="${54*s}" fill="${n?Q1:Q0}"/>`+tx(0,25*s,74*s,n,{c:n?NV:'#fff'});
// tip of the arrow for the Hadamard gate. k=0 before the press, 1 after. It is a mirror flip about 22.5 degrees, never a turn.
const hTip=k=>{const m=Math.PI/8,a=Math.cos(m),b=-Math.sin(m)*Math.cos(Math.PI*k);return [a*Math.cos(m)-b*Math.sin(m),a*Math.sin(m)+b*Math.cos(m)]};
const flip=(t,t0,d=.5)=>{const x=cl((t-t0)/d);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
const arrow=(x,y,R,[a,b],c=NV,o=1)=>{const l=Math.hypot(a,b)*R,g=-Math.atan2(b,a)*57.296;return `<g opacity="${o}" transform="translate(${x} ${y}) rotate(${g})"><path d="M0-15H${l-62}V-46L${l} 0L${l-62} 46V15H0Z" fill="${c}"/></g>`};
function dial(x,y,R,tip,o={}){
 let g=S(x,y,0,1,`<circle r="${R+62}" fill="#fffdf6"/><circle r="${R}" fill="none" stroke="#c9d3df" stroke-width="7" stroke-dasharray="4 20" stroke-linecap="round"/><path d="M${-R} 0H${R}M0 ${R}V${-R}" stroke="#c9d3df" stroke-width="6" stroke-linecap="round"/>`);
 if(o.mirror)g+=`<g transform="translate(${x} ${y}) rotate(-22.5)"><path d="M${-R*.55*o.mirror} 0H${(R+120)*o.mirror}" stroke="#23a094" stroke-width="15" stroke-dasharray="34 20" stroke-linecap="round"/></g>`;
 if(o.legs)g+=`<path d="M${x+tip[0]*R} ${y}V${y-tip[1]*R*o.legs}" stroke="#b8860b" stroke-width="12" stroke-dasharray="6 20" stroke-linecap="round"/><path d="M${x} ${y-tip[1]*R}H${x+tip[0]*R*o.legs}" stroke="${Q0}" stroke-width="12" stroke-dasharray="6 20" stroke-linecap="round"/>`;
 if(o.ghost)g+=arrow(x,y,R,o.ghost,'#8b93a7',.4);
 g+=`<g filter="url(#st)">${arrow(x,y,R,tip)}<circle cx="${x}" cy="${y}" r="26" fill="${MN}"/></g>`;
 return g+S(x+R+62,y,0,1,chip(0))+S(x,y-R-62,0,1,chip(1))}
const hbtn=(x,y,s,down)=>S(x,y,0,s,`<rect x="-125" y="-20" width="250" height="100" rx="34" fill="${NV}"/><rect x="-105" y="${down?-66:-104}" width="210" height="${down?122:160}" rx="34" fill="${MN}"/><path d="M40 ${down?-66:-104}H71q34 0 34 34V22q0 34-34 34H0Z" fill="url(#ht)"/>`+tx(0,(down?28:-2),108,'H',{c:'#fff'}));
const coin=(x,y,s,sx=1)=>S(x,y,0,s,`<circle r="92" fill="#ffc21a"/><circle r="72" fill="none" stroke="#c98a00" stroke-width="8"/>`+tx(0,30,88,'₹',{c:'#8a5a00'}),Math.max(.12,Math.abs(sx)));
const lab=(x,y,w,s,o={})=>S(x,y,o.r||0,o.s??1,tag(w,o.h||112,tx(0,(o.z||58)*.35,o.z||58,s,{c:o.tc||NV}),o.c||'#fffdf6'));
