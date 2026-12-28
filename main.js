const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
let lang='ar';try{lang=localStorage.getItem('laqtoon-lang')||'ar'}catch(e){}
const L=a=>Array.isArray(a)?a[lang=='ar'?0:1]??a[0]:a,tx=k=>T[lang][k];
const UA=navigator.userAgent,isIOS=/iPhone|iPad|iPod/i.test(UA),isAndroid=/Android/i.test(UA),isTikTok=/musical_ly|trill_|TikTok|Bytedance/i.test(UA),inApp=/musical_ly|trill_|TikTok|Bytedance|Instagram|FBAN|FBAV|FB_IAB|Snapchat/i.test(UA),hover=matchMedia('(hover:hover)').matches,still=matchMedia('(prefers-reduced-motion:reduce)').matches,mqP=matchMedia('(max-width:767px)');let phone=mqP.matches;
document.documentElement.classList.add('js');
const kash=p=>{if(p.length<2)return p[0];const i=p[0].lastIndexOf(' ')+1;return`${p[0].slice(0,i)}<span style="white-space:nowrap">${p[0].slice(i)}<u class="k">ـــــــــ</u>${p[1]}</span>`},open={};

/* ---------- الرسم ---------- */
const cover=w=>`media/${w.cv||w.f}.jpg`;
function card(w,W,wi,i){const f=phone&&W.full.includes(i),t=phone&&W.tall===i,r=phone?(f?2.05:t?0:W.id=='cine'||w.r<1?.75:w.r):w.cr||w.r;return`<article class="card${f?' full':''}${t?' tall':''}" style="--r:${r||1};--i:${i}"><button class="im" data-w="${wi}.${i}" aria-label="${L(w.t)}"><img src="${cover(w)}" alt="" loading="lazy" style="object-position:50% ${w.pos||'50%'}">${w.soon?`<span class="sn">${tx('soon')}</span>`:'<s></s>'}</button><div class="ft"><b>${L(w.t)}</b><button class="like" data-order="${w.f}">${tx('like')}</button></div></article>`}
function world(W,wi){const ar=lang=='ar',o=open[W.id],cards=W.works.map((w,i)=>card(w,W,wi,i)),shown=phone?W.ph:W.rows.reduce((a,b)=>a+b);let k=0;const g=phone?`<div class="g">${cards.slice(0,o?99:shown).join('')}</div>`:(o?W.all:W.rows).map(n=>`<div class="rw">${cards.slice(k,k+=n).join('')}</div>`).join('');
 return`<section class="world ${W.id}${wi%2?' flip':''}" id="${W.id}"><div class="bg"></div>${phone?'':`<div class="hw"><img class="hero" src="a/w-${W.id}.webp" alt="" loading="lazy"></div>`}<div class="bd"><h2>${ar?kash(W.n):W.n[2]}</h2>${phone?`<img class="hero" src="a/w-${W.id}.webp" alt="" loading="lazy">`:''}${g}${W.works.length>shown?`<button class="all" data-all="${wi}">${o?tx('less'):tx('all')(W.works.length)}</button>`:''}</div></section>`}
function clients(){const li=CLIENTS.filter(c=>c.logo).map(c=>{let w=Math.sqrt(8200*c.r),h=w/c.r;if(w>190){w=190;h=w/c.r}if(h>84){h=84;w=h*c.r}return`<li title="${c[lang]}"><img src="assets/clients/${c.logo}" alt="${c[lang]}" style="--w:${Math.round(w)};--h:${Math.round(h)}" loading="lazy"></li>`}).join('');$('#cls').innerHTML=li+`<li class="cr"><div>${CREATORS.map(c=>`<img src="assets/clients/${c.photo}" alt="${c[lang]}">`).join('')}</div>${tx('creators')}</li>`}
function draw(){const h=document.documentElement;h.lang=lang;h.dir=lang=='ar'?'rtl':'ltr';$$('[data-t]').forEach(e=>e.textContent=tx(e.dataset.t));$$('[data-k]').forEach(e=>e.innerHTML=kash(tx(e.dataset.k)));$('[data-b]').textContent=lang=='ar'?'لقطون':'Laqtoon';$('#lg').textContent=lang=='ar'?'EN':'ع';
 $('#nv').innerHTML=[...WORLDS.map(w=>w.id),'about'].map((id,i)=>`<a href="#${id}">${tx('nav')[i]}</a>`).join('');
 $('#h1').innerHTML=lang=='ar'?'<i aria-hidden="true">اختـ<u style="--k:.46em">ـــــــــ</u>ـار</i> <i aria-hidden="true">ستايلـ<u style="--k:.46em">ـــــــــ</u>ـك</i>':'<i>Pick your</i> <i>style</i>';$('#h1').setAttribute('aria-label',lang=='ar'?'اختار ستايلك':'Pick your style');
 $('#worlds').innerHTML=WORLDS.map(world).join('');clients();watch()}
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:phone?.12:.28}):null,watch=()=>$$('.world:not(.in)').forEach(e=>io?io.observe(e):e.classList.add('in'));

/* ---------- الواجهة ---------- */
const intro=$('#intro'),loop=$('#loop');let live=false,run=0;
const tvs=on=>{const o=$('#tvs');if(!on)return o&&o.remove();if(o)return;const i=new Image,P=$('#poster'),put=()=>{i.src='a/tvs_p.webp';i.onload=()=>i.classList.add('on')};i.id='tvs';i.alt='';P.after(i);P.complete&&P.naturalWidth?put():P.addEventListener('load',put,{once:true})};
/* الصورة الثابتة تحت الفيديو ديما بالجودة الكاملة. لو النت بطيء تطلع هي، والفيديو يدخل فوقها أول ما يجهز */
function hero(){const me=++run,sx=phone?'_p':'',P=$('#poster');let begun=false;loop.classList.remove('on');intro.style.visibility='';[intro,loop].forEach(v=>{v.pause();v.removeAttribute('src');v.load()});P.removeAttribute('src');live=!still&&!inApp;
 /* متصفحات تيك توك وإنستا تفتح أي فيديو في شاشة كاملة، ففي التليفون الغرفة صورة ثابتة بجودة كاملة، والشاشات بس تتحرك فوقها */
 if(!live){P.src=`a/room${sx}.jpg`;tvs(!still&&phone);return}tvs(false);
 const go=()=>{if(me!=run||!live)return;loop.play().then(()=>{if(me==run)loop.classList.add('on')}).catch(()=>{})},pic=()=>{if(me!=run||begun)return;begun=true;P.src=`a/room${sx}.jpg`;intro.style.visibility='hidden';go()};
 intro.src=`a/intro${sx}.mp4`;loop.src=`a/loop${sx}.mp4`;intro.onplaying=()=>{if(me==run&&!begun){begun=true;P.src=`a/room${sx}.jpg`}};intro.onended=go;intro.onerror=pic;intro.play().catch(()=>{});setTimeout(pic,2600)}
[intro,loop].forEach(v=>v.addEventListener('webkitbeginfullscreen',()=>{live=false;try{v.webkitExitFullscreen()}catch(e){}v.pause();v.removeAttribute('src');v.load();$('#poster').src=phone?'a/room_p.jpg':'a/room.jpg';tvs(phone)}));
hero();mqP.addEventListener?mqP.addEventListener('change',flip):mqP.addListener(flip);
function flip(){phone=mqP.matches;hero();draw();$$('.world').forEach(e=>e.classList.add('in'))}
let mx=0,my=0,x=0,y=0,tick=0,seen=true;
const cam=$('#cam'),nj=$('#nj'),txt=$('#tx'),bk=$('#black');
/* فريم واحد لما تتحرك الصفحة ولا الماوس بس. واقف = ما فيش أي حساب */
function frame(){tick=0;const dx=mx-x,dy=my-y,rest=Math.abs(dx)+Math.abs(dy)<.002;if(rest){x=mx;y=my}else{x+=dx*.09;y+=dy*.09}const p=Math.min(1,scrollY/innerHeight);if(still||p>=1)return;const e=p*p*(3-2*p);cam.style.transform=`translate3d(${(-x*16).toFixed(2)}px,${(-y*9+p*innerHeight*.18).toFixed(2)}px,0) scale(${(1.02+e*.34).toFixed(4)})`;nj.style.transform=`translate3d(${(-x*26).toFixed(2)}px,${(-y*8).toFixed(2)}px,0) scale(${(1+e*.16).toFixed(4)})`;txt.style.transform=`translate3d(0,${(-p*70).toFixed(1)}px,0)`;txt.style.opacity=Math.max(0,1-p*1.7).toFixed(3);bk.style.opacity=Math.max(0,p*1.35-.35).toFixed(3);if(!rest)ask()}
const ask=()=>{if(!tick)tick=requestAnimationFrame(frame)};
if(hover)addEventListener('pointermove',e=>{if(e.pointerType=='mouse'&&seen){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;ask()}},{passive:true});
addEventListener('scroll',()=>{if(seen)ask()},{passive:true});addEventListener('resize',ask);ask();
/* الفيديو يوقف لما ما يبانش */
function vids(){if(!live)return;const v=loop.classList.contains('on')?loop:intro,off=!seen||document.hidden||$('#md').classList.contains('on')||$('#game').classList.contains('on');if(off){if(!v.paused)v.pause()}else if(v.paused&&!v.ended&&v.readyState>2)v.play().catch(()=>{})}
document.addEventListener('visibilitychange',vids);if(io)new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;vids();if(seen)ask()}).observe($('#hero'));if(io)new IntersectionObserver(e=>$('#end').classList.toggle('live',e[e.length-1].isIntersecting)).observe($('#end'));else $('#end').classList.add('live');if(window.MutationObserver){const w=new MutationObserver(vids);w.observe($('#md'),{attributes:true,attributeFilter:['class']});w.observe($('#game'),{attributes:true,attributeFilter:['class']})}
nj.addEventListener('animationend',()=>nj.classList.add('ok'),{once:true});

/* ---------- المشروع ---------- */
/* مشغل الشاشة الكاملة في آيفون داخل تيك توك يقلب الفيديو لما الصفحة RTL: وقتها نخلو الصفحة LTR */
let dir0=null,last=null;const ltr=()=>{if(dir0===null)dir0=document.documentElement.dir;document.documentElement.dir='ltr'},undir=()=>{if(dir0!==null){document.documentElement.dir=dir0;dir0=null}};
['fullscreenchange','webkitfullscreenchange'].forEach(n=>document.addEventListener(n,()=>{const f=document.fullscreenElement||document.webkitFullscreenElement;if(f&&f.closest&&f.closest('#md'))ltr();else if(!f)undir()}));
function show(w){const m=$('#md'),wide=w.r>1,row=(k,v)=>v?`<div><dt>${tx(k)}</dt><dd>${v}</dd></div>`:'';last=document.activeElement;m.innerHTML=`<div class="vf${wide?' w':''}" style="--r:${w.r}" dir="ltr">${w.soon?`<img src="${cover(w)}" alt="">`:`<video src="${film(w.f)}" poster="${cover(w)}" dir="ltr" controls autoplay playsinline></video>`}<button class="x" aria-label="${tx('close')}">×</button></div>${w.t?`<div class="pn" dir="${lang=='ar'?'rtl':'ltr'}"><h3>${L(w.t)}</h3><p>${L(w.d)}</p><dl>${row('type',L(K[w.k]))}${row('client',L(w.c))}${row('did',L(w.w))}</dl><button class="go" data-order="${w.f}">${tx('like')}</button>${w.link?`<a class="fl" href="${w.link}" target="_blank" rel="noopener">${tx('full')}</a>`:''}</div>`:''}`;
 const v=$('video',m);if(v){v.addEventListener('webkitbeginfullscreen',ltr);v.addEventListener('webkitendfullscreen',undir);if(isIOS&&isTikTok)ltr()}m.classList.add('on');m.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$('.x',m).focus({preventScroll:true})}
function hide(){const m=$('#md');if(!m.classList.contains('on'))return;undir();m.classList.remove('on');m.setAttribute('aria-hidden','true');const v=$('video',m);v&&v.pause();document.body.style.overflow='';setTimeout(()=>{if(!m.classList.contains('on'))m.innerHTML=''},300);last&&last.focus({preventScroll:true})}

/* ---------- واتساب ---------- */
const WA='218916818292',sheet=on=>{$('#ws').hidden=!on;document.body.style.overflow=on?'hidden':''};
$('#wa').addEventListener('click',e=>{if(hover)return;e.preventDefault();if(isTikTok)return sheet(true);let left=false;const h=()=>left=true;document.addEventListener('visibilitychange',h,{once:true});addEventListener('pagehide',h,{once:true});location.href=isAndroid?`intent://send/?phone=${WA}#Intent;scheme=whatsapp;package=com.whatsapp;S.browser_fallback_url=${encodeURIComponent('https://wa.me/'+WA)};end`:`whatsapp://send?phone=${WA}`;setTimeout(()=>{if(!left&&document.visibilityState=='visible'){if(inApp)sheet(true);else location.href='https://wa.me/'+WA}},isIOS?1500:1200)});
$('#cp').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('+'+WA)}catch(x){const t=document.createElement('textarea');t.value='+'+WA;t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(y){}t.remove()}b.textContent=tx('copied');setTimeout(()=>b.textContent=tx('copy'),1800)};$('#wc').onclick=()=>sheet(false);

/* ---------- الأحداث ---------- */
const order=f=>{location.href='order.html'+(f?'?like='+encodeURIComponent(f):'?like=')};
$$('#game .w .go,#game .close').forEach(b=>b.addEventListener('click',()=>order()));
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;if(b=q('[data-order]'))return order(b.dataset.order);if(b=q('[data-w]')){const[a,i]=b.dataset.w.split('.');return show(WORLDS[a].works[i])}if(b=q('[data-all]')){const W=WORLDS[b.dataset.all],s=$('#'+W.id),was=open[W.id];open[W.id]=!was;s.outerHTML=world(W,+b.dataset.all);const n=$('#'+W.id);n.classList.add('in');if(was)n.scrollIntoView({block:'start'});return}if(q('.x')||e.target.id=='md')return hide();if(e.target.id=='ws')return sheet(false);if(q('#nv a'))$('#nv').classList.remove('on')});
$('#rl').onclick=()=>show({f:'showreel',r:1.778});$('#mn').onclick=()=>$('#nv').classList.toggle('on');$('#lg').onclick=()=>{lang=lang=='ar'?'en':'ar';try{localStorage.setItem('laqtoon-lang',lang)}catch(e){}draw();$$('.world').forEach(e=>e.classList.add('in'))};addEventListener('keydown',e=>{if(e.key=='Escape'){hide();sheet(false)}});
/* معاينة بلا صوت لما الماوس يمر على الكرت (كمبيوتر بس) */
if(hover&&!still)document.addEventListener('mouseover',e=>{const b=e.target.closest&&e.target.closest('.im');if(!b||$('video',b)||$('.sn',b))return;const[a,i]=b.dataset.w.split('.'),v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.src=`media/${WORLDS[a].works[i].f}-preview.mp4`;$('img',b).after(v);v.play().catch(()=>{});b.addEventListener('mouseleave',()=>v.remove(),{once:true})});
draw();
/* محرك صوت واحد للعبة: يتحمل ويتفك قبل ما يوصل للنهاية، ويفتح مع أول لمسة في الصفحة، باش أول ضغطة ما تضيعش */
window.laqsnd=(()=>{const N=['tap','enter','throw','hit','win','lose','fart'],raw={},buf={},src={},tok={},log=[];let ac,warm=0;
const mk=()=>{const A=window.AudioContext||window.webkitAudioContext;if(!ac&&A)ac=new A;return ac},dec=k=>buf[k]?Promise.resolve(buf[k]):(raw[k]=raw[k]||fetch('a/'+k+'.mp3').then(r=>r.arrayBuffer()).then(b=>new Promise((y,n)=>{const p=mk().decodeAudioData(b,y,n);p&&p.catch&&p.catch(()=>{})})).then(b=>buf[k]=b).catch(()=>{raw[k]=null})),load=()=>{if(mk())N.forEach(dec)},stop=k=>{tok[k]=(tok[k]||0)+1;const s=src[k];src[k]=null;if(s)try{s.g.gain.setTargetAtTime(0,ac.currentTime,.05);s.stop(ac.currentTime+.3)}catch(e){}};
const open=()=>{if(!mk())return Promise.resolve();if(ac.state=='running')return Promise.resolve();warm=0;return ac.resume()};
const play=(k,v=.8,r=1,loop=false)=>{const id=(tok[k]=(tok[k]||0)+1);if(!mk())return;const t0=performance.now();const go=()=>{if(!buf[k]||(loop&&tok[k]!=id)||(!loop&&performance.now()-t0>900))return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf[k];s.playbackRate.value=r;s.loop=loop;g.gain.value=v;s.connect(g).connect(ac.destination);s.start(ac.currentTime+(warm?0:.07));warm=1;s.g=g;src[k]=s;log.push([k,Math.round(performance.now()-t0),ac.state,Math.round(performance.now())])};if(ac.state=='running'&&buf[k])go();else Promise.all([open(),dec(k)]).then(go)};
['touchend','pointerup','click','keydown'].forEach(e=>addEventListener(e,()=>{if(ac||document.body.dataset.end)open()},{passive:true,capture:true}));
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume().catch(()=>{})});
return{load,play,stop,log,on:k=>!!src[k]}})();
window.laqgame=Laqgame.mount();
/* سر: ثلاث لمسات على الشخصية اللي في النهاية تفتح لعبة الشوركين */
{const s=$('#sec');let n=0,t;const near=()=>{document.body.dataset.end=1;laqsnd.load()};if(io)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){near();o.disconnect()}},{rootMargin:'2500px 0px'}).observe(s);else near();
s.onclick=()=>{laqsnd.play('tap',.9);clearTimeout(t);t=setTimeout(()=>n=0,1600);n++;s.classList.remove('hit');void s.offsetWidth;s.classList.add('hit');const st=document.createElement('img');st.src='a/star.webp';st.alt='';st.className='sk';st.style.setProperty('--x',[-120,130,0][n-1]+'px');st.style.setProperty('--z',.6+n*.25);s.append(st);setTimeout(()=>st.remove(),900);if(n==3){n=0;setTimeout(()=>{laqsnd.play('enter',.9);$('#game').go()},260)}}}
