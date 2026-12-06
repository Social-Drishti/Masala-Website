// Page switching, bag, popups, quiz, search and forms.
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);let f='All',q='',fs={s:0};const cart={};
$('#tk').innerHTML='<span>🌶 GHAR JAISA SWAAD ✦ ₹399 SE UPAR FREE DELIVERY ✦ 100% ASLI MASALA ✦ 24 GHANTE MEIN SEALED ✦ PASAND NAHI TO PAISE WAPAS ✦ </span>'.repeat(5);
const card=(p,i)=>`<article class="pc"><div class="pv" data-q="${i}" style="background:${C[i%6]}"><img src="${IMG[i]}" alt="${p[0]} 100 g pack" width="520" height="520" loading="lazy"><span class="hb">${p[5]}</span><small>${p[4]}</small></div><div class="in"><h3 data-q="${i}">${p[0]}</h3><p>${p[3]}</p><div class="r"><b>₹${p[2]}</b><a class="btn p" href="#shop" data-a="${i}">+ Bag</a></div></div></article>`;
const rc=(r,i)=>`<a class="rc" href="#recipes" data-r="${i}"><div class="m">${r[0]} · ${r[1]}</div><h3>${r[2]}</h3><p>${r[3]}</p><b style="font:800 15px 'Baloo 2'">${r[4]} →</b></a>`;
$('#best').innerHTML=P.slice(0,3).map(card).join('');$('#rbest').innerHTML=R.slice(0,3).map(rc).join('');$('#rgrid').innerHTML=R.map(rc).join('');
function g(){const l=P.map((p,i)=>[p,i]).filter(x=>(f=='All'||x[0][4]==f)&&(x[0][0]+x[0][1]+x[0][3]).toLowerCase().includes(q));$('#grid').innerHTML=l.length?l.map(x=>card(x[0],x[1])).join(''):'<p style="grid-column:1/-1;text-align:center;opacity:.7">Koi masala nahi mila. Kuch aur dhoondhiye.</p>';rvl()}
$('#chips').onclick=e=>{if(e.target.tagName!='SPAN')return;f=e.target.textContent;[...$('#chips').children].forEach(c=>c.classList.toggle('on',c==e.target));g()};
$('#q').oninput=e=>{q=e.target.value.toLowerCase();g()};
const tot=()=>Object.keys(cart).reduce((t,i)=>t+cart[i]*P[i][2],0);
function toast(m){const t=$('#ts');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2200)}
function dr(){let c=0,t=tot(),ks=Object.keys(cart);ks.forEach(i=>c+=cart[i]);$('#cart').textContent=c;
$('#di').innerHTML=ks.length?ks.map(i=>`<div class="ci"><img src="${IMG[i]}" alt="" style="width:48px;height:48px;object-fit:cover;border:2px solid var(--ink);border-radius:10px;flex:none"><div><b>${P[i][0]}</b>₹${P[i][2]}</div><div class="q"><button data-m="${i},-1" aria-label="Kam karein">−</button>${cart[i]}<button data-m="${i},1" aria-label="Badhaiye">+</button></div></div>`).join(''):'<p style="text-align:center;padding:40px 0;opacity:.7">Bag khaali hai.<br>Koi masala chuniye!</p>';
const left=Math.max(0,399-t);$('#df').innerHTML=`<p style="font-size:15px">${left?`Free delivery ke liye ₹${left} aur jodiye`:'Free delivery mil gayi! ✦'}</p><div class="pg"><i style="width:${Math.min(100,t/399*100)}%"></i></div><button class="btn p" id="co" style="width:100%;margin:0" ${ks.length?'':'disabled'}>Checkout · ₹${t}</button>`}
function od(on){$('#dr').classList.toggle('o',on);$('#ov').hidden=!on}
function om(h){$('#mc').innerHTML=h;$('#md').hidden=false}
function add(i,el){if(el)burst(el);cart[i]=(cart[i]||0)+1;dr();$('#md').hidden=true;toast(P[i][0]+' bag mein daal diya');const c=$('#cb');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}
function qv(i){const p=P[i],rs=R.filter(r=>r[4]==p[0]);om(`<img src="${IMG[i]}" alt="${p[0]} 100 g pack" style="display:block;width:100%;border:3px solid var(--ink);border-radius:16px;margin:8px 0 18px"><h3 style="font-size:28px">${p[0]}</h3><p>${p[3]}</p><p><b>${p[4]}</b> · 100 g · <b style="font:800 20px 'Baloo 2'">₹${p[2]}</b></p>${rs.length?`<p style="font-size:15px">Isse banaiye: ${rs.map(r=>r[2]).join(', ')}</p>`:''}<button class="btn p" data-a="${i}" style="width:100%;margin:8px 0 0">+ Bag mein daalein</button>`)}
function rm(i){const r=R[i],k=P.findIndex(p=>p[0]==r[4]);om(`<div style="font:800 13px 'Baloo 2';color:var(--p);text-transform:uppercase">${r[0]} · ${r[1]}</div><h3 style="font-size:30px;margin:6px 0 12px">${r[2]}</h3><p>${r[3]}</p><p style="font-size:15px">Masala: <b>${r[4]}</b></p><button class="btn p" data-a="${k}" style="width:100%;margin:8px 0 0">+ ${r[4]} bag mein daalein</button>`)}
const D=[['Sabzi & chole',[1,0,4]],['Tandoori & tikka',[2,4]],['Chai',[3]],['Sambar & idli',[5]]];
function fd(){let h='<small>Confused? Hum batate hain</small><h2>Aapke liye sahi masala</h2>';
if(fs.s==0)h+='<p style="margin-bottom:14px">Aaj kya banana hai?</p>'+D.map((d,i)=>`<button class="opt" data-d="${i}">${d[0]}</button>`).join('');
else if(fs.s==1)h+='<p style="margin-bottom:14px">Teekha kitna pasand hai?</p>'+['Halka','Medium','Teekha'].map(x=>`<button class="opt" data-h="${x}">${x}</button>`).join('');
else{const c=D[fs.d][1],i=c.find(k=>P[k][4]==fs.h)??c[0];h+=`<p>Aapka masala:</p><div style="max-width:300px;margin:12px auto">${card(P[i],i)}</div><button class="opt" id="fr">Dobara chuniye</button>`}
$('#fd').innerHTML=h;rvl()}
document.addEventListener('click',e=>{const t=e.target,x=s=>t.closest(s);let a;
if(a=x('[data-a]')){e.preventDefault();add(+a.dataset.a,a)}
else if(a=x('[data-q]')){e.preventDefault();qv(+a.dataset.q)}
else if(a=x('[data-r]')){e.preventDefault();rm(+a.dataset.r)}
else if(a=x('[data-m]')){const[i,d]=a.dataset.m.split(',');cart[i]+=+d;if(cart[i]<1)delete cart[i];dr()}
else if(x('#cb'))od(true);else if(x('#dx')||t.id=='ov')od(false);
else if(x('#mx')||t.id=='md')$('#md').hidden=true;
else if(x('#co'))toast('Checkout abhi connect nahi hai. Order ke liye hello@masalahouse.com par likhiye.');
else if(a=x('[data-d]')){fs.d=+a.dataset.d;fs.s=1;fd()}else if(a=x('[data-h]')){fs.h=a.dataset.h;fs.s=2;fd()}else if(x('#fr')){fs={s:0};fd()}});
addEventListener('keydown',e=>{if(e.key=='Escape'){od(false);$('#md').hidden=true}});
$$('.fm').forEach(fm=>fm.onsubmit=e=>{e.preventDefault();const d=new FormData(fm);let m=fm.querySelector('.ok');if(!m){m=document.createElement('p');m.className='ok';fm.appendChild(m)}m.innerHTML='Shukriya! Aapka email app khul raha hai. Na khule to seedha likhiye: <b>hello@masalahouse.com</b>';location.href='mailto:hello@masalahouse.com?subject='+encodeURIComponent(fm.dataset.s)+'&body='+encodeURIComponent([...d.values()].join('\n'))});
function r(){let h=location.hash.slice(1)||'home';if(!document.getElementById(h))h='home';$$('.view').forEach(v=>v.hidden=v.id!=h);$$('header nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+h));scrollTo(0,0)}
