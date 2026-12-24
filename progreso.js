/* Class Drive · Progreso por estudiante (pestaña «Progreso» de cada salón) y reportes individuales y de grupo.
   - Los datos van en Firestore: progreso/{correo del profesor}/grupos/{año}_{id del salón}. Solo ese profesor los lee (firestore.rules).
     No están en la planeación (state), así que no salen en el portal de estudiantes, en los respaldos ni en la consola.
   - Cada guardado es una transacción que une dato por dato (progreso-core.js): se puede usar el celular y el computador a la vez.
   - Si no hay conexión, lo pendiente queda en este navegador y se borra de él en cuanto llega a la nube. */
(function () {
  'use strict';
  const C = window.CDProgresoCore;
  const en = () => !!(window.I18N && I18N.lang() === 'en');
  const T = (es, e) => (en() ? e : es);
  const H = (s) => escH(s == null ? '' : String(s)).replace(/'/g, '&#39;');
  const $ = (s, r) => (r || document).querySelector(s);
  /* Escala de desempeño 1 a 7 del reporte de notas. d = descripción oficial */
  const LV = [
    { l: 1, k: 'i', s: '○', r: '1–2', n: () => T('Evidencia insuficiente', 'Insufficient evidence'), d: () => T('Todavía no cumple con los objetivos de aprendizaje esperados. Es crítico que desarrolle y evidencie las competencias asociadas para avanzar al siguiente nivel.', 'Does not yet meet the expected learning objectives. It is critical to develop and show the related competencies to move to the next level.') },
    { l: 2, k: 'e', s: '▲', r: '3', n: () => T('Emergente', 'Emerging'), d: () => T('Cumple parcialmente con los objetivos de aprendizaje esperados con apoyo, pero debe desarrollar autonomía y/o compromiso para avanzar al siguiente nivel.', 'Partially meets the expected learning objectives with support, but needs to develop autonomy and/or commitment to move to the next level.') },
    { l: 3, k: 'p', s: '✓', r: '4–5', n: () => T('Competente', 'Proficient'), d: () => T('Evidencia cumplimiento con los objetivos de aprendizaje esperados con mínimos errores, pero está preparado para el siguiente nivel.', 'Shows achievement of the expected learning objectives with minimal errors and is ready for the next level.') },
    { l: 4, k: 'm', s: '★', r: '6–7', n: () => T('Dominio', 'Mastered'), d: () => T('Demuestra compromiso durante todo el proceso y cumple plenamente con los objetivos de aprendizaje esperados.', 'Shows commitment throughout the process and fully meets the expected learning objectives.') }];
  const ABS = { l: 0, k: 'x', s: '–', r: '', n: () => T('Ausente', 'Absent') };
  const lv = (l) => (l === 0 ? ABS : LV.find((x) => x.l === l));
  const TREND = {
    up: () => T('↗ Avanza', '↗ Improving'), same: () => T('→ Se mantiene', '→ Steady'),
    down: () => T('↘ Bajó en las últimas clases', '↘ Lower in recent classes'), few: () => T('Pocos registros', 'Few records')
  };
  const fdate = (d) => { if (!d) return ''; const x = new Date(d + 'T12:00:00'); return isNaN(x) ? '' : x.toLocaleDateString(I18N.locale(), { day: 'numeric', month: 'short', year: 'numeric' }); };
  const perName = (p) => { const n = periodNum(p); return n ? T('Periodo ', 'Term ') + n : p; };

  /* ══════════ Datos ══════════ */
  const docs = {};
  const V = { cur: null, view: 'eval', lid: null, per: '', open: {}, undo: null };
  const me = () => String((window.currentUser && window.currentUser.email) || '').toLowerCase();
  const year = () => state.year || '2026-2027';   // mismo valor inicial que «Años académicos»; los salones conservan su id al cambiar de año
  const pendKey = (o) => 'cd-prog-' + o.email + '|' + o.year + '|' + o.gid;
  const ref = (o) => cdFS.doc(cdFS.db, 'progreso', o.email, 'grupos', o.year + '_' + o.gid);
  const readPend = (o) => { try { return JSON.parse(localStorage.getItem(pendKey(o)) || 'null'); } catch (e) { return null; } };
  const parse = (snap) => (snap.exists() ? C.norm(JSON.parse(snap.data().data)) : C.empty());
  const errKind = (e) => (/permission-denied/.test(String(e && e.code)) ? 'perm' : 'net');

  function getDocFor(gid, name, y) {
    y = y || year(); const email = me(), key = email + '|' + y + '|' + gid;
    return docs[key] || (docs[key] = { email, gid, year: y, name, d: null, ver: 0, dirty: false, saving: false, err: '', tm: 0 });
  }
  async function load(o) {
    if (o.loading) return; o.loading = true;
    try {
      const p = readPend(o), remote = parse(await cdFS.getDoc(ref(o)));
      let d = o.d ? C.merge(remote, o.d) : remote;
      if (p) { d = C.merge(d, p); o.dirty = true; o.ver++; }
      o.d = d; o.err = '';
      if (o.dirty) queue(o, 50);
    } catch (e) { console.error('Progreso (leer):', e); o.err = errKind(e); }
    o.loading = false; if (V.cur === o && !typing()) render(); else status();
  }
  function touch(o) {
    o.ver++; o.dirty = true;
    try { localStorage.setItem(pendKey(o), JSON.stringify(o.d)); } catch (e) { /* navegador sin espacio */ }
    queue(o, 900); status();
  }
  function queue(o, ms) { clearTimeout(o.tm); o.tm = setTimeout(() => push(o), ms); }
  async function push(o) {
    clearTimeout(o.tm);
    if (!o.dirty || !o.d) return;
    if (o.saving) { queue(o, 500); return; }
    o.saving = true; status();
    const ver = o.ver; let changed = false;
    try {
      const merged = await cdFS.runTransaction(cdFS.db, async (tx) => {
        const m = C.merge(parse(await tx.get(ref(o))), o.d);
        tx.set(ref(o), { data: JSON.stringify(m), grupo: String(o.name || ''), updated_at: new Date().toISOString() });
        return m;
      });
      const before = JSON.stringify(C.merge(o.d, null)); o.d = C.merge(merged, o.d); changed = JSON.stringify(C.merge(o.d, null)) !== before; o.err = '';
      if (o.ver === ver) { o.dirty = false; localStorage.removeItem(pendKey(o)); } else queue(o, 900);
    } catch (e) { console.error('Progreso (guardar):', e); o.err = errKind(e); if (o.err === 'net') queue(o, 20000); }
    o.saving = false;
    if (changed && V.cur === o && !typing()) render(); else status();
  }
  /* Lo que quedó sin subir en este navegador (otro salón, otra sesión) se envía al entrar o al volver la conexión */
  function syncPending() {
    if (!me() || !window.cdFS) return; const pre = 'cd-prog-' + me() + '|';
    Object.keys(localStorage).filter((k) => k.startsWith(pre)).forEach((k) => {
      const [y, ...id] = k.slice(pre.length).split('|'), o = getDocFor(id.join('|'), '', y); if (!o.name) o.name = nameOf(o.gid);
      if (!o.d) load(o); else if (o.dirty) push(o);
    });
  }
  const nameOf = (id) => { for (const g of Object.values(state.grades || {})) if (g.groups && g.groups[id]) return g.groups[id].name; return ''; };
  const now = (prev) => Math.max(Date.now(), ((prev && prev.t) || 0) + 1, ((V.cur.d && V.cur.d.cleared) || 0) + 1);
  const typing = () => { const a = document.activeElement; return !!a && (/INPUT|TEXTAREA|SELECT/.test(a.tagName) || a.isContentEditable) && !!a.closest('#pg,#pg-rep'); };

  window.addEventListener('online', syncPending);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') Object.values(docs).forEach((o) => { if (o.dirty) push(o); });
    else if (V.cur && V.cur.email === me() && shown() && !V.cur.dirty) load(V.cur);
  });
  window.addEventListener('pagehide', () => Object.values(docs).forEach((o) => { if (o.dirty) push(o); }));

  /* ══════════ Clases ══════════ */
  const lessonLive = (id) => { const g = curGrade(); return g && g.lessons && g.lessons[id]; };
  const metaOf = (l) => ({ title: l.title || T('Sin tema', 'No topic'), n: l.n || 0, period: l.period || '', theme: (themeInfo(l.theme) || {}).k || l.theme || '' });
  /* Copia de los datos con los títulos y periodos actuales de la planeación */
  function live() {
    const d = C.norm(V.cur.d), ls = {};
    Object.keys(d.lessons).forEach((id) => { const l = lessonLive(id); ls[id] = l ? Object.assign({}, d.lessons[id], metaOf(l)) : d.lessons[id]; });
    return Object.assign({}, d, { lessons: ls });
  }
  function ensureLesson(lid) {
    const d = V.cur.d, old = d.lessons[lid], l = lessonLive(lid); if (!l) return old;
    const at = l.doneAt && l.doneAt[V.cur.gid];
    const m = Object.assign({ crit: l.objective || '', date: at ? isoDay(at) : todayIso() }, old, metaOf(l));
    m.t = now(old); return (d.lessons[lid] = m);
  }
  function defaultLesson() {
    const g = curGrade(), ls = lessonsOf(g), id = V.cur.gid, t = todayIso();
    const today = ls.filter((l) => l.done && l.done[id] && l.doneAt && l.doneAt[id] && isoDay(l.doneAt[id]) === t).pop();
    return (today || nextLesson(g, id) || ls[ls.length - 1] || {}).id || null;
  }

  /* ══════════ Pantalla ══════════ */
  const box = () => document.getElementById('pg');
  const shown = () => { const p = document.getElementById('panel-progress'); return !!p && p.classList.contains('show') && grpViewOn(); };
  function show() {
    const grp = curGrp(), panel = document.getElementById('panel-progress'); if (!grp || !panel) return;
    if (!box()) panel.innerHTML = '<div id="pg" data-no-i18n></div>';
    const o = getDocFor(grp.id, grp.name); o.name = grp.name;
    if (V.cur !== o) { if (V.cur && V.cur.dirty) push(V.cur); const keep = V.want; Object.assign(V, { cur: o, lid: keep || null, per: '', open: {}, undo: null, view: 'eval' }); V.want = null; o.fresh = false; }
    if (!o.fresh) { o.fresh = true; load(o); }
    render();
  }
  function status() {
    const el = $('#pg-st'), o = V.cur; if (!el || !o) return;
    const [c, t] = o.err ? ['bad', o.err === 'perm' ? T('Sin permiso para guardar', 'No permission to save') : T('Sin conexión: guardado solo en este equipo', 'Offline: saved on this device only')]
      : o.saving || o.dirty ? ['mid', T('Guardando…', 'Saving…')] : ['ok', T('Guardado ✓', 'Saved ✓')];
    el.className = 'pg-st ' + c; el.textContent = t;
  }
  function render() {
    const el = box(), o = V.cur; if (!el || !o) return;
    if (!o.d) {
      el.innerHTML = !o.err ? `<div class="pg-empty">${T('Cargando el progreso…', 'Loading progress…')}</div>`
        : `<div class="pg-empty"><h3>${T('No se pudo abrir el progreso', 'Progress could not be opened')}</h3><p>${o.err === 'perm'
          ? T('La base de datos todavía no permite esta sección. El administrador debe publicar las reglas de Firestore (archivo firestore.rules).', 'The database does not allow this section yet. The administrator must publish the Firestore rules (firestore.rules).')
          : T('Revisa tu conexión y vuelve a intentar.', 'Check your connection and try again.')}</p><button class="cx-btn primary" data-a="retry">${T('Reintentar', 'Retry')}</button></div>`;
      return;
    }
    const st = C.students(o.d); if (!st.length) V.view = 'list';
    const tab = (k, n) => `<button class="pg-tab${V.view === k ? ' on' : ''}" data-a="view" data-v="${k}" aria-pressed="${V.view === k}"${!st.length && k !== 'list' ? ' disabled' : ''}>${n}</button>`;
    el.innerHTML = `<div class="pg-top"><div class="pg-tabs">${tab('eval', T('Evaluar clase', 'Assess class'))}${tab('group', T('Avance', 'Progress'))}${tab('list', T('Estudiantes', 'Students') + ' · ' + st.length)}</div>
      <span id="pg-st" role="status"></span>
      <button class="cx-btn primary" data-a="report" data-k="group"${st.length ? '' : ' disabled'}>${T('Reportes', 'Reports')}</button></div>
      <div id="pg-body">${V.view === 'eval' ? evalHtml(st) : V.view === 'group' ? groupHtml() : listHtml(st)}</div>`;
    status();
  }

  function evalHtml(st) {
    const o = V.cur, g = curGrade(), ls = lessonsOf(g);
    if (!ls.length) return `<div class="pg-empty"><h3>${T('Primero crea la planeación del grado', 'Create the grade plan first')}</h3><p>${T('El progreso se registra sobre cada clase planeada.', 'Progress is recorded for each planned class.')}</p></div>`;
    if (!V.lid || !lessonLive(V.lid)) V.lid = defaultLesson();
    const l = lessonLive(V.lid), m = o.d.lessons[V.lid] || {}, done = !!(l.done && l.done[o.gid]);
    const ok = new Set(C.evaluated(o.d).map((x) => x.id));
    const before = ls.filter((x) => x.n < l.n && ok.has(x.id)).pop(), prev = before && (o.d.reflect[before.id] || {}).next ? before : null;   // solo la última clase evaluada
    const r = o.d.reflect[V.lid] || {};
    return `<div class="pg-card pg-les">
        <label class="pg-f"><span>${T('Clase', 'Class')}</span><select class="cx-inp" data-c="lesson">${ls.map((x) => `<option value="${H(x.id)}"${x.id === V.lid ? ' selected' : ''}>${ok.has(x.id) ? '✓ ' : ''}${x.n}. ${H(x.title || T('Sin tema', 'No topic'))}${x.period ? ' · ' + H(x.period) : ''}</option>`).join('')}</select></label>
        <label class="pg-f pg-date"><span>${T('Fecha', 'Date')}</span><input type="date" class="cx-inp" data-c="date" value="${H(m.date || (l.doneAt && l.doneAt[o.gid] ? isoDay(l.doneAt[o.gid]) : todayIso()))}"></label>
        <label class="pg-f pg-crit"><span>${T('Qué vas a observar (una sola cosa)', 'What you will look for (one thing)')}</span><input class="cx-inp" data-i="crit" maxlength="240" value="${H(m.crit != null ? m.crit : l.objective || '')}" placeholder="${T('Ej.: combina dos figuras para crear un objeto', 'E.g. combines two shapes to make an object')}"></label>
        ${prev ? `<div class="pg-prev"><b>${T('Lo que anotaste para hoy', 'Your note for today')}:</b> ${H(o.d.reflect[prev.id].next)}</div>` : ''}
      </div>
      <div class="pg-act"><span id="pg-cnt">${countHtml(st)}</span>
        <button class="cx-btn" data-a="fill">${T('Los que faltan: Competente', 'Rest: Proficient')}</button>
        ${V.undo && V.undo.lid === V.lid ? `<button class="cx-btn" data-a="undo">${T('Deshacer', 'Undo')}</button>` : ''}
        ${done ? '' : `<button class="cx-btn" data-a="done">${T('✓ Marcar clase como dada', '✓ Mark class as taught')}</button>`}</div>
      <details class="pg-card pg-help"${V.help ? ' open' : ''}><summary>${T('Qué significa cada nivel', 'What each level means')}</summary>${scaleHtml()}</details>
      <div class="pg-list">${st.map(rowHtml).join('')}</div>
      <div class="pg-card pg-ref"><h4>${T('Para mejorar la próxima clase', 'To improve the next class')}</h4>
        <label class="pg-f"><span>${T('Qué funcionó', 'What worked')}</span><textarea class="cx-inp" rows="2" maxlength="600" data-i="ok">${H(r.ok)}</textarea></label>
        <label class="pg-f"><span>${T('Qué cambiar o retomar', 'What to change or revisit')}</span><textarea class="cx-inp" rows="2" maxlength="600" data-i="next">${H(r.next)}</textarea></label></div>`;
  }
  const scaleHtml = () => `<div class="pg-scale">${LV.map((x) => `<div class="sc-${x.k}"><b><i>${x.s}</i> ${x.n()}</b><p>${x.d()}</p><span>${x.r}</span></div>`).join('')}</div>`;
  function countHtml(st) {
    const mk = V.cur.d.marks[V.lid] || {}, n = st.filter((s) => mk[s.id] && mk[s.id].l != null).length;
    return `<b>${n}</b> ${T('de', 'of')} ${st.length} ${T('registrados', 'recorded')}`;
  }
  const lvBtn = (x, m) => `<button class="lv-${x.k}${m.l === x.l ? ' on' : ''}" data-a="mark" data-l="${x.l}" aria-pressed="${m.l === x.l}"${x.d ? ` title="${H(x.d())}"` : ''}><i>${x.s}</i><span>${x.n()}${x.r ? `<small>${x.r}</small>` : ''}</span></button>`;
  function rowHtml(s) {
    const m = (V.cur.d.marks[V.lid] || {})[s.id] || {}, op = V.open[s.id] || m.note;
    return `<div class="pg-row" data-s="${H(s.id)}"><span class="pg-n">${s.n || ''}</span><span class="pg-name">${H(s.name)}</span>
      <div class="pg-lv" role="group" aria-label="${H(s.name)}">${LV.map((x) => lvBtn(x, m)).join('')}</div>
      <div class="pg-lv pg-abs">${lvBtn(ABS, m)}</div>
      <button class="pg-nb${m.note ? ' has' : ''}" data-a="note" title="${T('Nota', 'Note')}" aria-label="${T('Nota de', 'Note for')} ${H(s.name)}"><i class="i ic-pen"></i></button>
      ${op ? `<input class="cx-inp pg-note" data-i="note" maxlength="300" value="${H(m.note)}" placeholder="${T('Qué observaste (breve)', 'What you noticed (short)')}">` : ''}</div>`;
  }

  const perSel = (d, c) => `<select class="cx-inp pg-per" data-c="${c}" aria-label="${T('Periodo', 'Term')}"><option value="">${T('Todo el año', 'Whole year')}</option>${C.periods(d).map((p) => `<option value="${H(p)}"${V.per === p ? ' selected' : ''}>${H(perName(p))}</option>`).join('')}</select>`;
  function bar(x) {
    const t = x.seen || 1, a = LV.slice().reverse();
    return `<span class="pg-bar" role="img" aria-label="${a.map((v) => x.c[v.l] + ' ' + v.n()).join(', ')}">${a.map((v) => `<i class="b-${v.k}" style="width:${x.c[v.l] / t * 100}%"></i>`).join('')}</span>`;
  }
  const counts = (x) => LV.slice().reverse().map((v) => `<span class="lv-${v.k}">${v.s}</span> ${x.c[v.l]}`).join(' · ');
  function groupHtml() {
    const d = live(), g = C.group(d, V.per);
    if (!g.lessons.length) return `<div class="pg-act">${perSel(d, 'per')}</div><div class="pg-empty"><h3>${T('Aún no hay registros', 'No records yet')}</h3><p>${T('Evalúa una clase y aquí verás el avance de cada estudiante.', 'Assess a class and each student’s progress will show here.')}</p></div>`;
    const sup = g.students.filter((x) => x.sum.support), few = g.students.filter((x) => x.sum.few && !x.sum.support);
    const names = (a) => (a.length ? a.map((x) => `<button class="pg-chip" data-a="report" data-k="one" data-s="${H(x.s.id)}">${H(x.s.name)}</button>`).join('') : `<span class="cx-muted">${T('Nadie por ahora', 'No one for now')}</span>`);
    return `<div class="pg-act">${perSel(d, 'per')}<span class="cx-muted">${g.lessons.length} ${g.lessons.length === 1 ? T('clase evaluada', 'class assessed') : T('clases evaluadas', 'classes assessed')}</span></div>
      <div class="pg-two"><div class="pg-card"><h4>${T('Necesitan apoyo', 'Need support')}</h4><p class="cx-muted">${T('«Evidencia insuficiente» en 2 de sus últimos 3 registros', '“Insufficient evidence” in 2 of their last 3 records')}</p>${names(sup)}</div>
      <div class="pg-card"><h4>${T('Obsérvalos en la próxima clase', 'Watch them next class')}</h4><p class="cx-muted">${T('Los has observado menos de 3 veces', 'Observed fewer than 3 times')}</p>${names(few)}</div></div>
      <div class="pg-card pg-tw"><table class="pg-t"><thead><tr><th>${T('Estudiante', 'Student')}</th><th>${T('Niveles', 'Levels')}</th><th>${T('Observado', 'Observed')}</th><th>${T('Tendencia', 'Trend')}</th><th></th></tr></thead><tbody>
      ${g.students.map((x) => `<tr><td><b>${H(x.s.name)}</b></td><td>${x.sum.seen ? bar(x.sum) + `<small>${counts(x.sum)}</small>` : '—'}</td><td>${x.sum.seen}/${x.sum.evaluated}</td><td>${TREND[x.sum.trend]()}</td><td><button class="cx-btn" data-a="report" data-k="one" data-s="${H(x.s.id)}">${T('Reporte', 'Report')}</button></td></tr>`).join('')}</tbody></table></div>
      <p class="cx-muted">${LV.map((x) => `<span class="lv-${x.k}">${x.s}</span> ${x.n()} (${x.r})`).join(' · ')}</p>`;
  }
  function listHtml(st) {
    return `<div class="pg-card"><h4>${T('Agregar estudiantes', 'Add students')}</h4>
        <p class="cx-muted">${T('Pega la lista del salón, un nombre por línea. Usa nombre e inicial del apellido (Ana P.) y no escribas diagnósticos ni datos de salud. Solo tú puedes ver esta información.', 'Paste the class list, one name per line. Use first name and last initial (Ana P.) and do not write diagnoses or health data. Only you can see this information.')}</p>
        <textarea class="cx-inp" id="pg-names" rows="5" placeholder="Ana P.&#10;Juan M.&#10;Sofía R."></textarea>
        <button class="cx-btn primary" data-a="add">${T('Agregar a la lista', 'Add to list')}</button></div>
      ${st.length ? `<div class="pg-card">${st.map((s) => `<div class="pg-ed" data-s="${H(s.id)}"><input class="cx-inp pg-num" type="number" min="1" max="99" data-c="num" value="${s.n || ''}" aria-label="${T('Número de lista', 'List number')}"><input class="cx-inp" data-c="name" maxlength="80" value="${H(s.name)}" aria-label="${T('Nombre', 'Name')}"><button class="icon-btn danger" data-a="del" title="${T('Quitar', 'Remove')}" aria-label="${T('Quitar a', 'Remove')} ${H(s.name)}">✕</button></div>`).join('')}</div>
      <div class="pg-act"><button class="cx-btn" data-a="backup">${T('Descargar copia', 'Download copy')}</button><button class="cx-btn" data-a="restore">${T('Restaurar copia', 'Restore copy')}</button><button class="cx-btn pg-danger" data-a="clear">${T('Vaciar este salón', 'Clear this class')}</button></div>`
      : `<div class="pg-act"><button class="cx-btn" data-a="restore">${T('Restaurar copia', 'Restore copy')}</button></div>`}<input type="file" id="pg-file" accept=".json,application/json" hidden>`;
  }

  /* ══════════ Acciones ══════════ */
  function setMark(sid, patch) {
    const d = V.cur.d, lid = V.lid; ensureLesson(lid);
    const m = d.marks[lid] || (d.marks[lid] = {}), old = m[sid];
    m[sid] = Object.assign({ l: null, note: '' }, old, patch, { t: now(old) });
  }
  function refreshRow(sid) {
    const st = C.students(V.cur.d), s = st.find((x) => x.id === sid), el = $(`#pg .pg-row[data-s="${CSS.escape(sid)}"]`);
    if (s && el) el.outerHTML = rowHtml(s); const c = $('#pg-cnt'); if (c) c.innerHTML = countHtml(st);
  }
  const ACT = {
    retry() { load(V.cur); },
    view(b) { V.view = b.dataset.v; render(); },
    report(b) { openReport(b.dataset.k, b.dataset.s); },
    mark(b, sid) {
      const l = +b.dataset.l, m = (V.cur.d.marks[V.lid] || {})[sid];
      setMark(sid, { l: m && m.l === l ? null : l }); touch(V.cur); refreshRow(sid);
      const f = $(`#pg .pg-row[data-s="${CSS.escape(sid)}"] [data-l="${l}"]`); if (f) f.focus({ preventScroll: true });
    },
    note(b, sid) { V.open[sid] = !V.open[sid]; refreshRow(sid); const i = $(`#pg .pg-row[data-s="${CSS.escape(sid)}"] .pg-note`); if (i) i.focus(); },
    fill() {
      const mk = V.cur.d.marks[V.lid] || {}, ids = C.students(V.cur.d).filter((s) => !mk[s.id] || mk[s.id].l == null).map((s) => s.id);
      if (!ids.length) { showToast(T('Ya están todos registrados', 'Everyone is already recorded')); return; }
      ids.forEach((id) => setMark(id, { l: C.PROF })); V.undo = { lid: V.lid, ids }; touch(V.cur); render();
    },
    undo() { const u = V.undo; V.undo = null; if (u) { u.ids.forEach((id) => setMark(id, { l: null })); touch(V.cur); } render(); },
    done() { setDone(V.lid, V.cur.gid, true); showToast(T('Marcada como dada ✓', 'Marked as taught ✓')); },
    add() {
      const d = V.cur.d, st = C.students(d), have = new Set(st.map((s) => s.name.toLowerCase()));
      const list = C.parseNames($('#pg-names').value).filter((n) => !have.has(n.toLowerCase()));
      if (!list.length) { showToast(T('Escribe al menos un nombre nuevo', 'Type at least one new name')); return; }
      let n = Math.max(0, ...st.map((s) => s.n || 0));
      list.forEach((name) => { d.students['s' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)] = { n: ++n, name, t: now() }; });
      touch(V.cur); render(); showToast(T(list.length + (list.length === 1 ? ' estudiante agregado' : ' estudiantes agregados'), list.length + ' added'));
    },
    del(b, sid) {
      const s = V.cur.d.students[sid];
      if (!confirm(T(`¿Quitar a ${s.name} de la lista? Sus evidencias dejarán de aparecer en los reportes.`, `Remove ${s.name} from the list? Their records will no longer appear in reports.`))) return;
      V.cur.d.students[sid] = Object.assign({}, s, { del: true, t: now(s) }); touch(V.cur); render();
    },
    backup() { downloadCopy(); },
    restore() { $('#pg-file').click(); },
    clear() {
      if (!confirm(T(`Se borrarán los estudiantes y todas las evidencias de ${V.cur.name}. Antes se descargará una copia. ¿Continuar?`, `Students and all records of ${V.cur.name} will be erased. A copy will be downloaded first. Continue?`))) return;
      downloadCopy(); const t = now(); V.cur.d = C.empty(); V.cur.d.cleared = t; touch(V.cur); render();
    }
  };
  const fileName = (x) => 'progreso-' + String(V.cur.name).replace(/[^\p{L}\p{N}]+/gu, '') + '-' + V.cur.year + '-' + todayIso() + x;
  function save(txt, name, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
  function downloadCopy() { save(JSON.stringify(V.cur.d), fileName('.json'), 'application/json'); }
  async function restoreFile(inp) {
    const f = inp.files[0]; inp.value = ''; if (!f) return; let d = null; const o = V.cur;
    try { d = JSON.parse(await f.text()); } catch (e) { /* no es JSON */ }
    if (!C.validBackup(d)) { showToast(T('Ese archivo no es una copia de progreso', 'That file is not a progress copy')); return; }
    if (!confirm(T(`¿Restaurar esta copia en ${o.name}? Se une con lo que ya hay; si un dato coincide, queda el de la copia.`, `Restore this copy into ${o.name}? It merges with current data; matching items take the copy’s value.`))) return;
    o.d = C.merge(o.d, C.restamp(d, now())); touch(o); render(); showToast(T('Copia restaurada ✓', 'Copy restored ✓'));
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('#pg [data-a]'); if (!b || b.disabled || !V.cur) return;
    const r = b.closest('[data-s]'); ACT[b.dataset.a](b, r && r.dataset.s);
  });
  document.addEventListener('toggle', (e) => { if (e.target.classList && e.target.classList.contains('pg-help')) V.help = e.target.open; }, true);
  document.addEventListener('change', (e) => {
    const el = e.target; if (!el.closest || !el.closest('#pg') || !V.cur) return;
    if (el.id === 'pg-file') { restoreFile(el); return; }
    const c = el.dataset.c, d = V.cur.d, sid = (el.closest('[data-s]') || { dataset: {} }).dataset.s;
    if (c === 'lesson') { V.lid = el.value; V.open = {}; el.blur(); render(); }
    else if (c === 'per') { V.per = el.value; el.blur(); render(); }
    else if (c === 'date' && el.value) { ensureLesson(V.lid).date = el.value; touch(V.cur); }
    else if (c === 'name' || c === 'num') {
      const s = d.students[sid], v = el.value.trim(); if (!v) { el.value = c === 'name' ? s.name : s.n; return; }
      d.students[sid] = Object.assign({}, s, c === 'name' ? { name: v } : { n: parseInt(v) || s.n }, { t: now(s) }); touch(V.cur);
    }
  });
  document.addEventListener('input', (e) => {
    const el = e.target, i = el.dataset && el.dataset.i; if (!i || !el.closest('#pg') || !V.cur) return;
    if (i === 'crit') ensureLesson(V.lid).crit = el.value;
    else if (i === 'note') setMark(el.closest('[data-s]').dataset.s, { note: el.value });
    else { const old = V.cur.d.reflect[V.lid]; V.cur.d.reflect[V.lid] = Object.assign({ ok: '', next: '' }, old, { [i]: el.value, t: now(old) }); }
    touch(V.cur);
  });

  /* ══════════ Reportes ══════════ */
  const R = { k: 'group', s: null, notes: false };
  function openReport(k, sid) {
    const st = C.students(V.cur.d); if (!st.length) return;
    R.k = k || 'group'; R.s = sid || (st.some((s) => s.id === R.s) ? R.s : st[0].id);
    let el = document.getElementById('pg-rep');
    if (!el) {
      el = document.createElement('div'); el.id = 'pg-rep'; el.tabIndex = -1; el.setAttribute('data-no-i18n', ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); document.body.appendChild(el);
      el.addEventListener('click', (e) => { const f = e.target.closest('[data-flt]'); if (f) return filt(f); const b = e.target.closest('[data-r]'); if (b) REP[b.dataset.r](); });
      el.addEventListener('keyup', (e) => { const f = e.target.closest('[data-flt]'); if (f && (e.key === 'Enter' || e.key === ' ')) filt(f); });
      el.addEventListener('change', (e) => {
        const c = e.target.dataset.c; if (c === 'k') R.k = e.target.value; else if (c === 's') R.s = e.target.value; else if (c === 'rper') V.per = e.target.value; else if (c === 'notes') R.notes = e.target.checked; else return;
        renderReport();
      });
      el.addEventListener('input', (e) => {
        const s = e.target.dataset.cm; if (!s) return; const key = s + '|' + V.per, old = V.cur.d.comments[key];
        V.cur.d.comments[key] = { x: e.target.innerText.slice(0, 1500), t: now(old) }; touch(V.cur);
      });
      el.addEventListener('paste', (e) => { if (!e.target.closest('[data-cm]')) return; e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); });
      el.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') REP.close(); });
    }
    el.setAttribute('aria-label', T('Reportes de progreso', 'Progress reports'));
    document.body.classList.add('pg-on'); el.classList.add('show'); renderReport(); el.focus();
  }
  const REP = {
    close() { document.getElementById('pg-rep').classList.remove('show'); document.body.classList.remove('pg-on'); if (shown()) render(); },
    print() {
      const t = document.title, s = V.cur.d.students[R.s];
      document.title = [T('Progreso', 'Progress'), V.cur.name, R.k === 'one' && s ? s.name : '', V.per].filter(Boolean).join(' ');
      window.print(); document.title = t;
    },
    prev() { step(-1); }, next() { step(1); },
    csv() {
      const d = live(), g = C.group(d, V.per), rows = [[T('N.º', 'No.'), T('Estudiante', 'Student'), ...g.lessons.map((x) => x.lesson.n + '. ' + x.lesson.title), ...LV.map((x) => x.n()), ABS.n(), T('Tendencia', 'Trend')]];
      g.students.forEach((x) => rows.push([x.s.n, x.s.name, ...x.sum.rows.map((r) => (r.l == null ? '' : lv(r.l).n())), ...LV.map((v) => x.sum.c[v.l]), x.sum.absent, TREND[x.sum.trend]().replace(/^\W+/, '')]));
      save('\ufeff' + rows.map((r) => r.map(C.csvCell).join(en() ? ',' : ';')).join('\r\n'), fileName('.csv'), 'text/csv;charset=utf-8');
    }
  };
  /* Clic en un nivel (p. ej. Insuficiente): deja en «Clase por clase» solo las clases con ese nivel; otro clic las muestra todas. */
  function filt(f) {
    const pg = f.closest('.pg-page'); if (!pg) return; const v = pg.dataset.f === f.dataset.flt ? '' : f.dataset.flt; pg.dataset.f = v;
    pg.querySelectorAll('[data-flt]').forEach((b) => { const on = b.dataset.flt === v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    pg.querySelectorAll('.pg-rt tbody tr').forEach((tr) => tr.classList.toggle('pg-off', !!v && tr.dataset.l !== v));
    const lb = pg.querySelector('.pg-fltl'), n = v ? (LV.find((x) => String(x.l) === v) || {}) : null;
    if (lb) lb.innerHTML = v ? ` · ${T('solo', 'only')} ${H(n.n())} <button type="button" class="pg-fltx" data-flt="${H(v)}">${T('Ver todas', 'Show all')}</button>` : '';
    if (v) { const tb = pg.querySelector('.pg-rt'); if (tb) tb.previousElementSibling.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }
  function step(n) { const st = C.students(V.cur.d), i = st.findIndex((s) => s.id === R.s); R.s = st[(i + n + st.length) % st.length].id; renderReport(); }
  function renderReport() {
    const el = document.getElementById('pg-rep'), d = live(), st = C.students(d), opt = (v, n, c) => `<option value="${H(v)}"${c ? ' selected' : ''}>${H(n)}</option>`;
    const pages = [];
    if (R.k === 'group' || R.k === 'full') pages.push(groupPage(d));
    if (R.k === 'one') pages.push(onePage(d, st.find((s) => s.id === R.s) || st[0]));
    if (R.k === 'all' || R.k === 'full') st.forEach((s) => pages.push(onePage(d, s)));
    el.innerHTML = `<div class="pg-rb">
        <select class="cx-inp" data-c="k" aria-label="${T('Tipo de reporte', 'Report type')}">${opt('one', T('Individual', 'Individual'), R.k === 'one')}${opt('group', T('Del grupo', 'Group'), R.k === 'group')}${opt('full', T('Grupo + todos los individuales', 'Group + all individual'), R.k === 'full')}${opt('all', T('Todos los individuales', 'All individual'), R.k === 'all')}</select>
        ${R.k === 'one' ? `<button class="cx-btn" data-r="prev" aria-label="${T('Anterior', 'Previous')}">◀</button><select class="cx-inp" data-c="s" aria-label="${T('Estudiante', 'Student')}">${st.map((s) => opt(s.id, s.name, s.id === R.s)).join('')}</select><button class="cx-btn" data-r="next" aria-label="${T('Siguiente', 'Next')}">▶</button>` : ''}
        ${perSel(d, 'rper')}
        <label class="pg-ck"><input type="checkbox" data-c="notes"${R.notes ? ' checked' : ''}> ${T('Incluir mis notas de clase', 'Include my class notes')}</label>
        <span class="pg-sp"></span><button class="cx-btn" data-r="csv">Excel (CSV)</button><button class="cx-btn primary" data-r="print">${T('Imprimir o guardar PDF', 'Print or save PDF')}</button><button class="cx-btn" data-r="close" aria-label="${T('Cerrar', 'Close')}">✕</button></div>
      <div class="pg-pages">${pages.join('')}</div>`;
  }
  const head = (t, sub) => `<header><div><img class="pg-logo" src="assets/logo-colegio.png" alt="" onerror="this.remove()"><small>${H(($('#sb-app-sub') || {}).textContent || '')}</small><h1>${t}</h1><p>${sub}</p></div><div class="pg-hr">${H((window.currentUser && window.currentUser.displayName) || '')}<br>${fdate(todayIso())}</div></header>`;
  const perTxt = () => (V.per ? perName(V.per) : T('Todo el año', 'Whole year')) + ' ' + V.cur.year;
  const legend = () => `<div class="pg-leg"><h2>${T('Escala de desempeño', 'Performance scale')}</h2><table>${LV.map((x) => `<tr><td class="pg-nw"><span class="lv-${x.k}">${x.s}</span> <b>${x.n()}</b></td><td class="pg-nw">${x.r}</td><td>${x.d()}</td></tr>`).join('')}</table><p>– ${ABS.n()}. ${T('Los números indican el rango de la escala de 1 a 7. Este seguimiento de clase no reemplaza el reporte oficial de notas.', 'Numbers show the range on the 1 to 7 scale. This class record does not replace the official grade report.')}</p></div>`;
  const times = (n) => T(n + (n === 1 ? ' clase' : ' clases'), n + (n === 1 ? ' class' : ' classes'));

  function onePage(d, s) {
    const x = C.summary(d, s.id, V.per), cm = (d.comments[s.id + '|' + V.per] || {}).x || '', first = String(s.name).split(' ')[0];
    let txt;
    if (!x.seen) txt = T(`Todavía no hay registros de ${first} en este lapso.`, `There are no records for ${first} in this period yet.`);
    else {
      const parts = LV.slice().reverse().filter((v) => x.c[v.l]).map((v) => v.n() + T(' en ', ' in ') + times(x.c[v.l]));
      txt = T(`Hay registros de ${first} en ${x.seen} de ${times(x.evaluated)} ${x.evaluated === 1 ? 'evaluada' : 'evaluadas'}. `, `There are records for ${first} in ${x.seen} of ${times(x.evaluated)} assessed. `)
        + T('Nivel de desempeño: ', 'Performance level: ') + parts.join(', ') + '. '
        + (x.absent ? T(`Ausencias en clases evaluadas: ${x.absent}. `, `Absences in assessed classes: ${x.absent}. `) : '')
        + (x.few ? T('Aún hay pocos registros para describir una tendencia.', 'There are not enough records yet to describe a trend.') : '');
    }
    const li = (a) => a.slice(-4).reverse().map((l) => `<li>${H(l.crit || l.title)}</li>`).join('');
    return `<section class="pg-page">${head(H(s.name), T('Reporte individual de Tecnología', 'Individual Technology report') + ' · ' + H(V.cur.name) + ' · ' + H(perTxt()))}
      <p class="pg-sum">${H(txt)}</p>
      ${x.seen ? `<div class="pg-kp">${LV.map((l) => x.c[l.l] ? `<div class="sc-${l.k} pg-flt" data-flt="${l.l}" role="button" tabindex="0" aria-pressed="false" title="${T('Ver las clases en ', 'Show the classes in ')}${H(l.n())}"><b>${x.c[l.l]}</b>${l.s} ${l.n()}</div>` : `<div class="sc-${l.k}"><b>0</b>${l.s} ${l.n()}</div>`).join('')}<div><b class="pg-tr">${TREND[x.trend]()}</b>${T('Últimos 3 registros frente a los anteriores', 'Last 3 records compared with earlier ones')}</div></div>
      <div class="pg-cols"><div><h2>${T('Lo que ya logra', 'What they can do')}</h2><ul>${li(x.strong) || `<li>${T('En construcción', 'In progress')}</li>`}</ul></div><div><h2>${T('Para seguir practicando', 'To keep practising')}</h2><ul>${li(x.work) || `<li>${T('Sin pendientes en este lapso', 'Nothing pending in this period')}</li>`}</ul></div></div>
      <h2>${T('Clase por clase', 'Class by class')}<span class="pg-fltl pg-noprint"></span></h2><table class="pg-rt"><thead><tr><th>${T('Fecha', 'Date')}</th><th>${T('Clase y lo que se observó', 'Class and what was observed')}</th><th>${T('Unidad', 'Unit')}</th><th>${T('Nivel', 'Level')}</th></tr></thead><tbody>${x.rows.map((r) => `<tr data-l="${r.l == null ? '' : r.l}"><td>${fdate(r.lesson.date)}</td><td><b>${r.lesson.n}. ${H(r.lesson.title)}</b>${r.lesson.crit ? `<br>${H(r.lesson.crit)}` : ''}${R.notes && r.note ? `<br><i>${T('Nota', 'Note')}: ${H(r.note)}</i>` : ''}</td><td>${H(window.I18N ? I18N.translate(r.lesson.theme || '') : r.lesson.theme)}</td><td class="pg-nw">${r.l == null ? T('Sin registro', 'No record') : `<span class="lv-${lv(r.l).k}">${lv(r.l).s}</span> ${lv(r.l).n()}${lv(r.l).r ? ` (${lv(r.l).r})` : ''}`}</td></tr>`).join('')}</tbody></table>` : ''}
      <h2 class="${cm ? '' : 'pg-noprint'}">${T('Comentario del docente', 'Teacher’s comment')}</h2><div class="pg-cm${cm ? '' : ' pg-noprint'}" contenteditable="true" role="textbox" aria-multiline="true" data-cm="${H(s.id)}" data-ph="${T('Escribe aquí un comentario para este reporte (se guarda solo)…', 'Write a comment for this report (saved automatically)…')}">${H(cm)}</div>${x.seen ? legend() : ''}</section>`;
  }
  function groupPage(d) {
    const g = C.group(d, V.per), by = (f) => g.students.filter((x) => f(x.sum)).map((x) => H(x.s.name)).join(', ') || T('Nadie por ahora', 'No one for now');
    if (!g.lessons.length) return `<section class="pg-page">${head(H(V.cur.name), T('Reporte del grupo', 'Group report') + ' · ' + H(perTxt()))}<p class="pg-sum">${T('Todavía no hay registros en este lapso.', 'There are no records in this period yet.')}</p></section>`;
    const tot = { seen: 0, c: { 1: 0, 2: 0, 3: 0, 4: 0 } };
    g.lessons.forEach((x) => { tot.seen += x.seen; LV.forEach((v) => { tot.c[v.l] += x.c[v.l]; }); });
    const pct = (n) => Math.round(n * 100 / tot.seen) + ' %';
    let mats = '';
    for (let i = 0; i < g.lessons.length; i += 16) {
      const ls = g.lessons.slice(i, i + 16);
      mats += `<table class="pg-rt pg-mx"><thead><tr><th>${T('Estudiante', 'Student')}</th>${ls.map((x) => `<th title="${H(x.lesson.title)}">${x.lesson.n}</th>`).join('')}</tr></thead><tbody>${g.students.map((x) => `<tr><td>${H(x.s.name)}</td>${x.sum.rows.slice(i, i + 16).map((r) => `<td>${r.l == null ? '' : `<span class="lv-${lv(r.l).k}" title="${lv(r.l).n()}">${lv(r.l).s}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    }
    const refl = g.lessons.map((x) => [x.lesson, d.reflect[x.lesson.id]]).filter((x) => x[1] && (x[1].ok || x[1].next));
    return `<section class="pg-page">${head(H(V.cur.name), T('Reporte del grupo · Tecnología', 'Group report · Technology') + ' · ' + H(perTxt()))}
      <p class="pg-sum">${T(`${g.students.length} ${g.students.length === 1 ? 'estudiante' : 'estudiantes'}, ${times(g.lessons.length)} con registro y ${tot.seen} ${tot.seen === 1 ? 'observación' : 'observaciones'}.`, `${g.students.length} ${g.students.length === 1 ? 'student' : 'students'}, ${times(g.lessons.length)} assessed and ${tot.seen} ${tot.seen === 1 ? 'record' : 'records'}.`)}</p>
      <div class="pg-kp">${LV.map((v) => `<div class="sc-${v.k}"><b>${pct(tot.c[v.l])}</b>${v.s} ${v.n()}</div>`).join('')}</div>
      <div class="pg-cols"><div><h2>${T('Necesitan apoyo', 'Need support')}</h2><p>${by((s) => s.support)}</p></div><div><h2>${T('Observados menos de 3 veces', 'Observed fewer than 3 times')}</h2><p>${by((s) => s.few)}</p></div></div>
      <h2>${T('Avance por clase', 'Progress by class')}</h2><table class="pg-rt"><thead><tr><th>N.º</th><th>${T('Clase', 'Class')}</th>${LV.map((v) => `<th><span class="lv-${v.k}" title="${v.n()}">${v.s}</span></th>`).join('')}<th>–</th><th class="pg-bw"></th></tr></thead><tbody>${g.lessons.map((x) => `<tr><td>${x.lesson.n}</td><td>${H(x.lesson.title)}<br><small>${fdate(x.lesson.date)}</small></td>${LV.map((v) => `<td>${x.c[v.l]}</td>`).join('')}<td>${x.c[0]}</td><td>${bar(x)}</td></tr>`).join('')}</tbody></table>
      <h2>${T('Estudiante por clase', 'Student by class')}</h2>${mats}
      ${R.notes && refl.length ? `<h2>${T('Mis notas de mejora', 'My improvement notes')}</h2><ul>${refl.map(([l, r]) => `<li><b>${l.n}. ${H(l.title)}</b>${r.ok ? ' — ' + T('Funcionó: ', 'Worked: ') + H(r.ok) : ''}${r.next ? ' — ' + T('Cambiar: ', 'Change: ') + H(r.next) : ''}</li>`).join('')}</ul>` : ''}${legend()}</section>`;
  }

  /* ══════════ Conexión con la app ══════════ */
  window.pgOpen = function (gid, grpId, lid) {
    V.want = lid || null; selectGroup(gid, grpId); V.cur && V.cur.gid === grpId && lid && (V.lid = lid); V.view = 'eval'; switchTab('progress');
  };
  const rt = renderTab; renderTab = function (tab) { if (tab === 'progress') show(); else { if (V.cur) V.cur.fresh = false; rt(tab); } };
  const rc = renderClasses2;
  renderClasses2 = function () {
    rc(); const g = curGrade(), grp = curGrp(); if (!g || !grp) return;
    const mk = (id, cls) => { const b = document.createElement('button'); b.className = cls; b.textContent = 'Evaluar'; b.title = 'Registrar el progreso de cada estudiante'; b.onclick = (e) => { e.stopPropagation(); pgOpen(g.id, grp.id, id); }; return b; };
    const nx = nextLesson(g, grp.id), a = $('#cls-list2 .gl-next-a'); if (nx && a) a.appendChild(mk(nx.id, 'cx-btn'));
    document.querySelectorAll('#cls-list2 .gl-row.done').forEach((row) => { const m = (row.querySelector('.gl-main').getAttribute('onclick') || '').match(/openLesson\('([^']+)'/); if (m) row.querySelector('.icon-btn').before(mk(m[1], 'cx-mini')); });
  };
  const bt = bentoTimeline;
  bentoTimeline = function () {
    return bt.apply(this, arguments).replace(/<button class="bn-done[^"]*" onclick="cgToggleDone\(event,'([^']+)','([^']+)','([^']+)'\)"[^>]*>[^<]*<\/button>/g,
      (b, gid, lid, grp) => b + `<button class="bn-done pg-ev" onclick="pgOpen('${gid}','${grp}','${lid}')" title="Registrar el progreso de cada estudiante">Evaluar</button>`);
  };
  /* Celular: botón ☰ para el menú lateral */
  const bar0 = document.getElementById('topbar');
  if (bar0) {
    const b = document.createElement('button'); b.id = 'mb-btn'; b.type = 'button'; b.textContent = '☰'; b.setAttribute('aria-label', 'Abrir menú'); b.setAttribute('aria-expanded', 'false'); bar0.prepend(b);
    const tog = (v) => { document.body.classList.toggle('mb-open', v); b.setAttribute('aria-expanded', String(v)); };
    b.onclick = (e) => { e.stopPropagation(); tog(true); };
    document.addEventListener('click', (e) => { if (document.body.classList.contains('mb-open') && (!e.target.closest('#sidebar') || (e.target.closest('.sb-item,.grp-row') && !e.target.closest('.grp-ctx-btn')))) tog(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') tog(false); });
  }
  const bo = bootApp; bootApp = function () { const r = bo.apply(this, arguments); setTimeout(syncPending, 5000); return r; };
  if (window.I18N) {
    I18N.add({ 'Abrir menú': 'Open menu', Evaluar: 'Assess', Progreso: 'Progress', 'Registrar el progreso de cada estudiante': 'Record each student’s progress' });
    I18N.onChange(() => { if (V.cur && shown()) render(); if (document.body.classList.contains('pg-on')) renderReport(); });
  }
})();
