"""Recorded sounds (Freesound, CC0; see CREDITS.md) cut to size for the page: area beds that loop, door noises, a cave's echo.
Needs awe-plan/assets.tar.gz unpacked in /root/w/assets. Run once; the results live in fp/site/audio."""
import numpy as np,subprocess
A='/root/w/assets/sounds/'; O='/root/w/fp/site/audio/'; SR=32000
def read(n,start=0,dur=None): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(start),*(['-t',str(dur)] if dur else []),'-i',A+n+'.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
def write(n,x,rate='64k'): subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a',rate,O+n+'.mp3'],input=np.clip(x,-.98,.98).astype(np.float32).tobytes(),check=True)
def level(x,db): x=x*10**(db/20)/np.sqrt(np.mean(x**2)); return x*min(1,.95/np.abs(x).max())
def loop(x,f=SR*2): k=np.linspace(0,1,f,dtype=np.float32); y=x[f:].copy(); y[-f:]=y[-f:]*np.cos(k*np.pi/2)+x[:f]*np.sin(k*np.pi/2); return y
write('bed-drips',level(loop(read('drips-echo',8,34)),-30))
write('bed-air',level(loop(read('dungeon-air',20,34)),-27))
write('bed-rumble',level(loop(read('rumble',2,26)),-22))
def shot(n,start,dur,out,db):
    x=read(n,start,dur); e=int(SR*.6); x[-e:]*=np.linspace(1,0,e); x[:200]*=np.linspace(0,1,200); write(out,level(x,db))
d=read('stone-door-heavy'); on=np.argmax(np.abs(d)>np.abs(d).max()*.12)/SR
shot('stone-door-heavy',max(0,on-.1),3.2,'door-stone',-20); shot('hidden-wall',0,3.5,'door-secret',-20)
x=read('ir-cave-a',0,3.5); x[-SR:]*=np.linspace(1,0,SR); write('echo',x/np.abs(x).max()*.7,'96k')
