// 板(タグ)の一覧と本数、いちばん大きいスレidを表示: node tools/tags.js
const {TH}=require('./lib');
const c={};TH.forEach(t=>t.tag.split(',').forEach(x=>c[x]=(c[x]||0)+1));
console.log(Object.entries(c).map(x=>x.join(':')).join('  '));
console.log('最大のスレid:',Math.max(...TH.map(t=>t.id)));
