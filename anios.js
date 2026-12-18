/* ═══════════════ AÑOS ACADÉMICOS ═══════════════
   state.year   = nombre del año activo (por defecto 2026-2027)
   state.years  = { '2026-2027': {label, archivedAt, grades} }  años guardados (copia completa)
   Activar un año nuevo: guarda una copia del año actual, y arma el nuevo con el
   último orden de cada grado, sin chulos (done, doneAt y planDate en blanco).
   Volver a un año guardado: intercambia, sin perder lo que haya en el activo. */
(function(){
const FIRST='2026-2027',NEXT='2027-2028';
const deep=o=>JSON.parse(JSON.stringify(o||{}));
const cur=()=>state.year||FIRST;
const fmt=t=>{try{return new Date(t).toLocaleDateString('es-CO',{day:'numeric',month:'short',year:'numeric'});}catch(e){return'';}};
const nLes=g=>Object.values(g||{}).reduce((n,x)=>n+Object.keys(x.lessons||{}).length,0);
const nDone=g=>{let n=0;Object.values(g||{}).forEach(x=>Object.values(x.lessons||{}).forEach(l=>{if(Object.values(l.done||{}).some(Boolean))n++;}));return n;};
function nextLabel(y){const m=/^(\d{4})-(\d{4})$/.exec(y);return m?(+m[1]+1)+'-'+(+m[2]+1):NEXT;}
function clean(grades){
  Object.values(grades).forEach(g=>Object.values(g.lessons||{}).forEach(l=>{l.done={};delete l.doneAt;delete l.planDate;}));
  return grades;
}
function title(){}
async function go(label){
  const from=cur();state.years=state.years||{};
  const target=state.years[label];
  const nuevo=!target;
  const msg=nuevo
    ?`Se guardará una copia completa de ${from} (con sus chulos) y se creará ${label} con el último orden de cada grado y todos los chulos en blanco.\n\nPodrás volver a ${from} cuando quieras. ¿Activar ${label}?`
    :`Se guardará ${from} tal como está y se abrirá ${label}. ¿Continuar?`;
  if(!confirm(msg))return;
  try{await cloudBackup(true,'Antes de activar '+label);localBackup('Antes de activar '+label);}catch(e){}
  state.years[from]={label:from,archivedAt:Date.now(),grades:deep(state.grades),gradeColors:deep(state.gradeColors)};
  if(nuevo){state.grades=clean(deep(state.grades));}
  else{state.grades=target.grades;if(target.gradeColors)state.gradeColors=target.gradeColors;delete state.years[label];}
  state.year=label;
  if(JSON.stringify(state).length>900000)showToast('La planeación está llegando al límite de tamaño; conviene descargar una copia general.');
  window._allowShrink=true;
  clearTimeout(saveTimer);await saveToDB();
  closeModal();renderSidebar();showWelcome();title();
  showToast(`Año ${label} activo`+(nuevo?': todos los chulos en blanco':''));
}
window.CDAnios={go,crear:()=>{const v=(document.getElementById('an-lbl')?.value||'').trim();const m=/^(\d{4})-(\d{4})$/.exec(v);
  if(!m||+m[2]!==+m[1]+1){showToast('Escribe el año como 2028-2029');return;}
  if(v===cur()||(state.years||{})[v]){showToast('Ese año ya existe: ábrelo desde la lista');return;}
  go(v);},open:function(){
  const y=cur(),ys=state.years||{};
  const nl=nextLabel(y);
  const act=`<div class="an-card an-on"><div><div class="an-t">${y}</div><div class="an-s">Año activo · ${nLes(state.grades)} clases · ${nDone(state.grades)} con chulos</div></div><span class="an-b">Activo</span></div>`;
  const arch=Object.keys(ys).sort().reverse().map(k=>`<div class="an-card"><div><div class="an-t">${k}</div><div class="an-s">Guardado el ${fmt(ys[k].archivedAt)} · ${nLes(ys[k].grades)} clases · ${nDone(ys[k].grades)} con chulos</div></div><button class="cx-mini solid" onclick="CDAnios.go('${k}')">Abrir este año</button></div>`).join('');
  const usado=k=>k===y||!!ys[k];let sug=nl;while(usado(sug))sug=nextLabel(sug);
  const nuevo=`<div class="an-card an-new"><div style="flex:1"><div class="an-t">Crear y activar un año nuevo</div><div class="an-s">Se crea con el último orden de todos los grados y los chulos en blanco. ${y} queda guardado.</div><input id="an-lbl" class="cx-in" style="margin-top:8px;width:150px;padding:7px 10px;border-radius:8px;border:1px solid var(--br,#2a3342);background:transparent;color:inherit;font-weight:700" value="${sug}" maxlength="9" placeholder="2028-2029"></div><button class="cx-btn" onclick="CDAnios.crear()">Crear y activar</button></div>`;
  openModal('Años académicos',`<style>.an-card{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:13px 15px;border:1px solid var(--br,#2a3342);border-radius:10px;margin-bottom:9px;background:var(--s2,transparent)}.an-t{font-weight:800;font-size:15px}.an-s{font-size:12px;opacity:.7;margin-top:3px;max-width:420px}.an-on{border-color:var(--ac,#0a66d0)}.an-b{font-size:11px;font-weight:700;color:var(--ac,#0a66d0)}.an-note{font-size:12px;opacity:.7;margin:4px 0 12px}</style>
    <div class="an-note">Antes de activar un año nuevo, importa el plan ajustado: el año nuevo toma el orden que tengas en este momento. Siempre se guarda un respaldo.</div>${act}${nuevo}${arch}`,()=>closeModal());
  setModalBtn('Cerrar');
}};
/* Los botones Años y Respaldos viven dentro de Ajustes (ya no en el menú lateral) */
const _st=document.createElement('style');_st.textContent='#bk-btn{display:none!important}.aj-sec{margin-bottom:18px;padding-bottom:18px;border-bottom:1px solid var(--br)}.aj-h{font-size:10px;font-weight:700;color:var(--tm);text-transform:uppercase;letter-spacing:.5px;margin-bottom:10px}.aj-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.aj-y{font-size:13px;font-weight:700;margin-right:auto}';document.head.appendChild(_st);
const _os=window.openSettings;
window.openSettings=function(){
  const r=_os.apply(this,arguments);
  const body=document.getElementById('modal-body');
  if(body&&!document.getElementById('aj-anios')){
    const bk=(typeof isSuper==='function'&&isSuper())||(typeof can==='function'&&can('respaldos'));
    const d=document.createElement('div');d.className='aj-sec';d.id='aj-anios';
    d.innerHTML=`<div class="aj-h">Año académico y respaldos</div><div class="aj-row"><span class="aj-y">Año activo: ${cur()}</span><button class="cx-mini solid" onclick="CDAnios.open()">Años académicos</button>${bk?'<button class="cx-mini" onclick="openBackups()">Respaldos</button>':''}</div>`;
    body.appendChild(d);
  }
  return r;
};
setInterval(()=>{if(window.state)title();},3000);
})();
