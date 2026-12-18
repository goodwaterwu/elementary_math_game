/**
 * @file tests/zhuyin-toggle.test.cjs
 * @brief Tests verifying the global Zhuyin (Bopomofo) toggle button, default state,
 *        persistence, CSS hiding rule, and full-page visibility behavior.
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');

/**
 * @brief Create a lightweight DOM classList mock for unit testing.
 * @param {string[]} initial Initial class names.
 * @return {object} Mock classList with add, remove, contains, and toggle.
 */
function createClassList(initial = []) {
  const set = new Set(initial);
  return {
    add: (...cls) => cls.forEach((c) => set.add(c)),
    remove: (...cls) => cls.forEach((c) => set.delete(c)),
    contains: (c) => set.has(c),
    toggle: (c, force) => {
      if (force === undefined) {
        if (set.has(c)) {
          set.delete(c);
          return false;
        }
        set.add(c);
        return true;
      }
      if (force) {
        set.add(c);
        return true;
      }
      set.delete(c);
      return false;
    }
  };
}

/**
 * @brief Load ZhuyinEngine from js/app.js into an isolated VM sandbox.
 * @param {object} initialStorage Initial key-value pairs for localStorage.
 * @return {object} Sandbox handles for ZhuyinEngine, body, buttons, storage, and toasts.
 */
function loadZhuyinEngine(initialStorage = {}) {
  const appSource = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const start = appSource.indexOf('const ZhuyinEngine =');
  const end = appSource.indexOf('const AudioEngine =');
  assert.ok(start !== -1 && end !== -1, 'Could not locate ZhuyinEngine in js/app.js');
  const snippet = `${appSource.slice(start, end)}\nglobalThis.ZhuyinEngine = ZhuyinEngine;`;

  const storageMap = new Map(Object.entries(initialStorage));
  const localStorage = {
    getItem: (k) => (storageMap.has(k) ? storageMap.get(k) : null),
    setItem: (k, v) => storageMap.set(k, String(v))
  };

  const makeButton = (id) => {
    const attrs = { 'aria-pressed': 'false' };
    const stateBadge = {
      textContent: '關',
      classList: createClassList(['js-zhuyin-state', 'bg-slate-200', 'text-slate-600'])
    };
    return {
      id,
      title: '',
      stateBadge,
      classList: createClassList(['js-btn-zhuyin', 'zy-skip', 'bg-slate-100', 'text-slate-600']),
      querySelector: (selector) => (selector === '.js-zhuyin-state' ? stateBadge : null),
      setAttribute: (k, v) => {
        attrs[k] = String(v);
      },
      getAttribute: (k) => attrs[k]
    };
  };

  const buttons = [makeButton('btn-zhuyin-mobile'), makeButton('btn-zhuyin')];
  const body = { classList: createClassList() };
  const toasts = [];

  const sandbox = {
    window: { localStorage },
    document: {
      body,
      querySelectorAll: (selector) => (selector === '.js-btn-zhuyin' ? buttons : [])
    },
    UI: {
      showToast: (msg) => toasts.push(msg)
    },
    MutationObserver: class {
      observe() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    },
    Node: { ELEMENT_NODE: 1, TEXT_NODE: 3 },
    NodeFilter: { SHOW_TEXT: 4, FILTER_ACCEPT: 1, FILTER_REJECT: 2 }
  };

  vm.createContext(sandbox);
  vm.runInContext(snippet, sandbox);
  // Stub processElement so init() can be tested without a full DOM TreeWalker.
  sandbox.ZhuyinEngine.processElement = () => {};

  return {
    ZhuyinEngine: sandbox.ZhuyinEngine,
    body,
    buttons,
    storageMap,
    toasts
  };
}

test('index.html and styles.css wire up the Zhuyin toggle buttons and hiding rules', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');

  const matches = html.match(/onclick="ZhuyinEngine\.toggle\(\)"/g) || [];
  assert.equal(matches.length, 2, 'Expected both mobile and desktop Zhuyin toggle buttons');
  assert.match(html, /<body[^>]*class="[^"]*\bzhuyin-off\b[^"]*"/);
  assert.match(html, /class="js-btn-zhuyin zy-skip[^"]*"[^>]*aria-pressed="false"/);
  assert.match(css, /body\.zhuyin-off\s+\.zy-bpmf-box\s*\{\s*display:\s*none;/);
});

test('ZhuyinEngine defaults to disabled and toggles all controls and body class cleanly', () => {
  const { ZhuyinEngine, body, buttons, storageMap, toasts } = loadZhuyinEngine();

  ZhuyinEngine.init();
  assert.equal(ZhuyinEngine.enabled, false);
  assert.equal(body.classList.contains('zhuyin-off'), true);
  for (const btn of buttons) {
    assert.equal(btn.getAttribute('aria-pressed'), 'false');
    assert.equal(btn.stateBadge.textContent, '關');
  }

  // Toggle ON
  ZhuyinEngine.toggle();
  assert.equal(ZhuyinEngine.enabled, true);
  assert.equal(body.classList.contains('zhuyin-off'), false);
  assert.equal(storageMap.get(ZhuyinEngine.STORAGE_KEY), 'true');
  assert.equal(toasts.at(-1), '已開啟注音符號');
  for (const btn of buttons) {
    assert.equal(btn.getAttribute('aria-pressed'), 'true');
    assert.equal(btn.stateBadge.textContent, '開');
  }

  // Toggle back OFF
  ZhuyinEngine.toggle();
  assert.equal(ZhuyinEngine.enabled, false);
  assert.equal(body.classList.contains('zhuyin-off'), true);
  assert.equal(storageMap.get(ZhuyinEngine.STORAGE_KEY), 'false');
  assert.equal(toasts.at(-1), '已關閉注音符號');
  for (const btn of buttons) {
    assert.equal(btn.getAttribute('aria-pressed'), 'false');
    assert.equal(btn.stateBadge.textContent, '關');
  }
});

test('ZhuyinEngine restores persisted enabled preference on init', () => {
  const { ZhuyinEngine, body, buttons } = loadZhuyinEngine({
    math_adventure_zhuyin_enabled_v1: 'true'
  });

  ZhuyinEngine.init();
  assert.equal(ZhuyinEngine.enabled, true);
  assert.equal(body.classList.contains('zhuyin-off'), false);
  for (const btn of buttons) {
    assert.equal(btn.getAttribute('aria-pressed'), 'true');
  }
});

test('all Zhuyin annotations are rendered exclusively via ZhuyinEngine .zy-bpmf-box', () => {
  const nonDictFiles = [
    'index.html',
    'js/world-maps.js',
    'js/math-explainer.js',
    'js/exam-questions.js',
    'js/cloud-storage.js'
  ];
  for (const relPath of nonDictFiles) {
    const content = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
    assert.equal(/[\u3105-\u3129]/.test(content), false, `Unexpected hardcoded Zhuyin in ${relPath}`);
    assert.equal(/<ruby|<rt\b/i.test(content), false, `Unexpected raw ruby tag in ${relPath}`);
  }
});
