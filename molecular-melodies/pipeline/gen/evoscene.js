// ===== Evolution Song Part 1: Natural Selection =====
const HOOK=['EVOLUTION IS','NOT INDIVIDUALS','populations change over generations',TL];
const NEXT="Next up: Newton's Laws of Motion";
const SRC=['Sources: OpenStax Biology 2e, Ch. 18.1','Open University OpenLearn'];
const BG='#7A5A3A',BGN='#4ADE80',BRN='#B7814A',GLD='#F5C84B';
const STG=[['1','Variation',BL],['2','Selection',GD],['3','Change',GR]];
function stageNow(tv){const i=lineAt(tv);if(i>=2&&i<=5)return 0;if(i>=10&&i<=13)return 1;if(i>=22&&i<=25)return 2;return -1;}
function info(tv){const i=lineAt(tv);
 const T={0:['DARWIN + WALLACE',['Two minds, one big idea'],TL],1:['NATURAL SELECTION',['Here is how it works'],TL],
 2:['CONDITION 1',['Variation: no two the same'],BL],3:['VARIATION',['Different traits'],BL],4:['CONDITION 2',['Traits can be passed on'],PU],5:['HERITABLE',['In the genes, from parents'],PU],
 6:['THE 4 CONDITIONS',['Variation and inheritance'],TL],7:['SURVIVAL',['Helpful traits stay'],GR],8:['MORE OFFSPRING',['The trait spreads out'],GR],9:['POPULATION CHANGES',['That is evolution'],GR],
 10:['CONDITION 3',['More born than survive'],OR],11:['COMPETITION',['Food and space run short'],OR],12:['CONDITION 4',['Helpful traits win'],GD],13:['NEXT GENERATION',['Gets the helpful trait'],GD],
 14:['MUTATION',['A change in the DNA'],GLD],15:['NEW ALLELES',['Sex mixes them up'],GLD],16:['ADAPTATION',['A heritable trait'],GR],17:['ADAPTATION',['Helps in its environment'],GR],
 22:['POPULATIONS EVOLVE',['Individuals do not'],RD],23:['GENERATIONS',['The average shifts'],GR],24:['FITNESS',['Means offspring'],GD],25:['FITNESS',['More babies wins'],GD],
 26:['NOW YOU KNOW',['Natural selection'],TL],27:['NOW YOU KNOW',['The 4 conditions'],TL]};
 const map={18:6,19:7,20:8,21:9};const k=map[i]!==undefined?map[i]:Math.max(0,i);return T[k];}
// ---- drawing parts ----
function beetle(x,y,col,a=1,s=1,glow=0,rot=0){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
 ctx.strokeStyle='#1A1A1A';ctx.lineWidth=2.5;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(-10,i*8);ctx.lineTo(-19,i*8-4+i*3);ctx.moveTo(10,i*8);ctx.lineTo(19,i*8-4+i*3);ctx.stroke();}
 ctx.shadowColor=col;ctx.shadowBlur=4+18*glow;ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(0,3,12,16,0,0,7);ctx.fill();ctx.shadowBlur=0;
 ctx.fillStyle='#22201C';ctx.beginPath();ctx.arc(0,-15,7,0,7);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(0,19);ctx.stroke();ctx.restore();}
function trunk(a=1){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle='#3A2A1C';rr(-300,-200,600,380,26);ctx.fill();ctx.strokeStyle='#5C4430';ctx.lineWidth=3;
 for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(-280+i*68,-190);ctx.bezierCurveTo(-260+i*68,-80,-300+i*68,40,-270+i*68,170);ctx.stroke();}ctx.restore();}
function cross(x,y,r,a=1,col=RD){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=col;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-r,y-r);ctx.lineTo(x+r,y+r);ctx.moveTo(x+r,y-r);ctx.lineTo(x-r,y+r);ctx.stroke();ctx.restore();}
function tick(x,y,r,a=1,col=GR){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=col;ctx.lineWidth=7;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x-r,y);ctx.lineTo(x-r*0.3,y+r*0.7);ctx.lineTo(x+r,y-r*0.7);ctx.stroke();ctx.restore();}
function person(x,y,col,a=1){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y-60,40,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(x,y+40,70,52,0,Math.PI,0);ctx.fill();ctx.restore();}
function dna(x,y,a=1,s=1,t=0){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.scale(s,s);for(let i=0;i<9;i++){const yy=-48+i*12;const k=Math.sin(i*0.8+t*3);ctx.strokeStyle='rgba(239,255,250,.55)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-18*k,yy);ctx.lineTo(18*k,yy);ctx.stroke();ctx.fillStyle=BL;ctx.beginPath();ctx.arc(-18*k,yy,5,0,7);ctx.fill();ctx.fillStyle=PK;ctx.beginPath();ctx.arc(18*k,yy,5,0,7);ctx.fill();}ctx.restore();}
// population: 15 beetles; brown share depends on generation
const POS=[];for(let r=0;r<3;r++)for(let c=0;c<5;c++)POS.push([-220+c*110+(r%2)*22,-120+r*105]);
const ORDER=[3,11,7,0,14,5,9,1,12,6,2,10,4,13,8];
function popCols(nBrown){const cols=new Array(15).fill(BGN);for(let i=0;i<nBrown;i++)cols[ORDER[i]]=BRN;return cols;}
// ---- intro ----
function introView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 if(tv<2.6){const h=1-ph(tv,2.3,2.6);ctx.save();ctx.globalAlpha*=h;beetle(-170,-10,BGN,ph(tv,0.1,0.4),2.2);cross(-170,-10,55,ph(tv,0.7,1.0));const cols=popCols(6);for(let i=0;i<9;i++)beetle(70+(i%3)*70,-80+Math.floor(i/3)*70,cols[i],ph(tv,1.2+i*0.05,1.5+i*0.05),1.1);tick(240,-140,18,ph(tv,1.8,2.1));ctx.restore();ctx.restore();return;}
 icard(-150,-10,230,170,TL,ph(tv,2.6,3.0));ship(-150,-14,0.95,ph(tv,2.6,3.0),tv);icard(150,-10,230,170,TL,ph(tv,2.8,3.2));butterfly(150,-14,0.95,ph(tv,2.8,3.2),tv);ctx.save();ctx.globalAlpha*=ph(tv,2.9,3.3);text('HMS Beagle voyage',-150,58,17,800,GY,'center',3);text('Malay Archipelago',150,58,17,800,GY,'center',3);ctx.restore();
 ctx.save();ctx.globalAlpha*=ph(tv,2.6,3.0);text('Darwin',-150,108,28,900,TL,'center',5);ctx.restore();
 ctx.save();ctx.globalAlpha*=ph(tv,2.8,3.2);text('Wallace',150,108,28,900,TL,'center',5);ctx.restore();
 if(tv>=WT(0,6)){const p=popS(tv,WT(0,6));ctx.save();ctx.globalAlpha*=ph(tv,WT(0,6),WT(0,6)+0.3);ctx.translate(0,-150);ctx.scale(p,p);chip(0,0,'one big idea',GD,1,0,46,24);ctx.restore();}
 if(tv>=LS(1)){ctx.save();ctx.globalAlpha*=ph(tv,LS(1),LS(1)+0.3);chip(0,160,'1858: papers presented',GY,1,0,42,22);ctx.restore();}
 if(tv>=WT(1,3)){ctx.save();ctx.globalAlpha*=ph(tv,WT(1,3),WT(1,3)+0.3);chip(0,212,'1859: On the Origin of Species',GY,1,0,42,22);ctx.restore();}
 ctx.restore();}
// ---- verse 1: variation and heritability ----
function v1View(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;trunk(1);
 const vs=1-ph(tv,LS(4)-0.4,LS(4));
 if(vs>0.01){ctx.save();ctx.globalAlpha*=vs;
  const cols=[BGN,BRN,'#8FBF5A',BRN,BGN,'#9C6B3C',BGN,BRN,'#6FCF7A',BRN,BGN,'#A0763F',BGN,BRN,BGN];
  POS.forEach(([x,y],i)=>{const sz=tv>=LS(3)?0.75+0.5*((i*37)%10)/10:1;beetle(x,y,cols[i],ph(tv,LS(2)+i*0.06,LS(2)+i*0.06+0.3),1.25*sz,0,((i*13)%7-3)*0.08);});
  if(tv>=WT(2,2)){const p=popS(tv,WT(2,2));ctx.save();ctx.globalAlpha*=ph(tv,WT(2,2),WT(2,2)+0.3);ctx.translate(0,-178);ctx.scale(p,p);chip(0,0,'VARIATION',BL,1,0,46,26);ctx.restore();}
  if(tv>=LS(3)){ctx.save();ctx.globalAlpha*=ph(tv,LS(3),LS(3)+0.3);chip(0,200,'size, color, speed: different traits',BL,1,0,42,21);ctx.restore();}
  ctx.restore();}
 const hs=ph(tv,LS(4)-0.4,LS(4));
 if(hs>0.01){ctx.save();ctx.globalAlpha*=hs;
  beetle(-170,-30,BRN,1,2.2);text('parent',-170,60,22,900,WH,'center',4);
  const t0=WT(4,4),k=ph(tv,t0,t0+1.0);dna(L(-170,150,k),L(-30,-30,k)-Math.sin(k*Math.PI)*70,ph(tv,t0-0.3,t0)*(1-ph(tv,t0+0.8,t0+1.1)),0.9,tv);
  [[120,-60],[200,-10],[140,40]].forEach(([x,y],i)=>beetle(x,y,BRN,ph(tv,t0+0.9+i*0.15,t0+1.2+i*0.15),1.3));
  ctx.save();ctx.globalAlpha*=ph(tv,t0+0.9,t0+1.2);text('offspring',165,95,22,900,WH,'center',4);ctx.restore();
  if(tv>=LS(5)){const p=popS(tv,LS(5));ctx.save();ctx.globalAlpha*=ph(tv,LS(5),LS(5)+0.3);ctx.translate(0,-170);ctx.scale(p,p);chip(0,0,'HERITABLE: passed on in genes',PU,1,0,46,24);ctx.restore();}
  ctx.restore();}
 ctx.save();ctx.globalAlpha*=0.8;text('example population',0,152,18,800,'#C9B79C','center',3);ctx.restore();
 ctx.restore();}
// ---- chorus: 4-box checklist ----
const CK=[['Variation',BL],['Inheritance',PU],['More offspring than survive',OR],['Helpful traits survive and reproduce',GD]];
function chorusView(tv,A,c){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const tt=[WT(c,0),WT(c,1),WT(c,2),WT(c+1,1)];
 CK.forEach(([s,col],i)=>{const y=-170+i*72;const a=ph(tv,tt[i]-0.25,tt[i]);ctx.save();ctx.globalAlpha*=0.35+0.65*a;
  ctx.fillStyle='rgba(6,20,26,.85)';ctx.strokeStyle=col;ctx.lineWidth=3;rr(-290,y-28,580,56,16);ctx.fill();ctx.stroke();
  ctx.strokeStyle=col;rr(-272,y-18,36,36,8);ctx.stroke();text((i+1)+'',-216,y+1,24,900,col,'center');ftext(s,-190,y+1,25,800,WH,'left',0,460);ctx.restore();
  tick(-254,y,13,a,col);});
 const k2=ph(tv,LS(c+2),LS(c+2)+0.5),k3=ph(tv,LS(c+3),LS(c+3)+0.8);
 if(k2>0.01){ctx.save();ctx.globalAlpha*=k2;const nb=Math.round(4+7*k3);const cols=popCols(nb);
  for(let i=0;i<15;i++){const x=-252+i*36;beetle(x,140,cols[i],1,0.8);}
  ctx.save();ctx.globalAlpha*=k3;chip(0,200,'the population changes',GR,1,0,42,22);ctx.restore();ctx.restore();}
 ctx.restore();}
// ---- verse 2: struggle and survival ----
function v2View(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;trunk(1);
 const cols=popCols(5);const tDie=LS(11),tSurv=WT(12,4),tNext=LS(13);
 const regen=ph(tv,tNext+0.6,tNext+1.4);
 POS.forEach(([x,y],i)=>{const isB=cols[i]===BRN;let a=ph(tv,LS(10)+i*0.05,LS(10)+i*0.05+0.3);if(!isB)a*=1-0.75*ph(tv,tDie+0.2+i*0.04,tDie+0.6+i*0.04);a*=1-regen;
  beetle(x,y,cols[i],a,1.25,isB&&tv>=tSurv?0.6+0.4*Math.sin(tv*6):0);if(!isB)cross(x,y,16,ph(tv,tDie+0.2+i*0.04,tDie+0.5+i*0.04)*(1-regen),RD);});
 if(regen>0.01){const nc=popCols(10);POS.forEach(([x,y],i)=>beetle(x,y,nc[i],regen*ph(tv,tNext+0.6+i*0.04,tNext+1.0+i*0.04),1.25));}
 if(tv>=WT(10,3)&&tv<tSurv){ctx.save();ctx.globalAlpha*=win(tv,WT(10,3),tSurv,0.3);chip(0,-178,'more offspring than can survive',OR,1,0,46,23);ctx.restore();}
 if(tv>=WT(11,1)&&tv<LS(12)){ctx.save();ctx.globalAlpha*=win(tv,WT(11,1),LS(12),0.3);chip(0,200,'food and space run short',OR,1,0,42,22);ctx.restore();}
 if(tv>=LS(12)&&tv<tNext+0.6){ctx.save();ctx.globalAlpha*=win(tv,LS(12),tNext+0.6,0.3);chip(0,-178,'brown blends in on dark bark',GD,1,0,46,23);ctx.restore();}
 if(tv>=WT(12,4)&&tv<tNext+0.6){ctx.save();ctx.globalAlpha*=win(tv,WT(12,4),tNext+0.6,0.3);chip(0,200,'survive and reproduce',GD,1,0,42,22);ctx.restore();}
 if(tv>=tNext+0.6){ctx.save();ctx.globalAlpha*=ph(tv,tNext+0.6,tNext+1.0);chip(0,-178,'next generation: more brown',GR,1,0,46,23);ctx.restore();}
 ctx.save();ctx.globalAlpha*=0.8;text('example population',0,152,18,800,'#C9B79C','center',3);ctx.restore();
 ctx.restore();}
// ---- verse 3: mutation, sex, adaptation ----
function v3View(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const p1=1-ph(tv,LS(16)-0.4,LS(16));
 if(p1>0.01){ctx.save();ctx.globalAlpha*=p1;
  const tm=WT(14,5);dna(-170,-20,ph(tv,LS(14),LS(14)+0.4),1.6,tv);flash(-170,-20,tm,tv,GLD);
  if(tv>=tm){ctx.save();ctx.globalAlpha*=ph(tv,tm,tm+0.3);ctx.fillStyle=GLD;ctx.shadowColor=GLD;ctx.shadowBlur=20;ctx.beginPath();ctx.arc(-150,-40,9,0,7);ctx.fill();ctx.restore();}
  arrow(-100,-20,60,-20,WH,ph(tv,tm+0.2,tm+0.5),5);beetle(150,-20,GLD,ph(tv,tm+0.5,tm+0.8),2.0,0.8);
  if(tv>=tm){ctx.save();ctx.globalAlpha*=ph(tv,tm,tm+0.3);chip(0,-178,'Mutation: a change in the DNA',GLD,1,0,46,23);ctx.restore();}
  if(tv>=WT(15,3)){ctx.save();ctx.globalAlpha*=ph(tv,WT(15,3),WT(15,3)+0.3);chip(150,80,'new allele',GLD,1,0,40,22);ctx.restore();}
  if(tv>=WT(15,6)){ctx.save();ctx.globalAlpha*=ph(tv,WT(15,6),WT(15,6)+0.3);chip(0,190,'Sexual reproduction: new combinations',PK,1,0,44,21);ctx.restore();}
  ctx.restore();}
 const p2=ph(tv,LS(16)-0.4,LS(16));
 if(p2>0.01){ctx.save();ctx.globalAlpha*=p2;trunk(1);
  beetle(-110,-20,BRN,1,2.2,tv>=LS(17)?0.4:0);beetle(130,-20,BGN,1,2.2);
  if(tv>=LS(17)){ctx.save();ctx.globalAlpha*=ph(tv,LS(17),LS(17)+0.3);text('hidden',-110,70,24,900,GD,'center',4);text('easy to spot',130,70,24,900,RD,'center',4);ctx.restore();}
  ctx.save();ctx.globalAlpha*=ph(tv,LS(16),LS(16)+0.3);chip(0,-178,'Adaptation: a heritable trait',GR,1,0,46,24);ctx.restore();
  if(tv>=LS(17)){ctx.save();ctx.globalAlpha*=ph(tv,LS(17),LS(17)+0.3);chip(0,200,'that helps in its environment',GR,1,0,42,22);ctx.restore();}
  ctx.restore();}
 ctx.restore();}
// ---- bridge: populations, generations, fitness ----
function brView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const s1=1-ph(tv,LS(23)-0.4,LS(23));
 if(s1>0.01){ctx.save();ctx.globalAlpha*=s1;
  beetle(-170,-10,BGN,ph(tv,LS(22),LS(22)+0.3),2.0);cross(-170,-10,50,ph(tv,WT(22,1),WT(22,1)+0.3));
  ctx.save();ctx.globalAlpha*=ph(tv,LS(22),LS(22)+0.3);text('an individual',-170,80,22,900,WH,'center',4);ctx.restore();
  const tp=WT(22,3);const cols=popCols(6);for(let i=0;i<9;i++)beetle(70+(i%3)*70,-80+Math.floor(i/3)*70,cols[i],ph(tv,tp+i*0.04,tp+i*0.04+0.3),1.1);
  tick(240,-140,18,ph(tv,tp+0.4,tp+0.7));
  ctx.save();ctx.globalAlpha*=ph(tv,tp,tp+0.3);text('a population',140,150,22,900,WH,'center',4);ctx.restore();
  ctx.save();ctx.globalAlpha*=ph(tv,LS(22),LS(22)+0.3);chip(0,-190,"individuals don't evolve, populations do",RD,1,0,44,21);ctx.restore();
  ctx.restore();}
 const s2=ph(tv,LS(23)-0.4,LS(23))*(1-ph(tv,LS(24)-0.4,LS(24)));
 if(s2>0.01){ctx.save();ctx.globalAlpha*=s2;
  const gens=[[4,'27%'],[7,'47%'],[11,'73%']];
  gens.forEach(([nb,pc],g)=>{const t0=LS(23)+g*0.9;const x0=-200+g*200;const a=ph(tv,t0,t0+0.4);ctx.save();ctx.globalAlpha*=a;
   ctx.fillStyle='rgba(58,42,28,.9)';rr(x0-85,-150,170,230,18);ctx.fill();const cols=popCols(nb);
   for(let i=0;i<15;i++)beetle(x0-56+(i%4)*37,-112+Math.floor(i/4)*44,cols[ORDER.indexOf(i)>=0?i:i],1,0.75);
   text('Gen '+(g+1),x0,-175,24,900,WH,'center',4);text(pc+' brown',x0,110,22,900,BRN,'center',4);ctx.restore();
   if(g<2)arrow(x0+90,-35,x0+110,-35,WH,ph(tv,t0+0.5,t0+0.8),4);});
  ctx.save();ctx.globalAlpha*=ph(tv,WT(23,3),WT(23,3)+0.3);chip(0,200,'the average changes over generations',GR,1,0,42,21);ctx.restore();
  ctx.restore();}
 const s3=ph(tv,LS(24)-0.4,LS(24));
 if(s3>0.01){ctx.save();ctx.globalAlpha*=s3;
  ctx.save();ctx.translate(0,-180);const p=popS(tv,LS(24));ctx.scale(p,p);chip(0,0,'FITNESS = OFFSPRING',GD,1,0,52,28);ctx.restore();
  ctx.save();ctx.globalAlpha*=ph(tv,WT(24,3),WT(24,3)+0.3);chip(-130,-95,'strength',GY,1,0,40,22);strike(-130,-95,120,ph(tv,WT(24,4),WT(24,4)+0.3));chip(130,-95,'size',GY,1,0,40,22);strike(130,-95,70,ph(tv,WT(24,6),WT(24,6)+0.3));ctx.restore();
  const t5=LS(25);beetle(-150,40,BRN,ph(tv,t5,t5+0.3),1.8,0.5);
  for(let i=0;i<6;i++)beetle(30+(i%3)*70,10+Math.floor(i/3)*60,BRN,ph(tv,WT(25,4)+i*0.1,WT(25,4)+i*0.1+0.3),1.0);
  arrow(-95,40,0,40,WH,ph(tv,WT(25,3),WT(25,3)+0.3),5);
  ctx.save();ctx.globalAlpha*=ph(tv,WT(25,7),WT(25,7)+0.3);chip(0,190,'more babies = the trait spreads',GD,1,0,42,22);ctx.restore();
  ctx.restore();}
 ctx.restore();}
function outroView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 CK.forEach(([s,col],i)=>{const y=-170+i*72;const t0=LS(26)+i*0.35;const a=ph(tv,t0,t0+0.3);ctx.save();ctx.globalAlpha*=a;
  ctx.fillStyle='rgba(6,20,26,.85)';ctx.strokeStyle=col;ctx.lineWidth=3;rr(-290,y-28,580,56,16);ctx.fill();ctx.stroke();ctx.strokeStyle=col;rr(-272,y-18,36,36,8);ctx.stroke();text((i+1)+'',-216,y+1,24,900,col,'center');ftext(s,-190,y+1,25,800,WH,'left',0,460);ctx.restore();tick(-254,y,13,ph(tv,t0+0.2,t0+0.5),col);});
 const cols=popCols(13);for(let i=0;i<15;i++)beetle(-252+i*36,140,cols[i],ph(tv,LS(27),LS(27)+0.5),0.8);
 ctx.save();ctx.globalAlpha*=ph(tv,LS(27),LS(27)+0.5);chip(0,200,'natural selection changes populations',GR,1,0,42,21);ctx.restore();
 ctx.restore();}
function scene(tv){const f=0.4;
 introView(tv,win(tv,-1,LS(2)-0.2,f));
 v1View(tv,win(tv,LS(2)-0.2,LS(6)-0.2,f));
 chorusView(tv,win(tv,LS(6)-0.2,LS(10)-0.2,f),6);
 v2View(tv,win(tv,LS(10)-0.2,LS(14)-0.2,f));
 v3View(tv,win(tv,LS(14)-0.2,LS(18)-0.2,f));
 chorusView(tv,win(tv,LS(18)-0.2,LS(22)-0.2,f),18);
 brView(tv,win(tv,LS(22)-0.2,LS(26)-0.2,f));
 outroView(tv,win(tv,LS(26)-0.2,999,f));}
