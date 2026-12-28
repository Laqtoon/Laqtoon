/* عداد خفيف: زيارة، عمل انفتح، وبداية طلب. من غير كوكيز ولا أي معلومة عن الزائر. الأرقام تطلع في لوحة لقطون */
(function(){var N=navigator,D=document,H=location.hostname;if(N.webdriver||!/^(www\.)?laqtoon\.com$/.test(H))return;
var K='lqn',mem=null;try{mem=sessionStorage.getItem(K)}catch(e){}var fresh=mem===null;mem=mem||',';
function hit(e){if(mem.indexOf(','+e+',')>=0)return;mem+=e+',';try{sessionStorage.setItem(K,mem)}catch(x){}var U='https://laqtoon-orders.laqtoon.workers.dev/n';try{if(N.sendBeacon&&N.sendBeacon(U,e))return}catch(x){}try{fetch(U,{method:'POST',body:e,mode:'no-cors',keepalive:true}).catch(function(){})}catch(x){}}
/* ?s=bio ولا story ولا ttbio ولا wa: روابط لقطون لكل مكان */
function from(){var u=N.userAgent,r='',s=(/[?&](?:s|utm_source)=([^&]+)/.exec(location.search)||[])[1]||'',M={bio:'ib',story:'is',ttbio:'tb',wa:'wa'};if(M.hasOwnProperty(s))return M[s];try{r=D.referrer?new URL(D.referrer).hostname:''}catch(e){}
if(/Instagram/i.test(u))return'ig';if(/musical_ly|trill_|TikTok|Bytedance/i.test(u))return'tt';if(/FBAN|FBAV|FB_IAB/i.test(u))return'fb';if(/Snapchat/i.test(u))return'sc';
var t=(s||r).toLowerCase(),L=[['ig',/instagram|^ig$/],['tt',/tiktok/],['fb',/facebook|^fb$|fb\.com|messenger/],['sc',/snapchat/],['yt',/youtu/],['gg',/google|bing\.|duckduckgo|yahoo/],['wa',/whatsapp|wa\.me/],['tg',/telegram|^t\.me/],['li',/linkedin|lnkd/],['fv',/fiverr/]];for(var i=0;i<L.length;i++)if(L[i][1].test(t))return L[i][0];return t?'ot':'di'}
function visit(){var own=false;try{own=/(^|\.)laqtoon\.com$/.test(new URL(D.referrer).hostname)}catch(e){}if(fresh&&!own){var s=from();try{sessionStorage.setItem('lqs',s)}catch(e){}hit('v '+s)}}
if(D.prerendering)D.addEventListener('prerenderingchange',visit,{once:true});else visit();
D.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-w]');if(!b)return;try{var a=b.dataset.w.split('.');hit('o '+WORLDS[a[0]].works[a[1]].f)}catch(x){}},true);
var f=D.getElementById('f');if(f)f.addEventListener('input',function(){hit('b')});
})();
