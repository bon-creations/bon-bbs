// 短いスレの一覧(ふくらませる候補): node tools/short.js [しきい値=30] [除外id,id,...]
// 「お知らせ・新機能」板と、管理用スレ(140, 141)は、除く。
const {TH}=require('./lib');
const lim=+process.argv[2]||30;
const skip=new Set([140,141].concat((process.argv[3]||'').split(',').filter(Boolean).map(Number)));
const r=TH.filter(t=>t.p.length<lim&&!skip.has(t.id)&&t.tag.split(',').indexOf('お知らせ・新機能')<0).sort((a,b)=>a.p.length-b.p.length||a.id-b.id);
console.log(r.length+'本');r.forEach(t=>console.log(t.id,t.p.length,t.tag,t.t));
