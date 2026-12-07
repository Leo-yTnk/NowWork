const assert = require('node:assert/strict');
const { createServer } = require('node:http');
const { readFile, mkdir, writeFile } = require('node:fs/promises');
const { extname, join } = require('node:path');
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
  entries: [
    { id: 'today', title: 'Exercício concluído', kind: 'task', status: 'done', completedAt: now },
    { id: 'yesterday', title: 'Lista concluída', kind: 'task', status: 'done', completedAt: '2026-12-06T16:00:00Z' },
    { id: 'pending', title: 'Leitura planejada', kind: 'task', status: 'active', plannedOn: '2026-12-07' },
  ],
};

const server = createServer(async (request, response) => {
  try {
    const path = new URL(request.url, 'http://localhost').pathname;
    if (!path.startsWith('/NowWork/')) throw Error();
    const file = join(process.cwd(), 'dist', path.slice('/NowWork/'.length) || 'index.html');
    const body = await readFile(file);
    response.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' });
    response.end(body);
  } catch {
    if (!response.headersSent) response.writeHead(404);
    response.end();
  }
});

async function start(browser, url, width, height, theme, reducedMotion = 'no-preference') {
  const page = await browser.newPage({ viewport: { width, height }, colorScheme: theme, reducedMotion, hasTouch: width < 600, timezoneId: 'America/Sao_Paulo' });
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

async function matrix(browser, url, evidence) {
  for (const [width, height] of viewports) for (const theme of ['light', 'dark']) {
    const { page, errors } = await start(browser, url, width, height, theme);
    const suffix = width + 'x' + height + '-' + theme;
    try {
      await noOverflow(page);
      await page.screenshot({ path: join(output, 'hoje-' + suffix + '.png') });
      await page.getByRole('link', { name: 'Matérias', exact: true }).click();
      await page.getByRole('heading', { name: 'Matérias', exact: true }).waitFor();
      await noOverflow(page);
      await page.screenshot({ path: join(output, 'materias-' + suffix + '.png') });
      assert.deepEqual(errors, []);
      evidence.push({ scenario: 'viewports', width, height, theme, result: 'pass' });
    } finally { await page.context().close(); }
  }
}

async function flows(browser, url, evidence) {
  const { page, errors } = await start(browser, url, 390, 844, 'light', 'reduce');
  const capture = page.getByRole('form', { name: 'Captura rápida de tarefas' });
  const title = capture.getByRole('textbox', { name: 'Título do registro' });
  await title.fill('   ');
  assert.equal(await capture.getByRole('button', { name: 'Adicionar' }).isDisabled(), true);
  assert.deepEqual(await page.locator('.nw-trend-stats .stat-value').allTextContents(), ['1', '2', '1', '20 min']);
  await title.fill('Leitura de teste');
  await capture.getByRole('button', { name: 'Prazo' }).click();
  await capture.getByLabel('Prazo', { exact: true }).fill('2026-12-07');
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
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const url = 'http://127.0.0.1:' + server.address().port + '/NowWork/';
  const evidence = [];
  const browser = await engines[engine].launch();
  const failures = [];
  try {
    for (const check of [flows, transition, accessibility, matrix]) {
      try { await check(browser, url, evidence); }
      catch (error) {
        failures.push(error);
        evidence.push({ scenario: check.name, result: 'fail', error: error.message });
        console.error(error);
      }
    }
  } finally {
    await writeFile(join(output, 'results.json'), JSON.stringify({ engine, version: browser.version(),
      checkedAt: new Date().toISOString(), commit: process.env.NW_HEAD_SHA, evidence }, null, 2));
    await browser.close();
  }
  if (failures.length) process.exitCode = 1;
}

run().catch((error) => { console.error(error); process.exitCode = 1; }).finally(() => server.close());
