// Scroll fade-in, counters, progress bar, spice burst, and start-up.
function burst(el){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;for(let k=0;k<12;k++){const d=document.createElement('i');d.className='bp';d.style.cssText=`left:${x}px;top:${y}px;background:${C[k%6]}`;document.body.appendChild(d);const a=k/12*6.28,s=50+Math.random()*40;d.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*s}px,${Math.sin(a)*s}px) scale(.2)`,opacity:0}],{duration:700,easing:'ease-out'}).onfinish=()=>d.remove()}}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){const t=x.target;t.classList.add('in');io.unobserve(t);setTimeout(()=>{t.classList.remove('rv','in');t.style.transitionDelay=''},1300)}}),{threshold:.1});
function rvl(){$$('.pc,.rc,.cu a,.ttl').forEach(e=>{if(!e.dataset.v){e.dataset.v=1;e.classList.add('rv');e.style.transitionDelay=([...e.parentNode.children].indexOf(e)%3*120)+'ms';io.observe(e)}})}
$('#mq').innerHTML=['Turmeric','Cumin','Coriander','Cardamom','Cinnamon','Cloves','Asafoetida','Mustard','Fenugreek','Black Pepper'].map(s=>`<span>${s}</span><span>✦</span>`).join('').repeat(2);
const rmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io2=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;io2.unobserve(x.target);const b=x.target,m=b.dataset.t.match(/(\d+)(.*)/),n=+m[1],t0=performance.now();(function s(t){const p=rmo?1:Math.min(1,(t-t0)/1400);b.textContent=Math.round(n*p)+m[2];if(p<1)requestAnimationFrame(s)})(t0)}),{threshold:.5});
$$('.sts b').forEach(b=>{b.dataset.t=b.textContent;io2.observe(b)});
addEventListener('scroll',()=>{const h=document.documentElement;$('#bar').style.width=(scrollY/Math.max(1,h.scrollHeight-innerHeight)*100)+'%'},{passive:true});
fd();dr();g();addEventListener('hashchange',()=>{od(false);r();setTimeout(rvl,50)});r();rvl();

// Interactive tilt and click burst for the hero photo (respects prefers-reduced-motion)
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!reduced){const hero=document.querySelector('.hero');const photo=document.querySelector('.photo');if(hero&&photo){let mmHandler;const setTilt=(e)=>{const rect=hero.getBoundingClientRect();const x=e.clientX-rect.left-rect.width/2;const y=e.clientY-rect.top-rect.height/2;const max=2;const tilt= (x/(rect.width/2))*max; photo.style.setProperty('--photo-tilt',`${tilt.toFixed(3)}deg`);};hero.addEventListener('mousemove',setTilt);hero.addEventListener('mouseleave',()=>{photo.style.removeProperty('--photo-tilt');})}
// Spice burst on hero photo click (always enabled, burst function respects reduced motion)
photo.addEventListener('click',function(){if(!photo.dataset.burst){burst(photo);photo.dataset.burst='1';setTimeout(()=>delete photo.dataset.burst,1000)}});
}