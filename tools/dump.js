// スレの中身を番号つきで表示: node tools/dump.js 45 52 ...
const {TH}=require('./lib');
process.argv.slice(2).map(Number).forEach(id=>{const t=TH.find(x=>x.id===id);if(!t){console.log('なし',id);return}
 console.log('=== '+id+' | '+t.t+' | '+t.tag+' | '+t.p.length);t.p.forEach((p,i)=>console.log((i+1)+' '+p[0]+'｜'+p[1]));});
