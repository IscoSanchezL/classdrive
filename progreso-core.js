/* Class Drive · Progreso por estudiante: lógica pura (sin pantalla ni red), para poder probarla con Node.

   Un documento por salón:
   { v, cleared, students:{id:{n,name,del,t}},
     lessons:{idClase:{title,n,period,theme,crit,date,t}},      copia corta de la clase: el reporte sobrevive si cambia la planeación
     marks:{idClase:{idEst:{l,note,t}}},                        l: 3 solo · 2 con ayuda · 1 todavía no · 0 ausente · null sin marcar
     reflect:{idClase:{ok,next,t}}, comments:{'idEst|periodo':{x,t}} }

   Cada dato lleva su hora (t). Al unir dos copias gana, dato por dato, la más reciente: así el celular
   y el computador pueden registrar a la vez sin pisarse. */
(function (root) {
  'use strict';
  var ABSENT = 0, NOTYET = 1, HELP = 2, ALONE = 3, MIN_EVID = 3;

  function empty() { return { v: 1, cleared: 0, students: {}, lessons: {}, marks: {}, reflect: {}, comments: {} }; }
  function norm(d) { var e = empty(); if (d && typeof d === 'object') Object.keys(e).forEach(function (k) { if (d[k] != null) e[k] = d[k]; }); return e; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function mergeFlat(a, b, cut) {
    var out = {};
    [a || {}, b || {}].forEach(function (src) {
      Object.keys(src).forEach(function (k) {
        var x = src[k]; if (!x || (x.t || 0) <= cut) return;
        if (!out[k] || (x.t || 0) >= (out[k].t || 0)) out[k] = x;
      });
    });
    return out;
  }
  function merge(a, b) {
    a = norm(a); b = norm(b);
    var cut = Math.max(a.cleared || 0, b.cleared || 0), out = empty();
    out.cleared = cut;
    ['students', 'lessons', 'reflect', 'comments'].forEach(function (k) { out[k] = mergeFlat(a[k], b[k], cut); });
    Object.keys(Object.assign({}, a.marks, b.marks)).forEach(function (lid) {
      var m = mergeFlat(a.marks[lid], b.marks[lid], cut);
      if (Object.keys(m).length) out.marks[lid] = m;
    });
    return clone(out);
  }
  /* Al restaurar una copia, sus datos se sellan con la hora actual para que ganen a lo que hay */
  function restamp(d, now) {
    d = clone(norm(d)); d.cleared = 0;
    ['students', 'lessons', 'reflect', 'comments'].forEach(function (k) { Object.keys(d[k]).forEach(function (i) { d[k][i].t = now; }); });
    Object.keys(d.marks).forEach(function (l) { Object.keys(d.marks[l]).forEach(function (s) { d.marks[l][s].t = now; }); });
    return d;
  }
  function validBackup(d) {
    function dict(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
    function each(x, f) { return Object.keys(x).every(function (k) { return dict(x[k]) && f(x[k], k); }); }
    var id = /^[\w-]{1,60}$/;
    return dict(d) && ['students', 'lessons', 'marks', 'reflect', 'comments'].every(function (k) { return dict(d[k]); }) &&
      each(d.students, function (s, k) { return id.test(k) && typeof s.name === 'string'; }) &&
      each(d.lessons, function (l, k) { return id.test(k); }) && each(d.reflect, function (l, k) { return id.test(k); }) && each(d.comments, function () { return true; }) &&
      each(d.marks, function (m, k) { return id.test(k) && each(m, function (x, s) { return id.test(s) && (x.l == null || [0, 1, 2, 3].indexOf(x.l) >= 0); }); });
  }

  function students(d) {
    return Object.keys(d.students).filter(function (id) { return !d.students[id].del; })
      .map(function (id) { return Object.assign({ id: id }, d.students[id]); })
      .sort(function (a, b) { return (a.n || 0) - (b.n || 0) || String(a.name).localeCompare(String(b.name), 'es'); });
  }
  /* Lista pegada (Excel, Classroom, texto): una línea por estudiante; quita la numeración inicial y repetidos */
  function parseNames(txt) {
    var seen = {}, out = [];
    String(txt || '').split(/\r?\n/).forEach(function (ln) {
      var s = ln.replace(/\t+/g, ' ').replace(/^\s*\d+\s*[.)\-:]?\s+|^\s*\d+[.)]\s*/, '').replace(/^\s*[-•*]\s+/, '').replace(/\s+/g, ' ').trim().slice(0, 80);
      var k = s.toLowerCase(); if (!s || seen[k]) return; seen[k] = 1; out.push(s);
    });
    return out;
  }

  function real(m) { return !!m && m.l != null && m.l !== ABSENT; }
  /* Clases con al menos una evidencia de un estudiante activo, en orden de fecha */
  function evaluated(d, period) {
    var act = students(d);
    return Object.keys(d.marks).filter(function (lid) { return act.some(function (s) { return real(d.marks[lid][s.id]); }); })
      .map(function (lid) { return Object.assign({ id: lid, title: '', n: 0, period: '', theme: '', crit: '', date: '' }, d.lessons[lid]); })
      .filter(function (l) { return !period || l.period === period; })
      .sort(function (a, b) { return String(a.date).localeCompare(String(b.date)) || a.n - b.n; });
  }
  function periods(d) { var o = []; evaluated(d).forEach(function (l) { if (l.period && o.indexOf(l.period) < 0) o.push(l.period); }); return o.sort(); }
  function avg(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }

  /* Resumen de un estudiante. No es una nota: cuenta niveles y compara lo reciente con lo anterior. */
  function summary(d, sid, period) {
    var ls = evaluated(d, period), rows = [], c = { 0: 0, 1: 0, 2: 0, 3: 0 };
    ls.forEach(function (l) {
      var m = d.marks[l.id][sid] || {};
      var lv = m.l == null ? null : m.l; if (lv !== null) c[lv]++;
      rows.push({ lesson: l, l: lv, note: m.note || '' });
    });
    var ev = rows.filter(function (r) { return r.l !== null && r.l !== ABSENT; }), v = ev.map(function (r) { return r.l; });
    var last3 = v.slice(-3), trend = 'few';
    if (v.length >= 4) { var diff = avg(last3) - avg(v.slice(0, -3)); trend = diff >= 0.5 ? 'up' : diff <= -0.5 ? 'down' : 'same'; }
    else if (v.length >= MIN_EVID) trend = 'same';
    return {
      rows: rows, evaluated: ls.length, seen: ev.length, alone: c[3], help: c[2], notyet: c[1], absent: c[0], unmarked: ls.length - ev.length - c[0],
      trend: trend, few: v.length < MIN_EVID,
      support: last3.filter(function (x) { return x === NOTYET; }).length >= 2,
      strong: ev.filter(function (r) { return r.l === ALONE; }).map(function (r) { return r.lesson; }),
      work: ev.filter(function (r) { return r.l !== ALONE; }).map(function (r) { return r.lesson; })
    };
  }
  function group(d, period) {
    var st = students(d), ls = evaluated(d, period);
    return {
      students: st.map(function (s) { return { s: s, sum: summary(d, s.id, period) }; }),
      lessons: ls.map(function (l) {
        var c = { 0: 0, 1: 0, 2: 0, 3: 0 };
        st.forEach(function (s) { var m = d.marks[l.id][s.id]; if (m && m.l != null) c[m.l]++; });
        return { lesson: l, alone: c[3], help: c[2], notyet: c[1], absent: c[0], seen: c[1] + c[2] + c[3] };
      })
    };
  }
  /* Celda de CSV: comillas y defensa contra fórmulas (=, +, -, @) al abrir en Excel */
  function csvCell(v) { v = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }

  var api = { ABSENT: ABSENT, NOTYET: NOTYET, HELP: HELP, ALONE: ALONE, MIN_EVID: MIN_EVID, empty: empty, norm: norm, merge: merge, restamp: restamp, validBackup: validBackup,
    students: students, parseNames: parseNames, evaluated: evaluated, periods: periods, summary: summary, group: group, csvCell: csvCell };
  root.CDProgresoCore = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
