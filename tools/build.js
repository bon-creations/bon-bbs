// src/th.js(スレ全文) と src/app.js(画面の動き) から、bbs.js と data/c*.js を作る。
// 使い方: node tools/build.js   (bump.sh の中でも呼ばれる)
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const th=fs.readFileSync(path.join(root,'src/th.js'),'utf8');
const app=fs.readFileSync(path.join(root,'src/dates.js'),'utf8')+fs.readFileSync(path.join(root,'src/app.js'),'utf8');
const TH=eval(th.replace(/^var TH=/,'').replace(/;\s*$/,''));
const LIM=90000;let k=0,cur={},size=0,out=[];
function flush(){if(!Object.keys(cur).length)return;out.push(['c'+k,cur]);k++;cur={};size=0}
TH.forEach(t=>{const j=JSON.stringify(t.p);if(size&&size+j.length>LIM)flush();t.c=k;cur[t.id]=t.p;size+=j.length});flush();
const dir=path.join(root,'data');fs.mkdirSync(dir,{recursive:true});
fs.readdirSync(dir).forEach(f=>{if(/^c\d+\.js$/.test(f))fs.unlinkSync(path.join(dir,f))});
out.forEach(([n,o])=>{fs.writeFileSync(path.join(dir,n+'.js'),'BBSD('+JSON.stringify(+n.slice(1))+','+JSON.stringify(o)+');\n')});
const q=s=>"'"+s.replace(/\\/g,'\\\\').replace(/'/g,"\\'")+"'";
const meta=TH.map(t=>'{id:'+t.id+',t:'+q(t.t)+',tag:'+q(t.tag)+',c:'+t.c+',n:'+t.p.length+',p:['+JSON.stringify(t.p[0])+']}').join(',\n');
const head='(function(){\nvar TH=[\n'+meta+'\n];\nvar NCH='+k+';\nTH.forEach(function(t){t.p.length=t.n});\n';
fs.writeFileSync(path.join(root,'bbs.js'),head+app);
console.log('threads',TH.length,'chunks',k,'bbs.js',(head.length+app.length)+' bytes');
