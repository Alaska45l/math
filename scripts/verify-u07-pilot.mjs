import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createReadStream, existsSync } from 'node:fs';
import { realpath, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, extname, isAbsolute, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Run with: node scripts/verify-u07-pilot.mjs
// Requires Playwright and Chromium. To reuse a Playwright installation elsewhere:
// PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs node scripts/verify-u07-pilot.mjs
// Optionally set CHROMIUM_PATH to an installed Chromium binary.
const root = await realpath(resolve(dirname(fileURLToPath(import.meta.url)), '..'));
const playwrightModule = process.env.PLAYWRIGHT_MODULE
  ? pathToFileURL(resolve(process.env.PLAYWRIGHT_MODULE)).href
  : 'playwright';
const { chromium } = await import(playwrightModule).catch((err) => {
  if (err.code !== 'ERR_MODULE_NOT_FOUND') throw err;
  throw new Error('Playwright no está disponible. Instalalo o indicá PLAYWRIGHT_MODULE.', { cause: err });
});
const executablePath = process.env.CHROMIUM_PATH
  || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const anchors = [
  'mcm-con-dominio',
  'signos-y-equivalencia',
  'limite-local',
  'asintota-por-division',
  'comparar-con-raices',
  'imagen-con-restriccion',
];
const expectedIds = anchors.flatMap((_, index) =>
  [1, 2, 3].map((q) => 'ri-sec' + (index + 1) + '-q' + q));
const pageFile = '/racionales-irracionales.html';
const progressKey = 'racionales-irracionales:progreso:v1';
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
};

const server = createServer(async (req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (urlPath.split('/').some((part) => part.startsWith('.'))) throw new Error('Ruta no pública');
    const file = await realpath(resolve(root, '.' + urlPath));
    const fromRoot = relative(root, file);
    if (fromRoot.startsWith('..') || isAbsolute(fromRoot) || !(await stat(file)).isFile()) {
      throw new Error('Ruta fuera del sitio');
    }
    res.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' });
    const stream = createReadStream(file);
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
server.listen({ host: '127.0.0.1', port: 0 });
await once(server, 'listening');

let browser;
try {
  browser = await chromium.launch({ executablePath, headless: true });
  const base = 'http://127.0.0.1:' + server.address().port + pageFile;

  for (const width of [375, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    try {
      const page = await context.newPage();
      page.setDefaultTimeout(4000);
      const errors = [];
      page.on('pageerror', (err) => errors.push(err.message));
      const openBoard = async (i) => {
        const anchor = anchors[i];
        const selector = '#sec-' + (i + 1) + '.is-active #' + anchor;
        await page.goto(base + '#' + anchor, { waitUntil: 'domcontentloaded' });
        await page.locator(selector).waitFor({ state: 'visible' });
        return page.locator('#sec-' + (i + 1));
      };
      await openBoard(0);

      assert.equal(await page.locator('[data-check]').count(), 6, width + 'px: mounts de chequeos');
      await page.waitForFunction((size) => document.querySelectorAll('[data-check-id]').length === size, expectedIds.length);
      const checkIds = await page.locator('[data-check-id]').evaluateAll(
        (nodes) => nodes.map((node) => node.getAttribute('data-check-id'))
      );
      assert.deepEqual(checkIds.sort(), [...expectedIds].sort(), width + 'px: IDs de chequeos');
      assert.equal(await page.locator('[data-widget]').count(), 4, width + 'px: mounts de widgets');
      await page.waitForFunction(() => [...document.querySelectorAll('[data-widget]')]
        .every((node) => node.querySelector('svg')));
      assert.equal(await page.locator('[data-ri-formula]').count(), 3, width + 'px: mounts de fórmulas');
      await page.waitForFunction(() => [...document.querySelectorAll('[data-ri-formula]')]
        .every((node) => node.textContent.trim().length > 0));

      const allIds = await page.locator('[id]').evaluateAll((nodes) => nodes.map((node) => node.id));
      assert.deepEqual(allIds.filter((id, i) => allIds.indexOf(id) !== i), [], width + 'px: IDs DOM duplicados');

      for (const [i, anchor] of anchors.entries()) {
        const board = await openBoard(i);
        const layout = await board.evaluate(async (node) => {
          await document.fonts.ready;
          const doc = document.documentElement;
          const blocks = [...node.querySelectorAll('.lesson')].filter((el) => el.getClientRects().length);
          const mathAndTables = [...node.querySelectorAll('.lesson math[display="block"], .lesson table')]
            .filter((el) => el.getClientRects().length);
          const spills = [];
          let scrollable = 0;
          for (const el of mathAndTables) {
            const group = el.closest('.ri-table-wrap');
            const label = el.tagName.toLowerCase() + ' ' + el.textContent.trim().slice(0, 45);
            const viewportRight = group?.getBoundingClientRect().right ?? doc.clientWidth;
            const contentWidth = Math.max(el.getBoundingClientRect().width, el.scrollWidth);
            const spillsWrapper = group
              ? contentWidth > group.clientWidth + 1 || el.getBoundingClientRect().right > viewportRight + 1
              : el.getBoundingClientRect().right > viewportRight + 1;
            if (spillsWrapper) {
              if (group && /^(auto|scroll)$/.test(getComputedStyle(group).overflowX)
                  && group.scrollWidth > group.clientWidth + 1) {
                scrollable += 1;
              } else {
                spills.push(label);
              }
            }
          }
          return {
            visibleBlocks: blocks.length,
            spills,
            scrollable,
            documentOverflow: doc.scrollWidth - doc.clientWidth,
            lessonOverflow: blocks.map((el) => Math.max(
              el.scrollWidth - el.clientWidth, el.getBoundingClientRect().right - doc.clientWidth
            )),
          };
        });
        const label = width + 'px #' + anchor;
        assert.ok(layout.visibleBlocks > 0, label + ': sin contenido de estudio visible');
        assert.ok(layout.documentOverflow <= 1, label + ': documento excede ancho en ' + layout.documentOverflow + 'px');
        assert.ok(layout.lessonOverflow.every((n) => n <= 1), label + ': contenido excede ancho: ' + layout.lessonOverflow);

        assert.deepEqual(layout.spills, [], label + ': fórmulas o tablas recortadas por fuera de zona desplazable');
        if (layout.scrollable) console.log(label + ': ' + layout.scrollable + ' fórmulas/tablas con desplazamiento local, sin desborde de página.');

        if (i === 3 || i === 4) {
          const isRadical = i === 4;
          const widget = board.locator(isRadical
            ? '[data-widget="ecuaciones-irracionales"]'
            : '[data-widget="explorador-asintotas"]');
          await widget.getByRole('button', { name: isRadical ? /^Solo x = 2/ : /^y = 3\/2/ }).click();
          await widget.getByRole('button', { name: 'Comprobar en el pizarrón' }).click();
          const feedback = widget.locator('.ri-predict-feedback');
          await feedback.waitFor({ state: 'visible' });
          assert.match(await feedback.textContent(), isRadical ? /¡Bien anticipado!.*x = 2/ : /¡Bien anticipado!.*y = 3\/2/);
          if (isRadical) {
            await widget.getByRole('button', { name: /^Modo 2/ }).click();
            const tramosB = widget.getByRole('button', { name: /^Tramos B \(−1\/x y √x − 3\)/ });
            await tramosB.click();
            assert.match(await tramosB.getAttribute('class'), /\bis-active\b/);
          }
        }

        const boxes = board.locator('.ri-worked-fading');
        if (i === 0 || i === 4) assert.equal(await boxes.count(), 1, label + ': secuencia gradual ausente');
        for (const box of await boxes.all()) {
          const visiblePanels = box.locator('[data-fade-panel]:visible');
          assert.equal(await visiblePanels.count(), 1, label + ': paneles graduales iniciales');
          const buttons = box.locator('[data-fade-btn]');
          assert.equal(await buttons.count(), 4, label + ': controles de niveles');
          for (const button of await buttons.all()) {
            const level = await button.getAttribute('data-fade-btn');
            await button.click();
            assert.equal(await visiblePanels.count(), 1, label + ': paneles visibles para nivel ' + level);
            assert.equal(await visiblePanels.getAttribute('data-fade-panel'), level, label + ': panel seleccionado');
          }
        }
      }

      const board = await openBoard(0);
      const solution = board.locator('.lesson details').first();
      const summary = solution.locator('summary');
      assert.equal(await solution.evaluate((node) => node.open), false, width + 'px: solución inicialmente visible');
      await summary.focus();
      await page.keyboard.press('Enter');
      await page.waitForFunction(() => document.activeElement?.parentElement?.open === true);

      const response = page.locator('[data-check-id="ri-sec1-q1"]');
      const input = response.locator('.pr-check-input');
      await input.fill('(x - 3)/x');
      await input.press('Enter');
      await page.locator('[data-check-id="ri-sec1-q1"].is-independent').waitFor({ state: 'visible' });
      const saved = () => page.evaluate((key) => JSON.parse(localStorage.getItem(key))?.['ri-sec1-q1'], progressKey);
      assert.equal(await saved(), 'independent', width + 'px: progreso tras respuesta');
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.locator('[data-check-id="ri-sec1-q1"].is-independent').waitFor({ state: 'visible' });
      assert.equal(await saved(), 'independent', width + 'px: progreso restaurado');
      assert.deepEqual(errors, [], width + 'px: errores JavaScript no capturados');
      console.log('OK U07 a ' + width + 'px: navegación, integraciones, revisión gradual, teclado y persistencia.');
    } finally {
      await context.close();
    }
  }
} finally {
  try {
    await browser?.close();
  } finally {
    await new Promise((done) => server.close(done));
  }
}
