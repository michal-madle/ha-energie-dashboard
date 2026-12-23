const Re = globalThis, ga = Re.ShadowRoot && (Re.ShadyCSS === void 0 || Re.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ba = /* @__PURE__ */ Symbol(), Ia = /* @__PURE__ */ new WeakMap();
let _s = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== ba) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (ga && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = Ia.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && Ia.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ce = (a) => new _s(typeof a == "string" ? a : a + "", void 0, ba), At = (a, ...t) => {
  const e = a.length === 1 ? a[0] : t.reduce((s, n, o) => s + ((i) => {
    if (i._$cssResult$ === !0) return i.cssText;
    if (typeof i == "number") return i;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + i + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + a[o + 1], a[0]);
  return new _s(e, a, ba);
}, en = (a, t) => {
  if (ga) a.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), n = Re.litNonce;
    n !== void 0 && s.setAttribute("nonce", n), s.textContent = e.cssText, a.appendChild(s);
  }
}, Fa = ga ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return ce(e);
})(a) : a;
const { is: an, defineProperty: sn, getOwnPropertyDescriptor: nn, getOwnPropertyNames: on, getOwnPropertySymbols: rn, getPrototypeOf: ln } = Object, Je = globalThis, Wa = Je.trustedTypes, dn = Wa ? Wa.emptyScript : "", cn = Je.reactiveElementPolyfillSupport, Me = (a, t) => a, Fe = { toAttribute(a, t) {
  switch (t) {
    case Boolean:
      a = a ? dn : null;
      break;
    case Object:
    case Array:
      a = a == null ? a : JSON.stringify(a);
  }
  return a;
}, fromAttribute(a, t) {
  let e = a;
  switch (t) {
    case Boolean:
      e = a !== null;
      break;
    case Number:
      e = a === null ? null : Number(a);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(a);
      } catch {
        e = null;
      }
  }
  return e;
} }, fa = (a, t) => !an(a, t), Ua = { attribute: !0, type: String, converter: Fe, reflect: !1, useDefault: !1, hasChanged: fa };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Je.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let de = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Ua) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = /* @__PURE__ */ Symbol(), n = this.getPropertyDescriptor(t, s, e);
      n !== void 0 && sn(this.prototype, t, n);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: n, set: o } = nn(this.prototype, t) ?? { get() {
      return this[e];
    }, set(i) {
      this[e] = i;
    } };
    return { get: n, set(i) {
      const r = n?.call(this);
      o?.call(this, i), this.requestUpdate(t, r, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Ua;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Me("elementProperties"))) return;
    const t = ln(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Me("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Me("properties"))) {
      const e = this.properties, s = [...on(e), ...rn(e)];
      for (const n of s) this.createProperty(n, e[n]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [s, n] of e) this.elementProperties.set(s, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, s] of this.elementProperties) {
      const n = this._$Eu(e, s);
      n !== void 0 && this._$Eh.set(n, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const s = new Set(t.flat(1 / 0).reverse());
      for (const n of s) e.unshift(Fa(n));
    } else t !== void 0 && e.push(Fa(t));
    return e;
  }
  static _$Eu(t, e) {
    const s = e.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const s of e.keys()) this.hasOwnProperty(s) && (t.set(s, this[s]), delete this[s]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return en(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, s) {
    this._$AK(t, s);
  }
  _$ET(t, e) {
    const s = this.constructor.elementProperties.get(t), n = this.constructor._$Eu(t, s);
    if (n !== void 0 && s.reflect === !0) {
      const o = (s.converter?.toAttribute !== void 0 ? s.converter : Fe).toAttribute(e, s.type);
      this._$Em = t, o == null ? this.removeAttribute(n) : this.setAttribute(n, o), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const s = this.constructor, n = s._$Eh.get(t);
    if (n !== void 0 && this._$Em !== n) {
      const o = s.getPropertyOptions(n), i = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : Fe;
      this._$Em = n;
      const r = i.fromAttribute(e, o.type);
      this[n] = r ?? this._$Ej?.get(n) ?? r, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, n = !1, o) {
    if (t !== void 0) {
      const i = this.constructor;
      if (n === !1 && (o = this[t]), s ??= i.getPropertyOptions(t), !((s.hasChanged ?? fa)(o, e) || s.useDefault && s.reflect && o === this._$Ej?.get(t) && !this.hasAttribute(i._$Eu(t, s)))) return;
      this.C(t, e, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: s, reflect: n, wrapped: o }, i) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, i ?? e ?? this[t]), o !== !0 || i !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (e = void 0), this._$AL.set(t, e)), n === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [n, o] of this._$Ep) this[n] = o;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [n, o] of s) {
        const { wrapped: i } = o, r = this[n];
        i !== !0 || this._$AL.has(n) || r === void 0 || this.C(n, void 0, o, r);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (s) {
      throw t = !1, this._$EM(), s;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
de.elementStyles = [], de.shadowRootOptions = { mode: "open" }, de[Me("elementProperties")] = /* @__PURE__ */ new Map(), de[Me("finalized")] = /* @__PURE__ */ new Map(), cn?.({ ReactiveElement: de }), (Je.reactiveElementVersions ??= []).push("2.1.2");
const ma = globalThis, Va = (a) => a, We = ma.trustedTypes, Ga = We ? We.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, Ss = "$lit$", Vt = `lit$${Math.random().toFixed(9).slice(2)}$`, Ms = "?" + Vt, hn = `<${Ms}>`, ee = document, De = () => ee.createComment(""), Ce = (a) => a === null || typeof a != "object" && typeof a != "function", va = Array.isArray, pn = (a) => va(a) || typeof a?.[Symbol.iterator] == "function", aa = `[ 	
\f\r]`, ke = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Za = /-->/g, Ka = />/g, Yt = RegExp(`>|${aa}(?:([^\\s"'>=/]+)(${aa}*=${aa}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ya = /'/g, qa = /"/g, Ts = /^(?:script|style|textarea|title)$/i, Ds = (a) => (t, ...e) => ({ _$litType$: a, strings: t, values: e }), m = Ds(1), K = Ds(2), fe = /* @__PURE__ */ Symbol.for("lit-noChange"), _ = /* @__PURE__ */ Symbol.for("lit-nothing"), Xa = /* @__PURE__ */ new WeakMap(), Xt = ee.createTreeWalker(ee, 129);
function Cs(a, t) {
  if (!va(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ga !== void 0 ? Ga.createHTML(t) : t;
}
const un = (a, t) => {
  const e = a.length - 1, s = [];
  let n, o = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", i = ke;
  for (let r = 0; r < e; r++) {
    const l = a[r];
    let d, h, c = -1, u = 0;
    for (; u < l.length && (i.lastIndex = u, h = i.exec(l), h !== null); ) u = i.lastIndex, i === ke ? h[1] === "!--" ? i = Za : h[1] !== void 0 ? i = Ka : h[2] !== void 0 ? (Ts.test(h[2]) && (n = RegExp("</" + h[2], "g")), i = Yt) : h[3] !== void 0 && (i = Yt) : i === Yt ? h[0] === ">" ? (i = n ?? ke, c = -1) : h[1] === void 0 ? c = -2 : (c = i.lastIndex - h[2].length, d = h[1], i = h[3] === void 0 ? Yt : h[3] === '"' ? qa : Ya) : i === qa || i === Ya ? i = Yt : i === Za || i === Ka ? i = ke : (i = Yt, n = void 0);
    const g = i === Yt && a[r + 1].startsWith("/>") ? " " : "";
    o += i === ke ? l + hn : c >= 0 ? (s.push(d), l.slice(0, c) + Ss + l.slice(c) + Vt + g) : l + Vt + (c === -2 ? r : g);
  }
  return [Cs(a, o + (a[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class Ae {
  constructor({ strings: t, _$litType$: e }, s) {
    let n;
    this.parts = [];
    let o = 0, i = 0;
    const r = t.length - 1, l = this.parts, [d, h] = un(t, e);
    if (this.el = Ae.createElement(d, s), Xt.currentNode = this.el.content, e === 2 || e === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (n = Xt.nextNode()) !== null && l.length < r; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const c of n.getAttributeNames()) if (c.endsWith(Ss)) {
          const u = h[i++], g = n.getAttribute(c).split(Vt), y = /([.?@])?(.*)/.exec(u);
          l.push({ type: 1, index: o, name: y[2], strings: g, ctor: y[1] === "." ? bn : y[1] === "?" ? fn : y[1] === "@" ? mn : Qe }), n.removeAttribute(c);
        } else c.startsWith(Vt) && (l.push({ type: 6, index: o }), n.removeAttribute(c));
        if (Ts.test(n.tagName)) {
          const c = n.textContent.split(Vt), u = c.length - 1;
          if (u > 0) {
            n.textContent = We ? We.emptyScript : "";
            for (let g = 0; g < u; g++) n.append(c[g], De()), Xt.nextNode(), l.push({ type: 2, index: ++o });
            n.append(c[u], De());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Ms) l.push({ type: 2, index: o });
      else {
        let c = -1;
        for (; (c = n.data.indexOf(Vt, c + 1)) !== -1; ) l.push({ type: 7, index: o }), c += Vt.length - 1;
      }
      o++;
    }
  }
  static createElement(t, e) {
    const s = ee.createElement("template");
    return s.innerHTML = t, s;
  }
}
function me(a, t, e = a, s) {
  if (t === fe) return t;
  let n = s !== void 0 ? e._$Co?.[s] : e._$Cl;
  const o = Ce(t) ? void 0 : t._$litDirective$;
  return n?.constructor !== o && (n?._$AO?.(!1), o === void 0 ? n = void 0 : (n = new o(a), n._$AT(a, e, s)), s !== void 0 ? (e._$Co ??= [])[s] = n : e._$Cl = n), n !== void 0 && (t = me(a, n._$AS(a, t.values), n, s)), t;
}
class gn {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: s } = this._$AD, n = (t?.creationScope ?? ee).importNode(e, !0);
    Xt.currentNode = n;
    let o = Xt.nextNode(), i = 0, r = 0, l = s[0];
    for (; l !== void 0; ) {
      if (i === l.index) {
        let d;
        l.type === 2 ? d = new Le(o, o.nextSibling, this, t) : l.type === 1 ? d = new l.ctor(o, l.name, l.strings, this, t) : l.type === 6 && (d = new vn(o, this, t)), this._$AV.push(d), l = s[++r];
      }
      i !== l?.index && (o = Xt.nextNode(), i++);
    }
    return Xt.currentNode = ee, n;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class Le {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, s, n) {
    this.type = 2, this._$AH = _, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = n, this._$Cv = n?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = me(this, t, e), Ce(t) ? t === _ || t == null || t === "" ? (this._$AH !== _ && this._$AR(), this._$AH = _) : t !== this._$AH && t !== fe && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : pn(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== _ && Ce(this._$AH) ? this._$AA.nextSibling.data = t : this.T(ee.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: s } = t, n = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = Ae.createElement(Cs(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === n) this._$AH.p(e);
    else {
      const o = new gn(n, this), i = o.u(this.options);
      o.p(e), this.T(i), this._$AH = o;
    }
  }
  _$AC(t) {
    let e = Xa.get(t.strings);
    return e === void 0 && Xa.set(t.strings, e = new Ae(t)), e;
  }
  k(t) {
    va(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, n = 0;
    for (const o of t) n === e.length ? e.push(s = new Le(this.O(De()), this.O(De()), this, this.options)) : s = e[n], s._$AI(o), n++;
    n < e.length && (this._$AR(s && s._$AB.nextSibling, n), e.length = n);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const s = Va(t).nextSibling;
      Va(t).remove(), t = s;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class Qe {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, n, o) {
    this.type = 1, this._$AH = _, this._$AN = void 0, this.element = t, this.name = e, this._$AM = n, this.options = o, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = _;
  }
  _$AI(t, e = this, s, n) {
    const o = this.strings;
    let i = !1;
    if (o === void 0) t = me(this, t, e, 0), i = !Ce(t) || t !== this._$AH && t !== fe, i && (this._$AH = t);
    else {
      const r = t;
      let l, d;
      for (t = o[0], l = 0; l < o.length - 1; l++) d = me(this, r[s + l], e, l), d === fe && (d = this._$AH[l]), i ||= !Ce(d) || d !== this._$AH[l], d === _ ? t = _ : t !== _ && (t += (d ?? "") + o[l + 1]), this._$AH[l] = d;
    }
    i && !n && this.j(t);
  }
  j(t) {
    t === _ ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class bn extends Qe {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === _ ? void 0 : t;
  }
}
class fn extends Qe {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== _);
  }
}
class mn extends Qe {
  constructor(t, e, s, n, o) {
    super(t, e, s, n, o), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = me(this, t, e, 0) ?? _) === fe) return;
    const s = this._$AH, n = t === _ && s !== _ || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, o = t !== _ && (s === _ || n);
    n && this.element.removeEventListener(this.name, this, s), o && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class vn {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    me(this, t);
  }
}
const yn = ma.litHtmlPolyfillSupport;
yn?.(Ae, Le), (ma.litHtmlVersions ??= []).push("3.3.3");
const wn = (a, t, e) => {
  const s = e?.renderBefore ?? t;
  let n = s._$litPart$;
  if (n === void 0) {
    const o = e?.renderBefore ?? null;
    s._$litPart$ = n = new Le(t.insertBefore(De(), o), o, void 0, e ?? {});
  }
  return n._$AI(a), n;
};
const ya = globalThis;
class Dt extends de {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = wn(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return fe;
  }
}
Dt._$litElement$ = !0, Dt.finalized = !0, ya.litElementHydrateSupport?.({ LitElement: Dt });
const xn = ya.litElementPolyfillSupport;
xn?.({ LitElement: Dt });
(ya.litElementVersions ??= []).push("4.2.2");
const $n = { attribute: !0, type: String, converter: Fe, reflect: !1, hasChanged: fa }, kn = (a = $n, t, e) => {
  const { kind: s, metadata: n } = e;
  let o = globalThis.litPropertyMetadata.get(n);
  if (o === void 0 && globalThis.litPropertyMetadata.set(n, o = /* @__PURE__ */ new Map()), s === "setter" && ((a = Object.create(a)).wrapped = !0), o.set(e.name, a), s === "accessor") {
    const { name: i } = e;
    return { set(r) {
      const l = t.get.call(this);
      t.set.call(this, r), this.requestUpdate(i, l, a, !0, r);
    }, init(r) {
      return r !== void 0 && this.C(i, void 0, a, r), r;
    } };
  }
  if (s === "setter") {
    const { name: i } = e;
    return function(r) {
      const l = this[i];
      t.call(this, r), this.requestUpdate(i, l, a, !0, r);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function B(a) {
  return (t, e) => typeof e == "object" ? kn(a, t, e) : ((s, n, o) => {
    const i = n.hasOwnProperty(o);
    return n.constructor.createProperty(o, s), i ? Object.getOwnPropertyDescriptor(n, o) : void 0;
  })(a, t, e);
}
function G(a) {
  return B({ ...a, state: !0, attribute: !1 });
}
const _n = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, Roboto, "Helvetica Neue", sans-serif', wa = At`
  :host {
    font-family: ${ce(_n)};
    font-feature-settings: "tnum" 1;
    -webkit-font-smoothing: antialiased;
  }
`;
var Sn = Object.defineProperty, xa = (a, t, e, s) => {
  for (var n = void 0, o = a.length - 1, i; o >= 0; o--)
    (i = a[o]) && (n = i(t, e, n) || n);
  return n && Sn(t, e, n), n;
};
let Wt;
const Ea = class Ea extends Dt {
  constructor() {
    super(...arguments), this.label = "", this.text = "", this.open = !1, this.onKey = (t) => {
      this.open && t.key === "Escape" && (this.open = !1);
    };
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("keydown", this.onKey);
  }
  disconnectedCallback() {
    document.removeEventListener("keydown", this.onKey), Wt === this && (Wt = void 0), this.open = !1, super.disconnectedCallback();
  }
  /** Closes the bubble (the card can close it, e.g. when it switches a tab). */
  close() {
    this.open = !1;
  }
  updated(t) {
    t.has("open") && (this.open ? (Wt && Wt !== this && Wt.close(), Wt = this) : Wt === this && (Wt = void 0));
  }
  render() {
    return m`<button type="button" aria-label=${this.label} aria-expanded=${this.open ? "true" : "false"} @click=${() => {
      this.open = !this.open;
    }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2"></circle><path d="M12 11v5.2"></path><circle cx="12" cy="7.6" r="0.7"></circle></svg>
      </button>${this.open ? m`<div class="note" role="note" @click=${() => {
      this.open = !1;
    }}>${this.text}</div>` : _}`;
  }
};
Ea.styles = [
  wa,
  At`
      :host {
        display: inline-flex;
        flex: none;
      }
      button {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        margin: -13px -13px -13px 0;
        padding: 0;
        border: 0;
        border-radius: 22px;
        background: none;
        cursor: pointer;
      }
      button:focus-visible {
        outline: 2px solid var(--hdk-accent, #0a84ff);
        outline-offset: -6px;
      }
      svg {
        width: 18px;
        height: 18px;
        fill: none;
        stroke: var(--hdk-secondary, #98989f);
        stroke-width: 1.8;
        stroke-linecap: round;
      }
      svg circle:last-child {
        fill: var(--hdk-secondary, #98989f);
        stroke: none;
      }
      .note {
        position: absolute;
        z-index: 5;
        inset: 48px 12px auto;
        padding: 12px 14px;
        border-radius: 14px;
        background: var(--hdk-bubble, #3a3a3c);
        box-shadow: 0 8px 24px var(--hdk-pop-shadow, rgb(0 0 0 / 55%));
        color: var(--hdk-bubble-text, #ffffff);
        font-size: 13px;
        line-height: 19px;
        text-align: left;
        cursor: pointer;
      }
    `
];
let ve = Ea;
xa([
  B()
], ve.prototype, "label");
xa([
  B()
], ve.prototype, "text");
xa([
  G()
], ve.prototype, "open");
var Mn = Object.defineProperty, xe = (a, t, e, s) => {
  for (var n = void 0, o = a.length - 1, i; o >= 0; o--)
    (i = a[o]) && (n = i(t, e, n) || n);
  return n && Mn(t, e, n), n;
};
const ja = class ja extends Dt {
  constructor() {
    super(...arguments), this.fraction = 0, this.size = 40, this.stroke = 6, this.num = "", this.unit = "", this.label = "";
  }
  render() {
    const { size: t, stroke: e } = this, s = (t - e) / 2, n = 2 * Math.PI * s, o = Math.min(1, Math.max(0, Number.isFinite(this.fraction) ? this.fraction : 0)), i = t / 2;
    return m`<div class="ring" style="width:${t}px;height:${t}px" role="img" aria-label=${this.label}>
      <svg viewBox="0 0 ${t} ${t}" aria-hidden="true">
        <circle class="track" cx=${i} cy=${i} r=${s} fill="none" stroke-width=${e}></circle>
        <circle
          class="fill"
          cx=${i}
          cy=${i}
          r=${s}
          fill="none"
          stroke-width=${e}
          stroke-linecap="round"
          stroke-dasharray="${(n * o).toFixed(1)} ${n.toFixed(1)}"
          transform="rotate(-90 ${i} ${i})"
        ></circle>
      </svg>
      ${this.num ? m`<span class="num ${this.unit ? "with-unit" : ""}" style="font-size:${Math.round(t * (t <= 44 ? 0.3 : 0.27))}px">${this.num}</span>${this.unit ? m`<span class="unit">${this.unit}</span>` : _}` : _}
    </div>`;
  }
};
ja.styles = At`
    :host {
      display: inline-block;
      position: relative;
      flex: none;
      line-height: 0;
    }
    .ring {
      position: relative;
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    .track {
      stroke: var(--hdk-ring-track, rgb(118 118 128 / 24%));
    }
    .fill {
      stroke: var(--hdk-ring-fill, var(--hdk-accent, #0a84ff));
    }
    .num,
    .unit {
      position: absolute;
      inset: 50% 0 auto;
      text-align: center;
    }
    .num {
      transform: translateY(-50%);
      color: var(--hdk-ring-text, currentColor);
      font-weight: 700;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
    /* With a unit the number rises a little to make room for it under the number. */
    .num.with-unit {
      transform: translateY(-62%);
    }
    .unit {
      margin-top: 8px;
      color: var(--hdk-ring-sub, var(--hdk-secondary, #98989f));
      font-size: 10px;
      line-height: 1;
    }
  `;
let Ft = ja;
xe([
  B({ type: Number })
], Ft.prototype, "fraction");
xe([
  B({ type: Number })
], Ft.prototype, "size");
xe([
  B({ type: Number })
], Ft.prototype, "stroke");
xe([
  B()
], Ft.prototype, "num");
xe([
  B()
], Ft.prototype, "unit");
xe([
  B()
], Ft.prototype, "label");
class ta {
  /** `times` is read at every press, so changed properties apply at once. */
  constructor(t) {
    this.times = t, this.pressing = !1, this.fired = !1;
  }
  /** A press began: `onHold` runs when it lasts `holdMs`. */
  start(t) {
    window.clearTimeout(this.timer), this.pressing = !0, this.fired = !1, this.timer = window.setTimeout(() => {
      this.fired = !0, this.last = void 0, t();
    }, this.times().holdMs);
  }
  /** The pointer was lifted or left: a hold that has not fired yet is cancelled. */
  release() {
    window.clearTimeout(this.timer);
  }
  /** The press was interrupted (pointercancel, leaving the control): nothing follows. */
  cancel() {
    window.clearTimeout(this.timer), this.pressing = !1, this.fired = !1;
  }
  /**
   * The press ended in a tap on `key` at `time` (ms, monotonic). "none": the press was a hold that
   * has fired already (or no press began); "double": the second tap of `key` within `doubleTapMs`;
   * "single": the first tap, remembered for a following second one.
   */
  tap(t, e) {
    window.clearTimeout(this.timer);
    const s = this.pressing, n = this.fired;
    return this.pressing = !1, this.fired = !1, !s || n ? "none" : this.last && this.last.key === t && e - this.last.time <= this.times().doubleTapMs ? (this.last = void 0, "double") : (this.last = { key: t, time: e }, "single");
  }
  /** Whether `key` was tapped once and no second tap has followed yet. */
  pending(t) {
    return this.last?.key === t;
  }
  /** Forget the remembered first tap (a hint was shown, the action was sent …). */
  forget() {
    this.last = void 0;
  }
  dispose() {
    window.clearTimeout(this.timer), this.pressing = !1, this.fired = !1, this.last = void 0;
  }
}
class $a {
  constructor(t) {
    this.host = t, this.nudge = !1, this.hint = !1;
  }
  show(t) {
    this.nudge = !0, this.hint = !0, window.clearTimeout(this.nudgeTimer), window.clearTimeout(this.hintTimer), this.nudgeTimer = window.setTimeout(() => {
      this.nudge = !1, this.host.requestUpdate();
    }, 450), this.hintTimer = window.setTimeout(() => {
      this.hint = !1, this.host.requestUpdate();
    }, t * 1e3), this.host.requestUpdate();
  }
  hide() {
    window.clearTimeout(this.nudgeTimer), window.clearTimeout(this.hintTimer), this.nudge = !1, this.hint = !1, this.host.requestUpdate();
  }
  dispose() {
    window.clearTimeout(this.nudgeTimer), window.clearTimeout(this.hintTimer);
  }
}
const ka = At`
  .hint {
    position: absolute;
    z-index: 6;
    right: 0;
    padding: 8px 12px;
    border-radius: 12px;
    background: var(--hdk-bubble, #3a3a3c);
    color: var(--hdk-bubble-text, #ffffff);
    box-shadow: 0 6px 20px rgb(0 0 0 / 55%);
    font-size: 13px;
    line-height: 18px;
    width: max-content;
    max-width: 240px;
    pointer-events: none;
    animation: hint-in 0.18s ease-out;
  }
  .hint.below {
    top: calc(100% + 10px);
  }
  .hint.above {
    bottom: calc(100% + 4px);
  }
  .hint.center {
    right: auto;
    left: 50%;
    transform: translateX(-50%);
    animation-name: hint-in-center;
  }
  .hint i {
    position: absolute;
    width: 10px;
    height: 10px;
    border-radius: 2px;
    background: var(--hdk-bubble, #3a3a3c);
    transform: rotate(45deg);
  }
  .hint.below i {
    top: -5px;
  }
  .hint.above i {
    bottom: -5px;
  }
  .hint.end i {
    right: var(--arrow, 25px);
  }
  .hint.center i {
    left: 50%;
    margin-left: -5px;
  }
  @keyframes hint-in {
    from {
      opacity: 0;
      transform: scale(0.96);
    }
    to {
      opacity: 1;
    }
  }
  @keyframes hint-in-center {
    from {
      opacity: 0;
      transform: translateX(-50%) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translateX(-50%);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .hint {
      animation: none;
    }
  }
`;
var Tn = Object.defineProperty, wt = (a, t, e, s) => {
  for (var n = void 0, o = a.length - 1, i; o >= 0; o--)
    (i = a[o]) && (n = i(t, e, n) || n);
  return n && Tn(t, e, n), n;
};
const za = class za extends Dt {
  constructor() {
    super(...arguments), this.options = [], this.value = "", this.label = "", this.disabled = !1, this.pending = !1, this.compact = !1, this.wrap = !1, this.guarded = !1, this.holdMs = 550, this.doubleTapMs = 400, this.hintSeconds = 3, this.hint = "Press and hold, drag, or tap twice.", this._dx = 0, this._dragging = !1, this.hints = new $a(this), this.nudgeIndex = 0, this.gesture = new ta(() => ({ holdMs: this.holdMs, doubleTapMs: this.doubleTapMs })), this.swallowClick = !1;
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.gesture.dispose(), this.hints.dispose();
  }
  render() {
    const t = this.options.findIndex((r) => r.value === this.value), e = this.options.filter((r) => !r.disabled), s = this.options[t]?.value ?? e[0]?.value, n = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, o = this.hints.nudge && !n ? Math.sign(this.nudgeIndex - t) * 14 : 0, i = this._dragging ? this._dx : o;
    return m`<div
        class="track ${this.compact ? "compact" : ""} ${this.guarded ? "guarded" : ""} ${this._dragging ? "dragging" : ""} ${this.options.some((r) => r.detail) ? "tall" : ""} ${this.wrap ? "wrap" : !this.compact && this.options.length >= 5 ? "many" : ""} ${this.disabled ? "off" : ""}"
        role="radiogroup"
        aria-busy=${this.pending ? "true" : _}
        aria-label=${this.label}
        style="--n:${Math.max(1, this.options.length)};--i:${Math.max(0, t)};--dx:${i}px"
        @keydown=${this.onKey}
        @pointerdown=${this.onDown}
        @pointermove=${this.onMove}
        @pointerup=${this.onUp}
        @pointercancel=${this.onCancel}
        @contextmenu=${(r) => this.guarded && r.preventDefault()}
      >
        <span class="thumb" aria-hidden="true" ?hidden=${t < 0}></span>
        ${this.options.map(
      (r, l) => m`<button
            type="button"
            role="radio"
            aria-checked=${r.value === this.value ? "true" : "false"}
            tabindex=${r.value === s ? 0 : -1}
            ?disabled=${this.disabled || r.disabled}
            data-value=${r.value}
            data-index=${l}
            @click=${(d) => this.onClick(d, r.value, l)}
          >
            <span>${r.label}</span>${r.detail ? m`<span class="detail">${r.detail}</span>` : null}
          </button>`
    )}
      </div>
      <span class="sr" aria-live="polite">${this.hints.hint ? this.hint : ""}</span>
      ${this.hints.hint ? m`<div class="hint above ${this.compact ? "end" : "center"}" aria-hidden="true"><i></i><span style="position: relative">${this.hint}</span></div>` : null}`;
  }
  select(t) {
    this.disabled || t === this.value || (this.gesture.release(), this.hints.hide(), this.dispatchEvent(new CustomEvent("hdk-select", { detail: { value: t }, bubbles: !0, composed: !0 })));
  }
  onClick(t, e, s) {
    if (this.disabled || e === this.value) return;
    if (!this.guarded) {
      this.select(e);
      return;
    }
    if (t.detail === 0) {
      this.gesture.cancel(), this.select(e);
      return;
    }
    const n = this.gesture.tap(String(s), t.timeStamp);
    if (this.swallowClick || n === "none") {
      this.swallowClick = !1;
      return;
    }
    n === "double" ? this.select(e) : (this.nudgeIndex = s, this.hints.show(this.hintSeconds));
  }
  onDown(t) {
    if (!this.guarded || this.disabled || t.button > 0) return;
    const e = t.currentTarget, s = this.options.findIndex((r) => r.value === this.value);
    this.swallowClick = !1, this.drag = { x: t.clientX, width: (e.getBoundingClientRect().width - 6) / Math.max(1, this.options.length), index: s, moved: !1, id: t.pointerId };
    const n = t.target.closest("button[data-index]"), o = n ? Number(n.dataset.index) : -1, i = o >= 0 && o !== s && !this.options[o]?.disabled;
    this.gesture.start(() => {
      i && (this.drag = void 0, this.select(this.options[o].value));
    });
  }
  onMove(t) {
    const e = this.drag;
    if (!e || e.id !== t.pointerId) return;
    const s = t.clientX - e.x;
    if (!e.moved && Math.abs(s) < 6) return;
    e.moved || (e.moved = !0, this.gesture.release(), this.hints.hide(), t.currentTarget.setPointerCapture?.(t.pointerId));
    const n = this.options.length - 1;
    this._dx = Math.max(-e.index * e.width, Math.min((n - e.index) * e.width, s)), this._dragging = !0;
  }
  onUp(t) {
    const e = this.drag;
    if (this.gesture.release(), !e || e.id !== t.pointerId || (this.drag = void 0, !e.moved)) return;
    this.swallowClick = !0;
    const s = Math.max(0, Math.min(this.options.length - 1, e.index + Math.round(this._dx / e.width)));
    this._dx = 0, this._dragging = !1;
    const n = this.options[s];
    n && !n.disabled && s !== e.index && this.select(n.value);
  }
  onCancel() {
    this.gesture.cancel(), this.drag = void 0, this._dx = 0, this._dragging = !1;
  }
  onKey(t) {
    if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(t.key)) return;
    const s = this.options.filter((r) => !r.disabled);
    if (!s.length) return;
    const n = s.findIndex((r) => r.value === this.value), o = t.key === "ArrowRight" || t.key === "ArrowDown" ? 1 : -1, i = s[(n + o + s.length) % s.length];
    t.preventDefault(), this.select(i.value), this.updateComplete.then(() => this.renderRoot.querySelector(`[data-value="${i.value}"]`)?.focus());
  }
};
za.styles = [
  ka,
  At`
      :host {
        position: relative;
        display: block;
      }
      .track {
        position: relative;
        display: grid;
        grid-template-columns: repeat(var(--n), minmax(0, 1fr));
        box-sizing: border-box;
        min-height: 48px;
        padding: 3px;
        border-radius: 999px;
        background: var(--hdk-track, #2c2c2e);
        user-select: none;
        -webkit-user-select: none;
      }
      .track.guarded {
        touch-action: pan-y;
      }
      .track.compact {
        min-height: 40px;
        background: var(--hdk-track-compact, #3a3a3c);
      }
      .track.tall {
        min-height: 66px;
      }
      .track.wrap button {
        padding: 0 4px;
        font-size: 13px;
        line-height: 16px;
        text-align: center;
      }
      /* Five and more options: a smaller text and a narrower padding, so neighbouring labels do not touch („Střední“, „Vysoká“). */
      .track.many button {
        padding: 0 4px;
        font-size: 15px;
        line-height: 20px;
      }
      /* A control that cannot be used now does not look chosen: the thumb fades with the labels. */
      .track.off .thumb {
        opacity: 0.5;
        box-shadow: none;
      }
      .thumb {
        position: absolute;
        top: 3px;
        bottom: 3px;
        left: 3px;
        width: calc((100% - 6px) / var(--n));
        box-sizing: border-box;
        border-radius: 999px;
        background: var(--hdk-seg-thumb, #fff);
        box-shadow: 0 2px 6px rgb(0 0 0 / 30%);
        transform: translateX(calc(var(--i) * 100% + var(--dx, 0px)));
        transition: transform 0.28s cubic-bezier(0.3, 1.2, 0.5, 1);
      }
      .track.dragging .thumb {
        transition: none;
      }
      :host([pending]) .thumb {
        animation: hdk-seg-pending 1.3s ease-in-out infinite alternate;
      }
      @keyframes hdk-seg-pending {
        to {
          opacity: 0.45;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host([pending]) .thumb {
          animation: none;
          outline: 1.5px dashed var(--hdk-accent, #0a84ff);
          outline-offset: -1.5px;
        }
      }
      .thumb[hidden] {
        display: none;
      }
      button {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-width: 0;
        min-height: 44px;
        padding: 0 8px;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: var(--hdk-seg-text, #ebebf5);
        font: inherit;
        font-size: 17px;
        font-weight: 400;
        line-height: 22px;
        cursor: pointer;
        transition: color 0.2s;
        touch-action: manipulation;
        -webkit-touch-callout: none;
      }
      .track.compact button {
        min-height: 34px;
        padding: 0 2px;
        font-size: 14px;
        line-height: 20px;
      }
      .track.guarded button {
        touch-action: pan-y;
      }
      button .detail {
        font-size: 13px;
        line-height: 18px;
      }
      button[aria-checked="true"] {
        color: var(--hdk-seg-selected, #000);
        font-weight: 600;
      }
      button:focus-visible {
        outline: 2px solid var(--hdk-accent, #0a84ff);
        outline-offset: -3px;
      }
      button:disabled {
        cursor: default;
        opacity: 0.5;
      }
      .sr {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
      @media (prefers-reduced-motion: reduce) {
        .thumb,
        button {
          transition: none;
        }
      }
    `
];
let ut = za;
wt([
  B({ attribute: !1 })
], ut.prototype, "options");
wt([
  B()
], ut.prototype, "value");
wt([
  B()
], ut.prototype, "label");
wt([
  B({ type: Boolean })
], ut.prototype, "disabled");
wt([
  B({ type: Boolean, reflect: !0 })
], ut.prototype, "pending");
wt([
  B({ type: Boolean })
], ut.prototype, "compact");
wt([
  B({ type: Boolean })
], ut.prototype, "wrap");
wt([
  B({ type: Boolean })
], ut.prototype, "guarded");
wt([
  B({ type: Number })
], ut.prototype, "holdMs");
wt([
  B({ type: Number })
], ut.prototype, "doubleTapMs");
wt([
  B({ type: Number })
], ut.prototype, "hintSeconds");
wt([
  B()
], ut.prototype, "hint");
wt([
  G()
], ut.prototype, "_dx");
wt([
  G()
], ut.prototype, "_dragging");
var Dn = Object.defineProperty, se = (a, t, e, s) => {
  for (var n = void 0, o = a.length - 1, i; o >= 0; o--)
    (i = a[o]) && (n = i(t, e, n) || n);
  return n && Dn(t, e, n), n;
};
const Cn = 100, An = 0.6, Ln = 6, Ba = class Ba extends Dt {
  constructor() {
    super(...arguments), this.open = !1, this.heading = "", this.sub = "", this.closeLabel = "Close", this.wide = !1, this.dragY = 0, this.dragging = !1, this.touchOnSlider = !1, this.keydown = (t) => {
      if (t.key === "Escape") {
        t.stopPropagation(), this.close();
        return;
      }
      if (t.key !== "Tab") return;
      const e = this.focusable();
      if (!e.length) return;
      const s = t.composedPath(), n = e.findIndex((i) => s.includes(i)), o = t.shiftKey ? e[n <= 0 ? e.length - 1 : n - 1] : e[n === -1 || n === e.length - 1 ? 0 : n + 1];
      t.preventDefault(), o.focus();
    }, this.touchStart = (t) => {
      this.touchY = t.touches[0]?.clientY, this.touchOnSlider = t.composedPath().some((e) => e instanceof HTMLElement && (e.localName.endsWith("-slider") || "drag" in e.dataset || e instanceof HTMLInputElement && e.type === "range"));
    }, this.touchMove = (t) => {
      !this.touchOnSlider && t.cancelable && this.cannotScroll(t, (t.touches[0]?.clientY ?? 0) - (this.touchY ?? 0)) && t.preventDefault();
    }, this.wheel = (t) => {
      t.cancelable && !t.ctrlKey && this.cannotScroll(t, -t.deltaY) && t.preventDefault();
    }, this.dragStart = (t) => {
      t.button === 0 && (this.drag = { pointerId: t.pointerId, startY: t.clientY, startTime: performance.now() });
    }, this.dragMove = (t) => {
      const e = this.drag;
      if (!e || e.pointerId !== t.pointerId) return;
      const s = t.clientY - e.startY;
      if (!this.dragging) {
        if (s < Ln) return;
        this.dragging = !0, t.currentTarget.setPointerCapture(t.pointerId);
      }
      this.dragY = Math.max(0, s);
    }, this.dragEnd = (t) => {
      const e = this.drag;
      if (this.drag = void 0, !e || !this.dragging) return;
      this.dragging = !1;
      const s = Math.max(0, t.clientY - e.startY), n = s / Math.max(1, performance.now() - e.startTime);
      t.type === "pointerup" && (s > Cn || n > An) ? this.close() : this.dragY = 0;
    };
  }
  willUpdate(t) {
    if (t.has("open") && this.open && !t.get("open")) {
      let e = document.activeElement;
      for (; e?.shadowRoot?.activeElement; ) e = e.shadowRoot.activeElement;
      this.returnFocus = e, this.dragY = 0;
    }
  }
  updated(t) {
    t.has("open") && (this.open ? this.renderRoot.querySelector(".panel")?.focus() : t.get("open") && (this.returnFocus?.focus?.(), this.returnFocus = void 0));
  }
  close() {
    this.dispatchEvent(new CustomEvent("hdk-close", { bubbles: !0, composed: !0 }));
  }
  /** The focusable elements of the sheet: its ✕ and the slotted content, inside shadow roots too (the controls of the kit). */
  focusable() {
    const t = 'button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), [tabindex]:not([tabindex="-1"])', e = (n) => [...n.querySelectorAll("*")].flatMap((o) => [
      ...o.matches(t) ? [o] : [],
      ...o.shadowRoot ? e(o.shadowRoot) : []
    ]), s = this.renderRoot.querySelector(".close");
    return [...s ? [s] : [], ...e(this).filter((n) => n.getClientRects().length > 0)];
  }
  /** `movement` > 0 pulls the content down (towards its top), < 0 up. Outside the sheet nothing scrolls. */
  cannotScroll(t, e) {
    const s = this.renderRoot.querySelector(".panel");
    return !s || !t.composedPath().includes(s) ? !0 : !(s.scrollHeight > s.clientHeight + 1) || e > 0 && s.scrollTop <= 0 || e < 0 && s.scrollTop + s.clientHeight >= s.scrollHeight - 1;
  }
  render() {
    return this.open ? m`<div
      class="backdrop"
      part="backdrop"
      style=${`--backdrop-opacity: ${Math.max(0, 1 - this.dragY / 400).toFixed(2)}`}
      @click=${() => this.close()}
      @keydown=${this.keydown}
      @touchstart=${this.touchStart}
      @touchmove=${this.touchMove}
      @wheel=${this.wheel}
    >
      <div
        class="panel ${this.wide ? "wide" : ""} ${this.dragging ? "dragging" : ""}"
        part="sheet"
        style=${this.dragY > 0 ? `transform: translateY(${this.dragY}px)` : ""}
        role="dialog"
        aria-modal="true"
        aria-labelledby="title"
        tabindex="-1"
        @click=${(t) => t.stopPropagation()}
      >
        <div class="top" @pointerdown=${this.dragStart} @pointermove=${this.dragMove} @pointerup=${this.dragEnd} @pointercancel=${this.dragEnd}>
          <div class="grabber" aria-hidden="true"></div>
          <div class="head">
            <div>
              <h2 id="title">${this.heading}</h2>
              ${this.sub ? m`<div class="sub">${this.sub}</div>` : _}
            </div>
            <button type="button" class="close" aria-label=${this.closeLabel} @click=${() => this.close()}>
              <span aria-hidden="true"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8"></path></svg></span>
            </button>
          </div>
        </div>
        <slot></slot>
      </div>
    </div>` : _;
  }
};
Ba.styles = [wa, At`
    :host {
      display: contents;
    }
    .backdrop {
      position: fixed;
      z-index: 9;
      inset: 0;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      background: rgb(0 0 0 / calc(var(--hdk-sheet-backdrop, 60%) * var(--backdrop-opacity, 1)));
      overscroll-behavior: contain;
      touch-action: none;
    }
    .panel {
      box-sizing: border-box;
      width: 100%;
      max-width: 460px;
      max-height: 90vh;
      overflow: auto;
      overscroll-behavior: contain;
      padding: 16px 16px max(16px, env(safe-area-inset-bottom));
      border: 1px solid var(--hdk-sheet-border, rgb(255 255 255 / 10%));
      border-bottom: 0;
      border-radius: 24px 24px 0 0;
      background: var(--hdk-sheet-bg, #1c1c1e);
      color: var(--hdk-sheet-text, #ffffff);
      animation: rise 220ms ease-out;
      transition: transform 220ms ease-out;
    }
    .panel:focus {
      outline: none;
    }
    .panel.dragging {
      transition: none;
    }
    .top {
      margin: -8px -16px 0;
      padding: 8px 16px 0;
      touch-action: none;
      cursor: grab;
    }
    .grabber {
      width: 36px;
      height: 5px;
      margin: 0 auto 10px;
      border-radius: 3px;
      background: var(--hdk-sheet-grabber, rgb(255 255 255 / 28%));
    }
    .head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 12px;
    }
    /* The type scale of DASHBOARD_UX_SYSTEM.md (Písmo): Title 2 22/28 and Subhead 15/20 (uživatel 13. 11. 2026: „Q209 ano“). */
    h2 {
      margin: 0;
      font-size: 22px;
      font-weight: 600;
      line-height: 28px;
    }
    .sub {
      color: var(--hdk-secondary, #9a9aa0);
      font-size: 15px;
      line-height: 20px;
    }
    .close {
      display: flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 44px;
      width: 44px;
      height: 44px;
      margin: -8px -8px 0 0;
      padding: 0;
      border: 0;
      background: none;
      color: var(--hdk-secondary, #9a9aa0);
      cursor: pointer;
    }
    .close span {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: var(--hdk-sheet-button, rgb(118 118 128 / 24%));
    }
    .close svg {
      width: 12px;
      height: 12px;
    }
    .close:focus-visible {
      border-radius: 50%;
      outline: 2px solid var(--hdk-accent, #0a84ff);
      outline-offset: -2px;
    }
    @keyframes rise {
      from {
        transform: translateY(24px);
        opacity: 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .panel {
        animation: none;
        transition: none;
      }
    }
    @media (min-width: 600px) {
      .backdrop {
        align-items: center;
      }
      .panel {
        border-bottom: 1px solid var(--hdk-sheet-border, rgb(255 255 255 / 10%));
        border-radius: 24px;
      }
      .grabber {
        display: none;
      }
    }
    @media (orientation: landscape) and (max-height: 600px) {
      .panel.wide {
        max-width: min(960px, calc(100% - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
        max-height: calc(100% - 16px);
      }
    }
  `];
let Ot = Ba;
se([
  B({ type: Boolean, reflect: !0 })
], Ot.prototype, "open");
se([
  B()
], Ot.prototype, "heading");
se([
  B()
], Ot.prototype, "sub");
se([
  B()
], Ot.prototype, "closeLabel");
se([
  B({ type: Boolean })
], Ot.prototype, "wide");
se([
  G()
], Ot.prototype, "dragY");
se([
  G()
], Ot.prototype, "dragging");
var En = Object.defineProperty, xt = (a, t, e, s) => {
  for (var n = void 0, o = a.length - 1, i; o >= 0; o--)
    (i = a[o]) && (n = i(t, e, n) || n);
  return n && En(t, e, n), n;
};
const Oa = class Oa extends Dt {
  constructor() {
    super(...arguments), this.min = 0, this.max = 100, this.step = 1, this.tickStep = 0, this.value = 0, this.label = "", this.valueText = "", this.minLabel = "", this.maxLabel = "", this.disabled = !1, this.mixed = !1, this.marks = [], this.track = "";
  }
  render() {
    const t = this._drag ?? this.value, e = this.max - this.min || 1, s = Math.max(0, Math.min(1, (t - this.min) / e)), n = this.mixed && this._drag === void 0 ? "0%" : `calc(19px + (100% - 38px) * ${s})`, o = this.mixed && this._drag === void 0 ? this.marks.map((d) => m`<i style="left:${(Math.max(0, Math.min(1, (d - this.min) / e)) * 100).toFixed(2)}%"></i>`) : [], i = this.tickStep || this.step || 1, r = Math.floor(e / i + 1e-9) + 1, l = r >= 2 && r <= 40 ? Array.from({ length: r }, (d, h) => m`<i style="left:${(h * i / e * 100).toFixed(2)}%"></i>`) : [];
    return m`<div class="wrap">
        <input
          type="range"
          min=${this.min}
          max=${this.max}
          step=${this.step}
          .value=${String(t)}
          aria-label=${this.label}
          aria-valuetext=${this.valueText || String(t)}
          ?disabled=${this.disabled}
          class=${this.track ? "painted" : ""}
          style="--fill: ${n}${this.track ? `; --track: ${this.track}` : ""}"
          @input=${this.onInput}
          @change=${this.onChange}
        />
        <div class="ticks" aria-hidden="true">${l}</div>
        ${o.length ? m`<div class="marks" aria-hidden="true">${o}</div>` : null}
      </div>
      ${this.minLabel || this.maxLabel ? m`<div class="ends" aria-hidden="true"><span>${this.minLabel}</span><span>${this.maxLabel}</span></div>` : null}`;
  }
  onInput(t) {
    this._drag = Number(t.target.value), this.dispatchEvent(new CustomEvent("hdk-input", { detail: { value: this._drag }, bubbles: !0, composed: !0 }));
  }
  onChange(t) {
    const e = Number(t.target.value);
    this._drag = void 0, this.dispatchEvent(new CustomEvent("hdk-change", { detail: { value: e }, bubbles: !0, composed: !0 }));
  }
};
Oa.styles = At`
    :host {
      display: block;
    }
    .wrap {
      position: relative;
      height: 52px;
    }
    input {
      -webkit-appearance: none;
      appearance: none;
      display: block;
      box-sizing: border-box;
      width: 100%;
      height: 52px;
      margin: 0;
      padding: 0 14px;
      border-radius: 26px;
      background: var(--hdk-track, #2c2c2e);
      cursor: pointer;
      touch-action: pan-y;
    }
    input:disabled {
      cursor: default;
      opacity: 0.45;
    }
    input::-webkit-slider-runnable-track {
      height: 6px;
      border-radius: 3px;
      background: linear-gradient(to right, var(--hdk-accent, #0a84ff) 0%, var(--hdk-accent, #0a84ff) var(--fill), var(--hdk-bar, rgb(255 255 255 / 14%)) var(--fill), var(--hdk-bar, rgb(255 255 255 / 14%)) 100%);
    }
    input::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      box-sizing: border-box;
      width: 38px;
      height: 24px;
      margin-top: -9px;
      border: 0;
      border-radius: 12px;
      background: #fff;
      box-shadow: 0 2px 6px rgb(0 0 0 / 40%);
    }
    input::-moz-range-track {
      height: 6px;
      border-radius: 3px;
      background: var(--hdk-bar, rgb(255 255 255 / 14%));
    }
    input::-moz-range-progress {
      height: 6px;
      border-radius: 3px;
      background: var(--hdk-accent, #0a84ff);
    }
    input::-moz-range-thumb {
      box-sizing: border-box;
      width: 38px;
      height: 24px;
      border: 0;
      border-radius: 12px;
      background: #fff;
      box-shadow: 0 2px 6px rgb(0 0 0 / 40%);
    }
    /* A painted bar has a thin outline, so its light end stays visible on the light capsule. */
    input.painted::-webkit-slider-runnable-track {
      background: var(--track);
      box-shadow: inset 0 0 0 1px var(--hdk-track-outline, rgb(128 128 128 / 45%));
    }
    input.painted::-moz-range-track {
      background: var(--track);
      box-shadow: inset 0 0 0 1px var(--hdk-track-outline, rgb(128 128 128 / 45%));
    }
    input.painted::-moz-range-progress {
      background: transparent;
    }
    :host([mixed]) input::-webkit-slider-thumb {
      opacity: 0;
    }
    :host([mixed]) input::-moz-range-thumb {
      opacity: 0;
    }
    :host([mixed]) input::-moz-range-progress {
      background: transparent;
    }
    .marks {
      position: absolute;
      left: 33px;
      right: 33px;
      top: 16px;
      height: 20px;
      pointer-events: none;
    }
    .marks i {
      position: absolute;
      top: 0;
      margin-left: -1.5px;
      width: 3px;
      height: 20px;
      border-radius: 1.5px;
      background: var(--hdk-accent, #0a84ff);
    }
    input:focus-visible {
      outline: 2px solid var(--hdk-accent, #0a84ff);
      outline-offset: 2px;
    }
    /* Ticks at the steps, between the thumb centres at both ends. */
    .ticks {
      position: absolute;
      left: 33px;
      right: 33px;
      bottom: 7px;
      height: 5px;
      pointer-events: none;
    }
    .ticks i {
      position: absolute;
      top: 0;
      margin-left: -1px;
      width: 2px;
      height: 5px;
      border-radius: 1px;
      background: var(--hdk-tick, rgb(255 255 255 / 28%));
    }
    .ends {
      display: flex;
      justify-content: space-between;
      padding: 4px 14px 0;
      color: var(--hdk-secondary, #98989f);
      font-size: 13px;
      line-height: 18px;
    }
  `;
let gt = Oa;
xt([
  B({ type: Number })
], gt.prototype, "min");
xt([
  B({ type: Number })
], gt.prototype, "max");
xt([
  B({ type: Number })
], gt.prototype, "step");
xt([
  B({ type: Number })
], gt.prototype, "tickStep");
xt([
  B({ type: Number })
], gt.prototype, "value");
xt([
  B()
], gt.prototype, "label");
xt([
  B()
], gt.prototype, "valueText");
xt([
  B()
], gt.prototype, "minLabel");
xt([
  B()
], gt.prototype, "maxLabel");
xt([
  B({ type: Boolean })
], gt.prototype, "disabled");
xt([
  B({ type: Boolean, reflect: !0 })
], gt.prototype, "mixed");
xt([
  B({ attribute: !1 })
], gt.prototype, "marks");
xt([
  B()
], gt.prototype, "track");
xt([
  G()
], gt.prototype, "_drag");
var jn = Object.defineProperty, Nt = (a, t, e, s) => {
  for (var n = void 0, o = a.length - 1, i; o >= 0; o--)
    (i = a[o]) && (n = i(t, e, n) || n);
  return n && jn(t, e, n), n;
};
const Na = class Na extends Dt {
  constructor() {
    super(...arguments), this.checked = !1, this.disabled = !1, this.pending = !1, this.label = "", this.guarded = !1, this.holdMs = 550, this.doubleTapMs = 400, this.hintSeconds = 3, this.hintPlacement = "above", this.hint = "Press and hold, or tap twice.", this.hints = new $a(this), this.gesture = new ta(() => ({ holdMs: this.holdMs, doubleTapMs: this.doubleTapMs })), this.release = () => {
      this.gesture.release();
    };
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.gesture.dispose(), this.hints.dispose();
  }
  render() {
    return m`<button
        type="button"
        role="switch"
        class=${this.hints.nudge ? "nudge" : ""}
        aria-checked=${this.checked ? "true" : "false"}
        aria-busy=${this.pending ? "true" : _}
        aria-label=${this.label}
        ?disabled=${this.disabled}
        @click=${this.onClick}
        @pointerdown=${this.onDown}
        @pointerup=${this.release}
        @pointerleave=${this.release}
        @pointercancel=${this.release}
        @contextmenu=${(t) => this.guarded && t.preventDefault()}
      ><span class="thumb"></span></button>
      <span class="sr" aria-live="polite">${this.hints.hint ? this.hint : ""}</span>
      ${this.hints.hint ? m`<div class="hint ${this.hintPlacement} end" aria-hidden="true"><i></i><span style="position: relative">${this.hint}</span></div>` : null}`;
  }
  emit() {
    this.hints.hide(), this.dispatchEvent(new CustomEvent("hdk-toggle", { detail: { checked: !this.checked }, bubbles: !0, composed: !0 }));
  }
  onDown(t) {
    !this.guarded || this.disabled || t.button > 0 || this.gesture.start(() => this.emit());
  }
  onClick(t) {
    if (this.disabled) return;
    if (!this.guarded) {
      this.emit();
      return;
    }
    if (t.detail === 0) {
      this.gesture.cancel(), this.emit();
      return;
    }
    const e = this.gesture.tap("switch", t.timeStamp);
    e === "double" ? this.emit() : e === "single" && this.hints.show(this.hintSeconds);
  }
};
Na.styles = [
  ka,
  At`
      :host {
        position: relative;
        display: inline-block;
        flex: none;
      }
      button {
        position: relative;
        display: block;
        box-sizing: border-box;
        width: 60px;
        height: 32px;
        padding: 0;
        border: 0;
        border-radius: 16px;
        background: var(--hdk-switch-off, rgb(120 120 128 / 36%));
        cursor: pointer;
        transition: background 0.2s;
        touch-action: manipulation;
        -webkit-touch-callout: none;
        user-select: none;
        -webkit-user-select: none;
      }
      button[aria-checked="true"] {
        background: var(--hdk-accent, #0a84ff);
      }
      :host([pending]) button {
        animation: hdk-switch-pending 1.3s ease-in-out infinite alternate;
      }
      @keyframes hdk-switch-pending {
        to {
          opacity: 0.5;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host([pending]) button {
          animation: none;
          outline: 1.5px dashed var(--hdk-accent, #0a84ff);
          outline-offset: 2px;
        }
      }
      /* Invisible extension of the touch target to 44 px. */
      button::after {
        content: "";
        position: absolute;
        inset: -6px -4px;
      }
      .thumb {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 40px;
        height: 26px;
        box-sizing: border-box;
        border-radius: 13px;
        background: #fff;
        box-shadow: 0 2px 6px rgb(0 0 0 / 40%);
        transition: left 0.25s cubic-bezier(0.3, 1.2, 0.5, 1);
      }
      button[aria-checked="true"] .thumb {
        left: 17px;
      }
      /* One tap on a protected switch: the thumb moves toward the new position and back. */
      button.nudge[aria-checked="false"] .thumb {
        left: 9px;
      }
      button.nudge[aria-checked="true"] .thumb {
        left: 11px;
      }
      button:disabled {
        cursor: default;
        opacity: 0.45;
      }
      button:focus-visible {
        outline: 2px solid var(--hdk-accent, #0a84ff);
        outline-offset: 3px;
      }
      .sr {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
      @media (prefers-reduced-motion: reduce) {
        button,
        .thumb {
          transition: none;
        }
        button.nudge[aria-checked="false"] .thumb {
          left: 3px;
        }
        button.nudge[aria-checked="true"] .thumb {
          left: 17px;
        }
      }
    `
];
let _t = Na;
Nt([
  B({ type: Boolean })
], _t.prototype, "checked");
Nt([
  B({ type: Boolean })
], _t.prototype, "disabled");
Nt([
  B({ type: Boolean, reflect: !0 })
], _t.prototype, "pending");
Nt([
  B()
], _t.prototype, "label");
Nt([
  B({ type: Boolean })
], _t.prototype, "guarded");
Nt([
  B({ type: Number })
], _t.prototype, "holdMs");
Nt([
  B({ type: Number })
], _t.prototype, "doubleTapMs");
Nt([
  B({ type: Number })
], _t.prototype, "hintSeconds");
Nt([
  B()
], _t.prototype, "hintPlacement");
Nt([
  B()
], _t.prototype, "hint");
function Ct(a, t = {}) {
  return a.length < 2 ? m`${a[0] ?? _}` : m`<span class="joined ${t.whole ? "whole" : ""}">${a.map(
    (e, s) => m`${s ? m`<span class="joined-sep"><span class="joined-dot">\u00a0·</span> </span>` : _}<span class="joined-part">${e}</span>`
  )}</span>`;
}
function It(a, t = {}) {
  return Ct(a.split(" · "), t);
}
function As(a, t) {
  a.querySelectorAll(".joined").forEach((e) => {
    const s = `${t}|${e.textContent}`;
    if (e.dataset.fit === s) return;
    e.classList.remove("stacked", "flow", "probe");
    const n = [...e.querySelectorAll(":scope > .joined-sep")];
    n.forEach((l) => l.classList.remove("break"));
    const o = [...e.querySelectorAll(":scope > .joined-part")], i = o.map((l) => l.getBoundingClientRect());
    if (!i.length || !i[0].width) {
      delete e.dataset.fit;
      return;
    }
    e.dataset.fit = s;
    const r = n.filter((l, d) => i[d + 1].top > i[d].top + 1);
    if (r.length) {
      if (!e.classList.contains("whole")) {
        e.classList.add("probe");
        const l = o.some((d) => d.scrollWidth > d.clientWidth + 0.5);
        if (e.classList.remove("probe"), l) {
          e.classList.add("flow");
          return;
        }
      }
      e.classList.add("stacked"), r.forEach((l) => l.classList.add("break"));
    }
  });
}
const Ls = At`
  .joined {
    min-width: 0;
  }

  .joined-part {
    white-space: nowrap;
  }

  .joined-only {
    display: none;
  }

  .joined.stacked .joined-only {
    display: inline;
  }

  /* Where the line breaks the dot goes; the space stays, so a copied or read text keeps its words apart. */
  .joined.stacked .joined-sep.break .joined-dot {
    display: none;
  }

  .joined.stacked .joined-sep.break::after {
    content: "\\A";
    white-space: pre;
  }

  /* Measuring only: every part on its own line. */
  .joined.probe {
    display: block;
  }

  .joined.probe .joined-part {
    display: block;
  }

  .joined.flow .joined-part {
    white-space: normal;
  }

  /* A part on its own line that is still too long (measured before the font or the width settled, iPhone) wraps
     rather than pushing the card wider than the screen. */
  .joined.stacked .joined-part {
    white-space: normal;
  }

  .joined.flow .joined-sep {
    white-space: nowrap;
  }
`;
var zn = Object.defineProperty, bt = (a, t, e, s) => {
  for (var n = void 0, o = a.length - 1, i; o >= 0; o--)
    (i = a[o]) && (n = i(t, e, n) || n);
  return n && zn(t, e, n), n;
};
const Ha = class Ha extends Dt {
  constructor() {
    super(...arguments), this.name = "", this.text = "", this.state = "idle", this.kind = "toggle", this.corner = "", this.centered = !1, this.disabled = !1, this.pending = !1, this.label = "", this.guarded = !1, this.holdMs = 550, this.doubleTapMs = 400, this.hintSeconds = 3, this.hint = "Press and hold, or tap twice.", this.hintAlign = "center", this.hints = new $a(this), this.gesture = new ta(() => ({ holdMs: this.holdMs, doubleTapMs: this.doubleTapMs })), this.release = () => {
      this.gesture.release();
    };
  }
  /** The state line is text from parts („WindFree · 24°“): it breaks only at the dot, and the dot goes (Text z částí). */
  updated() {
    As(this.renderRoot, String(Math.round(this.getBoundingClientRect().width)));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.gesture.dispose(), this.hints.dispose();
  }
  render() {
    const t = this.kind === "toggle", e = this.count === void 0 ? null : m`<span class="count">${this.count}</span>`;
    return m`<button
        type="button"
        role=${t ? "switch" : "button"}
        class=${this.hints.nudge ? "nudge" : ""}
        aria-checked=${t ? this.state === "on" ? "true" : "false" : _}
        aria-pressed=${this.kind === "action" && this.pressed !== void 0 ? this.pressed ? "true" : "false" : _}
        aria-busy=${this.pending ? "true" : _}
        aria-haspopup=${this.kind === "open" ? "dialog" : _}
        aria-label=${this.label || _}
        ?disabled=${this.disabled}
        @click=${this.onClick}
        @pointerdown=${this.onDown}
        @pointerup=${this.release}
        @pointerleave=${this.release}
        @pointercancel=${this.release}
        @contextmenu=${(s) => this.protected && s.preventDefault()}
      ><span class="name"><span>${this.name}</span>${this.kind === "open" ? m`<span class="chevron" aria-hidden="true">›</span>` : null}</span>${this.centered ? e : m`<span class="text">${It(this.text)}${e}${this.corner ? m`<span class="corner">${this.corner}</span>` : null}</span>`}</button>
      <span class="sr" aria-live="polite">${this.hints.hint ? this.hint : ""}</span>
      ${this.hints.hint ? m`<div class="hint above ${this.hintAlign}" aria-hidden="true"><i></i><span style="position: relative">${this.hint}</span></div>` : null}`;
  }
  /** Opening a popup changes nothing, so an `open` tile is never protected. */
  get protected() {
    return this.guarded && this.kind !== "open";
  }
  emit() {
    this.hints.hide();
    const [t, e] = this.kind === "toggle" ? ["hdk-toggle", { checked: this.state !== "on" }] : this.kind === "open" ? ["hdk-open", {}] : ["hdk-press", {}];
    this.dispatchEvent(new CustomEvent(t, { detail: e, bubbles: !0, composed: !0 }));
  }
  onDown(t) {
    !this.protected || this.disabled || t.button > 0 || this.gesture.start(() => this.emit());
  }
  onClick(t) {
    if (this.disabled) return;
    if (!this.protected) {
      this.emit();
      return;
    }
    if (t.detail === 0) {
      this.gesture.cancel(), this.emit();
      return;
    }
    const e = this.gesture.tap("tile", t.timeStamp);
    e === "double" ? this.emit() : e === "single" && this.hints.show(this.hintSeconds);
  }
};
Ha.styles = [
  ka,
  Ls,
  At`
      :host {
        position: relative;
        display: block;
        min-width: 0;
        container-type: inline-size;
      }
      button {
        position: relative;
        /* The name starts at the top in every tile of a row, whatever the height of the tallest one. */
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        min-height: 60px;
        margin: 0;
        padding: 10px 12px;
        border: 0;
        border-radius: 12px;
        background: var(--hdk-tile, #1c1c1e);
        color: var(--hdk-tile-text, #fff);
        font: inherit;
        text-align: start;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-touch-callout: none;
        user-select: none;
        -webkit-user-select: none;
      }
      :host([state="off"]) button {
        background: transparent;
        box-shadow: inset 0 0 0 1px var(--hdk-tile-border, rgb(84 84 88 / 65%));
      }
      :host([state="on"]) button {
        background: var(--hdk-tile-on, #0a6ed1);
        color: var(--hdk-tile-on-text, #fff);
        box-shadow: inset 0 0 0 1.5px var(--hdk-tile-on-border, transparent);
      }
      :host([state="mixed"]) button {
        background: var(--hdk-tile-mixed, #17395d);
      }
      /* Sent and on its way: the fill goes between its own and the accent until Home Assistant reports the result. */
      :host([pending]) button {
        animation: hdk-pending 1.3s ease-in-out infinite alternate;
      }
      @keyframes hdk-pending {
        to {
          background: var(--hdk-tile-on, #0a6ed1);
          color: var(--hdk-tile-on-text, #fff);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host([pending]) button {
          animation: none;
          background: var(--hdk-tile-mixed, #17395d);
          /* Not by colour alone: a dashed accent outline marks the command on its way. */
          outline: 1.5px dashed var(--hdk-tile-on, #0a6ed1);
          outline-offset: -1.5px;
        }
      }
      .name {
        display: flex;
        align-items: flex-start;
        gap: 6px;
        font-size: 15px;
        line-height: 20px;
        font-weight: 600;
        overflow-wrap: anywhere;
      }
      .name > span:first-child {
        flex: 1;
        min-width: 0;
      }
      .corner {
        float: right;
        margin-inline-start: 8px;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        color: var(--hdk-secondary, #98989f);
      }
      .chevron {
        flex: none;
        font-weight: 400;
        color: var(--hdk-secondary, #98989f);
      }
      .text {
        display: block;
        font-size: 13px;
        line-height: 18px;
        color: var(--hdk-secondary, #98989f);
      }
      :host([state="on"]) .text,
      :host([state="on"]) .corner,
      :host([state="on"]) .chevron {
        color: var(--hdk-tile-on-sub, #fff);
      }
      :host([centered]) button {
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-height: 52px;
        text-align: center;
      }
      :host([centered]) .name {
        font-size: 17px;
        line-height: 22px;
      }
      :host([centered]) .name > span:first-child {
        flex: 0 1 auto;
      }
      /* A narrow centred tile (four modes in a row on a phone): a smaller name and less padding, so „Chlazení“ and „WindFree“ keep clear of the edges. */
      @container (max-width: 100px) {
        :host([centered]) button {
          padding: 10px 6px;
        }
        :host([centered]) .name {
          font-size: 15px;
          line-height: 20px;
        }
      }
      .count {
        flex: none;
        display: grid;
        place-items: center;
        min-width: 22px;
        height: 22px;
        box-sizing: border-box;
        padding: 0 6px;
        border-radius: 11px;
        background: var(--hdk-tile-badge, rgb(255 255 255 / 16%));
        font-size: 13px;
        line-height: 18px;
        font-weight: 600;
      }
      button:active:not(:disabled),
      button.nudge {
        filter: brightness(1.18);
      }
      button:disabled {
        cursor: default;
        opacity: 0.45;
      }
      button:focus-visible {
        outline: 2px solid var(--hdk-accent, #0a84ff);
        outline-offset: 2px;
      }
      .hint.start {
        right: auto;
        left: 0;
      }
      .hint.start i {
        left: 25px;
      }
      .sr {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `
];
let dt = Ha;
bt([
  B()
], dt.prototype, "name");
bt([
  B()
], dt.prototype, "text");
bt([
  B({ reflect: !0 })
], dt.prototype, "state");
bt([
  B()
], dt.prototype, "kind");
bt([
  B()
], dt.prototype, "corner");
bt([
  B({ type: Number })
], dt.prototype, "count");
bt([
  B({ type: Boolean, reflect: !0 })
], dt.prototype, "centered");
bt([
  B({ type: Boolean })
], dt.prototype, "disabled");
bt([
  B({ type: Boolean, reflect: !0 })
], dt.prototype, "pending");
bt([
  B({ type: Boolean })
], dt.prototype, "pressed");
bt([
  B()
], dt.prototype, "label");
bt([
  B({ type: Boolean })
], dt.prototype, "guarded");
bt([
  B({ type: Number })
], dt.prototype, "holdMs");
bt([
  B({ type: Number })
], dt.prototype, "doubleTapMs");
bt([
  B({ type: Number })
], dt.prototype, "hintSeconds");
bt([
  B()
], dt.prototype, "hint");
bt([
  B()
], dt.prototype, "hintAlign");
function Bn(a) {
  const t = [
    [`${a}-switch`, _t],
    [`${a}-segmented`, ut],
    [`${a}-slider`, gt],
    [`${a}-ring`, Ft],
    [`${a}-tile`, dt],
    [`${a}-sheet`, Ot],
    [`${a}-info`, ve]
  ];
  for (const [e, s] of t)
    customElements.get(e) || customElements.define(e, s);
}
const On = /* @__PURE__ */ new Set(["unavailable", "unknown", ""]);
function Nn(a) {
  return On.has(a);
}
function pt(a, t) {
  return t ? a?.states?.[t] : void 0;
}
function it(a, t) {
  const e = pt(a, t)?.state;
  return e === void 0 || Nn(e) ? void 0 : e;
}
function Hn(a, t) {
  const e = it(a, t);
  if (e === void 0)
    return;
  const s = Number(e);
  return Number.isFinite(s) ? s : void 0;
}
function Es(a) {
  return (a?.locale?.language || a?.language || "").trim();
}
function _a(a) {
  const t = a.toLowerCase().split(/[-_]/)[0];
  return t === "cs" ? "cs" : t === "sv" ? "sv" : "en";
}
function Rn(a, t) {
  return a === "auto" ? _a(Es(t)) : a;
}
function Pn() {
  return _a(document.documentElement.lang || navigator.language || "");
}
function he(a) {
  const t = Math.max(0, Math.floor(Number.isFinite(a) ? a : 0));
  if (t < 1) return "< 1 min";
  if (t < 60) return `${t} min`;
  if (t < 1440) {
    const [n, o] = [Math.floor(t / 60), t % 60];
    return o === 0 ? `${n} h` : `${n} h ${o} min`;
  }
  const [e, s] = [Math.floor(t / 1440), Math.floor(t % 1440 / 60)];
  return s === 0 ? `${e} d` : `${e} d ${s} h`;
}
const Ja = /* @__PURE__ */ new WeakMap(), In = { cs: "cs-CZ", sv: "sv-SE", en: "en" }, Fn = /* @__PURE__ */ new Set(["cs", "de", "fi", "fr", "sk", "sv"]), Wn = {
  comma_decimal: ["en-US", "en"],
  decimal_comma: ["de", "es", "it"],
  space_comma: ["fr", "sv", "cs"],
  quote_decimal: ["de-CH"]
};
function sa(a, t) {
  const e = a?.locale?.[t];
  return typeof e == "string" && e !== "" ? e : "language";
}
function Un(a, t, e) {
  const s = Es(e).replace("_", "-"), n = s !== "" && _a(s) === t ? s : In[t], o = sa(e, "number_format"), i = sa(e, "time_format"), r = sa(e, "date_format"), l = [t, n, o, i, r].join("|");
  let d = Ja.get(a);
  d || (d = /* @__PURE__ */ new Map(), Ja.set(a, d));
  let h = d.get(l);
  return h || (h = Zn(a[t], t, n, o, i, r), d.set(l, h)), h;
}
function Vn(a) {
  try {
    return new Intl.NumberFormat(a), a;
  } catch {
    return "en";
  }
}
function Gn(a, t) {
  if (a === "12")
    return !0;
  if (a === "24")
    return !1;
  const e = a === "system" ? void 0 : t;
  return (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString(e).includes("10");
}
function Zn(a, t, e, s, n, o) {
  const i = Vn(e), r = s === "system" ? void 0 : s === "none" ? "en-US" : Wn[s] ?? i, l = s === "none" ? { useGrouping: !1 } : {}, d = new Intl.NumberFormat(r, { minimumFractionDigits: 1, maximumFractionDigits: 1, ...l }), h = new Intl.NumberFormat(r, { minimumFractionDigits: 2, maximumFractionDigits: 2, ...l }), c = new Intl.NumberFormat(r, { maximumFractionDigits: 1, ...l }), u = new Intl.NumberFormat(r, { maximumFractionDigits: 0, ...l }), g = Gn(n, i), y = g ? "h12" : "h23", v = new Intl.DateTimeFormat(i, { hour: g ? "numeric" : "2-digit", minute: "2-digit", hourCycle: y }), b = new Intl.DateTimeFormat(i, g ? { hour: "numeric", hourCycle: y } : { hour: "2-digit", minute: "2-digit", hourCycle: y }), p = o === "system" ? void 0 : i, f = new Intl.DateTimeFormat(p, { day: "numeric", month: "numeric" }), x = (w) => {
    if (!["DMY", "MDY", "YMD"].includes(o))
      return f.format(w);
    const E = f.formatToParts(w), T = E.find((L) => L.type === "literal")?.value ?? "/", S = E[E.length - 1], A = S?.type === "literal" ? S.value : "", j = E.find((L) => L.type === "day")?.value ?? "", M = E.find((L) => L.type === "month")?.value ?? "";
    return o === "DMY" ? `${j}${T}${M}${A}` : `${M}${T}${j}${A}`;
  }, $ = Fn.has(i.toLowerCase().split("-")[0]) ? " " : "";
  return {
    language: t,
    locale: i,
    t: a,
    one: (w) => d.format(w),
    two: (w) => h.format(w),
    half: (w) => c.format(Math.round(w * 2) / 2),
    tick: (w) => c.format(w),
    whole: (w) => u.format(w),
    percent: (w) => `${w}${$}%`,
    time: (w) => v.format(w),
    hour: (w) => b.format(w),
    day: x
  };
}
const Kn = {
  /** Heading without `title` in the YAML. */
  title: "Energie",
  /** Card picker of Home Assistant. */
  cardDescription: "Energie domu: toky jako Sankey diagram, auto s wallboxem a teplá voda (bojler, zásobník, mísení) s ovládáním.",
  /** Panel headings without `titles.*` in the YAML. */
  titles: { electricity: "Elektřina", car: "BMW i3", water: "Teplá voda" },
  // Words used in many places
  /** A value that is missing, for screen readers ("––" on screen) and in lists of spoken details. */
  noData: "bez dat",
  close: "Zavřít",
  /** Small connecting word of source lists: "ze slunce a baterie". */
  and: "a",
  /** "před 4 min" for the age of a reading. */
  ago: {
    now: "právě teď",
    minutes: (a) => `před ${a} min`,
    hours: (a) => `před ${a} h`,
    days: (a) => `před ${a} d`
  },
  // Sources of energy: "ze slunce", "z baterie a sítě" (from-form first, then the form after "a")
  from: { sun: "ze slunce", bat: "z baterie", grid: "ze sítě" },
  alsoFrom: { sun: "slunce", bat: "baterie", grid: "sítě" },
  /** Names of the sources in lists (car sources). */
  source: { sun: "Slunce", bat: "Baterie", grid: "Síť" },
  // Sentence under the heading of Elektřina
  summary: {
    exportSurplus: "Přebytek jde do sítě",
    sunChargesCar: (a) => `Slunce nabíjí ${a ? "baterii i " : ""}auto`,
    sunChargesBattery: "Slunce nabíjí baterii",
    sunCoversHouse: "Slunce pokrývá dům",
    fromGrid: "Dům jede ze sítě",
    fromBattery: "Dům jede z baterie",
    nothing: "Dům nic neodebírá",
    houseTakes: (a) => `Dům bere ${a}`,
    /** The loads that take most of the energy ("Auto a bojler berou ze sítě"). */
    loadsTake: (a, t) => {
      const e = a.map((n) => ({ house: "dům", car: "auto", boil: "bojler" })[n]), s = e.length > 1 ? `${e.slice(0, -1).join(", ")} a ${e[e.length - 1]}` : e[0];
      return `${s.charAt(0).toUpperCase()}${s.slice(1)} ${e.length > 1 ? "berou" : "bere"} ${t}`;
    }
  },
  // Alerts (Upozornění)
  alerts: {
    heading: "Upozornění",
    blocked: { title: "Nabíjení auta je zablokované", text: "Auto nenabíjí, ani v Boostu. Přebytek ohřívá vodu." },
    boostWallbox: { title: "Boost wallboxu je zapnutý", text: "Auto smí nabíjet i ze sítě a z baterie." },
    boostBoilerGas: "Plynový zásobník je zapnutý, Boost bojleru FVE nemá smysl.",
    boostBoiler: { title: "Boost bojleru je zapnutý", text: "Bojler smí topit i ze sítě a z baterie." }
  },
  // Tiles of the flow diagram
  flowLabel: "Toky energie",
  tile: { sun: "Slunce", bat: "Baterie", grid: "Síť", house: "Dům", car: "Auto", boil: "Bojler", batIn: "Baterie", gridOut: "Do sítě" },
  idle: {
    sun: "bez výroby",
    bat: "nevybíjí",
    grid: "neodebírá",
    house: "bez odběru",
    carDisconnected: "odpojeno",
    carNoState: "bez stavu",
    carConnected: "připojeno",
    boil: "bez ohřevu",
    batIn: "nenabíjí",
    gridOut: "nedodává"
  },
  /** Extra words of the spoken name of a tile. */
  tileSpoken: {
    gridImport: "odběr",
    gridExport: "dodávka",
    houseOther: "ostatní spotřeba",
    charging: "nabíjí",
    heating: "ohřev",
    atReserve: "na rezervě",
    chargeLevel: (a) => `nabití ${a}`,
    temperature: (a) => `teplota ${a}`,
    batteryState: (a) => a ? "vybíjení" : "nabíjení"
  },
  // Popups of the tiles and of the heading
  pop: {
    discharging: (a) => `vybíjí ${a}`,
    charging: (a) => `nabíjí ${a}`,
    importing: (a) => `odebírá ${a}`,
    exporting: (a) => `dodává ${a}`,
    carConnectedIdle: "připojeno, nenabíjí",
    heating: (a) => `ohřev ${a}`,
    level: "Nabití",
    atReserve: "na rezervě",
    temperature: "Teplota",
    rows: {
      discharged: "Dnes vybito",
      charged: "Dnes nabito",
      imported: "Dnes odebráno",
      exported: "Dnes dodáno",
      produced: "Dnes vyrobeno",
      consumed: "Dnes spotřebováno",
      carCharged: "Dnes nabito",
      boilerHeated: "Dnes ohřev"
    },
    day: "Dnes",
    sources: "Zdroje",
    consumption: "Spotřeba",
    fromBattery: "Z baterie",
    fromGrid: "Ze sítě",
    toBattery: "Do baterie"
  },
  // Car panel
  car: {
    charging: (a) => `Nabíjí ${a}`,
    connectedIdle: "Připojeno, nenabíjí",
    connected: "Připojeno",
    // The rule Auto (CURRENT_SPEC.md, Důvod ve stavové větě a scénáře nabíjení): why the car waits, grey after „Připojeno“.
    ending: "Končí nabíjení",
    autoMark: "Auto",
    step: {
      zablokovano: "nabíjení zablokované",
      bez_dat: "pravidlu chybí data",
      auto_nabite: "nabito do cíle",
      dnes_hotovo: "dnes už 2 pokusy, znovu zítra nebo po připojení",
      ceka_baterie: "čeká na nabitou baterii domu",
      ceka_voda: "čeká na dohřátou vodu",
      ceka_slunce: "čeká na slunce",
      ceka_rezervu: "čeká na rezervu baterie domu",
      start: "dům zapíná nabíjení",
      nabiji: "dům zapíná nabíjení",
      start_stin: "dům by teď zapnul, zatím jen zkouška",
      dnes_hotovo_stin: "dům zatím jen zkouší, nenabíjí"
    },
    modeAuto: "sám podle slunce",
    target: "Nabít do",
    targetLabel: "Nabít auto do",
    // Under the charge (uživatel 16. 11. 2026: „→ 75 % za ~40 min“); the time only while charging.
    eta: (a, t) => `${a}${t ? ` za asi ${t}` : ""}`,
    etaFull: "plno",
    etaReached: "nabito do cíle",
    settings: "Nastavení nabíjení",
    // „Co se děje s autem“, the sheet under the title of the car (uživatel 16. 11. 2026).
    info: {
      heading: "Co se děje s autem",
      now: "Teď",
      last: "Naposledy",
      next: "Dál",
      lastEnd: (a, t) => `Boost skončil ${a}: ${t}`,
      lastNone: "Boost zatím neskončil.",
      atEnd: (a) => `auto ${a}`,
      delivered: (a) => `dodáno ${a}`,
      socDrop: (a, t) => `Při konci bylo podle energie ${a}, auto teď hlásí ${t}.`,
      nextBoost: (a) => `Boost skončí, až auto dosáhne ${a} (počítáno z energie z wallboxu), nebo když auto přestane brát. Pak se vrátí předchozí režim.`,
      nextBoostFull: "Boost skončí, až auto přestane brát. Pak se vrátí předchozí režim.",
      nextSurplus: (a) => `Rozjede se samo z přetoku, až bude voda dohřátá a přetok aspoň ${a}. Přetoky nemají cíl: nabíjí, dokud je přetok.`,
      nextBlocked: "Nenabije se, dokud je nabíjení zablokované.",
      nextSolarBlocked: "Z přetoku se nenabije, dokud jsou přetoky zablokované; nabije jen Boost.",
      nextWindow: (a) => `Z přetoku se nabije až v okně ${a}.`,
      nextBattery: (a) => `Nejdřív se nabije baterie domu; pak se auto rozjede, až bude přetok aspoň ${a}. Přetoky nemají cíl.`,
      nextAutoWait: "Dům zapne nabíjení sám, až baterie domu, přebytek a voda splní podmínky pravidla.",
      nextAutoCharging: (a) => `Dům ukončí nabíjení na ${a}, při poklesu baterie domu na dno, nebo když slunce nestačí.`,
      nextShadow: "Pravidlo Auto zatím jen zkouší: nic nezapne, jen zapíše, kdy by nabíjelo.",
      nextDone: "Nic, auto je nabité do cíle.",
      nextDisconnected: (a) => `Po připojení začne nabíjet podle zvoleného režimu (teď ${a}).`,
      today: "Dnes",
      empty: "Dnes se s nabíjením nic nestalo.",
      error: "Historii se nepodařilo načíst.",
      loading: "Načítám historii…",
      timeline: {
        boostOn: "Boost zapnutý",
        houseStart: "Dům zapnul nabíjení",
        boostOff: "Boost skončil",
        charging: "Začalo nabíjet",
        stopped: "Přestalo nabíjet",
        plugged: "Auto připojené",
        unplugged: "Auto odpojené",
        mode: (a) => `režim ${a}`,
        soc: (a) => `auto ${a}`,
        boostTo: (a) => `Boost zapnutý do ${a}`,
        since: (a, t) => `${a} (od včera ${t})`,
        overnight: "Boost běží od včera",
        houseEnd: "Dům ukončil nabíjení",
        delivered: (a) => `dodáno ${a} kWh`,
        wallbox: (a) => `wallbox hlásí ${a}`,
        surplusRuns: (a) => `Nabíjelo z přetoku ${a}× (AZ Router rozjíždí a zastavuje)`,
        until: (a) => `naposledy ${a}`
      }
    },
    targetShort: "do",
    startShort: "rozjezd",
    start: "Rozjezd z přetoku",
    startLabel: "Přetok, od kterého AZ Router rozjede nabíjení",
    startHint: "Celkem za všechny fáze.",
    powerShort: "výkon",
    etaLabel: "cíl",
    duration: (a, t) => a ? `${a} h${t ? ` ${t} min` : ""}` : `${t} min`,
    disconnected: "Odpojeno",
    openDashboard: "Otevřít dashboard auta",
    chargeLevel: (a, t) => `Nabití auta ${a}${t === void 0 ? "" : `, cíl ${t}`}`,
    range: "dojezd",
    limit: (a) => `cíl ${a}`,
    mode: "Režim nabíjení",
    modeLabel: "Režim nabíjení auta",
    modeSurplus: "jen z přebytku",
    // Without the name of the mode, the switch below shows it (uživatel 12. 11. 2026: „Q134 B“); short enough for one
    // line on 320 px („Q138 A“); non-breaking spaces: a conjunction or a one-letter word goes with the next word.
    modeBoost: "i ze sítě a z baterie",
    sourcesTitle: "Odkud auto nabíjí",
    sourcesLabel: "Odkud auto nabíjí, průměr za 5 minut",
    power: "Nabíjecí výkon",
    powerLabel: "Nabíjecí výkon wallboxu"
  },
  /** The two charging and heating modes (segmented control). */
  boostOptions: { off: "Přetoky", on: "Boost" },
  chargeModes: { Přetoky: "Přetoky", Auto: "Auto", Boost: "Boost" },
  /** Why a device does not take the surplus (src/reasons.ts), grey after its state. */
  reasons: {
    blocked: "nabíjení zablokované",
    solarBlocked: "přetoky zablokované",
    outsideWindow: (a) => `mimo okno ${a}`,
    noSun: "bez slunce",
    waterFirst: "přetok ohřívá vodu",
    batteryCharges: "slunce nabíjí baterii",
    littleSurplus: "málo přetoku",
    carNotTaking: "auto nebere",
    heated: "nahřáto",
    batteryFull: "baterie plná",
    inverterMode: (a) => `střídač v režimu ${a}`,
    inverterModes: { off_grid: "Off-grid", backup: "Záloha", eco: "Eco", peak_shaving: "Peak shaving" }
  },
  // Wallbox
  wallbox: {
    title: "Wallbox",
    charging: "nabíjí",
    idle: "nenabíjí",
    disconnected: "odpojeno",
    fromCar: (a) => `data auta ${a}`,
    block: "Zablokovat nabíjení",
    blockOn: "Auto nenabíjí, přebytek ohřívá vodu",
    blockOff: "Auto smí nabíjet",
    priority: "Přednost před bojlerem",
    priorityOn: "V režimu Auto auto nečeká na dohřátou vodu",
    priorityOff: "V režimu Auto auto čeká na dohřátou vodu",
    // Why the Boost of the house ended last (input_text.nabijeni_auta_posledni_konec through wallbox.step, „code|time“).
    lastEnd: (a) => `skončilo ${a}`,
    endReason: {
      dno: "baterie domu na dně",
      slunce: "málo slunce",
      cil: "auto na cíli",
      odmitlo: "auto přestalo brát",
      nezacalo: "auto nezačalo brát",
      odpojeno: "odpojeno",
      blokace: "zablokováno",
      rezim: "změna režimu",
      uzivatel: "Boost vypnut ručně",
      restart: "restart Home Assistantu",
      energie: "pojistka: wallbox dodal energii na cíl",
      wallbox: "vypnuto mimo Home Assistant (aplikace AZ nebo tlačítko wallboxu)"
    }
  },
  // Hot water panel
  water: {
    boilerHeats: (a) => `Bojler ohřívá ${a}`,
    noHeating: "Bez ohřevu",
    boilerTitle: "Bojler (FVE)",
    notHeating: "neohřívá",
    target: (a) => `cíl ${a}`,
    boilerLabel: (a, t, e, s, n) => `Bojler ${a}, ${t}${e === void 0 ? "" : `, cíl ${e}`}, stupnice ${s} až ${n}`,
    heatingWith: (a) => `ohřívá výkonem ${a}`,
    boostMode: "Režim ohřevu bojleru",
    targets: "Cílové teploty",
    targetFlow: "Přetoky",
    targetBoost: "Boost",
    targetFlowHint: "jen z přebytku",
    targetBoostHint: "i ze sítě a z baterie",
    targetsRule: "Přetoky nesmí být pod Boostem.",
    targetSliderLabel: (a) => `Cíl ohřevu bojleru, ${a}`,
    targetSliderSpoken: (a, t) => `${a}, ${t}`,
    targetWhat: (a) => `Cíl ohřevu bojleru (${a})`,
    mixing: "Mísení vody",
    mixingUnclear: "nejasný stav ventilů"
  },
  // Tank (gas)
  tank: {
    title: "Zásobník (plyn)",
    modes: { auto: "Auto", heat: "Manual", off: "Off" },
    modeLabel: "Režim zásobníku",
    temperature: "Teplota",
    sliderLabel: "Teplota zásobníku",
    keepsMinimum: "kotel drží minimum",
    byPlan: "podle plánu",
    hintOff: "zásobník je vypnutý",
    hintManual: "nastavujete ručně",
    hintPlan: "podle plánu; změna přepne na Manual",
    sliderSpoken: (a) => `${a}, nastavená teplota`,
    label: (a, t, e, s) => `Zásobník, ${a}, režim ${t}, naměřená teplota není, stupnice ${e} až ${s}`,
    settingNoData: "nastavení bez dat",
    settingOff: (a) => `vypnuto, kotel drží ${a}`,
    settingSet: (a) => `nastaveno ${a}`
  },
  // Hints of the protected controls (hold or double tap)
  hint: {
    holdOrDouble: "Podržte nebo klepněte dvakrát.",
    holdDragOrDouble: "Podržte, přetáhněte nebo klepněte dvakrát."
  },
  // Feedback under the card
  feedback: {
    noData: (a) => `${a}: entita nehlásí data, nic jsem neodeslal.`,
    rejected: (a) => `${a}: Home Assistant příkaz nepřijal.`,
    unblocked: "Nabíjení bylo zablokované, blokování jsem vypnul, aby boost fungoval.",
    mixingNotSent: "Mísení vody: příkaz se neodeslal."
  },
  // Popup and detail of the battery (CURRENT_SPEC.md, Baterie)
  house: {
    open: "Detail domu",
    detailLabel: "Detail domu",
    title: "Dům",
    back: "Zpět",
    done: "Hotovo",
    nowLabel: "Spotřeba domu teď",
    appliances: "Spotřebiče",
    none: "Žádné spotřebiče",
    running: (a) => `Běží · ${a}`,
    noneHint: (a, t, e) => e ? `Štítek „${a}“ má ${t} zařízení.` : "Home Assistant nepředal registr zařízení a štítků.",
    runningNoCycle: "Odebírá",
    runningLong: (a) => `Běží už ${a}`,
    ended: (a) => `Skončilo · před ${a}`,
    notRunning: "Neběží",
    idle: "neodebírá",
    currentCycle: "Aktuální cyklus",
    chartToday: "Dnes od půlnoci po hodinách",
    lastCycle: "Poslední cyklus",
    endedAt: (a) => `skončil ${a}`,
    todayWord: "dnes",
    yesterday: "včera",
    chartHours: "Spotřeba domu po hodinách",
    chartDays: "Spotřeba domu po dnech",
    sum: "Celkem",
    today: "Dnes",
    nowCol: "Teď",
    totalCol: "Celkem dnes",
    tabsLabel: "Část detailu domu",
    tabs: { now: "Dnes", hist: "Historie" },
    cyclesCount: (a, t) => `${a} ${a === 1 ? "cyklus" : a >= 2 && a <= 4 ? "cykly" : "cyklů"}${t ? ` · ${t} kWh` : ""}`,
    plug: "Zásuvka",
    plugOff: "vypnuta",
    rangeLabel: "Období",
    houseRest: "Ostatní",
    houseTotal: "Dům (celkem)",
    dataFrom: (a) => `Data od ${a}`,
    axisFrom: { "1d": "−24 h", "7d": "−7 d", "30d": "−30 d" },
    axisTo: "teď",
    problem: {
      overcurrent: "Zásuvka hlásí nadproud",
      overheating: "Zásuvka hlásí přehřátí",
      overpowering: "Zásuvka hlásí přetížení",
      overvoltage: "Zásuvka hlásí přepětí"
    }
  },
  bat: {
    open: "Detail baterie",
    back: "Zpět",
    done: "Hotovo",
    title: "Baterie",
    detailLabel: "Detail baterie",
    tabsLabel: "Část detailu baterie",
    tabs: { now: "Dnes", hist: "Historie", health: "Zdraví" },
    rangeLabel: "Období historie",
    ranges: { "1d": "1 den", "7d": "7 dní", "30d": "30 dní" },
    spanLabel: "Rozsah grafu",
    spans: { "6h": "6 h", "24h": "24 h" },
    level: "Nabití",
    levelLabel: (a, t) => `Nabití ${a}, rezerva ${t}`,
    fullIn: (a) => `Plná za asi ${a}`,
    lastsFor: (a) => `Vydrží asi ${a}`,
    today: "Dnes",
    charging: "nabíjení",
    discharging: "vybíjení",
    now: "teď",
    noDataChart: "–– bez dat",
    scrubLabel: "Posun v čase",
    status: { charging: "Nabíjí se", discharging: "Vybíjí se", idle: "Nečinná" },
    live: { power: "Výkon", current: "Proud", voltage: "Napětí", load: "Zátěž", loadSub: "výkon ÷ kapacita", chargeCurrent: "nabíjecí", dischargeCurrent: "vybíjecí", ofBattery: "baterie" },
    levelChart: "Nabití a výkon",
    levelLegend: "nabití",
    energyToday: "Energie dnes",
    charged: "Nabito",
    discharged: "Vybito",
    netStored: (a) => `Čistě uloženo ${a}`,
    net: "čistě",
    energyHours: "Energie po hodinách",
    energyDays: "Denní energie",
    kpi: {
      efficiency: "Účinnost cyklu",
      efficiencySub: "vybito ÷ nabito",
      cycles: "Ekvivalentní cykly",
      cyclesSub: (a) => `vybito ÷ ${a}`,
      lowest: "Nejnižší nabití",
      lowestSub: "minimum nabití",
      peak: "Špička výkonu",
      peakSub: "nabíjení i vybíjení",
      over: (a) => `za ${a}`
    },
    bandsTitle: "Čas v pásmech nabití",
    bandsNote: "Podíl času za zvolené období, z historie nabití.",
    health: {
      ok: "Baterie je v pořádku",
      okSub: "Bez chyb a varování",
      error: (a) => `Chyba ${a}`,
      warning: (a) => `Varování ${a}`,
      problemSub: "Podrobnosti v diagnostice",
      noData: "Bez dat",
      noDataSub: "Baterie neposílá data",
      capacity: "Kapacita",
      capacitySub: (a, t) => `využitelná ≈ ${a} z ${t}`,
      balance: "Vyvážení článků",
      balanceSub: "rozdíl nejnižšího a nejvyššího článku",
      words: { good: "Výborné", ok: "Dobré", warn: "Pozor", fault: "Chyba" },
      temperature: "Teplota",
      temperatureSub: (a) => `nejteplejší článek · rozptyl ${a}`,
      battery: "Baterie",
      inverterAir: "Střídač, vzduch",
      inverterRadiator: "Střídač, chladič",
      life: "Životnost",
      cycles: (a) => `${a} cyklů`,
      lifeSub: (a) => `účinnost celkem ${a}`,
      totalCharged: "Celkem nabito",
      totalDischarged: "Celkem vybito",
      diagnostics: "Diagnostika",
      mode: "Režim",
      chargeLimit: "Limit nabíjení",
      dischargeLimit: "Limit vybíjení",
      errors: "Chyby a varování",
      none: "žádné",
      min: "min",
      max: "max",
      difference: "rozdíl",
      rangeLegend: "min–max",
      excellentZone: (a) => `výborné do ${a}`,
      expand: (a) => `${a}, zobrazit historii`
    }
  },
  // Popup and detail of the sun (CURRENT_SPEC.md, Slunce)
  sun: {
    open: "Detail slunce",
    back: "Zpět",
    done: "Hotovo",
    title: "Slunce",
    detailLabel: "Detail slunce",
    tabsLabel: "Část detailu slunce",
    tabs: { today: "Dnes", hist: "Historie", outlook: "Výhled" },
    producing: "Vyrábí",
    producingWith: (a) => `Vyrábí · ${a}`,
    powerNow: "Výkon teď",
    flowTitle: "Kam teď slunce jde",
    flowNone: "Slunce nikam nejde",
    soFar: "Dnes zatím",
    ofEstimate: (a) => `z odhadu ≈ ${a}`,
    /** The share of the possible production until now, in the panel "Dnes zatím". */
    ofPossibleSoFar: (a) => `${a} možného do teď`,
    ringLabel: (a) => `Hotovo ${a} odhadu dne`,
    started: "Začala",
    ends: "Skončí asi",
    ended: "Skončila",
    startedLong: "Výroba začala",
    sunrise: (a) => `východ slunce ${a}`,
    sunset: (a) => `západ slunce ${a}`,
    peakToday: "Špička dnes",
    at: (a) => `v ${a}`,
    chartTitle: "Výkon dnes",
    chartUnit: "v kW",
    chartLegend: { production: "Výroba", possible: "Možné", forecast: "Předpověď" },
    possibleShort: "možné",
    whereTitle: "Kam dnes slunce šlo",
    whereUnit: "kWh dnes od rána",
    info: "Nápověda",
    hints: {
      chart: "Křivka „možné“ se učí z nejlepších dnů posledního období, takže ví, kdy kolik jde získat. Pásmo předpovědi se zužuje, jak den běží.",
      where: "Slunce, které nešlo do baterie ani do sítě, se mezi dům, auto a bojler dělí podle jejich dnešní spotřeby. Je to odhad ze součtů dne.",
      conf: "Ráno je odhad hodně nepřesný, odpoledne už je téměř jistý. Rozmezí se během dne zužuje.",
      five: (a) => `Pruh ukazuje hodiny dne. Plná žlutá je výkon aspoň ${a}, světlejší žlutá je slabé slunce. Vpravo je odhad v kWh a hodiny s výkonem nad touto hranicí. Čím dál dopředu, tím méně jistě.`,
      eve: "Odhad z předpovědi výroby, z běžné spotřeby domu v tuto dobu (medián posledních dní) a z nastavené metody nabíjení auta. Zpřesňuje se během dne.",
      acc: "Předpověď z rána porovnaná s tím, co se opravdu vyrobilo. Z toho karta počítá, jak moc může být odhad dne vedle."
    },
    weather: { clear: "jasno", partly: "polojasno", cloudy: "zataženo", rain: "déšť", snow: "sníh", fog: "mlha", storm: "bouřky", wind: "vítr" },
    hist: {
      rangeLabel: "Období historie",
      ranges: { "7d": "7 dní", "30d": "30 dní" },
      last: (a) => `Posledních ${a} dní`,
      ofPossible: (a) => `${a} možného`,
      average: (a) => `v průměru ${a} denně`,
      chartTitle: "Výroba po dnech",
      modeLabel: "Zobrazení grafu",
      modes: { total: "Celkem", parts: "Denní doba" },
      production: "Výroba",
      possible: "Možné",
      blocks: ["do 9", "9–11", "11–13", "13–15", "od 15 h"],
      mostIn: (a) => `nejvíc ${a}`,
      best: "Nejlepší den",
      worst: "Nejhorší den",
      peak: "Špička",
      length: "Délka výroby",
      lengthValue: (a) => `${a} h`,
      before7: (a) => `před týdnem ${a} h`,
      before30: (a) => `předchozích 30 dní ${a} h`,
      dayOfPossible: (a, t) => `${a} · ${t} možného`,
      eastWest: "Východ a západ",
      eastWestLabel: (a, t) => `Východ ${a}, západ ${t}`,
      goodDays: "Dobré dny",
      goodOf: (a, t) => `${a} z ${t}`,
      over: (a) => `nad ${a} kWh`,
      accuracyTitle: "Jak se předpověď trefovala",
      accuracyAverage: (a) => `průměrná odchylka, ${a} dní`,
      accuracyLabel: "Předpověď a skutečnost za poslední dny",
      forecast: "Předpověď",
      actual: "Skutečnost"
    },
    outlook: {
      heroTitle: "Dnes celkem, odhad",
      between: (a, t) => `pravděpodobně ${a} až ${t} kWh`,
      certainty: { low: "Jistota nízká", medium: "Jistota střední", high: "Jistota vysoká" },
      fiveTitle: "Pět dní dopředu",
      today: "Dnes",
      strong: (a) => `aspoň ${a}`,
      weak: "slabě",
      below: (a) => `pod ${a}`,
      window: (a, t) => `${a}–${t} h`,
      eveningTitle: "Dnes do večera",
      full: "Baterie plná",
      batteryAt: (a) => `Baterie v ${a}`,
      batteryNow: "Baterie teď",
      sunUntil: (a) => `Slunce do ${a}`,
      houseUntil: (a) => `Dům do ${a}`,
      carSun: "Auto ze slunce",
      dayLength: "Den",
      dayChange: (a) => `${a < 0 ? "−" : "+"}${Math.abs(a)} min za den`,
      bestDay: "Nejlepší den",
      bestSub: (a, t) => `≈ ${a} kWh${t ? ` · ${t}` : ""}`,
      hoursMinutes: (a, t) => `${a} h ${t} min`
    }
  }
}, Yn = {
  title: "Energy",
  cardDescription: "Home energy: flows as a Sankey diagram, the car with its wallbox and hot water (boiler, tank, mixing) with controls.",
  titles: { electricity: "Electricity", car: "BMW i3", water: "Hot water" },
  noData: "no data",
  close: "Close",
  and: "and",
  ago: {
    now: "just now",
    minutes: (a) => `${a} min ago`,
    hours: (a) => `${a} h ago`,
    days: (a) => `${a} d ago`
  },
  from: { sun: "from the sun", bat: "from the battery", grid: "from the grid" },
  alsoFrom: { sun: "the sun", bat: "the battery", grid: "the grid" },
  source: { sun: "Sun", bat: "Battery", grid: "Grid" },
  summary: {
    exportSurplus: "Surplus goes to the grid",
    sunChargesCar: (a) => `The sun charges the ${a ? "battery and the " : ""}car`,
    sunChargesBattery: "The sun charges the battery",
    sunCoversHouse: "The sun covers the house",
    fromGrid: "The house runs on the grid",
    fromBattery: "The house runs on the battery",
    nothing: "The house draws nothing",
    houseTakes: (a) => `The house takes energy ${a}`,
    /** The loads that take most of the energy ("The car and the boiler take energy from the grid"). */
    loadsTake: (a, t) => {
      const e = a.map((n) => `the ${{ house: "house", car: "car", boil: "boiler" }[n]}`), s = e.length > 1 ? `${e.slice(0, -1).join(", ")} and ${e[e.length - 1]}` : e[0];
      return `${s.charAt(0).toUpperCase()}${s.slice(1)} ${e.length > 1 ? "take" : "takes"} energy ${t}`;
    }
  },
  alerts: {
    heading: "Alerts",
    blocked: { title: "Car charging is blocked", text: "The car does not charge, not even in Boost. The surplus heats the water." },
    boostWallbox: { title: "Wallbox Boost is on", text: "The car may also charge from the grid and the battery." },
    boostBoilerGas: "The gas tank is on, so the Boost of the PV boiler makes no sense.",
    boostBoiler: { title: "Boiler Boost is on", text: "The boiler may also heat from the grid and the battery." }
  },
  flowLabel: "Energy flows",
  tile: { sun: "Sun", bat: "Battery", grid: "Grid", house: "House", car: "Car", boil: "Boiler", batIn: "Battery", gridOut: "To grid" },
  idle: {
    sun: "no production",
    bat: "not discharging",
    grid: "not importing",
    house: "no consumption",
    carDisconnected: "unplugged",
    carNoState: "no status",
    carConnected: "plugged in",
    boil: "not heating",
    batIn: "not charging",
    gridOut: "not exporting"
  },
  tileSpoken: {
    gridImport: "import",
    gridExport: "export",
    houseOther: "other consumption",
    charging: "charging",
    heating: "heating",
    atReserve: "at reserve",
    chargeLevel: (a) => `charge ${a}`,
    temperature: (a) => `temperature ${a}`,
    batteryState: (a) => a ? "discharging" : "charging"
  },
  pop: {
    discharging: (a) => `discharging ${a}`,
    charging: (a) => `charging ${a}`,
    importing: (a) => `importing ${a}`,
    exporting: (a) => `exporting ${a}`,
    carConnectedIdle: "plugged in, not charging",
    heating: (a) => `heating ${a}`,
    level: "Charge",
    atReserve: "at reserve",
    temperature: "Temperature",
    rows: {
      discharged: "Discharged today",
      charged: "Charged today",
      imported: "Imported today",
      exported: "Exported today",
      produced: "Produced today",
      consumed: "Consumed today",
      carCharged: "Charged today",
      boilerHeated: "Heated today"
    },
    day: "Today",
    sources: "Sources",
    consumption: "Consumption",
    fromBattery: "From battery",
    fromGrid: "From grid",
    toBattery: "To battery"
  },
  car: {
    charging: (a) => `Charging ${a}`,
    connectedIdle: "Plugged in, not charging",
    connected: "Plugged in",
    ending: "Ending the charge",
    autoMark: "Auto",
    step: {
      zablokovano: "charging blocked",
      bez_dat: "the rule has no data",
      auto_nabite: "charged to the target",
      dnes_hotovo: "2 tries today, again tomorrow or after plugging in",
      ceka_baterie: "waiting for a charged house battery",
      ceka_voda: "waiting for hot water",
      ceka_slunce: "waiting for the sun",
      ceka_rezervu: "waiting for the house battery to reach its reserve",
      start: "the house is starting the charge",
      nabiji: "the house is starting the charge",
      start_stin: "the house would start now, only a trial so far",
      dnes_hotovo_stin: "the house is only trying, not charging"
    },
    modeAuto: "by itself with the sun",
    target: "Charge to",
    targetLabel: "Charge the car to",
    eta: (a, t) => `${a}${t ? ` in about ${t}` : ""}`,
    etaFull: "full",
    etaReached: "charged to the target",
    settings: "Charging settings",
    info: {
      heading: "What the car is doing",
      now: "Now",
      last: "Last",
      next: "Next",
      lastEnd: (a, t) => `Boost ended ${a}: ${t}`,
      lastNone: "No Boost has ended yet.",
      atEnd: (a) => `car ${a}`,
      delivered: (a) => `delivered ${a}`,
      socDrop: (a, t) => `At the end the energy gave ${a}, the car now reports ${t}.`,
      nextBoost: (a) => `Boost ends when the car reaches ${a} (counted from the energy of the wallbox), or when the car stops taking power. Then the previous mode returns.`,
      nextBoostFull: "Boost ends when the car stops taking power. Then the previous mode returns.",
      nextSurplus: (a) => `It starts by itself from the surplus once the water is hot and the surplus reaches ${a}. Surplus has no target: it charges while there is surplus.`,
      nextBlocked: "It will not charge while charging is blocked.",
      nextSolarBlocked: "It will not charge from the surplus while solar charging is blocked; only Boost charges.",
      nextWindow: (a) => `It charges from the surplus only in the window ${a}.`,
      nextBattery: (a) => `First the house battery charges; then the car starts once the surplus reaches ${a}. Surplus has no target.`,
      nextAutoWait: "The house starts charging by itself once the house battery, the surplus and the water meet the rule.",
      nextAutoCharging: (a) => `The house ends charging at ${a}, when the house battery falls to its floor, or when the sun is not enough.`,
      nextShadow: "The rule Auto is only on trial: it starts nothing, it only notes when it would charge.",
      nextDone: "Nothing, the car is charged to the target.",
      nextDisconnected: (a) => `After plugging in it charges by the chosen mode (now ${a}).`,
      today: "Today",
      empty: "Nothing happened with charging today.",
      error: "The history could not be loaded.",
      loading: "Loading the history…",
      timeline: {
        boostOn: "Boost on",
        houseStart: "The house started charging",
        boostOff: "Boost ended",
        charging: "Charging started",
        stopped: "Charging stopped",
        plugged: "Car plugged in",
        unplugged: "Car unplugged",
        mode: (a) => `mode ${a}`,
        soc: (a) => `car ${a}`,
        boostTo: (a) => `Boost on to ${a}`,
        since: (a, t) => `${a} (since yesterday ${t})`,
        overnight: "Boost running since yesterday",
        houseEnd: "The house ended charging",
        delivered: (a) => `delivered ${a} kWh`,
        wallbox: (a) => `the wallbox reports ${a}`,
        surplusRuns: (a) => `Charged from the surplus ${a}× (the AZ Router starts and stops)`,
        until: (a) => `last at ${a}`
      }
    },
    targetShort: "to",
    startShort: "start",
    start: "Start from the surplus",
    startLabel: "Surplus from which the AZ Router starts charging",
    startHint: "Total of all phases.",
    powerShort: "power",
    etaLabel: "target",
    duration: (a, t) => a ? `${a} h${t ? ` ${t} min` : ""}` : `${t} min`,
    disconnected: "Unplugged",
    openDashboard: "Open the car dashboard",
    chargeLevel: (a, t) => `Car charge ${a}${t === void 0 ? "" : `, target ${t}`}`,
    range: "range",
    limit: (a) => `target ${a}`,
    mode: "Charging mode",
    modeLabel: "Car charging mode",
    modeSurplus: "from the surplus only",
    modeBoost: "also grid and battery",
    sourcesTitle: "Where the car charges from",
    sourcesLabel: "Where the car charges from, 5 minute average",
    power: "Charging power",
    powerLabel: "Wallbox charging power"
  },
  boostOptions: { off: "Surplus", on: "Boost" },
  chargeModes: { Přetoky: "Surplus", Auto: "Auto", Boost: "Boost" },
  reasons: {
    blocked: "charging blocked",
    solarBlocked: "solar blocked",
    outsideWindow: (a) => `outside the window ${a}`,
    noSun: "no sun",
    waterFirst: "the surplus heats the water",
    batteryCharges: "the sun charges the battery",
    littleSurplus: "too little surplus",
    carNotTaking: "the car does not take it",
    heated: "heated",
    batteryFull: "battery full",
    inverterMode: (a) => `inverter in mode ${a}`,
    inverterModes: { off_grid: "Off-grid", backup: "Backup", eco: "Eco", peak_shaving: "Peak shaving" }
  },
  wallbox: {
    title: "Wallbox",
    charging: "charging",
    idle: "not charging",
    disconnected: "unplugged",
    fromCar: (a) => `car data ${a}`,
    block: "Block charging",
    blockOn: "The car does not charge, the surplus heats the water",
    blockOff: "The car may charge",
    priority: "Priority over the boiler",
    priorityOn: "In Auto the car does not wait for hot water",
    priorityOff: "In Auto the car waits for hot water",
    lastEnd: (a) => `ended ${a}`,
    endReason: {
      dno: "house battery at its floor",
      slunce: "too little sun",
      cil: "car at its target",
      odmitlo: "car stopped taking power",
      nezacalo: "car did not start taking power",
      odpojeno: "unplugged",
      blokace: "blocked",
      rezim: "mode changed",
      uzivatel: "Boost switched off by hand",
      restart: "Home Assistant restarted",
      energie: "safeguard: the wallbox delivered the energy for the target",
      wallbox: "switched off outside Home Assistant (AZ app or the wallbox button)"
    }
  },
  water: {
    boilerHeats: (a) => `The boiler heats ${a}`,
    noHeating: "Not heating",
    boilerTitle: "Boiler (PV)",
    notHeating: "not heating",
    target: (a) => `target ${a}`,
    boilerLabel: (a, t, e, s, n) => `Boiler ${a}, ${t}${e === void 0 ? "" : `, target ${e}`}, scale ${s} to ${n}`,
    heatingWith: (a) => `heating with ${a}`,
    boostMode: "Boiler heating mode",
    targets: "Target temperatures",
    targetFlow: "Surplus",
    targetBoost: "Boost",
    targetFlowHint: "from the surplus only",
    targetBoostHint: "also from the grid and the battery",
    targetsRule: "Surplus may not be below Boost.",
    targetSliderLabel: (a) => `Boiler heating target, ${a}`,
    targetSliderSpoken: (a, t) => `${a}, ${t}`,
    targetWhat: (a) => `Boiler heating target (${a})`,
    mixing: "Water mixing",
    mixingUnclear: "valve state unclear"
  },
  tank: {
    title: "Tank (gas)",
    modes: { auto: "Auto", heat: "Manual", off: "Off" },
    modeLabel: "Tank mode",
    temperature: "Temperature",
    sliderLabel: "Tank temperature",
    // Not „the boiler“: in English it reads as the Boiler (PV) tile above.
    keepsMinimum: "held at the minimum",
    byPlan: "by schedule",
    hintOff: "the tank is off",
    hintManual: "you set it manually",
    hintPlan: "by schedule; a change switches to Manual",
    sliderSpoken: (a) => `${a}, set temperature`,
    label: (a, t, e, s) => `Tank, ${a}, mode ${t}, no measured temperature, scale ${e} to ${s}`,
    settingNoData: "setting not available",
    settingOff: (a) => `off, the boiler keeps ${a}`,
    settingSet: (a) => `set to ${a}`
  },
  hint: {
    holdOrDouble: "Press and hold, or tap twice.",
    holdDragOrDouble: "Press and hold, drag, or tap twice."
  },
  feedback: {
    noData: (a) => `${a}: the entity reports no data, nothing was sent.`,
    rejected: (a) => `${a}: Home Assistant did not accept the command.`,
    unblocked: "Charging was blocked; I turned the block off so that Boost works.",
    mixingNotSent: "Water mixing: the command was not sent."
  },
  // Popup and detail of the battery (CURRENT_SPEC.md, Baterie)
  house: {
    open: "House details",
    detailLabel: "House details",
    title: "House",
    back: "Back",
    done: "Done",
    nowLabel: "House use now",
    appliances: "Appliances",
    none: "No appliances",
    running: (a) => `Running · ${a}`,
    noneHint: (a, t, e) => e ? `The label "${a}" has ${t} devices.` : "Home Assistant did not pass the registry of devices and labels.",
    runningNoCycle: "Drawing power",
    runningLong: (a) => `Running for ${a}`,
    ended: (a) => `Finished · ${a} ago`,
    notRunning: "Not running",
    idle: "not drawing",
    currentCycle: "Current cycle",
    chartToday: "Today by hour, from midnight",
    lastCycle: "Last cycle",
    endedAt: (a) => `ended ${a}`,
    todayWord: "today",
    yesterday: "yesterday",
    chartHours: "House consumption by hour",
    chartDays: "House consumption by day",
    sum: "Total",
    today: "Today",
    nowCol: "Now",
    totalCol: "Total today",
    tabsLabel: "Part of the house details",
    tabs: { now: "Today", hist: "History" },
    cyclesCount: (a, t) => `${a} ${a === 1 ? "cycle" : "cycles"}${t ? ` · ${t} kWh` : ""}`,
    plug: "Socket",
    plugOff: "off",
    rangeLabel: "Period",
    houseRest: "Other",
    houseTotal: "House (total)",
    dataFrom: (a) => `Data from ${a}`,
    axisFrom: { "1d": "−24 h", "7d": "−7 d", "30d": "−30 d" },
    axisTo: "now",
    problem: {
      overcurrent: "Socket reports overcurrent",
      overheating: "Socket reports overheating",
      overpowering: "Socket reports overload",
      overvoltage: "Socket reports overvoltage"
    }
  },
  bat: {
    open: "Battery details",
    back: "Back",
    done: "Done",
    title: "Battery",
    detailLabel: "Battery details",
    tabsLabel: "Part of the battery details",
    tabs: { now: "Today", hist: "History", health: "Health" },
    rangeLabel: "History period",
    ranges: { "1d": "1 day", "7d": "7 days", "30d": "30 days" },
    spanLabel: "Chart range",
    spans: { "6h": "6 h", "24h": "24 h" },
    level: "Charge",
    levelLabel: (a, t) => `Charge ${a}, reserve ${t}`,
    fullIn: (a) => `Full in about ${a}`,
    lastsFor: (a) => `Lasts about ${a}`,
    today: "Today",
    charging: "charging",
    discharging: "discharging",
    now: "now",
    noDataChart: "–– no data",
    scrubLabel: "Move through time",
    status: { charging: "Charging", discharging: "Discharging", idle: "Idle" },
    live: { power: "Power", current: "Current", voltage: "Voltage", load: "Load", loadSub: "power ÷ capacity", chargeCurrent: "charging", dischargeCurrent: "discharging", ofBattery: "battery" },
    levelChart: "Charge and power",
    levelLegend: "charge",
    energyToday: "Energy today",
    charged: "Charged",
    discharged: "Discharged",
    netStored: (a) => `Net stored ${a}`,
    net: "net",
    energyHours: "Energy by hour",
    energyDays: "Energy by day",
    kpi: {
      efficiency: "Cycle efficiency",
      efficiencySub: "discharged ÷ charged",
      cycles: "Equivalent cycles",
      cyclesSub: (a) => `discharged ÷ ${a}`,
      lowest: "Lowest charge",
      lowestSub: "minimum charge",
      peak: "Peak power",
      peakSub: "charging and discharging",
      over: (a) => `over ${a}`
    },
    bandsTitle: "Time in charge bands",
    bandsNote: "Share of the time in the chosen period, from the charge history.",
    health: {
      ok: "The battery is fine",
      okSub: "No errors or warnings",
      error: (a) => `Error ${a}`,
      warning: (a) => `Warning ${a}`,
      problemSub: "Details in the diagnostics",
      noData: "No data",
      noDataSub: "The battery sends no data",
      capacity: "Capacity",
      capacitySub: (a, t) => `usable ≈ ${a} of ${t}`,
      balance: "Cell balance",
      balanceSub: "difference between the lowest and the highest cell",
      words: { good: "Excellent", ok: "Good", warn: "Attention", fault: "Fault" },
      temperature: "Temperature",
      temperatureSub: (a) => `warmest cell · spread ${a}`,
      battery: "Battery",
      inverterAir: "Inverter, air",
      inverterRadiator: "Inverter, heatsink",
      life: "Lifetime",
      cycles: (a) => `${a} cycles`,
      lifeSub: (a) => `overall efficiency ${a}`,
      totalCharged: "Total charged",
      totalDischarged: "Total discharged",
      diagnostics: "Diagnostics",
      mode: "Mode",
      chargeLimit: "Charge limit",
      dischargeLimit: "Discharge limit",
      errors: "Errors and warnings",
      none: "none",
      min: "min",
      max: "max",
      difference: "difference",
      rangeLegend: "min–max",
      excellentZone: (a) => `excellent up to ${a}`,
      expand: (a) => `${a}, show history`
    }
  },
  // Popup and detail of the sun (CURRENT_SPEC.md, Slunce)
  sun: {
    open: "Sun details",
    back: "Back",
    done: "Done",
    title: "Sun",
    detailLabel: "Sun details",
    tabsLabel: "Part of the sun details",
    tabs: { today: "Today", hist: "History", outlook: "Outlook" },
    producing: "Producing",
    producingWith: (a) => `Producing · ${a}`,
    powerNow: "Power now",
    flowTitle: "Where the sun goes now",
    flowNone: "The sun goes nowhere",
    soFar: "Today so far",
    ofEstimate: (a) => `of ≈ ${a} expected`,
    ofPossibleSoFar: (a) => `${a} of possible so far`,
    ringLabel: (a) => `${a} of the day's estimate done`,
    started: "Started",
    ends: "Ends about",
    ended: "Ended",
    startedLong: "Production started",
    sunrise: (a) => `sunrise ${a}`,
    sunset: (a) => `sunset ${a}`,
    peakToday: "Peak today",
    at: (a) => `at ${a}`,
    chartTitle: "Power today",
    chartUnit: "in kW",
    chartLegend: { production: "Production", possible: "Possible", forecast: "Forecast" },
    possibleShort: "possible",
    whereTitle: "Where the sun went today",
    whereUnit: "kWh since morning",
    info: "Help",
    hints: {
      chart: "The “possible” curve is learned from the best days of the recent period, so it knows how much can be had at which time. The band of the forecast narrows as the day goes on.",
      where: "The sun that went neither to the battery nor to the grid is split between the house, the car and the boiler by their consumption today. It is an estimate from the totals of the day.",
      conf: "In the morning the estimate is very rough, in the afternoon it is almost certain. The range narrows during the day.",
      five: (a) => `The strip shows the hours of the day. Solid yellow is a power of at least ${a}, light yellow is weak sun. On the right are the estimate in kWh and the hours above that limit. The further ahead, the less certain.`,
      eve: "An estimate from the production forecast, the usual consumption of the house at this time (the median of the last days) and the configured way of charging the car. It gets more exact during the day.",
      acc: "The forecast of the morning compared with what was really produced. The card uses it to tell how far off the estimate of the day can be."
    },
    weather: { clear: "clear", partly: "partly cloudy", cloudy: "cloudy", rain: "rain", snow: "snow", fog: "fog", storm: "storms", wind: "windy" },
    hist: {
      rangeLabel: "History period",
      ranges: { "7d": "7 days", "30d": "30 days" },
      last: (a) => `Last ${a} days`,
      ofPossible: (a) => `${a} of possible`,
      average: (a) => `${a} a day on average`,
      chartTitle: "Production by day",
      modeLabel: "Chart view",
      modes: { total: "Total", parts: "Time of day" },
      production: "Production",
      possible: "Possible",
      blocks: ["before 9", "9–11", "11–13", "13–15", "from 15"],
      mostIn: (a) => `most ${a}`,
      best: "Best day",
      worst: "Worst day",
      peak: "Peak",
      length: "Production time",
      lengthValue: (a) => `${a} h`,
      before7: (a) => `a week ago ${a} h`,
      before30: (a) => `the 30 days before ${a} h`,
      dayOfPossible: (a, t) => `${a} · ${t} of possible`,
      eastWest: "East and west",
      eastWestLabel: (a, t) => `East ${a}, west ${t}`,
      goodDays: "Good days",
      goodOf: (a, t) => `${a} of ${t}`,
      over: (a) => `over ${a} kWh`,
      accuracyTitle: "How the forecast did",
      accuracyAverage: (a) => `average deviation, ${a} days`,
      accuracyLabel: "Forecast and actual production of the last days",
      forecast: "Forecast",
      actual: "Actual"
    },
    outlook: {
      heroTitle: "Today in total, estimate",
      between: (a, t) => `probably ${a} to ${t} kWh`,
      certainty: { low: "Certainty low", medium: "Certainty medium", high: "Certainty high" },
      fiveTitle: "Five days ahead",
      today: "Today",
      strong: (a) => `at least ${a}`,
      weak: "weak",
      below: (a) => `under ${a}`,
      window: (a, t) => `${a}–${t} h`,
      eveningTitle: "Today until the evening",
      full: "Battery full",
      batteryAt: (a) => `Battery at ${a}`,
      batteryNow: "Battery now",
      sunUntil: (a) => `Sun until ${a}`,
      houseUntil: (a) => `House until ${a}`,
      carSun: "Car from the sun",
      dayLength: "Day",
      dayChange: (a) => `${a < 0 ? "−" : "+"}${Math.abs(a)} min a day`,
      bestDay: "Best day",
      bestSub: (a, t) => `≈ ${a} kWh${t ? ` · ${t}` : ""}`,
      hoursMinutes: (a, t) => `${a} h ${t} min`
    }
  }
}, qn = {
  title: "Energi",
  cardDescription: "Hemmets energi: flöden som Sankey-diagram, bilen med laddbox och varmvatten (beredare, tank, blandning) med styrning.",
  titles: { electricity: "El", car: "BMW i3", water: "Varmvatten" },
  noData: "inga data",
  close: "Stäng",
  and: "och",
  ago: {
    now: "just nu",
    minutes: (a) => `för ${a} min sedan`,
    hours: (a) => `för ${a} h sedan`,
    days: (a) => `för ${a} d sedan`
  },
  from: { sun: "från solen", bat: "från batteriet", grid: "från nätet" },
  alsoFrom: { sun: "solen", bat: "batteriet", grid: "nätet" },
  source: { sun: "Sol", bat: "Batteri", grid: "Nät" },
  summary: {
    exportSurplus: "Överskottet går ut på nätet",
    sunChargesCar: (a) => `Solen laddar ${a ? "batteriet och " : ""}bilen`,
    sunChargesBattery: "Solen laddar batteriet",
    sunCoversHouse: "Solen täcker huset",
    fromGrid: "Huset går på nätet",
    fromBattery: "Huset går på batteriet",
    nothing: "Huset drar ingenting",
    houseTakes: (a) => `Huset tar energi ${a}`,
    /** The loads that take most of the energy ("Bilen och beredaren tar energi från nätet"). */
    loadsTake: (a, t) => {
      const e = a.map((n) => ({ house: "huset", car: "bilen", boil: "beredaren" })[n]), s = e.length > 1 ? `${e.slice(0, -1).join(", ")} och ${e[e.length - 1]}` : e[0];
      return `${s.charAt(0).toUpperCase()}${s.slice(1)} tar energi ${t}`;
    }
  },
  alerts: {
    heading: "Varningar",
    blocked: { title: "Billaddningen är blockerad", text: "Bilen laddar inte, inte ens i Boost. Överskottet värmer vattnet." },
    boostWallbox: { title: "Laddboxens Boost är på", text: "Bilen får ladda även från nätet och batteriet." },
    boostBoilerGas: "Gasberedaren är på, så boost av solcellsberedaren är meningslös.",
    boostBoiler: { title: "Beredarens Boost är på", text: "Beredaren får värma även från nätet och batteriet." }
  },
  flowLabel: "Energiflöden",
  tile: { sun: "Sol", bat: "Batteri", grid: "Nät", house: "Hus", car: "Bil", boil: "Beredare", batIn: "Batteri", gridOut: "Till nätet" },
  idle: {
    sun: "ingen produktion",
    bat: "laddar ur inte",
    grid: "köper inte",
    house: "ingen förbrukning",
    carDisconnected: "urkopplad",
    carNoState: "ingen status",
    carConnected: "ansluten",
    boil: "värmer inte",
    batIn: "laddar inte",
    gridOut: "säljer inte"
  },
  tileSpoken: {
    gridImport: "köp",
    gridExport: "försäljning",
    houseOther: "övrig förbrukning",
    charging: "laddar",
    heating: "värmer",
    atReserve: "på reserven",
    chargeLevel: (a) => `laddning ${a}`,
    temperature: (a) => `temperatur ${a}`,
    batteryState: (a) => a ? "urladdning" : "laddning"
  },
  pop: {
    discharging: (a) => `laddar ur ${a}`,
    charging: (a) => `laddar ${a}`,
    importing: (a) => `köper ${a}`,
    exporting: (a) => `säljer ${a}`,
    carConnectedIdle: "ansluten, laddar inte",
    heating: (a) => `värmer ${a}`,
    level: "Laddning",
    atReserve: "på reserven",
    temperature: "Temperatur",
    rows: {
      discharged: "Urladdat idag",
      charged: "Laddat idag",
      imported: "Köpt idag",
      exported: "Sålt idag",
      produced: "Producerat idag",
      consumed: "Förbrukat idag",
      carCharged: "Laddat idag",
      boilerHeated: "Värmt idag"
    },
    day: "Idag",
    sources: "Källor",
    consumption: "Förbrukning",
    fromBattery: "Från batteriet",
    fromGrid: "Från nätet",
    toBattery: "Till batteriet"
  },
  car: {
    charging: (a) => `Laddar ${a}`,
    connectedIdle: "Ansluten, laddar inte",
    connected: "Ansluten",
    ending: "Avslutar laddningen",
    autoMark: "Auto",
    step: {
      zablokovano: "laddning blockerad",
      bez_dat: "regeln saknar data",
      auto_nabite: "laddad till målet",
      dnes_hotovo: "2 försök i dag, igen i morgon eller efter anslutning",
      ceka_baterie: "väntar på laddat husbatteri",
      ceka_voda: "väntar på varmvatten",
      ceka_slunce: "väntar på solen",
      ceka_rezervu: "väntar på att husbatteriet når reserven",
      start: "huset startar laddningen",
      nabiji: "huset startar laddningen",
      start_stin: "huset skulle starta nu, ännu bara ett test",
      dnes_hotovo_stin: "huset testar bara, laddar inte"
    },
    modeAuto: "själv efter solen",
    target: "Ladda till",
    targetLabel: "Ladda bilen till",
    eta: (a, t) => `${a}${t ? ` om cirka ${t}` : ""}`,
    etaFull: "fullt",
    etaReached: "laddad till målet",
    settings: "Laddningsinställningar",
    info: {
      heading: "Vad bilen gör",
      now: "Nu",
      last: "Senast",
      next: "Sedan",
      lastEnd: (a, t) => `Boost slutade ${a}: ${t}`,
      lastNone: "Ingen Boost har slutat än.",
      atEnd: (a) => `bil ${a}`,
      delivered: (a) => `levererat ${a}`,
      socDrop: (a, t) => `Vid slutet gav energin ${a}, bilen rapporterar nu ${t}.`,
      nextBoost: (a) => `Boost slutar när bilen når ${a} (räknat från laddboxens energi), eller när bilen slutar ta emot. Sedan återkommer föregående läge.`,
      nextBoostFull: "Boost slutar när bilen slutar ta emot. Sedan återkommer föregående läge.",
      nextSurplus: (a) => `Den startar själv från överskottet när vattnet är varmt och överskottet når ${a}. Överskott har inget mål: den laddar så länge det finns överskott.`,
      nextBlocked: "Den laddar inte så länge laddningen är blockerad.",
      nextSolarBlocked: "Den laddar inte från överskottet så länge solladdning är blockerad; bara Boost laddar.",
      nextWindow: (a) => `Den laddar från överskottet först i fönstret ${a}.`,
      nextBattery: (a) => `Först laddas husbatteriet; sedan startar bilen när överskottet når ${a}. Överskott har inget mål.`,
      nextAutoWait: "Huset startar laddningen själv när husbatteriet, överskottet och vattnet uppfyller regeln.",
      nextAutoCharging: (a) => `Huset avslutar laddningen vid ${a}, när husbatteriet når sin gräns, eller när solen inte räcker.`,
      nextShadow: "Regeln Auto testas bara: den startar inget, den noterar bara när den skulle ladda.",
      nextDone: "Inget, bilen är laddad till målet.",
      nextDisconnected: (a) => `Efter anslutning laddar den enligt valt läge (nu ${a}).`,
      today: "I dag",
      empty: "Inget hände med laddningen i dag.",
      error: "Historiken kunde inte läsas.",
      loading: "Läser historiken…",
      timeline: {
        boostOn: "Boost på",
        houseStart: "Huset startade laddningen",
        boostOff: "Boost slutade",
        charging: "Laddningen började",
        stopped: "Laddningen slutade",
        plugged: "Bilen ansluten",
        unplugged: "Bilen urkopplad",
        mode: (a) => `läge ${a}`,
        soc: (a) => `bil ${a}`,
        boostTo: (a) => `Boost på till ${a}`,
        since: (a, t) => `${a} (sedan i går ${t})`,
        overnight: "Boost har gått sedan i går",
        houseEnd: "Huset avslutade laddningen",
        delivered: (a) => `levererat ${a} kWh`,
        wallbox: (a) => `laddboxen rapporterar ${a}`,
        surplusRuns: (a) => `Laddade från överskottet ${a}× (AZ Router startar och stoppar)`,
        until: (a) => `senast ${a}`
      }
    },
    targetShort: "till",
    startShort: "start",
    start: "Start från överskottet",
    startLabel: "Överskott från vilket AZ Router startar laddningen",
    startHint: "Totalt för alla faser.",
    powerShort: "effekt",
    etaLabel: "mål",
    duration: (a, t) => a ? `${a} h${t ? ` ${t} min` : ""}` : `${t} min`,
    disconnected: "Urkopplad",
    openDashboard: "Öppna bilens dashboard",
    chargeLevel: (a, t) => `Bilens laddning ${a}${t === void 0 ? "" : `, mål ${t}`}`,
    range: "räckvidd",
    limit: (a) => `mål ${a}`,
    mode: "Laddningsläge",
    modeLabel: "Bilens laddningsläge",
    modeSurplus: "bara från överskottet",
    modeBoost: "även nät och batteri",
    sourcesTitle: "Varifrån bilen laddar",
    sourcesLabel: "Varifrån bilen laddar, medelvärde 5 minuter",
    power: "Laddeffekt",
    powerLabel: "Laddboxens laddeffekt"
  },
  boostOptions: { off: "Överskott", on: "Boost" },
  chargeModes: { Přetoky: "Överskott", Auto: "Auto", Boost: "Boost" },
  reasons: {
    blocked: "laddning blockerad",
    solarBlocked: "solladdning blockerad",
    outsideWindow: (a) => `utanför fönstret ${a}`,
    noSun: "ingen sol",
    waterFirst: "överskottet värmer vattnet",
    batteryCharges: "solen laddar batteriet",
    littleSurplus: "för lite överskott",
    carNotTaking: "bilen tar inte emot",
    heated: "uppvärmt",
    batteryFull: "batteriet fullt",
    inverterMode: (a) => `växelriktaren i läge ${a}`,
    inverterModes: { off_grid: "Off-grid", backup: "Reserv", eco: "Eco", peak_shaving: "Peak shaving" }
  },
  wallbox: {
    title: "Laddbox",
    charging: "laddar",
    idle: "laddar inte",
    disconnected: "urkopplad",
    fromCar: (a) => `bildata ${a}`,
    block: "Blockera laddning",
    blockOn: "Bilen laddar inte, överskottet värmer vattnet",
    blockOff: "Bilen får ladda",
    priority: "Företräde före beredaren",
    priorityOn: "I Auto väntar bilen inte på varmvatten",
    priorityOff: "I Auto väntar bilen på varmvatten",
    lastEnd: (a) => `slutade ${a}`,
    endReason: {
      dno: "husets batteri på sin gräns",
      slunce: "för lite sol",
      cil: "bilen på målet",
      odmitlo: "bilen slutade ta emot",
      nezacalo: "bilen började inte ta emot",
      odpojeno: "urkopplad",
      blokace: "blockerad",
      rezim: "läget ändrat",
      uzivatel: "Boost avstängd för hand",
      restart: "Home Assistant startade om",
      energie: "skydd: laddboxen levererade energin för målet",
      wallbox: "avstängd utanför Home Assistant (AZ-appen eller laddboxens knapp)"
    }
  },
  water: {
    boilerHeats: (a) => `Beredaren värmer ${a}`,
    noHeating: "Ingen uppvärmning",
    boilerTitle: "Beredare (sol)",
    notHeating: "värmer inte",
    target: (a) => `mål ${a}`,
    boilerLabel: (a, t, e, s, n) => `Beredare ${a}, ${t}${e === void 0 ? "" : `, mål ${e}`}, skala ${s} till ${n}`,
    heatingWith: (a) => `värmer med ${a}`,
    boostMode: "Beredarens värmeläge",
    // A soft hyphen: on 320 px the title breaks as „Mål-“ „temperaturer“ beside the two lines of the value.
    targets: "Mål­temperaturer",
    targetFlow: "Överskott",
    targetBoost: "Boost",
    targetFlowHint: "bara från överskottet",
    targetBoostHint: "även från nätet och batteriet",
    targetsRule: "Överskott får inte ligga under Boost.",
    targetSliderLabel: (a) => `Beredarens måltemperatur, ${a}`,
    targetSliderSpoken: (a, t) => `${a}, ${t}`,
    targetWhat: (a) => `Beredarens måltemperatur (${a})`,
    mixing: "Vattenblandning",
    mixingUnclear: "oklart ventilläge"
  },
  tank: {
    title: "Tank (gas)",
    modes: { auto: "Auto", heat: "Manuell", off: "Av" },
    modeLabel: "Tankens läge",
    temperature: "Temperatur",
    sliderLabel: "Tankens temperatur",
    keepsMinimum: "pannan håller minimum",
    byPlan: "enligt schema",
    hintOff: "tanken är av",
    hintManual: "du ställer in manuellt",
    hintPlan: "enligt schema; en ändring växlar till Manuell",
    sliderSpoken: (a) => `${a}, inställd temperatur`,
    label: (a, t, e, s) => `Tank, ${a}, läge ${t}, ingen uppmätt temperatur, skala ${e} till ${s}`,
    settingNoData: "inställning saknas",
    settingOff: (a) => `av, pannan håller ${a}`,
    settingSet: (a) => `inställd på ${a}`
  },
  hint: {
    holdOrDouble: "Håll nedtryckt eller tryck två gånger.",
    holdDragOrDouble: "Håll nedtryckt, dra eller tryck två gånger."
  },
  feedback: {
    noData: (a) => `${a}: enheten rapporterar inga data, inget skickades.`,
    rejected: (a) => `${a}: Home Assistant tog inte emot kommandot.`,
    unblocked: "Laddningen var blockerad; jag tog bort blockeringen så att Boost fungerar.",
    mixingNotSent: "Vattenblandning: kommandot skickades inte."
  },
  // Popup and detail of the battery (CURRENT_SPEC.md, Baterie)
  house: {
    open: "Husdetaljer",
    detailLabel: "Husdetaljer",
    title: "Hus",
    back: "Tillbaka",
    done: "Klar",
    nowLabel: "Husets förbrukning nu",
    appliances: "Apparater",
    none: "Inga apparater",
    running: (a) => `Pågår · ${a}`,
    noneHint: (a, t, e) => e ? `Etiketten "${a}" har ${t} enheter.` : "Home Assistant skickade inte register över enheter och etiketter.",
    runningNoCycle: "Drar ström",
    runningLong: (a) => `Har varit på i ${a}`,
    ended: (a) => `Klar · för ${a} sedan`,
    notRunning: "Går inte",
    idle: "drar ingen ström",
    currentCycle: "Aktuell cykel",
    chartToday: "Idag per timme, från midnatt",
    lastCycle: "Senaste cykel",
    endedAt: (a) => `slutade ${a}`,
    todayWord: "idag",
    yesterday: "igår",
    chartHours: "Husets förbrukning per timme",
    chartDays: "Husets förbrukning per dag",
    sum: "Totalt",
    today: "Idag",
    nowCol: "Nu",
    totalCol: "Totalt idag",
    tabsLabel: "Del av husdetaljerna",
    tabs: { now: "Idag", hist: "Historik" },
    cyclesCount: (a, t) => `${a} ${a === 1 ? "cykel" : "cykler"}${t ? ` · ${t} kWh` : ""}`,
    plug: "Uttag",
    plugOff: "av",
    rangeLabel: "Period",
    houseRest: "Övrigt",
    houseTotal: "Hus (totalt)",
    dataFrom: (a) => `Data från ${a}`,
    axisFrom: { "1d": "−24 h", "7d": "−7 d", "30d": "−30 d" },
    axisTo: "nu",
    problem: {
      overcurrent: "Uttaget rapporterar överström",
      overheating: "Uttaget rapporterar överhettning",
      overpowering: "Uttaget rapporterar överbelastning",
      overvoltage: "Uttaget rapporterar överspänning"
    }
  },
  bat: {
    open: "Batteridetaljer",
    back: "Tillbaka",
    done: "Klar",
    title: "Batteri",
    detailLabel: "Batteridetaljer",
    tabsLabel: "Del av batteridetaljerna",
    tabs: { now: "Idag", hist: "Historik", health: "Hälsa" },
    rangeLabel: "Period för historiken",
    ranges: { "1d": "1 dag", "7d": "7 dagar", "30d": "30 dagar" },
    spanLabel: "Diagrammets spann",
    spans: { "6h": "6 h", "24h": "24 h" },
    level: "Laddning",
    levelLabel: (a, t) => `Laddning ${a}, reserv ${t}`,
    fullIn: (a) => `Full om ungefär ${a}`,
    lastsFor: (a) => `Räcker i ungefär ${a}`,
    today: "Idag",
    charging: "laddning",
    discharging: "urladdning",
    now: "nu",
    noDataChart: "–– inga data",
    scrubLabel: "Flytta i tiden",
    status: { charging: "Laddar", discharging: "Laddar ur", idle: "Vilar" },
    live: { power: "Effekt", current: "Ström", voltage: "Spänning", load: "Belastning", loadSub: "effekt ÷ kapacitet", chargeCurrent: "laddström", dischargeCurrent: "urladdningsström", ofBattery: "batteri" },
    levelChart: "Laddning och effekt",
    levelLegend: "laddning",
    energyToday: "Energi idag",
    charged: "Laddat",
    discharged: "Urladdat",
    netStored: (a) => `Netto lagrat ${a}`,
    net: "netto",
    energyHours: "Energi per timme",
    energyDays: "Energi per dag",
    kpi: {
      efficiency: "Cykelverkningsgrad",
      efficiencySub: "urladdat ÷ laddat",
      cycles: "Ekvivalenta cykler",
      cyclesSub: (a) => `urladdat ÷ ${a}`,
      lowest: "Lägsta laddning",
      lowestSub: "lägsta laddningsnivå",
      peak: "Toppeffekt",
      peakSub: "laddning och urladdning",
      over: (a) => `under ${a}`
    },
    bandsTitle: "Tid i laddningsintervall",
    bandsNote: "Andel av tiden under vald period, från laddningshistoriken.",
    health: {
      ok: "Batteriet mår bra",
      okSub: "Inga fel eller varningar",
      error: (a) => `Fel ${a}`,
      warning: (a) => `Varning ${a}`,
      problemSub: "Detaljer i diagnostiken",
      noData: "Inga data",
      noDataSub: "Batteriet skickar inga data",
      capacity: "Kapacitet",
      capacitySub: (a, t) => `användbar ≈ ${a} av ${t}`,
      balance: "Cellbalans",
      balanceSub: "skillnad mellan lägsta och högsta cellen",
      words: { good: "Utmärkt", ok: "Bra", warn: "Obs", fault: "Fel" },
      temperature: "Temperatur",
      temperatureSub: (a) => `varmaste cellen · spridning ${a}`,
      battery: "Batteri",
      inverterAir: "Växelriktare, luft",
      inverterRadiator: "Växelriktare, kylare",
      life: "Livslängd",
      cycles: (a) => `${a} cykler`,
      lifeSub: (a) => `total verkningsgrad ${a}`,
      totalCharged: "Totalt laddat",
      totalDischarged: "Totalt urladdat",
      diagnostics: "Diagnostik",
      mode: "Läge",
      chargeLimit: "Laddgräns",
      dischargeLimit: "Urladdningsgräns",
      errors: "Fel och varningar",
      none: "inga",
      min: "min",
      max: "max",
      difference: "skillnad",
      rangeLegend: "min–max",
      excellentZone: (a) => `utmärkt upp till ${a}`,
      expand: (a) => `${a}, visa historik`
    }
  },
  // Popup and detail of the sun (CURRENT_SPEC.md, Slunce)
  sun: {
    open: "Solens detaljer",
    back: "Tillbaka",
    done: "Klar",
    title: "Sol",
    detailLabel: "Solens detaljer",
    tabsLabel: "Del av solens detaljer",
    tabs: { today: "Idag", hist: "Historik", outlook: "Utsikt" },
    producing: "Producerar",
    producingWith: (a) => `Producerar · ${a}`,
    powerNow: "Effekt nu",
    flowTitle: "Vart solen går nu",
    flowNone: "Solen går ingenstans",
    soFar: "Idag hittills",
    ofEstimate: (a) => `av ≈ ${a} väntat`,
    ofPossibleSoFar: (a) => `${a} av möjligt hittills`,
    ringLabel: (a) => `${a} av dagens uppskattning klart`,
    started: "Började",
    ends: "Slutar ungefär",
    ended: "Slutade",
    startedLong: "Produktionen började",
    sunrise: (a) => `soluppgång ${a}`,
    sunset: (a) => `solnedgång ${a}`,
    peakToday: "Topp idag",
    at: (a) => `kl. ${a}`,
    chartTitle: "Effekt idag",
    chartUnit: "i kW",
    chartLegend: { production: "Produktion", possible: "Möjligt", forecast: "Prognos" },
    possibleShort: "möjligt",
    whereTitle: "Vart solen gick idag",
    whereUnit: "kWh sedan morgonen",
    info: "Hjälp",
    hints: {
      chart: "Kurvan ”möjligt” lär sig av de bästa dagarna den senaste tiden, så den vet hur mycket som går att få och när. Prognosbandet blir smalare under dagen.",
      where: "Solen som varken gick till batteriet eller nätet delas mellan huset, bilen och varmvattenberedaren efter deras förbrukning idag. Det är en uppskattning från dagens summor.",
      conf: "På morgonen är uppskattningen mycket grov, på eftermiddagen nästan säker. Intervallet blir smalare under dagen.",
      five: (a) => `Remsan visar dygnets timmar. Full gul är en effekt på minst ${a}, ljusgul är svag sol. Till höger står uppskattningen i kWh och timmarna över gränsen. Ju längre fram, desto osäkrare.`,
      eve: "En uppskattning från produktionsprognosen, husets vanliga förbrukning vid den här tiden (medianen av de senaste dagarna) och det inställda sättet att ladda bilen. Den blir säkrare under dagen.",
      acc: "Morgonens prognos jämförd med vad som verkligen producerades. Kortet räknar ut hur långt fel dagens uppskattning kan vara."
    },
    weather: { clear: "klart", partly: "halvklart", cloudy: "mulet", rain: "regn", snow: "snö", fog: "dimma", storm: "åska", wind: "blåsigt" },
    hist: {
      rangeLabel: "Historikperiod",
      ranges: { "7d": "7 dagar", "30d": "30 dagar" },
      last: (a) => `Senaste ${a} dagarna`,
      ofPossible: (a) => `${a} av möjligt`,
      average: (a) => `${a} per dag i snitt`,
      chartTitle: "Produktion per dag",
      modeLabel: "Diagramvy",
      modes: { total: "Totalt", parts: "Tid på dagen" },
      production: "Produktion",
      possible: "Möjligt",
      blocks: ["före 9", "9–11", "11–13", "13–15", "från 15"],
      mostIn: (a) => `mest ${a}`,
      best: "Bästa dag",
      worst: "Sämsta dag",
      peak: "Topp",
      length: "Produktionstid",
      lengthValue: (a) => `${a} h`,
      before7: (a) => `för en vecka sedan ${a} h`,
      before30: (a) => `30 dagarna före ${a} h`,
      dayOfPossible: (a, t) => `${a} · ${t} av möjligt`,
      eastWest: "Öst och väst",
      eastWestLabel: (a, t) => `Öst ${a}, väst ${t}`,
      goodDays: "Bra dagar",
      goodOf: (a, t) => `${a} av ${t}`,
      over: (a) => `över ${a} kWh`,
      accuracyTitle: "Hur prognosen träffade",
      accuracyAverage: (a) => `genomsnittlig avvikelse, ${a} dagar`,
      accuracyLabel: "Prognos och verklig produktion de senaste dagarna",
      forecast: "Prognos",
      actual: "Verklig"
    },
    outlook: {
      heroTitle: "Idag totalt, uppskattning",
      between: (a, t) => `troligen ${a} till ${t} kWh`,
      certainty: { low: "Säkerhet låg", medium: "Säkerhet medel", high: "Säkerhet hög" },
      fiveTitle: "Fem dagar framåt",
      today: "Idag",
      strong: (a) => `minst ${a}`,
      weak: "svag",
      below: (a) => `under ${a}`,
      window: (a, t) => `${a}–${t} h`,
      eveningTitle: "Idag till kvällen",
      full: "Batteriet fullt",
      batteryAt: (a) => `Batteri kl. ${a}`,
      batteryNow: "Batteri nu",
      sunUntil: (a) => `Sol till ${a}`,
      houseUntil: (a) => `Huset till ${a}`,
      carSun: "Bil från solen",
      dayLength: "Dag",
      dayChange: (a) => `${a < 0 ? "−" : "+"}${Math.abs(a)} min per dag`,
      bestDay: "Bästa dag",
      bestSub: (a, t) => `≈ ${a} kWh${t ? ` · ${t}` : ""}`,
      hoursMinutes: (a, t) => `${a} h ${t} min`
    }
  }
}, Xn = { cs: Kn, en: Yn, sv: qn };
function Ue(a, t) {
  return Un(Xn, a, t);
}
function V(a, t) {
  const e = Hn(a, t);
  if (e !== void 0)
    return pt(a, t)?.attributes?.unit_of_measurement === "kW" ? e * 1e3 : e;
}
let lt = Ue("cs"), Ve = "auto";
function Jn(a, t = "auto") {
  lt = a, Ve = t;
}
function Sa(a, t = 1e3) {
  return a.some((e) => e !== void 0 && Math.abs(e) >= t) ? "kW" : "W";
}
function js(a) {
  const t = Ve === "auto" ? Math.abs(Math.round(a * 100) / 100) < 10 ? 2 : Math.abs(Math.round(a * 10) / 10) < 100 ? 1 : 0 : Ve;
  return t === 2 ? lt.two(a) : t === 1 ? lt.one(a) : lt.whole(a);
}
function rt(a, t) {
  return t === "kW" ? `${js(a / 1e3)} kW` : `${lt.whole(Math.round(a))} W`;
}
function O(a, t = 0) {
  return t === 0 ? lt.whole(a) : lt.one(a);
}
function q(a, t) {
  if (t === 0) return lt.whole(a);
  if (t === 1) return lt.one(a);
  if (t === 2) return lt.two(a);
  const e = lt.one(1.5).charAt(1), s = 10 ** t, n = Math.round(Math.abs(a) * s);
  return `${a < 0 && n > 0 ? "−" : ""}${lt.whole(Math.floor(n / s))}${e}${String(n % s).padStart(t, "0")}`;
}
function Te(a) {
  return `${new Intl.DateTimeFormat(lt.locale, { weekday: "short" }).format(a)} ${lt.day(a)}`;
}
function Qn(a) {
  return new Intl.DateTimeFormat(lt.locale, { weekday: "short" }).format(a);
}
function zs(a) {
  return lt.day(a);
}
function pe(a) {
  const t = new Intl.DateTimeFormat(lt.locale, { weekday: "long" }).format(a);
  return t.charAt(0).toLocaleUpperCase(lt.locale) + t.slice(1);
}
function st(a) {
  return lt.time(a);
}
function W(a) {
  return lt.percent(typeof a == "number" ? O(a) : a);
}
function Qt(a, t) {
  const e = pt(a, t), s = it(a, t);
  if (s === void 0) return;
  const n = Number(s);
  if (!Number.isFinite(n)) return;
  const o = e?.attributes?.unit_of_measurement;
  return o === "Wh" ? n / 1e3 : o === "MWh" ? n * 1e3 : n;
}
function nt(a) {
  return a < (Ve === 1 ? 0.05 : 5e-3) ? "0" : js(a);
}
function to(a, t, e) {
  const s = a ? Date.parse(a) : NaN;
  if (!Number.isFinite(s)) return;
  const n = Math.max(0, Math.round((t - s) / 6e4));
  return n < 1 ? e.ago.now : n < 60 ? e.ago.minutes(n) : n < 1440 ? e.ago.hours(Math.round(n / 60)) : e.ago.days(Math.round(n / 1440));
}
const yt = ["sun", "bat", "grid"], ye = ["house", "car", "boil", "batIn", "gridOut"], Ee = (a) => a === void 0 ? void 0 : Math.max(0, a), Q = (a, t) => a !== void 0 && a >= t;
function Bs(a) {
  if (a === "Disconnected") return "disconnected";
  if (a === "Waiting") return "connected";
  if (a === "Charging") return "charging";
}
function eo(a, t, e) {
  const s = t.entities, n = t.num.flows.idle_threshold, o = Ee(V(a, s.pv.power)), i = V(a, s.battery.power), r = V(a, s.grid.power), l = Ee(V(a, s.house.power)), d = Ee(V(a, s.wallbox.power)), h = Ee(V(a, s.boiler.power)), c = i === void 0 ? void 0 : Math.max(0, i), u = i === void 0 ? void 0 : Math.max(0, -i), g = r === void 0 ? void 0 : Math.max(0, -r), y = r === void 0 ? void 0 : Math.max(0, r), v = l === void 0 ? void 0 : Math.max(0, l - (d ?? 0) - (h ?? 0)), b = (z) => Q(z, n) ? z : 0, p = { sun: b(o), bat: b(c), grid: b(g) }, f = p.sun + p.bat + p.grid, x = [
    ["house", v],
    ["car", d],
    ["boil", h],
    ["batIn", u],
    ["gridOut", y]
  ], $ = x.reduce((z, [, k]) => z + b(k), 0), w = { sun: 0, bat: 0, grid: 0 };
  for (const z of yt) w[z] = f > 0 ? p[z] * $ / f : 0;
  const E = [], T = {}, S = { sun: 0, bat: 0, grid: 0 };
  for (const [z, k] of x) {
    if (!Q(k, n)) continue;
    let N = k;
    const tt = { sun: 0, bat: 0, grid: 0 };
    for (const R of yt) {
      const D = Math.min(w[R], N);
      w[R] -= D, N -= D, tt[R] = D / k, (z === "house" || z === "car" || z === "boil") && (S[R] += D), D > 0.5 && E.push({ from: R, to: z, watts: D });
    }
    T[z] = tt;
  }
  const A = S.sun + S.bat + S.grid, j = { sun: 0, bat: 0, grid: 0 };
  if (A > 0)
    for (const z of yt) j[z] = S[z] / A;
  else if (f > 0)
    for (const z of yt) j[z] = p[z] / f;
  const M = { house: { ...j }, car: { ...j }, boil: { ...j } };
  for (const z of ["house", "car", "boil"]) {
    const k = T[z];
    k && k.sun + k.bat + k.grid > 0 && (M[z] = k);
  }
  const L = {
    sun: o,
    batDis: c,
    batIn: u,
    imp: g,
    exp: y,
    other: v,
    car: d,
    boil: h,
    share: j,
    loadShare: M,
    flows: E,
    soc: V(a, s.battery.state_of_charge),
    carSoc: V(a, s.car.state_of_charge),
    carRange: V(a, s.car.range),
    boilTemp: V(a, s.boiler.temperature),
    carLink: Bs(it(a, s.wallbox.status))
  };
  return Object.assign(L, ao(L, t.num.flows, e)), L;
}
function ao(a, t, e) {
  const s = t.idle_threshold, n = (v) => Q(v, s);
  if ([a.sun, a.batDis, a.imp, a.other].every((v) => v === void 0)) return {};
  if (n(a.sun) && !n(a.imp) && !n(a.batDis)) {
    let v;
    return (a.exp ?? 0) > t.export_notice && !n(a.batIn) ? v = e.summary.exportSurplus : n(a.car) ? v = e.summary.sunChargesCar(n(a.batIn)) : n(a.batIn) ? v = e.summary.sunChargesBattery : v = e.summary.sunCoversHouse, { summary: v, summarySource: "sun" };
  }
  const r = [["house", a.other], ["car", a.car], ["boil", a.boil]].filter(([, v]) => n(v)).map(([v, b]) => [v, b]), l = r.reduce((v, [, b]) => v + b, 0), d = r.filter(([, v]) => v >= t.source_min_share / 100 * l).sort((v, b) => b[1] - v[1]);
  if (d.length && !(d.length === 1 && d[0][0] === "house")) {
    const v = d.reduce((f, [, x]) => f + x, 0), b = { sun: 0, bat: 0, grid: 0 };
    for (const [f, x] of d) for (const $ of yt) b[$] += a.loadShare[f][$] * x / v;
    const p = Ma(b, t, e);
    return { summary: e.summary.loadsTake(d.map(([f]) => f), p.text), summarySource: p.main };
  }
  const { sun: h, bat: c, grid: u } = a.loadShare.house;
  if (u > t.grid_deviation_share / 100) return { summary: e.summary.fromGrid, summarySource: "grid" };
  const g = t.source_min_share / 100;
  if (h < g && u < g && c > 0) return { summary: e.summary.fromBattery, summarySource: "bat" };
  const y = Ns(a.loadShare.house, g);
  return y.length ? { summary: e.summary.houseTakes(Os(y, e)), summarySource: y[0] } : { summary: e.summary.nothing };
}
function Os(a, t) {
  return t.from[a[0]] + a.slice(1).map((e) => ` ${t.and} ${t.alsoFrom[e]}`).join("");
}
function Ns(a, t) {
  return yt.filter((e) => a[e] >= t).sort((e, s) => a[s] - a[e]);
}
function Ma(a, t, e) {
  let s = Ns(a, t.source_min_share / 100);
  s.length || (s = ["sun"]);
  const n = a.grid > t.grid_deviation_share / 100;
  return { text: Os(s, e), main: n ? "grid" : s[0], deviation: n };
}
function so(a, t) {
  if (!(a === void 0 || t === void 0))
    return a === "off" && t === "on" ? "on" : a === "on" && t === "off" ? "off" : "unclear";
}
const no = `
  --hdk-page: #000000;
  --hdk-card: #1c1c1e;
  --hdk-el: #2c2c2e;
  --hdk-sep: rgb(84 84 88 / 65%);
  --hdk-text: #ffffff;
  --hdk-secondary: #98989f;
  --hdk-nodata: #8e8e93;
  --hdk-blue: #0a84ff;
  --hdk-primary: #0a6ed1;
  --hdk-button: rgb(118 118 128 / 24%);
  --hdk-pop-shadow: rgb(0 0 0 / 55%);
  --hdk-accent: var(--hdk-blue);
  --hdk-switch-off: rgb(120 120 128 / 36%);
  --hdk-track: var(--hdk-el);
  --hdk-track-compact: #3a3a3c;
  --hdk-bar: rgb(255 255 255 / 14%);
  --hdk-tick: rgb(255 255 255 / 28%);
  --hdk-seg-thumb: #636366;
  --hdk-seg-text: #ebebf5;
  --hdk-seg-selected: #ffffff;
  --hdk-bubble: #3a3a3c;
  --hdk-bubble-text: #ffffff;
  --hdk-tile: var(--hdk-card);
  --hdk-tile-text: var(--hdk-text);
  --hdk-tile-border: var(--hdk-sep);
  --hdk-tile-on: var(--hdk-primary);
  --hdk-tile-on-text: #ffffff;
  --hdk-tile-on-sub: #ffffff;
  --hdk-tile-on-border: transparent;
  --hdk-tile-mixed: #17395d;
  --hdk-tile-badge: rgb(255 255 255 / 16%);
  --hdk-sheet-bg: var(--hdk-card);
  --hdk-sheet-text: var(--hdk-text);
  --hdk-sheet-border: rgb(255 255 255 / 10%);
  --hdk-sheet-grabber: rgb(255 255 255 / 28%);
  --hdk-sheet-backdrop: 60%;
  --hdk-sheet-button: var(--hdk-button);
  --hdk-ring-track: rgb(118 118 128 / 24%);
  --hdk-ring-text: var(--hdk-text);
  --hdk-ring-sub: var(--hdk-secondary);
`, oo = `
  --hdk-page: #f2f2f7;
  --hdk-card: #ffffff;
  --hdk-el: #f2f2f7;
  --hdk-sep: rgb(60 60 67 / 29%);
  --hdk-text: #000000;
  --hdk-secondary: #5f5f66;
  --hdk-nodata: #6e6e73;
  --hdk-blue: #0a6ed1;
  --hdk-button: rgb(118 118 128 / 12%);
  --hdk-pop-shadow: rgb(0 0 0 / 22%);
  --hdk-switch-off: rgb(120 120 128 / 32%);
  --hdk-track-compact: #e5e5ea;
  --hdk-bar: rgb(60 60 67 / 18%);
  --hdk-tick: rgb(60 60 67 / 30%);
  --hdk-seg-thumb: #ffffff;
  --hdk-seg-text: #000000;
  --hdk-seg-selected: #000000;
  --hdk-bubble: #1c1c1e;
  --hdk-tile-on: #d8e8f8;
  --hdk-tile-on-text: #000000;
  --hdk-tile-on-sub: #0a5cb0;
  --hdk-tile-on-border: #0a6ed1;
  --hdk-tile-mixed: #e6eff9;
  --hdk-tile-badge: rgb(60 60 67 / 14%);
  --hdk-sheet-border: rgb(0 0 0 / 8%);
  --hdk-sheet-grabber: rgb(60 60 67 / 30%);
  --hdk-sheet-backdrop: 35%;
`;
function io(a) {
  const t = ce(`${a}-sheet`), e = ce(`${a}-climate`);
  return At`
    :host {
      ${ce(no)}
    }
    :host(:where([data-light])) {
      ${ce(oo)}
    }
    ${t},
    ${e} {
      --hdk-tile: var(--hdk-el);
    }
    ${e} {
      --hdk-accent: var(--hdk-blue);
    }
  `;
}
class ro {
  constructor(t, e = () => {
  }) {
    this.host = t, this.changed = e, this.prefersDark = !0, this.onChange = (s) => {
      this.prefersDark = s.matches, this.changed();
    };
  }
  connect() {
    this.query = typeof window.matchMedia == "function" ? window.matchMedia("(prefers-color-scheme: dark)") : void 0, this.prefersDark = this.query?.matches ?? !0, this.query?.addEventListener?.("change", this.onChange);
  }
  disconnect() {
    this.query?.removeEventListener?.("change", this.onChange), this.query = void 0;
  }
  /** True in the light mode. */
  light(t) {
    const e = t?.themes?.darkMode;
    return !(typeof e == "boolean" ? e : this.prefersDark);
  }
  /** Sets `data-light` on the card; returns the light mode. */
  apply(t) {
    const e = this.light(t);
    return this.host.toggleAttribute("data-light", e), e;
  }
}
const lo = [
  wa,
  io("ed"),
  At`
  :host {
    display: block;
    /* The shared surfaces, texts and colours of the controls are the kit's (paletteStyles, CURRENT_SPEC.md kitu, Barvy). */
    --ed-card: var(--hdk-card);
    --ed-tile: var(--hdk-el);
    --ed-tint-base: #000000;
    --ed-track: var(--hdk-track);
    --ed-track-page: #2c2c2e;
    --ed-text: var(--hdk-text);
    --ed-secondary: var(--hdk-secondary);
    --ed-off: #8e8e93;
    /* No data ("––"): DASHBOARD_UX_SYSTEM.md, Text. */
    --ed-nodata: var(--hdk-nodata);
    --ed-sep: var(--hdk-sep);
    --ed-bar: var(--hdk-bar);
    --ed-tick: var(--hdk-tick);
    --ed-switch-off: var(--hdk-switch-off);
    /* Selected segment: grey #636366 with white text in the dark, white with black in the light (uživatel 16. 11. 2026: „Q289 dark V4, light V0“): the kit's. */
    --ed-seg-thumb: var(--hdk-seg-thumb);
    --ed-seg-text: var(--hdk-seg-text);
    --ed-seg-selected: var(--hdk-seg-selected);
    --ed-btn: rgb(118 118 128 / 24%);
    --ed-badge: rgb(255 255 255 / 8%);
    --ed-fill-idle: rgb(255 255 255 / 17%);
    --ed-gauge-track: rgb(255 255 255 / 14%);
    --ed-track-compact: var(--hdk-track-compact);
    --ed-pop: #3a3a3c;
    --ed-pop-sec: #c7c7cc;
    --ed-pop-line: rgb(255 255 255 / 14%);
    --ed-pop-shadow: var(--hdk-pop-shadow);
    --ed-bubble: var(--hdk-bubble);
    --ed-bubble-text: var(--hdk-bubble-text);
    color: var(--ed-text);
  }

  :host([data-light]) {
    --ed-tint-base: #ffffff;
    /* The track of a control that stands on the page itself (the detail), not on a white card: it would vanish on #f2f2f7. */
    --ed-track-page: #e3e3e8;
    --ed-badge: rgb(60 60 67 / 8%);
    --ed-fill-idle: rgb(60 60 67 / 16%);
    --ed-gauge-track: rgb(60 60 67 / 16%);
    --ed-pop: #ffffff;
    --ed-pop-sec: #5f5f66;
    --ed-pop-line: rgb(60 60 67 / 18%);
  }

  .page {
    display: grid;
    gap: 12px;
    min-width: 0;
    /* The accent of the controls of the kit is the card's (configuration). */
    --hdk-accent: var(--ed-accent);
  }

  h1,
  h2,
  h3,
  p,
  ul {
    margin: 0;
  }

  h1 {
    padding: 4px 4px 0;
    font-size: 28px;
    font-weight: 700;
    line-height: 34px;
  }

  button {
    font-family: inherit;
  }

  button:focus-visible {
    outline: 2px solid var(--ed-accent);
    outline-offset: 2px;
    border-radius: 12px;
  }

  .panel {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-width: 0;
    box-sizing: border-box;
    padding: 16px 16px 12px;
    border-radius: 12px;
    background: var(--ed-card);
    /* Popups and hints lie over the page and never move or resize anything. */
    overflow: visible;
  }

  /* The enlarged car picture must not reach over the edges of its card. */
  .panel.car-panel {
    overflow: hidden;
  }

  .panel h2 {
    font-size: 22px;
    font-weight: 700;
    line-height: 28px;
  }

  .head {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .head.click {
    cursor: pointer;
  }

  .title-btn {
    all: unset;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border-radius: 6px;
    cursor: pointer;
  }

  .title-btn:focus-visible {
    outline: 2px solid var(--ed-accent);
    outline-offset: 3px;
  }

  .title-btn svg {
    width: 14px;
    height: 14px;
    margin-top: 1px;
    fill: var(--ed-off);
  }

  /* The state line under a heading: a dot and a sentence in the colour of the energy source. */
  .state {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    color: var(--sc, var(--ed-secondary));
    font-size: 15px;
    font-weight: 500;
    line-height: 20px;
  }

  :host([data-light]) .state.tinted {
    color: color-mix(in srgb, var(--sc) 45%, #000);
  }

  /* Teplá voda and the car: the state keeps room for two lines, so a longer state („· Boost“) moves nothing (uživatel 12. 11. 2026: „Q130 A“). */
  #h-water + .state,
  #h-car + .state {
    min-height: 40px;
  }

  .boost-mark {
    color: var(--ed-warning);
  }

  :host([data-light]) .boost-mark {
    color: color-mix(in srgb, var(--ed-warning) 45%, #000);
  }

  /* „· Auto“: the house charges by itself, a normal state, so grey (uživatel 15. 11. 2026: „Q269 auto“). */
  .auto-mark {
    color: var(--ed-secondary);
  }

  /* Beside the first line when the state has two. */
  .state .dot {
    flex: none;
    width: 8px;
    height: 8px;
    margin-top: 6px;
    border-radius: 4px;
    background: var(--sc, var(--ed-secondary));
  }

  /* ------------------------------------------------------------ alerts */
  .alerts {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .group-label {
    padding: 0 4px;
    color: var(--ed-secondary);
    font-size: 13px;
    font-weight: 500;
    line-height: 18px;
  }

  .alert {
    display: grid;
    grid-template-columns: 28px minmax(0, 1fr);
    align-items: center;
    gap: 10px;
    min-height: 44px;
    padding: 6px 0;
  }

  .alert .badge {
    width: 28px;
    height: 28px;
  }

  .alert .badge svg {
    width: 16px;
    height: 16px;
  }

  .alert .row-title {
    font-size: 15px;
    line-height: 20px;
  }

  .alert .badge {
    background: color-mix(in srgb, var(--ed-accent) 18%, transparent);
  }

  .alert .badge svg {
    fill: var(--ed-accent);
  }

  .alert.warn .badge {
    background: color-mix(in srgb, var(--ed-warning) 18%, transparent);
  }

  .alert.warn .badge svg {
    fill: var(--ed-warning);
  }

  .alert-text {
    color: var(--ed-secondary);
    font-size: 13px;
    line-height: 18px;
  }

  /* ------------------------------------------------------------ Sankey */
  .flow {
    position: relative;
    width: 100%;
  }

  .flow > svg {
    position: absolute;
    inset: 0 auto auto 0;
    overflow: visible;
    pointer-events: none;
  }

  /* Colours of the bands: the colour of the source; in light mode darker (about 3 : 1 on white), the band fades towards the consumer. */
  .flow {
    --band-sun: var(--ed-sun);
    --band-bat: var(--ed-battery);
    --band-grid: var(--ed-grid);
    --band-a1: 0.9;
    --band-a2: 0.45;
  }

  :host([data-light]) .flow {
    --band-sun: color-mix(in srgb, var(--ed-sun) 68%, #000);
    --band-bat: color-mix(in srgb, var(--ed-battery) 75%, #000);
    --band-grid: color-mix(in srgb, var(--ed-grid) 92%, #000);
    --band-a1: 0.9;
    --band-a2: 0.6;
  }

  .tile {
    position: absolute;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 8px;
    border: 0;
    border-radius: 12px;
    background: var(--ed-tile);
    color: var(--ed-text);
    font: inherit;
    text-align: left;
    cursor: pointer;
  }

  .tile .icon {
    flex: none;
    width: 22px;
    height: 22px;
    fill: var(--ed-off);
  }

  .tile.on .icon,
  .tile.on .icon2 {
    fill: var(--tc);
  }

  .tile.on .icon {
    filter: drop-shadow(0 0 var(--gr) color-mix(in srgb, var(--tc) var(--ga), transparent));
  }

  .tile .text {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-width: 0;
  }

  .tile .name {
    color: var(--ed-secondary);
    font-size: 12px;
    font-weight: 500;
    line-height: 15px;
    white-space: nowrap;
  }

  /* On a tinted tile the secondary grey is too faint (4.5 : 1): the name takes the text colour. */
  .tile.on .name,
  .tile.battery .name {
    color: color-mix(in srgb, var(--ed-text) 82%, transparent);
  }

  .tile .value {
    font-size: 15px;
    font-weight: 600;
    line-height: 20px;
    letter-spacing: -0.01em;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  /* An active tile: the number is bigger and bold, the unit next to it smaller and grey (uživatel 3. 11. 2026, common visual language). */
  .tile.on .value {
    font-size: 17px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  /* The unit is muted text colour, not the secondary grey: on a saturated tile the grey has about 2.9 : 1 (measured), this 4.3 : 1 and more. */
  .tile.on .value small {
    color: color-mix(in srgb, var(--ed-text) 90%, transparent);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0;
  }

  :host([data-light]) .tile.on .value small {
    color: color-mix(in srgb, var(--ed-text) 65%, transparent);
  }

  /* Idle texts ("ingen produktion") may wrap to a second line on a narrow card; the tile is tall enough. */
  .tile.idle .value {
    color: var(--ed-secondary);
    font-size: 13px;
    font-weight: 400;
    line-height: 15px;
    white-space: normal;
  }

  /* An idle tile with the grey level fill (battery, connected car, cold boiler): the word and the name in the text colour, not the secondary grey (2.8 : 1 on the fill, uživatel 3. 11. 2026). */
  .tile.idle.fill .name {
    color: color-mix(in srgb, var(--ed-text) 82%, transparent);
  }

  .tile.idle.fill .value {
    color: var(--ed-text);
  }

  :host([data-light]) .tile.idle.battery .value {
    color: var(--ed-text);
  }

  /* Popups (sheets from the bottom): the house popup keeps every value on one line. */
  .house-pop .pop-row, .house-pop .pop-row span, .house-pop .pop-row b { white-space: nowrap; }
  .house-app { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 0; }
  .house-app .ell { color: var(--ed-pop-sec); font-size: 15px; line-height: 20px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .house-app b { font-size: 17px; line-height: 22px; font-weight: 600; white-space: nowrap; }
  .house-list { display: flex; flex-direction: column; gap: 10px; }
  .house-list .bat-cap { padding: 0 4px; }
  .house-item { overflow: hidden; }
  .house-body { margin: 0 12px 12px; padding: 4px 14px; border-radius: 12px; background: var(--ed-tile); display: flex; flex-direction: column; }
  /* The two columns of numbers have their own width (the power up to "10 000 W", the energy up to "99,9 kWh"), so a value of a thousand watts or more never runs into the next column. */
  .house-cook { display: grid; grid-template-columns: minmax(0, 1fr) minmax(76px, max-content) minmax(76px, max-content); column-gap: 12px; align-items: baseline; padding: 0; }
  .house-cook-head { font-size: 13px; line-height: 18px; color: var(--ed-secondary); text-align: right; justify-self: end; padding: 6px 0 2px; white-space: nowrap; }
  .house-cook-name { font-size: 15px; line-height: 20px; color: var(--ed-secondary); padding: 9px 0; min-width: 0; }
  .house-cook b { font-size: 15px; line-height: 20px; font-weight: 600; text-align: right; justify-self: end; white-space: nowrap; padding: 9px 0; font-variant-numeric: tabular-nums; }
  .house-line.wrap { flex-wrap: wrap; white-space: normal; }
  .house-line.wrap b { margin-left: auto; text-align: right; }
  .house-line.wrap b span { white-space: nowrap; }
  .house-micro { padding: 8px 0 4px; }
  .house-micro-cap { display: block; padding-bottom: 4px; font-size: 13px; line-height: 18px; color: var(--ed-secondary); }
  .house-micro svg { display: block; width: 100%; height: auto; }
  .house-micro .bat-axis.ticks { margin-top: 2px; font-size: 12px; }
  .house-micro-legend { display: flex; flex-wrap: wrap; gap: 2px 12px; padding-top: 6px; font-size: 13px; color: var(--ed-secondary); }
  .house-micro-legend span { display: inline-flex; align-items: center; gap: 6px; }
  .house-micro-legend i { width: 10px; height: 10px; border-radius: 3px; display: inline-block; }
  .house-panel { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--ed-sep); display: flex; flex-direction: column; gap: 2px; }
  .house-panel-head { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; padding-bottom: 6px; font-size: 15px; line-height: 20px; }
  .house-panel-head span { color: var(--ed-secondary); }
  .house-panel-head b { font-size: 17px; font-weight: 700; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .house-panel-row { display: flex; align-items: center; gap: 10px; padding: 6px 0; font-size: 15px; line-height: 20px; }
  .house-panel-row i { width: 12px; height: 12px; border-radius: 3px; flex: none; }
  .house-panel-row span { flex: 1; min-width: 0; }
  .house-panel-row b { font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .house-line { display: flex; justify-content: space-between; gap: 12px; padding: 9px 0; font-size: 15px; line-height: 20px; white-space: nowrap; }
  .house-line > span { color: var(--ed-secondary); }
  .house-line b { font-weight: 600; }
  .house-hero { display: block; font-size: 34px; line-height: 40px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .house-detail .bat-row .bat-value { font-size: 17px; line-height: 22px; font-weight: 600; }
  .house-icon { --mdc-icon-size: 24px; flex: none; color: var(--ed-secondary); }
  .house-app .house-icon { --mdc-icon-size: 18px; margin-right: 8px; vertical-align: -4px; }
  .house-idle { display: inline-flex; align-items: center; padding: 0 4px; }
  .house-idle svg { width: 22px; height: 22px; fill: var(--ed-text); }
  .pop-row span.ell { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  /* The popups are sheets from the bottom of the kit. One look in every card: the values of Klima, where the sheet comes from
     (surface #1C1C1E / white, secondary text, ✕ circle, grabber, edge and dimming). */
  ed-sheet {
    --hdk-sheet-bg: var(--ed-card);
    --hdk-sheet-text: var(--ed-text);
    --hdk-secondary: var(--ed-secondary);
    --hdk-sheet-button: rgb(118 118 128 / 24%);
    --hdk-sheet-grabber: rgb(255 255 255 / 28%);
    --hdk-sheet-border: rgb(255 255 255 / 10%);
    --hdk-sheet-backdrop: 60%;
  }
  :host([data-light]) ed-sheet {
    --hdk-sheet-button: rgb(118 118 128 / 12%);
    --hdk-sheet-grabber: rgb(60 60 67 / 30%);
    --hdk-sheet-border: rgb(0 0 0 / 8%);
    --hdk-sheet-backdrop: 35%;
  }

  .pop {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .pop-label {
    color: var(--ed-pop-sec);
    font-size: 13px;
    line-height: 18px;
  }

  .pop-label .note {
    color: var(--ed-warning);
  }

  .pop-level {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .pop-level-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
  }

  .pop-big {
    font-size: 28px;
    font-weight: 500;
    line-height: 34px;
    font-variant-numeric: tabular-nums;
  }

  .segs {
    display: flex;
    gap: 3px;
    height: 8px;
  }

  .segs > span {
    position: relative;
    flex: 1 1 0;
    overflow: hidden;
    border-radius: 3px;
    background: var(--ed-pop-line);
  }

  .segs i {
    position: absolute;
    inset: 0 auto 0 0;
  }

  .pop-rows {
    display: flex;
    flex-direction: column;
  }

  .pop-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    box-sizing: border-box;
    min-height: 30px;
    padding-top: 6px;
    border-top: 1px solid var(--ed-pop-line);
  }

  .pop-row span {
    color: var(--ed-pop-sec);
    font-size: 15px;
    line-height: 20px;
  }

  .pop-row b {
    font-size: 17px;
    font-weight: 600;
    line-height: 22px;
    font-variant-numeric: tabular-nums;
  }

  /* „Co se děje s autem“: three blocks, each a grey label and a sentence. */
  .car-info {
    gap: 14px;
  }

  /* The day of the car as a timeline (variant 2): time, a dot on a line, what happened; now is filled, next is dashed. */
  .timeline {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
  }

  .ev {
    display: grid;
    grid-template-columns: 44px 14px minmax(0, 1fr);
    gap: 8px;
  }

  .ev time,
  .ev .when {
    color: var(--ed-pop-sec);
    font-size: 13px;
    line-height: 20px;
    font-variant-numeric: tabular-nums;
  }

  .ev .line {
    position: relative;
  }

  .ev .line::before {
    content: "";
    position: absolute;
    left: 6px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: var(--ed-pop-line);
  }

  .ev:last-child .line::before {
    bottom: auto;
    height: 10px;
  }

  .ev .line::after {
    content: "";
    position: absolute;
    left: 2px;
    top: 5px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--ed-pop-sec);
  }

  /* Now: a dot in the colour of the text (blue would read as the grid); next: an open ring on a dashed line. */
  .ev.now .line::after {
    background: var(--ed-text);
  }

  .ev.next .line::after {
    box-sizing: border-box;
    background: transparent;
    border: 1.5px solid var(--ed-pop-sec);
  }

  .ev.now .line::before {
    background: repeating-linear-gradient(var(--ed-pop-line) 0 4px, transparent 4px 7px);
    top: 10px;
  }

  .ev .t {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding-bottom: 14px;
    font-size: 15px;
    line-height: 20px;
  }

  .ev .t b {
    font-weight: 600;
  }

  .ev .t > span {
    color: var(--ed-pop-sec);
  }

  .ev .t > .next-text {
    color: var(--ed-text);
  }

  .ev .t .state {
    margin: 0;
    color: var(--ed-text);
    font-weight: 600;
  }

  /* The dot of the timeline marks now; the dot of the state line would be a second one. */
  .ev .t .state .dot {
    display: none;
  }

  .info-row {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .info-text {
    margin: 0;
    font-size: 15px;
    line-height: 20px;
  }

  .info-text .dim,
  .info-text.dim {
    color: var(--ed-pop-sec);
  }

  .pop.day {
    gap: 6px;
  }

  .day-cols {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 16px;
    align-items: start;
  }

  .day-total {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding-bottom: 4px;
    color: var(--ed-pop-sec);
    font-size: 13px;
    line-height: 18px;
  }

  .day-total b {
    color: var(--ed-text);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  .day-item {
    display: grid;
    grid-template-columns: 8px minmax(0, 1fr) auto;
    align-items: center;
    gap: 8px;
    min-height: 36px;
    border-top: 1px solid var(--ed-pop-line);
    font-size: 15px;
    line-height: 20px;
  }

  .day-item i {
    width: 8px;
    height: 8px;
    border-radius: 4px;
  }

  .day-item span {
    white-space: nowrap;
  }

  .day-item b {
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  /* --------------------------------------------------------------- car */
  .car-top {
    position: relative;
    height: 168px;
  }

  /* The title (ⓘ „Co se děje s autem“) lies above the enlarged hit area of the picture; the rest of the head lets taps through. */
  .car-top .head {
    position: relative;
    z-index: 2;
    pointer-events: none;
  }

  .car-top .head .title-btn {
    pointer-events: auto;
  }

  .car-art {
    position: absolute;
    right: -4px;
    bottom: 0;
    width: 276px;
    height: 150px;
    pointer-events: none;
    /* Scaled up from the ground line, around the car (ui: car.image_scale). */
    transform-origin: 61% 100%;
  }

  .car-art .glow {
    position: absolute;
    inset: auto 6px 2px;
    height: 30px;
    border-radius: 50%;
    opacity: 0.95;
  }

  .car-art .shadow {
    position: absolute;
    inset: auto 14px 9px 22px;
    height: 8px;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgb(0 0 0 / 65%), transparent);
  }

  .car-art img {
    position: absolute;
    right: 8px;
    bottom: 10px;
    display: block;
    width: 204px;
    max-height: 101px;
    object-fit: contain;
    filter: drop-shadow(0 6px 10px rgb(0 0 0 / 45%));
  }

  /* The hit area of the car picture: the same box and scaling as the picture, so it covers the car and nothing else. */
  .car-art.car-hitbox {
    z-index: 1;
  }

  .car-hit {
    position: absolute;
    right: 8px;
    bottom: 10px;
    width: 204px;
    height: 101px;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
    pointer-events: auto;
    touch-action: manipulation;
    -webkit-touch-callout: none;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
    -webkit-user-select: none;
  }

  .car-hit:focus-visible {
    outline: 2px solid var(--ed-accent, #0a84ff);
    outline-offset: 2px;
    border-radius: 12px;
  }

  /* Over the lower right of the picture; it lies on top and moves nothing. */
  .car-hint {
    position: absolute;
    z-index: 6;
    right: 8px;
    bottom: 8px;
    padding: 8px 12px;
    border-radius: 12px;
    background: var(--ed-bubble, #3a3a3c);
    color: var(--ed-bubble-text, #ffffff);
    box-shadow: 0 6px 20px rgb(0 0 0 / 55%);
    font-size: 13px;
    line-height: 18px;
    pointer-events: none;
  }

  .car-soc {
    position: absolute;
    left: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
  }

  .soc {
    font-size: 52px;
    font-weight: 400;
    line-height: 54px;
    letter-spacing: -0.5px;
    font-variant-numeric: tabular-nums;
  }

  .soc small {
    color: var(--ed-secondary);
    font-size: 20px;
  }

  .range {
    color: var(--ed-secondary);
    font-size: 15px;
    line-height: 20px;
  }

  .range b {
    color: var(--ed-text);
    font-weight: 500;
  }

  /* „→ 75 % za asi 40 min“: what the user wants to know after the charge (uživatel 16. 11. 2026), one reserved line. */
  .eta {
    color: var(--ed-text);
    font-size: 15px;
    font-weight: 600;
    line-height: 20px;
  }

  /* The settings of charging as one row like Cílové teploty, under the mode. */
  .charge-settings {
    margin: 0 -4px;
  }

  .charge-settings .rowbtn {
    padding: 4px;
  }

  /* The sliders line up with the title and the mode (the row is widened by 4 px for its touch area). */
  .charge-fields {
    padding: 0 4px;
  }

  .meter-wrap {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .meter {
    position: relative;
    display: flex;
    gap: 2px;
    height: 34px;
  }

  .meter > span {
    position: relative;
    flex: 1 1 0;
    overflow: hidden;
    border-radius: 0;
    background: var(--ed-tile);
  }

  .meter > span:first-child {
    border-radius: 12px 0 0 12px;
  }

  .meter > span:last-of-type {
    border-radius: 0 12px 12px 0;
  }

  .meter > span > i {
    position: absolute;
    inset: 0 auto 0 0;
    background: var(--ed-car);
  }

  .meter .limit {
    position: absolute;
    top: 0;
    bottom: 0;
    border-left: 2px solid var(--ed-text);
    opacity: 0.8;
  }

  .meter-label {
    position: relative;
    height: 16px;
    color: var(--ed-secondary);
    font-size: 12px;
    line-height: 16px;
  }

  .meter-label span {
    position: absolute;
    transform: translateX(-50%);
    white-space: nowrap;
  }

  .mix {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .mix-head {
    display: flex;
    justify-content: space-between;
    color: var(--ed-secondary);
    font-size: 15px;
    line-height: 20px;
    font-variant-numeric: tabular-nums;
  }

  .mix-bar {
    display: flex;
    gap: 2px;
    height: 20px;
    border-radius: 7px;
    overflow: hidden;
  }

  .mix-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 12px;
    font-size: 13px;
    line-height: 20px;
  }

  .mix-legend span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .mix-legend i {
    width: 10px;
    height: 10px;
    border-radius: 3px;
  }

  .mix-legend em {
    color: var(--ed-secondary);
    font-style: normal;
    font-variant-numeric: tabular-nums;
  }

  .mode {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .mode-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 17px;
    line-height: 22px;
  }

  /* The row title stays whole; the description takes the rest (one line, two lines without the dot, or flowing text). */
  #mode-l {
    flex: none;
  }

  .mode-sub {
    display: grid;
    justify-items: end;
    min-width: 0;
    color: var(--ed-secondary);
    font-size: 13px;
    line-height: 18px;
    text-align: right;
  }

  .mode-sub > span {
    grid-area: 1 / 1;
  }

  .mode-sub > .spare {
    visibility: hidden;
  }

  /* --------------------------------------------------------- hot water */
  .water {
    display: flex;
    flex-direction: column;
  }

  .source {
    box-sizing: border-box;
    padding: 12px 12px 0;
    border-radius: 12px;
    background: var(--ed-tile);
    overflow: hidden;
    container: source / inline-size;
  }

  .source-top {
    display: grid;
    grid-template-columns: 108px minmax(0, 1fr);
    align-items: start;
    gap: 12px;
  }

  .arc {
    position: relative;
    width: 108px;
    height: 102px;
  }

  .arc > svg {
    position: absolute;
    top: 0;
    left: 0;
    display: block;
  }

  .arc-num {
    position: absolute;
    inset: 27px 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .arc-num b {
    font-size: 36px;
    font-weight: 500;
    line-height: 38px;
    letter-spacing: -0.5px;
    font-variant-numeric: tabular-nums;
  }

  /* Light mode: a darker outline, the white knob would vanish on the light track (uživatel 12. 11. 2026: „Q124 A“; #8E8E93 to white 3,3 : 1). */
  :host([data-light]) .arc .knob {
    stroke: #8e8e93;
    stroke-width: 1.5px;
  }

  /* Off: the temperature the gas boiler keeps is grey (CURRENT_SPEC.md, Zásobník: „v Off šedá“). */
  .arc-num.dim b {
    color: var(--ed-secondary);
  }

  /* „––“ in the grey of no data (DASHBOARD_UX_SYSTEM.md, Text). */
  .arc-num b.nodata {
    color: var(--ed-nodata);
  }

  .arc-num span {
    color: var(--ed-pop-sec);
    font-size: 13px;
    font-weight: 500;
    line-height: 15px;
  }

  :host([data-light]) .arc-num span {
    color: var(--ed-secondary);
  }

  .arc-min,
  .arc-max {
    position: absolute;
    top: 87px;
    transform: translateX(-50%);
    color: var(--ed-secondary);
    font-size: 12px;
    line-height: 14px;
    font-variant-numeric: tabular-nums;
  }

  .arc-min {
    left: 25px;
  }

  .arc-max {
    left: 83px;
  }

  .source-body {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-width: 0;
    height: 100px;
  }

  /* On a narrow card (320–360 px) the switch beside the gauge would be under 45 px per option and "Manual" would not fit
     (Q118, 12. 11. 2026): the switch moves under the gauge, across the whole tile. */
  @container source (max-width: 299px) {
    .source-top {
      row-gap: 12px;
    }
    .source-body {
      display: contents;
    }
    .source-body > ed-segmented {
      grid-column: 1 / -1;
    }
  }

  .source-title {
    font-size: 17px;
    font-weight: 600;
    line-height: 22px;
    white-space: nowrap;
  }

  .source-line {
    font-size: 13px;
    line-height: 18px;
  }

  /* Texts joined by a dot: ha-dashboard-kit/joined (joinedStyles, added in ha-energie-dashboard.ts). */
  .nodata {
    color: var(--ed-nodata);
    font-weight: 400;
  }

  .source-line .joined-sep {
    color: var(--ed-secondary);
  }

  .source-line .src {
    color: var(--c);
    font-weight: 500;
  }

  /* Only a source colour is darker in the light mode; the neutral grey stays grey (CURRENT_SPEC.md, Teplá voda: „neohřívá“ šedě). */
  :host([data-light]) .source-line .src.tinted {
    color: color-mix(in srgb, var(--c) 45%, #000);
  }

  .warn,
  .mode-sub.warn,
  .hint.warn {
    color: var(--ed-warning);
  }

  :host([data-light]) .warn,
  :host([data-light]) .mode-sub.warn,
  :host([data-light]) .hint.warn {
    color: color-mix(in srgb, var(--ed-warning) 45%, #000);
  }

  .source-line .dim {
    color: var(--ed-secondary);
  }

  .subrow {
    margin: 10px -12px 0;
    border-top: 1px solid var(--ed-sep);
  }

  .rowbtn {
    all: unset;
    box-sizing: border-box;
    display: grid;
    /* The value keeps its unbreakable parts ("Přetoky 60 °C", "Boost 55 °C"); a long title wraps instead (Q118). */
    grid-template-columns: auto minmax(min-content, 1fr) auto;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: 48px;
    padding: 4px 12px;
    color: var(--ed-text);
    cursor: pointer;
  }

  .rowbtn:focus-visible {
    outline: 2px solid var(--ed-accent);
    outline-offset: -2px;
    border-radius: 10px;
  }

  .rowbtn-title {
    font-size: 15px;
    font-weight: 500;
    line-height: 20px;
  }

  /* On narrow phones the value has one part per line instead of being cut. */
  .rowbtn-value {
    color: var(--ed-secondary);
    font-size: 15px;
    line-height: 20px;
    text-align: right;
  }

  .rowbtn-value b {
    color: var(--ed-text);
    font-weight: 500;
  }

  /* Off: grey like the temperature on the gauge (CURRENT_SPEC.md, Zásobník: „v Off šedá“). */
  .rowbtn-value b.off {
    color: var(--ed-secondary);
  }

  /* The water between the two tiles: connectors and the mixing capsule. */
  .link {
    width: 0;
    height: 8px;
    margin: 0 auto;
    /* Off: a grey dotted line (CURRENT_SPEC.md, Teplá voda: Mísení). */
    border-left: 2px dotted #636366;
  }

  .link.on {
    border-left-style: solid;
    border-left-color: var(--ed-text);
  }

  .mixcap {
    position: relative;
    align-self: center;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 10px;
    height: 48px;
    padding: 0 8px 0 14px;
    border-radius: 24px;
    background: var(--ed-tile);
  }

  .mixcap-text {
    display: flex;
    flex-direction: column;
    font-size: 15px;
    font-weight: 500;
    line-height: 20px;
  }

  .mixcap-note {
    color: var(--ed-secondary);
    font-size: 12px;
    font-weight: 400;
    line-height: 14px;
  }

  /* ------------------------------------------------------------- lists */
  .group {
    padding: 2px 12px;
    list-style: none;
    border-radius: 12px;
    background: var(--ed-tile);
  }

  .group > li + li {
    border-top: 1px solid var(--ed-sep);
  }

  .row {
    display: grid;
    grid-template-columns: 40px minmax(0, 1fr) auto auto;
    align-items: center;
    gap: 10px;
    box-sizing: border-box;
    width: 100%;
    min-height: 60px;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-align: left;
  }

  .row-btn {
    cursor: pointer;
  }

  .row-btn:disabled {
    cursor: default;
  }

  .row-btn:focus-visible {
    outline: 2px solid var(--ed-accent);
    outline-offset: -2px;
  }

  .badge {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--bc, transparent) 16%, var(--ed-badge));
  }

  .badge svg {
    width: 24px;
    height: 24px;
    fill: var(--bc, var(--ed-off));
  }

  .row-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .row-title {
    font-size: 17px;
    font-weight: 500;
    line-height: 21px;
  }

  .row-sub {
    color: var(--ed-secondary);
    font-size: 15px;
    line-height: 20px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Wallbox: the power and the age of the car data („z auta právě teď“) under it when they do not fit one line (uživatel 12. 11. 2026: „Q132 A“). */
  .row-sub.wrap {
    white-space: normal;
  }

  /* The source colour a little lighter on the tile grey: the blue of the grid has 4.2 : 1 there, this 5 : 1 and more. */
  .row-sub b {
    color: color-mix(in srgb, var(--c, var(--ed-text)) 82%, #fff);
    font-weight: 500;
  }

  :host([data-light]) .row-sub b {
    color: color-mix(in srgb, var(--c, var(--ed-text)) 45%, #000);
  }


  .chevron {
    width: 14px;
    height: 14px;
    fill: var(--ed-secondary);
    transition: transform 0.25s;
  }

  [aria-expanded="true"] > .chevron,
  .chevron.turned {
    transform: rotate(180deg);
  }

  @media (prefers-reduced-motion: reduce) {
    .chevron {
      transition: none;
    }
  }

  /* Detail of a row: grows open under the row, inside the same group. */
  .fold {
    display: grid;
    grid-template-rows: 0fr;
    visibility: hidden;
    transition:
      grid-template-rows 0.28s ease,
      visibility 0s linear 0.28s;
  }

  .fold.open {
    grid-template-rows: 1fr;
    visibility: visible;
    transition-delay: 0s;
  }

  .fold > div {
    min-height: 0;
    overflow: hidden;
  }

  @media (prefers-reduced-motion: reduce) {
    .fold {
      transition: none;
    }
  }

  .detail {
    display: grid;
    gap: 16px;
    padding: 4px 12px 14px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    column-gap: 12px;
  }

  .mode .field {
    padding-bottom: 6px;
  }

  .field.off {
    opacity: 0.5;
    pointer-events: none;
  }

  .field ed-slider {
    grid-column: 1 / -1;
    margin-top: 2px;
  }

  .field-label {
    display: flex;
    flex-direction: column;
    font-size: 17px;
    line-height: 22px;
  }

  .field-value {
    font-size: 28px;
    font-weight: 500;
    line-height: 34px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .field-value small {
    color: var(--ed-secondary);
    font-size: 15px;
  }

  .hint {
    color: var(--ed-secondary);
    font-size: 13px;
    line-height: 18px;
  }

  .switch-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 12px;
    min-height: 64px;
    border-top: 1px solid var(--ed-sep);
  }

  .switch-text {
    display: flex;
    flex-direction: column;
  }

  .switch-title {
    font-size: 17px;
    line-height: 22px;
  }

  .feedback {
    min-height: 18px;
    padding: 0 4px;
    color: var(--ed-secondary);
    font-size: 13px;
    line-height: 18px;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* Popup of the battery: gauge of ten pills, estimate, trend (CURRENT_SPEC.md, Baterie). */
  .bat-pop {
    --pill: var(--ed-pop-line);
  }

  .bat-gauge {
    display: flex;
    gap: 2px;
  }

  .pill {
    position: relative;
    flex: 1 1 0;
    overflow: hidden;
    background: var(--pill);
  }

  .pill i {
    position: absolute;
    inset: 0 auto 0 0;
  }

  .bat-estimate {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--ed-pop-sec);
    font-size: 15px;
    line-height: 20px;
  }

  .bat-estimate svg {
    width: 16px;
    height: 16px;
    flex: none;
    fill: none;
    stroke: currentcolor;
    stroke-width: 1.6;
    stroke-linecap: round;
  }

  .bat-estimate.plain {
    color: var(--ed-secondary);
  }

  .bat-chart .axis {
    stroke: var(--ed-tick);
    stroke-width: 1.5;
  }

  .bat-legend {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    color: var(--ed-pop-sec);
    font-size: 13px;
    line-height: 18px;
  }

  .bat-legend span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .bat-legend.wrap {
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 6px 16px;
  }

  .bat-legend .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  .bat-legend .bar {
    width: 16px;
    height: 3px;
    border-radius: 2px;
  }

  .bat-legend .swatch {
    width: 16px;
    height: 8px;
    border-radius: 2px;
    opacity: 0.45;
  }

  .bat-detail > ed-segmented { --hdk-track: var(--ed-track-page); }

  .bat-open {
    border: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    width: 100%;
    min-height: 44px;
    padding: 0 12px;
    border-radius: 12px;
    background: var(--ed-pop-line);
    color: var(--ed-text);
    font-size: 15px;
    font-weight: 500;
    text-align: left;
  }

  .bat-open svg {
    width: 24px;
    height: 24px;
    fill: var(--ed-pop-sec);
  }

  /* Detail of the battery: a page of its own inside the card. */
  .bat-detail {
    --pill: var(--ed-tile);
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
    outline: none;
  }

  .bat-nav {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    min-height: 44px;
  }

  .bat-nav h2 {
    font-size: 17px;
    font-weight: 700;
    line-height: 22px;
  }

  .bat-link {
    background: none;
    border: 0;
    min-width: 64px;
    min-height: 44px;
    padding: 0 6px;
    /* The accent alone is 3.3:1 on the light page; mixed with the text colour it passes 4.5:1 in both themes. */
    color: color-mix(in srgb, var(--ed-accent) 60%, var(--ed-text));
    font-size: 17px;
    text-align: left;
  }

  .bat-link.end {
    text-align: right;
    font-weight: 500;
  }

  .bat-card {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
    box-sizing: border-box;
    padding: 16px;
    border-radius: 16px;
    background: var(--ed-card);
  }

  .bat-card.row {
    flex-direction: row;
    align-items: center;
    gap: 14px;
  }

  .bat-card.flush {
    gap: 0;
    padding: 0;
  }

  .bat-card-head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 8px;
  }

  .bat-card-head > div {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .bat-card-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .bat-card-bar ed-segmented {
    width: 132px;
  }

  .bat-cap .unit { text-transform: none; }

  .bat-cap {
    color: var(--ed-secondary);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.6px;
    line-height: 18px;
    text-transform: uppercase;
  }

  .bat-cap.pad {
    padding: 14px 16px 4px;
  }

  .bat-sub {
    color: var(--ed-secondary);
    font-size: 15px;
    line-height: 20px;
  }

  .bat-huge {
    font-size: 56px;
    font-weight: 700;
    letter-spacing: -1.5px;
    line-height: 56px;
    font-variant-numeric: tabular-nums;
  }

  .bat-kpis {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .bat-kpi {
    display: flex;
    flex-direction: column;
    min-width: 0;
    padding: 12px 14px;
    border-radius: 16px;
    background: var(--ed-card);
  }

  .bat-kpi .sub,
  .bat-two .sub {
    color: var(--ed-secondary);
    font-size: 13px;
    line-height: 18px;
  }

  .bat-kpi .val,
  .bat-two .val {
    font-size: 24px;
    font-weight: 700;
    line-height: 30px;
    font-variant-numeric: tabular-nums;
  }

  .bat-two {
    display: flex;
    gap: 10px;
  }

  .bat-two > div {
    display: flex;
    flex: 1;
    flex-direction: column;
  }

  .bat-split {
    display: flex;
    gap: 2px;
    overflow: hidden;
    height: 10px;
    border-radius: 5px;
    background: var(--ed-tile);
  }

  .bat-split > i {
    min-width: 4px;
  }

  .bat-split > i:first-child {
    border-radius: 5px 0 0 5px;
  }

  .bat-split > i:last-child {
    border-radius: 0 5px 5px 0;
  }

  .bat-split > i:only-child {
    border-radius: 5px;
  }

  .bat-read {
    min-height: 20px;
    font-size: 15px;
    font-variant-numeric: tabular-nums;
    font-weight: 500;
    line-height: 20px;
  }

  .bat-chart {
    position: relative;
    width: 100%;
  }

  .bat-chart svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  .bat-chart .grid,
  .sun-pairs .grid {
    stroke: var(--ed-bar);
    stroke-width: 1;
  }

  .bat-chart .cursor {
    stroke: var(--ed-text);
    stroke-width: 2;
    opacity: 0.5;
  }

  .bat-ylabel {
    position: absolute;
    color: var(--ed-secondary);
    font-size: 12px;
    line-height: 14px;
    pointer-events: none;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .bat-chart input[type="range"] {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    touch-action: pan-y;
    -webkit-appearance: none;
    appearance: none;
    background: transparent;
  }

  /* A thin thumb: the browser maps the finger to the value across the width minus the thumb, a wide thumb moves the bar under the finger to its neighbour. */
  .bat-chart input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 2px;
    height: 100%;
    border: 0;
  }

  .bat-chart input[type="range"]::-moz-range-thumb {
    width: 2px;
    height: 100%;
    border: 0;
  }

  .bat-chart:has(input:focus-visible) {
    outline: 2px solid var(--ed-accent);
    outline-offset: 2px;
    border-radius: 6px;
  }

  .bat-axis {
    display: flex;
    justify-content: space-between;
    color: var(--ed-secondary);
    font-size: 13px;
    line-height: 18px;
  }

  .bat-axis.ticks {
    position: relative;
    height: 18px;
    font-size: 12px;
  }
  .bat-axis.ticks span {
    position: absolute;
    top: 0;
    white-space: nowrap;
  }

  .bat-nodata {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 96px;
    color: var(--ed-secondary);
    font-size: 24px;
  }

  .bat-nodata.small {
    min-height: 56px;
    font-size: 17px;
  }

  .bat-band {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 15px;
    font-variant-numeric: tabular-nums;
  }

  .bat-band .name {
    width: 72px;
    color: var(--ed-secondary);
  }

  .bat-band .track {
    position: relative;
    flex: 1;
    overflow: hidden;
    height: 10px;
    border-radius: 5px;
    background: var(--ed-tile);
  }

  .bat-band .track i {
    position: absolute;
    inset: 0 auto 0 0;
  }

  .bat-band .pct {
    width: 44px;
    text-align: right;
  }

  .bat-badge {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--ed-tile);
  }

  .bat-badge svg {
    width: 22px;
    height: 22px;
    fill: none;
    stroke: var(--ed-off);
    stroke-width: 2.4;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .bat-badge.ok {
    background: color-mix(in srgb, var(--ed-battery) 20%, transparent);
  }

  .bat-badge.ok svg {
    stroke: var(--ed-battery);
  }

  .bat-badge.warn {
    background: color-mix(in srgb, var(--ed-warning) 20%, transparent);
  }

  .bat-badge.warn svg {
    stroke: var(--ed-warning);
  }

  .bat-col {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .bat-title {
    font-size: 20px;
    font-weight: 700;
    line-height: 26px;
  }

  .bat-title.warn {
    color: var(--ed-warning);
  }

  .bat-title.off {
    color: var(--ed-off);
  }

  .bat-row {
    background: none;
    border: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    box-sizing: border-box;
    width: 100%;
    min-height: 68px;
    padding: 14px 16px;
    border-radius: 16px;
    color: var(--ed-text);
    text-align: left;
  }

  .bat-row:disabled {
    color: var(--ed-text);
  }

  .bat-label {
    font-size: 17px;
    font-weight: 500;
    line-height: 22px;
  }

  .bat-value {
    font-size: 30px;
    font-weight: 700;
    line-height: 34px;
    font-variant-numeric: tabular-nums;
  }

  .bat-word {
    font-size: 15px;
    font-weight: 700;
  }

  .bat-row .chev {
    width: 20px;
    height: 20px;
    flex: none;
    fill: var(--ed-off);
    transition: transform 0.25s ease;
  }

  .bat-row .chev.open {
    transform: rotate(90deg);
  }

  .bat-body {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 0 16px 16px;
  }

  .bat-list {
    display: flex;
    flex-direction: column;
  }

  .bat-list.pad {
    padding: 0 16px 8px;
  }

  .bat-line {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    box-sizing: border-box;
    min-height: 44px;
    border-top: 1px solid var(--ed-sep);
    font-size: 16px;
    line-height: 22px;
  }

  .bat-line:first-child {
    border-top: 0;
  }

  .bat-line b {
    color: var(--ed-secondary);
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    text-align: right;
  }

  @media (prefers-reduced-motion: reduce) {
    .bat-row .chev {
      transition: none;
    }
  }

  /* The sun: popup and detail (CURRENT_SPEC.md, Slunce). They reuse the battery pieces above (bat-*, mix-bar, segs). */
  .sun-pop {
    --sun-track: var(--ed-pop-line);
    --sun-sub: var(--ed-pop-sec);
  }

  .sun-detail {
    --sun-track: var(--ed-tile);
    --sun-sub: var(--ed-secondary);
  }

  .bat-card.rel {
    position: relative;
  }

  .sun-bar {
    height: 12px;
    border-radius: 6px;
  }

  .sun-bar.large {
    height: 16px;
    border-radius: 8px;
  }

  .sun-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
  }

  .sun-legend > span {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-width: 0;
  }

  .sun-legend .name {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: var(--sun-sub);
    font-size: 13px;
    line-height: 18px;
    white-space: nowrap;
  }

  .sun-legend .name i {
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  .sun-legend b {
    white-space: nowrap;
    font-size: 17px;
    font-weight: 600;
    line-height: 22px;
    font-variant-numeric: tabular-nums;
  }

  .sun-title {
    font-size: 15px;
    font-weight: 600;
  }

  .sun-unit {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: var(--ed-secondary);
    font-size: 13px;
  }

  /* The ring is the shared one of the kit; the card gives it its colours. */
  ed-ring {
    --hdk-ring-track: var(--sun-track, var(--ed-tile));
    --hdk-ring-fill: var(--ed-sun);
    --hdk-ring-sub: var(--sun-sub, var(--ed-secondary));
  }

  .sun-sofar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .sun-sofar .text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .sun-sofar .sub {
    color: var(--sun-sub, var(--ed-secondary));
    font-size: 13px;
    line-height: 18px;
    white-space: nowrap;
  }

  .sun-sofar .val {
    font-size: 22px;
    font-weight: 700;
    line-height: 28px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .sun-kpi-ring {
    justify-content: center;
  }

  .sun-yellow {
    /* Yellow text alone is 1.4:1 on the light page; mixed with the text colour it passes in both themes. */
    color: color-mix(in srgb, var(--ed-sun) 45%, var(--ed-text));
    font-weight: 600;
  }

  .sun-mode ed-segmented {
    width: 188px;
    flex: none;
  }

  .sun-blocks {
    display: flex;
    gap: 2px;
    min-height: 23px;
  }

  .sun-blocks > span {
    display: flex;
    flex: 1 1 0;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
    color: var(--ed-secondary);
    font-size: 11px;
    line-height: 13px;
    text-align: center;
    white-space: nowrap;
  }

  .sun-blocks i {
    height: 5px;
    margin: 0 2px;
    border-radius: 3px;
  }

  .sun-legend-row {
    justify-content: flex-start;
    gap: 16px;
    min-height: 23px;
    align-items: flex-start;
  }

  .bat-legend .dots {
    width: 16px;
    height: 0;
    border-top: 2px dotted var(--ed-secondary);
  }

  .sun-two {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .sun-two .bat-card {
    gap: 6px;
  }

  .sun-two .val.big {
    font-size: 28px;
    font-weight: 700;
    line-height: 34px;
    font-variant-numeric: tabular-nums;
  }

  .sun-half {
    display: block;
    width: 124px;
    max-width: 100%;
    margin: 0 auto;
  }

  .sun-half-text {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    font-weight: 600;
  }

  .sun-dots {
    display: flex;
    flex-wrap: nowrap;
    gap: 1.5px;
    margin-top: 4px;
  }

  .sun-dots i {
    flex: 1 1 0;
    max-width: 10px;
    height: 10px;
    border-radius: 3px;
    background: var(--ed-tile);
  }

  .sun-dots i.on {
    background: var(--ed-sun);
  }

  .sun-acc {
    display: flex;
    align-items: baseline;
    gap: 8px;
  }

  .sun-acc b {
    font-size: 28px;
    font-weight: 700;
    white-space: nowrap;
  }

  .sun-pairs {
    display: block;
    width: 100%;
  }

  .sun-pairs .axis {
    stroke: var(--ed-tick);
    stroke-width: 1;
  }

  .sun-hero {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .sun-hero .text {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  .sun-est {
    font-size: 40px;
    font-weight: 700;
    letter-spacing: -0.8px;
    line-height: 44px;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  .sun-est .approx {
    color: var(--ed-secondary);
  }

  .sun-conf {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 6px;
    font-size: 15px;
  }

  .sun-conf .level {
    display: flex;
    gap: 2px;
    width: 84px;
    height: 8px;
  }

  .sun-conf .level i {
    flex: 1;
    background: var(--ed-tile);
  }

  .sun-conf .level i.on {
    background: var(--ed-sun);
  }

  .sun-conf .level i:first-child {
    border-radius: 4px 0 0 4px;
  }

  .sun-conf .level i:last-child {
    border-radius: 0 4px 4px 0;
  }

  .sun-five {
    display: flex;
    flex-direction: column;
  }

  .sun-five-head,
  .sun-five-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .sun-five-row {
    padding: 9px 0;
    border-top: 1px solid var(--ed-sep);
  }

  .sun-five .day {
    display: flex;
    flex: none;
    flex-direction: column;
    width: 84px;
    min-width: 0;
  }

  .sun-five .day b {
    font-size: 15px;
    font-weight: 600;
    line-height: 18px;
  }

  .sun-five .day span {
    overflow: hidden;
    color: var(--ed-secondary);
    font-size: 12px;
    line-height: 15px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .sun-five .strip {
    display: flex;
    flex: 1 1 0;
    gap: 2px;
    min-width: 0;
  }

  .sun-five-head .strip span {
    flex: 1 1 0;
    min-width: 0;
    color: var(--ed-secondary);
    font-size: 11px;
    line-height: 14px;
  }

  .sun-five .strip i {
    flex: 1 1 0;
    min-width: 0;
    height: 24px;
    border-radius: 4px;
    background: var(--ed-tile);
  }

  .sun-five .strip i.faint {
    background: color-mix(in srgb, var(--ed-sun) 14%, var(--ed-tile));
  }

  .sun-five .strip i.mid {
    background: color-mix(in srgb, var(--ed-sun) 38%, var(--ed-tile));
  }

  .sun-five .strip i.strong {
    background: var(--ed-sun);
  }

  .sun-five .strip i.now {
    box-shadow: 0 0 0 1.5px var(--ed-text);
  }

  .sun-five .end {
    display: flex;
    flex: none;
    flex-direction: column;
    align-items: flex-end;
    min-width: 64px;
    color: var(--ed-secondary);
    font-size: 11px;
    text-align: right;
  }

  .sun-five-row .end b {
    color: var(--ed-text);
    font-size: 15px;
    font-weight: 700;
    line-height: 18px;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  .sun-five-row .end span {
    font-size: 12px;
    line-height: 15px;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  .sun-five-row .end span.off {
    color: var(--ed-secondary);
  }

  .sun-line > span {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }

  .sun-line > span i {
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  .sun-line b {
    color: var(--ed-text);
    font-weight: 700;
    white-space: nowrap;
  }
`
], co = ["cs", "en", "sv"];
class Hs extends Error {
}
function Y(a) {
  throw new Hs(a);
}
function ho(a, t) {
  try {
    return t();
  } catch (e) {
    throw e instanceof Hs ? new Error(`${a}: ${e.message}`) : e;
  }
}
function ae(a) {
  return typeof a == "object" && a !== null && !Array.isArray(a);
}
function $t(a, t) {
  return a == null ? {} : (ae(a) || Y(`"${t}" must be a mapping of keys.`), a);
}
function Zt(a, t, e) {
  for (const s of Object.keys(a))
    t.includes(s) || Y(`${e}: unknown key "${s}" (allowed: ${t.join(", ")}).`);
}
function te(a, t, e = {}) {
  if (a == null)
    return;
  const s = typeof a == "string" ? a.trim() : "";
  return /^[a-z0-9_]+\.[a-z0-9_]+$/.test(s) || Y(`${t} must be an entity ID such as ${e.example ?? `${e.domain ?? "sensor"}.example`}.`), e.domain && !s.startsWith(`${e.domain}.`) && Y(`${t} must be a ${e.domain} entity (${e.domain}.…), not ${s}.`), s;
}
function Ge(a, t) {
  if (a != null) {
    if (typeof a == "string" && a.trim())
      return a.trim();
    if (ae(a) && Object.keys(a).length > 0) {
      const e = Object.entries(a);
      if (e.every(([s, n]) => /^[a-z]{2}(-[A-Za-z]+)?$/.test(s) && typeof n == "string" && n.trim()))
        return Object.fromEntries(e.map(([s, n]) => [s, n.trim()]));
    }
    return Y(`${t} must be a text or a mapping of the language to the text, like {cs: Vaření, en: Cooking}.`);
  }
}
function po(a, t) {
  if (a === void 0 || typeof a == "string")
    return a;
  const e = t.toLowerCase();
  return a[e] ?? a[e.split("-")[0]] ?? a.en ?? Object.values(a)[0];
}
function Qa(a) {
  return a === void 0 ? [] : typeof a == "string" ? [a] : Object.values(a);
}
const ts = ["auto", ...co];
function uo(a) {
  const t = a ?? "auto";
  return ts.includes(t) || Y(`language must be one of ${ts.join(", ")}.`), t;
}
const ea = {
  pv: { power: void 0, total_generation: void 0 },
  battery: {
    power: void 0,
    state_of_charge: void 0,
    depth_of_discharge: "number",
    state_of_health: void 0,
    voltage: void 0,
    current: void 0,
    temperature: void 0,
    min_cell_voltage: void 0,
    max_cell_voltage: void 0,
    min_cell_temperature: void 0,
    max_cell_temperature: void 0,
    total_charge: void 0,
    total_discharge: void 0,
    inverter_temperature_air: void 0,
    inverter_temperature_radiator: void 0,
    mode: void 0,
    charge_limit: void 0,
    discharge_limit: void 0,
    error: void 0,
    warning: void 0,
    operation_mode: "select"
  },
  grid: { power: void 0, total_import: void 0, total_export: void 0 },
  house: { power: void 0 },
  car: { state_of_charge: void 0, range: void 0, capacity: void 0, image: "image", last_message: void 0 },
  wallbox: {
    power: void 0,
    status: void 0,
    boost: "switch",
    block_charging: "switch",
    block_by_automation: "input_boolean",
    charging_power: "number",
    mode: "input_select",
    target_auto: "input_number",
    target_boost: "input_number",
    step: void 0,
    priority: "input_boolean",
    shadow: "input_boolean",
    last_end: "input_text",
    solar_start: "number",
    block_solar: "switch",
    window: "switch",
    window_start: "time",
    window_end: "time"
  },
  boiler: { power: void 0, temperature: void 0, boost: "switch", target_temperature: "number", boost_target_temperature: "number", block_solar: "switch", window: "switch", window_start: "time", window_end: "time" },
  tank: { water_heater: "water_heater" },
  mixing: { valve_c1: "switch", valve_c2: "switch" },
  forecast: { energy_today: void 0, energy_tomorrow: void 0, energy_day_2: void 0, energy_day_3: void 0, energy_day_4: void 0, weather: "weather" },
  daily: { pv_generation: void 0, battery_charge: void 0, battery_discharge: void 0, grid_import: void 0, grid_export: void 0, car: void 0, boiler: void 0 }
}, Rs = { house: ["label", "default_range", "appliances", "groups"], boiler: ["show"], car: ["link"], flows: ["decimals"], battery: ["default_range"], forecast: ["default_range"] }, Ze = ["1d", "7d", "30d"], Ps = "1d", go = "appliances", es = ["7d", "30d"], bo = "7d", as = ["always", "heating"], fo = "heating", ss = ["auto", 1, 2], mo = "auto", Is = Object.keys(ea), P = (a, t, e, s, n = !1) => ({ value: a, min: t, max: e, what: s, integer: n }), Ta = {
  battery: {
    reserve: P(20, 0, 100, "% battery reserve"),
    reserve_margin: P(2, 0, 20, "% above the reserve from which the battery discharges no further (it counts as on its reserve)"),
    full: P(98, 50, 100, "% from which the battery counts as full (it need not charge any further)"),
    capacity: P(11.2, 0.1, 1e3, "kWh usable capacity (time estimates, equivalent cycles, load in C)"),
    imbalance_good: P(15, 0, 1e3, "mV cell imbalance up to which it is called excellent"),
    imbalance_warn: P(30, 0, 1e3, "mV cell imbalance up to which it is called good (above it needs attention)"),
    imbalance_fault: P(100, 0, 1e3, "mV cell imbalance above which it is called a fault")
  },
  car: {
    image_scale: P(2, 0.5, 3, "× size of the car picture (grows up and to the sides, the bottom stays)")
  },
  wallbox: {
    phases: P(3, 1, 3, "number of phases", !0),
    power_min: P(4200, 0, 1e5, "W, lowest charging power (all phases)"),
    power_max: P(11100, 0, 1e5, "W, highest charging power (all phases)"),
    power_step: P(300, 1, 1e5, "W, step of the charging power (all phases)"),
    start_min: P(1200, 0, 1e5, "W, lowest „Rozjezd z přetoku“ (all phases)"),
    start_max: P(4200, 0, 1e5, "W, highest „Rozjezd z přetoku“ (all phases)"),
    boost_grace: P(120, 0, 3600, "s after Boost is switched on before the car counts as not taking it (the reason „auto nebere“)", !0)
  },
  boiler: {
    target_min: P(20, 0, 100, "°C, lowest target"),
    target_max: P(85, 0, 100, "°C, highest target"),
    target_step: P(5, 1, 50, "°C, target step"),
    hold_minutes: P(15, 0, 1440, "min the boiler tile stays after heating (boiler.show: heating)"),
    hot_margin: P(2, 0, 20, "°C below the target from which the water counts as heated (the reason „nahřáto“)")
  },
  water: {
    gauge_min: P(15, -50, 100, "°C, start of the hot-water gauges and of the boiler tile fill"),
    gauge_max: P(65, 0, 150, "°C, end of the hot-water gauges (the higher of this and the surplus target counts)")
  },
  tank: {
    temp_min: P(38, 0, 100, "°C, lowest temperature"),
    temp_max: P(65, 0, 100, "°C, highest temperature"),
    temp_step: P(1, 1, 50, "°C, temperature step")
  },
  flows: {
    idle_threshold: P(15, 0, 1e3, "W, below this a flow (and an appliance) counts as none"),
    kw_from: P(1e3, 100, 1e5, "W, from this any power is shown in kW"),
    export_notice: P(300, 0, 1e5, "W of export that counts as a surplus"),
    source_min_share: P(15, 0, 100, "% a source needs to be named in a text"),
    grid_deviation_share: P(50, 0, 100, "% of the grid above which it is a deviation"),
    band_max_px_per_kw: P(14, 0.5, 50, "px, thickness of a band of 1 kW (a stronger flow is thicker by the square root of its power)"),
    band_min_px: P(1.6, 0.5, 10, "px, thinnest band")
  },
  forecast: {
    good_power: P(2e3, 100, 1e5, "W of sun from which an hour counts as strong (the filled blocks of the five days, the window)"),
    good_day: P(10, 0.1, 1e3, "kWh a day from which a day counts as good (Historie)"),
    learn_days: P(14, 3, 90, "days the curve of what is possible and the typical deviation of the forecast are learned from", !0),
    possible_percentile: P(90, 50, 100, "% percentile of the days that sets what is possible in an hour"),
    typical_deviation: P(20, 1, 100, "% deviation of the forecast assumed until the card has seen enough days"),
    strip_from: P(6, 0, 23, "hour the hourly strips start at", !0),
    strip_to: P(17, 1, 24, "hour the hourly strips end at (the hour itself is the last block)", !0),
    evening_hour: P(22, 12, 23, "hour the evening battery level is estimated for", !0),
    morning_hour: P(6, 0, 11, "hour the night ends at (the battery level in the morning)", !0),
    car_start_soc: P(50, 0, 100, "% battery level from which the wallbox is started in the evening estimate"),
    car_stop_soc: P(30, 0, 100, "% battery level at which the wallbox is stopped in the evening estimate"),
    car_min_sun: P(2e3, 0, 1e5, "W of sun from which the wallbox is started in the evening estimate"),
    efficiency: P(95, 50, 100, "% efficiency of the battery in one direction")
  },
  scale: {
    sun: P(1e4, 100, 1e6, "W, full strength of the sun tile"),
    battery: P(5e3, 100, 1e6, "W, full strength of the battery tiles"),
    grid: P(1e4, 100, 1e6, "W, full strength of the grid tiles"),
    house: P(1e4, 100, 1e6, "W, full strength of the house tile"),
    car: P(11100, 100, 1e6, "W, full strength of the car tile"),
    boiler: P(4e3, 100, 1e6, "W, full strength of the boiler tile")
  },
  ui: {
    revert_after: P(6, 1, 60, "s until a chosen value falls back to the real state"),
    hold_ms: P(550, 200, 3e3, "ms to hold a protected control to switch it", !0),
    double_tap_ms: P(400, 150, 1e3, "ms between the two taps of a double tap", !0),
    hint_seconds: P(3, 1, 10, "s the hint of a protected control stays")
  }
}, Pe = {
  sun: "#FFD60A",
  battery: "#30D158",
  grid: "#3D8BFF",
  house: "#BF5AF2",
  car: "#40D0E6",
  boiler: "#FF6F59",
  discharge: "#64D2FF",
  accent: "#0A84FF",
  warning: "#FF9230",
  neutral: "#8E8E93",
  cold: "#64D2FF",
  hot: "#FF9F0A"
}, vo = [
  { temp: 20, color: "#0A84FF" },
  { temp: 32, color: "#5AC8FA" },
  { temp: 44, color: "#FFD60A" },
  { temp: 58, color: "#FF9F0A" },
  { temp: 85, color: "#FF453A" }
], ha = ["electricity", "car", "water"];
[
  ...Is.flatMap((a) => Object.keys(ea[a]).map((t) => `${a}.${t}`)),
  ...Object.entries(Ta).flatMap(([a, t]) => Object.keys(t).map((e) => `${a}.${e}`)),
  ...ha.map((a) => `titles.${a}`),
  ...Object.keys(Pe).map((a) => `colors.${a}`)
];
function yo(a, t) {
  const e = $t(a[t], t), s = ea[t], n = [...Object.keys(Ta[t] ?? {}), ...Rs[t] ?? []];
  Zt(e, [...Object.keys(s), ...n], t);
  const o = {};
  for (const [i, r] of Object.entries(s)) {
    const l = te(e[i], `${t}.${i}`, { domain: r });
    l && (o[i] = l);
  }
  return o;
}
function wo(a) {
  const t = {};
  for (const [e, s] of Object.entries(Ta)) {
    const n = $t(a[e], e), o = Object.keys(ea[e] ?? {});
    Zt(n, [...o, ...Object.keys(s), ...Rs[e] ?? []], e), t[e] = {};
    for (const [i, r] of Object.entries(s)) {
      const l = n[i], d = `${e}.${i}`;
      if (l == null) {
        t[e][i] = r.value;
        continue;
      }
      (typeof l != "number" || !Number.isFinite(l)) && Y(`${d} must be a number (${r.what}).`), (l < r.min || l > r.max || r.integer && !Number.isInteger(l)) && Y(`${d} must be ${r.integer ? "a whole number " : "a number "}from ${r.min} to ${r.max} (${r.what}), not ${l}.`), t[e][i] = l;
    }
  }
  return t;
}
function xo(a) {
  const t = $t(a.colors, "colors");
  Zt(t, [...Object.keys(Pe), "temp_scale"], "colors");
  const e = { ...Pe };
  for (const s of Object.keys(Pe)) {
    const n = t[s];
    n != null && ((typeof n != "string" || !/^#[0-9a-fA-F]{6}$/.test(n.trim())) && Y(`colors.${s} must be a colour like #FFD60A (six hex digits).`), e[s] = n.trim().toUpperCase());
  }
  return e;
}
function $o(a) {
  const t = $t(a.colors, "colors").temp_scale;
  if (t == null)
    return vo.map((n) => ({ ...n }));
  const e = "colors.temp_scale";
  (!Array.isArray(t) || t.length < 2) && Y(`${e} must be a list of at least two points like {temp: 20, color: "#0A84FF"}.`);
  const s = t.map((n, o) => (ae(n) || Y(`${e}[${o}] must be a mapping like {temp: 20, color: "#0A84FF"}.`), Zt(n, ["temp", "color"], `${e}[${o}]`), (typeof n.temp != "number" || !Number.isFinite(n.temp)) && Y(`${e}[${o}].temp must be a number (°C).`), (typeof n.color != "string" || !/^#[0-9a-fA-F]{6}$/.test(n.color.trim())) && Y(`${e}[${o}].color must be a colour like #0A84FF (six hex digits).`), { temp: n.temp, color: n.color.trim().toUpperCase() }));
  return s.forEach((n, o) => {
    o > 0 && n.temp <= s[o - 1].temp && Y(`${e}: temperatures must rise (${s[o - 1].temp} is followed by ${n.temp}).`);
  }), s;
}
function ko(a) {
  const t = $t(a.boiler, "boiler").show;
  return t == null ? fo : ((typeof t != "string" || !as.includes(t)) && Y(`boiler.show must be one of ${as.join(", ")}, not ${JSON.stringify(t)}.`), t);
}
function _o(a) {
  const t = $t(a.battery, "battery").default_range;
  return t == null ? Ps : ((typeof t != "string" || !Ze.includes(t)) && Y(`battery.default_range must be one of ${Ze.join(", ")}, not ${JSON.stringify(t)}.`), t);
}
function So(a) {
  const t = $t(a.forecast, "forecast").default_range;
  return t == null ? bo : ((typeof t != "string" || !es.includes(t)) && Y(`forecast.default_range must be one of ${es.join(", ")}, not ${JSON.stringify(t)}.`), t);
}
function Mo(a) {
  const t = $t(a.house, "house").label;
  return t == null ? go : ((typeof t != "string" || t.trim() === "") && Y("house.label must be a non-empty text (the label of the appliances in Home Assistant)."), t.trim());
}
function To(a) {
  const t = $t(a.house, "house").default_range;
  return t == null ? Ps : ((typeof t != "string" || !Ze.includes(t)) && Y(`house.default_range must be one of ${Ze.join(", ")}, not ${JSON.stringify(t)}.`), t);
}
const Do = "mdi:power-plug";
function Co(a) {
  const t = $t(a.house, "house").appliances;
  return t == null ? [] : (Array.isArray(t) || Y("house.appliances must be a list of {name, icon, power, energy, running, start_energy, warn_after}."), t.map((e, s) => {
    const n = `house.appliances[${s}]`;
    ae(e) || Y(`${n} must be a mapping like {name: Pračka, running: input_boolean.…, start_energy: input_number.…}.`), Zt(e, ["name", "power", "energy", "running", "start_energy", "icon", "warn_after"], n);
    const o = Ge(e.name, `${n}.name`);
    o === void 0 && Y(`${n}.name must be the name of the device of the appliance.`);
    const i = Fs(e.running, `${n}.running`), r = te(e.start_energy, `${n}.start_energy`, { domain: "input_number" }), l = te(e.power, `${n}.power`, { domain: "sensor" }), d = te(e.energy, `${n}.energy`, { domain: "sensor" }), h = Us(e.icon, `${n}.icon`), c = Ws(e.warn_after, `${n}.warn_after`);
    return { name: o, ...l ? { power: l } : {}, ...d ? { energy: d } : {}, ...i ? { running: i } : {}, ...r ? { start_energy: r } : {}, ...c ? { warn_after: c } : {}, ...h ? { icon: h } : {} };
  }));
}
function Fs(a, t) {
  const e = te(a, t, { example: "input_boolean.technicka_mistnost_pracka_bezi" });
  return e && !/^(input_boolean|binary_sensor)\./.test(e) && Y(`${t} must be an input_boolean or a binary_sensor entity, not ${e}.`), e;
}
function Ws(a, t) {
  if (a != null)
    return (typeof a != "number" || !Number.isInteger(a) || a < 1 || a > 1440) && Y(`${t} must be a whole number of minutes from 1 to 1440, not ${JSON.stringify(a)}.`), a;
}
function ns(a, t) {
  return a ?? Y(`${t} must be a text or a mapping of the language to the text, like {cs: Vaření, en: Cooking}.`);
}
function Us(a, t) {
  if (a != null)
    return (typeof a != "string" || !/^[a-z0-9]+:[a-z0-9-]+$/i.test(a)) && Y(`${t} must be an icon such as mdi:washing-machine.`), a;
}
function Ao(a) {
  const t = $t(a.house, "house").groups;
  return t == null ? [] : (Array.isArray(t) || Y("house.groups must be a list of {name, icon, appliances}."), t.map((e, s) => {
    const n = `house.groups[${s}]`;
    ae(e) || Y(`${n} must be a mapping like {name: Vaření, icon: mdi:silverware-fork-knife, appliances: [...]}.`), Zt(e, ["name", "icon", "appliances"], n), (!Array.isArray(e.appliances) || e.appliances.length === 0) && Y(`${n}.appliances must be a list of {name, power, energy, running}.`);
    const o = e.appliances.map((i, r) => {
      const l = `${n}.appliances[${r}]`;
      ae(i) || Y(`${l} must be a mapping like {name: Trouba, power: sensor.…, energy: sensor.…}.`), Zt(i, ["name", "power", "energy", "running", "warn_after"], l);
      const d = te(i.power, `${l}.power`, { domain: "sensor" });
      d || Y(`${l}.power must be the power sensor (sensor.…) of the appliance.`);
      const h = te(i.energy, `${l}.energy`, { domain: "sensor" }), c = Fs(i.running, `${l}.running`), u = Ws(i.warn_after, `${l}.warn_after`);
      return { name: ns(Ge(i.name, `${l}.name`), `${l}.name`), power: d, ...h ? { energy: h } : {}, ...c ? { running: c } : {}, ...u ? { warn_after: u } : {} };
    });
    return { name: ns(Ge(e.name, `${n}.name`), `${n}.name`), icon: Us(e.icon, `${n}.icon`) ?? Do, appliances: o };
  }));
}
function Lo(a) {
  const t = $t(a.flows, "flows").decimals;
  return t == null ? mo : (ss.includes(t) || Y(`flows.decimals must be one of ${ss.join(", ")}, not ${JSON.stringify(t)}.`), t);
}
const Eo = "/dashboard-bmw";
function jo(a) {
  const t = $t(a.car, "car").link;
  return t == null ? Eo : ((typeof t != "string" || t !== "" && !/^(\/(?!\/)\S*|https?:\/\/\S+)$/.test(t)) && Y(`car.link must be a path such as /dashboard-bmw, an address starting with http:// or https://, or an empty text, not ${JSON.stringify(t)}.`), t);
}
function zo(a) {
  const t = $t(a.titles, "titles");
  Zt(t, [...ha], "titles");
  const e = {};
  for (const s of ha) {
    const n = Ge(t[s], `titles.${s}`);
    n !== void 0 && (e[s] = n);
  }
  return e;
}
function Bo(a) {
  const t = [
    [a.wallbox.power_min, a.wallbox.power_max, "wallbox.power_min", "wallbox.power_max", !0],
    [a.wallbox.start_min, a.wallbox.start_max, "wallbox.start_min", "wallbox.start_max", !0],
    [a.boiler.target_min, a.boiler.target_max, "boiler.target_min", "boiler.target_max", !0],
    [a.water.gauge_min, a.water.gauge_max, "water.gauge_min", "water.gauge_max", !0],
    [a.tank.temp_min, a.tank.temp_max, "tank.temp_min", "tank.temp_max", !0],
    [a.forecast.strip_from, a.forecast.strip_to, "forecast.strip_from", "forecast.strip_to", !0],
    [a.forecast.car_stop_soc, a.forecast.car_start_soc, "forecast.car_stop_soc", "forecast.car_start_soc", !0],
    [a.forecast.morning_hour, a.forecast.evening_hour, "forecast.morning_hour", "forecast.evening_hour", !0],
    [a.battery.imbalance_good, a.battery.imbalance_warn, "battery.imbalance_good", "battery.imbalance_warn", !1],
    [a.battery.imbalance_warn, a.battery.imbalance_fault, "battery.imbalance_warn", "battery.imbalance_fault", !1]
  ];
  for (const [e, s, n, o, i] of t)
    (i ? e >= s : e > s) && Y(`${n} (${e}) must be ${i ? "below" : "at most"} ${o} (${s}).`);
}
function Oo(a) {
  return ho("Energie Dashboard", () => No(a));
}
function No(a) {
  ae(a) || Y("the configuration must be a mapping of keys.");
  const t = Object.fromEntries(Is.map((n) => [n, yo(a, n)]));
  t.mixing.valve_c1 && t.mixing.valve_c1 === t.mixing.valve_c2 && Y("mixing.valve_c1 and mixing.valve_c2 must be two different valves.");
  const e = wo(a);
  return Bo(e), { language: uo(a.language), entities: t, titles: zo(a), num: e, colors: xo(a), tempScale: $o(a), boilerShow: ko(a), powerDecimals: Lo(a), carLink: jo(a), batteryRange: _o(a), sunRange: So(a), houseLabel: Mo(a), houseRange: To(a), appliances: Co(a), groups: Ao(a) };
}
const C = "––", Jt = { sun: "--ed-sun", bat: "--ed-battery", grid: "--ed-grid" }, ue = {
  sun: "--ed-sun",
  bat: "--ed-battery",
  grid: "--ed-grid",
  house: "--ed-house",
  car: "--ed-car",
  boil: "--ed-boiler",
  batIn: "--ed-battery",
  gridOut: "--ed-grid"
}, os = "ha-energie-dashboard:boiler-heating", is = "ha-energie-dashboard:battery-range", rs = "ha-energie-dashboard:sun-range";
function Tt(a, t) {
  const e = a?.attributes?.[t];
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function Ho(a) {
  const t = a.reduce((o, i) => o + i, 0);
  if (t <= 0) return a.map(() => 0);
  const e = a.map((o) => o / t * 100), s = e.map(Math.floor);
  let n = 100 - s.reduce((o, i) => o + i, 0);
  return e.map((o, i) => ({ index: i, rest: o - s[i] })).sort((o, i) => i.rest - o.rest).forEach(({ index: o }) => {
    n-- > 0 && s[o]++;
  }), s;
}
const ot = (a, t, e) => Math.max(t, Math.min(e, a)), Da = (a, t) => `color-mix(in srgb, ${a} ${t}%, transparent)`, je = (a, t) => `color-mix(in srgb, ${a} ${t}%, var(--ed-tint-base))`, Vs = (a) => Array.from({ length: 10 }, (t, e) => ot((a - e * 10) / 10, 0, 1) * 100), Ro = (a) => `calc((100% - 18px) * ${ot(a, 0, 100) / 100} + ${Math.max(0, Math.ceil(ot(a, 0, 100) / 10) - 1) * 2}px)`;
class Po {
  /** `changed` is called whenever a control starts or stops pulsing (the card re-renders). */
  constructor(t, e = 5e3) {
    this.changed = t, this.stallMs = e, this.watches = /* @__PURE__ */ new Map();
  }
  has(t) {
    return this.watches.has(t);
  }
  /** The command was sent. A state that is already there pulses not at all. */
  start(t, e, s) {
    if (this.stop(t, !1), e && s.done(e)) {
      this.changed();
      return;
    }
    const n = { ...s, signature: ls(e, s.entities) };
    this.watches.set(t, n), this.arm(t, n), this.changed();
  }
  /** The call failed, or the card goes away. */
  stop(t, e = !0) {
    const s = this.watches.get(t);
    s && (clearTimeout(s.timer), this.watches.delete(t), e && this.changed());
  }
  /** On every update of Home Assistant: arrived ones stop, moving ones get the full stall time again. */
  check(t) {
    if (t)
      for (const [e, s] of [...this.watches]) {
        if (s.done(t)) {
          this.stop(e);
          continue;
        }
        const n = ls(t, s.entities);
        n !== s.signature && (s.signature = n, this.arm(e, s));
      }
  }
  clear() {
    for (const t of [...this.watches.keys()]) this.stop(t, !1);
  }
  arm(t, e) {
    clearTimeout(e.timer), e.timer = setTimeout(() => this.stop(t), e.stallMs ?? this.stallMs);
  }
}
function ls(a, t) {
  return t.map((e) => {
    const s = a?.states[e];
    return s ? `${s.state}|${JSON.stringify(s.attributes)}` : "";
  }).join("§");
}
var Io = Object.defineProperty, J = (a, t, e, s) => {
  for (var n = void 0, o = a.length - 1, i; o >= 0; o--)
    (i = a[o]) && (n = i(t, e, n) || n);
  return n && Io(t, e, n), n;
};
class X extends Dt {
  constructor() {
    super(...arguments), this._width = 329, this._optimistic = {}, this.pending = new Po(() => this.dropEnded()), this.appearance = new ro(this, () => this.appearance.apply(this.hass)), this._feedback = "", this._open = {}, this._all = !1, this._now = Date.now(), this._carHint = !1, this._carInfo = !1, this._batDetail = !1, this._batTab = "now", this._batSpan = "24h", this._batScrub = {}, this._batData = {}, this._sunDetail = !1, this._sunTab = "today", this._sunMode = "total", this._houseDetail = !1, this._houseOpen = [], this._houseTab = "now", this._houseData = {}, this._i18n = Ue("cs"), this._fonts = 0, this._onFonts = () => {
      this._fonts++, this.requestUpdate();
    }, this._timers = /* @__PURE__ */ new Map(), this._lastHeating = 0, this._storedHeating = 0;
  }
  setConfig(t) {
    this._config = Oo(t);
  }
  getCardSize() {
    return 14;
  }
  connectedCallback() {
    super.connectedCallback(), this.appearance.connect();
    try {
      this._lastHeating = Math.max(this._lastHeating, Number(localStorage.getItem(os)) || 0);
    } catch {
    }
    this._clock = window.setInterval(() => this._now = Date.now(), 3e4), document.fonts?.addEventListener("loadingdone", this._onFonts);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.appearance.disconnect(), this.pending.clear(), this._observer?.disconnect(), this._observer = void 0, this._timers.forEach((t) => window.clearTimeout(t)), this._timers.clear(), window.clearInterval(this._clock), document.fonts?.removeEventListener("loadingdone", this._onFonts);
  }
  /** The texts of the card language. */
  /** A text of the configuration (title, name) in the language of the card: the language, its base, English, the first given. */
  pickText(t) {
    return po(t, this._i18n?.language ?? this.lang ?? "en");
  }
  get t() {
    return this._i18n.t;
  }
  get boostOptions() {
    return [{ value: "off", label: this.t.boostOptions.off }, { value: "on", label: this.t.boostOptions.on }];
  }
  willUpdate() {
    this._i18n = Ue(Rn(this._config?.language ?? "auto", this.hass), this.hass), Jn(this._i18n, this._config?.powerDecimals), this.lang !== this._i18n.language && (this.lang = this._i18n.language), this.appearance.apply(this.hass);
    const t = this._config;
    if (t && Q(V(this.hass, t.entities.boiler.power), t.num.flows.idle_threshold) && (this._lastHeating = Date.now(), this._lastHeating - this._storedHeating > 6e4)) {
      this._storedHeating = this._lastHeating;
      try {
        localStorage.setItem(os, String(this._lastHeating));
      } catch {
      }
    }
  }
  /** The chosen values whose command has ended fall back to the state of Home Assistant. */
  dropEnded() {
    const t = Object.keys(this._optimistic).filter((e) => !this.pending.has(e));
    if (t.length) {
      const e = { ...this._optimistic };
      t.forEach((s) => delete e[s]), this._optimistic = e;
    }
    this.requestUpdate();
  }
  /** Overridden by the battery part: loads the history of what is open, and moves the focus to the detail. */
  loadBattery() {
  }
  batteryToggled() {
  }
  updated(t) {
    super.updated(t), this.loadBattery(), t.has("_batDetail") && this.batteryToggled();
    const e = this.renderRoot.querySelector(".flow");
    e && !this._observer && (this._observer = new ResizeObserver(() => {
      const n = Math.round(e.getBoundingClientRect().width);
      n > 0 && n !== this._width && (this._width = n);
    }), this._observer.observe(e)), this.fitJoined(), t.has("hass") && this.pending.check(this.hass), t.has("hass") && this._tankTemp && Tt(pt(this.hass, this._tankTemp.id), "temperature") === this._tankTemp.value && (this._tankTemp = void 0);
    const s = this._config;
    if (window.clearTimeout(this._timers.get("hold")), s && s.boilerShow === "heating" && this._lastHeating) {
      const n = this._lastHeating + s.num.boiler.hold_minutes * 6e4 - Date.now();
      n > 0 && this._timers.set("hold", window.setTimeout(() => this.requestUpdate(), n + 50));
    }
  }
  /** Texts joined by a dot: one line, one part per line or one flowing text (ha-dashboard-kit/joined). */
  fitJoined() {
    As(this.renderRoot, `${this._width}|${this._fonts}`);
  }
  /** The colour of a source text: the grid beyond its share is a deviation (orange). */
  sourceColor(t) {
    return t.deviation ? "var(--ed-warning)" : `var(${Jt[t.main]})`;
  }
  /** The state under a panel title; parts ("Bojler ohřívá ze slunce", "Boost") are joined by a dot (ha-dashboard-kit/joined). */
  stateLine(t, e) {
    return m`<p class="state ${e ? "tinted" : ""}" style="--sc:${e ?? "var(--ed-secondary)"}">
      <span class="dot" aria-hidden="true"></span>${t === void 0 ? m`<span>${this.noData()}</span>` : typeof t == "string" ? m`<span>${t}</span>` : Ct(t)}
    </p>`;
  }
  /** „Boost“ in the state line, orange: the one mark that Boost is on (uživatel 12. 11. 2026: „Q137 A“; CURRENT_SPEC.md, Bojler: „oranžový zůstává jen popisek stavu“). */
  boostMark() {
    return m`<span class="boost-mark">${this.t.boostOptions.on}</span>`;
  }
  /** "––" in the grey of no data, read as „bez dat“ (CURRENT_SPEC.md, Chybějící a zastaralá data; DASHBOARD_UX_SYSTEM.md, Text). */
  noData() {
    return m`<span class="nodata">${C}<span class="sr-only">${this.t.noData}</span></span>`;
  }
  carVisible(t, e) {
    return !(e.carLink === "disconnected" && !Q(e.car, t.num.flows.idle_threshold));
  }
  boilerVisible(t, e) {
    return t.boilerShow === "always" || e.boil === void 0 || Q(e.boil, t.num.flows.idle_threshold) ? !0 : this._lastHeating > 0 && Date.now() - this._lastHeating < t.num.boiler.hold_minutes * 6e4;
  }
  /** Energy of today in kWh from the counters of the configuration; undefined = no data. */
  today(t) {
    const e = t.entities.daily, s = (r) => Qt(this.hass, r), n = {
      pv: s(e.pv_generation),
      bchg: s(e.battery_charge),
      bdis: s(e.battery_discharge),
      gin: s(e.grid_import),
      gout: s(e.grid_export),
      car: s(e.car) ?? this._houseToday?.car,
      boil: s(e.boiler) ?? this._houseToday?.boil
    }, i = [n.pv, n.gin, n.bdis, n.gout, n.bchg, n.car, n.boil].every((r) => r !== void 0) ? Math.max(0, n.pv + n.gin + n.bdis - n.gout - n.bchg - n.car - n.boil) : void 0;
    return { ...n, house: i };
  }
  /** Battery reserve in %: 100 − the inverter's depth of discharge (on-grid); the configured number only when the inverter does not report it. */
  batteryReserve(t) {
    const e = V(this.hass, t.entities.battery.depth_of_discharge);
    return e !== void 0 && e >= 0 && e <= 100 ? 100 - e : t.num.battery.reserve;
  }
  /**
   * The level in % at which the battery discharges no further: the inverter stops a little above the reserve and does not
   * start again for a small load (uživatel 23. 12. 2026: „u vybijeni uz se jako vybita chova treba 52% kdyz je limit 50%“).
   */
  batteryEmpty(t) {
    return this.batteryReserve(t) + t.num.battery.reserve_margin;
  }
}
J([
  G()
], X.prototype, "_config");
J([
  B({ attribute: !1 })
], X.prototype, "hass");
J([
  G()
], X.prototype, "_width");
J([
  G()
], X.prototype, "_optimistic");
J([
  G()
], X.prototype, "_feedback");
J([
  G()
], X.prototype, "_open");
J([
  G()
], X.prototype, "_pop");
J([
  G()
], X.prototype, "_all");
J([
  G()
], X.prototype, "_now");
J([
  G()
], X.prototype, "_carHint");
J([
  G()
], X.prototype, "_carInfo");
J([
  G()
], X.prototype, "_carTimeline");
J([
  G()
], X.prototype, "_batDetail");
J([
  G()
], X.prototype, "_batTab");
J([
  G()
], X.prototype, "_batSpan");
J([
  G()
], X.prototype, "_batRange");
J([
  G()
], X.prototype, "_batOpen");
J([
  G()
], X.prototype, "_batScrub");
J([
  G()
], X.prototype, "_batData");
J([
  G()
], X.prototype, "_sunDetail");
J([
  G()
], X.prototype, "_sunTab");
J([
  G()
], X.prototype, "_sunRange");
J([
  G()
], X.prototype, "_sunMode");
J([
  G()
], X.prototype, "_sunWeather");
J([
  G()
], X.prototype, "_houseDetail");
J([
  G()
], X.prototype, "_houseRange");
J([
  G()
], X.prototype, "_houseOpen");
J([
  G()
], X.prototype, "_houseTab");
J([
  G()
], X.prototype, "_houseData");
J([
  G()
], X.prototype, "_houseToday");
J([
  G()
], X.prototype, "_houseCycles");
J([
  G()
], X.prototype, "_tankTemp");
const Fo = (a) => class extends a {
  /** The state shown: a just chosen value, until Home Assistant reports it. */
  shown(t) {
    if (t)
      return this._optimistic[t] ?? it(this.hass, t);
  }
  /** A change on its way (spec kitu, Odezva; ha-dashboard-kit/pending): chosen here, not yet reported by Home Assistant. The control pulses. */
  isPending(t) {
    return t !== void 0 && this.pending.has(t);
  }
  toggle(t) {
    this._open = { ...this._open, [t]: !this._open[t] };
  }
  switchRow(t, e, s, n) {
    const o = this.shown(e);
    return m`<div class="switch-row">
        <span class="switch-text"><span class="switch-title" id="l-${e.replace(/\W/g, "-")}">${t}</span><span class="hint ${n ? "warn" : ""}">${o === void 0 ? C : s}</span></span>
        <ed-switch
          label=${t} .checked=${o === "on"} .pending=${this.isPending(e)} ?disabled=${o === void 0}
          @hdk-toggle=${(i) => this.setSwitch(e, i.detail.checked, t)}
        ></ed-switch>
      </div>`;
  }
  // ---------------------------------------------------------------- actions
  choose(t, e) {
    this._optimistic = { ...this._optimistic, [t]: e }, this.pending.start(t, this.hass, { entities: [t], done: (s) => s.states[t]?.state === e, stallMs: (this._config?.num.ui.revert_after ?? 6) * 1e3 });
  }
  /** Calls a service on an entity that is reported; never on a missing or unavailable one (CURRENT_SPEC.md, Pojistky). */
  async call(t, e, s, n, o) {
    if (!this.hass || it(this.hass, n) === void 0)
      return this._feedback = this.t.feedback.noData(o), this.pending.stop(n), !1;
    try {
      return await this.hass.callService(t, e, s), !0;
    } catch {
      return this._feedback = this.t.feedback.rejected(o), this.pending.stop(n), !1;
    }
  }
  /** A switch or an input_boolean (the priority of the car is a helper of the rule Auto): the service of its domain. */
  async setSwitch(t, e, s) {
    this._feedback = "", this.choose(t, e ? "on" : "off");
    const n = t.startsWith("input_boolean.") ? "input_boolean" : "switch";
    await this.call(n, e ? "turn_on" : "turn_off", { entity_id: t }, t, s);
  }
  /** The mode of charging (wallbox.mode, input_select): Home Assistant switches the Boost itself. */
  async setChargeMode(t, e) {
    const s = this._config.entities.wallbox;
    this._feedback = "", e === "Boost" && s.block_charging && it(this.hass, s.block_charging) === "on" && (await this.setSwitch(s.block_charging, !1, this.t.wallbox.block), this._feedback = this.t.feedback.unblocked), this.choose(t, e), await this.call("input_select", "select_option", { entity_id: t, option: e }, t, this.t.car.modeLabel);
  }
  async setInputNumber(t, e, s) {
    this._feedback = "", this.choose(t, String(e)), await this.call("input_number", "set_value", { entity_id: t, value: e }, t, s);
  }
  async setBoost(t, e) {
    const s = this._config.entities, n = t === "wallbox" ? s.wallbox.boost : s.boiler.boost;
    n && (this._feedback = "", t === "wallbox" && e && s.wallbox.block_charging && it(this.hass, s.wallbox.block_charging) === "on" && (await this.setSwitch(s.wallbox.block_charging, !1, this.t.wallbox.block), this._feedback = this.t.feedback.unblocked), this.choose(n, e ? "on" : "off"), await this.call("switch", e ? "turn_on" : "turn_off", { entity_id: n }, n, t === "wallbox" ? this.t.alerts.boostWallbox.title : this.t.alerts.boostBoiler.title));
  }
  async setNumber(t, e, s) {
    this._feedback = "", await this.call("number", "set_value", { entity_id: t, value: e }, t, s);
  }
  async setTank(t, e) {
    if (this._feedback = "", this.choose(t, e), !!await this.call("water_heater", "set_operation_mode", { entity_id: t, operation_mode: e }, t, this.t.tank.modeLabel) && e === "heat") {
      const { min: s, max: n } = this.tankRange(this._config), o = Tt(pt(this.hass, t), "temperature");
      (o === void 0 || o < s || o > n) && await this.setTemperature(t, ot(o ?? s, s, n));
    }
  }
  /** The range of the tank temperature: the configured one, narrowed by what the entity allows. */
  tankRange(t) {
    const e = pt(this.hass, t.entities.tank.water_heater);
    return {
      min: Math.max(t.num.tank.temp_min, Tt(e, "min_temp") ?? t.num.tank.temp_min),
      max: Math.min(t.num.tank.temp_max, Tt(e, "max_temp") ?? t.num.tank.temp_max)
    };
  }
  async setTemperature(t, e) {
    return this._tankTemp = { id: t, value: e }, window.clearTimeout(this._timers.get("tank-temp")), this._timers.set("tank-temp", window.setTimeout(() => this._tankTemp = void 0, (this._config?.num.ui.revert_after ?? 6) * 1e3)), this.call("water_heater", "set_temperature", { entity_id: t, temperature: e }, t, this.t.tank.sliderLabel);
  }
  /** Moving the temperature in Auto switches the tank to Manual first (CURRENT_SPEC.md, Zásobník). */
  async setTankTemperature(t, e, s) {
    this._feedback = "", !(s !== "heat" && (this.choose(t, "heat"), !await this.call("water_heater", "set_operation_mode", { entity_id: t, operation_mode: "heat" }, t, this.t.tank.modeLabel))) && await this.setTemperature(t, e);
  }
  /**
   * Manual mixing switches both valves directly and at once (mixing = C1 off + C2 on, not mixing = C1 on + C2 off),
   * so it works from any valve state, even an unclear one. Automations are not touched.
   */
  async setMixing(t) {
    const { valve_c1: e, valve_c2: s } = this._config.entities.mixing;
    if (!e || !s) return;
    this._feedback = "";
    const n = t === "on" ? "off" : "on", o = t === "on" ? "on" : "off";
    this.choose(e, n), this.choose(s, o), (await Promise.all([
      this.call("switch", `turn_${n}`, { entity_id: e }, e, this.t.water.mixing),
      this.call("switch", `turn_${o}`, { entity_id: s }, s, this.t.water.mixing)
    ])).every(Boolean) || (this._feedback = this._feedback || this.t.feedback.mixingNotSent);
  }
}, Ke = ["1d", "7d", "30d"], ie = { "1d": 1, "7d": 7, "30d": 30 }, Z = 310, at = 36e5, Pt = 24 * at, pa = (a) => typeof a == "number" && Number.isFinite(a);
async function Ut(a, t, e, s, n, o) {
  return t.length ? await a.callWS({
    type: "recorder/statistics_during_period",
    start_time: new Date(e).toISOString(),
    end_time: new Date(s).toISOString(),
    statistic_ids: t,
    period: n,
    types: o
  }) ?? {} : {};
}
function Rt(a) {
  const t = new Date(a);
  return t.setHours(0, 0, 0, 0), t.getTime();
}
function Lt(a, t, e, s, n, o = "mean", i = 0) {
  const r = new Array(n).fill(0), l = new Array(n).fill(0), d = new Array(n).fill(void 0), h = (s - e) / n;
  for (const c of a ?? []) {
    const u = c[t];
    if (!pa(u) || !pa(c.start) || h <= 0) continue;
    const g = Math.floor((c.start - e + i) / h);
    if (g < 0 || g >= n) continue;
    l[g]++, r[g] += u;
    const y = d[g];
    o === "min" ? d[g] = y === void 0 ? u : Math.min(y, u) : o === "max" ? d[g] = y === void 0 ? u : Math.max(y, u) : o === "last" && (d[g] = u);
  }
  return d.map((c, u) => {
    if (l[u])
      return o === "mean" ? r[u] / l[u] : o === "sum" ? r[u] : c;
  });
}
function Et(a, t) {
  return (a ?? []).some((e) => pa(e[t]));
}
const I = (a) => Math.round(a * 10) / 10;
function ge(a, t, e) {
  let s = "", n = !1;
  return a.forEach((o, i) => {
    if (o === void 0) {
      n = !1;
      return;
    }
    s += `${n ? " L" : s ? " M" : "M"}${I(t(i))} ${I(e(o))}`, n = !0;
  }), s;
}
function Ye(a, t, e, s) {
  let n = "", o = -1;
  const i = (r) => {
    if (!(o < 0)) {
      n += `${n ? " " : ""}M${I(t(o))} ${I(s)}`;
      for (let l = o; l <= r; l++) n += ` L${I(t(l))} ${I(e(a[l]))}`;
      n += ` L${I(t(r))} ${I(s)} Z`, o = -1;
    }
  };
  return a.forEach((r, l) => {
    r === void 0 ? i(l - 1) : o < 0 && (o = l);
  }), i(a.length - 1), n;
}
function Gs(a, t, e, s) {
  let n = "", o = -1;
  const i = (l) => a[l] !== void 0 && t[l] !== void 0, r = (l) => {
    if (!(o < 0)) {
      n += `${n ? " " : ""}M${I(e(o))} ${I(s(t[o]))}`;
      for (let d = o + 1; d <= l; d++) n += ` L${I(e(d))} ${I(s(t[d]))}`;
      for (let d = l; d >= o; d--) n += ` L${I(e(d))} ${I(s(a[d]))}`;
      n += " Z", o = -1;
    }
  };
  for (let l = 0; l < a.length; l++)
    i(l) ? o < 0 && (o = l) : r(l - 1);
  return r(a.length - 1), n;
}
function we(a) {
  if (!(a > 0)) return 1;
  const e = 10 ** Math.floor(Math.log10(a)), s = a / e;
  return (s <= 1 ? 1 : s <= 2 ? 2 : s <= 3 ? 3 : s <= 5 ? 5 : 10) * e;
}
function Wo(a, t) {
  const e = a.filter((r) => r !== void 0);
  if (!e.length) return;
  let s = Math.min(...e), n = Math.max(...e);
  const o = Math.max(n - s, t), i = (n + s) / 2;
  return s = i - o / 2 - o * 0.1, n = i + o / 2 + o * 0.1, { lo: s, hi: n };
}
function ds(a, t, e) {
  if (!(e > 0) || !(a > 0) || !(t > 0)) return;
  const s = a / 100 * t / (e / 1e3), n = Math.round(s * 60 / 5) * 5;
  return n >= 5 && n < 2880 ? n : void 0;
}
const Gt = 56, Ie = 6e4, qt = 60 * Ie, Bt = 24 * qt, cs = [10 * Ie, 15 * Ie, 30 * Ie, qt, 2 * qt, 3 * qt, 4 * qt, 6 * qt, 12 * qt, Bt, 2 * Bt, 3 * Bt, 5 * Bt, 7 * Bt], hs = 6, ps = 10, Zs = 8;
function Uo(a) {
  let t = cs[0], e = 1 / 0;
  for (const s of cs) {
    const n = a / s, i = (n < hs ? hs - n : n > ps ? n - ps : 0) * 100 + Math.abs(n - Zs) - s / 1e12;
    i < e && (e = i, t = s);
  }
  return t;
}
function us(a) {
  const t = new Date(a);
  return t.setHours(0, 0, 0, 0), t;
}
function Vo(a, t, e) {
  const s = [];
  if (e < Bt) {
    const i = us(a).getTime();
    for (let r = i + Math.ceil((a - i) / e) * e; r <= t; r += e) r >= a && s.push(r);
    return s;
  }
  const n = Math.round(e / Bt), o = us(t);
  for (let i = 0; ; i++) {
    const r = new Date(o);
    if (r.setDate(o.getDate() - i * n), r.getTime() < a) break;
    s.push(r.getTime());
  }
  return s.reverse();
}
function Ca(a) {
  const { start: t, end: e } = a, s = a.x0 ?? 0, n = a.x1 ?? Z, o = a.x ?? ((h) => s + (h - t) / (e - t) * (n - s)), i = Uo(e - t), r = (h) => i < Bt ? st(h).replace(/^(\d{1,2}):00$/, "$1") : i === Bt && e - t <= 8 * Bt ? Qn(h) : zs(h), l = Vo(t, e, i).map((h) => {
    const c = Math.round(o(h) * 10) / 10;
    if (a.slot) {
      const u = Math.round(o(h + a.slot / 2) * 10) / 10, g = r(h), y = g.length * 3.3;
      return { x: c, text: u - y < s || u + y > n ? "" : g, labelX: u };
    }
    return { x: c, text: c < s + 6 || c > n - 6 ? "" : r(h) };
  });
  return Math.max(0, ...l.map((h) => h.text.length)) > 5 && l.length - 1 > 7 ? l.map((h, c) => c % 2 === 1 ? h : { ...h, text: "" }) : l;
}
function Ks(a) {
  if (!a || a.length < 2) return Z / Zs;
  const t = a.slice(1).map((e, s) => e.x - a[s].x).sort((e, s) => e - s);
  return t[Math.floor(t.length / 2)];
}
const Go = [1, 2, 4, 5], Zo = [1, 2, 3, 4, 5, 6, 8, 10];
function Ko(a) {
  if (!(a > 0)) return !1;
  const t = a / 10 ** Math.floor(Math.log10(a) + 1e-9);
  return [1, 2, 2.5, 5].some((e) => Math.abs(t - e) < 1e-6 * e);
}
function Yo(a, t, e, s) {
  const n = [...a].sort((r, l) => r.y - l.y), o = [...n], i = [];
  return n.slice(1).forEach((r, l) => {
    const d = n[l].y, h = (r.y - d) / t, c = s ? Zo.filter((g) => g === 1 || Ko(Math.abs(s(r.y) - s(d)) / g)) : Go, u = c.reduce((g, y) => Math.abs(y - h) < Math.abs(g - h) ? y : g, c[0] ?? 1);
    for (let g = 1; g < u; g++) {
      const y = Math.round((d + (r.y - d) * g / u) * 10) / 10;
      o.push({ y });
      const v = e?.(y);
      v && i.push({ y, text: v });
    }
  }), { grid: o.sort((r, l) => r.y - l.y), labels: i };
}
function Ys(a, t) {
  const e = a / Math.max(1, t), s = 10 ** Math.floor(Math.log10(e));
  return [1, 2, 2.5, 5, 10].map((n) => n * s).find((n) => n >= e * 0.8) ?? e;
}
const qo = 5 * 6e4, _e = 48, gs = 60, Xo = 0, Jo = (a) => class extends a {
  // ----------------------------------------------------------------- state and history
  /** The history range: the choice made in the detail (kept in the browser), otherwise battery.default_range. */
  batRange(t) {
    if (this._batRange) return this._batRange;
    try {
      const e = localStorage.getItem(is);
      if (e && Ke.includes(e)) return e;
    } catch {
    }
    return t.batteryRange;
  }
  setBatRange(t) {
    this._batRange = t, this._batScrub = {};
    try {
      localStorage.setItem(is, t);
    } catch {
    }
  }
  /** The views of the history the open parts need (keys of `_batData`). */
  batNeeds(t) {
    const e = [];
    return this._batDetail && (this._batTab === "now" && e.push(`day:${this._batSpan}`), this._batTab === "hist" && e.push(`hist:${this.batRange(t)}`), this._batTab === "health" && this._batOpen && e.push(`health:${this.batRange(t)}`)), e;
  }
  /** What to ask Home Assistant for a view; the entities that are not configured are left out. */
  batRequests(t, e, s) {
    const n = t.entities.battery, o = (...d) => d.filter((h) => !!h), [i, r] = e.split(":");
    if (i === "day") {
      const d = s - (r === "6h" ? 6 : 24) * at;
      return [{ part: "level", ids: o(n.power, n.state_of_charge), start: d, end: s, period: "5minute", types: ["mean"] }];
    }
    const l = r;
    if (i === "hist") {
      const d = this.histWindow(l, s);
      return [
        { part: "energy", ids: o(n.total_charge, n.total_discharge), start: d.start, end: s, period: l === "1d" ? "hour" : "day", types: ["change"] },
        { part: "level", ids: o(n.state_of_charge, n.power), start: d.start, end: s, period: "hour", types: ["mean", "min", "max"] }
      ];
    }
    return [
      {
        part: "health",
        ids: o(n.min_cell_voltage, n.max_cell_voltage, n.min_cell_temperature, n.max_cell_temperature, n.temperature, n.total_discharge, n.total_charge),
        start: s - ie[l] * Pt,
        end: s,
        period: l === "1d" ? "5minute" : "hour",
        types: ["mean", "state"]
      }
    ];
  }
  /** The first moment shown by the energy chart: 24 whole hours, or whole days up to today. */
  histWindow(t, e) {
    if (t === "1d")
      return { start: Math.floor(e / at) * at - 23 * at, bins: 24 };
    const s = new Date(e);
    return s.setHours(0, 0, 0, 0), s.setDate(s.getDate() - (ie[t] - 1)), { start: s.getTime(), bins: ie[t] };
  }
  loadBattery() {
    const t = this._config;
    if (!(!t || !this.hass))
      for (const e of this.batNeeds(t)) {
        const s = this._batData[e];
        s && (s.status === "loading" || Date.now() - s.at < qo) || this.fetchBattery(t, e, s);
      }
  }
  async fetchBattery(t, e, s) {
    const n = this.hass;
    if (!n) return;
    const o = Date.now();
    this._batData = { ...this._batData, [e]: { status: "loading", at: o, parts: s?.parts ?? {} } };
    try {
      const i = this.batRequests(t, e, o), r = {};
      await Promise.all(i.map(async (l) => r[l.part] = await Ut(n, l.ids, l.start, l.end, l.period, l.types))), this._batData = { ...this._batData, [e]: { status: "ready", at: o, parts: r } };
    } catch {
      this._batData = { ...this._batData, [e]: { status: "error", at: o, parts: {} } };
    }
  }
  /** Rows of one entity from a loaded view. */
  batRows(t, e, s) {
    return s ? this._batData[t]?.parts[e]?.[s] : void 0;
  }
  batteryToggled() {
    if (!this._batDetail) return;
    const t = this.renderRoot.querySelector(".bat-detail");
    t?.scrollIntoView({ block: "start" }), t?.focus({ preventScroll: !0 });
  }
  openBatteryDetail() {
    this._batDetail = !0, this._batTab = "now", this._batOpen = void 0, this._batScrub = {};
  }
  /** "Zpět" and "Hotovo" both return to the card; the popup the detail was opened from is closed too (user 2026-10-30). */
  closeBatteryDetail(t = !0) {
    this._batDetail = !1, this._pop = void 0, this.updateComplete.then(() => this.scrollIntoView({ block: "nearest" }));
  }
  // ----------------------------------------------------------------- shared pieces
  batState(t, e) {
    const s = e.num.flows.idle_threshold;
    return Q(t.batIn, s) ? "charging" : Q(t.batDis, s) ? "discharging" : t.batIn === void 0 && t.batDis === void 0 ? void 0 : "idle";
  }
  /** The gauge of ten pills (the first ones are the reserve); only the outer corners are round, nothing is animated. */
  renderGauge(t, e, s) {
    const n = this.t, o = this.batteryReserve(e), i = Array.from({ length: 10 }, (l, d) => {
      const h = (d + 1) * 10 <= o + 1e-3, c = t === void 0 ? 0 : ot((t - d * 10) / 10, 0, 1) * 100, u = d === 0 ? "8px 0 0 8px" : d === 9 ? "0 8px 8px 0" : "0", g = h ? "var(--ed-warning)" : "var(--ed-battery)";
      return m`<span class="pill" style="height:${s}px;border-radius:${u};background:${h ? Da("var(--ed-warning)", 24) : "var(--pill)"}"><i style="width:${c.toFixed(1)}%;background:${g}"></i></span>`;
    }), r = t === void 0 ? n.noData : n.bat.levelLabel(W(t), W(o));
    return m`<div class="bat-gauge" role="img" aria-label=${r}>${i}</div>`;
  }
  /** "Plná za asi 7 h 30 min" / "Vydrží asi 3 h 30 min" at the present power, none while the battery rests; full and empty are the levels where the battery stops. */
  batEstimate(t, e) {
    const s = t.soc, n = this.batState(t, e);
    if (s === void 0) return;
    const o = e.num.battery.capacity;
    if (n === "charging") {
      const i = ds(e.num.battery.full - s, o, t.batIn ?? 0);
      return i === void 0 ? void 0 : this.t.bat.fullIn(he(i));
    }
    if (n === "discharging") {
      const i = ds(s - this.batteryEmpty(e), o, t.batDis ?? 0);
      return i === void 0 ? void 0 : this.t.bat.lastsFor(he(i));
    }
  }
  /** Signed power in kW, charging positive (the raw entity is the other way round). */
  batSigned(t) {
    if (!(t.batIn === void 0 && t.batDis === void 0))
      return ((t.batIn ?? 0) - (t.batDis ?? 0)) / 1e3;
  }
  // ----------------------------------------------------------------- popup
  renderBatteryPopup(t, e, s, n) {
    const o = this.t, i = e.num.flows.idle_threshold, r = t.key === "bat", l = s.soc, d = l !== void 0 && l <= this.batteryEmpty(e), h = r ? s.batDis : s.batIn, u = Q(h, i) ? r ? o.pop.discharging(rt(h, n)) : o.pop.charging(rt(h, n)) : s.batDis === void 0 && s.batIn === void 0 && l === void 0 ? C : r ? o.idle.bat : o.idle.batIn, g = this.today(e), y = r ? g.bdis : g.bchg, v = this.batEstimate(s, e);
    return m`<ed-sheet open .heading=${t.name} .sub=${u} .closeLabel=${o.close} @hdk-close=${() => this._pop = void 0}><div class="pop bat-pop">
        <div class="pop-level">
          <div class="pop-level-row">
            <span class="pop-label">${o.pop.level}${d ? m`<span class="note"> ${o.pop.atReserve}</span>` : _}</span>
            <span class="pop-big" style="color:${d ? "var(--ed-warning)" : "var(--ed-text)"}">${l === void 0 ? C : W(l)}</span>
          </div>
          ${this.renderGauge(l, e, 12)}
        </div>
        ${v ? m`<p class="bat-estimate"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2"></circle><path d="M8 4.5V8l2.4 1.6"></path></svg>${v}</p>` : _}
        <div class="pop-rows"><div class="pop-row"><span>${r ? o.pop.rows.discharged : o.pop.rows.charged}</span><b>${y === void 0 ? C : `${nt(y)} kWh`}</b></div></div>
        <button type="button" class="bat-open" @click=${() => this.openBatteryDetail()}><span>${o.bat.open}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"></path></svg></button>
      </div></ed-sheet>`;
  }
  // ----------------------------------------------------------------- charts
  /** Back in time as a short text: "teď", "−45 min", "−3 h 20 min", "−5 d". */
  back(t) {
    const e = Math.round(t);
    return e <= 0 ? this.t.bat.now : e < 60 ? `−${e} min` : e < 1440 ? `−${Math.floor(e / 60)} h${e % 60 ? ` ${e % 60} min` : ""}` : `−${Math.round(e / 1440)} d`;
  }
  /** One chart with its readout, finger scrubbing (a slider with no look of its own), the vertical axis and the fade on the left. */
  renderChart(t) {
    const e = this.t, s = this._batScrub[t.id] ?? t.start ?? 100, n = !!t.whole && this._batScrub[t.id] === void 0, o = t.fade ?? Xo, i = (p) => {
      const f = p / 100 * Z;
      let x = 0;
      for (let $ = 1; $ < t.n; $++) Math.abs(t.x($) - f) < Math.abs(t.x(x) - f) && (x = $);
      return x;
    }, r = i(s), l = () => {
      const p = { ...this._batScrub };
      delete p[t.id], this._batScrub = p;
    }, d = (p) => {
      if (p.key === "Enter" && t.whole && !n) {
        p.preventDefault(), l();
        return;
      }
      const f = p.key === "ArrowRight" || p.key === "ArrowUp" ? 1 : p.key === "ArrowLeft" || p.key === "ArrowDown" ? -1 : 0;
      if (!f) return;
      p.preventDefault();
      const x = n ? r : ot(r + f, 0, t.n - 1);
      this._batScrub = { ...this._batScrub, [t.id]: t.x(x) / Z * 100 };
    }, h = t.x(r), c = t.dot?.(r), u = n && t.wholeText ? t.wholeText : t.read(r), g = (p) => `${(p / t.h * 100).toFixed(2)}%`, y = t.ticks ?? (t.time ? Ca(t.time) : void 0), v = Yo(t.grid, Ks(y), t.valueAt, t.valueNum), b = [...t.labels, ...v.labels.filter((p) => t.labels.every((f) => Math.abs(f.y - p.y) > 13))];
    return m`${t.panel ? _ : m`<div class="bat-read">${It(u)}</div>`}
        <div class="bat-chart" style="aspect-ratio:${Z + Gt} / ${t.h}">
          <svg viewBox="0 0 ${Z + Gt} ${t.h}" aria-hidden="true">
            <defs>
              <linearGradient id="bf-${t.id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2=${o} y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"></stop><stop offset="1" stop-color="#fff" stop-opacity="1"></stop></linearGradient>
              <mask id="bm-${t.id}" maskUnits="userSpaceOnUse" x="0" y="0" width=${Z} height=${t.h}><rect width=${Z} height=${t.h} fill="url(#bf-${t.id})"></rect></mask>
            </defs>
            ${v.grid.map((p) => K`<line x1="0" y1=${p.y} x2=${Z} y2=${p.y} class=${p.strong ? "axis" : "grid"}></line>`)}
            ${(y ?? []).map((p) => K`<line x1=${p.x} y1="0" x2=${p.x} y2=${t.h} class="grid"></line>`)}
            <g mask=${o > 0 ? `url(#bm-${t.id})` : _}>${t.body}</g>
            ${n ? _ : K`<line x1=${h} y1="0" x2=${h} y2=${t.h} class="cursor"></line>`}
            ${c && !n ? K`<circle cx=${h} cy=${c.y} r="6" style="fill:var(--ed-text)"></circle>` : _}
          </svg>
          ${b.map((p) => m`<span class="bat-ylabel" style="top:calc(${g(p.y)} - 7px);left:calc(${(Z / (Z + Gt) * 100).toFixed(2)}% + 8px)">${p.text}</span>`)}
          <input type="range" style="width:${(Z / (Z + Gt) * 100).toFixed(2)}%" min="0" max="100" step="1" .value=${String(s)} aria-label=${e.bat.scrubLabel} aria-valuetext=${u}
            @pointerdown=${() => {
      this._scrubTap = { id: t.id, index: n ? void 0 : r, moved: !1 };
    }}
            @pointercancel=${() => {
      this._scrubTap = void 0;
    }}
            @pointerup=${() => {
      const p = this._scrubTap;
      this._scrubTap = void 0, t.whole && p && p.id === t.id && !p.moved && p.index !== void 0 && l();
    }}
            @input=${(p) => {
      const f = Number(p.target.value);
      this._scrubTap?.id === t.id && this._scrubTap.index !== i(f) && (this._scrubTap.moved = !0), this._batScrub = { ...this._batScrub, [t.id]: f };
    }} @keydown=${d} />
        </div>
        ${y ? m`<div class="bat-axis ticks">${y.map((p) => m`<span style="left:${((p.labelX ?? p.x) / (Z + Gt) * 100).toFixed(2)}%;transform:translateX(${p.labelX === void 0 && p.x < 8 ? "0" : p.labelX === void 0 && p.x > Z - 8 ? "-100%" : "-50%"})">${p.text}</span>`)}</div>` : m`<div class="bat-axis"><span>${t.from}</span><span>${t.to}</span></div>`}
        ${t.panel ? n ? t.whole() : t.panel(r) : t.legend ?? _}`;
  }
  renderChartOrEmpty(t, e, s) {
    if (s) return this.renderChart(s);
    const n = this._batData[t]?.status === "loading" && !Object.keys(this._batData[t]?.parts ?? {}).length;
    return m`<div class="bat-nodata" style="aspect-ratio:${Z} / ${e}">${n ? C : this.t.bat.noDataChart}</div>`;
  }
  /** Nabití a výkon: the line of the charge above, the bars of the power around its own zero axis below. */
  levelChart(t) {
    const e = t.entities.battery, s = `day:${this._batSpan}`, n = this._batData[s];
    if (!n) return;
    const o = this._batSpan === "6h" ? 6 : 24, i = n.at, r = i - o * at, l = Lt(this.batRows(s, "level", e.state_of_charge), "mean", r, i, _e), d = Lt(this.batRows(s, "level", e.power), "mean", r, i, _e).map((T) => T === void 0 ? void 0 : -T / 1e3);
    if (!l.some((T) => T !== void 0) && !d.some((T) => T !== void 0)) return;
    const h = V(this.hass, e.state_of_charge), c = V(this.hass, e.power);
    h !== void 0 && (l[_e - 1] = h), c !== void 0 && (d[_e - 1] = -c / 1e3);
    const u = _e, g = (T) => I(T / (u - 1) * Z), y = (T) => I(98 - ot(T, 0, 100) / 100 * 90), v = we(Math.max(1, ...d.map((T) => Math.abs(T ?? 0)))), b = 172, p = (T) => I(b - ot(T, -v, v) / v * 44), f = 4.2, x = d.map((T, S) => {
      if (T === void 0) return _;
      const A = Math.min(b, p(T)), j = Math.max(1.5, Math.abs(p(T) - b));
      return K`<rect x=${I(g(S) - f / 2)} y=${T >= 0 ? A : b} width=${f} height=${I(j)} rx="1.5" style="fill:${T >= 0 ? "var(--ed-battery)" : "var(--ed-discharge)"}"></rect>`;
    }), $ = ge(l, g, y), w = Ye(l, g, y, 98), E = (T) => `${q(T, T % 1 === 0 ? 0 : 1)} kW`;
    return {
      id: "level",
      h: 224,
      n: u,
      x: g,
      grid: [{ y: 8 }, { y: 53 }, { y: 98, strong: !0 }, { y: b - 44 }, { y: b, strong: !0 }, { y: b + 44 }],
      time: { start: r, end: i },
      labels: [
        { y: 8, text: W(100) },
        { y: 53, text: W(50) },
        { y: 98, text: W(0) },
        { y: b - 44, text: `+${E(v)}` },
        { y: b, text: "0" },
        { y: b + 44, text: `−${E(v)}` }
      ],
      body: K`<defs><linearGradient id="bl-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.22"></stop><stop offset="1" stop-color="#fff" stop-opacity="0"></stop></linearGradient></defs>
          <path d=${w} fill="url(#bl-area)"></path>
          <path d=${$} fill="none" style="stroke:var(--ed-text)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>${x}`,
      dot: (T) => l[T] === void 0 ? void 0 : { y: y(l[T]), color: "var(--ed-text)" },
      read: (T) => {
        const S = d[T], A = S === void 0 ? C : Math.abs(S) < t.num.flows.idle_threshold / 1e3 ? this.t.bat.status.idle.toLowerCase() : `${S > 0 ? this.t.bat.charging : this.t.bat.discharging} ${rt(Math.abs(S) * 1e3, "kW")}`;
        return `${this.back((1 - T / (u - 1)) * o * 60)} · ${l[T] === void 0 ? C : W(l[T])} · ${A}`;
      },
      from: `−${o} h`,
      to: this.t.bat.now,
      legend: m`<div class="bat-legend wrap"><span><i class="bar" style="background:var(--ed-text)"></i>${this.t.bat.levelLegend}</span><span><i class="dot" style="background:var(--ed-battery)"></i>${this.t.bat.charging}</span><span><i class="dot" style="background:var(--ed-discharge)"></i>${this.t.bat.discharging}</span></div>`
    };
  }
  /** The energy chart of the history: charged above, discharged below, the white line is the net sum. */
  energyChart(t, e) {
    const s = t.entities.battery, n = `hist:${e}`, o = this._batData[n];
    if (!o) return;
    const i = this.histWindow(e, o.at), r = e === "1d", l = i.bins, d = r ? at : Pt, h = i.start + l * d, c = r ? 0 : 6 * at, u = this.batRows(n, "energy", s.total_charge), g = this.batRows(n, "energy", s.total_discharge), y = Lt(u, "change", i.start, h, l, "sum", c), v = Lt(g, "change", i.start, h, l, "sum", c);
    if (!y.some((k) => k !== void 0) && !v.some((k) => k !== void 0)) return;
    const b = y.map((k) => k ?? 0), p = v.map((k) => k ?? 0), f = we(Math.max(0.5, ...b, ...p)), x = r ? 3 : l <= 7 ? 10 : 2, $ = (Z - (l - 1) * x) / l, w = (k) => I(k * ($ + x) + $ / 2), E = 100, T = (k) => ot(k, 0, f) / f * 92, S = b.flatMap((k, N) => {
      const tt = p[N], R = N === l - 1 ? 1 : 0.85;
      return [
        K`<rect x=${I(N * ($ + x))} y=${I(E - Math.max(k > 0 ? 1 : 0, T(k)))} width=${I($)} height=${I(Math.max(k > 0 ? 1 : 0, T(k)))} rx="2" style="fill:var(--ed-battery);fill-opacity:${R}"></rect>`,
        K`<rect x=${I(N * ($ + x))} y=${E} width=${I($)} height=${I(Math.max(tt > 0 ? 1 : 0, T(tt)))} rx="2" style="fill:var(--ed-discharge);fill-opacity:${R}"></rect>`
      ];
    }), A = (k) => I(E - ot(k, -f, f) / f * 92), j = b.map((k, N) => k - p[N]), M = r ? 2 : 1, L = (k) => `${k >= 0 ? "+" : "−"}${q(Math.abs(k), M)}`, z = (k) => r ? st(i.start + k * at) : Te(i.start + k * Pt);
    return {
      charged: b,
      discharged: p,
      chart: {
        id: "energy",
        h: 200,
        n: l,
        x: w,
        grid: [{ y: E, strong: !0 }, { y: 8 }, { y: 192 }],
        labels: [{ y: 8, text: `+${q(f, f % 1 === 0 ? 0 : 1)}` }, { y: E, text: "0" }, { y: 192, text: `−${q(f, f % 1 === 0 ? 0 : 1)}` }],
        time: { start: i.start, end: h, slot: d },
        valueNum: (k) => (E - k) / 92 * f,
        valueAt: (k) => {
          const N = (E - k) / 92 * f;
          return Math.abs(N) < 1e-9 ? void 0 : `${N > 0 ? "+" : "−"}${q(Math.abs(N), Math.abs(N) % 1 === 0 ? 0 : Math.abs(N * 10) % 1 < 1e-6 ? 1 : 2)}`;
        },
        body: K`${S}<path d=${ge(j, w, A)} fill="none" style="stroke:var(--ed-text)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>`,
        dot: (k) => ({ y: A(j[k]), color: "var(--ed-text)" }),
        read: (k) => `${z(k)} · ${L(b[k])} / ${L(-p[k])} · ${this.t.bat.net} ${L(j[k])} kWh`,
        from: r ? "−24 h" : Te(i.start),
        to: this.t.bat.today,
        legend: m`<div class="bat-legend wrap"><span><i class="dot" style="background:var(--ed-battery)"></i>${this.t.bat.charged.toLowerCase()}</span><span><i class="dot" style="background:var(--ed-discharge)"></i>${this.t.bat.discharged.toLowerCase()}</span><span><i class="bar" style="background:var(--ed-text)"></i>${this.t.bat.net}</span></div>`
      }
    };
  }
  /**
   * The balance of the cells: one line, the difference between the highest and the lowest cell in mV, from zero,
   * over a green zone of the excellent range; above the "attention" limit the line turns orange. The absolute
   * voltages are in the readout under the finger (CURRENT_SPEC.md, Zdraví).
   */
  balanceChart(t, e) {
    const s = t.entities.battery, n = `health:${e}`, o = this._batData[n];
    if (!o) return;
    const i = ie[e], r = o.at, l = r - i * Pt, d = gs, h = (M) => Lt(this.batRows(n, "health", M), "mean", l, r, d), c = h(s.min_cell_voltage), u = h(s.max_cell_voltage), g = c.map((M, L) => M === void 0 || u[L] === void 0 ? void 0 : Math.max(0, (u[L] - M) * 1e3)), y = g.filter((M) => M !== void 0);
    if (!y.length) return;
    const { imbalance_good: v, imbalance_warn: b } = t.num.battery, p = Math.max(v > 0 ? v * 1.5 : 10, Math.max(...y) * 1.2), f = (M) => I(130 - ot(M, 0, p) / p * 120), x = (M) => I(M / (d - 1) * Z), $ = (M) => this.back((1 - M / (d - 1)) * i * 24 * 60), w = this.t.bat.health, E = "var(--ed-battery)", T = "var(--ed-warning)", S = (M) => M > b ? T : E, A = `bg-${e}`, j = ot(1 - (130 - f(b)) / 120, 0, 1);
    return {
      id: "health-gap",
      h: 140,
      n: d,
      x,
      time: { start: l, end: r },
      grid: [{ y: 10 }, { y: f(v) }, { y: 130, strong: !0 }],
      labels: [{ y: 10, text: `${O(p)} mV` }, { y: f(v), text: `${O(v)} mV` }, { y: 130, text: "0" }],
      body: K`<defs>
            <linearGradient id=${A} gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="0" y2="130">
              <stop offset=${j} stop-color="#FF9230"></stop><stop offset=${j} stop-color="#30D158"></stop>
            </linearGradient>
            <linearGradient id=${A}-area x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.18"></stop><stop offset="1" stop-color="#fff" stop-opacity="0"></stop></linearGradient>
          </defs>
          <rect x="0" y=${f(v)} width=${Z} height=${I(130 - f(v))} style="fill:${E};fill-opacity:0.12"></rect>
          <path d=${Ye(g, x, f, 130)} fill="url(#${A}-area)"></path>
          <path d=${ge(g, x, f)} fill="none" stroke="url(#${A})" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>`,
      dot: (M) => g[M] === void 0 ? void 0 : { y: f(g[M]), color: S(g[M]) },
      read: (M) => g[M] === void 0 ? `${$(M)} · ${C}` : `${$(M)} · ${w.difference} ${O(g[M])} mV · ${w.min} ${q(c[M], 3)} V · ${w.max} ${q(u[M], 3)} V`,
      from: i === 1 ? "−24 h" : `−${i} d`,
      to: this.t.bat.today,
      legend: m`<div class="bat-legend"><span><i class="swatch" style="background:${E};opacity:0.35"></i>${w.excellentZone(`${O(v)} mV`)}</span></div>`
    };
  }
  /** A line (and band) chart of the health rows (temperature, life) with an auto-scaled vertical axis. */
  healthChart(t, e, s) {
    if (t === "gap") return this.balanceChart(e, s);
    const n = e.entities.battery, o = `health:${s}`, i = this._batData[o];
    if (!i) return;
    const r = ie[s], l = i.at, d = l - r * Pt, h = gs, c = (j) => this.batRows(o, "health", j), u = (j) => Lt(c(j), "mean", d, l, h), g = (j) => I(j / (h - 1) * Z), y = (j) => this.back((1 - j / (h - 1)) * r * 24 * 60), v = r === 1 ? "−24 h" : `−${r} d`;
    let b;
    if (t === "temp") {
      const j = u(n.min_cell_temperature), M = u(n.max_cell_temperature), L = u(n.temperature);
      b = {
        low: j,
        high: M,
        line: L,
        minSpan: 6,
        colour: "var(--ed-sun)",
        text: (z) => `${O(z)} °C`,
        mid: (z) => `${O(z)} °C`,
        read: (z) => {
          const k = [j[z] === void 0 ? void 0 : `${this.t.bat.health.min} ${q(j[z], 1)}`, L[z] === void 0 ? void 0 : `${this.t.bat.health.battery.toLowerCase()} ${q(L[z], 1)}`, M[z] === void 0 ? void 0 : `${this.t.bat.health.max} ${q(M[z], 1)}`].filter(Boolean);
          return `${y(z)} · ${k.length ? `${k.join(" · ")} °C` : C}`;
        },
        legend: m`<div class="bat-legend"><span><i class="swatch" style="background:var(--ed-sun)"></i>${this.t.bat.health.rangeLegend}</span><span><i class="bar" style="background:var(--ed-sun)"></i>${this.t.bat.health.battery.toLowerCase()}</span></div>`
      };
    } else {
      const j = Lt(c(n.total_discharge), "state", d, l, h, "last").map((M) => M === void 0 ? void 0 : M / e.num.battery.capacity);
      b = {
        low: j,
        high: j,
        line: j,
        minSpan: 1,
        colour: "var(--ed-battery)",
        text: (M) => O(M, 1),
        mid: (M) => O(M, 1),
        read: (M) => `${y(M)} · ${j[M] === void 0 ? C : this.t.bat.health.cycles(q(j[M], 1))}`
      };
    }
    const p = Wo([...b.low, ...b.high], b.minSpan);
    if (!p) return;
    const f = Ys(p.hi - p.lo, 4), x = Math.floor(p.lo / f + 1e-9) * f;
    let $ = Math.ceil(p.hi / f - 1e-9) * f;
    Math.round(($ - x) / f) % 2 === 1 && ($ += f);
    const w = { lo: x, hi: $ }, E = (j) => I(130 - (ot(j, w.lo, w.hi) - w.lo) / (w.hi - w.lo) * 120), T = t === "life" ? "" : Gs(b.low, b.high, g, E), S = b.line ? ge(b.line, g, E) : "", A = b.colour;
    return {
      id: `health-${t}`,
      h: 140,
      n: h,
      x: g,
      time: { start: d, end: l },
      grid: [{ y: 10 }, { y: 70 }, { y: 130 }],
      labels: [{ y: 10, text: b.text(w.hi) }, { y: 70, text: b.mid((w.hi + w.lo) / 2) }, { y: 130, text: b.text(w.lo) }],
      body: K`<path d=${T} style="fill:${A};fill-opacity:0.22"></path><path d=${S} fill="none" style="stroke:${A}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>`,
      dot: (j) => b.line?.[j] === void 0 ? void 0 : { y: E(b.line[j]), color: A },
      read: b.read,
      from: v,
      to: this.t.bat.today,
      legend: b.legend
    };
  }
  // ----------------------------------------------------------------- the detail
  /** The battery detail replaces the card page while it is open (a push, like in iOS), with Back and Done. */
  renderBatteryDetail(t, e) {
    const s = this.t, n = ["now", "hist", "health"].map((o) => ({ value: o, label: s.bat.tabs[o] }));
    return m`<section class="bat-detail" role="dialog" aria-modal="true" aria-label=${s.bat.detailLabel} tabindex="-1">
        <div class="bat-nav">
          <button type="button" class="bat-link" @click=${() => this.closeBatteryDetail(!1)}>‹ ${s.bat.back}</button>
          <h2>${s.bat.title}</h2>
          <button type="button" class="bat-link end" @click=${() => this.closeBatteryDetail(!0)}>${s.bat.done}</button>
        </div>
        <ed-segmented .options=${n} .value=${this._batTab} label=${s.bat.tabsLabel} @hdk-select=${(o) => {
      this._batTab = o.detail.value;
    }}></ed-segmented>
        ${this._batTab === "now" ? this.renderBatteryNow(t, e) : this._batTab === "hist" ? this.renderBatteryHistory(t, e) : this.renderBatteryHealth(t, e)}
      </section>`;
  }
  renderRange(t) {
    const e = this.t, s = Ke.map((n) => ({ value: n, label: e.bat.ranges[n] }));
    return m`<ed-segmented .options=${s} .value=${this.batRange(t)} label=${e.bat.rangeLabel} @hdk-select=${(n) => this.setBatRange(n.detail.value)}></ed-segmented>`;
  }
  renderBatteryNow(t, e) {
    const s = this.t, n = t.entities.battery, o = e.soc, i = this.batState(e, t), r = this.batSigned(e), l = r === void 0 ? void 0 : Math.abs(r) * 1e3, d = "kW", h = V(this.hass, n.current), c = V(this.hass, n.voltage), u = l === void 0 ? void 0 : l / 1e3 / t.num.battery.capacity, g = i === "idle", y = i === "charging" ? s.pop.charging(rt(e.batIn ?? 0, d)) : i === "discharging" ? s.pop.discharging(rt(e.batDis ?? 0, d)) : i === "idle" ? s.bat.status.idle.toLowerCase() : s.noData, v = this.batEstimate(e, t), b = this.today(t), p = [
      { label: s.bat.live.power, value: l === void 0 ? C : g ? "0 kW" : rt(l, d), sub: i === void 0 ? "" : s.bat.status[i] },
      { label: s.bat.live.current, value: h === void 0 ? C : `${q(Math.abs(h), 1)} A`, sub: h === void 0 || g || i === void 0 ? "" : i === "charging" ? s.bat.live.chargeCurrent : s.bat.live.dischargeCurrent },
      { label: s.bat.live.voltage, value: c === void 0 ? C : `${q(c, 1)} V`, sub: s.bat.live.ofBattery },
      { label: s.bat.live.load, value: u === void 0 ? C : `${q(u, 2)} C`, sub: s.bat.live.loadSub }
    ], f = b.bchg, x = b.bdis, $ = f !== void 0 && x !== void 0 ? f - x : void 0, w = ["6h", "24h"].map((E) => ({ value: E, label: s.bat.spans[E] }));
    return m`<div class="bat-card">
          <div class="bat-card-head"><div><span class="bat-cap">${s.bat.level}</span><span class="bat-sub">${y}</span></div><span class="bat-huge">${o === void 0 ? C : W(o)}</span></div>
          ${this.renderGauge(o, t, 32)}
          ${v ? m`<p class="bat-estimate plain">${v}</p>` : _}
        </div>
        <div class="bat-kpis">${p.map((E) => m`<div class="bat-kpi"><span class="sub">${E.label}</span><span class="val">${E.value}</span><span class="sub">${E.sub}</span></div>`)}</div>
        <div class="bat-card">
          <span class="bat-cap">${s.bat.levelChart}</span>
          <ed-segmented .options=${w} .value=${this._batSpan} label=${s.bat.spanLabel} @hdk-select=${(E) => {
      this._batSpan = E.detail.value, this._batScrub = { ...this._batScrub, level: 100 };
    }}></ed-segmented>
          ${this.renderChartOrEmpty(`day:${this._batSpan}`, 210, this.levelChart(t))}
        </div>
        <div class="bat-card">
          <span class="bat-cap">${s.bat.energyToday}</span>
          <div class="bat-two"><div><span class="sub">${s.bat.charged}</span><span class="val">${f === void 0 ? C : `${nt(f)} kWh`}</span></div><div><span class="sub">${s.bat.discharged}</span><span class="val">${x === void 0 ? C : `${nt(x)} kWh`}</span></div></div>
          <div class="bat-split" aria-hidden="true">${f !== void 0 && x !== void 0 && f + x > 0 ? m`${f > 0 ? m`<i style="flex:${f.toFixed(3)} 1 0;background:var(--ed-battery)"></i>` : _}${x > 0 ? m`<i style="flex:${x.toFixed(3)} 1 0;background:var(--ed-discharge)"></i>` : _}` : _}</div>
          <p class="bat-sub">${$ === void 0 ? C : s.bat.netStored(`${$ >= 0 ? "+" : "−"}${nt(Math.abs($))} kWh`)}</p>
        </div>`;
  }
  renderBatteryHistory(t, e) {
    const s = this.t, n = t.entities.battery, o = this.batRange(t), i = `hist:${o}`, r = this.energyChart(t, o), l = r ? r.charged.reduce((S, A) => S + A, 0) : void 0, d = r ? r.discharged.reduce((S, A) => S + A, 0) : void 0, h = s.bat.kpi.over(o === "1d" ? "24 h" : s.bat.ranges[o].toLowerCase()), c = this._batData[i], u = ie[o], g = this.batRows(i, "level", n.state_of_charge), y = this.batRows(i, "level", n.power), v = Et(g, "min") ? Math.min(...(g ?? []).map((S) => S.min).filter((S) => typeof S == "number")) : void 0, b = Et(y, "max") || Et(y, "min") ? Math.max(...(y ?? []).flatMap((S) => [S.max, S.min]).filter((S) => typeof S == "number").map((S) => Math.abs(S))) : void 0, p = `${q(t.num.battery.capacity, t.num.battery.capacity % 1 === 0 ? 0 : 1)} kWh`, f = C, x = [
      { label: s.bat.charged, value: l === void 0 ? f : `${q(l, o === "1d" ? 1 : 0)} kWh`, sub: h },
      { label: s.bat.discharged, value: d === void 0 ? f : `${q(d, o === "1d" ? 1 : 0)} kWh`, sub: h },
      { label: s.bat.kpi.efficiency, value: l && d !== void 0 ? W(q(d / l * 100, 1)) : f, sub: s.bat.kpi.efficiencySub },
      { label: s.bat.kpi.cycles, value: d === void 0 ? f : q(d / t.num.battery.capacity, 1), sub: s.bat.kpi.cyclesSub(p) },
      { label: s.bat.kpi.lowest, value: v === void 0 ? f : W(v), sub: s.bat.kpi.lowestSub },
      { label: s.bat.kpi.peak, value: b === void 0 ? f : rt(b, "kW"), sub: s.bat.kpi.peakSub }
    ], w = Lt(g, "mean", this.histWindow(o, c?.at ?? Date.now()).start, c?.at ?? Date.now(), Math.max(1, u * 24)).filter((S) => S !== void 0), E = [0, 20, 40, 60, 80, 100], T = E.slice(0, 5).map((S, A) => w.length ? Math.round(w.filter((j) => A === 4 ? j >= S : j >= S && j < E[A + 1]).length / w.length * 100) : void 0);
    return m`${this.renderRange(t)}
        <div class="bat-card"><span class="bat-cap">${Ct([o === "1d" ? s.bat.energyHours : s.bat.energyDays, m`<span class="unit">kWh</span>`])}</span>${this.renderChartOrEmpty(i, 200, r?.chart)}</div>
        <div class="bat-kpis">${x.map((S) => m`<div class="bat-kpi"><span class="sub">${S.label}</span><span class="val">${S.value}</span><span class="sub">${S.sub}</span></div>`)}</div>
        <div class="bat-card">
          <span class="bat-cap">${s.bat.bandsTitle}</span>
          ${T.map((S, A) => m`<div class="bat-band"><span class="name">${E[A]}–${E[A + 1]} %</span><span class="track"><i style="width:${S ?? 0}%;background:${A === 0 ? "var(--ed-warning)" : "var(--ed-battery)"}"></i></span><span class="pct">${S === void 0 ? C : W(S)}</span></div>`)}
          <p class="bat-sub">${s.bat.bandsNote}</p>
        </div>`;
  }
  /** Text of an error or a warning entity: "" = none, undefined = no data. */
  batProblem(t) {
    const e = pt(this.hass, t)?.state;
    if (!(e === void 0 || e === "unavailable" || e === "unknown"))
      return e === "" || e === "0" ? "" : e;
  }
  renderBatteryHealth(t, e) {
    const s = this.t, n = t.entities.battery, o = s.bat.health, i = this.batRange(t), r = (L) => V(this.hass, L), l = r(n.state_of_health), d = r(n.min_cell_voltage), h = r(n.max_cell_voltage), c = r(n.min_cell_temperature), u = r(n.max_cell_temperature), g = this.batProblem(n.error), y = this.batProblem(n.warning), v = Qt(this.hass, n.total_charge), b = Qt(this.hass, n.total_discharge), p = t.num.battery, f = d !== void 0 && h !== void 0 ? (h - d) * 1e3 : void 0, x = f === void 0 ? void 0 : f <= p.imbalance_good ? "good" : f <= p.imbalance_warn ? "ok" : f <= p.imbalance_fault ? "warn" : "fault", $ = x === "warn" || x === "fault" ? "var(--ed-warning)" : "var(--ed-pop-sec)", T = [l, d, h, c, u, e.soc].every((L) => L === void 0) && g === void 0 && y === void 0 ? { title: o.noData, sub: o.noDataSub, tone: "off", icon: "M5 12h14" } : g || y ? { title: g ? o.error(g) : o.warning(y), sub: o.problemSub, tone: "warn", icon: "M12 7v6M12 17h.01" } : { title: o.ok, sub: o.okSub, tone: "ok", icon: "M5 12.5l4.5 4.5L19 7.5" }, S = b === void 0 ? void 0 : b / p.capacity, A = [
      { key: "soh", label: o.capacity, value: l === void 0 ? C : W(l), sub: l === void 0 ? s.noData : o.capacitySub(`${q(p.capacity * l / 100, 1)} kWh`, `${q(p.capacity, p.capacity % 1 === 0 ? 0 : 1)} kWh`), details: [] },
      { key: "gap", label: o.balance, value: f === void 0 ? C : `${O(f)} mV`, word: x ? o.words[x] : void 0, sub: o.balanceSub, details: [] },
      {
        key: "temp",
        label: o.temperature,
        value: u === void 0 ? C : `${O(u)} °C`,
        sub: u !== void 0 && c !== void 0 ? o.temperatureSub(`${O(u - c)} °C`) : s.noData,
        details: [
          [o.battery, n.temperature],
          [o.inverterAir, n.inverter_temperature_air],
          [o.inverterRadiator, n.inverter_temperature_radiator]
        ].filter(([, L]) => L).map(([L, z]) => ({ label: L, value: r(z) === void 0 ? C : `${q(r(z), 1)} °C` }))
      },
      {
        key: "life",
        label: o.life,
        value: S === void 0 ? C : o.cycles(O(S)),
        sub: v && b !== void 0 ? o.lifeSub(W(q(b / v * 100, 1))) : s.noData,
        details: [
          { label: o.totalCharged, value: v === void 0 ? C : `${O(v)} kWh` },
          { label: o.totalDischarged, value: b === void 0 ? C : `${O(b)} kWh` }
        ]
      }
    ], j = (L) => L ? Qo(this.hass, L) : void 0, M = [];
    if (n.mode && M.push({ label: o.mode, value: j(n.mode) ?? C }), n.charge_limit && M.push({ label: o.chargeLimit, value: r(n.charge_limit) === void 0 ? C : `${O(r(n.charge_limit))} A` }), n.discharge_limit && M.push({ label: o.dischargeLimit, value: r(n.discharge_limit) === void 0 ? C : `${O(r(n.discharge_limit))} A` }), n.error || n.warning) {
      const L = [g, y].filter(Boolean).join(", ");
      M.push({ label: o.errors, value: g === void 0 && y === void 0 ? C : L || o.none, warn: !!L });
    }
    return m`${this.renderRange(t)}
        <div class="bat-card row">
          <span class="bat-badge ${T.tone}" aria-hidden="true"><svg viewBox="0 0 24 24"><path d=${T.icon}></path></svg></span>
          <div class="bat-col"><span class="bat-title ${T.tone}">${T.title}</span><span class="bat-sub">${T.sub}</span></div>
        </div>
        ${A.map((L) => {
      const z = L.key !== "soh" && this._batOpen === L.key, k = z ? this.healthChart(L.key, t, i) : void 0;
      return m`<div class="bat-card flush">
            <button type="button" class="bat-row" ?disabled=${L.key === "soh"} aria-expanded=${L.key === "soh" ? _ : z ? "true" : "false"}
              @click=${() => {
        L.key !== "soh" && (this._batOpen = z ? void 0 : L.key, this._batScrub = {});
      }}>
              <span class="bat-col"><span class="bat-label">${L.label}</span><span class="bat-sub">${L.sub}</span></span>
              <span class="bat-value">${L.value}</span>${L.word ? m`<span class="bat-word" style="color:${$}">${L.word}</span>` : _}
              ${L.key === "soh" ? _ : m`<svg class="chev ${z ? "open" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"></path></svg>`}
            </button>
            ${z ? m`<div class="bat-body">
                  ${this.renderChartOrEmpty(`health:${i}`, 140, k)}
                  ${L.details.length ? m`<div class="bat-list">${L.details.map((N) => m`<div class="bat-line"><span>${N.label}</span><b>${N.value}</b></div>`)}</div>` : _}
                </div>` : _}
          </div>`;
    })}
        ${M.length ? m`<div class="bat-card flush"><span class="bat-cap pad">${o.diagnostics}</span><div class="bat-list pad">${M.map((L) => m`<div class="bat-line"><span>${L.label}</span><b style="color:${L.warn ? "var(--ed-warning)" : "var(--ed-pop-sec)"}">${L.value}</b></div>`)}</div></div>` : _}`;
  }
};
function Qo(a, t) {
  const e = pt(a, t)?.state;
  return e === void 0 || e === "" || e === "unavailable" || e === "unknown" ? void 0 : e;
}
const bs = (a) => typeof a == "number" && Number.isFinite(a);
function na(a, t) {
  const e = /* @__PURE__ */ new Map();
  for (const s of a ?? []) {
    const n = s[t];
    if (!bs(n) || !bs(s.start)) continue;
    const o = new Date(s.start), i = Rt(s.start), r = e.get(i) ?? new Array(24).fill(void 0);
    r[o.getHours()] = Math.max(0, t === "mean" ? n / 1e3 : n), e.set(i, r);
  }
  return e;
}
function qe(a, t = 1) {
  if (!a) return;
  const e = a.filter((s) => s !== void 0);
  return e.length >= t ? e.reduce((s, n) => s + n, 0) : void 0;
}
function Xe(a, t) {
  if (!a.length) return;
  const e = [...a].sort((i, r) => i - r), s = Math.min(100, Math.max(0, t)) / 100 * (e.length - 1), n = Math.floor(s), o = Math.ceil(s);
  return e[n] + (e[o] - e[n]) * (s - n);
}
const fs = (a) => Xe(a, 50);
function qs(a, t) {
  const e = [], s = new Date(a);
  for (let n = 0; n < t; n++)
    s.setDate(s.getDate() - 1), e.push(s.getTime());
  return e;
}
function jt(a, t) {
  const e = new Date(a);
  return e.setDate(e.getDate() + t), e.setHours(0, 0, 0, 0), e.getTime();
}
function ti(a, t, e, s) {
  const n = qs(t, e).filter((r) => a.has(r)), o = Array.from({ length: 24 }, (r, l) => {
    const d = n.map((h) => a.get(h)[l]).filter((h) => h !== void 0);
    return d.length >= 3 ? Xe(d, s) : void 0;
  }), i = n.map((r) => qe(a.get(r), 20)).filter((r) => r !== void 0);
  return { curve: o, daily: i.length >= 3 ? Xe(i, s) : void 0, days: n.length };
}
function ei(a) {
  const t = a.reduce((e, s) => e + (s ?? 0), 0);
  return t > 0 ? a.map((e) => (e ?? 0) / t) : void 0;
}
function ai(a, t) {
  const e = ei(t);
  return e ? e.map((s) => s * a) : void 0;
}
function si(a, t, e, s) {
  const n = new Date(s), o = n.getHours(), i = 1 - (n.getMinutes() * 60 + n.getSeconds()) / 3600, r = e.map((d, h) => h < o ? 0 : h === o ? (d ?? 0) * i : d ?? 0), l = r.reduce((d, h) => d + h, 0);
  return Array.from({ length: 24 }, (d, h) => h < o ? a?.[h] : l > 0 ? r[h] / l * Math.max(0, t) : void 0);
}
function ms(a, t) {
  const e = new Date(t), s = e.getHours(), n = 1 - (e.getMinutes() * 60 + e.getSeconds()) / 3600;
  return a.reduce((o, i, r) => o + (r < s ? 0 : r === s ? (i ?? 0) * n : i ?? 0), 0);
}
function ni(a, t, e, s, n, o) {
  if (a === void 0) return;
  const i = new Date(s), r = i.getHours() + i.getMinutes() / 60, l = e.reduce((p, f, x) => p + (f ?? 0) * Math.min(1, Math.max(0, r - x)), 0), d = e.reduce((p, f) => p + (f ?? 0), 0);
  let h, c = "forecast";
  if (t !== void 0) {
    const p = ms(e, s);
    let f = Math.min(Math.max(t - a, 0), p);
    o && o.possible >= 0.3 && (f = Math.min(f, p * Math.min(1, Math.max(0, o.actual / o.possible)))), h = a + f;
  } else if (d > 0 && l >= 0.5) {
    const p = d - l;
    h = a + p * Math.min(2, a / l), c = "pace";
  }
  if (h === void 0) return;
  const u = h > 0 ? Math.min(1, a / h) : 1, g = Math.min(0.6, n * (1 + (1 - u))), y = Math.max(0, h - a), v = d > 0 ? ms(e, s) : 1 / 0;
  let b = u < 0.35 ? "low" : u < 0.7 ? "medium" : "high";
  return n > 0.3 && b !== "low" && (b = b === "high" ? "medium" : "low"), { value: h, low: a + y * (1 - g), high: a + Math.min(y * (1 + g), v), done: u, certainty: b, source: c };
}
function oi(a) {
  const t = a.filter((e) => e.actual > 0.5);
  if (!(t.length < 3))
    return t.reduce((e, s) => e + Math.abs(s.forecast - s.actual) / s.actual, 0) / t.length;
}
function ii(a, t, e, s) {
  let n = -1, o = -1;
  for (let i = t; i <= e; i++)
    (a[i] ?? 0) >= s && (n < 0 && (n = i), o = i);
  return n < 0 ? void 0 : [n, o + 1];
}
const vs = [9, 11, 13, 15];
function ri(a) {
  const t = vs.findIndex((e) => a < e);
  return t < 0 ? vs.length : t;
}
function li(a) {
  if (!a || !a.some((e) => e !== void 0)) return;
  const t = [0, 0, 0, 0, 0];
  return a.forEach((e, s) => {
    e !== void 0 && (t[ri(s)] += e);
  }), t;
}
function ze(a, t, e) {
  const s = new Date(a), n = Date.UTC(s.getFullYear(), s.getMonth(), s.getDate(), 12), o = Math.round(n / 864e5 + 24405875e-1 - 2451545), i = Math.PI / 180, r = o - e / 360, l = (357.5291 + 0.98560028 * r) % 360, d = 1.9148 * Math.sin(l * i) + 0.02 * Math.sin(2 * l * i) + 3e-4 * Math.sin(3 * l * i), h = (l + d + 180 + 102.9372) % 360, c = 2451545 + r + 53e-4 * Math.sin(l * i) - 69e-4 * Math.sin(2 * h * i), u = Math.sin(h * i) * Math.sin(23.4397 * i), g = Math.cos(Math.asin(u)), y = (Math.sin(-0.833 * i) - Math.sin(t * i) * u) / (Math.cos(t * i) * g);
  if (y < -1 || y > 1) return;
  const v = Math.acos(y) / i, b = (p) => (p - 24405875e-1) * 864e5;
  return { rise: b(c - v / 360), set: b(c + v / 360) };
}
function di(a) {
  const { capacity: t, efficiency: e } = a;
  let s = a.soc / 100 * t;
  const n = a.reserve / 100 * t, o = a.full / 100 * t, i = { carSun: 0, carTotal: 0, sunUntilEvening: 0, houseUntilEvening: 0 };
  let r = Math.ceil(a.now / (at / 4)) * (at / 4);
  const l = Rt(a.now), d = l + a.eveningHour * at, h = jt(l, 1) + a.morningHour * at;
  let c = !1, u = s >= o - 0.01;
  for (; r <= h; r += at / 4) {
    !i.socAtEvening && r >= d && a.now < d && (i.socAtEvening = s / t * 100);
    const g = new Date(r - 1).getHours(), y = r - 1 < jt(l, 1), v = y ? (a.sun[g] ?? 0) / 4 : 0, b = (a.house[g] ?? 0) / 4;
    r <= d && (i.sunUntilEvening += v, i.houseUntilEvening += b);
    const p = s / t * 100;
    let f = 0;
    a.car && y && (c && p <= a.car.stopSoc ? c = !1 : !c && p >= a.car.startSoc && v * 4 * 1e3 >= a.car.minSun && (c = !0), f = c ? a.car.watts / 1e3 / 4 : 0);
    const x = b + f, $ = Math.min(v, x), w = v - $, E = x - $;
    if (f > 0 && (i.carTotal += f, i.carSun += Math.min(f, Math.max(0, v - b))), w > 0)
      s = Math.min(t, s + w * e);
    else if (E > 0) {
      const T = Math.max(0, s - n) * e, S = Math.min(E, T);
      s -= S / e;
    }
    !u && s >= o - 0.01 && i.fullAt === void 0 && r < d && (i.fullAt = r), s >= o - 0.01 && (u = !0), r >= h && (i.socAtMorning = s / t * 100);
  }
  return i;
}
function ci(a, t, e = 8) {
  const s = t.length;
  if (s === 0) return [];
  if (s === 1) return [[a[0], t[0]]];
  const n = Array.from({ length: s - 1 }, (r, l) => (t[l + 1] - t[l]) / (a[l + 1] - a[l])), o = [n[0], ...Array.from({ length: s - 2 }, (r, l) => n[l] * n[l + 1] <= 0 ? 0 : 2 * n[l] * n[l + 1] / (n[l] + n[l + 1])), n[s - 2]], i = [];
  for (let r = 0; r < s - 1; r++) {
    const l = a[r + 1] - a[r];
    for (let d = 0; d < e; d++) {
      const h = d / e, c = 2 * h ** 3 - 3 * h ** 2 + 1, u = h ** 3 - 2 * h ** 2 + h, g = -2 * h ** 3 + 3 * h ** 2, y = h ** 3 - h ** 2;
      i.push([a[r] + h * l, c * t[r] + u * l * o[r] + g * t[r + 1] + y * l * o[r + 1]]);
    }
  }
  return i.push([a[s - 1], t[s - 1]]), i;
}
function hi(a, t, e, s) {
  const n = qs(t, e).map((o) => qe(a.get(o), 20)).filter((o) => o !== void 0);
  return n.length >= 3 ? Xe(n, s) : void 0;
}
const pi = 5 * 6e4, ui = 30 * 6e4, Se = 12, re = 2, ys = [
  "var(--ed-warning)",
  "color-mix(in srgb, var(--ed-warning) 60%, var(--ed-sun))",
  "color-mix(in srgb, var(--ed-warning) 25%, var(--ed-sun))",
  "var(--ed-sun)",
  "color-mix(in srgb, var(--ed-sun) 62%, white)"
], ws = ["7d", "30d"], oa = { "7d": 7, "30d": 30 }, gi = (a) => class extends a {
  constructor() {
    super(...arguments), this._sunWeatherBusy = !1;
  }
  // ----------------------------------------------------------------- state and history
  sunRange(t) {
    if (this._sunRange) return this._sunRange;
    try {
      const e = localStorage.getItem(rs);
      if (e && ws.includes(e)) return e;
    } catch {
    }
    return t.sunRange;
  }
  setSunRange(t) {
    this._sunRange = t, this._batScrub = {};
    try {
      localStorage.setItem(rs, t);
    } catch {
    }
  }
  /** The views of the history the open parts need: the popup and the detail both show the day. */
  sunNeeds() {
    return this._sunDetail || this._pop === "sun" ? ["sun:hist", "sun:five"] : [];
  }
  sunRequests(t, e, s) {
    const n = t.entities, o = (...l) => l.filter((d) => !!d), i = Rt(s);
    if (e === "sun:five")
      return [{ part: "power", ids: o(n.pv.power), start: jt(i, -10), end: s, period: "5minute", types: ["mean"] }];
    const r = jt(i, -(Math.max(30, t.num.forecast.learn_days) + t.num.forecast.learn_days + 1));
    return [
      { part: "energy", ids: o(n.pv.total_generation), start: r, end: s, period: "hour", types: ["change"] },
      { part: "power", ids: o(n.pv.power), start: r, end: s, period: "hour", types: ["mean", "max"] },
      { part: "house", ids: o(n.house.power), start: jt(i, -t.num.forecast.learn_days), end: s, period: "hour", types: ["mean"] },
      { part: "forecast", ids: o(n.forecast.energy_today), start: jt(i, -t.num.forecast.learn_days), end: s, period: "hour", types: ["mean"] }
    ];
  }
  loadSun() {
    const t = this._config;
    if (!(!t || !this.hass)) {
      for (const e of this.sunNeeds()) {
        const s = this._batData[e];
        s && (s.status === "loading" || Date.now() - s.at < pi) || this.fetchSun(t, e, s);
      }
      this._sunDetail && this._sunTab === "outlook" && this.loadWeather(t);
    }
  }
  async fetchSun(t, e, s) {
    const n = this.hass;
    if (!n) return;
    const o = Date.now();
    this._batData = { ...this._batData, [e]: { status: "loading", at: o, parts: s?.parts ?? {} } };
    try {
      const i = this.sunRequests(t, e, o), r = {};
      await Promise.all(i.map(async (l) => r[l.part] = await Ut(n, l.ids, l.start, l.end, l.period, l.types))), this._batData = { ...this._batData, [e]: { status: "ready", at: o, parts: r } };
    } catch {
      this._batData = { ...this._batData, [e]: { status: "error", at: o, parts: {} } };
    }
  }
  /** The daily forecast of the weather entity: the condition of each day; none when the entity is missing or the action is refused. */
  async loadWeather(t) {
    const e = t.entities.forecast.weather, s = this.hass;
    if (!e || !s || this._sunWeatherBusy || this._sunWeather && Date.now() - this._sunWeather.at < ui) return;
    this._sunWeatherBusy = !0;
    const n = Date.now();
    try {
      const i = (await s.callWS({
        type: "call_service",
        domain: "weather",
        service: "get_forecasts",
        service_data: { type: "daily" },
        target: { entity_id: e },
        return_response: !0
      }))?.response?.[e]?.forecast ?? [];
      this._sunWeather = { at: n, days: i.filter((r) => r.datetime).map((r) => ({ day: Rt(Date.parse(r.datetime)), condition: r.condition })) };
    } catch {
      this._sunWeather = { at: n, days: [] };
    } finally {
      this._sunWeatherBusy = !1;
    }
  }
  loadBattery() {
    super.loadBattery(), this.loadSun();
  }
  updated(t) {
    if (super.updated(t), t.has("_sunDetail") && this._sunDetail) {
      const e = this.renderRoot.querySelector(".bat-detail");
      e?.scrollIntoView({ block: "start" }), e?.focus({ preventScroll: !0 });
    }
  }
  openSunDetail() {
    this._sunDetail = !0, this._sunTab = "today", this._batScrub = {};
  }
  /** "Zpět" and "Hotovo" both return to the card; the popup the detail was opened from is closed too. */
  closeSunDetail() {
    this._sunDetail = !1, this._pop = void 0, this.updateComplete.then(() => this.scrollIntoView({ block: "nearest" }));
  }
  // ----------------------------------------------------------------- what the card knows about the day
  place() {
    const t = this.hass?.config;
    return typeof t?.latitude == "number" && typeof t.longitude == "number" ? { latitude: t.latitude, longitude: t.longitude } : void 0;
  }
  sunView(t) {
    const e = Date.now(), s = Rt(e), n = t.num.forecast, o = this._batData["sun:hist"], i = this._batData["sun:five"], r = t.entities;
    let l = /* @__PURE__ */ new Map(), d = new Array(24).fill(void 0), h = [];
    if (o && Object.keys(o.parts).length) {
      if (this._sunCache?.entry !== o) {
        const R = r.pv.total_generation ? o.parts.energy?.[r.pv.total_generation] : void 0;
        let D = na(R, "change");
        D.size || (D = na(r.pv.power ? o.parts.power?.[r.pv.power] : void 0, "mean"));
        const U = na(r.house.power ? o.parts.house?.[r.house.power] : void 0, "mean"), ft = Array.from({ length: 24 }, (ct, Ht) => {
          const ne = [...U.entries()].filter(([Kt]) => Kt < s).map(([, Kt]) => Kt[Ht]).filter((Kt) => Kt !== void 0);
          return ne.length >= 3 ? fs(ne) : void 0;
        }), mt = ((r.forecast.energy_today ? o.parts.forecast?.[r.forecast.energy_today] : void 0) ?? []).filter((ct) => typeof ct.mean == "number" && new Date(ct.start).getHours() === 8).map((ct) => ({ day: Rt(ct.start), forecast: ct.mean, actual: qe(D.get(Rt(ct.start)), 20) })).filter((ct) => ct.actual !== void 0 && ct.day < s);
        this._sunCache = { entry: o, days: D, houseCurve: ft, pairs: mt };
      }
      l = this._sunCache.days, d = this._sunCache.houseCurve, h = this._sunCache.pairs;
    }
    const c = ti(l, s, n.learn_days, n.possible_percentile), u = r.pv.power ? i?.parts.power?.[r.pv.power] : void 0;
    let g = l.get(s);
    if (u?.length) {
      const R = new Array(24).fill(void 0);
      for (const D of u) {
        if (D.start < s || typeof D.mean != "number") continue;
        const U = new Date(D.start).getHours();
        R[U] = (R[U] ?? 0) + Math.max(0, D.mean) / 1e3 / Se;
      }
      g = R;
    }
    const v = Qt(this.hass, t.entities.daily.pv_generation) ?? (g && g.some((R) => R !== void 0) ? g.reduce((R, D) => R + (D ?? 0), 0) : void 0), b = Qt(this.hass, r.forecast.energy_today), p = new Date(e), f = p.getHours() + p.getMinutes() / 60, x = c.curve.some((R) => R !== void 0) ? c.curve.reduce((R, D, U) => R + (D ?? 0) * ot(f - U, 0, 1), 0) : void 0, $ = oi(h) ?? n.typical_deviation / 100;
    let w;
    if (u?.length) {
      let R = 0, D = 0;
      for (const U of u)
        U.start < e - at || U.start >= e || typeof U.mean != "number" || (R += Math.max(0, U.mean) / 1e3 / Se, D += (c.curve[new Date(U.start).getHours()] ?? 0) / Se);
      w = { actual: R, possible: D };
    }
    const E = ni(v, b, c.curve, e, $, w), T = E ? Math.max(0, E.value - (v ?? 0)) : 0, S = si(g, E ? T : 0, c.curve, e);
    if (!E) for (let R = new Date(e).getHours(); R < 24; R++) S[R] = void 0;
    const A = this.place(), j = A ? ze(s, A.latitude, A.longitude) : void 0, M = t.num.flows.idle_threshold, L = (u ?? []).filter((R) => R.start >= s && typeof R.mean == "number"), z = L.filter((R) => R.mean >= M), k = z.length ? z[0].start : void 0, N = L.reduce((R, D) => !R || D.mean > R.mean ? D : R, void 0);
    let tt;
    if (j) {
      const R = [];
      for (const St of [...new Set((u ?? []).map((mt) => Rt(mt.start)))].filter((mt) => mt < s)) {
        const mt = (u ?? []).filter((Ht) => Rt(Ht.start) === St && Ht.mean >= M).pop(), ct = A ? ze(St, A.latitude, A.longitude) : void 0;
        mt && ct && R.push(ct.set - (mt.start + 5 * 6e4));
      }
      const D = R.length >= 3 ? fs(R) : 0, U = z.length ? z[z.length - 1].start + 5 * 6e4 : void 0;
      tt = e > j.set && (U === void 0 || e - U > 15 * 6e4) && U !== void 0 ? { at: U, over: !0 } : { at: j.set - D, over: !1 };
    }
    return {
      now: e,
      today: s,
      ready: !!o && o.status !== "loading" || !!o?.parts && Object.keys(o.parts).length > 0,
      days: l,
      learned: c,
      done: v,
      possibleSoFar: x,
      forecastToday: b,
      deviation: $,
      pairs: h,
      estimate: E,
      hours: S,
      rise: j?.rise,
      set: j?.set,
      started: k,
      ends: tt,
      fiveRows: u,
      peak: N ? { kw: N.mean / 1e3, at: N.start } : void 0,
      houseCurve: d
    };
  }
  /** The house by hour (the median of the recent days) kept in the cache of the view. */
  sunHouseCurve() {
    return this._sunCache?.houseCurve ?? [];
  }
  // ----------------------------------------------------------------- shared pieces
  /** The small ⓘ and the bubble it opens over the card: the shared ⓘ of the kit (`<ed-info>`); a hint never takes room in a panel. */
  hint(t) {
    return m`<ed-info label=${this.t.sun.info} text=${t}></ed-info>`;
  }
  /** A ring with the number centred in it and the unit under the number: the shared ring of the kit (`<ed-ring>`). */
  ring(t, e, s, n, o, i) {
    return m`<ed-ring fraction=${t} size=${e} stroke=${s} num=${n} unit=${o} label=${i}></ed-ring>`;
  }
  /** The one panel "Dnes zatím" with the ring, the same in the popup and in the detail. */
  renderSoFar(t) {
    const e = this.t.sun, s = t.estimate, n = s && t.done !== void 0 && s.value > 0 ? Math.min(100, Math.round(t.done / s.value * 100)) : void 0, o = t.done !== void 0 && t.possibleSoFar !== void 0 && t.possibleSoFar >= 0.3 ? Math.round(t.done / t.possibleSoFar * 100) : void 0;
    return m`<div class="sun-sofar">
        <div class="text"><span class="sub">${e.soFar}</span><span class="val">${t.done === void 0 ? C : `${nt(t.done)} kWh`}</span><span class="sub">${s ? e.ofEstimate(nt(s.value)) : C}</span>${o === void 0 ? _ : m`<span class="sub">${e.ofPossibleSoFar(W(o))}</span>`}</div>
        ${n === void 0 ? _ : this.ring(n / 100, 40, 6, String(n), "", e.ringLabel(W(n)))}
      </div>`;
  }
  /** Where the sun goes now: the bar and the legend of the sinks (house, car, boiler, battery, grid). */
  renderSunFlow(t, e, s) {
    const n = this.t, o = e.num.flows.idle_threshold, i = ye.map((l) => ({ sink: l, watts: t.flows.filter((d) => d.from === "sun" && d.to === l).reduce((d, h) => d + h.watts, 0) })).filter((l) => Q(l.watts, o));
    if (!i.length) return m`<p class="bat-sub">${t.sun === void 0 ? C : n.sun.flowNone}</p>`;
    const r = "kW";
    return m`<div class="mix-bar sun-bar ${s ? "large" : ""}" role="img" aria-label=${i.map((l) => `${n.tile[l.sink]} ${rt(l.watts, r)}`).join(", ")}>${i.map((l) => m`<div style="flex:${l.watts.toFixed(0)} 1 0;background:var(${ue[l.sink]})"></div>`)}</div>
        ${s ? m`<div class="sun-legend" role="group" aria-label=${n.sun.flowTitle}>${i.map((l) => m`<span><span class="name"><i style="background:var(${ue[l.sink]})"></i>${n.tile[l.sink]}</span><b>${rt(l.watts, r)}</b></span>`)}</div>` : _}`;
  }
  /** The condition of the weather entity as a group of the card's texts ("partly", "rain" …). */
  weatherGroup(t) {
    if (t) {
      if (t === "sunny" || t === "clear-night") return "clear";
      if (t === "partlycloudy") return "partly";
      if (t === "cloudy") return "cloudy";
      if (t === "rainy" || t === "pouring") return "rain";
      if (t === "snowy" || t === "snowy-rainy" || t === "hail") return "snow";
      if (t === "fog") return "fog";
      if (t === "lightning" || t === "lightning-rainy") return "storm";
      if (t === "windy" || t === "windy-variant") return "wind";
    }
  }
  weatherNow(t) {
    const e = t.entities.forecast.weather, s = this.weatherGroup(e ? pt(this.hass, e)?.state : void 0);
    return s ? this.t.sun.weather[s] : void 0;
  }
  // ----------------------------------------------------------------- popup
  renderSunPopup(t, e, s, n) {
    const o = this.t, i = this.sunView(e), r = Q(s.sun, e.num.flows.idle_threshold), l = this.weatherNow(e), d = r ? l ? o.sun.producingWith(l) : o.sun.producing : s.sun === void 0 ? C : o.idle.sun;
    return m`<ed-sheet open .heading=${t.name} .sub=${d} .closeLabel=${o.close} @hdk-close=${() => this._pop = void 0}><div class="pop bat-pop sun-pop">
        <div class="pop-level">
          <div class="pop-level-row"><span class="pop-label">${o.sun.powerNow}</span><span class="pop-big">${s.sun === void 0 ? C : rt(s.sun, n === "W" && s.sun >= e.num.flows.kw_from ? "kW" : n)}</span></div>
          ${r ? this.renderSunFlow(s, e, !1) : _}
        </div>
        ${this.renderSoFar(i)}
        <div class="pop-rows">
          <div class="pop-row"><span>${o.sun.started}</span><b>${i.started === void 0 ? C : st(i.started)}</b></div>
          <div class="pop-row"><span>${i.ends?.over ? o.sun.ended : o.sun.ends}</span><b>${i.ends === void 0 ? C : st(i.ends.at)}</b></div>
        </div>
        <button type="button" class="bat-open" @click=${() => this.openSunDetail()}><span>${o.sun.open}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"></path></svg></button>
      </div></ed-sheet>`;
  }
  // ----------------------------------------------------------------- the detail
  renderSunDetail(t, e) {
    const s = this.t, n = ["today", "hist", "outlook"].map((i) => ({ value: i, label: s.sun.tabs[i] })), o = this.sunView(t);
    return m`<section class="bat-detail sun-detail" role="dialog" aria-modal="true" aria-label=${s.sun.detailLabel} tabindex="-1">
        <div class="bat-nav">
          <button type="button" class="bat-link" @click=${() => this.closeSunDetail()}>‹ ${s.sun.back}</button>
          <h2>${s.sun.title}</h2>
          <button type="button" class="bat-link end" @click=${() => this.closeSunDetail()}>${s.sun.done}</button>
        </div>
        <ed-segmented .options=${n} .value=${this._sunTab} label=${s.sun.tabsLabel} @hdk-select=${(i) => {
      this._sunTab = i.detail.value, this._batScrub = {};
    }}></ed-segmented>
        ${this._sunTab === "today" ? this.renderSunToday(t, e, o) : this._sunTab === "hist" ? this.renderSunHistory(t, o) : this.renderSunOutlook(t, o)}
      </section>`;
  }
  // ----------------------------------------------------------------- Dnes
  /** Clock hour of a time as a fraction (7:30 = 7.5). */
  hourOf(t) {
    const e = new Date(t);
    return e.getHours() + e.getMinutes() / 60;
  }
  /** The chart of the power today: the production, the learned "possible" curve and the band of the forecast. */
  todayChart(t, e) {
    if (!t.entities.pv.power || !e.fiveRows?.some((D) => D.start >= e.today)) return;
    const n = this.t.sun, o = e.rise !== void 0 ? ot(Math.floor(this.hourOf(e.rise) - 0.5), 0, 22) : 6, i = e.set !== void 0 ? ot(Math.ceil(this.hourOf(e.set) + 0.5), o + 2, 24) : 18, r = (i - o) * Se, l = e.today + o * at, d = e.today + i * at, h = (D) => I(re + D / (r - 1) * (Z - re)), c = Lt(e.fiveRows, "mean", l, d, r).map((D) => D === void 0 ? void 0 : D / 1e3), u = (D) => o + (D + 0.5) / Se, g = Math.floor((e.now - l) / (d - l) * r), y = V(this.hass, t.entities.pv.power);
    y !== void 0 && c.some((D) => D !== void 0) && g >= 0 && g < r && (c[g] = Math.max(0, y) / 1e3);
    const v = (D, U) => {
      const ft = U - 0.5, St = Math.floor(ft), mt = D[St], ct = D[St + 1];
      if (mt === void 0 && ct === void 0) return;
      const Ht = ft - St;
      return (mt ?? 0) * (1 - Ht) + (ct ?? 0) * Ht;
    }, b = e.learned.curve.some((D) => D !== void 0), p = Array.from({ length: r }, (D, U) => b ? v(e.learned.curve, u(U)) : void 0), f = e.estimate, x = f ? Math.max(0, f.value - (e.done ?? 0)) : 0, $ = f && x > 0 ? (f.low - (e.done ?? 0)) / x : 1, w = f && x > 0 ? (f.high - (e.done ?? 0)) / x : 1, E = (D) => D >= g, T = Array.from({ length: r }, (D, U) => f && E(U) ? v(e.hours.map((ft, St) => St >= new Date(e.now).getHours() ? ft : void 0), u(U)) : void 0), S = T.map((D) => D === void 0 ? void 0 : D * $), A = T.map((D, U) => D === void 0 ? void 0 : Math.min(D * w, Math.max(D, p[U] ?? 1 / 0))), j = Math.max(1, ...c.map((D) => D ?? 0), ...p.map((D) => D ?? 0), ...A.map((D) => D ?? 0)), M = { start: l, end: d, x0: re, x1: Z }, L = 150, z = Ys(j, Math.round((L - 12) / Ks(Ca(M)))), k = Math.ceil(j / z) * z, N = (D) => I(L - ot(D, 0, k) / k * (L - 12)), tt = (D) => rt(D * 1e3, "kW"), R = Array.from({ length: Math.round(k / z) }, (D, U) => (U + 1) * z);
    return {
      id: "sun-today",
      h: 170,
      n: r,
      x: h,
      fade: 0,
      start: ot(g / (r - 1) * 100, 0, 100),
      grid: [{ y: L, strong: !0 }, ...R.map((D) => ({ y: N(D) }))],
      labels: [...R.map((D) => ({ y: N(D), text: O(D, D % 1 ? 1 : 0) })), { y: L, text: "0" }],
      body: K`<defs><linearGradient id="sun-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--ed-sun)" stop-opacity="0.28"></stop><stop offset="1" style="stop-color:var(--ed-sun)" stop-opacity="0"></stop></linearGradient></defs>
          <path d=${Gs(S, A, h, N)} style="fill:var(--ed-sun);fill-opacity:0.24"></path>
          <path d=${ge(p, h, N)} fill="none" style="stroke:var(--ed-secondary)" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="0.1 6"></path>
          <path d=${Ye(c, h, N, L)} fill="url(#sun-area)"></path>
          <path d=${ge(c, h, N)} fill="none" style="stroke:var(--ed-sun)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>`,
      dot: (D) => c[D] === void 0 ? void 0 : { y: N(c[D]), color: "var(--ed-sun)" },
      read: (D) => {
        const U = st(l + (D + 0.5) * ((d - l) / r)), ft = [c[D] !== void 0 ? tt(c[D]) : T[D] !== void 0 ? `${n.chartLegend.forecast.toLowerCase()} ≈ ${tt(T[D])}` : C];
        return p[D] !== void 0 && ft.push(`${n.possibleShort} ${tt(p[D])}`), `${U} · ${ft.join(" · ")}`;
      },
      time: M,
      from: st(l),
      to: st(d),
      legend: m`<div class="bat-legend wrap"><span><i class="bar" style="background:var(--ed-sun)"></i>${n.chartLegend.production}</span><span><i class="dots" aria-hidden="true"></i>${n.chartLegend.possible}</span><span><i class="swatch" style="background:var(--ed-sun);opacity:.3"></i>${n.chartLegend.forecast}</span></div>`
    };
  }
  /** The kWh the sun gave today to the house, the car, the boiler, the battery and the grid (an estimate from the totals of the day). */
  whereToday(t) {
    const e = this.today(t);
    if (e.pv === void 0 || e.bchg === void 0 || e.gout === void 0 || e.gin === void 0 || e.bdis === void 0) return;
    const s = Math.max(0, e.pv + e.gin + e.bdis - e.gout - e.bchg), n = Math.max(0, e.pv - e.bchg - e.gout), o = e.car ?? 0, i = e.boil ?? 0, r = Math.max(0, s - o - i), l = s > 0 ? Math.min(1, n / s) : 0;
    return [
      { key: "house", kwh: r * l },
      { key: "car", kwh: o * l },
      { key: "boil", kwh: i * l },
      { key: "batIn", kwh: e.bchg },
      { key: "gridOut", kwh: e.gout }
    ].filter((d) => d.kwh > 5e-3);
  }
  renderSunToday(t, e, s) {
    const n = this.t, o = "kW", i = this.todayChart(t, s), r = this.whereToday(t), l = r?.reduce((h, c) => h + c.kwh, 0) ?? 0, d = e.sun === void 0 ? C : rt(e.sun, o);
    return m`<div class="bat-card">
          <span class="bat-cap">${n.sun.powerNow}</span>
          <span class="bat-huge">${d}</span>
          ${Q(e.sun, t.num.flows.idle_threshold) ? this.renderSunFlow(e, t, !0) : _}
        </div>
        <div class="bat-card rel">
          <div class="bat-card-bar"><span class="sun-title">${n.sun.chartTitle}</span><span class="sun-unit">${n.sun.chartUnit}${this.hint(n.sun.hints.chart)}</span></div>
          ${this.renderChartOrEmpty("sun:five", 170, i)}
        </div>
        <div class="bat-kpis">
          <div class="bat-kpi sun-kpi-ring">${this.renderSoFar(s)}</div>
          <div class="bat-kpi"><span class="sub">${n.sun.peakToday}</span><span class="val">${s.peak ? rt(s.peak.kw * 1e3, o) : C}</span><span class="sub">${s.peak ? n.sun.at(st(s.peak.at)) : ""}</span></div>
          <div class="bat-kpi"><span class="sub">${n.sun.startedLong}</span><span class="val">${s.started === void 0 ? C : st(s.started)}</span><span class="sub">${s.rise === void 0 ? "" : n.sun.sunrise(st(s.rise))}</span></div>
          <div class="bat-kpi"><span class="sub">${s.ends?.over ? n.sun.ended : n.sun.ends}</span><span class="val">${s.ends === void 0 ? C : st(s.ends.at)}</span><span class="sub">${s.set === void 0 ? "" : n.sun.sunset(st(s.set))}</span></div>
        </div>
        ${r ? m`<div class="bat-card rel">
              <div class="bat-card-bar"><span class="bat-cap">${n.sun.whereTitle}</span>${this.hint(n.sun.hints.where)}</div>
              <div class="mix-bar sun-bar large" aria-hidden="true">${r.map((h) => m`<div style="flex:${h.kwh.toFixed(3)} 1 0;background:var(${ue[h.key]})"></div>`)}</div>
              <div class="sun-legend" role="group" aria-label=${n.sun.whereTitle}>${r.map((h) => m`<span><span class="name"><i style="background:var(${ue[h.key]})"></i>${n.tile[h.key]}</span><b>${nt(h.kwh)}</b></span>`)}</div>
              <span class="bat-sub">${l > 0 ? n.sun.whereUnit : C}</span>
            </div>` : _}`;
  }
  // ----------------------------------------------------------------- Historie
  renderSunRange(t) {
    const e = this.t.sun.hist, s = ws.map((n) => ({ value: n, label: e.ranges[n] }));
    return m`<ed-segmented .options=${s} .value=${this.sunRange(t)} label=${e.rangeLabel} @hdk-select=${(n) => this.setSunRange(n.detail.value)}></ed-segmented>`;
  }
  /** The complete days of a range, oldest first (today is not in it: a day that is not over would lower every figure). */
  rangeDays(t, e, s = 0) {
    const n = oa[e];
    return Array.from({ length: n }, (o, i) => jt(t.today, -(n - i) - s));
  }
  /** The production by day of the range: the totals, the blocks of the day and what was possible. */
  histData(t, e, s) {
    const n = t.num.forecast;
    return this.rangeDays(e, s).map((i) => {
      const r = e.days.get(i), l = qe(r, 20);
      return { day: i, hours: r, total: l, blocks: l === void 0 ? void 0 : li(r), possible: hi(e.days, i, n.learn_days, n.possible_percentile) };
    });
  }
  histChart(t, e, s) {
    const n = this.t.sun.hist, o = this.histData(t, e, s);
    if (!o.some((b) => b.total !== void 0)) return;
    const i = o.length, r = (Z - re) / i, l = (b) => I(re + b * r + r / 2), d = Math.max(1, ...o.map((b) => Math.max(b.total ?? 0, b.possible ?? 0))), h = we(d), c = 150, u = (b) => I(c - ot(b, 0, h) / h * (c - 14)), g = this._sunMode === "parts";
    let y;
    if (g) {
      const b = o.map((S, A) => l(A)), p = o.map((S) => S.blocks), f = p.map((S, A) => S ? A : -1).filter((S) => S >= 0), x = f.map((S) => p[S].reduce((A, j) => [...A, A[A.length - 1] + j], [0])), $ = Array.from({ length: 6 }, (S, A) => ci(f.map((j) => b[j]), x.map((j) => u(j[A])))), w = (S) => S.map(([A, j]) => `${I(A)},${I(j)}`).join(" "), E = o.map((S) => S.possible), T = E.some((S) => S !== void 0) ? Ye(E, l, u, c) : "";
      y = K`<path d=${T} style="fill:var(--ed-tile)"></path>
          ${[0, 1, 2, 3, 4].map((S) => K`<polygon points=${`${w($[S + 1])} ${w([...$[S]].reverse())}`} style="fill:${ys[S]}"></polygon>`)}
          ${[1, 2, 3, 4].map((S) => K`<polyline points=${w($[S])} fill="none" stroke="#fff" stroke-opacity="0.38" stroke-width="1"></polyline>`)}`;
    } else {
      const b = Math.min(s === "7d" ? 26 : 7, r - 3);
      y = K`${o.map((p, f) => K`
          ${p.possible === void 0 ? _ : K`<rect x=${I(l(f) - b / 2)} y=${u(p.possible)} width=${b} height=${I(c - u(p.possible))} rx=${s === "7d" ? 5 : 2} style="fill:var(--ed-tile)"></rect>`}
          ${p.total === void 0 ? _ : K`<rect x=${I(l(f) - b / 2)} y=${u(p.total)} width=${b} height=${I(Math.max(1, c - u(p.total)))} rx=${s === "7d" ? 5 : 2} style="fill:var(--ed-sun)"></rect>`}
          ${p.total !== void 0 && s === "7d" ? K`<text x=${l(f)} y=${u(p.total) - 5} text-anchor="middle" style="fill:var(--ed-text)" font-size="11" font-weight="600">${q(p.total, 1)}</text>` : _}`)}`;
    }
    const v = g ? m`<div class="sun-blocks" role="group">${n.blocks.map((b, p) => m`<span><i style="background:${ys[p]}"></i><span>${b}</span></span>`)}</div>` : m`<div class="bat-legend sun-legend-row"><span><i class="dot" style="background:var(--ed-sun)"></i>${n.production}</span><span><i class="dot" style="background:var(--ed-tile)"></i>${n.possible}</span></div>`;
    return {
      id: `sun-hist-${g ? "parts" : "total"}`,
      h: 170,
      n: i,
      x: l,
      fade: 0,
      grid: [{ y: c, strong: !0 }, { y: u(h / 2) }, { y: u(h) }],
      labels: [{ y: u(h), text: O(h) }, { y: u(h / 2), text: O(h / 2, h / 2 % 1 ? 1 : 0) }, { y: c, text: "0" }],
      time: { start: o[0].day, end: o[i - 1].day + Pt, x0: re, x1: Z, slot: Pt },
      valueNum: (b) => (c - b) / (c - 14) * h,
      valueAt: (b) => O((c - b) / (c - 14) * h, (c - b) / (c - 14) * h % 1 ? 1 : 0),
      body: y,
      dot: (b) => o[b].total === void 0 ? void 0 : { y: u(o[b].total), color: "var(--ed-sun)" },
      read: (b) => {
        const p = o[b], f = Te(p.day);
        if (p.total === void 0) return `${f} · ${C}`;
        if (g && p.blocks) {
          const x = p.blocks.indexOf(Math.max(...p.blocks));
          return `${f} · ${q(p.total, 1)} kWh · ${n.mostIn(n.blocks[x])}`;
        }
        return `${f} · ${q(p.total, 1)} kWh${p.possible ? ` · ${n.ofPossible(W(Math.round(p.total / p.possible * 100)))}` : ""}`;
      },
      from: "",
      to: "",
      legend: v
    };
  }
  /** A half ring: the share of the production in the morning (east) and in the afternoon (west). */
  eastWest(t) {
    const e = this.t.sun.hist, s = 46, n = (r, l, d) => {
      const h = (c) => `${I(70 + s * Math.cos(c * Math.PI / 180))},${I(64 - s * Math.sin(c * Math.PI / 180))}`;
      return K`<path d="M${h(r)} A${s},${s} 0 0 1 ${h(l)}" fill="none" style="stroke:${d}" stroke-width="10"></path>`;
    }, o = 180 - 180 * t, i = Math.round(t * 100);
    return m`<svg viewBox="0 0 140 78" class="sun-half" role="img" aria-label=${e.eastWestLabel(W(i), W(100 - i))}>${n(180, o + 1.5, "var(--ed-warning)")}${n(o - 1.5, 0, "var(--ed-sun)")}</svg>
        <div class="sun-half-text"><span style="color:color-mix(in srgb, var(--ed-warning) 45%, var(--ed-text))">${W(i)}</span><span style="color:color-mix(in srgb, var(--ed-sun) 45%, var(--ed-text))">${W(100 - i)}</span></div>`;
  }
  renderSunHistory(t, e) {
    const s = this.t.sun, n = t.num.forecast, o = this.sunRange(t), i = this.histData(t, e, o), r = i.filter((k) => k.total !== void 0), l = !e.ready, d = r.reduce((k, N) => k + N.total, 0);
    i.reduce((k, N) => k + (N.possible ?? 0), 0);
    const h = r.filter((k) => k.possible !== void 0), c = h.length ? Math.round(h.reduce((k, N) => k + N.total, 0) / h.reduce((k, N) => k + N.possible, 0) * 100) : void 0, u = this.histChart(t, e, o), g = ["total", "parts"].map((k) => ({ value: k, label: s.hist.modes[k] })), y = r.reduce((k, N) => !k || N.total > k.total ? N : k, void 0), v = r.reduce((k, N) => !k || N.total < k.total ? N : k, void 0), b = (k) => s.hist.dayOfPossible(Te(k.day), k.possible ? W(Math.round(k.total / k.possible * 100)) : C), p = t.entities, f = p.pv.power && this._batData["sun:hist"]?.parts.power?.[p.pv.power] || [], x = i[0]?.day ?? e.today, $ = f.filter((k) => k.start >= x && k.start < e.today && typeof k.max == "number").reduce((k, N) => !k || N.max > k.max ? N : k, void 0), w = (k) => {
      const N = k.map((tt) => tt.hours ? tt.hours.filter((R) => (R ?? 0) >= 0.05).length : void 0).filter((tt) => tt !== void 0);
      return N.length ? N.reduce((tt, R) => tt + R, 0) / N.length : void 0;
    }, E = w(i), T = w(this.rangeDays(e, o, oa[o]).map((k) => ({ hours: e.days.get(k) }))), S = e.rise !== void 0 && e.set !== void 0 ? this.hourOf((e.rise + e.set) / 2) : 12;
    let A = 0, j = 0;
    for (const k of r) k.hours?.forEach((N, tt) => {
      N && (tt + 0.5 < S ? A += N : j += N);
    });
    const M = A + j > 0 ? A / (A + j) : void 0, L = r.filter((k) => k.total > n.good_day).length, z = e.pairs.slice(-7);
    return m`${this.renderSunRange(t)}
        <div class="bat-card">
          <span class="bat-cap">${s.hist.last(oa[o])}</span>
          <span class="bat-huge sun-huge">${r.length ? `${q(d, 1)} kWh` : C}</span>
          <span class="bat-sub">${r.length ? Ct([...c === void 0 ? [] : [m`<b class="sun-yellow">${s.hist.ofPossible(W(c))}</b>`], s.hist.average(`${q(d / r.length, 1)} kWh`)]) : C}</span>
        </div>
        <div class="bat-card">
          <div class="bat-card-bar sun-mode"><span class="sun-title">${s.hist.chartTitle}</span>
            <ed-segmented compact .options=${g} .value=${this._sunMode} label=${s.hist.modeLabel} @hdk-select=${(k) => {
      this._sunMode = k.detail.value;
    }}></ed-segmented>
          </div>
          ${this.renderChartOrEmpty("sun:hist", 170, u)}
        </div>
        <div class="bat-kpis">
          <div class="bat-kpi"><span class="sub">${s.hist.best}</span><span class="val">${y ? `${q(y.total, 1)} kWh` : C}</span><span class="sub">${y ? It(b(y)) : ""}</span></div>
          <div class="bat-kpi"><span class="sub">${s.hist.worst}</span><span class="val">${v ? `${q(v.total, 1)} kWh` : C}</span><span class="sub">${v ? It(b(v)) : ""}</span></div>
          <div class="bat-kpi"><span class="sub">${s.hist.peak}</span><span class="val">${$ ? rt($.max, "kW") : C}</span><span class="sub">${$ ? `${Te($.start)} ${s.at(st($.start))}` : ""}</span></div>
          <div class="bat-kpi"><span class="sub">${s.hist.length}</span><span class="val">${E === void 0 ? C : s.hist.lengthValue(q(E, 1))}</span><span class="sub">${T === void 0 ? "" : (o === "7d" ? s.hist.before7 : s.hist.before30)(q(T, 1))}</span></div>
        </div>
        <div class="sun-two">
          <div class="bat-card"><span class="bat-cap">${s.hist.eastWest}</span>${M === void 0 ? m`<span class="bat-sub">${C}</span>` : this.eastWest(M)}</div>
          <div class="bat-card"><span class="bat-cap">${s.hist.goodDays}</span><span class="val big">${r.length ? s.hist.goodOf(L, r.length) : C}</span><span class="bat-sub">${s.hist.over(O(n.good_day))}</span>
            <div class="sun-dots" aria-hidden="true">${r.map((k) => m`<i class=${k.total > n.good_day ? "on" : ""}></i>`)}</div></div>
        </div>
        ${z.length >= 3 ? this.renderAccuracy(z, e) : _}`;
  }
  renderAccuracy(t, e) {
    const s = this.t.sun, n = we(Math.max(...t.flatMap((d) => [d.forecast, d.actual]))), o = 310, i = 60, r = 14, l = o / t.length;
    return m`<div class="bat-card rel">
        <div class="bat-card-bar"><span class="bat-cap">${s.hist.accuracyTitle}</span>${this.hint(s.hints.acc)}</div>
        <div class="sun-acc"><b>±${W(Math.round(e.deviation * 100))}</b><span class="bat-sub">${s.hist.accuracyAverage(e.pairs.length)}</span></div>
        <svg viewBox="0 0 ${o + Gt} 80" class="sun-pairs" role="img" aria-label=${s.hist.accuracyLabel}>
          ${Array.from({ length: t.length + 1 }, (d, h) => K`<line x1=${I(h * l)} y1="0" x2=${I(h * l)} y2=${i} class="grid"></line>`)}
          <line x1="0" y1=${i - 25} x2=${o} y2=${i - 25} class="grid"></line>
          <line x1="0" y1=${i - 50} x2=${o} y2=${i - 50} class="grid"></line>
          <text x=${o + 5} y=${i - 46} style="fill:var(--ed-secondary)" font-size="12">${O(n)} kWh</text>
          <text x=${o + 5} y=${i - 21} style="fill:var(--ed-secondary)" font-size="12">${O(n / 2, n / 2 % 1 ? 1 : 0)}</text>
          <text x=${o + 5} y=${i + 4} style="fill:var(--ed-secondary)" font-size="12">0</text>
          <line x1="0" y1=${i} x2=${o} y2=${i} class="axis"></line>
          ${t.map((d, h) => {
      const c = h * l + (l - 2 * r - 2) / 2, u = (g) => I(g / n * 50);
      return K`<rect x=${I(c)} y=${I(i - u(d.forecast))} width=${r} height=${u(d.forecast)} rx="3" style="fill:var(--ed-off)"></rect>
              <rect x=${I(c + r + 2)} y=${I(i - u(d.actual))} width=${r} height=${u(d.actual)} rx="3" style="fill:var(--ed-sun)"></rect>
              <text x=${I(c + r + 1)} y="76" text-anchor="middle" style="fill:var(--ed-secondary)" font-size="11">${new Intl.DateTimeFormat(this._i18n.locale, { weekday: "short" }).format(d.day)}</text>`;
    })}
        </svg>
        <div class="bat-legend"><span><i class="dot" style="background:var(--ed-off)"></i>${s.hist.forecast}</span><span><i class="dot" style="background:var(--ed-sun)"></i>${s.hist.actual}</span></div>
      </div>`;
  }
  // ----------------------------------------------------------------- Výhled
  renderSunOutlook(t, e) {
    const s = this.t.sun, n = s.outlook, o = t.num.forecast, i = t.entities, r = e.estimate, l = o.good_power / 1e3, d = `${q(o.good_power / 1e3, o.good_power % 1e3 ? 1 : 0)} kW`, h = r && e.done !== void 0 && r.value > 0 ? Math.min(100, Math.round(e.done / r.value * 100)) : void 0, c = r ? { low: 1, medium: 2, high: 3 }[r.certainty] : 0, u = [i.forecast.energy_today, i.forecast.energy_tomorrow, i.forecast.energy_day_2, i.forecast.energy_day_3, i.forecast.energy_day_4], g = this._sunWeather?.days ?? [], y = u.map((M, L) => {
      const z = jt(e.today, L), k = L === 0 ? r?.value : Qt(this.hass, M), N = L === 0 ? e.hours : k === void 0 ? void 0 : ai(k, e.learned.curve), tt = L === 0 ? this.weatherGroup(i.forecast.weather ? pt(this.hass, i.forecast.weather)?.state : void 0) : this.weatherGroup(g.find((R) => R.day === z)?.condition);
      return { i: L, day: z, kwh: k, hours: N, condition: tt };
    }).filter((M) => M.kwh !== void 0 || M.i === 0), v = y.filter((M) => M.kwh !== void 0), b = (M) => M ? ii(M, o.strip_from, o.strip_to, l) : void 0, p = v.filter((M) => M.i > 0 || v.length === 1).reduce((M, L) => !M || L.kwh > M.kwh ? L : M, void 0), f = p ? b(p.hours) : void 0, x = this.place(), $ = x ? ze(e.today, x.latitude, x.longitude) : void 0, w = x ? ze(jt(e.today, 1), x.latitude, x.longitude) : void 0, E = $ ? Math.round(($.set - $.rise) / 6e4) : void 0, T = $ && w ? Math.round((w.set - w.rise - ($.set - $.rise)) / 6e4) : void 0, S = this.evening(t, e), A = Array.from({ length: o.strip_to - o.strip_from + 1 }, (M, L) => o.strip_from + L), j = new Date(e.now).getHours();
    return m`<div class="bat-card rel">
          <div class="sun-hero">
            <div class="text">
              <span class="bat-cap">${n.heroTitle}</span>
              <span class="sun-est"><span class="approx">≈</span> ${r ? `${nt(r.value)} kWh` : C}</span>
              <span class="bat-sub">${r ? n.between(nt(r.low), nt(r.high)) : ""}</span>
              ${r ? m`<span class="sun-conf"><span class="level" aria-hidden="true">${[1, 2, 3].map((M) => m`<i class=${M <= c ? "on" : ""}></i>`)}</span><b>${n.certainty[r.certainty]}</b>${this.hint(s.hints.conf)}</span>` : _}
            </div>
            ${h === void 0 ? _ : this.ring(h / 100, 76, 8, String(h), "", s.ringLabel(W(h)))}
          </div>
        </div>
        ${y.length > 1 ? m`<div class="bat-card rel">
              <div class="bat-card-bar"><span class="bat-cap">${n.fiveTitle}</span>${this.hint(s.hints.five(d))}</div>
              <div class="sun-five">
                <div class="sun-five-head"><span class="day"></span><span class="strip">${A.map((M) => m`<span>${M % 3 === 0 ? M : ""}</span>`)}</span><span class="end">kWh</span></div>
                ${y.map((M) => {
      const L = b(M.hours);
      return m`<div class="sun-five-row">
                    <span class="day"><b>${M.i === 0 ? n.today : pe(M.day)}</b><span>${M.condition ? s.weather[M.condition] : ""}</span></span>
                    <span class="strip" aria-hidden="true">${A.map((z) => {
        const k = M.hours?.[z], N = k === void 0 ? "none" : k >= l ? "strong" : k >= l * 0.35 ? "mid" : k >= l * 0.075 ? "faint" : "none";
        return m`<i class="${N} ${M.i === 0 && z === j ? "now" : ""}"></i>`;
      })}</span>
                    <span class="end"><b>${M.kwh === void 0 ? C : `${M.i ? "≈ " : ""}${nt(M.kwh)}`}</b><span class=${L ? "" : "off"}>${M.kwh === void 0 ? "" : L ? n.window(L[0], L[1]) : n.below(d)}</span></span>
                  </div>`;
    })}
              </div>
              <div class="bat-legend wrap"><span><i class="swatch" style="background:var(--ed-sun)"></i>${n.strong(d)}</span><span><i class="swatch" style="background:var(--ed-sun);opacity:.38"></i>${n.weak}</span></div>
            </div>` : _}
        ${S ? m`<div class="bat-card rel">
              <div class="bat-card-bar"><span class="bat-cap">${n.eveningTitle}</span>${this.hint(s.hints.eve)}</div>
              <div class="bat-list">${S.map((M) => m`<div class="bat-line sun-line"><span><i style="background:var(${M.color})"></i>${M.label}</span><b>${It(M.value)}</b></div>`)}
              </div>
            </div>` : _}
        <div class="bat-kpis">
          <div class="bat-kpi"><span class="sub">${n.dayLength}</span><span class="val">${E === void 0 ? C : n.hoursMinutes(Math.floor(E / 60), E % 60)}</span><span class="sub">${T === void 0 ? "" : n.dayChange(T)}</span></div>
          <div class="bat-kpi"><span class="sub">${n.bestDay}</span><span class="val">${p ? p.i === 0 ? n.today : pe(p.day) : C}</span><span class="sub">${p ? It(n.bestSub(nt(p.kwh), f ? n.window(f[0], f[1]) : "")) : ""}</span></div>
        </div>`;
  }
  /** kWh per km of the car, from its charge, the capacity and the range it reports; undefined when it reports none of them. */
  carKwhPerKm(t) {
    const e = V(this.hass, t.entities.car.state_of_charge), s = V(this.hass, t.entities.car.range), n = V(this.hass, t.entities.car.capacity);
    if (!(e === void 0 || s === void 0 || n === void 0 || e < 5 || s < 5 || n <= 0))
      return n * e / 100 / s;
  }
  /** The rows of "Dnes do večera": the battery full, its level in the evening, the car from the sun, the grid at night; none without the data it needs. */
  evening(t, e) {
    const s = t.num.forecast, n = t.entities, o = V(this.hass, n.battery.state_of_charge), i = this.sunHouseCurve();
    if (o === void 0 || !i.some((c) => c !== void 0) || !e.estimate) return;
    const r = di({
      now: e.now,
      soc: o,
      capacity: t.num.battery.capacity,
      reserve: this.batteryEmpty(t),
      full: t.num.battery.full,
      sun: e.hours,
      house: i,
      efficiency: s.efficiency / 100,
      eveningHour: s.evening_hour,
      morningHour: s.morning_hour,
      car: n.wallbox.power && Bs(it(this.hass, n.wallbox.status)) !== "disconnected" ? { startSoc: s.car_start_soc, stopSoc: s.car_stop_soc, minSun: s.car_min_sun, watts: t.num.wallbox.power_min } : void 0
    }), l = this.t.sun.outlook, d = [], h = st(e.today + s.evening_hour * at);
    if (r.socAtEvening !== void 0 && (d.push({ color: "--ed-battery", label: l.batteryNow, value: W(Math.round(o)) }), d.push({ color: "--ed-sun", label: l.sunUntil(h), value: `≈ ${nt(r.sunUntilEvening)} kWh` }), d.push({ color: "--ed-house", label: l.houseUntil(h), value: `≈ ${nt(r.houseUntilEvening)} kWh` })), r.fullAt !== void 0 && d.push({ color: "--ed-battery", label: l.full, value: `≈ ${st(r.fullAt)}` }), r.socAtEvening !== void 0 && d.push({ color: "--ed-battery", label: l.batteryAt(st(e.today + s.evening_hour * at)), value: `≈ ${W(Math.round(r.socAtEvening))}` }), r.carTotal > 0) {
      const c = this.carKwhPerKm(t);
      d.push({ color: "--ed-car", label: l.carSun, value: `≈ ${nt(r.carSun)} kWh${c ? ` · ${O(r.carSun / c)} km` : ""}` });
    }
    return r.socAtMorning !== void 0 && d.push({ color: "--ed-battery", label: l.batteryAt(st(jt(e.today, 1) + s.morning_hour * at)), value: `≈ ${W(Math.round(r.socAtMorning))}` }), d;
  }
};
function bi(a) {
  if (a == null) return;
  if (typeof a == "number")
    return Number.isFinite(a) ? a < 1e11 ? a * 1e3 : a : void 0;
  const t = Date.parse(a);
  return Number.isNaN(t) ? void 0 : t;
}
async function fi(a, t, e, s, n = {}) {
  if (t.length === 0) return {};
  const o = n.attributes === !0;
  return await a.callWS({
    type: "history/history_during_period",
    start_time: new Date(e).toISOString(),
    end_time: new Date(s).toISOString(),
    entity_ids: t,
    include_start_time_state: !0,
    significant_changes_only: !1,
    // With attributes every row has them; the minimal response would leave them out of the rows in between.
    minimal_response: !o,
    no_attributes: !o
  }) ?? {};
}
function mi(a, t) {
  const e = {};
  for (const [s, n] of Object.entries(a ?? {})) {
    if (!Array.isArray(n)) continue;
    const o = [];
    let i;
    n.forEach((r, l) => {
      const d = r.s ?? r.state, h = bi(r.lu ?? r.last_updated ?? r.lc ?? r.last_changed) ?? (l === 0 ? t : void 0);
      i = r.a ?? r.attributes ?? i, !(d === void 0 || h === void 0) && o.push(i === void 0 ? { time: Math.max(h, t), state: d } : { time: Math.max(h, t), state: d, attributes: i });
    }), o.sort((r, l) => r.time - l.time), e[s] = o;
  }
  return e;
}
async function Xs(a, t, e, s, n = {}) {
  return mi(await fi(a, t, e, s, n), e);
}
const Be = 5 * 6e4, vi = 24 * at, yi = 7, xs = 5, wi = ["overcurrent", "overheating", "overpowering", "overvoltage"], le = ["#5E5CE6", "#E8457A", "#1E9E96", "#B8803A", "#5E9E34", "#6F8FAF", "#D9503C", "#A064C8", "#8F8C2A"], $s = "ha-energie-dashboard.house-range", xi = "M13,3H11V13H13V3M17.83,5.17L16.41,6.59C17.99,7.86 19,9.81 19,12C19,15.87 15.87,19 12,19C8.13,19 5,15.87 5,12C5,9.82 6.01,7.87 7.59,6.59L6.17,5.17C4.23,6.82 3,9.26 3,12C3,16.97 7.03,21 12,21C16.97,21 21,16.97 21,12C21,9.26 19.77,6.82 17.83,5.17Z", Oe = (a) => `\0group:${a}`, $i = "mdi:power-plug", ki = (a) => class extends a {
  // ----------------------------------------------------------------- the appliances
  /** The appliances: the devices that have the label and measure power, and the ones named in house.appliances with their power sensor; the others (a vacuum) drop out. */
  appliances(t) {
    const e = this.hass, s = e?.devices ?? {}, n = e?.entities ?? {}, o = t.houseLabel.toLowerCase(), i = (h) => !!h?.some((c) => c.toLowerCase() === o), r = /* @__PURE__ */ new Set();
    for (const [h, c] of Object.entries(s)) i(c.labels) && r.add(h);
    for (const h of Object.values(n)) h.device_id && i(h.labels) && r.add(h.device_id);
    const l = (h) => {
      const c = { problems: [] }, u = {};
      for (const [g, y] of Object.entries(n)) {
        if (!h || y.device_id !== h) continue;
        const v = this.hass?.states?.[g];
        if (!v) continue;
        const b = v.attributes?.icon;
        typeof b == "string" && b && (u[g] = b);
        const p = v.attributes?.device_class;
        if (g.startsWith("sensor."))
          p === "power" && !c.power ? c.power = g : p === "energy" && v.attributes?.state_class === "total_increasing" && !g.endsWith("_returned") && !c.energy && (c.energy = g);
        else if (g.startsWith("binary_sensor.") && p === "problem") {
          const f = wi.find((x) => g.endsWith(`_${x}`));
          f && c.problems.push({ id: g, kind: f });
        } else g.startsWith("switch.") && !c.plug && (c.plug = g);
      }
      return c.icon = c.plug && u[c.plug] || c.power && u[c.power] || Object.values(u)[0], c;
    }, d = [];
    for (const h of r) {
      const c = s[h], u = (c?.name_by_user || c?.name || h).trim(), g = l(h);
      if (!g.power) continue;
      const y = t.appliances.find((v) => Qa(v.name).some((b) => b.toLowerCase() === u.toLowerCase()));
      d.push({ name: u, label: y?.name, deviceId: h, warnAfter: y?.warn_after, power: y?.power ?? g.power, energy: y?.energy ?? g.energy, plug: g.plug, icon: this.iconOf(y?.icon, g.icon, [y?.power ?? g.power, y?.energy ?? g.energy, y?.running, y?.start_energy]), problems: g.problems, running: y?.running, startEnergy: y?.start_energy });
    }
    for (const h of t.appliances) {
      if (!h.power || d.some((g) => g.power === h.power)) continue;
      const c = n[h.power]?.device_id ?? void 0, u = l(c);
      d.push({ name: Qa(h.name)[0], label: h.name, deviceId: c ?? h.power, power: h.power, energy: h.energy ?? u.energy, plug: u.plug, icon: this.iconOf(h.icon, u.icon, [h.power, h.energy, h.running, h.start_energy]), problems: u.problems, running: h.running, startEnergy: h.start_energy, warnAfter: h.warn_after });
    }
    return d.sort((h, c) => h.name.localeCompare(c.name));
  }
  /** The appliances of the list and of the chart: without the ones that are members of a group (a power sensor is listed once, in its group). */
  listed(t) {
    const e = new Set(t.groups.flatMap((s) => s.appliances.map((n) => n.power)));
    return this.appliances(t).filter((s) => !e.has(s.power));
  }
  /** What the popup can show: the listed appliances and the members of the groups (Varná deska and Trouba are named in the popup, the group stays one row of the detail). */
  popupItems(t) {
    const e = this.listed(t).map((n) => ({ key: n.name, name: this.applianceName(n), icon: n.icon, power: n.power, running: n.running, cycle: !!n.running, warnAfter: n.warnAfter })), s = t.groups.flatMap((n, o) => n.appliances.map((i) => ({ key: `${Oe(o)}:${i.power}`, name: this.pickText(i.name) ?? "", icon: n.icon, power: i.power, running: i.running, cycle: !1, warnAfter: i.warn_after })));
    return [...e, ...s];
  }
  /** The icon of an appliance: the configured one, the one of the entities of its device, the one of its helpers, otherwise a plug. */
  iconOf(t, e, s) {
    const n = s.map((o) => o ? this.hass?.states?.[o]?.attributes?.icon : void 0).find((o) => typeof o == "string" && o !== "");
    return t ?? e ?? n ?? $i;
  }
  /** The name of the appliance in the language of the card. */
  applianceName(t) {
    return this.pickText(t.label) ?? t.name;
  }
  /** The icon of the appliance (Home Assistant draws it from its name). */
  renderApplianceIcon(t) {
    return t.icon ? m`<ha-icon class="house-icon" icon=${t.icon}></ha-icon>` : _;
  }
  /** An appliance that draws no power: the grey power symbol instead of a word. */
  renderIdleMark() {
    return m`<span class="house-idle" role="img" aria-label=${this.t.house.idle}><svg viewBox="0 0 24 24" aria-hidden="true"><path d=${xi}></path></svg></span>`;
  }
  /** What the card sees of the label when it finds no appliance (shown in the detail so that the cause can be told). */
  labelDiagnostics(t) {
    const e = this.hass, s = t.houseLabel.toLowerCase(), n = (i) => !!i?.some((r) => r.toLowerCase() === s), o = /* @__PURE__ */ new Set();
    for (const [i, r] of Object.entries(e?.devices ?? {})) n(r.labels) && o.add(i);
    for (const i of Object.values(e?.entities ?? {})) i.device_id && n(i.labels) && o.add(i.device_id);
    return this.t.house.noneHint(t.houseLabel, o.size, !!e?.devices && !!e?.entities);
  }
  /** Whether the appliance runs: the helper of its cycle, otherwise (an appliance without helpers) its power above the threshold. */
  applianceOn(t, e) {
    if (t.running) {
      const n = it(this.hass, t.running);
      if (n === "on") return !0;
      if (n === "off") return !1;
    }
    const s = V(this.hass, t.power);
    return s === void 0 ? void 0 : Q(s, e.num.flows.idle_threshold);
  }
  /** When the helper last changed (ms); the start of the running cycle or the end of the finished one. */
  changedAt(t) {
    const e = t.running ? this.hass?.states?.[t.running]?.last_changed : void 0, s = e ? Date.parse(e) : NaN;
    return Number.isFinite(s) ? s : void 0;
  }
  /** Start, end and length of the last cycle: from the moments the helper turned on and off (the recorder), without them only a running cycle (the helper changed when it started). */
  cycleTimes(t, e) {
    const s = t.running ? this._houseCycles?.byId[t.running] : void 0, n = s?.starts.length ? Math.max(...s.starts) : void 0, o = s?.ends.length ? Math.max(...s.ends) : void 0;
    if (e) {
      const l = n ?? this.changedAt(t);
      return { start: l, minutes: l === void 0 ? void 0 : Math.max(0, Math.round((Date.now() - l) / 6e4)) };
    }
    const i = o === void 0 ? [] : (s?.starts ?? []).filter((l) => l < o), r = i.length ? Math.max(...i) : void 0;
    return r !== void 0 && o !== void 0 ? { start: r, end: o, minutes: Math.round((o - r) / 6e4) } : { end: s ? o : this.changedAt(t) };
  }
  /** A moment as the clock, with the day when it is not today ("včera 23:20"); `from` is the start of the range: the same day is not repeated. */
  stamp(t, e) {
    const s = this.t, n = st(t), o = (l) => {
      const d = new Date(l);
      return d.setHours(0, 0, 0, 0), d.getTime();
    }, i = o(t), r = o(Date.now());
    return e !== void 0 && o(e) === i ? n : i === r ? e === void 0 ? n : `${s.house.todayWord} ${n}` : i === o(r - 12 * at) ? `${s.house.yesterday} ${n}` : `${pe(t)} ${n}`;
  }
  /** The energy of the cycle: the counter minus the value saved at the start. */
  cycleKwh(t) {
    const e = Qt(this.hass, t.energy), s = V(this.hass, t.startEnergy);
    return e === void 0 || s === void 0 ? void 0 : Math.max(0, e - s);
  }
  /** The status line of an appliance: "Běží · 31 min", "Skončilo · před 40 min" (up to 24 h) or nothing. */
  applianceStatus(t, e) {
    const s = this.t, n = this.applianceOn(t, e);
    if (n === void 0) return;
    const o = this.cycleTimes(t, n);
    if (n) return t.running && o.minutes !== void 0 ? s.house.running(he(o.minutes)) : s.house.runningNoCycle;
    if (t.running && o.end !== void 0 && Date.now() - o.end <= vi) return s.house.ended(he(Math.max(0, Math.round((Date.now() - o.end) / 6e4))));
  }
  // ----------------------------------------------------------------- alerts
  /** One alert for each appliance whose socket reports a fault, and for each one that runs longer than its `warn_after` (CURRENT_SPEC.md, Upozornění). */
  houseAlerts(t) {
    const e = this.appliances(t).flatMap((n) => n.problems.filter((i) => it(this.hass, i.id) === "on").map((i) => ({ kind: "warn", title: this.applianceName(n), text: this.t.house.problem[i.kind] }))), s = this.popupItems(t).flatMap((n) => {
      if (!n.warnAfter || !n.running || this.applianceOn(n, t) !== !0) return [];
      const o = this.cycleTimes(n, !0).minutes;
      return o !== void 0 && o >= n.warnAfter ? [{ kind: "warn", title: n.name, text: this.t.house.runningLong(he(o)) }] : [];
    });
    return [...e, ...s];
  }
  // ----------------------------------------------------------------- the popup
  /**
   * The rows are decided when the popup opens (uživatel 9. 11. 2026, "Q1 B"): at most five, the running cycles always among them, the rest by power
   * (an appliance or a member of a group runs by its helper, without one by its power above the threshold); shown from the largest power.
   */
  freezeHouse(t) {
    const e = (r) => V(this.hass, r.power) ?? 0, s = (r, l) => e(l) - e(r), n = this.popupItems(t).filter((r) => this.applianceOn(r, t) === !0), o = n.filter((r) => r.cycle).sort(s).slice(0, xs), i = n.filter((r) => !r.cycle).sort(s).slice(0, xs - o.length);
    this._houseFrozen = [...o, ...i].sort(s).map((r) => r.key);
  }
  /** The order of the detail, decided when it opens: what runs (an appliance by its helper or power, a group by the sum of its power) from the largest power, the rest after it. */
  houseOrder(t) {
    const e = [];
    for (const s of this.listed(t)) this.applianceOn(s, t) === !0 && e.push({ key: s.name, watts: V(this.hass, s.power) ?? 0 });
    return t.groups.forEach((s, n) => {
      const o = s.appliances.map((r) => V(this.hass, r.power));
      if (o.some((r) => r === void 0)) return;
      const i = o.reduce((r, l) => r + l, 0);
      Q(i, t.num.flows.idle_threshold) && e.push({ key: Oe(n), watts: i });
    }), e.sort((s, n) => n.watts - s.watts).map((s) => s.key);
  }
  /** The order of the table of each group, decided when the detail opens: from the largest power now, the unknown ones last (uživatel 9. 11. 2026, "Q19 ok"). */
  memberOrder(t) {
    return Object.fromEntries(
      t.groups.map((e, s) => [s, e.appliances.map((n) => ({ power: n.power, watts: V(this.hass, n.power) ?? -1 })).sort((n, o) => o.watts - n.watts).map((n) => n.power)])
    );
  }
  renderHousePopup(t, e, s) {
    const n = this.t, o = e.num.flows.idle_threshold, i = Q(s.other, o), r = this.today(e), l = this.popupItems(e), d = (this._houseFrozen ?? []).map((c) => l.find((u) => u.key === c)).filter((c) => !!c), h = i ? rt(s.other, "W").replace(" ", " ") : s.other === void 0 ? C : n.idle.house;
    return m`<ed-sheet open .heading=${t.name} .sub=${h} .closeLabel=${n.close} @hdk-close=${() => this._pop = void 0}><div class="pop bat-pop house-pop">
        <div class="pop-rows">
          ${d.map((c) => {
      const u = V(this.hass, c.power), g = this.applianceOn(c, e), y = this.listed(e).find((x) => x.name === c.key), v = y ? this.applianceStatus(y, e) : void 0, b = this.cycleTimes(c, g).minutes, p = g && c.running && b !== void 0 ? `${c.name} · ${he(b)}` : c.name, f = u === void 0 ? m`<b>${C}</b>` : Q(u, o) || g || !c.cycle ? m`<b>${rt(u, "W").replace(" ", " ")}</b>` : this.renderIdleMark();
      return m`<div class="house-app" title=${v ?? ""}><span class="ell">${c.icon ? m`<ha-icon class="house-icon" icon=${c.icon}></ha-icon>` : _}${p}</span>${f}</div>`;
    })}
          <div class="pop-row"><span>${n.pop.rows.consumed}</span><b>${r.house === void 0 ? C : `${nt(r.house)} kWh`}</b></div>
        </div>
        <button type="button" class="bat-open" @click=${() => this.openHouseDetail()}><span>${n.house.open}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"></path></svg></button>
      </div></ed-sheet>`;
  }
  // ----------------------------------------------------------------- state and history
  houseRange(t) {
    if (this._houseRange) return this._houseRange;
    try {
      const e = localStorage.getItem($s);
      if (e && Ke.includes(e)) return e;
    } catch {
    }
    return t.houseRange;
  }
  setHouseRange(t) {
    this._houseRange = t, this._batScrub = {};
    try {
      localStorage.setItem($s, t);
    } catch {
    }
  }
  openHouseDetail() {
    this._houseDetail = !0, this._houseOpen = [], this._houseTab = "now", this._batScrub = {};
    const t = this._config;
    t && (this._houseOrder = this.houseOrder(t), this._houseMembers = this.memberOrder(t));
  }
  closeHouseDetail() {
    this._houseDetail = !1, this._pop = void 0, this._houseFrozen = void 0, this._houseOrder = void 0, this._houseMembers = void 0, this.updateComplete.then(() => this.scrollIntoView({ block: "nearest" }));
  }
  loadBattery() {
    super.loadBattery(), this.loadHouse();
  }
  loadHouse() {
    const t = this._config;
    if (!t || !this.hass) return;
    if ((this._pop === "house" || this._pop === "car" || this._pop === "boil" || this._all || this._houseDetail) && (!this._houseToday || Date.now() - this._houseToday.at > Be || this._houseDetail && !this._houseToday.detail) && this.fetchHouseToday(t), this._houseDetail && this._houseTab === "hist") {
      const n = this.houseRange(t), o = `hist:${n}`, i = this._houseData[o];
      (!i || i.status !== "loading" && Date.now() - i.at > Be) && this.fetchHouse(t, o, n, i);
    }
    if (this._houseDetail && this._houseTab === "now") {
      const n = this._houseData.day;
      (!n || n.status !== "loading" && Date.now() - n.at > Be) && this.fetchHouse(t, "day", "day", n);
    }
    const s = this.popupItems(t).some((n) => n.warnAfter && n.running);
    if (this._houseDetail && this._houseTab === "now" || this._pop === "house" || s) {
      const n = this._houseCycles;
      (!n || Date.now() - n.at > Be) && this.fetchCycles(t);
    }
  }
  /** Energy of the car and of the boiler since midnight from the statistics of their power (5-minute means). */
  async fetchHouseToday(t) {
    const e = this.hass;
    if (!e) return;
    const s = Date.now();
    this._houseToday = { ...this._houseToday ?? {}, at: s, detail: this._houseDetail };
    const n = [t.entities.wallbox.power, t.entities.boiler.power].filter((d) => !!d), o = this._houseDetail ? this.appliances(t).map((d) => d.energy).filter((d) => !!d) : [], i = this._houseDetail ? t.groups.flatMap((d) => d.appliances) : [], r = i.map((d) => d.energy).filter((d) => !!d), l = i.filter((d) => !d.energy).map((d) => d.power);
    if (!(!n.length && !o.length && !r.length && !l.length))
      try {
        const d = new Date(s);
        d.setHours(0, 0, 0, 0);
        const h = await Ut(e, [...n, ...l], d.getTime(), s, "5minute", ["mean"]), c = o.length || r.length ? await Ut(e, [...o, ...r], d.getTime(), s, "5minute", ["change"]) : {}, u = {};
        for (const v of i)
          if (v.energy) {
            const b = c[v.energy];
            Et(b, "change") && (u[v.power] = b.reduce((p, f) => p + (typeof f.change == "number" ? f.change : 0), 0));
          } else {
            const b = h[v.power];
            Et(b, "mean") && (u[v.power] = b.reduce((p, f) => p + (typeof f.mean == "number" ? f.mean : 0), 0) / 12 / 1e3);
          }
        const g = {};
        for (const v of o) {
          const b = c[v];
          Et(b, "change") && (g[v] = b.reduce((p, f) => p + (typeof f.change == "number" ? f.change : 0), 0));
        }
        const y = (v) => {
          const b = v ? h[v] : void 0;
          return Et(b, "mean") ? b.reduce((p, f) => p + (typeof f.mean == "number" ? f.mean : 0), 0) / 12 / 1e3 : void 0;
        };
        this._houseToday = { at: s, car: y(t.entities.wallbox.power), boil: y(t.entities.boiler.power), apps: g, groups: u, detail: this._houseDetail };
      } catch {
        this._houseToday = { at: s, detail: this._houseDetail };
      }
  }
  /** The first moment and the number of bins of the chart: today by hours from midnight to midnight, or whole days up to today (uživatel 9. 11. 2026, "Q8 ok": 1 den = od půlnoci). */
  houseWindow(t, e) {
    if (t === "day" || t === "1d") {
      const s = new Date(e);
      return s.setHours(0, 0, 0, 0), { start: s.getTime(), bins: 24, step: at };
    }
    return { ...this.histWindow(t, e), step: Pt };
  }
  async fetchHouse(t, e, s, n) {
    const o = this.hass;
    if (!o) return;
    const i = Date.now();
    this._houseData = { ...this._houseData, [e]: { status: "loading", at: i, parts: n?.parts ?? {} } };
    try {
      const r = this.houseWindow(s, i), l = s === "1d" || s === "day" ? "hour" : "day", d = (...w) => w.filter((E) => !!E), h = t.entities, c = r.start + Math.min(r.bins - 1, Math.max(0, Math.floor((i - r.start) / r.step))) * r.step, u = this.listed(t), g = t.groups.flatMap((w) => w.appliances), y = s === "day", v = d(...y ? [] : [h.pv.total_generation, h.battery.total_discharge, h.battery.total_charge, h.grid.total_import, h.grid.total_export], ...u.map((w) => w.energy), ...g.map((w) => w.energy)), b = d(...y ? [] : [h.wallbox.power, h.boiler.power], ...u.filter((w) => !w.energy).map((w) => w.power), ...g.filter((w) => !w.energy).map((w) => w.power)), [p, f, x, $] = await Promise.all([
        Ut(o, v, r.start, i, l, ["change"]),
        Ut(o, b, r.start, i, l, ["mean"]),
        // The running bin (hour or day) has no row in the long-term statistics yet: the 5-minute rows fill it.
        Ut(o, v, c, i, "5minute", ["change"]),
        Ut(o, b, c, i, "5minute", ["mean"])
      ]);
      this._houseData = { ...this._houseData, [e]: { status: "ready", at: i, parts: { energy: p, power: f, nowCounters: x, nowPowers: $ } } };
    } catch {
      this._houseData = { ...this._houseData, [e]: { status: "error", at: i, parts: {} } };
    }
  }
  /** The cycles of the helpers: the moments the helper turned on and off (the states of the recorder). A gap (unavailable, e.g. a restart of Home Assistant) is not a change: a cycle that ran before it and is over after it ended when the gap began. */
  async fetchCycles(t) {
    const e = this.hass;
    if (!e) return;
    const s = Date.now();
    this._houseCycles = { at: s, byId: this._houseCycles?.byId ?? {} };
    const n = [...this.appliances(t).map((o) => o.running), ...t.groups.flatMap((o) => o.appliances.map((i) => i.running))].filter((o, i, r) => !!o && r.indexOf(o) === i);
    if (n.length)
      try {
        const o = await Xs(e, n, s - yi * Pt, s), i = {};
        for (const [r, l] of Object.entries(o)) {
          const d = [], h = [];
          let c, u;
          for (const { state: g, time: y } of l) {
            if (g === "unavailable" || g === "unknown") {
              c !== void 0 && u === void 0 && (u = y);
              continue;
            }
            c !== void 0 && g !== c && (g === "on" ? d.push(y) : g === "off" && h.push(c === "on" && u !== void 0 ? u : y)), c = g, u = void 0;
          }
          i[r] = { starts: d, ends: h };
        }
        this._houseCycles = { at: s, byId: i };
      } catch {
        this._houseCycles = { at: s, byId: {} };
      }
  }
  // ----------------------------------------------------------------- the detail
  renderHouseDetail(t, e) {
    const s = this.t, n = this.houseRange(t), o = Ke.map((g) => ({ value: g, label: s.bat.ranges[g] })), i = ["now", "hist"].map((g) => ({ value: g, label: s.house.tabs[g] })), r = "W", l = this._houseOrder ?? [], d = [
      ...this.listed(t).map((g) => ({ key: g.name, label: this.applianceName(g), group: !1, render: () => this.renderApplianceRow(g, t, r) })),
      ...t.groups.map((g, y) => ({ key: Oe(y), label: "", group: !0, render: () => this.renderGroupRow(g, y) }))
    ].sort((g, y) => {
      const v = l.indexOf(g.key), b = l.indexOf(y.key);
      return v >= 0 || b >= 0 ? (v < 0 ? 999 : v) - (b < 0 ? 999 : b) : Number(g.group) - Number(y.group) || (g.group ? 0 : g.label.localeCompare(y.label));
    }), h = this.houseChart(t, n), c = this._houseData[`hist:${n}`], u = c?.status === "loading" && !Object.keys(c.parts).length;
    return m`<section class="bat-detail house-detail" role="dialog" aria-modal="true" aria-label=${s.house.detailLabel} tabindex="-1">
        <div class="bat-nav">
          <button type="button" class="bat-link" @click=${() => this.closeHouseDetail()}>‹ ${s.house.back}</button>
          <h2>${s.house.title}</h2>
          <button type="button" class="bat-link end" @click=${() => this.closeHouseDetail()}>${s.house.done}</button>
        </div>
        <ed-segmented .options=${i} .value=${this._houseTab} label=${s.house.tabsLabel} @hdk-select=${(g) => {
      this._houseTab = g.detail.value, this._batScrub = {};
    }}></ed-segmented>
        ${this._houseTab === "now" ? m`<div class="bat-card"><span class="bat-cap">${s.house.nowLabel}</span>
              <span class="house-hero">${e.other === void 0 ? C : rt(e.other, r)}</span></div>
            <div class="house-list"><span class="bat-cap">${s.house.appliances}</span>
              ${d.length ? d.map((g) => g.render()) : m`<div class="bat-card"><span>${s.house.none}</span><span class="bat-sub">${this.labelDiagnostics(t)}</span></div>`}
            </div>` : m`<ed-segmented .options=${o} .value=${n} label=${s.house.rangeLabel} @hdk-select=${(g) => this.setHouseRange(g.detail.value)}></ed-segmented>
            <div class="bat-card"><span class="bat-cap">${Ct([n === "1d" ? s.house.chartHours : s.house.chartDays, m`<span class="unit">kWh</span>`])}</span>
              ${h ? this.renderChart(h) : m`<div class="bat-nodata" style="aspect-ratio:${Z} / 220">${u ? C : s.bat.noDataChart}</div>`}
            </div>`}
      </section>`;
  }
  /**
   * A group of appliances (house.groups): one row. Closed: the power now (the sum) and the energy of today; open: every appliance with its
   * power now and its energy of today. No cycles, no threshold: what the appliances draw is shown as it is. A sum counts only when every appliance is known.
   */
  renderGroupRow(t, e) {
    const s = Oe(e), n = this._houseOpen.includes(s), o = this._houseMembers?.[e] ?? [], i = t.appliances.map((c) => ({ power: c.power, name: this.pickText(c.name) ?? "", watts: V(this.hass, c.power), kwh: this._houseToday?.groups?.[c.power] })).sort((c, u) => (o.indexOf(c.power) < 0 ? 999 : o.indexOf(c.power)) - (o.indexOf(u.power) < 0 ? 999 : o.indexOf(u.power))), r = (c) => c.every((u) => u !== void 0) ? c.reduce((u, g) => u + g, 0) : void 0, l = (c) => c === void 0 ? C : rt(c, "W").replace(" ", " "), d = (c) => c === void 0 ? C : `${nt(c)} kWh`, h = this.t;
    return m`<div class="bat-card flush house-item">
        <button type="button" class="bat-row" aria-expanded=${n ? "true" : "false"} @click=${() => {
      this._houseOpen = n ? this._houseOpen.filter((c) => c !== s) : [...this._houseOpen, s];
    }}>
          <ha-icon class="house-icon" icon=${t.icon}></ha-icon>
          <span class="bat-col"><span class="bat-label">${this.pickText(t.name) ?? ""}</span><span class="bat-sub">${h.house.today} ${d(r(i.map((c) => c.kwh)))}</span></span>
          <span class="bat-value">${l(r(i.map((c) => c.watts)))}</span>
          <svg class="chev ${n ? "open" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"></path></svg>
        </button>
        ${n ? m`<div class="house-body">
            <div class="house-cook">
              <span class="house-cook-head"></span><span class="house-cook-head">${h.house.nowCol}</span><span class="house-cook-head">${h.house.totalCol}</span>
              ${i.map((c) => m`<span class="house-cook-name">${c.name}</span><b>${l(c.watts)}</b><b>${d(c.kwh)}</b>`)}
            </div>
            ${this.renderDayChart(t.appliances.map((c, u) => ({ name: this.pickText(c.name) ?? "", energy: c.energy, power: c.power, color: le[u % le.length] })).sort((c, u) => (o.indexOf(c.power) < 0 ? 999 : o.indexOf(c.power)) - (o.indexOf(u.power) < 0 ? 999 : o.indexOf(u.power))))}
          </div>` : _}
      </div>`;
  }
  renderApplianceRow(t, e, s) {
    const n = this.t, o = this._houseOpen.includes(t.name), i = V(this.hass, t.power), r = this.applianceOn(t, e), l = this.applianceStatus(t, e) ?? (r === !1 ? n.house.notRunning : C), d = i !== void 0 && Q(i, e.num.flows.idle_threshold), h = i === void 0 ? m`<span class="bat-value">${C}</span>` : d ? m`<span class="bat-value">${rt(i, s)}</span>` : r ? m`<span class="bat-value">${O(i)}\u00a0W</span>` : this.renderIdleMark(), c = this.cycleTimes(t, r), u = this.cycleKwh(t), g = /* @__PURE__ */ new Date();
    g.setHours(0, 0, 0, 0);
    const y = t.running ? this._houseCycles?.byId[t.running] : void 0, v = y ? y.starts.filter((A) => A >= g.getTime()).length : void 0, b = Math.max(0, this.listed(e).findIndex((A) => A.name === t.name)), p = le[b % le.length], f = (A, j) => `${this.stamp(A)} – ${j}`, x = t.running && c.start !== void 0 ? m`<div class="house-line wrap"><span>${r ? n.house.currentCycle : n.house.lastCycle}</span><b>${Ct([f(c.start, r ? n.house.axisTo : this.stamp(c.end ?? c.start, c.start)), ...u !== void 0 ? [`${nt(u)} kWh`] : []])}</b></div>` : t.running && c.end !== void 0 && !r ? m`<div class="house-line wrap"><span>${n.house.lastCycle}</span><b>${n.house.endedAt(this.stamp(c.end))}</b></div>` : _, $ = this.renderDayChart([{ name: this.applianceName(t), energy: t.energy, power: t.power, color: p }]), w = t.energy ? this._houseToday?.apps?.[t.energy] : void 0, E = t.plug ? it(this.hass, t.plug) : void 0, T = t.problems.find((A) => it(this.hass, A.id) === "on"), S = (A, j) => m`<div class="house-line"><span>${A}</span><b>${It(j)}</b></div>`;
    return m`<div class="bat-card flush house-item">
        <button type="button" class="bat-row" aria-expanded=${o ? "true" : "false"} @click=${() => {
      this._houseOpen = o ? this._houseOpen.filter((A) => A !== t.name) : [...this._houseOpen, t.name];
    }}>
          ${this.renderApplianceIcon(t)}
          <span class="bat-col"><span class="bat-label">${this.applianceName(t)}</span><span class="bat-sub">${It(l)}</span></span>
          ${h}
          <svg class="chev ${o ? "open" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"></path></svg>
        </button>
        ${o ? m`<div class="house-body">
              ${T ? S(n.house.problem[T.kind], "") : _}
              ${x}
              ${t.running && v !== void 0 ? S(n.house.today, n.house.cyclesCount(v, w === void 0 ? "" : nt(w))) : _}
              ${$}
              ${E === "off" ? S(n.house.plug, n.house.plugOff) : _}
            </div>` : _}
      </div>`;
  }
  /** "Co se dělo": the consumption of the house (without the car and the boiler) in kWh per hour or per day, broken down by the appliances. */
  /** The energy per bin of the statistics of a view: from the counter (the running bin from its 5-minute rows), otherwise from the mean power. */
  houseSeries(t, e) {
    const s = t.at, n = this.houseWindow(e, s), o = n.bins, i = n.start + o * n.step, r = n.step / at, l = Math.min(o - 1, Math.max(0, Math.floor((s - n.start) / n.step))), d = t.parts.energy ?? {}, h = t.parts.power ?? {}, c = t.parts.nowCounters ?? {}, u = t.parts.nowPowers ?? {};
    return { at: s, w: n, n: o, cur: l, counter: (v) => {
      if (!v || !Et(d[v], "change")) return;
      const b = Lt(d[v], "change", n.start, i, o, "sum"), p = c[v];
      return Et(p, "change") && (b[l] = p.reduce((f, x) => f + (typeof x.change == "number" ? x.change : 0), 0)), b;
    }, meanKwh: (v) => {
      if (!v || !Et(h[v], "mean")) return;
      const b = Lt(h[v], "mean", n.start, i, o, "mean").map((f) => f === void 0 ? void 0 : f * r / 1e3), p = u[v];
      if (Et(p, "mean")) {
        const f = p, x = f.reduce(($, w) => $ + (typeof w.mean == "number" ? w.mean : 0), 0) / f.length;
        b[l] = x * Math.min(r, Math.max(0, (s - (n.start + l * n.step)) / at)) / 1e3;
      }
      return b;
    } };
  }
  /** The reading of a bar (and the legend at once): the moment and the total, then every part with its colour and its energy. */
  renderReading(t, e, s, n) {
    return m`<div class="house-panel" role="group" aria-label=${t}>
        <div class="house-panel-head"><span>${t}</span><b>${s}\u00a0${nt(e)}\u00a0kWh</b></div>
        ${n.map((o) => m`<div class="house-panel-row"><i style="background:${o.color}"></i><span>${o.name}</span><b>${o.kwh === void 0 ? C : `${nt(o.kwh)} kWh`}</b></div>`)}
      </div>`;
  }
  /**
   * A small trend of today by hours (from midnight to midnight) in the row of an appliance (one colour) or of a group (the appliances
   * of the group stacked, a legend names them): when it was cooking, when it was washing. No axis of values, no reading. Without statistics nothing.
   */
  renderDayChart(t) {
    const e = this.t, s = this._houseData.day;
    if (!s || s.status === "error" || !Object.keys(s.parts).length) return _;
    const { n, counter: o, meanKwh: i } = this.houseSeries(s, "day"), r = t.map((x) => ({ ...x, list: x.energy ? o(x.energy) : i(x.power) })).filter((x) => x.list && x.list.some(($) => typeof $ == "number"));
    if (!r.length) return _;
    const l = (x, $) => x?.[$] ?? 0;
    let d = 0;
    for (let x = 0; x < n; x++) d = Math.max(d, r.reduce(($, w) => $ + l(w.list, x), 0));
    const h = 44, c = 42, u = d > 0 ? we(d) : 0, g = u > 0 ? 36 / u : 0, y = /* @__PURE__ */ new Date();
    y.setHours(0, 0, 0, 0);
    const v = Ca({ start: y.getTime(), end: y.getTime() + 24 * at }), b = Z / n, p = b * 0.72, f = Array.from({ length: n }, (x, $) => {
      let w = 0;
      return r.map((E) => {
        const T = l(E.list, $);
        if (T <= 0) return _;
        const S = Math.max(1.5, T * g), A = c - w - S;
        return w += S + 1, K`<rect x=${($ * b + (b - p) / 2).toFixed(1)} y=${A.toFixed(1)} width=${p.toFixed(1)} height=${S.toFixed(1)} style="fill:${E.color}"></rect>`;
      });
    });
    return m`<div class="house-micro">
        <span class="house-micro-cap">${Ct([e.house.chartToday, m`<span class="unit">kWh</span>`])}</span>
        <svg viewBox="0 0 ${Z + Gt} ${h}" role="img" aria-label=${e.house.chartToday}>
          ${v.map((x) => K`<line x1=${x.x} y1="0" x2=${x.x} y2=${c} style="stroke:var(--ed-tick);stroke-width:1;opacity:0.7"></line>`)}
          <line x1="0" y1="6" x2=${Z} y2="6" style="stroke:var(--ed-tick);stroke-width:1;opacity:0.7"></line>
          <line x1="0" y1=${c} x2=${Z} y2=${c} style="stroke:var(--ed-tick);stroke-width:1.5"></line>
          ${f}
          <text x=${Z + 9} y="10" style="fill:var(--ed-secondary)" font-size="12">${u > 0 ? O(u, u % 1 ? 1 : 0) : ""}</text>
        </svg>
        <div class="bat-axis ticks" aria-hidden="true">${v.map((x) => m`<span style="left:${(x.x / (Z + Gt) * 100).toFixed(1)}%;transform:translateX(${x.x < 8 ? "0" : x.x > Z - 8 ? "-100%" : "-50%"})">${x.text}</span>`)}</div>
        ${r.length > 1 ? m`<div class="house-micro-legend">${r.map((x) => m`<span><i style="background:${x.color}"></i>${x.name}</span>`)}</div>` : _}
      </div>`;
  }
  houseChart(t, e) {
    const s = this.t, n = this._houseData[`hist:${e}`];
    if (!n || n.status === "error" || !Object.keys(n.parts).length) return;
    const o = t.entities, { w: i, n: r, counter: l, meanKwh: d } = this.houseSeries(n, e), h = l(o.pv.total_generation), c = l(o.battery.total_discharge), u = l(o.battery.total_charge), g = l(o.grid.total_import), y = l(o.grid.total_export), v = d(o.wallbox.power), b = d(o.boiler.power);
    if (!h && !c && !u && !g && !y) return;
    const p = (H, F) => H?.[F] ?? 0, f = !v || !b, x = Array.from({ length: r }, (H, F) => Math.max(0, p(h, F) + p(c, F) + p(g, F) - p(u, F) - p(y, F) - p(v, F) - p(b, F))), $ = (H) => {
      const F = H.filter((kt) => !!kt);
      return F.length ? Array.from({ length: r }, (kt, oe) => F.every((Mt) => Mt[oe] === void 0) ? void 0 : F.reduce((Mt, vt) => Mt + (vt[oe] ?? 0), 0)) : void 0;
    }, w = [
      ...this.listed(t).map((H) => ({ name: this.applianceName(H), list: H.energy ? l(H.energy) : d(H.power) })),
      ...t.groups.map((H) => ({ name: this.pickText(H.name) ?? "", list: $(H.appliances.map((F) => F.energy ? l(F.energy) : d(F.power))) }))
    ].map((H, F) => ({ ...H, color: le[F % le.length] })).filter((H) => H.list && H.list.some((F) => typeof F == "number")), E = (H) => Math.max(x[H], w.reduce((F, kt) => F + p(kt.list, H), 0));
    let T = 0;
    for (let H = 0; H < r; H++) T = Math.max(T, E(H));
    if (T <= 0) return;
    const S = we(T), A = 220, j = 200, M = 180 / S, L = 0, z = Math.min(18, (Z - L) / r * 0.72), k = (H) => L + (H + 0.5) / r * (Z - L), N = Array.from({ length: r }, (H, F) => {
      let kt = 0;
      const oe = w.reduce((vt, $e) => vt + p($e.list, F), 0);
      return [...w.map((vt) => ({ value: p(vt.list, F), color: vt.color })), { value: Math.max(0, x[F] - oe), color: "#8E8E93" }].map((vt) => {
        if (vt.value <= 0) return _;
        const $e = Math.max(0.6, vt.value * M), tn = j - kt - $e;
        return kt += $e + 1, K`<rect x=${(k(F) - z / 2).toFixed(1)} y=${tn.toFixed(1)} width=${z.toFixed(1)} height=${$e.toFixed(1)} style="fill:${vt.color}"></rect>`;
      });
    }), tt = (H) => {
      const F = i.start + H * i.step;
      return e === "1d" ? `${pe(F)} ${st(F)}–${st(F + at)}` : pe(F);
    }, R = (H) => Math.max(x[H], w.reduce((F, kt) => F + p(kt.list, H), 0)), D = f ? s.house.houseTotal : s.house.sum, U = (H) => `${tt(H)} · ${D} ${nt(R(H))} kWh`, ft = (H) => {
      const F = R(H), kt = w.reduce((Mt, vt) => Mt + p(vt.list, H), 0), oe = w.length ? [...w.map((Mt) => ({ name: Mt.name, kwh: Mt.list?.[H], color: Mt.color })).sort((Mt, vt) => (vt.kwh ?? -1) - (Mt.kwh ?? -1)), { name: s.house.houseRest, kwh: Math.max(0, F - kt), color: "#8E8E93" }] : [];
      return this.renderReading(tt(H), F, D, oe);
    }, St = Array.from({ length: r }, (H, F) => F), mt = w.map((H) => ({ name: H.name, kwh: St.reduce((F, kt) => F + p(H.list, kt), 0), color: H.color })).sort((H, F) => F.kwh - H.kwh), ct = mt.reduce((H, F) => H + F.kwh, 0), Ht = e === "1d" ? this.today(t).house : void 0, ne = Math.max(Ht ?? St.reduce((H, F) => H + R(F), 0), ct), Kt = () => this.renderReading(Pa, ne, D, w.length ? [...mt, { name: s.house.houseRest, kwh: Math.max(0, ne - ct), color: "#8E8E93" }] : []), Pa = e === "1d" ? s.house.today : s.bat.ranges[e], Js = () => `${Pa} · ${D} ${nt(ne)} kWh`, Qs = [h, c, u, g, y].some((H) => H && H[0] === void 0);
    return {
      id: `house-${e}`,
      h: A,
      // The top line is the value `max` exactly (the bars are drawn on the scale of 180 above the base).
      grid: [{ y: j - 180 }, { y: j, strong: !0 }],
      labels: [{ y: j - 180, text: `${S}` }, { y: j, text: "0" }],
      time: { start: i.start, end: i.start + r * i.step, x0: L, x1: Z, slot: i.step },
      valueNum: (H) => (j - H) / 180 * S,
      valueAt: (H) => {
        const F = (j - H) / 180 * S;
        return F % 1 ? nt(F) : O(F);
      },
      body: K`${N}`,
      n: r,
      x: k,
      read: U,
      from: Qs ? s.house.dataFrom(pe(i.start)) : s.house.axisFrom[e],
      to: s.house.axisTo,
      fade: 0,
      panel: ft,
      whole: Kt,
      wholeText: Js()
    };
  }
};
function _i(a, t) {
  return { sources: [...yt], sinks: t.slice().sort((e, s) => ye.indexOf(e) - ye.indexOf(s)) };
}
function Si(a, t = ye, e = yt) {
  const s = Math.round(Math.max(116, Math.min(132, a * 0.377))), n = 56, o = 6, i = Math.max(1, t.length), r = i * n + (i - 1) * o, l = Object.fromEntries(t.map((h, c) => [h, n / 2 + c * (n + o)])), d = Object.fromEntries(
    e.map((h, c) => [h, i < 4 ? n / 2 + c * (n + o) : (c + 0.5) * r / yt.length])
  );
  return { width: a, tile: { w: s, h: n }, gap: o, height: r, left: d, right: l, xa: s - 8, xb: a - s + 8 };
}
const ht = (a) => a.toFixed(1);
function Mi(a, t, e) {
  const s = a.filter((b) => b.to in t.right);
  if (!s.length) return [];
  const n = (b) => Math.sqrt(b.watts / 1e3), o = (b) => {
    const p = /* @__PURE__ */ new Map();
    for (const f of s) p.set(f[b], (p.get(f[b]) ?? 0) + n(f));
    return p;
  }, i = Math.max(...o("from").values(), ...o("to").values()), r = Math.min(e.maxPxPerKw, 44 / i), l = (b) => Math.max(e.minPx, n(b) * r), d = /* @__PURE__ */ new Map();
  for (const b of yt) {
    const p = s.filter((f) => f.from === b).reduce((f, x) => f + l(x), 0);
    d.set(b, t.left[b] - p / 2);
  }
  const h = /* @__PURE__ */ new Map();
  for (const b of ye.filter((p) => p in t.right)) {
    const p = s.filter((f) => f.to === b).reduce((f, x) => f + l(x), 0);
    h.set(b, t.right[b] - p / 2);
  }
  const c = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  for (const b of yt)
    for (const p of s.filter((f) => f.from === b).sort((f, x) => t.right[f.to] - t.right[x.to]))
      c.set(p, d.get(b)), d.set(b, d.get(b) + l(p));
  for (const b of ye.filter((p) => p in t.right))
    for (const p of s.filter((f) => f.to === b).sort((f, x) => t.left[f.from] - t.left[x.from]))
      u.set(p, h.get(b)), h.set(b, h.get(b) + l(p));
  const { xa: g, xb: y } = t, v = (g + y) / 2;
  return s.map((b) => {
    const p = l(b), f = c.get(b), x = f + p, $ = u.get(b), w = $ + p;
    return {
      from: b.from,
      to: b.to,
      watts: b.watts,
      thickness: p,
      d: `M${g} ${ht(f)} C${ht(v)} ${ht(f)} ${ht(v)} ${ht($)} ${y} ${ht($)} L${y} ${ht(w)} C${ht(v)} ${ht(w)} ${ht(v)} ${ht(x)} ${g} ${ht(x)} Z`,
      centre: `M${g} ${ht(f + p / 2)} C${ht(v)} ${ht(f + p / 2)} ${ht(v)} ${ht($ + p / 2)} ${y} ${ht($ + p / 2)}`
    };
  });
}
function ks(a) {
  const t = a?.match(/^(\d{1,2}):(\d{2})/);
  return t ? Number(t[1]) * 60 + Number(t[2]) : void 0;
}
function Aa(a, t, e, s, n) {
  if (a(t) !== "on") return;
  const o = ks(a(e)), i = ks(a(s));
  if (o === void 0 || i === void 0 || o === i) return;
  const r = new Date(n), l = r.getHours() * 60 + r.getMinutes();
  if (o < i ? l >= o && l < i : l >= o || l < i) return;
  const h = (c) => st(new Date(r.getFullYear(), r.getMonth(), r.getDate(), Math.floor(c / 60), c % 60).getTime());
  return `${h(o)}–${h(i)}`;
}
function Ti(a, t, e, s, n) {
  const o = t.entities.wallbox, i = t.num.flows.idle_threshold;
  if (a(o.block_charging) === "on" && a(o.block_by_automation) !== "on") return s.reasons.blocked;
  if (a(o.block_solar) === "on") return s.reasons.solarBlocked;
  const r = Aa(a, o.window, o.window_start, o.window_end, n);
  if (r) return s.reasons.outsideWindow(r);
  if (e.sun !== void 0)
    return Q(e.sun, i) ? Q(e.boil, i) && a(t.entities.boiler.boost) !== "on" ? s.reasons.waterFirst : Q(e.batIn, i) && (e.soc === void 0 || e.soc < t.num.battery.full) ? s.reasons.batteryCharges : (e.exp ?? 0) >= t.num.wallbox.power_min ? s.reasons.carNotTaking : s.reasons.littleSurplus : s.reasons.noSun;
}
function Di(a, t, e, s, n) {
  const o = t.entities.wallbox;
  if (a(o.block_charging) === "on" && a(o.block_by_automation) !== "on") return e.reasons.blocked;
  if (!(n !== void 0 && Number.isFinite(n) && s - n < t.num.wallbox.boost_grace * 1e3))
    return e.reasons.carNotTaking;
}
function Ci(a, t, e, s, n) {
  const o = t.entities.boiler;
  if ((e.exp ?? 0) <= t.num.flows.export_notice || Q(e.boil, t.num.flows.idle_threshold)) return;
  if (a(o.block_solar) === "on") return s.reasons.solarBlocked;
  const i = Aa(a, o.window, o.window_start, o.window_end, n);
  if (i) return s.reasons.outsideWindow(i);
  const r = Number(a(o.target_temperature));
  if (e.boilTemp !== void 0 && Number.isFinite(r) && e.boilTemp >= r - t.num.boiler.hot_margin) return s.reasons.heated;
}
function Ai(a, t, e, s) {
  if (e.summary !== s.summary.exportSurplus) return;
  const n = a(t.entities.battery.operation_mode);
  if (n && n !== "general") return s.reasons.inverterMode(s.reasons.inverterModes[n] ?? n);
  if (e.soc !== void 0 && e.soc >= t.num.battery.full) return s.reasons.batteryFull;
}
const et = {
  sun: "M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z",
  grid: "M8.28,5.45L6.5,4.55L7.76,2H16.23L17.5,4.55L15.72,5.44L15,4H9L8.28,5.45M18.62,8H14.09L13.3,5H10.7L9.91,8H5.38L4.1,10.55L5.89,11.44L6.62,10H17.38L18.1,11.45L19.89,10.56L18.62,8M17.77,22H15.7L15.46,21.1L12,15.9L8.53,21.1L8.3,22H6.23L9.12,11H11.19L10.83,12.35L12,14.1L13.16,12.35L12.81,11H14.88L17.77,22M11.4,15L10.5,13.65L9.32,18.13L11.4,15M14.68,18.12L13.5,13.64L12.6,15L14.68,18.12Z",
  home: "M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z",
  car: "M18.92 2C18.72 1.42 18.16 1 17.5 1H6.5C5.84 1 5.29 1.42 5.08 2L3 8V16C3 16.55 3.45 17 4 17H5C5.55 17 6 16.55 6 16V15H18V16C18 16.55 18.45 17 19 17H20C20.55 17 21 16.55 21 16V8L18.92 2M6.5 12C5.67 12 5 11.33 5 10.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12M17.5 12C16.67 12 16 11.33 16 10.5S16.67 9 17.5 9 19 9.67 19 10.5 18.33 12 17.5 12M5 7L6.5 2.5H17.5L19 7H5M7 20H11V18L17 21H13V23L7 20Z",
  therm: "M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z",
  battery: "M16 20H8V6H16M16.67 4H15V2H9V4H7.33A1.33 1.33 0 0 0 6 5.33V20.67C6 21.4 6.6 22 7.33 22H16.67A1.33 1.33 0 0 0 18 20.67V5.33C18 4.6 17.4 4 16.67 4Z",
  /** Arrow inside the battery: discharging (down) and charging (bolt). */
  batteryDown: "M12 19L7.6 13.4H10.8V7.8H13.2V13.4H16.4Z",
  batteryBolt: "M13.4 6.8L8.8 13.2H11.8L10.8 19.2L15.4 12.6H12.4Z",
  /** Idle glyphs shown instead of a zero. */
  moon: "M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9Z",
  pause: "M8 5h3v14H8zM13 5h3v14h-3z",
  minus: "M5 11h14v2H5z",
  plug: "M16 7V3h-2v4h-4V3H8v4H6v6l3 4v4h6v-4l3-4V7h-2z",
  wallbox: "M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7.03 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14A2,2 0 0,0 15,12H14V5A2,2 0 0,0 12,3H6A2,2 0 0,0 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M8,18V13.5H6L10,6V11H12L8,18Z",
  chevron: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z",
  alert: "M13 14h-2v-4h2m0 8h-2v-2h2M1 21h22L12 2z",
  info: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z",
  /** Chevron pointing down (rotated 180° when a row is open). */
  expand: "M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z"
}, ia = 42, ra = 10, Li = 12, Ei = 34, ji = (a) => class extends a {
  onKey(t) {
    t.key === "Escape" && this._houseDetail ? this.closeHouseDetail() : t.key === "Escape" && this._batDetail ? this.closeBatteryDetail(!0) : t.key === "Escape" && this._sunDetail ? this.closeSunDetail() : t.key === "Escape" && (this._pop || this._all) && (this._pop = void 0, this._all = !1);
  }
  // ----------------------------------------------------------------- alerts
  /** Deviations only (CURRENT_SPEC.md, Upozornění): a battery on its reserve and a house on the grid are not alerts. */
  alerts(t, e) {
    const s = this.t, n = t.entities.wallbox, o = [], i = it(this.hass, n.block_charging) === "on", r = i && it(this.hass, n.block_by_automation) === "on";
    if (i && !r && o.push({ kind: "warn", ...s.alerts.blocked }), it(this.hass, t.entities.boiler.boost) === "on") {
      const l = it(this.hass, t.entities.tank.water_heater);
      o.push({ kind: "warn", title: s.alerts.boostBoiler.title, text: l !== void 0 && l !== "off" ? s.alerts.boostBoilerGas : s.alerts.boostBoiler.text });
    }
    return o.push(...this.houseAlerts(t)), o;
  }
  renderAlerts(t, e) {
    const s = this.alerts(t, e);
    return s.length ? m`<section class="alerts" aria-labelledby="h-al">
        <h2 id="h-al" class="group-label">${this.t.alerts.heading}</h2>
        <ul class="group">
          ${s.map(
      (n) => m`<li class="alert ${n.kind}">
              <span class="badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path d=${n.kind === "warn" ? et.alert : et.info}></path></svg></span>
              <span class="row-text"><span class="row-title">${n.title}</span><span class="alert-text">${n.text}</span></span>
            </li>`
    )}
        </ul>
      </section>` : _;
  }
  renderElectricity(t, e) {
    const s = e.summarySource ? `var(${Jt[e.summarySource]})` : void 0;
    return m`<section class="panel" aria-labelledby="h-el">
        <div class="head click" @click=${() => this.openAll()}>
          <h2 id="h-el">
            <button type="button" class="title-btn" aria-haspopup="dialog" aria-expanded=${this._all ? "true" : "false"} @click=${(n) => {
      n.stopPropagation(), this.openAll();
    }}>
              ${this.pickText(t.titles.electricity) ?? this.t.titles.electricity}<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${et.chevron}></path></svg>
            </button>
          </h2>
          ${this.stateLine(this.summaryWithReason(t, e), s)}
        </div>
        ${this.renderFlow(t, e)} ${this._all ? this.renderDayPopup(t, e) : _}
      </section>`;
  }
  /** „Přebytek jde do sítě“ with why the battery does not take it (H8, src/reasons.ts). */
  summaryWithReason(t, e) {
    const s = Ai((n) => it(this.hass, n), t, e, this.t);
    return s && e.summary ? [e.summary, s] : e.summary;
  }
  openAll() {
    this._all = !this._all, this._pop = void 0;
  }
  closePop() {
    this._pop = void 0, this._all = !1;
  }
  /** The level of a tile (battery, car, boiler) as the fill of its background. */
  tiles(t, e) {
    const s = this.t, n = t.entities, o = t.num.scale, i = t.num.flows.idle_threshold, r = e.carLink, l = e.soc, d = l !== void 0 && l <= this.batteryEmpty(t), h = (w) => l === void 0 ? void 0 : { f: l / 100, active: w, color: d ? "var(--ed-warning)" : "var(--ed-battery)", a1: d ? 0.5 : 0.58 }, c = (w) => `${s.tileSpoken.batteryState(w)}, ${l === void 0 ? s.noData : s.tileSpoken.chargeLevel(W(l))}${d ? `, ${s.tileSpoken.atReserve}` : ""}`, u = r === "connected" || r === "charging" || Q(e.car, i), g = t.num.water.gauge_min, y = Math.max(t.num.water.gauge_max, V(this.hass, n.boiler.target_temperature) ?? 0), v = e.boilTemp, b = (w) => Q(w, i), p = e.loadShare.house, f = yt.filter((w) => p[w] >= 0.02), x = b(e.other) && f.length ? this.houseBackground(f, p, ot((e.other ?? 0) / o.house, 0, 1)) : void 0, $ = [
      { side: "L", key: "sun", name: s.tile.sun, watts: e.sun, k: (e.sun ?? 0) / o.sun, icon: et.sun, idleIcon: et.moon, idleText: s.idle.sun, aria: e.sun === void 0 ? s.noData : "" },
      { side: "L", key: "bat", name: s.tile.bat, watts: e.batDis, k: (e.batDis ?? 0) / o.battery, icon: et.battery, icon2: et.batteryDown, idleIcon: et.pause, idleText: s.idle.bat, level: h(b(e.batDis)), aria: c(!0) },
      { side: "L", key: "grid", name: s.tile.grid, watts: e.imp, k: (e.imp ?? 0) / o.grid, icon: et.grid, idleIcon: et.minus, idleText: s.idle.grid, aria: e.imp === void 0 ? s.noData : b(e.imp) ? s.tileSpoken.gridImport : "" },
      { side: "R", key: "house", name: s.tile.house, watts: e.other, k: (e.other ?? 0) / o.house, icon: et.home, idleIcon: et.minus, idleText: s.idle.house, background: x, aria: e.other === void 0 ? s.noData : s.tileSpoken.houseOther }
    ];
    if (this.carVisible(t, e)) {
      const w = u && e.carSoc !== void 0 ? { f: e.carSoc / 100, active: b(e.car), color: "var(--ed-car)", a1: 0.5 } : void 0;
      $.push({
        side: "R",
        key: "car",
        name: s.tile.car,
        watts: r === void 0 && e.car === void 0 ? void 0 : e.car ?? 0,
        k: (e.car ?? 0) / o.car,
        icon: et.car,
        idleIcon: r === "disconnected" ? et.minus : et.plug,
        idleText: r === "disconnected" ? s.idle.carDisconnected : r === void 0 ? s.idle.carNoState : s.idle.carConnected,
        level: w,
        aria: [r === void 0 && e.car === void 0 ? s.noData : b(e.car) ? s.tileSpoken.charging : "", u && e.carSoc !== void 0 ? s.tileSpoken.chargeLevel(W(e.carSoc)) : ""].filter(Boolean).join(", ")
      });
    }
    if (this.boilerVisible(t, e)) {
      const w = v === void 0 ? void 0 : { f: ot((v - g) / (y - g), 0, 1), active: b(e.boil), color: "var(--ed-boiler)", a1: 0.5 };
      $.push({
        side: "R",
        key: "boil",
        name: s.tile.boil,
        watts: e.boil,
        k: (e.boil ?? 0) / o.boiler,
        icon: et.therm,
        idleIcon: et.pause,
        idleText: s.idle.boil,
        level: w,
        aria: [v === void 0 ? s.noData : s.tileSpoken.temperature(`${O(v)} °C`), b(e.boil) ? s.tileSpoken.heating : ""].filter(Boolean).join(", ")
      });
    }
    return $.push(
      { side: "R", key: "batIn", name: s.tile.batIn, watts: e.batIn, k: (e.batIn ?? 0) / o.battery, icon: et.battery, icon2: et.batteryBolt, idleIcon: et.pause, idleText: s.idle.batIn, level: h(b(e.batIn)), aria: c(!1) },
      { side: "R", key: "gridOut", name: s.tile.gridOut, watts: e.exp, k: (e.exp ?? 0) / o.grid, icon: et.grid, idleIcon: et.minus, idleText: s.idle.gridOut, aria: e.exp === void 0 ? s.noData : b(e.exp) ? s.tileSpoken.gridExport : "" }
    ), $;
  }
  renderFlow(t, e) {
    const s = t.num.flows.idle_threshold, n = Sa(
      [e.sun, e.batDis, e.batIn, e.imp, e.exp, e.other, e.car, e.boil].map((c) => Q(c, s) ? c : void 0),
      t.num.flows.kw_from
    ), o = this.tiles(t, e), i = _i(e.flows, o.filter((c) => c.side === "R").map((c) => c.key)), r = Si(this._width, i.sinks, i.sources), l = Mi(e.flows, r, { maxPxPerKw: t.num.flows.band_max_px_per_kw, minPx: t.num.flows.band_min_px }), d = (c) => K`<linearGradient id="rg-${c}" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" style="stop-color:var(--band-${c});stop-opacity:0.2"></stop>
          <stop offset="0.14" style="stop-color:var(--band-${c});stop-opacity:var(--band-a1)"></stop>
          <stop offset="0.86" style="stop-color:var(--band-${c});stop-opacity:var(--band-a2)"></stop>
          <stop offset="1" style="stop-color:var(--band-${c});stop-opacity:0.2"></stop>
        </linearGradient>`, h = this._pop ? o.find((c) => c.key === this._pop) : void 0;
    return m`<div class="flow" role="group" aria-label=${this.t.flowLabel} style="height:${r.height}px">
        <svg width=${r.width} height=${r.height} viewBox="0 0 ${r.width} ${r.height}" aria-hidden="true">
          <defs>${yt.map(d)}</defs>
          ${l.map((c) => K`<path d=${c.d} fill="url(#rg-${c.from})"></path>`)}
        </svg>
        ${o.map((c) => this.renderTile(c, r, n, t))} ${h ? this.renderTilePopup(h, t, e, n) : _}
      </div>`;
  }
  /** A power "1,37 kW" as the number and a smaller grey unit next to it (uživatel 3. 11. 2026). */
  valueWithUnit(t) {
    const e = /^(.+) (k?W)$/.exec(t);
    return e ? m`${e[1]} <small>${e[2]}</small>` : t;
  }
  houseBackground(t, e, s) {
    const n = t.reduce((d, h) => e[h] > e[d] ? h : d), o = `linear-gradient(${je(`var(${Jt[n]})`, Math.round(ia + ra * s))}, ${je(`var(${Jt[n]})`, Math.round(ia + ra * s))}), var(--ed-tile)`;
    if (t.length === 1) return o;
    const i = t.reduce((d, h) => d + e[h], 0);
    let r = 0;
    const l = [];
    return t.forEach((d, h) => {
      const c = r / i * 100;
      r += e[d];
      const u = r / i * 100, g = `var(${Jt[d]})`, y = h === 0 ? `${c}%` : `calc(${c}% + 1px)`, v = h === t.length - 1 ? `${u}%` : `calc(${u}% - 1px)`;
      h > 0 && l.push(`transparent calc(${c}% - 1px) calc(${c}% + 1px)`), l.push(`${g} ${y} ${v}`);
    }), `linear-gradient(90deg, ${l.join(", ")}) bottom / 100% 4px no-repeat, ${o}`;
  }
  tileBackground(t, e, s) {
    const n = `var(${ue[t.key]})`, o = t.level;
    if (o) {
      const i = ot(o.f, 0, 1), r = `${(i * 100).toFixed(1)}%`, l = t.key === "boil", d = o.active ? je(o.color, Math.round(o.a1 * 100 + (l ? Li * s : 0))) : "var(--ed-fill-idle)", h = o.active ? Da(o.color, Math.round(14 + (l ? Ei * s : 0))) : "var(--ed-tile)";
      return i < 5e-3 ? o.active ? `linear-gradient(${h}, ${h}), var(--ed-tile)` : void 0 : `linear-gradient(90deg, ${d} 0%, ${d} ${r}, ${h} ${r}, ${h} 100%), var(--ed-tile)`;
    }
    if (t.background) return t.background;
    if (e) {
      const i = je(n, Math.round(ia + ra * s));
      return `linear-gradient(${i}, ${i}), var(--ed-tile)`;
    }
  }
  renderTile(t, e, s, n) {
    const o = t.watts === void 0, i = Q(t.watts, n.num.flows.idle_threshold), r = t.side === "L" ? 0 : e.width - e.tile.w, l = t.side === "L" ? e.left[t.key] : e.right[t.key], d = ot(t.k, 0, 1), h = o ? C : rt(t.watts, s), c = this.tileBackground(t, i, d), u = `left:${r}px;top:${(l - e.tile.h / 2).toFixed(1)}px;width:${e.tile.w}px;height:${e.tile.h}px;--tc:var(${ue[t.key]});--gr:${(2 + 9 * d).toFixed(1)}px;--ga:${Math.round(30 + 60 * d)}%${c ? `;background:${c}` : ""}`;
    return m`<button
        type="button"
        class="tile ${i ? "on" : "idle"} ${t.key === "bat" || t.key === "batIn" ? "battery" : ""} ${!i && t.level && t.level.f >= 5e-3 ? "fill" : ""}"
        data-tile=${t.key}
        style=${u}
        aria-haspopup="dialog"
        aria-expanded=${this._pop === t.key ? "true" : "false"}
        aria-label=${[`${t.name} ${i ? h : o ? C : t.idleText}`, t.aria].filter(Boolean).join(", ")}
        @click=${() => this.openTile(t.key)}
      >
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d=${i ? t.icon : t.idleIcon}></path>${i && t.icon2 ? K`<path class="icon2" d=${t.icon2}></path>` : _}
        </svg>
        <span class="text">
          <span class="name">${t.name}</span>
          <span class="value" aria-hidden="true">${i ? this.valueWithUnit(h) : o ? C : t.idleText}</span>
        </span>
      </button>`;
  }
  openTile(t) {
    this._all = !1, this._pop = this._pop === t ? void 0 : t;
    const e = this._config;
    this._pop === "house" && e && this.freezeHouse(e);
  }
  renderTilePopup(t, e, s, n) {
    if (t.key === "bat" || t.key === "batIn") return this.renderBatteryPopup(t, e, s, n);
    if (t.key === "sun") return this.renderSunPopup(t, e, s, n);
    if (t.key === "house") return this.renderHousePopup(t, e, s);
    const o = this.t, i = e.num.flows.idle_threshold, r = this.today(e), l = (w) => w === void 0 ? C : `${nt(w)} kWh`, d = (w) => w === void 0 ? C : rt(w, n), h = (w) => Q(w, i), c = s.soc, u = c !== void 0 && c <= this.batteryEmpty(e), g = (w) => ({
      title: w ? o.tile.bat : o.tile.batIn,
      now: w ? h(s.batDis) ? o.pop.discharging(d(s.batDis)) : s.batDis === void 0 && c === void 0 ? C : o.idle.bat : h(s.batIn) ? o.pop.charging(d(s.batIn)) : s.batIn === void 0 && c === void 0 ? C : o.idle.batIn,
      level: c === void 0 ? void 0 : { label: o.pop.level, text: W(c), percent: c, color: u ? "var(--ed-warning)" : "var(--ed-battery)", note: u ? o.pop.atReserve : "" },
      rows: w ? [{ label: o.pop.rows.discharged, value: l(r.bdis) }] : [{ label: o.pop.rows.charged, value: l(r.bchg) }]
    }), y = (w) => ({
      title: w ? o.tile.gridOut : o.tile.grid,
      now: w ? h(s.exp) ? o.pop.exporting(d(s.exp)) : s.exp === void 0 ? C : o.idle.gridOut : h(s.imp) ? o.pop.importing(d(s.imp)) : s.imp === void 0 ? C : o.idle.grid,
      rows: w ? [{ label: o.pop.rows.exported, value: l(r.gout) }] : [{ label: o.pop.rows.imported, value: l(r.gin) }]
    }), v = s.carLink, b = s.boilTemp, p = e.num.water.gauge_min, f = Math.max(e.num.water.gauge_max, V(this.hass, e.entities.boiler.target_temperature) ?? 0), $ = {
      sun: { title: o.tile.sun, now: h(s.sun) ? d(s.sun) : s.sun === void 0 ? C : o.idle.sun, rows: [{ label: o.pop.rows.produced, value: l(r.pv) }] },
      bat: g(!0),
      batIn: g(!1),
      grid: y(!1),
      gridOut: y(!0),
      house: { title: o.tile.house, now: h(s.other) ? d(s.other) : s.other === void 0 ? C : o.idle.house, rows: [{ label: o.pop.rows.consumed, value: l(r.house) }] },
      car: {
        title: o.tile.car,
        now: h(s.car) ? o.pop.charging(d(s.car)) : v === "connected" || v === "charging" ? o.pop.carConnectedIdle : v === "disconnected" ? o.idle.carDisconnected : C,
        level: s.carSoc !== void 0 && (v === "connected" || v === "charging") ? { label: o.pop.level, text: W(s.carSoc), percent: s.carSoc, color: "var(--ed-car)", note: "" } : void 0,
        rows: [{ label: o.pop.rows.carCharged, value: l(r.car) }]
      },
      boil: {
        title: o.tile.boil,
        now: h(s.boil) ? o.pop.heating(d(s.boil)) : s.boil === void 0 ? C : o.idle.boil,
        level: b === void 0 ? void 0 : { label: o.pop.temperature, text: `${O(b)} °C`, percent: ot((b - p) / (f - p) * 100, 0, 100), color: "var(--ed-boiler)", note: "" },
        rows: [{ label: o.pop.rows.boilerHeated, value: l(r.boil) }]
      }
    }[t.key];
    return m`<ed-sheet open .heading=${$.title} .sub=${$.now} .closeLabel=${o.close} @hdk-close=${() => this.closePop()}><div class="pop">
        ${$.level ? m`<div class="pop-level">
              <div class="pop-level-row">
                <span class="pop-label">${$.level.label}${$.level.note ? m`<span class="note"> ${$.level.note}</span>` : _}</span>
                <span class="pop-big" style="color:${$.level.note ? "var(--ed-warning)" : "var(--ed-text)"}">${$.level.text}</span>
              </div>
              <div class="segs" aria-hidden="true">${Vs($.level.percent).map((w) => m`<span><i style="width:${w.toFixed(0)}%;background:${$.level.color}"></i></span>`)}</div>
            </div>` : _}
        <div class="pop-rows">${$.rows.map((w) => m`<div class="pop-row"><span>${w.label}</span><b>${w.value}</b></div>`)}</div>
      </div></ed-sheet>`;
  }
  /** The big popup of the heading: today's totals of everything (sources = consumption, the house is the rest). */
  renderDayPopup(t, e) {
    const s = this.t, n = this.today(t), o = (u) => u === void 0 ? C : `${q(Math.max(0, u), 2)} kWh`, i = [n.pv, n.bdis, n.gin], r = i.every((u) => u !== void 0) ? i.reduce((u, g) => u + g, 0) : void 0, l = n.house === void 0 ? void 0 : n.house + n.car + n.boil + n.bchg + n.gout, d = [
      { label: s.tile.sun, color: "var(--ed-sun)", value: n.pv },
      { label: s.pop.fromBattery, color: "var(--ed-battery)", value: n.bdis },
      { label: s.pop.fromGrid, color: "var(--ed-grid)", value: n.gin }
    ], h = [
      { label: s.tile.house, color: "var(--ed-house)", value: n.house },
      { label: s.tile.car, color: "var(--ed-car)", value: n.car },
      { label: s.tile.boil, color: "var(--ed-boiler)", value: n.boil },
      { label: s.pop.toBattery, color: "var(--ed-battery)", value: n.bchg },
      { label: s.tile.gridOut, color: "var(--ed-grid)", value: n.gout }
    ], c = (u, g, y) => m`<div role="list" aria-label=${u} class="day-col">
        <div class="day-total"><span>${u}</span><b>${o(g)}</b></div>
        ${y.map((v) => m`<div role="listitem" class="day-item"><i style="background:${v.color}" aria-hidden="true"></i><span>${v.label}</span><b>${o(v.value)}</b></div>`)}
      </div>`;
    return m`<ed-sheet open .heading=${s.pop.day} .closeLabel=${s.close} @hdk-close=${() => this.closePop()}><div class="pop day">
        <div class="day-cols">${c(s.pop.sources, r, d)} ${c(s.pop.consumption, l, h)}</div>
      </div></ed-sheet>`;
  }
}, Ne = 2e4, La = /* @__PURE__ */ new Set(["unknown", "unavailable", ""]);
function la(a, t) {
  let e;
  for (const s of a ?? []) {
    if (s.at > t) break;
    La.has(s.state) || (e = s.state);
  }
  return e;
}
function da(a) {
  const t = [];
  let e;
  for (const s of a ?? [])
    La.has(s.state) || s.state === e || (e !== void 0 && t.push({ at: s.at, from: e, to: s.state }), e = s.state);
  return t;
}
function zi(a, t, e, s, n) {
  const o = e.car.info.timeline, i = [], r = (p) => {
    const f = Number(la(a.target, p + Ne));
    return Number.isFinite(f) && f < 100 ? s(f) : void 0;
  };
  let l = !1;
  const d = (a.boost ?? []).find((p) => !La.has(p.state));
  d?.state === "on" && d.at < t && i.push({ at: t, kind: "start", text: o.overnight });
  for (const p of da(a.boost))
    if (p.to === "on") {
      l = la(a.mode, p.at + Ne) === "Auto";
      const f = r(p.at), x = l ? o.houseStart : f ? o.boostTo(f) : o.boostOn;
      i.push({ at: p.at < t ? t : p.at, kind: "start", text: p.at < t ? o.since(x, n(p.at)) : x });
    } else p.to === "off" && i.push({ at: p.at, kind: "end", text: l ? o.houseEnd : o.boostOff, house: l });
  let h;
  for (const p of a.end ?? []) {
    if (p.state === "unknown" || p.state === "unavailable" || p.state === h) continue;
    const f = h === void 0;
    h = p.state;
    const [x, , $, w] = p.state.split("|"), E = e.wallbox.endReason[x];
    if (!E || f && p.at < t) continue;
    const T = [];
    $ !== void 0 && $ !== "" && Number.isFinite(Number($)) && T.push(o.soc(s(Number($)))), w !== void 0 && w !== "" && Number.isFinite(Number(w)) && T.push(o.delivered(w.replace(".", ","))), i.push({ at: p.at, kind: "why", text: E, extra: T });
  }
  for (const p of da(a.status)) {
    const f = p.to === "Charging" ? o.charging : p.to === "Disconnected" ? o.unplugged : p.from === "Disconnected" ? o.plugged : p.from === "Charging" ? o.stopped : p.to !== "Waiting" ? o.wallbox(p.to) : void 0;
    f && i.push({ at: p.at, kind: "status", text: f });
  }
  for (const p of da(a.mode)) i.push({ at: p.at, kind: "mode", text: o.mode(e.chargeModes[p.to] ?? p.to) });
  i.sort((p, f) => p.at - f.at);
  const c = { end: 5, start: 4, status: 3, mode: 2, why: 1 }, u = (p) => p.charAt(0).toLocaleLowerCase() + p.slice(1), g = [];
  let y = [];
  const v = () => {
    if (!y.length) return;
    const p = [...y].sort((w, E) => c[E.kind] - c[w.kind])[0], f = y.find((w) => w.kind === "why"), x = p.kind === "end" && f ? `${p.text}: ${f.text}` : p.text, $ = y.filter((w) => w !== p && w.kind !== "why" && !(p.kind === "start" && w.kind === "mode")).map((w) => u(w.text));
    if (f?.extra?.length) $.push(...f.extra);
    else {
      const w = Number(la(a.soc, p.kind === "end" ? p.at - 1 : y[y.length - 1].at + Ne));
      Number.isFinite(w) && $.push(o.soc(s(w)));
    }
    if (y[0].at >= t) {
      const w = y.every((E) => E.kind === "status");
      g.push({ at: y[0].at, title: x, detail: $, statusOnly: w, charging: w && p.text === o.charging });
    }
    y = [];
  };
  for (const p of i)
    y.length && p.at - y[0].at > Ne && v(), y.push(p);
  v();
  const b = [];
  for (let p = 0; p < g.length; p++) {
    const f = g[p];
    let x = p;
    for (; x + 1 < g.length && g[x + 1].statusOnly && f.statusOnly; ) x++;
    const $ = g.slice(p, x + 1).filter((w) => w.charging).length;
    x - p >= 2 && $ >= 2 ? (b.push({ at: f.at, title: o.surplusRuns($), detail: [o.until(n(g[x].at))] }), p = x) : b.push({ at: f.at, title: f.title, detail: f.detail });
  }
  return b;
}
const Bi = (a) => class extends a {
  constructor() {
    super(...arguments), this._carGesture = new ta(() => ({
      holdMs: this._config?.num.ui.hold_ms ?? 550,
      doubleTapMs: this._config?.num.ui.double_tap_ms ?? 400
    })), this.carDown = () => {
      this._carGesture.start(() => this.openCarLink());
    }, this.carRelease = () => {
      this._carGesture.release();
    }, this.carCancel = () => {
      this._carGesture.cancel();
    }, this.carClick = (t) => {
      const e = this._config;
      if (!e) return;
      if (t.detail === 0) {
        this._carGesture.cancel(), this.openCarLink();
        return;
      }
      const s = this._carGesture.tap("car", t.timeStamp);
      s === "double" ? this.openCarLink() : s === "single" && (this._carHint = !0, window.clearTimeout(this._timers.get("carhint")), this._timers.set("carhint", window.setTimeout(() => this._carHint = !1, e.num.ui.hint_seconds * 1e3)));
    };
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._carGesture.dispose();
  }
  openCarLink() {
    const t = this._config?.carLink;
    t && (this._carHint = !1, t.startsWith("/") ? (window.history.pushState(null, "", t), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }))) : window.open(t, "_blank", "noopener"));
  }
  renderCar(t, e) {
    const s = this.t, n = t.entities, o = t.num.flows, i = e.carLink, r = this.chargeMode(t), l = r === "Auto" ? it(this.hass, n.wallbox.step) : void 0, d = this.targetId(t, r), h = d ? Number(this.shown(d)) : NaN, c = Number.isFinite(h) ? h : 100, u = Q(e.car, o.idle_threshold) && i !== "disconnected", g = Ma(e.loadShare.car, o, s);
    it(this.hass, n.wallbox.block_charging);
    const y = this.shown(n.wallbox.boost), v = y === "on" ? `var(${Jt[g.main]})` : this.sourceColor(g);
    let b, p;
    const f = r ? r === "Boost" : y === "on", x = f ? [this.boostMark()] : [], $ = m`<span class="auto-mark">${s.car.autoMark}</span>`, w = r ? r === "Přetoky" : y === "off", E = it(this.hass, n.wallbox.shadow) === "on", T = E && (l === "start" || l === "dnes_hotovo") ? `${l}_stin` : l, S = (U) => it(this.hass, U), A = T ? s.car.step[T] : w ? Ti(S, t, e, s, this._now) : f && !u ? Di(S, t, s, this._now, Date.parse(pt(this.hass, n.wallbox.boost)?.last_changed ?? "")) : void 0;
    (l === "konci" || S(n.wallbox.block_by_automation) === "on") && i !== "disconnected" ? b = s.car.ending : u ? (b = [s.car.charging(g.text), ...l === "nabiji" ? [$] : x], p = v) : i === "connected" || i === "charging" ? b = A ? [s.car.connected, A, ...x] : [s.car.connectedIdle, ...x] : i === "disconnected" && (b = s.car.disconnected);
    const M = Da(p ?? "#d8d8dc", p ? 42 : 28), L = pt(this.hass, n.car.image)?.attributes?.entity_picture, z = e.carSoc, k = Sa([Q(e.car, o.idle_threshold) ? e.car : void 0], o.kw_from), N = c < 100, tt = s.car.chargeLevel(z === void 0 ? s.noData : W(z), N ? W(c) : void 0), R = n.wallbox, D = this.modeControl(t, r, y);
    return m`<section class="panel car-panel" aria-labelledby="h-car">
        <!-- The height does not grow with car.image_scale: the picture of the car has transparent margins, so the space would stay
             empty above the charge (uživatel 16. 11. 2026: „mezera nad 76% je hrozně velká, i když auto je celkem malé“). -->
        <div class="car-top" style="height:${n.wallbox.mode ? 188 : 168}px">
          <div class="car-art" aria-hidden="true" style="transform:scale(${t.num.car.image_scale})">
            <div class="glow" style="background:radial-gradient(closest-side, ${M}, transparent)"></div><div class="shadow"></div>
            ${typeof L == "string" && L ? m`<img src=${L} alt="" />` : _}
          </div>
          ${t.carLink ? m`<div class="car-art car-hitbox" style="transform:scale(${t.num.car.image_scale})">
                <button type="button" class="car-hit" aria-label=${s.car.openDashboard} @pointerdown=${this.carDown} @pointerup=${this.carRelease} @pointercancel=${this.carCancel} @pointerleave=${this.carRelease} @contextmenu=${(U) => U.preventDefault()} @click=${this.carClick}></button>
              </div>
              ${this._carHint ? m`<div class="car-hint" aria-hidden="true">${s.hint.holdOrDouble}</div>` : _}` : _}
          <div class="head">
            <h2 id="h-car">
              <button type="button" class="title-btn" aria-haspopup="dialog" aria-expanded=${this._carInfo ? "true" : "false"} aria-label="${this.pickText(t.titles.car) ?? s.titles.car}, ${s.car.info.heading}" @click=${() => this.openCarInfo(t)}>
                ${this.pickText(t.titles.car) ?? s.titles.car}<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${et.info}></path></svg>
              </button>
            </h2>
            ${this.stateLine(b, p)}
          </div>
          ${this._carInfo ? this.renderCarInfo(t, e, b, p, { chargeMode: r, step: T, shadow: E, charging: u, manualBoost: f }) : _}
          <div class="car-soc">
            <span class="soc">${z === void 0 ? C : O(z)}<small>${this._i18n.percent("")}</small>${z === void 0 ? m`<span class="sr-only">${s.noData}</span>` : _}</span>
            <span class="range">${s.car.range} <b>${e.carRange === void 0 ? C : `${O(e.carRange)} km`}</b></span>
            ${n.wallbox.mode ? this.renderEta(this.eta(t, r, z, e, u)) : _}
          </div>
        </div>
        <div class="meter-wrap">
          <div class="meter" role="img" aria-label=${tt}>
            ${Vs(ot(z ?? 0, 0, 100)).map((U) => m`<span><i style="width:${U.toFixed(1)}%"></i></span>`)}
            ${N ? m`<div class="limit" style="left:${Ro(c)}"></div>` : _}
          </div>
        </div>
        ${u ? this.renderCarSources(e, o, rt(e.car ?? 0, k), y === "on") : _}
        ${R.boost ? m`<div class="mode">
              <div class="mode-head"><span id="mode-l">${s.car.mode}</span><span class="mode-sub">${D.value ? (
      // All descriptions in one place, the others invisible: the tallest sets the height, so switching moves nothing (CURRENT_SPEC.md, Klidné přepínání režimů).
      D.subs.map((U, ft) => m`<span class=${D.options[ft].value === D.value ? "shown" : "spare"}>${It(U)}</span>`)
    ) : C}</span></div>
              <ed-segmented
                compact guarded .options=${D.options} .value=${D.value} .pending=${this.isPending(D.id)} label=${s.car.modeLabel} .hint=${s.hint.holdDragOrDouble} ?disabled=${!D.value}
                .holdMs=${t.num.ui.hold_ms} .doubleTapMs=${t.num.ui.double_tap_ms} .hintSeconds=${t.num.ui.hint_seconds}
                @hdk-select=${(U) => n.wallbox.mode ? this.setChargeMode(n.wallbox.mode, U.detail.value) : this.setBoost("wallbox", U.detail.value === "on")}
              ></ed-segmented>
              ${this.renderChargeSettings(t, r, f)}
            </div>` : _}
        ${this.carVisible(t, e) ? this.renderWallboxGroup(t, e, u, v, k) : _}
      </section>`;
  }
  /** The mode chosen in Home Assistant (wallbox.mode), undefined without the key or without a known value. */
  chargeMode(t) {
    const e = this.shown(t.entities.wallbox.mode);
    return e === "Přetoky" || e === "Auto" || e === "Boost" ? e : void 0;
  }
  /** „Nabít do“ of the active mode (Auto or Boost); Přetoky has none. */
  targetId(t, e) {
    const s = t.entities.wallbox;
    return e === "Auto" ? s.target_auto : e === "Boost" ? s.target_boost : void 0;
  }
  /**
   * The options of the mode control. With wallbox.mode: Přetoky | Auto | Boost, Auto hidden while the rule only runs in
   * the shadow (wallbox.shadow on), unless Auto is chosen already. Without it: Přetoky | Boost on the Boost switch.
   */
  modeControl(t, e, s) {
    const n = this.t, o = t.entities.wallbox;
    if (!o.mode)
      return { id: o.boost, value: s === "on" || s === "off" ? s : "", options: this.boostOptions, subs: [n.car.modeSurplus, n.car.modeBoost] };
    const i = it(this.hass, o.shadow) === "on" && e !== "Auto", r = [
      { value: "Přetoky", label: n.chargeModes.Přetoky, sub: n.car.modeSurplus },
      { value: "Auto", label: n.chargeModes.Auto, sub: n.car.modeAuto },
      { value: "Boost", label: n.chargeModes.Boost, sub: n.car.modeBoost }
    ].filter((l) => !(i && l.value === "Auto"));
    return { id: o.mode, value: e ?? "", options: r.map(({ value: l, label: d }) => ({ value: l, label: d })), subs: r.map((l) => l.sub) };
  }
  /**
   * „Nabít do“ in % of the car, for Auto and Boost, each mode with its own value (uživatel 15. 11. 2026: „Q273 ano“), with
   * an estimate of the time: (target − charge) × capacity ÷ power; Boost at its power, Auto at the lowest one (power_min).
   */
  renderTargetField(t, e) {
    const s = this.t, n = this.targetId(t, e), o = pt(this.hass, n), i = n ? Number(this.shown(n)) : NaN, r = Number.isFinite(i), l = Tt(o, "min") ?? 50, d = Tt(o, "max") ?? 100, h = Tt(o, "step") ?? 5, c = r ? m`${O(i)}<small>${this._i18n.percent("")}</small>` : C;
    return m`<div class="field">
          <span class="field-label">${s.car.target}</span><span class="field-value">${c}</span>
          <ed-slider
            .min=${l} .max=${d} .step=${h} .value=${r ? i : d}
            label=${s.car.targetLabel} valueText=${r ? W(i) : s.noData}
            minLabel=${W(l)} maxLabel=${W(d)}
            ?disabled=${!r}
            @hdk-change=${(u) => n && this.setInputNumber(n, u.detail.value, s.car.target)}
          ></ed-slider>
        </div>`;
  }
  /**
   * „Kolik % mám a kdy odjedu“ (uživatel 16. 11. 2026) under the charge: the target of the active mode, the time only while
   * charging (at the measured power; waiting, a time would contradict „čeká na slunce“), undefined in Přetoky.
   */
  eta(t, e, s, n, o) {
    const i = this.t, r = this.targetId(t, e), l = r ? Number(this.shown(r)) : NaN;
    if (!Number.isFinite(l) || s === void 0 || n.carLink === "disconnected") return;
    if (l < 100 && s >= l) return { text: i.car.etaReached, toward: !1 };
    const d = l >= 100 ? i.car.etaFull : W(l), h = V(this.hass, t.entities.car.capacity), c = (n.car ?? 0) / 1e3;
    if (!o || h === void 0 || c <= 0) return { text: i.car.eta(d), toward: !0 };
    const u = Math.max(10, Math.round((Math.min(l, 100) - s) / 100 * h * 60 / c / 10) * 10);
    return { text: i.car.eta(d, i.car.duration(Math.floor(u / 60), u % 60)), toward: !0 };
  }
  /** The reserved line; the arrow is drawn, a screen reader hears „cíl“ instead (dashboard-critic 16. 11.). */
  renderEta(t) {
    return t ? m`<span class="eta">${t.toward ? m`<span aria-hidden="true">→ </span><span class="sr-only">${this.t.car.etaLabel} </span>` : _}${t.text}</span>` : m`<span class="eta">\u00a0</span>`;
  }
  /**
   * One row „Nastavení nabíjení 4,2 kW · do 75 %“ that opens the sliders (uživatel 16. 11. 2026: „Režim Boost je moc
   * dominantní“; the pattern of Cílové teploty): the power in Boost, „Nabít do“ in Auto and Boost; no row in Přetoky.
   */
  renderChargeSettings(t, e, s) {
    const n = this.t, o = t.entities.wallbox, i = s && o.charging_power ? V(this.hass, o.charging_power) : void 0, r = s && !!o.charging_power, l = o.mode ? this.targetId(t, e) : void 0, d = s ? void 0 : o.solar_start, h = d ? V(this.hass, d) : void 0, c = r || !!l || !!d, u = !!this._open.charge, g = l ? Number(this.shown(l)) : NaN, y = [
      ...r ? [m`${n.car.powerShort} <b>${i === void 0 ? this.noData() : `${O(i * t.num.wallbox.phases / 1e3, 1)} kW`}</b>`] : [],
      ...l ? [m`${n.car.targetShort} <b>${Number.isFinite(g) ? W(g) : this.noData()}</b>`] : [],
      // The start only when it is the one setting (Přetoky): next to the target the summary wrapped to two lines at 393 px.
      ...d && !l ? [m`${n.car.startShort} <b>${h === void 0 ? this.noData() : `${O(h * t.num.wallbox.phases / 1e3, 1)} kW`}</b>`] : []
    ];
    return m`<div class="fold ${c ? "open" : ""}" ?inert=${!c}><div><div class="charge-settings">
        <button type="button" class="rowbtn" aria-expanded=${u ? "true" : "false"} @click=${() => this.toggle("charge")}>
          <span class="rowbtn-title">${n.car.settings}</span>
          <span class="rowbtn-value">${c ? Ct(y, { whole: !0 }) : _}</span>
          <svg class="chevron ${u ? "turned" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path d=${et.expand}></path></svg>
        </button>
        <div class="fold ${u && c ? "open" : ""}" ?inert=${!u || !c}><div class="charge-fields">
          ${r ? this.renderPowerField(t) : _}
          ${l ? this.renderTargetField(t, e) : _}
          ${d ? this.renderStartField(t, d) : _}
        </div></div>
      </div></div></div>`;
  }
  /** Why and when the Boost of the house ended last, only today (attribute posledni_konec of wallbox.step, „code|time“). */
  lastEnd(t) {
    const e = this.lastEndRecord(t);
    if (!(!e || !e.today))
      return [this.t.wallbox.lastEnd(st(e.at)), e.why];
  }
  /** „kód|čas|nabití auta|energie“ of the last end of a Boost (input_text.nabijeni_auta_posledni_konec through wallbox.step). */
  lastEndRecord(t) {
    const e = pt(this.hass, t.entities.wallbox.step)?.attributes?.posledni_konec;
    if (typeof e != "string" || !e.includes("|")) return;
    const [s, n, o, i] = e.split("|"), r = Date.parse(n), l = this.t.wallbox.endReason[s];
    if (!l || !Number.isFinite(r)) return;
    const d = (h) => h !== void 0 && h !== "" && Number.isFinite(Number(h)) ? Number(h) : void 0;
    return { at: r, why: l, today: new Date(r).toDateString() === new Date(this._now).toDateString(), soc: d(o), kwh: d(i) };
  }
  /**
   * „Co se děje s autem“ (uživatel 16. 11. 2026: „Potrebuju videt co se s autem deje. Treba nejake (i) kde se mi zobrazi proc
   * se stala poslední akce a co bude následovat.“): now, the last end of a Boost with its reason, what comes next.
   */
  renderCarInfo(t, e, s, n, o) {
    const i = this.t, r = i.car.info, l = this.lastEndRecord(t), d = e.carSoc, h = this.targetId(t, o.chargeMode), c = h ? Number(this.shown(h)) : NaN, u = Number.isFinite(c) ? c >= 100 ? i.car.etaFull : W(c) : void 0;
    let g;
    if (e.carLink === "disconnected") g = r.nextDisconnected(i.chargeModes[o.chargeMode ?? ""] ?? i.boostOptions.off);
    else if (Number.isFinite(c) && c < 100 && d !== void 0 && d >= c) g = r.nextDone;
    else if (o.manualBoost) g = Number.isFinite(c) && c < 100 ? r.nextBoost(u) : r.nextBoostFull;
    else if (o.chargeMode === "Auto" && o.shadow) g = r.nextShadow;
    else if (o.chargeMode === "Auto") g = o.step === "nabiji" ? r.nextAutoCharging(u ?? i.car.etaFull) : r.nextAutoWait;
    else {
      const $ = V(this.hass, t.entities.wallbox.solar_start), w = `${O(($ !== void 0 ? $ * t.num.wallbox.phases : t.num.wallbox.power_min) / 1e3, 1)} kW`, E = (A) => it(this.hass, A), T = t.entities.wallbox, S = Aa(E, T.window, T.window_start, T.window_end, this._now);
      E(T.block_charging) === "on" && E(T.block_by_automation) !== "on" ? g = r.nextBlocked : E(T.block_solar) === "on" ? g = r.nextSolarBlocked : S ? g = r.nextWindow(S) : (e.soc ?? 0) < t.num.battery.full && e.soc !== void 0 ? g = r.nextBattery(w) : g = r.nextSurplus(w);
    }
    const y = l ? l.today ? st(l.at) : `${zs(l.at)} ${st(l.at)}` : void 0, v = l ? [
      ...l.soc !== void 0 ? [r.atEnd(W(l.soc))] : [],
      ...l.kwh !== void 0 ? [r.delivered(`${O(l.kwh, 1)} kWh`)] : []
    ] : [], b = l?.soc !== void 0 && d !== void 0 && l.soc - d >= 2 ? r.socDrop(W(l.soc), W(d)) : void 0, p = this._carTimeline, f = p?.status === "ready" ? p.rows : [], x = f.length ? f.map(($) => m`<li class="ev"><time>${st($.at)}</time><span class="line" aria-hidden="true"></span><span class="t"><b>${$.title}</b>${$.detail.length ? m`<span>${$.detail.join(" · ")}</span>` : _}</span></li>`) : p?.status === "loading" || p?.status === "error" ? m`<li class="ev"><time></time><span class="line" aria-hidden="true"></span><span class="t"><span>${p.status === "error" ? r.error : r.loading}</span></span></li>` : l ? m`<li class="ev"><time>${y}</time><span class="line" aria-hidden="true"></span><span class="t"><b>${r.lastEnd(y, l.why)}</b>${v.length ? m`<span>${v.join(" · ")}</span>` : _}</span></li>` : m`<li class="ev"><time></time><span class="line" aria-hidden="true"></span><span class="t"><span>${r.empty}</span></span></li>`;
    return m`<ed-sheet open .heading=${r.heading} .closeLabel=${i.close} @hdk-close=${() => this._carInfo = !1}><div class="pop car-info">
        <ol class="timeline" aria-label=${r.today}>
          ${x}
          <li class="ev now"><span class="when">${r.now}</span><span class="line" aria-hidden="true"></span><span class="t">${this.stateLine(s, n)}${d !== void 0 ? m`<span>${i.car.info.timeline.soc(W(d))}</span>` : _}${b ? m`<span>${b}</span>` : _}</span></li>
          <li class="ev next"><span class="when">${r.next}</span><span class="line" aria-hidden="true"></span><span class="t"><span class="next-text">${g}</span></span></li>
        </ol>
      </div></ed-sheet>`;
  }
  /** Opens „Co se děje s autem“ and reads today's history of the car from the recorder. */
  async openCarInfo(t) {
    this._carInfo = !0;
    const e = this.hass, s = t.entities.wallbox, n = { boost: s.boost, mode: s.mode, status: s.status, end: s.last_end, soc: t.entities.car.state_of_charge, target: s.target_boost }, o = Object.values(n).filter((r) => !!r);
    if (!e || !o.length) return;
    this._carTimeline = { status: "loading", rows: this._carTimeline?.rows ?? [] };
    const i = new Date(this._now);
    i.setHours(0, 0, 0, 0);
    try {
      const r = await Xs(e, o, i.getTime() - 36e5, Date.now()), l = {};
      for (const [d, h] of Object.entries(n))
        h && (l[d] = (r[h] ?? []).map((c) => ({ at: c.time, state: c.state })));
      this._carTimeline = { status: "ready", rows: zi(l, i.getTime(), this.t, (d) => W(d), (d) => st(d)) };
    } catch {
      this._carTimeline = { status: "error", rows: [] };
    }
  }
  renderCarSources(t, e, s, n) {
    const o = this.t, i = o.source, r = t.loadShare.car, l = yt.filter((c) => r[c] > 4e-3), d = Ho(l.map((c) => r[c])), h = (c) => c === "grid" && !n && r.grid > e.grid_deviation_share / 100 ? "var(--ed-warning)" : `var(${Jt[c]})`;
    return m`<div class="mix">
        <div class="mix-head"><span>${o.car.sourcesTitle}</span><span>${s}</span></div>
        <div class="mix-bar" aria-hidden="true">${l.map((c) => m`<div style="flex:${r[c]} 1 0;background:${h(c)}"></div>`)}</div>
        <p class="mix-legend" role="group" aria-label=${o.car.sourcesLabel}>
          ${l.map((c, u) => m`<span><i style="background:${h(c)}"></i>${i[c]}<em>${W(d[u])}</em></span>`)}
        </p>
      </div>`;
  }
  /** Charging power in boost: the card shows the total of all phases, the entity holds the power of one phase. */
  /** „Rozjezd z přetoku“: the START of the AZ Router per phase × phases, written back ÷ phases (100 W per phase steps). */
  renderStartField(t, e) {
    const s = this.t, { phases: n, start_min: o, start_max: i } = t.num.wallbox, r = V(this.hass, e), l = r === void 0 ? void 0 : r * n / 1e3, d = 100 * n / 1e3, h = o / 1e3, c = i / 1e3;
    return m`<div class="field">
          <span class="field-label">${s.car.start}</span><span class="field-value">${l === void 0 ? C : O(l, 1)}<small> kW</small></span>
          <ed-slider
            .min=${h} .max=${c} .step=${d} .tickStep=${c * 2} .value=${l ?? h}
            label=${s.car.startLabel} valueText=${l === void 0 ? s.noData : `${O(l, 1)} kW`}
            minLabel="${O(h, 1)} kW" maxLabel="${O(c, 1)} kW"
            ?disabled=${l === void 0}
            @hdk-change=${(u) => this.setNumber(e, Math.round(u.detail.value * 1e3 / n / 100) * 100, s.car.start)}
          ></ed-slider>
          <p class="hint">${s.car.startHint}</p>
        </div>`;
  }
  renderPowerField(t) {
    const e = t.entities.wallbox.charging_power;
    if (!e) return _;
    const { phases: s, power_min: n, power_max: o, power_step: i } = t.num.wallbox, r = pt(this.hass, e), l = V(this.hass, e), d = l === void 0 ? void 0 : l * s / 1e3;
    let h = n / 1e3, c = o / 1e3;
    const u = Tt(r, "min"), g = Tt(r, "max");
    return u !== void 0 && (h = Math.max(h, u * s / 1e3)), g !== void 0 && (c = Math.min(c, g * s / 1e3)), m`<div class="field">
          <span class="field-label">${this.t.car.power}</span><span class="field-value">${d === void 0 ? C : O(d, 1)}<small> kW</small></span>
          <ed-slider
            .min=${h} .max=${c} .step=${i / 1e3} .value=${d ?? h}
            label=${this.t.car.powerLabel} valueText=${d === void 0 ? this.t.noData : `${O(d, 1)} kW`}
            minLabel="${O(h, 1)} kW" maxLabel="${O(c, 1)} kW"
            ?disabled=${d === void 0}
            @hdk-change=${(y) => this.setNumber(e, Math.round(y.detail.value * 1e3 / s), this.t.car.power)}
          ></ed-slider>
        </div>`;
  }
  renderWallboxGroup(t, e, s, n, o) {
    const i = this.t, r = t.entities.wallbox, l = !!this._open.wallbox, d = !!(r.block_charging || r.priority), h = e.carLink, c = s ? (
      // The power is once, at „Odkud auto nabíjí“ (uživatel 16. 11. 2026: „dole ve Wallbox kartě nechat jen stav a poslední aktualizaci“).
      m`${i.wallbox.charging}`
    ) : h === "connected" || h === "charging" ? m`${i.wallbox.idle}` : h === "disconnected" ? m`${i.wallbox.disconnected}` : m`${C}`, u = to(it(this.hass, t.entities.car.last_message), this._now, i), g = s ? void 0 : this.lastEnd(t), y = [c, ...g ?? [], ...u ? [i.wallbox.fromCar(u)] : []], v = this.shown(r.block_charging), b = this.shown(r.priority);
    return m`<ul class="group">
        <li class=${l ? "open" : ""}>
          <button type="button" class="row row-btn" aria-expanded=${l ? "true" : "false"} ?disabled=${!d} @click=${() => this.toggle("wallbox")}>
            <span class="badge" aria-hidden="true" style=${s ? `--bc:${n}` : ""}><svg viewBox="0 0 24 24"><path d=${et.wallbox}></path></svg></span>
            <span class="row-text"><span class="row-title">${i.wallbox.title}</span><span class="row-sub wrap">${y.length > 1 ? Ct(y) : c}</span></span>
            <span></span>
            ${d ? m`<svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path d=${et.expand}></path></svg>` : m`<span></span>`}
          </button>
          ${d ? m`<div class="fold ${l ? "open" : ""}" ?inert=${!l}><div>
                ${r.block_charging ? this.switchRow(i.wallbox.block, r.block_charging, v === "on" ? i.wallbox.blockOn : i.wallbox.blockOff, v === "on") : _}
                ${r.priority ? this.switchRow(i.wallbox.priority, r.priority, b === "on" ? i.wallbox.priorityOn : i.wallbox.priorityOff, !1) : _}
              </div></div>` : _}
        </li>
      </ul>`;
  }
}, He = 45, zt = 46, Oi = 62, Ni = 58;
function ca(a, t) {
  let e = 1;
  for (; e < a.length - 1 && t > a[e].temp; ) e++;
  const s = a[e - 1], n = a[e], o = Math.max(0, Math.min(1, (t - s.temp) / (n.temp - s.temp))), i = (d) => [1, 3, 5].map((h) => parseInt(d.slice(h, h + 2), 16)), r = i(s.color), l = i(n.color);
  return `rgb(${[0, 1, 2].map((d) => Math.round(r[d] + (l[d] - r[d]) * o)).join(",")})`;
}
const be = (a, t) => {
  const e = (135 + 270 * a) * Math.PI / 180;
  return [Oi + t * Math.cos(e), Ni + t * Math.sin(e)];
}, Hi = (a, t) => {
  const [e, s] = be(a, zt), [n, o] = be(t, zt);
  return `M${e.toFixed(2)} ${s.toFixed(2)} A${zt} ${zt} 0 0 1 ${n.toFixed(2)} ${o.toFixed(2)}`;
};
function Ri(a, t, e, s) {
  const n = a === void 0 ? 0 : Math.max(0, Math.min(1, (a - t) / (e - t))), [o, i] = be(0, zt), [r, l] = be(0.5, zt), [d, h] = be(1, zt), c = (b, p) => `A${zt} ${zt} 0 0 1 ${b.toFixed(2)} ${p.toFixed(2)}`, u = K`<path d=${`M${o.toFixed(2)} ${i.toFixed(2)} ${c(r, l)} ${c(d, h)}`} fill="none" stroke="var(--ed-gauge-track)" stroke-width="10" stroke-linecap="round"></path>`, g = Array.from({ length: He }, (b, p) => {
    const f = (p + 0.5) / He;
    return a === void 0 || f > n ? null : K`<path d=${Hi(p / He, Math.min(1, (p + 1) / He + 4e-3))} fill="none" stroke=${ca(s, t + f * (e - t))} stroke-width="10"></path>`;
  }), [y, v] = be(n, zt);
  return K`<svg viewBox="0 0 124 112" width="108" height="98" aria-hidden="true">
    ${u}${g}
    ${a !== void 0 && n > 0 ? K`<circle cx=${o.toFixed(1)} cy=${i.toFixed(1)} r="5" fill=${ca(s, t)}></circle>` : null}
    ${a !== void 0 && n >= 0.99 ? K`<circle cx=${d.toFixed(1)} cy=${h.toFixed(1)} r="5" fill=${ca(s, e)}></circle>` : null}
    ${a === void 0 ? null : K`<circle class="knob" cx=${y.toFixed(1)} cy=${v.toFixed(1)} r="6.5" fill="#ffffff" stroke="var(--ed-tile)" stroke-width="2.5"></circle>`}
  </svg>`;
}
const Pi = (a) => class extends a {
  renderWater(t, e) {
    const s = this.t, n = t.entities, o = t.num.flows, i = Q(e.boil, o.idle_threshold), r = Ma(e.loadShare.boil, o, s), l = this.sourceColor(r), h = this.shown(n.boiler.boost) === "on", c = Sa([i ? e.boil : void 0], o.kw_from);
    let u;
    if (i) u = [s.water.boilerHeats(r.text), ...h ? [this.boostMark()] : []];
    else if (e.boil !== void 0) {
      const g = h ? void 0 : Ci((y) => it(this.hass, y), t, e, s, this._now);
      u = [s.water.noHeating, ...h ? [this.boostMark()] : g ? [g] : []];
    }
    return m`<section class="panel" aria-labelledby="h-water">
        <div class="head"><h2 id="h-water">${this.pickText(t.titles.water) ?? s.titles.water}</h2>${this.stateLine(u, i ? l : void 0)}</div>
        <div class="water">
          ${this.renderBoilerTile(t, e, i, l, c)} ${this.renderMixing(t)} ${this.renderTankTile(t)}
        </div>
      </section>`;
  }
  /** The common frame of a water tile: the gauge on the left, name, state and main control on the right. */
  gauge(t, e, s, n, o, i = !1) {
    return m`<div class="arc" role="img" aria-label=${o}>
        ${Ri(t, e, s, n.tempScale)}
        <div class="arc-num ${i ? "dim" : ""}"><b class=${t === void 0 ? "nodata" : ""}>${t === void 0 ? C : O(t)}</b>${t === void 0 ? m`<span class="sr-only">${this.t.noData}</span>` : m`<span>°C</span>`}</div>
        <span class="arc-min" aria-hidden="true">${O(e)}</span><span class="arc-max" aria-hidden="true">${O(s)}</span>
      </div>`;
  }
  renderBoilerTile(t, e, s, n, o) {
    const i = this.t, r = t.entities.boiler, l = this.shown(r.boost), d = l === "on", h = V(this.hass, r.target_temperature), c = V(this.hass, r.boost_target_temperature), u = d ? c : h, g = t.num.water.gauge_min, y = Math.max(t.num.water.gauge_max, h ?? 0), v = e.boilTemp, b = !!this._open.targets, p = !!(r.target_temperature || r.boost_target_temperature), f = i.water.boilerLabel(
      v === void 0 ? i.noData : `${O(v)} °C`,
      s ? i.water.heatingWith(rt(e.boil, o)) : i.water.notHeating,
      u === void 0 ? void 0 : `${O(u)} °C`,
      O(g),
      `${O(y)} °C`
    );
    return m`<div class="source">
        <div class="source-top">
          ${this.gauge(v, g, y, t, f)}
          <div class="source-body">
            <div>
              <div class="source-title">${i.water.boilerTitle}</div>
              <div class="source-line">${Ct([
      m`<span class="src ${s ? "tinted" : ""}" style="--c:${s ? n : "var(--ed-secondary)"}">${s ? rt(e.boil, o) : e.boil === void 0 ? this.noData() : i.water.notHeating}</span>`,
      ...u === void 0 ? [] : [m`<span class="dim">${i.water.target(`${O(u)} °C`)}</span>`]
    ])}</div>
            </div>
            ${r.boost ? m`<ed-segmented
                  compact guarded .options=${this.boostOptions} .value=${l ?? ""} .pending=${this.isPending(r.boost)} label=${i.water.boostMode} .hint=${i.hint.holdDragOrDouble} ?disabled=${l === void 0}
                  .holdMs=${t.num.ui.hold_ms} .doubleTapMs=${t.num.ui.double_tap_ms} .hintSeconds=${t.num.ui.hint_seconds}
                  @hdk-select=${(x) => this.setBoost("boiler", x.detail.value === "on")}
                ></ed-segmented>` : _}
          </div>
        </div>
        ${p ? m`<div class="subrow">
              <button type="button" class="rowbtn" aria-expanded=${b ? "true" : "false"} @click=${() => this.toggle("targets")}>
                <span class="rowbtn-title">${i.water.targets}</span>
                <span class="rowbtn-value">${Ct([
      // On two lines both targets have the unit (uživatel 12. 11. 2026: „A °C bude na obou“).
      m`${i.water.targetFlow} <b>${h === void 0 ? this.noData() : m`${O(h)}<span class="joined-only"> °C</span>`}</b>`,
      m`${i.water.targetBoost} <b>${c === void 0 ? this.noData() : `${O(c)} °C`}</b>`
    ], { whole: !0 })}</span>
                <svg class="chevron ${b ? "turned" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path d=${et.expand}></path></svg>
              </button>
              <div class="fold ${b ? "open" : ""}" ?inert=${!b}><div>${this.renderTargets(t, h, c)}</div></div>
            </div>` : _}
      </div>`;
  }
  /** The two targets of the boiler: Přetoky may not be below Boost (CURRENT_SPEC.md, Cíle ohřevu). */
  renderTargets(t, e, s) {
    const n = this.t, o = t.entities.boiler, i = t.num.boiler, r = (l, d, h, c, u, g) => {
      if (!l) return _;
      const y = pt(this.hass, l);
      let v = i.target_min, b = i.target_max;
      const p = Tt(y, "min"), f = Tt(y, "max");
      return p !== void 0 && (v = Math.max(v, p)), f !== void 0 && (b = Math.min(b, f)), u !== void 0 && (v = Math.max(v, u)), g !== void 0 && (b = Math.min(b, g)), m`<div class="field">
          <span class="field-label">${h}<span class="hint">${c}</span></span><span class="field-value">${d === void 0 ? C : O(d)}<small> °C</small></span>
          <ed-slider
            .min=${v} .max=${b} .step=${i.target_step} .value=${d ?? v}
            label=${n.water.targetSliderLabel(h)} valueText=${d === void 0 ? n.noData : n.water.targetSliderSpoken(`${d} °C`, h)}
            minLabel="${O(v)} °C" maxLabel="${O(b)} °C"
            ?disabled=${d === void 0}
            @hdk-change=${(x) => this.setNumber(l, x.detail.value, n.water.targetWhat(h))}
          ></ed-slider>
        </div>`;
    };
    return m`<div class="detail">
        ${r(o.target_temperature, e, n.water.targetFlow, n.water.targetFlowHint, s, void 0)}
        ${r(o.boost_target_temperature, s, n.water.targetBoost, n.water.targetBoostHint, void 0, e)}
        <p class="hint">${n.water.targetsRule}</p>
      </div>`;
  }
  /** Mixing: a capsule between the two tiles, joined to them by lines (solid when on, dotted when off). */
  renderMixing(t) {
    const e = t.entities.mixing;
    if (!e.valve_c1 && !e.valve_c2) return _;
    const s = so(this.shown(e.valve_c1), this.shown(e.valve_c2)), n = s === "on", o = !!(e.valve_c1 && e.valve_c2), i = s === "unclear" ? this.t.water.mixingUnclear : s === void 0 ? this.t.noData : "";
    return m`
        <div class="link ${n ? "on" : ""}" aria-hidden="true"></div>
        <div class="mixcap" role="group" aria-labelledby="l-mix">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M12 2.5 C12 2.5 5.5 10 5.5 15 A6.5 6.5 0 0 0 12 21.5 Z" fill=${n ? t.colors.cold : "var(--ed-off)"}></path>
            <path d="M12 2.5 C12 2.5 18.5 10 18.5 15 A6.5 6.5 0 0 1 12 21.5 Z" fill=${n ? t.colors.hot : "var(--ed-off)"}></path>
          </svg>
          <span class="mixcap-text"><span id="l-mix" style=${n ? "" : "color:var(--ed-secondary)"}>${this.t.water.mixing}</span>${i ? m`<span class="mixcap-note">${i}</span>` : _}</span>
          <ed-switch
            guarded hintPlacement="above" label=${this.t.water.mixing} .hint=${this.t.hint.holdOrDouble} .checked=${n} ?disabled=${s === void 0 || !o}
            .holdMs=${t.num.ui.hold_ms} .doubleTapMs=${t.num.ui.double_tap_ms} .hintSeconds=${t.num.ui.hint_seconds}
            @hdk-toggle=${(r) => this.setMixing(r.detail.checked ? "on" : "off")}
          ></ed-switch>
        </div>
        <div class="link ${n ? "on" : ""}" aria-hidden="true"></div>`;
  }
  renderTankTile(t) {
    const e = this.t, s = t.entities.tank, n = t.num.tank, o = s.water_heater, i = pt(this.hass, o), r = this.shown(o), l = r === "off", d = r === "heat", h = Tt(i, "temperature"), c = this._tankTemp, u = c && c.id === o ? c.value : h, g = t.num.water.gauge_min, y = Math.max(t.num.water.gauge_max, V(this.hass, t.entities.boiler.target_temperature) ?? 0), v = l ? n.temp_min : u, b = Array.isArray(i?.attributes?.operation_list) ? i.attributes.operation_list : Object.keys(e.tank.modes), p = Object.keys(e.tank.modes).filter((A) => b.includes(A)).map((A) => ({ value: A, label: e.tank.modes[A] })), f = !!this._open.tank, { min: x, max: $ } = this.tankRange(t), w = r === void 0 ? C : e.tank.modes[r] ?? r, E = l ? e.tank.keepsMinimum : d ? void 0 : e.tank.byPlan, T = v === void 0 ? this.noData() : m`<b class=${l ? "off" : ""}>${O(l ? n.temp_min : v)} °C</b>`, S = e.tank.label(
      v === void 0 ? e.tank.settingNoData : l ? e.tank.settingOff(`${O(n.temp_min)} °C`) : e.tank.settingSet(`${O(v)} °C`),
      w,
      O(g),
      `${O(y)} °C`
    );
    return m`<div class="source">
        <div class="source-top">
          ${this.gauge(v, g, y, t, S, l)}
          <div class="source-body">
            <div>
              <div class="source-title">${e.tank.title}</div>
              <div class="source-line">${Ct([m`<span class="src" style="--c:${d ? "var(--ed-text)" : "var(--ed-secondary)"}">${r === void 0 ? this.noData() : w}</span>`, ...r === void 0 || E === void 0 ? [] : [m`<span class="dim">${E}</span>`]])}</div>
            </div>
            ${o ? m`<ed-segmented compact .options=${p} .value=${r ?? ""} .pending=${this.isPending(o)} label=${e.tank.modeLabel} ?disabled=${r === void 0} @hdk-select=${(A) => this.setTank(o, A.detail.value)}></ed-segmented>` : _}
          </div>
        </div>
        ${o ? m`<div class="subrow">
              <button type="button" class="rowbtn" aria-expanded=${f ? "true" : "false"} @click=${() => this.toggle("tank")}>
                <span class="rowbtn-title">${e.tank.temperature}</span>
                <span class="rowbtn-value">${T}</span>
                <svg class="chevron ${f ? "turned" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path d=${et.expand}></path></svg>
              </button>
              <div class="fold ${f ? "open" : ""}" ?inert=${!f}><div>
                <div class="detail">
                  <div class="field ${l ? "off" : ""}">
                    <span class="field-label">${e.tank.temperature}<span class="hint">${l ? e.tank.hintOff : d ? e.tank.hintManual : e.tank.hintPlan}</span></span>
                    <span class="field-value">${v === void 0 ? C : O(v)}<small> °C</small></span>
                    <ed-slider
                      .min=${x} .max=${$} .step=${n.temp_step} .tickStep=${5} .value=${v ?? x}
                      label=${e.tank.sliderLabel} valueText=${u === void 0 ? e.noData : e.tank.sliderSpoken(`${u} °C`)}
                      minLabel="${O(x)} °C" maxLabel="${O($)} °C"
                      ?disabled=${u === void 0 || l}
                      @hdk-change=${(A) => this.setTankTemperature(o, A.detail.value, r)}
                    ></ed-slider>
                  </div>
                </div>
              </div></div>
            </div>` : _}
      </div>`;
  }
}, Ra = class Ra extends Pi(Bi(ji(ki(gi(Jo(Fo(X))))))) {
  // ----------------------------------------------------------------- render
  render() {
    const t = this._config;
    if (!t) return _;
    const e = eo(this.hass, t, this.t), s = t.colors, n = `--ed-sun:${s.sun};--ed-battery:${s.battery};--ed-grid:${s.grid};--ed-house:${s.house};--ed-car:${s.car};--ed-boiler:${s.boiler};--ed-discharge:${s.discharge};--ed-accent:${s.accent};--ed-warning:${s.warning};--ed-off:${s.neutral}`;
    return this._batDetail ? m`<div class="page" style=${n} @keydown=${this.onKey}>${this.renderBatteryDetail(t, e)}</div>` : this._houseDetail ? m`<div class="page" style=${n} @keydown=${this.onKey}>${this.renderHouseDetail(t, e)}</div>` : this._sunDetail ? m`<div class="page" style=${n} @keydown=${this.onKey}>${this.renderSunDetail(t, e)}</div>` : m`<div class="page" style=${n} @keydown=${this.onKey}>
      <!-- No title: the name of the dashboard is already at the top (uživatel 12. 11. 2026: „nechci title … To zrus“). -->
      ${this.renderAlerts(t, e)} ${this.renderElectricity(t, e)} ${this.renderCar(t, e)}
      ${this.renderWater(t, e)}
      <p class="feedback" aria-live="polite">${this._feedback}</p>
    </div>`;
  }
};
Ra.styles = [Ls, lo];
let ua = Ra;
Bn("ed");
customElements.get("ha-energie-dashboard") || customElements.define("ha-energie-dashboard", ua);
window.customCards = window.customCards ?? [];
window.customCards.some((a) => a.type === "ha-energie-dashboard") || window.customCards.push({
  type: "ha-energie-dashboard",
  name: "Energie Dashboard",
  // The card picker has no `hass` yet: the language Home Assistant set on the page.
  description: Ue(Pn()).t.cardDescription,
  preview: !1
});
console.info("%c ENERGIE-DASHBOARD %c 0.8.1 · 2026-12-23 14:20 UTC · po 89f90ed ", "color:#000;background:#FFD60A;font-weight:700", "color:inherit");
