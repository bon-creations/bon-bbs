#!/usr/bin/env python3
# 1行にまとまった新しい形式のスレを、1レス1行にほどく(extend.py を使う前に)。
# 使い方: python3 tools/explode.py 240 244 245
import re,sys,os
f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','th.js')
ids=set(sys.argv[1:])
out=[]
for l in open(f,encoding='utf-8').read().split('\n'):
    m=re.match(r"^(\{id:(\d+),t:'.*?',tag:'.*?',p:\[)(\[.*\])\]\}(,?)$",l)
    if m and m.group(2) in ids:
        body=m.group(3)
        posts=re.findall(r"\['[^']*(?:\\'[^']*)*','.*?'\](?=,\[|$)",body)
        assert posts and ','.join(posts)==body,m.group(2)
        out.append(m.group(1))
        for i,p in enumerate(posts): out.append(p+(']},' if i==len(posts)-1 else ','))
        if m.group(4)=='': out[-1]=out[-1][:-1]
        print('ほどいた',m.group(2),len(posts))
        continue
    out.append(l)
open(f,'w',encoding='utf-8').write('\n'.join(out))
