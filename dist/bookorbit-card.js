var ze=Object.defineProperty;var qe=Object.getOwnPropertyDescriptor;var h=(r,t,e,s)=>{for(var i=s>1?void 0:s?qe(t,e):t,o=r.length-1,n;o>=0;o--)(n=r[o])&&(i=(s?n(t,e,i):n(i))||i);return s&&i&&ze(t,e,i),i};var j=globalThis,D=j.ShadowRoot&&(j.ShadyCSS===void 0||j.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Q=Symbol(),_e=new WeakMap,L=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==Q)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(D&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=_e.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&_e.set(e,t))}return t}toString(){return this.cssText}},me=r=>new L(typeof r=="string"?r:r+"",void 0,Q),M=(r,...t)=>{let e=r.length===1?r[0]:t.reduce((s,i,o)=>s+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[o+1],r[0]);return new L(e,r,Q)},ge=(r,t)=>{if(D)r.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=j.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,r.appendChild(s)}},X=D?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return me(e)})(r):r;var{is:Oe,defineProperty:je,getOwnPropertyDescriptor:De,getOwnPropertyNames:Ve,getOwnPropertySymbols:We,getPrototypeOf:Fe}=Object,V=globalThis,fe=V.trustedTypes,Ge=fe?fe.emptyScript:"",Ze=V.reactiveElementPolyfillSupport,R=(r,t)=>r,H={toAttribute(r,t){switch(t){case Boolean:r=r?Ge:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},W=(r,t)=>!Oe(r,t),ve={attribute:!0,type:String,converter:H,reflect:!1,useDefault:!1,hasChanged:W};Symbol.metadata??=Symbol("metadata"),V.litPropertyMetadata??=new WeakMap;var y=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ve){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&je(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:o}=De(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:i,set(n){let c=i?.call(this);o?.call(this,n),this.requestUpdate(t,c,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ve}static _$Ei(){if(this.hasOwnProperty(R("elementProperties")))return;let t=Fe(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(R("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(R("properties"))){let e=this.properties,s=[...Ve(e),...We(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(X(i))}else t!==void 0&&e.push(X(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ge(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let o=(s.converter?.toAttribute!==void 0?s.converter:H).toAttribute(e,s.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let o=s.getPropertyOptions(i),n=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:H;this._$Em=i;let c=n.fromAttribute(e,o.type);this[i]=c??this._$Ej?.get(i)??c,this._$Em=null}}requestUpdate(t,e,s,i=!1,o){if(t!==void 0){let n=this.constructor;if(i===!1&&(o=this[t]),s??=n.getPropertyOptions(t),!((s.hasChanged??W)(o,e)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:o},n){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),o!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,o]of s){let{wrapped:n}=o,c=this[i];n!==!0||this._$AL.has(i)||c===void 0||this.C(i,void 0,o,c)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[R("elementProperties")]=new Map,y[R("finalized")]=new Map,Ze?.({ReactiveElement:y}),(V.reactiveElementVersions??=[]).push("2.1.2");var ne=globalThis,ye=r=>r,F=ne.trustedTypes,be=F?F.createPolicy("lit-html",{createHTML:r=>r}):void 0,ke="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,Pe="?"+$,Ke=`<${Pe}>`,k=document,U=()=>k.createComment(""),I=r=>r===null||typeof r!="object"&&typeof r!="function",ae=Array.isArray,Be=r=>ae(r)||typeof r?.[Symbol.iterator]=="function",ee=`[ 	
\f\r]`,N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,$e=/-->/g,xe=/>/g,A=RegExp(`>|${ee}(?:([^\\s"'>=/]+)(${ee}*=${ee}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Se=/'/g,Ae=/"/g,Ee=/^(?:script|style|textarea|title)$/i,le=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),l=le(1),Te=le(2),dt=le(3),P=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),we=new WeakMap,w=k.createTreeWalker(k,129);function Ce(r,t){if(!ae(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return be!==void 0?be.createHTML(t):t}var Ye=(r,t)=>{let e=r.length-1,s=[],i,o=t===2?"<svg>":t===3?"<math>":"",n=N;for(let c=0;c<e;c++){let a=r[c],d,g,u=-1,v=0;for(;v<a.length&&(n.lastIndex=v,g=n.exec(a),g!==null);)v=n.lastIndex,n===N?g[1]==="!--"?n=$e:g[1]!==void 0?n=xe:g[2]!==void 0?(Ee.test(g[2])&&(i=RegExp("</"+g[2],"g")),n=A):g[3]!==void 0&&(n=A):n===A?g[0]===">"?(n=i??N,u=-1):g[1]===void 0?u=-2:(u=n.lastIndex-g[2].length,d=g[1],n=g[3]===void 0?A:g[3]==='"'?Ae:Se):n===Ae||n===Se?n=A:n===$e||n===xe?n=N:(n=A,i=void 0);let b=n===A&&r[c+1].startsWith("/>")?" ":"";o+=n===N?a+Ke:u>=0?(s.push(d),a.slice(0,u)+ke+a.slice(u)+$+b):a+$+(u===-2?c:b)}return[Ce(r,o+(r[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},z=class r{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let o=0,n=0,c=t.length-1,a=this.parts,[d,g]=Ye(t,e);if(this.el=r.createElement(d,s),w.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=w.nextNode())!==null&&a.length<c;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(ke)){let v=g[n++],b=i.getAttribute(u).split($),O=/([.?@])?(.*)/.exec(v);a.push({type:1,index:o,name:O[2],strings:b,ctor:O[1]==="."?se:O[1]==="?"?ie:O[1]==="@"?re:T}),i.removeAttribute(u)}else u.startsWith($)&&(a.push({type:6,index:o}),i.removeAttribute(u));if(Ee.test(i.tagName)){let u=i.textContent.split($),v=u.length-1;if(v>0){i.textContent=F?F.emptyScript:"";for(let b=0;b<v;b++)i.append(u[b],U()),w.nextNode(),a.push({type:2,index:++o});i.append(u[v],U())}}}else if(i.nodeType===8)if(i.data===Pe)a.push({type:2,index:o});else{let u=-1;for(;(u=i.data.indexOf($,u+1))!==-1;)a.push({type:7,index:o}),u+=$.length-1}o++}}static createElement(t,e){let s=k.createElement("template");return s.innerHTML=t,s}};function E(r,t,e=r,s){if(t===P)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,o=I(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(r),i._$AT(r,e,s)),s!==void 0?(e._$Co??=[])[s]=i:e._$Cl=i),i!==void 0&&(t=E(r,i._$AS(r,t.values),i,s)),t}var te=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??k).importNode(e,!0);w.currentNode=i;let o=w.nextNode(),n=0,c=0,a=s[0];for(;a!==void 0;){if(n===a.index){let d;a.type===2?d=new q(o,o.nextSibling,this,t):a.type===1?d=new a.ctor(o,a.name,a.strings,this,t):a.type===6&&(d=new oe(o,this,t)),this._$AV.push(d),a=s[++c]}n!==a?.index&&(o=w.nextNode(),n++)}return w.currentNode=k,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},q=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=E(this,t,e),I(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==P&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Be(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&I(this._$AH)?this._$AA.nextSibling.data=t:this.T(k.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=z.createElement(Ce(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new te(i,this),n=o.u(this.options);o.p(e),this.T(n),this._$AH=o}}_$AC(t){let e=we.get(t.strings);return e===void 0&&we.set(t.strings,e=new z(t)),e}k(t){ae(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let o of t)i===e.length?e.push(s=new r(this.O(U()),this.O(U()),this,this.options)):s=e[i],s._$AI(o),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=ye(t).nextSibling;ye(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},T=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,o){this.type=1,this._$AH=p,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=p}_$AI(t,e=this,s,i){let o=this.strings,n=!1;if(o===void 0)t=E(this,t,e,0),n=!I(t)||t!==this._$AH&&t!==P,n&&(this._$AH=t);else{let c=t,a,d;for(t=o[0],a=0;a<o.length-1;a++)d=E(this,c[s+a],e,a),d===P&&(d=this._$AH[a]),n||=!I(d)||d!==this._$AH[a],d===p?t=p:t!==p&&(t+=(d??"")+o[a+1]),this._$AH[a]=d}n&&!i&&this.j(t)}j(t){t===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},se=class extends T{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===p?void 0:t}},ie=class extends T{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==p)}},re=class extends T{constructor(t,e,s,i,o){super(t,e,s,i,o),this.type=5}_$AI(t,e=this){if((t=E(this,t,e,0)??p)===P)return;let s=this._$AH,i=t===p&&s!==p||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==p&&(s===p||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},oe=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){E(this,t)}};var Je=ne.litHtmlPolyfillSupport;Je?.(z,q),(ne.litHtmlVersions??=[]).push("3.3.3");var Le=(r,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let o=e?.renderBefore??null;s._$litPart$=i=new q(t.insertBefore(U(),o),o,void 0,e??{})}return i._$AI(r),i};var ce=globalThis,f=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Le(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return P}};f._$litElement$=!0,f.finalized=!0,ce.litElementHydrateSupport?.({LitElement:f});var Qe=ce.litElementPolyfillSupport;Qe?.({LitElement:f});(ce.litElementVersions??=[]).push("4.2.2");var G=r=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(r,t)}):customElements.define(r,t)};var Xe={attribute:!0,type:String,converter:H,reflect:!1,hasChanged:W},et=(r=Xe,t,e)=>{let{kind:s,metadata:i}=e,o=globalThis.litPropertyMetadata.get(i);if(o===void 0&&globalThis.litPropertyMetadata.set(i,o=new Map),s==="setter"&&((r=Object.create(r)).wrapped=!0),o.set(e.name,r),s==="accessor"){let{name:n}=e;return{set(c){let a=t.get.call(this);t.set.call(this,c),this.requestUpdate(n,a,r,!0,c)},init(c){return c!==void 0&&this.C(n,void 0,r,c),c}}}if(s==="setter"){let{name:n}=e;return function(c){let a=this[n];t.call(this,c),this.requestUpdate(n,a,r,!0,c)}}throw Error("Unsupported decorator location: "+s)};function C(r){return(t,e)=>typeof e=="object"?et(r,t,e):((s,i,o)=>{let n=i.hasOwnProperty(o);return i.constructor.createProperty(o,s),n?Object.getOwnPropertyDescriptor(i,o):void 0})(r,t,e)}function m(r){return C({...r,state:!0,attribute:!1})}var tt="music_assistant";function st(r){let t=typeof r=="number"?r:parseFloat(r??"");return Number.isNaN(t)?1/0:t}function pe(r,t){return r.series.find(e=>String(e.id)===String(t))?.index??null}function Me(r,t){let e=s=>st(pe(s,t));return[...r].sort((s,i)=>{let o=e(s),n=e(i);return o!==n?o<n?-1:1:(s.title??"").localeCompare(i.title??"")})}function Re(r){if(r==null||!Number.isFinite(r)||r<0)return"";let t=Math.round(r/60),e=Math.floor(t/60),s=t%60;return e===0?`${s}m`:s===0?`${e}h`:`${e}h ${s}m`}function He(r){let t=r.progress;if(t==null)return null;let e;return typeof t=="number"?e=t:t.position_seconds!=null&&r.duration_seconds?e=t.position_seconds/r.duration_seconds*100:e=t.percent,e==null||!Number.isFinite(e)?null:Math.min(100,Math.max(0,Math.round(e)))}function K(r){return Object.entries(r.entities??{}).filter(([t,e])=>t.startsWith("media_player.")&&e?.platform===tt).map(([t])=>{let e=r.states[t];return{id:t,name:String(e?.attributes.friendly_name??t),state:e?.state??"unavailable"}}).sort((t,e)=>t.name.localeCompare(e.name))}function B(r,t){return r.find(e=>String(e.id)===String(t)||e.name===t)}function Ne(r,t){return{type:"call_service",domain:"media_player",service:"play_media",target:{entity_id:r},service_data:{media_content_id:t.ma_media_id,media_content_type:"audiobook"}}}function he(r,t){let e=t.trim().toLowerCase();return!e||r.some(s=>(s??"").toLowerCase().includes(e))}function Y(r){return r instanceof Error?r.message:typeof r=="object"&&r!==null&&"message"in r?String(r.message):String(r)}var de={fallback:10,max:50},J={fallback:12,max:60};function ue(r,t,e,s=de){let i=typeof e=="number"&&Number.isInteger(e)&&e>=1&&e<=s.max?e:s.fallback,o=r.length,n=Math.max(1,Math.ceil(o/i)),c=Math.min(n,Math.max(1,Number.isFinite(t)?Math.trunc(t):1)),a=(c-1)*i,d=r.slice(a,a+i);return{items:d,page:c,pageCount:n,start:o?a+1:0,end:a+d.length,total:o}}var x=class extends f{constructor(){super(...arguments);this._config={};this._scopes=null;this._scopesRequested=!1}setConfig(e){this._config=e}willUpdate(){this.hass&&!this._scopesRequested&&(this._scopesRequested=!0,this._loadScopes())}async _loadScopes(){try{let s=(await this.hass.callWS({type:"call_service",domain:"bookorbit",service:"get_smart_scopes",service_data:{},return_response:!0})).response.smart_scopes;this._scopes=Array.isArray(s)?s:"failed"}catch{this._scopes="failed"}}_set(e,s){let i={...this._config,[e]:s};(s===void 0||s==="")&&delete i[e],this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}_setSize(e,s,i){let o=Number(i);this._set(e,i.trim()!==""&&Number.isInteger(o)&&o>=1&&o<=s.max?o:void 0)}_onScope(e){let s=e.target.value,i=Array.isArray(this._scopes)?this._scopes:[];this._set("smart_scope",i.find(o=>String(o.id)===s)?.id??s)}_renderPlayer(){let e=this.hass?K(this.hass):[],s=this._config.default_player??"";return l`<label>
      <span>Default player</span>
      <select @change=${i=>this._set("default_player",i.target.value)}>
        <option value="" ?selected=${!s}>No default player</option>
        ${e.map(i=>l`<option value=${i.id} ?selected=${i.id===s}>${i.name}</option>`)}
        ${s&&!e.some(i=>i.id===s)?l`<option value=${s} selected>${s} (not found)</option>`:p}
      </select>
      <small>The card uses this player until you choose one in the card.</small>
    </label>`}_renderScope(){let e=this._scopes,s=String(this._config.smart_scope??"");if(e==="failed")return l`<label>
        <span>Smart scope</span>
        <input
          type="text"
          .value=${s}
          placeholder="Scope id or name"
          @input=${n=>this._set("smart_scope",n.target.value.trim())}
        />
        <small>The card could not load the list of scopes. Type the scope id or name.</small>
      </label>`;let i=e??[],o=B(i,this._config.smart_scope);return l`<label>
      <span>Smart scope</span>
      <select ?disabled=${e===null} @change=${this._onScope}>
        <option value="" ?selected=${!s}>All books</option>
        ${i.map(n=>l`<option value=${String(n.id)} ?selected=${n===o}>${n.name}</option>`)}
        ${s&&e&&!o?l`<option value=${s} selected>${s} (not found)</option>`:p}
      </select>
      <small>Show only the books in one BookOrbit smart scope.</small>
    </label>`}_renderSize(e,s,i){return l`<label>
      <span>${s}</span>
      <input
        type="number"
        min="1"
        max=${i.max}
        step="1"
        placeholder=${i.fallback}
        .value=${String(this._config[e]??"")}
        @input=${o=>this._setSize(e,i,o.target.value)}
      />
      <small>From 1 to ${i.max}. The default is ${i.fallback}.</small>
    </label>`}render(){return l`<div class="form">
      ${this._renderPlayer()} ${this._renderScope()} ${this._renderSize("page_size","Books on one page",de)}
      ${this._renderSize("series_page_size","Series on one page",J)}
    </div>`}};x.styles=M`
    .form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    label > span {
      font-weight: 500;
    }
    select,
    input {
      box-sizing: border-box;
      width: 100%;
      min-height: 44px;
      padding: 0 12px;
      font: inherit;
      color: var(--primary-text-color);
      background: var(--secondary-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
    }
    select:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    small {
      color: var(--secondary-text-color);
    }
  `,h([C({attribute:!1})],x.prototype,"hass",2),h([m()],x.prototype,"_config",2),h([m()],x.prototype,"_scopes",2),x=h([G("bookorbit-card-editor")],x);var Ue="bookorbit-card:player",it=300,Ie=2,rt=1800*1e3,ot=6e3,nt={play:"M8,5.14V19.14L19,12.14L8,5.14Z",pause:"M14,19H18V5H14M6,19H10V5H6V19Z",prev:"M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z",next:"M16,18H18V6H16M6,18L14.5,12L6,6V18Z",back:"M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",close:"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",speaker:"M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4M12,20A4,4 0 0,1 8,16A4,4 0 0,1 12,12A4,4 0 0,1 16,16A4,4 0 0,1 12,20Z"},S=r=>l`<svg viewBox="0 0 24 24" aria-hidden="true">${Te`<path d=${nt[r]}></path>`}</svg>`,_=class extends f{constructor(){super(...arguments);this._config={};this._page=1;this._seriesPage=1;this._series=null;this._open=null;this._books=null;this._results=null;this._query="";this._loading=!1;this._error="";this._picker=!1;this._pending=null;this._busy=null;this._playerId="";this._toast=null;this._failed=new Set;this._scopes=null;this._players=[];this._started=!1;this._loadedAt=0;this._token=0;this._onVisible=()=>{document.visibilityState==="visible"&&Date.now()-this._loadedAt>rt&&this._reload()}}setConfig(e){if(!e)throw new Error("Invalid configuration");let s=this._scope()!==this._scopeOf(e);this._config=e,this._playerId=this._readStored(),s&&this._started&&(this._open=null,this._books=null,this._results=null,this._query="",this._page=this._seriesPage=1,this._loadScopes(),this._loadSeries())}static getConfigElement(){return document.createElement("bookorbit-card-editor")}getCardSize(){return 6}static getStubConfig(){return{}}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisible),this._started&&this._reload()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisible),clearTimeout(this._searchTimer),clearTimeout(this._toastTimer)}shouldUpdate(e){if(e.size===1&&e.has("hass")){let s=e.get("hass");if(s&&s.entities===this.hass.entities&&this._players.every(i=>s.states[i.id]===this.hass.states[i.id]))return!1}return!0}willUpdate(e){this.hass&&(e.has("hass")&&(this._players=K(this.hass)),this._started||(this._started=!0,this._loadSeries(),this._loadScopes()))}_scopeOf(e){return String(e.smart_scope??"").trim()}_scope(){return this._scopeOf(this._config)}_scopeData(){return this._scope()?{smart_scope:this._config.smart_scope}:{}}async _loadScopes(){if(!(!this._scope()||this._scopes))try{let e=await this._call("get_smart_scopes");this._scopes=Array.isArray(e.smart_scopes)?e.smart_scopes:[]}catch{this._scopes=[]}}async _call(e,s={}){return(await this.hass.callWS({type:"call_service",domain:"bookorbit",service:e,service_data:s,return_response:!0})).response}async _guarded(e,s){let i=++this._token;this._loading=!0,this._error="";try{let o=await e();if(i!==this._token)return;s(o),this._loadedAt=Date.now()}catch(o){i===this._token&&(this._error=Y(o))}finally{i===this._token&&(this._loading=!1)}}_loadSeries(){return this._guarded(()=>this._call("get_series",this._scopeData()),e=>{this._series=e.series,this._failed=new Set})}_loadBooks(e){return this._guarded(()=>this._call("get_library",{series:String(e.id),...this._scopeData()}),s=>{this._books=Me(s.audiobooks,e.id),this._failed=new Set})}async _runSearch(){let e=this._query.trim();if(e.length<Ie){this._results=null;return}await this._guarded(()=>this._call("get_library",{search:e,...this._scopeData()}),s=>{this._results=s.audiobooks,this._failed=new Set})}_reload(){this.hass&&(this._open?this._loadBooks(this._open):(this._loadSeries(),this._results&&this._runSearch()))}_openSeries(e){this._open=e,this._books=null,this._results=null,this._query&&(this._seriesPage=1),this._query="",this._page=1,this._loadBooks(e)}_back(){this._open=null,this._books=null,this._query="",this._page=1,this._loadSeries()}_onSearch(e){this._query=e.target.value,this._page=1,this._seriesPage=1,clearTimeout(this._searchTimer),!this._open&&(this._searchTimer=setTimeout(()=>{this._runSearch()},it))}_goToPage(e,s){this[e]=s,this.updateComplete.then(()=>(e==="_page"?this.renderRoot.querySelector(".books")??this:this).scrollIntoView?.({block:"start"}))}_choosePlayer(e){this._playerId=e.id;try{localStorage.setItem(Ue,e.id)}catch{}this._picker=!1;let s=this._pending;this._pending=null,s&&this._play(s)}_closePicker(){this._picker=!1,this._pending=null}_readStored(){try{return localStorage.getItem(Ue)??""}catch{return""}}_showToast(e,s=!1){this._toast={text:e,error:s},clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>this._toast=null,ot)}_player(){let e=s=>this._players.find(i=>i.id===s);return e(this._playerId)??e(this._config.default_player)}async _play(e){let s=this._player();if(!s){this._pending=e,this._picker=!0;return}this._busy=e.book_id;try{await this.hass.callWS(Ne(s.id,e)),this._showToast(`Playing ${e.title??"book"} on ${s.name}.`)}catch(i){this._showToast(`Could not play ${e.title??"book"}: ${Y(i)}`,!0)}finally{this._busy=null}}_control(e,s={}){this.hass.callWS({type:"call_service",domain:"media_player",service:e,target:{entity_id:this._player()?.id},service_data:s}).catch(i=>this._showToast(`Player error: ${Y(i)}`,!0))}_cover(e,s,i){return!e||this._failed.has(e)?l`<div class="cover ph" aria-hidden="true">${i.trim().charAt(0).toUpperCase()}</div>`:l`<img
      class="cover"
      src=${e}
      alt=${s}
      loading="lazy"
      @error=${()=>this._failed=new Set(this._failed).add(e)}
    />`}_bookRow(e,s){let i=e.title??"Untitled",o=s==null?null:pe(e,s),n=He(e),c=[Re(e.duration_seconds),n==null?"":`${n}% done`].filter(Boolean).join(" \xB7 ");return l`<li>
      <button class="book" @click=${()=>{this._play(e)}} aria-label=${`Play ${i}`}>
        ${this._cover(e.cover_url,`Cover of ${i}`,i)}
        <span class="text">
          <span class="title">${o!=null?l`<span class="idx">${o}.</span> `:p}${i}</span>
          ${e.authors.length?l`<span class="sub">${e.authors.join(", ")}</span>`:p}
          ${e.narrators.length?l`<span class="sub">Narrated by ${e.narrators.join(", ")}</span>`:p}
          ${c?l`<span class="sub">${c}</span>`:p}
          ${n==null?p:l`<span class="bar" aria-hidden="true"><span style="width:${n}%"></span></span>`}
        </span>
        <span class="go">${this._busy===e.book_id?l`<span class="sub">Starting…</span>`:S("play")}</span>
      </button>
    </li>`}_bookList(e,s){let i=ue(e,this._page,this._config.page_size);return l`<ul class="books">${i.items.map(o=>this._bookRow(o,s))}</ul>${this._pager(i,"_page")}`}_pager(e,s){return e.pageCount<2?p:l`<nav class="pager" aria-label="Pagination">
      <button class="page-btn" ?disabled=${e.page<=1} @click=${()=>this._goToPage(s,e.page-1)} aria-label="Previous page">Previous</button>
      <span class="pages" aria-live="polite">
        <span class="title">Page ${e.page} of ${e.pageCount}</span>
        <span class="sub">${e.start} to ${e.end} of ${e.total}</span>
      </span>
      <button class="page-btn" ?disabled=${e.page>=e.pageCount} @click=${()=>this._goToPage(s,e.page+1)} aria-label="Next page">Next</button>
    </nav>`}_renderSeriesGrid(){let e=(this._series??[]).filter(o=>he([o.name],this._query)),s=ue(e,this._seriesPage,this._config.series_page_size,J),i=this._query.trim().length>=Ie;return l`
      ${e.length?l`<ul class="grid">
            ${s.items.map(o=>l`<li>
                <button class="tile" @click=${()=>this._openSeries(o)}>
                  ${this._cover(o.cover_url,`Cover of ${o.name??"series"}`,o.name??"?")}
                  <span class="title">${o.name??"Unnamed series"}</span>
                  <span class="sub">${o.book_count} ${o.book_count===1?"book":"books"}</span>
                </button>
              </li>`)}
          </ul>
          ${this._pager(s,"_seriesPage")}`:this._series&&!this._loading&&!i?l`<p class="note">No series found.</p>`:p}
      ${i&&this._results?l`<h3>Books</h3>
            ${this._results.length?this._bookList(this._results):l`<p class="note">No books found.</p>`}`:p}
    `}_renderBooks(){let e=this._open,s=(this._books??[]).filter(i=>he([i.title,...i.authors,...i.narrators],this._query));return l`${s.length?this._bookList(s,e.id):this._books&&!this._loading?l`<p class="note">No books found.</p>`:p}`}_renderPicker(){return l`
      <div class="head">
        <h2>Choose a player</h2>
        <button class="icon" @click=${this._closePicker} aria-label="Close">${S("close")}</button>
      </div>
      ${this._players.length?l`<ul class="players">
            ${this._players.map(e=>l`<li>
                <button class="player" aria-pressed=${e.id===this._playerId} @click=${()=>this._choosePlayer(e)}>
                  ${S("speaker")}
                  <span class="text"><span class="title">${e.name}</span><span class="sub">${e.state}</span></span>
                </button>
              </li>`)}
          </ul>`:l`<p class="note">No Music Assistant players found.</p>`}
    `}_renderNowPlaying(){let e=this._player();if(!e)return p;let i=this.hass.states[e.id]?.attributes??{},o=e.state==="unavailable"||e.state==="unknown",n=typeof i.volume_level=="number"?Math.round(i.volume_level*100):0,c=typeof i.entity_picture=="string"?i.entity_picture:null,a=typeof i.media_title=="string"&&i.media_title?i.media_title:"Nothing playing",d=e.state==="playing";return l`<div class="now" role="group" aria-label="Now playing">
      ${this._cover(c,`Cover of ${a}`,a)}
      <span class="text"><span class="title">${a}</span><span class="sub">${e.name} · ${e.state}</span></span>
      <span class="ctl">
        <button class="icon" ?disabled=${o} @click=${()=>this._control("media_previous_track")} aria-label="Previous">${S("prev")}</button>
        <button class="icon main" ?disabled=${o} @click=${()=>this._control("media_play_pause")} aria-label=${d?"Pause":"Play"}>
          ${S(d?"pause":"play")}
        </button>
        <button class="icon" ?disabled=${o} @click=${()=>this._control("media_next_track")} aria-label="Next">${S("next")}</button>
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
        @change=${g=>this._control("volume_set",{volume_level:Number(g.target.value)/100})}
      />
    </div>`}render(){if(!this.hass)return l`<ha-card></ha-card>`;let e=this._player();return l`<ha-card>
      ${this._picker?this._renderPicker():l`
            <div class="head">
              ${this._open?l`<button class="icon" @click=${this._back} aria-label="Back to all series">${S("back")}</button>`:p}
              <h2>${this._open?this._open.name??"Series":"Audiobooks"}</h2>
              <button class="who" @click=${()=>this._picker=!0}>
                ${S("speaker")}<span>${e?.name??"Choose player"}</span>
              </button>
            </div>
            ${this._scope()?l`<p class="scope"><span>Scope: ${B(this._scopes??[],this._config.smart_scope)?.name??this._scope()}</span></p>`:p}
            <input
              class="search"
              type="search"
              placeholder=${this._open?"Search this series":"Search series and books"}
              aria-label="Search"
              .value=${this._query}
              @input=${this._onSearch}
            />
            ${this._error?l`<p class="note err" role="alert">${this._error}</p>`:p}
            ${this._loading?l`<p class="note" role="status">Loading…</p>`:p}
            ${this._open?this._renderBooks():this._renderSeriesGrid()}
          `}
      <div class="toast ${this._toast?.error?"err":""}" role=${this._toast?.error?"alert":"status"}>${this._toast?.text??""}</div>
      ${this._renderNowPlaying()}
    </ha-card>`}};_.styles=M`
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
    .scope {
      margin: 0 0 8px;
    }
    .scope span {
      display: inline-block;
      max-width: 100%;
      padding: 2px 10px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      box-sizing: border-box;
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
  `,h([C({attribute:!1})],_.prototype,"hass",2),h([m()],_.prototype,"_config",2),h([m()],_.prototype,"_page",2),h([m()],_.prototype,"_seriesPage",2),h([m()],_.prototype,"_series",2),h([m()],_.prototype,"_open",2),h([m()],_.prototype,"_books",2),h([m()],_.prototype,"_results",2),h([m()],_.prototype,"_query",2),h([m()],_.prototype,"_loading",2),h([m()],_.prototype,"_error",2),h([m()],_.prototype,"_picker",2),h([m()],_.prototype,"_pending",2),h([m()],_.prototype,"_busy",2),h([m()],_.prototype,"_playerId",2),h([m()],_.prototype,"_toast",2),h([m()],_.prototype,"_failed",2),h([m()],_.prototype,"_scopes",2),_=h([G("bookorbit-card")],_);window.customCards=window.customCards??[];window.customCards.push({type:"bookorbit-card",name:"BookOrbit",description:"Browse BookOrbit audiobooks by series and play them on a Music Assistant player."});export{_ as BookOrbitCard};
