(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function r(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(i){if(i.ep)return;i.ep=!0;const a=r(i);fetch(i.href,a)}})();var ct=!1,lt=!1,N=[],dt=-1,Ne=!1,At=!1;function Ci(e){Ei(e)}function Ri(){At=!0}function Ai(){At=!1,lr()}function Ei(e){N.includes(e)||(N.push(e),e._x_schedulerPriority!==void 0&&(Ne=!0)),lr()}function Et(e){let t=N.indexOf(e);t!==-1&&t>dt&&N.splice(t,1)}function lr(){if(!lt&&!ct){if(At)return;ct=!0,queueMicrotask(Ii)}}function Ii(){ct=!1,lt=!0;for(let e=0;e<N.length;e++)Ne&&Li(e),N[e](),dt=e;N.length=0,dt=-1,Ne=!1,lt=!1}function Li(e){let t=new Map,r=N.slice(e).sort((o,i)=>Ti(o,i,t));for(let o=0;o<r.length;o++)N[e+o]=r[o];Ne=!1}function Ti(e,t,r){return Ye(e)?Ye(t)?Jt(e._x_schedulerPriority.el,r)-Jt(t._x_schedulerPriority.el,r)||e._x_schedulerPriority.order-t._x_schedulerPriority.order:-1:Ye(t)?1:0}function Ye(e){return e._x_schedulerPriority!==void 0}function Jt(e,t){if(t.has(e))return t.get(e);let r=0,o=e;for(;e;)r++,e._x_teleportBack?e=e._x_teleportBack:typeof ShadowRoot=="function"&&e.parentNode instanceof ShadowRoot?e=e.parentNode.host:e=e.parentElement;return t.set(o,r),r}var pe,ie,fe,dr,ki=0,ut=!0;function Mi(e){ut=!1,e(),ut=!0}function Pi(e){pe=e.reactive,fe=e.release,ie=t=>e.effect(t,{scheduler:r=>{ut?Ci(r):r()}}),dr=e.raw}function Zt(e){ie=e}function Oi(e){let t=()=>{};return[(o,i)=>{let a=(i==null?void 0:i.priority)==="structural"?ki++:void 0,n=ie(o);return a!==void 0&&n!==void 0&&(n._x_schedulerPriority={el:e,order:a}),e._x_effects||(e._x_effects=new Set,e._x_runEffects=()=>{e._x_effects.forEach(s=>s())}),e._x_effects.add(n),t=()=>{n!==void 0&&(e._x_effects.delete(n),fe(n))},n},()=>{t()}]}function ur(e,t){let r=!0,o,i,a=ie(()=>{let n=e(),s=JSON.stringify(n);if(!r&&(typeof n=="object"||n!==o)){let c=typeof o=="object"?JSON.parse(i):o;queueMicrotask(()=>{t(n,c)})}o=n,i=s,r=!1});return()=>{Et(a),fe(a)}}async function Di(e){Ri();try{await e(),await Promise.resolve()}finally{Ai()}}var pr=[],fr=[],gr=[];function Fi(e){gr.push(e)}function It(e,t){typeof t=="function"?(e._x_cleanups||(e._x_cleanups=[]),e._x_cleanups.push(t)):(t=e,fr.push(t))}function hr(e){pr.push(e)}function br(e,t,r){e._x_attributeCleanups||(e._x_attributeCleanups={}),e._x_attributeCleanups[t]||(e._x_attributeCleanups[t]=[]),e._x_attributeCleanups[t].push(r)}function mr(e,t){e._x_attributeCleanups&&Object.entries(e._x_attributeCleanups).forEach(([r,o])=>{(t===void 0||t.includes(r))&&(o.forEach(i=>i()),delete e._x_attributeCleanups[r])})}function Bi(e){var t,r;for((t=e._x_effects)==null||t.forEach(Et);(r=e._x_cleanups)!=null&&r.length;)e._x_cleanups.pop()()}var qe=new MutationObserver(ze),Lt=!1;function Tt(){qe.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0}),Lt=!0}function vr(){Wi(),qe.disconnect(),Lt=!1}var V=[];function Wi(){let e=qe.takeRecords();V.push(()=>e.length>0&&ze(e));let t=V.length;queueMicrotask(()=>{if(V.length===t)for(;V.length>0;)V.shift()()})}function Ni(){for(;V.length>0;)V.shift()();let e=qe.takeRecords();e.length>0&&ze(e)}function w(e){if(!Lt)return e();vr();try{return e()}finally{Tt()}}var kt=!1,Ue=[];function Ui(){kt=!0}function Hi(){kt=!1,ze(Ue),Ue=[]}function ze(e){if(kt){Ue=Ue.concat(e);return}let t=[],r=new Set,o=new Map,i=new Map;for(let a=0;a<e.length;a++)if(!e[a].target._x_ignoreMutationObserver&&(e[a].type==="childList"&&(e[a].removedNodes.forEach(n=>{n.nodeType===1&&n._x_marker&&r.add(n)}),e[a].addedNodes.forEach(n=>{if(n.nodeType===1){if(r.has(n)){r.delete(n);return}n._x_marker||t.push(n)}})),e[a].type==="attributes")){let n=e[a].target,s=e[a].attributeName,c=e[a].oldValue,l=()=>{o.has(n)||o.set(n,[]),o.get(n).push({name:s,value:n.getAttribute(s)})},d=()=>{i.has(n)||i.set(n,[]),i.get(n).push(s)};n.hasAttribute(s)&&c===null?l():n.hasAttribute(s)?(d(),l()):d()}i.forEach((a,n)=>{mr(n,a)}),o.forEach((a,n)=>{pr.forEach(s=>s(n,a))});for(let a of r)t.some(n=>n.contains(a))||fr.forEach(n=>n(a));for(let a of t)a.isConnected&&gr.forEach(n=>n(a));t=null,r=null,o=null,i=null}function yr(e){return Z(J(e))}function ke(e,t,r){return e._x_dataStack=[t,...J(r||e)],()=>{e._x_dataStack=e._x_dataStack.filter(o=>o!==t)}}function J(e){return e._x_dataStack?e._x_dataStack:typeof ShadowRoot=="function"&&e instanceof ShadowRoot?J(e.host):e.parentNode?J(e.parentNode):[]}function Z(e){return new Proxy({objects:e},ji)}function Sr(e,t){return e===null||e===Object.prototype?null:Object.prototype.hasOwnProperty.call(e,t)?e:Sr(Object.getPrototypeOf(e),t)}var ji={ownKeys({objects:e}){return Array.from(new Set(e.flatMap(t=>Object.keys(t))))},has({objects:e},t){return t==Symbol.unscopables?!1:e.some(r=>Object.prototype.hasOwnProperty.call(r,t)||Reflect.has(r,t))},get({objects:e},t,r){return t=="toJSON"?$i:Reflect.get(e.find(o=>Reflect.has(o,t))||{},t,r)},set({objects:e},t,r,o){let i;for(const n of e)if(i=Sr(n,t),i)break;i||(i=e[e.length-1]);const a=Object.getOwnPropertyDescriptor(i,t);return a!=null&&a.set&&(a!=null&&a.get)?a.set.call(o,r)||!0:Reflect.set(i,t,r)}};function $i(){return Reflect.ownKeys(this).reduce((t,r)=>(t[r]=Reflect.get(this,r),t),{})}function Mt(e,t=()=>{}){let r=i=>typeof i=="object"&&!Array.isArray(i)&&i!==null,o=(i,a="")=>{Object.entries(Object.getOwnPropertyDescriptors(i)).forEach(([n,{value:s,enumerable:c}])=>{if(c===!1||s===void 0||typeof s=="object"&&s!==null&&s.__v_skip)return;let l=a===""?n:`${a}.${n}`;typeof s=="object"&&s!==null&&s._x_interceptor?i[n]=s.initialize(e,l,n,t):r(s)&&s!==i&&!(s instanceof Element)&&o(s,l)})};return o(e)}function wr(e,t=()=>{}){let r={initialValue:void 0,_x_interceptor:!0,initialize(o,i,a,n){return e(this.initialValue,()=>Vi(o,i),s=>pt(o,i,s),i,a,n)}};return t(r),o=>{if(typeof o=="object"&&o!==null&&o._x_interceptor){let i=r.initialize.bind(r);r.initialize=(a,n,s,c)=>{let l=o.initialize(a,n,s,c);return r.initialValue=l,i(a,n,s,c)}}else r.initialValue=o;return r}}function Vi(e,t){return t.split(".").reduce((r,o)=>r[o],e)}function pt(e,t,r){if(typeof t=="string"&&(t=t.split(".")),t.length===1)e[t[0]]=r;else{if(t.length===0)throw error;return e[t[0]]||(e[t[0]]={}),pt(e[t[0]],t.slice(1),r)}}var _r={};function P(e,t){_r[e]=t}function Ce(e,t){let r=qi(t);return Object.entries(_r).forEach(([o,i])=>{Object.defineProperty(e,`$${o}`,{get(){return i(t,r)},enumerable:!1})}),e}function qi(e){let[t,r]=Lr(e),o={interceptor:wr,...t};return It(e,r),o}function zi(e,t,r,...o){try{return r(...o)}catch(i){ue(i,e,t)}}function ue(...e){return xr(...e)}var xr=Gi;function Ki(e){xr=e}function Gi(e,t,r=void 0){e=Object.assign(e??{message:"No error message given."},{el:t,expression:r}),console.warn(`Alpine Expression Error: ${e.message}

${r?'Expression: "'+r+`"

`:""}`,t),setTimeout(()=>{throw e},0)}var de=!0;function Cr(e){let t=de;de=!1;let r=e();return de=t,r}function K(e,t,r={}){let o;return I(e,t)(i=>o=i,r),o}function I(...e){return Rr(...e)}var Rr=()=>{};function Ji(e){Rr=e}var Ar;function Zi(e){Ar=e}function Xi(e,t){let r={};Ce(r,e);let o=[r,...J(e)],i=typeof t=="function"?Qi(o,t):eo(o,t,e);return zi.bind(null,e,t,i)}function Qi(e,t){return(r=()=>{},{scope:o={},params:i=[],context:a}={})=>{if(!de){Re(r,t,Z([o,...e]),i);return}let n=t.apply(Z([o,...e]),i);Re(r,n)}}var et={};function Yi(e,t){if(et[e])return et[e];let r=Object.getPrototypeOf(async function(){}).constructor,o=/^[\n\s]*if.*\(.*\)/.test(e.trim())||/^(let|const)\s/.test(e.trim())?`(async()=>{ ${e} })()`:e,a=(()=>{try{let n=new r(["__self","scope"],`with (scope) { __self.result = ${o} }; __self.finished = true; return __self.result;`);return Object.defineProperty(n,"name",{value:`[Alpine] ${e}`}),n}catch(n){return ue(n,t,e),Promise.resolve()}})();return et[e]=a,a}function eo(e,t,r){let o=Yi(t,r);return(i=()=>{},{scope:a={},params:n=[],context:s}={})=>{o.result=void 0,o.finished=!1;let c=Z([a,...e]);if(typeof o=="function"){let l=o.call(s,o,c).catch(d=>ue(d,r,t));o.finished?(Re(i,o.result,c,n,r),o.result=void 0):l.then(d=>{Re(i,d,c,n,r)}).catch(d=>ue(d,r,t)).finally(()=>o.result=void 0)}}}function Re(e,t,r,o,i){if(de&&typeof t=="function"){let a=t.apply(r,o);a instanceof Promise?a.then(n=>Re(e,n,r,o)).catch(n=>ue(n,i,t)):e(a)}else typeof t=="object"&&t instanceof Promise?t.then(a=>e(a)):e(t)}function to(...e){return Ar(...e)}function ro(e,t,r={}){let o={};Ce(o,e);let i=[o,...J(e)],a=Z([r.scope??{},...i]),n=r.params??[];if(t.includes("await")){let s=Object.getPrototypeOf(async function(){}).constructor,c=/^[\n\s]*if.*\(.*\)/.test(t.trim())||/^(let|const)\s/.test(t.trim())?`(async()=>{ ${t} })()`:t;return new s(["scope"],`with (scope) { let __result = ${c}; return __result }`).call(r.context,a)}else{let s=/^[\n\s]*if.*\(.*\)/.test(t.trim())||/^(let|const)\s/.test(t.trim())?`(()=>{ ${t} })()`:t,l=new Function(["scope"],`with (scope) { let __result = ${s}; return __result }`).call(r.context,a);return typeof l=="function"&&de?l.apply(a,n):l}}var Pt="x-";function X(e=""){return Pt+e}function io(e){Pt=e}var He={};function C(e,t){return He[e]=t,{before(r){if(!He[r]){console.warn(String.raw`Cannot find directive \`${r}\`. \`${e}\` will use the default order of execution`);return}const o=z.indexOf(r);z.splice(o>=0?o:z.indexOf("DEFAULT"),0,e)}}}function oo(e){return Object.keys(He).includes(e)}function Ke(e,t,r){if(t=Array.from(t),e._x_virtualDirectives){let a=Object.entries(e._x_virtualDirectives).map(([s,c])=>({name:s,value:c})),n=Er(a);a=a.map(s=>n.find(c=>c.name===s.name)?{name:`x-bind:${s.name}`,value:`"${s.value}"`}:s),t=t.concat(a)}let o={};return t.map(Mr((a,n)=>o[a]=n)).filter(Or).map(so(o,r)).sort(co).map(a=>no(e,a))}function Er(e){return Array.from(e).map(Mr()).filter(t=>!Or(t))}var ft=!1,ve=new Map,Ir=Symbol();function ao(e){ft=!0;let t=Symbol();Ir=t,ve.set(t,[]);let r=()=>{for(;ve.get(t).length;)ve.get(t).shift()();ve.delete(t)},o=()=>{ft=!1,r()};e(r),o()}function Lr(e){let t=[],r=s=>t.push(s),[o,i]=Oi(e);return t.push(i),[{Alpine:ge,effect:o,cleanup:r,evaluateLater:I.bind(I,e),evaluate:K.bind(K,e)},()=>t.forEach(s=>s())]}function no(e,t){let r=()=>{},o=He[t.type]||r,[i,a]=Lr(e);br(e,t.original,a);let n=()=>{e._x_ignore||e._x_ignoreSelf||(o.inline&&o.inline(e,t,i),o=o.bind(o,e,t,i),ft?ve.get(Ir).push(o):o())};return n.runCleanups=a,n}var Tr=(e,t)=>({name:r,value:o})=>(r.startsWith(e)&&(r=r.replace(e,t)),{name:r,value:o}),kr=e=>e;function Mr(e=()=>{}){return({name:t,value:r})=>{let{name:o,value:i}=Pr.reduce((a,n)=>n(a),{name:t,value:r});return o!==t&&e(o,t),{name:o,value:i}}}var Pr=[];function Ot(e){Pr.push(e)}function Or({name:e}){return Dr().test(e)}var Dr=()=>new RegExp(`^${Pt}([^:^.]+)\\b`);function so(e,t){return({name:r,value:o})=>{r===o&&(o="");let i=r.match(Dr()),a=r.match(/:([a-zA-Z0-9\-_:]+)/),n=r.match(/\.[^.\]]+(?=[^\]]*$)/g)||[],s=t||e[r]||r;return{type:i?i[1]:null,value:a?a[1]:null,modifiers:n.map(c=>c.replace(".","")),expression:o,original:s}}}var gt="DEFAULT",z=["ignore","ref","id","data","anchor","bind","init","for","model","modelable","transition","show","if",gt,"teleport"];function co(e,t){let r=z.indexOf(e.type)===-1?gt:e.type,o=z.indexOf(t.type)===-1?gt:t.type;return z.indexOf(r)-z.indexOf(o)}function Q(e,t){if(typeof ShadowRoot=="function"&&e instanceof ShadowRoot){Array.from(e.children).forEach(i=>Q(i,t));return}let r=!1;if(t(e,()=>r=!0),r)return;let o=e.firstElementChild;for(;o;)Q(o,t),o=o.nextElementSibling}var U=!1;function H(e,t=()=>{}){return(...r)=>U?t(...r):e(...r)}function lo(e){return(...t)=>U&&e(...t)}var Fr=[];function Me(e){Fr.push(e)}function uo(e,t){Fr.forEach(r=>r(e,t)),U=!0,Br(()=>{F(t,(r,o)=>{o(r,()=>{})})}),U=!1}var ht=!1;function po(e,t){t._x_dataStack||(t._x_dataStack=e._x_dataStack),U=!0,ht=!0,Br(()=>{fo(t)}),U=!1,ht=!1}function fo(e){let t=!1;F(e,(o,i)=>{Q(o,(a,n)=>{if(t&&yo(a))return n();t=!0,i(a,n)})})}function Br(e){let t=ie;Zt((r,o)=>{let i=t(r);return fe(i),()=>{}}),e(),Zt(t)}var Ge=0;function go(e,t){let r=e._x_deferInit;r||(r=e._x_deferInit={pending:0,ownsIgnore:!e._x_ignore,queuedAttributes:new Map},r.ownsIgnore&&(e._x_ignore=!0),Ge++),r.pending++,Promise.resolve(t).catch(o=>{try{ue(o,e)}catch(i){setTimeout(()=>{throw i},0)}}).then(()=>ho(e,r))}function ho(e,t){t.pending--,!(t.pending>0)&&(Ni(),!(t.pending>0)&&e._x_deferInit===t&&(delete e._x_deferInit,t.ownsIgnore&&delete e._x_ignore,Ge--,e.isConnected&&(mo(t),F(e))))}function bo(e,t){if(Ge===0)return!1;let r=k(e,o=>o._x_deferInit);return r?(Wr(r._x_deferInit,e,t.map(({name:o})=>o)),!0):!1}function Wr(e,t,r){let o=e.queuedAttributes.get(t);(!o||o.marker!==t._x_marker)&&(o={marker:t._x_marker,names:new Set},e.queuedAttributes.set(t,o)),r.forEach(i=>o.names.add(i))}function mo(e){e.queuedAttributes.forEach((t,r)=>{if(!r.isConnected||!r._x_marker||r._x_marker!==t.marker)return;let o=k(r,a=>a._x_deferInit);if(o){Wr(o._x_deferInit,r,Array.from(t.names));return}let i=Array.from(t.names).filter(a=>r.hasAttribute(a)).map(a=>({name:a,value:r.getAttribute(a)}));i.length!==0&&Ke(r,i).forEach(a=>a())})}Me((e,t)=>{Ge!==0&&(!e||e.nodeType!==1||!t||t.nodeType!==1||k(e,r=>r._x_deferInit)&&(t._x_ignore=!0))});function ye(e,t,r={},o={}){return e.dispatchEvent(new CustomEvent(t,{detail:r,bubbles:!0,composed:!0,cancelable:!0,...o}))}function D(e,...t){console.warn(`Alpine Warning: ${e}`,...t)}var Xt=!1;function vo(){Xt&&D("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."),Xt=!0,document.body||D("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"),ye(document,"alpine:init"),ye(document,"alpine:initializing"),Tt(),Fi(t=>F(t,Q)),It(t=>oe(t)),hr((t,r)=>{bo(t,r)||Ke(t,r).forEach(o=>o())});let e=t=>!Je(t.parentElement,!0);Array.from(document.querySelectorAll(Hr().join(","))).filter(e).forEach(t=>{F(t)}),ye(document,"alpine:initialized"),setTimeout(()=>{_o()})}var Dt=[],Nr=[];function Ur(){return Dt.map(e=>e())}function Hr(){return Dt.concat(Nr).map(e=>e())}function jr(e){Dt.push(e)}function $r(e){Nr.push(e)}function Je(e,t=!1){return k(e,r=>{if((t?Hr():Ur()).some(i=>r.matches(i)))return!0})}function k(e,t){if(e){if(t(e))return e;if(e._x_teleportBack)return k(e._x_teleportBack,t);if(e.parentNode instanceof ShadowRoot)return k(e.parentNode.host,t);if(e.parentElement)return k(e.parentElement,t)}}function yo(e){return Ur().some(t=>e.matches(t))}var Vr=[];function So(e){Vr.push(e)}var wo=1;function F(e,t=Q,r=()=>{}){k(e,o=>o._x_ignore)||ao(()=>{t(e,(o,i)=>{o._x_marker||(r(o,i),Vr.forEach(a=>a(o,i)),Ke(o,o.attributes).forEach(a=>a()),o._x_ignore||(o._x_marker=wo++),o._x_ignore&&i())})})}function oe(e,t=Q){t(e,r=>{Bi(r),mr(r),delete r._x_marker})}function _o(){[["ui","dialog",["[x-dialog], [x-popover]"]],["anchor","anchor",["[x-anchor]"]],["sort","sort",["[x-sort]"]]].forEach(([t,r,o])=>{oo(r)||o.some(i=>{if(document.querySelector(i))return D(`found "${i}", but missing ${t} plugin`),!0})})}var bt=[],Ft=!1;function Bt(e=()=>{}){return queueMicrotask(()=>{Ft||setTimeout(()=>{mt()})}),new Promise(t=>{bt.push(()=>{e(),t()})})}function mt(){for(Ft=!1;bt.length;)bt.shift()()}function xo(){Ft=!0}function Wt(e,t){return Array.isArray(t)?Qt(e,t.join(" ")):typeof t=="object"&&t!==null?Co(e,t):typeof t=="function"?Wt(e,t()):Qt(e,t)}function vt(e){return e.split(/\s/).filter(Boolean)}function Qt(e,t){let r=i=>vt(i).filter(a=>!e.classList.contains(a)).filter(Boolean),o=i=>(e.classList.add(...i),()=>{e.classList.remove(...i)});return t=t===!0?t="":t||"",o(r(t))}function Co(e,t){let r=Object.entries(t).flatMap(([n,s])=>s?vt(n):!1).filter(Boolean),o=Object.entries(t).flatMap(([n,s])=>s?!1:vt(n)).filter(Boolean),i=[],a=[];return o.forEach(n=>{e.classList.contains(n)&&(e.classList.remove(n),a.push(n))}),r.forEach(n=>{e.classList.contains(n)||(e.classList.add(n),i.push(n))}),()=>{a.forEach(n=>e.classList.add(n)),i.forEach(n=>e.classList.remove(n))}}function Ze(e,t){return typeof t=="object"&&t!==null?Ro(e,t):Ao(e,t)}function Ro(e,t){let r={};return Object.entries(t).forEach(([o,i])=>{r[o]=e.style[o],o.startsWith("--")||(o=Eo(o)),e.style.setProperty(o,i)}),setTimeout(()=>{e.style.length===0&&e.removeAttribute("style")}),()=>{Ze(e,r)}}function Ao(e,t){let r=e.getAttribute("style",t);return e.setAttribute("style",t),()=>{e.setAttribute("style",r||"")}}function Eo(e){return e.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}function yt(e,t=()=>{}){let r=!1;return function(){r?t.apply(this,arguments):(r=!0,e.apply(this,arguments))}}C("transition",(e,{value:t,modifiers:r,expression:o},{evaluate:i})=>{typeof o=="function"&&(o=i(o)),o!==!1&&(!o||typeof o=="boolean"?Lo(e,r,t):Io(e,o,t))});function Io(e,t,r){qr(e,Wt,""),{enter:i=>{e._x_transition.enter.during=i},"enter-start":i=>{e._x_transition.enter.start=i},"enter-end":i=>{e._x_transition.enter.end=i},leave:i=>{e._x_transition.leave.during=i},"leave-start":i=>{e._x_transition.leave.start=i},"leave-end":i=>{e._x_transition.leave.end=i}}[r](t)}function Lo(e,t,r){qr(e,Ze);let o=!t.includes("in")&&!t.includes("out")&&!r,i=o||t.includes("in")||["enter"].includes(r),a=o||t.includes("out")||["leave"].includes(r);t.includes("in")&&!o&&(t=t.filter((S,L)=>L<t.indexOf("out"))),t.includes("out")&&!o&&(t=t.filter((S,L)=>L>t.indexOf("out")));let n=!t.includes("opacity")&&!t.includes("scale"),s=n||t.includes("opacity"),c=n||t.includes("scale"),l=s?0:1,d=c?be(t,"scale",95)/100:1,f=be(t,"delay",0)/1e3,h=be(t,"origin","center"),b="opacity, transform",_=be(t,"duration",150)/1e3,p=be(t,"duration",75)/1e3,y="cubic-bezier(0.4, 0.0, 0.2, 1)";i&&(e._x_transition.enter.during={transformOrigin:h,transitionDelay:`${f}s`,transitionProperty:b,transitionDuration:`${_}s`,transitionTimingFunction:y},e._x_transition.enter.start={opacity:l,transform:`scale(${d})`},e._x_transition.enter.end={opacity:1,transform:"scale(1)"}),a&&(e._x_transition.leave.during={transformOrigin:h,transitionDelay:`${f}s`,transitionProperty:b,transitionDuration:`${p}s`,transitionTimingFunction:y},e._x_transition.leave.start={opacity:1,transform:"scale(1)"},e._x_transition.leave.end={opacity:l,transform:`scale(${d})`})}function qr(e,t,r={}){e._x_transition||(e._x_transition={enter:{during:r,start:r,end:r},leave:{during:r,start:r,end:r},in(o=()=>{},i=()=>{}){St(e,t,{during:this.enter.during,start:this.enter.start,end:this.enter.end},o,i)},out(o=()=>{},i=()=>{}){St(e,t,{during:this.leave.during,start:this.leave.start,end:this.leave.end},o,i)}})}window.Element.prototype._x_toggleAndCascadeWithTransitions=function(e,t,r,o){const i=document.visibilityState==="visible"?requestAnimationFrame:setTimeout;let a=()=>i(r);if(t){e._x_transition&&(e._x_transition.enter||e._x_transition.leave)?e._x_transition.enter&&(Object.entries(e._x_transition.enter.during).length||Object.entries(e._x_transition.enter.start).length||Object.entries(e._x_transition.enter.end).length)?e._x_transition.in(r):a():e._x_transition?e._x_transition.in(r):a();return}e._x_hidePromise=e._x_transition?new Promise((n,s)=>{e._x_transition.out(()=>{},()=>n(o)),e._x_transitioning&&e._x_transitioning.beforeCancel(()=>s({isFromCancelledTransition:!0}))}):Promise.resolve(o),queueMicrotask(()=>{let n=zr(e);n?(n._x_hideChildren||(n._x_hideChildren=[]),n._x_hideChildren.push(e)):i(()=>{let s=c=>{let l=Promise.all([c._x_hidePromise,...(c._x_hideChildren||[]).map(s)]).then(([d])=>d==null?void 0:d());return delete c._x_hidePromise,delete c._x_hideChildren,l};s(e).catch(c=>{if(!c.isFromCancelledTransition)throw c})})})};function zr(e){let t=e.parentNode;if(t)return t._x_hidePromise?t:zr(t)}function St(e,t,{during:r,start:o,end:i}={},a=()=>{},n=()=>{}){if(e._x_transitioning&&e._x_transitioning.cancel(),Object.keys(r).length===0&&Object.keys(o).length===0&&Object.keys(i).length===0){a(),n();return}let s,c,l;To(e,{start(){s=t(e,o)},during(){c=t(e,r)},before:a,end(){s(),l=t(e,i)},after:n,cleanup(){c(),l()}})}function To(e,t){let r,o,i,a=yt(()=>{w(()=>{r=!0,o||t.before(),i||(t.end(),mt()),t.after(),e.isConnected&&t.cleanup(),delete e._x_transitioning})});e._x_transitioning={beforeCancels:[],beforeCancel(n){this.beforeCancels.push(n)},cancel:yt(function(){for(;this.beforeCancels.length;)this.beforeCancels.shift()();a()}),finish:a},w(()=>{t.start(),t.during()}),xo(),requestAnimationFrame(()=>{if(r)return;let n=Number(getComputedStyle(e).transitionDuration.replace(/,.*/,"").replace("s",""))*1e3,s=Number(getComputedStyle(e).transitionDelay.replace(/,.*/,"").replace("s",""))*1e3;n===0&&(n=Number(getComputedStyle(e).animationDuration.replace("s",""))*1e3),w(()=>{t.before()}),o=!0,requestAnimationFrame(()=>{r||(w(()=>{t.end()}),mt(),setTimeout(e._x_transitioning.finish,n+s),i=!0)})})}function be(e,t,r){if(e.indexOf(t)===-1)return r;const o=e[e.indexOf(t)+1];if(!o||t==="scale"&&isNaN(o))return r;if(t==="duration"||t==="delay"){let i=o.match(/([0-9]+)ms/);if(i)return i[1]}return t==="origin"&&["top","right","left","center","bottom"].includes(e[e.indexOf(t)+2])?[o,e[e.indexOf(t)+2]].join(" "):o}function Kr(e,t,r,o=[]){switch(e._x_bindings||(e._x_bindings=pe({})),e._x_bindings[t]=r,t=o.includes("camel")?Wo(t):t,t){case"value":ko(e,r);break;case"style":Po(e,r);break;case"class":Mo(e,r);break;case"selected":case"checked":Oo(e,t,r);break;default:Nt(e,t,r);break}}function ko(e,t){if(Ut(e))e.attributes.value===void 0&&(e.value=t);else if(je(e))Number.isInteger(t)?e.value=t:!Array.isArray(t)&&typeof t!="boolean"&&![null,void 0].includes(t)?e.value=String(t):Array.isArray(t)?e.checked=t.some(r=>No(r,e.value)):e.checked=!!t;else if(e.tagName==="SELECT")Bo(e,t);else if(e.tagName==="OPTION")Nt(e,"value",t);else{if(e.value===t&&(typeof t!="object"||t===null))return;e.value=t===void 0?"":t}}function Mo(e,t){e._x_undoAddedClasses&&e._x_undoAddedClasses(),e._x_undoAddedClasses=Wt(e,t)}function Po(e,t){e._x_undoAddedStyles&&e._x_undoAddedStyles(),e._x_undoAddedStyles=Ze(e,t)}function Oo(e,t,r){Nt(e,t,r),Fo(e,t,r)}function Nt(e,t,r){[null,void 0,!1].includes(r)&&Ho(t)?e.removeAttribute(t):(Gr(t)&&(r=t),jo(r)&&(r=JSON.stringify(r)),Do(e,t,r))}function Do(e,t,r){e.getAttribute(t)!=r&&e.setAttribute(t,r)}function Fo(e,t,r){e[t]!==r&&(e[t]=r)}function Bo(e,t){const r=[].concat(t).map(o=>o+"");Array.from(e.options).forEach(o=>{o.selected=r.includes(o.value)})}function Wo(e){return e.toLowerCase().replace(/-(\w)/g,(t,r)=>r.toUpperCase())}function No(e,t){return e==t}function We(e){return[1,"1","true","on","yes",!0].includes(e)?!0:[0,"0","false","off","no",!1].includes(e)?!1:e?!!e:null}var Uo=new Set(["allowfullscreen","async","autofocus","autoplay","checked","controls","default","defer","disabled","formnovalidate","inert","ismap","itemscope","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected","shadowrootclonable","shadowrootdelegatesfocus","shadowrootserializable"]);function Gr(e){return Uo.has(e)}function Ho(e){return!["aria-pressed","aria-checked","aria-expanded","aria-selected"].includes(e)}function jo(e){return typeof e=="object"&&e!==null}function $o(e,t,r){return e._x_bindings&&e._x_bindings[t]!==void 0?e._x_bindings[t]:Jr(e,t,r)}function Vo(e,t,r,o=!0){if(e._x_bindings&&e._x_bindings[t]!==void 0)return e._x_bindings[t];if(e._x_inlineBindings&&e._x_inlineBindings[t]!==void 0){let i=e._x_inlineBindings[t];return i.extract=o,Cr(()=>K(e,i.expression))}return Jr(e,t,r)}function Jr(e,t,r){let o=e.getAttribute(t);return o===null?typeof r=="function"?r():r:o===""?!0:Gr(t)?!![t,"true"].includes(o):o}function je(e){return e.type==="checkbox"||e.localName==="ui-checkbox"||e.localName==="ui-switch"}function Ut(e){return e.type==="radio"||e.localName==="ui-radio"}function Zr(e,t){let r;return function(){const o=this,i=arguments,a=function(){r=null,e.apply(o,i)};clearTimeout(r),r=setTimeout(a,t)}}function Xr(e,t){let r;return function(){let o=this,i=arguments;r||(e.apply(o,i),r=!0,setTimeout(()=>r=!1,t))}}function Qr({get:e,set:t},{get:r,set:o}){let i=!0,a,n=ie(()=>{let s=e(),c=r();if(i)o(tt(s)),i=!1;else{let l=JSON.stringify(s),d=JSON.stringify(c);l!==a?o(tt(s)):l!==d&&t(tt(c))}a=JSON.stringify(e()),JSON.stringify(r())});return()=>{Et(n),fe(n)}}function tt(e){return typeof e=="object"?JSON.parse(JSON.stringify(e)):e}function qo(e){(Array.isArray(e)?e:[e]).forEach(r=>r(ge))}var W={},Yt=!1;function zo(e,t){if(Yt||(W=pe(W),Yt=!0),t===void 0)return W[e];W[e]=t,typeof t=="object"&&t!==null&&t._x_interceptor?W[e]=t.initialize(W,e,e,()=>{}):Mt(W[e]),typeof t=="object"&&t!==null&&t.hasOwnProperty("init")&&typeof t.init=="function"&&W[e].init()}function Ko(){return W}var Yr={};function Go(e,t){let r=typeof t!="function"?()=>t:t;return e instanceof Element?ei(e,r()):(Yr[e]=r,()=>{})}function Jo(e){return Object.entries(Yr).forEach(([t,r])=>{Object.defineProperty(e,t,{get(){return(...o)=>r(...o)}})}),e}function ei(e,t,r){let o=[];for(;o.length;)o.pop()();let i=Object.entries(t).map(([n,s])=>({name:n,value:s})),a=Er(i);return i=i.map(n=>a.find(s=>s.name===n.name)?{name:`x-bind:${n.name}`,value:`"${n.value}"`}:n),Ke(e,i,r).map(n=>{o.push(n.runCleanups),n()}),()=>{for(;o.length;)o.pop()()}}var ti={};function Zo(e,t){ti[e]=t}function Xo(e,t){return Object.entries(ti).forEach(([r,o])=>{Object.defineProperty(e,r,{get(){return(...i)=>o.bind(t)(...i)},enumerable:!1})}),e}var Qo={get reactive(){return pe},get release(){return fe},get effect(){return ie},get raw(){return dr},get transaction(){return Di},version:"3.17.5",flushAndStopDeferringMutations:Hi,dontAutoEvaluateFunctions:Cr,disableEffectScheduling:Mi,startObservingMutations:Tt,stopObservingMutations:vr,setReactivityEngine:Pi,onAttributeRemoved:br,onAttributesAdded:hr,closestDataStack:J,skipDuringClone:H,onlyDuringClone:lo,addRootSelector:jr,addInitSelector:$r,setErrorHandler:Ki,interceptClone:Me,addScopeToNode:ke,deferMutations:Ui,mapAttributes:Ot,evaluateLater:I,interceptInit:So,initInterceptors:Mt,injectMagics:Ce,setEvaluator:Ji,setRawEvaluator:Zi,mergeProxies:Z,extractProp:Vo,findClosest:k,onElRemoved:It,closestRoot:Je,destroyTree:oe,interceptor:wr,transition:St,setStyles:Ze,mutateDom:w,deferInit:go,directive:C,entangle:Qr,throttle:Xr,debounce:Zr,evaluate:K,evaluateRaw:to,initTree:F,nextTick:Bt,prefixed:X,prefix:io,plugin:qo,magic:P,store:zo,start:vo,clone:po,cloneNode:uo,bound:$o,$data:yr,watch:ur,walk:Q,data:Zo,bind:Go},ge=Qo;function Yo(e){const t=Object.create(null);for(const r of e.split(","))t[r]=1;return r=>r in t}var Ae=Object.assign,ea=Object.prototype.hasOwnProperty,wt=(e,t)=>ea.call(e,t),Ee=Array.isArray,Se=e=>ri(e)==="[object Map]",ta=e=>typeof e=="string",Pe=e=>typeof e=="symbol",Ie=e=>e!==null&&typeof e=="object",ra=Object.prototype.toString,ri=e=>ra.call(e),ii=e=>ri(e).slice(8,-1),Ht=e=>ta(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,ia=e=>{const t=Object.create(null);return r=>t[r]||(t[r]=e(r))},oa=ia(e=>e.charAt(0).toUpperCase()+e.slice(1)),q=(e,t)=>!Object.is(e,t);function Y(e,...t){console.warn(`[Vue warn] ${e}`,...t)}var m,rt=new WeakSet,er=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,rt.has(this)&&(rt.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||aa(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,tr(this),ai(this);const e=m,t=M;m=this,M=!0;try{return this.fn()}finally{m!==this&&Y("Active effect was not restored correctly - this is likely a Vue internal bug."),ni(this),m=e,M=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Vt(e);this.deps=this.depsTail=void 0,tr(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?rt.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){_t(this)&&this.run()}get dirty(){return _t(this)}},oi=0,we,_e;function aa(e,t=!1){if(e.flags|=8,t){e.next=_e,_e=e;return}e.next=we,we=e}function jt(){oi++}function $t(){if(--oi>0)return;if(_e){let t=_e;for(_e=void 0;t;){const r=t.next;t.next=void 0,t.flags&=-9,t=r}}let e;for(;we;){let t=we;for(we=void 0;t;){const r=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(o){e||(e=o)}t=r}}if(e)throw e}function ai(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function ni(e){let t,r=e.depsTail,o=r;for(;o;){const i=o.prevDep;o.version===-1?(o===r&&(r=i),Vt(o),sa(o)):t=o,o.dep.activeLink=o.prevActiveLink,o.prevActiveLink=void 0,o=i}e.deps=t,e.depsTail=r}function _t(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(na(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function na(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===$e)||(e.globalVersion=$e,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!_t(e))))return;e.flags|=2;const t=e.dep,r=m,o=M;m=e,M=!0;try{ai(e);const i=e.fn(e._value);(t.version===0||q(i,e._value))&&(e.flags|=128,e._value=i,t.version++)}catch(i){throw t.version++,i}finally{m=r,M=o,ni(e),e.flags&=-3}}function Vt(e,t=!1){const{dep:r,prevSub:o,nextSub:i}=e;if(o&&(o.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=o,e.nextSub=void 0),r.subsHead===e&&(r.subsHead=i),r.subs===e&&(r.subs=o,!o&&r.computed)){r.computed.flags&=-5;for(let a=r.computed.deps;a;a=a.nextDep)Vt(a,!0)}!t&&!--r.sc&&r.map&&r.map.delete(r.key)}function sa(e){const{prevDep:t,nextDep:r}=e;t&&(t.nextDep=r,e.prevDep=void 0),r&&(r.prevDep=t,e.nextDep=void 0)}function ca(e,t){e.effect instanceof er&&(e=e.effect.fn);const r=new er(e);t&&Ae(r,t);try{r.run()}catch(i){throw r.stop(),i}const o=r.run.bind(r);return o.effect=r,o}function la(e){e.effect.stop()}var M=!0,si=[];function da(){si.push(M),M=!1}function ua(){const e=si.pop();M=e===void 0?!0:e}function tr(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const r=m;m=void 0;try{t()}finally{m=r}}}var $e=0,pa=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},fa=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0,this.subsHead=void 0}track(e){if(!m||!M||m===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==m)t=this.activeLink=new pa(m,this),m.deps?(t.prevDep=m.depsTail,m.depsTail.nextDep=t,m.depsTail=t):m.deps=m.depsTail=t,ci(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const r=t.nextDep;r.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=r),t.prevDep=m.depsTail,t.nextDep=void 0,m.depsTail.nextDep=t,m.depsTail=t,m.deps===t&&(m.deps=r)}return m.onTrack&&m.onTrack(Ae({effect:m},e)),t}trigger(e){this.version++,$e++,this.notify(e)}notify(e){jt();try{for(let t=this.subsHead;t;t=t.nextSub)t.sub.onTrigger&&!(t.sub.flags&8)&&t.sub.onTrigger(Ae({effect:t.sub},e));for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{$t()}}};function ci(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let o=t.deps;o;o=o.nextDep)ci(o)}const r=e.dep.subs;r!==e&&(e.prevSub=r,r&&(r.nextSub=e)),e.dep.subsHead===void 0&&(e.dep.subsHead=e),e.dep.subs=e}}var xt=new WeakMap,G=Symbol("Object iterate"),Ct=Symbol("Map keys iterate"),Le=Symbol("Array iterate");function T(e,t,r){if(M&&m){let o=xt.get(e);o||xt.set(e,o=new Map);let i=o.get(r);i||(o.set(r,i=new fa),i.map=o,i.key=r),i.track({target:e,type:t,key:r})}}function j(e,t,r,o,i,a){const n=xt.get(e);if(!n){$e++;return}const s=c=>{c&&c.trigger({target:e,type:t,key:r,newValue:o,oldValue:i,oldTarget:a})};if(jt(),t==="clear")n.forEach(s);else{const c=Ee(e),l=c&&Ht(r);if(c&&r==="length"){const d=Number(o);n.forEach((f,h)=>{(h==="length"||h===Le||!Pe(h)&&h>=d)&&s(f)})}else switch((r!==void 0||n.has(void 0))&&s(n.get(r)),l&&s(n.get(Le)),t){case"add":c?l&&s(n.get("length")):(s(n.get(G)),Se(e)&&s(n.get(Ct)));break;case"delete":c||(s(n.get(G)),Se(e)&&s(n.get(Ct)));break;case"set":Se(e)&&s(n.get(G));break}}$t()}function ce(e){const t=v(e);return t===e?t:(T(t,"iterate",Le),te(e)?t:t.map(re))}function qt(e){return T(e=v(e),"iterate",Le),e}function O(e,t){return ee(e)?hi(e)?Te(re(t)):Te(t):re(t)}var ga={__proto__:null,[Symbol.iterator](){return it(this,Symbol.iterator,e=>O(this,e))},concat(...e){return ce(this).concat(...e.map(t=>Ee(t)?ce(t):t))},entries(){return it(this,"entries",e=>(e[1]=O(this,e[1]),e))},every(e,t){return B(this,"every",e,t,void 0,arguments)},filter(e,t){return B(this,"filter",e,t,r=>r.map(o=>O(this,o)),arguments)},find(e,t){return B(this,"find",e,t,r=>O(this,r),arguments)},findIndex(e,t){return B(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return B(this,"findLast",e,t,r=>O(this,r),arguments)},findLastIndex(e,t){return B(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return B(this,"forEach",e,t,void 0,arguments)},includes(...e){return ot(this,"includes",e)},indexOf(...e){return ot(this,"indexOf",e)},join(e){return ce(this).join(e)},lastIndexOf(...e){return ot(this,"lastIndexOf",e)},map(e,t){return B(this,"map",e,t,void 0,arguments)},pop(){return me(this,"pop")},push(...e){return me(this,"push",e)},reduce(e,...t){return rr(this,"reduce",e,t)},reduceRight(e,...t){return rr(this,"reduceRight",e,t)},shift(){return me(this,"shift")},some(e,t){return B(this,"some",e,t,void 0,arguments)},splice(...e){return me(this,"splice",e)},toReversed(){return ce(this).toReversed()},toSorted(e){return ce(this).toSorted(e)},toSpliced(...e){return ce(this).toSpliced(...e)},unshift(...e){return me(this,"unshift",e)},values(){return it(this,"values",e=>O(this,e))}};function it(e,t,r){const o=qt(e),i=o[t]();return o!==e&&!te(e)&&(i._next=i.next,i.next=()=>{const a=i._next();return a.done||(a.value=r(a.value)),a}),i}var ha=Array.prototype;function B(e,t,r,o,i,a){const n=qt(e),s=n!==e&&!te(e),c=n[t];if(c!==ha[t]){const f=c.apply(e,a);return s?re(f):f}let l=r;n!==e&&(s?l=function(f,h){return r.call(this,O(e,f),h,e)}:r.length>2&&(l=function(f,h){return r.call(this,f,h,e)}));const d=c.call(n,l,o);return s&&i?i(d):d}function rr(e,t,r,o){const i=qt(e),a=i!==e&&!te(e);let n=r,s=!1;i!==e&&(a?(s=o.length===0,n=function(l,d,f){return s&&(s=!1,l=O(e,l)),r.call(this,l,O(e,d),f,e)}):r.length>3&&(n=function(l,d,f){return r.call(this,l,d,f,e)}));const c=i[t](n,...o);return s?O(e,c):c}function ot(e,t,r){const o=v(e);T(o,"iterate",Le);const i=o[t](...r);return(i===-1||i===!1)&&La(r[0])?(r[0]=v(r[0]),o[t](...r)):i}function me(e,t,r=[]){da(),jt();const o=v(e)[t].apply(e,r);return $t(),ua(),o}var ba=Yo("__proto__,__v_isRef,__isVue"),li=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Pe));function ma(e){Pe(e)||(e=String(e));const t=v(this);return T(t,"has",e),t.hasOwnProperty(e)}var di=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,r){if(t==="__v_skip")return e.__v_skip;const o=this._isReadonly,i=this._isShallow;if(t==="__v_isReactive")return!o;if(t==="__v_isReadonly")return o;if(t==="__v_isShallow")return i;if(t==="__v_raw")return r===(o?i?Ea:fi:i?Aa:pi).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(r)?e:void 0;const a=Ee(e);if(!o){let s;if(a&&(s=ga[t]))return s;if(t==="hasOwnProperty")return ma}const n=Reflect.get(e,t,xe(e)?e:r);if((Pe(t)?li.has(t):ba(t))||(o||T(e,"get",t),i))return n;if(xe(n)){const s=a&&Ht(t)?n:n.value;return o&&Ie(s)?Rt(s):s}return Ie(n)?o?Rt(n):zt(n):n}},va=class extends di{constructor(e=!1){super(!1,e)}set(e,t,r,o){let i=e[t];const a=Ee(e)&&Ht(t);if(!this._isShallow){const c=ee(i);if(!te(r)&&!ee(r)&&(i=v(i),r=v(r)),!a&&xe(i)&&!xe(r))return c?(Y(`Set operation on key "${String(t)}" failed: target is readonly.`,e[t]),!0):(i.value=r,!0)}const n=a?Number(t)<e.length:wt(e,t),s=Reflect.set(e,t,r,xe(e)?e:o);return e===v(o)&&s&&(n?q(r,i)&&j(e,"set",t,r,i):j(e,"add",t,r)),s}deleteProperty(e,t){const r=wt(e,t),o=e[t],i=Reflect.deleteProperty(e,t);return i&&r&&j(e,"delete",t,void 0,o),i}has(e,t){const r=Reflect.has(e,t);return(!Pe(t)||!li.has(t))&&T(e,"has",t),r}ownKeys(e){return T(e,"iterate",Ee(e)?"length":G),Reflect.ownKeys(e)}},ya=class extends di{constructor(e=!1){super(!0,e)}set(e,t){return Y(`Set operation on key "${String(t)}" failed: target is readonly.`,e),!0}deleteProperty(e,t){return Y(`Delete operation on key "${String(t)}" failed: target is readonly.`,e),!0}},Sa=new va,wa=new ya,De=e=>Reflect.getPrototypeOf(e);function _a(e,t,r){return function(...o){const i=this.__v_raw,a=v(i),n=Se(a),s=e==="entries"||e===Symbol.iterator&&n,c=e==="keys"&&n,l=i[e](...o),d=t?Te:re;return!t&&T(a,"iterate",c?Ct:G),Ae(Object.create(l),{next(){const{value:f,done:h}=l.next();return h?{value:f,done:h}:{value:s?[d(f[0]),d(f[1])]:d(f),done:h}}})}}function Fe(e){return function(...t){{const r=t[0]?`on key "${t[0]}" `:"";Y(`${oa(e)} operation ${r}failed: target is readonly.`,v(this))}return e==="delete"?!1:e==="clear"?void 0:this}}function xa(e,t){const r={get(i){const a=this.__v_raw,n=v(a),s=v(i);e||(q(i,s)&&T(n,"get",i),T(n,"get",s));const{has:c}=De(n),l=e?Te:re;if(c.call(n,i))return l(a.get(i));if(c.call(n,s))return l(a.get(s));a!==n&&a.get(i)},get size(){const i=this.__v_raw;return!e&&T(v(i),"iterate",G),i.size},has(i){const a=this.__v_raw,n=v(a),s=v(i);return e||(q(i,s)&&T(n,"has",i),T(n,"has",s)),i===s?a.has(i):a.has(i)||a.has(s)},forEach(i,a){const n=this,s=n.__v_raw,c=v(s),l=e?Te:re;return!e&&T(c,"iterate",G),s.forEach((d,f)=>i.call(a,l(d),l(f),n))}};return Ae(r,e?{add:Fe("add"),set:Fe("set"),delete:Fe("delete"),clear:Fe("clear")}:{add(i){const a=v(this),n=De(a),s=v(i),c=!te(i)&&!ee(i)?s:i;return n.has.call(a,c)||q(i,c)&&n.has.call(a,i)||q(s,c)&&n.has.call(a,s)||(a.add(c),j(a,"add",c,c)),this},set(i,a){!te(a)&&!ee(a)&&(a=v(a));const n=v(this),{has:s,get:c}=De(n);let l=s.call(n,i);l?ir(n,s,i):(i=v(i),l=s.call(n,i));const d=c.call(n,i);return n.set(i,a),l?q(a,d)&&j(n,"set",i,a,d):j(n,"add",i,a),this},delete(i){const a=v(this),{has:n,get:s}=De(a);let c=n.call(a,i);c?ir(a,n,i):(i=v(i),c=n.call(a,i));const l=s?s.call(a,i):void 0,d=a.delete(i);return c&&j(a,"delete",i,void 0,l),d},clear(){const i=v(this),a=i.size!==0,n=Se(i)?new Map(i):new Set(i),s=i.clear();return a&&j(i,"clear",void 0,void 0,n),s}}),["keys","values","entries",Symbol.iterator].forEach(i=>{r[i]=_a(i,e)}),r}function ui(e,t){const r=xa(e);return(o,i,a)=>i==="__v_isReactive"?!e:i==="__v_isReadonly"?e:i==="__v_raw"?o:Reflect.get(wt(r,i)&&i in o?r:o,i,a)}var Ca={get:ui(!1)},Ra={get:ui(!0)};function ir(e,t,r){const o=v(r);if(o!==r&&t.call(e,o)){const i=ii(e);Y(`Reactive ${i} contains both the raw and reactive versions of the same object${i==="Map"?" as keys":""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`)}}var pi=new WeakMap,Aa=new WeakMap,fi=new WeakMap,Ea=new WeakMap;function Ia(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function zt(e){return ee(e)?e:gi(e,!1,Sa,Ca,pi)}function Rt(e){return gi(e,!0,wa,Ra,fi)}function gi(e,t,r,o,i){if(!Ie(e))return Y(`value cannot be made ${t?"readonly":"reactive"}: ${String(e)}`),e;if(e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const a=i.get(e);if(a)return a;const n=Ia(ii(e));if(n===0)return e;const s=new Proxy(e,n===2?o:r);return i.set(e,s),s}function hi(e){return ee(e)?hi(e.__v_raw):!!(e&&e.__v_isReactive)}function ee(e){return!!(e&&e.__v_isReadonly)}function te(e){return!!(e&&e.__v_isShallow)}function La(e){return e?!!e.__v_raw:!1}function v(e){const t=e&&e.__v_raw;return t?v(t):e}var re=e=>Ie(e)?zt(e):e,Te=e=>Ie(e)?Rt(e):e;function xe(e){return e?e.__v_isRef===!0:!1}P("nextTick",()=>Bt);P("dispatch",e=>ye.bind(ye,e));P("watch",(e,{evaluateLater:t,cleanup:r})=>(o,i)=>{let a=t(o),s=ur(()=>{let c;return a(l=>c=l),c},i);r(s)});P("store",Ko);P("data",e=>yr(e));P("root",e=>Je(e));P("refs",e=>(e._x_refs_proxy||(e._x_refs_proxy=Z(Ta(e))),e._x_refs_proxy));function Ta(e){let t=[];return k(e,r=>{r._x_refs&&t.push(r._x_refs)}),t}var at={};function bi(e){return at[e]||(at[e]=0),++at[e]}function ka(e,t){return k(e,r=>{if(r._x_ids&&r._x_ids[t])return!0})}function Ma(e,t){e._x_ids||(e._x_ids={}),e._x_ids[t]||(e._x_ids[t]=bi(t))}P("id",(e,{cleanup:t})=>(r,o=null)=>{let i=`${r}${o?`-${o}`:""}`;return Pa(e,i,t,()=>{let a=ka(e,r),n=a?a._x_ids[r]:bi(r);return o?`${r}-${n}-${o}`:`${r}-${n}`})});Me((e,t)=>{e._x_id&&(t._x_id=e._x_id)});function Pa(e,t,r,o){if(e._x_id||(e._x_id={}),e._x_id[t])return e._x_id[t];let i=o();return e._x_id[t]=i,r(()=>{delete e._x_id[t]}),i}P("el",e=>e);mi("Focus","focus","focus");mi("Persist","persist","persist");function mi(e,t,r){P(t,o=>D(`You can't use [$${t}] without first installing the "${e}" plugin here: https://alpinejs.dev/plugins/${r}`,o))}C("modelable",(e,{expression:t},{effect:r,evaluateLater:o,cleanup:i})=>{let a=o(t),n=()=>{let d;return a(f=>d=f),d},s=o(`${t} = __placeholder`),c=d=>s(()=>{},{scope:{__placeholder:d}}),l=n();c(l),queueMicrotask(()=>{if(!e._x_model)return;e._x_removeModelListeners.default();let d=e._x_model.get,f=e._x_model.setWithModifiers,h=Qr({get(){return d()},set(b){f(b)}},{get(){return n()},set(b){c(b)}});i(h)})});C("teleport",(e,{modifiers:t,expression:r},{cleanup:o})=>{e.tagName.toLowerCase()!=="template"&&D("x-teleport can only be used on a <template> tag",e);let i=or(r),a=e.content.cloneNode(!0).firstElementChild;e._x_teleport=a,a._x_teleportBack=e,e.setAttribute("data-teleport-template",!0),a.setAttribute("data-teleport-target",!0),e._x_forwardEvents&&e._x_forwardEvents.forEach(s=>{a.addEventListener(s,c=>{c.stopPropagation(),e.dispatchEvent(new c.constructor(c.type,c))})}),ke(a,{},e);let n=(s,c,l)=>{l.includes("prepend")?c.parentNode.insertBefore(s,c):l.includes("append")?c.parentNode.insertBefore(s,c.nextSibling):c.appendChild(s)};w(()=>{H(()=>{n(a,i,t),F(a)})()}),e._x_teleportPutBack=()=>{let s=or(r);w(()=>{n(e._x_teleport,s,t)})},o(()=>w(()=>{a.remove(),oe(a)}))});var Oa=document.createElement("div");function or(e){let t=H(()=>document.querySelector(e),()=>Oa)();return t||D(`Cannot find x-teleport element for selector: "${e}"`),t}var vi=()=>{};vi.inline=(e,{modifiers:t},{cleanup:r})=>{t.includes("self")?e._x_ignoreSelf=!0:e._x_ignore=!0,r(()=>{t.includes("self")?delete e._x_ignoreSelf:delete e._x_ignore})};C("ignore",vi);C("effect",H((e,{expression:t},{effect:r})=>{r(I(e,t))}));function le(e,t,r,o){let i=e,a=c=>o(c),n={},s=(c,l)=>d=>l(c,d);return r.includes("dot")&&(t=Da(t)),r.includes("camel")&&(t=Fa(t)),r.includes("capture")&&(n.capture=!0),r.includes("window")&&(i=window),r.includes("document")&&(i=document),r.includes("passive")&&(n.passive=r[r.indexOf("passive")+1]!=="false"),a=yi(r,a),r.includes("prevent")&&(a=s(a,(c,l)=>{l.preventDefault(),c(l)})),r.includes("stop")&&(a=s(a,(c,l)=>{l.stopPropagation(),c(l)})),r.includes("once")&&(a=s(a,(c,l)=>{c(l),i.removeEventListener(t,a,n)})),(r.includes("away")||r.includes("outside"))&&(i=document,a=s(a,(c,l)=>{e.contains(l.target)||l.target.isConnected!==!1&&(e.offsetWidth<1&&e.offsetHeight<1||e._x_isShown!==!1&&c(l))})),r.includes("self")&&(a=s(a,(c,l)=>{l.target===e&&c(l)})),t==="submit"&&(a=s(a,(c,l)=>{l.target._x_pendingModelUpdates&&l.target._x_pendingModelUpdates.forEach(d=>d()),c(l)})),(Wa(t)||Si(t))&&(a=s(a,(c,l)=>{Ua(l,r)||c(l)})),i.addEventListener(t,a,n),()=>{i.removeEventListener(t,a,n)}}function yi(e,t){if(e.includes("debounce")){let r=e[e.indexOf("debounce")+1]||"invalid-wait",o=Ve(r.split("ms")[0])?Number(r.split("ms")[0]):250;t=Zr(t,o)}if(e.includes("throttle")){let r=e[e.indexOf("throttle")+1]||"invalid-wait",o=Ve(r.split("ms")[0])?Number(r.split("ms")[0]):250;t=Xr(t,o)}return t}function Da(e){return e.replace(/-/g,".")}function Fa(e){return e.toLowerCase().replace(/-(\w)/g,(t,r)=>r.toUpperCase())}function Ve(e){return!Array.isArray(e)&&!isNaN(e)}function Ba(e){return[" ","_"].includes(e)?e:e.replace(/([a-z])([A-Z])/g,"$1-$2").replace(/[_\s]/,"-").toLowerCase()}function Wa(e){return["keydown","keyup"].includes(e)}function Si(e){return["contextmenu","click","mouse"].some(t=>e.includes(t))}var Na=["window","document","prevent","stop","once","capture","self","away","outside","passive","dot","camel","preserve-scroll","blur","change","lazy","number","boolean","trim","fill","unintrusive","parent"];function Ua(e,t){let r=t.filter((a,n)=>a==="false"&&t[n-1]==="passive"?!1:!Na.includes(a));if(r.includes("debounce")){let a=r.indexOf("debounce");r.splice(a,Ve((r[a+1]||"invalid-wait").split("ms")[0])?2:1)}if(r.includes("throttle")){let a=r.indexOf("throttle");r.splice(a,Ve((r[a+1]||"invalid-wait").split("ms")[0])?2:1)}if(r.length===0||r.length===1&&ar(e.key).includes(r[0]))return!1;const i=["ctrl","shift","alt","meta","cmd","super"].filter(a=>r.includes(a));return r=r.filter(a=>!i.includes(a)),!(i.length>0&&i.filter(n=>((n==="cmd"||n==="super")&&(n="meta"),e[`${n}Key`])).length===i.length&&(Si(e.type)||ar(e.key).includes(r[0])))}function ar(e){if(!e)return[];e=Ba(e);let t={ctrl:"control",slash:"/",space:" ",spacebar:" ",cmd:"meta",esc:"escape",up:"arrow-up",down:"arrow-down",left:"arrow-left",right:"arrow-right",period:".",comma:",",equal:"=",minus:"-",underscore:"_"};return t[e]=e,Object.keys(t).map(r=>{if(t[r]===e)return r}).filter(r=>r)}C("model",(e,{modifiers:t,expression:r},{effect:o,cleanup:i})=>{let a=e;t.includes("parent")&&(a=k(e,p=>p!==e));let n=I(a,r),s;typeof r=="string"?s=I(a,`${r} = __placeholder`):typeof r=="function"&&typeof r()=="string"?s=I(a,`${r()} = __placeholder`):s=()=>{};let c=()=>{let p;return n(y=>p=y),nr(p)?p.get():p},l=p=>{let y;n(S=>y=S),nr(y)?y.set(p):s(()=>{},{scope:{__placeholder:p}})};typeof r=="string"&&e.type==="radio"&&w(()=>{e.hasAttribute("name")||e.setAttribute("name",r)});let d=t.includes("change")||t.includes("lazy"),f=t.includes("blur"),h=t.includes("enter"),b=d||f||h,_;if(U)_=()=>{};else if(b){let p=[],y=S=>l(Be(e,t,S,c()));if(d&&p.push(le(e,"change",t,y)),f&&(p.push(le(e,"blur",t,y)),e.form)){let S=e.form,L=()=>y({target:e});S._x_pendingModelUpdates||(S._x_pendingModelUpdates=[]),S._x_pendingModelUpdates.push(L),i(()=>{S._x_pendingModelUpdates&&S._x_pendingModelUpdates.splice(S._x_pendingModelUpdates.indexOf(L),1)})}h&&p.push(le(e,"keydown",t,S=>{S.key==="Enter"&&y(S)})),_=()=>p.forEach(S=>S())}else{let p=e.tagName.toLowerCase()==="select"||["checkbox","radio"].includes(e.type)?"change":"input";_=le(e,p,t,y=>{l(Be(e,t,y,c()))})}if(t.includes("fill")&&([void 0,null,""].includes(c())||je(e)&&Array.isArray(c())||e.tagName.toLowerCase()==="select"&&e.multiple)&&l(Be(e,t,{target:e},c())),e._x_removeModelListeners||(e._x_removeModelListeners={}),e._x_removeModelListeners.default=_,i(()=>e._x_removeModelListeners.default()),e.form){let p=le(e.form,"reset",[],y=>{Bt(()=>e._x_model&&e._x_model.set(Be(e,t,{target:e},c())))});i(()=>p())}if(e._x_model={get(){return c()},set(p){l(p)},setWithModifiers:yi(t,l)},e._x_forceModelUpdate=p=>{p===void 0&&typeof r=="string"&&r.match(/\./)&&(p=""),w(()=>{je(e)?Array.isArray(p)?e.checked=p.some(y=>y==e.value):e.checked=!!p:Ut(e)?typeof p=="boolean"?e.checked=We(e.value)===p:e.checked=e.value==p:Kr(e,"value",p)})},e.tagName==="SELECT"){let p=new MutationObserver(()=>{e._x_forceModelUpdate(c())});p.observe(e,{childList:!0}),i(()=>p.disconnect())}o(()=>{let p=c();t.includes("unintrusive")&&document.activeElement.isSameNode(e)||e._x_forceModelUpdate(p)})});function Be(e,t,r,o){return w(()=>{if(r instanceof CustomEvent&&r.detail!==void 0)return r.detail!==null&&r.detail!==void 0?r.detail:r.target.value;if(je(e))if(Array.isArray(o)){let i=null;return t.includes("number")?i=nt(r.target.value):t.includes("boolean")?i=We(r.target.value):i=r.target.value,r.target.checked?o.includes(i)?o:o.concat([i]):o.filter(a=>!Ha(a,i))}else return r.target.checked;else{if(e.tagName.toLowerCase()==="select"&&e.multiple)return t.includes("number")?Array.from(r.target.selectedOptions).map(i=>{let a=i.value||i.text;return nt(a)}):t.includes("boolean")?Array.from(r.target.selectedOptions).map(i=>{let a=i.value||i.text;return We(a)}):Array.from(r.target.selectedOptions).map(i=>i.value||i.text);{let i;return Ut(e)?r.target.checked?i=r.target.value:i=o:i=r.target.value,t.includes("number")?nt(i):t.includes("boolean")?We(i):t.includes("trim")?i.trim():i}}})}function nt(e){let t=e?parseFloat(e):null;return ja(t)?t:e}function Ha(e,t){return e==t}function ja(e){return!Array.isArray(e)&&!isNaN(e)}function nr(e){return e!==null&&typeof e=="object"&&typeof e.get=="function"&&typeof e.set=="function"}C("cloak",e=>{if(U)return e.removeAttribute(X("cloak"));queueMicrotask(()=>w(()=>e.removeAttribute(X("cloak"))))});$r(()=>`[${X("init")}]`);C("init",H((e,{expression:t},{evaluate:r})=>typeof t=="string"?!!t.trim()&&r(t,{},!1):r(t,{},!1)));C("text",(e,{expression:t},{effect:r,evaluateLater:o})=>{let i=o(t);r(()=>{i(a=>{w(()=>{e.textContent=a})})})});C("html",(e,{expression:t},{effect:r,evaluateLater:o})=>{let i=o(t);r(()=>{i(a=>{w(()=>{Array.from(e.children).forEach(n=>oe(n)),e.innerHTML=a??"",e._x_ignoreSelf=!0,F(e),delete e._x_ignoreSelf})})},{priority:"structural"})});Ot(Tr(":",kr(X("bind:"))));var wi=(e,{value:t,modifiers:r,expression:o,original:i},{effect:a,cleanup:n})=>{if(!t){let c={};Jo(c),I(e,o)(d=>{ei(e,d,i)},{scope:c});return}if(t==="key")return $a(e,o);if(e._x_inlineBindings&&e._x_inlineBindings[t]&&e._x_inlineBindings[t].extract)return;let s=I(e,o);a(()=>s(c=>{c===void 0&&typeof o=="string"&&o.match(/\./)&&(c=""),w(()=>Kr(e,t,c,r))})),n(()=>{e._x_undoAddedClasses&&e._x_undoAddedClasses(),e._x_undoAddedStyles&&e._x_undoAddedStyles()})};wi.inline=(e,{value:t,modifiers:r,expression:o})=>{t&&(e._x_inlineBindings||(e._x_inlineBindings={}),e._x_inlineBindings[t]={expression:o,extract:!1})};C("bind",wi);function $a(e,t){e._x_keyExpression=t}jr(()=>`[${X("data")}]`);var $=Symbol();C("data",(e,{expression:t},{cleanup:r})=>{if(qa(e))return;let o=e[$];if((o==null?void 0:o.expression)===t)return;t=t===""?"{}":t;let i={};Ce(i,e);let a={};Xo(a,i);let n=K(e,t,{scope:a});(n===void 0||n===!0)&&(n={}),Ce(n,e);let s;if(o!=null&&o.reactiveData){s=o.reactiveData,Va(s,n);let l={expression:t};e[$]=l,queueMicrotask(()=>{e[$]===l&&delete e[$]})}else s=pe(n);Mt(s,r);let c=ke(e,s);H(()=>{s.init&&K(e,s.init)})(),r(()=>{s.destroy&&K(e,s.destroy),c();let l={reactiveData:s};e[$]=l,queueMicrotask(()=>{e[$]===l&&delete e[$]})})});function Va(e,t){Object.keys(t).forEach(r=>{let o=Object.getOwnPropertyDescriptor(t,r),i=Object.getOwnPropertyDescriptor(e,r);o.get||o.set||i!=null&&i.get||i!=null&&i.set?(i&&delete e[r],i||(e[r]=void 0),o.get||o.set?Object.defineProperty(e,r,o):e[r]=t[r]):e[r]=t[r]}),Object.keys(e).filter(r=>!Object.prototype.hasOwnProperty.call(t,r)).forEach(r=>delete e[r])}Me((e,t)=>{e._x_dataStack&&(t._x_dataStack=e._x_dataStack,t.setAttribute("data-has-alpine-state",!0))});function qa(e){return U?ht?!0:e.hasAttribute("data-has-alpine-state"):!1}C("show",(e,{modifiers:t,expression:r},{effect:o})=>{let i=I(e,r);e._x_doHide||(e._x_doHide=()=>{w(()=>{e.style.setProperty("display","none",t.includes("important")?"important":void 0)})}),e._x_doShow||(e._x_doShow=()=>{w(()=>{e.style.length===1&&e.style.display==="none"?e.removeAttribute("style"):e.style.removeProperty("display")})});let a=()=>{e._x_doHide(),e._x_isShown=!1},n=()=>{e._x_doShow(),e._x_isShown=!0},s=()=>setTimeout(n),c=yt(f=>f?n():a(),f=>{typeof e._x_toggleAndCascadeWithTransitions=="function"?e._x_toggleAndCascadeWithTransitions(e,f,n,a):f?s():a()}),l,d=!0;o(()=>i(f=>{!d&&f===l||(t.includes("immediate")&&(f?s():a()),c(f),l=f,d=!1)}))});C("for",H((e,{expression:t},{effect:r,cleanup:o})=>{let i=Ga(t),a=I(e,i.items),n=I(e,e._x_keyExpression||"index");e._x_lookup=new Map,r(()=>Ka(e,i,a,n),{priority:"structural"}),o(()=>{e._x_lookup.forEach(s=>w(()=>{oe(s),s.remove()})),delete e._x_lookup,delete e._x_lastRenderedEl})}));function za(e){return t=>{Object.entries(t).forEach(([r,o])=>{e[r]=o})}}function Ka(e,t,r,o){r(i=>{Za(i)&&(i=Array.from({length:i},(l,d)=>d+1)),i==null&&(i=[]),i instanceof Set&&(i=Array.from(i)),i instanceof Map&&(i=Array.from(i));let a=e._x_lookup,n=new Map;e._x_lookup=n;let s=Xa(i),c=Object.entries(i).map(([l,d])=>{s||(l=parseInt(l));let f=Ja(t,d,l,i),h;return o(b=>{typeof b=="object"&&D("x-for key cannot be an object, it must be a string or an integer",e),a.has(b)&&(n.set(b,a.get(b)),a.delete(b)),h=b},{scope:{index:l,...f}}),[h,f]});w(()=>{a.forEach(f=>{oe(f),f.remove()});let l=new Set,d=e;c.forEach(([f,h])=>{if(n.has(f)){let p=n.get(f);p._x_refreshXForScope(h),d.nextElementSibling!==p&&(d.nextElementSibling&&p.replaceWith(d.nextElementSibling),d.after(p)),d=p,p._x_currentIfEl&&(p.nextElementSibling!==p._x_currentIfEl&&d.after(p._x_currentIfEl),d=p._x_currentIfEl);return}e.content.children.length>1&&D("x-for templates require a single root element, additional elements will be ignored.",e);let b=document.importNode(e.content,!0).firstElementChild,_=pe(h);ke(b,_,e),b._x_refreshXForScope=za(_),n.set(f,b),l.add(b),d.after(b),d=b}),l.forEach(f=>F(f)),d!==e?e._x_lastRenderedEl=d:delete e._x_lastRenderedEl})})}function Ga(e){let t=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,r=/^\s*\(|\)\s*$/g,o=/([\s\S]*?)\b(?:in|of)\b([\s\S]*)/,i=e.match(o);if(!i)return;let a={};a.items=i[2].trim();let n=i[1].replace(r,"").trim(),s=n.match(t);return s?(a.item=n.replace(t,"").trim(),a.index=s[1].trim(),s[2]&&(a.collection=s[2].trim())):a.item=n,a}function Ja(e,t,r,o){let i={};return/^\[.*\]$/.test(e.item)&&Array.isArray(t)?e.item.replace("[","").replace("]","").split(",").map(n=>n.trim()).forEach((n,s)=>{i[n]=t[s]}):/^\{.*\}$/.test(e.item)&&!Array.isArray(t)&&typeof t=="object"?e.item.replace("{","").replace("}","").split(",").map(n=>n.trim()).forEach(n=>{i[n]=t[n]}):i[e.item]=t,e.index&&(i[e.index]=r),e.collection&&(i[e.collection]=o),i}function Za(e){return typeof e!="object"&&!isNaN(e)}function Xa(e){return typeof e=="object"&&!Array.isArray(e)}function _i(){}_i.inline=(e,{expression:t},{cleanup:r})=>{let o=Je(e);o&&(o._x_refs||(o._x_refs={}),o._x_refs[t]=e,r(()=>delete o._x_refs[t]))};C("ref",_i);C("if",H((e,{expression:t},{effect:r,cleanup:o})=>{e.tagName.toLowerCase()!=="template"&&D("x-if can only be used on a <template> tag",e);let i=I(e,t),a=()=>{if(e._x_currentIfEl)return e._x_currentIfEl;let s=e.content.cloneNode(!0).firstElementChild;return ke(s,{},e),w(()=>{e.after(s),F(s)}),e._x_currentIfEl=s,e._x_lastRenderedEl=s,e._x_undoIf=()=>{w(()=>{oe(s),s.remove()}),delete e._x_currentIfEl,delete e._x_lastRenderedEl},s},n=()=>{e._x_undoIf&&(e._x_undoIf(),delete e._x_undoIf)};r(()=>i(s=>{s?a():n()}),{priority:"structural"}),o(()=>e._x_undoIf&&e._x_undoIf())}));C("id",(e,{expression:t},{evaluate:r})=>{r(t).forEach(i=>Ma(e,i))});Me((e,t)=>{e._x_ids&&(t._x_ids=e._x_ids)});Ot(Tr("@",kr(X("on:"))));C("on",H((e,{value:t,modifiers:r,expression:o},{cleanup:i})=>{let a=o?I(e,o):()=>{};e.tagName.toLowerCase()==="template"&&(e._x_forwardEvents||(e._x_forwardEvents=[]),e._x_forwardEvents.includes(t)||e._x_forwardEvents.push(t));let n=le(e,t,r,s=>{a(()=>{},{scope:{$event:s},params:[s]})});i(()=>n())}));Xe("Collapse","collapse","collapse");Xe("Intersect","intersect","intersect");Xe("Focus","trap","focus");Xe("Mask","mask","mask");function Xe(e,t,r){C(t,o=>D(`You can't use [x-${t}] without first installing the "${e}" plugin here: https://alpinejs.dev/plugins/${r}`,o))}ge.setEvaluator(Xi);ge.setRawEvaluator(ro);ge.setReactivityEngine({reactive:zt,effect:(e,t={})=>{let r;return r=ca(e,{scheduler:()=>{r&&(t.scheduler?t.scheduler(r):r())}}),r},release:la,raw:v});var Qa=ge,xi=Qa;/*! Bundled license information:

@vue/shared/dist/shared.esm-bundler.js:
  (**
  * @vue/shared v3.5.41
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

@vue/reactivity/dist/reactivity.esm-bundler.js:
  (**
  * @vue/reactivity v3.5.41
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)
*/const sr={"installer-studio":{key:"installer-studio",family:"studio",appSlug:"demo-installer-studio",appName:"RaggieSoft Installer Studio",brandIcon:"package-cube",workspaceEyebrow:"Simulated Studio Workstation Canvas • Static /MT Win32 C++20 Parity",workspaceHeading:"installer-studio.rsip — Visual Package Designer & Validator",workspaceSummary:'In Studio apps (family="studio"), the shell exposes technical engineering terminology, compiler shortcuts (F7 Build, F5 Run Setup), target architecture selectors, and multi-DPI procedural vector icons.',workspaceCodeOrExcerpt:`[Package]
Name           = RaggieSoft Installer Studio
Version        = 0.1.0
Architecture   = $(ARCH)
BuildUniversal = true

[UI]
WizardLayout   = aerowizard
IconFile       = ..\\..\\..\\assets\\InstallerStudio.ico`,statusLeft:"Ready • 0 Errors, 0 Warnings (RSG001 Clean-Room Guard Active)",statusRight:"Target: Universal (ARM64 + x64) • Static /MT",views:[{id:"view.overview",title:"General Information & Product Identity",category:"Views"},{id:"view.files",title:"Files, Folders & Shortcuts",category:"Views"},{id:"view.dialogs",title:"Wizard & Custom Dialog Canvas",category:"Views"},{id:"view.raggiescript",title:"RaggieScript (.rssc) Code Editor",category:"Views"},{id:"view.upgrades",title:"Upgrades, Patches & Delta Updates",category:"Views"}],commands:[{id:"file.new",label:"New Project...",shortLabel:"New",menu:"File",ribbonTab:"Project",icon:"new-file",shortcut:"Ctrl+N",toolbar:!0,quickStrip:!0},{id:"file.open",label:"Open Project or Suite...",shortLabel:"Open",menu:"File",ribbonTab:"Project",icon:"open-folder",shortcut:"Ctrl+O",toolbar:!0,quickStrip:!0},{id:"file.save",label:"Save Manifest",shortLabel:"Save",menu:"File",ribbonTab:"Project",icon:"save-disk",shortcut:"Ctrl+S",toolbar:!0,quickStrip:!0},{id:"file.wizard",label:"Guided Project Wizard...",shortLabel:"Wizard",menu:"File",ribbonTab:"Project",icon:"wizard-compass",toolbar:!0},{id:"view.payloads",label:"Files & Folders",shortLabel:"Files",menu:"Project",ribbonTab:"Authoring",icon:"folder-add",toolbar:!0,quickStrip:!0},{id:"view.dialogs",label:"Wizard & Dialog Canvas",shortLabel:"Dialogs",menu:"Project",ribbonTab:"Authoring",icon:"dialog-window",toolbar:!0,quickStrip:!0},{id:"view.script",label:"RaggieScript (.rssc) Editor",shortLabel:"Script",menu:"Project",ribbonTab:"Authoring",icon:"script-braces",toolbar:!0},{id:"build.validate",label:"Validate ICE & WCAG 2.2 AA",shortLabel:"Validate",menu:"Build",ribbonTab:"Build & Sign",icon:"check-shield",shortcut:"F6",toolbar:!0,quickStrip:!0},{id:"build.sign",label:"Configure Authenticode Signing...",shortLabel:"Signing",menu:"Build",ribbonTab:"Build & Sign",icon:"cert-sign"},{id:"build.compile",label:"Build MSI + Universal Setup.exe",shortLabel:"Build All",menu:"Build",ribbonTab:"Build & Sign",icon:"play-build",shortcut:"F7",toolbar:!0,quickStrip:!0,primary:!0},{id:"tools.sampler",label:"Launch Dialog Sampler",shortLabel:"Sampler",menu:"Tools",ribbonTab:"Tools & Help",icon:"ui-layout",toolbar:!0},{id:"tools.prism",label:"Open MSI Prism Inspector",shortLabel:"MSI Prism",menu:"Tools",ribbonTab:"Tools & Help",icon:"sql-prism",toolbar:!0},{id:"help.docs",label:"Offline F1 Help Viewer",shortLabel:"F1 Help",menu:"Help",ribbonTab:"Tools & Help",icon:"help",shortcut:"F1"}]},"book-reader":{key:"book-reader",family:"consumer",appSlug:"demo-book-reader",appName:"RaggieSoft Book Reader",brandIcon:"book-open",workspaceEyebrow:"Simulated Consumer Reading Room • 1:1:1 Web, Windows & Mac Lockstep",workspaceHeading:"Escape Velocity: Ad Astra — Chapter 1: Orbital Dawn",workspaceSummary:'In Consumer apps (family="consumer"), technical jargon is replaced 100% with warm, everyday words: "Classic Toolbar", "Compact Bar", "Category Tabs", and "Reading Focus".',workspaceCodeOrExcerpt:"The observation deck of USCSS Ad Astra hummed with the steady 0.88G spin of the main habitat ring. Outside the triple-glazed viewport, Jupiter's amber cloud bands turned beneath a sharp ribbon of starlight while the bridge watch traded shift notes over warm mugs of tea.",statusLeft:"Reading Progress: Chapter 1 • Page 4 of 28",statusRight:"Saved Bookmark • Story Crossroads Ready",views:[{id:"shelf.all",title:"All Books & Novels",category:"Library"},{id:"shelf.crossroads",title:"Story Crossroads Interactive Books",category:"Library"},{id:"reader.bookmarks",title:"Saved Bookmarks & Reading History",category:"Reading"}],commands:[{id:"library.home",label:"All Books",shortLabel:"Library",menu:"Library",ribbonTab:"Library",icon:"home",shortcut:"Alt+1",toolbar:!0,quickStrip:!0,primary:!0},{id:"library.continue",label:"Continue Reading",shortLabel:"Continue",menu:"Library",ribbonTab:"Library",icon:"bookmark",toolbar:!0,quickStrip:!0},{id:"library.crossroads",label:"Story Crossroads Books",shortLabel:"Crossroads",menu:"Library",ribbonTab:"Library",icon:"signpost",toolbar:!0,quickStrip:!0},{id:"read.chapters",label:"Chapters & Scenes",shortLabel:"Chapters",menu:"Reading",ribbonTab:"Reading",icon:"sidebar",shortcut:"Ctrl+T",toolbar:!0,quickStrip:!0},{id:"read.bookmarks",label:"Saved Bookmarks",shortLabel:"Bookmarks",menu:"Reading",ribbonTab:"Reading",icon:"bookmark",shortcut:"Ctrl+B",toolbar:!0},{id:"read.search",label:"Find in Book...",shortLabel:"Find",menu:"Reading",ribbonTab:"Reading",icon:"search",shortcut:"Ctrl+F",toolbar:!0,quickStrip:!0},{id:"appearance.theme",label:"Paper & Color Theme",shortLabel:"Theme",menu:"View",ribbonTab:"Appearance",icon:"moon-theme",toolbar:!0,quickStrip:!0},{id:"appearance.font",label:"Text Size & Typeface",shortLabel:"Text Size",menu:"View",ribbonTab:"Appearance",icon:"font-aa",toolbar:!0},{id:"help.about",label:"About Book Reader",shortLabel:"About",menu:"Help",ribbonTab:"Appearance",icon:"help"}]},"listening-room":{key:"listening-room",family:"consumer",appSlug:"demo-listening-room",appName:"The Listening Room",brandIcon:"audio-waveform",workspaceEyebrow:"Simulated Consumer Music Experience • Zero-Jargon Everyday Controls",workspaceHeading:"The Stardust Engine — Hard Reset (1997 Studio Album)",workspaceSummary:"Listeners switch effortlessly between a traditional menu bar, a clean compact player strip, or category tabs for Albums, Synchronized Lyrics, and Liner Notes—with zero technical terms exposed.",workspaceCodeOrExcerpt:`Now Playing: Track 03 — "Signal Over Progress Street" (04:18)
Synchronized Lyrics: "Streetlamps flicker through the autumn rain / Vintage polysynths warm up the mainstage bus again..."`,statusLeft:"Stopped by Default (Autoplay Off) • Synchronized Lyrics Ready",statusRight:"Album Booklet & Liner Notes Available",views:[{id:"albums.all",title:"All Albums & Singles",category:"Music"},{id:"lyrics.live",title:"Synchronized Lyrics View",category:"Now Playing"},{id:"booklet.notes",title:"Digital Album Booklet & Liner Notes",category:"Now Playing"}],commands:[{id:"music.catalog",label:"Browse Albums",shortLabel:"Albums",menu:"Catalog",ribbonTab:"Music",icon:"cd-disc",toolbar:!0,quickStrip:!0,primary:!0},{id:"music.saved",label:"Saved Favorites",shortLabel:"Favorites",menu:"Catalog",ribbonTab:"Music",icon:"bookmark",toolbar:!0,quickStrip:!0},{id:"player.lyrics",label:"Synchronized Lyrics",shortLabel:"Lyrics",menu:"Now Playing",ribbonTab:"Now Playing",icon:"audio-waveform",shortcut:"L",toolbar:!0,quickStrip:!0},{id:"player.booklet",label:"Album Story & Liner Notes",shortLabel:"Booklet",menu:"Now Playing",ribbonTab:"Now Playing",icon:"book-open",toolbar:!0,quickStrip:!0},{id:"view.appearance",label:"Visual Theme",shortLabel:"Theme",menu:"View",ribbonTab:"Appearance",icon:"moon-theme",toolbar:!0,quickStrip:!0}]}};function Ya(){return`
    <section class="hero" aria-labelledby="ui-shell-hero">
      <span class="eyebrow">Top-Level Cross-Platform Showcase • Windows C++20 • Web &amp; WebView2 • macOS SwiftUI</span>
      <h1 id="ui-shell-hero">RaggieSoft Switchable UI Shell — One Adaptive Chrome Across Windows, Web &amp; Mac</h1>
      <p class="lead">
        Inspired by LibreOffice's <em>View &rarr; User Interface...</em> chooser and classic desktop engineering craft, the
        <strong>RaggieSoft Switchable UI Shell</strong> replaces prototype button rows across all <strong>10 RaggieSoft Studio
        workstations</strong> and all <strong>5 RaggieSoft Consumer apps</strong> with three live-switchable layouts—<strong>Workstation
        Classic</strong>, <strong>Fluent Compact (<code>Ctrl+P</code> / <code>Ctrl+K</code> / <code>&#8984;K</code>)</strong>, and
        <strong>Tabbed Ribbon (<code>42px</code> Compact &amp; <code>76px</code> Expanded)</strong>—plus distraction-free
        <strong>Focus Mode (<code>F11</code> / <code>&#8963;&#8984;F</code>)</strong>.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="#ui-shell-playground">Try Live Interactive Shell Below &darr;</a>
        <a class="btn btn-outline" href="/ui-shell/llms-ui-shell.txt">Cold-Start Spec (llms-ui-shell.txt)</a>
        <a class="btn btn-outline" href="https://books.raggiesoft.com/library">Live Consumer Pilot: Book Reader</a>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/installer-studio">Studio Pilot: Installer Studio</a>
      </div>
    </section>

    <section id="ui-shell-playground" aria-labelledby="playground-heading" style="margin-bottom: 2.5rem;">
      <span class="eyebrow">Live Custom Element Sandbox • Powered by Production raggiesoft-ui-shell.{js,css}</span>
      <h2 id="playground-heading" style="margin-top: 0.25rem;">Interactive Switchable UI Shell Playground</h2>
      <p>
        Every button below drives a real, live <code>&lt;rs-ui-shell&gt;</code> instance inside the preview frame. Toggle between
        <strong>Studio (<code>family="studio"</code>)</strong> and <strong>Consumer Zero-Jargon (<code>family="consumer"</code>)</strong>
        presets, switch UI modes or Ribbon density without reloading, press <strong>Quick Jump</strong> or <strong>UI Chooser Modal...</strong>,
        and inspect the cross-platform <code>ui-preferences.json</code> payload in real time.
      </p>

      <div class="ui-shell-control-deck" role="region" aria-label="Interactive UI Shell Sandbox Controls">
        <div class="ui-shell-control-row">
          <span class="ui-shell-control-label" id="preset-group-label">1. App Family &amp; Preset:</span>
          <div class="btn-row" role="group" aria-labelledby="preset-group-label">
            <button type="button" class="btn btn-primary" data-shell-preset="installer-studio" aria-pressed="true">
              Studio: Installer Studio
            </button>
            <button type="button" class="btn btn-outline" data-shell-preset="book-reader" aria-pressed="false">
              Consumer: Book Reader (Zero Jargon)
            </button>
            <button type="button" class="btn btn-outline" data-shell-preset="listening-room" aria-pressed="false">
              Consumer: Listening Room (Zero Jargon)
            </button>
          </div>
        </div>

        <div class="ui-shell-control-row">
          <span class="ui-shell-control-label" id="mode-group-label">2. Live UI Mode:</span>
          <div class="btn-row" role="group" aria-labelledby="mode-group-label">
            <button type="button" class="btn btn-outline" data-shell-mode="workstation_classic" aria-pressed="false">
              <span data-mode-label="classic">Workstation Classic</span>
            </button>
            <button type="button" class="btn btn-primary" data-shell-mode="fluent_compact" aria-pressed="true">
              <span data-mode-label="compact">Fluent Compact</span>
            </button>
            <button type="button" class="btn btn-outline" data-shell-mode="tabbed_ribbon_compact" aria-pressed="false">
              <span data-mode-label="ribbon-compact">Tabbed Ribbon (42px)</span>
            </button>
            <button type="button" class="btn btn-outline" data-shell-mode="tabbed_ribbon_expanded" aria-pressed="false">
              <span data-mode-label="ribbon-expanded">Tabbed Ribbon (76px)</span>
            </button>
            <button type="button" class="btn btn-outline" data-shell-action="quick-jump">
              Quick Jump
            </button>
            <button type="button" class="btn btn-outline" data-shell-action="chooser">
              UI Chooser Modal...
            </button>
            <button type="button" class="btn btn-outline" data-shell-action="focus" aria-pressed="false">
              Toggle Focus Mode
            </button>
          </div>
        </div>

        <div class="ui-shell-control-row">
          <span class="ui-shell-control-label" id="palette-group-label">3. Surface Palette:</span>
          <div class="btn-row" role="group" aria-labelledby="palette-group-label">
            <button type="button" class="btn btn-primary" data-shell-palette="dark" aria-pressed="true">Dark Workstation</button>
            <button type="button" class="btn btn-outline" data-shell-palette="light" aria-pressed="false">Light Paper</button>
            <button type="button" class="btn btn-outline" data-shell-palette="sepia" aria-pressed="false">Warm Sepia</button>
            <button type="button" class="btn btn-outline" data-shell-palette="dark-sepia" aria-pressed="false">Evening Sepia</button>
          </div>
        </div>
      </div>

      <div id="ui-shell-demo-window" class="ui-shell-demo-window" data-demo-palette="dark">
        <rs-ui-shell
          id="rs-demo-shell"
          family="studio"
          app-slug="demo-installer-studio"
          app-name="RaggieSoft Installer Studio"
          brand-icon="package-cube"
          default-mode="fluent_compact"
          data-rs-shell-theme="dark"
        ></rs-ui-shell>

        <div class="ui-shell-demo-workspace">
          <div class="ui-shell-demo-main">
            <span class="eyebrow" id="demo-ws-eyebrow">Simulated Studio Workstation Canvas • Static /MT Win32 C++20 Parity</span>
            <h3 id="demo-ws-heading" style="margin-top: 0.2rem;">installer-studio.rsip — Visual Package Designer &amp; Validator</h3>
            <p id="demo-ws-summary">
              In Studio apps (<code>family="studio"</code>), the shell exposes technical engineering terminology, compiler shortcuts
              (<code>F7</code> Build, <code>F5</code> Run Setup), target architecture selectors, and multi-DPI procedural vector icons.
            </p>
            <pre class="code-block" id="demo-ws-code" style="margin: 0.75rem 0 0;">[Package]
Name           = RaggieSoft Installer Studio
Version        = 1.0.0
Architecture   = $(ARCH)
BuildUniversal = true

[UI]
WizardLayout   = aerowizard
IconFile       = ..\\..\\..\\assets\\InstallerStudio.ico</pre>
          </div>

          <aside class="ui-shell-demo-telemetry" aria-label="Live Shell State and Sync Payload">
            <span class="eyebrow">Live Event &amp; Sync Inspector</span>
            <p id="demo-last-event" class="ui-shell-event-pill" aria-live="polite">
              Ready — click any menu item, toolbar icon, Ribbon tab, or Quick Jump command above.
            </p>
            <pre class="code-block" id="demo-prefs-json" style="margin: 0; font-size: 0.78rem;">{
  "schemaVersion": 2,
  "suiteDefaultUiMode": "fluent_compact",
  "consumerDefaultUiMode": "fluent_compact",
  "ribbonExpanded": false,
  "perToolOverrides": {}
}</pre>
          </aside>
        </div>

        <div class="ui-shell-demo-statusbar" role="status" aria-live="polite">
          <span id="demo-status-left">Ready • 0 Errors, 0 Warnings (RSG001 Clean-Room Guard Active)</span>
          <span id="demo-status-right">Target: Universal (ARM64 + x64) • Static /MT</span>
        </div>
      </div>
    </section>

    <section aria-labelledby="platforms-heading">
      <span class="eyebrow">Three Native &amp; Web Stacks • Zero Bloated Frameworks • 100% Keyboard &amp; Screen-Reader Parity</span>
      <h2 id="platforms-heading" style="margin-top: 0.25rem;">Cross-Platform Engineering Architecture</h2>
      <div class="card-grid">
        <article class="card" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">Platform 1 • Windows 11 x64 &amp; ARM64 • Zero External DLLs</span>
            <h3>Static <code>/MT</code> Win32 C++20 (<code>RaggieSoftStudioShell.hpp</code>)</h3>
            <p>
              Header-only native Win32 shell paired with <strong><code>RaggieSoftStudioIcons.hpp</code></strong> (40 procedural GDI+
              vector icons rendered into crisp 32-bit premultiplied ARGB <code>HIMAGELIST</code> strips across <code>100%..250%</code>
              <code>WM_DPICHANGED</code> scaling). Includes owner-drawn Dark/Light/High-Contrast <code>MenuBarStrip</code>,
              <code>MiniToolbarStrip</code> (<code>28px</code>), <code>StatusBarStrip</code> (<code>24px</code>), hosted Win32
              <code>COMBOBOX</code> slots, in-memory modal <code>Ctrl+P</code>/<code>Ctrl+K</code> Quick Jump &amp; UI Chooser dialogs,
              and instant cross-process live sync via <code>RegisterWindowMessageW</code> (<code>HWND_BROADCAST</code>).
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://raggiesoftstudio.com/installer-studio">Pilot: Installer Studio &rarr;</a>
            <a class="btn btn-outline" href="/ui-shell/llms-ui-shell.txt">Read C++20 API Spec</a>
          </div>
        </article>

        <article class="card" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">Platform 2 • Browser Subdomains &amp; Windows Hybrid WebView2</span>
            <h3>Framework-Agnostic Custom Element (<code>&lt;rs-ui-shell&gt;</code>)</h3>
            <p>
              Zero-dependency Vanilla ES2022 + CSS Custom Element (<code>raggiesoft-ui-shell.{js,css}</code>) mounting cleanly inside
              PHP 8.5 SSR (<em>Book Reader</em>), SvelteKit 2 (<em>The Listening Room</em>), Web Awesome PWA (<em>Backstage</em>),
              Fluent UI WC (<em>Launcher</em>), and TypeScript (<em>StoreTrainer</em>). Implements WAI-ARIA <code>menubar</code>,
              <code>toolbar</code>, and <code>tablist</code> roving <code>tabindex</code>, collapses cleanly below <code>768px</code>
              into our single-hamburger mobile drawer, and bridges <code>window.chrome.webview</code> in hybrid Windows apps directly to
              <code>%LOCALAPPDATA%\\RaggieSoft\\ui-preferences.json</code> and native Win32 <code>F11</code> fullscreen!
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://books.raggiesoft.com/library">Pilot: Web Book Reader &rarr;</a>
            <a class="btn btn-outline" href="/shell/raggiesoft-ui-shell.js">Inspect ES2022 Source</a>
          </div>
        </article>

        <article class="card" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">Platform 3 • macOS, iPadOS, iOS &amp; Apple Multiplatform</span>
            <h3>Native Apple HIG SwiftUI (<code>RaggieSoftUiShell.swift</code>)</h3>
            <p>
              Respects Apple Human Interface Guidelines by keeping macOS's native top-of-screen system Menu Bar intact via
              SwiftUI <code>.commands { RaggieSoftUiShellCommands(...) }</code> while live-switching the in-window Mac toolbar
              chrome (<code>RaggieSoftUiShellContainer</code>) between <strong>Classic Toolbar</strong>, <strong>Compact Bar
              (<code>&#8984;K</code>)</strong>, <strong>Category Tabs</strong>, and <strong>Reading Focus
              (<code>&#8963;&#8984;F</code>)</strong>. Synchronizes across open Mac apps via
              <code>~/Library/Application Support/RaggieSoft/ui-preferences.json</code> + <code>DistributedNotificationCenter</code>.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-outline" href="https://books.raggiesoft.com">1:1:1 Book Reader Sync</a>
            <a class="btn btn-outline" href="/repositories">Browse Source Repos</a>
          </div>
        </article>

        <article class="card" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">Platform 4 • Linux x86_64 &amp; aarch64 • All Window Managers &amp; Compositors</span>
            <h3>All-WM Linux C++20 SDK (<code>RaggieSoftLinuxShell.hpp</code>)</h3>
            <p>
              Engineered for <strong>every Linux window manager</strong>—including tiling &amp; standalone WMs
              (<code>Hyprland</code>, <code>Sway</code>, <code>i3</code>, <code>bspwm</code>, <code>dwm</code>, <code>Openbox</code>,
              <code>IceWM</code>) where no desktop global-menu panel or CSD headerbar exists (<code>RSG-LINUX-WM-001</code>), as well
              as <code>KDE Plasma</code>, <code>GNOME</code>, <code>COSMIC</code>, <code>XFCE</code>, and <code>MATE</code>. Keeps the
              in-window Switchable UI Shell active everywhere, syncs via <code>$XDG_CONFIG_HOME/raggiesoft/ui-preferences.json</code>,
              and emits canonical <code>GTK4</code> <code>GMenu</code> + <code>KDE KXmlGui</code> XML!
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-outline" href="/ui-shell/llms-ui-shell.txt">Linux All-WM Spec</a>
            <a class="btn btn-outline" href="/repositories">Browse Source Repos</a>
          </div>
        </article>
      </div>
    </section>

    <section aria-labelledby="v0100-native-tour-heading">
      <span class="eyebrow">Shipped in v0.1.0 • Real Native Win32 C++20 Captures &amp; 11 Multi-DPI .ico Assets</span>
      <h2 id="v0100-native-tour-heading" style="margin-top: 0.25rem;">v0.1.0 Visual Tour: Convertible UI Modes &amp; Custom Windows 11 Icon Suite</h2>
      <p>
        Captured directly from the shipping static <code>/MT</code> Win32 C++20 executables in <strong>RaggieSoft Installer Studio
        <code>v0.1.0</code></strong> and <strong>MSI Prism <code>v0.1.0</code></strong>—opening maximized by default
        (<code>SW_SHOWMAXIMIZED</code>), enforcing <code>&amp;Help</code> as the rightmost menu across every tool, and embedding
        7-frame (<code>16px</code>&ndash;<code>256px</code>) 32-bit ARGB icons across all 12 executables and Explorer document types:
      </p>
      <div class="lab-grid-2x2">
        <article class="card">
          <a href="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-ide-classic-ui.png" target="_blank" rel="noopener">
            <img src="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-ide-classic-ui.png"
                 alt="InstallerStudio.exe v0.1.0 in Mode 1 Workstation Classic showing Dark Menu Bar, grouped multi-DPI vector icon toolbar, Royal Cobalt Build split-button, flush 28px Features mini-toolbar, and 24px status bar."
                 loading="lazy" style="width: 100%; height: auto; border-radius: 6px; margin-bottom: 0.75rem;" />
          </a>
          <span class="eyebrow">Mode 1 • Workstation Classic</span>
          <h3>Owner-Drawn Menu Bar + Multi-DPI Vector Icon Toolbar</h3>
          <p>
            Replaces wide text-button grids with crisp DPI-scaled vector icons, vertical group dividers, split-dropdown build
            actions, flush <code>28px</code> in-pane mini-toolbars, and a clickable <code>24px</code> status bar.
          </p>
        </article>

        <article class="card">
          <a href="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-ide-compact-ui.png" target="_blank" rel="noopener">
            <img src="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-ide-compact-ui.png"
                 alt="InstallerStudio.exe v0.1.0 in Mode 2 Fluent Compact showing inline menu bar, centered Ctrl+P Quick Jump command search pill, and slim 38px command strip."
                 loading="lazy" style="width: 100%; height: auto; border-radius: 6px; margin-bottom: 0.75rem;" />
          </a>
          <span class="eyebrow">Mode 2 • Fluent Compact (<code>Ctrl+P</code>)</span>
          <h3>Unified Menu Row + Centered Quick Jump Search</h3>
          <p>
            Folds top menus and instant keyboard view/command search (<code>Ctrl+P</code>) into one compact row above a
            <code>38px</code> action strip so tree hierarchies and code editors get maximum vertical screen space.
          </p>
        </article>

        <article class="card">
          <a href="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-ide-ribbon-ui.png" target="_blank" rel="noopener">
            <img src="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-ide-ribbon-ui.png"
                 alt="InstallerStudio.exe v0.1.0 in Mode 3 Tabbed Ribbon showing LibreOffice-style Home, Wizards, Packaging, RaggieScript, and Help category tabs with expanded 76px labeled vector command buttons."
                 loading="lazy" style="width: 100%; height: auto; border-radius: 6px; margin-bottom: 0.75rem;" />
          </a>
          <span class="eyebrow">Mode 3 • Tabbed Ribbon (<code>42px</code> / <code>76px</code>)</span>
          <h3>Toggleable Simplified &amp; Expanded Category Ribbon</h3>
          <p>
            Organizes authoring, wizards, packaging, signing, and scripting commands into clean category tabs—toggleable in one
            click between a <code>42px</code> single-row strip and <code>76px</code> labeled icon tiles.
          </p>
        </article>

        <article class="card">
          <a href="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-icon-suite-sheet.png" target="_blank" rel="noopener">
            <img src="https://assets.raggiesoft.com/desktop-apps/windows/apps/installer-studio/screenshots/v0100-icon-suite-sheet.png"
                 alt="Complete 11-asset multi-DPI (16px to 256px 32-bit ARGB) Windows 11 .ico suite for InstallerStudio, SetupWizard, MsiPrism, DialogSampler, SelfExtractor, RsPatch, RsUpdate, HelpViewer, and .rsip, .rsis, and .rssc Explorer documents."
                 loading="lazy" style="width: 100%; height: auto; border-radius: 6px; margin-bottom: 0.75rem;" />
          </a>
          <span class="eyebrow">11 Bespoke 7-Frame ARGB <code>.ico</code> Assets</span>
          <h3>100% Custom App &amp; Explorer Document Icons</h3>
          <p>
            Every executable (<code>RT_GROUP_ICON &ge; 1</code> enforced in <code>insttests.exe</code>) and every registered
            file type (<code>.rsip</code>, <code>.rsis</code>, <code>.rssc</code>) carries crisp <code>16px</code>&ndash;<code>256px</code>
            Windows 11 artwork—zero generic Windows placeholder icons anywhere.
          </p>
        </article>
      </div>
      <div class="btn-row" style="margin-top: 1rem;">
        <a class="btn btn-primary" href="https://raggiesoftstudio.com/installer-studio#gallery">Visual Tour on raggiesoftstudio.com/installer-studio &rarr;</a>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/products">All 10 Studio Products</a>
      </div>
    </section>

    <section aria-labelledby="vocabulary-heading">
      <span class="eyebrow">Dual-Audience UX Discipline • Technical Precision for Developers, Warm Clarity for Everyday Readers</span>
      <h2 id="vocabulary-heading" style="margin-top: 0.25rem;">Studio vs. Consumer Vocabulary Gate</h2>
      <p>
        One shared UI Shell engine powers both product families while enforcing a strict copy boundary: <strong>RaggieSoft Studio</strong>
        uses exact engineering labels, whereas <strong>RaggieSoft Consumer</strong> properties never expose developer jargon
        (no <em>Workstation</em>, <em>Fluent</em>, <em>76px</em>, <em>WCAG</em>, <em>ARM64</em>, or <em>localStorage</em> in consumer UI).
      </p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Shell Surface / Control</th>
              <th scope="col">RaggieSoft Studio (<code>family="studio"</code>)</th>
              <th scope="col">RaggieSoft Consumer (<code>family="consumer"</code>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Mode 1 (Traditional)</th>
              <td><strong>Workstation Classic</strong> (Menu Bar + 28px Icon Toolbar)</td>
              <td><strong>Classic Toolbar</strong> (Familiar top menus &amp; icon buttons)</td>
            </tr>
            <tr>
              <th scope="row">Mode 2 (Modern Default)</th>
              <td><strong>Fluent Compact</strong> (Unified Bar + <code>Ctrl+P</code> Quick Jump)</td>
              <td><strong>Compact Bar</strong> (Slim bar with <code>Ctrl+K</code> Quick Search)</td>
            </tr>
            <tr>
              <th scope="row">Mode 3 (Categorized)</th>
              <td><strong>Tabbed Ribbon</strong> (<code>42px</code> Compact Strip &amp; <code>76px</code> Expanded Tiles)</td>
              <td><strong>Category Tabs</strong> (Compact or Large Labeled Buttons by Activity)</td>
            </tr>
            <tr>
              <th scope="row">Distraction-Free Toggle</th>
              <td><strong>Focus Mode (<code>F11</code>)</strong> — Maximizes code, AST, or dialog canvas</td>
              <td><strong>Reading Focus (<code>F11</code> / <code>&#8963;&#8984;F</code>)</strong> — Hides toolbars while reading</td>
            </tr>
            <tr>
              <th scope="row">Switcher Dialog Entry</th>
              <td><em>View &rarr; User Interface...</em> (Apply to Tool vs. All Studio Apps)</td>
              <td><em>View &rarr; Layout Style...</em> (Use in App vs. Use Across All RaggieSoft Apps)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="menu-order-heading">
      <span class="eyebrow">Enforced Across All Properties (RSG-MENU-ORDER) • Apple HIG, Windows UX, Linux GNOME/KDE &amp; IBM CUA</span>
      <h2 id="menu-order-heading" style="margin-top: 0.25rem;">Canonical Cross-Platform Menu Bar Ordering</h2>
      <p>
        Every RaggieSoft menu bar—across pure Win32 C++20, Web/PWA Custom Elements, hybrid <code>WebView2</code>, and native macOS
        SwiftUI—deterministically sorts top-level menus into standardized operating-system positions so <code>View</code>
        <strong>never</strong> renders after domain menus or <code>Help</code>, and <code>Help</code> is <strong>100% guaranteed to
        remain rightmost</strong> (enforced fatally at deploy time by <code>jenna-sync.sh</code>):
      </p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Platform Standard</th>
              <th scope="col">Canonical Left-to-Right Menu Sequence</th>
              <th scope="col">RaggieSoft Enforcement Mechanism</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Apple Human Interface Guidelines (macOS &amp; iPadOS)</th>
              <td><code>(App Name) &rarr; File &rarr; Edit &rarr; Format &rarr; View &rarr; [App-Specific] &rarr; Window &rarr; Help</code></td>
              <td><code>RaggieSoftUiShellCommands</code> injects Layout Style, <code>&#8984;K</code> Quick Search, and <code>&#8963;&#8984;F</code> Focus directly into Apple's native <strong><code>View</code></strong> menu via <code>CommandGroup(after: .toolbar)</code>.</td>
            </tr>
            <tr>
              <th scope="row">Microsoft Windows UX Guidelines (Win32 / WinUI)</th>
              <td><code>File &rarr; Edit &rarr; View &rarr; [App-Specific] &rarr; Tools &rarr; Window &rarr; Help</code></td>
              <td><code>StudioShellHost::CanonicalMenuOrderRank</code> runs <code>std::stable_sort</code> (<code>10..100</code>) and merges <code>Appearance</code> into <code>View</code> (<code>30</code>), locking <code>Help</code> at <code>100</code>.</td>
            </tr>
            <tr>
              <th scope="row">Web / PWA &amp; Hybrid WebView</th>
              <td><code>File / Library &rarr; Edit &rarr; View &rarr; Go &rarr; [App-Specific] &rarr; Tools &rarr; Settings &rarr; Window &rarr; Help</code></td>
              <td><code>buildCanonicalMenuGroups()</code> in <code>raggiesoft-ui-shell.js</code> + build-time <code>verify-ui-shell-compliance.mjs</code> gate across <code>prerender.mjs</code> &amp; <code>jenna-sync.sh</code>.</td>
            </tr>
            <tr>
              <th scope="row">Linux — All Window Managers (<code>i3</code>, <code>Sway</code>, <code>Hyprland</code>, <code>KDE</code>, <code>GNOME</code>, <code>XFCE</code>, <code>COSMIC</code>)</th>
              <td><code>File / Library &rarr; Edit &rarr; View &rarr; Go &rarr; [App-Specific] &rarr; Tools &rarr; Settings &rarr; Window &rarr; Help</code></td>
              <td><code>LinuxShellHost</code> (<code>RaggieSoftLinuxShell.hpp</code>) keeps in-window chrome active on tiling/frameless WMs (<code>RSG-LINUX-WM-001</code>), exports optional <code>DBusMenu</code> on Plasma/MATE/XFCE, and gates <code>CMake</code> / <code>build-and-verify.sh</code>.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="rollout-heading">
      <span class="eyebrow">Portfolio-Wide Adoption • 10 Studio Tools + 5 Consumer Apps</span>
      <h2 id="rollout-heading" style="margin-top: 0.25rem;">Portfolio Adoption &amp; Shared Preference Schema (<code>schemaVersion: 2</code>)</h2>
      <div class="lab-grid-2x2">
        <article class="card">
          <div>
            <span class="eyebrow">Phase 1 Pilots Live • Suite-Wide Rollout Ready</span>
            <h3>15 Interactive Products Standardized</h3>
            <p>
              <strong>Phase 1 Pilots Shipped:</strong> <strong>RaggieSoft Installer Studio <code>v0.1.0</code></strong> &amp;
              <strong>RaggieSoft MSI Prism <code>v0.1.0</code></strong> (native static <code>/MT</code> Win32 C++20 IDEs opening
              <code>SW_SHOWMAXIMIZED</code> by default with <code>&amp;Help</code> rightmost + 11 bespoke multi-DPI Windows 11 icons
              including <code>.rsip</code>/<code>.rsis</code>/<code>.rssc</code> document icons) and <strong>RaggieSoft Book Reader</strong>
              in <code>1:1:1</code> lockstep across <code>books.raggiesoft.com</code>, Windows <code>BookReader.exe</code>, and macOS SwiftUI!
            </p>
            <p>
              <strong>Ready for Remaining Portfolio:</strong> Help Studio, Publishing Studio, Showcase Studio, Training Studio,
              Accessibility Studio, Document Studio, Localization Studio, Launcher Studio, Audio Studio, The Listening Room,
              Backstage, RaggieSoft Launcher, and StoreTrainer. (Editorial sites like <code>raggiesoft.com</code> and
              <code>michaelpragsdale.com</code> intentionally keep their slim single-row site headers.)
            </p>
          </div>
        </article>

        <article class="card">
          <div>
            <span class="eyebrow">Cross-Process Sync • Windows, Web &amp; macOS</span>
            <h3>Canonical <code>ui-preferences.json</code> Contract</h3>
            <p>
              Stored at <code>%LOCALAPPDATA%\\RaggieSoft\\ui-preferences.json</code> on Windows,
              <code>~/Library/Application Support/RaggieSoft/ui-preferences.json</code> on macOS, and mirrored to
              <code>.raggiesoft.com</code> + <code>BroadcastChannel</code> on the Web:
            </p>
            <pre class="code-block" style="margin: 0.5rem 0 0; font-size: 0.8rem;">{
  "schemaVersion": 2,
  "suiteDefaultUiMode": "fluent_compact",
  "consumerDefaultUiMode": "fluent_compact",
  "ribbonExpanded": false,
  "perToolOverrides": {
    "installer-studio": "workstation_classic",
    "book-reader": "tabbed_ribbon"
  }
}</pre>
          </div>
        </article>
      </div>
    </section>
  `}function en(){const e=document.getElementById("ui-shell-demo-window"),t=document.getElementById("rs-demo-shell");if(!e||!t)return;let r="installer-studio",o=!1;const i=document.getElementById("demo-ws-eyebrow"),a=document.getElementById("demo-ws-heading"),n=document.getElementById("demo-ws-summary"),s=document.getElementById("demo-ws-code"),c=document.getElementById("demo-status-left"),l=document.getElementById("demo-status-right"),d=document.getElementById("demo-last-event"),f=document.getElementById("demo-prefs-json"),h=document.querySelector('[data-mode-label="classic"]'),b=document.querySelector('[data-mode-label="compact"]'),_=document.querySelector('[data-mode-label="ribbon-compact"]'),p=document.querySelector('[data-mode-label="ribbon-expanded"]');function y(){const g=window.RaggieSoftUiShell;return g&&typeof g.loadPrefs=="function"?g.loadPrefs():null}function S(g){g==="consumer"?(h&&(h.textContent="Classic Toolbar"),b&&(b.textContent="Compact Bar"),_&&(_.textContent="Category Tabs (Compact)"),p&&(p.textContent="Category Tabs (Large)")):(h&&(h.textContent="Workstation Classic"),b&&(b.textContent="Fluent Compact"),_&&(_.textContent="Tabbed Ribbon (42px)"),p&&(p.textContent="Tabbed Ribbon (76px)"))}function L(g,u){const R=g==="tabbed_ribbon"?u?"tabbed_ribbon_expanded":"tabbed_ribbon_compact":g;document.querySelectorAll("[data-shell-mode]").forEach(x=>{const A=x.dataset.shellMode===R;x.setAttribute("aria-pressed",A?"true":"false"),x.classList.toggle("btn-primary",A),x.classList.toggle("btn-outline",!A)})}function E(g){g&&d&&(d.textContent=g);const u=y();f&&u&&(f.textContent=JSON.stringify(u,null,2))}function ae(g){var A,he;const u=sr[g];if(!u||!t)return;r=g,t.setAttribute("family",u.family),t.setAttribute("app-slug",u.appSlug),t.setAttribute("app-name",u.appName),t.setAttribute("brand-icon",u.brandIcon),(A=t.setConfig)==null||A.call(t,{appSlug:u.appSlug,appName:u.appName,family:u.family,brandIcon:u.brandIcon,defaultMode:"fluent_compact",commands:u.commands,views:u.views}),i&&(i.textContent=u.workspaceEyebrow),a&&(a.textContent=u.workspaceHeading),n&&(n.textContent=u.workspaceSummary),s&&(s.textContent=u.workspaceCodeOrExcerpt),c&&(c.textContent=u.statusLeft),l&&(l.textContent=u.statusRight),S(u.family),document.querySelectorAll("[data-shell-preset]").forEach(se=>{const Oe=se.dataset.shellPreset===g;se.setAttribute("aria-pressed",Oe?"true":"false"),se.classList.toggle("btn-primary",Oe),se.classList.toggle("btn-outline",!Oe)});const R=((he=t.getActiveMode)==null?void 0:he.call(t))||"fluent_compact",x=y();L(R,!!(x!=null&&x.ribbonExpanded)),E(`Loaded preset: ${u.appName} (family="${u.family}")`)}const ne=()=>{ae(r)};typeof customElements<"u"&&customElements.get("rs-ui-shell")?ne():typeof customElements<"u"&&customElements.whenDefined("rs-ui-shell").then(ne),document.querySelectorAll("[data-shell-preset]").forEach(g=>{g.addEventListener("click",()=>{const u=g.dataset.shellPreset;u&&sr[u]&&ae(u)})}),document.querySelectorAll("[data-shell-mode]").forEach(g=>{g.addEventListener("click",()=>{var R,x,A;const u=g.dataset.shellMode||"fluent_compact";u==="tabbed_ribbon_compact"?((R=t.setMode)==null||R.call(t,"tabbed_ribbon",{ribbonExpanded:!1}),L("tabbed_ribbon",!1)):u==="tabbed_ribbon_expanded"?((x=t.setMode)==null||x.call(t,"tabbed_ribbon",{ribbonExpanded:!0}),L("tabbed_ribbon",!0)):((A=t.setMode)==null||A.call(t,u,{}),L(u,!1)),E(`Switched mode -> ${u}`)})}),document.querySelectorAll("[data-shell-action]").forEach(g=>{g.addEventListener("click",()=>{var R,x,A;const u=g.dataset.shellAction;u==="quick-jump"?((R=t.openQuickJumpModal)==null||R.call(t),E("Opened Quick Jump command palette")):u==="chooser"?((x=t.openChooserModal)==null||x.call(t),E("Opened UI Mode Chooser dialog")):u==="focus"&&(o=!o,(A=t.setFocusMode)==null||A.call(t,o),g.setAttribute("aria-pressed",o?"true":"false"),g.classList.toggle("btn-primary",o),g.classList.toggle("btn-outline",!o),E(o?"Entered Focus Mode (chrome collapsed to floating pill)":"Exited Focus Mode"))})}),document.querySelectorAll("[data-shell-palette]").forEach(g=>{g.addEventListener("click",()=>{const u=g.dataset.shellPalette||"dark";e.setAttribute("data-demo-palette",u),t.setAttribute("data-rs-shell-theme",u==="light"||u==="sepia"?"light":"dark"),e.classList.toggle("theme-sepia",u==="sepia"),e.classList.toggle("theme-dark-sepia",u==="dark-sepia"),document.querySelectorAll("[data-shell-palette]").forEach(R=>{const x=R===g;R.setAttribute("aria-pressed",x?"true":"false"),R.classList.toggle("btn-primary",x),R.classList.toggle("btn-outline",!x)}),E(`Switched preview palette -> ${u}`)})}),t.addEventListener("rs-shell-command",g=>{const u=g.detail;E(`Executed command: ${(u==null?void 0:u.label)||(u==null?void 0:u.id)} (${u==null?void 0:u.id})`)}),t.addEventListener("rs-shell-mode-change",g=>{const u=g.detail;L((u==null?void 0:u.mode)||"fluent_compact",!!(u!=null&&u.ribbonExpanded)),E(`Mode updated via shell: ${u==null?void 0:u.mode} (ribbonExpanded=${!!(u!=null&&u.ribbonExpanded)})`)})}const tn="Fictitious Persons & Entities Disclaimer: All narrative characters (including Zoë Wren Brooks, Jordan Fuller, and Daniel Brooks), bands (including The Stardust Engine), biographies, universities (including Commonwealth Polytechnic Institute / CPI, Virginia Dominion University / VDU, The Forgers, and The Crucible), corporations (including Vectron Energy Corp., OmniCorp, Apex Records, Prairie Coachworks, and Sainte-Claire), transit agencies (BRT and CVTA), in-universe legal filings, and events across RaggieSoft creative works are works of fiction. In real life, RaggieSoft, RaggieSoft Studio, RaggieSoft Media, Engine Room Records, Ocean View Archives, and RaggieSoft Story Crossroads are unincorporated personal creative and software imprints of Michael P. Ragsdale (not registered corporations or LLCs).";function rn(){return`
    <section class="hero" aria-labelledby="dev-hero">
      <span class="eyebrow">The Engineering Behind RaggieSoft • Open Languages, Schemas &amp; Studio Architecture</span>
      <h1 id="dev-hero">raggiesoft.dev — Compilers, Schemas &amp; Open-Source Engineering</h1>
      <p class="lead">
        Explore our open-source web frameworks, compilers, and free creator tools under the <strong>MIT License</strong>,
        open <strong>CC BY 4.0</strong> machine-readable schemas and agent skills, and our proprietary
        <strong><a href="https://raggiesoftstudio.com">RaggieSoft Studio</a></strong> enterprise platform. Each language
        and engineering stack gets its own dedicated <strong><code>&lt;project&gt;.raggiesoft.dev</code></strong> portal—starting with
        <strong><a href="https://raggiescript.raggiesoft.dev"><code>raggiescript.raggiesoft.dev</code></a></strong> and
        <strong><a href="https://finsharp.raggiesoft.dev"><code>finsharp.raggiesoft.dev</code></a></strong>.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/ui-shell">Switchable UI Shell Showcase &rarr;</a>
        <a class="btn btn-outline" href="https://raggiescript.raggiesoft.dev">RaggieScript Docs (raggiescript.raggiesoft.dev)</a>
        <a class="btn btn-outline" href="https://finsharp.raggiesoft.dev">Fin# Docs (finsharp.raggiesoft.dev)</a>
        <a class="btn btn-outline" href="/labs">RaggieSoft Labs</a>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com">RaggieSoft Studio (Enterprise B2B)</a>
        <a class="btn btn-outline" href="https://github.com/raggiesoft">GitHub (@raggiesoft)</a>
      </div>
    </section>

    <section aria-labelledby="subdomains-heading" style="margin-bottom: 2rem;">
      <span class="eyebrow">Dogfooded Standalone RaggieSoft Reference Portals • Compiled by Help Studio v0.1.0 (rshbuild.exe)</span>
      <h2 id="subdomains-heading" style="margin-top: 0.25rem;">Live <code>*.raggiesoft.dev</code> Language &amp; API Portals</h2>
      <div class="lab-grid-2x2">
        <article class="card" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">Canonical Language Reference • 17 Chapters • 275+ Indexed Calls, RaggieScript MSI, StoreScript &amp; .NET SDK</span>
            <h3><a href="https://raggiescript.raggiesoft.dev">raggiescript.raggiesoft.dev</a> — RaggieScript v0.1.0 (<code>.rssc</code>)</h3>
            <p>
              Complete three-column <strong>RaggieSoft Reference Portal</strong> documenting all <strong>31 built-in namespaces</strong>,
              <code>defer</code> LIFO cleanup, <code>?.</code> optional chaining, built-in <code>raggiescript.exe test</code> runner,
              <strong>RaggieScript MSI</strong> (<code>Engine = raggiescript-msi</code> + <code>RsscMsiCa.dll</code> <code>msi.session.*</code>),
              23-method zero-DLL <code>archive.*</code> suite (<code>.7z</code>/<code>LZMA2</code>, <code>.zip</code>,
              <code>.rswpak</code>, <code>.cab</code>, <code>.tar.zst</code>, <code>.iso</code>, <code>.wim</code>), Reg-Free COM
              <code>com.generateRegFreeManifest</code>, <strong>StoreScript (<code>use storescript;</code> for StoreTrainer)</strong>,
              <strong>Story Crossroads (<code>use crossroads;</code>)</strong>, and the <strong>two-way <code>.NET</code> Host SDK</strong>!
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://raggiescript.raggiesoft.dev">Open RaggieScript Docs &rarr;</a>
            <a class="btn btn-outline" href="https://raggiescript.raggiesoft.dev/storescript-and-crossroads.html">StoreScript &amp; Crossroads</a>
            <a class="btn btn-outline" href="https://raggiescript.raggiesoft.dev/api-index.html">Master A&ndash;Z API Index</a>
          </div>
        </article>

        <article class="card" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">From /books/aubrie Plot Device to Real MIT Language • 6 Chapters</span>
            <h3><a href="https://finsharp.raggiesoft.dev">finsharp.raggiesoft.dev</a> — Fin# (<em>Financial Sharp</em> / <code>finsc</code>)</h3>
            <p>
              Standalone language specification &amp; conservation reference for <code>Fin#</code>—tracing how a plot device
              co-developed for Zo&euml; Wren Brooks and Jordan Fuller in
              <a href="https://books.raggiesoft.com/aubrie/fall-semester-2015/the-5-45-am-problem-the-birth-of-fin-home-on-geneva-street/part-3-question-the-rules-the-birth-of-fin"><em>The Eleventh Child</em> (<code>/books/aubrie</code>)</a>
              became a real MIT-licensed linear-type <code>.NET</code> financial language enforcing Conservation of Capital
              (<code>FIN0001</code>&ndash;<code>FIN0005</code>).
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://finsharp.raggiesoft.dev">Open Fin# Docs &rarr;</a>
            <a class="btn btn-outline" href="https://finsharp.raggiesoft.dev/origin-in-aubrie.html">Origin in /books/aubrie</a>
            <a class="btn btn-outline" href="/labs/finsharp">Interactive Simulator</a>
          </div>
        </article>
      </div>
    </section>

    <section aria-labelledby="projects-heading" x-data="{ filter: 'all' }">
      <h2 id="projects-heading">Flagship Engineering Suites, Compilers &amp; Platforms</h2>
      <div class="btn-row" style="margin-bottom: 1.25rem;" role="group" aria-label="Filter Engineering Efforts by Discipline">
        <button type="button" class="btn" :class="filter === 'all' ? 'btn-primary' : 'btn-outline'" @click="filter = 'all'">All Efforts (9)</button>
        <button type="button" class="btn" :class="filter === 'compilers' ? 'btn-primary' : 'btn-outline'" @click="filter = 'compilers'">Compilers &amp; Labs (Fin# / RaggieScript)</button>
        <button type="button" class="btn" :class="filter === 'desktop' ? 'btn-primary' : 'btn-outline'" @click="filter = 'desktop'">RaggieSoft Studio &amp; Native Apps</button>
        <button type="button" class="btn" :class="filter === 'web' ? 'btn-primary' : 'btn-outline'" @click="filter = 'web'">Web Frameworks &amp; DevOps</button>
      </div>

      <div class="card-grid">
        <article class="card" x-show="filter === 'all' || filter === 'desktop' || filter === 'web'" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">Top-Level Showcase • Windows C++20 • Web &amp; WebView2 • macOS SwiftUI</span>
            <h3>RaggieSoft Switchable UI Shell (<code>/ui-shell</code>)</h3>
            <p>
              Portfolio-wide adaptive menu, toolbar, and category-ribbon chrome powering all <strong>10 RaggieSoft Studio
              workstations</strong> and all <strong>5 RaggieSoft Consumer apps</strong>. Switch live between <strong>Workstation
              Classic</strong>, <strong>Fluent Compact (<code>Ctrl+P</code>/<code>Ctrl+K</code>/<code>&#8984;K</code>)</strong>,
              and <strong>Tabbed Ribbon (<code>42px</code> &amp; <code>76px</code>)</strong> + <strong>Focus Mode</strong> with
              strict zero-jargon Consumer copy and instant cross-app preference sync.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="/ui-shell">Try Live UI Shell Showcase &rarr;</a>
            <a class="btn btn-outline" href="/ui-shell/llms-ui-shell.txt">llms-ui-shell.txt</a>
          </div>
        </article>

        <article class="card" x-show="filter === 'all' || filter === 'desktop' || filter === 'compilers'" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">Flagship • Static /MT Win32 C++20 • x64 &amp; ARM64</span>
            <h3>RaggieSoft Installer Studio &amp; Studio Suite (Open Technical Preview)</h3>
            <p>
              Zero-dependency Windows packaging &amp; servicing suite: <strong>Live Convertible Commercial UI</strong>
              (<em>Workstation Classic</em>, <em>Fluent Compact <code>Ctrl+P</code></em>, &amp; <em>Tabbed Ribbon</em>),
              <strong>C ABI <code>[CustomUI]</code> Plugin Host SDK (<code>RaggieSoftSetupUiSdk.h</code> with High-Contrast WCAG fallback)</strong>,
              <strong><code>SDDL</code>-Hardened <code>%ProgramData%Package Cache</code> &amp; Advertised-Safe <code>.MSP</code> Servicing</strong>,
              <strong>Interactive Dialog Sampler (<code>DialogSampler.exe</code>)</strong>, <strong>All 11 Wizard Styles</strong>,
              <strong>RaggieScript MSI</strong> (<code>RsscMsiCa.dll</code>), <strong>Multi-Step Unified Suites</strong>,
              <code>RsPatch.exe</code>, DRY <code>RsUpdate.exe</code>, offline ECDSA <code>.rswlic</code> licensing,
              free <code>MPL-2.0</code> <strong>RaggieSoft Prism</strong> (<code>msiprism.exe</code>) + <strong>RaggieSoft Capsule</strong>
              (<code>rswsfx.exe</code>), &amp; 20-chapter <code>RaggieSoftHelp.exe</code>.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://raggiesoftstudio.com/download">Download Open Technical Preview &rarr;</a>
            <a class="btn btn-outline" href="https://raggiesoftstudio.com/installer-studio">Installer Studio Overview</a>
            <a class="btn btn-outline" href="https://raggiesoftstudio.com/docs">CLI &amp; Schema Docs</a>
          </div>
        </article>

        <article class="card" x-show="filter === 'all' || filter === 'compilers'" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">RaggieSoft Labs • Linear-Type .NET / Roslyn Compiler</span>
            <h3>Fin# (Financial Sharp — /labs/finsharp)</h3>
            <p>
              Born from <em>Ocean View Archives</em> (<code>/books/aubrie</code>): an experimental domain-specific financial
              programming language &amp; compiler (<code>finsc</code>) replacing mutable scalar decimals with linear
              <code>Capital&lt;TCurrency&gt;</code> resource types so unbalanced journal entries halt at compile time with
              <code>FIN0001: ConservationOfCapitalViolationException</code>.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://finsharp.raggiesoft.dev">Fin# Docs Portal &rarr;</a>
            <a class="btn btn-outline" href="/labs/finsharp">Compiler Simulator</a>
            <a class="btn btn-outline" href="https://books.raggiesoft.com/aubrie">Read /books/aubrie</a>
          </div>
        </article>

        <article class="card" x-show="filter === 'all' || filter === 'compilers' || filter === 'desktop'">
          <div>
            <span class="eyebrow">Shipped Multi-Target SDK • Static C++20, .NET &amp; ES2022</span>
            <h3>RaggieScript v0.1.0 (.rssc) — 31-Namespace VM, StoreScript &amp; Wizard UI</h3>
            <p>
              Gradually typed curly-brace scripting &amp; declarative UI language (<code>struct</code>, <code>enum</code>,
              <code>match</code>, <code>=&gt;</code> closures, <code>defer</code>, <code>?.</code>, <code>raggiescript.exe test</code>,
              <code>RSW701</code>&ndash;<code>RSW715</code> static diagnostics, <code>RSWBC2</code> SHA-256 bytecode, Reg-Free COM,
              <code>StoreScript</code> save-trainer sandbox, <code>Story Crossroads</code>, <code>.NET</code> <code>RaggieScript.Core</code>, &amp; zero-<code>eval()</code> <code>ES2022</code>).
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://raggiescript.raggiesoft.dev">Full Docs (raggiescript.raggiesoft.dev) &rarr;</a>
            <a class="btn btn-outline" href="/raggiescript/llms-raggiescript.txt">llms-raggiescript.txt</a>
          </div>
        </article>

        <article class="card" x-show="filter === 'all' || filter === 'desktop'">
          <div>
            <span class="eyebrow">10-Product Ecosystem • 8 Enterprise B2B Workstations + 2 Free MIT Creator IDEs</span>
            <h3>RaggieSoft Studio Ecosystem (raggiesoftstudio.com)</h3>
            <p>
              Cohesive ten-product native Windows 11 <code>x64</code> &amp; <code>ARM64</code> ecosystem: <strong>Installer Studio</strong>
              (Open Technical Preview), <strong>Launcher Studio</strong>, <strong>Showcase Studio</strong>,
              <strong>Accessibility Studio</strong>, <strong>Document Studio</strong> (Tagged <code>PDF/UA-1</code>),
              <strong>Training Studio</strong> (SCORM/xAPI/cmi5), <strong>Help Studio</strong>, and <strong>Localization Studio</strong>—paired
              with <strong>100% Free MIT Creator IDEs</strong> (<strong>Publishing Studio</strong> &amp; <strong>Audio Studio</strong>).
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://raggiesoftstudio.com/products">Explore All 10 Products &rarr;</a>
            <a class="btn btn-outline" href="https://raggiesoftstudio.com/platform">Shared Suite Architecture</a>
            <a class="btn btn-outline" href="https://raggiesoftstudio.com/licensing">Suite Licensing</a>
            <a class="btn btn-outline" href="https://michaelpragsdale.com/raggiesoft-studio">Architect Explainer</a>
          </div>
        </article>

        <article class="card" x-show="filter === 'all' || filter === 'desktop'">
          <div>
            <span class="eyebrow">RaggieSoft Home Flagship &amp; Studio Dogfooding • .NET 11, C++20 &amp; SwiftUI</span>
            <h3>RaggieSoft Home — Runebreaker &amp; Everyday Apps</h3>
            <p>
              Consumer product line led by flagship Collector&rsquo;s Edition game <strong>Runebreaker: The Grand Decree</strong>
              (framework-dependent <code>C# / .NET 11</code> 60 FPS platformer + <code>/MD</code> C++20 <code>.MSM</code> audio engine
              architected to battle-test <strong>Installer Studio</strong> runtime prerequisites, live <code>msi.dll</code>
              <code>MsiConfigureFeatureW</code> Install-on-Demand level transitions, <strong>Showcase Studio</strong> DVD-ROM
              <code>autorun.exe</code> menus, <strong>Help Studio</strong> player docs, and UDF/Red Book <code>CD-DA</code> mastering)
              alongside <em>Launcher</em>, <em>Book Reader</em>, <em>The Listening Room</em>, <em>Backstage</em>,
              <em>StoreTrainer 2.0</em>, and portable <em>RaggieSoft Cleanup</em>.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-outline" href="https://launcher.raggiesoft.com">RaggieSoft Home (Launcher)</a>
            <a class="btn btn-outline" href="https://storetrainer.raggiesoft.com">StoreTrainer 2.0</a>
            <a class="btn btn-outline" href="https://michaelpragsdale.com/case-studies/runebreaker-collector-delivery">Runebreaker Case Study</a>
          </div>
        </article>

        <article class="card" x-show="filter === 'all' || filter === 'web'">
          <div>
            <span class="eyebrow">PHP 8.5 OOP / MVC • Zero SQL</span>
            <h3>Stardust Engine CMS</h3>
            <p>
              MIT-licensed, zero-database PHP 8.5 MVC and JSON-routed web framework powering high-speed server-rendered
              applications with strict security headers and zero relational SQL attack surface.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-outline" href="https://github.com/raggiesoft/stardust-engine-cms">GitHub Repo</a>
            <a class="btn btn-outline" href="https://raggiesoft.com">Live Hub</a>
          </div>
        </article>

        <article class="card" x-show="filter === 'all' || filter === 'web'">
          <div>
            <span class="eyebrow">Interactive Worldbuilding &amp; Branching DAGs</span>
            <h3>Story Crossroads &amp; Lore Graph Engines</h3>
            <p>
              Static-first interactive narrative compilers (<code>paige.php</code>), directed-acyclic branching engines
              (<code>crossroads.raggiesoft.com</code>), and dual-layer HTML5 Canvas + ARIA worldbuilders.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-outline" href="https://crossroads.raggiesoft.com">Story Crossroads</a>
            <a class="btn btn-outline" href="https://lore.raggiesoft.com">Lore Graph</a>
          </div>
        </article>

        <article class="card" x-show="filter === 'all' || filter === 'web'">
          <div>
            <span class="eyebrow">Bash • PHP CLI • Node.js • rclone • cf • doctl</span>
            <h3>Polyglot CI/CD &amp; Media Tooling</h3>
            <p>
              Non-interactive multi-repo release orchestration (<code>jenna-sync.sh</code>), self-healing non-root Nginx/Linux
              pull deployment (<code>sarah-deploy.sh</code>), and parallel EBU R128 FFmpeg mastering (<code>harper.sh</code>).
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-outline" href="https://github.com/raggiesoft/raggiesoft-deployment-tools">GitHub Tooling</a>
            <a class="btn btn-outline" href="/notes">Architecture Notes</a>
          </div>
        </article>
      </div>
    </section>
  `}function on(){return`
    <section class="hero" aria-labelledby="labs-title">
      <span class="eyebrow">RaggieSoft Labs • Compiler Design, Bytecode VMs &amp; Lore-to-Reality R&amp;D</span>
      <h1 id="labs-title">RaggieSoft Labs — Experimental Compilers &amp; Systems Research</h1>
      <p class="lead">
        At RaggieSoft, ideas regularly cross the boundary between narrative worldbuilding and working MIT-licensed software.
        <strong>RaggieSoft Labs</strong> is our open engineering incubator for domain-specific compilers, capability-gated
        bytecode virtual machines, and upcoming candidates for the <a href="https://raggiesoftstudio.com">RaggieSoft Studio</a>
        product line.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/labs/finsharp">Enter Fin# (Financial Sharp) Lab &rarr;</a>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/raggiescript">RaggieScript (.rssc) Playground &rarr;</a>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/installer-studio#gallery">v0.1.0 Convertible UI &amp; Icon Tour &rarr;</a>
      </div>
    </section>

    <section aria-labelledby="active-labs-heading">
      <h2 id="active-labs-heading">Active Incubator &amp; Graduated Compiler Tracks</h2>
      <div class="lab-grid-2x2">
        <article class="card" style="border: 2px solid var(--primary);">
          <div>
            <span class="status-pill">Lab Track 01 • Active Compiler Design</span>
            <h3>Fin# (Financial Sharp — <code>finsc</code>)</h3>
            <p>
              Inspired directly by Zo&euml; Wren Brooks and Jordan Fuller's dining-table breakthrough in
              <em>Question The Rules: The Birth of Fin#</em> (<code>/books/aubrie</code>): a linear-type financial programming
              language on <code>.NET</code> / Roslyn principles where money cannot be created out of thin air, mutated outside a
              balanced <code>transaction</code> block, or rounded into thin air without triggering a compile-time error
              (<code>FIN0001: ConservationOfCapitalViolationException</code>).
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="/labs/finsharp">Open Fin# Spec &amp; Simulator &rarr;</a>
            <a class="btn btn-outline" href="/labs/finsharp/llms-finsharp.txt">Cold-Start AI Spec</a>
          </div>
        </article>

        <article class="card">
          <div>
            <span class="status-pill">Lab Track 02 • Shipped in RaggieScript v0.1.0 (C++20, .NET &amp; ES2022)</span>
            <h3>RaggieScript (<code>.rssc</code>), <code>RsscMsiCa.dll</code> &amp; <code>msiprism.exe</code></h3>
            <p>
              Static <code>/MT</code> C++20 compiler &amp; 31-namespace VM enforcing <code>RSW701</code>&ndash;<code>RSW715</code>
              phase &amp; capability isolation (powering zero-upfront-prompt <code>Uac.Deferred</code> elevation, hybrid
              <strong>RaggieScript MSI</strong> <code>RsscMsiCa.dll</code> Custom Actions, <code>StoreScript</code>, &amp;
              <code>Story Crossroads</code>), direct relational <code>msi.*</code> SQL surgery, standalone <code>MPL-2.0</code>
              <strong>RaggieSoft Prism</strong> (64-bit SQL editor &amp; Two-MSI <code>.MSP</code> Patch Builder), and two-way <code>.NET</code> Host SDK.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://raggiesoftstudio.com/raggiescript">Try 7-Profile Playground &amp; Stdlib &rarr;</a>
            <a class="btn btn-outline" href="https://raggiescript.raggiesoft.dev">Full Reference Portal</a>
          </div>
        </article>

        <article class="card">
          <div>
            <span class="status-pill">Lab Track 03 • Showcase Studio v0.1.0 Preview (Universal x64 &amp; ARM64)</span>
            <h3>CPU-Aware Collector <code>autorun.exe</code> &amp; Bespoke <code>_support\\</code> Installers</h3>
            <p>
              Static <code>/MT</code> C++20 runtime (<code>ShowcaseStub.exe</code>) &amp; compiler (<code>rssbuild.exe</code>)
              marrying 1990s painted <code>.BMP</code>/<code>.PNG</code> <code>ArtStage</code> &amp; Windows 11 <code>FluentMica</code>
              canvases (<code>IsWow64Process2</code> Prism-piercing dual-arch <code>autorun.exe</code> dispatch, live
              <em>&ldquo;Install&rdquo; &harr; &ldquo;Play&rdquo;</em> Registry/MSI state switching, <code>32bppPBGRA</code> alpha crests,
              <code>.wav</code> chimes, Media Foundation + <code>.vtt</code> audio) with embedded <code>_support\\</code> staging,
              <code>RaggieScript</code> <code>RSWBC2</code>, and <code>.rsw-rollback.jnl</code> undo journals.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-outline" href="https://raggiesoftstudio.com/showcase-studio">Explore Showcase Studio &rarr;</a>
          </div>
        </article>

        <article class="card">
          <div>
            <span class="status-pill">Lab Track 04 • Shipped in Installer Studio (Open Technical Preview)</span>
            <h3>Convertible Commercial UI Shell, 11-Asset <code>.ico</code> Suite, Suites, Add-Ons &amp; <code>DialogSampler.exe</code></h3>
            <p>
              Combines the <strong>3-Mode Convertible UI Shell</strong> (per-tool or suite-wide live morphing +
              11 multi-DPI Windows 11 <code>.ico</code> emblems), <strong>Interactive Dialog Sampler</strong> (all 11 Wizard Styles
              &times; 7 personas), <strong>Multi-Step Suite Wizard &amp; Maintenance Hub</strong> (+ 100% Cancel LIFO rollback),
              and <strong>Read-Only Verified Add-On Installers</strong> with <code>RsPatch.exe</code> and DRY <code>RsUpdate.exe</code>!
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-outline" href="https://raggiesoftstudio.com/download">Suite Download Center (Open Preview) &rarr;</a>
          </div>
        </article>
      </div>
    </section>
  `}function an(){return`
    <section class="hero" aria-labelledby="finsharp-title">
      <span class="eyebrow">RaggieSoft Labs • Linear-Type Financial Compiler Research (v0.1.0-lab)</span>
      <h1 id="finsharp-title">Fin# (Financial Sharp) — Enforcing Conservation of Capital at Compile Time.</h1>
      <p class="lead">
        <em>&ldquo;Because rules made by monopolies can be questioned. The laws of conservation cannot.&rdquo;</em><br />
        Originating in RaggieSoft's <em>Ocean View Archives</em> novel series (<code>/books/aubrie</code>, Chapter
        <em>Question The Rules: The Birth of Fin#</em>) and now under active engineering design in <strong>RaggieSoft Labs</strong>,
        <strong><code>Fin#</code> (<code>FinSharp</code> / <code>finsc</code>)</strong> brings <strong>linear resource types</strong>
        to the <code>.NET</code> &amp; Roslyn compiler ecosystem—turning unbalanced double-entry accounting entries, binary
        floating-point rounding drift, and synthetic revenue creation from post-facto audit findings into <strong>hard compile-time
        errors</strong>.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="https://finsharp.raggiesoft.dev">Open Full Fin# Docs (finsharp.raggiesoft.dev) &rarr;</a>
        <a class="btn btn-outline" href="#finsc-simulator">Try Interactive finsc Simulator &darr;</a>
        <a class="btn btn-outline" href="https://books.raggiesoft.com/aubrie/fall-semester-2015/the-5-45-am-problem-the-birth-of-fin-home-on-geneva-street/part-3-question-the-rules-the-birth-of-fin">Read &ldquo;The Birth of Fin#&rdquo; in /books/aubrie &nearr;</a>
        <a class="btn btn-outline" href="/labs/finsharp/llms-finsharp.txt">llms-finsharp.txt</a>
      </div>
    </section>

    <section aria-labelledby="why-finsharp-heading">
      <h2 id="why-finsharp-heading">The Core Bug in Imperative Finance Code</h2>
      <div class="lab-grid-2x2">
        <article class="card">
          <div>
            <span class="eyebrow">Standard Imperative Languages (C#, Java, C++, COBOL)</span>
            <h3>Money Treated as an Unconstrained Scalar</h3>
            <p>
              In general-purpose languages, <code>decimal</code> is just a mutable number. A developer or rogue script can write
              <code>companyRevenue += 500_000_000.00m;</code> and the compiler succeeds with <strong>0 errors and 0 warnings</strong>—even
              though half a billion dollars appeared out of nowhere with zero corresponding debit, and fractional allocation
              remainders can be silently dropped into garbage collection. Sarbanes-Oxley (<code>SOX</code> Sections 302 &amp; 404)
              only catches the corruption months later during human audits.
            </p>
          </div>
        </article>
        <article class="card" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">Fin# Linear Resource Type System (finsc)</span>
            <h3>First Law of Thermodynamics Applied to Luca Pacioli (1494)</h3>
            <p>
              Just as quantum programming languages forbid cloning or deleting an entangled qubit, <code>Fin#</code> models
              <code>Capital&lt;TCurrency&gt;</code> as a <strong>protected linear resource type</strong>. Capital cannot be
              instantiated out of thin air, overwritten, or dropped at scope exit; it can only move inside a balanced
              <code>transaction</code> block where the compiler symbolically proves <code>&Sigma; Debits == &Sigma; Credits</code>
              before emitting a single instruction of <code>.NET</code> IL!
            </p>
          </div>
        </article>
      </div>
    </section>

    <section id="finsc-simulator" class="lab-sandbox" aria-labelledby="finsc-sim-heading" x-data="{ snippet: 'violation' }">
      <span class="eyebrow">Interactive Compiler Diagnostic Simulator • finsc v0.1.0-lab</span>
      <h2 id="finsc-sim-heading" style="margin-top: 0.25rem;">Test How <code>finsc</code> Rejects Unbalanced Capital &amp; Verifies Double-Entry Ledgers</h2>
      <div class="btn-row" role="tablist" aria-label="Choose Fin# Compiler Test Case" style="margin-bottom: 1rem;">
        <button type="button" class="btn" :class="snippet === 'violation' ? 'btn-primary' : 'btn-outline'" role="tab" :aria-selected="String(snippet === 'violation')" @click="snippet = 'violation'">1. Thin-Air Revenue Mutation (FIN0001)</button>
        <button type="button" class="btn" :class="snippet === 'remainder' ? 'btn-primary' : 'btn-outline'" role="tab" :aria-selected="String(snippet === 'remainder')" @click="snippet = 'remainder'">2. Dropped Penny Remainder (FIN0005)</button>
        <button type="button" class="btn" :class="snippet === 'valid' ? 'btn-primary' : 'btn-outline'" role="tab" :aria-selected="String(snippet === 'valid')" @click="snippet = 'valid'">3. Verified Balanced Transaction (PASS)</button>
      </div>

      <div x-show="snippet === 'violation'">
        <pre aria-label="Invalid Imperative Revenue Mutation Rejected by Fin#">// File: QuarterlyClose.fin — Attempting unconstrained scalar addition on an Account
ledger CorporateBooks&lt;USD&gt; {
  account OperatingCash    : Asset&lt;USD&gt;;
  account WholesaleRevenue : Revenue&lt;USD&gt;;
}

fn BookSyntheticGain(books: ref CorporateBooks&lt;USD&gt;) {
  // Illegal in Fin#: where did 500,000,000.00 USD come from? Which account was debited?
  books.WholesaleRevenue += 500_000_000.00_USD;
}</pre>
        <div class="lab-diag-box" aria-live="polite">
          <strong>Build FAILED (Exit Code 1) — Halted Before IL Emission:</strong>
          <pre style="margin: 0.5rem 0 0;">QuarterlyClose.fin(9,3): error FIN0001: ConservationOfCapitalViolationException —
  Account 'WholesaleRevenue' (Revenue&lt;USD&gt;) cannot be mutated via scalar '+=' outside an atomic
  'transaction' block with a proving Debit counterparty of equal Capital&lt;USD&gt; magnitude.</pre>
        </div>
      </div>

      <div x-show="snippet === 'remainder'" style="display: none;">
        <pre aria-label="Dropped Split Remainder Rejected by Fin# Linear Flow Analyzer">// File: DividendSplit.fin — Splitting $100.00 USD equally across 3 accounts ($33.33 * 3 = $99.99)
transaction AllocateGrant(pool: move Capital&lt;USD&gt;) {
  // Exact 3-way floor division returns a linear tuple: (quotient[3], remainder: 0.01_USD)
  let (shares, unallocatedCents) = capital.splitEqual(move pool, parts: 3);

  debit  DeptResearch &lt;- move shares[0];
  debit  DeptTransit  &lt;- move shares[1];
  debit  DeptAquatic  &lt;- move shares[2];
  // Oops! 'unallocatedCents' (0.01_USD) goes out of scope without being posted!
}</pre>
        <div class="lab-diag-box" aria-live="polite">
          <strong>Build FAILED (Exit Code 1) — Linear Resource Leak Detected:</strong>
          <pre style="margin: 0.5rem 0 0;">DividendSplit.fin(10,1): error FIN0005: UnconsumedLinearCapitalError —
  Linear binding 'unallocatedCents' of type 'Capital&lt;USD&gt;' goes out of scope unconsumed!
  Route the exact remainder explicitly (e.g., 'debit RoundingReserve &lt;- move unallocatedCents;').</pre>
        </div>
      </div>

      <div x-show="snippet === 'valid'" style="display: none;">
        <pre aria-label="Valid Fin# Balanced Double-Entry Transaction">// File: AquaticMembership.fin — Verified balanced journal entry + Z-SOX-302 audit hash
ledger HouseholdLedger&lt;USD&gt; {
  account CheckingAccount          : Asset&lt;USD&gt;;
  account RecreationAndPhysicalTherapy : Expense&lt;USD&gt;;
}

fn RecordMonthlyKeytag(books: ref HouseholdLedger&lt;USD&gt;) {
  transaction "Christiansburg Aquatic Center Non-Resident Keytag" [audit: Z_SOX_302] {
    debit  books.RecreationAndPhysicalTherapy : 30.00_USD;
    credit books.CheckingAccount              : 30.00_USD;
  }
}</pre>
        <div class="lab-diag-box" aria-live="polite">
          <strong>Build SUCCEEDED (0 Errors, 0 Warnings — Conservation Proof Verified in 1.4 ms):</strong>
          <pre style="margin: 0.5rem 0 0;">[OK] finsc AquaticMembership.fin --target=net11.0 --verify-linear-conservation
     Proved: Sum(Debits&lt;USD&gt;) [30.00] == Sum(Credits&lt;USD&gt;) [30.00] (Delta == 0.00_USD)
     Emitted: AquaticMembership.dll + Z-SOX-302 deterministic ledger proof manifest.</pre>
        </div>
      </div>
    </section>

    <section aria-labelledby="finsharp-diagnostics-heading">
      <h2 id="finsharp-diagnostics-heading">Core Compile-Time Type Rules &amp; Diagnostic Codes</h2>
      <div class="table-wrap">
        <table>
          <caption>Fin# v0.1.0-lab Compiler Invariants &amp; Fatal Diagnostic Gates</caption>
          <thead>
            <tr>
              <th scope="col">Code</th>
              <th scope="col">Compiler Invariant</th>
              <th scope="col">What It Prevents at Compile Time</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row"><code>FIN0001</code></th>
              <td><strong>Conservation of Capital</strong> (<code>ConservationOfCapitalViolationException</code>)</td>
              <td>Blocks thin-air currency literal creation, overwrite, or scalar <code>+=</code> / <code>-=</code> on accounts outside a balanced <code>transaction</code>.</td>
            </tr>
            <tr>
              <th scope="row"><code>FIN0002</code></th>
              <td><strong>Balanced Double-Entry Proof</strong> (<code>&Sigma; Debits == &Sigma; Credits</code>)</td>
              <td>Rejects any <code>transaction</code> block whose concrete or symbolic debits and credits do not balance identically per currency.</td>
            </tr>
            <tr>
              <th scope="row"><code>FIN0003</code></th>
              <td><strong>Zero Binary Floating-Point</strong> (IEEE 754 <code>float</code> / <code>double</code> Banned)</td>
              <td>Eliminates <code>0.1 + 0.2 != 0.3</code> base-2 drift by enforcing 128-bit scaled fixed-point arithmetic on all monetary types.</td>
            </tr>
            <tr>
              <th scope="row"><code>FIN0004</code></th>
              <td><strong>Dimension-Typed ISO 4217 Currencies</strong> (<code>Capital&lt;USD&gt;</code> vs. <code>Capital&lt;EUR&gt;</code>)</td>
              <td>Prevents accidental cross-currency addition without an explicit, timestamped FX conversion &amp; settlement bridge.</td>
            </tr>
            <tr>
              <th scope="row"><code>FIN0005</code></th>
              <td><strong>Linear Remainder Conservation</strong> (No Silent Rounding Drops)</td>
              <td>Forces division/proration operations to return <code>(shares, remainder)</code> linear tuples where every single cent must be routed.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="finsharp-arch-heading">
      <h2 id="finsharp-arch-heading">Compiler Engineering Roadmap &amp; Potential RaggieSoft Studio Integration</h2>
      <div class="lab-grid-2x2">
        <article class="card">
          <div>
            <h3>Clean C# &ldquo;Mini-Roslyn&rdquo; Frontend &rarr; .NET 11 / Roslyn Backend</h3>
            <p>
              Rather than carrying a 4-million-line upstream <code>dotnet/roslyn</code> merge burden, our primary architecture pairs
              a crisp, 100-level-commented C# immutable syntax/binding/linear-flow frontend (<code>FinSharp.Compiler</code>) with
              in-process <code>Microsoft.CodeAnalysis.CSharp</code> lowering &amp; PE emission—delivering sub-second builds, full
              NuGet interoperability, NativeAOT support, and PDB debugging!
            </p>
          </div>
        </article>
        <article class="card">
          <div>
            <h3>Candidate Studio Tool: <em>RaggieSoft Fin# / Ledger Studio</em></h3>
            <p>
              Pairing <strong>Accessibility Studio</strong>'s proven <code>.NET 11 + Monaco</code> workstation shell with a live
              <code>Fin#</code> Language Server (<code>LSP</code>), real-time T-account conservation diagrams, <code>Z-SOX-302</code>
              audit proofs, and <strong>Document Studio</strong> Tagged <code>PDF/UA-1</code> statement generation—following our
              organization-scaled <code>Community</code>, <code>Professional</code>, and <code>Enterprise &amp; CI/CD</code> model.
            </p>
          </div>
        </article>
      </div>
    </section>
  `}function nn(){return`
    <section class="hero" aria-labelledby="repos-title">
      <span class="eyebrow">MIT-Licensed Open Source • @raggiesoft</span>
      <h1 id="repos-title">Public GitHub Repositories</h1>
      <p class="lead">
        Every hand-authored source file across RaggieSoft's public repositories includes a plain-English Top-of-File Overview
        and step-by-step 100-level inline teaching comments so engineers and students can read any module cold.
      </p>
    </section>

    <div class="table-wrap">
      <table>
        <caption>Flagship RaggieSoft Open-Source Repositories &amp; Studio Toolchains on GitHub</caption>
        <thead>
          <tr>
            <th scope="col">Repository / Suite Module</th>
            <th scope="col">Primary Stack</th>
            <th scope="col">Summary</th>
            <th scope="col">Links</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">RaggieSoft Studio B2B Platform (8 Enterprise Tools)</th>
            <td>Native Win32 C++20 (<code>/MT</code>) &amp; .NET 11</td>
            <td>Common Paper SLA v1.1 (<code>Community</code> Free &lt;5 devs &amp; &lt;$1M rev, <code>Professional</code>, <code>Enterprise &amp; CI/CD</code> + royalty-free runtime <code>REDIST</code>). Flagship <strong>Installer Studio (Open Technical Preview)</strong> available now alongside <code>MPL-2.0</code> open-source <strong>RaggieSoft Prism</strong> &amp; <strong>RaggieSoft Capsule</strong> and CC BY 4.0 schemas.</td>
            <td><a href="https://raggiesoftstudio.com">Studio Portal</a> &bull; <a href="https://raggiesoftstudio.com/licensing">Licensing</a> &bull; <a href="https://raggiesoftstudio.com/docs">Schemas</a></td>
          </tr>
          <tr>
            <th scope="row">Free Creator IDEs: Publishing Studio &amp; Audio Studio</th>
            <td>Static Win32 C++20 (100% Free MIT)</td>
            <td>Free MIT-licensed creator workstations &amp; CLIs (<code>rspub.exe</code>, <code>rsaudio.exe</code>) enabling independent authors and musicians to package BYO-Authenticode Add-Ons for <em>Book Reader</em> and <em>The Listening Room</em>.</td>
            <td><a href="/ai-skills">Agent Skills</a> &bull; <a href="https://books.raggiesoft.com">Book Reader</a></td>
          </tr>
          <tr>
            <th scope="row">RaggieSoft Labs: <code>Fin#</code> &amp; <code>RaggieScript</code></th>
            <td>C# / .NET 11 &amp; Win32 C++20 VM</td>
            <td>Experimental linear-type double-entry financial compiler (<code>finsc</code>) + unified 31-namespace <code>RSWBC2</code> Studio scripting VM (<code>.rssc</code>).</td>
            <td><a href="/labs/finsharp">Fin# Lab</a> &bull; <a href="https://raggiescript.raggiesoft.dev">RaggieScript Docs</a></td>
          </tr>
          <tr>
            <th scope="row"><code>raggiesoft/stardust-engine-cms</code></th>
            <td>PHP 8.5 OOP / MVC</td>
            <td>Zero-database JSON-routed PHP 8.5 CMS core with automated OpenGraph &amp; security headers.</td>
            <td><a href="https://github.com/raggiesoft/stardust-engine-cms">GitHub</a> &bull; <a href="https://raggiesoft.com">Live Hub</a></td>
          </tr>
          <tr>
            <th scope="row"><code>raggiesoft/storetrainer</code></th>
            <td>C# / .NET 11 + Classic VB6 Archive</td>
            <td>Desktop PC game &amp; companion trainer organizer with custom <code>.stfx</code> profile associations.</td>
            <td><a href="https://github.com/raggiesoft/storetrainer">GitHub</a> &bull; <a href="https://storetrainer.raggiesoft.com">Portal</a></td>
          </tr>
          <tr>
            <th scope="row"><code>raggiesoft/raggiesoft-deployment-tools</code></th>
            <td>Bash, PHP 8.5 CLI &amp; PowerShell</td>
            <td>Jenna multi-repo release gate, Sarah atomic Nginx pull deployer, Paige manuscript compiler, &amp; Harper audio suite.</td>
            <td><a href="https://github.com/raggiesoft/raggiesoft-deployment-tools">GitHub</a></td>
          </tr>
          <tr>
            <th scope="row"><code>raggiesoft/raggiesoft-music</code></th>
            <td>SvelteKit 2 + Svelte 5 Runes</td>
            <td>The Listening Room streaming PWA &amp; synchronized WebVTT caption playback engine.</td>
            <td><a href="https://github.com/raggiesoft/raggiesoft-music">GitHub</a> &bull; <a href="https://music.raggiesoft.com">Live App</a></td>
          </tr>
        </tbody>
      </table>
    </div>
  `}function sn(){return`
    <section class="hero" aria-labelledby="ai-title">
      <span class="eyebrow">llms.txt • llms-full.txt • SKILL.md</span>
      <h1 id="ai-title">AI Agent Skills &amp; Machine-Readable Specifications</h1>
      <p class="lead">
        Rather than hand-maintaining documentation that drifts out of date, RaggieSoft compilers emit
        deterministic <code>llms.txt</code>, <code>llms-full.txt</code>, and <code>SKILL.md</code> files directly from
        compile-time <code>constexpr</code> schema tables—kept in 1:1 lockstep with <code>raggiesoft.dev</code>.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/llms.txt">Open raggiesoft.dev/llms.txt</a>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/llms.txt">10-Tool Studio /llms.txt</a>
        <a class="btn btn-outline" href="/labs/finsharp/llms-finsharp.txt">Fin# Compiler Spec</a>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/SKILL.md">Studio Ecosystem SKILL.md</a>
      </div>
    </section>

    <section aria-labelledby="skill-table-heading">
      <h2 id="skill-table-heading">Direct Endpoints for Antigravity, Cursor, Claude Code &amp; Gemini CLI</h2>
      <div class="table-wrap">
        <table>
          <caption>Published RaggieSoft AI Specifications, Language Blueprints &amp; Agent Skills</caption>
          <thead>
            <tr>
              <th scope="col">Specification / Skill</th>
              <th scope="col">Canonical URL</th>
              <th scope="col">Agent Capability Unlocked</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Umbrella Engineering &amp; Labs Index (<code>llms.txt</code>)</th>
              <td><a href="/llms.txt">https://raggiesoft.dev/llms.txt</a></td>
              <td>Maps all RaggieSoft open-source repositories, 8 Studio tools, RaggieScript, and Labs in one compact token budget.</td>
            </tr>
            <tr>
              <th scope="row">RaggieSoft Studio 10-Product Ecosystem Index</th>
              <td>
                <a href="https://raggiesoftstudio.com/llms.txt">llms.txt</a> &bull;
                <a href="https://raggiesoftstudio.com/llms-full.txt">llms-full.txt</a> &bull;
                <a href="https://raggiesoftstudio.com/SKILL.md">SKILL.md</a>
              </td>
              <td>Indexes all 10 RaggieSoft Studio products (<code>/products</code>), shared CLI flags, 15 <code>CC BY 4.0</code> schemas, 3-tier B2B + MIT creator licensing, and VPAT 2.5 links.</td>
            </tr>
            <tr>
              <th scope="row">Installer Studio (<code>.rsip</code> / <code>.rsis</code> / <code>SKILL.md</code>)</th>
              <td>
                <a href="https://raggiesoftstudio.com/installer-studio/llms-full.txt">llms-full.txt</a> &bull;
                <a href="https://raggiesoftstudio.com/installer-studio/SKILL.md">SKILL.md</a> &bull;
                <a href="https://raggiesoftstudio.com/installer-studio">Product Page</a>
              </td>
              <td>Author, JSON-lint (<code>instbuild --validate --diagnostics=json</code>), and compile <code>x64</code>/<code>ARM64</code> <code>.msi</code>, <code>.msm</code>, <code>.msp</code>, <code>sfx</code>, <code>Engine = raggiescript-msi</code> (<code>RsscMsiCa.dll</code>), read-only verified <code>[HostApp]</code> Add-On Installers, &amp; 11-style <code>embedded | side-by-side | web</code> Workload Suites.</td>
            </tr>
            <tr>
              <th scope="row">Help Studio (<code>.rshp</code> / <code>.rshi</code> + <code>.CHM</code> / <code>.HLP</code> Rescue)</th>
              <td>
                <a href="https://raggiesoftstudio.com/help-studio/llms-full.txt">llms-full.txt</a> &bull;
                <a href="https://raggiesoftstudio.com/help-studio/SKILL.md">SKILL.md</a>
              </td>
              <td>Author modular <code>@include "*.rshi"</code> manuals with <code>RSH070</code> version hygiene &amp; <code>AutoIndexMode</code>, clean-room decompile <code>.chm</code>/<code>.hlp</code>/<code>.cnt</code>, and compile white-labeled C++20 <code>F1</code> viewers (<code>OpenKeywordHelp</code> caret IPC, RTF tables, WIC figures), SDKs, 3-column Reference Portals, &amp; VPAT 2.5.</td>
            </tr>
            <tr>
              <th scope="row">Showcase Studio (<code>.rssp</code> + <code>_support\\</code> Canvas Installers)</th>
              <td>
                <a href="https://raggiesoftstudio.com/showcase-studio/llms-full.txt">llms-full.txt</a> &bull;
                <a href="https://raggiesoftstudio.com/showcase-studio/SKILL.md">SKILL.md</a>
              </td>
              <td>Author, validate WCAG 2.2 AA (<code>RSS010</code>&ndash;<code>RSS095</code>), and compile zero-dependency static <code>/MT</code> C++20 1990s <code>.BMP</code>, <code>FluentMica</code>, Kiosk, &amp; Bespoke <code>_support\\</code> installers.</td>
            </tr>
            <tr>
              <th scope="row">Training Studio (<code>.rstp</code> SCORM 1.2, 2004, xAPI &amp; cmi5)</th>
              <td>
                <a href="https://raggiesoftstudio.com/training-studio/llms-full.txt">llms-full.txt</a> &bull;
                <a href="https://raggiesoftstudio.com/training-studio/SKILL.md">SKILL.md</a>
              </td>
              <td>Import PowerPoint <code>.pptx</code> decks, compile bandwidth-resilient <code>&lt;50 KB</code> WCAG 2.2 AA SCORM 1.2/2004/xAPI/cmi5 packages, and audit legacy SCORM <code>.zip</code> archives.</td>
            </tr>
            <tr>
              <th scope="row">RaggieScript v0.1.0 Language &amp; Multi-Target SDK (<code>.rssc</code>)</th>
              <td>
                <a href="/raggiescript/llms-raggiescript.txt">llms-raggiescript.txt</a> &bull;
                <a href="https://raggiescript.raggiesoft.dev">raggiescript.raggiesoft.dev</a>
              </td>
              <td>Author, format (<code>fmt</code>), type-check (<code>RSW701</code>&ndash;<code>RSW715</code>), unit-test (<code>raggiescript.exe test</code>), compile <code>RSWBC2</code>, author <code>StoreScript</code> &amp; <code>Story Crossroads</code>, &amp; transpile <code>ES2022</code>.</td>
            </tr>
            <tr>
              <th scope="row">Fin# (Financial Sharp) Compiler Blueprint</th>
              <td><a href="/labs/finsharp/llms-finsharp.txt">https://raggiesoft.dev/labs/finsharp/llms-finsharp.txt</a></td>
              <td>Cold-start specification for building the <code>finsc</code> linear-type double-entry financial compiler &amp; Language Server.</td>
            </tr>
            <tr>
              <th scope="row">Accessibility Studio Headless SARIF 2.1.0 CLI</th>
              <td>
                <a href="https://raggiesoftstudio.com/accessibility-studio/llms-full.txt">llms-full.txt</a> &bull;
                <a href="https://raggiesoftstudio.com/accessibility-studio/SKILL.md">SKILL.md</a>
              </td>
              <td>Integrates headless WCAG 2.2 AA &amp; Section 508 DOM/source audits into agent-driven CI/CD remediation loops.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `}function cn(){return`
    <section class="hero" aria-labelledby="notes-title">
      <span class="eyebrow">Engineering Dispatches &amp; Systems Architecture</span>
      <h1 id="notes-title">Developer Notes &amp; Architecture Log</h1>
      <p class="lead">
        Deep-dive notes from engineering linear-type financial compilers, capability-gated C++20 bytecode VMs,
        monotonic Dual-Bar Suite installers, and 100% offline-ready accessible applications.
      </p>
    </section>

    <div class="card-grid">
      <article class="card">
        <div>
          <span class="eyebrow">Compiler Design • Linear Types</span>
          <h3>Enforcing Double-Entry Accounting at Compile Time with Fin#</h3>
          <p>
            Why mutable scalar <code>decimal</code> variables let accounting bugs slip past compilers, and how modeling
            <code>Capital&lt;TCurrency&gt;</code> as a non-droppable linear resource inside atomic <code>transaction</code> blocks
            proves conservation of capital before emitting <code>.NET</code> IL.
          </p>
        </div>
        <a class="btn btn-outline" href="/labs/finsharp">Open Fin# Compiler Lab</a>
      </article>

      <article class="card">
        <div>
          <span class="eyebrow">Bytecode VMs &amp; Custom UI</span>
          <h3>RaggieScript (.rssc) &amp; Showcase _support Canvas Installers</h3>
          <p>
            How a single <code>&lt;200 KB</code> static C++20 bytecode VM unifies zero-MSI setup transactions, standalone Windows
            micro-utilities, and heavily themed <code>.BMP</code> / <code>FluentMica</code> collector installers with automatic
            rollback journaling.
          </p>
        </div>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/raggiescript">Explore RaggieScript</a>
      </article>

      <article class="card">
        <div>
          <span class="eyebrow">Win32 UX, Icons &amp; Suite Architecture • Open Technical Preview</span>
          <h3>Convertible Commercial UI Shell, Multi-DPI .ico Suite &amp; DialogSampler.exe</h3>
          <p>
            Live zero-restart switching across <em>Workstation Classic</em>, <em>Fluent Compact (<code>Ctrl+P</code>)</em>, and
            <em>Tabbed Ribbon</em> (synced per-tool or suite-wide via <code>HWND_BROADCAST</code>), 11 7-frame ARGB <code>.ico</code>
            assets, default <code>SW_SHOWMAXIMIZED</code> startup, rightmost <code>&amp;Help</code> menus, and 11-style verified Add-Ons.
          </p>
        </div>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/installer-studio">Explore Installer Studio</a>
      </article>

      <article class="card">
        <div>
          <span class="eyebrow">Zero-Telemetry Cryptography • Shipped in v0.1.0</span>
          <h3>Offline .rswlic Edition Licensing Without Activation Servers</h3>
          <p>
            How <code>RswLicensing.hpp</code> verifies NIST P-256 ECDSA <code>.rswlic</code> certificates in <code>&lt;0.2ms</code>
            via stock Windows <code>System32\bcrypt.dll</code> across <code>%LOCALAPPDATA%</code>, <code>%PROGRAMDATA%</code>, and
            <code>RSW_LICENSE_KEY</code> CI secrets—automatically presenting <strong>Community Edition</strong> when no license file is present.
          </p>
        </div>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/licensing">Read .rswlic Licensing Architecture</a>
      </article>

      <article class="card">
        <div>
          <span class="eyebrow">Win32 C++20 &amp; Windows SDK</span>
          <h3>Why Plain-Text .rsip + .rsis Beats XML &amp; Binary Installer Formats</h3>
          <p>
            Calling <code>MsiOpenDatabaseW</code> and <code>FCICreate</code> directly from static <code>/MT</code> C++20 eliminates
            seat locks while a comment-preserving AST lets GUI edits in <code>InstallerStudio.exe</code> coexist with clean
            <code>git diff</code> history and AI coding agents.
          </p>
        </div>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/docs">Read .rsip Specification</a>
      </article>

      <article class="card">
        <div>
          <span class="eyebrow">Desktop Architecture</span>
          <h3>Engineering 100% Offline-First Desktop Apps from First Boot</h3>
          <p>
            How RaggieSoft's 4-tier asset resolver combines installed content packs, local caches, bundled <code>OfflineSeed</code>
            catalogs, and CDN streaming so every desktop app renders covers, TOCs, and synchronized lyrics with Wi-Fi unplugged.
          </p>
        </div>
        <a class="btn btn-outline" href="https://launcher.raggiesoft.com">Explore RaggieSoft Launcher</a>
      </article>

      <article class="card">
        <div>
          <span class="eyebrow">Maintainability &amp; Education</span>
          <h3>100-Level Read-Along Teaching Comments + Production Minification</h3>
          <p>
            Why every GitHub repository keeps step-by-step inline explanations for newcomers while <code>sarah-deploy.sh</code>
            strips comments and whitespace automatically inside <code>/var/www/*</code> on production Linux hosts.
          </p>
        </div>
        <a class="btn btn-outline" href="https://michaelpragsdale.com">Author Engineering Dossier</a>
      </article>
    </div>
  `}const cr=[{path:"/",navLabel:"Hub",seoTitle:"raggiesoft.dev — Open-Source Compilers, Studio & UI Shell",seoDescription:"Official RaggieSoft engineering portal: Switchable UI Shell, 10-tool RaggieSoft Studio, RaggieScript (.rssc), Fin# compiler lab, and llms.txt skills.",renderBody:rn},{path:"/ui-shell",navLabel:"UI Shell",seoTitle:"Switchable UI Shell (Win, Web & Mac) | raggiesoft.dev",seoDescription:"Live demo & architecture of the 3-mode RaggieSoft Switchable UI Shell across static C++20 Win32, Web Custom Elements, WebView2, and macOS SwiftUI.",renderBody:Ya},{path:"/labs",navLabel:"Labs",seoTitle:"RaggieSoft Labs — Fin#, RaggieScript & Compiler R&D",seoDescription:"Experimental R&D incubator at RaggieSoft: Fin# (Financial Sharp) linear-type double-entry compiler, RaggieScript bytecode VM, and _support\\ packagers.",renderBody:on},{path:"/labs/finsharp",navLabel:"Fin# Lab",seoTitle:"Fin# (Financial Sharp) — Linear-Type Accounting Compiler",seoDescription:"Explore Fin# (FinSharp): RaggieSoft Labs linear-type .NET/Roslyn financial language catching unbalanced double-entry ledgers at compile time (FIN0001).",renderBody:an},{path:"/repositories",navLabel:"Repos",seoTitle:"Open-Source GitHub Repositories | raggiesoft.dev",seoDescription:"Browse open-source MIT RaggieSoft repositories on GitHub alongside public schemas and AI specs for RaggieSoft Studio, RaggieScript, and Fin#.",renderBody:nn},{path:"/ai-skills",navLabel:"AI Skills",seoTitle:"AI Agent Skills, llms.txt & SKILL.md | raggiesoft.dev",seoDescription:"Machine-readable llms.txt, llms-full.txt, and SKILL.md endpoints for RaggieSoft Studio, Switchable UI Shell, RaggieScript, Training Studio, and Fin#.",renderBody:sn},{path:"/notes",navLabel:"Notes",seoTitle:"Systems Architecture & Developer Notes | raggiesoft.dev",seoDescription:"Engineering dispatches on Switchable UI Shells, Fin# linear-type compilers, RaggieScript bytecode VMs, and static Win32 C++20 MSI packaging.",renderBody:cn}];function ln(e){const t=cr.find(n=>n.path===e),r=cr.map(n=>{const s=n.path===e?' aria-current="page"':"";return`<li><a class="nav-link" href="${n.path}"${s}>${n.navLabel}</a></li>`}).join(""),o=t?t.renderBody():`
      <section class="hero" aria-labelledby="err-title">
        <span class="eyebrow">HTTP 404 • Route Not Found</span>
        <h1 id="err-title">Page Not Found</h1>
        <p class="lead">The requested raggiesoft.dev developer resource could not be found.</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="/">Return to raggiesoft.dev</a>
          <a class="btn btn-outline" href="/labs">Explore RaggieSoft Labs &amp; Fin#</a>
          <a class="btn btn-outline" href="/repositories">Browse GitHub Repositories</a>
        </div>
      </section>
    `,i=`
    <header class="site-header" data-theme="dark">
      <div class="header-inner">
        <a class="brand-link" href="/" title="Open-Source Engineering • Compilers • Studio • Labs">
          <span class="brand-title">raggiesoft.dev</span>
        </a>

        <button
          type="button"
          class="rs-mobile-header-toggle dev-mobile-toggle"
          data-rs-mobile-toggle
          data-open-label="Open developer portal and RaggieSoft network menu"
          data-close-label="Close developer portal and RaggieSoft network menu"
          aria-expanded="false"
          aria-controls="header-navigation-panel"
          aria-label="Open developer portal and RaggieSoft network menu"
        >
          <svg class="rs-icon-bars" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true" focusable="false">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          <svg class="rs-icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true" focusable="false">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div id="header-navigation-panel" class="header-nav-panel" data-rs-collapsible="true">
          <nav aria-label="Developer Portal Navigation">
            <ul class="nav-list">
              ${r}
              <li><a class="nav-link" href="https://raggiesoftstudio.com">RaggieSoft Studio</a></li>
              <li><a class="nav-link" href="https://github.com/raggiesoft">GitHub</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>

    <main id="main-content" class="container" tabindex="-1">
      ${o}
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-links">
          <a href="/">Engineering Hub</a>
          <a href="/ui-shell">Switchable UI Shell</a>
          <a href="https://raggiescript.raggiesoft.dev">raggiescript.raggiesoft.dev</a>
          <a href="https://finsharp.raggiesoft.dev">finsharp.raggiesoft.dev</a>
          <a href="/labs">RaggieSoft Labs</a>
          <a href="/labs/finsharp">Fin# (Financial Sharp) Lab</a>
          <a href="https://books.raggiesoft.com/aubrie">The Eleventh Child (/books/aubrie)</a>
          <a href="/repositories">GitHub Repositories</a>
          <a href="/ai-skills">llms.txt &amp; AI Skills</a>
          <a href="/notes">Dev Notes</a>
          <a href="/llms.txt">/llms.txt</a>
          <a href="https://raggiesoftstudio.com/products">RaggieSoft Studio (10-Tool Suite)</a>
          <a href="https://raggiesoftstudio.com/licensing">Studio Licensing</a>
          <a href="https://raggiesoftstudio.com/trust">Trust &amp; VPAT 2.5</a>
          <a href="https://raggiesoftstudio.com/docs">Studio Developer Docs</a>
          <a href="https://raggiesoftstudio.com/installer-studio">Installer Studio (Open Preview)</a>
          <a href="https://raggiesoftstudio.com/accessibility-studio">Accessibility Studio</a>
          <a href="https://raggiesoft.com">RaggieSoft Consumer Hub</a>
          <a href="https://michaelpragsdale.com">Michael P. Ragsdale Portfolio</a>
          <a href="https://raggiesoft.com/about/privacy">Privacy Policy</a>
          <a href="https://raggiesoft.com/about/terms">Terms of Service</a>
          <a href="https://raggiesoft.com/about/ai-disclaimer">AI &amp; Creative Process | RaggieSoft Governance</a>
        </div>
        <p>
          Copyright &copy; 2026 Michael P. Ragsdale / RaggieSoft. Open-source web frameworks, compilers, and creator tools are licensed under the <strong>MIT License</strong>; the 8 B2B RaggieSoft Studio products are governed by the <a href="https://raggiesoftstudio.com/licensing">RaggieSoft Studio Software License Terms</a> (with CC BY 4.0 schemas &amp; specs); creative and narrative works are licensed under <strong>CC BY-SA 4.0</strong>.
        </p>
        <p class="disclaimer-box">${tn}</p>
      </div>
    </footer>
  `;function a(n){return n.replace(/<table\b([^>]*)>([\s\S]*?)<\/table>/gi,(s,c,l)=>{const d=[],f=l.match(/<thead\b[^>]*>([\s\S]*?)<\/thead>/i);if(f){const _=/<th\b[^>]*>([\s\S]*?)<\/th>/gi;let p;for(;(p=_.exec(f[1]))!==null;){const y=p[1].replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&bull;/g,"•").replace(/&ndash;/g,"–").replace(/&mdash;/g,"—").replace(/\s+/g," ").trim();d.push(y)}}let h=l.replace(/<thead\b([^>]*)>/gi,(_,p)=>/\brole=/i.test(p)?`<thead${p}>`:`<thead${p} role="rowgroup">`).replace(/<tbody\b([^>]*)>/gi,(_,p)=>/\brole=/i.test(p)?`<tbody${p}>`:`<tbody${p} role="rowgroup">`);h=h.replace(/<thead\b([^>]*)>([\s\S]*?)<\/thead>/gi,(_,p,y)=>{const S=y.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi,(L,E,ae)=>{const ne=/\brole=/i.test(E)?E:`${E} role="row"`,g=ae.replace(/<th\b([^>]*)>/gi,(u,R)=>/\brole=/i.test(R)?`<th${R}>`:`<th${R} role="columnheader">`);return`<tr${ne}>${g}</tr>`});return`<thead${p}>${S}</thead>`}),h=h.replace(/<tbody\b([^>]*)>([\s\S]*?)<\/tbody>/gi,(_,p,y)=>{const S=y.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi,(L,E,ae)=>{const ne=/\brole=/i.test(E)?E:`${E} role="row"`;let g=0;const u=ae.replace(/<(th|td)\b([^>]*)>([\s\S]*?)<\/\1>/gi,(R,x,A,he)=>{const se=g++;if(x.toLowerCase()==="th")return`<th${/\brole=/i.test(A)?A:`${A} role="rowheader"`}>${he}</th>`;let Qe=/\brole=/i.test(A)?A:`${A} role="cell"`;const Kt=d[se]||"";if(Kt&&!/\bdata-label=/i.test(Qe)){const Gt=Kt.replace(/"/g,"&quot;");Qe+=` data-label="${Gt}"`}return`<td${Qe}>${he}</td>`});return`<tr${ne}>${u}</tr>`});return`<tbody${p}>${S}</tbody>`});let b=c;return/\brole=/i.test(b)||(b+=' role="table"'),/\bclass="([^"]*)"/i.test(b)?b=b.replace(/\bclass="([^"]*)"/i,'class="$1 rs-mobile-cards"'):b+=' class="rs-mobile-cards"',`<table${b}>${h}</table>`})}return{html:a(i)}}const st=document.getElementById("app");if(st&&st.innerHTML.includes("SSR_OUTLET")){const e=window.location.pathname.replace(/\/+$/,"")||"/";st.innerHTML=ln(e).html}en();window.Alpine=xi;xi.start();
