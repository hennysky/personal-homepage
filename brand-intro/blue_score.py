import numpy as np, wave
from scipy.signal import butter,sosfilt
sr=48000; mix=np.zeros((sr*20,2));rng=np.random.default_rng(12)
def add(start,v,pan=0):
 i=int(sr*start);v=v[:len(mix)-i]
 mix[i:i+len(v)]+=v[:,None]*np.sqrt([1-pan,1+pan])
def time(d):return np.arange(int(sr*d))/sr
def note(start,n,g=.1,d=.32,p=0):
 t=time(d*5);x=2*np.pi*440*2**((n-69)/12)*t
 v=(np.sin(x+.7*np.sin(2*x)*np.exp(-17*t))+.26*np.sin(2.002*x)+.13*np.sin(3.01*x))*np.exp(-t/d)*(1-np.exp(-t*240))*g
 add(start,v,p)
 if start<18.4:add(start+.375,v*.15,-p)
for i,ch in enumerate([[50,57,61,64,66],[45,52,59,61,64],[47,54,57,61,66],[43,50,57,59,62],[40,47,55,59,62],[45,52,57,61,64],[47,54,57,61,66],[43,50,54,59,62],[45,52,55,59,64],[38,45,57,61,66]]):
 a=i*2
 for j,n in enumerate(ch):note(a+j*.014,n,.105 if j==0 else .041,.54,(j-2)*.23)
 for j,k in enumerate([2,4,3,1,2,3,4,3]):
  u=a+j*.25
  if u>=18 or 9.45<u<10 or 13<u<13.5:continue
  if j in (0,3,4,6) or 6<=u<10:note(u,ch[k]+12,.067,.139,.52*np.sin(u*4))
  if j in (0,4,7) and not (j==7 and i%2==0):
   t=time(.36);add(u,.27*np.sin(2*np.pi*(53*t-1.8*np.exp(-40*t)))*np.exp(-15*t))
  t=time(.126);add(u,sosfilt(butter(2,6500,fs=sr,btype='high',output='sos'),rng.normal(size=len(t)))*np.exp(-t*58)*(.075 if j in (2,6) else .024),(-1)**j*.4)
for u in [1.5,3,6,10,13.5,17.5]:
 t=time(.55);add(u-.39,.055*sosfilt(butter(2,[350,3400],fs=sr,btype='band',output='sos'),rng.normal(size=len(t)))*np.sin(np.pi*t/.55)**5)
for u,n in [(1.5,81),(3,78),(5.5,74),(6.5,62),(7,66),(7.5,69),(8,71),(8.5,74),(10,76),(12.5,78),(13.5,81),(14,81),(14.5,81),(15,86),(17.5,81),(18,78)]:
 note(u,n,.128,.25)
mix*=np.minimum(1,(20-time(20))/.65)[:,None]
with wave.open('work/blue.wav','wb') as w:
 w.setparams((2,2,sr,0,'NONE',''));w.writeframes((np.tanh(mix*1.5)*30000).astype('<i2').tobytes())
