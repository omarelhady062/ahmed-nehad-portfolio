'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Drawn icons (sprite in index.html): iOS turns arrow and star characters into colour emoji.
const icon=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const arrow=n=>`<span class="ar" aria-hidden="true">${icon(n)}${icon(n)}</span>`;
const btn=(href,label,o={})=>`<a class="btn ${o.cls||''}" href="${href}"${o.out?' target="_blank" rel="noopener"':''}><span>${label}</span>${arrow(o.icon||'ne')}</a>`;
const motionOn=()=>document.documentElement.classList.contains('motion');

// ---------- Home ----------
const expertise=[['Marketing Strategy','Content strategy','Content planning','Market research','Competitor analysis','SWOT analysis','Marketing mix'],['Media Buying','Meta campaigns','Audience targeting','Campaign performance review'],['Creative Content','Reel and ad scripts','Social media captions','Brand tone of voice','Content direction'],['Visual Content','Canva presentations','Social media design','CapCut reel editing']];
$('#expertise-list').innerHTML=expertise.map((g,i)=>`<details class="reveal" ${i?'':'open'}><summary><span>0${i+1}</span><h3>${g[0]}</h3><span class="plus" aria-hidden="true">+</span></summary><div class="detail">${g.slice(1).map((s,k)=>`<span style="--k:${k}">${s}</span>`).join('')}</div></details>`).join('');
$('#process-grid').innerHTML=['Research','Strategy','Creative direction','Content creation','Performance review'].map((s,i)=>`<li style="--k:${i}"><h3>${s}</h3></li>`).join('');
$('#tools').innerHTML=[['Canva',25],['Meta',26],['Claude',27],['ChatGPT',28],['Perplexity',29],['CapCut',30]].map(([n,f])=>`<div class="tool"><img src="assets/image${f}.webp" alt="" loading="lazy">${n}</div>`).join('');

const loopVideo=r=>`<video muted loop playsinline preload="none" poster="${r[1]}" src="${r[2]}" data-loop aria-hidden="true" tabindex="-1"></video>`;
const pile=p=>{const reel=p.reels?.[0];return `<div class="pile${p.wide?' wide':''}" aria-hidden="true"><figure class="a"><img src="${p.pile[0]}" alt="" fetchpriority="low"></figure><figure class="b"><img src="${p.pile[1]}" alt="" fetchpriority="low"></figure><figure class="c">${reel?loopVideo(reel):`<img src="${p.pile[2]}" alt="" fetchpriority="low">`}</figure></div>`};
$('#shows').innerHTML=PROJECTS.map(p=>`<article class="show t-${p.id}" data-p><a class="scene" href="#project/${p.id}" data-cursor="View project" aria-label="View the ${p.name} project"><span class="bgd"></span>${pile(p)}</a><div class="say"><img class="logo" src="${p.logo}" alt="" loading="lazy"><h3><a href="#project/${p.id}">${p.name}</a></h3><p class="kind">${p.kind}</p><p>${p.line}</p><p class="made">${p.made}</p>${btn('#project/'+p.id,'View project')}</div></article>`).join('');

// ---------- Project page ----------
function postsHTML(p){return `<section class="posts n${p.posts.length} wrap"><h2>In the feed.</h2><div>${p.posts.map(([src,t,n],i)=>`<figure class="reveal" data-p><button data-shot="${i}" data-cursor="Enlarge" aria-label="Enlarge: ${t}"><img src="${src}" alt="${p.name} post: ${t}" loading="lazy"></button><figcaption><strong>${t}</strong>${n}</figcaption></figure>`).join('')}</div></section>`}
function reelsHTML(p){return !p.reels?'':`<section class="films${p.wide?' wide':''}"><div class="wrap"><h2>${p.wide?'Press play.':p.reels.length>1?'Two Reels.':'The Reel.'}</h2><div>${p.reels.map(r=>`<article class="reveal"><div class="film"><video src="${r[0]}" poster="${r[1]}" preload="none" playsinline aria-label="${p.name}: ${r[3]}"></video><button class="play" aria-label="Play ${r[3]}">${icon('play')}</button></div><div><h3>${r[3]}</h3><p>${r[4]}</p></div></article>`).join('')}</div></div></section>`}
function deckHTML(p){const d=p.deck;return !d?'':`<section class="deck"><div class="wrap deck-top"><div><h2>${d.title}.</h2><p>${d.text}</p></div><div class="deck-nav"><button data-slide="-1" aria-label="Previous slide">${icon('left')}</button><button data-slide="1" aria-label="Next slide">${icon('right')}</button></div></div><div class="slides" tabindex="0" role="group" aria-label="${d.title} slides">${[1,2,3,4,5,6].map(i=>`<img src="assets/decks/${d.slides}-${i}.webp" alt="Slide preview ${i} of 6" loading="lazy">`).join('')}</div><div class="wrap">${btn(d.url,'Open the full presentation',{out:true})}</div></section>`}
function caseHTML(p,next){return `<article class="t-${p.id}"><header class="ch" data-p><span class="bgd"></span><div class="wrap">${btn('#work','All projects',{icon:'left',cls:'ghost back'})}<div class="ch-t"><img class="logo" src="${p.logo}" alt=""><h1 tabindex="-1">${p.name}</h1><p>${p.line}</p></div>${pile(p)}<dl><div><dt>Brand</dt><dd>${p.kind}</dd></div><div><dt>Audience</dt><dd>${p.audience}</dd></div><div><dt>What Ahmed did</dt><dd>${p.did.join(', ')}</dd></div></dl></div></header>
${p.extra?`<section class="extra"><div class="wrap reveal" data-p>${p.extra()}</div></section>`:''}${postsHTML(p)}${reelsHTML(p)}${deckHTML(p)}
<a class="nextp t-${next.id}" href="#project/${next.id}" data-cursor="Next project" data-p><span class="bgd"></span><span class="wrap"><small>Next project</small><strong>${next.name}</strong>${arrow('ne')}</span></a></article>`}
function wireCase(p){
 const root=$('#caseview');
 $$('[data-shot]',root).forEach(b=>b.onclick=()=>openGallery(p.posts.map(x=>({src:x[0],label:`${p.name}: ${x[1]}`})),+b.dataset.shot));
 $$('.film',root).forEach(f=>{const v=$('video',f);$('.play',f).onclick=()=>{$$('.film video',root).forEach(o=>o!==v&&o.pause());v.controls=true;v.play();v.focus()};v.onplay=()=>f.classList.add('on');v.onpause=()=>{if(v.ended){f.classList.remove('on');v.controls=false;v.load()}}});
 const s=$('.slides',root);if(!s)return;
 const imgs=$$('img',s),mark=()=>{const mid=s.scrollLeft+s.clientWidth/2;let best=0,d=1e9;imgs.forEach((im,i)=>{const x=Math.abs(im.offsetLeft+im.offsetWidth/2-mid);if(x<d){d=x;best=i}});imgs.forEach((im,i)=>im.classList.toggle('on',i===best));return best};
 const go=i=>s.scrollTo({left:imgs[i].offsetLeft+imgs[i].offsetWidth/2-s.clientWidth/2,behavior:motionOn()?'smooth':'auto'});
 s.addEventListener('scroll',mark,{passive:true});requestAnimationFrame(mark);
 $$('[data-slide]',root).forEach(b=>b.onclick=()=>go((mark()+Number(b.dataset.slide)+imgs.length)%imgs.length));
 s.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(Math.min(imgs.length-1,Math.max(0,mark()+d)))}});
}
let shown=null;
function route(){
 const hash=location.hash.slice(1),i=hash.startsWith('project/')?PROJECTS.findIndex(p=>p.id===hash.split('/')[1]):-1,p=PROJECTS[i],was=shown;
 $('#homeview').hidden=!!p;$('#caseview').hidden=!p;shown=p?.id||null;closeMenu();
 if(p){$('#caseview').innerHTML=caseHTML(p,PROJECTS[(i+1)%PROJECTS.length]);wireCase(p);document.title=p.name+' | Ahmed Nehad';scrollTo({top:0,behavior:'instant'});$('#caseview h1').focus({preventScroll:true})}
 else{$('#caseview').innerHTML='';document.title='Ahmed Nehad | Digital marketer';
  const card=hash==='work'&&was&&$('.show.t-'+CSS.escape(was));
  if(card)card.scrollIntoView({behavior:'instant',block:'center'});else if(hash&&hash!=='main')document.getElementById(hash)?.scrollIntoView({behavior:was?'instant':'auto'});else if(was)scrollTo({top:0,behavior:'instant'})}
 document.dispatchEvent(new Event('page'));
}
const menu=$('.menu');function closeMenu(){$('#navlinks').classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu +'}
menu.onclick=()=>{const open=$('#navlinks').classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close −':'Menu +'};

// ---------- Lightbox ----------
const dialog=$('#lightbox');let gallery=[],at=0,lastFocus=null;
function drawShot(){const it=gallery[at],im=$('img',dialog);im.src=it.src;im.alt=it.label;$('.lightbox-caption').textContent=`${it.label} · ${at+1} / ${gallery.length}`}
function openGallery(items,i){gallery=items;at=i;lastFocus=document.activeElement;drawShot();dialog.showModal();$('.close',dialog).focus()}
function shift(d){at=(at+d+gallery.length)%gallery.length;drawShot()}
$('.close',dialog).onclick=()=>dialog.close();$('.prev',dialog).onclick=()=>shift(-1);$('.next',dialog).onclick=()=>shift(1);
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')shift(-1);if(e.key==='ArrowRight')shift(1)});dialog.addEventListener('close',()=>lastFocus?.focus());
let tx=0,ty=0;dialog.addEventListener('touchstart',e=>{tx=e.changedTouches[0].clientX;ty=e.changedTouches[0].clientY},{passive:true});dialog.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5)shift(dx<0?1:-1)},{passive:true});

$('#copyEmail').onclick=async()=>{const s=$('#copyEmail span'),email='ahmednehad1230@gmail.com';try{await navigator.clipboard.writeText(email);s.textContent='Copied';setTimeout(()=>s.textContent='Copy email',1800)}catch{s.textContent=email}};

// ---------- Active section in the two menus ----------
const navKeys=['home','about','expertise','work','contact'],navEl=$('.bottom-nav');let currentNav='';
function updateNav(){
 const inCase=!$('#caseview').hidden,line=innerHeight*.35;let key=inCase?'work':'home';
 for(const id of inCase?['contact']:navKeys)if(document.getElementById(id).getBoundingClientRect().top<=line)key=id;
 if(scrollY>10&&scrollY+innerHeight>=document.documentElement.scrollHeight-8)key='contact';
 if(key===currentNav)return;currentNav=key;navEl.style.setProperty('--active-index',navKeys.indexOf(key));
 $$('.bottom-nav a,#navlinks a').forEach(a=>a.hash==='#'+key?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
addEventListener('scroll',()=>requestAnimationFrame(updateNav),{passive:true});addEventListener('resize',updateNav);document.addEventListener('page',updateNav);
navEl.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hash===location.hash&&!shown){e.preventDefault();document.getElementById(a.dataset.nav).scrollIntoView()}});
