(function(){"use strict";
if(!window.fetch||location.protocol==="file:")return;
var m=document.querySelector('meta[name="bbs-version"]'),CUR=Number(m&&m.content)||0,busy=false,last=0;
function toast(t){var o=document.getElementById("bbs-toast");if(!o){o=document.createElement("div");o.id="bbs-toast";o.setAttribute("role","status");o.style.cssText="position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:99999;max-width:calc(100vw - 24px);padding:10px 16px;border:2px solid #7A2434;border-radius:12px;background:#FFF8EA;color:#2E241C;font:700 14px/1.5 sans-serif;box-shadow:0 3px 12px rgba(0,0,0,.22);text-align:center";document.body.appendChild(o)}o.textContent=t;o.style.display="block";clearTimeout(o._t);o._t=setTimeout(function(){o.style.display="none"},3500)}
function newver(){if(document.documentElement.classList.contains("honke")||document.body.classList.contains("honke")){toast("新しい版が届いたよ！ 読みこみ直すね…");return}toast("できたての缶が届いたよ！入れかえるね…");var o=document.getElementById("bbs-toast"),w=document.createElement("div"),i=document.createElement("img");w.style.cssText="overflow:hidden;width:220px;max-width:100%;margin:4px auto 0;height:40px";i.src="img/can_gyudon.webp";i.alt="";i.style.cssText="display:block;width:36px;height:38px;margin:0 auto;animation:cxroll 1.4s linear infinite";w.appendChild(i);o.appendChild(w)}
function clean(){var del=(window.caches&&caches.keys)?caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("bonch-")===0}).map(function(x){return caches.delete(x)}))}).catch(function(){}):Promise.resolve();
return del.then(function(){if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration)return navigator.serviceWorker.getRegistration().then(function(r){return r&&r.update()}).catch(function(){})})}
function go(v){var u=new URL(location.href);u.searchParams.set("u",String(v)+"-"+Date.now());location.replace(u.href)}
function latest(){return fetch("version.txt?t="+Date.now(),{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){return Number(String(t).trim())||0})}
function check(force){if(busy||(document.hidden&&!force))return;var n=Date.now();if(!force&&n-last<30000)return;last=n;
latest().then(function(v){if(!v)return;var tried="";try{tried=sessionStorage.getItem("bbs-try")||""}catch(e){}
if(v>CUR){var tn=0;try{tn=Number(sessionStorage.getItem("bbs-tn")||0)}catch(e){}if(!force&&tried===String(v)&&tn>=3)return;try{sessionStorage.setItem("bbs-try",String(v));sessionStorage.setItem("bbs-tn",String(tried===String(v)?tn+1:1))}catch(e){}busy=true;newver();clean().then(function(){setTimeout(function(){go(v)},1600)})}
else if(force){toast("いまが最新だよ (v"+CUR+")")}}).catch(function(){if(force)toast("確認できなかったよ。電波を見てね")})}
function manual(){if(busy)return;busy=true;toast("最新のかんづめちゃんねるを確認してるよ…");clean().then(function(){return latest().catch(function(){return CUR})}).then(function(v){setTimeout(function(){go(v||CUR)},500)})}
window.addEventListener("load",function(){check(false);var hd=document.querySelector("header");if(!hd)return;var h1=hd.querySelector("h1");if(h1){var vv=document.createElement("div");vv.id="ver";vv.textContent="v"+CUR;h1.insertAdjacentElement("afterend",vv)}var b=document.createElement("button");b.type="button";b.id="refreshbtn";b.innerHTML=BI("refresh");b.addEventListener("click",manual);hd.appendChild(b);var f=document.querySelector("footer small");if(f)f.insertAdjacentHTML("beforeend"," ／ v"+CUR)});
window.addEventListener("pageshow",function(){check(false)});window.addEventListener("focus",function(){check(false)});
document.addEventListener("visibilitychange",function(){if(!document.hidden)check(false)});setInterval(function(){check(false)},300000);
window.BBS_CHECK_UPDATE=function(){check(true)};
})();
