// ===== Chemistry Essentials Song Part 1: Acids, Bases and pH =====
const HOOK=['ACID OR BASE?','THE pH SCALE','0 to 14 in one song',GD];
const NEXT='More science songs on the channel';
const SRC=['Sources: USGS Water Science School','OpenStax Chemistry 2e, Ch. 14'];
const STG=[['1','Donors',RD],['2','pH scale',GD],['3','Log scale',PU]];
const HP='#F472B6';
function stageNow(tv){const i=lineAt(tv);if(i>=2&&i<=5)return 0;if(i>=10&&i<=13)return 1;if(i>=14&&i<=17)return 2;return -1;}
function info(tv){const i=lineAt(tv);
 const T={0:['THE pH SCALE',['Acids and bases'],GD],1:['0 TO 14',['The pH range'],GD],
 2:['ACID',['Proton (H+) donor'],RD],3:['BASE',['Proton (H+) acceptor'],PU],4:['BRØNSTED-LOWRY',['The 1923 definition'],GD],5:['DONOR + ACCEPTOR',['That is the key'],GD],
 6:['pH 7 = NEUTRAL',['Below 7 is acidic'],GR],7:['ABOVE 7',['Basic'],PU],8:['LOG SCALE',['Each step is 10x'],GD],9:['THE pH SCALE',['0 to 14'],GD],
 10:['THE SCALE',['From 0 to 14'],GD],11:['7 IS NEUTRAL',['The middle'],GR],12:['LOWER = ACIDIC',['Higher = basic'],GD],13:['ALKALINE',['Another word for basic'],PU],
 14:['LOGARITHMIC',['Each step is 10x'],PU],15:['pH 4 vs pH 5',['10x more H+'],PU],16:['pH 3 vs pH 5',['100x more H+'],PU],17:['LOG SCALE',['Small numbers, big changes'],PU],
 22:['RAIN',['pH about 5.6'],BL],23:['CARBON DIOXIDE',['Makes rain slightly acidic'],BL],24:['pH + pOH',['At 25 °C'],GD],25:['= 14',['pH + pOH = 14'],GD],
 26:['NOW YOU KNOW',['Acids give, bases take'],GD],27:['NOW YOU KNOW',['The pH scale, 0 to 14'],GD]};
 const map={18:6,19:7,20:8,21:9};const k=map[i]!==undefined?map[i]:Math.max(0,i);return T[k];}
// ---- parts ----
const BW=560;const PX=v=>-BW/2+v/14*BW;
function phCol(v){const c=[[0,[248,113,113]],[3.5,[251,146,60]],[7,[74,222,128]],[10.5,[96,165,250]],[14,[176,124,255]]];for(let i=0;i<c.length-1;i++){if(v<=c[i+1][0]){const k=(v-c[i][0])/(c[i+1][0]-c[i][0]);const a=c[i][1],b=c[i+1][1];return `rgb(${a.map((x,j)=>Math.round(x+(b[j]-x)*k)).join(',')})`;}}return 'rgb(176,124,255)';}
function phBar(y,a=1,o={}){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;const g=ctx.createLinearGradient(-BW/2,0,BW/2,0);for(let v=0;v<=14;v+=1)g.addColorStop(v/14,phCol(v));ctx.fillStyle=g;rr(-BW/2,y-18,BW,36,18);ctx.fill();
 const nt=o.ticks===undefined?15:o.ticks;for(let v=0;v<nt;v++){const x=PX(v);ctx.save();ctx.globalAlpha*=v===7&&o.hl7?1:0.9;text(v+'',x,y+40,v===7&&o.hl7?28:21,900,v===7&&o.hl7?GR:WH,'center',4);ctx.restore();}ctx.restore();}
function marker(v,y,lab,col,a=1){if(a<=0.01)return;const x=PX(v);ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=WH;ctx.beginPath();ctx.moveTo(x,y-22);ctx.lineTo(x-13,y-44);ctx.lineTo(x+13,y-44);ctx.closePath();ctx.fill();if(lab)ftext(lab,x,y-62,22,900,col||WH,'center',4,180);ctx.restore();}
function mol(x,y,lab,col,a=1,r=44){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=col+'44';ctx.strokeStyle=col;ctx.lineWidth=4;ctx.shadowColor=col;ctx.shadowBlur=12;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.stroke();ctx.shadowBlur=0;ftext(lab,x,y+2,26,900,WH,'center',4,r*1.8);ctx.restore();}
function proton(x,y,a=1,r=17){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=HP;ctx.shadowColor=HP;ctx.shadowBlur=16;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.shadowBlur=0;text('H+',x,y+1,r*0.9,900,'#06141A');ctx.restore();}
function region(v0,v1,y,col,lab,a=1){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=col;ctx.lineWidth=4;ctx.shadowColor=col;ctx.shadowBlur=12;rr(PX(v0)-6,y-26,PX(v1)-PX(v0)+12,52,24);ctx.stroke();ctx.shadowBlur=0;ftext(lab,(PX(v0)+PX(v1))/2,y-52,24,900,col,'center',4,PX(v1)-PX(v0)+40);ctx.restore();}
// ---- intro ----
const EX=[[2,'lemon juice',RD],[5,'coffee',OR],[7,'pure water',GR],[9,'baking soda',BL],[11,'ammonia',PU]];
function introView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const y=-10;phBar(y,ph(tv,0.2,0.6),{ticks:tv<WT(1,1)?0:Math.min(15,Math.floor(1+(tv-WT(1,1))*4))});
 if(tv<2.6){marker(7+6*Math.sin(tv*3),y,'?',GD,ph(tv,0.6,0.9));}
 if(tv>=WT(1,1)&&tv<LS(2)-0.5){ctx.save();ctx.globalAlpha*=win(tv,WT(1,1),LS(1)+2.5,0.3);chip(PX(0),-110,'0',RD,1,60,44,26);chip(PX(14),-110,'14',PU,ph(tv,WT(1,4),WT(1,4)+0.3),70,44,26);ctx.restore();}
 const te=LS(1)+2.4;
 EX.forEach(([v,s,col],i)=>{const t0=te+i*0.9;if(tv<t0)return;const a=win(tv,t0,LS(2)-0.2,0.3);const up=i%2===0;ctx.save();ctx.globalAlpha*=a;
  ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(PX(v),up?y-22:y+62);ctx.lineTo(PX(v),up?y-80:y+120);ctx.stroke();ftext(s,PX(v),up?y-98:y+140,22,900,col,'center',4,150);ctx.restore();});
 if(tv>=te){ctx.save();ctx.globalAlpha*=win(tv,te,LS(2)-0.2,0.3)*0.85;text('approximate values',0,190,20,800,GY,'center',3);ctx.restore();}
 ctx.restore();}
// ---- donor / acceptor ----
function donorView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const s1=1-ph(tv,LS(4)-0.3,LS(4));
 if(s1>0.01){ctx.save();ctx.globalAlpha*=s1;
  // acid row
  const t1=WT(2,7);const k1=ph(tv,t1,t1+0.9);const y1=-95;
  mol(-170,y1,k1>0.98?'Cl⁻':'HCl',RD,ph(tv,LS(2),LS(2)+0.3));mol(170,y1,k1>0.98?'H₃O⁺':'H₂O',BL,ph(tv,LS(2),LS(2)+0.3));
  if(tv>=LS(2)&&k1<0.99)proton(L(-120,125,k1),y1-48-Math.sin(k1*Math.PI)*40,1);
  ctx.save();ctx.globalAlpha*=ph(tv,WT(2,5),WT(2,5)+0.3);text('acid: donor',-170,y1+70,24,900,RD,'center',4);ctx.restore();
  // base row
  const t2=WT(3,7);const k2=ph(tv,t2,t2+0.9);const y2=95;
  if(tv>=LS(3)){mol(-170,y2,k2>0.98?'H₂O':'H₃O⁺',BL,ph(tv,LS(3),LS(3)+0.3));mol(170,y2,k2>0.98?'NH₄⁺':'NH₃',PU,ph(tv,LS(3),LS(3)+0.3));
   if(k2<0.99)proton(L(-120,125,k2),y2-48-Math.sin(k2*Math.PI)*40,ph(tv,LS(3),LS(3)+0.3));
   ctx.save();ctx.globalAlpha*=ph(tv,WT(3,5),WT(3,5)+0.3);text('base: acceptor',170,y2+70,24,900,PU,'center',4);ctx.restore();}
  ctx.save();ctx.globalAlpha*=ph(tv,WT(2,4),WT(2,4)+0.3);chip(0,-205,'a proton = an H+ ion',HP,1,0,42,23);ctx.restore();
  ctx.restore();}
 const s2=ph(tv,LS(4)-0.3,LS(4));
 if(s2>0.01){ctx.save();ctx.globalAlpha*=s2;
  const p=popS(tv,WT(4,2));ctx.save();ctx.translate(0,-150);ctx.scale(p,p);chip(0,0,'Brønsted-Lowry, 1923',GD,1,0,52,28);ctx.restore();
  mol(-150,10,'acid',RD,1,62);mol(150,10,'base',PU,1,62);const k=((tv-LS(4))%2.0)/2.0;proton(L(-90,90,ease(k)),-60-Math.sin(ease(k)*Math.PI)*30,1,20);
  ctx.save();ctx.globalAlpha*=ph(tv,LS(5),LS(5)+0.3);text('donor',-150,105,28,900,RD,'center',5);text('acceptor',150,105,28,900,PU,'center',5);chip(0,180,'acids give H+, bases take H+',GD,1,0,44,23);ctx.restore();
  ctx.restore();}
 ctx.restore();}
// ---- chorus ----
function chorusView(tv,A,c){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;const y=0;
 phBar(y,1,{hl7:tv>=WT(c,3)});
 marker(7,y,'neutral',GR,ph(tv,WT(c,3),WT(c,3)+0.3));
 region(0,6.6,y,RD,'acidic',ph(tv,WT(c,7),WT(c,7)+0.3));region(7.4,14,y,PU,'basic',ph(tv,WT(c+1,3),WT(c+1,3)+0.3));
 if(tv>=LS(c+2)){const a=ph(tv,LS(c+2),LS(c+2)+0.3);ctx.save();ctx.globalAlpha*=a;for(let v=1;v<=3;v++){const x0=PX(v-1),x1=PX(v);ctx.strokeStyle=GD;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x1,y+70);ctx.quadraticCurveTo((x0+x1)/2,y+110,x0,y+70);ctx.stroke();text('x10',(x0+x1)/2,y+122,18,900,GD,'center',3);}ctx.restore();
  ctx.save();ctx.globalAlpha*=a;chip(0,175,'each step = 10x',GD,1,0,44,25);ctx.restore();}
 if(tv>=LS(c+3)){ctx.save();ctx.globalAlpha*=ph(tv,LS(c+3),LS(c+3)+0.3);chip(0,-170,'the pH scale',GD,1,0,46,26);ctx.restore();}
 ctx.restore();}
// ---- the scale ----
function scaleView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;const y=0;
 const nt=Math.min(15,Math.max(0,Math.floor((tv-WT(10,3))*5)));phBar(y,1,{ticks:nt,hl7:tv>=LS(11)});
 marker(7,y,'7 = neutral',GR,ph(tv,LS(11),LS(11)+0.3));
 if(tv>=WT(12,3)){const a=ph(tv,WT(12,3),WT(12,3)+0.3);arrow(-20,120,-250,120,RD,a,7);ctx.save();ctx.globalAlpha*=a;text('lower = more acidic',-135,155,22,900,RD,'center',4);ctx.restore();}
 if(tv>=WT(12,6)){const a=ph(tv,WT(12,6),WT(12,6)+0.3);arrow(20,120,250,120,PU,a,7);ctx.save();ctx.globalAlpha*=a;text('higher = more basic',135,155,22,900,PU,'center',4);ctx.restore();}
 if(tv>=WT(13,2)){ctx.save();ctx.globalAlpha*=ph(tv,WT(13,2),WT(13,2)+0.3);chip(0,-175,'basic = alkaline',PU,1,0,46,26);ctx.restore();}
 else if(tv>=LS(10)){ctx.save();ctx.globalAlpha*=ph(tv,LS(10),LS(10)+0.3);chip(0,-175,'the scale runs from 0 to 14',GD,1,0,46,24);ctx.restore();}
 ctx.restore();}
// ---- log scale ----
function dots(cx,cy,n,a,col,sz=9,gap=4){if(a<=0.01)return;const cols=10;const rows=Math.ceil(n/cols);const w=Math.min(n,cols)*(sz+gap)-gap;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=6;for(let i=0;i<n;i++){const r=Math.floor(i/cols),c=i%cols;ctx.beginPath();ctx.arc(cx-w/2+sz/2+c*(sz+gap),cy-r*(sz+gap),sz/2,0,7);ctx.fill();}ctx.restore();}
function logView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const cols=[[5,1,'1x',BL,LS(14)],[4,10,'10x',PU,WT(15,1)],[3,100,'100x',RD,WT(16,1)]];
 cols.forEach(([p,n,lab,col,t0],i)=>{const x=-200+i*200;const a=ph(tv,t0,t0+0.4);ctx.save();ctx.globalAlpha*=a;text('pH '+p,x,150,30,900,phCol(p),'center',5);text(lab+' H+',x,190,24,900,WH,'center',4);ctx.restore();dots(x,110,Math.round(n*ph(tv,t0,t0+0.8)),a,HP,12,4);});
 if(tv>=WT(14,6)&&tv<WT(15,1)){ctx.save();ctx.globalAlpha*=win(tv,WT(14,6),WT(15,1),0.3);chip(0,-185,'1 pH step = 10x the H+',PU,1,0,46,24);ctx.restore();}
 if(tv>=WT(15,1)&&tv<WT(16,1)){ctx.save();ctx.globalAlpha*=win(tv,WT(15,1),WT(16,1),0.3);chip(0,-185,'pH 4 has 10x more H+ than pH 5',PU,1,0,46,23);ctx.restore();}
 if(tv>=WT(16,1)&&tv<LS(17)){ctx.save();ctx.globalAlpha*=win(tv,WT(16,1),LS(17),0.3);chip(0,-185,'pH 3 has 100x more H+ than pH 5',RD,1,0,46,23);ctx.restore();}
 if(tv>=LS(17)){ctx.save();ctx.globalAlpha*=ph(tv,LS(17),LS(17)+0.3);chip(0,-185,'a log scale: small numbers, big changes',PU,1,0,46,22);ctx.restore();}
 ctx.restore();}
// ---- bridge ----
function drop(x,y,s,a=1){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='rgba(125,211,252,.35)';ctx.strokeStyle=BL;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,-60);ctx.bezierCurveTo(30,-20,44,10,44,28);ctx.arc(0,28,44,0,Math.PI);ctx.bezierCurveTo(-44,10,-30,-20,0,-60);ctx.fill();ctx.stroke();ctx.restore();}
function brView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const s1=1-ph(tv,LS(24)-0.3,LS(24));
 if(s1>0.01){ctx.save();ctx.globalAlpha*=s1;phBar(40,1);marker(5.6,40,'rain ~5.6',BL,ph(tv,WT(22,4),WT(22,4)+0.3));
  drop(-200,-110,0.9,ph(tv,LS(22),LS(22)+0.3));
  if(tv>=LS(23)){ctx.save();ctx.globalAlpha*=ph(tv,LS(23),LS(23)+0.3);chip(60,-130,'CO₂ + H₂O → carbonic acid',BL,1,0,46,23);ctx.restore();}
  if(tv>=LS(22)){ctx.save();ctx.globalAlpha*=ph(tv,LS(22),LS(22)+0.3);chip(0,180,'normal rain is slightly acidic',BL,1,0,44,23);ctx.restore();}
  ctx.restore();}
 const s2=ph(tv,LS(24)-0.3,LS(24));
 if(s2>0.01){ctx.save();ctx.globalAlpha*=s2;
  ctx.save();ctx.globalAlpha*=ph(tv,WT(24,3),WT(24,3)+0.3);text('pH',-190,-20,64,900,RD,'center',7);ctx.restore();
  ctx.save();ctx.globalAlpha*=ph(tv,WT(24,4),WT(24,4)+0.3);text('+',-95,-20,64,900,WH,'center',7);ctx.restore();
  ctx.save();ctx.globalAlpha*=ph(tv,WT(24,5),WT(24,5)+0.3);text('pOH',20,-20,64,900,PU,'center',7);ctx.restore();
  const p=popS(tv,LS(25));ctx.save();ctx.globalAlpha*=ph(tv,LS(25),LS(25)+0.3);ctx.translate(190,-20);ctx.scale(p,p);text('= 14',0,0,64,900,GD,'center',7);ctx.restore();
  ctx.save();ctx.globalAlpha*=ph(tv,WT(24,1),WT(24,1)+0.3);chip(0,-150,'in water at 25 °C',GD,1,0,44,24);ctx.restore();
  if(tv>=LS(25)){ctx.save();ctx.globalAlpha*=ph(tv,LS(25)+0.4,LS(25)+0.7);chip(0,110,'example: pH 3 means pOH 11',GD,1,0,44,23);ctx.restore();}
  ctx.restore();}
 ctx.restore();}
function outroView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 mol(-150,-80,'acid',RD,1,58);mol(150,-80,'base',PU,1,58);const k=((tv-LS(26))%2.0)/2.0;proton(L(-95,95,ease(k)),-145-Math.sin(ease(k)*Math.PI)*25,1,18);
 ctx.save();ctx.globalAlpha*=ph(tv,WT(26,1),WT(26,1)+0.3);text('gives H+',-150,5,24,900,RD,'center',4);ctx.restore();ctx.save();ctx.globalAlpha*=ph(tv,WT(26,4),WT(26,4)+0.3);text('takes H+',150,5,24,900,PU,'center',4);ctx.restore();
 phBar(85,ph(tv,LS(27),LS(27)+0.4),{hl7:true});
 ctx.restore();}
function scene(tv){const f=0.4;
 introView(tv,win(tv,-1,LS(2)-0.2,f));
 donorView(tv,win(tv,LS(2)-0.2,LS(6)-0.2,f));
 chorusView(tv,win(tv,LS(6)-0.2,LS(10)-0.2,f),6);
 scaleView(tv,win(tv,LS(10)-0.2,LS(14)-0.2,f));
 logView(tv,win(tv,LS(14)-0.2,LS(18)-0.2,f));
 chorusView(tv,win(tv,LS(18)-0.2,LS(22)-0.2,f),18);
 brView(tv,win(tv,LS(22)-0.2,LS(26)-0.2,f));
 outroView(tv,win(tv,LS(26)-0.2,999,f));}
