var He=Object.defineProperty;var Ue=Object.getOwnPropertyDescriptor;var _=(r,e,t,s)=>{for(var i=s>1?void 0:s?Ue(e,t):e,o=r.length-1,n;o>=0;o--)(n=r[o])&&(i=(s?n(e,t,i):n(i))||i);return s&&i&&He(e,t,i),i};var O=globalThis,q=O.ShadowRoot&&(O.ShadyCSS===void 0||O.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,F=Symbol(),le=new WeakMap,T=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==F)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(q&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=le.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&le.set(t,e))}return e}toString(){return this.cssText}},ce=r=>new T(typeof r=="string"?r:r+"",void 0,F),Z=(r,...e)=>{let t=r.length===1?r[0]:e.reduce((s,i,o)=>s+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[o+1],r[0]);return new T(t,r,F)},he=(r,e)=>{if(q)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),i=O.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=t.cssText,r.appendChild(s)}},G=q?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return ce(t)})(r):r;var{is:Ie,defineProperty:Oe,getOwnPropertyDescriptor:qe,getOwnPropertyNames:je,getOwnPropertySymbols:Ve,getPrototypeOf:ze}=Object,j=globalThis,pe=j.trustedTypes,De=pe?pe.emptyScript:"",We=j.reactiveElementPolyfillSupport,C=(r,e)=>r,M={toAttribute(r,e){switch(e){case Boolean:r=r?De:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},V=(r,e)=>!Ie(r,e),de={attribute:!0,type:String,converter:M,reflect:!1,useDefault:!1,hasChanged:V};Symbol.metadata??=Symbol("metadata"),j.litPropertyMetadata??=new WeakMap;var y=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=de){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(e,s,t);i!==void 0&&Oe(this.prototype,e,i)}}static getPropertyDescriptor(e,t,s){let{get:i,set:o}=qe(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){let l=i?.call(this);o?.call(this,n),this.requestUpdate(e,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??de}static _$Ei(){if(this.hasOwnProperty(C("elementProperties")))return;let e=ze(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(C("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(C("properties"))){let t=this.properties,s=[...je(t),...Ve(t)];for(let i of s)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,i]of t)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let i=this._$Eu(t,s);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let i of s)t.unshift(G(i))}else e!==void 0&&t.push(G(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return he(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(i!==void 0&&s.reflect===!0){let o=(s.converter?.toAttribute!==void 0?s.converter:M).toAttribute(t,s.type);this._$Em=e,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(e,t){let s=this.constructor,i=s._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let o=s.getPropertyOptions(i),n=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:M;this._$Em=i;let l=n.fromAttribute(t,o.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(e,t,s,i=!1,o){if(e!==void 0){let n=this.constructor;if(i===!1&&(o=this[e]),s??=n.getPropertyOptions(e),!((s.hasChanged??V)(o,t)||s.useDefault&&s.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:i,wrapped:o},n){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),o!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,o]of s){let{wrapped:n}=o,l=this[i];n!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,o,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[C("elementProperties")]=new Map,y[C("finalized")]=new Map,We?.({ReactiveElement:y}),(j.reactiveElementVersions??=[]).push("2.1.2");var te=globalThis,ue=r=>r,z=te.trustedTypes,_e=z?z.createPolicy("lit-html",{createHTML:r=>r}):void 0,$e="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,be="?"+$,Be=`<${be}>`,w=document,L=()=>w.createComment(""),N=r=>r===null||typeof r!="object"&&typeof r!="function",se=Array.isArray,Fe=r=>se(r)||typeof r?.[Symbol.iterator]=="function",K=`[ 	
\f\r]`,R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,me=/-->/g,ge=/>/g,A=RegExp(`>|${K}(?:([^\\s"'>=/]+)(${K}*=${K}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),fe=/'/g,ye=/"/g,xe=/^(?:script|style|textarea|title)$/i,ie=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),h=ie(1),Ae=ie(2),ht=ie(3),k=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),ve=new WeakMap,S=w.createTreeWalker(w,129);function Se(r,e){if(!se(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return _e!==void 0?_e.createHTML(e):e}var Ze=(r,e)=>{let t=r.length-1,s=[],i,o=e===2?"<svg>":e===3?"<math>":"",n=R;for(let l=0;l<t;l++){let a=r[l],p,m,d=-1,f=0;for(;f<a.length&&(n.lastIndex=f,m=n.exec(a),m!==null);)f=n.lastIndex,n===R?m[1]==="!--"?n=me:m[1]!==void 0?n=ge:m[2]!==void 0?(xe.test(m[2])&&(i=RegExp("</"+m[2],"g")),n=A):m[3]!==void 0&&(n=A):n===A?m[0]===">"?(n=i??R,d=-1):m[1]===void 0?d=-2:(d=n.lastIndex-m[2].length,p=m[1],n=m[3]===void 0?A:m[3]==='"'?ye:fe):n===ye||n===fe?n=A:n===me||n===ge?n=R:(n=A,i=void 0);let v=n===A&&r[l+1].startsWith("/>")?" ":"";o+=n===R?a+Be:d>=0?(s.push(p),a.slice(0,d)+$e+a.slice(d)+$+v):a+$+(d===-2?l:v)}return[Se(r,o+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},H=class r{constructor({strings:e,_$litType$:t},s){let i;this.parts=[];let o=0,n=0,l=e.length-1,a=this.parts,[p,m]=Ze(e,t);if(this.el=r.createElement(p,s),S.currentNode=this.el.content,t===2||t===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(i=S.nextNode())!==null&&a.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let d of i.getAttributeNames())if(d.endsWith($e)){let f=m[n++],v=i.getAttribute(d).split($),I=/([.?@])?(.*)/.exec(f);a.push({type:1,index:o,name:I[2],strings:v,ctor:I[1]==="."?J:I[1]==="?"?Q:I[1]==="@"?X:E}),i.removeAttribute(d)}else d.startsWith($)&&(a.push({type:6,index:o}),i.removeAttribute(d));if(xe.test(i.tagName)){let d=i.textContent.split($),f=d.length-1;if(f>0){i.textContent=z?z.emptyScript:"";for(let v=0;v<f;v++)i.append(d[v],L()),S.nextNode(),a.push({type:2,index:++o});i.append(d[f],L())}}}else if(i.nodeType===8)if(i.data===be)a.push({type:2,index:o});else{let d=-1;for(;(d=i.data.indexOf($,d+1))!==-1;)a.push({type:7,index:o}),d+=$.length-1}o++}}static createElement(e,t){let s=w.createElement("template");return s.innerHTML=e,s}};function P(r,e,t=r,s){if(e===k)return e;let i=s!==void 0?t._$Co?.[s]:t._$Cl,o=N(e)?void 0:e._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(r),i._$AT(r,t,s)),s!==void 0?(t._$Co??=[])[s]=i:t._$Cl=i),i!==void 0&&(e=P(r,i._$AS(r,e.values),i,s)),e}var Y=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,i=(e?.creationScope??w).importNode(t,!0);S.currentNode=i;let o=S.nextNode(),n=0,l=0,a=s[0];for(;a!==void 0;){if(n===a.index){let p;a.type===2?p=new U(o,o.nextSibling,this,e):a.type===1?p=new a.ctor(o,a.name,a.strings,this,e):a.type===6&&(p=new ee(o,this,e)),this._$AV.push(p),a=s[++l]}n!==a?.index&&(o=S.nextNode(),n++)}return S.currentNode=w,i}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},U=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,i){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=P(this,e,t),N(e)?e===c||e==null||e===""?(this._$AH!==c&&this._$AR(),this._$AH=c):e!==this._$AH&&e!==k&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Fe(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==c&&N(this._$AH)?this._$AA.nextSibling.data=e:this.T(w.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,i=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=H.createElement(Se(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(t);else{let o=new Y(i,this),n=o.u(this.options);o.p(t),this.T(n),this._$AH=o}}_$AC(e){let t=ve.get(e.strings);return t===void 0&&ve.set(e.strings,t=new H(e)),t}k(e){se(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,i=0;for(let o of e)i===t.length?t.push(s=new r(this.O(L()),this.O(L()),this,this.options)):s=t[i],s._$AI(o),i++;i<t.length&&(this._$AR(s&&s._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=ue(e).nextSibling;ue(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},E=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,i,o){this.type=1,this._$AH=c,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=o,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=c}_$AI(e,t=this,s,i){let o=this.strings,n=!1;if(o===void 0)e=P(this,e,t,0),n=!N(e)||e!==this._$AH&&e!==k,n&&(this._$AH=e);else{let l=e,a,p;for(e=o[0],a=0;a<o.length-1;a++)p=P(this,l[s+a],t,a),p===k&&(p=this._$AH[a]),n||=!N(p)||p!==this._$AH[a],p===c?e=c:e!==c&&(e+=(p??"")+o[a+1]),this._$AH[a]=p}n&&!i&&this.j(e)}j(e){e===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},J=class extends E{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===c?void 0:e}},Q=class extends E{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==c)}},X=class extends E{constructor(e,t,s,i,o){super(e,t,s,i,o),this.type=5}_$AI(e,t=this){if((e=P(this,e,t,0)??c)===k)return;let s=this._$AH,i=e===c&&s!==c||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,o=e!==c&&(s===c||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ee=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){P(this,e)}};var Ge=te.litHtmlPolyfillSupport;Ge?.(H,U),(te.litHtmlVersions??=[]).push("3.3.3");var we=(r,e,t)=>{let s=t?.renderBefore??e,i=s._$litPart$;if(i===void 0){let o=t?.renderBefore??null;s._$litPart$=i=new U(e.insertBefore(L(),o),o,void 0,t??{})}return i._$AI(r),i};var re=globalThis,b=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=we(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return k}};b._$litElement$=!0,b.finalized=!0,re.litElementHydrateSupport?.({LitElement:b});var Ke=re.litElementPolyfillSupport;Ke?.({LitElement:b});(re.litElementVersions??=[]).push("4.2.2");var ke=r=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(r,e)}):customElements.define(r,e)};var Ye={attribute:!0,type:String,converter:M,reflect:!1,hasChanged:V},Je=(r=Ye,e,t)=>{let{kind:s,metadata:i}=t,o=globalThis.litPropertyMetadata.get(i);if(o===void 0&&globalThis.litPropertyMetadata.set(i,o=new Map),s==="setter"&&((r=Object.create(r)).wrapped=!0),o.set(t.name,r),s==="accessor"){let{name:n}=t;return{set(l){let a=e.get.call(this);e.set.call(this,l),this.requestUpdate(n,a,r,!0,l)},init(l){return l!==void 0&&this.C(n,void 0,r,l),l}}}if(s==="setter"){let{name:n}=t;return function(l){let a=this[n];e.call(this,l),this.requestUpdate(n,a,r,!0,l)}}throw Error("Unsupported decorator location: "+s)};function D(r){return(e,t)=>typeof t=="object"?Je(r,e,t):((s,i,o)=>{let n=i.hasOwnProperty(o);return i.constructor.createProperty(o,s),n?Object.getOwnPropertyDescriptor(i,o):void 0})(r,e,t)}function g(r){return D({...r,state:!0,attribute:!1})}var Qe="music_assistant";function Xe(r){let e=typeof r=="number"?r:parseFloat(r??"");return Number.isNaN(e)?1/0:e}function oe(r,e){return r.series.find(t=>String(t.id)===String(e))?.index??null}function Pe(r,e){let t=s=>Xe(oe(s,e));return[...r].sort((s,i)=>{let o=t(s),n=t(i);return o!==n?o<n?-1:1:(s.title??"").localeCompare(i.title??"")})}function Ee(r){if(r==null||!Number.isFinite(r)||r<0)return"";let e=Math.round(r/60),t=Math.floor(e/60),s=e%60;return t===0?`${s}m`:s===0?`${t}h`:`${t}h ${s}m`}function Te(r){let e=r.progress;if(e==null)return null;let t;return typeof e=="number"?t=e:e.position_seconds!=null&&r.duration_seconds?t=e.position_seconds/r.duration_seconds*100:t=e.percent,t==null||!Number.isFinite(t)?null:Math.min(100,Math.max(0,Math.round(t)))}function Ce(r){return Object.entries(r.entities??{}).filter(([e,t])=>e.startsWith("media_player.")&&t?.platform===Qe).map(([e])=>{let t=r.states[e];return{id:e,name:String(t?.attributes.friendly_name??e),state:t?.state??"unavailable"}}).sort((e,t)=>e.name.localeCompare(t.name))}function Me(r,e){return{type:"call_service",domain:"media_player",service:"play_media",target:{entity_id:r},service_data:{media_content_id:e.ma_media_id,media_content_type:"audiobook"}}}function ne(r,e){let t=e.trim().toLowerCase();return!t||r.some(s=>(s??"").toLowerCase().includes(t))}function B(r){return r instanceof Error?r.message:typeof r=="object"&&r!==null&&"message"in r?String(r.message):String(r)}var et={fallback:10,max:50},Re={fallback:12,max:60};function ae(r,e,t,s=et){let i=typeof t=="number"&&Number.isInteger(t)&&t>=1&&t<=s.max?t:s.fallback,o=r.length,n=Math.max(1,Math.ceil(o/i)),l=Math.min(n,Math.max(1,Number.isFinite(e)?Math.trunc(e):1)),a=(l-1)*i,p=r.slice(a,a+i);return{items:p,page:l,pageCount:n,start:o?a+1:0,end:a+p.length,total:o}}var Le="bookorbit-card:player",tt=300,Ne=2,st=1800*1e3,it=6e3,rt={play:"M8,5.14V19.14L19,12.14L8,5.14Z",pause:"M14,19H18V5H14M6,19H10V5H6V19Z",prev:"M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z",next:"M16,18H18V6H16M6,18L14.5,12L6,6V18Z",back:"M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",close:"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",speaker:"M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4M12,20A4,4 0 0,1 8,16A4,4 0 0,1 12,12A4,4 0 0,1 16,16A4,4 0 0,1 12,20Z"},x=r=>h`<svg viewBox="0 0 24 24" aria-hidden="true">${Ae`<path d=${rt[r]}></path>`}</svg>`,u=class extends b{constructor(){super(...arguments);this._config={};this._page=1;this._seriesPage=1;this._series=null;this._open=null;this._books=null;this._results=null;this._query="";this._loading=!1;this._error="";this._picker=!1;this._pending=null;this._busy=null;this._playerId="";this._toast=null;this._failed=new Set;this._players=[];this._started=!1;this._loadedAt=0;this._token=0;this._onVisible=()=>{document.visibilityState==="visible"&&Date.now()-this._loadedAt>st&&this._reload()}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config=t,this._playerId=this._readStored()}getCardSize(){return 6}static getStubConfig(){return{}}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisible),this._started&&this._reload()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisible),clearTimeout(this._searchTimer),clearTimeout(this._toastTimer)}shouldUpdate(t){if(t.size===1&&t.has("hass")){let s=t.get("hass");if(s&&s.entities===this.hass.entities&&this._players.every(i=>s.states[i.id]===this.hass.states[i.id]))return!1}return!0}willUpdate(t){this.hass&&(t.has("hass")&&(this._players=Ce(this.hass)),this._started||(this._started=!0,this._loadSeries()))}async _call(t,s={}){return(await this.hass.callWS({type:"call_service",domain:"bookorbit",service:t,service_data:s,return_response:!0})).response}async _guarded(t,s){let i=++this._token;this._loading=!0,this._error="";try{let o=await t();if(i!==this._token)return;s(o),this._loadedAt=Date.now()}catch(o){i===this._token&&(this._error=B(o))}finally{i===this._token&&(this._loading=!1)}}_loadSeries(){return this._guarded(()=>this._call("get_series"),t=>{this._series=t.series,this._failed=new Set})}_loadBooks(t){return this._guarded(()=>this._call("get_library",{series:String(t.id)}),s=>{this._books=Pe(s.audiobooks,t.id),this._failed=new Set})}async _runSearch(){let t=this._query.trim();if(t.length<Ne){this._results=null;return}await this._guarded(()=>this._call("get_library",{search:t}),s=>{this._results=s.audiobooks,this._failed=new Set})}_reload(){this.hass&&(this._open?this._loadBooks(this._open):(this._loadSeries(),this._results&&this._runSearch()))}_openSeries(t){this._open=t,this._books=null,this._results=null,this._query&&(this._seriesPage=1),this._query="",this._page=1,this._loadBooks(t)}_back(){this._open=null,this._books=null,this._query="",this._page=1,this._loadSeries()}_onSearch(t){this._query=t.target.value,this._page=1,this._seriesPage=1,clearTimeout(this._searchTimer),!this._open&&(this._searchTimer=setTimeout(()=>{this._runSearch()},tt))}_goToPage(t,s){this[t]=s,this.updateComplete.then(()=>(t==="_page"?this.renderRoot.querySelector(".books")??this:this).scrollIntoView?.({block:"start"}))}_choosePlayer(t){this._playerId=t.id;try{localStorage.setItem(Le,t.id)}catch{}this._picker=!1;let s=this._pending;this._pending=null,s&&this._play(s)}_closePicker(){this._picker=!1,this._pending=null}_readStored(){try{return localStorage.getItem(Le)??""}catch{return""}}_showToast(t,s=!1){this._toast={text:t,error:s},clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>this._toast=null,it)}_player(){let t=s=>this._players.find(i=>i.id===s);return t(this._playerId)??t(this._config.default_player)}async _play(t){let s=this._player();if(!s){this._pending=t,this._picker=!0;return}this._busy=t.book_id;try{await this.hass.callWS(Me(s.id,t)),this._showToast(`Playing ${t.title??"book"} on ${s.name}.`)}catch(i){this._showToast(`Could not play ${t.title??"book"}: ${B(i)}`,!0)}finally{this._busy=null}}_control(t,s={}){this.hass.callWS({type:"call_service",domain:"media_player",service:t,target:{entity_id:this._player()?.id},service_data:s}).catch(i=>this._showToast(`Player error: ${B(i)}`,!0))}_cover(t,s,i){return!t||this._failed.has(t)?h`<div class="cover ph" aria-hidden="true">${i.trim().charAt(0).toUpperCase()}</div>`:h`<img
      class="cover"
      src=${t}
      alt=${s}
      loading="lazy"
      @error=${()=>this._failed=new Set(this._failed).add(t)}
    />`}_bookRow(t,s){let i=t.title??"Untitled",o=s==null?null:oe(t,s),n=Te(t),l=[Ee(t.duration_seconds),n==null?"":`${n}% done`].filter(Boolean).join(" \xB7 ");return h`<li>
      <button class="book" @click=${()=>{this._play(t)}} aria-label=${`Play ${i}`}>
        ${this._cover(t.cover_url,`Cover of ${i}`,i)}
        <span class="text">
          <span class="title">${o!=null?h`<span class="idx">${o}.</span> `:c}${i}</span>
          ${t.authors.length?h`<span class="sub">${t.authors.join(", ")}</span>`:c}
          ${t.narrators.length?h`<span class="sub">Narrated by ${t.narrators.join(", ")}</span>`:c}
          ${l?h`<span class="sub">${l}</span>`:c}
          ${n==null?c:h`<span class="bar" aria-hidden="true"><span style="width:${n}%"></span></span>`}
        </span>
        <span class="go">${this._busy===t.book_id?h`<span class="sub">Starting…</span>`:x("play")}</span>
      </button>
    </li>`}_bookList(t,s){let i=ae(t,this._page,this._config.page_size);return h`<ul class="books">${i.items.map(o=>this._bookRow(o,s))}</ul>${this._pager(i,"_page")}`}_pager(t,s){return t.pageCount<2?c:h`<nav class="pager" aria-label="Pagination">
      <button class="page-btn" ?disabled=${t.page<=1} @click=${()=>this._goToPage(s,t.page-1)} aria-label="Previous page">Previous</button>
      <span class="pages" aria-live="polite">
        <span class="title">Page ${t.page} of ${t.pageCount}</span>
        <span class="sub">${t.start} to ${t.end} of ${t.total}</span>
      </span>
      <button class="page-btn" ?disabled=${t.page>=t.pageCount} @click=${()=>this._goToPage(s,t.page+1)} aria-label="Next page">Next</button>
    </nav>`}_renderSeriesGrid(){let t=(this._series??[]).filter(o=>ne([o.name],this._query)),s=ae(t,this._seriesPage,this._config.series_page_size,Re),i=this._query.trim().length>=Ne;return h`
      ${t.length?h`<ul class="grid">
            ${s.items.map(o=>h`<li>
                <button class="tile" @click=${()=>this._openSeries(o)}>
                  ${this._cover(o.cover_url,`Cover of ${o.name??"series"}`,o.name??"?")}
                  <span class="title">${o.name??"Unnamed series"}</span>
                  <span class="sub">${o.book_count} ${o.book_count===1?"book":"books"}</span>
                </button>
              </li>`)}
          </ul>
          ${this._pager(s,"_seriesPage")}`:this._series&&!this._loading&&!i?h`<p class="note">No series found.</p>`:c}
      ${i&&this._results?h`<h3>Books</h3>
            ${this._results.length?this._bookList(this._results):h`<p class="note">No books found.</p>`}`:c}
    `}_renderBooks(){let t=this._open,s=(this._books??[]).filter(i=>ne([i.title,...i.authors,...i.narrators],this._query));return h`${s.length?this._bookList(s,t.id):this._books&&!this._loading?h`<p class="note">No books found.</p>`:c}`}_renderPicker(){return h`
      <div class="head">
        <h2>Choose a player</h2>
        <button class="icon" @click=${this._closePicker} aria-label="Close">${x("close")}</button>
      </div>
      ${this._players.length?h`<ul class="players">
            ${this._players.map(t=>h`<li>
                <button class="player" aria-pressed=${t.id===this._playerId} @click=${()=>this._choosePlayer(t)}>
                  ${x("speaker")}
                  <span class="text"><span class="title">${t.name}</span><span class="sub">${t.state}</span></span>
                </button>
              </li>`)}
          </ul>`:h`<p class="note">No Music Assistant players found.</p>`}
    `}_renderNowPlaying(){let t=this._player();if(!t)return c;let i=this.hass.states[t.id]?.attributes??{},o=t.state==="unavailable"||t.state==="unknown",n=typeof i.volume_level=="number"?Math.round(i.volume_level*100):0,l=typeof i.entity_picture=="string"?i.entity_picture:null,a=typeof i.media_title=="string"&&i.media_title?i.media_title:"Nothing playing",p=t.state==="playing";return h`<div class="now" role="group" aria-label="Now playing">
      ${this._cover(l,`Cover of ${a}`,a)}
      <span class="text"><span class="title">${a}</span><span class="sub">${t.name} · ${t.state}</span></span>
      <span class="ctl">
        <button class="icon" ?disabled=${o} @click=${()=>this._control("media_previous_track")} aria-label="Previous">${x("prev")}</button>
        <button class="icon main" ?disabled=${o} @click=${()=>this._control("media_play_pause")} aria-label=${p?"Pause":"Play"}>
          ${x(p?"pause":"play")}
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
        @change=${m=>this._control("volume_set",{volume_level:Number(m.target.value)/100})}
      />
    </div>`}render(){if(!this.hass)return h`<ha-card></ha-card>`;let t=this._player();return h`<ha-card>
      ${this._picker?this._renderPicker():h`
            <div class="head">
              ${this._open?h`<button class="icon" @click=${this._back} aria-label="Back to all series">${x("back")}</button>`:c}
              <h2>${this._open?this._open.name??"Series":"Audiobooks"}</h2>
              <button class="who" @click=${()=>this._picker=!0}>
                ${x("speaker")}<span>${t?.name??"Choose player"}</span>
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
    </ha-card>`}};u.styles=Z`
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
  `,_([D({attribute:!1})],u.prototype,"hass",2),_([g()],u.prototype,"_config",2),_([g()],u.prototype,"_page",2),_([g()],u.prototype,"_seriesPage",2),_([g()],u.prototype,"_series",2),_([g()],u.prototype,"_open",2),_([g()],u.prototype,"_books",2),_([g()],u.prototype,"_results",2),_([g()],u.prototype,"_query",2),_([g()],u.prototype,"_loading",2),_([g()],u.prototype,"_error",2),_([g()],u.prototype,"_picker",2),_([g()],u.prototype,"_pending",2),_([g()],u.prototype,"_busy",2),_([g()],u.prototype,"_playerId",2),_([g()],u.prototype,"_toast",2),_([g()],u.prototype,"_failed",2),u=_([ke("bookorbit-card")],u);window.customCards=window.customCards??[];window.customCards.push({type:"bookorbit-card",name:"BookOrbit",description:"Browse BookOrbit audiobooks by series and play them on a Music Assistant player."});export{u as BookOrbitCard};
