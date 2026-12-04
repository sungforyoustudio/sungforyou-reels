// ===== shared genetics engine (from Cellular Energy Part 1) =====
const lin=(tv,a,b)=>clamp((tv-a)/(b-a));const ph=(tv,a,b)=>ease((tv-a)/(b-a));
const win=(tv,a,b,f=0.4)=>ease((tv-a)/f)*ease((b-tv)/f);
const GR='#4ADE80',TL='#2DD4BF',BL='#7DD3FC',GD='#F5C84B',PK='#F472B6',WH='#EFFFFA',OR='#FB923C',GY='#A9C4CB',RD='#F87171',PU='#C4A8FF';
const L=(a,b,k)=>a+(b-a)*k;
function qb(p0,c,p1,k){const m=1-k;return[m*m*p0[0]+2*m*k*c[0]+k*k*p1[0],m*m*p0[1]+2*m*k*c[1]+k*k*p1[1]];}
function chip(x,y,s,col,a=1,w=0,h=40,fs=22,fill){ctx.save();ctx.globalAlpha*=a;ctx.font=`800 ${fs}px Montserrat`;const ww=w||ctx.measureText(s).width+30;ctx.fillStyle=fill||'rgba(6,20,26,.85)';rr(x-ww/2,y-h/2,ww,h,h/2);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=3;ctx.shadowColor=col;ctx.shadowBlur=10;ctx.stroke();ctx.shadowBlur=0;text(s,x,y+1,fs,800,col);ctx.restore();}
function arrow(x0,y0,x1,y1,col,a=1,lw=6){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';const g=Math.atan2(y1-y0,x1-x0);ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1-Math.cos(g)*14,y1-Math.sin(g)*14);ctx.stroke();ctx.translate(x1,y1);ctx.rotate(g);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-20,-12);ctx.lineTo(-20,12);ctx.closePath();ctx.fill();ctx.restore();}
function popS(tv,t0){return tv>=t0?1+0.18*clamp(1-(tv-t0)/0.35):1;}
function flash(x,y,t0,tv,col=GD){const d=tv-t0;if(d<0||d>0.5)return;ctx.save();ctx.globalAlpha=1-d/0.5;ctx.strokeStyle=col;ctx.lineWidth=6;ctx.beginPath();ctx.arc(x,y,20+60*(d/0.5),0,7);ctx.stroke();ctx.restore();}
// lyric timing helpers
const LN=CFG.lines;const LS=i=>LN[i].words[0][1];const LE=i=>LN[i].words[LN[i].words.length-1][2];const WT=(i,k)=>LN[i].words[Math.min(k,LN[i].words.length-1)][1];
function lineAt(tv){let r=-1;for(let i=0;i<LN.length;i++){if(tv>=LS(i)-0.3)r=i;}return r;}
// stage tracker
function tracker(tv){const act=stageNow(tv);
 for(let i=0;i<3;i++){const on=i===act;const col=STG[i][2];const x=LAND?1600:W/2+(i-1)*300,y=LAND?290+i*130:300;
  ctx.save();ctx.translate(x,y);const sc=on?1.1:1;ctx.scale(sc,sc);ctx.globalAlpha=on?1:0.38;if(on){ctx.shadowColor=col;ctx.shadowBlur=26;}
  ctx.fillStyle=on?col:'#1B4750';ctx.beginPath();ctx.arc(0,0,42,0,7);ctx.fill();ctx.shadowBlur=0;text(STG[i][0],0,3,46,900,on?'#06141A':'#7DD3FC');ctx.restore();
  ctx.save();ctx.globalAlpha=on?1:0.45;if(LAND)text(STG[i][1],x+64,y+2,28,800,on?col:'#7DD3FC','left',4);else text(STG[i][1],x,y+66,21,800,on?col:'#7DD3FC','center',4);ctx.restore();}}
function titleBlock(tv){const[t,sub,col]=info(tv);if(tv<2.6){const MW0=W/2-345-X0-24;ftext(HOOK[0],X0,340,54,900,HOOK[3],'left',8,MW0);ftext(HOOK[1],X0,410,HOOK[1].length>12?48:64,900,GD,'left',8,MW0);ftext(HOOK[2],X0,470,32,800,WH,'left',5,MW0);return;}
 const MW=W/2-345-X0-24;ftext(t,X0,360,t.length>12?46:56,900,col,'left',8,MW);sub.forEach((s,i)=>ftext(s,X0,425+i*44,32,800,WH,'left',5,MW));}
function titlePortrait(tv){const[t,sub,col]=info(tv);
 if(tv<2.6){text(HOOK[0],W/2,415,54,900,HOOK[3],'center',8);text(HOOK[1],W/2,478,62,900,GD,'center',8);text(HOOK[2],W/2,528,32,800,WH,'center',5);return;}
 ftext(t,W/2,442,t.length>13?56:64,900,col,'center',8,W-80);const s=sub.join(' ');ftext(s,W/2,494,s.length>34?27:30,800,WH,'center',5,W-80);}
function endCard(t){const tsong=CFG.T-CFG.END;const d=t-tsong;const k=ease(d/0.5);const cx=W/2;const pulse=1+0.05*Math.sin(d*6);
 const Y=LAND?{logo:60,ls:170,title:285,tag:350,btn:480,bh:110,sub:575,q:665,q2:728,nx:812,fs:[76,36,50,40,50,34,32]}:{logo:430,ls:220,title:715,tag:785,btn:930,bh:124,sub:1050,q:1135,q2:1195,nx:1265,fs:[66,36,46,40,40,34,32]};
 ctx.save();ctx.globalAlpha=k;
 if(logo.complete)ctx.drawImage(logo,cx-Y.ls/2,Y.logo,Y.ls,Y.ls);
 text('Molecular Melodies',cx,Y.title,Y.fs[0],900,WH);text('Science, set to music',cx,Y.tag,Y.fs[1],800,GR);
 ctx.save();ctx.translate(cx,Y.btn);ctx.scale(pulse,pulse);ctx.shadowColor=GR;ctx.shadowBlur=34;ctx.fillStyle=GR;rr(-330,-Y.bh/2,660,Y.bh,Y.bh/2);ctx.fill();ctx.shadowBlur=0;text('SUBSCRIBE + FOLLOW',0,4,Y.fs[2]*0.92,900,'#06141A');ctx.restore();
 const a2=ease((d-0.5)/0.4);ctx.globalAlpha=k*a2;text('for more scientific music',cx,Y.sub,Y.fs[3],800,WH,'center',5);
 const a3=ease((d-1.2)/0.4);ctx.globalAlpha=k*a3;text('What concept should we sing next?',cx,Y.q,Y.fs[4],900,GD,'center',6);text('Tell us in the comments',cx,Y.q2,Y.fs[5]-2,800,WH,'center',5);
 const a4=ease((d-2.2)/0.4);ctx.globalAlpha=k*a4;text(NEXT,cx,Y.nx,Y.fs[6],800,BL,'center',5);
 const a5=ease((d-2.8)/0.4);ctx.globalAlpha=k*a5;
 if(LAND)text(SRC[0]+'  |  '+SRC[1],cx,925,24,700,'#9FC9CF','center',4);
 else{text(SRC[0],cx,1370,24,700,'#9FC9CF','center',4);text(SRC[1],cx,1406,24,700,'#9FC9CF','center',4);}
 ctx.restore();}
function draw(t){ctx.clearRect(0,0,W,H);bg();const tsong=CFG.T-CFG.END;
 if(t>=tsong){hexes(t+CFG.S0);header(1);endCard(t);return;}
 const tv=t+CFG.S0;const fadeOut=clamp((tsong-t)/1.0);hexes(tv);ctx.save();ctx.globalAlpha=fadeOut;
 header();progress(tv,t);tracker(tv);
 if(LAND)titleBlock(tv);else titlePortrait(tv);
 const SC=LAND?1.15:1.4,CX=W/2,CY=LAND?490:865;
 ctx.save();ctx.translate(CX,CY);ctx.scale(SC,SC);scene(tv);ctx.restore();
 lyric(tv);ctx.restore();}
window.draw=draw;
// fitted text: shrinks the font until the string fits maxW
function ftext(s,x,y,size,weight,col,align,stroke,maxW){ctx.save();ctx.font=`${weight} ${size}px Montserrat`;let fs=size;const w=ctx.measureText(s).width;if(maxW&&w>maxW)fs=Math.max(10,Math.floor(size*maxW/w));ctx.restore();text(s,x,y,fs,weight,col,align,stroke);}
function strike(x,y,w,a=1,col=RD){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.strokeStyle=col;ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.lineTo(x-w/2+w*a,y);ctx.stroke();ctx.restore();}
