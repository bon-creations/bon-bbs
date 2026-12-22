// ころころほっぺのルール違反と、同じボンの連続発言を調べる: node tools/kscan.js [スレid ...]
// ・小さい文字(ぁぃぅぇぉ)を使っていない ・前後2レス以内に別のボン(ななしボン以外)がいる
const {TH}=require('./lib');
const ids=process.argv.slice(2).map(Number);
let n=0,bad=0;
TH.forEach(t=>t.p.forEach((p,i)=>{
 if(p[0]!=='ころころほっぺ')return;n++;
 const tx=p[1];let why=[];
 if(/[ぁぃぅぇぉ]/.test(tx))why.push('small');
 let ok=false;for(let d=-2;d<=2;d++){if(!d)continue;const q=t.p[i+d];if(q&&q[0]!=='ななしボン'&&q[0]!=='ころころほっぺ')ok=true}
 if(!ok)why.push('alone');
 if(why.length){bad++;console.log(t.id,i+1,why.join(),tx.slice(0,50))}
}));
console.log('ころころほっぺ',n,'レス / 違反',bad,'(0が正しい)');
(ids.length?ids:TH.map(t=>t.id)).forEach(id=>{const t=TH.find(x=>x.id===id);if(!t)return;
 for(let i=1;i<t.p.length;i++)if(t.p[i][0]===t.p[i-1][0]&&t.p[i][0]!=='ななしボン'&&!t.p[i][1].startsWith('>>'))console.log('同じボンが連続',id,i+1,t.p[i][0])});
