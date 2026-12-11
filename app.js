document.addEventListener('DOMContentLoaded',function(){
'use strict';
var d=document,root=d.documentElement,W=window;
var reduce=W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var fineMQ=W.matchMedia('(hover: hover) and (pointer: fine)'),fine=fineMQ.matches;
var G=W.gsap,ST=W.ScrollTrigger,hasG=!!(G&&ST);
var pin=!root.classList.contains('no-pin');
var $=function(s,c){return (c||d).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
var later=function(f){if(W.requestIdleCallback)W.requestIdleCallback(f,{timeout:2000});else setTimeout(f,200)};
root.classList.add('app');
if(reduce)root.classList.add('reduce');
if(!hasG)root.classList.add('no-motion');
var store={get:function(k,s){try{return (s?sessionStorage:localStorage).getItem(k)}catch(e){return null}},set:function(k,v,s){try{(s?sessionStorage:localStorage).setItem(k,v)}catch(e){}}};

var HOPS=[
  {n:'00',ms:0,label:'origin'},
  {n:'01',ms:3,label:'about'},
  {n:'02',ms:18,label:'work'},
  {n:'03',ms:41,label:'services'},
  {n:'04',ms:64,label:'stack'},
  {n:'05',ms:92,label:'cavhen'}
];

var PROJECTS=[
  {idx:'02.1',title:'Liceo U Go Automate',img:'assets/ugo.webp',fit:'contain',thumb:'assets/ugo-sm.webp',alt:'The administrator home screen of Liceo U Go Automate: a maroon header, a sidebar menu, and cards for Entry Gate, Accounts, Attendance Sessions, Entry and Visit Logs, Class Programs, Faculty, Evaluation Results, Discipline and Tuition.',type:'Desktop app, team project',stack:'Java, JavaFX, Supabase (PostgreSQL), SQLite, ZXing',status:'Completed. OOP final project, 2026.',problem:'A campus needs to know who attended class, who came through the gate, and which guests are expected, without paper logbooks.',built:'A Java desktop app with separate student, guest and admin portals. Students show a QR code that renews every 5 minutes, and the admin scans it at the gate or in class. It also handles class schedules, faculty evaluation, discipline records and tuition statements.',result:'Attendance, gate entry and guest visits recorded in one system, on Supabase or a local SQLite file.',detail:[['Security','Passwords are hashed with BCrypt. Every QR code is signed, expires after 5 minutes, and is checked against the database before anything is recorded, so a copied or edited code is rejected.'],['OOP','User is an abstract class. Student, Guest and Administrator extend it and each overrides getSummary(). Services only see DAO interfaces, so the same code runs on Supabase or SQLite.'],['Layers','UI, service, DAO, database. The screens never touch SQL, and every admin action checks the role again on the service side.'],['Data Structures page','A page that shows the structures the app really uses, from the QR bit grid to the Back button stack, with memory estimates and live timing at 1,000 to 100,000 items.']],shots:[
    {src:'assets/ugo-entry-qr.webp',w:1600,h:682,wide:1,alt:'Student portal, My Entry QR page: the student details and an entry QR code for Juan Dela Cruz that renews every 5 minutes.',cap:'A student\u2019s entry QR. It renews every 5 minutes.'},
    {src:'assets/ugo-gate.webp',w:1600,h:790,wide:1,alt:'Admin Entry Gate Verification page with three ways to read a code: webcam, upload an image of the QR code, or type or paste the code, plus a recent scans list.',cap:'The entry gate: scan with a webcam, upload an image, or paste the code.'},
    {src:'assets/ugo-accounts.webp',w:1600,h:790,wide:1,alt:'Admin Accounts page with a table of sample student, guest and administrator accounts and buttons to add, edit, deactivate and reset passwords.',cap:'Managing student, guest and admin accounts (sample data).'},
    {src:'assets/ugo-evaluation.webp',w:1600,h:682,wide:1,alt:'Student Faculty Evaluation page for SY 2026-2027 2nd Semester, listing six teachers with a Not yet status.',cap:'Anonymous faculty evaluation for the current term.'},
    {src:'assets/ugo-ds.webp',w:1600,h:790,wide:1,alt:'Data Structures page showing the Array (2D bit grid) structure with a live QR code drawn as a grid of modules.',cap:'The Data Structures page, drawn from live app data.'}
  ]},
  {idx:'02.2',title:'NetAcad School Network',img:'assets/netacad-website.webp',fit:'contain',thumb:'assets/netacad-shot-sm.webp',alt:'The school portal web page at www.school.local, opened in a teacher PC browser.',type:'Network design',stack:'Cisco Packet Tracer, DNS, FTP, SMTP/POP3, WPA2',status:'Completed. Cisco NetAcad final project, 2026.',problem:'Three school departments needed shared files, email, a website and student Wi-Fi on one network.',built:'A 192.168.10.0/24 network with a router, four switches, DNS, web, FTP and email servers, WPA2 Wi-Fi, CCTV and a backup server.',result:'7 of 7 service tests passed.',detail:[['Layout','A hierarchical star. One Cisco 2911 router, a main 2960 switch, and one switch per department. If one department switch fails, the others keep working.'],['IP plan','Static addresses grouped by role: .1 to .9 for core gear, the .10s for Admin, .20s for Faculty, .30s for IT, .40s for printers, .50s for student Wi-Fi.'],['How I tested it','From real client devices, not only ping: an FTP upload, an email from a teacher to the principal, DNS lookups, the school site in a browser, Wi-Fi from a student laptop.'],['What broke','Six things, each fixed by reading the error closely. Packet Tracer rejects mailboxes ending in .local, so mail goes to @school.com while the server stays mail.school.local.'],['Next time','A separate VLAN for each department, the student Wi-Fi and the camera.']],shots:[
    {src:'assets/netacad-topology.webp',w:1522,h:518,wide:1,alt:'Cisco Packet Tracer topology: a 2911 router above a main 2960 switch, which links to Admin, Faculty and IT switches with their PCs, printers and two servers, plus a wireless access point for student laptops and a CCTV webcam.',cap:'The finished topology, with every department labelled.'},    {src:'assets/netacad-ping.webp',w:521,h:622,alt:'Command prompt on the Principal PC pinging the router and servers. Every test shows 4 sent, 4 received, 0% loss.',cap:'Ping tests: 0% packet loss.'},
    {src:'assets/netacad-dns.webp',w:522,h:646,alt:'nslookup on a teacher PC resolving www, ftp and mail .school.local to 192.168.10.2.',cap:'DNS resolving every school.local name.'},
    {src:'assets/netacad-ftp.webp',w:525,h:812,alt:'FTP session on a teacher PC uploading report.txt to ftp.school.local and listing the server files.',cap:'FTP upload to the file server.'},
    {src:'assets/netacad-email.webp',w:522,h:266,alt:'Principal PC mail client showing a Monthly Report email from teacher1@school.com.',cap:'Email from a teacher, received by the principal.'}
  ]}
];

var cssVar=function(n){return getComputedStyle(root).getPropertyValue(n).trim()};
var isDark=function(){var t=root.getAttribute('data-theme');if(t)return t==='dark';return W.matchMedia('(prefers-color-scheme: dark)').matches};
var themeBtn=$('#theme-toggle');
var portraitSrc=$('#portrait-src'),portraitImg=$('#portrait'),portraitWarm=false;
function warmPortraits(){
  if(portraitWarm||!portraitSrc||!portraitImg)return;portraitWarm=true;
  [portraitSrc.getAttribute('srcset'),portraitImg.getAttribute('src')].forEach(function(u){var im=new Image();im.decoding='async';im.src=u});
}
function syncTheme(){
  var dk=isDark();
  themeBtn.setAttribute('aria-pressed',String(dk));
  if(portraitSrc){var want=dk?'all':'not all';if(portraitSrc.media!==want)portraitSrc.media=want}
  $$('meta[name="theme-color"]').forEach(function(m){m.content=dk?'#061124':'#F4F2EC'});
  d.dispatchEvent(new CustomEvent('cvh:theme'));
}
syncTheme();
W.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(!root.getAttribute('data-theme'))syncTheme()});
var lightSwitch=W.matchMedia('(pointer: coarse), (max-width: 860px)');
var swapT;
themeBtn.addEventListener('pointerenter',warmPortraits);
themeBtn.addEventListener('focus',warmPortraits);
themeBtn.addEventListener('click',function(e){
  var next=isDark()?'light':'dark';
  warmPortraits();
  var apply=function(){
    root.classList.add('theme-swap');
    root.setAttribute('data-theme',next);store.set('cvh-theme',next);syncTheme();
    clearTimeout(swapT);
    requestAnimationFrame(function(){requestAnimationFrame(function(){swapT=setTimeout(function(){root.classList.remove('theme-swap')},50)})});
  };
  if(d.startViewTransition&&!reduce&&!lightSwitch.matches){
    var r=themeBtn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
    var rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    d.startViewTransition(apply).ready.then(function(){
      root.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+rad+'px at '+x+'px '+y+'px)']},{duration:700,easing:'cubic-bezier(.16,1,.3,1)',pseudoElement:'::view-transition-new(root)'});
    }).catch(function(){});
  }else apply();
});

if(hasG)G.registerPlugin(ST);

function splitText(el){
  if(el.dataset.splitDone)return;
  var text=el.textContent.replace(/\s+/g,' ').trim();
  el.textContent='';
  var sr=d.createElement('span');sr.className='sr-only';sr.textContent=text;el.appendChild(sr);
  text.split(' ').forEach(function(w,i,a){
    var line=d.createElement('span');line.className='split-line';line.style.display='inline-block';line.setAttribute('aria-hidden','true');
    var inner=d.createElement('span');inner.textContent=w;line.appendChild(inner);el.appendChild(line);
    if(i<a.length-1)el.appendChild(d.createTextNode(' '));
  });
  el.dataset.splitDone='1';
}
if(hasG&&!reduce){
  $$('[data-split]').forEach(function(el){
    splitText(el);
    var words=$$('.split-line>span',el);
    G.from(words,{yPercent:115,rotate:3,duration:1.05,ease:'expo.out',stagger:.045,scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });
}

var bootEl=$('.boot');
function heroIntro(){
  if(!hasG||reduce)return;
  var words=$$('.hero__lede .split-line>span');
  G.from('.name--top span',{yPercent:-110,duration:1.2,ease:'expo.out',stagger:.05});
  G.from('.name--bot span',{yPercent:110,duration:1.2,ease:'expo.out',stagger:.05});
  if(words.length)G.fromTo(words,{y:0,yPercent:62,opacity:.35},{yPercent:0,opacity:1,duration:1,ease:'expo.out',stagger:.05,delay:.15});
  G.from('.hero__top .btn, .hero__top .mono',{opacity:0,y:12,duration:.8,ease:'expo.out',delay:.35,stagger:.08});
}
function runBoot(){
  if(!root.classList.contains('booting')){heroIntro();return}
  store.set('cvh-boot','1');
  var lines=$$('.boot__log p'),nameEl=$('.boot__name'),done=false,timers=[];
  var finish=function(){
    if(done)return;done=true;timers.forEach(clearTimeout);
    d.removeEventListener('keydown',finish);bootEl.removeEventListener('click',finish);
    var a=bootEl.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:reduce?1:450,easing:'cubic-bezier(.76,0,.24,1)',fill:'forwards'});
    a.onfinish=function(){root.classList.remove('booting')};
    setTimeout(heroIntro,150);
  };
  lines.forEach(function(p,i){timers.push(setTimeout(function(){p.classList.add('is-on')},i*110))});
  timers.push(setTimeout(function(){nameEl.animate([{opacity:0,transform:'translateY(30%)'},{opacity:1,transform:'none'}],{duration:400,easing:'cubic-bezier(.16,1,.3,1)',fill:'forwards'})},520));
  timers.push(setTimeout(finish,1050));
  d.addEventListener('keydown',finish);bootEl.addEventListener('click',finish);
}
runBoot();

function fitName(){
  var h=$('.hero__name'),n=$('.name--top');if(!h||!n)return;
  var cur=parseFloat(getComputedStyle(h).fontSize)||100;
  var st=$('.hero__stage'),sc=getComputedStyle(st);
  var ls=n.children,w=(ls[ls.length-1].offsetLeft+ls[ls.length-1].offsetWidth-ls[0].offsetLeft)||1,avail=st.clientWidth-parseFloat(sc.paddingLeft)-parseFloat(sc.paddingRight);
  var stageH=st.clientHeight;
  var size=Math.min(cur*avail/w*.995,stageH*.62/0.78);
  if(Math.abs(size-cur)>.5)h.style.fontSize=size+'px';
  var frag=$('.hero__frag');if(frag)frag.style.bottom=(size*0.78*0.5+parseFloat(sc.paddingBottom))+'px';
}
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){fitName();if(hasG)ST.refresh()});else fitName();
var fitW=innerWidth;
W.addEventListener('resize',function(){if(!pin&&innerWidth===fitW)return;fitW=innerWidth;fitName()});

if(hasG&&!reduce&&pin){
  var tops=$$('.name--top span'),bots=$$('.name--bot span');
  var tl=G.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom bottom',scrub:.6}});
  tops.forEach(function(s,i){var o=i-2.5;tl.to(s,{xPercent:o*14,yPercent:-38-((i*37)%5)*9,rotate:o*-2.2,rotationX:16+((i*29)%3)*5,rotationY:o*-3,z:24+((i*41)%4)*12,ease:'power2.inOut',duration:.5},0).to(s,{xPercent:0,yPercent:0,rotate:0,rotationX:0,rotationY:0,z:0,ease:'power2.inOut',duration:.5},.5)});
  bots.forEach(function(s,i){var o=i-2.5;tl.to(s,{xPercent:o*-10,yPercent:32+((i*53)%5)*8,rotate:o*1.6,rotationX:-14-((i*31)%3)*5,rotationY:o*3,z:18+((i*23)%4)*10,ease:'power2.inOut',duration:.5},0).to(s,{xPercent:0,yPercent:0,rotate:0,rotationX:0,rotationY:0,z:0,ease:'power2.inOut',duration:.5},.5)});
  tl.to('.hero__frag',{opacity:1,duration:.15},.3).to('.hero__frag',{opacity:0,duration:.15},.62);
  tl.to('.hero__top',{y:-60,opacity:0,ease:'none',duration:.4},0);
}
if(hasG&&!reduce){
  G.to('#progress',{scaleX:1,ease:'none',scrollTrigger:{trigger:d.body,start:'top top',end:'bottom bottom',scrub:.3}});
}

var head=$('#head');
new IntersectionObserver(function(es){es.forEach(function(e){head.classList.toggle('is-solid',!e.isIntersecting)})},{rootMargin:'-80px 0px 0px 0px'}).observe($('.hero__lede'));

var ticks=$$('#ticks i'),nowEl=$('#now'),navLinks=$$('.nav a'),current=0;
function setHop(i){
  current=i;
  ticks.forEach(function(t,k){t.classList.toggle('is-now',k===i);t.classList.toggle('is-past',k<i)});
  var h=HOPS[i];nowEl.textContent='hop '+h.n+' · '+h.ms+'ms · '+h.label;
  navLinks.forEach(function(a){a.setAttribute('aria-current',String(a.getAttribute('href')==='#'+$$('[data-hop]')[i].id))});
}
var hopIO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)setHop(+e.target.dataset.hop)})},{rootMargin:'-45% 0px -54% 0px'});
$$('[data-hop]').forEach(function(s){hopIO.observe(s)});
setHop(0);
if(!reduce){
  setInterval(function(){
    if(d.hidden)return;
    $$('[data-ms]').forEach(function(el){var b=+el.dataset.ms;if(!b)return;el.textContent=Math.max(1,b+Math.round(Math.random()*4-1))+'ms'});
    var h=HOPS[current];if(h.ms)nowEl.textContent='hop '+h.n+' · '+Math.max(1,h.ms+Math.round(Math.random()*4-1))+'ms · '+h.label;
  },1400);
}

function jump(f){var sb=root.style.scrollBehavior;root.style.scrollBehavior='auto';void getComputedStyle(root).scrollBehavior;f();root.style.scrollBehavior=sb}
var wipe=$('#wipe'),wipeTo=$('#wipe-to');
function goTo(id,focus,plain){
  var t=d.getElementById(id);if(!t)return;
  var land=function(instant){
    if(instant)jump(function(){if(id==='top')W.scrollTo(0,0);else t.scrollIntoView()});
    else if(id==='top')W.scrollTo({top:0,behavior:reduce?'auto':'smooth'});else t.scrollIntoView({behavior:reduce?'auto':'smooth'});
    if(focus&&id!=='top')t.focus({preventScroll:true});
    if(hasG)ST.update();
  };
  if(plain||reduce||!wipe.animate){land(false);return}
  wipeTo.textContent='#'+id;
  var a=wipe.animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:200,easing:'cubic-bezier(.76,0,.24,1)',fill:'forwards'});
  a.onfinish=function(){land(true);wipe.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:260,delay:40,easing:'cubic-bezier(.76,0,.24,1)',fill:'forwards'})};
}
var menu=$('#menu');
d.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="#"]');
  if(!a)return;var id=a.getAttribute('href').slice(1);if(!id||!d.getElementById(id))return;
  e.preventDefault();
  if(menu.open)menu.close();
  if(caseEl.open)closeCase(true);
  goTo(id,true,a.classList.contains('skip')||e.detail===0);
  if(history.replaceState)try{history.replaceState(null,'','#'+id)}catch(err){}
});
$('#menu-open').addEventListener('click',function(){menu.showModal();root.style.overflow='hidden'});
$('#menu-close').addEventListener('click',function(){menu.close()});
menu.addEventListener('close',function(){root.style.overflow=''});

var tz='Asia/Manila',clockT=$('#clock-time'),clockN=$('#clock-note');
function tick(){
  var now=new Date();
  var fmt=new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'numeric',minute:'2-digit'}).format(now);
  var hr=+new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'numeric',hourCycle:'h23'}).format(now);
  clockT.textContent=fmt;
  clockT.setAttribute('datetime',new Intl.DateTimeFormat('en-CA',{timeZone:tz,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(now));
  clockN.textContent=(hr>=22||hr<7)?'Asia/Manila. Messages sent now get a reply in the morning.':'Asia/Manila. Good time to send a message.';
}
tick();setInterval(tick,15000);

var cursor=$('#cursor'),tag=$('#cursor-tag');
var motion=!reduce&&hasG,useCursor=false;
var mx=-100,my=-100;
function setFine(v){fine=v;useCursor=fine&&motion;root.classList.toggle('has-cursor',useCursor&&!caseEl.open);if(!useCursor)cursor.classList.add('is-hidden')}
var isMouse=function(e){return e.pointerType==='mouse'};
if(motion){
  var qdx=G.quickSetter('.cursor__dot','x','px'),qdy=G.quickSetter('.cursor__dot','y','px');
  var qrx=G.quickTo('.cursor__ring','x',{duration:.35,ease:'power3'}),qry=G.quickTo('.cursor__ring','y',{duration:.35,ease:'power3'});
  var qtx=G.quickTo('.cursor__tag','x',{duration:.25,ease:'power3'}),qty=G.quickTo('.cursor__tag','y',{duration:.25,ease:'power3'});
  W.addEventListener('pointermove',function(e){if(!useCursor||!isMouse(e))return;mx=e.clientX;my=e.clientY;qdx(mx);qdy(my);qrx(mx);qry(my);qtx(mx);qty(my);cursor.classList.remove('is-hidden')},{passive:true});
  d.addEventListener('pointerleave',function(){cursor.classList.add('is-hidden')});
  d.addEventListener('pointerover',function(e){
    if(!useCursor)return;
    var t=e.target;
    cursor.classList.toggle('is-link',!!(t.closest&&t.closest('a,button,.gnode')));
    cursor.classList.toggle('is-hidden',!!(t.closest&&t.closest('input')));
  });
  $$('[data-magnetic]').forEach(function(el){
    var qx=G.quickTo(el,'x',{duration:.5,ease:'elastic.out(1,.4)'}),qy=G.quickTo(el,'y',{duration:.5,ease:'elastic.out(1,.4)'});
    el.addEventListener('pointermove',function(e){if(!fine||!isMouse(e))return;var r=el.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.35);qy((e.clientY-r.top-r.height/2)*.45)});
    el.addEventListener('pointerleave',function(){qx(0);qy(0)});
  });
}

var preview=$('#preview'),pimg=$('img',preview);
var pqx=hasG?G.quickTo(preview,'x',{duration:.55,ease:'power3'}):null,pqy=hasG?G.quickTo(preview,'y',{duration:.55,ease:'power3'}):null;
$$('.proj__btn').forEach(function(b){
  var i=+b.dataset.project,node=$('.proj__node',b);
  var ping=function(){node.classList.remove('is-ping');void node.offsetWidth;node.classList.add('is-ping')};
  b.addEventListener('pointerenter',function(e){
    ping();
    if(!fine||!pqx||!isMouse(e))return;
    pimg.src=PROJECTS[i].thumb||PROJECTS[i].img.replace('.webp','-sm.webp');
    preview.classList.add('is-on');
    if(useCursor){tag.textContent='ping 10.0.2.'+(i+1)+' · '+(14+i*3)+'ms';cursor.classList.add('is-tag')}
  });
  b.addEventListener('pointermove',function(e){if(pqx){var pw=preview.offsetWidth;pqx(Math.min(e.clientX+28,innerWidth-pw-16));pqy(e.clientY-preview.offsetHeight/2)}});
  b.addEventListener('pointerleave',function(){preview.classList.remove('is-on');cursor.classList.remove('is-tag')});
  b.addEventListener('focus',ping);
  b.addEventListener('click',function(e){openCase(i,e)});
});

var caseEl=$('#case'),caseIdx=0,closing=false;
function fillCase(i){
  var p=PROJECTS[i];caseIdx=i;
  $('#case-idx').textContent=p.idx+' · connected in '+(14+i*3)+'ms';
  $('#case-conn').textContent='connected · 10.0.2.'+(i+1);
  $('#case-title').textContent=p.title;
  var img=$('#case-img');img.src=p.img;img.alt=p.alt;img.style.objectFit=p.fit||'';img.style.aspectRatio=p.fit?'auto':'';
  $('#case-type').textContent=p.type;$('#case-stack').textContent=p.stack;$('#case-status').textContent=p.status;
  $('#case-problem').textContent=p.problem;$('#case-built').textContent=p.built;$('#case-result').textContent=p.result;
  var body=$('.case__body');$$('.case__extra',body).forEach(function(n){n.remove()});
  (p.detail||[]).forEach(function(x){var dv=d.createElement('div'),h=d.createElement('h3'),pp=d.createElement('p');dv.className='case__extra';h.textContent=x[0];pp.textContent=x[1];dv.appendChild(h);dv.appendChild(pp);body.appendChild(dv)});
  $$('.case__shots',caseEl).forEach(function(n){n.remove()});
  if(p.shots){
    var sh=d.createElement('div');sh.className='case__shots';
    var hd=d.createElement('h3');hd.className='mono muted';hd.textContent='Screenshots';sh.appendChild(hd);
    p.shots.forEach(function(s){
      var f=d.createElement('figure');if(s.wide)f.className='is-wide';var im=d.createElement('img'),c=d.createElement('figcaption');
      im.src=s.src;im.alt=s.alt;im.width=s.w;im.height=s.h;im.loading='lazy';im.decoding='async';
      var a=d.createElement('a');a.href=s.src;a.target='_blank';a.rel='noopener';a.className='case__shot';a.appendChild(im);
      var nt=d.createElement('span');nt.className='sr-only';nt.textContent=' (opens full size in a new tab)';a.appendChild(nt);
      c.className='mono muted';c.textContent=s.cap+' Tap or click to open full size.';f.appendChild(a);f.appendChild(c);sh.appendChild(f);
    });
    $('.case__actions',caseEl).before(sh);
  }
  var lk=$('#case-link');lk.href=p.link?p.link[0]:'https://github.com/Cavhenn';$('#case-link-label').textContent=p.link?p.link[1]:'My GitHub';
  caseEl.scrollTop=0;
}
function openCase(i,e){
  fillCase(i);
  var x=e&&e.clientX?e.clientX:innerWidth/2,y=e&&e.clientY?e.clientY:innerHeight/2;
  caseEl.dataset.x=x;caseEl.dataset.y=y;
  preview.classList.remove('is-on');
  caseEl.showModal();
  root.classList.remove('has-cursor');
  root.style.overflow='hidden';
  if(!reduce&&caseEl.animate){
    caseEl.classList.add('is-revealing');
    var rv=caseEl.animate({clipPath:['inset(50% 50% 50% 50%)','inset(calc(50% - 1px) 0 calc(50% - 1px) 0)','inset(0 0 0 0)'],offset:[0,.38,1]},{duration:950,easing:'cubic-bezier(.76,0,.24,1)'});
    rv.onfinish=rv.oncancel=function(){caseEl.classList.remove('is-revealing')};
    if(hasG){
      G.from('.case__bar',{scaleX:0,transformOrigin:'0 50%',duration:.7,ease:'expo.out',delay:.45});
      G.from(['#case-idx','#case-title','.case__fig','.case__meta div','.case__body > div'],{y:46,opacity:0,clipPath:'inset(0 0 100% 0)',duration:.9,ease:'expo.out',stagger:.06,delay:.5,clearProps:'clipPath'});
    }
  }
  $('#case-close').focus();
}
function closeCase(fast){
  if(closing||!caseEl.open)return;
  var done=function(){caseEl.close()};
  if(fast||reduce||!caseEl.animate){done();return}
  closing=true;
  var out=caseEl.animate({clipPath:['inset(0 0 0 0)','inset(calc(50% - 1px) 0 calc(50% - 1px) 0)','inset(50% 50% 50% 50%)'],offset:[0,.62,1]},{duration:650,easing:'cubic-bezier(.76,0,.24,1)',fill:'forwards'});
  out.onfinish=function(){done();out.cancel()};
}
$('#case-close').addEventListener('click',function(){closeCase()});
setFine(fine);
fineMQ.addEventListener('change',function(e){setFine(e.matches)});
caseEl.addEventListener('cancel',function(e){e.preventDefault();closeCase()});
caseEl.addEventListener('close',function(){closing=false;root.style.overflow='';if(useCursor)root.classList.add('has-cursor')});
$('#case-next').addEventListener('click',function(){
  var n=(caseIdx+1)%PROJECTS.length;
  if(reduce||!hasG){fillCase(n);return}
  G.to('.case__in',{opacity:0,y:-20,duration:.25,ease:'power2.in',onComplete:function(){fillCase(n);G.fromTo('.case__in',{opacity:0,y:30},{opacity:1,y:0,duration:.6,ease:'expo.out'})}});
});

var svc=$('#services'),track=$('#track'),panMQ=W.matchMedia('(min-width: 900px)');
if(hasG&&!reduce&&panMQ.matches){
  svc.classList.add('is-pan');$('.services__viewport').removeAttribute('tabindex');
  var dist=function(){return Math.max(0,track.scrollWidth-innerWidth)};
  var setH=function(){svc.style.height=(innerHeight+dist())+'px'};
  setH();ST.addEventListener('refreshInit',setH);
  var pan=G.to(track,{x:function(){return -dist()},ease:'none',scrollTrigger:{trigger:svc,start:'top top',end:'bottom bottom',scrub:.8,invalidateOnRefresh:true}});
  track.addEventListener('focusin',function(e){
    var card=e.target.closest('.packet');if(!card)return;
    var st=pan.scrollTrigger,p=Math.min(1,Math.max(0,(card.offsetLeft-innerWidth*.2)/Math.max(1,dist())));
    var y=st.start+(st.end-st.start)*p;
    jump(function(){W.scrollTo(0,y)});
  });
}

later(function graph(){
  var box=$('#graph');if(!box)return;
  var cv=$('canvas',box),ctx=cv.getContext('2d'),keys=$$('.graph__key'),resetBtn=$('.graph__reset',box);
  var N=[['cavhen','root',0],['network','network',1],['web','web',1],['code','code',1],['tools','tools',1],
    ['Cisco Packet Tracer','network',2],['TCP/IP','network',2],['Structured Cabling','network',2],['VLAN / Subnetting','network',2],
    ['HTML','web',2],['CSS','web',2],['JavaScript','web',2],['PHP','web',2],['MySQL','web',2],
    ['Java','code',2],['C++','code',2],['JavaFX','code',2],
    ['Figma','tools',2],['IntelliJ','tools',2],['VS Code','tools',2],['Git','tools',2]];
  var E=[[0,1],[0,2],[0,3],[0,4],[1,5],[1,6],[1,7],[1,8],[2,9],[2,10],[2,11],[2,12],[2,13],[3,14],[3,15],[4,16],[4,17],[4,18],[4,19],
    [5,6],[6,8],[7,5],[8,7],[6,12],[9,10],[9,11],[11,12],[12,13],[14,17],[15,18],[18,11],[19,18],[16,10],[14,15],[3,20],[20,14]];
  var HUB={network:1,web:2,code:3,tools:4},GROUPS=['network','web','code','tools'];
  var nb=N.map(function(){return []});E.forEach(function(e){nb[e[0]].push(e[1]);nb[e[1]].push(e[0])});
  var nodes=N.map(function(n,i){
    var b=d.createElement('button');b.type='button';b.className='gnode'+(n[2]===0?' gnode--root':n[2]===1?' gnode--hub':'');b.textContent=n[0];
    b.dataset.group=n[1];b.setAttribute('aria-pressed','false');
    b.setAttribute('aria-label',n[2]===0?'cavhen, the centre. Connected to network, web, code and tools.':n[0]+(n[2]===1?' group':', '+n[1])+'. Connected to '+nb[i].map(function(k){return N[k][0]}).join(', ')+'.');
    box.appendChild(b);return {el:b,x:0,y:0,vx:0,vy:0,fx:null,fy:null,w:0,h:0};
  });
  var bw=0,bh=0,dpr=Math.min(W.devicePixelRatio||1,2),alpha=1,omega=0,visible=false,raf=0,col={},hover=-1,focusI=-1,sel=null,litKey='',dragging=false,suppress=false;
  var L={ln:{},le:{},src:[],on:false};
  var rgba=function(c,a){return 'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')'};
  function rgb(v){var c=d.createElement('i');c.style.color=v;d.body.appendChild(c);var m=getComputedStyle(c).color.match(/\d+(\.\d+)?/g)||[0,0,0];c.remove();return [+m[0],+m[1],+m[2]]}
  function colors(){col.ink=rgb(cssVar('--ink'));col.sig=rgb(cssVar('--signal'));col.alt=rgb(cssVar('--signal-alt'))}
  function measure(){nodes.forEach(function(n){n.w=n.el.offsetWidth;n.h=n.el.offsetHeight})}
  function size(){
    var r=box.getBoundingClientRect(),ow=bw,oh=bh;bw=r.width;bh=r.height;
    cv.width=Math.round(bw*dpr);cv.height=Math.round(bh*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);measure();
    if(ow&&oh)nodes.forEach(function(n){n.x*=bw/ow;n.y*=bh/oh});
  }
  function seed(){
    var cx=bw/2,cy=bh/2,m=Math.min(bw,bh),sx=bw/bh>1.3?1.55:1;
    GROUPS.forEach(function(g,gi){
      var a=-Math.PI/2+gi*Math.PI/2+.45,mem=[];
      nodes[HUB[g]].x=cx+Math.cos(a)*m*.2*sx;nodes[HUB[g]].y=cy+Math.sin(a)*m*.2;
      N.forEach(function(n,i){if(n[2]===2&&n[1]===g)mem.push(i)});
      mem.forEach(function(i,k){var b=a+(k-(mem.length-1)/2)*.42;nodes[i].x=cx+Math.cos(b)*m*.4*sx;nodes[i].y=cy+Math.sin(b)*m*.4});
    });
    nodes[0].x=cx;nodes[0].y=cy;nodes.forEach(function(n){n.vx=n.vy=0;n.fx=n.fy=null});alpha=1;
  }
  function step(){
    var cx=bw/2,cy=bh/2,m=Math.min(bw,bh),wide=bw/bh>1.3?2.2:1,R=m*m*.013,i,j,a,b,dx,dy,dd,dl,f,ox,oy,q;
    for(i=0;i<nodes.length;i++){a=nodes[i];
      for(j=i+1;j<nodes.length;j++){b=nodes[j];dx=b.x-a.x;dy=b.y-a.y;dd=dx*dx+dy*dy+.01;dl=Math.sqrt(dd);f=R/dd;
        a.vx-=dx/dl*f;a.vy-=dy/dl*f;b.vx+=dx/dl*f;b.vy+=dy/dl*f;
        ox=(a.w+b.w)/2+10-Math.abs(dx);oy=(a.h+b.h)/2+8-Math.abs(dy);
        if(ox>0&&oy>0){if(ox<oy){q=(dx>0?1:-1)*ox*.22;a.vx-=q;b.vx+=q}else{q=(dy>0?1:-1)*oy*.22;a.vy-=q;b.vy+=q}}
      }
    }
    E.forEach(function(e){
      var A=nodes[e[0]],B=nodes[e[1]],ka=N[e[0]][2],kb=N[e[1]][2],cross=ka===2&&kb===2,rest=(cross?.34:ka+kb===1?.25:.22)*m,st=cross?.004:.02;
      var ex=B.x-A.x,ey=B.y-A.y,el=Math.sqrt(ex*ex+ey*ey)||1,ff=(el-rest)*st;ex/=el;ey/=el;A.vx+=ex*ff;A.vy+=ey*ff;B.vx-=ex*ff;B.vy-=ey*ff;
    });
    nodes.forEach(function(n,k){
      var g=k?.0024:.06;n.vx+=(cx-n.x)*g/(k?wide:1);n.vy+=(cy-n.y)*g;
      if(n.fx!==null){n.x=n.fx;n.y=n.fy;n.vx=n.vy=0;return}
      n.vx*=.8;n.vy*=.8;n.x+=n.vx*alpha;n.y+=n.vy*alpha;
      var hw=n.w/2+8,hh=n.h/2+8;n.x=Math.max(hw,Math.min(bw-hw,n.x));n.y=Math.max(hh,Math.min(bh-hh,n.y));
    });
    alpha*=.985;
  }
  function rotate(t){
    var cx=bw/2,cy=bh/2,c=Math.cos(t),sn=Math.sin(t);
    nodes.forEach(function(n,k){if(!k||n.fx!==null)return;var x=n.x-cx,y=n.y-cy;n.x=cx+x*c-y*sn;n.y=cy+x*sn+y*c});
  }
  function active(){return hover>=0?{n:hover}:focusI>=0?{n:focusI}:sel}
  function litSets(a){
    var ln={},le={},src=[];
    if(!a)return {ln:ln,le:le,src:src,on:false};
    if(a.g){var h=HUB[a.g];ln[0]=ln[h]=1;N.forEach(function(n,i){if(n[1]===a.g)ln[i]=1});
      E.forEach(function(e,k){if(ln[e[0]]&&ln[e[1]]){le[k]=1;src.push([k,e[0]===0||(e[0]===h&&e[1]!==0)?e[0]:e[1]])}})}
    else{ln[a.n]=1;nb[a.n].forEach(function(k){ln[k]=1});E.forEach(function(e,k){if(e[0]===a.n||e[1]===a.n){le[k]=1;src.push([k,a.n])}})}
    return {ln:ln,le:le,src:src,on:true};
  }
  function relight(){
    var a=active(),key=a?(a.g?'g'+a.g:'n'+a.n):'';if(key===litKey)return;litKey=key;L=litSets(a);
    nodes.forEach(function(n,i){var lit=!!(L.on&&L.ln[i]);n.el.classList.toggle('is-hot',lit&&!(a.g&&i===0));n.el.classList.toggle('is-dim',L.on&&!lit)});
    kick();
  }
  function select(v){
    var same=sel&&v&&(sel.g?sel.g===v.g:sel.n===v.n);sel=same?null:v;
    nodes.forEach(function(n,i){n.el.setAttribute('aria-pressed',String(!!(sel&&!sel.g&&sel.n===i)))});
    keys.forEach(function(k){k.setAttribute('aria-pressed',String(!!(sel&&sel.g===k.dataset.group)))});
    litKey='~';relight();
  }
  function draw(t){
    ctx.clearRect(0,0,bw,bh);
    for(var pass=0;pass<2;pass++){
      for(var k=0;k<E.length;k++){
        var hot=!!L.le[k];if(hot!==!!pass)continue;
        var A=nodes[E[k][0]],B=nodes[E[k][1]];ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);
        ctx.strokeStyle=hot?rgba(col.sig,1):rgba(col.ink,L.on?.07:.22);ctx.lineWidth=hot?1.6:1;ctx.stroke();
      }
    }
    if(L.on){
      ctx.fillStyle=rgba(col.alt,1);
      for(var s=0;s<L.src.length;s++){
        var ed=E[L.src[s][0]],from=L.src[s][1],to=ed[0]===from?ed[1]:ed[0],P=nodes[from],Q=nodes[to];
        for(var q=0;q<2;q++){var f=reduce?.5:((t*.00055)+q/2+s*.13)%1;ctx.beginPath();ctx.arc(P.x+(Q.x-P.x)*f,P.y+(Q.y-P.y)*f,2.8,0,6.283);ctx.fill()}
      }
    }
    nodes.forEach(function(n){n.el.style.transform='translate('+(n.x-n.w/2).toFixed(1)+'px,'+(n.y-n.h/2).toFixed(1)+'px)'});
  }
  function frame(t){
    raf=0;if(!visible||d.hidden)return;
    if(!reduce){
      if(!dragging&&Math.abs(omega)>.0004){rotate(omega);omega*=.93;alpha=Math.max(alpha,.06)}
      if(alpha>.01||dragging)step();
    }
    draw(t);
    if(!reduce&&(alpha>.01||Math.abs(omega)>.0004||dragging||L.on))raf=requestAnimationFrame(frame);
  }
  function kick(){if(!raf&&visible)raf=requestAnimationFrame(frame)}
  function heat(v){alpha=Math.max(alpha,v);kick()}
  function settle(n){for(var k=0;k<n;k++)step()}
  colors();size();seed();settle(reduce?420:140);alpha=reduce?0:.4;draw(0);
  if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){measure();if(reduce)settle(120);heat(.3)});
  new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible)kick()},{rootMargin:'60px'}).observe(box);
  d.addEventListener('cvh:theme',function(){colors();kick()});
  d.addEventListener('visibilitychange',kick);
  var rto;W.addEventListener('resize',function(){clearTimeout(rto);rto=setTimeout(function(){size();if(reduce)settle(160);heat(.3)},120)});
  var drag=null;
  box.addEventListener('pointerdown',function(e){
    if(e.button>0||e.target===resetBtn)return;
    suppress=false;omega=0;
    var r=box.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,el=e.target.closest('.gnode'),ni=-1;
    nodes.forEach(function(n,i){if(n.el===el)ni=i});
    drag={id:e.pointerId,ni:ni,sx:e.clientX,sy:e.clientY,moved:false,ox:0,oy:0,ang:Math.atan2(py-bh/2,px-bw/2),lt:performance.now()};
    if(ni>=0){drag.ox=px-nodes[ni].x;drag.oy=py-nodes[ni].y}
  });
  box.addEventListener('pointermove',function(e){
    if(!drag||e.pointerId!==drag.id)return;
    if(!drag.moved){if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<4)return;drag.moved=true;dragging=true;box.classList.add('is-drag');try{box.setPointerCapture(e.pointerId)}catch(err){}}
    var r=box.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;
    if(drag.ni>=0){var n=nodes[drag.ni];n.fx=px-drag.ox;n.fy=py-drag.oy;if(reduce){n.x=n.fx;n.y=n.fy}heat(.5)}
    else{
      var a=Math.atan2(py-bh/2,px-bw/2),da=a-drag.ang;if(da>Math.PI)da-=Math.PI*2;if(da<-Math.PI)da+=Math.PI*2;
      drag.ang=a;rotate(da);var now=performance.now();omega=reduce?0:da*16/Math.max(8,now-drag.lt);drag.lt=now;heat(.1);
    }
    kick();
  });
  var end=function(e){
    if(!drag||e.pointerId!==drag.id)return;
    if(drag.ni>=0){nodes[drag.ni].fx=nodes[drag.ni].fy=null;heat(.35)}
    if(drag.moved){dragging=false;box.classList.remove('is-drag');suppress=true}
    drag=null;kick();
  };
  box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end);
  box.addEventListener('click',function(e){if(suppress){suppress=false;e.stopPropagation();e.preventDefault();return}if(e.target===box||e.target===cv)select(null)},true);
  nodes.forEach(function(n,i){
    n.el.addEventListener('pointerenter',function(e){if(e.pointerType!=='mouse'||dragging)return;hover=i;relight()});
    n.el.addEventListener('pointerleave',function(){if(hover===i){hover=-1;relight()}});
    n.el.addEventListener('focus',function(){focusI=i;relight()});
    n.el.addEventListener('blur',function(){if(focusI===i){focusI=-1;relight()}});
    n.el.addEventListener('click',function(){if(N[i][2]===1)select({g:N[i][1]});else if(N[i][2]===0)select(null);else select({n:i})});
    n.el.addEventListener('keydown',function(e){
      var mv={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
      if(e.key==='Escape'&&sel){select(null);return}
      if(!mv)return;e.preventDefault();var st=e.shiftKey?60:24;n.x+=mv[0]*st;n.y+=mv[1]*st;n.vx=n.vy=0;draw(performance.now());heat(.3);
    });
  });
  keys.forEach(function(k){
    k.addEventListener('click',function(){select({g:k.dataset.group})});
    k.addEventListener('pointerenter',function(){if(!sel){hover=HUB[k.dataset.group];relight()}});
    k.addEventListener('pointerleave',function(){if(hover===HUB[k.dataset.group]){hover=-1;relight()}});
  });
  resetBtn.addEventListener('click',function(){select(null);omega=0;seed();settle(reduce?420:60);if(reduce){alpha=0;kick()}else heat(.6)});
});

$('#copy').addEventListener('click',function(){
  var addr='hubkeyvhen@gmail.com',st=$('#copy-status');
  var fallback=function(){var r=d.createRange();r.selectNodeContents($('#email'));var s=getSelection();s.removeAllRanges();s.addRange(r);st.textContent='Selected. Press Ctrl+C to copy.'};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(addr).then(function(){st.textContent='Copied.'},fallback);else fallback();
  setTimeout(function(){st.textContent=''},4000);
});

later(function term(){
  var log=$('#term-log'),form=$('#term-form'),input=$('#term-input'),termEl=$('#term'),busy=false,hist=[],hi=0;
  var out=function(t,c){var p=d.createElement('p');if(c)p.className=c;p.textContent=t;log.appendChild(p);log.scrollTop=log.scrollHeight;return p};
  var seq=function(lines,gap,cb){var i=0;busy=true;(function next(){if(i>=lines.length){busy=false;if(cb)cb();return}var l=lines[i++];if(typeof l==='function')l();else out(l[0],l[1]);setTimeout(next,reduce?0:gap)})()};
  var origin=function(){var r=termEl.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
  var fx=function(kind){var o=origin();if(W.cvhFx)W.cvhFx[kind](o[0],o[1])};
  var pad=function(t,n){t=String(t);while(t.length<n)t+=' ';return t};
  var C={
    help:function(){seq([['help             list commands'],['neofetch         system profile'],['trace            the route you just scrolled, hop by hop'],['nmap cavhen      scan my open services'],['ping cavhen      check if I am reachable'],['theme            switch day / night routing'],['whoami           who you are, who I am'],['email            show my email address'],['github           link to my GitHub'],['resume           download my résumé (PDF)'],['clear            clear the screen']],35)},
    nmap:function(a){
      if(a&&a!=='cavhen'&&a!=='10.0.5.1'){out('nmap: '+a+': failed to resolve. Try nmap cavhen.','t-dim');return}
      var now=new Date(),stamp=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0')+' '+String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
      seq([['Starting Nmap 7.95 ( cavhen-shell ) at '+stamp,'t-dim'],['Nmap scan report for cavhen (10.0.5.1)'],['Host is up (0.092s latency).','t-dim'],[''],
        ['PORT      STATE   SERVICE     DETAILS','t-dim'],
        ['443/tcp   open    web-dev     fast, accessible websites','t-in'],
        ['179/tcp   open    networking  routers, cabling, Wi-Fi','t-in'],
        ['5173/tcp  open    ui-design   Figma layouts, prototypes','t-in'],
        ['23/tcp    closed  telnet      it is 2026','t-dim'],[''],
        ['Nmap done: 1 IP address (1 host up) scanned in 0.42 seconds','t-dim'],
        ['3 services open. Type email to connect.','t-alt']],120);
    },
    neofetch:function(){
      var info=[['','cavhen@cdo','t-in'],['','----------','t-dim'],['role','web dev + network'],['loc','Cagayan de Oro, PH'],['edu','BSIT, Liceo (2nd yr)'],['cert','TESDA NC II, to 2030'],['stack','HTML CSS JS PHP MySQL'],['net','Cisco Packet Tracer'],['shell','cavhen-shell 2.0'],['theme',isDark()?'night routing':'drafting paper'],['status','open for freelance','t-in']];
      var art=['      o----o      ','     /|\\  /|\\     ','    o-+-O--+-o    ','     \\|/  \\|/     ','      o----o      ','   10.0.5.1/24    ','                  ','                  ','                  ','                  ','                  '];
      var cols=Math.floor(log.clientWidth/7.9),wide=cols>=46;
      var lines=info.map(function(r,i){return [(wide?art[i]:'')+(r[0]?pad(r[0],8):'')+r[1],r[2]||(wide&&i<5?'t-art':'')]});
      lines.push(function(){var p=d.createElement('p');p.className='t-sw';['--ink','--signal','--signal-alt','--graphite','--paper'].forEach(function(v){var i=d.createElement('i');i.style.background=cssVar(v);p.appendChild(i)});log.appendChild(p);log.scrollTop=log.scrollHeight});
      seq(lines,45);
    },
    trace:function(){
      var lines=[['traceroute to cavhen (10.0.5.1), 6 hops max','t-dim']];
      HOPS.forEach(function(h,i){
        lines.push(function(){
          var ms=Math.max(1,h.ms+Math.round(Math.random()*4-1)),bar='',n=Math.round(ms/92*16);for(var k=0;k<16;k++)bar+=k<n?'▮':'·';
          out(' '+i+'  '+pad(i?'10.0.'+i+'.1':'192.168.1.1',12)+pad(ms+' ms',7)+bar+'  '+h.label,i===HOPS.length-1?'t-in':ms>60?'t-alt':'');
          var tk=ticks[i];if(tk){tk.classList.add('is-trace');setTimeout(function(){tk.classList.remove('is-trace')},700)}
        });
      });
      lines.push(['destination reached · 6 hops · 0% loss','t-in']);
      seq(lines,260);
    },
    ping:function(a){
      if(a&&a!=='cavhen'&&a!=='cavhen.dev'){out('ping: '+a+': host is not on this network. Try ping cavhen.','t-dim');return}
      var r=[['PING cavhen (10.0.5.1) from Cagayan de Oro: 56 data bytes']];
      for(var k=0;k<4;k++)(function(k){r.push(function(){out('64 bytes from 10.0.5.1: icmp_seq='+k+' ttl=64 time='+(88+Math.round(Math.random()*8))+' ms');fx('ping')})})(k);
      r.push(['--- cavhen ping statistics ---','t-dim'],['4 packets sent, 4 received, 0% packet loss','t-dim'],['']);
      r.push(['reply from cavhen: Got your ping. I\'m taking new web and network work. Email hubkeyvhen@gmail.com and I\'ll reply within 24 hours on weekdays.','t-in']);
      seq(r,380);
    },
    theme:function(){themeBtn.click();setTimeout(function(){out('theme: '+(isDark()?'night routing':'drafting paper')+' engaged','t-in')},60)},
    whoami:function(){out('visitor. I\'m Cavhen, a web developer and network specialist in Cagayan de Oro.')},
    email:function(){out('hubkeyvhen@gmail.com','t-in')},
    github:function(){out('https://github.com/Cavhenn','t-in')},
    resume:function(){out('Downloading Cavhen-Bulawin-Resume.pdf','t-in');var a=d.createElement('a');a.href='assets/Cavhen-Bulawin-Resume.pdf';a.download='';d.body.appendChild(a);a.click();a.remove()},
    clear:function(){log.textContent=''},
    sudo:function(){out('Permission denied. Nice try.','t-dim')},
    ls:function(){out('about  work  services  stack  contact')},
    hello:function(){out('Hi. Type neofetch, or nmap cavhen.')}
  };
  C.hi=C.hello;C.contact=C.email;C.traceroute=C.trace;C.tracert=C.trace;C.fetch=C.neofetch;C.scan=C.nmap;
  form.addEventListener('submit',function(e){
    e.preventDefault();if(busy)return;
    var raw=input.value.trim();input.value='';if(!raw)return;
    hist.push(raw);hi=hist.length;
    out('visitor@net:~$ '+raw,'t-dim');
    var parts=raw.toLowerCase().split(/\s+/),cmd=parts[0],arg=parts[1];
    if(C[cmd])C[cmd](arg);else out('command not found: '+cmd+'. Type help to see what works.','t-dim');
  });
  input.addEventListener('keydown',function(e){
    if(e.key==='ArrowUp'&&hist.length){e.preventDefault();hi=Math.max(0,hi-1);input.value=hist[hi]}
    else if(e.key==='ArrowDown'&&hist.length){e.preventDefault();hi=Math.min(hist.length,hi+1);input.value=hist[hi]||''}
  });
});

(function net(){
  var cv=$('#net');if(!cv)return;
  var mobile=W.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  var lowEnd=mobile&&((navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4);
  var gap=lowEnd?50:mobile?40:32,cap=lowEnd?1:mobile?1.25:1.5;
  var gl=null,ctx=null;
  if(!mobile){try{gl=cv.getContext('webgl',{premultipliedAlpha:true,antialias:true,alpha:true,powerPreference:'low-power'})}catch(e){gl=null}}
  if(!gl)ctx=cv.getContext('2d');
  var dpr=Math.min(W.devicePixelRatio||1,gl?1.75:cap);
  var Wd=0,Hd=0,nodes=[],edges=[],adj=[],origin=0,dest=0,target=-1,path=[],pathSet={},onPath={},cum=[],plen=0;
  var ptr={x:-1e4,y:-1e4,inside:false},on=0,col={},visible=true,raf=0,t0=performance.now();
  function hex(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(function(c){return c+c}).join('');var n=parseInt(h,16);return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}
  function colors(){col.ink=hex(cssVar('--ink')||'#353A3F');col.paper=hex(cssVar('--paper')||'#F2F1EC');col.sig=hex(cssVar('--signal')||'#1A6BFF');col.route=hex(cssVar('--route')||'#1A6BFF');col.dark=isDark()?1:0}
  function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
  function nearest(x,y){var b=0,bd=1e12;nodes.forEach(function(n,i){var dd=(n.x-x)*(n.x-x)+(n.y-y)*(n.y-y);if(dd<bd){bd=dd;b=i}});return b}
  function route(a,b){var prev=new Array(nodes.length).fill(-1),q=[a],seen={};seen[a]=1;while(q.length){var u=q.shift();if(u===b)break;adj[u].forEach(function(v){if(!seen[v]){seen[v]=1;prev[v]=u;q.push(v)}})}var p=[b];while(p[0]!==a&&prev[p[0]]>=0)p.unshift(prev[p[0]]);return p[0]===a?p:[a]}
  function setTarget(i){
    if(i===target)return;target=i;path=route(origin,i);pathSet={};onPath={};path.forEach(function(k){onPath[k]=1});
    for(var k=0;k<path.length-1;k++){var a=path[k],b=path[k+1];pathSet[Math.min(a,b)+'-'+Math.max(a,b)]=1}
  }
  function build(){
    var r=cv.getBoundingClientRect();Wd=r.width;Hd=r.height;cv.width=Math.round(Wd*dpr);cv.height=Math.round(Hd*dpr);
    if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0);
    var R=rng(1558),step=mobile?92:128,cols=Math.max(4,Math.round(Wd/step)),rows=Math.max(4,Math.round(Hd/(step*.82)));
    nodes=[];
    for(var y=0;y<rows;y++)for(var x=0;x<cols;x++){if(R()<.2)continue;var nx=(x+.5)/cols*Wd+(R()-.5)*Wd/cols*.75,ny=(y+.5)/rows*Hd+(R()-.5)*Hd/rows*.75;nodes.push({bx:nx,by:ny,x:nx,y:ny,ph:R()*6.283,lit:0})}
    var set={};edges=[];adj=nodes.map(function(){return []});
    nodes.forEach(function(n,i){
      var ds=nodes.map(function(m,j){return [j,(m.bx-n.bx)*(m.bx-n.bx)+(m.by-n.by)*(m.by-n.by)]}).sort(function(a,b){return a[1]-b[1]});
      for(var k=1;k<=3&&k<ds.length;k++){var j=ds[k][0],key=Math.min(i,j)+'-'+Math.max(i,j);if(!set[key]){set[key]=1;edges.push([Math.min(i,j),Math.max(i,j)]);adj[i].push(j);adj[j].push(i)}}
    });
    origin=nearest(Wd*.05,Hd*.92);dest=nearest(Wd*.94,Hd*.24);target=-1;setTarget(dest);
  }
  var prog={},buf={},F=null;
  function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
  function pg(vs,fs){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));return p}
  if(gl){
    try{
      prog.field=pg('attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',
        'precision mediump float;uniform vec2 r;uniform vec2 m;uniform float t;uniform float on;uniform vec3 ink;uniform vec3 sig;uniform float dk;'+
        'void main(){vec2 uv=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);float dd=distance(uv,m)/r.y;'+
        'float glow=exp(-dd*dd*16.)*on;float s=sin(dd*64.-t*2.6);float ring=smoothstep(.93,1.,s)*exp(-dd*4.5)*on;'+
        'float a1=glow*mix(.16,.22,dk);float a2=ring*mix(.09,.12,dk);float a=a1+a2-a1*a2;'+
        'vec3 c=mix(sig,mix(ink,sig,dk),a2/(a1+a2+.0001));gl_FragColor=vec4(c,a);}');
      prog.line=pg('attribute vec2 p;attribute vec4 c;uniform vec2 r;varying vec4 v;void main(){vec2 z=p/r*2.-1.;gl_Position=vec4(z.x,-z.y,0.,1.);v=c;}',
        'precision mediump float;varying vec4 v;void main(){gl_FragColor=v;}');
      prog.pt=pg('attribute vec2 p;attribute float s;attribute vec4 f;attribute vec4 k;uniform vec2 r;uniform float d;varying vec4 vf;varying vec4 vk;varying float vs;varying float vw;'+
        'void main(){vec2 z=p/r*2.-1.;gl_Position=vec4(z.x,-z.y,0.,1.);gl_PointSize=s*d;vs=s*d;vw=3.*d/(s*d);vf=f;vk=k;}',
        'precision mediump float;varying vec4 vf;varying vec4 vk;varying float vs;varying float vw;'+
        'void main(){vec2 q=gl_PointCoord*2.-1.;float rr=length(q);float px=2./vs;float rw=vw;'+
        'float outer=1.-smoothstep(1.-px,1.,rr);float inner=1.-smoothstep(1.-rw-px,1.-rw,rr);vec4 c=mix(vk,vf,inner);c.a*=outer;if(c.a<.01)discard;gl_FragColor=c;}');
      buf.tri=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf.tri);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      buf.line=gl.createBuffer();buf.pt=gl.createBuffer();
      gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    }catch(err){gl=null;var fresh=cv.cloneNode(false);cv.parentNode.replaceChild(fresh,cv);cv=fresh;ctx=cv.getContext('2d');dpr=Math.min(W.devicePixelRatio||1,cap)}
  }
  var A={},U={},LV=new Float32Array(0),PV=new Float32Array(0),li=0,pi=0;
  if(gl){
    A.fp=gl.getAttribLocation(prog.field,'p');
    ['r','m','t','on','ink','sig','dk'].forEach(function(n){U[n]=gl.getUniformLocation(prog.field,n)});
    A.lp=gl.getAttribLocation(prog.line,'p');A.lc=gl.getAttribLocation(prog.line,'c');U.lr=gl.getUniformLocation(prog.line,'r');
    A.pp=gl.getAttribLocation(prog.pt,'p');A.ps=gl.getAttribLocation(prog.pt,'s');A.pf=gl.getAttribLocation(prog.pt,'f');A.pk=gl.getAttribLocation(prog.pt,'k');
    U.pr=gl.getUniformLocation(prog.pt,'r');U.pd=gl.getUniformLocation(prog.pt,'d');
  }
  function sizeBufs(){var nl=edges.length*36,np=(nodes.length+3)*11;if(LV.length<nl)LV=new Float32Array(nl);if(PV.length<np)PV=new Float32Array(np)}
  function vtx(x,y,r,g,b,a){LV[li++]=x;LV[li++]=y;LV[li++]=r;LV[li++]=g;LV[li++]=b;LV[li++]=a}
  function seg(x1,y1,x2,y2,w,r,g,b,a){var dx=x2-x1,dy=y2-y1,l=Math.sqrt(dx*dx+dy*dy)||1,nx=-dy/l*w/2,ny=dx/l*w/2;
    vtx(x1+nx,y1+ny,r,g,b,a);vtx(x1-nx,y1-ny,r,g,b,a);vtx(x2+nx,y2+ny,r,g,b,a);
    vtx(x2+nx,y2+ny,r,g,b,a);vtx(x1-nx,y1-ny,r,g,b,a);vtx(x2-nx,y2-ny,r,g,b,a)}
  function pt(x,y,s,f0,f1,f2,f3,k0,k1,k2,k3){PV[pi++]=x;PV[pi++]=y;PV[pi++]=s;PV[pi++]=f0;PV[pi++]=f1;PV[pi++]=f2;PV[pi++]=f3;PV[pi++]=k0;PV[pi++]=k1;PV[pi++]=k2;PV[pi++]=k3}
  function pathPoint(f){
    if(path.length<2)return null;var target=f*plen,k=0;while(k<cum.length-1&&cum[k+1]<target)k++;
    var a=nodes[path[k]],b=nodes[path[Math.min(k+1,path.length-1)]],segL=(cum[k+1]-cum[k])||1,u=(target-cum[k])/segL;return [a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u]}
  function update(t){
    if(ptr.inside){var nn=nearest(ptr.x,ptr.y);setTarget(nn);if(useCursor){var tt=(path.length-1)+' hops · '+(3+(path.length-1)*11)+'ms';if(tag.textContent!==tt)tag.textContent=tt}}else setTarget(dest);
    on+=((ptr.inside?1:0)-on)*.06;
    nodes.forEach(function(n){
      var dx=ptr.x-n.bx,dy=ptr.y-n.by,dd=Math.sqrt(dx*dx+dy*dy),lt=ptr.inside?Math.max(0,1-dd/190):0;
      n.lit+=(lt-n.lit)*.12;
      var drift=reduce?0:1;
      n.x=n.bx+Math.sin(t*.00045+n.ph)*7*drift+dx*.07*n.lit;
      n.y=n.by+Math.cos(t*.0004+n.ph*1.3)*6*drift+dy*.07*n.lit;
    });
    cum=[0];plen=0;for(var k=0;k<path.length-1;k++){var a=nodes[path[k]],b=nodes[path[k+1]];plen+=Math.hypot(b.x-a.x,b.y-a.y);cum.push(plen)}
  }
  function render(t){
    var ink=col.ink,sig=col.sig,rt=col.route,paper=col.paper;
    var pulses=[];if(path.length>1){for(var q=0;q<3;q++){var f=((t*.00022)+q/3)%1;var pp=pathPoint(f);if(pp)pulses.push(pp)}}
    if(gl){
      gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
      if(on>.01){
        gl.useProgram(prog.field);gl.bindBuffer(gl.ARRAY_BUFFER,buf.tri);gl.enableVertexAttribArray(A.fp);gl.vertexAttribPointer(A.fp,2,gl.FLOAT,false,0,0);
        gl.uniform2f(U.r,cv.width,cv.height);gl.uniform2f(U.m,ptr.x*dpr,ptr.y*dpr);gl.uniform1f(U.t,t*.001);gl.uniform1f(U.on,on);
        gl.uniform3fv(U.ink,ink);gl.uniform3fv(U.sig,sig);gl.uniform1f(U.dk,col.dark);
        gl.drawArrays(gl.TRIANGLES,0,3);gl.disableVertexAttribArray(A.fp);
      }
      sizeBufs();li=0;
      for(var ei=0;ei<edges.length;ei++){var e=edges[ei],a=nodes[e[0]],b=nodes[e[1]],lit=Math.max(a.lit,b.lit);
        if(pathSet[e[0]+'-'+e[1]])seg(a.x,a.y,b.x,b.y,2.2,rt[0],rt[1],rt[2],.95);
        else seg(a.x,a.y,b.x,b.y,1+lit*.8,ink[0],ink[1],ink[2],.13+lit*.5)}
      gl.useProgram(prog.line);gl.bindBuffer(gl.ARRAY_BUFFER,buf.line);gl.bufferData(gl.ARRAY_BUFFER,LV.subarray(0,li),gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(A.lp);gl.enableVertexAttribArray(A.lc);
      gl.vertexAttribPointer(A.lp,2,gl.FLOAT,false,24,0);gl.vertexAttribPointer(A.lc,4,gl.FLOAT,false,24,8);
      gl.uniform2f(U.lr,Wd,Hd);gl.drawArrays(gl.TRIANGLES,0,li/6);
      gl.disableVertexAttribArray(A.lp);gl.disableVertexAttribArray(A.lc);
      pi=0;
      for(var ni=0;ni<nodes.length;ni++){
        var n=nodes[ni],isT=ni===target,isO=ni===origin,isP=onPath[ni],nl=n.lit;
        var sz=isT?20:isO?14:isP?13:9+nl*5,fc=isT||isO?ink:(isP||nl>.35)?sig:paper;
        pt(n.x,n.y,sz,fc[0],fc[1],fc[2],1,ink[0],ink[1],ink[2],isP||isT||nl>.2?1:.55);
      }
      for(var q2=0;q2<pulses.length;q2++)pt(pulses[q2][0],pulses[q2][1],8,sig[0],sig[1],sig[2],1,ink[0],ink[1],ink[2],1);
      gl.useProgram(prog.pt);gl.bindBuffer(gl.ARRAY_BUFFER,buf.pt);gl.bufferData(gl.ARRAY_BUFFER,PV.subarray(0,pi),gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(A.pp);gl.enableVertexAttribArray(A.ps);gl.enableVertexAttribArray(A.pf);gl.enableVertexAttribArray(A.pk);
      gl.vertexAttribPointer(A.pp,2,gl.FLOAT,false,44,0);gl.vertexAttribPointer(A.ps,1,gl.FLOAT,false,44,8);gl.vertexAttribPointer(A.pf,4,gl.FLOAT,false,44,12);gl.vertexAttribPointer(A.pk,4,gl.FLOAT,false,44,28);
      gl.uniform2f(U.pr,Wd,Hd);gl.uniform1f(U.pd,dpr);
      gl.drawArrays(gl.POINTS,0,pi/11);
      gl.disableVertexAttribArray(A.pp);gl.disableVertexAttribArray(A.ps);gl.disableVertexAttribArray(A.pf);gl.disableVertexAttribArray(A.pk);
    }else{
      var rgba=function(c,a){return 'rgba('+Math.round(c[0]*255)+','+Math.round(c[1]*255)+','+Math.round(c[2]*255)+','+a+')'};
      ctx.clearRect(0,0,Wd,Hd);
      edges.forEach(function(e){var a=nodes[e[0]],b=nodes[e[1]],key=e[0]+'-'+e[1];ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
        if(pathSet[key]){ctx.strokeStyle=rgba(rt,.95);ctx.lineWidth=2}else{ctx.strokeStyle=rgba(ink,.14);ctx.lineWidth=1}ctx.stroke()});
      nodes.forEach(function(n,i){var isT=i===target,isO=i===origin,r=isT?9:isO?6.5:onPath[i]?6:4;ctx.beginPath();ctx.arc(n.x,n.y,r,0,6.283);
        ctx.fillStyle=isT||isO?rgba(ink,1):onPath[i]?rgba(sig,1):rgba(paper,1);ctx.fill();ctx.lineWidth=1.25;ctx.strokeStyle=rgba(ink,onPath[i]||isT?1:.5);ctx.stroke()});
      pulses.forEach(function(p){ctx.beginPath();ctx.arc(p[0],p[1],3.5,0,6.283);ctx.fillStyle=rgba(sig,1);ctx.fill();ctx.strokeStyle=rgba(ink,1);ctx.stroke()});
    }
  }
  var last=0;
  function frame(now){raf=0;if(!visible||d.hidden||root.classList.contains('has-3d'))return;
    if(!ptr.inside&&on<.01&&now-last<gap&&!reduce){raf=requestAnimationFrame(frame);return}
    last=now;var t=now-t0;update(t);render(t);if(!reduce)raf=requestAnimationFrame(frame)}
  function kick(){if(!raf)raf=requestAnimationFrame(frame)}
  colors();build();
  d.addEventListener('cvh:theme',function(){colors();kick()});
  var rto;W.addEventListener('resize',function(){clearTimeout(rto);rto=setTimeout(function(){var r=cv.getBoundingClientRect();if(Math.abs(r.width-Wd)<1&&Math.abs(r.height-Hd)<1)return;build();kick()},150)});
  new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible)kick()}).observe(cv);
  d.addEventListener('visibilitychange',kick);
  var stage=$('.hero__stage');
  stage.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var r=cv.getBoundingClientRect();ptr.x=e.clientX-r.left;ptr.y=e.clientY-r.top;ptr.inside=true;if(useCursor)cursor.classList.add('is-tag');kick()},{passive:true});
  stage.addEventListener('pointerleave',function(){ptr.inside=false;cursor.classList.remove('is-tag');kick()});
  stage.addEventListener('pointerover',function(e){if(e.target.closest('a'))cursor.classList.remove('is-tag')});
  kick();
})();

if(hasG){W.addEventListener('load',function(){ST.refresh()});ST.config({ignoreMobileResize:true})}
});
