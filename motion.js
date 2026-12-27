'use strict';
// All movement. It runs only while <html> has the class "motion": on by default, off when the visitor's system asks
// for reduced motion, and switchable with the button on the green strip.
const root=document.documentElement,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

// Section headings rise line by line.
function splitHeads(){$$('.section h2,.contact h2,.extra h2').forEach(h=>{if(h.dataset.cut)return;h.dataset.cut=1;h.innerHTML=h.innerHTML.split(/<br\s*\/?>/).map((l,i)=>`<span class="ln"><span style="--k:${i}">${l}</span></span>`).join('');h.classList.add('reveal')})}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('visible');io.unobserve(e.target);$$('[data-count]',e.target).forEach(count)}),{threshold:.12});
const loops=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&motionOn()?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.2});
function count(el){if(!motionOn())return;const end=+el.dataset.count,t0=performance.now();(function f(t){const k=clamp((t-t0)/1400),v=Math.round(end*(1-(1-k)**4));el.textContent=v.toLocaleString('en-US');if(k<1)requestAnimationFrame(f)})(t0)}

let tracked=[];
function scan(){splitHeads();$$('.reveal:not(.visible)').forEach(e=>io.observe(e));$$('[data-loop]').forEach(v=>{loops.unobserve(v);loops.observe(v)});tracked=$$('[data-p]').filter(e=>e.offsetParent!==null||e.offsetWidth);frame()}

// --e: 0 to 1 while an element enters. --t: 0 to 1 while it crosses the screen. --read: progress through the page.
const mark=$('#mark-fill'),hero=$('.hero');
function frame(){
 const max=root.scrollHeight-innerHeight;const done=max>0?clamp(scrollY/max):0;mark.style.strokeDashoffset=1-done;mark.classList.toggle('go',done>.004);
 root.classList.toggle('read',max>0&&scrollY>=max-4);
 if(!motionOn())return;
 for(const el of tracked){const r=el.getBoundingClientRect();if(r.bottom<-200||r.top>innerHeight+200)continue;el.style.setProperty('--e',clamp((innerHeight-r.top)/(innerHeight*.62)).toFixed(3));el.style.setProperty('--t',clamp((innerHeight-r.top)/(innerHeight+r.height)).toFixed(3))}
 if(scrollY<innerHeight*1.2)hero.style.setProperty('--out',clamp(scrollY/innerHeight).toFixed(3));
}
let queued=false;const queue=()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;frame()})}};
addEventListener('scroll',queue,{passive:true});addEventListener('resize',()=>{measure();queue()});

// The green strip: runs like a street ad ticker, reacts to scroll speed, and can be dragged.
const strip=$('.ticker'),track=$('.ticker div'),set=track.innerHTML;let half=1,x=0,vel=0,lastY=scrollY,drag=null,hold=false,last=0;
function measure(){track.innerHTML=set;const w=track.scrollWidth||1;const n=Math.max(1,Math.ceil(innerWidth/w));track.innerHTML=set.repeat(n)+`<span aria-hidden="true" style="display:contents">${set.repeat(n)}</span>`;half=w*n}
function tick(t){
 const dt=Math.min(t-last,50)/16.7;last=t;
 if(motionOn()){vel+=((scrollY-lastY)*.35-vel)*.12*dt;lastY=scrollY;if(!drag)x-=((hold?.5:2.1)+Math.min(Math.abs(vel),26))*dt*(vel<-1.5?-1:1);track.style.transform=`translate3d(${x=((x%half)-half)%half}px,0,0)`}
 requestAnimationFrame(tick);
}
strip.addEventListener('pointerenter',()=>hold=true);strip.addEventListener('pointerleave',()=>hold=false);
strip.addEventListener('pointerdown',e=>{if(e.target.closest('button')||!motionOn())return;drag=e.clientX;strip.setPointerCapture(e.pointerId)});
strip.addEventListener('pointermove',e=>{if(drag===null)return;x+=e.clientX-drag;drag=e.clientX});
for(const n of ['pointerup','pointercancel'])strip.addEventListener(n,()=>drag=null);

// Motion switch
const sw=$('#pauseMotion');
function setMotion(on,save){root.classList.toggle('motion',on);if(save)try{localStorage.motion=on?'on':'off'}catch{}sw.innerHTML=icon(on?'pause':'play');sw.setAttribute('aria-label',on?'Pause all movement':'Turn movement on');sw.setAttribute('aria-pressed',on);$$('[data-loop]').forEach(v=>{loops.unobserve(v);loops.observe(v)});queue()}
sw.onclick=()=>setMotion(!motionOn(),true);

// Pointer: hero depth, buttons that lean toward the cursor, and a label over the work.
if(fine){
 const tag=$('#cursor');
 addEventListener('pointermove',e=>{
  if(!motionOn())return;
  if(scrollY<innerHeight&&!$('#homeview').hidden){hero.style.setProperty('--mx',(e.clientX/innerWidth-.5).toFixed(3));hero.style.setProperty('--my',(e.clientY/innerHeight-.5).toFixed(3));const r=$('.portrait').getBoundingClientRect();hero.style.setProperty('--sx',e.clientX-r.left+'px');hero.style.setProperty('--sy',e.clientY-r.top+'px')}
  const c=e.target.closest?.('[data-cursor]');tag.classList.toggle('on',!!c);if(c){tag.textContent=c.dataset.cursor;tag.style.translate=`${e.clientX}px ${e.clientY}px`}
  const s=e.target.closest?.('.scene');if(s){const r=s.getBoundingClientRect();s.style.setProperty('--hx',((e.clientX-r.left)/r.width-.5).toFixed(3));s.style.setProperty('--hy',((e.clientY-r.top)/r.height-.5).toFixed(3))}
 },{passive:true});
 document.addEventListener('pointerleave',()=>tag.classList.remove('on'));
 document.addEventListener('page',()=>tag.classList.remove('on'));
}
const MAG='.btn,.contact-circle,.round-link,.plus,.deck-nav button,.play';
document.addEventListener('pointerover',e=>{const b=e.target.closest?.(MAG);if(!b)return;const r=b.getBoundingClientRect();b.style.setProperty('--bx',e.clientX-r.left+'px');b.style.setProperty('--by',e.clientY-r.top+'px');
 if(!fine||b.dataset.mag)return;b.dataset.mag=1;
 b.addEventListener('pointermove',m=>{if(!motionOn())return;const q=b.getBoundingClientRect();b.style.translate=`${(m.clientX-q.left-q.width/2)*.18}px ${(m.clientY-q.top-q.height/2)*.28}px`});
 b.addEventListener('pointerleave',()=>b.style.translate='')});
// Every press leaves a small ring where the finger landed.
document.addEventListener('pointerdown',e=>{if(!motionOn()||!e.target.closest?.('a,button,summary'))return;const d=document.createElement('i');d.className='tap';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';document.body.append(d);d.addEventListener('animationend',()=>d.remove());setTimeout(()=>d.remove(),900)});

// Curtain in the brand's colour between home and a project.
const curtain=$('#curtain');let moving=false;
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#project/"],a.back');if(!a||!motionOn()||moving||e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();moving=true;const id=a.hash.split('/')[1];curtain.className='in'+(id?' t-'+id:'');
 setTimeout(()=>{location.hash=a.hash;setTimeout(()=>{curtain.classList.replace('in','out');moving=false},90)},430);
});

// First visit in this tab: the mark draws itself, then the portrait arrives. Never replays on scroll.
if(root.classList.contains('first')){const end=()=>{root.classList.add('ready');setTimeout(()=>root.classList.remove('first','ready'),1900)};const t=setTimeout(end,1250);$('#intro').onclick=()=>{clearTimeout(t);end()};try{sessionStorage.seen=1}catch{}}

addEventListener('hashchange',route);document.addEventListener('page',scan);
measure();setMotion(motionOn());route();requestAnimationFrame(tick);addEventListener('load',()=>{measure();scan()});
