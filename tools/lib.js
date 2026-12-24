// スレのデータ(TH)を src/th.js から読み込む共通部品。どこから実行してもOK。
const fs=require('fs'),path=require('path');
const file=path.join(__dirname,'..','src','th.js');
const src=fs.readFileSync(file,'utf8');
if(!/^var TH=\[/.test(src))throw new Error('src/th.js の形が想定と違います(var TH=[ ... ];)');
const TH=eval(src.replace(/^var TH=/,'').replace(/;\s*$/,''));
module.exports={TH,src,file};
