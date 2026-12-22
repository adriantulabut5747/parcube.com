(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=Array.isArray,t=Array.prototype.indexOf,n=Array.prototype.includes,r=Array.from,i=Object.defineProperty,a=Object.getOwnPropertyDescriptor,o=Object.getOwnPropertyDescriptors,s=Object.prototype,c=Array.prototype,l=Object.getPrototypeOf,u=Object.isExtensible,d=Object.prototype.hasOwnProperty,f=()=>{};function p(e){return e()}function m(e){for(var t=0;t<e.length;t++)e[t]()}function h(){var e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}}function g(e,t){if(Array.isArray(e))return e;if(t===void 0)return Array.from(e);if(!(Symbol.iterator in Object(e))){let n=Math.min(t,e.length);return Array.from({length:n},(t,n)=>e[n])}let n=[];for(let r of e)if(n.push(r),n.length===t)break;return n}var _=2048,v=4096,y=8192,b=16384,x=32768,S=1<<25,C=65536,w=1<<19,T=1<<28,E=1<<21,D=1<<22,O=1<<23,ee=1<<26,k=Symbol(`$state`),A=Symbol(`component`),te=Symbol(`legacy props`),ne=Symbol(`attributes`),re=Symbol(`class`),ie=Symbol(`style`),ae=Symbol(`text`),oe=Symbol(`form reset`),se=!!globalThis.document?.contentType&&globalThis.document.contentType.includes(`xml`),ce={},le=Symbol(`uninitialized`);function ue(e){console.warn(`https://svelte.dev/e/hydration_mismatch`)}function de(e){console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`)}var j=!1;function fe(e){j=e}var pe=!1;function me(e){pe=e}var M;function he(e){if(e===null)throw ue(),ce;return M=e}function ge(){return he(wr(M))}function N(e){if(j){if(wr(M)!==null)throw ue(),ce;M=e}}function _e(e=1){if(j){for(var t=e,n=M;t--;)n=wr(n);M=n}}function ve(e=!0){for(var t=0,n=M;;){if(ai(n)===8){var r=fi(n)??``;if(r===`]`){if(t===0)return n;--t}else(r===`[`||r===`[!`||r.startsWith(`[?`)||r[0]===`[`&&!isNaN(Number(r.slice(1))))&&(t+=1)}var i=wr(n);e&&di(n),n=i}}function ye(e){if(!e||ai(e)!==8)throw ue(),ce;return fi(e)??``}function be(e){return e===this.v}function xe(e){return!function(e,t){return e==e?e!==t||typeof e==`object`&&!!e||typeof e==`function`:t==t}(e,this.v)}function Se(e){throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`)}function Ce(e){throw Error(`https://svelte.dev/e/invalid_bundler_config`)}function we(e){throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`)}var P=!1,Te=[];function Ee(){var e=Te;Te=[],m(e)}function et(e){if(Te.length===0&&!an){var t=Te;queueMicrotask(()=>{t===Te&&Ee()})}Te.push(e)}function F(){for(;Te.length>0;)Ee()}var tt=~(_|v);function I(e,t){e.f=e.f&tt|t}function nt(e){e.f&512||e.edges===null?I(e,0):I(e,v)}var rt=null;function it(e){rt=e}function at(e,t=!1,n){rt={p:rt,i:!1,c:null,e:null,s:e,x:null,r:io,l:P&&!t?{s:null,u:null,$:[]}:null}}function ot(e){var t=rt,n=t.e;if(n!==null){t.e=null;for(var r of n)Ei(r)}return e!==void 0&&(t.x=e),t.i=!0,rt=t.p,st(e)}function st(e={}){return i(e,A,{value:!0}),e}function ct(){return!P||rt!==null&&rt.l===null}var lt=null;function ut(e){for(;e.merged!==null;)e=e.merged;return e}function dt(e){var t=2|_;return io!==null&&(io.f|=w),{ctx:rt,deps:null,dv:null,edges:null,effects:null,equals:be,f:t,fn:e,reactions:null,mv:0,rv:0,v:le,wv:0,parent:io,ac:null}}function L(e){let t=dt(e);return so(t),t}function ft(e){let t=dt(e);return t.equals=xe,t}function pt(e){var t=e.effects;if(t!==null){e.effects=null;for(var n=0;n<t.length;n+=1)ua(t[n])}}function mt(e){var t=io,n=e.parent;if(!Ca&&n!==null&&e.v!==le&&n.f&24576)return console.warn(`https://svelte.dev/e/derived_inert`),nt(e),e.v;ao(n);try{return pt(e),ls(e)}finally{ao(t)}}function ht(e){var t=e;if(os(t)){var n=nn?.records,r=n?.get(t),i=r===void 0?null:is(t);if(r!==void 0&&ts(r.deps,r.dv,i)){if(as(i))return;n.delete(t),hs(t,r)}else mt(t)}}function gt(e){return e}function _t(e){if(e.effects!==null)for(let t of e.effects)t.teardown&&t.fn!==null&&xs(t)}var vt=null,yt=null,bt=null,xt=null,St=null;function Ct(e){St=e}function wt(e){var t=St={reverted_values:new Map(St?.reverted_values),derived_cache:null,parent:St};for(let[n,r]of e??[])t.reverted_values.set(n,r);return t}function Tt(e,t){for(var n=St;n!==null;n=n.parent){var r=n.reverted_values;if(t!==void 0){var i=r.get(e);if(i===void 0||i.v===en(e))continue;r.set(t,{v:t.v,wv:Eo(),e:!1,assigned:!1})}r.delete(e),n.derived_cache?.clear()}}var Et=null;function en(e){return(Et?.get(e)??e).v}var tn=null,nn=null,rn=null,an=!1,on=null,sn=null,cn=0,ln=0;function un(){return++ln}var dn=1,fn=null,pn=0,mn=[],hn=[],gn=class e{id=dn++;started=!1;linked=!0;prev=null;next=null;async_deriveds=null;current=new Map;previous=new Map;records=null;folded=[];#e=null;#t=null;#n=null;#r=[];#i=null;#a=null;#o=[];#s=null;#c=null;is_fork=!1;merged=null;merge_requests=null;constructor(){yt===null?vt=yt=this:(yt.next=this,this.prev=yt),yt=this}#l(){return!1}#u(e){if(this.#s?.has(e))return!0;if(this.#c?.has(e))return!1;if(e.f&268435456)return!0;for(var t=this.folded.length-1;t>=0;t--){var n=this.folded[t];if(n.#s?.has(e))return!0;if(n.#c?.has(e))return!1}return!1}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#u(t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){(this.#s??=new Set).add(e),this.#c?.delete(e)}unskip_effect(e){(this.#s?.delete(e)||!this.#c?.has(e)&&e.f&268435456)&&this.revalidate_branch(e),(this.#c??=new Set).add(e)}get has_skipped_branches(){return this.#s!==null&&this.#s.size>0}unskip_new_effect(e){(this.#c??=new Set).add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var n=t.f;!(n&24576)&&!this.#u(t)&&(!(n&131168)&&t.fn!==null&&this.schedule(t,v),this.revalidate_branch(t))}}#d(e){var t=[];for(let i of this.#o)if(!(i.f&24576||!(i.f&6144))){for(var n=i,r=!1;n.parent!==null;)if((n=n.parent).f&96){if(n.wv===e){r=!0;break}n.wv=e}r||t.push(n)}return this.#o=[],t}#f(){for(var e=this;e!==null;)e=e.#p()}#p(){if(bt=xt=this,this.#n!==null&&this.#r.length>0){for(let e of this.#r){var t=this.#n.get(e)??0;t<=1?this.#n.delete(e):this.#n.set(e,t-1)}this.#r.length=0}if(St?.derived_cache?.clear(),this.started=!0,fn=this.id,this.#a!==null){for(let[e,t]of this.#a)this.#x(e,t);this.#a.clear()}this.activate();var n=on=[],r=[],i=sn=[];for(pn+1;this.#o.length>0;){cn++>1e3&&(this.#C(),yn());var a=++pn,o=this.#d(a);mn.push(o),hn.push(a);try{for(let e=0;e<o.length;e++){var s=o[e];s.f&16384||this.#m(s,n,r,a)}}catch(e){let t=this.#l();if(t)this.#y(r),this.#y(n),this.#y(this.#o),this.#y(i);else{for(let e of this.#o)I(e,0);for(let e of i)I(e,0)}this.#o=[];for(let e of o)ar(e,0);throw t||this.discard(),e}finally{mn.pop(),hn.pop()}if(this.#o.length>0){for(let e of r)this.#o.push(e);for(let e of n)this.#o.push(e);r.length=0,n.length=0}}if(bt=null,i.length>0){var c=e.ensure();for(let e of i)e.f&6144&&c.schedule(e,v)}if(sn=on=null,this.merge_requests!==null&&this.merge_requests.size>0){let e=Array.from(this.merge_requests,ut).filter(e=>e!==this&&e.linked&&!e.is_fork).sort((e,t)=>e.id-t.id);if(this.merge_requests.clear(),e.length>0){this.#y(r),this.#y(n);for(var l=this,u=e.length;u--;){var d=e[u];d!==l&&(d.#_(l),l=d)}return l}}let f=this.#h();if(f)return this.#y(r),this.#y(n),f.#_(this),f;this.#S(!0),this.#b(this.#e);var p=bn,m=xn;try{bn=!0,Tn(n,Tn(r))}finally{bn=p,xn=m}this.#i?.resolve();var h=bt;if(this.#n?.size||this.#o.length!==0&&h===null||this.#C(),h!==null&&St!==null)for(let[e,t]of St.reverted_values)h.previous.get(e)?.wv!==t.wv&&St.reverted_values.delete(e);return h}#m(e,t,n,r){e.wv=r-1;for(var i=e.first;i!==null;){var a=i.f,o=!!(a&96);if(!(o&&i.wv<r||a&139264||this.#u(i))&&i.fn!==null){o?a&64&&(i.wv=r-1):a&4?t.push(i):a&1048576?n.push(i):os(i)&&xs(i);var s=i.first;if(s!==null){i=s;continue}}for(;i!==null;){var c=i.next;if(c!==null){i=c;break}i=i.parent}}}#h(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#g(e))return e;return null}#g(e){for(let t of this.current.keys())if(e.current.has(t))return!0;return!1}#_(e){if(e.merge_requests!==null){for(let t of e.merge_requests)(this.merge_requests??=new Set).add(t);e.merge_requests.clear()}for(let[t,n]of e.current){if(!this.previous.has(t)){let n=e.previous.get(t);n&&this.previous.set(t,n)}this.current.set(t,n)}for(let[t,n]of e.records??[])t.f&16||(this.records?.get(t),(this.records??=new Map).set(t,n),e.records?.delete(t));if(e.#r.length>0){for(let t of e.#r)this.#r.push(t);e.#r.length=0}if(e.#a!==null){for(let[t,n]of e.#a)this.#v(t,n);e.#a.clear()}let t=()=>e.discard();this.oncommit(t),this.ondiscard(t),e.merged=this,e.#C()}#v(e,t){(t===2048||this.#a?.get(e)!==2048)&&(this.#a??=new Map).set(e,t)}#y(e){for(var t=0;t<e.length;t+=1){var n=e[t],r=n.f&(_|v);r!==0&&(this.#v(n,n.dv===null?v:r),I(n,0))}}capture(e,t,n,r=!1,i=null){var a=this.previous.get(e),o=En(this,e);a===void 0&&((a=o?.previous.get(e))!==void 0||e.v===le&&e.f&4194306||(a={v:e.v,wv:e.wv,e:(e.f&O)!==0,assigned:(e.f&ee)!==0}),a!==void 0&&this.previous.set(e,a)),Ca?Tt(e):a!==void 0&&(St?.reverted_values.set(e,a),St?.derived_cache?.clear());var s={v:t,wv:n?e.wv:Eo(),e:r,assigned:!!(e.f&2),async:(e.f&D)!==0};this.current.set(e,s),bn&&(xn??=new Set).add(e),Et?.set(e,s),n&&wo(),tn?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,s),!this.is_fork&&!n&&o===null&&er(e,s),n||(ln++,this.mark(e,_,i))}deactivate(){bt=xt=nn=null}flush(){var e=wt(this.previous);try{this.#f()}finally{cn=0,sn=on=rn=null,St=e.parent,this.deactivate()}}discard(){this.#b(this.#t),this.#C(),this.#i?.resolve()}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#e??=new Map).set(e,Cn?.size?Cn:null)}ondiscard(e){(this.#t??=new Map).set(e,Cn?.size?Cn:null)}#b(e){e!==null&&e.size!==0&&(ec(()=>{for(let[n,r]of e)if(r===null)n(this);else{var t=wt();for(let[e,n]of r)t.reverted_values.has(e)&&t.reverted_values.set(e,n);try{n(this)}finally{St=t.parent}}}),e.clear())}settled(){return(this.#i??=h()).promise}static ensure(){if(bt===null){let t=bt=new e;xt===null&&!an&&et(()=>{t.started||t.flush()})}return bt}activate(){bt=this,nn=this,fn!==this.id&&(fn=null)}with_view(e){return nn===this?e():ir(()=>(this.activate(),e()))}get_record(e){return this.records?.get(e)}mark(e,t,n=null){var r=e.reactions;if(r!==null)for(var i=ct(),a=r.length,o=0;o<a;o++){var s=r[o],c=s.f;if(i||s!==io){var l=(c&_)===0;if(ta&&c&131072){if(!this.is_fork){l&&I(s,t);var u=s;tr.size===0&&et(nr),tr.set(u,this)}}else if(c&2){l&&I(s,t);var d=s;tn?.delete(d),d.mv!==ln&&(d.mv=ln,this.mark(d,v,n))}else if(l){var f=s;c&16&&Sn!==null&&(I(f,t),Sn.add(f)),n===null?this.schedule(f,t):(I(f,t),n.push(f))}}}}schedule(e,t){rn=e,xt===this||!this.started&&!this.is_fork&&e===eo||!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&nn===null?this.#x(e,t):(e.f&2097152||(t=v),this.#v(e,t))}#x(e,t){e.f&2048||I(e,t),this.#o.push(e)}#S(e=!1){var t=this.records;if(t!==null){this.records=null;for(let[n,r]of t)n.f&16386||(e&&hs(n,r),_s(n))}}#C(){if(this.linked){var e=this.prev,t=this.next;e===null?vt=t:e.next=t,t===null?yt=e:t.prev=e,this.linked=!1,this.#S()}}};function _n(e){return vn(e)}function vn(e){var t=an,n=nn===bt?null:nn;an=!0;try{var r;for(e&&(vn(),r=e());;){if(F(),bt===null)return r;bt.flush()}}finally{an=t,nn=n}}function yn(){try{Se()}catch(e){Si(e,rn)}}var bn=!1,xn=null,Sn=null,Cn=null;function wn(e){if((e.f&32772)!=4)return!1;for(var t=e.b;t!==null;t=t.parent)if(t.is_pending)return t.defer_effect(e),!0;return!1}function Tn(e,t=null){var n=e.length;if(n===0)return t;for(var r=0;r<n;){var i=e[r++];if(!(i.f&24576)&&!bt?.is_skipped(i)&&!wn(i)&&os(i)){Sn=new Set;var a=fo;if(xs(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&fa(i),Sn?.size>0){var o=St;t!==null&&wt(t);var s=Cn;Cn=new Map(t);try{for(let e of Sn){if(e.f&24576||bt?.is_skipped(e))continue;let t=[e],n=e.parent;for(;n!==null;)Sn.has(n)&&(Sn.delete(n),t.push(n)),n=n.parent;for(let e=t.length-1;e>=0;e--){let n=t[e];n.f&24576||bt?.is_skipped(n)||xs(n)}}}finally{Cn=s,Sn?.clear(),St=o}}if(fo!==a&&bt!==null&&xn!==null)for(let e of xn){var c=bt.current.get(e);c!==void 0&&c.wv>a&&(t??=new Map).set(e,c)}}xn?.clear()}return Sn=null,t}function En(e,t){for(var n=e.next;n!==null&&(n.is_fork||!n.current.has(t));)n=n.next;return n}function er(e,t){wo(),e.v=t.v,e.wv=t.wv,e.f=t.e?e.f|O:e.f&~O,e.f&2&&(e.f|=ee,nt(e))}var tr=new Map;function nr(){_n(()=>{let e=tr;tr=new Map;for(let[t,n]of e){let e=rr.get(t);t.f&16384||!(t.f&10240)&&(t.f&4096||I(t,v),os(t)===!1)||mr(e)}})}var rr=new WeakMap;function ir(e){var t=nn;nn=null;try{return e()}finally{nn=t}}function ar(e,t){if(!(t!==0&&e.f&32&&e.wv<t)){I(e,0);for(var n=e.first;n!==null;)ar(n,t),n=n.next}}function or(e,t){return{f:0,v:e,reactions:null,equals:be,rv:0,wv:0}}function sr(e,t){let n=or(e,t);return so(n),n}function cr(e,t=!1,n=!0){let r=or(e);return t||(r.equals=xe),P&&n&&rt!==null&&rt.l!==null&&(rt.l.s??=[]).push(r),r}function lr(e){if(eo!==null){var t=eo.f;(t&131072||!no&&t&4194322)&&ct()&&(oo===null||!oo.has(e))&&function(e){throw Error(`https://svelte.dev/e/state_unsafe_mutation`)}()}}function R(e,t,n=!1){return lr(e),ur(e,t,n)}function ur(e,t,n=!1){return fr(e,n?_r(t):t,sn)}function dr(e,t){return lr(e),fr(e,t,sn)}function fr(e,t,n=null){var r=e.equals(t)&&!(e.f&8388608),i=Et?.get(e);if(!r||i!==void 0&&(i.e||!e.equals.call(i,t))){var a=gn.ensure();(e.f&67110914)==2050&&mt(e),a.capture(e,t,r,!1,n),ct()&&io!==null&&!(io.f&6240)&&function(e){to!==null&&(uo??=[]).push(e)}(e)}else Ca&&Tt(e);return t}function pr(e,t=1){var n=U(e),r=t===1?n++:n--;return dr(e,n),r}function mr(e){dr(e,e.v+1)}function hr(e){ur(e,e.v+1)}function gr(e){return((Ca&&e.wv<=wa?St?.reverted_values.get(e):void 0)??Et?.get(e)??e).v}function _r(t){if(typeof t!=`object`||!t||k in t||A in t)return t;let n=l(t);if(n!==s&&n!==c)return t;var r=new Map,i=e(t),o=sr(0),f=null,p=vo,m=e=>{if(vo===p)return e();var t=eo,n=vo;ro(null),yo(p);var r=e();return ro(t),yo(n),r},h=t;i&&r.set(`length`,sr(t.length,f));var g=(e,t)=>m(()=>{var e=t?.writable?t.value:le,n=sr(e,f);try{n.v=_r(e)}catch{}return n});return new Proxy(h,{defineProperty(e,t,n){`value`in n&&n.configurable!==!1&&n.enumerable!==!1&&n.writable!==!1||function(e){throw Error(`https://svelte.dev/e/state_descriptors_fixed`)}(),lr(o);var i=r.get(t);return i===void 0?m(()=>{var e=sr(n.value,f);return r.set(t,e),e}):ur(i,n.value,!0),!0},deleteProperty(e,t){lr(o);var n=r.get(t);if(n===void 0){var i=a(e,t);if(i===void 0)return!0;n=g(t,i),r.set(t,n)}else if(en(n)===le)return Ca&&Tt(n,o),!0;return ur(n,le),hr(o),!0},get(e,i,o){if(i===k)return t;var s=r.get(i);if(s===void 0){var c=i in e,l=c?a(e,i):void 0;(!c||l?.writable||!l&&eo!==null)&&(s=m(()=>sr(l?_r(e[i]):le,f)),r.set(i,s))}if(s!==void 0){var u=U(s);return u===le?Reflect.get(n,i,o):u}return Reflect.get(e,i,o)},getOwnPropertyDescriptor(e,t){this.has?.(e,t);var n=Reflect.getOwnPropertyDescriptor(e,t),i=r.get(t);if(i===void 0&&n===void 0&&eo!==null&&(i=g(t,n),r.set(t,i)),i!==void 0){var a=U(i);if(a===le)return;if(n&&`value`in n)n.value=a;else return{enumerable:!0,configurable:!0,value:a,writable:!0}}return n},has(e,t){if(t===k)return!0;var i=r.get(t),o=i===void 0&&Reflect.has(e,t);return i!==void 0||(io!==null||eo!==null)&&(!o||a(e,t)?.writable)?(i===void 0&&(i=m(()=>sr(o?_r(e[t]):le,f)),r.set(t,i)),U(i)!==le||t in n):o},set(e,t,c,l){lr(o);var d=r.get(t),f=a(e,t),p=d===void 0?f!==void 0:en(d)!==le;if(!p&&f===void 0&&t in e&&(!(a(n,t)??a(s,t))?.writable||!u(e)))return!0;if(i&&t===`length`)for(var h=c;h<en(d);h+=1){var _=r.get(h+``);_===void 0&&h in e&&(_=g(h+``,a(e,h)),r.set(h+``,_)),_!==void 0&&ur(_,le)}if(d===void 0)(!p||f?.writable)&&(d=g(t,f),ur(d,_r(c)),r.set(t,d));else{var v=m(()=>_r(c));ur(d,v)}if(f?.set&&f.set.call(l,c),!p){if(i&&typeof t==`string`){var y=r.get(`length`),b=Number(t);Number.isInteger(b)&&b>=en(y)&&ur(y,b+1)}hr(o)}return!0},ownKeys(e){U(o);var t=Reflect.ownKeys(e).filter(e=>{var t=r.get(e);return t===void 0||gr(t)!==le});for(var[n,i]of r)gr(i)!==le&&!d.call(e,n)&&t.push(n);return t},setPrototypeOf(){(function(e){throw Error(`https://svelte.dev/e/state_prototype_fixed`)})()}})}var vr,yr=Ce,br=Ce;function xr(){return document.createTextNode(``)}function Sr(){return document.createTextNode(``)}function Cr(e){return yr.call(e)}function wr(e){return br.call(e)}function z(e,t){if(!j)return Cr(e);var n=Cr(M);if(n===null)n=li(M,xr());else if(t&&ai(n)!==3){var r=xr();return ui(n,r),he(r),r}return t&&ii(n),he(n),n}function Tr(e,t=!1){if(!j){var n=Cr(e);return n instanceof Comment&&fi(n)===``?wr(n):n}if(t){if(ai(M)!==3){var r=xr();return M&&ui(M,r),he(r),r}ii(M)}return M}function B(e,t=!1){if(!j)return Cr(e);var n=z(e,t);return N(e),n}function V(e,t=1,n=!1){let r=j?M:e;for(var i;t--;)i=r,r=wr(r);if(!j)return r;if(n){if(ai(r)!==3){var a=xr();return r===null?i&&function(e,t){e.after(t)}(i,a):ui(r,a),he(a),a}ii(r)}return he(r),r}function Er(){return Cn!==null&&(io.f&x)!==0}function ei(e,t,n){return t==null||t===`http://www.w3.org/1999/xhtml`?n?document.createElement(e,{is:n}):document.createElement(e):n?document.createElementNS(t,e,{is:n}):document.createElementNS(t,e)}function ti(){return document.createDocumentFragment()}function ni(e=``){return document.createComment(e)}function ri(e,t,n=``){if(t.startsWith(`xlink:`))e.setAttributeNS(`http://www.w3.org/1999/xlink`,t,n);else return e.setAttribute(t,n)}function ii(e){if(e.nodeValue.length<65536)return;let t=e.nextSibling;for(;t!==null&&ai(t)===3;)t.remove(),e.nodeValue+=t.nodeValue,t=e.nextSibling}function ai(e){if(e!=null)return e.nodeType}function oi(e){return e.nodeName}function si(e){return e.lastChild}function ci(e){return e.parentNode}function li(e,t){return e.appendChild(t)}function ui(e,t){e.before(t)}function di(e){e.remove()}function fi(e){return e.nodeValue}function pi(e,t){return e.getAttribute(t)}function mi(e,t){e.removeAttribute(t)}function hi(e,t){return e.hasAttribute(t)}function gi(e,t){return document.importNode(e,t)}function _i(e,t,n,r){e.addEventListener(t,n,r)}function vi(e,t,n,r){e.style.setProperty(t,n,r)}function yi(e,t){e.style.removeProperty(t)}function bi(e,t,n){e.classList.toggle(t,n)}function xi(e){var t=io;if(t===null)return e;if(!(t.f&32768)&&!(t.f&4))throw e;Si(e,t)}function Si(e,t){if(e===ce)throw e;if(!(t!==null&&t.f&16384)){for(;t!==null;){if(t.f&128&&!(t.f&33570816)){if(!(t.f&32768))throw e;try{t.b.error(e);return}catch(t){e=t}}t=t.parent}throw e}}function Ci(e){io===null&&(eo===null&&function(e){throw Error(`https://svelte.dev/e/effect_orphan`)}({rune:e}),function(e){throw Error(`https://svelte.dev/e/effect_in_unowned_derived`)}()),Ca&&function(e){throw Error(`https://svelte.dev/e/effect_in_teardown`)}({rune:e})}function wi(e,t){var n=io;n!==null&&n.f&8192&&(e|=y);var r={ctx:rt,deps:null,dv:null,edges:null,nodes:null,f:e|_|512,first:null,fn:t,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:lt},i=r;if(e&4)on===null?gn.ensure().schedule(r,_):on.push(r);else if(t!==null){try{xs(r)}catch(e){throw ua(r),e}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&!(i.f&524288)&&(i=i.first,e&16&&e&65536&&i!==null&&(i.f|=C))}if(i!==null&&(i.parent=n,n!==null&&function(e,t){var n=t.last;n===null?t.last=t.first=e:(n.next=e,e.prev=n,t.last=e)}(i,n),eo!==null&&eo.f&2&&!(e&64))){var a=eo;(a.effects??=[]).push(i)}return r}function Ti(e){Ci(`$effect`);var t=io.f;if(!eo&&t&32&&rt!==null&&!rt.i){var n=rt;(n.e??=[]).push(e)}else return Ei(e)}function Ei(e){return wi(4,e)}function ea(e){return Ci(`$effect.pre`),wi(0,e)}var ta=!1;function na(e){gn.ensure();let t=wi(64|w,e);return(e={})=>new Promise(n=>{e.outro?pa(t,()=>{ua(t),n(void 0)}):(ua(t),n(void 0))})}function ra(e,t=0){return wi(t,e)}function H(e,t=[],n=[],r=[]){(function(e,t,n,r){r(t.map(ct()?dt:ft))})(r,t,n,t=>{wi(0,()=>{e(...t.map(U))})})}function ia(e,t=0){return wi(16|t,e)}function aa(e){return wi(32|w,e)}function oa(e){var t=e.teardown;if(t!==null){e.teardown=null;let n=Ca,r=wa,i=St,a=eo;Ta(!0),ro(null);try{t.call(null)}catch(t){Si(t,e.parent)}finally{Ta(n,r),Ct(i),ro(a)}}}function sa(e,t=!1,n=null){var r=n===null?e.first:n.next;for(n===null&&(e.first=e.last=null);r!==null;){var i=r.next;r.f&64?(n!==null&&fa(r),la(r)):ua(r,t),r=i}}function ca(e){for(var t=e.first;t!==null;){var n=t.next;t.f&64?(fa(t),la(t)):t.f&32||ua(t),t=n}}function la(e){e.parent=e.prev=e.next=null,function(e){for(let t=hn.length-1;t>=0;t--)e.wv>=hn[t]&&mn[t].push(e)}(e)}function ua(e,t=!0){var n=!1;try{t&&e.nodes!==null&&e.nodes.end!==null&&(da(e.nodes.start,e.nodes.end),n=!0),e.f|=S,sa(e,t&&!n),bs(e);var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)e.stop();oa(e)}finally{}e.f^=S,e.f|=b;var i=e.parent;i!==null&&i.first!==null&&fa(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.dv=e.edges=e.fn=e.nodes=e.ac=e.b=e.r=null}function da(e,t){for(;e!==null;){var n=e===t?null:wr(e);di(e),e=n}}function fa(e){var t=e.parent,n=e.prev,r=e.next;n!==null&&(n.next=r),r!==null&&(r.prev=n),t!==null&&(t.first===e&&(t.first=r),t.last===e&&(t.last=n))}function pa(e,t,n=!0){var r=[];e.f|=256,ma(e,r,!0);var i=()=>{n&&ua(e),t&&t()},a=r.length;if(a>0){var o=St,s=()=>{if(!--a){var e=St;try{o&&(o.derived_cache?.clear(),Ct(o)),i()}finally{o&&Ct(e)}}};for(var c of r)c.out(s)}else i()}function ma(e,t,n){if(!(e.f&8192)){e.f^=y;var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)(e.is_global||n)&&t.push(e);for(var i=e.first;i!==null;){var a=i.next;if(!(i.f&268435520)){var o=!!(i.f&65536)||!!(i.f&32)&&!!(e.f&16);ma(i,t,o?n:!1)}i=a}}}function ha(e){if(e.f&8448){var t=(e.f&T)===0;t&&(e.f&=-257),ga(e,!0,t)}}function ga(e,t,n){e.f&=~y,e.f&6144&&gn.ensure().schedule(e,v);for(var r=e.first;r!==null;){var i=r.next,a=!!(r.f&65536)||!!(r.f&32);r.f&268435776||ga(r,a?t:!1,n),r=i}var o=e.nodes&&e.nodes.t;if(n&&o!==null)for(let e of o)(e.is_global||t)&&e.in()}function _a(e,t){if(e.nodes)try{for(var n=e.nodes.start,r=e.nodes.end;n!==null;){var i=n===r?null:wr(n);li(t,n),n=i}}finally{}}var va=null,ya=!1;function ba(){ya||(ya=!0,_i(document,`reset`,e=>{if(!(e.target instanceof HTMLFormElement))return;let t=e.target;Promise.resolve().then(function n(){if(e.eventPhase!==Event.NONE)setTimeout(n);else if(!e.defaultPrevented){var r=Reflect.get(HTMLFormElement.prototype,`elements`,t);for(let e of r)e[oe]?.()}})},{capture:!0}))}function xa(e){var t=eo,n=io;ro(null),ao(null);try{return e()}finally{ro(t),ao(n)}}function Sa(e,t,n,r=n){e.addEventListener(t,()=>xa(n));let i=e[oe];e[oe]=i?()=>{i(),r(!0)}:()=>r(!0),ba()}var Ca=!1,wa=0;function Ta(e,t=fo){Ca=e,wa=t}var Ea={v:void 0,wv:0,e:!1,assigned:!1},eo=null,to=null,no=!1;function ro(e){eo=e}var io=null;function ao(e){io=e}var oo=null;function so(e){eo!==null&&(eo.f&2097152||eo.f&2)&&(oo??=new Set).add(e)}var co=null,lo=null,uo=null,fo=1,po=[],mo=1,ho=1;function go(){return ho-mo-(co===null?0:co.length)}var _o=0,vo=0;function yo(e){vo=e}var bo=0,xo=null,So=0,Co=0;function wo(){(bo!==0||Et!==null)&&(xo?.clear(),Co++,So=un())}function To(){bo=0,xo=null}function Eo(e=!1){return e||wo(),++fo}function es(e){return Et===null?(ht(e),e.wv):e.f&2?gt(e).wv:(Et.get(e)??e).wv}function ts(e,t,n=null){if(e!==null){bo!==0&&Et!==null&&(bo+=t.length)>1e5&&(xo??=new Map);for(var r=0;r<t.length;r++){var i=es(e[r]);if(as(n))return!0;if(i!==t[r])return!1}}return!0}function ns(e,t,n=null,r=null){if(e!==null)for(var i=0;i<e.length;i++){if(as(n))return!1;var a=e[i];if(a.f&2){var o=a;if(Et===null?ht(a):o=gt(a),as(n))return!1;if(o.wv>t){if(o===a?a.f&67108864:!(`dv`in o))return!0;if(r===null)r=new Set;else if(r.has(o))continue;if(ns(o.deps,t,n,r))return!0;r.add(o)}}else if(es(a)>t)return!0}return!1}function rs(e){return!!(e.f&4194320)&&nn?.get_record(e)||e}function is(e){var t=e.f&2?e.parent:e;return as(t)?null:t}function as(e){return e!==null&&!!(e.f&16384)}function os(e){var t=e.f;if(!(t&6144))return!1;if((t&67110912)==2048)return!0;var n=is(e);if(t&67108864){if(ns(e.deps,e.wv,n))return!0}else{var r=rs(e),i=r.deps,a=r.dv;if(a===null)return!0;if(bo!==0&&(t&514)==2&&Et===null){var o=e,s=So;if(o.mv===s)return!1;if(!ts(i,a,n))return!0;s===So&&!as(n)&&(o.mv=s)}else if(!ts(i,a,n))return!0}return as(n)||t&512&&I(e,0),!1}function ss(e,t,n,r=_){var i=e.reactions;if(i!==null&&!(oo!==null&&oo.has(e)))for(var a=0;a<i.length;a++){var o=i[a];if(o.f&2){var s=o;if(s.mv===n)continue;s.mv=n,ss(s,t,n,v)}else t===o&&gn.ensure().schedule(t,r)}}var cs=null;function ls(e){var t=co,n=mo,r=lo,i=uo,a=eo,o=to,s=oo,c=rt,l=no,u=vo,d=e.f,f=e.deps;mo=ho,uo=lo=co=null,eo=d&96?null:e,oo=null,to=e,it(e.ctx),no=!1,vo=++_o;var p=cs;cs=null;try{e.f|=E;var m=(0,e.fn)();if(e.f|=x,ds(e,d,m,!1),uo!==null&&ct()&&!no&&ho>mo&&!(e.f&6146))for(var h=un(),g=0;g<uo.length;g++)ss(uo[g],e,h);return uo!==null&&a!==null&&a===o&&a!==e&&(i===null?i=uo:i.push(...uo)),m}catch(t){var _=t;try{_=xi(t)}finally{ds(e,d,_,_===t)}return _}finally{cs?.signal,co!==null&&us(co,co.length),f!==null&&us(f,go()),e.f^=E,ho=mo,mo=n,co=t,lo=r,uo=i,eo=a,to=o,oo=s,it(c),no=l,vo=u,cs=p}}function us(e,t){if(mo===1)for(let n=0;n<t;n++)e[n].rv=0;else for(let n=t-1;n>=0;n--)e[n].rv=po.pop()}function ds(e,t,n,r){var i=e.deps,a=ho-mo,o=e.dv;if(!(e.f&16384)){if(t&2&&Ca)ws(i,a,t,n,r);else if(t&2&&Et===null&&vt!==null&&vt.next!==null&&ms(e,t),co===null&&Et===null&&o!==null&&a===i?.length&&e.edges===i&&!(t&4194320)){for(var s=0;s<a;s++)o[s]=i[s].wv;o.length!==a&&(o.length=a),t&2&&fs(e,n,r)}else ps(e,t,a,n,r)}}function fs(e,t,n){var r=e.f&~ee;(n||r&8388608||!e.equals(t))&&(e.v=t,e.wv=Eo(!0),r=n?r|O:r&~O),e.f=r,nt(e)}function ps(e,t,r,i,a){var o=!(t&4194304)&&(t&32784)!=32784?!1:nn!==null&&nn===bt,s=e.deps,c=s,l=go();(co!==null||l!==s?.length)&&(c=l===0?co:s.slice(0,l).concat(co??[]));var u=(!o&&Et===null?e.dv:lo)??[];if(Et===null)for(var d=0;d<r;d++)u[d]=c[d].wv;else for(d=0;d<r;d++){var f=c[d];f.f&2?u[d]??=-1:u[d]=(Et.get(f)??f).wv}if(Et!==null&&t&2){var p=e,m=Et.get(p);for(o=m!==void 0&&m.wv!==p.wv,d=0;!o&&d<r;d++)f=c[d],o=u[d]!==f.wv||!!(f.f&6144);o||ms(p,t)}u.length!==r&&(u.length=r);var h=o||gs(e),g=eo!==null&&!no&&!!(e.f&512),_=e.edges;if(o&&_!==null){if(co!==null){e.edges=_=_.slice();for(f of co)n.call(_,f)||(_.push(f),g&&(f.reactions??=[]).push(e))}}else if(!h&&_===s){if(_!==null)for(d=l;d<_.length;d++)ys(e,_[d]);if(g&&co!==null)for(f of co)(f.reactions??=[]).push(e);e.edges=c}else{var v=new Set(c);if(h)for(var y=vt;y!==null;y=y.next)for(f of y.records?.get(e)?.deps??[])v.add(f);var b=h?Array.from(v):c;for(f of _??[])v.delete(f)||ys(e,f);if(g)for(f of v)(f.reactions??=[]).push(e);e.edges=b}if(o){var x=nn;(x.records??=new Map).set(e,t&2?{deps:c,dv:u,v:i,e:a,wv:function(e,t,n,r){return e.wv}(e,x,i,a),ac:cs}:{deps:c,dv:u,ac:cs})}else e.deps=c,e.dv=u,t&2&&(fs(e,i,a),nn?.records?.delete(e))}function ms(e,t){var n=e.dv;if(!(n===null||n.length===0||t&67108864))for(var r,i=vt;i!==null;i=i.next)i!==nn&&!i.records?.has(e)&&(r??={deps:e.deps,dv:n.slice(),v:e.v,wv:e.wv,e:(t&O)!==0},(i.records??=new Map).set(e,r))}function hs(e,t){if(e.deps=t.deps,e.dv=e.f&2?t.dv.slice():t.dv,e.f&2){var n=e;n.v=t.v,n.wv=t.wv,n.f=(t.e?n.f|O:n.f&~O)&~ee,nt(n)}e.ac=t.ac??null,t.ac=null}function gs(e){for(var t=vt;t!==null;t=t.next)if(t.records?.has(e))return!0;return!1}function _s(e){var t=e.edges,r=e.deps;if(!(t===r||gs(e))){for(var i of t)r!==null&&n.call(r,i)||ys(e,i);e.edges=r}}function vs(e,t){var r=e.reactions??=[];n.call(r,t)||r.push(t)}function ys(e,r){let i=r.reactions;if(i!==null){var a=t.call(i,e);if(a!==-1){var o=i.length-1;o===0?i=r.reactions=null:(i[a]=i[o],i.pop())}}if(i===null&&r.f&2&&(co===null||!n.call(co,r))){var s=r;s.f&512&&(s.f^=512,tn?.delete(s)),s.v!==le&&nt(s),function(e){if(e.effects!==null)for(let t of e.effects)(t.teardown||t.f&0x8000000)&&(t.teardown?.(),t.fn!==null&&(t.teardown=f),bs(t),sa(t))}(s),bs(s)}}function bs(e){var t=e.edges;if(t!==null)for(var n=0;n<t.length;n++)ys(e,t[n])}function xs(e){var t=e.f;if(!(t&16384)){I(e,0);var n=io;io=e;try{if(t&16777232?ca(e):sa(e),oa(e),e.f&16384)return;var r=ls(e);e.teardown=typeof r==`function`?r:null,t&96||(e.wv=fo)}finally{io=n}}}async function Ss(){await Promise.resolve(),_n()}function U(e){var t=e.f,r=!!(t&2),i=!1;va?.add(e);var a=null,o=!1;if(eo!==null&&!no&&!(io!==null&&io.f&16384)&&(oo===null||!oo.has(e))){i=r&&!(e.f&512)&&!!(eo.f&512);var s=eo.deps;if(eo.f&2097152)e.rv<mo&&(mo!==1&&po.push(e.rv),e.rv=ho++,co===null?(s===null||s[e.rv-mo]!==e)&&(co=[e]):co.push(e)),o=!0;else{a=eo;var c=eo.edges;c!==null&&n.call(c,e)||(eo.edges=c===null?[e]:[...c,e]),vs(e,eo)}}if(Ca){var l=Ts(e);if(l!==void 0){if(l.e)throw l.v;return l.v}}var u;if(r){var d=e,f=!(t&32768)&&d.edges===null;if(i&&(d.f|=512),!(t&512)&&!f){var p=bo===0;p&&(bo=1,So=un());try{Et===null?ht(d):u=gt(d)}finally{p&&To(),i&&(_t(d),Cs(d))}}else Et===null?ht(d):u=gt(d);if(u!==void 0&&o){var m=e.rv-mo,h=lo??=Array(m+1),g=h[m];g===void 0?h[m]=u.wv:g!==u.wv&&(h[m]=-1)}}else Et!==null&&(u=Et.get(e));if(a!==null&&function(e,t,r){var i=rs(e),a=i.deps;i.dv===null||a!==null&&n.call(a,t)||(i.deps=a===null?[t]:[...a,t],i.dv.push(r))}(a,e,u===void 0?e.wv:u.wv),u!==void 0&&u!==e){if(u.e)throw u.v;return u.v}if(e.f&8388608)throw e.v;return e.v}function Cs(e){if(e.f|=512,e.edges!==null)for(let t of e.edges)vs(t,e),t.f&2&&!(t.f&512)&&(_t(t),Cs(t))}function ws(e,t,n,r,i){for(var a=0,o=go(),s=0;s<t;s++){var c=s<o?e[s]:co[s-o];a=Math.max(a,Es(c))}Ea={v:r,wv:a,e:i,assigned:(n&ee)!==0}}function Ts(e){var t=e.wv>wa?void 0:St?.reverted_values.get(e);if(!(e.f&2))return t;var n=e,r=(St??wt()).derived_cache??=new Map,i=r.get(n);if(i!==void 0)return i;var a=t??Et?.get(n),o=a===void 0?(n.f&ee)!==0:a.assigned,s=a===void 0&&!o?n.dv:null,c=n.deps??[],l=o||s!==null,u=s?.length??c.length;a??={v:n.v,wv:n.wv,e:(n.f&O)!==0,assigned:(n.f&ee)!==0};for(var d=0;l&&d<u;d++){var f=Es(c[d]);l=s===null?f<=a.wv:f===s[d]}return l?i=a:(mt(n),i=Ea,a.wv<i.wv&&!a.e&&!i.e&&n.equals.call(a,i.v)&&(i.wv=a.wv)),r.set(n,i),i}function Es(e){return(Ts(e)??Et?.get(e)??e).wv}function ec(e){var t=no;try{return no=!0,e()}finally{no=t}}function tc(e){if(!(typeof e!=`object`||!e||e instanceof EventTarget)){if(k in e)nc(e);else if(!Array.isArray(e))for(let t in e){let n=e[t];typeof n==`object`&&n&&k in n&&nc(n)}}}function nc(e,t=new Set){if(typeof e==`object`&&e&&!(e instanceof EventTarget)&&!t.has(e)){t.add(e),e instanceof Date&&e.getTime();for(let n in e)try{nc(e[n],t)}catch{}let n=l(e);if(n!==Object.prototype&&n!==Array.prototype&&n!==Map.prototype&&n!==Set.prototype&&n!==Date.prototype){let t=o(n);for(let n in t){let r=t[n].get;if(r)try{r.call(e)}catch{}}}}}[...`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(`.`)];var rc=[`touchstart`,`touchmove`];function ic(e){return rc.includes(e)}var ac=Symbol(`events`),oc=Symbol(`propagation stopped at`),sc=new Set,cc=new Set;function lc(e,t,n,r={}){var i=lt!=null;function a(...e){if(i)return xa(()=>n?.apply(this,e));var a=e[0];if(r.capture||_c.call(t,a),r.capture||a[oc]!==t)return xa(()=>n?.call(this,a))}return _i(t,e,a,r),a}function uc(e,t,n,r,i){var a={capture:r,passive:i},o=lc(e,t,n,a);lt==null&&(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&function(e){let t=wi(0,null);return I(t,0),t.teardown=e,t}(()=>{{let n=t,r=e,i=o,s=a;n.removeEventListener(r,i,s)}})}function dc(e,t,n){(t[ac]??={})[e]=n}function fc(e){for(var t=0;t<e.length;t++)sc.add(e[t]);for(var n of cc)n(e)}var pc=new Map;function mc(e){var t=new Set,n=n=>{for(var r=0;r<n.length;r++){var i=n[r];if(!t.has(i)){t.add(i);var a=ic(i);for(let t of[e,document]){var o=pc.get(t);o===void 0&&(o=new Map,pc.set(t,o));var s=o.get(i);s===void 0?(t.addEventListener(i,_c,{passive:a}),o.set(i,1)):o.set(i,s+1)}}}};return n(r(sc)),cc.add(n),()=>{for(var r of t)for(let t of[e,document]){var i=pc.get(t),a=i.get(r);--a==0?(t.removeEventListener(r,_c),i.delete(r),i.size===0&&pc.delete(t)):i.set(r,a)}cc.delete(n)}}var hc=null,gc=!1;function _c(e){var t=this,n=e.cancelBubble;if(!(n&&e[oc]===t)){n||delete e[oc];var r=t.ownerDocument,a=e.type,o=e.composedPath?.()||[],s=o[0]||e.target;hc=e,gc||(gc=!0,setTimeout(()=>{gc=!1,hc=null}));var c=0,l=hc===e&&e[ac];if(l){var u=o.indexOf(l);if(u!==-1&&(t===document||t===window)){e[ac]=t;return}var d=o.indexOf(t);if(d===-1)return;u<=d&&(c=u)}if((s=o[c]||e.target)!==t){i(e,`currentTarget`,{configurable:!0,get(){return s||r}});var f=eo,p=io;ro(null),ao(null);try{for(var m,h=[];s!==null&&s!==t;){try{var g=s[ac]?.[a];g==null||s.disabled&&e.target!==s||g.call(s,e)}catch(e){m?h.push(e):m=e}if(e.cancelBubble){n||(e[oc]=t);break}c++,s=c<o.length?o[c]:null}if(m){for(let e of h)queueMicrotask(()=>{throw e});throw m}}finally{s=null,e[ac]=t,delete e.currentTarget,ro(f),ao(p)}}}}var vc=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`,{createHTML:e=>e});function yc(e){var t,n=ei(`template`);return function(e,t){e.innerHTML=t}(n,(t=e.replaceAll(`<!>`,`<!---->`),vc?.createHTML(t)??t)),n.content}function bc(e,t){var n=io;n.nodes===null&&(n.nodes={start:e,end:t,a:null,t:null})}function W(e,t){var n=!!(t&1),r,i=!e.startsWith(`<!>`);return()=>{if(j)return bc(M,null),M;r===void 0&&(r=yc(i?e:`<!>`+e),n||(r=Cr(r)));var t=gi(r,!0);return n?bc(Cr(t),si(t)):bc(t,t),t}}function xc(e,t,n=`svg`){var r=!e.startsWith(`<!>`),i=!!(t&1),a=`<${n}>${r?e:`<!>`+e}</${n}>`,o;return()=>{if(j)return bc(M,null),M;if(!o){var e=Cr(yc(a));if(i)for(o=ti();Cr(e);)li(o,Cr(e));else o=Cr(e)}var t=gi(o,!0);return i?bc(Cr(t),si(t)):bc(t,t),t}}function Sc(e,t){return xc(e,t,`svg`)}function Cc(e=``){if(!j){var t=function(e){return document.createTextNode(e)}(e+``);return bc(t,t),t}var n=M;return ai(n)===3?ii(n):(ui(n,n=xr()),he(n)),bc(n,n),n}function wc(){if(j)return bc(M,null),M;var e=ti(),t=ni(``),n=Sr();return li(e,t),li(e,n),bc(t,n),e}function G(e,t){if(j){var n=io;n.f&32768&&n.nodes.end!==null||(n.nodes.end=M),ge()}else e!==null&&ui(e,t)}var Tc=C|w,Ec=class{parent;is_pending=!1;transform_error;#e;#t=j?M:null;#n;#r;#i;#a=null;#o=null;#s=null;#c=null;local_pending_count=0;#l=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,t,n,r){this.#e=e,this.#n=t,this.#r=e=>{var t=io;t.b=this,t.f|=128,n(e)},this.parent=io.b,this.transform_error=r??this.parent?.transform_error??(e=>e),this.#i=ia(()=>{if(j){let e=ye(this.#t);if(ge(),e.startsWith(`[?`)){let t=JSON.parse(e.slice(2));this.#d(t)}else this.#u()}else this.#m()},Tc),j&&(this.#e=M)}#u(){var e=j;try{this.#a=aa(()=>this.#r(this.#e))}catch(t){e&&fe(!0),this.error(t)}}#d(e){let t=this.#n.failed,{reset:n,invoke_onerror:r}=this.#f(e);et(r),t&&(this.#s=aa(()=>{t(this.#e,()=>e,()=>n)}))}#f(e){var t=!1,n=!1;let r=()=>{this.#p()||(t?de():(t=!0,n&&we(),this.#s!==null&&pa(this.#s,()=>{this.#s=null}),this.#h(()=>{this.#m()})))};return{reset:r,invoke_onerror:()=>{if(!this.#p())try{n=!0,this.#n.onerror?.(e,r),n=!1}catch(e){Si(e,this.#i&&this.#i.parent)}}}}#p(){return(this.#i.f&(b|S))!==0}#m(){try{this.local_pending_count=0,this.#a=aa(()=>{this.#r(this.#e)}),gn.ensure()}catch(e){this.error(e)}}defer_effect(e){this.#l.push(e)}#h(e){var t=io,n=eo,r=rt;ao(this.#i),ro(this.#i),it(this.#i.ctx);try{return gn.ensure().with_view(e)}finally{ao(t),ro(n),it(r)}}is_ready(e){return e.is_boundary_ready(this.#a)}reveal(){if(this.is_pending=!1,this.#o&&pa(this.#o,()=>{this.#o=null}),this.#c)try{ui(this.#e,this.#c),this.#c=null}finally{}}queue_effects(e){for(let t of this.#l)I(t,_),e.push(t);this.#l.length=0}update_effect_pending(e){}error(e){throw e}};function K(e,t){var n=t==null?``:typeof t==`object`?`${t}`:t;n!==(e[ae]??=fi(e))&&(e[ae]=n,function(e,t){e.nodeValue=t}(e,`${n}`))}function el(e,t){var n=pe;me(!1);try{return tl(e,t)}finally{me(n)}}function tl(e,{target:t,anchor:n,props:r={},events:i,context:a,intro:o=!0,transformError:s,renderer:c}){var l=void 0,u=na(()=>{var o=n??li(t,Sr());new Ec(o,{pending:()=>{}},t=>{at({});var n=rt;if(a&&(n.c=a),i&&(r.$$events=i),j&&bc(t,null),l=e(t,r)||st(),j&&(io.nodes.end=M,M===null||ai(M)!==8||fi(M)!==`]`))throw ue(),ce;ot()},s);var u=c?null:mc(t);return()=>{if(u?.(),o!==n){var e=ci(o);e&&function(e,t){return e.removeChild(t)}(e,o)}}});return nl.set(l,u),l}var nl=new WeakMap,rl=class{anchor;#e=new Map;#t=new Map;#n=new Map;#r=new Set;#i=!0;#a=null;#o=null;constructor(e,t=!0){this.anchor=e,this.#i=t,this.#a=lt}#s(e,t){if(this.#e.has(t)){if(e&&t.is_skipped(e))I(e,_),this.#c(t);else try{var n=this.#e.get(t),r=this.#t.get(n);if(r)ha(r),this.#r.delete(n);else{var i=this.#n.get(n);i&&(this.#t.set(n,i.effect),this.#n.delete(n),di(si(i.fragment)),ui(this.anchor,i.fragment),r=i.effect,r.f&=~T,ha(r))}this.#c(t);for(let[e,t]of this.#t){if(e===n||this.#r.has(e))continue;let i=()=>{if(Array.from(this.#e.values()).includes(e)){var n=ti();_a(t,n),t.f|=T,ha(t),li(n,Sr()),this.#n.set(e,{effect:t,fragment:n})}else ua(t);this.#r.delete(e),this.#t.delete(e)};this.#i||!r?(this.#r.add(e),pa(t,i,!1)):i()}}finally{}}}#c=e=>{for(let t of this.#e.keys())t!==e&&t.linked||this.#e.delete(t);let t=Array.from(this.#e.values());for(let[e,n]of this.#n)t.includes(e)||(ua(n.effect),this.#n.delete(e))};ensure(e,t){var n=bt,r=Er();if(t&&!this.#t.has(e)&&!this.#n.has(e)){if(r){var i=ti(),a=Sr();li(i,a);var o=aa(()=>t(a));o.f|=T,n.unskip_new_effect(o),this.#n.set(e,{effect:o,fragment:i})}else this.#t.set(e,aa(()=>t(this.anchor)))}if(this.#e.set(n,e),j&&(this.anchor=M),r){for(let[t,r]of this.#t)t===e?n.unskip_effect(r):n.skip_effect(r);for(let[t,r]of this.#n)t===e?n.unskip_effect(r.effect):n.skip_effect(r.effect);this.#o??=this.#s.bind(this,io),n.oncommit(this.#o),n.ondiscard(this.#c)}else if(this.#s(null,n),n!==null&&n.has_skipped_branches){var s=this.#t.get(e);s!==void 0&&n.unskip_effect(s)}}};function il(e,t,n=!1){var r;j&&(r=M,ge());var i=new rl(e);function a(e,t){if(j){var n=ye(r);if(e!==parseInt(n.substring(1))){var a=ve();he(a),i.anchor=a,fe(!1),i.ensure(e,t),fe(!0);return}}i.ensure(e,t)}ia(()=>{var e=!1;t((t,n=0)=>{e=!0,a(n,t)}),e||a(-1,null)},n?C:0)}var al=Symbol(`NaN`);function ol(e,t,n){j&&ge();var r=new rl(e),i=!ct();ia(()=>{var e=t();e!==e&&(e=al),i&&typeof e==`object`&&e&&(e={}),r.ensure(e,n)})}var sl=/[ \t\n\r\f\v\u00a0\ufeff]+/;function cl(t){var n=[],r=new Map;function i(e){var t=n.length;if(n.push(e),!sl.test(e)){var i=r.get(e);i?i.push(t):r.set(e,[t])}}function a(){for(n.pop();n[n.length-1]===``;)n.pop()}function o(t){if(t){if(typeof t==`string`||typeof t==`number`){n.length&&i(` `);for(var s of(``+t).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g)||[])i(s)}else if(e(t))for(var c=0;c<t.length;c++)o(t[c]);else if(typeof t==`object`)for(var l in t){var u=t[l];if(u&&l)o(l);else if(u===!1)for(var d of l.split(sl)){var f=r.get(d);if(f){r.delete(d);for(var p of f)p<n.length-2?n[p]=n[p+1]=``:(a(),a())}}}}}return o(t),n.join(``)}function ll(e,t){for(var n=0;(n=e.indexOf(t,n))>=0;){var r=n+t.length;if((n===0||sl.test(e[n-1]))&&(r===e.length||sl.test(e[r]))){if(r===e.length)return e.substring(0,n-1);e=e.substring(0,n)+e.substring(r+1)}else n=r}return e}function ul(e,t,n){var r=e==null?``:``+e;if(t&&(r=r?r+` `+t:t),n)for(var i of Object.keys(n))n[i]?r=r?r+` `+i:i:r.length&&(r=ll(r,i));return r===``?null:r}function dl(e,t=!1){var n=t?` !important;`:`;`,r=``;for(var i of Object.keys(e)){var a=e[i];a!=null&&a!==``&&(r+=` `+i+`: `+a+n)}return r}function fl(e){return e[0]!==`-`||e[1]!==`-`?e.toLowerCase():e}function pl(e,t){if(t){var n=``,r,i;if(Array.isArray(t)?(r=t[0],i=t[1]):r=t,e){e=String(e).trim();var a=!1,o=0,s=[];r&&s.push(...Object.keys(r).map(fl)),i&&s.push(...Object.keys(i).map(fl));var c=0,l=``,u=null;let t=e.length;for(var d=0;d<=t;d++){var f=e[d];if(a)a===f&&(a=!1);else if(f===`/`&&e[d+1]===`*`){var p=e.indexOf(`*/`,d+2);if(p===-1)break;l+=e.slice(c,d),d=p+1,c=d+1}else f===`"`||f===`'`?a=f:f===`(`?o++:f===`)`?o--:o===0&&(f===`:`&&u===null?u=fl((l+e.slice(c,d)).trim()):(f===`;`||d===t)&&(u!==null&&!s.includes(u)&&(l+=e.slice(c,d),n+=` `+l.trim()+`;`),c=d+1,l=``,u=null))}}return r&&(n+=dl(r)),i&&(n+=dl(i,!0)),(n=n.trim())===``?null:n}return e==null?null:String(e)}function ml(e,t){return t}function hl(e,t,n){for(var i=[],a=t.length,o,s=0;s<a;s++){let n=t[s];pa(n,()=>{if(o){if(o.pending.delete(n),o.done.add(n),o.pending.size===0){var t=e.outrogroups;_l(e,r(o.done)),t.delete(o),t.size===0&&(e.outrogroups=null)}}else i.push(n)},!1)}if(i.length===a){var c=n!==null&&e.pending.size===0;if(c){var l=n,u=ci(l);(function(e){e.textContent=``})(u),li(u,l),e.items.clear()}_l(e,t,!c)}else{o={pending:new Set(t),done:new Set(i)};for(let e of i)o.pending.delete(e);(e.outrogroups??=new Set).add(o)}}function gl(e){var t=new Set;for(let n of e.pending.values())for(let r of n)t.add(e.items.get(r).e);return t}function _l(e,t,n=!0){for(var r=e.pending.size>0?gl(e):void 0,i=0;i<t.length;i++){var a=t[i];r?.has(a)?(a.f|=T,_a(a,ti()),ha(a),a!==e.effect.last&&(eu(e,a.prev,a.next),eu(e,e.effect.last,a),eu(e,a,null))):ua(t[i],n)}}function vl(e,t){if(e.outrogroups!==null){for(let n of e.outrogroups)if(n.pending.has(t)||n.done.has(t))return!0}return!1}var yl=new WeakMap,bl={};function xl(){var e=yl.get(lt??bl);if(e)return e;var t=Sr();return yl.set(lt??bl,t),t}function Sl(t,n,i,a,o,s=null){var c=t,l=new Map;if(n&4){var u=t;c=j?he(Cr(u)):li(u,Sr())}j&&ge();var d=null,f=ft(()=>{var t=i();return e(t)?t:t==null?[]:r(t)}),p=new Map,m=0;function h(e){if(!(v.effect.f&16384)){try{if(v.pending.delete(e),m===1)return;var t=U(f);v.fallback=d,wl(v,t,c,n,a),d!==null&&(t.length===0?d.f&268435456?(d.f^=T,El(d,null,c)):ha(d):pa(d,()=>{d=null}))}finally{}_()}}function g(e){v.pending.delete(e),v.effect.f&16384||_()}function _(){for(var e,t=v.effect.last;t!==null;){var n=t.prev;if(t.f&32&&t!==d){if(!(t.f&268435456))break;!(e??=gl(v)).has(t)&&!vl(v,t)&&ua(t)}t=n}}var v={effect:ia(()=>{var e=++m===1,t=U(f),r=t.length;let u=!1;j&&ye(c)===`[!`!=(r===0)&&(c=ve(),he(c),fe(!1),u=!0);for(var _=new Set,v=bt,y=Er()||!1,b=0;b<r;b+=1){j&&ai(M)===8&&fi(M)===`]`&&(c=M,u=!0,fe(!1));var x=t[b],S=a(x,b),C=e?null:l.get(S);C?(C.v&&fr(C.v,x),C.i&&fr(C.i,b),y&&v.unskip_effect(C.e)):(C=Tl(l,e?c:xl(),x,S,b,o,n,i),e||(C.e.f|=T),y&&v.unskip_new_effect(C.e),l.set(S,C)),_.add(S)}if(r===0&&s&&!d&&(e?d=aa(()=>s(c)):(d=aa(()=>s(xl())),d.f|=T,y&&v.unskip_new_effect(d))),y&&d!==null&&(r===0?v.unskip_effect(d):v.skip_effect(d)),r>_.size&&function(e){throw Error(`https://svelte.dev/e/each_key_duplicate`)}({a:``,b:``,value:``}),j&&r>0&&he(ve()),!e||y){if(p.set(v,_),y){if(l.size!==_.size)for(let[e,t]of l)_.has(e)||v.skip_effect(t.e);v.oncommit(h),v.ondiscard(g)}else if(h(v),v!==null&&v.has_skipped_branches){for(let e of _){var w=l.get(e);w!==void 0&&v.unskip_effect(w.e)}r===0&&d!==null&&v.unskip_effect(d)}}u&&fe(!0),U(f)}),flags:n,items:l,pending:p,outrogroups:null,fallback:d};j&&(c=M)}function Cl(e){for(;e!==null&&!(e.f&32);)e=e.next;return e}function wl(e,t,n,i,a){var o=!!(i&8),s=t.length,c=e.items,l=Cl(e.effect.first),u,d=null,f,p=[],m=[],h,g,_,v;if(o)for(v=0;v<s;v+=1)h=t[v],g=a(h,v),(_=c.get(g).e).f&268435456||(_.nodes?.a?.measure(),(f??=new Set).add(_));for(v=0;v<s;v+=1){if(h=t[v],g=a(h,v),_=c.get(g).e,e.outrogroups!==null)for(let t of e.outrogroups)t.pending.delete(_),t.done.delete(_);if(_.f&8192&&(ha(_),o&&(_.nodes?.a?.unfix(),(f??=new Set).delete(_))),_.f&268435456){if(_.f^=T,o&&_.nodes?.a?.unfix(),_===l)El(_,null,n),ha(_);else{var y=d?d.next:l;_===e.effect.last&&(e.effect.last=_.prev),_.prev&&(_.prev.next=_.next),_.next&&(_.next.prev=_.prev),eu(e,d,_),eu(e,_,y),El(_,y,n),ha(_),d=_,p=[],m=[],l=Cl(d.next);continue}}if(_!==l){if(u!==void 0&&u.has(_)){if(p.length<m.length){var b=m[0],x;d=b.prev;var S=p[0],C=p[p.length-1];for(x=0;x<p.length;x+=1)El(p[x],b,n);for(x=0;x<m.length;x+=1)u.delete(m[x]);eu(e,S.prev,C.next),eu(e,d,S),eu(e,C,b),l=b,d=C,--v,p=[],m=[]}else u.delete(_),El(_,l,n),eu(e,_.prev,_.next),eu(e,_,d===null?e.effect.first:d.next),eu(e,d,_),d=_;continue}for(p=[],m=[];l!==null&&l!==_;)(u??=new Set).add(l),m.push(l),l=Cl(l.next);if(l===null)continue}_.f&268435456||p.push(_),d=_,l=Cl(_.next)}if(e.outrogroups!==null){for(let t of e.outrogroups)t.pending.size===0&&(_l(e,r(t.done)),e.outrogroups?.delete(t));e.outrogroups.size===0&&(e.outrogroups=null)}if(l!==null||u!==void 0){var w=[];if(u!==void 0)for(_ of u)_.f&8192||w.push(_);for(;l!==null;)!(l.f&268443648)&&l!==e.fallback&&w.push(l),l=Cl(l.next);var E=w.length;if(E>0){var D=i&4&&s===0?n:null;if(o){for(v=0;v<E;v+=1){var O=w[v].nodes?.a;O?.measure(),O?.capture_size()}for(v=0;v<E;v+=1)w[v].nodes?.a?.set_position();for(v=0;v<E;v+=1)w[v].nodes?.a?.set_transform()}hl(e,w,D)}}o&&et(()=>{if(f!==void 0)for(_ of f)_.nodes?.a?.apply()})}function Tl(e,t,n,r,i,a,o,s){var c=o&1?o&16?or(n):cr(n,!1,!1):null,l=o&2?or(i):null;return{v:c,i:l,e:aa(()=>(a(t,c??n,l??i,s),()=>{e.delete(r)}))}}function El(e,t,n){if(e.nodes)for(var r=e.nodes.start,i=e.nodes.end,a=t&&!(t.f&268435456)?t.nodes.start:n;r!==null;){var o=wr(r);if(ui(a,r),r===i)return;r=o}}function eu(e,t,n){t===null?e.effect.first=n:t.next=n,n===null?e.effect.last=t:n.prev=t}function tu(e,t,...n){var r=new rl(e);ia(()=>{let e=t()??null;r.ensure(e,e&&(t=>e(t,...n)))},C)}function nu(e,t,n,r,i,a){var o=e[re];if(j||o!==n||o===void 0){var s=ul(n,r,a);j&&s===pi(e,`class`)||(s==null?mi(e,`class`):t?e.className=s:ri(e,`class`,s)),e[re]=n}else if(a&&i!==a)for(var c in a){var l=!!a[c];(i==null||l!==!!i[c])&&bi(e,c,l)}return a}function ru(e,t={},n,r){for(var i in n){var a=n[i];t[i]!==a&&(n[i]==null?yi(e,i):vi(e,i,a,r))}}function iu(e,t,n,r){var i=e[ie];if(j||i!==t){var a=pl(t,r);j&&a===pi(e,`style`)||(a==null?mi(e,`style`):function(e,t){e.style.cssText=t}(e,a)),e[ie]=t}else r&&(Array.isArray(r)?(ru(e,n?.[0],r[0]),ru(e,n?.[1],r[1],`important`)):ru(e,n,r));return r}var au=Symbol(`is custom element`),ou=Symbol(`is html`),su=se?`link`:`LINK`;function cu(e){if(j){var t=!1,n=()=>{if(!t){if(t=!0,hi(e,`value`)){var n=e.value;q(e,`value`,null),e.value=n}if(hi(e,`checked`)){var r=e.checked;q(e,`checked`,null),e.checked=r}}};e[oe]=n,et(n),ba()}}function q(e,t,n,r){var i=lu(e);if(!(j&&(i[t]=pi(e,t),t===`src`||t===`srcset`||t===`href`&&oi(e)===su))){var a=i[t];a!==(i[t]=n)&&(n==null?mi(e,t):typeof n!=`string`&&du(e).has(t)?e[t]=n:(!j||typeof n!=`number`&&typeof n!=`boolean`||a!==String(n))&&ri(e,t,n))}}function lu(e){return e[ne]??={[au]:oi(e).includes(`-`),[ou]:lt==null&&e.namespaceURI===`http://www.w3.org/1999/xhtml`}}var uu=new Map;function du(e){var t=pi(e,`is`),n=t||oi(e),r=uu.get(n);if(r)return r;r=new Set,customElements&&(t||n.includes(`-`))&&!customElements.get(t||n.toLowerCase())||uu.set(n,r);for(var i,a=e,s=Element.prototype;s!==a;){for(var c in i=o(a))i[c].set&&c!==`innerHTML`&&c!==`textContent`&&c!==`innerText`&&r.add(c);a=l(a)}return r}function fu(e,t,n=t){var r=new WeakSet;Sa(e,`input`,async i=>{var a=i?e.defaultValue:e.value;if(a=mu(e)?hu(a):a,n(a),bt!==null&&r.add(bt),await Ss(),a!==(a=t())){var o=e.selectionStart,s=e.selectionEnd,c=e.value.length;if(e.value=a??``,s!==null){var l=e.value.length;o===s&&s===c&&l>c?(e.selectionStart=l,e.selectionEnd=l):(e.selectionStart=o,e.selectionEnd=Math.min(s,l))}}}),(j&&e.defaultValue!==e.value||ec(t)==null&&e.value)&&(n(mu(e)?hu(e.value):e.value),bt!==null&&r.add(bt)),ra(()=>{var n=t();e===document.activeElement&&r.has(nn)||mu(e)&&n===hu(e.value)||(e.type!==`date`||n||e.value)&&n!==e.value&&(e.value=n??``)})}function pu(e,t,n=t){Sa(e,`change`,t=>{n(t?e.defaultChecked:e.checked)}),(j&&e.defaultChecked!==e.checked||ec(t)==null)&&n(e.checked),ra(()=>{e.checked=!!t()})}function mu(e){var t=e.type;return t===`number`||t===`range`}function hu(e){return e===``?null:+e}function gu(e,t){return e===t||e?.[k]===t}function _u(e=st(),t,n,r){var i=rt.r,a=io;return function(e){return wi(4,e)}(()=>{var o,s;return ra(()=>{o=s,s=r?.()||[],ec(()=>{gu(n(...s),e)||(t(e,...s),o&&gu(n(...o),e)&&t(null,...o))})}),()=>{let r=a;for(;r!==i&&r.parent!==null&&r.parent.f&33554432;)r=r.parent;let o=()=>{s&&gu(n(...s),e)&&t(null,...s)},c=r.teardown;r.teardown=()=>{o(),c?.()}}}),e}function vu(e=!1){let t=rt,n=t.l.u;if(!n)return;let r=()=>tc(t.s);if(e){let e=0,n={},i=dt(()=>{let r=!1,i=t.s;for(let e in i)i[e]!==n[e]&&(n[e]=i[e],r=!0);return r&&e++,e});r=()=>U(i)}n.b.length&&ea(()=>{yu(t,r),m(n.b)}),Ti(()=>{let e=ec(()=>n.m.map(p));return()=>{for(let t of e)typeof t==`function`&&t()}}),n.a.length&&Ti(()=>{yu(t,r),m(n.a)})}function yu(e,t){if(e.l.s)for(let t of e.l.s)U(t);t()}var bu=!1;function xu(e){var t=bu;try{return bu=!1,[e(),bu]}finally{bu=t}}function Su(e,t,n,r){var i=!P||!!(n&2),o=!!(n&8),s=!!(n&16),c=r,l=!0,u=void 0,d=()=>s&&i?(u??=dt(r),U(u)):(l&&(l=!1,c=s?ec(r):r),c);let f;if(o){var p=k in e||te in e;f=a(e,t)?.set??(p&&t in e?n=>e[t]=n:void 0)}var m,h=!1;o?[m,h]=xu(()=>e[t]):m=e[t],m===void 0&&r!==void 0&&(m=d(),f&&(i&&function(e){throw Error(`https://svelte.dev/e/props_invalid_value`)}({key:t}),f(m)));var g=i?()=>{var n=e[t];return n===void 0?d():(l=!0,n)}:()=>{var n=e[t];return n!==void 0&&(c=void 0),n===void 0?c:n};if(i&&!(n&4))return g;if(f){var _=e.$$legacy;return(function(e,t){return arguments.length>0?((!i||!t||_||h)&&f(t?g():e),e):g()})}var v=(n&1?dt:ft)(g);o&&U(v);var y=io;return(function(e,t){if(arguments.length>0){let n=t?U(v):i&&o?_r(e):e;return R(v,n),c!==void 0&&(c=n),e}return y.f&16384?v.v:U(v)})}function Cu(e){rt===null&&function(e){throw Error(`https://svelte.dev/e/lifecycle_outside_component`)}({name:`onMount`}),P&&rt.l!==null?function(e){var t=e.l;return t.u??={a:[],b:[],m:[]}}(rt).m.push(e):Ti(()=>{let t=ec(e);if(typeof t==`function`)return t})}(function(){if(vr===void 0){vr=window;var e=Element.prototype,t=Node.prototype,n=Text.prototype;yr=a(t,`firstChild`).get,br=a(t,`nextSibling`).get,u(e)&&(e[re]=void 0,e[ne]=null,e[ie]=void 0,e.__e=void 0),u(n)&&(n[ae]=void 0)}})(),typeof window<`u`&&((globalThis.__svelte??={}).v??=new Set).add(`5`);function wu(){let[e,t=``]=location.hash.replace(/^#\/?/,``).split(`?`);return{parts:e.split(`/`).filter(Boolean),query:new URLSearchParams(t)}}var Tu=_r(wu());typeof window<`u`&&window.addEventListener(`hashchange`,()=>{let e=wu();Tu.parts=e.parts,Tu.query=e.query});function Eu(e){let t=`#/`+e.replace(/^#?\/?/,``);location.hash!==t&&(location.hash=t)}function ed(e){return`#/`+e.replace(/^\/?/,``)}var td=[`#ECEDEF`,`#EF5B5B`,`#3DBE7A`,`#F4D35E`,`#F59A3E`,`#4D7CFE`],nd=`parcube.settings.v1`,rd={theme:`dark`,lang:`en`,finish:`gloss`,colors:[...td],letters:!1,lessMotion:!1,lite:!1,sound:!1,vibrate:!1,inspection:!1,puzzle:3,timerPuzzle:3,session:`Session 1`,sessions:[`Session 1`],hints:{},learned:{},lessonStep:{}},J=_r(function(){try{let e=typeof localStorage<`u`?localStorage.getItem(nd):null;if(e)return{...rd,...JSON.parse(e)}}catch{}let e={...rd};return typeof navigator<`u`&&/^fil|^tl/i.test(navigator.language)&&(e.lang=`fil`),e}());function id(){return J.lessMotion||typeof matchMedia<`u`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches}var ad={"app.tagline":`All your cubing essentials`,"nav.home":`Home`,"nav.time":`Time`,"nav.solve":`Solve`,"nav.play":`Play`,"nav.learn":`Learn`,"nav.stats":`Stats`,"nav.lessons":`Lessons`,"nav.timer":`Timer`,"nav.photo":`Photo solve`,"nav.back":`Back to the cube`,"nav.menu":`Menu`,"nav.close":`Close`,soon:`Soon`,"home.eyebrow":`All your cubing essentials`,"home.title":`Every cube tool in one link`,"home.lead":`Time your solves, turn any cube from 2x2 to 7x7 in 3D and learn the algorithms that make you fast.`,"home.start":`Start timing`,"home.solve":`Solve my cube`,"home.sizes":`Every size from 2x2 to 7x7, in 3D`,"home.r1":`Timer`,"home.r1d":`Hold, release, solve. Official scrambles, inspection and your averages.`,"home.r1c":`New best`,"home.r2":`Photo solver`,"home.r2d":`Six photos in, a solution out. We are still teaching it to see colours well.`,"home.r2c":`Coming soon`,"home.r3":`Simulator`,"home.r3d":`2x2 to 7x7, turned by a swipe or your keyboard, solved for you on 2x2 and 3x3.`,"home.r4":`Algorithms`,"home.r4d":`OLL, PLL and F2L, every case drawn and played on a cube.`,"home.r5":`Tutorials`,"home.r5d":`From your first solve to two-look last layer, one idea per screen.`,"home.r5c":`Beginner method · step 3 of 7`,"home.r5s":`Middle layer`,"home.stepsTitle":`Learn your first solve in seven steps`,"home.s1":`Learn the letters`,"home.s1d":`R, U, F and friends. Six letters and an apostrophe are all the notation you need.`,"home.s2":`Follow one step at a time`,"home.s2d":`Each step plays on a 3D cube with the pieces that matter lit up.`,"home.s3":`Let it teach your cube`,"home.s3d":`Scramble the cube on screen and it walks you through the beginner method on that exact scramble.`,"home.faq":`Questions`,"home.q1":`Is it free?`,"home.a1":`Yes. No ads, no account, no paid extras.`,"home.q2":`Where are my times kept?`,"home.a2":`On this device only. Nothing is sent anywhere.`,"home.q3":`Does it work offline?`,"home.a3":`Yes. After your first visit every tool works without internet, and you can install it like an app.`,"home.q4":`When is the photo solver coming?`,"home.a4":`Once it reads sticker colours reliably in ordinary room light. Until then, the simulator can solve any 2x2 or 3x3 you set up.`,"home.closing":`Pick up your cube.`,"home.footer":`parcube · free, no account, works offline`,"lobby.scramble":`Scramble`,"lobby.solveIt":`Solve it`,"lobby.undo":`Undo`,"lobby.reset":`Reset`,"lobby.puzzle":`Puzzle`,"lobby.settings":`Settings`,"lobby.teach":`Teach me this solve`,"lobby.solved":`Solved`,"lobby.scrambled":`Scrambled · turn a layer to start`,"lobby.ready":`Swipe a layer, drag around the cube to look`,"lobby.thinking":`Finding a solution…`,"lobby.playing":`Playing the solution`,"lobby.moves":`{n} moves`,"lobby.no3d":`This browser cannot draw 3D, so the cube cannot turn here. The timer and lessons still work.`,"lobby.rewind":`Big cubes have no solver yet, so this plays your moves back in reverse.`,"lobby.empty":`Your moves show here`,"lobby.best":`best`,"lobby.hint1":`Swipe across a row or column to turn it.`,"lobby.hint2":`Drag on the empty space to spin the cube.`,"lobby.gotIt":`Got it`,"lobby.stop":`Stop`,"lobby.keys":`Keys: R U F L D B, Shift for prime, X Y Z to rotate.`,"drawer.settings":`Settings`,"drawer.language":`Language`,"drawer.theme":`Theme`,"drawer.colors":`Sticker colours`,"drawer.sound":`Sound and vibration`,"drawer.about":`About`,"drawer.finish":`Cube finish`,"theme.dark":`Dark`,"theme.light":`Light`,"theme.system":`Match device`,"finish.gloss":`Gloss`,"finish.matte":`Matte`,"finish.metal":`Metal`,"finish.glass":`Glass`,"set.letters":`Letters on stickers`,"set.lettersD":`Shows W Y G B R O for colour-blind cubers.`,"set.lessMotion":`Less motion`,"set.lite":`Lite 3D`,"set.liteD":`Simpler lighting for older phones.`,"set.sound":`Turn sounds`,"set.vibrate":`Vibrate on turns`,"set.standard":`Standard`,"set.resetColors":`Back to standard`,"set.inspection":`15 second inspection`,"set.inspectionD":`WCA rules: +2 after 15 s, DNF after 17 s.`,"about.body":`parcube is a free cubing hub. No account, no ads, no tracking. Your times stay on this device.`,"about.credits":`Scrambles and solving by cubing.js.`,"timer.hold":`Hold space, or hold anywhere, then let go`,"timer.holdTouch":`Hold anywhere, then let go`,"timer.ready":`Let go to start`,"timer.wait":`Keep holding`,"timer.stop":`Tap any key to stop`,"timer.inspect":`Inspection · hold to start`,"timer.penalty2":`+2`,"timer.dnf":`DNF`,"timer.delete":`Delete`,"timer.best":`Best`,"timer.ao5":`Avg of 5`,"timer.ao12":`Avg of 12`,"timer.ao50":`Avg of 50`,"timer.ao100":`Avg of 100`,"timer.mean":`Mean`,"timer.count":`{n} solves this session · saved on this device`,"timer.newBest":`New best`,"timer.newSession":`New session`,"timer.sessionName":`Session name`,"timer.settings":`Timer settings`,"timer.scrambleNew":`New scramble`,"timer.loading":`Making a scramble…`,"timer.allStats":`All stats`,"timer.empty":`No solves yet. Your first time shows here.`,"timer.undo":`Undo`,"stats.title":`Stats`,"stats.solves":`Solves`,"stats.chart":`Recent solves`,"stats.none":`No solves in this session yet.`,"stats.scramble":`Scramble`,"stats.replay":`Replay on the cube`,"stats.when":`When`,"stats.deleteSession":`Delete session`,"stats.confirmDelete":`Delete every solve in {name}? This cannot be undone.`,"learn.title":`Learn`,"learn.lead":`From your first solve to full CFOP.`,"learn.notation":`Notation`,"learn.beginner":`Beginner method`,"learn.twolook":`Two-look last layer`,"learn.steps":`{n} steps`,"learn.cases":`{n} cases`,"learn.learned":`{n} learned`,"learn.markLearned":`Mark as learned`,learned:`Learned`,"learn.all":`All`,"learn.show":`Show on cube`,"learn.play":`Play`,"learn.pause":`Pause`,"learn.replay":`Again`,"learn.next":`Next`,"learn.prev":`Back`,"learn.done":`Done`,"learn.tryIt":`Try it on the cube`,"learn.algorithms":`Algorithms`,"learn.lessons":`Lessons`,"learn.moves":`{n} moves`,"learn.path":`Your path`,"learn.nextUp":`Next: {name}`,"learn.seeAll":`See all {n} cases`,"learn.tutorial":`Tutorial · {n} steps`,"learn.firstSolve":`Solve your first cube, step by step`,"learn.practise":`Practise on the 3D cube`,"learn.start":`Start`,"learn.continue":`Continue`,"learn.set.pll":`PLL`,"learn.set.oll":`OLL`,"learn.set.f2l":`F2L`,"learn.set.2lll":`2-look OLL and PLL`,"learn.setD.pll":`Move the last layer pieces into place`,"learn.setD.oll":`Turn the whole top yellow in one look`,"learn.setD.f2l":`Pair a corner and an edge, then slot them`,"learn.setD.2lll":`Sixteen algorithms for a full last layer`,"learn.allDone":`Everything learned. Time to get fast.`,"learn.case":`Case`,"learn.yellowUp":`Yellow on top, green in front`,"learn.stepOf":`Step {i} of {n}`,"learn.unlearn":`Learned`,"learn.notFound":`That case does not exist.`,"solve.title":`Photo solver`,"solve.lead":`Six photos of your cube, then a solution played move by move. It is not ready yet.`,"solve.why":`We will turn it on once it reads sticker colours reliably in ordinary room light. Until then, set up your scramble on the 3D cube and press Solve it.`,"solve.open":`Open the 3D cube`,"solve.scan":`Scan and play`,"solve.scanD":`Scan your real cube into the simulator. Also coming soon.`,"nf.title":`This page does not exist`,"nf.back":`Go home`,"share.button":`Share`,"share.copied":`Image saved`,"share.text":`My {puzzle} time on parcube`,"teach.title":`Teach me this solve`,"teach.intro":`Hold the cube with white on the bottom. We will solve it one stage at a time.`,"teach.stage":`Stage {i} of {n}`,"teach.doThis":`Do these moves`,"teach.skip":`Already done here`,"teach.finished":`Solved. That is the whole beginner method.`,"teach.only3":`Teach me works on the 3x3. Switch to 3x3 to try it.`,"teach.hold":`Hold the cube`,"teach.holdD":`Turn the whole cube so white is on the bottom and green faces you.`,"stage.cross":`White cross`,"stage.corners":`White corners`,"stage.middle":`Middle layer`,"stage.ycross":`Yellow cross`,"stage.yedges":`Yellow edges`,"stage.cplace":`Place the corners`,"stage.ctwist":`Twist the corners`,"hint.dismiss":`Got it`,"install.title":`Install parcube`,"install.body":`Open it like an app, even offline.`,"install.button":`Install`},od={"app.tagline":`Lahat ng kailangan mo sa cube`,"nav.home":`Home`,"nav.time":`Oras`,"nav.solve":`Lutas`,"nav.play":`Laro`,"nav.learn":`Aral`,"nav.stats":`Stats`,"nav.lessons":`Aralin`,"nav.timer":`Timer`,"nav.photo":`Lutas sa litrato`,"nav.back":`Balik sa cube`,"nav.menu":`Menu`,"nav.close":`Isara`,soon:`Malapit na`,"home.eyebrow":`Lahat ng kailangan mo sa cube`,"home.title":`Lahat ng cube tool sa iisang link`,"home.lead":`I-time ang mga solve mo, paikutin ang kahit anong cube mula 2x2 hanggang 7x7 sa 3D, at aralin ang mga algorithm na magpapabilis sa iyo.`,"home.start":`Magsimulang mag-time`,"home.solve":`Lutasin ang cube ko`,"home.sizes":`Bawat laki mula 2x2 hanggang 7x7, sa 3D`,"home.r1":`Timer`,"home.r1d":`Pindutin, bitawan, lutasin. Opisyal na scramble, inspection at ang mga average mo.`,"home.r1c":`Bagong best`,"home.r2":`Photo solver`,"home.r2d":`Anim na litrato, isang solusyon. Tinuturuan pa namin itong makakita nang tama ng kulay.`,"home.r2c":`Malapit na`,"home.r3":`Simulator`,"home.r3d":`2x2 hanggang 7x7, pinapaikot sa swipe o keyboard, nilulutas para sa iyo sa 2x2 at 3x3.`,"home.r4":`Mga algorithm`,"home.r4d":`OLL, PLL at F2L, bawat case may larawan at pinapakita sa cube.`,"home.r5":`Mga aralin`,"home.r5d":`Mula sa unang solve mo hanggang two-look last layer, isang ideya bawat screen.`,"home.r5c":`Beginner method · hakbang 3 ng 7`,"home.r5s":`Gitnang layer`,"home.stepsTitle":`Aralin ang unang solve mo sa pitong hakbang`,"home.s1":`Aralin ang mga titik`,"home.s1d":`R, U, F at iba pa. Anim na titik at isang kudlit lang ang kailangan mo.`,"home.s2":`Isang hakbang sa bawat pagkakataon`,"home.s2d":`Bawat hakbang ay pinapakita sa 3D cube, nakailaw ang mga pirasong mahalaga.`,"home.s3":`Hayaan itong turuan ang cube mo`,"home.s3d":`I-scramble ang cube sa screen at gagabayan ka nito sa beginner method sa mismong scramble na iyon.`,"home.faq":`Mga tanong`,"home.q1":`Libre ba ito?`,"home.a1":`Oo. Walang ads, walang account, walang bayad na extra.`,"home.q2":`Saan naka-save ang mga oras ko?`,"home.a2":`Sa device na ito lang. Walang ipinapadala kahit saan.`,"home.q3":`Gumagana ba offline?`,"home.a3":`Oo. Pagkatapos ng unang bisita mo, gumagana ang lahat kahit walang internet, at puwede mo itong i-install na parang app.`,"home.q4":`Kailan darating ang photo solver?`,"home.a4":`Kapag maayos na nitong nababasa ang kulay ng sticker sa karaniwang ilaw sa kuwarto. Habang wala pa, kaya ng simulator na lutasin ang kahit anong 2x2 o 3x3 na ise-set up mo.`,"home.closing":`Hawakan mo na ang cube mo.`,"home.footer":`parcube · libre, walang account, gumagana offline`,"lobby.scramble":`Scramble`,"lobby.solveIt":`Lutasin`,"lobby.undo":`Undo`,"lobby.reset":`Reset`,"lobby.puzzle":`Puzzle`,"lobby.settings":`Settings`,"lobby.teach":`Turuan mo ako`,"lobby.solved":`Lutas na`,"lobby.scrambled":`Na-scramble · paikutin ang isang layer para magsimula`,"lobby.ready":`I-swipe ang isang layer, i-drag sa paligid para tumingin`,"lobby.thinking":`Naghahanap ng solusyon…`,"lobby.playing":`Pinapakita ang solusyon`,"lobby.moves":`{n} galaw`,"lobby.no3d":`Hindi kaya ng browser na ito ang 3D, kaya hindi maiikot dito ang cube. Gumagana pa rin ang timer at mga aralin.`,"lobby.rewind":`Wala pang solver ang malalaking cube, kaya ibinabalik nito ang mga galaw mo nang pabaligtad.`,"lobby.empty":`Dito lalabas ang mga galaw mo`,"lobby.best":`best`,"lobby.hint1":`I-swipe ang isang hanay para paikutin ito.`,"lobby.hint2":`I-drag sa bakanteng espasyo para ikutin ang buong cube.`,"lobby.gotIt":`Sige`,"lobby.stop":`Itigil`,"lobby.keys":`Keys: R U F L D B, Shift para sa prime, X Y Z para iikot.`,"drawer.settings":`Settings`,"drawer.language":`Wika`,"drawer.theme":`Tema`,"drawer.colors":`Kulay ng sticker`,"drawer.sound":`Tunog at vibrate`,"drawer.about":`Tungkol`,"drawer.finish":`Finish ng cube`,"theme.dark":`Madilim`,"theme.light":`Maliwanag`,"theme.system":`Kapareho ng device`,"set.letters":`Titik sa sticker`,"set.lettersD":`Pinapakita ang W Y G B R O para sa mga color-blind.`,"set.lessMotion":`Bawasan ang galaw`,"set.lite":`Lite 3D`,"set.liteD":`Mas simpleng ilaw para sa lumang phone.`,"set.sound":`Tunog sa pag-ikot`,"set.vibrate":`Vibrate sa pag-ikot`,"set.standard":`Standard`,"set.resetColors":`Ibalik sa standard`,"set.inspection":`15 segundong inspection`,"set.inspectionD":`Patakaran ng WCA: +2 lampas 15 s, DNF lampas 17 s.`,"about.body":`Ang parcube ay libreng cubing hub. Walang account, walang ads, walang tracking. Sa device na ito lang ang mga oras mo.`,"about.credits":`Scramble at solving gamit ang cubing.js.`,"timer.hold":`Pindutin nang matagal ang space o kahit saan, tapos bitawan`,"timer.holdTouch":`Pindutin nang matagal kahit saan, tapos bitawan`,"timer.ready":`Bitawan para magsimula`,"timer.wait":`Huwag munang bitawan`,"timer.stop":`Pindutin ang kahit anong key para huminto`,"timer.inspect":`Inspection · pindutin nang matagal para magsimula`,"timer.delete":`Burahin`,"timer.best":`Best`,"timer.ao5":`Avg ng 5`,"timer.ao12":`Avg ng 12`,"timer.ao50":`Avg ng 50`,"timer.ao100":`Avg ng 100`,"timer.mean":`Mean`,"timer.count":`{n} solve sa session na ito · naka-save sa device na ito`,"timer.newBest":`Bagong best`,"timer.newSession":`Bagong session`,"timer.sessionName":`Pangalan ng session`,"timer.settings":`Settings ng timer`,"timer.scrambleNew":`Bagong scramble`,"timer.loading":`Gumagawa ng scramble…`,"timer.allStats":`Lahat ng stats`,"timer.empty":`Wala pang solve. Dito lalabas ang unang oras mo.`,"timer.undo":`Undo`,"stats.title":`Stats`,"stats.solves":`Mga solve`,"stats.chart":`Mga huling solve`,"stats.none":`Wala pang solve sa session na ito.`,"stats.scramble":`Scramble`,"stats.replay":`Ulitin sa cube`,"stats.when":`Kailan`,"stats.deleteSession":`Burahin ang session`,"stats.confirmDelete":`Burahin lahat ng solve sa {name}? Hindi na ito maibabalik.`,"learn.title":`Aral`,"learn.lead":`Mula sa unang solve mo hanggang buong CFOP.`,"learn.notation":`Notation`,"learn.beginner":`Beginner method`,"learn.twolook":`Two-look last layer`,"learn.steps":`{n} hakbang`,"learn.cases":`{n} case`,"learn.learned":`{n} natutunan`,"learn.markLearned":`Markahang natutunan`,learned:`Natutunan`,"learn.all":`Lahat`,"learn.show":`Ipakita sa cube`,"learn.play":`Play`,"learn.pause":`Pause`,"learn.replay":`Ulit`,"learn.next":`Susunod`,"learn.prev":`Bumalik`,"learn.done":`Tapos`,"learn.tryIt":`Subukan sa cube`,"learn.algorithms":`Mga algorithm`,"learn.lessons":`Mga aralin`,"learn.moves":`{n} galaw`,"solve.title":`Photo solver`,"solve.lead":`Anim na litrato ng cube mo, tapos isang solusyon na pinapakita galaw bawat galaw. Hindi pa ito handa.`,"solve.why":`Bubuksan namin ito kapag maayos na nitong nababasa ang kulay sa karaniwang ilaw. Habang wala pa, i-set up ang scramble mo sa 3D cube at pindutin ang Lutasin.`,"solve.open":`Buksan ang 3D cube`,"solve.scan":`Scan and play`,"solve.scanD":`I-scan ang totoong cube mo papunta sa simulator. Malapit na rin.`,"nf.title":`Walang ganitong page`,"nf.back":`Pumunta sa home`,"share.button":`I-share`,"share.copied":`Na-save ang larawan`,"share.text":`Ang oras ko sa {puzzle} sa parcube`,"teach.title":`Turuan mo ako`,"teach.intro":`Hawakan ang cube na puti sa ilalim. Lulutasin natin ito nang paisa-isang yugto.`,"teach.stage":`Yugto {i} ng {n}`,"teach.doThis":`Gawin ang mga galaw na ito`,"teach.skip":`Tapos na ito rito`,"teach.finished":`Lutas na. Iyan ang buong beginner method.`,"teach.only3":`Sa 3x3 lang gumagana ang Turuan mo ako. Lumipat sa 3x3 para subukan.`,"teach.hold":`Hawakan ang cube`,"teach.holdD":`Iikot ang buong cube para puti ang nasa ilalim at berde ang nakaharap sa iyo.`,"stage.cross":`Puting cross`,"stage.corners":`Puting kanto`,"stage.middle":`Gitnang layer`,"stage.ycross":`Dilaw na cross`,"stage.yedges":`Dilaw na gilid`,"stage.cplace":`Ilagay ang mga kanto`,"stage.ctwist":`Pihitin ang mga kanto`,"hint.dismiss":`Sige`,"install.title":`I-install ang parcube`,"install.body":`Buksan na parang app, kahit offline.`,"install.button":`I-install`,"learn.path":`Ang landas mo`,"learn.nextUp":`Susunod: {name}`,"learn.seeAll":`Tingnan ang lahat ng {n} case`,"learn.tutorial":`Tutorial · {n} hakbang`,"learn.firstSolve":`Lutasin ang una mong cube, hakbang-hakbang`,"learn.practise":`Magsanay sa 3D cube`,"learn.start":`Simulan`,"learn.continue":`Ituloy`,"learn.set.2lll":`Two-look last layer`,"learn.setD.pll":`Ilipat sa lugar ang mga piraso ng huling layer`,"learn.setD.oll":`Gawing dilaw ang buong taas sa isang tingin`,"learn.setD.f2l":`Ipares ang kanto at gilid, tapos ipasok`,"learn.setD.2lll":`Labing-anim na algorithm para sa buong huling layer`,"learn.allDone":`Natutunan mo na lahat. Oras na para bumilis.`,"learn.case":`Case`,"learn.yellowUp":`Dilaw sa taas, berde sa harap`,"learn.stepOf":`Hakbang {i} ng {n}`,"learn.unlearn":`Natutunan`,"learn.notFound":`Walang ganyang case.`};function Y(e,t){let n=(J.lang===`fil`?od[e]:void 0)??ad[e]??e;if(t)for(let[e,r]of Object.entries(t))n=n.replace(`{${e}}`,String(r));return n}var sd=Sc(`<polygon stroke-linejoin="round" stroke-width="3"></polygon>`),cd=Sc(`<svg viewBox="0 0 120 120" aria-hidden="true" class="mark svelte-1hwge53"></svg>`);function ld(e,t){at(t,!0);let n=Su(t,`size`,3,28),r=(e,t,n)=>`${(60+(e-n)*.866*46).toFixed(1)},${(64+(e+n)*.5*46-t*46).toFixed(1)}`,i=[{o:[0,1,0],a:[1,0,0],b:[0,0,1],sh:1},{o:[0,1,1],a:[1,0,0],b:[0,-1,0],sh:.78},{o:[1,1,1],a:[0,0,-1],b:[0,-1,0],sh:.62}],a=[],o=.09;i.forEach((e,t)=>{let n=(t,n)=>r(e.o[0]+e.a[0]*t+e.b[0]*n,e.o[1]+e.a[1]*t+e.b[1]*n,e.o[2]+e.a[2]*t+e.b[2]*n);for(let e=0;e<3;e++)for(let r=0;r<3;r++){let i=(r+o)/3,s=(r+1-o)/3,c=(e+o)/3,l=(e+1-o)/3,u=t===0&&e===2&&r===2||t===1&&e===0&&r===2||t===2&&e===0&&r===0;a.push({pts:[n(i,c),n(s,c),n(s,l),n(i,l)].join(` `),cls:u?`o${t}`:`d${t}`})}});var s=cd();Sl(s,21,()=>a,ml,(e,t)=>{var n=sd();H(()=>{var e;q(n,`points`,U(t).pts),nu(n,0,typeof(e=U(t).cls)==`object`?cl(e):e??``,`svelte-1hwge53`)}),G(e,n)}),N(s),H(()=>{q(s,`width`,n()),q(s,`height`,n())}),G(e,s),ot()}var ud={home:`M4 11l8-7 8 7v9H4z`,time:`M12 8v5l3 2M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM10 2h4`,solve:`M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 12h6`,play:`M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5`,learn:`M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z`,gear:`M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z`,undo:`M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3`,reset:`M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5`,stats:`M4 20V10M10 20V4M16 20v-7M22 20H2`,grid:`M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z`,menu:`M4 7h16M4 12h16M4 17h10`,arrow:`M5 12h14M13 6l6 6-6 6`,back:`M19 12H5M11 6l-6 6 6 6`,close:`M6 6l12 12M18 6L6 18`,check:`M5 12.5l4.5 4.5L19 7`,playTri:`M8 5.5v13l11-6.5z`,pause:`M8 5v14M16 5v14`,share:`M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6`,sliders:`M4 7h9M17 7h3M4 17h3M11 17h9M16 7a2 2 0 1 0-4 0 2 2 0 0 0 4 0zM10 17a2 2 0 1 0-4 0 2 2 0 0 0 4 0z`,plus:`M12 5v14M5 12h14`,chevron:`M9 6l6 6-6 6`,chevronDown:`M6 9l6 6 6-6`,camera:`M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z`,sound:`M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11`,globe:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z`,moon:`M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z`,palette:`M12 21a9 9 0 1 1 9-9c0 2-1.5 3-3 3h-2a2 2 0 0 0-1.5 3.3A1.7 1.7 0 0 1 12 21zM7.5 11.5h.01M10 7.5h.01M15 7.5h.01`,info:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01`,trash:`M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3`,keyboard:`M3 7h18v10H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10`,sparkle:`M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6z`},dd=Sc(`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path></path></svg>`);function X(e,t){let n=Su(t,`size`,3,22),r=Su(t,`stroke`,3,1.6),i=Su(t,`fill`,3,!1);var a=dd(),o=B(a);H(()=>{q(a,`width`,n()),q(a,`height`,n()),q(a,`fill`,i()?`currentColor`:`none`),q(a,`stroke-width`,r()),q(o,`d`,ud[t.name])}),G(e,a)}var fd=W(`<a> </a>`),pd=W(`<header class="nav svelte-1jnx671"><a class="brand svelte-1jnx671" aria-label="parcube home"><!><span>parcube</span></a> <nav aria-label="Main" class="svelte-1jnx671"></nav> <a class="btn small cta svelte-1jnx671"> <span class="dot svelte-1jnx671"><!></span></a></header>`);function md(e,t){at(t,!0);let n=L(()=>[{id:``,label:Y(`nav.home`),on:t.page===``&&!t.isLobby},{id:`timer`,label:Y(`nav.time`),on:t.page===`timer`||t.page===`stats`},{id:`solve`,label:Y(`nav.solve`),on:t.page===`solve`},{id:`play`,label:Y(`nav.play`),on:t.isLobby},{id:`learn`,label:Y(`nav.learn`),on:t.page===`learn`}]);var r=pd(),i=z(r);ld(z(i),{size:30}),_e(),N(i);var a=V(i,2);Sl(a,21,()=>U(n),ml,(e,t)=>{var n=fd();let r;var i=B(n,!0);H(e=>{q(n,`href`,e),q(n,`aria-current`,U(t).on?`page`:void 0),r=nu(n,1,`svelte-1jnx671`,null,r,{on:U(t).on}),K(i,U(t).label)},[()=>ed(U(t).id)]),G(e,n)}),N(a);var o=V(a,2),s=z(o,!0),c=V(s);X(z(c),{name:`arrow`,size:14,stroke:2.2}),N(c),N(o),N(r),H((e,t,n)=>{q(i,`href`,e),q(o,`href`,t),K(s,n)},[()=>ed(``),()=>ed(`timer`),()=>Y(`home.start`)]),G(e,r),ot()}P=!0;var hd=W(`<a class="back svelte-11nn9m0"><!> </a>`);function gd(e,t){at(t,!1),vu();var n=hd(),r=z(n);X(r,{name:`play`,size:20});var i=V(r,1,!0);N(n),H((e,t)=>{q(n,`href`,e),K(i,t)},[()=>ed(`play`),()=>Y(`nav.back`)]),G(e,n),ot()}var _d=1e3,vd=1001,yd=1002,bd=1003,xd=1004,Sd=1005,Cd=1006,wd=1007,Td=1008,Ed=1009,ef=1010,tf=1011,nf=1012,rf=1013,af=1014,of=1015,sf=1016,cf=1017,lf=1018,uf=1020,df=35902,ff=35899,pf=1021,mf=1022,hf=1023,gf=1026,_f=1027,vf=1028,yf=1029,bf=1030,xf=1031,Sf=1033,Cf=33776,wf=33777,Tf=33778,Ef=33779,ep=35840,tp=35841,np=35842,rp=35843,ip=36196,ap=37492,op=37496,sp=37488,cp=37489,lp=37490,up=37491,dp=37808,fp=37809,pp=37810,mp=37811,hp=37812,gp=37813,_p=37814,vp=37815,yp=37816,bp=37817,xp=37818,Sp=37819,Cp=37820,wp=37821,Tp=36492,Ep=36494,em=36495,tm=36283,nm=36284,rm=36285,im=36286,am=2300,om=2301,sm=2302,cm=2303,lm=2400,um=2401,dm=2402,fm=3200,pm=`srgb`,mm=`srgb-linear`,hm=`linear`,gm=`srgb`,_m=7680,vm=35044,ym=2e3;function bm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function xm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Sm(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Cm(){let e=Sm(`canvas`);return e.style.display=`block`,e}var wm={};function Tm(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Em(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function eh(...e){e=Em(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function th(...e){e=Em(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nh(...e){let t=e.join(` `);t in wm||(wm[t]=!0,eh(...e))}function rh(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ih={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ah=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},oh=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sh=Math.PI/180,ch=180/Math.PI;function lh(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(oh[e&255]+oh[e>>8&255]+oh[e>>16&255]+oh[e>>24&255]+`-`+oh[t&255]+oh[t>>8&255]+`-`+oh[t>>16&15|64]+oh[t>>24&255]+`-`+oh[n&63|128]+oh[n>>8&255]+`-`+oh[n>>16&255]+oh[n>>24&255]+oh[r&255]+oh[r>>8&255]+oh[r>>16&255]+oh[r>>24&255]).toLowerCase()}function uh(e,t,n){return Math.max(t,Math.min(n,e))}function dh(e,t){return(e%t+t)%t}function fh(e,t,n){return(1-n)*e+n*t}function ph(e){return 2**Math.floor(Math.log2(e))}function mh(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function hh(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mh(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function gh(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mh(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=uh(this.x,e.x,t.x),this.y=uh(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=uh(this.x,e,t),this.y=uh(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(uh(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(uh(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_h=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:eh(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(uh(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=uh(this.x,e.x,t.x),this.y=uh(this.y,e.y,t.y),this.z=uh(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=uh(this.x,e,t),this.y=uh(this.y,e,t),this.z=uh(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(uh(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vh.copy(this).projectOnVector(e),this.sub(vh)}reflect(e){return this.sub(vh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(uh(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vh=new Q,yh=new _h,bh=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nh(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(xh.makeScale(e,t)),this}rotate(e){return nh(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(xh.makeRotation(-e)),this}translate(e,t){return nh(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(xh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xh=new bh,Sh=new bh().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new bh().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),wh=function(){let e={enabled:!0,workingColorSpace:mm,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Th(e.r),e.g=Th(e.g),e.b=Th(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Eh(e.r),e.g=Eh(e.g),e.b=Eh(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?hm:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mm]:{primaries:t,whitePoint:r,transfer:hm,toXYZ:Sh,fromXYZ:Ch,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pm},outputColorSpaceConfig:{drawingBufferColorSpace:pm}},[pm]:{primaries:t,whitePoint:r,transfer:gm,toXYZ:Sh,fromXYZ:Ch,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pm}}}),e}();function Th(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Eh(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var eg,tg=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{eg===void 0&&(eg=Sm(`canvas`)),eg.width=e.width,eg.height=e.height;let t=eg.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=eg}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Sm(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Th(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Th(t[e]/255)*255):t[e]=Th(t[e]);return{data:t,width:e.width,height:e.height}}return eh(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ng=0,rg=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=lh(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ig(r[t].image)):e.push(ig(r[t]))}else e=ig(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ig(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?tg.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(eh(`Texture: Unable to serialize Texture.`),{})}var ag=0,og=new Q,sg=class e extends ah{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=vd,i=vd,a=Cd,o=Td,s=hf,c=Ed,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=lh(),this.name=``,this.source=new rg(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bh,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(og).x}get height(){return this.source.getSize(og).y}get depth(){return this.source.getSize(og).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){eh(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?eh(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _d:e.x-=Math.floor(e.x);break;case vd:e.x=e.x<0?0:1;break;case yd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case _d:e.y-=Math.floor(e.y);break;case vd:e.y=e.y<0?0:1;break;case yd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sg.DEFAULT_IMAGE=null,sg.DEFAULT_MAPPING=300,sg.DEFAULT_ANISOTROPY=1;var cg=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=uh(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=uh(this.x,e.x,t.x),this.y=uh(this.y,e.y,t.y),this.z=uh(this.z,e.z,t.z),this.w=uh(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=uh(this.x,e,t),this.y=uh(this.y,e,t),this.z=uh(this.z,e,t),this.w=uh(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(uh(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lg=class extends ah{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cd,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new cg(0,0,e,t),this.scissorTest=!1,this.viewport=new cg(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new sg({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cd,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new rg(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ug=class extends lg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},dg=class extends sg{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bd,this.minFilter=bd,this.wrapR=vd,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},fg=class extends sg{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bd,this.minFilter=bd,this.wrapR=vd,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},pg=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/mg.setFromMatrixColumn(e,0).length(),i=1/mg.setFromMatrixColumn(e,1).length(),a=1/mg.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gg,e,_g)}lookAt(e,t,n){let r=this.elements;return bg.subVectors(e,t),bg.lengthSq()===0&&(bg.z=1),bg.normalize(),vg.crossVectors(n,bg),vg.lengthSq()===0&&(Math.abs(n.z)===1?bg.x+=1e-4:bg.z+=1e-4,bg.normalize(),vg.crossVectors(n,bg)),vg.normalize(),yg.crossVectors(bg,vg),r[0]=vg.x,r[4]=yg.x,r[8]=bg.x,r[1]=vg.y,r[5]=yg.y,r[9]=bg.y,r[2]=vg.z,r[6]=yg.z,r[10]=bg.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],ne=r[3],re=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*ee+c*ne,i[4]=a*S+o*E+s*k+c*re,i[8]=a*C+o*D+s*A+c*ie,i[12]=a*w+o*O+s*te+c*ae,i[1]=l*x+u*T+d*ee+f*ne,i[5]=l*S+u*E+d*k+f*re,i[9]=l*C+u*D+d*A+f*ie,i[13]=l*w+u*O+d*te+f*ae,i[2]=p*x+m*T+h*ee+g*ne,i[6]=p*S+m*E+h*k+g*re,i[10]=p*C+m*D+h*A+g*ie,i[14]=p*w+m*O+h*te+g*ae,i[3]=_*x+v*T+y*ee+b*ne,i[7]=_*S+v*E+y*k+b*re,i[11]=_*C+v*D+y*A+b*ie,i[15]=_*w+v*O+y*te+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=mg.set(r[0],r[1],r[2]).length(),o=mg.set(r[4],r[5],r[6]).length(),s=mg.set(r[8],r[9],r[10]).length();i<0&&(a=-a),hg.copy(this);let c=1/a,l=1/o,u=1/s;return hg.elements[0]*=c,hg.elements[1]*=c,hg.elements[2]*=c,hg.elements[4]*=l,hg.elements[5]*=l,hg.elements[6]*=l,hg.elements[8]*=u,hg.elements[9]*=u,hg.elements[10]*=u,t.setFromRotationMatrix(hg),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ym,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ym,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mg=new Q,hg=new pg,gg=new Q(0,0,0),_g=new Q(1,1,1),vg=new Q,yg=new Q,bg=new Q,xg=new pg,Sg=new _h,Cg=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(uh(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-uh(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(uh(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-uh(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(uh(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-uh(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:eh(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sg.setFromEuler(this),this.setFromQuaternion(Sg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cg.DEFAULT_ORDER=`XYZ`;var wg=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Tg=0,Eg=new Q,e_=new _h,t_=new pg,n_=new Q,r_=new Q,i_=new Q,a_=new _h,o_=new Q(1,0,0),s_=new Q(0,1,0),c_=new Q(0,0,1),l_={type:`added`},u_={type:`removed`},d_={type:`childadded`,child:null},f_={type:`childremoved`,child:null},p_=!0,m_=!0,h_=class e extends ah{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=lh(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Q,n=new Cg,r=new _h,i=new Q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pg},normalMatrix:{value:new bh}}),this.matrix=new pg,this.matrixWorld=new pg,this.matrixAutoUpdate=p_,this.matrixWorldAutoUpdate=m_,this.matrixWorldNeedsUpdate=!1,this.layers=new wg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return e_.setFromAxisAngle(e,t),this.quaternion.multiply(e_),this}rotateOnWorldAxis(e,t){return e_.setFromAxisAngle(e,t),this.quaternion.premultiply(e_),this}rotateX(e){return this.rotateOnAxis(o_,e)}rotateY(e){return this.rotateOnAxis(s_,e)}rotateZ(e){return this.rotateOnAxis(c_,e)}translateOnAxis(e,t){return Eg.copy(e).applyQuaternion(this.quaternion),this.position.add(Eg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(o_,e)}translateY(e){return this.translateOnAxis(s_,e)}translateZ(e){return this.translateOnAxis(c_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(t_.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?n_.copy(e):n_.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),r_.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?t_.lookAt(r_,n_,this.up):t_.lookAt(n_,r_,this.up),this.quaternion.setFromRotationMatrix(t_),r&&(t_.extractRotation(r.matrixWorld),e_.setFromRotationMatrix(t_),this.quaternion.premultiply(e_.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(th(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(l_),d_.child=e,this.dispatchEvent(d_),d_.child=null):th(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u_),f_.child=e,this.dispatchEvent(f_),f_.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),t_.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),t_.multiply(e.parent.matrixWorld)),e.applyMatrix4(t_),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(l_),d_.child=e,this.dispatchEvent(d_),d_.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(r_,e,i_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(r_,a_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nh(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),p_}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nh(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),p_=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nh(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),m_}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nh(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),m_=e}};h_.DEFAULT_UP=new Q(0,1,0);var g_=class extends h_{constructor(){super(),this.isGroup=!0,this.type=`Group`}},__={type:`move`},v_=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new g_,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new g_,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new g_,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(__)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new g_;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},y_={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},b_={h:0,s:0,l:0},x_={h:0,s:0,l:0};function S_(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var C_=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pm){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wh.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=wh.workingColorSpace){return this.r=e,this.g=t,this.b=n,wh.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=wh.workingColorSpace){if(e=dh(e,1),t=uh(t,0,1),n=uh(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=S_(i,r,e+1/3),this.g=S_(i,r,e),this.b=S_(i,r,e-1/3)}return wh.colorSpaceToWorking(this,r),this}setStyle(e,t=pm){function n(t){t!==void 0&&parseFloat(t)<1&&eh(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:eh(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);eh(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pm){let n=y_[e.toLowerCase()];return n===void 0?eh(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Th(e.r),this.g=Th(e.g),this.b=Th(e.b),this}copyLinearToSRGB(e){return this.r=Eh(e.r),this.g=Eh(e.g),this.b=Eh(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pm){return wh.workingToColorSpace(w_.copy(this),e),Math.round(uh(w_.r*255,0,255))*65536+Math.round(uh(w_.g*255,0,255))*256+Math.round(uh(w_.b*255,0,255))}getHexString(e=pm){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wh.workingColorSpace){wh.workingToColorSpace(w_.copy(this),t);let n=w_.r,r=w_.g,i=w_.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=wh.workingColorSpace){return wh.workingToColorSpace(w_.copy(this),t),e.r=w_.r,e.g=w_.g,e.b=w_.b,e}getStyle(e=pm){wh.workingToColorSpace(w_.copy(this),e);let t=w_.r,n=w_.g,r=w_.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(b_),this.setHSL(b_.h+e,b_.s+t,b_.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(b_),e.getHSL(x_),b_.s===0&&(b_.h=x_.h),x_.s===0&&(x_.h=b_.h);let n=fh(b_.h,x_.h,t),r=fh(b_.s,x_.s,t),i=fh(b_.l,x_.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},w_=new C_;C_.NAMES=y_;var T_=class extends h_{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cg,this.environmentIntensity=1,this.environmentRotation=new Cg,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},E_=new Q,e1=new Q,t1=new Q,n1=new Q,r1=new Q,i1=new Q,a1=new Q,o1=new Q,s1=new Q,c1=new Q,l1=new cg,u1=new cg,d1=new cg,f1=class e{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),E_.subVectors(e,t),r.cross(E_);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){E_.subVectors(r,t),e1.subVectors(n,t),t1.subVectors(e,t);let a=E_.dot(E_),o=E_.dot(e1),s=E_.dot(t1),c=e1.dot(e1),l=e1.dot(t1),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,n1)!==null&&n1.x>=0&&n1.y>=0&&n1.x+n1.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,n1)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,n1.x),s.addScaledVector(a,n1.y),s.addScaledVector(o,n1.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return l1.setScalar(0),u1.setScalar(0),d1.setScalar(0),l1.fromBufferAttribute(e,t),u1.fromBufferAttribute(e,n),d1.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(l1,i.x),a.addScaledVector(u1,i.y),a.addScaledVector(d1,i.z),a}static isFrontFacing(e,t,n,r){return E_.subVectors(n,t),e1.subVectors(e,t),E_.cross(e1).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return E_.subVectors(this.c,this.b),e1.subVectors(this.a,this.b),E_.cross(e1).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;r1.subVectors(r,n),i1.subVectors(i,n),o1.subVectors(e,n);let s=r1.dot(o1),c=i1.dot(o1);if(s<=0&&c<=0)return t.copy(n);s1.subVectors(e,r);let l=r1.dot(s1),u=i1.dot(s1);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(r1,a);c1.subVectors(e,i);let f=r1.dot(c1),p=i1.dot(c1);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(i1,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return a1.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(a1,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(r1,a).addScaledVector(i1,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},p1=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(h1.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(h1.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=h1.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,h1):h1.fromBufferAttribute(r,t),h1.applyMatrix4(e.matrixWorld),this.expandByPoint(h1);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),g1.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),g1.copy(e.boundingBox)),g1.applyMatrix4(e.matrixWorld),this.union(g1)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,h1),h1.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(C1),w1.subVectors(this.max,C1),_1.subVectors(e.a,C1),v1.subVectors(e.b,C1),y1.subVectors(e.c,C1),!t0(e0,_1,v1,y1,w1)))return!1;b1.subVectors(v1,_1),x1.subVectors(y1,v1),S1.subVectors(_1,y1);let t=[0,-b1.z,b1.y,0,-x1.z,x1.y,0,-S1.z,S1.y,b1.z,0,-b1.x,x1.z,0,-x1.x,S1.z,0,-S1.x,-b1.y,b1.x,0,-x1.y,x1.x,0,-S1.y,S1.x,0];return t0(t,_1,v1,y1,w1)?(T1.crossVectors(b1,x1),t=[T1.x,T1.y,T1.z],t0(t,_1,v1,y1,w1)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,h1).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(h1).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(m1[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),m1[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),m1[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),m1[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),m1[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),m1[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),m1[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),m1[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(m1)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},m1=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],h1=new Q,g1=new p1,_1=new Q,v1=new Q,y1=new Q,b1=new Q,x1=new Q,S1=new Q,C1=new Q,w1=new Q,T1=new Q,E1=new Q,e0=[1,0,0,0,1,0,0,0,1];function t0(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){E1.fromArray(e,a);let o=i.x*Math.abs(E1.x)+i.y*Math.abs(E1.y)+i.z*Math.abs(E1.z),s=t.dot(E1),c=n.dot(E1),l=r.dot(E1);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var n0=new Q,r0=new Z,i0=0,a0=class extends ah{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i0++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vm,this.updateRanges=[],this.gpuType=of,this.version=0,this._normalizationScale=e===void 0?void 0:mh(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)r0.fromBufferAttribute(this,t),r0.applyMatrix3(e),this.setXY(t,r0.x,r0.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)n0.fromBufferAttribute(this,t),n0.applyMatrix3(e),this.setXYZ(t,n0.x,n0.y,n0.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)n0.fromBufferAttribute(this,t),n0.applyMatrix4(e),this.setXYZ(t,n0.x,n0.y,n0.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)n0.fromBufferAttribute(this,t),n0.applyNormalMatrix(e),this.setXYZ(t,n0.x,n0.y,n0.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)n0.fromBufferAttribute(this,t),n0.transformDirection(e),this.setXYZ(t,n0.x,n0.y,n0.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?hh(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?gh(e,this.array):Math.round(e*t)}},o0=class extends a0{constructor(e,t,n){super(new Uint16Array(e),t,n)}},s0=class extends a0{constructor(e,t,n){super(new Uint32Array(e),t,n)}},c0=class extends a0{constructor(e,t,n){super(new Float32Array(e),t,n)}},l0=new p1,u0=new Q,d0=new Q,f0=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?l0.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;u0.subVectors(e,this.center);let t=u0.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(u0,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(d0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(u0.copy(e.center).add(d0)),this.expandByPoint(u0.copy(e.center).sub(d0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},p0=0,m0=new pg,h0=new h_,g0=new Q,_0=new p1,v0=new p1,y0=new Q,b0=new Q,x0=new Q,S0=class e extends ah{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=lh(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(bm(e)?s0:o0)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new bh().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return m0.makeRotationFromQuaternion(e),this.applyMatrix4(m0),this}rotateX(e){return m0.makeRotationX(e),this.applyMatrix4(m0),this}rotateY(e){return m0.makeRotationY(e),this.applyMatrix4(m0),this}rotateZ(e){return m0.makeRotationZ(e),this.applyMatrix4(m0),this}translate(e,t,n){return m0.makeTranslation(e,t,n),this.applyMatrix4(m0),this}scale(e,t,n){return m0.makeScale(e,t,n),this.applyMatrix4(m0),this}lookAt(e){return h0.lookAt(e),h0.updateMatrix(),this.applyMatrix4(h0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(g0).negate(),this.translate(g0.x,g0.y,g0.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new c0(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&eh(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new p1);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)th(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_0.setFromBufferAttribute(n),this.morphTargetsRelative?(b0.addVectors(this.boundingBox.min,_0.min),x0.addVectors(this.boundingBox.max,_0.max),this.boundingBox.expandByPoint(b0),this.boundingBox.expandByPoint(x0)):(this.boundingBox.expandByPoint(_0.min),this.boundingBox.expandByPoint(_0.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&th(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new f0);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)th(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Q,1/0);else if(e){let n=this.boundingSphere.center;if(_0.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];v0.setFromBufferAttribute(n),this.morphTargetsRelative?(b0.addVectors(_0.min,v0.min),x0.addVectors(_0.max,v0.max),_0.expandByPoint(b0),_0.expandByPoint(x0)):(_0.expandByPoint(v0.min),_0.expandByPoint(v0.max))}_0.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)y0.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(y0));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)y0.fromBufferAttribute(a,t),o&&(g0.fromBufferAttribute(e,t),y0.add(g0)),r=Math.max(r,n.distanceToSquared(y0))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&th(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){th(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new a0(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Q,s[e]=new Q;let l=new Q,u=new Q,d=new Q,f=new Z,p=new Z,m=new Z,h=new Q,g=new Q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Q,b=new Q,x=new Q,S=new Q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new a0(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Q,i=new Q,a=new Q,o=new Q,s=new Q,c=new Q,l=new Q,u=new Q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)y0.fromBufferAttribute(e,t),y0.normalize(),e.setXYZ(t,y0.x,y0.y,y0.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new a0(a,r,i)}if(this.index===null)return eh(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},C0=new Q,w0=new Q,T0=new bh,E0=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=C0.subVectors(n,t).cross(w0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(C0),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||T0.getNormalMatrix(e),r=this.coplanarPoint(C0).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ev=0,tv=class extends ah{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=lh(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new C_(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_m,this.stencilZFail=_m,this.stencilZPass=_m,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){eh(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?eh(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new C_().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new E0().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},nv=new Q,rv=new Q,iv=new Q,av=new Q,ov=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nv)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nv.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nv.copy(this.origin).addScaledVector(this.direction,t),nv.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rv.copy(e).add(t).multiplyScalar(.5),iv.copy(t).sub(e).normalize(),av.copy(this.origin).sub(rv);let i=e.distanceTo(t)*.5,a=-this.direction.dot(iv),o=av.dot(this.direction),s=-av.dot(iv),c=av.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rv).addScaledVector(iv,d),f}intersectSphere(e,t){if(e.radius<0)return null;nv.subVectors(e.center,this.origin);let n=nv.dot(this.direction),r=nv.dot(nv)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,nv)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,ne;if(y>=b&&y>=x?(w=s,D=u,k=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let re=S/w,ie=C/w,ae=1/w,oe=T-re*D,se=E-ie*D,ce=O-re*k,le=ee-ie*k,ue=A-re*ne,de=te-ie*ne,j=ue*le-de*ce,fe=oe*de-se*ue,pe=ce*se-le*oe;if(r){if(j<0||fe<0||pe<0)return null}else if((j<0||fe<0||pe<0)&&(j>0||fe>0||pe>0))return null;let me=j+fe+pe;if(me===0)return null;let M=ae*(j*D+fe*k+pe*ne);return(me>0?M<0:M>0)?null:this.at(M/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sv=class extends tv{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new C_(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cg,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cv=new pg,lv=new ov,uv=new f0,dv=new Q,fv=new Q,pv=new Q,mv=new Q,hv=new Q,gv=new Q,_v=new Q,vv=new Z,yv=new Z,bv=new Z,xv=new cg,Sv=new cg,Cv=new Q,wv=new Q,Tv=class extends h_{constructor(e=new S0,t=new sv){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Sv.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(xv.fromBufferAttribute(a[e],t),o?Sv.addScaledVector(xv,r):Sv.addScaledVector(xv.sub(n),r))}n.add(Sv)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uv.copy(n.boundingSphere),uv.applyMatrix4(i),lv.copy(e.ray).recast(e.near),uv.containsPoint(lv.origin)===!1&&(lv.intersectSphere(uv,dv)===null||lv.origin.distanceToSquared(dv)>(e.far-e.near)**2)||(cv.copy(i).invert(),lv.copy(e.ray).applyMatrix4(cv),(n.boundingBox===null||lv.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,lv)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ey(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ey(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ey(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ey(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ev(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;wv.copy(s),wv.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(wv);return c<n.near||c>n.far?null:{distance:c,point:wv.clone(),object:e}}function ey(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fv),e.getVertexAttribute(`position`,c,pv),e.getVertexAttribute(`position`,l,mv);let u=Ev(e,t,n,r,fv,pv,mv,Cv);if(u){let t=new Q;f1.getBarycoord(Cv,fv,pv,mv,t),i&&(e.getVertexAttribute(`uv`,s,vv),e.getVertexAttribute(`uv`,c,yv),e.getVertexAttribute(`uv`,l,bv),u.uv=new Z().addScaledVector(vv,t.x).addScaledVector(yv,t.y).addScaledVector(bv,t.z)),a&&(e.getVertexAttribute(`uv1`,s,vv),e.getVertexAttribute(`uv1`,c,yv),e.getVertexAttribute(`uv1`,l,bv),u.uv1=new Z().addScaledVector(vv,t.x).addScaledVector(yv,t.y).addScaledVector(bv,t.z)),o&&(e.getVertexAttribute(`normal`,s,hv),e.getVertexAttribute(`normal`,c,gv),e.getVertexAttribute(`normal`,l,_v),u.normal=new Q().addScaledVector(hv,t.x).addScaledVector(gv,t.y).addScaledVector(_v,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new Q,materialIndex:0};f1.getNormal(fv,pv,mv,n.normal),u.face=n,u.barycoord=t}return u}var ty=class extends sg{constructor(e=null,t=1,n=1,r,i,a,o,s,c=bd,l=bd,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ny=class extends a0{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ry=new pg,iy=new pg,ay=[],oy=new p1,sy=new pg,cy=new Tv,ly=new f0,uy=class extends Tv{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ny(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,sy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new p1),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ry),oy.copy(e.boundingBox).applyMatrix4(ry),this.boundingBox.union(oy)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new f0),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ry),ly.copy(e.boundingSphere).applyMatrix4(ry),this.boundingSphere.union(ly)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(cy.geometry=this.geometry,cy.material=this.material,cy.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ly.copy(this.boundingSphere),ly.applyMatrix4(n),e.ray.intersectsSphere(ly)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ry),iy.multiplyMatrices(n,ry),cy.matrixWorld=iy,cy.raycast(e,ay);for(let e=0,n=ay.length;e<n;e++){let n=ay[e];n.instanceId=i,n.object=this,t.push(n)}ay.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ny(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ty(new Float32Array(r*this.count),r,this.count,vf,of));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},dy=new f0,fy=new Z(.5,.5),py=new Q,my=class{constructor(e=new E0,t=new E0,n=new E0,r=new E0,i=new E0,a=new E0){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ym,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dy.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dy.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dy)}intersectsSprite(e){return dy.center.set(0,0,0),dy.radius=.7071067811865476+fy.distanceTo(e.center),dy.applyMatrix4(e.matrixWorld),this.intersectsSphere(dy)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(py.x=r.normal.x>0?e.max.x:e.min.x,py.y=r.normal.y>0?e.max.y:e.min.y,py.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(py)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hy=new pg,gy=class e{constructor(){this.coordinateSystem=ym,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];hy.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new my),n[e].setFromProjectionMatrix(hy,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new my),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_y=class extends sg{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vy=class extends sg{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yy=class extends sg{constructor(e,t,n=af,r,i,a,o=bd,s=bd,c,l=gf,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rg(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},by=class extends yy{constructor(e,t=af,n=301,r,i,a=bd,o=bd,s,c=gf){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xy=class extends sg{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sy=class e extends S0{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new c0(c,3)),this.setAttribute(`normal`,new c0(l,3)),this.setAttribute(`uv`,new c0(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Cy=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){eh(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new Z:new Q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Q,r=[],i=[],a=[],o=new Q,s=new pg;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Q)}i[0]=new Q,a[0]=new Q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(uh(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(uh(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},wy=class extends Cy{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new Z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ty=class extends wy{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Ey(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var e2=new Q,t2=new Q,n2=new Ey,r2=new Ey,i2=new Ey,a2=class extends Cy{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(t2.subVectors(r[0],r[1]).add(r[0]),c=t2);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(e2.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=e2),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),n2.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),r2.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),i2.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(n2.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),r2.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),i2.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(n2.calc(s),r2.calc(s),i2.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function o2(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function s2(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function c2(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var l2=class extends Cy{constructor(e=new Z,t=new Z,n=new Z,r=new Z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(c2(e,r.x,i.x,a.x,o.x),c2(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},u2=class extends Cy{constructor(e=new Q,t=new Q,n=new Q,r=new Q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(c2(e,r.x,i.x,a.x,o.x),c2(e,r.y,i.y,a.y,o.y),c2(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},d2=class extends Cy{constructor(e=new Z,t=new Z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new Z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},f2=class extends Cy{constructor(e=new Q,t=new Q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new Q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},p2=class extends Cy{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(s2(e,r.x,i.x,a.x),s2(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},m2=class extends Cy{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(s2(e,r.x,i.x,a.x),s2(e,r.y,i.y,a.y),s2(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},h2=class extends Cy{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new Z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(o2(o,s.x,c.x,l.x,u.x),o2(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Z().fromArray(n))}return this}},g2=Object.freeze({__proto__:null,ArcCurve:Ty,CatmullRomCurve3:a2,CubicBezierCurve:l2,CubicBezierCurve3:u2,EllipseCurve:wy,LineCurve:d2,LineCurve3:f2,QuadraticBezierCurve:p2,QuadraticBezierCurve3:m2,SplineCurve:h2}),_2=class extends Cy{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new g2[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new g2[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},v2=class extends _2{constructor(e){super(),this.type=`Path`,this.currentPoint=new Z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new d2(this.currentPoint.clone(),new Z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new p2(this.currentPoint.clone(),new Z(e,t),new Z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new l2(this.currentPoint.clone(),new Z(e,t),new Z(n,r),new Z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new h2([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new wy(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},y2=class extends v2{constructor(e){super(e),this.uuid=lh(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new v2().fromJSON(n))}return this}};function b2(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=x2(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=t4(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return C2(a,o,n,s,c,l,0),o}function x2(e,t,n,r,i){let a;if(i===T4(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=S4(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=S4(i/r|0,e[i],e[i+1],a);return a&&m4(a,a.next)&&(C4(a),a=a.next),a}function S2(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(m4(n,n.next)||p4(n.prev,n,n.next)===0)){if(C4(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function C2(e,t,n,r,i,a,o){if(!e)return;!o&&a&&o4(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?T2(e,r,i,a):w2(e))t.push(c.i,e.i,l.i),C4(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=E2(S2(e),t),C2(e,t,n,r,i,a,2)):o===2&&e4(e,t,n,r,i,a):C2(S2(e),t,n,r,i,a,1);break}}}function w2(e){let t=e.prev,n=e,r=e.next;if(p4(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&d4(i,s,a,c,o,l,m.x,m.y)&&p4(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function T2(e,t,n,r){let i=e.prev,a=e,o=e.next;if(p4(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=c4(p,m,t,n,r),v=c4(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&d4(s,u,c,d,l,f,y.x,y.y)&&p4(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&d4(s,u,c,d,l,f,b.x,b.y)&&p4(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&d4(s,u,c,d,l,f,y.x,y.y)&&p4(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&d4(s,u,c,d,l,f,b.x,b.y)&&p4(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function E2(e,t){let n=e;do{let r=n.prev,i=n.next.next;!m4(r,i)&&h4(r,n,n.next,i)&&y4(r,i)&&y4(i,r)&&(t.push(r.i,n.i,i.i),C4(n),C4(n.next),n=e=i),n=n.next}while(n!==e);return S2(n)}function e4(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&f4(o,e)){let s=x4(o,e);o=S2(o,o.next),s=S2(s,s.next),C2(o,t,n,r,i,a,0),C2(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function t4(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=x2(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(l4(o))}i.sort(n4);for(let e=0;e<i.length;e++)n=r4(i[e],n);return n}function n4(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function r4(e,t){let n=i4(e,t);if(!n)return t;let r=x4(n,e);return S2(r,r.next),S2(n,n.next)}function i4(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(m4(e,n))return n;do{if(m4(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&u4(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);y4(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&a4(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function a4(e,t){return p4(e.prev,e,t.prev)<0&&p4(t.next,e,e.next)<0}function o4(e,t,n,r){let i=e;do i.z===0&&(i.z=c4(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,s4(i)}function s4(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function c4(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function l4(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function u4(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function d4(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&u4(e,t,n,r,i,a,o,s)}function f4(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!v4(e,t)&&(y4(e,t)&&y4(t,e)&&b4(e,t)&&(p4(e.prev,e,t.prev)||p4(e,t.prev,t))||m4(e,t)&&p4(e.prev,e,e.next)>0&&p4(t.prev,t,t.next)>0)}function p4(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function m4(e,t){return e.x===t.x&&e.y===t.y}function h4(e,t,n,r){let i=_4(p4(e,t,n)),a=_4(p4(e,t,r)),o=_4(p4(n,r,e)),s=_4(p4(n,r,t));return!!(i!==a&&o!==s||i===0&&g4(e,n,t)||a===0&&g4(e,r,t)||o===0&&g4(n,e,r)||s===0&&g4(n,t,r))}function g4(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function _4(e){return e>0?1:e<0?-1:0}function v4(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&h4(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function y4(e,t){return p4(e.prev,e,e.next)<0?p4(e,t,e.next)>=0&&p4(e,e.prev,t)>=0:p4(e,t,e.prev)<0||p4(e,e.next,t)<0}function b4(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function x4(e,t){let n=w4(e.i,e.x,e.y),r=w4(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function S4(e,t,n,r){let i=w4(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function C4(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function w4(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function T4(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var E4=class{static triangulate(e,t,n=2){return b2(e,t,n)}},e3=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];t3(e),n3(n,e);let a=e.length;t.forEach(t3);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,n3(n,t[e]);let o=E4.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function t3(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function n3(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var r3=class e extends S0{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new c0(p,3)),this.setAttribute(`normal`,new c0(m,3)),this.setAttribute(`uv`,new c0(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},i3=class e extends S0{constructor(e=new y2([new Z(0,.5),new Z(-.5,-.5),new Z(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new c0(r,3)),this.setAttribute(`normal`,new c0(i,3)),this.setAttribute(`uv`,new c0(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;e3.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];e3.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=e3.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return a3(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function a3(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}function o3(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(c3(i))i.isRenderTargetTexture?(eh(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(c3(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function s3(e){let t={};for(let n=0;n<e.length;n++){let r=o3(e[n]);for(let e in r)t[e]=r[e]}return t}function c3(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function l3(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function u3(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:wh.workingColorSpace}var d3={clone:o3,merge:s3},f3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,m3=class extends tv{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f3,this.fragmentShader=p3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=o3(e.uniforms),this.uniformsGroups=l3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new C_().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new cg().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new bh().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new pg().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},h3=class extends m3{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},g3=class extends tv{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new C_(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new C_(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cg,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_3=class extends g3{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Z(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new C_(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new C_(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new C_(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return uh(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return nh(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){nh(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},v3=class extends tv{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new C_(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new C_(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cg,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},y3=class extends tv{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},b3=class extends tv{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function x3(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function S3(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var C3=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},w3=class extends C3{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lm,endingEnd:lm}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case um:i=e,o=2*t-n;break;case dm:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case um:a=e,s=2*n-t;break;case dm:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},T3=class extends C3{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},E3=class extends C3{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},e6=class extends C3{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=r6(n,t,g,y,r);i[p]=t6(x,o,_,b,m)}return i}};function t6(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function n6(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function r6(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=t6(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=n6(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var i6=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=x3(t,this.TimeBufferType),this.values=x3(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:x3(e.times,Array),values:x3(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),S3(e.settings)&&(n.settings={inTangents:x3(e.settings.inTangents,Array),outTangents:x3(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new E3(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new T3(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new w3(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new e6(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case am:t=this.InterpolantFactoryMethodDiscrete;break;case om:t=this.InterpolantFactoryMethodLinear;break;case sm:t=this.InterpolantFactoryMethodSmooth;break;case cm:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return eh(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return am;case this.InterpolantFactoryMethodLinear:return om;case this.InterpolantFactoryMethodSmooth:return sm;case this.InterpolantFactoryMethodBezier:return cm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;S3(this.settings)&&(a6(this.settings.inTangents,e),a6(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;S3(this.settings)&&(o6(this.settings.inTangents,e),o6(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(th(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(th(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){th(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){th(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&xm(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){th(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===sm,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,S3(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function a6(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function o6(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}i6.prototype.ValueTypeName=``,i6.prototype.TimeBufferType=Float32Array,i6.prototype.ValueBufferType=Float32Array,i6.prototype.DefaultInterpolation=om;var s6=class extends i6{constructor(e,t,n){super(e,t,n)}};s6.prototype.ValueTypeName=`bool`,s6.prototype.ValueBufferType=Array,s6.prototype.DefaultInterpolation=am,s6.prototype.InterpolantFactoryMethodLinear=void 0,s6.prototype.InterpolantFactoryMethodSmooth=void 0;var c6=class extends i6{constructor(e,t,n,r){super(e,t,n,r)}};c6.prototype.ValueTypeName=`color`;var l6=class extends i6{constructor(e,t,n,r){super(e,t,n,r)}};l6.prototype.ValueTypeName=`number`;var u6=class extends C3{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)_h.slerpFlat(i,0,a,c-o,a,c,s);return i}},d6=class extends i6{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new u6(this.times,this.values,this.getValueSize(),e)}};d6.prototype.ValueTypeName=`quaternion`,d6.prototype.InterpolantFactoryMethodSmooth=void 0;var f6=class extends i6{constructor(e,t,n){super(e,t,n)}};f6.prototype.ValueTypeName=`string`,f6.prototype.ValueBufferType=Array,f6.prototype.DefaultInterpolation=am,f6.prototype.InterpolantFactoryMethodLinear=void 0,f6.prototype.InterpolantFactoryMethodSmooth=void 0;var p6=class extends i6{constructor(e,t,n,r){super(e,t,n,r)}};p6.prototype.ValueTypeName=`vector`;var m6=class extends h_{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new C_(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},h6=class extends m6{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(h_.DEFAULT_UP),this.updateMatrix(),this.groundColor=new C_(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},g6=new pg,_6=new Q,v6=new Q,y6=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z(512,512),this.mapType=Ed,this.map=null,this.mapPass=null,this.matrix=new pg,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new my,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new cg(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_6.setFromMatrixPosition(e.matrixWorld),t.position.copy(_6),v6.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(v6),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){g6.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(g6,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(g6)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},b6=new Q,x6=new _h,S6=new Q,C6=class extends h_{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new pg,this.projectionMatrix=new pg,this.projectionMatrixInverse=new pg,this.coordinateSystem=ym,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(b6,x6,S6),S6.x===1&&S6.y===1&&S6.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(b6,x6,S6.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(b6,x6,S6),S6.x===1&&S6.y===1&&S6.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(b6,x6,S6.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},w6=new Q,T6=new Z,E6=new Z,eb=class extends C6{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ch*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ch*2*Math.atan(Math.tan(sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){w6.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(w6.x,w6.y).multiplyScalar(-e/w6.z),w6.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(w6.x,w6.y).multiplyScalar(-e/w6.z)}getViewSize(e,t){return this.getViewBounds(e,T6,E6),t.subVectors(E6,T6)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sh*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tb=class extends y6{constructor(){super(new eb(90,1,.5,500)),this.isPointLightShadow=!0}},nb=class extends m6{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new tb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rb=class extends C6{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ib=class extends y6{constructor(){super(new rb(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ab=class extends m6{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(h_.DEFAULT_UP),this.updateMatrix(),this.target=new h_,this.shadow=new ib}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ob=-90,sb=1,cb=class extends h_{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new eb(ob,sb,e,t);r.layers=this.layers,this.add(r);let i=new eb(ob,sb,e,t);i.layers=this.layers,this.add(i);let a=new eb(ob,sb,e,t);a.layers=this.layers,this.add(a);let o=new eb(ob,sb,e,t);o.layers=this.layers,this.add(o);let s=new eb(ob,sb,e,t);s.layers=this.layers,this.add(s);let c=new eb(ob,sb,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lb=class extends eb{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ub=RegExp(`[\\[\\]\\.:\\/]`,`g`),db=`[^\\[\\]\\.:\\/]`,fb=`((?:WC+[\\/:])*)`.replace(`WC`,db),pb=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,db),mb=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,db),hb=RegExp(`^`+fb+`([^\\[\\]:\\/]+)?`+pb+mb+`$`),gb=[`material`,`materials`,`bones`,`map`],_b=[`__proto__`,`constructor`,`prototype`],vb=class{constructor(e,t,n){let r=n||yb.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yb=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ub,``)}static parseTrackName(e){let t=hb.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gb.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){eh(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(_b.includes(r)||_b.includes(n.objectIndex)||_b.includes(i)||_b.includes(a)){th(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){th(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){th(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){th(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){th(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){th(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){th(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){th(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){th(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){th(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){th(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){th(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yb.Composite=vb,yb.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yb.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yb.prototype.GetterByBindingType=[yb.prototype._getValue_direct,yb.prototype._getValue_array,yb.prototype._getValue_arrayElement,yb.prototype._getValue_toArray],yb.prototype.SetterByBindingTypeAndVersioning=[[yb.prototype._setValue_direct,yb.prototype._setValue_direct_setNeedsUpdate,yb.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yb.prototype._setValue_array,yb.prototype._setValue_array_setNeedsUpdate,yb.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yb.prototype._setValue_arrayElement,yb.prototype._setValue_arrayElement_setNeedsUpdate,yb.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yb.prototype._setValue_fromArray,yb.prototype._setValue_fromArray_setNeedsUpdate,yb.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bb=new pg,xb=class{constructor(e,t,n=0,r=1/0){this.ray=new ov(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new wg,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):th(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return bb.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bb),this}intersectObject(e,t=!0,n=[]){return Cb(e,this,n,t),n.sort(Sb),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Cb(e[r],this,n,t);return n.sort(Sb),n}};function Sb(e,t){return e.distance-t.distance}function Cb(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Cb(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function wb(e,t,n,r){let i=Tb(r);switch(n){case pf:return e*t;case vf:case yf:return e*t/i.components*i.byteLength;case bf:case xf:return e*t*2/i.components*i.byteLength;case mf:return e*t*3/i.components*i.byteLength;case hf:case Sf:return e*t*4/i.components*i.byteLength;case Cf:case wf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tf:case Ef:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case tp:case rp:return Math.max(e,16)*Math.max(t,8)/4;case ep:case np:return Math.max(e,8)*Math.max(t,8)/2;case ip:case ap:case sp:case cp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case op:case lp:case up:case dp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fp:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pp:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case mp:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case hp:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case gp:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _p:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case vp:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case yp:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case bp:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xp:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Sp:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Cp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case wp:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Tp:case Ep:case em:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tm:case nm:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rm:case im:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Tb(e){switch(e){case Ed:case ef:return{byteLength:1,components:1};case nf:case tf:case sf:return{byteLength:2,components:1};case cf:case lf:return{byteLength:2,components:4};case af:case rf:case of:return{byteLength:4,components:1};case df:case ff:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?eh(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Eb(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function e8(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var t8={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},n8=class extends ug{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _y(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Sy(5,5,5),i=new m3({name:`CubemapFromEquirect`,uniforms:o3(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Tv(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Cd),new cb(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},r8=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cb(1,10,null),this._boxMesh=new Tv(new Sy(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=s8(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o8(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s8(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o8(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function i8(e,t,n){return new n8(e,{minFilter:Td,generateMipmaps:t,type:sf,colorSpace:mm,depthBuffer:n})}function a8(e,t,n){return new m3({name:e,uniforms:t,vertexShader:t8.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function o8(e){return a8(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function s8(e){return a8(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var c8=256,l8=256,u8=512,d8=class{constructor(e){this._cubeMapGenerator=new r8(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ph(6/i),16),c8),o=Math.min(2*a,l8),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=i8(a,!1,!1),n.texture.minFilter=Cd);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=f8());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ph(n),l8),u8);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=i8(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function f8(){return a8(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var $={common:{diffuse:{value:new C_(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new bh},alphaMap:{value:null},alphaMapTransform:{value:new bh},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bh}},envmap:{envMap:{value:null},envMapRotation:{value:new bh},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bh}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bh}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bh},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bh},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bh},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bh}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bh}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bh}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new C_(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new C_(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bh},alphaTest:{value:0},uvTransform:{value:new bh}},sprite:{diffuse:{value:new C_(0xffffff)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bh},alphaMap:{value:null},alphaMapTransform:{value:new bh},alphaTest:{value:0}}},p8={basic:{uniforms:s3([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:t8.meshbasic_vert,fragmentShader:t8.meshbasic_frag},lambert:{uniforms:s3([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new C_(0)},envMapIntensity:{value:1}}]),vertexShader:t8.meshlambert_vert,fragmentShader:t8.meshlambert_frag},phong:{uniforms:s3([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new C_(0)},specular:{value:new C_(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:t8.meshphong_vert,fragmentShader:t8.meshphong_frag},standard:{uniforms:s3([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new C_(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:t8.meshphysical_vert,fragmentShader:t8.meshphysical_frag},toon:{uniforms:s3([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new C_(0)}}]),vertexShader:t8.meshtoon_vert,fragmentShader:t8.meshtoon_frag},matcap:{uniforms:s3([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:t8.meshmatcap_vert,fragmentShader:t8.meshmatcap_frag},points:{uniforms:s3([$.points,$.fog]),vertexShader:t8.points_vert,fragmentShader:t8.points_frag},dashed:{uniforms:s3([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:t8.linedashed_vert,fragmentShader:t8.linedashed_frag},depth:{uniforms:s3([$.common,$.displacementmap]),vertexShader:t8.depth_vert,fragmentShader:t8.depth_frag},normal:{uniforms:s3([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:t8.meshnormal_vert,fragmentShader:t8.meshnormal_frag},sprite:{uniforms:s3([$.sprite,$.fog]),vertexShader:t8.sprite_vert,fragmentShader:t8.sprite_frag},background:{uniforms:{uvTransform:{value:new bh},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:t8.background_vert,fragmentShader:t8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bh}},vertexShader:t8.backgroundCube_vert,fragmentShader:t8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:t8.cube_vert,fragmentShader:t8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:t8.equirect_vert,fragmentShader:t8.equirect_frag},distance:{uniforms:s3([$.common,$.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:t8.distance_vert,fragmentShader:t8.distance_frag},shadow:{uniforms:s3([$.lights,$.fog,{color:{value:new C_(0)},opacity:{value:1}}]),vertexShader:t8.shadow_vert,fragmentShader:t8.shadow_frag}};p8.physical={uniforms:s3([p8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bh},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bh},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bh},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bh},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bh},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bh},sheen:{value:0},sheenColor:{value:new C_(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bh},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bh},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bh},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bh},attenuationDistance:{value:0},attenuationColor:{value:new C_(0)},specularColor:{value:new C_(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bh},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bh},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bh}}]),vertexShader:t8.meshphysical_vert,fragmentShader:t8.meshphysical_frag};var m8={r:0,b:0,g:0},h8=new pg,g8=new bh;g8.set(-1,0,0,0,1,0,0,0,1);function _8(e,t,n,r,i,a){let o=new C_(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new d8(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(m8,u3(e)),n.buffers.color.setClear(m8.r,m8.g,m8.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Tv(new Sy(1,1,1),new m3({name:`BackgroundCubeMaterial`,uniforms:o3(p8.backgroundCube.uniforms),vertexShader:p8.backgroundCube.vertexShader,fragmentShader:p8.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(h8.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(g8),l.material.toneMapped=wh.getTransfer(i.colorSpace)!==gm,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Tv(new r3(2,2),new m3({name:`BackgroundMaterial`,uniforms:o3(p8.background.uniforms),vertexShader:p8.background.vertexShader,fragmentShader:p8.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=wh.getTransfer(i.colorSpace)!==gm,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function v8(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function y8(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function b8(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(eh(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&eh(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&eh(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function x8(e){let t=this,n=null,r=0,i=!1,a=!1,o=new E0,s=new bh,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var S8=256,C8=3,w8=20,T8=256,E8=16,ex=3,tx=new Q,nx=new C_,rx=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new r8(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=tx}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(nx));let h=new cb(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(S8,ph(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?S8:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=i8(e,!1,!1),n=Math.log2(e)-C8;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=i8(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ix(),this._integrationMaterial=ax());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/E8);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ex)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(T8*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ox());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ix(){return a8(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${T8}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ax(){return a8(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:E8}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ox(){return a8(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w8}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function sx(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new n8(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new rx(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new rx(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function cx(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nh(`WebGLRenderer: `+e+` extension not supported.`),t}}}function lx(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?s0:o0)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ux(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function dx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:th(`WebGLInfo: Unknown draw mode:`,r)}}}}function fx(e,t,n){let r=new WeakMap,i=new cg;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new dg(h,p,m,u);g.type=of,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Z(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function px(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var mx={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function hx(e,t,n,r,i,a){let o=new ug(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new S0;u.setAttribute(`position`,new c0([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new c0([0,2,0,0,2,0],2));let d=new h3({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Tv(u,d),p=new rb(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ug(t,n,{type:sf,depthBuffer:!1,stencilBuffer:!1}),c=new ug(t,n,{type:sf,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new yy(t,n),a===!0&&(l.format=_f,l.type=uf)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},wh.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=mx[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var gx=new sg,_x=new yy(1,1),vx=new by(1),yx=new dg,bx=new fg,xx=new _y,Sx=[],Cx=[],wx=new Float32Array(16),Tx=new Float32Array(9),Ex=new Float32Array(4);function e5(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Sx[i];if(a===void 0&&(a=new Float32Array(i),Sx[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function t5(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function n5(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function r5(e,t){let n=Cx[t];n===void 0&&(n=new Int32Array(t),Cx[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function i5(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function a5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t5(n,t))return;e.uniform2fv(this.addr,t),n5(n,t)}}function o5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(t5(n,t))return;e.uniform3fv(this.addr,t),n5(n,t)}}function s5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t5(n,t))return;e.uniform4fv(this.addr,t),n5(n,t)}}function c5(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t5(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),n5(n,t)}else{if(t5(n,r))return;Ex.set(r),e.uniformMatrix2fv(this.addr,!1,Ex),n5(n,r)}}function l5(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t5(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),n5(n,t)}else{if(t5(n,r))return;Tx.set(r),e.uniformMatrix3fv(this.addr,!1,Tx),n5(n,r)}}function u5(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(t5(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),n5(n,t)}else{if(t5(n,r))return;wx.set(r),e.uniformMatrix4fv(this.addr,!1,wx),n5(n,r)}}function d5(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function f5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t5(n,t))return;e.uniform2iv(this.addr,t),n5(n,t)}}function p5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(t5(n,t))return;e.uniform3iv(this.addr,t),n5(n,t)}}function m5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t5(n,t))return;e.uniform4iv(this.addr,t),n5(n,t)}}function h5(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function g5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(t5(n,t))return;e.uniform2uiv(this.addr,t),n5(n,t)}}function _5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(t5(n,t))return;e.uniform3uiv(this.addr,t),n5(n,t)}}function v5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(t5(n,t))return;e.uniform4uiv(this.addr,t),n5(n,t)}}function y5(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function b5(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?y5(_x):gx,n.setTexture2D(t||a,i)}function x5(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||bx,i)}function S5(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?y5(vx):xx,n.setTextureCube(t||a,i)}function C5(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||yx,i)}function w5(e){switch(e){case 5126:return i5;case 35664:return a5;case 35665:return o5;case 35666:return s5;case 35674:return c5;case 35675:return l5;case 35676:return u5;case 5124:case 35670:return d5;case 35667:case 35671:return f5;case 35668:case 35672:return p5;case 35669:case 35673:return m5;case 5125:return h5;case 36294:return g5;case 36295:return _5;case 36296:return v5;case 35678:case 36198:case 36298:case 36306:case 35682:return b5;case 35679:case 36299:case 36307:return x5;case 35680:case 36300:case 36308:case 36293:return S5;case 36289:case 36303:case 36311:case 36292:return C5}}function T5(e,t){e.uniform1fv(this.addr,t)}function E5(e,t){let n=e5(t,this.size,2);e.uniform2fv(this.addr,n)}function e7(e,t){let n=e5(t,this.size,3);e.uniform3fv(this.addr,n)}function t7(e,t){let n=e5(t,this.size,4);e.uniform4fv(this.addr,n)}function n7(e,t){let n=e5(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function r7(e,t){let n=e5(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function i7(e,t){let n=e5(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function a7(e,t){e.uniform1iv(this.addr,t)}function o7(e,t){e.uniform2iv(this.addr,t)}function s7(e,t){e.uniform3iv(this.addr,t)}function c7(e,t){e.uniform4iv(this.addr,t)}function l7(e,t){e.uniform1uiv(this.addr,t)}function u7(e,t){e.uniform2uiv(this.addr,t)}function d7(e,t){e.uniform3uiv(this.addr,t)}function f7(e,t){e.uniform4uiv(this.addr,t)}function p7(e,t,n){let r=this.cache,i=t.length,a=r5(n,i),o;t5(r,a)||(e.uniform1iv(this.addr,a),n5(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?y5(_x):gx;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function m7(e,t,n){let r=this.cache,i=t.length,a=r5(n,i);t5(r,a)||(e.uniform1iv(this.addr,a),n5(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||bx,a[e])}function h7(e,t,n){let r=this.cache,i=t.length,a=r5(n,i),o;t5(r,a)||(e.uniform1iv(this.addr,a),n5(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?y5(vx):xx;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function g7(e,t,n){let r=this.cache,i=t.length,a=r5(n,i);t5(r,a)||(e.uniform1iv(this.addr,a),n5(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||yx,a[e])}function _7(e){switch(e){case 5126:return T5;case 35664:return E5;case 35665:return e7;case 35666:return t7;case 35674:return n7;case 35675:return r7;case 35676:return i7;case 5124:case 35670:return a7;case 35667:case 35671:return o7;case 35668:case 35672:return s7;case 35669:case 35673:return c7;case 5125:return l7;case 36294:return u7;case 36295:return d7;case 36296:return f7;case 35678:case 36198:case 36298:case 36306:case 35682:return p7;case 35679:case 36299:case 36307:return m7;case 35680:case 36300:case 36308:case 36293:return h7;case 36289:case 36303:case 36311:case 36292:return g7}}var v7=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w5(t.type)}},y7=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_7(t.type)}},b7=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},x7=/(\w+)(\])?(\[|\.)?/g;function S7(e,t){e.seq.push(t),e.map[t.id]=t}function C7(e,t,n){let r=e.name,i=r.length;for(x7.lastIndex=0;;){let a=x7.exec(r),o=x7.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){S7(n,l===void 0?new v7(s,e,t):new y7(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new b7(s),S7(n,e)),n=e}}}var w7=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);C7(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function T7(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var E7=37297,e9=0;function t9(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var n9=new bh;function r9(e){wh._getMatrix(n9,wh.workingColorSpace,e);let t=`mat3( ${n9.elements.map(e=>e.toFixed(4))} )`;switch(wh.getTransfer(e)){case hm:return[t,`LinearTransferOETF`];case gm:return[t,`sRGBTransferOETF`];default:return eh(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function i9(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+t9(e.getShaderSource(t),r)}return i}var a9={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},o9=new Q;function s9(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function c9(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function l9(e){return e!==``}function u9(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function d9(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f9=/^[ \t]*#include +<([\w\d./]+)>/gm;function p9(e){return e.replace(f9,m9)}function m9(e,t){let n=t8[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return p9(n)}var h9=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g9(e){return e.replace(h9,_9)}function _9(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function v9(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var y9={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},b9={302:`ENVMAP_MODE_REFRACTION`},x9={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function S9(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return y9[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:b9[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:x9[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(l9).join(`
`),p=s9(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l9).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l9).join(`
`)).length>0&&(g+=`
`)):(h=[v9(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(l9).join(`
`),g=[v9(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:t8.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=a9[t];return n===void 0?(eh(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,t8.colorspace_pars_fragment,function(e,t){let n=r9(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(wh.getLuminanceCoefficients(o9),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${o9.x.toFixed(4)}, ${o9.y.toFixed(4)}, ${o9.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(l9).join(`
`)),o=p9(o),o=u9(o,n),o=d9(o,n),s=p9(s),s=u9(s,n),s=d9(s,n),o=g9(o),s=g9(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=T7(i,i.VERTEX_SHADER,v),x=T7(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=i9(i,b,`vertex`),n=i9(i,x,`fragment`);th(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):eh(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new w7(i,m),w=c9(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,E7)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=e9++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var C9=0,w9=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new T9(e),t.set(e,n)),n}},T9=class{constructor(e){this.id=C9++,this.code=e,this.usedTimes=0}};function E9(e,t,n,r,i,a){let o=new wg,s=new w9,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&eh(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=p8[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,re=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,se=oe&&x.isPMREMTexture===!0,ce=!!i.aoMap,le=!!i.lightMap,ue=!!i.bumpMap&&i.wireframe===!1,de=!!i.normalMap,j=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,M=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,N=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=M&&!!i.anisotropyMap,Se=he&&!!i.clearcoatMap,Ce=he&&!!i.clearcoatNormalMap,we=he&&!!i.clearcoatRoughnessMap,P=ge&&!!i.diffuseRoughnessMap,Te=ve&&!!i.iridescenceMap,Ee=ve&&!!i.iridescenceThicknessMap,et=ye&&!!i.sheenColorMap,F=ye&&!!i.sheenRoughnessMap,tt=!!i.specularMap,I=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=be&&!!i.transmissionMap,it=be&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=se?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,L={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:re,batchingColor:re&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:wh.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:se,envMapMaxLod:se?dt.length-1:null,envMapSize:se?dt[0].width:null,aoMap:ce,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:j,emissiveMap:fe,normalMapObjectSpace:de&&i.normalMapType===1,normalMapTangentSpace:de&&i.normalMapType===0,packedNormalMap:de&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:M,anisotropyMap:xe,clearcoat:he,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:ge,diffuseRoughnessMap:P,dispersion:N,retroreflection:_e,iridescence:ve,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ye,sheenColorMap:et,sheenRoughnessMap:F,specularMap:tt,specularColorMap:I,specularIntensityMap:nt,transmission:be,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:ce&&p(i.aoMap.channel),lightMapUv:le&&p(i.lightMap.channel),bumpMapUv:ue&&p(i.bumpMap.channel),normalMapUv:de&&p(i.normalMap.channel),displacementMapUv:j&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:F&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:I&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(de||M),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&de===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&wh.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&wh.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return L.vertexUv1s=c.has(1),L.vertexUv2s=c.has(2),L.vertexUv3s=c.has(3),c.clear(),L},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=p8[t];n=d3.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new S9(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function eS(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function tS(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nS(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rS(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||tS),r.length>1&&r.sort(t||nS),i.length>1&&i.sort(t||nS)}}}function iS(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new rS,e.set(t,[i])):n>=r.length?(i=new rS,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function aS(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Q,color:new C_};break;case`SpotLight`:n={position:new Q,direction:new Q,color:new C_,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Q,color:new C_,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Q,skyColor:new C_,groundColor:new C_};break;case`RectAreaLight`:n={color:new C_,position:new Q,halfWidth:new Q,halfHeight:new Q}}return e[t.id]=n,n}}}function oS(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var sS=0;function cS(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function lS(e){let t=new aS,n=oS(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new Q,a=new pg,o=new pg;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(cS);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=sS++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function uS(e){let t=new lS(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function dS(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new uS(e),t.set(n,[a])):r>=i.length?(a=new uS(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var fS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mS=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],hS=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],gS=new pg,_S=new Q,vS=new Q;function yS(e,t,n){let r=new my,i=new Z,a=new Z,o=new cg,s=new y3,c=new b3,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new m3({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:fS,fragmentShader:pS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new S0;m.setAttribute(`position`,new a0(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Tv(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(eh(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){eh(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){eh(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ug(i.x,i.y,{format:bf,type:sf,minFilter:Cd,magFilter:Cd,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new yy(i.x,i.y,of),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=gf,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=bd,d.map.depthTexture.magFilter=bd}else l.isPointLight?(d.map=new n8(i.x),d.map.depthTexture=new by(i.x,af)):(d.map=new ug(i.x,i.y),d.map.depthTexture=new yy(i.x,i.y,af)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=gf,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Cd,d.map.depthTexture.magFilter=Cd):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=bd,d.map.depthTexture.magFilter=bd);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),_S.setFromMatrixPosition(l.matrixWorld),e.position.copy(_S),vS.copy(e.position),vS.add(mS[t]),e.up.copy(hS[t]),e.lookAt(vS),e.updateMatrixWorld(),n.makeTranslation(-_S.x,-_S.y,-_S.z),gS.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(gS,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ug(i.x,i.y,{format:bf,type:sf}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function bS(e,t){let n=new function(){let t=!1,n=new cg,r=null,i=new cg(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ih[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new C_(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new cg().fromArray(ie),se=new cg().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ue(e.DEPTH_TEST),r.setFunc(3),me(!1),M(1),ue(e.CULL_FACE),pe(0);function ue(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function de(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let j={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};j[103]=e.MIN,j[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(de(e.BLEND),p=!1);else if(p===!1&&(ue(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:th(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:th(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:th(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:th(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(j[n],j[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function M(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ue(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):de(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ue,disable:de,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:M,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){th(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){th(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){th(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){th(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){th(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){th(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){th(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){th(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){th(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){th(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,re={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new C_(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function xS(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Z,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Sm(`canvas`)}function v(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),eh(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&eh(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];eh(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||eh(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?hm:wh.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,eh(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){ee(e.target)}function O(e){k(e.target)}function ee(e){e.removeEventListener(`dispose`,D),E(e),A(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function k(e){e.removeEventListener(`dispose`,O),E(e),ne(e)}function A(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ne(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let re=0;function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)eh(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)eh(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[_d]:e.REPEAT,[vd]:e.CLAMP_TO_EDGE,[yd]:e.MIRRORED_REPEAT},ce={[bd]:e.NEAREST,[xd]:e.NEAREST_MIPMAP_NEAREST,[Sd]:e.NEAREST_MIPMAP_LINEAR,[Cd]:e.LINEAR,[wd]:e.LINEAR_MIPMAP_NEAREST,[Td]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&nh(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=bd,s=s!==1003&&s!==1006&&a.mipmaps.length>0?xd:bd),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ie(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function j(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=j(n.start,r.width,4),c=j(t.start,r.width,4);n.start<=i+1&&a===c&&j(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=wh.getPrimaries(wh.workingColorSpace),r=o.colorSpace===``?null:wh.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=be(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ue(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===_f,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&fe(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=wb(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else eh(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?eh(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=wb(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=xe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=xe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=wh.getPrimaries(wh.workingColorSpace),r=o.colorSpace===``?null:wh.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=be(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),ee;if(ue(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===_f,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){ee=m[t].mipmaps;for(let r=0;r<ee.length;r++){let i=ee[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?eh(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(ee=o.mipmaps,T&&E){ee.length>0&&O++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<ee.length;r++){let i=ee[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<ee.length;r++){let i=ee[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function M(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function N(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(wh.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&eh(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):th(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=re;return e>=i.maxTextures&&eh(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&M(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&N(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)M(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else M(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ue(c,a),M(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)M(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else M(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&N(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=N,this.setupFrameBufferTexture=M,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?k(t):ee(t))}m.clear(),d.clear()}}function SS(e,t){return{convert:function(n,r=``){let i,a=wh.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var CS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,TS=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new m3({vertexShader:CS,fragmentShader:wS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tv(new r3(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ES=class extends ah{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new TS,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Z,C=null,w=null,T=new eb;T.viewport=new cg;let E=new eb;E.viewport=new cg;let D=[T,E],O=new lb,ee=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new v_,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new v_,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new v_,b[e]=t),t.getHandSpace()};function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}ee=null,k=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&eh(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&eh(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?_f:gf,a=_.stencil?uf:af);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ug(d.textureWidth,d.textureHeight,{format:hf,type:Ed,depthTexture:new yy(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ug(f.framebufferWidth,f.framebufferHeight,{format:hf,type:Ed,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(ee!==O.near||k!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),ee=O.near,k=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;re(O,i);for(let e=0;e<a.length;e++)re(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,O,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ch*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ae=null,oe=new Eb;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new eb,o.layers.enable(n),o.viewport=new cg,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new xy,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},eC=new pg,tC=new bh;tC.set(-1,0,0,0,1,0,0,0,1);function nC(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(eC.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(tC),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,u3(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function rC(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?eh(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):eh(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var iC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),aC=null;function oC(){return aC===null&&(aC=new ty(iC,16,16,bf,sf),aC.name=`DFG_LUT`,aC.minFilter=Cd,aC.magFilter=Cd,aC.wrapS=vd,aC.wrapT=vd,aC.generateMipmaps=!1,aC.needsUpdate=!0),aC}var sC=class{constructor(e={}){let{canvas:t=Cm(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ed}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Sf,xf,yf]),g=new Set([Ed,af,nf,uf,cf,lf]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,ee=null,k=null;this._outputColorSpace=pm;let A=0,te=0,ne=null,re=-1,ie=null,ae=new cg,oe=new cg,se=null,ce=new C_(0),le=0,ue=t.width,de=t.height,j=1,fe=null,pe=null,me=new cg(0,0,ue,de),M=new cg(0,0,ue,de),he=!1,ge=new my,N=new gy,_e=!1,ve=!1,ye=new pg,be=new Q,xe=new cg,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return ne===null?j:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,et,F,tt,I,nt,rt,it,at,ot,st,ct,lt,ut,dt,L,ft,pt,mt,ht,gt,_t,vt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,xt,!1),t.addEventListener(`webglcontextrestored`,St,!1),t.addEventListener(`webglcontextcreationerror`,Ct,!1),P===null){let t=`webgl2`;if((P=Te(t,e))===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yt()}catch(e){throw t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),th(`WebGLRenderer: `+e.message),e}function yt(){Ee=new cx(P),Ee.init(),gt=new SS(P,Ee),et=new b8(P,Ee,e,gt),F=new bS(P,Ee),et.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),ee=P.createFramebuffer(),k=P.createFramebuffer(),tt=new dx(P),I=new eS,nt=new xS(P,Ee,F,I,et,gt,tt),rt=new sx(T),it=new e8(P),_t=new v8(P,it),at=new lx(P,it,tt,_t),ot=new px(P,at,it,_t,tt),pt=new fx(P,et,nt),dt=new x8(I),st=new E9(T,rt,Ee,et,_t,dt),ct=new nC(T,I),lt=new iS,ut=new dS(Ee),ft=new _8(T,rt,F,ot,p,s),L=new yS(T,ot,et),vt=new rC(P,tt,et,F),mt=new y8(P,Ee,tt),ht=new ux(P,Ee,tt),tt.programs=st.programs,T.capabilities=et,T.extensions=Ee,T.properties=I,T.renderLists=lt,T.shadowMap=L,T.state=F,T.info=tt}m!==1009&&(w=new hx(m,t.width,t.height,o,r,i));let bt=new ES(T,P);this.xr=bt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(e){e!==void 0&&e!==j&&(j=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){bt.isPresenting?eh(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(e*j),t.height=Math.floor(n*j),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*j,de*j).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,de=n,j=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)th(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){eh(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),F.viewport(ae.copy(me).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(M)},this.setScissor=function(e,t,n,r){e.isVector4?M.set(e.x,e.y,e.z,e.w):M.set(e,t,n,r),F.scissor(oe.copy(M).multiplyScalar(we()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){F.setScissorTest(he=e)},this.setOpaqueSort=function(e){fe=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ne!==null){let t=ne.texture.format;e=h.has(t)}if(e){let e=ne.texture.type,t=g.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),w!==null&&w.dispose(),ft.dispose(),lt.dispose(),ut.dispose(),nt.dispose(),I.dispose(),rt.dispose(),ot.dispose(),at.dispose(),_t.dispose(),vt.dispose(),st.dispose(),bt.dispose(),bt.removeEventListener(`sessionstart`,en),bt.removeEventListener(`sessionend`,tn),nn.stop()};function xt(e){e.preventDefault(),Tm(`WebGLRenderer: Context Lost.`),E=!0}function St(){Tm(`WebGLRenderer: Context Restored.`),E=!1;let e=tt.autoReset,t=L.enabled,n=L.autoUpdate,r=L.needsUpdate,i=L.type;yt(),tt.autoReset=e,L.enabled=t,L.autoUpdate=n,L.needsUpdate=r,L.type=i}function Ct(e){th(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function wt(e){let t=e.target;t.removeEventListener(`dispose`,wt),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){st.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&st.releaseShaderCache(e)})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=mn(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=at.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=it.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?it.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Tt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&dt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,un(e,t,r),e.side=0,e.needsUpdate=!0,un(e,t,r),e.side=2):un(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ut.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,(_e=dt.init(this.clippingPlanes,ve))===!0&&dt.setGlobalState(this.clippingPlanes,t),D!==null&&L.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Tt(o,n,t,e),r.add(o)}else Tt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Et=null;function en(){nn.stop()}function tn(){nn.start()}let nn=new Eb;nn.setAnimationLoop(function(e){Et&&Et(e)}),typeof self<`u`&&nn.setContext(self),this.setAnimationLoop=function(e){Et=e,bt.setAnimationLoop(e),e===null?nn.stop():nn.start()},bt.addEventListener(`sessionstart`,en),bt.addEventListener(`sessionend`,tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){th(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=bt.enabled===!0&&bt.isPresenting===!0,r=w!==null&&(ne===null||n)&&w.begin(T,ne);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(t),t=bt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,ne),x=ut.get(e,C.length),x.init(t),x.state.textureUnits=nt.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?N.setFromArrayCamera(t):ge.setFromProjectionMatrix(ye,ym,t.reversedDepth),ve=this.localClippingEnabled,_e=dt.init(this.clippingPlanes,ve),b=lt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rn(e,t,-1/0,T.sortObjects)}rn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(fe,pe),(Ce=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1)&&ft.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&dt.beginShadows();let i=x.state.shadowsArray;if(L.render(i,e,t),_e===!0&&dt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)on(n,r,e,i[t]);Ce&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];an(b,e,n,n.viewport)}}else r.length>0&&on(n,r,e,t),Ce&&ft.render(e),an(b,e,t)}ne!==null&&te===0&&(nt.updateMultisampleRenderTarget(ne),nt.updateRenderTargetMipmap(ne)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),_t.resetDefaultState(),re=-1,ie=null,C.pop(),C.length>0?(x=C[C.length-1],nt.setTextureUnits(x.state.textureUnits),_e===!0&&dt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function rn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?N:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=ot.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?N:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ot.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rn(i[e],t,n,r)}function an(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&dt.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ae.copy(r)),i.length>0&&sn(i,t,n),a.length>0&&sn(a,t,n),o.length>0&&sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function on(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ug(1,1,{generateMipmaps:!0,type:e?sf:Ed,minFilter:Td,samples:Math.max(4,et.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wh.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ae;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ce),(le=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&ft.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&dt.setGlobalState(T.clippingPlanes,r),sn(e,n,r),nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ce,le),d!==void 0&&(r.viewport=d),T.toneMapping=u}function sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&cn(o,t,n,s,l,c)}}function cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ln(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function un(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=st.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=st.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=rt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,wt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pn(e,s),d}else s.uniforms=st.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=st.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=dt.uniform),pn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ln(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function dn(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=un(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function fn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=w7.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pn(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function mn(e,t,n,r,i){t.isScene!==!0&&(t=Se),nt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ne===null?T.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:wh.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=rt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==ie)){let t=e===ie&&r.id===re;dt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==dt.numPlanes||v.numIntersection!==dt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ln(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?dn(r,t,i,s,h):un(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,ee=!1,k=w.getUniforms(),A=v.uniforms;if(F.useProgram(w.program)&&(ee=O=E=!0),r.id!==re&&(re=r.id,O=!0),E||ie!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(P,`projectionMatrix`,e.projectionMatrix),k.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),et.logarithmicDepthBuffer&&k.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,ee=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(P,`sunShadowMap`,b.state.sunShadowMap,nt),b.state.directionalShadowMap.length>0&&k.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,nt),b.state.spotShadowMap.length>0&&k.setValue(P,`spotShadowMap`,b.state.spotShadowMap,nt),b.state.pointShadowMap.length>0&&k.setValue(P,`pointShadowMap`,b.state.pointShadowMap,nt)),i.isSkinnedMesh){k.setOptional(P,i,`bindMatrix`),k.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(P,`boneTexture`,e.boneTexture,nt))}i.isBatchedMesh&&(k.setOptional(P,i,`batchingTexture`),k.setValue(P,`batchingTexture`,i._matricesTexture,nt),k.setOptional(P,i,`batchingIdTexture`),k.setValue(P,`batchingIdTexture`,i._indirectTexture,nt),k.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(P,`batchingColorTexture`,i._colorsTexture,nt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&pt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=oC()),O){if(k.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&hn(A,ee),a&&r.fog===!0&&ct.refreshFogUniforms(A,a),ct.refreshMaterialUniforms(A,r,j,de,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}w7.upload(P,fn(v),A,nt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(w7.upload(P,fn(v),A,nt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(P,`center`,i.center),k.setValue(P,`modelViewMatrix`,i.modelViewMatrix),k.setValue(P,`normalMatrix`,i.normalMatrix),k.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,w),vt.bind(n,w)}}return w}function hn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ne=e,A=t,te=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest,F.viewport(ae),F.scissor(oe),F.setScissorTest(se),re=-1;return}if(o.__webglFramebuffer===void 0)nt.setupRenderTarget(e);else if(o.__hasExternalTextures)nt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);nt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&nt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest}else ae.copy(me).multiplyScalar(j).round(),oe.copy(M).multiplyScalar(j).round(),se=he;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ae),F.scissor(oe),F.setScissorTest(se),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}re=-1};function gn(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=et.textureFormatReadable(e.format),t.__typeReadable=et.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){th(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=gn(o);if(u.__formatReadable===!1){th(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){th(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=gn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,gt.convert(u),gt.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await rh(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;nt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(nt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(nt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(nt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ee),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,k);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&nt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?nt.setTextureCube(e,0):e.isData3DTexture?nt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?nt.setTexture2DArray(e,0):nt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){A=0,te=0,ne=null,F.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ym}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wh._getDrawingBufferColorSpace(e),t.unpackColorSpace=wh._getUnpackColorSpace()}},cC=new Q;function lC(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;cC.copy(t),cC[r]=0,cC.normalize();let l=.5*o/(o+s),u=1-cC.angleTo(e)/c;return Math.sign(cC[n])===1?u*l:s/(o+s)+l+l*(1-u)}var uC=class e extends Sy{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new Q,c=new Q,l=new Q(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new Q,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=lC(m,c,`z`,`y`,i,n),f[a+1]=1-lC(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-lC(m,c,`z`,`y`,i,n),f[a+1]=1-lC(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-lC(m,c,`x`,`z`,i,e),f[a+1]=lC(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-lC(m,c,`x`,`z`,i,e),f[a+1]=1-lC(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-lC(m,c,`x`,`y`,i,e),f[a+1]=1-lC(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=lC(m,c,`x`,`y`,i,e),f[a+1]=1-lC(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},dC=class extends T_{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new Sy;e.deleteAttribute(`uv`);let t=new g3({side:1}),n=new g3,r=new nb(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new Tv(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new uy(e,n,6),o=new h_;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new Tv(e,fC(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new Tv(e,fC(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new Tv(e,fC(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new Tv(e,fC(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Tv(e,fC(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Tv(e,fC(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fC(e){return new v3({color:0,emissive:0xffffff,emissiveIntensity:e})}var pC=[`U`,`R`,`F`,`D`,`L`,`B`],mC={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},hC={U:{col:[1,0,0],row:[0,0,1]},F:{col:[1,0,0],row:[0,-1,0]},R:{col:[0,0,-1],row:[0,-1,0]},B:{col:[-1,0,0],row:[0,-1,0]},L:{col:[0,0,1],row:[0,-1,0]},D:{col:[1,0,0],row:[0,0,-1]}},gC=new Map,_C=(e,t)=>`${e[0]},${e[1]},${e[2]}|${t[0]},${t[1]},${t[2]}`,vC=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n];function yC(e){let t=gC.get(e);if(t)return t;let n=[],r=new Map;pC.forEach((t,i)=>{let a=mC[t],{col:o,row:s}=hC[t];for(let c=0;c<e;c++)for(let l=0;l<e;l++){let u=[a[0]*(e-1),a[1]*(e-1),a[2]*(e-1)];u=vC(u,o,-(e-1)+2*l),u=vC(u,s,-(e-1)+2*c);let d=vC(u,a),f=n.length;n.push({index:f,face:t,faceIndex:i,row:c,col:l,pos:d,normal:a,cubie:u}),r.set(_C(d,a),f)}});let i={n:e,stickers:n,keyToIndex:r};return gC.set(e,i),i}function bC(e,t,n){let[r,i,a]=e;return t===0?[r,-n*a,n*i]:t===1?[n*a,i,-n*r]:[-n*i,n*r,a]}var xC=new Map;function SC(e,t){let n=`${e}:${t.axis}:${t.layers.join(`,`)}:${t.quarters}`,r=xC.get(n);if(r)return r;let{stickers:i,keyToIndex:a}=yC(e),o=new Int16Array(i.length),s=new Set(t.layers);for(let e of i){if(!s.has(e.cubie[t.axis])){o[e.index]=e.index;continue}let n=e.pos,r=e.normal;for(let e=0;e<t.quarters;e++)n=bC(n,t.axis,1),r=bC(r,t.axis,1);let i=a.get(_C(n,r));if(i===void 0)throw Error(`bad move geometry`);o[e.index]=i}return xC.set(n,o),o}var CC={R:{axis:0,sign:1},L:{axis:0,sign:-1},U:{axis:1,sign:1},D:{axis:1,sign:-1},F:{axis:2,sign:1},B:{axis:2,sign:-1}},wC=/^(\d+)?(?:-(\d+))?([RLUDFBrludfbMESxyz])(w)?(2|3)?('?)(2)?$/;function TC(e){let t=wC.exec(e.trim());if(!t)throw Error(`Unknown move: ${e}`);let[,n,r,i,a,o,s,c]=t,l=1,u=Number(o||c||1);u===2?l=2:u===3&&(l=-1),s&&l!==2&&(l=l===1?-1:1);let d=i,f=1,p=1;return/[rludfb]/.test(i)?(d=i.toUpperCase(),p=2,n&&(p=Number(n))):/[RLUDFB]/.test(i)&&(a?p=n?Number(n):2:n&&r?(f=Number(n),p=Number(r)):n&&(f=p=Number(n))),{family:d,from:f,to:p,amount:l}}function EC(e){return e.replace(/[()\[\]]/g,` `).split(/\s+/).filter(Boolean).map(TC)}function ew(e){let t=e.amount===2?`2`:e.amount===-1?`'`:``;if(/[MESxyz]/.test(e.family))return e.family+t;let n=``;if(e.from===1&&e.to===1)n=``;else if(e.from===1&&e.to===2)return`${e.family}w${t}`;else if(e.from===1)return`${e.to}${e.family}w${t}`;else n=e.from===e.to?String(e.from):`${e.from}-${e.to}`;return n+e.family+t}function tw(e){return{...e,amount:e.amount===2?2:-e.amount}}function nw(e){return EC(e).reverse().map(tw).map(ew).join(` `)}function rw(e,t){let n=[],r,i,a;for(let t=-(e-1);t<=e-1;t+=2)n.push(t);if(t.family===`x`||t.family===`y`||t.family===`z`)r=`xyz`.indexOf(t.family),i=1,a=n;else if(t.family===`M`||t.family===`E`||t.family===`S`)r=t.family===`M`?0:t.family===`E`?1:2,i=t.family===`S`?1:-1,a=e%2==1?[0]:n.filter(t=>Math.abs(t)<e-1);else{let n=CC[t.family];r=n.axis,i=n.sign;let o=Math.max(1,t.from),s=Math.min(e,t.to);a=[];for(let t=o;t<=s;t++)a.push(i*(e-1-2*(t-1)))}let o=t.amount===2?2:t.amount===1?i>0?3:1:i>0?1:3;return{axis:r,layers:a,quarters:o}}var iw=class e{n;colors;ids;constructor(e){this.n=e;let{stickers:t}=yC(e);this.colors=new Uint8Array(t.length),this.ids=new Int16Array(t.length);for(let e of t)this.colors[e.index]=e.faceIndex,this.ids[e.index]=e.index}clone(){let t=new e(this.n);return t.colors.set(this.colors),t.ids.set(this.ids),t}reset(){let{stickers:e}=yC(this.n);for(let t of e)this.colors[t.index]=t.faceIndex,this.ids[t.index]=t.index}applyRaw(e){let t=SC(this.n,e),n=new Uint8Array(this.colors.length),r=new Int16Array(this.ids.length);for(let e=0;e<t.length;e++)n[t[e]]=this.colors[e],r[t[e]]=this.ids[e];this.colors=n,this.ids=r}apply(e){let t=typeof e==`string`?EC(e):Array.isArray(e)?e:[e];for(let e of t)this.applyRaw(rw(this.n,e));return this}isSolved(){let e=this.n*this.n;for(let t=0;t<6;t++){let n=this.colors[t*e];for(let r=1;r<e;r++)if(this.colors[t*e+r]!==n)return!1}return!0}face(e){let t=this.n*this.n,n=[];for(let r=0;r<this.n;r++){let i=[];for(let n=0;n<this.n;n++)i.push(this.colors[e*t+r*this.n+n]);n.push(i)}return n}equals(e){if(e.n!==this.n)return!1;for(let t=0;t<this.colors.length;t++)if(this.colors[t]!==e.colors[t])return!1;return!0}};function aw(e,t,n,r){let i=(r%4+4)%4,a=`RUF`[t],o=`LDB`[t],s,c,l,u;return e%2==1&&n===0&&e>=3?(s=`MES`[t],c=1,l=t===2?1:-1):n>0?(s=a,c=(e-1-n)/2+1,l=1):(s=o,c=(e-1+n)/2+1,l=-1),u=i===2?2:i===1?l>0?-1:1:l>0?1:-1,{family:s,from:c,to:c,amount:u}}function ow(e){let t=[],n=e=>e.amount===2?2:e.amount===1?1:3;for(let r of e){let e=t[t.length-1];if(e&&e.family===r.family&&e.from===r.from&&e.to===r.to){let i=(n(e)+n(r))%4;t.pop(),i&&t.push({...r,amount:i===2?2:i===1?1:-1})}else t.push(r)}return t}var sw=[`W`,`R`,`G`,`Y`,`O`,`B`],cw=`#55534e`,lw=null;function uw(e,t){let n=e/2,r=new y2;r.moveTo(-n+t,-n),r.lineTo(n-t,-n),r.quadraticCurveTo(n,-n,n,-n+t),r.lineTo(n,n-t),r.quadraticCurveTo(n,n,n-t,n),r.lineTo(-n+t,n),r.quadraticCurveTo(-n,n,-n,n-t),r.lineTo(-n,-n+t),r.quadraticCurveTo(-n,-n,-n+t,-n);let i=new i3(r,5),a=i.attributes.position,o=new Float32Array(a.count*2);for(let t=0;t<a.count;t++)o[t*2]=a.getX(t)/e+.5,o[t*2+1]=a.getY(t)/e+.5;return i.setAttribute(`uv`,new a0(o,2)),i}function dw(e,t){let n=document.createElement(`canvas`);n.width=n.height=128;let r=n.getContext(`2d`);r.fillStyle=`#ffffff`,r.fillRect(0,0,128,128),r.fillStyle=t?`rgba(0,0,0,0.55)`:`rgba(0,0,0,0.42)`,r.font=`600 64px "Inter Tight", system-ui, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,64,70);let i=new vy(n);return i.colorSpace=pm,i.anisotropy=4,i}function fw(e){let t=e-1;return 1+2.15*t*t*t+1.15*t*t}var pw=class{canvas;cube;opts;onUserMove=null;onTurn=null;onSettled=null;renderer;scene=new T_;camera=new eb(30,1,.1,50);root=new g_;cubeGroup=new g_;cubies=[];stickerMeshes=[];stickerSlot=new Map;materials=[];greyMat;bodyMat;geos=[];shadow;queue=[];anim=null;drag=null;spinVel=new Z;raf=0;dirty=!0;ro;raycaster=new xb;disposed=!1;idleNext=0;visible=!0;io=null;lastFrame=performance.now();constructor(e,t,n){this.canvas=e,this.opts={finish:`gloss`,lite:!1,letters:!1,turnable:!0,spinnable:!0,idle:!1,lessMotion:!1,greyed:null,colorMap:void 0,tilt:void 0,...t},this.cube=n??new iw(t.n),this.renderer=new sC({canvas:e,antialias:!0,alpha:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.opts.lite?1.5:2)),this.renderer.outputColorSpace=pm,this.renderer.toneMapping=7,this.renderer.toneMappingExposure=1,this.renderer.setClearColor(0,0),this.camera.position.set(0,0,7.4),this.camera.lookAt(0,0,0),this.scene.add(this.root),this.root.add(this.cubeGroup);let[r,i]=this.opts.tilt??[.5,-.66];this.root.rotation.set(r,i,0,`XYZ`),this.setupLights(),this.build(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),`IntersectionObserver`in window&&(this.io=new IntersectionObserver(e=>{this.visible=e[0]?.isIntersecting??!0,this.visible&&this.kick()}),this.io.observe(e)),this.resize(),this.bindPointer(),this.kick()}setupLights(){if(!this.opts.lite){if(!lw||lw.renderer!==this.renderer){let e=new rx(this.renderer),t=e.fromScene(new dC,.04).texture;e.dispose(),lw={renderer:this.renderer,tex:t}}this.scene.environment=lw.tex,this.scene.environmentIntensity=.85}let e=new h6(0xfff6ec,2762274,this.opts.lite?1.6:.55);this.scene.add(e);let t=new ab(0xfff3e6,this.opts.lite?1.7:1.4);t.position.set(-3,5,6),this.scene.add(t);let n=new ab(0xffe2cc,.5);n.position.set(4,2,-4),this.scene.add(n);let r=document.createElement(`canvas`);r.width=r.height=128;let i=r.getContext(`2d`),a=i.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,`rgba(0,0,0,0.55)`),a.addColorStop(.5,`rgba(0,0,0,0.22)`),a.addColorStop(1,`rgba(0,0,0,0)`),i.fillStyle=a,i.fillRect(0,0,128,128);let o=new vy(r),s=new r3(4.2,4.2);this.geos.push(s),this.shadow=new Tv(s,new sv({map:o,transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=-1.95,this.shadow.scale.set(1,.55,1),this.scene.add(this.shadow)}makeMaterials(){for(let e of this.materials)e.dispose();this.greyMat?.dispose(),this.bodyMat?.dispose();let{finish:e,lite:t,letters:n,colors:r}=this.opts,i=(n,r)=>{let i=r?dw(r,n===cw):null;if(t)return new v3({color:n,map:i});let a={color:n,map:i};return e===`gloss`&&Object.assign(a,{roughness:.32,metalness:0,clearcoat:1,clearcoatRoughness:.08}),e===`matte`&&Object.assign(a,{roughness:.82,metalness:0,clearcoat:0}),e===`metal`&&Object.assign(a,{roughness:.28,metalness:.75,clearcoat:.6,clearcoatRoughness:.15}),e===`glass`&&Object.assign(a,{roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.86}),new _3(a)};this.materials=r.map((e,t)=>i(e,n?sw[t]:void 0)),this.greyMat=i(cw),this.bodyMat=t?new v3({color:1381394}):e===`glass`?new _3({color:0x9aa3ad,roughness:.05,metalness:0,transparent:!0,opacity:.22,clearcoat:1,depthWrite:!1}):e===`metal`?new _3({color:3815734,roughness:.3,metalness:.9}):new _3({color:1315601,roughness:e===`matte`?.8:.45,metalness:0,clearcoat:e===`gloss`?.4:0})}build(){for(let e of this.cubies)this.cubeGroup.remove(e.group);for(let e of this.geos.splice(1))e.dispose();this.cubies=[],this.stickerMeshes=[],this.stickerSlot.clear();let e=this.cube.n;this.makeMaterials(),this.cubeGroup.scale.setScalar(1/e);let t=new uC(1.96,1.96,1.96,this.opts.lite?2:3,.2),n=uw(1.74,e>5?.3:.26);this.geos.push(t,n);let r=new Map,i=yC(e);for(let e of i.stickers){let i=e.cubie.join(`,`),a=r.get(i);if(!a){a=new g_,a.position.set(...e.cubie);let n=new Tv(t,this.bodyMat);a.add(n),r.set(i,a),this.cubeGroup.add(a),this.cubies.push({group:a,home:new Q(...e.cubie),coord:e.cubie})}let o=new Tv(n,this.materials[0]),s=new Q(...e.normal);o.position.copy(s).multiplyScalar(.995),o.lookAt(s.clone().multiplyScalar(2)),a.add(o),this.stickerMeshes[e.index]=o,this.stickerSlot.set(o,e.index)}this.recolor()}setOptions(e){let t=e.n!==void 0&&e.n!==this.cube.n||e.lite!==void 0&&e.lite!==this.opts.lite,n=e.finish!==void 0||e.letters!==void 0||e.colors!==void 0;if(Object.assign(this.opts,e),e.n!==void 0&&e.n!==this.cube.n&&(this.stop(),this.cube=new iw(e.n)),t)this.build();else if(n){this.makeMaterials();for(let e of this.cubies)e.group.children[0].material=this.bodyMat;this.recolor()}else this.recolor();this.kick()}setCube(e){this.stop(),e.n===this.cube.n?(this.cube=e,this.recolor()):(this.cube=e,this.build()),this.kick()}recolor(){let e=this.opts.colorMap,t=this.opts.greyed;for(let n=0;n<this.stickerMeshes.length;n++){let r=this.stickerMeshes[n];if(!r)continue;let i=this.cube.colors[n];r.material=t&&t.has(this.cube.ids[n])?this.greyMat:this.materials[e?e[i]:i]}this.dirty=!0}get busy(){return!!this.anim||this.queue.length>0||!!this.drag&&this.drag.mode===`turn`}play(e,t=260){let n=typeof e==`string`?EC(e):Array.isArray(e)?e:[e],r=this.opts.lessMotion?0:t,i=n.map(e=>new Promise(t=>this.queue.push({move:e,dur:r,resolve:t})));return this.kick(),Promise.all(i).then(()=>void 0)}stop(){for(let e of this.queue)e.resolve();this.queue=[],this.anim&&this.finishAnim(this.anim),this.drag?.pivot&&this.dropPivot(this.drag.pivot),this.drag&&=null}reorient(e){if(!e)return;this.stop();let t=new _h;for(let n of EC(e)){let e=rw(this.cube.n,n),r=new Q(+(e.axis===0),+(e.axis===1),+(e.axis===2));t.premultiply(new _h().setFromAxisAngle(r,e.quarters*Math.PI/2))}this.cube.apply(e),this.root.quaternion.multiply(t.invert()),this.recolor(),this.kick()}resetView(){let[e,t]=this.opts.tilt??[.5,-.66],n=new _h().setFromEuler(new Cg(e,t,0,`XYZ`)),r=this.root.quaternion.clone(),i=performance.now(),a=this.opts.lessMotion?1:600,o=()=>{let e=Math.min(1,(performance.now()-i)/a);this.root.quaternion.slerpQuaternions(r,n,1-(1-e)**3),this.dirty=!0,this.kick(),e<1&&!this.disposed&&requestAnimationFrame(o)};this.spinVel.set(0,0),o()}dispose(){this.disposed=!0,cancelAnimationFrame(this.raf),this.ro.disconnect(),this.io?.disconnect(),this.unbind();for(let e of this.geos)e.dispose();for(let e of this.materials)e.dispose();this.greyMat.dispose(),this.bodyMat.dispose(),this.renderer.dispose()}kick(){this.disposed||this.raf||(this.lastFrame=performance.now(),this.raf=requestAnimationFrame(this.frame))}frame=e=>{if(this.raf=0,this.disposed)return;let t=Math.min(64,e-this.lastFrame);this.lastFrame=e;let n=!1;if(this.anim||!this.queue.length||this.drag&&this.drag.mode===`turn`||this.startNext(e),this.anim){let t=this.anim,r=t.dur<=0?1:Math.min(1,(e-t.start)/t.dur),i=this.opts.lessMotion?r:fw(r);this.setPivotAngle(t.pivot,t.raw.axis,t.from+(t.to-t.from)*i),r>=1&&this.finishAnim(t),n=!0}if(!this.drag&&(Math.abs(this.spinVel.x)>5e-5||Math.abs(this.spinVel.y)>5e-5)){this.spinBy(this.spinVel.x*t,this.spinVel.y*t);let e=.94**(t/16);this.spinVel.multiplyScalar(e),n=!0}if(this.opts.idle&&!this.drag&&!this.opts.lessMotion){if(this.spinBy(t*12e-5,0,!0),!this.anim&&!this.queue.length&&e>this.idleNext){if(this.idleNext){let e=this.cube.n,t=Math.floor(Math.random()*3),n=[];for(let t=-(e-1);t<=e-1;t+=2)n.push(t);let r=n[Math.floor(Math.random()*n.length)],i=Math.random()<.5?1:3;this.play(aw(e,t,r,i),520)}this.idleNext=e+2200+Math.random()*1400}n=!0}(this.dirty||n)&&(this.visible&&this.renderer.render(this.scene,this.camera),this.dirty=!1),(n||this.drag)&&this.visible&&this.kick()};resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t;let n=2.35,r=this.camera.fov*Math.PI/180,i=n/Math.tan(r/2),a=n/(Math.tan(r/2)*this.camera.aspect);this.camera.position.z=Math.max(i,a),this.camera.updateProjectionMatrix(),this.dirty=!0,this.kick()}layerCubies(e,t){let n=new Set(t);return this.cubies.filter(t=>n.has(t.coord[e]))}makePivot(e,t){let n=new h_;this.cubeGroup.add(n);for(let r of this.layerCubies(e,t))n.attach(r.group);return n}setPivotAngle(e,t,n){e.rotation.set(t===0?n:0,t===1?n:0,t===2?n:0),this.dirty=!0}dropPivot(e){for(let t of[...e.children])this.cubeGroup.attach(t);this.cubeGroup.remove(e);for(let e of this.cubies)e.group.position.copy(e.home),e.group.quaternion.identity();this.dirty=!0}startNext(e){let t=this.queue.shift(),n=rw(this.cube.n,t.move),r=this.makePivot(n.axis,n.layers),i=n.quarters===3?-1:n.quarters;this.anim={raw:n,pivot:r,from:0,to:i*Math.PI/2,start:e,dur:t.dur*(Math.abs(i)===2?1.35:1),move:t.move,resolve:t.resolve,commit:!0},this.onTurn?.(t.move)}finishAnim(e){this.anim=null,this.dropPivot(e.pivot),e.commit&&this.cube.applyRaw(e.raw),this.recolor(),e.resolve(),this.queue.length||this.onSettled?.()}bound=[];bindPointer(){let e=e=>this.pointerDown(e),t=e=>this.pointerMove(e),n=e=>this.pointerUp(e);this.canvas.addEventListener(`pointerdown`,e),this.canvas.addEventListener(`pointermove`,t),this.canvas.addEventListener(`pointerup`,n),this.canvas.addEventListener(`pointercancel`,n),this.bound=[[`pointerdown`,e],[`pointermove`,t],[`pointerup`,n],[`pointercancel`,n]]}unbind(){for(let[e,t]of this.bound)this.canvas.removeEventListener(e,t)}ndc(e){let t=this.canvas.getBoundingClientRect();return new Z((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1)}toScreen(e){let t=e.clone().project(this.camera),n=this.canvas.getBoundingClientRect();return new Z((t.x+1)/2*n.width,(1-t.y)/2*n.height)}pointerDown(e){if(!this.opts.turnable&&!this.opts.spinnable||e.button!==0&&e.pointerType===`mouse`||this.drag)return;this.raycaster.setFromCamera(this.ndc(e),this.camera);let t=this.raycaster.intersectObjects(this.cubeGroup.children,!0),n=-1;for(let e of t){let t=this.stickerSlot.get(e.object);if(t!==void 0){n=t;break}let r=e.object.parent;if(r&&e.face){let t=yC(this.cube.n),i=.3;for(let a of r.children){let r=this.stickerSlot.get(a);if(r===void 0)continue;let o=t.stickers[r].normal,s=o[0]*e.face.normal.x+o[1]*e.face.normal.y+o[2]*e.face.normal.z;s>i&&(i=s,n=r)}if(n>=0)break}}n>=0&&!this.opts.turnable&&(n=-1),n<0&&!this.opts.spinnable||(this.canvas.setPointerCapture(e.pointerId),this.drag={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,lastT:performance.now(),mode:n>=0?`pending`:`spin`,slot:n},this.spinVel.set(0,0),this.kick())}pointerMove(e){let t=this.drag;if(!t||t.id!==e.pointerId)return;let n=e.clientX-t.x,r=e.clientY-t.y,i=performance.now();if(t.mode===`pending`){if(Math.hypot(n,r)<8)return;this.anim||this.queue.length?t.mode=`spin`:this.beginTurn(t,n,r)}if(t.mode===`spin`){let n=e.clientX-t.lastX,r=e.clientY-t.lastY,a=.0085;this.spinBy(n*a,r*a);let o=Math.max(1,i-t.lastT);this.spinVel.set(n*a/o,r*a/o)}else if(t.mode===`turn`&&t.pivot&&t.screenDir){t.angle=(n*t.screenDir.x+r*t.screenDir.y)/this.pxPerRadian()*(t.dirSign??1),this.setPivotAngle(t.pivot,t.axis,t.angle);let a=Math.max(1,i-t.lastT);this.spinVel.set(((e.clientX-t.lastX)*t.screenDir.x+(e.clientY-t.lastY)*t.screenDir.y)/a,0)}t.lastX=e.clientX,t.lastY=e.clientY,t.lastT=i,this.kick()}pxPerRadian(){return Math.max(70,this.canvas.clientWidth*.22)}beginTurn(e,t,n){let r=yC(this.cube.n).stickers[e.slot],i=new Q(...r.normal),a=new Q(...r.pos),o=[0,1,2].filter(e=>r.normal[e]===0),s=new Z(t,n).normalize(),c=this.toScreen(this.cubeGroup.localToWorld(a.clone())),l={score:-1,axisIdx:0,sign:1,dir:new Z};for(let e of o){let t=new Q(+(e===0),+(e===1),+(e===2)),n=this.toScreen(this.cubeGroup.localToWorld(a.clone().add(t.clone().multiplyScalar(1.5)))).sub(c);if(n.length()<.001)continue;n.normalize();let r=n.dot(s);Math.abs(r)>l.score&&(l={score:Math.abs(r),axisIdx:e,sign:Math.sign(r)||1,dir:n})}let u=new Q(+(l.axisIdx===0),+(l.axisIdx===1),+(l.axisIdx===2)).multiplyScalar(l.sign),d=new Q().crossVectors(i,u),f=Math.abs(d.x)>.5?0:Math.abs(d.y)>.5?1:2,p=d.getComponent(f)>0?1:-1;e.mode=`turn`,e.axis=f,e.layer=r.cubie[f],e.screenDir=l.dir.clone().multiplyScalar(l.sign),e.dirSign=p,e.angle=0,e.pivot=this.makePivot(f,[e.layer])}pointerUp(e){let t=this.drag;if(t&&t.id===e.pointerId){try{this.canvas.releasePointerCapture(e.pointerId)}catch{}if(this.drag=null,t.mode===`turn`&&t.pivot){let e=this.spinVel.x*(t.dirSign??1)/this.pxPerRadian()*1e3;this.spinVel.set(0,0);let n=(t.angle??0)+Math.max(-1.2,Math.min(1.2,e*.12)),r=Math.round(n/(Math.PI/2));r===0&&Math.abs(e)>4&&(r=Math.sign(e)),r=Math.max(-2,Math.min(2,r)),n=r*Math.PI/2;let i={axis:t.axis,layers:[t.layer],quarters:(r%4+4)%4},a=aw(this.cube.n,t.axis,t.layer,i.quarters),o=Math.abs(n-(t.angle??0));this.anim={raw:i,pivot:t.pivot,from:t.angle??0,to:n,start:performance.now(),dur:this.opts.lessMotion?0:90+o*120,move:a,commit:r!==0,resolve:()=>{r!==0&&this.onUserMove?.(a)}},r!==0&&this.onTurn?.(a)}this.kick()}}spinBy(e,t,n=!1){let r=new _h().setFromAxisAngle(new Q(0,1,0),e);if(this.root.quaternion.premultiply(r),!n&&t){let e=new _h().setFromAxisAngle(new Q(1,0,0),t);this.root.quaternion.premultiply(e)}this.dirty=!0}};function mw(){try{let e=document.createElement(`canvas`);return!!(e.getContext(`webgl2`)||e.getContext(`webgl`))}catch{return!1}}var hw=null,gw=0;function _w(e=1){let t=performance.now();if(!(t-gw<35)){if(gw=t,J.vibrate&&`vibrate`in navigator)try{navigator.vibrate(8)}catch{}if(J.sound)try{(hw??=new AudioContext).state===`suspended`&&hw.resume();let t=hw.currentTime,n=Math.floor(hw.sampleRate*.03),r=hw.createBuffer(1,n,hw.sampleRate),i=r.getChannelData(0);for(let e=0;e<n;e++)i[e]=(Math.random()*2-1)*(1-e/n)**4;let a=hw.createBufferSource();a.buffer=r;let o=hw.createBiquadFilter();o.type=`bandpass`,o.frequency.value=1800+Math.random()*500,o.Q.value=1.2;let s=hw.createGain();s.gain.setValueAtTime(.22*e,t),s.gain.exponentialRampToValueAtTime(.001,t+.05),a.connect(o).connect(s).connect(hw.destination),a.start(t)}catch{}}}function vw(){if(J.sound)try{hw??=new AudioContext;let e=hw.currentTime;[660,990].forEach((t,n)=>{let r=hw.createOscillator(),i=hw.createGain();r.type=`sine`,r.frequency.value=t,i.gain.setValueAtTime(1e-4,e+n*.09),i.gain.exponentialRampToValueAtTime(.12,e+n*.09+.01),i.gain.exponentialRampToValueAtTime(1e-4,e+n*.09+.4),r.connect(i).connect(hw.destination),r.start(e+n*.09),r.stop(e+n*.09+.45)})}catch{}}var yw=Sc(`<rect></rect>`),bw=Sc(`<svg aria-hidden="true" class="net svelte-1e53ncb"></svg>`);function xw(e,t){at(t,!0);let n=Su(t,`size`,3,14),r=Su(t,`gap`,3,1.5),i=Su(t,`colorMap`,3,void 0),a=[[0,1,0],[1,2,1],[2,1,1],[3,1,2],[4,0,1],[5,3,1]],o=L(()=>t.cube.n),s=L(()=>n()*(3/Math.max(3,U(o)))),c=L(()=>U(s)*U(o)+r()*2),l=L(()=>{let e=[];for(let[n,r,l]of a){let a=t.cube.face(n);for(let t=0;t<U(o);t++)for(let n=0;n<U(o);n++){let o=a[t][n];e.push({x:r*U(c)+n*U(s),y:l*U(c)+t*U(s),c:J.colors[i()?i()[o]:o]})}}return e});var u=bw();Sl(u,21,()=>U(l),ml,(e,t)=>{var n=yw();H(e=>{q(n,`x`,U(t).x+r()/2),q(n,`y`,U(t).y+r()/2),q(n,`width`,U(s)-r()),q(n,`height`,U(s)-r()),q(n,`rx`,e),q(n,`fill`,U(t).c)},[()=>Math.max(1,U(s)*.18)]),G(e,n)}),N(u),H(()=>{q(u,`width`,U(c)*4),q(u,`height`,U(c)*3),q(u,`viewBox`,`0 0 ${U(c)*4} ${U(c)*3}`)}),G(e,u),ot()}var Sw=`#55534e`,Cw=(e,t)=>{let n=parseInt(e.slice(1),16);return`rgb(${Math.round((n>>16)*t)},${Math.round((n>>8&255)*t)},${Math.round((n&255)*t)})`};function ww(e,t,n){let{cx:r,cy:i,s:a,greyed:o,colorMap:s}=n,c=e.n,l=(e,t,n)=>`${(r+(e-n)*.866*a).toFixed(1)},${(i+(e+n)*.5*a-t*a).toFixed(1)}`,u=[{f:0,o:[0,1,0],a:[1,0,0],b:[0,0,1],sh:1},{f:2,o:[0,1,1],a:[1,0,0],b:[0,-1,0],sh:.82},{f:1,o:[1,1,1],a:[0,0,-1],b:[0,-1,0],sh:.66}],d=[],f=.07;for(let r of u){let i=(e,t)=>l(r.o[0]+r.a[0]*e+r.b[0]*t,r.o[1]+r.a[1]*e+r.b[1]*t,r.o[2]+r.a[2]*e+r.b[2]*t);d.push({pts:[i(0,0),i(1,0),i(1,1),i(0,1)].join(` `),fill:`#141311`});for(let a=0;a<c;a++)for(let l=0;l<c;l++){let u=r.f*c*c+a*c+l,p=e.colors[u],m=t[s?s[p]:p];o&&o.has(e.ids[u])&&(m=Sw);let h=(l+f)/c,g=(l+1-f)/c,_=(a+f)/c,v=(a+1-f)/c;d.push({pts:[i(h,_),i(g,_),i(g,v),i(h,v)].join(` `),fill:n.shadeSides===!1?m:Cw(m,r.sh)})}}return d}function Tw(e,t,n){let r=n.cell??20,i=r*.42,a=[],o=r=>{let i=e.colors[r];return n.mode===`oll`?i===0?t[n.colorMap?n.colorMap[0]:0]:Sw:t[n.colorMap?n.colorMap[i]:i]},s=i+2;for(let e=0;e<3;e++)for(let t=0;t<3;t++)a.push({x:s+t*r,y:s+e*r,w:r-2,h:r-2,fill:o(e*3+t)});for(let e=0;e<3;e++)a.push({x:s+e*r,y:0,w:r-2,h:i-1,fill:o(45+(2-e))}),a.push({x:s+e*r,y:s+3*r,w:r-2,h:i-1,fill:o(18+e)}),a.push({x:0,y:s+e*r,w:i-1,h:r-2,fill:o(36+e)}),a.push({x:s+3*r,y:s+e*r,w:i-1,h:r-2,fill:o(9+(2-e))});let c=[];if(n.mode===`pll`){let t=e=>{let t=Math.floor(e/3),n=e%3;return[s+n*r+(r-2)/2,s+t*r+(r-2)/2]};for(let n=0;n<9;n++){if(n===4)continue;let r=e.ids[n];if(r!==n&&r<9){let[e,i]=t(n),[a,o]=t(r);c.push({x1:e,y1:i,x2:a,y2:o})}}}return{cells:a,arrows:c,size:s*2+3*r-2}}function Ew(e){let t=yC(3),n=new Set(e.map(e=>e.join(`,`))),r=new Set;for(let e of t.stickers)e.cubie[1]===2&&!n.has(e.cubie.join(`,`))&&r.add(e.index);return r}var eT=Sc(`<polygon stroke-width="1" stroke-linejoin="round" class="svelte-1sa2n2"></polygon>`),tT=W(`<div class="fb svelte-1sa2n2"><svg viewBox="30 28 140 152" aria-hidden="true"></svg></div>`),nT=W(`<div class="fb svelte-1sa2n2"><!></div>`),rT=W(`<canvas></canvas>`),iT=W(`<div class="cube3d svelte-1sa2n2" role="img"><!></div>`);function aT(e,t){at(t,!0);let n=Su(t,`n`,3,3),r=Su(t,`cube`,3,void 0),i=Su(t,`turnable`,3,!0),a=Su(t,`spinnable`,3,!0),o=Su(t,`idle`,3,!1),s=Su(t,`sound`,3,!0),c=Su(t,`colorMap`,3,void 0),l=Su(t,`greyed`,3,null),u=Su(t,`tilt`,3,void 0),d=Su(t,`label`,3,`A 3D cube`),f=Su(t,`onUserMove`,3,void 0),p=Su(t,`onView`,3,void 0),m=Su(t,`onFallback`,3,void 0),h=sr(void 0),g=sr(null),_=sr(!1),v=sr(null),y=L(()=>U(v)&&!i()?ww(U(v),J.colors,{cx:100,cy:104,s:64,shadeSides:!0,colorMap:c(),greyed:l()}):null);Cu(()=>{if(!mw())R(_,!0),R(v,r()??new iw(n()),!0),m()?.();else{try{let e=new pw(U(h),{n:n(),colors:[...J.colors],finish:J.finish,lite:J.lite,letters:J.letters,turnable:i(),spinnable:a(),idle:o(),colorMap:c(),greyed:l(),tilt:u(),lessMotion:id()},r());e.onUserMove=e=>f()?.(e),e.onTurn=()=>{s()&&_w()},R(g,e,!0),p()?.(e)}catch{R(_,!0),R(v,r()??new iw(n()),!0),m()?.()}return()=>U(g)?.dispose()}}),Ti(()=>{let e=[...J.colors],t={finish:J.finish,letters:J.letters,lite:J.lite,colors:e,lessMotion:id()};U(g)?.setOptions(t)}),Ti(()=>{U(g)?.setOptions({greyed:l(),colorMap:c()})}),Ti(()=>{U(g)&&n()!==U(g).cube.n&&U(g).setOptions({n:n()})});var b=iT(),x=z(b),S=e=>{var t=wc(),n=Tr(t),r=e=>{var t=tT(),n=z(t);let r;Sl(n,21,()=>U(y),ml,(e,t)=>{var n=eT();H(()=>{q(n,`points`,U(t).pts),q(n,`fill`,U(t).fill),q(n,`stroke`,U(t).fill)}),G(e,n)}),N(n),N(t),H(()=>r=nu(n,0,`iso svelte-1sa2n2`,null,r,{float:o()})),G(e,t)},i=e=>{var t=nT();xw(z(t),{get cube(){return U(v)}}),N(t),G(e,t)};il(n,e=>{U(y)?e(r):e(i,-1)}),G(e,t)},C=e=>{var t=rT();let n;_u(t,e=>R(h,e),()=>U(h)),H(()=>n=nu(t,1,`svelte-1sa2n2`,null,n,{still:!i()&&!a()})),G(e,t)};il(x,e=>{U(_)&&U(v)?e(S):e(C,-1)}),N(b),H(()=>q(b,`aria-label`,d())),G(e,b),ot()}var oT={2:11,3:22,4:40,5:60,6:80,7:100};function sT(e,t=oT[e]??25,n=Math.random){let r=[];for(let t=-(e-1);t<=e-1;t+=2)r.push(t);let i=[],a=-1,o=99;for(;i.length<t;){let t=Math.floor(n()*3),s=e<=3?r.filter(e=>e!==0):r,c=s[Math.floor(n()*s.length)];if(t===a&&c===o||t===a&&i.length>=2&&n()<.5)continue;let l=1+Math.floor(n()*3);i.push(aw(e,t,c,l)),a=t,o=c}return i}var cT=W(`<a class="chip svelte-1nmp6pz"> </a>`),lT=W(`<span class="mono big9 svelte-1nmp6pz">9.84</span><span class="accent small svelte-1nmp6pz"> </span>`,1),uT=W(`<!><span class="soon svelte-1nmp6pz"> </span>`,1),dT=Sc(`<polygon stroke-width="1" stroke-linejoin="round"></polygon>`),fT=Sc(`<svg width="112" height="116" viewBox="0 0 120 124" aria-hidden="true"></svg>`),pT=W(`<span class="mono alg svelte-1nmp6pz">R U R' U' R' F R2 U' R'</span><span class="muted small svelte-1nmp6pz">T perm · PLL</span>`,1),mT=W(`<div class="prog svelte-1nmp6pz"><span class="muted small svelte-1nmp6pz"> </span> <span class="bar svelte-1nmp6pz"><span style="width: 43%" class="svelte-1nmp6pz"></span></span> <span> </span></div>`),hT=W(`<a class="row svelte-1nmp6pz"><span class="num mono svelte-1nmp6pz"> </span> <div class="txt svelte-1nmp6pz"><div class="rowtitle svelte-1nmp6pz"> </div><p class="svelte-1nmp6pz"> </p></div> <div class="tile card svelte-1nmp6pz"><!></div></a>`),gT=W(`<a class="step svelte-1nmp6pz"><div class="mono accent svelte-1nmp6pz"></div> <h3 class="svelte-1nmp6pz"> </h3> <p class="svelte-1nmp6pz"> </p></a>`),_T=W(`<details class="svelte-1nmp6pz"><summary class="svelte-1nmp6pz"> <!></summary> <p class="svelte-1nmp6pz"> </p></details>`),vT=W(`<div class="home svelte-1nmp6pz"><section class="hero wrap svelte-1nmp6pz"><div class="glow" style="right: -160px; top: 0; width: 820px; height: 660px"></div> <div class="copy svelte-1nmp6pz"><span class="eyebrow svelte-1nmp6pz"><span class="dot svelte-1nmp6pz"></span> </span> <h1 class="svelte-1nmp6pz"> </h1> <p class="lead svelte-1nmp6pz"> </p> <div class="ctas svelte-1nmp6pz"><a class="btn solid big svelte-1nmp6pz"> <span class="dot-arrow svelte-1nmp6pz"><!></span></a> <a class="btn ghost big svelte-1nmp6pz"> </a></div></div> <div class="art svelte-1nmp6pz"><!></div></section> <section class="wrap sizes svelte-1nmp6pz"><p class="kicker svelte-1nmp6pz"> </p> <div class="chips svelte-1nmp6pz"></div></section> <section class="wrap rows svelte-1nmp6pz"></section> <section class="cream svelte-1nmp6pz"><div class="wrap svelte-1nmp6pz"><h2> </h2> <div class="steps svelte-1nmp6pz"></div> <div class="faq svelte-1nmp6pz"><h2 class="svelte-1nmp6pz"> </h2> <div class="qs svelte-1nmp6pz"></div></div></div></section> <section class="closing svelte-1nmp6pz"><div class="glow" style="left: 50%; top: 80px; width: 640px; height: 400px; transform: translateX(-50%)"></div> <h2 class="big svelte-1nmp6pz"> </h2> <a class="circle svelte-1nmp6pz"><!></a> <p class="foot svelte-1nmp6pz"> </p></section></div>`);function yT(e,t){at(t,!0);let n=7,r=new iw(4).apply(sT(4,24,()=>(n=n*16807%0x7fffffff)/0x7fffffff)),i=L(()=>ww(r,J.colors,{cx:60,cy:64,s:44,shadeSides:!0})),a=[2,3,4,5,6,7],o=typeof matchMedia<`u`&&matchMedia(`(pointer: fine)`).matches,s=[{n:`01`,title:`home.r1`,body:`home.r1d`,to:`timer`},{n:`02`,title:`home.r2`,body:`home.r2d`,to:`solve`},{n:`03`,title:`home.r3`,body:`home.r3d`,to:`play`},{n:`04`,title:`home.r4`,body:`home.r4d`,to:`learn`},{n:`05`,title:`home.r5`,body:`home.r5d`,to:`learn/lesson/beginner`}],c=[[`home.s1`,`home.s1d`,`learn/lesson/notation`],[`home.s2`,`home.s2d`,`learn/lesson/beginner`],[`home.s3`,`home.s3d`,`play`]],l=[[`home.q1`,`home.a1`],[`home.q2`,`home.a2`],[`home.q3`,`home.a3`],[`home.q4`,`home.a4`]];var u=vT(),d=z(u),f=V(z(d),2),p=z(f),m=V(z(p),1,!0);N(p);var h=V(p,2),_=B(h,!0),v=V(h,2),y=B(v,!0),b=V(v,2),x=z(b),S=z(x,!0),C=V(S);X(z(C),{name:`arrow`,size:18,stroke:2}),N(C),N(x);var w=V(x,2),T=B(w,!0);N(b),N(f);var E=V(f,2);aT(z(E),{n:3,idle:!0,turnable:!1,get spinnable(){return o},sound:!1,label:`A 3D cube turning by itself`}),N(E),N(d);var D=V(d,2),O=z(D),ee=B(O,!0),k=V(O,2);Sl(k,21,()=>a,ml,(e,t)=>{var n=cT(),r=B(n);H(e=>{q(n,`href`,e),K(r,`${U(t)??``}x${U(t)??``}`)},[()=>ed(`play?n=${U(t)}`)]),G(e,n)}),N(k),N(D);var A=V(D,2);Sl(A,21,()=>s,ml,(e,t)=>{var n=hT(),r=z(n),a=B(r,!0),o=V(r,2),s=z(o),c=B(s,!0),l=B(V(s),!0);N(o);var u=V(o,2),d=z(u),f=e=>{var t=lT(),n=B(V(Tr(t)),!0);H(e=>K(n,e),[()=>Y(`home.r1c`)]),G(e,t)},p=e=>{var t=uT(),n=Tr(t);X(n,{name:`camera`,size:30});var r=B(V(n),!0);H(e=>K(r,e),[()=>Y(`home.r2c`)]),G(e,t)},m=e=>{var t=fT();Sl(t,21,()=>U(i),ml,(e,t)=>{var n=dT();H(()=>{q(n,`points`,U(t).pts),q(n,`fill`,U(t).fill),q(n,`stroke`,U(t).fill)}),G(e,n)}),N(t),G(e,t)},h=e=>{var t=pT();_e(),G(e,t)},g=e=>{var t=mT(),n=z(t),r=B(n,!0),i=B(V(n,4),!0);N(t),H((e,t)=>{K(r,e),K(i,t)},[()=>Y(`home.r5c`),()=>Y(`home.r5s`)]),G(e,t)};il(d,e=>{U(t).n===`01`?e(f):U(t).n===`02`?e(p,1):U(t).n===`03`?e(m,2):U(t).n===`04`?e(h,3):e(g,-1)}),N(u),N(n),H((e,r,i)=>{q(n,`href`,e),K(a,U(t).n),K(c,r),K(l,i)},[()=>ed(U(t).to),()=>Y(U(t).title),()=>Y(U(t).body)]),G(e,n)}),N(A);var te=V(A,2),ne=z(te),re=z(ne),ie=B(re,!0),ae=V(re,2);Sl(ae,21,()=>c,ml,(e,t,n)=>{let r=ft(()=>g(U(t),3)),i=()=>U(r)[0],a=()=>U(r)[1],o=()=>U(r)[2];var s=gT(),c=z(s);c.textContent=`0${n+1}`;var l=V(c,2),u=B(l,!0),d=B(V(l,2),!0);N(s),H((e,t,n)=>{q(s,`href`,e),K(u,t),K(d,n)},[()=>ed(o()),()=>Y(i()),()=>Y(a())]),G(e,s)}),N(ae);var oe=V(ae,2),se=z(oe),ce=B(se,!0),le=V(se,2);Sl(le,21,()=>l,ml,(e,t)=>{let n=ft(()=>g(U(t),2)),r=()=>U(n)[0],i=()=>U(n)[1];var a=_T(),o=z(a),s=z(o,!0);X(V(s),{name:`plus`,size:18}),N(o);var c=B(V(o,2),!0);N(a),H((e,t)=>{K(s,e),K(c,t)},[()=>Y(r()),()=>Y(i())]),G(e,a)}),N(le),N(oe),N(ne),N(te);var ue=V(te,2),de=V(z(ue),2),j=B(de,!0),fe=V(de,2);X(z(fe),{name:`arrow`,size:36,stroke:2}),N(fe);var pe=B(V(fe,2),!0);N(ue),N(u),H((e,t,n,r,i,a,o,s,c,l,u,d,f,p)=>{K(m,e),K(_,t),K(y,n),q(x,`href`,r),K(S,i),q(w,`href`,a),K(T,o),K(ee,s),K(ie,c),K(ce,l),K(j,u),q(fe,`href`,d),q(fe,`aria-label`,f),K(pe,p)},[()=>Y(`home.eyebrow`),()=>Y(`home.title`),()=>Y(`home.lead`),()=>ed(`timer`),()=>Y(`home.start`),()=>ed(`play`),()=>Y(`home.solve`),()=>Y(`home.sizes`),()=>Y(`home.stepsTitle`),()=>Y(`home.faq`),()=>Y(`home.closing`),()=>ed(`timer`),()=>Y(`home.start`),()=>Y(`home.footer`)]),G(e,u),ot()}var bT=W(`<small class="svelte-aw96os"> </small>`),xT=W(`<label class="row svelte-aw96os"><span class="txt svelte-aw96os"><span> </span><!></span> <input type="checkbox" role="switch" class="svelte-aw96os"/> <span class="sw svelte-aw96os" aria-hidden="true"></span></label>`);function ST(e,t){at(t,!0);let n=Su(t,`checked`,15,!1),r=Su(t,`hint`,3,``);var i=xT(),a=z(i),o=z(a),s=B(o,!0),c=V(o),l=e=>{var t=bT(),n=B(t,!0);H(()=>K(n,r())),G(e,t)};il(c,e=>{r()&&e(l)}),N(a);var u=V(a,2);cu(u),_e(2),N(i),H(()=>K(s,t.label)),pu(u,n),G(e,i),ot()}var CT=W(`<button type="button" role="radio"> </button>`),wT=W(`<div class="seg svelte-1lde95s" role="radiogroup"></div>`);function TT(e,t){at(t,!0);let n=Su(t,`value`,15);var r=wT();Sl(r,21,()=>t.options,ml,(e,t)=>{var r=CT();let i;var a=B(r,!0);H(()=>{q(r,`aria-checked`,n()===U(t).value),i=nu(r,1,`svelte-1lde95s`,null,i,{on:n()===U(t).value}),K(a,U(t).label)}),dc(`click`,r,()=>n(U(t).value)),G(e,r)}),N(r),H(()=>q(r,`aria-label`,t.label)),G(e,r),ot()}fc([`click`]);var ET=_r({prompt:null});typeof window<`u`&&(window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),ET.prompt=e}),window.addEventListener(`appinstalled`,()=>ET.prompt=null));async function eE(){let e=ET.prompt;if(e){ET.prompt=null;try{await e.prompt(),await e.userChoice}catch{}}}var tE=W(`<label class="sw svelte-ledzjv"><input type="color" class="svelte-ledzjv"/> <span> </span></label>`),nE=W(`<button class="link svelte-ledzjv" type="button"> </button>`),rE=W(`<section class="inst svelte-ledzjv"><div><p class="it svelte-ledzjv"> </p><p class="muted small svelte-ledzjv"> </p></div> <button class="btn solid small svelte-ledzjv" type="button"> </button></section>`),iE=W(`<div class="scrim svelte-ledzjv" aria-hidden="true"></div> <div role="dialog" aria-modal="true"><div class="head svelte-ledzjv"><h2 class="svelte-ledzjv"> </h2> <button class="x svelte-ledzjv" type="button"><!></button></div> <section class="svelte-ledzjv"><h3 class="svelte-ledzjv"><!> </h3> <!></section> <section class="svelte-ledzjv"><h3 class="svelte-ledzjv"><!> </h3> <!></section> <section class="svelte-ledzjv"><h3 class="svelte-ledzjv"><!> </h3> <!> <!></section> <section class="svelte-ledzjv"><h3 class="svelte-ledzjv"><!> </h3> <div class="swatches svelte-ledzjv"></div> <!> <!></section> <section class="svelte-ledzjv"><h3 class="svelte-ledzjv"><!> </h3> <!> <!> <!></section> <!> <section class="about svelte-ledzjv"><h3 class="svelte-ledzjv"><!> </h3> <p class="svelte-ledzjv"> </p> <p class="muted small svelte-ledzjv"> </p> <div class="sig svelte-ledzjv"><!><span> </span></div></section></div>`,1);function aE(e,t){at(t,!0);let n=Su(t,`open`,15,!1),r=Su(t,`side`,3,`left`),i=[`U`,`R`,`F`,`D`,`L`,`B`],a=sr(void 0);Ti(()=>{if(!n())return;let e=document.activeElement;queueMicrotask(()=>U(a)?.querySelector(`button, input, a`)?.focus());let t=e=>{e.key===`Escape`&&n(!1)};return addEventListener(`keydown`,t),()=>{removeEventListener(`keydown`,t),e?.focus?.()}});var o=wc(),s=Tr(o),c=e=>{var t=iE(),o=Tr(t),s=V(o,2),c=z(s),l=z(c),u=B(l,!0),d=V(l,2);X(z(d),{name:`close`,size:18}),N(d),N(c);var f=V(c,2),p=z(f),m=z(p);X(m,{name:`globe`,size:16});var h=V(m,1,!0);N(p);var g=V(p,2);{let e=L(()=>Y(`drawer.language`));TT(g,{get label(){return U(e)},options:[{value:`en`,label:`English`},{value:`fil`,label:`Filipino`}],get value(){return J.lang},set value(e){J.lang=e}})}N(f);var _=V(f,2),v=z(_),y=z(v);X(y,{name:`moon`,size:16});var b=V(y,1,!0);N(v);var x=V(v,2);{let e=L(()=>Y(`drawer.theme`)),t=L(()=>[{value:`dark`,label:Y(`theme.dark`)},{value:`light`,label:Y(`theme.light`)},{value:`system`,label:Y(`theme.system`)}]);TT(x,{get label(){return U(e)},get options(){return U(t)},get value(){return J.theme},set value(e){J.theme=e}})}N(_);var S=V(_,2),C=z(S),w=z(C);X(w,{name:`play`,size:16});var T=V(w,1,!0);N(C);var E=V(C,2);{let e=L(()=>Y(`drawer.finish`)),t=L(()=>[{value:`gloss`,label:Y(`finish.gloss`)},{value:`matte`,label:Y(`finish.matte`)},{value:`metal`,label:Y(`finish.metal`)},{value:`glass`,label:Y(`finish.glass`)}]);TT(E,{get label(){return U(e)},get options(){return U(t)},get value(){return J.finish},set value(e){J.finish=e}})}var D=V(E,2);{let e=L(()=>Y(`set.lite`)),t=L(()=>Y(`set.liteD`));ST(D,{get label(){return U(e)},get hint(){return U(t)},get checked(){return J.lite},set checked(e){J.lite=e}})}N(S);var O=V(S,2),ee=z(O),k=z(ee);X(k,{name:`palette`,size:16});var A=V(k,1,!0);N(ee);var te=V(ee,2);Sl(te,21,()=>J.colors,ml,(e,t,n)=>{var r=tE(),a=z(r);cu(a);var o=B(V(a,2),!0);N(r),H(()=>{iu(r,`--c:${U(t)??``}`),function(e,t){var n=lu(e);n.value===(n.value=t??void 0)||lt==null&&typeof t==`string`&&e.value===t||function(e,t){e.value=t??``}(e,t)}(a,U(t)),q(a,`aria-label`,`${i[n]??``} face colour`),K(o,i[n])}),dc(`input`,a,e=>J.colors[n]=e.currentTarget.value),G(e,r)}),N(te);var ne=V(te,2),re=e=>{var t=nE(),n=B(t,!0);H(e=>K(n,e),[()=>Y(`set.resetColors`)]),dc(`click`,t,()=>J.colors=[...td]),G(e,t)},ie=L(()=>J.colors.join()!==td.join());il(ne,e=>{U(ie)&&e(re)});var ae=V(ne,2);{let e=L(()=>Y(`set.letters`)),t=L(()=>Y(`set.lettersD`));ST(ae,{get label(){return U(e)},get hint(){return U(t)},get checked(){return J.letters},set checked(e){J.letters=e}})}N(O);var oe=V(O,2),se=z(oe),ce=z(se);X(ce,{name:`sound`,size:16});var le=V(ce,1,!0);N(se);var ue=V(se,2);{let e=L(()=>Y(`set.sound`));ST(ue,{get label(){return U(e)},get checked(){return J.sound},set checked(e){J.sound=e}})}var de=V(ue,2);{let e=L(()=>Y(`set.vibrate`));ST(de,{get label(){return U(e)},get checked(){return J.vibrate},set checked(e){J.vibrate=e}})}var j=V(de,2);{let e=L(()=>Y(`set.lessMotion`));ST(j,{get label(){return U(e)},get checked(){return J.lessMotion},set checked(e){J.lessMotion=e}})}N(oe);var fe=V(oe,2),pe=e=>{var t=rE(),n=z(t),r=z(n),i=B(r,!0),a=B(V(r),!0);N(n);var o=V(n,2),s=B(o,!0);N(t),H((e,t,n)=>{K(i,e),K(a,t),K(s,n)},[()=>Y(`install.title`),()=>Y(`install.body`),()=>Y(`install.button`)]),dc(`click`,o,function(...e){eE?.apply(this,e)}),G(e,t)};il(fe,e=>{ET.prompt&&e(pe)});var me=V(fe,2),M=z(me),he=z(M);X(he,{name:`info`,size:16});var ge=V(he,1,!0);N(M);var _e=V(M,2),ve=B(_e,!0),ye=V(_e,2),be=B(ye,!0),xe=V(ye,2),Se=z(xe);ld(Se,{size:20});var Ce=B(V(Se));N(xe),N(me),N(s),_u(s,e=>R(a,e),()=>U(a)),H((e,t,n,i,a,o,c,l,f,p,m,g)=>{nu(s,1,`panel ${r()??``}`,`svelte-ledzjv`),q(s,`aria-label`,e),K(u,t),q(d,`aria-label`,n),K(h,i),K(b,a),K(T,o),K(A,c),K(le,l),K(ge,f),K(ve,p),K(be,m),K(Ce,`parcube · ${g??``}`)},[()=>Y(`nav.menu`),()=>Y(`nav.menu`),()=>Y(`nav.close`),()=>Y(`drawer.language`),()=>Y(`drawer.theme`),()=>Y(`drawer.finish`),()=>Y(`drawer.colors`),()=>Y(`drawer.sound`),()=>Y(`drawer.about`),()=>Y(`about.body`),()=>Y(`about.credits`),()=>Y(`app.tagline`)]),dc(`click`,o,()=>n(!1)),dc(`click`,d,()=>n(!1)),G(e,t)};il(s,e=>{n()&&e(c)}),G(e,o),ot()}fc([`click`,`input`]);var oE=W(`<p class="sub svelte-jjp7xf"> </p>`),sE=W(`<div class="hint rise svelte-jjp7xf" role="status"><svg class="hand svelte-jjp7xf" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10M12 10V8.5a1.5 1.5 0 0 1 3 0V11M15 11v-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.5a6 6 0 0 1-5-2.7L4 14.5a1.5 1.5 0 0 1 2.4-1.8L9 15" class="svelte-jjp7xf"></path></svg> <div class="svelte-jjp7xf"><p class="svelte-jjp7xf"> </p><!></div> <button type="button" class="svelte-jjp7xf"> </button></div>`);function cE(e,t){at(t,!0);let n=Su(t,`sub`,3,``),r=sr(!1);Ti(()=>{if(J.hints[t.id])return;let e=setTimeout(()=>R(r,!0),900);return()=>clearTimeout(e)});function i(){R(r,!1),J.hints[t.id]=!0}var a=wc(),o=Tr(a),s=e=>{var r=sE(),a=V(z(r),2),o=z(a),s=B(o,!0),c=V(o),l=e=>{var t=oE(),r=B(t,!0);H(()=>K(r,n())),G(e,t)};il(c,e=>{n()&&e(l)}),N(a);var u=V(a,2),d=B(u,!0);N(r),H(e=>{K(s,t.text),K(d,e)},[()=>Y(`hint.dismiss`)]),dc(`click`,u,i),G(e,r)};il(o,e=>{U(r)&&!J.hints[t.id]&&e(s)}),G(e,a),ot()}fc([`click`]);var lE=`parcube`,uE=`solves`,dE=null;function fE(){return dE||=new Promise((e,t)=>{let n=indexedDB.open(lE,1);n.onupgradeneeded=()=>{n.result.createObjectStore(uE,{keyPath:`id`}).createIndex(`session`,[`puzzle`,`session`])},n.onsuccess=()=>e(n.result),n.onerror=()=>{dE=null,t(n.error)}})}function pE(e,t){return fE().then(n=>new Promise((r,i)=>{let a=n.transaction(uE,e),o=t(a.objectStore(uE));a.oncomplete=()=>r(o?o.result:void 0),a.onerror=()=>i(a.error),a.onabort=()=>i(a.error)}))}async function mE(e,t){return(await pE(`readonly`,n=>n.index(`session`).getAll([e,t]))??[]).sort((e,t)=>e.at-t.at)}var hE=e=>pE(`readwrite`,t=>{var n;return t.put((n=e,{id:n.id,puzzle:n.puzzle,session:n.session,ms:n.ms,penalty:n.penalty,scramble:n.scramble,at:n.at}))}).then(()=>void 0),gE=e=>pE(`readwrite`,t=>t.delete(e)).then(()=>void 0);async function _E(e,t){let n=await mE(e,t);await pE(`readwrite`,e=>{for(let t of n)e.delete(t.id)})}function vE(e){return e.penalty===`dnf`?1/0:e.ms+(e.penalty===2?2e3:0)}function yE(e,t){if(e.length<t)return null;let n=e.slice(-t).map(vE).sort((e,t)=>e-t),r=t<=12?1:Math.ceil(t*.05),i=n.slice(r,t-r);return i.some(e=>!isFinite(e))?1/0:i.reduce((e,t)=>e+t,0)/i.length}function bE(e){let t=e.map(vE).filter(isFinite);return t.length?t.reduce((e,t)=>e+t,0)/t.length:null}function xE(e){let t=e.map(vE).filter(isFinite);return t.length?Math.min(...t):null}function SE(e,t){let n=null;for(let r=t;r<=e.length;r++){let i=yE(e.slice(0,r),t);i!==null&&isFinite(i)&&(n===null||i<n)&&(n=i)}return n}function CE(e,t=`-`){if(e==null)return t;if(!isFinite(e))return`DNF`;let n=Math.floor(e/10),r=Math.floor(n/6e3),i=Math.floor(n%6e3/100),a=n%100,o=String(a).padStart(2,`0`);return r?`${r}:${String(i).padStart(2,`0`)}.${o}`:`${i}.${o}`}function wE(e){return e.penalty===`dnf`?`DNF`:CE(vE(e))+(e.penalty===2?`+`:``)}var TE=[{id:`notation`,title:{en:`Notation`,fil:`Notation`},blurb:{en:`The letters every guide uses`,fil:`Ang mga titik na gamit ng bawat gabay`},steps:[{title:{en:`Six faces, six letters`,fil:`Anim na mukha, anim na titik`},body:{en:`R is the right face, L left, U up, D down, F front and B back. A letter alone means turn that face a quarter turn clockwise, as if you were looking straight at it.`,fil:`R ang kanan, L ang kaliwa, U ang taas, D ang baba, F ang harap at B ang likod. Kapag titik lang, paikutin ang mukhang iyon nang isang quarter pakanan, na parang nakatingin ka mismo rito.`}},{title:{en:`R`,fil:`R`},body:{en:`The right face turns clockwise: the front of it moves up.`,fil:`Pakanan ang kanang mukha: tumataas ang harap nito.`},fromSolved:!0,alg:`R`},{title:{en:`L`,fil:`L`},body:{en:`The left face turns clockwise from the left: the front of it moves down.`,fil:`Pakanan ang kaliwang mukha kung titingnan mula sa kaliwa: bumababa ang harap nito.`},fromSolved:!0,alg:`L`},{title:{en:`U`,fil:`U`},body:{en:`The top turns clockwise: the front stickers move to the left.`,fil:`Pakanan ang taas: lumilipat pakaliwa ang mga sticker sa harap.`},fromSolved:!0,alg:`U`},{title:{en:`D`,fil:`D`},body:{en:`The bottom turns clockwise from below: the front stickers move to the right.`,fil:`Pakanan ang ilalim kung titingnan mula sa baba: lumilipat pakanan ang mga sticker sa harap.`},fromSolved:!0,alg:`D`},{title:{en:`F`,fil:`F`},body:{en:`The front face turns clockwise, like a steering wheel to the right.`,fil:`Pakanan ang harap, parang manibelang iniikot pakanan.`},fromSolved:!0,alg:`F`},{title:{en:`B`,fil:`B`},body:{en:`The back face turns clockwise as seen from behind, so from the front it looks anticlockwise.`,fil:`Pakanan ang likod kung titingnan mula sa likod, kaya mula sa harap mukha itong pakaliwa.`},fromSolved:!0,alg:`B`},{title:{en:`Prime means backwards`,fil:`Prime ay pabaligtad`},body:{en:`An apostrophe turns the other way. R' undoes R.`,fil:`Ang kudlit ay pabaligtad na ikot. Binabawi ng R' ang R.`},fromSolved:!0,alg:`R R'`},{title:{en:`2 means twice`,fil:`2 ay dalawang beses`},body:{en:`U2 is a half turn. The direction does not matter.`,fil:`Ang U2 ay kalahating ikot. Hindi mahalaga ang direksyon.`},fromSolved:!0,alg:`U2`},{title:{en:`Wide moves`,fil:`Wide moves`},body:{en:`A small letter, or a w, turns two layers together. r is the same as Rw.`,fil:`Ang maliit na titik, o may w, ay umiikot ng dalawang layer nang sabay. Pareho ang r at Rw.`},fromSolved:!0,alg:`r`},{title:{en:`Middle slices`,fil:`Gitnang hiwa`},body:{en:`M turns the middle layer between R and L, the same way as L. E follows D and S follows F.`,fil:`Ang M ay ang gitnang layer sa pagitan ng R at L, kapareho ng ikot ng L. Sumusunod ang E sa D at ang S sa F.`},fromSolved:!0,alg:`M`},{title:{en:`Turning the whole cube`,fil:`Pag-ikot ng buong cube`},body:{en:`x, y and z turn the whole cube in your hands: x like R, y like U, z like F.`,fil:`Ang x, y at z ay pag-ikot ng buong cube sa kamay mo: x tulad ng R, y tulad ng U, z tulad ng F.`},fromSolved:!0,alg:`y`},{title:{en:`Your first algorithm`,fil:`Ang unang algorithm mo`},body:{en:`R U R' U' is the move set cubers do most. Do it six times and the cube comes back solved.`,fil:`Ang R U R' U' ang pinakamadalas gawin ng mga cuber. Gawin ito nang anim na beses at babalik sa ayos ang cube.`},fromSolved:!0,alg:`R U R' U'`}]},{id:`beginner`,title:{en:`Beginner method`,fil:`Beginner method`},blurb:{en:`Solve the whole cube in seven steps`,fil:`Lutasin ang buong cube sa pitong hakbang`},steps:[{title:{en:`How it works`,fil:`Paano ito gumagana`},body:{en:`We solve layer by layer: white first, then the middle, then yellow. Hold white on the bottom from step 2 onward.`,fil:`Lulutasin natin nang layer kada layer: puti muna, tapos ang gitna, tapos dilaw. Hawakan na puti sa ilalim simula hakbang 2.`},yellowTop:!0},{stage:`cross`,title:{en:`1 · White cross`,fil:`1 · Puting cross`},body:{en:`Bring the four white edges to the bottom so each one also matches the centre beside it. This step is done by feel; try it on the cube and take your time.`,fil:`Dalhin ang apat na puting gilid sa ilalim, at dapat tugma rin ang bawat isa sa centre sa tabi nito. Sa pakiramdam ginagawa ito; subukan sa cube at dahan-dahan lang.`},yellowTop:!0,alg:`F2 R' D R F'`,focus:`cross`},{stage:`corners`,title:{en:`2 · White corners`,fil:`2 · Puting kanto`},body:{en:`Put a white corner on top, right above its slot at front right. Repeat R U R' U' until it drops in the right way round.`,fil:`Ilagay ang puting kanto sa taas, sa ibabaw mismo ng puwesto nito sa harap-kanan. Ulitin ang R U R' U' hanggang bumaba ito nang tama.`},yellowTop:!0,alg:`R U R' U' R U R' U' R U R' U'`,focus:`firstLayer`},{stage:`middle`,title:{en:`3 · Middle layer`,fil:`3 · Gitnang layer`},body:{en:`Find a top edge with no yellow. Line it up with its centre, then send it right with U R U' R' U' F' U F, or left with the mirror.`,fil:`Humanap ng gilid sa taas na walang dilaw. Itapat ito sa centre nito, tapos ipadala pakanan gamit ang U R U' R' U' F' U F, o pakaliwa gamit ang salamin nito.`},yellowTop:!0,alg:`U R U' R' U' F' U F`,focus:`f2l`},{stage:`ycross`,title:{en:`4 · Yellow cross`,fil:`4 · Dilaw na cross`},body:{en:`Make a yellow cross on top with F R U R' U' F'. From a dot do it once, from an L hold it at back left, from a line hold it flat.`,fil:`Gumawa ng dilaw na cross sa taas gamit ang F R U R' U' F'. Mula sa tuldok gawin nang isang beses, mula sa L hawakan ito sa likod-kaliwa, mula sa linya hawakan nang pahiga.`},yellowTop:!0,alg:`F R U R' U' F'`,focus:`top`},{stage:`yedges`,title:{en:`5 · Yellow edges`,fil:`5 · Dilaw na gilid`},body:{en:`Turn the top until two edges match their centres, hold them at back and right, then do R U R' U R U2 R' U.`,fil:`Paikutin ang taas hanggang dalawang gilid ang tugma sa centre, hawakan sa likod at kanan, tapos gawin ang R U R' U R U2 R' U.`},yellowTop:!0,alg:`R U R' U R U2 R' U`,focus:`top`},{stage:`cplace`,title:{en:`6 · Place the corners`,fil:`6 · Ilagay ang mga kanto`},body:{en:`Find a corner already in its spot, hold it at front right, then do U R U' L' U R' U' L until all four are in place.`,fil:`Humanap ng kantong nasa tamang puwesto na, hawakan sa harap-kanan, tapos gawin ang U R U' L' U R' U' L hanggang nasa lugar ang apat.`},yellowTop:!0,alg:`U R U' L' U R' U' L`,focus:`top`},{stage:`ctwist`,title:{en:`7 · Twist the corners`,fil:`7 · Pihitin ang mga kanto`},body:{en:`Hold the cube still. Repeat R' D' R D until the corner at front right shows yellow on top, then turn only U to bring the next one there. The cube looks broken halfway; keep going.`,fil:`Huwag ikutin ang buong cube. Ulitin ang R' D' R D hanggang dilaw ang nasa taas ng kanto sa harap-kanan, tapos U lang ang ikutin para dalhin ang susunod doon. Mukhang sira ang cube sa gitna; ituloy lang.`},yellowTop:!0,alg:`R' D' R D R' D' R D`,focus:`all`},{title:{en:`Solved`,fil:`Lutas na`},body:{en:`That is the whole method. Scramble the play cube and press Teach me to practise on any scramble.`,fil:`Iyan ang buong method. I-scramble ang play cube at pindutin ang Turuan mo ako para magsanay sa kahit anong scramble.`},yellowTop:!0}]},{id:`twolook`,title:{en:`Two-look last layer`,fil:`Two-look last layer`},blurb:{en:`The next step after the beginner method`,fil:`Ang susunod pagkatapos ng beginner method`},steps:[{title:{en:`Four looks become two`,fil:`Ang apat na tingin ay nagiging dalawa`},body:{en:`First make the whole top yellow, then move the pieces into place. Sixteen short algorithms cover every case.`,fil:`Gawin munang dilaw ang buong taas, tapos ilipat ang mga piraso sa tamang lugar. Labing-anim na maikling algorithm ang sakop ng lahat ng case.`},yellowTop:!0},{title:{en:`Yellow cross`,fil:`Dilaw na cross`},body:{en:`Same as the beginner method, with f R U R' U' f' to go straight from the L shape.`,fil:`Kapareho ng beginner method, may f R U R' U' f' para diretso mula sa hugis L.`},yellowTop:!0,alg:`f R U R' U' f'`,focus:`top`},{title:{en:`Yellow corners`,fil:`Dilaw na kanto`},body:{en:`Seven cases. The Sune and the Antisune solve the ones with one corner already yellow.`,fil:`Pitong case. Ang Sune at Antisune ang lumulutas sa may isang kantong dilaw na.`},yellowTop:!0,alg:`R U R' U R U2 R'`,focus:`top`},{title:{en:`Corners into place`,fil:`Kanto sa tamang lugar`},body:{en:`Swap two corners with the T perm. If no two sit side by side, swap across with the Y perm.`,fil:`Pagpalitin ang dalawang kanto gamit ang T perm. Kung walang dalawang magkatabi, magpalit nang pahilis gamit ang Y perm.`},yellowTop:!0,alg:`R U R' U' R' F R2 U' R' U' R U R' F'`},{title:{en:`Edges into place`,fil:`Gilid sa tamang lugar`},body:{en:`Four cases: Ua, Ub, H and Z. All four use only M and U.`,fil:`Apat na case: Ua, Ub, H at Z. M at U lang ang gamit ng lahat.`},yellowTop:!0,alg:`M2 U M U2 M' U M2`}]}],EE={cross:{en:`Bring the white edges down, each matching its centre.`,fil:`Ibaba ang mga puting gilid, bawat isa tugma sa centre nito.`},corners:{en:`Drop each white corner into the bottom layer.`,fil:`Ibaba ang bawat puting kanto sa ilalim na layer.`},middle:{en:`Slot the four middle edges between the centres.`,fil:`Ilagay ang apat na gitnang gilid sa pagitan ng mga centre.`},ycross:{en:`Make a yellow cross on top.`,fil:`Gumawa ng dilaw na cross sa taas.`},yedges:{en:`Match the yellow edges to their centres.`,fil:`Itugma ang mga dilaw na gilid sa centre nila.`},cplace:{en:`Move each yellow corner to its own spot.`,fil:`Ilipat ang bawat dilaw na kanto sa sarili nitong puwesto.`},ctwist:{en:`Twist each corner yellow side up with R' D' R D.`,fil:`Pihitin ang bawat kanto para dilaw ang nasa taas gamit ang R' D' R D.`}},eD=`modulepreload`,tD=function(e,t){return new URL(e,t).href},nD={},rD={},iD=function(e){return e.pathname.endsWith(`.css`)},aD=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},oD=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=tD(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=iD(i);return aD(nD,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?rD[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:eD,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete rD[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(rD[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},sD=W(`<span class="soon svelte-1102kia"> </span>`),cD=W(`<a class="tile svelte-1102kia"><!> <i class="svelte-1102kia"><!></i> </a>`),lD=W(`<header class="top svelte-1102kia"><div class="brand svelte-1102kia"><button class="round svelte-1102kia" type="button"><!></button> <!> <h1 class="svelte-1102kia">parcube</h1></div> <a class="best mono svelte-1102kia"><span class="muted svelte-1102kia"> </span> </a></header> <nav class="tiles svelte-1102kia" aria-label="Pages"></nav>`,1),uD=W(`<span class="ring svelte-1102kia" aria-hidden="true"></span>`),dD=W(`<button type="button" role="radio"> </button>`),fD=W(`<div class="ptitle svelte-1102kia"><h1 class="svelte-1102kia"> </h1> <button class="round svelte-1102kia" type="button"><!></button></div> <div class="sizes svelte-1102kia" role="radiogroup"></div>`,1),pD=W(`<span> </span>`),mD=W(`<span class="empty svelte-1102kia"> </span>`),hD=W(`<p class="note svelte-1102kia"> </p>`),gD=W(`<div class="teach card rise svelte-1102kia"><div class="trow svelte-1102kia"><span class="muted small svelte-1102kia"> </span> <button class="x svelte-1102kia" type="button"><!></button></div> <h3 class="svelte-1102kia"> </h3> <p class="muted svelte-1102kia"> </p> <p class="mono alg svelte-1102kia"> </p> <div class="tbtns svelte-1102kia"><button class="btn solid svelte-1102kia" type="button"><!> </button> <button class="btn ghost svelte-1102kia" type="button"> </button></div></div>`),_D=W(`<button class="teachme svelte-1102kia" type="button"><!> </button>`),vD=W(`<div class="actions svelte-1102kia"><button class="btn solid big svelte-1102kia" type="button"> </button> <button class="btn big svelte-1102kia" type="button"> </button></div> <!>`,1),yD=W(`<div class="row2 svelte-1102kia"><button class="btn small ghost svelte-1102kia" type="button"><!> </button> <button class="btn small ghost svelte-1102kia" type="button"><!> </button> <a class="btn small ghost svelte-1102kia"><!> </a></div> <p class="keys muted svelte-1102kia"><!> </p>`,1),bD=W(`<div class="picker svelte-1102kia" role="radiogroup"></div>`),xD=W(`<div class="tiles bottom svelte-1102kia"><div class="pick-wrap svelte-1102kia"><button class="tile svelte-1102kia" type="button"><i class="svelte-1102kia"><!></i> </button> <!></div> <button class="tile svelte-1102kia" type="button"><i class="svelte-1102kia"><!></i> </button> <button class="tile svelte-1102kia" type="button"><i class="svelte-1102kia"><!></i> </button> <button class="tile svelte-1102kia" type="button"><i class="svelte-1102kia"><!></i> </button></div>`),SD=W(`<div><!> <section class="stage svelte-1102kia"><div class="glow svelte-1102kia" style="inset: 6% -10%"></div> <div><!> <!></div> <!></section> <div class="panel svelte-1102kia"><!> <p aria-live="polite"><!></p> <div class="log mono svelte-1102kia" aria-label="Moves"><!></div> <!> <!> <!></div> <!></div> <!>`,1);function CD(e,t){at(t,!0);let n=Su(t,`wide`,3,!1),r=sr(null),i=sr(`solved`),a=sr(_r([])),o=sr(_r([])),s=sr(-1),c=sr(!1),l=sr(!1),u=sr(null),d=sr(0),f=sr(null),p=sr(``),m=sr(!1),h=L(()=>J.puzzle),g=[2,3,4,5,6,7];async function _(){try{R(u,xE(await mE(U(h),J.session)),!0)}catch{R(u,null)}}Cu(()=>{_();let e=Tu.query.get(`alg`),t=Number(Tu.query.get(`n`));e&&g.includes(t)&&(J.puzzle=t,queueMicrotask(()=>setTimeout(()=>S(e),300)))});function v(e){R(c,!1),e!==U(h)&&(y(),J.puzzle=e,R(a,[],!0),R(i,`solved`),R(p,``),_())}function y(){U(i)!==`scrambling`&&(R(f,null),U(r)?.stop(),R(o,[],!0),R(s,-1),U(i)===`playing`||U(i)===`rewinding`||U(i)===`thinking`)&&R(i,U(r)?.cube.isSolved()?`solved`:`free`,!0)}function b(){U(r)&&(U(r).cube.isSolved()?(U(a).length>0&&U(i)!==`playing`&&U(i)!==`rewinding`&&(pr(d),vw()),R(a,[],!0),R(i,`solved`)):U(i)===`solved`&&R(i,`free`))}async function x(){if(!U(r))return;y(),R(p,``);let e=sT(U(h));R(i,`scrambling`);let t=Math.max(28,Math.min(90,1500/e.length));R(a,[...U(a),...e],!0),await U(r).play(e,t),U(i)===`scrambling`&&R(i,`scrambled`)}async function S(e){U(r)&&(y(),U(r).setCube(new iw(U(h))),U(r).resetView(),R(a,EC(e),!0),R(i,`scrambling`),await U(r).play(U(a),60),R(i,`scrambled`))}async function C(){if(U(r)&&U(i)!==`scrambling`&&(y(),!U(r).cube.isSolved())){if(U(h)<=3){R(i,`thinking`),R(p,``);try{let{solve:e}=await oD(async()=>{let{solve:e}=await import(`./solve-C8zm2lKv.js`);return{solve:e}},[],import.meta.url),t=await e(U(r).cube.clone());if(U(i)!==`thinking`)return;U(r).reorient(t.rotation),R(o,t.moves?t.moves.split(/\s+/).filter(Boolean):[],!0),await w(220)}catch{if(U(i)!==`thinking`)return;if(R(o,ow([...U(a)].reverse().map(tw)).map(ew),!0),!U(o).length){R(i,`free`);return}R(i,`rewinding`),await w(Math.max(40,Math.min(160,6e3/Math.max(1,U(o).length))))}}else R(p,Y(`lobby.rewind`),!0),R(o,ow([...U(a)].reverse().map(tw)).map(ew),!0),R(i,`rewinding`),await w(Math.max(40,Math.min(160,6e3/Math.max(1,U(o).length))))}}async function w(e){if(!U(r))return;U(i)===`thinking`&&R(i,`playing`);let t=U(i);for(let n=0;n<U(o).length;n++){if(U(i)!==t)return;R(s,n,!0),await U(r).play(TC(U(o)[n]),e)}U(i)===t&&(R(s,U(o).length,!0),R(a,[],!0),R(i,`solved`),pr(d))}async function T(){if(!U(r)||U(r).busy||!U(a).length)return;R(f,null);let e=U(a)[U(a).length-1];R(a,U(a).slice(0,-1),!0),await U(r).play(tw(e),160),U(r).cube.isSolved()?(R(a,[],!0),R(i,`solved`)):U(a).length||R(i,`free`)}function E(){U(r)&&(y(),U(r).setCube(new iw(U(h))),U(r).resetView(),R(a,[],!0),R(p,``),R(i,`solved`))}async function D(){if(!U(r)||U(h)!==3){R(p,Y(`teach.only3`),!0);return}y();let{beginnerSolve:e}=await oD(async()=>{let{beginnerSolve:e}=await import(`./beginner-k2kr7IDQ.js`);return{beginnerSolve:e}},[],import.meta.url),t=e(U(r).cube.clone()).filter(e=>e.moves||e.key===`hold`);R(f,{stages:t,si:0,ci:0,playing:!1},!0)}let O=L(()=>U(f)?U(f).stages[U(f).si]:null),ee=L(()=>U(f)&&U(O)?U(O).chunks[U(f).ci]??U(O).moves:``),k=L(()=>U(f)?U(f).stages.filter(e=>e.key!==`hold`):[]);async function A(){if(!U(r)||!U(f)||!U(O))return;U(f).playing=!0;let e=U(ee),t=U(f);if(e){let n=EC(e);R(a,[...U(a),...n],!0);for(let e of n){if(U(f)!==t)return;await U(r).play(e,420)}}U(f)===t&&(U(f).playing=!1,te())}function te(){U(f)&&U(O)&&(U(f).ci+1<U(O).chunks.length?U(f).ci++:U(f).si+1<U(f).stages.length?(U(f).si++,U(f).ci=0):(R(f,null),R(a,[],!0),R(i,`solved`),pr(d),vw()))}let ne=L(()=>U(i)===`thinking`?Y(`lobby.thinking`):U(i)===`playing`||U(i)===`rewinding`?`${Y(`lobby.playing`)} · ${Y(`lobby.moves`,{n:U(o).length})}`:U(i)===`solved`?Y(`lobby.solved`):U(i)===`scrambled`?Y(`lobby.scrambled`):U(i)===`scrambling`?`…`:Y(`lobby.moves`,{n:U(a).length})),re=L(()=>U(o).length?U(o):U(a).slice(-40).map(ew)),ie=sr(void 0);Ti(()=>{if(U(re).length,U(s),!U(ie))return;let e=U(ie).querySelector(`.cur`);e?U(ie).scrollTo({left:e.offsetLeft-U(ie).clientWidth/2+e.clientWidth/2,behavior:`smooth`}):U(ie).scrollTo({left:U(ie).scrollWidth,behavior:`smooth`})});let ae=L(()=>[{icon:`time`,label:Y(`nav.timer`),to:`timer`},{icon:`solve`,label:Y(`nav.photo`),to:`solve`,soon:!0},{icon:`learn`,label:Y(`nav.lessons`),to:`learn`},{icon:`stats`,label:Y(`nav.stats`),to:`stats`}]),oe=L(()=>U(i)===`thinking`||U(i)===`playing`||U(i)===`rewinding`||U(i)===`scrambling`);var se=SD();uc(`keydown`,vr,function(e){if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement||e.metaKey||e.ctrlKey||e.altKey||U(l))return;let t=e.key;if(t===`Backspace`){e.preventDefault(),T();return}if(t===`Escape`){R(c,!1),y();return}let n=t.length===1?t:``,o=``;if(/^[rludfbmesxyz]$/i.test(n)){let t=n.toUpperCase();o=`XYZ`.includes(t)?t.toLowerCase():t,e.shiftKey&&(o+=`'`)}if(!o||!U(r)||/[MES]/.test(o[0])&&U(h)===2)return;e.preventDefault(),(U(i)===`playing`||U(i)===`rewinding`||U(i)===`thinking`)&&y(),R(f,null);let s=TC(o);R(a,[...U(a),s],!0),U(r).play(s,140).then(b),(U(i)===`solved`||U(i)===`scrambled`)&&R(i,`free`)});var ce=Tr(se);let le;var ue=z(ce),de=e=>{var t=lD(),n=Tr(t),r=z(n),i=z(r);X(z(i),{name:`menu`,size:18,stroke:1.7}),N(i),ld(V(i,2),{size:22}),_e(2),N(r);var a=V(r,2),o=z(a),s=B(o,!0),c=V(o,1,!0);N(a),N(n);var d=V(n,2);Sl(d,21,()=>U(ae),ml,(e,t)=>{var n=cD(),r=z(n),i=e=>{var t=sD(),n=B(t,!0);H(e=>K(n,e),[()=>Y(`soon`)]),G(e,t)};il(r,e=>{U(t).soon&&e(i)});var a=V(r,2);X(z(a),{get name(){return U(t).icon}}),N(a);var o=V(a,1,!0);N(n),H(e=>{q(n,`href`,e),K(o,U(t).label)},[()=>ed(U(t).to)]),G(e,n)}),N(d),H((e,t,n,r)=>{q(i,`aria-label`,e),q(a,`href`,t),K(s,n),K(c,r)},[()=>Y(`nav.menu`),()=>ed(`timer`),()=>Y(`lobby.best`),()=>CE(U(u))]),dc(`click`,i,()=>R(l,!0)),G(e,t)};il(ue,e=>{n()||e(de)});var j=V(ue,2),fe=V(z(j),2);let pe;var me=z(fe);ol(me,()=>U(d),e=>{G(e,uD())}),aT(V(me,2),{get n(){return U(h)},get label(){return`${U(h)??``}x${U(h)??``} cube`},onView:function(e){R(r,e,!0)},onUserMove:function(e){U(f)&&R(f,null),R(o,[],!0),R(s,-1),R(p,``),R(a,[...U(a),e],!0),b()},onFallback:()=>{R(m,!0),R(p,Y(`lobby.no3d`),!0)}}),N(fe);var M=V(fe,2),he=e=>{{let t=L(()=>Y(`lobby.hint1`)),n=L(()=>Y(`lobby.hint2`));cE(e,{id:`lobby`,get text(){return U(t)},get sub(){return U(n)}})}};il(M,e=>{U(m)||e(he)}),N(j);var ge=V(j,2),ve=z(ge),ye=e=>{var t=fD(),n=Tr(t),r=z(n),i=B(r,!0),a=V(r,2);X(z(a),{name:`gear`,size:18}),N(a),N(n);var o=V(n,2);Sl(o,21,()=>g,ml,(e,t)=>{var n=dD();let r;var i=B(n);H(()=>{q(n,`aria-checked`,U(t)===U(h)),r=nu(n,1,`chip svelte-1102kia`,null,r,{on:U(t)===U(h)}),K(i,`${U(t)??``}x${U(t)??``}`)}),dc(`click`,n,()=>v(U(t))),G(e,n)}),N(o),H((e,t,n)=>{K(i,e),q(a,`aria-label`,t),q(o,`aria-label`,n)},[()=>Y(`nav.play`),()=>Y(`lobby.settings`),()=>Y(`lobby.puzzle`)]),dc(`click`,a,()=>R(l,!0)),G(e,t)};il(ve,e=>{n()&&e(ye)});var be=V(ve,2);let xe;ol(z(be),()=>U(d),e=>{var t=pD();let n;var r=B(t,!0);H(()=>{n=nu(t,1,`svelte-1102kia`,null,n,{shimmer:U(i)===`solved`&&U(d)>0}),K(r,U(ne))}),G(e,t)}),N(be);var Se=V(be,2),Ce=z(Se),we=e=>{var t=wc();Sl(Tr(t),17,()=>U(re),ml,(e,t,n)=>{var r=pD();let i;var a=B(r,!0);H(()=>{i=nu(r,1,`svelte-1102kia`,null,i,{cur:n===U(s),done:U(o).length>0&&n<U(s)}),K(a,U(t))}),G(e,r)}),G(e,t)},P=e=>{var t=mD(),n=B(t,!0);H(e=>K(n,e),[()=>Y(`lobby.empty`)]),G(e,t)};il(Ce,e=>{U(re).length?e(we):e(P,-1)}),N(Se),_u(Se,e=>R(ie,e),()=>U(ie));var Te=V(Se,2),Ee=e=>{var t=hD(),n=B(t,!0);H(()=>K(n,U(p))),G(e,t)};il(Te,e=>{U(p)&&e(Ee)});var et=V(Te,2),F=e=>{var t=gD(),n=z(t),r=z(n),i=B(r,!0),a=V(r,2);X(z(a),{name:`close`,size:16}),N(a),N(n);var o=V(n,2),s=B(o,!0),c=V(o,2),l=B(c,!0),u=V(c,2),d=B(u,!0),p=V(u,2),m=z(p),h=z(m);X(h,{name:`playTri`,size:16,fill:!0});var g=V(h,1,!0);N(m);var _=V(m,2),v=B(_,!0);N(p),N(t),H((e,t,n,r,o,c)=>{K(i,e),q(a,`aria-label`,t),K(s,n),K(l,r),K(d,U(ee)),m.disabled=U(f).playing,K(g,o),_.disabled=U(f).playing,K(v,c)},[()=>U(O).key===`hold`?Y(`teach.hold`):Y(`teach.stage`,{i:U(k).indexOf(U(O))+1,n:U(k).length}),()=>Y(`lobby.stop`),()=>U(O).key===`hold`?Y(`teach.hold`):Y(`stage.${U(O).key}`),()=>U(O).key===`hold`?Y(`teach.holdD`):EE[U(O).key][J.lang],()=>Y(`learn.show`),()=>Y(`learn.next`)]),dc(`click`,a,()=>y()),dc(`click`,m,A),dc(`click`,_,te),G(e,t)},tt=e=>{var t=vD(),n=Tr(t),r=z(n),a=B(r,!0),o=V(r,2),s=B(o,!0);N(n);var c=V(n,2),l=e=>{var t=_D(),n=z(t);X(n,{name:`learn`,size:16});var r=V(n,1,!0);N(t),H(e=>K(r,e),[()=>Y(`lobby.teach`)]),dc(`click`,t,D),G(e,t)};il(c,e=>{U(h)===3&&U(i)!==`solved`&&!U(oe)&&e(l)}),H((e,t)=>{r.disabled=U(m)||U(i)===`scrambling`,K(a,e),o.disabled=U(m)||U(i)===`solved`&&!U(oe)||U(i)===`scrambling`,K(s,t)},[()=>Y(`lobby.scramble`),()=>U(oe)&&U(i)!==`scrambling`?Y(`lobby.stop`):Y(`lobby.solveIt`)]),dc(`click`,r,x),dc(`click`,o,function(...e){(U(oe)?y:C)?.apply(this,e)}),G(e,t)};il(et,e=>{U(f)&&U(O)?e(F):e(tt,-1)});var I=V(et,2),nt=e=>{var t=yD(),n=Tr(t),r=z(n),i=z(r);X(i,{name:`undo`,size:16});var o=V(i,1,!0);N(r);var s=V(r,2),c=z(s);X(c,{name:`reset`,size:16});var l=V(c,1,!0);N(s);var d=V(s,2),f=z(d);X(f,{name:`time`,size:16});var p=V(f);N(d),N(n);var m=V(n,2),h=z(m);X(h,{name:`keyboard`,size:16});var g=V(h,1,!0);N(m),H((e,t,n,i,s,c)=>{r.disabled=!U(a).length||U(oe),K(o,e),K(l,t),q(d,`href`,n),K(p,`${i??``} ${s??``}`),K(g,c)},[()=>Y(`lobby.undo`),()=>Y(`lobby.reset`),()=>ed(`timer`),()=>Y(`lobby.best`),()=>CE(U(u)),()=>Y(`lobby.keys`)]),dc(`click`,r,T),dc(`click`,s,E),G(e,t)};il(I,e=>{n()&&e(nt)}),N(ge);var rt=V(ge,2),it=e=>{var t=xD(),n=z(t),r=z(n),i=z(r);X(z(i),{name:`grid`}),N(i);var o=V(i);N(r);var s=V(r,2),u=e=>{var t=bD();Sl(t,21,()=>g,ml,(e,t)=>{var n=dD();let r;var i=B(n);H(()=>{q(n,`aria-checked`,U(t)===U(h)),r=nu(n,1,`svelte-1102kia`,null,r,{on:U(t)===U(h)}),K(i,`${U(t)??``}x${U(t)??``}`)}),dc(`click`,n,()=>v(U(t))),G(e,n)}),N(t),H(e=>q(t,`aria-label`,e),[()=>Y(`lobby.puzzle`)]),G(e,t)};il(s,e=>{U(c)&&e(u)}),N(n);var d=V(n,2),f=z(d);X(z(f),{name:`undo`}),N(f);var p=V(f,1,!0);N(d);var m=V(d,2),_=z(m);X(z(_),{name:`reset`}),N(_);var y=V(_,1,!0);N(m);var b=V(m,2),x=z(b);X(z(x),{name:`gear`}),N(x);var S=V(x,1,!0);N(b),N(t),H((e,t,n)=>{q(r,`aria-expanded`,U(c)),K(o,`${U(h)??``}x${U(h)??``}`),d.disabled=!U(a).length||U(oe),K(p,e),K(y,t),K(S,n)},[()=>Y(`lobby.undo`),()=>Y(`lobby.reset`),()=>Y(`lobby.settings`)]),dc(`click`,r,()=>R(c,!U(c))),dc(`click`,d,T),dc(`click`,m,E),dc(`click`,b,()=>R(l,!0)),G(e,t)};il(rt,e=>{n()||e(it)}),N(ce);var st=V(ce,2);{let e=L(()=>n()?`right`:`left`);aE(st,{get side(){return U(e)},get open(){return U(l)},set open(e){R(l,e,!0)}})}H(()=>{le=nu(ce,1,`lobby svelte-1102kia`,null,le,{wide:n()}),pe=nu(fe,1,`canvas svelte-1102kia`,null,pe,{cheer:U(d)>0}),xe=nu(be,1,`status svelte-1102kia`,null,xe,{good:U(i)===`solved`})}),G(e,se),ot()}fc([`click`]);var wD=W(`<div class="scrim svelte-1v8btbv" aria-hidden="true"></div> <div class="sheet svelte-1v8btbv" role="dialog" aria-modal="true"><div class="grab svelte-1v8btbv" aria-hidden="true"></div> <div class="head svelte-1v8btbv"><h2 class="svelte-1v8btbv"> </h2><button class="x svelte-1v8btbv" type="button"><!></button></div> <!></div>`,1);function TD(e,t){at(t,!0);let n=Su(t,`open`,15,!1);Ti(()=>{if(!n())return;let e=e=>{e.key===`Escape`&&(e.stopPropagation(),n(!1))};return addEventListener(`keydown`,e,!0),()=>removeEventListener(`keydown`,e,!0)});var r=wc(),i=Tr(r),a=e=>{var r=wD(),i=Tr(r),a=V(i,2),o=V(z(a),2),s=z(o),c=B(s,!0),l=V(s);X(z(l),{name:`close`,size:18}),N(l),N(o),tu(V(o,2),()=>t.children),N(a),H(e=>{q(a,`aria-label`,t.title),K(c,t.title),q(l,`aria-label`,e)},[()=>Y(`nav.close`)]),dc(`click`,i,()=>n(!1)),dc(`click`,l,()=>n(!1)),G(e,r)};il(i,e=>{n()&&e(a)}),G(e,r),ot()}fc([`click`]);async function ED(e){let t=1080,n=1350,r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`),a=document.documentElement.dataset.theme===`light`,o=a?`#f5f3ee`:`#1d1c1a`,s=a?`#1d1c1a`:`#f2f0eb`,c=a?`#6f6b63`:`#9a968e`,l=a?`#c9622f`:`#e5804e`;i.fillStyle=o,i.fillRect(0,0,t,n);let u=i.createRadialGradient(t/2,n*.42,0,t/2,n*.42,620);u.addColorStop(0,a?`rgba(255,255,255,0.9)`:`rgba(242,240,235,0.07)`),u.addColorStop(1,`rgba(0,0,0,0)`),i.fillStyle=u,i.fillRect(0,0,t,n);try{await document.fonts.ready}catch{}let d=J.colors;for(let e=0;e<9;e++){i.fillStyle=d[[0,2,1,4,0,5,3,2,1][e]];let t=Math.floor(e/3),n=e%3;i.beginPath(),i.roundRect(96+n*36,120+t*36,30,30,7),i.fill()}i.fillStyle=s,i.font=`500 44px "Inter Tight", system-ui, sans-serif`,i.fillText(`parcube`,228,186),i.fillStyle=c,i.font=`400 40px "Inter Tight", system-ui, sans-serif`,i.fillText(`${e.puzzle}x${e.puzzle}`,96,520),i.fillStyle=s,i.font=`400 250px "JetBrains Mono", ui-monospace, monospace`,i.fillText(e.time,80,760),i.fillStyle=l,i.fillRect(96,830,120,8),i.font=`400 40px "Inter Tight", system-ui, sans-serif`;let f=960;for(let[t,n]of[[`Avg of 5`,e.ao5],[`Avg of 12`,e.ao12]])n&&n!==`-`&&(i.fillStyle=c,i.fillText(t,96,f),i.fillStyle=s,i.font=`400 56px "JetBrains Mono", monospace`,i.fillText(n,400,f+4),i.font=`400 40px "Inter Tight", system-ui, sans-serif`,f+=90);i.fillStyle=c,i.font=`400 34px "Inter Tight", system-ui, sans-serif`,i.fillText(`free, no account, works offline`,96,1240);let p=await new Promise(e=>r.toBlob(t=>e(t),`image/png`)),m=new File([p],`parcube-${e.time.replace(/[^0-9]/g,``)}.png`,{type:`image/png`}),h=navigator;if(h.canShare?.({files:[m]}))try{return await h.share({files:[m],text:e.caption}),`shared`}catch{return`cancelled`}let g=document.createElement(`a`);return g.href=URL.createObjectURL(p),g.download=m.name,g.click(),setTimeout(()=>URL.revokeObjectURL(g.href),2e3),`downloaded`}var eO=W(`<p class="meta muted svelte-1v73qqq"> </p> <h3 class="lbl svelte-1v73qqq"> </h3> <p class="mono scr svelte-1v73qqq"> </p> <div class="pen svelte-1v73qqq"><button type="button">OK</button> <button type="button">+2</button> <button type="button">DNF</button></div> <div class="btns svelte-1v73qqq"><a class="btn solid svelte-1v73qqq"><!> </a> <button class="btn svelte-1v73qqq" type="button"><!> </button> <button class="btn ghost danger svelte-1v73qqq" type="button"><!> </button></div>`,1);function tO(e,t){at(t,!0);let n=Su(t,`solve`,15,null),r=Su(t,`ao5`,3,``),i=Su(t,`ao12`,3,``),a=sr(!1);Ti(()=>{R(a,!!n())}),Ti(()=>{U(a)||n(null)});let o=L(()=>n()?new Date(n().at).toLocaleString(J.lang===`fil`?`fil-PH`:void 0,{dateStyle:`medium`,timeStyle:`short`}):``);{let s=L(()=>n()?wE(n()):``);TD(e,{get title(){return U(s)},get open(){return U(a)},set open(e){R(a,e,!0)},children:(e,s)=>{var c=wc(),l=Tr(c),u=e=>{let s=L(n);var c=eO(),l=Tr(c),u=B(l),d=V(l,2),f=B(d,!0),p=V(d,2),m=B(p,!0),h=V(p,2),g=z(h);let _;var v=V(g,2);let y;var b=V(v,2);let x;N(h);var S=V(h,2),C=z(S),w=z(C);X(w,{name:`play`,size:18});var T=V(w,1,!0);N(C);var E=V(C,2),D=z(E);X(D,{name:`share`,size:18});var O=V(D,1,!0);N(E);var ee=V(E,2),k=z(ee);X(k,{name:`trash`,size:18});var A=V(k,1,!0);N(ee),N(S),H((e,t,n,r,i)=>{K(u,`${U(s).puzzle??``}x${U(s).puzzle??``} · ${U(s).session??``} · ${U(o)??``}`),K(f,e),K(m,U(s).scramble),_=nu(g,1,`chip`,null,_,{on:U(s).penalty===0}),y=nu(v,1,`chip`,null,y,{on:U(s).penalty===2}),x=nu(b,1,`chip`,null,x,{on:U(s).penalty===`dnf`}),q(C,`href`,t),K(T,n),K(O,r),K(A,i)},[()=>Y(`stats.scramble`),()=>ed(`play?n=${U(s).puzzle}&alg=${encodeURIComponent(U(s).scramble)}`),()=>Y(`stats.replay`),()=>Y(`share.button`),()=>Y(`timer.delete`)]),dc(`click`,g,()=>t.onPenalty(U(s),0)),dc(`click`,v,()=>t.onPenalty(U(s),2)),dc(`click`,b,()=>t.onPenalty(U(s),`dnf`)),dc(`click`,E,()=>ED({time:wE(U(s)),puzzle:U(s).puzzle,ao5:r(),ao12:i(),caption:Y(`share.text`,{puzzle:`${U(s).puzzle}x${U(s).puzzle}`})})),dc(`click`,ee,()=>{t.onDelete(U(s)),R(a,!1)}),G(e,c)};il(l,e=>{n()&&e(u)}),G(e,c)},$$slots:{default:!0}})}ot()}fc([`click`]);var nO=Sc(`<circle r="2" fill="var(--danger)"></circle>`),rO=Sc(`<svg class="spark svelte-1c3ojtp" role="img" aria-label="Recent solve times"><path fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></path><!><circle r="4" fill="var(--accent)"></circle></svg>`);function iO(e,t){at(t,!0);let n=Su(t,`height`,3,64),r=Su(t,`count`,3,50),i=L(()=>{let e=t.solves.slice(-r()).map(vE),i=e.filter(isFinite);if(i.length<2)return null;let a=Math.min(...i),o=Math.max(...i)-a||1,s=320/Math.max(1,e.length-1),c=e.map((e,t)=>isFinite(e)?{x:t*s,y:6+(e-a)/o*(n()-12),dnf:!1}:{x:t*s,y:n()-3,dnf:!0});return{p:c,line:c.filter(e=>!e.dnf).map((e,t)=>`${t?`L`:`M`}${e.x.toFixed(1)} ${e.y.toFixed(1)}`).join(` `),best:c[e.indexOf(a)]}});var a=wc(),o=Tr(a),s=e=>{var t=rO(),r=z(t),a=V(r);Sl(a,17,()=>U(i).p,ml,(e,t)=>{var n=wc(),r=Tr(n),i=e=>{var n=nO();H(()=>{q(n,`cx`,U(t).x),q(n,`cy`,U(t).y)}),G(e,n)};il(r,e=>{U(t).dnf&&e(i)}),G(e,n)});var o=V(a);N(t),H(()=>{q(t,`viewBox`,`-4 0 328 ${n()??``}`),q(r,`d`,U(i).line),q(o,`cx`,U(i).best.x),q(o,`cy`,U(i).best.y)}),G(e,t)};il(o,e=>{U(i)&&e(s)}),G(e,a),ot()}var aO=W(`<p class="mono muted loading svelte-166lqnz"> </p>`),oO=W(`<p> </p>`),sO=W(`<span> </span>`),cO=W(`<button type="button">+2</button> <button type="button">DNF</button> <button class="chip svelte-166lqnz" type="button"> </button>`,1),lO=W(`<div><span class="lab svelte-166lqnz"> </span><span class="mono val svelte-166lqnz"> </span></div> <div><span class="lab svelte-166lqnz"> </span><span class="mono val svelte-166lqnz"> </span></div> <div><span class="lab svelte-166lqnz"> </span><span class="mono val svelte-166lqnz"> </span></div>`,1),uO=W(`<button type="button"> </button>`),dO=W(`<div class="recent svelte-166lqnz"></div>`),fO=W(`<p class="muted empty svelte-166lqnz"> </p>`),pO=W(`<div class="spark svelte-166lqnz"><!></div>`),mO=W(`<aside class="netcard card svelte-166lqnz"><!></aside>`),hO=W(`<a><!> </a>`),gO=W(`<div class="opts svelte-166lqnz"></div>`),_O=W(`<div class="opts col svelte-166lqnz"></div> <form class="newsess svelte-166lqnz"><input maxlength="32" class="svelte-166lqnz"/> <button class="btn solid small svelte-166lqnz" type="submit"><!> </button></form>`,1),vO=W(`<!> <!>`,1),yO=W(`<div><div class="glow" style="left: -10%; right: -10%; top: 12%; height: 60%"></div> <header class="bar svelte-166lqnz"><div class="chips svelte-166lqnz"><button class="chip on svelte-166lqnz" type="button"> <!></button> <button class="chip svelte-166lqnz" type="button"> <!></button></div> <button class="round svelte-166lqnz" type="button"><!></button></header> <div class="scr svelte-166lqnz"><!> <button class="newscr svelte-166lqnz" type="button"><!></button></div> <div class="pad svelte-166lqnz" role="button" tabindex="-1"><span><!></span> <span class="hint svelte-166lqnz"> </span></div> <div><!></div> <section class="card statcard svelte-166lqnz"><div class="grid svelte-166lqnz"><div><span class="lab svelte-166lqnz"> </span><span class="mono val accent svelte-166lqnz"> </span></div> <div><span class="lab svelte-166lqnz"> </span><span class="mono val svelte-166lqnz"> </span></div> <div><span class="lab svelte-166lqnz"> </span><span class="mono val svelte-166lqnz"> </span></div> <!></div> <!> <!> <div class="foot svelte-166lqnz"><p class="muted small svelte-166lqnz"> </p> <a class="more svelte-166lqnz"> <!></a></div></section> <!> <!></div> <!> <!> <!> <!>`,1);function bO(e,t){at(t,!0);let n=Su(t,`wide`,3,!1),r=sr(`idle`),i=sr(!1),a=sr(0),o=sr(15),s=sr(_r([])),c=sr(``),l=null,u=sr(!0),d=sr(null),f=sr(null),p=sr(0),m=sr(!1),h=sr(!1),g=sr(!1),_=sr(``),v=typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches,y=L(()=>J.timerPuzzle),b=0,x=0,S=0,C=0,w=0,T=L(()=>{if(!U(c))return null;try{return new iw(U(y)).apply(U(c))}catch{return null}});async function E(){try{R(s,await mE(U(y),J.session),!0)}catch{R(s,[],!0)}}async function D(e){try{let{scramble:t}=await oD(async()=>{let{scramble:e}=await import(`./solve-C8zm2lKv.js`);return{scramble:e}},[],import.meta.url);return await t(e)}catch{return sT(e).map(ew).join(` `)}}async function O(){R(u,!0);let e=U(y),t=l??D(e);l=null;try{let n=await t;if(e!==U(y))return;R(c,n,!0)}catch{R(c,``)}R(u,!1),l=D(e),l.catch(()=>l=null)}Cu(()=>(E(),O(),()=>{cancelAnimationFrame(S),clearTimeout(x)}));function ee(e){R(m,!1),e!==U(y)&&(J.timerPuzzle=e,l=null,R(c,``),R(d,null),R(r,`idle`),E(),O())}function k(e){R(h,!1),J.session=e,R(d,null),E()}function A(){if(U(r)===`running`){ie();return}if(U(r)===`holding`||U(r)===`ready`)return;let e=U(r)===`inspecting`;(U(c)||e)&&(R(i,e),R(r,`holding`),clearTimeout(x),x=window.setTimeout(()=>{U(r)===`holding`&&R(r,`ready`)},300))}function te(){clearTimeout(x),U(r)===`ready`?J.inspection&&!U(i)?ne():re():U(r)===`holding`&&R(r,U(i)?`inspecting`:U(d)?`done`:`idle`,!0)}function ne(){R(r,`inspecting`),C=performance.now(),w=0;let e=()=>{if(U(r)!==`inspecting`&&(!U(i)||U(r)!==`holding`&&U(r)!==`ready`))return;let t=(performance.now()-C)/1e3;R(o,Math.ceil(15-t),!0),w=t>17?`dnf`:t>15?2:0,S=requestAnimationFrame(e)};S=requestAnimationFrame(e)}function re(){cancelAnimationFrame(S),J.inspection||(w=0),R(r,`running`),b=performance.now();let e=()=>{U(r)===`running`&&(R(a,performance.now()-b),S=requestAnimationFrame(e))};S=requestAnimationFrame(e)}async function ie(){let e=Math.round(performance.now()-b);cancelAnimationFrame(S),R(a,e,!0),R(r,`done`),R(i,!1);let t=xE(U(s)),n={id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),puzzle:U(y),session:J.session,ms:e,penalty:w,scramble:U(c),at:Date.now()};R(s,[...U(s),n],!0),R(d,n,!0);let o=xE(U(s));U(s).length>1&&o!==null&&t!==null&&o<t&&n.penalty!==`dnf`&&(pr(p),vw());try{await hE(n)}catch{}O()}async function ae(e,t){let n={...e,penalty:t};R(s,U(s).map(t=>t.id===e.id?n:t),!0),U(d)?.id===e.id&&R(d,n,!0),U(f)?.id===e.id&&R(f,n,!0);try{await hE(n)}catch{}}async function oe(e){R(s,U(s).filter(t=>t.id!==e.id),!0),U(d)?.id===e.id&&(R(d,null),R(r,`idle`),R(a,0));try{await gE(e.id)}catch{}}function se(e){let t=e.target;return!!t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable)}let ce=L(()=>!!U(f)||U(m)||U(h)||U(g)),le=L(()=>U(r)===`inspecting`||U(i)&&(U(r)===`holding`||U(r)===`ready`)?U(o)>0?String(U(o)):w===`dnf`?`DNF`:`+2`:U(r)===`running`?CE(U(a)).replace(/(\.\d)\d$/,`$1`):U(r)===`done`&&U(d)?wE(U(d)):(U(r)===`holding`||U(r),U(d)?wE(U(d)):`0.00`)),ue=L(()=>U(r)===`holding`?Y(`timer.wait`):U(r)===`ready`?Y(`timer.ready`):U(r)===`running`?Y(`timer.stop`):U(r)===`inspecting`?Y(`timer.inspect`):Y(v?`timer.holdTouch`:`timer.hold`)),de=L(()=>({best:xE(U(s)),ao5:yE(U(s),5),ao12:yE(U(s),12),ao50:yE(U(s),50),ao100:yE(U(s),100),mean:bE(U(s))})),j=L(()=>U(s).slice(-12).reverse()),fe=L(()=>U(r)===`running`||U(r)===`holding`||U(r)===`ready`||U(r)===`inspecting`);var pe=yO();uc(`keydown`,vr,function(e){se(e)||U(ce)||(U(r)===`running`?(e.preventDefault(),e.repeat||ie()):e.code===`Space`&&(e.preventDefault(),e.repeat||A()))}),uc(`keyup`,vr,function(e){se(e)||U(ce)||e.code===`Space`&&(e.preventDefault(),te())}),uc(`pointerdown`,vr,function(e){U(r)===`running`&&(e.preventDefault(),ie())});var me=Tr(pe);let M;var he=V(z(me),2),ge=z(he),_e=z(ge),ve=z(_e);X(V(ve),{name:`chevronDown`,size:14}),N(_e);var ye=V(_e,2),be=z(ye,!0);X(V(be),{name:`chevronDown`,size:14}),N(ye),N(ge);var xe=V(ge,2);X(z(xe),{name:`sliders`,size:17}),N(xe),N(he);var Se=V(he,2),Ce=z(Se),we=e=>{var t=aO(),n=B(t,!0);H(e=>K(n,e),[()=>Y(`timer.loading`)]),G(e,t)},P=e=>{var t=oO();let n;var r=B(t,!0);H(()=>{n=nu(t,1,`mono scramble svelte-166lqnz`,null,n,{long:U(c).length>90}),K(r,U(c))}),G(e,t)};il(Ce,e=>{U(u)&&!U(c)?e(we):e(P,-1)});var Te=V(Ce,2);X(z(Te),{name:`reset`,size:16}),N(Te),N(Se);var Ee=V(Se,2),et=z(Ee);let F;ol(z(et),()=>U(p),e=>{var t=sO();let n;var i=B(t,!0);H(()=>{n=nu(t,1,`svelte-166lqnz`,null,n,{best:U(p)>0&&U(r)===`done`&&U(d)&&U(de).best===U(d).ms+(U(d).penalty===2?2e3:0)}),K(i,U(le))}),G(e,t)}),N(et);var tt=B(V(et,2),!0);N(Ee);var I=V(Ee,2);let nt;var rt=z(I),it=e=>{var t=cO(),n=Tr(t);let r;var i=V(n,2);let a;var o=V(i,2),s=B(o,!0);H(e=>{r=nu(n,1,`chip svelte-166lqnz`,null,r,{on:U(d).penalty===2}),a=nu(i,1,`chip svelte-166lqnz`,null,a,{on:U(d).penalty===`dnf`}),K(s,e)},[()=>Y(`timer.delete`)]),dc(`click`,n,()=>U(d)&&ae(U(d),U(d).penalty===2?0:2)),dc(`click`,i,()=>U(d)&&ae(U(d),U(d).penalty===`dnf`?0:`dnf`)),dc(`click`,o,()=>U(d)&&oe(U(d))),G(e,t)};il(rt,e=>{U(d)&&e(it)}),N(I);var st=V(I,2),ct=z(st),lt=z(ct),ut=z(lt),dt=B(ut,!0),ft=B(V(ut),!0);N(lt);var pt=V(lt,2),mt=z(pt),ht=B(mt,!0),gt=B(V(mt),!0);N(pt);var _t=V(pt,2),vt=z(_t),yt=B(vt,!0),bt=B(V(vt),!0);N(_t);var xt=V(_t,2),St=e=>{var t=lO(),n=Tr(t),r=z(n),i=B(r,!0),a=B(V(r),!0);N(n);var o=V(n,2),s=z(o),c=B(s,!0),l=B(V(s),!0);N(o);var u=V(o,2),d=z(u),f=B(d,!0),p=B(V(d),!0);N(u),H((e,t,n,r,o,s)=>{K(i,e),K(a,t),K(c,n),K(l,r),K(f,o),K(p,s)},[()=>Y(`timer.ao50`),()=>CE(U(de).ao50),()=>Y(`timer.ao100`),()=>CE(U(de).ao100),()=>Y(`timer.mean`),()=>CE(U(de).mean)]),G(e,t)};il(xt,e=>{n()&&e(St)}),N(ct);var Ct=V(ct,2),wt=e=>{var t=dO();Sl(t,21,()=>U(j),e=>e.id,(e,t)=>{var n=uO();let r;var i=B(n,!0);H(e=>{r=nu(n,1,`mono rt svelte-166lqnz`,null,r,{dnf:U(t).penalty===`dnf`}),K(i,e)},[()=>wE(U(t))]),dc(`click`,n,()=>R(f,U(t),!0)),G(e,n)}),N(t),G(e,t)},Tt=e=>{var t=fO(),n=B(t,!0);H(e=>K(n,e),[()=>Y(`timer.empty`)]),G(e,t)};il(Ct,e=>{U(j).length?e(wt):e(Tt,-1)});var Et=V(Ct,2),en=e=>{var t=pO();iO(z(t),{get solves(){return U(s)}}),N(t),G(e,t)};il(Et,e=>{n()&&U(s).length>2&&e(en)});var tn=V(Et,2),nn=z(tn),rn=B(nn,!0),an=V(nn,2),on=z(an,!0);X(V(on),{name:`chevron`,size:14}),N(an),N(tn),N(st);var sn=V(st,2),cn=e=>{var t=mO();xw(z(t),{get cube(){return U(T)},size:16}),N(t),G(e,t)};il(sn,e=>{n()&&U(T)&&e(cn)});var ln=V(sn,2),un=e=>{var t=hO();let n;var r=z(t);X(r,{name:`play`,size:20});var i=V(r,1,!0);N(t),H((e,r)=>{n=nu(t,1,`back svelte-166lqnz`,null,n,{hide:U(fe)}),q(t,`href`,e),K(i,r)},[()=>ed(`play`),()=>Y(`nav.back`)]),G(e,t)};il(ln,e=>{n()||e(un)}),N(me);var dn=V(me,2);{let e=L(()=>CE(U(de).ao5)),t=L(()=>CE(U(de).ao12));tO(dn,{onPenalty:ae,onDelete:oe,get ao5(){return U(e)},get ao12(){return U(t)},get solve(){return U(f)},set solve(e){R(f,e,!0)}})}var fn=V(dn,2);{let e=L(()=>Y(`lobby.puzzle`));TD(fn,{get title(){return U(e)},get open(){return U(m)},set open(e){R(m,e,!0)},children:(e,t)=>{var n=gO();Sl(n,20,()=>[2,3,4,5,6,7],ml,(e,t)=>{var n=uO();let r;var i=B(n);H(()=>{r=nu(n,1,`chip svelte-166lqnz`,null,r,{on:t===U(y)}),K(i,`${t??``}x${t??``}`)}),dc(`click`,n,()=>ee(t)),G(e,n)}),N(n),G(e,n)},$$slots:{default:!0}})}var pn=V(fn,2);{let e=L(()=>Y(`stats.solves`));TD(pn,{get title(){return U(e)},get open(){return U(h)},set open(e){R(h,e,!0)},children:(e,t)=>{var n=_O(),r=Tr(n);Sl(r,21,()=>J.sessions,ml,(e,t)=>{var n=uO();let r;var i=B(n,!0);H(()=>{r=nu(n,1,`chip big svelte-166lqnz`,null,r,{on:U(t)===J.session}),K(i,U(t))}),dc(`click`,n,()=>k(U(t))),G(e,n)}),N(r);var i=V(r,2),a=z(i);cu(a);var o=V(a,2),s=z(o);X(s,{name:`plus`,size:16});var c=V(s,1,!0);N(o),N(i),H((e,t,n)=>{q(a,`placeholder`,e),q(a,`aria-label`,t),K(c,n)},[()=>Y(`timer.sessionName`),()=>Y(`timer.sessionName`),()=>Y(`timer.newSession`)]),uc(`submit`,i,e=>{e.preventDefault(),function(){let e=U(_).trim()||`Session ${J.sessions.length+1}`;J.sessions.includes(e)||(J.sessions=[...J.sessions,e]),R(_,``),k(e)}()}),fu(a,()=>U(_),e=>R(_,e)),G(e,n)},$$slots:{default:!0}})}var mn=V(pn,2);{let e=L(()=>Y(`timer.settings`));TD(mn,{get title(){return U(e)},get open(){return U(g)},set open(e){R(g,e,!0)},children:(e,t)=>{var n=vO(),r=Tr(n);{let e=L(()=>Y(`set.inspection`)),t=L(()=>Y(`set.inspectionD`));ST(r,{get label(){return U(e)},get hint(){return U(t)},get checked(){return J.inspection},set checked(e){J.inspection=e}})}var i=V(r,2);{let e=L(()=>Y(`set.sound`));ST(i,{get label(){return U(e)},get checked(){return J.sound},set checked(e){J.sound=e}})}G(e,n)},$$slots:{default:!0}})}H((e,t,i,a,o,s,c,l,f,p,m,h)=>{M=nu(me,1,`timer svelte-166lqnz`,null,M,{wide:n(),focus:U(fe)}),K(ve,`${U(y)??``}x${U(y)??``}`),K(be,J.session),q(xe,`aria-label`,e),q(Te,`aria-label`,t),Te.disabled=U(u),q(Ee,`aria-label`,U(ue)),F=nu(et,1,`time mono svelte-166lqnz`,null,F,{hold:U(r)===`holding`,ready:U(r)===`ready`,insp:U(r)===`inspecting`}),K(tt,i),nt=nu(I,1,`after svelte-166lqnz`,null,nt,{hide:!(U(r)===`done`&&U(d))}),K(dt,a),K(ft,o),K(ht,s),K(gt,c),K(yt,l),K(bt,f),K(rn,p),q(an,`href`,m),K(on,h)},[()=>Y(`timer.settings`),()=>Y(`timer.scrambleNew`),()=>U(r)===`done`&&U(p)>0&&U(d)&&U(de).best!==null&&U(de).best===U(d).ms+(U(d).penalty===2?2e3:0)?Y(`timer.newBest`):U(ue),()=>Y(`timer.best`),()=>CE(U(de).best),()=>Y(`timer.ao5`),()=>CE(U(de).ao5),()=>Y(`timer.ao12`),()=>CE(U(de).ao12),()=>Y(`timer.count`,{n:U(s).length}),()=>ed(`stats`),()=>Y(`timer.allStats`)]),dc(`click`,_e,()=>R(m,!0)),dc(`click`,ye,()=>R(h,!0)),dc(`click`,xe,()=>R(g,!0)),dc(`click`,Te,()=>{l=null,O()}),dc(`pointerdown`,Ee,function(e){e.pointerType===`mouse`&&e.button!==0||e.target.closest(`button, a, input`)||(e.preventDefault(),A())}),dc(`pointerup`,Ee,function(e){e.target.closest(`button, a, input`)||te()}),uc(`pointercancel`,Ee,()=>te()),G(e,pe),ot()}fc([`click`,`pointerdown`,`pointerup`]);var xO=W(`<button type="button"> </button>`),SO=W(`<div class="chips svelte-1lg4gi9" role="group"></div>`),CO=W(`<div class="tr svelte-1lg4gi9"><span class="muted"> </span><span class="mono"> </span><span class="mono accent"> </span></div>`),wO=W(`<section class="card chart svelte-1lg4gi9"><h2 class="h2 svelte-1lg4gi9"> </h2> <!></section>`),TO=W(`<p class="muted">…</p>`),EO=W(`<p class="muted"> </p>`),ek=W(`<li><button type="button" class="row svelte-1lg4gi9"><span class="num muted mono svelte-1lg4gi9"> </span> <span> </span> <span class="mono scr muted svelte-1lg4gi9"> </span> <!></button></li>`),tk=W(`<ol class="list svelte-1lg4gi9"></ol>`),nk=W(`<button class="btn ghost small danger svelte-1lg4gi9" type="button"><!> </button>`),rk=W(`<p> </p> <div class="confirm svelte-1lg4gi9"><button class="btn ghost small" type="button"> </button> <button class="btn solid small dangerbtn svelte-1lg4gi9" type="button"><!> </button></div>`,1),ik=W(`<div class="page stats svelte-1lg4gi9"><header class="head svelte-1lg4gi9"><h1 class="title svelte-1lg4gi9"> </h1> <a class="btn solid small"><!> </a></header> <div class="chips svelte-1lg4gi9" role="group"></div> <!> <section class="card table svelte-1lg4gi9"><div class="tr th svelte-1lg4gi9"><span></span><span>Now</span><span>Best</span></div> <!></section> <!> <section class="card listcard svelte-1lg4gi9"><h2 class="h2 svelte-1lg4gi9"> <span class="muted count svelte-1lg4gi9"> </span></h2> <!></section> <!></div> <!> <!>`,1);function ak(e,t){at(t,!0);let n=sr(_r([])),r=sr(!1),i=sr(null),a=sr(!1),o=L(()=>J.timerPuzzle);async function s(){try{R(n,await mE(U(o),J.session),!0)}catch{R(n,[],!0)}R(r,!0)}Cu(s);async function c(){R(a,!1);try{await _E(U(o),J.session)}catch{}R(n,[],!0)}let l=L(()=>[{k:Y(`timer.best`),now:xE(U(n)),top:xE(U(n))},{k:Y(`timer.ao5`),now:yE(U(n),5),top:SE(U(n),5)},{k:Y(`timer.ao12`),now:yE(U(n),12),top:SE(U(n),12)},{k:Y(`timer.ao50`),now:yE(U(n),50),top:SE(U(n),50)},{k:Y(`timer.ao100`),now:yE(U(n),100),top:SE(U(n),100)},{k:Y(`timer.mean`),now:bE(U(n)),top:null}]),u=L(()=>U(n).slice().reverse()),d=L(()=>xE(U(n)));var f=ik(),p=Tr(f),m=z(p),h=z(m),g=B(h,!0),_=V(h,2),v=z(_);X(v,{name:`time`,size:16});var y=V(v,1,!0);N(_),N(m);var b=V(m,2);Sl(b,20,()=>[2,3,4,5,6,7],ml,(e,t)=>{var n=xO();let r;var i=B(n);H(()=>{r=nu(n,1,`chip`,null,r,{on:t===U(o)}),K(i,`${t??``}x${t??``}`)}),dc(`click`,n,()=>function(e){J.timerPuzzle=e,s()}(t)),G(e,n)}),N(b);var x=V(b,2),S=e=>{var t=SO();Sl(t,21,()=>J.sessions,ml,(e,t)=>{var n=xO();let r;var i=B(n,!0);H(()=>{r=nu(n,1,`chip`,null,r,{on:U(t)===J.session}),K(i,U(t))}),dc(`click`,n,()=>function(e){J.session=e,s()}(U(t))),G(e,n)}),N(t),H(e=>q(t,`aria-label`,e),[()=>Y(`stats.solves`)]),G(e,t)};il(x,e=>{J.sessions.length>1&&e(S)});var C=V(x,2);Sl(V(z(C),2),17,()=>U(l),ml,(e,t)=>{var n=CO(),r=z(n),i=B(r,!0),a=V(r),o=B(a,!0),s=B(V(a),!0);N(n),H((e,n)=>{K(i,U(t).k),K(o,e),K(s,n)},[()=>CE(U(t).now),()=>U(t).top===null&&U(t).k===Y(`timer.mean`)?``:CE(U(t).top)]),G(e,n)}),N(C);var w=V(C,2),T=e=>{var t=wO(),r=z(t),i=B(r,!0);iO(V(r,2),{get solves(){return U(n)},height:80}),N(t),H(e=>K(i,e),[()=>Y(`stats.chart`)]),G(e,t)};il(w,e=>{U(n).length>2&&e(T)});var E=V(w,2),D=z(E),O=z(D),ee=B(V(O),!0);N(D);var k=V(D,2),A=e=>{G(e,TO())},te=e=>{var t=EO(),n=B(t,!0);H(e=>K(n,e),[()=>Y(`stats.none`)]),G(e,t)},ne=e=>{var t=tk();Sl(t,23,()=>U(u),e=>e.id,(e,t,r)=>{var a=ek(),o=z(a),s=z(o),c=B(s,!0),l=V(s,2);let u;var f=B(l,!0),p=V(l,2),m=B(p,!0);X(V(p,2),{name:`chevron`,size:16}),N(o),N(a),H(e=>{K(c,U(n).length-U(r)),u=nu(l,1,`mono time svelte-1lg4gi9`,null,u,{accent:U(t).penalty!==`dnf`&&U(d)!==null&&U(t).ms+(U(t).penalty===2?2e3:0)===U(d)}),K(f,e),K(m,U(t).scramble)},[()=>wE(U(t))]),dc(`click`,o,()=>R(i,U(t),!0)),G(e,a)}),N(t),G(e,t)};il(k,e=>{U(r)?U(u).length?e(ne,-1):e(te,1):e(A)}),N(E);var re=V(E,2),ie=e=>{var t=nk(),n=z(t);X(n,{name:`trash`,size:16});var r=V(n,1,!0);N(t),H(e=>K(r,e),[()=>Y(`stats.deleteSession`)]),dc(`click`,t,()=>R(a,!0)),G(e,t)};il(re,e=>{U(n).length&&e(ie)}),N(p);var ae=V(p,2);{let e=L(()=>CE(yE(U(n),5))),t=L(()=>CE(yE(U(n),12)));tO(ae,{onPenalty:async function(e,t){let r={...e,penalty:t};R(n,U(n).map(t=>t.id===e.id?r:t),!0),U(i)?.id===e.id&&R(i,r,!0);try{await hE(r)}catch{}},onDelete:async function(e){R(n,U(n).filter(t=>t.id!==e.id),!0);try{await gE(e.id)}catch{}},get ao5(){return U(e)},get ao12(){return U(t)},get solve(){return U(i)},set solve(e){R(i,e,!0)}})}var oe=V(ae,2);{let e=L(()=>Y(`stats.deleteSession`));TD(oe,{get title(){return U(e)},get open(){return U(a)},set open(e){R(a,e,!0)},children:(e,t)=>{var n=rk(),r=Tr(n),i=B(r,!0),o=V(r,2),s=z(o),l=B(s,!0),u=V(s,2),d=z(u);X(d,{name:`trash`,size:16});var f=V(d,1,!0);N(u),N(o),H((e,t,n)=>{K(i,e),K(l,t),K(f,n)},[()=>Y(`stats.confirmDelete`,{name:J.session}),()=>Y(`nav.close`),()=>Y(`timer.delete`)]),dc(`click`,s,()=>R(a,!1)),dc(`click`,u,c),G(e,n)},$$slots:{default:!0}})}H((e,t,r,i,a)=>{K(g,e),q(_,`href`,t),K(y,r),q(b,`aria-label`,i),K(O,`${a??``} `),K(ee,U(n).length)},[()=>Y(`stats.title`),()=>ed(`timer`),()=>Y(`nav.timer`),()=>Y(`lobby.puzzle`),()=>Y(`stats.solves`)]),G(e,f),ot()}fc([`click`]);var ok=[`UF`,`UR`,`UB`,`UL`,`DF`,`DR`,`DB`,`DL`,`FR`,`FL`,`BR`,`BL`],sk=[`URF`,`UBR`,`ULB`,`UFL`,`DFR`,`DLF`,`DBL`,`DRB`],ck=`URFDLB`,lk=(()=>{let e=[``,`x`,`x2`,`x'`,`z`,`z'`],t=[];for(let n of e)for(let e of[``,`y`,`y2`,`y'`])t.push(`${n} ${e}`.trim());return t})();function uk(e,t,n){let r=yC(e),i=[0,0,0];for(let n of t){let t=mC[n];for(let n=0;n<3;n++)i[n]+=t[n]*(e-1)}let a=mC[t[n]];return r.keyToIndex.get(`${i[0]+a[0]},${i[1]+a[1]},${i[2]+a[2]}|${a[0]},${a[1]},${a[2]}`)}function dk(e){for(let t of lk){let n=e.clone().apply(t);if(e.n===3){let e=!0;for(let t=0;t<6;t++)if(n.colors[t*9+4]!==t){e=!1;break}if(e)return t}else if(e.n===2&&[0,1,2].map(e=>`URFDLB`[n.colors[uk(2,`DBL`,e)]]).join(``)===`DBL`)return t}throw Error(`cube cannot be held straight`)}function fk(e){return function(e,t){e.apply(t);let n=dk(e);return n&&e.apply(n),e}(new iw(3),nw(e))}yC(3).stickers.filter(e=>e.cubie[1]<2).map(e=>e.index),yC(3).stickers.filter(e=>e.cubie[1]===2).map(e=>e.index),yC(3).stickers.filter(e=>e.cubie[0]===2&&e.cubie[2]===2&&e.cubie[1]<=0).map(e=>e.index);var pk=Sc(`<rect rx="3"></rect>`),mk=Sc(`<line stroke="#1d1c1a" stroke-width="2.4" stroke-linecap="round"></line>`),hk=Sc(`<svg aria-hidden="true"><defs><marker viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1d1c1a"></path></marker></defs><!><!></svg>`),gk=Sc(`<polygon stroke-width="1.2" stroke-linejoin="round"></polygon>`),_k=Sc(`<svg viewBox="0 0 120 124" aria-hidden="true"></svg>`);function vk(e,t){at(t,!0);let n=Su(t,`size`,3,88),r=[3,4,2,0,1,5],i=L(()=>fk(t.alg)),a=L(()=>t.kind===`f2l`?null:Tw(U(i),J.colors,{mode:t.kind,colorMap:r})),o=L(()=>t.kind===`f2l`?ww(U(i),J.colors,{cx:60,cy:64,s:46,greyed:Ew([]),colorMap:r}):[]),s=Math.random().toString(36).slice(2,8);var c=wc(),l=Tr(c),u=e=>{var t=hk(),r=z(t),i=B(r),o=V(r);Sl(o,17,()=>U(a).cells,ml,(e,t)=>{var n=pk();H(()=>{q(n,`x`,U(t).x),q(n,`y`,U(t).y),q(n,`width`,U(t).w),q(n,`height`,U(t).h),q(n,`fill`,U(t).fill)}),G(e,n)}),Sl(V(o),17,()=>U(a).arrows,ml,(e,t)=>{var n=mk();H(()=>{q(n,`x1`,U(t).x1),q(n,`y1`,U(t).y1),q(n,`x2`,U(t).x1+(U(t).x2-U(t).x1)*.82),q(n,`y2`,U(t).y1+(U(t).y2-U(t).y1)*.82),q(n,`marker-end`,`url(#ah${s??``})`)}),G(e,n)}),N(t),H(()=>{q(t,`width`,n()),q(t,`height`,n()),q(t,`viewBox`,`-2 -2 ${U(a).size+4} ${U(a).size+4}`),q(i,`id`,`ah${s??``}`)}),G(e,t)},d=e=>{var t=_k();Sl(t,21,()=>U(o),ml,(e,t)=>{var n=gk();H(()=>{q(n,`points`,U(t).pts),q(n,`fill`,U(t).fill),q(n,`stroke`,U(t).fill)}),G(e,n)}),N(t),H(()=>{q(t,`width`,n()),q(t,`height`,n())}),G(e,t)};il(l,e=>{U(a)?e(u):e(d,-1)}),G(e,c),ot()}var yk={pll:[{id:`aa`,name:`Aa perm`,group:`corners`,alg:`x R' U R' D2 R U' R' D2 R2 x'`},{id:`ab`,name:`Ab perm`,group:`corners`,alg:`x R2 D2 R U R' D2 R U' R x'`},{id:`e`,name:`E perm`,group:`corners`,alg:`x' R U' R' D R U R' D' R U R' D R U' R' D' x`},{id:`h`,name:`H perm`,group:`edges`,alg:`M2 U M2 U2 M2 U M2`},{id:`ua`,name:`Ua perm`,group:`edges`,alg:`M2 U M U2 M' U M2`},{id:`ub`,name:`Ub perm`,group:`edges`,alg:`M2 U' M U2 M' U' M2`},{id:`z`,name:`Z perm`,group:`edges`,alg:`M' U M2 U M2 U M' U2 M2`},{id:`t`,name:`T perm`,group:`adjacent`,alg:`R U R' U' R' F R2 U' R' U' R U R' F'`},{id:`f`,name:`F perm`,group:`adjacent`,alg:`R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R`},{id:`ja`,name:`Ja perm`,group:`adjacent`,alg:`R' U L' U2 R U' R' U2 R L`},{id:`jb`,name:`Jb perm`,group:`adjacent`,alg:`R U R' F' R U R' U' R' F R2 U' R'`},{id:`ra`,name:`Ra perm`,group:`adjacent`,alg:`R U' R' U' R U R D R' U' R D' R' U2 R'`},{id:`rb`,name:`Rb perm`,group:`adjacent`,alg:`R2 F R U R U' R' F' R U2 R' U2 R`},{id:`v`,name:`V perm`,group:`diagonal`,alg:`R' U R' U' y R' F' R2 U' R' U R' F R F`},{id:`y`,name:`Y perm`,group:`diagonal`,alg:`F R U' R' U' R U R' F' R U R' U' R' F R F'`},{id:`na`,name:`Na perm`,group:`diagonal`,alg:`R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'`},{id:`nb`,name:`Nb perm`,group:`diagonal`,alg:`R' U R U' R' F' U' F R U R' F R' F' R U' R`},{id:`ga`,name:`Ga perm`,group:`g`,alg:`R2 U R' U R' U' R U' R2 U' D R' U R D'`},{id:`gb`,name:`Gb perm`,group:`g`,alg:`R' U' R U D' R2 U R' U R U' R U' R2 D`},{id:`gc`,name:`Gc perm`,group:`g`,alg:`R2 U' R U' R U R' U R2 U D' R U' R' D`},{id:`gd`,name:`Gd perm`,group:`g`,alg:`R U R' U' D R2 U' R U' R' U R' U R2 D'`}],oll:[[1,`dot`,`R U2 R2 F R F' U2 R' F R F'`],[2,`dot`,`F R U R' U' F' f R U R' U' f'`],[3,`dot`,`f R U R' U' f' U' F R U R' U' F'`],[4,`dot`,`f R U R' U' f' U F R U R' U' F'`],[5,`square`,`r' U2 R U R' U r`],[6,`square`,`r U2 R' U' R U' r'`],[7,`lightning`,`r U R' U R U2 r'`],[8,`lightning`,`r' U' R U' R' U2 r`],[9,`fish`,`R U R' U' R' F R2 U R' U' F'`],[10,`fish`,`R U R' U R' F R F' R U2 R'`],[11,`lightning`,`r U R' U R' F R F' R U2 r'`],[12,`lightning`,`M' R' U' R U' R' U2 R U' R r'`],[13,`knight`,`F U R U' R2 F' R U R U' R'`],[14,`knight`,`R' F R U R' F' R F U' F'`],[15,`knight`,`r' U' r R' U' R U r' U r`],[16,`knight`,`r U r' R U R' U' r U' r'`],[17,`dot`,`F R' F' R2 r' U R U' R' U' M'`],[18,`dot`,`r U R' U R U2 r2 U' R U' R' U2 r`],[19,`dot`,`r' R U R U R' U' M' R' F R F'`],[20,`dot`,`r U R' U' M2 U R U' R' U' M'`],[21,`cross`,`R U2 R' U' R U R' U' R U' R'`],[22,`cross`,`R U2 R2 U' R2 U' R2 U2 R`],[23,`cross`,`R2 D' R U2 R' D R U2 R`],[24,`cross`,`r U R' U' r' F R F'`],[25,`cross`,`F' r U R' U' r' F R`],[26,`cross`,`R U2 R' U' R U' R'`],[27,`cross`,`R U R' U R U2 R'`],[28,`corners`,`r U R' U' M U R U' R'`],[29,`awkward`,`R U R' U' R U' R' F' U' F R U R'`],[30,`awkward`,`F R' F R2 U' R' U' R U R' F2`],[31,`p`,`R' U' F U R U' R' F' R`],[32,`p`,`L U F' U' L' U L F L'`],[33,`t`,`R U R' U' R' F R F'`],[34,`c`,`R U R2 U' R' F R U R U' F'`],[35,`fish`,`R U2 R2 F R F' R U2 R'`],[36,`w`,`L' U' L U' L' U L U L F' L' F`],[37,`fish`,`F R' F' R U R U' R'`],[38,`w`,`R U R' U R U' R' U' R' F R F'`],[39,`big-l`,`L F' L' U' L U F U' L'`],[40,`big-l`,`R' F R U R' U' F' U R`],[41,`awkward`,`R U R' U R U2 R' F R U R' U' F'`],[42,`awkward`,`R' U' R U' R' U2 R F R U R' U' F'`],[43,`p`,`F' U' L' U L F`],[44,`p`,`F U R U' R' F'`],[45,`t`,`F R U R' U' F'`],[46,`c`,`R' U' R' F R F' U R`],[47,`small-l`,`R' U' R' F R F' R' F R F' U R`],[48,`small-l`,`F R U R' U' R U R' U' F'`],[49,`small-l`,`r U' r2 U r2 U r2 U' r`],[50,`small-l`,`r' U r2 U' r2 U' r2 U r'`],[51,`line`,`F U R U' R' U R U' R' F'`],[52,`line`,`R U R' U R U' B U' B' R'`],[53,`small-l`,`l' U2 L U L' U' L U L' U l`],[54,`small-l`,`r U2 R' U' R U R' U' R U' r'`],[55,`line`,`R' F R U R U' R2 F' R2 U' R' U R U R'`],[56,`line`,`r' U' r U' R' U R U' R' U R r' U r`],[57,`corners`,`R U R' U' M' U R U' r'`]].map(([e,t,n])=>({id:String(e),name:`OLL ${e}`,group:t,alg:n})),f2l:[[`basic`,`U R U' R'`],[`basic`,`U' F' U F`],[`basic`,`F' U' F`],[`basic`,`R U R'`],[`split`,`U' R U R' U2 R U' R'`],[`split`,`U F' U' F U2 F' U F`],[`split`,`U' R U2 R' U2 R U' R'`],[`split`,`U F' U2 F U2 F' U F`],[`split`,`U' R U' R' U F' U' F`],[`split`,`U' R U R' U R U R'`],[`split`,`U' R U2 R' U F' U' F`],[`split`,`R U' R' U R U' R' U2 R U' R'`],[`split`,`U F' U F U' F' U' F`],[`split`,`U' R U' R' U R U R'`],[`joined`,`R' D' R U' R' D R U R U' R'`],[`joined`,`R U' R' U2 F' U' F`],[`joined`,`R U2 R' U' R U R'`],[`joined`,`F' U2 F U F' U' F`],[`joined`,`U R U2 R' U R U' R'`],[`joined`,`U' F' U2 F U' F' U F`],[`joined`,`U2 R U R' U R U' R'`],[`joined`,`U2 F' U' F U' F' U F`],[`white-up`,`U R U' R' U' R U' R' U R U' R'`],[`white-up`,`U' F' U F U F' U F U' F' U F`],[`edge-in-slot`,`U' R' F R F' R U R'`],[`edge-in-slot`,`U R U' R' F R' F' R`],[`edge-in-slot`,`R U' R' U R U' R'`],[`edge-in-slot`,`F' U F U' F' U F`],[`corner-in-slot`,`R U' R' F' U' F`],[`edge-in-slot`,`R U R' U' R U R'`],[`corner-in-slot`,`U' R' F R F' R U' R'`],[`corner-in-slot`,`R U R' U' R U R' U' R U R'`],[`corner-in-slot`,`U' R U' R' U2 R U' R'`],[`corner-in-slot`,`U R U R' U2 R U R'`],[`corner-in-slot`,`U2 R U' R' U' F' U' F`],[`corner-in-slot`,`U F' U' F U' R U R'`],[`both-in-slot`,`R2 U2 F R2 F' U2 R' U R'`],[`both-in-slot`,`R U' R' U R U2 R' U R U' R'`],[`both-in-slot`,`R U' R' U' R U R' U2 R U' R'`],[`both-in-slot`,`R U' R' F R U R' U' F' R U' R'`],[`both-in-slot`,`R' F R F' R U R' F' U F R U R'`]].map(([e,t],n)=>({id:String(n+1),name:`F2L ${n+1}`,group:e,alg:t})),"2lll":[{id:`eo-line`,name:`Line`,group:`edges`,alg:`F R U R' U' F'`},{id:`eo-l`,name:`L shape`,group:`edges`,alg:`f R U R' U' f'`},{id:`eo-dot`,name:`Dot`,group:`edges`,alg:`F R U R' U' F' f R U R' U' f'`},{id:`co-sune`,name:`Sune`,group:`corners`,alg:`R U R' U R U2 R'`},{id:`co-antisune`,name:`Antisune`,group:`corners`,alg:`R U2 R' U' R U' R'`},{id:`co-h`,name:`H`,group:`corners`,alg:`R U R' U R U' R' U R U2 R'`},{id:`co-pi`,name:`Pi`,group:`corners`,alg:`R U2 R2 U' R2 U' R2 U2 R`},{id:`co-headlights`,name:`Headlights`,group:`corners`,alg:`R2 D' R U2 R' D R U2 R`},{id:`co-t`,name:`Chameleon`,group:`corners`,alg:`r U R' U' r' F R F'`},{id:`co-bowtie`,name:`Bowtie`,group:`corners`,alg:`F' r U R' U' r' F R`},{id:`cp-adj`,name:`Corner swap, side by side`,group:`perm`,alg:`R U R' U' R' F R2 U' R' U' R U R' F'`},{id:`cp-diag`,name:`Corner swap, across`,group:`perm`,alg:`F R U' R' U' R U R' F' R U R' U' R' F R F'`},{id:`ep-ua`,name:`Ua, edges clockwise`,group:`perm`,alg:`M2 U M U2 M' U M2`},{id:`ep-ub`,name:`Ub, edges anticlockwise`,group:`perm`,alg:`M2 U' M U2 M' U' M2`},{id:`ep-h`,name:`H, opposite swap`,group:`perm`,alg:`M2 U M2 U2 M2 U M2`},{id:`ep-z`,name:`Z, neighbour swap`,group:`perm`,alg:`M' U M2 U M2 U M' U2 M2`}]},bk=[`2lll`,`f2l`,`oll`,`pll`],xk=(e,t)=>`${e}:${t}`;function Sk(e){return yk[e].filter(t=>J.learned[xk(e,t.id)]).length}function Ck(e){let t=TE.find(t=>t.id===e);if(!t)return 0;let n=J.lessonStep[e];return n===void 0?0:Math.min(t.steps.length,n+1)}function wk(e,t){return e===`f2l`?`f2l`:e===`pll`?`pll`:e===`oll`?`oll`:t===`perm`?`pll`:`oll`}var Tk=e=>{let t=e.replace(/-/g,` `);return t.length<=2?t.toUpperCase():t[0].toUpperCase()+t.slice(1)},Ek=W(`<a class="accent small svelte-1pkvjn0"> </a>`),eA=W(`<span class="accent small svelte-1pkvjn0"> </span>`),tA=W(`<a class="pi svelte-1pkvjn0"><span><!></span> <span class="pn svelte-1pkvjn0"><span class="name svelte-1pkvjn0"> </span><span class="bar svelte-1pkvjn0"><span class="svelte-1pkvjn0"></span></span></span> <span class="cnt muted mono svelte-1pkvjn0"> </span> <!></a>`),nA=W(`<button role="tab" type="button"> </button>`),rA=W(`<span class="tag accent svelte-1pkvjn0"><!> </span>`),iA=W(`<a><span class="art svelte-1pkvjn0"><!></span> <span class="ci svelte-1pkvjn0"><span class="ct svelte-1pkvjn0"><span class="cn svelte-1pkvjn0"> </span><!></span> <span class="mono alg svelte-1pkvjn0"> </span></span></a>`),aA=W(`<div class="page learn svelte-1pkvjn0"><header class="svelte-1pkvjn0"><h1 class="svelte-1pkvjn0"> </h1> <p class="muted lead svelte-1pkvjn0"> </p></header> <section class="card pathcard svelte-1pkvjn0"><div class="ph svelte-1pkvjn0"><span> </span><!></div> <!></section> <div class="tabs svelte-1pkvjn0" role="tablist"></div> <section class="cases svelte-1pkvjn0"><!> <a class="btn ghost small all svelte-1pkvjn0"> <!></a></section> <section class="cream svelte-1pkvjn0"><p class="cm svelte-1pkvjn0"> </p> <p class="cl svelte-1pkvjn0"> </p> <div class="cb svelte-1pkvjn0"><a class="btn small dark svelte-1pkvjn0"> </a> <a class="btn small ghostdark svelte-1pkvjn0"> </a></div></section></div>`);function oA(e,t){at(t,!0);let n=e=>J.lang===`fil`?e.fil:e.en,r=L(()=>[...TE.map(e=>({name:n(e.title),done:Ck(e.id),total:e.steps.length,to:`learn/lesson/${e.id}`,unit:`steps`})),...bk.map(e=>({name:Y(`learn.set.${e}`),done:Sk(e),total:yk[e].length,to:`learn/${e}`,unit:`cases`}))]),i=L(()=>U(r).find(e=>e.done<e.total)),a=sr(`pll`),o=L(()=>yk[U(a)].slice(0,6)),s=TE.find(e=>e.id===`beginner`);var c=aA(),l=z(c),u=z(l),d=B(u,!0),f=B(V(u,2),!0);N(l);var p=V(l,2),m=z(p),h=z(m),g=B(h,!0),_=V(h),v=e=>{var t=Ek(),n=B(t,!0);H((e,r)=>{q(t,`href`,e),K(n,r)},[()=>ed(U(i).to),()=>Y(`learn.nextUp`,{name:U(i).name})]),G(e,t)},y=e=>{var t=eA(),n=B(t,!0);H(e=>K(n,e),[()=>Y(`learn.allDone`)]),G(e,t)};il(_,e=>{U(i)?e(v):e(y,-1)}),N(m),Sl(V(m,2),17,()=>U(r),ml,(e,t,n)=>{let r=L(()=>U(t).total?U(t).done/U(t).total*100:0);var i=tA(),a=z(i);let o;var s=z(a),c=e=>{X(e,{name:`check`,size:14,stroke:2.4})},l=e=>{var t=Cc();t.nodeValue=n+1,G(e,t)};il(s,e=>{U(t).done===U(t).total?e(c):e(l,-1)}),N(a);var u=V(a,2),d=z(u),f=B(d,!0),p=B(V(d));N(u);var m=V(u,2),h=B(m);X(V(m,2),{name:`chevron`,size:16}),N(i),H(e=>{q(i,`href`,e),o=nu(a,1,`mark svelte-1pkvjn0`,null,o,{full:U(t).done===U(t).total,part:U(t).done>0&&U(t).done<U(t).total}),K(f,U(t).name),iu(p,`width: ${U(r)??``}%`),K(h,`${U(t).done??``}/${U(t).total??``}`)},[()=>ed(U(t).to)]),G(e,i)}),N(p);var b=V(p,2);Sl(b,21,()=>bk.slice().reverse(),ml,(e,t)=>{var n=nA();let r;var i=B(n,!0);H(e=>{q(n,`aria-selected`,U(a)===U(t)),r=nu(n,1,`chip`,null,r,{on:U(a)===U(t)}),K(i,e)},[()=>Y(`learn.set.${U(t)}`)]),dc(`click`,n,()=>R(a,U(t),!0)),G(e,n)}),N(b);var x=V(b,2),S=z(x);Sl(S,17,()=>U(o),e=>U(a)+e.id,(e,t)=>{let n=L(()=>!!J.learned[xk(U(a),U(t).id)]);var r=iA();let i;var o=z(r),s=z(o);{let e=L(()=>wk(U(a),U(t).group));vk(s,{get alg(){return U(t).alg},get kind(){return U(e)},size:64})}N(o);var c=V(o,2),l=z(c),u=z(l),d=B(u,!0),f=V(u),p=e=>{var t=rA(),n=z(t);X(n,{name:`check`,size:13,stroke:2.4});var r=V(n,1,!0);N(t),H(e=>K(r,e),[()=>Y(`learned`)]),G(e,t)};il(f,e=>{U(n)&&e(p)}),N(l);var m=B(V(l,2),!0);N(c),N(r),H(e=>{i=nu(r,1,`case card svelte-1pkvjn0`,null,i,{learned:U(n)}),q(r,`href`,e),K(d,U(t).name),K(m,U(t).alg)},[()=>ed(`learn/${U(a)}/${U(t).id}`)]),G(e,r)});var C=V(S,2),w=z(C,!0);X(V(w),{name:`chevron`,size:16}),N(C),N(x);var T=V(x,2),E=z(T),D=B(E,!0),O=V(E,2),ee=B(O,!0),k=V(O,2),A=z(k),te=B(A,!0),ne=V(A,2),re=B(ne,!0);N(k),N(T),N(c),H((e,t,n,r,i,a,o,s,c,l,u,p)=>{K(d,e),K(f,t),K(g,n),q(b,`aria-label`,r),q(C,`href`,i),K(w,a),K(D,o),K(ee,s),q(A,`href`,c),K(te,l),q(ne,`href`,u),K(re,p)},[()=>Y(`learn.title`),()=>Y(`learn.lead`),()=>Y(`learn.path`),()=>Y(`learn.algorithms`),()=>ed(`learn/${U(a)}`),()=>Y(`learn.seeAll`,{n:yk[U(a)].length}),()=>Y(`learn.tutorial`,{n:s.steps.length}),()=>Y(`learn.firstSolve`),()=>ed(`learn/lesson/beginner`),()=>Ck(`beginner`)?Y(`learn.continue`):Y(`learn.start`),()=>ed(`play`),()=>Y(`learn.practise`)]),G(e,c),ot()}fc([`click`]);var sA=W(`<span> </span>`),cA=W(`<button class="btn ghost small" type="button"><!> </button>`),lA=W(`<button class="btn solid small" type="button"><!> </button>`),uA=W(`<div class="moves mono svelte-159jkxn" aria-hidden="true"></div> <div class="ctrl svelte-159jkxn"><!> <button class="btn ghost small" type="button"><!></button></div>`,1),dA=W(`<div class="player svelte-159jkxn"><div class="stage svelte-159jkxn"><!></div> <!></div>`);function fA(e,t){at(t,!0);let n=Su(t,`colorMap`,3,void 0),r=Su(t,`greyed`,3,null),i=Su(t,`autoplay`,3,!0),a=Su(t,`label`,3,`Algorithm on a 3D cube`),o=Su(t,`speed`,3,420),s=null,c=sr(!1),l=sr(-1),u=0,d=L(()=>t.alg?EC(t.alg).map(ew):[]);function f(){u++,s?.stop(),s?.setCube(t.start()),s?.resetView(),R(c,!1),R(l,-1)}async function p(){if(!s||!U(d).length)return;U(l)>=U(d).length-1&&f();let e=++u;R(c,!0);for(let t=U(l)+1;t<U(d).length;t++)if(e!==u||(R(l,t,!0),await s.play(U(d)[t],o()),e!==u))return;R(c,!1)}function m(){u++,R(c,!1)}var h=dA(),g=z(h),_=z(g);{let e=L(()=>t.start());aT(_,{get label(){return a()},get cube(){return U(e)},turnable:!1,get colorMap(){return n()},get greyed(){return r()},onView:function(e){s=e,e.setCube(t.start()),i()&&U(d).length&&setTimeout(()=>void p(),650)},sound:!0})}N(g);var v=V(g,2),y=e=>{var t=uA(),n=Tr(t);Sl(n,21,()=>U(d),ml,(e,t,n)=>{var r=sA();let i;var a=B(r,!0);H(()=>{i=nu(r,1,`svelte-159jkxn`,null,i,{done:n<U(l),cur:n===U(l)}),K(a,U(t))}),G(e,r)}),N(n);var r=V(n,2),i=z(r),a=e=>{var t=cA(),n=z(t);X(n,{name:`pause`,size:16});var r=V(n,1,!0);N(t),H(e=>K(r,e),[()=>Y(`learn.pause`)]),dc(`click`,t,m),G(e,t)},o=e=>{var t=lA(),n=z(t);X(n,{name:`playTri`,size:16,fill:!0});var r=V(n,1,!0);N(t),H(e=>K(r,e),[()=>U(l)>=U(d).length-1?Y(`learn.replay`):Y(`learn.play`)]),dc(`click`,t,()=>void p()),G(e,t)};il(i,e=>{U(c)?e(a):e(o,-1)});var s=V(i,2);X(z(s),{name:`reset`,size:16}),N(s),N(r),H(e=>q(s,`aria-label`,e),[()=>Y(`lobby.reset`)]),dc(`click`,s,f),G(e,t)};il(v,e=>{U(d).length&&e(y)}),N(h),G(e,h),ot()}fc([`click`]);var pA=e=>e.filter(e=>e!==0).length,mA=[3,4,2,0,1,5];function hA(e){if(!e||e===`all`||e===`top`)return null;let t=new Set;for(let n of yC(3).stickers){let r=pA(n.cubie),i=n.cubie[1]===-2,a=n.cubie[1]===2,o=!0;e===`cross`?o=r===1||i&&r===2:e===`firstLayer`?o=r===1||i:e===`f2l`&&(o=!a||r===1),o||t.add(n.index)}return t}var gA=W(`<div class="page nf svelte-1h4jfc7"><div class="m svelte-1h4jfc7"><!></div> <h1 class="svelte-1h4jfc7"> </h1> <a class="btn solid svelte-1h4jfc7"> </a></div>`);function _A(e,t){at(t,!1),vu();var n=gA(),r=z(n);ld(z(r),{size:72}),N(r);var i=V(r,2),a=B(i,!0),o=V(i,2),s=B(o,!0);N(n),H((e,t,n)=>{K(a,e),q(o,`href`,t),K(s,n)},[()=>Y(`nf.title`),()=>ed(``),()=>Y(`nf.back`)]),G(e,n),ot()}var vA=W(`<a class="btn ghost small svelte-2pv2jk"><!> </a>`),yA=W(`<span></span>`),bA=W(`<a class="btn ghost small svelte-2pv2jk"> <!></a>`),xA=W(`<div class="page detail svelte-2pv2jk"><a class="up muted svelte-2pv2jk"><!> </a> <div class="dh svelte-2pv2jk"><div><p class="muted small svelte-2pv2jk"> </p> <h1 class="svelte-2pv2jk"> </h1></div> <!></div> <div class="playwrap card svelte-2pv2jk"><!> <p class="muted small hold svelte-2pv2jk"> </p></div> <p class="mono bigalg svelte-2pv2jk"> </p> <div class="acts svelte-2pv2jk"><button type="button"><!> </button> <a class="btn ghost small svelte-2pv2jk"> </a></div> <nav class="pn svelte-2pv2jk"><!> <!></nav></div>`),SA=W(`<button type="button"> </button>`),CA=W(`<span class="tick svelte-2pv2jk"><!></span>`),wA=W(`<a><span class="art svelte-2pv2jk"><!></span> <span class="tn svelte-2pv2jk"> <!></span> <span class="mono talg svelte-2pv2jk"> </span></a>`),TA=W(`<div class="page setlist svelte-2pv2jk"><a class="up muted svelte-2pv2jk"><!> </a> <header class="svelte-2pv2jk"><h1 class="svelte-2pv2jk"> </h1> <p class="muted svelte-2pv2jk"> </p></header> <div class="chips svelte-2pv2jk" role="group" aria-label="Groups"><button type="button"> </button> <!></div> <div class="grid svelte-2pv2jk"></div></div>`);function EA(e,t){at(t,!0);let n=Su(t,`caseId`,3,void 0),r=L(()=>t.set in yk),i=L(()=>t.set),a=L(()=>U(r)?yk[U(i)]:[]),o=L(()=>[...new Set(U(a).map(e=>e.group))]),s=sr(`all`),c=L(()=>U(s)===`all`?U(a):U(a).filter(e=>e.group===U(s))),l=L(()=>n()?U(a).findIndex(e=>e.id===n()):-1),u=L(()=>U(l)>=0?U(a)[U(l)]:null),d=L(()=>U(l)>0?U(a)[U(l)-1]:null),f=L(()=>U(l)>=0&&U(l)<U(a).length-1?U(a)[U(l)+1]:null);var p=wc();uc(`keydown`,vr,function(e){U(u)&&(e.key===`ArrowRight`&&U(f)&&Eu(`learn/${U(i)}/${U(f).id}`),e.key===`ArrowLeft`&&U(d)&&Eu(`learn/${U(i)}/${U(d).id}`))});var m=Tr(p),h=e=>{_A(e,{})},g=e=>{let t=L(()=>!!J.learned[xk(U(i),U(u).id)]);var n=xA(),r=z(n),a=z(r);X(a,{name:`back`,size:16});var o=V(a,1,!0);N(r);var s=V(r,2),c=z(s),l=z(c),p=B(l),m=B(V(l,2),!0);N(c);var h=V(c,2);{let e=L(()=>wk(U(i),U(u).group));vk(h,{get alg(){return U(u).alg},get kind(){return U(e)},size:72})}N(s);var g=V(s,2),_=z(g);ol(_,()=>U(u).id,e=>{fA(e,{start:()=>fk(U(u).alg),get alg(){return U(u).alg},get colorMap(){return mA},get label(){return`${U(u).name??``} played on a 3D cube`}})});var v=B(V(_,2),!0);N(g);var y=V(g,2),b=B(y,!0),x=V(y,2),S=z(x);let C;var w=z(S);X(w,{name:`check`,size:16,stroke:2.2});var T=V(w,1,!0);N(S);var E=V(S,2),D=B(E,!0);N(x);var O=V(x,2),ee=z(O),k=e=>{var t=vA(),n=z(t);X(n,{name:`back`,size:16});var r=V(n,1,!0);N(t),H(e=>{q(t,`href`,e),K(r,U(d).name)},[()=>ed(`learn/${U(i)}/${U(d).id}`)]),G(e,t)},A=e=>{G(e,yA())};il(ee,e=>{U(d)?e(k):e(A,-1)});var te=V(ee,2),ne=e=>{var t=bA(),n=z(t,!0);X(V(n),{name:`chevron`,size:16}),N(t),H(e=>{q(t,`href`,e),K(n,U(f).name)},[()=>ed(`learn/${U(i)}/${U(f).id}`)]),G(e,t)};il(te,e=>{U(f)&&e(ne)}),N(O),N(n),H((e,n,i,a,s,c,l,d)=>{q(r,`href`,e),K(o,n),K(p,`${i??``} · ${a??``}`),K(m,U(u).name),K(v,s),K(b,U(u).alg),C=nu(S,1,`btn small svelte-2pv2jk`,null,C,{solid:!U(t),learnedbtn:U(t)}),K(T,c),q(E,`href`,l),K(D,d)},[()=>ed(`learn/${U(i)}`),()=>Y(`learn.set.${U(i)}`),()=>Tk(U(u).group),()=>Y(`learn.moves`,{n:EC(U(u).alg).length}),()=>Y(`learn.yellowUp`),()=>U(t)?Y(`learned`):Y(`learn.markLearned`),()=>ed(`play?n=3&alg=${encodeURIComponent(`z2 ${nw(U(u).alg)}`)}`),()=>Y(`learn.tryIt`)]),dc(`click`,S,()=>function(e){let t=xk(U(i),e),n={...J.learned};n[t]?delete n[t]:n[t]=!0,J.learned=n}(U(u).id)),G(e,n)},_=e=>{var t=TA(),n=z(t),r=z(n);X(r,{name:`back`,size:16});var l=V(r,1,!0);N(n);var u=V(n,2),d=z(u),f=B(d,!0),p=B(V(d,2));N(u);var m=V(u,2),h=z(m);let g;var _=B(h,!0);Sl(V(h,2),17,()=>U(o),ml,(e,t)=>{var n=SA();let r;var i=B(n,!0);H(e=>{r=nu(n,1,`chip`,null,r,{on:U(s)===U(t)}),K(i,e)},[()=>Tk(U(t))]),dc(`click`,n,()=>R(s,U(t),!0)),G(e,n)}),N(m);var v=V(m,2);Sl(v,21,()=>U(c),e=>e.id,(e,t)=>{let n=L(()=>!!J.learned[xk(U(i),U(t).id)]);var r=wA();let a;var o=z(r),s=z(o);{let e=L(()=>wk(U(i),U(t).group));vk(s,{get alg(){return U(t).alg},get kind(){return U(e)},size:84})}N(o);var c=V(o,2),l=z(c,!0),u=V(l),d=e=>{var t=CA();X(z(t),{name:`check`,size:12,stroke:2.6}),N(t),H(e=>q(t,`aria-label`,e),[()=>Y(`learned`)]),G(e,t)};il(u,e=>{U(n)&&e(d)}),N(c);var f=B(V(c,2),!0);N(r),H(e=>{a=nu(r,1,`tile card svelte-2pv2jk`,null,a,{learned:U(n)}),q(r,`href`,e),K(l,U(t).name),K(f,U(t).alg)},[()=>ed(`learn/${U(i)}/${U(t).id}`)]),G(e,r)}),N(v),N(t),H((e,t,r,i,o,c)=>{q(n,`href`,e),K(l,t),K(f,r),K(p,`${i??``} · ${o??``} / ${U(a).length??``}`),g=nu(h,1,`chip`,null,g,{on:U(s)===`all`}),K(_,c)},[()=>ed(`learn`),()=>Y(`learn.title`),()=>Y(`learn.set.${U(i)}`),()=>Y(`learn.setD.${U(i)}`),()=>Y(`learn.learned`,{n:Sk(U(i))}),()=>Y(`learn.all`)]),dc(`click`,h,()=>R(s,`all`)),G(e,t)};il(m,e=>{!U(r)||n()&&!U(u)?e(h):U(u)?e(g,1):e(_,-1)}),G(e,p),ot()}fc([`click`]);var ej=W(`<button type="button" tabindex="-1"></button>`),tj=W(`<div class="still svelte-1xj05yq"><!></div>`),nj=W(`<p class="hint muted small svelte-1xj05yq"> </p>`),rj=W(`<div class="text svelte-1xj05yq"><h1 class="svelte-1xj05yq"> </h1> <p class="lead svelte-1xj05yq"> </p> <!></div>`),ij=W(`<button class="btn solid" type="button"> <span class="dot-arrow"><!></span></button>`),aj=W(`<div class="page lesson svelte-1xj05yq"><a class="up muted svelte-1xj05yq"><!> </a> <div class="top svelte-1xj05yq"><p class="muted small svelte-1xj05yq"> </p> <div class="dots svelte-1xj05yq" aria-hidden="true"></div></div> <div class="body svelte-1xj05yq"><div class="cube card svelte-1xj05yq"><!></div> <!></div> <nav class="nav svelte-1xj05yq"><button class="btn ghost" type="button"><!> </button> <!></nav></div>`);function oj(e,t){at(t,!0);let n=L(()=>TE.find(e=>e.id===t.id)),r=e=>J.lang===`fil`?e.fil:e.en,i=sr(0);ea(()=>{if(!U(n))return;let e=J.lessonStep[U(n).id]??0;R(i,Math.min(Math.max(0,e),U(n).steps.length-1),!0)});let a=L(()=>U(n)?U(n).steps[U(i)]:null),o=L(()=>U(n)?.steps.length??0),s=sr(1);function c(e){U(n)&&(R(s,e>U(i)?1:-1,!0),R(i,Math.max(0,Math.min(U(o)-1,e)),!0),J.lessonStep={...J.lessonStep,[U(n).id]:U(i)})}let l=L(()=>{let e=U(a);if(!e?.alg)return()=>new iw(3);let t=e.alg;return e.fromSolved?()=>new iw(3):()=>fk(t)});var u=wc();uc(`keydown`,vr,function(e){e.target.tagName!==`INPUT`&&(e.key===`ArrowRight`&&c(U(i)+1),e.key===`ArrowLeft`&&c(U(i)-1))});var d=Tr(u),f=e=>{_A(e,{})},p=e=>{var t=aj(),u=z(t),d=z(u);X(d,{name:`back`,size:16});var f=V(d,1,!0);N(u);var p=V(u,2),m=z(p),h=B(m),g=V(m,2);Sl(g,21,()=>U(n).steps,ml,(e,t,n)=>{var r=ej();let a;q(r,`aria-label`,`Step ${n+1}`),H(()=>a=nu(r,1,`d svelte-1xj05yq`,null,a,{on:n===U(i),past:n<U(i)})),dc(`click`,r,()=>c(n)),G(e,r)}),N(g),N(p);var _=V(p,2),v=z(_);ol(z(v),()=>`${U(n).id}-${U(i)}`,e=>{var t=wc(),n=Tr(t),i=e=>{{let t=L(()=>U(a).yellowTop?mA:void 0),n=L(()=>hA(U(a).focus)),i=L(()=>r(U(a).title));fA(e,{get start(){return U(l)},get alg(){return U(a).alg},get colorMap(){return U(t)},get greyed(){return U(n)},get label(){return`${U(i)??``} on a 3D cube`}})}},o=e=>{var t=tj(),n=z(t);{let e=L(()=>U(a).yellowTop?mA:void 0);aT(n,{n:3,idle:!0,turnable:!1,sound:!1,get colorMap(){return U(e)},label:`A solved cube`})}N(t),G(e,t)};il(n,e=>{U(a).alg?e(i):e(o,-1)}),G(e,t)}),N(v),ol(V(v,2),()=>U(i),e=>{var t=rj(),n=z(t),i=B(n,!0),o=V(n,2),c=B(o,!0),l=V(o,2),u=e=>{var t=nj(),n=B(t,!0);H(e=>K(n,e),[()=>Y(`learn.yellowUp`)]),G(e,t)};il(l,e=>{U(a).alg&&!U(a).fromSolved&&e(u)}),N(t),H((e,n)=>{iu(t,`--from: ${U(s)*18}px`),K(i,e),K(c,n)},[()=>r(U(a).title),()=>r(U(a).body)]),G(e,t)}),N(_);var y=V(_,2),b=z(y),x=z(b);X(x,{name:`back`,size:18});var S=V(x,1,!0);N(b);var C=V(b,2),w=e=>{var t=ij(),n=z(t,!0),r=V(n);X(z(r),{name:`arrow`,size:16,stroke:2}),N(r),N(t),H(e=>K(n,e),[()=>Y(`learn.next`)]),dc(`click`,t,()=>c(U(i)+1)),G(e,t)},T=e=>{var t=ij(),r=z(t,!0),i=V(r);X(z(i),{name:`check`,size:16,stroke:2.2}),N(i),N(t),H(e=>K(r,e),[()=>Y(`learn.done`)]),dc(`click`,t,()=>Eu(U(n).id===`notation`?`learn/lesson/beginner`:U(n).id===`beginner`?`play`:`learn`)),G(e,t)};il(C,e=>{U(i)<U(o)-1?e(w):e(T,-1)}),N(y),N(t),H((e,t,n,r,a)=>{q(u,`href`,e),K(f,t),K(h,`${n??``} · ${r??``}`),b.disabled=U(i)===0,K(S,a)},[()=>ed(`learn`),()=>Y(`learn.title`),()=>r(U(n).title),()=>Y(`learn.stepOf`,{i:U(i)+1,n:U(o)}),()=>Y(`learn.prev`)]),dc(`click`,b,()=>c(U(i)-1)),G(e,t)};il(d,e=>{!U(n)||!U(a)?e(f):e(p,-1)}),G(e,u),ot()}fc([`click`]);var sj=Sc(`<rect class="st svelte-1hr84q9" width="13" height="13" rx="3"></rect>`),cj=Sc(`<g class="svelte-1hr84q9"><!><rect x="0" y="0" width="46" height="46" rx="7" fill="none" stroke="var(--line-strong)" stroke-dasharray="3 4" class="svelte-1hr84q9"></rect></g>`),lj=W(`<div class="page solve svelte-1hr84q9"><span class="badge svelte-1hr84q9"><span class="dot svelte-1hr84q9"></span> </span> <h1 class="svelte-1hr84q9"> </h1> <p class="lead muted svelte-1hr84q9"> </p> <div class="net card svelte-1hr84q9" aria-hidden="true"><svg viewBox="0 0 196 148" width="100%" class="svelte-1hr84q9"></svg> <!></div> <p class="why svelte-1hr84q9"> </p> <div class="acts svelte-1hr84q9"><a class="btn solid svelte-1hr84q9"> <span class="dot-arrow svelte-1hr84q9"><!></span></a></div> <section class="card scan svelte-1hr84q9"><div class="si svelte-1hr84q9"><!></div> <div class="svelte-1hr84q9"><p class="st2 svelte-1hr84q9"> <span class="badge sm svelte-1hr84q9"> </span></p><p class="muted small svelte-1hr84q9"> </p></div></section></div>`);function uj(e,t){at(t,!1);let n=[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]];vu();var r=lj(),i=z(r),a=V(z(i),1,!0);N(i);var o=V(i,2),s=B(o,!0),c=V(o,2),l=B(c,!0),u=V(c,2),d=z(u);Sl(d,5,()=>n,ml,(e,t,n)=>{let r=ft(()=>g(U(t),2)),i=()=>U(r)[0],a=()=>U(r)[1];var o=cj();iu(o,`--d: ${n*260}ms`),Sl(z(o),0,()=>[0,1,2],ml,(e,t)=>{var r=wc();Sl(Tr(r),0,()=>[0,1,2],ml,(e,r)=>{var i=sj();H(()=>{q(i,`x`,r*15+1),q(i,`y`,t*15+1),q(i,`fill`,J.colors[n]),iu(i,`--i: ${t*3+r}`)}),G(e,i)}),G(e,r)}),_e(),N(o),H(()=>q(o,`transform`,`translate(${i()*48+2} ${a()*48+2})`)),G(e,o)}),N(d),X(V(d,2),{name:`camera`,size:22}),N(u);var f=V(u,2),p=B(f,!0),m=V(f,2),h=z(m),_=z(h,!0),v=V(_);X(z(v),{name:`arrow`,size:16,stroke:2}),N(v),N(h),N(m);var y=V(m,2),b=z(y);X(z(b),{name:`sparkle`,size:20}),N(b);var x=V(b,2),S=z(x),C=z(S),w=B(V(C),!0);N(S);var T=B(V(S),!0);N(x),N(y),N(r),H((e,t,n,r,i,o,c,u,d)=>{K(a,e),K(s,t),K(l,n),K(p,r),q(h,`href`,i),K(_,o),K(C,`${c??``} `),K(w,u),K(T,d)},[()=>Y(`soon`),()=>Y(`solve.title`),()=>Y(`solve.lead`),()=>Y(`solve.why`),()=>ed(`play`),()=>Y(`solve.open`),()=>Y(`solve.scan`),()=>Y(`soon`),()=>Y(`solve.scanD`)]),G(e,r),ot()}var dj=W(`<!> <main><!></main> <!>`,1);(function(e,t){return el(e,t)})(function(e,t){at(t,!0);let n=sr(_r(typeof matchMedia<`u`&&matchMedia(`(min-width: 900px)`).matches)),r=typeof matchMedia<`u`&&matchMedia(`(display-mode: standalone)`).matches;Ti(()=>{let e=matchMedia(`(min-width: 900px)`),t=()=>R(n,e.matches,!0);return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)}),Ti(()=>{JSON.stringify(J),function(){try{localStorage.setItem(nd,JSON.stringify(J))}catch{}}()}),Ti(()=>{let e=()=>{let e=J.theme===`system`?matchMedia(`(prefers-color-scheme: light)`).matches?`light`:`dark`:J.theme;document.documentElement.dataset.theme=e,document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,e===`light`?`#f5f3ee`:`#1d1c1a`)};J.theme,e();let t=matchMedia(`(prefers-color-scheme: light)`);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)}),Ti(()=>{document.documentElement.dataset.motion=J.lessMotion?`less`:`full`}),Ti(()=>{document.documentElement.lang=J.lang===`fil`?`fil`:`en`});let i=L(()=>Tu.parts[0]??``),a=L(()=>U(i)===``&&U(n)&&!r),o=L(()=>U(i)===`play`||U(i)===``&&!U(a));Ti(()=>{Tu.parts.join(`/`),window.scrollTo({top:0})}),Ti(()=>{let e={timer:Y(`nav.timer`),stats:Y(`stats.title`),learn:Y(`learn.title`),solve:Y(`solve.title`),play:Y(`nav.play`)};document.title=e[U(i)]?`${e[U(i)]} · parcube`:`parcube · every cube tool in one link`});var s=dj(),c=Tr(s),l=e=>{md(e,{get page(){return U(i)},get isLobby(){return U(o)}})};il(c,e=>{U(n)&&e(l)});var u=V(c,2);let d;ol(z(u),()=>Tu.parts.join(`/`),e=>{var t=wc(),r=Tr(t),s=e=>{yT(e,{})},c=e=>{CD(e,{get wide(){return U(n)}})},l=e=>{bO(e,{get wide(){return U(n)}})},u=e=>{ak(e,{})},d=e=>{{let t=L(()=>Tu.parts[2]??`notation`);oj(e,{get id(){return U(t)}})}},f=e=>{EA(e,{get set(){return Tu.parts[1]},get caseId(){return Tu.parts[2]}})},p=e=>{oA(e,{})},m=e=>{uj(e,{})},h=e=>{_A(e,{})};il(r,e=>{U(a)||U(i)===`home`?e(s):U(o)?e(c,1):U(i)===`timer`?e(l,2):U(i)===`stats`?e(u,3):U(i)===`learn`&&Tu.parts[1]===`lesson`?e(d,4):U(i)===`learn`&&Tu.parts[1]?e(f,5):U(i)===`learn`?e(p,6):U(i)===`solve`?e(m,7):e(h,-1)}),G(e,t)}),N(u);var f=V(u,2),p=e=>{gd(e,{})};il(f,e=>{!U(n)&&!U(o)&&U(i)!==`timer`&&e(p)}),H(()=>d=nu(u,1,`svelte-1n46o8q`,null,d,{lobby:U(o),pill:!U(n)&&!U(o)&&U(i)!==`timer`})),G(e,s),ot()},{target:document.getElementById(`app`)}),`serviceWorker`in navigator&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`./sw.js`).catch(()=>{})});export{dk as a,iw as c,EC as d,SC as f,lk as i,yC as l,ok as n,uk as o,rw as p,ck as r,oD as s,sk as t,ew as u};