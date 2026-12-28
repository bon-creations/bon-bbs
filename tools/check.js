// 全体チェック: node tools/check.js
// ・>>N のアンカーが自分より後ろ/0以下を指していないか
// ・本名(おこボン等)の混入(2026-12-23にルール変更で、本名もOK。「name」は参考表示のみ)
// 既知の例外: スレ41/131/146の「name」、スレ77/169の「anchor」(安価スレなので意図的)
const {TH}=require('./lib');
const names=/(おこ|にこ|ひょえ|もぐ|ねむ|てれ|にじ|ふみ|ゆげ|ミカ|イシス|サルゴン|モイ|トーワ|ボルス|ギュス|ウィル|ジニー|ディアナ|コーデリア)ボン/;
let bad=0;
for(let k=0;k<TH.length;k++){if(!(k in TH)||!TH[k]||!TH[k].tag){console.log('HOLE',k,'(,, が混ざっている)');bad+=100}}
TH.forEach(t=>t.p.forEach((p,i)=>{
  [...p[1].matchAll(/>>(\d+)/g)].forEach(x=>{const n=+x[1];if(n>=i+1||n<1){bad++;console.log('anchor',t.id,i+1,p[1].slice(0,30))}});
  if(names.test(p[1]))console.log('name',t.id,i+1,p[1].slice(0,40));
}));
console.log(TH.length,'threads',TH.reduce((s,t)=>s+t.p.length,0),'posts',bad,'bad(基準は4)');

// 更新順(BUMP)の もれ・二重・ない番号
{const m=require('fs').readFileSync(require('path').join(__dirname,'../src/app.js'),'utf8').match(/var BUMP=\[([^\]]*)\]/);
const b=m[1].split(',').map(Number),ids=TH.map(t=>t.id);
// id172以下の古いスレは、もともと BUMP に入れていない
const miss=ids.filter(i=>i>172&&!b.includes(i)),dup=b.filter((x,i)=>b.indexOf(x)!==i),none=b.filter(x=>!ids.includes(x));
console.log('BUMP もれ',miss.length,'/ 二重',dup.length,'/ ないスレ',none.length,miss.length+dup.length+none.length?JSON.stringify({miss,dup,none}):'OK')}

// 投稿日(src/dates.js): ぜんぶのスレにあるか、日が もどらないか
{const src=require('fs').readFileSync(require('path').join(__dirname,'../src/dates.js'),'utf8');const DAYS=eval('('+src.replace(/^var DAYS=/,'').replace(/;\s*$/,'')+')');
const ng=TH.filter(t=>{const a=DAYS[t.id];if(!a)return true;let d=a[0],i=0;return a.slice(1).some(([x,y])=>{const bad=x<=i||x>=t.p.length||y<d;i=x;d=y;return bad})}).map(t=>t.id);
console.log('投稿日 NG',ng.length,ng.length?ng.join(','):'OK')}
