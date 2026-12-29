// Escenas de las copias y los fotogramas. Todo dibujado aquí: ninguna imagen ajena.
const DIB=(()=>{
const sem=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return()=>(h=(h*1664525+1013904223)>>>0)/2**32};
const svg=(c,x='')=>`<svg viewBox="0 0 120 84" preserveAspectRatio="xMidYMid slice" aria-hidden="true"${x}>${c}</svg>`;
const R=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`,P=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`,O=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const L=(d,c,w=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const CIELOS=[['#8fd0e8','#f6e3b0','#ffd34d'],['#f4a35c','#f7d9a0','#fff0c0'],['#25406f','#6b6fa8','#f3f0d8'],['#6cb7d6','#d5ecd8','#fff6c9'],['#c96a7e','#f3b98a','#ffe08a']];
const cielo=(r,id)=>{const c=CIELOS[r()*5|0],k='c'+id+(r()*1e6|0);return[`<linearGradient id="${k}" x2="0" y2="1"><stop stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>`+R(0,0,120,84,`url(#${k})`)+O(18+r()*84,12+r()*16,7+r()*4,c[2]),c]};
const sierra=(r,y,f)=>{let d=`M0 84V${y}`;for(let x=0;x<130;x+=15+r()*12)d+=`L${x|0} ${(y-r()*20)|0}`;return P(d+'L130 84z',f)};
const pino=(x,y,s,f)=>P(`M${x} ${y-22*s}l${7*s} ${10*s}h${-3*s}l${6*s} ${11*s}h${-20*s}l${6*s} ${-11*s}h${-3*s}z`,f);
const S={
campamento(k){const r=sem(k);let[a]=cielo(r,'a'),s=a+sierra(r,48,'#5d7f86')+sierra(r,60,'#3f6654')+R(0,66,120,18,'#7d9a4a');for(let i=0,n=2+r()*4;i<n;i++)s+=pino(6+r()*108,70+r()*4,.7+r()*.6,'#234b3a');
 const c=['#e2603c','#e9b23a','#3f7fb0','#c9485b'][r()*4|0],x=36+r()*44;s+=P(`M${x-19} 78L${x} 50l19 28z`,c)+P(`M${x-6} 78L${x} 56l6 22z`,'#33261f')+L(`M${x} 50v-5M${x-19} 78l-6 2M${x+19} 78l6 2`,'#f2e6cf',1.2);return s+(r()>.5?P(`M${x+30} 78l4-10 4 10z`,'#ffb13d')+L(`M${x+28} 79l12-2M${x+28} 77l12 2`,'#4a3020',2):'')},
viaje(k){const r=sem(k),t=r()*3|0;let[a]=cielo(r,'v'),s=a;if(t==0){s+=R(0,46,120,18,'#2f8fa8')+P('M0 64q30-9 60-2t60-4v26H0z','#ecd29a')+P('M52 50h26l-5 7H57z','#fff')+P('M64 48V28l14 20z','#e2603c');return s+O(26,72,5,'#c9485b')+L('M26 72v-14','#fff',1)}
 if(t==1){for(let x=0;x<120;){const w=11+r()*13,h=22+r()*34;s+=R(x|0,84-h|0,w+1|0,h+1|0,['#5b5f86','#7a5f78','#465a78'][r()*3|0]);for(let y=84-h+5;y<78;y+=8)for(let q=x+3;q<x+w-3;q+=5)if(r()>.4)s+=R(q|0,y|0,2,3,'#ffe08a');x+=w}return s}
 s+=sierra(r,42,'#8a86a8')+sierra(r,56,'#5f7a86')+P('M0 84V68q40-14 120-2v18z','#6f9550')+P('M52 84q4-14 14-19 6 6-2 19z','#e9d7ad');return s+pino(20,76,1,'#234b3a')+pino(98,74,.8,'#234b3a')},
nube:()=>R(0,0,120,84,'#7fc4dc')+O(98,16,9,'#ffd34d')+P('M26 52a14 14 0 0 1 4-27 19 19 0 0 1 36-4 14 14 0 0 1 22 12 10 10 0 0 1 0 19z','#fff')+L('M57 40v26M46 57l11 11 11-11','#e2603c',5)+R(28,74,60,5,'#234b3a'),
comparar:()=>R(0,0,120,84,'#d9b88a')+`<g transform="rotate(-7 38 40)">${R(14,16,42,50,'#fff')+R(18,20,34,34,'#3f7fb0')+P('M18 54l12-18 9 11 6-7 7 14z','#234b3a')}</g><g transform="rotate(6 76 40)">${R(56,18,42,50,'#fff')+R(60,22,34,34,'#3f7fb0')+P('M60 56l12-18 9 11 6-7 7 14z','#234b3a')}</g>`+O(80,48,15,'#bfe6f2','opacity=".75"')+O(80,48,15,'none','stroke="#33261f" stroke-width="4"')+L('M91 60l14 15','#33261f',6),
disco:()=>R(0,0,120,84,'#e9b23a')+P('M0 60h120v24H0z','#a5562f')+P('M26 24h62l8 34H18z','#4a5560')+R(18,58,78,12,'#2f3840')+O(84,64,2.6,'#6fe08a')+L('M96 64c18 0 10-26 24-26','#2f3840',3)+O(57,41,11,'#8b98a3')+O(57,41,3,'#2f3840'),
rescate:()=>R(0,0,120,84,'#2f8fa8')+L('M0 66q10-7 20 0t20 0 20 0 20 0 20 0 20 0','#bfe6f2',3)+O(60,42,23,'none','stroke="#fff" stroke-width="12"')+O(60,42,23,'none','stroke="#e2603c" stroke-width="12" stroke-dasharray="18.1 18.1"')+R(50,33,20,18,'#fff')+R(52,35,16,11,'#e9b23a'),
ampliadora:()=>R(0,0,120,84,'#5b2a35')+P('M58 34L34 74h48z','#ffe9b8','opacity=".55"')+R(24,72,68,6,'#d8c9b0')+R(88,8,5,66,'#1f1a1c')+R(52,18,40,6,'#1f1a1c')+P('M46 10h24v14l-6 10h-12l-6-10z','#8b98a3')+R(44,67,28,5,'#fff'),
calendario:()=>R(0,0,120,84,'#6f9550')+R(30,14,60,58,'#fff')+R(30,14,60,14,'#c9485b')+L('M44 9v10M76 9v10','#33261f',4)+[0,1,2,3,4,5,6,7,8,9,10].map(i=>R(37+(i%4)*13,34+(i/4|0)*12,7,7,i==6?'#e2603c':'#cfc6b4')).join(''),
papelera:()=>R(0,0,120,84,'#e8d8bd')+P('M40 28h40l-5 46H45z','#5f7a86')+R(36,22,48,6,'#3d525c')+R(53,16,14,6,'#3d525c')+L('M52 36l2 30M60 36v30M68 36l-2 30','#cfe0e4',2)+`<g transform="rotate(18 92 24)">${R(82,12,20,24,'#fff')+R(84,14,16,15,'#e2603c')}</g>`,
albumes:()=>R(0,0,120,84,'#3f7fb0')+P('M14 22q24-8 46 2v50q-22-10-46-2z','#fff6e0')+P('M106 22q-24-8-46 2v50q22-10 46-2z','#f0e2c4')+R(22,30,26,18,'#e2603c')+R(24,54,20,10,'#e9b23a')+R(70,29,28,24,'#6f9550')+R(74,58,16,8,'#c9485b'),
elegir:()=>R(0,0,120,84,'#2f3840')+[0,1,2,3,4,5].map(i=>R(12+(i%3)*33,10+(i/3|0)*34,28,28,['#e9b23a','#3f7fb0','#e2603c','#6f9550','#c9485b','#2f8fa8'][i])).join('')+O(59,24,20,'none','stroke="#fff" stroke-width="4"')+L('M52 24l5 6 10-13','#fff',4)
};
return{claves:Object.keys(S),de:(d,k,x)=>svg((S[d]||S.viaje)(k||d),x)}})();
