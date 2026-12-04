// ===== Periodic Table Song Part 4: Chemical Bonds =====
const HOOK=['SWAP OR SHARE?','CHEMICAL BONDS','ionic vs covalent in one song',BL];
const NEXT='Next up: Acids, Bases and pH';
const SRC=['Sources: OpenStax Chemistry: Atoms First, Ch. 4','OpenStax Chemistry 2e, Ch. 7'];
const EC='#FDE68A';
const STG=[['1','Ionic',OR],['2','Covalent',BL],['3','Polarity',GD]];
function stageNow(tv){const i=lineAt(tv);if(i>=10&&i<=13)return 0;if(i>=14&&i<=17)return 1;if(i>=22&&i<=29)return 2;return -1;}
function info(tv){const i=lineAt(tv);
 const T={0:['FULL OUTER SHELL',['What atoms want'],GR],1:['SHARE OR SWAP',['Two ways to get there'],GR],
 2:['VALENCE ELECTRONS',['The outer shell'],EC],3:['VALENCE ELECTRONS',['They do the bonding'],EC],4:['HYDROGEN',['Wants 2, like helium'],BL],5:['THE OCTET',['Most atoms want 8'],GR],
 6:['IONIC vs COVALENT',['Swap vs share'],GR],7:['ELECTRONEGATIVITY',['Who pulls harder'],GD],8:['IONS vs PAIRS',['Swap or share'],GR],9:['CHEMICAL BONDS',['Everywhere'],GR],
 10:['IONIC BOND',['Electrons move'],OR],11:['METAL + NONMETAL',['One gives, one takes'],OR],12:['IONS ATTRACT',['Opposite charges'],OR],13:['TABLE SALT',['NaCl'],OR],
 14:['COVALENT BOND',['Atoms share a pair'],BL],15:['NONMETALS',['Usually two nonmetals'],BL],16:['H₂',['Two hydrogens share'],BL],17:['Cl₂',['Equal pull'],BL],
 22:['ELECTRONEGATIVITY',['How hard an atom pulls'],GD],23:['FLUORINE',['The strongest pull'],GD],24:['NONPOLAR',['Equal sharing'],BL],25:['POLAR',['Unequal sharing'],PK],
 26:['HCl',['Chlorine pulls harder'],PK],27:['PARTIAL CHARGES',['δ+ and δ−'],PK],28:['BIGGER DIFFERENCE',['More ionic'],OR],29:['A RANGE',['Not a hard line'],GD],
 30:['NOW YOU KNOW',['Ionic swaps, covalent shares'],GR],31:['NOW YOU KNOW',['Chemical bonds'],GR]};
 const map={18:6,19:7,20:8,21:9};const k=map[i]!==undefined?map[i]:Math.max(0,i);return T[k];}
// ---- atoms ----
function eDot(x,y,a=1,col=EC,r=7){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.restore();}
// shells: array of electron counts; hl: highlight outer shell; skip: electrons removed from outer shell; add: extra electron positions
function atom(x,y,sym,shells,col,a=1,o={}){if(a<=0.01)return;const R0=o.r0||36,dR=o.dr||26,s=o.s||1;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.scale(s,s);
 const n=shells.length;
 for(let k=0;k<n;k++){const R=R0+dR*(k+1);const outer=k===n-1;ctx.strokeStyle=outer&&o.hl?EC:'rgba(169,196,203,.45)';ctx.lineWidth=outer&&o.hl?3:2;if(outer&&o.hl){ctx.shadowColor=EC;ctx.shadowBlur=14*o.hl;}ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.stroke();ctx.shadowBlur=0;
  const cnt=shells[k];const rot=(o.spin||0)*(k+1)*0.3;for(let e=0;e<cnt;e++){const g=rot+e/Math.max(cnt,1)*Math.PI*2-Math.PI/2;eDot(Math.cos(g)*R,Math.sin(g)*R,outer&&o.fade?1-o.fade:1,outer&&o.hl?EC:'#CFE3E7',outer?7:5);}}
 ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=18;ctx.beginPath();ctx.arc(0,0,R0,0,7);ctx.fill();ctx.shadowBlur=0;ftext(sym,0,2,o.fs||28,900,'#06141A','center',0,R0*1.8);
 if(o.charge){text(o.charge,R0+dR*n-6,-(R0+dR*n)+6,34,900,o.chCol||WH,'center',5);}
 ctx.restore();}
function shellR(shells,o={}){return (o.r0||36)+(o.dr||26)*shells.length;}
function bar(x,y,w,h,col,a=1){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=col;rr(x,y,w,h,6);ctx.fill();ctx.restore();}
// simple bond diagram: two atoms with a shared pair offset by s (-1 toward A, +1 toward B)
function pairBond(x,y,symA,symB,colA,colB,sh,a=1,r=44,gap=96){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;
 const xa=x-gap/2,xb=x+gap/2;
 const cx=x+sh*gap*0.32;ctx.fillStyle='rgba(253,230,138,.18)';ctx.beginPath();ctx.ellipse(cx,y,38+10*Math.abs(sh),30,0,0,7);ctx.fill();
 [[xa,symA,colA],[xb,symB,colB]].forEach(([xx,s,c])=>{ctx.fillStyle=c+'55';ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=14;ctx.beginPath();ctx.arc(xx,y,r,0,7);ctx.fill();ctx.stroke();ctx.shadowBlur=0;ftext(s,xx,y+2,30,900,WH,'center',4,r*1.7);});
 eDot(cx,y-11,1);eDot(cx,y+11,1);ctx.restore();}
// ---- intro ----
function introView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 if(tv<2.6){atom(-160,0,'Na',[2,8,1],OR,ph(tv,0.1,0.4),{s:0.8,spin:tv});atom(160,0,'Cl',[2,8,7],GR,ph(tv,0.3,0.6),{s:0.8,spin:tv});
  ctx.save();ctx.globalAlpha*=ph(tv,1.0,1.3);text('?',0,0,90,900,GD,'center',8);ctx.restore();ctx.restore();return;}
 const t=Math.max(2.6,LS(0));atom(0,-10,'Ne',[2,8],GR,ph(tv,2.6,3.0),{hl:tv>=WT(0,3)?1:0,spin:tv*0.6,s:1.15});
 if(tv>=WT(0,3)&&tv<LS(1)){ctx.save();ctx.globalAlpha*=win(tv,WT(0,3),LS(1),0.3);chip(0,-185,'a full outer shell is stable',GR,1,0,46,24);ctx.restore();}
 if(tv>=WT(1,2)){ctx.save();ctx.globalAlpha*=ph(tv,WT(1,2),WT(1,2)+0.3);chip(-150,180,'share',BL,1,150,46,26);ctx.restore();}
 if(tv>=WT(1,5)){ctx.save();ctx.globalAlpha*=ph(tv,WT(1,5),WT(1,5)+0.3);chip(150,180,'swap',OR,1,150,46,26);ctx.restore();}
 ctx.restore();}
// ---- valence ----
function valView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const v1=1-ph(tv,LS(4)-0.3,LS(4));
 if(v1>0.01){ctx.save();ctx.globalAlpha*=v1;atom(0,-10,'Cl',[2,8,7],GR,ph(tv,LS(2),LS(2)+0.4),{hl:ph(tv,WT(2,1),WT(2,1)+0.4),spin:tv*0.4,s:1.0});
  if(tv>=WT(2,1)){ctx.save();ctx.globalAlpha*=ph(tv,WT(2,1),WT(2,1)+0.3);chip(0,-185,'valence electrons = outer shell',EC,1,0,46,23);ctx.restore();}
  if(tv>=LS(3)){ctx.save();ctx.globalAlpha*=ph(tv,LS(3),LS(3)+0.3);chip(0,180,'they do the bonding',EC,1,0,44,24);ctx.restore();}
  ctx.restore();}
 const v2=ph(tv,LS(4)-0.3,LS(4));
 if(v2>0.01){ctx.save();ctx.globalAlpha*=v2;
  atom(-200,-20,'H',[1],BL,ph(tv,LS(4),LS(4)+0.3),{hl:1,s:0.95,spin:tv*0.5});arrow(-130,-20,-70,-20,WH,ph(tv,WT(4,2),WT(4,2)+0.3),5);
  atom(0,-20,'He',[2],BL,ph(tv,WT(4,5),WT(4,5)+0.3),{hl:1,s:0.95,spin:tv*0.5});
  ctx.save();ctx.globalAlpha*=ph(tv,WT(4,2),WT(4,2)+0.3);text('wants 2',-100,80,24,900,BL,'center',4);ctx.restore();
  atom(195,-20,'Ne',[2,8],GR,ph(tv,LS(5),LS(5)+0.3),{hl:1,s:0.8,spin:tv*0.5});
  ctx.save();ctx.globalAlpha*=ph(tv,WT(5,3),WT(5,3)+0.3);text('8 = octet',195,92,24,900,GR,'center',4);ctx.restore();
  if(tv>=LS(5)){ctx.save();ctx.globalAlpha*=ph(tv,LS(5),LS(5)+0.3);chip(0,180,'most atoms want 8 outer electrons',GR,1,0,44,23);ctx.restore();}
  ctx.restore();}
 ctx.restore();}
// ---- chorus ----
function panel(x,y,title,col,on,a=1){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a*(0.45+0.55*on);ctx.fillStyle='rgba(6,20,26,.85)';ctx.strokeStyle=col;ctx.lineWidth=3+2*on;if(on>0.5){ctx.shadowColor=col;ctx.shadowBlur=20;}rr(x-145,y-150,290,300,22);ctx.fill();ctx.stroke();ctx.shadowBlur=0;ftext(title,x,y-118,26,900,col,'center',4,260);ctx.restore();}
function chorusView(tv,A,c){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const t1=WT(c,0),t2=WT(c,2);const onL=ph(tv,t1,t1+0.3),onR=ph(tv,t2,t2+0.3);
 panel(-155,-10,'IONIC: swap',OR,onL);panel(155,-10,'COVALENT: share',BL,onR);
 // ionic mini: electron hops
 const k=((tv-t1)%2.4)/2.4;const hop=tv<t1?0:ease(clamp((k-0.2)/0.4));
 ctx.save();ctx.globalAlpha*=0.45+0.55*onL;ctx.fillStyle=OR+'55';ctx.strokeStyle=OR;ctx.lineWidth=3;ctx.beginPath();ctx.arc(-215,0,34,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=GR+'55';ctx.strokeStyle=GR;ctx.beginPath();ctx.arc(-95,0,40,0,7);ctx.fill();ctx.stroke();
 text('Na',-215,2,24,900,WH,'center',3);text('Cl',-95,2,24,900,WH,'center',3);eDot(L(-182,-128,hop),-30-Math.sin(hop*Math.PI)*40,1);
 if(hop>0.95){text('+',-215,-50,30,900,OR,'center',4);text('−',-95,-56,30,900,GR,'center',4);}ctx.restore();
 ctx.save();ctx.globalAlpha*=0.45+0.55*onR;pairBond(155,0,'H','H',BL,BL,0,1,36,72);ctx.restore();
 if(c+1<LN.length&&tv>=LS(c+1)){ctx.save();ctx.globalAlpha*=ph(tv,LS(c+1),LS(c+1)+0.3);chip(0,-190,'electronegativity: who pulls harder',GD,1,0,44,22);ctx.restore();}
 if(c+2<LN.length&&tv>=WT(c+2,4)){ctx.save();ctx.globalAlpha*=ph(tv,WT(c+2,4),WT(c+2,4)+0.3);chip(-155,95,'ions',OR,1,0,40,24);ctx.restore();}
 if(c+2<LN.length&&tv>=WT(c+2,9)){ctx.save();ctx.globalAlpha*=ph(tv,WT(c+2,9),WT(c+2,9)+0.3);chip(155,95,'shared pair',BL,1,0,40,24);ctx.restore();}
 if(c+3<LN.length&&tv>=LS(c+3)){ctx.save();ctx.globalAlpha*=ph(tv,LS(c+3),LS(c+3)+0.3);chip(0,190,'salt, water, DNA: bonds everywhere',GR,1,0,42,22);ctx.restore();}
 ctx.restore();}
// ---- ionic ----
function ionicView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const tm=WT(10,5)-0.3;const k=ph(tv,tm,tm+0.9);const done=k>=0.99;const att=ph(tv,LS(12),LS(12)+1.0);
 const salt=ph(tv,LS(13)-0.2,LS(13)+0.3);
 if(salt<0.99){ctx.save();ctx.globalAlpha*=1-salt;
  const xa=L(-165,-120,att),xb=L(165,125,att);const o={s:0.72};
  atom(xa,-10,tv>=tm+0.9?'Na⁺':'Na',[2,8,done?0:1],OR,1,Object.assign({spin:tv*0.4,fade:k},o));
  atom(xb,-10,tv>=tm+0.9?'Cl⁻':'Cl',[2,8,done?8:7],GR,1,Object.assign({spin:tv*0.4,hl:done?1:0},o));
  if(k>0.01&&k<0.99){const r=(36+26*3)*0.72;eDot(L(xa+r,xb-(36+26*3)*0.72,k),-10-Math.sin(k*Math.PI)*80,1,EC,9);}
  if(tv>=WT(11,1)){ctx.save();ctx.globalAlpha*=ph(tv,WT(11,1),WT(11,1)+0.3);text('metal: gives',xa,-140,24,900,OR,'center',4);ctx.restore();}
  if(tv>=WT(11,6)){ctx.save();ctx.globalAlpha*=ph(tv,WT(11,6),WT(11,6)+0.3);text('nonmetal: takes',xb,-140,24,900,GR,'center',4);ctx.restore();}
  if(tv<LS(11)){ctx.save();ctx.globalAlpha*=ph(tv,LS(10),LS(10)+0.3);chip(0,-190,'ionic bond: electrons move',OR,1,0,46,24);ctx.restore();}
  if(tv>=LS(12)){ctx.save();ctx.globalAlpha*=ph(tv,LS(12),LS(12)+0.3);chip(0,165,'opposite charges attract',OR,1,0,44,24);ctx.restore();}
  ctx.restore();}
 if(salt>0.01){ctx.save();ctx.globalAlpha*=salt;
  for(let r=0;r<4;r++)for(let c=0;c<6;c++){const na=(r+c)%2===0;const x=-175+c*70,y=-110+r*70;ctx.fillStyle=na?OR:GR;ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(x,y,na?18:26,0,7);ctx.fill();ctx.shadowBlur=0;text(na?'Na⁺':'Cl⁻',x,y+1,na?13:15,900,'#06141A');}
  const p=popS(tv,WT(13,5));ctx.save();ctx.translate(0,-190);ctx.scale(p,p);chip(0,0,'NaCl = table salt',OR,1,0,48,26);ctx.restore();
  ctx.save();ctx.globalAlpha*=ph(tv,WT(13,5),WT(13,5)+0.3);chip(0,190,'a lattice of Na⁺ and Cl⁻ ions',OR,1,0,42,22);ctx.restore();
  ctx.restore();}
 ctx.restore();}
// ---- covalent ----
function covView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const s1=1-ph(tv,LS(16)-0.3,LS(16));
 if(s1>0.01){ctx.save();ctx.globalAlpha*=s1;const k=ph(tv,LS(14),LS(14)+1.2);
  pairBond(0,-10,'Cl','Cl',GR,GR,0,1,62,L(260,124,k));
  ctx.save();ctx.globalAlpha*=ph(tv,LS(14),LS(14)+0.3);chip(0,-190,'covalent bond: a shared pair',BL,1,0,46,24);ctx.restore();
  if(tv>=LS(15)){ctx.save();ctx.globalAlpha*=ph(tv,LS(15),LS(15)+0.3);chip(0,170,'usually between two nonmetals',BL,1,0,44,23);ctx.restore();}
  ctx.restore();}
 const s2=ph(tv,LS(16)-0.3,LS(16));
 if(s2>0.01){ctx.save();ctx.globalAlpha*=s2;
  pairBond(-150,-10,'H','H',BL,BL,0,ph(tv,LS(16),LS(16)+0.3),44,90);
  ctx.save();ctx.globalAlpha*=ph(tv,WT(16,4),WT(16,4)+0.3);text('H₂',-150,80,34,900,BL,'center',5);text('H–H',-150,120,26,800,WH,'center',4);ctx.restore();
  pairBond(150,-10,'Cl','Cl',GR,GR,0,ph(tv,LS(17),LS(17)+0.3),50,104);
  ctx.save();ctx.globalAlpha*=ph(tv,LS(17),LS(17)+0.3);text('Cl₂',150,80,34,900,GR,'center',5);text('Cl–Cl',150,120,26,800,WH,'center',4);ctx.restore();
  if(tv>=WT(17,3)){const a=ph(tv,WT(17,3),WT(17,3)+0.3);arrow(110,-80,60,-80,GD,a,5);arrow(190,-80,240,-80,GD,a,5);}
  if(tv>=WT(17,3)){ctx.save();ctx.globalAlpha*=ph(tv,WT(17,3),WT(17,3)+0.3);chip(0,180,'same atoms = equal pull',GD,1,0,44,24);ctx.restore();}
  else{ctx.save();ctx.globalAlpha*=ph(tv,LS(16),LS(16)+0.3);chip(0,180,'two hydrogens share a pair',BL,1,0,44,24);ctx.restore();}
  ctx.restore();}
 ctx.restore();}
// ---- electronegativity and polarity ----
const ENV=[['Na',0.93,OR],['H',2.20,BL],['C',2.55,GY],['Cl',3.16,GR],['O',3.44,RD],['F',3.98,GD]];
function enView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const s1=1-ph(tv,LS(24)-0.3,LS(24));
 if(s1>0.01){ctx.save();ctx.globalAlpha*=s1;
  ENV.forEach(([s,v,col],i)=>{const x=-250+i*100;const h=v*60;const a=ph(tv,LS(22)+i*0.2,LS(22)+i*0.2+0.3);const isF=s==='F'&&tv>=LS(23);
   ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=col+(isF?'':'99');if(isF){ctx.shadowColor=col;ctx.shadowBlur=24;}rr(x-32,130-h,64,h,8);ctx.fill();ctx.shadowBlur=0;
   text(s,x,158,28,900,WH,'center',4);text(v.toFixed(2),x,118-h,20,900,col,'center',4);ctx.restore();});
  ctx.save();ctx.globalAlpha*=ph(tv,LS(22),LS(22)+0.3);chip(0,-205,'electronegativity: pull on shared electrons',GD,1,0,44,21);ctx.restore();
  if(tv>=LS(23)){ctx.save();ctx.globalAlpha*=ph(tv,LS(23),LS(23)+0.3);chip(-150,-130,'fluorine: highest',GD,1,0,40,22);ctx.restore();}
  ctx.save();ctx.globalAlpha*=ph(tv,LS(22),LS(22)+0.3)*0.85;text('Pauling scale',0,192,20,800,GY,'center',3);ctx.restore();
  ctx.restore();}
 const s2=ph(tv,LS(24)-0.3,LS(24))*(1-ph(tv,LS(26)-0.3,LS(26)));
 if(s2>0.01){ctx.save();ctx.globalAlpha*=s2;
  pairBond(0,-90,'H','H',BL,BL,0,ph(tv,LS(24),LS(24)+0.3),42,88);
  ctx.save();ctx.globalAlpha*=ph(tv,WT(24,5),WT(24,5)+0.3);chip(0,-10,'nonpolar: equal sharing',BL,1,0,42,22);ctx.restore();
  const sh=ph(tv,WT(25,3),WT(25,3)+0.8);pairBond(0,95,'H','Cl',BL,GR,0.9*sh,ph(tv,LS(25),LS(25)+0.3),42,100);
  ctx.save();ctx.globalAlpha*=ph(tv,WT(25,5),WT(25,5)+0.3);chip(0,175,'polar: unequal sharing',PK,1,0,42,22);ctx.restore();
  ctx.restore();}
 const s3=ph(tv,LS(26)-0.3,LS(26))*(1-ph(tv,LS(28)-0.3,LS(28)));
 if(s3>0.01){ctx.save();ctx.globalAlpha*=s3;
  pairBond(0,-20,'H','Cl',BL,GR,0.9,1,58,150);
  arrow(-30,-120,90,-120,GD,ph(tv,WT(26,2),WT(26,2)+0.3),6);
  ctx.save();ctx.globalAlpha*=ph(tv,WT(26,7),WT(26,7)+0.3);text('δ−',75,80,46,900,GR,'center',6);ctx.restore();
  ctx.save();ctx.globalAlpha*=ph(tv,WT(27,3),WT(27,3)+0.3);text('δ+',-75,80,46,900,BL,'center',6);ctx.restore();
  ctx.save();ctx.globalAlpha*=ph(tv,LS(26),LS(26)+0.3);chip(0,-190,'chlorine pulls the pair closer',GR,1,0,44,23);ctx.restore();
  if(tv>=LS(27)){ctx.save();ctx.globalAlpha*=ph(tv,LS(27),LS(27)+0.3);chip(0,170,'partial charges: δ+ and δ−',PK,1,0,44,23);ctx.restore();}
  ctx.restore();}
 const s4=ph(tv,LS(28)-0.3,LS(28));
 if(s4>0.01){ctx.save();ctx.globalAlpha*=s4;
  const g=ctx.createLinearGradient(-280,0,280,0);g.addColorStop(0,BL);g.addColorStop(0.5,PK);g.addColorStop(1,OR);ctx.fillStyle=g;rr(-280,-30,560,44,22);ctx.fill();
  text('nonpolar covalent',-210,-88,21,900,BL,'center',4);text('polar covalent',0,-88,21,900,PK,'center',4);text('ionic',220,-88,21,900,OR,'center',4);
  text('small difference',-200,52,19,800,WH,'center',3);text('big difference',200,52,19,800,WH,'center',3);
  const mk=L(-230,230,ph(tv,WT(28,2),WT(28,5)+0.6));ctx.save();ctx.fillStyle=WH;ctx.beginPath();ctx.moveTo(mk,-36);ctx.lineTo(mk-12,-56);ctx.lineTo(mk+12,-56);ctx.closePath();ctx.fill();ctx.restore();
  ctx.save();ctx.globalAlpha*=ph(tv,LS(28),LS(28)+0.3);chip(0,-185,'difference in electronegativity',GD,1,0,44,23);ctx.restore();
  if(tv>=LS(29)){ctx.save();ctx.globalAlpha*=ph(tv,LS(29),LS(29)+0.3);chip(0,140,'no sharp line: it is a range',GD,1,0,44,23);ctx.restore();}
  ctx.restore();}
 ctx.restore();}
function scene(tv){const f=0.4;
 introView(tv,win(tv,-1,LS(2)-0.2,f));
 valView(tv,win(tv,LS(2)-0.2,LS(6)-0.2,f));
 chorusView(tv,win(tv,LS(6)-0.2,LS(10)-0.2,f),6);
 ionicView(tv,win(tv,LS(10)-0.2,LS(14)-0.2,f));
 covView(tv,win(tv,LS(14)-0.2,LS(18)-0.2,f));
 chorusView(tv,win(tv,LS(18)-0.2,LS(22)-0.2,f),18);
 enView(tv,win(tv,LS(22)-0.2,LS(30)-0.2,f));
 chorusView(tv,win(tv,LS(30)-0.2,999,f),30);
 if(tv>=LS(31)){ctx.save();ctx.globalAlpha*=ph(tv,LS(31),LS(31)+0.3);chip(0,190,'now you know the bonds',GR,1,0,42,22);ctx.restore();}}
