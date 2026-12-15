var Nt=Object.defineProperty;var Ht=Object.getOwnPropertyDescriptor;var m=(r,t,e,s)=>{for(var i=s>1?void 0:s?Ht(t,e):t,o=r.length-1,n;o>=0;o--)(n=r[o])&&(i=(s?n(t,e,i):n(i))||i);return s&&i&&Nt(t,e,i),i};var O=globalThis,q=O.ShadowRoot&&(O.ShadyCSS===void 0||O.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,F=Symbol(),at=new WeakMap,C=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==F)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(q&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=at.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&at.set(e,t))}return t}toString(){return this.cssText}},lt=r=>new C(typeof r=="string"?r:r+"",void 0,F),B=(r,...t)=>{let e=r.length===1?r[0]:t.reduce((s,i,o)=>s+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[o+1],r[0]);return new C(e,r,F)},ct=(r,t)=>{if(q)r.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=O.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,r.appendChild(s)}},G=q?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return lt(e)})(r):r;var{is:Ut,defineProperty:It,getOwnPropertyDescriptor:Ot,getOwnPropertyNames:qt,getOwnPropertySymbols:jt,getPrototypeOf:Vt}=Object,j=globalThis,ht=j.trustedTypes,Dt=ht?ht.emptyScript:"",zt=j.reactiveElementPolyfillSupport,T=(r,t)=>r,M={toAttribute(r,t){switch(t){case Boolean:r=r?Dt:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},V=(r,t)=>!Ut(r,t),pt={attribute:!0,type:String,converter:M,reflect:!1,useDefault:!1,hasChanged:V};Symbol.metadata??=Symbol("metadata"),j.litPropertyMetadata??=new WeakMap;var y=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=pt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&It(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:o}=Ot(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:i,set(n){let l=i?.call(this);o?.call(this,n),this.requestUpdate(t,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??pt}static _$Ei(){if(this.hasOwnProperty(T("elementProperties")))return;let t=Vt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(T("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(T("properties"))){let e=this.properties,s=[...qt(e),...jt(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(G(i))}else t!==void 0&&e.push(G(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ct(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let o=(s.converter?.toAttribute!==void 0?s.converter:M).toAttribute(e,s.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let o=s.getPropertyOptions(i),n=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:M;this._$Em=i;let l=n.fromAttribute(e,o.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,e,s,i=!1,o){if(t!==void 0){let n=this.constructor;if(i===!1&&(o=this[t]),s??=n.getPropertyOptions(t),!((s.hasChanged??V)(o,e)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:o},n){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),o!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,o]of s){let{wrapped:n}=o,l=this[i];n!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,o,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[T("elementProperties")]=new Map,y[T("finalized")]=new Map,zt?.({ReactiveElement:y}),(j.reactiveElementVersions??=[]).push("2.1.2");var et=globalThis,dt=r=>r,D=et.trustedTypes,ut=D?D.createPolicy("lit-html",{createHTML:r=>r}):void 0,vt="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,$t="?"+$,Wt=`<${$t}>`,w=document,L=()=>w.createComment(""),N=r=>r===null||typeof r!="object"&&typeof r!="function",st=Array.isArray,Zt=r=>st(r)||typeof r?.[Symbol.iterator]=="function",K=`[ 	
\f\r]`,R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_t=/-->/g,mt=/>/g,A=RegExp(`>|${K}(?:([^\\s"'>=/]+)(${K}*=${K}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),gt=/'/g,ft=/"/g,bt=/^(?:script|style|textarea|title)$/i,it=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),h=it(1),xt=it(2),he=it(3),k=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),yt=new WeakMap,S=w.createTreeWalker(w,129);function At(r,t){if(!st(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return ut!==void 0?ut.createHTML(t):t}var Ft=(r,t)=>{let e=r.length-1,s=[],i,o=t===2?"<svg>":t===3?"<math>":"",n=R;for(let l=0;l<e;l++){let a=r[l],d,_,p=-1,f=0;for(;f<a.length&&(n.lastIndex=f,_=n.exec(a),_!==null);)f=n.lastIndex,n===R?_[1]==="!--"?n=_t:_[1]!==void 0?n=mt:_[2]!==void 0?(bt.test(_[2])&&(i=RegExp("</"+_[2],"g")),n=A):_[3]!==void 0&&(n=A):n===A?_[0]===">"?(n=i??R,p=-1):_[1]===void 0?p=-2:(p=n.lastIndex-_[2].length,d=_[1],n=_[3]===void 0?A:_[3]==='"'?ft:gt):n===ft||n===gt?n=A:n===_t||n===mt?n=R:(n=A,i=void 0);let v=n===A&&r[l+1].startsWith("/>")?" ":"";o+=n===R?a+Wt:p>=0?(s.push(d),a.slice(0,p)+vt+a.slice(p)+$+v):a+$+(p===-2?l:v)}return[At(r,o+(r[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},H=class r{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let o=0,n=0,l=t.length-1,a=this.parts,[d,_]=Ft(t,e);if(this.el=r.createElement(d,s),S.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=S.nextNode())!==null&&a.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(vt)){let f=_[n++],v=i.getAttribute(p).split($),I=/([.?@])?(.*)/.exec(f);a.push({type:1,index:o,name:I[2],strings:v,ctor:I[1]==="."?J:I[1]==="?"?Q:I[1]==="@"?X:P}),i.removeAttribute(p)}else p.startsWith($)&&(a.push({type:6,index:o}),i.removeAttribute(p));if(bt.test(i.tagName)){let p=i.textContent.split($),f=p.length-1;if(f>0){i.textContent=D?D.emptyScript:"";for(let v=0;v<f;v++)i.append(p[v],L()),S.nextNode(),a.push({type:2,index:++o});i.append(p[f],L())}}}else if(i.nodeType===8)if(i.data===$t)a.push({type:2,index:o});else{let p=-1;for(;(p=i.data.indexOf($,p+1))!==-1;)a.push({type:7,index:o}),p+=$.length-1}o++}}static createElement(t,e){let s=w.createElement("template");return s.innerHTML=t,s}};function E(r,t,e=r,s){if(t===k)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,o=N(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(r),i._$AT(r,e,s)),s!==void 0?(e._$Co??=[])[s]=i:e._$Cl=i),i!==void 0&&(t=E(r,i._$AS(r,t.values),i,s)),t}var Y=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??w).importNode(e,!0);S.currentNode=i;let o=S.nextNode(),n=0,l=0,a=s[0];for(;a!==void 0;){if(n===a.index){let d;a.type===2?d=new U(o,o.nextSibling,this,t):a.type===1?d=new a.ctor(o,a.name,a.strings,this,t):a.type===6&&(d=new tt(o,this,t)),this._$AV.push(d),a=s[++l]}n!==a?.index&&(o=S.nextNode(),n++)}return S.currentNode=w,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},U=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=E(this,t,e),N(t)?t===c||t==null||t===""?(this._$AH!==c&&this._$AR(),this._$AH=c):t!==this._$AH&&t!==k&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Zt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==c&&N(this._$AH)?this._$AA.nextSibling.data=t:this.T(w.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=H.createElement(At(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new Y(i,this),n=o.u(this.options);o.p(e),this.T(n),this._$AH=o}}_$AC(t){let e=yt.get(t.strings);return e===void 0&&yt.set(t.strings,e=new H(t)),e}k(t){st(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let o of t)i===e.length?e.push(s=new r(this.O(L()),this.O(L()),this,this.options)):s=e[i],s._$AI(o),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=dt(t).nextSibling;dt(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},P=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,o){this.type=1,this._$AH=c,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=c}_$AI(t,e=this,s,i){let o=this.strings,n=!1;if(o===void 0)t=E(this,t,e,0),n=!N(t)||t!==this._$AH&&t!==k,n&&(this._$AH=t);else{let l=t,a,d;for(t=o[0],a=0;a<o.length-1;a++)d=E(this,l[s+a],e,a),d===k&&(d=this._$AH[a]),n||=!N(d)||d!==this._$AH[a],d===c?t=c:t!==c&&(t+=(d??"")+o[a+1]),this._$AH[a]=d}n&&!i&&this.j(t)}j(t){t===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},J=class extends P{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===c?void 0:t}},Q=class extends P{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==c)}},X=class extends P{constructor(t,e,s,i,o){super(t,e,s,i,o),this.type=5}_$AI(t,e=this){if((t=E(this,t,e,0)??c)===k)return;let s=this._$AH,i=t===c&&s!==c||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==c&&(s===c||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},tt=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){E(this,t)}};var Bt=et.litHtmlPolyfillSupport;Bt?.(H,U),(et.litHtmlVersions??=[]).push("3.3.3");var St=(r,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let o=e?.renderBefore??null;s._$litPart$=i=new U(t.insertBefore(L(),o),o,void 0,e??{})}return i._$AI(r),i};var rt=globalThis,b=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=St(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return k}};b._$litElement$=!0,b.finalized=!0,rt.litElementHydrateSupport?.({LitElement:b});var Gt=rt.litElementPolyfillSupport;Gt?.({LitElement:b});(rt.litElementVersions??=[]).push("4.2.2");var wt=r=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(r,t)}):customElements.define(r,t)};var Kt={attribute:!0,type:String,converter:M,reflect:!1,hasChanged:V},Yt=(r=Kt,t,e)=>{let{kind:s,metadata:i}=e,o=globalThis.litPropertyMetadata.get(i);if(o===void 0&&globalThis.litPropertyMetadata.set(i,o=new Map),s==="setter"&&((r=Object.create(r)).wrapped=!0),o.set(e.name,r),s==="accessor"){let{name:n}=e;return{set(l){let a=t.get.call(this);t.set.call(this,l),this.requestUpdate(n,a,r,!0,l)},init(l){return l!==void 0&&this.C(n,void 0,r,l),l}}}if(s==="setter"){let{name:n}=e;return function(l){let a=this[n];t.call(this,l),this.requestUpdate(n,a,r,!0,l)}}throw Error("Unsupported decorator location: "+s)};function z(r){return(t,e)=>typeof e=="object"?Yt(r,t,e):((s,i,o)=>{let n=i.hasOwnProperty(o);return i.constructor.createProperty(o,s),n?Object.getOwnPropertyDescriptor(i,o):void 0})(r,t,e)}function g(r){return z({...r,state:!0,attribute:!1})}var Jt="music_assistant";function Qt(r){let t=typeof r=="number"?r:parseFloat(r??"");return Number.isNaN(t)?1/0:t}function ot(r,t){return r.series.find(e=>String(e.id)===String(t))?.index??null}function kt(r,t){let e=s=>Qt(ot(s,t));return[...r].sort((s,i)=>{let o=e(s),n=e(i);return o!==n?o<n?-1:1:(s.title??"").localeCompare(i.title??"")})}function Et(r){if(r==null||!Number.isFinite(r)||r<0)return"";let t=Math.round(r/60),e=Math.floor(t/60),s=t%60;return e===0?`${s}m`:s===0?`${e}h`:`${e}h ${s}m`}function Pt(r){let t=r.progress;if(t==null)return null;let e;return typeof t=="number"?e=t:t.position_seconds!=null&&r.duration_seconds?e=t.position_seconds/r.duration_seconds*100:e=t.percent,e==null||!Number.isFinite(e)?null:Math.min(100,Math.max(0,Math.round(e)))}function Ct(r){return Object.entries(r.entities??{}).filter(([t,e])=>t.startsWith("media_player.")&&e?.platform===Jt).map(([t])=>{let e=r.states[t];return{id:t,name:String(e?.attributes.friendly_name??t),state:e?.state??"unavailable"}}).sort((t,e)=>t.name.localeCompare(e.name))}function Tt(r,t){return{type:"call_service",domain:"media_player",service:"play_media",target:{entity_id:r},service_data:{media_content_id:t.ma_media_id,media_content_type:"audiobook"}}}function nt(r,t){let e=t.trim().toLowerCase();return!e||r.some(s=>(s??"").toLowerCase().includes(e))}function Z(r){return r instanceof Error?r.message:typeof r=="object"&&r!==null&&"message"in r?String(r.message):String(r)}var Xt=10,te=50;function Mt(r,t,e){let s=typeof e=="number"&&Number.isInteger(e)&&e>=1&&e<=te?e:Xt,i=r.length,o=Math.max(1,Math.ceil(i/s)),n=Math.min(o,Math.max(1,Number.isFinite(t)?Math.trunc(t):1)),l=(n-1)*s,a=r.slice(l,l+s);return{items:a,page:n,pageCount:o,start:i?l+1:0,end:l+a.length,total:i}}var Rt="bookorbit-card:player",ee=300,Lt=2,se=1800*1e3,ie=6e3,re={play:"M8,5.14V19.14L19,12.14L8,5.14Z",pause:"M14,19H18V5H14M6,19H10V5H6V19Z",prev:"M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z",next:"M16,18H18V6H16M6,18L14.5,12L6,6V18Z",back:"M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",close:"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",speaker:"M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4M12,20A4,4 0 0,1 8,16A4,4 0 0,1 12,12A4,4 0 0,1 16,16A4,4 0 0,1 12,20Z"},x=r=>h`<svg viewBox="0 0 24 24" aria-hidden="true">${xt`<path d=${re[r]}></path>`}</svg>`,u=class extends b{constructor(){super(...arguments);this._config={};this._page=1;this._series=null;this._open=null;this._books=null;this._results=null;this._query="";this._loading=!1;this._error="";this._picker=!1;this._pending=null;this._busy=null;this._playerId="";this._toast=null;this._failed=new Set;this._players=[];this._started=!1;this._loadedAt=0;this._token=0;this._onVisible=()=>{document.visibilityState==="visible"&&Date.now()-this._loadedAt>se&&this._reload()}}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config=e,this._playerId=this._readStored()}getCardSize(){return 6}static getStubConfig(){return{}}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisible),this._started&&this._reload()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisible),clearTimeout(this._searchTimer),clearTimeout(this._toastTimer)}shouldUpdate(e){if(e.size===1&&e.has("hass")){let s=e.get("hass");if(s&&s.entities===this.hass.entities&&this._players.every(i=>s.states[i.id]===this.hass.states[i.id]))return!1}return!0}willUpdate(e){this.hass&&(e.has("hass")&&(this._players=Ct(this.hass)),this._started||(this._started=!0,this._loadSeries()))}async _call(e,s={}){return(await this.hass.callWS({type:"call_service",domain:"bookorbit",service:e,service_data:s,return_response:!0})).response}async _guarded(e,s){let i=++this._token;this._loading=!0,this._error="";try{let o=await e();if(i!==this._token)return;s(o),this._loadedAt=Date.now()}catch(o){i===this._token&&(this._error=Z(o))}finally{i===this._token&&(this._loading=!1)}}_loadSeries(){return this._guarded(()=>this._call("get_series"),e=>{this._series=e.series,this._failed=new Set})}_loadBooks(e){return this._guarded(()=>this._call("get_library",{series:String(e.id)}),s=>{this._books=kt(s.audiobooks,e.id),this._failed=new Set})}async _runSearch(){let e=this._query.trim();if(e.length<Lt){this._results=null;return}await this._guarded(()=>this._call("get_library",{search:e}),s=>{this._results=s.audiobooks,this._failed=new Set})}_reload(){this.hass&&(this._open?this._loadBooks(this._open):(this._loadSeries(),this._results&&this._runSearch()))}_openSeries(e){this._open=e,this._books=null,this._results=null,this._query="",this._page=1,this._loadBooks(e)}_back(){this._open=null,this._books=null,this._query="",this._page=1,this._loadSeries()}_onSearch(e){this._query=e.target.value,this._page=1,clearTimeout(this._searchTimer),!this._open&&(this._searchTimer=setTimeout(()=>{this._runSearch()},ee))}_goToPage(e){this._page=e,this.updateComplete.then(()=>this.renderRoot.querySelector(".books")?.scrollIntoView?.({block:"start"}))}_choosePlayer(e){this._playerId=e.id;try{localStorage.setItem(Rt,e.id)}catch{}this._picker=!1;let s=this._pending;this._pending=null,s&&this._play(s)}_closePicker(){this._picker=!1,this._pending=null}_readStored(){try{return localStorage.getItem(Rt)??""}catch{return""}}_showToast(e,s=!1){this._toast={text:e,error:s},clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>this._toast=null,ie)}_player(){let e=s=>this._players.find(i=>i.id===s);return e(this._playerId)??e(this._config.default_player)}async _play(e){let s=this._player();if(!s){this._pending=e,this._picker=!0;return}this._busy=e.book_id;try{await this.hass.callWS(Tt(s.id,e)),this._showToast(`Playing ${e.title??"book"} on ${s.name}.`)}catch(i){this._showToast(`Could not play ${e.title??"book"}: ${Z(i)}`,!0)}finally{this._busy=null}}_control(e,s={}){this.hass.callWS({type:"call_service",domain:"media_player",service:e,target:{entity_id:this._player()?.id},service_data:s}).catch(i=>this._showToast(`Player error: ${Z(i)}`,!0))}_cover(e,s,i){return!e||this._failed.has(e)?h`<div class="cover ph" aria-hidden="true">${i.trim().charAt(0).toUpperCase()}</div>`:h`<img
      class="cover"
      src=${e}
      alt=${s}
      loading="lazy"
      @error=${()=>this._failed=new Set(this._failed).add(e)}
    />`}_bookRow(e,s){let i=e.title??"Untitled",o=s==null?null:ot(e,s),n=Pt(e),l=[Et(e.duration_seconds),n==null?"":`${n}% done`].filter(Boolean).join(" \xB7 ");return h`<li>
      <button class="book" @click=${()=>{this._play(e)}} aria-label=${`Play ${i}`}>
        ${this._cover(e.cover_url,`Cover of ${i}`,i)}
        <span class="text">
          <span class="title">${o!=null?h`<span class="idx">${o}.</span> `:c}${i}</span>
          ${e.authors.length?h`<span class="sub">${e.authors.join(", ")}</span>`:c}
          ${e.narrators.length?h`<span class="sub">Narrated by ${e.narrators.join(", ")}</span>`:c}
          ${l?h`<span class="sub">${l}</span>`:c}
          ${n==null?c:h`<span class="bar" aria-hidden="true"><span style="width:${n}%"></span></span>`}
        </span>
        <span class="go">${this._busy===e.book_id?h`<span class="sub">Starting…</span>`:x("play")}</span>
      </button>
    </li>`}_bookList(e,s){let i=Mt(e,this._page,this._config.page_size);return h`<ul class="books">${i.items.map(o=>this._bookRow(o,s))}</ul>${this._pager(i)}`}_pager(e){return e.pageCount<2?c:h`<nav class="pager" aria-label="Pagination">
      <button class="page-btn" ?disabled=${e.page<=1} @click=${()=>this._goToPage(e.page-1)} aria-label="Previous page">Previous</button>
      <span class="pages" aria-live="polite">
        <span class="title">Page ${e.page} of ${e.pageCount}</span>
        <span class="sub">${e.start} to ${e.end} of ${e.total}</span>
      </span>
      <button class="page-btn" ?disabled=${e.page>=e.pageCount} @click=${()=>this._goToPage(e.page+1)} aria-label="Next page">Next</button>
    </nav>`}_renderSeriesGrid(){let e=(this._series??[]).filter(i=>nt([i.name],this._query)),s=this._query.trim().length>=Lt;return h`
      ${e.length?h`<ul class="grid">
            ${e.map(i=>h`<li>
                <button class="tile" @click=${()=>this._openSeries(i)}>
                  ${this._cover(i.cover_url,`Cover of ${i.name??"series"}`,i.name??"?")}
                  <span class="title">${i.name??"Unnamed series"}</span>
                  <span class="sub">${i.book_count} ${i.book_count===1?"book":"books"}</span>
                </button>
              </li>`)}
          </ul>`:this._series&&!this._loading&&!s?h`<p class="note">No series found.</p>`:c}
      ${s&&this._results?h`<h3>Books</h3>
            ${this._results.length?this._bookList(this._results):h`<p class="note">No books found.</p>`}`:c}
    `}_renderBooks(){let e=this._open,s=(this._books??[]).filter(i=>nt([i.title,...i.authors,...i.narrators],this._query));return h`${s.length?this._bookList(s,e.id):this._books&&!this._loading?h`<p class="note">No books found.</p>`:c}`}_renderPicker(){return h`
      <div class="head">
        <h2>Choose a player</h2>
        <button class="icon" @click=${this._closePicker} aria-label="Close">${x("close")}</button>
      </div>
      ${this._players.length?h`<ul class="players">
            ${this._players.map(e=>h`<li>
                <button class="player" aria-pressed=${e.id===this._playerId} @click=${()=>this._choosePlayer(e)}>
                  ${x("speaker")}
                  <span class="text"><span class="title">${e.name}</span><span class="sub">${e.state}</span></span>
                </button>
              </li>`)}
          </ul>`:h`<p class="note">No Music Assistant players found.</p>`}
    `}_renderNowPlaying(){let e=this._player();if(!e)return c;let i=this.hass.states[e.id]?.attributes??{},o=e.state==="unavailable"||e.state==="unknown",n=typeof i.volume_level=="number"?Math.round(i.volume_level*100):0,l=typeof i.entity_picture=="string"?i.entity_picture:null,a=typeof i.media_title=="string"&&i.media_title?i.media_title:"Nothing playing",d=e.state==="playing";return h`<div class="now" role="group" aria-label="Now playing">
      ${this._cover(l,`Cover of ${a}`,a)}
      <span class="text"><span class="title">${a}</span><span class="sub">${e.name} · ${e.state}</span></span>
      <span class="ctl">
        <button class="icon" ?disabled=${o} @click=${()=>this._control("media_previous_track")} aria-label="Previous">${x("prev")}</button>
        <button class="icon main" ?disabled=${o} @click=${()=>this._control("media_play_pause")} aria-label=${d?"Pause":"Play"}>
          ${x(d?"pause":"play")}
        </button>
        <button class="icon" ?disabled=${o} @click=${()=>this._control("media_next_track")} aria-label="Next">${x("next")}</button>
      </span>
      <input
        class="vol"
        type="range"
        min="0"
        max="100"
        step="1"
        aria-label="Volume"
        ?disabled=${o}
        .value=${String(n)}
        @change=${_=>this._control("volume_set",{volume_level:Number(_.target.value)/100})}
      />
    </div>`}render(){if(!this.hass)return h`<ha-card></ha-card>`;let e=this._player();return h`<ha-card>
      ${this._picker?this._renderPicker():h`
            <div class="head">
              ${this._open?h`<button class="icon" @click=${this._back} aria-label="Back to all series">${x("back")}</button>`:c}
              <h2>${this._open?this._open.name??"Series":"Audiobooks"}</h2>
              <button class="who" @click=${()=>this._picker=!0}>
                ${x("speaker")}<span>${e?.name??"Choose player"}</span>
              </button>
            </div>
            <input
              class="search"
              type="search"
              placeholder=${this._open?"Search this series":"Search series and books"}
              aria-label="Search"
              .value=${this._query}
              @input=${this._onSearch}
            />
            ${this._error?h`<p class="note err" role="alert">${this._error}</p>`:c}
            ${this._loading?h`<p class="note" role="status">Loading…</p>`:c}
            ${this._open?this._renderBooks():this._renderSeriesGrid()}
          `}
      <div class="toast ${this._toast?.error?"err":""}" role=${this._toast?.error?"alert":"status"}>${this._toast?.text??""}</div>
      ${this._renderNowPlaying()}
    </ha-card>`}};u.styles=B`
    :host {
      display: block;
    }
    ha-card {
      display: block;
      padding: 12px;
      box-sizing: border-box;
      color: var(--primary-text-color);
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    button {
      font: inherit;
      color: inherit;
      background: none;
      border: 0;
      cursor: pointer;
      text-align: left;
    }
    button:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
      flex: none;
    }
    h2 {
      flex: 1;
      margin: 0;
      font-size: 1.2rem;
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    h3 {
      margin: 16px 0 4px;
      font-size: 1rem;
      font-weight: 500;
    }
    .head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }
    .icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      color: var(--primary-text-color);
    }
    .icon.main {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .who {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 44px;
      max-width: 50%;
      padding: 0 12px;
      border: 1px solid var(--divider-color);
      border-radius: 22px;
    }
    .who span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .search {
      width: 100%;
      box-sizing: border-box;
      min-height: 44px;
      padding: 0 12px;
      margin-bottom: 8px;
      font: inherit;
      color: var(--primary-text-color);
      background: var(--secondary-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
    }
    .note {
      margin: 12px 0;
      color: var(--secondary-text-color);
    }
    .err {
      color: var(--error-color, #db4437);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
      gap: 12px;
    }
    .tile {
      display: flex;
      flex-direction: column;
      gap: 4px;
      width: 100%;
    }
    .tile .title {
      font-size: 0.9rem;
    }
    .cover {
      display: block;
      width: 100%;
      aspect-ratio: 1;
      object-fit: cover;
      border-radius: 8px;
      background: var(--secondary-background-color);
    }
    .ph {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.6rem;
      color: var(--secondary-text-color);
      box-sizing: border-box;
      border: 1px solid var(--divider-color);
    }
    .book,
    .player {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      min-height: 56px;
      padding: 8px 0;
      border-bottom: 1px solid var(--divider-color);
    }
    .book .cover,
    .now .cover {
      width: 64px;
      flex: none;
    }
    .now .cover {
      width: 48px;
    }
    .text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .title {
      font-weight: 500;
      overflow-wrap: anywhere;
    }
    .now .title {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .idx {
      color: var(--secondary-text-color);
    }
    .sub {
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .bar {
      height: 4px;
      margin-top: 4px;
      background: var(--divider-color);
      border-radius: 2px;
      overflow: hidden;
    }
    .bar span {
      display: block;
      height: 100%;
      background: var(--primary-color);
    }
    .pager {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 12px;
    }
    .pages {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .page-btn {
      min-width: 88px;
      min-height: 44px;
      padding: 0 16px;
      text-align: center;
      border: 1px solid var(--divider-color);
      border-radius: 22px;
    }
    .player[aria-pressed="true"] {
      color: var(--primary-color);
    }
    .toast {
      min-height: 0;
      margin-top: 8px;
      font-size: 0.9rem;
      color: var(--secondary-text-color);
    }
    .toast:not(:empty) {
      padding: 8px 12px;
      border-radius: 8px;
      background: var(--secondary-background-color);
    }
    .toast.err {
      color: var(--error-color, #db4437);
    }
    .now {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 12px;
      margin-top: 12px;
      padding-top: 12px;
      border-top: 1px solid var(--divider-color);
    }
    .ctl {
      display: flex;
      gap: 4px;
    }
    .vol {
      flex: 1 1 100%;
      width: 100%;
      height: 32px;
      margin: 0;
      accent-color: var(--primary-color);
    }
    @media (min-width: 600px) {
      ha-card {
        padding: 16px;
      }
      .grid {
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      }
      .vol {
        flex: 0 1 160px;
      }
    }
  `,m([z({attribute:!1})],u.prototype,"hass",2),m([g()],u.prototype,"_config",2),m([g()],u.prototype,"_page",2),m([g()],u.prototype,"_series",2),m([g()],u.prototype,"_open",2),m([g()],u.prototype,"_books",2),m([g()],u.prototype,"_results",2),m([g()],u.prototype,"_query",2),m([g()],u.prototype,"_loading",2),m([g()],u.prototype,"_error",2),m([g()],u.prototype,"_picker",2),m([g()],u.prototype,"_pending",2),m([g()],u.prototype,"_busy",2),m([g()],u.prototype,"_playerId",2),m([g()],u.prototype,"_toast",2),m([g()],u.prototype,"_failed",2),u=m([wt("bookorbit-card")],u);window.customCards=window.customCards??[];window.customCards.push({type:"bookorbit-card",name:"BookOrbit",description:"Browse BookOrbit audiobooks by series and play them on a Music Assistant player."});export{u as BookOrbitCard};
