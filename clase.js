/* Class Drive · Clase: interfaz para dar la clase (apertura, desarrollo, cierre) con datos IB.
   Módulo aparte. La fila de la planeación queda para ver qué sigue; ▶ abre esta pantalla.
   Datos IB: se guardan en g.ib[tema] (unidad) y en lesson.ib (clase) dentro del mismo estado de Class Drive. */
(()=>{
const SEED={"1": [{"theme": "Quiénes somos", "per": "P1", "central": "El equilibrio físico y la identidad personal contribuyen al bienestar de los seres humanos.", "focus": "Identidad como individuos y como colectivo: salud y bienestar, relaciones y sentido de pertenencia, aprendizaje y crecimiento.", "lines": "Sistemas del cuerpo y su funcionamiento · Interacción entre los sistemas del cuerpo y sus cuidados · Características internas y externas"}, {"theme": "Cómo nos expresamos", "per": "P2", "central": "Las celebraciones expresan las creencias y los valores de las culturas.", "focus": "Diversidad de voces y expresiones: inspiración, imaginación y creatividad; prácticas de comunicación; intenciones, interpretaciones y respuestas.", "lines": "Cómo y por qué celebra la gente · Similitudes y diferencias entre las celebraciones · Conexión entre creencias, valores y celebraciones"}, {"theme": "Dónde nos encontramos en el tiempo y el espacio", "per": "P3", "central": null, "focus": "Orientación en el espacio y el tiempo: historias personales, hogares y viajes, exploraciones, descubrimientos y cambios a través del tiempo.", "lines": ""}, {"theme": "Compartir el planeta", "per": "P3", "central": null, "focus": "Derechos y responsabilidades al compartir recursos finitos con otras personas y seres vivos; cuidado del entorno.", "lines": ""}, {"theme": "Cómo nos organizamos", "per": "P4", "central": null, "focus": "Sistemas y comunidades creados por los seres humanos: organizaciones, roles, normas y toma de decisiones.", "lines": ""}, {"theme": "Cómo funciona el mundo", "per": "P4", "central": null, "focus": "El mundo natural y sus leyes; cómo los seres humanos usan los principios científicos; impacto de la ciencia y la tecnología.", "lines": ""}], "2": [{"theme": "Quiénes somos", "per": "P1 · 1.ª mitad", "central": null, "focus": "Identidad como individuos y como colectivo: salud y bienestar, relaciones y sentido de pertenencia, aprendizaje y crecimiento.", "lines": ""}, {"theme": "Compartir el planeta", "per": "P1 · 2.ª mitad – P2 · 1.ª mitad", "central": null, "focus": "Derechos y responsabilidades al compartir recursos finitos con otras personas y seres vivos; cuidado del entorno.", "lines": ""}, {"theme": "Cómo nos organizamos", "per": "P2 · 2.ª mitad", "central": null, "focus": "Sistemas y comunidades creados por los seres humanos: organizaciones, roles, normas y toma de decisiones.", "lines": ""}, {"theme": "Cómo funciona el mundo", "per": "P3 · 1.ª mitad", "central": null, "focus": "El mundo natural y sus leyes; cómo los seres humanos usan los principios científicos; impacto de la ciencia y la tecnología.", "lines": ""}, {"theme": "Cómo nos expresamos", "per": "P3 · 2.ª mitad – P4 · 1.ª mitad", "central": null, "focus": "Diversidad de voces y expresiones: inspiración, imaginación y creatividad; prácticas de comunicación; intenciones, interpretaciones y respuestas.", "lines": ""}, {"theme": "Dónde nos encontramos en el tiempo y el espacio", "per": "P4", "central": null, "focus": "Orientación en el espacio y el tiempo: historias personales, hogares y viajes, exploraciones, descubrimientos y cambios a través del tiempo.", "lines": ""}], "3": [{"theme": "Quiénes somos", "per": "P1", "central": null, "focus": "Identidad como individuos y como colectivo: salud y bienestar, relaciones y sentido de pertenencia, aprendizaje y crecimiento.", "lines": ""}, {"theme": "Dónde nos encontramos en el tiempo y el espacio", "per": "P2", "central": null, "focus": "Orientación en el espacio y el tiempo: historias personales, hogares y viajes, exploraciones, descubrimientos y cambios a través del tiempo.", "lines": ""}, {"theme": "Cómo nos expresamos", "per": "P2", "central": null, "focus": "Diversidad de voces y expresiones: inspiración, imaginación y creatividad; prácticas de comunicación; intenciones, interpretaciones y respuestas.", "lines": ""}, {"theme": "Compartir el planeta", "per": "P3", "central": null, "focus": "Derechos y responsabilidades al compartir recursos finitos con otras personas y seres vivos; cuidado del entorno.", "lines": ""}, {"theme": "Cómo funciona el mundo", "per": "P4", "central": null, "focus": "El mundo natural y sus leyes; cómo los seres humanos usan los principios científicos; impacto de la ciencia y la tecnología.", "lines": ""}, {"theme": "Cómo nos organizamos", "per": "P4", "central": null, "focus": "Sistemas y comunidades creados por los seres humanos: organizaciones, roles, normas y toma de decisiones.", "lines": ""}], "4": [{"theme": "Cómo nos organizamos", "per": "P1", "central": null, "focus": "Sistemas y comunidades creados por los seres humanos: organizaciones, roles, normas y toma de decisiones.", "lines": ""}, {"theme": "Quiénes somos", "per": "P2", "central": null, "focus": "Identidad como individuos y como colectivo: salud y bienestar, relaciones y sentido de pertenencia, aprendizaje y crecimiento.", "lines": ""}, {"theme": "Cómo nos expresamos", "per": "P2", "central": null, "focus": "Diversidad de voces y expresiones: inspiración, imaginación y creatividad; prácticas de comunicación; intenciones, interpretaciones y respuestas.", "lines": ""}, {"theme": "Cómo funciona el mundo", "per": "P3", "central": null, "focus": "El mundo natural y sus leyes; cómo los seres humanos usan los principios científicos; impacto de la ciencia y la tecnología.", "lines": ""}, {"theme": "Dónde nos encontramos en el tiempo y el espacio", "per": "P4", "central": null, "focus": "Orientación en el espacio y el tiempo: historias personales, hogares y viajes, exploraciones, descubrimientos y cambios a través del tiempo.", "lines": ""}, {"theme": "Compartir el planeta", "per": "P4", "central": null, "focus": "Derechos y responsabilidades al compartir recursos finitos con otras personas y seres vivos; cuidado del entorno.", "lines": ""}], "5": [{"theme": "Quiénes somos", "per": "P1", "central": null, "focus": "Identidad como individuos y como colectivo: salud y bienestar, relaciones y sentido de pertenencia, aprendizaje y crecimiento.", "lines": ""}, {"theme": "Cómo nos expresamos", "per": "P1", "central": null, "focus": "Diversidad de voces y expresiones: inspiración, imaginación y creatividad; prácticas de comunicación; intenciones, interpretaciones y respuestas.", "lines": ""}, {"theme": "Dónde nos encontramos en el tiempo y el espacio", "per": "P2 – P3 · 1.ª mitad", "central": null, "focus": "Orientación en el espacio y el tiempo: historias personales, hogares y viajes, exploraciones, descubrimientos y cambios a través del tiempo.", "lines": ""}, {"theme": "Cómo funciona el mundo", "per": "P2 · 2.ª mitad – P3 · 1.ª mitad", "central": null, "focus": "El mundo natural y sus leyes; cómo los seres humanos usan los principios científicos; impacto de la ciencia y la tecnología.", "lines": ""}, {"theme": "Cómo nos organizamos", "per": "P3 · 2.ª mitad – P4", "central": null, "focus": "Sistemas y comunidades creados por los seres humanos: organizaciones, roles, normas y toma de decisiones.", "lines": ""}, {"theme": "Compartir el planeta", "per": "P4", "central": null, "focus": "Derechos y responsabilidades al compartir recursos finitos con otras personas y seres vivos; cuidado del entorno.", "lines": ""}], "6": [{"theme": "Dónde nos encontramos en el tiempo y el espacio", "per": "P1", "central": null, "focus": "Orientación en el espacio y el tiempo: historias personales, hogares y viajes, exploraciones, descubrimientos y cambios a través del tiempo.", "lines": ""}, {"theme": "Cómo funciona el mundo", "per": "P1 · 2.ª mitad – P2 · 1.ª mitad", "central": null, "focus": "El mundo natural y sus leyes; cómo los seres humanos usan los principios científicos; impacto de la ciencia y la tecnología.", "lines": ""}, {"theme": "Compartir el planeta", "per": "P2", "central": null, "focus": "Derechos y responsabilidades al compartir recursos finitos con otras personas y seres vivos; cuidado del entorno.", "lines": ""}, {"theme": "Cómo nos expresamos", "per": "P3 · 2.ª mitad", "central": null, "focus": "Diversidad de voces y expresiones: inspiración, imaginación y creatividad; prácticas de comunicación; intenciones, interpretaciones y respuestas.", "lines": ""}, {"theme": "Quiénes somos", "per": "P4 · 1.ª mitad", "central": null, "focus": "Identidad como individuos y como colectivo: salud y bienestar, relaciones y sentido de pertenencia, aprendizaje y crecimiento.", "lines": ""}, {"theme": "Cómo nos organizamos", "per": "P4", "central": null, "focus": "Sistemas y comunidades creados por los seres humanos: organizaciones, roles, normas y toma de decisiones.", "lines": ""}]};
const KEYC=['Forma','Función','Causalidad','Cambio','Conexión','Perspectiva','Responsabilidad'];
const ATL=['Pensamiento','Comunicación','Social','Autogestión','Investigación'];
const C={g:null,l:null,list:[],i:0,phase:0,res:null,grp:null,ibOpen:false,rail:true,t:null,ti:0};
const $=id=>document.getElementById(id);
const E=s=>escH(s==null?'':s);
function seedOf(g,k){const a=SEED[String(parseInt(g.number))]||[];return a.find(u=>normTxt(u.theme)===normTxt(k))||{};}
function unitIB(g,k){const s=seedOf(g,k);const u=(g.ib&&g.ib[k])||{};return{central:u.central??s.central??'',lines:u.lines??s.lines??'',focus:u.focus??s.focus??'',concepts:u.concepts||'',atl:u.atl||'',profile:u.profile||''};}
function lessonIB(l){return l.ib||{};}
function parts(d){d=String(d||'');const m=n=>{const r=new RegExp(n+':\\s*([\\s\\S]*?)(?=\\n?(?:INICIO|DESARROLLO|CIERRE):|$)','i').exec(d);return r?r[1].trim():''};
 const i=m('INICIO'),v=m('DESARROLLO'),c=m('CIERRE');return(i||v||c)?{ini:i,des:v,cie:c}:{ini:'',des:d,cie:''};}
function chips(s,cls){return String(s||'').split(/\s*[·\n;]\s*|\s*,\s*(?=[A-ZÁÉÍÓÚ])/).map(x=>x.trim()).filter(Boolean).map(x=>`<span class="cl-chip ${cls||''}">${E(x)}</span>`).join('');}
function css(){if($('clase-css'))return;const s=document.createElement('style');s.id='clase-css';s.textContent=`
#clase{position:fixed;inset:0;z-index:9600;display:none;flex-direction:column;color:#152036;background:linear-gradient(135deg,#e6eefc 0%,#f1e8ff 48%,#dcf4f8 100%);font-family:var(--font-b,'Instrument Sans',sans-serif);overflow:hidden;--gc:#6366f1}
#clase.show{display:flex}
#clase .cl-bg{position:absolute;inset:0;overflow:hidden;pointer-events:none}
#clase .cl-bg i{position:absolute;border-radius:50%;filter:blur(80px);opacity:.5;animation:clfloat 22s ease-in-out infinite}
#clase .cl-bg i:nth-child(1){width:46vw;height:46vw;left:-10vw;top:-14vw;background:var(--gc)}
#clase .cl-bg i:nth-child(2){width:38vw;height:38vw;right:-8vw;bottom:-12vw;background:#22d3ee;animation-delay:-8s;opacity:.4}
#clase .cl-bg i:nth-child(3){width:28vw;height:28vw;left:38vw;top:30vh;background:#f0abfc;animation-delay:-15s;opacity:.45}
#clase .cl-bg:after{content:'';position:absolute;inset:0;background-image:radial-gradient(rgba(21,32,54,.09) 1px,transparent 1px);background-size:26px 26px;mask-image:radial-gradient(ellipse at center,#000 30%,transparent 80%)}
@keyframes clfloat{50%{transform:translate(5vw,4vh) scale(1.12)}}
#clase>img.cl-wm{position:absolute!important;left:34px;bottom:96px;height:30px;opacity:.45;pointer-events:none}
#clase>*:not(.cl-bg){position:relative;z-index:1}#clase>.cl-top{z-index:20}
.cl-top{display:flex;align-items:flex-start;gap:14px;padding:14px 20px 0}
.cl-brand{display:flex;align-items:center;gap:12px;min-width:0;flex:1}
.cl-pill{color:#fff;padding:6px 13px;border-radius:999px;background:var(--gc);font:800 13px var(--font-b);white-space:nowrap;box-shadow:0 0 24px color-mix(in srgb,var(--gc) 60%,transparent)}
.cl-t{min-width:0}.cl-t small{display:block;font-size:12px;opacity:.65}.cl-t b{display:block;font:900 20px var(--font-d,sans-serif);letter-spacing:-.4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cl-obj{position:relative;flex:none;max-width:min(430px,44vw)}
.cl-obj-btn{width:100%;text-align:left;display:flex;gap:9px;align-items:center;padding:10px 14px;border-radius:16px;border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.5);backdrop-filter:blur(18px) saturate(1.6);box-shadow:0 8px 28px rgba(60,70,120,.12);color:inherit;cursor:pointer;font:600 13px var(--font-b);transition:.2s}
.cl-obj-btn:hover{border-color:var(--gc);box-shadow:0 0 28px color-mix(in srgb,var(--gc) 35%,transparent)}
.cl-obj-btn span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}
.cl-obj-btn em{font-style:normal;opacity:.55;transition:.2s}.cl-obj.open .cl-obj-btn em{transform:rotate(180deg)}
.cl-card{position:absolute;right:0;top:calc(100% + 8px);width:min(460px,92vw);max-height:calc(100vh - 160px);overflow:auto;padding:16px 18px;border-radius:20px;border:1px solid rgba(255,255,255,.9);background:rgba(255,255,255,.94);backdrop-filter:blur(26px) saturate(1.7);box-shadow:0 24px 60px rgba(60,70,120,.25);display:none;z-index:5}
.cl-obj.open .cl-card{display:block;animation:clin .22s ease}
@keyframes clin{from{opacity:0;transform:translateY(-6px)}}@keyframes clin2{from{opacity:.2;transform:translateY(6px)}}
.cl-k{font:800 10px var(--font-b);letter-spacing:1.2px;text-transform:uppercase;opacity:.5;margin:12px 0 5px}.cl-k:first-child{margin-top:0}
.cl-v{font-size:14px;line-height:1.45}.cl-v.big{font:700 17px var(--font-d,sans-serif)}
.cl-chip{display:inline-block;margin:0 5px 5px 0;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.9);box-shadow:0 2px 8px rgba(60,70,120,.08);font-size:12px}
.cl-chip.a{background:color-mix(in srgb,var(--gc) 30%,transparent);border-color:var(--gc)}
.cl-add{font-size:12px;opacity:.55;cursor:pointer;text-decoration:underline dotted}
.cl-body{flex:1;min-height:0;display:flex;gap:14px;padding:12px 20px}
.cl-rail{width:230px;flex:none;display:flex;flex-direction:column;border-radius:20px;border:1px solid rgba(255,255,255,.85);background:rgba(255,255,255,.42);backdrop-filter:blur(18px) saturate(1.5);box-shadow:0 8px 28px rgba(60,70,120,.1);overflow:hidden}
.cl-rail.off{display:none}
.cl-rail h4{margin:0;padding:12px 14px 8px;font:800 11px var(--font-b);letter-spacing:1.1px;text-transform:uppercase;opacity:.55}
.cl-path{overflow:auto;padding:0 8px 10px}
.cl-step{display:flex;gap:9px;align-items:center;width:100%;text-align:left;padding:8px 9px;border-radius:12px;border:0;background:transparent;color:inherit;font:600 12px var(--font-b);cursor:pointer;opacity:.7}
.cl-step:hover{background:rgba(255,255,255,.55);opacity:1}
.cl-step.cur{background:color-mix(in srgb,var(--gc) 28%,transparent);opacity:1;box-shadow:inset 0 0 0 1px var(--gc)}
.cl-step i{flex:none;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font:800 10px var(--font-b);font-style:normal;background:rgba(21,32,54,.1)}
.cl-step.ok i{background:#10b981;color:#fff}.cl-step span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cl-stagewrap{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px}
.cl-tabs{display:flex;gap:6px;flex-wrap:wrap}.cl-tabs:empty{display:none}
.cl-tabs button{padding:6px 13px;border-radius:999px;border:1px solid rgba(255,255,255,.9);background:rgba(255,255,255,.5);backdrop-filter:blur(12px);color:#152036;font:700 12px var(--font-b);cursor:pointer}
.cl-tabs button.on{background:var(--gc);color:#fff;border-color:var(--gc)}.cl-tabs a{margin-left:auto;color:#152036;opacity:.75;font-size:12px;align-self:center}
.cl-stage{flex:1;min-height:0;border-radius:22px;overflow:hidden;position:relative;background:rgba(255,255,255,.35);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.95);box-shadow:0 0 0 5px rgba(255,255,255,.35),0 0 60px color-mix(in srgb,var(--gc) 30%,transparent),0 30px 70px rgba(60,70,120,.22)}
.cl-stage iframe{width:100%;height:100%;border:0;display:block}
.cl-stage>img{width:100%;height:100%;object-fit:contain}
.cl-pane{position:absolute;inset:0;overflow:auto;padding:clamp(20px,4vw,56px);display:flex;flex-direction:column;justify-content:center;gap:18px;background:linear-gradient(160deg,rgba(255,255,255,.62),rgba(255,255,255,.28));animation:clin2 .35s ease}
.cl-eyebrow{display:flex;gap:8px;flex-wrap:wrap}
.cl-h1{font:900 clamp(30px,4.6vw,64px) var(--font-d,sans-serif);letter-spacing:-1.6px;line-height:1.02;margin:0}
.cl-goal{font-size:12px;letter-spacing:1.4px;text-transform:uppercase;font-weight:800;opacity:.55}
.cl-goal-t{font:700 clamp(20px,2.6vw,34px) var(--font-d,sans-serif);line-height:1.2;border-left:5px solid var(--gc);padding-left:16px}
.cl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
.cl-tile{padding:14px 16px;border-radius:18px;background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.95);box-shadow:0 6px 20px rgba(60,70,120,.08);backdrop-filter:blur(10px)}
.cl-go{align-self:flex-start;padding:14px 28px;border-radius:16px;border:0;background:var(--gc);color:#fff;font:800 17px var(--font-b);cursor:pointer;box-shadow:0 8px 30px color-mix(in srgb,var(--gc) 50%,transparent);transition:.15s}.cl-go:hover{transform:translateY(-2px)}
.cl-q{font:700 clamp(18px,2.2vw,28px) var(--font-d,sans-serif);padding:14px 18px;border-radius:18px;background:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.95);box-shadow:0 6px 20px rgba(60,70,120,.08)}
.cl-faces{display:flex;gap:10px}.cl-faces button{font-size:34px;padding:6px 14px;border-radius:16px;border:2px solid transparent;background:rgba(255,255,255,.55);cursor:pointer}.cl-faces button.on{border-color:var(--gc);background:color-mix(in srgb,var(--gc) 25%,transparent)}
.cl-secs{display:flex;gap:8px;flex-wrap:wrap}.cl-secs button{padding:10px 18px;border-radius:14px;border:2px solid rgba(21,32,54,.18);background:rgba(255,255,255,.5);color:#152036;font:800 15px var(--font-b);cursor:pointer}
.cl-secs button.ok{background:#10b981;border-color:#10b981;color:#fff}
.cl-bot{display:flex;align-items:center;gap:8px;padding:0 20px 14px;flex-wrap:wrap}
.cl-ph{display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(255,255,255,.5);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.9)}
.cl-ph button{padding:8px 16px;border-radius:999px;border:0;background:transparent;color:rgba(21,32,54,.7);font:800 13px var(--font-b);cursor:pointer}.cl-ph button.on{background:var(--gc);color:#fff}
.cl-b{padding:9px 13px;border-radius:12px;border:1px solid rgba(255,255,255,.9);background:rgba(255,255,255,.55);backdrop-filter:blur(12px);color:#152036;font:700 12px var(--font-b);cursor:pointer}.cl-b:hover{border-color:var(--gc)}.cl-b:disabled{opacity:.3}
.cl-b.on{background:var(--gc);border-color:var(--gc);color:#fff}
.cl-sp{flex:1}.cl-time{min-width:78px;text-align:center;font:900 22px var(--font-d,sans-serif);font-variant-numeric:tabular-nums}.cl-time.low{color:#d97706}.cl-time.end{color:#dc2626;animation:clblink .8s infinite}@keyframes clblink{50%{opacity:.3}}
.cl-ibm{position:absolute;inset:0;z-index:10;background:rgba(230,238,252,.55);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px}
.cl-ibc{width:min(720px,100%);max-height:92vh;overflow:auto;padding:22px;border-radius:24px;background:rgba(255,255,255,.82);backdrop-filter:blur(26px);border:1px solid #fff;box-shadow:0 30px 80px rgba(60,70,120,.3);color:#152036}
.cl-ibc h3{margin:0 0 4px;font:900 22px var(--font-d,sans-serif)}.cl-ibc p{margin:0 0 14px;font-size:13px;opacity:.6}
.cl-ibc label{display:block;font:800 11px var(--font-b);letter-spacing:.8px;text-transform:uppercase;opacity:.6;margin:12px 0 4px}
.cl-ibc input,.cl-ibc textarea,.cl-ibc select{width:100%;box-sizing:border-box;padding:9px 11px;border-radius:12px;border:1px solid rgba(21,32,54,.18);background:rgba(255,255,255,.7);color:#152036;font:14px var(--font-b)}
.cl-ibc textarea{min-height:58px;resize:vertical}.cl-ibc option{color:#000}
.cl-ibc .row{display:grid;grid-template-columns:1fr 1fr;gap:12px}.cl-ibc .acts{display:flex;gap:8px;justify-content:flex-end;margin-top:18px}
.cl-ibc hr{border:0;border-top:1px solid rgba(21,32,54,.12);margin:16px 0 0}
@media (max-width:1000px){.cl-rail{display:none}.cl-obj{max-width:50vw}}`;document.head.appendChild(s);}
function build(){if($('clase'))return;css();const d=document.createElement('div');d.id='clase';d.setAttribute('role','dialog');d.setAttribute('aria-label','Clase');
 d.innerHTML=`<div class="cl-bg"><i></i><i></i><i></i></div><img class="cl-wm" src="assets/logo-classdrive-light.svg" alt="">
 <div class="cl-top"><div class="cl-brand" id="cl-brand"></div><div class="cl-obj" id="cl-obj"></div></div>
 <div class="cl-body"><aside class="cl-rail" id="cl-rail"><h4>Ruta de la unidad</h4><div class="cl-path" id="cl-path"></div></aside>
  <div class="cl-stagewrap"><div class="cl-tabs" id="cl-tabs"></div><div class="cl-stage" id="cl-stage"></div></div></div>
 <div class="cl-bot" id="cl-bot"></div>`;document.body.appendChild(d);
 document.addEventListener('keydown',e=>{if(!d.classList.contains('show'))return;const t=(e.target.tagName||'');if(/INPUT|TEXTAREA|SELECT/.test(t))return;
  if(e.key==='Escape'){if(document.body.classList.contains('laser-on')||$('anotar-cv')||$('cl-ibm'))return;close();}
  else if(e.key==='ArrowRight'&&!e.altKey&&!$('anotar-cv')){go(1);}else if(e.key==='ArrowLeft'&&!$('anotar-cv')){go(-1);}});}
function themeOf(l){return themeInfo(l.theme)||{k:l.theme||'',c:gTheme(C.g).c};}
function groups(){return sortedGroups(C.g);}
function isDone(l,gid){return !!(l.done&&l.done[gid]);}
function open(id){build();const g=curGrade();if(!g)return;C.g=g;C.list=lessonsOf(g);C.i=Math.max(0,C.list.findIndex(x=>x.id===id));C.l=C.list[C.i];C.phase=0;C.res=null;C.ibOpen=false;
 const cg=curGrp();C.grp=(cg&&grpViewOn()?cg.id:(groups()[0]||{}).id)||null;$('clase').classList.add('show');render();}
function close(){const d=$('clase');if(!d)return;d.classList.remove('show');stopT();if(document.fullscreenElement)document.exitFullscreen?.();$('cl-stage').innerHTML='';}
function jump(id){const j=C.list.findIndex(x=>x.id===id);if(j<0)return;C.i=j;C.l=C.list[j];C.phase=0;C.res=null;render();}
function go(dir){const j=C.i+dir;if(j<0||j>=C.list.length)return;C.i=j;C.l=C.list[j];C.phase=0;C.res=null;render();}
function setPhase(p){C.phase=p;C.res=null;render();}
function render(){const l=C.l,g=C.g;if(!l)return;const t=themeOf(l),el=$('clase');el.style.setProperty('--gc',t.c);
 const gr=gTheme(g);const gname=C.grp&&g.groups[C.grp]?g.groups[C.grp].name:gr.n;
 $('cl-brand').innerHTML=`<span class="cl-pill">${E(gname)}</span><div class="cl-t"><small>${E([l.period,t.k].filter(Boolean).join(' · '))}</small><b>${l.n?'Clase '+l.n+' · ':''}${E(l.title||'Sin tema')}</b></div>`;
 renderObj();renderRail();renderStage();renderBot();}
function renderObj(){const l=C.l,g=C.g,t=themeOf(l),u=unitIB(g,t.k),L=lessonIB(l);
 const concept=L.concept||u.concepts,atl=L.atl||u.atl,prof=L.profile||u.profile;
 const row=(k,v)=>`<div class="cl-k">${k}</div>${v?v:`<div class="cl-add" onclick="CDClase.ib()">＋ Agregar datos IB</div>`}`;
 $('cl-obj').className='cl-obj'+(C.ibOpen?' open':'');
 $('cl-obj').innerHTML=`<button class="cl-obj-btn" onclick="CDClase.toggleObj()" title="Ver objetivo e información IB"><span>🎯 ${E(l.objective||'Sin objetivo escrito')}</span><em>▾</em></button>
  <div class="cl-card"><div class="cl-k">Objetivo de la clase</div><div class="cl-v big">${E(l.objective||'—')}</div>
   ${row('Unidad de indagación · '+E(t.k||'Tema'),u.central?`<div class="cl-v">${E(u.central)}</div>`:'')}
   ${row('Líneas de indagación',u.lines?chips(u.lines):'')}
   ${row('Conceptos clave',concept?chips(concept,'a'):'')}
   ${row('Enfoques de aprendizaje (ATL)',atl?chips(atl):'')}
   ${row('Perfil de la comunidad de aprendizaje',prof?chips(prof):'')}
   ${l.standard?`<div class="cl-k">Estándar / dominio</div><div class="cl-v">${E(l.standard)}</div>`:''}
   <div style="margin-top:14px"><button class="cl-b" onclick="CDClase.ib()">✎ Datos IB</button></div></div>`;}
function renderRail(){const l=C.l,t=themeOf(l);const r=$('cl-rail');r.classList.toggle('off',!C.rail);
 const same=C.list.filter(x=>normTxt(x.theme)===normTxt(l.theme));const doneAny=x=>groups().some(gp=>isDone(x,gp.id));
 $('cl-path').innerHTML=same.map(x=>`<button class="cl-step${x.id===l.id?' cur':''}${doneAny(x)?' ok':''}" onclick="CDClase.jump('${escA(x.id)}')"><i>${doneAny(x)?'✓':(x.n||'')}</i><span>${E(x.title||'Sin tema')}</span></button>`).join('');
 const cur=$('cl-path').querySelector('.cur');if(cur)cur.scrollIntoView({block:'center'});}
function pane(h){return`<div class="cl-pane">${h}</div>`;}
function renderStage(){const l=C.l,g=C.g,t=themeOf(l),u=unitIB(g,t.k),L=lessonIB(l),P=parts(l.desc);const st=$('cl-stage'),tabs=$('cl-tabs');tabs.innerHTML='';
 if(C.phase===0){
  const concept=L.concept||u.concepts,atl=L.atl||u.atl,prof=L.profile||u.profile;
  const tile=(k,v)=>v?`<div class="cl-tile"><div class="cl-k">${k}</div>${v}</div>`:'';
  st.innerHTML=pane(`<div class="cl-eyebrow"><span class="cl-chip a">${E(t.k||'Unidad')}</span><span class="cl-chip">${E(l.period||'')}</span>${l.n?`<span class="cl-chip">Clase ${l.n}</span>`:''}</div>
   <h1 class="cl-h1">${E(l.title||'Sin tema')}</h1>
   <div><div class="cl-goal">Hoy aprendemos a</div><div class="cl-goal-t">${E(l.objective||'(escribe el objetivo en la planeación)')}</div></div>
   <div class="cl-grid">${tile('Unidad de indagación',u.central?`<div class="cl-v">${E(u.central)}</div>`:'')}${tile('Líneas de indagación',u.lines?chips(u.lines):'')}
    ${tile('Concepto clave',concept?chips(concept,'a'):'')}${tile('Enfoque de aprendizaje',atl?chips(atl):'')}${tile('Perfil',prof?chips(prof):'')}${tile('Criterio de éxito',L.criteria?`<div class="cl-v">${E(L.criteria)}</div>`:'')}
    ${(!u.central&&!concept&&!atl&&!prof&&!L.criteria)?`<div class="cl-tile"><div class="cl-add" onclick="CDClase.ib()">＋ Agregar datos IB para que se muestren aquí</div></div>`:''}</div>
   ${(L.question||P.ini)?`<div class="cl-q">💭 ${E(L.question||P.ini)}</div>`:''}
   <button class="cl-go" onclick="CDClase.phase(1)">Comenzar la clase ▶</button>`);return;}
 if(C.phase===2){const ok=gid=>isDone(l,gid);
  st.innerHTML=pane(`<div class="cl-eyebrow"><span class="cl-chip a">Cierre</span></div><h1 class="cl-h1" style="font-size:clamp(26px,3.6vw,48px)">¿Lo logramos?</h1>
   <div class="cl-goal-t">${E(l.objective||'')}</div>
   <div class="cl-faces" id="cl-faces">${['😟','😐','🙂','🤩'].map((f,i)=>`<button onclick="this.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${f}</button>`).join('')}</div>
   ${P.cie?`<div class="cl-q">${E(P.cie)}</div>`:''}
   <div class="cl-grid"><div class="cl-tile"><div class="cl-k">Reflexión (PYP)</div><div class="cl-v">¿Qué aprendimos hoy? · ¿Qué habilidad usamos y cómo nos ayudó? · ¿Qué podemos hacer con lo que aprendimos?</div></div>
    ${t.k?`<div class="cl-tile"><div class="cl-k">Conexión con la unidad · ${E(t.k)}</div><div class="cl-v">${E(u.central||'')}</div></div>`:''}</div>
   <div><div class="cl-goal" style="margin-bottom:8px">Marcar como dada</div><div class="cl-secs">${groups().map(gp=>`<button class="${ok(gp.id)?'ok':''}" onclick="CDClase.done('${escA(gp.id)}')">${ok(gp.id)?'✓ ':''}${E(gp.name)}</button>`).join('')}</div></div>
   ${C.i<C.list.length-1?`<button class="cl-go" onclick="CDClase.go(1)">Siguiente clase ▶</button>`:''}`);return;}
 const src=projSources(lessonToProj(l));const cur=src.find(x=>x.id===C.res)||src[0];C.res=cur?cur.id:null;
 if(src.length){tabs.innerHTML=src.map(s=>`<button class="${s.id===C.res?'on':''}" onclick="CDClase.res('${escA(s.id)}')">${getResInfo2(s.type).icon||''} ${E(s.title)}</button>`).join('')+
  (cur&&cur.url?`<a href="${escA(cur.type==='canva'?canvaOpenUrl(cur.url):cur.url)}" target="_blank" rel="noopener">Abrir en otra pestaña ↗</a>`:'');}
 if(!cur){st.innerHTML=pane(`<div class="cl-eyebrow"><span class="cl-chip a">Desarrollo</span></div><h1 class="cl-h1" style="font-size:clamp(26px,3.6vw,48px)">${E(l.title||'')}</h1>${P.des?`<div class="cl-goal-t">${E(P.des)}</div>`:''}<div class="cl-v" style="opacity:.55">Esta clase no tiene presentación ni recursos. Agrégalos en la ficha de la clase (↗).</div>`);}
 else if(cur.type==='link'||(cur.type==='canva'&&!canvaOk(cur.url))){st.innerHTML=pane(`<h1 class="cl-h1" style="font-size:clamp(26px,3.6vw,48px)">${E(cur.title)}</h1>${P.des?`<div class="cl-goal-t">${E(P.des)}</div>`:''}<a class="cl-go" style="text-decoration:none" href="${escA(cur.url)}" target="_blank" rel="noopener">Abrir ↗</a><div class="cl-v" style="opacity:.55">Este sitio no se puede mostrar dentro de la página; se abre en una pestaña nueva.</div>`);}
 else if(cur.type==='image'){st.innerHTML=`<img src="${escA(cur.url)}" alt="${escA(cur.title)}">`;}
 else{st.innerHTML=`<iframe src="${escA(buildEmbedUrl(cur.url,cur.type))}" allowfullscreen allow="fullscreen;autoplay;encrypted-media"></iframe>`;}}
function renderBot(){const ph=['Apertura','Desarrollo','Cierre'];
 $('cl-bot').innerHTML=`<button class="cl-b" onclick="CDClase.go(-1)" ${C.i===0?'disabled':''} title="Clase anterior (←)">←</button>
  <div class="cl-ph">${ph.map((p,i)=>`<button class="${C.phase===i?'on':''}" onclick="CDClase.phase(${i})">${p}</button>`).join('')}</div>
  <button class="cl-b" onclick="CDClase.go(1)" ${C.i>=C.list.length-1?'disabled':''} title="Siguiente clase (→)">→</button>
  <span class="cl-sp"></span>
  <button class="cl-b" onclick="CDClase.timer(5)">5′</button><button class="cl-b" onclick="CDClase.timer(10)">10′</button><button class="cl-b" onclick="CDClase.timer(15)">15′</button><span class="cl-time" id="cl-time">${C.t?'':'—'}</span>
  <button class="cl-b" onclick="toggleAnotar()" title="Congelar y dibujar (Alt+D)">✏️ Anotar</button>
  <button class="cl-b" onclick="toggleLaser()" title="Láser (Alt+L)">🔴 Láser</button>
  <button class="cl-b ${C.rail?'on':''}" onclick="CDClase.rail()" title="Ruta de la unidad">☰</button>
  <button class="cl-b" onclick="CDClase.full()" title="Pantalla completa">⛶</button>
  <button class="cl-b" onclick="CDClase.close()">✕ Salir</button>`;}
function stopT(){clearInterval(C.ti);C.t=null;}
function timer(min){stopT();C.t=Date.now()+min*60000;const tick=()=>{const el=$('cl-time');if(!el){stopT();return;}const s=Math.max(0,Math.round((C.t-Date.now())/1000));
  el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');el.className='cl-time'+(s===0?' end':s<=60?' low':'');if(s===0)clearInterval(C.ti);};tick();C.ti=setInterval(tick,500);}
function ibModal(){const l=C.l,g=C.g,t=themeOf(l),u=unitIB(g,t.k),L=lessonIB(l);const m=document.createElement('div');m.id='cl-ibm';m.className='cl-ibm';
 const opt=(arr,v)=>'<option value="">—</option>'+arr.map(x=>`<option${x===v?' selected':''}>${x}</option>`).join('');
 m.innerHTML=`<div class="cl-ibc"><h3>Datos IB</h3><p>Se muestran en la apertura y en el panel 🎯. Lo de la unidad vale para todas las clases de «${E(t.k||'esta unidad')}» de ${E(gTheme(g).n)}; lo de la clase, solo para esta.</p>
  <label>Idea central de la unidad</label><textarea id="ib-c">${E(u.central)}</textarea>
  <label>Líneas de indagación (separadas por · o en líneas)</label><textarea id="ib-l">${E(u.lines)}</textarea>
  <div class="row"><div><label>Conceptos clave (unidad)</label><input id="ib-k" value="${E(u.concepts)}" list="ib-kl" placeholder="Ej: Función · Causalidad"><datalist id="ib-kl">${KEYC.map(x=>`<option>${x}</option>`).join('')}</datalist></div>
   <div><label>Enfoques de aprendizaje (unidad)</label><input id="ib-a" value="${E(u.atl)}" list="ib-al" placeholder="Ej: Pensamiento · Autogestión"><datalist id="ib-al">${ATL.map(x=>`<option>${x}</option>`).join('')}</datalist></div></div>
  <label>Perfil de la comunidad de aprendizaje (unidad)</label><select id="ib-p">${opt(LEARNER_PROFILE,u.profile)}</select>
  <hr><p style="margin-top:14px"><b>Solo esta clase</b> (si lo dejas vacío, se usa lo de la unidad)</p>
  <label>Criterio de éxito</label><input id="ib-cr" value="${E(L.criteria||'')}" placeholder="Sé que lo logré cuando…">
  <label>Pregunta para empezar</label><input id="ib-q" value="${E(L.question||'')}" placeholder="¿…?">
  <div class="row"><div><label>Concepto clave (clase)</label><input id="ib-lk" value="${E(L.concept||'')}"></div><div><label>ATL (clase)</label><input id="ib-la" value="${E(L.atl||'')}"></div></div>
  <div class="acts"><button class="cl-b" onclick="document.getElementById('cl-ibm').remove()">Cancelar</button><button class="cl-b on" onclick="CDClase.ibSave()">Guardar</button></div></div>`;
 $('clase').appendChild(m);}
function ibSave(){const l=C.l,g=C.g,t=themeOf(l);const v=id=>($(id).value||'').trim();
 g.ib=g.ib||{};g.ib[t.k]={central:v('ib-c'),lines:v('ib-l'),concepts:v('ib-k'),atl:v('ib-a'),profile:v('ib-p'),focus:(g.ib[t.k]||{}).focus||''};
 l.ib={criteria:v('ib-cr'),question:v('ib-q'),concept:v('ib-lk'),atl:v('ib-la'),profile:''};
 saveState();$('cl-ibm').remove();render();showToast('Datos IB guardados ✓');}
window.CDClase={open,close,go,jump,phase:setPhase,res:id=>{C.res=id;renderStage();},timer,
 toggleObj:()=>{C.ibOpen=!C.ibOpen;renderObj();},ib:()=>{C.ibOpen=false;renderObj();ibModal();},ibSave,
 rail:()=>{C.rail=!C.rail;renderRail();renderBot();},full:()=>{const el=$('clase');if(document.fullscreenElement)document.exitFullscreen?.();else el.requestFullscreen?.().catch(()=>{});},
 done:gid=>{setDone(C.l.id,gid,!isDone(C.l,gid));C.l=C.g.lessons[C.l.id];C.list=lessonsOf(C.g);renderStage();renderRail();}};
window.openProjectLesson=open;
/* Plan ajustado (2.º semestre): se ofrece dentro de Importar; usa el mismo importador (modo reordenar) con vista previa y respaldo. */
window.applyPlanAjustado=function(){const go=()=>{const P=window.PLAN_AJUSTADO||{};const res=[];
  sortedGrades().forEach(g=>{const rows=P[String(parseInt(g.number))];if(rows&&rows.length)res.push({g,rows:rows.map(r=>({...r,theme:(themeInfo(r.theme)?.k)||r.theme,links:r.links.map(k=>({...k})),done:{}}))});});
  if(!res.length){showToast('No encontré grados para aplicar');return;}previewImport(res);};
 if(window.PLAN_AJUSTADO)return go();const s=document.createElement('script');s.src='plan-ajustado.js';s.onload=go;s.onerror=()=>showToast('No se pudo cargar el plan ajustado');document.head.appendChild(s);};
(()=>{const o=window.openImportModal;if(typeof o!=='function')return;window.openImportModal=function(){o.apply(this,arguments);
 const b=document.getElementById('modal-body');if(!b)return;const d=document.createElement('div');d.className='im-opt';
 d.innerHTML='<div class="im-t">✨ Plan ajustado del segundo semestre (todos los grados)</div><div class="cx-muted">Reordena lo pendiente y agrega las actividades que faltan (Sheets, IA, variables, video…). Conserva tus ✓, notas y enlaces. Verás una vista previa antes de aplicar, y la app guarda un respaldo.</div><button class="cx-btn primary" style="margin-top:8px" onclick="applyPlanAjustado()">Ver plan ajustado</button>';
 b.insertBefore(d,b.firstChild);};})();

/* Duplicar clase: copia justo debajo (mismo tema en varias sesiones: Kodable por habilidades, robótica…). Corre los números siguientes. */
window.dupLesson=function(id){const g=curGrade();const l=g?.lessons?.[id];if(!l)return;
 const m=/^(.*?)\s*\((\d+)\)\s*$/.exec(l.title||'');const base=m?m[1]:(l.title||'Clase');let mx=1;lessonsOf(g).forEach(x=>{const q=/^(.*?)\s*\((\d+)\)\s*$/.exec(x.title||'');if(x.title===base)mx=Math.max(mx,1);else if(q&&q[1]===base)mx=Math.max(mx,+q[2]);});const title=`${base} (${mx+1})`;
 let at=l.n||0;const ls=lessonsOf(g);for(let k=ls.findIndex(x=>x.id===l.id)+1;k<ls.length;k++){const q=/^(.*?)\s*\((\d+)\)\s*$/.exec(ls[k].title||'');if(q&&q[1]===base)at=ls[k].n;else break;}
 lessonsOf(g).forEach(x=>{if((x.n||0)>at)x.n=(x.n||0)+1;});
 const c=newLesson(g,{n:at+1,period:l.period,title,desc:l.desc,objective:l.objective,theme:l.theme,standard:l.standard,
  links:JSON.parse(JSON.stringify(l.links||[])),canvaUrl:l.canvaUrl||'',planUrl:l.planUrl||'',done:{},visible:false});
 if(l.ib)c.ib=JSON.parse(JSON.stringify(l.ib));
 renumber(g);saveState();
 if(gradeViewOn())renderGradePlan();else if(grpViewOn())renderGroupView();renderSidebar();
 showToast('Clase duplicada justo debajo ✓ (edita el título y el objetivo si cambian)');
 setTimeout(()=>{const el=document.querySelector(`.pl-ce[data-id="${c.id}"][data-f="title"]`);if(el){el.scrollIntoView({block:'center'});}},40);};

})();
