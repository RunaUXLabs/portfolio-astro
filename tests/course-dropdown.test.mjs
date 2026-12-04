import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';

const require = createRequire(import.meta.url);
const ts = createRequire(require.resolve('astro/package.json'))('typescript');
const source = ts.transpileModule(readFileSync(new URL('../src/scripts/courses/dropdown.ts', import.meta.url), 'utf8'), { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;

function setup({ hidden = false, disabled = false } = {}) {
  let focused;
  const observers = [];
  class Node {
    children = []; attributes = new Map(); handlers = new Map(); dataset = {}; style = {}; textContent = '';
    classList = { add() {} };
    addEventListener(name, callback) { this.handlers.set(name, [...this.handlers.get(name) || [], callback]); }
    dispatchEvent(event) { event.target ||= this; for (const callback of this.handlers.get(event.type) || []) callback(event); }
    setAttribute(key, value) { this.attributes.set(key, String(value)); }
    getAttribute(key) { return this.attributes.get(key) ?? null; }
    hasAttribute(key) { return this.attributes.has(key); }
    removeAttribute(key) { this.attributes.delete(key); }
    toggleAttribute(key, enabled) { enabled ? this.setAttribute(key, '') : this.removeAttribute(key); }
    append(child) { this.children.push(child); }
    replaceChildren(...children) { this.children = children; }
    contains(node) { return this === node || this.children.some(child => child.contains(node)); }
    after(node) { this.sibling = node; }
    focus() { focused = this; }
    scrollIntoView() {}
    getBoundingClientRect() { return { width: 260, left: 20, top: 100, bottom: 144 }; }
    showPopover() { this.popoverOpen = true; }
    hidePopover() { this.popoverOpen = false; }
    matches() { return this.popoverOpen; }
  }
  class Select extends Node {
    index = 0; labels = []; options = ['첫 단계', '둘째 단계', '제외 항목', '마지막 단계'].map((text, index) => ({ text, textContent: text, value: String(index), disabled: index === 2 }));
    get value() { return this.options[this.index]?.value || ''; }
    set value(value) { this.index = this.options.findIndex(option => option.value === value); }
    get selectedIndex() { return this.index; }
    set selectedIndex(value) { this.index = value; }
    get selectedOptions() { return [this.options[this.index]].filter(Boolean); }
  }
  const select = new Select();
  select.hidden = hidden; select.disabled = disabled;
  const document = new Node();
  document.body = new Node();
  document.querySelectorAll = () => [select];
  document.createElement = () => new Node();
  const window = new Node();
  window.innerWidth = 390; window.innerHeight = 700;
  runInNewContext(source, {
    document, window, Node, HTMLSelectElement: Select, HTMLOptGroupElement: class {},
    MutationObserver: class { constructor(callback) { observers.push(callback); } observe() {} },
    Event: class { constructor(type) { this.type = type; } }, setTimeout,
  });
  const trigger = select.sibling?.children[0];
  const list = document.body.children[0];
  const emit = (node, type, properties = {}) => {
    const event = { type, preventDefault() { this.prevented = true; }, stopPropagation() { this.stopped = true; }, ...properties };
    node.dispatchEvent(event); return event;
  };
  return { select, trigger, list, emit, document, sync: () => observers.forEach(callback => callback()), focused: () => focused };
}

test('dropdown keyboard selection commits once and does not leak arrows to the slide deck', () => {
  const h = setup();
  let changes = 0;
  h.select.addEventListener('change', () => changes++);
  h.emit(h.trigger, 'click');
  assert.equal(h.trigger.getAttribute('aria-expanded'), 'true');
  assert.equal(h.emit(h.trigger, 'keydown', { key: 'ArrowDown' }).stopped, true);
  assert.equal(h.select.value, '0');
  h.emit(h.trigger, 'keydown', { key: 'Enter' });
  assert.equal(h.select.value, '1');
  assert.equal(changes, 1);
  assert.equal(h.trigger.children[0].textContent, '둘째 단계');
  assert.equal(h.trigger.getAttribute('aria-expanded'), 'false');
});

test('programmatic reset and disabled state stay synchronized; hidden controls stay hidden', () => {
  const h = setup();
  h.select.value = '3';
  assert.equal(h.trigger.children[0].textContent, '마지막 단계');
  h.select.selectedIndex = 0;
  assert.equal(h.trigger.children[0].textContent, '첫 단계');
  h.select.disabled = true; h.sync();
  assert.equal(h.trigger.disabled, true);
  h.select.focus(); assert.equal(h.focused(), h.trigger);
  assert.equal(setup({ hidden: true }).trigger, undefined);
});

test('Escape cancels, disabled options are skipped and outside clicks close the menu', () => {
  const h = setup();
  h.emit(h.trigger, 'click');
  h.emit(h.trigger, 'keydown', { key: 'End' });
  h.emit(h.trigger, 'keydown', { key: 'Escape' });
  assert.equal(h.select.value, '0');
  h.emit(h.trigger, 'click');
  h.emit(h.trigger, 'keydown', { key: 'ArrowDown' });
  h.emit(h.trigger, 'keydown', { key: 'ArrowDown' });
  h.emit(h.trigger, 'keydown', { key: 'Enter' });
  assert.equal(h.select.value, '3');
  h.emit(h.trigger, 'click');
  h.emit(h.document, 'pointerdown', { target: h.document.body });
  assert.equal(h.list.hidden, true);
});
