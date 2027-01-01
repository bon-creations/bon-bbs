
var IDS={'兄貴分':'taylorAni','ベテラン術士':'narcBow','物知り姉さん':'elnrBook','ギュスの父':'gus12king','無口な剣士':'gusSword','荷物持ち担当':'robertPk','お財布係':'primePurse','ヴァン先生の弟子':'meteaAxe','ギュスのお母さん':'gusMama','弟のほう':'philipB','マリー':'marieTea','ヤーデの槍':'yadeSpr','ギュス様一筋':'flinPaw','世話焼き':'leslieB','ヨハン':'johanMn','てれ':'KakushiT','もぐ':'mgmg','ららら':'lalaMusubi','古着あつめ':'minoNeko','りりぃ':'RiriLily','いろは':'irohaKjr','ぐみ先生':'GumiGumi','のんびり園長':'MikiEncho','えだ先生':'uEda','知恵袋':'mukashiT','たがや@農家':'hatakeSg','缶詰コレクター':'Sakusha','赤いアタシ':'PunPunOk','にこにこ(ˊ▽ˋ )':'LalalaNi','ひょえ(○△○)':'HyoeHyoe','おひつのとなり':'mgmg','ねむ':'nemuZzzN','そでかくし':'KakushiT','虹の記録係':'RainbowU','おたより便':'fumiStmp','番台のあねご':'MugiYuge','本のしおり':'shioriBk','早起き駅員':'IchibanH','もこ@パン屋':'AtsuAtsu','おまけ多め':'KorokkeH','気づかいノート':'odaiJiOd','しろ先生':'DrShiro','ひだまりのよもぎ':'moxaYmg','商店街の兄ちゃん':'kabuShop','まどか@役場':'madoKaHn','町の記者さん':'memoKish','まちの巡査さん':'IjouNasi','ジニーのおじいちゃん':'Will_N','赤ずきん':'CordeliA','リッチ@ジニーの親父':'horiateM','ジニーのお母さん':'jinnyMama','ジニー@見習いディガー':'GinnyDig','鋼':'13seiGus','木かげのひと':'HitoriMk','酒場の歌い手':'Isis_musik','サルゴン':'MeraMera','モイ':'JittoMoi','トーワ@野生の勘':'TowaKanX','ボルス様':'BolsSama'};
var ADMIN_NAME='缶詰コレクター',ADMIN_ID='Sakusha';
function hid(n,t){var h=0,s=t+n;for(var i=0;i<s.length;i++)h=(h*131+s.charCodeAt(i))%2176782336;var r=h.toString(36);while(r.length<8)r='0'+r;return r.slice(0,8)}
/* 板ごとの名無し(docs/RULES.md)。ななしボンと同じあつかい */
var NANASHI=['ななしボン','あとひと缶だけ','常温で保存中','ひと休みの缶','ぷにほっぺの缶','ふたが緩い缶','棚のすみの缶','からだをいたわる缶','缶けりしよう','空き缶ドラム','ラベル貼り担当','季節限定缶','転がっていった缶','(･ω･)つ[缶]','しおりを挟んだ缶','この缶は未開封です','裏の表示をご覧ください','まだ話し足りない缶','保存用と観賞用','景品はだいたい缶詰','質問を詰めた缶','ちいさい缶じゃないもん！','古地図をしまった缶','検品済みの缶','ラベルのない缶','もしものための一缶','ねこ缶じゃないよ','熟睡で熟成中','おめかし缶','給食のみかん缶','ご当地缶','空き缶職人','続きは次の缶','空き缶の鉢植え','開けてはいけない缶','本日開封','残機1缶','甘いシロップ漬け','持ち主を待つ缶','なるほどの一缶','ひと工夫の一缶','ピカピカの空き缶','特売の缶','からだ思いの缶','ラベルを見てほしい','手紙入りの缶','とっておきを開けた','夜中に開けた缶','中身偽装中','ラベルを読んだボン'];
function isNN(n){return NANASHI.indexOf(n)>=0}
function idOf(n,i,tid){return IDS[n]||hid(n,isNN(n)&&n!=='ななしボン'?'t'+tid:'t'+tid+'p'+i)}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function pad(n){return n<10?'0'+n:''+n}
var TSPEC={223:[1020,1],232:[1140,1],234:[1260,1],555:[(23*60+58+20/60),5/60]};
function base(tid){return TSPEC[tid]?TSPEC[tid][0]:6*60+(tid*53)%(15*60)}
function stp(tid){if(TSPEC[tid])return TSPEC[tid][1];var t=TH.filter(function(x){return x.id==tid})[0],n=t?t.p.length:1;return Math.min(3,(1439-base(tid))/Math.max(n,1))}
/* 投稿日: src/dates.js の DAYS。2026/10/1 から 何日目か。[最初の日,[そこから 日が かわる レス(0はじまり),日],…] */
function dayOf(tid,i){var a=DAYS[tid];if(!a)return 0;var d=a[0];for(var k=1;k<a.length&&a[k][0]<=i;k++)d=a[k][1];return d}
function dstr(d,short){var x=new Date(Date.UTC(2026,9,1)+d*86400000),m=x.getUTCMonth()+1,n=x.getUTCDate();return short?m+'/'+n:x.getUTCFullYear()+'/'+pad(m)+'/'+pad(n)+'('+'日月火水木金土'.charAt(x.getUTCDay())+')'}
function tm(tid,i){if(TSPEC[tid]){var ts=Math.round((base(tid)+i*stp(tid))*60)%86400,c0=(tid*91+i*17)%100;return dstr(dayOf(tid,i))+' '+pad(Math.floor(ts/3600))+':'+pad(Math.floor(ts%3600/60))+':'+pad(ts%60)+'.'+pad(c0)}var m=Math.floor(base(tid)+i*stp(tid)),s=(tid*37+i*53)%60,c=(tid*91+i*17)%100;return dstr(dayOf(tid,i))+' '+pad(Math.floor(m/60))+':'+pad(m%60)+':'+pad(s)+'.'+pad(c)}
var ctx={ids:[],cnt:{},ord:[],refs:{}};
function nums(s){var o=[];String(s).split(',').forEach(function(p){var m=p.match(/^(\d+)-(\d+)$/);if(m){for(var k=+m[1];k<=Math.min(+m[2],+m[1]+60);k++)o.push(k)}else if(/^\d+$/.test(p))o.push(+p)});return o}
function mkctx(t){ctx={ids:[],cnt:{},ord:[],refs:{}};t.p.forEach(function(p,i){if(p[1]==='#del')return;var id=idOf(p[0],i,t.id);ctx.ids[i]=id;ctx.cnt[id]=(ctx.cnt[id]||0)+1;ctx.ord[i]=ctx.cnt[id];var re=/>>(\d+(?:[-,]\d+)*)/g,m;while((m=re.exec(p[1]))){nums(m[1]).forEach(function(n){var a=ctx.refs[n]=ctx.refs[n]||[];if(a.indexOf(i+1)<0)a.push(i+1)})}})}
function last(t){var m=Math.floor(base(t.id)+(t.p.length-1)*stp(t.id));m=((m%1440)+1440)%1440;return dstr(dayOf(t.id,t.p.length-1),1)+' '+pad(Math.floor(m/60))+':'+pad(m%60)}
var BUMP=[561,560,559,558,341,557,556,555,554,541,539,537,535,532,531,529,526,525,524,523,522,504,491,486,482,442,423,421,420,419,418,415,375,364,360,358,356,347,345,344,343,342,246,238,216,204,202,201,164,144,143,131,123,115,113,111,110,103,102,101,99,98,93,92,90,89,83,82,75,71,55,45,43,41,33,29,23,22,18,17,15,5,3,2,374,430,479,348,411,329,399,530,352,443,478,534,527,536,384,192,538,533,540,456,320,542,313,432,488,516,483,495,373,446,520,299,481,451,493,439,528,337,332,318,484,449,477,330,518,469,400,97,323,485,445,248,363,433,302,517,489,190,194,379,412,301,196,159,509,472,441,391,490,429,475,295,410,466,335,370,267,515,328,321,361,447,444,251,401,390,431,293,480,338,193,324,125,464,450,20,349,197,244,256,331,307,7,359,519,116,186,474,340,32,254,191,369,436,422,333,247,455,378,448,508,468,310,199,198,117,96,383,521,189,458,257,250,95,367,88,511,249,245,346,317,494,25,236,148,12,269,512,381,213,223,100,336,334,195,326,462,380,427,513,371,19,413,362,487,253,316,457,404,234,409,514,126,312,406,465,297,182,281,405,268,506,179,372,176,24,288,260,279,396,470,505,416,262,14,180,388,461,240,258,507,315,473,174,235,265,226,354,459,178,377,212,228,222,498,30,467,452,376,124,385,319,263,397,471,368,417,499,403,227,394,218,339,290,87,26,13,476,6,500,261,294,289,271,232,242,183,387,205,300,285,40,181,21,510,382,241,220,276,206,357,366,282,497,4,211,277,305,389,177,365,280,266,503,460,255,425,10,42,231,203,501,214,453,229,434,175,270,454,239,106,173,398,225,496,185,264,386,150,278,402,274,184,259,502,350,210,303,208,252,243,35,492,224,221,351,272,296,187,31,438,355,81,440,286,292,219,298,287,207,233,291,428,215,392,309,209,37,308,38,437,284,304,39,395,230,217,435,16,414,353,273,36,283,393,424,188,200,407,426,463,237,275,408];
function lastm(t){var k=BUMP.indexOf(t.id);return k>=0?100000-k:base(t.id)+stp(t.id)*(t.p.length-1)}
function ikioi(t){var span=Math.max(1,(t.p.length-1)*stp(t.id))/60;return Math.round(t.p.length/span*10)/10}
var root=document.getElementById('bbs-root');
/* ---- スレの本文は data/c*.js に分けてあって、必要になったときに読みこむ ---- */
var BYID={},LOADED={},WAIT={},VER=((document.querySelector('meta[name="bbs-version"]')||{}).content)||'';
TH.forEach(function(t){BYID[t.id]=t});
window.BBSD=function(k,o){for(var id in o){if(BYID[id])BYID[id].p=o[id]}LOADED[k]=1;var w=WAIT[k];WAIT[k]=null;if(w)w.forEach(function(f){f(true)})};
function loadChunk(k,cb){if(LOADED[k]){cb(true);return}
 if(WAIT[k]){WAIT[k].push(cb);return}WAIT[k]=[cb];
 var s=document.createElement('script');s.src='data/c'+k+'.js'+(VER?'?v='+VER:'');
 /* 失敗(つながらない・中身が こわれている)は、ぜんぶ false で 知らせる。もういちど 呼べば 読みなおす */
 function fail(){s.remove();var w=WAIT[k];WAIT[k]=null;if(w)w.forEach(function(f){f(false)})}
 s.onerror=fail;s.onload=function(){if(!LOADED[k])fail();else s.remove()};document.head.appendChild(s)}
/* 読み上げ用の おしらせ(画面には 出ない) */
var LIVE=document.createElement('p');LIVE.id='bbs-live';LIVE.className='sronly';LIVE.setAttribute('role','status');LIVE.setAttribute('aria-live','polite');document.body.appendChild(LIVE);
var sayT=0;function say(t){clearTimeout(sayT);sayT=setTimeout(function(){LIVE.textContent=t},300)}
function errHtml(){return '<div class="loaderr"><p class="meta">うまく読みこめなかったよ。通信状態を確認して、もう一度ためしてね。</p><p><button type="button" class="clrbtn retrybtn">🔄 もういちど 読みこむ</button></p></div>'}
function gate(fn,ks){var h=location.hash,left=0,bad=false,shown=false;
 ks.forEach(function(k){if(!LOADED[k])left++});
 if(!left){fn();return}
 root.innerHTML='<div class="nav"><a href="#">■ スレ一覧へ</a></div><p class="meta cx-load" style="padding:20px;text-align:center">ボンたちが集まっているよ。もう少し待ってね。</p>';say('スレを読みこんでいます');
 ks.filter(function(k){return !LOADED[k]}).forEach(function(k){loadChunk(k,function(ok){if(!ok)bad=true;if(--left>0)return;if(location.hash!==h)return;
  if(bad){root.innerHTML='<div class="nav"><a href="#">■ スレ一覧へ</a></div>'+errHtml();say('読みこめませんでした')}else{say('読みこみました');fn()}})})}
function allK(){var a=[];for(var i=0;i<NCH;i++)a.push(i);return a}
function needAll(fn){gate(fn,allK())}
function show(id,mode){var t=BYID[id];if(!t)return list();gate(function(){show0(id,mode)},[t.c])}
function dictPage(w){needAll(function(){dictPage0(w)})}
function users(n){needAll(function(){users0(n)})}
function recPage(n){needAll(function(){recPage0(n)})}
function otsuPage(){needAll(function(){otsuPage0()})}
var SEQ=0;
/* 検索は 8つの 本文ぜんぶが そろってから 出す。古い ことばの 結果は すてる */
function resultsHtml(cat,q){var seq=++SEQ;
 function done(){var h=resultsHtml0(cat,q),m=h.match(/の検索結果[^<]*：(\d+)件/);if(m)say('検索結果 '+m[1]+'件');return h}
 var n=norm(q.trim())?allK().filter(function(k){return !LOADED[k]}):[];
 if(!n.length){if(!norm(q.trim()))say('');return done()}
 var left=n.length,bad=false;say('さがしています');
 n.forEach(function(k){loadChunk(k,function(ok){if(!ok)bad=true;if(--left>0)return;var rs=document.getElementById('results');if(seq!==SEQ||!rs)return;
  if(bad){rs.innerHTML=errHtml();say('検索に 使う 本文を 読みこめませんでした')}else rs.innerHTML=done()})});
 return '<p class="meta" style="padding:10px">さがしてるよ…ぷるぷる</p>'}
var pop=document.createElement('div');pop.id='bbs-pop';document.body.appendChild(pop);
function norm(s){return String(s).toLowerCase().replace(/[ァ-ヶ]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-96)})}
var ORD={};(function(){var rest=TH.slice().sort(function(a,b){return b.id-a.id}),prev='',k=0;while(rest.length){var j=0;for(var i=0;i<rest.length&&i<40;i++){if(rest[i].tag.split(',')[0]!==prev){j=i;break}}var t=rest.splice(j,1)[0];ORD[t.id]=k++;prev=t.tag.split(',')[0]}})();
var SORT='new',CURC='',CURQ='';try{SORT=(function(v){return v==='cnt'||v==='age'?v:'new'})(localStorage.getItem('bbsSort'))}catch(e){}

/* ===== お気に入り・続きから・NEW・文字サイズ・シェア ===== */
function lsGet(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function favList(){return lsGet('bbsFav',[])}
function isFav(id){return favList().indexOf(+id)>=0}
function toggleFav(id){var f=favList(),k=f.indexOf(+id);if(k>=0)f.splice(k,1);else f.unshift(+id);lsSet('bbsFav',f);return k<0}
function laterList(){return lsGet('bbsLater',[])}
function isLater(id){return laterList().indexOf(+id)>=0}
function toggleLater(id){var f=laterList(),k=f.indexOf(+id);if(k>=0)f.splice(k,1);else f.unshift(+id);lsSet('bbsLater',f);return k<0}
function laterPage(){CURT=0;document.title=(STYLEH?'あとで読むスレ':'おやつにとっておくスレ')+' - かんづめちゃんねる';var f=laterList().map(function(id){return TH.filter(function(t){return t.id==id})[0]}).filter(Boolean);
 var h='<div class="nav"><a href="#">■ スレ一覧へ戻る</a></div><div class="box"><div class="bh">🕑 '+KN('あとで読むスレ','おやつにとっておくスレ')+' <span class="meta">('+f.length+')</span></div>';
 if(!f.length)h+='<p class="meta" style="padding:10px">まだ ないよ。スレの上の「🕑 あとで読む」を おすと、ここに ならぶよ。さいごまで読むと、じぶんで きえるよ。</p>';
 f.forEach(function(t){h+=thMini(t,' <a href="#" class="laterbtn laterx" data-t="'+t.id+'">はずす</a>')});root.innerHTML=h+'</div>';window.scrollTo(0,0)}
var DICT=[
['おつボン','スレを立てたボンへの、ねぎらいの言葉。','>>1 おつボン〜'],
['安価','あとの書きこみの内容に従って、物事を決める遊び。','>>10 のメニューに決めるよ'],
['実況','その場のようすを、時刻とともに、短く書きこんでいくスレ。','6時12分、坂の上に到着'],
['キタ','うれしいことがあったときの言葉。顔文字をはさむ。','キタ━(*´▽`*)━！！'],
['缶詰レス','短いのに、中身がぎゅっと詰まった書きこみをほめる言葉。','>>5 は缶詰レスだね'],
['つまみ読み','長いスレを、少しずつ読むこと。','今日は、つまみ読みしてるよ'],
['おかわり','続きや続編がほしいときの言葉。','実況の続き、おかわり！'],
['缶ぱい','いい話や、うれしい報告に乾杯する言葉。','合格おめでとう、缶ぱい！'],
['ラベルよし','読んだ、確認した、の合図。','ラベルよし。読んだよ'],
['ずっしり','中身が濃くて、読みごたえのあるスレをほめる言葉。','このスレ、ずっしりしてる'],
['しおかげん','ちょうどいい、という意味。','この長さ、しおかげん最高'],
['かんかん！','いい書きこみへの拍手。缶を軽くたたく音。','かんかん！ いい話だった'],
['ボンッ','短い了解の返事。','わかった。ボンッ'],
['むぎゅ！','ありがとうを、ぎゅっとこめて伝える言葉。','教えてくれてむぎゅ！'],
['ごちボン','ごちそうさま。読み終わったときにも使う。','ごちボン〜'],
['おすそわけ','いい情報を分けてくれたボンへの感謝。','おすそわけ、ありがとう'],
['あつあつ','できたての情報や、盛り上がってる話題を知らせる言葉。','あつあつ情報です'],
['冷めないうちに','新しいスレを、早めに読んでほしいときの合図。','冷めないうちに、どうぞ'],
['ぺこり','すみません、ありがとう、のおじぎ。','お返事おくれて、ぺこり'],
['じんわり','じんわり感動したときに書く。','いい話。じんわり'],
['ぽかぽか','あたたかい気持ちや、いい日を表す言葉。','今日はぽかぽかだね'],
['ころん','うっかり失敗したときに書く。','コップを倒した。ころん'],
['ぴょん','びっくりしたときに書く。','うわ、ぴょん'],
['すりすり','「いいね」「賛成」を、寄り添うように伝える言葉。','その案、すりすり'],
['きゅん','かわいい、と思ったときに書く。','この絵、きゅん'],
['ちょこん','こっそり参加した、見に来たよ、の合図。','ちょこん。見に来ました'],
['ねむねむ','あくびが出たり、眠くなったりしたときに書く。','もう夜。ねむねむ'],
['ことん','眠ってしまいそうなとき、落ち着いたときに書く。','ことん……'],
['ぴとっ','そばに寄り添う、同じ気持ちです、の合図。','ぴとっ'],
['とことこ','ゆっくり読みに行くよ、という感じの言葉。','あとで、とことこ読みに行くね'],
['ほわほわ','やさしくて、あたたかい話題に書く言葉。','この話、ほわほわする'],
['ぱたぱた','忙しい、あわてている、というときに書く。','返事おくれた。ぱたぱた']];
function dictCount(w){var n=0,ex=[];for(var i=0;i<TH.length;i++){var t=TH[i],hit=false;for(var j=0;j<t.p.length;j++){var x=t.p[j][1];if(x&&x!=='#del'&&x.indexOf(w)>=0&&t.p[j][0]!=='缶詰コレクター'){hit=true;if(ex.length<2)ex.push([t.id,j+1,t.p[j][0]])}}if(hit)n++}return [n,ex]}
var CXWORDS=[
 ['入荷','新しく追加されたスレのこと。','新しいスレが入荷したよ。'],
 ['お裾分け','スレのリンクを、ほかのボンに共有すること。','このスレ、お裾分けするね。'],
 ['食べる','スレを読むこと。読んだレスには「空き缶」の印がつくよ。','このスレを食べてみるね。'],
 ['備蓄','気に入ったレスを、あとで見返せるように保存すること。','このレスを備蓄しておくね。'],
 ['とっておき','お気に入りにしたスレのこと。','このスレは、とっておきに入れたよ。'],
 ['おやつにとっておく','あとで読むスレとして保存すること。','このスレは、おやつにとっておこう。'],
 ['ごちそうさま帳','読み終えたスレの記録を見るところ。','ごちそうさま帳を見てみよう。'],
 ['開けたて','前に読んだときより、レスが増えているスレにつく印。','このスレ、開けたてだよ。'],
 ['空き缶','すでに読んだレスにつく印。','ここまでは空き缶になっているよ。'],
 ['熟成中','90日以上、新しい書きこみがないスレにつく印。','このスレは熟成中だね。'],
 ['大容量','レスが40件以上あるスレにつく印。','大容量のスレを読もう。'],
 ['缶の底','スレのいちばん最後につく印。','缶の底まで読んだよ。'],
 ['レア缶','ときどき現れる、金色の缶のこと。','金色のレア缶を見つけたよ。']
];
function dictPage0(w){
 CURT=0;document.title='缶詰用語集 - かんづめちゃんねる';
 var h='<div class="nav"><a href="#">■ スレ一覧へ戻る</a></div><div class="box"><div class="bh">📚 缶詰用語集 <span class="meta">（掲示板 '+DICT.length+'語／缶詰風 '+CXWORDS.length+'語）</span></div><div class="dict cx-keep">';
 h+='<div class="cx-term-heading">🥫 缶詰風のことば・しるし</div><div class="cx-terms">';
 CXWORDS.forEach(function(d){h+='<div class="dent"><div class="dw">'+esc(d[0])+'</div><div class="dm">'+esc(d[1])+'</div><div class="de">れい：'+esc(d[2])+'</div></div>'});
 h+='</div><div class="cx-term-heading">📚 掲示板のことば</div>';
 DICT.forEach(function(d){if(w&&d[0]!==w)return;var c=dictCount(d[0]);h+='<div class="dent" id="d-'+esc(d[0])+'"><div class="dw">'+esc(d[0])+'</div><div class="dm">'+esc(d[1])+'</div><div class="de">れい：'+esc(d[2])+'</div>';
  if(c[0]){h+='<div class="dj"><a href="#q/'+encodeURIComponent(d[0])+'">この言葉が出てくるスレ（'+c[0]+'本）</a>';c[1].forEach(function(e){h+=' <a href="#t'+e[0]+'/p'+e[1]+'">&gt;&gt;'+e[1]+'（スレ'+e[0]+'）</a>'})}else h+='<div class="dj"><span class="meta">まだ どのスレにも 出てこないよ</span>';h+='</div></div>'});
 if(w)h+='<p style="padding:8px"><a href="#dict">↩ ぜんぶの ことばを 見る</a></p>';
 root.innerHTML=h+'</div></div>';window.scrollTo(0,0)
}
function posAll(){return lsGet('bbsPos',{})}
function savePos(tid,n){try{var _t=TH.filter(function(x){return x.id==tid})[0];if(_t&&n>=_t.p.length){markRead(tid);if(isLater(tid))toggleLater(tid)}}catch(e){}var p=posAll(),o=p[tid];if(o&&o[0]>=n)return;p[tid]=[n,Date.now()];var ks=Object.keys(p);if(ks.length>60){ks.sort(function(a,b){return p[a][1]-p[b][1]});delete p[ks[0]]}lsSet('bbsPos',p)}
var MAXID=0;TH.forEach(function(t){if(t.id>MAXID)MAXID=t.id});
var NEWBASE=MAXID;try{var _nt=+localStorage.getItem('bbsT')||0;if(Date.now()-_nt>1800000)sessionStorage.removeItem('bbsNB');localStorage.setItem('bbsT',Date.now());var _nb=sessionStorage.getItem('bbsNB');if(_nb===null){var _mx=localStorage.getItem('bbsMax');_nb=_mx===null?MAXID:+_mx;sessionStorage.setItem('bbsNB',_nb);localStorage.setItem('bbsMax',MAXID)}NEWBASE=+_nb}catch(e){}
function seenAll(){return lsGet('bbsSeen',[])}
function markSeen(id){var a=seenAll();if(a.indexOf(+id)<0){a.push(+id);if(a.length>400)a.shift();lsSet('bbsSeen',a)}}
function isNew(t){return t.id>NEWBASE&&seenAll().indexOf(t.id)<0}
var FS=lsGet('bbsFs','m');var FSN={s:'小',m:'ふつう',l:'大'};
function applyLh(){var l=lsGet('bbsLh','m');document.body.classList.toggle('lh-s',l==='s');document.body.classList.toggle('lh-l',l==='l')}
function applyFs(){document.body.classList.toggle('fs-s',FS==='s');document.body.classList.toggle('fs-l',FS==='l')}
function thMini(t,extra){return '<div class="tr"><a href="#t'+t.id+'">'+(isNew(t)?'<span class="newm">NEW</span> ':'')+esc(t.t)+' <span class="tc">('+t.p.length+')</span></a>'+(extra||'')+'<div class="meta">'+esc(t.tag.split(',').join(' / '))+' ／ 立て主 '+esc(t.p[0][0])+'</div></div>'}
function KN(o,c){return STYLEH?o:'<span class="cx-keep">'+c+'</span>'}
function resumeHtml(note){note=note||'';var p=posAll(),a=Object.keys(p).filter(function(k){var t=TH.filter(function(x){return x.id==k})[0];return t&&p[k][0]>=2&&p[k][0]<t.p.length}).sort(function(x,y){return p[y][1]-p[x][1]}).slice(0,3);if(!a.length)return note?'<div class="box resbox">'+note+'</div>':'';
 var h='<div class="box resbox">'+note+'<p style="text-align:right;margin:2px 6px"><button type="button" class="clrbtn" onclick="clrPos(0)">ぜんぶ けす</button></p>';a.forEach(function(k){var t=TH.filter(function(x){return x.id==k})[0],n=p[k][0];h+='<div class="tr"><a href="#t'+t.id+'/p'+n+'">'+esc(t.t)+'</a> <span class="meta">&gt;&gt;'+n+' まで読んだよ（全'+t.p.length+'）</span> <button type="button" class="clrbtn" onclick="clrPos('+t.id+')">✕</button></div>'});return fold('resume',KN('📖 続きから読む','📖 食べかけの缶（続きから読む）'),h+'</div>',true)}
function clrPos(id){var p=posAll();if(!id){p={}}else{delete p[id]}lsSet('bbsPos',p);if(typeof route==='function')route();else location.reload()}
window.clrPos=clrPos;
function favPage(){document.title=(STYLEH?'お気に入りスレ':'とっておきスレ')+' - かんづめちゃんねる';var f=favList().map(function(id){return TH.filter(function(t){return t.id==id})[0]}).filter(Boolean);
 var h='<div class="nav"><a href="#">■ スレ一覧へ戻る</a></div><div class="box"><div class="bh">⭐ '+KN('お気に入りスレ','とっておきスレ')+' <span class="meta">('+f.length+')</span></div>';
 if(!f.length)h+='<p class="meta" style="padding:10px">まだ ないよ。スレの上の「☆ お気に入り」を おすと、ここに ならぶよ。</p>';
 f.forEach(function(t){h+=thMini(t,' <a href="#" class="favbtn favx" data-t="'+t.id+'">はずす</a>')});root.innerHTML=h+'</div>';window.scrollTo(0,0)}
function recPage0(name){var cnt={};TH.forEach(function(t){t.p.forEach(function(p){if(p[1]==='#del'||isNN(p[0]))return;cnt[p[0]]=(cnt[p[0]]||0)+1})});
 var h='<div class="nav"><a href="#">■ スレ一覧へ戻る</a> <a href="#rec">ボンをえらびなおす</a></div>';
 if(!name){document.title='ボンのおすすめスレ - かんづめちゃんねる';var ns=Object.keys(cnt).filter(function(n){return cnt[n]>=5}).sort(function(a,b){return cnt[b]-cnt[a]||(a<b?-1:1)});
  h+='<div class="box"><div class="bh">🎯 ボンのおすすめスレ</div><p class="meta" style="padding:8px 10px 0">すきな ボンを えらぶと、そのボンが たくさん はなしている スレを、おすすめするよ。まだ読んでいないスレが先に出るよ。</p><div class="ulist">';
  ns.forEach(function(n){h+='<a class="uchip'+((n===ADMIN_NAME||n==='虹の記録係')?' adm':'')+'" href="#rec/'+encodeURIComponent(n)+'">'+esc(n)+'</a>'});root.innerHTML=h+'</div></div>';window.scrollTo(0,0);return}
 document.title=name+'のおすすめスレ - かんづめちゃんねる';var pos=posAll(),L=[];
 TH.forEach(function(t){var c=0,smp='';t.p.forEach(function(p,i){if(p[0]===name&&p[1]!=='#del'){c++;if(!smp&&p[1].length>8)smp=p[1].replace(/^>>\d+(-\d+)?\s*/,'')}});if(c>=2)L.push({t:t,c:c,smp:smp,read:!!pos[t.id]})});
 L.sort(function(a,b){return (a.read-b.read)||(b.c-a.c)||(b.t.id-a.t.id)});L=L.slice(0,6);
 h+='<div class="box"><div class="bh"><span class="nm'+((name===ADMIN_NAME||name==='虹の記録係')?' adm':'')+'">'+esc(name)+'</span> が よく出てくる スレ</div>';
 L.forEach(function(e){var s2=e.smp.length>56?e.smp.slice(0,56)+'…':e.smp;h+=thMini(e.t,' <span class="meta">'+esc(name)+'：'+e.c+'件'+(e.read?' ／ 読んだことあるよ':'')+'</span>'+(s2?'<div class="hl meta">「'+esc(s2)+'」</div>':''))});
 if(!L.length)h+='<p class="meta" style="padding:10px">おすすめできる スレが みつからなかったよ。</p>';
 root.innerHTML=h+'<div class="nav" style="padding:8px 10px"><a href="#u/'+encodeURIComponent(name)+'">'+esc(name)+'の書きこみを ぜんぶ見る</a></div></div>';window.scrollTo(0,0)}
function sharePage(id){var t=TH.filter(function(x){return x.id==id})[0];if(!t)return;var url=location.href.split('#')[0]+'#t'+id,txt=t.t+' - かんづめちゃんねる';
 function done(ok){var b=document.querySelector('.sharebtn[data-t="'+id+'"]');if(!b)return;var o=b.textContent;b.textContent=ok?'✅ コピーしたよ':'⚠️ コピーできなかった';setTimeout(function(){b.textContent=o},1800)}
 if(navigator.share){navigator.share({title:txt,text:txt,url:url}).catch(function(){});return}
 var fb=function(){var a=document.createElement('textarea');a.value=txt+'\n'+url;a.setAttribute('readonly','');a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}document.body.removeChild(a);done(ok)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt+'\n'+url).then(function(){done(true)},fb);else fb()}
var CURT=0,_st=0;
function trackPos(){if(!CURT)return;var rs=document.querySelectorAll('#bbs-root .res');if(!rs.length)return;var lo=0,hi=rs.length-1,best=-1;while(lo<=hi){var m=(lo+hi)>>1;if(rs[m].getBoundingClientRect().top<window.innerHeight-20){best=m;lo=m+1}else hi=m-1}if(best<0)return;var n=+(rs[best].id||'r0').slice(1);if(n)savePos(CURT,n)}
window.addEventListener('scroll',function(){if(!CURT||_st)return;_st=setTimeout(function(){_st=0;trackPos()},400)},{passive:true});
document.addEventListener('click',function(e){var lb=e.target.closest&&e.target.closest('.laterbtn');if(lb){e.preventDefault();var lid=lb.getAttribute('data-t'),lon=toggleLater(lid);if(lb.classList.contains('laterx')){laterPage();return}lb.textContent=lon?'✔ あとで読む中':'🕑 あとで読む';lb.classList.toggle('on',lon);return}var b=e.target.closest&&e.target.closest('.favbtn');if(b){e.preventDefault();var id=b.getAttribute('data-t'),on=toggleFav(id);if(b.classList.contains('favx')){favPage();return}b.textContent=on?'★ お気に入り中':'☆ お気に入り';b.classList.toggle('on',on);return}
 b=e.target.closest&&e.target.closest('.sharebtn');if(b){e.preventDefault();sharePage(b.getAttribute('data-t'));return}
 b=e.target.closest&&e.target.closest('.morebtn');if(b){e.preventDefault();window.NOLIM=true;route();return}
 b=e.target.closest&&e.target.closest('.segb');if(b){e.preventDefault();var K=b.getAttribute('data-k'),V=b.getAttribute('data-v');
  if(K==='Fs'){FS=V;lsSet('bbsFs',FS);applyFs()}else if(K==='Lh'){lsSet('bbsLh',V);applyLh()}else if(K==='N'){lsSet('bbsN',+V)}
  else if(K==='Os'){lsSet('bbsOshi',V);applyOshi()}
  else if(K.indexOf('Fm_')===0){try{if(V==='x')localStorage.removeItem('bbs'+K);else localStorage.setItem('bbs'+K,V)}catch(er){}}
  setPage();return}
 b=e.target.closest&&e.target.closest('.unrdbtn');if(b){e.preventDefault();var _u=lsGet('bbsUnrd',0)==1?0:1;lsSet('bbsUnrd',_u);b.className='chip unrdbtn'+(_u?' on':'');b.textContent=_u?'📕 未読だけ表示中（おして もどす）':'📗 未読のスレだけ 見る';var _i=document.getElementById('q'),_r=document.getElementById('results');if(_r)_r.innerHTML=resultsHtml(CURC,_i?_i.value:'');return}
 b=e.target.closest&&e.target.closest('.fsbtn');if(b){e.preventDefault();FS=FS==='m'?'l':FS==='l'?'s':'m';lsSet('bbsFs',FS);applyFs();document.querySelectorAll('.fsbtn').forEach(function(x){x.textContent='🔠 文字：'+FSN[FS]});return}});
function resultsHtml0(cat,q){
 var h='',qq=norm(q.trim());
 var ths=TH.filter(function(t){return (!cat||t.tag.split(',').indexOf(cat)>=0)&&!(lsGet('bbsUnrd',0)==1&&isRead(t.id))});
 if(qq){
  var total=0,out='';
  ths.slice().sort(function(a,b){return a.id-b.id}).forEach(function(t){
   var hits=[];if(norm(t.t).indexOf(qq)>=0)hits.push(-1);
   t.p.forEach(function(p,i){if(p[1]==='#del')return;if(norm(p[0]).indexOf(qq)>=0||norm(p[1]).indexOf(qq)>=0)hits.push(i)});
   if(!hits.length)return;total+=hits.length;
   out+='<div class="hit"><a href="#t'+t.id+'"><b>'+esc(t.t)+'</b></a> <span class="meta">#'+esc(t.tag.split(',').join(' / '))+' ／ '+hits.length+'件</span>';
   hits.filter(function(i){return i>=0}).slice(0,6).forEach(function(i){var p=t.p[i];var s=p[1].length>60?p[1].slice(0,60)+'…':p[1];
    out+='<div class="hl"><a href="#t'+t.id+'/p'+(i+1)+'">&gt;&gt;'+(i+1)+'</a> <span class="nm'+((p[0]===ADMIN_NAME||p[0]==='虹の記録係')?' adm':'')+'">'+esc(p[0])+'</span>：'+esc(s)+'</div>'});
   out+='</div>'});
  return '<div class="box"><div class="bh">「'+esc(q.trim())+'」の検索結果'+(cat?'（'+esc(cat)+'）':'')+'：'+total+'件</div>'+(out||'<p class="meta" style="padding:10px">見つからなかったよ。ほかの言葉で探してみてね。</p>')+'</div>'}
 h+='<div class="box"><div class="bh">スレッド一覧'+(cat?'：'+esc(cat):'')+' <span class="meta">('+ths.length+')</span> <span class="sortb"><a href="#" class="sb'+(SORT==='new'?' on" aria-current="true':'')+'" data-s="new">新着順</a><a href="#" class="sb'+(SORT==='cnt'?' on" aria-current="true':'')+'" data-s="cnt">レス数順</a><a href="#" class="sb'+(SORT==='age'?' on" aria-current="true':'')+'" data-s="age">更新順</a></span></div><div class="tll">';
 var _lim=+lsGet('bbsN',0)||0;var _all=ths.slice().sort(function(a,b){return SORT==='age'?(lastm(b)-lastm(a)||b.id-a.id):SORT==='cnt'?(b.p.length-a.p.length||b.id-a.id):(cat||CURQ?b.id-a.id:ORD[a.id]-ORD[b.id])});var _cut=(_lim&&!window.NOLIM&&_all.length>_lim)?_all.length-_lim:0;if(_cut)_all=_all.slice(0,_lim);_all.forEach(function(t,k){
  h+='<div class="tr"><a href="#t'+t.id+'">'+(t.tag.split(',').indexOf('お知らせ・新機能')>=0?'★ ':'')+(isNew(t)?'<span class="newm">NEW</span> ':'')+(isFav(t.id)?'⭐ ':'')+(isRead(t.id)?'<span class="rdm">✔</span> ':'')+esc(t.t)+' <span class="tc">('+t.p.length+')</span></a><div class="meta">'+esc(t.tag.split(',').join(' / '))+' ／ 立て主 '+esc(t.p[0][0])+' ／ 勢い '+ikioi(t)+' ／ 最終 '+last(t)+'</div></div>'});
 if(_cut)h+='<div class="tr"><button type="button" class="clrbtn morebtn">のこり '+_cut+'本も 見る</button> <a href="#set">⚙ 表示数を かえる</a></div>';return h+'</div></div>'}
function applyOshi(){var v='x';v=lsGet('bbsOshi','x');document.body.setAttribute('data-oshi',v)}
function setPage(){document.title='せってい - かんづめちゃんねる';var G=function(k,d){return lsGet(k,d)};
 function seg(key,cur,opts){return opts.map(function(o){return '<button type="button" class="segb'+(String(cur)===String(o[0])?' on" aria-pressed="true':'" aria-pressed="false')+'" data-k="'+key+'" data-v="'+o[0]+'">'+o[1]+'</button>'}).join('')}
 function fm(k,t){var v='';try{v=localStorage.getItem('bbsFm_'+k)||''}catch(e){}return '<div class="srow"><span>'+t+'</span><span>'+seg('Fm_'+k,v||'x',[['x','前回のまま'],['o','いつも開く'],['c','いつも閉じる']])+'</span></div>'}
 var h='<div class="nav"><a href="#">■ スレ一覧へ戻る</a></div><div class="box"><div class="bh">⚙ せってい <span class="meta">（この端末だけに ほぞんされるよ）</span></div><div class="setbody">'+
 '<div class="srow"><span>文字の大きさ</span><span>'+seg('Fs',FS,[['s','小'],['m','ふつう'],['l','大']])+'</span></div>'+
 '<div class="srow"><span>レスの行間</span><span>'+seg('Lh',G('bbsLh','m'),[['s','せまい'],['m','ふつう'],['l','ひろい']])+'</span></div>'+
 '<div class="srow"><span>推しボンのテーマ色</span><span>'+seg('Os',G('bbsOshi','x'),[['x','なし'],['hyoe','ひょえ'],['oko','おこ'],['niko','にこ'],['mogu','もぐ'],['nemu','ねむ'],['tere','てれ'],['niji','にじ']])+'</span></div>'+
 '<div class="srow"><span>スレ一覧の表示数</span><span>'+seg('N',G('bbsN',0),[['0','ぜんぶ'],['30','30本'],['50','50本'],['100','100本']])+'</span></div>'+
 '<p class="meta" style="margin:10px 0 2px"><b>トップページの たたみ方</b></p>'+fm('notice','お知らせ')+fm('resume','続きから読む')+fm('hot','話題')+fm('tools','べんりメニュー')+
 '</div></div>';root.innerHTML=h;window.scrollTo(0,0)}
function hotHtml(){try{var ids=BUMP.slice(0,16),best=[],used={};ids.map(function(i){return TH.filter(function(t){return t.id===i})[0]}).filter(Boolean).sort(function(a,b){return b.p.length-a.p.length}).forEach(function(t){var op=t.p[0][0];if(best.length<3&&!used[op]){used[op]=1;best.push(t)}});if(!best.length)return '';var h='<details class="box hotbox fold" data-k="hot"'+(foldO('hot',true)?' open':'')+'><summary class="bh">'+KN('🔥 いま話題のスレ','🔥 開けたての缶（話題）')+' <span class="meta">（さいきん更新されたスレの中から）</span></summary>';best.forEach(function(t){h+='<div class="tr"><a href="#t'+t.id+'">'+esc(t.t)+' <span class="tc">('+t.p.length+')</span></a><div class="meta">立て主 '+esc(t.p[0][0])+'</div></div>'});if(!STYLEH){setTimeout(fillToday,0);h+='<div class="bh cx-keep">🌟 今日のひと缶（名レス）</div><div id="today" class="rdbox meta">よみこみちゅう……</div>'}return h+'</details>'}catch(e){return ''}}
function foldO(k,d){try{var _m=localStorage.getItem('bbsFm_'+k);if(_m==='o')return true;if(_m==='c')return false;var v=localStorage.getItem('bbsF_'+k);return v===null?d:v==='1'}catch(e){return d}}
function fold(k,title,inner,d){return '<details class="fold" data-k="'+k+'"'+(foldO(k,d)?' open':'')+'><summary>'+title+'</summary>'+inner+'</details>'}
function list(cat,q){
 document.title=(cat?cat+' - ':'')+'かんづめちゃんねる';cat=cat||'';q=q||'';CURC=cat;CURQ=q;CURT=0;
 var order=[],cnt={};TH.forEach(function(t){t.tag.split(',').forEach(function(g){if(!cnt[g]){cnt[g]=0;order.push(g)}cnt[g]++})});
 var h=(!cat&&!q?'<p class="topset"><a href="#" class="stylebtn"><span class="cx-keep">'+(STYLEH?'🥫 缶詰風にする':'📖 むかし風にする')+'</span></a> <a href="#set">'+KN('⚙ せってい','⚙ 缶切り（せってい）')+'</a></p>':'')+fold('notice',KN('📢 お知らせ','📢 入荷のお知らせ（お知らせ）'),'<div class="notice">管理ボン：<span class="nm adm">'+ADMIN_NAME+'</span> <span class="meta">★ ID:'+ADMIN_ID+'</span><br>'+KN('ようこそ、かんづめちゃんねるへ。ここは、ボンたちのおしゃべりを、読んで楽しむ掲示板です。書きこむボンは、管理ボンのわたし（缶詰コレクター）に、名前を教えてください。ハンドルネームでも、本名でも、好きなほうでどうぞ。','ようこそ、かんづめちゃんねるへ。ここは、ボンたちのおしゃべりが詰まった缶を、ぱかっとあけて楽しむ掲示板です。缶に詰めたい（書きこみたい）ボンは、管理ボンのわたし（缶詰コレクター）に、ラベルに書く名前を教えてください。ハンドルネームでも、本名でも、お好きなほうでどうぞ。')+'</div>',false);
 var _co=true;try{var _v=localStorage.getItem('bbsCats');_co=_v===null?window.innerWidth>=900:_v==='1'}catch(e){}h+='<details class="catd" id="catd"'+(_co?' open':'')+'><summary>'+KN('📂 板（カテゴリ）','📂 味で選ぶ（板）')+(cat?'：'+esc(cat):'')+'</summary><div class="cats"><a class="chip'+(cat?'':' on" aria-current="page')+'" style="--c:'+BOARDC['すべて']+'" href="#">すべて <span>'+TH.length+'</span></a>';
 order.forEach(function(c){h+='<a class="chip'+(c===cat?' on" aria-current="page':'')+'" href="#c/'+encodeURIComponent(c)+'" style="--c:'+(BOARDC[c]||'#f0c987')+'">'+bIcon(c)+esc(c)+' <span>'+cnt[c]+'</span></a>'});
 h+='</div></details>';
 var _nn=TH.filter(isNew).length,_top=!cat&&!q;
 if(STYLEH){if(_top)h+=resumeHtml()+hotHtml()+todayHtml();if(_nn&&_top)h+='<p class="newnote">🆕 前に来たときより、あたらしい スレが '+_nn+'本 あるよ（NEWの めじるし）</p>'}
 h+=fold('tools',KN('🧰 べんりメニュー','🧰 便利缶（べんりメニュー）'),STYLEH?'<div class="tools"><a href="#" class="rnd">🎲 ランダムでスレを開く</a><a href="#gacha">🥫 スレガチャ</a><a href="#quiz">❓ ボン当てクイズ</a><a href="#u">👥 ボン別に読む</a><a href="#rec">🎯 ボンのおすすめスレ</a><a href="#fav">⭐ お気に入り ('+favList().length+')</a><a href="#later">🕑 あとで読む ('+laterList().length+')</a><a href="#read">📗 読んだ記録・スタンプ帳 ('+readCount()+'/'+TH.length+')</a><a href="#otsu">💛 おつボンしたレス ('+otsuCount()+')</a><a href="#meigen">🏆 名レス集</a><a href="#set">⚙ せってい</a><a href="#" class="stylebtn">🎨 '+(STYLEH?'缶詰風にする':'むかし風にする')+'</a><a href="#" class="fsbtn">🔠 文字：'+FSN[FS]+'</a></div>':'<div class="tools cx-keep cx-menu"><div class="tg">お楽しみ缶（あそぶ）</div><a href="#gacha">🥫 どれが出るかな缶（ガチャ）</a><a href="#quiz">❓ 中身当てクイズ（ボン当て）</a><a href="#meigen">🏆 評価が高い缶（名レス集）</a><details><summary>👥 だれの缶？（ボンから選ぶ）</summary><a href="#u">👥 ボン別に食べる（読む）</a><a href="#rec">🎯 ボンのおすすめスレ</a></details><div class="tg">備蓄缶（とっておく）</div><details><summary>⭐ わたしの缶づめ（保存・記録）</summary><a href="#fav">⭐ とっておき（お気に入り） ('+favList().length+')</a><a href="#later">🕑 おやつ（あとで読む） ('+laterList().length+')</a><a href="#otsu">💛 備蓄（おつボンしたレス） ('+otsuCount()+')</a><a href="#read">📗 ごちそうさま帳（読んだ記録） ('+readCount()+'/'+TH.length+')</a></details><div class="tg">道具缶（説明・せってい）</div><details><summary>⚙ 缶切り（せってい）</summary><a href="#set">⚙ せってい</a><a href="#" class="stylebtn">🎨 むかし風にする</a><a href="#" class="fsbtn">🔠 文字：'+FSN[FS]+'</a></details></div>',false);
 if(!STYLEH&&_top){h+=resumeHtml(_nn?'<p class="newnote cx-keep">🆕 前に来たときより、新しい缶が '+_nn+'本 入荷してるよ（NEWの めじるし）</p>':'');h+=hotHtml()}
 h+='<p class="unrdrow"><button type="button" class="chip unrdbtn'+(lsGet('bbsUnrd',0)==1?' on':'')+'">'+(lsGet('bbsUnrd',0)==1?'📕 未読だけ表示中（おして もどす）':'📗 未読のスレだけ 見る')+'</button></p>';h+='<div class="srch"><input id="q" type="search" aria-label="スレ・書きこみ・ハンドルネームを検索" placeholder="'+(STYLEH?'🔍 スレ・書きこみ・ハンドルネームを検索':'🔍 棚をさがす')+'" value="'+esc(q).replace(/"/g,'&quot;')+'" autocomplete="off"></div>';
 var _bi=document.getElementById('boardico');if(0){_bi.src='img/board/'+BIMG[cat]+'.webp';_bi.alt=cat;_bi.hidden=false;_bi.parentNode.className='hasb'}
h+=adHtml(0)+(cat==='ちびボンのへや'?'<p class="boardnote">🧸 この板は、ちびボンたちだけの おへや。ちび・のびのび・きらきらボン期の ボンが、おとなの ボンなしで、おしゃべりできるよ。ほやほやボン期の ボンは、まだ 書きこめないよ。おとなの ボンは、見るだけ、ね。</p>':'')+(cat==='おとなの遊戯'?'<p class="boardnote">🍶 この板は、おとなボン期いじょうの ボンだけが、書きこめるよ。景品や、ちいさな賭けごとの話は、この板の中だけ。子どもボンは、見るだけ、ね。</p>':'')+'<div id="results">'+resultsHtml(cat,q)+'</div>';
 root.innerHTML=h;Array.prototype.forEach.call(document.querySelectorAll('details.fold'),function(d){d.addEventListener('toggle',function(){try{localStorage.setItem('bbsF_'+d.getAttribute('data-k'),d.open?'1':'0')}catch(e){}})});var cd=document.getElementById('catd');if(cd)cd.addEventListener('toggle',function(){try{localStorage.setItem('bbsCats',cd.open?'1':'0')}catch(e){}});
 var inp=document.getElementById('q'),res=document.getElementById('results');
 inp.addEventListener('input',function(){res.innerHTML=resultsHtml(cat,inp.value);try{history.replaceState(null,'',inp.value.trim()?'#q/'+encodeURIComponent(inp.value.trim()):(cat?'#c/'+encodeURIComponent(cat):'#'))}catch(e){}})}
var AD={hoka:{img:'img/ads/hokahoka.jpg',nm:'ほかほか屋',cp:'揚げたてコロッケ、おまけ多め！',to:'#t61'},moko:{img:'img/ads/mokomoko.jpg',nm:'もこもこベーカリー',cp:'焼きたてパン、できてます！',to:'#t166'},niji:{img:'img/ads/nijinoyu.jpg',nm:'銭湯にじのゆ',cp:'牛乳、よく冷えてます！',to:'#t60'},
onigiri:{img:'img/ads/onigiri.jpg',nm:'おにぎり屋さん',cp:'にぎりたて、あるよ〜',to:'#t2'},bp:{img:'img/ads/bonpedia.jpg',nm:'ボンペディア',cp:'ボン界の百科事典、読んでみてね',to:'https://bon-creations.github.io/bonpedia/'},kan:{img:'img/ads/kanzume.jpg',nm:'缶詰屋さん',cp:'缶詰、いろいろそろってます！（管理ボンおすすめ）',to:'#t15'},mus:{img:'img/ads/museum.jpg',nm:'ボンちゃんの小さな博物館',cp:'ひらいてます。ゆっくり見ていってね',to:'https://bon-creations.github.io/museum/'},
sakaba:{img:'img/ads/sakaba.jpg',nm:'ボンダイルの酒場',cp:'今夜も、歌と焼き串で、お待ちしてます',to:'#t72'},iseki:{img:'img/ads/iseki.jpg',nm:'ナイツ家の遺跡ツアー',cp:'今日はどこを掘る？ ご案内します',to:'#t121'},makiwari:{img:'img/ads/makiwari.jpg',nm:'薪割り道場',cp:'勝負、受けて立つ',to:'#t184'},
ehon:{img:'img/ads/ehon.jpg',nm:'ボンたちの絵本',cp:'「ボンかいって なあに」「はじめての おうち」、読んでみてね',to:'https://bon-creations.github.io/museum/ehon.html'},
otsu:{img:'img/ads/otsumami.jpg',nm:'おつまみ屋さん',cp:'ジャーキーとカルパス、量り売りしてます。むすびやのとなりです',to:'#t417'},
kow:{img:'img/ads/kowbon.jpg',nm:'つみつみ九梵城',cp:'つみつみゲーム、できました。どこまで高く積める？',to:'https://bon-creations.github.io/kowbon/'},
iro:{img:'img/ads/irodori.jpg',nm:'いろどり幼稚園',cp:'園長みきボン「おれが門で待ってるよ。フリーにあそびにおいで！」',to:'https://bon-creations.github.io/bonpedia/bp_g20-sensei.html'},
tana:{img:'img/ads/tanakashi.jpg',nm:'缶詰棚、貸します',cp:'増えすぎた缶、あずかります。缶詰コレクターまで',to:'#t494'},
musk:{img:'img/ads/onigirikan.jpg',nm:'むすびやの おにぎり缶',cp:'ほかほかの まま、詰めました',to:'#t492'},
kanpan:{img:'img/ads/kanpan.jpg',nm:'非常用の 乾パン缶',cp:'もしもの ときに、ひとつ。棚の おくに どうぞ',to:'#t495'}};
var ADS=[AD.kan,AD.hoka,AD.kan,AD.moko,AD.onigiri,AD.kan,AD.niji,AD.bp,AD.kan,AD.mus,AD.iro,AD.ehon,AD.sakaba,AD.otsu,AD.iseki,AD.makiwari,AD.kow,AD.tana,AD.musk,AD.kanpan];
var LASTAD=null;function adHtml(k,slim){var a,n=0;do{a=ADS[Math.floor(Math.random()*ADS.length)];n++}while(a===LASTAD&&n<20);LASTAD=a;return '<a class="ad'+(slim?' adslim':'')+'" href="'+a.to+'"'+(/^http/.test(a.to)?' target="_blank" rel="noopener"':'')+'><span class="adl">広告</span><img src="'+a.img+'" alt="'+a.nm+'" loading="lazy"><span class="adc">'+esc(a.nm)+'　'+esc(a.cp)+'</span></a>'}
var PART={55:43,56:52,57:45};var NEXTP={};for(var pk in PART)NEXTP[PART[pk]]=+pk;
function partNav(t){var h='';if(PART[t.id])h+='<a href="#t'+PART[t.id]+'">◀ 前スレ</a> ';if(NEXTP[t.id])h+='<a href="#t'+NEXTP[t.id]+'">次スレ ▶</a>';return h}
function watcher(t,i){var o=[-1,1,-2,2];for(var k=0;k<o.length;k++){var q=t.p[i+o[k]];if(q&&q[0]!=='ひょえ(○△○)'&&!isNN(q[0])&&q[1]!=='#del')return q[0]}return ''}
var BCOL={'兄貴分':'kn','ベテラン術士':'kn','物知り姉さん':'kn','ギュスの父':'kn','無口な剣士':'kn','荷物持ち担当':'kn','お財布係':'kn','ヴァン先生の弟子':'kn','ギュスのお母さん':'kn','弟のほう':'kn','マリー':'kn','ヤーデの槍':'kn','ギュス様一筋':'kn','世話焼き':'kn','ヨハン':'kn','てれ':'k','もぐ':'g','ららら':'rara','古着あつめ':'fur','りりぃ':'rir','いろは':'kuj','ぐみ先生':'meg','のんびり園長':'enc','えだ先生':'niy','知恵袋':'chi','たがや@農家':'hat','赤いアタシ':'r','ひょえ(○△○)':'b','にこにこ(ˊ▽ˋ )':'y','おひつのとなり':'g','ねむ':'p','そでかくし':'k','虹の記録係':'n','缶詰コレクター':'a','ジニーのおじいちゃん':'kn','赤ずきん':'kn','リッチ@ジニーの親父':'kn','ジニーのお母さん':'kn','ジニー@見習いディガー':'kn','木かげのひと':'er','酒場の歌い手':'er','鋼':'er','サルゴン':'er','ボルス様':'er','トーワ@野生の勘':'er','モイ':'er','早起き駅員':'haya','番台のあねご':'ban','まちの巡査さん':'mim','もこ@パン屋':'yak','おまけ多め':'oma','おたより便':'kit','町の記者さん':'kis','しろ先生':'yaw','ひだまりのよもぎ':'yom','本のしおり':'hon','商店街の兄ちゃん':'kab','気づかいノート':'shi','まどか@役場':'han'};
var NCOL={'兄貴分':'#7A5A3A','ベテラン術士':'#5B4B8A','物知り姉さん':'#B5482F','ギュスの父':'#7A2434','無口な剣士':'#33415C','荷物持ち担当':'#C0472F','お財布係':'#8E3B6B','ヴァン先生の弟子':'#3F8F8A','ギュスのお母さん':'#C0587E','弟のほう':'#4B5FA8','マリー':'#C9759A','ヤーデの槍':'#2F6F5E','ギュス様一筋':'#8A6D3B','世話焼き':'#C9772F','ヨハン':'#4A4A78','ららら':'#8DB86B','古着あつめ':'#4A78B5','りりぃ':'#E8708A','いろは':'#F29BB6','ぐみ先生':'#7BC47F','のんびり園長':'#222222','えだ先生':'#3AB5B0','知恵袋':'#B08BC9','たがや@農家':'#C9A227','ジニーのおじいちゃん':'#E67E22','赤ずきん':'#8B3A2B','リッチ@ジニーの親父':'#C9A227','ジニーのお母さん':'#2F80ED','ジニー@見習いディガー':'#2E7D32','木かげのひと':'#3E8E41','酒場の歌い手':'#C79A1B','鋼':'#1F2F5C','サルゴン':'#D32F2F','ボルス様':'#29A9E0','トーワ@野生の勘':'#8B5E34','モイ':'#9AA0A6','早起き駅員':'#E8703A','番台のあねご':'#C98F4F','まちの巡査さん':'#2F4F8F','もこ@パン屋':'#F2D16B','おまけ多め':'#E8821E','おたより便':'#D6402E','町の記者さん':'#3A3A4A','しろ先生':'#6CCFA8','ひだまりのよもぎ':'#7B8D42','本のしおり':'#6E8F5A','商店街の兄ちゃん':'#7B3F8C','気づかいノート':'#9AA5C9','まどか@役場':'#C9372E'};
var BIMG={"ごはん": "gohan", "暮らし": "kurashi", "おうち・おへや": "ouchi", "おしごと": "oshigoto", "季節・行事": "kisetsu", "おでかけ・町あるき": "odekake", "町のうわさ": "uwasa", "あそび・クイズ": "asobi", "うた・おんがく": "uta", "顔文字・ことば": "kaomoji"};function bIcon(c){return ''} var BOARDC={"すべて":"#d3be9c","お知らせ・新機能":"#ffcd3d","ごはん":"#ffd470","ボンのからだ":"#ff9e70","ほっぺ":"#ff7094","町のうわさ":"#d4b589","ボンダイル":"#da9d62","小説・絵本":"#70b2ff","管理ボン":"#ffba3d","こまりごと・相談":"#8de2db","季節・行事":"#ff709c","顔文字・ことば":"#ffeb6b","暮らし":"#ceef76","ボンペディア":"#8aaee5","おでかけ・町あるき":"#73e0ac","解説":"#a9b4c6","あそび・クイズ":"#ffa24d","うた・おんがく":"#b671fe","おしごと":"#87aad6","おうち・おへや":"#ffc770","質問ある？":"#67dcfe","おとなの遊戯":"#dc7081","語るスレ":"#ff7662","愛でる":"#ff6c9f","ちびボンのへや":"#ffdd55","缶詰":"#a4b8cb","備蓄・もしも":"#ccca71","生きもの・ペット":"#f4a95f","ゆめ・ねむり":"#8778f7","おしゃれ・着るもの":"#ff70de","幼稚園・学校":"#ffcb3d","旅・乗りもの":"#6cb7ff","どうぐ・工作":"#d59d67","本・まんが・映画":"#9cd080","園芸・花":"#a6f44d","こわい話・ふしぎ":"#9877c5","今日のできごと":"#ffc670","ゲーム攻略":"#6aef7f","恋・どきどき":"#ff7074","迷子・落とし物":"#97cbd8","雑学":"#b6f063","お料理レシピ":"#ffae67","おそうじ・片づけ":"#77f3f9","おこづかい・お買いもの":"#ffe53d","健康・からだケア":"#96d974","じまん・見せて":"#ffca4a","ありがとう・伝言":"#ff7092","お祝い・記念日":"#ff705c","深夜の板":"#6382d9","なりきり":"#da81ec"}; var BFACE={'兄貴分':'🪨','ベテラン術士':'🏹','物知り姉さん':'📚','ギュスの父':'👑','無口な剣士':'⚔️','荷物持ち担当':'🎒','お財布係':'👛','ヴァン先生の弟子':'🪓','ギュスのお母さん':'🌷','弟のほう':'🛡️','マリー':'🫖','ヤーデの槍':'🔱','ギュス様一筋':'🐾','世話焼き':'🥐','ヨハン':'🌙','てれ':'🌸','もぐ':'🍚','ららら':'🍙','古着あつめ':'👖','りりぃ':'🧺','いろは':'🐳','ぐみ先生':'🎨','のんびり園長':'👓','えだ先生':'🚬','知恵袋':'📖','たがや@農家':'🌾','赤いアタシ':'💢','にこにこ(ˊ▽ˋ )':'✨','ひょえ(○△○)':'🐣','おひつのとなり':'🍚','ねむ':'💤','そでかくし':'🌸','虹の記録係':'🌈','缶詰コレクター':'🥫','ジニーのおじいちゃん':'🍵','赤ずきん':'🧶','リッチ@ジニーの親父':'💎','ジニーのお母さん':'🧵','ジニー@見習いディガー':'⛏','木かげのひと':'🍃','酒場の歌い手':'🎵','鋼':'🗡️','サルゴン':'🔥','ボルス様':'🍺','トーワ@野生の勘':'🐺','モイ':'🪨','早起き駅員':'🚦','番台のあねご':'♨','まちの巡査さん':'🚨','もこ@パン屋':'🍞','おまけ多め':'🍤','おたより便':'📮','町の記者さん':'📸','しろ先生':'🩺','ひだまりのよもぎ':'🌿','本のしおり':'🔖','商店街の兄ちゃん':'🏮','気づかいノート':'💦','まどか@役場':'📜'};
/* 缶詰風では、投稿日を缶の製造番号みたいに出す */
function lot(s){var m=s.match(/^\d\d(\d\d)\/(\d\d)\/(\d\d)\(.\) (\d\d):(\d\d):(\d\d)/);return m?'製造 '+m[1]+'.'+m[2]+'.'+m[3]+' / '+m[4]+m[5]+m[6]:s}
/* 缶詰風のレスの缶は、住民の区分で決まる */
var CANS={sekihan:['ひょえ(○△○)','赤いアタシ','にこにこ(ˊ▽ˋ )','もぐ','おひつのとなり','ねむ','てれ','そでかくし','虹の記録係'],mikan:['ぐみ先生','のんびり園長','えだ先生','しろ先生','知恵袋','いろは','りりぃ','古着あつめ'],gyudon:['缶詰コレクター']};
function canOf(n){if(isNN(n))return 'gunyo';if(BCOL[n]==='kn')return 'niku';for(var k in CANS)if(CANS[k].indexOf(n)>=0)return k;return 'saba'}
function postHtml(t,i,p){
 var n=i+1;
 if(p[1]==='#del')return '<div class="res" id="r'+n+'"><span class="no">'+n+'</span> <span class="del">'+(STYLEH?'この発言は削除されました。':'検品ではじかれました')+'</span></div>';
 var body=esc(p[1]).replace(/&gt;&gt;(\d+(?:[-,]\d+)*)/g,function(m,g){return '<a href="#r'+g.split(/[-,]/)[0]+'" class="anc" data-r="'+g+'">&gt;&gt;'+g+'</a>'}).replace(/(https?:\/\/[A-Za-z0-9._~:\/?#@!$'()*+,;=%-]+)/g,'<a href="$1" target="_blank" rel="noopener" class="ext">$1</a>');
 var id=ctx.ids[i]||idOf(p[0],i,t.id),c=ctx.cnt[id]||1;
 var own=(ctx.ids[0]||idOf(t.p[0][0],0,t.id))===id;var idh='<span class="idv'+(c>1?' multi':'')+'" data-id="'+id+'">ID:'+id+(c>1?'('+ctx.ord[i]+'/'+c+')':'')+'</span>'+(own&&i>0?' <span class="ow">【主】</span>':'');
 var rp=ctx.refs[n]?'<div class="rp"><a href="javascript:void(0)" class="rpl" data-r="'+ctx.refs[n].join(',')+'">返信('+ctx.refs[n].length+')</a></div>':'';
 var bc=BCOL[p[0]]||(isNN(p[0])?'nn':'ot');var fc=BFACE[p[0]]&&p[0].indexOf(BFACE[p[0]])<0?' <span class="fc">'+BFACE[p[0]]+'</span>':'';
 return '<div class="res can-'+(p[0]===ADMIN_NAME&&t.tag.indexOf('お知らせ')>=0?'kin':canOf(p[0]))+' bc-'+bc+'"'+(NCOL[p[0]]?' style="--nc:'+NCOL[p[0]]+'"':'')+' id="r'+n+'" data-id="'+id+'"><span class="no">'+n+'</span> 名前：<a class="nm'+((p[0]===ADMIN_NAME||p[0]==='虹の記録係')?' adm':'')+'" href="#u/'+encodeURIComponent(p[0])+'" title="このボンの書きこみを読む">'+esc(p[0])+'</a>'+(p[0]===ADMIN_NAME?' <span class="trip">◆KanChoU.5g</span>':p[0]==='虹の記録係'?' <span class="trip">◆NijiBon.Xw</span>':'')+fc+' <span class="meta"><span class="dt-h">投稿日：'+tm(t.id,i)+'</span><span class="dt-b">'+lot(tm(t.id,i))+'</span> '+idh+'</span> <a href="#" class="imgb" data-t="'+t.id+'" data-n="'+n+'" title="このレスを画像にする">📷</a>'+'<div class="bd" data-hin="'+esc(t.tag.split(',')[0])+'">'+body+'</div>'+rp+otsuHtml(t.id,n)+'</div>'}
var SP='https://bon-creations.github.io/bonpedia/audio/',SM='https://bon-creations.github.io/museum/';
function songsFor(id){var L=['ボンボンライフ',SP+'bonlife.mp3'],M=['ちいさな迷子',SP+'maigo.mp3'];
var C=[['ボンはひょえボン','hyoe'],['アタシはアタシ','oko'],['きらきら・ハーモニー','niko'],['おかわり、いいよ','mogu'],['ゆめのなかであおう','nemu'],['ことばのページ','tere'],['刻め、年代記','niji'],['ふらりと入ってください','sakusha']].map(function(x){return [x[0],SP+x[1]+'-charasong.mp3']});
return {131:C,360:[['我らの大地','https://youtu.be/m76fNO5WUz4']],361:[['BON MEMORIA','https://youtu.be/ej6Iek9wujo']],362:[L],363:[M],364:[['小さな冒険者',SM+'theme_jinny.mp3']],446:[L]}[id]||null}
function songHtml(id){var a=songsFor(id);if(!a)return '';return '<div class="box"><div class="bh">🎵 この曲を 聴く</div>'+a.map(function(x){return '<div style="padding:6px 10px">'+esc(x[0])+(/\.mp3$/.test(x[1])?'<audio controls preload="none" src="'+x[1]+'" style="display:block;width:100%;margin-top:4px"></audio>':' <a href="'+x[1]+'" target="_blank" rel="noopener" class="ext">▶ YouTubeで聴く</a>')+'</div>'}).join('')+'</div>'}
function navHtml(t,mode,bot){
 var n=t.p.length,h='<div'+(bot?' id="bottom"':'')+' class="nav"><a href="#">■ 板にもどる</a> <a href="#t'+t.id+'">全部</a>';
 for(var a=1,k=0;a<=n&&k<8;a+=100,k++){h+=' <a href="#t'+t.id+'/r'+a+'-'+Math.min(n,a+99)+'">'+a+'-'+Math.min(n,a+99)+'</a>'}
 if(n>800)h+=' …';
 h+=' <a href="#t'+t.id+'/l50">最新50</a> <a href="#t'+t.id+'/l10">最新10</a> '+(bot?'<a href="#top">▲上へ</a>':'<a href="#bottom">▼下へ</a>')+' <a href="#" class="rnd">🎲 ランダム</a> <a href="#" class="stylebtn">🎨 '+(STYLEH?'缶詰風にする':'むかし風にする')+'</a> <a href="#" class="favbtn'+(isFav(t.id)?' on':'')+'" data-t="'+t.id+'">'+(isFav(t.id)?'★ お気に入り中':'☆ お気に入り')+'</a> <a href="#" class="laterbtn'+(isLater(t.id)?' on':'')+'" data-t="'+t.id+'">'+(isLater(t.id)?'✔ あとで読む中':'🕑 あとで読む')+'</a> <a href="#" class="readbtn'+(isRead(t.id)?' on':'')+'" data-t="'+t.id+'">'+(isRead(t.id)?'✔ 読んだ':'☐ 読んだことにする')+'</a> <a href="#" class="sharebtn" data-t="'+t.id+'">📤 シェア</a> '+partNav(t)+'</div>';
 return h}
var STYLEH=true;try{STYLEH=localStorage.getItem('bbsStyle')!=='bon'}catch(e){}
function applyStyle(){document.body.classList.toggle('honke',STYLEH)}
function renderSide(){var sd=document.getElementById('side');if(!sd)return;var cnt={},order=[];TH.forEach(function(t){t.tag.split(',').forEach(function(g){if(!cnt[g]){cnt[g]=0;order.push(g)}cnt[g]++})});
 var cur=(location.hash.match(/^#c\/(.+)$/)||[])[1];cur=cur?decodeURIComponent(cur):'';
 var h='<div class="sdh" data-sec="b">板一覧 <i></i></div><div class="sdb" data-sec="b"><a href="#" class="sdi'+(!cur&&!/^#t/.test(location.hash)?' on':'')+'">全スレ <span>'+TH.length+'</span></a>';
 order.forEach(function(c){h+='<a class="sdi'+(c===cur?' on':'')+'" href="#c/'+encodeURIComponent(c)+'">'+esc(c)+' <span>'+cnt[c]+'</span></a>'});
 h+='</div><div class="sdh" data-sec="m">メニュー <i></i></div><div class="sdb" data-sec="m"><a class="sdi" href="#u">ボン別に読む</a><a class="sdi" href="#rec">ボンのおすすめスレ</a><a class="sdi" href="#fav">お気に入りスレ</a><a class="sdi" href="#later">あとで読むスレ</a><a class="sdi" href="#read">読んだ記録</a><a class="sdi" href="#otsu">おつボンしたレス</a><a class="sdi rnd" href="#">ランダム</a></div>';
 sd.innerHTML=h;['b','m'].forEach(function(k){var c=false;try{c=localStorage.getItem('bbsSd'+k)==='1'}catch(e){}sd.querySelectorAll('[data-sec="'+k+'"]').forEach(function(e){e.classList.toggle('shut',c)})})}
document.addEventListener('click',function(e){var h=e.target.closest&&e.target.closest('.sdh');if(!h)return;var k=h.getAttribute('data-sec'),c=!h.classList.contains('shut');document.querySelectorAll('#side [data-sec="'+k+'"]').forEach(function(x){x.classList.toggle('shut',c)});try{localStorage.setItem('bbsSd'+k,c?'1':'0')}catch(x){}});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.stylebtn');if(!b)return;e.preventDefault();STYLEH=!STYLEH;try{localStorage.setItem('bbsStyle',STYLEH?'honke':'bon')}catch(x){}applyStyle();route()});
applyOshi();

/* ===== このスレの中をさがす・読んだ記録・おつボン ===== */
var _RD=null,_OT=null;
function readIds(){var a=lsGet('bbsRead',[]);return a.filter(function(id){return ORD[id]!==undefined})}
function readSet(){if(!_RD){_RD={};readIds().forEach(function(id){_RD[id]=1})}return _RD}
function isRead(id){return !!readSet()[id]}
function readCount(){return readIds().length}
function markRead(id){id=+id;if(isRead(id))return;var a=lsGet('bbsRead',[]);if(a.indexOf(id)<0){a.push(id);lsSet('bbsRead',a)}_RD=null}
function toggleRead(id){id=+id;var a=lsGet('bbsRead',[]),k=a.indexOf(id);if(k>=0)a.splice(k,1);else a.push(id);lsSet('bbsRead',a);_RD=null;return k<0}
var RTIER=[[0,'はじめの いっぽ'],[10,'ちびボン読者'],[30,'ころころ読者'],[60,'ぬくぬく読者'],[100,'おひつ級の読者'],[150,'ボン界の物知り'],[200,'かんづめちゃんねる名誉住民']];
function readTier(n,tot){if(tot>0&&n>=tot)return 'ぜんぶ読んだ！ 大ボン読者';var t=RTIER[0][1];RTIER.forEach(function(x){if(n>=x[0])t=x[1]});return t}
function stampBook(n,tot){var all=Math.floor(tot/10),got=Math.min(all,Math.floor(n/10)),h='<div class="stbook"><div class="sth">🥫 缶詰スタンプ帳 <span class="meta">('+got+' / '+all+')</span></div><div class="stg">';
 for(var i=1;i<=all;i++)h+='<span class="st'+(i<=got?' on':'')+'" title="'+(i*10)+'スレ">'+(i<=got?'🥫':i*10)+'</span>';
 return h+'</div><p class="meta" style="margin:6px 0 0">10スレ 読むごとに、缶詰が 1こ たまるよ。'+(got<all?'つぎの 缶詰まで、あと '+(got*10+10-n)+' スレ。':'ぜんぶ そろったね。')+'</p></div>'}
function readPage(){CURT=0;document.title=(STYLEH?'読んだ記録':'ごちそうさま帳')+' - かんづめちゃんねる';var ids=readIds(),tot=TH.length,n=ids.length,pc=tot?Math.round(n/tot*100):0,nx=null;
 for(var i=0;i<RTIER.length;i++){if(RTIER[i][0]>n){nx=RTIER[i];break}}
 var h='<div class="nav"><a href="#">■ スレ一覧へ戻る</a></div><div class="box"><div class="bh">📗 '+KN('読んだ記録','ごちそうさま帳')+' <span class="meta">('+n+' / '+tot+')</span></div><div class="rdbox"><div class="rdt">いまの しょうごう：<b>'+readTier(n,tot)+'</b></div><div class="rbar"><i style="width:'+pc+'%"></i></div><p class="meta" style="margin:4px 0">'+pc+'％ 読んだよ。'+(n>=tot?'ぜんぶ 読んだね。ボン！':(nx?'つぎの「'+nx[1]+'」まで、あと '+(nx[0]-n)+' スレ。':'もう ほとんど ぜんぶ！'))+'</p><p class="meta" style="margin:4px 0">さいごの ひとことまで 読むと「✔」が つくよ。スレの 上の「☐ 読んだことにする」でも つけられるよ。</p></div>'+stampBook(n,tot);
 if(!n)h+='<p class="meta" style="padding:10px">まだ ないよ。スレを さいごまで 読むと、ここに ならぶよ。</p>';
 ids.slice().reverse().forEach(function(id){var t=TH.filter(function(x){return x.id==id})[0];if(t)h+=thMini(t,'')});
 if(n)h+='<p style="padding:10px"><a href="#" class="readclr">🗑 読んだ記録を ぜんぶ けす</a></p>';
 root.innerHTML=h+'</div>';window.scrollTo(0,0)}
function otsuAll(){if(!_OT){_OT={};lsGet('bbsOtsu',[]).forEach(function(k){_OT[k]=1})}return _OT}
function otsuCount(){return lsGet('bbsOtsu',[]).length}
function toggleOtsu(k){var a=lsGet('bbsOtsu',[]),i=a.indexOf(k);if(i>=0)a.splice(i,1);else{a.unshift(k);if(a.length>300)a.length=300}lsSet('bbsOtsu',a);_OT=null;return i<0}
function otsuHtml(tid,n){var k=tid+':'+n,on=!!otsuAll()[k];return '<div class="rx"><a href="#" class="otsu'+(on?' on':'')+'" data-k="'+k+'">'+(on?'💛 おつボン！':'🤍 おつボン')+'</a></div>'}
function otsuPage0(){CURT=0;document.title=(STYLEH?'おつボンしたレス':'備蓄棚')+' - かんづめちゃんねる';var a=lsGet('bbsOtsu',[]),n=0,out='';
 a.forEach(function(k){var m=k.split(':'),t=TH.filter(function(x){return x.id==m[0]})[0],i=+m[1]-1;if(!t||!t.p[i]||t.p[i][1]==='#del')return;n++;var p=t.p[i],s2=p[1].length>80?p[1].slice(0,80)+'…':p[1];
  out+='<div class="hit" data-can="'+canOf(p[0])+'"><a href="#t'+t.id+'/p'+(i+1)+'"><b>'+esc(t.t)+'</b></a> <span class="meta">&gt;&gt;'+(i+1)+' ／ <span class="nm'+((p[0]===ADMIN_NAME||p[0]==='虹の記録係')?' adm':'')+'">'+esc(p[0])+'</span></span> <a href="#" class="otsu on otsux" data-k="'+k+'">💛 はずす</a><div class="hl">'+esc(s2)+'</div></div>'});
 root.innerHTML='<div class="nav"><a href="#">■ スレ一覧へ戻る</a></div><div class="box"><div class="bh">💛 '+KN('おつボンしたレス','備蓄棚')+' <span class="meta">('+n+')</span></div>'+(out||'<p class="meta" style="padding:10px">まだ ないよ。すきな ひとことの下の「🤍 おつボン」を おすと、ここに あつまるよ。じぶんの たんまつに だけ のこるよ。</p>')+'</div>';window.scrollTo(0,0)}
function tsrchHtml(){return '<div class="tsrch"><input id="tq" type="search" placeholder="🔍 このスレの中をさがす" autocomplete="off"><a href="#" class="tqp">▲</a><a href="#" class="tqn">▼</a><span id="tqi" class="meta"></span></div>'}
var TQ=[],TQI=-1;
function tqMark(el,qq){var n=0,w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),ns=[],x;while((x=w.nextNode()))ns.push(x);
 ns.forEach(function(tn){var tx=tn.nodeValue,nt=norm(tx);if(nt.length!==tx.length||nt.indexOf(qq)<0)return;var f=document.createDocumentFragment(),pos=0,k;
  while((k=nt.indexOf(qq,pos))>=0){if(k>pos)f.appendChild(document.createTextNode(tx.slice(pos,k)));var m=document.createElement('mark');m.className='tqm';m.textContent=tx.slice(k,k+qq.length);f.appendChild(m);pos=k+qq.length;n++}
  if(pos<tx.length)f.appendChild(document.createTextNode(tx.slice(pos)));tn.parentNode.replaceChild(f,tn)});return n}
function tqRun(v){var rs=document.querySelectorAll('#bbs-root .res'),qq=norm(v.trim()),info=document.getElementById('tqi');TQ=[];TQI=-1;
 rs.forEach(function(r){var b=r.querySelector('.bd');if(b){if(b.getAttribute('data-o')===null)b.setAttribute('data-o',b.innerHTML);b.innerHTML=b.getAttribute('data-o')}r.classList.remove('tqh','tqc')});
 if(!qq){if(info)info.textContent='';return}
 rs.forEach(function(r){var b=r.querySelector('.bd'),nm=r.querySelector('.nm'),hit=false;if(b&&tqMark(b,qq))hit=true;if(nm&&norm(nm.textContent).indexOf(qq)>=0)hit=true;if(hit){r.classList.add('tqh');TQ.push(r)}});
 if(info)info.textContent=TQ.length?TQ.length+'レスに あったよ':'みつからなかったよ';if(TQ.length)tqGo(1)}
function tqGo(d){if(!TQ.length)return;if(TQI>=0)TQ[TQI].classList.remove('tqc');TQI=TQI<0?(d>0?0:TQ.length-1):(TQI+d+TQ.length)%TQ.length;var r=TQ[TQI];r.classList.add('tqc');r.scrollIntoView({block:'center'});var info=document.getElementById('tqi');if(info)info.textContent=(TQI+1)+' / '+TQ.length+' レス'}
document.addEventListener('input',function(e){if(e.target&&e.target.id==='tq')tqRun(e.target.value)});
document.addEventListener('keydown',function(e){if(e.target&&e.target.id==='tq'&&e.key==='Enter'){e.preventDefault();tqGo(e.shiftKey?-1:1)}});
document.addEventListener('click',function(e){var t=e.target,c=t.closest?t.closest.bind(t):null;if(!c)return;var o=c('.otsu');
 if(o){e.preventDefault();var on=toggleOtsu(o.getAttribute('data-k'));if(o.classList.contains('otsux')){otsuPage();return}o.classList.toggle('on',on);o.textContent=on?'💛 おつボン！':'🤍 おつボン';return}
 var r=c('.readbtn');if(r){e.preventDefault();var rid=r.getAttribute('data-t'),ron=toggleRead(rid);document.querySelectorAll('.readbtn[data-t="'+rid+'"]').forEach(function(b){b.classList.toggle('on',ron);b.textContent=ron?'✔ 読んだ':'☐ 読んだことにする'});return}
 var q=c('.tqn,.tqp');if(q){e.preventDefault();tqGo(q.classList.contains('tqn')?1:-1);return}
 var cl=c('.readclr');if(cl){e.preventDefault();if(cl.getAttribute('data-a')!=='1'){cl.setAttribute('data-a','1');cl.textContent='⚠ もういちど おすと、ぜんぶ きえるよ';return}lsSet('bbsRead',[]);_RD=null;readPage()}});
/* ---- まとめ風: 関連スレ・人気ランキング / 名レス集 / レスを画像にする ---- */
function relHtml(t){var tg=t.tag.split(',');
 var rel=TH.filter(function(x){return x.id!==t.id&&x.tag.split(',').some(function(g){return tg.indexOf(g)>=0})}).map(function(x){var c=x.tag.split(',').filter(function(g){return tg.indexOf(g)>=0}).length;return [x,c*10000+x.p.length]}).sort(function(a,b){return b[1]-a[1]}).slice(0,5).map(function(a){return a[0]});
 var rk=TH.filter(function(x){return x.id!==t.id&&!/お知らせ/.test(x.tag)}).sort(function(a,b){return b.p.length-a.p.length||b.id-a.id}).slice(0,5);
 function li(x,i){return '<li><a href="#t'+x.id+'">'+(i!=null?'<span class="rk r'+(i+1)+'">'+(i+1)+'</span>':'')+esc(x.t)+' <span class="tc">('+x.p.length+')</span></a></li>'}
 var h='<div class="mtrel">';
 if(rel.length)h+='<div class="mth">📌 あわせて読みたい</div><ul>'+rel.map(function(x){return li(x)}).join('')+'</ul>';
 h+='<div class="mth">🏆 人気スレランキング <span class="meta">(レス数)</span></div><ul>'+rk.map(li).join('')+'</ul></div>';return h}
function meigenPage(){needAll(function(){meigenPage0()})}
function meigenPage0(){CURT=0;document.title=(STYLEH?'名レス集':'評価が高い缶')+' - かんづめちゃんねる';var L=[];
 TH.forEach(function(t){var c={};t.p.forEach(function(p,i){if(p[1]==='#del')return;var m=p[1].match(/^>>(\d+)/);if(m){var k=+m[1]-1;if(k<i)c[k]=(c[k]||0)+1}});
  for(var k in c){var q=t.p[k];if(!q||q[1]==='#del'||q[1].length>110||c[k]<3)continue;L.push([t,+k,c[k]])}});
 L.sort(function(a,b){return b[2]-a[2]||a[0].id-b[0].id}).splice(40);
 var h='<div class="nav"><a href="#">■ スレ一覧へ戻る</a></div><h2 class="ttl">🏆 '+(STYLEH?'名レス集':'評価が高い缶')+' <span class="meta">(みんなが返信したくなったレス)</span></h2><div class="mglist">';
 L.forEach(function(a,i){var t=a[0],q=t.p[a[1]];h+='<div class="mg"><span class="rk r'+(i<3?i+1:0)+'">'+(i+1)+'</span><div class="mgb">'+esc(q[1])+'</div><div class="meta">'+esc(q[0])+' ／ <a href="#t'+t.id+'/p'+(a[1]+1)+'">'+esc(t.t)+' &gt;&gt;'+(a[1]+1)+'</a> ／ 返信 '+a[2]+'件</div></div>'});
 root.innerHTML=h+'</div>';window.scrollTo(0,0)}
function wrapT(x,text,mw){var out=[];String(text).split('\n').forEach(function(par){var line='';for(var i=0;i<par.length;i++){var ch=par.charAt(i);if(line&&x.measureText(line+ch).width>mw){out.push(line);line=ch}else line+=ch}out.push(line)});return out}
function shareRes(tid,n){var t=BYID[tid],p=t&&t.p[n-1];if(!p||p[1]==='#del')return;
 var W=900,pd=48,F='"Hiragino Kaku Gothic ProN","Noto Sans JP","Meiryo",sans-serif',c=document.createElement('canvas'),x=c.getContext('2d');
 x.font='bold 30px '+F;var tl=wrapT(x,t.t,W-pd*2-30);x.font='600 34px '+F;var bl=wrapT(x,p[1],W-pd*2-10);
 var H=pd+tl.length*42+28+44+bl.length*54+36+40+pd;c.width=W;c.height=H;x=c.getContext('2d');
 x.fillStyle='#FFF8EA';x.fillRect(0,0,W,H);x.strokeStyle='#E0B77A';x.lineWidth=8;x.strokeRect(4,4,W-8,H-8);
 var y=pd;x.fillStyle='#E8505B';x.fillRect(pd,y-4,10,tl.length*42);x.font='bold 30px '+F;x.fillStyle='#7A2434';x.textBaseline='top';
 tl.forEach(function(l,i){x.fillText(l,pd+26,y+i*42+2)});y+=tl.length*42+28;
 x.font='bold 26px '+F;x.fillStyle='#2E5BA8';x.fillText(n+':',pd,y);var nw=x.measureText(n+': ').width;x.fillStyle='#1B7A2B';x.fillText(p[0],pd+nw,y);
 y+=44;x.font='600 34px '+F;x.fillStyle='#2E241C';bl.forEach(function(l,i){x.fillText(l,pd+10,y+i*54)});y+=bl.length*54+36;
 x.strokeStyle='#D8C7A3';x.lineWidth=2;x.beginPath();x.moveTo(pd,y-10);x.lineTo(W-pd,y-10);x.stroke();
 x.font='bold 22px '+F;x.fillStyle='#7A2434';x.fillText('かんづめちゃんねる',pd,y+6);x.font='20px '+F;x.fillStyle='#8A7A66';x.textAlign='right';x.fillText(tm(tid,n-1).split('.')[0],W-pd,y+8);
 c.toBlob(function(b){if(!b)return;var f=null;try{f=new File([b],'bonch-'+tid+'-'+n+'.png',{type:'image/png'})}catch(e){}
  if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:t.t}).catch(function(){})}
  else{var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='bonch-'+tid+'-'+n+'.png';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)}})}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('a.imgb');if(!b)return;e.preventDefault();shareRes(+b.getAttribute('data-t'),+b.getAttribute('data-n'))});

function show0(id,mode){
 var t=TH.filter(function(x){return x.id==id})[0];if(!t)return list();
 setTimeout(function(){markSeen(id)},1200);
 document.title=t.t+' - かんづめちゃんねる';
 mkctx(t);var from=0,jump=0;if(mode==='l10')from=Math.max(0,t.p.length-10);else if(mode==='l50')from=Math.max(0,t.p.length-50);else if(mode&&mode.charAt(0)==='p')jump=+mode.slice(1);var to=t.p.length;if(mode&&mode.charAt(0)==='r'){var rg=mode.slice(1).split('-');from=Math.max(0,(+rg[0]||1)-1);if(rg[1])to=Math.min(t.p.length,+rg[1])}
 CURT=t.id;var _rp=posAll()[t.id],_bn='';if(!mode&&_rp&&_rp[0]>=2&&_rp[0]<t.p.length)_bn='<div class="resume">📖 前は &gt;&gt;'+_rp[0]+' まで読んだよ。 <a href="#t'+t.id+'/p'+_rp[0]+'">つづきから読む</a></div>';
 var h=_bn+navHtml(t,mode)+songHtml(t.id)+'<h2 class="ttl">'+esc(t.t)+' <span class="meta">('+t.p.length+') #'+esc(t.tag.split(',').join(' / '))+'</span>'+(isRead(t.id)?' <span class="rdm">✔ 読んだ</span>':'')+'</h2>'+tsrchHtml()+adHtml(t.id,1);
 for(var i=from;i<to;i++)h+=postHtml(t,i,t.p[i]);h+=adHtml(t.id+1,1);h+=relHtml(t);
 h+=(t.p.length>=900?'<p class="meta" style="margin:8px 0">このスレッドは900レスを超えました。1000で書きこめなくなるので、次スレの用意をおねがいします。</p>':'')+navHtml(t,mode,1)+'<p class="meta" style="margin:10px 0">※このスレッドは、みる専用です。書きこみはできません。</p>';
 root.innerHTML=h;window.scrollTo(0,0);if(jump){var el=document.getElementById('r'+jump);if(el){el.classList.add('flash');el.scrollIntoView({block:'center'})}}setTimeout(trackPos,300)}

function users0(name){
 var cnt={},byName={};
 TH.forEach(function(t){t.p.forEach(function(p,i){if(p[1]==='#del'||isNN(p[0]))return;cnt[p[0]]=(cnt[p[0]]||0)+1;if(name&&p[0]===name){(byName[t.id]=byName[t.id]||{t:t,h:[]}).h.push(i)}})});
 var h='<div class="nav"><a href="#">■ スレ一覧へ戻る</a> <a href="#u">ボン一覧</a></div>';
 if(!name){
  document.title='ボン別 - かんづめちゃんねる';
  var ns=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]||(a<b?-1:1)});
  h+='<div class="box"><div class="bh">ボン別に読む <span class="meta">('+ns.length+')</span></div><div class="ulist">';
  ns.forEach(function(n){h+='<a class="uchip'+((n===ADMIN_NAME||n==='虹の記録係')?' adm':'')+'" href="#u/'+encodeURIComponent(n)+'">'+esc(n)+' <span>'+cnt[n]+'</span></a>'});
  root.innerHTML=h+'</div></div>';window.scrollTo(0,0);return}
 document.title=name+'の書きこみ - かんづめちゃんねる';
 var ids=Object.keys(byName).map(Number).sort(function(a,b){return b-a}),out='';
 ids.forEach(function(id){var e=byName[id],t=e.t,hs=e.h;
  out+='<div class="hit"><a href="#t'+t.id+'"><b>'+esc(t.t)+'</b></a> <span class="meta">#'+esc(t.tag.split(',').join(' / '))+' ／ '+hs.length+'件</span>';
  hs.slice(0,5).forEach(function(i){var s2=t.p[i][1];s2=s2.length>70?s2.slice(0,70)+'…':s2;out+='<div class="hl"><a href="#t'+t.id+'/p'+(i+1)+'">&gt;&gt;'+(i+1)+'</a> '+esc(s2)+'</div>'});
  if(hs.length>5)out+='<div class="hl meta">ほか'+(hs.length-5)+'件は、スレの中で読めるよ</div>';
  out+='</div>'});
 root.innerHTML=h+'<div class="box"><div class="bh"><span class="nm'+((name===ADMIN_NAME||name==='虹の記録係')?' adm':'')+'">'+esc(name)+'</span> の書きこみ：'+(cnt[name]||0)+'件（'+ids.length+'スレ）</div>'+(out||'<p class="meta" style="padding:10px">書きこみが見つからなかったよ。</p>')+'</div>';window.scrollTo(0,0)}
function guide(){
 document.title='ちびボンでもわかる かんづめちゃんねる - かんづめちゃんねる';
 var P=[
 ['ここは どんな ところ？','ここは「かんづめちゃんねる」。ボンたちが おしゃべりを する ところ だよ。<br>ぼくたち わたしたちは、読むだけ。<br>書きこみは できないけれど、みんなの おしゃべりを のぞくのは じゆう。ボン！'],
 ['なまえは どうなってるの？','みんなの なまえは、「ハンドルネーム」でも、ほんとうの なまえでも いいよ。<br>たとえば「赤いアタシ」は ハンドルネーム。「りり」や「いろは」は ほんとうの なまえ。<br>おみせを もっている ボンは、「なまえ@おみせ」の かたちが おすすめだよ。<br>なまえは、管理ボンの 缶詰コレクターに とうろく してもらってね。'],
 ['スレって なに？','おしゃべりの ひとまとまりを「スレ」と いうよ。<br>いちばん上に タイトルが あって、その下に、みんなの ひとこと（レス）が ならぶよ。<br>ひとこと ごとに、1、2、3…と ばんごうが ついてるよ。'],
 ['>>1 って なに？','「>>1」は「1ばんの ひとことへの おへんじ」の しるし。<br>さわると、その ひとことが ぽんっと 出てくるよ。<br>だれが だれに 話してるか、これで わかるよ。'],
 ['【主】って なに？','スレを たてた ボンの ひとことには「【主】」が つくよ。<br>だから、スレに ずっと いるボンが すぐ わかる。'],
 ['ID って なに？','ひとこと ごとに「ID:◯◯」が ついてるよ。<br>おなじ IDは、おなじ ボンの ひとこと。<br>さわると、そのボンの ひとことが ぱっと 光るよ。'],
 ['スレを さがすには？','トップの ほうの「🔍」に、ことばを 入れてみてね。<br>スレの タイトルも、ひとことの 中身も、なまえも さがせるよ。<br>「板（カテゴリ）」を えらぶと、ごはん、おしごと、ボンダイル…と わけて みられるよ。'],
 ['ならびかえ と ランダム','「新着順」「レス数順」「更新順(age)」で ならびかえが できるよ。<br>まよったら「🎲 ランダム」を おしてみて。ぐうぜんの スレに とぶよ。'],
 ['ボンべつに 読む','「ボン別に読む」を おすと、すきな ボンの ひとことだけを あつめて 読めるよ。<br>「このボンの はなし、もっと 読みたい！」と おもったら ここへ どうぞ。'],
 ['ながい スレは？','上と下に「全部／1-100／101-／最新50／最新10」が あるよ。<br>ながい スレでも、よみたい ところから ひらけるよ。<br>つづきの スレは「次スレ ▶」で いけるよ。'],
 ['みための きりかえ','「🎨」を おすと、かんづめちゃんねるの みためを かえられるよ。<br>すきな ほうを えらんでね。'],
 ['「むかし風」って？','むかしながらの けいじばんの すがた。<br>はいいろの 背景に、みどりの 見出し、あおい ばんごう。<br>ならんだ もじが しゅやくで、すっきり たくさん 読めるよ。<br>ふるい けいじばんが すきな ボンは、こっちが おちつくよ。'],
 ['「缶詰風」って？','ボンたちらしい、まるくて かわいい すがた。<br>ひとことが、まるい カードに なって、ボンごとに、なまえや わくの いろが ちがうよ。ボンたちが、それぞれ じぶんで カスタマイズ して いるんだ。<br>なまえの よこには、そのボンの かおが ちょこん。うしろには、うすく 缶詰や ボンの もよう。<br>スレの タイトルの まえにも、ちいさな 缶詰が いるよ。<br>缶詰コレクターは ワインレッドだよ。'],
 ['あとで また 読みたい とき','スレの 上の「☆ お気に入り」を おすと、スレが ★に なって、「⭐ お気に入り」に ならぶよ。<br>とちゅうまで 読んだスレは、トップの「📖 続きから 読む」から ひらけるよ。<br>あたらしい スレには「NEW」の めじるしが つくよ。<br>「📤 シェア」で、スレの アドレスを ともだちに おくれるよ。<br>「🔠 文字」で、字の おおきさも かえられるよ。<br>すきな ボンを えらぶ「🎯 ボンのおすすめスレ」も あるよ。'],
 ['スレの なかを さがす・読んだしるし・おつボン','スレを ひらくと、タイトルの 下に「🔍 このスレの中をさがす」が あるよ。ことばを 入れると、あった ところに きいろい しるしが つくよ。▼▲で つぎへ いけるよ。<br>さいごまで 読んだスレには「✔」が つくよ。「📗 読んだ記録」で、いくつ 読んだか みられるよ。<br>すきな ひとことには「🤍 おつボン」を おしてね。「💛 おつボンしたレス」に あつまるよ。<br>ぜんぶ、じぶんの たんまつに だけ のこるよ。'],
 ['ホームがめんに おく','ホームがめんに ついかすると、アプリみたいに ひらけるよ。<br>アプリの ときは「◀ もどる」「すすむ ▶」の ボタンが でるよ。'],
 ['ボンの ことば','おどろいたときは「ボン！？」、ふしぎなときは「ボン？」、しょんぼりは「しょボン」、ごはんは「ボーン！」。<br>スレを たてたら「おつボン」と いってもらえるよ。<br>かおもじ (・ω・) を つかっても いいよ。'],
 ['板（カテゴリ）って なに？','スレは「板」ごとに わかれてるよ。トップで えらぶと、その板の スレだけ 見られるよ。<br><b>ほっぺ</b>：ほっぺの はなし。<br><b>ごはん</b>：おにぎりや おやつの はなし。<br><b>暮らし</b>：まいにちの こと、ふつうの おしゃべり。<br><b>おうち・おへや</b>：おうちの なかの こと。<br><b>おしごと</b>：おみせや おしごとの はなし。<br><b>季節・行事</b>：クリスマス、お正月など、その ときの できごと。<br><b>おでかけ・町あるき</b>：町や 旅の おはなし。<br><b>町のうわさ</b>：町の ニュースや うわさ。<br><b>あそび・クイズ</b>：しりとり、なぞなぞ、みんなで あそぶ こと。<br><b>うた・おんがく</b>：うたや おんがくの はなし。<br><b>顔文字・ことば</b>：ことばや 顔文字、ハンドルネームの はなし。<br><b>なりきり</b>：ほかの だれかの まねを して あそぶ。<br><b>缶詰</b>：缶の話は、こちらへどうぞ。<br><b>備蓄・もしも</b>：もしもの時のそなえを話しましょう。<br><b>生きもの・ペット</b>：生きものの話を聞かせてください。<br><b>ゆめ・ねむり</b>：見たゆめの話を聞かせてください。<br><b>おしゃれ・着るもの</b>：着るものの話をしましょう。<br><b>幼稚園・学校</b>：幼稚園や学校の話を聞かせてください。<br><b>旅・乗りもの</b>：旅や乗りものの話をしましょう。<br><b>どうぐ・工作</b>：作ったものを教えてください。<br><b>本・まんが・映画</b>：読んだものや見たものを教えてください。<br><b>園芸・花</b>：植えたものの話をしましょう。<br><b>こわい話・ふしぎ</b>：ふしぎな話を聞かせてください。<br><b>今日のできごと</b>：今日あったことを書いてください。<br><b>ゲーム攻略</b>：遊びかたのコツを教えてください。<br><b>恋・どきどき</b>：どきどきした話をここでどうぞ。<br><b>迷子・落とし物</b>：落とし物の知らせはこちらへ。<br><b>雑学</b>：知っていることを教えてください。<br><b>お料理レシピ</b>：作りかたを教えあいましょう。<br><b>おそうじ・片づけ</b>：片づけの話をしましょう。<br><b>おこづかい・お買いもの</b>：お買いものの話をしましょう。<br><b>健康・からだケア</b>：からだをいたわる話をしましょう。<br><b>じまん・見せて</b>：見せたいものを教えてください。<br><b>ありがとう・伝言</b>：伝えたいことをここにどうぞ。<br><b>お祝い・記念日</b>：お祝いしたいことを教えてください。<br><b>深夜の板</b>：夜ふかしの時間のおしゃべりはこちら。<br>🍑 <b>ボンのからだ</b>：ほっぺや ぷるぷるなど、ボンの からだの こと。<br>💗 <b>愛でる</b>：かわいい ところを みんなで めでる スレ。<br>❓ <b>質問ある？</b>：ボンに ききたい ことを あつめる スレ。<br>🗣 <b>語るスレ</b>：じっくり おもいでや おもいを かたる スレ。<br>🆘 <b>こまりごと・相談</b>：こまった ときの そうだん。<br>📖 <b>解説</b>：ものしりの ボンが、ていねいに おしえてくれる スレ。<br>📚 <b>小説・絵本</b>：博物館の おはなしや 絵本の かんそう。<br>🏜 <b>ボンダイル</b>：ボンダイルから きた ボンたちの はなし。<br>🧸 <b>ちびボンのへや</b>：ちび・のびのび・きらきらボン期の ボンだけが、おとなの ボンなしで 書きこめる 板。おとなの ボンは 見るだけだよ。<br>🍶 <b>おとなの遊戯</b>：おとなボン期いじょうの ボンだけが 書きこめる 板。景品や ちいさな 賭けごとの はなしは、ここだけ。子どもボンは 見るだけだよ。<br>📘 <b>ボンペディア</b>：ボン界の 百科事典の はなし。<br>🥫 <b>管理ボン</b>：缶詰コレクター（管理ボン）からの スレ。<br>🔔 <b>お知らせ・新機能</b>：あたらしい きのうや おしらせ。'],
 ['おやくそく','1. やさしい ことばで 書くよ。<br>2. なまえは、ハンドルネームでも、ほんとうの なまえでも いいよ。<br>3. なまえは、管理ボンの 缶詰コレクターに とうろく してもらうよ（とうろくせい）。<br>4. こどもの ボンは、おとなの ボンが そばに いる ときだけ 書くよ。<br>5. けんか ごし、かげぐち、ひどい わるぐちは しないよ。<br>6. つらい ことばを 見つけたら、管理ボンに しらせてね。<br>7. ボンどうしは、なまえに「さん」や「ちゃん」を つけて よぶことが おおいよ。ボンごとに ちがうから、スレを 読んで たしかめてね。<br>8. スレの タイトルには、【質問】【語る】のような ジャンルを つけるよ。<br>9. こわい はなし、ひどい はなしは しないよ。ボン界は やさしい せかい。<br>10. ボン玉（おかね）を かけごとに つかう はなしは しないよ。<br>11. おわりに かおもじを そえても いいよ。<br>12. スレを たてた ボンには「おつボン」。'],
 ['こまったら','わからないことが あったら、「お知らせ・新機能」の スレを のぞいてみてね。<br>管理ボンの 缶詰コレクターも、いつも みんなの こえを 読んでいるよ。<br>ここは、ボン界は やさしい世界。ゆっくり たのしんでね。']
 ];
 var h='<div class="nav"><a href="#">■ スレ一覧へ戻る</a></div><div class="box guide"><div class="bh">📖 ちびボンでもわかる かんづめちゃんねる <span class="meta">（ボンのための つかいかた えほん）</span></div><div class="gbody">'+'<div class="gimg"><img src="img/ehon/cover.webp" alt="スマホをのぞきこむボンたち"></div>';
 var GI={0:'mado',3:'res',6:'sagasu',10:'mitame',13:'benri',15:'kotoba'};
 P.forEach(function(p,i){h+='<div class="gpage"><div class="gn">'+(i+1)+'</div><div class="gt">'+p[0]+'</div><p>'+p[1]+'</p>'+(GI[i]?'<div class="gimg"><img src="img/ehon/'+GI[i]+'.webp" alt="" loading="lazy"></div>':'')+'</div>'});
 var GR=[['ボンの なかまたち',['赤いアタシ','にこにこ(ˊ▽ˋ )','ひょえ(○△○)','おひつのとなり','ねむ','そでかくし','虹の記録係','缶詰コレクター'],'缶詰風の色：赤・黄・青・緑・紫・ピンク・にじ・ワインレッド'],['ボンダイルの ボン',['ジニーのおじいちゃん','赤ずきん','リッチ@ジニーの親父','ジニーのお母さん','ジニー@見習いディガー','木かげのひと','酒場の歌い手','鋼','ギュスのお母さん','弟のほう','マリー','ヤーデの槍','ギュス様一筋','世話焼き','ヨハン','兄貴分','ベテラン術士','物知り姉さん','ギュスの父','無口な剣士','荷物持ち担当','お財布係','ヴァン先生の弟子','サルゴン','ボルス様','トーワ@野生の勘','モイ'],'ボンダイルから きた ボンたち。カードの色は、ナイツ家が ぶどう色、エーデルリッターが 青緑'],['幼稚園の ボン',['ぐみ先生','のんびり園長','えだ先生','知恵袋','いろは','古着あつめ','りりぃ'],'先生たちと、園児たち。園児は、先生が そばに いる ときに 書くよ'],['町の ボン',['たがや@農家','早起き駅員','番台のあねご','まちの巡査さん','もこ@パン屋','おまけ多め','おたより便','町の記者さん','しろ先生','ひだまりのよもぎ','本のしおり','商店街の兄ちゃん','気づかいノート','まどか@役場','ららら'],'まちで くらす ボンたち。スカイブルー']];
 h+='<div class="gpage gusers"><div class="gn">★</div><div class="gt">ここに いる ボンたち</div><p>なまえを おすと、その ボンの ひとことを まとめて 読めるよ。<br>なまえの よこの え(絵文字)は、缶詰風の ときの しるしだよ。</p>';
 GR.forEach(function(g){h+='<div class="gg"><div class="ggt">'+g[0]+' <span class="meta">'+g[2]+'</span></div><div class="ulist">';g[1].forEach(function(n){h+='<a class="uchip" href="#u/'+encodeURIComponent(n)+'"><span class="ge">'+(BFACE[n]&&n.indexOf(BFACE[n])<0?BFACE[n]:'')+'</span> '+esc(n)+'</a>'});h+='</div></div>'});
 h+='<div class="gg"><div class="ggt">とうろくせい</div><p style="margin:2px 0">ここでは、みんな なまえを とうろく してから 書くよ。ハンドルネームでも ほんみょうでも、どちらでも だいじょうぶ。おみせを もっている ボンは、「なまえ@おみせ」の かたちで 書くのが おすすめだよ。とうろくは、缶詰コレクター（管理ボン）に おねがいしてね。</p></div></div>';
 h+='<div class="gimg"><img src="img/ehon/end.webp" alt="手をふるボンたち" loading="lazy"></div>';
 h+='<p class="meta" style="text-align:center;margin:14px 0 4px">おしまい。ボン！</p></div></div>';
 root.innerHTML=h;window.scrollTo(0,0)}
function cansPage(){
 CURT=0;document.title='缶図鑑 - かんづめちゃんねる';
 var C=[
  ['sekihan','赤飯缶','7ボン','おこ・にこ・ひょえ・もぐ・ねむ・てれ・にじ。7ボンのレスに使われるよ。'],
  ['niku','肉缶','ボンダイルの住人','ボンダイルから来たボンたちのレスに使われるよ。'],
  ['mikan','みかん缶','先生・園児','幼稚園の先生や園児などのレスに使われるよ。'],
  ['saba','鯖缶','町の住人','町で暮らす住人たちのレスに使われるよ。'],
  ['gunyo','軍用缶','板ごとの名無し','名前を隠して書きこむ名無しのレスに使われるよ。'],
  ['gyudon','牛丼缶','缶詰コレクター','館長でもある缶詰コレクターのレスに使われるよ。'],
  ['kin','金缶','管理ボンのお知らせ','缶詰コレクターが立てた「お知らせ・新機能」のスレだけに使われる特別な缶だよ。']
 ];
 var h='<div class="nav"><a href="#">■ スレ一覧へ戻る</a></div><div class="box can-guide"><div class="bh">🥫 缶図鑑</div><p class="can-intro">缶詰風では、書きこんだボンや名無しの種類によって、缶の絵が変わるよ。スレ一覧には立て主の缶、スレの中にはレスを書いたボンの缶が並ぶんだ。</p><div class="can-grid">';
 C.forEach(function(c){h+='<article class="can-card"><img src="img/can_'+c[0]+'.webp" alt="'+c[1]+'" loading="lazy"><div><h3>'+c[1]+'</h3><div class="can-who">'+c[2]+'</div><p>'+c[3]+'</p></div></article>'});
 h+='</div><p class="can-foot">※金缶は、管理ボンのお知らせスレだけの特別仕様。それ以外は、立て主や書きこんだボンの種類に合わせて表示されるよ。</p></div>';
 root.innerHTML=h;window.scrollTo(0,0)
}


/* ===== 今日の名レス・ボン当てクイズ・スレガチャ ===== */
function okPost(p){return p&&p[1]!=='#del'&&p[1].indexOf('>>')<0&&p[1].length>=15&&p[1].length<=90&&p[1].indexOf('http')<0}
function todayHtml(){setTimeout(fillToday,0);return '<div class="box today"><div class="bh">🌟 '+KN('今日の名レス','今日のひと缶')+'</div><div id="today" class="rdbox meta">よみこみちゅう……</div></div>'}
function fillToday(){var d=new Date(),seed=d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate(),n=0;
 (function pick(){var t=TH[(seed*7919+n*131)%TH.length];loadChunk(t.c,function(ok){var el=document.getElementById('today');if(!el)return;if(!ok){el.textContent='いまは よみこめないよ。';return}
  var a=[];t.p.forEach(function(p,i){if(okPost(p))a.push(i)});if(!a.length){if(++n<20)pick();return}
  var i=a[seed%a.length],p=t.p[i];el.className='rdbox';el.innerHTML='<div>「'+esc(p[1])+'」</div><div class="meta">'+esc(p[0])+' ／ <a href="#t'+t.id+'/p'+(i+1)+'">'+esc(t.t)+'</a></div>'})})()}
var QZ={n:0,ok:0,a:null};
function quizPage(){CURT=0;document.title='ボン当てクイズ - かんづめちゃんねる';
 root.innerHTML='<div class="nav"><a href="#">■ スレ一覧へ戻る</a></div><div class="box"><div class="bh">❓ このレス、だれが 書いた？</div><div class="rdbox" id="qz">よみこみちゅう……</div></div>';window.scrollTo(0,0);quizNext()}
function quizNext(){var t=TH[Math.floor(Math.random()*TH.length)];loadChunk(t.c,function(ok){var el=document.getElementById('qz');if(!el)return;if(!ok){el.textContent='いまは よみこめないよ。';return}
  var a=t.p.filter(function(p){return okPost(p)&&p[1].indexOf(p[0].split(/[@(（]/)[0])<0});if(!a.length)return quizNext();
  var p=a[Math.floor(Math.random()*a.length)],names=[];
  TH.forEach(function(x){if(LOADED[x.c])x.p.forEach(function(q){if(q[0]!==p[0]&&names.indexOf(q[0])<0)names.push(q[0])})});
  var c=[p[0]];while(c.length<4&&names.length)c.push(names.splice(Math.floor(Math.random()*names.length),1)[0]);
  c.sort(function(){return Math.random()-.5});QZ.a={name:p[0],tid:t.id,title:t.t};
  el.innerHTML='<div style="margin-bottom:8px">「'+esc(p[1])+'」</div><div>'+c.map(function(x){return '<button type="button" class="qbtn qzb" data-n="'+esc(x)+'">'+esc(x)+'</button>'}).join('')+'</div><div id="qzr" aria-live="polite"></div><p class="meta" id="qzs">せいかい '+QZ.ok+' / '+QZ.n+'</p>'})}
function gachaPage(){CURT=0;document.title=(STYLEH?'スレガチャ':'どれが出るかな缶')+' - かんづめちゃんねる';
 root.innerHTML='<div class="nav"><a href="#">■ スレ一覧へ戻る</a></div><div class="box"><div class="bh">🥫 '+(STYLEH?'スレガチャ':'どれが出るかな缶')+'</div><div class="rdbox gacha"><div id="gcan">🥫</div><button type="button" class="qbtn gcb">'+(STYLEH?'ガチャを回す':'缶詰を あける')+'</button><div id="gres" aria-live="polite"></div></div></div>';window.scrollTo(0,0)}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.qzb');
 if(b&&QZ.a){var hit=b.getAttribute('data-n')===QZ.a.name,A=QZ.a;QZ.a=null;QZ.n++;if(hit)QZ.ok++;document.getElementById('qzs').textContent='せいかい '+QZ.ok+' / '+QZ.n;
  document.getElementById('qzr').innerHTML='<p><b>'+(hit?'せいかい！ ボン！':'ざんねん。')+'</b> 書いたのは '+esc(A.name)+'。<br><a href="#t'+A.tid+'">'+esc(A.title)+'</a></p><button type="button" class="qbtn qznext">つぎの もんだい</button>';return}
 if(e.target.closest&&e.target.closest('.qznext')){quizNext();return}
 b=e.target.closest&&e.target.closest('.gcb');
 if(b){var u=TH.filter(function(t){return !isRead(t.id)});if(!u.length)u=TH;var t=u[Math.floor(Math.random()*u.length)],can=document.getElementById('gcan');
  can.className='';void can.offsetWidth;can.className='shake';b.disabled=true;document.getElementById('gres').innerHTML='';
  setTimeout(function(){var r=document.getElementById('gres');if(!r)return;r.innerHTML='<p><b>ぱかっ！</b></p>'+thMini(t,'');b.disabled=false;b.textContent='もう 1こ あける'},700)}});
function route(){var _b0=document.getElementById('boardico');if(_b0){_b0.hidden=true;_b0.parentNode.className=''}var h=location.hash,m=h.match(/^#t(\d+)(?:\/(l10|l50|p\d+|r\d+-\d*))?$/);if(m)show(m[1],m[2]);else if(m=h.match(/^#c\/(.+)$/))list(decodeURIComponent(m[1]),'');else if(m=h.match(/^#q\/(.+)$/))list('',decodeURIComponent(m[1]));else if(m=h.match(/^#u(?:\/(.+))?$/))users(m[1]?decodeURIComponent(m[1]):'');else if(h==='#meigen'){CURT=0;meigenPage()}else if(h==='#guide')guide();else if(h==='#cans')cansPage();else if(h==='#quiz')quizPage();else if(h==='#gacha')gachaPage();else if(h==='#set')setPage();else if(h==='#fav'){CURT=0;favPage()}else if(h==='#later')laterPage();else if(h==='#read')readPage();else if(h==='#otsu')otsuPage();else if(m=h.match(/^#dict(?:\/(.+))?$/)){dictPage(m[1]?decodeURIComponent(m[1]):'')}else if(m=h.match(/^#rec(?:\/(.+))?$/)){CURT=0;recPage(m[1]?decodeURIComponent(m[1]):'')}else if(/^#(r\d+|top|bottom)$/.test(h)){}else list()}
document.addEventListener('mouseover',function(e){var a=e.target.closest&&e.target.closest('a.anc,a.rpl');if(!a){pop.style.display='none';return}
 var h='';nums(a.getAttribute('data-r')).slice(0,12).forEach(function(n){var el=document.getElementById('r'+n);if(el)h+='<div class="pi">'+el.innerHTML+'</div>'});if(!h)return;
 pop.innerHTML=h;var r=a.getBoundingClientRect();pop.style.display='block';pop.style.left=Math.max(4,Math.min(r.left,window.innerWidth-pop.offsetWidth-4))+'px';pop.style.top=(window.scrollY+r.bottom+4)+'px'});
document.addEventListener('click',function(e){var rn=e.target.closest&&e.target.closest('a.rnd');if(rn){e.preventDefault();var cur=(location.hash.match(/^#t(\d+)/)||[])[1],c=TH.filter(function(t){return String(t.id)!==cur});location.hash='#t'+c[Math.floor(Math.random()*c.length)].id;return}
 var rt=e.target.closest&&e.target.closest('.retrybtn');if(rt){e.preventDefault();var rr=document.getElementById('results'),rq=document.getElementById('q');if(rr&&rq){rr.innerHTML=resultsHtml(CURC,rq.value);rq.focus()}else route();return}
 var sb=e.target.closest&&e.target.closest('.sb');if(sb){e.preventDefault();SORT=sb.getAttribute('data-s');try{localStorage.setItem('bbsSort',SORT)}catch(x){}var rs=document.getElementById('results'),qi=document.getElementById('q');if(rs)rs.innerHTML=resultsHtml(CURC,qi?qi.value:CURQ);return}
 var t=e.target.closest&&e.target.closest('.rpl');if(t){e.preventDefault();return}
 var v=e.target.closest&&e.target.closest('#bbs-root .idv');if(!v)return;var id=v.getAttribute('data-id'),on=v.getAttribute('data-on')!=='1';
 [].forEach.call(document.querySelectorAll('#bbs-root .res'),function(r){r.classList.toggle('hi',on&&r.getAttribute('data-id')===id)});
 [].forEach.call(document.querySelectorAll('#bbs-root .idv'),function(s){s.setAttribute('data-on','')});if(on)v.setAttribute('data-on','1')});
applyStyle();applyFs();applyLh();window.addEventListener('hashchange',function(){renderSide()});window.addEventListener('hashchange',route);route();renderSide();

/* ===== 缶詰風だけ: 画面の「読む」を「食べる」に(本文・スレ名・名前は そのまま) ===== */
(function(){
function arc(){var h=root.querySelector('h2.ttl[data-arc]');if(!h)return;var half=h.clientWidth/2;if(!half)return;[].forEach.call(h.querySelectorAll('.cx-ch'),function(c){var u=(c.offsetLeft+c.offsetWidth/2-half)/half;c.style.transform='translateY('+(11*(1-u*u)).toFixed(1)+'px) rotate('+(-Math.atan(22*u/half)).toFixed(3)+'rad)'})}
window.addEventListener('resize',arc);
function canTitle(){var h=root.querySelector('h2.ttl:not([data-arc])');if(!h||document.body.classList.contains('honke')||!h.parentNode.querySelector('.tsrch')||!h.firstChild||h.firstChild.nodeType!==3)return;
 var full=h.firstChild.nodeValue.trim(),txt=full.replace(/【[^】]*】\s*/g,'')||full,f=document.createDocumentFragment();
 Array.from(txt).forEach(function(c){var e=document.createElement('span');e.className='cx-ch';e.setAttribute('aria-hidden','true');e.textContent=c;f.appendChild(e)});
 h.setAttribute('data-arc','1');h.setAttribute('aria-label',full);h.replaceChild(f,h.firstChild);arc();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(arc);setTimeout(arc,600)}
new MutationObserver(canTitle).observe(root,{childList:true,subtree:true});canTitle();
window.addEventListener('hashchange',function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('honke'))return;var old=document.querySelector('.cx-drop');if(old)old.remove();var d=document.createElement('span'),g=document.createElement('span');d.className='cx-drop';g.className='cx-goton';g.textContent='ゴトン';d.setAttribute('aria-hidden','true');d.appendChild(g);document.body.appendChild(d);setTimeout(function(){d.remove()},1100)});
var SKIP='.cx-keep,.bd,.nm,.ttl,.notice,script,style,textarea';
var R=[[/おつボンしたレス/g,'備蓄棚'],[/新着/g,'入荷'],[/シェア/g,'お裾分け'],[/書き?[こ込]む/g,'缶に詰める'],[/レス数/g,'缶数'],[/(\d\s*)レス/g,'$1缶'],[/お気に入り/g,'とっておき'],[/あとで読む中/g,'おやつにとっておき中'],[/あとで読む/g,'おやつにとっておく'],[/読んだ記録/g,'ごちそうさま帳'],[/検索(?!に)/g,'棚をさがす'],[/おつボン(?=したレス|！|$)/g,'備蓄'],[/つまみ読み/g,'つまみ食い'],[/未読/g,'まだ食べてない'],[/読め(?=[るたなまず])/g,'食べられ'],[/読んで/g,'食べて'],[/読んだ/g,'食べた'],[/読む/g,'食べる'],[/読もう/g,'食べよう'],[/読ま/g,'食べ'],[/読み(?!こ|込|上)/g,'食べ']];
var MEAN=/^(おつボンしたレス|新着|シェア|書き?[こ込]む|レス数|お気に入り|あとで読む中|あとで読む|読んだ記録|検索|おつボン|つまみ読み|未読|読んだ|読む)$/;
function conv(s,hint){return s.split(/(ラベルを読んだボン|しおりを挟んだ缶|（(?:おつボンしたレス|新着|シェア|書き?[こ込]む|レス数|お気に入り|あとで読む中|あとで読む|読んだ記録|検索|おつボン|つまみ読み|未読|読んだ|読む)）)/).map(function(x,i){if(i%2)return x;var keep=[];R.forEach(function(r){x=x.replace(r[0],function(m,g){var to=r[1].replace('$1',typeof g==='string'?g:'');if(!hint||!MEAN.test(m))return to;keep.push(to+'（'+m+'）');return '\u0001'+(keep.length-1)+'\u0002'})});return x.replace(/\u0001(\d+)\u0002/g,function(a,k){return keep[k]})}).join('')}
function node(n){
 var p=n.parentNode;if(!p||!p.closest||p.closest(SKIP))return;
 var a=p.closest('a[href^="#t"]');if(a&&p===a&&/^#t\d/.test(a.getAttribute('href')))return;
 var v=n.nodeValue;
 if(document.body.classList.contains('honke')){if(n._o!==undefined&&v===n._n){n.nodeValue=n._o;n._o=undefined}return}
 if(v===n._n)return;var c=conv(v,!!p.closest('button,a,summary,.bh'));if(c!==v){n._o=v;n._n=c;n.nodeValue=c}}
function hold(e){var v=e.getAttribute('placeholder');if(document.body.classList.contains('honke')){if(e._o!==undefined){e.setAttribute('placeholder',e._o);e._o=undefined}return}var c=conv(v);if(c!==v){e._o=v;e.setAttribute('placeholder',c)}}
function walk(e){if(e.nodeType===3){node(e);return}if(e.nodeType!==1)return;if(e.hasAttribute('placeholder'))hold(e);[].forEach.call(e.querySelectorAll('[placeholder]'),hold);var w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),n,a=[];while(n=w.nextNode())a.push(n);a.forEach(node)}
new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')node(m.target);else [].forEach.call(m.addedNodes,walk)})}).observe(document.body,{childList:true,characterData:true,subtree:true});
var was=document.body.classList.contains('honke');
new MutationObserver(function(){var h=document.body.classList.contains('honke');if(h!==was){was=h;walk(document.body)}}).observe(document.body,{attributes:true,attributeFilter:['class']});
walk(document.body);
})();

/* ===== 缶詰の見た目: 棚・値札・大容量・開けたて・ふた・空き缶・たたく音・缶の底 ===== */
(function(){
var root=document.getElementById('bbs-root');if(!root)return;
var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,done='',base=0;
function mk(cls,text){var e=document.createElement('span');e.className=cls;e.textContent=text;return e}
var io=window.IntersectionObserver?new IntersectionObserver(function(a){a.forEach(function(x){var r=x.target;
 if(x.isIntersecting){r._lid=1}
 else if(r._lid&&x.boundingClientRect.bottom<0&&!r._aki){r._aki=1;r.classList.add('aki');r.appendChild(mk('cx-aki','空き缶'))}})}):null;
function deco(){
 [].forEach.call(root.querySelectorAll('.tr:not([data-cx])'),function(row){var a=row.querySelector('a[href^="#t"]');if(!a)return;var id=+a.getAttribute('href').slice(2),t=TH.filter(function(x){return x.id===id})[0];if(!t)return;
  row.setAttribute('data-cx',canOf(t.p[0][0]));var bc=BOARDC[t.tag.split(',')[0]];if(bc){row.style.setProperty('--bc',bc);row.classList.add('cx-tint')}if(t.p.length>=40)a.appendChild(mk('cx-big','大容量'))});
 [].forEach.call(root.querySelectorAll('.tr[data-cx] .meta:not([data-age])'),function(m){m.setAttribute('data-age','1');var d=m.textContent.match(/最終 (\d+)\/(\d+)/);if(!d)return;var now=new Date(),x=new Date(now.getFullYear(),d[1]-1,+d[2]);if(x-now>2*864e5)x.setFullYear(x.getFullYear()-1);if(now-x>90*864e5)m.parentNode.appendChild(mk('cx-old','熟成中'))});
 [].forEach.call(root.querySelectorAll('p.meta:not(.cx-empty)'),function(p){if(p.textContent.indexOf('見つからなかった')>=0){p.classList.add('cx-empty')}});
 var rs=root.querySelectorAll('.res[id^="r"]');if(!rs.length||!root.querySelector('.tsrch'))return;
 var key=location.hash+'|'+CURT;
 if(done!==key){done=key;var m=lsGet('bbsCanSeen',{});base=m[CURT]||0}
 var max=0;
 [].forEach.call(rs,function(r){var n=+r.id.slice(1);if(n>max)max=n;if(r._cx)return;r._cx=1;
  
  if(base&&n>base)r.appendChild(mk('cx-new','開けたて'));if(io)io.observe(r)});
 var m2=lsGet('bbsCanSeen',{});if(max>(m2[CURT]||0)){m2[CURT]=max;lsSet('bbsCanSeen',m2)}
 var last=rs[rs.length-1];if(!root.querySelector('.cx-bottom')){var b=document.createElement('div');b.className='cx-bottom';b.textContent='缶の底';last.parentNode.insertBefore(b,last.nextSibling);
  var st=document.createElement('div');st.className='cx-stack';var left=Math.min(rs.length,36),w=8;while(left>0){var row=document.createElement('div');for(var k=0;k<Math.min(w,left);k++)row.appendChild(document.createElement('i'));st.insertBefore(row,st.firstChild);left-=w;w--}
  st.appendChild(mk('cx-count',rs.length+'缶 食べた！'));b.parentNode.insertBefore(st,b.nextSibling)}
}
new MutationObserver(deco).observe(root,{childList:true,subtree:true});deco();
document.addEventListener('click',function(e){var o=e.target.closest&&e.target.closest('.otsu');if(!o||document.body.classList.contains('honke')||!o.classList.contains('on'))return;
 var s=mk('cx-kan',['カンッ！','コンッ！','カーン！'][Math.floor(Math.random()*3)]);s.style.left=(e.pageX-30)+'px';s.style.top=(e.pageY-40)+'px';document.body.appendChild(s);setTimeout(function(){s.remove()},900)});
})();
/* リンクをコピー(いまのページ・スレのアドレス) */
(function(){var hd=document.querySelector('header');if(!hd)return;
var b=document.createElement('button');b.type='button';b.id='copylink';b.innerHTML=BI('link');b.setAttribute('aria-label','このページのリンクをコピー');
var base=b.innerHTML,tm2;
function done(ok){b.innerHTML=BI(ok?'ok':'ng');clearTimeout(tm2);tm2=setTimeout(function(){b.innerHTML=base},2000)}
function fb(t){var a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}document.body.removeChild(a);done(ok)}
b.addEventListener('click',function(){var u=location.href.split('#')[0]+(/^#t\d+/.test(location.hash)?location.hash.replace(/#(t\d+).*/,'#$1'):'');
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(function(){done(true)},function(){fb(u)})}else fb(u)});
hd.appendChild(b)})();



})();

/* レスを1つずつ見る */
(function(){var root=document.getElementById('bbs-root');if(!root)return;var timer=0,hidden=[],btn=null;
function stop(){clearTimeout(timer);timer=0;hidden.forEach(function(r){r.style.display=''});hidden=[];if(btn)btn.textContent='▶ 1つずつ見る'}
function step(){var r=hidden.shift();if(!r){stop();return}r.style.display='';r.scrollIntoView({block:'end',behavior:'smooth'});if(!hidden.length){stop();return}timer=setTimeout(step,Math.min(4500,1200+r.textContent.length*25))}
function start(){var rs=[].slice.call(root.querySelectorAll('.res'));if(rs.length<2)return;hidden=rs.slice(1);hidden.forEach(function(r){r.style.display='none'});btn.textContent='■ ぜんぶ表示する';rs[0].scrollIntoView({block:'start'});timer=setTimeout(step,1500)}
function add(){var s=root.querySelector('.tsrch');if(!s||root.querySelector('#replaybtn'))return;clearTimeout(timer);timer=0;hidden=[];btn=document.createElement('button');btn.type='button';btn.id='replaybtn';btn.className='clrbtn';btn.textContent='▶ 1つずつ見る';btn.addEventListener('click',function(){if(timer)stop();else start()});s.parentNode.insertBefore(btn,s)}
new MutationObserver(add).observe(root,{childList:true,subtree:true});window.addEventListener('hashchange',stop);add()})();

/* ===== 小ネタ: 缶詰コレクターのひとりごと / キリ番 / 缶パカッ / 夜中 / おつかれ缶 / ほっぺ / 空き缶 ===== */
(function(){
var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(tag,css,text){var e=document.createElement(tag);e.style.cssText=css;if(text)e.textContent=text;return e}
var CARD='border:2px solid #722F37;border-radius:14px;background:#FFF6E3;color:#3A2A1E;text-align:center;';
function toast(text){var t=el('div','position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9998;padding:10px 18px;white-space:nowrap;font-weight:700;'+CARD,text);t.setAttribute('role','status');document.body.appendChild(t);setTimeout(function(){t.remove()},3000)}
var lg=document.getElementById('logohome'),taps=0,last=0,held=false;
if(lg){
 var img=lg.querySelector('img');lg.style.webkitTouchCallout='none';lg.style.userSelect='none';lg.style.webkitUserSelect='none';if(img)img.draggable=false;
 var tm=0;function off(){clearTimeout(tm);if(img)img.style.transform=''}
 lg.addEventListener('pointerdown',function(){held=false;clearTimeout(tm);tm=setTimeout(function(){held=true;if(img){img.style.transition=still?'none':'transform .9s cubic-bezier(.3,1.8,.5,1)';img.style.transform='scale(1.14,.9)'}toast('ほっぺが のびる〜')},500)});
 ['pointerup','pointercancel','pointerleave'].forEach(function(n){lg.addEventListener(n,off)});
 lg.addEventListener('contextmenu',function(e){e.preventDefault()});
 lg.addEventListener('click',function(e){
  e.preventDefault();if(held){held=false;return}
  var now=Date.now();taps=now-last<1500?taps+1:1;last=now;
  if(taps>=5){taps=0;secret();return}
  if(location.hash)location.hash='';window.scrollTo(0,0)});
}
function secret(){
 var w=el('div','position:fixed;inset:0;z-index:9999;background:rgba(46,36,28,.6);display:flex;align-items:center;justify-content:center;padding:20px');
 var c=el('div','max-width:340px;width:100%;padding:18px 16px;line-height:2;'+CARD);
 c.appendChild(el('b','display:block;margin-bottom:6px','缶詰コレクターの ひとりごと'));
 ['だれも 見ていませんよね。付箋が 足りません','今日の 缶は まだ 開けていません','きょうも 書いてくださって ありがとうございます'].forEach(function(t){c.appendChild(el('p','margin:4px 0',t))});
 var b=el('button','margin-top:10px;padding:6px 20px;border:1px solid #722F37;border-radius:999px;background:#fff;color:#722F37','とじる');b.type='button';c.appendChild(b);w.appendChild(c);document.body.appendChild(w);
 w.addEventListener('click',function(e){if(e.target===w||e.target===b)w.remove()});
}
var root=document.getElementById('bbs-root');
var seen=window.IntersectionObserver?new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting&&window.scrollY>200){seen.disconnect();toast('🥫 おつかれ缶')}})}):null;
var lastHash=null;
function deco(){
 if(!root)return;
 [].forEach.call(root.querySelectorAll('.res[id^="r"]'),function(r){var n=+r.id.slice(1);if(n&&(n%100===0||n===777)&&!r.querySelector('.kiri'))r.appendChild(el('div','margin:6px 0 0;padding:4px;font-weight:700;'+CARD,'キリ番です。ボーン！')).className='kiri'});
 var bot=document.getElementById('bottom');
 if(seen&&bot&&lastHash!==location.hash){lastHash=location.hash;seen.disconnect();seen.observe(bot)}
}
if(root){new MutationObserver(deco).observe(root,{childList:true,subtree:true});deco();
 root.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('.ttl');
  if(!t||document.body.classList.contains('honke')||!t.parentNode.querySelector('.tsrch')||e.target.closest('a'))return;
  if(t.animate&&!still)t.animate([{transform:'scale(1)'},{transform:'scale(.95,1.08)'},{transform:'scale(1.03,.96)'},{transform:'scale(1)'}],{duration:350});
  toast('パカッ')})}
var h=new Date().getHours();
if(h<5){var hd=document.querySelector('header');if(hd)hd.appendChild(el('div','margin:6px 10px;padding:6px;font-size:13px;'+CARD,'夜中です。住人は みんな 眠いです…zzz'))}
if(!still&&Math.random()<0.25)setTimeout(function(){
 var c=el('div','position:fixed;left:-50px;bottom:6px;z-index:9997;font-size:34px;line-height:1;pointer-events:none','🥫');c.setAttribute('aria-hidden','true');document.body.appendChild(c);
 if(!c.animate){c.remove();return}
 c.animate([{transform:'translateX(0) rotate(0)'},{transform:'translateX('+(innerWidth+100)+'px) rotate(900deg)'}],{duration:4500,easing:'linear'}).onfinish=function(){c.remove()}},6000);
})();
