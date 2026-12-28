#!/usr/bin/env python3
# 既存の短いスレに、レスを足す。 使い方: python3 tools/extend.py data.py
#
# data.py の書き方:
#   T={}
#   T[120]=dict(k=2, posts="""
#   にこ|水の術、すごそう〜♪
#   ジニーのおじいちゃん|>>@1 水の術は、島の水路を守るのに役立つのじゃ
#   """)
#
# k       … 足すレスを、スレの終わりの何レス手前に入れるか(しめの言葉を最後に残す)。0なら末尾。
# posts   … 1行に1レス。「名前|本文」。
# >>@N    … 「足した中のN番目のレス」へのアンカー(番号は自動で計算される)。
# >>N     … 既存のレスN番へのアンカー(Nが足す場所より前のとき)。
# 足す場所より後ろ(しめのレス)にあった >>N は、足した数だけ、自動でずれる。
# fix={番号:'本文'}      … 既存のレスの本文を書き換える(ルール違反を直すとき)
# after=[('古い文','新しい文')] … 最後のレスの文字を置き換える
#
# 1レス1行の古い形式のスレにだけ使える。1行にまとまった新しい形式のスレは、先にほどく:
#   python3 tools/explode.py <id> ...
import re,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import days
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
data=sys.argv[1]
exec(open(data,encoding='utf-8').read())
f=os.path.join(root,'src','th.js')
src=open(f,encoding='utf-8').read()
lines=src.split('\n')
pr=re.compile(r"^\['([^']*)','(.*)'\](,|\]\},)$")
def esc(s): return s.replace('\\','\\\\').replace("'","\\'")
def shift(txt,p,m):
    def f(mo):
        a=int(mo.group(1)); b=mo.group(2)
        a2=a+m if a>=p else a
        if b:
            b2=int(b); b2=b2+m if b2>=p else b2
            return '>>%d-%d'%(a2,b2)
        return '>>%d'%a2
    return re.sub(r'>>(\d+)(?:-(\d+))?',f,txt)
total=0
for tid,d in T.items():
    i0=next(i for i,l in enumerate(lines) if l.startswith('{id:%d,'%tid))
    j=i0+1
    while not lines[j].endswith(']]},'): j+=1
    posts=[]
    for i in range(i0+1,j+1):
        mo=pr.match(lines[i]); assert mo,('このスレは1レス1行ではありません。tools/explode.py で先にほどいてください',tid,i,lines[i][:80])
        posts.append([mo.group(1),mo.group(2)])
    L=len(posts)
    for n,txt in d.get('fix',{}).items(): posts[n-1][1]=esc(txt)
    new=[x.split('|',1) for x in d['posts'].strip().split('\n') if x.strip()]
    m=len(new); k=d['k']
    if m:
        p=L-k+1
        newposts=[[nm,esc(re.sub(r'>>@(\d+)',lambda mo:'>>%d'%(p-1+int(mo.group(1))),tx))] for nm,tx in new]
        tail=posts[L-k:]
        for t in tail: t[1]=shift(t[1],p,m)
        posts=posts[:L-k]+newposts+tail
        days.added(tid,L-k)
    for old,newt in d.get('after',[]):
        assert old in posts[-1][1],(tid,old)
        posts[-1][1]=posts[-1][1].replace(old,newt)
    out=["['%s','%s']%s"%(nm,tx,']},' if n==len(posts)-1 else ',') for n,(nm,tx) in enumerate(posts)]
    lines[i0+1:j+1]=out
    total+=m
    print(tid,'レス数',L,'->',len(posts))
open(f,'w',encoding='utf-8').write('\n'.join(lines))
print('足したレス',total)
