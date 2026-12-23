// Copy this folder to episodes/<id>, edit lines.json, run "voice", then write one function per scene.
const tCard=ev('pop',at('g1','question'));                 // ev(sound, time): pop whoosh tick buzz ding
const cut=['m1'].map(k=>ev('whoosh',L[k].t-.09));          // line ids where the next scene starts
const SC=[
 t=>BG('url(#str)')+ground('#4fae62')+GG(330,1180,.95,t)+S(790,1050,3,pop(t,tCard),tag(420,140,tx(0,22,60,'a question'))),
 t=>BG('url(#chk)')+burst(t,540,1150,560,'#fff3c4')+ground('#23a094')+M(540,1650,1.3,t),
];
const KEY={g1:['new','question'],m1:['ready']};            // words shown in the script font
const PH={g1:[3,3],m1:[3]};                                // words per caption, must add up to each line's word count
play(SC,cut,captions(PH,KEY));
