(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var sv={exports:{}},lc={},ov={exports:{}},ft={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ja=Symbol.for("react.element"),y1=Symbol.for("react.portal"),S1=Symbol.for("react.fragment"),w1=Symbol.for("react.strict_mode"),E1=Symbol.for("react.profiler"),T1=Symbol.for("react.provider"),A1=Symbol.for("react.context"),b1=Symbol.for("react.forward_ref"),R1=Symbol.for("react.suspense"),C1=Symbol.for("react.memo"),P1=Symbol.for("react.lazy"),_m=Symbol.iterator;function L1(t){return t===null||typeof t!="object"?null:(t=_m&&t[_m]||t["@@iterator"],typeof t=="function"?t:null)}var av={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},lv=Object.assign,uv={};function Eo(t,e,n){this.props=t,this.context=e,this.refs=uv,this.updater=n||av}Eo.prototype.isReactComponent={};Eo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Eo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function cv(){}cv.prototype=Eo.prototype;function kd(t,e,n){this.props=t,this.context=e,this.refs=uv,this.updater=n||av}var Bd=kd.prototype=new cv;Bd.constructor=kd;lv(Bd,Eo.prototype);Bd.isPureReactComponent=!0;var xm=Array.isArray,fv=Object.prototype.hasOwnProperty,zd={current:null},hv={key:!0,ref:!0,__self:!0,__source:!0};function dv(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)fv.call(e,i)&&!hv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:ja,type:t,key:s,ref:o,props:r,_owner:zd.current}}function N1(t,e){return{$$typeof:ja,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Hd(t){return typeof t=="object"&&t!==null&&t.$$typeof===ja}function I1(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Mm=/\/+/g;function Lc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?I1(""+t.key):e.toString(36)}function ru(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case ja:case y1:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Lc(o,0):i,xm(r)?(n="",t!=null&&(n=t.replace(Mm,"$&/")+"/"),ru(r,e,n,"",function(u){return u})):r!=null&&(Hd(r)&&(r=N1(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Mm,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",xm(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Lc(s,a);o+=ru(s,e,n,l,r)}else if(l=L1(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Lc(s,a++),o+=ru(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ll(t,e,n){if(t==null)return t;var i=[],r=0;return ru(t,i,"","",function(s){return e.call(n,s,r++)}),i}function D1(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var In={current:null},su={transition:null},U1={ReactCurrentDispatcher:In,ReactCurrentBatchConfig:su,ReactCurrentOwner:zd};function pv(){throw Error("act(...) is not supported in production builds of React.")}ft.Children={map:ll,forEach:function(t,e,n){ll(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ll(t,function(){e++}),e},toArray:function(t){return ll(t,function(e){return e})||[]},only:function(t){if(!Hd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ft.Component=Eo;ft.Fragment=S1;ft.Profiler=E1;ft.PureComponent=kd;ft.StrictMode=w1;ft.Suspense=R1;ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=U1;ft.act=pv;ft.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=lv({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=zd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)fv.call(e,l)&&!hv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:ja,type:t.type,key:r,ref:s,props:i,_owner:o}};ft.createContext=function(t){return t={$$typeof:A1,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:T1,_context:t},t.Consumer=t};ft.createElement=dv;ft.createFactory=function(t){var e=dv.bind(null,t);return e.type=t,e};ft.createRef=function(){return{current:null}};ft.forwardRef=function(t){return{$$typeof:b1,render:t}};ft.isValidElement=Hd;ft.lazy=function(t){return{$$typeof:P1,_payload:{_status:-1,_result:t},_init:D1}};ft.memo=function(t,e){return{$$typeof:C1,type:t,compare:e===void 0?null:e}};ft.startTransition=function(t){var e=su.transition;su.transition={};try{t()}finally{su.transition=e}};ft.unstable_act=pv;ft.useCallback=function(t,e){return In.current.useCallback(t,e)};ft.useContext=function(t){return In.current.useContext(t)};ft.useDebugValue=function(){};ft.useDeferredValue=function(t){return In.current.useDeferredValue(t)};ft.useEffect=function(t,e){return In.current.useEffect(t,e)};ft.useId=function(){return In.current.useId()};ft.useImperativeHandle=function(t,e,n){return In.current.useImperativeHandle(t,e,n)};ft.useInsertionEffect=function(t,e){return In.current.useInsertionEffect(t,e)};ft.useLayoutEffect=function(t,e){return In.current.useLayoutEffect(t,e)};ft.useMemo=function(t,e){return In.current.useMemo(t,e)};ft.useReducer=function(t,e,n){return In.current.useReducer(t,e,n)};ft.useRef=function(t){return In.current.useRef(t)};ft.useState=function(t){return In.current.useState(t)};ft.useSyncExternalStore=function(t,e,n){return In.current.useSyncExternalStore(t,e,n)};ft.useTransition=function(){return In.current.useTransition()};ft.version="18.3.1";ov.exports=ft;var la=ov.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F1=la,O1=Symbol.for("react.element"),k1=Symbol.for("react.fragment"),B1=Object.prototype.hasOwnProperty,z1=F1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,H1={key:!0,ref:!0,__self:!0,__source:!0};function mv(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)B1.call(e,i)&&!H1.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:O1,type:t,key:s,ref:o,props:r,_owner:z1.current}}lc.Fragment=k1;lc.jsx=mv;lc.jsxs=mv;sv.exports=lc;var gv=sv.exports;const ou={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},G1="arcade-sdk",V1="arcade-host",vv=2,Yf=/^[a-z][a-z0-9-]{1,23}$/,_v=4096;let au={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:ou,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},ym=!1,qf=new Set,$f="",Kf=null,ua=!1,Zf=null,Qo=!1,lu="",jo=null;function ss(t){window.parent!==window&&window.parent.postMessage({ns:G1,v:vv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==V1||e.v!==vv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(qf=new Set(e.owned.filter(n=>typeof n=="string"&&Yf.test(n))),typeof e.saved=="string"&&e.saved.length<=_v&&($f=e.saved),Qo=e.store===!0,lu=typeof e.coin=="string"&&Yf.test(e.coin)?e.coin:"",jo==null||jo(),jo=null):e.type==="continue"&&ua&&Kf?(ua=!1,Kf()):e.type==="pause"&&Zf&&Zf())});function W1(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);jo=()=>{window.clearTimeout(n),e()},ss({type:"hello"})})}const pn={ready(){ym||(ym=!0,ss({type:"ready"}))},gameplayStart(){ua=!1,ss({type:"gameplayStart"})},gameOver(t,e){ua=!e,ss({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){au=t},owns(t){return qf.has(t)},setOwnedForPreview(t){qf=new Set(t.filter(e=>Yf.test(e)))},onContinue(t){Kf=t},onPause(t){Zf=t},hasStore(){return Qo},hasContinue(){return Qo&&lu!==""},openStore(){Qo&&ss({type:"store"})},offerContinue(){Qo&&lu&&ua&&ss({type:"store",item:lu})},loadSaved(){return $f},save(t){t.length>_v||($f=t,ss({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...au,stats:{...au.stats},camera:[...au.camera]}),writable:!1,configurable:!1});var xv={exports:{}},ri={},Mv={exports:{}},yv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,z){var W=H.length;H.push(z);e:for(;0<W;){var $=W-1>>>1,_e=H[$];if(0<r(_e,z))H[$]=z,H[W]=_e,W=$;else break e}}function n(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var z=H[0],W=H.pop();if(W!==z){H[0]=W;e:for(var $=0,_e=H.length,ze=_e>>>1;$<ze;){var Y=2*($+1)-1,K=H[Y],de=Y+1,ye=H[de];if(0>r(K,W))de<_e&&0>r(ye,K)?(H[$]=ye,H[de]=W,$=de):(H[$]=K,H[Y]=W,$=Y);else if(de<_e&&0>r(ye,W))H[$]=ye,H[de]=W,$=de;else break e}}return z}function r(H,z){var W=H.sortIndex-z.sortIndex;return W!==0?W:H.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,d=3,p=!1,m=!1,y=!1,g=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(H){for(var z=n(u);z!==null;){if(z.callback===null)i(u);else if(z.startTime<=H)i(u),z.sortIndex=z.expirationTime,e(l,z);else break;z=n(u)}}function M(H){if(y=!1,x(H),!m)if(n(l)!==null)m=!0,X(S);else{var z=n(u);z!==null&&G(M,z.startTime-H)}}function S(H,z){m=!1,y&&(y=!1,f(w),w=-1),p=!0;var W=d;try{for(x(z),h=n(l);h!==null&&(!(h.expirationTime>z)||H&&!R());){var $=h.callback;if(typeof $=="function"){h.callback=null,d=h.priorityLevel;var _e=$(h.expirationTime<=z);z=t.unstable_now(),typeof _e=="function"?h.callback=_e:h===n(l)&&i(l),x(z)}else i(l);h=n(l)}if(h!==null)var ze=!0;else{var Y=n(u);Y!==null&&G(M,Y.startTime-z),ze=!1}return ze}finally{h=null,d=W,p=!1}}var T=!1,_=null,w=-1,P=5,A=-1;function R(){return!(t.unstable_now()-A<P)}function I(){if(_!==null){var H=t.unstable_now();A=H;var z=!0;try{z=_(!0,H)}finally{z?O():(T=!1,_=null)}}else T=!1}var O;if(typeof v=="function")O=function(){v(I)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,D=N.port2;N.port1.onmessage=I,O=function(){D.postMessage(null)}}else O=function(){g(I,0)};function X(H){_=H,T||(T=!0,O())}function G(H,z){w=g(function(){H(t.unstable_now())},z)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){m||p||(m=!0,X(S))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(H){switch(d){case 1:case 2:case 3:var z=3;break;default:z=d}var W=d;d=z;try{return H()}finally{d=W}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,z){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var W=d;d=H;try{return z()}finally{d=W}},t.unstable_scheduleCallback=function(H,z,W){var $=t.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?$+W:$):W=$,H){case 1:var _e=-1;break;case 2:_e=250;break;case 5:_e=1073741823;break;case 4:_e=1e4;break;default:_e=5e3}return _e=W+_e,H={id:c++,callback:z,priorityLevel:H,startTime:W,expirationTime:_e,sortIndex:-1},W>$?(H.sortIndex=W,e(u,H),n(l)===null&&H===n(u)&&(y?(f(w),w=-1):y=!0,G(M,W-$))):(H.sortIndex=_e,e(l,H),m||p||(m=!0,X(S))),H},t.unstable_shouldYield=R,t.unstable_wrapCallback=function(H){var z=d;return function(){var W=d;d=z;try{return H.apply(this,arguments)}finally{d=W}}}})(yv);Mv.exports=yv;var X1=Mv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Y1=la,ii=X1;function Te(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Sv=new Set,Ta={};function Ss(t,e){uo(t,e),uo(t+"Capture",e)}function uo(t,e){for(Ta[t]=e,t=0;t<e.length;t++)Sv.add(e[t])}var lr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Jf=Object.prototype.hasOwnProperty,q1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Sm={},wm={};function $1(t){return Jf.call(wm,t)?!0:Jf.call(Sm,t)?!1:q1.test(t)?wm[t]=!0:(Sm[t]=!0,!1)}function K1(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Z1(t,e,n,i){if(e===null||typeof e>"u"||K1(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Dn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var fn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){fn[t]=new Dn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];fn[e]=new Dn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){fn[t]=new Dn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){fn[t]=new Dn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){fn[t]=new Dn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){fn[t]=new Dn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){fn[t]=new Dn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){fn[t]=new Dn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){fn[t]=new Dn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Gd=/[\-:]([a-z])/g;function Vd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Gd,Vd);fn[e]=new Dn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Gd,Vd);fn[e]=new Dn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Gd,Vd);fn[e]=new Dn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){fn[t]=new Dn(t,1,!1,t.toLowerCase(),null,!1,!1)});fn.xlinkHref=new Dn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){fn[t]=new Dn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Wd(t,e,n,i){var r=fn.hasOwnProperty(e)?fn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Z1(e,n,r,i)&&(n=null),i||r===null?$1(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var dr=Y1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ul=Symbol.for("react.element"),zs=Symbol.for("react.portal"),Hs=Symbol.for("react.fragment"),Xd=Symbol.for("react.strict_mode"),Qf=Symbol.for("react.profiler"),wv=Symbol.for("react.provider"),Ev=Symbol.for("react.context"),Yd=Symbol.for("react.forward_ref"),jf=Symbol.for("react.suspense"),eh=Symbol.for("react.suspense_list"),qd=Symbol.for("react.memo"),Er=Symbol.for("react.lazy"),Tv=Symbol.for("react.offscreen"),Em=Symbol.iterator;function Io(t){return t===null||typeof t!="object"?null:(t=Em&&t[Em]||t["@@iterator"],typeof t=="function"?t:null)}var Bt=Object.assign,Nc;function ea(t){if(Nc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Nc=e&&e[1]||""}return`
`+Nc+t}var Ic=!1;function Dc(t,e){if(!t||Ic)return"";Ic=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Ic=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ea(t):""}function J1(t){switch(t.tag){case 5:return ea(t.type);case 16:return ea("Lazy");case 13:return ea("Suspense");case 19:return ea("SuspenseList");case 0:case 2:case 15:return t=Dc(t.type,!1),t;case 11:return t=Dc(t.type.render,!1),t;case 1:return t=Dc(t.type,!0),t;default:return""}}function th(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Hs:return"Fragment";case zs:return"Portal";case Qf:return"Profiler";case Xd:return"StrictMode";case jf:return"Suspense";case eh:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Ev:return(t.displayName||"Context")+".Consumer";case wv:return(t._context.displayName||"Context")+".Provider";case Yd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case qd:return e=t.displayName||null,e!==null?e:th(t.type)||"Memo";case Er:e=t._payload,t=t._init;try{return th(t(e))}catch{}}return null}function Q1(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return th(e);case 8:return e===Xd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Gr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Av(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function j1(t){var e=Av(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function cl(t){t._valueTracker||(t._valueTracker=j1(t))}function bv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Av(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Ru(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function nh(t,e){var n=e.checked;return Bt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Tm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Gr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Rv(t,e){e=e.checked,e!=null&&Wd(t,"checked",e,!1)}function ih(t,e){Rv(t,e);var n=Gr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?rh(t,e.type,n):e.hasOwnProperty("defaultValue")&&rh(t,e.type,Gr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Am(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function rh(t,e,n){(e!=="number"||Ru(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ta=Array.isArray;function to(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Gr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function sh(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Te(91));return Bt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function bm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Te(92));if(ta(n)){if(1<n.length)throw Error(Te(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Gr(n)}}function Cv(t,e){var n=Gr(e.value),i=Gr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Rm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Pv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function oh(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Pv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var fl,Lv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(fl=fl||document.createElement("div"),fl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=fl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Aa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ca={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},eM=["Webkit","ms","Moz","O"];Object.keys(ca).forEach(function(t){eM.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ca[e]=ca[t]})});function Nv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ca.hasOwnProperty(t)&&ca[t]?(""+e).trim():e+"px"}function Iv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Nv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var tM=Bt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ah(t,e){if(e){if(tM[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Te(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Te(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Te(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Te(62))}}function lh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var uh=null;function $d(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ch=null,no=null,io=null;function Cm(t){if(t=nl(t)){if(typeof ch!="function")throw Error(Te(280));var e=t.stateNode;e&&(e=dc(e),ch(t.stateNode,t.type,e))}}function Dv(t){no?io?io.push(t):io=[t]:no=t}function Uv(){if(no){var t=no,e=io;if(io=no=null,Cm(t),e)for(t=0;t<e.length;t++)Cm(e[t])}}function Fv(t,e){return t(e)}function Ov(){}var Uc=!1;function kv(t,e,n){if(Uc)return t(e,n);Uc=!0;try{return Fv(t,e,n)}finally{Uc=!1,(no!==null||io!==null)&&(Ov(),Uv())}}function ba(t,e){var n=t.stateNode;if(n===null)return null;var i=dc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Te(231,e,typeof n));return n}var fh=!1;if(lr)try{var Do={};Object.defineProperty(Do,"passive",{get:function(){fh=!0}}),window.addEventListener("test",Do,Do),window.removeEventListener("test",Do,Do)}catch{fh=!1}function nM(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(c){this.onError(c)}}var fa=!1,Cu=null,Pu=!1,hh=null,iM={onError:function(t){fa=!0,Cu=t}};function rM(t,e,n,i,r,s,o,a,l){fa=!1,Cu=null,nM.apply(iM,arguments)}function sM(t,e,n,i,r,s,o,a,l){if(rM.apply(this,arguments),fa){if(fa){var u=Cu;fa=!1,Cu=null}else throw Error(Te(198));Pu||(Pu=!0,hh=u)}}function ws(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Bv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Pm(t){if(ws(t)!==t)throw Error(Te(188))}function oM(t){var e=t.alternate;if(!e){if(e=ws(t),e===null)throw Error(Te(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Pm(r),t;if(s===i)return Pm(r),e;s=s.sibling}throw Error(Te(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(Te(189))}}if(n.alternate!==i)throw Error(Te(190))}if(n.tag!==3)throw Error(Te(188));return n.stateNode.current===n?t:e}function zv(t){return t=oM(t),t!==null?Hv(t):null}function Hv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Hv(t);if(e!==null)return e;t=t.sibling}return null}var Gv=ii.unstable_scheduleCallback,Lm=ii.unstable_cancelCallback,aM=ii.unstable_shouldYield,lM=ii.unstable_requestPaint,Gt=ii.unstable_now,uM=ii.unstable_getCurrentPriorityLevel,Kd=ii.unstable_ImmediatePriority,Vv=ii.unstable_UserBlockingPriority,Lu=ii.unstable_NormalPriority,cM=ii.unstable_LowPriority,Wv=ii.unstable_IdlePriority,uc=null,Hi=null;function fM(t){if(Hi&&typeof Hi.onCommitFiberRoot=="function")try{Hi.onCommitFiberRoot(uc,t,void 0,(t.current.flags&128)===128)}catch{}}var Ci=Math.clz32?Math.clz32:pM,hM=Math.log,dM=Math.LN2;function pM(t){return t>>>=0,t===0?32:31-(hM(t)/dM|0)|0}var hl=64,dl=4194304;function na(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Nu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=na(a):(s&=o,s!==0&&(i=na(s)))}else o=n&~r,o!==0?i=na(o):s!==0&&(i=na(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ci(e),r=1<<n,i|=t[n],e&=~r;return i}function mM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Ci(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=mM(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function dh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Xv(){var t=hl;return hl<<=1,!(hl&4194240)&&(hl=64),t}function Fc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function el(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ci(e),t[e]=n}function vM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ci(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Zd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ci(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var wt=0;function Yv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var qv,Jd,$v,Kv,Zv,ph=!1,pl=[],Dr=null,Ur=null,Fr=null,Ra=new Map,Ca=new Map,br=[],_M="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Nm(t,e){switch(t){case"focusin":case"focusout":Dr=null;break;case"dragenter":case"dragleave":Ur=null;break;case"mouseover":case"mouseout":Fr=null;break;case"pointerover":case"pointerout":Ra.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ca.delete(e.pointerId)}}function Uo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=nl(e),e!==null&&Jd(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function xM(t,e,n,i,r){switch(e){case"focusin":return Dr=Uo(Dr,t,e,n,i,r),!0;case"dragenter":return Ur=Uo(Ur,t,e,n,i,r),!0;case"mouseover":return Fr=Uo(Fr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Ra.set(s,Uo(Ra.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ca.set(s,Uo(Ca.get(s)||null,t,e,n,i,r)),!0}return!1}function Jv(t){var e=ls(t.target);if(e!==null){var n=ws(e);if(n!==null){if(e=n.tag,e===13){if(e=Bv(n),e!==null){t.blockedOn=e,Zv(t.priority,function(){$v(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function uu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=mh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);uh=i,n.target.dispatchEvent(i),uh=null}else return e=nl(n),e!==null&&Jd(e),t.blockedOn=n,!1;e.shift()}return!0}function Im(t,e,n){uu(t)&&n.delete(e)}function MM(){ph=!1,Dr!==null&&uu(Dr)&&(Dr=null),Ur!==null&&uu(Ur)&&(Ur=null),Fr!==null&&uu(Fr)&&(Fr=null),Ra.forEach(Im),Ca.forEach(Im)}function Fo(t,e){t.blockedOn===e&&(t.blockedOn=null,ph||(ph=!0,ii.unstable_scheduleCallback(ii.unstable_NormalPriority,MM)))}function Pa(t){function e(r){return Fo(r,t)}if(0<pl.length){Fo(pl[0],t);for(var n=1;n<pl.length;n++){var i=pl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Dr!==null&&Fo(Dr,t),Ur!==null&&Fo(Ur,t),Fr!==null&&Fo(Fr,t),Ra.forEach(e),Ca.forEach(e),n=0;n<br.length;n++)i=br[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<br.length&&(n=br[0],n.blockedOn===null);)Jv(n),n.blockedOn===null&&br.shift()}var ro=dr.ReactCurrentBatchConfig,Iu=!0;function yM(t,e,n,i){var r=wt,s=ro.transition;ro.transition=null;try{wt=1,Qd(t,e,n,i)}finally{wt=r,ro.transition=s}}function SM(t,e,n,i){var r=wt,s=ro.transition;ro.transition=null;try{wt=4,Qd(t,e,n,i)}finally{wt=r,ro.transition=s}}function Qd(t,e,n,i){if(Iu){var r=mh(t,e,n,i);if(r===null)Yc(t,e,i,Du,n),Nm(t,i);else if(xM(r,t,e,n,i))i.stopPropagation();else if(Nm(t,i),e&4&&-1<_M.indexOf(t)){for(;r!==null;){var s=nl(r);if(s!==null&&qv(s),s=mh(t,e,n,i),s===null&&Yc(t,e,i,Du,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Yc(t,e,i,null,n)}}var Du=null;function mh(t,e,n,i){if(Du=null,t=$d(i),t=ls(t),t!==null)if(e=ws(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Bv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Du=t,null}function Qv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(uM()){case Kd:return 1;case Vv:return 4;case Lu:case cM:return 16;case Wv:return 536870912;default:return 16}default:return 16}}var Pr=null,jd=null,cu=null;function jv(){if(cu)return cu;var t,e=jd,n=e.length,i,r="value"in Pr?Pr.value:Pr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return cu=r.slice(t,1<i?1-i:void 0)}function fu(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ml(){return!0}function Dm(){return!1}function si(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ml:Dm,this.isPropagationStopped=Dm,this}return Bt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ml)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ml)},persist:function(){},isPersistent:ml}),e}var To={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ep=si(To),tl=Bt({},To,{view:0,detail:0}),wM=si(tl),Oc,kc,Oo,cc=Bt({},tl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Oo&&(Oo&&t.type==="mousemove"?(Oc=t.screenX-Oo.screenX,kc=t.screenY-Oo.screenY):kc=Oc=0,Oo=t),Oc)},movementY:function(t){return"movementY"in t?t.movementY:kc}}),Um=si(cc),EM=Bt({},cc,{dataTransfer:0}),TM=si(EM),AM=Bt({},tl,{relatedTarget:0}),Bc=si(AM),bM=Bt({},To,{animationName:0,elapsedTime:0,pseudoElement:0}),RM=si(bM),CM=Bt({},To,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),PM=si(CM),LM=Bt({},To,{data:0}),Fm=si(LM),NM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},IM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},DM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function UM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=DM[t])?!!e[t]:!1}function tp(){return UM}var FM=Bt({},tl,{key:function(t){if(t.key){var e=NM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=fu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?IM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tp,charCode:function(t){return t.type==="keypress"?fu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?fu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),OM=si(FM),kM=Bt({},cc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Om=si(kM),BM=Bt({},tl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tp}),zM=si(BM),HM=Bt({},To,{propertyName:0,elapsedTime:0,pseudoElement:0}),GM=si(HM),VM=Bt({},cc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),WM=si(VM),XM=[9,13,27,32],np=lr&&"CompositionEvent"in window,ha=null;lr&&"documentMode"in document&&(ha=document.documentMode);var YM=lr&&"TextEvent"in window&&!ha,e_=lr&&(!np||ha&&8<ha&&11>=ha),km=" ",Bm=!1;function t_(t,e){switch(t){case"keyup":return XM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function n_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Gs=!1;function qM(t,e){switch(t){case"compositionend":return n_(e);case"keypress":return e.which!==32?null:(Bm=!0,km);case"textInput":return t=e.data,t===km&&Bm?null:t;default:return null}}function $M(t,e){if(Gs)return t==="compositionend"||!np&&t_(t,e)?(t=jv(),cu=jd=Pr=null,Gs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return e_&&e.locale!=="ko"?null:e.data;default:return null}}var KM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!KM[t.type]:e==="textarea"}function i_(t,e,n,i){Dv(i),e=Uu(e,"onChange"),0<e.length&&(n=new ep("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var da=null,La=null;function ZM(t){p_(t,0)}function fc(t){var e=Xs(t);if(bv(e))return t}function JM(t,e){if(t==="change")return e}var r_=!1;if(lr){var zc;if(lr){var Hc="oninput"in document;if(!Hc){var Hm=document.createElement("div");Hm.setAttribute("oninput","return;"),Hc=typeof Hm.oninput=="function"}zc=Hc}else zc=!1;r_=zc&&(!document.documentMode||9<document.documentMode)}function Gm(){da&&(da.detachEvent("onpropertychange",s_),La=da=null)}function s_(t){if(t.propertyName==="value"&&fc(La)){var e=[];i_(e,La,t,$d(t)),kv(ZM,e)}}function QM(t,e,n){t==="focusin"?(Gm(),da=e,La=n,da.attachEvent("onpropertychange",s_)):t==="focusout"&&Gm()}function jM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return fc(La)}function ey(t,e){if(t==="click")return fc(e)}function ty(t,e){if(t==="input"||t==="change")return fc(e)}function ny(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Li=typeof Object.is=="function"?Object.is:ny;function Na(t,e){if(Li(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Jf.call(e,r)||!Li(t[r],e[r]))return!1}return!0}function Vm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Wm(t,e){var n=Vm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Vm(n)}}function o_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?o_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function a_(){for(var t=window,e=Ru();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Ru(t.document)}return e}function ip(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function iy(t){var e=a_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&o_(n.ownerDocument.documentElement,n)){if(i!==null&&ip(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Wm(n,s);var o=Wm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var ry=lr&&"documentMode"in document&&11>=document.documentMode,Vs=null,gh=null,pa=null,vh=!1;function Xm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;vh||Vs==null||Vs!==Ru(i)||(i=Vs,"selectionStart"in i&&ip(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),pa&&Na(pa,i)||(pa=i,i=Uu(gh,"onSelect"),0<i.length&&(e=new ep("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Vs)))}function gl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ws={animationend:gl("Animation","AnimationEnd"),animationiteration:gl("Animation","AnimationIteration"),animationstart:gl("Animation","AnimationStart"),transitionend:gl("Transition","TransitionEnd")},Gc={},l_={};lr&&(l_=document.createElement("div").style,"AnimationEvent"in window||(delete Ws.animationend.animation,delete Ws.animationiteration.animation,delete Ws.animationstart.animation),"TransitionEvent"in window||delete Ws.transitionend.transition);function hc(t){if(Gc[t])return Gc[t];if(!Ws[t])return t;var e=Ws[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in l_)return Gc[t]=e[n];return t}var u_=hc("animationend"),c_=hc("animationiteration"),f_=hc("animationstart"),h_=hc("transitionend"),d_=new Map,Ym="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Yr(t,e){d_.set(t,e),Ss(e,[t])}for(var Vc=0;Vc<Ym.length;Vc++){var Wc=Ym[Vc],sy=Wc.toLowerCase(),oy=Wc[0].toUpperCase()+Wc.slice(1);Yr(sy,"on"+oy)}Yr(u_,"onAnimationEnd");Yr(c_,"onAnimationIteration");Yr(f_,"onAnimationStart");Yr("dblclick","onDoubleClick");Yr("focusin","onFocus");Yr("focusout","onBlur");Yr(h_,"onTransitionEnd");uo("onMouseEnter",["mouseout","mouseover"]);uo("onMouseLeave",["mouseout","mouseover"]);uo("onPointerEnter",["pointerout","pointerover"]);uo("onPointerLeave",["pointerout","pointerover"]);Ss("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ss("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ss("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ss("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ss("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ss("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ia="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ay=new Set("cancel close invalid load scroll toggle".split(" ").concat(ia));function qm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,sM(i,e,void 0,t),t.currentTarget=null}function p_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;qm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;qm(r,a,u),s=l}}}if(Pu)throw t=hh,Pu=!1,hh=null,t}function Pt(t,e){var n=e[Sh];n===void 0&&(n=e[Sh]=new Set);var i=t+"__bubble";n.has(i)||(m_(e,t,2,!1),n.add(i))}function Xc(t,e,n){var i=0;e&&(i|=4),m_(n,t,i,e)}var vl="_reactListening"+Math.random().toString(36).slice(2);function Ia(t){if(!t[vl]){t[vl]=!0,Sv.forEach(function(n){n!=="selectionchange"&&(ay.has(n)||Xc(n,!1,t),Xc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[vl]||(e[vl]=!0,Xc("selectionchange",!1,e))}}function m_(t,e,n,i){switch(Qv(e)){case 1:var r=yM;break;case 4:r=SM;break;default:r=Qd}n=r.bind(null,e,n,t),r=void 0,!fh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Yc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ls(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}kv(function(){var u=s,c=$d(n),h=[];e:{var d=d_.get(t);if(d!==void 0){var p=ep,m=t;switch(t){case"keypress":if(fu(n)===0)break e;case"keydown":case"keyup":p=OM;break;case"focusin":m="focus",p=Bc;break;case"focusout":m="blur",p=Bc;break;case"beforeblur":case"afterblur":p=Bc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Um;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=TM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=zM;break;case u_:case c_:case f_:p=RM;break;case h_:p=GM;break;case"scroll":p=wM;break;case"wheel":p=WM;break;case"copy":case"cut":case"paste":p=PM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Om}var y=(e&4)!==0,g=!y&&t==="scroll",f=y?d!==null?d+"Capture":null:d;y=[];for(var v=u,x;v!==null;){x=v;var M=x.stateNode;if(x.tag===5&&M!==null&&(x=M,f!==null&&(M=ba(v,f),M!=null&&y.push(Da(v,M,x)))),g)break;v=v.return}0<y.length&&(d=new p(d,m,null,n,c),h.push({event:d,listeners:y}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==uh&&(m=n.relatedTarget||n.fromElement)&&(ls(m)||m[ur]))break e;if((p||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p?(m=n.relatedTarget||n.toElement,p=u,m=m?ls(m):null,m!==null&&(g=ws(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(y=Um,M="onMouseLeave",f="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(y=Om,M="onPointerLeave",f="onPointerEnter",v="pointer"),g=p==null?d:Xs(p),x=m==null?d:Xs(m),d=new y(M,v+"leave",p,n,c),d.target=g,d.relatedTarget=x,M=null,ls(c)===u&&(y=new y(f,v+"enter",m,n,c),y.target=x,y.relatedTarget=g,M=y),g=M,p&&m)t:{for(y=p,f=m,v=0,x=y;x;x=Ts(x))v++;for(x=0,M=f;M;M=Ts(M))x++;for(;0<v-x;)y=Ts(y),v--;for(;0<x-v;)f=Ts(f),x--;for(;v--;){if(y===f||f!==null&&y===f.alternate)break t;y=Ts(y),f=Ts(f)}y=null}else y=null;p!==null&&$m(h,d,p,y,!1),m!==null&&g!==null&&$m(h,g,m,y,!0)}}e:{if(d=u?Xs(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var S=JM;else if(zm(d))if(r_)S=ty;else{S=jM;var T=QM}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(S=ey);if(S&&(S=S(t,u))){i_(h,S,n,c);break e}T&&T(t,d,u),t==="focusout"&&(T=d._wrapperState)&&T.controlled&&d.type==="number"&&rh(d,"number",d.value)}switch(T=u?Xs(u):window,t){case"focusin":(zm(T)||T.contentEditable==="true")&&(Vs=T,gh=u,pa=null);break;case"focusout":pa=gh=Vs=null;break;case"mousedown":vh=!0;break;case"contextmenu":case"mouseup":case"dragend":vh=!1,Xm(h,n,c);break;case"selectionchange":if(ry)break;case"keydown":case"keyup":Xm(h,n,c)}var _;if(np)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else Gs?t_(t,n)&&(w="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(w="onCompositionStart");w&&(e_&&n.locale!=="ko"&&(Gs||w!=="onCompositionStart"?w==="onCompositionEnd"&&Gs&&(_=jv()):(Pr=c,jd="value"in Pr?Pr.value:Pr.textContent,Gs=!0)),T=Uu(u,w),0<T.length&&(w=new Fm(w,t,null,n,c),h.push({event:w,listeners:T}),_?w.data=_:(_=n_(n),_!==null&&(w.data=_)))),(_=YM?qM(t,n):$M(t,n))&&(u=Uu(u,"onBeforeInput"),0<u.length&&(c=new Fm("onBeforeInput","beforeinput",null,n,c),h.push({event:c,listeners:u}),c.data=_))}p_(h,e)})}function Da(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Uu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ba(t,n),s!=null&&i.unshift(Da(t,s,r)),s=ba(t,e),s!=null&&i.push(Da(t,s,r))),t=t.return}return i}function Ts(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function $m(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=ba(n,s),l!=null&&o.unshift(Da(n,l,a))):r||(l=ba(n,s),l!=null&&o.push(Da(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var ly=/\r\n?/g,uy=/\u0000|\uFFFD/g;function Km(t){return(typeof t=="string"?t:""+t).replace(ly,`
`).replace(uy,"")}function _l(t,e,n){if(e=Km(e),Km(t)!==e&&n)throw Error(Te(425))}function Fu(){}var _h=null,xh=null;function Mh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var yh=typeof setTimeout=="function"?setTimeout:void 0,cy=typeof clearTimeout=="function"?clearTimeout:void 0,Zm=typeof Promise=="function"?Promise:void 0,fy=typeof queueMicrotask=="function"?queueMicrotask:typeof Zm<"u"?function(t){return Zm.resolve(null).then(t).catch(hy)}:yh;function hy(t){setTimeout(function(){throw t})}function qc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Pa(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Pa(e)}function Or(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Jm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ao=Math.random().toString(36).slice(2),Bi="__reactFiber$"+Ao,Ua="__reactProps$"+Ao,ur="__reactContainer$"+Ao,Sh="__reactEvents$"+Ao,dy="__reactListeners$"+Ao,py="__reactHandles$"+Ao;function ls(t){var e=t[Bi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ur]||n[Bi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Jm(t);t!==null;){if(n=t[Bi])return n;t=Jm(t)}return e}t=n,n=t.parentNode}return null}function nl(t){return t=t[Bi]||t[ur],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Xs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Te(33))}function dc(t){return t[Ua]||null}var wh=[],Ys=-1;function qr(t){return{current:t}}function Lt(t){0>Ys||(t.current=wh[Ys],wh[Ys]=null,Ys--)}function Ct(t,e){Ys++,wh[Ys]=t.current,t.current=e}var Vr={},Sn=qr(Vr),Hn=qr(!1),ms=Vr;function co(t,e){var n=t.type.contextTypes;if(!n)return Vr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Gn(t){return t=t.childContextTypes,t!=null}function Ou(){Lt(Hn),Lt(Sn)}function Qm(t,e,n){if(Sn.current!==Vr)throw Error(Te(168));Ct(Sn,e),Ct(Hn,n)}function g_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Te(108,Q1(t)||"Unknown",r));return Bt({},n,i)}function ku(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Vr,ms=Sn.current,Ct(Sn,t),Ct(Hn,Hn.current),!0}function jm(t,e,n){var i=t.stateNode;if(!i)throw Error(Te(169));n?(t=g_(t,e,ms),i.__reactInternalMemoizedMergedChildContext=t,Lt(Hn),Lt(Sn),Ct(Sn,t)):Lt(Hn),Ct(Hn,n)}var tr=null,pc=!1,$c=!1;function v_(t){tr===null?tr=[t]:tr.push(t)}function my(t){pc=!0,v_(t)}function $r(){if(!$c&&tr!==null){$c=!0;var t=0,e=wt;try{var n=tr;for(wt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}tr=null,pc=!1}catch(r){throw tr!==null&&(tr=tr.slice(t+1)),Gv(Kd,$r),r}finally{wt=e,$c=!1}}return null}var qs=[],$s=0,Bu=null,zu=0,li=[],ui=0,gs=null,nr=1,ir="";function os(t,e){qs[$s++]=zu,qs[$s++]=Bu,Bu=t,zu=e}function __(t,e,n){li[ui++]=nr,li[ui++]=ir,li[ui++]=gs,gs=t;var i=nr;t=ir;var r=32-Ci(i)-1;i&=~(1<<r),n+=1;var s=32-Ci(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,nr=1<<32-Ci(e)+r|n<<r|i,ir=s+t}else nr=1<<s|n<<r|i,ir=t}function rp(t){t.return!==null&&(os(t,1),__(t,1,0))}function sp(t){for(;t===Bu;)Bu=qs[--$s],qs[$s]=null,zu=qs[--$s],qs[$s]=null;for(;t===gs;)gs=li[--ui],li[ui]=null,ir=li[--ui],li[ui]=null,nr=li[--ui],li[ui]=null}var ti=null,ei=null,It=!1,Ei=null;function x_(t,e){var n=ci(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function e0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,ti=t,ei=Or(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,ti=t,ei=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=gs!==null?{id:nr,overflow:ir}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ci(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,ti=t,ei=null,!0):!1;default:return!1}}function Eh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Th(t){if(It){var e=ei;if(e){var n=e;if(!e0(t,e)){if(Eh(t))throw Error(Te(418));e=Or(n.nextSibling);var i=ti;e&&e0(t,e)?x_(i,n):(t.flags=t.flags&-4097|2,It=!1,ti=t)}}else{if(Eh(t))throw Error(Te(418));t.flags=t.flags&-4097|2,It=!1,ti=t}}}function t0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;ti=t}function xl(t){if(t!==ti)return!1;if(!It)return t0(t),It=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Mh(t.type,t.memoizedProps)),e&&(e=ei)){if(Eh(t))throw M_(),Error(Te(418));for(;e;)x_(t,e),e=Or(e.nextSibling)}if(t0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Te(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ei=Or(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ei=null}}else ei=ti?Or(t.stateNode.nextSibling):null;return!0}function M_(){for(var t=ei;t;)t=Or(t.nextSibling)}function fo(){ei=ti=null,It=!1}function op(t){Ei===null?Ei=[t]:Ei.push(t)}var gy=dr.ReactCurrentBatchConfig;function ko(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Te(309));var i=n.stateNode}if(!i)throw Error(Te(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(Te(284));if(!n._owner)throw Error(Te(290,t))}return t}function Ml(t,e){throw t=Object.prototype.toString.call(e),Error(Te(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function n0(t){var e=t._init;return e(t._payload)}function y_(t){function e(f,v){if(t){var x=f.deletions;x===null?(f.deletions=[v],f.flags|=16):x.push(v)}}function n(f,v){if(!t)return null;for(;v!==null;)e(f,v),v=v.sibling;return null}function i(f,v){for(f=new Map;v!==null;)v.key!==null?f.set(v.key,v):f.set(v.index,v),v=v.sibling;return f}function r(f,v){return f=Hr(f,v),f.index=0,f.sibling=null,f}function s(f,v,x){return f.index=x,t?(x=f.alternate,x!==null?(x=x.index,x<v?(f.flags|=2,v):x):(f.flags|=2,v)):(f.flags|=1048576,v)}function o(f){return t&&f.alternate===null&&(f.flags|=2),f}function a(f,v,x,M){return v===null||v.tag!==6?(v=tf(x,f.mode,M),v.return=f,v):(v=r(v,x),v.return=f,v)}function l(f,v,x,M){var S=x.type;return S===Hs?c(f,v,x.props.children,M,x.key):v!==null&&(v.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Er&&n0(S)===v.type)?(M=r(v,x.props),M.ref=ko(f,v,x),M.return=f,M):(M=_u(x.type,x.key,x.props,null,f.mode,M),M.ref=ko(f,v,x),M.return=f,M)}function u(f,v,x,M){return v===null||v.tag!==4||v.stateNode.containerInfo!==x.containerInfo||v.stateNode.implementation!==x.implementation?(v=nf(x,f.mode,M),v.return=f,v):(v=r(v,x.children||[]),v.return=f,v)}function c(f,v,x,M,S){return v===null||v.tag!==7?(v=hs(x,f.mode,M,S),v.return=f,v):(v=r(v,x),v.return=f,v)}function h(f,v,x){if(typeof v=="string"&&v!==""||typeof v=="number")return v=tf(""+v,f.mode,x),v.return=f,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ul:return x=_u(v.type,v.key,v.props,null,f.mode,x),x.ref=ko(f,null,v),x.return=f,x;case zs:return v=nf(v,f.mode,x),v.return=f,v;case Er:var M=v._init;return h(f,M(v._payload),x)}if(ta(v)||Io(v))return v=hs(v,f.mode,x,null),v.return=f,v;Ml(f,v)}return null}function d(f,v,x,M){var S=v!==null?v.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return S!==null?null:a(f,v,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case ul:return x.key===S?l(f,v,x,M):null;case zs:return x.key===S?u(f,v,x,M):null;case Er:return S=x._init,d(f,v,S(x._payload),M)}if(ta(x)||Io(x))return S!==null?null:c(f,v,x,M,null);Ml(f,x)}return null}function p(f,v,x,M,S){if(typeof M=="string"&&M!==""||typeof M=="number")return f=f.get(x)||null,a(v,f,""+M,S);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case ul:return f=f.get(M.key===null?x:M.key)||null,l(v,f,M,S);case zs:return f=f.get(M.key===null?x:M.key)||null,u(v,f,M,S);case Er:var T=M._init;return p(f,v,x,T(M._payload),S)}if(ta(M)||Io(M))return f=f.get(x)||null,c(v,f,M,S,null);Ml(v,M)}return null}function m(f,v,x,M){for(var S=null,T=null,_=v,w=v=0,P=null;_!==null&&w<x.length;w++){_.index>w?(P=_,_=null):P=_.sibling;var A=d(f,_,x[w],M);if(A===null){_===null&&(_=P);break}t&&_&&A.alternate===null&&e(f,_),v=s(A,v,w),T===null?S=A:T.sibling=A,T=A,_=P}if(w===x.length)return n(f,_),It&&os(f,w),S;if(_===null){for(;w<x.length;w++)_=h(f,x[w],M),_!==null&&(v=s(_,v,w),T===null?S=_:T.sibling=_,T=_);return It&&os(f,w),S}for(_=i(f,_);w<x.length;w++)P=p(_,f,w,x[w],M),P!==null&&(t&&P.alternate!==null&&_.delete(P.key===null?w:P.key),v=s(P,v,w),T===null?S=P:T.sibling=P,T=P);return t&&_.forEach(function(R){return e(f,R)}),It&&os(f,w),S}function y(f,v,x,M){var S=Io(x);if(typeof S!="function")throw Error(Te(150));if(x=S.call(x),x==null)throw Error(Te(151));for(var T=S=null,_=v,w=v=0,P=null,A=x.next();_!==null&&!A.done;w++,A=x.next()){_.index>w?(P=_,_=null):P=_.sibling;var R=d(f,_,A.value,M);if(R===null){_===null&&(_=P);break}t&&_&&R.alternate===null&&e(f,_),v=s(R,v,w),T===null?S=R:T.sibling=R,T=R,_=P}if(A.done)return n(f,_),It&&os(f,w),S;if(_===null){for(;!A.done;w++,A=x.next())A=h(f,A.value,M),A!==null&&(v=s(A,v,w),T===null?S=A:T.sibling=A,T=A);return It&&os(f,w),S}for(_=i(f,_);!A.done;w++,A=x.next())A=p(_,f,w,A.value,M),A!==null&&(t&&A.alternate!==null&&_.delete(A.key===null?w:A.key),v=s(A,v,w),T===null?S=A:T.sibling=A,T=A);return t&&_.forEach(function(I){return e(f,I)}),It&&os(f,w),S}function g(f,v,x,M){if(typeof x=="object"&&x!==null&&x.type===Hs&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case ul:e:{for(var S=x.key,T=v;T!==null;){if(T.key===S){if(S=x.type,S===Hs){if(T.tag===7){n(f,T.sibling),v=r(T,x.props.children),v.return=f,f=v;break e}}else if(T.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Er&&n0(S)===T.type){n(f,T.sibling),v=r(T,x.props),v.ref=ko(f,T,x),v.return=f,f=v;break e}n(f,T);break}else e(f,T);T=T.sibling}x.type===Hs?(v=hs(x.props.children,f.mode,M,x.key),v.return=f,f=v):(M=_u(x.type,x.key,x.props,null,f.mode,M),M.ref=ko(f,v,x),M.return=f,f=M)}return o(f);case zs:e:{for(T=x.key;v!==null;){if(v.key===T)if(v.tag===4&&v.stateNode.containerInfo===x.containerInfo&&v.stateNode.implementation===x.implementation){n(f,v.sibling),v=r(v,x.children||[]),v.return=f,f=v;break e}else{n(f,v);break}else e(f,v);v=v.sibling}v=nf(x,f.mode,M),v.return=f,f=v}return o(f);case Er:return T=x._init,g(f,v,T(x._payload),M)}if(ta(x))return m(f,v,x,M);if(Io(x))return y(f,v,x,M);Ml(f,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,v!==null&&v.tag===6?(n(f,v.sibling),v=r(v,x),v.return=f,f=v):(n(f,v),v=tf(x,f.mode,M),v.return=f,f=v),o(f)):n(f,v)}return g}var ho=y_(!0),S_=y_(!1),Hu=qr(null),Gu=null,Ks=null,ap=null;function lp(){ap=Ks=Gu=null}function up(t){var e=Hu.current;Lt(Hu),t._currentValue=e}function Ah(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function so(t,e){Gu=t,ap=Ks=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(kn=!0),t.firstContext=null)}function hi(t){var e=t._currentValue;if(ap!==t)if(t={context:t,memoizedValue:e,next:null},Ks===null){if(Gu===null)throw Error(Te(308));Ks=t,Gu.dependencies={lanes:0,firstContext:t}}else Ks=Ks.next=t;return e}var us=null;function cp(t){us===null?us=[t]:us.push(t)}function w_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,cp(e)):(n.next=r.next,r.next=n),e.interleaved=n,cr(t,i)}function cr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Tr=!1;function fp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function E_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function sr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function kr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,vt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,cr(t,n)}return r=i.interleaved,r===null?(e.next=e,cp(i)):(e.next=r.next,r.next=e),i.interleaved=e,cr(t,n)}function hu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Zd(t,n)}}function i0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Vu(t,e,n,i){var r=t.updateQueue;Tr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=t.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=t,y=a;switch(d=e,p=n,y.tag){case 1:if(m=y.payload,typeof m=="function"){h=m.call(p,h,d);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=y.payload,d=typeof m=="function"?m.call(p,h,d):m,d==null)break e;h=Bt({},h,d);break e;case 2:Tr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);_s|=o,t.lanes=o,t.memoizedState=h}}function r0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Te(191,r));r.call(i)}}}var il={},Gi=qr(il),Fa=qr(il),Oa=qr(il);function cs(t){if(t===il)throw Error(Te(174));return t}function hp(t,e){switch(Ct(Oa,e),Ct(Fa,t),Ct(Gi,il),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:oh(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=oh(e,t)}Lt(Gi),Ct(Gi,e)}function po(){Lt(Gi),Lt(Fa),Lt(Oa)}function T_(t){cs(Oa.current);var e=cs(Gi.current),n=oh(e,t.type);e!==n&&(Ct(Fa,t),Ct(Gi,n))}function dp(t){Fa.current===t&&(Lt(Gi),Lt(Fa))}var Ut=qr(0);function Wu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Kc=[];function pp(){for(var t=0;t<Kc.length;t++)Kc[t]._workInProgressVersionPrimary=null;Kc.length=0}var du=dr.ReactCurrentDispatcher,Zc=dr.ReactCurrentBatchConfig,vs=0,kt=null,$t=null,rn=null,Xu=!1,ma=!1,ka=0,vy=0;function mn(){throw Error(Te(321))}function mp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Li(t[n],e[n]))return!1;return!0}function gp(t,e,n,i,r,s){if(vs=s,kt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,du.current=t===null||t.memoizedState===null?yy:Sy,t=n(i,r),ma){s=0;do{if(ma=!1,ka=0,25<=s)throw Error(Te(301));s+=1,rn=$t=null,e.updateQueue=null,du.current=wy,t=n(i,r)}while(ma)}if(du.current=Yu,e=$t!==null&&$t.next!==null,vs=0,rn=$t=kt=null,Xu=!1,e)throw Error(Te(300));return t}function vp(){var t=ka!==0;return ka=0,t}function Oi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?kt.memoizedState=rn=t:rn=rn.next=t,rn}function di(){if($t===null){var t=kt.alternate;t=t!==null?t.memoizedState:null}else t=$t.next;var e=rn===null?kt.memoizedState:rn.next;if(e!==null)rn=e,$t=t;else{if(t===null)throw Error(Te(310));$t=t,t={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},rn===null?kt.memoizedState=rn=t:rn=rn.next=t}return rn}function Ba(t,e){return typeof e=="function"?e(t):e}function Jc(t){var e=di(),n=e.queue;if(n===null)throw Error(Te(311));n.lastRenderedReducer=t;var i=$t,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((vs&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,kt.lanes|=c,_s|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Li(i,e.memoizedState)||(kn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,kt.lanes|=s,_s|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Qc(t){var e=di(),n=e.queue;if(n===null)throw Error(Te(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Li(s,e.memoizedState)||(kn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function A_(){}function b_(t,e){var n=kt,i=di(),r=e(),s=!Li(i.memoizedState,r);if(s&&(i.memoizedState=r,kn=!0),i=i.queue,_p(P_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||rn!==null&&rn.memoizedState.tag&1){if(n.flags|=2048,za(9,C_.bind(null,n,i,r,e),void 0,null),sn===null)throw Error(Te(349));vs&30||R_(n,e,r)}return r}function R_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function C_(t,e,n,i){e.value=n,e.getSnapshot=i,L_(e)&&N_(t)}function P_(t,e,n){return n(function(){L_(e)&&N_(t)})}function L_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Li(t,n)}catch{return!0}}function N_(t){var e=cr(t,1);e!==null&&Pi(e,t,1,-1)}function s0(t){var e=Oi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ba,lastRenderedState:t},e.queue=t,t=t.dispatch=My.bind(null,kt,t),[e.memoizedState,t]}function za(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function I_(){return di().memoizedState}function pu(t,e,n,i){var r=Oi();kt.flags|=t,r.memoizedState=za(1|e,n,void 0,i===void 0?null:i)}function mc(t,e,n,i){var r=di();i=i===void 0?null:i;var s=void 0;if($t!==null){var o=$t.memoizedState;if(s=o.destroy,i!==null&&mp(i,o.deps)){r.memoizedState=za(e,n,s,i);return}}kt.flags|=t,r.memoizedState=za(1|e,n,s,i)}function o0(t,e){return pu(8390656,8,t,e)}function _p(t,e){return mc(2048,8,t,e)}function D_(t,e){return mc(4,2,t,e)}function U_(t,e){return mc(4,4,t,e)}function F_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function O_(t,e,n){return n=n!=null?n.concat([t]):null,mc(4,4,F_.bind(null,e,t),n)}function xp(){}function k_(t,e){var n=di();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&mp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function B_(t,e){var n=di();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&mp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function z_(t,e,n){return vs&21?(Li(n,e)||(n=Xv(),kt.lanes|=n,_s|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,kn=!0),t.memoizedState=n)}function _y(t,e){var n=wt;wt=n!==0&&4>n?n:4,t(!0);var i=Zc.transition;Zc.transition={};try{t(!1),e()}finally{wt=n,Zc.transition=i}}function H_(){return di().memoizedState}function xy(t,e,n){var i=zr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},G_(t))V_(e,n);else if(n=w_(t,e,n,i),n!==null){var r=Cn();Pi(n,t,i,r),W_(n,e,i)}}function My(t,e,n){var i=zr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(G_(t))V_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Li(a,o)){var l=e.interleaved;l===null?(r.next=r,cp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=w_(t,e,r,i),n!==null&&(r=Cn(),Pi(n,t,i,r),W_(n,e,i))}}function G_(t){var e=t.alternate;return t===kt||e!==null&&e===kt}function V_(t,e){ma=Xu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function W_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Zd(t,n)}}var Yu={readContext:hi,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},yy={readContext:hi,useCallback:function(t,e){return Oi().memoizedState=[t,e===void 0?null:e],t},useContext:hi,useEffect:o0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,pu(4194308,4,F_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return pu(4194308,4,t,e)},useInsertionEffect:function(t,e){return pu(4,2,t,e)},useMemo:function(t,e){var n=Oi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Oi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=xy.bind(null,kt,t),[i.memoizedState,t]},useRef:function(t){var e=Oi();return t={current:t},e.memoizedState=t},useState:s0,useDebugValue:xp,useDeferredValue:function(t){return Oi().memoizedState=t},useTransition:function(){var t=s0(!1),e=t[0];return t=_y.bind(null,t[1]),Oi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=kt,r=Oi();if(It){if(n===void 0)throw Error(Te(407));n=n()}else{if(n=e(),sn===null)throw Error(Te(349));vs&30||R_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,o0(P_.bind(null,i,s,t),[t]),i.flags|=2048,za(9,C_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Oi(),e=sn.identifierPrefix;if(It){var n=ir,i=nr;n=(i&~(1<<32-Ci(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ka++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=vy++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Sy={readContext:hi,useCallback:k_,useContext:hi,useEffect:_p,useImperativeHandle:O_,useInsertionEffect:D_,useLayoutEffect:U_,useMemo:B_,useReducer:Jc,useRef:I_,useState:function(){return Jc(Ba)},useDebugValue:xp,useDeferredValue:function(t){var e=di();return z_(e,$t.memoizedState,t)},useTransition:function(){var t=Jc(Ba)[0],e=di().memoizedState;return[t,e]},useMutableSource:A_,useSyncExternalStore:b_,useId:H_,unstable_isNewReconciler:!1},wy={readContext:hi,useCallback:k_,useContext:hi,useEffect:_p,useImperativeHandle:O_,useInsertionEffect:D_,useLayoutEffect:U_,useMemo:B_,useReducer:Qc,useRef:I_,useState:function(){return Qc(Ba)},useDebugValue:xp,useDeferredValue:function(t){var e=di();return $t===null?e.memoizedState=t:z_(e,$t.memoizedState,t)},useTransition:function(){var t=Qc(Ba)[0],e=di().memoizedState;return[t,e]},useMutableSource:A_,useSyncExternalStore:b_,useId:H_,unstable_isNewReconciler:!1};function Si(t,e){if(t&&t.defaultProps){e=Bt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function bh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Bt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var gc={isMounted:function(t){return(t=t._reactInternals)?ws(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Cn(),r=zr(t),s=sr(i,r);s.payload=e,n!=null&&(s.callback=n),e=kr(t,s,r),e!==null&&(Pi(e,t,r,i),hu(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Cn(),r=zr(t),s=sr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=kr(t,s,r),e!==null&&(Pi(e,t,r,i),hu(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Cn(),i=zr(t),r=sr(n,i);r.tag=2,e!=null&&(r.callback=e),e=kr(t,r,i),e!==null&&(Pi(e,t,i,n),hu(e,t,i))}};function a0(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Na(n,i)||!Na(r,s):!0}function X_(t,e,n){var i=!1,r=Vr,s=e.contextType;return typeof s=="object"&&s!==null?s=hi(s):(r=Gn(e)?ms:Sn.current,i=e.contextTypes,s=(i=i!=null)?co(t,r):Vr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=gc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function l0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&gc.enqueueReplaceState(e,e.state,null)}function Rh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},fp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=hi(s):(s=Gn(e)?ms:Sn.current,r.context=co(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(bh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&gc.enqueueReplaceState(r,r.state,null),Vu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function mo(t,e){try{var n="",i=e;do n+=J1(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function jc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Ch(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Ey=typeof WeakMap=="function"?WeakMap:Map;function Y_(t,e,n){n=sr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){$u||($u=!0,Bh=i),Ch(t,e)},n}function q_(t,e,n){n=sr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Ch(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Ch(t,e),typeof i!="function"&&(Br===null?Br=new Set([this]):Br.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function u0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Ey;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=ky.bind(null,t,e,n),e.then(t,t))}function c0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function f0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=sr(-1,1),e.tag=2,kr(n,e,1))),n.lanes|=1),t)}var Ty=dr.ReactCurrentOwner,kn=!1;function Rn(t,e,n,i){e.child=t===null?S_(e,null,n,i):ho(e,t.child,n,i)}function h0(t,e,n,i,r){n=n.render;var s=e.ref;return so(e,r),i=gp(t,e,n,i,s,r),n=vp(),t!==null&&!kn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,fr(t,e,r)):(It&&n&&rp(e),e.flags|=1,Rn(t,e,i,r),e.child)}function d0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!bp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,$_(t,e,s,i,r)):(t=_u(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Na,n(o,i)&&t.ref===e.ref)return fr(t,e,r)}return e.flags|=1,t=Hr(s,i),t.ref=e.ref,t.return=e,e.child=t}function $_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Na(s,i)&&t.ref===e.ref)if(kn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(kn=!0);else return e.lanes=t.lanes,fr(t,e,r)}return Ph(t,e,n,i,r)}function K_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ct(Js,Kn),Kn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Ct(Js,Kn),Kn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Ct(Js,Kn),Kn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Ct(Js,Kn),Kn|=i;return Rn(t,e,r,n),e.child}function Z_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Ph(t,e,n,i,r){var s=Gn(n)?ms:Sn.current;return s=co(e,s),so(e,r),n=gp(t,e,n,i,s,r),i=vp(),t!==null&&!kn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,fr(t,e,r)):(It&&i&&rp(e),e.flags|=1,Rn(t,e,n,r),e.child)}function p0(t,e,n,i,r){if(Gn(n)){var s=!0;ku(e)}else s=!1;if(so(e,r),e.stateNode===null)mu(t,e),X_(e,n,i),Rh(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=hi(u):(u=Gn(n)?ms:Sn.current,u=co(e,u));var c=n.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&l0(e,o,i,u),Tr=!1;var d=e.memoizedState;o.state=d,Vu(e,i,o,r),l=e.memoizedState,a!==i||d!==l||Hn.current||Tr?(typeof c=="function"&&(bh(e,n,c,i),l=e.memoizedState),(a=Tr||a0(e,n,a,i,d,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,E_(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:Si(e.type,a),o.props=u,h=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=hi(l):(l=Gn(n)?ms:Sn.current,l=co(e,l));var p=n.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||d!==l)&&l0(e,o,i,l),Tr=!1,d=e.memoizedState,o.state=d,Vu(e,i,o,r);var m=e.memoizedState;a!==h||d!==m||Hn.current||Tr?(typeof p=="function"&&(bh(e,n,p,i),m=e.memoizedState),(u=Tr||a0(e,n,u,i,d,m,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return Lh(t,e,n,i,s,r)}function Lh(t,e,n,i,r,s){Z_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&jm(e,n,!1),fr(t,e,s);i=e.stateNode,Ty.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=ho(e,t.child,null,s),e.child=ho(e,null,a,s)):Rn(t,e,a,s),e.memoizedState=i.state,r&&jm(e,n,!0),e.child}function J_(t){var e=t.stateNode;e.pendingContext?Qm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Qm(t,e.context,!1),hp(t,e.containerInfo)}function m0(t,e,n,i,r){return fo(),op(r),e.flags|=256,Rn(t,e,n,i),e.child}var Nh={dehydrated:null,treeContext:null,retryLane:0};function Ih(t){return{baseLanes:t,cachePool:null,transitions:null}}function Q_(t,e,n){var i=e.pendingProps,r=Ut.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Ct(Ut,r&1),t===null)return Th(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=xc(o,i,0,null),t=hs(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Ih(n),e.memoizedState=Nh,t):Mp(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return Ay(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Hr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Hr(a,s):(s=hs(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Ih(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Nh,i}return s=t.child,t=s.sibling,i=Hr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Mp(t,e){return e=xc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function yl(t,e,n,i){return i!==null&&op(i),ho(e,t.child,null,n),t=Mp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Ay(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=jc(Error(Te(422))),yl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=xc({mode:"visible",children:i.children},r,0,null),s=hs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ho(e,t.child,null,o),e.child.memoizedState=Ih(o),e.memoizedState=Nh,s);if(!(e.mode&1))return yl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Te(419)),i=jc(s,i,void 0),yl(t,e,o,i)}if(a=(o&t.childLanes)!==0,kn||a){if(i=sn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,cr(t,r),Pi(i,t,r,-1))}return Ap(),i=jc(Error(Te(421))),yl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=By.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ei=Or(r.nextSibling),ti=e,It=!0,Ei=null,t!==null&&(li[ui++]=nr,li[ui++]=ir,li[ui++]=gs,nr=t.id,ir=t.overflow,gs=e),e=Mp(e,i.children),e.flags|=4096,e)}function g0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Ah(t.return,e,n)}function ef(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function j_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Rn(t,e,i.children,n),i=Ut.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&g0(t,n,e);else if(t.tag===19)g0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Ct(Ut,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Wu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),ef(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Wu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}ef(e,!0,n,null,s);break;case"together":ef(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function mu(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function fr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),_s|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Te(153));if(e.child!==null){for(t=e.child,n=Hr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Hr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function by(t,e,n){switch(e.tag){case 3:J_(e),fo();break;case 5:T_(e);break;case 1:Gn(e.type)&&ku(e);break;case 4:hp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ct(Hu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ct(Ut,Ut.current&1),e.flags|=128,null):n&e.child.childLanes?Q_(t,e,n):(Ct(Ut,Ut.current&1),t=fr(t,e,n),t!==null?t.sibling:null);Ct(Ut,Ut.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return j_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ct(Ut,Ut.current),i)break;return null;case 22:case 23:return e.lanes=0,K_(t,e,n)}return fr(t,e,n)}var ex,Dh,tx,nx;ex=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Dh=function(){};tx=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,cs(Gi.current);var s=null;switch(n){case"input":r=nh(t,r),i=nh(t,i),s=[];break;case"select":r=Bt({},r,{value:void 0}),i=Bt({},i,{value:void 0}),s=[];break;case"textarea":r=sh(t,r),i=sh(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Fu)}ah(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ta.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ta.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Pt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};nx=function(t,e,n,i){n!==i&&(e.flags|=4)};function Bo(t,e){if(!It)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function gn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Ry(t,e,n){var i=e.pendingProps;switch(sp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(e),null;case 1:return Gn(e.type)&&Ou(),gn(e),null;case 3:return i=e.stateNode,po(),Lt(Hn),Lt(Sn),pp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(xl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ei!==null&&(Gh(Ei),Ei=null))),Dh(t,e),gn(e),null;case 5:dp(e);var r=cs(Oa.current);if(n=e.type,t!==null&&e.stateNode!=null)tx(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Te(166));return gn(e),null}if(t=cs(Gi.current),xl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Bi]=e,i[Ua]=s,t=(e.mode&1)!==0,n){case"dialog":Pt("cancel",i),Pt("close",i);break;case"iframe":case"object":case"embed":Pt("load",i);break;case"video":case"audio":for(r=0;r<ia.length;r++)Pt(ia[r],i);break;case"source":Pt("error",i);break;case"img":case"image":case"link":Pt("error",i),Pt("load",i);break;case"details":Pt("toggle",i);break;case"input":Tm(i,s),Pt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Pt("invalid",i);break;case"textarea":bm(i,s),Pt("invalid",i)}ah(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&_l(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&_l(i.textContent,a,t),r=["children",""+a]):Ta.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Pt("scroll",i)}switch(n){case"input":cl(i),Am(i,s,!0);break;case"textarea":cl(i),Rm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Fu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Pv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Bi]=e,t[Ua]=i,ex(t,e,!1,!1),e.stateNode=t;e:{switch(o=lh(n,i),n){case"dialog":Pt("cancel",t),Pt("close",t),r=i;break;case"iframe":case"object":case"embed":Pt("load",t),r=i;break;case"video":case"audio":for(r=0;r<ia.length;r++)Pt(ia[r],t);r=i;break;case"source":Pt("error",t),r=i;break;case"img":case"image":case"link":Pt("error",t),Pt("load",t),r=i;break;case"details":Pt("toggle",t),r=i;break;case"input":Tm(t,i),r=nh(t,i),Pt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Bt({},i,{value:void 0}),Pt("invalid",t);break;case"textarea":bm(t,i),r=sh(t,i),Pt("invalid",t);break;default:r=i}ah(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Iv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Lv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Aa(t,l):typeof l=="number"&&Aa(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ta.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Pt("scroll",t):l!=null&&Wd(t,s,l,o))}switch(n){case"input":cl(t),Am(t,i,!1);break;case"textarea":cl(t),Rm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Gr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?to(t,!!i.multiple,s,!1):i.defaultValue!=null&&to(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Fu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return gn(e),null;case 6:if(t&&e.stateNode!=null)nx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Te(166));if(n=cs(Oa.current),cs(Gi.current),xl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Bi]=e,(s=i.nodeValue!==n)&&(t=ti,t!==null))switch(t.tag){case 3:_l(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&_l(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Bi]=e,e.stateNode=i}return gn(e),null;case 13:if(Lt(Ut),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(It&&ei!==null&&e.mode&1&&!(e.flags&128))M_(),fo(),e.flags|=98560,s=!1;else if(s=xl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Te(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Te(317));s[Bi]=e}else fo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;gn(e),s=!1}else Ei!==null&&(Gh(Ei),Ei=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ut.current&1?Kt===0&&(Kt=3):Ap())),e.updateQueue!==null&&(e.flags|=4),gn(e),null);case 4:return po(),Dh(t,e),t===null&&Ia(e.stateNode.containerInfo),gn(e),null;case 10:return up(e.type._context),gn(e),null;case 17:return Gn(e.type)&&Ou(),gn(e),null;case 19:if(Lt(Ut),s=e.memoizedState,s===null)return gn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Bo(s,!1);else{if(Kt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Wu(t),o!==null){for(e.flags|=128,Bo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Ct(Ut,Ut.current&1|2),e.child}t=t.sibling}s.tail!==null&&Gt()>go&&(e.flags|=128,i=!0,Bo(s,!1),e.lanes=4194304)}else{if(!i)if(t=Wu(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Bo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!It)return gn(e),null}else 2*Gt()-s.renderingStartTime>go&&n!==1073741824&&(e.flags|=128,i=!0,Bo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Gt(),e.sibling=null,n=Ut.current,Ct(Ut,i?n&1|2:n&1),e):(gn(e),null);case 22:case 23:return Tp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Kn&1073741824&&(gn(e),e.subtreeFlags&6&&(e.flags|=8192)):gn(e),null;case 24:return null;case 25:return null}throw Error(Te(156,e.tag))}function Cy(t,e){switch(sp(e),e.tag){case 1:return Gn(e.type)&&Ou(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return po(),Lt(Hn),Lt(Sn),pp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return dp(e),null;case 13:if(Lt(Ut),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Te(340));fo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Lt(Ut),null;case 4:return po(),null;case 10:return up(e.type._context),null;case 22:case 23:return Tp(),null;case 24:return null;default:return null}}var Sl=!1,Mn=!1,Py=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function Zs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){zt(t,e,i)}else n.current=null}function Uh(t,e,n){try{n()}catch(i){zt(t,e,i)}}var v0=!1;function Ly(t,e){if(_h=Iu,t=a_(),ip(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=t,d=null;t:for(;;){for(var p;h!==n||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===t)break t;if(d===n&&++u===r&&(a=o),d===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(xh={focusedElem:t,selectionRange:n},Iu=!1,Ve=e;Ve!==null;)if(e=Ve,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ve=t;else for(;Ve!==null;){e=Ve;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var y=m.memoizedProps,g=m.memoizedState,f=e.stateNode,v=f.getSnapshotBeforeUpdate(e.elementType===e.type?y:Si(e.type,y),g);f.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Te(163))}}catch(M){zt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Ve=t;break}Ve=e.return}return m=v0,v0=!1,m}function ga(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Uh(e,n,s)}r=r.next}while(r!==i)}}function vc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Fh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function ix(t){var e=t.alternate;e!==null&&(t.alternate=null,ix(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Bi],delete e[Ua],delete e[Sh],delete e[dy],delete e[py])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function rx(t){return t.tag===5||t.tag===3||t.tag===4}function _0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||rx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Oh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Fu));else if(i!==4&&(t=t.child,t!==null))for(Oh(t,e,n),t=t.sibling;t!==null;)Oh(t,e,n),t=t.sibling}function kh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(kh(t,e,n),t=t.sibling;t!==null;)kh(t,e,n),t=t.sibling}var an=null,wi=!1;function gr(t,e,n){for(n=n.child;n!==null;)sx(t,e,n),n=n.sibling}function sx(t,e,n){if(Hi&&typeof Hi.onCommitFiberUnmount=="function")try{Hi.onCommitFiberUnmount(uc,n)}catch{}switch(n.tag){case 5:Mn||Zs(n,e);case 6:var i=an,r=wi;an=null,gr(t,e,n),an=i,wi=r,an!==null&&(wi?(t=an,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):an.removeChild(n.stateNode));break;case 18:an!==null&&(wi?(t=an,n=n.stateNode,t.nodeType===8?qc(t.parentNode,n):t.nodeType===1&&qc(t,n),Pa(t)):qc(an,n.stateNode));break;case 4:i=an,r=wi,an=n.stateNode.containerInfo,wi=!0,gr(t,e,n),an=i,wi=r;break;case 0:case 11:case 14:case 15:if(!Mn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Uh(n,e,o),r=r.next}while(r!==i)}gr(t,e,n);break;case 1:if(!Mn&&(Zs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){zt(n,e,a)}gr(t,e,n);break;case 21:gr(t,e,n);break;case 22:n.mode&1?(Mn=(i=Mn)||n.memoizedState!==null,gr(t,e,n),Mn=i):gr(t,e,n);break;default:gr(t,e,n)}}function x0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Py),e.forEach(function(i){var r=zy.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function vi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:an=a.stateNode,wi=!1;break e;case 3:an=a.stateNode.containerInfo,wi=!0;break e;case 4:an=a.stateNode.containerInfo,wi=!0;break e}a=a.return}if(an===null)throw Error(Te(160));sx(s,o,r),an=null,wi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){zt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)ox(e,t),e=e.sibling}function ox(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(vi(e,t),Di(t),i&4){try{ga(3,t,t.return),vc(3,t)}catch(y){zt(t,t.return,y)}try{ga(5,t,t.return)}catch(y){zt(t,t.return,y)}}break;case 1:vi(e,t),Di(t),i&512&&n!==null&&Zs(n,n.return);break;case 5:if(vi(e,t),Di(t),i&512&&n!==null&&Zs(n,n.return),t.flags&32){var r=t.stateNode;try{Aa(r,"")}catch(y){zt(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Rv(r,s),lh(a,o);var u=lh(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?Iv(r,h):c==="dangerouslySetInnerHTML"?Lv(r,h):c==="children"?Aa(r,h):Wd(r,c,h,u)}switch(a){case"input":ih(r,s);break;case"textarea":Cv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?to(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?to(r,!!s.multiple,s.defaultValue,!0):to(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ua]=s}catch(y){zt(t,t.return,y)}}break;case 6:if(vi(e,t),Di(t),i&4){if(t.stateNode===null)throw Error(Te(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){zt(t,t.return,y)}}break;case 3:if(vi(e,t),Di(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Pa(e.containerInfo)}catch(y){zt(t,t.return,y)}break;case 4:vi(e,t),Di(t);break;case 13:vi(e,t),Di(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(wp=Gt())),i&4&&x0(t);break;case 22:if(c=n!==null&&n.memoizedState!==null,t.mode&1?(Mn=(u=Mn)||c,vi(e,t),Mn=u):vi(e,t),Di(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!c&&t.mode&1)for(Ve=t,c=t.child;c!==null;){for(h=Ve=c;Ve!==null;){switch(d=Ve,p=d.child,d.tag){case 0:case 11:case 14:case 15:ga(4,d,d.return);break;case 1:Zs(d,d.return);var m=d.stateNode;if(typeof m.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(y){zt(i,n,y)}}break;case 5:Zs(d,d.return);break;case 22:if(d.memoizedState!==null){y0(h);continue}}p!==null?(p.return=d,Ve=p):y0(h)}c=c.sibling}e:for(c=null,h=t;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Nv("display",o))}catch(y){zt(t,t.return,y)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(y){zt(t,t.return,y)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:vi(e,t),Di(t),i&4&&x0(t);break;case 21:break;default:vi(e,t),Di(t)}}function Di(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(rx(n)){var i=n;break e}n=n.return}throw Error(Te(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Aa(r,""),i.flags&=-33);var s=_0(t);kh(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=_0(t);Oh(t,a,o);break;default:throw Error(Te(161))}}catch(l){zt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Ny(t,e,n){Ve=t,ax(t)}function ax(t,e,n){for(var i=(t.mode&1)!==0;Ve!==null;){var r=Ve,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Sl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Mn;a=Sl;var u=Mn;if(Sl=o,(Mn=l)&&!u)for(Ve=r;Ve!==null;)o=Ve,l=o.child,o.tag===22&&o.memoizedState!==null?S0(r):l!==null?(l.return=o,Ve=l):S0(r);for(;s!==null;)Ve=s,ax(s),s=s.sibling;Ve=r,Sl=a,Mn=u}M0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ve=s):M0(t)}}function M0(t){for(;Ve!==null;){var e=Ve;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Mn||vc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Mn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Si(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&r0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}r0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&Pa(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Te(163))}Mn||e.flags&512&&Fh(e)}catch(d){zt(e,e.return,d)}}if(e===t){Ve=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ve=n;break}Ve=e.return}}function y0(t){for(;Ve!==null;){var e=Ve;if(e===t){Ve=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ve=n;break}Ve=e.return}}function S0(t){for(;Ve!==null;){var e=Ve;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{vc(4,e)}catch(l){zt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){zt(e,r,l)}}var s=e.return;try{Fh(e)}catch(l){zt(e,s,l)}break;case 5:var o=e.return;try{Fh(e)}catch(l){zt(e,o,l)}}}catch(l){zt(e,e.return,l)}if(e===t){Ve=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ve=a;break}Ve=e.return}}var Iy=Math.ceil,qu=dr.ReactCurrentDispatcher,yp=dr.ReactCurrentOwner,fi=dr.ReactCurrentBatchConfig,vt=0,sn=null,qt=null,cn=0,Kn=0,Js=qr(0),Kt=0,Ha=null,_s=0,_c=0,Sp=0,va=null,On=null,wp=0,go=1/0,er=null,$u=!1,Bh=null,Br=null,wl=!1,Lr=null,Ku=0,_a=0,zh=null,gu=-1,vu=0;function Cn(){return vt&6?Gt():gu!==-1?gu:gu=Gt()}function zr(t){return t.mode&1?vt&2&&cn!==0?cn&-cn:gy.transition!==null?(vu===0&&(vu=Xv()),vu):(t=wt,t!==0||(t=window.event,t=t===void 0?16:Qv(t.type)),t):1}function Pi(t,e,n,i){if(50<_a)throw _a=0,zh=null,Error(Te(185));el(t,n,i),(!(vt&2)||t!==sn)&&(t===sn&&(!(vt&2)&&(_c|=n),Kt===4&&Rr(t,cn)),Vn(t,i),n===1&&vt===0&&!(e.mode&1)&&(go=Gt()+500,pc&&$r()))}function Vn(t,e){var n=t.callbackNode;gM(t,e);var i=Nu(t,t===sn?cn:0);if(i===0)n!==null&&Lm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Lm(n),e===1)t.tag===0?my(w0.bind(null,t)):v_(w0.bind(null,t)),fy(function(){!(vt&6)&&$r()}),n=null;else{switch(Yv(i)){case 1:n=Kd;break;case 4:n=Vv;break;case 16:n=Lu;break;case 536870912:n=Wv;break;default:n=Lu}n=mx(n,lx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function lx(t,e){if(gu=-1,vu=0,vt&6)throw Error(Te(327));var n=t.callbackNode;if(oo()&&t.callbackNode!==n)return null;var i=Nu(t,t===sn?cn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Zu(t,i);else{e=i;var r=vt;vt|=2;var s=cx();(sn!==t||cn!==e)&&(er=null,go=Gt()+500,fs(t,e));do try{Fy();break}catch(a){ux(t,a)}while(!0);lp(),qu.current=s,vt=r,qt!==null?e=0:(sn=null,cn=0,e=Kt)}if(e!==0){if(e===2&&(r=dh(t),r!==0&&(i=r,e=Hh(t,r))),e===1)throw n=Ha,fs(t,0),Rr(t,i),Vn(t,Gt()),n;if(e===6)Rr(t,i);else{if(r=t.current.alternate,!(i&30)&&!Dy(r)&&(e=Zu(t,i),e===2&&(s=dh(t),s!==0&&(i=s,e=Hh(t,s))),e===1))throw n=Ha,fs(t,0),Rr(t,i),Vn(t,Gt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Te(345));case 2:as(t,On,er);break;case 3:if(Rr(t,i),(i&130023424)===i&&(e=wp+500-Gt(),10<e)){if(Nu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Cn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=yh(as.bind(null,t,On,er),e);break}as(t,On,er);break;case 4:if(Rr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Ci(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Gt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Iy(i/1960))-i,10<i){t.timeoutHandle=yh(as.bind(null,t,On,er),i);break}as(t,On,er);break;case 5:as(t,On,er);break;default:throw Error(Te(329))}}}return Vn(t,Gt()),t.callbackNode===n?lx.bind(null,t):null}function Hh(t,e){var n=va;return t.current.memoizedState.isDehydrated&&(fs(t,e).flags|=256),t=Zu(t,e),t!==2&&(e=On,On=n,e!==null&&Gh(e)),t}function Gh(t){On===null?On=t:On.push.apply(On,t)}function Dy(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Li(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Rr(t,e){for(e&=~Sp,e&=~_c,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ci(e),i=1<<n;t[n]=-1,e&=~i}}function w0(t){if(vt&6)throw Error(Te(327));oo();var e=Nu(t,0);if(!(e&1))return Vn(t,Gt()),null;var n=Zu(t,e);if(t.tag!==0&&n===2){var i=dh(t);i!==0&&(e=i,n=Hh(t,i))}if(n===1)throw n=Ha,fs(t,0),Rr(t,e),Vn(t,Gt()),n;if(n===6)throw Error(Te(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,as(t,On,er),Vn(t,Gt()),null}function Ep(t,e){var n=vt;vt|=1;try{return t(e)}finally{vt=n,vt===0&&(go=Gt()+500,pc&&$r())}}function xs(t){Lr!==null&&Lr.tag===0&&!(vt&6)&&oo();var e=vt;vt|=1;var n=fi.transition,i=wt;try{if(fi.transition=null,wt=1,t)return t()}finally{wt=i,fi.transition=n,vt=e,!(vt&6)&&$r()}}function Tp(){Kn=Js.current,Lt(Js)}function fs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,cy(n)),qt!==null)for(n=qt.return;n!==null;){var i=n;switch(sp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ou();break;case 3:po(),Lt(Hn),Lt(Sn),pp();break;case 5:dp(i);break;case 4:po();break;case 13:Lt(Ut);break;case 19:Lt(Ut);break;case 10:up(i.type._context);break;case 22:case 23:Tp()}n=n.return}if(sn=t,qt=t=Hr(t.current,null),cn=Kn=e,Kt=0,Ha=null,Sp=_c=_s=0,On=va=null,us!==null){for(e=0;e<us.length;e++)if(n=us[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}us=null}return t}function ux(t,e){do{var n=qt;try{if(lp(),du.current=Yu,Xu){for(var i=kt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Xu=!1}if(vs=0,rn=$t=kt=null,ma=!1,ka=0,yp.current=null,n===null||n.return===null){Kt=1,Ha=e,qt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=cn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=c0(o);if(p!==null){p.flags&=-257,f0(p,o,a,s,e),p.mode&1&&u0(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var y=new Set;y.add(l),e.updateQueue=y}else m.add(l);break e}else{if(!(e&1)){u0(s,u,e),Ap();break e}l=Error(Te(426))}}else if(It&&a.mode&1){var g=c0(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),f0(g,o,a,s,e),op(mo(l,a));break e}}s=l=mo(l,a),Kt!==4&&(Kt=2),va===null?va=[s]:va.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=Y_(s,l,e);i0(s,f);break e;case 1:a=l;var v=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Br===null||!Br.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=q_(s,a,e);i0(s,M);break e}}s=s.return}while(s!==null)}hx(n)}catch(S){e=S,qt===n&&n!==null&&(qt=n=n.return);continue}break}while(!0)}function cx(){var t=qu.current;return qu.current=Yu,t===null?Yu:t}function Ap(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),sn===null||!(_s&268435455)&&!(_c&268435455)||Rr(sn,cn)}function Zu(t,e){var n=vt;vt|=2;var i=cx();(sn!==t||cn!==e)&&(er=null,fs(t,e));do try{Uy();break}catch(r){ux(t,r)}while(!0);if(lp(),vt=n,qu.current=i,qt!==null)throw Error(Te(261));return sn=null,cn=0,Kt}function Uy(){for(;qt!==null;)fx(qt)}function Fy(){for(;qt!==null&&!aM();)fx(qt)}function fx(t){var e=px(t.alternate,t,Kn);t.memoizedProps=t.pendingProps,e===null?hx(t):qt=e,yp.current=null}function hx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=Cy(n,e),n!==null){n.flags&=32767,qt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Kt=6,qt=null;return}}else if(n=Ry(n,e,Kn),n!==null){qt=n;return}if(e=e.sibling,e!==null){qt=e;return}qt=e=t}while(e!==null);Kt===0&&(Kt=5)}function as(t,e,n){var i=wt,r=fi.transition;try{fi.transition=null,wt=1,Oy(t,e,n,i)}finally{fi.transition=r,wt=i}return null}function Oy(t,e,n,i){do oo();while(Lr!==null);if(vt&6)throw Error(Te(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Te(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(vM(t,s),t===sn&&(qt=sn=null,cn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||wl||(wl=!0,mx(Lu,function(){return oo(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=fi.transition,fi.transition=null;var o=wt;wt=1;var a=vt;vt|=4,yp.current=null,Ly(t,n),ox(n,t),iy(xh),Iu=!!_h,xh=_h=null,t.current=n,Ny(n),lM(),vt=a,wt=o,fi.transition=s}else t.current=n;if(wl&&(wl=!1,Lr=t,Ku=r),s=t.pendingLanes,s===0&&(Br=null),fM(n.stateNode),Vn(t,Gt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if($u)throw $u=!1,t=Bh,Bh=null,t;return Ku&1&&t.tag!==0&&oo(),s=t.pendingLanes,s&1?t===zh?_a++:(_a=0,zh=t):_a=0,$r(),null}function oo(){if(Lr!==null){var t=Yv(Ku),e=fi.transition,n=wt;try{if(fi.transition=null,wt=16>t?16:t,Lr===null)var i=!1;else{if(t=Lr,Lr=null,Ku=0,vt&6)throw Error(Te(331));var r=vt;for(vt|=4,Ve=t.current;Ve!==null;){var s=Ve,o=s.child;if(Ve.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Ve=u;Ve!==null;){var c=Ve;switch(c.tag){case 0:case 11:case 15:ga(8,c,s)}var h=c.child;if(h!==null)h.return=c,Ve=h;else for(;Ve!==null;){c=Ve;var d=c.sibling,p=c.return;if(ix(c),c===u){Ve=null;break}if(d!==null){d.return=p,Ve=d;break}Ve=p}}}var m=s.alternate;if(m!==null){var y=m.child;if(y!==null){m.child=null;do{var g=y.sibling;y.sibling=null,y=g}while(y!==null)}}Ve=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ve=o;else e:for(;Ve!==null;){if(s=Ve,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ga(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Ve=f;break e}Ve=s.return}}var v=t.current;for(Ve=v;Ve!==null;){o=Ve;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Ve=x;else e:for(o=v;Ve!==null;){if(a=Ve,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:vc(9,a)}}catch(S){zt(a,a.return,S)}if(a===o){Ve=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Ve=M;break e}Ve=a.return}}if(vt=r,$r(),Hi&&typeof Hi.onPostCommitFiberRoot=="function")try{Hi.onPostCommitFiberRoot(uc,t)}catch{}i=!0}return i}finally{wt=n,fi.transition=e}}return!1}function E0(t,e,n){e=mo(n,e),e=Y_(t,e,1),t=kr(t,e,1),e=Cn(),t!==null&&(el(t,1,e),Vn(t,e))}function zt(t,e,n){if(t.tag===3)E0(t,t,n);else for(;e!==null;){if(e.tag===3){E0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Br===null||!Br.has(i))){t=mo(n,t),t=q_(e,t,1),e=kr(e,t,1),t=Cn(),e!==null&&(el(e,1,t),Vn(e,t));break}}e=e.return}}function ky(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Cn(),t.pingedLanes|=t.suspendedLanes&n,sn===t&&(cn&n)===n&&(Kt===4||Kt===3&&(cn&130023424)===cn&&500>Gt()-wp?fs(t,0):Sp|=n),Vn(t,e)}function dx(t,e){e===0&&(t.mode&1?(e=dl,dl<<=1,!(dl&130023424)&&(dl=4194304)):e=1);var n=Cn();t=cr(t,e),t!==null&&(el(t,e,n),Vn(t,n))}function By(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),dx(t,n)}function zy(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Te(314))}i!==null&&i.delete(e),dx(t,n)}var px;px=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Hn.current)kn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return kn=!1,by(t,e,n);kn=!!(t.flags&131072)}else kn=!1,It&&e.flags&1048576&&__(e,zu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;mu(t,e),t=e.pendingProps;var r=co(e,Sn.current);so(e,n),r=gp(null,e,i,t,r,n);var s=vp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Gn(i)?(s=!0,ku(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,fp(e),r.updater=gc,e.stateNode=r,r._reactInternals=e,Rh(e,i,t,n),e=Lh(null,e,i,!0,s,n)):(e.tag=0,It&&s&&rp(e),Rn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(mu(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Gy(i),t=Si(i,t),r){case 0:e=Ph(null,e,i,t,n);break e;case 1:e=p0(null,e,i,t,n);break e;case 11:e=h0(null,e,i,t,n);break e;case 14:e=d0(null,e,i,Si(i.type,t),n);break e}throw Error(Te(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Si(i,r),Ph(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Si(i,r),p0(t,e,i,r,n);case 3:e:{if(J_(e),t===null)throw Error(Te(387));i=e.pendingProps,s=e.memoizedState,r=s.element,E_(t,e),Vu(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=mo(Error(Te(423)),e),e=m0(t,e,i,n,r);break e}else if(i!==r){r=mo(Error(Te(424)),e),e=m0(t,e,i,n,r);break e}else for(ei=Or(e.stateNode.containerInfo.firstChild),ti=e,It=!0,Ei=null,n=S_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(fo(),i===r){e=fr(t,e,n);break e}Rn(t,e,i,n)}e=e.child}return e;case 5:return T_(e),t===null&&Th(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Mh(i,r)?o=null:s!==null&&Mh(i,s)&&(e.flags|=32),Z_(t,e),Rn(t,e,o,n),e.child;case 6:return t===null&&Th(e),null;case 13:return Q_(t,e,n);case 4:return hp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ho(e,null,i,n):Rn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Si(i,r),h0(t,e,i,r,n);case 7:return Rn(t,e,e.pendingProps,n),e.child;case 8:return Rn(t,e,e.pendingProps.children,n),e.child;case 12:return Rn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Ct(Hu,i._currentValue),i._currentValue=o,s!==null)if(Li(s.value,o)){if(s.children===r.children&&!Hn.current){e=fr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=sr(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Ah(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Te(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Ah(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Rn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,so(e,n),r=hi(r),i=i(r),e.flags|=1,Rn(t,e,i,n),e.child;case 14:return i=e.type,r=Si(i,e.pendingProps),r=Si(i.type,r),d0(t,e,i,r,n);case 15:return $_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Si(i,r),mu(t,e),e.tag=1,Gn(i)?(t=!0,ku(e)):t=!1,so(e,n),X_(e,i,r),Rh(e,i,r,n),Lh(null,e,i,!0,t,n);case 19:return j_(t,e,n);case 22:return K_(t,e,n)}throw Error(Te(156,e.tag))};function mx(t,e){return Gv(t,e)}function Hy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ci(t,e,n,i){return new Hy(t,e,n,i)}function bp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Gy(t){if(typeof t=="function")return bp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Yd)return 11;if(t===qd)return 14}return 2}function Hr(t,e){var n=t.alternate;return n===null?(n=ci(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function _u(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")bp(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Hs:return hs(n.children,r,s,e);case Xd:o=8,r|=8;break;case Qf:return t=ci(12,n,e,r|2),t.elementType=Qf,t.lanes=s,t;case jf:return t=ci(13,n,e,r),t.elementType=jf,t.lanes=s,t;case eh:return t=ci(19,n,e,r),t.elementType=eh,t.lanes=s,t;case Tv:return xc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case wv:o=10;break e;case Ev:o=9;break e;case Yd:o=11;break e;case qd:o=14;break e;case Er:o=16,i=null;break e}throw Error(Te(130,t==null?t:typeof t,""))}return e=ci(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function hs(t,e,n,i){return t=ci(7,t,i,e),t.lanes=n,t}function xc(t,e,n,i){return t=ci(22,t,i,e),t.elementType=Tv,t.lanes=n,t.stateNode={isHidden:!1},t}function tf(t,e,n){return t=ci(6,t,null,e),t.lanes=n,t}function nf(t,e,n){return e=ci(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Vy(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Fc(0),this.expirationTimes=Fc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Rp(t,e,n,i,r,s,o,a,l){return t=new Vy(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ci(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},fp(s),t}function Wy(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function gx(t){if(!t)return Vr;t=t._reactInternals;e:{if(ws(t)!==t||t.tag!==1)throw Error(Te(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Gn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Te(171))}if(t.tag===1){var n=t.type;if(Gn(n))return g_(t,n,e)}return e}function vx(t,e,n,i,r,s,o,a,l){return t=Rp(n,i,!0,t,r,s,o,a,l),t.context=gx(null),n=t.current,i=Cn(),r=zr(n),s=sr(i,r),s.callback=e??null,kr(n,s,r),t.current.lanes=r,el(t,r,i),Vn(t,i),t}function Mc(t,e,n,i){var r=e.current,s=Cn(),o=zr(r);return n=gx(n),e.context===null?e.context=n:e.pendingContext=n,e=sr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=kr(r,e,o),t!==null&&(Pi(t,r,o,s),hu(t,r,o)),o}function Ju(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function T0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Cp(t,e){T0(t,e),(t=t.alternate)&&T0(t,e)}function Xy(){return null}var _x=typeof reportError=="function"?reportError:function(t){console.error(t)};function Pp(t){this._internalRoot=t}yc.prototype.render=Pp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Te(409));Mc(t,e,null,null)};yc.prototype.unmount=Pp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;xs(function(){Mc(null,t,null,null)}),e[ur]=null}};function yc(t){this._internalRoot=t}yc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Kv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<br.length&&e!==0&&e<br[n].priority;n++);br.splice(n,0,t),n===0&&Jv(t)}};function Lp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Sc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function A0(){}function Yy(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Ju(o);s.call(u)}}var o=vx(e,i,t,0,null,!1,!1,"",A0);return t._reactRootContainer=o,t[ur]=o.current,Ia(t.nodeType===8?t.parentNode:t),xs(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Ju(l);a.call(u)}}var l=Rp(t,0,!1,null,null,!1,!1,"",A0);return t._reactRootContainer=l,t[ur]=l.current,Ia(t.nodeType===8?t.parentNode:t),xs(function(){Mc(e,l,n,i)}),l}function wc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Ju(o);a.call(l)}}Mc(e,o,t,r)}else o=Yy(n,e,t,r,i);return Ju(o)}qv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=na(e.pendingLanes);n!==0&&(Zd(e,n|1),Vn(e,Gt()),!(vt&6)&&(go=Gt()+500,$r()))}break;case 13:xs(function(){var i=cr(t,1);if(i!==null){var r=Cn();Pi(i,t,1,r)}}),Cp(t,1)}};Jd=function(t){if(t.tag===13){var e=cr(t,134217728);if(e!==null){var n=Cn();Pi(e,t,134217728,n)}Cp(t,134217728)}};$v=function(t){if(t.tag===13){var e=zr(t),n=cr(t,e);if(n!==null){var i=Cn();Pi(n,t,e,i)}Cp(t,e)}};Kv=function(){return wt};Zv=function(t,e){var n=wt;try{return wt=t,e()}finally{wt=n}};ch=function(t,e,n){switch(e){case"input":if(ih(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=dc(i);if(!r)throw Error(Te(90));bv(i),ih(i,r)}}}break;case"textarea":Cv(t,n);break;case"select":e=n.value,e!=null&&to(t,!!n.multiple,e,!1)}};Fv=Ep;Ov=xs;var qy={usingClientEntryPoint:!1,Events:[nl,Xs,dc,Dv,Uv,Ep]},zo={findFiberByHostInstance:ls,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},$y={bundleType:zo.bundleType,version:zo.version,rendererPackageName:zo.rendererPackageName,rendererConfig:zo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:dr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=zv(t),t===null?null:t.stateNode},findFiberByHostInstance:zo.findFiberByHostInstance||Xy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var El=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!El.isDisabled&&El.supportsFiber)try{uc=El.inject($y),Hi=El}catch{}}ri.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qy;ri.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Lp(e))throw Error(Te(200));return Wy(t,e,null,n)};ri.createRoot=function(t,e){if(!Lp(t))throw Error(Te(299));var n=!1,i="",r=_x;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Rp(t,1,!1,null,null,n,!1,i,r),t[ur]=e.current,Ia(t.nodeType===8?t.parentNode:t),new Pp(e)};ri.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Te(188)):(t=Object.keys(t).join(","),Error(Te(268,t)));return t=zv(e),t=t===null?null:t.stateNode,t};ri.flushSync=function(t){return xs(t)};ri.hydrate=function(t,e,n){if(!Sc(e))throw Error(Te(200));return wc(null,t,e,!0,n)};ri.hydrateRoot=function(t,e,n){if(!Lp(t))throw Error(Te(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=_x;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=vx(e,null,t,1,n??null,r,!1,s,o),t[ur]=e.current,Ia(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new yc(e)};ri.render=function(t,e,n){if(!Sc(e))throw Error(Te(200));return wc(null,t,e,!1,n)};ri.unmountComponentAtNode=function(t){if(!Sc(t))throw Error(Te(40));return t._reactRootContainer?(xs(function(){wc(null,null,t,!1,function(){t._reactRootContainer=null,t[ur]=null})}),!0):!1};ri.unstable_batchedUpdates=Ep;ri.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Sc(n))throw Error(Te(200));if(t==null||t._reactInternals===void 0)throw Error(Te(38));return wc(t,e,n,!1,i)};ri.version="18.3.1-next-f1338f8080-20240426";function xx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xx)}catch(t){console.error(t)}}xx(),xv.exports=ri;var Ky=xv.exports,Mx,b0=Ky;Mx=b0.createRoot,b0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Np="187",Zy=0,R0=1,Jy=2,xu=1,yx=2,ra=3,Wr=0,Pn=1,Qn=2,ds=0,xa=1,Vh=2,C0=3,P0=4,Qy=5,Bs=100,jy=101,eS=102,tS=103,nS=104,iS=200,rS=201,sS=202,oS=203,Sx=204,wx=205,aS=206,lS=207,uS=208,cS=209,fS=210,hS=211,dS=212,pS=213,mS=214,Wh=0,Xh=1,Yh=2,Ga=3,qh=4,$h=5,Kh=6,Zh=7,Ec=0,gS=1,vS=2,or=0,Ip=1,Dp=2,Up=3,Tc=4,Fp=5,Op=6,kp=7,Ex=300,vo=301,Va=302,rf=303,sf=304,Wa=1e3,rr=1001,Jh=1002,un=1003,_S=1004,Tl=1005,Bn=1006,of=1007,Nr=1008,jn=1009,Tx=1010,Ax=1011,Xa=1012,Bp=1013,Vi=1014,bi=1015,Ln=1016,zp=1017,Hp=1018,_o=1020,bx=35902,Rx=35899,Cx=1021,Px=1022,zi=1023,Xr=1026,Ir=1027,Gp=1028,Vp=1029,Ms=1030,Wp=1031,Xp=1033,Mu=33776,yu=33777,Su=33778,wu=33779,Qh=35840,jh=35841,ed=35842,td=35843,nd=36196,id=37492,rd=37496,sd=37488,od=37489,Qu=37490,ad=37491,ld=37808,ud=37809,cd=37810,fd=37811,hd=37812,dd=37813,pd=37814,md=37815,gd=37816,vd=37817,_d=37818,xd=37819,Md=37820,yd=37821,Sd=36492,wd=36494,Ed=36495,Td=36283,Ad=36284,ju=36285,bd=36286,xS=3200,xo=0,MS=1,Cr="",Zn="srgb",ec="srgb-linear",tc="linear",St="srgb",af=7680,yS=519,SS=512,wS=513,ES=514,Lx=515,TS=516,AS=517,Nx=518,Ix=519,bS=35044,L0="300 es",Ri=2e3,Ya=2001;function RS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function nc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function CS(){const t=nc("canvas");return t.style.display="block",t}const N0={};function I0(...t){const e="THREE."+t.shift();console.log(e,...t)}function Dx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function rt(...t){t=Dx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function xt(...t){t=Dx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Eu(...t){const e=t.join(" ");e in N0||(N0[e]=!0,rt(...t))}function PS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const LS={[Wh]:Wh,[Yh]:Kh,[qh]:qh,[Ga]:$h,[Xh]:Xh,[Kh]:Yh,[Zh]:Zh,[$h]:Ga};class Es{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lf=Math.PI/180,Rd=180/Math.PI;function bo(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[t&255]+vn[t>>8&255]+vn[t>>16&255]+vn[t>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[n&63|128]+vn[n>>8&255]+"-"+vn[n>>16&255]+vn[n>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function ct(t,e,n){return Math.max(e,Math.min(n,t))}function NS(t,e){return(t%e+e)%e}function uf(t,e,n){return(1-n)*t+n*e}function IS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Yp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function DS(t,e){if(e.constructor===Float32Array)return t;const n=Yp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function US(t,e){if(e.constructor===Float32Array)return t;const n=Yp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const lm=class lm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ct(this.x,e.x,n.x),this.y=ct(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ct(this.x,e,n),this.y=ct(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lm.prototype.isVector2=!0;let me=lm;class Ro{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],d=s[o+0],p=s[o+1],m=s[o+2],y=s[o+3];if(h!==y||l!==d||u!==p||c!==m){let g=l*d+u*p+c*m+h*y;g<0&&(d=-d,p=-p,m=-m,y=-y,g=-g);let f=1-a;if(g<.9995){const v=Math.acos(g),x=Math.sin(v);f=Math.sin(f*v)/x,a=Math.sin(a*v)/x,l=l*f+d*a,u=u*f+p*a,c=c*f+m*a,h=h*f+y*a}else{l=l*f+d*a,u=u*f+p*a,c=c*f+m*a,h=h*f+y*a;const v=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=v,u*=v,c*=v,h*=v}}e[n]=l,e[n+1]=u,e[n+2]=c,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],d=s[o+1],p=s[o+2],m=s[o+3];return e[n]=a*m+c*h+l*p-u*d,e[n+1]=l*m+c*d+u*h-a*p,e[n+2]=u*m+c*p+a*d-l*h,e[n+3]=c*m-a*h-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),d=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=d*c*h+u*p*m,this._y=u*p*h-d*c*m,this._z=u*c*m+d*p*h,this._w=u*c*h-d*p*m;break;case"YXZ":this._x=d*c*h+u*p*m,this._y=u*p*h-d*c*m,this._z=u*c*m-d*p*h,this._w=u*c*h+d*p*m;break;case"ZXY":this._x=d*c*h-u*p*m,this._y=u*p*h+d*c*m,this._z=u*c*m+d*p*h,this._w=u*c*h-d*p*m;break;case"ZYX":this._x=d*c*h-u*p*m,this._y=u*p*h+d*c*m,this._z=u*c*m-d*p*h,this._w=u*c*h+d*p*m;break;case"YZX":this._x=d*c*h+u*p*m,this._y=u*p*h+d*c*m,this._z=u*c*m-d*p*h,this._w=u*c*h-d*p*m;break;case"XZY":this._x=d*c*h-u*p*m,this._y=u*p*h-d*c*m,this._z=u*c*m+d*p*h,this._w=u*c*h+d*p*m;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],c=n[6],h=n[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,n=Math.sin(n*u)/c,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const um=class um{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(D0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(D0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ct(this.x,e.x,n.x),this.y=ct(this.y,e.y,n.y),this.z=ct(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ct(this.x,e,n),this.y=ct(this.y,e,n),this.z=ct(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cf.copy(this).projectOnVector(e),this.sub(cf)}reflect(e){return this.sub(cf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};um.prototype.isVector3=!0;let B=um;const cf=new B,D0=new Ro,cm=class cm{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=n,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],p=i[5],m=i[8],y=r[0],g=r[3],f=r[6],v=r[1],x=r[4],M=r[7],S=r[2],T=r[5],_=r[8];return s[0]=o*y+a*v+l*S,s[3]=o*g+a*x+l*T,s[6]=o*f+a*M+l*_,s[1]=u*y+c*v+h*S,s[4]=u*g+c*x+h*T,s[7]=u*f+c*M+h*_,s[2]=d*y+p*v+m*S,s[5]=d*g+p*x+m*T,s[8]=d*f+p*M+m*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return n*o*c-n*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,d=a*l-c*s,p=u*s-o*l,m=n*h+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return e[0]=h*y,e[1]=(r*u-c*i)*y,e[2]=(a*i-r*o)*y,e[3]=d*y,e[4]=(c*n-r*l)*y,e[5]=(r*s-a*n)*y,e[6]=p*y,e[7]=(i*l-u*n)*y,e[8]=(o*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return Eu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ff.makeScale(e,n)),this}rotate(e){return Eu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ff.makeRotation(-e)),this}translate(e,n){return Eu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ff.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cm.prototype.isMatrix3=!0;let st=cm;const ff=new st,U0=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),F0=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function FS(){const t={enabled:!0,workingColorSpace:ec,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===St&&(r.r=ar(r.r),r.g=ar(r.g),r.b=ar(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(r.r=ao(r.r),r.g=ao(r.g),r.b=ao(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Cr?tc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[ec]:{primaries:e,whitePoint:i,transfer:tc,toXYZ:U0,fromXYZ:F0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:e,whitePoint:i,transfer:St,toXYZ:U0,fromXYZ:F0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),t}const pt=FS();function ar(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ao(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let As;class OS{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{As===void 0&&(As=nc("canvas")),As.width=e.width,As.height=e.height;const r=As.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=As}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=nc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ar(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ar(n[i]/255)*255):n[i]=ar(n[i]);return{data:n,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kS=0;class qp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kS++}),this.uuid=bo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(hf(r[o].image)):s.push(hf(r[o]))}else s=hf(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function hf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?OS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}let BS=0;const df=new B;class yn extends Es{constructor(e=yn.DEFAULT_IMAGE,n=yn.DEFAULT_MAPPING,i=rr,r=rr,s=Bn,o=Nr,a=zi,l=jn,u=yn.DEFAULT_ANISOTROPY,c=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:BS++}),this.uuid=bo(),this.name="",this.source=new qp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(df).x}get height(){return this.source.getSize(df).y}get depth(){return this.source.getSize(df).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){rt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){rt(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ex)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wa:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case Jh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wa:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case Jh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Ex;yn.DEFAULT_ANISOTROPY=1;const fm=class fm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],p=l[5],m=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(u+1)/2,M=(p+1)/2,S=(f+1)/2,T=(c+d)/4,_=(h+y)/4,w=(m+g)/4;return x>M&&x>S?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=T/i,s=_/i):M>S?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=T/r,s=w/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=_/s,r=w/s),this.set(i,r,s,n),this}let v=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-y)/v,this.z=(d-c)/v,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ct(this.x,e.x,n.x),this.y=ct(this.y,e.y,n.y),this.z=ct(this.z,e.z,n.z),this.w=ct(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ct(this.x,e,n),this.y=ct(this.y,e,n),this.z=ct(this.z,e,n),this.w=ct(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fm.prototype.isVector4=!0;let Ft=fm;class zS extends Es{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ft(0,0,e,n),this.scissorTest=!1,this.viewport=new Ft(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new yn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new qp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends zS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Ux extends yn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class HS extends yn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ac=class ac{constructor(e,n,i,r,s,o,a,l,u,c,h,d,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,c,h,d,p,m,y,g)}set(e,n,i,r,s,o,a,l,u,c,h,d,p,m,y,g){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=c,f[10]=h,f[14]=d,f[3]=p,f[7]=m,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ac().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/bs.setFromMatrixColumn(e,0).length(),s=1/bs.setFromMatrixColumn(e,1).length(),o=1/bs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*c,p=o*h,m=a*c,y=a*h;n[0]=l*c,n[4]=-l*h,n[8]=u,n[1]=p+m*u,n[5]=d-y*u,n[9]=-a*l,n[2]=y-d*u,n[6]=m+p*u,n[10]=o*l}else if(e.order==="YXZ"){const d=l*c,p=l*h,m=u*c,y=u*h;n[0]=d+y*a,n[4]=m*a-p,n[8]=o*u,n[1]=o*h,n[5]=o*c,n[9]=-a,n[2]=p*a-m,n[6]=y+d*a,n[10]=o*l}else if(e.order==="ZXY"){const d=l*c,p=l*h,m=u*c,y=u*h;n[0]=d-y*a,n[4]=-o*h,n[8]=m+p*a,n[1]=p+m*a,n[5]=o*c,n[9]=y-d*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const d=o*c,p=o*h,m=a*c,y=a*h;n[0]=l*c,n[4]=m*u-p,n[8]=d*u+y,n[1]=l*h,n[5]=y*u+d,n[9]=p*u-m,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*u,m=a*l,y=a*u;n[0]=l*c,n[4]=y-d*h,n[8]=m*h+p,n[1]=h,n[5]=o*c,n[9]=-a*c,n[2]=-u*c,n[6]=p*h+m,n[10]=d-y*h}else if(e.order==="XZY"){const d=o*l,p=o*u,m=a*l,y=a*u;n[0]=l*c,n[4]=-h,n[8]=u*c,n[1]=d*h+y,n[5]=o*c,n[9]=p*h-m,n[2]=m*h-p,n[6]=a*c,n[10]=y*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(GS,e,VS)}lookAt(e,n,i){const r=this.elements;return Yn.subVectors(e,n),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),vr.crossVectors(i,Yn),vr.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),vr.crossVectors(i,Yn)),vr.normalize(),Al.crossVectors(Yn,vr),r[0]=vr.x,r[4]=Al.x,r[8]=Yn.x,r[1]=vr.y,r[5]=Al.y,r[9]=Yn.y,r[2]=vr.z,r[6]=Al.z,r[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],p=i[13],m=i[2],y=i[6],g=i[10],f=i[14],v=i[3],x=i[7],M=i[11],S=i[15],T=r[0],_=r[4],w=r[8],P=r[12],A=r[1],R=r[5],I=r[9],O=r[13],N=r[2],D=r[6],X=r[10],G=r[14],H=r[3],z=r[7],W=r[11],$=r[15];return s[0]=o*T+a*A+l*N+u*H,s[4]=o*_+a*R+l*D+u*z,s[8]=o*w+a*I+l*X+u*W,s[12]=o*P+a*O+l*G+u*$,s[1]=c*T+h*A+d*N+p*H,s[5]=c*_+h*R+d*D+p*z,s[9]=c*w+h*I+d*X+p*W,s[13]=c*P+h*O+d*G+p*$,s[2]=m*T+y*A+g*N+f*H,s[6]=m*_+y*R+g*D+f*z,s[10]=m*w+y*I+g*X+f*W,s[14]=m*P+y*O+g*G+f*$,s[3]=v*T+x*A+M*N+S*H,s[7]=v*_+x*R+M*D+S*z,s[11]=v*w+x*I+M*X+S*W,s[15]=v*P+x*O+M*G+S*$,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],p=e[14],m=e[3],y=e[7],g=e[11],f=e[15],v=l*p-u*d,x=a*p-u*h,M=a*d-l*h,S=o*p-u*c,T=o*d-l*c,_=o*h-a*c;return n*(y*v-g*x+f*M)-i*(m*v-g*S+f*T)+r*(m*x-y*S+f*_)-s*(m*M-y*T+g*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return n*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],p=e[11],m=e[12],y=e[13],g=e[14],f=e[15],v=n*a-i*o,x=n*l-r*o,M=n*u-s*o,S=i*l-r*a,T=i*u-s*a,_=r*u-s*l,w=c*y-h*m,P=c*g-d*m,A=c*f-p*m,R=h*g-d*y,I=h*f-p*y,O=d*f-p*g,N=v*O-x*I+M*R+S*A-T*P+_*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/N;return e[0]=(a*O-l*I+u*R)*D,e[1]=(r*I-i*O-s*R)*D,e[2]=(y*_-g*T+f*S)*D,e[3]=(d*T-h*_-p*S)*D,e[4]=(l*A-o*O-u*P)*D,e[5]=(n*O-r*A+s*P)*D,e[6]=(g*M-m*_-f*x)*D,e[7]=(c*_-d*M+p*x)*D,e[8]=(o*I-a*A+u*w)*D,e[9]=(i*A-n*I-s*w)*D,e[10]=(m*T-y*M+f*v)*D,e[11]=(h*M-c*T-p*v)*D,e[12]=(a*P-o*R-l*w)*D,e[13]=(n*R-i*P+r*w)*D,e[14]=(y*x-m*S-g*v)*D,e[15]=(c*S-h*x+d*v)*D,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,c=o+o,h=a+a,d=s*u,p=s*c,m=s*h,y=o*c,g=o*h,f=a*h,v=l*u,x=l*c,M=l*h,S=i.x,T=i.y,_=i.z;return r[0]=(1-(y+f))*S,r[1]=(p+M)*S,r[2]=(m-x)*S,r[3]=0,r[4]=(p-M)*T,r[5]=(1-(d+f))*T,r[6]=(g+v)*T,r[7]=0,r[8]=(m+x)*_,r[9]=(g-v)*_,r[10]=(1-(d+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=bs.set(r[0],r[1],r[2]).length();const a=bs.set(r[4],r[5],r[6]).length(),l=bs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),_i.copy(this);const u=1/o,c=1/a,h=1/l;return _i.elements[0]*=u,_i.elements[1]*=u,_i.elements[2]*=u,_i.elements[4]*=c,_i.elements[5]*=c,_i.elements[6]*=c,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,n.setFromRotationMatrix(_i),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Ri,l=!1){const u=this.elements,c=2*s/(n-e),h=2*s/(i-r),d=(n+e)/(n-e),p=(i+r)/(i-r);let m,y;if(l)m=s/(o-s),y=o*s/(o-s);else if(a===Ri)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Ya)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ri,l=!1){const u=this.elements,c=2/(n-e),h=2/(i-r),d=-(n+e)/(n-e),p=-(i+r)/(i-r);let m,y;if(l)m=1/(o-s),y=o/(o-s);else if(a===Ri)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===Ya)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};ac.prototype.isMatrix4=!0;let Et=ac;const bs=new B,_i=new Et,GS=new B(0,0,0),VS=new B(1,1,1),vr=new B,Al=new B,Yn=new B,O0=new Et,k0=new Ro;class Wi{constructor(e=0,n=0,i=0,r=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return O0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(O0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return k0.setFromEuler(this),this.setFromQuaternion(k0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class Fx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let WS=0;const B0=new B,Rs=new Ro,Ki=new Et,bl=new B,Ho=new B,XS=new B,YS=new Ro,z0=new B(1,0,0),H0=new B(0,1,0),G0=new B(0,0,1),V0={type:"added"},qS={type:"removed"},Cs={type:"childadded",child:null},pf={type:"childremoved",child:null};class Zt extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:WS++}),this.uuid=bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new B,n=new Wi,i=new Ro,r=new B(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new st}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Rs.setFromAxisAngle(e,n),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,n){return Rs.setFromAxisAngle(e,n),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(z0,e)}rotateY(e){return this.rotateOnAxis(H0,e)}rotateZ(e){return this.rotateOnAxis(G0,e)}translateOnAxis(e,n){return B0.copy(e).applyQuaternion(this.quaternion),this.position.add(B0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(z0,e)}translateY(e){return this.translateOnAxis(H0,e)}translateZ(e){return this.translateOnAxis(G0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?bl.copy(e):bl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Ho,bl,this.up):Ki.lookAt(bl,Ho,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Rs.setFromRotationMatrix(Ki),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(V0),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(qS),pf.child=e,this.dispatchEvent(pf),pf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(V0),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,XS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,YS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Zt.DEFAULT_UP=new B(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ht extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $S={type:"move"};class mf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const y of e.hand.values()){const g=n.getJointPose(y,i),f=this._getHandJoint(u,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),p=.02,m=.005;u.inputState.pinching&&d>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($S)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},Rl={h:0,s:0,l:0};function gf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Qe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=pt.workingColorSpace){return this.r=e,this.g=n,this.b=i,pt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=pt.workingColorSpace){if(e=NS(e,1),n=ct(n,0,1),i=ct(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=gf(o,s,e+1/3),this.g=gf(o,s,e),this.b=gf(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,n=Zn){function i(s){s!==void 0&&parseFloat(s)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:rt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Zn){const i=Ox[e.toLowerCase()];return i!==void 0?this.setHex(i,n):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return pt.workingToColorSpace(_n.copy(this),e),Math.round(ct(_n.r*255,0,255))*65536+Math.round(ct(_n.g*255,0,255))*256+Math.round(ct(_n.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=pt.workingColorSpace){pt.workingToColorSpace(_n.copy(this),n);const i=_n.r,r=_n.g,s=_n.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,n=pt.workingColorSpace){return pt.workingToColorSpace(_n.copy(this),n),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Zn){pt.workingToColorSpace(_n.copy(this),e);const n=_n.r,i=_n.g,r=_n.b;return e!==Zn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+n,_r.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(_r),e.getHSL(Rl);const i=uf(_r.h,Rl.h,n),r=uf(_r.s,Rl.s,n),s=uf(_r.l,Rl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Qe;Qe.NAMES=Ox;class $p{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=n,this.far=i}clone(){return new $p(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Kp extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const xi=new B,Zi=new B,vf=new B,Ji=new B,Ps=new B,Ls=new B,W0=new B,_f=new B,xf=new B,Mf=new B,yf=new Ft,Sf=new Ft,wf=new Ft;class Ai{constructor(e=new B,n=new B,i=new B){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),xi.subVectors(e,n),r.cross(xi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){xi.subVectors(r,n),Zi.subVectors(i,n),vf.subVectors(e,n);const o=xi.dot(xi),a=xi.dot(Zi),l=xi.dot(vf),u=Zi.dot(Zi),c=Zi.dot(vf),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(u*l-a*c)*d,m=(o*c-a*l)*d;return s.set(1-p-m,m,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return yf.setScalar(0),Sf.setScalar(0),wf.setScalar(0),yf.fromBufferAttribute(e,n),Sf.fromBufferAttribute(e,i),wf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(yf,s.x),o.addScaledVector(Sf,s.y),o.addScaledVector(wf,s.z),o}static isFrontFacing(e,n,i,r){return xi.subVectors(i,n),Zi.subVectors(e,n),xi.cross(Zi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),xi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ai.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Ai.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Ps.subVectors(r,i),Ls.subVectors(s,i),_f.subVectors(e,i);const l=Ps.dot(_f),u=Ls.dot(_f);if(l<=0&&u<=0)return n.copy(i);xf.subVectors(e,r);const c=Ps.dot(xf),h=Ls.dot(xf);if(c>=0&&h<=c)return n.copy(r);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),n.copy(i).addScaledVector(Ps,o);Mf.subVectors(e,s);const p=Ps.dot(Mf),m=Ls.dot(Mf);if(m>=0&&p<=m)return n.copy(s);const y=p*u-l*m;if(y<=0&&u>=0&&m<=0)return a=u/(u-m),n.copy(i).addScaledVector(Ls,a);const g=c*m-p*h;if(g<=0&&h-c>=0&&p-m>=0)return W0.subVectors(s,r),a=(h-c)/(h-c+(p-m)),n.copy(r).addScaledVector(W0,a);const f=1/(g+y+d);return o=y*f,a=d*f,n.copy(i).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Kr{constructor(e=new B(1/0,1/0,1/0),n=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Mi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Mi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Mi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(s,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cl.copy(i.boundingBox)),Cl.applyMatrix4(e.matrixWorld),this.union(Cl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),Pl.subVectors(this.max,Go),Ns.subVectors(e.a,Go),Is.subVectors(e.b,Go),Ds.subVectors(e.c,Go),xr.subVectors(Is,Ns),Mr.subVectors(Ds,Is),Qr.subVectors(Ns,Ds);let n=[0,-xr.z,xr.y,0,-Mr.z,Mr.y,0,-Qr.z,Qr.y,xr.z,0,-xr.x,Mr.z,0,-Mr.x,Qr.z,0,-Qr.x,-xr.y,xr.x,0,-Mr.y,Mr.x,0,-Qr.y,Qr.x,0];return!Ef(n,Ns,Is,Ds,Pl)||(n=[1,0,0,0,1,0,0,0,1],!Ef(n,Ns,Is,Ds,Pl))?!1:(Ll.crossVectors(xr,Mr),n=[Ll.x,Ll.y,Ll.z],Ef(n,Ns,Is,Ds,Pl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Qi=[new B,new B,new B,new B,new B,new B,new B,new B],Mi=new B,Cl=new Kr,Ns=new B,Is=new B,Ds=new B,xr=new B,Mr=new B,Qr=new B,Go=new B,Pl=new B,Ll=new B,jr=new B;function Ef(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){jr.fromArray(t,s);const a=r.x*Math.abs(jr.x)+r.y*Math.abs(jr.y)+r.z*Math.abs(jr.z),l=e.dot(jr),u=n.dot(jr),c=i.dot(jr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Yt=new B,Nl=new me;let KS=0;class ni extends Es{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:KS++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=bS,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=e!==void 0?Yp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Nl.fromBufferAttribute(this,n),Nl.applyMatrix3(e),this.setXY(n,Nl.x,Nl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix3(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix4(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyNormalMatrix(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.transformDirection(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):DS(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):US(e,this.array)}}class kx extends ni{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Bx extends ni{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class mt extends ni{constructor(e,n,i){super(new Float32Array(e),n,i)}}const ZS=new Kr,Vo=new B,Tf=new B;class Co{constructor(e=new B,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):ZS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);const n=Vo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Vo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(Tf)),this.expandByPoint(Vo.copy(e.center).sub(Tf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let JS=0;const ai=new Et,Af=new Zt,Us=new B,qn=new Kr,Wo=new Kr,tn=new B;class jt extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:JS++}),this.uuid=bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(RS(e)?Bx:kx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new st().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,n,i){return ai.makeTranslation(e,n,i),this.applyMatrix4(ai),this}scale(e,n,i){return ai.makeScale(e,n,i),this.applyMatrix4(ai),this}lookAt(e){return Af.lookAt(e),Af.updateMatrix(),this.applyMatrix4(Af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Co);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(qn.min,Wo.min),qn.expandByPoint(tn),tn.addVectors(qn.max,Wo.max),qn.expandByPoint(tn)):(qn.expandByPoint(Wo.min),qn.expandByPoint(Wo.max))}qn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(tn));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)tn.fromBufferAttribute(a,u),l&&(Us.fromBufferAttribute(e,u),tn.add(Us)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ni(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new B,l[P]=new B;const c=new B,h=new B,d=new B,p=new me,m=new me,y=new me,g=new B,f=new B;function v(P,A,R){u[P]=u[A]=u[R]=1,c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,R),p.fromBufferAttribute(s,P),m.fromBufferAttribute(s,A),y.fromBufferAttribute(s,R),h.sub(c),d.sub(c),m.sub(p),y.sub(p);const I=1/(m.x*y.y-y.x*m.y);isFinite(I)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(I),f.copy(d).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(I),a[P].add(g),a[A].add(g),a[R].add(g),l[P].add(f),l[A].add(f),l[R].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,A=x.length;P<A;++P){const R=x[P],I=R.start,O=R.count;for(let N=I,D=I+O;N<D;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const M=new B,S=new B,T=new B,_=new B;function w(P){T.fromBufferAttribute(r,P),_.copy(T);const A=a[P];M.copy(A),M.sub(T.multiplyScalar(T.dot(A))).normalize(),S.crossVectors(_,A);const I=S.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,I)}for(let P=0,A=i.count;P<A;++P)u[P]&&w(P);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new ni(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new B,s=new B,o=new B,a=new B,l=new B,u=new B,c=new B,h=new B;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,y),o.fromBufferAttribute(n,g),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,g),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)tn.fromBufferAttribute(e,n),tn.normalize(),e.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let p=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*c;for(let f=0;f<c;f++)d[m++]=u[p++]}return new ni(d,c,h)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new jt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],p=e(d,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(n))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let d=0,p=h.length;d<p;d++)c.push(h[d].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bf=new B,QS=new B,jS=new st;class Ar{constructor(e=new B(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=bf.subVectors(i,n).cross(QS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(bf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||jS.getNormalMatrix(e),r=this.coplanarPoint(bf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ew=0;class pr extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ew++}),this.uuid=bo(),this.name="",this.type="Material",this.blending=xa,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sx,this.blendDst=wx,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=af,this.stencilZFail=af,this.stencilZPass=af,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){rt(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){rt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ar().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ji=new B,Rf=new B,Il=new B,Dl=new B;class zx{constructor(e=new B,n=new B(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ji.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,n),ji.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Rf.copy(e).add(n).multiplyScalar(.5),Il.copy(n).sub(e).normalize(),Dl.copy(this.origin).sub(Rf);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Il),a=Dl.dot(this.direction),l=-Dl.dot(Il),u=Dl.lengthSq(),c=Math.abs(1-o*o);let h,d,p,m;if(c>0)if(h=o*l-a,d=o*a-l,m=s*c,h>=0)if(d>=-m)if(d<=m){const y=1/c;h*=y,d*=y,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d<=-m?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u):d<=m?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Rf).addScaledVector(Il,d),p}intersectSphere(e,n){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);const i=ji.dot(this.direction),r=ji.dot(ji)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,m=n.x-o.x,y=n.y-o.y,g=n.z-o.z,f=i.x-o.x,v=i.y-o.y,x=i.z-o.z,M=Math.abs(l),S=Math.abs(u),T=Math.abs(c);let _,w,P,A,R,I,O,N,D,X,G,H;if(M>=S&&M>=T?(P=l,I=h,D=m,H=f,l>=0?(_=u,w=c,A=d,R=p,O=y,N=g,X=v,G=x):(_=c,w=u,A=p,R=d,O=g,N=y,X=x,G=v)):S>=T?(P=u,I=d,D=y,H=v,u>=0?(_=c,w=l,A=p,R=h,O=g,N=m,X=x,G=f):(_=l,w=c,A=h,R=p,O=m,N=g,X=f,G=x)):(P=c,I=p,D=g,H=x,c>=0?(_=l,w=u,A=h,R=d,O=m,N=y,X=f,G=v):(_=u,w=l,A=d,R=h,O=y,N=m,X=v,G=f)),P===0)return null;const z=_/P,W=w/P,$=1/P,_e=A-z*I,ze=R-W*I,Y=O-z*D,K=N-W*D,de=X-z*H,ye=G-W*H,ce=de*K-ye*Y,Se=_e*ye-ze*de,tt=Y*ze-K*_e;if(r){if(ce<0||Se<0||tt<0)return null}else if((ce<0||Se<0||tt<0)&&(ce>0||Se>0||tt>0))return null;const Ge=ce+Se+tt;if(Ge===0)return null;const je=$*(ce*I+Se*D+tt*H);return(Ge>0?je<0:je>0)?null:this.at(je/Ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rl extends pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const X0=new Et,es=new zx,Ul=new Co,Y0=new B,Fl=new B,Ol=new B,kl=new B,Cf=new B,Bl=new B,q0=new B,zl=new B;class et extends Zt{constructor(e=new jt,n=new rl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Bl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(Cf.fromBufferAttribute(h,e),o?Bl.addScaledVector(Cf,c):Bl.addScaledVector(Cf.sub(n),c))}n.add(Bl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(s),es.copy(e.ray).recast(e.near),!(Ul.containsPoint(es.origin)===!1&&(es.intersectSphere(Ul,Y0)===null||es.origin.distanceToSquared(Y0)>(e.far-e.near)**2))&&(X0.copy(s).invert(),es.copy(e.ray).applyMatrix4(X0),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,es)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){const g=d[m],f=o[g.materialIndex],v=Math.max(g.start,p.start),x=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,S=x;M<S;M+=3){const T=a.getX(M),_=a.getX(M+1),w=a.getX(M+2);r=Hl(this,f,e,i,u,c,h,T,_,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=m,f=y;g<f;g+=3){const v=a.getX(g),x=a.getX(g+1),M=a.getX(g+2);r=Hl(this,o,e,i,u,c,h,v,x,M),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){const g=d[m],f=o[g.materialIndex],v=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=v,S=x;M<S;M+=3){const T=M,_=M+1,w=M+2;r=Hl(this,f,e,i,u,c,h,T,_,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,f=y;g<f;g+=3){const v=g,x=g+1,M=g+2;r=Hl(this,o,e,i,u,c,h,v,x,M),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function tw(t,e,n,i,r,s,o,a){let l;if(e.side===Pn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Wr,a),l===null)return null;zl.copy(a),zl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(zl);return u<n.near||u>n.far?null:{distance:u,point:zl.clone(),object:t}}function Hl(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,Fl),t.getVertexPosition(l,Ol),t.getVertexPosition(u,kl);const c=tw(t,e,n,i,Fl,Ol,kl,q0);if(c){const h=new B;Ai.getBarycoord(q0,Fl,Ol,kl,h),r&&(c.uv=Ai.getInterpolatedAttribute(r,a,l,u,h,new me)),s&&(c.uv1=Ai.getInterpolatedAttribute(s,a,l,u,h,new me)),o&&(c.normal=Ai.getInterpolatedAttribute(o,a,l,u,h,new B),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new B,materialIndex:0};Ai.getNormal(Fl,Ol,kl,d.normal),c.face=d,c.barycoord=h}return c}class Hx extends yn{constructor(e=null,n=1,i=1,r,s,o,a,l,u=un,c=un,h,d){super(null,o,a,l,u,c,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $0 extends ni{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fs=new Et,K0=new Et,Gl=[],Z0=new Kr,nw=new Et,Xo=new et,Yo=new Co;class Vl extends et{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new $0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,nw)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Kr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Fs),Z0.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Z0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Co),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Fs),Yo.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Yo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),e.ray.intersectsSphere(Yo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Fs),K0.multiplyMatrices(i,Fs),Xo.matrixWorld=K0,Xo.raycast(e,Gl);for(let o=0,a=Gl.length;o<a;o++){const l=Gl[o];l.instanceId=s,l.object=this,n.push(l)}Gl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new $0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hx(new Float32Array(r*this.count),r,this.count,Gp,bi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ts=new Co,iw=new me(.5,.5),Wl=new B;class qa{constructor(e=new Ar,n=new Ar,i=new Ar,r=new Ar,s=new Ar,o=new Ar){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ri,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],d=s[6],p=s[7],m=s[8],y=s[9],g=s[10],f=s[11],v=s[12],x=s[13],M=s[14],S=s[15];if(r[0].setComponents(u-o,p-c,f-m,S-v).normalize(),r[1].setComponents(u+o,p+c,f+m,S+v).normalize(),r[2].setComponents(u+a,p+h,f+y,S+x).normalize(),r[3].setComponents(u-a,p-h,f-y,S-x).normalize(),i)r[4].setComponents(l,d,g,M).normalize(),r[5].setComponents(u-l,p-d,f-g,S-M).normalize();else if(r[4].setComponents(u-l,p-d,f-g,S-M).normalize(),n===Ri)r[5].setComponents(u+l,p+d,f+g,S+M).normalize();else if(n===Ya)r[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);const n=iw.distanceTo(e.center);return ts.radius=.7071067811865476+n,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Wl.x=r.normal.x>0?e.max.x:e.min.x,Wl.y=r.normal.y>0?e.max.y:e.min.y,Wl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const J0=new Et;class Zp{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];J0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new qa),i[r].setFromProjectionMatrix(J0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new qa),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Zp().copy(this)}}class rw extends pr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Q0=new Et,Cd=new zx,Xl=new Co,Yl=new B;class sw extends Zt{constructor(e=new jt,n=new rw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(r),Xl.radius+=s,e.ray.intersectsSphere(Xl)===!1)return;Q0.copy(r).invert(),Cd.copy(e.ray).applyMatrix4(Q0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=d,y=p;m<y;m++){const g=u.getX(m);Yl.fromBufferAttribute(h,g),j0(Yl,g,l,r,e,n,this)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=d,y=p;m<y;m++)Yl.fromBufferAttribute(h,m),j0(Yl,m,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function j0(t,e,n,i,r,s,o){const a=Cd.distanceSqToPoint(t);if(a<n){const l=new B;Cd.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Gx extends yn{constructor(e=[],n=vo,i,r,s,o,a,l,u,c){super(e,n,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ow extends yn{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mo extends yn{constructor(e,n,i=Vi,r,s,o,a=un,l=un,u,c=Xr,h=1){if(c!==Xr&&c!==Ir)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:h};super(d,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Vx extends Mo{constructor(e,n=Vi,i=vo,r,s,o=un,a=un,l,u=Xr){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,n,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Wx extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ni extends jt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let d=0,p=0;m("z","y","x",-1,-1,i,n,e,o,s,0),m("z","y","x",1,-1,i,n,-e,o,s,1),m("x","z","y",1,1,e,i,n,r,o,2),m("x","z","y",1,-1,e,i,-n,r,o,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2));function m(y,g,f,v,x,M,S,T,_,w,P){const A=M/_,R=S/w,I=M/2,O=S/2,N=T/2,D=_+1,X=w+1;let G=0,H=0;const z=new B;for(let W=0;W<X;W++){const $=W*R-O;for(let _e=0;_e<D;_e++){const ze=_e*A-I;z[y]=ze*v,z[g]=$*x,z[f]=N,u.push(z.x,z.y,z.z),z[y]=0,z[g]=0,z[f]=T>0?1:-1,c.push(z.x,z.y,z.z),h.push(_e/_),h.push(1-W/w),G+=1}}for(let W=0;W<w;W++)for(let $=0;$<_;$++){const _e=d+$+D*W,ze=d+$+D*(W+1),Y=d+($+1)+D*(W+1),K=d+($+1)+D*W;l.push(_e,ze,K),l.push(ze,Y,K),H+=6}a.addGroup(p,H,P),p+=H,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class sl extends jt{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=n/2,h=Math.PI/2*e,d=n,p=2*h+d,m=i*2+s,y=r+1,g=new B,f=new B;for(let v=0;v<=m;v++){let x=0,M=0,S=0,T=0;if(v<=i){const P=v/i,A=P*Math.PI/2;M=-c-e*Math.cos(A),S=e*Math.sin(A),T=-e*Math.cos(A),x=P*h}else if(v<=i+s){const P=(v-i)/s;M=-c+P*n,S=e,T=0,x=h+P*d}else{const P=(v-i-s)/i,A=P*Math.PI/2;M=c+e*Math.sin(A),S=e*Math.cos(A),T=e*Math.sin(A),x=h+d+P*h}const _=Math.max(0,Math.min(1,x/p));let w=0;v===0?w=.5/r:v===m&&(w=-.5/r);for(let P=0;P<=r;P++){const A=P/r,R=A*Math.PI*2,I=Math.sin(R),O=Math.cos(R);f.x=-S*O,f.y=M,f.z=S*I,a.push(f.x,f.y,f.z),g.set(-S*O,T,S*I),g.normalize(),l.push(g.x,g.y,g.z),u.push(A+w,_)}if(v>0){const P=(v-1)*y;for(let A=0;A<r;A++){const R=P+A,I=P+A+1,O=v*y+A,N=v*y+A+1;o.push(R,I,O),o.push(I,N,O)}}}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Jp extends jt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new B,c=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){const p=i+h/n*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[d]/e+1)/2,c.y=(o[d+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Mt extends jt{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],d=[],p=[];let m=0;const y=[],g=i/2;let f=0;v(),o===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(p,2));function v(){const M=new B,S=new B;let T=0;const _=(n-e)/i;for(let w=0;w<=s;w++){const P=[],A=w/s,R=A*(n-e)+e;for(let I=0;I<=r;I++){const O=I/r,N=O*l+a,D=Math.sin(N),X=Math.cos(N);S.x=R*D,S.y=-A*i+g,S.z=R*X,h.push(S.x,S.y,S.z),M.set(D,_,X).normalize(),d.push(M.x,M.y,M.z),p.push(O,1-A),P.push(m++)}y.push(P)}for(let w=0;w<r;w++)for(let P=0;P<s;P++){const A=y[P][w],R=y[P+1][w],I=y[P+1][w+1],O=y[P][w+1];(e>0||P!==0)&&(c.push(A,R,O),T+=3),(n>0||P!==s-1)&&(c.push(R,I,O),T+=3)}u.addGroup(f,T,0),f+=T}function x(M){const S=m,T=new me,_=new B;let w=0;const P=M===!0?e:n,A=M===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,g*A,0),d.push(0,A,0),p.push(.5,.5),m++;const R=m;for(let I=0;I<=r;I++){const N=I/r*l+a,D=Math.cos(N),X=Math.sin(N);_.x=P*X,_.y=g*A,_.z=P*D,h.push(_.x,_.y,_.z),d.push(0,A,0),T.x=D*.5+.5,T.y=X*.5*A+.5,p.push(T.x,T.y),m++}for(let I=0;I<r;I++){const O=S+I,N=R+I;M===!0?c.push(N,N+1,O):c.push(N+1,N,O),w+=3}u.addGroup(f,w,M===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ac extends Mt{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ac(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],d=i[r+1]-c,p=(o-c)/d;return(r+p)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new me:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new B,r=[],s=[],o=[],a=new B,l=new Et;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new B)}s[0]=new B,o[0]=new B;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),d<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ct(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos(ct(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Qp extends Yi{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n=new me){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=u-this.aY;l=d*c-p*h+this.aX,u=d*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class aw extends Qp{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function jp(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let d=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;d*=c,p*=c,r(o,a,d,p)},calc:function(s){const o=s*s,a=o*s;return t+e*s+n*o+i*a}}}const eg=new B,tg=new B,Pf=new jp,Lf=new jp,Nf=new jp;class lw extends Yi{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new B){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(tg.subVectors(r[0],r[1]).add(r[0]),u=tg);const h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(eg.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=eg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(c),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Pf.initNonuniformCatmullRom(u.x,h.x,d.x,c.x,m,y,g),Lf.initNonuniformCatmullRom(u.y,h.y,d.y,c.y,m,y,g),Nf.initNonuniformCatmullRom(u.z,h.z,d.z,c.z,m,y,g)}else this.curveType==="catmullrom"&&(Pf.initCatmullRom(u.x,h.x,d.x,c.x,this.tension),Lf.initCatmullRom(u.y,h.y,d.y,c.y,this.tension),Nf.initCatmullRom(u.z,h.z,d.z,c.z,this.tension));return i.set(Pf.calc(l),Lf.calc(l),Nf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ng(t,e,n,i,r){const s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function uw(t,e){const n=1-t;return n*n*e}function cw(t,e){return 2*(1-t)*t*e}function fw(t,e){return t*t*e}function Ma(t,e,n,i){return uw(t,e)+cw(t,n)+fw(t,i)}function hw(t,e){const n=1-t;return n*n*n*e}function dw(t,e){const n=1-t;return 3*n*n*t*e}function pw(t,e){return 3*(1-t)*t*t*e}function mw(t,e){return t*t*t*e}function ya(t,e,n,i,r){return hw(t,e)+dw(t,n)+pw(t,i)+mw(t,r)}class Xx extends Yi{constructor(e=new me,n=new me,i=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new me){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ya(e,r.x,s.x,o.x,a.x),ya(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gw extends Yi{constructor(e=new B,n=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new B){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ya(e,r.x,s.x,o.x,a.x),ya(e,r.y,s.y,o.y,a.y),ya(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yx extends Yi{constructor(e=new me,n=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new me){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new me){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vw extends Yi{constructor(e=new B,n=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new B){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new B){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qx extends Yi{constructor(e=new me,n=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new me){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Ma(e,r.x,s.x,o.x),Ma(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class em extends Yi{constructor(e=new B,n=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new B){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Ma(e,r.x,s.x,o.x),Ma(e,r.y,s.y,o.y),Ma(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tm extends Yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new me){const i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(ng(a,l.x,u.x,c.x,h.x),ng(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new me().fromArray(r))}return this}}var ic=Object.freeze({__proto__:null,ArcCurve:aw,CatmullRomCurve3:lw,CubicBezierCurve:Xx,CubicBezierCurve3:gw,EllipseCurve:Qp,LineCurve:Yx,LineCurve3:vw,QuadraticBezierCurve:qx,QuadraticBezierCurve3:em,SplineCurve:tm});class _w extends Yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(n.push(c),i=c)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new ic[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class ig extends _w{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new Yx(this.currentPoint.clone(),new me(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new qx(this.currentPoint.clone(),new me(e,n),new me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,o){const a=new Xx(this.currentPoint.clone(),new me(e,n),new me(i,r),new me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new tm(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,n+l,i,r,s,o),this}absarc(e,n,i,r,s,o){return this.absellipse(e,n,i,i,r,s,o),this}ellipse(e,n,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,n+c,i,r,s,o,a,l),this}absellipse(e,n,i,r,s,o,a,l){const u=new Qp(e,n,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class nm extends ig{constructor(e){super(e),this.uuid=bo(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new ig().fromJSON(r))}return this}}function xw(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=$x(t,0,r,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=Ew(t,e,s,n)),t.length>80*n){a=t[0],l=t[1];let c=a,h=l;for(let d=n;d<r;d+=n){const p=t[d],m=t[d+1];p<a&&(a=p),m<l&&(l=m),p>c&&(c=p),m>h&&(h=m)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return $a(s,o,n,a,l,u,0),o}function $x(t,e,n,i,r){let s;if(r===Uw(t,e,n,i)>0)for(let o=e;o<n;o+=i)s=rg(o/i|0,t[o],t[o+1],s);else for(let o=n-i;o>=e;o-=i)s=rg(o/i|0,t[o],t[o+1],s);return s&&yo(s,s.next)&&(Za(s),s=s.next),s}function ys(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(yo(n,n.next)||Ot(n.prev,n,n.next)===0)){if(Za(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function $a(t,e,n,i,r,s,o){if(!t)return;!o&&s&&Cw(t,i,r,s);let a=t;for(;t.prev!==t.next;){const l=t.prev,u=t.next;if(s?yw(t,i,r,s):Mw(t)){e.push(l.i,t.i,u.i),Za(t),t=u.next,a=u.next;continue}if(t=u,t===a){o?o===1?(t=Sw(ys(t),e),$a(t,e,n,i,r,s,2)):o===2&&ww(t,e,n,i,r,s):$a(ys(t),e,n,i,r,s,1);break}}}function Mw(t){const e=t.prev,n=t,i=t.next;if(Ot(e,n,i)>=0)return!1;const r=e.x,s=n.x,o=i.x,a=e.y,l=n.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),d=Math.max(r,s,o),p=Math.max(a,l,u);let m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=d&&m.y>=h&&m.y<=p&&sa(r,a,s,l,o,u,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yw(t,e,n,i){const r=t.prev,s=t,o=t.next;if(Ot(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,d=o.y,p=Math.min(a,l,u),m=Math.min(c,h,d),y=Math.max(a,l,u),g=Math.max(c,h,d),f=Pd(p,m,e,n,i),v=Pd(y,g,e,n,i);let x=t.prevZ,M=t.nextZ;for(;x&&x.z>=f&&M&&M.z<=v;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&sa(a,c,l,h,u,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=y&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&sa(a,c,l,h,u,d,M.x,M.y)&&Ot(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&sa(a,c,l,h,u,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=y&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&sa(a,c,l,h,u,d,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Sw(t,e){let n=t;do{const i=n.prev,r=n.next.next;!yo(i,r)&&Zx(i,n,n.next,r)&&Ka(i,r)&&Ka(r,i)&&(e.push(i.i,n.i,r.i),Za(n),Za(n.next),n=t=r),n=n.next}while(n!==t);return ys(n)}function ww(t,e,n,i,r,s){let o=t;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nw(o,a)){let l=Jx(o,a);o=ys(o,o.next),l=ys(l,l.next),$a(o,e,n,i,r,s,0),$a(l,e,n,i,r,s,0);return}a=a.next}o=o.next}while(o!==t)}function Ew(t,e,n,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:t.length,u=$x(t,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(Lw(u))}r.sort(Tw);for(let s=0;s<r.length;s++)n=Aw(r[s],n);return n}function Tw(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function Aw(t,e){const n=bw(t,e);if(!n)return e;const i=Jx(n,t);return ys(i,i.next),ys(n,n.next)}function bw(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,o;if(yo(t,n))return n;do{if(yo(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const h=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>s&&(s=h,o=n.x<n.next.x?n:n.next,h===i))return o}n=n.next}while(n!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Kx(r<u?i:s,r,l,u,r<u?s:i,r,n.x,n.y)){const h=Math.abs(r-n.y)/(i-n.x);Ka(n,t)&&(h<c||h===c&&(n.x>o.x||n.x===o.x&&Rw(o,n)))&&(o=n,c=h)}n=n.next}while(n!==a);return o}function Rw(t,e){return Ot(t.prev,t,e.prev)<0&&Ot(e.next,t,t.next)<0}function Cw(t,e,n,i){let r=t;do r.z===0&&(r.z=Pd(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,Pw(r)}function Pw(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<n&&(a++,o=o.nextZ,!!o);u++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=o}s.nextZ=null,n*=2}while(e>1);return t}function Pd(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Lw(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Kx(t,e,n,i,r,s,o,a){return(r-o)*(e-a)>=(t-o)*(s-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function sa(t,e,n,i,r,s,o,a){return!(t===o&&e===a)&&Kx(t,e,n,i,r,s,o,a)}function Nw(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Iw(t,e)&&(Ka(t,e)&&Ka(e,t)&&Dw(t,e)&&(Ot(t.prev,t,e.prev)||Ot(t,e.prev,e))||yo(t,e)&&Ot(t.prev,t,t.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function yo(t,e){return t.x===e.x&&t.y===e.y}function Zx(t,e,n,i){const r=$l(Ot(t,e,n)),s=$l(Ot(t,e,i)),o=$l(Ot(n,i,t)),a=$l(Ot(n,i,e));return!!(r!==s&&o!==a||r===0&&ql(t,n,e)||s===0&&ql(t,i,e)||o===0&&ql(n,t,i)||a===0&&ql(n,e,i))}function ql(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function $l(t){return t>0?1:t<0?-1:0}function Iw(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Zx(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Ka(t,e){return Ot(t.prev,t,t.next)<0?Ot(t,e,t.next)>=0&&Ot(t,t.prev,e)>=0:Ot(t,e,t.prev)<0||Ot(t,t.next,e)<0}function Dw(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Jx(t,e){const n=Ld(t.i,t.x,t.y),i=Ld(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function rg(t,e,n,i){const r=Ld(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Za(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Ld(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uw(t,e,n,i){let r=0;for(let s=e,o=n-i;s<n;s+=i)r+=(t[o]-t[s])*(t[s+1]+t[o+1]),o=s;return r}class Fw{static triangulate(e,n,i=2){return xw(e,n,i)}}class Qs{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Qs.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];sg(e),og(i,e);let o=e.length;n.forEach(sg);for(let l=0;l<n.length;l++)r.push(o),o+=n[l].length,og(i,n[l]);const a=Fw.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function sg(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function og(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class bc extends jt{constructor(e=new nm([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new mt(r,3)),this.setAttribute("uv",new mt(s,2)),this.computeVertexNormals();function o(a){const l=[],u=n.curveSegments!==void 0?n.curveSegments:12,c=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1;let d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,m=n.bevelSize!==void 0?n.bevelSize:p-.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3;const f=n.extrudePath,v=n.UVGenerator!==void 0?n.UVGenerator:Ow;let x,M=!1,S,T,_,w;if(f){x=f.getSpacedPoints(c),M=!0,d=!1;const oe=f.isCatmullRomCurve3?f.closed:!1;S=f.computeFrenetFrames(c,oe),T=new B,_=new B,w=new B}d||(g=0,p=0,m=0,y=0);const P=a.extractPoints(u);let A=P.shape;const R=P.holes;if(!Qs.isClockWise(A)){A=A.reverse();for(let oe=0,ve=R.length;oe<ve;oe++){const ie=R[oe];Qs.isClockWise(ie)&&(R[oe]=ie.reverse())}}function O(oe){const ie=10000000000000001e-36;let fe=oe[0];for(let Ee=1;Ee<=oe.length;Ee++){const Ze=Ee%oe.length,ne=oe[Ze],Le=ne.x-fe.x,Oe=ne.y-fe.y,He=Le*Le+Oe*Oe,C=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(fe.x),Math.abs(fe.y)),ge=ie*C*C;if(He<=ge){oe.splice(Ze,1),Ee--;continue}fe=ne}}O(A),R.forEach(O);const N=R.length,D=A;for(let oe=0;oe<N;oe++){const ve=R[oe];A=A.concat(ve)}function X(oe,ve,ie){return ve||xt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ve,ie)}const G=A.length;function H(oe,ve,ie){let fe,Ee,Ze;const ne=oe.x-ve.x,Le=oe.y-ve.y,Oe=ie.x-oe.x,He=ie.y-oe.y,C=ne*ne+Le*Le,ge=ne*He-Le*Oe;if(Math.abs(ge)>Number.EPSILON){const Me=Math.sqrt(C),Re=Math.sqrt(Oe*Oe+He*He),le=ve.x-Le/Me,Je=ve.y+ne/Me,xe=ie.x-He/Re,Ke=ie.y+Oe/Re,L=((xe-le)*He-(Ke-Je)*Oe)/(ne*He-Le*Oe);fe=le+ne*L-oe.x,Ee=Je+Le*L-oe.y;const E=fe*fe+Ee*Ee;if(E<=2)return new me(fe,Ee);Ze=Math.sqrt(E/2)}else{let Me=!1;ne>Number.EPSILON?Oe>Number.EPSILON&&(Me=!0):ne<-Number.EPSILON?Oe<-Number.EPSILON&&(Me=!0):Math.sign(Le)===Math.sign(He)&&(Me=!0),Me?(fe=-Le,Ee=ne,Ze=Math.sqrt(C)):(fe=ne,Ee=Le,Ze=Math.sqrt(C/2))}return new me(fe/Ze,Ee/Ze)}const z=[];for(let oe=0,ve=D.length,ie=ve-1,fe=oe+1;oe<ve;oe++,ie++,fe++)ie===ve&&(ie=0),fe===ve&&(fe=0),z[oe]=H(D[oe],D[ie],D[fe]);const W=[];let $,_e=z.concat();for(let oe=0,ve=N;oe<ve;oe++){const ie=R[oe];$=[];for(let fe=0,Ee=ie.length,Ze=Ee-1,ne=fe+1;fe<Ee;fe++,Ze++,ne++)Ze===Ee&&(Ze=0),ne===Ee&&(ne=0),$[fe]=H(ie[fe],ie[Ze],ie[ne]);W.push($),_e=_e.concat($)}let ze;if(g===0)ze=Qs.triangulateShape(D,R);else{const oe=[],ve=[];for(let ie=0;ie<g;ie++){const fe=ie/g,Ee=p*Math.cos(fe*Math.PI/2),Ze=m*Math.sin(fe*Math.PI/2)+y;for(let ne=0,Le=D.length;ne<Le;ne++){const Oe=X(D[ne],z[ne],Ze);Se(Oe.x,Oe.y,-Ee),fe===0&&oe.push(Oe)}for(let ne=0,Le=N;ne<Le;ne++){const Oe=R[ne];$=W[ne];const He=[];for(let C=0,ge=Oe.length;C<ge;C++){const Me=X(Oe[C],$[C],Ze);Se(Me.x,Me.y,-Ee),fe===0&&He.push(Me)}fe===0&&ve.push(He)}}ze=Qs.triangulateShape(oe,ve)}const Y=ze.length,K=m+y;for(let oe=0;oe<G;oe++){const ve=d?X(A[oe],_e[oe],K):A[oe];M?(_.copy(S.normals[0]).multiplyScalar(ve.x),T.copy(S.binormals[0]).multiplyScalar(ve.y),w.copy(x[0]).add(_).add(T),Se(w.x,w.y,w.z)):Se(ve.x,ve.y,0)}for(let oe=1;oe<=c;oe++)for(let ve=0;ve<G;ve++){const ie=d?X(A[ve],_e[ve],K):A[ve];M?(_.copy(S.normals[oe]).multiplyScalar(ie.x),T.copy(S.binormals[oe]).multiplyScalar(ie.y),w.copy(x[oe]).add(_).add(T),Se(w.x,w.y,w.z)):Se(ie.x,ie.y,h/c*oe)}for(let oe=g-1;oe>=0;oe--){const ve=oe/g,ie=p*Math.cos(ve*Math.PI/2),fe=m*Math.sin(ve*Math.PI/2)+y;for(let Ee=0,Ze=D.length;Ee<Ze;Ee++){const ne=X(D[Ee],z[Ee],fe);Se(ne.x,ne.y,h+ie)}for(let Ee=0,Ze=R.length;Ee<Ze;Ee++){const ne=R[Ee];$=W[Ee];for(let Le=0,Oe=ne.length;Le<Oe;Le++){const He=X(ne[Le],$[Le],fe);M?Se(He.x,He.y+x[c-1].y,x[c-1].x+ie):Se(He.x,He.y,h+ie)}}}de(),ye();function de(){const oe=r.length/3;if(d){let ve=0,ie=G*ve;for(let fe=0;fe<Y;fe++){const Ee=ze[fe];tt(Ee[2]+ie,Ee[1]+ie,Ee[0]+ie)}ve=c+g*2,ie=G*ve;for(let fe=0;fe<Y;fe++){const Ee=ze[fe];tt(Ee[0]+ie,Ee[1]+ie,Ee[2]+ie)}}else{for(let ve=0;ve<Y;ve++){const ie=ze[ve];tt(ie[2],ie[1],ie[0])}for(let ve=0;ve<Y;ve++){const ie=ze[ve];tt(ie[0]+G*c,ie[1]+G*c,ie[2]+G*c)}}i.addGroup(oe,r.length/3-oe,0)}function ye(){const oe=r.length/3;let ve=0;ce(D,ve),ve+=D.length;for(let ie=0,fe=R.length;ie<fe;ie++){const Ee=R[ie];ce(Ee,ve),ve+=Ee.length}i.addGroup(oe,r.length/3-oe,1)}function ce(oe,ve){let ie=oe.length;for(;--ie>=0;){const fe=ie;let Ee=ie-1;Ee<0&&(Ee=oe.length-1);for(let Ze=0,ne=c+g*2;Ze<ne;Ze++){const Le=G*Ze,Oe=G*(Ze+1),He=ve+fe+Le,C=ve+Ee+Le,ge=ve+Ee+Oe,Me=ve+fe+Oe;Ge(He,C,ge,Me)}}}function Se(oe,ve,ie){l.push(oe),l.push(ve),l.push(ie)}function tt(oe,ve,ie){je(oe),je(ve),je(ie);const fe=r.length/3,Ee=v.generateTopUV(i,r,fe-3,fe-2,fe-1);U(Ee[0]),U(Ee[1]),U(Ee[2])}function Ge(oe,ve,ie,fe){je(oe),je(ve),je(fe),je(ve),je(ie),je(fe);const Ee=r.length/3,Ze=v.generateSideWallUV(i,r,Ee-6,Ee-3,Ee-2,Ee-1);U(Ze[0]),U(Ze[1]),U(Ze[3]),U(Ze[1]),U(Ze[2]),U(Ze[3])}function je(oe){r.push(l[oe*3+0]),r.push(l[oe*3+1]),r.push(l[oe*3+2])}function U(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return kw(n,i,e)}static fromJSON(e,n){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=n[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ic[r.type]().fromJSON(r)),new bc(i,e.options)}}const Ow={generateTopUV:function(t,e,n,i,r){const s=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new me(s,o),new me(a,l),new me(u,c)]},generateSideWallUV:function(t,e,n,i,r,s){const o=e[n*3],a=e[n*3+1],l=e[n*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],d=e[r*3],p=e[r*3+1],m=e[r*3+2],y=e[s*3],g=e[s*3+1],f=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new me(o,1-l),new me(u,1-h),new me(d,1-m),new me(y,1-f)]:[new me(a,1-l),new me(c,1-h),new me(p,1-m),new me(g,1-f)]}};function kw(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){const s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}class hr extends jt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=ct(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/n,h=new B,d=new me,p=new B,m=new B,y=new B;let g=0,f=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,p.x=f*1,p.y=-g,p.z=f*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let v=0;v<=n;v++){const x=i+v*c*r,M=Math.sin(x),S=Math.cos(x);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*M,h.y=e[T].y,h.z=e[T].x*S,o.push(h.x,h.y,h.z),d.x=v/n,d.y=T/(e.length-1),a.push(d.x,d.y);const _=l[3*T+0]*M,w=l[3*T+1],P=l[3*T+0]*S;u.push(_,w,P)}}for(let v=0;v<n;v++)for(let x=0;x<e.length-1;x++){const M=x+v*e.length,S=M,T=M+e.length,_=M+e.length+1,w=M+1;s.push(S,T,w),s.push(_,w,T)}this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.points,e.segments,e.phiStart,e.phiLength)}}class Ti extends jt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,d=n/l,p=[],m=[],y=[],g=[];for(let f=0;f<c;f++){const v=f*d-o;for(let x=0;x<u;x++){const M=x*h-s;m.push(M,-v,0),y.push(0,0,1),g.push(x/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){const x=v+u*f,M=v+u*(f+1),S=v+1+u*(f+1),T=v+1+u*f;p.push(x,M,T),p.push(M,S,T)}this.setIndex(p),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.width,e.height,e.widthSegments,e.heightSegments)}}class nt extends jt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new B,d=new B,p=[],m=[],y=[],g=[];for(let f=0;f<=i;f++){const v=[],x=f/i,M=o+x*a,S=e*Math.cos(M),T=Math.sqrt(e*e-S*S);let _=0;f===0&&o===0?_=.5/n:f===i&&l===Math.PI&&(_=-.5/n);for(let w=0;w<=n;w++){const P=w/n,A=r+P*s;h.x=-T*Math.cos(A),h.y=S,h.z=T*Math.sin(A),m.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),g.push(P+_,1-x),v.push(u++)}c.push(v)}for(let f=0;f<i;f++)for(let v=0;v<n;v++){const x=c[f][v+1],M=c[f][v],S=c[f+1][v],T=c[f+1][v+1];(f!==0||o>0)&&p.push(x,M,T),(f!==i-1||l<Math.PI)&&p.push(M,S,T)}this.setIndex(p),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xi extends jt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],d=new B,p=new B,m=new B;for(let y=0;y<=i;y++){const g=o+y/i*a;for(let f=0;f<=r;f++){const v=f/r*s;p.x=(e+n*Math.cos(g))*Math.cos(v),p.y=(e+n*Math.cos(g))*Math.sin(v),p.z=n*Math.sin(g),u.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(p,d).normalize(),c.push(m.x,m.y,m.z),h.push(f/r),h.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=r;g++){const f=(r+1)*y+g-1,v=(r+1)*(y-1)+g-1,x=(r+1)*(y-1)+g,M=(r+1)*y+g;l.push(f,v,M),l.push(v,x,M)}this.setIndex(l),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class im extends jt{constructor(e=new em(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(n,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new B,l=new B,u=new me;let c=new B;const h=[],d=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(p,2));function y(){for(let x=0;x<n;x++)g(x);g(s===!1?n:0),v(),f()}function g(x){c=e.getPointAt(x/n,c);const M=o.normals[x],S=o.binormals[x];for(let T=0;T<=r;T++){const _=T/r*Math.PI*2,w=Math.sin(_),P=-Math.cos(_);l.x=P*M.x+w*S.x,l.y=P*M.y+w*S.y,l.z=P*M.z+w*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,h.push(a.x,a.y,a.z)}}function f(){for(let x=1;x<=n;x++)for(let M=1;M<=r;M++){const S=(r+1)*(x-1)+(M-1),T=(r+1)*x+(M-1),_=(r+1)*x+M,w=(r+1)*(x-1)+M;m.push(S,T,w),m.push(T,_,w)}}function v(){for(let x=0;x<=n;x++)for(let M=0;M<=r;M++)u.x=x/n,u.y=M/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new im(new ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function So(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(ag(r))r.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(ag(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function bn(t){const e={};for(let n=0;n<t.length;n++){const i=So(t[n]);for(const r in i)e[r]=i[r]}return e}function ag(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Bw(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Qx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const Ja={clone:So,merge:bn};var zw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zw,this.fragmentShader=Hw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=Bw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new me().fromArray(r.value);break;case"v3":this.uniforms[i].value=new B().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(r.value);break;case"m3":this.uniforms[i].value=new st().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class jx extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ut extends pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gw extends pr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Qe(16777215),this.specular=new Qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lg extends pr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Qe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Vw extends pr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ww extends pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xw extends pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Rc extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class e1 extends Rc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const If=new Et,ug=new B,cg=new B;class t1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;ug.setFromMatrixPosition(e.matrixWorld),n.position.copy(ug),cg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(cg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){If.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(If,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Ya||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(If)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Kl=new B,Zl=new Ro,Ui=new B;class n1 extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kl,Zl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Zl,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Kl,Zl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Zl,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const yr=new B,fg=new me,hg=new me;class Jn extends n1{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Rd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(lf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rd*2*Math.atan(Math.tan(lf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,n){return this.getViewBounds(e,fg,hg),n.subVectors(hg,fg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(lf*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Yw extends t1{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0}}class i1 extends Rc{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Yw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class rm extends n1{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class qw extends t1{constructor(){super(new rm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nd extends Rc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new qw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Os=-90,ks=1;class Id extends Zt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Jn(Os,ks,e,n);r.layers=this.layers,this.add(r);const s=new Jn(Os,ks,e,n);s.layers=this.layers,this.add(s);const o=new Jn(Os,ks,e,n);o.layers=this.layers,this.add(o);const a=new Jn(Os,ks,e,n);a.layers=this.layers,this.add(a);const l=new Jn(Os,ks,e,n);l.layers=this.layers,this.add(l);const u=new Jn(Os,ks,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(h,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class $w extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Kw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Zw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Zw(){this._document.hidden===!1&&this.reset()}function dg(t,e,n,i){const r=Jw(i);switch(n){case Cx:return t*e;case Gp:return t*e/r.components*r.byteLength;case Vp:return t*e/r.components*r.byteLength;case Ms:return t*e*2/r.components*r.byteLength;case Wp:return t*e*2/r.components*r.byteLength;case Px:return t*e*3/r.components*r.byteLength;case zi:return t*e*4/r.components*r.byteLength;case Xp:return t*e*4/r.components*r.byteLength;case Mu:case yu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Su:case wu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case jh:case td:return Math.max(t,16)*Math.max(e,8)/4;case Qh:case ed:return Math.max(t,8)*Math.max(e,8)/2;case nd:case id:case sd:case od:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case rd:case Qu:case ad:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ld:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ud:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case cd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case fd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case hd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case dd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case pd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case md:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case gd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case vd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case _d:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case xd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Md:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case yd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Sd:case wd:case Ed:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Td:case Ad:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ju:case bd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Jw(t){switch(t){case jn:case Tx:return{byteLength:1,components:1};case Xa:case Ax:case Ln:return{byteLength:2,components:1};case zp:case Hp:return{byteLength:2,components:4};case Vi:case Bp:case bi:return{byteLength:4,components:1};case bx:case Rx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Np}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Np);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function r1(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Qw(t){const e=new WeakMap;function n(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(t.bindBuffer(u,a),h.length===0)t.bufferSubData(u,0,c);else{h.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<h.length;p++){const m=h[d],y=h[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,h[d]=y)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){const y=h[p];t.bufferSubData(u,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var jw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eE=`#ifdef USE_ALPHAHASH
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
#endif`,tE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,oE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aE=`#ifdef USE_BATCHING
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
#endif`,lE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hE=`#ifdef USE_IRIDESCENCE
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
#endif`,dE=`#ifdef USE_BUMPMAP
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
#endif`,pE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_E=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ME=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,SE=`#define PI 3.141592653589793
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
} // validated`,wE=`vec3 transformedNormal = objectNormal;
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
#endif`,EE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,TE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,AE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,RE="gl_FragColor = linearToOutputTexel( gl_FragColor );",CE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PE=`#ifdef USE_ENVMAP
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
#endif`,LE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,NE=`#ifdef USE_ENVMAP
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
#endif`,IE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DE=`#ifdef USE_ENVMAP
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
#endif`,UE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,FE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,OE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,WE=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,XE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,YE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$E=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,KE=`PhysicalMaterial material;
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
#endif`,ZE=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,JE=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,QE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,jE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,tT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lT=`#if defined( USE_POINTS_UV )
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
#endif`,uT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hT=`#if defined( USE_MORPHCOLORS )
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
#endif`,dT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pT=`#ifdef USE_MORPHTARGETS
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
#endif`,mT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_T=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yT=`#ifdef USE_NORMALMAP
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
#endif`,ST=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ET=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,TT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,AT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,RT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,NT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,IT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,UT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,OT=`float getShadowMask() {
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
}`,kT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BT=`#ifdef USE_SKINNING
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
#endif`,zT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HT=`#ifdef USE_SKINNING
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
#endif`,GT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,YT=`#ifdef USE_TRANSMISSION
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
#endif`,qT=`#ifdef USE_TRANSMISSION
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
#endif`,$T=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const QT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jT=`uniform sampler2D t2D;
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r2=`#include <common>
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
}`,s2=`#if DEPTH_PACKING == 3200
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
}`,o2=`#define DISTANCE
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
}`,a2=`#define DISTANCE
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
}`,l2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c2=`uniform float scale;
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
}`,f2=`uniform vec3 diffuse;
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
}`,h2=`#include <common>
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
}`,d2=`uniform vec3 diffuse;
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
}`,p2=`#define LAMBERT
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
}`,m2=`#define LAMBERT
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
}`,g2=`#define MATCAP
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
}`,v2=`#define MATCAP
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
}`,_2=`#define NORMAL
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
}`,x2=`#define NORMAL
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
}`,M2=`#define PHONG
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
}`,y2=`#define PHONG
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
}`,S2=`#define STANDARD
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
}`,w2=`#define STANDARD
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
}`,E2=`#define TOON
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
}`,T2=`#define TOON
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
}`,A2=`uniform float size;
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
}`,b2=`uniform vec3 diffuse;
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
}`,R2=`#include <common>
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
}`,C2=`uniform vec3 color;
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
}`,P2=`uniform float rotation;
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
}`,L2=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:jw,alphahash_pars_fragment:eE,alphamap_fragment:tE,alphamap_pars_fragment:nE,alphatest_fragment:iE,alphatest_pars_fragment:rE,aomap_fragment:sE,aomap_pars_fragment:oE,batching_pars_vertex:aE,batching_vertex:lE,begin_vertex:uE,beginnormal_vertex:cE,bsdfs:fE,iridescence_fragment:hE,bumpmap_pars_fragment:dE,clipping_planes_fragment:pE,clipping_planes_pars_fragment:mE,clipping_planes_pars_vertex:gE,clipping_planes_vertex:vE,color_fragment:_E,color_pars_fragment:xE,color_pars_vertex:ME,color_vertex:yE,common:SE,defaultnormal_vertex:wE,displacementmap_pars_vertex:EE,displacementmap_vertex:TE,emissivemap_fragment:AE,emissivemap_pars_fragment:bE,colorspace_fragment:RE,colorspace_pars_fragment:CE,envmap_fragment:PE,envmap_common_pars_fragment:LE,envmap_pars_fragment:NE,envmap_pars_vertex:IE,envmap_physical_pars_fragment:WE,envmap_vertex:DE,fog_vertex:UE,fog_pars_vertex:FE,fog_fragment:OE,fog_pars_fragment:kE,gradientmap_pars_fragment:BE,lightmap_pars_fragment:zE,lights_lambert_fragment:HE,lights_lambert_pars_fragment:GE,lights_pars_begin:VE,lights_toon_fragment:XE,lights_toon_pars_fragment:YE,lights_phong_fragment:qE,lights_phong_pars_fragment:$E,lights_physical_fragment:KE,lights_physical_pars_fragment:ZE,lights_fragment_begin:JE,lights_fragment_maps:QE,lights_fragment_end:jE,lightprobes_pars_fragment:eT,logdepthbuf_fragment:tT,logdepthbuf_pars_fragment:nT,logdepthbuf_pars_vertex:iT,logdepthbuf_vertex:rT,map_fragment:sT,map_pars_fragment:oT,map_particle_fragment:aT,map_particle_pars_fragment:lT,metalnessmap_fragment:uT,metalnessmap_pars_fragment:cT,morphinstance_vertex:fT,morphcolor_vertex:hT,morphnormal_vertex:dT,morphtarget_pars_vertex:pT,morphtarget_vertex:mT,normal_fragment_begin:gT,normal_fragment_maps:vT,normal_pars_fragment:_T,normal_pars_vertex:xT,normal_vertex:MT,normalmap_pars_fragment:yT,clearcoat_normal_fragment_begin:ST,clearcoat_normal_fragment_maps:wT,clearcoat_pars_fragment:ET,iridescence_pars_fragment:TT,opaque_fragment:AT,packing:bT,premultiplied_alpha_fragment:RT,project_vertex:CT,dithering_fragment:PT,dithering_pars_fragment:LT,roughnessmap_fragment:NT,roughnessmap_pars_fragment:IT,shadowmap_pars_fragment:DT,shadowmap_pars_vertex:UT,shadowmap_vertex:FT,shadowmask_pars_fragment:OT,skinbase_vertex:kT,skinning_pars_vertex:BT,skinning_vertex:zT,skinnormal_vertex:HT,specularmap_fragment:GT,specularmap_pars_fragment:VT,tonemapping_fragment:WT,tonemapping_pars_fragment:XT,transmission_fragment:YT,transmission_pars_fragment:qT,uv_pars_fragment:$T,uv_pars_vertex:KT,uv_vertex:ZT,worldpos_vertex:JT,background_vert:QT,background_frag:jT,backgroundCube_vert:e2,backgroundCube_frag:t2,cube_vert:n2,cube_frag:i2,depth_vert:r2,depth_frag:s2,distance_vert:o2,distance_frag:a2,equirect_vert:l2,equirect_frag:u2,linedashed_vert:c2,linedashed_frag:f2,meshbasic_vert:h2,meshbasic_frag:d2,meshlambert_vert:p2,meshlambert_frag:m2,meshmatcap_vert:g2,meshmatcap_frag:v2,meshnormal_vert:_2,meshnormal_frag:x2,meshphong_vert:M2,meshphong_frag:y2,meshphysical_vert:S2,meshphysical_frag:w2,meshtoon_vert:E2,meshtoon_frag:T2,points_vert:A2,points_frag:b2,shadow_vert:R2,shadow_frag:C2,sprite_vert:P2,sprite_frag:L2},ke={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ki={basic:{uniforms:bn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:bn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:bn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:bn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:bn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:bn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:bn([ke.points,ke.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:bn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:bn([ke.common,ke.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:bn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:bn([ke.sprite,ke.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:bn([ke.common,ke.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:bn([ke.lights,ke.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ki.physical={uniforms:bn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const Jl={r:0,b:0,g:0},N2=new Et,s1=new st;s1.set(-1,0,0,0,1,0,0,0,1);function I2(t,e,n,i,r,s){const o=new Qe(0);let a=r===!0?0:1,l,u,c=null,h=0,d=null;function p(v){let x=v.isScene===!0?v.background:null;if(x&&x.isTexture){const M=v.backgroundBlurriness>0;x=e.get(x,M)}return x}function m(v){let x=!1;const M=p(v);M===null?g(o,a):M&&M.isColor&&(g(M,1),x=!0);const S=t.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(v,x){const M=p(x);M&&M.isCubeTexture?(u===void 0&&(u=new et(new Ni(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:So(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(N2.makeRotationFromEuler(x.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(s1),u.material.toneMapped=pt.getTransfer(M.colorSpace)!==St,(c!==M||h!==M.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,c=M,h=M.version,d=t.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new et(new Ti(2,2),new zn({name:"BackgroundMaterial",uniforms:So(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=pt.getTransfer(M.colorSpace)!==St,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||h!==M.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,c=M,h=M.version,d=t.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,x){v.getRGB(Jl,Qx(t)),n.buffers.color.setClear(Jl.r,Jl.g,Jl.b,x,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),a=x,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:y,dispose:f}}function D2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(R,I,O,N,D){let X=!1;const G=h(R,N,O,I);s!==G&&(s=G,u(s.object)),X=p(R,N,O,D),X&&m(R,N,O,D),D!==null&&e.update(D,t.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(R,I,O,N),D!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return t.createVertexArray()}function u(R){return t.bindVertexArray(R)}function c(R){return t.deleteVertexArray(R)}function h(R,I,O,N){const D=N.wireframe===!0;let X=i[I.id];X===void 0&&(X={},i[I.id]=X);const G=R.isInstancedMesh===!0?R.id:0;let H=X[G];H===void 0&&(H={},X[G]=H);let z=H[O.id];z===void 0&&(z={},H[O.id]=z);let W=z[D];return W===void 0&&(W=d(l()),z[D]=W),W}function d(R){const I=[],O=[],N=[];for(let D=0;D<n;D++)I[D]=0,O[D]=0,N[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:N,object:R,attributes:{},index:null}}function p(R,I,O,N){const D=s.attributes,X=I.attributes;let G=0;const H=O.getAttributes();for(const z in H)if(H[z].location>=0){const $=D[z];let _e=X[z];if(_e===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(_e=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(_e=R.instanceColor)),$===void 0||$.attribute!==_e||_e&&$.data!==_e.data)return!0;G++}return s.attributesNum!==G||s.index!==N}function m(R,I,O,N){const D={},X=I.attributes;let G=0;const H=O.getAttributes();for(const z in H)if(H[z].location>=0){let $=X[z];$===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&($=R.instanceColor));const _e={};_e.attribute=$,$&&$.data&&(_e.data=$.data),D[z]=_e,G++}s.attributes=D,s.attributesNum=G,s.index=N}function y(){const R=s.newAttributes;for(let I=0,O=R.length;I<O;I++)R[I]=0}function g(R){f(R,0)}function f(R,I){const O=s.newAttributes,N=s.enabledAttributes,D=s.attributeDivisors;O[R]=1,N[R]===0&&(t.enableVertexAttribArray(R),N[R]=1),D[R]!==I&&(t.vertexAttribDivisor(R,I),D[R]=I)}function v(){const R=s.newAttributes,I=s.enabledAttributes;for(let O=0,N=I.length;O<N;O++)I[O]!==R[O]&&(t.disableVertexAttribArray(O),I[O]=0)}function x(R,I,O,N,D,X,G){G===!0?t.vertexAttribIPointer(R,I,O,D,X):t.vertexAttribPointer(R,I,O,N,D,X)}function M(R,I,O,N){y();const D=N.attributes,X=O.getAttributes(),G=I.defaultAttributeValues;for(const H in X){const z=X[H];if(z.location>=0){let W=D[H];if(W===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(W=R.instanceColor)),W!==void 0){const $=W.normalized,_e=W.itemSize,ze=e.get(W);if(ze===void 0)continue;const Y=ze.buffer,K=ze.type,de=ze.bytesPerElement,ye=K===t.INT||K===t.UNSIGNED_INT||W.gpuType===Bp;if(W.isInterleavedBufferAttribute){const ce=W.data,Se=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,tt=W.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Ge=0;Ge<z.locationSize;Ge++)f(z.location+Ge,ce.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ge=0;Ge<z.locationSize;Ge++)g(z.location+Ge);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let Ge=0;Ge<z.locationSize;Ge++)x(z.location+Ge,_e/z.locationSize,K,$,Se*de,(tt+_e/z.locationSize*Ge)*de,ye)}else{if(W.isInstancedBufferAttribute){for(let ce=0;ce<z.locationSize;ce++)f(z.location+ce,W.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ce=0;ce<z.locationSize;ce++)g(z.location+ce);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let ce=0;ce<z.locationSize;ce++)x(z.location+ce,_e/z.locationSize,K,$,_e*de,_e/z.locationSize*ce*de,ye)}}else if(G!==void 0){const $=G[H];if($!==void 0)switch($.length){case 2:t.vertexAttrib2fv(z.location,$);break;case 3:t.vertexAttrib3fv(z.location,$);break;case 4:t.vertexAttrib4fv(z.location,$);break;default:t.vertexAttrib1fv(z.location,$)}}}}v()}function S(){P();for(const R in i){const I=i[R];for(const O in I){const N=I[O];for(const D in N){const X=N[D];for(const G in X)c(X[G].object),delete X[G];delete N[D]}}delete i[R]}}function T(R){if(i[R.id]===void 0)return;const I=i[R.id];for(const O in I){const N=I[O];for(const D in N){const X=N[D];for(const G in X)c(X[G].object),delete X[G];delete N[D]}}delete i[R.id]}function _(R){for(const I in i){const O=i[I];for(const N in O){const D=O[N];if(D[R.id]===void 0)continue;const X=D[R.id];for(const G in X)c(X[G].object),delete X[G];delete D[R.id]}}}function w(R){for(const I in i){const O=i[I],N=R.isInstancedMesh===!0?R.id:0,D=O[N];if(D!==void 0){for(const X in D){const G=D[X];for(const H in G)c(G[H].object),delete G[H];delete D[X]}delete O[N],Object.keys(O).length===0&&delete i[I]}}}function P(){A(),o=!0,s!==r&&(s=r,u(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function U2(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,c){c!==0&&(t.drawArraysInstanced(i,l,u,c),n.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let p=0;p<c;p++)d+=u[p];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function F2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==zi&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const w=_===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==jn&&_!==bi&&!w&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const c=l(u);c!==u&&(rt("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),S=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,maxSamples:S,samples:T}}function O2(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Ar,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){n=c(h,d,0)},this.setState=function(h,d,p){const m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,f=t.get(h);if(!r||m===null||m.length===0||s&&!g)s?c(null):u();else{const v=s?0:i,x=v*4;let M=f.clippingState||null;l.value=M,M=c(m,d,x,p);for(let S=0;S!==x;++S)M[S]=n[S];f.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,d,p,m){const y=h!==null?h.length:0;let g=null;if(y!==0){if(g=l.value,m!==!0||g===null){const f=p+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let x=0,M=p;x!==y;++x,M+=4)o.copy(h[x]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}class sm extends Nn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Gx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ni(5,5,5),s=new zn({name:"CubemapFromEquirect",uniforms:So(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:ds});s.uniforms.tEquirect.value=n;const o=new et(r,s),a=n.minFilter;return n.minFilter===Nr&&(n.minFilter=Bn),new Id(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const pg=256,k2=3,B2=20,o1=256,a1=16,z2=3,H2=new B,G2=new Qe;class Qa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Id(1,10,null),this._boxMesh=new et(new Ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=H2}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);n>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(G2));const g=new Id(i,r,c);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,n>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(pg,IS(e))}_fromTexture(e,n){e.mapping===vo||e.mapping===Va?this._setSize(e.image.length===0?pg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=mg(e,!1,!1),i=Math.log2(e)-k2;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===vo||e.mapping===Va?(this._cubemapMaterial===null&&(this._cubemapMaterial=vg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=V2(),this._integrationMaterial=W2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/a1);for(let o=0;o<=i;o++){const a=Qa.lodToRoughness(o,i);if(o>i-z2)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(o1*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=X2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function mg(t,e,n){return new sm(t,{minFilter:Nr,generateMipmaps:e,type:Ln,colorSpace:ec,depthBuffer:n})}function ol(t,e,n){return new zn({name:t,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:n,side:Pn,blending:ds,depthTest:!1,depthWrite:!1})}function V2(){return ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o1}u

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
	`)}function W2(){return ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a1}},`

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
	`)}function X2(){return ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B2}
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
	`)}function gg(){return ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vg(){return ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Y2(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===rf||p===sf)if(e.has(d)){const m=e.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const y=new sm(m.height);return y.fromEquirectangularTexture(t,d),e.set(d,y),d.addEventListener("dispose",u),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,m=p===rf||p===sf,y=p===vo||p===Va;if(m||y){let g=n.get(d);const f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Qa(t)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{const v=d.image;return m&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new Qa(t)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function a(d,p){return p===rf?d.mapping=vo:p===sf&&(d.mapping=Va),d}function l(d){let p=0;const m=6;for(let y=0;y<m;y++)d[y]!==void 0&&p++;return p===m}function u(d){const p=d.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=n.get(p);m!==void 0&&(n.delete(p),m.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function q2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Eu("WebGLRenderer: "+i+" extension not supported."),r}}}function $2(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const y=s.get(m);y&&(e.remove(y),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function u(m,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),n.memory.geometries++),y}function c(m){const y=m.attributes;for(const g in y)e.update(y[g],t.ARRAY_BUFFER)}function h(m){const y=m.index,g=m.attributes.position;let f=0;if(g===void 0)return;const v=y!==null?y.array.length:g.array.length/3-1,x=g.count>=65535?Bx:kx,M=new x(Math.ceil(v/3)*6,1),S=M.array;if(y!==null){const _=y.array;f=y.version;for(let w=0,P=0;w<v;w+=3){const A=_[w+0],R=_[w+1],I=_[w+2];S[P++]=A,S[P++]=R,S[P++]=R,S[P++]=I,S[P++]=I,S[P++]=A}}else{f=g.version;for(let _=0,w=0;_<v;_+=3){const P=_+0,A=_+1,R=_+2;S[w++]=P,S[w++]=A,S[w++]=A,S[w++]=R,S[w++]=R,S[w++]=P}}M.version=f;const T=s.get(m);T&&e.remove(T),s.set(m,M)}function d(m){const y=s.get(m);if(y){const g=m.index;g!==null&&y.version<g.version&&h(m)}else h(m);return s.get(m)}function p(){for(const m in r){const y=r[m].deref();y!==void 0&&l(y)}}return{get:u,update:c,getWireframeAttribute:d,dispose:p}}function K2(t,e,n){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){t.drawElements(i,d,s,h*o),n.update(d,i,1)}function u(h,d,p){p!==0&&(t.drawElementsInstanced(i,d,s,h*o,p),n.update(d,i,p))}function c(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let y=0;for(let g=0;g<p;g++)y+=d[g];n.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function Z2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:xt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function J2(t,e,n){const i=new WeakMap,r=new Ft;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let A=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",A)};var p=A;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),y===!0&&(M=2),g===!0&&(M=3);let S=a.attributes.position.count*M,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const _=new Float32Array(S*T*4*h),w=new Ux(_,S,T,h);w.type=bi,w.needsUpdate=!0;const P=M*4;for(let R=0;R<h;R++){const I=f[R],O=v[R],N=x[R],D=S*T*4*R;for(let X=0;X<I.count;X++){const G=X*P;m===!0&&(r.fromBufferAttribute(I,X),_[D+G+0]=r.x,_[D+G+1]=r.y,_[D+G+2]=r.z,_[D+G+3]=0),y===!0&&(r.fromBufferAttribute(O,X),_[D+G+4]=r.x,_[D+G+5]=r.y,_[D+G+6]=r.z,_[D+G+7]=0),g===!0&&(r.fromBufferAttribute(N,X),_[D+G+8]=r.x,_[D+G+9]=r.y,_[D+G+10]=r.z,_[D+G+11]=N.itemSize===4?r.w:1)}}d={count:h,texture:w,size:new me(S,T)},i.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let m=0;for(let g=0;g<u.length;g++)m+=u[g];const y=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function Q2(t,e,n,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,d=e.get(u,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:a}}const j2={[Ip]:"LINEAR_TONE_MAPPING",[Dp]:"REINHARD_TONE_MAPPING",[Up]:"CINEON_TONE_MAPPING",[Tc]:"ACES_FILMIC_TONE_MAPPING",[Op]:"AGX_TONE_MAPPING",[kp]:"NEUTRAL_TONE_MAPPING",[Fp]:"CUSTOM_TONE_MAPPING"};function eA(t,e,n,i,r,s){const o=new Nn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new jt;c.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new mt([0,2,0,0,2,0],2));const h=new jx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new et(c,h),p=new rm(-1,1,1,-1,0,1);let m=null,y=null,g=!1,f,v=null,x=[],M=!1;this.setSize=function(S,T){o.setSize(S,T),a!==null&&a.setSize(S,T),l!==null&&l.setSize(S,T);for(let _=0;_<x.length;_++){const w=x[_];w.setSize&&w.setSize(S,T)}},this.setEffects=function(S){x=S,M=x.length>0&&x[0].isRenderPass===!0;const T=o.width,_=o.height;x.length>0&&a===null&&(a=new Nn(T,_,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(T,_,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&x.some(P=>P.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&u===null&&(u=new Mo(T,_),s===!0&&(u.format=Ir,u.type=_o)),o.dispose(),o.depthTexture=w?u:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let P=0;P<x.length;P++){const A=x[P];A.setSize&&A.setSize(T,_),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(u)}},this.begin=function(S,T){if(g||S.toneMapping===or&&x.length===0)return!1;if(v=T,T!==null){const _=T.width,w=T.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return M===!1&&S.setRenderTarget(o),f=S.toneMapping,S.toneMapping=or,!0},this.hasRenderPass=function(){return M},this.end=function(S,T){S.toneMapping=f,g=!0;let _=o,w=a;for(let P=0;P<x.length;P++){const A=x[P];A.enabled!==!1&&(A.render(S,w,_,T),A.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,h.defines={},pt.getTransfer(m)===St&&(h.defines.SRGB_TRANSFER="");const P=j2[y];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(v),S.render(d,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const l1=new yn,u1=new Mo(1,1),c1=new Vx(1),f1=new Ux,h1=new HS,d1=new Gx,_g=[],xg=[],Mg=new Float32Array(16),yg=new Float32Array(9),Sg=new Float32Array(4);function Po(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=_g[r];if(s===void 0&&(s=new Float32Array(r),_g[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Jt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Qt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Cc(t,e){let n=xg[e];n===void 0&&(n=new Int32Array(e),xg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function tA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function nA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2fv(this.addr,e),Qt(n,e)}}function iA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Jt(n,e))return;t.uniform3fv(this.addr,e),Qt(n,e)}}function rA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4fv(this.addr,e),Qt(n,e)}}function sA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Qt(n,e)}else{if(Jt(n,i))return;Sg.set(i),t.uniformMatrix2fv(this.addr,!1,Sg),Qt(n,i)}}function oA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Qt(n,e)}else{if(Jt(n,i))return;yg.set(i),t.uniformMatrix3fv(this.addr,!1,yg),Qt(n,i)}}function aA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Qt(n,e)}else{if(Jt(n,i))return;Mg.set(i),t.uniformMatrix4fv(this.addr,!1,Mg),Qt(n,i)}}function lA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function uA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2iv(this.addr,e),Qt(n,e)}}function cA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;t.uniform3iv(this.addr,e),Qt(n,e)}}function fA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4iv(this.addr,e),Qt(n,e)}}function hA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function dA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2uiv(this.addr,e),Qt(n,e)}}function pA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;t.uniform3uiv(this.addr,e),Qt(n,e)}}function mA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4uiv(this.addr,e),Qt(n,e)}}function Pc(t){return t.version===0&&(t.compareFunction=Ix,t.needsUpdate=!0),t}function gA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Pc(u1):s=l1,n.setTexture2D(e||s,r)}function vA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||h1,r)}function _A(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Pc(c1):s=d1,n.setTextureCube(e||s,r)}function xA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||f1,r)}function MA(t){switch(t){case 5126:return tA;case 35664:return nA;case 35665:return iA;case 35666:return rA;case 35674:return sA;case 35675:return oA;case 35676:return aA;case 5124:case 35670:return lA;case 35667:case 35671:return uA;case 35668:case 35672:return cA;case 35669:case 35673:return fA;case 5125:return hA;case 36294:return dA;case 36295:return pA;case 36296:return mA;case 35678:case 36198:case 36298:case 36306:case 35682:return gA;case 35679:case 36299:case 36307:return vA;case 35680:case 36300:case 36308:case 36293:return _A;case 36289:case 36303:case 36311:case 36292:return xA}}function yA(t,e){t.uniform1fv(this.addr,e)}function SA(t,e){const n=Po(e,this.size,2);t.uniform2fv(this.addr,n)}function wA(t,e){const n=Po(e,this.size,3);t.uniform3fv(this.addr,n)}function EA(t,e){const n=Po(e,this.size,4);t.uniform4fv(this.addr,n)}function TA(t,e){const n=Po(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function AA(t,e){const n=Po(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function bA(t,e){const n=Po(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function RA(t,e){t.uniform1iv(this.addr,e)}function CA(t,e){t.uniform2iv(this.addr,e)}function PA(t,e){t.uniform3iv(this.addr,e)}function LA(t,e){t.uniform4iv(this.addr,e)}function NA(t,e){t.uniform1uiv(this.addr,e)}function IA(t,e){t.uniform2uiv(this.addr,e)}function DA(t,e){t.uniform3uiv(this.addr,e)}function UA(t,e){t.uniform4uiv(this.addr,e)}function FA(t,e,n){const i=this.cache,r=e.length,s=Cc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Pc(u1):o=l1;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function OA(t,e,n){const i=this.cache,r=e.length,s=Cc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||h1,s[o])}function kA(t,e,n){const i=this.cache,r=e.length,s=Cc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Pc(c1):o=d1;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function BA(t,e,n){const i=this.cache,r=e.length,s=Cc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||f1,s[o])}function zA(t){switch(t){case 5126:return yA;case 35664:return SA;case 35665:return wA;case 35666:return EA;case 35674:return TA;case 35675:return AA;case 35676:return bA;case 5124:case 35670:return RA;case 35667:case 35671:return CA;case 35668:case 35672:return PA;case 35669:case 35673:return LA;case 5125:return NA;case 36294:return IA;case 36295:return DA;case 36296:return UA;case 35678:case 36198:case 36298:case 36306:case 35682:return FA;case 35679:case 36299:case 36307:return OA;case 35680:case 36300:case 36308:case 36293:return kA;case 36289:case 36303:case 36311:case 36292:return BA}}class HA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=MA(n.type)}}class GA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=zA(n.type)}}class VA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Df=/(\w+)(\])?(\[|\.)?/g;function wg(t,e){t.seq.push(e),t.map[e.id]=e}function WA(t,e,n){const i=t.name,r=i.length;for(Df.lastIndex=0;;){const s=Df.exec(i),o=Df.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){wg(n,u===void 0?new HA(a,t,e):new GA(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new VA(a),wg(n,h)),n=h}}}class Tu{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);WA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Eg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const XA=37297;let YA=0;function qA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Tg=new st;function $A(t){pt._getMatrix(Tg,pt.workingColorSpace,t);const e=`mat3( ${Tg.elements.map(n=>n.toFixed(4))} )`;switch(pt.getTransfer(t)){case tc:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ag(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+qA(t.getShaderSource(e),a)}else return s}function KA(t,e){const n=$A(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ZA={[Ip]:"Linear",[Dp]:"Reinhard",[Up]:"Cineon",[Tc]:"ACESFilmic",[Op]:"AgX",[kp]:"Neutral",[Fp]:"Custom"};function JA(t,e){const n=ZA[e];return n===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ql=new B;function QA(){pt.getLuminanceCoefficients(Ql);const t=Ql.x.toFixed(4),e=Ql.y.toFixed(4),n=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function eb(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function tb(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function oa(t){return t!==""}function bg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dd(t){return t.replace(nb,ib)}function ib(t,e){const n=lt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dd(n)}const rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cg(t){return t.replace(rb,sb)}function sb(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const ob={[xu]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function ab(t){return ob[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lb={[Va]:"ENVMAP_MODE_REFRACTION"};function ub(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":lb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cb={[Ec]:"ENVMAP_BLENDING_MULTIPLY",[gS]:"ENVMAP_BLENDING_MIX",[vS]:"ENVMAP_BLENDING_ADD"};function fb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":cb[t.combine]||"ENVMAP_BLENDING_NONE"}function hb(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=ab(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=ub(n),h=fb(n),d=jA(n),p=eb(s),m=r.createProgram();let y,g,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(oa).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(oa).join(`
`),g.length>0&&(g+=`
`)):(y=[Pg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),g=[Pg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==or?"#define TONE_MAPPING":"",n.toneMapping!==or?lt.tonemapping_pars_fragment:"",n.toneMapping!==or?JA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,KA("linearToOutputTexel",n.outputColorSpace),QA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(oa).join(`
`)),o=Dd(o),o=bg(o,n),o=Rg(o,n),a=Dd(a),a=bg(a,n),a=Rg(a,n),o=Cg(o),a=Cg(a),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",n.glslVersion===L0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===L0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=f+y+o,x=f+g+a,M=Eg(r,r.VERTEX_SHADER,v),S=Eg(r,r.FRAGMENT_SHADER,x);r.attachShader(m,M),r.attachShader(m,S),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(A){if(t.debug.checkShaderErrors){const R=r.getProgramInfoLog(m)||"",I=r.getShaderInfoLog(M)||"",O=r.getShaderInfoLog(S)||"",N=R.trim(),D=I.trim(),X=O.trim();let G=!0,H=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,M,S);else{const z=Ag(r,M,"vertex"),W=Ag(r,S,"fragment");xt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+z+`
`+W)}else N!==""?rt("WebGLProgram: Program Info Log:",N):(D===""||X==="")&&(H=!1);H&&(A.diagnostics={runnable:G,programLog:N,vertexShader:{log:D,prefix:y},fragmentShader:{log:X,prefix:g}})}r.deleteShader(M),r.deleteShader(S),_=new Tu(r,m),w=tb(r,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,XA)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=YA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}let db=0;class pb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new mb(e),n.set(e,i)),i}}class mb{constructor(e){this.id=db++,this.code=e,this.usedTimes=0}}function gb(t){return t===Ms||t===Qu||t===ju}function vb(t,e,n,i,r,s){const o=new Fx,a=new pb,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,P,A,R,I){const O=A.fog,N=R.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||D,X),H=d[_.type];let z=i.precision;_.precision!==null&&(z=i.getMaxPrecision(_.precision),z!==_.precision&&rt("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));const W=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,$=W!==void 0?W.length:0;let _e=0;N.morphAttributes.position!==void 0&&(_e=1),N.morphAttributes.normal!==void 0&&(_e=2),N.morphAttributes.color!==void 0&&(_e=3);let ze,Y,K,de;if(H){const be=ki[H];ze=be.vertexShader,Y=be.fragmentShader}else{ze=_.vertexShader,Y=_.fragmentShader;const be=a.getVertexShaderStage(_),at=a.getFragmentShaderStage(_);a.update(_,be,at),K=be.id,de=at.id}const ye=t.getRenderTarget(),ce=t.state.buffers.depth.getReversed(),Se=R.isInstancedMesh===!0,tt=R.isBatchedMesh===!0,Ge=!!_.map,je=!!_.matcap,U=!!G,oe=U&&G.isPMREMTexture===!0,ve=!!_.aoMap,ie=!!_.lightMap,fe=!!_.bumpMap&&_.wireframe===!1,Ee=!!_.normalMap,Ze=!!_.displacementMap,ne=!!_.emissiveMap,Le=!!_.metalnessMap,Oe=!!_.roughnessMap,He=_.anisotropy>0,C=_.clearcoat>0,ge=_.diffuseRoughness>0,Me=_.dispersion>0,Re=_.retroreflectivity>0,le=_.iridescence>0,Je=_.sheen>0,xe=_.transmission>0,Ke=He&&!!_.anisotropyMap,L=C&&!!_.clearcoatMap,E=C&&!!_.clearcoatNormalMap,Z=C&&!!_.clearcoatRoughnessMap,he=ge&&!!_.diffuseRoughnessMap,ue=le&&!!_.iridescenceMap,Pe=le&&!!_.iridescenceThicknessMap,Ne=Je&&!!_.sheenColorMap,re=Je&&!!_.sheenRoughnessMap,ae=!!_.specularMap,Ae=!!_.specularColorMap,F=!!_.specularIntensityMap,se=xe&&!!_.transmissionMap,te=xe&&!!_.thicknessMap,Ie=!!_.gradientMap,Ce=!!_.alphaMap,k=_.alphaTest>0,j=!!_.alphaHash,pe=!!_.extensions;let q=or;_.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(q=t.toneMapping);const we=oe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,We={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:ze,fragmentShader:Y,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:tt,batchingColor:tt&&R._colorsTexture!==null,instancing:Se,instancingColor:Se&&R.instanceColor!==null,instancingMorph:Se&&R.morphTexture!==null,outputColorSpace:ye===null?t.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ge,matcap:je,envMap:U,envMapMode:U&&G.mapping,envMapPMREM:oe,envMapMaxLod:oe?we.length-1:null,envMapSize:oe?we[0].width:null,aoMap:ve,lightMap:ie,bumpMap:fe,normalMap:Ee,displacementMap:Ze,emissiveMap:ne,normalMapObjectSpace:Ee&&_.normalMapType===MS,normalMapTangentSpace:Ee&&_.normalMapType===xo,packedNormalMap:Ee&&_.normalMapType===xo&&gb(_.normalMap.format),metalnessMap:Le,roughnessMap:Oe,anisotropy:He,anisotropyMap:Ke,clearcoat:C,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:Z,diffuseRoughness:ge,diffuseRoughnessMap:he,dispersion:Me,retroreflection:Re,iridescence:le,iridescenceMap:ue,iridescenceThicknessMap:Pe,sheen:Je,sheenColorMap:Ne,sheenRoughnessMap:re,specularMap:ae,specularColorMap:Ae,specularIntensityMap:F,transmission:xe,transmissionMap:se,thicknessMap:te,gradientMap:Ie,opaque:_.transparent===!1&&_.blending===xa&&_.alphaToCoverage===!1,alphaMap:Ce,alphaTest:k,alphaHash:j,combine:_.combine,mapUv:Ge&&p(_.map.channel),aoMapUv:ve&&p(_.aoMap.channel),lightMapUv:ie&&p(_.lightMap.channel),bumpMapUv:fe&&p(_.bumpMap.channel),normalMapUv:Ee&&p(_.normalMap.channel),displacementMapUv:Ze&&p(_.displacementMap.channel),emissiveMapUv:ne&&p(_.emissiveMap.channel),metalnessMapUv:Le&&p(_.metalnessMap.channel),roughnessMapUv:Oe&&p(_.roughnessMap.channel),anisotropyMapUv:Ke&&p(_.anisotropyMap.channel),clearcoatMapUv:L&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&p(_.sheenRoughnessMap.channel),specularMapUv:ae&&p(_.specularMap.channel),specularColorMapUv:Ae&&p(_.specularColorMap.channel),specularIntensityMapUv:F&&p(_.specularIntensityMap.channel),transmissionMapUv:se&&p(_.transmissionMap.channel),thicknessMapUv:te&&p(_.thicknessMap.channel),alphaMapUv:Ce&&p(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ee||He),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(Ge||Ce),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&Ee===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ce,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:_e,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:I.filter(be=>be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:q,decodeVideoTexture:Ge&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===St,decodeVideoTextureEmissive:ne&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===St,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Qn,flipSided:_.side===Pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:pe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&_.extensions.multiDraw===!0||tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function y(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)w.push(P),w.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(w,_),f(w,_),w.push(t.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function f(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const w=d[_.type];let P;if(w){const A=ki[w];P=Ja.clone(A.uniforms)}else P=_.uniforms;return P}function x(_,w){let P=c.get(w);return P!==void 0?++P.usedTimes:(P=new hb(t,w,_,r),u.push(P),c.set(w,P)),P}function M(_){if(--_.usedTimes===0){const w=u.indexOf(_);u[w]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:x,releaseProgram:M,releaseShaderCache:S,programs:u,dispose:T}}function _b(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function xb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Lg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ng(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,m,y,g,f){let v=t[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:f},t[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=m,v.materialVariant=o(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=g,v.group=f),e++,v}function l(d,p,m,y,g,f,v){v.reversedDepth===!0&&(g=-g);const x=a(d,p,m,y,g,f);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):n.push(x)}function u(d,p,m,y,g,f){const v=a(d,p,m,y,g,f);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):n.unshift(v)}function c(d,p){n.length>1&&n.sort(d||xb),i.length>1&&i.sort(p||Lg),r.length>1&&r.sort(p||Lg)}function h(){for(let d=e,p=t.length;d<p;d++){const m=t[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function Mb(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Ng,t.set(i,[o])):r>=s.length?(o=new Ng,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function yb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new B,color:new Qe};break;case"SpotLight":n={position:new B,direction:new B,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":n={color:new Qe,position:new B,halfWidth:new B,halfHeight:new B};break}return t[e.id]=n,n}}}function Sb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let wb=0;function Eb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Tb(t){const e=new yb,n=Sb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new B);const r=new B,s=new Et,o=new Et;function a(u){let c=0,h=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,m=0,y=0,g=0,f=0,v=0,x=0,M=0,S=0,T=0,_=0,w=0,P=0,A=0;u.sort(Eb);for(let I=0,O=u.length;I<O;I++){const N=u[I],D=N.color,X=N.intensity,G=N.distance;let H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ms?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=D.r*X,h+=D.g*X,d+=D.b*X;else if(N.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(N.sh.coefficients[z],X);A++}else if(N.isSunLight){const z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const W=N.shadow,$=n.get(N);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=H;const _e=W.getViewportCount();for(let ze=0;ze<_e;ze++)i.sunShadowMatrix[y+ze]=W.getMatrix(ze),i.sunShadowCascade[y+ze]=W._cascadeData[ze];y+=_e,m++}i.sun[p]=z,p++}else if(N.isDirectionalLight){const z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const W=N.shadow,$=n.get(N);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,i.directionalShadow[g]=$,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=N.shadow.matrix,S++}i.directional[g]=z,g++}else if(N.isSpotLight){const z=e.get(N);z.position.setFromMatrixPosition(N.matrixWorld),z.color.copy(D).multiplyScalar(X),z.distance=G,z.coneCos=Math.cos(N.angle),z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),z.decay=N.decay,i.spot[v]=z;const W=N.shadow;if(N.map&&(i.spotLightMap[w]=N.map,w++,W.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[v]=W.matrix,N.castShadow){const $=n.get(N);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=H,_++}v++}else if(N.isRectAreaLight){const z=e.get(N);z.color.copy(D).multiplyScalar(X),z.halfWidth.set(N.width*.5,0,0),z.halfHeight.set(0,N.height*.5,0),i.rectArea[x]=z,x++}else if(N.isPointLight){const z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),z.distance=N.distance,z.decay=N.decay,N.castShadow){const W=N.shadow,$=n.get(N);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,i.pointShadow[f]=$,i.pointShadowMap[f]=H,i.pointShadowMatrix[f]=N.shadow.matrix,T++}i.point[f]=z,f++}else if(N.isHemisphereLight){const z=e.get(N);z.skyColor.copy(N.color).multiplyScalar(X),z.groundColor.copy(N.groundColor).multiplyScalar(X),i.hemi[M]=z,M++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const R=i.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==f||R.spotLength!==v||R.rectAreaLength!==x||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==S||R.numPointShadows!==T||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=x,i.point.length=f,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,R.sunLength=p,R.directionalLength=g,R.pointLength=f,R.spotLength=v,R.rectAreaLength=x,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=S,R.numPointShadows=T,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=A,i.version=wb++)}function l(u,c){let h=0,d=0,p=0,m=0,y=0,g=0;const f=c.matrixWorldInverse;for(let v=0,x=u.length;v<x;v++){const M=u[v];if(M.isSunLight){const S=i.sun[h];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(f),h++}else if(M.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(f),d++}else if(M.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(f),m++}else if(M.isRectAreaLight){const S=i.rectArea[y];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),o.identity(),s.copy(M.matrixWorld),s.premultiply(f),o.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){const S=i.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const S=i.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(f),g++}}}return{setup:a,setupView:l,state:i}}function Ig(t){const e=new Tb(t),n=[],i=[],r=[];function s(h){c.camera=h,n.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):n.push(h)}function a(h){i.push(h)}function l(){e.setup(n),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function u(h){e.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function Ab(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Ig(t),e.set(r,[a])):s>=o.length?(a=new Ig(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const bb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rb=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cb=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Pb=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Dg=new Et,qo=new B,Uf=new B;function Lb(t,e,n){let i=new qa;const r=new me,s=new me,o=new Ft,a=new Ww,l=new Xw,u={},c=n.maxTextureSize,h={[Wr]:Pn,[Pn]:Wr,[Qn]:Qn},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:bb,fragmentShader:Rb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new jt;m.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new et(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let f=this.type;this.render=function(T,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===yx&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xu);const P=t.getRenderTarget(),A=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),I=t.state;I.setBlending(ds),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const O=f!==this.type;O&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(D=>D.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,D=T.length;N<D;N++){const X=T[N],G=X.shadow;if(G===void 0){rt("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const H=G.getFrameExtents();r.multiply(H),s.copy(G.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/H.x),r.x=s.x*H.x,G.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/H.y),r.y=s.y*H.y,G.mapSize.y=s.y));const z=t.state.buffers.depth.getReversed();if(G.camera._reversedDepth=z,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ra){if(X.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Nn(r.x,r.y,{format:Ms,type:Ln,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new Mo(r.x,r.y,bi),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=Xr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=un,G.map.depthTexture.magFilter=un}else X.isPointLight?(G.map=new sm(r.x),G.map.depthTexture=new Vx(r.x,Vi)):(G.map=new Nn(r.x,r.y),G.map.depthTexture=new Mo(r.x,r.y,Vi)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=Xr,this.type===xu?(G.map.depthTexture.compareFunction=z?Nx:Lx,G.map.depthTexture.minFilter=Bn,G.map.depthTexture.magFilter=Bn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=un,G.map.depthTexture.magFilter=un);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const W=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,w);const $=G.camera.layers.mask&4294967294?G.camera.layers:w.layers;for(let _e=0;_e<W;_e++){const ze=G.getCamera(_e);if(X.isPointLight){const Y=G.camera,K=G.matrix,de=X.distance||Y.far;de!==Y.far&&(Y.far=de,Y.updateProjectionMatrix()),qo.setFromMatrixPosition(X.matrixWorld),Y.position.copy(qo),Uf.copy(Y.position),Uf.add(Cb[_e]),Y.up.copy(Pb[_e]),Y.lookAt(Uf),Y.updateMatrixWorld(),K.makeTranslation(-qo.x,-qo.y,-qo.z),Dg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Dg,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)t.setRenderTarget(G.map,_e),t.clear();else{_e===0&&(t.setRenderTarget(G.map),t.clear());const Y=G.getViewport(_e);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),I.viewport(o)}i=G.getFrustum(_e),M(_,w,ze,X,$,this.type)}G.isPointLightShadow!==!0&&this.type===ra&&v(G,w),G.needsUpdate=!1}f=this.type,g.needsUpdate=!1,t.setRenderTarget(P,A,R)};function v(T,_){const w=e.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Nn(r.x,r.y,{format:Ms,type:Ln}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(_,null,w,d,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(_,null,w,p,y,null)}function x(T,_,w,P){let A=null;const R=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)A=R;else if(A=w.isPointLight===!0?l:a,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const I=A.uuid,O=_.uuid;let N=u[I];N===void 0&&(N={},u[I]=N);let D=N[O];D===void 0&&(D=A.clone(),N[O]=D,_.addEventListener("dispose",S)),A=D}if(A.visible=_.visible,A.wireframe=_.wireframe,P===ra?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:h[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const I=t.properties.get(A);I.light=w}return A}function M(T,_,w,P,A,R){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===ra)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const N=e.update(T),D=T.material;if(Array.isArray(D)){const X=N.groups;for(let G=0,H=X.length;G<H;G++){const z=X[G],W=D[z.materialIndex];if(W&&W.visible){const $=x(T,W,P,R);T.onBeforeShadow(t,T,_,w,N,$,z),t.renderBufferDirect(w,null,N,$,T,z),T.onAfterShadow(t,T,_,w,N,$,z)}}}else if(D.visible){const X=x(T,D,P,R);T.onBeforeShadow(t,T,_,w,N,X,null),t.renderBufferDirect(w,null,N,X,T,null),T.onAfterShadow(t,T,_,w,N,X,null)}}const O=T.children;for(let N=0,D=O.length;N<D;N++)M(O[N],_,w,P,A,R)}function S(T){T.target.removeEventListener("dispose",S);for(const w in u){const P=u[w],A=T.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function Nb(t,e){function n(){let F=!1;const se=new Ft;let te=null;const Ie=new Ft(0,0,0,0);return{setMask:function(Ce){te!==Ce&&!F&&(t.colorMask(Ce,Ce,Ce,Ce),te=Ce)},setLocked:function(Ce){F=Ce},setClear:function(Ce,k,j,pe,q){q===!0&&(Ce*=pe,k*=pe,j*=pe),se.set(Ce,k,j,pe),Ie.equals(se)===!1&&(t.clearColor(Ce,k,j,pe),Ie.copy(se))},reset:function(){F=!1,te=null,Ie.set(-1,0,0,0)}}}function i(){let F=!1,se=!1,te=null,Ie=null,Ce=null;return{setReversed:function(k){if(se!==k){const j=e.get("EXT_clip_control");k?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),se=k;const pe=Ce;Ce=null,this.setClear(pe)}},getReversed:function(){return se},setTest:function(k){k?ce(t.DEPTH_TEST):Se(t.DEPTH_TEST)},setMask:function(k){te!==k&&!F&&(t.depthMask(k),te=k)},setFunc:function(k){if(se&&(k=LS[k]),Ie!==k){switch(k){case Wh:t.depthFunc(t.NEVER);break;case Xh:t.depthFunc(t.ALWAYS);break;case Yh:t.depthFunc(t.LESS);break;case Ga:t.depthFunc(t.LEQUAL);break;case qh:t.depthFunc(t.EQUAL);break;case $h:t.depthFunc(t.GEQUAL);break;case Kh:t.depthFunc(t.GREATER);break;case Zh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ie=k}},setLocked:function(k){F=k},setClear:function(k){Ce!==k&&(Ce=k,se&&(k=1-k),t.clearDepth(k))},reset:function(){F=!1,te=null,Ie=null,Ce=null,se=!1}}}function r(){let F=!1,se=null,te=null,Ie=null,Ce=null,k=null,j=null,pe=null,q=null;return{setTest:function(we){F||(we?ce(t.STENCIL_TEST):Se(t.STENCIL_TEST))},setMask:function(we){se!==we&&!F&&(t.stencilMask(we),se=we)},setFunc:function(we,We,be){(te!==we||Ie!==We||Ce!==be)&&(t.stencilFunc(we,We,be),te=we,Ie=We,Ce=be)},setOp:function(we,We,be){(k!==we||j!==We||pe!==be)&&(t.stencilOp(we,We,be),k=we,j=We,pe=be)},setLocked:function(we){F=we},setClear:function(we){q!==we&&(t.clearStencil(we),q=we)},reset:function(){F=!1,se=null,te=null,Ie=null,Ce=null,k=null,j=null,pe=null,q=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},d={},p=new WeakMap,m=[],y=null,g=!1,f=null,v=null,x=null,M=null,S=null,T=null,_=null,w=new Qe(0,0,0),P=0,A=!1,R=null,I=null,O=null,N=null,D=null;const X=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,H=0;const z=t.getParameter(t.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=H>=2);let W=null,$={};const _e=t.getParameter(t.SCISSOR_BOX),ze=t.getParameter(t.VIEWPORT),Y=new Ft().fromArray(_e),K=new Ft().fromArray(ze);function de(F,se,te,Ie){const Ce=new Uint8Array(4),k=t.createTexture();t.bindTexture(F,k),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let j=0;j<te;j++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,Ie,0,t.RGBA,t.UNSIGNED_BYTE,Ce):t.texImage2D(se+j,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ce);return k}const ye={};ye[t.TEXTURE_2D]=de(t.TEXTURE_2D,t.TEXTURE_2D,1),ye[t.TEXTURE_CUBE_MAP]=de(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[t.TEXTURE_2D_ARRAY]=de(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ye[t.TEXTURE_3D]=de(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(t.DEPTH_TEST),o.setFunc(Ga),fe(!1),Ee(R0),ce(t.CULL_FACE),ve(ds);function ce(F){c[F]!==!0&&(t.enable(F),c[F]=!0)}function Se(F){c[F]!==!1&&(t.disable(F),c[F]=!1)}function tt(F,se){return d[F]!==se?(t.bindFramebuffer(F,se),d[F]=se,F===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=se),F===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=se),!0):!1}function Ge(F,se){let te=m,Ie=!1;if(F){te=p.get(se),te===void 0&&(te=[],p.set(se,te));const Ce=F.textures;if(te.length!==Ce.length||te[0]!==t.COLOR_ATTACHMENT0){for(let k=0,j=Ce.length;k<j;k++)te[k]=t.COLOR_ATTACHMENT0+k;te.length=Ce.length,Ie=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,Ie=!0);Ie&&t.drawBuffers(te)}function je(F){return y!==F?(t.useProgram(F),y=F,!0):!1}const U={[Bs]:t.FUNC_ADD,[jy]:t.FUNC_SUBTRACT,[eS]:t.FUNC_REVERSE_SUBTRACT};U[tS]=t.MIN,U[nS]=t.MAX;const oe={[iS]:t.ZERO,[rS]:t.ONE,[sS]:t.SRC_COLOR,[Sx]:t.SRC_ALPHA,[fS]:t.SRC_ALPHA_SATURATE,[uS]:t.DST_COLOR,[aS]:t.DST_ALPHA,[oS]:t.ONE_MINUS_SRC_COLOR,[wx]:t.ONE_MINUS_SRC_ALPHA,[cS]:t.ONE_MINUS_DST_COLOR,[lS]:t.ONE_MINUS_DST_ALPHA,[hS]:t.CONSTANT_COLOR,[dS]:t.ONE_MINUS_CONSTANT_COLOR,[pS]:t.CONSTANT_ALPHA,[mS]:t.ONE_MINUS_CONSTANT_ALPHA};function ve(F,se,te,Ie,Ce,k,j,pe,q,we){if(F===ds){g===!0&&(Se(t.BLEND),g=!1);return}if(g===!1&&(ce(t.BLEND),g=!0),F!==Qy){if(F!==f||we!==A){if((v!==Bs||S!==Bs)&&(t.blendEquation(t.FUNC_ADD),v=Bs,S=Bs),we)switch(F){case xa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Vh:t.blendFunc(t.ONE,t.ONE);break;case C0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case P0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:xt("WebGLState: Invalid blending: ",F);break}else switch(F){case xa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Vh:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case C0:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case P0:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",F);break}x=null,M=null,T=null,_=null,w.set(0,0,0),P=0,f=F,A=we}return}Ce=Ce||se,k=k||te,j=j||Ie,(se!==v||Ce!==S)&&(t.blendEquationSeparate(U[se],U[Ce]),v=se,S=Ce),(te!==x||Ie!==M||k!==T||j!==_)&&(t.blendFuncSeparate(oe[te],oe[Ie],oe[k],oe[j]),x=te,M=Ie,T=k,_=j),(pe.equals(w)===!1||q!==P)&&(t.blendColor(pe.r,pe.g,pe.b,q),w.copy(pe),P=q),f=F,A=!1}function ie(F,se){F.side===Qn?Se(t.CULL_FACE):ce(t.CULL_FACE);let te=F.side===Pn;se&&(te=!te),fe(te),F.blending===xa&&F.transparent===!1?ve(ds):ve(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Ie=F.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ne(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ce(t.SAMPLE_ALPHA_TO_COVERAGE):Se(t.SAMPLE_ALPHA_TO_COVERAGE)}function fe(F){R!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),R=F)}function Ee(F){F!==Zy?(ce(t.CULL_FACE),F!==I&&(F===R0?t.cullFace(t.BACK):F===Jy?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Se(t.CULL_FACE),I=F}function Ze(F){F!==O&&(G&&t.lineWidth(F),O=F)}function ne(F,se,te){F?(ce(t.POLYGON_OFFSET_FILL),(N!==se||D!==te)&&(N=se,D=te,o.getReversed()&&(se=-se,te=-te),t.polygonOffset(se,te))):Se(t.POLYGON_OFFSET_FILL)}function Le(F){F?ce(t.SCISSOR_TEST):Se(t.SCISSOR_TEST)}function Oe(F){F===void 0&&(F=t.TEXTURE0+X-1),W!==F&&(t.activeTexture(F),W=F)}function He(F,se,te){te===void 0&&(W===null?te=t.TEXTURE0+X-1:te=W);let Ie=$[te];Ie===void 0&&(Ie={type:void 0,texture:void 0},$[te]=Ie),(Ie.type!==F||Ie.texture!==se)&&(W!==te&&(t.activeTexture(te),W=te),t.bindTexture(F,se||ye[F]),Ie.type=F,Ie.texture=se)}function C(){const F=$[W];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ge(){try{t.compressedTexImage2D(...arguments)}catch(F){xt("WebGLState:",F)}}function Me(){try{t.compressedTexImage3D(...arguments)}catch(F){xt("WebGLState:",F)}}function Re(){try{t.texSubImage2D(...arguments)}catch(F){xt("WebGLState:",F)}}function le(){try{t.texSubImage3D(...arguments)}catch(F){xt("WebGLState:",F)}}function Je(){try{t.compressedTexSubImage2D(...arguments)}catch(F){xt("WebGLState:",F)}}function xe(){try{t.compressedTexSubImage3D(...arguments)}catch(F){xt("WebGLState:",F)}}function Ke(){try{t.texStorage2D(...arguments)}catch(F){xt("WebGLState:",F)}}function L(){try{t.texStorage3D(...arguments)}catch(F){xt("WebGLState:",F)}}function E(){try{t.texImage2D(...arguments)}catch(F){xt("WebGLState:",F)}}function Z(){try{t.texImage3D(...arguments)}catch(F){xt("WebGLState:",F)}}function he(F){return h[F]!==void 0?h[F]:t.getParameter(F)}function ue(F,se){h[F]!==se&&(t.pixelStorei(F,se),h[F]=se)}function Pe(F){Y.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),Y.copy(F))}function Ne(F){K.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function re(F,se){let te=u.get(se);te===void 0&&(te=new WeakMap,u.set(se,te));let Ie=te.get(F);Ie===void 0&&(Ie=t.getUniformBlockIndex(se,F.name),t.uniformBlockBinding(se,Ie,Ie),te.set(F,Ie))}function ae(F,se,te){const Ce=u.get(se).get(F);l[Ce]!==te&&(t.bindBufferBase(t.UNIFORM_BUFFER,Ce,te),l[Ce]=te)}function Ae(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},h={},W=null,$={},d={},l={},p=new WeakMap,m=[],y=null,g=!1,f=null,v=null,x=null,M=null,S=null,T=null,_=null,w=new Qe(0,0,0),P=0,A=!1,R=null,I=null,O=null,N=null,D=null,Y.set(0,0,t.canvas.width,t.canvas.height),K.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:Se,bindFramebuffer:tt,drawBuffers:Ge,useProgram:je,setBlending:ve,setMaterial:ie,setFlipSided:fe,setCullFace:Ee,setLineWidth:Ze,setPolygonOffset:ne,setScissorTest:Le,activeTexture:Oe,bindTexture:He,unbindTexture:C,compressedTexImage2D:ge,compressedTexImage3D:Me,texImage2D:E,texImage3D:Z,pixelStorei:ue,getParameter:he,updateUBOMapping:re,uniformBlockBinding:ae,texStorage2D:Ke,texStorage3D:L,texSubImage2D:Re,texSubImage3D:le,compressedTexSubImage2D:Je,compressedTexSubImage3D:xe,scissor:Pe,viewport:Ne,reset:Ae}}function Ib(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new me,c=new WeakMap,h=new Set;let d;const p=new WeakMap,m=new Set,y=new FinalizationRegistry(L=>m.delete(L));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,E){return g?new OffscreenCanvas(L,E):nc("canvas")}function v(L,E,Z){let he=1;const ue=Ke(L);if((ue.width>Z||ue.height>Z)&&(he=Z/Math.max(ue.width,ue.height)),he<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Pe=Math.floor(he*ue.width),Ne=Math.floor(he*ue.height);d===void 0&&(d=f(Pe,Ne));const re=E?f(Pe,Ne):d;return re.width=Pe,re.height=Ne,re.getContext("2d").drawImage(L,0,0,Pe,Ne),rt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Pe+"x"+Ne+")."),re}else return"data"in L&&rt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),L;return L}function x(L){return L.generateMipmaps}function M(L){t.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function T(L,E,Z,he,ue,Pe=!1){if(L!==null){if(t[L]!==void 0)return t[L];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ne;he&&(Ne=e.get("EXT_texture_norm16"),Ne||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=E;if(E===t.RED&&(Z===t.FLOAT&&(re=t.R32F),Z===t.HALF_FLOAT&&(re=t.R16F),Z===t.UNSIGNED_BYTE&&(re=t.R8),Z===t.UNSIGNED_SHORT&&Ne&&(re=Ne.R16_EXT),Z===t.SHORT&&Ne&&(re=Ne.R16_SNORM_EXT)),E===t.RED_INTEGER&&(Z===t.UNSIGNED_BYTE&&(re=t.R8UI),Z===t.UNSIGNED_SHORT&&(re=t.R16UI),Z===t.UNSIGNED_INT&&(re=t.R32UI),Z===t.BYTE&&(re=t.R8I),Z===t.SHORT&&(re=t.R16I),Z===t.INT&&(re=t.R32I)),E===t.RG&&(Z===t.FLOAT&&(re=t.RG32F),Z===t.HALF_FLOAT&&(re=t.RG16F),Z===t.UNSIGNED_BYTE&&(re=t.RG8),Z===t.UNSIGNED_SHORT&&Ne&&(re=Ne.RG16_EXT),Z===t.SHORT&&Ne&&(re=Ne.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(Z===t.UNSIGNED_BYTE&&(re=t.RG8UI),Z===t.UNSIGNED_SHORT&&(re=t.RG16UI),Z===t.UNSIGNED_INT&&(re=t.RG32UI),Z===t.BYTE&&(re=t.RG8I),Z===t.SHORT&&(re=t.RG16I),Z===t.INT&&(re=t.RG32I)),E===t.RGB_INTEGER&&(Z===t.UNSIGNED_BYTE&&(re=t.RGB8UI),Z===t.UNSIGNED_SHORT&&(re=t.RGB16UI),Z===t.UNSIGNED_INT&&(re=t.RGB32UI),Z===t.BYTE&&(re=t.RGB8I),Z===t.SHORT&&(re=t.RGB16I),Z===t.INT&&(re=t.RGB32I)),E===t.RGBA_INTEGER&&(Z===t.UNSIGNED_BYTE&&(re=t.RGBA8UI),Z===t.UNSIGNED_SHORT&&(re=t.RGBA16UI),Z===t.UNSIGNED_INT&&(re=t.RGBA32UI),Z===t.BYTE&&(re=t.RGBA8I),Z===t.SHORT&&(re=t.RGBA16I),Z===t.INT&&(re=t.RGBA32I)),E===t.RGB&&(Z===t.UNSIGNED_SHORT&&Ne&&(re=Ne.RGB16_EXT),Z===t.SHORT&&Ne&&(re=Ne.RGB16_SNORM_EXT),Z===t.UNSIGNED_INT_5_9_9_9_REV&&(re=t.RGB9_E5),Z===t.UNSIGNED_INT_10F_11F_11F_REV&&(re=t.R11F_G11F_B10F)),E===t.RGBA){const ae=Pe?tc:pt.getTransfer(ue);Z===t.FLOAT&&(re=t.RGBA32F),Z===t.HALF_FLOAT&&(re=t.RGBA16F),Z===t.UNSIGNED_BYTE&&(re=ae===St?t.SRGB8_ALPHA8:t.RGBA8),Z===t.UNSIGNED_SHORT&&Ne&&(re=Ne.RGBA16_EXT),Z===t.SHORT&&Ne&&(re=Ne.RGBA16_SNORM_EXT),Z===t.UNSIGNED_SHORT_4_4_4_4&&(re=t.RGBA4),Z===t.UNSIGNED_SHORT_5_5_5_1&&(re=t.RGB5_A1)}return(re===t.R16F||re===t.R32F||re===t.RG16F||re===t.RG32F||re===t.RGBA16F||re===t.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(L,E){let Z;return L?E===null||E===Vi||E===_o?Z=t.DEPTH24_STENCIL8:E===bi?Z=t.DEPTH32F_STENCIL8:E===Xa&&(Z=t.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Vi||E===_o?Z=t.DEPTH_COMPONENT24:E===bi?Z=t.DEPTH_COMPONENT32F:E===Xa&&(Z=t.DEPTH_COMPONENT16),Z}function w(L,E){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==un&&L.minFilter!==Bn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function P(L){const E=new WeakRef(L);i.get(L).__ref=E,m.add(E),y.register(L,E,E)}function A(L){const E=i.get(L).__ref;E!==void 0&&(m.delete(E),y.unregister(E))}function R(L){O(L.target)}function I(L){N(L.target)}function O(L){L.removeEventListener("dispose",R),A(L),X(L),L.isVideoTexture&&c.delete(L),L.isHTMLTexture&&h.delete(L)}function N(L){L.removeEventListener("dispose",I),A(L),H(L)}function D(){for(const L of m){const E=L.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):O(E))}m.clear(),h.clear()}function X(L){const E=i.get(L);if(E.__webglInit===void 0)return;const Z=L.source,he=p.get(Z);if(he){const ue=he[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&G(L),Object.keys(he).length===0&&p.delete(Z)}i.remove(L)}function G(L){const E=i.get(L);t.deleteTexture(E.__webglTexture);const Z=L.source,he=p.get(Z);delete he[E.__cacheKey],o.memory.textures--}function H(L){const E=i.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();const Z=L.depthTexture;if(Z&&Z.renderTarget===L&&O(Z),L.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(E.__webglFramebuffer[ue]))for(let Pe=0;Pe<E.__webglFramebuffer[ue].length;Pe++)t.deleteFramebuffer(E.__webglFramebuffer[ue][Pe]);else t.deleteFramebuffer(E.__webglFramebuffer[ue]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[ue])}else{if(Array.isArray(E.__webglFramebuffer))for(let ue=0;ue<E.__webglFramebuffer.length;ue++)t.deleteFramebuffer(E.__webglFramebuffer[ue]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ue=0;ue<E.__webglColorRenderbuffer.length;ue++)E.__webglColorRenderbuffer[ue]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[ue]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const he=L.textures;for(let ue=0,Pe=he.length;ue<Pe;ue++){const Ne=i.get(he[ue]);Ne.__webglTexture&&(t.deleteTexture(Ne.__webglTexture),o.memory.textures--),i.remove(he[ue])}i.remove(L)}let z=0;function W(){z=0}function $(){return z}function _e(L){z=L}function ze(){const L=z;return L>=r.maxTextures&&rt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,L}function Y(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function K(L,E){const Z=i.get(L);if(L.isVideoTexture&&Je(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){const he=L.image;if(he===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(Z,L,E);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,Z.__webglTexture,t.TEXTURE0+E)}function de(L,E){const Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){ie(Z,L,E);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,Z.__webglTexture,t.TEXTURE0+E)}function ye(L,E){const Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){ie(Z,L,E);return}n.bindTexture(t.TEXTURE_3D,Z.__webglTexture,t.TEXTURE0+E)}function ce(L,E){const Z=i.get(L);if(L.version>0&&Z.__version!==L.version){fe(Z,L,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture,t.TEXTURE0+E)}const Se={[Wa]:t.REPEAT,[rr]:t.CLAMP_TO_EDGE,[Jh]:t.MIRRORED_REPEAT},tt={[un]:t.NEAREST,[_S]:t.NEAREST_MIPMAP_NEAREST,[Tl]:t.NEAREST_MIPMAP_LINEAR,[Bn]:t.LINEAR,[of]:t.LINEAR_MIPMAP_NEAREST,[Nr]:t.LINEAR_MIPMAP_LINEAR},Ge={[SS]:t.NEVER,[Ix]:t.ALWAYS,[wS]:t.LESS,[Lx]:t.LEQUAL,[ES]:t.EQUAL,[Nx]:t.GEQUAL,[TS]:t.GREATER,[AS]:t.NOTEQUAL};function je(L,E){if(E.type===bi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Bn||E.magFilter===of||E.magFilter===Tl||E.magFilter===Nr||E.minFilter===Bn||E.minFilter===of||E.minFilter===Tl||E.minFilter===Nr)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(L,t.TEXTURE_WRAP_S,Se[E.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,Se[E.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,Se[E.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,tt[E.magFilter]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,tt[E.minFilter]),E.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,Ge[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===un||E.minFilter!==Tl&&E.minFilter!==Nr||E.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function U(L,E){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",R),P(E));const he=E.source;let ue=p.get(he);ue===void 0&&(ue={},p.set(he,ue));const Pe=Y(E);if(Pe!==L.__cacheKey){ue[Pe]===void 0&&(ue[Pe]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ue[Pe].usedTimes++;const Ne=ue[L.__cacheKey];Ne!==void 0&&(ue[L.__cacheKey].usedTimes--,Ne.usedTimes===0&&G(E)),L.__cacheKey=Pe,L.__webglTexture=ue[Pe].texture}return Z}function oe(L,E,Z){return Math.floor(Math.floor(L/Z)/E)}function ve(L,E,Z,he){const Pe=L.updateRanges;if(Pe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,Z,he,E.data);else{Pe.sort((F,se)=>F.start-se.start);let Ne=0;for(let F=1;F<Pe.length;F++){const se=Pe[Ne],te=Pe[F],Ie=se.start+se.count,Ce=oe(te.start,E.width,4),k=oe(se.start,E.width,4);te.start<=Ie+1&&Ce===k&&oe(te.start+te.count-1,E.width,4)===Ce?se.count=Math.max(se.count,te.start+te.count-se.start):(++Ne,Pe[Ne]=te)}Pe.length=Ne+1;const re=n.getParameter(t.UNPACK_ROW_LENGTH),ae=n.getParameter(t.UNPACK_SKIP_PIXELS),Ae=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let F=0,se=Pe.length;F<se;F++){const te=Pe[F],Ie=Math.floor(te.start/4),Ce=Math.ceil(te.count/4),k=Ie%E.width,j=Math.floor(Ie/E.width),pe=Ce,q=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,k),n.pixelStorei(t.UNPACK_SKIP_ROWS,j),n.texSubImage2D(t.TEXTURE_2D,0,k,j,pe,q,Z,he,E.data)}L.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,re),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ae),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ae)}}function ie(L,E,Z){let he=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(he=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(he=t.TEXTURE_3D);const ue=U(L,E),Pe=E.source;n.bindTexture(he,L.__webglTexture,t.TEXTURE0+Z);const Ne=i.get(Pe);if(Pe.version!==Ne.__version||ue===!0){if(n.activeTexture(t.TEXTURE0+Z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const q=pt.getPrimaries(pt.workingColorSpace),we=E.colorSpace===Cr?null:pt.getPrimaries(E.colorSpace),We=E.colorSpace===Cr||q===we?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let ae=v(E.image,!1,r.maxTextureSize);ae=xe(E,ae);const Ae=s.convert(E.format,E.colorSpace),F=s.convert(E.type);let se=T(E.internalFormat,Ae,F,E.normalized,E.colorSpace,E.isVideoTexture);je(he,E);let te;const Ie=E.mipmaps,Ce=E.isVideoTexture!==!0,k=Ne.__version===void 0||ue===!0,j=Pe.dataReady,pe=w(E,ae);if(E.isDepthTexture)se=_(E.format===Ir,E.type),k&&(Ce?n.texStorage2D(t.TEXTURE_2D,1,se,ae.width,ae.height):n.texImage2D(t.TEXTURE_2D,0,se,ae.width,ae.height,0,Ae,F,null));else if(E.isDataTexture)if(Ie.length>0){Ce&&k&&n.texStorage2D(t.TEXTURE_2D,pe,se,Ie[0].width,Ie[0].height);for(let q=0,we=Ie.length;q<we;q++)te=Ie[q],Ce?j&&n.texSubImage2D(t.TEXTURE_2D,q,0,0,te.width,te.height,Ae,F,te.data):n.texImage2D(t.TEXTURE_2D,q,se,te.width,te.height,0,Ae,F,te.data);E.generateMipmaps=!1}else Ce?(k&&n.texStorage2D(t.TEXTURE_2D,pe,se,ae.width,ae.height),j&&ve(E,ae,Ae,F)):n.texImage2D(t.TEXTURE_2D,0,se,ae.width,ae.height,0,Ae,F,ae.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ce&&k&&n.texStorage3D(t.TEXTURE_2D_ARRAY,pe,se,Ie[0].width,Ie[0].height,ae.depth);for(let q=0,we=Ie.length;q<we;q++)if(te=Ie[q],E.format!==zi)if(Ae!==null)if(Ce){if(j)if(E.layerUpdates.size>0){const We=dg(te.width,te.height,E.format,E.type);for(const be of E.layerUpdates){const at=te.data.subarray(be*We/te.data.BYTES_PER_ELEMENT,(be+1)*We/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,be,te.width,te.height,1,Ae,at)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,ae.depth,Ae,te.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,q,se,te.width,te.height,ae.depth,0,te.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?j&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,ae.depth,Ae,F,te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,q,se,te.width,te.height,ae.depth,0,Ae,F,te.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ce&&k&&n.texStorage2D(t.TEXTURE_2D,pe,se,Ie[0].width,Ie[0].height);for(let q=0,we=Ie.length;q<we;q++)te=Ie[q],E.format!==zi?Ae!==null?Ce?j&&n.compressedTexSubImage2D(t.TEXTURE_2D,q,0,0,te.width,te.height,Ae,te.data):n.compressedTexImage2D(t.TEXTURE_2D,q,se,te.width,te.height,0,te.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?j&&n.texSubImage2D(t.TEXTURE_2D,q,0,0,te.width,te.height,Ae,F,te.data):n.texImage2D(t.TEXTURE_2D,q,se,te.width,te.height,0,Ae,F,te.data)}else if(E.isDataArrayTexture)if(Ce){if(k&&n.texStorage3D(t.TEXTURE_2D_ARRAY,pe,se,ae.width,ae.height,ae.depth),j)if(E.layerUpdates.size>0){const q=dg(ae.width,ae.height,E.format,E.type);for(const we of E.layerUpdates){const We=ae.data.subarray(we*q/ae.data.BYTES_PER_ELEMENT,(we+1)*q/ae.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,we,ae.width,ae.height,1,Ae,F,We)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ae,F,ae.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,se,ae.width,ae.height,ae.depth,0,Ae,F,ae.data);else if(E.isData3DTexture)Ce?(k&&n.texStorage3D(t.TEXTURE_3D,pe,se,ae.width,ae.height,ae.depth),j&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ae,F,ae.data)):n.texImage3D(t.TEXTURE_3D,0,se,ae.width,ae.height,ae.depth,0,Ae,F,ae.data);else if(E.isFramebufferTexture){if(k)if(Ce)n.texStorage2D(t.TEXTURE_2D,pe,se,ae.width,ae.height);else{let q=ae.width,we=ae.height;for(let We=0;We<pe;We++)n.texImage2D(t.TEXTURE_2D,We,se,q,we,0,Ae,F,null),q>>=1,we>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in t){const q=t.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),ae.parentNode!==q){q.appendChild(ae),h.add(E),q.onpaint=we=>{const We=we.changedElements;for(const be of h)We.includes(be.image)&&(be.needsUpdate=!0)},q.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ae);else{const We=t.RGBA,be=t.RGBA,at=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,We,be,at,ae)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Ce&&k){const q=Ke(Ie[0]);n.texStorage2D(t.TEXTURE_2D,pe,se,q.width,q.height)}for(let q=0,we=Ie.length;q<we;q++)te=Ie[q],Ce?j&&n.texSubImage2D(t.TEXTURE_2D,q,0,0,Ae,F,te):n.texImage2D(t.TEXTURE_2D,q,se,Ae,F,te);E.generateMipmaps=!1}else if(Ce){if(k){const q=Ke(ae);n.texStorage2D(t.TEXTURE_2D,pe,se,q.width,q.height)}j&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ae,F,ae)}else n.texImage2D(t.TEXTURE_2D,0,se,Ae,F,ae);x(E)&&E.mipmapsAutoUpdate===!0&&M(he),Ne.__version=Pe.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function fe(L,E,Z){if(E.image.length!==6)return;const he=U(L,E),ue=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+Z);const Pe=i.get(ue);if(ue.version!==Pe.__version||he===!0){n.activeTexture(t.TEXTURE0+Z);const Ne=pt.getPrimaries(pt.workingColorSpace),re=E.colorSpace===Cr?null:pt.getPrimaries(E.colorSpace),ae=E.colorSpace===Cr||Ne===re?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const Ae=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,se=[];for(let be=0;be<6;be++)!Ae&&!F?se[be]=v(E.image[be],!0,r.maxCubemapSize):se[be]=F?E.image[be].image:E.image[be],se[be]=xe(E,se[be]);const te=se[0],Ie=s.convert(E.format,E.colorSpace),Ce=s.convert(E.type);let k=T(E.internalFormat,Ie,Ce,E.normalized,E.colorSpace);const j=E.isVideoTexture!==!0,pe=Pe.__version===void 0||he===!0,q=ue.dataReady;let we=w(E,te);je(t.TEXTURE_CUBE_MAP,E);let We;if(E.isDepthTexture){if(k=_(E.format===Ir,E.type),pe)if(j)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,k,te.width,te.height);else for(let be=0;be<6;be++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,k,te.width,te.height,0,Ie,Ce,null)}else if(Ae){j&&pe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,we,k,te.width,te.height);for(let be=0;be<6;be++){We=se[be].mipmaps;for(let at=0;at<We.length;at++){const bt=We[at];E.format!==zi?Ie!==null?j?q&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,0,0,bt.width,bt.height,Ie,bt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,k,bt.width,bt.height,0,bt.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,0,0,bt.width,bt.height,Ie,Ce,bt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,at,k,bt.width,bt.height,0,Ie,Ce,bt.data)}}}else{if(We=E.mipmaps,j&&pe){We.length>0&&we++;const be=Ke(se[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,we,k,be.width,be.height)}for(let be=0;be<6;be++)if(F){j?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,se[be].width,se[be].height,Ie,Ce,se[be].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,k,se[be].width,se[be].height,0,Ie,Ce,se[be].data);for(let at=0;at<We.length;at++){const Nt=We[at].image[be].image;j?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,0,0,Nt.width,Nt.height,Ie,Ce,Nt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,k,Nt.width,Nt.height,0,Ie,Ce,Nt.data)}}else{j?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Ie,Ce,se[be]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,k,Ie,Ce,se[be]);for(let at=0;at<We.length;at++){const bt=We[at];j?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,0,0,Ie,Ce,bt.image[be]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,at+1,k,Ie,Ce,bt.image[be])}}}x(E)&&E.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),Pe.__version=ue.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Ee(L,E,Z,he,ue,Pe){const Ne=s.convert(Z.format,Z.colorSpace),re=s.convert(Z.type),ae=T(Z.internalFormat,Ne,re,Z.normalized,Z.colorSpace),Ae=i.get(E),F=i.get(Z);if(F.__renderTarget=E,!Ae.__hasExternalTextures){const se=Math.max(1,E.width>>Pe),te=Math.max(1,E.height>>Pe);ue===t.TEXTURE_3D||ue===t.TEXTURE_2D_ARRAY?n.texImage3D(ue,Pe,ae,se,te,E.depth,0,Ne,re,null):n.texImage2D(ue,Pe,ae,se,te,0,Ne,re,null)}n.bindFramebuffer(t.FRAMEBUFFER,L),le(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,he,ue,F.__webglTexture,0,Re(E)):(ue===t.TEXTURE_2D||ue>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,he,ue,F.__webglTexture,Pe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ze(L,E,Z){if(t.bindRenderbuffer(t.RENDERBUFFER,L),E.depthBuffer){const he=E.depthTexture,ue=he&&he.isDepthTexture?he.type:null,Pe=_(E.stencilBuffer,ue),Ne=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;le(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Re(E),Pe,E.width,E.height):Z?t.renderbufferStorageMultisample(t.RENDERBUFFER,Re(E),Pe,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,Pe,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ne,t.RENDERBUFFER,L)}else{const he=E.textures;for(let ue=0;ue<he.length;ue++){const Pe=he[ue],Ne=s.convert(Pe.format,Pe.colorSpace),re=s.convert(Pe.type),ae=T(Pe.internalFormat,Ne,re,Pe.normalized,Pe.colorSpace);le(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Re(E),ae,E.width,E.height):Z?t.renderbufferStorageMultisample(t.RENDERBUFFER,Re(E),ae,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,ae,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ne(L,E,Z){const he=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(E.depthTexture);ue.__renderTarget=E;const Pe=he?E.depthTexture.image[0]:E.depthTexture.image;(!ue.__webglTexture||Pe.width!==E.width||Pe.height!==E.height)&&(Pe.width=E.width,Pe.height=E.height,E.depthTexture.needsUpdate=!0),he?ce(E.depthTexture,0):K(E.depthTexture,0);const Ne=ue.__webglTexture,re=Re(E),ae=he?t.TEXTURE_CUBE_MAP_POSITIVE_X+Z:t.TEXTURE_2D,Ae=E.depthTexture.format===Ir?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===Xr)le(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Ae,ae,Ne,0,re):t.framebufferTexture2D(t.FRAMEBUFFER,Ae,ae,Ne,0);else if(E.depthTexture.format===Ir)le(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Ae,ae,Ne,0,re):t.framebufferTexture2D(t.FRAMEBUFFER,Ae,ae,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(L){const E=i.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const he=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),he){const ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,he.removeEventListener("dispose",ue)};he.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=he}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(Z)for(let he=0;he<6;he++)ne(E.__webglFramebuffer[he],L,he);else L.texture.mipmaps.length>0?ne(E.__webglFramebuffer[0],L,0):ne(E.__webglFramebuffer,L,0);else if(Z){E.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[he]),E.__webglDepthbuffer[he]===void 0)E.__webglDepthbuffer[he]=t.createRenderbuffer(),Ze(E.__webglDepthbuffer[he],L,!1);else{const ue=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Pe=E.__webglDepthbuffer[he];t.bindRenderbuffer(t.RENDERBUFFER,Pe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,Pe)}}else if(L.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),Ze(E.__webglDepthbuffer,L,!1);else{const ue=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Pe=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Pe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,Pe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Oe(L,E,Z){const he=i.get(L);E!==void 0&&Ee(he.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Z!==void 0&&Le(L)}function He(L){const E=L.texture,Z=i.get(L),he=i.get(E);L.addEventListener("dispose",I),P(L);const ue=L.textures,Pe=L.isWebGLCubeRenderTarget===!0,Ne=ue.length>1;if(Ne||(he.__webglTexture===void 0&&(he.__webglTexture=t.createTexture()),he.__version=E.version,o.memory.textures++),Pe){Z.__webglFramebuffer=[];for(let re=0;re<6;re++)if(E.mipmaps.length>0){Z.__webglFramebuffer[re]=[];for(let ae=0;ae<E.mipmaps.length;ae++)Z.__webglFramebuffer[re][ae]=t.createFramebuffer()}else Z.__webglFramebuffer[re]=t.createFramebuffer()}else{if(E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let re=0;re<E.mipmaps.length;re++)Z.__webglFramebuffer[re]=t.createFramebuffer()}else Z.__webglFramebuffer=t.createFramebuffer();if(Ne)for(let re=0,ae=ue.length;re<ae;re++){const Ae=i.get(ue[re]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=t.createTexture(),o.memory.textures++)}if(L.samples>0&&le(L)===!1){Z.__webglMultisampledFramebuffer=t.createFramebuffer(),Z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let re=0;re<ue.length;re++){const ae=ue[re];Z.__webglColorRenderbuffer[re]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Z.__webglColorRenderbuffer[re]);const Ae=s.convert(ae.format,ae.colorSpace),F=s.convert(ae.type),se=T(ae.internalFormat,Ae,F,ae.normalized,ae.colorSpace,L.isXRRenderTarget===!0),te=Re(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,te,se,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+re,t.RENDERBUFFER,Z.__webglColorRenderbuffer[re])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=t.createRenderbuffer(),Ze(Z.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Pe){n.bindTexture(t.TEXTURE_CUBE_MAP,he.__webglTexture),je(t.TEXTURE_CUBE_MAP,E);for(let re=0;re<6;re++)if(E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)Ee(Z.__webglFramebuffer[re][ae],L,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else Ee(Z.__webglFramebuffer[re],L,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);x(E)?M(t.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(Ne){for(let re=0,ae=ue.length;re<ae;re++){const Ae=ue[re],F=i.get(Ae);let se=t.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(se=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,F.__webglTexture),je(se,Ae),Ee(Z.__webglFramebuffer,L,Ae,t.COLOR_ATTACHMENT0+re,se,0),x(Ae)&&M(se)}n.unbindTexture()}else{let re=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(re,he.__webglTexture),je(re,E),E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)Ee(Z.__webglFramebuffer[ae],L,E,t.COLOR_ATTACHMENT0,re,ae);else Ee(Z.__webglFramebuffer,L,E,t.COLOR_ATTACHMENT0,re,0);x(E)?M(re):E.mipmaps.length>0&&t.texParameteri(re,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}L.depthBuffer&&Le(L)}function C(L){const E=L.textures;for(let Z=0,he=E.length;Z<he;Z++){const ue=E[Z];if(x(ue)&&ue.mipmapsAutoUpdate===!0){const Pe=S(L),Ne=i.get(ue).__webglTexture;n.bindTexture(Pe,Ne),M(Pe),n.unbindTexture()}}}const ge=[];function Me(L){if(L.samples>0){if(le(L)===!1){const E=L.textures,Z=L.width,he=L.height;let ue=t.COLOR_BUFFER_BIT;const Pe=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ne=i.get(L),re=E.length>1;if(re)for(let Ae=0;Ae<E.length;Ae++)n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ae=0;Ae<E.length;Ae++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ue|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ue|=t.STENCIL_BUFFER_BIT)),re){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ae]);const F=i.get(E[Ae]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,F,0)}t.blitFramebuffer(0,0,Z,he,0,0,Z,he,ue,t.NEAREST),l===!0&&(ge.length=0,ge.push(t.COLOR_ATTACHMENT0+Ae),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ge.push(Pe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),re)for(let Ae=0;Ae<E.length;Ae++){n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ae]);const F=i.get(E[Ae]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ae,t.TEXTURE_2D,F,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const E=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function Re(L){return Math.min(r.maxSamples,L.samples)}function le(L){const E=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Je(L){const E=o.render.frame;c.get(L)!==E&&(c.set(L,E),L.update())}function xe(L,E){const Z=L.colorSpace,he=L.format,ue=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==ec&&Z!==Cr&&(pt.getTransfer(Z)===St?(he!==zi||ue!==jn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",Z)),E}function Ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=ze,this.resetTextureUnits=W,this.getTextureUnits=$,this.setTextureUnits=_e,this.setTexture2D=K,this.setTexture2DArray=de,this.setTexture3D=ye,this.setTextureCube=ce,this.rebindTextures=Oe,this.setupRenderTarget=He,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=le,this.dispose=D}function Db(t,e){function n(i,r=Cr){let s;const o=pt.getTransfer(r);if(i===jn)return t.UNSIGNED_BYTE;if(i===zp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Hp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===bx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Rx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tx)return t.BYTE;if(i===Ax)return t.SHORT;if(i===Xa)return t.UNSIGNED_SHORT;if(i===Bp)return t.INT;if(i===Vi)return t.UNSIGNED_INT;if(i===bi)return t.FLOAT;if(i===Ln)return t.HALF_FLOAT;if(i===Cx)return t.ALPHA;if(i===Px)return t.RGB;if(i===zi)return t.RGBA;if(i===Xr)return t.DEPTH_COMPONENT;if(i===Ir)return t.DEPTH_STENCIL;if(i===Gp)return t.RED;if(i===Vp)return t.RED_INTEGER;if(i===Ms)return t.RG;if(i===Wp)return t.RG_INTEGER;if(i===Xp)return t.RGBA_INTEGER;if(i===Mu||i===yu||i===Su||i===wu)if(o===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Mu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Su)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Mu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Su)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qh||i===jh||i===ed||i===td)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ed)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===td)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nd||i===id||i===rd||i===sd||i===od||i===Qu||i===ad)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===nd||i===id)return o===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===rd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===sd)return s.COMPRESSED_R11_EAC;if(i===od)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Qu)return s.COMPRESSED_RG11_EAC;if(i===ad)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ld||i===ud||i===cd||i===fd||i===hd||i===dd||i===pd||i===md||i===gd||i===vd||i===_d||i===xd||i===Md||i===yd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ld)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ud)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===md)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_d)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Md)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sd||i===wd||i===Ed)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Sd)return o===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ed)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Td||i===Ad||i===ju||i===bd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Td)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ad)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ju)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_o?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Ub=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fb=`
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

}`;class Ob{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Wx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new zn({vertexShader:Ub,fragmentShader:Fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new et(new Ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kb extends Es{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,p=null,m=null;const y=typeof XRWebGLBinding<"u",g=new Ob,f={},v=n.getContextAttributes();let x=null,M=null;const S=[],T=[],_=new me;let w=null,P=null;const A=new Jn;A.viewport=new Ft;const R=new Jn;R.viewport=new Ft;const I=[A,R],O=new $w;let N=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=S[Y];return K===void 0&&(K=new mf,S[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=S[Y];return K===void 0&&(K=new mf,S[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=S[Y];return K===void 0&&(K=new mf,S[Y]=K),K.getHandSpace()};function X(Y){const K=T.indexOf(Y.inputSource);if(K===-1)return;const de=S[K];de!==void 0&&(de.update(Y.inputSource,Y.frame,u||o),de.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",H);for(let Y=0;Y<S.length;Y++){const K=T[Y];K!==null&&(T[Y]=null,S[Y].disconnect(K))}N=null,D=null,g.reset();for(const Y in f)delete f[Y];if(e.setRenderTarget(x),p=null,d=null,h=null,r=null,M=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),P!==null){const Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",G),r.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ye=null,ce=null;v.depth&&(ce=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,de=v.stencil?Ir:Xr,ye=v.stencil?_o:Vi);const Se={colorFormat:n.RGBA8,depthFormat:ce,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Se),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Nn(d.textureWidth,d.textureHeight,{format:zi,type:jn,depthTexture:new Mo(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const de={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,de),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Nn(p.framebufferWidth,p.framebufferHeight,{format:zi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),ze.setContext(r),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(Y){for(let K=0;K<Y.removed.length;K++){const de=Y.removed[K],ye=T.indexOf(de);ye>=0&&(T[ye]=null,S[ye].disconnect(de))}for(let K=0;K<Y.added.length;K++){const de=Y.added[K];let ye=T.indexOf(de);if(ye===-1){for(let Se=0;Se<S.length;Se++)if(Se>=T.length){T.push(de),ye=Se;break}else if(T[Se]===null){T[Se]=de,ye=Se;break}if(ye===-1)break}const ce=S[ye];ce&&ce.connect(de)}}function z(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let K=Y.near,de=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(de=g.depthFar)),O.near=R.near=A.near=K,O.far=R.far=A.far=de,(N!==O.near||D!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),N=O.near,D=O.far),O.layers.mask=Y.layers.mask|6,A.layers.mask=O.layers.mask&-5,R.layers.mask=O.layers.mask&-3;const ye=Y.parent,ce=O.cameras;z(O,ye);for(let Se=0;Se<ce.length;Se++)z(ce[Se],ye);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),W(Y,O,ye)};function W(Y,K,de){de===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(de.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Rd*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Y){return f[Y]};let $=null;function _e(Y,K){if(c=K.getViewerPose(u||o),m=K,c!==null){const de=c.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ye=!1;de.length!==O.cameras.length&&(O.cameras.length=0,ye=!0);for(let Ge=0;Ge<de.length;Ge++){const je=de[Ge];let U=null;if(p!==null)U=p.getViewport(je);else{const ve=h.getViewSubImage(d,je);U=ve.viewport,Ge===0&&(e.setRenderTargetTextures(M,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(M))}let oe=I[Ge];oe===void 0&&(oe=new Jn,oe.layers.enable(Ge),oe.viewport=new Ft,I[Ge]=oe),oe.matrix.fromArray(je.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(je.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(U.x,U.y,U.width,U.height),Ge===0&&(O.matrix.copy(oe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ye===!0&&O.cameras.push(oe)}const ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();const Ge=h.getDepthInformation(de[0]);Ge&&Ge.isValid&&Ge.texture&&g.init(Ge,r.renderState)}if(ce&&ce.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let Ge=0;Ge<de.length;Ge++){const je=de[Ge].camera;if(je){let U=f[je];U||(U=new Wx,f[je]=U);const oe=h.getCameraImage(je);U.sourceTexture=oe}}}}for(let de=0;de<S.length;de++){const ye=T[de],ce=S[de];ye!==null&&ce!==void 0&&ce.update(ye,K,u||o)}$&&$(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}const ze=new r1;ze.setAnimationLoop(_e),this.setAnimationLoop=function(Y){$=Y},this.dispose=function(){}}}const Bb=new Et,p1=new st;p1.set(-1,0,0,0,1,0,0,0,1);function zb(t,e){function n(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Qx(t)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,v,x,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),h(g,f)):f.isMeshPhongMaterial?(s(g,f),c(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,M)):f.isMeshMatcapMaterial?(s(g,f),m(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),y(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,v,x):f.isSpriteMaterial?u(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Pn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Pn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const v=e.get(f),x=v.envMap,M=v.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(p1),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,v,x){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=x*.5,f.map&&(g.map.value=f.map,n(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,v){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Pn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){const v=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Hb(t,e,n,i){let r={},s={};function o(v,x){const M=x.program;i.uniformBlockBinding(v,M,r[v.id])}function a(v,x){let M=r[v.id];M===void 0&&(m(v),M=l(v),r[v.id]=M,v.addEventListener("dispose",g));const S=x.program;i.updateUBOMapping(v,S);const T=e.render.frame;s[v.id]!==T&&(u(v),s[v.id]=T)}function l(v){const x=t.createBuffer(),M=v.__size,S=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,M,S),t.bindBuffer(t.UNIFORM_BUFFER,null),x}function u(v){const x=r[v.id],M=v.uniforms,S=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let T=0,_=M.length;T<_;T++){const w=M[T];if(Array.isArray(w))for(let P=0,A=w.length;P<A;P++)c(w[P],T,P,S);else c(w,T,0,S)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(v,x,M,S){if(d(v,x,M,S)===!0){const T=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let P=0;P<_.length;P++){const A=_[P],R=y(A,!0);h(A,v.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,v.__data)}}function h(v,x,M){typeof v=="number"||typeof v=="boolean"?x[M]=v:v.isMatrix3?(x[M]=v.elements[0],x[M+1]=v.elements[1],x[M+2]=v.elements[2],x[M+3]=0,x[M+4]=v.elements[3],x[M+5]=v.elements[4],x[M+6]=v.elements[5],x[M+7]=0,x[M+8]=v.elements[6],x[M+9]=v.elements[7],x[M+10]=v.elements[8],x[M+11]=0):ArrayBuffer.isView(v)?x.set(v.subarray(0,x.length-M),M):v.toArray(x,M)}function d(v,x,M,S){const T=v.value,_=x+"_"+M;if(Array.isArray(T)){S[_]===void 0&&(S[_]=[]);const w=S[_];let P=!1;for(let A=0;A<T.length;A++)p(T[A],w,A)===!0&&(P=!0);return P}return p(T,S,_)}function p(v,x,M){if(x[M]===void 0)return typeof v=="number"||typeof v=="boolean"?x[M]=v:ArrayBuffer.isView(v)?x[M]=v.slice():x[M]=v.clone(),!0;{const S=x[M];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return x[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function m(v){const x=v.uniforms;let M=0;const S=16;for(let _=0,w=x.length;_<w;_++){const P=Array.isArray(x[_])?x[_]:[x[_]];for(let A=0,R=P.length;A<R;A++){const I=P[A],O=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(x[_])||Array.isArray(I.value);let D=M;for(let G=0,H=O.length;G<H;G++){const z=O[G],W=y(z,N),$=M%S,_e=$%W.boundary,ze=$+_e;M+=_e,ze!==0&&S-ze<W.storage&&(M+=S-ze),G===0&&(D=M),M+=W.storage}const X=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new X((M-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}const T=M%S;return T>0&&(M+=S-T),v.__size=M,v.__cache={},this}function y(v,x){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",v),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){const x=v.target;x.removeEventListener("dispose",g),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function f(){for(const v in r)t.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:f}}const Gb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fi=null;function Vb(){return Fi===null&&(Fi=new Hx(Gb,16,16,Ms,Ln),Fi.name="DFG_LUT",Fi.minFilter=Bn,Fi.magFilter=Bn,Fi.wrapS=rr,Fi.wrapT=rr,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}class Wb{constructor(e={}){const{canvas:n=CS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=jn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const y=p,g=new Set([Xp,Wp,Vp]),f=new Set([jn,Vi,Xa,_o,zp,Hp]),v=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let S=null,T=null;const _=[],w=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let R=!1,I=null,O=null,N=null,D=null;this._outputColorSpace=Zn;let X=0,G=0,H=null,z=-1,W=null;const $=new Ft,_e=new Ft;let ze=null;const Y=new Qe(0);let K=0,de=n.width,ye=n.height,ce=1,Se=null,tt=null;const Ge=new Ft(0,0,de,ye),je=new Ft(0,0,de,ye);let U=!1;const oe=new qa,ve=new Zp;let ie=!1,fe=!1;const Ee=new Et,Ze=new B,ne=new Ft,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function He(){return H===null?ce:1}let C=i;function ge(b,V){return n.getContext(b,V)}let Me,Re,le,Je,xe,Ke,L,E,Z,he,ue,Pe,Ne,re,ae,Ae,F,se,te,Ie,Ce,k,j;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Np}`),n.addEventListener("webglcontextlost",we,!1),n.addEventListener("webglcontextrestored",We,!1),n.addEventListener("webglcontextcreationerror",be,!1),C===null){const V="webgl2";if(C=ge(V,b),C===null)throw ge(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(b){throw n.removeEventListener("webglcontextlost",we,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",be,!1),xt("WebGLRenderer: "+b.message),b}function pe(){Me=new q2(C),Me.init(),Ce=new Db(C,Me),Re=new F2(C,Me,e,Ce),le=new Nb(C,Me),Re.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),O=C.createFramebuffer(),N=C.createFramebuffer(),D=C.createFramebuffer(),Je=new Z2(C),xe=new _b,Ke=new Ib(C,Me,le,xe,Re,Ce,Je),L=new Y2(A),E=new Qw(C),k=new D2(C,E),Z=new $2(C,E,Je,k),he=new Q2(C,Z,E,k,Je),se=new J2(C,Re,Ke),ae=new O2(xe),ue=new vb(A,L,Me,Re,k,ae),Pe=new zb(A,xe),Ne=new Mb,re=new Ab(Me),F=new I2(A,L,le,he,m,l),Ae=new Lb(A,he,Re),j=new Hb(C,Je,Re,le),te=new U2(C,Me,Je),Ie=new K2(C,Me,Je),Je.programs=ue.programs,A.capabilities=Re,A.extensions=Me,A.properties=xe,A.renderLists=Ne,A.shadowMap=Ae,A.state=le,A.info=Je}y!==jn&&(P=new eA(y,n.width,n.height,a,r,s));const q=new kb(A,C);this.xr=q,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const b=Me.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Me.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(b){b!==void 0&&(ce=b,this.setSize(de,ye,!1))},this.getSize=function(b){return b.set(de,ye)},this.setSize=function(b,V,ee=!0){if(q.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}de=b,ye=V,n.width=Math.floor(b*ce),n.height=Math.floor(V*ce),ee===!0&&(n.style.width=b+"px",n.style.height=V+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(de*ce,ye*ce).floor()},this.setDrawingBufferSize=function(b,V,ee){de=b,ye=V,ce=ee,n.width=Math.floor(b*ee),n.height=Math.floor(V*ee),this.setViewport(0,0,b,V)},this.setEffects=function(b){if(y===jn){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let V=0;V<b.length;V++)if(b[V].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy($)},this.getViewport=function(b){return b.copy(Ge)},this.setViewport=function(b,V,ee,J){b.isVector4?Ge.set(b.x,b.y,b.z,b.w):Ge.set(b,V,ee,J),le.viewport($.copy(Ge).multiplyScalar(He()).round())},this.getScissor=function(b){return b.copy(je)},this.setScissor=function(b,V,ee,J){b.isVector4?je.set(b.x,b.y,b.z,b.w):je.set(b,V,ee,J),le.scissor(_e.copy(je).multiplyScalar(He()).round())},this.getScissorTest=function(){return U},this.setScissorTest=function(b){le.setScissorTest(U=b)},this.setOpaqueSort=function(b){Se=b},this.setTransparentSort=function(b){tt=b},this.getClearColor=function(b){return b.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,ee=!0){let J=0;if(b){let Q=!1;if(H!==null){const Ue=H.texture.format;Q=g.has(Ue)}if(Q){const Ue=H.texture.type,Xe=f.has(Ue),De=F.getClearColor(),Be=F.getClearAlpha(),$e=De.r,ot=De.g,ht=De.b;Xe?(v[0]=$e,v[1]=ot,v[2]=ht,v[3]=Be,C.clearBufferuiv(C.COLOR,0,v)):(x[0]=$e,x[1]=ot,x[2]=ht,x[3]=Be,C.clearBufferiv(C.COLOR,0,x))}else J|=C.COLOR_BUFFER_BIT}V&&(J|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(J|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&C.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),I=b},this.dispose=function(){n.removeEventListener("webglcontextlost",we,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",be,!1),F.dispose(),Ne.dispose(),re.dispose(),Ke.dispose(),xe.dispose(),L.dispose(),he.dispose(),Z.dispose(),k.dispose(),j.dispose(),ue.dispose(),q.dispose(),q.removeEventListener("sessionstart",qi),q.removeEventListener("sessionend",Ii),Wt.stop()};function we(b){b.preventDefault(),I0("WebGLRenderer: Context Lost."),R=!0}function We(){I0("WebGLRenderer: Context Restored."),R=!1;const b=Je.autoReset,V=Ae.enabled,ee=Ae.autoUpdate,J=Ae.needsUpdate,Q=Ae.type;pe(),Je.autoReset=b,Ae.enabled=V,Ae.autoUpdate=ee,Ae.needsUpdate=J,Ae.type=Q}function be(b){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function at(b){const V=b.target;V.removeEventListener("dispose",at),bt(V)}function bt(b){Nt(b),xe.remove(b)}function Nt(b){const V=xe.get(b).programs;V!==void 0&&(V.forEach(function(ee){ue.releaseProgram(ee)}),b.isShaderMaterial&&ue.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,ee,J,Q,Ue){V===null&&(V=Le);const Xe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,De=_1(b,V,ee,J,Q);le.setMaterial(J,Xe);let Be=ee.index,$e=1;if(J.wireframe===!0){if(Be=Z.getWireframeAttribute(ee),Be===void 0)return;$e=2}const ot=ee.drawRange,ht=ee.attributes.position;let Ye=ot.start*$e,dt=(ot.start+ot.count)*$e;Ue!==null&&(Ye=Math.max(Ye,Ue.start*$e),dt=Math.min(dt,(Ue.start+Ue.count)*$e)),Be!==null?(Ye=Math.max(Ye,0),dt=Math.min(dt,Be.count)):ht!=null&&(Ye=Math.max(Ye,0),dt=Math.min(dt,ht.count));const Xt=dt-Ye;if(Xt<0||Xt===1/0)return;k.setup(Q,J,De,ee,Be);let Rt,At=te;if(Be!==null&&(Rt=E.get(Be),At=Ie,At.setIndex(Rt)),Q.isMesh)J.wireframe===!0?(le.setLineWidth(J.wireframeLinewidth*He()),At.setMode(C.LINES)):At.setMode(C.TRIANGLES);else if(Q.isLine){let hn=J.linewidth;hn===void 0&&(hn=1),le.setLineWidth(hn*He()),Q.isLineSegments?At.setMode(C.LINES):Q.isLineLoop?At.setMode(C.LINE_LOOP):At.setMode(C.LINE_STRIP)}else Q.isPoints?At.setMode(C.POINTS):Q.isSprite&&At.setMode(C.TRIANGLES);if(Q.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))At.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const hn=Q._multiDrawStarts,qe=Q._multiDrawCounts,En=Q._multiDrawCount,yt=Be?E.get(Be).bytesPerElement:1,Zr=xe.get(J).currentProgram.getUniforms();for(let dn=0;dn<En;dn++)Zr.setValue(C,"_gl_DrawID",dn),At.render(hn[dn]/yt,qe[dn])}else if(Q.isInstancedMesh)At.renderInstances(Ye,Xt,Q.count);else if(ee.isInstancedBufferGeometry){const hn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,qe=Math.min(ee.instanceCount,hn);At.renderInstances(Ye,Xt,qe)}else At.render(Ye,Xt)};function Vt(b,V,ee,J){I!==null&&b.isNodeMaterial&&I.setObject(J,b),ie===!0&&ae.setState(b,ee,!1),b.transparent===!0&&b.side===Qn&&b.forceSinglePass===!1?(b.side=Pn,b.needsUpdate=!0,No(b,V,J),b.side=Wr,b.needsUpdate=!0,No(b,V,J),b.side=Qn):No(b,V,J)}this.compile=function(b,V,ee=null){ee===null&&(ee=b),I!==null&&I.renderStart(b,V,ee),T=re.get(ee),T.init(V),w.push(T),ee.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),b!==ee&&b.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),T.setupLights(),I!==null&&I.updateLights(T.state.lightsArray),fe=this.localClippingEnabled,ie=ae.init(this.clippingPlanes,fe),ie===!0&&ae.setGlobalState(this.clippingPlanes,V),I!==null&&Ae.render(T.state.shadowsArray,ee,V);const J=new Set;return b.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ue=Q.material;if(Ue)if(Array.isArray(Ue))for(let Xe=0;Xe<Ue.length;Xe++){const De=Ue[Xe];Vt(De,ee,V,Q),J.add(De)}else Vt(Ue,ee,V,Q),J.add(Ue)}),T=w.pop(),I!==null&&I.renderEnd(),J},this.compileAsync=function(b,V,ee=null){const J=this.compile(b,V,ee);return new Promise(Q=>{function Ue(){if(J.forEach(function(Xe){const Be=xe.get(Xe).currentProgram;(Be===void 0||Be.isReady())&&J.delete(Xe)}),J.size===0){Q(b);return}setTimeout(Ue,10)}Me.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let wn=null;function Wn(b){wn&&wn(b)}function qi(){Wt.stop()}function Ii(){Wt.start()}const Wt=new r1;Wt.setAnimationLoop(Wn),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(b){wn=b,q.setAnimationLoop(b),b===null?Wt.stop():Wt.start()},q.addEventListener("sessionstart",qi),q.addEventListener("sessionend",Ii),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(b,V);const ee=q.enabled===!0&&q.isPresenting===!0,J=P!==null&&(H===null||ee)&&P.begin(A,H);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(V),V=q.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,V,H),T=re.get(b,w.length),T.init(V),T.state.textureUnits=Ke.getTextureUnits(),w.push(T),Ee.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ve.setFromArrayCamera(V):oe.setFromProjectionMatrix(Ee,Ri,V.reversedDepth),fe=this.localClippingEnabled,ie=ae.init(this.clippingPlanes,fe),S=Ne.get(b,_.length),S.init(),_.push(S),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){const Xe=A.xr.getDepthSensingMesh();Xe!==null&&Xn(Xe,V,-1/0,A.sortObjects)}Xn(b,V,0,A.sortObjects),S.finish(),I!==null&&I.updateLights(T.state.lightsArray),A.sortObjects===!0&&S.sort(Se,tt),Oe=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Oe&&F.addToRenderList(S,b),this.info.autoReset===!0&&this.info.reset(),ie===!0&&ae.beginShadows();const Q=T.state.shadowsArray;if(Ae.render(Q,b,V),ie===!0&&ae.endShadows(),(J&&P.hasRenderPass())===!1){const Xe=S.opaque,De=S.transmissive;if(T.setupLights(),V.isArrayCamera){const Be=V.cameras;if(De.length>0)for(let $e=0,ot=Be.length;$e<ot;$e++){const ht=Be[$e];oi(Xe,De,b,ht)}Oe&&F.render(b);for(let $e=0,ot=Be.length;$e<ot;$e++){const ht=Be[$e];pi(S,b,ht,ht.viewport)}}else De.length>0&&oi(Xe,De,b,V),Oe&&F.render(b),pi(S,b,V)}H!==null&&G===0&&(Ke.updateMultisampleRenderTarget(H),Ke.updateRenderTargetMipmap(H)),J&&P.end(A),b.isScene===!0&&b.onAfterRender(A,b,V),k.resetDefaultState(),z=-1,W=null,w.pop(),w.length>0?(T=w[w.length-1],Ke.setTextureUnits(T.state.textureUnits),ie===!0&&ae.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,I!==null&&I.renderEnd()};function Xn(b,V,ee,J){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)ee=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){const Xe=V.isArrayCamera?ve:oe;if(!b.frustumCulled||b.intersectsFrustum(Xe)){J&&ne.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ee);const De=he.update(b),Be=b.material;Be.visible&&S.push(b,De,Be,ee,ne.z,null,V)}}else if(b.isMesh||b.isLine||b.isPoints){const Xe=V.isArrayCamera?ve:oe;if(!b.frustumCulled||b.intersectsFrustum(Xe)){const De=he.update(b),Be=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ne.copy(b.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ne.copy(De.boundingSphere.center)),ne.applyMatrix4(b.matrixWorld).applyMatrix4(Ee)),Array.isArray(Be)){const $e=De.groups;for(let ot=0,ht=$e.length;ot<ht;ot++){const Ye=$e[ot],dt=Be[Ye.materialIndex];dt&&dt.visible&&S.push(b,De,dt,ee,ne.z,Ye,V)}}else Be.visible&&S.push(b,De,Be,ee,ne.z,null,V)}}}const Ue=b.children;for(let Xe=0,De=Ue.length;Xe<De;Xe++)Xn(Ue[Xe],V,ee,J)}function pi(b,V,ee,J){const{opaque:Q,transmissive:Ue,transparent:Xe}=b;T.setupLightsView(ee),ie===!0&&ae.setGlobalState(A.clippingPlanes,ee),J&&le.viewport($.copy(J)),Q.length>0&&mi(Q,V,ee),Ue.length>0&&mi(Ue,V,ee),Xe.length>0&&mi(Xe,V,ee),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function oi(b,V,ee,J){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[J.id]===void 0){const Ye=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[J.id]=new Nn(1,1,{generateMipmaps:!0,type:Ye?Ln:jn,minFilter:Nr,samples:Math.max(4,Re.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const Ue=T.state.transmissionRenderTarget[J.id],Xe=J.viewport||$;Ue.setSize(Xe.z*A.transmissionResolutionScale,Xe.w*A.transmissionResolutionScale);const De=A.getRenderTarget(),Be=A.getActiveCubeFace(),$e=A.getActiveMipmapLevel();A.setRenderTarget(Ue),A.getClearColor(Y),K=A.getClearAlpha(),K<1&&A.setClearColor(16777215,.5),A.clear(),Oe&&F.render(ee);const ot=A.toneMapping;A.toneMapping=or;const ht=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),T.setupLightsView(J),ie===!0&&ae.setGlobalState(A.clippingPlanes,J),mi(b,ee,J),Ke.updateMultisampleRenderTarget(Ue),Ke.updateRenderTargetMipmap(Ue),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let dt=0,Xt=V.length;dt<Xt;dt++){const Rt=V[dt],{object:At,geometry:hn,material:qe,group:En}=Rt;if(qe.side===Qn&&At.layers.test(J.layers)){const yt=qe.side;qe.side=Pn,qe.needsUpdate=!0,hm(At,ee,J,hn,qe,En),qe.side=yt,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(Ke.updateMultisampleRenderTarget(Ue),Ke.updateRenderTargetMipmap(Ue))}A.setRenderTarget(De,Be,$e),A.setClearColor(Y,K),ht!==void 0&&(J.viewport=ht),A.toneMapping=ot}function mi(b,V,ee){const J=V.isScene===!0?V.overrideMaterial:null;for(let Q=0,Ue=b.length;Q<Ue;Q++){const Xe=b[Q],{object:De,geometry:Be,group:$e}=Xe;let ot=Xe.material;ot.allowOverride===!0&&J!==null&&(ot=J),De.layers.test(ee.layers)&&hm(De,V,ee,Be,ot,$e)}}function hm(b,V,ee,J,Q,Ue){I!==null&&Q.isNodeMaterial&&I.setObject(b,Q),b.onBeforeRender(A,V,ee,J,Q,Ue),b.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Q.onBeforeRender(A,V,ee,J,b,Ue),Q.transparent===!0&&Q.side===Qn&&Q.forceSinglePass===!1?(Q.side=Pn,Q.needsUpdate=!0,A.renderBufferDirect(ee,V,J,Q,b,Ue),Q.side=Wr,Q.needsUpdate=!0,A.renderBufferDirect(ee,V,J,Q,b,Ue),Q.side=Qn):A.renderBufferDirect(ee,V,J,Q,b,Ue),b.onAfterRender(A,V,ee,J,Q,Ue)}function dm(b){let V=0;for(const ee of b)ee.texture!==null&&V++;return V}function No(b,V,ee){V.isScene!==!0&&(V=Le);const J=xe.get(b),Q=T.state.lights,Ue=T.state.shadowsArray,Xe=Q.state.version,De=ue.getParameters(b,Q.state,Ue,V,ee,T.state.lightProbeGridArray),Be=ue.getProgramCacheKey(De);let $e=J.programs;J.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?V.environment:null,J.fog=V.fog;const ot=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;J.envMap=L.get(b.envMap||J.environment,ot),J.envMapRotation=J.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,$e===void 0&&(b.addEventListener("dispose",at),$e=new Map,J.programs=$e,J.programVariants=new Map);let ht=$e.get(Be);if(ht!==void 0){if(J.currentProgram===ht&&J.lightsStateVersion===Xe)return mm(b,De),ht}else De.uniforms=ue.getUniforms(b),I!==null&&b.isNodeMaterial&&I.build(b,ee,De),b.onBeforeCompile(De,A),ht=ue.acquireProgram(De,Be),$e.set(Be,ht),J.uniforms=De.uniforms;const Ye=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ye.clippingPlanes=ae.uniform),mm(b,De),J.needsLights=M1(b),J.lightsStateVersion=Xe,J.needsLights&&(Ye.ambientLightColor.value=Q.state.ambient,Ye.lightProbe.value=Q.state.probe,Ye.sunLights.value=Q.state.sun,Ye.sunLightShadows.value=Q.state.sunShadow,Ye.directionalLights.value=Q.state.directional,Ye.directionalLightShadows.value=Q.state.directionalShadow,Ye.spotLights.value=Q.state.spot,Ye.spotLightShadows.value=Q.state.spotShadow,Ye.rectAreaLights.value=Q.state.rectArea,Ye.ltc_1.value=Q.state.rectAreaLTC1,Ye.ltc_2.value=Q.state.rectAreaLTC2,Ye.pointLights.value=Q.state.point,Ye.pointLightShadows.value=Q.state.pointShadow,Ye.hemisphereLights.value=Q.state.hemi,Ye.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ye.sunShadowCascade.value=Q.state.sunShadowCascade,Ye.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ye.spotLightMatrix.value=Q.state.spotLightMatrix,Ye.spotLightMap.value=Q.state.spotLightMap,Ye.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=dm(T.state.lightProbeGridArray),J.currentProgram=ht,J.uniformsList=null,ht}function v1(b,V,ee,J,Q){const Ue=xe.get(b),Xe=Ue.currentProgram.id+","+J+","+Q;let De=Ue.programVariants.get(Xe);return De===void 0?(De=No(b,V,ee),Ue.programVariants.set(Xe,De)):(Ue.currentProgram=De,Ue.uniformsList=null,Ue.outputColorSpace=J,Ue.toneMapping=Q),De}function pm(b){if(b.uniformsList===null){const V=b.currentProgram.getUniforms();b.uniformsList=Tu.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function mm(b,V){const ee=xe.get(b);ee.outputColorSpace=V.outputColorSpace,ee.batching=V.batching,ee.batchingColor=V.batchingColor,ee.instancing=V.instancing,ee.instancingColor=V.instancingColor,ee.instancingMorph=V.instancingMorph,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function _1(b,V,ee,J,Q){V.isScene!==!0&&(V=Le),Ke.resetTextureUnits();const Ue=V.fog,Xe=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?V.environment:null,De=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:pt.workingColorSpace,Be=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,$e=L.get(J.envMap||Xe,Be),ot=J.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ht=!!ee.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ye=!!ee.morphAttributes.position,dt=!!ee.morphAttributes.normal,Xt=!!ee.morphAttributes.color;let Rt=or;J.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Rt=A.toneMapping);const At=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,hn=At!==void 0?At.length:0,qe=xe.get(J),En=T.state.lights;if(ie===!0&&(fe===!0||b!==W)){const Dt=b===W&&J.id===z;ae.setState(J,b,Dt)}let yt=!1,Zr=!1;J.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==En.state.version||Q.isBatchedMesh&&qe.batching===!1||!Q.isBatchedMesh&&qe.batching===!0||Q.isBatchedMesh&&qe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&qe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&qe.instancing===!1||!Q.isInstancedMesh&&qe.instancing===!0||Q.isSkinnedMesh&&qe.skinning===!1||!Q.isSkinnedMesh&&qe.skinning===!0||Q.isInstancedMesh&&qe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&qe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&qe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&qe.instancingMorph===!1&&Q.morphTexture!==null||qe.envMap!==$e||J.fog===!0&&qe.fog!==Ue||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ae.numPlanes||qe.numIntersection!==ae.numIntersection)||qe.vertexAlphas!==ot||qe.vertexTangents!==ht||qe.morphTargets!==Ye||qe.morphNormals!==dt||qe.morphColors!==Xt||qe.morphTargetsCount!==hn||qe.numLightProbeGrids!==dm(T.state.lightProbeGridArray)?yt=!0:(qe.outputColorSpace!==De||qe.toneMapping!==Rt)&&(Zr=!0):(yt=!0,qe.__version=J.version);let dn=qe.currentProgram;(yt===!0||Zr===!0)&&(dn=Zr===!0?v1(J,V,Q,De,Rt):No(J,V,Q),I&&J.isNodeMaterial&&I.onUpdateProgram(J,dn,qe));let al=!1,mr=!1,Jr=!1;const gt=dn.getUniforms(),on=qe.uniforms;if(le.useProgram(dn.program)&&(al=!0,mr=!0,Jr=!0),J.id!==z&&(z=J.id,mr=!0),al||W!==b){le.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),gt.setValue(C,"projectionMatrix",b.projectionMatrix),gt.setValue(C,"viewMatrix",b.matrixWorldInverse);const en=gt.map.cameraPosition;en!==void 0&&en.setValue(C,Ze.setFromMatrixPosition(b.matrixWorld)),Re.logarithmicDepthBuffer&&gt.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&gt.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),W!==b&&(W=b,mr=!0,Jr=!0)}if(qe.needsLights&&(En.state.sunShadowMap.length>0&&gt.setValue(C,"sunShadowMap",En.state.sunShadowMap,Ke),En.state.directionalShadowMap.length>0&&gt.setValue(C,"directionalShadowMap",En.state.directionalShadowMap,Ke),En.state.spotShadowMap.length>0&&gt.setValue(C,"spotShadowMap",En.state.spotShadowMap,Ke),En.state.pointShadowMap.length>0&&gt.setValue(C,"pointShadowMap",En.state.pointShadowMap,Ke)),Q.isSkinnedMesh){gt.setOptional(C,Q,"bindMatrix"),gt.setOptional(C,Q,"bindMatrixInverse");const Dt=Q.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),gt.setValue(C,"boneTexture",Dt.boneTexture,Ke))}Q.isBatchedMesh&&(gt.setOptional(C,Q,"batchingTexture"),gt.setValue(C,"batchingTexture",Q._matricesTexture,Ke),gt.setOptional(C,Q,"batchingIdTexture"),gt.setValue(C,"batchingIdTexture",Q._indirectTexture,Ke),gt.setOptional(C,Q,"batchingColorTexture"),Q._colorsTexture!==null&&gt.setValue(C,"batchingColorTexture",Q._colorsTexture,Ke));const gi=ee.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&se.update(Q,ee,dn),(mr||qe.receiveShadow!==Q.receiveShadow)&&(qe.receiveShadow=Q.receiveShadow,gt.setValue(C,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&V.environment!==null&&(on.envMapIntensity.value=V.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Vb()),mr){if(gt.setValue(C,"toneMappingExposure",A.toneMappingExposure),qe.needsLights&&x1(on,Jr),Ue&&J.fog===!0&&Pe.refreshFogUniforms(on,Ue),Pe.refreshMaterialUniforms(on,J,ce,ye,T.state.transmissionRenderTarget[b.id]),qe.needsLights&&qe.numLightProbeGrids>0){const Dt=M;let en=0;for(const $i of T.state.lightProbeGridArray)$i.texture!==null&&(Dt.textures[en]=$i.texture,Dt.min[en]=$i.boundingBox.min,Dt.max[en]=$i.boundingBox.max,Dt.resolution[en]=$i.resolution,en++);for(const $i in Dt)Dt[$i].length=en;on.probesSH.value=Dt.textures,on.probesMin.value=Dt.min,on.probesMax.value=Dt.max,on.probesResolution.value=Dt.resolution}Tu.upload(C,pm(qe),on,Ke)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Tu.upload(C,pm(qe),on,Ke),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&gt.setValue(C,"center",Q.center),gt.setValue(C,"modelViewMatrix",Q.modelViewMatrix),gt.setValue(C,"normalMatrix",Q.normalMatrix),gt.setValue(C,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){const Dt=J.uniformsGroups;for(let en=0,$i=Dt.length;en<$i;en++){const vm=Dt[en];j.update(vm,dn),j.bind(vm,dn)}}return dn}function x1(b,V){b.ambientLightColor.needsUpdate=V,b.lightProbe.needsUpdate=V,b.sunLights.needsUpdate=V,b.sunLightShadows.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function M1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(b,V,ee){const J=xe.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),xe.get(b.texture).__webglTexture=V,xe.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ee,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){const ee=xe.get(b);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(b,V=0,ee=0){H=b,X=V,G=ee;let J=null,Q=!1,Ue=!1;if(b){const De=xe.get(b);if(De.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(C.FRAMEBUFFER,De.__webglFramebuffer),$.copy(b.viewport),_e.copy(b.scissor),ze=b.scissorTest,le.viewport($),le.scissor(_e),le.setScissorTest(ze),z=-1;return}else if(De.__webglFramebuffer===void 0)Ke.setupRenderTarget(b);else if(De.__hasExternalTextures)Ke.rebindTextures(b,xe.get(b.texture).__webglTexture,xe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ot=b.depthTexture;if(De.__boundDepthTexture!==ot){if(ot!==null&&xe.has(ot)&&(b.width!==ot.image.width||b.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(b)}}const Be=b.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ue=!0);const $e=xe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($e[V])?J=$e[V][ee]:J=$e[V],Q=!0):b.samples>0&&Ke.useMultisampledRTT(b)===!1?J=xe.get(b).__webglMultisampledFramebuffer:Array.isArray($e)?J=$e[ee]:J=$e,$.copy(b.viewport),_e.copy(b.scissor),ze=b.scissorTest}else $.copy(Ge).multiplyScalar(ce).floor(),_e.copy(je).multiplyScalar(ce).floor(),ze=U;if(ee!==0&&(J=O),le.bindFramebuffer(C.FRAMEBUFFER,J)&&le.drawBuffers(b,J),le.viewport($),le.scissor(_e),le.setScissorTest(ze),Q){const De=xe.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+V,De.__webglTexture,ee)}else if(Ue){const De=V;for(let Be=0;Be<b.textures.length;Be++){const $e=xe.get(b.textures[Be]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Be,$e.__webglTexture,ee,De)}}else if(b!==null&&ee!==0){const De=xe.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,De.__webglTexture,ee)}z=-1};function gm(b){const V=xe.get(b);return(V.__readFormat!==b.format||V.__readType!==b.type)&&(V.__readFormat=b.format,V.__readType=b.type,V.__formatReadable=Re.textureFormatReadable(b.format),V.__typeReadable=Re.textureTypeReadable(b.type)),V}this.readRenderTargetPixels=function(b,V,ee,J,Q,Ue,Xe,De=0){if(!(b&&b.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe],Array.isArray(Be)&&(Be=Be[0])),Be){le.bindFramebuffer(C.FRAMEBUFFER,Be);try{const $e=b.textures[De],ot=$e.format,ht=$e.type;b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+De);const Ye=gm($e);if(Ye.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-J&&ee>=0&&ee<=b.height-Q&&C.readPixels(V,ee,J,Q,Ce.convert(ot),Ce.convert(ht),Ue)}finally{const $e=H!==null?xe.get(H).__webglFramebuffer:null;le.bindFramebuffer(C.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(b,V,ee,J,Q,Ue,Xe,De=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe],Array.isArray(Be)&&(Be=Be[0])),Be)if(V>=0&&V<=b.width-J&&ee>=0&&ee<=b.height-Q){le.bindFramebuffer(C.FRAMEBUFFER,Be);const $e=b.textures[De],ot=$e.format,ht=$e.type;b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+De);const Ye=gm($e);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,dt),C.bufferData(C.PIXEL_PACK_BUFFER,Ue.byteLength,C.STREAM_READ),C.readPixels(V,ee,J,Q,Ce.convert(ot),Ce.convert(ht),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null);const Xt=H!==null?xe.get(H).__webglFramebuffer:null;le.bindFramebuffer(C.FRAMEBUFFER,Xt);const Rt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await PS(C,Rt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,dt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Ue),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(dt),C.deleteSync(Rt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,ee=0){const J=Math.pow(2,-ee),Q=Math.floor(b.image.width*J),Ue=Math.floor(b.image.height*J),Xe=V!==null?V.x:0,De=V!==null?V.y:0;Ke.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,ee,0,0,Xe,De,Q,Ue),le.unbindTexture()},this.copyTextureToTexture=function(b,V,ee=null,J=null,Q=0,Ue=0){let Xe,De,Be,$e,ot,ht,Ye,dt,Xt;const Rt=b.isCompressedTexture?b.mipmaps[Ue]:b.image;if(ee!==null)Xe=ee.max.x-ee.min.x,De=ee.max.y-ee.min.y,Be=ee.isBox3?ee.max.z-ee.min.z:1,$e=ee.min.x,ot=ee.min.y,ht=ee.isBox3?ee.min.z:0;else{const gt=Math.pow(2,-Q);Xe=Math.floor(Rt.width*gt),De=Math.floor(Rt.height*gt),b.isDataArrayTexture?Be=Rt.depth:b.isData3DTexture?Be=Math.floor(Rt.depth*gt):Be=1,$e=0,ot=0,ht=0}J!==null?(Ye=J.x,dt=J.y,Xt=J.z):(Ye=0,dt=0,Xt=0);const At=Ce.convert(V.format),hn=Ce.convert(V.type);let qe;V.isData3DTexture?(Ke.setTexture3D(V,0),qe=C.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ke.setTexture2DArray(V,0),qe=C.TEXTURE_2D_ARRAY):(Ke.setTexture2D(V,0),qe=C.TEXTURE_2D),le.activeTexture(C.TEXTURE0),le.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,V.flipY),le.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),le.pixelStorei(C.UNPACK_ALIGNMENT,V.unpackAlignment);const En=le.getParameter(C.UNPACK_ROW_LENGTH),yt=le.getParameter(C.UNPACK_IMAGE_HEIGHT),Zr=le.getParameter(C.UNPACK_SKIP_PIXELS),dn=le.getParameter(C.UNPACK_SKIP_ROWS),al=le.getParameter(C.UNPACK_SKIP_IMAGES);le.pixelStorei(C.UNPACK_ROW_LENGTH,Rt.width),le.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Rt.height),le.pixelStorei(C.UNPACK_SKIP_PIXELS,$e),le.pixelStorei(C.UNPACK_SKIP_ROWS,ot),le.pixelStorei(C.UNPACK_SKIP_IMAGES,ht);const mr=b.isDataArrayTexture||b.isData3DTexture,Jr=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){const gt=xe.get(b),on=xe.get(V),gi=xe.get(gt.__renderTarget),Dt=xe.get(on.__renderTarget);le.bindFramebuffer(C.READ_FRAMEBUFFER,gi.__webglFramebuffer),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let en=0;en<Be;en++)mr&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xe.get(b).__webglTexture,Q,ht+en),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xe.get(V).__webglTexture,Ue,Xt+en)),C.blitFramebuffer($e,ot,$e+Xe,ot+De,Ye,dt,Ye+Xe,dt+De,C.DEPTH_BUFFER_BIT,C.NEAREST);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(Q!==0||b.isRenderTargetTexture||xe.has(b)){const gt=xe.get(b),on=xe.get(V);le.bindFramebuffer(C.READ_FRAMEBUFFER,N),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,D);for(let gi=0;gi<Be;gi++)mr?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,gt.__webglTexture,Q,ht+gi):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,gt.__webglTexture,Q),Jr?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,on.__webglTexture,Ue,Xt+gi):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,on.__webglTexture,Ue),Q!==0?C.blitFramebuffer($e,ot,$e+Xe,ot+De,Ye,dt,Ye+Xe,dt+De,C.COLOR_BUFFER_BIT,C.NEAREST):Jr?C.copyTexSubImage3D(qe,Ue,Ye,dt,Xt+gi,$e,ot,Xe,De):C.copyTexSubImage2D(qe,Ue,Ye,dt,$e,ot,Xe,De);le.bindFramebuffer(C.READ_FRAMEBUFFER,null),le.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Jr?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(qe,Ue,Ye,dt,Xt,Xe,De,Be,At,hn,Rt.data):V.isCompressedArrayTexture?C.compressedTexSubImage3D(qe,Ue,Ye,dt,Xt,Xe,De,Be,At,Rt.data):C.texSubImage3D(qe,Ue,Ye,dt,Xt,Xe,De,Be,At,hn,Rt):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Ue,Ye,dt,Xe,De,At,hn,Rt.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Ue,Ye,dt,Rt.width,Rt.height,At,Rt.data):C.texSubImage2D(C.TEXTURE_2D,Ue,Ye,dt,Xe,De,At,hn,Rt);le.pixelStorei(C.UNPACK_ROW_LENGTH,En),le.pixelStorei(C.UNPACK_IMAGE_HEIGHT,yt),le.pixelStorei(C.UNPACK_SKIP_PIXELS,Zr),le.pixelStorei(C.UNPACK_SKIP_ROWS,dn),le.pixelStorei(C.UNPACK_SKIP_IMAGES,al),Ue===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&C.generateMipmap(qe),le.unbindTexture()},this.initRenderTarget=function(b){xe.get(b).__webglFramebuffer===void 0&&Ke.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ke.setTextureCube(b,0):b.isData3DTexture?Ke.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ke.setTexture2DArray(b,0):Ke.setTexture2D(b,0),le.unbindTexture()},this.resetState=function(){X=0,G=0,H=null,le.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),n.unpackColorSpace=pt._getUnpackColorSpace()}}const Au={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Lo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Xb=new rm(-1,1,1,-1,0,1);class Yb extends jt{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}}const qb=new Yb;class om{constructor(e){this._mesh=new et(qb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $b extends Lo{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof zn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ja.clone(e.uniforms),this.material=new zn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new om(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ug extends Lo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Kb extends Lo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Zb{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new me);this._width=i.width,this._height=i.height,n=new Nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $b(Au),this.copyPass.material.blending=ds,this.timer=new Kw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ug!==void 0&&(o instanceof Ug?i=!0:o instanceof Kb&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Jb extends Lo{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Qe}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const Qb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class wo extends Lo{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new Qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Nn(s,o,{type:Ln,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Nn(s,o,{type:Ln,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Nn(s,o,{type:Ln,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=Qb;this.highPassUniforms=Ja.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new zn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new me(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ja.clone(Au.uniforms),this.blendMaterial=new zn({uniforms:this.copyUniforms,vertexShader:Au.vertexShader,fragmentShader:Au.fragmentShader,premultipliedAlpha:!0,blending:Vh,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Qe,this._oldClearAlpha=1,this._basic=new rl,this._fsQuad=new om(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new me(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=wo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=wo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new zn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new zn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}wo.BlurDirectionX=new me(1,0);wo.BlurDirectionY=new me(0,1);const jl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class jb extends Lo{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ja.clone(jl.uniforms),this.material=new jx({name:jl.name,uniforms:this.uniforms,vertexShader:jl.vertexShader,fragmentShader:jl.fragmentShader}),this._fsQuad=new om(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ip?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Up?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Op?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===kp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Fp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function Tt(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new jt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<t.length;++c){const h=t[c];let d=0,p=0;if(n!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==t[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(n)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(n){let c=0;const h=[];for(let d=0;d<t.length;++d){const p=t[d].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+c);c+=t[d].attributes.position.count}l.setIndex(h)}for(const c in s){const h=Fg(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){const p=[];for(let y=0;y<o[c].length;++y)p.push(o[c][y][d]);const m=Fg(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function Fg(t){let e,n,i,r=-1,s=0;for(let u=0;u<t.length;++u){const c=t[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=c.itemSize),n!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*n}const o=new e(s),a=new ni(o,n,i);let l=0;for(let u=0;u<t.length;++u){const c=t[u];if(c.isInterleavedBufferAttribute){const h=l/n;for(let d=0,p=c.count;d<p;d++)for(let m=0;m<n;m++){const y=c.getComponent(d,m);a.setComponent(d+h,m,y)}}else o.set(c.array,l);l+=c.count*n}return r!==void 0&&(a.gpuType=r),a}const $n=30,eR=1.7,tR=1.9,$o=3.7,rc=1,sc=3.85,yi=8,Sa=16,nR=2,Og=5.4,kg=1.5,Bg=2.1,iR=5.4,zg=16,rR=50,sR=150,m1=5,oR=40,aR=80,Hg=75,lR=10,wa=[{at:0,caption:"NANA WANTS HER RUG"},{at:3.7,caption:"NANA CALLED GRANDPA"},{at:9,caption:"NANA CALLED BINGO NIGHT"},{at:15.9,caption:"NANA RENTED A BULL"},{at:21.8,caption:"GREAT GRANDMA!"}],Gg=[{at:2.7,power:.9},{at:5.6,power:1},{at:8.3,power:1.15},{at:10.8,power:1.3},{at:13.1,power:1.45},{at:15.3,power:1.5},{at:17.4,power:1.6},{at:19.4,power:1.7},{at:21.3,power:1.8},{at:23.3,power:2},{at:25,power:2.1},{at:26.6,power:2.2},{at:28.2,power:2.4}],uR=[{at:7.1,pair:!1},{at:12,pair:!1},{at:16.4,pair:!1},{at:20.3,pair:!0},{at:23.9,pair:!0},{at:26.3,pair:!1},{at:28.7,pair:!0}],Ud=[{from:0,title:"Carpet Burn"},{from:350,title:"Human Doormat"},{from:900,title:"Lint Wrangler"},{from:1700,title:"Shag Cowboy"},{from:2800,title:"Persian Outlaw"},{from:4e3,title:"Sultan of Static"},{from:5500,title:"Rug Whisperer"}];function Vg(t){let e=Ud[0].title;for(const n of Ud)t>=n.from&&(e=n.title);return e}function cR(t){for(const e of Ud)if(t<e.from)return e;return null}const fR=new B(0,1,0),lo=new B;class Wg{constructor(e,n,i=n){this.mesh=new et(new Mt(i,n,1,10,1).translate(0,.5,0),e),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1}set(e,n){lo.subVectors(n,e);const i=Math.max(.01,lo.length());this.mesh.position.copy(e),this.mesh.scale.set(1,i,1),this.mesh.quaternion.setFromUnitVectors(fR,lo.divideScalar(i))}}class oc{constructor(e,n,i=e){this.middle=new B,this.upper=new Wg(e,n,n*.92),this.lower=new Wg(i,n*.92,n*.72),this.joint=new et(new nt(n*.96,10,8),e),this.joint.castShadow=!0}addTo(e){e.add(this.upper.mesh,this.lower.mesh,this.joint)}set(e,n,i,r){const s=e.distanceTo(n),o=Math.sqrt(Math.max(0,r*r-s*s))/2;this.middle.addVectors(e,n).multiplyScalar(.5).addScaledVector(i,o+.02),this.upper.set(e,this.middle),this.lower.set(this.middle,n),this.joint.position.copy(this.middle)}}const xn=(t=0,e=0,n=0)=>new B(t,e,n),hR=t=>Math.max(-1,Math.min(1,t));function it(t,e){const n=new Qe(e),i=t.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s+=1)r[s*3]=n.r,r[s*3+1]=n.g,r[s*3+2]=n.b;return t.setAttribute("color",new ni(r,3)),t}function dR(t){const e=new ut({vertexColors:!0,roughness:.75,bumpMap:t.weave,bumpScale:.4}),n=[0,1,2,3,4,5].map(i=>it(new Ac(.06,.16,6).translate(Math.cos(i/6*Math.PI*2)*.16,.2,Math.sin(i/6*Math.PI*2)*.16),16761402));return[Tt([it(new Mt(.21,.19,.36,16).translate(0,.18,0),2827320),it(new Mt(.34,.34,.03,18),2827320),it(new Mt(.197,.195,.07,16).translate(0,.06,0),14174047)]),Tt([it(new Mt(.05,.2,.4,14).translate(0,.2,0),4177770),it(new Xi(.13,.025,6,14).rotateX(Math.PI/2).translate(0,.18,0),16774358),it(new nt(.08,10,8).translate(0,.42,0),16765788)]),Tt([it(new Mt(.15,.2,.28,16).translate(0,.14,0),12722218),it(new nt(.05,8,6).translate(.19,.2,0),16765788),it(new Mt(.012,.012,.2,5).rotateZ(1.2).translate(.1,.27,0),16765788)]),Tt([it(new Mt(.19,.18,.16,16,1,!0).translate(0,.08,0),16761402),...n,it(new nt(.045,8,6).translate(0,.08,.185),16734789)])].map(i=>new et(i,e))}function ln(t){return t.castShadow=!0,t}function pR(t){const e=new ut({color:1615776,roughness:.95,bumpMap:t.weave,bumpScale:.8,side:Qn}),n=new ut({color:16765788,roughness:.9,bumpMap:t.weave,bumpScale:.6}),i=new ut({map:t.stripes,bumpMap:t.weave,bumpScale:.3,roughness:.9}),r=new ut({color:15776140,roughness:.65,bumpMap:t.paper,bumpScale:.15}),s=new ut({color:11101999,roughness:.75,bumpMap:t.paper,bumpScale:.5}),o=new ut({color:2758160,roughness:.8,bumpMap:t.paper,bumpScale:.3}),a=new ut({color:16775920,roughness:.6,bumpMap:t.paper,bumpScale:.1}),l=new Ht,u=new Ht;l.add(u);const c=ln(new et(new hr([[.45,-.42],[.38,-.12],[.27,.12],[.31,.42],[.29,.6],[.12,.7],[0,.71]].map(([Y,K])=>new me(Y,K)),18),e));c.scale.z=.82;const h=ln(new et(new Xi(.275,.05,8,20).rotateX(Math.PI/2).scale(1,1.2,.82).translate(0,.12,0),n)),d=[-1,1].map(Y=>{const K=ln(new et(new Ni(.07,.42,.03).translate(0,-.21,0),n));return K.position.set(Y*.07,.1,.24),K}),p=ln(new et(new Xi(.17,.055,8,16).rotateX(Math.PI/2).translate(0,.66,0),n)),m=new nm;for(let Y=0;Y<10;Y+=1){const K=Y%2===0?.15:.065,de=Y/10*Math.PI*2+Math.PI/2;Y===0?m.moveTo(Math.cos(de)*K,Math.sin(de)*K):m.lineTo(Math.cos(de)*K,Math.sin(de)*K)}const y=new et(new bc(m,{depth:.02,bevelEnabled:!1}),n);y.position.set(0,.42,.245),u.add(c,h,...d,p,y);const g=new Ht;g.position.y=.92,g.add(ln(new et(new nt(.235,18,14).scale(1,1.08,1),r))),g.add(ln(new et(Tt([new nt(.07,10,8).translate(0,0,-.25),new nt(.06,8,6).translate(-.235,0,0),new nt(.06,8,6).translate(.235,0,0)]),r))),g.add(new et(Tt([-1,1].map(Y=>new nt(.062,10,8).translate(Y*.09,.07,-.2))),a)),g.add(new et(Tt([...[-1,1].map(Y=>new nt(.028,8,6).translate(Y*.09,.07,-.255)),...[-1,1].map(Y=>new sl(.05,.13,4,8).rotateZ(Math.PI/2+Y*.45).translate(Y*.1,-.1,-.22)),new nt(.24,14,8,0,Math.PI*2,Math.PI*.42,Math.PI*.26).translate(0,.02,.025)]),o)),u.add(g);const f=new Ht,v=new Mt(.52,.52,.035,28,3),x=v.attributes.position;for(let Y=0;Y<x.count;Y+=1){const K=x.getX(Y)/.52;x.setXYZ(Y,x.getX(Y)*.86,x.getY(Y)+K*K*.2,x.getZ(Y)*1.05)}v.computeVertexNormals(),f.add(ln(new et(v,s))),f.add(ln(new et(new Mt(.17,.25,.3,18).scale(.9,1,1.1).translate(0,.16,0),s))),f.add(new et(new Mt(.243,.255,.06,18).scale(.9,1,1.1).translate(0,.05,0),n)),g.add(f);const M=[.3,.37,.28,.4],S=dR(t).map(Y=>(Y.visible=!1,Y.castShadow=!0,g.add(Y),{mesh:Y,worn:0}));let T=0;const _=[-1,1].map(()=>new oc(i,.115)),w=[-1,1].map(()=>new oc(e,.095)),P=[-1,1].map(()=>ln(new et(new nt(.13,12,8).scale(.85,.62,1.45),n))),A=[-1,1].map(()=>ln(new et(new nt(.095,10,8),r)));for(const Y of[..._,...w])Y.addTo(l);l.add(...P,...A);const R=xn(),I=xn(),O=xn(),N=xn(),D=xn(),X=xn(),G=xn(),H=xn(),z=xn(.5,2.5,0);let W=0,$={x:0,z:0,y:0},_e=!1,ze=1;return{group:l,hand:R,head:I,pose(Y,K){const de=K.mode==="fallen";de&&!_e&&($={x:K.tiltX,z:K.tiltZ,y:K.foot+K.air},ze=K.tiltZ>=0?1:-1),_e=de;const ye=de?Math.min(1,K.after/.8):0,ce=de?Math.min(1,Math.max(0,K.after-.62)/.18):0;if(de){const ve=Math.max(0,$.y+5.4*K.after-7.6*K.after*K.after),ie=K.after>.8?Math.abs(Math.sin((K.after-.8)*9))*.28*Math.exp(-(K.after-.8)*5):0;l.position.set(K.x+K.slide,ve+ie,ye*1.2);const fe=1-Math.pow(1-ye,1.6);l.rotation.set($.z*.9*(1-fe)+ze*Math.PI*2*fe,Math.PI*fe,-$.x*1.05*(1-fe))}else{l.position.set(K.x,K.foot+K.air,0);const ve=K.mode==="won"?Math.min(1,K.after*2):0;l.rotation.set(K.tiltZ*.85,Math.PI*ve,-K.tiltX*1.05)}const Se=Math.sin(K.clock*9)*.03,tt=de?.72-ce*.56:.74-K.buck*.16+Se+Math.min(.14,K.air*.3);u.position.set(0,tt+.12,.02),u.rotation.set(de?-.12*ce:-.2-K.buck*.25+K.tiltZ*-.3,0,de?0:K.tiltX*.55-K.leanX*.42),g.rotation.set(de?.15*ce:.12,de&&ce>=1?Math.sin(K.clock*7)*.35:0,de?0:K.leanX*.2),u.updateMatrix();const Ge=de?Math.max(0,3.4*K.after-2.35*K.after*K.after):K.mode==="won"?Math.abs(Math.sin(K.after*6))*.55:Math.min(.3,K.air*.28);f.position.set(0,.17+Ge,0),f.rotation.set(.08,de?K.after*9:0,de?.24:Math.sin(K.clock*9)*.05),T+=(hR(K.tiltX)-T)*Math.min(1,Y*7);let je=.17+.29;S.forEach((ve,ie)=>{ve.worn=ie<K.hats?Math.min(1,ve.worn+Y*3.4):0,ve.mesh.visible=ve.worn>0;const fe=1-ve.worn,Ee=Ge*(1.25+ie*.3),Ze=(ie%2===0?1:-1)*(de?K.after*(.7+ie*.35):0);ve.mesh.position.set((T-K.tiltX)*.2*(ie+1)+Math.sin(K.clock*9+ie)*.012*(ie+1)+Ze,je+Ee+fe*fe*2.6,0),ve.mesh.rotation.set(fe*5,de?K.after*(6+ie*2):ie,(T-K.tiltX)*.2*(ie+1)),je+=M[ie]}),d.forEach((ve,ie)=>{ve.rotation.set(.7+Math.sin(K.clock*13+ie)*.35,0,(ie-.5)*.5)}),_.forEach((ve,ie)=>{const fe=ie===0?-1:1;O.set(fe*.13,tt,0);const Ee=K.air>.05&&!de?.18:0;if(N.set(fe*(.4+Ee),.09+Ee*.7,fe*-.12),de){const Ze=Math.sin(K.clock*22+fe)*.3*(1-ce);N.set(fe*(.42+Ze),.12+(1-ce)*.1+Ze*.5,-.62*ce-.1)}D.set(fe*.75,.15,-.65).normalize(),ve.set(O,N,D,.84),P[ie].position.copy(N),P[ie].rotation.set(de?ce*1.1:0,-fe*.45,0)}),l.updateMatrixWorld(!0);const U=Math.sin(K.clock*7),oe=K.moon!==null&&!de;W+=((oe?1:0)-W)*Math.min(1,Y*12),H.set(.62+U*.12,2.05+Math.abs(U)*.12,.05),K.moon&&oe&&(lo.copy(K.moon),l.worldToLocal(lo),H.lerp(lo.clampLength(0,3),W)),de&&H.set(.5+ce*.1,tt+.75*(1-ce)+.05,.35*ce+U*.2*(1-ce)),z.lerp(H,Math.min(1,Y*20)),w.forEach((ve,ie)=>{const fe=ie===0?-1:1;X.set(fe*.27,.56,0).applyMatrix4(u.matrix),fe>0?G.copy(z):de?G.set(-.6,tt+.75*(1-ce)+.05,.35*ce-U*.2*(1-ce)):K.mode==="won"?G.set(-.6,2.05+Math.abs(U)*.12,0):G.set(-.72+K.tiltX*.2,1.15+K.tiltX*.5+U*.05,-.12),D.set(fe*.8,-.5,.2).normalize(),ve.set(X,G,D,.78),A[ie].position.copy(G)}),R.copy(z),l.localToWorld(R),I.set(0,.95,0),u.localToWorld(I)}}}function mR(t){const e=new ut({map:t.dots,bumpMap:t.weave,bumpScale:.4,roughness:.9}),n=new ut({color:15164812,roughness:1,bumpMap:t.weave,bumpScale:1}),i=new ut({color:15975330,roughness:.7,bumpMap:t.paper,bumpScale:.25}),r=new ut({color:15131628,roughness:.9,bumpMap:t.velvet,bumpScale:1.2}),s=new ut({color:16744370,roughness:.5,bumpMap:t.weave,bumpScale:.6}),o=new ut({color:2825516,roughness:.35,metalness:.2,bumpMap:t.paper,bumpScale:.1}),a=new ut({color:16777215,roughness:.4,bumpMap:t.paper,bumpScale:.1}),l=new Qe(15975330),u=new Qe(16734780),c=new Ht,h=new Ht;c.add(h);const d=ln(new et(new hr([[.5,-.3],[.47,-.1],[.4,.2],[.36,.38]].map(([N,D])=>new me(N,D)),18),e)),p=ln(new et(new hr([[.43,.08],[.4,.3],[.34,.52],[.14,.66],[0,.67]].map(([N,D])=>new me(N,D)),18),n));h.add(d,p);const m=new Ht;m.position.y=.92,m.add(ln(new et(Tt([new nt(.3,18,14),new nt(.075,10,8).translate(0,-.03,.31)]),i))),m.add(ln(new et(Tt([new nt(.325,16,12,0,Math.PI*2,0,Math.PI*.48).rotateX(-.45),new nt(.17,12,10).translate(0,.36,-.08)]),r))),m.add(ln(new et(Tt([-.2,0,.2].map(N=>new Mt(.065,.065,.17,10).rotateZ(Math.PI/2).translate(N,.27-Math.abs(N)*.35,.19))),s))),m.add(new et(Tt([-1,1].map(N=>new nt(.095,12,10).scale(1,1,.5).translate(N*.12,.05,.265))),a));const y=new et(Tt([-1,1].map(N=>new nt(.036,8,6).translate(N*.115,.04,.32))),o);m.add(y),m.add(new et(Tt([...[-1,1].map(N=>new Xi(.115,.02,6,18).translate(N*.125,.05,.31)),...[-1,1].map(N=>new Ni(.17,.045,.04).rotateZ(N*.5).translate(N*.12,.19,.31))]),o));const g=new et(new nt(.09,10,8).scale(1.1,.7,.4),o);g.position.set(0,-.15,.265),m.add(g),h.add(m);const f=[-1,1].map(()=>new oc(i,.085)),v=[-1,1].map(()=>new oc(n,.09)),x=[-1,1].map(()=>ln(new et(new nt(.14,12,8).scale(.9,.6,1.5),s))),M=[-1,1].map(()=>ln(new et(new nt(.09,10,8),i)));for(const N of[...f,...v])N.addTo(c);c.add(...x,...M);const S=xn(),T=xn(0,.85,-2.9),_=xn(),w=xn(),P=xn(),A=xn(),R=xn();let I=0;const O={group:c,head:S,fists:T,carried:0,pose(N,D){const X=D.wind*D.wind*(3-2*D.wind),G=D.x+(D.mode==="ride"?D.side*(X*1.7+D.heave*.7):0);I+=(G-I)*Math.min(1,N*14);const H=D.mode==="won"?Math.min(1,D.after/.5):0,z=D.mode==="fallen"?1-Math.exp(-D.after*2.6):0;O.carried=z*5.4+(D.mode==="ride"?D.heave*.32:0);const W=D.mode==="fallen"&&D.after>.7?Math.abs(Math.sin(D.after*8))*.4:0,$=Math.min(1,D.speed/6)*(1-H),_e=D.clock*(11+D.speed*.7),ze=D.mode==="ride"?X*.2:0;c.position.set(I,D.hop+W+Math.abs(Math.sin(_e))*.07*$,-sc-O.carried),c.rotation.set(-H*.35,Math.sin(_e)*.06*$,-D.side*D.heave*.25);const Y=.62-ze-H*.4;h.position.y=Y,h.rotation.set(-.16-X*.2-Math.min(1,D.heave)*.55,0,D.wind>0?Math.sin(D.clock*30)*.05*X+D.side*X*.2:0),m.rotation.set(D.mode==="ride"?.18+X*.2:-.1,0,Math.sin(_e*.5)*.08);const K=Math.max(X,Math.min(1,D.heave),W*2,H*(.6+Math.sin(D.clock*9)*.4));g.scale.set(1,.5+K*1.5,1),i.color.copy(l).lerp(u,Math.min(1,Math.max(X,D.heave*.7))*.75),h.updateMatrix(),f.forEach((ye,ce)=>{const Se=ce===0?-1:1;_.set(Se*.16,Y-.15,0);const tt=Math.sin(_e+(ce===0?0:Math.PI));w.set(Se*(.19+X*.12),.08+Math.max(0,tt)*.24*$,Math.cos(_e+(ce===0?0:Math.PI))*.3*$+X*.15),H>0&&w.set(Se*(.2+H*.2),.08+H*.3,H*.75),P.set(0,.1,1),ye.set(_,w,P,.56),x[ce].position.copy(w),x[ce].rotation.set(-H*1.2,Se*.2,0)});const de=D.mode==="fallen"?z*.75+W*.6:X*-.22+Math.min(1,D.heave)*.22-H*.62;v.forEach((ye,ce)=>{const Se=ce===0?-1:1;A.set(Se*.33,.5,.04).applyMatrix4(h.matrix),R.set(Se*.3,.85+de,sc-3),P.set(Se,-.3,0).normalize(),ye.set(A,R,P,.8),M[ce].position.copy(R)}),c.updateMatrixWorld(!0),T.set(I,.85+de+c.position.y,-3-O.carried),S.set(0,1.45,0),h.localToWorld(S)}};return O}const Ff=3,Xg=4,gR=4.2,g1=21,vR=[{act:1,ahead:5.6,size:1.12,top:5208650,skirt:7031340,skin:15381388,hair:15855592,shoe:6042656,style:"bald",trousers:!0},{act:2,ahead:7.2,size:.95,top:15775308,skirt:4157360,skin:10183744,hair:14276064,shoe:16246527,style:"curls",trousers:!1},{act:2,ahead:8.5,size:1.05,top:14174047,skirt:3814216,skin:15911332,hair:9407136,shoe:2827320,style:"cap",trousers:!0},{act:2,ahead:9.8,size:.9,top:10121168,skirt:15982516,skin:16111549,hair:11061247,shoe:16744370,style:"curls",trousers:!1},{act:2,ahead:11.1,size:1.08,top:3122074,skirt:8006220,skin:7226668,hair:16052983,shoe:16765788,style:"bun",trousers:!1},{act:2,ahead:12.4,size:.98,top:15764044,skirt:3428462,skin:14262388,hair:15131628,shoe:3809848,style:"bald",trousers:!0}],Of=.62,Yg=(t,e)=>new hr(t.map(([n,i])=>new me(n,i)),e);function qg(t,e){const n=e?28:14,i=2825516,r=[it(Yg(t.trousers?[[.02,-.22],[.36,-.2],[.41,0],[.38,.22]]:[[.54,-.32],[.48,-.1],[.4,.2],[.36,.38]],n),t.skirt),it(Yg([[.43,.06],[.41,.3],[.34,.52],[.14,.66],[0,.67]],n),t.top),it(new nt(.3,n,e?20:10).translate(0,.92,0),t.skin),it(new nt(.08,10,8).translate(0,.89,.31),t.skin)];for(const s of[-1,1])r.push(it(new nt(.095,12,8).scale(1,1,.5).translate(s*.12,.97,.265),16777215),it(new nt(.038,8,6).translate(s*.115,.96,.32),i),it(new Xi(.115,.02,6,16).translate(s*.125,.97,.31),i),it(new Ni(.17,.05,.04).rotateZ(s*.5).translate(s*.12,1.12,.31),t.style==="bald"?t.hair:i));if(t.style==="bald")for(const s of[-1,1])r.push(it(new sl(.055,.14,3,8).rotateZ(Math.PI/2+s*.4).translate(s*.1,.82,.31),t.hair),it(new nt(.12,10,8).translate(s*.27,.95,-.04),t.hair));else{if(r.push(it(new nt(.325,n,10,0,Math.PI*2,0,Math.PI*.48).rotateX(-.45).translate(0,.92,0),t.hair)),t.style==="bun"&&r.push(it(new nt(.17,12,10).translate(0,1.28,-.08),t.hair)),t.style==="curls")for(let s=0;s<7;s+=1)r.push(it(new nt(.12,8,6).translate(Math.cos(s/6*Math.PI)*.27,.98+Math.sin(s/6*Math.PI)*.25,.02),t.hair));t.style==="cap"&&r.push(it(new Mt(.27,.33,.12,14).translate(0,1.2,0),t.top),it(new Mt(.2,.2,.03,12).translate(0,1.16,.26),t.top))}if(e){for(const s of[-.2,0,.2])r.push(it(new Mt(.065,.065,.17,12).rotateZ(Math.PI/2).translate(s,1.19-Math.abs(s)*.35,.19),16744370));for(let s=0;s<11;s+=1){const o=s/10*Math.PI;r.push(it(new nt(.045,8,6).translate(Math.cos(o)*.24,.64-Math.sin(o)*.12,.12+Math.sin(o)*.2),16774358))}}return Tt(r)}function _R(){const e=[it(new nt(.62,18,12).scale(1,.95,1.5).translate(0,.35,-.35),7025689),it(new nt(.52,14,10).translate(0,.72,.2),5515023),it(new nt(.4,14,10).scale(1,1,1.15).translate(0,.55,.85),7025689),it(new nt(.27,12,9).scale(1.15,.8,.9).translate(0,.36,1.2),15251354),it(new Xi(.12,.03,6,16).translate(0,.25,1.42),16761402),it(new Ni(1.3,.06,.9).translate(0,.95,-.45),12722218),it(new nt(.22,10,8).translate(0,.98,.8),3873804)];for(const n of[-1,1]){const i=new im(new em(new B(n*.25,.85,.85),new B(n*.95,.85,.9),new B(n*1,1.4,1)),10,.085,7);e.push(it(i,16774358),it(new Ac(.085,.24,7).translate(n*1,1.5,1.01),16774358),it(new nt(.1,10,8).translate(n*.17,.68,1.2),16777215),it(new nt(.05,8,6).translate(n*.16,.67,1.29),1707272),it(new Ni(.24,.06,.05).rotateZ(n*.5).translate(n*.18,.82,1.24),1707272),it(new nt(.05,6,5).translate(n*.11,.4,1.43),5515023),it(new nt(.14,8,6).scale(1.6,.6,.7).translate(n*.45,.66,.75),7025689))}return Tt(e)}function $g(t,e,n,i){return Tt([it(new Mt(e,e*.8,t,9).translate(0,-t/2,0),n),it(new nt(e*1.6,10,7).scale(.9,.65,1.5).translate(0,-t+.02,e*.7),i)])}function xR(t,e){const n=new Ht,i=new ut({vertexColors:!0,roughness:.85,bumpMap:t.weave,bumpScale:.5}),r=new ut({color:3804956,roughness:.6,bumpMap:t.paper,bumpScale:.1}),s=new ut({color:14267242,roughness:1,bumpMap:t.weave,bumpScale:1.2}),o=new nt(.09,10,8).scale(1.1,.7,.4),a=new Mt(.05,.05,1,7).translate(0,.5,0),l=(g,f=i)=>{const v=new et(g,f);return v.castShadow=!0,v.frustumCulled=!1,v},u={act:Xg,ahead:g1,size:gR,top:15164812,skirt:8015792,skin:15975330,hair:15855606,shoe:16744370,style:"bun",trousers:!1},c=(g,f,v,x,M,S)=>{const T=new Ht,_=new Ht;_.position.y=v,_.add(l(f));let w=null,P=null;const A=[];if(x){w=l(o,r),w.position.set(0,.76,.275),P=l(Tt([-1,1].flatMap(I=>[it(new Mt(.075,.1,.72,9).rotateX(Math.PI/2).rotateY(-I*.35).translate(I*.2,0,.36),g.top),it(new nt(.1,10,8).translate(I*.08,0,.74),g.skin)]))),P.position.set(0,.42,.08),_.add(w,P);for(const I of[-1,1]){const O=l($g(.55,.095,g.trousers?g.skirt:g.skin,g.shoe));O.position.set(I*.17,Of-.02,0),A.push(O)}}else for(const I of[-.95,.35])for(const O of[-1,1]){const N=l($g(.85,.13,g.skirt,g.shoe));N.position.set(O*.34,.88,I),A.push(N)}T.add(_,...A),T.scale.setScalar(g.size),T.visible=!1;const R=l(a,s);return R.visible=!1,n.add(T,R),{look:g,group:T,body:_,mouth:w,legs:A,arms:P,rope:R,here:0,x:0,from:0,lastStep:0,down:!1,hold:M,reach:S}},h=vR.map(g=>c(g,qg(g,!1),Of,!0,.98,.8));h.push(c({act:Ff,ahead:15.2,size:1.25,top:0,skirt:5515023,skin:0,hair:0,shoe:1707272,style:"bald",trousers:!1},_R(),.75,!1,1.02,1.4)),h.push(c(u,qg(u,!0),Of,!0,.98,.8)),h.forEach((g,f)=>{g.from=f%2===0?-1:1});const d=new B(0,1,0),p=new B,m=new B,y=new B;return{group:n,clear(){for(const g of h)g.here=0,g.down=!1,g.group.visible=!1,g.rope.visible=!1},pose(g,f){const v=f.wind*f.wind*(3-2*f.wind),x=Math.min(1.2,f.heave);let M=f.nanaX;p.set(f.nanaX,.95,-sc-f.carried-.25),h.forEach((S,T)=>{if(f.act<S.look.act)return;const _=S.look.act===Xg,w=S.here===0;S.here=Math.min(1,S.here+g/(_?.6:.5+T%5*.09));const P=M+(f.mode==="ride"?f.side*v*.28:0);w&&(S.x=P),S.x+=(P-S.x)*Math.min(1,g*12),M=S.x;const A=1-S.here,R=-S.look.ahead-f.carried*(_?.5:1)-x*.35,I=_?.42:S.look.act===Ff?.8:1,O=(f.clock*(11+f.speed*.6)+T*1.7)*I,N=f.mode==="won"?Math.min(1,Math.max(0,f.after-.12-T*.09)/(_?.6:.32)):0,D=Math.min(1,f.speed/6)*(1-N),X=f.mode==="fallen"&&f.after>.5?Math.abs(Math.sin(f.after*(_?5:8)+T))*.45:0,G=S.x+(_?0:A*A*S.from*8)+(_||T===0?0:(T%2===0?-.5:.5)*(S.look.act===Ff?0:1)),H=_?A*(2-A)*12:Math.sin(S.here*Math.PI)*.8;if(S.group.visible=!0,S.group.position.set(G,H+(_?0:f.hop(R))+X*S.look.size+Math.abs(Math.sin(O))*.08*D*S.look.size,R),S.group.rotation.set(-N*N*1.5,Math.sin(O)*.06*D,-f.side*(v*.16+x*.2)),S.body.rotation.set(-.14-v*.2-x*.42,0,f.wind>0?Math.sin(f.clock*30+T)*.04*v:0),S.mouth&&S.mouth.scale.set(1,.5+Math.max(v,x,X*2,N)*1.9,1),S.arms&&(S.arms.rotation.x=f.mode==="fallen"?-X*2.4:.1-v*.1+S.body.rotation.x*-.6-N*.6),S.legs.forEach((W,$)=>{W.rotation.x=Math.sin(O+($%3===0?0:Math.PI))*.75*D-N*.7}),_){S.here>=1&&!S.down&&f.mode!=="won"&&(S.down=!0,S.lastStep=Math.floor(O/Math.PI),e("land",G,R));const W=Math.floor(O/Math.PI);S.down&&f.mode==="ride"&&W!==S.lastStep&&(S.lastStep=W,e("step",G,R)),f.mode==="won"&&N>=1&&S.down&&(S.down=!1,e("topple",G,R-4))}m.set(G,S.group.position.y+S.hold*S.look.size,R+S.reach*S.look.size),y.subVectors(m,p);const z=y.length();S.rope.visible=N<.3&&f.mode!=="fallen"&&S.here>.75,S.rope.position.copy(p),S.rope.scale.set(1,z,1),S.rope.quaternion.setFromUnitVectors(d,y.divideScalar(Math.max(.01,z))),p.set(G,S.group.position.y+.95*S.look.size,R-.25*S.look.size)})}}}function ps(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Un(t,e,n,i,r){const s=t.canvas2d(e,n),o=s.getContext("2d");o&&r(o,e,n);const a=new ow(s);return i&&(a.colorSpace=Zn),a.wrapS=Wa,a.wrapT=Wa,a.anisotropy=t.quality==="low"?1:8,a}const MR=new Map([["R",["11110","10001","10001","11110","10100","10010","10001"]],["U",["10001","10001","10001","10001","10001","10001","01110"]],["G",["01110","10001","10000","10111","10001","10001","01110"]],["O",["01110","10001","10001","10001","10001","10001","01110"]],["D",["11110","10001","10001","10001","10001","10001","11110"]],["E",["11111","10000","10000","11110","10000","10000","11111"]]]);function Fd(t,e,n,i,r,s){for(let o=0;o<t.length;o+=1){const a=MR.get(t[o]);if(a)for(let l=0;l<a.length;l+=1)for(let u=0;u<5;u+=1)a[l][u]==="1"&&s(e+(o*6+u)*i,n+l*r)}}const eu="#b3202e",ns="#1f3563",is="#f3dfb4",Ko="#e2a13b";function yR(t,e,n){const i=n*.055;t.clearRect(0,0,e,n),t.fillStyle=is;for(let h=2;h<e;h+=12)t.fillRect(h,0,7,i+2),t.fillRect(h,n-i-2,7,i+2);t.save(),t.translate(0,i);const r=n-i*2;t.fillStyle=ns,t.fillRect(0,0,e,r);const s=(h,d)=>{t.fillStyle=d,t.fillRect(h,h,e-h*2,r-h*2)};s(12,Ko),s(20,ns);const o=(h,d,p,m)=>{t.fillStyle=m,t.beginPath(),t.moveTo(h,d-p),t.lineTo(h+p,d),t.lineTo(h,d+p),t.lineTo(h-p,d),t.closePath(),t.fill()};for(let h=48;h<r-30;h+=44)for(const d of[46,e-46])o(d,h,19,eu),o(d,h,9,is);for(let h=90;h<e-60;h+=44)for(const d of[46,r-46])o(h,d,19,eu),o(h,d,9,is);s(72,Ko),s(79,eu);const a=e/2,l=r*.33;for(const[h,d]of[[168,Ko],[156,ns],[122,is],[108,eu]]){t.fillStyle=d;for(let p=0;p<6;p+=1){const m=h*(1-p/6),y=h*1.45*((p+1)/6);t.fillRect(a-m,l-y,m*2,y*2)}}t.fillStyle=is,t.beginPath(),t.moveTo(a-24,l-34),t.lineTo(a+24,l-34),t.lineTo(a+13,l+44),t.lineTo(a-13,l+44),t.closePath(),t.fill(),t.strokeStyle=is,t.lineWidth=13,t.lineCap="round",t.beginPath(),t.moveTo(a-18,l-26),t.quadraticCurveTo(a-72,l-22,a-82,l-68),t.moveTo(a+18,l-26),t.quadraticCurveTo(a+72,l-22,a+82,l-68),t.stroke(),o(a-12,l-12,6,ns),o(a+12,l-12,6,ns);for(const h of[130])for(const d of[112,e-112])o(d,h,24,Ko),o(d,h,13,ns);const u=r*.6;t.fillStyle=Ko,t.fillRect(79,u-10,e-158,r-79-u+10),t.fillStyle=ns,t.fillRect(79,u,e-158,r-79-u),t.fillStyle=is,Fd("RUG",a-8.5*17,u+12,17,13,(h,d)=>t.fillRect(h,d,17.5,13.5)),Fd("RODEO",a-14.5*11.4,u+116,11.4,15,(h,d)=>t.fillRect(h,d,12,15.5)),t.restore();const c=ps(5);for(let h=i;h<n-i;h+=3)t.fillStyle=`rgba(${c()<.5?"0,0,0":"255,240,210"},${(c()*.13).toFixed(3)})`,t.fillRect(0,h,e,2)}function Kg(t,e,n,i){const r=ps(11),s=e/8;t.fillStyle=i?"#222":"#3a1d10",t.fillRect(0,0,e,n);const o=(a,l,u,c,h,d)=>{for(const p of[-e,0,e])for(const m of[-n,0,n])if(!(a+p>e||a+p+u<0||l+m>n||l+m+c<0)){if(i){const y=Math.round(150+h*60);t.fillStyle=`rgb(${y},${y},${y})`}else t.fillStyle=`hsl(${(22+h*8).toFixed(1)},${(52+h*8).toFixed(1)}%,${(25+h*14).toFixed(1)}%)`;t.fillRect(a+p+1.5,l+m+1.5,u-3,c-3),t.fillStyle=i?"rgba(0,0,0,.12)":"rgba(30,10,0,.14)";for(const y of d)u>c?t.fillRect(a+p+3,l+m+y*c,u-6,1.4):t.fillRect(a+p+y*u,l+m+3,1.4,c-6)}};for(let a=0;a<8;a+=1)for(let l=0;l<2;l+=1){const u=(a+l*4)%8*s,c=()=>[.2+r()*.1,.45+r()*.1,.7+r()*.15];o(u,a*s,s*2,s,r(),c()),o(u+s*2,a*s,s,s*2,r(),c())}}function SR(t){const e=(i,r,s)=>{i.fillStyle="#4a1836",i.fillRect(0,0,r,s),i.fillStyle="#5f2145";for(let a=0;a<4;a+=1)a%2===0&&i.fillRect(a*r/4,0,r/4,s);const o=(a,l,u)=>{i.fillStyle="#8f3f5d";for(let c=0;c<6;c+=1)i.save(),i.translate(a,l),i.rotate(c/6*Math.PI*2),i.beginPath(),i.ellipse(0,-u*.55,u*.17,u*.4,0,0,Math.PI*2),i.fill(),i.restore();i.fillStyle="#c98a4a",i.beginPath(),i.arc(a,l,u*.16,0,Math.PI*2),i.fill()};o(r*.125,s*.25,r*.12),o(r*.625,s*.25,r*.12),o(r*.375,s*.75,r*.12),o(r*.875,s*.75,r*.12)},n=(i,r,s)=>(o,a,l)=>{const u=ps(s),c=o.createImageData(a,l);for(let h=0;h<a*l;h+=1){const d=i+(u()-.5)*r;c.data[h*4]=d,c.data[h*4+1]=d,c.data[h*4+2]=d,c.data[h*4+3]=255}o.putImageData(c,0,0)};return{parquet:Un(t,512,512,!0,(i,r,s)=>Kg(i,r,s,!1)),parquetBump:Un(t,512,512,!1,(i,r,s)=>Kg(i,r,s,!0)),wallpaper:Un(t,512,256,!0,e),rug:Un(t,512,896,!0,yR),weave:Un(t,128,128,!1,(i,r,s)=>{i.fillStyle="#777",i.fillRect(0,0,r,s);for(let o=0;o<s;o+=8)for(let a=0;a<r;a+=8)i.fillStyle=(a+o)/8%2===0?"#c8c8c8":"#4c4c4c",i.fillRect(a+1,o+1,6,6)}),wax:Un(t,256,256,!1,(i,r,s)=>{const o=ps(23);i.fillStyle="#666",i.fillRect(0,0,r,s);for(let a=0;a<26;a+=1){const l=o()*r,u=o()*s,c=4+o()*7,h=40+o()*120;for(const d of[-r,0,r])for(const p of[0,s]){const m=i.createLinearGradient(l+d-c,0,l+d+c,0);m.addColorStop(0,"rgba(110,110,110,0)"),m.addColorStop(.5,"rgba(225,225,225,.8)"),m.addColorStop(1,"rgba(110,110,110,0)"),i.fillStyle=m,i.fillRect(l+d-c,u+p-h,c*2,h)}}}),waxGlow:Un(t,8,256,!1,(i,r,s)=>{const o=i.createLinearGradient(0,0,0,s);o.addColorStop(0,"#ffffff"),o.addColorStop(.12,"#a8a8a8"),o.addColorStop(.4,"#4a4a4a"),o.addColorStop(1,"#242424"),i.fillStyle=o,i.fillRect(0,0,r,s)}),paper:Un(t,128,128,!1,n(190,90,31)),stripes:Un(t,64,64,!0,(i,r,s)=>{i.fillStyle="#f4ecd9",i.fillRect(0,0,r,s),i.fillStyle="#4b82c4";for(let o=0;o<r;o+=16)i.fillRect(o,0,7,s)}),dots:Un(t,128,128,!0,(i,r,s)=>{i.fillStyle="#8a63b8",i.fillRect(0,0,r,s),i.fillStyle="#f7e6ff";for(const[o,a]of[[32,32],[96,96]])i.beginPath(),i.arc(o,a,13,0,Math.PI*2),i.fill()}),velvet:Un(t,256,64,!1,(i,r,s)=>{for(let o=0;o<r;o+=1){const a=Math.round(130+Math.sin(o/r*Math.PI*16)*90+Math.sin(o/r*Math.PI*6)*30);i.fillStyle=`rgb(${a},${a},${a})`,i.fillRect(o,0,1,s)}}),night:Un(t,128,256,!0,(i,r,s)=>{const o=i.createLinearGradient(0,0,0,s);o.addColorStop(0,"#0d1c4a"),o.addColorStop(1,"#3d4f9a"),i.fillStyle=o,i.fillRect(0,0,r,s);const a=ps(77);i.fillStyle="#dfe8ff";for(let l=0;l<42;l+=1)i.fillRect(a()*r,a()*s*.8,1.6,1.6);i.fillStyle="#c99a4c";for(const l of[0,r/2-3,r-6])i.fillRect(l,0,6,s);for(let l=0;l<s;l+=50)i.fillRect(0,l,r,5)}),sign:Un(t,1024,192,!0,(i,r,s)=>{i.fillStyle="#e0a744",i.fillRect(0,0,r,s),i.fillStyle="#5a0f1e",i.fillRect(9,9,r-18,s-18);const o=18;Fd("RUG RODEO",(r-53*o)/2,(s-7*o)/2,o,o,(a,l)=>{i.fillStyle="#b5631d",i.beginPath(),i.arc(a+o/2,l+o/2,9.4,0,Math.PI*2),i.fill(),i.fillStyle="#fff0b8",i.beginPath(),i.arc(a+o/2,l+o/2,7.6,0,Math.PI*2),i.fill()})}),glow:Un(t,128,128,!0,(i,r,s)=>{const o=i.createRadialGradient(r/2,s/2,0,r/2,s/2,r/2);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.3,"rgba(255,255,255,.35)"),o.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=o,i.fillRect(0,0,r,s)})}}function wR(t){const e=new Kp,n=(s,o,a,l,u,c,h,d=Wr)=>{const p=new rl({side:d});p.color.setRGB(u,c,h);const m=new et(new nt(l,16,10),p);m.position.set(s,o,a),e.add(m)};n(0,0,0,30,.13,.07,.1,Pn),n(-13,6,-4,3,1.2,8,2),n(13,6,4,3,9,1.6,1),n(0,16,0,4,7,5,3);const i=new Qa(t.renderer),r=i.fromScene(e,.05).texture;return i.dispose(),r}const nn=24,kf=5,Zg=24,Tn=9.8,Sr=10,Zo=7.9,Bf=6.4,tu=6.6,ER=new Qe(.35,1,.42),TR=new Qe(1,.3,.2);function Jg(t,e){const n=[new me(0,0),new me(e*1.25,0),new me(e*1.12,.18)];for(let l=1;l<12;l+=1)n.push(new me(e*(1+Math.sin(l*1.9)*.035),.18+(t-.35)*(l/12)));n.push(new me(e*1.05,t-.1),new me(e*.92,t),new me(e*.5,t-.12),new me(0,t-.16));const i=new hr(n,20),r=i.attributes.uv,s=i.attributes.position;for(let l=0;l<r.count;l+=1)r.setXY(l,r.getX(l)*2,s.getY(l)/t);const o=[i],a=ps(9);for(let l=0;l<9;l+=1){const u=l/9*Math.PI*2+a()*.4,c=.4+a()*1.5,h=new sl(.075+a()*.05,c,3,7);h.translate(Math.cos(u)*e*.99,t-.1-c/2,Math.sin(u)*e*.99);const d=h.attributes.uv,p=h.attributes.position;for(let m=0;m<d.count;m+=1)d.setXY(m,.5,p.getY(m)/t);o.push(h)}return Tt(o)}function AR(){const t=[[0,0],[.16,.12],[.21,.3],[.16,.58],[.07,.88],[0,1.12]].map(([e,n])=>new me(e,n));return new hr(new tm(t).getPoints(14).map(e=>new me(Math.max(0,e.x),e.y)),12)}function rs(t,e,n,i,r,s,o=0){return new Ni(t,e,n).rotateY(o).translate(i,r,s)}function bR(t,e){const n=new Ht,i=new Ht;n.add(i);const r=new Et,s=(ne,Le,Oe="none")=>{const He=new Vl(ne,Le,kf);for(let C=0;C<kf;C+=1)He.setMatrixAt(C,r.makeTranslation(0,0,Zg-C*nn));return He.frustumCulled=!1,He.castShadow=Oe==="cast",He.receiveShadow=Oe!=="none",i.add(He),He},o=new ut({map:e.parquet,bumpMap:e.parquetBump,bumpScale:.7,roughness:.42}),a=new ut({map:e.wallpaper,bumpMap:e.weave,bumpScale:.3,roughness:.8,side:Qn}),l=new ut({color:5057052,bumpMap:e.parquetBump,bumpScale:.4,roughness:.6}),u=new ut({color:14722884,metalness:.75,roughness:.32,bumpMap:e.paper,bumpScale:.2}),c=new ut({color:10256246,roughness:.85,bumpMap:e.paper,bumpScale:.4}),h=new ut({color:3808308,roughness:.95,bumpMap:e.paper,bumpScale:.4}),d=new ut({color:10231603,bumpMap:e.velvet,bumpScale:5,roughness:.85}),p=new ut({map:e.night,emissiveMap:e.night,emissive:16777215,emissiveIntensity:.75,roughness:.25}),m=(ne,Le)=>new ut({color:ne,emissive:Le,emissiveMap:e.waxGlow,emissiveIntensity:.95,roughness:.38,bumpMap:e.wax,bumpScale:1.6}),y=m(2068284,3133519),g=m(12722218,16726568),f=new rl({color:new Qe(3.6,2,.6)}),v=new ut({color:1774096,roughness:1,bumpMap:e.paper}),x=new Ti(Tn*2,nn).rotateX(-Math.PI/2).translate(0,0,-nn/2),M=x.attributes.uv;for(let ne=0;ne<M.count;ne+=1)M.setXY(ne,M.getX(ne)*5,M.getY(ne)*6);s(x,o,"receive"),s(new Ti(Tn*2,nn).rotateX(Math.PI/2).translate(0,Sr,-nn/2),h);const S=[],T=[],_=[],w=[],P=[],A=[];for(const ne of[-1,1]){const Le=new Ti(nn,Sr-1.5).rotateY(-ne*Math.PI/2).translate(ne*Tn,1.5+(Sr-1.5)/2,-nn/2),Oe=Le.attributes.uv;for(let He=0;He<Oe.count;He+=1)Oe.setXY(He,Oe.getX(He)*4,Oe.getY(He)*3);S.push(Le),T.push(rs(.3,1.5,nn,ne*(Tn-.05),.75,-nn/2)),_.push(rs(.4,.12,nn,ne*(Tn-.1),1.55,-nn/2),rs(.45,.3,nn,ne*(Tn-.15),Sr-.35,-nn/2),rs(.35,.16,nn,ne*(Tn-.1),.08,-nn/2));for(const He of[0,1]){const C=-He*12;w.push(new Mt(.42,.5,Sr-1,14).translate(ne*(Tn-.1),Sr/2,C)),_.push(new Mt(.62,.45,.5,14).translate(ne*(Tn-.1),Sr-.8,C),new Mt(.55,.66,.5,14).translate(ne*(Tn-.1),.25,C));const ge=C-6;P.push(new Ti(3,5).rotateY(-ne*Math.PI/2).translate(ne*(Tn-.06),4.7,ge));for(const Me of[-1,1])A.push(new Mt(.42,.62,5.9,10,1).scale(.55,1,1.15).translate(ne*(Tn-.3),4.6,ge+Me*1.75));A.push(rs(.5,.9,5,ne*(Tn-.3),7.6,ge)),_.push(rs(.56,.14,5.1,ne*(Tn-.3),7.15,ge))}}for(const ne of[0,-12])_.push(rs(Tn*2,.22,.5,0,Sr-.1,ne));const R=[];for(const[ne,Le]of[[1.5,9],[.85,9.35]]){_.push(new Xi(ne,.06,6,28).rotateX(Math.PI/2).translate(0,Le,-12));for(let Oe=0;Oe<10;Oe+=1)R.push(new nt(.085,8,6).scale(1,1.7,1).translate(Math.cos(Oe/10*Math.PI*2)*ne,Le+.2,-12+Math.sin(Oe/10*Math.PI*2)*ne))}_.push(new Mt(.04,.04,1,6).translate(0,9.5,-12)),s(Tt(S),a),s(Tt(T),l,"receive"),s(Tt(_),u),s(Tt(w),c),s(Tt(P),p),s(Tt(A),d),s(Tt(R),f);const I=new Ti(9.4,1.76,20,1),O=I.attributes.position;for(let ne=0;ne<O.count;ne+=1){const Le=O.getX(ne)/4.7;O.setXYZ(ne,O.getX(ne),O.getY(ne)-.9+Le*Le*.35,Le*Le*1.1)}I.computeVertexNormals();const N=s(I,new ut({map:e.sign,emissive:16777215,emissiveMap:e.sign,emissiveIntensity:.9,bumpMap:e.paper,bumpScale:.2,roughness:.5,side:Qn})),D=Jg(5.9,.68),X=AR().scale(1.7,1.5,1.7),G=[{x:-Zo,z:-6,green:!0},{x:Zo,z:-6,green:!1},{x:-Zo,z:-18,green:!1},{x:Zo,z:-18,green:!0}],H=(ne,Le,Oe)=>Tt(G.filter(He=>Oe===null||He.green===Oe).map(He=>ne.clone().translate(He.x,Le,He.z)));s(H(D,.18,!0),y,"cast"),s(H(D,.18,!1),g,"cast"),s(H(new Mt(1.15,.8,.22,22),.11,null),u,"receive"),s(H(new Mt(.05,.06,.5,6),6.05,null),v);const z=s(H(X,6.15,null),f),W=[-1,-1,1,1].map(ne=>{const Le=new i1(16777215,0,26,1.3);return n.add(Le),{light:Le,side:ne}}),$=ps(4),_e=t.quality==="low"?30:60,ze=new ut({roughness:.85,bumpMap:e.weave,bumpScale:.5}),Y=new ut({roughness:.7,bumpMap:e.paper,bumpScale:.2}),K=new ut({color:2365998,roughness:.7,bumpMap:e.weave,bumpScale:.4}),de=new hr([[0,0],[.44,0],[.36,.45],[.23,.85],[.3,1.1],[.24,1.3],[0,1.36]].map(([ne,Le])=>new me(ne,Le)),12),ye=Tt([new nt(.23,12,9).translate(0,1.55,0),new nt(.06,6,5).translate(0,1.53,.23)]),ce=Tt([new Mt(.2,.19,.36,12).translate(0,1.92,0),new Mt(.32,.32,.035,14).translate(0,1.75,0)]),Se=new Vl(de,ze,_e),tt=new Vl(ye,Y,_e),Ge=new Vl(ce,K,_e),je=[],U=[14174047,4168312,15775308,5926864,15305648,2827320,2827320],oe=[15911332,14262388,10183744,7226668,16111549],ve=new Qe;for(let ne=0;ne<_e;ne+=1){const Le=ne%2===0?-1:1,Oe=U[Math.floor($()*U.length)],C=Math.floor(ne/2)*2.9%(nn*3),ge=Math.abs((C+6)%12-0)<1.3||Math.abs((C+6)%12-12)<1.3;je.push({x:Le*(ge?9.1:8.2+$()*.8),z:-C+14,tall:.92+$()*.28,beat:$()*Math.PI*2,hat:Oe===2827320}),Se.setColorAt(ne,ve.setHex(Oe)),tt.setColorAt(ne,ve.setHex(oe[Math.floor($()*oe.length)]))}for(const ne of[Se,tt,Ge])ne.frustumCulled=!1,i.add(ne);const ie=new Zt,fe=Jg(tu,.5),Ee=new ut({color:1181702,emissive:16734748,emissiveIntensity:2.4,emissiveMap:e.glow,map:e.glow,transparent:!0,depthWrite:!1,roughness:1}),Ze=[0,1,2,3,4,5].map(()=>{const ne=new Ht,Le=new et(fe,y);Le.castShadow=!0;const Oe=new et(X,f);Oe.position.y=tu-.05,ne.add(Le,Oe);const He=new et(new Mt(.85,.6,.16,18).translate(0,.08,0),u),C=new et(new Ti(1,1).rotateX(-Math.PI/2),Ee);return C.position.y=.02,n.add(ne,He,C),{holder:ne,body:Le,fire:Oe,dish:He,mark:C}});return{group:n,update(ne,Le,Oe,He,C,ge){const Me=Oe%nn;i.position.z=Me;for(let le=0;le<kf;le+=1){const Je=Zg-le*nn-2,xe=ge===null?99:Math.abs(Je+Me-ge-1),Ke=Math.max(0,Math.min(1,Math.max(1.5-xe/6,(Je+Me+15)/6)));ie.position.set(0,8.65+Ke*.75,Je),ie.rotation.set(-Ke*1.45+Math.sin(Le*2+le)*.04,0,0),ie.scale.setScalar(1),ie.updateMatrix(),N.setMatrixAt(le,ie.matrix)}N.instanceMatrix.needsUpdate=!0;const Re=1+Math.sin(Le*17)*.05+Math.sin(Le*29)*.04;z.position.y=(Re-1)*1.5;for(let le=0;le<W.length;le+=1){const{light:Je,side:xe}=W[le],Ke=Oe+6,L=Math.floor(Ke/12)+le%2,E=Ke-L*12,Z=L%2===0==xe<0;Je.position.set(xe*(Zo-1.6),6.2,E),Je.color.copy(Z?ER:TR);const he=Math.max(0,1-Math.abs(E)/12);Je.intensity=46*he*Re*(1+C*1.4)}for(let le=0;le<je.length;le+=1){const Je=je[le],xe=Math.abs(Math.sin(Le*(4+He*5)+Je.beat))*(.06+He*.42);ie.position.set(Je.x,xe,Je.z),ie.rotation.set(0,Je.x<0?Math.PI/2:-Math.PI/2,Math.sin(Le*5+Je.beat)*(.05+He*.12)),ie.scale.setScalar(Je.tall),ie.updateMatrix(),Se.setMatrixAt(le,ie.matrix),tt.setMatrixAt(le,ie.matrix),Je.hat?ie.position.y+=He*xe*1.6:ie.scale.setScalar(.001),ie.updateMatrix(),Ge.setMatrixAt(le,ie.matrix)}Se.instanceMatrix.needsUpdate=!0,tt.instanceMatrix.needsUpdate=!0,Ge.instanceMatrix.needsUpdate=!0},candles(ne,Le,Oe,He){const C=Le.filter(ge=>ge.at-Oe>-12&&ge.at-Oe<70).slice(0,Ze.length);Ze.forEach((ge,Me)=>{const Re=C.length>Me?C[Me]:null;if(ge.holder.visible=Re!==null,ge.dish.visible=Re!==null,ge.mark.visible=Re!==null&&Re.tipping&&!Re.passed,!Re)return;const le=Oe-Re.at,Je=Re.landed?0:Math.sin(ne*21)*(Re.tipping?.03:0);ge.holder.position.set(Re.side*Bf,.12+Re.fall*.36,le),ge.holder.rotation.z=Re.side*(Re.fall*(Math.PI/2)+Je),ge.dish.position.set(Re.side*Bf,0,le),ge.body.material=Re.side<0?y:g,ge.fire.visible=!Re.landed,ge.mark.position.set(Re.side*(Bf-tu/2),.02,le);const xe=He?1:.75+Math.sin(ne*18)*.25;ge.mark.scale.set(tu*1.45,1,4.4*xe)})}}}const RR=9,CR=10;function PR(){const t=new nm;t.absarc(0,0,.62,Math.PI*.32,Math.PI*1.68,!1),t.absarc(.3,0,.525,Math.PI*1.58,Math.PI*.42,!0),t.closePath();const e=new bc(t,{depth:.09,bevelEnabled:!0,bevelSize:.03,bevelThickness:.025,bevelSegments:2,curveSegments:20});return e.translate(0,0,-.045),e}function LR(t){const e=new Ht,n=new ut({color:16773316,emissive:16767370,emissiveIntensity:.28,roughness:.85,bumpMap:t.paper,bumpScale:.8}),i=new ut({color:16761402,emissive:16751900,emissiveIntensity:.45,roughness:.45,metalness:.3,bumpMap:t.paper,bumpScale:.8}),r=new ut({color:3809848,roughness:.9,bumpMap:t.paper}),s=new ut({color:15325620,roughness:1,bumpMap:t.weave}),o=PR(),a=new Mt(.012,.012,1,5).translate(0,.5,0),l=new nt(.065,10,8),u=new Xi(.11,.026,5,10,Math.PI*.9),c=[];for(let h=0;h<RR;h+=1){const d=new Ht,p=new Ht,m=new et(o,n);m.castShadow=!0,p.add(m);const y=new et(l,r);y.position.set(-.36,.14,.08);const g=new et(u,r);g.position.set(-.32,-.08,.075),g.rotation.z=Math.PI*1.02,p.add(y,g);const f=new et(a,s);f.position.y=.55,d.add(p,f),d.visible=!1,e.add(d),c.push({group:d,moon:p,paper:m,string:f,showing:null,age:0})}return{group:e,update(h,d,p,m,y){for(const g of c){const f=g.showing;f&&(!p.includes(f)||m-f.at>3||g.age>.45)&&(g.showing=null,g.group.visible=!1)}for(const g of p){if(g.at-m>58||m-g.at>2.5||g.state==="taken"||c.some(v=>v.showing===g))continue;const f=c.find(v=>v.showing===null);if(!f)break;f.showing=g,f.age=0,f.paper.material=g.gold?i:n,f.group.visible=!0}for(const g of c){const f=g.showing;if(!f)continue;const v=Math.sin(d*1.7+f.at)*.06;if(f.state==="taken"){g.age+=h;const S=Math.min(1,g.age/.4);g.group.position.lerp(y,Math.min(1,h*18)),g.moon.scale.setScalar(Math.max(.01,1+Math.sin(S*Math.PI)*.7-S)*f.size),g.moon.rotation.y+=h*16,g.string.visible=!1;continue}const x=Math.max(0,m-f.at-.5);g.group.position.set(f.x+v,f.y+x*x*1.5,-(f.at-m)),g.group.rotation.z=-v*.6;const M=Math.max(0,1-Math.abs(f.at-m)/9);g.moon.scale.setScalar(f.size*(1+M*.16*Math.abs(Math.sin(d*8)))),g.string.position.y=.55*f.size,g.moon.rotation.y=Math.sin(d*1.2+f.at*2)*.4,g.string.visible=!0,g.string.scale.y=Math.max(.1,CR-g.group.position.y)}}}}const js="#fff4d6",aa="#ffd35c",eo="#ff5a45",bu="#6cf08a",zf="#2a0f1c",Jo="Rubik, ui-sans-serif, system-ui, sans-serif";class NR{constructor(e,n){this.shouts=[],this.big=null,this.spot=new B,this.clock=0,this.kit=e,this.camera=n}shout(e,n,i,r=1,s=.9){this.shouts.length>5&&this.shouts.shift(),this.shouts.push({text:e,at:n.clone(),age:0,long:s,size:r,colour:i})}caption(e,n,i=1.7,r=!1){this.big={text:e,colour:n,age:0,long:i,apart:r}}hush(){this.shouts=[]}clear(){var n;this.shouts=[],this.big=null;const e=this.kit.hud.canvas;(n=e.getContext("2d"))==null||n.clearRect(0,0,e.width,e.height)}draw(e,n){const i=this.kit.hud.canvas.getContext("2d");if(!i)return;this.clock+=e;const{width:r,height:s,free:o,shape:a}=this.kit.hud.layout(),l=this.kit.reducedMotion;i.clearRect(0,0,r,s);const u=a==="wide"?Math.min(34,Math.max(24,s/24)):a==="upright"?24:19,c={l:o.left+14,t:o.top+10,r:o.right-14,b:o.bottom-10};if(n.danger>.02){const p=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.42,r/2,s/2,Math.max(r,s)*.62);p.addColorStop(0,"rgba(255,60,40,0)"),p.addColorStop(1,`rgba(255,60,40,${(n.danger*.42).toFixed(3)})`),i.fillStyle=p,i.fillRect(0,0,r,s)}i.save(),i.beginPath(),i.rect(o.left,o.top,o.right-o.left,o.bottom-o.top),i.clip(),i.textAlign="center",i.textBaseline="middle",i.lineJoin="round";const h=this.drawCaption(i,e,u,a,c,l);if(n.countdown!==null){const p=l?1:1+.35*(n.countdown-Math.floor(n.countdown));this.word(i,String(Math.ceil(n.countdown)),(o.left+o.right)/2,h+u*1.3,u*2.1*p,js,c)}if(n.nana&&this.project(n.nana,r,s)){const p=l?0:Math.abs(Math.sin(this.clock*14))*u*.3;this.word(i,"!",this.spot.x,this.spot.y-u*.9-p,u*(1.1+n.wind*.9),eo,c)}if(n.hop&&this.project(n.hop,r,s)&&this.word(i,"Hop!",this.spot.x,this.spot.y-u,u*1.25,bu,c),n.cue&&this.project(n.rider,r,s)){const p=l?0:Math.abs(Math.sin(this.clock*9))*u*.45,m=u*3.6+p,y=Math.max(c.l+u*1.6,Math.min(c.r-u*1.6,this.spot.x+n.cue.x*m)),g=Math.max(c.t+u*1.6,Math.min(c.b-u*1.6,this.spot.y-n.cue.y*(m+u*2.4)));this.arrow(i,y,g,Math.atan2(-n.cue.y,n.cue.x),u*(1.15+n.cue.strength*.7),n.cue.strength>.6?eo:aa),n.cue.word&&this.word(i,n.cue.word,y,g+u*1.9,u*.95,js,c)}const d=[];for(const p of[...this.shouts].reverse()){if(p.age+=e,!this.project(p.at,r,s))continue;const m=p.age/p.long,y=l?1:m<.15?.4+m/.15*.8:1.2-Math.min(.2,(m-.15)*1.2);i.globalAlpha=Math.max(0,Math.min(1,(1-m)*3));const g=u*p.size;i.font=`800 ${Math.round(g)}px ${Jo}`;const f=i.measureText(p.text).width/2;let v=Math.min(c.b-g*.6,this.spot.y-u*.6)-u*m*1.6;for(const x of d)this.spot.x-f<x.r&&this.spot.x+f>x.l&&v+g*.55>x.t&&v-g*.55<x.b&&(v=x.t-g*.6);d.push({l:this.spot.x-f,r:this.spot.x+f,t:v-g*.55,b:v+g*.55}),this.word(i,p.text,this.spot.x,v,g*y,p.colour,c),i.globalAlpha=1}this.shouts=this.shouts.filter(p=>p.age<p.long),i.restore()}drawCaption(e,n,i,r,s,o){const a=this.big;if(!a)return s.t;if(a.age+=n,a.age>=a.long)return this.big=null,s.t;const l=(s.r-s.l)*.94;let u=i*(r==="wide"?2.7:r==="upright"?2.1:2);const c=x=>(e.font=`900 ${Math.round(u)}px ${Jo}`,e.measureText(x).width+u*.3);let h=[a.text];if(c(a.text)>l&&a.text.includes(" ")){const x=a.text.split(" ");let M=1e9;for(let S=1;S<x.length;S+=1){const T=[x.slice(0,S).join(" "),x.slice(S).join(" ")],_=Math.max(c(T[0]),c(T[1]));_<M&&(M=_,h=T)}}const d=a.apart&&r!=="upright";d&&(h=a.text.split(" "));const p=Math.max(...h.map(c)),m=d?l*.36:l;p>m&&(u*=m/p);const y=o?1:a.age<.13?1.9-a.age/.13*.95:.95+Math.min(.05,(a.age-.13)*.6),g=a.long-a.age,f=u*1.02,v=s.t+(d?1:h.length)*f/2+u*.1;return e.save(),e.globalAlpha=Math.max(0,Math.min(1,g*5)),e.translate((s.l+s.r)/2,v-(o||g>.2?0:(.2-g)*i*4)),o||e.rotate(-.035),e.scale(y,y),e.font=`900 ${Math.round(u)}px ${Jo}`,h.forEach((x,M)=>{const S=d?(M===0?-1:1)*l*.31:0,T=d?0:(M-(h.length-1)/2)*f;e.lineWidth=Math.max(5,u*.26),e.strokeStyle=zf,e.strokeText(x,S,T+u*.05),e.fillStyle=a.colour,e.fillText(x,S,T)}),e.restore(),d?s.t:v+h.length*f/2}project(e,n,i){return this.spot.copy(e).project(this.camera),this.spot.z>1?!1:(this.spot.set((this.spot.x*.5+.5)*n,(-this.spot.y*.5+.5)*i,0),!0)}word(e,n,i,r,s,o,a){e.font=`800 ${Math.round(s)}px ${Jo}`;const l=s*Math.min(1,(a.r-a.l)/(e.measureText(n).width+s*.24));e.font=`800 ${Math.round(l)}px ${Jo}`;const u=Math.min((a.r-a.l)/2,e.measureText(n).width/2+l*.12),c=Math.max(a.l+u,Math.min(a.r-u,i)),h=Math.max(a.t+l*.55,Math.min(a.b-l*.55,r));e.lineWidth=Math.max(4,l*.24),e.strokeStyle=zf,e.strokeText(n,c,h),e.fillStyle=o,e.fillText(n,c,h)}arrow(e,n,i,r,s,o){e.save(),e.translate(n,i),e.rotate(r),e.beginPath(),e.moveTo(s,0),e.lineTo(0,-s*.9),e.lineTo(0,-s*.4),e.lineTo(-s*.9,-s*.4),e.lineTo(-s*.9,s*.4),e.lineTo(0,s*.4),e.lineTo(0,s*.9),e.closePath(),e.lineWidth=Math.max(5,s*.3),e.strokeStyle=zf,e.stroke(),e.fillStyle=o,e.fill(),e.restore()}}const IR=`
attribute float aSize; attribute vec4 aTint; varying vec4 vTint; uniform float uScale;
void main() { vTint = aTint; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = aSize * uScale / max(0.1, -p.z); }`,DR=`
varying vec4 vTint;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0; float a = vTint.a * (1.0 - smoothstep(0.55, 1.0, d)); if (a < 0.01) discard;
  gl_FragColor = vec4(vTint.rgb, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class UR{constructor(e){this.live=[],this.geometry=new jt,this.uniforms={uScale:{value:600}},this.most=e,this.spots=new ni(new Float32Array(e*3),3),this.sizes=new ni(new Float32Array(e),1),this.tints=new ni(new Float32Array(e*4),4),this.geometry.setAttribute("position",this.spots),this.geometry.setAttribute("aSize",this.sizes),this.geometry.setAttribute("aTint",this.tints);const n=new zn({uniforms:this.uniforms,vertexShader:IR,fragmentShader:DR,transparent:!0,depthWrite:!1});this.points=new sw(this.geometry,n),this.points.frustumCulled=!1}emit(e){this.live.length>=this.most&&this.live.shift(),this.live.push({...e,age:0})}burst(e,n,i,r){for(let s=0;s<e;s+=1){const o=Math.random()*Math.PI*2,a=i*(.3+Math.random()*.7);this.emit({x:n.x,y:n.y,z:n.z,vx:Math.cos(o)*a,vy:(r.up??1)*i*(.2+Math.random()*.8),vz:Math.sin(o)*a,life:r.life*(.6+Math.random()*.6),size:r.size*(.6+Math.random()*.8),r:r.r,g:r.g,b:r.b,weight:r.weight,grow:r.grow})}}clear(){this.live=[]}update(e,n,i,r){this.uniforms.uScale.value=i/(2*Math.tan(r*Math.PI/360));const s=[];for(const o of this.live){if(o.age+=e,o.age>=o.life)continue;o.vy-=(o.weight??0)*e;const a=Math.exp(-e*1.4);o.vx*=a,o.vz*=a,o.x+=o.vx*e,o.y=Math.max(.04,o.y+o.vy*e),o.z+=o.vz*e+n;const l=s.length,u=1-o.age/o.life;this.spots.setXYZ(l,o.x,o.y,o.z),this.sizes.setX(l,o.size*(1+(o.grow??0)*(1-u))),this.tints.setXYZW(l,o.r,o.g,o.b,Math.min(1,u*1.6)*(o.grow?.45:1)),s.push(o)}this.live=s,this.geometry.setDrawRange(0,s.length),this.spots.needsUpdate=!0,this.sizes.needsUpdate=!0,this.tints.needsUpdate=!0}}const wr=(t,e,n)=>Math.max(e,Math.min(n,t));class Ea{constructor(e){this.phase="ride",this.time=0,this.after=0,this.distance=0,this.speed=yi,this.x=0,this.vx=0,this.tiltX=0,this.tiltZ=0,this.spinX=0,this.spinZ=0,this.leanX=0,this.leanY=0,this.air=0,this.rise=0,this.surge=0,this.buckPower=0,this.score=0,this.combo=0,this.bestCombo=0,this.moonsTaken=0,this.pullsSurvived=0,this.dodges=0,this.candlesCleared=0,this.act=0,this.pullSide=0,this.pullWind=0,this.cause="lean",this.moons=[],this.candles=[],this.pullIndex=0,this.limp=0,this.sinceHop=9,this.lastJolt="buck",this.joltAge=9,this.pullOwed=0,this.pointsOwed=0,this.worst=0,this.nextBuck=1.2,this.buckSide=1,this.nextMoon=0,this.moonX=0,this.moonCount=0,this.secondsPaid=0,this.events=e,this.reset()}reset(){this.phase="ride",this.time=0,this.after=0,this.distance=0,this.speed=yi,this.x=0,this.vx=0,this.tiltX=0,this.tiltZ=0,this.spinX=0,this.spinZ=0,this.leanX=0,this.leanY=0,this.air=0,this.rise=0,this.surge=0,this.buckPower=0,this.score=0,this.combo=0,this.bestCombo=0,this.moonsTaken=0,this.pullsSurvived=0,this.dodges=0,this.candlesCleared=0,this.pullSide=0,this.pullWind=0,this.pullIndex=0,this.pullOwed=0,this.pointsOwed=0,this.worst=0,this.act=0,this.limp=0,this.sinceHop=9,this.joltAge=9,this.lastJolt="buck",this.nextBuck=1.2,this.buckSide=Math.random()<.5?-1:1,this.moons=[],this.nextMoon=17,this.moonX=0,this.moonCount=0,this.secondsPaid=0;let e=Math.random()<.5?-1:1;this.candles=uR.flatMap(({at:n,pair:i})=>{e=Math.random()<.7?-e:e;const r={at:Ea.distanceAt(n),side:e,fall:0,speed:0,tipping:!1,landed:!1,passed:!1,pair:i,twin:!1};return i?[r,{...r,side:-e,twin:!0}]:[r]})}static distanceAt(e){return yi*e+(Sa-yi)*e*e/(2*$n)}static speedAt(e){return Math.sqrt(yi*yi+2*e*(Sa-yi)/$n)}get tilt(){return Math.hypot(this.tiltX,this.tiltZ)}get balance(){return this.phase==="fallen"?0:wr(1-this.tilt,.01,1)}get progress(){return wr(this.time/$n,0,1)}get handX(){return this.x+Math.sin(wr(this.tiltX,-1,1)*1.05)*2}step(e,n,i,r){if(this.phase!=="ride"){this.coast(e);return}this.time+=e,this.leanX=n,this.leanY=i;const s=this.time/$n;this.speed=yi+(Sa-yi)*Math.min(1,s),this.distance+=(this.speed+this.surge*3)*e,this.surge*=Math.exp(-e*4),this.buckPower*=Math.exp(-e*4.5),this.sinceHop+=e,this.joltAge+=e,this.act+1<wa.length&&this.time>=wa[this.act+1].at&&(this.act+=1,this.events.act(this.act)),this.balanceStep(e,n,i),this.hopStep(e,r),this.pullStep(e),this.buckStep(e,s),this.moonStep(),this.candleStep(e);const o=Math.floor(this.time);o>this.secondsPaid&&o<=$n&&(this.score+=(o-this.secondsPaid)*lR,this.secondsPaid=o),this.worst=Math.max(this.worst,this.tilt),this.tilt<.35&&(this.worst>.8&&this.tilt<1&&this.events.saved(),this.worst=0),this.tilt>=1?(this.phase="fallen",this.cause=this.joltAge<1.3?this.lastJolt:"lean",this.pullWind=0,this.events.fell(this.cause)):this.time>=$n&&(this.time=$n,this.phase="won",this.pullWind=0,this.events.won())}balanceStep(e,n,i){const r=this.air>.05?.6:1,s=Og*n*(n*this.tiltX<0?kg:1-.7*Math.abs(this.tiltX))*r*Math.min(1,.55+this.time*.15),o=-Og*i*(i*this.tiltZ>0?kg:.8)*r;this.limp=Math.abs(n)+Math.abs(i)>.05?0:this.limp+e;const a=nR*(1+Math.max(0,this.limp-3.5)*.5);this.spinX+=(a*this.tiltX+s-Bg*this.spinX)*e,this.spinZ+=(-2.2*this.tiltZ+o-Bg*this.spinZ)*e,this.tiltX+=this.spinX*e,this.tiltZ+=this.spinZ*e;const l=4.6*n+2.6*this.tiltX;this.vx+=(l-this.vx)*(1-Math.exp(-e*6)),this.x+=this.vx*e,Math.abs(this.x)>$o&&(this.x=wr(this.x,-$o,$o),this.vx*=-.3)}hopStep(e,n){if(n&&this.air<=0&&this.sinceHop>.2&&(this.rise=iR,this.air=.001,this.events.hop()),this.air>0&&(this.rise-=zg*e,this.air+=this.rise*e,this.air<=0)){this.air=0,this.rise=0;const i=this.sinceHop<.95?.85:.3;this.jolt(this.tiltX>=0?i:-i,0,null),this.sinceHop=0,this.events.land()}}jolt(e,n,i){this.spinX+=e,this.spinZ+=n,i&&(this.lastJolt=i,this.joltAge=0)}pullStep(e){const n=this.pullIndex<Gg.length?Gg[this.pullIndex]:null;if(this.pullOwed>0&&(this.pullOwed-=e,this.pullOwed<=0&&(this.pullsSurvived+=1,this.score+=this.pointsOwed,this.events.held(this.pointsOwed))),!n){this.pullWind=0;return}const i=1.05-.35*(this.time/$n);if(this.time<n.at-i){this.pullWind=0;return}if(this.pullWind===0){const s=Math.random();this.pullSide=this.pullIndex>1&&s<.22?0:s<.61?-1:1,this.events.windUp(this.pullSide)}if(this.pullWind=wr((this.time-(n.at-i))/i,.001,1),this.time<n.at)return;const r=this.air>.12;r?(this.dodges+=1,this.score+=aR*(this.act+1)):(this.pullOwed=.9,this.pointsOwed=oR*(this.act+1),this.pullSide===0?this.jolt((Math.random()-.5)*.7,n.power*1.45,"pull"):this.jolt(-this.pullSide*n.power,n.power*.35,"pull")),this.vx+=this.pullSide*n.power*1.6,this.surge=n.power,this.events.yank(this.pullSide,n.power,r),this.pullIndex+=1,this.pullWind=0}buckStep(e,n){if(this.nextBuck-=e,this.nextBuck>0)return;this.nextBuck=.95-n*.35+Math.random()*.3,this.buckSide=Math.random()<.75?-this.buckSide:this.buckSide;const i=.3+n*.3;this.buckPower=.6+n*1.1,this.air<=0&&this.jolt(this.buckSide*i,i*.3,this.joltAge>1.3?"buck":null),this.events.buck(i)}moonStep(){for(;this.nextMoon<this.distance+62;){const e=wr(this.nextMoon/Ea.distanceAt($n),0,1),n=1+e*.75,i=1.1+Math.random()*(2.1-e*.7);let r=this.moonX+(Math.random()<.5?-i:i);Math.abs(r)>3.6&&(r=this.moonX-Math.sign(r)*i),this.moonX=wr(r,-3.6,3.6),this.moonCount+=1;const s=this.moonCount%7===0;this.moons.push({at:this.nextMoon,x:this.moonX,y:s?3.5:2.55+Math.random()*.25,gold:s,size:n,state:"hanging"}),this.nextMoon+=(s?1.3:1.05-e*.2)*Ea.speedAt(this.nextMoon)}for(const e of this.moons){if(e.state!=="hanging"||this.distance<e.at-.3)continue;if(Math.abs(e.x-this.handX)<.8+e.size*.25&&(!e.gold||this.air>.35)){e.state="taken",this.combo=Math.min(m1,this.combo+1),this.bestCombo=Math.max(this.bestCombo,this.combo),this.moonsTaken+=1;const i=(e.gold?sR:rR)*this.combo;this.score+=i,this.events.grab(e,i)}else this.distance>e.at+.7&&(e.state="missed",e.gold||(this.events.miss(this.combo>1),this.combo=0))}this.moons.length>0&&this.moons[0].at<this.distance-14&&this.moons.shift()}candleStep(e){for(const n of this.candles){const i=n.at-this.distance;if(!n.tipping&&i<this.speed*2.1&&(n.tipping=!0,n.speed=.12,n.twin||this.events.creak(n)),n.tipping&&!n.landed&&(n.speed+=(.35+n.fall*5)*e,n.fall+=n.speed*e,n.fall>=1&&(n.fall=1,n.landed=!0,this.events.thud(n))),n.passed||i>.4||(n.passed=!0,n.twin))continue;const r=!n.pair&&(n.side<0?this.x-rc>.1:this.x+rc<-.1);if(this.air>.3)this.candlesCleared+=1,this.score+=Hg,this.events.cleared(Hg);else if(!r){this.combo=0;const s=this.tiltX===0?n.side:Math.sign(this.tiltX);this.rise=3,this.air=.01,this.jolt(s*1.15,.6,"candle"),this.events.bump(n)}}}coast(e){this.after+=e,this.speed*=Math.exp(-e*(this.phase==="fallen"?2.1:1.7)),this.distance+=this.speed*e,this.surge*=Math.exp(-e*4),this.buckPower*=Math.exp(-e*4),this.vx*=Math.exp(-e*5),this.x=wr(this.x+this.vx*e,-$o,$o),this.phase==="won"&&(this.tiltX*=Math.exp(-e*6),this.tiltZ*=Math.exp(-e*6),this.air>0&&(this.rise-=zg*e,this.air=Math.max(0,this.air+this.rise*e)));for(const n of this.candles)n.tipping&&!n.landed&&(n.speed+=(.35+n.fall*5)*e,n.fall=Math.min(1,n.fall+n.speed*e),n.fall>=1&&(n.landed=!0,this.events.thud(n)))}}const Hf=5.2,Qg=2.5,Gf=10,Vf=34,jg=3;function FR(t){const e=new Ti(Qg,Hf,Gf,Vf),n=new ut({map:t.rug,bumpMap:t.weave,bumpScale:.6,roughness:.95,side:Qn,alphaTest:.5}),i=new et(e,n);i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1;const r=e.attributes.position;let s=.15;const o=(a,l,u,c)=>{const h=Math.pow(Math.max(0,1-a/.42),1.7),d=u*(5+c.speed*.55),p=(1-c.taut*.75)*Math.min(1,c.speed/5),m=Math.sin(a*11-d)*.085*p+Math.sin(a*17-d*1.3+l*1.4)*.03*p,y=Math.exp(-Math.pow((a-.62)/.16,2))*c.buck*.42,g=Math.pow(Math.max(0,a-.72)/.28,2)*(.1+c.buck*.55+Math.sin(d*.9)*.08)*Math.min(1,c.speed/5);return Math.max(.035,.13*Math.min(1,c.speed/4+.3)+m+y+g)+h*c.handY-l*c.bank*.16*(1-h)};return{mesh:i,underfoot:()=>s,pose(a,l){let u=0;for(let c=0;c<=Vf;c+=1){const h=c/Vf,d=Math.pow(1-h,2.2);for(let p=0;p<=Gf;p+=1){const m=p/Gf*2-1,y=1-.55*Math.pow(Math.max(0,1-h/.3),1.6);r.setXYZ(u,m*Qg*y/2+l.x+(l.handX-l.x)*d,Math.max(.03,o(h,m,a,l)+m*m*.05*(1-l.taut)),l.z-jg+h*Hf),u+=1}}r.needsUpdate=!0,e.computeVertexNormals(),s=o(jg/Hf,0,a,l)}}}const OR=196,_t=t=>OR*Math.pow(2,t/12),ev=[[0,4,7,12],[5,9,12,17],[0,4,7,12],[7,11,14,19],[0,4,7,16],[5,9,12,17],[7,11,14,17],[0,7,12,16]],kR=[0,2,3,1,2,3,1,3],BR=[[12,99,16,14,12,99,7,9],[17,99,16,17,21,99,17,99],[19,99,16,12,14,16,12,99],[14,99,11,14,19,99,18,17],[16,16,12,99,16,16,19,99],[21,99,17,21,24,21,17,99],[23,19,14,19,18,14,11,14],[12,99,12,12,12,99,99,99]];function zR(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9;const r=e.createDynamicsCompressor();r.threshold.value=-10,r.ratio.value=12,r.attack.value=.003,r.release.value=.16;const s=e.createGain();s.gain.value=.55,i.connect(r).connect(s).connect(n);const o=e.createBuffer(2,Math.floor(e.sampleRate*1.5),e.sampleRate);for(let P=0;P<2;P+=1){const A=o.getChannelData(P);for(let R=0;R<A.length;R+=1)A[R]=(Math.random()*2-1)*Math.pow(1-R/A.length,3)}const a=e.createConvolver();a.buffer=o;const l=e.createGain();l.gain.value=.22,a.connect(l).connect(r);const u=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=u.getChannelData(0);for(let P=0;P<c.length;P+=1)c[P]=Math.random()*2-1;const h=(P,A,R)=>{const I=e.createBufferSource();I.buffer=u,I.loop=!0;const O=e.createBiquadFilter();O.type=P,O.frequency.value=A,O.Q.value=R;const N=e.createGain();return N.gain.value=0,I.connect(O).connect(N).connect(i),I.start(),{gain:N,filter:O}},d=h("bandpass",500,.6),p=h("bandpass",950,.9),m=e.createGain();m.gain.value=0,m.connect(i);const y=e.createGain();y.gain.value=.5,m.connect(y).connect(a);const g=(P,A,R,I,O,N,D=i,X=.006,G=.4)=>{const H=e.createOscillator(),z=e.createGain();if(H.type=P,H.frequency.setValueAtTime(A,I),R!==A&&H.frequency.exponentialRampToValueAtTime(Math.max(20,R),I+O),z.gain.setValueAtTime(1e-4,I),z.gain.exponentialRampToValueAtTime(N,I+X),z.gain.exponentialRampToValueAtTime(1e-4,I+O),H.connect(z).connect(D),D===i&&G>0){const W=e.createGain();W.gain.value=G,z.connect(W).connect(a)}H.start(I),H.stop(I+O+.03)},f=(P,A,R,I,O,N,D=i,X=.004,G=.9)=>{const H=e.createBufferSource();H.buffer=u,H.loop=!0;const z=e.createBiquadFilter();z.type=P,z.Q.value=G,z.frequency.setValueAtTime(A,I),R!==A&&z.frequency.exponentialRampToValueAtTime(R,I+O);const W=e.createGain();W.gain.setValueAtTime(1e-4,I),W.gain.exponentialRampToValueAtTime(N,I+X),W.gain.exponentialRampToValueAtTime(1e-4,I+O),H.connect(z).connect(W).connect(D),H.start(I,Math.random()),H.stop(I+O+.03)},v=(P,A,R,I,O)=>{const N=e.createOscillator();N.type="sawtooth";const D=e.createGain();D.gain.setValueAtTime(1e-4,R),D.gain.exponentialRampToValueAtTime(O,R+.04),D.gain.setValueAtTime(O,R+I*.7),D.gain.exponentialRampToValueAtTime(1e-4,R+I),P.forEach((X,G)=>{const H=R+I*G/Math.max(1,P.length-1);G===0?N.frequency.setValueAtTime(X,H):N.frequency.linearRampToValueAtTime(X,H)});for(const X of[0,1]){const G=e.createBiquadFilter();G.type="bandpass",G.Q.value=6,A.forEach((H,z)=>{const W=R+I*z/Math.max(1,A.length-1),$=X===0?H[0]:H[1];z===0?G.frequency.setValueAtTime($,W):G.frequency.linearRampToValueAtTime($,W)}),N.connect(G).connect(D)}D.connect(i),D.connect(a),N.start(R),N.stop(R+I+.05)},x=(P,A,R,I=.32)=>{g("sawtooth",_t(P+S),_t(P+S),A,I,R,m,.003),g("square",_t(P+12+S),_t(P+12+S),A,I*.6,R*.35,m,.003)};let M=0,S=0,T=0,_=0,w=!1;return{update(P){M=P.act;const A=e.currentTime;if(d.gain.gain.setTargetAtTime(P.rush*(P.playing?.13:.04),A,.12),d.filter.frequency.setTargetAtTime(320+P.rush*700+P.danger*500,A,.12),p.gain.gain.setTargetAtTime(.012+P.cheer*.17,A,.09),p.filter.frequency.setTargetAtTime(700+P.cheer*700,A,.12),m.gain.setTargetAtTime(P.playing?.62:.2,A,.15),P.playing!==w&&(w=P.playing,P.playing&&(T=0)),S=P.playing?M*2:0,e.state!=="running")return;_<A-.4&&(_=A+.03);const R=60/(P.playing?138+P.progress*62:104);for(;_<A+.13;){const I=Math.floor(T/8)%ev.length,O=_,N=T%8,D=ev[I];if(x(D[kR[N]%D.length],O,.075),N%4===0&&g("triangle",_t(D[0]-24+S),_t(D[0]-24+S),O,.3,.32,m),N%4===2&&P.playing&&g("triangle",_t(D[0]-17+S),_t(D[0]-17+S),O,.22,.24,m),P.playing){N%2===0&&g("sine",120,42,O,.14,N%4===0?.42:.2,m),N%4===2&&f("bandpass",1700,1500,O,.1,.2,m),f("highpass",7e3,7e3,O,.035,.035+P.progress*.03,m);const X=BR[I][N];X!==99&&(T>=16||N>7)&&(g("sawtooth",_t(X+12+S)*.985,_t(X+12+S),O,R*.62,.06,m,.02),g("sawtooth",_t(X+12+S)*1.004,_t(X+12+S)*1.004,O,R*.55,.035,m,.02))}T+=1,_+=R/2}},grab(P,A){const R=e.currentTime+.003;f("highpass",2600,5200,R,.12,.2);const I=12+[0,2,4,7,9,12][Math.min(5,P)];[0,4,7].forEach((O,N)=>g("triangle",_t(I+O),_t(I+O),R+N*.045,.34,.2)),A&&[12,16,19,24].forEach((O,N)=>g("square",_t(I+O),_t(I+O),R+.12+N*.05,.3,.05))},play(P){const A=e.currentTime+.003;if(P==="windUp"){v([170,240,330],[[480,1200],[620,1500]],A,.75,.2),f("bandpass",240,900,A,.75,.1,i,.5,5);for(let R=0;R<M;R+=1)v([150-R*22,205-R*26,270-R*34],[[420,1e3],[560,1300]],A+.03*R,.72,.1)}else if(P==="yank"){v([420,520,250],[[700,1700],[900,1400]],A,.34,.34),f("bandpass",3200,500,A,.2,.5),g("sine",160,45,A,.28+M*.05,.6);for(let R=0;R<M;R+=1)v([330-R*55,400-R*64,190-R*28],[[700,1300],[820,1200]],A+.02+R*.025,.36,.17)}else if(P==="dodge")g("sine",500,1700,A,.3,.22),v([300,620,760,420],[[300,2300],[300,2300],[760,1200],[760,1200]],A+.05,.75,.32);else if(P==="miss")g("triangle",300,170,A,.22,.13);else if(P==="hop")g("sine",190,640,A,.24,.3),g("triangle",95,320,A,.2,.16);else if(P==="land")g("sine",130,50,A,.16,.45),f("lowpass",900,200,A,.12,.3);else if(P==="buck")g("sine",92,44,A,.17,.32,i,.006,.1),f("lowpass",700,180,A,.12,.16);else if(P==="creak")for(let R=0;R<7;R+=1)g("sawtooth",210-R*14+Math.random()*24,120,A+R*.085,.07,.11);else P==="thud"?(g("sine",95,28,A,.55,.75),f("lowpass",1100,110,A,.4,.6)):P==="bump"?(g("square",210,60,A,.24,.2),g("sine",120,38,A,.3,.7),v([520,380],[[800,1300],[600,1e3]],A+.03,.26,.24)):P==="clear"?g("triangle",_t(19),_t(24),A,.24,.2):P==="fall"?(g("sine",1500,190,A,.75,.3,i,.02),v([560,700,300],[[800,1250],[820,1300],[500,900]],A+.03,.7,.28)):P==="skid"?(g("sine",110,34,A,.35,.8),f("bandpass",2300,500,A+.04,.85,.42,i,.02,2),[0,-1,-2,-3].forEach((R,I)=>g("sawtooth",_t(R*1-5),_t(R-5.6),A+.35+I*.2,I===3?.7:.19,.13))):P==="win"?([0,4,7,12,7,12,16,19].forEach((R,I)=>{g("sawtooth",_t(R+12),_t(R+12),A+I*.1,I===7?1.1:.2,.11),g("triangle",_t(R),_t(R),A+I*.1,.3,.2)}),v([300,640,820,420],[[300,2300],[300,2300],[760,1200],[760,1200]],A+.5,1.1,.34)):P==="held"?[7,12].forEach((R,I)=>g("triangle",_t(R+12+S),_t(R+12+S),A+I*.07,.2,.16)):P==="saved"?(g("sine",420,1250,A,.22,.2),[12,16,19].forEach((R,I)=>g("square",_t(R+12),_t(R+12),A+.1+I*.05,.2,.05))):P==="join"?([0,0,7,12].forEach((R,I)=>{g("sawtooth",_t(R+M*2),_t(R+M*2),A+I*.09,I===3?.42:.1,.13),g("square",_t(R+7+M*2),_t(R+7+M*2),A+I*.09,I===3?.42:.1,.06)}),f("highpass",5e3,2500,A+.27,.7,.2)):P==="moo"?(v([118,150,146,92],[[300,800],[560,1050],[520,900],[300,700]],A+.25,1.15,.5),v([59,75,73,46],[[260,700],[420,900],[420,900],[260,700]],A+.25,1.15,.4)):P==="quake"?(g("sine",70,20,A,1.1,.95),f("lowpass",700,70,A,.9,.8),v([300,340,180],[[700,1100],[800,1200],[600,1e3]],A+.12,.9,.34)):P==="step"?g("sine",64,28,A,.26,.42,i,.006,.2):P==="tick"&&g("square",880,880,A,.07,.09)}}}const HR={pull:"Nana pulled the rug out from under you. She has it back.",candle:"You hit a candle at full carpet. The candle is fine.",lean:"You leaned until there was no more rug to lean on.",buck:"The rug bucked and you did not buck back."},GR={pull:"RUGGED!",candle:"WAXED!",lean:"TOO MUCH LEAN!",buck:"BUCKED OFF!"},VR=["Yoink!","Yoooink!","YOOOINK!","YOOOOOINK!","YOOOOOOOINK!"],Fn=(t,e,n)=>Math.max(e,Math.min(n,t));function WR(t){const e=new Kp;e.background=new Qe(1903386),e.fog=new $p(1903386,26,84),e.environment=wR(t),e.environmentIntensity=.4;const n=new Jn(50,16/9,.1,140);t.renderer.toneMappingExposure=.95;const i=SR(t),r=bR(t,i),s=FR(i),o=pR(i),a=mR(i),l=LR(i),u=new UR(t.quality==="low"?160:420);e.add(r.group,s.mesh,o.group,a.group,l.group,u.points),e.add(new e1(16769732,5909040,.55));const c=new Nd(16769981,1.75);c.castShadow=!0;const h=t.quality==="high"?2048:1024;c.shadow.mapSize.set(h,h),c.shadow.camera.left=-10,c.shadow.camera.right=10,c.shadow.camera.top=12,c.shadow.camera.bottom=-20,c.shadow.camera.far=40,c.shadow.bias=-6e-4,c.shadow.normalBias=.03,c.position.set(3.5,15,7),c.target.position.set(0,0,-4),e.add(c,c.target);const d=new i1(16777215,0,15,1.2);e.add(d);let p=0,m=0;const y=(C,ge,Me,Re,le)=>{R||le<p||(d.color.setHex(C),d.position.set(ge,Me,Re),p=t.reducedMotion?le*.25:le)},g=zR(t),f=new NR(t,n),v=new me,x=new B,M=new B,S=new B,T=new B(0,1.7,-4),_=new B,w=new B,P=new B;let A=0,R=!0,I=!1,O=0,N=0,D=0,X=0,G=0,H=0,z=!1,W=0,$=!0,_e=!1,ze=!1,Y="";const K=()=>M.set(U.x,.1,2.5),de=(C,ge,Me,Re)=>{R||f.caption(C,ge,Me,Re)},ye=C=>{R||(X=Math.max(X,C))},ce=(C,ge,Me,Re,le)=>{R||f.shout(C,ge,Me,Re,le)},Se=C=>{R||g.play(C)},tt=(C,ge,Me,Re)=>u.burst(C,{x:ge,y:.15,z:Me},Re,{r:.78,g:.68,b:.6,size:.4,life:.8,grow:1.8,up:.5}),Ge=xR(i,(C,ge,Me)=>{if(C==="step"){Se("step"),ye(.09),tt(3,ge,Me+2,2);return}Se("quake"),ye(.75),m=1,D=1;for(let Re=0;Re<6;Re+=1)tt(6,ge-5+Re*2,Me+2,5)});e.add(Ge.group);const je={act(C){R||(Se("join"),C===3&&Se("moo"),de(wa[C].caption,C===4?eo:aa,1.9,C===4),D=1,m=Math.max(m,.6))},held(C){Se("held"),ce(`Held on! +${C}`,K(),js,1.1),y(16769704,U.x,2,.5,26),D=Math.max(D,.6)},saved(){Se("saved"),ce("Saved it!",K(),bu,1.5),y(10354608,U.x,2.2,.6,40),D=1},windUp(){Se("windUp")},yank(C,ge,Me){Se(Me?"dodge":"yank"),tt(12,U.x,1.6,2.4+ge),ce(Me?"Rug dodged!":VR[U.act],Me?K():a.head,Me?bu:eo,Me?1.5:1.4+U.act*.14,1),y(Me?10354608:16738890,U.x,1.6,-2.4,34+U.act*12),m=Math.max(m,.2+U.act*.12),D=Math.max(D,Me?1:.45),ye(.1+ge*.05+U.act*.05)},grab(C,ge){R||g.grab(U.combo,C.gold),S.set(C.x,C.y,0),u.burst(C.gold?26:14,S,C.gold?4.5:3.2,{r:1.7,g:C.gold?1.1:1.45,b:C.gold?.25:.8,size:.13,life:.7,weight:5}),ce(U.combo>1?`+${ge} x${U.combo}`:`+${ge}`,S,C.gold?aa:js,C.gold?1.6:1+U.combo*.07),D=Math.max(D,.3+U.combo*.12),y(C.gold?16756782:16772528,C.x,C.y-.4,.6,24+U.combo*7),U.combo===m1&&!ze&&(ze=!0,de("TO THE MOON!",aa,1.3))},miss(C){C&&Se("miss")},hop(){Se("hop"),tt(6,U.x,.4,1.8)},land(){Se("land"),tt(9,U.x,.3,2.6)},buck(){Se("buck"),U.act>1&&ye(.04+U.act*.02)},creak(){Se("creak")},thud(C){Se("thud");const ge=U.distance-C.at;for(let Me=0;Me<5;Me+=1)tt(4,C.side*(6-Me*1.5),ge,2.6);M.set(C.side*-.1,.5,ge),u.burst(16,M,3.4,{r:2.6,g:1.2,b:.35,size:.14,life:.8,weight:6}),ye(.16+U.act*.03),y(C.side<0?7143306:16736328,0,1.4,ge,46)},bump(C){Se("bump");const ge=C.side<0;M.set(U.x,.5,-.4),u.burst(22,M,4.4,{r:ge?.15:.9,g:ge?.75:.14,b:ge?.25:.12,size:.17,life:.9,weight:11}),ce("Ow! Wax!",K(),eo,1.5),D=Math.max(D,.6),ye(.34),y(ge?7143306:16736328,U.x,1,.5,38)},cleared(C){Se("clear"),ce(`+${C} hop`,K(),bu,1.15),y(10354608,U.x,1,.5,24),D=Math.max(D,.7)},fell(C){Se("fall"),f.hush(),de(GR[C],eo,1.6),m=Math.max(m,.5),ye(.3),G=0,H=Fn(U.tiltX*3.2,-3,3),z=!1,D=1},won(){Se("win"),de("YEE HAW!",aa,1.9),m=1,D=1;for(let C=0;C<110;C+=1){const[ge,Me,Re]=[[.9,.18,.16],[.16,.75,.3],[1,.72,.2],[1,.95,.8]][C%4];u.emit({x:U.x+(Math.random()-.5)*7,y:5+Math.random()*3,z:-5+Math.random()*8,vx:(Math.random()-.5)*2,vy:1,vz:0,life:2.6+Math.random(),size:.16,r:ge,g:Me,b:Re,weight:1.6})}}},U=new Ea(je),oe=()=>{const C=U.time<7;return U.phase!=="ride"?null:Math.abs(U.tiltX)>.4&&Math.abs(U.tiltX)>=Math.abs(U.tiltZ)?{x:-Math.sign(U.tiltX),y:0,strength:Math.abs(U.tiltX),word:C?"Lean!":""}:U.tiltZ>.45?{x:0,y:1,strength:U.tiltZ,word:"Forward!"}:U.pullWind>0?U.pullSide===0?{x:0,y:1,strength:.4,word:"Forward!"}:{x:U.pullSide,y:0,strength:.4,word:C?"Lean!":""}:null},ve=C=>{const ge=n.aspect<.8,Me=U.x+G,Re=U.phase==="ride"&&!t.reducedMotion?Fn((U.speed-yi)/(Sa-yi),0,1)*11+Math.min(1,U.surge/2.5)*U.act*.9:U.phase==="ride"?5:0,le=R?ge?88:70:(ge?60:51)+Re;if(Math.abs(n.fov-le)>.01&&(n.fov=$?le:n.fov+(le-n.fov)*(1-Math.exp(-C*6)),n.updateProjectionMatrix()),R){const xe=t.reducedMotion?0:Math.sin(A*.35)*.5;ge?(x.set(6.6,2,-1.9+xe*.3),M.set(0,-3.3,-1.75)):(x.set(6.6,1.9,-1+xe*.4),M.set(0,1.3,1.35+xe*.4))}else if(U.phase==="fallen"){const xe=Math.min(1,U.after/1.1);x.set(Me*.9,5-xe*2.9,(ge?9.8:7.3)-xe*(ge?.8:.6)),M.set(Me-(ge?0:xe*1.9),1.1+xe*(ge?3.35:.15),-4+xe*3.5)}else if(U.phase==="won"){const xe=Math.min(1,U.after/1.4);x.set(Me*.9,5-xe*2.4,(ge?9.8:7.3)-xe*.9),M.set(Me-(ge?0:xe*1.9),1.1+xe*(ge?4.2:.5),-4+xe*2.5)}else x.set(Me*(ge?.82:.6),(ge?6.3:5)+U.act*.3,ge?9.8:7.3),M.set(Me*(ge?.86:.7),1.1+U.act*.22+(U.act===4?.7:0),-4);const Je=$?1:1-Math.exp(-C*(U.phase==="ride"?9:5));$=!1,n.position.lerp(x,Je),T.lerp(M,Je),_.copy(T),t.reducedMotion&&(X=0),X>.002&&(n.position.x+=Math.sin(A*71)*X*.5,n.position.y+=Math.sin(A*83+1)*X*.5,X*=Math.exp(-C*7)),n.lookAt(_),!t.reducedMotion&&!R&&U.phase==="ride"&&n.rotateZ(U.tiltX*(.05+U.act*.012))},ie=(C,ge)=>{A+=C;const Me=R||U.phase!=="ride"?.05:.05+U.act*.09;D=Math.max(Me,D*Math.exp(-C*(U.phase==="ride"?1.9:.45)));const Re=U.phase,le=Fn(U.speed/Sa,0,1);m*=Math.exp(-C*5),(t.reducedMotion||R)&&(m=0),p*=Math.exp(-C*8),d.intensity=p;const Je=L=>{let E=0;for(const Z of U.candles){const he=Math.abs(U.distance-Z.at-L);Z.fall>.45&&he<2.4&&(E=Math.max(E,1.25*(1-he/2.4*(he/2.4))))}return R?0:E};if(a.pose(C,{hop:Je(-sc),clock:A,x:U.x,side:U.pullSide,wind:U.pullWind,heave:Math.min(1.4,U.surge*.75),speed:Re==="won"?U.speed:U.speed+U.after*3,mode:Re,after:U.after}),Ge.pose(C,{clock:A,nanaX:a.fists.x,carried:a.carried,side:U.pullSide,wind:U.pullWind,heave:Math.min(1.2,U.surge*.6),speed:Re==="won"?U.speed:U.speed+U.after*3,mode:Re,after:U.after,act:R?0:U.act,hop:Je}),s.pose(A,{x:U.x,z:-a.carried,handX:a.fists.x,handY:a.fists.y,buck:U.buckPower,taut:Fn(Math.max(U.pullWind,U.surge*.8),0,1),bank:Fn(U.tiltX,-1,1),speed:Re==="fallen"?8:U.speed}),Re==="fallen"){H*=Math.exp(-C*2.2);const L=5.6;G=Fn(U.x+G+H*C,-L,L)-U.x,U.after>.78&&!z&&(z=!0,Se("skid"),ce("Whump!",o.head,js,1.7,1.1),tt(20,U.x+G,1.1,3.6),R||(X=Math.max(X,.32))),z&&Math.random()<C*(t.quality==="low"?10:22)&&u.emit({x:U.x+G+(Math.random()-.5)*.4,y:.15,z:.75,vx:(Math.random()-.5)*.9,vy:1+Math.random()*.7,vz:-.3,life:1.3,size:.24,r:.42,g:.38,b:.4,grow:1.6})}else U.speed>3&&U.air<=0&&Math.random()<C*(t.quality==="low"?8:18)&&u.emit({x:U.x+(Math.random()-.5)*2.2,y:.1,z:2.1,vx:(Math.random()-.5)*.8,vy:.5+Math.random()*.5,vz:0,life:.8,size:.28,r:.78,g:.68,b:.6,grow:2});!R&&Re==="ride"&&U.act>1&&Math.random()<C*(t.quality==="low"?12:16*U.act)&&u.emit({x:U.x+(Math.random()<.5?-1.1:1.1),y:.1,z:1.9,vx:(Math.random()-.5)*2.5,vy:1+Math.random()*2,vz:2,life:.45,size:.09,r:3,g:1.5,b:.4,weight:6});const xe=U.moons.find(L=>L.state==="hanging"&&L.at-U.distance<3.4&&L.at-U.distance>-.6),Ke=xe!==void 0&&Re==="ride"&&Math.abs(xe.x-U.handX)<1.7;xe&&S.set(xe.x,xe.y,-(xe.at-U.distance)),o.pose(C,{clock:A,x:U.x,foot:s.underfoot(),air:U.air,tiltX:U.tiltX,tiltZ:U.tiltZ,leanX:U.leanX,buck:U.buckPower,mode:Re,after:U.after,hats:R?0:U.act,moon:Ke?S:null,slide:G}),l.update(C,A,U.moons,U.distance,o.hand),r.update(C,A,U.distance,D,m,!R&&U.act===wa.length-1?-g1-a.carried*.5:null),r.candles(A,R?[]:U.candles,U.distance,t.reducedMotion),ve(C),t.renderer.getDrawingBufferSize(v),u.update(C,ge,v.y,n.fov),g.update({playing:!R&&!I&&Re==="ride",progress:U.progress,rush:le*(Re==="ride"?1:.4),danger:Fn(U.tilt,0,1),cheer:R?.05:D,act:R?0:U.act})},fe=()=>{const C=Vg(U.score);C!==Y&&(Y!==""&&U.phase==="ride"&&t.hud.say(`Now: ${C}`,2),Y=C),t.hud.counter("score","Score",String(U.score)),t.hud.counter("time","Hold on",String(Math.max(0,Math.ceil($n-U.time)))),t.hud.meter("balance","Balance",U.phase==="won"?1:U.balance)},Ee=C=>{const ge=U.phase==="ride",Me=$n-U.time;x.set(U.x,1.5,0),w.copy(a.head);const Re=U.candles.find(xe=>xe.tipping&&!xe.passed),le=Re?Re.at-U.distance:99,Je=Re!==void 0&&U.air<=0&&le<U.speed*.8&&(Re.side<0?U.x-rc<.2:U.x+rc>-.2);Je&&P.set(U.x,.9,-le),f.draw(C,{rider:x,cue:oe(),nana:ge&&U.pullWind>0?w:null,wind:U.pullWind,hop:ge&&Je?P:null,countdown:ge&&Me<5?Me:null,danger:ge&&!t.reducedMotion?Fn((U.tilt-.5)*2,0,1):0})},Ze=()=>{I=!0,f.clear();const C=U.phase==="won",ge=Vg(U.score),Me=cR(U.score),Re=[{label:"Time on the rug",value:`${U.time.toFixed(1)} s`},{label:"Paper moons",value:String(U.moonsTaken)},{label:"Best streak",value:`x${U.bestCombo}`},{label:"Pulls survived",value:String(U.pullsSurvived+U.dodges)}];Me&&Re.push({label:`${Me.title} at`,value:String(Me.from)}),t.end({won:C,title:ge,reason:C?"Nana, Grandpa, bingo night, a bull and Great Grandma could not shift you.":HR[U.cause],results:Re})};let ne=null;const Le=new me;let Oe="";return{scene:e,camera:n,render:C=>{if(t.quality==="low"){C.render(e,n);return}if(C.getDrawingBufferSize(Le),!ne){const Me=new Nn(Le.x,Le.y,{type:Ln,samples:t.quality==="high"?4:0});ne=new Zb(C,Me),ne.setPixelRatio(1),ne.addPass(new Jb(e,n)),ne.addPass(new wo(new me(Le.x/2,Le.y/2),.3,.5,1.25)),ne.addPass(new jb)}const ge=`${Le.x}x${Le.y}`;ge!==Oe&&(Oe=ge,ne.setSize(Le.x,Le.y)),ne.render()},start(){R=!1,I=!1,U.reset(),u.clear(),Ge.clear(),m=0,p=0,ze=!1,Y="",f.clear(),O=0,N=0,D=.8,X=0,G=0,H=0,z=!1,W=0,$=!0,t.hud.objective("Stay on the rug"),f.caption(wa[0].caption,js,1.7),fe(),_e=!1},update(C,ge){_e||(_e=!0,t.hud.say(ge.device==="touch"?"Drag to lean. Tap Hop to hop.":ge.device==="gamepad"?"Left stick leans. A hops.":"A and D lean. Space hops.",4)),O=Fn(O*Math.exp(-C*7)+ge.look.x*5,-1,1),N=Fn(N*Math.exp(-C*7)+ge.look.y*5,-1,1);const Me=U.distance;U.step(C,Fn(ge.move.x+O,-1,1),Fn(ge.move.y+N,-1,1),ge.pressed("jump")),ie(C,U.distance-Me);const Re=Math.ceil($n-U.time);U.phase==="ride"&&Re<=5&&Re!==W&&(W=Re,Se("tick")),fe(),Ee(C),!I&&U.phase!=="ride"&&U.after>(U.phase==="won"?tR:eR)&&Ze()},idle(C){!R&&U.phase==="ride"&&(R=!0,$=!0,f.clear(),Ge.clear(),U.reset());const ge=U.distance;if(R){(U.phase!=="ride"||U.time>$n-2)&&(U.reset(),G=0);const Me=Math.sin(A*1.3)*.3;U.step(C,Fn((Me-U.tiltX)*4-U.spinX*1.4,-1,1)-U.x*.12,Fn(U.tiltZ*3+U.spinZ,-1,1),!1),U.x*=Math.exp(-C*1.5)}else U.step(C,0,0,!1);ie(C,U.distance-ge)},snapshot(){return R?{score:0,progress:0,health:1,stats:{speed:0,distance:0,tilt:0,tiltBack:0,place:0,height:0,combo:0,moons:0,pulls:0,dodges:0,candles:0,act:0,pull:0,pullSide:0}}:{score:U.score,progress:U.progress,health:U.phase==="won"?1:U.balance,stats:{speed:Math.round(U.speed*10)/10,distance:Math.round(U.distance*10)/10,tilt:U.tiltX,tiltBack:U.tiltZ,place:U.x,height:U.air,combo:U.combo,moons:U.moonsTaken,pulls:U.pullsSurvived,dodges:U.dodges,candles:U.candlesCleared,act:U.act,pull:U.pullWind,pullSide:U.pullSide}}}}}const XR={title:"Rug Rodeo",tagline:"It is her rug. You are on it.",briefing:"Nana wants her rug back and you are riding it like a bull. Lean to stay on, grab the paper moons, and last 30 seconds.",theme:{accent:"#ffd35c",ink:"#fff4d6",surface:"#2a0f1c"},actions:{jump:"Hop"},setup:WR},YR=["primary","secondary","jump","dash","use"],tv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],nv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},nu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},qR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Wf=56,$R=.16;class KR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Wf);this.stickVector={x:s/a*(l/Wf),y:-o/a*(l/Wf)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,p;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of n)nu[m]&&a.add(nu[m]);for(const m of this.tapped)nu[m]&&a.add(nu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const y=S=>Math.abs(m.axes[S]??0)>$R?m.axes[S]:0,g=y(0),f=y(1),v=y(2),x=y(3);let M=g!==0||f!==0||v!==0||x!==0;i+=g,r-=f,s+=v*2.6*e,o-=x*1.8*e;for(const[S,T]of Object.entries(qR))(d=m.buttons[Number(S)])!=null&&d.pressed&&(a.add(T),M=!0);(p=m.buttons[9])!=null&&p.pressed&&(u=!0),M&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const ZR=[],Xf={items:ZR},iv=Xf==null?void 0:Xf.items,am=(Array.isArray(iv)?iv:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),JR=new Set(am.map(t=>t.id)),rv=am.some(t=>t.kind==="coin"),iu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},QR={low:1,medium:1.5,high:2},jR={low:1e6,medium:16e5,high:16e5},Od=new Set,An=t=>(t&&Od.size<4e3&&Od.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...Od],writable:!1,configurable:!1});function Fe(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function eC(t,e){var Ce;await W1();let n={...iu},i={},r=0;try{const k=JSON.parse(pn.loadSaved()||"{}");if(k&&typeof k=="object"){const j=k.settings||{};n={volume:typeof j.volume=="number"?Math.min(1,Math.max(0,j.volume)):iu.volume,sensitivity:typeof j.sensitivity=="number"?Math.min(3,Math.max(.2,j.sensitivity)):iu.sensitivity,invertY:j.invertY===!0,quality:["low","medium","high"].includes(j.quality)?j.quality:iu.quality,reducedMotion:typeof j.reducedMotion=="boolean"?j.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},k.store&&typeof k.store=="object"&&(i=k.store),typeof k.best=="number"&&Number.isFinite(k.best)&&(r=Math.max(0,Math.floor(k.best)))}}catch{}const s=()=>pn.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Fe("canvas",{id:"toki-view",tabindex:0}),c=Fe("canvas",{id:"toki-hud-canvas"}),h=Fe("div",{class:"toki-objective"}),d=Fe("div",{class:"toki-meters"}),p=Fe("div",{class:"toki-counters"}),m=Fe("div",{class:"toki-say",role:"status"}),y=Fe("div",{class:"toki-crosshair",hidden:!0}),g=Fe("div",{class:"toki-say-room"},[m]),f=Fe("div",{id:"toki-hud"},[h,d,p,g,y]),v=Fe("div",{class:"toki-safe"}),x=Fe("div",{class:"toki-stick",hidden:!0},[Fe("div",{class:"toki-knob"})]),M=Fe("div",{class:"toki-touch-buttons",hidden:!0}),S=Fe("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Oe()}),T=Fe("div",{id:"toki-screen",hidden:!0}),_=Fe("div",{id:"toki-shell"},[u,c,f,x,M,S,T,v]);_.style.setProperty("--accent",t.theme.accent),_.style.setProperty("--ink",t.theme.ink),_.style.setProperty("--surface",t.theme.surface),e.replaceChildren(_),document.title=t.title;const w=new Wb({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=n.quality!=="low",w.shadowMap.type=yx,w.toneMapping=Tc,w.info.autoReset=!1;let P=1,A=0,R=!1;const I=()=>{const k=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),j=Math.sqrt(jR[n.quality]/k),pe=Math.min(window.devicePixelRatio||1,QR[n.quality],j)*P;Math.abs(pe-w.getPixelRatio())>.01&&w.setPixelRatio(pe)};I();const O=new AudioContext,N=O.createGain(),D=O.createAnalyser();D.fftSize=512,N.gain.value=n.volume,N.connect(D),D.connect(O.destination);const X=new Float32Array(D.fftSize);let G=0;const H=new Map,z=new Map;let W=0,$=null,_e=!1;const ze=[],Y=()=>{const k=_.getBoundingClientRect(),j=e.clientWidth||1,pe=e.clientHeight||1,q=oi=>{const mi=oi.getBoundingClientRect();return mi.width<1||mi.height<1?null:Object.freeze({left:Math.floor(mi.left-k.left),top:Math.floor(mi.top-k.top),right:Math.ceil(mi.right-k.left),bottom:Math.ceil(mi.bottom-k.top)})},we=window.getComputedStyle(v),We=oi=>Math.max(0,Math.round(parseFloat(oi)||0)),be=Object.freeze({top:We(we.paddingTop),right:We(we.paddingRight),bottom:We(we.paddingBottom),left:We(we.paddingLeft)}),at=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),bt=q(h),Nt=q(d),Vt=q(p),wn=q(g),Wn=q(M),qi=q(S);let Ii=be.left,Wt=be.top,Xn=j-be.right,pi=pe-be.bottom;for(const oi of[bt,qi,Vt,Nt,wn])oi&&(oi.top+oi.bottom<pe?Wt=Math.max(Wt,oi.bottom):pi=Math.min(pi,oi.top));return Wn&&Wn.top<pi&&Wn.bottom>Wt&&((Wn.left-Ii)*(pi-Wt)>=(Xn-Ii)*(Wn.top-Wt)?Xn=Math.min(Xn,Wn.left):pi=Wn.top),Xn=Math.max(Ii,Xn),pi=Math.max(Wt,pi),Object.freeze({width:j,height:pe,shape:at==="upright"||at==="short"?at:"wide",touch:!S.hidden,inset:be,objective:bt,meters:Nt,counters:Vt,say:wn,actions:Wn,pause:qi,free:Object.freeze({left:Ii,top:Wt,right:Xn,bottom:pi})})},K={layout(){return $??($=Y())},onLayout(k){typeof k=="function"&&ze.length<8&&ze.push(k)},objective(k){h.textContent!==k&&($=null),h.textContent=An(k),h.hidden=!k},meter(k,j,pe){let q=H.get(k);if(pe===null){q==null||q.row.remove(),H.delete(k),$=null;return}if(!q){$=null;const we=Fe("div",{class:"toki-meter-fill"}),We=Fe("div",{class:"toki-meter"},[Fe("span",{text:An(j)}),Fe("div",{class:"toki-meter-track"},[we])]);d.append(We),q={row:We,fill:we},H.set(k,q)}q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,pe))*100)}%`},counter(k,j,pe){let q=z.get(k);if(pe===null){q==null||q.row.remove(),z.delete(k),$=null;return}if(!q){$=null;const we=Fe("strong"),We=Fe("div",{class:"toki-counter"},[Fe("span",{text:An(j)}),we]);p.append(We),q={row:We,value:we},z.set(k,q)}q.value.textContent!==pe&&((q.value.textContent||"").length!==pe.length&&($=null),q.value.textContent=An(pe))},say(k,j=4){m.textContent=An(k),m.hidden=!k,$=null,window.clearTimeout(W),k&&(W=window.setTimeout(()=>{m.hidden=!0,$=null},j*1e3))},crosshair(k){y.hidden=!k},canvas:c},de=()=>{var k;K.objective("");for(const j of[...H.keys()])K.meter(j,"",null);for(const j of[...z.keys()])K.counter(j,"",null);K.say(""),K.crosshair(!1),(k=c.getContext("2d"))==null||k.clearRect(0,0,c.width,c.height)};let ye=a?"preview":"title",ce=!1,Se={title:"",reason:"",results:[],newBest:!1};const tt=(k,j)=>typeof k=="string"||typeof k=="number"?String(k).replace(/\s+/g," ").trim().slice(0,j):"",Ge={renderer:w,audio:{ctx:O,out:N},hud:K,owns:k=>JR.has(k)&&pn.owns(k),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(k,j){const pe=document.createElement("canvas");return pe.width=Math.max(1,Math.min(4096,Math.floor(k))),pe.height=Math.max(1,Math.min(4096,Math.floor(j))),pe},end(k){if(ye!=="playing")return;ye="ended",ce=!!(k!=null&&k.won),U.releaseAll(),ie();const j=Math.max(0,Math.floor(fe.snapshot().score||0)),pe=(Array.isArray(k==null?void 0:k.results)?k.results:[]).slice(0,6).map(we=>({label:tt(we==null?void 0:we.label,24),value:tt(we==null?void 0:we.value,24)})).filter(we=>we.label&&we.value),q=j>r;q&&(r=j,s()),Se={title:tt(k==null?void 0:k.title,40),reason:tt(k==null?void 0:k.reason,160),results:pe,newBest:q},pn.gameOver(j,ce),he("ended")},store:{get:k=>i[k],set(k,j){k.length>32||Object.keys(i).length>=16&&!(k in i)||(i[k]=typeof j=="string"?j.slice(0,120):j,s())}}};if(a){const k=(o.get("preview")||"").split(",").filter(Boolean);pn.setOwnedForPreview(k),f.hidden=!0;const j=new Kp;j.background=new Qe(1645345),j.add(new e1(14673663,2105898,1.1));const pe=new Nd(16777215,2.4);pe.position.set(3,5,4),pe.castShadow=!0,j.add(pe);const q=new Nd(10467327,1.2);q.position.set(-4,2,-3),j.add(q);const we=new et(new Jp(1.6,48),new ut({color:2369070,roughness:.9}));we.rotation.x=-Math.PI/2,we.receiveShadow=!0,j.add(we);const We=t.preview?t.preview(Ge,k):new Ht,be=new Kr().setFromObject(We),at=be.getSize(new B),bt=be.getCenter(new B),Nt=1.5/Math.max(at.x,at.y,at.z,.001),Vt=new Ht;We.position.sub(bt),Vt.add(We),Vt.scale.setScalar(Nt),Vt.position.y=at.y*Nt/2+.02,j.add(Vt);const wn=new Jn(38,1,.1,50);wn.position.set(2.1,1.5,2.6),wn.lookAt(0,.7,0);const Wn=()=>{const Wt=e.clientWidth||1,Xn=e.clientHeight||1;w.setSize(Wt,Xn,!1),wn.aspect=Wt/Xn,wn.updateProjectionMatrix()};new ResizeObserver(Wn).observe(e),Wn();let qi=0;const Ii=Wt=>{l||(Vt.rotation.y=Wt*6e-4),w.info.reset(),w.render(j,wn),qi+=1,pn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:qi,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,look:ou,audioPeak:0,camera:[wn.position.x,wn.position.y,wn.position.z],yaw:0,pitch:0,device:"keyboard"}),qi===3&&pn.ready(),window.requestAnimationFrame(Ii)};window.requestAnimationFrame(Ii);return}const je=YR.filter(k=>typeof t.actions[k]=="string"),U=new KR({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{ye==="playing"?Oe():ye==="paused"&&Me==="pause"&&He()},onTouch:()=>{Re=!0,le()},onStick:k=>{x.hidden=!k,k&&(x.style.left=`${k.x}px`,x.style.top=`${k.y}px`,x.firstElementChild.style.transform=`translate(${k.dx}px, ${k.dy}px)`)}});for(const k of je){const j=Fe("button",{type:"button",class:`toki-touch toki-touch-${k}`,text:An(t.actions[k])}),pe=q=>we=>{we.preventDefault(),U.setTouchAction(k,q)};j.addEventListener("pointerdown",pe(!0));for(const q of["pointerup","pointercancel","pointerleave"])j.addEventListener(q,pe(!1));M.append(j)}let oe=!1;const ve=()=>{var k;if(U.device==="keyboard")try{const j=u.requestPointerLock();(k=j==null?void 0:j.catch)==null||k.call(j,()=>{})}catch{}},ie=()=>{document.pointerLockElement&&document.exitPointerLock(),oe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?oe=!0:oe&&ye==="playing"&&(oe=!1,Oe())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ye==="playing"&&Oe()}),u.addEventListener("pointerdown",k=>{window.focus(),ye==="playing"&&k.pointerType==="mouse"&&ve()});const fe=t.setup(Ge),Ee={};for(const k of t.options||[])Ee[k.id]=((Ce=k.choices[0])==null?void 0:Ce.id)??"";let Ze=0,ne=0;const Le=()=>{de(),U.releaseAll(),fe.start({...Ee}),Ze=0,ne=0,G=0,ye="playing",he(null),O.resume(),pn.gameplayStart(),ve(),R=!1,A=0},Oe=()=>{ye==="playing"&&(ye="paused",U.releaseAll(),ie(),O.suspend(),he("pause"))},He=()=>{ye==="paused"&&(ye="playing",he(null),O.resume(),ve())},C=()=>{de(),ye="title",O.resume(),he("title")};pn.onPause(()=>Oe()),pn.onContinue(()=>{ye!=="ended"||ce||!rv||!fe.resume||(U.releaseAll(),fe.resume(),ye="playing",he(null),O.resume())}),window.addEventListener("keydown",k=>{k.code!=="Enter"||k.repeat||Me!=="title"&&Me!=="ended"&&Me!=="pause"||(k.preventDefault(),Me==="pause"?He():Le())});const ge=k=>{var j;k&&(window.parent===window||(j=navigator.userActivation)!=null&&j.hasBeenActive)&&k.focus({preventScroll:!0})};let Me=null,Re=!1;function le(){const k=Re&&Me===null;M.hidden===k&&($=null,_e=!0),M.hidden=!k,S.hidden=!k}let Je="title";const xe=(k,j,pe,q=!1)=>Fe("button",{id:k,type:"button",class:q?"toki-button toki-primary":"toki-button",text:j,onclick:pe}),Ke=(k,j,pe,q)=>Fe("div",{class:"toki-field"},[Fe("span",{class:"toki-label",text:k}),Fe("div",{class:"toki-segmented",role:"group","aria-label":k},j.map(we=>Fe("button",{type:"button",class:"toki-segment","aria-pressed":String(pe()===we.id),text:we.label,onclick:()=>{q(we.id),he(Me)}})))]),L=(k,j,pe,q,we,We)=>{const be=Fe("input",{type:"range",min:j,max:pe,step:q,value:we,"aria-label":k,oninput:()=>{We(Number(be.value)),s()}});return Fe("label",{class:"toki-field"},[Fe("span",{class:"toki-label",text:k}),be])},E=(k,j,pe)=>{const q=Fe("input",{type:"checkbox","aria-label":k,oninput:()=>{pe(q.checked),s()}});return q.checked=j,Fe("label",{class:"toki-field toki-toggle"},[Fe("span",{class:"toki-label",text:k}),q])},Z=()=>am.length>0&&pn.hasStore()?xe("toki-store","Store",()=>pn.openStore()):null;function he(k){if(Me=k,le(),T.hidden=k===null,T.dataset.screen=k??"",f.hidden=ye!=="playing"&&ye!=="paused",$=null,k===null){T.replaceChildren(),ge(u);return}let j;if(k==="title")j=Fe("div",{class:"toki-panel toki-title"},[Fe("h1",{text:An(t.title)}),Fe("p",{class:"toki-tagline",text:An(t.tagline)}),Fe("p",{class:"toki-briefing",text:An(t.briefing)}),...(t.options||[]).map(pe=>Ke(An(pe.label),pe.choices.map(q=>({id:q.id,label:An(q.label)})),()=>Ee[pe.id],q=>{Ee[pe.id]=q})),Fe("div",{class:"toki-row"},[xe("toki-play","Play",Le,!0),Z(),xe("toki-settings","Settings",()=>{Je="title",he("settings")}),xe("toki-controls","Controls",()=>{Je="title",he("controls")})])]);else if(k==="pause")j=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Paused"}),Fe("div",{class:"toki-column"},[xe("toki-resume","Resume",He,!0),Z(),xe("toki-settings","Settings",()=>{Je="pause",he("settings")}),xe("toki-controls","Controls",()=>{Je="pause",he("controls")}),xe("toki-restart","Restart",Le),xe("toki-title","Quit to title",C)])]);else if(k==="ended"){const pe=Math.max(0,Math.floor(fe.snapshot().score||0)),q=we=>we.toLocaleString("en-US");j=Fe("div",{class:`toki-panel toki-ended ${ce?"toki-won":"toki-lost"}`},[Fe("p",{class:"toki-tagline",text:ce?"Run complete":"Run over"}),Fe("h2",{text:An(Se.title)||(ce?"You made it":"Not this time")}),Se.reason?Fe("p",{class:"toki-briefing",text:An(Se.reason)}):null,Fe("div",{class:"toki-scoreline"},[Fe("div",{class:"toki-score"},[Fe("span",{class:"toki-label",text:"Score"}),Fe("strong",{text:q(pe)})]),Fe("div",{class:"toki-score toki-best"},[Fe("span",{class:"toki-label",text:Se.newBest?"New best":"Best"}),Fe("strong",{text:q(Math.max(r,pe))})])]),Se.results.length?Fe("dl",{class:"toki-results"},Se.results.flatMap(we=>[Fe("dt",{text:An(we.label)}),Fe("dd",{text:An(we.value)})])):null,Fe("div",{class:"toki-row"},[xe("toki-again","Play again",Le,!0),!ce&&rv&&fe.resume&&pn.hasContinue()?xe("toki-continue","Continue",()=>pn.offerContinue()):null,Z(),xe("toki-title","Title",C)])])}else if(k==="settings")j=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Settings"}),L("Volume",0,1,.05,n.volume,pe=>{n.volume=pe,N.gain.value=pe}),L("Look sensitivity",.2,3,.1,n.sensitivity,pe=>{n.sensitivity=pe}),E("Invert look up and down",n.invertY,pe=>{n.invertY=pe}),Ke("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,pe=>{n.quality=pe,w.shadowMap.enabled=pe!=="low",P=1,R=!1,A=0,I(),s()}),E("Reduce motion",n.reducedMotion,pe=>{n.reducedMotion=pe}),Fe("div",{class:"toki-row"},[xe("toki-back","Back",()=>he(Je),!0)])]);else{const pe=[["Move",tv[0][1],"Left stick"],["Look",tv[1][1],"Right stick"],...je.map(q=>[t.actions[q],nv[q].keyboard,nv[q].controller]),["Pause","Esc or P","Start"]];j=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Controls"}),Fe("table",{class:"toki-table"},[Fe("thead",{},[Fe("tr",{},[Fe("th",{text:""}),Fe("th",{text:"Keyboard and mouse"}),Fe("th",{text:"Controller"})])]),Fe("tbody",{},pe.map(([q,we,We])=>Fe("tr",{},[Fe("th",{text:q}),Fe("td",{text:we}),Fe("td",{text:We})])))]),Fe("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Fe("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Fe("div",{class:"toki-row"},[xe("toki-back","Back",()=>he(Je),!0)])])}T.replaceChildren(j),T.scrollTop=0,ge(j.querySelector(".toki-primary"))}const ue=()=>{var pe;const k=e.clientWidth||1,j=e.clientHeight||1;I(),w.setSize(k,j,!1),fe.camera.aspect=k/j,fe.camera.updateProjectionMatrix(),c.width=k,c.height=j,$=null,_e=!0,(pe=fe.resize)==null||pe.call(fe,k,j)};new ResizeObserver(ue).observe(e),ue();const Pe=new B,Ne=new B;let re=ou;const ae=()=>{const k=fe.scene,j={...ou,environment:k.environment!==null,fog:k.fog!==null,post:typeof fe.render=="function"};return k.traverseVisible(pe=>{if(pe instanceof Rc){j.lights+=1,pe.castShadow&&(j.shadowLights+=1);return}if(!(pe instanceof et))return;j.meshes+=1,pe.castShadow&&(j.casters+=1);const q=Array.isArray(pe.material)?pe.material[0]:pe.material;q&&(q instanceof ut?(j.lit+=1,(q.map||q.bumpMap||q.normalMap||q.roughnessMap)&&(j.textured+=1),(q.bumpMap||q.normalMap)&&(j.relief+=1),(j.environment||q.envMap)&&(j.reflecting+=1)):q instanceof Vw||q instanceof Gw||q instanceof lg?(j.lit+=1,(q.map||q.bumpMap||q.normalMap)&&(j.textured+=1),(q.bumpMap||q.normalMap)&&(j.relief+=1),!(q instanceof lg)&&q.envMap&&(j.reflecting+=1)):q instanceof rl?j.unlit+=1:j.custom+=1)}),j},Ae=[];let F=performance.now(),se=0,te=0;const Ie=k=>{var bt;const j=(k-F)/1e3;F=k;const pe=Math.min(Math.max(j,0),1/20);if(te+=1,_e){_e=!1;const Nt=K.layout();for(const Vt of ze)Vt(Nt)}ye==="playing"?(U.beginFrame(pe),fe.update(pe,U),Ze+=1,ne+=pe):(ye==="title"||ye==="ended")&&((bt=fe.idle)==null||bt.call(fe,pe)),w.info.reset(),fe.render?fe.render(w):w.render(fe.scene,fe.camera);const q=j>.25;ye!=="paused"&&!q&&(Ae.push(j),Ae.length>90&&Ae.shift());const we=Ae.reduce((Nt,Vt)=>Nt+Vt,0)/Math.max(1,Ae.length),We=we>0?1/we:0;if(te%6===0&&O.state==="running"){D.getFloatTimeDomainData(X);let Nt=0;for(let Vt=0;Vt<X.length;Vt+=1)Nt+=X[Vt]*X[Vt];G=Math.max(G,Math.sqrt(Nt/X.length))}if(q)se=0;else if(ye!=="paused"&&Ae.length>=45&&!R){if(A>0)We<A*1.1&&(R=!0,P=1,I(),Ae.length=0),A=0,se=0;else if(se=We<50?se+j:0,se>1.5&&P>.5){const Nt=P===1;Nt&&(A=We),P=Math.max(.5,P*(Nt?.7:.85)),I(),se=0,Ae.length=0}}(te===2||te%60===0)&&(re=ae());const be=fe.snapshot();fe.camera.getWorldPosition(Ne),fe.camera.getWorldDirection(Pe);const at={phase:ye,score:Math.max(0,Math.floor(be.score||0)),progress:Math.min(1,Math.max(0,be.progress||0)),health:Math.min(1,Math.max(0,be.health??1)),stats:be.stats||{},tick:Ze,runSeconds:ne,fps:We,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,look:re,audioPeak:G,camera:[Ne.x,Ne.y,Ne.z],yaw:Math.atan2(Pe.x,Pe.z),pitch:Math.asin(Math.max(-1,Math.min(1,Pe.y))),device:U.device};pn.report(at),te===2&&pn.ready(),window.requestAnimationFrame(Ie)};he("title"),window.requestAnimationFrame(Ie)}function tC(){const t=la.useRef(null),e=la.useRef(!1);return la.useEffect(()=>{e.current||!t.current||(e.current=!0,eC(XR,t.current))},[]),gv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}Mx(document.getElementById("root")).render(gv.jsx(tC,{}));
