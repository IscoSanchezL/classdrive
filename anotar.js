/* Class Drive · Anotar: congela la pantalla y dibuja encima (también sobre Canva/presentaciones).
   Módulo aparte: no toca datos ni la planeación. Alt+D abre/cierra. */
(()=>{
const COLORS=['#ef4444','#f0a500','#10b981','#06b6d4','#818cf8','#ffffff','#0f172a'];
const A={on:false,live:false,tool:'pen',col:COLORS[0],strokes:[],cur:null,cv:null,c:null,bar:null,dpr:1};
function css(){if(document.getElementById('anotar-css'))return;const s=document.createElement('style');s.id='anotar-css';s.textContent=`
#anotar-cv{position:fixed;inset:0;width:100vw;height:100vh;z-index:99998;touch-action:none;cursor:crosshair}
#anotar-cv.thru{pointer-events:none}
#anotar-bar{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99999;display:flex;gap:6px;align-items:center;padding:7px 9px;background:var(--s1,rgba(20,31,46,.7));backdrop-filter:var(--glass-blur,blur(18px));-webkit-backdrop-filter:var(--glass-blur,blur(18px));border:1px solid var(--brh,rgba(255,255,255,.2));border-radius:var(--r4,22px);box-shadow:var(--glass-hi,none),var(--sh-lg,0 16px 48px rgba(0,0,0,.5));font-family:var(--font-b,'Instrument Sans',sans-serif);color:var(--tp,#e8eef8)}
#anotar-bar button{display:inline-flex;gap:6px;align-items:center;border:1px solid var(--br,rgba(255,255,255,.08));background:var(--s2,rgba(255,255,255,.06));color:inherit;border-radius:var(--r2,10px);padding:6px 10px;font:inherit;font-size:12px;cursor:pointer;white-space:nowrap}
#anotar-bar button:hover{background:var(--s4,#192740)}
#anotar-bar button.on{background:var(--acd,rgba(99,102,241,.14));border-color:var(--bra,rgba(99,102,241,.35));color:var(--acl,#818cf8)}
#anotar-bar .dot{width:20px;height:20px;padding:0;border-radius:50%}
#anotar-bar .dot.on{outline:2px solid var(--acl,#818cf8);outline-offset:2px}
#anotar-bar .sep{width:1px;height:22px;background:var(--br,rgba(255,255,255,.1))}
#anotar-btn.active{color:var(--acl,#818cf8)}`;document.head.appendChild(s);}
function size(){const d=A.dpr=window.devicePixelRatio||1;A.cv.width=innerWidth*d;A.cv.height=innerHeight*d;A.c.setTransform(d,0,0,d,0,0);paint();}
function paint(){const c=A.c;c.clearRect(0,0,innerWidth,innerHeight);c.lineCap=c.lineJoin='round';
 for(const s of A.strokes){c.globalAlpha=s.t==='hl'?.35:1;c.strokeStyle=s.c;c.lineWidth=s.t==='hl'?18:4;c.beginPath();
  s.p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));if(s.p.length===1)c.lineTo(s.p[0][0]+.1,s.p[0][1]);c.stroke();}c.globalAlpha=1;}
function eraseAt(x,y){const n=A.strokes.length;A.strokes=A.strokes.filter(s=>!s.p.some(q=>Math.hypot(q[0]-x,q[1]-y)<16));if(A.strokes.length!==n)paint();}
function down(e){if(A.live)return;e.preventDefault();A.cv.setPointerCapture(e.pointerId);const p=[e.clientX,e.clientY];
 if(A.tool==='erase'){A.cur='erase';eraseAt(p[0],p[1]);}else{A.cur={t:A.tool,c:A.col,p:[p]};A.strokes.push(A.cur);paint();}}
function move(e){if(!A.cur)return;const p=[e.clientX,e.clientY];if(A.cur==='erase')eraseAt(p[0],p[1]);else{A.cur.p.push(p);paint();}}
function up(){A.cur=null;}
function bar(){const b=document.createElement('div');b.id='anotar-bar';
 b.innerHTML=`<button data-t="pen" title="Lápiz (D)"><i class="i ic-pen"></i> Lápiz</button><button data-t="hl" title="Resaltador (H)"><i class="i ic-marker"></i> Resaltar</button><button data-t="erase" title="Borrador (E)"><i class="i ic-eraser"></i> Borrar</button><span class="sep"></span>`
 +COLORS.map(c=>`<button class="dot" data-c="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join('')
 +`<span class="sep"></span><button data-a="undo" title="Deshacer (Z)"><i class="i ic-undo"></i></button><button data-a="clear" title="Limpiar (C)"><i class="i ic-trash"></i></button><button data-a="live" title="Usar lo que hay debajo sin borrar el dibujo (Espacio)"><i class="i ic-hand"></i> Interactuar</button><button data-a="close" title="Cerrar (Esc)"><i class="i ic-x"></i></button>`;
 b.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.dataset.t){A.tool=t.dataset.t;setLive(false);}else if(t.dataset.c){A.col=t.dataset.c;if(A.tool==='erase')A.tool='pen';setLive(false);}
  else if(t.dataset.a==='undo'){A.strokes.pop();paint();}else if(t.dataset.a==='clear'){A.strokes=[];paint();}
  else if(t.dataset.a==='live')setLive(!A.live);else if(t.dataset.a==='close')toggle(false);sync();});
 return b;}
function setLive(v){A.live=!!v;A.cv.classList.toggle('thru',A.live);}
function sync(){if(!A.bar)return;A.bar.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',!A.live&&x.dataset.t===A.tool));
 A.bar.querySelectorAll('[data-c]').forEach(x=>x.classList.toggle('on',x.dataset.c===A.col&&A.tool!=='erase'));
 A.bar.querySelector('[data-a=live]').classList.toggle('on',A.live);A.cv.style.cursor=A.tool==='erase'?'cell':'crosshair';}
function toggle(force){const on=force===undefined?!A.on:!!force;if(on===A.on)return;A.on=on;css();
 if(on){A.cv=document.createElement('canvas');A.cv.id='anotar-cv';A.c=A.cv.getContext('2d');document.body.appendChild(A.cv);
  A.cv.addEventListener('pointerdown',down);A.cv.addEventListener('pointermove',move);A.cv.addEventListener('pointerup',up);A.cv.addEventListener('pointercancel',up);
  A.bar=bar();document.body.appendChild(A.bar);size();addEventListener('resize',size);sync();
  if(typeof showToast==='function')showToast('Pantalla congelada: dibuja encima. Interactuar (Espacio) te deja usar la presentación sin borrar lo dibujado. Esc cierra.');}
 else{removeEventListener('resize',size);A.cv.remove();A.bar.remove();A.cv=A.bar=null;A.strokes=[];A.live=false;}
 document.getElementById('anotar-btn')?.classList.toggle('active',on);}
document.addEventListener('keydown',e=>{
 if(e.altKey&&!e.ctrlKey&&!e.metaKey&&(e.code==='KeyD')){e.preventDefault();toggle();return;}
 if(!A.on)return;const tag=(e.target&&e.target.tagName)||'';if(/INPUT|TEXTAREA|SELECT/.test(tag)||e.target.isContentEditable)return;
 if(e.key==='Escape'){if(document.body.classList.contains('laser-on'))return;toggle(false);return;}
 const k=e.key.toLowerCase();
 if(k==='d'){A.tool='pen';setLive(false);}else if(k==='h'){A.tool='hl';setLive(false);}else if(k==='e'){A.tool='erase';setLive(false);}
 else if(k==='z'){A.strokes.pop();paint();}else if(k==='c'){A.strokes=[];paint();}else if(e.key===' '){e.preventDefault();setLive(!A.live);}else return;sync();});
window.toggleAnotar=toggle;
})();
