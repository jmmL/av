"""Scanned surfaces (Poly Haven, CC0) over some of the generated ones, in the same form: near-neutral colour that the level tints, and relief with polish in blue.
Run after textures.py and before ktx.py. Needs awe-plan/assets.tar.gz unpacked in /root/w/assets."""
import numpy as np,cv2,sys
A='/root/w/assets/textures/'; T='/root/w/fp/site/tex/'
#   surface: scan, how much of its own colour to keep, relief strength, contrast
USE={'ashlar':('medieval_blocks_03',.35,.8,1.0),'flag':('rock_tile_floor',.35,.8,1.0),'slab':('large_floor_tiles_02',.25,.9,1.0),'rock':('rock_face_03',.3,1.0,1.1),'cobble':('cobblestone_05',.4,.8,1.0),'tile':('floor_tiles_08',.2,.8,1.0),'dirt':('rocky_trail',.4,.8,1.0),'wood':('dark_wooden_planks',.5,.8,.9),'grass':('leafy_grass',.5,.7,.9)}
def one(n,scan,chroma,relief,contrast):
    rd=lambda f:cv2.imread(f'{A}{scan}/{f}.jpg')[...,::-1].astype(np.float32)/255
    old=cv2.imread(T+n+'.jpg')[...,::-1].astype(np.float32)/255; old_n=cv2.imread(T+n+'_n.jpg')[...,::-1].astype(np.float32)/255
    d,nm,arm=rd('diff'),rd('nor_gl'),rd('arm')
    if n=='wood': # our planks run up the picture
        d,arm=np.rot90(d).copy(),np.rot90(arm).copy(); r=np.rot90(nm).copy(); r[...,0],r[...,1]=1-np.rot90(nm)[...,1],np.rot90(nm)[...,0]; nm=r
    d=cv2.resize(d,(1024,1024),interpolation=cv2.INTER_AREA); arm=cv2.resize(arm,(1024,1024))
    L=np.array([.2126,.7152,.0722],np.float32); lum=d@L; om=old.reshape(-1,3).mean(0); v=np.clip((lum/lum.mean()-1)*contrast+1,.15,2)*(.45+.55*arm[...,0])/(.45+.55*arm[...,0].mean())
    hue=d/np.maximum(lum[...,None],.02); c=v[...,None]*om*(1+(hue/hue.reshape(-1,3).mean(0)-1)*chroma)
    cv2.imwrite(T+n+'.jpg',(np.clip(c,0,1)*255).astype(np.uint8)[...,::-1],[cv2.IMWRITE_JPEG_QUALITY,82])
    nm=cv2.resize(nm,(512,512),interpolation=cv2.INTER_AREA); arm=cv2.resize(arm,(512,512),interpolation=cv2.INTER_AREA)
    x=(nm[...,0]*2-1)*relief; y=(1-nm[...,1]*2)*relief; polish=1-arm[...,1]; polish=np.clip(polish*old_n[...,2].mean()/max(polish.mean(),.02),0,1)
    out=np.stack([x*.5+.5,y*.5+.5,polish],-1); cv2.imwrite(T+n+'_n.jpg',(np.clip(out,0,1)*255).astype(np.uint8)[...,::-1],[cv2.IMWRITE_JPEG_QUALITY,84,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444])
for n,a in USE.items(): one(n,*a)
