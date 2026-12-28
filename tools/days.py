# src/dates.js の 読み書き(extend.py・new_thread.py が使う)
import json,os,re,datetime
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','dates.js')
def today():
    now=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date()
    return (now-datetime.date(2026,10,1)).days
def load():
    return {int(k):json.loads(v) for k,v in re.findall(r'^(\d+):(\[.*\]),?$',open(F,encoding='utf-8').read(),re.M)}
def save(d):
    open(F,'w',encoding='utf-8').write('var DAYS={\n'+',\n'.join('%d:%s'%(k,json.dumps(v,separators=(',',':'))) for k,v in sorted(d.items()))+'\n};\n')
def added(tid,pos):
    """pos(0はじまり)から後ろを 今日の日付にする"""
    d=load();a=d[tid];t=max(today(),a[-1][1] if len(a)>1 else a[0])
    d[tid]=[a[0]]+[b for b in a[1:] if b[0]<pos]+[[pos,t]] if pos>0 else [t]
    save(d)
def new(tid):
    d=load();d[tid]=[today()];save(d)
