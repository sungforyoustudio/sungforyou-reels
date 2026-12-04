// ===== Physics Song Part 1: Newton's Laws =====
const HOOK=['3 LAWS OF MOTION','IN 2 MINUTES',"Newton's laws, set to music",GD];
const NEXT='Next up: Chemical Bonds';
const SRC=['Sources: NASA Glenn Research Center','NPL (SI unit of force)'];
const STG=[['1','Inertia',BL],['2','F = ma',GD],['3','Pairs',PK]];
function stageNow(tv){const i=lineAt(tv);if(i>=2&&i<=5)return 0;if(i>=10&&i<=15)return 1;if(i>=16&&i<=19)return 2;return -1;}
function info(tv){const i=lineAt(tv);
 const T={0:["NEWTON'S LAWS",['3 laws of motion'],GD],1:['ISAAC NEWTON',['Wrote them down in 1687'],GD],
 2:['LAW 1: INERTIA',['At rest stays at rest'],BL],3:['LAW 1: INERTIA',['Moving keeps moving'],BL],4:['UNBALANCED FORCE',['A push or a pull'],OR],5:['NO FORCE',['No change in motion'],BL],
 6:['THE 3 LAWS',['One, two, three'],GD],7:["NEWTON'S LAWS",['Of motion'],GD],8:['THE 3 LAWS',['Inertia, F = ma, pairs'],GD],9:['THE 3 LAWS',['That is the physics'],GD],
 10:['LAW 2',['F = m x a'],GD],11:['F = ma',['Force = mass x acceleration'],GD],12:['MORE FORCE',['More acceleration'],OR],13:['MORE MASS',['Less acceleration'],PU],14:['THE NEWTON (N)',['The unit of force'],GD],15:['1 N',['= 1 kg x 1 m/s²'],GD],
 16:['LAW 3',['Forces come in pairs'],PK],17:['PUSH BACK',['The other pushes back'],PK],18:['EQUAL + OPPOSITE',['Same strength, opposite way'],PK],19:['TWO OBJECTS',['Each force acts on a different one'],PK],
 24:['ROCKET',['Gas down, rocket up'],PK],25:['LAW 3 AT WORK',['Liftoff'],PK],26:['HEAVY CART',['Needs a bigger push'],GD],27:['LAW 2 AT WORK',['Mass and force'],GD],
 28:['NOW YOU KNOW',["Newton's 3 laws"],GD],29:['NOW YOU KNOW',['The cause of motion'],GD]};
 const map={20:6,21:7,22:8,23:9};const k=map[i]!==undefined?map[i]:Math.max(0,i);return T[k];}
// ---- drawing parts ----
function block(x,y,w,h,col,label,a=1,fs=26){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=col+'40';ctx.strokeStyle=col;ctx.lineWidth=4;ctx.shadowColor=col;ctx.shadowBlur=12;rr(x-w/2,y-h/2,w,h,12);ctx.fill();ctx.stroke();ctx.shadowBlur=0;if(label)ftext(label,x,y+1,fs,900,WH,'center',4,w-14);ctx.restore();}
function ground(y,a=1,ice){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=ice?'#9BE7FF':'#5B7F87';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-300,y);ctx.lineTo(300,y);ctx.stroke();if(ice){ctx.fillStyle='rgba(155,231,255,.10)';ctx.fillRect(-300,y,600,26);}ctx.restore();}
function farrow(x0,y0,x1,y1,col,lab,a=1,lw=7,lp){if(a<=0.01)return;arrow(x0,y0,x1,y1,col,a,lw);if(lab){ctx.save();ctx.globalAlpha*=a;const p=lp||[(x0+x1)/2,(y0+y1)/2-28];text(lab,p[0],p[1],26,900,col,'center',5);ctx.restore();}}
function card(x,y,n,title,sub,col,on,a=1){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a*(0.4+0.6*on);ctx.fillStyle='rgba(6,20,26,.88)';ctx.strokeStyle=col;ctx.lineWidth=3+3*on;if(on>0.5){ctx.shadowColor=col;ctx.shadowBlur=24;}rr(x-88,y-110,176,220,20);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
 text('LAW',x,y-78,20,900,col,'center');text(n,x,y-36,58,900,col,'center',5);ftext(title,x,y+28,24,900,WH,'center',4,160);ftext(sub,x,y+64,19,800,GY,'center',3,160);ctx.restore();}
function person(x,y,col,a=1){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y-60,40,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(x,y+40,70,52,0,Math.PI,0);ctx.fill();ctx.restore();}
function rocket(x,y,a=1,fl=0){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);
 if(fl>0){ctx.fillStyle=OR;ctx.shadowColor=OR;ctx.shadowBlur=24;ctx.beginPath();ctx.moveTo(-18,62);ctx.quadraticCurveTo(0,62+70*fl+Math.sin(tv_*30)*8,18,62);ctx.fill();ctx.fillStyle=GD;ctx.beginPath();ctx.moveTo(-9,62);ctx.quadraticCurveTo(0,62+40*fl,9,62);ctx.fill();ctx.shadowBlur=0;}
 ctx.fillStyle='#DDE7EA';ctx.beginPath();ctx.moveTo(0,-80);ctx.quadraticCurveTo(34,-40,28,40);ctx.lineTo(-28,40);ctx.quadraticCurveTo(-34,-40,0,-80);ctx.fill();
 ctx.fillStyle=RD;ctx.beginPath();ctx.moveTo(-28,20);ctx.lineTo(-48,62);ctx.lineTo(-24,58);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(28,20);ctx.lineTo(48,62);ctx.lineTo(24,58);ctx.closePath();ctx.fill();
 ctx.fillStyle='#3B6E7A';ctx.fillRect(-20,40,40,22);ctx.fillStyle=BL;ctx.beginPath();ctx.arc(0,-24,12,0,7);ctx.fill();ctx.restore();}
let tv_=0;
function cart(x,y,w,h,col,label,a=1){if(a<=0.01)return;block(x,y,w,h,col,label,a);ctx.save();ctx.globalAlpha*=a;ctx.fillStyle='#1B2B30';ctx.strokeStyle=GY;ctx.lineWidth=3;[-1,1].forEach(s=>{ctx.beginPath();ctx.arc(x+s*w*0.3,y+h/2+12,12,0,7);ctx.fill();ctx.stroke();});ctx.restore();}
// ---- intro ----
function introView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 if(tv<2.6){[1,2,3].forEach((n,i)=>{const t0=0.3+i*0.35;const p=popS(tv,t0);ctx.save();ctx.globalAlpha*=ph(tv,t0,t0+0.3);ctx.translate(-190+i*190,0);ctx.scale(p,p);ctx.fillStyle=[BL,GD,PK][i];ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=26;ctx.beginPath();ctx.arc(0,0,70,0,7);ctx.fill();ctx.shadowBlur=0;text(n+'',0,4,76,900,'#06141A');ctx.restore();});ctx.restore();return;}
 appleTree(-110,-30,1.0,ph(tv,2.6,3.0),tv,ph(tv,3.2,3.9));book(120,-20,'PRINCIPIA','Mathematica',1.0,ph(tv,2.8,3.2));ctx.save();ctx.globalAlpha*=ph(tv,2.6,3.0);text('Isaac Newton',0,95,28,900,GD,'center',5);ctx.restore();
 if(tv>=LS(1)){ctx.save();ctx.globalAlpha*=ph(tv,LS(1),LS(1)+0.3);chip(0,-170,'Principia, published 1687',GD,1,0,46,24);ctx.restore();}
 if(tv>=WT(1,2)){['Law 1','Law 2','Law 3'].forEach((s,i)=>{ctx.save();ctx.globalAlpha*=ph(tv,WT(1,2)+i*0.3,WT(1,2)+i*0.3+0.3);chip(-200+i*200,170,s,[BL,GD,PK][i],1,140,44,24);ctx.restore();});}
 ctx.restore();}
// ---- law 1 ----
function law1View(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;ground(40,1,true);
 const t2=LS(2),t3=LS(3),t4=LS(4),t5=LS(5);
 if(tv<t3){block(0,0,110,80,BL,'at rest',ph(tv,t2,t2+0.3),22);ctx.save();ctx.globalAlpha*=ph(tv,WT(2,3),WT(2,3)+0.3);chip(0,-170,'speed 0 stays 0',BL,1,0,46,24);ctx.restore();}
 else if(tv<t4){const x=-240+((tv-t3)*120)%480;block(x,0,110,80,BL,'',1);farrow(x+60,-70,x+150,-70,GR,'v',1,6,[x+105,-100]);ctx.save();ctx.globalAlpha*=ph(tv,t3,t3+0.3);chip(0,-170,'same speed, same direction',BL,1,0,46,24);ctx.restore();}
 else{const tp=WT(4,3);const k=tv<tp?0:(tv-tp);const x=-150+(tv<tp?0:Math.min(260,90*k+60*k*k));
  block(x,0,110,80,BL,'',1);
  if(tv>=tp-0.3&&tv<tp+0.9){farrow(x-200,0,x-62,0,OR,'push',win(tv,tp-0.3,tp+0.9,0.2),8,[x-130,-36]);}
  if(tv<t5){ctx.save();ctx.globalAlpha*=ph(tv,t4,t4+0.3);chip(0,-170,'unbalanced force: motion changes',OR,1,0,46,23);ctx.restore();}
  else{ctx.save();ctx.globalAlpha*=ph(tv,t5,t5+0.3);chip(0,-170,'no unbalanced force = no change',BL,1,0,46,23);ctx.restore();}}
 ctx.save();ctx.globalAlpha*=ph(tv,t2,t2+0.4);text('frictionless ice (example)',0,110,20,800,'#9BE7FF','center',3);ctx.restore();
 ctx.restore();}
// ---- chorus ----
const LAWS=[['1','Inertia','rest or steady motion',BL],['2','F = ma','force, mass, accel.',GD],['3','Action-reaction','equal and opposite',PK]];
function chorusView(tv,A,c){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const on1=[WT(c,1),WT(c,3),WT(c,5)];const on2=[WT(c+2,0),WT(c+2,1),WT(c+2,4)];
 LAWS.forEach(([n,t,s,col],i)=>{let on=0.4*ph(tv,on1[i],on1[i]+0.3);if(tv>=on2[i])on=1-0.6*ph(tv,on2[i]+1.2,on2[i]+1.6)*(i<2&&tv>=on2[i+1]?1:0);
  if(tv>=LS(c+3))on=0.6+0.4*Math.sin(tv*4+i);card(-200+i*200,-20,n,t,s,col,on,ph(tv,LS(c)-0.2+i*0.1,LS(c)+0.2+i*0.1));});
 if(tv>=LS(c+1)){ctx.save();ctx.globalAlpha*=ph(tv,LS(c+1),LS(c+1)+0.3);chip(0,-175,"Newton's laws of motion",GD,1,0,46,24);ctx.restore();}
 if(tv>=LS(c+3)){ctx.save();ctx.globalAlpha*=ph(tv,LS(c+3),LS(c+3)+0.3);chip(0,175,'that is the physics',GR,1,0,44,24);ctx.restore();}
 ctx.restore();}
// ---- law 2 ----
function law2View(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const e=1-ph(tv,LS(14)-0.3,LS(14));
 if(e>0.01){ctx.save();ctx.globalAlpha*=e;ground(70,1);
  const big=tv>=LS(13)?1:0;const F=tv>=LS(12)&&tv<LS(13)?1.7:1;const m=big?1.9:1;const a=F/m;
  const w=110*(big?1.45:1),h=80*(big?1.35:1);const cy=70-h/2-24;
  cart(-60,cy,w,h,big?PU:BL,big?'2m':'m',1);
  farrow(-60-w/2-20-120*F,cy,-60-w/2-12,cy,OR,'F',1,6+3*F,[-60-w/2-70*F,cy-34]);
  farrow(-60+w/2+30,cy-h/2-34,-60+w/2+30+110*a,cy-h/2-34,GR,'a',1,6,[-60+w/2+30+55*a,cy-h/2-64]);
  const pe=popS(tv,LS(10));ctx.save();ctx.translate(0,-170);ctx.scale(pe,pe);chip(0,0,'F = m x a',GD,ph(tv,WT(10,2),WT(10,2)+0.3),0,56,32);ctx.restore();
  if(tv>=LS(12)&&tv<LS(13)){ctx.save();ctx.globalAlpha*=win(tv,LS(12),LS(13),0.3);chip(0,175,'more force = more acceleration',OR,1,0,44,23);ctx.restore();}
  if(tv>=LS(13)){ctx.save();ctx.globalAlpha*=ph(tv,LS(13),LS(13)+0.3);chip(0,175,'more mass = less acceleration',PU,1,0,44,23);ctx.restore();}
  if(tv>=WT(10,2)&&tv<LS(12)){ctx.save();ctx.globalAlpha*=ph(tv,WT(10,2),WT(10,2)+0.3);chip(0,175,'force = mass x acceleration',GD,1,0,44,23);ctx.restore();}
  ctx.restore();}
 const u=ph(tv,LS(14)-0.3,LS(14));
 if(u>0.01){ctx.save();ctx.globalAlpha*=u;const p=popS(tv,WT(14,6));ctx.save();ctx.translate(0,-120);ctx.scale(p,p);chip(0,0,'unit of force: the newton (N)',GD,1,0,54,28);ctx.restore();
  if(tv>=LS(15)){ctx.save();ctx.globalAlpha*=ph(tv,LS(15),LS(15)+0.3);text('1 N',0,0,72,900,GD,'center',8);ctx.restore();
   ctx.save();ctx.globalAlpha*=ph(tv,WT(15,1),WT(15,1)+0.3);text('= 1 kg x 1 m/s²',0,80,46,900,WH,'center',6);ctx.restore();
   ctx.save();ctx.globalAlpha*=ph(tv,WT(15,5),WT(15,5)+0.3);chip(0,175,'the force that speeds up 1 kg by 1 m/s each second',GY,1,0,40,19);ctx.restore();}
  ctx.restore();}
 ctx.restore();}
// ---- law 3 ----
function law3View(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;ground(70,1,true);
 const tp=WT(17,6);const k=tv<tp?0:Math.min(1,(tv-tp)*0.5);const d=40+160*ease(k);
 block(-d-55,20,110,100,BL,'A',1,40);block(d+55,20,110,100,PK,'B',1,40);
 if(tv>=WT(17,3)){const aa=ph(tv,WT(17,3),WT(17,3)+0.3);farrow(d+20,-62,d+150,-62,BL,'A pushes B',aa,8,[d+85,-98]);farrow(-d-20,-62,-d-150,-62,PK,'B pushes A',aa,8,[-d-85,-98]);}
 if(tv<LS(17)){ctx.save();ctx.globalAlpha*=ph(tv,WT(16,2),WT(16,2)+0.3);chip(0,175,'forces come in pairs',PK,1,0,44,24);ctx.restore();}
 else if(tv<LS(18)){ctx.save();ctx.globalAlpha*=ph(tv,LS(17),LS(17)+0.3);chip(0,175,'push one way, get pushed back',PK,1,0,44,23);ctx.restore();}
 else if(tv<LS(19)){ctx.save();ctx.globalAlpha*=ph(tv,LS(18),LS(18)+0.3);chip(0,175,'equal strength, opposite direction',PK,1,0,44,23);ctx.restore();}
 else{ctx.save();ctx.globalAlpha*=ph(tv,LS(19),LS(19)+0.3);chip(0,175,'each force acts on a different object',PK,1,0,44,22);ctx.restore();}
 ctx.restore();}
// ---- bridge: rocket and cart ----
function brView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;tv_=tv;
 const r=1-ph(tv,LS(26)-0.3,LS(26));
 if(r>0.01){ctx.save();ctx.globalAlpha*=r;const tl=WT(25,8);const up=tv<tl?0:Math.min(170,40*(tv-tl)*(tv-tl)+30*(tv-tl));
  rocket(0,10-up,1,ph(tv,LS(24),LS(24)+0.3));
  if(tv>=WT(24,2)){farrow(-190,40,-190,150,OR,'gas pushed down',ph(tv,WT(24,2),WT(24,2)+0.3),7,[-190,12]);}
  if(tv>=WT(24,7)){farrow(150,60,150,-90,GR,'gas pushes rocket up',ph(tv,WT(24,7),WT(24,7)+0.3),7,[150,-118]);}
  if(tv>=LS(25)){ctx.save();ctx.globalAlpha*=ph(tv,LS(25),LS(25)+0.3);chip(0,-185,'Law 3 at work',PK,1,0,46,25);ctx.restore();}
  ctx.restore();}
 const c=ph(tv,LS(26)-0.3,LS(26));
 if(c>0.01){ctx.save();ctx.globalAlpha*=c;const t0=WT(26,6);const k=tv<t0?0:tv-t0;
  ground(-20,1);ground(170,1);
  const x1=-120+Math.min(300,70*k*k),x2=-120+Math.min(300,22*k*k);
  cart(x1,-80,100,70,BL,'light',1);cart(x2,105,150,100,PU,'heavy',1);
  farrow(x1-200,-80,x1-56,-80,OR,'F',ph(tv,t0-0.3,t0),7,[x1-128,-112]);farrow(x2-220,105,x2-81,105,OR,'F',ph(tv,t0-0.3,t0),7,[x2-150,73]);
  ctx.save();ctx.globalAlpha*=ph(tv,LS(26),LS(26)+0.3);chip(0,-185,'same push, more mass = less speed-up',GD,1,0,44,22);ctx.restore();
  ctx.restore();}
 ctx.restore();}
function outroView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 LAWS.forEach(([n,t,s,col],i)=>{const t0=LS(28)+i*0.45;card(-200+i*200,-20,n,t,s,col,ph(tv,t0,t0+0.3),ph(tv,LS(28)-0.2,LS(28)+0.2));});
 if(tv>=LS(29)){ctx.save();ctx.globalAlpha*=ph(tv,LS(29),LS(29)+0.3);chip(0,175,'forces cause changes in motion',GD,1,0,44,23);ctx.restore();}
 ctx.restore();}
function scene(tv){const f=0.4;tv_=tv;
 introView(tv,win(tv,-1,LS(2)-0.2,f));
 law1View(tv,win(tv,LS(2)-0.2,LS(6)-0.2,f));
 chorusView(tv,win(tv,LS(6)-0.2,LS(10)-0.2,f),6);
 law2View(tv,win(tv,LS(10)-0.2,LS(16)-0.2,f));
 law3View(tv,win(tv,LS(16)-0.2,LS(20)-0.2,f));
 chorusView(tv,win(tv,LS(20)-0.2,LS(24)-0.2,f),20);
 brView(tv,win(tv,LS(24)-0.2,LS(28)-0.2,f));
 outroView(tv,win(tv,LS(28)-0.2,999,f));}
