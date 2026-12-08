const assert = require('node:assert/strict');
const { createServer } = require('node:http');
const { readFile, mkdir, readdir, writeFile } = require('node:fs/promises');
const { extname, join } = require('node:path');
const { gzipSync } = require('node:zlib');
const { chromium, firefox, webkit } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');

const engines = { chromium, firefox, webkit };
const engine = process.argv[2] || 'chromium';
const viewports = [[320, 568], [375, 667], [390, 844], [430, 932], [768, 1024], [1024, 768], [1280, 720], [1440, 900], [1920, 1080]];
const output = join(__dirname, 'evidence', engine);
const now = '2026-12-07T15:00:00Z';
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp',
  '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };
const fixture = {
  version: 2, profile: { name: 'Alex', theme: 'system' }, rewards: [],
  activity: [{ id: 'study', at: now, kind: 'focus', label: 'Estudo de teste', effectiveSeconds: 1200 }],
  subjects: [{ id: 'math', title: 'Matemática', icon: 'calculator', color: 'mint' },
    { id: 'long', title: 'Ciências ambientais e biodiversidade dos ecossistemas', icon: 'flask', color: 'blue' }],
  notes: [{ id: 'note', title: 'Página de teste', topic: 'Álgebra', subjectId: 'math', blocks: [], updatedAt: now,
    content: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Texto inicial', marks: [{ type: 'bold' }] }] }] } }],
  flashcards: [{ id: 'card', subjectId: 'math', topic: 'Álgebra', front: 'Quanto é 2 + 3?', back: 'Cinco', due: '2026-12-06', interval: 1 }],
  entries: [
    { id: 'today', title: 'Exercício concluído', kind: 'task', status: 'done', completedAt: now },
    { id: 'yesterday', title: 'Lista concluída', kind: 'task', status: 'done', completedAt: '2026-12-06T16:00:00Z' },
    { id: 'pending', title: 'Leitura planejada', kind: 'task', status: 'active', plannedOn: '2026-12-07' },
  ],
};

const serve = (directory) => createServer(async (request, response) => {
  try {
    const path = new URL(request.url, 'http://localhost').pathname;
    if (!path.startsWith('/NowWork/')) throw Error();
    const file = join(directory, path.slice('/NowWork/'.length) || 'index.html');
    const body = await readFile(file);
    response.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' });
    response.end(body);
  } catch {
    if (!response.headersSent) response.writeHead(404);
    response.end();
  }
});
const candidate = serve('dist');
const baseline = serve('baseline/dist');
async function listen(server) {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return 'http://127.0.0.1:' + server.address().port + '/NowWork/';
}

async function start(browser, url, width, height, theme, reducedMotion = 'no-preference') {
  const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme, reducedMotion, hasTouch: width < 600, timezoneId: 'America/Sao_Paulo' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.clock.setFixedTime(new Date(now));
  await page.addInitScript((data) => {
    if (!localStorage.getItem('brisa-fallback-v1')) localStorage.setItem('brisa-fallback-v1', JSON.stringify(data));
  }, fixture);
  await page.goto(url);
  await page.locator('.nw-welcome').waitFor();
  return { page, errors };
}

async function noOverflow(page) {
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
}

async function matrix(browser, url, evidence, baselineUrl) {
  for (const [width, height] of viewports) for (const theme of ['light', 'dark']) {
    const suffix = width + 'x' + height + '-' + theme;
    for (const [build, address] of [['baseline', baselineUrl], ['candidate', url]]) {
      const { page, errors } = await start(browser, address, width, height, theme, 'reduce');
      try {
        if (build === 'candidate') await noOverflow(page);
        await page.screenshot({ path: join(output, build, 'hoje-' + suffix + '.png'), fullPage: true });
        await page.getByRole('link', { name: 'Matérias', exact: true }).click();
        await page.getByRole('heading', { name: 'Matérias', exact: true }).waitFor();
        if (build === 'candidate') await noOverflow(page);
        await page.screenshot({ path: join(output, build, 'materias-' + suffix + '.png') });
        assert.deepEqual(errors, []);
        evidence.push({ scenario: 'viewports', build, width, height, theme, result: 'pass' });
      } finally { await page.context().close(); }
    }
  }
}

async function stitching(browser, url, evidence) {
  const { page } = await start(browser, url, 390, 844, 'dark');
  const observed = await page.evaluate(async () => {
    const nav = document.querySelector('.workspace-primary [href="#/hoje"]');
    location.hash = '#/planejar/agenda';
    while (document.querySelector('.nw-welcome')) await new Promise(requestAnimationFrame);
    nav.click();
    const result = [];
    const stop = performance.now() + 400;
    while (performance.now() < stop) {
      await new Promise(requestAnimationFrame);
      const card = document.querySelector('.today-checklist');
      if (!card) continue;
      const stitch = getComputedStyle(card, '::after');
      result.push([stitch.borderTopWidth, stitch.borderTopStyle, stitch.borderTopColor, stitch.borderTopLeftRadius,
        getComputedStyle(card.parentElement).opacity, getComputedStyle(card.parentElement).filter]);
    }
    return result;
  });
  assert.ok(observed.length >= 2);
  assert.ok(observed[0][1] === 'dashed' && parseFloat(observed[0][0]) > 0);
  for (const frame of observed) assert.deepEqual(frame, observed[0]);
  assert.deepEqual(observed[0].slice(-2), ['1', 'none']);
  await writeFile(join(output, 'stitch.json'), JSON.stringify(observed, null, 2));
  await page.context().close();
  evidence.push({ scenario: 'stitch first frame and after settle', result: 'pass' });
}

const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
async function performanceChecks(browser, url, evidence, baselineUrl) {
  if (engine !== 'chromium') return;
  async function sample(address, width, height) {
    const context = await browser.newContext({ viewport: { width, height }, serviceWorkers: 'block' });
    try {
      const page = await context.newPage();
      const client = await context.newCDPSession(page);
      await client.send('Emulation.setCPUThrottlingRate', { rate: 2 });
      await page.goto(address);
      const cold = await page.evaluate(() => performance.getEntriesByType('navigation')[0].loadEventEnd);
      await page.reload();
      const warm = await page.evaluate(() => performance.getEntriesByType('navigation')[0].loadEventEnd);
      assert.ok(cold > 0 && warm > 0);
      return { cold, warm };
    } finally { await context.close(); }
  }
  const results = [];
  for (const [width, height] of [[390, 844], [1440, 900]]) {
    const samples = { baseline: [], candidate: [] };
    for (let count = 0; count < 5; count++) {
      samples.baseline.push(await sample(baselineUrl, width, height));
      samples.candidate.push(await sample(url, width, height));
    }
    for (const metric of ['cold', 'warm']) {
      const from = median(samples.baseline.map((run) => run[metric]));
      const to = median(samples.candidate.map((run) => run[metric]));
      results.push({ width, height, metric, from, to, samples, blocked: to - from > 100 && to / from > 1.1 });
    }
  }
  async function jsSize(directory) {
    const entry = await readFile(join(directory, 'index.html'), 'utf8');
    const scripts = [...entry.matchAll(/(?:src|href)="\.\/(assets\/[^"]+\.js)"/g)].map(([, script]) => script);
    assert.ok(scripts.length > 0);
    const assets = await readdir(join(directory, 'assets'));
    const files = await Promise.all([...new Set(scripts)].map((file) => readFile(join(directory, file))));
    return { bytes: files.reduce((sum, file) => sum + gzipSync(file).length, 0), assets: assets.length };
  }
  const [from, to] = await Promise.all([jsSize('baseline/dist'), jsSize('dist')]);
  await writeFile(join(output, 'performance.json'), JSON.stringify({ results, gzip: { from, to } }, null, 2));
  assert.ok(results.every(({ blocked }) => !blocked), 'orçamento de carregamento excedido');
  assert.ok(to.bytes - from.bytes <= 20 * 1024 || to.bytes / from.bytes <= 1.05, 'orçamento de bundle excedido');
  evidence.push({ scenario: 'cold/warm load and initial JS bundle, CPU 2x', result: 'pass' });
}

async function flows(browser, url, evidence) {
  const { page, errors } = await start(browser, url, 390, 844, 'light', 'reduce');
  const capture = page.getByRole('form', { name: 'Captura rápida de tarefas' });
  const title = capture.getByRole('textbox', { name: 'Título do registro' });
  await title.fill('   ');
  assert.equal(await capture.getByRole('button', { name: 'Adicionar' }).isDisabled(), true);
  assert.deepEqual(await page.locator('.nw-trend-stats .stat-value').allTextContents(), ['1', '2', '1', '20 min']);
  await title.fill('Leitura de teste');
  await capture.getByRole('button', { name: 'Definir prazo' }).click();
  await capture.getByLabel('Prazo', { exact: true }).fill('2026-12-07');
  assert.equal(await capture.locator('.ds-select-icon-only .ds-select-value').count(), 4);
  assert.equal(await capture.locator('.ds-select-icon-only .ds-select-value:visible').count(), 0);
  if (engine === 'chromium') {
    const classification = capture.getByRole('combobox', { name: 'Classificação' });
    await classification.tap();
    await page.getByRole('option', { name: 'Ideia', exact: true }).tap();
    await capture.getByText(/Ideia · 07\/12\/2026/).waitFor();
    await classification.tap();
    await page.getByRole('option', { name: 'Tarefa', exact: true }).tap();
  }
  const subject = capture.getByRole('combobox', { name: 'Matéria' });
  await subject.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('option', { name: 'Matemática' }).waitFor();
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.activeElement?.getAttribute('aria-label') === 'Matéria');
  for (const [name, value] of [['Matéria', 'Matemática'], ['Importância', 'Alta'], ['Duração estimada', '45 min']]) {
    await capture.getByRole('combobox', { name }).click();
    await page.getByRole('option', { name: value, exact: true }).click();
  }
  await title.press('Enter');
  await page.getByText('Registro salvo.', { exact: true }).waitFor();
  await page.reload();
  await page.getByRole('link', { name: 'Planejar', exact: true }).click();
  await page.getByRole('heading', { name: 'Leitura de teste', exact: true }).waitFor();
  assert.equal(await page.getByRole('heading', { name: 'Leitura de teste', exact: true }).count(), 1);
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('brisa-fallback-v1')).entries.find(({ title }) => title === 'Leitura de teste'));
  assert.equal(stored.subjectId, 'math');
  assert.equal(stored.importance, 3);
  assert.equal(stored.minutes, 45);
  assert.equal(stored.dueAt.slice(0, 10), '2026-12-08');
  await page.getByRole('link', { name: 'Agenda', exact: true }).click();
  await page.getByRole('button', { name: 'Janelas e margem' }).click();
  await page.getByRole('combobox', { name: 'Dia da semana' }).waitFor();
  await page.getByRole('link', { name: 'Caixa de entrada', exact: true }).click();
  await page.getByRole('combobox', { name: 'Mostrar' }).waitFor();
  await page.getByRole('link', { name: 'Estudar', exact: true }).click();
  await page.getByRole('combobox', { name: 'Disposição agora (opcional)' }).waitFor();
  await page.getByRole('link', { name: 'Matérias', exact: true }).click();
  await page.getByRole('button', { name: /Matemática/ }).click();
  await page.getByRole('heading', { name: 'Matemática', exact: true }).waitFor();
  assert.equal(await page.locator('[data-sharing]').count(), 0);
  assert.deepEqual(errors, []);
  evidence.push({ scenario: 'quick entry, reload, keyboard, shared controls, reduced motion', result: 'pass' });
  await page.context().close();
}

async function editorAndOffline(browser, url, evidence) {
  const { page, errors } = await start(browser, url, 1440, 900, 'light', 'reduce');
  try {
    await page.goto(url + '#/materias/math/caderno');
    await page.getByRole('combobox', { name: 'Tópico' }).click();
    await page.getByRole('option', { name: 'Álgebra' }).click();
    await page.getByRole('link', { name: /Página de teste/ }).click();
    const editor = page.getByRole('textbox', { name: 'Conteúdo da página' });
    await editor.locator('strong').filter({ hasText: 'Texto inicial' }).waitFor();
    await editor.press('End');
    await editor.press('Enter');
    await page.keyboard.insertText('A');
    await page.waitForFunction(() => JSON.parse(localStorage.getItem('brisa-fallback-v1')).notes
      .some((note) => note.id === 'note' && JSON.stringify(note.content).includes('"text":"A"')));
    await page.reload();
    await editor.getByText('A', { exact: true }).waitFor();
    assert.equal(await editor.locator('strong').first().textContent(), 'Texto inicial');
    await page.goto(url + '#/materias/math/revisao');
    await page.getByRole('combobox', { name: 'Revisar por tópico' }).click();
    await page.getByRole('option', { name: 'Álgebra' }).click();
    await page.getByRole('button', { name: 'Mostrar resposta' }).click();
    await page.getByText('Cinco', { exact: true }).waitFor();
    if (engine === 'chromium') {
      await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
      await page.context().setOffline(true);
      await page.goto(url + '#/hoje');
      await page.reload();
      const capture = page.getByRole('form', { name: 'Captura rápida de tarefas' });
      await capture.getByRole('textbox', { name: 'Título do registro' }).fill('Tarefa offline');
      await capture.getByRole('button', { name: 'Adicionar' }).click();
      await page.getByText('Registro salvo.', { exact: true }).waitFor();
      await page.reload();
      await page.getByRole('link', { name: 'Planejar', exact: true }).click();
      await page.getByRole('heading', { name: 'Tarefa offline', exact: true }).waitFor();
      await page.context().setOffline(false);
    }
    assert.deepEqual(errors, []);
    evidence.push({ scenario: 'notebook formatting round-trip, topic filters, review and offline in Chromium', result: 'pass' });
  } finally { await page.context().close(); }
}

async function transition(browser, url, evidence) {
  const { page, errors } = await start(browser, url, 1440, 900, 'dark');
  await page.getByRole('link', { name: 'Matérias', exact: true }).click();
  await page.getByRole('button', { name: /Matemática/ }).waitFor();
  const frames = await page.evaluate(async () => {
    const id = 'math';
    const capture = () => {
      const nodes = [...document.querySelectorAll('[data-shared-subject="' + id + '"]')];
      return { count: nodes.length, moving: nodes.filter((node) => node.hasAttribute('data-sharing')).map((node) => node.dataset.sharedPart),
        positions: nodes.map((node) => { const box = node.getBoundingClientRect(); return [box.left, box.top]; }) };
    };
    const source = capture();
    document.querySelector('[data-shared-subject="math"]').closest('button').click();
    let sawDestination = false;
    let reversed = false;
    const samples = [source];
    const start = performance.now();
    while (performance.now() - start < 700) {
      await new Promise(requestAnimationFrame);
      const sample = capture();
      samples.push(sample);
      if (!reversed && sample.moving.length === 2) sawDestination = true;
      if (sawDestination && !reversed) {
        reversed = true;
        history.back();
      }
    }
    return samples;
  });
  assert.ok(frames.filter(({ moving }) => moving.length === 2).length >= 2, 'as duas partes devem percorrer a transição');
  assert.ok(frames.every(({ count }) => count === 2), 'uma instância de cada parte por quadro');
  await page.getByRole('heading', { name: 'Matérias', exact: true }).waitFor();
  await page.getByRole('button', { name: /Ciências ambientais/ }).click();
  await page.getByRole('heading', { name: /Ciências ambientais/ }).waitFor();
  await noOverflow(page);
  assert.deepEqual(errors, []);
  await writeFile(join(output, 'transitions.json'), JSON.stringify(frames, null, 2));
  evidence.push({ scenario: 'two shared parts, interruption, history, long title', result: 'pass' });
  await page.context().close();
}

async function accessibility(browser, url, evidence) {
  for (const theme of ['light', 'dark']) {
    const { page } = await start(browser, url, 390, 844, theme, 'reduce');
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    await writeFile(join(output, 'accessibility-' + theme + '.json'), JSON.stringify(results, null, 2));
    assert.deepEqual(results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })), []);
    evidence.push({ scenario: 'axe', theme, result: 'pass' });
    await page.context().close();
  }
}

async function run() {
  await mkdir(output, { recursive: true });
  const [url, baselineUrl] = await Promise.all([listen(candidate), listen(baseline)]);
  const evidence = [];
  const browser = await engines[engine].launch();
  const failures = [];
  try {
    for (const check of [flows, editorAndOffline, transition, stitching, accessibility, performanceChecks, matrix]) {
      if (check === performanceChecks && engine !== 'chromium') continue;
      try {
        await check(browser, url, evidence, baselineUrl);
        console.log('PASS', check.name);
      }
      catch (error) {
        failures.push(error);
        evidence.push({ scenario: check.name, result: 'fail', error: error.message });
        console.error(error);
      }
    }
  } finally {
    await writeFile(join(output, 'results.json'), JSON.stringify({ engine, version: browser.version(),
      checkedAt: new Date().toISOString(), commit: process.env.NW_HEAD_SHA, baseline: process.env.NW_BASE_SHA, evidence }, null, 2));
    await browser.close();
  }
  if (failures.length) process.exitCode = 1;
}

run().catch((error) => { console.error(error); process.exitCode = 1; })
  .finally(() => { candidate.close(); baseline.close(); });
