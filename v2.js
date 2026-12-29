// صفحه اصلی، هویت تیم‌ها، پروفایل نیروها و کدوس کلاب
const LOOK={dm:['#006cf5','#fff','کاوشگران طلا','از دل هر کلیک، طلا بیرون می‌کشیم','M4 4l7 17 2-7 7-2z','radial-gradient(#fff3 2px,transparent 2px) 0 0/22px 22px'],
sv:['#ffbf00','#061161','زرگرهای تجربه','ایده‌ی خام را به سرویسی با عیار بالا تبدیل می‌کنیم','M6 4h12l4 6-10 11L2 10zM2 10h20','repeating-linear-gradient(60deg,#fff4 0 2px,transparent 2px 26px)'],
md:['#061161','#fff','درخشش‌سازها','کاری می‌کنیم طلای میلی همه‌جا برق بزند','M12 2l2.5 7.500L22 12l-7.500 2.500L12 22l-2.500-7.500L2 12l7.500-2.500z','repeating-radial-gradient(circle at 10% 120%,transparent 0 30px,#ffbf0033 30px 32px)'],
of:['#148a3c','#fff','مُهرزن‌های میدان','رد طلایی میلی را روی زمین واقعی حک می‌کنیم','M12 22s7-7 7-12a7 7 0 10-14 0c0 5 7 12 7 12zM9 10h6','repeating-linear-gradient(90deg,#fff2 0 14px,transparent 14px 40px)'],
bb:['#10142e','#ffbf00','حلقه‌سازهای طلایی','هر همکاری، حلقه‌ای تازه در زنجیر طلای ماست','M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1','radial-gradient(circle,transparent 10px,#ffbf0030 11px 13px,transparent 14px) 0 0/34px 34px']};
const VALS=['ایده‌ی طلایی','ناجی ددلاین','دقت عیار ۲۴','همراهی گرم'],ROLE={m:'مدیر خلاقیت',d:'دیزاینر',c:'کپی‌رایتر'},num=n=>n.toLocaleString('fa');
document.head.insertAdjacentHTML('beforeend',`<style>.hero{border-radius:22px;padding:22px;display:flex;gap:20px;align-items:center;flex-wrap:wrap;margin-bottom:16px}.hero h1{color:inherit;margin:0}.hero>img{width:220px;height:140px;object-fit:cover;border-radius:14px}
.tc{background:#fff;color:var(--ink);padding:0;overflow:hidden;text-align:start;border-bottom:6px solid var(--t)}.tc>img{width:100%;height:150px;object-fit:cover;display:block}.tc div{padding:12px 16px}.tc b{font-size:19px}
svg.ic{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.8;vertical-align:middle;margin-inline-end:8px}.five{grid-template-columns:repeat(5,minmax(0,1fr));align-items:stretch}.five .tc{display:flex;flex-direction:column}@media(max-width:900px){.five{grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}}.k{border-top:4px solid var(--mango)}header{border-bottom:4px solid var(--hc,#ffbf00)}</style>`);
const icon=k=>`<svg class="ic" viewBox="0 0 24 24"><path d="${LOOK[k][4]}"/></svg>`;
function art(k){const [b,f,,,p]=LOOK[k];return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200"><rect width="400" height="200" fill="${b}"/><circle cx="330" cy="40" r="90" fill="#ffbf00" opacity=".35"/><circle cx="60" cy="180" r="70" fill="#fff" opacity=".12"/><path transform="translate(140 40) scale(5)" d="${p}" fill="none" stroke="${f}" stroke-width="1"/></svg>`)}
const team=k=>({m:LOOK[k][3],s:LOOK[k][2],ph:art(k),...(S.teams||{})[k]});
const person=id=>S.people.find(p=>p.id==id);
const wall=l=>`<div class="grid">${l.slice().reverse().map(k=>`<div class="box k"><b>${esc(person(k.to)?.n||'هم‌تیمی')}</b><small>${esc(k.v)} | از تیم ${TEAMS[k.from]||''}</small>${esc(k.txt)}</div>`).join('')||'<small>هنوز تشکری ثبت نشده. اولین نفر باشید.</small>'}</div>`;
const load0=load;load=async()=>{await load0();if(!S.people.some(p=>p.r=='m'))S.people.unshift({id:100,n:'مونا مرادیان',r:'m'})};
const up0=up;up=async list=>{if(!demo)return up0(list);const o=[];for(const f of list){if(!f.type.startsWith('image/')){o.push(...await up0([f]));continue}const i=await createImageBitmap(f),s=Math.min(1,1600/i.width),c=document.createElement('canvas');c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);o.push({n:f.name,u:c.toDataURL('image/jpeg',.8)})}return o};
function home(){const now=month(Date.now()),mk=(S.kudos||[]).filter(k=>month(k.at)==now),cnt={};mk.forEach(k=>cnt[k.to]=(cnt[k.to]||0)+1);const star=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0],next=earliest({d:1,c:0});
return `<img src="${esc(S.cover||'assets/team.webp')}" alt="تیم خلاقیت" class="cover"><p class="lead">${esc(S.note||'تیم خود را انتخاب کنید و وارد میز کارتان شوید.')}</p>
<div class="grid"><div class="box">زودترین تحویل یک طرح کوچک<h3>${next?fa(next):'نامشخص'}</h3></div><div class="box">تسک‌های در جریان<h3>${num(S.tasks.filter(t=>t.st<3).length)}</h3></div><div class="box">ستاره‌ی تشکر این ماه<h3>${star&&person(star)?esc(person(star).n):'هنوز انتخاب نشده'}</h3></div></div>
<div class="grid five">${Object.keys(TEAMS).map(k=>{const t=team(k);return `<button class="tc" data-team="${k}" style="--t:${LOOK[k][0]}"><img src="${esc(t.ph)}" alt=""><div>${icon(k)}<b>${TEAMS[k]}</b><small>${esc(t.s)}: ${esc(t.m)}</small></div></button>`}).join('')}</div>
<div class="logins"><div class="box">ورود تیم خلاقیت: نام خود را انتخاب کنید<select id="who">${S.people.filter(p=>p.r!='m').map(p=>`<option value="${p.id}">${esc(p.n)}</option>`).join('')}</select><p><button data-crew="1">دیدن تسک‌های من</button></p></div><button data-team="admin">ورود مدیر خلاقیت</button></div><h3>تازه‌ترین تشکرها</h3>${wall((S.kudos||[]).slice(-3))}`}
const edit=k=>{const t=team(k);return `<details class="box"><summary>ویرایش کارت تیم ${TEAMS[k]}</summary><form data-tf="${k}">صفت تیم<input name="s" value="${esc(t.s)}">جمله‌ی تیم<input name="m" value="${esc(t.m)}">عکس تیم<input type="file" name="ph" accept="image/*"><button>ذخیره</button></form></details>`};
views.teams=()=>`<h1>تیم‌ها</h1>${Object.keys(TEAMS).map(edit).join('')}<form id="nf" class="box">پیام صفحه اصلی<input id="nt" value="${esc(S.note||'')}"><button>ذخیره</button></form>`;
views.thanks=()=>`<h1>کدوس کلاب</h1>${me!='admin'?`<form id="kf" class="box">از چه کسی تشکر می‌کنید؟<select id="kt">${S.people.map(p=>`<option value="${p.id}">${esc(p.n)}</option>`).join('')}</select>بابت<select id="kv">${VALS.map(v=>`<option>${v}</option>`).join('')}</select>یک مثال مشخص بنویسید<textarea id="kx" required maxlength="300"></textarea><button>ثبت تشکر</button></form>`:''}${wall(S.kudos||[])}`;
views.people=()=>`<h1>تیم خلاقیت</h1><div class="grid">${S.people.map(p=>`<div class="box">${p.ph?`<img class="av" src="${esc(p.ph)}" alt="">`:'<div class="av"></div>'}<h3>${esc(p.n)}</h3><small>${esc(p.title||ROLE[p.r])}${p.skill?' | '+esc(p.skill):''}</small><small>تشکرها: ${num((S.kudos||[]).filter(k=>k.to==p.id).length)}</small>${S.tasks.filter(t=>t.who==p.id&&t.st<3).map(t=>`<div>${esc(t.title)}: ${ST[t.st]}</div>`).join('')||'<small>تسک فعالی ندارد</small>'}
<details><summary>ویرایش</summary><form data-pe="${p.id}">نام<input name="n" value="${esc(p.n)}" required>سمت<input name="title" value="${esc(p.title||ROLE[p.r])}">تخصص<input name="skill" value="${esc(p.skill||'')}">${p.r=='m'?'':`نقش در ظرفیت<select name="r">${['d','c'].map(r=>`<option value="${r}" ${r==p.r?'selected':''}>${ROLE[r]}</option>`).join('')}</select>`}<button>ذخیره</button></form>عکس<input type="file" accept="image/*" data-ph="${p.id}">${p.r=='m'?'':`<button data-rmp="${p.id}">حذف</button>`}</details></div>`).join('')}</div><form id="pf" class="box"><input id="pn" placeholder="نام نیروی جدید" required><select id="pr"><option value="d">دیزاینر</option><option value="c">کپی‌رایتر</option></select><button>افزودن</button></form>`;
const render0=render;render=()=>{render0();const L=LOOK[me];document.body.style.setProperty('--hc',L?L[0]:'#ffbf00');
if(!me){$('#m').innerHTML=(demo?'<small>حالت نمایشی: داده فقط در همین مرورگر می‌ماند.</small>':'')+home();return}
if(L){const t=team(me);$('#m').insertAdjacentHTML('afterbegin',`<div class="hero" style="background:${L[5]},${L[0]};color:${L[1]}"><img src="${esc(t.ph)}" alt=""><div><h1>${icon(me)}${esc(t.s)}</h1>تیم ${TEAMS[me]}: ${esc(t.m)}</div></div>${view=='new'&&!sub?edit(me):''}`)}};
document.addEventListener('submit',async e=>{const f=e.target,d=f.dataset;e.preventDefault();
if(d.tf){const v={s:f.elements.s.value,m:f.elements.m.value},p=f.elements.ph.files;if(p.length)v.ph=(await up(p))[0].u;await save(s=>{s.teams={...s.teams,[d.tf]:{...(s.teams||{})[d.tf],...v}}})}
else if(d.pe){const v=Object.fromEntries(new FormData(f));await save(s=>{Object.assign(s.people.find(p=>p.id==d.pe),v)})}
else if(f.id=='nf'){const n=$('#nt').value;await save(s=>{s.note=n})}
else if(f.id=='kf'){const k={to:$('#kt').value,v:$('#kv').value,txt:$('#kx').value,from:me,at:Date.now()};await save(s=>{s.kudos=[...s.kudos||[],k]})}
else return;render()});
// ورود نیروهای خلاقیت
let uid=null;
const load1=load;load=async()=>{await load1();S.pins.crew=S.pins.crew||'6666'};
const card0=card;card=t=>{const h=card0(t);if(me!='crew')return h;const x=t.who==uid?`<select data-st="${t.id}">${ST.map((s,i)=>`<option value="${i}" ${i==t.st?'selected':''}>${s}</option>`).join('')}</select><small>آپلود فایل نهایی</small><input type="file" multiple data-out="${t.id}">`:`<button data-take="${t.id}">برمی‌دارم</button>`;return h.slice(0,-6)+x+'</div>'};
views.mine=()=>`<h1>تسک‌های ${esc(person(uid)?.n||'من')}</h1>`+board(S.tasks.filter(t=>t.who==uid));
views.free=()=>`<h1>تسک‌های بدون مسئول</h1><div class="grid">${S.tasks.filter(t=>!t.who&&t.st<3).map(card).join('')||'<small>تسک بدون مسئولی نیست.</small>'}</div>`;
const render1=render;render=()=>{render1();const s=$('[data-pin="crew"]');if(s)s.parentNode.firstChild.textContent='تیم خلاقیت';if(me=='crew')$('#nav').innerHTML=Object.entries({mine:'تسک‌های من',free:'تسک‌های آزاد',files:'فایل‌ها',out:'خروج'}).map(([k,n])=>`<button data-v="${k}" class="${k==view?'on':''}">${n}</button>`).join('')};
document.addEventListener('click',async e=>{const b=e.target.closest('button');
if(e.target.closest('header')&&!e.target.closest('nav')){me=null;sub='';await load();return render()}
if(b?.dataset.crew){const id=$('#who').value;if(!id)return;if(prompt('رمز تیم خلاقیت')!==S.pins.crew)return alert('رمز درست نیست.');uid=id;me='crew';view='mine';render()}
else if(b?.dataset.take){await save(s=>{const t=s.tasks.find(t=>t.id==b.dataset.take);if(t.who){alert('این تسک را شخص دیگری برداشته است.');return false}t.who=uid});view='mine';render()}});
document.querySelector('header img').style.cursor=document.querySelector('header b').style.cursor='pointer';
// تغییر عکس صفحه اصلی توسط مدیر
const teams0=views.teams;views.teams=()=>teams0()+`<div class="box"><b>عکس صفحه اصلی</b><img src="${esc(S.cover||'assets/team.webp')}" alt="" style="display:block;width:260px;border-radius:12px;margin:8px 0"><input type="file" id="cover" accept="image/*">${S.cover?'<button data-nocover="1">بازگشت به عکس اولیه</button>':''}</div>`;
document.addEventListener('change',async e=>{if(e.target.id!='cover'||!e.target.files.length)return;const [f]=await up(e.target.files);await save(s=>{s.cover=f.u});render()});
document.addEventListener('click',async e=>{if(!e.target.closest('[data-nocover]'))return;await save(s=>{delete s.cover});render()});
// صفحه اصلی فشرده: بدون اسکرول
document.head.insertAdjacentHTML('beforeend',`<style>.cover{display:block;width:100%;height:clamp(120px,24vh,250px);object-fit:cover;object-position:50% 25%;border-radius:18px}.lead{text-align:center;font-weight:800;color:#061161;margin:4px 0}
.home header{padding-block:6px}.home main{padding-block:10px;line-height:1.55}.home main>small{display:inline}.home .grid{margin-bottom:8px}
.home .grid>.box{padding:6px 14px;margin:0;display:flex;justify-content:space-between;align-items:center;gap:8px}.home .grid>.box h3{margin:0;font-size:15px}
.home .five .tc>img{height:clamp(56px,11vh,120px)}.home .tc div{padding:6px 12px}.home .tc b{font-size:16px}.home .tc small{font-size:12px}
.logins{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}.logins .box{display:flex;gap:8px;align-items:center;margin:0;padding:6px 14px}.logins select{width:auto}.logins p{margin:0}
.home main>h3{margin:6px 0 4px;font-size:15px}.home .k{font-size:13px}</style>`);
const render2=render;render=()=>{document.body.classList.toggle('home',!me);render2()};
load().then(()=>render()).catch(()=>$('#m').textContent='اتصال به سرور برقرار نشد. صفحه را دوباره باز کنید.');
