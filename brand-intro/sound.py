"""New rendering of J.S. Bach BWV 846, Prelude bars 1–4 (BGA XIV, 1866, Kroll)."""
import numpy as np
from scipy.io.wavfile import write
from scipy.signal import butter,sosfilt
R=48000
rng=np.random.default_rng(846)
def mix(t,s,p=0):
 i=round(t*R);n=min(len(s),len(track)-i)
 track[i:i+n]+=s[:n,None]*np.sqrt([1-p,1+p])
def make(soft):
 global track
 track=np.zeros((15*R,2))
 for bar,ch in enumerate([[60,64,67,72,76],[60,62,69,74,77],[59,62,67,74,77],[60,64,67,72,76]]):
  for j,d in enumerate([0,1,2,3,4,2,3,4]*2):
   m=ch[d];base=440*2**((m-69)/12)
   t=np.arange(3*R)/R
   v=[1,.76,.72,.68,.79,.69,.63,.68][j%8]
   tone=0
   for k,a in enumerate([1,.39,.17,.049,.03,.012] if soft else [1,.7,.4,.22,.12,.06]):
    z=2*np.pi*(k+1)*base*(1+.00008*k*k)*t
    tone+=a*(np.sin(z)+.39*np.sin(z*1.0014))*np.exp(-t*(1.85+k*1.67+(m-60)*.035))
   decay=1.38 if j>=12 and bar==3 else (.74 if d<2 else .37)
   sig=tone*(1-np.exp(-t*350))*np.exp(-np.maximum(t-decay,0)*6)
   mix(bar*3.2+j*.2+(.013*max(0,j-9)**2 if bar==3 else 0),sig*v,(m-68)*.025)
 for start,x,cut,vol in [(1,.38,570,.43),(1.6,.4,650,.28),(4.4,-.65,820,.34),(5.2,-.5,860,.32),(6,-.26,900,.33),(6.8,0,990,.34),(7.6,.18,900,.33),(8.4,.45,880,.31),(9.2,.63,800,.32),(11.13,0,680,.36)]:
  t=np.arange(R//5)/R
  z=sosfilt(butter(2,cut,fs=R,output='sos'),rng.normal(size=t.size))
  mix(start,vol*z/z.std()*np.exp(-t*86),x)
 for at,dur,p in [(1.94,.91,-.25),(2.84,.7,.14),(6.24,1.65,0),(9.63,1.45,.16)]:
  t=np.arange(round(dur*R))/R
  z=sosfilt(butter(2,[165,1350],btype='bandpass',fs=R,output='sos'),rng.normal(size=t.size))
  mix(at,.074*z/z.std()*np.sin(t*np.pi/dur)**3,p)
 for i in range(14):
  n=int(R*rng.uniform(.04,.36));track[n:]+=track[:-n,::-1]*.04
 track[-R:]*=np.linspace(1,0,R)[:,None]
 write('work/'+('mix' if soft else 'bright')+'.wav',R,(track*27000/np.max(abs(track))).astype(np.int16))
if __name__=='__main__':
 make(False);make(True)
