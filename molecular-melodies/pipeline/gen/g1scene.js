// ===== Genetics Part 1: DNA to Protein =====
const HOOK=['DNA TO PROTEIN','IN 3 STEPS','Transcribe, translate, fold',TL];
const NEXT='Next up: Mendel and Punnett Squares';
const SRC=['Sources: NHGRI Genetics Glossary','OpenStax Concepts of Biology, Ch. 9'];
const STG=[['1','Transcription',OR],['2','Translation',GR],['3','Fold',PU]];
const BC={A:OR,T:BL,G:GR,C:PU,U:PK};
function tile(x,y,ch,a=1,glow=0,s=34,col){if(a<=0.01)return;const c=col||BC[ch];ctx.save();ctx.globalAlpha*=a;ctx.shadowColor=c;ctx.shadowBlur=6+28*glow;ctx.fillStyle=glow>0.05?c:c+'40';ctx.strokeStyle=c;ctx.lineWidth=3;rr(x-s/2,y-s/2,s,s,8);ctx.fill();ctx.stroke();ctx.shadowBlur=0;text(ch,x,y+1,s*0.6,900,glow>0.05?'#06141A':WH);ctx.restore();}
function stageNow(tv){const i=lineAt(tv);if(tv<18.4)return -1;if(i>=2&&i<=5)return 0;if((i>=12&&i<=19)||i===24||i===25)return 1;if(i===26||i===27)return 2;return -1;}
function info(tv){const i=lineAt(tv);
 if(tv>=10.6&&tv<18.4)return['IN EUKARYOTES',['Genes live in the nucleus'],BL];
 const T={0:['CENTRAL DOGMA',['DNA to RNA to protein'],TL],1:['GENE FLOW',['How a gene becomes a protein'],TL],2:['DNA',['The master plan stays put'],BL],3:['MESSENGER RNA',['A copy that can leave'],OR],4:['TRANSCRIPTION',['Step 1: copy the gene'],OR],5:['URACIL',['RNA uses U, not T'],PK],
 6:['TWO STEPS',['Transcription, then translation'],GR],7:['THE FLOW',['DNA to mRNA to protein'],GR],8:['CODON',['3 bases = 1 amino acid'],GD],9:['READ, BUILD, FOLD',['How a protein is made'],GR],
 12:['EXIT',['mRNA leaves through a pore'],OR],13:['TRANSLATION',['Step 2: at a ribosome'],GR],14:['RIBOSOME',['Reads 3 bases at a time'],GY],15:['CODONS',['One step in the line'],GD],16:['START CODON',['AUG codes for methionine'],GR],17:['tRNA',['Brings the amino acids'],PK],18:['ANTICODON',['Pairs with the codon'],PK],19:['THE CHAIN',['Amino acids join up'],GR],
 24:['CODON TABLE',['64 codons, 3 say stop'],GD],25:['STOP CODONS',['UAA, UAG, UGA'],RD],26:['FOLDING',['Step 3: the chain folds'],PU],27:['SHAPE = JOB',['Its shape does the work'],PU],28:['NOW YOU KNOW',['DNA to RNA to protein'],TL]};
 const map={10:9,11:9,20:6,21:7,22:8,23:9,29:28};const k=map[i]!==undefined?map[i]:i;return T[k]||T[0];}
// ---- flow row ----
function flowRow(tv,A,y0,sc,lab2,lit,arr,lbl){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;ctx.translate(0,y0);ctx.scale(sc,sc);
 const B=[[-230,'DNA',BL],[0,lab2,OR],[230,'Protein',GR]];
 B.forEach(([x,s,c],i)=>{const on=tv>=lit[i];const p=popS(tv,lit[i]);ctx.save();ctx.translate(x,0);ctx.scale(p,p);ctx.globalAlpha*=on?1:0.35;ctx.fillStyle=on?c+'38':'rgba(6,20,26,.8)';ctx.strokeStyle=c;ctx.lineWidth=4;ctx.shadowColor=c;ctx.shadowBlur=on?26:0;rr(-82,-44,164,88,24);ctx.fill();ctx.stroke();ctx.shadowBlur=0;text(s,0,2,s.length>5?32:38,900,on?WH:c);ctx.restore();});
 [[ -140,-92,arr[0],OR,'Transcription',lbl[0]],[90,138,arr[1],GR,'Translation',lbl[1]]].forEach(([a,b,t,c,s,tl])=>{arrow(a,0,b,0,c,ph(tv,t,t+0.3));if(tl<9e3){const k=ph(tv,tl,tl+0.3);ctx.save();ctx.globalAlpha*=k;const p=popS(tv,tl);ctx.translate((a+b)/2,-74);ctx.scale(p,p);text(s,0,0,24,900,c,'center',5);ctx.restore();}});
 ctx.restore();}
// ---- rotating helix ----
function helix(tv,A,y,len=560,amp=46){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;const n=22;for(let i=0;i<n;i++){const x=-len/2+i*len/(n-1);const g=i*0.55+tv*1.6;const y1=y+Math.sin(g)*amp,y2=y-Math.sin(g)*amp;const front=Math.cos(g)>0;ctx.strokeStyle='rgba(239,255,250,.35)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y1);ctx.lineTo(x,y2);ctx.stroke();
  ctx.fillStyle=front?BL:'#2B6C86';ctx.beginPath();ctx.arc(x,y1,9,0,7);ctx.fill();ctx.fillStyle=front?'#2B6C86':BL;ctx.beginPath();ctx.arc(x,y2,9,0,7);ctx.fill();}ctx.restore();}
// ---- nucleus + transcription ----
const COD='ATGGCTTTCAAA',TMP='TACCGAAAGTTT',MR='AUGGCUUUCAAA';
function nucleusView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 ctx.save();ctx.fillStyle='rgba(125,211,252,.07)';ctx.strokeStyle=BL;ctx.lineWidth=5;ctx.setLineDash([16,10]);ctx.shadowColor=BL;ctx.shadowBlur=14;ctx.beginPath();ctx.ellipse(0,20,305,212,0,0,7);ctx.fill();ctx.stroke();ctx.restore();
 text('NUCLEUS',0,-165,24,900,BL,'center',4);
 const tU=WT(4,3),tB0=WT(4,4),tB1=LE(4)+0.3;const uz=ph(tv,tU,tU+0.8);
 for(let i=0;i<12;i++){const x=-242+i*44;const yc=L(-68,-104,uz);const ty=-14;
  ctx.save();ctx.strokeStyle='rgba(239,255,250,.3)';ctx.lineWidth=3;ctx.globalAlpha*=1-uz;ctx.beginPath();ctx.moveTo(x,yc+17);ctx.lineTo(x,ty-17);ctx.stroke();ctx.restore();
  const gT=tv>=WT(5,4)&&tv<LE(5)+1?0.5+0.5*Math.sin(tv*9):0;
  tile(x,yc,COD[i],1,COD[i]==='T'?gT:0,32);tile(x,ty,TMP[i],1,0,32);
  const tb=L(tB0,tB1,i/11);const k=ph(tv,tb,tb+0.3);
  if(k>0.01){const gu=tv>=WT(5,2)&&tv<LE(5)+1&&MR[i]==='U'?0.5+0.5*Math.sin(tv*9+1):0;ctx.save();ctx.strokeStyle='rgba(251,146,60,.6)';ctx.lineWidth=3;ctx.globalAlpha*=k;ctx.beginPath();ctx.moveTo(x,ty+17);ctx.lineTo(x,L(100,58,k)-17);ctx.stroke();ctx.restore();tile(x,L(100,58,k),MR[i],k,gu,32);}}
 if(tv>=tU){const a=ph(tv,tU,tU+0.4);ctx.save();ctx.globalAlpha*=a;text('DNA',-185,-136,20,900,BL,'left',3);ctx.restore();}
 // polymerase
 if(tv>=tB0-0.4&&tv<tB1+0.8){const k=lin(tv,tB0,tB1);const x=-242+k*484;ctx.save();ctx.globalAlpha*=ph(tv,tB0-0.4,tB0)*(1-ph(tv,tB1+0.2,tB1+0.8));ctx.fillStyle='rgba(245,200,75,.28)';ctx.strokeStyle=GD;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,20,40,70,0,0,7);ctx.fill();ctx.stroke();ctx.restore();ctx.save();ctx.globalAlpha*=ph(tv,tB0-0.4,tB0)*(1-ph(tv,LS(5)-0.3,LS(5)));chip(0,165,'RNA polymerase copies the gene',GD,1,0,38,20);ctx.restore();}
 if(tv>=tB0){ctx.save();ctx.globalAlpha*=ph(tv,tB0,tB0+0.4);text('mRNA',258,100,22,900,OR,'right',4);ctx.restore();}
 if(tv>=WT(2,8)&&tv<LS(4)){ctx.save();ctx.globalAlpha*=win(tv,WT(2,8),LS(4),0.3);chip(0,150,'DNA stays in the nucleus',BL,1,0,44,24);ctx.restore();}
 if(tv>=WT(3,7)&&tv<WT(4,4)){ctx.save();ctx.globalAlpha*=win(tv,WT(3,7),WT(4,4),0.3);chip(0,150,'mRNA = messenger RNA',OR,1,0,44,24);ctx.restore();}
 if(tv>=WT(5,2)){ctx.save();ctx.globalAlpha*=ph(tv,WT(5,2),WT(5,2)+0.3);chip(0,168,'RNA has U (uracil) where DNA has T (thymine)',PK,1,0,42,19);ctx.restore();}
 ctx.restore();}
// ---- chorus ----
function chorusView(tv,A,c){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 flowRow(tv,1,-150,0.88,'mRNA',[WT(c+1,0),WT(c+1,2),WT(c+1,4)],[WT(c+1,1),WT(c+1,3)],[WT(c,0),WT(c,2)]);
 const t3=WT(c+2,0),tc=WT(c+2,3),ta=WT(c+2,5);
 ['A','U','G'].forEach((b,i)=>tile(-190+i*44,20,b,ph(tv,t3+i*0.12,t3+i*0.12+0.3),tv>=tc?0.6:0,40));
 if(tv>=tc){const a=ph(tv,tc,tc+0.3);ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=GD;ctx.lineWidth=4;rr(-222,-12,132,64,14);ctx.stroke();text('1 codon',-146,-38,22,900,GD,'center',4);ctx.restore();}
 arrow(-70,20,30,20,WH,ph(tv,tc+0.2,tc+0.5),5);
 if(tv>=ta){const p=popS(tv,ta);ctx.save();ctx.globalAlpha*=ph(tv,ta,ta+0.3);ctx.translate(90,20);ctx.scale(p,p);ctx.fillStyle=GR;ctx.shadowColor=GR;ctx.shadowBlur=20;ctx.beginPath();ctx.arc(0,0,34,0,7);ctx.fill();ctx.shadowBlur=0;text('Met',0,1,22,900,'#06141A');ctx.restore();ctx.save();ctx.globalAlpha*=ph(tv,ta,ta+0.3);text('1 amino acid',138,20,22,900,GR,'left',4);ctx.restore();}
 const r=c+3;[['READ',BL],['BUILD',GR],['FOLD',PU]].forEach(([s,col],i)=>{const t=WT(r,i*2);if(tv<t)return;const p=popS(tv,t);ctx.save();ctx.translate(-200+i*200,175);ctx.scale(p,p);chip(0,0,s,col,ph(tv,t,t+0.25),150,54,30);ctx.restore();});
 ctx.restore();}
// ---- cell: mRNA leaves the nucleus ----
const PATH=[[-235,30],[-50,30],[40,70],[150,40]];
function along(d){let acc=0;for(let i=0;i<PATH.length-1;i++){const a=PATH[i],b=PATH[i+1];const s=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<=acc+s||i===PATH.length-2){const k=clamp((d-acc)/s);return[L(a[0],b[0],k),L(a[1],b[1],k)];}acc+=s;}}
function ribosome(x,y,a=1,sp=0){ctx.save();ctx.globalAlpha*=a;ctx.fillStyle='rgba(169,196,203,.30)';ctx.strokeStyle=GY;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(x,y-58-sp,100,58,0,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(x,y+48+sp,94,30,0,0,7);ctx.fill();ctx.stroke();ctx.restore();}
function cellView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 ctx.save();ctx.strokeStyle=GR;ctx.lineWidth=5;ctx.setLineDash([14,10]);ctx.fillStyle='rgba(74,222,128,.05)';rr(-322,-190,644,420,60);ctx.fill();ctx.stroke();ctx.restore();
 ctx.save();ctx.fillStyle='rgba(125,211,252,.10)';ctx.strokeStyle=BL;ctx.lineWidth=6;ctx.beginPath();ctx.arc(-170,30,125,0.22,Math.PI*2-0.22);ctx.fill();ctx.stroke();ctx.restore();
 text('nucleus',-170,-62,22,900,BL,'center',4);ctx.save();ctx.translate(-190,-5);helix(tv,0.6,0,150,16);ctx.restore();
 const tr=LS(13);ribosome(190,40,ph(tv,tr,tr+0.5));
 const k1=ph(tv,WT(12,1),WT(12,8)),k2=ph(tv,WT(13,1),WT(13,6));const tot=185+98+114;const head=L(60,240,k1)+(tot-240)*k2;
 for(let i=0;i<11;i++){const d=head-i*23;if(d<0)continue;const p=along(d);tile(p[0],p[1],MR[i]||'A',1,0,21);}
 callout('nuclear pore',-50,-150,-46,26,OR,tv,WT(12,7)-0.2,LS(13)+0.5);
 callout('ribosome',200,-170,190,-40,GY,tv,WT(13,2),LE(13)+0.6);
 if(tv>=WT(13,5)){ctx.save();ctx.globalAlpha*=ph(tv,WT(13,5),WT(13,5)+0.3);text('CYTOPLASM',140,196,24,900,GR,'center',4);ctx.restore();}
 ctx.restore();}
// ---- ribosome on the mRNA strip ----
const STR='AUGGCUUUCAAAUAA';const CX0=-252,SP=36;const cx=c=>CX0+(3*c+1)*SP;
const AA=[['Met','UAC',GR],['Ala','CGA',GD],['Phe','AAG',BL],['Lys','UUU',OR]];
function trna(x,y,j,a=1,gl=0){if(a<=0.01)return;const[aa,ac,col]=AA[j];ctx.save();ctx.globalAlpha*=a;ctx.fillStyle='rgba(244,114,182,.30)';ctx.strokeStyle=PK;ctx.lineWidth=3;rr(x-40,y-70,80,58,14);ctx.fill();ctx.stroke();ctx.restore();
 for(let i=0;i<3;i++)tile(x-26+i*26,y,ac[i],a,gl,24);
 ctx.save();ctx.globalAlpha*=a;text('tRNA',x,y-41,16,900,PK,'center',3);ctx.restore();}
function bead(x,y,j,a=1,r=22){if(a<=0.01)return;const[aa,,col]=AA[j];ctx.save();ctx.globalAlpha*=a;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=14;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.shadowBlur=0;text(aa,x,y+1,r*0.72,900,'#06141A');ctx.restore();}
function stripView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;
 const S=60;// strip y
 // reading phase codon index
 let rc=0;const steps=[[LS(14),0],[WT(14,5),1],[WT(15,1),2],[WT(15,4),3],[WT(15,6),4]];
 if(tv<LS(16)-0.6){steps.forEach(([t,j],i)=>{if(i>0&&tv>=t)rc=L(steps[i-1][1],j,ph(tv,t,t+0.35));});}
 else if(tv<LS(16)) rc=L(4,0,ph(tv,LS(16)-0.6,LS(16)));
 // translation phase
 const tA1=WT(19,0),tJ1=WT(19,3),tA2=WT(19,6),tJ2=WT(19,9),tA3=WT(19,10),tJ3=WT(19,12)+0.2;const tStop=WT(25,0),tDrop=WT(25,4);
 if(tv>=LS(16)){rc=0;if(tv>=tJ1)rc=ph(tv,tJ1,tJ1+0.4);if(tv>=tJ2)rc=1+ph(tv,tJ2,tJ2+0.4);if(tv>=tJ3)rc=2+ph(tv,tJ3,tJ3+0.4);if(tv>=tStop-0.5)rc=3+ph(tv,tStop-0.5,tStop);}
 const sp=tv>=tDrop?ph(tv,tDrop+0.3,tDrop+1.4)*60:0;
 const rx=L(cx(0),cx(4),rc/4);const ra=1-ph(tv,tDrop+1.0,tDrop+2.0);
 // large subunit behind
 ctx.save();ctx.globalAlpha*=ra;ctx.fillStyle='rgba(169,196,203,.22)';ctx.strokeStyle=GY;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(rx+18,S-40-sp,110,92,0,0,7);ctx.fill();ctx.stroke();ctx.restore();
 // strip
 for(let i=0;i<15;i++){const c=Math.floor(i/3);let g=0;
  if(tv<LS(16)){if(Math.abs(c-rc)<0.5)g=0.55;}
  else{if(c===0&&tv>=LS(16)&&tv<LS(17))g=0.6+0.4*Math.sin(tv*8);if(c===4&&tv>=tStop)g=0.6+0.4*Math.sin(tv*8);}
  tile(CX0+i*SP,S,STR[i],1,g,32,c===4&&tv>=tStop?RD:(c===0&&tv>=LS(16)&&tv<LS(17)?GR:null));}
 ctx.save();ctx.globalAlpha*=ra*0.75;ctx.fillStyle='rgba(169,196,203,.30)';ctx.strokeStyle=GY;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(rx+18,S+62+sp,100,36,0,0,7);ctx.fill();ctx.stroke();ctx.restore();
 if(tv<LS(16)){ctx.save();ctx.globalAlpha*=ph(tv,LS(14),LS(14)+0.4);const x=L(cx(0),cx(4),rc/4);ctx.strokeStyle=GD;ctx.lineWidth=4;rr(x-SP*1.5-4,S-22,SP*3+8,44,10);ctx.stroke();text('codon',x,S+108,22,900,GD,'center',4);ctx.restore();
  ctx.save();ctx.globalAlpha*=win(tv,LS(14),LS(15),0.4);text('ribosome',rx+18,S-165,24,900,GY,'center',4);ctx.restore();}
 if(tv>=LS(16)&&tv<LS(17)+0.4){ctx.save();ctx.globalAlpha*=win(tv,LS(16),LS(17)+0.4,0.3);chip(0,-200,'START codon: AUG',GR,1,0,44,24);if(tv>=WT(16,5))chip(0,180,'AUG = Met (methionine)',GR,ph(tv,WT(16,5),WT(16,5)+0.3),0,44,24);ctx.restore();}
 // tRNAs: arrive times
 const arr=[[LS(17),WT(17,2)],[tA1,tJ1-0.1],[tA2,tJ2-0.1],[tA3,tJ3-0.3]];
 const leave=[tJ1+0.3,tJ2+0.3,tJ3+0.3,tDrop];
 let chainOn=-1;
 for(let j=0;j<4;j++){const[t0,t1]=arr[j];if(tv<t0)continue;const k=ph(tv,t0,t1);const lk=ph(tv,leave[j],leave[j]+0.9);
  const x=L(cx(j)+200,cx(j),k)+lk*-140,y=L(S-260,S-38,k)-lk*120;const gl=j===0&&tv>=WT(18,3)&&tv<WT(19,0)?0.6+0.4*Math.sin(tv*8):0;
  trna(x,y,j,(1-lk)*ph(tv,t0,t0+0.3),gl);
  if(lk<0.05){chainOn=j;}
  const jt=[tJ1,tJ1,tJ2,tJ3][j];if(tv<jt)bead(x,y-96,j,(1-lk)*ph(tv,t0,t0+0.3));}
 // chain on the newest tRNA
 const nJ=tv>=tJ3?3:tv>=tJ2?2:tv>=tJ1?1:0;
 if(tv>=tJ1&&tv<tDrop+2.5){const x=cx(nJ),y=S-38-96;const dk=ph(tv,tDrop,tDrop+1.4);for(let i=0;i<=nJ;i++){const bx=x-(nJ-i)*38+dk*-40,by=y-(nJ-i)*22-dk*120;bead(bx,by,i,1-ph(tv,tDrop+1.0,tDrop+2.2),20);if(i<nJ){ctx.save();ctx.globalAlpha*=1-ph(tv,tDrop+1.0,tDrop+2.2);ctx.strokeStyle=WH;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(bx+16,by+9);ctx.lineTo(bx+22,by+13);ctx.stroke();ctx.restore();}}}
 if(tv>=WT(18,3)&&tv<WT(19,0)){ctx.save();ctx.globalAlpha*=win(tv,WT(18,3),WT(19,0),0.3);chip(0,180,'anticodon UAC pairs with codon AUG',PK,1,0,42,20);ctx.restore();}
 if(tv>=tJ1&&tv<LE(19)+0.6){ctx.save();ctx.globalAlpha*=win(tv,tJ1,LE(19)+0.6,0.3);chip(0,180,'peptide bonds join the amino acids',GR,1,0,42,20);ctx.restore();}
 if(tv>=tStop){ctx.save();ctx.globalAlpha*=ph(tv,tStop,tStop+0.3);const p=popS(tv,tStop);ctx.translate(cx(4),S-190);ctx.scale(p,p);chip(0,0,'STOP',RD,1,110,48,28);ctx.restore();ctx.save();ctx.globalAlpha*=ph(tv,WT(25,1),WT(25,1)+0.3);chip(0,180,'UAA, UAG, UGA = stop codons',RD,1,0,42,22);ctx.restore();}
 if(tv>=tDrop){ctx.save();ctx.globalAlpha*=ph(tv,tDrop,tDrop+0.3);chip(-150,-200,'chain released',GR,1,0,42,22);ctx.restore();}
 ctx.restore();}
// ---- codon table ----
const BS='UCAG';
function tableView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;const t0=WT(24,0),t1=WT(24,3),ts=WT(24,8);
 const cw=66,chh=33;let n=0;
 for(let f=0;f<4;f++)for(let s=0;s<4;s++)for(let t=0;t<4;t++){const cod=BS[f]+BS[s]+BS[t];const row=f*2+(t>>1),col=s*2+(t&1);const x=-231+col*cw,y=-100+row*chh;
  const k=ph(tv,L(t0,t1,n/63),L(t0,t1,n/63)+0.25);n++;const stop=['UAA','UAG','UGA'].includes(cod),st=cod==='AUG';
  const on=(stop&&tv>=ts)||(st&&tv>=t1);const c=stop?RD:st?GR:'#2B6C86';
  ctx.save();ctx.globalAlpha*=k;ctx.fillStyle=on?c:'rgba(14,59,68,.9)';ctx.strokeStyle=on?c:'rgba(125,211,252,.35)';ctx.lineWidth=2;if(on){ctx.shadowColor=c;ctx.shadowBlur=18;}rr(x-cw/2+3,y-chh/2+2,cw-6,chh-4,6);ctx.fill();ctx.stroke();ctx.shadowBlur=0;text(cod,x,y+1,16,800,on?'#06141A':'#BFE4EA');ctx.restore();}
 ctx.save();ctx.globalAlpha*=ph(tv,t0,t0+0.3);const p=popS(tv,t0);ctx.translate(0,-170);ctx.scale(p,p);text('64 codons',0,0,34,900,GD,'center',6);ctx.restore();
 if(tv>=t1){chip(-150,200,'START: AUG',GR,ph(tv,t1,t1+0.3),0,42,22);}
 if(tv>=ts){chip(140,200,'STOP: UAA, UAG, UGA',RD,ph(tv,ts,ts+0.3),0,42,22);}
 ctx.restore();}
// ---- folding ----
function foldView(tv,A){if(A<=0.01)return;ctx.save();ctx.globalAlpha*=A;const n=12;const t0=WT(26,5),t1=LE(26);const k=ph(tv,t0,t1);
 const cols=[GR,GD,BL,OR,PU,PK,TL,GR,GD,BL,OR,PU];const P=[];
 for(let i=0;i<n;i++){const lx=-242+i*44,ly=-40;const g=i/(n-1)*Math.PI*3.2;const r=40+i*7;const fx=Math.cos(g)*r*0.95,fy=-10+Math.sin(g)*r*0.8;P.push([L(lx,fx,k),L(ly,fy,k)]);}
 ctx.save();ctx.strokeStyle='rgba(239,255,250,.6)';ctx.lineWidth=4;ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();ctx.restore();
 const glow=tv>=LS(27)?0.5+0.5*Math.sin(tv*5):0;
 if(glow){ctx.save();ctx.globalAlpha*=0.35*ph(tv,LS(27),LS(27)+0.5);ctx.fillStyle=PU;ctx.shadowColor=PU;ctx.shadowBlur=50;ctx.beginPath();ctx.arc(0,-10,125,0,7);ctx.fill();ctx.restore();}
 P.forEach((p,i)=>{ctx.save();ctx.fillStyle=cols[i];ctx.shadowColor=cols[i];ctx.shadowBlur=12;ctx.beginPath();ctx.arc(p[0],p[1],17,0,7);ctx.fill();ctx.restore();});
 chip(0,-200,'chain of amino acids',GR,win(tv,LS(26)-0.3,t0+0.4,0.3),0,42,22);
 if(tv>=t0){chip(0,-200,'it folds into a 3D shape',PU,ph(tv,t0,t0+0.3)*(1-ph(tv,LS(27)-0.2,LS(27)+0.2)),0,42,22);}
 if(tv>=LS(27)){const p=popS(tv,WT(27,3));ctx.save();ctx.translate(0,-200);ctx.scale(p,p);chip(0,0,'shape decides the job',PU,ph(tv,LS(27),LS(27)+0.3),0,46,26);ctx.restore();chip(0,195,'enzymes, antibodies, hemoglobin',WH,ph(tv,WT(27,4),WT(27,4)+0.3),0,40,20);}
 ctx.restore();}
function scene(tv){
 // intro flow
 const fA=Math.max(tv<10.8?1-ph(tv,10.4,10.9):0,win(tv,LS(28)-0.4,200,0.5));
 if(tv<11)flowRow(tv,fA,-20,1.05,'RNA',[WT(0,0),WT(0,2),WT(0,4)],[WT(0,1),WT(0,3)],[WT(1,1),WT(1,4)]);
 if(tv<11&&tv>=LS(1)){ctx.save();ctx.globalAlpha*=ph(tv,LS(1),LS(1)+0.4)*fA;chip(0,150,'the flow of genetic information',TL,1,0,44,24);ctx.restore();}
 if(tv>=10.4&&tv<18.8){const a=win(tv,10.5,18.6,0.5);helix(tv,a,10);ctx.save();ctx.globalAlpha*=a;chip(0,-170,'The central dogma of biology',TL,1,0,46,24);chip(0,175,'In eukaryotes, DNA stays in the nucleus',BL,ph(tv,12.5,13),0,42,20);ctx.restore();}
 nucleusView(tv,win(tv,LS(2)-0.6,LS(6)-0.4,0.5));
 chorusView(tv,win(tv,LS(6)-0.4,LS(12)-0.3,0.4),6);
 cellView(tv,win(tv,LS(12)-0.3,LS(14)-0.4,0.4));
 stripView(tv,Math.max(win(tv,LS(14)-0.4,LS(20)-0.4,0.4),win(tv,LS(25)-0.3,LS(26)-0.3,0.3)));
 chorusView(tv,win(tv,LS(20)-0.4,LS(24)-0.3,0.4),20);
 tableView(tv,win(tv,LS(24)-0.3,LS(25)-0.3,0.3));
 foldView(tv,win(tv,LS(26)-0.3,LS(28)-0.4,0.4));
 if(tv>=LS(28)-0.4){flowRow(tv,fA,-20,1.05,'RNA',[WT(28,0),WT(28,2),WT(28,4)],[WT(28,1),WT(28,3)],[WT(29,0),WT(29,1)]);
  if(tv>=WT(29,2)){const k=(tv*0.8)%1;for(let i=0;i<5;i++){const kk=(k+i/5)%1;const x=L(-230,230,kk);ctx.save();ctx.globalAlpha*=fA;ctx.fillStyle=GD;ctx.shadowColor=GD;ctx.shadowBlur=14;ctx.beginPath();ctx.arc(x,70,8,0,7);ctx.fill();ctx.restore();}text('information flow',0,120,26,900,GD,'center',5);}}
}
