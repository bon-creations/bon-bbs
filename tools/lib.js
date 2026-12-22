// bbs.js から TH(スレのデータ)を読み込む共通部品。どこから実行してもOK。
const fs=require('fs'),path=require('path');
const file=path.join(__dirname,'..','bbs.js');
const src=fs.readFileSync(file,'utf8');
const i=src.indexOf('var TH=['),j=src.indexOf('\n];\nvar IDS=');
if(i<0||j<0)throw new Error('bbs.js の形が想定と違います(var TH=[ ... ];var IDS=)');
const TH=eval(src.slice(i+7,j+2));
module.exports={TH,src,file};
