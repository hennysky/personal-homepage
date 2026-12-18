"""BWV 846, BGA XIV bars 1–4, three times for the long cut. Render with the original keyboard model."""
import sound as a
from sound import np,R,mix,write,rng,butter,sosfilt
from functools import lru_cache
@lru_cache(None)
def key(m,soft,held):
 base=440*2**((m-69)/12)
 t=np.arange(3*R)/R
 tone=0
 for k,v in enumerate([1,.36,.15,.049,.03,.012] if soft else [1,.53,.27,.105,.05,.02]):
  z=2*np.pi*(k+1)*base*(1+.00008*k*k)*t
  tone+=v*(np.sin(z)+.39*np.sin(z*1.0014))*np.exp(-t*(1.85+k*1.67+(m-60)*.035))
 return tone*(1-np.exp(-t*350))*np.exp(-np.maximum(t-held,0)*6)
def score(seconds):
 long=seconds==48
 a.track=np.zeros((seconds*R,2))
 beat=.23958333333333334 if long else .2
 for bar,ch in enumerate([[60,64,67,72,76],[60,62,69,74,77],[59,62,67,74,77],[60,64,67,72,76]]*(3 if long else 1)):
  for j,d in enumerate([0,1,2,3,4,2,3,4]*2):
   m=ch[d];last=bar==(11 if long else 3)
   v=[1,.76,.72,.68,.79,.69,.63,.68][j%8]
   sig=key(m,bar<4,1.38 if j>=12 and last else (.81 if d<2 else .4))
   mix((bar*16+j)*beat+(.013*max(0,j-9)**2 if last else 0),sig*v,(m-68)*.025)
 times=[3.5,7.5,12,17,22,27,31,34,36.5,42,45.7] if long else [2.4,4.8,7.4,10.2,13]
 for at in times:
  t=np.arange(int(.66*R))/R
  z=sosfilt(butter(2,[165,1350],btype='bandpass',fs=R,output='sos'),rng.normal(size=t.size))
  mix(at-.32,.064*z/z.std()*np.sin(t*np.pi/.66)**3,.18)
 for at in ([4,4.6,5.2,5.8,6.4,8.5,9.2,10,13.1,15,18,20,24,25.4,28,28.6,29,32.7,35.2,37.3,38.2,38.8,39.45,42.9,43.3,43.7,44.1,46.1] if long else [3,3.6,4.2,6,8.5,11,13.3]):
  t=np.arange(R//5)/R
  z=sosfilt(butter(2,900,fs=R,output='sos'),rng.normal(size=t.size))
  mix(at,.25*z/z.std()*np.exp(-t*86),.25)
 for i in range(14):
  n=int(R*rng.uniform(.04,.36));a.track[n:]+=a.track[:-n,::-1]*.04
 a.track[-R:]*=np.linspace(1,0,R)[:,None]
 write(f'work/career{seconds}.wav',R,(a.track*25200/np.max(abs(a.track))).astype(np.int16))
if __name__=='__main__':
 for n in [48,15]:score(n)
