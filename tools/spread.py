#!/usr/bin/env python3
# 一覧(BUMP)で、同じボンが立てたスレ・同じ【シリーズ】のスレが連続しないように、並びをばらす。 使い方: python3 tools/spread.py
# 先頭から順に「直前と立てた人がちがう、いちばん近いスレ」を選ぶ(順番は、なるべく元のまま)。
import re,os,json
f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','app.js')
s=open(f,encoding='utf-8').read()
THS=open(os.path.join(os.path.dirname(f),'th.js'),encoding='utf-8').read()
m=re.search(r'var BUMP=\[([^\]]*)\]',s);B=[int(x) for x in m.group(1).split(',') if x.strip()]
import subprocess
op={};ser={}
D=json.loads(subprocess.check_output(['node','-e',"const {TH}=require('./tools/lib');console.log(JSON.stringify(TH.map(t=>[t.id,t.t,t.p[0][0]])))"],cwd=os.path.join(os.path.dirname(f),'..')))
for a,t,b in D:
    op[a]=b;mm=re.match(r'【([^】]*)】',t);ser[a]=mm.group(1) if mm else None
def same(a,b):
    return op.get(a)==op.get(b) or (ser.get(a) is not None and ser.get(a)==ser.get(b))
def spread(B):
    rest=list(B);out=[]
    while rest:
        k=next((i for i,x in enumerate(rest) if not out or not any(same(o,x) for o in out[-3:])),None)
        if k is None:k=next((i for i,x in enumerate(rest) if not out or not same(out[-1],x)),0)
        out.append(rest.pop(k))
    return out
N=spread(B)
if N!=B:
    s=s[:m.start(1)]+",".join(map(str,N))+s[m.end(1):];open(f,'w',encoding='utf-8').write(s)
run=sum(1 for a,b in zip(N,N[1:]) if same(a,b))
print('並べかえ後の連続:',run,'件')
