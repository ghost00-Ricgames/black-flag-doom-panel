// Foundry V14.371 and issue #3: overlay position is client-local, movable and bounded.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../scripts/main.mjs", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles/app-v2-overlay.css", import.meta.url), "utf8");
const template = readFileSync(new URL("../templates/doom-overlay.html", import.meta.url), "utf8");
assert.ok(!source.includes("keepId: true"), "14.371 forbids overwriting existing documents with keepId");
assert.ok(!source.includes("createOrReplaceDocuments"), "module does not need document replacement");
assert.ok(!source.includes("Macro.create"), "no script macros are created by the module");
assert.ok(css.includes(".doom-glass-container") && css.includes("touch-action: none"));
assert.ok(!css.includes("left: 15% !important"), "CSS must not override AppV2 setPosition");
assert.ok(template.includes('tabindex="0"'), "drag handle is keyboard-focusable");

const hooks = new Map(), defs = new Map(), settings = new Map();
globalThis.window = { innerWidth: 1000, innerHeight: 700, addEventListener() {} };
globalThis.Hooks = {
  once: (name, fn) => hooks.set(name, fn),
  on: (name, fn) => hooks.set(name, fn)
};
class Handle {
  listeners = new Map();
  capture = null;
  addEventListener(name, cb) { const list = this.listeners.get(name) ?? []; list.push(cb); this.listeners.set(name, list); }
  removeEventListener(name, cb) { this.listeners.set(name, (this.listeners.get(name) ?? []).filter(fn => fn !== cb)); }
  setPointerCapture(id) { this.capture = id; }
  hasPointerCapture(id) { return this.capture === id; }
  releasePointerCapture(id) { if (this.capture === id) this.capture = null; }
  async emit(name, event) { for (const cb of [...(this.listeners.get(name) ?? [])]) await cb(event); }
}
class MockApp {
  rendered = false;
  position = { left: 0, top: 0 };
  handle = new Handle();
  element = {
    querySelector: selector => selector === ".doom-glass-container" ? this.handle : null,
    getBoundingClientRect: () => ({left:this.position.left, top:this.position.top, width:220, height:96})
  };
  setPosition(pos) { this.position = {...this.position, ...pos}; return this.position; }
  async _onRender() {}
  async _prepareContext() { return {}; }
  async render() { this.rendered = true; return this; }
  async close() { this.rendered = false; }
}
globalThis.foundry = {
  applications: { api: { ApplicationV2: MockApp, HandlebarsApplicationMixin: Base => Base } },
  data: { fields: {
    FilePathField: class { constructor(config) { this.config = config; } },
    NumberField: class { constructor(config) { this.config = config; } }
  } },
  audio: { AudioHelper: { play() {} } }
};
globalThis.ui = { notifications: { warn() {}, error(message) { throw new Error(message); } } };
globalThis.game = {
  user: {id:"gm",isGM:true},
  users: {activeGM:{id:"gm"}},
  combats: {viewed:null,active:null,get(){return null;},[Symbol.iterator]:function*(){}},
  settings: {
    register(_module,key,def) {defs.set(key,def);settings.set(key,def.default);},
    get(_module,key) {return settings.get(key);},
    async set(_module,key,value) {settings.set(key,value);defs.get(key)?.onChange?.(value);}
  }
};
await import("../scripts/main.mjs");
hooks.get("init")();
assert.equal(defs.get("overlayPosition").scope,"client","position is browser-local");
assert.equal(defs.get("overlayPosition").config,false,"position requires no GM settings");
await game.settings.set("black-flag-doom-panel","overlayPosition",{left:240,top:175});
hooks.get("ready")();
const overlay=game.blackFlagDoomPanel.overlay;
await overlay._onRender({},{});
assert.deepEqual(overlay.position,{left:240,top:175},"stored position is restored");

const event = (x,y) => ({pointerId:1,button:0,clientX:x,clientY:y,preventDefault(){}});
await overlay.handle.emit("pointerdown",event(300,220));
await overlay.handle.emit("pointermove",event(440,290));
assert.deepEqual(overlay.position,{left:380,top:245},"pointer moves the counter");
await overlay.handle.emit("pointerup",event(440,290));
await Promise.resolve(); // local game.settings.set is async
assert.deepEqual(settings.get("overlayPosition"),{left:380,top:245},"position persisted per client");
assert.equal(overlay.handle.capture,null,"pointer capture released");

await overlay.handle.emit("keydown",{key:"ArrowRight",shiftKey:false,preventDefault(){}});
await Promise.resolve();
assert.equal(overlay.position.left,390,"keyboard arrow moves by 10px");
await overlay.handle.emit("keydown",{key:"ArrowDown",shiftKey:true,preventDefault(){}});
await Promise.resolve();
assert.equal(overlay.position.top,270,"Shift+arrow moves by 25px");

await overlay.handle.emit("pointerdown",event(400,300));
await overlay.handle.emit("pointermove",event(5000,5000));
await overlay.handle.emit("pointerup",event(5000,5000));
await Promise.resolve();
assert.deepEqual(overlay.position,{left:780,top:604},"counter clamped inside viewport");

window.innerWidth=400; window.innerHeight=300;
await overlay._onRender({},{});
assert.deepEqual(overlay.position,{left:180,top:204},"rerender clamps after screen resize");
console.log("PASS — V14.371 changes reviewed and movable counter persists locally within viewport.");
