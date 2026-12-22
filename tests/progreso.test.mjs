// Pruebas de la lógica del progreso por estudiante.  Ejecutar:  node --test tests/progreso.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const C = createRequire(import.meta.url)('../progreso-core.js');

const base = (marks) => {
  const d = C.empty();
  d.students = { a: { n: 1, name: 'Ana', t: 1 }, b: { n: 2, name: 'Beto', t: 1 } };
  marks.forEach((row, i) => { const id = 'l' + i; d.lessons[id] = { title: 'Clase ' + i, n: i + 1, period: i < 3 ? 'P1' : 'P2', date: '2026-10-' + String(10 + i), t: 1 };
    d.marks[id] = {}; Object.entries(row).forEach(([s, l]) => { d.marks[id][s] = { l, t: 1 }; }); });
  return d;
};

test('unir: dos equipos registran a la vez y no se pierde nada', () => {
  const b = base([{ a: 3 }]); const cel = structuredClone(b), pc = structuredClone(b);
  cel.marks.l0.b = { l: 2, t: 5 }; pc.marks.l0.a = { l: 1, note: 'x', t: 6 };
  for (const m of [C.merge(cel, pc), C.merge(pc, cel)]) { assert.equal(m.marks.l0.b.l, 2); assert.equal(m.marks.l0.a.l, 1); assert.equal(m.marks.l0.a.note, 'x'); }
});
test('unir: gana lo más reciente, incluso al quitar una marca o un estudiante', () => {
  const x = base([{ a: 3 }]), y = structuredClone(x);
  y.marks.l0.a = { l: null, t: 9 }; y.students.b = { n: 2, name: 'Beto', del: true, t: 9 };
  const m = C.merge(y, x); assert.equal(m.marks.l0.a.l, null); assert.deepEqual(C.students(m).map((s) => s.name), ['Ana']);
});
test('vaciar: una copia vieja en otro equipo no revive los datos', () => {
  const vieja = base([{ a: 3 }]); const vacio = C.empty(); vacio.cleared = 100;
  const m = C.merge(vieja, vacio); assert.equal(C.students(m).length, 0); assert.deepEqual(m.marks, {});
  const r = C.merge(m, C.restamp(vieja, 200)); assert.equal(C.students(r).length, 2); assert.equal(r.marks.l0.a.l, 3);
});
test('lista pegada: numeración, viñetas, tabuladores, vacíos y repetidos', () => {
  assert.deepEqual(C.parseNames('1. Ana P.\n2)Beto\n3\tCarla  M.\n\n- Diego\nana p.\n  Eva'), ['Ana P.', 'Beto', 'Carla M.', 'Diego', 'Eva']);
});
test('resumen: ausencias y sin marcar no cuentan como evidencia', () => {
  const s = C.summary(base([{ a: 3 }, { a: 0, b: 2 }, { b: 3 }, { a: 1 }]), 'a');
  assert.deepEqual([s.evaluated, s.seen, s.c[3], s.c[2], s.c[1], s.absent, s.unmarked], [4, 2, 1, 0, 1, 1, 1]);
  assert.equal(s.few, true); assert.equal(s.trend, 'few');
});
test('una clase donde solo hay ausentes no es una clase evaluada', () => assert.equal(C.evaluated(base([{ a: 0, b: 0 }])).length, 0));
test('tendencia: avanza, baja, se mantiene', () => {
  const tr = (v) => C.summary(base(v.map((l) => ({ a: l }))), 'a').trend;
  assert.equal(tr([1, 1, 2, 3, 3]), 'up'); assert.equal(tr([3, 3, 2, 1, 1]), 'down'); assert.equal(tr([2, 2, 2, 2]), 'same'); assert.equal(tr([2, 3]), 'few');
});
test('apoyo: dos «todavía no» en las últimas tres evidencias', () => {
  const su = (v) => C.summary(base(v.map((l) => ({ a: l }))), 'a').support;
  assert.equal(su([3, 1, 1]), true); assert.equal(su([1, 1, 3, 3]), false); assert.equal(su([1, 0, 1]), true); assert.equal(su([1]), false);
});
test('niveles: Competente y Dominio son logro; Emergente e insuficiente, por practicar', () => {
  const s = C.summary(base([{ a: 4 }, { a: 3 }, { a: 2 }, { a: 1 }]), 'a'); assert.deepEqual(s.strong.map((l) => l.id), ['l0', 'l1']); assert.deepEqual(s.work.map((l) => l.id), ['l2', 'l3']);
});
test('periodos y grupo', () => {
  const d = base([{ a: 3, b: 1 }, { a: 3 }, { b: 0, a: 2 }, { a: 1 }]);
  assert.deepEqual(C.periods(d), ['P1', 'P2']); assert.equal(C.summary(d, 'a', 'P2').evaluated, 1);
  const g = C.group(d, 'P1'); assert.equal(g.lessons.length, 3); assert.deepEqual([g.lessons[0].c[3], g.lessons[0].c[1], g.lessons[2].c[0]], [1, 1, 1]);
});
test('copia: se rechazan archivos ajenos o alterados', () => {
  assert.equal(C.validBackup(base([{ a: 3 }])), true); assert.equal(C.validBackup({ grades: {} }), false); assert.equal(C.validBackup(null), false);
  const m = base([{ a: 3 }]); m.marks.l0["a');alert(1)//"] = { l: 1, t: 1 }; assert.equal(C.validBackup(m), false);
  const n = base([{ a: 9 }]); assert.equal(C.validBackup(n), false);
});
test('CSV: comillas y fórmulas', () => { assert.equal(C.csvCell('a"b'), '"a""b"'); assert.equal(C.csvCell('=1+1'), '"\'=1+1"'); });
