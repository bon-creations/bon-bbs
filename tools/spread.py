#!/usr/bin/env python3
# 一覧(BUMP)で、同じボンが立てたスレ・同じ【シリーズ】のスレが連続しないように、並びをばらす。 使い方: python3 tools/spread.py
# 先頭から順に、手前の10本のなかから「板(タグ)・シリーズ・立てた人が、少し前と重ならない」スレを、番号から決まる疑似ランダムで選ぶ。
# (同じ板が1つおきに出てくる、をふせぐため。実行するたびに結果がかわらないよう、乱数は固定。)
import re,os,json
f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','app.js')
s=open(f,encoding='utf-8').read()
THS=open(os.path.join(os.path.dirname(f),'th.js'),encoding='utf-8').read()
m=re.search(r'var BUMP=\[([^\]]*)\]',s);B=[int(x) for x in m.group(1).split(',') if x.strip()]
import subprocess
op={};ser={}
D=json.loads(subprocess.check_output(['node','-e',"const {TH}=require('./tools/lib');console.log(JSON.stringify(TH.map(t=>[t.id,t.t,t.p[0][0],t.tag])))"],cwd=os.path.join(os.path.dirname(f),'..')))
tg={}
for a,t,b,g in D:
    op[a]=b;mm=re.match(r'【([^】]*)】',t);ser[a]=mm.group(1) if mm else None;tg[a]=set(x for x in g.split(',') if x)
def same(a,b):
    return op.get(a)==op.get(b) or (ser.get(a) is not None and ser.get(a)==ser.get(b))
def h(a,n):return (a*2654435761+n*40503+12345)%1000003
def tagclash(a,out,k):return any(tg.get(a,set())&tg.get(o,set()) for o in out[-k:])
def spread(B):
    rest=list(B);out=[]
    while rest:
        W=rest[:10];n=len(out)
        def ok(x,tk,sk,pk):
            return (not tagclash(x,out,tk)) and not any(ser.get(x) is not None and ser.get(x)==ser.get(o) for o in out[-sk:]) and not any(op.get(x)==op.get(o) for o in out[-pk:])
        c=None
        for tk,sk,pk in ((5,8,4),(4,6,3),(3,4,2),(2,3,1),(0,1,1)):
            c=[x for x in W if ok(x,tk,sk,pk)]
            if c:break
        if not c:c=[W[0]]
        pick=min(c,key=lambda x:h(x,n))
        rest.remove(pick);out.append(pick)
    return out
N=spread(B)
if N!=B:
    s=s[:m.start(1)]+",".join(map(str,N))+s[m.end(1):];open(f,'w',encoding='utf-8').write(s)
run=sum(1 for a,b in zip(N,N[1:]) if same(a,b))
for d in (1,2,3):print('同じ板が',d,'つ先:',sum(1 for i in range(len(N)-d) if tg[N[i]]&tg[N[i+d]]),'件')
print('並べかえ後の連続:',run,'件')
