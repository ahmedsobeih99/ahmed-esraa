(function(){
const C=window.INVITE||{},$=id=>document.getElementById(id);
const R=document.documentElement.style;
function normTheme(t){return t==="blush"?"blush":(t==="wine"||t==="night")?"wine":"gold"}
const THEME=normTheme(C.theme);
document.documentElement.dataset.theme=THEME;
/* ألوان الثيم الافتراضية - لو العميل غيّر اللون بنفسه بنطلّع باقي الدرجات منه */
const TD={gold:{bg:"#fdfaf4",ink:"#3a3026",gold:"#b8924a"},blush:{bg:"#fdf6f5",ink:"#4a3038",gold:"#c2738a"},wine:{bg:"#2f0a16",ink:"#fbf1e6",gold:"#e2be74"}}[THEME];
function hex2rgb(h){h=String(h||"").trim();if(h.charAt(0)==="#")h=h.slice(1);if(h.length===3)h=h.charAt(0)+h.charAt(0)+h.charAt(1)+h.charAt(1)+h.charAt(2)+h.charAt(2);if(!/^[0-9a-fA-F]{6}$/.test(h))return null;return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function rgb2hex(c){return "#"+c.map(v=>("0"+Math.max(0,Math.min(255,Math.round(v))).toString(16)).slice(-2)).join("")}
function mix(a,b,t){return rgb2hex(a.map((v,i)=>v+(b[i]-v)*t))}
const WHITE=[255,255,255],BLACK=[0,0,0];
/* لو الألوان المكتوبة هي ألوان ثيم تاني (زي ما تكون غيّرت الثيم لوحده)، منعملهاش override */
const PAL={gold:{bg:"#fdfaf4",ink:"#3a3026",gold:"#b8924a"},blush:{bg:"#fdf6f5",ink:"#4a3038",gold:"#c2738a"},wine:{bg:"#2f0a16",ink:"#fbf1e6",gold:"#e2be74"}};
let CL=C.colors||{};
if(CL.gold&&CL.bg&&CL.ink){
const low=v=>String(v||"").toLowerCase();
const stale=Object.keys(PAL).some(k=>k!==THEME&&low(PAL[k].gold)===low(CL.gold)&&low(PAL[k].bg)===low(CL.bg)&&low(PAL[k].ink)===low(CL.ink));
if(stale)CL={};
}
const bg=hex2rgb(CL.bg),ink=hex2rgb(CL.ink),gold=hex2rgb(CL.gold);
if(gold){R.setProperty("--gold",CL.gold);R.setProperty("--shine",mix(gold,WHITE,.55));R.setProperty("--petal",CL.gold)}
if(bg){
R.setProperty("--bg",CL.bg);
const dark=(0.299*bg[0]+0.587*bg[1]+0.114*bg[2])/255<.45;
R.setProperty("--card",mix(bg,WHITE,dark?.07:.62));
R.setProperty("--hero1",mix(bg,dark?BLACK:(gold||BLACK),dark?.42:.16));
R.setProperty("--hero2",CL.bg);
R.setProperty("--line",mix(bg,gold||WHITE,dark?.3:.24));
R.setProperty("--field",dark?mix(bg,WHITE,.1):"#ffffff");
if(ink)R.setProperty("--soft",mix(ink,bg,.45));
}
if(ink)R.setProperty("--ink",CL.ink);
if(C.font==="modern")R.setProperty("--font-head",'"Segoe UI",Tahoma,"Noto Sans Arabic",sans-serif');
$("g").textContent=C.groom||"";$("b").textContent=C.bride||"";$("d").textContent=C.dateText||"";
$("i1").textContent=C.introLine1||"";$("i2").textContent=C.introLine2||"";
$("v").textContent=C.venue||"";$("a").textContent=C.address||"";$("m").href=C.mapUrl||"#";
const T=Object.assign({venue:"مكان الحفل",rsvp:"تأكيد الحضور",wishes:"أمنيات الأحبة",photos:"صور الفرح"},C.titles||{});
$("tV").textContent=T.venue;$("tR").textContent=T.rsvp;$("tW").textContent=T.wishes;$("tP").textContent=T.photos;
const B=Object.assign({map:"افتح الموقع على الخريطة",submit:"إرسال",photos:"ارفع صورك"},C.buttons||{});
const X=Object.assign({"example": "نموذج تجريبي • الأسماء والبيانات أمثلة", "amp": "&", "namePh": "اسمك", "countLabel": "عدد الحضور", "yes": "إن شاء الله جاي", "no": "للأسف مش هقدر", "wishPh": "اكتب أمنيتك للعروسين (اختياري)", "sent": "وصلنا ردك، شكراً ❤", "err": "حصلت مشكلة، حاول تاني", "dDay": "يوم", "dHour": "ساعة", "dMin": "دقيقة", "dSec": "ثانية", "albumWait": "هنفتح الألبوم بعد الحفل علشان تشاركونا لقطاتكم.", "albumOpen": "شاركونا صور الفرح في الألبوم", "waYes": "إن شاء الله جاي", "waNo": "مش هقدر أحضر", "waCount": "العدد", "waWish": "أمنيتي", "pageTitle": ""},C.texts||{});
$("m").textContent=B.map;$("sb").textContent=B.submit;
$("ex").textContent=X.example;$("amp").textContent=X.amp;$("fn").placeholder=X.namePh;$("fc").setAttribute("aria-label",X.countLabel);$("ry").textContent=X.yes;$("rn").textContent=X.no;$("fw").placeholder=X.wishPh;
document.title=X.pageTitle||("دعوة زفاف "+C.groom+" و"+C.bride);
$("ft").textContent=C.footerText||"دعوة زفاف رقمية";
if(C.isExample)$("ex").hidden=false;
/* ورق ورد وكونفيتي نازل بهدوء */
function petals(){
const box=$("petals");if(!box)return;
if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const shapes=[
'<svg viewBox="0 0 20 20"><path d="M10 1c6 3.4 6.6 9.6 0 18C3.4 10.6 4 4.4 10 1z"/></svg>',
'<svg viewBox="0 0 20 20"><path d="M10 18C4 13 1 9 1 6a4.6 4.6 0 0 1 9-1 4.6 4.6 0 0 1 9 1c0 3-3 7-9 12z"/></svg>',
'<svg viewBox="-10 -10 20 20"><path d="M0-8 2.1-2.1 8 0 2.1 2.1 0 8-2.1 2.1-8 0-2.1-2.1z"/></svg>',
'<svg viewBox="0 0 12 12"><rect x="1.6" y="1.6" width="8.8" height="8.8" rx="1.7"/></svg>'
];
const cols=["var(--petal)","var(--shine)","var(--gold)"];
const n=window.innerWidth<520?13:20;let h="";
for(let i=0;i<n;i++){
const s=shapes[i%shapes.length],w=(6+Math.random()*8).toFixed(1);
const dur=(9+Math.random()*11).toFixed(1),delay=(-Math.random()*22).toFixed(1);
const left=(2+Math.random()*96).toFixed(1),dx=((Math.random()*2-1)*46).toFixed(0);
h+='<i style="left:'+left+'%;width:'+w+'px;color:'+cols[i%cols.length]+';animation-duration:'+dur+'s;animation-delay:'+delay+'s;--dx:'+dx+'px">'+s+'</i>';
}
box.innerHTML=h;
}
petals();
const io="IntersectionObserver" in window?new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}})},{threshold:.1}):null;
document.querySelectorAll(".reveal").forEach(el=>{if(io)io.observe(el);else el.classList.add("in")});
/* شبكة أمان: أي جزء ظاهر في الشاشة يبان حتى لو المتصفح أخّر مراقب الظهور */
setTimeout(()=>{document.querySelectorAll(".reveal:not(.in)").forEach(el=>{if(el.getBoundingClientRect().top<window.innerHeight)el.classList.add("in")})},900);
const nf=new Intl.NumberFormat("ar-EG");
function tick(){let s=Math.max(0,Math.floor((new Date(C.eventISO)-new Date())/1000));
const u=[[X.dDay,86400],[X.dHour,3600],[X.dMin,60],[X.dSec,1]];
$("cd").innerHTML=u.map(([l,n])=>{const v=Math.floor(s/n);s-=v*n;return `<div><b>${nf.format(v)}</b><span>${l}</span></div>`}).join("")}
if(C.eventISO){tick();setInterval(tick,1000)}
let mine=[];try{mine=JSON.parse(localStorage.getItem("wishes")||"[]")}catch(_){}
function esc(t){const e=document.createElement("div");e.textContent=t;return e.innerHTML}
function wall(){const all=[...mine,...(C.wishes||[])];$("w").innerHTML=all.map(x=>`<div class="wi"><b>${esc(x.n)}</b><br>${esc(x.t)}</div>`).join("");$("sW").hidden=!all.length}
wall();
$("pt").textContent=X.albumWait;
if(C.photoAlbumUrl&&new Date()>=new Date(C.photosOpenISO)){$("p").href=C.photoAlbumUrl;$("p").hidden=false;$("p").textContent=B.photos;$("pt").textContent=X.albumOpen}
else if(!C.photoAlbumUrl)$("pt").textContent="";
$("f").onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target),o=Object.fromEntries(fd);
const w=(o.wish||"").trim();if(w){mine.unshift({n:o.name,t:w});try{localStorage.setItem("wishes",JSON.stringify(mine))}catch(_){}wall()}
if(C.formEndpoint){try{const r=await fetch(C.formEndpoint,{method:"POST",body:fd,headers:{Accept:"application/json"}});
$("st").textContent=r.ok?X.sent:X.err;if(r.ok)e.target.reset()}catch(_){$("st").textContent=X.err}}
else{const m=`${o.rsvp==="جاي"?X.waYes:X.waNo} - ${o.name} - ${X.waCount}: ${o.count}${w?"\n"+X.waWish+": "+w:""}`;
location.href=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(m)}`}};
})();
