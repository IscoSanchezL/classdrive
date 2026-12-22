// Prueba de extremo a extremo del progreso: la app real, el SDK real de Firestore y las reglas reales en el emulador.
// Ver docs/FIRESTORE.md. Variables: CD_FB = carpeta node_modules/firebase · CD_SHOTS = carpeta para capturas (opcional).
import { createRequire } from 'node:module';
import { readFileSync, existsSync } from 'node:fs';
import http from 'node:http';
import path from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = path.resolve(import.meta.dirname, '..'), FB = process.env.CD_FB, SHOTS = process.env.CD_SHOTS;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, q.url.split('?')[0]); if (q.url === '/' || !existsSync(f)) f = path.join(ROOT, 'index.html'); r.setHeader('content-type', MIME[path.extname(f)] || 'text/plain'); r.end(readFileSync(f)); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const URL0 = 'http://127.0.0.1:' + srv.address().port + '/';
const EMU = 'http://127.0.0.1:8085', PROJ = 'classdrive-981c2', DB = `${EMU}/emulator/v1/projects/${PROJ}`;
await fetch(`${DB}/databases/(default)/documents`, { method: 'DELETE' });
const putRules = async (c) => { const r = await fetch(`${DB}:securityRules`, { method: 'PUT', body: JSON.stringify({ rules: { files: [{ name: 'firestore.rules', content: c }] } }) }); if (!r.ok) throw new Error(await r.text()); };
const RULES = readFileSync(path.join(ROOT, 'firestore.rules'), 'utf8');
await putRules(RULES);
let ok = 0, bad = 0;
const t = (n, c, x) => { c ? ok++ : bad++; console.log((c ? 'OK    ' : 'FALLA ') + n + (c || x === undefined ? '' : ' → ' + JSON.stringify(x))); };
const browser = await chromium.launch(); const errors = [];
async function session(email, opt = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 }, locale: 'es-CO', acceptDownloads: true, serviceWorkers: 'block', ...opt });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => {
    const u = r.request().url(), js = (body) => r.fulfill({ contentType: 'text/javascript', body, headers: { 'access-control-allow-origin': '*' } });
    if (/firebase-auth\.js/.test(u)) return js(`const user={email:${JSON.stringify(email)},displayName:'Profe Prueba',getIdToken:async()=>'x'};
      export const getAuth=()=>({currentUser:user});export class GoogleAuthProvider{setCustomParameters(){}};export const signInWithPopup=async()=>{},signInWithRedirect=async()=>{},getRedirectResult=async()=>null,signOut=async()=>{};export const onAuthStateChanged=(a,f)=>setTimeout(()=>f(user),0);`);
    if (/firebase-firestore\.js/.test(u)) return js(`import*as F from'https://www.gstatic.com/firebasejs/10.12.0/real-firestore.js';export*from'https://www.gstatic.com/firebasejs/10.12.0/real-firestore.js';
      let db;export function getFirestore(a){if(!db){db=F.getFirestore(a);F.connectFirestoreEmulator(db,'127.0.0.1',8085,{mockUserToken:{sub:${JSON.stringify(email)},email:${JSON.stringify(email)},email_verified:true}});window.__net=(on)=>on?F.enableNetwork(db):F.disableNetwork(db);}return db;}`);
    if (/real-firestore\.js/.test(u)) return js(readFileSync(path.join(FB, 'firebase-firestore.js'), 'utf8'));
    if (/firebase-app\.js/.test(u)) return js(readFileSync(path.join(FB, 'firebase-app.js'), 'utf8'));
    if (/supabase-js/.test(u)) return js('window.supabase={createClient(){return{}}};');   // sin esto la app espera 8 s en cada carga
    return r.abort();
  });
  const p = await ctx.newPage(); p.setDefaultTimeout(8000);
  p.on('pageerror', (e) => errors.push(e.message)); p.on('dialog', (d) => d.accept());
  await p.goto(URL0); await p.waitForFunction(() => window._loadOK === true, null, { timeout: 20000 }); await p.waitForTimeout(700);
  return p;
}
const saved = (p) => p.waitForFunction(() => /Guardado|Saved/.test(document.getElementById('pg-st')?.textContent || ''), null, { timeout: 12000 });
const shot = (p, n, o = {}) => SHOTS && p.screenshot({ path: path.join(SHOTS, n + '.png'), ...o });
const row = (p, n) => p.locator('#pg .pg-row', { hasText: n });
const mark = (p, n, l) => row(p, n).locator(`[data-l="${l}"]`).click();
const ME = 'profe@x.com';

const p = await session(ME);
await p.evaluate(async () => {
  const g = state.grades.g5; const L = [['Figuras básicas', 'Coloca y mueve figuras en el plano', 'P1'], ['Medidas', 'Cambia las dimensiones de una figura', 'P1'], ['Agrupar', 'Combina dos figuras para crear un objeto', 'P1'], ['Mi llavero', 'Diseña un llavero con su nombre', 'P2'], ['Mi casa 3D', 'Construye una casa con cuatro figuras', 'P2']];
  L.forEach(([title, objective, period]) => newLesson(g, { title, objective, period, theme: 'Cómo nos expresamos' })); await saveToDB(); selectGroup('g5', 'g5A');
});
await p.click('#tab-btn-progress'); await p.waitForSelector('#pg-names');
t('salón sin estudiantes: abre en la lista', await p.locator('#pg-names').isVisible());
await p.fill('#pg-names', '1. Ana P.\n2. Beto <b>M</b>\n3. Carla R.\n4. Diego S.\n5. Eva T.'); await p.click('[data-a=add]');
t('agrega 5 estudiantes', await p.locator('.pg-ed').count() === 5);
await p.click('[data-v=eval]'); t('propone la primera clase y su objetivo', await p.inputValue('[data-i=crit]') === 'Coloca y mueve figuras en el plano');
t('los nombres no ejecutan HTML', await p.locator('.pg-name b').count() === 0);
await mark(p, 'Ana', 1); await mark(p, 'Beto', 0); await p.click('[data-a=fill]');
t('completar los que faltan respeta lo ya marcado', await p.locator('.pg-lv .lv-p.on').count() === 3 && await p.locator('.pg-lv .lv-i.on').count() === 1);
await p.click('[data-a=undo]'); t('deshacer', await p.locator('.pg-lv .on').count() === 2); await p.click('[data-a=fill]');
await row(p, 'Ana').locator('[data-a=note]').click(); await row(p, 'Ana').locator('.pg-note').fill('Confunde "mover" y girar');
await p.fill('[data-i=next]', 'Repasar mover y girar'); await p.click('[data-a=done]'); await saved(p);
t('marcar como dada actualiza la planeación', await p.evaluate(() => !!lessonsOf(state.grades.g5)[0].done.g5A));
await p.click('.pg-help summary'); await p.waitForTimeout(150); await p.locator('.pg-help').scrollIntoViewIfNeeded(); t('explica los cuatro niveles', await p.locator('.pg-scale > div').count() === 4 && await p.locator('.pg-scale > div').first().isVisible()); await p.locator('.pg-row').last().scrollIntoViewIfNeeded(); await shot(p, 'evaluar'); await p.click('.pg-help summary');
const go = async (n) => { const v = await p.locator('[data-c=lesson] option').nth(n).getAttribute('value'); await p.selectOption('[data-c=lesson]', v); };
await go(1); t('muestra lo anotado en la clase anterior', /Repasar mover/.test(await p.textContent('.pg-prev')));
for (const [i, m] of [[1, [1, 3, 3, 2, 3]], [2, [2, 3, 1, 1, 3]], [3, [3, 3, 1, 1, 2]], [4, [4, 2, 3, 1, 4]]]) { await go(i); const n = ['Ana', 'Beto', 'Carla', 'Diego', 'Eva']; for (let k = 0; k < 5; k++) await mark(p, n[k], m[k]); }
t('la nota no se arrastra a clases posteriores', await p.locator('.pg-prev').count() === 0);
await saved(p); t('al terminar no quedan nombres en el navegador', await p.evaluate(() => !Object.keys(localStorage).some((k) => k.startsWith('cd-prog-'))));
await p.click('[data-v=group]');
t('avance: Diego necesita apoyo', /Diego/.test(await p.locator('.pg-card', { hasText: 'Necesitan apoyo' }).textContent()));
t('avance: Ana avanza', /Avanza/.test(await p.locator('.pg-t tr', { hasText: 'Ana' }).textContent())); await shot(p, 'avance');

await p.locator('.pg-t tr', { hasText: 'Ana' }).locator('[data-a=report]').click();
let txt = await p.textContent('.pg-page');
t('reporte individual: conteo correcto', /5 de 5 clases/.test(txt) && /Dominio en 1 clase, Competente en 1 clase, Emergente en 1 clase, Evidencia insuficiente en 2 clases/.test(txt), txt.slice(0, 400));
t('reporte individual: no aparece ningún otro estudiante', !/Beto|Carla|Diego|Eva/.test(txt));
t('las notas privadas no salen por defecto', !/Confunde/.test(txt));
await p.check('[data-c=notes]'); t('las notas salen si las pide', /Confunde/.test(await p.textContent('.pg-page')));
await p.uncheck('[data-c=notes]'); await p.click('.pg-cm'); await p.keyboard.type('Ana participa con entusiasmo.'); await shot(p, 'individual', { fullPage: true });
if (SHOTS) await p.pdf({ path: path.join(SHOTS, 'individual.pdf'), format: 'Letter' });
await p.selectOption('[data-c=rper]', 'P2'); t('filtro por periodo', /2 de 2 clases/.test(await p.textContent('.pg-page')));
await p.selectOption('[data-c=rper]', ''); t('el comentario se conserva', /entusiasmo/.test(await p.textContent('.pg-cm')));
await p.selectOption('[data-c=k]', 'group'); txt = await p.textContent('.pg-page'); t('reporte de grupo', /5 estudiantes, 5 clases/.test(txt) && /24 observaciones/.test(txt), txt.slice(0, 300)); await shot(p, 'grupo');
await p.selectOption('[data-c=k]', 'full'); t('grupo + individuales: 6 hojas', await p.locator('.pg-page').count() === 6);
const pdf = await p.pdf({ format: 'Letter', ...(SHOTS ? { path: path.join(SHOTS, 'completo.pdf') } : {}) });
t('el PDF tiene una hoja por reporte', (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length === 6, (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length);
let [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-r=csv]')]); t('CSV con todos', readFileSync(await dl.path(), 'utf8').split('\r\n').length === 6);
await p.keyboard.press('Escape'); await p.click('#pg [data-v=group]'); t('Escape cierra el reporte', !(await p.isVisible('#pg-rep'))); await saved(p);

t('el portal público, la planeación y los respaldos no llevan nombres', await p.evaluate(async () => { await publishSnapshot(); const f = cdFS, a = await f.getDoc(f.doc(f.db, 'aula_publica', 'profe@x.com')), u = await f.getDoc(f.doc(f.db, 'user_data', 'profe@x.com')); return !/Carla/.test(JSON.stringify([a.data() || '', u.data(), state, sanitizeForStudents(state, {})])); }));

// Celular a la vez que el computador
const c = await session(ME, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
await c.evaluate(() => pgOpen('g5', 'g5A', lessonsOf(state.grades.g5)[4].id)); await c.waitForSelector('.pg-row');
t('celular: ve lo guardado en el computador', await c.locator('.pg-lv .on').count() === 5);
t('celular: no se desborda a lo ancho', await c.evaluate(() => document.getElementById('pg').scrollWidth <= document.getElementById('pg').clientWidth + 1 && document.getElementById('pg').getBoundingClientRect().right <= innerWidth)); await c.locator('.pg-row').first().scrollIntoViewIfNeeded(); await c.evaluate(() => document.querySelector('.pg-row').scrollIntoView()); await shot(c, 'celular');
t('celular: el menú empieza cerrado', !(await c.isVisible('#sidebar'))); await c.click('#mb-btn'); await c.waitForTimeout(300); await c.locator('.grp-row', { hasText: '5°A' }).click(); await c.waitForTimeout(300);
t('celular: el menú abre un salón y se cierra', !(await c.isVisible('#sidebar')) && await c.isVisible('#cls-list2')); await shot(c, 'celular-clases');
await c.click('#tab-btn-progress'); await c.waitForSelector('.pg-row'); await c.selectOption('[data-c=lesson]', { index: 4 });
await p.click('[data-v=eval]'); await go(4); await Promise.all([mark(p, 'Diego', 3), mark(c, 'Eva', 1)]); await saved(p); await saved(c);
await p.reload(); await p.waitForFunction(() => window._loadOK === true); await p.waitForTimeout(700);
await p.evaluate(() => pgOpen('g5', 'g5A', lessonsOf(state.grades.g5)[4].id)); await p.waitForSelector('.pg-row');
t('los dos registros simultáneos se conservan', await row(p, 'Diego').locator('.lv-p.on').count() === 1 && await row(p, 'Eva').locator('.lv-i.on').count() === 1);

// Sin conexión
await c.evaluate(() => window.__net(false)); await mark(c, 'Ana', 2);
t('sin conexión: queda en el equipo', await c.evaluate(() => Object.keys(localStorage).some((k) => k.startsWith('cd-prog-'))));
await c.waitForTimeout(1500); await c.reload(); await c.waitForFunction(() => window._loadOK === true); await c.waitForTimeout(700);
await c.evaluate(() => pgOpen('g5', 'g5A', lessonsOf(state.grades.g5)[4].id)); await c.waitForSelector('.pg-row'); await saved(c);
t('al volver la conexión se sube lo pendiente', await row(c, 'Ana').locator('.lv-e.on').count() === 1 && await c.evaluate(() => !Object.keys(localStorage).some((k) => k.startsWith('cd-prog-'))));

// Copia, vaciar y restaurar
await p.click('[data-v=list]'); [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-a=clear]')]); const copia = await dl.path();
t('vaciar deja el salón en cero', await p.locator('.pg-ed').count() === 0); await saved(p);
await p.setInputFiles('#pg-file', { name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"grades":{}}') }); await p.waitForTimeout(200); t('rechaza un archivo ajeno', await p.locator('.pg-ed').count() === 0);
await p.setInputFiles('#pg-file', { name: 'c.json', mimeType: 'application/json', buffer: readFileSync(copia) }); await p.waitForSelector('.pg-ed'); t('restaurar trae los 5', await p.locator('.pg-ed').count() === 5); await saved(p);
await p.evaluate(() => selectGroup('g5', 'g5B')); await p.click('#tab-btn-progress'); await p.waitForSelector('#pg-names'); t('otro salón está vacío', await p.locator('.pg-ed').count() === 0);

// Años académicos: los salones conservan su id, el progreso no se mezcla
await c.context().close(); await p.reload(); await p.waitForFunction(() => window._loadOK === true); await p.waitForTimeout(700); // una sola sesión: con dos, la app recarga la versión más nueva
await p.evaluate(() => CDAnios.go('2027-2028')); await p.evaluate(() => selectGroup('g5', 'g5A')); await p.click('#tab-btn-progress'); await p.waitForSelector('#pg-names');
t('año nuevo: el salón empieza sin estudiantes', await p.locator('.pg-ed').count() === 0);
await p.fill('#pg-names', 'Nuevo Z.'); await p.click('[data-a=add]'); await saved(p);
await p.evaluate(() => CDAnios.go('2026-2027')); await p.evaluate(() => selectGroup('g5', 'g5A')); await p.click('#tab-btn-progress'); await p.waitForSelector('.pg-row');
t('volver al año anterior: siguen los 5 y sus marcas', await p.locator('.pg-row').count() === 5 && !/Nuevo Z/.test(await p.textContent('#pg')) && await p.evaluate(() => /5/.test(document.querySelector('#pg [data-v=list]').textContent)));

// Inglés, tema claro, botones de entrada
await p.evaluate(() => { selectGroup('g5', 'g5A'); }); t('la lista de clases ofrece Evaluar', await p.locator('#cls-list2 button', { hasText: 'Evaluar' }).count() >= 1);
await p.locator('#cls-list2 button', { hasText: 'Evaluar' }).first().click(); await p.waitForSelector('.pg-row');
await p.evaluate(() => { setTheme('light'); I18N.set('en'); }); await p.waitForTimeout(400); t('inglés', /Proficient/.test(await p.textContent('#pg'))); await shot(p, 'claro');

// El administrador también usa sus salones; y con reglas sin publicar el aviso es claro
const a = await session('franksanlo@gmail.com'); await a.evaluate(() => { newLesson(state.grades.g1, { title: 'Ratón', period: 'P1' }); pgOpen('g1', 'g1A'); }); await a.waitForSelector('#pg-names'); t('cuenta administradora: puede registrar su progreso', true);
await putRules(RULES.replace(/match \/progreso[\s\S]*?\n    }\n/, '')); await a.evaluate(() => { selectGroup('g1', 'g1B'); }); await a.click('#tab-btn-progress'); await a.waitForSelector('[data-a=retry]');
t('sin reglas publicadas: explica qué falta', /publicar las reglas/.test(await a.textContent('#pg'))); await putRules(RULES);
await a.click('[data-a=retry]'); await a.waitForSelector('#pg-names'); t('reintentar funciona al publicarlas', true);
t('sin errores de JavaScript', !errors.length, errors);
console.log(`\n${ok} correctas, ${bad} con fallo`); await browser.close(); srv.close(); process.exit(bad ? 1 : 0);
