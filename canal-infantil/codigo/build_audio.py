import subprocess, numpy as np, wave, json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
SR=44100; F=1.22
def tts(text,name):
    subprocess.run(['espeak-ng','-v','es+f3','-s','128','-p','72','-w',name+'.raw.wav',text],check=True)
    w=wave.open(name+'.raw.wav'); n=w.getnframes(); sr0=w.getframerate(); x=np.frombuffer(w.readframes(n),dtype=np.int16).astype(np.float32)/32768; w.close()
    L=int(len(x)*SR/sr0/F); y=np.interp(np.linspace(0,len(x)-1,L),np.arange(len(x)),x)
    y=y/max(1e-6,np.abs(y).max())*.9
    k=int(.01*SR); y[:k]*=np.linspace(0,1,k); y[-k:]*=np.linspace(1,0,k); return y
events=[]; clips=[]; t=3.0
def say(text,gap=.4):
    global t
    y=tts(text,f'v{len(clips)}'); d=len(y)/SR; clips.append((t,y)); events.append({'type':'say','t0':round(t,3),'dur':round(d,3),'text':text}); t+=d+gap; return d
say('¡Hola! ¡Soy Pipo!'); say('Hoy vamos a contar manzanas.'); say('¿Me ayudas? ¡Vamos a contarlas!',.5)
say('¡Mira! Cae una manzana.',.2)
words=['¡Uno!','¡Dos!','¡Tres!','¡Cuatro!','¡Cinco!']
drops=[]
for k in range(5):
    td=t; land=td+.9; drops.append({'k':k,'t0':round(td,3),'land':round(land,3)})
    t=land+.05; say(words[k],.35); t+=.55
tw=t; say('¡Cinco manzanas! ¡Lo logramos!',.5); jump=round(tw,3)
tq=t; say('Y tú, ¿cuántas manzanas ves?',.2); t+=2.6
ans=round(t-2.6,3); tb=t; say('¡Hasta pronto!',.3); END=round(t+1.6,3)
json.dump({'events':events,'drops':drops,'jump':jump,'ask':round(tq,3),'ans':ans,'bye':round(tb,3),'END':END},open('timeline.json','w'),ensure_ascii=False,indent=1)
# ---- mezcla
N=int((END+.5)*SR); out=np.zeros(N,np.float32)
def add(x,t0,g=1.):
    i=int(t0*SR); out[i:i+len(x)]+=x[:max(0,N-i)]*g
for t0,y in clips: add(y,t0,.9)
def tone(f,d,dec=6,kind='sin'):
    m=np.arange(int(d*SR))/SR; s=np.sin(2*np.pi*f*m)+.3*np.sin(2*np.pi*2*f*m)
    return (s*np.exp(-m*dec)).astype(np.float32)*.35
pent=[523.25,587.33,659.25,783.99,880.0]
for d in drops:
    m=np.arange(int(.9*SR))/SR; sw=(np.sin(2*np.pi*(700-500*m/.9)*m)*.12*(m/.9)).astype(np.float32); add(sw,d['t0'])         # caída
    m=np.arange(int(.25*SR))/SR; add((np.sin(2*np.pi*(180*np.exp(-m*14)+60)*m)*np.exp(-m*16)*.5).astype(np.float32),d['land'])  # golpe
    add(tone(pent[d['k']]*2,.7,5),d['land']+.02,.55)
for i,f in enumerate((523.25,659.25,783.99,1046.5,1318.5)): add(tone(f,.9,4),jump+i*.09,.5)  # fanfarria
m=np.arange(int(.3*SR))/SR; add((np.sin(2*np.pi*(200+400*m/.3)*m)*np.exp(-m*5)*.3).astype(np.float32),jump+.55)  # boing
# música suave
bpm=96;beat=60/bpm;mus=np.zeros(N,np.float32)
chords=[(261.6,329.6,392.0),(220.0,261.6,329.6),(174.6,220.0,261.6),(196.0,246.9,392.0)]
for b in range(int((END+.5)/beat)):
    ch=chords[(b//4)%4];t0=b*beat;m=np.arange(int(beat*SR))/SR
    n_=ch[b%3]*2; s=(np.sin(2*np.pi*n_*m)*np.exp(-m*5)*.25).astype(np.float32); i=int(t0*SR); mus[i:i+len(s)]+=s[:max(0,N-i)]
    if b%4==0:
        s2=(np.sin(2*np.pi*ch[0]/2*m)*np.exp(-m*2.5)*.3).astype(np.float32); mus[i:i+len(s2)]+=s2[:max(0,N-i)]
mus*=np.clip(np.arange(N)/SR/1.5,0,1)*np.clip((END+.5-np.arange(N)/SR)/1.2,0,1)
out=out+mus*.45
out=out/max(.001,np.abs(out).max())*.88
w=wave.open('episodio.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
print('END',END,'eventos',len(events))
