(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function r(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=r(i);fetch(i.href,o)}})();var it=!1,nt=!1,M=[],ot=-1,Oe=!1,_t=!1;function xi(e){Ri(e)}function wi(){_t=!0}function Ci(){_t=!1,or()}function Ri(e){M.includes(e)||(M.push(e),e._x_schedulerPriority!==void 0&&(Oe=!0)),or()}function xt(e){let t=M.indexOf(e);t!==-1&&t>ot&&M.splice(t,1)}function or(){if(!nt&&!it){if(_t)return;it=!0,queueMicrotask(Ai)}}function Ai(){it=!1,nt=!0;for(let e=0;e<M.length;e++)Oe&&Ei(e),M[e](),ot=e;M.length=0,ot=-1,Oe=!1,nt=!1}function Ei(e){let t=new Map,r=M.slice(e).sort((n,i)=>Li(n,i,t));for(let n=0;n<r.length;n++)M[e+n]=r[n];Oe=!1}function Li(e,t,r){return ze(e)?ze(t)?Kt(e._x_schedulerPriority.el,r)-Kt(t._x_schedulerPriority.el,r)||e._x_schedulerPriority.order-t._x_schedulerPriority.order:-1:ze(t)?1:0}function ze(e){return e._x_schedulerPriority!==void 0}function Kt(e,t){if(t.has(e))return t.get(e);let r=0,n=e;for(;e;)r++,e._x_teleportBack?e=e._x_teleportBack:typeof ShadowRoot=="function"&&e.parentNode instanceof ShadowRoot?e=e.parentNode.host:e=e.parentElement;return t.set(n,r),r}var oe,Q,ae,ar,Ii=0,at=!0;function Ti(e){at=!1,e(),at=!0}function Oi(e){oe=e.reactive,ae=e.release,Q=t=>e.effect(t,{scheduler:r=>{at?xi(r):r()}}),ar=e.raw}function Vt(e){Q=e}function Mi(e){let t=()=>{};return[(n,i)=>{let o=(i==null?void 0:i.priority)==="structural"?Ii++:void 0,a=Q(n);return o!==void 0&&a!==void 0&&(a._x_schedulerPriority={el:e,order:o}),e._x_effects||(e._x_effects=new Set,e._x_runEffects=()=>{e._x_effects.forEach(s=>s())}),e._x_effects.add(a),t=()=>{a!==void 0&&(e._x_effects.delete(a),ae(a))},a},()=>{t()}]}function sr(e,t){let r=!0,n,i,o=Q(()=>{let a=e(),s=JSON.stringify(a);if(!r&&(typeof a=="object"||a!==n)){let c=typeof n=="object"?JSON.parse(i):n;queueMicrotask(()=>{t(a,c)})}n=a,i=s,r=!1});return()=>{xt(o),ae(o)}}async function Di(e){wi();try{await e(),await Promise.resolve()}finally{Ci()}}var cr=[],lr=[],dr=[];function Pi(e){dr.push(e)}function wt(e,t){typeof t=="function"?(e._x_cleanups||(e._x_cleanups=[]),e._x_cleanups.push(t)):(t=e,lr.push(t))}function ur(e){cr.push(e)}function fr(e,t,r){e._x_attributeCleanups||(e._x_attributeCleanups={}),e._x_attributeCleanups[t]||(e._x_attributeCleanups[t]=[]),e._x_attributeCleanups[t].push(r)}function pr(e,t){e._x_attributeCleanups&&Object.entries(e._x_attributeCleanups).forEach(([r,n])=>{(t===void 0||t.includes(r))&&(n.forEach(i=>i()),delete e._x_attributeCleanups[r])})}function Fi(e){var t,r;for((t=e._x_effects)==null||t.forEach(xt);(r=e._x_cleanups)!=null&&r.length;)e._x_cleanups.pop()()}var Ne=new MutationObserver(Be),Ct=!1;function Rt(){Ne.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0}),Ct=!0}function gr(){ki(),Ne.disconnect(),Ct=!1}var $=[];function ki(){let e=Ne.takeRecords();$.push(()=>e.length>0&&Be(e));let t=$.length;queueMicrotask(()=>{if($.length===t)for(;$.length>0;)$.shift()()})}function Ni(){for(;$.length>0;)$.shift()();let e=Ne.takeRecords();e.length>0&&Be(e)}function y(e){if(!Ct)return e();gr();try{return e()}finally{Rt()}}var At=!1,Me=[];function Bi(){At=!0}function $i(){At=!1,Be(Me),Me=[]}function Be(e){if(At){Me=Me.concat(e);return}let t=[],r=new Set,n=new Map,i=new Map;for(let o=0;o<e.length;o++)if(!e[o].target._x_ignoreMutationObserver&&(e[o].type==="childList"&&(e[o].removedNodes.forEach(a=>{a.nodeType===1&&a._x_marker&&r.add(a)}),e[o].addedNodes.forEach(a=>{if(a.nodeType===1){if(r.has(a)){r.delete(a);return}a._x_marker||t.push(a)}})),e[o].type==="attributes")){let a=e[o].target,s=e[o].attributeName,c=e[o].oldValue,l=()=>{n.has(a)||n.set(a,[]),n.get(a).push({name:s,value:a.getAttribute(s)})},d=()=>{i.has(a)||i.set(a,[]),i.get(a).push(s)};a.hasAttribute(s)&&c===null?l():a.hasAttribute(s)?(d(),l()):d()}i.forEach((o,a)=>{pr(a,o)}),n.forEach((o,a)=>{cr.forEach(s=>s(a,o))});for(let o of r)t.some(a=>a.contains(o))||lr.forEach(a=>a(o));for(let o of t)o.isConnected&&dr.forEach(a=>a(o));t=null,r=null,n=null,i=null}function hr(e){return U(G(e))}function we(e,t,r){return e._x_dataStack=[t,...G(r||e)],()=>{e._x_dataStack=e._x_dataStack.filter(n=>n!==t)}}function G(e){return e._x_dataStack?e._x_dataStack:typeof ShadowRoot=="function"&&e instanceof ShadowRoot?G(e.host):e.parentNode?G(e.parentNode):[]}function U(e){return new Proxy({objects:e},ji)}function mr(e,t){return e===null||e===Object.prototype?null:Object.prototype.hasOwnProperty.call(e,t)?e:mr(Object.getPrototypeOf(e),t)}var ji={ownKeys({objects:e}){return Array.from(new Set(e.flatMap(t=>Object.keys(t))))},has({objects:e},t){return t==Symbol.unscopables?!1:e.some(r=>Object.prototype.hasOwnProperty.call(r,t)||Reflect.has(r,t))},get({objects:e},t,r){return t=="toJSON"?Hi:Reflect.get(e.find(n=>Reflect.has(n,t))||{},t,r)},set({objects:e},t,r,n){let i;for(const a of e)if(i=mr(a,t),i)break;i||(i=e[e.length-1]);const o=Object.getOwnPropertyDescriptor(i,t);return o!=null&&o.set&&(o!=null&&o.get)?o.set.call(n,r)||!0:Reflect.set(i,t,r)}};function Hi(){return Reflect.ownKeys(this).reduce((t,r)=>(t[r]=Reflect.get(this,r),t),{})}function Et(e,t=()=>{}){let r=i=>typeof i=="object"&&!Array.isArray(i)&&i!==null,n=(i,o="")=>{Object.entries(Object.getOwnPropertyDescriptors(i)).forEach(([a,{value:s,enumerable:c}])=>{if(c===!1||s===void 0||typeof s=="object"&&s!==null&&s.__v_skip)return;let l=o===""?a:`${o}.${a}`;typeof s=="object"&&s!==null&&s._x_interceptor?i[a]=s.initialize(e,l,a,t):r(s)&&s!==i&&!(s instanceof Element)&&n(s,l)})};return n(e)}function br(e,t=()=>{}){let r={initialValue:void 0,_x_interceptor:!0,initialize(n,i,o,a){return e(this.initialValue,()=>Wi(n,i),s=>st(n,i,s),i,o,a)}};return t(r),n=>{if(typeof n=="object"&&n!==null&&n._x_interceptor){let i=r.initialize.bind(r);r.initialize=(o,a,s,c)=>{let l=n.initialize(o,a,s,c);return r.initialValue=l,i(o,a,s,c)}}else r.initialValue=n;return r}}function Wi(e,t){return t.split(".").reduce((r,n)=>r[n],e)}function st(e,t,r){if(typeof t=="string"&&(t=t.split(".")),t.length===1)e[t[0]]=r;else{if(t.length===0)throw error;return e[t[0]]||(e[t[0]]={}),st(e[t[0]],t.slice(1),r)}}var vr={};function A(e,t){vr[e]=t}function me(e,t){let r=qi(t);return Object.entries(vr).forEach(([n,i])=>{Object.defineProperty(e,`$${n}`,{get(){return i(t,r)},enumerable:!1})}),e}function qi(e){let[t,r]=Rr(e),n={interceptor:br,...t};return wt(e,r),n}function Gi(e,t,r,...n){try{return r(...n)}catch(i){ne(i,e,t)}}function ne(...e){return yr(...e)}var yr=Ki;function Ui(e){yr=e}function Ki(e,t,r=void 0){e=Object.assign(e??{message:"No error message given."},{el:t,expression:r}),console.warn(`Alpine Expression Error: ${e.message}

${r?'Expression: "'+r+`"

`:""}`,t),setTimeout(()=>{throw e},0)}var ie=!0;function Sr(e){let t=ie;ie=!1;let r=e();return ie=t,r}function W(e,t,r={}){let n;return x(e,t)(i=>n=i,r),n}function x(...e){return _r(...e)}var _r=()=>{};function Vi(e){_r=e}var xr;function zi(e){xr=e}function Ji(e,t){let r={};me(r,e);let n=[r,...G(e)],i=typeof t=="function"?Zi(n,t):Qi(n,t,e);return Gi.bind(null,e,t,i)}function Zi(e,t){return(r=()=>{},{scope:n={},params:i=[],context:o}={})=>{if(!ie){be(r,t,U([n,...e]),i);return}let a=t.apply(U([n,...e]),i);be(r,a)}}var Je={};function Yi(e,t){if(Je[e])return Je[e];let r=Object.getPrototypeOf(async function(){}).constructor,n=/^[\n\s]*if.*\(.*\)/.test(e.trim())||/^(let|const)\s/.test(e.trim())?`(async()=>{ ${e} })()`:e,o=(()=>{try{let a=new r(["__self","scope"],`with (scope) { __self.result = ${n} }; __self.finished = true; return __self.result;`);return Object.defineProperty(a,"name",{value:`[Alpine] ${e}`}),a}catch(a){return ne(a,t,e),Promise.resolve()}})();return Je[e]=o,o}function Qi(e,t,r){let n=Yi(t,r);return(i=()=>{},{scope:o={},params:a=[],context:s}={})=>{n.result=void 0,n.finished=!1;let c=U([o,...e]);if(typeof n=="function"){let l=n.call(s,n,c).catch(d=>ne(d,r,t));n.finished?(be(i,n.result,c,a,r),n.result=void 0):l.then(d=>{be(i,d,c,a,r)}).catch(d=>ne(d,r,t)).finally(()=>n.result=void 0)}}}function be(e,t,r,n,i){if(ie&&typeof t=="function"){let o=t.apply(r,n);o instanceof Promise?o.then(a=>be(e,a,r,n)).catch(a=>ne(a,i,t)):e(o)}else typeof t=="object"&&t instanceof Promise?t.then(o=>e(o)):e(t)}function Xi(...e){return xr(...e)}function en(e,t,r={}){let n={};me(n,e);let i=[n,...G(e)],o=U([r.scope??{},...i]),a=r.params??[];if(t.includes("await")){let s=Object.getPrototypeOf(async function(){}).constructor,c=/^[\n\s]*if.*\(.*\)/.test(t.trim())||/^(let|const)\s/.test(t.trim())?`(async()=>{ ${t} })()`:t;return new s(["scope"],`with (scope) { let __result = ${c}; return __result }`).call(r.context,o)}else{let s=/^[\n\s]*if.*\(.*\)/.test(t.trim())||/^(let|const)\s/.test(t.trim())?`(()=>{ ${t} })()`:t,l=new Function(["scope"],`with (scope) { let __result = ${s}; return __result }`).call(r.context,o);return typeof l=="function"&&ie?l.apply(o,a):l}}var Lt="x-";function K(e=""){return Lt+e}function tn(e){Lt=e}var De={};function S(e,t){return De[e]=t,{before(r){if(!De[r]){console.warn(String.raw`Cannot find directive \`${r}\`. \`${e}\` will use the default order of execution`);return}const n=H.indexOf(r);H.splice(n>=0?n:H.indexOf("DEFAULT"),0,e)}}}function rn(e){return Object.keys(De).includes(e)}function $e(e,t,r){if(t=Array.from(t),e._x_virtualDirectives){let o=Object.entries(e._x_virtualDirectives).map(([s,c])=>({name:s,value:c})),a=wr(o);o=o.map(s=>a.find(c=>c.name===s.name)?{name:`x-bind:${s.name}`,value:`"${s.value}"`}:s),t=t.concat(o)}let n={};return t.map(Lr((o,a)=>n[o]=a)).filter(Tr).map(an(n,r)).sort(sn).map(o=>on(e,o))}function wr(e){return Array.from(e).map(Lr()).filter(t=>!Tr(t))}var ct=!1,de=new Map,Cr=Symbol();function nn(e){ct=!0;let t=Symbol();Cr=t,de.set(t,[]);let r=()=>{for(;de.get(t).length;)de.get(t).shift()();de.delete(t)},n=()=>{ct=!1,r()};e(r),n()}function Rr(e){let t=[],r=s=>t.push(s),[n,i]=Mi(e);return t.push(i),[{Alpine:se,effect:n,cleanup:r,evaluateLater:x.bind(x,e),evaluate:W.bind(W,e)},()=>t.forEach(s=>s())]}function on(e,t){let r=()=>{},n=De[t.type]||r,[i,o]=Rr(e);fr(e,t.original,o);let a=()=>{e._x_ignore||e._x_ignoreSelf||(n.inline&&n.inline(e,t,i),n=n.bind(n,e,t,i),ct?de.get(Cr).push(n):n())};return a.runCleanups=o,a}var Ar=(e,t)=>({name:r,value:n})=>(r.startsWith(e)&&(r=r.replace(e,t)),{name:r,value:n}),Er=e=>e;function Lr(e=()=>{}){return({name:t,value:r})=>{let{name:n,value:i}=Ir.reduce((o,a)=>a(o),{name:t,value:r});return n!==t&&e(n,t),{name:n,value:i}}}var Ir=[];function It(e){Ir.push(e)}function Tr({name:e}){return Or().test(e)}var Or=()=>new RegExp(`^${Lt}([^:^.]+)\\b`);function an(e,t){return({name:r,value:n})=>{r===n&&(n="");let i=r.match(Or()),o=r.match(/:([a-zA-Z0-9\-_:]+)/),a=r.match(/\.[^.\]]+(?=[^\]]*$)/g)||[],s=t||e[r]||r;return{type:i?i[1]:null,value:o?o[1]:null,modifiers:a.map(c=>c.replace(".","")),expression:n,original:s}}}var lt="DEFAULT",H=["ignore","ref","id","data","anchor","bind","init","for","model","modelable","transition","show","if",lt,"teleport"];function sn(e,t){let r=H.indexOf(e.type)===-1?lt:e.type,n=H.indexOf(t.type)===-1?lt:t.type;return H.indexOf(r)-H.indexOf(n)}function V(e,t){if(typeof ShadowRoot=="function"&&e instanceof ShadowRoot){Array.from(e.children).forEach(i=>V(i,t));return}let r=!1;if(t(e,()=>r=!0),r)return;let n=e.firstElementChild;for(;n;)V(n,t),n=n.nextElementSibling}var D=!1;function P(e,t=()=>{}){return(...r)=>D?t(...r):e(...r)}function cn(e){return(...t)=>D&&e(...t)}var Mr=[];function Ce(e){Mr.push(e)}function ln(e,t){Mr.forEach(r=>r(e,t)),D=!0,Dr(()=>{I(t,(r,n)=>{n(r,()=>{})})}),D=!1}var dt=!1;function dn(e,t){t._x_dataStack||(t._x_dataStack=e._x_dataStack),D=!0,dt=!0,Dr(()=>{un(t)}),D=!1,dt=!1}function un(e){let t=!1;I(e,(n,i)=>{V(n,(o,a)=>{if(t&&bn(o))return a();t=!0,i(o,a)})})}function Dr(e){let t=Q;Vt((r,n)=>{let i=t(r);return ae(i),()=>{}}),e(),Vt(t)}var je=0;function fn(e,t){let r=e._x_deferInit;r||(r=e._x_deferInit={pending:0,ownsIgnore:!e._x_ignore,queuedAttributes:new Map},r.ownsIgnore&&(e._x_ignore=!0),je++),r.pending++,Promise.resolve(t).catch(n=>{try{ne(n,e)}catch(i){setTimeout(()=>{throw i},0)}}).then(()=>pn(e,r))}function pn(e,t){t.pending--,!(t.pending>0)&&(Ni(),!(t.pending>0)&&e._x_deferInit===t&&(delete e._x_deferInit,t.ownsIgnore&&delete e._x_ignore,je--,e.isConnected&&(hn(t),I(e))))}function gn(e,t){if(je===0)return!1;let r=C(e,n=>n._x_deferInit);return r?(Pr(r._x_deferInit,e,t.map(({name:n})=>n)),!0):!1}function Pr(e,t,r){let n=e.queuedAttributes.get(t);(!n||n.marker!==t._x_marker)&&(n={marker:t._x_marker,names:new Set},e.queuedAttributes.set(t,n)),r.forEach(i=>n.names.add(i))}function hn(e){e.queuedAttributes.forEach((t,r)=>{if(!r.isConnected||!r._x_marker||r._x_marker!==t.marker)return;let n=C(r,o=>o._x_deferInit);if(n){Pr(n._x_deferInit,r,Array.from(t.names));return}let i=Array.from(t.names).filter(o=>r.hasAttribute(o)).map(o=>({name:o,value:r.getAttribute(o)}));i.length!==0&&$e(r,i).forEach(o=>o())})}Ce((e,t)=>{je!==0&&(!e||e.nodeType!==1||!t||t.nodeType!==1||C(e,r=>r._x_deferInit)&&(t._x_ignore=!0))});function ue(e,t,r={},n={}){return e.dispatchEvent(new CustomEvent(t,{detail:r,bubbles:!0,composed:!0,cancelable:!0,...n}))}function L(e,...t){console.warn(`Alpine Warning: ${e}`,...t)}var zt=!1;function mn(){zt&&L("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."),zt=!0,document.body||L("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"),ue(document,"alpine:init"),ue(document,"alpine:initializing"),Rt(),Pi(t=>I(t,V)),wt(t=>X(t)),ur((t,r)=>{gn(t,r)||$e(t,r).forEach(n=>n())});let e=t=>!He(t.parentElement,!0);Array.from(document.querySelectorAll(Nr().join(","))).filter(e).forEach(t=>{I(t)}),ue(document,"alpine:initialized"),setTimeout(()=>{Sn()})}var Tt=[],Fr=[];function kr(){return Tt.map(e=>e())}function Nr(){return Tt.concat(Fr).map(e=>e())}function Br(e){Tt.push(e)}function $r(e){Fr.push(e)}function He(e,t=!1){return C(e,r=>{if((t?Nr():kr()).some(i=>r.matches(i)))return!0})}function C(e,t){if(e){if(t(e))return e;if(e._x_teleportBack)return C(e._x_teleportBack,t);if(e.parentNode instanceof ShadowRoot)return C(e.parentNode.host,t);if(e.parentElement)return C(e.parentElement,t)}}function bn(e){return kr().some(t=>e.matches(t))}var jr=[];function vn(e){jr.push(e)}var yn=1;function I(e,t=V,r=()=>{}){C(e,n=>n._x_ignore)||nn(()=>{t(e,(n,i)=>{n._x_marker||(r(n,i),jr.forEach(o=>o(n,i)),$e(n,n.attributes).forEach(o=>o()),n._x_ignore||(n._x_marker=yn++),n._x_ignore&&i())})})}function X(e,t=V){t(e,r=>{Fi(r),pr(r),delete r._x_marker})}function Sn(){[["ui","dialog",["[x-dialog], [x-popover]"]],["anchor","anchor",["[x-anchor]"]],["sort","sort",["[x-sort]"]]].forEach(([t,r,n])=>{rn(r)||n.some(i=>{if(document.querySelector(i))return L(`found "${i}", but missing ${t} plugin`),!0})})}var ut=[],Ot=!1;function Mt(e=()=>{}){return queueMicrotask(()=>{Ot||setTimeout(()=>{ft()})}),new Promise(t=>{ut.push(()=>{e(),t()})})}function ft(){for(Ot=!1;ut.length;)ut.shift()()}function _n(){Ot=!0}function Dt(e,t){return Array.isArray(t)?Jt(e,t.join(" ")):typeof t=="object"&&t!==null?xn(e,t):typeof t=="function"?Dt(e,t()):Jt(e,t)}function pt(e){return e.split(/\s/).filter(Boolean)}function Jt(e,t){let r=i=>pt(i).filter(o=>!e.classList.contains(o)).filter(Boolean),n=i=>(e.classList.add(...i),()=>{e.classList.remove(...i)});return t=t===!0?t="":t||"",n(r(t))}function xn(e,t){let r=Object.entries(t).flatMap(([a,s])=>s?pt(a):!1).filter(Boolean),n=Object.entries(t).flatMap(([a,s])=>s?!1:pt(a)).filter(Boolean),i=[],o=[];return n.forEach(a=>{e.classList.contains(a)&&(e.classList.remove(a),o.push(a))}),r.forEach(a=>{e.classList.contains(a)||(e.classList.add(a),i.push(a))}),()=>{o.forEach(a=>e.classList.add(a)),i.forEach(a=>e.classList.remove(a))}}function We(e,t){return typeof t=="object"&&t!==null?wn(e,t):Cn(e,t)}function wn(e,t){let r={};return Object.entries(t).forEach(([n,i])=>{r[n]=e.style[n],n.startsWith("--")||(n=Rn(n)),e.style.setProperty(n,i)}),setTimeout(()=>{e.style.length===0&&e.removeAttribute("style")}),()=>{We(e,r)}}function Cn(e,t){let r=e.getAttribute("style",t);return e.setAttribute("style",t),()=>{e.setAttribute("style",r||"")}}function Rn(e){return e.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}function gt(e,t=()=>{}){let r=!1;return function(){r?t.apply(this,arguments):(r=!0,e.apply(this,arguments))}}S("transition",(e,{value:t,modifiers:r,expression:n},{evaluate:i})=>{typeof n=="function"&&(n=i(n)),n!==!1&&(!n||typeof n=="boolean"?En(e,r,t):An(e,n,t))});function An(e,t,r){Hr(e,Dt,""),{enter:i=>{e._x_transition.enter.during=i},"enter-start":i=>{e._x_transition.enter.start=i},"enter-end":i=>{e._x_transition.enter.end=i},leave:i=>{e._x_transition.leave.during=i},"leave-start":i=>{e._x_transition.leave.start=i},"leave-end":i=>{e._x_transition.leave.end=i}}[r](t)}function En(e,t,r){Hr(e,We);let n=!t.includes("in")&&!t.includes("out")&&!r,i=n||t.includes("in")||["enter"].includes(r),o=n||t.includes("out")||["leave"].includes(r);t.includes("in")&&!n&&(t=t.filter((v,F)=>F<t.indexOf("out"))),t.includes("out")&&!n&&(t=t.filter((v,F)=>F>t.indexOf("out")));let a=!t.includes("opacity")&&!t.includes("scale"),s=a||t.includes("opacity"),c=a||t.includes("scale"),l=s?0:1,d=c?ce(t,"scale",95)/100:1,f=ce(t,"delay",0)/1e3,p=ce(t,"origin","center"),g="opacity, transform",_=ce(t,"duration",150)/1e3,u=ce(t,"duration",75)/1e3,b="cubic-bezier(0.4, 0.0, 0.2, 1)";i&&(e._x_transition.enter.during={transformOrigin:p,transitionDelay:`${f}s`,transitionProperty:g,transitionDuration:`${_}s`,transitionTimingFunction:b},e._x_transition.enter.start={opacity:l,transform:`scale(${d})`},e._x_transition.enter.end={opacity:1,transform:"scale(1)"}),o&&(e._x_transition.leave.during={transformOrigin:p,transitionDelay:`${f}s`,transitionProperty:g,transitionDuration:`${u}s`,transitionTimingFunction:b},e._x_transition.leave.start={opacity:1,transform:"scale(1)"},e._x_transition.leave.end={opacity:l,transform:`scale(${d})`})}function Hr(e,t,r={}){e._x_transition||(e._x_transition={enter:{during:r,start:r,end:r},leave:{during:r,start:r,end:r},in(n=()=>{},i=()=>{}){ht(e,t,{during:this.enter.during,start:this.enter.start,end:this.enter.end},n,i)},out(n=()=>{},i=()=>{}){ht(e,t,{during:this.leave.during,start:this.leave.start,end:this.leave.end},n,i)}})}window.Element.prototype._x_toggleAndCascadeWithTransitions=function(e,t,r,n){const i=document.visibilityState==="visible"?requestAnimationFrame:setTimeout;let o=()=>i(r);if(t){e._x_transition&&(e._x_transition.enter||e._x_transition.leave)?e._x_transition.enter&&(Object.entries(e._x_transition.enter.during).length||Object.entries(e._x_transition.enter.start).length||Object.entries(e._x_transition.enter.end).length)?e._x_transition.in(r):o():e._x_transition?e._x_transition.in(r):o();return}e._x_hidePromise=e._x_transition?new Promise((a,s)=>{e._x_transition.out(()=>{},()=>a(n)),e._x_transitioning&&e._x_transitioning.beforeCancel(()=>s({isFromCancelledTransition:!0}))}):Promise.resolve(n),queueMicrotask(()=>{let a=Wr(e);a?(a._x_hideChildren||(a._x_hideChildren=[]),a._x_hideChildren.push(e)):i(()=>{let s=c=>{let l=Promise.all([c._x_hidePromise,...(c._x_hideChildren||[]).map(s)]).then(([d])=>d==null?void 0:d());return delete c._x_hidePromise,delete c._x_hideChildren,l};s(e).catch(c=>{if(!c.isFromCancelledTransition)throw c})})})};function Wr(e){let t=e.parentNode;if(t)return t._x_hidePromise?t:Wr(t)}function ht(e,t,{during:r,start:n,end:i}={},o=()=>{},a=()=>{}){if(e._x_transitioning&&e._x_transitioning.cancel(),Object.keys(r).length===0&&Object.keys(n).length===0&&Object.keys(i).length===0){o(),a();return}let s,c,l;Ln(e,{start(){s=t(e,n)},during(){c=t(e,r)},before:o,end(){s(),l=t(e,i)},after:a,cleanup(){c(),l()}})}function Ln(e,t){let r,n,i,o=gt(()=>{y(()=>{r=!0,n||t.before(),i||(t.end(),ft()),t.after(),e.isConnected&&t.cleanup(),delete e._x_transitioning})});e._x_transitioning={beforeCancels:[],beforeCancel(a){this.beforeCancels.push(a)},cancel:gt(function(){for(;this.beforeCancels.length;)this.beforeCancels.shift()();o()}),finish:o},y(()=>{t.start(),t.during()}),_n(),requestAnimationFrame(()=>{if(r)return;let a=Number(getComputedStyle(e).transitionDuration.replace(/,.*/,"").replace("s",""))*1e3,s=Number(getComputedStyle(e).transitionDelay.replace(/,.*/,"").replace("s",""))*1e3;a===0&&(a=Number(getComputedStyle(e).animationDuration.replace("s",""))*1e3),y(()=>{t.before()}),n=!0,requestAnimationFrame(()=>{r||(y(()=>{t.end()}),ft(),setTimeout(e._x_transitioning.finish,a+s),i=!0)})})}function ce(e,t,r){if(e.indexOf(t)===-1)return r;const n=e[e.indexOf(t)+1];if(!n||t==="scale"&&isNaN(n))return r;if(t==="duration"||t==="delay"){let i=n.match(/([0-9]+)ms/);if(i)return i[1]}return t==="origin"&&["top","right","left","center","bottom"].includes(e[e.indexOf(t)+2])?[n,e[e.indexOf(t)+2]].join(" "):n}function qr(e,t,r,n=[]){switch(e._x_bindings||(e._x_bindings=oe({})),e._x_bindings[t]=r,t=n.includes("camel")?kn(t):t,t){case"value":In(e,r);break;case"style":On(e,r);break;case"class":Tn(e,r);break;case"selected":case"checked":Mn(e,t,r);break;default:Pt(e,t,r);break}}function In(e,t){if(Ft(e))e.attributes.value===void 0&&(e.value=t);else if(Pe(e))Number.isInteger(t)?e.value=t:!Array.isArray(t)&&typeof t!="boolean"&&![null,void 0].includes(t)?e.value=String(t):Array.isArray(t)?e.checked=t.some(r=>Nn(r,e.value)):e.checked=!!t;else if(e.tagName==="SELECT")Fn(e,t);else if(e.tagName==="OPTION")Pt(e,"value",t);else{if(e.value===t&&(typeof t!="object"||t===null))return;e.value=t===void 0?"":t}}function Tn(e,t){e._x_undoAddedClasses&&e._x_undoAddedClasses(),e._x_undoAddedClasses=Dt(e,t)}function On(e,t){e._x_undoAddedStyles&&e._x_undoAddedStyles(),e._x_undoAddedStyles=We(e,t)}function Mn(e,t,r){Pt(e,t,r),Pn(e,t,r)}function Pt(e,t,r){[null,void 0,!1].includes(r)&&$n(t)?e.removeAttribute(t):(Gr(t)&&(r=t),jn(r)&&(r=JSON.stringify(r)),Dn(e,t,r))}function Dn(e,t,r){e.getAttribute(t)!=r&&e.setAttribute(t,r)}function Pn(e,t,r){e[t]!==r&&(e[t]=r)}function Fn(e,t){const r=[].concat(t).map(n=>n+"");Array.from(e.options).forEach(n=>{n.selected=r.includes(n.value)})}function kn(e){return e.toLowerCase().replace(/-(\w)/g,(t,r)=>r.toUpperCase())}function Nn(e,t){return e==t}function Te(e){return[1,"1","true","on","yes",!0].includes(e)?!0:[0,"0","false","off","no",!1].includes(e)?!1:e?!!e:null}var Bn=new Set(["allowfullscreen","async","autofocus","autoplay","checked","controls","default","defer","disabled","formnovalidate","inert","ismap","itemscope","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected","shadowrootclonable","shadowrootdelegatesfocus","shadowrootserializable"]);function Gr(e){return Bn.has(e)}function $n(e){return!["aria-pressed","aria-checked","aria-expanded","aria-selected"].includes(e)}function jn(e){return typeof e=="object"&&e!==null}function Hn(e,t,r){return e._x_bindings&&e._x_bindings[t]!==void 0?e._x_bindings[t]:Ur(e,t,r)}function Wn(e,t,r,n=!0){if(e._x_bindings&&e._x_bindings[t]!==void 0)return e._x_bindings[t];if(e._x_inlineBindings&&e._x_inlineBindings[t]!==void 0){let i=e._x_inlineBindings[t];return i.extract=n,Sr(()=>W(e,i.expression))}return Ur(e,t,r)}function Ur(e,t,r){let n=e.getAttribute(t);return n===null?typeof r=="function"?r():r:n===""?!0:Gr(t)?!![t,"true"].includes(n):n}function Pe(e){return e.type==="checkbox"||e.localName==="ui-checkbox"||e.localName==="ui-switch"}function Ft(e){return e.type==="radio"||e.localName==="ui-radio"}function Kr(e,t){let r;return function(){const n=this,i=arguments,o=function(){r=null,e.apply(n,i)};clearTimeout(r),r=setTimeout(o,t)}}function Vr(e,t){let r;return function(){let n=this,i=arguments;r||(e.apply(n,i),r=!0,setTimeout(()=>r=!1,t))}}function zr({get:e,set:t},{get:r,set:n}){let i=!0,o,a=Q(()=>{let s=e(),c=r();if(i)n(Ze(s)),i=!1;else{let l=JSON.stringify(s),d=JSON.stringify(c);l!==o?n(Ze(s)):l!==d&&t(Ze(c))}o=JSON.stringify(e()),JSON.stringify(r())});return()=>{xt(a),ae(a)}}function Ze(e){return typeof e=="object"?JSON.parse(JSON.stringify(e)):e}function qn(e){(Array.isArray(e)?e:[e]).forEach(r=>r(se))}var O={},Zt=!1;function Gn(e,t){if(Zt||(O=oe(O),Zt=!0),t===void 0)return O[e];O[e]=t,typeof t=="object"&&t!==null&&t._x_interceptor?O[e]=t.initialize(O,e,e,()=>{}):Et(O[e]),typeof t=="object"&&t!==null&&t.hasOwnProperty("init")&&typeof t.init=="function"&&O[e].init()}function Un(){return O}var Jr={};function Kn(e,t){let r=typeof t!="function"?()=>t:t;return e instanceof Element?Zr(e,r()):(Jr[e]=r,()=>{})}function Vn(e){return Object.entries(Jr).forEach(([t,r])=>{Object.defineProperty(e,t,{get(){return(...n)=>r(...n)}})}),e}function Zr(e,t,r){let n=[];for(;n.length;)n.pop()();let i=Object.entries(t).map(([a,s])=>({name:a,value:s})),o=wr(i);return i=i.map(a=>o.find(s=>s.name===a.name)?{name:`x-bind:${a.name}`,value:`"${a.value}"`}:a),$e(e,i,r).map(a=>{n.push(a.runCleanups),a()}),()=>{for(;n.length;)n.pop()()}}var Yr={};function zn(e,t){Yr[e]=t}function Jn(e,t){return Object.entries(Yr).forEach(([r,n])=>{Object.defineProperty(e,r,{get(){return(...i)=>n.bind(t)(...i)},enumerable:!1})}),e}var Zn={get reactive(){return oe},get release(){return ae},get effect(){return Q},get raw(){return ar},get transaction(){return Di},version:"3.17.5",flushAndStopDeferringMutations:$i,dontAutoEvaluateFunctions:Sr,disableEffectScheduling:Ti,startObservingMutations:Rt,stopObservingMutations:gr,setReactivityEngine:Oi,onAttributeRemoved:fr,onAttributesAdded:ur,closestDataStack:G,skipDuringClone:P,onlyDuringClone:cn,addRootSelector:Br,addInitSelector:$r,setErrorHandler:Ui,interceptClone:Ce,addScopeToNode:we,deferMutations:Bi,mapAttributes:It,evaluateLater:x,interceptInit:vn,initInterceptors:Et,injectMagics:me,setEvaluator:Vi,setRawEvaluator:zi,mergeProxies:U,extractProp:Wn,findClosest:C,onElRemoved:wt,closestRoot:He,destroyTree:X,interceptor:br,transition:ht,setStyles:We,mutateDom:y,deferInit:fn,directive:S,entangle:zr,throttle:Vr,debounce:Kr,evaluate:W,evaluateRaw:Xi,initTree:I,nextTick:Mt,prefixed:K,prefix:tn,plugin:qn,magic:A,store:Gn,start:mn,clone:dn,cloneNode:ln,bound:Hn,$data:hr,watch:sr,walk:V,data:zn,bind:Kn},se=Zn;function Yn(e){const t=Object.create(null);for(const r of e.split(","))t[r]=1;return r=>r in t}var ve=Object.assign,Qn=Object.prototype.hasOwnProperty,mt=(e,t)=>Qn.call(e,t),ye=Array.isArray,fe=e=>Qr(e)==="[object Map]",Xn=e=>typeof e=="string",Re=e=>typeof e=="symbol",Se=e=>e!==null&&typeof e=="object",eo=Object.prototype.toString,Qr=e=>eo.call(e),Xr=e=>Qr(e).slice(8,-1),kt=e=>Xn(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,to=e=>{const t=Object.create(null);return r=>t[r]||(t[r]=e(r))},ro=to(e=>e.charAt(0).toUpperCase()+e.slice(1)),j=(e,t)=>!Object.is(e,t);function z(e,...t){console.warn(`[Vue warn] ${e}`,...t)}var h,Ye=new WeakSet,Yt=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ye.has(this)&&(Ye.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||io(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Qt(this),ti(this);const e=h,t=R;h=this,R=!0;try{return this.fn()}finally{h!==this&&z("Active effect was not restored correctly - this is likely a Vue internal bug."),ri(this),h=e,R=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)$t(e);this.deps=this.depsTail=void 0,Qt(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ye.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){bt(this)&&this.run()}get dirty(){return bt(this)}},ei=0,pe,ge;function io(e,t=!1){if(e.flags|=8,t){e.next=ge,ge=e;return}e.next=pe,pe=e}function Nt(){ei++}function Bt(){if(--ei>0)return;if(ge){let t=ge;for(ge=void 0;t;){const r=t.next;t.next=void 0,t.flags&=-9,t=r}}let e;for(;pe;){let t=pe;for(pe=void 0;t;){const r=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(n){e||(e=n)}t=r}}if(e)throw e}function ti(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function ri(e){let t,r=e.depsTail,n=r;for(;n;){const i=n.prevDep;n.version===-1?(n===r&&(r=i),$t(n),oo(n)):t=n,n.dep.activeLink=n.prevActiveLink,n.prevActiveLink=void 0,n=i}e.deps=t,e.depsTail=r}function bt(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(no(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function no(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Fe)||(e.globalVersion=Fe,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!bt(e))))return;e.flags|=2;const t=e.dep,r=h,n=R;h=e,R=!0;try{ti(e);const i=e.fn(e._value);(t.version===0||j(i,e._value))&&(e.flags|=128,e._value=i,t.version++)}catch(i){throw t.version++,i}finally{h=r,R=n,ri(e),e.flags&=-3}}function $t(e,t=!1){const{dep:r,prevSub:n,nextSub:i}=e;if(n&&(n.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=n,e.nextSub=void 0),r.subsHead===e&&(r.subsHead=i),r.subs===e&&(r.subs=n,!n&&r.computed)){r.computed.flags&=-5;for(let o=r.computed.deps;o;o=o.nextDep)$t(o,!0)}!t&&!--r.sc&&r.map&&r.map.delete(r.key)}function oo(e){const{prevDep:t,nextDep:r}=e;t&&(t.nextDep=r,e.prevDep=void 0),r&&(r.prevDep=t,e.nextDep=void 0)}function ao(e,t){e.effect instanceof Yt&&(e=e.effect.fn);const r=new Yt(e);t&&ve(r,t);try{r.run()}catch(i){throw r.stop(),i}const n=r.run.bind(r);return n.effect=r,n}function so(e){e.effect.stop()}var R=!0,ii=[];function co(){ii.push(R),R=!1}function lo(){const e=ii.pop();R=e===void 0?!0:e}function Qt(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const r=h;h=void 0;try{t()}finally{h=r}}}var Fe=0,uo=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},fo=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0,this.subsHead=void 0}track(e){if(!h||!R||h===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==h)t=this.activeLink=new uo(h,this),h.deps?(t.prevDep=h.depsTail,h.depsTail.nextDep=t,h.depsTail=t):h.deps=h.depsTail=t,ni(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const r=t.nextDep;r.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=r),t.prevDep=h.depsTail,t.nextDep=void 0,h.depsTail.nextDep=t,h.depsTail=t,h.deps===t&&(h.deps=r)}return h.onTrack&&h.onTrack(ve({effect:h},e)),t}trigger(e){this.version++,Fe++,this.notify(e)}notify(e){Nt();try{for(let t=this.subsHead;t;t=t.nextSub)t.sub.onTrigger&&!(t.sub.flags&8)&&t.sub.onTrigger(ve({effect:t.sub},e));for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{Bt()}}};function ni(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let n=t.deps;n;n=n.nextDep)ni(n)}const r=e.dep.subs;r!==e&&(e.prevSub=r,r&&(r.nextSub=e)),e.dep.subsHead===void 0&&(e.dep.subsHead=e),e.dep.subs=e}}var vt=new WeakMap,q=Symbol("Object iterate"),yt=Symbol("Map keys iterate"),_e=Symbol("Array iterate");function w(e,t,r){if(R&&h){let n=vt.get(e);n||vt.set(e,n=new Map);let i=n.get(r);i||(n.set(r,i=new fo),i.map=n,i.key=r),i.track({target:e,type:t,key:r})}}function k(e,t,r,n,i,o){const a=vt.get(e);if(!a){Fe++;return}const s=c=>{c&&c.trigger({target:e,type:t,key:r,newValue:n,oldValue:i,oldTarget:o})};if(Nt(),t==="clear")a.forEach(s);else{const c=ye(e),l=c&&kt(r);if(c&&r==="length"){const d=Number(n);a.forEach((f,p)=>{(p==="length"||p===_e||!Re(p)&&p>=d)&&s(f)})}else switch((r!==void 0||a.has(void 0))&&s(a.get(r)),l&&s(a.get(_e)),t){case"add":c?l&&s(a.get("length")):(s(a.get(q)),fe(e)&&s(a.get(yt)));break;case"delete":c||(s(a.get(q)),fe(e)&&s(a.get(yt)));break;case"set":fe(e)&&s(a.get(q));break}}Bt()}function te(e){const t=m(e);return t===e?t:(w(t,"iterate",_e),Z(e)?t:t.map(Y))}function jt(e){return w(e=m(e),"iterate",_e),e}function E(e,t){return J(e)?ui(e)?xe(Y(t)):xe(t):Y(t)}var po={__proto__:null,[Symbol.iterator](){return Qe(this,Symbol.iterator,e=>E(this,e))},concat(...e){return te(this).concat(...e.map(t=>ye(t)?te(t):t))},entries(){return Qe(this,"entries",e=>(e[1]=E(this,e[1]),e))},every(e,t){return T(this,"every",e,t,void 0,arguments)},filter(e,t){return T(this,"filter",e,t,r=>r.map(n=>E(this,n)),arguments)},find(e,t){return T(this,"find",e,t,r=>E(this,r),arguments)},findIndex(e,t){return T(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return T(this,"findLast",e,t,r=>E(this,r),arguments)},findLastIndex(e,t){return T(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return T(this,"forEach",e,t,void 0,arguments)},includes(...e){return Xe(this,"includes",e)},indexOf(...e){return Xe(this,"indexOf",e)},join(e){return te(this).join(e)},lastIndexOf(...e){return Xe(this,"lastIndexOf",e)},map(e,t){return T(this,"map",e,t,void 0,arguments)},pop(){return le(this,"pop")},push(...e){return le(this,"push",e)},reduce(e,...t){return Xt(this,"reduce",e,t)},reduceRight(e,...t){return Xt(this,"reduceRight",e,t)},shift(){return le(this,"shift")},some(e,t){return T(this,"some",e,t,void 0,arguments)},splice(...e){return le(this,"splice",e)},toReversed(){return te(this).toReversed()},toSorted(e){return te(this).toSorted(e)},toSpliced(...e){return te(this).toSpliced(...e)},unshift(...e){return le(this,"unshift",e)},values(){return Qe(this,"values",e=>E(this,e))}};function Qe(e,t,r){const n=jt(e),i=n[t]();return n!==e&&!Z(e)&&(i._next=i.next,i.next=()=>{const o=i._next();return o.done||(o.value=r(o.value)),o}),i}var go=Array.prototype;function T(e,t,r,n,i,o){const a=jt(e),s=a!==e&&!Z(e),c=a[t];if(c!==go[t]){const f=c.apply(e,o);return s?Y(f):f}let l=r;a!==e&&(s?l=function(f,p){return r.call(this,E(e,f),p,e)}:r.length>2&&(l=function(f,p){return r.call(this,f,p,e)}));const d=c.call(a,l,n);return s&&i?i(d):d}function Xt(e,t,r,n){const i=jt(e),o=i!==e&&!Z(e);let a=r,s=!1;i!==e&&(o?(s=n.length===0,a=function(l,d,f){return s&&(s=!1,l=E(e,l)),r.call(this,l,E(e,d),f,e)}):r.length>3&&(a=function(l,d,f){return r.call(this,l,d,f,e)}));const c=i[t](a,...n);return s?E(e,c):c}function Xe(e,t,r){const n=m(e);w(n,"iterate",_e);const i=n[t](...r);return(i===-1||i===!1)&&Lo(r[0])?(r[0]=m(r[0]),n[t](...r)):i}function le(e,t,r=[]){co(),Nt();const n=m(e)[t].apply(e,r);return Bt(),lo(),n}var ho=Yn("__proto__,__v_isRef,__isVue"),oi=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Re));function mo(e){Re(e)||(e=String(e));const t=m(this);return w(t,"has",e),t.hasOwnProperty(e)}var ai=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,r){if(t==="__v_skip")return e.__v_skip;const n=this._isReadonly,i=this._isShallow;if(t==="__v_isReactive")return!n;if(t==="__v_isReadonly")return n;if(t==="__v_isShallow")return i;if(t==="__v_raw")return r===(n?i?Ao:li:i?Ro:ci).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(r)?e:void 0;const o=ye(e);if(!n){let s;if(o&&(s=po[t]))return s;if(t==="hasOwnProperty")return mo}const a=Reflect.get(e,t,he(e)?e:r);if((Re(t)?oi.has(t):ho(t))||(n||w(e,"get",t),i))return a;if(he(a)){const s=o&&kt(t)?a:a.value;return n&&Se(s)?St(s):s}return Se(a)?n?St(a):Ht(a):a}},bo=class extends ai{constructor(e=!1){super(!1,e)}set(e,t,r,n){let i=e[t];const o=ye(e)&&kt(t);if(!this._isShallow){const c=J(i);if(!Z(r)&&!J(r)&&(i=m(i),r=m(r)),!o&&he(i)&&!he(r))return c?(z(`Set operation on key "${String(t)}" failed: target is readonly.`,e[t]),!0):(i.value=r,!0)}const a=o?Number(t)<e.length:mt(e,t),s=Reflect.set(e,t,r,he(e)?e:n);return e===m(n)&&s&&(a?j(r,i)&&k(e,"set",t,r,i):k(e,"add",t,r)),s}deleteProperty(e,t){const r=mt(e,t),n=e[t],i=Reflect.deleteProperty(e,t);return i&&r&&k(e,"delete",t,void 0,n),i}has(e,t){const r=Reflect.has(e,t);return(!Re(t)||!oi.has(t))&&w(e,"has",t),r}ownKeys(e){return w(e,"iterate",ye(e)?"length":q),Reflect.ownKeys(e)}},vo=class extends ai{constructor(e=!1){super(!0,e)}set(e,t){return z(`Set operation on key "${String(t)}" failed: target is readonly.`,e),!0}deleteProperty(e,t){return z(`Delete operation on key "${String(t)}" failed: target is readonly.`,e),!0}},yo=new bo,So=new vo,Ee=e=>Reflect.getPrototypeOf(e);function _o(e,t,r){return function(...n){const i=this.__v_raw,o=m(i),a=fe(o),s=e==="entries"||e===Symbol.iterator&&a,c=e==="keys"&&a,l=i[e](...n),d=t?xe:Y;return!t&&w(o,"iterate",c?yt:q),ve(Object.create(l),{next(){const{value:f,done:p}=l.next();return p?{value:f,done:p}:{value:s?[d(f[0]),d(f[1])]:d(f),done:p}}})}}function Le(e){return function(...t){{const r=t[0]?`on key "${t[0]}" `:"";z(`${ro(e)} operation ${r}failed: target is readonly.`,m(this))}return e==="delete"?!1:e==="clear"?void 0:this}}function xo(e,t){const r={get(i){const o=this.__v_raw,a=m(o),s=m(i);e||(j(i,s)&&w(a,"get",i),w(a,"get",s));const{has:c}=Ee(a),l=e?xe:Y;if(c.call(a,i))return l(o.get(i));if(c.call(a,s))return l(o.get(s));o!==a&&o.get(i)},get size(){const i=this.__v_raw;return!e&&w(m(i),"iterate",q),i.size},has(i){const o=this.__v_raw,a=m(o),s=m(i);return e||(j(i,s)&&w(a,"has",i),w(a,"has",s)),i===s?o.has(i):o.has(i)||o.has(s)},forEach(i,o){const a=this,s=a.__v_raw,c=m(s),l=e?xe:Y;return!e&&w(c,"iterate",q),s.forEach((d,f)=>i.call(o,l(d),l(f),a))}};return ve(r,e?{add:Le("add"),set:Le("set"),delete:Le("delete"),clear:Le("clear")}:{add(i){const o=m(this),a=Ee(o),s=m(i),c=!Z(i)&&!J(i)?s:i;return a.has.call(o,c)||j(i,c)&&a.has.call(o,i)||j(s,c)&&a.has.call(o,s)||(o.add(c),k(o,"add",c,c)),this},set(i,o){!Z(o)&&!J(o)&&(o=m(o));const a=m(this),{has:s,get:c}=Ee(a);let l=s.call(a,i);l?er(a,s,i):(i=m(i),l=s.call(a,i));const d=c.call(a,i);return a.set(i,o),l?j(o,d)&&k(a,"set",i,o,d):k(a,"add",i,o),this},delete(i){const o=m(this),{has:a,get:s}=Ee(o);let c=a.call(o,i);c?er(o,a,i):(i=m(i),c=a.call(o,i));const l=s?s.call(o,i):void 0,d=o.delete(i);return c&&k(o,"delete",i,void 0,l),d},clear(){const i=m(this),o=i.size!==0,a=fe(i)?new Map(i):new Set(i),s=i.clear();return o&&k(i,"clear",void 0,void 0,a),s}}),["keys","values","entries",Symbol.iterator].forEach(i=>{r[i]=_o(i,e)}),r}function si(e,t){const r=xo(e);return(n,i,o)=>i==="__v_isReactive"?!e:i==="__v_isReadonly"?e:i==="__v_raw"?n:Reflect.get(mt(r,i)&&i in n?r:n,i,o)}var wo={get:si(!1)},Co={get:si(!0)};function er(e,t,r){const n=m(r);if(n!==r&&t.call(e,n)){const i=Xr(e);z(`Reactive ${i} contains both the raw and reactive versions of the same object${i==="Map"?" as keys":""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`)}}var ci=new WeakMap,Ro=new WeakMap,li=new WeakMap,Ao=new WeakMap;function Eo(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Ht(e){return J(e)?e:di(e,!1,yo,wo,ci)}function St(e){return di(e,!0,So,Co,li)}function di(e,t,r,n,i){if(!Se(e))return z(`value cannot be made ${t?"readonly":"reactive"}: ${String(e)}`),e;if(e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const o=i.get(e);if(o)return o;const a=Eo(Xr(e));if(a===0)return e;const s=new Proxy(e,a===2?n:r);return i.set(e,s),s}function ui(e){return J(e)?ui(e.__v_raw):!!(e&&e.__v_isReactive)}function J(e){return!!(e&&e.__v_isReadonly)}function Z(e){return!!(e&&e.__v_isShallow)}function Lo(e){return e?!!e.__v_raw:!1}function m(e){const t=e&&e.__v_raw;return t?m(t):e}var Y=e=>Se(e)?Ht(e):e,xe=e=>Se(e)?St(e):e;function he(e){return e?e.__v_isRef===!0:!1}A("nextTick",()=>Mt);A("dispatch",e=>ue.bind(ue,e));A("watch",(e,{evaluateLater:t,cleanup:r})=>(n,i)=>{let o=t(n),s=sr(()=>{let c;return o(l=>c=l),c},i);r(s)});A("store",Un);A("data",e=>hr(e));A("root",e=>He(e));A("refs",e=>(e._x_refs_proxy||(e._x_refs_proxy=U(Io(e))),e._x_refs_proxy));function Io(e){let t=[];return C(e,r=>{r._x_refs&&t.push(r._x_refs)}),t}var et={};function fi(e){return et[e]||(et[e]=0),++et[e]}function To(e,t){return C(e,r=>{if(r._x_ids&&r._x_ids[t])return!0})}function Oo(e,t){e._x_ids||(e._x_ids={}),e._x_ids[t]||(e._x_ids[t]=fi(t))}A("id",(e,{cleanup:t})=>(r,n=null)=>{let i=`${r}${n?`-${n}`:""}`;return Mo(e,i,t,()=>{let o=To(e,r),a=o?o._x_ids[r]:fi(r);return n?`${r}-${a}-${n}`:`${r}-${a}`})});Ce((e,t)=>{e._x_id&&(t._x_id=e._x_id)});function Mo(e,t,r,n){if(e._x_id||(e._x_id={}),e._x_id[t])return e._x_id[t];let i=n();return e._x_id[t]=i,r(()=>{delete e._x_id[t]}),i}A("el",e=>e);pi("Focus","focus","focus");pi("Persist","persist","persist");function pi(e,t,r){A(t,n=>L(`You can't use [$${t}] without first installing the "${e}" plugin here: https://alpinejs.dev/plugins/${r}`,n))}S("modelable",(e,{expression:t},{effect:r,evaluateLater:n,cleanup:i})=>{let o=n(t),a=()=>{let d;return o(f=>d=f),d},s=n(`${t} = __placeholder`),c=d=>s(()=>{},{scope:{__placeholder:d}}),l=a();c(l),queueMicrotask(()=>{if(!e._x_model)return;e._x_removeModelListeners.default();let d=e._x_model.get,f=e._x_model.setWithModifiers,p=zr({get(){return d()},set(g){f(g)}},{get(){return a()},set(g){c(g)}});i(p)})});S("teleport",(e,{modifiers:t,expression:r},{cleanup:n})=>{e.tagName.toLowerCase()!=="template"&&L("x-teleport can only be used on a <template> tag",e);let i=tr(r),o=e.content.cloneNode(!0).firstElementChild;e._x_teleport=o,o._x_teleportBack=e,e.setAttribute("data-teleport-template",!0),o.setAttribute("data-teleport-target",!0),e._x_forwardEvents&&e._x_forwardEvents.forEach(s=>{o.addEventListener(s,c=>{c.stopPropagation(),e.dispatchEvent(new c.constructor(c.type,c))})}),we(o,{},e);let a=(s,c,l)=>{l.includes("prepend")?c.parentNode.insertBefore(s,c):l.includes("append")?c.parentNode.insertBefore(s,c.nextSibling):c.appendChild(s)};y(()=>{P(()=>{a(o,i,t),I(o)})()}),e._x_teleportPutBack=()=>{let s=tr(r);y(()=>{a(e._x_teleport,s,t)})},n(()=>y(()=>{o.remove(),X(o)}))});var Do=document.createElement("div");function tr(e){let t=P(()=>document.querySelector(e),()=>Do)();return t||L(`Cannot find x-teleport element for selector: "${e}"`),t}var gi=()=>{};gi.inline=(e,{modifiers:t},{cleanup:r})=>{t.includes("self")?e._x_ignoreSelf=!0:e._x_ignore=!0,r(()=>{t.includes("self")?delete e._x_ignoreSelf:delete e._x_ignore})};S("ignore",gi);S("effect",P((e,{expression:t},{effect:r})=>{r(x(e,t))}));function re(e,t,r,n){let i=e,o=c=>n(c),a={},s=(c,l)=>d=>l(c,d);return r.includes("dot")&&(t=Po(t)),r.includes("camel")&&(t=Fo(t)),r.includes("capture")&&(a.capture=!0),r.includes("window")&&(i=window),r.includes("document")&&(i=document),r.includes("passive")&&(a.passive=r[r.indexOf("passive")+1]!=="false"),o=hi(r,o),r.includes("prevent")&&(o=s(o,(c,l)=>{l.preventDefault(),c(l)})),r.includes("stop")&&(o=s(o,(c,l)=>{l.stopPropagation(),c(l)})),r.includes("once")&&(o=s(o,(c,l)=>{c(l),i.removeEventListener(t,o,a)})),(r.includes("away")||r.includes("outside"))&&(i=document,o=s(o,(c,l)=>{e.contains(l.target)||l.target.isConnected!==!1&&(e.offsetWidth<1&&e.offsetHeight<1||e._x_isShown!==!1&&c(l))})),r.includes("self")&&(o=s(o,(c,l)=>{l.target===e&&c(l)})),t==="submit"&&(o=s(o,(c,l)=>{l.target._x_pendingModelUpdates&&l.target._x_pendingModelUpdates.forEach(d=>d()),c(l)})),(No(t)||mi(t))&&(o=s(o,(c,l)=>{$o(l,r)||c(l)})),i.addEventListener(t,o,a),()=>{i.removeEventListener(t,o,a)}}function hi(e,t){if(e.includes("debounce")){let r=e[e.indexOf("debounce")+1]||"invalid-wait",n=ke(r.split("ms")[0])?Number(r.split("ms")[0]):250;t=Kr(t,n)}if(e.includes("throttle")){let r=e[e.indexOf("throttle")+1]||"invalid-wait",n=ke(r.split("ms")[0])?Number(r.split("ms")[0]):250;t=Vr(t,n)}return t}function Po(e){return e.replace(/-/g,".")}function Fo(e){return e.toLowerCase().replace(/-(\w)/g,(t,r)=>r.toUpperCase())}function ke(e){return!Array.isArray(e)&&!isNaN(e)}function ko(e){return[" ","_"].includes(e)?e:e.replace(/([a-z])([A-Z])/g,"$1-$2").replace(/[_\s]/,"-").toLowerCase()}function No(e){return["keydown","keyup"].includes(e)}function mi(e){return["contextmenu","click","mouse"].some(t=>e.includes(t))}var Bo=["window","document","prevent","stop","once","capture","self","away","outside","passive","dot","camel","preserve-scroll","blur","change","lazy","number","boolean","trim","fill","unintrusive","parent"];function $o(e,t){let r=t.filter((o,a)=>o==="false"&&t[a-1]==="passive"?!1:!Bo.includes(o));if(r.includes("debounce")){let o=r.indexOf("debounce");r.splice(o,ke((r[o+1]||"invalid-wait").split("ms")[0])?2:1)}if(r.includes("throttle")){let o=r.indexOf("throttle");r.splice(o,ke((r[o+1]||"invalid-wait").split("ms")[0])?2:1)}if(r.length===0||r.length===1&&rr(e.key).includes(r[0]))return!1;const i=["ctrl","shift","alt","meta","cmd","super"].filter(o=>r.includes(o));return r=r.filter(o=>!i.includes(o)),!(i.length>0&&i.filter(a=>((a==="cmd"||a==="super")&&(a="meta"),e[`${a}Key`])).length===i.length&&(mi(e.type)||rr(e.key).includes(r[0])))}function rr(e){if(!e)return[];e=ko(e);let t={ctrl:"control",slash:"/",space:" ",spacebar:" ",cmd:"meta",esc:"escape",up:"arrow-up",down:"arrow-down",left:"arrow-left",right:"arrow-right",period:".",comma:",",equal:"=",minus:"-",underscore:"_"};return t[e]=e,Object.keys(t).map(r=>{if(t[r]===e)return r}).filter(r=>r)}S("model",(e,{modifiers:t,expression:r},{effect:n,cleanup:i})=>{let o=e;t.includes("parent")&&(o=C(e,u=>u!==e));let a=x(o,r),s;typeof r=="string"?s=x(o,`${r} = __placeholder`):typeof r=="function"&&typeof r()=="string"?s=x(o,`${r()} = __placeholder`):s=()=>{};let c=()=>{let u;return a(b=>u=b),ir(u)?u.get():u},l=u=>{let b;a(v=>b=v),ir(b)?b.set(u):s(()=>{},{scope:{__placeholder:u}})};typeof r=="string"&&e.type==="radio"&&y(()=>{e.hasAttribute("name")||e.setAttribute("name",r)});let d=t.includes("change")||t.includes("lazy"),f=t.includes("blur"),p=t.includes("enter"),g=d||f||p,_;if(D)_=()=>{};else if(g){let u=[],b=v=>l(Ie(e,t,v,c()));if(d&&u.push(re(e,"change",t,b)),f&&(u.push(re(e,"blur",t,b)),e.form)){let v=e.form,F=()=>b({target:e});v._x_pendingModelUpdates||(v._x_pendingModelUpdates=[]),v._x_pendingModelUpdates.push(F),i(()=>{v._x_pendingModelUpdates&&v._x_pendingModelUpdates.splice(v._x_pendingModelUpdates.indexOf(F),1)})}p&&u.push(re(e,"keydown",t,v=>{v.key==="Enter"&&b(v)})),_=()=>u.forEach(v=>v())}else{let u=e.tagName.toLowerCase()==="select"||["checkbox","radio"].includes(e.type)?"change":"input";_=re(e,u,t,b=>{l(Ie(e,t,b,c()))})}if(t.includes("fill")&&([void 0,null,""].includes(c())||Pe(e)&&Array.isArray(c())||e.tagName.toLowerCase()==="select"&&e.multiple)&&l(Ie(e,t,{target:e},c())),e._x_removeModelListeners||(e._x_removeModelListeners={}),e._x_removeModelListeners.default=_,i(()=>e._x_removeModelListeners.default()),e.form){let u=re(e.form,"reset",[],b=>{Mt(()=>e._x_model&&e._x_model.set(Ie(e,t,{target:e},c())))});i(()=>u())}if(e._x_model={get(){return c()},set(u){l(u)},setWithModifiers:hi(t,l)},e._x_forceModelUpdate=u=>{u===void 0&&typeof r=="string"&&r.match(/\./)&&(u=""),y(()=>{Pe(e)?Array.isArray(u)?e.checked=u.some(b=>b==e.value):e.checked=!!u:Ft(e)?typeof u=="boolean"?e.checked=Te(e.value)===u:e.checked=e.value==u:qr(e,"value",u)})},e.tagName==="SELECT"){let u=new MutationObserver(()=>{e._x_forceModelUpdate(c())});u.observe(e,{childList:!0}),i(()=>u.disconnect())}n(()=>{let u=c();t.includes("unintrusive")&&document.activeElement.isSameNode(e)||e._x_forceModelUpdate(u)})});function Ie(e,t,r,n){return y(()=>{if(r instanceof CustomEvent&&r.detail!==void 0)return r.detail!==null&&r.detail!==void 0?r.detail:r.target.value;if(Pe(e))if(Array.isArray(n)){let i=null;return t.includes("number")?i=tt(r.target.value):t.includes("boolean")?i=Te(r.target.value):i=r.target.value,r.target.checked?n.includes(i)?n:n.concat([i]):n.filter(o=>!jo(o,i))}else return r.target.checked;else{if(e.tagName.toLowerCase()==="select"&&e.multiple)return t.includes("number")?Array.from(r.target.selectedOptions).map(i=>{let o=i.value||i.text;return tt(o)}):t.includes("boolean")?Array.from(r.target.selectedOptions).map(i=>{let o=i.value||i.text;return Te(o)}):Array.from(r.target.selectedOptions).map(i=>i.value||i.text);{let i;return Ft(e)?r.target.checked?i=r.target.value:i=n:i=r.target.value,t.includes("number")?tt(i):t.includes("boolean")?Te(i):t.includes("trim")?i.trim():i}}})}function tt(e){let t=e?parseFloat(e):null;return Ho(t)?t:e}function jo(e,t){return e==t}function Ho(e){return!Array.isArray(e)&&!isNaN(e)}function ir(e){return e!==null&&typeof e=="object"&&typeof e.get=="function"&&typeof e.set=="function"}S("cloak",e=>{if(D)return e.removeAttribute(K("cloak"));queueMicrotask(()=>y(()=>e.removeAttribute(K("cloak"))))});$r(()=>`[${K("init")}]`);S("init",P((e,{expression:t},{evaluate:r})=>typeof t=="string"?!!t.trim()&&r(t,{},!1):r(t,{},!1)));S("text",(e,{expression:t},{effect:r,evaluateLater:n})=>{let i=n(t);r(()=>{i(o=>{y(()=>{e.textContent=o})})})});S("html",(e,{expression:t},{effect:r,evaluateLater:n})=>{let i=n(t);r(()=>{i(o=>{y(()=>{Array.from(e.children).forEach(a=>X(a)),e.innerHTML=o??"",e._x_ignoreSelf=!0,I(e),delete e._x_ignoreSelf})})},{priority:"structural"})});It(Ar(":",Er(K("bind:"))));var bi=(e,{value:t,modifiers:r,expression:n,original:i},{effect:o,cleanup:a})=>{if(!t){let c={};Vn(c),x(e,n)(d=>{Zr(e,d,i)},{scope:c});return}if(t==="key")return Wo(e,n);if(e._x_inlineBindings&&e._x_inlineBindings[t]&&e._x_inlineBindings[t].extract)return;let s=x(e,n);o(()=>s(c=>{c===void 0&&typeof n=="string"&&n.match(/\./)&&(c=""),y(()=>qr(e,t,c,r))})),a(()=>{e._x_undoAddedClasses&&e._x_undoAddedClasses(),e._x_undoAddedStyles&&e._x_undoAddedStyles()})};bi.inline=(e,{value:t,modifiers:r,expression:n})=>{t&&(e._x_inlineBindings||(e._x_inlineBindings={}),e._x_inlineBindings[t]={expression:n,extract:!1})};S("bind",bi);function Wo(e,t){e._x_keyExpression=t}Br(()=>`[${K("data")}]`);var B=Symbol();S("data",(e,{expression:t},{cleanup:r})=>{if(Go(e))return;let n=e[B];if((n==null?void 0:n.expression)===t)return;t=t===""?"{}":t;let i={};me(i,e);let o={};Jn(o,i);let a=W(e,t,{scope:o});(a===void 0||a===!0)&&(a={}),me(a,e);let s;if(n!=null&&n.reactiveData){s=n.reactiveData,qo(s,a);let l={expression:t};e[B]=l,queueMicrotask(()=>{e[B]===l&&delete e[B]})}else s=oe(a);Et(s,r);let c=we(e,s);P(()=>{s.init&&W(e,s.init)})(),r(()=>{s.destroy&&W(e,s.destroy),c();let l={reactiveData:s};e[B]=l,queueMicrotask(()=>{e[B]===l&&delete e[B]})})});function qo(e,t){Object.keys(t).forEach(r=>{let n=Object.getOwnPropertyDescriptor(t,r),i=Object.getOwnPropertyDescriptor(e,r);n.get||n.set||i!=null&&i.get||i!=null&&i.set?(i&&delete e[r],i||(e[r]=void 0),n.get||n.set?Object.defineProperty(e,r,n):e[r]=t[r]):e[r]=t[r]}),Object.keys(e).filter(r=>!Object.prototype.hasOwnProperty.call(t,r)).forEach(r=>delete e[r])}Ce((e,t)=>{e._x_dataStack&&(t._x_dataStack=e._x_dataStack,t.setAttribute("data-has-alpine-state",!0))});function Go(e){return D?dt?!0:e.hasAttribute("data-has-alpine-state"):!1}S("show",(e,{modifiers:t,expression:r},{effect:n})=>{let i=x(e,r);e._x_doHide||(e._x_doHide=()=>{y(()=>{e.style.setProperty("display","none",t.includes("important")?"important":void 0)})}),e._x_doShow||(e._x_doShow=()=>{y(()=>{e.style.length===1&&e.style.display==="none"?e.removeAttribute("style"):e.style.removeProperty("display")})});let o=()=>{e._x_doHide(),e._x_isShown=!1},a=()=>{e._x_doShow(),e._x_isShown=!0},s=()=>setTimeout(a),c=gt(f=>f?a():o(),f=>{typeof e._x_toggleAndCascadeWithTransitions=="function"?e._x_toggleAndCascadeWithTransitions(e,f,a,o):f?s():o()}),l,d=!0;n(()=>i(f=>{!d&&f===l||(t.includes("immediate")&&(f?s():o()),c(f),l=f,d=!1)}))});S("for",P((e,{expression:t},{effect:r,cleanup:n})=>{let i=Vo(t),o=x(e,i.items),a=x(e,e._x_keyExpression||"index");e._x_lookup=new Map,r(()=>Ko(e,i,o,a),{priority:"structural"}),n(()=>{e._x_lookup.forEach(s=>y(()=>{X(s),s.remove()})),delete e._x_lookup,delete e._x_lastRenderedEl})}));function Uo(e){return t=>{Object.entries(t).forEach(([r,n])=>{e[r]=n})}}function Ko(e,t,r,n){r(i=>{Jo(i)&&(i=Array.from({length:i},(l,d)=>d+1)),i==null&&(i=[]),i instanceof Set&&(i=Array.from(i)),i instanceof Map&&(i=Array.from(i));let o=e._x_lookup,a=new Map;e._x_lookup=a;let s=Zo(i),c=Object.entries(i).map(([l,d])=>{s||(l=parseInt(l));let f=zo(t,d,l,i),p;return n(g=>{typeof g=="object"&&L("x-for key cannot be an object, it must be a string or an integer",e),o.has(g)&&(a.set(g,o.get(g)),o.delete(g)),p=g},{scope:{index:l,...f}}),[p,f]});y(()=>{o.forEach(f=>{X(f),f.remove()});let l=new Set,d=e;c.forEach(([f,p])=>{if(a.has(f)){let u=a.get(f);u._x_refreshXForScope(p),d.nextElementSibling!==u&&(d.nextElementSibling&&u.replaceWith(d.nextElementSibling),d.after(u)),d=u,u._x_currentIfEl&&(u.nextElementSibling!==u._x_currentIfEl&&d.after(u._x_currentIfEl),d=u._x_currentIfEl);return}e.content.children.length>1&&L("x-for templates require a single root element, additional elements will be ignored.",e);let g=document.importNode(e.content,!0).firstElementChild,_=oe(p);we(g,_,e),g._x_refreshXForScope=Uo(_),a.set(f,g),l.add(g),d.after(g),d=g}),l.forEach(f=>I(f)),d!==e?e._x_lastRenderedEl=d:delete e._x_lastRenderedEl})})}function Vo(e){let t=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,r=/^\s*\(|\)\s*$/g,n=/([\s\S]*?)\b(?:in|of)\b([\s\S]*)/,i=e.match(n);if(!i)return;let o={};o.items=i[2].trim();let a=i[1].replace(r,"").trim(),s=a.match(t);return s?(o.item=a.replace(t,"").trim(),o.index=s[1].trim(),s[2]&&(o.collection=s[2].trim())):o.item=a,o}function zo(e,t,r,n){let i={};return/^\[.*\]$/.test(e.item)&&Array.isArray(t)?e.item.replace("[","").replace("]","").split(",").map(a=>a.trim()).forEach((a,s)=>{i[a]=t[s]}):/^\{.*\}$/.test(e.item)&&!Array.isArray(t)&&typeof t=="object"?e.item.replace("{","").replace("}","").split(",").map(a=>a.trim()).forEach(a=>{i[a]=t[a]}):i[e.item]=t,e.index&&(i[e.index]=r),e.collection&&(i[e.collection]=n),i}function Jo(e){return typeof e!="object"&&!isNaN(e)}function Zo(e){return typeof e=="object"&&!Array.isArray(e)}function vi(){}vi.inline=(e,{expression:t},{cleanup:r})=>{let n=He(e);n&&(n._x_refs||(n._x_refs={}),n._x_refs[t]=e,r(()=>delete n._x_refs[t]))};S("ref",vi);S("if",P((e,{expression:t},{effect:r,cleanup:n})=>{e.tagName.toLowerCase()!=="template"&&L("x-if can only be used on a <template> tag",e);let i=x(e,t),o=()=>{if(e._x_currentIfEl)return e._x_currentIfEl;let s=e.content.cloneNode(!0).firstElementChild;return we(s,{},e),y(()=>{e.after(s),I(s)}),e._x_currentIfEl=s,e._x_lastRenderedEl=s,e._x_undoIf=()=>{y(()=>{X(s),s.remove()}),delete e._x_currentIfEl,delete e._x_lastRenderedEl},s},a=()=>{e._x_undoIf&&(e._x_undoIf(),delete e._x_undoIf)};r(()=>i(s=>{s?o():a()}),{priority:"structural"}),n(()=>e._x_undoIf&&e._x_undoIf())}));S("id",(e,{expression:t},{evaluate:r})=>{r(t).forEach(i=>Oo(e,i))});Ce((e,t)=>{e._x_ids&&(t._x_ids=e._x_ids)});It(Ar("@",Er(K("on:"))));S("on",P((e,{value:t,modifiers:r,expression:n},{cleanup:i})=>{let o=n?x(e,n):()=>{};e.tagName.toLowerCase()==="template"&&(e._x_forwardEvents||(e._x_forwardEvents=[]),e._x_forwardEvents.includes(t)||e._x_forwardEvents.push(t));let a=re(e,t,r,s=>{o(()=>{},{scope:{$event:s},params:[s]})});i(()=>a())}));qe("Collapse","collapse","collapse");qe("Intersect","intersect","intersect");qe("Focus","trap","focus");qe("Mask","mask","mask");function qe(e,t,r){S(t,n=>L(`You can't use [x-${t}] without first installing the "${e}" plugin here: https://alpinejs.dev/plugins/${r}`,n))}se.setEvaluator(Ji);se.setRawEvaluator(en);se.setReactivityEngine({reactive:Ht,effect:(e,t={})=>{let r;return r=ao(e,{scheduler:()=>{r&&(t.scheduler?t.scheduler(r):r())}}),r},release:so,raw:m});var Yo=se,yi=Yo;/*! Bundled license information:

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
*/const Qo="Fictitious Persons & Entities Disclaimer: All narrative characters (including Zoë Wren Brooks, Jordan Fuller, and Daniel Brooks), bands (including The Stardust Engine), biographies, universities (including Commonwealth Polytechnic Institute / CPI, Virginia Dominion University / VDU, The Forgers, and The Crucible), corporations (including Vectron Energy Corp., OmniCorp, Apex Records, Prairie Coachworks, and Sainte-Claire), transit agencies (BRT and CVTA), in-universe legal filings, and events across RaggieSoft creative works are works of fiction. In real life, RaggieSoft, RaggieSoft Studio, RaggieSoft Media, Engine Room Records, Ocean View Archives, and RaggieSoft Story Crossroads are unincorporated personal creative and software imprints of Michael P. Ragsdale (not registered corporations or LLCs).";function Xo(){return`
    <aside class="card" aria-label="RaggieSoft Studio v1.0.0 GA Release Dispatch" style="margin-bottom: 1.5rem; border: 2px solid var(--primary);">
      <div>
        <span class="status-pill">General Availability Launch • December 2, 2026</span>
        <h2 style="margin: 0.35rem 0 0.45rem; font-size: 1.25rem;">RaggieSoft Installer Studio <code>v1.0.0 GA</code> &amp; Studio Suite <code>v1.0.0</code> Now Live</h2>
        <p style="margin-bottom: 0.7rem;">
          Shipping today across Windows 11 <code>x64</code> &amp; <code>ARM64</code>: built-in zero-sidecar C++20 MCP servers
          (<code>instbuild --mcp</code>, <code>rshbuild --mcp</code>, <code>rssbuild --mcp</code>, <code>rspub --mcp</code>),
          formal ISO 14977 EBNF &amp; Draft 2020-12 JSON Schemas (<code>raggiesoftstudio.com/schemas/v1/</code>), 6 <code>RSG001</code>-guarded
          Clean-Room Importers, Zero-DLL <code>winsqlite3.dll</code> / <code>odbc32.dll</code> <code>sql.*</code> &amp; <code>[SqlScript.*]</code>,
          Win32 Touch/Trackpad swipe, 15 Microsoft runtime presets, and Dual-Layer Azure Artifact Signing.
        </p>
      </div>
      <div class="btn-row">
        <a class="btn btn-primary" href="https://raggiesoftstudio.com/press">Press Release &amp; Guided Tour &rarr;</a>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/download">Download Community Edition (v1.0.0 GA)</a>
        <a class="btn btn-outline" href="/agents.json">Inspect /agents.json</a>
        <a class="btn btn-outline" href="/ai-skills">Formal Grammars &amp; Skills</a>
      </div>
    </aside>

    <section class="hero" aria-labelledby="dev-hero">
      <span class="eyebrow">The Code Behind RaggieSoft's Projects • 100% Open Source (MIT Code • CC BY-SA 4.0 Creative)</span>
      <h1 id="dev-hero">raggiesoft.dev — The Open-Source Code Behind RaggieSoft's Projects</h1>
      <p class="lead">
        Every RaggieSoft software engine, compiler, desktop workstation, and web framework is <strong>100% open source under the
        MIT License</strong>, paired with <strong>CC BY-SA 4.0</strong> across our novels, music, and worldbuilding. Each language
        and engineering stack gets its own dedicated <strong><code>&lt;project&gt;.raggiesoft.dev</code></strong> portal—starting with
        <strong><a href="https://raggiescript.raggiesoft.dev"><code>raggiescript.raggiesoft.dev</code></a></strong> and
        <strong><a href="https://finsharp.raggiesoft.dev"><code>finsharp.raggiesoft.dev</code></a></strong> (both dogfooded &amp;
        compiled by <strong>RaggieSoft Help Studio v0.8.0</strong>!).
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="https://raggiescript.raggiesoft.dev">RaggieScript Docs (raggiescript.raggiesoft.dev) &rarr;</a>
        <a class="btn btn-outline" href="https://finsharp.raggiesoft.dev">Fin# Docs (finsharp.raggiesoft.dev) &rarr;</a>
        <a class="btn btn-outline" href="/labs">RaggieSoft Labs</a>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com">RaggieSoft Studio (v1.0.0 GA)</a>
        <a class="btn btn-outline" href="https://github.com/raggiesoft">GitHub (@raggiesoft)</a>
      </div>
    </section>

    <section aria-labelledby="subdomains-heading" style="margin-bottom: 2rem;">
      <span class="eyebrow">Dogfooded Standalone RaggieSoft Reference Portals • Compiled by Help Studio v0.8.0 (rshbuild.exe)</span>
      <h2 id="subdomains-heading" style="margin-top: 0.25rem;">Live <code>*.raggiesoft.dev</code> Language &amp; API Portals</h2>
      <div class="lab-grid-2x2">
        <article class="card" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">Canonical Language Reference • 17 Chapters • 280+ Indexed Calls, Zero-DLL sql.*, StoreScript &amp; .NET SDK</span>
            <h3><a href="https://raggiescript.raggiesoft.dev">raggiescript.raggiesoft.dev</a> — RaggieScript v1.3 (<code>.rssc</code>)</h3>
            <p>
              Complete three-column <strong>RaggieSoft Reference Portal</strong> documenting all <strong>32 built-in namespaces</strong>,
              <code>defer</code> LIFO cleanup, <code>?.</code> optional chaining, built-in <code>raggiescript.exe test</code> runner,
              Zero-DLL <code>sql.*</code> (<code>System32\\winsqlite3.dll</code> &amp; <code>System32\\odbc32.dll</code>),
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
        <button type="button" class="btn" :class="filter === 'all' ? 'btn-primary' : 'btn-outline'" @click="filter = 'all'">All Efforts (8)</button>
        <button type="button" class="btn" :class="filter === 'compilers' ? 'btn-primary' : 'btn-outline'" @click="filter = 'compilers'">Compilers &amp; Labs (Fin# / RaggieScript)</button>
        <button type="button" class="btn" :class="filter === 'desktop' ? 'btn-primary' : 'btn-outline'" @click="filter = 'desktop'">RaggieSoft Studio &amp; Native Apps</button>
        <button type="button" class="btn" :class="filter === 'web' ? 'btn-primary' : 'btn-outline'" @click="filter = 'web'">Web Frameworks &amp; DevOps</button>
      </div>

      <div class="card-grid">
        <article class="card" x-show="filter === 'all' || filter === 'desktop' || filter === 'compilers'" style="border: 2px solid var(--primary);">
          <div>
            <span class="eyebrow">Flagship • Static /MT Win32 C++20 • x64 &amp; ARM64</span>
            <h3>RaggieSoft Installer Studio &amp; Studio Suite (v1.0.0 GA Shipping • Archive v0.5.0&ndash;v1.0.0)</h3>
            <p>
              Zero-dependency AI-First Windows packaging &amp; servicing suite: <strong>Local JSON-RPC 2.0 MCP Server (<code>instbuild --mcp</code>)</strong>,
              <strong>6 Clean-Room Importers</strong> (<code>RSG001</code>-guarded <code>.msi</code>/<code>.msm</code>, <code>.slnx</code>/<code>.csproj</code>/<code>.vcxproj</code>,
              VB6 <code>.vbp</code> Reg-Free COM, &amp; open-source <code>.iss</code>/<code>.nsi</code>/<code>.wxs</code>),
              <strong>Zero-DLL SQLite/ODBC SQL Engine</strong> (<code>sql.*</code> &amp; <code>[SqlScript.*]</code>),
              <strong>Win32 Touch/Trackpad Swipe</strong>, <strong>15 Microsoft Runtime Presets (<code>VcRedist2026</code>, <code>.NET 8&ndash;11</code>)</strong>,
              <code>--emit-winget</code>, <code>DialogSampler.exe</code>, <strong>RaggieScript MSI</strong> (<code>RsscMsiCa.dll</code>),
              Unified Suites, Verified Add-Ons, <code>RsPatch.exe</code>, DRY <code>RsUpdate.exe</code>, &amp; offline <code>.rswlic</code> licensing.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://raggiesoftstudio.com/download">Suite Download Center (v1.0.0 GA) &rarr;</a>
            <a class="btn btn-outline" href="https://raggiesoftstudio.com/download/previous-versions">Previous Versions</a>
            <a class="btn btn-outline" href="https://raggiesoftstudio.com/installer-studio">Installer Hub</a>
            <a class="btn btn-outline" href="https://github.com/raggiesoft/installer-studio">GitHub</a>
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
            <h3>RaggieScript v1.3 (.rssc) — 32-Namespace VM, Zero-DLL sql.*, StoreScript &amp; Wizard UI</h3>
            <p>
              Gradually typed curly-brace scripting &amp; declarative UI language (<code>struct</code>, <code>enum</code>,
              <code>match</code>, <code>=&gt;</code> closures, <code>defer</code>, <code>?.</code>, <code>raggiescript.exe test</code>,
              <code>RSW701</code>&ndash;<code>RSW715</code> static diagnostics, <code>RSWBC2</code> SHA-256 bytecode, Zero-DLL
              <code>sql.*</code>, Reg-Free COM, <code>StoreScript</code> save-trainer sandbox, <code>Story Crossroads</code>,
              <code>.NET</code> <code>RaggieScript.Core</code>, &amp; zero-<code>eval()</code> <code>ES2022</code>).
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://raggiescript.raggiesoft.dev">Full Docs (raggiescript.raggiesoft.dev) &rarr;</a>
            <a class="btn btn-outline" href="https://raggiesoftstudio.com/raggiescript">Playground</a>
            <a class="btn btn-outline" href="/raggiescript/llms-raggiescript.txt">llms-raggiescript.txt</a>
          </div>
        </article>

        <article class="card" x-show="filter === 'all' || filter === 'desktop'">
          <div>
            <span class="eyebrow">RaggieSoft Studio Suite • Community, Essentials, Developer &amp; Architect</span>
            <h3>RaggieSoft Studio Showcase, Help, Publishing, Compliance &amp; Training</h3>
            <p>
              Alongside Installer Studio v1.0.0 GA: <strong>Showcase Studio v0.6.0</strong> (static <code>/MT</code> C++20 1990s <code>.BMP</code>,
              Windows 11 Fluent Mica, <code>rssbuild --mcp</code> &amp; <code>_support\\</code> canvas installers),
              <strong>Help Studio v0.8.0</strong> (static <code>/MT</code> C++20 9-view IDE, <code>rshbuild --mcp</code>, <code>use help;</code> <code>RaggieScript</code>, federated search &amp; <code>.CHM</code>/<code>.HLP</code> decompilers),
              <strong>Publishing Studio v1.0.1</strong> (100% Free MIT static <code>/MT</code> C++20 Digital Press IDE, <code>rspub --mcp</code>, Story Crossroads &amp; BYO-Authenticode Add-Ons),
              <strong>Accessibility Studio v1.0.1</strong> (.NET 11 + Monaco + SARIF CLI), and
              <strong>Training Studio v0.7.1</strong> (<code>&lt;50 KB</code> proxy-proof SCORM 1.2/2004, xAPI &amp; cmi5).
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://raggiesoftstudio.com/showcase-studio">Showcase Studio</a>
            <a class="btn btn-outline" href="https://raggiesoftstudio.com/editions">Suite Editions Matrix</a>
          </div>
        </article>

        <article class="card" x-show="filter === 'all' || filter === 'desktop'">
          <div>
            <span class="eyebrow">.NET 11 WPF &amp; Multiplatform SwiftUI</span>
            <h3>Offline-First Companion Apps &amp; Launcher</h3>
            <p>
              Cross-platform Windows 11 and Apple (macOS, iOS, iPadOS SwiftUI) consumer apps (<em>Launcher</em>, <em>Book Reader</em>,
              <em>The Listening Room</em>, <em>Backstage</em>, and <em>StoreTrainer</em>) engineered to run 100% offline from first boot.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-outline" href="https://launcher.raggiesoft.com">RaggieSoft Launcher</a>
            <a class="btn btn-outline" href="https://storetrainer.raggiesoft.com">StoreTrainer 2.0</a>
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
  `}function ea(){return`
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
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/installer-studio/screenshots#v060-lab-previews">v1.0.0 GA Win32 Captures &amp; Stages &rarr;</a>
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
            <span class="status-pill">Lab Track 02 • Shipped in RaggieScript v1.3 &amp; Installer Studio v1.0.0 GA</span>
            <h3>RaggieScript (<code>.rssc</code>), Zero-DLL <code>sql.*</code>, <code>RsscMsiCa.dll</code> &amp; <code>msiprism.exe</code></h3>
            <p>
              Static <code>/MT</code> C++20 compiler &amp; 32-namespace VM enforcing <code>RSW701</code>&ndash;<code>RSW715</code>
              phase &amp; capability isolation (powering zero-upfront-prompt <code>Uac.Deferred</code> elevation, OS-resident
              <code>winsqlite3.dll</code> / <code>odbc32.dll</code> <code>sql.*</code>, hybrid <strong>RaggieScript MSI</strong>
              <code>RsscMsiCa.dll</code> Custom Actions, <code>StoreScript</code>, &amp; <code>Story Crossroads</code>), direct
              relational <code>msi.*</code> SQL surgery, standalone read/write <strong>RaggieSoft MSI Prism v1.0.0</strong>, and two-way <code>.NET</code> Host SDK.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://raggiesoftstudio.com/raggiescript">Try 7-Profile Playground &amp; Stdlib &rarr;</a>
            <a class="btn btn-outline" href="https://raggiescript.raggiesoft.dev">Full Reference Portal</a>
          </div>
        </article>

        <article class="card">
          <div>
            <span class="status-pill">Lab Track 03 • Shipped in Showcase Studio v0.6.0 (x64 &amp; ARM64)</span>
            <h3>Bespoke Full-Canvas Self-Extracting Installers (<code>_support\\</code>) &amp; <code>rssbuild --mcp</code></h3>
            <p>
              Static <code>/MT</code> C++20 runtime (<code>ShowcaseStub.exe</code>) &amp; compiler (<code>rssbuild.exe --mcp</code>)
              marrying 1990s painted <code>.BMP</code> &amp; Windows 11 <code>FluentMica</code> canvases (rect + polygon hotspots,
              Media Foundation + <code>.vtt</code> audio) with embedded <code>_support\\</code> staging, <code>RaggieScript</code>
              <code>RSWBC2</code>, selectable/deferred UAC, and <code>.rsw-rollback.jnl</code> undo journals.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-outline" href="https://raggiesoftstudio.com/showcase-studio">Explore Showcase Studio &rarr;</a>
          </div>
        </article>

        <article class="card">
          <div>
            <span class="status-pill">Lab Track 04 • Shipped in Installer Studio v1.0.0 GA</span>
            <h3>Zero-Sidecar C++20 MCP Servers (<code>--mcp</code>), Clean-Room Importers, Suites &amp; <code>DialogSampler.exe</code></h3>
            <p>
              Combines <code>v1.0.0 GA</code>'s local JSON-RPC 2.0 <code>stdio</code> MCP server, 6 <code>RSG001</code>-guarded
              Clean-Room Importers, Win32 Touch/Trackpad swipe, <strong>Interactive Dialog Sampler</strong> (all 11 Wizard Styles
              &times; 7 personas), <strong>Multi-Step Suite Wizard &amp; Maintenance Hub</strong>, and <strong>Read-Only Verified
              Add-On Installers</strong> with <code>RsPatch.exe</code> <code>msdelta.dll</code> deltas and DRY <code>RsUpdate.exe</code>!
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-outline" href="https://raggiesoftstudio.com/download">Suite Download Center (v1.0.0 GA) &rarr;</a>
          </div>
        </article>
      </div>
    </section>
  `}function ta(){return`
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
              permanent <code>Community == 100% Architect</code> rule.
            </p>
          </div>
        </article>
      </div>
    </section>
  `}function ra(){return`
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
            <th scope="row"><code>raggiesoft/installer-studio</code> (<code>v1.0.0 GA</code>)</th>
            <td>Native Win32 C++20 (<code>/MT</code>)</td>
            <td>Visual IDE (<code>InstallerStudio.exe</code>), <code>instbuild.exe --mcp</code> (10 tools / 4 resources), 6 <code>RSG001</code> Clean-Room Importers, Zero-DLL <code>winsqlite3.dll</code> / <code>odbc32.dll</code> <code>sql.*</code> &amp; <code>[SqlScript.*]</code>, Win32 Touch/Trackpad swipe, 15 Microsoft runtime presets, <code>DialogSampler.exe</code>, 11-style <code>SetupWizard.exe</code>, <code>RaggieScript MSI</code> (<code>RsscMsiCa.dll</code>), Workload Suites, Add-Ons, <code>RsPatch.exe</code>, &amp; <code>msiprism.exe</code>.</td>
            <td><a href="https://github.com/raggiesoft/installer-studio">GitHub</a> &bull; <a href="https://raggiesoftstudio.com/installer-studio">Portal</a></td>
          </tr>
          <tr>
            <th scope="row"><code>raggiesoft/accessibility-studio</code></th>
            <td>C# / .NET 11 WinForms + Monaco</td>
            <td>Workstation WCAG 2.2 AA &amp; Section 508 IDE, Guided Fix diffs, live contrast/reflow emulator, &amp; SARIF 2.1.0 CLI.</td>
            <td><a href="https://github.com/raggiesoft/accessibility-studio">GitHub</a> &bull; <a href="https://raggiesoftstudio.com/accessibility-studio">Portal</a></td>
          </tr>
          <tr>
            <th scope="row">RaggieSoft Training, Help, Publishing, Document, Localization, Launcher &amp; Showcase Studio</th>
            <td>Win32 C++20 &amp; .NET 11</td>
            <td>Bandwidth-proof <code>&lt;50 KB</code> SCORM 1.2/2004/xAPI/cmi5 + <code>.pptx</code> import (<code>rstbuild v0.7.1</code>), <code>.CHM</code>/<code>.HLP</code> rescue, <code>rshbuild --mcp</code> &amp; 3-column Reference Portals (<code>Help Studio v0.8.0</code>), Free MIT Digital Press &amp; Story Crossroads (<code>Publishing Studio v1.0.1</code>), &amp; <code>_support\\</code> canvas installers (<code>Showcase v0.6.0</code>).</td>
            <td><a href="https://raggiesoftstudio.com">Studio Suite</a> &bull; <a href="https://raggiesoftstudio.com/editions">Editions</a></td>
          </tr>
          <tr>
            <th scope="row">RaggieSoft Labs: <code>Fin#</code> &amp; <code>RaggieScript</code></th>
            <td>C# / .NET 11 &amp; Win32 C++20 VM</td>
            <td>Experimental linear-type double-entry financial compiler (<code>finsc</code>) + unified 32-namespace <code>RSWBC2</code> Studio scripting VM (<code>.rssc</code>, incl. Zero-DLL <code>sql.*</code>).</td>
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
            <td>Static /MT Win32 C++20 + StoreScript + Classic VB6 SP6</td>
            <td>Multi-generation PC game &amp; companion trainer organizer (<code>.stfx</code> profiles, embedded <code>use storescript;</code> save patcher, &amp; Win95 VB6 Retro Edition).</td>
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
  `}function ia(){return`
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
        <a class="btn btn-outline" href="/agents.json">Open /agents.json</a>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/schemas/v1/rsip.ebnf">Formal EBNF &amp; JSON Schemas</a>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/llms.txt">Studio Suite /llms.txt</a>
        <a class="btn btn-outline" href="/labs/finsharp/llms-finsharp.txt">Fin# Compiler Spec</a>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/installer-studio/SKILL.md">Installer SKILL.md</a>
      </div>
    </section>

    <section aria-labelledby="skill-table-heading">
      <h2 id="skill-table-heading">Direct Endpoints for Antigravity, Cursor, Claude Code &amp; Gemini CLI</h2>
      <div class="table-wrap">
        <table>
          <caption>Published RaggieSoft AI Specifications, Formal Grammars, MCP Servers &amp; Agent Skills</caption>
          <thead>
            <tr>
              <th scope="col">Specification / Skill</th>
              <th scope="col">Canonical URL</th>
              <th scope="col">Agent Capability Unlocked</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Domain AI Capability &amp; MCP Map (<code>agents.json</code>)</th>
              <td><a href="/agents.json">https://raggiesoft.dev/agents.json</a> &bull; <a href="https://raggiesoftstudio.com/agents.json">raggiesoftstudio.com/agents.json</a></td>
              <td>Maps all local <code>--mcp</code> JSON-RPC 2.0 <code>stdio</code> servers, formal EBNF grammars, Draft 2020-12 JSON Schemas, and <code>RSG001</code> Clean-Room guardrails in one request.</td>
            </tr>
            <tr>
              <th scope="row">Umbrella Engineering &amp; Labs Index (<code>llms.txt</code>)</th>
              <td><a href="/llms.txt">https://raggiesoft.dev/llms.txt</a></td>
              <td>Maps all RaggieSoft open-source repositories, Studio tools, RaggieScript, and Labs in one compact token budget.</td>
            </tr>
            <tr>
              <th scope="row">RaggieSoft Studio Suite Index</th>
              <td><a href="https://raggiesoftstudio.com/llms.txt">https://raggiesoftstudio.com/llms.txt</a></td>
              <td>Indexes all Studio tools, 4-tier <code>Community == Architect</code> licensing, formal schemas, and VPAT 2.5 links.</td>
            </tr>
            <tr>
              <th scope="row">Installer Studio v1.0.0 GA (<code>--mcp</code> / <code>rsip.ebnf</code> / <code>SKILL.md</code>)</th>
              <td>
                <a href="https://raggiesoftstudio.com/installer-studio/llms-full.txt">llms-full.txt</a> &bull;
                <a href="https://raggiesoftstudio.com/schemas/v1/rsip.ebnf">rsip.ebnf</a> &bull;
                <a href="https://raggiesoftstudio.com/installer-studio/SKILL.md">SKILL.md</a>
              </td>
              <td>Local <code>instbuild --mcp</code> server, <code>--init-ai</code>, <code>--format=sarif</code>, comment-preserving <code>--fix</code>, 6 <code>RSG001</code>-guarded Clean-Room Importers, Zero-DLL <code>sql.*</code>, &amp; <code>--emit-winget</code>.</td>
            </tr>
            <tr>
              <th scope="row">Help Studio v0.8.0 (<code>--mcp</code> / <code>rshp.ebnf</code> / <code>SKILL.md</code>)</th>
              <td>
                <a href="https://raggiesoftstudio.com/help-studio/llms-full.txt">llms-full.txt</a> &bull;
                <a href="https://raggiesoftstudio.com/schemas/v1/rshp.ebnf">rshp.ebnf</a> &bull;
                <a href="https://raggiesoftstudio.com/help-studio/SKILL.md">SKILL.md</a>
              </td>
              <td>Local <code>rshbuild --mcp</code> server, decompile raw <code>.chm</code> (<code>ITSF/LZX</code>) and WinHelp <code>.hlp</code>/<code>.cnt</code> archives, and compile C++20 <code>F1</code> viewers, SDKs, 3-column RaggieSoft Reference Portals, &amp; VPAT 2.5.</td>
            </tr>
            <tr>
              <th scope="row">Showcase Studio v0.6.0 (<code>--mcp</code> / <code>rssp.ebnf</code> / <code>SKILL.md</code>)</th>
              <td>
                <a href="https://raggiesoftstudio.com/showcase-studio/llms-full.txt">llms-full.txt</a> &bull;
                <a href="https://raggiesoftstudio.com/schemas/v1/rssp.ebnf">rssp.ebnf</a> &bull;
                <a href="https://raggiesoftstudio.com/showcase-studio/SKILL.md">SKILL.md</a>
              </td>
              <td>Local <code>rssbuild --mcp</code> server, validate WCAG 2.2 AA (<code>RSS010</code>&ndash;<code>RSS095</code>), and compile zero-dependency static <code>/MT</code> C++20 1990s <code>.BMP</code>, <code>FluentMica</code>, Kiosk, &amp; Bespoke <code>_support\\</code> installers.</td>
            </tr>
            <tr>
              <th scope="row">Publishing Studio v1.0.1 (<code>--mcp</code> / <code>rspub.ebnf</code> / <code>SKILL.md</code>)</th>
              <td>
                <a href="https://raggiesoftstudio.com/publishing-studio/llms-full.txt">llms-full.txt</a> &bull;
                <a href="https://raggiesoftstudio.com/schemas/v1/rspub.ebnf">rspub.ebnf</a> &bull;
                <a href="https://raggiesoftstudio.com/publishing-studio/SKILL.md">SKILL.md</a>
              </td>
              <td>Local <code>rspub --mcp</code> server, import <code>.epub</code>/<code>.docx</code>, audit Story Crossroads branch graphs, &amp; compile BYO-Authenticode (<code>RSP040</code>) Book Reader Add-On installers.</td>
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
              <th scope="row">RaggieScript v1.3 Language &amp; Multi-Target SDK (<code>.rssc</code>)</th>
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
              <td><a href="https://raggiesoftstudio.com/accessibility-studio/docs">raggiesoftstudio.com/accessibility-studio/docs</a></td>
              <td>Integrates headless WCAG 2.2 AA &amp; Section 508 DOM/source audits into agent-driven CI/CD remediation loops.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `}function na(){return`
    <section class="hero" aria-labelledby="notes-title">
      <span class="eyebrow">Engineering Dispatches &amp; Systems Architecture</span>
      <h1 id="notes-title">Developer Notes &amp; Architecture Log</h1>
      <p class="lead">
        Deep-dive notes from engineering linear-type financial compilers, capability-gated C++20 bytecode VMs,
        monotonic Dual-Bar Suite installers, and 100% offline-ready accessible applications.
      </p>
    </section>

    <div class="card-grid">
      <article class="card" style="border: 2px solid var(--primary);">
        <div>
          <span class="eyebrow">General Availability Launch • December 2, 2026</span>
          <h3>Shipping RaggieSoft Installer Studio v1.0.0 GA: 28 Years from VB6 to AI-First C++20 Packaging</h3>
          <p>
            From the 1998 Visual Basic 6.0 Package &amp; Deployment Wizard to Dual-Layer Azure Artifact Signed static <code>/MT</code>
            Win32 C++20 across <code>x64</code> &amp; <code>ARM64</code>: why <code>v1.0.0 GA</code> pairs local JSON-RPC 2.0
            <code>--mcp</code> servers, formal EBNF/JSON Schemas, 6 Clean-Room Importers, Zero-DLL SQLite/ODBC SQL, and zero-camera
            Win32 Touch/Trackpad swipe with permanent <code>Community == 100% Architect</code> parity.
          </p>
        </div>
        <a class="btn btn-primary" href="https://raggiesoftstudio.com/installer-studio/changelog">Read v1.0.0 GA Release Notes &rarr;</a>
      </article>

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
          <span class="eyebrow">AI-First Packaging &amp; Clean-Room Engine • Shipped in v1.0.0 GA</span>
          <h3>Local MCP Stdio Servers (--mcp), Clean-Room Importers &amp; Zero-DLL SQLite/ODBC</h3>
          <p>
            How static <code>/MT</code> C++20 CLIs (<code>instbuild.exe --mcp</code>, <code>rshbuild.exe --mcp</code>,
            <code>rssbuild.exe --mcp</code>, <code>rspub.exe --mcp</code>) expose deterministic JSON-RPC 2.0 tools, OASIS SARIF 2.1.0,
            6 <code>RSG001</code>-guarded Clean-Room importers, and OS-resident <code>winsqlite3.dll</code> / <code>odbc32.dll</code> SQL migrations.
          </p>
        </div>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/download">Download Studio Suite v1.0.0 GA</a>
      </article>

      <article class="card">
        <div>
          <span class="eyebrow">Zero-Telemetry Cryptography • Shipped in v0.8.0</span>
          <h3>Offline .rswlic Edition Licensing Without Activation Servers</h3>
          <p>
            How <code>RswLicensing.hpp</code> verifies NIST P-256 ECDSA <code>.rswlic</code> certificates in <code>&lt;0.2ms</code>
            via stock Windows <code>System32\bcrypt.dll</code> across <code>%LOCALAPPDATA%</code>, <code>%PROGRAMDATA%</code>, and
            <code>RSW_LICENSE_KEY</code> CI secrets—automatically presenting <strong>Community Edition</strong> when no license file is present.
          </p>
        </div>
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/installer-studio/editions">Read .rswlic Licensing Architecture</a>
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
        <a class="btn btn-outline" href="https://raggiesoftstudio.com/installer-studio/docs">Read .rsip Specification</a>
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
  `}const nr=[{path:"/",navLabel:"Engineering Hub",seoTitle:"raggiesoft.dev — Open-Source Compilers, Studio & Labs",seoDescription:"Official RaggieSoft engineering portal: 8-tool RaggieSoft Studio, RaggieScript (.rssc), Fin# linear-type compiler lab, Stardust CMS, and llms.txt skills.",renderBody:Xo},{path:"/labs",navLabel:"Labs",seoTitle:"RaggieSoft Labs — Fin#, RaggieScript & Compiler R&D",seoDescription:"Experimental R&D incubator at RaggieSoft: Fin# (Financial Sharp) linear-type double-entry compiler, RaggieScript bytecode VM, and _support\\ packagers.",renderBody:ea},{path:"/labs/finsharp",navLabel:"Fin# Lab",seoTitle:"Fin# (Financial Sharp) — Linear-Type Accounting Compiler",seoDescription:"Explore Fin# (FinSharp): RaggieSoft Labs linear-type .NET/Roslyn financial language catching unbalanced double-entry ledgers at compile time (FIN0001).",renderBody:ta},{path:"/repositories",navLabel:"GitHub Repos",seoTitle:"Open-Source GitHub Repositories | raggiesoft.dev",seoDescription:"Browse MIT-licensed RaggieSoft repositories on GitHub: 8-tool RaggieSoft Studio, Installer Studio (C++20), Accessibility Studio, and Fin# compiler R&D.",renderBody:ra},{path:"/ai-skills",navLabel:"llms.txt & AI Skills",seoTitle:"AI Agent Skills, llms.txt & SKILL.md | raggiesoft.dev",seoDescription:"Machine-readable llms.txt, llms-full.txt, and SKILL.md endpoints for RaggieSoft Studio, RaggieScript, Training Studio, and Fin# compiler specifications.",renderBody:ia},{path:"/notes",navLabel:"Dev Notes",seoTitle:"Systems Architecture & Developer Notes | raggiesoft.dev",seoDescription:"Engineering dispatches on Fin# linear-type compilers, RaggieScript bytecode VMs, monotonic Dual-Bar Suite progress, and Win32 C++20 MSI packaging.",renderBody:na}];function oa(e){const t=nr.find(a=>a.path===e),r=nr.map(a=>{const s=a.path===e?' aria-current="page"':"";return`<li><a class="nav-link" href="${a.path}"${s}>${a.navLabel}</a></li>`}).join(""),n=t?t.renderBody():`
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
        <a class="brand-link" href="/">
          <span class="brand-title">raggiesoft.dev</span>
          <span class="brand-sub">Open-Source Engineering • Compilers • Studio • Labs</span>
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
      ${n}
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-links">
          <a href="/">Engineering Hub</a>
          <a href="https://raggiescript.raggiesoft.dev">raggiescript.raggiesoft.dev</a>
          <a href="https://finsharp.raggiesoft.dev">finsharp.raggiesoft.dev</a>
          <a href="/labs">RaggieSoft Labs</a>
          <a href="/labs/finsharp">Fin# (Financial Sharp) Lab</a>
          <a href="https://books.raggiesoft.com/aubrie">The Eleventh Child (/books/aubrie)</a>
          <a href="/repositories">GitHub Repositories</a>
          <a href="/ai-skills">llms.txt &amp; AI Skills</a>
          <a href="/notes">Dev Notes</a>
          <a href="/llms.txt">/llms.txt</a>
          <a href="/agents.json">/agents.json</a>
          <a href="https://raggiesoftstudio.com">RaggieSoft Studio (v1.0.0 GA)</a>
          <a href="https://raggiesoftstudio.com/editions">Studio Editions</a>
          <a href="https://raggiesoftstudio.com/raggiescript">RaggieScript Playground</a>
          <a href="https://raggiesoftstudio.com/download">Studio Download Center</a>
          <a href="https://raggiesoftstudio.com/installer-studio">Installer Studio (v1.0.0 GA)</a>
          <a href="https://raggiesoftstudio.com/accessibility-studio">Accessibility Studio (v1.0.1)</a>
          <a href="https://raggiesoft.com">RaggieSoft Consumer Hub</a>
          <a href="https://michaelpragsdale.com">Michael P. Ragsdale Portfolio</a>
          <a href="https://raggiesoft.com/about/privacy">Privacy Policy</a>
          <a href="https://raggiesoft.com/about/terms">Terms of Service</a>
          <a href="https://raggiesoft.com/about/ai-disclaimer">AI &amp; Creative Process | RaggieSoft Governance</a>
        </div>
        <p>
          Copyright &copy; 2026 Michael P. Ragsdale / RaggieSoft. All RaggieSoft code is open source under the <strong>MIT License</strong>; all creative and narrative works are licensed under <strong>CC BY-SA 4.0</strong>.
        </p>
        <p class="disclaimer-box">${Qo}</p>
      </div>
    </footer>
  `;function o(a){return a.replace(/<table\b([^>]*)>([\s\S]*?)<\/table>/gi,(s,c,l)=>{const d=[],f=l.match(/<thead\b[^>]*>([\s\S]*?)<\/thead>/i);if(f){const _=/<th\b[^>]*>([\s\S]*?)<\/th>/gi;let u;for(;(u=_.exec(f[1]))!==null;){const b=u[1].replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&bull;/g,"•").replace(/&ndash;/g,"–").replace(/&mdash;/g,"—").replace(/\s+/g," ").trim();d.push(b)}}let p=l.replace(/<thead\b([^>]*)>/gi,(_,u)=>/\brole=/i.test(u)?`<thead${u}>`:`<thead${u} role="rowgroup">`).replace(/<tbody\b([^>]*)>/gi,(_,u)=>/\brole=/i.test(u)?`<tbody${u}>`:`<tbody${u} role="rowgroup">`);p=p.replace(/<thead\b([^>]*)>([\s\S]*?)<\/thead>/gi,(_,u,b)=>{const v=b.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi,(F,N,Ge)=>{const Ue=/\brole=/i.test(N)?N:`${N} role="row"`,Ke=Ge.replace(/<th\b([^>]*)>/gi,(Wt,Ae)=>/\brole=/i.test(Ae)?`<th${Ae}>`:`<th${Ae} role="columnheader">`);return`<tr${Ue}>${Ke}</tr>`});return`<thead${u}>${v}</thead>`}),p=p.replace(/<tbody\b([^>]*)>([\s\S]*?)<\/tbody>/gi,(_,u,b)=>{const v=b.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi,(F,N,Ge)=>{const Ue=/\brole=/i.test(N)?N:`${N} role="row"`;let Ke=0;const Wt=Ge.replace(/<(th|td)\b([^>]*)>([\s\S]*?)<\/\1>/gi,(Ae,Si,ee,qt)=>{const _i=Ke++;if(Si.toLowerCase()==="th")return`<th${/\brole=/i.test(ee)?ee:`${ee} role="rowheader"`}>${qt}</th>`;let Ve=/\brole=/i.test(ee)?ee:`${ee} role="cell"`;const Gt=d[_i]||"";if(Gt&&!/\bdata-label=/i.test(Ve)){const Ut=Gt.replace(/"/g,"&quot;");Ve+=` data-label="${Ut}"`}return`<td${Ve}>${qt}</td>`});return`<tr${Ue}>${Wt}</tr>`});return`<tbody${u}>${v}</tbody>`});let g=c;return/\brole=/i.test(g)||(g+=' role="table"'),/\bclass="([^"]*)"/i.test(g)?g=g.replace(/\bclass="([^"]*)"/i,'class="$1 rs-mobile-cards"'):g+=' class="rs-mobile-cards"',`<table${g}>${p}</table>`})}return{html:o(i)}}const rt=document.getElementById("app");if(rt&&rt.innerHTML.includes("SSR_OUTLET")){const e=window.location.pathname.replace(/\/+$/,"")||"/";rt.innerHTML=oa(e).html}window.Alpine=yi;yi.start();
