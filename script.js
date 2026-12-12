const SRC='<!DOCTYPE html>\n'+document.documentElement.outerHTML.replace(/ data-theme="[^"]*"/,'');
if(/[?&#]demo/.test(location.search+location.hash)){try{if(sessionStorage.getItem('demo')!='1'){sessionStorage.setItem('demo','1');sessionStorage.removeItem('auth')}}catch(e){}}
const DEMO=(()=>{try{return sessionStorage.getItem('demo')=='1'}catch(e){return false}})(),K=DEMO?'hostelmess_demo':'hostelmess_v1',$=id=>document.getElementById(id),uid=()=>Math.random().toString(36).slice(2,9);
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)},mon=d=>d.slice(0,7),tk=n=>'৳'+Math.round(n).toLocaleString('en-IN');
const days=['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];
function seed(){const mk=(n,h,beds,rent)=>({id:uid(),no:String(n),h,beds,rent});
const rooms=[mk(101,'boys',3,4500),mk(102,'boys',2,3600),mk(201,'girls',3,4500),mk(202,'girls',2,3600)];
const L=[['রাকিব হাসান',0,'student'],['সাকিব আহমেদ',0,'job'],['তানভীর ইসলাম',1,'student'],['নুসরাত জাহান',2,'student'],['ফারিয়া ইসলাম',2,'job'],['সুমাইয়া আক্তার',3,'job']];
const students=L.map((a,i)=>({id:uid(),name:a[0],phone:'017000000'+(10+i),room:rooms[a[1]].id,type:a[2],joined:today(),deposit:2000}));
const menu={};days.forEach((d,i)=>menu[i]={b:'রুটি, ডিম, ভাজি',l:'ভাত, ডাল, মাছ/মুরগি',d:'ভাত, সবজি, ডাল'});
return{set:{b:30,l:60,d:60,dining:500},rooms,students,meals:{},menu,pays:[],duty:[],exp:[]}}
const APP_VER='v2026.11.07-3';let STORE_OK=true;try{localStorage.setItem(K+'_t','1');localStorage.removeItem(K+'_t')}catch(e){STORE_OK=false}
let db;try{db=JSON.parse(localStorage.getItem(K))}catch(e){}
if(!DEMO)try{const _t=document.getElementById('seeddata').textContent.trim();if(_t){const _e=JSON.parse(_t);if(_e&&_e.db&&(!db||(_e.ts||0)>(db._ts||0))){if(db){try{localStorage.setItem(K+'_prev',JSON.stringify(db))}catch(e){}}db=_e.db}}}catch(e){}
function blankDemo(){const menu={};days.forEach((d,i)=>menu[i]={b:'',l:'',d:''});return{_demo:1,set:{b:30,l:60,d:60,dining:500,hname:'My Hostel',htag:'',haddr:'',hphone:''},rooms:[],students:[],meals:{},menu,pays:[],duty:[],exp:[],users:[]}}
if(DEMO&&(!db||!db._demo))db=blankDemo();
if(!db)db=seed();
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
const save=()=>{db._ts=Date.now();try{localStorage.setItem(K,JSON.stringify(db))}catch(e){}};
function toast(m){const t=$('toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',2000)}
const room=id=>db.rooms.find(r=>r.id==id),stu=id=>db.students.find(s=>s.id==id),occ=id=>db.students.filter(s=>s.room==id).length;
function mig(){db.rooms.forEach(r=>r.h=r.h||'boys');db.students.forEach(s=>{s.type=s.type||'student';s.g=s.g||((room(s.room)||{}).h=='girls'?'f':'m');s.mealSys=s.mealSys||'with';s.mealDep=s.mealDep??0;s.fixDep=s.fixDep??(s.deposit||0)});if(!db.inactive)db.inactive=[];if(!db.mlock)db.mlock={};if(!db.notices)db.notices=[];if(!db.extra)db.extra={};if(!db.xlock)db.xlock={};['extra','xlock'].forEach(k=>{for(const d in db[k])for(const s in db[k][d])if(!Array.isArray(db[k][d][s]))db[k][d][s]=[0,+db[k][d][s]||0,0]});if(db.set&&db.set.hname==null){db.set.hname='Neer Hostel';db.set.htag='Safe · Clean · Transparent';db.set.haddr='আপনার হোস্টেলের ঠিকানা';db.set.hphone='01XXXXXXXXX'}{const tm={};db.pays.forEach(p=>{if(!p.txn){const k=p.rid||p.id;tm[k]=tm[k]||newTxn();p.txn=tm[k]}})}if(db.set&&db.set.dseat==null)db.set.dseat=3000;if(db.set&&db.set.fine==null)db.set.fine=300;if(!db.fines)db.fines=[];if(!db.gen)db.gen={};if(!db.cancel)db.cancel=[];if(!db.billCats)db.billCats=[{id:'rent',name:'রুম ভাড়া',sys:1},{id:'din',name:'ডাইনিং চার্জ',sys:1},{id:'meal',name:'মিল খরচ',sys:1}];db.billCats.forEach(c=>{if(!c.sys){if(!c.from)c.from=new Date().toISOString().slice(0,7);if(!c.freq)c.freq='monthly'}});if(!db.svcSeeded){db.svcSeeded=1;if(!db.billCats.some(c=>c.name=='সার্ভিস চার্জ'))db.billCats.push({id:'svc',name:'সার্ভিস চার্জ',amt:3000,applies:'room',freq:'once',from:new Date().toISOString().slice(0,7),on:true})}if(!db.svcOnce){db.svcOnce=1;const sc=db.billCats.find(c=>!c.sys&&c.name=='সার্ভিস চার্জ');if(sc){sc.freq='once';sc.applies='room'}}if(!db.svcAll){db.svcAll=1;const sc=db.billCats.find(c=>!c.sys&&c.name=='সার্ভিস চার্জ');if(sc){sc.applies='all';sc.freq='once';sc.amt=3000;sc.on=true}else db.billCats.push({id:'svc',name:'সার্ভিস চার্জ',amt:3000,applies:'all',freq:'once',from:new Date().toISOString().slice(0,7),on:true})}if(!db.transfers)db.transfers=[];db.students.forEach(s=>{if(!s.sid)s.sid=nextSid()});
if(!db.users)db.users=[{id:'u0',name:'প্রধান অ্যাডমিন',user:'admin',pass:'1234',role:'admin',perms:{}}]}mig();
const esc=v=>String(v??'').replace(/"/g,'&quot;'),nm=a=>a[1].replace(/^\S+\s/,'');
const curU=()=>{try{return sessionStorage.getItem('auth')||window._a}catch(e){return window._a}},me=()=>db.users.find(u=>u.id==curU()),lvl=p=>{const u=me();if(!u)return'none';if(u.role=='admin')return'edit';if(p=='notice')return(u.perms||{}).notice=='none'?'none':'view';if(['bview','regen','bcancel','bcat'].includes(p))return(u.perms||{}).billing||'none';if(p=='blank')return((u.perms||{}).students||'none')!='none'?'view':'none';if(p=='slist'||p=='inactive'||p=='transfer')return(u.perms||{}).students||'none';return(u.perms||{})[p]||'none'};
const HL={boys:'ছেলেদের হোস্টেল',girls:'মেয়েদের হোস্টেল'},TL={student:'শিক্ষার্থী',job:'চাকরিজীবী'},HF=[['boys','ছেলেদের'],['girls','মেয়েদের']],TF=[['student','শিক্ষার্থী'],['job','চাকরিজীবী']];
const filt=s=>(!V.fh||(room(s.room)||{}).h==V.fh)&&(!V.ft||s.type==V.ft);
const fsel=(k,o)=>`<select onchange="V.${k}=this.value;go(cur)">${[['','সব'],...o].map(a=>`<option value="${a[0]}" ${V[k]==a[0]?'selected':''}>${a[1]}</option>`).join('')}</select>`;
const hTag=id=>{if(!room(id))return'<span class="tag y">শুধু ডাইনিং</span>';const h=(room(id)||{}).h;return`<span class="tag ${h=='girls'?'r':''}">${h=='girls'?'মেয়ে':'ছেলে'} · রুম ${rno(id)}</span>`};
const sname=id=>(stu(id)||(db.inactive||[]).find(s=>s.id==id)||{name:'—'}).name,rno=id=>(room(id)||{no:'—'}).no;
function xa(d,s){const v=((db.extra||{})[d]||{})[s];return Array.isArray(v)?v:[0,+v||0,0]}
function xl_(d,s){const v=((db.xlock||{})[d]||{})[s];return Array.isArray(v)?v:[0,+v||0,0]}
function xBreak(sid,m){const c=[0,0,0];for(const d in(db.extra||{}))if(d.startsWith(m)){const a=xa(d,sid);for(let i=0;i<3;i++)c[i]+=+a[i]||0}return c}
function xCount(sid,m){const c=xBreak(sid,m);return c[0]+c[1]+c[2]}
function mealCount(sid,m){let c=0;for(const d in db.meals)if(d.startsWith(m)&&db.meals[d][sid])c+=db.meals[d][sid].filter(Boolean).length;return c+xCount(sid,m)}
function mealBreak(sid,m){const c=[0,0,0];for(const d in db.meals)if(d.startsWith(m)&&db.meals[d][sid])db.meals[d][sid].forEach((v,i)=>{if(v)c[i]++});return c}
function mealCost(sid,m){let t=0;for(const d in db.meals)if(d.startsWith(m)&&db.meals[d][sid])db.meals[d][sid].forEach((v,i)=>{if(v)t+=db.set['bld'[i]]});xBreak(sid,m).forEach((v,i)=>{t+=v*db.set['bld'[i]]});return t}
function liveParts(s,m){const r=room(s.room);return{rent:r&&!(s.mealSys=='without'&&+s.fixAmt>0)?+r.rent:0,meal:s.mealSys=='without'?(+s.fixAmt||0):mealCost(s.id,m),din:s.mealSys=='without'?0:(s.dinRent!=null&&s.dinRent!==''?+s.dinRent:(room(s.room)?+db.set.dining:+db.set.dseat))}}
function fineItems(s,m){return(db.fines||[]).filter(f=>f.sid==s.id&&f.month==m).map(f=>({cat:'fine',name:'জরিমানা – '+f.reason,amt:+f.amt}))}
function autoFines(){db.fines=db.fines||[];let ch=0;const t=today();db.duty.forEach(d=>{if(!d.done&&d.date<t&&d.sid&&!db.fines.some(f=>f.dutyId==d.id)&&!(db.waived||[]).includes(d.id)){db.fines.push({id:uid(),dutyId:d.id,sid:d.sid,month:mon(d.date),date:d.date,at:t,amt:+db.set.fine||300,reason:'ওয়াশরুম পরিষ্কার করেননি ('+d.place+', '+d.date+')'});ch=1}});const n=db.fines.length;db.fines=db.fines.filter(f=>!f.dutyId||db.duty.some(d=>d.id==f.dutyId&&!d.done));if(db.fines.length!=n)ch=1;if(fnSync())ch=1;if(ch)save()}
function fnSync(){db.notices=db.notices||[];const t=today(),from=addDays(t,-2),fat=f=>f.at||addDays(f.date,1),on=db.set.fnOn!==0,L=on?db.fines.filter(f=>f.dutyId&&fat(f)>=from).sort((a,b)=>a.date<b.date?1:-1):[],old=db.notices.findIndex(n=>n.id==db.fnNoticeId||n.auto=='fine');
if(!L.length){if(old>=0){db.notices.splice(old,1);return 1}return 0}
const text='নিচের স্টুডেন্টরা নির্ধারিত দিনে ওয়াশরুম পরিষ্কার করেননি, তাই জরিমানা ধার্য হয়েছে:\n\n'+L.map(f=>'• '+sname(f.sid)+' — '+(((db.duty.find(d=>d.id==f.dutyId)||{}).place)||'ওয়াশরুম')+' ('+bnD(f.date)+') — '+tk(f.amt)).join('\n')+'\n\nজরিমানা সংশ্লিষ্ট মাসের বিলে যোগ হবে। পরিষ্কার করে থাকলে ম্যানেজারকে জানান।';
const ats=L.map(fat).sort(),st=ats[0],en=addDays(ats[ats.length-1],2),o={kind:'c',title:'⚠ ওয়াশরুম পরিষ্কার না করার জরিমানা',text,start:st,days:3,end:en,reopen:addDays(en,1),imp:'u',auto:'fine',by:'অটো সিস্টেম'};
if(old>=0){const n=db.notices[old];if(n.text==text&&n.start==st&&n.end==en)return 0;Object.assign(n,o);db.fnNoticeId=n.id;return 1}
o.id=uid();o.created=t;db.notices.push(o);db.fnNoticeId=o.id;return 1}
function fnToggle(){db.set.fnOn=db.set.fnOn===0?1:0;autoFines();save();go('duty');toast(db.set.fnOn===0?'অটো নোটিস বন্ধ':'অটো নোটিস চালু')}
function waiveFine(id){const f=db.fines.find(x=>x.id==id);if(!f||!confirm('এই জরিমানা মওকুফ করবেন?'))return;if(f.dutyId){db.waived=db.waived||[];db.waived.push(f.dutyId)}db.fines=db.fines.filter(x=>x.id!=id);save();go('duty');toast('জরিমানা মওকুফ হয়েছে')}
function catItems(s,m){return(db.billCats||[]).filter(c=>!c.sys&&c.on!==false&&(!c.from||m>=c.from)&&(c.freq=='once'?mon(s.joined||m)==m:true)&&(c.applies=='room'?!!room(s.room):c.applies=='meal'?s.mealSys!='without':true)).map(c=>({cat:c.id,name:c.name,amt:+c.amt}))}
function bill(s,m){const pp=db.pays.filter(p=>p.sid==s.id&&p.month==m),paid=pp.reduce((a,p)=>a+ +p.amt,0),disc=pp.reduce((a,p)=>a+(+p.disc||0),0);
if((db.cancel||[]).some(c=>c.sid==s.id&&c.month==m))return{rent:0,meal:0,din:0,extra:0,items:[],total:0,paid,disc:0,due:-paid,cancelled:1};
const g=db.gen&&db.gen[m]&&db.gen[m][s.id],P=g||liveParts(s,m),items=(g?(g.items||[]):catItems(s,m)).concat(fineItems(s,m)),extra=items.reduce((a,i)=>a+ +i.amt,0),total=P.rent+P.meal+P.din+extra;
return{fixed:s.mealSys=='without',rent:P.rent,meal:P.meal,din:P.din,extra,items,total,paid,disc,due:Math.abs(total-paid-disc)<0.5?0:total-paid-disc,gen:!!g}}
function genBill(s,m){db.gen=db.gen||{};(db.gen[m]=db.gen[m]||{})[s.id]={...liveParts(s,m),items:catItems(s,m),at:today()}}
/* modal form */
function form(title,fields,cb,vals={}){$('box').innerHTML=`<h3>${title}</h3><form id="f">${fields.map(f=>`<label>${f[1]}</label>`+(f[2]=='select'?`<select name="${f[0]}">${f[3].map(o=>`<option value="${o[0]}" ${vals[f[0]]==o[0]?'selected':''}>${o[1]}</option>`).join('')}</select>`:`<input name="${f[0]}" type="${f[2]||'text'}" value="${vals[f[0]]??''}" required>`)).join('')}<div class="row" style="margin-top:14px"><button>সংরক্ষণ</button><button type="button" class="s" onclick="closeM()">বাতিল</button></div></form>`;
$('modal').classList.add('on');$('f').onsubmit=e=>{e.preventDefault();cb(Object.fromEntries(new FormData(e.target)));closeM();save();go(cur)}}
const closeM=()=>{$('modal').classList.remove('on');$('box').className='';$('box').style.maxWidth=''};$('modal').onclick=e=>{if(e.target.id=='modal')closeM()};
const roomOpts=()=>db.rooms.map(r=>[r.id,`${r.h=='girls'?'মেয়েদের':'ছেলেদের'} - রুম ${r.no} (${occ(r.id)}/${r.beds})`]),stuOpts=()=>db.students.map(s=>[s.id,s.name]);
/* views */
const V={};
V.dash=()=>{const m=mon(today()),beds=db.rooms.reduce((a,r)=>a+ +r.beds,0),n=db.students.filter(s=>s.room).length,td=db.meals[today()]||{};
let tm=0;for(const k in td)tm+=td[k].filter(Boolean).length;const inc=db.pays.filter(p=>p.month==m).reduce((a,p)=>a+ +p.amt,0),ex=db.exp.filter(e=>e.date.startsWith(m)).reduce((a,e)=>a+ +e.amt,0);
const due=db.students.reduce((a,s)=>a+Math.max(0,bill(s,m).due),0),nw=db.students.filter(s=>mon(s.joined)==m).length;
const l7=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5).toISOString().slice(0,10),x=db.meals[d]||{};let c=0;for(const k in x)c+=x[k].filter(Boolean).length;return[d.slice(5),c]}),mx=Math.max(1,...l7.map(a=>a[1]));
const dt=db.duty.filter(d=>d.date==today());
return`${ntBanner()}<div class="grid">${[['মোট বেড',beds],['ভর্তি বেড',n+` (${beds?Math.round(n/beds*100):0}%)`],['খালি বেড',beds-n],['এই মাসে নতুন ভর্তি',nw],['আজকের মিল',tm],['এই মাসের আয়',tk(inc)],['এই মাসের খরচ',tk(ex)],['মোট বকেয়া',tk(due)]].map(a=>`<div class="card st"><small>${a[0]}</small><b>${a[1]}</b></div>`).join('')}</div>
<div class="card"><b>হোস্টেল অনুযায়ী সারসংক্ষেপ</b><div class="wrap"><table><tr><th>হোস্টেল</th><th>রুম</th><th>বেড</th><th>ভর্তি</th><th>খালি</th><th>ছাত্র/ছাত্রী</th><th>চাকরিজীবী</th></tr>${['boys','girls'].map(h=>{const rs=db.rooms.filter(r=>r.h==h),b=rs.reduce((a,r)=>a+ +r.beds,0),ss=db.students.filter(s=>(room(s.room)||{}).h==h);return`<tr><td><b>${HL[h]}</b></td><td>${rs.length}</td><td>${b}</td><td>${ss.length}</td><td>${b-ss.length}</td><td>${ss.filter(s=>s.type=='student').length}</td><td>${ss.filter(s=>s.type=='job').length}</td></tr>`}).join('')}</table></div></div>
<div class="two"><div class="card"><b>গত ৭ দিনের মিল</b><div class="bars" style="margin-top:12px">${l7.map(a=>`<div><i style="height:${a[1]/mx*100}px"></i>${a[1]}<br>${a[0]}</div>`).join('')}</div></div>
<div class="card"><b>আজকের মেনু (${days[new Date().getDay()]})</b>${(m=>`<p style="margin-top:10px">🌅 সকাল: ${m.b}</p><p>☀️ দুপুর: ${m.l}</p><p>🌙 রাত: ${m.d}</p>`)(db.menu[new Date().getDay()])}<hr style="border:0;border-top:1px solid var(--b);margin:12px 0"><b>আজকের ওয়াশরুম ডিউটি</b>${dt.length?dt.map(d=>`<p>🚿 ${d.place}: ${sname(d.sid)} ${d.done?'✅':'⏳'}</p>`).join(''):'<p style="color:var(--m)">কোনো ডিউটি নেই</p>'}</div></div>
<div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><div><b>🏠 রুম তৈরি করুন</b><p style="color:var(--m);margin:4px 0 0;font-size:13px">হোস্টেল বেছে রুম নম্বর, বেড সংখ্যা ও ভাড়া দিয়ে নতুন রুম যোগ করুন — মোট রুম এখন ${db.rooms.length}টি</p></div><div class="row" style="margin:0"><button onclick="addR()" style="font-size:16px;padding:12px 22px">+ নতুন রুম তৈরি করুন</button><button class="s keep" onclick="go('rooms')">রুম ম্যাপ দেখুন</button></div></div><div id="finbox">${finHtml()}</div><div class="yr" id="yrbox">${yrHtml()}<div id="yrtip"></div></div>`};
V.students=()=>{const q=(V.q||'').toLowerCase();return`<div class="card"><div class="row"><input placeholder="🔍 আইডি/নাম/ফোন/রুম খুঁজুন" value="${V.q||''}" oninput="V.q=this.value;go('students')" id="sq">${fsel('fh',HF)}${fsel('ft',TF)}<button onclick="addS()">+ নতুন স্টুডেন্ট ভর্তি</button><button class="s keep" onclick="go('slist')">👁 স্টুডেন্ট ভিউ লিস্ট</button></div><div class="wrap"><table><tr><th>আইডি</th><th>নাম</th><th>ছাত্র/ছাত্রী</th><th>পেশা</th><th>ফোন</th><th>হোস্টেল/রুম</th><th>পেমেন্ট</th><th>মিল সিস্টেম</th><th>মিল জামানত</th><th>ফিক্সড টাকা</th><th></th></tr>${db.students.filter(s=>filt(s)&&(s.sid+' '+s.name+s.phone+rno(s.room)).toLowerCase().includes(q)).map(s=>`<tr><td><b>${s.sid||'—'}</b></td><td>${s.name}</td><td><span class="tag ${s.g=='f'?'r':''}">${s.g=='f'?'ছাত্রী':'ছাত্র'}</span></td><td><span class="tag ${s.type=='job'?'y':'g'}">${TL[s.type]}</span></td><td>${s.phone}</td><td>${hTag(s.room)}</td><td>${PS[s.paySys]||'মাসিক'}</td><td>${s.mealSys=='without'?'ফিক্সড':'মিল'}</td><td>${tk(s.mealDep)}</td><td>${s.mealSys=='without'?tk(s.fixAmt||0):'—'}</td><td><button class="xs s" onclick="editS('${s.id}')">এডিট</button> <button class="xs s" onclick="deactS('${s.id}')">ডিএক্টিভ</button> <button class="xs d" onclick="delS('${s.id}')">মুছুন</button></td></tr>`).join('')||'<tr><td colspan=11>কোনো স্টুডেন্ট নেই</td></tr>'}</table></div></div>`};
const DER=['slist','inactive','blank','transfer','bview','regen','bcancel','bcat'],GA=['students','blank'],GB=['slist','inactive','transfer'],GC=['billing','bview','regen','bcancel','bcat'],GM={A:GA,B:GB,C:GC};let NAVOK=[];
function gOpen(k){return V.og===k}
function tgG(k){V.og=V.og===k?null:k;$('nav').innerHTML=navHtml(NAVOK,cur)}
function navHtml(ok,p){const has=k=>!!ok.find(o=>o[0]==k),ed=lvl('students')=='edit';
const grp=(k,t,items)=>{const it=items.filter(x=>x[3]);if(!it.length)return'';const o=gOpen(k),act=GM[k].includes(p);
return`<div class="gh ${act?'on':''}" onclick="tgG('${k}')"><span>${t}</span><span>${o?'▾':'▸'}</span></div>`+(o?`<div class="sub">${it.map(x=>`<a class="${x[0]==p||(x[0]=='n'&&p=='students')?'on':''}" onclick="${x[2]}">${x[1]}</a>`).join('')}</div>`:'')};
const G=grp('A','এডমিশন ম্যানেজমেন্ট',[['n','নতুন স্টুডেন্ট ভর্তি',"go('students');addS()",ed],['blank','ব্ল্যাঙ্ক স্টুডেন্ট ভর্তি ফরম',"go('blank')",has('blank')]])+grp('B','স্টুডেন্ট ভর্তি ডিটেইল',[['slist','স্টুডেন্ট লিস্ট ভিউ',"go('slist')",has('slist')],['inactive','স্টুডেন্ট ডিএক্টিভ বা ডিলেট করা',"go('inactive')",has('inactive')],['transfer','রুম ট্রান্সফার',"go('transfer')",has('transfer')]]);
const C=grp('C','বিল ও পেমেন্ট',[['billing','স্টুডেন্ট বিল আদায়',"go('billing')",has('billing')],['bview','স্টুডেন্ট বিল আদায় ভিউ',"go('bview')",has('bview')],['regen','রিজেনারেট স্টুডেন্ট বিল',"go('regen')",has('regen')],['bcancel','স্টুডেন্ট বিল কেনসেল',"go('bcancel')",has('bcancel')],['bcat','স্টুডেন্ট বিল ক্যাটাগরি',"go('bcat')",has('bcat')]]);
const T=ok.filter(a=>!DER.includes(a[0])&&a[0]!='students'&&a[0]!='billing'),an=['meals','rooms','dash'].find(k=>T.find(a=>a[0]==k));
return(has('dash')?'':G)+(an?'':C)+T.map(a=>`<a class="${a[0]==p?'on':''}" onclick="go('${a[0]}')">${a[1]}</a>`+(a[0]=='dash'?G:'')+(a[0]==an?C:'')).join('')}
function deactS(id){const s=stu(id);if(!s)return;let due=0,c=mon(s.joined||today());const cm=mon(today());for(let i=0;c<=cm&&i<120;i++){due+=Math.max(0,bill(s,c).due);c=nextM(c)}
if(!confirm(s.name+' ('+s.sid+') কে ডিএক্টিভ করবেন?\n'+(room(s.room)?'রুমের সিট খালি হবে।\n':'')+'এখন পর্যন্ত বকেয়া: '+tk(due)))return;
db.inactive.push({...s,leftDate:today(),dueAtLeave:due});db.students=db.students.filter(x=>x.id!=id);save();go(cur);toast('ডিএক্টিভ করা হয়েছে')}
function actS(id){const i=db.inactive.findIndex(s=>s.id==id);if(i<0)return;const s={...db.inactive[i]};delete s.leftDate;delete s.dueAtLeave;let need=false;
if(s.room&&(!room(s.room)||occ(s.room)>=room(s.room).beds)){s.room='';need=s.stay!='dining'}
db.inactive.splice(i,1);db.students.push(s);save();go(cur);if(need){toast('আগের রুমে সিট খালি নেই — নতুন রুম বেছে নিন');editS(s.id)}else toast('আবার অ্যাক্টিভ করা হয়েছে')}
function delI(id){if(confirm('চিরতরে মুছে ফেলবেন?')){db.inactive=db.inactive.filter(s=>s.id!=id);save();go('inactive')}}
function inCalc(raw){const q=raw.trim().toLowerCase();
if(/[^\x00-\x7F]/.test(raw))return{warn:1,msg:'⚠ ইংরেজিতে লিখুন — Student ID, Phone বা Name ইংরেজি অক্ষর/সংখ্যায় সার্চ করতে হবে।',html:''};
const m=s=>!q||(s.sid||'').toLowerCase().includes(q)||(s.name||'').toLowerCase().includes(q)||String(s.phone||'').includes(q),A=db.students.filter(m),I=db.inactive.filter(m);
return{warn:0,msg:(q?'"'+esc(raw.trim())+'" — ':'')+A.length+' জন সক্রিয়, '+I.length+' জন ডিএক্টিভ',html:`<h4 style="margin:14px 0 6px">✅ সক্রিয় স্টুডেন্ট (${A.length})</h4><table><tr><th>Student ID</th><th>Name</th><th>Phone</th><th>হোস্টেল/রুম</th><th></th></tr>${A.map(s=>`<tr><td><b>${s.sid||'—'}</b></td><td>${s.name}</td><td>${s.phone}</td><td>${hTag(s.room)}</td><td><button class="xs s" onclick="deactS('${s.id}')">ডিএক্টিভ করুন</button> <button class="xs d" onclick="delS('${s.id}')">ডিলেট</button></td></tr>`).join('')||'<tr><td colspan="5">কোনো সক্রিয় স্টুডেন্ট নেই</td></tr>'}</table>
<h4 style="margin:22px 0 6px">⛔ ডিএক্টিভ স্টুডেন্ট (${I.length})</h4><table><tr><th>Student ID</th><th>Name</th><th>Phone</th><th>আগের রুম</th><th>ডিএক্টিভের তারিখ</th><th>ডিএক্টিভের সময় বকেয়া</th><th></th></tr>${I.map(s=>`<tr><td><b>${s.sid||'—'}</b></td><td>${s.name}</td><td>${s.phone}</td><td>${rno(s.room)}</td><td>${s.leftDate||'—'}</td><td class="${s.dueAtLeave>0?'due':''}">${tk(s.dueAtLeave||0)}</td><td><button class="xs g" onclick="actS('${s.id}')">♻ অ্যাক্টিভ করুন</button> <button class="xs d" onclick="delI('${s.id}')">ডিলেট</button></td></tr>`).join('')||'<tr><td colspan="7">কোনো ডিএক্টিভ স্টুডেন্ট নেই</td></tr>'}</table>`}}
function inRender(){const v=$('iq').value,r=inCalc(v);V.iq=v;const m=$('imsg');m.style.color=r.warn?'var(--r)':'var(--m)';m.innerHTML=r.msg;$('ires').innerHTML=r.html}
V.inactive=()=>{const raw=V.iq||'',r=inCalc(raw);return`<div class="card"><div class="row"><b style="flex:1;font-size:18px">⛔ স্টুডেন্ট ডিএক্টিভ বা ডিলেট করা</b></div><p style="color:var(--m);font-size:13px;margin:0 0 10px">সক্রিয় স্টুডেন্টকে "ডিএক্টিভ করুন" চাপলে নিচের ডিএক্টিভ তালিকায় যায় ও রুমের সিট খালি হয়। "ডিলেট" চাপলে তথ্য মুছে যায়।</p><div class="row"><input id="iq" class="menu-in" style="flex:1;min-width:220px" placeholder="Search: Student ID / Phone / Name (English)" autocomplete="off" value="${esc(raw)}" oninput="inRender()" onkeydown="if(event.key=='Enter')inRender()"><button class="keep" onclick="inRender()">🔍 Search</button><button class="s keep" onclick="$('iq').value='';inRender()">✕ Clear</button></div><p id="imsg" style="margin:0 0 8px;font-size:13px;color:${r.warn?'var(--r)':'var(--m)'}">${r.msg}</p><div class="wrap" id="ires">${r.html}</div></div>`};
V.blank=()=>{const L=(l,w)=>`<div style="display:flex;gap:8px;align-items:flex-end;margin:20px 0"><span style="white-space:nowrap">${l} :</span><span style="flex:1;border-bottom:1px solid #333;min-width:${w||100}px;height:20px"></span></div>`,C=(l,o)=>`<div style="margin:20px 0">${l} : ${o.map(x=>`<span style="margin-right:18px;white-space:nowrap">☐ ${x}</span>`).join('')}</div>`,two=(a,b)=>`<div style="display:grid;grid-template-columns:1fr 1fr;gap:0 26px">${a}${b}</div>`;
return`<div class="row noprint"><b style="flex:1">📄 ব্ল্যাঙ্ক স্টুডেন্ট ভর্তি ফরম</b><button class="keep" onclick="print()">🖨 প্রিন্ট করুন</button></div><div class="card" style="background:#fff;color:#111;max-width:780px;margin:0 auto;padding:30px 34px"><h2 style="text-align:center;margin:0 0 2px">হোস্টেল ও মেস — স্টুডেন্ট ভর্তি ফরম</h2><p style="text-align:center;margin:0 0 6px;color:#555;font-size:13px">(নাম ও ফোন ইংরেজিতে লিখুন)</p>
${two(L('Student ID',90),L('ভর্তির তারিখ',90))}${L('নাম (English)',300)}${L('ফোন নম্বর (English)',300)}${C('থাকার ধরন',['রুম (সিটসহ)','শুধু ডাইনিং'])}${two(L('রুম নম্বর',90),L('সিট নম্বর',90))}${C('পেমেন্ট সিস্টেম',['মাসিক','অগ্রিম','মাস শেষে'])}${C('মিল সিস্টেম',['মিল (প্রতি বেলা হিসাবে)','ফিক্সড (নির্দিষ্ট টাকা)'])}${L('ডাইনিং ভাড়া ৳ / মাস (ডাইনিং সিটে ৳'+db.set.dseat+')',120)}${two(L('মিল জামানত ৳ (মিল হলে)',90),L('ফিক্সড টাকা ৳ / মাস (ফিক্সড হলে)',90))}
<div style="display:flex;justify-content:space-between;margin-top:64px"><span style="border-top:1px solid #333;padding-top:4px;min-width:190px;text-align:center">স্টুডেন্টের স্বাক্ষর</span><span style="border-top:1px solid #333;padding-top:4px;min-width:190px;text-align:center">ম্যানেজারের স্বাক্ষর</span></div></div>`};
const rl=id=>{const r=room(id);return r?(r.h=='girls'?'মেয়েদের':'ছেলেদের')+' · রুম '+r.no:'রুম নেই (ডাইনিং)'};
function trOpts(){const q=($('trq')?$('trq').value:'').trim().toLowerCase(),sel=V.trs;const L=db.students.filter(s=>!q||(s.sid||'').toLowerCase().includes(q)||(s.name||'').toLowerCase().includes(q)||String(s.phone||'').includes(q));return L.map(s=>`<option value="${s.id}" ${s.id==sel?'selected':''}>${s.sid} — ${s.name}</option>`).join('')||'<option value="">কোনো স্টুডেন্ট নেই</option>'}
function trPick(){const e=$('trs');V.trs=e.value;go('transfer')}
function doTr(){const s=stu($('trs').value),r=room($('trr').value);if(!s||!r)return toast('স্টুডেন্ট ও নতুন রুম বেছে নিন');
if((r.h=='girls')!=(s.g=='f')&&!confirm('এই রুম '+(r.h=='girls'?'মেয়েদের':'ছেলেদের')+' হোস্টেলের, কিন্তু স্টুডেন্ট '+(s.g=='f'?'ছাত্রী':'ছাত্র')+'। তবুও ট্রান্সফার করবেন?'))return;
(db.transfers=db.transfers||[]).push({id:uid(),sid:s.id,from:s.room||'',to:r.id,date:$('trd').value||today()});s.room=r.id;s.stay='room';save();go('transfer');toast('রুম ট্রান্সফার হয়েছে')}
V.transfer=()=>{const ss=db.students,s=stu(V.trs)||ss[0];if(s)V.trs=s.id;
const ro=db.rooms.filter(r=>(!s||r.id!=s.room)&&occ(r.id)<r.beds).map(r=>`<option value="${r.id}">${rl(r.id)} · ${r.beds} সিটের (${occ(r.id)}/${r.beds} ভর্তি) — ${tk(r.rent)}</option>`).join('')||'<option value="">কোনো খালি সিট নেই</option>';
const T=(db.transfers||[]).slice().reverse();
return`<div class="card"><b style="font-size:18px">🔁 রুম ট্রান্সফার</b><p style="color:var(--m);font-size:13px;margin:4px 0 12px">স্টুডেন্ট বেছে নতুন রুমে সরান। শুধু ডাইনিংয়ের স্টুডেন্টকেও রুম দেওয়া যায়।</p>
<div class="fg"><div><label>স্টুডেন্ট খুঁজুন (ID / নাম / ফোন — English)</label><input id="trq" class="menu-in" autocomplete="off" oninput="if(/[^\\x00-\\x7F]/.test(this.value)){toast('ইংরেজিতে লিখুন');return}$('trs').innerHTML=trOpts()"></div>
<div><label>স্টুডেন্ট</label><select id="trs" onchange="trPick()">${trOpts()}</select></div>
<div><label>বর্তমান রুম</label><input disabled value="${s?rl(s.room):'—'}"></div>
<div><label>নতুন রুম</label><select id="trr">${ro}</select></div>
<div><label>ট্রান্সফারের তারিখ</label><input type="date" id="trd" value="${today()}"></div></div>
<div class="row" style="margin-top:14px"><button onclick="doTr()">🔁 ট্রান্সফার করুন</button></div></div>
<div class="card"><b>ট্রান্সফার ইতিহাস</b><div class="wrap"><table><tr><th>তারিখ</th><th>Student</th><th>আগের রুম</th><th>নতুন রুম</th></tr>${T.map(t=>`<tr><td>${t.date}</td><td>${(stu(t.sid)||{}).sid||''} ${sname(t.sid)}</td><td>${rl(t.from)}</td><td>${rl(t.to)}</td></tr>`).join('')||'<tr><td colspan="4">এখনো কোনো ট্রান্সফার হয়নি</td></tr>'}</table></div></div>`};
const METH={cash:'নগদ',bkash:'bKash',nagad:'Nagad',bank:'ব্যাংক'};
function delPay(id){if(confirm('এই পেমেন্ট মুছে ফেলবেন?')){db.pays=db.pays.filter(p=>p.id!=id);save();go(cur)}}
function bvCalc(raw,m){const q=raw.trim().toLowerCase();
if(/[^\x00-\x7F]/.test(raw))return{warn:1,msg:'⚠ ইংরেজিতে লিখুন — Student ID, Phone বা Name ইংরেজি অক্ষর/সংখ্যায় সার্চ করতে হবে।',html:''};
const L=db.students.filter(s=>!q||(s.sid||'').toLowerCase().includes(q)||(s.name||'').toLowerCase().includes(q)||String(s.phone||'').includes(q)),R=L.map(s=>({s,b:bill(s,m)})),T=R.reduce((a,r)=>({t:a.t+r.b.total,p:a.p+r.b.paid,d:a.d+Math.max(0,r.b.due)}),{t:0,p:0,d:0}),ids=new Set(L.map(s=>s.id)),P=db.pays.filter(p=>p.month==m&&(!q||ids.has(p.sid))).sort((x,y)=>(y.date||'').localeCompare(x.date||'')),pct=T.t?Math.round(T.p*100/T.t):0;
const bx=(l,v,x)=>`<div class="card st"><small>${l}</small><b${x?' style="color:var(--r)"':''}>${v}</b></div>`,tg=r=>r.b.cancelled?'<span class="tag">বিল বাতিল</span>':r.b.total>0&&r.b.due<=0?'<span class="tag g">পরিশোধিত</span>':r.b.paid>0?'<span class="tag y">আংশিক</span>':'<span class="tag r">বাকি</span>';
return{warn:0,msg:(q?'"'+esc(raw.trim())+'" — ':'')+L.length+' জন · '+P.length+'টি পেমেন্ট',html:`<div class="grid">${bx('মোট বিল',tk(T.t))}${bx('মোট আদায়',tk(T.p))}${bx('বাকি',tk(T.d),T.d>0)}${bx('আদায়ের হার',pct+'%')}</div>
<h4 style="margin:6px 0">📋 স্টুডেন্ট অনুযায়ী অবস্থা</h4><table><tr><th>Student ID</th><th>Name</th><th>মোট বিল</th><th>আদায়</th><th>বাকি</th><th>অবস্থা</th></tr>${R.map(r=>`<tr><td><b>${r.s.sid}</b></td><td>${r.s.name}</td><td>${tk(r.b.total)}</td><td>${tk(r.b.paid)}</td><td>${r.b.due>0?tk(r.b.due):'—'}</td><td>${tg(r)}</td></tr>`).join('')||'<tr><td colspan="6">কোনো স্টুডেন্ট নেই</td></tr>'}</table>
<h4 style="margin:20px 0 6px">💵 আদায়ের তালিকা (${m})</h4><table><tr><th>তারিখ</th><th>Student ID</th><th>Name</th><th>মাধ্যম</th><th>ধরন</th><th>পরিমাণ</th><th class="noprint"></th></tr>${P.map(p=>`<tr><td>${p.date}</td><td>${(stu(p.sid)||{}).sid||''}</td><td>${sname(p.sid)}</td><td>${METH[p.method]||'নগদ'}</td><td>${PT[p.type]||'—'}</td><td><b>${tk(p.amt)}</b>${p.disc>0?` <small style="color:var(--m)">(ছাড় ${tk(p.disc)})</small>`:''}</td><td class="noprint" style="white-space:nowrap"><button class="xs g keep" onclick="showReceipt('${p.txn}')">🧾 রিসিট</button></td></tr>`).join('')||'<tr><td colspan="7">এই মাসে কোনো আদায় নেই</td></tr>'}<tr style="background:var(--bg)"><td colspan="5"><b>মোট আদায়</b></td><td colspan="2"><b>${tk(P.reduce((a,p)=>a+ +p.amt,0))}</b></td></tr></table>`}}
function bvRender(){const r=bvCalc($('bvq').value,V.bvm||mon(today()));V.bvs=$('bvq').value;const m=$('bvmsg');m.style.color=r.warn?'var(--r)':'var(--m)';m.innerHTML=r.msg;$('bvres').innerHTML=r.html}
function bvCsv(){const m=V.bvm||mon(today());let t='Date,StudentID,Name,Month,Method,Amount\n'+db.pays.filter(p=>p.month==m).map(p=>[p.date,(stu(p.sid)||{}).sid||'',sname(p.sid),p.month,p.method||'cash',p.amt].join(',')).join('\n');dl(t,'collection-'+m+'.csv','text/csv')}
V.bview=()=>{const m=V.bvm||mon(today()),raw=V.bvs||'',r=bvCalc(raw,m);return`<div class="card"><div class="row"><b style="flex:1;font-size:18px">📑 স্টুডেন্ট বিল আদায় ভিউ</b><input type="month" class="menu-in" value="${m}" style="width:auto" onchange="V.bvm=this.value;go('bview')"><button class="s keep noprint" onclick="print()">🖨 প্রিন্ট</button><button class="s keep noprint" onclick="bvCsv()">⬇ CSV</button></div><div class="row"><input id="bvq" class="menu-in" style="flex:1;min-width:220px" placeholder="Search: Student ID / Phone / Name (English)" autocomplete="off" value="${esc(raw)}" oninput="bvRender()" onkeydown="if(event.key=='Enter')bvRender()"><button class="keep" onclick="bvRender()">🔍 Search</button><button class="s keep" onclick="$('bvq').value='';bvRender()">✕ Clear</button></div><p id="bvmsg" style="margin:0 0 10px;font-size:13px;color:${r.warn?'var(--r)':'var(--m)'}">${r.msg}</p><div class="wrap" id="bvres">${r.html}</div></div>`};
function doRegen(){const m=V.rgm||mon(today()),ids=[...document.querySelectorAll('.rgc:checked')].map(e=>e.value);if(!ids.length)return toast('কমপক্ষে একজন স্টুডেন্ট বেছে নিন');
if(!confirm(ids.length+' জনের '+m+' মাসের বিল রিজেনারেট করবেন?\nচলতি রুম ভাড়া, ডাইনিং, মিল খরচ ও সক্রিয় ক্যাটাগরি দিয়ে নতুন বিল তৈরি হবে। জমা পেমেন্ট অপরিবর্তিত থাকবে।'))return;
ids.forEach(id=>{const s=stu(id);if(s)genBill(s,m)});save();go('regen');toast(ids.length+' জনের বিল রিজেনারেট হয়েছে')}
function unGen(id){const m=V.rgm||mon(today());if(db.gen[m])delete db.gen[m][id];save();go('regen')}
V.regen=()=>{const m=V.rgm||mon(today()),cs=(db.billCats||[]).filter(c=>!c.sys&&c.on!==false);
return`<div class="card"><div class="row"><b style="flex:1;font-size:18px">🔄 রিজেনারেট স্টুডেন্ট বিল</b><input type="month" class="menu-in" value="${m}" style="width:auto" onchange="V.rgm=this.value;go('regen')"></div>
<p style="color:var(--m);font-size:13px;margin:0 0 10px">রিজেনারেট করলে ওই মাসের বিল এখনকার রুম ভাড়া, ডাইনিং চার্জ, মিল খরচ ও সক্রিয় ক্যাটাগরি (${cs.length?cs.map(c=>esc(c.name)+' '+tk(c.amt)).join(', '):'কোনো অতিরিক্ত ক্যাটাগরি নেই'}) দিয়ে নতুন করে তৈরি হয়ে স্থির হয়ে যায়। জেনারেটের পর মিল বা রেট বদলালে আবার রিজেনারেট করতে হবে। জমা পেমেন্ট অপরিবর্তিত থাকে।</p>
<div class="wrap"><table><tr><th><input type="checkbox" checked onchange="document.querySelectorAll('.rgc').forEach(e=>e.checked=this.checked)"></th><th>Student ID</th><th>Name</th><th>বর্তমান বিল</th><th>অবস্থা</th><th></th></tr>${db.students.map(s=>{const b=bill(s,m);return`<tr><td><input type="checkbox" class="rgc" value="${s.id}" checked></td><td><b>${s.sid}</b></td><td>${s.name}</td><td>${tk(b.total)}</td><td>${b.cancelled?'<span class="tag">বিল বাতিল</span>':b.gen?'<span class="tag g">জেনারেটেড ('+db.gen[m][s.id].at+')</span>':'<span class="tag y">লাইভ</span>'}</td><td>${b.gen?`<button class="xs s" onclick="unGen('${s.id}')">লাইভে ফেরান</button>`:''}</td></tr>`}).join('')||'<tr><td colspan="6">কোনো স্টুডেন্ট নেই</td></tr>'}</table></div>
<div class="row" style="margin-top:14px"><button onclick="doRegen()">🔄 নির্বাচিতদের বিল রিজেনারেট করুন</button></div></div>`};
function bcOpts(){const q=($('bcq')?$('bcq').value:'').trim().toLowerCase();return db.students.filter(s=>!q||(s.sid||'').toLowerCase().includes(q)||(s.name||'').toLowerCase().includes(q)||String(s.phone||'').includes(q)).map(s=>`<option value="${s.id}">${s.sid} — ${s.name}</option>`).join('')||'<option value="">কোনো স্টুডেন্ট নেই</option>'}
function doCancel(){const s=stu($('bcs').value),m=$('bcmo').value;if(!s||!m)return toast('স্টুডেন্ট ও মাস বেছে নিন');
if(db.cancel.some(c=>c.sid==s.id&&c.month==m))return toast('এই মাসের বিল আগেই বাতিল করা আছে');const b=bill(s,m);
if(!confirm(s.name+'-এর '+m+' মাসের বিল (৳'+Math.round(b.total)+') বাতিল করবেন?'+(b.paid>0?'\nএই মাসে ৳'+Math.round(b.paid)+' জমা আছে, তা থেকে যাবে।':'')))return;
db.cancel.push({id:uid(),sid:s.id,month:m,reason:$('bcr').value.trim(),date:today(),amt:Math.round(b.total)});save();go('bcancel');toast('বিল বাতিল হয়েছে')}
function restoreCancel(id){db.cancel=db.cancel.filter(c=>c.id!=id);save();go('bcancel');toast('বিল আবার চালু হয়েছে')}
V.bcancel=()=>{const C=db.cancel.slice().reverse();return`<div class="card"><b style="font-size:18px">🚫 স্টুডেন্ট বিল কেনসেল</b><p style="color:var(--m);font-size:13px;margin:4px 0 12px">কোনো মাসে স্টুডেন্টের বিল দরকার না হলে (যেমন ছুটি) বাতিল করুন — সেই মাসে বিল ও বকেয়া ০ ধরা হয়।</p>
<div class="fg"><div><label>স্টুডেন্ট খুঁজুন (ID / নাম / ফোন — English)</label><input id="bcq" class="menu-in" autocomplete="off" oninput="if(/[^\\x00-\\x7F]/.test(this.value)){toast('ইংরেজিতে লিখুন');return}$('bcs').innerHTML=bcOpts()"></div><div><label>স্টুডেন্ট</label><select id="bcs">${bcOpts()}</select></div><div><label>কোন মাসের বিল</label><input type="month" id="bcmo" value="${mon(today())}"></div><div><label>কারণ (ঐচ্ছিক)</label><input id="bcr" placeholder="যেমন: ছুটিতে ছিল"></div></div>
<div class="row" style="margin-top:14px"><button onclick="doCancel()">🚫 বিল কেনসেল করুন</button></div></div>
<div class="card"><b>বাতিল বিলের তালিকা</b><div class="wrap"><table><tr><th>তারিখ</th><th>Student</th><th>মাস</th><th>বাতিল বিল</th><th>কারণ</th><th></th></tr>${C.map(c=>`<tr><td>${c.date}</td><td>${(stu(c.sid)||{}).sid||''} ${sname(c.sid)}</td><td>${c.month}</td><td>${tk(c.amt)}</td><td>${esc(c.reason||'—')}</td><td><button class="xs g" onclick="restoreCancel('${c.id}')">↩ রিস্টোর</button></td></tr>`).join('')||'<tr><td colspan="6">কোনো বাতিল বিল নেই</td></tr>'}</table></div></div>`};
const APPL={all:'সব স্টুডেন্ট',room:'শুধু রুমের স্টুডেন্ট',meal:'শুধু মিল সিস্টেমের স্টুডেন্ট'};
function catForm(id){const c=id?db.billCats.find(x=>x.id==id):null;form(c?'ক্যাটাগরি এডিট':'নতুন বিল ক্যাটাগরি',[['name','ক্যাটাগরির নাম (যেমন: সার্ভিস চার্জ)'],['amt','পরিমাণ (৳)','number'],['applies','প্রযোজ্য','select',Object.entries(APPL)],['freq','কতবার ধরা হবে','select',[['monthly','প্রতি মাসে'],['once','শুধু ভর্তির মাসে (একবার)']]],['from','কোন মাস থেকে শুরু','month']],v=>{const d={name:v.name.trim(),amt:+v.amt,applies:v.applies,freq:v.freq,from:v.from};if(c)Object.assign(c,d);else db.billCats.push({id:uid(),on:true,...d});toast('ক্যাটাগরি সংরক্ষণ হয়েছে')},c?{name:c.name,amt:c.amt,applies:c.applies,freq:c.freq||'monthly',from:c.from||mon(today())}:{applies:'all',freq:'monthly',from:mon(today())})}
function catTog(id){const c=db.billCats.find(x=>x.id==id);c.on=c.on===false;save();go('bcat')}
function catDel(id){if(confirm('এই ক্যাটাগরি মুছবেন? আগে জেনারেট হওয়া বিলে কোনো পরিবর্তন হবে না।')){db.billCats=db.billCats.filter(c=>c.id!=id);save();go('bcat')}}
V.bcat=()=>{const cu=db.billCats.filter(c=>!c.sys);return`<div class="card"><div class="row"><b style="flex:1;font-size:18px">🏷 স্টুডেন্ট বিল ক্যাটাগরি</b><button onclick="catForm()">+ নতুন ক্যাটাগরি</button></div>
<p style="color:var(--m);font-size:13px;margin:0 0 8px">সিস্টেম ক্যাটাগরির রেট "সেটিং" পেজ থেকে বদলায়। নিজের ক্যাটাগরি যোগ করলে শুরুর মাস থেকে প্রত্যেকের বিলে সাথে সাথে যুক্ত হয়। আগে জেনারেট করা মাসের বিলে যুক্ত করতে "রিজেনারেট স্টুডেন্ট বিল" চালান।</p>
<table><tr><th>ক্যাটাগরি</th><th>ধরন</th><th>পরিমাণ</th><th>প্রযোজ্য</th><th>কতবার / শুরু</th><th>অবস্থা</th><th></th></tr>
<tr><td>রুম ভাড়া</td><td><span class="tag">সিস্টেম</span></td><td>রুমে নির্ধারিত ভাড়া (প্রতি স্টুডেন্ট)</td><td>রুমের স্টুডেন্ট</td><td>প্রতি মাসে</td><td>সবসময় চালু</td><td></td></tr>
<tr><td>ডাইনিং চার্জ</td><td><span class="tag">সিস্টেম</span></td><td>${tk(db.set.dining)} (রুমসহ) · ${tk(db.set.dseat)} (শুধু ডাইনিং সিট)</td><td>মিল সিস্টেমের স্টুডেন্ট</td><td>প্রতি মাসে</td><td>সবসময় চালু</td><td></td></tr>
<tr><td>মিল খরচ</td><td><span class="tag">সিস্টেম</span></td><td>সকাল ${tk(db.set.b)} · দুপুর ${tk(db.set.l)} · রাত ${tk(db.set.d)}</td><td>যত মিল খাবে</td><td>প্রতি মাসে</td><td>সবসময় চালু</td><td><button class="xs s keep" onclick="go('set')">রেট বদলান</button></td></tr>
${cu.map(c=>`<tr><td><b>${esc(c.name)}</b></td><td><span class="tag y">কাস্টম</span></td><td>${tk(c.amt)}</td><td>${APPL[c.applies]||'সব স্টুডেন্ট'}</td><td>${c.freq=='once'?'একবার (ভর্তির মাসে)':'প্রতি মাসে'}<br><small style="color:var(--m)">${c.from||''} থেকে</small></td><td><span class="tag ${c.on===false?'r':'g'}">${c.on===false?'বন্ধ':'চালু'}</span></td><td style="white-space:nowrap"><button class="xs s" onclick="catForm('${c.id}')">এডিট</button> <button class="xs s" onclick="catTog('${c.id}')">${c.on===false?'চালু করুন':'বন্ধ করুন'}</button> <button class="xs d" onclick="catDel('${c.id}')">ডিলেট</button></td></tr>`).join('')}</table></div>`};
const BNM=['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'],bn=n=>Number(n).toLocaleString('bn-BD',{useGrouping:false}),bnD=d=>{const[y,m,x]=String(d).split('-');return bn(+x)+' '+BNM[+m-1]+', '+bn(+y)};
const NK={h:{ic:'🏠',n:'হোস্টেল',t:'হোস্টেল বন্ধ'},m:{ic:'🍽',n:'মেস',t:'মেস বন্ধ'},b:{ic:'🏠🍽',n:'হোস্টেল ও মেস',t:'হোস্টেল ও মেস বন্ধ'},g:{ic:'📢',n:'',t:'সাধারণ নোটিস'},c:{ic:'✍️',n:'',t:'নোটিস'}};
function addDays(d,n){const t=new Date(d+'T00:00:00');t.setDate(t.getDate()+n);return new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
function ntClosed(d){return(db.notices||[]).filter(n=>(n.kind=='m'||n.kind=='b')&&n.start<=d&&d<=n.end)}
function ntText(n){const k=NK[n.kind]||NK.g,hn=(db.set||{}).hname||'';if(n.kind=='c')return'🔔 '+(n.title||'নোটিস')+'\n'+(n.text||'')+'\n📅 '+bnD(n.start)+(hn?'\n— '+hn:'');let s='🔔 নোটিস\n';
if(n.kind=='g'){s+=(n.reason||'')+'\n'+bnD(n.start)+(n.days>1?' থেকে '+bnD(n.end):'')}
else{s+=n.days>1?k.n+' '+bnD(n.start)+' থেকে '+bnD(n.end)+' পর্যন্ত মোট '+bn(n.days)+' দিন বন্ধ থাকবে।':k.n+' '+bnD(n.start)+' তারিখে বন্ধ থাকবে।';s+='\n'+bnD(n.reopen)+' থেকে আবার চালু হবে।';if(n.reason)s+='\nকারণ: '+n.reason}
return s+(hn?'\n— '+hn:'')}
function ntBanner(){const t=today(),w=addDays(t,7),L=(db.notices||[]).filter(n=>n.end>=t&&n.start<=w).sort((a,b)=>(a.start>t)-(b.start>t)||a.start.localeCompare(b.start));if(!L.length)return'';
return`<div class="nbh">📢 নোটিস বোর্ড</div>`+L.map(n=>{const k=NK[n.kind]||NK.g,on=n.start<=t,g=n.kind=='g'||(n.kind=='c'&&n.imp!='u');
const ttl=n.kind=='c'?esc(n.title||'নোটিস')+(n.imp=='u'?' 🚨':''):k.t,dr=bnD(n.start)+(n.days>1?' থেকে '+bnD(n.end)+' পর্যন্ত':'');
const body=n.kind=='c'?esc(n.text||''):g?esc(n.reason||''):'<b>'+dr+' — মোট '+bn(n.days)+' দিন বন্ধ</b>\n'+bnD(n.reopen)+' থেকে আবার চালু হবে'+(n.reason?'\nকারণ: '+esc(n.reason):'');
return`<div class="nb ${g?'g':'u'}"><div class="ic">${k.ic}</div><div class="bd"><div class="nt"><b>${ttl}</b><span class="tag ${on?'r':'y'}">${on?'এখন চলছে':'আসছে'}</span></div><div class="tx">${body}</div><div class="meta">${n.kind=='c'||n.kind=='g'?'📅 '+dr+' · ':''}নোটিস দিয়েছেন: ${esc(n.by||'—')}</div><div class="bt"><button class="keep s xs" onclick="ntShow('${n.id}')">🖨 প্রিন্ট / বড় করে দেখুন</button> <button class="keep s xs" onclick="go('notice')">সব নোটিস</button></div></div></div>`}).join('')}
function ntForm(){if((me()||{}).role!='admin'){toast('শুধু অ্যাডমিন নোটিস দিতে পারবেন');return}const b=$('box');b.className='wide';b.style.maxWidth='620px';b.innerHTML=`<h3 style="margin:0 0 10px">📢 নতুন নোটিস</h3>
<div class="fg"><div><label>নোটিসের ধরন</label><select id="nt_k" onchange="ntPrev()">${Object.entries(NK).filter(([k])=>k!='c').map(([k,v])=>`<option value="${k}">${v.ic} ${v.t}</option>`).join('')}</select></div><div><label>শুরুর তারিখ</label><input type="date" id="nt_s" value="${today()}" onchange="ntPrev()"></div>
<div><label>কত দিনের জন্য</label><input type="number" id="nt_d" min="1" max="365" value="1" oninput="ntPrev()"></div><div><label>আবার চালু হবে (অটো)</label><input id="nt_e" readonly tabindex="-1" style="background:#f1f5f9"></div></div>
<label style="display:block;margin-top:8px">কারণ / বিস্তারিত (ঐচ্ছিক)</label><input id="nt_r" style="width:100%" placeholder="যেমন: ঈদের ছুটি" oninput="ntPrev()">
<div class="pm-t">👀 নোটিসের লেখা (প্রিভিউ)</div><pre id="nt_p" style="white-space:pre-wrap;background:#f8fafc;border:1px solid #e5e8f0;border-radius:12px;padding:12px;font:inherit;margin:0"></pre>
<button class="pm-go" onclick="ntSave()">📢 নোটিস দিন</button><div style="text-align:center;margin-top:8px"><button class="s xs" onclick="closeM()">বাতিল</button></div>`;$('modal').classList.add('on');ntPrev()}
function ntRead(){const days=Math.max(1,Math.min(365,Math.round(+$('nt_d').value)||1)),start=$('nt_s').value||today();return{kind:$('nt_k').value,start,days,end:addDays(start,days-1),reopen:addDays(start,days),reason:$('nt_r').value.trim()}}
function ntPrev(){const n=ntRead();$('nt_e').value=bnD(n.reopen);$('nt_p').textContent=ntText(n)}
function ntSave(){if((me()||{}).role!='admin'){toast('শুধু অ্যাডমিন নোটিস দিতে বা এডিট করতে পারবেন');return}const n=ntRead();if(n.kind=='g'&&!n.reason)return toast('সাধারণ নোটিসে বিস্তারিত লিখুন');n.id=uid();n.by=(me()||{}).name||'';n.created=today();(db.notices=db.notices||[]).push(n);save();closeM();go('notice');toast('📢 নোটিস দেওয়া হয়েছে');setTimeout(()=>ntShow(n.id),60)}
function nwRead(){const days=Math.max(1,Math.min(365,Math.round(+$('nw_d').value)||1)),start=$('nw_s').value||today();return{kind:'c',title:$('nw_t').value.trim(),text:$('nw_m').value.trim(),start,days,end:addDays(start,days-1),reopen:addDays(start,days),imp:$('nw_u').checked?'u':'n'}}
function nwPrev(){const n=nwRead();$('nw_p').textContent=n.text?ntText(n):'(এখানে নোটিসের প্রিভিউ দেখাবে)'}
function ntWrite(id){if((me()||{}).role!='admin'){toast('শুধু অ্যাডমিন নোটিস লিখতে পারবেন');return}const n=id?db.notices.find(x=>x.id==id):null,b=$('box');b.className='wide';b.style.maxWidth='640px';
b.innerHTML=`<h3 style="margin:0 0 10px">✍️ ${n?'নোটিস এডিট করুন':'নিজে নোটিস লিখুন'}</h3>
<label>শিরোনাম (ঐচ্ছিক)</label><input id="nw_t" style="width:100%" placeholder="যেমন: মাসিক সভা / পানির সমস্যা" value="${esc(n?n.title||'':'')}" oninput="nwPrev()">
<label style="display:block;margin-top:10px">নোটিস — যা ইচ্ছা লিখুন</label><textarea id="nw_m" rows="7" placeholder="এখানে নোটিস লিখুন… (নতুন লাইনে লিখতে Enter চাপুন)" oninput="nwPrev()">${esc(n?n.text||'':'')}</textarea>
<div class="fg" style="margin-top:10px"><div><label>প্রকাশের তারিখ</label><input type="date" id="nw_s" value="${n?n.start:today()}" onchange="nwPrev()"></div><div><label>কত দিন ড্যাশবোর্ডে দেখাবে</label><input type="number" id="nw_d" min="1" max="365" value="${n?n.days:7}" oninput="nwPrev()"></div></div>
<label style="display:flex;align-items:center;gap:8px;margin-top:10px;cursor:pointer"><input type="checkbox" id="nw_u" ${n&&n.imp=='u'?'checked':''} style="width:auto"> 🚨 জরুরি নোটিস (লাল রঙে দেখাবে)</label>
<div class="pm-t">👀 প্রিভিউ</div><pre id="nw_p" style="white-space:pre-wrap;background:#f8fafc;border:1px solid #e5e8f0;border-radius:12px;padding:12px;font:inherit;margin:0"></pre>
<button class="pm-go" onclick="nwSave('${id||''}')">📢 ${n?'আপডেট করুন':'নোটিস দিন'}</button><div style="text-align:center;margin-top:8px"><button class="s xs" onclick="closeM()">বাতিল</button></div>`;$('modal').classList.add('on');nwPrev()}
function nwSave(id){if((me()||{}).role!='admin'){toast('শুধু অ্যাডমিন নোটিস দিতে বা এডিট করতে পারবেন');return}const d=nwRead();if(!d.text)return toast('নোটিসের লেখা লিখুন');
if(id){const n=db.notices.find(x=>x.id==id);Object.assign(n,d)}else{d.id=uid();d.by=(me()||{}).name||'';d.created=today();(db.notices=db.notices||[]).push(d);id=d.id}
save();closeM();go('notice');toast('📢 নোটিস দেওয়া হয়েছে');setTimeout(()=>ntShow(id),60)}
function ntShow(id){const n=db.notices.find(x=>x.id==id);if(!n)return;const k=NK[n.kind]||NK.g,S=db.set||{},b=$('box');b.className='wide';b.style.maxWidth='620px';
b.innerHTML=`<div class="row noprint" style="margin:0 0 10px"><b style="flex:1">📢 নোটিস</b><button onclick="rcPrint()">🖨 প্রিন্ট করুন</button><button class="s" onclick="closeM()">বন্ধ করুন</button></div>
<div class="rcpt" style="padding:28px;text-align:center"><div style="font-size:42px">${k.ic}</div><div style="color:#dc2626;font-weight:800;letter-spacing:2px;font-size:14px">নোটিস / NOTICE</div><div style="font-size:26px;font-weight:800;margin:10px 0">${n.kind=='c'?esc(n.title||'নোটিস'):k.t}</div>
${n.kind=='c'?`<div style="font-size:17px;line-height:1.8;white-space:pre-wrap;text-align:left">${esc(n.text||'')}</div><div style="margin-top:10px;color:#555">📅 ${bnD(n.start)}</div>`:n.kind=='g'?`<div style="font-size:17px;line-height:1.8">${esc(n.reason||'')}</div><div style="margin-top:8px;color:#555">${bnD(n.start)}${n.days>1?' থেকে '+bnD(n.end):''}</div>`:`<div style="font-size:19px;line-height:1.8">${bnD(n.start)}${n.days>1?' থেকে<br>'+bnD(n.end)+' পর্যন্ত':''}<br><b>মোট ${bn(n.days)} দিন বন্ধ</b></div><div style="margin-top:10px;color:#166534;font-weight:700">${bnD(n.reopen)} থেকে আবার চালু হবে</div>${n.reason?`<div style="margin-top:14px;font-size:16px">কারণ: ${esc(n.reason)}</div>`:''}`}
<div style="margin-top:22px;padding-top:10px;border-top:1px solid #ddd;color:#555;font-size:13px">${esc(S.hname||'')}${S.hphone?' · '+esc(S.hphone):''}</div></div>
<div class="row noprint" style="margin-top:12px"><button class="s" onclick="ntCopy('${n.id}')">📋 টেক্সট কপি</button><button class="g" onclick="ntWa('${n.id}')">💬 WhatsApp-এ পাঠান</button></div>`;$('modal').classList.add('on')}
function ntCopy(id){const n=db.notices.find(x=>x.id==id);if(navigator.clipboard)navigator.clipboard.writeText(ntText(n)).then(()=>toast('কপি হয়েছে'),()=>toast('কপি করা যায়নি'));else toast('কপি করা যায়নি')}
function ntWa(id){const n=db.notices.find(x=>x.id==id);window.open('https://wa.me/?text='+encodeURIComponent(ntText(n)),'_blank')}
function ntDel(id){if((me()||{}).role!='admin'){toast('শুধু অ্যাডমিন নোটিস মুছতে পারবেন');return}if(confirm('এই নোটিস মুছে ফেলবেন?')){db.notices=db.notices.filter(x=>x.id!=id);save();go('notice')}}
V.notice=()=>{const ED=(me()||{}).role=='admin',t=today(),L=(db.notices||[]).slice().sort((a,b)=>b.start.localeCompare(a.start)),cur=L.filter(n=>n.end>=t),past=L.filter(n=>n.end<t);
const btn=n=>`<button class="keep xs s" onclick="ntShow('${n.id}')">👁 দেখুন / প্রিন্ট</button> <button class="keep xs s" onclick="ntCopy('${n.id}')">📋 কপি</button> <button class="keep xs g" onclick="ntWa('${n.id}')">💬 WhatsApp</button>${ED&&n.kind=='c'&&!n.auto?` <button class="xs s" onclick="ntWrite('${n.id}')">✏ এডিট</button>`:''}${ED?` <button class="xs d" onclick="ntDel('${n.id}')">মুছুন</button>`:''}`;
const cd=n=>{const k=NK[n.kind]||NK.g,on=n.start<=t,g=n.kind=='g'||(n.kind=='c'&&n.imp!='u');return`<div class="card" style="border-left:6px solid ${g?'#2563eb':'#dc2626'}"><div class="row" style="margin-bottom:4px"><span style="font-size:26px">${k.ic}</span><b style="flex:1;font-size:18px">${n.kind=='c'?esc(n.title||'নোটিস')+(n.imp=='u'?' 🚨':''):k.t}</b><span class="tag ${on?'r':'y'}">${on?'এখন চলছে':'আসছে'}</span></div>
${n.kind=='c'?`<div style="margin:6px 0;white-space:pre-wrap;overflow-wrap:anywhere">${esc(n.text||'')}</div><small style="color:var(--m)">${bnD(n.start)}${n.days>1?' থেকে '+bnD(n.end)+' পর্যন্ত দেখাবে':''}</small>`:g?`<div style="margin:6px 0">${esc(n.reason||'')}</div><small style="color:var(--m)">${bnD(n.start)}${n.days>1?' থেকে '+bnD(n.end):''}</small>`:`<div style="font-size:16px;margin:6px 0">${bnD(n.start)}${n.days>1?' থেকে '+bnD(n.end)+' পর্যন্ত':''} — <b>মোট ${bn(n.days)} দিন বন্ধ</b></div><div style="color:#166534;font-weight:600">${bnD(n.reopen)} থেকে আবার চালু হবে</div>${n.reason?`<div style="margin-top:6px;color:var(--m)">কারণ: ${esc(n.reason)}</div>`:''}`}
<div class="row" style="margin:10px 0 0">${btn(n)}</div><small style="color:var(--m)">নোটিস দিয়েছেন: ${esc(n.by||'—')} · ${bnD(n.created||n.start)}</small></div>`};
return`<div class="card"><div class="row"><b style="flex:1;font-size:18px">📢 নোটিস</b>${ED?'<button onclick="ntForm()">+ নতুন নোটিস দিন</button><button class="g" onclick="ntWrite()">✍️ নিজে নোটিস লিখুন</button>':''}</div><p style="color:var(--m);font-size:13px;margin:0">হোস্টেল বা মেস কত দিন বন্ধ থাকবে তা এখান থেকে নোটিস দেওয়া যায়। চলমান ও আসন্ন নোটিস ড্যাশবোর্ডে দেখায়, মেস বন্ধের দিনে মিল পেজে সতর্কবার্তা আসে। "নিজে নোটিস লিখুন" বাটনে নিজের ইচ্ছামতো শিরোনাম ও লেখা দিয়ে নোটিস দেওয়া যায়। নোটিস প্রিন্ট, কপি বা WhatsApp-এ পাঠানো যায়।${ED?'':' (নোটিস শুধু দেখতে পারবেন)'}</p></div>
${cur.map(cd).join('')||'<div class="card" style="color:var(--m)">এখন কোনো চলমান বা আসন্ন নোটিস নেই।</div>'}
${past.length?`<div class="card"><b>পুরনো নোটিস</b><div class="wrap"><table><tr><th>তারিখ</th><th>ধরন</th><th>মোট দিন</th><th>কারণ</th><th></th></tr>${past.map(n=>`<tr><td>${bnD(n.start)}${n.days>1?' – '+bnD(n.end):''}</td><td>${n.kind=='c'?esc(n.title||'নোটিস'):(NK[n.kind]||NK.g).t}</td><td>${n.kind=='g'||n.kind=='c'?'—':bn(n.days)}</td><td>${esc(n.kind=='c'?(n.text||'').slice(0,60):(n.reason||'—'))}</td><td style="white-space:nowrap">${btn(n)}</td></tr>`).join('')}</table></div></div>`:''}`};
function payBreak(p){const s=stu(p.sid)||(db.inactive||[]).find(x=>x.id==p.sid),a=+p.amt||0;if(!s)return{adm:0,rent:0,meal:0,oth:a};const b=bill(s,p.month);if(!(b.total>0))return{adm:0,rent:0,meal:0,oth:a};const k=a/b.total;let adm=0,oth=0;(b.items||[]).forEach(i=>{const c=(db.billCats||[]).find(x=>x.id==i.cat);if(c&&c.freq=='once')adm+=+i.amt;else oth+=+i.amt});return{adm:adm*k,rent:b.rent*k,meal:(b.meal+b.din)*k,oth:oth*k}}
function finCalc(m){const P=db.pays.filter(p=>String(p.date).startsWith(m)),c={adm:0,rent:0,meal:0,oth:0};P.forEach(p=>{const x=payBreak(p);for(const k in c)c[k]+=x[k]});const tot=P.reduce((a,p)=>a+(+p.amt||0),0),ex=(db.exp||[]).filter(e=>String(e.date).startsWith(m)).reduce((a,e)=>a+(+e.amt||0),0);return{c,tot,ex,net:tot-ex,n:P.length}}
const nTK=v=>Math.round(v).toLocaleString('en-IN');
function finHtml(){const m=V.fm||mon(today()),R=finCalc(m),open=V.fo!==false,C=(ic,g,bc,lbl,v,col)=>`<div class="fc" style="border-color:${bc}"><div class="fi" style="background:${g}">${ic}</div><div><div class="fl">${lbl}</div><div class="fv"${col?` style="color:${col}"`:''}>${nTK(v)} <small>TK</small></div></div></div>`;
return`<div class="fh"><span class="fbar"></span><b>Monthly Financial Report</b><span style="flex:1"></span><input type="month" id="fd" value="${m}" onchange="V.fm=this.value||mon(today());finRender()"><button class="fb keep" title="দেখান / লুকান" onclick="V.fo=V.fo===false;finRender()">${open?'▾':'▸'}</button></div>`+(open?`<div class="fgr">${C('🎓','linear-gradient(135deg,#34d399,#059669)','#5eead4','ADMISSION / SERVICE CHARGE COLLECTION',R.c.adm)}${C('🛏️','linear-gradient(135deg,#60a5fa,#2563eb)','#60a5fa','ROOM RENT COLLECTION',R.c.rent)}${C('🍽️','linear-gradient(135deg,#2dd4bf,#0d9488)','#5eead4','MEAL &amp; DINING COLLECTION',R.c.meal)}${R.c.oth>0.5?C('🏷️','linear-gradient(135deg,#a78bfa,#6d28d9)','#c4b5fd','OTHER CHARGES COLLECTION',R.c.oth):''}${C('💰','linear-gradient(135deg,#60a5fa,#1d4ed8)','#3b82f6','TOTAL COLLECTION',R.tot)}${C('📉','linear-gradient(135deg,#d6609a,#9d3a6e)','#e879a8','TOTAL EXPENSE',R.ex,'#ef4444')}${C('🏢','linear-gradient(135deg,#34d399,#047857)','#5eead4','NET BALANCE',R.net,R.net>=0?'#10b981':'#ef4444')}</div>`:'')}
function finRender(){const e=document.getElementById('finbox');if(e)e.innerHTML=finHtml()}
function yrCalc(y){const I=Array(12).fill(0),E=Array(12).fill(0);(db.pays||[]).forEach(p=>{const d=String(p.date||'');if(d.slice(0,4)==y){const k=+d.slice(5,7)-1;if(k>=0&&k<12)I[k]+=+p.amt||0}});(db.exp||[]).forEach(e=>{const d=String(e.date||'');if(d.slice(0,4)==y){const k=+d.slice(5,7)-1;if(k>=0&&k<12)E[k]+=+e.amt||0}});return{I,E,P:I.map((v,i)=>v-E[i])}}
function yrYears(){const s=new Set([today().slice(0,4)]);(db.pays||[]).concat(db.exp||[]).forEach(x=>{const y=String(x.date||'').slice(0,4);if(/^\d{4}$/.test(y))s.add(y)});return[...s].sort().reverse()}
function yrSvg(D){const fmt=v=>Math.round(v).toLocaleString('en-US'),W=860,H=340,L=104,R=14,T=14,B=30,pw=W-L-R,ph=H-T-B,all=D.I.concat(D.E,D.P),mx=Math.max(0,...all),mn=Math.min(0,...all),rng=Math.max(mx-mn,1),raw=rng/6,pw10=Math.pow(10,Math.floor(Math.log10(raw))),st=[1,2,2.5,5,10].map(k=>k*pw10).find(s=>s>=raw),top=Math.ceil(mx/st)*st||st,bot=Math.floor(mn/st)*st,span=top-bot,Y=v=>T+ph*(1-(v-bot)/span),M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],gw=pw/12,bw=Math.min(15,gw*.22),gap=3,cols=['#22c55e','#f43f5e','#3b3bff'],ser=[D.I,D.E,D.P],nm=['Income','Expense','Profit'];
let s=`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Yearly report">`;
for(let v=bot;v<=top+st/1e6;v+=st){const y=Y(v);s+=`<line class="yg" x1="${L}" x2="${W-R}" y1="${y}" y2="${y}"/><text x="${L-8}" y="${y+4}" text-anchor="end">${fmt(v)} TK</text>`}
M.forEach((m,i)=>{const cx=L+gw*i+gw/2,x0=cx-(3*bw+2*gap)/2;ser.forEach((a,j)=>{const v=a[i];if(!v)return;const x=x0+j*(bw+gap),y1=Y(Math.max(v,0)),y2=Y(Math.min(v,0)),h=Math.max(y2-y1,1);s+=`<rect data-m="${i}" data-j="${j}" x="${x}" y="${y1}" width="${bw}" height="${h}" rx="3" fill="${cols[j]}"/>`});s+=`<text x="${cx}" y="${H-9}" text-anchor="middle">${m}</text>`});
return s+`</svg>`}
function yrHtml(){const ys=yrYears(),y=V.fy&&ys.includes(V.fy)?V.fy:today().slice(0,4),open=V.yo!==false,D=yrCalc(y);V.yd={y,D};
return`<div class="yh"><span class="fbar"></span><b>Yearly Report (${y})</b><span style="flex:1"></span><select onchange="V.fy=this.value;yrRender()">${ys.map(v=>`<option value="${v}"${v==y?' selected':''}>${v}</option>`).join('')}</select><button class="fb keep" title="দেখান / লুকান" onclick="V.yo=V.yo===false;yrRender()">${open?'▾':'▸'}</button></div>`+(open?`<div class="yl"><span><i style="background:#22c55e"></i>Income</span><span><i style="background:#f43f5e"></i>Expense</span><span><i style="background:#3b3bff"></i>Profit</span></div><div class="yw">${yrSvg(D)}</div>`:'')}
function yrRender(){const e=document.getElementById('yrbox');if(e)e.innerHTML=yrHtml()+'<div id="yrtip"></div>'}
function yrTip(e){const t=document.getElementById('yrtip'),box=document.getElementById('yrbox');if(!t||!box)return;document.querySelectorAll('#yrbox rect.yon').forEach(x=>x.classList.remove('yon'));const r=e.target.closest&&e.target.closest('#yrbox rect[data-m]');if(!r||!V.yd){t.style.display='none';return}
const i=+r.dataset.m,j=+r.dataset.j,{y,D}=V.yd,fmt=v=>Math.round(v).toLocaleString('en-US'),M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],rows=[['Income','#22c55e',D.I[i]],['Expense','#f43f5e',D.E[i]],['Profit','#3b3bff',D.P[i]]];
r.classList.add('yon');t.innerHTML=`<b>${M[i]} ${y}</b>`+rows.map((x,k)=>`<div class="${k==j?'on':''}"><i style="background:${x[1]}"></i>${x[0]}: ${fmt(x[2])} TK</div>`).join('');t.style.display='block';
const a=r.getBoundingClientRect(),b=box.getBoundingClientRect(),w=t.offsetWidth/2+6;let x=a.left-b.left+a.width/2;x=Math.min(Math.max(x,w),b.width-w);t.style.left=x+'px';t.style.top=Math.max(a.top-b.top-8,t.offsetHeight+8)+'px'}
if(!window._yrTipOn){window._yrTipOn=1;document.addEventListener('mouseover',yrTip);document.addEventListener('click',yrTip)}
function slCalc(raw){const q=raw.trim().toLowerCase();
if(/[^\x00-\x7F]/.test(raw))return{warn:1,msg:'⚠ ইংরেজিতে লিখুন — Student ID, Phone বা Name ইংরেজি অক্ষর/সংখ্যায় সার্চ করতে হবে।',html:''};
const L=db.students.filter(s=>!q||(s.sid||'').toLowerCase().includes(q)||(s.name||'').toLowerCase().includes(q)||String(s.phone||'').includes(q));
return{warn:0,msg:(q?'"'+esc(raw.trim())+'" — ':'')+L.length+' জন পাওয়া গেছে (মোট '+db.students.length+' জন)',html:`<table><tr><th>Student ID</th><th>Name</th><th>Phone</th><th>ছাত্র/ছাত্রী</th><th>হোস্টেল/রুম</th><th>পেমেন্ট</th><th>মিল</th><th>ভর্তির তারিখ</th><th>অ্যাকশন</th></tr>${L.map(s=>`<tr><td><b>${s.sid||'—'}</b></td><td>${s.name}</td><td>${s.phone}</td><td><span class="tag ${s.g=='f'?'r':''}">${s.g=='f'?'ছাত্রী':'ছাত্র'}</span></td><td>${hTag(s.room)}</td><td>${PS[s.paySys]||'মাসিক'}</td><td>${s.mealSys=='without'?'ফিক্সড':'মিল'}</td><td>${s.joined||'—'}</td><td style="white-space:nowrap"><button class="xs s" onclick="editS('${s.id}')">এডিট</button> <button class="xs s" onclick="deactS('${s.id}')">ডিএক্টিভ</button> <button class="xs d" onclick="delS('${s.id}')">ডিলেট</button></td></tr>`).join('')||'<tr><td colspan="9">কোনো স্টুডেন্ট পাওয়া যায়নি</td></tr>'}</table>`}}
function vlRender(){const v=$('vq').value,r=slCalc(v);V.sq=v;const m=$('vmsg');m.style.color=r.warn?'var(--r)':'var(--m)';m.innerHTML=r.msg;$('vres').innerHTML=r.html}
V.slist=()=>{const raw=V.sq||'',r=slCalc(raw);return`<div class="card"><div class="row"><b style="flex:1;font-size:18px">👁 স্টুডেন্ট ভিউ লিস্ট</b><button class="s keep" onclick="go('students')">← স্টুডেন্ট/ভর্তি</button></div><div class="row"><input id="vq" class="menu-in" style="flex:1;min-width:220px" placeholder="Search: Student ID / Phone / Name (English)" autocomplete="off" value="${esc(raw)}" oninput="vlRender()" onkeydown="if(event.key=='Enter')vlRender()"><button class="keep" onclick="vlRender()">🔍 Search</button><button class="s keep" onclick="$('vq').value='';vlRender()">✕ Clear</button></div><p id="vmsg" style="margin:0 0 8px;font-size:13px;color:${r.warn?'var(--r)':'var(--m)'}">${r.msg}</p><div class="wrap" id="vres">${r.html}</div></div>`};
const addS=()=>{if(!db.rooms.length)return toast('আগে রুম যোগ করুন');admForm()},editS=id=>admForm(id);
function nextSid(){let m=0;db.students.concat(db.inactive||[]).forEach(s=>{const x=/(\d+)$/.exec(s.sid||'');if(x)m=Math.max(m,+x[1])});return'STD-'+String(m+1).padStart(3,'0')}
const PS={monthly:'মাসিক',advance:'অগ্রিম',monthend:'মাস শেষে'};
function admToggle(n){const f=$('f'),d=f.stay.value=='dining';
if(n=='stay'&&d)f.mealSys.value='with';
const ml=f.mealSys.value!='without',din=f.dinRent;
if(n=='stay'){din.value=d?db.set.dseat:db.set.dining;din.dataset.m=''}
$('rwrap').style.display=d?'none':'';f.room.required=!d;$('mdwrap').style.display=ml?'':'none';$('dnwrap').style.display=ml?'':'none';$('fxwrap').style.display=ml?'none':'';
$('dnhint').textContent=d?'ডাইনিং সিট নির্বাচন করায় অটো ৳'+Math.round(db.set.dseat)+' বসেছে (দরকারে বদলানো যায়)':'রুমসহ স্টুডেন্টের ডাইনিং চার্জ ৳'+Math.round(db.set.dining)}
function admForm(id){const s=id?stu(id):{sid:nextSid(),joined:today(),paySys:'monthly',mealSys:'with',mealDep:0,fixDep:0},stay=s.stay||(id&&!s.room?'dining':'room'),cr=s.room||'',dr=s.dinRent!=null?s.dinRent:(stay=='dining'?db.set.dseat:db.set.dining);
const I=(n,l,t,r)=>`<div><label>${l}</label><input name="${n}" type="${t||'text'}" value="${esc(s[n])}" ${r===0?'':'required'}></div>`;
const S=(n,l,o,v,ex)=>`<div ${ex||''}><label>${l}</label><select name="${n}" onchange="admToggle(this.name)">${o.map(a=>`<option value="${a[0]}" ${v==a[0]?'selected':''}>${a[1]}</option>`).join('')}</select></div>`;
const ro=db.rooms.filter(r=>occ(r.id)<r.beds||r.id==cr).map(r=>`<option value="${r.id}" ${r.id==cr?'selected':''}>${r.h=='girls'?'মেয়েদের':'ছেলেদের'} · রুম ${r.no} · ${r.beds} সিটের (${occ(r.id)}/${r.beds} ভর্তি) — ${tk(r.rent)}</option>`).join('')||'<option value="">কোনো খালি সিট নেই</option>';
$('box').className='wide';$('box').innerHTML=`<h3>${id?'স্টুডেন্ট তথ্য এডিট':'নতুন স্টুডেন্ট ভর্তি ফর্ম'}</h3><form id="f">${I('sid','স্টুডেন্ট আইডি (ইংরেজিতে)')}<div class="fg">${I('name','নাম (ইংরেজিতে লিখতে হবে)')}${I('phone','ফোন নম্বর (ইংরেজি সংখ্যায়)','tel')}</div>
<h4>থাকার ধরন</h4>${S('stay','সিলেক্ট করুন – রুম বা ডাইনিং',[['room','রুম (সিটসহ)'],['dining','শুধু ডাইনিং']],stay)}<div id="rwrap"><label>সিলেক্ট করুন – কত নম্বর রুমের কত সিট</label><select name="room">${ro}</select></div>
<h4>ভর্তি ও পেমেন্ট</h4>${I('joined','ভর্তির তারিখ','date')}${S('paySys','পেমেন্ট সিস্টেম',[['monthly','মাসিক (প্রতি মাসে)'],['advance','অগ্রিম (মাসের শুরুতে)'],['monthend','মাস শেষে']],s.paySys||'monthly')}
<h4>মিল ও জামানত</h4>${S('mealSys','মিল সিস্টেম',[['with','মিল (প্রতি বেলা হিসাবে)'],['without','ফিক্সড (নির্দিষ্ট টাকা)']],s.mealSys||'with')}<div id="dnwrap"><label>ডাইনিং ভাড়া (৳ / মাস)</label><input name="dinRent" type="number" min="0" value="${dr}" data-m="${s.dinRent!=null?1:''}" oninput="this.dataset.m=1"><small id="dnhint" style="color:var(--m)"></small></div><div id="mdwrap">${I('mealDep','মিল জামানত (৳)','number')}</div><div id="fxwrap"><label>ফিক্সড টাকা (৳ / মাস)</label><input name="fixAmt" type="number" min="0" value="${s.fixAmt!=null?s.fixAmt:(s.fixDep||0)}"><small style="color:var(--m)">বিলে ঠিক এই টাকাই আসবে — রুম ভাড়া আলাদা যোগ হবে না (এই টাকার মধ্যেই ধরা)।</small></div>
<div class="row" style="margin-top:18px"><button>💾 সংরক্ষণ করুন</button><button type="button" class="s" onclick="closeM()">বাতিল</button></div></form>`;
$('modal').classList.add('on');admToggle();
{const F=$('f').elements,val=(el,re,msg,fix)=>{el.oninput=()=>{if(fix)el.value=fix(el.value);el.setCustomValidity(re.test(el.value.trim())?'':msg)};el.oninput()};
F.name.placeholder='Rakib Hasan';F.phone.placeholder='01712345678';F.sid.placeholder='STD-001';
val(F.name,/^[A-Za-z][A-Za-z .'-]{1,59}$/,'নাম ইংরেজি অক্ষরে লিখুন (যেমন: Rakib Hasan)');
val(F.phone,/^\+?[0-9]{10,15}$/,'ফোন নম্বর ইংরেজি সংখ্যায় লিখুন (যেমন: 01712345678)',x=>x.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)));
val(F.sid,/^[A-Za-z0-9-]{3,20}$/,'আইডি ইংরেজি অক্ষর/সংখ্যায় লিখুন (যেমন: STD-001)')}
$('f').onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));v.name=v.name.trim();v.sid=v.sid.trim().toUpperCase();if(db.students.concat(db.inactive||[]).some(x=>x.sid==v.sid&&x.id!=id))return toast('এই স্টুডেন্ট আইডি আগে থেকেই আছে — অন্য আইডি দিন');v.mealDep=v.mealSys=='without'?(id?+s.mealDep||0:0):+v.mealDep;v.dinRent=v.mealSys=='without'?0:+v.dinRent;v.fixAmt=v.mealSys=='without'?+v.fixAmt:(id?+s.fixAmt||0:0);if(!id)v.fixDep=0;if(v.stay=='dining')v.room='';v.g=(room(v.room)||{}).h=='girls'?'f':(s.g||'m');
if(id)Object.assign(s,v);else db.students.push({id:uid(),type:'student',...v});save();closeM();go(cur);toast(id?'আপডেট হয়েছে':'সংরক্ষণ হয়েছে')}}
function delS(id){if(confirm('মুছে ফেলবেন?')){db.students=db.students.filter(s=>s.id!=id);save();go(cur)}}
V.rooms=()=>`<div class="row"><b style="flex:1">রুম ও বেড ম্যাপ</b>${fsel('fh',HF)}<button onclick="addR()">+ রুম যোগ</button></div>`+['boys','girls'].filter(h=>!V.fh||V.fh==h).map(h=>`<div class="card"><b>${h=='girls'?'👩':'👨'} ${HL[h]}</b><div class="rooms" style="margin-top:10px">${db.rooms.filter(r=>r.h==h).map(r=>{const o=occ(r.id),c=o>=r.beds?'full':o?'part':'free';return`<div class="room ${c}"><b>রুম ${r.no}</b> <span class="tag ${c=='full'?'r':c=='free'?'g':'y'}">${o}/${r.beds}</span><p style="color:var(--m);margin:6px 0">ভাড়া: ${tk(r.rent)}/মাস (প্রতি স্টুডেন্ট)</p>${db.students.filter(s=>s.room==r.id).map(s=>`<div>🛏 ${s.name} <small>(${s.type=='job'?'চাকরি':'ছাত্র'})</small></div>`).join('')}<div style="margin-top:8px"><button class="xs s" onclick="editR('${r.id}')">এডিট</button> <button class="xs d" onclick="delR('${r.id}')">মুছুন</button></div></div>`}).join('')||'<p style="color:var(--m)">কোনো রুম নেই</p>'}</div></div>`).join('');
const rf=[['h','হোস্টেল','select',[['boys','ছেলেদের হোস্টেল'],['girls','মেয়েদের হোস্টেল']]],['no','রুম নম্বর'],['beds','বেড সংখ্যা','number'],['rent','প্রতি স্টুডেন্টের মাসিক রুম ভাড়া (৳)','number']];
const addR=()=>form('নতুন রুম',rf,v=>db.rooms.push({id:uid(),...v}));const editR=id=>form('রুম এডিট',rf,v=>Object.assign(room(id),v),room(id));
function delR(id){if(occ(id))return toast('রুমে স্টুডেন্ট আছে');db.rooms=db.rooms.filter(r=>r.id!=id);save();go('rooms')}
V.meals=()=>{const ADM=(me()||{}).role=='admin',d=V.date||today(),x=db.meals[d]||{},wd=new Date(d).getDay(),md=V.md==null?wd:V.md,mm=V.mm||mon(today());
return`${ntClosed(d).map(n=>`<div style="background:#fef2f2;border:1px solid #fecaca;border-radius:12px;padding:10px 14px;margin-bottom:10px;color:#991b1b;font-weight:600">🍽 এই তারিখে ${NK[n.kind].n} বন্ধ — ${bnD(n.start)} থেকে ${bnD(n.end)} (${bn(n.days)} দিন)${n.reason?' · '+esc(n.reason):''}</div>`).join('')}<div class="card"><div class="row"><input type="date" value="${d}" onchange="V.date=this.value;V.md=null;go('meals')"><b style="padding:0 6px">${days[wd]}</b><button class="s" ${ADM?'':'disabled'} onclick="allM(1)">সবাই উপস্থিত</button><button class="s" ${ADM?'':'disabled'} onclick="allM(0)">সব মুছুন</button><button class="keep g" onclick="mealView()">🍽 স্টুডেন্টের মিল দেখুন</button><button ${ADM?'':'disabled'} onclick="lockMeals()">💾 মিল সেভ ও লক করুন</button><span style="color:var(--m);font-size:13px">🔒 লক করা: ${Object.values(db.mlock[d]||{}).reduce((t,a)=>t+a.filter(Boolean).length,0)}টি মিল</span></div>${ADM?'':'<p style="margin:0 0 8px;font-size:13px;color:#b45309;font-weight:600">🔒 মিল শুধু অ্যাডমিন এডিট করতে পারবেন। আপনি শুধু দেখতে পারবেন।</p>'}<p style="margin:0 0 10px;font-size:13px;color:var(--m)">টিক দিয়ে "মিল সেভ ও লক করুন" চাপলে সেই মিলগুলো সেভ হয়ে যায় — এরপর কেউ আর সেগুলো বন্ধ বা এডিট করতে পারবে না।</p>
<div style="background:var(--bg);border:1px solid var(--b);border-radius:12px;padding:12px;margin-bottom:12px"><b>🍽 মেনু এডিট — বার বেছে নিন</b><div class="row" style="margin:10px 0 4px;gap:6px">${days.map((n,i)=>`<button class="keep ${i==md?'':'s'}" onclick="V.md=${i};go('meals')">${n}${i==wd?' •':''}</button>`).join('')}</div><small style="color:var(--m)">• = নির্বাচিত তারিখের বার</small><div style="margin-top:10px"><b>${days[md]}-এর মেনু</b></div><div class="fg" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr))">${[['b','🌅 সকাল'],['l','☀️ দুপুর'],['d','🌙 রাত']].map(a=>`<div><label style="display:block;font-size:12px;color:var(--m);margin:6px 0 4px">${days[md]} · ${a[1]}</label><input class="menu-in" value="${esc(db.menu[md][a[0]])}" ${ADM?'':'disabled '}oninput="mnSet(${md},'${a[0]}',this.value)"></div>`).join('')}</div><button class="keep" style="margin-top:10px" ${ADM?'':'disabled'} onclick="save();toast(days[${md}]+'-এর মেনু সংরক্ষণ হয়েছে');go('meals')">💾 ${days[md]}-এর মেনু সংরক্ষণ করুন</button></div>
<div class="wrap"><table><tr><th>স্টুডেন্ট</th><th>সকাল (${tk(db.set.b)})</th><th>দুপুর (${tk(db.set.l)})</th><th>রাত (${tk(db.set.d)})</th><th>আজকের খরচ (এক্সট্রাসহ)</th><th>মিল হিসাব</th></tr>${db.students.filter(s=>s.mealSys!='without').map(s=>{const a=x[s.id]||[0,0,0],xe=xa(d,s.id),xk=xl_(d,s.id);return`<tr><td>${s.name}</td>${[0,1,2].map(i=>`<td><input type="checkbox" style="width:20px;height:20px" ${a[i]||mLk(d,s.id,i)?'checked':''} ${mLk(d,s.id,i)?'disabled title="লক করা আছে"':(ADM?'':'disabled')} onchange="tg('${s.id}',${i},this.checked)">${mLk(d,s.id,i)?' 🔒':''}<div style="margin-top:6px;white-space:nowrap;font-size:12px;color:var(--m)">➕ এক্সট্রা <button class="xs s" ${ADM&&xe[i]>xk[i]?'':'disabled'} onclick="xm('${s.id}',${i},-1)">−</button> <b>${xe[i]}</b> <button class="xs" ${ADM?'':'disabled'} onclick="xm('${s.id}',${i},1)">+</button>${xk[i]?' 🔒':''}</div></td>`).join('')}<td>${tk(a.reduce((t,v,i)=>t+(v?db.set['bld'[i]]:0),0)+xe.reduce((t,v,i)=>t+v*db.set['bld'[i]],0))}</td><td><button class="keep g xs" onclick="mealView('${s.id}','${mm}')">🍽 ${mealCount(s.id,mm)}টি মিল দেখুন</button></td></tr>`}).join('')}</table></div></div>
${(()=>{const ss=db.students.filter(s=>s.mealSys!='without');if(!ss.length)return'';const st=ss.find(x=>x.id==V.ss)||ss[0],c0=mealBreak(st.id,mm),xb=xBreak(st.id,mm),c=c0.map((v,i)=>v+xb[i]),xt=xb[0]+xb[1]+xb[2],t=c[0]+c[1]+c[2],mc=c[0]*db.set.b+c[1]*db.set.l+c[2]*db.set.d,b=bill(st,mm);
const ds=[...new Set(Object.keys(db.meals).filter(d=>d.startsWith(mm)&&(db.meals[d][st.id]||[]).some(Boolean)).concat(Object.keys(db.extra||{}).filter(d=>d.startsWith(mm)&&xa(d,st.id).some(Boolean))))].sort();
const box=(l,v,x)=>`<div class="card st"><small>${l}</small><b${x?' style="color:var(--r)"':''}>${v}</b></div>`;
return`<div class="card"><div class="row"><b style="flex:1">👤 স্টুডেন্ট অনুযায়ী মিল হিসাব</b><select style="width:auto" onchange="V.ss=this.value;go('meals')">${ss.map(x=>`<option value="${x.id}" ${x.id==st.id?'selected':''}>${x.sid} — ${x.name}</option>`).join('')}</select><input type="month" value="${mm}" style="width:auto" onchange="V.mm=this.value;go('meals')"><button class="s noprint keep" onclick="print()">🖨 প্রিন্ট</button></div>
<p style="color:var(--m);font-size:13px;margin:0 0 10px"><b>${st.name}</b> এই মাসে মোট <b>${t}টি</b> মিল খেয়েছেন (সকাল ${c[0]}, দুপুর ${c[1]}, রাত ${c[2]}${xt?' — এর মধ্যে এক্সট্রা: সকাল '+xb[0]+', দুপুর '+xb[1]+', রাত '+xb[2]:''}) — মিল খরচ <b>${tk(mc)}</b></p>
<div class="grid">${box('মোট মিল',t+'টি')}${box('মিল খরচ',tk(mc))}${box('মিল জামানত',tk(st.mealDep||0))}${box('মোট বিল (ভাড়া+ডাইনিং+মিল)',tk(b.total))}${box('জমা',tk(b.paid))}${box('বাকি',b.due>0?tk(b.due):'পরিশোধিত',b.due>0)}</div>
<div class="wrap"><table><tr><th>তারিখ</th><th>বার</th><th>সকাল</th><th>দুপুর</th><th>রাত</th><th>সেদিনের খরচ</th></tr>${ds.map(d=>{const a=(db.meals[d]||{})[st.id]||[0,0,0],xe=xa(d,st.id);return`<tr><td>${d}</td><td>${days[new Date(d).getDay()]}</td>${[0,1,2].map(i=>`<td>${a[i]?'✔':'—'}${xe[i]?' <b style="color:var(--p)">+'+xe[i]+'</b>':''}</td>`).join('')}<td>${tk(a.reduce((s,v,i)=>s+(v?db.set['bld'[i]]:0),0)+xe.reduce((s,v,i)=>s+v*db.set['bld'[i]],0))}</td></tr>`}).join('')||'<tr><td colspan="6">এই মাসে কোনো মিল নেই</td></tr>'}<tr style="background:var(--bg)"><td colspan="2"><b>মোট</b></td><td><b>${c[0]}</b></td><td><b>${c[1]}</b></td><td><b>${c[2]}</b></td><td><b>${tk(mc)}</b></td></tr></table></div></div>`})()}
<div class="card"><div class="row"><b style="flex:1">📅 মাসিক মিল হিসাব</b><input type="month" value="${mm}" style="width:auto" onchange="V.mm=this.value;go('meals')"><button class="s noprint keep" onclick="print()">🖨 প্রিন্ট</button></div><p style="color:var(--m);font-size:13px;margin:0 0 10px">মাসে কে কতটা মিল খেয়েছে এবং মাস শেষে কত টাকা হলো — নিজে থেকে হিসাব হয়। সূত্র: সকাল × ${tk(db.set.b)} + দুপুর × ${tk(db.set.l)} + রাত × ${tk(db.set.d)}</p><div class="wrap"><table><tr><th>স্টুডেন্ট</th><th>সকাল</th><th>দুপুর</th><th>রাত</th><th>মোট মিল</th><th>এর মধ্যে এক্সট্রা (স/দু/রা)</th><th>হিসাব</th><th>মোট মিল খরচ</th></tr>${(()=>{let T=[0,0,0],X=[0,0,0],TC=0;const rows=db.students.filter(s=>s.mealSys!='without').map(s=>{const c0=mealBreak(s.id,mm),xb=xBreak(s.id,mm),c=c0.map((v,i)=>v+xb[i]),t=c[0]+c[1]+c[2],cost=c[0]*db.set.b+c[1]*db.set.l+c[2]*db.set.d;c.forEach((v,i)=>T[i]+=v);xb.forEach((v,i)=>X[i]+=v);TC+=cost;return`<tr><td>${s.name}</td><td>${c[0]}</td><td>${c[1]}</td><td>${c[2]}</td><td><b>${t}টি</b></td><td>${xb.join(' / ')}</td><td style="color:var(--m);font-size:12px">${c[0]}×${db.set.b} + ${c[1]}×${db.set.l} + ${c[2]}×${db.set.d}</td><td><b>${tk(cost)}</b></td></tr>`}).join('');return rows+`<tr style="background:var(--bg)"><td><b>সর্বমোট</b></td><td><b>${T[0]}</b></td><td><b>${T[1]}</b></td><td><b>${T[2]}</b></td><td><b>${T[0]+T[1]+T[2]}টি</b></td><td><b>${X.join(' / ')}</b></td><td></td><td><b>${tk(TC)}</b></td></tr>`})()}</table></div></div>
<div class="card"><div class="row"><b style="flex:1">সাপ্তাহিক মেনু</b><small style="color:var(--m)">ঘরে ক্লিক করে সরাসরি বদলান — অটো সেভ হবে</small></div><div class="wrap"><table><tr><th>দিন</th><th>সকাল</th><th>দুপুর</th><th>রাত</th></tr>${days.map((n,i)=>`<tr><td><b>${n}${i==md?' ✏️':''}</b></td>${['b','l','d'].map(k=>`<td><input class="menu-in" value="${esc(db.menu[i][k])}" ${ADM?'':'disabled '}onchange="mnSet(${i},'${k}',this.value);toast('মেনু আপডেট')"></td>`).join('')}</tr>`).join('')}</table></div></div>`};
const mLk=(d,s,i)=>!!((db.mlock[d]||{})[s]||[])[i];
function mealView(sid,mm){const ss=db.students.filter(s=>s.mealSys!='without');if(!ss.length)return toast('কোনো মিল-স্টুডেন্ট নেই');const st=ss.find(x=>x.id==(sid||V.mvS))||ss[0];mm=mm||V.mvM||mon(today());V.mvS=st.id;V.mvM=mm;
const c0=mealBreak(st.id,mm),xb=xBreak(st.id,mm),c=c0.map((v,i)=>v+xb[i]),tot=c[0]+c[1]+c[2],cost=c[0]*db.set.b+c[1]*db.set.l+c[2]*db.set.d,ds=[...new Set(Object.keys(db.meals).filter(d=>d.startsWith(mm)&&(db.meals[d][st.id]||[]).some(Boolean)).concat(Object.keys(db.extra||{}).filter(d=>d.startsWith(mm)&&xa(d,st.id).some(Boolean))))].sort();
const bx=(l,v)=>`<div style="flex:1 1 30%;min-width:90px;background:var(--bg);border:1px solid var(--b);border-radius:12px;padding:10px;text-align:center"><small style="color:var(--m)">${l}</small><b style="display:block;font-size:22px;margin-top:2px">${v}</b></div>`;
const b=$('box');b.className='wide';b.style.maxWidth='620px';
b.innerHTML=`<div class="row noprint" style="margin:0 0 10px"><b style="flex:1">🍽 মিলের হিসাব</b><button class="s" onclick="print()">🖨 প্রিন্ট</button><button class="s" onclick="closeM()">বন্ধ করুন</button></div>
<div class="row noprint"><select onchange="mealView(this.value,V.mvM)">${ss.map(x=>`<option value="${x.id}" ${x.id==st.id?'selected':''}>${esc(x.sid||'')} — ${esc(x.name)}</option>`).join('')}</select><input type="month" value="${mm}" onchange="mealView(V.mvS,this.value||mon(today()))"></div>
<p style="margin:6px 0 10px;font-size:15px"><b>${esc(st.name)}</b> ${fmtM(mm)} মাসে মোট <b style="color:var(--p)">${tot}টি</b> মিল নিয়েছেন।</p>
<div class="row" style="gap:8px">${bx('🌅 সকাল',c[0]+'টি')}${bx('☀️ দুপুর',c[1]+'টি')}${bx('🌙 রাত',c[2]+'টি')}</div>
<div class="row" style="gap:8px;margin-top:0">${bx('মোট মিল',tot+'টি')}${bx('মিল খরচ',tk(cost))}${bx('➕ এক্সট্রা (স/দু/রা)',xb.join(' / '))}</div>
<div class="wrap"><table><tr><th>তারিখ</th><th>বার</th><th>সকাল</th><th>দুপুর</th><th>রাত</th><th>খরচ</th></tr>${ds.map(d=>{const a=(db.meals[d]||{})[st.id]||[0,0,0],xe=xa(d,st.id);return`<tr><td>${fmtD(d)}</td><td>${days[new Date(d).getDay()]}</td>${[0,1,2].map(i=>`<td>${a[i]?'✔':'—'}${xe[i]?' <b style="color:var(--p)">+'+xe[i]+'</b>':''}</td>`).join('')}<td>${tk(a.reduce((s,v,i)=>s+(v?db.set['bld'[i]]:0),0)+xe.reduce((s,v,i)=>s+v*db.set['bld'[i]],0))}</td></tr>`}).join('')||'<tr><td colspan="6">এই মাসে কোনো মিল নেই</td></tr>'}<tr style="background:var(--bg)"><td colspan="2"><b>মোট</b></td><td><b>${c[0]}</b></td><td><b>${c[1]}</b></td><td><b>${c[2]}</b></td><td><b>${tk(cost)}</b></td></tr></table></div>`;
$('modal').classList.add('on')}
function mnSet(i,k,v){if((me()||{}).role!='admin')return toast('মেনু শুধু অ্যাডমিন এডিট করতে পারবেন');db.menu[i][k]=v;save()}
function tg(s,i,v){if((me()||{}).role!='admin'){toast('মিল শুধু অ্যাডমিন এডিট করতে পারবেন');go('meals');return}const d=V.date||today();if(!v&&mLk(d,s,i)){toast('🔒 এই মিল সেভ (লক) করা আছে — আর বন্ধ বা এডিট করা যাবে না');go('meals');return}db.meals[d]=db.meals[d]||{};db.meals[d][s]=db.meals[d][s]||[0,0,0];db.meals[d][s][i]=v?1:0;save();go('meals')}
function allM(v){if((me()||{}).role!='admin')return toast('মিল শুধু অ্যাডমিন এডিট করতে পারবেন');const d=V.date||today();db.meals[d]=db.meals[d]||{};db.students.filter(s=>s.mealSys!='without').forEach(s=>{const c=db.meals[d][s.id]||[0,0,0];db.meals[d][s.id]=c.map((x,i)=>mLk(d,s.id,i)?1:v)});save();go('meals')}
function xm(sid,i,dl){if((me()||{}).role!='admin'){toast('মিল শুধু অ্যাডমিন এডিট করতে পারবেন');return}const d=V.date||today();db.extra[d]=db.extra[d]||{};const a=xa(d,sid).slice(),lk=xl_(d,sid),n=a[i]+dl;if(n<lk[i]){toast('🔒 লক করা এক্সট্রা মিল আর কমানো যাবে না');return}if(n<0||n>20)return;a[i]=n;db.extra[d][sid]=a;save();go('meals')}
function lockMeals(){if((me()||{}).role!='admin')return toast('মিল শুধু অ্যাডমিন এডিট করতে পারবেন');const d=V.date||today();let n=0;db.students.filter(s=>s.mealSys!='without').forEach(s=>{const c=(db.meals[d]||{})[s.id]||[0,0,0];db.mlock[d]=db.mlock[d]||{};const L=db.mlock[d][s.id]=db.mlock[d][s.id]||[0,0,0];c.forEach((x,i)=>{if(x&&!L[i]){L[i]=1;n++}})});
let nx=0;db.students.filter(s=>s.mealSys!='without').forEach(s=>{const a=xa(d,s.id),lk=xl_(d,s.id).slice();let ch=0;for(let i=0;i<3;i++)if(a[i]>lk[i]){nx+=a[i]-lk[i];lk[i]=a[i];ch=1}if(ch){db.xlock[d]=db.xlock[d]||{};db.xlock[d][s.id]=lk}});n+=nx;if(!n)return toast('নতুন কোনো টিক করা মিল নেই');if(!confirm(n+'টি মিল সেভ করে লক করবেন?\nলক করার পর এগুলো আর কেউ বন্ধ বা এডিট করতে পারবে না।')){return}save();toast('✔ '+n+'টি মিল সেভ ও লক হয়েছে');go('meals')}
function bsearch(v){V.bq=v;go('billing');const e=document.getElementById('bq');if(e){e.focus();e.setSelectionRange(e.value.length,e.value.length)}}
function nextM(c){const[y,o]=c.split('-').map(Number);return o==12?(y+1)+'-01':y+'-'+String(o+1).padStart(2,'0')}
function prevDue(s,m){let t=0,c=mon(s.joined||m),i=0;while(c<m&&i<60){t+=Math.max(0,bill(s,c).due);c=nextM(c);i++}return t}
const ln=(l,v,b)=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px dashed var(--b)${b?';font-weight:700;font-size:17px':''}"><span>${l}</span><span>${v}</span></div>`;
V.billing=()=>{const m=V.month||mon(today());const q=(V.bq||'').trim().toLowerCase(),L=db.students.filter(filt).filter(s=>!q||(s.name||'').toLowerCase().includes(q)||(s.sid||'').toLowerCase().includes(q)||String(s.phone||'').includes(q)),T=L.reduce((a,s)=>{const b=bill(s,m);a.t+=b.total;a.p+=b.paid;a.d+=Math.max(0,b.due);a.pd+=prevDue(s,m);return a},{t:0,p:0,d:0,pd:0});
const bx=(l,v,x)=>`<div class="card st"><small>${l}</small><b${x?' style="color:var(--r)"':''}>${v}</b></div>`;
return`<div class="card"><div class="row"><input id="bq" class="menu-in" style="flex:1;min-width:210px" placeholder="🔍 স্টুডেন্ট আইডি, নাম বা ফোন দিয়ে খুঁজুন" value="${esc(V.bq||'')}" oninput="bsearch(this.value)" onkeydown="if(event.key=='Enter')bsearch(this.value)"><button class="keep" onclick="bsearch(document.getElementById('bq').value)">🔍 খুঁজুন</button>${q?`<button class="s keep" onclick="bsearch('')">✕ মুছুন</button>`:''}<input type="month" value="${m}" style="width:auto" onchange="V.month=this.value;go('billing')"></div>
${q?`<p style="color:var(--m);margin:0 0 10px">"<b>${esc(V.bq)}</b>" — ${L.length} জন পাওয়া গেছে। নিচে প্রত্যেকের হিসাব কার্ড দেখুন।</p>`:'<p style="color:var(--m);margin:0 0 10px">আইডি, নাম বা ফোন লিখে "🔍 খুঁজুন" চাপুন — স্টুডেন্টের মাসিক হিসাব, এখন কত দিতে হবে ও কত বাকি দেখাবে।</p>'}<div class="grid">${bx('মোট বিল ('+L.length+' জন)',tk(T.t))}${bx('মোট জমা',tk(T.p))}${bx('এই মাসের বকেয়া',tk(T.d),T.d>0)}${bx('পূর্বের বকেয়া',tk(T.pd),T.pd>0)}</div></div>
${q?(L.map(s=>{const b=bill(s,m),pd=prevDue(s,m),now=Math.max(0,b.due)+pd,r=room(s.room);return`<div class="card"><div class="row" style="margin-bottom:4px"><b style="flex:1;font-size:18px">${s.name}</b><span class="tag">ID: ${s.sid}</span><span class="tag">${TL[s.type]}</span><span class="tag">${r?'রুম '+r.no:'শুধু ডাইনিং'}</span></div><small style="color:var(--m)">${m} মাসের হিসাব</small>${b.fixed&&b.rent==0&&b.meal>0?ln('রুম ভাড়া','ফিক্সড টাকার মধ্যে'):ln('রুম ভাড়া',tk(b.rent))}${b.fixed?'':ln('ডাইনিং চার্জ',tk(b.din))}${b.fixed?ln('ফিক্সড টাকা (মাসিক)',tk(b.meal)):ln('মিল ('+mealCount(s.id,m)+'টি)',tk(b.meal))}${b.items.map(i=>ln(i.name,tk(i.amt))).join('')}${b.cancelled?ln('এই মাসের বিল','<span class="tag">বাতিল</span>'):b.gen?ln('বিল','<span class="tag">জেনারেটেড</span>'):''}${ln('এই মাসের মোট বিল',tk(b.total),1)}${ln('জমা হয়েছে',tk(b.paid))}${b.disc>0?ln('ছাড় (Discount)',tk(b.disc)):''}${(()=>{const a=db.pays.filter(p=>p.sid==s.id&&p.month==m);return a.length?`<div style="font-size:12px;color:var(--m);padding:4px 0">কিস্তি: ${a.map(p=>tk(p.amt)+' ('+String(p.date).slice(5)+')').join(' + ')}</div>`:''})()}${ln('এই মাসের বাকি',tk(Math.max(0,b.due)))}${ln('পূর্বের বকেয়া',tk(pd))}${ln('এখন দিতে হবে',tk(now),1)}
</div>`}).join('')||'<div class="card">এই নামে কোনো স্টুডেন্ট পাওয়া যায়নি</div>'):''}
<div class="card"><div class="row"><b style="flex:1">সব সদস্যের মাসিক হিসাব</b>${fsel('fh',HF)}${fsel('ft',TF)}<button class="s noprint keep" onclick="print()">🖨 প্রিন্ট</button><button class="s noprint keep" onclick="csv()">⬇ CSV</button></div><div class="wrap"><table><tr><th>নাম</th><th>রুম ভাড়া</th><th>ডাইনিং</th><th>মিল (সংখ্যা)</th><th>মিল খরচ</th><th>অন্যান্য</th><th>মোট</th><th>জমা</th><th>এই মাসের বকেয়া</th><th>পূর্বের বকেয়া</th><th class="noprint"></th></tr>${L.map(s=>{const b=bill(s,m);return`<tr><td>${s.name}<br><small style="color:var(--m)">ID: ${s.sid} · ${TL[s.type]} · ${(room(s.room)||{h:'boys'}).h=='girls'?'মেয়ে':'ছেলে'}</small></td><td>${tk(b.rent)}</td><td>${tk(b.din)}</td><td>${b.fixed?'ফিক্সড':mealCount(s.id,m)}</td><td>${tk(b.meal)}</td><td>${tk(b.extra)}</td><td><b>${tk(b.total)}</b></td><td>${tk(b.paid)}${b.due<=0&&!b.cancelled&&b.paid>0?(a=>a.length?'<div style="font-size:11px;color:var(--m);margin-top:3px;white-space:nowrap">'+a.map(p=>tk(p.amt)+' ('+String(p.date).slice(5)+')').join(' + ')+'</div>':'')(db.pays.filter(p=>p.sid==s.id&&p.month==m)):''}</td><td>${b.cancelled?'<span class="tag">বিল বাতিল</span>':`<span class="tag ${b.due>0?'r':'g'}">${b.due>0?tk(b.due):'পরিশোধিত'}</span>`}</td><td>${tk(prevDue(s,m))}</td><td class="noprint"><button class="xs g" onclick="pay('${s.id}','${m}')">পেমেন্ট</button></td></tr>`}).join('')}</table></div></div>
<div class="card"><b>পেমেন্ট ইতিহাস</b><div class="wrap"><table><tr><th>তারিখ</th><th>স্টুডেন্ট</th><th>মাস</th><th>পরিমাণ</th><th></th></tr>${db.pays.slice().reverse().slice(0,30).map(p=>`<tr><td>${p.date}</td><td>${sname(p.sid)}</td><td>${p.month}</td><td>${tk(p.amt)}</td><td style="white-space:nowrap"><button class="xs g keep" onclick="showReceipt('${p.txn}')">🧾 রিসিট</button></td></tr>`).join('')||'<tr><td colspan=5>কোনো পেমেন্ট নেই</td></tr>'}</table></div></div>`};
/* QR generator: QRCode for JavaScript (c) 2009 Kazuhiko Arase, MIT license */
const QRX=(function(){const M={},C={};function R(n){n=n.replace('./','');if(C[n])return C[n].exports;const m={exports:{}};C[n]=m;M[n](m,m.exports,R);return m.exports}
M['QRMode']=function(module,exports,require){module.exports = {
    MODE_NUMBER :       1 << 0,
    MODE_ALPHA_NUM :    1 << 1,
    MODE_8BIT_BYTE :    1 << 2,
    MODE_KANJI :        1 << 3
};
};
M['QRErrorCorrectLevel']=function(module,exports,require){module.exports = {
	L : 1,
	M : 0,
	Q : 3,
	H : 2
};

};
M['QRMaskPattern']=function(module,exports,require){module.exports = {
	PATTERN000 : 0,
	PATTERN001 : 1,
	PATTERN010 : 2,
	PATTERN011 : 3,
	PATTERN100 : 4,
	PATTERN101 : 5,
	PATTERN110 : 6,
	PATTERN111 : 7
};
};
M['QRMath']=function(module,exports,require){var QRMath = {

	glog : function(n) {
	
		if (n < 1) {
			throw new Error("glog(" + n + ")");
		}
		
		return QRMath.LOG_TABLE[n];
	},
	
	gexp : function(n) {
	
		while (n < 0) {
			n += 255;
		}
	
		while (n >= 256) {
			n -= 255;
		}
	
		return QRMath.EXP_TABLE[n];
	},
	
	EXP_TABLE : new Array(256),
	
	LOG_TABLE : new Array(256)

};
	
for (var i = 0; i < 8; i++) {
	QRMath.EXP_TABLE[i] = 1 << i;
}
for (var i = 8; i < 256; i++) {
	QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
		^ QRMath.EXP_TABLE[i - 5]
		^ QRMath.EXP_TABLE[i - 6]
		^ QRMath.EXP_TABLE[i - 8];
}
for (var i = 0; i < 255; i++) {
	QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}

module.exports = QRMath;
};
M['QRPolynomial']=function(module,exports,require){var QRMath = require('./QRMath');

function QRPolynomial(num, shift) {
	if (num.length === undefined) {
		throw new Error(num.length + "/" + shift);
	}

	var offset = 0;

	while (offset < num.length && num[offset] === 0) {
		offset++;
	}

	this.num = new Array(num.length - offset + shift);
	for (var i = 0; i < num.length - offset; i++) {
		this.num[i] = num[i + offset];
	}
}

QRPolynomial.prototype = {

	get : function(index) {
		return this.num[index];
	},
	
	getLength : function() {
		return this.num.length;
	},
	
	multiply : function(e) {
	
		var num = new Array(this.getLength() + e.getLength() - 1);
	
		for (var i = 0; i < this.getLength(); i++) {
			for (var j = 0; j < e.getLength(); j++) {
				num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
			}
		}
	
		return new QRPolynomial(num, 0);
	},
	
	mod : function(e) {
	
		if (this.getLength() - e.getLength() < 0) {
			return this;
		}
	
		var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
	
		var num = new Array(this.getLength() );
		
		for (var i = 0; i < this.getLength(); i++) {
			num[i] = this.get(i);
		}
		
		for (var x = 0; x < e.getLength(); x++) {
			num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
		}
	
		// recursive call
		return new QRPolynomial(num, 0).mod(e);
	}
};

module.exports = QRPolynomial;
};
M['QRRSBlock']=function(module,exports,require){var QRErrorCorrectLevel = require('./QRErrorCorrectLevel');

function QRRSBlock(totalCount, dataCount) {
	this.totalCount = totalCount;
	this.dataCount  = dataCount;
}

QRRSBlock.RS_BLOCK_TABLE = [

	// L
	// M
	// Q
	// H

	// 1
	[1, 26, 19],
	[1, 26, 16],
	[1, 26, 13],
	[1, 26, 9],
	
	// 2
	[1, 44, 34],
	[1, 44, 28],
	[1, 44, 22],
	[1, 44, 16],

	// 3
	[1, 70, 55],
	[1, 70, 44],
	[2, 35, 17],
	[2, 35, 13],

	// 4		
	[1, 100, 80],
	[2, 50, 32],
	[2, 50, 24],
	[4, 25, 9],
	
	// 5
	[1, 134, 108],
	[2, 67, 43],
	[2, 33, 15, 2, 34, 16],
	[2, 33, 11, 2, 34, 12],
	
	// 6
	[2, 86, 68],
	[4, 43, 27],
	[4, 43, 19],
	[4, 43, 15],
	
	// 7		
	[2, 98, 78],
	[4, 49, 31],
	[2, 32, 14, 4, 33, 15],
	[4, 39, 13, 1, 40, 14],
	
	// 8
	[2, 121, 97],
	[2, 60, 38, 2, 61, 39],
	[4, 40, 18, 2, 41, 19],
	[4, 40, 14, 2, 41, 15],
	
	// 9
	[2, 146, 116],
	[3, 58, 36, 2, 59, 37],
	[4, 36, 16, 4, 37, 17],
	[4, 36, 12, 4, 37, 13],
	
	// 10		
	[2, 86, 68, 2, 87, 69],
	[4, 69, 43, 1, 70, 44],
	[6, 43, 19, 2, 44, 20],
	[6, 43, 15, 2, 44, 16],

	// 11
	[4, 101, 81],
	[1, 80, 50, 4, 81, 51],
	[4, 50, 22, 4, 51, 23],
	[3, 36, 12, 8, 37, 13],

	// 12
	[2, 116, 92, 2, 117, 93],
	[6, 58, 36, 2, 59, 37],
	[4, 46, 20, 6, 47, 21],
	[7, 42, 14, 4, 43, 15],

	// 13
	[4, 133, 107],
	[8, 59, 37, 1, 60, 38],
	[8, 44, 20, 4, 45, 21],
	[12, 33, 11, 4, 34, 12],

	// 14
	[3, 145, 115, 1, 146, 116],
	[4, 64, 40, 5, 65, 41],
	[11, 36, 16, 5, 37, 17],
	[11, 36, 12, 5, 37, 13],

	// 15
	[5, 109, 87, 1, 110, 88],
	[5, 65, 41, 5, 66, 42],
	[5, 54, 24, 7, 55, 25],
	[11, 36, 12],

	// 16
	[5, 122, 98, 1, 123, 99],
	[7, 73, 45, 3, 74, 46],
	[15, 43, 19, 2, 44, 20],
	[3, 45, 15, 13, 46, 16],

	// 17
	[1, 135, 107, 5, 136, 108],
	[10, 74, 46, 1, 75, 47],
	[1, 50, 22, 15, 51, 23],
	[2, 42, 14, 17, 43, 15],

	// 18
	[5, 150, 120, 1, 151, 121],
	[9, 69, 43, 4, 70, 44],
	[17, 50, 22, 1, 51, 23],
	[2, 42, 14, 19, 43, 15],

	// 19
	[3, 141, 113, 4, 142, 114],
	[3, 70, 44, 11, 71, 45],
	[17, 47, 21, 4, 48, 22],
	[9, 39, 13, 16, 40, 14],

	// 20
	[3, 135, 107, 5, 136, 108],
	[3, 67, 41, 13, 68, 42],
	[15, 54, 24, 5, 55, 25],
	[15, 43, 15, 10, 44, 16],

	// 21
	[4, 144, 116, 4, 145, 117],
	[17, 68, 42],
	[17, 50, 22, 6, 51, 23],
	[19, 46, 16, 6, 47, 17],

	// 22
	[2, 139, 111, 7, 140, 112],
	[17, 74, 46],
	[7, 54, 24, 16, 55, 25],
	[34, 37, 13],

	// 23
	[4, 151, 121, 5, 152, 122],
	[4, 75, 47, 14, 76, 48],
	[11, 54, 24, 14, 55, 25],
	[16, 45, 15, 14, 46, 16],

	// 24
	[6, 147, 117, 4, 148, 118],
	[6, 73, 45, 14, 74, 46],
	[11, 54, 24, 16, 55, 25],
	[30, 46, 16, 2, 47, 17],

	// 25
	[8, 132, 106, 4, 133, 107],
	[8, 75, 47, 13, 76, 48],
	[7, 54, 24, 22, 55, 25],
	[22, 45, 15, 13, 46, 16],

	// 26
	[10, 142, 114, 2, 143, 115],
	[19, 74, 46, 4, 75, 47],
	[28, 50, 22, 6, 51, 23],
	[33, 46, 16, 4, 47, 17],

	// 27
	[8, 152, 122, 4, 153, 123],
	[22, 73, 45, 3, 74, 46],
	[8, 53, 23, 26, 54, 24],
	[12, 45, 15, 28, 46, 16],

	// 28
	[3, 147, 117, 10, 148, 118],
	[3, 73, 45, 23, 74, 46],
	[4, 54, 24, 31, 55, 25],
	[11, 45, 15, 31, 46, 16],

	// 29
	[7, 146, 116, 7, 147, 117],
	[21, 73, 45, 7, 74, 46],
	[1, 53, 23, 37, 54, 24],
	[19, 45, 15, 26, 46, 16],

	// 30
	[5, 145, 115, 10, 146, 116],
	[19, 75, 47, 10, 76, 48],
	[15, 54, 24, 25, 55, 25],
	[23, 45, 15, 25, 46, 16],

	// 31
	[13, 145, 115, 3, 146, 116],
	[2, 74, 46, 29, 75, 47],
	[42, 54, 24, 1, 55, 25],
	[23, 45, 15, 28, 46, 16],

	// 32
	[17, 145, 115],
	[10, 74, 46, 23, 75, 47],
	[10, 54, 24, 35, 55, 25],
	[19, 45, 15, 35, 46, 16],

	// 33
	[17, 145, 115, 1, 146, 116],
	[14, 74, 46, 21, 75, 47],
	[29, 54, 24, 19, 55, 25],
	[11, 45, 15, 46, 46, 16],

	// 34
	[13, 145, 115, 6, 146, 116],
	[14, 74, 46, 23, 75, 47],
	[44, 54, 24, 7, 55, 25],
	[59, 46, 16, 1, 47, 17],

	// 35
	[12, 151, 121, 7, 152, 122],
	[12, 75, 47, 26, 76, 48],
	[39, 54, 24, 14, 55, 25],
	[22, 45, 15, 41, 46, 16],

	// 36
	[6, 151, 121, 14, 152, 122],
	[6, 75, 47, 34, 76, 48],
	[46, 54, 24, 10, 55, 25],
	[2, 45, 15, 64, 46, 16],

	// 37
	[17, 152, 122, 4, 153, 123],
	[29, 74, 46, 14, 75, 47],
	[49, 54, 24, 10, 55, 25],
	[24, 45, 15, 46, 46, 16],

	// 38
	[4, 152, 122, 18, 153, 123],
	[13, 74, 46, 32, 75, 47],
	[48, 54, 24, 14, 55, 25],
	[42, 45, 15, 32, 46, 16],

	// 39
	[20, 147, 117, 4, 148, 118],
	[40, 75, 47, 7, 76, 48],
	[43, 54, 24, 22, 55, 25],
	[10, 45, 15, 67, 46, 16],

	// 40
	[19, 148, 118, 6, 149, 119],
	[18, 75, 47, 31, 76, 48],
	[34, 54, 24, 34, 55, 25],
	[20, 45, 15, 61, 46, 16]
];

QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
	
	var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
	
	if (rsBlock === undefined) {
		throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
	}

	var length = rsBlock.length / 3;
	
	var list = [];
	
	for (var i = 0; i < length; i++) {

		var count = rsBlock[i * 3 + 0];
		var totalCount = rsBlock[i * 3 + 1];
		var dataCount  = rsBlock[i * 3 + 2];

		for (var j = 0; j < count; j++) {
			list.push(new QRRSBlock(totalCount, dataCount) );	
		}
	}
	
	return list;
};

QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {

	switch(errorCorrectLevel) {
	case QRErrorCorrectLevel.L :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
	case QRErrorCorrectLevel.M :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
	case QRErrorCorrectLevel.Q :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
	case QRErrorCorrectLevel.H :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
	default :
		return undefined;
	}
};

module.exports = QRRSBlock;
};
M['QRBitBuffer']=function(module,exports,require){function QRBitBuffer() {
	this.buffer = [];
	this.length = 0;
}

QRBitBuffer.prototype = {

	get : function(index) {
		var bufIndex = Math.floor(index / 8);
		return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
	},
	
	put : function(num, length) {
		for (var i = 0; i < length; i++) {
			this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
		}
	},
	
	getLengthInBits : function() {
		return this.length;
	},
	
	putBit : function(bit) {
	
		var bufIndex = Math.floor(this.length / 8);
		if (this.buffer.length <= bufIndex) {
			this.buffer.push(0);
		}
	
		if (bit) {
			this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
		}
	
		this.length++;
	}
};

module.exports = QRBitBuffer;
};
M['QR8bitByte']=function(module,exports,require){var QRMode = require('./QRMode');

function QR8bitByte(data) {
	this.mode = QRMode.MODE_8BIT_BYTE;
	this.data = data;
}

QR8bitByte.prototype = {

	getLength : function() {
		return this.data.length;
	},
	
	write : function(buffer) {
		for (var i = 0; i < this.data.length; i++) {
			// not JIS ...
			buffer.put(this.data.charCodeAt(i), 8);
		}
	}
};

module.exports = QR8bitByte;
};
M['QRUtil']=function(module,exports,require){var QRMode = require('./QRMode');
var QRPolynomial = require('./QRPolynomial');
var QRMath = require('./QRMath');
var QRMaskPattern = require('./QRMaskPattern');

var QRUtil = {

    PATTERN_POSITION_TABLE : [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],        
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
    ],

    G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
    G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),

    getBCHTypeInfo : function(data) {
        var d = data << 10;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );    
        }
        return ( (data << 10) | d) ^ QRUtil.G15_MASK;
    },

    getBCHTypeNumber : function(data) {
        var d = data << 12;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );    
        }
        return (data << 12) | d;
    },

    getBCHDigit : function(data) {

        var digit = 0;

        while (data !== 0) {
            digit++;
            data >>>= 1;
        }

        return digit;
    },

    getPatternPosition : function(typeNumber) {
        return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
    },

    getMask : function(maskPattern, i, j) {
        
        switch (maskPattern) {
            
        case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
        case QRMaskPattern.PATTERN001 : return i % 2 === 0;
        case QRMaskPattern.PATTERN010 : return j % 3 === 0;
        case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
        case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
        case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
        case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
        case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;

        default :
            throw new Error("bad maskPattern:" + maskPattern);
        }
    },

    getErrorCorrectPolynomial : function(errorCorrectLength) {

        var a = new QRPolynomial([1], 0);

        for (var i = 0; i < errorCorrectLength; i++) {
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
        }

        return a;
    },

    getLengthInBits : function(mode, type) {

        if (1 <= type && type < 10) {

            // 1 - 9

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 10;
            case QRMode.MODE_ALPHA_NUM  : return 9;
            case QRMode.MODE_8BIT_BYTE  : return 8;
            case QRMode.MODE_KANJI      : return 8;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 27) {

            // 10 - 26

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 12;
            case QRMode.MODE_ALPHA_NUM  : return 11;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 10;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 41) {

            // 27 - 40

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 14;
            case QRMode.MODE_ALPHA_NUM  : return 13;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 12;
            default :
                throw new Error("mode:" + mode);
            }

        } else {
            throw new Error("type:" + type);
        }
    },

    getLostPoint : function(qrCode) {
        
        var moduleCount = qrCode.getModuleCount();
        var lostPoint = 0;
        var row = 0; 
        var col = 0;

        
        // LEVEL1
        
        for (row = 0; row < moduleCount; row++) {

            for (col = 0; col < moduleCount; col++) {

                var sameCount = 0;
                var dark = qrCode.isDark(row, col);

                for (var r = -1; r <= 1; r++) {

                    if (row + r < 0 || moduleCount <= row + r) {
                        continue;
                    }

                    for (var c = -1; c <= 1; c++) {

                        if (col + c < 0 || moduleCount <= col + c) {
                            continue;
                        }

                        if (r === 0 && c === 0) {
                            continue;
                        }

                        if (dark === qrCode.isDark(row + r, col + c) ) {
                            sameCount++;
                        }
                    }
                }

                if (sameCount > 5) {
                    lostPoint += (3 + sameCount - 5);
                }
            }
        }

        // LEVEL2

        for (row = 0; row < moduleCount - 1; row++) {
            for (col = 0; col < moduleCount - 1; col++) {
                var count = 0;
                if (qrCode.isDark(row,     col    ) ) count++;
                if (qrCode.isDark(row + 1, col    ) ) count++;
                if (qrCode.isDark(row,     col + 1) ) count++;
                if (qrCode.isDark(row + 1, col + 1) ) count++;
                if (count === 0 || count === 4) {
                    lostPoint += 3;
                }
            }
        }

        // LEVEL3

        for (row = 0; row < moduleCount; row++) {
            for (col = 0; col < moduleCount - 6; col++) {
                if (qrCode.isDark(row, col) && 
                        !qrCode.isDark(row, col + 1) && 
                         qrCode.isDark(row, col + 2) && 
                         qrCode.isDark(row, col + 3) && 
                         qrCode.isDark(row, col + 4) && 
                        !qrCode.isDark(row, col + 5) && 
                         qrCode.isDark(row, col + 6) ) {
                    lostPoint += 40;
                }
            }
        }

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount - 6; row++) {
                if (qrCode.isDark(row, col) &&
                        !qrCode.isDark(row + 1, col) &&
                         qrCode.isDark(row + 2, col) &&
                         qrCode.isDark(row + 3, col) &&
                         qrCode.isDark(row + 4, col) &&
                        !qrCode.isDark(row + 5, col) &&
                         qrCode.isDark(row + 6, col) ) {
                    lostPoint += 40;
                }
            }
        }

        // LEVEL4
        
        var darkCount = 0;

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount; row++) {
                if (qrCode.isDark(row, col) ) {
                    darkCount++;
                }
            }
        }
        
        var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;

        return lostPoint;       
    }

};

module.exports = QRUtil;
};
M['index']=function(module,exports,require){//---------------------------------------------------------------------
// QRCode for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//   http://www.opensource.org/licenses/mit-license.php
//
// The word "QR Code" is registered trademark of 
// DENSO WAVE INCORPORATED
//   http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------
// Modified to work in node for this project (and some refactoring)
//---------------------------------------------------------------------

var QR8bitByte = require('./QR8bitByte');
var QRUtil = require('./QRUtil');
var QRPolynomial = require('./QRPolynomial');
var QRRSBlock = require('./QRRSBlock');
var QRBitBuffer = require('./QRBitBuffer');

function QRCode(typeNumber, errorCorrectLevel) {
	this.typeNumber = typeNumber;
	this.errorCorrectLevel = errorCorrectLevel;
	this.modules = null;
	this.moduleCount = 0;
	this.dataCache = null;
	this.dataList = [];
}

QRCode.prototype = {
	
	addData : function(data) {
		var newData = new QR8bitByte(data);
		this.dataList.push(newData);
		this.dataCache = null;
	},
	
	isDark : function(row, col) {
		if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
			throw new Error(row + "," + col);
		}
		return this.modules[row][col];
	},

	getModuleCount : function() {
		return this.moduleCount;
	},
	
	make : function() {
		// Calculate automatically typeNumber if provided is < 1
		if (this.typeNumber < 1 ){
			var typeNumber = 1;
			for (typeNumber = 1; typeNumber < 40; typeNumber++) {
				var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);

				var buffer = new QRBitBuffer();
				var totalDataCount = 0;
				for (var i = 0; i < rsBlocks.length; i++) {
					totalDataCount += rsBlocks[i].dataCount;
				}

				for (var x = 0; x < this.dataList.length; x++) {
					var data = this.dataList[x];
					buffer.put(data.mode, 4);
					buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
					data.write(buffer);
				}
				if (buffer.getLengthInBits() <= totalDataCount * 8)
					break;
			}
			this.typeNumber = typeNumber;
		}
		this.makeImpl(false, this.getBestMaskPattern() );
	},
	
	makeImpl : function(test, maskPattern) {
		
		this.moduleCount = this.typeNumber * 4 + 17;
		this.modules = new Array(this.moduleCount);
		
		for (var row = 0; row < this.moduleCount; row++) {
			
			this.modules[row] = new Array(this.moduleCount);
			
			for (var col = 0; col < this.moduleCount; col++) {
				this.modules[row][col] = null;//(col + row) % 3;
			}
		}
	
		this.setupPositionProbePattern(0, 0);
		this.setupPositionProbePattern(this.moduleCount - 7, 0);
		this.setupPositionProbePattern(0, this.moduleCount - 7);
		this.setupPositionAdjustPattern();
		this.setupTimingPattern();
		this.setupTypeInfo(test, maskPattern);
		
		if (this.typeNumber >= 7) {
			this.setupTypeNumber(test);
		}
	
		if (this.dataCache === null) {
			this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
		}
	
		this.mapData(this.dataCache, maskPattern);
	},

	setupPositionProbePattern : function(row, col)  {
		
		for (var r = -1; r <= 7; r++) {
			
			if (row + r <= -1 || this.moduleCount <= row + r) continue;
			
			for (var c = -1; c <= 7; c++) {
				
				if (col + c <= -1 || this.moduleCount <= col + c) continue;
				
				if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) || 
                     (0 <= c && c <= 6 && (r === 0 || r === 6) ) || 
                     (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
					this.modules[row + r][col + c] = true;
				} else {
					this.modules[row + r][col + c] = false;
				}
			}		
		}		
	},
	
	getBestMaskPattern : function() {
	
		var minLostPoint = 0;
		var pattern = 0;
	
		for (var i = 0; i < 8; i++) {
			
			this.makeImpl(true, i);
	
			var lostPoint = QRUtil.getLostPoint(this);
	
			if (i === 0 || minLostPoint >  lostPoint) {
				minLostPoint = lostPoint;
				pattern = i;
			}
		}
	
		return pattern;
	},
	
	createMovieClip : function(target_mc, instance_name, depth) {
	
		var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
		var cs = 1;
	
		this.make();

		for (var row = 0; row < this.modules.length; row++) {
			
			var y = row * cs;
			
			for (var col = 0; col < this.modules[row].length; col++) {
	
				var x = col * cs;
				var dark = this.modules[row][col];
			
				if (dark) {
					qr_mc.beginFill(0, 100);
					qr_mc.moveTo(x, y);
					qr_mc.lineTo(x + cs, y);
					qr_mc.lineTo(x + cs, y + cs);
					qr_mc.lineTo(x, y + cs);
					qr_mc.endFill();
				}
			}
		}
		
		return qr_mc;
	},

	setupTimingPattern : function() {
		
		for (var r = 8; r < this.moduleCount - 8; r++) {
			if (this.modules[r][6] !== null) {
				continue;
			}
			this.modules[r][6] = (r % 2 === 0);
		}
	
		for (var c = 8; c < this.moduleCount - 8; c++) {
			if (this.modules[6][c] !== null) {
				continue;
			}
			this.modules[6][c] = (c % 2 === 0);
		}
	},
	
	setupPositionAdjustPattern : function() {
	
		var pos = QRUtil.getPatternPosition(this.typeNumber);
		
		for (var i = 0; i < pos.length; i++) {
		
			for (var j = 0; j < pos.length; j++) {
			
				var row = pos[i];
				var col = pos[j];
				
				if (this.modules[row][col] !== null) {
					continue;
				}
				
				for (var r = -2; r <= 2; r++) {
				
					for (var c = -2; c <= 2; c++) {
					
						if (Math.abs(r) === 2 || 
                            Math.abs(c) === 2 ||
                            (r === 0 && c === 0) ) {
							this.modules[row + r][col + c] = true;
						} else {
							this.modules[row + r][col + c] = false;
						}
					}
				}
			}
		}
	},
	
	setupTypeNumber : function(test) {
	
		var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
        var mod;
	
		for (var i = 0; i < 18; i++) {
			mod = (!test && ( (bits >> i) & 1) === 1);
			this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
		}
	
		for (var x = 0; x < 18; x++) {
			mod = (!test && ( (bits >> x) & 1) === 1);
			this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
		}
	},
	
	setupTypeInfo : function(test, maskPattern) {
	
		var data = (this.errorCorrectLevel << 3) | maskPattern;
		var bits = QRUtil.getBCHTypeInfo(data);
        var mod;
	
		// vertical		
		for (var v = 0; v < 15; v++) {
	
			mod = (!test && ( (bits >> v) & 1) === 1);
	
			if (v < 6) {
				this.modules[v][8] = mod;
			} else if (v < 8) {
				this.modules[v + 1][8] = mod;
			} else {
				this.modules[this.moduleCount - 15 + v][8] = mod;
			}
		}
	
		// horizontal
		for (var h = 0; h < 15; h++) {
	
			mod = (!test && ( (bits >> h) & 1) === 1);
			
			if (h < 8) {
				this.modules[8][this.moduleCount - h - 1] = mod;
			} else if (h < 9) {
				this.modules[8][15 - h - 1 + 1] = mod;
			} else {
				this.modules[8][15 - h - 1] = mod;
			}
		}
	
		// fixed module
		this.modules[this.moduleCount - 8][8] = (!test);
	
	},
	
	mapData : function(data, maskPattern) {
		
		var inc = -1;
		var row = this.moduleCount - 1;
		var bitIndex = 7;
		var byteIndex = 0;
		
		for (var col = this.moduleCount - 1; col > 0; col -= 2) {
	
			if (col === 6) col--;
	
			while (true) {
	
				for (var c = 0; c < 2; c++) {
					
					if (this.modules[row][col - c] === null) {
						
						var dark = false;
	
						if (byteIndex < data.length) {
							dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
						}
	
						var mask = QRUtil.getMask(maskPattern, row, col - c);
	
						if (mask) {
							dark = !dark;
						}
						
						this.modules[row][col - c] = dark;
						bitIndex--;
	
						if (bitIndex === -1) {
							byteIndex++;
							bitIndex = 7;
						}
					}
				}
								
				row += inc;
	
				if (row < 0 || this.moduleCount <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
		
	}

};

QRCode.PAD0 = 0xEC;
QRCode.PAD1 = 0x11;

QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
	
	var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
	
	var buffer = new QRBitBuffer();
	
	for (var i = 0; i < dataList.length; i++) {
		var data = dataList[i];
		buffer.put(data.mode, 4);
		buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
		data.write(buffer);
	}

	// calc num max data.
	var totalDataCount = 0;
	for (var x = 0; x < rsBlocks.length; x++) {
		totalDataCount += rsBlocks[x].dataCount;
	}

	if (buffer.getLengthInBits() > totalDataCount * 8) {
		throw new Error("code length overflow. (" + 
            buffer.getLengthInBits() + 
            ">" +  
            totalDataCount * 8 + 
            ")");
	}

	// end code
	if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
		buffer.put(0, 4);
	}

	// padding
	while (buffer.getLengthInBits() % 8 !== 0) {
		buffer.putBit(false);
	}

	// padding
	while (true) {
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD0, 8);
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD1, 8);
	}

	return QRCode.createBytes(buffer, rsBlocks);
};

QRCode.createBytes = function(buffer, rsBlocks) {

	var offset = 0;
	
	var maxDcCount = 0;
	var maxEcCount = 0;
	
	var dcdata = new Array(rsBlocks.length);
	var ecdata = new Array(rsBlocks.length);
	
	for (var r = 0; r < rsBlocks.length; r++) {

		var dcCount = rsBlocks[r].dataCount;
		var ecCount = rsBlocks[r].totalCount - dcCount;

		maxDcCount = Math.max(maxDcCount, dcCount);
		maxEcCount = Math.max(maxEcCount, ecCount);
		
		dcdata[r] = new Array(dcCount);
		
		for (var i = 0; i < dcdata[r].length; i++) {
			dcdata[r][i] = 0xff & buffer.buffer[i + offset];
		}
		offset += dcCount;
		
		var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
		var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);

		var modPoly = rawPoly.mod(rsPoly);
		ecdata[r] = new Array(rsPoly.getLength() - 1);
		for (var x = 0; x < ecdata[r].length; x++) {
            var modIndex = x + modPoly.getLength() - ecdata[r].length;
			ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
		}

	}
	
	var totalCodeCount = 0;
	for (var y = 0; y < rsBlocks.length; y++) {
		totalCodeCount += rsBlocks[y].totalCount;
	}

	var data = new Array(totalCodeCount);
	var index = 0;

	for (var z = 0; z < maxDcCount; z++) {
		for (var s = 0; s < rsBlocks.length; s++) {
			if (z < dcdata[s].length) {
				data[index++] = dcdata[s][z];
			}
		}
	}

	for (var xx = 0; xx < maxEcCount; xx++) {
		for (var t = 0; t < rsBlocks.length; t++) {
			if (xx < ecdata[t].length) {
				data[index++] = ecdata[t][xx];
			}
		}
	}

	return data;

};

module.exports = QRCode;
};
return{QR:R('index'),EL:R('QRErrorCorrectLevel')}})();
const MON3=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],METHE={cash:'Cash',bkash:'bKash',nagad:'Nagad',bank:'Bank'};
const fmtD=d=>{const[y,m,x]=String(d).split('-');return x+' '+MON3[+m-1]+', '+y},fmtM=m=>{const[y,o]=String(m).split('-');return MON3[+o-1]+' - '+y},n2=x=>(+x).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
function newTxn(){let t;do{t=String(100000+Math.floor(Math.random()*900000))}while(db.pays.some(p=>p.txn==t));return t}
function qrSvg(t,px){const q=new QRX.QR(-1,QRX.EL.M);q.addData(t);q.make();const n=q.getModuleCount(),b=2;let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.modules[r][c])d+='M'+(c+b)+' '+(r+b)+'h1v1h-1z';return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n+2*b} ${n+2*b}" width="${px}" height="${px}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}
const ICO={loc:'<svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',tel:'<svg width="17" height="17" viewBox="0 0 24 24" fill="#fff"><path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm5 18.2a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2zM7.5 5v11h9V5z"/></svg>',usr:'<svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 13.2a8 8 0 0 1-6-2.7c.1-2 4-3.1 6-3.1s5.9 1.1 6 3.1a8 8 0 0 1-6 2.7z"/></svg>',ph:'<svg width="13" height="13" viewBox="0 0 24 24" fill="#555"><path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm5 18.2a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2zM7.5 5v11h9V5z"/></svg>'};
function rcHtml(txn){const R=db.pays.filter(p=>p.txn==txn).sort((a,b)=>String(a.month).localeCompare(b.month));if(!R.length)return'';const p0=R[0],s=stu(p0.sid)||(db.inactive||[]).find(x=>x.id==p0.sid)||{name:'—',sid:'',phone:''},r=room(s.room),S=db.set,paid=R.reduce((a,p)=>a+ +p.amt,0),dsc=R.reduce((a,p)=>a+(+p.disc||0),0),
due=p0.dueAfter!=null?p0.dueAfter:dueList(s,R[R.length-1].month).reduce((a,x)=>a+x[1],0),by=(p0.by||'').trim()||'—',ST={full:'Paid',partial:'Partial',advance:'Advance'},meth=METHE[p0.method]||'Cash',
ascii=x=>String(x||'').replace(/[^\x20-\x7E]/g,'').replace(/\|/g,'/'),
qt='TXN:'+txn+'|ID:'+ascii(s.sid)+'|PAID:'+paid.toFixed(2)+'|DATE:'+p0.date+'|BY:'+ascii(by);
const logo=S.logo?`<img src="${S.logo}" alt="logo" style="max-height:74px;max-width:230px">`:`<div style="display:flex;align-items:center;gap:10px"><div class="rc-badge">🏠</div><div><b style="font-size:21px;color:#dc2626;line-height:1.1;display:block">${esc(S.hname||'Hostel')}</b><small style="color:#444">${esc(S.htag||'')}</small></div></div>`;
return`<div class="rcpt" id="rcpt"><div class="rc-h"><div>${logo}</div><div style="text-align:right"><div style="color:#2563eb;font-weight:800;font-size:19px;letter-spacing:.5px">RECEIPT</div><div style="font-size:13px"><b>#:</b> ${txn}</div><div style="font-size:13px"><b>Date:</b> ${fmtD(p0.date)}</div></div></div>
<div class="rc-s"><div><div style="font-size:21px;font-weight:800;color:#1d2433">${esc(s.name)}</div><div class="rc-l">Student ID: <span style="color:#dc2626">${esc(s.sid)}</span></div><div class="rc-l" style="color:#444">Hostel: ${r?(r.h=='girls'?'Girls':'Boys')+' Hostel':'Dining Only'}</div><div class="rc-l" style="color:#444">Room: ${r?r.no:'—'}</div><div class="rc-l">${ICO.ph} ${esc(s.phone||'')}</div></div><div>${qrSvg(qt,92)}</div></div>
<div class="rc-t"><table><tr><th>Room</th><th>Status</th><th>Type</th><th>Month</th><th>Fee</th><th>Discount</th><th style="text-align:right">Amount</th></tr>${R.map(p=>`<tr><td data-l="Room">${r?r.no:'—'}</td><td data-l="Status">${ST[p.type]||'Paid'}</td><td data-l="Type">Hostel Bill</td><td data-l="Month">${fmtM(p.month)}</td><td data-l="Fee">${Math.round(p.fee!=null?p.fee:bill(s,p.month).total)}</td><td data-l="Discount">${n2(p.disc||0)}</td><td data-l="Amount" style="text-align:right">${n2(p.amt)}</td></tr>`).join('')}</table></div>${p0.note?`<div style="padding:10px 22px 0;font-size:12px;color:#555"><b>Note:</b> ${esc(p0.note)}</div>`:''}
<div class="rc-b"><div class="rc-ty"><b>Thank you for your payment!</b><br>This is a system-generated receipt and does not require a signature.</div><div class="rc-sum"><div><span>Discount:</span><span>${n2(dsc)}</span></div><div><span>Total Due:</span><span>${n2(due)}</span></div><div><span>Payment Method:</span><span>${meth}</span></div><div class="rc-tp"><span>Total Paid:</span><span>${n2(paid)}</span></div></div></div>
<div class="rc-f"><span>${ICO.loc} ${esc(S.haddr||'')}</span><span>${ICO.tel} ${esc(S.hphone||'')}</span><span>${ICO.usr} Received By: ${esc(by)}</span></div></div>`}
function showReceipt(txn){const html=rcHtml(txn);if(!html)return toast('রিসিট পাওয়া যায়নি');const b=$('box');b.className='wide';b.style.maxWidth='800px';b.innerHTML=`<div class="row noprint" style="margin:0 0 10px"><b style="flex:1">🧾 মানি রিসিট</b><button onclick="rcPrint()">🖨 প্রিন্ট করুন</button><button class="s" onclick="closeM()">বাতিল করুন</button></div>${html}`;$('modal').classList.add('on')}
function rcPrint(){document.body.classList.add('rp');window.print()}window.addEventListener('afterprint',()=>document.body.classList.remove('rp'));
function bkExport(){if(DEMO){toast('ডেমো মোডে এটা বন্ধ');return}const o={app:'staymanager',ver:APP_VER,at:new Date().toISOString(),db};db.lastBackup=today();save();dl(JSON.stringify(o),'hostel-backup-'+today()+'.json','application/json');toast('✔ ব্যাকআপ ফাইল ডাউনলোড হচ্ছে');setTimeout(()=>go('set'),400)}
function bkImport(file){if(DEMO){toast('ডেমো মোডে এটা বন্ধ');return}if(!file)return;if((me()||{}).role!='admin'){toast('শুধু অ্যাডমিন ব্যাকআপ ফিরিয়ে আনতে পারবেন');return}const r=new FileReader();r.onload=()=>{let o;try{o=JSON.parse(String(r.result).replace(/^\ufeff/,''))}catch(e){return alert('ফাইলটা ঠিক নয় — এটা হোস্টেল ব্যাকআপ (.json) ফাইল নয়।')}
const d=o&&o.app=='staymanager'?o.db:null;if(!d||!Array.isArray(d.students)||!Array.isArray(d.rooms))return alert('এটা এই সিস্টেমের ব্যাকআপ ফাইল নয়।');
if(!confirm('ব্যাকআপ থেকে ফিরিয়ে আনবেন?\n\nব্যাকআপের তারিখ: '+String(o.at||'').slice(0,10)+'\nস্টুডেন্ট: '+d.students.length+' জন, পেমেন্ট: '+(d.pays||[]).length+'টি\n\nএই ডিভাইসের বর্তমান সব তথ্য মুছে ব্যাকআপের তথ্য বসবে।'))return;
db=d;try{mig()}catch(e){}save();location.reload()};r.readAsText(file)}
function bkCard(){const days=db.lastBackup?Math.round((new Date(today())-new Date(db.lastBackup))/864e5):null;return`<div class="card"><b>💾 ডেটা ব্যাকআপ ও সংস্করণ</b>
${STORE_OK?'':'<p style="color:#b91c1c;font-weight:700;margin:8px 0">⚠ এই ব্রাউজারে ডেটা সেভ হচ্ছে না (ফাইল ভিউয়ার বা প্রাইভেট মোডে খুললে এমন হয়)। Chrome বা Safari ব্রাউজারে ফাইল খুলুন।</p>'}
<p style="color:var(--m);font-size:13px;margin:6px 0 10px">সব তথ্য শুধু <b>এই ব্রাউজারে, এই ডিভাইসে</b> সেভ থাকে — তাই শুধু index ফাইল পাঠালে ফোনে আগের ডাটা যায় না। ফোনে নিতে নিচের ✅ বাটনে ডাউনলোড করুন (ডাটাসহ ফাইল নামবে)। নতুন তথ্য যোগ করলে প্রতিবার আবার ডাউনলোড করে ফোনে নিন।</p>
${(me()||{}).role=='admin'?`<div class="row" style="margin-bottom:10px"><button class="keep g" onclick="dlApp()">✅ আপডেটসহ index.html ডাউনলোড (ফোনে নেওয়ার জন্য)</button></div>`:''}<div class="row"><button class="keep" onclick="bkExport()">⬇ ব্যাকআপ ডাউনলোড করুন</button><label class="s" style="padding:9px 16px;border-radius:10px;cursor:pointer;background:var(--bg);border:1px solid var(--b)">⬆ ব্যাকআপ ফিরিয়ে আনুন<input id="rsfile" type="file" accept=".json,application/json" style="display:none" onchange="bkImport(this.files[0]);this.value=''"></label></div>
<p style="font-size:13px;margin:10px 0 0;color:${days==null||days>7?'#b45309':'var(--m)'}">${db.lastBackup?'সর্বশেষ ব্যাকআপ: '+db.lastBackup+(days>7?' ('+days+' দিন আগে — নতুন ব্যাকআপ নিন)':''):'এখনও কোনো ব্যাকআপ নেওয়া হয়নি।'}</p>
<p style="font-size:12px;color:var(--m);margin:6px 0 0">অ্যাপের সংস্করণ: <b>${APP_VER}</b> — ফাইল আপডেট হয়েছে কি না এই নম্বর মিলিয়ে দেখুন।</p></div>`}
function rcSettings(){const S=db.set,t=(k,l,ph)=>`<div style="flex:1;min-width:200px"><small>${l}</small><input value="${esc(S[k]||'')}" placeholder="${ph||''}" onchange="db.set['${k}']=this.value;save();toast('সেভ হয়েছে')"></div>`;return`<div class="card"><b>🧾 রিসিটের তথ্য (হোস্টেলের নাম, ঠিকানা, ফোন, লোগো)</b><div class="row" style="margin-top:10px">${t('hname','হোস্টেলের নাম','Neer Hostel')}${t('htag','ট্যাগলাইন','Safe · Clean · Transparent')}${t('haddr','ঠিকানা (রিসিটের নিচে)','House, Road, Area')}${t('hphone','ফোন নম্বর','01XXXXXXXXX')}</div><div class="row" style="margin-top:10px"><div><small>লোগো (ছবি)</small><input type="file" accept="image/*" onchange="rcLogo(this.files[0])"></div>${S.logo?`<img src="${S.logo}" style="max-height:48px"><button class="d xs" onclick="delete db.set.logo;save();go('set')">লোগো মুছুন</button>`:''}</div></div>`}
function rcLogo(file){if(!file)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,320/im.width),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);db.set.logo=c.toDataURL('image/png');save();go('set');toast('লোগো সেভ হয়েছে')};im.src=r.result};r.readAsDataURL(file)}
const PT={full:'পূর্ণ',partial:'আংশিক',advance:'অগ্রিম'};
function dueList(s,m){const o=[];let c=mon(s.joined||m),i=0;while(c<=m&&i<120){const b=bill(s,c);if(b.due>0)o.push([c,b.due]);c=nextM(c);i++}return o}
function payAlloc(sid,m,amt,date,method,by,note,disc){disc=+disc||0;const s=stu(sid),L=dueList(s,m),tot=L.reduce((a,x)=>a+x[1],0),settle=amt+disc,type=settle>=tot-0.5?'full':'partial',rid=uid(),txn=newTxn(),da=Math.max(0,Math.round(tot-settle)),ex={rid,txn,by,dueAfter:da,note:note||''};let left=settle,dl=disc;
L.forEach(x=>{if(left<=0)return;const v=Math.min(x[1],left),dp=Math.min(dl,v);dl-=dp;db.pays.push({id:uid(),sid,month:x[0],amt:Math.round((v-dp)*100)/100,disc:Math.round(dp*100)/100,date,method,type,fee:Math.round(bill(s,x[0]).total),...ex});left-=v});
if(left>0.5)db.pays.push({id:uid(),sid,month:m,amt:Math.round(left*100)/100,disc:0,date,method,type:'advance',fee:Math.round(bill(s,m).total),...ex});save();return txn}
const PMS=[['cash','💵','Cash','নগদ'],['bkash','🌸','bKash','মোবাইল ব্যাংকিং'],['nagad','🟠','Nagad','মোবাইল ব্যাংকিং'],['bank','🏦','Bank','ট্রান্সফার']];
function pmSel(k){window._pm.method=k;document.querySelectorAll('.pmc').forEach(e=>e.classList.toggle('on',e.dataset.k==k))}
function pmCalc(){const P=window._pm,v=+$('pm_amt').value||0,d=+$('pm_disc').value||0,t=$('pm_typ');$('pm_rem').textContent=tk(Math.max(0,P.tot-v-d));const s=v+d;t.textContent=s<=0?'—':s>P.tot+0.5?'পূর্ণ + অগ্রিম':s>=P.tot-0.5?'পূর্ণ পরিশোধ':'আংশিক পেমেন্ট';t.className='tag '+(s>=P.tot-0.5&&s>0?'g':'y')}
function pmDT(){const on=$('pm_dt').checked,e=$('pm_disc');e.disabled=!on;$('pm_dtl').textContent=on?'চালু':'বন্ধ';$('pm_dtl').style.color=on?'#16a34a':'#64748b';if(on)e.focus();else{e.value=0;pmDisc()}}
function pmDisc(){const P=window._pm,d=+$('pm_disc').value||0,e=$('pm_amt');if(!e.dataset.m)e.value=Math.max(0,Math.round(P.tot-d));pmCalc()}
function pmSubmit(){const P=window._pm,amt=+$('pm_amt').value||0,disc=$('pm_dt').checked?(+$('pm_disc').value||0):0,by=$('pm_by').value.trim(),date=today(),note=$('pm_nt').checked?$('pm_note').value.trim():'';
if(amt<0||disc<0)return toast('টাকার পরিমাণ ঋণাত্মক হতে পারে না');if(!(amt+disc>0))return toast('পরিমাণ বা ছাড় — অন্তত একটা দিন');if(!by)return toast('টাকা গ্রহণকারীর নাম লিখুন');
if(disc>P.tot+0.5)return toast('ছাড় মোট বকেয়ার চেয়ে বেশি হতে পারে না');
if(amt+disc>P.tot+0.5&&!confirm('বকেয়ার চেয়ে ৳'+Math.round(amt+disc-P.tot)+' বেশি দিচ্ছেন। অতিরিক্ত টাকা '+P.m+' মাসের জমা (অগ্রিম) হিসেবে থাকবে। চালিয়ে যাবেন?'))return;
const tx=payAlloc(P.sid,P.m,amt,date,P.method,by,note,disc);closeM();save();go(cur);showReceipt(tx);toast(amt+disc>=P.tot-0.5?'পূর্ণ পেমেন্ট জমা হয়েছে':'আংশিক পেমেন্ট জমা হয়েছে — বাকি ৳'+Math.round(P.tot-amt-disc))}
function pay(sid,m,a){const s=stu(sid),L=dueList(s,m),tot=L.reduce((x,y)=>x+y[1],0),def=a!=null&&a!==''?+a:Math.max(0,Math.round(tot));window._pm={sid,m,tot,method:'cash'};
const b=$('box');b.className='wide';b.style.maxWidth='720px';
b.innerHTML=`<h3 style="margin:0 0 4px">💳 পেমেন্ট গ্রহণ — ${esc(s.name)}</h3><small style="color:var(--m)">${esc(s.sid)} · বিলের মাস ${m}</small>
<div class="pm-sum"><div class="pm-b"><small>মোট বকেয়া</small><b>${tk(tot)}</b></div><div class="pm-b pm-in" style="border-color:#fcd34d"><small style="display:flex;justify-content:space-between;align-items:center;gap:8px">🏷 ছাড় (Discount) ৳ <span style="display:flex;align-items:center;gap:6px"><b id="pm_dtl" style="font-size:12px;color:#64748b">বন্ধ</b><label class="sw"><input type="checkbox" id="pm_dt" onchange="pmDT()"><span></span></label></span></small><input type="number" min="0" id="pm_disc" value="0" disabled placeholder="ছাড় বন্ধ আছে" oninput="pmDisc()"></div><div class="pm-b pm-in"><small>এখন দিচ্ছে (৳) — কম দিলে আংশিক</small><input type="number" min="0" id="pm_amt" value="${def}" oninput="this.dataset.m=1;pmCalc()"></div><div class="pm-b" style="background:#fff0f0"><small>বাকি থাকবে</small><b id="pm_rem" style="color:#e11d48">৳0</b> <span id="pm_typ" class="tag g">পূর্ণ পরিশোধ</span></div></div>
<div class="pm-t">💰 Payment Method <small>পেমেন্টের ধরন নির্বাচন করুন</small></div>
<div class="pm">${PMS.map(x=>`<div class="pmc ${x[0]=='cash'?'on':''}" data-k="${x[0]}" onclick="pmSel('${x[0]}')"><div style="font-size:28px">${x[1]}</div><b>${x[2]}</b><small>${x[3]}</small></div>`).join('')}</div>
<div class="pm-t">📋 Receipt Details <small>প্রাপ্তি রসিদের তথ্য</small></div>
<div class="fg"><div><label>RECEIVED BY</label><input id="pm_by" value="${esc((me()||{}).name||'')}"></div><div><label>তারিখ (অটো — বদলানো যায় না)</label><input id="pm_date" value="${fmtD(today())}" readonly tabindex="-1" title="পেমেন্টের তারিখ বদলানো যায় না" style="background:#f1f5f9;color:#475569;cursor:not-allowed"></div></div>
<div style="display:flex;align-items:center;gap:10px;margin:10px 0 4px"><label style="margin:0">NOTE / মন্তব্য</label><label style="margin:0;display:flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="pm_nt" onchange="$('pm_note').disabled=!this.checked;if(this.checked)$('pm_note').focus()"> চালু করুন</label></div><input id="pm_note" disabled placeholder="Note বন্ধ আছে" style="width:100%">
<button class="pm-go" onclick="pmSubmit()">✔ Submit &amp; Payment গ্রহণ করুন</button><div style="text-align:center;margin-top:8px"><button class="s xs" onclick="closeM()">বাতিল</button></div>`;
$('modal').classList.add('on');pmCalc()}
function csv(){const m=V.month||mon(today());let t='Name,Hostel,Type,Rent,Dining,Meal,Extra,Total,Paid,Due\n'+db.students.filter(filt).map(s=>{const b=bill(s,m);return[s.name,(room(s.room)||{}).h,s.type,b.rent,b.din,b.meal,b.extra,b.total,b.paid,b.due].map(x=>typeof x=='number'?Math.round(x):x).join(',')}).join('\n');dl(t,'bill-'+m+'.csv','text/csv')}
function dl(t,n,ty){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([(ty=='text/html'?'':'\ufeff')+t],{type:ty}));a.href=u;a.download=n;a.style.display='none';document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},4000)}
function dlApp(){if(DEMO){toast('ডেমো মোডে এটা বন্ধ');return}if((me()||{}).role!='admin'){toast('শুধু অ্যাডমিন ডাউনলোড করতে পারবেন');return}save();const j=JSON.stringify({ts:db._ts,db}).replace(/</g,'\\u003c'),h=SRC.replace(/(<script type="application\/json" id="seeddata">)[\s\S]*?(<\/script>)/,(m,a,b)=>a+j+b);dl(h,'index.html','text/html');toast('✔ আপডেটসহ index.html ডাউনলোড হচ্ছে')}
V.duty=()=>`<div class="card"><div class="row"><b style="flex:1">ওয়াশরুম ক্লিনিং ডিউটি</b><button class="s" onclick="auto()">অটো রোস্টার (মাস শেষ পর্যন্ত)</button><button onclick="addD()">+ ডিউটি দিন</button></div><div class="wrap"><table><tr><th>তারিখ</th><th>স্থান</th><th>স্টুডেন্ট</th><th>অবস্থা</th><th></th></tr>${db.duty.slice().sort((a,b)=>a.date<b.date?1:-1).map((d,i,a)=>(i==0||a[i-1].date.slice(0,7)!=d.date.slice(0,7)?`<tr><td colspan=5 style="font-weight:700">📅 ${BNM[+d.date.slice(5,7)-1]} ${bn(d.date.slice(0,4))}</td></tr>`:'')+`<tr><td>${bnD(d.date)}</td><td>${d.place}</td><td>${sname(d.sid)}</td><td><span class="tag ${d.done?'g':'y'}">${d.done?'সম্পন্ন':'বাকি'}</span>${db.fines.some(f=>f.dutyId==d.id)?' <span class="tag r">জরিমানা '+tk(+db.set.fine||300)+'</span>':''}</td><td><button class="xs ${d.done?'s':'g'}" onclick="dd('${d.id}')">${d.done?'বাতিল':'সম্পন্ন'}</button> <button class="xs d" onclick="db.duty=db.duty.filter(x=>x.id!='${d.id}');autoFines();save();go('duty')">মুছুন</button></td></tr>`).join('')||'<tr><td colspan=5>কোনো ডিউটি নেই</td></tr>'}</table></div></div>
<div class="card"><div class="row" style="margin:0"><b style="flex:1">💸 ওয়াশরুম জরিমানা (অটো)</b><button class="${db.set.fnOn===0?'s':'g'} xs" onclick="fnToggle()">📢 অটো নোটিস: ${db.set.fnOn===0?'বন্ধ':'চালু'}</button></div><p class="fnote" style="font-weight:700;font-size:13px;margin:4px 0 8px">ডিউটির দিন শেষ হওয়ার পরও "সম্পন্ন" না হলে স্টুডেন্টের নামে ${tk(+db.set.fine||300)} জরিমানা নিজে থেকে যোগ হয় এবং সেই মাসের বিলে দেখায়। পরে সম্পন্ন করলে জরিমানা সরে যায়। জরিমানা হলে নোটিস বোর্ডে ও ড্যাশবোর্ডে একটা আলাদা অটো নোটিসও আসে (উপরের বাটনে চালু/বন্ধ করা যায়)।</p><div class="wrap"><table><tr><th>তারিখ</th><th>স্টুডেন্ট</th><th>কারণ</th><th>পরিমাণ</th><th></th></tr>${db.fines.slice().sort((a,b)=>a.date<b.date?1:-1).map(f=>`<tr><td>${f.date}</td><td>${sname(f.sid)}</td><td>${f.reason}</td><td>${tk(f.amt)}</td><td><button class="xs d" onclick="waiveFine('${f.id}')">মওকুফ</button></td></tr>`).join('')||'<tr><td colspan=5>কোনো জরিমানা নেই</td></tr>'}</table></div></div>`;
const places=['ওয়াশরুম ১','ওয়াশরুম ২','ওয়াশরুম ৩'].map(x=>[x,x]);
const addD=()=>form('ডিউটি নির্ধারণ',[['date','তারিখ','date'],['place','স্থান','select',places],['sid','স্টুডেন্ট','select',stuOpts()]],v=>db.duty.push({id:uid(),done:0,...v}),{date:today()});
const dd=id=>{const d=db.duty.find(x=>x.id==id);d.done=d.done?0:1;save();go('duty')};
function auto(){const N=db.students.length;if(!N||!places.length)return;const[y,m,d0]=today().split('-').map(Number),pad=x=>String(x).padStart(2,'0'),last=new Date(y,m,0).getDate(),days=last-d0+1,per=Math.max(places.length,Math.ceil(N/days));let k=0;for(let i=0;i<days;i++){const d=y+'-'+pad(m)+'-'+pad(d0+i);for(let j=0;j<per;j++)db.duty.push({id:uid(),date:d,place:places[j%places.length][0],sid:db.students[k++%N].id,done:0})}save();go('duty');toast('রোস্টার তৈরি হয়েছে: '+bnD(today())+' থেকে '+bnD(y+'-'+pad(m)+'-'+pad(last))+' ('+bn(days)+' দিন)')}
V.exp=()=>`<div class="card"><div class="row"><b style="flex:1">খরচের হিসাব</b><button onclick="addE()">+ খরচ যোগ</button></div><div class="wrap"><table><tr><th>তারিখ</th><th>বিবরণ</th><th>পরিমাণ</th><th></th></tr>${db.exp.slice().reverse().map(e=>`<tr><td>${e.date}</td><td>${e.title}</td><td>${tk(e.amt)}</td><td><button class="xs d" onclick="db.exp=db.exp.filter(x=>x.id!='${e.id}');save();go('exp')">মুছুন</button></td></tr>`).join('')||'<tr><td colspan=4>কোনো খরচ নেই</td></tr>'}</table></div></div>`;
const addE=()=>form('নতুন খরচ',[['title','বিবরণ (বাজার, গ্যাস, বিদ্যুৎ…)'],['amt','পরিমাণ (৳)','number'],['date','তারিখ','date']],v=>db.exp.push({id:uid(),...v}),{date:today()});
V.set=()=>`${bkCard()}${rcSettings()}<div class="card"><b>রেট ও চার্জ সেটিং</b><div class="row" style="margin-top:10px">${[['b','সকালের মিল রেট'],['l','দুপুরের মিল রেট'],['d','রাতের মিল রেট'],['dining','মাসিক ডাইনিং চার্জ (রুমসহ)'],['dseat','ডাইনিং সিট ভাড়া (শুধু ডাইনিং)'],['fine','ওয়াশরুম না করার জরিমানা']].map(a=>`<div style="flex:1;min-width:140px"><small>${a[1]} (৳)</small><input type="number" value="${db.set[a[0]]}" onchange="db.set['${a[0]}']=+this.value;save();toast('সেভ হয়েছে')"></div>`).join('')}</div></div>
<div class="card"><b>ডাটা ম্যানেজমেন্ট</b><div class="row" style="margin-top:10px"><button class="s" onclick="dl(JSON.stringify(db),'backup.json','application/json')">⬇ ব্যাকআপ</button><button class="s" onclick="$('rf').click()">⬆ রিস্টোর</button><input type="file" id="rf" hidden accept=".json" onchange="rst(this.files[0])"><button class="d" onclick="if(confirm('সব ডাটা মুছে নতুন ডেমো ডাটা হবে। নিশ্চিত?')){{const u=db.users;db=seed();mig();db.users=u;save();go('dash')}}">রিসেট</button></div></div>`;
function rst(f){if(DEMO){toast('ডেমো মোডে এটা বন্ধ');return}const r=new FileReader();r.onload=()=>{try{db=JSON.parse(r.result.replace(/^\ufeff/,''));mig();save();go('dash');toast('রিস্টোর হয়েছে')}catch(e){toast('ফাইল সঠিক নয়')}};r.readAsText(f)}
V.users=()=>`<div class="card"><div class="row"><b style="flex:1">ইউজার ও পারমিশন</b><button onclick="addU()">+ নতুন ইউজার</button></div><p style="color:var(--m);font-size:12px;margin-bottom:10px">✏ = দেখা ও পরিবর্তন, 👁 = শুধু দেখা। এখানে যাকে যে পারমিশন দেবেন সে শুধু সেটাই ব্যবহার করতে পারবে।</p><div class="wrap"><table><tr><th>নাম</th><th>ইউজারনেম</th><th>রোল</th><th>পারমিশন</th><th></th></tr>${db.users.map(u=>`<tr><td>${u.name}</td><td>${u.user}</td><td><span class="tag ${u.role=='admin'?'r':''}">${u.role=='admin'?'অ্যাডমিন':'স্টাফ'}</span></td><td style="font-size:12px">${u.role=='admin'?'সব অ্যাক্সেস':pages.filter(a=>a[0]!='users'&&!DER.includes(a[0])&&(u.perms||{})[a[0]]&&u.perms[a[0]]!='none').map(a=>nm(a)+(u.perms[a[0]]=='edit'?' ✏':' 👁')).join(', ')||'কোনো অ্যাক্সেস নেই'}</td><td><button class="xs s" onclick="editU('${u.id}')">এডিট</button> ${u.id=='u0'||u.id==curU()?'':`<button class="xs d" onclick="delU('${u.id}')">মুছুন</button>`}</td></tr>`).join('')}</table></div></div>`;
const uf=()=>[['name','নাম'],['user','ইউজারনেম'],['pass','পাসওয়ার্ড'],['role','রোল','select',[['staff','স্টাফ (পারমিশন অনুযায়ী)'],['admin','অ্যাডমিন (সব অ্যাক্সেস)']]],...pages.filter(a=>a[0]!='users'&&!DER.includes(a[0])).map(a=>['p_'+a[0],nm(a)+' — পারমিশন'+(a[0]=='notice'?' (এডিট শুধু অ্যাডমিন)':''),'select',a[0]=='notice'?[['none','অ্যাক্সেস নেই'],['view','শুধু দেখা']]:[['none','অ্যাক্সেস নেই'],['view','শুধু দেখা'],['edit','দেখা ও পরিবর্তন']]])];
const u2=v=>{const perms={};for(const k in v)if(k.startsWith('p_'))perms[k.slice(2)]=v[k];return{name:v.name,user:v.user.trim(),pass:v.pass,role:v.role,perms}};
const addU=()=>form('নতুন ইউজার',uf(),v=>{if(db.users.find(x=>x.user==v.user.trim())){toast('এই ইউজারনেম আছে');return}db.users.push({id:uid(),...u2(v)});toast('ইউজার যোগ হয়েছে')});
function editU(id){const u=db.users.find(x=>x.id==id),vals={...u};for(const k in u.perms)vals['p_'+k]=u.perms[k];form('ইউজার এডিট',uf(),v=>{if(db.users.find(x=>x.id!=id&&x.user==v.user.trim())){toast('এই ইউজারনেম আছে');return}Object.assign(u,u2(v));if(id=='u0')u.role='admin'},vals)}
function delU(id){if(confirm('ইউজার মুছবেন?')){db.users=db.users.filter(u=>u.id!=id);save();go('users')}}
const pages=[['dash','📊 ড্যাশবোর্ড'],['notice','📢 নোটিস'],['students','👥 স্টুডেন্ট/ভর্তি'],['blank','📄 ব্ল্যাঙ্ক স্টুডেন্ট ভর্তি ফরম'],['slist','👁 স্টুডেন্ট লিস্ট ভিউ'],['inactive','⛔ স্টুডেন্ট ডিএক্টিভ বা ডিলেট করা'],['transfer','🔁 রুম ট্রান্সফার'],['rooms','🛏 রুম ও বেড'],['meals','🍽 মিল ও মেনু'],['billing','💳 স্টুডেন্ট বিল আদায়'],['bview','📑 স্টুডেন্ট বিল আদায় ভিউ'],['regen','🔄 রিজেনারেট স্টুডেন্ট বিল'],['bcancel','🚫 স্টুডেন্ট বিল কেনসেল'],['bcat','🏷 স্টুডেন্ট বিল ক্যাটাগরি'],['duty','🚿 ওয়াশরুম ডিউটি'],['exp','🧾 খরচ'],['set','⚙ সেটিং'],['users','🔐 অ্যাডমিন প্যানেল']];
let cur='dash';
function go(p){const u=me();if(!u)return;autoFines();{const vb=document.getElementById('verbox');if(vb)vb.innerHTML=APP_VER+(STORE_OK?'':'<br><span style="color:#fca5a5">⚠ ডেটা সেভ হচ্ছে না</span>')}const ok=pages.filter(a=>a[0]=='users'?u.role=='admin':lvl(a[0])!='none');
if(!ok.length){$('nav').innerHTML='';$('view').innerHTML='<div class="card">আপনার কোনো পারমিশন নেই। অ্যাডমিনের সাথে যোগাযোগ করুন।</div>';return}
if(!ok.find(a=>a[0]==p))p=ok[0][0];cur=p;NAVOK=ok;V.og=GA.includes(p)?'A':GB.includes(p)?'B':GC.includes(p)?'C':null;$('nav').innerHTML=navHtml(ok,p);$('ttl').textContent=nm(pages.find(a=>a[0]==p));$('view').innerHTML=V[p]();side.classList.remove('on');document.querySelectorAll('#view table').forEach(x=>{if(x.closest('.wrap,.rcpt'))return;const w=document.createElement('div');w.className='wrap';x.parentNode.insertBefore(w,x);w.appendChild(x)});
if(p!='users'&&lvl(p)=='view'){document.querySelectorAll('#view button:not(.keep),#view input:not([type=date]):not([type=month]):not(#sq):not(.menu-in)').forEach(e=>e.disabled=true);$('view').insertAdjacentHTML('afterbegin','<p class="tag y" style="display:inline-block;margin-bottom:10px">👁 শুধু দেখার পারমিশন</p>')}
const q=$('sq');if(q&&p=='students'){q.focus();q.setSelectionRange(q.value.length,q.value.length)}}
$('today').textContent=new Date().toLocaleDateString('bn-BD',{dateStyle:'full'});go('dash');
function demoStart(){try{sessionStorage.setItem('demo','1');sessionStorage.removeItem('auth')}catch(e){toast('এই ব্রাউজারে ডেমো চালু করা গেল না');return}location.reload()}
function demoExit(){try{sessionStorage.removeItem('demo');sessionStorage.removeItem('auth')}catch(e){}location.replace(location.pathname)}
function demoReset(){try{localStorage.removeItem('hostelmess_demo');sessionStorage.removeItem('auth')}catch(e){}location.reload()}
function demoFill(){const t=today(),m=mon(t),N=['Rakib Hasan','Sakib Ahmed','Tanvir Islam','Nusrat Jahan','Faria Islam','Sumaiya Akter'];
db.set.hname='Demo Hostel';db.set.htag='Safe · Clean · Transparent';db.set.haddr='ডেমো ঠিকানা, ঢাকা';db.set.hphone='01700000000';
db.students.forEach((s,i)=>{s.name=N[i]||s.name;s.joined=addDays(t,-(12+i*3));s.paySys='monthly';s.mealSys=i==4?'without':'with';s.mealDep=i==4?0:2000;s.fixDep=0;if(i==4)s.fixAmt=9000;s.stay='room'});
const S=db.students.filter(s=>s.mealSys!='without');
for(let k=5;k>=0;k--){const d=addDays(t,-k);db.meals[d]={};S.forEach((s,i)=>{db.meals[d][s.id]=[1,(i+k)%5?1:0,(i+k)%3?1:0]});if(k>0){db.mlock[d]={};S.forEach(s=>db.mlock[d][s.id]=db.meals[d][s.id].slice())}}
if(S[0]){db.extra[t]={[S[0].id]:[0,1,0]};if(S[1])db.extra[addDays(t,-1)]={[S[1].id]:[1,0,1]}}
const pay=(i,amt,meth,disc)=>{const s=db.students[i];if(s)payAlloc(s.id,m,amt,t,meth,'Demo Admin','',disc||0)};
if(db.students[0])pay(0,Math.round(dueList(db.students[0],m).reduce((a,x)=>a+x[1],0)),'cash');pay(1,3000,'bkash');pay(2,1500,'nagad',500);
db.exp.push({id:uid(),date:addDays(t,-2),title:'বাজার (চাল, ডাল, তেল)',amt:6500},{id:uid(),date:addDays(t,-1),title:'গ্যাস বিল',amt:1800},{id:uid(),date:t,title:'বিদ্যুৎ বিল',amt:3200});
for(let i=0;i<7;i++){const d=addDays(t,i);places.forEach((p,j)=>db.duty.push({id:uid(),date:d,place:p[0],sid:db.students[(i*3+j)%db.students.length].id,done:i==0&&j==0?1:0}))}
db.notices.push({id:uid(),kind:'c',title:'📢 ডেমো নোটিস',text:'এটি একটি নমুনা নোটিস। আসল সিস্টেমে আপনি নিজের ইচ্ছামতো নোটিস লিখে দিতে পারবেন, প্রিন্ট করতে বা WhatsApp-এ পাঠাতে পারবেন।',start:t,days:7,end:addDays(t,6),reopen:addDays(t,7),imp:'n',by:'ডেমো অ্যাডমিন',created:t},{id:uid(),kind:'m',start:addDays(t,10),days:2,end:addDays(t,11),reopen:addDays(t,12),reason:'নমুনা — ঈদের ছুটি',by:'ডেমো অ্যাডমিন',created:t})}
const DEMO_HOOK='';
function dsShow(){$('dsignup').style.display=(!(db.users&&db.users.length)&&!me())?'flex':'none'}
function dsSubmit(e){e.preventDefault();const er=m=>{toast(m);return false},v=k=>$('ds_'+k).value.trim(),ph=s=>s.replace(/[\s\-+()]/g,'').replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
const h=v('h'),a=v('a'),n=v('n'),p=ph(v('p')),w=ph(v('w')),em=v('e').toLowerCase(),pw=$('ds_pw').value,pc=$('ds_pc').value;
if(!h||!a||!n||!p||!w||!em||!pw||!pc)return er('সব ঘর পূরণ করুন');
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em))return er('সঠিক ইমেইল দিন');
if(!/^\d{10,15}$/.test(p))return er('সঠিক ফোন নম্বর দিন (শুধু সংখ্যা)');
if(!/^\d{10,15}$/.test(w))return er('সঠিক WhatsApp নম্বর দিন (শুধু সংখ্যা)');
if(pw.length<6)return er('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে');
if(pw!==pc)return er('পাসওয়ার্ড দুটি মেলেনি');
const u={id:uid(),name:n,user:em,email:em,phone:p,wa:w,pass:pw,role:'admin',perms:{}};
db.users=[u];Object.assign(db.set,{hname:h,haddr:a,hphone:p,hwa:w});db.reg={at:new Date().toISOString(),hostel:h,address:a,name:n,phone:p,wa:w,email:em};save();
if(DEMO_HOOK){try{fetch(DEMO_HOOK,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(db.reg)})}catch(x){}}
try{sessionStorage.setItem('auth',u.id)}catch(x){}window._a=u.id;$('dsignup').style.display='none';chkAuth();toast('অ্যাকাউন্ট তৈরি হয়েছে — স্বাগতম!');return false}
function dsNew(){if(confirm('ডেমোর সব ডেটা ও অ্যাকাউন্ট মুছে নতুন অ্যাকাউন্ট খুলবেন?'))demoReset()}
function initDemo(){document.body.classList.add('demo');$('demobar').style.display='flex';if(!db._demo){db._demo=1;save()}$('login').classList.add('isdemo');$('lhint').innerHTML='👀 <b>ডেমো লগইন</b> — ডেমোর জন্য খোলা আপনার অ্যাকাউন্টের ইমেইল বা ফোন নম্বর ও পাসওয়ার্ড দিন';$('lu').placeholder='Email or Phone Number';dsShow()}
function thDark(){let a=document.documentElement.getAttribute('data-theme');if(!a){a=(window.matchMedia&&matchMedia('(prefers-color-scheme:dark)').matches)?'dark':'light';document.documentElement.setAttribute('data-theme',a)}return a=='dark'}
function thApply(){const d=thDark();['thm','thmL'].forEach(i=>{const b=$(i);if(b){b.textContent=d?'☀️':'🌙';b.title=d?'লাইট মোড চালু করুন':'ডার্ক মোড চালু করুন (চোখের আরাম)'}})}
function thTog(){const n=thDark()?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem('sm_theme',n)}catch(e){}thApply()}
function chkAuth(){const _l=$('thmL');if(_l)_l.style.display=me()?'none':'block';const u=me();$('login').style.display=u?'none':'flex';if(u){$('who').textContent=u.name;go(cur)}}
function lg(e){e.preventDefault();const q=$('lu').value.trim(),ql=q.toLowerCase(),qd=q.replace(/[\s\-+()]/g,''),u=db.users.find(x=>(x.user==q||(x.email&&x.email==ql)||(x.phone&&x.phone==qd))&&x.pass==$('lp').value);if(u){try{sessionStorage.setItem('auth',u.id)}catch(x){}window._a=u.id;$('lp').value='';chkAuth()}else toast('ভুল Username/Password');return false}
if(DEMO)initDemo();
chkAuth();thApply();
document.addEventListener('click',e=>{const m=document.getElementById('pmenu');if(m&&!e.target.closest('#prof'))m.classList.remove('on')});
