// ===== Genetics Part 2: Mendel and Punnett Squares =====
const HOOK=['PREDICT THE BABY','PUNNETT SQUARES','in under 3 minutes',GR];
const NEXT='Next up: Natural Selection';
const SRC=['Sources: OpenStax Biology 2e, Ch. 12','OpenStax Concepts of Biology, Ch. 8'];
const PP='#B07CFF',WF='#F3F4F6';
const STG=[['1','Alleles',BL],['2','Law 1: 3:1',PU],['3','Law 2: 9:3:3:1',GD]];
function stageNow(tv){const i=lineAt(tv);if(i>=2&&i<=5)return 0;if(i>=10&&i<=15)return 1;if(i>=16&&i<=19)return 2;return -1;}
function info(tv){const i=lineAt(tv);
 const T={0:['MENDEL',['Grew thousands of pea plants'],GR],1:['HEREDITY',['How traits are passed on'],GR],2:['ALLELES',['One from each parent'],BL],3:['DOMINANT',['Capital A masks small a'],PU],4:['HOMOZYGOUS',['Both the same: AA or aa'],BL],5:['HETEROZYGOUS',['One of each: Aa'],TL],
 6:['GENO vs PHENO',['Letters vs the look'],TL],7:['PUNNETT SQUARE',['Predicts the ratio'],GD],8:['HYBRID CROSS',['Aa x Aa gives 3:1'],PU],9:["MENDEL'S LAWS",['Segregate and assort'],GR],
 10:['LAW 1',['Segregation: alleles separate'],PU],11:['GAMETES',['Each gets one allele'],PU],12:['Aa x Aa',['Hybrid crossed with hybrid'],GD],13:['THE SQUARE',['AA, Aa, Aa, aa'],GD],14:['GENOTYPES',['1 : 2 : 1'],TL],15:['PHENOTYPES',['3 : 1 purple to white'],PU],
 16:['LAW 2',['Independent assortment'],GD],17:['ASSORTMENT',['Genes sort on their own'],GD],18:['TWO TRAITS',['16 boxes, 4 by 4'],GD],19:['9 : 3 : 3 : 1',['The two-trait ratio'],GD],
 24:['TEST CROSS',['Cross it with aa'],OR],25:['ALL DOMINANT',['The parent was AA'],PU],26:['HALF RECESSIVE',['The parent was Aa'],WH],27:['1 : 1 RATIO',['Reveals a hidden allele'],OR],28:['NOW YOU KNOW',['Punnett squares predict'],GR]};
 const map={20:6,21:7,22:8,23:9,29:28};const k=map[i]!==undefined?map[i]:Math.max(0,i);return T[k];}
// ---- drawing parts ----
function flower(x,y,col,a=1,s=1,stem=true){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.scale(s,s);
 if(stem){ctx.strokeStyle='#3FA35B';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,8);ctx.quadraticCurveTo(6,40,0,62);ctx.stroke();ctx.fillStyle='#3FA35B';ctx.beginPath();ctx.ellipse(10,42,12,6,0.5,0,7);ctx.fill();}
 ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=12;for(let i=0;i<5;i++){const g=i/5*Math.PI*2-Math.PI/2;ctx.beginPath();ctx.arc(Math.cos(g)*13,Math.sin(g)*13,11,0,7);ctx.fill();}ctx.shadowBlur=0;ctx.fillStyle=GD;ctx.beginPath();ctx.arc(0,0,7,0,7);ctx.fill();ctx.restore();}
function al(x,y,ch,a=1,s=40,glow=0){if(a<=0.01)return;const dom=ch===ch.toUpperCase();const c=dom?PP:GY;ctx.save();ctx.globalAlpha*=a;ctx.shadowColor=c;ctx.shadowBlur=6+24*glow;ctx.fillStyle=dom?'rgba(176,124,255,.30)':'rgba(169,196,203,.22)';ctx.strokeStyle=c;ctx.lineWidth=3;rr(x-s/2,y-s/2,s,s,s*0.22);ctx.fill();ctx.stroke();ctx.shadowBlur=0;text(ch,x,y+2,s*0.68,900,WH);ctx.restore();}
function geno(x,y,g,a=1,s=40,glow=0){for(let i=0;i<g.length;i++)al(x+(i-(g.length-1)/2)*(s+6),y,g[i],a,s,glow);}
function pea(x,y,yel,round,a=1,r=12){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;const c=yel?'#FACC15':'#4ADE80';ctx.fillStyle=c;ctx.shadowColor=c;ctx.shadowBlur=8;ctx.beginPath();for(let i=0;i<=24;i++){const g=i/24*Math.PI*2;const rr2=round?r:r*(0.86+0.14*Math.sin(g*5));ctx.lineTo(x+Math.cos(g)*rr2,y+Math.sin(g)*rr2);}ctx.closePath();ctx.fill();ctx.restore();}
function boxIn(tv,t0){return ph(tv,t0,t0+0.3);}
// ---- garden ----
function gardenView(tv,A,counter){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 for(let r=0;r<3;r++)for(let c=0;c<5;c++){const i=r*5+c;const w=(i*7)%4===3;const x=-240+c*120+(r%2)*30,y=-150+r*120;const sw=Math.sin(tv*2+i)*0.06;ctx.save();ctx.translate(x,y);ctx.rotate(sw);flower(0,0,w?WF:PP,ph(tv,0.2+i*0.08,0.6+i*0.08),1.05);ctx.restore();}
 if(counter&&tv>=WT(0,3)){const p=popS(tv,WT(0,3));ctx.save();ctx.translate(0,215);ctx.scale(p,p);chip(0,0,'Mendel grew about 30,000 pea plants',GR,ph(tv,WT(0,3),WT(0,3)+0.3),0,46,24);ctx.restore();}
 if(counter&&tv>=WT(1,5)&&tv<LS(2)){ctx.save();ctx.globalAlpha*=ph(tv,WT(1,5),WT(1,5)+0.3);chip(0,-225,'the laws of inheritance',GD,1,0,42,22);ctx.restore();}
 ctx.restore();}
// ---- vocabulary ----
function chromo(x,y,h,col,a=1){ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=col+'55';ctx.strokeStyle=col;ctx.lineWidth=4;rr(x-22,y-h/2,44,h,22);ctx.fill();ctx.stroke();ctx.restore();}
function vocabView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const v1=1-ph(tv,LS(4)-0.5,LS(4));
 if(v1>0.01){ctx.save();ctx.globalAlpha*=v1;
  chromo(-130,0,280,BL,ph(tv,LS(2),LS(2)+0.4));chromo(130,0,280,PK,ph(tv,WT(2,5),WT(2,5)+0.4));
  const ta=WT(2,4);ctx.save();ctx.globalAlpha*=ph(tv,ta,ta+0.3);ctx.fillStyle=GD;ctx.fillRect(-152,-30,44,20);ctx.restore();ctx.save();ctx.globalAlpha*=ph(tv,WT(2,5),WT(2,5)+0.4);ctx.fillStyle=GD;ctx.fillRect(108,-30,44,20);ctx.restore();
  al(-130,60,'A',ph(tv,WT(3,0),WT(3,0)+0.3),48,tv>=WT(3,2)?0.5:0);al(130,60,'a',ph(tv,WT(3,4),WT(3,4)+0.3),48);
  ctx.save();ctx.globalAlpha*=ph(tv,LS(2),LS(2)+0.4);text('from parent 1',-130,-170,20,800,BL,'center',4);ctx.restore();ctx.save();ctx.globalAlpha*=ph(tv,WT(2,5),WT(2,5)+0.4);text('from parent 2',130,-170,20,800,PK,'center',4);ctx.restore();
  if(tv>=ta&&tv<LS(3)){ctx.save();ctx.globalAlpha*=win(tv,ta,LS(3),0.3);chip(0,200,'allele = one version of a gene',GD,1,0,44,22);ctx.restore();}
  if(tv>=WT(3,2)){ctx.save();ctx.globalAlpha*=ph(tv,WT(3,2),WT(3,2)+0.3);chip(-200,170,'A = dominant',PP,1,0,44,24);ctx.restore();}
  if(tv>=WT(3,5)){ctx.save();ctx.globalAlpha*=ph(tv,WT(3,5),WT(3,5)+0.3);chip(200,170,'a = recessive',GY,1,0,44,24);ctx.restore();}
  ctx.restore();}
 const v2=ph(tv,LS(4)-0.4,LS(4));
 if(v2>0.01){ctx.save();ctx.globalAlpha*=v2;
  const cards=[[-215,'AA','homozygous',BL,WT(4,5),PP],[0,'aa','homozygous',BL,WT(4,7),WF],[215,'Aa','heterozygous',TL,WT(5,5),PP]];
  cards.forEach(([x,g,lab,col,t,fc])=>{if(tv<t-0.3)return;const k=ph(tv,t-0.3,t);const p=popS(tv,t);ctx.save();ctx.globalAlpha*=k;ctx.translate(x,0);ctx.scale(p,p);ctx.fillStyle='rgba(6,20,26,.85)';ctx.strokeStyle=col;ctx.lineWidth=4;ctx.shadowColor=col;ctx.shadowBlur=16;rr(-95,-150,190,300,28);ctx.fill();ctx.stroke();ctx.shadowBlur=0;geno(0,-80,g,1,52);flower(0,10,fc,1,1.2);text(lab,0,120,21,900,col,'center',4);ctx.restore();});
  if(tv>=LS(4)){ctx.save();ctx.globalAlpha*=win(tv,LS(4),LS(5),0.3);chip(0,205,'homozygous = two of the same',BL,1,0,44,22);ctx.restore();}
  if(tv>=LS(5)){ctx.save();ctx.globalAlpha*=ph(tv,LS(5),LS(5)+0.3);chip(0,205,'heterozygous = one of each, looks dominant',TL,1,0,44,20);ctx.restore();}
  ctx.restore();}
 ctx.restore();}
// ---- Punnett 2x2 ----
function punnett(tv,cx0,cy0,cs,tf,hdrA){const P=[['A','A'],['A','a'],['a','A'],['a','a']];const G=['AA','Aa','Aa','aa'];
 const k0=hdrA;ctx.save();ctx.globalAlpha*=k0;['A','a'].forEach((c,i)=>{al(cx0+(i-0.5)*cs,cy0-cs-cs*0.38,c,1,cs*0.42);al(cx0-cs-cs*0.38,cy0+(i-0.5)*cs,c,1,cs*0.42);});
 ctx.strokeStyle=GD;ctx.lineWidth=4;rr(cx0-cs,cy0-cs,cs*2,cs*2,14);ctx.stroke();ctx.beginPath();ctx.moveTo(cx0,cy0-cs);ctx.lineTo(cx0,cy0+cs);ctx.moveTo(cx0-cs,cy0);ctx.lineTo(cx0+cs,cy0);ctx.stroke();ctx.restore();
 for(let i=0;i<4;i++){const t=tf[i];if(tv<t)continue;const r=i>>1,c=i&1;const x=cx0+(c-0.5)*cs,y=cy0+(r-0.5)*cs;const p=popS(tv,t);ctx.save();ctx.globalAlpha*=ph(tv,t,t+0.25);ctx.translate(x,y);ctx.scale(p,p);geno(0,-cs*0.16,G[i],1,cs*0.3);flower(0,cs*0.22,G[i]==='aa'?WF:PP,1,cs*0.0062,false);ctx.restore();}}
// ---- chorus ----
function chorusView(tv,A,c){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const tg=WT(c,0),tp=WT(c,4);
 ctx.save();ctx.globalAlpha*=ph(tv,tg-0.2,tg+0.2);geno(-170,-120,'Aa',1,62,tv>=tg&&tv<tp?0.5:0);text('GENOTYPE',-170,-195,26,900,TL,'center',5);text('the letters',-170,-55,22,800,WH,'center',4);ctx.restore();
 if(tv>=tp){ctx.save();ctx.globalAlpha*=ph(tv,tp-0.1,tp+0.3);flower(170,-135,PP,1,1.5);text('PHENOTYPE',170,-195,26,900,PU,'center',5);text('the look',170,-26,22,800,WH,'center',4);ctx.restore();}
 const tq=WT(c+1,0);if(tv>=tq-0.3){const a=ph(tv,tq-0.3,tq+0.2);ctx.save();ctx.globalAlpha*=a;punnett(tv,-110,120,84,[tq,tq+0.15,tq+0.3,tq+0.45],1);ctx.restore();}
 const t3=WT(c+2,3);if(tv>=WT(c+2,0)){ctx.save();ctx.globalAlpha*=ph(tv,WT(c+2,0),WT(c+2,0)+0.3);text('Aa x Aa',170,60,34,900,GD,'center',6);ctx.restore();}
 if(tv>=t3){const p=popS(tv,t3);ctx.save();ctx.translate(170,118);ctx.scale(p,p);ctx.globalAlpha*=ph(tv,t3,t3+0.3);text('3 : 1',0,0,56,900,PU,'center',7);ctx.restore();ctx.save();ctx.globalAlpha*=ph(tv,t3,t3+0.3);text('purple : white',170,162,20,800,WH,'center',4);ctx.restore();}
 const r=c+3;[['Segregate',PU,WT(r,0)],['Assort',GD,WT(r,1)]].forEach(([s,col,t],i)=>{if(tv<t)return;const p=popS(tv,t);ctx.save();ctx.translate(170,208+i*0);ctx.translate(i?75:-75,0);ctx.scale(p,p);chip(0,0,s,col,ph(tv,t,t+0.25),0,44,22);ctx.restore();});
 ctx.restore();}
// ---- Law 1 ----
function law1View(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const tS=WT(10,6),t12=LS(12);
 // parent + gametes (lines 10-11)
 const g1=1-ph(tv,t12-0.2,t12+0.6);
 if(g1>0.01){ctx.save();ctx.globalAlpha*=g1;chip(0,-215,'Law of Segregation',PU,ph(tv,LS(10),LS(10)+0.3),0,46,26);
  text('parent',0,-172,22,800,WH,'center',4);ctx.save();ctx.strokeStyle=PU;ctx.lineWidth=4;ctx.fillStyle='rgba(176,124,255,.12)';ctx.beginPath();ctx.arc(0,-60,95,0,7);ctx.fill();ctx.stroke();ctx.restore();
  const k=ph(tv,tS,tS+0.9);al(L(-26,-190,k),L(-60,95,k),'A',1,60);al(L(26,190,k),L(-60,95,k),'a',1,60);
  if(k>0.01){ctx.save();ctx.globalAlpha*=k;[-190,190].forEach(x=>{ctx.strokeStyle=GD;ctx.lineWidth=3;ctx.setLineDash([7,6]);ctx.beginPath();ctx.arc(x,95,52,0,7);ctx.stroke();ctx.setLineDash([]);});text('gamete',-190,165,22,800,GD,'center',4);text('gamete',190,165,22,800,GD,'center',4);ctx.restore();}
  if(tv>=WT(11,1)){ctx.save();ctx.globalAlpha*=ph(tv,WT(11,1),WT(11,1)+0.3);chip(0,205,'each gamete gets ONE allele',GD,1,0,42,22);ctx.restore();}
  ctx.restore();}
 const g2=ph(tv,t12-0.2,t12+0.4);
 if(g2>0.01){ctx.save();ctx.globalAlpha*=g2;
  const t13=[WT(13,0),WT(13,3),WT(13,3)+0.25,WT(13,5)];
  ctx.save();const p=popS(tv,t12);ctx.translate(0,-212);ctx.scale(p,p);text('Aa  x  Aa',0,0,40,900,GD,'center',6);ctx.restore();
  punnett(tv,20,10,118,[t13[0],t13[1],t13[2],t13[3]],ph(tv,WT(12,3),WT(12,3)+0.4));
  if(tv>=WT(14,1)){const p=popS(tv,WT(14,1));ctx.save();ctx.translate(-150,200);ctx.scale(p,p);chip(0,0,'1 : 2 : 1  genotype',TL,ph(tv,WT(14,1),WT(14,1)+0.3),0,50,26);ctx.restore();}
  if(tv>=LS(15)){const p=popS(tv,LS(15));ctx.save();ctx.translate(150,200);ctx.scale(p,p);chip(0,0,'3 : 1  phenotype',PU,ph(tv,LS(15),LS(15)+0.3),0,50,26);ctx.restore();}
  if(tv>=LS(15)){const gl=0.5+0.5*Math.sin(tv*7);ctx.save();ctx.globalAlpha*=0.5*gl*ph(tv,LS(15),LS(15)+0.3);ctx.strokeStyle=PP;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(20-118,10-118);ctx.lineTo(20+118,10-118);ctx.lineTo(20+118,10);ctx.lineTo(20,10);ctx.lineTo(20,10+118);ctx.lineTo(20-118,10+118);ctx.closePath();ctx.stroke();ctx.restore();}
  ctx.restore();}
 ctx.restore();}
// ---- Law 2 ----
const GM=['RY','Ry','rY','ry'];
function law2View(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const p0=1-ph(tv,LS(18)-0.3,LS(18)+0.3);
 if(p0>0.01){ctx.save();ctx.globalAlpha*=p0;chip(0,-215,'Law of Independent Assortment',GD,ph(tv,LS(16),LS(16)+0.3),0,46,24);
  if(tv>=WT(16,5)){ctx.save();ctx.globalAlpha*=ph(tv,WT(16,5),WT(16,5)+0.3);pea(-225,-120,true,true,1,18);pea(-180,-120,true,false,1,18);text('R round,  r wrinkled',-145,-120,22,800,WH,'left',4);ctx.restore();}
  if(tv>=WT(16,7)){ctx.save();ctx.globalAlpha*=ph(tv,WT(16,7),WT(16,7)+0.3);pea(-225,-60,true,true,1,18);pea(-180,-60,false,true,1,18);text('Y yellow,  y green',-145,-60,22,800,WH,'left',4);ctx.restore();}
  if(tv>=LS(17)){ctx.save();ctx.globalAlpha*=ph(tv,LS(17),LS(17)+0.3);geno(0,25,'RrYy',1,44);text('parent',150,25,20,800,WH,'left',4);ctx.restore();
   GM.forEach((g,i)=>{const t=WT(17,1+i*2);if(tv<t)return;const p=popS(tv,t);ctx.save();ctx.translate(-225+i*150,130);ctx.scale(p,p);ctx.globalAlpha*=ph(tv,t,t+0.3);ctx.strokeStyle=GD;ctx.lineWidth=3;ctx.setLineDash([7,6]);ctx.beginPath();ctx.arc(0,0,48,0,7);ctx.stroke();ctx.setLineDash([]);geno(0,0,g,1,34);ctx.restore();});
   if(tv>=WT(17,1)){ctx.save();ctx.globalAlpha*=ph(tv,WT(17,1),WT(17,1)+0.3);text('4 kinds of gametes, equally likely',0,210,22,800,GD,'center',4);ctx.restore();}}
  ctx.restore();}
 const p1=ph(tv,LS(18)-0.3,LS(18)+0.3);
 if(p1>0.01){ctx.save();ctx.globalAlpha*=p1;const cs=60,x0=40-2*cs,y0=-115;
  GM.forEach((g,i)=>{text(g,x0+(i+0.5)*cs,y0-22,20,900,GD,'center',4);text(g,x0-34,y0+(i+0.5)*cs,20,900,GD,'center',4);});
  const tA=LS(18),tB=LE(18);const T19=[WT(19,0),WT(19,1),WT(19,2),WT(19,3)];
  for(let r=0;r<4;r++)for(let c=0;c<4;c++){const n=r*4+c;const t=L(tA,tB,n/15);const a=GM[r],b=GM[c];const R=(a[0]+b[0]).includes('R'),Y=(a[1]+b[1]).includes('Y');const grp=R&&Y?0:R?1:Y?2:3;const gc=[GD,GR,OR,BL][grp];const on=tv>=T19[grp];
   const x=x0+c*cs,y=y0+r*cs;const k=ph(tv,t,t+0.25);ctx.save();ctx.globalAlpha*=k;ctx.fillStyle=on?gc+'55':'rgba(14,59,68,.85)';ctx.strokeStyle=on?gc:'rgba(125,211,252,.4)';ctx.lineWidth=2;if(on){ctx.shadowColor=gc;ctx.shadowBlur=12;}rr(x+2,y+2,cs-4,cs-4,8);ctx.fill();ctx.stroke();ctx.shadowBlur=0;pea(x+cs/2,y+cs/2-6,Y,R,1,12);
    const gt=[a[0],b[0]].sort().join('')+[a[1],b[1]].sort().join('');text(gt,x+cs/2,y+cs-12,12,800,WH,'center',3);ctx.restore();}
  ctx.save();ctx.globalAlpha*=ph(tv,tA,tA+0.3);ctx.strokeStyle=GD;ctx.lineWidth=4;rr(x0,y0,cs*4,cs*4,10);ctx.stroke();ctx.restore();
  if(tv>=T19[0]){const lab=[['9',GD,'round yellow'],['3',GR,'round green'],['3',OR,'wrinkled yellow'],['1',BL,'wrinkled green']];lab.forEach(([n,c,s],i)=>{if(tv<T19[i])return;const p=popS(tv,T19[i]);ctx.save();ctx.translate(-225+i*150,158);ctx.scale(p,p);ctx.globalAlpha*=ph(tv,T19[i],T19[i]+0.25);text(n,0,0,46,900,c,'center',6);text(s,0,34,16,800,WH,'center',3);ctx.restore();});}
  if(tv>=WT(19,4)){ctx.save();ctx.globalAlpha*=ph(tv,WT(19,4),WT(19,4)+0.4)*0.95;text('when the genes are on different chromosomes (or far apart)',0,222,16,700,'#BFE4EA','center',3);ctx.restore();}
  ctx.restore();}
 ctx.restore();}
// ---- test cross ----
function testView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
  flower(-180,-150,PP,1,1.2);text('A ?',-180,-55,34,900,PP,'center',6);text('unknown',-180,-20,18,800,WH,'center',3);
 text('x',0,-110,40,900,WH,'center',5);
 const tr=WT(24,4);flower(180,-150,WF,ph(tv,tr,tr+0.3),1.2);if(tv>=tr){ctx.save();ctx.globalAlpha*=ph(tv,tr,tr+0.3);text('aa',180,-55,34,900,GY,'center',6);text('double recessive',180,-20,18,800,WH,'center',3);ctx.restore();}
 const t1=WT(25,4),t2=WT(26,1);const half=tv>=t2;
 for(let i=0;i<4;i++){const x=-195+i*130;const w=half&&i>=2;const t=t1+i*0.1;if(tv<t)continue;const p=popS(tv,half&&i>=2?t2:t);ctx.save();ctx.translate(x,40);ctx.scale(p,p);flower(0,0,w?WF:PP,ph(tv,t,t+0.3),1.05);ctx.restore();ctx.save();ctx.globalAlpha*=ph(tv,t,t+0.3);text(w?'aa':'Aa',x,140,26,900,w?GY:PP,'center',5);ctx.restore();}
 if(tv>=t1&&tv<t2){ctx.save();ctx.globalAlpha*=win(tv,t1,t2,0.3);chip(0,192,'all dominant: the parent was AA',PU,1,0,44,22);ctx.restore();}
 if(tv>=t2&&tv<LS(27)){ctx.save();ctx.globalAlpha*=win(tv,t2,LS(27),0.3);chip(0,192,'half recessive: the parent was Aa',WH,1,0,44,22);ctx.restore();}
 if(tv>=LS(27)){const p=popS(tv,LS(27));ctx.save();ctx.translate(0,192);ctx.scale(p,p);chip(0,0,'1 : 1 ratio reveals the hidden a',OR,ph(tv,LS(27),LS(27)+0.3),0,48,24);ctx.restore();}
 ctx.restore();}
function scene(tv){
 gardenView(tv,1-ph(tv,LS(2)-0.6,LS(2)-0.1),true);
 vocabView(tv,win(tv,LS(2)-0.4,LS(6)-0.4,0.4));
 chorusView(tv,win(tv,LS(6)-0.4,LS(10)-0.3,0.4),6);
 law1View(tv,win(tv,LS(10)-0.3,LS(16)-0.3,0.4));
 law2View(tv,win(tv,LS(16)-0.3,LS(20)-0.4,0.4));
 chorusView(tv,win(tv,LS(20)-0.4,LS(24)-0.3,0.4),20);
 testView(tv,win(tv,LS(24)-0.3,LS(28)-0.4,0.4));
 if(tv>=LS(28)-0.5){const a=ph(tv,LS(28)-0.5,LS(28));gardenView(tv+0,a*(1-ph(tv,LS(29)-0.3,LS(29)+0.2))*1,false);
  if(tv>=LS(29)-0.3){ctx.save();ctx.globalAlpha*=ph(tv,LS(29)-0.3,LS(29)+0.2);punnett(tv,0,10,110,[LS(29),LS(29)+0.12,LS(29)+0.24,LS(29)+0.36],1);chip(0,205,'3 : 1    1 : 2 : 1    9 : 3 : 3 : 1',GD,ph(tv,WT(29,3),WT(29,3)+0.3),0,46,24);ctx.restore();}}
}
