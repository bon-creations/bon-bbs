// ひょえのルール違反と、同じボンの連続発言を調べる: node tools/kscan.js [スレid ...]
// ・小さい文字(ぁぃぅぇぉ)と、禁止した語尾「だな」を使っていない ・前後2レス以内に別のボンがいる
const NN=['ななしボン','合言葉はボーン！','二度寝の専門家','しょボン','本体はほっぺ','誰にも言うな（全員知ってる）','片づけた（端に寄せた）','ほやほや返りの名無しさん','しりとりしよう！「ボン」からね！','ナナシライフ！','会議中（ほっぺだけ出席）','行事は食べる専門','近所で迷子','ぼんボン梵BON','挿絵だけ読破','この項目は昼寝中です','ざっくり言うとボン','話せば3時間','尊くてほっぺ崩壊','おこづかいは旅に出た','どんと来い(小声)','ほやほやじゃないもん！','名も無きアニマ','付箋を読んだボン'];
const {TH}=require('./lib');
const ids=process.argv.slice(2).map(Number);
let n=0,bad=0;
TH.forEach(t=>t.p.forEach((p,i)=>{
 if(p[0]!=='ひょえ(○△○)')return;n++;
 const tx=p[1];let why=[];
 if(/[ぁぃぅぇぉ]/.test(tx))why.push('small');
 if(/だな/u.test(tx))why.push('dana');
 let ok=false;for(let d=-2;d<=2;d++){if(!d)continue;const q=t.p[i+d];if(q&&!NN.includes(q[0])&&q[0]!=='ひょえ(○△○)')ok=true}
 if(!ok)why.push('alone');
 if(why.length){bad++;console.log(t.id,i+1,why.join(),tx.slice(0,50))}
}));
console.log('ひょえ(○△○)',n,'レス / 違反',bad,'(0が正しい)');
(ids.length?ids:TH.map(t=>t.id)).forEach(id=>{const t=TH.find(x=>x.id===id);if(!t)return;
 for(let i=1;i<t.p.length;i++)if(t.p[i][0]===t.p[i-1][0]&&!NN.includes(t.p[i][0])&&!t.p[i][1].startsWith('>>'))console.log('同じボンが連続',id,i+1,t.p[i][0])});
