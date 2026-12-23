// 呼称チェック: 書きこみ者ごとの「ほかのボンの呼び方」と実際のレスを比べる
// 使い方: node tools/yobi.js [スレid]  (違反を一覧)
const fs=require('fs');const src=fs.readFileSync(__dirname+'/../bbs.js','utf8');
const i=src.indexOf('var TH=[');const j=src.indexOf('\n];',i);const TH=eval(src.slice(i+7,j+3));
const S='さん',C='ちゃん',Y='',T='っち',M='さま',SE='先生';
const D={赤いアタシ:Y,にこ:C,副館長さん:Y,ひょえ:S,おひつのとなり:T,ねむ:Y,そでかくし:S,かんづめボン:S,
早起き駅員:S,やわらか先生:S,番台のあねご:C,見まわり係:S,切手あつめ:C,焼きたて試食係:C,町の記者さん:S,おまけ多め:Y,心配性さん:S,本のしおり:S,
ハンコまっすぐ:M,一人遊び:Y,ジニー:C,ボルス様:Y,酒場の歌い手:C,ギュスターヴ13世:Y,商店街のおれ:Y,ジニーのおじいちゃん:C,赤ずきん:C,置き物:Y,
野生の勘:Y,めらめら:Y,リッチ:C,ジニーのお母さん:C,めぐみの雨:S,自由な園長:S,にやにやてぃーちゃー:C,知恵袋:C,くじらツイン:S,古着あつめ:S,おにぎり届け係:S,畑しごと:S,ひだまりのよもぎ:S};
const KIDS=['くじらツイン','古着あつめ','おにぎり届け係'],TEACH=['めぐみの雨','自由な園長','にやにやてぃーちゃー','やわらか先生'].slice(0,3);
const KIDSALL=['ひょえ',...KIDS];
const KIDCALL=['そでかくし','かんづめボン','早起き駅員','やわらか先生','町の記者さん','おまけ多め','心配性さん','本のしおり','ハンコまっすぐ'];
const SEVEN=['赤いアタシ','にこ','おひつのとなり','ねむ','そでかくし','副館長さん','ひょえ'];
function want(w,n){
 if(w==='かんづめボン'&&n==='副館長さん')return null;
 if(n==='ひだまりのよもぎ')return SE;
 if(TEACH.includes(w)&&(KIDSALL.includes(n)||SEVEN.includes(n)))return C;
 if(KIDS.includes(w)&&KIDSALL.includes(n))return C;
 if(w==='ひょえ'&&(n==='にこ'||KIDS.includes(n)))return C;
 if(n==='ひょえ'){if(w==='にこ'||KIDCALL.includes(w))return C;return D[w]===Y||D[w]===T?D[w]:S}
 if(KIDS.includes(n)&&KIDCALL.includes(w))return C;
 return D[w]}
const names=Object.keys(D).filter(n=>n!=='副館長さん'||true);
const only=process.argv[2]?+process.argv[2]:0;let n=0;const by={};
TH.forEach(t=>{if(only&&t.id!==only)return;t.p.forEach((p,k)=>{const w=p[0];if(!(w in D))return;const txt=String(p[1]).replace(/^>>\d+(-\d+)?\s*/,'');
 names.forEach(o=>{if(o===w||o==='副館長さん')return;let r=0;while((r=txt.indexOf(o,r))>=0){if(o==='ジニー'&&txt[r+o.length]==='の'){r+=o.length;continue}if((o==='にこ'&&/^[にっこ]/.test(txt.slice(r+o.length,r+o.length+1)))||(o==='ねむ'&&/^[いくけりそれ]/.test(txt.slice(r+o.length,r+o.length+1)))||(r>0&&/[ぁ-んァ-ヶー]/.test(txt[r-1])&&o.length<=3)){r+=o.length;continue}const rest=txt.slice(r+o.length,r+o.length+3);
  const suf=rest.startsWith('さん')?S:rest.startsWith('ちゃん')?C:rest.startsWith('っち')?T:rest.startsWith('さま')?M:rest.startsWith('先生')?SE:Y;const wt=want(w,o);
  const isAnchor=txt.slice(Math.max(0,r-1),r)==='>';
  if(wt!==null&&suf!==wt&&!(suf===Y&&isAnchor&&false)){n++;const key=w+'→'+o;by[key]=by[key]||[];by[key].push(t.id+'/'+(k+1)+'('+(suf||'なし')+'→'+(wt||'なし')+')')}
  r+=o.length}})})});
Object.entries(by).sort((a,b)=>b[1].length-a[1].length).slice(0,400).forEach(([k,v])=>console.log(k,v.length,v.slice(0,3).join(' ')));console.log('違反の候補',n,'件');
