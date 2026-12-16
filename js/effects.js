// Scroll fade-in, counters, progress bar, spice burst, and start-up.
function burst(el){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;for(let k=0;k<12;k++){const d=document.createElement('i');d.className='bp';d.style.cssText=`left:${x}px;top:${y}px;background:${C[k%6]}`;document.body.appendChild(d);const a=k/12*6.28,s=50+Math.random()*40;d.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*s}px,${Math.sin(a)*s}px) scale(.2)`,opacity:0}],{duration:700,easing:'ease-out'}).onfinish=()=>d.remove()}}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){const t=x.target;t.classList.add('in');io.unobserve(t);setTimeout(()=>{t.classList.remove('rv','in');t.style.transitionDelay=''},1300)}}),{threshold:.1});
function rvl(){$$('.pc,.rc,.cu a,.ttl').forEach(e=>{if(!e.dataset.v){e.dataset.v=1;e.classList.add('rv');e.style.transitionDelay=([...e.parentNode.children].indexOf(e)%3*120)+'ms';io.observe(e)}})}
$('#mq').innerHTML=['हल्दी','जीरा','धनिया','इलायची','दालचीनी','लौंग','हींग','सरसों','मेथी','कालीमिर्च'].map(s=>`<span>${s}</span><span>✦</span>`).join('').repeat(2);
const rmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io2=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;io2.unobserve(x.target);const b=x.target,m=b.dataset.t.match(/(\d+)(.*)/),n=+m[1],t0=performance.now();(function s(t){const p=rmo?1:Math.min(1,(t-t0)/1400);b.textContent=Math.round(n*p)+m[2];if(p<1)requestAnimationFrame(s)})(t0)}),{threshold:.5});
$$('.sts b').forEach(b=>{b.dataset.t=b.textContent;io2.observe(b)});
addEventListener('scroll',()=>{const h=document.documentElement;$('#bar').style.width=(scrollY/Math.max(1,h.scrollHeight-innerHeight)*100)+'%'},{passive:true});
fd();dr();g();addEventListener('hashchange',()=>{od(false);r();setTimeout(rvl,50)});r();rvl();

$$('img[data-i]').forEach(i=>i.src=IMG[i.dataset.i]);
$$('img[data-l]').forEach(i=>i.src=LOGO);
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
let tk=0,cx=0,cy=0,tx=0,ty=0,run=0;const mm=$$('[data-m]');
function px(){tk=0;const H=innerHeight;$$('[data-p]').forEach(e=>{const p=e.parentElement;if(!p)return;const r=p.getBoundingClientRect();if(!r.height||r.bottom<-300||r.top>H+300)return;e.style.setProperty('--y',((r.top+r.height/2-H/2)*-e.dataset.p).toFixed(1)+'px')})}
function lp(){cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;mm.forEach(e=>{e.style.setProperty('--mx',(cx*e.dataset.m).toFixed(1)+'px');e.style.setProperty('--my',(cy*e.dataset.m).toFixed(1)+'px')});if(Math.abs(tx-cx)+Math.abs(ty-cy)>.001)requestAnimationFrame(lp);else run=0}
if(matchMedia('(pointer:fine)').matches)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;if(!run){run=1;requestAnimationFrame(lp)}});
if(!window.gsap){addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(px)}},{passive:true});addEventListener('resize',px);addEventListener('hashchange',()=>setTimeout(px,80));px()}})();

(function(){const st=$('#stage');if(!st)return;const AC=['#c98a3a','#b0621f','#c7421a','#b9732f','#b3211a','#cf6a14'],N=P.length;
let k=0,ang=0,busy=0,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,hov=0,vis=0,tm=0,sx=null;
const img=$('#rimg'),inf=$('#rinfo'),dots=$('#rdots'),prog=$('.rprog i'),rw=$('#ringw'),ps=$('#rps');
$('#rt').textContent=P.map(p=>p[0].toUpperCase()).join('  ✦  ')+'  ✦  ';
dots.innerHTML=P.map((p,i)=>`<button data-k="${i}" aria-label="Show ${p[0]}"></button>`).join('');
const html=i=>{const p=P[i];return `<div class="mono">${String(i+1).padStart(2,'0')} / ${String(N).padStart(2,'0')}</div><div class="hn">${p[1]}</div><h3>${p[0]}</h3><p>${p[3]}</p><div class="meta"><span>${p[4]} heat</span><span>100 g</span><span>${p[5]}</span></div><div class="pr2">₹${p[2]}</div><a class="btn p" href="#shop" data-a="${i}">Add to bag</a><a class="btn" href="#shop" data-q="${i}">Details</a>`};
function show(i){img.src=IMG[i];img.alt=P[i][0]+' 100 g pack';inf.innerHTML=html(i);st.style.setProperty('--ac',AC[i]);[...dots.children].forEach((b,j)=>{b.classList.toggle('on',j==i);b.setAttribute('aria-current',j==i)})}
function arm(){clearTimeout(tm);prog.classList.remove('go');void prog.offsetWidth;if(paused||hov||!vis||document.hidden)return;prog.classList.add('go');tm=setTimeout(()=>go(k+1),5000)}
function go(n,d=1){n=(n+N)%N;if(busy||n==k)return;busy=1;clearTimeout(tm);prog.classList.remove('go');img.classList.add('out');inf.classList.add('out');ang+=60*d;rw.style.transform=`rotate(${ang}deg)`;
setTimeout(()=>{k=n;show(k);img.classList.add('pre');img.classList.remove('out');void img.offsetWidth;img.classList.remove('pre');inf.classList.remove('out');busy=0;arm()},560)}
$('#rp').onclick=()=>go(k-1,-1);$('#rn').onclick=()=>go(k+1);
dots.onclick=e=>{const i=e.target.dataset.k;if(i!==undefined)go(+i,+i>k?1:-1)};
const sync=()=>{ps.textContent=paused?'▶':'❚❚';ps.setAttribute('aria-label',paused?'Play rotation':'Pause rotation')};
ps.onclick=()=>{paused=!paused;sync();arm()};
st.parentElement.onpointerenter=e=>{if(e.pointerType=='mouse'){hov=1;arm()}};st.parentElement.onpointerleave=()=>{hov=0;arm()};
st.onkeydown=e=>{if(e.key=='ArrowLeft')go(k-1,-1);if(e.key=='ArrowRight')go(k+1)};
let sy=0,dx=0,t0=0,drag=false,lock=0;
st.onpointerdown=e=>{if(busy||e.button>0)return;sx=e.clientX;sy=e.clientY;dx=0;t0=performance.now();drag=false;lock=0};
st.onpointermove=e=>{if(sx===null)return;dx=e.clientX-sx;const dy=e.clientY-sy;
if(!lock){if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){lock=1;drag=true;clearTimeout(tm);prog.classList.remove('go');try{st.setPointerCapture(e.pointerId)}catch(_){}img.style.transition='none';inf.style.transition='none'}else if(Math.abs(dy)>8)lock=2}
if(drag){const p=Math.max(-1,Math.min(1,dx/(st.offsetWidth*.6)));img.style.transform=`rotateY(${(p*-70).toFixed(1)}deg)`;img.style.opacity=1-Math.abs(p)*.5;inf.style.transform=`translateX(${(dx*.25).toFixed(1)}px)`;inf.style.opacity=1-Math.abs(p)*.6}};
const endDrag=()=>{if(sx===null)return;const v=dx/Math.max(1,performance.now()-t0),was=drag;sx=null;drag=false;
if(!was){return}
img.style.transition='';inf.style.transition='';
if(Math.abs(dx)>60||(Math.abs(dx)>25&&Math.abs(v)>.5))go(k+(dx<0?1:-1),dx<0?1:-1);else arm();
img.style.transform='';img.style.opacity='';inf.style.transform='';inf.style.opacity=''};
st.onpointerup=endDrag;st.onpointercancel=endDrag;
document.addEventListener('visibilitychange',arm);
new IntersectionObserver(es=>{vis=es[0].isIntersecting;arm()},{threshold:.35}).observe(st);
show(0);sync();})();

/* GSAP + ScrollTrigger (falls back to the built-in parallax above if GSAP is missing) */
(function(){if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
gsap.registerPlugin(ScrollTrigger);document.documentElement.classList.add('gs');
io.disconnect();$$('.rv').forEach(e=>{e.classList.remove('rv','in');e.style.transitionDelay='';delete e.dataset.v});
const shown=e=>e.getClientRects().length>0;
function pxInit(){$$('[data-p]').forEach(e=>{const p=e.parentElement;if(e.dataset.g||!p||!shown(p))return;e.dataset.g=1;const s=+e.dataset.p,amp=()=>s*(innerHeight+p.offsetHeight)/2;
gsap.fromTo(e,{'--y':()=>(-amp())+'px'},{'--y':()=>amp()+'px',ease:'none',scrollTrigger:{trigger:p,start:'top bottom',end:'bottom top',scrub:.6,invalidateOnRefresh:true}})})}
rvl=function(){$$('.pc,.rc,.cu a,.ttl,.sts div,.band h2,.blk h2,.ph h1,.fdb').forEach(e=>{if(e.dataset.v||!shown(e))return;e.dataset.v=1;
gsap.from(e,{y:e.matches('.band h2,.blk h2,.ph h1')?70:48,opacity:0,duration:1.1,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:e,start:'top 90%'}})})};
gsap.from('.hc>*',{y:44,opacity:0,duration:1.2,ease:'power3.out',stagger:.14,delay:.15,clearProps:'transform,opacity'});


gsap.fromTo('.hs',{'--hs':.9},{'--hs':1,ease:'none',scrollTrigger:{trigger:'.hs',start:'top 95%',end:'top 30%',scrub:true}});
const go=()=>{pxInit();rvl();ScrollTrigger.refresh()};
addEventListener('hashchange',()=>setTimeout(go,90));addEventListener('load',()=>ScrollTrigger.refresh());go();})();

/* Masala Mixer */
(function(){const box=$('#mixc');if(!box)return;
const S=[['Kashmiri chilli','#b3211a',[5,1,0,0]],['Turmeric','#e0a21c',[0,2,4,0]],['Cumin','#8a6a3a',[0,3,4,1]],['Coriander','#b9a050',[0,1,3,3]],['Cardamom','#7a9a5a',[0,2,0,5]],['Cinnamon','#a8612f',[0,4,1,3]],['Clove','#5a3320',[1,5,1,3]],['Black pepper','#4a4038',[4,2,1,2]]];
const NM=['Fiery','Warming','Earthy','Fragrant'],PR=[[1,5,1,4],[2,2,4,3],[4,2,3,2],[0,4,0,5],[3,0,1,1],[3,2,4,3]].map(a=>a.map(x=>x*20));
const PS=[[0,0,2,1,3,3,2,2],[5,1,2,1,0,0,0,3],[0,0,0,0,5,4,3,2],[0,0,0,0,0,0,0,0]];
const hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));let v=S.map(()=>0);const cur={a:0,b:0,c:0,d:0,r:58,g:42,l:30,t:0};
box.innerHTML=S.map((s,i)=>`<div class="mrow"><i style="background:${s[1]}"></i><div><label for="mx${i}">${s[0]}</label><input id="mx${i}" type="range" min="0" max="5" step="1" value="0" data-i="${i}"></div><b id="mv${i}">0</b></div>`).join('')+'<div class="presets"><button class="opt" data-pr="0">Warming</button><button class="opt" data-pr="1">Fiery</button><button class="opt" data-pr="2">Chai-style</button><button class="opt" data-pr="3">Reset</button></div>';
function draw(){const k=[cur.a,cur.b,cur.c,cur.d],D=[[0,-1],[1,0],[0,1],[-1,0]];$('#rpl').setAttribute('points',D.map((d,j)=>(d[0]*k[j]).toFixed(1)+','+(d[1]*k[j]).toFixed(1)).join(' '));$('#pow').setAttribute('d',`M34,56 Q100,${(56-cur.t*.95).toFixed(1)} 166,56 Z`);$('#pow').style.fill=`rgb(${cur.r|0},${cur.g|0},${cur.l|0})`}
function res(a,t){const el=$('#mixr');if(!t){el.innerHTML='<h3>Start with a pinch</h3><p>Slide any spice up to begin your blend.</p>';return}
const o=[0,1,2,3].sort((x,y)=>a[y]-a[x]),nm=NM[o[0]]+(a[o[1]]>30?' & '+NM[o[1]].toLowerCase():'')+' blend',ds=P.map((p,i)=>PR[i].reduce((s,q,j)=>s+(q-a[j])**2,0)),m=ds.indexOf(Math.min(...ds));
el.innerHTML=`<h3>${nm}</h3><p>${t} measures · closest to our <b>${P[m][0]}</b></p><a class="btn p" href="#shop" data-a="${m}">Add ${P[m][0]} to bag</a>`}
function upd(){const t=v.reduce((s,x)=>s+x,0),a=[0,1,2,3].map(j=>t?v.reduce((s,x,i)=>s+x*S[i][2][j],0)/(5*t)*100:0),c=t?[0,1,2].map(j=>v.reduce((s,x,i)=>s+x*hex(S[i][1])[j],0)/t):[58,42,30];
const to={a:a[0],b:a[1],c:a[2],d:a[3],r:c[0],g:c[1],l:c[2],t:Math.min(40,t)};
if(window.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches)gsap.to(cur,{...to,duration:.6,ease:'power2.out',onUpdate:draw});else{Object.assign(cur,to);draw()}res(a,t)}
function setv(arr){v=arr.slice();v.forEach((x,i)=>{$('#mx'+i).value=x;$('#mv'+i).textContent=x});upd()}
box.addEventListener('input',e=>{const i=e.target.dataset.i;if(i===undefined)return;v[i]=+e.target.value;$('#mv'+i).textContent=v[i];upd()});
box.addEventListener('click',e=>{const p=e.target.dataset.pr;if(p!==undefined)setv(PS[p])});
draw();res([0,0,0,0],0)})();
/* Add-to-bag fly animation */
(function(){if(!window.gsap||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const _a=add;
add=function(i,el){try{const src=el&&(el.closest('.pc')?.querySelector('img')||(el.closest('.rinfo')&&$('#rimg'))||el.closest('#md')?.querySelector('img')),b=$('#cb');
if(src&&b){const r=src.getBoundingClientRect(),t=b.getBoundingClientRect(),c=src.cloneNode();c.removeAttribute('id');c.className='';Object.assign(c.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',zIndex:95,pointerEvents:'none',objectFit:'cover',border:'1px solid #d8b36a',margin:0,padding:0,transform:'none',opacity:1});document.body.appendChild(c);
gsap.to(c,{x:t.left+t.width/2-(r.left+r.width/2),y:t.top+t.height/2-(r.top+r.height/2),scale:.06,opacity:.3,duration:.85,ease:'power2.in',onComplete:()=>c.remove()})}}catch(err){}_a(i,el)}})();

/* Swipeable carousels on phones + swipe-to-close bag */
(function(){['#best','#rbest'].forEach(s=>{const c=$(s);if(!c)return;const d=document.createElement('div');d.className='cdots';c.after(d);
d.innerHTML=Array.from({length:c.children.length},(_,i)=>`<button aria-label="Go to item ${i+1}" data-i="${i}"></button>`).join('');
const upd=()=>{const mid=c.scrollLeft+c.clientWidth/2;let b=0,bd=1e9;[...c.children].forEach((x,i)=>{const dd=Math.abs(x.offsetLeft+x.offsetWidth/2-mid);if(dd<bd){bd=dd;b=i}});[...d.children].forEach((x,i)=>x.classList.toggle('on',i==b))};
c.addEventListener('scroll',upd,{passive:true});d.onclick=e=>{const i=e.target.dataset.i;if(i===undefined)return;const t=c.children[i];c.scrollTo({left:t.offsetLeft-(c.clientWidth-t.offsetWidth)/2,behavior:'smooth'})};upd()});
const dr=$('#dr');let s=null,d=0;dr.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;s=e.clientX;d=0});
dr.addEventListener('pointermove',e=>{if(s===null)return;d=Math.max(0,e.clientX-s);if(d>8){dr.style.transition='none';dr.style.transform=`translateX(${d}px)`}});
const ed=()=>{if(s===null)return;s=null;dr.style.transition='';dr.style.transform='';if(d>90)od(false);d=0};dr.addEventListener('pointerup',ed);dr.addEventListener('pointercancel',ed)})();
