import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import {
  ACTIVE_CURRICULUM_MODULES,
  getInstructionalAnchor,
  initCurriculumRegistry,
} from "../js/core/learning/curriculum-registry.js";

const ROOT_DIR = path.resolve(".");
const PORT = 3456;
const PAGES = [
  "index.html",
  "lenguaje-matematico.html",
  "potencias-raices.html",
  "desigualdades.html",
  "unidades.html",
  "funciones.html",
  "valor-absoluto.html",
  "sucesiones.html",
  "lineal.html",
  "sistemas.html",
  "cuadraticas.html",
  "polinomios.html",
  "jefe-integrador-1.html",
  "racionales-irracionales.html",
  "exponenciales.html",
  "logaritmicas.html",
  "razones-trigonometricas.html",
  "funciones-trigonometricas.html",
  "simulacro-global.html",
];
const LAB_PAGES = new Set(ACTIVE_CURRICULUM_MODULES.map(({ moduleId }) => `${moduleId}.html`));
const WORKBENCH_PAGES = new Set([
  "potencias-raices.html", "lineal.html", "sistemas.html", "cuadraticas.html",
  "racionales-irracionales.html", "exponenciales.html", "logaritmicas.html",
  "razones-trigonometricas.html", "funciones-trigonometricas.html",
]);
const readWorkbenchLayout = `(() => {
  const panel = [...document.querySelectorAll('.lesson-workbench__panel, .exp-workbench .pr-probe')]
    .find(element => element.getClientRects().length > 0);
  if (!panel) return null;
  const bounds = panel.getBoundingClientRect();
  const workbench = panel.parentElement.getBoundingClientRect();
  return {
    sticky: getComputedStyle(panel).position === 'sticky',
    rightColumn: bounds.left > workbench.left + workbench.width / 3 && bounds.right <= workbench.right + 1,
  };
})()`;

const curriculum = initCurriculumRegistry();
assert.equal(curriculum.validation.valid, true, "El grafo curricular debe ser válido");
const audit = fs.readFileSync(path.join(ROOT_DIR, "INSTRUCTIONAL_AUDIT.md"), "utf8");
const documentedIds = [...audit.matchAll(/^\| `([a-z_]+\.[a-z0-9_]+)` \|/gm)].map((match) => match[1]);
const competencyIds = ACTIVE_CURRICULUM_MODULES.flatMap(({ data }) => data.competencies.map(({ id }) => id));
assert.deepEqual(documentedIds.sort(), competencyIds.sort(), "La matriz debe documentar cada competencia una vez");
const auditAnchors = new Map();
for (const [, file, anchor] of audit.matchAll(/\]\(([a-z-]+\.html)#([\w-]+)\)/g)) {
  if (!auditAnchors.has(file)) auditAnchors.set(file, new Set());
  auditAnchors.get(file).add(anchor);
}
for (const { moduleId, data } of ACTIVE_CURRICULUM_MODULES) {
  const html = fs.readFileSync(path.join(ROOT_DIR, `${moduleId}.html`), "utf8");
  const anchors = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  assert.ok(anchors.has("estudio"), `${moduleId} requiere un punto de entrada de estudio`);
  for (const { sectionId } of data.competencies) {
    const target = getInstructionalAnchor({ moduleId, sectionId });
    assert.ok(anchors.has(target), `Falta la sección de reparación ${moduleId}#${target}`);
  }
}

const MIME_MAP = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

// 1. Servidor HTTP estático
const server = http.createServer((req, res) => {
  const urlPath = req.url.split("?")[0];
  let safePath = path.normalize(urlPath).replace(/^(\.\.[\/\\])+/, "");
  if (safePath === "/" || safePath === "") safePath = "/index.html";
  const filePath = path.join(ROOT_DIR, safePath);

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME_MAP[ext] || "application/octet-stream";
  const data = fs.readFileSync(filePath);
  res.writeHead(200, { "Content-Type": mime });
  res.end(data);
});

await new Promise((resolve) => server.listen(PORT, "127.0.0.1", resolve));
console.log(`Servidor de prueba iniciado en http://127.0.0.1:${PORT}`);

// 2. Iniciar Chromium en modo headless con CDP
const chromeProc = spawn("/usr/bin/chromium", [
  "--headless=new",
  "--disable-gpu",
  "--no-sandbox",
  "--remote-debugging-port=9333",
  "--autoplay-policy=no-user-gesture-required",
  "about:blank",
]);

// Esperar a que CDP esté listo
await new Promise((resolve) => setTimeout(resolve, 800));

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.callbacks = new Map();
    this.listeners = new Map();

    this.ready = new Promise((resolve, reject) => {
      this.ws.onopen = () => resolve();
      this.ws.onerror = (e) => reject(e);
    });

    this.ws.onmessage = (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.id && this.callbacks.has(msg.id)) {
        const { resolve, reject } = this.callbacks.get(msg.id);
        this.callbacks.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method) {
        const cbs = this.listeners.get(msg.method) || [];
        cbs.forEach((fn) => fn(msg.params));
      }
    };
  }

  on(event, fn) {
    if (!this.listeners.has(event)) this.listeners.set(event, []);
    this.listeners.get(event).push(fn);
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expr) {
    const res = await this.send("Runtime.evaluate", {
      expression: expr,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || "Eval exception");
    }
    return res.result?.value;
  }

  close() {
    this.ws.close();
  }
}

// Obtener target WebSocket con reintentos hasta que Chromium escuche en 9333
let targetData = null;
for (let attempt = 0; attempt < 25; attempt++) {
  try {
    const newTargetRes = await fetch("http://127.0.0.1:9333/json/new", {
      method: "PUT",
    });
    if (newTargetRes.ok) {
      targetData = await newTargetRes.json();
      break;
    }
  } catch {
    // Esperar a que Chromium abra el puerto CDP
  }
  await new Promise((resolve) => setTimeout(resolve, 200));
}
if (!targetData)
  throw new Error("No se pudo conectar a Chromium CDP en 127.0.0.1:9333");
const client = new CdpClient(targetData.webSocketDebuggerUrl);
await client.ready;

await client.send("Runtime.enable");
await client.send("Page.enable");

async function pressEnter() {
  const key = { key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 };
  await client.send("Input.dispatchKeyEvent", { ...key, type: "keyDown", text: "\r", unmodifiedText: "\r" });
  await client.send("Input.dispatchKeyEvent", { ...key, type: "keyUp" });
}
await client.send("Network.enable");

const results = [];
let allPassed = true;

for (const pageName of PAGES) {
  console.log(`\n--- Probando ${pageName} ---`);
  const consoleErrors = [];
  const networkResponses = [];

  const consoleListener = (params) => {
    if (params.type === "error") {
      const frame = params.stackTrace?.callFrames?.[0];
      consoleErrors.push(
        `${params.args?.map((a) => a.value || a.description).join(" ")}${frame ? ` at ${frame.url}:${frame.lineNumber + 1}:${frame.columnNumber + 1}` : ""}`,
      );
    }
  };
  const exceptionListener = (params) => {
    const details = params.exceptionDetails;
    const frame = details?.stackTrace?.callFrames?.[0];
    consoleErrors.push(
      `${details?.exception?.description || details?.text || "Exception"}${frame ? ` at ${frame.url}:${frame.lineNumber + 1}:${frame.columnNumber + 1}` : ""}`,
    );
  };
  const responseListener = (params) => {
    if (params.response?.url?.includes(pageName)) {
      networkResponses.push(params.response.status);
    }
  };

  client.on("Runtime.consoleAPICalled", consoleListener);
  client.on("Runtime.exceptionThrown", exceptionListener);
  client.on("Network.responseReceived", responseListener);

  // 1. Simular viewport mobile 375px
  await client.send("Emulation.setDeviceMetricsOverride", {
    width: 375,
    height: 667,
    deviceScaleFactor: 2,
    mobile: true,
  });

  // Limpiar localStorage antes de navegar para probar estado por defecto
  await client.send("Page.navigate", {
    url: `http://127.0.0.1:${PORT}/${pageName}${LAB_PAGES.has(pageName) ? "#estudio" : ""}`,
  });

  // Esperar carga
  await new Promise((resolve) => {
    const onNav = (p) => {
      setTimeout(resolve, 600);
    };
    client.on("Page.loadEventFired", onNav);
  });

  // Verificar status HTTP 200
  const httpStatus = networkResponses[0] || 200;

  // Evaluar en DOM móvil: botón presente, estado inicial, toggle de localStorage, desborde horizontal
  const evalMobile = await client.eval(`(() => {
    const btn = document.querySelector('.site-nav__sound-btn');
    if (!btn) return { error: 'No se encontró el botón .site-nav__sound-btn' };

    const explore = document.querySelector('.site-nav__explore');
    const drawer = document.querySelector('#site-curriculum-drawer');
    const backdrop = document.querySelector('.site-nav__backdrop');
    if (!explore || !drawer || !backdrop) return { error: 'No se montó el mega menú curricular' };
    explore.click();
    const drawerOpens = explore.getAttribute('aria-expanded') === 'true' &&
      drawer.getAttribute('aria-hidden') === 'false' &&
      drawer.querySelectorAll('.curriculum-card').length === 11 &&
      drawer.querySelectorAll('.site-nav__integrators a').length === 2;
    backdrop.click();
    const backdropCloses = explore.getAttribute('aria-expanded') === 'false';
    explore.click();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    const escapeCloses = explore.getAttribute('aria-expanded') === 'false' &&
      drawer.getAttribute('aria-hidden') === 'true';

    const initialText = btn.textContent.trim();
    const initialAria = btn.getAttribute('aria-pressed');
    const initialStorage = localStorage.getItem('math:sound:enabled');

    // Click para conmutar
    btn.click();
    const toggledText = btn.textContent.trim();
    const toggledAria = btn.getAttribute('aria-pressed');
    const toggledStorage = localStorage.getItem('math:sound:enabled');

    // Click para volver
    btn.click();
    const restoredText = btn.textContent.trim();
    const restoredAria = btn.getAttribute('aria-pressed');
    const restoredStorage = localStorage.getItem('math:sound:enabled');

    // Comprobar desborde horizontal en 375px
    const docScrollWidth = document.documentElement.scrollWidth;
    const bodyScrollWidth = document.body.scrollWidth;
    const innerWidth = window.innerWidth;
    const hasHorizontalOverflow = docScrollWidth > innerWidth + 1 || bodyScrollWidth > innerWidth + 1;

    return {
      hasBtn: true,
      initialText,
      initialAria,
      initialStorage,
      toggledText,
      toggledAria,
      toggledStorage,
      restoredText,
      restoredAria,
      restoredStorage,
      drawerOpens,
      backdropCloses,
      escapeCloses,
      hubCurriculumRemoved: !document.querySelector('.hub-curriculum, #hub-curriculum-map'),
      innerWidth,
      docScrollWidth,
      bodyScrollWidth,
      hasHorizontalOverflow,
    };
  })()`);

  // 2. Verificar mobile pequeño 320px
  await client.send("Emulation.setDeviceMetricsOverride", {
    width: 320,
    height: 568,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await new Promise((r) => setTimeout(r, 150));

  const mobileWorkbench = WORKBENCH_PAGES.has(pageName) ? await client.eval(readWorkbenchLayout) : null;

  const evalMobile320 = await client.eval(`(() => {
    const docScrollWidth = document.documentElement.scrollWidth;
    const bodyScrollWidth = document.body.scrollWidth;
    const innerWidth = window.innerWidth;
    return {
      innerWidth,
      docScrollWidth,
      overflow320: docScrollWidth > innerWidth + 1 || bodyScrollWidth > innerWidth + 1,
    };
  })()`);

  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await new Promise((r) => setTimeout(r, 120));
  const evalMobile390 = await client.eval(`(() => ({
    innerWidth: window.innerWidth,
    docScrollWidth: document.documentElement.scrollWidth,
    overflow390: document.documentElement.scrollWidth > window.innerWidth + 1,
  }))()`);

  // 3. Verificar desktop
  await client.send("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 800,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await new Promise((r) => setTimeout(r, 200));

  const evalDesktop = await client.eval(`(() => {
    const btn = document.querySelector('.site-nav__sound-btn');
    const docScrollWidth = document.documentElement.scrollWidth;
    const innerWidth = window.innerWidth;
    return {
      hasBtn: Boolean(btn),
      overflow: docScrollWidth > innerWidth + 1,
    };
  })()`);

  await client.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await new Promise((r) => setTimeout(r, 100));
  const evalWide = await client.eval(`(() => ({
    innerWidth: window.innerWidth,
    docScrollWidth: document.documentElement.scrollWidth,
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    menuHasElevenUnits: document.querySelectorAll('#site-curriculum-drawer .curriculum-card').length === 11,
    hasTwoIntegrators: document.querySelectorAll('#site-curriculum-drawer .site-nav__integrators a').length === 2,
    hasOptionalPrologue: Boolean(document.querySelector('#site-curriculum-drawer a[href="lenguaje-matematico.html"]')),
  }))()`);

  const desktopWorkbench = WORKBENCH_PAGES.has(pageName) ? await client.eval(readWorkbenchLayout) : null;
  const workbenchLayoutWorks = !WORKBENCH_PAGES.has(pageName) || Boolean(
    mobileWorkbench?.sticky === false && desktopWorkbench?.sticky && desktopWorkbench.rightColumn,
  );

  const lesson = await client.eval(`(() => {
    const study = document.getElementById('estudio');
    const summary = Array.from(document.querySelectorAll('.lesson details:not([open]) > summary'))
      .find((element) => element.getClientRects().length > 0);
    summary?.focus();
    return {
      hasStudyEntry: Boolean(study?.getClientRects().length),
      summaryFocused: Boolean(summary && document.activeElement === summary),
    };
  })()`);
  let keyboardFeedbackWorks = true;
  if (LAB_PAGES.has(pageName) || pageName === "lenguaje-matematico.html") {
    await pressEnter();
    keyboardFeedbackWorks = lesson.summaryFocused && await client.eval(`Boolean(document.activeElement?.closest('details[open]'))`);
    await pressEnter();
  }

  const hiddenAuditAnchors = await client.eval(`(async (anchors) => {
    const hidden = [];
    for (const id of anchors) {
      const target = document.getElementById(id);
      if (!target) {
        hidden.push(id);
        continue;
      }
      if (location.hash !== '#' + id) {
        const changed = new Promise((resolve) => window.addEventListener('hashchange', resolve, { once: true }));
        location.hash = id;
        await changed;
      }
      if (target.getClientRects().length === 0) hidden.push(id);
    }
    return hidden;
  })(${JSON.stringify([...(auditAnchors.get(pageName) ?? [])])})`);

  const intermediateWidths = [];
  for (const width of [768, 1024]) {
    await client.send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await new Promise((r) => setTimeout(r, 120));
    intermediateWidths.push(
      await client.eval(`(() => ({
      width: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    }))()`),
    );
  }

  const pageOk =
    httpStatus === 200 &&
    consoleErrors.length === 0 &&
    evalMobile.hasBtn &&
    evalMobile.initialAria === "true" &&
    evalMobile.toggledAria === "false" &&
    evalMobile.toggledStorage === "false" &&
    evalMobile.restoredAria === "true" &&
    evalMobile.restoredStorage === "true" &&
    evalMobile.drawerOpens &&
    evalMobile.backdropCloses &&
    evalMobile.escapeCloses &&
    evalMobile.hubCurriculumRemoved &&
    !evalMobile.hasHorizontalOverflow &&
    !evalMobile320.overflow320 &&
    !evalMobile390.overflow390 &&
    !evalDesktop.overflow &&
    evalWide.menuHasElevenUnits &&
    evalWide.hasTwoIntegrators &&
    evalWide.hasOptionalPrologue &&
    (!LAB_PAGES.has(pageName) || lesson.hasStudyEntry) &&
    keyboardFeedbackWorks &&
    workbenchLayoutWorks &&
    hiddenAuditAnchors.length === 0 &&
    !evalWide.overflow &&
    intermediateWidths.every((item) => !item.overflow);

  if (!pageOk) allPassed = false;

  console.log(`  HTTP status: ${httpStatus}`);
  console.log(
    `  Console errors: ${consoleErrors.length === 0 ? "0" : JSON.stringify(consoleErrors)}`,
  );
  console.log(`  Botón sonido presente: ${evalMobile.hasBtn}`);
  console.log(
    `  Estado inicial: aria-pressed="${evalMobile.initialAria}", texto="${evalMobile.initialText}"`,
  );
  console.log(
    `  Conmutado: aria-pressed="${evalMobile.toggledAria}", texto="${evalMobile.toggledText}", localStorage="${evalMobile.toggledStorage}"`,
  );
  console.log(
    `  Restaurado: aria-pressed="${evalMobile.restoredAria}", texto="${evalMobile.restoredText}", localStorage="${evalMobile.restoredStorage}"`,
  );
  console.log(
    `  Mobile 320px width: innerWidth=${evalMobile320.innerWidth}, scrollWidth=${evalMobile320.docScrollWidth}, desborde=${evalMobile320.overflow320}`,
  );
  console.log(
    `  Mobile 390px width: innerWidth=${evalMobile390.innerWidth}, scrollWidth=${evalMobile390.docScrollWidth}, desborde=${evalMobile390.overflow390}`,
  );
  console.log(
    `  Mobile 375px width: innerWidth=${evalMobile.innerWidth}, scrollWidth=${evalMobile.docScrollWidth}, desborde=${evalMobile.hasHorizontalOverflow}`,
  );
  console.log(`  Desktop 1280px desborde: ${evalDesktop.overflow}`);
  console.log(`  Desktop 1440px desborde: ${evalWide.overflow}`);
  if (WORKBENCH_PAGES.has(pageName)) console.log(`  Simulador apilado en móvil y fijo a la derecha en escritorio: ${workbenchLayoutWorks}`);
  console.log(`  Mega menú: abre=${evalMobile.drawerOpens}, backdrop=${evalMobile.backdropCloses}, Escape=${evalMobile.escapeCloses}, 11 unidades=${evalWide.menuHasElevenUnits}, 2 integradores=${evalWide.hasTwoIntegrators}`);
  if (LAB_PAGES.has(pageName)) console.log(`  Entrada de estudio visible: ${lesson.hasStudyEntry}`);
  if (LAB_PAGES.has(pageName) || pageName === "lenguaje-matematico.html")
    console.log(`  Autocorrección por teclado: ${keyboardFeedbackWorks}; anclas de auditoría inaccesibles: ${hiddenAuditAnchors.join(", ") || "0"}`);
  for (const item of intermediateWidths)
    console.log(`  Ancho ${item.width}px desborde: ${item.overflow}`);
  console.log(`  Resultado página: ${pageOk ? "PASÓ [OK]" : "FALLÓ [ERROR]"}`);

  results.push({
    page: pageName,
    passed: pageOk,
    details: evalMobile,
    errors: consoleErrors,
  });
}

client.close();
chromeProc.kill();
server.close();

console.log("\n========================================");
console.log(
  `RESUMEN VERIFICACIÓN CHROMIUM: ${allPassed ? `TODAS LAS PÁGINAS PASARON (${PAGES.length}/${PAGES.length}) [OK]` : "ALGUNA PÁGINA FALLÓ [ERROR]"}`,
);
console.log("========================================");

if (!allPassed) {
  process.exit(1);
}
