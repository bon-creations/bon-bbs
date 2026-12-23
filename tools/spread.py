#!/usr/bin/env python3
# 一覧(BUMP)で、同じボンが立てたスレが連続しないように、並びをばらす。 使い方: python3 tools/spread.py
# 先頭から順に「直前と立てた人がちがう、いちばん近いスレ」を選ぶ(順番は、なるべく元のまま)。
import re,os,json
f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','bbs.js')
s=open(f,encoding='utf-8').read()
m=re.search(r'var BUMP=\[([^\]]*)\]',s);B=[int(x) for x in m.group(1).split(',') if x.strip()]
op={int(a):b for a,b in re.findall(r"\{id:(\d+),t:'(?:[^'\\]|\\.)*',tag:'[^']*',p:\[\['((?:[^'\\]|\\.)*)'",s)}
def spread(B):
    rest=list(B);out=[]
    while rest:
        prev=op.get(out[-1]) if out else None
        k=next((i for i,x in enumerate(rest) if op.get(x)!=prev),0)
        out.append(rest.pop(k))
    return out
N=spread(B)
if N!=B:
    s=s[:m.start(1)]+",".join(map(str,N))+s[m.end(1):];open(f,'w',encoding='utf-8').write(s)
run=sum(1 for a,b in zip(N,N[1:]) if op.get(a)==op.get(b))
print('並べかえ後の連続:',run,'件')
