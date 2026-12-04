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
// ---- illustrated stand-ins for historical figures (no faces) ----
function icard(x,y,w,h,col,a=1){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle='rgba(6,20,26,.85)';ctx.strokeStyle=col;ctx.lineWidth=3;ctx.shadowColor=col;ctx.shadowBlur=14;rr(x-w/2,y-h/2,w,h,20);ctx.fill();ctx.stroke();ctx.restore();}
function ship(x,y,s=1,a=1,t=0){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y+Math.sin(t*2)*3);ctx.scale(s,s);
 ctx.strokeStyle='#7DD3FC';ctx.lineWidth=3;for(let k=0;k<2;k++){ctx.beginPath();for(let i=-70;i<=70;i+=4){const yy=34+k*10+Math.sin(i*0.12+t*3+k)*3;i===-70?ctx.moveTo(i,yy):ctx.lineTo(i,yy);}ctx.stroke();}
 ctx.fillStyle='#8B5E3C';ctx.beginPath();ctx.moveTo(-60,10);ctx.lineTo(60,10);ctx.lineTo(44,32);ctx.lineTo(-48,32);ctx.closePath();ctx.fill();
 ctx.strokeStyle='#D6C3A5';ctx.lineWidth=4;[-22,18].forEach(m=>{ctx.beginPath();ctx.moveTo(m,10);ctx.lineTo(m,-58);ctx.stroke();});
 ctx.fillStyle='#EFFFFA';[[-22,-54,30,26],[-22,-24,36,28],[18,-54,30,26],[18,-24,36,28]].forEach(([mx,yy,w,h])=>{ctx.beginPath();ctx.moveTo(mx-w/2,yy);ctx.quadraticCurveTo(mx,yy+6,mx+w/2,yy);ctx.lineTo(mx+w/2-3,yy+h);ctx.quadraticCurveTo(mx,yy+h-6,mx-w/2+3,yy+h);ctx.closePath();ctx.fill();});
 ctx.fillStyle='#F87171';ctx.beginPath();ctx.moveTo(18,-60);ctx.lineTo(36,-66);ctx.lineTo(18,-72);ctx.fill();ctx.restore();}
function butterfly(x,y,s=1,a=1,t=0){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.scale(s,s);const f=0.75+0.25*Math.cos(t*6);
 [[-1,'#2DD4BF','#F5C84B'],[1,'#2DD4BF','#F5C84B']].forEach(([d,c1,c2])=>{ctx.save();ctx.scale(d*f,1);ctx.fillStyle=c1;ctx.beginPath();ctx.ellipse(30,-20,32,26,-0.5,0,7);ctx.fill();ctx.fillStyle=c2;ctx.beginPath();ctx.ellipse(24,22,20,18,0.5,0,7);ctx.fill();ctx.fillStyle='#06141A';ctx.beginPath();ctx.arc(34,-22,7,0,7);ctx.fill();ctx.restore();});
 ctx.fillStyle='#22201C';ctx.beginPath();ctx.ellipse(0,0,6,30,0,0,7);ctx.fill();ctx.strokeStyle='#22201C';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-2,-28);ctx.quadraticCurveTo(-10,-46,-18,-50);ctx.moveTo(2,-28);ctx.quadraticCurveTo(10,-46,18,-50);ctx.stroke();ctx.restore();}
function appleTree(x,y,s=1,a=1,t=0,fall=0){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.scale(s,s);
 ctx.fillStyle='#7A5A3A';rr(-12,-10,24,90,6);ctx.fill();ctx.fillStyle='#2BB673';[[0,-60,58],[-42,-30,40],[42,-30,40],[0,-20,46]].forEach(([cx,cy,r])=>{ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();});
 ctx.fillStyle='#F87171';[[-30,-50],[26,-66],[-8,-30]].forEach(([ax,ay])=>{ctx.beginPath();ctx.arc(ax,ay,9,0,7);ctx.fill();});
 const fy=L(-20,70,fall);ctx.fillStyle='#F87171';ctx.beginPath();ctx.arc(38,fy,10,0,7);ctx.fill();ctx.fillStyle='#2BB673';ctx.fillRect(37,fy-16,3,7);
 if(fall>0.05&&fall<0.98){ctx.strokeStyle='rgba(239,255,250,.6)';ctx.lineWidth=2;ctx.setLineDash([4,5]);ctx.beginPath();ctx.moveTo(38,-20);ctx.lineTo(38,fy-14);ctx.stroke();ctx.setLineDash([]);}
 ctx.strokeStyle='#5B7F87';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-70,82);ctx.lineTo(70,82);ctx.stroke();ctx.restore();}
function book(x,y,title,sub,s=1,a=1){if(a<=0.01)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#8B2E2E';rr(-56,-74,112,148,8);ctx.fill();ctx.fillStyle='#5E1E1E';ctx.fillRect(-56,-74,14,148);
 ctx.strokeStyle='#F5C84B';ctx.lineWidth=2;ctx.strokeRect(-36,-62,84,124);ftext(title,6,-22,17,900,'#F5C84B','center',0,78);ftext(sub,6,6,13,800,'#F5C84B','center',0,78);text('1687',6,40,18,900,'#F5C84B','center');ctx.restore();}
