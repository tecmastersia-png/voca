// DOM reducido para ejecutar los scripts clásicos sin navegador ni dependencias.
const vacios = new Set(['input', 'img', 'br', 'hr', 'meta', 'link', 'path', 'circle', 'rect', 'line', 'stop']);
const decodificar = s => s.replace(/&(?:amp|lt|gt|quot|#39);/g, x => ({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'"}[x]));

export class Elemento {
  constructor(tag, doc) {
    this.tagName = tag.toUpperCase(); this.ownerDocument = doc; this.parentNode = null;
    this.childNodes = []; this.attrs = {}; this.handlers = {}; this.style = {}; this.value = '';
    this.disabled = false; this.hidden = false; this.open = false; this.scrollTop = 0;
    this.classList = {
      contains: c => this.className.split(/\s+/).includes(c),
      add: (...cs) => { this.className = [...new Set([...this.className.split(/\s+/).filter(Boolean), ...cs])].join(' '); },
      remove: (...cs) => { this.className = this.className.split(/\s+/).filter(c => !cs.includes(c)).join(' '); },
      toggle: (c, force) => { const v = force === undefined ? !this.classList.contains(c) : !!force; this.classList[v ? 'add' : 'remove'](c); return v; }
    };
  }
  get id() { return this.attrs.id || ''; } set id(v) { this.attrs.id = String(v); }
  get className() { return this.attrs.class || ''; } set className(v) { this.attrs.class = String(v); }
  get dataset() { return Object.fromEntries(Object.entries(this.attrs).filter(([k]) => k.startsWith('data-')).map(([k,v]) => [k.slice(5).replace(/-([a-z])/g, (_,c) => c.toUpperCase()),v])); }
  get children() { return this.childNodes.filter(x => x instanceof Elemento); }
  get lastChild() { return this.childNodes.at(-1) || null; }
  get previousElementSibling() { if (!this.parentNode) return null; const a = this.parentNode.children; return a[a.indexOf(this)-1] || null; }
  get textContent() { return this.childNodes.map(x => typeof x === 'string' ? x : x.textContent).join(''); }
  set textContent(v) { this.childNodes = [String(v)]; }
  get innerHTML() { return this.textContent; }
  set innerHTML(html) { this.childNodes = []; parsear(String(html), this); }
  setAttribute(k,v) { this.attrs[k] = String(v); if (k === 'hidden') this.hidden = true; if (k === 'disabled') this.disabled = true; }
  getAttribute(k) { return this.attrs[k] ?? null; }
  removeAttribute(k) { delete this.attrs[k]; if (k === 'hidden') this.hidden = false; if (k === 'disabled') this.disabled = false; }
  append(...nodes) { for (const n of nodes) { if (typeof n === 'string') this.childNodes.push(n); else { n.remove(); n.parentNode = this; this.childNodes.push(n); } } }
  appendChild(n) { this.append(n); return n; }
  replaceChildren(...nodes) { for (const n of this.children) n.parentNode = null; this.childNodes = []; this.append(...nodes); }
  remove() { if (this.parentNode) { const a = this.parentNode.childNodes; a.splice(a.indexOf(this),1); this.parentNode = null; } }
  before(n) { if (!this.parentNode) return; n.remove(); const p = this.parentNode; n.parentNode = p; p.childNodes.splice(p.childNodes.indexOf(this),0,n); }
  contains(n) { return n === this || this.children.some(x => x.contains(n)); }
  addEventListener(t, f) { (this.handlers[t] ||= []).push(f); }
  removeEventListener(t, f) { this.handlers[t] = (this.handlers[t] || []).filter(x => x !== f); }
  dispatchEvent(e) { e.target ||= this; e.currentTarget = this; e.preventDefault ||= () => { e.defaultPrevented = true; }; for (const f of this.handlers[e.type] || []) f(e); this['on'+e.type]?.(e); if (e.bubbles && this.parentNode) this.parentNode.dispatchEvent(e); return !e.defaultPrevented; }
  click() {
    if (this.disabled) return;
    this.dispatchEvent({type:'click',bubbles:true});
    if (this.tagName === 'SUMMARY' && this.parentNode?.tagName === 'DETAILS') this.parentNode.open = !this.parentNode.open;
  }
  focus() { this.ownerDocument.activeElement = this; }
  getContext() { return new Proxy({}, { get: (o, k) => k in o ? o[k] : k === 'measureText' ? t => ({ width: String(t).length * 7 }) : /Gradient$/.test(String(k)) ? () => ({ addColorStop() {} }) : () => {}, set: (o, k, v) => { o[k] = v; return true; } }); }
  select() {} showModal() { this.open = true; } close() { this.open = false; }
  getBoundingClientRect() { return {top:100,left:100,bottom:200,right:200,width:100,height:100}; }
  matches(s) { return s.split(',').some(part => coincide(this, part.trim())); }
  closest(s) { for (let e=this; e; e=e.parentNode) if (e.matches(s)) return e; return null; }
  querySelectorAll(s) { const a=[]; const visitar = e => { for (const c of e.children) { if (c.matches(s)) a.push(c); visitar(c); } }; visitar(this); return a; }
  querySelector(s) { return this.querySelectorAll(s)[0] || null; }
}

function coincide(e, selector) {
  const partes = selector.trim().split(/\s+/); let actual = e;
  for (let i=partes.length-1; i>=0; i--) {
    if (i === partes.length-1) { if (!simple(actual,partes[i])) return false; actual=actual.parentNode; }
    else { while (actual && !simple(actual,partes[i])) actual=actual.parentNode; if (!actual) return false; actual=actual.parentNode; }
  }
  return true;
}
function simple(e, s) {
  if (!(e instanceof Elemento)) return false;
  const tag = s.match(/^[\w-]+/); if (tag && e.tagName.toLowerCase() !== tag[0].toLowerCase()) return false;
  for (const m of s.matchAll(/#([\w-]+)|\.([\w-]+)|\[([\w-]+)(?:=["']?([^\]"']+)["']?)?\]/g)) {
    if (m[1] && e.id !== m[1]) return false;
    if (m[2] && !e.classList.contains(m[2])) return false;
    if (m[3] && (!(m[3] in e.attrs) || (m[4] !== undefined && e.attrs[m[3]] !== m[4]))) return false;
  }
  return true;
}
function parsear(html, raiz) {
  const pila=[raiz];
  for (const m of html.matchAll(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g)) {
    const t=m[0]; if (t.startsWith('<!--')) continue;
    if (t.startsWith('</')) { if (pila.length>1) pila.pop(); continue; }
    if (t.startsWith('<')) {
      const tag=t.match(/^<([\w-]+)/)[1].toLowerCase(), e=new Elemento(tag,raiz.ownerDocument);
      const atr=t.slice(tag.length+1).replace(/\/?\s*>$/, '');
      for (const a of atr.matchAll(/([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) e.setAttribute(a[1],decodificar(a[2] ?? a[3] ?? a[4] ?? ''));
      pila.at(-1).append(e); if (!vacios.has(tag) && !t.endsWith('/>')) pila.push(e);
    } else pila.at(-1).append(decodificar(t));
  }
}
export function crearDOM(html) {
  const doc = new Elemento('document', null); doc.ownerDocument=doc; doc.body=new Elemento('body',doc); doc.append(doc.body); doc.activeElement=doc.body;
  const cuerpo=html.match(/<body[^>]*>([\s\S]*?)<script/i)?.[1] || html; doc.body.innerHTML=cuerpo;
  doc.createElement = tag => new Elemento(tag,doc); doc.getElementById = id => doc.querySelector('#'+id);
  return doc;
}
