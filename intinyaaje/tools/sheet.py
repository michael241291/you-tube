import sys,os,glob
from PIL import Image,ImageDraw
d=sys.argv[1]; fs=sorted(glob.glob(d+'/st/s_*.png'),key=lambda f:float(f.split('s_')[1][:-4]))
ims=[Image.open(f).convert('RGB') for f in fs]; w,h=ims[0].size; s=0.25 if w>1500 else 0.3
tw,th=int(w*s),int(h*s); cols=4 if w>1500 else 6; rows=(len(ims)+cols-1)//cols
S=Image.new('RGB',(tw*cols,th*rows),'black'); D=ImageDraw.Draw(S)
for i,(f,im) in enumerate(zip(fs,ims)):
  x,y=(i%cols)*tw,(i//cols)*th; S.paste(im.resize((tw,th)),(x,y)); D.text((x+6,y+6),f.split('s_')[1][:-4],fill='yellow')
S.save(sys.argv[2],quality=85)
