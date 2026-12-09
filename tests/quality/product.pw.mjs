import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = [['Hoje', 'hoje'], ['Planejar', 'planejar/tarefas'], ['Matérias', 'materias'], ['Estudar', 'estudar/foco']];
const viewports = [[320,568],[375,667],[390,844],[430,932],[768,1024],[1024,768],[1280,720],[1440,900],[1920,1080]];
const nav = page => page.getByRole('navigation', { name: 'Navegação principal' });
const button = (page, name) => page.getByRole('button', { name, exact: true });

async function expectSaved(page, text) {
  await expect.poll(() => page.evaluate(name => new Promise(resolve => {
    const open = indexedDB.open('brisa-app');
    open.onerror = () => resolve(false);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction('snapshots');
      tx.oncomplete = () => db.close();
      const get = tx.objectStore('snapshots').getAll();
      get.onsuccess = () => resolve(JSON.stringify(get.result).includes(name));
      get.onerror = () => resolve(false);
    };
  }), text)).toBe(true);
}

for (const colorScheme of ['light', 'dark']) {
  test('UI-01 · navegação, reflow e screenshots · ' + colorScheme, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme });
    await page.clock.setFixedTime(new Date('2026-12-07T15:00:00Z'));
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
    });
    await page.goto('./#/hoje');
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);

    for (const [width, height] of viewports) {
      await page.setViewportSize({ width, height });
      for (const [name, route] of routes) {
        await nav(page).getByRole('link', { name, exact: true }).click();
        await expect(page).toHaveURL(new RegExp('#/' + route + '$'));
        await expect(nav(page).getByRole('link', { name, exact: true })).toHaveAttribute('aria-current', 'page');
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), route + ' em ' + width).toBeLessThanOrEqual(width);
        await page.screenshot({ path: info.outputPath(width + 'x' + height + '-' + route.replace('/', '-') + '.png'), animations: 'disabled' });
      }
    }
    expect(errors).toEqual([]);
  });
}

test('MT-07 · histórico e navegação por teclado', async ({ page }) => {
  await page.goto('./#/hoje');
  const planner = nav(page).getByRole('link', { name: 'Planejar', exact: true });
  await planner.focus();
  await expect(planner).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#\/planejar\/tarefas$/);
  await page.goBack();
  await expect(page).toHaveURL(/#\/hoje$/);
  await page.goForward();
  await page.reload();
  await expect(planner).toHaveAttribute('aria-current', 'page');
});

test('PL-01 e DT-05 · persistência de tarefa offline e reconexão', async ({ page, context }) => {
  await page.goto('./#/planejar/tarefas');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise(resolve => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
    }
  });
  await context.setOffline(true);
  const title = 'Tarefa sintética offline';
  await button(page, 'Nova tarefa').click();
  await page.getByLabel('Título', { exact: true }).fill(title);
  await button(page, 'Salvar registro').click();
  await expect(page.getByText(title, { exact: true })).toBeVisible();
  await expectSaved(page, title);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.getByText(title, { exact: true })).toBeVisible();
  await context.setOffline(false);
  await page.reload();
  await expect(page.getByText(title, { exact: true })).toHaveCount(1);
});

test('MT-01 e ET-03 · caderno e revisão de matéria sintética', async ({ page }) => {
  await page.goto('./#/materias');
  await button(page, 'Nova matéria').click();
  await page.getByLabel('Nome da matéria').fill('Matéria sintética');
  await button(page, 'Salvar matéria').click();
  const subject = page.getByRole('button', { name: /Matéria sintética.*pendência/ });
  if (await subject.isVisible()) await subject.click();
  await expect(page.getByLabel('Título da nova página')).toBeVisible();
  await page.getByLabel('Título da nova página').fill('Página sintética');
  await button(page, 'Nova página').click();
  await expect(page).toHaveURL(/\/caderno\/[^/]+$/);
  const editor = page.locator('.tiptap[contenteditable=true]');
  await editor.fill('Conteúdo sintético do caderno');
  await expect(editor).toHaveText('Conteúdo sintético do caderno');
  await expectSaved(page, 'Conteúdo sintético do caderno');
  await page.reload();
  await expect(editor).toHaveText('Conteúdo sintético do caderno');
  await page.goto(page.url().replace(/\/caderno\/[^/]+$/, '/revisao'));
  await button(page, 'Novo cartão').click();
  await page.getByLabel('Pergunta ou instrução').fill('Pergunta sintética');
  await page.getByLabel('Resposta ou referência para correção').fill('Resposta sintética');
  await button(page, 'Salvar cartão').click();
  await expect(page.getByRole('heading', { name: 'Pergunta sintética' })).toBeVisible();
  await expect(page.getByText('Resposta sintética', { exact: true })).toHaveCount(0);
  await button(page, 'Mostrar resposta').click();
  await expect(page.getByText('Resposta sintética', { exact: true })).toBeVisible();
});

test('UI-05 · axe WCAG A/AA nas quatro áreas', async ({ page }, info) => {
  for (const [, route] of routes) {
    await page.goto('./#/' + route);
    await expect(nav(page)).toBeVisible();
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    await info.attach('axe-' + route, { body: JSON.stringify(result), contentType: 'application/json' });
    expect.soft(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) })), route).toEqual([]);
  }
});
