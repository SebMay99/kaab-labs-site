// Minimal renderer for static exports of the Kaab Labs design pages.
// Supports {{path}} holes, <sc-for>, <sc-if>, on* handlers and setState re-renders.
(function () {
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(update) {
      Object.assign(this.state, typeof update === 'function' ? update(this.state) : update);
      if (this._render) this._render();
    }
    forceUpdate() { if (this._render) this._render(); }
  }

  const HOLE = /\{\{([^}]*)\}\}/g;
  const WHOLE = /^\s*\{\{([^}]*)\}\}\s*$/;

  function lookup(scope, path) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (/^(['"]).*\1$/.test(path)) return path.slice(1, -1);
    let value = scope;
    for (const key of path.split('.')) {
      if (value == null) return undefined;
      value = value[key];
    }
    return value;
  }

  function interpolate(text, scope) {
    return text.replace(HOLE, (_, p) => {
      const v = lookup(scope, p);
      return v == null ? '' : String(v);
    });
  }

  function attrValue(node, name, scope) {
    const raw = node.getAttribute(name);
    if (raw == null) return undefined;
    const whole = raw.match(WHOLE);
    return whole ? lookup(scope, whole[1]) : interpolate(raw, scope);
  }

  function build(node, scope, out) {
    if (node.nodeType === 3) { out.push(document.createTextNode(interpolate(node.data, scope))); return; }
    if (node.nodeType !== 1) return;
    const tag = node.localName;
    if (tag === 'sc-for') {
      const list = attrValue(node, 'list', scope) || [];
      const as = node.getAttribute('as') || 'item';
      list.forEach((item, i) => {
        const inner = Object.create(scope);
        inner[as] = item;
        inner.$index = i;
        node.childNodes.forEach((c) => build(c, inner, out));
      });
      return;
    }
    if (tag === 'sc-if') {
      if (attrValue(node, 'value', scope)) node.childNodes.forEach((c) => build(c, scope, out));
      return;
    }
    const el = document.createElementNS(node.namespaceURI, tag);
    for (const attr of Array.from(node.attributes)) {
      const name = attr.name;
      if (name.startsWith('hint-')) continue;
      const value = attrValue(node, name, scope);
      if (name.startsWith('on')) {
        if (typeof value === 'function') { el[name] = value; el['__' + name] = value; }
        continue;
      }
      if (value == null || value === false) continue;
      el.setAttribute(name, String(value));
    }
    const kids = [];
    node.childNodes.forEach((c) => build(c, scope, kids));
    kids.forEach((k) => el.appendChild(k));
    out.push(el);
  }

  const EVENTS = ['onclick', 'onsubmit', 'onchange', 'oninput'];

  function morph(parent, next) {
    const old = Array.from(parent.childNodes);
    next.forEach((n, i) => {
      const o = old[i];
      if (!o) { parent.appendChild(n); return; }
      if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName) { parent.replaceChild(n, o); return; }
      if (n.nodeType === 3) { if (o.data !== n.data) o.data = n.data; return; }
      for (const a of Array.from(o.attributes)) if (!n.hasAttribute(a.name)) o.removeAttribute(a.name);
      for (const a of Array.from(n.attributes)) if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value);
      for (const e of EVENTS) o[e] = n['__' + e] || null;
      morph(o, Array.from(n.childNodes));
    });
    for (let i = old.length - 1; i >= next.length; i--) old[i].remove();
  }

  function mount() {
    const tpl = document.getElementById('dc-template');
    const root = document.getElementById('dc-root');
    const src = document.getElementById('dc-logic').textContent;
    const Component = new Function('DCLogic', src + '\nreturn Component;')(DCLogic);
    const c = new Component({});
    c.state = c.state || {};
    c._render = () => {
      const out = [];
      const vals = c.renderVals ? c.renderVals() : {};
      tpl.content.childNodes.forEach((n) => build(n, vals, out));
      morph(root, out);
    };
    c._render();
    if (c.componentDidMount) c.componentDidMount();
    window.addEventListener('pagehide', () => { if (c.componentWillUnmount) c.componentWillUnmount(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
