/* Kashvi Ramesh Babu — Portfolio | main.js */

/* Cursor */
const CUR=document.getElementById('cur'),TRL=document.getElementById('trail');
let mx=0,my=0,tx=0,ty=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;CUR.style.left=mx+'px';CUR.style.top=my+'px';});
setInterval(()=>{tx+=(mx-tx)*.12;ty+=(my-ty)*.12;TRL.style.left=tx+'px';TRL.style.top=ty+'px';},16);

/* Toast */
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),3200);}

/* Confetti */
function burst(e){
  const cols=['#e879a0','#8b5cf6','#10b981','#0ea5e9','#f59e0b','#f43f5e'];
  for(let i=0;i<20;i++){
    const d=document.createElement('div');d.className='cf';
    d.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;background:${cols[i%cols.length]};border-radius:${i%2?'50%':'2px'};transform:translate(${(Math.random()-.5)*200}px,${(Math.random()-.5)*200}px)`;
    document.body.appendChild(d);setTimeout(()=>d.remove(),950);
  }
}
window.burst=burst;

/* Typing animation */
const ROLES=['AIML Engineer 🤖','Python Developer 🐍','Data Analyst 📊','AI Researcher 🧠','Problem Solver 💡'];
let ri=0,ci=0,del=false;
const TEL=document.querySelector('.typed');
function typeLoop(){
  const r=ROLES[ri];
  if(!del){TEL.textContent=r.slice(0,ci+1);ci++;if(ci===r.length){del=true;setTimeout(typeLoop,1800);return;}}
  else{TEL.textContent=r.slice(0,ci-1);ci--;if(ci===0){del=false;ri=(ri+1)%ROLES.length;}}
  setTimeout(typeLoop,del?55:100);
}
typeLoop();

/* SPA Navigation */
const PAGE_MAP={
  home:'p-home',about:'p-about',skills:'p-skills',
  exp:'p-exp',proj:'p-proj',cert:'p-cert',
  ach:'p-ach',cont:'p-cont',per:'p-per'
};
function go(id){
  Object.values(PAGE_MAP).forEach(pid=>{const el=document.getElementById(pid);if(el)el.classList.remove('on');});
  const pg=document.getElementById(PAGE_MAP[id]||'p-home');
  if(pg){pg.classList.add('on');window.scrollTo(0,0);}
  document.querySelectorAll('.navul li a').forEach(a=>a.classList.remove('on'));
  document.querySelectorAll('.navul li a').forEach(a=>{if(a.getAttribute('onclick')===`go('${id}')`)a.classList.add('on');});
  if(id==='skills')buildSkills();
}
window.go=go;
document.querySelectorAll('.navul li a').forEach(a=>{if(a.getAttribute('onclick')==="go('home')")a.classList.add('on');});

/* Skills */
const SK=[
  {n:'Python',i:'🐍',w:88},{n:'SQL',i:'🗄️',w:75},
  {n:'HTML',i:'🌐',w:78},{n:'C',i:'💻',w:70},
  {n:'Pandas',i:'🐼',w:82},{n:'NumPy',i:'🔢',w:80},
  {n:'Scikit-Learn',i:'🧪',w:80},{n:'Matplotlib',i:'📈',w:78},
  {n:'OpenCV',i:'👁️',w:75},{n:'Machine Learning',i:'🤖',w:82},
  {n:'Data Analysis',i:'📊',w:85},{n:'Deep Learning',i:'🧠',w:72},
  {n:'PyCharm',i:'⚡',w:80},{n:'Jupyter',i:'📓',w:85},
  {n:'VS Code',i:'🔷',w:85},{n:'Git',i:'🔀',w:75},
];
function buildSkills(){
  const g=document.getElementById('skgrid');
  if(g._done)return;g._done=true;
  SK.forEach(s=>{
    const d=document.createElement('div');d.className='skcard';
    d.innerHTML=`<span class="skie">${s.i}</span><div class="sknm">${s.n}</div><div class="skbg"><div class="skb" data-w="${s.w}"></div></div><div class="skp">${s.w}%</div>`;
    d.addEventListener('click',burst);g.appendChild(d);
  });
  setTimeout(()=>g.querySelectorAll('.skb').forEach(b=>b.style.width=b.dataset.w+'%'),120);
}

/* Contact */
async function sendMsg(){
  const n=document.getElementById('fn').value.trim();
  const e=document.getElementById('fe').value.trim();
  const s=document.getElementById('fs').value.trim();
  const m=document.getElementById('fm').value.trim();
  if(!n||!e||!m){toast('⚠️ Name, email and message are required!');return;}
  const btn=document.getElementById('sbtn');btn.disabled=true;btn.textContent='Sending...';
  try{
    const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:n,email:e,subject:s,message:m})});
    const d=await res.json();
    if(d.ok){toast('✅ '+d.msg);['fn','fe','fs','fm'].forEach(id=>document.getElementById(id).value='');}
    else toast('❌ '+d.err);
  }catch(err){toast('❌ Server error. Please try again.');}
  finally{btn.disabled=false;btn.innerHTML='📨 Send Message';}
}
window.sendMsg=sendMsg;

/* Konami Easter egg */
let kk=[];
document.addEventListener('keydown',e=>{kk.push(e.keyCode);if(kk.length>10)kk.shift();if(JSON.stringify(kk)===JSON.stringify([38,38,40,40,37,39,37,39,66,65])){toast('🎀 Konami Code! Easter egg 🥚');for(let i=0;i<50;i++)setTimeout(()=>burst({clientX:Math.random()*innerWidth,clientY:Math.random()*innerHeight}),i*40);}});
