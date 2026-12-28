#!/usr/bin/env python3
# 新しいスレを bbs.js に足して、BUMP(更新順)の先頭にも入れる。 使い方: python3 tools/new_thread.py data.py
#
# data.py の書き方:
#   T={}
#   T[271]=("【話題】スレのタイトル","板の名前,もうひとつの板","""[a]かんづめボン|1レス目の本文
#   ななしボン|>a おつボン
#   ハッピーアンテナ|>>で返事するときは「>名前 」と書く。名前のボンの、直前のレスへのアンカーになる
#   ななしボン|おつボン""")
#
# [a]…… 1行目などの先頭につけると、そのレスに「a」という名前がつく。あとから「>a 」で、そのレスを指せる。
# >名前 本文 … その名前のボンの、いちばん近い前のレスへの >>番号 に、自動で直る。
# 本文の途中で改行したいときは、次の行に、そのまま続けて書く(「名前|」の形でない行は、前のレスの続き)。
import re,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import days
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
exec(open(sys.argv[1],encoding='utf-8').read())
def q(x):return x.replace("\\","\\\\").replace("'","\\'")
blks=[];ids=[]
for tid,(title,tag,P) in T.items():
    raw=P.split('\n');lines=[]
    for l in raw:
        if '|' in l.split('」')[0].split('…')[0] or not lines: lines.append(l)
        else: lines[-1]+='\\n'+l
    lab={};names=[];texts=[]
    for k,l in enumerate(lines,1):
        m=re.match(r'\[(\w)\](.*)',l)
        if m:lab[m.group(1)]=k;l=m.group(2)
        n,t=l.split('|',1);names.append(n);texts.append(t)
    last={};posts=[]
    for k,(n,t) in enumerate(zip(names,texts),1):
        m=re.match(r'>(\S+) ',t)
        if m:
            r=m.group(1);tgt=int(r[1:]) if re.fullmatch(r'>\d+',r) else (lab[r] if r in lab else last[r])
            t='>>%d '%tgt+t[m.end():]
        last[n]=k;posts.append((n,t))
    out=",".join("['%s','%s']"%(q(n),q(t)) for n,t in posts)
    blks.append("{id:%d,t:'%s',tag:'%s',p:[%s]}"%(tid,q(title),tag,out));ids.append(tid);print(tid,len(posts),'レス')
f=os.path.join(root,'src','th.js')
s=open(f,encoding='utf-8').read()
A="\n];\n";assert s.endswith(A)
s=s[:-len(A)]+",\n"+",\n".join(blks)+A
open(f,'w',encoding='utf-8').write(s)
for i in ids: days.new(i)
f=os.path.join(root,'src','app.js')
s=open(f,encoding='utf-8').read()
s=s.replace("var BUMP=[","var BUMP=["+",".join(str(i) for i in reversed(ids))+",",1)
open(f,'w',encoding='utf-8').write(s)

import subprocess;subprocess.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'spread.py')])
