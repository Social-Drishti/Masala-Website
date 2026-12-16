// Page switching, bag, popups, quiz, search and forms.
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);let f='All',q='',fs={s:0};const cart={};
$('#tk').innerHTML='<span>Complimentary delivery over ₹399 · Ground fresh, sealed within 24 hours · 30-day promise</span>';
const card=(p,i)=>`<article class="pc"><div class="pv" data-q="${i}" style="background:${C[i%6]}"><img src="${IMG[i]}" alt="${p[0]} 100 g pack" width="520" height="520" loading="lazy"><span class="hb">${p[5]}</span><small>${p[4]}</small></div><div class="in"><h3 data-q="${i}">${p[0]}</h3><p>${p[3]}</p><div class="r"><b>₹${p[2]}</b><a class="btn p" href="#shop" data-a="${i}">Add to bag</a></div></div></article>`;
const rc=(r,i)=>`<a class="rc" href="#recipes" data-r="${i}"><div class="m">${r[0]} · ${r[1]}</div><h3>${r[2]}</h3><p>${r[3]}</p><b style="font:800 15px Inter">${r[4]} →</b></a>`;
$('#best').innerHTML=P.slice(0,3).map((p,i)=>`<div class="pw" data-p="${[.08,-.05,.13][i]}">${card(p,i)}</div>`).join('');$('#rbest').innerHTML=R.slice(0,3).map(rc).join('');$('#rgrid').innerHTML=R.map(rc).join('');
function g(){const l=P.map((p,i)=>[p,i]).filter(x=>(f=='All'||x[0][4]==f)&&(x[0][0]+x[0][1]+x[0][3]).toLowerCase().includes(q));$('#grid').innerHTML=l.length?l.map(x=>card(x[0],x[1])).join(''):'<p style="grid-column:1/-1;text-align:center;opacity:.7">No blends found. Try another word.</p>';rvl()}
$('#chips').onclick=e=>{if(e.target.tagName!='SPAN')return;f=e.target.textContent;[...$('#chips').children].forEach(c=>c.classList.toggle('on',c==e.target));g()};
$('#q').oninput=e=>{q=e.target.value.toLowerCase();g()};
const tot=()=>Object.keys(cart).reduce((t,i)=>t+cart[i]*P[i][2],0);
function toast(m){const t=$('#ts');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2200)}
function dr(){let c=0,t=tot(),ks=Object.keys(cart);ks.forEach(i=>c+=cart[i]);$('#cart').textContent=c;
$('#di').innerHTML=ks.length?ks.map(i=>`<div class="ci"><img src="${IMG[i]}" alt="" style="width:48px;height:48px;object-fit:cover;border:1px solid var(--y);border-radius:0;flex:none"><div><b>${P[i][0]}</b>₹${P[i][2]}</div><div class="q"><button data-m="${i},-1" aria-label="Less">−</button>${cart[i]}<button data-m="${i},1" aria-label="More">+</button></div></div>`).join(''):'<p style="text-align:center;padding:40px 0;opacity:.7">Your bag is empty.<br>Choose a blend to begin.</p>';
const left=Math.max(0,399-t);$('#df').innerHTML=`<p style="font-size:15px">${left?`Add ₹${left} for complimentary delivery`:'Complimentary delivery unlocked ✦'}</p><div class="pg"><i style="width:${Math.min(100,t/399*100)}%"></i></div><button class="btn p" id="co" style="width:100%;margin:0" ${ks.length?'':'disabled'}>Checkout · ₹${t}</button>`}
function od(on){$('#dr').classList.toggle('o',on);$('#ov').hidden=!on}
function om(h){$('#mc').innerHTML=h;$('#md').hidden=false}
function add(i,el){if(el)burst(el);cart[i]=(cart[i]||0)+1;dr();$('#md').hidden=true;toast(P[i][0]+' added to your bag');const c=$('#cb');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}
function qv(i){const p=P[i],rs=R.filter(r=>r[4]==p[0]);om(`<img src="${IMG[i]}" alt="${p[0]} 100 g pack" style="display:block;width:100%;border:1px solid var(--y);border-radius:0;margin:8px 0 18px"><h3 style="font-size:28px">${p[0]}</h3><p>${p[3]}</p><p><b>${p[4]}</b> · 100 g · <b style="font:800 20px Inter">₹${p[2]}</b></p>${rs.length?`<p style="font-size:15px">Try it in: ${rs.map(r=>r[2]).join(', ')}</p>`:''}<button class="btn p" data-a="${i}" style="width:100%;margin:8px 0 0">+ Add to bag</button>`)}
function rm(i){const r=R[i],k=P.findIndex(p=>p[0]==r[4]);om(`<div style="font:800 13px Inter;color:var(--p);text-transform:uppercase">${r[0]} · ${r[1]}</div><h3 style="font-size:30px;margin:6px 0 12px">${r[2]}</h3><p>${r[3]}</p><p style="font-size:15px">Blend: <b>${r[4]}</b></p><button class="btn p" data-a="${k}" style="width:100%;margin:8px 0 0">+ Add ${r[4]} to bag</button>`)}
const D=[['Curries & chole',[1,0,4]],['Tandoori & tikka',[2,4]],['Chai',[3]],['Sambar & idli',[5]]];
function fd(){let h='<small>Personal selection</small><h2>Find your blend</h2>';
if(fs.s==0)h+='<p style="margin-bottom:14px">What are you cooking?</p>'+D.map((d,i)=>`<button class="opt" data-d="${i}">${d[0]}</button>`).join('');
else if(fs.s==1)h+='<p style="margin-bottom:14px">How much heat do you enjoy?</p>'+['Mild','Medium','Hot'].map(x=>`<button class="opt" data-h="${x}">${x}</button>`).join('');
else{const c=D[fs.d][1],i=c.find(k=>P[k][4]==fs.h)??c[0];h+=`<p>Your blend</p><div style="max-width:300px;margin:12px auto">${card(P[i],i)}</div><button class="opt" id="fr">Start again</button>`}
$('#fd').innerHTML=h;rvl()}
document.addEventListener('click',e=>{const t=e.target,x=s=>t.closest(s);let a;
if(a=x('[data-a]')){e.preventDefault();add(+a.dataset.a,a)}
else if(a=x('[data-q]')){e.preventDefault();qv(+a.dataset.q)}
else if(a=x('[data-r]')){e.preventDefault();rm(+a.dataset.r)}
else if(a=x('[data-m]')){const[i,d]=a.dataset.m.split(',');cart[i]+=+d;if(cart[i]<1)delete cart[i];dr()}
else if(x('#cb'))od(true);else if(x('#dx')||t.id=='ov')od(false);
else if(x('#mx')||t.id=='md')$('#md').hidden=true;
else if(x('#co'))toast('Checkout is not connected yet. Email hello@masalahouse.com to order.');
else if(a=x('[data-d]')){fs.d=+a.dataset.d;fs.s=1;fd()}else if(a=x('[data-h]')){fs.h=a.dataset.h;fs.s=2;fd()}else if(x('#fr')){fs={s:0};fd()}});
addEventListener('keydown',e=>{if(e.key=='Escape'){od(false);$('#md').hidden=true}});
$$('.fm').forEach(fm=>fm.onsubmit=e=>{e.preventDefault();const d=new FormData(fm);let m=fm.querySelector('.ok');if(!m){m=document.createElement('p');m.className='ok';fm.appendChild(m)}m.innerHTML='Thank you. Your email app is opening. If it does not, write to <b>hello@masalahouse.com</b>';location.href='mailto:hello@masalahouse.com?subject='+encodeURIComponent(fm.dataset.s)+'&body='+encodeURIComponent([...d.values()].join('\n'))});
function r(){let h=location.hash.slice(1)||'home';if(!document.getElementById(h))h='home';$$('.view').forEach(v=>v.hidden=v.id!=h);$$('header nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+h));scrollTo(0,0)}
