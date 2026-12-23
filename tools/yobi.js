// 呼称チェック: 書きこみ者ごとの「ほかのボンの呼び方」と実際のレスを比べる
// 使い方: node tools/yobi.js [スレid]  (違反を一覧)
const fs=require('fs');const src=fs.readFileSync(__dirname+'/../bbs.js','utf8');
const i=src.indexOf('var TH=[');const j=src.indexOf('\n];',i);const TH=eval(src.slice(i+7,j+3));
const S='さん',C='ちゃん',Y='',T='っち',M='さま',SE='先生';
const D={赤いアタシ:Y,'にこにこ(ˊ▽ˋ )':C,副館長さん:Y,'ひょえ(○△○)':S,おひつのとなり:T,ねむ:Y,そでかくし:S,'かんづめコレクター@管理ボン':S,
早起き駅員:S,しろ先生:S,番台のあねご:C,見まわり係:S,切手あつめ:C,'もこ@パン屋':C,町の記者さん:S,おまけ多め:Y,心配性さん:S,本のしおり:S,
'まどか@役場':M,一人遊び:Y,'ジニー@見習いディガー':C,ボルス様:Y,酒場の歌い手:C,ギュスターヴ13世:Y,商店街のおれ:Y,ジニーのおじいちゃん:C,赤ずきん:C,モイ:Y,
'トーワ@野生の勘':Y,サルゴン:Y,'リッチ@ジニーの親父':C,ジニーのお母さん:C,'ぐみ先生':S,自由な園長:S,'えだ先生':C,知恵袋:C,いろは:S,古着あつめ:S,りり:S,'たがや@農家':S,ひだまりのよもぎ:S};
const KIDS=['いろは','古着あつめ','りり'],TEACH=['ぐみ先生','自由な園長','えだ先生','しろ先生'].slice(0,3);
const KIDSALL=['ひょえ(○△○)',...KIDS];
const KIDCALL=['そでかくし','かんづめコレクター@管理ボン','早起き駅員','しろ先生','町の記者さん','おまけ多め','心配性さん','本のしおり','まどか@役場'];
const SEVEN=['赤いアタシ','にこにこ(ˊ▽ˋ )','おひつのとなり','ねむ','そでかくし','副館長さん','ひょえ(○△○)'];
function want(w,n){
 if(w==='かんづめコレクター@管理ボン'&&n==='副館長さん')return null;
 if(n==='ひだまりのよもぎ')return SE;
 if(TEACH.includes(w)&&(KIDSALL.includes(n)||SEVEN.includes(n)))return C;
 if(KIDS.includes(w)&&KIDSALL.includes(n))return C;
 if(w==='ひょえ(○△○)'&&(n==='にこにこ(ˊ▽ˋ )'||KIDS.includes(n)))return C;
 if(n==='ひょえ(○△○)'){if(w==='にこにこ(ˊ▽ˋ )'||KIDCALL.includes(w))return C;return D[w]===Y||D[w]===T?D[w]:S}
 if(KIDS.includes(n)&&KIDCALL.includes(w))return C;
 return D[w]}
const names=Object.keys(D).filter(n=>n!=='副館長さん'||true);
const only=process.argv[2]?+process.argv[2]:0;let n=0;const by={};
TH.forEach(t=>{if(only&&t.id!==only)return;t.p.forEach((p,k)=>{const w=p[0];if(!(w in D))return;const txt=String(p[1]).replace(/^>>\d+(-\d+)?\s*/,'');
 names.forEach(o=>{if(o===w||o==='副館長さん')return;let r=0;while((r=txt.indexOf(o,r))>=0){if(o==='ジニー@見習いディガー'&&txt[r+o.length]==='の'){r+=o.length;continue}if((o==='にこにこ(ˊ▽ˋ )'&&/^[にっこ]/.test(txt.slice(r+o.length,r+o.length+1)))||(o==='ねむ'&&/^[いくけりそれ]/.test(txt.slice(r+o.length,r+o.length+1)))||(r>0&&/[ぁ-んァ-ヶー]/.test(txt[r-1])&&o.length<=3)){r+=o.length;continue}const rest=txt.slice(r+o.length,r+o.length+3);
  const suf=rest.startsWith('さん')?S:rest.startsWith('ちゃん')?C:rest.startsWith('っち')?T:rest.startsWith('さま')?M:rest.startsWith('先生')?SE:Y;const wt=want(w,o);
  const isAnchor=txt.slice(Math.max(0,r-1),r)==='>';
  if(wt!==null&&suf!==wt&&!(suf===Y&&isAnchor&&false)){n++;const key=w+'→'+o;by[key]=by[key]||[];by[key].push(t.id+'/'+(k+1)+'('+(suf||'なし')+'→'+(wt||'なし')+')')}
  r+=o.length}})})});
Object.entries(by).sort((a,b)=>b[1].length-a[1].length).slice(0,400).forEach(([k,v])=>console.log(k,v.length,v.slice(0,3).join(' ')));console.log('違反の候補',n,'件');
