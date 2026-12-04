import sys,glob,os
from PIL import Image
d=sys.argv[1];out=sys.argv[2];cols=int(sys.argv[3]) if len(sys.argv)>3 else 5;sc=float(sys.argv[4]) if len(sys.argv)>4 else 0.25
fs=sorted(glob.glob(d+'/still_*.png'),key=lambda f:float(f.split('_')[-1][:-4]))
ims=[Image.open(f) for f in fs];w,h=int(ims[0].width*sc),int(ims[0].height*sc)
per=cols*2
for pi in range(0,len(ims),per):
    grp=ims[pi:pi+per];rows=(len(grp)+cols-1)//cols;S=Image.new('RGB',(w*cols,h*rows),'black')
    for i,im in enumerate(grp):S.paste(im.resize((w,h)),((i%cols)*w,(i//cols)*h))
    S.save(f'{out}{pi//per+1}.jpg',quality=85)
    print(f'{out}{pi//per+1}.jpg',[os.path.basename(f) for f in fs[pi:pi+per]])
