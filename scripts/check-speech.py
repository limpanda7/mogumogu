"""음성이 한자를 잘못 읽는 대사를 찾는다.

사용: python3 scripts/check-speech.py [애니 id]   (numpy, scipy, ffmpeg 필요)
한자 하나를 후리가나로 바꾼 음성과 원래 음성을 비교해, 소리가 크게 다른 곳을 보여준다.
실서비스의 음성 함수를 호출하므로 필요할 때만 실행한다. 받은 음성은 임시 폴더에 저장해 다시 쓴다.
기준: 일부러 틀리게 읽힌 예시는 3.0~8.8, 정상은 대부분 3 미만이었다. 3~4는 억양 차이일 수도 있다.
잘못 읽으면 대사 데이터에 speech를 적는다. (README 참고)
"""
import base64, hashlib, json, os, subprocess, sys, tempfile, time, urllib.request
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor

import numpy as np
from scipy.fftpack import dct

U = 'https://asia-northeast3-mogumogu-jp.cloudfunctions.net/synthesizeSpeech'
CACHE = os.path.join(tempfile.gettempdir(), 'mogumogu-speech')
os.makedirs(CACHE, exist_ok=True)

def wav(t):
    p=f'{CACHE}/{hashlib.md5(t.encode()).hexdigest()}.mp3'
    if not os.path.exists(p):
        for k in range(4):
            try:
                r=urllib.request.Request(U,json.dumps({"data":{"text":t}}).encode(),{'Content-Type':'application/json'})
                d=json.load(urllib.request.urlopen(r,timeout=25));open(p,'wb').write(base64.b64decode(d['result']['audioContent']));break
            except Exception as e: err=e;time.sleep(5)
        else: raise err
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(float)/32768
    return x
def feat(x):
    n,h=400,160;x=np.append(x[0],x[1:]-.97*x[:-1])
    F=np.stack([x[i:i+n]*np.hamming(n) for i in range(0,len(x)-n,h)]);P=abs(np.fft.rfft(F,512))**2
    m=lambda f:2595*np.log10(1+f/700);pts=700*(10**(np.linspace(m(80),m(7600),28)/2595)-1);b=np.floor(513*pts/16000).astype(int)
    fb=np.zeros((26,257))
    for i in range(26):
        for j in range(b[i],b[i+1]): fb[i,j]=(j-b[i])/(b[i+1]-b[i])
        for j in range(b[i+1],b[i+2]): fb[i,j]=(b[i+2]-j)/(b[i+2]-b[i+1])
    E=P.sum(1);on=np.where(E>E.max()*1e-4)[0];L=np.log(P@fb.T+1e-7)[on[0]:on[-1]+1]
    C=dct(L,axis=1,norm='ortho')[:,1:14];return (C-C.mean(0))/ (C.std()+1e-9)
def dtw(a,b):
    d=np.sqrt(((a[:,None]-b[None])**2).sum(2));n,m=d.shape;c=np.full((n+1,m+1),1e9);c[0,0]=0;B={}
    for i in range(1,n+1):
        for j in range(1,m+1): c[i,j]=d[i-1,j-1]+min(c[i-1,j-1],c[i-1,j]+.3,c[i,j-1]+.3)
    i,j=n,m;path=[]
    while i and j:
        path.append(d[i-1,j-1]);k=np.argmin([c[i-1,j-1],c[i-1,j],c[i,j-1]]);i-=k!=2;j-=k!=1
    p=np.array(path);w=min(15,len(p));return p.mean(),np.convolve(p,np.ones(w)/w,'valid').max()

def score(pair):
    return round(float(dtw(feat(wav(pair['text'])), feat(wav(pair['kana'])))[1]), 2)

if __name__ == '__main__':
    script = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'speech-lines.mjs')
    pairs = json.loads(subprocess.run(['node', script], capture_output=True, check=True).stdout)
    if len(sys.argv) > 1:
        pairs = [p for p in pairs if p['animation'] == sys.argv[1]]
    with ThreadPoolExecutor(6) as pool:
        list(pool.map(wav, {p[key] for p in pairs for key in ('text', 'kana')}))
    with ProcessPoolExecutor(4) as pool:
        results = sorted(zip(pool.map(score, pairs), pairs), key=lambda r: -r[0])
    for value, pair in results:
        if value >= 3:
            print('오독 의심' if value >= 4 else '확인 필요', value, pair['label'], pair['text'])
    print(f'한자 {len(pairs)}곳 검사 완료')
