from PIL import Image, ImageDraw, ImageFont, ImageFilter
A='/home/user/InFrame/assets/'; O='/mnt/project-files/play-store/'
F='/usr/share/fonts/opentype/inter/'
bold=lambda s: ImageFont.truetype(F+'Inter-Bold.otf',s)
reg=lambda s: ImageFont.truetype(F+'Inter-Regular.otf',s)
icon=Image.open(A+'1024.png').convert('RGB')
icon.resize((512,512),Image.LANCZOS).save(O+'icon-512.png',optimize=True)
def grad(w,h,c1,c2):
    g=Image.new('RGB',(w,h)); d=ImageDraw.Draw(g)
    for y in range(h):
        t=y/h; d.line([(0,y),(w,y)],fill=tuple(int(c1[i]+(c2[i]-c1[i])*t) for i in range(3)))
    return g
def rounded(im,r):
    m=Image.new('L',im.size,0); ImageDraw.Draw(m).rounded_rectangle([0,0,im.width-1,im.height-1],r,fill=255); return m
# feature graphic
fg=grad(1024,500,(28,14,52),(70,24,96)); d=ImageDraw.Draw(fg)
ic=icon.resize((300,300),Image.LANCZOS); fg.paste(ic,(50,100),rounded(ic,66))
d.text((390,150),'InFrame',font=bold(88),fill='white')
d.text((392,262),'Capture the full moment.',font=reg(38),fill=(235,220,255))
d.text((392,316),'Your view and your reaction, one photo.',font=reg(28),fill=(200,180,230))
fg.save(O+'feature-graphic-1024x500.png',optimize=True)
# screenshots 1080x1920
shots=[('inframe-hero.jpg','Snap the scene and your selfie at once'),('IMG_0582.jpg','One tap, the full moment'),('inframe-camera.PNG','Your reaction, right in the picture'),('inframe-gallery.jpg','All your moments in one gallery')]
for i,(f,cap) in enumerate(shots,1):
    c=grad(1080,1920,(28,14,52),(70,24,96)); d=ImageDraw.Draw(c)
    fnt=bold(64)
    words=cap.split(); lines=[]; cur=''
    for w in words:
        t=(cur+' '+w).strip()
        if d.textlength(t,font=fnt)>940: lines.append(cur); cur=w
        else: cur=t
    lines.append(cur)
    y=110
    for l in lines:
        d.text(((1080-d.textlength(l,font=fnt))/2,y),l,font=fnt,fill='white'); y+=80
    s=Image.open(A+f).convert('RGB'); h=1920-y-120; w=int(s.width*h/s.height)
    s=s.resize((w,h),Image.LANCZOS); c.paste(s,((1080-w)//2,y+50),rounded(s,48))
    c.save(O+f'screenshot-{i}.png',optimize=True)
