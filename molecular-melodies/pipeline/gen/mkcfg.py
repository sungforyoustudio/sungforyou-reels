import json,sys,re
d=sys.argv[1];disp=sys.argv[2];T=float(sys.argv[3])
al=json.load(open(d+'/aligned.json'));D=[l.strip() for l in open(d+'/'+disp) if l.strip()]
src=open('ps/cfg_p.js').read();j=json.loads(src[src.index('{'):src.rstrip().rstrip(';').rindex('}')+1]);mark=j['mark']
G=json.load(open(d+'/groups.json')) if __import__('os').path.exists(d+'/groups.json') else {}
lines=[]
for i,(a,t) in enumerate(zip(al,D)):
    sw=a['words'];dw=t.split();n,m=len(sw),len(dw)
    ws=[]
    for k,w in enumerate(dw):
        if str(i) in G: a0,a1=G[str(i)][k]; s,e=sw[a0][1],sw[a1][2]
        elif n==m: s,e=sw[k][1],sw[k][2]
        else:
            k0=round(k*(n-1)/max(1,m-1)) if m>1 else 0
            k1=round((k+1)*(n-1)/max(1,m-1)) if k+1<m else n-1
            s=sw[k0][1];e=sw[min(k1,n-1)][2] if k+1==m else sw[k1][1]
        ws.append([w,round(s,2),round(e,2)])
    lines.append(dict(id=i,text=t,words=ws))
for land,f in ((False,'cfg_p.js'),(True,'cfg_l.js')):
    c=dict(T=T,S0=0.0,E=round(T-5,3),END=5.0,lines=lines,mark=mark,land=land)
    open(d+'/'+f,'w').write('const CFG='+json.dumps(c)+';')
print(len(lines),'lines')
