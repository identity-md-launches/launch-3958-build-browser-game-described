(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var sv={exports:{}},uc={},av={exports:{}},ut={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nl=Symbol.for("react.element"),y1=Symbol.for("react.portal"),S1=Symbol.for("react.fragment"),w1=Symbol.for("react.strict_mode"),E1=Symbol.for("react.profiler"),T1=Symbol.for("react.provider"),A1=Symbol.for("react.context"),b1=Symbol.for("react.forward_ref"),R1=Symbol.for("react.suspense"),C1=Symbol.for("react.memo"),P1=Symbol.for("react.lazy"),_m=Symbol.iterator;function L1(t){return t===null||typeof t!="object"?null:(t=_m&&t[_m]||t["@@iterator"],typeof t=="function"?t:null)}var ov={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},lv=Object.assign,uv={};function Aa(t,e,n){this.props=t,this.context=e,this.refs=uv,this.updater=n||ov}Aa.prototype.isReactComponent={};Aa.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Aa.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function cv(){}cv.prototype=Aa.prototype;function kd(t,e,n){this.props=t,this.context=e,this.refs=uv,this.updater=n||ov}var Bd=kd.prototype=new cv;Bd.constructor=kd;lv(Bd,Aa.prototype);Bd.isPureReactComponent=!0;var xm=Array.isArray,fv=Object.prototype.hasOwnProperty,zd={current:null},hv={key:!0,ref:!0,__self:!0,__source:!0};function dv(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)fv.call(e,i)&&!hv.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:nl,type:t,key:s,ref:a,props:r,_owner:zd.current}}function N1(t,e){return{$$typeof:nl,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Hd(t){return typeof t=="object"&&t!==null&&t.$$typeof===nl}function I1(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Mm=/\/+/g;function Nc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?I1(""+t.key):e.toString(36)}function su(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case nl:case y1:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+Nc(a,0):i,xm(r)?(n="",t!=null&&(n=t.replace(Mm,"$&/")+"/"),su(r,e,n,"",function(u){return u})):r!=null&&(Hd(r)&&(r=N1(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Mm,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",xm(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+Nc(s,o);a+=su(s,e,n,l,r)}else if(l=L1(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+Nc(s,o++),a+=su(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function fl(t,e,n){if(t==null)return t;var i=[],r=0;return su(t,i,"","",function(s){return e.call(n,s,r++)}),i}function D1(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Un={current:null},au={transition:null},U1={ReactCurrentDispatcher:Un,ReactCurrentBatchConfig:au,ReactCurrentOwner:zd};function pv(){throw Error("act(...) is not supported in production builds of React.")}ut.Children={map:fl,forEach:function(t,e,n){fl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return fl(t,function(){e++}),e},toArray:function(t){return fl(t,function(e){return e})||[]},only:function(t){if(!Hd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ut.Component=Aa;ut.Fragment=S1;ut.Profiler=E1;ut.PureComponent=kd;ut.StrictMode=w1;ut.Suspense=R1;ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=U1;ut.act=pv;ut.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=lv({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=zd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)fv.call(e,l)&&!hv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:nl,type:t.type,key:r,ref:s,props:i,_owner:a}};ut.createContext=function(t){return t={$$typeof:A1,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:T1,_context:t},t.Consumer=t};ut.createElement=dv;ut.createFactory=function(t){var e=dv.bind(null,t);return e.type=t,e};ut.createRef=function(){return{current:null}};ut.forwardRef=function(t){return{$$typeof:b1,render:t}};ut.isValidElement=Hd;ut.lazy=function(t){return{$$typeof:P1,_payload:{_status:-1,_result:t},_init:D1}};ut.memo=function(t,e){return{$$typeof:C1,type:t,compare:e===void 0?null:e}};ut.startTransition=function(t){var e=au.transition;au.transition={};try{t()}finally{au.transition=e}};ut.unstable_act=pv;ut.useCallback=function(t,e){return Un.current.useCallback(t,e)};ut.useContext=function(t){return Un.current.useContext(t)};ut.useDebugValue=function(){};ut.useDeferredValue=function(t){return Un.current.useDeferredValue(t)};ut.useEffect=function(t,e){return Un.current.useEffect(t,e)};ut.useId=function(){return Un.current.useId()};ut.useImperativeHandle=function(t,e,n){return Un.current.useImperativeHandle(t,e,n)};ut.useInsertionEffect=function(t,e){return Un.current.useInsertionEffect(t,e)};ut.useLayoutEffect=function(t,e){return Un.current.useLayoutEffect(t,e)};ut.useMemo=function(t,e){return Un.current.useMemo(t,e)};ut.useReducer=function(t,e,n){return Un.current.useReducer(t,e,n)};ut.useRef=function(t){return Un.current.useRef(t)};ut.useState=function(t){return Un.current.useState(t)};ut.useSyncExternalStore=function(t,e,n){return Un.current.useSyncExternalStore(t,e,n)};ut.useTransition=function(){return Un.current.useTransition()};ut.version="18.3.1";av.exports=ut;var co=av.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F1=co,O1=Symbol.for("react.element"),k1=Symbol.for("react.fragment"),B1=Object.prototype.hasOwnProperty,z1=F1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,H1={key:!0,ref:!0,__self:!0,__source:!0};function mv(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)B1.call(e,i)&&!H1.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:O1,type:t,key:s,ref:a,props:r,_owner:z1.current}}uc.Fragment=k1;uc.jsx=mv;uc.jsxs=mv;sv.exports=uc;var gv=sv.exports;const ou={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},G1="arcade-sdk",V1="arcade-host",vv=2,qf=/^[a-z][a-z0-9-]{1,23}$/,_v=4096;let lu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:ou,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},ym=!1,$f=new Set,Kf="",Zf=null,fo=!1,Jf=null,to=!1,uu="",no=null;function as(t){window.parent!==window&&window.parent.postMessage({ns:G1,v:vv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==V1||e.v!==vv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?($f=new Set(e.owned.filter(n=>typeof n=="string"&&qf.test(n))),typeof e.saved=="string"&&e.saved.length<=_v&&(Kf=e.saved),to=e.store===!0,uu=typeof e.coin=="string"&&qf.test(e.coin)?e.coin:"",no==null||no(),no=null):e.type==="continue"&&fo&&Zf?(fo=!1,Zf()):e.type==="pause"&&Jf&&Jf())});function W1(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);no=()=>{window.clearTimeout(n),e()},as({type:"hello"})})}const pn={ready(){ym||(ym=!0,as({type:"ready"}))},gameplayStart(){fo=!1,as({type:"gameplayStart"})},gameOver(t,e){fo=!e,as({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){lu=t},owns(t){return $f.has(t)},setOwnedForPreview(t){$f=new Set(t.filter(e=>qf.test(e)))},onContinue(t){Zf=t},onPause(t){Jf=t},hasStore(){return to},hasContinue(){return to&&uu!==""},openStore(){to&&as({type:"store"})},offerContinue(){to&&uu&&fo&&as({type:"store",item:uu})},loadSaved(){return Kf},save(t){t.length>_v||(Kf=t,as({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...lu,stats:{...lu.stats},camera:[...lu.camera]}),writable:!1,configurable:!1});var xv={exports:{}},si={},Mv={exports:{}},yv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(V,H){var Y=V.length;V.push(H);e:for(;0<Y;){var $=Y-1>>>1,de=V[$];if(0<r(de,H))V[$]=H,V[Y]=de,Y=$;else break e}}function n(V){return V.length===0?null:V[0]}function i(V){if(V.length===0)return null;var H=V[0],Y=V.pop();if(Y!==H){V[0]=Y;e:for(var $=0,de=V.length,Fe=de>>>1;$<Fe;){var ne=2*($+1)-1,ve=V[ne],be=ne+1,we=V[be];if(0>r(ve,Y))be<de&&0>r(we,ve)?(V[$]=we,V[be]=Y,$=be):(V[$]=ve,V[ne]=Y,$=ne);else if(be<de&&0>r(we,Y))V[$]=we,V[be]=Y,$=be;else break e}}return H}function r(V,H){var Y=V.sortIndex-H.sortIndex;return Y!==0?Y:V.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],u=[],c=1,f=null,d=3,p=!1,m=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(V){for(var H=n(u);H!==null;){if(H.callback===null)i(u);else if(H.startTime<=V)i(u),H.sortIndex=H.expirationTime,e(l,H);else break;H=n(u)}}function M(V){if(y=!1,x(V),!m)if(n(l)!==null)m=!0,X(E);else{var H=n(u);H!==null&&B(M,H.startTime-V)}}function E(V,H){m=!1,y&&(y=!1,h(w),w=-1),p=!0;var Y=d;try{for(x(H),f=n(l);f!==null&&(!(f.expirationTime>H)||V&&!R());){var $=f.callback;if(typeof $=="function"){f.callback=null,d=f.priorityLevel;var de=$(f.expirationTime<=H);H=t.unstable_now(),typeof de=="function"?f.callback=de:f===n(l)&&i(l),x(H)}else i(l);f=n(l)}if(f!==null)var Fe=!0;else{var ne=n(u);ne!==null&&B(M,ne.startTime-H),Fe=!1}return Fe}finally{f=null,d=Y,p=!1}}var T=!1,_=null,w=-1,U=5,C=-1;function R(){return!(t.unstable_now()-C<U)}function N(){if(_!==null){var V=t.unstable_now();C=V;var H=!0;try{H=_(!0,V)}finally{H?D():(T=!1,_=null)}}else T=!1}var D;if(typeof g=="function")D=function(){g(N)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,I=P.port2;P.port1.onmessage=N,D=function(){I.postMessage(null)}}else D=function(){v(N,0)};function X(V){_=V,T||(T=!0,D())}function B(V,H){w=v(function(){V(t.unstable_now())},H)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(V){V.callback=null},t.unstable_continueExecution=function(){m||p||(m=!0,X(E))},t.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<V?Math.floor(1e3/V):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(V){switch(d){case 1:case 2:case 3:var H=3;break;default:H=d}var Y=d;d=H;try{return V()}finally{d=Y}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(V,H){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var Y=d;d=V;try{return H()}finally{d=Y}},t.unstable_scheduleCallback=function(V,H,Y){var $=t.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?$+Y:$):Y=$,V){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=Y+de,V={id:c++,callback:H,priorityLevel:V,startTime:Y,expirationTime:de,sortIndex:-1},Y>$?(V.sortIndex=Y,e(u,V),n(l)===null&&V===n(u)&&(y?(h(w),w=-1):y=!0,B(M,Y-$))):(V.sortIndex=de,e(l,V),m||p||(m=!0,X(E))),V},t.unstable_shouldYield=R,t.unstable_wrapCallback=function(V){var H=d;return function(){var Y=d;d=H;try{return V.apply(this,arguments)}finally{d=Y}}}})(yv);Mv.exports=yv;var X1=Mv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Y1=co,ii=X1;function Ee(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Sv=new Set,Ro={};function Es(t,e){ha(t,e),ha(t+"Capture",e)}function ha(t,e){for(Ro[t]=e,t=0;t<e.length;t++)Sv.add(e[t])}var ur=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qf=Object.prototype.hasOwnProperty,q1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Sm={},wm={};function $1(t){return Qf.call(wm,t)?!0:Qf.call(Sm,t)?!1:q1.test(t)?wm[t]=!0:(Sm[t]=!0,!1)}function K1(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Z1(t,e,n,i){if(e===null||typeof e>"u"||K1(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Fn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var fn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){fn[t]=new Fn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];fn[e]=new Fn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){fn[t]=new Fn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){fn[t]=new Fn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){fn[t]=new Fn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){fn[t]=new Fn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){fn[t]=new Fn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){fn[t]=new Fn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){fn[t]=new Fn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Gd=/[\-:]([a-z])/g;function Vd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Gd,Vd);fn[e]=new Fn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Gd,Vd);fn[e]=new Fn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Gd,Vd);fn[e]=new Fn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){fn[t]=new Fn(t,1,!1,t.toLowerCase(),null,!1,!1)});fn.xlinkHref=new Fn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){fn[t]=new Fn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Wd(t,e,n,i){var r=fn.hasOwnProperty(e)?fn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Z1(e,n,r,i)&&(n=null),i||r===null?$1(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var pr=Y1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,hl=Symbol.for("react.element"),Xs=Symbol.for("react.portal"),Ys=Symbol.for("react.fragment"),Xd=Symbol.for("react.strict_mode"),jf=Symbol.for("react.profiler"),wv=Symbol.for("react.provider"),Ev=Symbol.for("react.context"),Yd=Symbol.for("react.forward_ref"),eh=Symbol.for("react.suspense"),th=Symbol.for("react.suspense_list"),qd=Symbol.for("react.memo"),Tr=Symbol.for("react.lazy"),Tv=Symbol.for("react.offscreen"),Em=Symbol.iterator;function Ua(t){return t===null||typeof t!="object"?null:(t=Em&&t[Em]||t["@@iterator"],typeof t=="function"?t:null)}var Bt=Object.assign,Ic;function io(t){if(Ic===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Ic=e&&e[1]||""}return`
`+Ic+t}var Dc=!1;function Uc(t,e){if(!t||Dc)return"";Dc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{Dc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?io(t):""}function J1(t){switch(t.tag){case 5:return io(t.type);case 16:return io("Lazy");case 13:return io("Suspense");case 19:return io("SuspenseList");case 0:case 2:case 15:return t=Uc(t.type,!1),t;case 11:return t=Uc(t.type.render,!1),t;case 1:return t=Uc(t.type,!0),t;default:return""}}function nh(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ys:return"Fragment";case Xs:return"Portal";case jf:return"Profiler";case Xd:return"StrictMode";case eh:return"Suspense";case th:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Ev:return(t.displayName||"Context")+".Consumer";case wv:return(t._context.displayName||"Context")+".Provider";case Yd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case qd:return e=t.displayName||null,e!==null?e:nh(t.type)||"Memo";case Tr:e=t._payload,t=t._init;try{return nh(t(e))}catch{}}return null}function Q1(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return nh(e);case 8:return e===Xd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Vr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Av(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function j1(t){var e=Av(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function dl(t){t._valueTracker||(t._valueTracker=j1(t))}function bv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Av(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Ru(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function ih(t,e){var n=e.checked;return Bt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Tm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Vr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Rv(t,e){e=e.checked,e!=null&&Wd(t,"checked",e,!1)}function rh(t,e){Rv(t,e);var n=Vr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?sh(t,e.type,n):e.hasOwnProperty("defaultValue")&&sh(t,e.type,Vr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Am(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function sh(t,e,n){(e!=="number"||Ru(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ro=Array.isArray;function ra(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Vr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function ah(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Ee(91));return Bt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function bm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Ee(92));if(ro(n)){if(1<n.length)throw Error(Ee(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Vr(n)}}function Cv(t,e){var n=Vr(e.value),i=Vr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Rm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Pv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function oh(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Pv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var pl,Lv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(pl=pl||document.createElement("div"),pl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=pl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Co(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ho={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},eM=["Webkit","ms","Moz","O"];Object.keys(ho).forEach(function(t){eM.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ho[e]=ho[t]})});function Nv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ho.hasOwnProperty(t)&&ho[t]?(""+e).trim():e+"px"}function Iv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Nv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var tM=Bt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function lh(t,e){if(e){if(tM[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Ee(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Ee(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Ee(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Ee(62))}}function uh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ch=null;function $d(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var fh=null,sa=null,aa=null;function Cm(t){if(t=sl(t)){if(typeof fh!="function")throw Error(Ee(280));var e=t.stateNode;e&&(e=pc(e),fh(t.stateNode,t.type,e))}}function Dv(t){sa?aa?aa.push(t):aa=[t]:sa=t}function Uv(){if(sa){var t=sa,e=aa;if(aa=sa=null,Cm(t),e)for(t=0;t<e.length;t++)Cm(e[t])}}function Fv(t,e){return t(e)}function Ov(){}var Fc=!1;function kv(t,e,n){if(Fc)return t(e,n);Fc=!0;try{return Fv(t,e,n)}finally{Fc=!1,(sa!==null||aa!==null)&&(Ov(),Uv())}}function Po(t,e){var n=t.stateNode;if(n===null)return null;var i=pc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Ee(231,e,typeof n));return n}var hh=!1;if(ur)try{var Fa={};Object.defineProperty(Fa,"passive",{get:function(){hh=!0}}),window.addEventListener("test",Fa,Fa),window.removeEventListener("test",Fa,Fa)}catch{hh=!1}function nM(t,e,n,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(c){this.onError(c)}}var po=!1,Cu=null,Pu=!1,dh=null,iM={onError:function(t){po=!0,Cu=t}};function rM(t,e,n,i,r,s,a,o,l){po=!1,Cu=null,nM.apply(iM,arguments)}function sM(t,e,n,i,r,s,a,o,l){if(rM.apply(this,arguments),po){if(po){var u=Cu;po=!1,Cu=null}else throw Error(Ee(198));Pu||(Pu=!0,dh=u)}}function Ts(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Bv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Pm(t){if(Ts(t)!==t)throw Error(Ee(188))}function aM(t){var e=t.alternate;if(!e){if(e=Ts(t),e===null)throw Error(Ee(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Pm(r),t;if(s===i)return Pm(r),e;s=s.sibling}throw Error(Ee(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(Ee(189))}}if(n.alternate!==i)throw Error(Ee(190))}if(n.tag!==3)throw Error(Ee(188));return n.stateNode.current===n?t:e}function zv(t){return t=aM(t),t!==null?Hv(t):null}function Hv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Hv(t);if(e!==null)return e;t=t.sibling}return null}var Gv=ii.unstable_scheduleCallback,Lm=ii.unstable_cancelCallback,oM=ii.unstable_shouldYield,lM=ii.unstable_requestPaint,Gt=ii.unstable_now,uM=ii.unstable_getCurrentPriorityLevel,Kd=ii.unstable_ImmediatePriority,Vv=ii.unstable_UserBlockingPriority,Lu=ii.unstable_NormalPriority,cM=ii.unstable_LowPriority,Wv=ii.unstable_IdlePriority,cc=null,Gi=null;function fM(t){if(Gi&&typeof Gi.onCommitFiberRoot=="function")try{Gi.onCommitFiberRoot(cc,t,void 0,(t.current.flags&128)===128)}catch{}}var Li=Math.clz32?Math.clz32:pM,hM=Math.log,dM=Math.LN2;function pM(t){return t>>>=0,t===0?32:31-(hM(t)/dM|0)|0}var ml=64,gl=4194304;function so(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Nu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=so(o):(s&=a,s!==0&&(i=so(s)))}else a=n&~r,a!==0?i=so(a):s!==0&&(i=so(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Li(e),r=1<<n,i|=t[n],e&=~r;return i}function mM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-Li(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=mM(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function ph(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Xv(){var t=ml;return ml<<=1,!(ml&4194240)&&(ml=64),t}function Oc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function il(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Li(e),t[e]=n}function vM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Li(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Zd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Li(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Et=0;function Yv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var qv,Jd,$v,Kv,Zv,mh=!1,vl=[],Ur=null,Fr=null,Or=null,Lo=new Map,No=new Map,Rr=[],_M="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Nm(t,e){switch(t){case"focusin":case"focusout":Ur=null;break;case"dragenter":case"dragleave":Fr=null;break;case"mouseover":case"mouseout":Or=null;break;case"pointerover":case"pointerout":Lo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":No.delete(e.pointerId)}}function Oa(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=sl(e),e!==null&&Jd(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function xM(t,e,n,i,r){switch(e){case"focusin":return Ur=Oa(Ur,t,e,n,i,r),!0;case"dragenter":return Fr=Oa(Fr,t,e,n,i,r),!0;case"mouseover":return Or=Oa(Or,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Lo.set(s,Oa(Lo.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,No.set(s,Oa(No.get(s)||null,t,e,n,i,r)),!0}return!1}function Jv(t){var e=cs(t.target);if(e!==null){var n=Ts(e);if(n!==null){if(e=n.tag,e===13){if(e=Bv(n),e!==null){t.blockedOn=e,Zv(t.priority,function(){$v(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function cu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=gh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);ch=i,n.target.dispatchEvent(i),ch=null}else return e=sl(n),e!==null&&Jd(e),t.blockedOn=n,!1;e.shift()}return!0}function Im(t,e,n){cu(t)&&n.delete(e)}function MM(){mh=!1,Ur!==null&&cu(Ur)&&(Ur=null),Fr!==null&&cu(Fr)&&(Fr=null),Or!==null&&cu(Or)&&(Or=null),Lo.forEach(Im),No.forEach(Im)}function ka(t,e){t.blockedOn===e&&(t.blockedOn=null,mh||(mh=!0,ii.unstable_scheduleCallback(ii.unstable_NormalPriority,MM)))}function Io(t){function e(r){return ka(r,t)}if(0<vl.length){ka(vl[0],t);for(var n=1;n<vl.length;n++){var i=vl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ur!==null&&ka(Ur,t),Fr!==null&&ka(Fr,t),Or!==null&&ka(Or,t),Lo.forEach(e),No.forEach(e),n=0;n<Rr.length;n++)i=Rr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Rr.length&&(n=Rr[0],n.blockedOn===null);)Jv(n),n.blockedOn===null&&Rr.shift()}var oa=pr.ReactCurrentBatchConfig,Iu=!0;function yM(t,e,n,i){var r=Et,s=oa.transition;oa.transition=null;try{Et=1,Qd(t,e,n,i)}finally{Et=r,oa.transition=s}}function SM(t,e,n,i){var r=Et,s=oa.transition;oa.transition=null;try{Et=4,Qd(t,e,n,i)}finally{Et=r,oa.transition=s}}function Qd(t,e,n,i){if(Iu){var r=gh(t,e,n,i);if(r===null)qc(t,e,i,Du,n),Nm(t,i);else if(xM(r,t,e,n,i))i.stopPropagation();else if(Nm(t,i),e&4&&-1<_M.indexOf(t)){for(;r!==null;){var s=sl(r);if(s!==null&&qv(s),s=gh(t,e,n,i),s===null&&qc(t,e,i,Du,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else qc(t,e,i,null,n)}}var Du=null;function gh(t,e,n,i){if(Du=null,t=$d(i),t=cs(t),t!==null)if(e=Ts(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Bv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Du=t,null}function Qv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(uM()){case Kd:return 1;case Vv:return 4;case Lu:case cM:return 16;case Wv:return 536870912;default:return 16}default:return 16}}var Lr=null,jd=null,fu=null;function jv(){if(fu)return fu;var t,e=jd,n=e.length,i,r="value"in Lr?Lr.value:Lr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return fu=r.slice(t,1<i?1-i:void 0)}function hu(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function _l(){return!0}function Dm(){return!1}function ai(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?_l:Dm,this.isPropagationStopped=Dm,this}return Bt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=_l)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=_l)},persist:function(){},isPersistent:_l}),e}var ba={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ep=ai(ba),rl=Bt({},ba,{view:0,detail:0}),wM=ai(rl),kc,Bc,Ba,fc=Bt({},rl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ba&&(Ba&&t.type==="mousemove"?(kc=t.screenX-Ba.screenX,Bc=t.screenY-Ba.screenY):Bc=kc=0,Ba=t),kc)},movementY:function(t){return"movementY"in t?t.movementY:Bc}}),Um=ai(fc),EM=Bt({},fc,{dataTransfer:0}),TM=ai(EM),AM=Bt({},rl,{relatedTarget:0}),zc=ai(AM),bM=Bt({},ba,{animationName:0,elapsedTime:0,pseudoElement:0}),RM=ai(bM),CM=Bt({},ba,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),PM=ai(CM),LM=Bt({},ba,{data:0}),Fm=ai(LM),NM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},IM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},DM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function UM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=DM[t])?!!e[t]:!1}function tp(){return UM}var FM=Bt({},rl,{key:function(t){if(t.key){var e=NM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=hu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?IM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tp,charCode:function(t){return t.type==="keypress"?hu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?hu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),OM=ai(FM),kM=Bt({},fc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Om=ai(kM),BM=Bt({},rl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tp}),zM=ai(BM),HM=Bt({},ba,{propertyName:0,elapsedTime:0,pseudoElement:0}),GM=ai(HM),VM=Bt({},fc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),WM=ai(VM),XM=[9,13,27,32],np=ur&&"CompositionEvent"in window,mo=null;ur&&"documentMode"in document&&(mo=document.documentMode);var YM=ur&&"TextEvent"in window&&!mo,e_=ur&&(!np||mo&&8<mo&&11>=mo),km=" ",Bm=!1;function t_(t,e){switch(t){case"keyup":return XM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function n_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var qs=!1;function qM(t,e){switch(t){case"compositionend":return n_(e);case"keypress":return e.which!==32?null:(Bm=!0,km);case"textInput":return t=e.data,t===km&&Bm?null:t;default:return null}}function $M(t,e){if(qs)return t==="compositionend"||!np&&t_(t,e)?(t=jv(),fu=jd=Lr=null,qs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return e_&&e.locale!=="ko"?null:e.data;default:return null}}var KM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!KM[t.type]:e==="textarea"}function i_(t,e,n,i){Dv(i),e=Uu(e,"onChange"),0<e.length&&(n=new ep("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var go=null,Do=null;function ZM(t){p_(t,0)}function hc(t){var e=Zs(t);if(bv(e))return t}function JM(t,e){if(t==="change")return e}var r_=!1;if(ur){var Hc;if(ur){var Gc="oninput"in document;if(!Gc){var Hm=document.createElement("div");Hm.setAttribute("oninput","return;"),Gc=typeof Hm.oninput=="function"}Hc=Gc}else Hc=!1;r_=Hc&&(!document.documentMode||9<document.documentMode)}function Gm(){go&&(go.detachEvent("onpropertychange",s_),Do=go=null)}function s_(t){if(t.propertyName==="value"&&hc(Do)){var e=[];i_(e,Do,t,$d(t)),kv(ZM,e)}}function QM(t,e,n){t==="focusin"?(Gm(),go=e,Do=n,go.attachEvent("onpropertychange",s_)):t==="focusout"&&Gm()}function jM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return hc(Do)}function ey(t,e){if(t==="click")return hc(e)}function ty(t,e){if(t==="input"||t==="change")return hc(e)}function ny(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ii=typeof Object.is=="function"?Object.is:ny;function Uo(t,e){if(Ii(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Qf.call(e,r)||!Ii(t[r],e[r]))return!1}return!0}function Vm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Wm(t,e){var n=Vm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Vm(n)}}function a_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?a_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function o_(){for(var t=window,e=Ru();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Ru(t.document)}return e}function ip(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function iy(t){var e=o_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&a_(n.ownerDocument.documentElement,n)){if(i!==null&&ip(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Wm(n,s);var a=Wm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var ry=ur&&"documentMode"in document&&11>=document.documentMode,$s=null,vh=null,vo=null,_h=!1;function Xm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;_h||$s==null||$s!==Ru(i)||(i=$s,"selectionStart"in i&&ip(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),vo&&Uo(vo,i)||(vo=i,i=Uu(vh,"onSelect"),0<i.length&&(e=new ep("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=$s)))}function xl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ks={animationend:xl("Animation","AnimationEnd"),animationiteration:xl("Animation","AnimationIteration"),animationstart:xl("Animation","AnimationStart"),transitionend:xl("Transition","TransitionEnd")},Vc={},l_={};ur&&(l_=document.createElement("div").style,"AnimationEvent"in window||(delete Ks.animationend.animation,delete Ks.animationiteration.animation,delete Ks.animationstart.animation),"TransitionEvent"in window||delete Ks.transitionend.transition);function dc(t){if(Vc[t])return Vc[t];if(!Ks[t])return t;var e=Ks[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in l_)return Vc[t]=e[n];return t}var u_=dc("animationend"),c_=dc("animationiteration"),f_=dc("animationstart"),h_=dc("transitionend"),d_=new Map,Ym="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qr(t,e){d_.set(t,e),Es(e,[t])}for(var Wc=0;Wc<Ym.length;Wc++){var Xc=Ym[Wc],sy=Xc.toLowerCase(),ay=Xc[0].toUpperCase()+Xc.slice(1);qr(sy,"on"+ay)}qr(u_,"onAnimationEnd");qr(c_,"onAnimationIteration");qr(f_,"onAnimationStart");qr("dblclick","onDoubleClick");qr("focusin","onFocus");qr("focusout","onBlur");qr(h_,"onTransitionEnd");ha("onMouseEnter",["mouseout","mouseover"]);ha("onMouseLeave",["mouseout","mouseover"]);ha("onPointerEnter",["pointerout","pointerover"]);ha("onPointerLeave",["pointerout","pointerover"]);Es("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Es("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Es("onBeforeInput",["compositionend","keypress","textInput","paste"]);Es("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Es("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Es("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ao="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),oy=new Set("cancel close invalid load scroll toggle".split(" ").concat(ao));function qm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,sM(i,e,void 0,t),t.currentTarget=null}function p_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;qm(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;qm(r,o,u),s=l}}}if(Pu)throw t=dh,Pu=!1,dh=null,t}function Pt(t,e){var n=e[wh];n===void 0&&(n=e[wh]=new Set);var i=t+"__bubble";n.has(i)||(m_(e,t,2,!1),n.add(i))}function Yc(t,e,n){var i=0;e&&(i|=4),m_(n,t,i,e)}var Ml="_reactListening"+Math.random().toString(36).slice(2);function Fo(t){if(!t[Ml]){t[Ml]=!0,Sv.forEach(function(n){n!=="selectionchange"&&(oy.has(n)||Yc(n,!1,t),Yc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ml]||(e[Ml]=!0,Yc("selectionchange",!1,e))}}function m_(t,e,n,i){switch(Qv(e)){case 1:var r=yM;break;case 4:r=SM;break;default:r=Qd}n=r.bind(null,e,n,t),r=void 0,!hh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function qc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=cs(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}kv(function(){var u=s,c=$d(n),f=[];e:{var d=d_.get(t);if(d!==void 0){var p=ep,m=t;switch(t){case"keypress":if(hu(n)===0)break e;case"keydown":case"keyup":p=OM;break;case"focusin":m="focus",p=zc;break;case"focusout":m="blur",p=zc;break;case"beforeblur":case"afterblur":p=zc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Um;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=TM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=zM;break;case u_:case c_:case f_:p=RM;break;case h_:p=GM;break;case"scroll":p=wM;break;case"wheel":p=WM;break;case"copy":case"cut":case"paste":p=PM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Om}var y=(e&4)!==0,v=!y&&t==="scroll",h=y?d!==null?d+"Capture":null:d;y=[];for(var g=u,x;g!==null;){x=g;var M=x.stateNode;if(x.tag===5&&M!==null&&(x=M,h!==null&&(M=Po(g,h),M!=null&&y.push(Oo(g,M,x)))),v)break;g=g.return}0<y.length&&(d=new p(d,m,null,n,c),f.push({event:d,listeners:y}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==ch&&(m=n.relatedTarget||n.fromElement)&&(cs(m)||m[cr]))break e;if((p||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p?(m=n.relatedTarget||n.toElement,p=u,m=m?cs(m):null,m!==null&&(v=Ts(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(y=Um,M="onMouseLeave",h="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(y=Om,M="onPointerLeave",h="onPointerEnter",g="pointer"),v=p==null?d:Zs(p),x=m==null?d:Zs(m),d=new y(M,g+"leave",p,n,c),d.target=v,d.relatedTarget=x,M=null,cs(c)===u&&(y=new y(h,g+"enter",m,n,c),y.target=x,y.relatedTarget=v,M=y),v=M,p&&m)t:{for(y=p,h=m,g=0,x=y;x;x=bs(x))g++;for(x=0,M=h;M;M=bs(M))x++;for(;0<g-x;)y=bs(y),g--;for(;0<x-g;)h=bs(h),x--;for(;g--;){if(y===h||h!==null&&y===h.alternate)break t;y=bs(y),h=bs(h)}y=null}else y=null;p!==null&&$m(f,d,p,y,!1),m!==null&&v!==null&&$m(f,v,m,y,!0)}}e:{if(d=u?Zs(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var E=JM;else if(zm(d))if(r_)E=ty;else{E=jM;var T=QM}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(E=ey);if(E&&(E=E(t,u))){i_(f,E,n,c);break e}T&&T(t,d,u),t==="focusout"&&(T=d._wrapperState)&&T.controlled&&d.type==="number"&&sh(d,"number",d.value)}switch(T=u?Zs(u):window,t){case"focusin":(zm(T)||T.contentEditable==="true")&&($s=T,vh=u,vo=null);break;case"focusout":vo=vh=$s=null;break;case"mousedown":_h=!0;break;case"contextmenu":case"mouseup":case"dragend":_h=!1,Xm(f,n,c);break;case"selectionchange":if(ry)break;case"keydown":case"keyup":Xm(f,n,c)}var _;if(np)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else qs?t_(t,n)&&(w="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(w="onCompositionStart");w&&(e_&&n.locale!=="ko"&&(qs||w!=="onCompositionStart"?w==="onCompositionEnd"&&qs&&(_=jv()):(Lr=c,jd="value"in Lr?Lr.value:Lr.textContent,qs=!0)),T=Uu(u,w),0<T.length&&(w=new Fm(w,t,null,n,c),f.push({event:w,listeners:T}),_?w.data=_:(_=n_(n),_!==null&&(w.data=_)))),(_=YM?qM(t,n):$M(t,n))&&(u=Uu(u,"onBeforeInput"),0<u.length&&(c=new Fm("onBeforeInput","beforeinput",null,n,c),f.push({event:c,listeners:u}),c.data=_))}p_(f,e)})}function Oo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Uu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Po(t,n),s!=null&&i.unshift(Oo(t,s,r)),s=Po(t,e),s!=null&&i.push(Oo(t,s,r))),t=t.return}return i}function bs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function $m(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=Po(n,s),l!=null&&a.unshift(Oo(n,l,o))):r||(l=Po(n,s),l!=null&&a.push(Oo(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var ly=/\r\n?/g,uy=/\u0000|\uFFFD/g;function Km(t){return(typeof t=="string"?t:""+t).replace(ly,`
`).replace(uy,"")}function yl(t,e,n){if(e=Km(e),Km(t)!==e&&n)throw Error(Ee(425))}function Fu(){}var xh=null,Mh=null;function yh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Sh=typeof setTimeout=="function"?setTimeout:void 0,cy=typeof clearTimeout=="function"?clearTimeout:void 0,Zm=typeof Promise=="function"?Promise:void 0,fy=typeof queueMicrotask=="function"?queueMicrotask:typeof Zm<"u"?function(t){return Zm.resolve(null).then(t).catch(hy)}:Sh;function hy(t){setTimeout(function(){throw t})}function $c(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Io(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Io(e)}function kr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Jm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ra=Math.random().toString(36).slice(2),zi="__reactFiber$"+Ra,ko="__reactProps$"+Ra,cr="__reactContainer$"+Ra,wh="__reactEvents$"+Ra,dy="__reactListeners$"+Ra,py="__reactHandles$"+Ra;function cs(t){var e=t[zi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[cr]||n[zi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Jm(t);t!==null;){if(n=t[zi])return n;t=Jm(t)}return e}t=n,n=t.parentNode}return null}function sl(t){return t=t[zi]||t[cr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Zs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Ee(33))}function pc(t){return t[ko]||null}var Eh=[],Js=-1;function $r(t){return{current:t}}function Lt(t){0>Js||(t.current=Eh[Js],Eh[Js]=null,Js--)}function Ct(t,e){Js++,Eh[Js]=t.current,t.current=e}var Wr={},Sn=$r(Wr),Hn=$r(!1),vs=Wr;function da(t,e){var n=t.type.contextTypes;if(!n)return Wr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Gn(t){return t=t.childContextTypes,t!=null}function Ou(){Lt(Hn),Lt(Sn)}function Qm(t,e,n){if(Sn.current!==Wr)throw Error(Ee(168));Ct(Sn,e),Ct(Hn,n)}function g_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Ee(108,Q1(t)||"Unknown",r));return Bt({},n,i)}function ku(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Wr,vs=Sn.current,Ct(Sn,t),Ct(Hn,Hn.current),!0}function jm(t,e,n){var i=t.stateNode;if(!i)throw Error(Ee(169));n?(t=g_(t,e,vs),i.__reactInternalMemoizedMergedChildContext=t,Lt(Hn),Lt(Sn),Ct(Sn,t)):Lt(Hn),Ct(Hn,n)}var nr=null,mc=!1,Kc=!1;function v_(t){nr===null?nr=[t]:nr.push(t)}function my(t){mc=!0,v_(t)}function Kr(){if(!Kc&&nr!==null){Kc=!0;var t=0,e=Et;try{var n=nr;for(Et=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}nr=null,mc=!1}catch(r){throw nr!==null&&(nr=nr.slice(t+1)),Gv(Kd,Kr),r}finally{Et=e,Kc=!1}}return null}var Qs=[],js=0,Bu=null,zu=0,ci=[],fi=0,_s=null,ir=1,rr="";function os(t,e){Qs[js++]=zu,Qs[js++]=Bu,Bu=t,zu=e}function __(t,e,n){ci[fi++]=ir,ci[fi++]=rr,ci[fi++]=_s,_s=t;var i=ir;t=rr;var r=32-Li(i)-1;i&=~(1<<r),n+=1;var s=32-Li(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,ir=1<<32-Li(e)+r|n<<r|i,rr=s+t}else ir=1<<s|n<<r|i,rr=t}function rp(t){t.return!==null&&(os(t,1),__(t,1,0))}function sp(t){for(;t===Bu;)Bu=Qs[--js],Qs[js]=null,zu=Qs[--js],Qs[js]=null;for(;t===_s;)_s=ci[--fi],ci[fi]=null,rr=ci[--fi],ci[fi]=null,ir=ci[--fi],ci[fi]=null}var ti=null,ei=null,It=!1,Ai=null;function x_(t,e){var n=hi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function e0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,ti=t,ei=kr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,ti=t,ei=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=_s!==null?{id:ir,overflow:rr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=hi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,ti=t,ei=null,!0):!1;default:return!1}}function Th(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ah(t){if(It){var e=ei;if(e){var n=e;if(!e0(t,e)){if(Th(t))throw Error(Ee(418));e=kr(n.nextSibling);var i=ti;e&&e0(t,e)?x_(i,n):(t.flags=t.flags&-4097|2,It=!1,ti=t)}}else{if(Th(t))throw Error(Ee(418));t.flags=t.flags&-4097|2,It=!1,ti=t}}}function t0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;ti=t}function Sl(t){if(t!==ti)return!1;if(!It)return t0(t),It=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!yh(t.type,t.memoizedProps)),e&&(e=ei)){if(Th(t))throw M_(),Error(Ee(418));for(;e;)x_(t,e),e=kr(e.nextSibling)}if(t0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Ee(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ei=kr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ei=null}}else ei=ti?kr(t.stateNode.nextSibling):null;return!0}function M_(){for(var t=ei;t;)t=kr(t.nextSibling)}function pa(){ei=ti=null,It=!1}function ap(t){Ai===null?Ai=[t]:Ai.push(t)}var gy=pr.ReactCurrentBatchConfig;function za(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Ee(309));var i=n.stateNode}if(!i)throw Error(Ee(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(Ee(284));if(!n._owner)throw Error(Ee(290,t))}return t}function wl(t,e){throw t=Object.prototype.toString.call(e),Error(Ee(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function n0(t){var e=t._init;return e(t._payload)}function y_(t){function e(h,g){if(t){var x=h.deletions;x===null?(h.deletions=[g],h.flags|=16):x.push(g)}}function n(h,g){if(!t)return null;for(;g!==null;)e(h,g),g=g.sibling;return null}function i(h,g){for(h=new Map;g!==null;)g.key!==null?h.set(g.key,g):h.set(g.index,g),g=g.sibling;return h}function r(h,g){return h=Gr(h,g),h.index=0,h.sibling=null,h}function s(h,g,x){return h.index=x,t?(x=h.alternate,x!==null?(x=x.index,x<g?(h.flags|=2,g):x):(h.flags|=2,g)):(h.flags|=1048576,g)}function a(h){return t&&h.alternate===null&&(h.flags|=2),h}function o(h,g,x,M){return g===null||g.tag!==6?(g=nf(x,h.mode,M),g.return=h,g):(g=r(g,x),g.return=h,g)}function l(h,g,x,M){var E=x.type;return E===Ys?c(h,g,x.props.children,M,x.key):g!==null&&(g.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Tr&&n0(E)===g.type)?(M=r(g,x.props),M.ref=za(h,g,x),M.return=h,M):(M=xu(x.type,x.key,x.props,null,h.mode,M),M.ref=za(h,g,x),M.return=h,M)}function u(h,g,x,M){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=rf(x,h.mode,M),g.return=h,g):(g=r(g,x.children||[]),g.return=h,g)}function c(h,g,x,M,E){return g===null||g.tag!==7?(g=ps(x,h.mode,M,E),g.return=h,g):(g=r(g,x),g.return=h,g)}function f(h,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=nf(""+g,h.mode,x),g.return=h,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case hl:return x=xu(g.type,g.key,g.props,null,h.mode,x),x.ref=za(h,null,g),x.return=h,x;case Xs:return g=rf(g,h.mode,x),g.return=h,g;case Tr:var M=g._init;return f(h,M(g._payload),x)}if(ro(g)||Ua(g))return g=ps(g,h.mode,x,null),g.return=h,g;wl(h,g)}return null}function d(h,g,x,M){var E=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return E!==null?null:o(h,g,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case hl:return x.key===E?l(h,g,x,M):null;case Xs:return x.key===E?u(h,g,x,M):null;case Tr:return E=x._init,d(h,g,E(x._payload),M)}if(ro(x)||Ua(x))return E!==null?null:c(h,g,x,M,null);wl(h,x)}return null}function p(h,g,x,M,E){if(typeof M=="string"&&M!==""||typeof M=="number")return h=h.get(x)||null,o(g,h,""+M,E);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case hl:return h=h.get(M.key===null?x:M.key)||null,l(g,h,M,E);case Xs:return h=h.get(M.key===null?x:M.key)||null,u(g,h,M,E);case Tr:var T=M._init;return p(h,g,x,T(M._payload),E)}if(ro(M)||Ua(M))return h=h.get(x)||null,c(g,h,M,E,null);wl(g,M)}return null}function m(h,g,x,M){for(var E=null,T=null,_=g,w=g=0,U=null;_!==null&&w<x.length;w++){_.index>w?(U=_,_=null):U=_.sibling;var C=d(h,_,x[w],M);if(C===null){_===null&&(_=U);break}t&&_&&C.alternate===null&&e(h,_),g=s(C,g,w),T===null?E=C:T.sibling=C,T=C,_=U}if(w===x.length)return n(h,_),It&&os(h,w),E;if(_===null){for(;w<x.length;w++)_=f(h,x[w],M),_!==null&&(g=s(_,g,w),T===null?E=_:T.sibling=_,T=_);return It&&os(h,w),E}for(_=i(h,_);w<x.length;w++)U=p(_,h,w,x[w],M),U!==null&&(t&&U.alternate!==null&&_.delete(U.key===null?w:U.key),g=s(U,g,w),T===null?E=U:T.sibling=U,T=U);return t&&_.forEach(function(R){return e(h,R)}),It&&os(h,w),E}function y(h,g,x,M){var E=Ua(x);if(typeof E!="function")throw Error(Ee(150));if(x=E.call(x),x==null)throw Error(Ee(151));for(var T=E=null,_=g,w=g=0,U=null,C=x.next();_!==null&&!C.done;w++,C=x.next()){_.index>w?(U=_,_=null):U=_.sibling;var R=d(h,_,C.value,M);if(R===null){_===null&&(_=U);break}t&&_&&R.alternate===null&&e(h,_),g=s(R,g,w),T===null?E=R:T.sibling=R,T=R,_=U}if(C.done)return n(h,_),It&&os(h,w),E;if(_===null){for(;!C.done;w++,C=x.next())C=f(h,C.value,M),C!==null&&(g=s(C,g,w),T===null?E=C:T.sibling=C,T=C);return It&&os(h,w),E}for(_=i(h,_);!C.done;w++,C=x.next())C=p(_,h,w,C.value,M),C!==null&&(t&&C.alternate!==null&&_.delete(C.key===null?w:C.key),g=s(C,g,w),T===null?E=C:T.sibling=C,T=C);return t&&_.forEach(function(N){return e(h,N)}),It&&os(h,w),E}function v(h,g,x,M){if(typeof x=="object"&&x!==null&&x.type===Ys&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case hl:e:{for(var E=x.key,T=g;T!==null;){if(T.key===E){if(E=x.type,E===Ys){if(T.tag===7){n(h,T.sibling),g=r(T,x.props.children),g.return=h,h=g;break e}}else if(T.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Tr&&n0(E)===T.type){n(h,T.sibling),g=r(T,x.props),g.ref=za(h,T,x),g.return=h,h=g;break e}n(h,T);break}else e(h,T);T=T.sibling}x.type===Ys?(g=ps(x.props.children,h.mode,M,x.key),g.return=h,h=g):(M=xu(x.type,x.key,x.props,null,h.mode,M),M.ref=za(h,g,x),M.return=h,h=M)}return a(h);case Xs:e:{for(T=x.key;g!==null;){if(g.key===T)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){n(h,g.sibling),g=r(g,x.children||[]),g.return=h,h=g;break e}else{n(h,g);break}else e(h,g);g=g.sibling}g=rf(x,h.mode,M),g.return=h,h=g}return a(h);case Tr:return T=x._init,v(h,g,T(x._payload),M)}if(ro(x))return m(h,g,x,M);if(Ua(x))return y(h,g,x,M);wl(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(n(h,g.sibling),g=r(g,x),g.return=h,h=g):(n(h,g),g=nf(x,h.mode,M),g.return=h,h=g),a(h)):n(h,g)}return v}var ma=y_(!0),S_=y_(!1),Hu=$r(null),Gu=null,ea=null,op=null;function lp(){op=ea=Gu=null}function up(t){var e=Hu.current;Lt(Hu),t._currentValue=e}function bh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function la(t,e){Gu=t,op=ea=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(kn=!0),t.firstContext=null)}function pi(t){var e=t._currentValue;if(op!==t)if(t={context:t,memoizedValue:e,next:null},ea===null){if(Gu===null)throw Error(Ee(308));ea=t,Gu.dependencies={lanes:0,firstContext:t}}else ea=ea.next=t;return e}var fs=null;function cp(t){fs===null?fs=[t]:fs.push(t)}function w_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,cp(e)):(n.next=r.next,r.next=n),e.interleaved=n,fr(t,i)}function fr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Ar=!1;function fp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function E_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ar(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Br(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Mt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,fr(t,n)}return r=i.interleaved,r===null?(e.next=e,cp(i)):(e.next=r.next,r.next=e),i.interleaved=e,fr(t,n)}function du(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Zd(t,n)}}function i0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Vu(t,e,n,i){var r=t.updateQueue;Ar=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var c=t.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==a&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;a=0,c=u=l=null,o=s;do{var d=o.lane,p=o.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=t,y=o;switch(d=e,p=n,y.tag){case 1:if(m=y.payload,typeof m=="function"){f=m.call(p,f,d);break e}f=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=y.payload,d=typeof m=="function"?m.call(p,f,d):m,d==null)break e;f=Bt({},f,d);break e;case 2:Ar=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[o]:d.push(o))}else p={eventTime:p,lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=p,l=f):c=c.next=p,a|=d;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;d=o,o=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=f),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ms|=a,t.lanes=a,t.memoizedState=f}}function r0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Ee(191,r));r.call(i)}}}var al={},Vi=$r(al),Bo=$r(al),zo=$r(al);function hs(t){if(t===al)throw Error(Ee(174));return t}function hp(t,e){switch(Ct(zo,e),Ct(Bo,t),Ct(Vi,al),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:oh(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=oh(e,t)}Lt(Vi),Ct(Vi,e)}function ga(){Lt(Vi),Lt(Bo),Lt(zo)}function T_(t){hs(zo.current);var e=hs(Vi.current),n=oh(e,t.type);e!==n&&(Ct(Bo,t),Ct(Vi,n))}function dp(t){Bo.current===t&&(Lt(Vi),Lt(Bo))}var Ut=$r(0);function Wu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Zc=[];function pp(){for(var t=0;t<Zc.length;t++)Zc[t]._workInProgressVersionPrimary=null;Zc.length=0}var pu=pr.ReactCurrentDispatcher,Jc=pr.ReactCurrentBatchConfig,xs=0,kt=null,$t=null,rn=null,Xu=!1,_o=!1,Ho=0,vy=0;function mn(){throw Error(Ee(321))}function mp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ii(t[n],e[n]))return!1;return!0}function gp(t,e,n,i,r,s){if(xs=s,kt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,pu.current=t===null||t.memoizedState===null?yy:Sy,t=n(i,r),_o){s=0;do{if(_o=!1,Ho=0,25<=s)throw Error(Ee(301));s+=1,rn=$t=null,e.updateQueue=null,pu.current=wy,t=n(i,r)}while(_o)}if(pu.current=Yu,e=$t!==null&&$t.next!==null,xs=0,rn=$t=kt=null,Xu=!1,e)throw Error(Ee(300));return t}function vp(){var t=Ho!==0;return Ho=0,t}function ki(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?kt.memoizedState=rn=t:rn=rn.next=t,rn}function mi(){if($t===null){var t=kt.alternate;t=t!==null?t.memoizedState:null}else t=$t.next;var e=rn===null?kt.memoizedState:rn.next;if(e!==null)rn=e,$t=t;else{if(t===null)throw Error(Ee(310));$t=t,t={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},rn===null?kt.memoizedState=rn=t:rn=rn.next=t}return rn}function Go(t,e){return typeof e=="function"?e(t):e}function Qc(t){var e=mi(),n=e.queue;if(n===null)throw Error(Ee(311));n.lastRenderedReducer=t;var i=$t,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var c=u.lane;if((xs&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var f={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=f,a=i):l=l.next=f,kt.lanes|=c,Ms|=c}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,Ii(i,e.memoizedState)||(kn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,kt.lanes|=s,Ms|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function jc(t){var e=mi(),n=e.queue;if(n===null)throw Error(Ee(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Ii(s,e.memoizedState)||(kn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function A_(){}function b_(t,e){var n=kt,i=mi(),r=e(),s=!Ii(i.memoizedState,r);if(s&&(i.memoizedState=r,kn=!0),i=i.queue,_p(P_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||rn!==null&&rn.memoizedState.tag&1){if(n.flags|=2048,Vo(9,C_.bind(null,n,i,r,e),void 0,null),sn===null)throw Error(Ee(349));xs&30||R_(n,e,r)}return r}function R_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function C_(t,e,n,i){e.value=n,e.getSnapshot=i,L_(e)&&N_(t)}function P_(t,e,n){return n(function(){L_(e)&&N_(t)})}function L_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ii(t,n)}catch{return!0}}function N_(t){var e=fr(t,1);e!==null&&Ni(e,t,1,-1)}function s0(t){var e=ki();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Go,lastRenderedState:t},e.queue=t,t=t.dispatch=My.bind(null,kt,t),[e.memoizedState,t]}function Vo(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function I_(){return mi().memoizedState}function mu(t,e,n,i){var r=ki();kt.flags|=t,r.memoizedState=Vo(1|e,n,void 0,i===void 0?null:i)}function gc(t,e,n,i){var r=mi();i=i===void 0?null:i;var s=void 0;if($t!==null){var a=$t.memoizedState;if(s=a.destroy,i!==null&&mp(i,a.deps)){r.memoizedState=Vo(e,n,s,i);return}}kt.flags|=t,r.memoizedState=Vo(1|e,n,s,i)}function a0(t,e){return mu(8390656,8,t,e)}function _p(t,e){return gc(2048,8,t,e)}function D_(t,e){return gc(4,2,t,e)}function U_(t,e){return gc(4,4,t,e)}function F_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function O_(t,e,n){return n=n!=null?n.concat([t]):null,gc(4,4,F_.bind(null,e,t),n)}function xp(){}function k_(t,e){var n=mi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&mp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function B_(t,e){var n=mi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&mp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function z_(t,e,n){return xs&21?(Ii(n,e)||(n=Xv(),kt.lanes|=n,Ms|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,kn=!0),t.memoizedState=n)}function _y(t,e){var n=Et;Et=n!==0&&4>n?n:4,t(!0);var i=Jc.transition;Jc.transition={};try{t(!1),e()}finally{Et=n,Jc.transition=i}}function H_(){return mi().memoizedState}function xy(t,e,n){var i=Hr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},G_(t))V_(e,n);else if(n=w_(t,e,n,i),n!==null){var r=Ln();Ni(n,t,i,r),W_(n,e,i)}}function My(t,e,n){var i=Hr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(G_(t))V_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,Ii(o,a)){var l=e.interleaved;l===null?(r.next=r,cp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=w_(t,e,r,i),n!==null&&(r=Ln(),Ni(n,t,i,r),W_(n,e,i))}}function G_(t){var e=t.alternate;return t===kt||e!==null&&e===kt}function V_(t,e){_o=Xu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function W_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Zd(t,n)}}var Yu={readContext:pi,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},yy={readContext:pi,useCallback:function(t,e){return ki().memoizedState=[t,e===void 0?null:e],t},useContext:pi,useEffect:a0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,mu(4194308,4,F_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return mu(4194308,4,t,e)},useInsertionEffect:function(t,e){return mu(4,2,t,e)},useMemo:function(t,e){var n=ki();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=ki();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=xy.bind(null,kt,t),[i.memoizedState,t]},useRef:function(t){var e=ki();return t={current:t},e.memoizedState=t},useState:s0,useDebugValue:xp,useDeferredValue:function(t){return ki().memoizedState=t},useTransition:function(){var t=s0(!1),e=t[0];return t=_y.bind(null,t[1]),ki().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=kt,r=ki();if(It){if(n===void 0)throw Error(Ee(407));n=n()}else{if(n=e(),sn===null)throw Error(Ee(349));xs&30||R_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,a0(P_.bind(null,i,s,t),[t]),i.flags|=2048,Vo(9,C_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=ki(),e=sn.identifierPrefix;if(It){var n=rr,i=ir;n=(i&~(1<<32-Li(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ho++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=vy++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Sy={readContext:pi,useCallback:k_,useContext:pi,useEffect:_p,useImperativeHandle:O_,useInsertionEffect:D_,useLayoutEffect:U_,useMemo:B_,useReducer:Qc,useRef:I_,useState:function(){return Qc(Go)},useDebugValue:xp,useDeferredValue:function(t){var e=mi();return z_(e,$t.memoizedState,t)},useTransition:function(){var t=Qc(Go)[0],e=mi().memoizedState;return[t,e]},useMutableSource:A_,useSyncExternalStore:b_,useId:H_,unstable_isNewReconciler:!1},wy={readContext:pi,useCallback:k_,useContext:pi,useEffect:_p,useImperativeHandle:O_,useInsertionEffect:D_,useLayoutEffect:U_,useMemo:B_,useReducer:jc,useRef:I_,useState:function(){return jc(Go)},useDebugValue:xp,useDeferredValue:function(t){var e=mi();return $t===null?e.memoizedState=t:z_(e,$t.memoizedState,t)},useTransition:function(){var t=jc(Go)[0],e=mi().memoizedState;return[t,e]},useMutableSource:A_,useSyncExternalStore:b_,useId:H_,unstable_isNewReconciler:!1};function Ei(t,e){if(t&&t.defaultProps){e=Bt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Rh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Bt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var vc={isMounted:function(t){return(t=t._reactInternals)?Ts(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Ln(),r=Hr(t),s=ar(i,r);s.payload=e,n!=null&&(s.callback=n),e=Br(t,s,r),e!==null&&(Ni(e,t,r,i),du(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Ln(),r=Hr(t),s=ar(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Br(t,s,r),e!==null&&(Ni(e,t,r,i),du(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Ln(),i=Hr(t),r=ar(n,i);r.tag=2,e!=null&&(r.callback=e),e=Br(t,r,i),e!==null&&(Ni(e,t,i,n),du(e,t,i))}};function o0(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Uo(n,i)||!Uo(r,s):!0}function X_(t,e,n){var i=!1,r=Wr,s=e.contextType;return typeof s=="object"&&s!==null?s=pi(s):(r=Gn(e)?vs:Sn.current,i=e.contextTypes,s=(i=i!=null)?da(t,r):Wr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=vc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function l0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&vc.enqueueReplaceState(e,e.state,null)}function Ch(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},fp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=pi(s):(s=Gn(e)?vs:Sn.current,r.context=da(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Rh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&vc.enqueueReplaceState(r,r.state,null),Vu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function va(t,e){try{var n="",i=e;do n+=J1(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function ef(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Ph(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Ey=typeof WeakMap=="function"?WeakMap:Map;function Y_(t,e,n){n=ar(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){$u||($u=!0,zh=i),Ph(t,e)},n}function q_(t,e,n){n=ar(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Ph(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Ph(t,e),typeof i!="function"&&(zr===null?zr=new Set([this]):zr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function u0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Ey;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=ky.bind(null,t,e,n),e.then(t,t))}function c0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function f0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ar(-1,1),e.tag=2,Br(n,e,1))),n.lanes|=1),t)}var Ty=pr.ReactCurrentOwner,kn=!1;function Pn(t,e,n,i){e.child=t===null?S_(e,null,n,i):ma(e,t.child,n,i)}function h0(t,e,n,i,r){n=n.render;var s=e.ref;return la(e,r),i=gp(t,e,n,i,s,r),n=vp(),t!==null&&!kn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,hr(t,e,r)):(It&&n&&rp(e),e.flags|=1,Pn(t,e,i,r),e.child)}function d0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!bp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,$_(t,e,s,i,r)):(t=xu(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:Uo,n(a,i)&&t.ref===e.ref)return hr(t,e,r)}return e.flags|=1,t=Gr(s,i),t.ref=e.ref,t.return=e,e.child=t}function $_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Uo(s,i)&&t.ref===e.ref)if(kn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(kn=!0);else return e.lanes=t.lanes,hr(t,e,r)}return Lh(t,e,n,i,r)}function K_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ct(na,Kn),Kn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Ct(na,Kn),Kn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Ct(na,Kn),Kn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Ct(na,Kn),Kn|=i;return Pn(t,e,r,n),e.child}function Z_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Lh(t,e,n,i,r){var s=Gn(n)?vs:Sn.current;return s=da(e,s),la(e,r),n=gp(t,e,n,i,s,r),i=vp(),t!==null&&!kn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,hr(t,e,r)):(It&&i&&rp(e),e.flags|=1,Pn(t,e,n,r),e.child)}function p0(t,e,n,i,r){if(Gn(n)){var s=!0;ku(e)}else s=!1;if(la(e,r),e.stateNode===null)gu(t,e),X_(e,n,i),Ch(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=pi(u):(u=Gn(n)?vs:Sn.current,u=da(e,u));var c=n.getDerivedStateFromProps,f=typeof c=="function"||typeof a.getSnapshotBeforeUpdate=="function";f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&l0(e,a,i,u),Ar=!1;var d=e.memoizedState;a.state=d,Vu(e,i,a,r),l=e.memoizedState,o!==i||d!==l||Hn.current||Ar?(typeof c=="function"&&(Rh(e,n,c,i),l=e.memoizedState),(o=Ar||o0(e,n,o,i,d,l,u))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,E_(t,e),o=e.memoizedProps,u=e.type===e.elementType?o:Ei(e.type,o),a.props=u,f=e.pendingProps,d=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=pi(l):(l=Gn(n)?vs:Sn.current,l=da(e,l));var p=n.getDerivedStateFromProps;(c=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==f||d!==l)&&l0(e,a,i,l),Ar=!1,d=e.memoizedState,a.state=d,Vu(e,i,a,r);var m=e.memoizedState;o!==f||d!==m||Hn.current||Ar?(typeof p=="function"&&(Rh(e,n,p,i),m=e.memoizedState),(u=Ar||o0(e,n,u,i,d,m,l)||!1)?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,m,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,m,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),a.props=i,a.state=m,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return Nh(t,e,n,i,s,r)}function Nh(t,e,n,i,r,s){Z_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&jm(e,n,!1),hr(t,e,s);i=e.stateNode,Ty.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=ma(e,t.child,null,s),e.child=ma(e,null,o,s)):Pn(t,e,o,s),e.memoizedState=i.state,r&&jm(e,n,!0),e.child}function J_(t){var e=t.stateNode;e.pendingContext?Qm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Qm(t,e.context,!1),hp(t,e.containerInfo)}function m0(t,e,n,i,r){return pa(),ap(r),e.flags|=256,Pn(t,e,n,i),e.child}var Ih={dehydrated:null,treeContext:null,retryLane:0};function Dh(t){return{baseLanes:t,cachePool:null,transitions:null}}function Q_(t,e,n){var i=e.pendingProps,r=Ut.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Ct(Ut,r&1),t===null)return Ah(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Mc(a,i,0,null),t=ps(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Dh(n),e.memoizedState=Ih,t):Mp(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return Ay(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Gr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Gr(o,s):(s=ps(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?Dh(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=Ih,i}return s=t.child,t=s.sibling,i=Gr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Mp(t,e){return e=Mc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function El(t,e,n,i){return i!==null&&ap(i),ma(e,t.child,null,n),t=Mp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Ay(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=ef(Error(Ee(422))),El(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Mc({mode:"visible",children:i.children},r,0,null),s=ps(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ma(e,t.child,null,a),e.child.memoizedState=Dh(a),e.memoizedState=Ih,s);if(!(e.mode&1))return El(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(Ee(419)),i=ef(s,i,void 0),El(t,e,a,i)}if(o=(a&t.childLanes)!==0,kn||o){if(i=sn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,fr(t,r),Ni(i,t,r,-1))}return Ap(),i=ef(Error(Ee(421))),El(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=By.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ei=kr(r.nextSibling),ti=e,It=!0,Ai=null,t!==null&&(ci[fi++]=ir,ci[fi++]=rr,ci[fi++]=_s,ir=t.id,rr=t.overflow,_s=e),e=Mp(e,i.children),e.flags|=4096,e)}function g0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),bh(t.return,e,n)}function tf(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function j_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Pn(t,e,i.children,n),i=Ut.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&g0(t,n,e);else if(t.tag===19)g0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Ct(Ut,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Wu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),tf(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Wu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}tf(e,!0,n,null,s);break;case"together":tf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function gu(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function hr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Ms|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Ee(153));if(e.child!==null){for(t=e.child,n=Gr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Gr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function by(t,e,n){switch(e.tag){case 3:J_(e),pa();break;case 5:T_(e);break;case 1:Gn(e.type)&&ku(e);break;case 4:hp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ct(Hu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ct(Ut,Ut.current&1),e.flags|=128,null):n&e.child.childLanes?Q_(t,e,n):(Ct(Ut,Ut.current&1),t=hr(t,e,n),t!==null?t.sibling:null);Ct(Ut,Ut.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return j_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ct(Ut,Ut.current),i)break;return null;case 22:case 23:return e.lanes=0,K_(t,e,n)}return hr(t,e,n)}var ex,Uh,tx,nx;ex=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Uh=function(){};tx=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,hs(Vi.current);var s=null;switch(n){case"input":r=ih(t,r),i=ih(t,i),s=[];break;case"select":r=Bt({},r,{value:void 0}),i=Bt({},i,{value:void 0}),s=[];break;case"textarea":r=ah(t,r),i=ah(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Fu)}lh(n,i);var a;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ro.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ro.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Pt("scroll",t),s||o===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};nx=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ha(t,e){if(!It)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function gn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Ry(t,e,n){var i=e.pendingProps;switch(sp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(e),null;case 1:return Gn(e.type)&&Ou(),gn(e),null;case 3:return i=e.stateNode,ga(),Lt(Hn),Lt(Sn),pp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Sl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ai!==null&&(Vh(Ai),Ai=null))),Uh(t,e),gn(e),null;case 5:dp(e);var r=hs(zo.current);if(n=e.type,t!==null&&e.stateNode!=null)tx(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Ee(166));return gn(e),null}if(t=hs(Vi.current),Sl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[zi]=e,i[ko]=s,t=(e.mode&1)!==0,n){case"dialog":Pt("cancel",i),Pt("close",i);break;case"iframe":case"object":case"embed":Pt("load",i);break;case"video":case"audio":for(r=0;r<ao.length;r++)Pt(ao[r],i);break;case"source":Pt("error",i);break;case"img":case"image":case"link":Pt("error",i),Pt("load",i);break;case"details":Pt("toggle",i);break;case"input":Tm(i,s),Pt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Pt("invalid",i);break;case"textarea":bm(i,s),Pt("invalid",i)}lh(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&yl(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&yl(i.textContent,o,t),r=["children",""+o]):Ro.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Pt("scroll",i)}switch(n){case"input":dl(i),Am(i,s,!0);break;case"textarea":dl(i),Rm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Fu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Pv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[zi]=e,t[ko]=i,ex(t,e,!1,!1),e.stateNode=t;e:{switch(a=uh(n,i),n){case"dialog":Pt("cancel",t),Pt("close",t),r=i;break;case"iframe":case"object":case"embed":Pt("load",t),r=i;break;case"video":case"audio":for(r=0;r<ao.length;r++)Pt(ao[r],t);r=i;break;case"source":Pt("error",t),r=i;break;case"img":case"image":case"link":Pt("error",t),Pt("load",t),r=i;break;case"details":Pt("toggle",t),r=i;break;case"input":Tm(t,i),r=ih(t,i),Pt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Bt({},i,{value:void 0}),Pt("invalid",t);break;case"textarea":bm(t,i),r=ah(t,i),Pt("invalid",t);break;default:r=i}lh(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Iv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Lv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Co(t,l):typeof l=="number"&&Co(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ro.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Pt("scroll",t):l!=null&&Wd(t,s,l,a))}switch(n){case"input":dl(t),Am(t,i,!1);break;case"textarea":dl(t),Rm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Vr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?ra(t,!!i.multiple,s,!1):i.defaultValue!=null&&ra(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Fu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return gn(e),null;case 6:if(t&&e.stateNode!=null)nx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Ee(166));if(n=hs(zo.current),hs(Vi.current),Sl(e)){if(i=e.stateNode,n=e.memoizedProps,i[zi]=e,(s=i.nodeValue!==n)&&(t=ti,t!==null))switch(t.tag){case 3:yl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&yl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[zi]=e,e.stateNode=i}return gn(e),null;case 13:if(Lt(Ut),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(It&&ei!==null&&e.mode&1&&!(e.flags&128))M_(),pa(),e.flags|=98560,s=!1;else if(s=Sl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Ee(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Ee(317));s[zi]=e}else pa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;gn(e),s=!1}else Ai!==null&&(Vh(Ai),Ai=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ut.current&1?Kt===0&&(Kt=3):Ap())),e.updateQueue!==null&&(e.flags|=4),gn(e),null);case 4:return ga(),Uh(t,e),t===null&&Fo(e.stateNode.containerInfo),gn(e),null;case 10:return up(e.type._context),gn(e),null;case 17:return Gn(e.type)&&Ou(),gn(e),null;case 19:if(Lt(Ut),s=e.memoizedState,s===null)return gn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ha(s,!1);else{if(Kt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Wu(t),a!==null){for(e.flags|=128,Ha(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Ct(Ut,Ut.current&1|2),e.child}t=t.sibling}s.tail!==null&&Gt()>_a&&(e.flags|=128,i=!0,Ha(s,!1),e.lanes=4194304)}else{if(!i)if(t=Wu(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ha(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!It)return gn(e),null}else 2*Gt()-s.renderingStartTime>_a&&n!==1073741824&&(e.flags|=128,i=!0,Ha(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Gt(),e.sibling=null,n=Ut.current,Ct(Ut,i?n&1|2:n&1),e):(gn(e),null);case 22:case 23:return Tp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Kn&1073741824&&(gn(e),e.subtreeFlags&6&&(e.flags|=8192)):gn(e),null;case 24:return null;case 25:return null}throw Error(Ee(156,e.tag))}function Cy(t,e){switch(sp(e),e.tag){case 1:return Gn(e.type)&&Ou(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ga(),Lt(Hn),Lt(Sn),pp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return dp(e),null;case 13:if(Lt(Ut),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Ee(340));pa()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Lt(Ut),null;case 4:return ga(),null;case 10:return up(e.type._context),null;case 22:case 23:return Tp(),null;case 24:return null;default:return null}}var Tl=!1,Mn=!1,Py=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function ta(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){zt(t,e,i)}else n.current=null}function Fh(t,e,n){try{n()}catch(i){zt(t,e,i)}}var v0=!1;function Ly(t,e){if(xh=Iu,t=o_(),ip(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,u=0,c=0,f=t,d=null;t:for(;;){for(var p;f!==n||r!==0&&f.nodeType!==3||(o=a+r),f!==s||i!==0&&f.nodeType!==3||(l=a+i),f.nodeType===3&&(a+=f.nodeValue.length),(p=f.firstChild)!==null;)d=f,f=p;for(;;){if(f===t)break t;if(d===n&&++u===r&&(o=a),d===s&&++c===i&&(l=a),(p=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Mh={focusedElem:t,selectionRange:n},Iu=!1,Ve=e;Ve!==null;)if(e=Ve,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ve=t;else for(;Ve!==null;){e=Ve;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var y=m.memoizedProps,v=m.memoizedState,h=e.stateNode,g=h.getSnapshotBeforeUpdate(e.elementType===e.type?y:Ei(e.type,y),v);h.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Ee(163))}}catch(M){zt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Ve=t;break}Ve=e.return}return m=v0,v0=!1,m}function xo(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Fh(e,n,s)}r=r.next}while(r!==i)}}function _c(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Oh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function ix(t){var e=t.alternate;e!==null&&(t.alternate=null,ix(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[zi],delete e[ko],delete e[wh],delete e[dy],delete e[py])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function rx(t){return t.tag===5||t.tag===3||t.tag===4}function _0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||rx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function kh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Fu));else if(i!==4&&(t=t.child,t!==null))for(kh(t,e,n),t=t.sibling;t!==null;)kh(t,e,n),t=t.sibling}function Bh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Bh(t,e,n),t=t.sibling;t!==null;)Bh(t,e,n),t=t.sibling}var on=null,Ti=!1;function vr(t,e,n){for(n=n.child;n!==null;)sx(t,e,n),n=n.sibling}function sx(t,e,n){if(Gi&&typeof Gi.onCommitFiberUnmount=="function")try{Gi.onCommitFiberUnmount(cc,n)}catch{}switch(n.tag){case 5:Mn||ta(n,e);case 6:var i=on,r=Ti;on=null,vr(t,e,n),on=i,Ti=r,on!==null&&(Ti?(t=on,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):on.removeChild(n.stateNode));break;case 18:on!==null&&(Ti?(t=on,n=n.stateNode,t.nodeType===8?$c(t.parentNode,n):t.nodeType===1&&$c(t,n),Io(t)):$c(on,n.stateNode));break;case 4:i=on,r=Ti,on=n.stateNode.containerInfo,Ti=!0,vr(t,e,n),on=i,Ti=r;break;case 0:case 11:case 14:case 15:if(!Mn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Fh(n,e,a),r=r.next}while(r!==i)}vr(t,e,n);break;case 1:if(!Mn&&(ta(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){zt(n,e,o)}vr(t,e,n);break;case 21:vr(t,e,n);break;case 22:n.mode&1?(Mn=(i=Mn)||n.memoizedState!==null,vr(t,e,n),Mn=i):vr(t,e,n);break;default:vr(t,e,n)}}function x0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Py),e.forEach(function(i){var r=zy.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function xi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:on=o.stateNode,Ti=!1;break e;case 3:on=o.stateNode.containerInfo,Ti=!0;break e;case 4:on=o.stateNode.containerInfo,Ti=!0;break e}o=o.return}if(on===null)throw Error(Ee(160));sx(s,a,r),on=null,Ti=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){zt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)ax(e,t),e=e.sibling}function ax(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(xi(e,t),Ui(t),i&4){try{xo(3,t,t.return),_c(3,t)}catch(y){zt(t,t.return,y)}try{xo(5,t,t.return)}catch(y){zt(t,t.return,y)}}break;case 1:xi(e,t),Ui(t),i&512&&n!==null&&ta(n,n.return);break;case 5:if(xi(e,t),Ui(t),i&512&&n!==null&&ta(n,n.return),t.flags&32){var r=t.stateNode;try{Co(r,"")}catch(y){zt(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Rv(r,s),uh(o,a);var u=uh(o,s);for(a=0;a<l.length;a+=2){var c=l[a],f=l[a+1];c==="style"?Iv(r,f):c==="dangerouslySetInnerHTML"?Lv(r,f):c==="children"?Co(r,f):Wd(r,c,f,u)}switch(o){case"input":rh(r,s);break;case"textarea":Cv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?ra(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?ra(r,!!s.multiple,s.defaultValue,!0):ra(r,!!s.multiple,s.multiple?[]:"",!1))}r[ko]=s}catch(y){zt(t,t.return,y)}}break;case 6:if(xi(e,t),Ui(t),i&4){if(t.stateNode===null)throw Error(Ee(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){zt(t,t.return,y)}}break;case 3:if(xi(e,t),Ui(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Io(e.containerInfo)}catch(y){zt(t,t.return,y)}break;case 4:xi(e,t),Ui(t);break;case 13:xi(e,t),Ui(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(wp=Gt())),i&4&&x0(t);break;case 22:if(c=n!==null&&n.memoizedState!==null,t.mode&1?(Mn=(u=Mn)||c,xi(e,t),Mn=u):xi(e,t),Ui(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!c&&t.mode&1)for(Ve=t,c=t.child;c!==null;){for(f=Ve=c;Ve!==null;){switch(d=Ve,p=d.child,d.tag){case 0:case 11:case 14:case 15:xo(4,d,d.return);break;case 1:ta(d,d.return);var m=d.stateNode;if(typeof m.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(y){zt(i,n,y)}}break;case 5:ta(d,d.return);break;case 22:if(d.memoizedState!==null){y0(f);continue}}p!==null?(p.return=d,Ve=p):y0(f)}c=c.sibling}e:for(c=null,f=t;;){if(f.tag===5){if(c===null){c=f;try{r=f.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=f.stateNode,l=f.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Nv("display",a))}catch(y){zt(t,t.return,y)}}}else if(f.tag===6){if(c===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(y){zt(t,t.return,y)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;c===f&&(c=null),f=f.return}c===f&&(c=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:xi(e,t),Ui(t),i&4&&x0(t);break;case 21:break;default:xi(e,t),Ui(t)}}function Ui(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(rx(n)){var i=n;break e}n=n.return}throw Error(Ee(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Co(r,""),i.flags&=-33);var s=_0(t);Bh(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=_0(t);kh(t,o,a);break;default:throw Error(Ee(161))}}catch(l){zt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Ny(t,e,n){Ve=t,ox(t)}function ox(t,e,n){for(var i=(t.mode&1)!==0;Ve!==null;){var r=Ve,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Tl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Mn;o=Tl;var u=Mn;if(Tl=a,(Mn=l)&&!u)for(Ve=r;Ve!==null;)a=Ve,l=a.child,a.tag===22&&a.memoizedState!==null?S0(r):l!==null?(l.return=a,Ve=l):S0(r);for(;s!==null;)Ve=s,ox(s),s=s.sibling;Ve=r,Tl=o,Mn=u}M0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ve=s):M0(t)}}function M0(t){for(;Ve!==null;){var e=Ve;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Mn||_c(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Mn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Ei(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&r0(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}r0(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var f=c.dehydrated;f!==null&&Io(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Ee(163))}Mn||e.flags&512&&Oh(e)}catch(d){zt(e,e.return,d)}}if(e===t){Ve=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ve=n;break}Ve=e.return}}function y0(t){for(;Ve!==null;){var e=Ve;if(e===t){Ve=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ve=n;break}Ve=e.return}}function S0(t){for(;Ve!==null;){var e=Ve;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{_c(4,e)}catch(l){zt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){zt(e,r,l)}}var s=e.return;try{Oh(e)}catch(l){zt(e,s,l)}break;case 5:var a=e.return;try{Oh(e)}catch(l){zt(e,a,l)}}}catch(l){zt(e,e.return,l)}if(e===t){Ve=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ve=o;break}Ve=e.return}}var Iy=Math.ceil,qu=pr.ReactCurrentDispatcher,yp=pr.ReactCurrentOwner,di=pr.ReactCurrentBatchConfig,Mt=0,sn=null,qt=null,cn=0,Kn=0,na=$r(0),Kt=0,Wo=null,Ms=0,xc=0,Sp=0,Mo=null,On=null,wp=0,_a=1/0,tr=null,$u=!1,zh=null,zr=null,Al=!1,Nr=null,Ku=0,yo=0,Hh=null,vu=-1,_u=0;function Ln(){return Mt&6?Gt():vu!==-1?vu:vu=Gt()}function Hr(t){return t.mode&1?Mt&2&&cn!==0?cn&-cn:gy.transition!==null?(_u===0&&(_u=Xv()),_u):(t=Et,t!==0||(t=window.event,t=t===void 0?16:Qv(t.type)),t):1}function Ni(t,e,n,i){if(50<yo)throw yo=0,Hh=null,Error(Ee(185));il(t,n,i),(!(Mt&2)||t!==sn)&&(t===sn&&(!(Mt&2)&&(xc|=n),Kt===4&&Cr(t,cn)),Vn(t,i),n===1&&Mt===0&&!(e.mode&1)&&(_a=Gt()+500,mc&&Kr()))}function Vn(t,e){var n=t.callbackNode;gM(t,e);var i=Nu(t,t===sn?cn:0);if(i===0)n!==null&&Lm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Lm(n),e===1)t.tag===0?my(w0.bind(null,t)):v_(w0.bind(null,t)),fy(function(){!(Mt&6)&&Kr()}),n=null;else{switch(Yv(i)){case 1:n=Kd;break;case 4:n=Vv;break;case 16:n=Lu;break;case 536870912:n=Wv;break;default:n=Lu}n=mx(n,lx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function lx(t,e){if(vu=-1,_u=0,Mt&6)throw Error(Ee(327));var n=t.callbackNode;if(ua()&&t.callbackNode!==n)return null;var i=Nu(t,t===sn?cn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Zu(t,i);else{e=i;var r=Mt;Mt|=2;var s=cx();(sn!==t||cn!==e)&&(tr=null,_a=Gt()+500,ds(t,e));do try{Fy();break}catch(o){ux(t,o)}while(!0);lp(),qu.current=s,Mt=r,qt!==null?e=0:(sn=null,cn=0,e=Kt)}if(e!==0){if(e===2&&(r=ph(t),r!==0&&(i=r,e=Gh(t,r))),e===1)throw n=Wo,ds(t,0),Cr(t,i),Vn(t,Gt()),n;if(e===6)Cr(t,i);else{if(r=t.current.alternate,!(i&30)&&!Dy(r)&&(e=Zu(t,i),e===2&&(s=ph(t),s!==0&&(i=s,e=Gh(t,s))),e===1))throw n=Wo,ds(t,0),Cr(t,i),Vn(t,Gt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Ee(345));case 2:ls(t,On,tr);break;case 3:if(Cr(t,i),(i&130023424)===i&&(e=wp+500-Gt(),10<e)){if(Nu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Ln(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Sh(ls.bind(null,t,On,tr),e);break}ls(t,On,tr);break;case 4:if(Cr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Li(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Gt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Iy(i/1960))-i,10<i){t.timeoutHandle=Sh(ls.bind(null,t,On,tr),i);break}ls(t,On,tr);break;case 5:ls(t,On,tr);break;default:throw Error(Ee(329))}}}return Vn(t,Gt()),t.callbackNode===n?lx.bind(null,t):null}function Gh(t,e){var n=Mo;return t.current.memoizedState.isDehydrated&&(ds(t,e).flags|=256),t=Zu(t,e),t!==2&&(e=On,On=n,e!==null&&Vh(e)),t}function Vh(t){On===null?On=t:On.push.apply(On,t)}function Dy(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Ii(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Cr(t,e){for(e&=~Sp,e&=~xc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Li(e),i=1<<n;t[n]=-1,e&=~i}}function w0(t){if(Mt&6)throw Error(Ee(327));ua();var e=Nu(t,0);if(!(e&1))return Vn(t,Gt()),null;var n=Zu(t,e);if(t.tag!==0&&n===2){var i=ph(t);i!==0&&(e=i,n=Gh(t,i))}if(n===1)throw n=Wo,ds(t,0),Cr(t,e),Vn(t,Gt()),n;if(n===6)throw Error(Ee(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ls(t,On,tr),Vn(t,Gt()),null}function Ep(t,e){var n=Mt;Mt|=1;try{return t(e)}finally{Mt=n,Mt===0&&(_a=Gt()+500,mc&&Kr())}}function ys(t){Nr!==null&&Nr.tag===0&&!(Mt&6)&&ua();var e=Mt;Mt|=1;var n=di.transition,i=Et;try{if(di.transition=null,Et=1,t)return t()}finally{Et=i,di.transition=n,Mt=e,!(Mt&6)&&Kr()}}function Tp(){Kn=na.current,Lt(na)}function ds(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,cy(n)),qt!==null)for(n=qt.return;n!==null;){var i=n;switch(sp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ou();break;case 3:ga(),Lt(Hn),Lt(Sn),pp();break;case 5:dp(i);break;case 4:ga();break;case 13:Lt(Ut);break;case 19:Lt(Ut);break;case 10:up(i.type._context);break;case 22:case 23:Tp()}n=n.return}if(sn=t,qt=t=Gr(t.current,null),cn=Kn=e,Kt=0,Wo=null,Sp=xc=Ms=0,On=Mo=null,fs!==null){for(e=0;e<fs.length;e++)if(n=fs[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}fs=null}return t}function ux(t,e){do{var n=qt;try{if(lp(),pu.current=Yu,Xu){for(var i=kt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Xu=!1}if(xs=0,rn=$t=kt=null,_o=!1,Ho=0,yp.current=null,n===null||n.return===null){Kt=1,Wo=e,qt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=cn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=o,f=c.tag;if(!(c.mode&1)&&(f===0||f===11||f===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=c0(a);if(p!==null){p.flags&=-257,f0(p,a,o,s,e),p.mode&1&&u0(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var y=new Set;y.add(l),e.updateQueue=y}else m.add(l);break e}else{if(!(e&1)){u0(s,u,e),Ap();break e}l=Error(Ee(426))}}else if(It&&o.mode&1){var v=c0(a);if(v!==null){!(v.flags&65536)&&(v.flags|=256),f0(v,a,o,s,e),ap(va(l,o));break e}}s=l=va(l,o),Kt!==4&&(Kt=2),Mo===null?Mo=[s]:Mo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=Y_(s,l,e);i0(s,h);break e;case 1:o=l;var g=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(zr===null||!zr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=q_(s,o,e);i0(s,M);break e}}s=s.return}while(s!==null)}hx(n)}catch(E){e=E,qt===n&&n!==null&&(qt=n=n.return);continue}break}while(!0)}function cx(){var t=qu.current;return qu.current=Yu,t===null?Yu:t}function Ap(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),sn===null||!(Ms&268435455)&&!(xc&268435455)||Cr(sn,cn)}function Zu(t,e){var n=Mt;Mt|=2;var i=cx();(sn!==t||cn!==e)&&(tr=null,ds(t,e));do try{Uy();break}catch(r){ux(t,r)}while(!0);if(lp(),Mt=n,qu.current=i,qt!==null)throw Error(Ee(261));return sn=null,cn=0,Kt}function Uy(){for(;qt!==null;)fx(qt)}function Fy(){for(;qt!==null&&!oM();)fx(qt)}function fx(t){var e=px(t.alternate,t,Kn);t.memoizedProps=t.pendingProps,e===null?hx(t):qt=e,yp.current=null}function hx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=Cy(n,e),n!==null){n.flags&=32767,qt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Kt=6,qt=null;return}}else if(n=Ry(n,e,Kn),n!==null){qt=n;return}if(e=e.sibling,e!==null){qt=e;return}qt=e=t}while(e!==null);Kt===0&&(Kt=5)}function ls(t,e,n){var i=Et,r=di.transition;try{di.transition=null,Et=1,Oy(t,e,n,i)}finally{di.transition=r,Et=i}return null}function Oy(t,e,n,i){do ua();while(Nr!==null);if(Mt&6)throw Error(Ee(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Ee(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(vM(t,s),t===sn&&(qt=sn=null,cn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Al||(Al=!0,mx(Lu,function(){return ua(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=di.transition,di.transition=null;var a=Et;Et=1;var o=Mt;Mt|=4,yp.current=null,Ly(t,n),ax(n,t),iy(Mh),Iu=!!xh,Mh=xh=null,t.current=n,Ny(n),lM(),Mt=o,Et=a,di.transition=s}else t.current=n;if(Al&&(Al=!1,Nr=t,Ku=r),s=t.pendingLanes,s===0&&(zr=null),fM(n.stateNode),Vn(t,Gt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if($u)throw $u=!1,t=zh,zh=null,t;return Ku&1&&t.tag!==0&&ua(),s=t.pendingLanes,s&1?t===Hh?yo++:(yo=0,Hh=t):yo=0,Kr(),null}function ua(){if(Nr!==null){var t=Yv(Ku),e=di.transition,n=Et;try{if(di.transition=null,Et=16>t?16:t,Nr===null)var i=!1;else{if(t=Nr,Nr=null,Ku=0,Mt&6)throw Error(Ee(331));var r=Mt;for(Mt|=4,Ve=t.current;Ve!==null;){var s=Ve,a=s.child;if(Ve.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(Ve=u;Ve!==null;){var c=Ve;switch(c.tag){case 0:case 11:case 15:xo(8,c,s)}var f=c.child;if(f!==null)f.return=c,Ve=f;else for(;Ve!==null;){c=Ve;var d=c.sibling,p=c.return;if(ix(c),c===u){Ve=null;break}if(d!==null){d.return=p,Ve=d;break}Ve=p}}}var m=s.alternate;if(m!==null){var y=m.child;if(y!==null){m.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}Ve=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ve=a;else e:for(;Ve!==null;){if(s=Ve,s.flags&2048)switch(s.tag){case 0:case 11:case 15:xo(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Ve=h;break e}Ve=s.return}}var g=t.current;for(Ve=g;Ve!==null;){a=Ve;var x=a.child;if(a.subtreeFlags&2064&&x!==null)x.return=a,Ve=x;else e:for(a=g;Ve!==null;){if(o=Ve,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:_c(9,o)}}catch(E){zt(o,o.return,E)}if(o===a){Ve=null;break e}var M=o.sibling;if(M!==null){M.return=o.return,Ve=M;break e}Ve=o.return}}if(Mt=r,Kr(),Gi&&typeof Gi.onPostCommitFiberRoot=="function")try{Gi.onPostCommitFiberRoot(cc,t)}catch{}i=!0}return i}finally{Et=n,di.transition=e}}return!1}function E0(t,e,n){e=va(n,e),e=Y_(t,e,1),t=Br(t,e,1),e=Ln(),t!==null&&(il(t,1,e),Vn(t,e))}function zt(t,e,n){if(t.tag===3)E0(t,t,n);else for(;e!==null;){if(e.tag===3){E0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(zr===null||!zr.has(i))){t=va(n,t),t=q_(e,t,1),e=Br(e,t,1),t=Ln(),e!==null&&(il(e,1,t),Vn(e,t));break}}e=e.return}}function ky(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Ln(),t.pingedLanes|=t.suspendedLanes&n,sn===t&&(cn&n)===n&&(Kt===4||Kt===3&&(cn&130023424)===cn&&500>Gt()-wp?ds(t,0):Sp|=n),Vn(t,e)}function dx(t,e){e===0&&(t.mode&1?(e=gl,gl<<=1,!(gl&130023424)&&(gl=4194304)):e=1);var n=Ln();t=fr(t,e),t!==null&&(il(t,e,n),Vn(t,n))}function By(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),dx(t,n)}function zy(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Ee(314))}i!==null&&i.delete(e),dx(t,n)}var px;px=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Hn.current)kn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return kn=!1,by(t,e,n);kn=!!(t.flags&131072)}else kn=!1,It&&e.flags&1048576&&__(e,zu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;gu(t,e),t=e.pendingProps;var r=da(e,Sn.current);la(e,n),r=gp(null,e,i,t,r,n);var s=vp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Gn(i)?(s=!0,ku(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,fp(e),r.updater=vc,e.stateNode=r,r._reactInternals=e,Ch(e,i,t,n),e=Nh(null,e,i,!0,s,n)):(e.tag=0,It&&s&&rp(e),Pn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(gu(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Gy(i),t=Ei(i,t),r){case 0:e=Lh(null,e,i,t,n);break e;case 1:e=p0(null,e,i,t,n);break e;case 11:e=h0(null,e,i,t,n);break e;case 14:e=d0(null,e,i,Ei(i.type,t),n);break e}throw Error(Ee(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),Lh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),p0(t,e,i,r,n);case 3:e:{if(J_(e),t===null)throw Error(Ee(387));i=e.pendingProps,s=e.memoizedState,r=s.element,E_(t,e),Vu(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=va(Error(Ee(423)),e),e=m0(t,e,i,n,r);break e}else if(i!==r){r=va(Error(Ee(424)),e),e=m0(t,e,i,n,r);break e}else for(ei=kr(e.stateNode.containerInfo.firstChild),ti=e,It=!0,Ai=null,n=S_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(pa(),i===r){e=hr(t,e,n);break e}Pn(t,e,i,n)}e=e.child}return e;case 5:return T_(e),t===null&&Ah(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,yh(i,r)?a=null:s!==null&&yh(i,s)&&(e.flags|=32),Z_(t,e),Pn(t,e,a,n),e.child;case 6:return t===null&&Ah(e),null;case 13:return Q_(t,e,n);case 4:return hp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ma(e,null,i,n):Pn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),h0(t,e,i,r,n);case 7:return Pn(t,e,e.pendingProps,n),e.child;case 8:return Pn(t,e,e.pendingProps.children,n),e.child;case 12:return Pn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Ct(Hu,i._currentValue),i._currentValue=a,s!==null)if(Ii(s.value,a)){if(s.children===r.children&&!Hn.current){e=hr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ar(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),bh(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(Ee(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),bh(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Pn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,la(e,n),r=pi(r),i=i(r),e.flags|=1,Pn(t,e,i,n),e.child;case 14:return i=e.type,r=Ei(i,e.pendingProps),r=Ei(i.type,r),d0(t,e,i,r,n);case 15:return $_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),gu(t,e),e.tag=1,Gn(i)?(t=!0,ku(e)):t=!1,la(e,n),X_(e,i,r),Ch(e,i,r,n),Nh(null,e,i,!0,t,n);case 19:return j_(t,e,n);case 22:return K_(t,e,n)}throw Error(Ee(156,e.tag))};function mx(t,e){return Gv(t,e)}function Hy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hi(t,e,n,i){return new Hy(t,e,n,i)}function bp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Gy(t){if(typeof t=="function")return bp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Yd)return 11;if(t===qd)return 14}return 2}function Gr(t,e){var n=t.alternate;return n===null?(n=hi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function xu(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")bp(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Ys:return ps(n.children,r,s,e);case Xd:a=8,r|=8;break;case jf:return t=hi(12,n,e,r|2),t.elementType=jf,t.lanes=s,t;case eh:return t=hi(13,n,e,r),t.elementType=eh,t.lanes=s,t;case th:return t=hi(19,n,e,r),t.elementType=th,t.lanes=s,t;case Tv:return Mc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case wv:a=10;break e;case Ev:a=9;break e;case Yd:a=11;break e;case qd:a=14;break e;case Tr:a=16,i=null;break e}throw Error(Ee(130,t==null?t:typeof t,""))}return e=hi(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ps(t,e,n,i){return t=hi(7,t,i,e),t.lanes=n,t}function Mc(t,e,n,i){return t=hi(22,t,i,e),t.elementType=Tv,t.lanes=n,t.stateNode={isHidden:!1},t}function nf(t,e,n){return t=hi(6,t,null,e),t.lanes=n,t}function rf(t,e,n){return e=hi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Vy(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Oc(0),this.expirationTimes=Oc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Oc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Rp(t,e,n,i,r,s,a,o,l){return t=new Vy(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=hi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},fp(s),t}function Wy(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Xs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function gx(t){if(!t)return Wr;t=t._reactInternals;e:{if(Ts(t)!==t||t.tag!==1)throw Error(Ee(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Gn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Ee(171))}if(t.tag===1){var n=t.type;if(Gn(n))return g_(t,n,e)}return e}function vx(t,e,n,i,r,s,a,o,l){return t=Rp(n,i,!0,t,r,s,a,o,l),t.context=gx(null),n=t.current,i=Ln(),r=Hr(n),s=ar(i,r),s.callback=e??null,Br(n,s,r),t.current.lanes=r,il(t,r,i),Vn(t,i),t}function yc(t,e,n,i){var r=e.current,s=Ln(),a=Hr(r);return n=gx(n),e.context===null?e.context=n:e.pendingContext=n,e=ar(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Br(r,e,a),t!==null&&(Ni(t,r,a,s),du(t,r,a)),a}function Ju(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function T0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Cp(t,e){T0(t,e),(t=t.alternate)&&T0(t,e)}function Xy(){return null}var _x=typeof reportError=="function"?reportError:function(t){console.error(t)};function Pp(t){this._internalRoot=t}Sc.prototype.render=Pp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Ee(409));yc(t,e,null,null)};Sc.prototype.unmount=Pp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ys(function(){yc(null,t,null,null)}),e[cr]=null}};function Sc(t){this._internalRoot=t}Sc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Kv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Rr.length&&e!==0&&e<Rr[n].priority;n++);Rr.splice(n,0,t),n===0&&Jv(t)}};function Lp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function wc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function A0(){}function Yy(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Ju(a);s.call(u)}}var a=vx(e,i,t,0,null,!1,!1,"",A0);return t._reactRootContainer=a,t[cr]=a.current,Fo(t.nodeType===8?t.parentNode:t),ys(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=Ju(l);o.call(u)}}var l=Rp(t,0,!1,null,null,!1,!1,"",A0);return t._reactRootContainer=l,t[cr]=l.current,Fo(t.nodeType===8?t.parentNode:t),ys(function(){yc(e,l,n,i)}),l}function Ec(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Ju(a);o.call(l)}}yc(e,a,t,r)}else a=Yy(n,e,t,r,i);return Ju(a)}qv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=so(e.pendingLanes);n!==0&&(Zd(e,n|1),Vn(e,Gt()),!(Mt&6)&&(_a=Gt()+500,Kr()))}break;case 13:ys(function(){var i=fr(t,1);if(i!==null){var r=Ln();Ni(i,t,1,r)}}),Cp(t,1)}};Jd=function(t){if(t.tag===13){var e=fr(t,134217728);if(e!==null){var n=Ln();Ni(e,t,134217728,n)}Cp(t,134217728)}};$v=function(t){if(t.tag===13){var e=Hr(t),n=fr(t,e);if(n!==null){var i=Ln();Ni(n,t,e,i)}Cp(t,e)}};Kv=function(){return Et};Zv=function(t,e){var n=Et;try{return Et=t,e()}finally{Et=n}};fh=function(t,e,n){switch(e){case"input":if(rh(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=pc(i);if(!r)throw Error(Ee(90));bv(i),rh(i,r)}}}break;case"textarea":Cv(t,n);break;case"select":e=n.value,e!=null&&ra(t,!!n.multiple,e,!1)}};Fv=Ep;Ov=ys;var qy={usingClientEntryPoint:!1,Events:[sl,Zs,pc,Dv,Uv,Ep]},Ga={findFiberByHostInstance:cs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},$y={bundleType:Ga.bundleType,version:Ga.version,rendererPackageName:Ga.rendererPackageName,rendererConfig:Ga.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:pr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=zv(t),t===null?null:t.stateNode},findFiberByHostInstance:Ga.findFiberByHostInstance||Xy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bl.isDisabled&&bl.supportsFiber)try{cc=bl.inject($y),Gi=bl}catch{}}si.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qy;si.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Lp(e))throw Error(Ee(200));return Wy(t,e,null,n)};si.createRoot=function(t,e){if(!Lp(t))throw Error(Ee(299));var n=!1,i="",r=_x;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Rp(t,1,!1,null,null,n,!1,i,r),t[cr]=e.current,Fo(t.nodeType===8?t.parentNode:t),new Pp(e)};si.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Ee(188)):(t=Object.keys(t).join(","),Error(Ee(268,t)));return t=zv(e),t=t===null?null:t.stateNode,t};si.flushSync=function(t){return ys(t)};si.hydrate=function(t,e,n){if(!wc(e))throw Error(Ee(200));return Ec(null,t,e,!0,n)};si.hydrateRoot=function(t,e,n){if(!Lp(t))throw Error(Ee(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=_x;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=vx(e,null,t,1,n??null,r,!1,s,a),t[cr]=e.current,Fo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Sc(e)};si.render=function(t,e,n){if(!wc(e))throw Error(Ee(200));return Ec(null,t,e,!1,n)};si.unmountComponentAtNode=function(t){if(!wc(t))throw Error(Ee(40));return t._reactRootContainer?(ys(function(){Ec(null,null,t,!1,function(){t._reactRootContainer=null,t[cr]=null})}),!0):!1};si.unstable_batchedUpdates=Ep;si.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!wc(n))throw Error(Ee(200));if(t==null||t._reactInternals===void 0)throw Error(Ee(38));return Ec(t,e,n,!1,i)};si.version="18.3.1-next-f1338f8080-20240426";function xx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xx)}catch(t){console.error(t)}}xx(),xv.exports=si;var Ky=xv.exports,Mx,b0=Ky;Mx=b0.createRoot,b0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Np="187",Zy=0,R0=1,Jy=2,Mu=1,yx=2,oo=3,Xr=0,Nn=1,Qn=2,ms=0,So=1,Wh=2,C0=3,P0=4,Qy=5,Gs=100,jy=101,eS=102,tS=103,nS=104,iS=200,rS=201,sS=202,aS=203,Sx=204,wx=205,oS=206,lS=207,uS=208,cS=209,fS=210,hS=211,dS=212,pS=213,mS=214,Xh=0,Yh=1,qh=2,Xo=3,$h=4,Kh=5,Zh=6,Jh=7,Tc=0,gS=1,vS=2,or=0,Ip=1,Dp=2,Up=3,Ac=4,Fp=5,Op=6,kp=7,Ex=300,xa=301,Yo=302,sf=303,af=304,qo=1e3,sr=1001,Qh=1002,un=1003,_S=1004,Rl=1005,Bn=1006,of=1007,Ir=1008,jn=1009,Tx=1010,Ax=1011,$o=1012,Bp=1013,Wi=1014,Ci=1015,In=1016,zp=1017,Hp=1018,Ma=1020,bx=35902,Rx=35899,Cx=1021,Px=1022,Hi=1023,Yr=1026,Dr=1027,Gp=1028,Vp=1029,Ss=1030,Wp=1031,Xp=1033,yu=33776,Su=33777,wu=33778,Eu=33779,jh=35840,ed=35841,td=35842,nd=35843,id=36196,rd=37492,sd=37496,ad=37488,od=37489,Qu=37490,ld=37491,ud=37808,cd=37809,fd=37810,hd=37811,dd=37812,pd=37813,md=37814,gd=37815,vd=37816,_d=37817,xd=37818,Md=37819,yd=37820,Sd=37821,wd=36492,Ed=36494,Td=36495,Ad=36283,bd=36284,ju=36285,Rd=36286,xS=3200,ya=0,MS=1,Pr="",Zn="srgb",ec="srgb-linear",tc="linear",wt="srgb",lf=7680,yS=519,SS=512,wS=513,ES=514,Lx=515,TS=516,AS=517,Nx=518,Ix=519,bS=35044,L0="300 es",Pi=2e3,Ko=2001;function RS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function nc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function CS(){const t=nc("canvas");return t.style.display="block",t}const N0={};function I0(...t){const e="THREE."+t.shift();console.log(e,...t)}function Dx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function tt(...t){t=Dx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function yt(...t){t=Dx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Tu(...t){const e=t.join(" ");e in N0||(N0[e]=!0,tt(...t))}function PS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const LS={[Xh]:Xh,[qh]:Zh,[$h]:$h,[Xo]:Kh,[Yh]:Yh,[Zh]:qh,[Jh]:Jh,[Kh]:Xo};class As{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=Math.PI/180,Cd=180/Math.PI;function Ca(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[t&255]+vn[t>>8&255]+vn[t>>16&255]+vn[t>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[n&63|128]+vn[n>>8&255]+"-"+vn[n>>16&255]+vn[n>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function lt(t,e,n){return Math.max(e,Math.min(n,t))}function NS(t,e){return(t%e+e)%e}function cf(t,e,n){return(1-n)*t+n*e}function IS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Yp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function DS(t,e){if(e.constructor===Float32Array)return t;const n=Yp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function US(t,e){if(e.constructor===Float32Array)return t;const n=Yp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const lm=class lm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lm.prototype.isVector2=!0;let ge=lm;class Pa{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],u=i[r+1],c=i[r+2],f=i[r+3],d=s[a+0],p=s[a+1],m=s[a+2],y=s[a+3];if(f!==y||l!==d||u!==p||c!==m){let v=l*d+u*p+c*m+f*y;v<0&&(d=-d,p=-p,m=-m,y=-y,v=-v);let h=1-o;if(v<.9995){const g=Math.acos(v),x=Math.sin(g);h=Math.sin(h*g)/x,o=Math.sin(o*g)/x,l=l*h+d*o,u=u*h+p*o,c=c*h+m*o,f=f*h+y*o}else{l=l*h+d*o,u=u*h+p*o,c=c*h+m*o,f=f*h+y*o;const g=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=g,u*=g,c*=g,f*=g}}e[n]=l,e[n+1]=u,e[n+2]=c,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],c=i[r+3],f=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[n]=o*m+c*f+l*p-u*d,e[n+1]=l*m+c*d+u*f-o*p,e[n+2]=u*m+c*p+o*d-l*f,e[n+3]=c*m-o*f-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(r/2),f=o(s/2),d=l(i/2),p=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=d*c*f+u*p*m,this._y=u*p*f-d*c*m,this._z=u*c*m+d*p*f,this._w=u*c*f-d*p*m;break;case"YXZ":this._x=d*c*f+u*p*m,this._y=u*p*f-d*c*m,this._z=u*c*m-d*p*f,this._w=u*c*f+d*p*m;break;case"ZXY":this._x=d*c*f-u*p*m,this._y=u*p*f+d*c*m,this._z=u*c*m+d*p*f,this._w=u*c*f-d*p*m;break;case"ZYX":this._x=d*c*f-u*p*m,this._y=u*p*f+d*c*m,this._z=u*c*m-d*p*f,this._w=u*c*f+d*p*m;break;case"YZX":this._x=d*c*f+u*p*m,this._y=u*p*f+d*c*m,this._z=u*c*m-d*p*f,this._w=u*c*f-d*p*m;break;case"XZY":this._x=d*c*f-u*p*m,this._y=u*p*f-d*c*m,this._z=u*c*m+d*p*f,this._w=u*c*f+d*p*m;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],u=n[2],c=n[6],f=n[10],d=i+o+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(a-r)*p}else if(i>o&&i>f){const p=2*Math.sqrt(1+i-o-f);this._w=(c-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+u)/p}else if(o>f){const p=2*Math.sqrt(1+o-i-f);this._w=(s-u)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+f-i-o);this._w=(a-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+a*o+r*u-s*l,this._y=r*c+a*l+s*o-i*u,this._z=s*c+a*u+i*l-r*o,this._w=a*c-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,n=Math.sin(n*u)/c,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const um=class um{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(D0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(D0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),c=2*(o*n-s*r),f=2*(s*i-a*n);return this.x=n+l*u+a*f-o*c,this.y=i+l*c+o*u-s*f,this.z=r+l*f+s*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this.z=lt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this.z=lt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ff.copy(this).projectOnVector(e),this.sub(ff)}reflect(e){return this.sub(ff.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};um.prototype.isVector3=!0;let z=um;const ff=new z,D0=new Pa,cm=class cm{constructor(e,n,i,r,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u)}set(e,n,i,r,s,a,o,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=n,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],c=i[4],f=i[7],d=i[2],p=i[5],m=i[8],y=r[0],v=r[3],h=r[6],g=r[1],x=r[4],M=r[7],E=r[2],T=r[5],_=r[8];return s[0]=a*y+o*g+l*E,s[3]=a*v+o*x+l*T,s[6]=a*h+o*M+l*_,s[1]=u*y+c*g+f*E,s[4]=u*v+c*x+f*T,s[7]=u*h+c*M+f*_,s[2]=d*y+p*g+m*E,s[5]=d*v+p*x+m*T,s[8]=d*h+p*M+m*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return n*a*c-n*o*u-i*s*c+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],f=c*a-o*u,d=o*l-c*s,p=u*s-a*l,m=n*f+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return e[0]=f*y,e[1]=(r*u-c*i)*y,e[2]=(o*i-r*a)*y,e[3]=d*y,e[4]=(c*n-r*l)*y,e[5]=(r*s-o*n)*y,e[6]=p*y,e[7]=(i*l-u*n)*y,e[8]=(a*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+n,0,0,1),this}scale(e,n){return Tu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hf.makeScale(e,n)),this}rotate(e){return Tu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hf.makeRotation(-e)),this}translate(e,n){return Tu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cm.prototype.isMatrix3=!0;let it=cm;const hf=new it,U0=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),F0=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function FS(){const t={enabled:!0,workingColorSpace:ec,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===wt&&(r.r=lr(r.r),r.g=lr(r.g),r.b=lr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(r.r=ca(r.r),r.g=ca(r.g),r.b=ca(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pr?tc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[ec]:{primaries:e,whitePoint:i,transfer:tc,toXYZ:U0,fromXYZ:F0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:U0,fromXYZ:F0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),t}const pt=FS();function lr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ca(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Rs;class OS{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rs===void 0&&(Rs=nc("canvas")),Rs.width=e.width,Rs.height=e.height;const r=Rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Rs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=nc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=lr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(lr(n[i]/255)*255):n[i]=lr(n[i]);return{data:n,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kS=0;class qp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kS++}),this.uuid=Ca(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(df(r[a].image)):s.push(df(r[a]))}else s=df(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function df(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?OS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}let BS=0;const pf=new z;class yn extends As{constructor(e=yn.DEFAULT_IMAGE,n=yn.DEFAULT_MAPPING,i=sr,r=sr,s=Bn,a=Ir,o=Hi,l=jn,u=yn.DEFAULT_ANISOTROPY,c=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:BS++}),this.uuid=Ca(),this.name="",this.source=new qp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pf).x}get height(){return this.source.getSize(pf).y}get depth(){return this.source.getSize(pf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){tt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){tt(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ex)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qo:e.x=e.x-Math.floor(e.x);break;case sr:e.x=e.x<0?0:1;break;case Qh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qo:e.y=e.y-Math.floor(e.y);break;case sr:e.y=e.y<0?0:1;break;case Qh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Ex;yn.DEFAULT_ANISOTROPY=1;const fm=class fm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],c=l[4],f=l[8],d=l[1],p=l[5],m=l[9],y=l[2],v=l[6],h=l[10];if(Math.abs(c-d)<.01&&Math.abs(f-y)<.01&&Math.abs(m-v)<.01){if(Math.abs(c+d)<.1&&Math.abs(f+y)<.1&&Math.abs(m+v)<.1&&Math.abs(u+p+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(u+1)/2,M=(p+1)/2,E=(h+1)/2,T=(c+d)/4,_=(f+y)/4,w=(m+v)/4;return x>M&&x>E?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=T/i,s=_/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=T/r,s=w/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=w/s),this.set(i,r,s,n),this}let g=Math.sqrt((v-m)*(v-m)+(f-y)*(f-y)+(d-c)*(d-c));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(f-y)/g,this.z=(d-c)/g,this.w=Math.acos((u+p+h-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this.z=lt(this.z,e.z,n.z),this.w=lt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this.z=lt(this.z,e,n),this.w=lt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fm.prototype.isVector4=!0;let Ft=fm;class zS extends As{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ft(0,0,e,n),this.scissorTest=!1,this.viewport=new Ft(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new yn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new qp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends zS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Ux extends yn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class HS extends yn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const lc=class lc{constructor(e,n,i,r,s,a,o,l,u,c,f,d,p,m,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u,c,f,d,p,m,y,v)}set(e,n,i,r,s,a,o,l,u,c,f,d,p,m,y,v){const h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=u,h[6]=c,h[10]=f,h[14]=d,h[3]=p,h[7]=m,h[11]=y,h[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Cs.setFromMatrixColumn(e,0).length(),s=1/Cs.setFromMatrixColumn(e,1).length(),a=1/Cs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=a*c,p=a*f,m=o*c,y=o*f;n[0]=l*c,n[4]=-l*f,n[8]=u,n[1]=p+m*u,n[5]=d-y*u,n[9]=-o*l,n[2]=y-d*u,n[6]=m+p*u,n[10]=a*l}else if(e.order==="YXZ"){const d=l*c,p=l*f,m=u*c,y=u*f;n[0]=d+y*o,n[4]=m*o-p,n[8]=a*u,n[1]=a*f,n[5]=a*c,n[9]=-o,n[2]=p*o-m,n[6]=y+d*o,n[10]=a*l}else if(e.order==="ZXY"){const d=l*c,p=l*f,m=u*c,y=u*f;n[0]=d-y*o,n[4]=-a*f,n[8]=m+p*o,n[1]=p+m*o,n[5]=a*c,n[9]=y-d*o,n[2]=-a*u,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const d=a*c,p=a*f,m=o*c,y=o*f;n[0]=l*c,n[4]=m*u-p,n[8]=d*u+y,n[1]=l*f,n[5]=y*u+d,n[9]=p*u-m,n[2]=-u,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*u,m=o*l,y=o*u;n[0]=l*c,n[4]=y-d*f,n[8]=m*f+p,n[1]=f,n[5]=a*c,n[9]=-o*c,n[2]=-u*c,n[6]=p*f+m,n[10]=d-y*f}else if(e.order==="XZY"){const d=a*l,p=a*u,m=o*l,y=o*u;n[0]=l*c,n[4]=-f,n[8]=u*c,n[1]=d*f+y,n[5]=a*c,n[9]=p*f-m,n[2]=m*f-p,n[6]=o*c,n[10]=y*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(GS,e,VS)}lookAt(e,n,i){const r=this.elements;return Yn.subVectors(e,n),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),_r.crossVectors(i,Yn),_r.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),_r.crossVectors(i,Yn)),_r.normalize(),Cl.crossVectors(Yn,_r),r[0]=_r.x,r[4]=Cl.x,r[8]=Yn.x,r[1]=_r.y,r[5]=Cl.y,r[9]=Yn.y,r[2]=_r.z,r[6]=Cl.z,r[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],c=i[1],f=i[5],d=i[9],p=i[13],m=i[2],y=i[6],v=i[10],h=i[14],g=i[3],x=i[7],M=i[11],E=i[15],T=r[0],_=r[4],w=r[8],U=r[12],C=r[1],R=r[5],N=r[9],D=r[13],P=r[2],I=r[6],X=r[10],B=r[14],V=r[3],H=r[7],Y=r[11],$=r[15];return s[0]=a*T+o*C+l*P+u*V,s[4]=a*_+o*R+l*I+u*H,s[8]=a*w+o*N+l*X+u*Y,s[12]=a*U+o*D+l*B+u*$,s[1]=c*T+f*C+d*P+p*V,s[5]=c*_+f*R+d*I+p*H,s[9]=c*w+f*N+d*X+p*Y,s[13]=c*U+f*D+d*B+p*$,s[2]=m*T+y*C+v*P+h*V,s[6]=m*_+y*R+v*I+h*H,s[10]=m*w+y*N+v*X+h*Y,s[14]=m*U+y*D+v*B+h*$,s[3]=g*T+x*C+M*P+E*V,s[7]=g*_+x*R+M*I+E*H,s[11]=g*w+x*N+M*X+E*Y,s[15]=g*U+x*D+M*B+E*$,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],c=e[2],f=e[6],d=e[10],p=e[14],m=e[3],y=e[7],v=e[11],h=e[15],g=l*p-u*d,x=o*p-u*f,M=o*d-l*f,E=a*p-u*c,T=a*d-l*c,_=a*f-o*c;return n*(y*g-v*x+h*M)-i*(m*g-v*E+h*T)+r*(m*x-y*E+h*_)-s*(m*M-y*T+v*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],u=e[6],c=e[10];return n*(a*c-o*u)-i*(s*c-o*l)+r*(s*u-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],f=e[9],d=e[10],p=e[11],m=e[12],y=e[13],v=e[14],h=e[15],g=n*o-i*a,x=n*l-r*a,M=n*u-s*a,E=i*l-r*o,T=i*u-s*o,_=r*u-s*l,w=c*y-f*m,U=c*v-d*m,C=c*h-p*m,R=f*v-d*y,N=f*h-p*y,D=d*h-p*v,P=g*D-x*N+M*R+E*C-T*U+_*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return e[0]=(o*D-l*N+u*R)*I,e[1]=(r*N-i*D-s*R)*I,e[2]=(y*_-v*T+h*E)*I,e[3]=(d*T-f*_-p*E)*I,e[4]=(l*C-a*D-u*U)*I,e[5]=(n*D-r*C+s*U)*I,e[6]=(v*M-m*_-h*x)*I,e[7]=(c*_-d*M+p*x)*I,e[8]=(a*N-o*C+u*w)*I,e[9]=(i*C-n*N-s*w)*I,e[10]=(m*T-y*M+h*g)*I,e[11]=(f*M-c*T-p*g)*I,e[12]=(o*U-a*R-l*w)*I,e[13]=(n*R-i*U+r*w)*I,e[14]=(y*x-m*E-v*g)*I,e[15]=(c*E-f*x+d*g)*I,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,c=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,c*o+i,c*l-r*a,0,u*l-r*o,c*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,u=s+s,c=a+a,f=o+o,d=s*u,p=s*c,m=s*f,y=a*c,v=a*f,h=o*f,g=l*u,x=l*c,M=l*f,E=i.x,T=i.y,_=i.z;return r[0]=(1-(y+h))*E,r[1]=(p+M)*E,r[2]=(m-x)*E,r[3]=0,r[4]=(p-M)*T,r[5]=(1-(d+h))*T,r[6]=(v+g)*T,r[7]=0,r[8]=(m+x)*_,r[9]=(v-g)*_,r[10]=(1-(d+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Cs.set(r[0],r[1],r[2]).length();const o=Cs.set(r[4],r[5],r[6]).length(),l=Cs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Mi.copy(this);const u=1/a,c=1/o,f=1/l;return Mi.elements[0]*=u,Mi.elements[1]*=u,Mi.elements[2]*=u,Mi.elements[4]*=c,Mi.elements[5]*=c,Mi.elements[6]*=c,Mi.elements[8]*=f,Mi.elements[9]*=f,Mi.elements[10]*=f,n.setFromRotationMatrix(Mi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=Pi,l=!1){const u=this.elements,c=2*s/(n-e),f=2*s/(i-r),d=(n+e)/(n-e),p=(i+r)/(i-r);let m,y;if(l)m=s/(a-s),y=a*s/(a-s);else if(o===Pi)m=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===Ko)m=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Pi,l=!1){const u=this.elements,c=2/(n-e),f=2/(i-r),d=-(n+e)/(n-e),p=-(i+r)/(i-r);let m,y;if(l)m=1/(a-s),y=a/(a-s);else if(o===Pi)m=-2/(a-s),y=-(a+s)/(a-s);else if(o===Ko)m=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=f,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};lc.prototype.isMatrix4=!0;let Tt=lc;const Cs=new z,Mi=new Tt,GS=new z(0,0,0),VS=new z(1,1,1),_r=new z,Cl=new z,Yn=new z,O0=new Tt,k0=new Pa;class Xi{constructor(e=0,n=0,i=0,r=Xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],c=r[9],f=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return O0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(O0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return k0.setFromEuler(this),this.setFromQuaternion(k0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xi.DEFAULT_ORDER="XYZ";class Fx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let WS=0;const B0=new z,Ps=new Pa,Zi=new Tt,Pl=new z,Va=new z,XS=new z,YS=new Pa,z0=new z(1,0,0),H0=new z(0,1,0),G0=new z(0,0,1),V0={type:"added"},qS={type:"removed"},Ls={type:"childadded",child:null},mf={type:"childremoved",child:null};class Zt extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:WS++}),this.uuid=Ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new z,n=new Xi,i=new Pa,r=new z(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new it}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ps.setFromAxisAngle(e,n),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,n){return Ps.setFromAxisAngle(e,n),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(z0,e)}rotateY(e){return this.rotateOnAxis(H0,e)}rotateZ(e){return this.rotateOnAxis(G0,e)}translateOnAxis(e,n){return B0.copy(e).applyQuaternion(this.quaternion),this.position.add(B0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(z0,e)}translateY(e){return this.translateOnAxis(H0,e)}translateZ(e){return this.translateOnAxis(G0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Pl.copy(e):Pl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Va,Pl,this.up):Zi.lookAt(Pl,Va,this.up),this.quaternion.setFromRotationMatrix(Zi),r&&(Zi.extractRotation(r.matrixWorld),Ps.setFromRotationMatrix(Zi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(V0),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(qS),mf.child=e,this.dispatchEvent(mf),mf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(V0),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,e,XS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,YS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const f=l[u];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),c=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const u in o){const c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Zt.DEFAULT_UP=new z(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ht extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $S={type:"move"};class gf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const y of e.hand.values()){const v=n.getJointPose(y,i),h=this._getHandJoint(u,y);v!==null&&(h.matrix.fromArray(v.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=v.radius),h.visible=v!==null}const c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=c.position.distanceTo(f.position),p=.02,m=.005;u.inputState.pinching&&d>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($S)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},Ll={h:0,s:0,l:0};function vf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Je{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=pt.workingColorSpace){return this.r=e,this.g=n,this.b=i,pt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=pt.workingColorSpace){if(e=NS(e,1),n=lt(n,0,1),i=lt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=vf(a,s,e+1/3),this.g=vf(a,s,e),this.b=vf(a,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,n=Zn){function i(s){s!==void 0&&parseFloat(s)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:tt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Zn){const i=Ox[e.toLowerCase()];return i!==void 0?this.setHex(i,n):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return pt.workingToColorSpace(_n.copy(this),e),Math.round(lt(_n.r*255,0,255))*65536+Math.round(lt(_n.g*255,0,255))*256+Math.round(lt(_n.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=pt.workingColorSpace){pt.workingToColorSpace(_n.copy(this),n);const i=_n.r,r=_n.g,s=_n.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const c=(o+a)/2;if(o===a)l=0,u=0;else{const f=a-o;switch(u=c<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,n=pt.workingColorSpace){return pt.workingToColorSpace(_n.copy(this),n),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Zn){pt.workingToColorSpace(_n.copy(this),e);const n=_n.r,i=_n.g,r=_n.b;return e!==Zn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+n,xr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(xr),e.getHSL(Ll);const i=cf(xr.h,Ll.h,n),r=cf(xr.s,Ll.s,n),s=cf(xr.l,Ll.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Je;Je.NAMES=Ox;class $p{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=n,this.far=i}clone(){return new $p(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Kp extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const yi=new z,Ji=new z,_f=new z,Qi=new z,Ns=new z,Is=new z,W0=new z,xf=new z,Mf=new z,yf=new z,Sf=new Ft,wf=new Ft,Ef=new Ft;class Ri{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),yi.subVectors(e,n),r.cross(yi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){yi.subVectors(r,n),Ji.subVectors(i,n),_f.subVectors(e,n);const a=yi.dot(yi),o=yi.dot(Ji),l=yi.dot(_f),u=Ji.dot(Ji),c=Ji.dot(_f),f=a*u-o*o;if(f===0)return s.set(0,0,0),null;const d=1/f,p=(u*l-o*c)*d,m=(a*c-o*l)*d;return s.set(1-p-m,m,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Sf.setScalar(0),wf.setScalar(0),Ef.setScalar(0),Sf.fromBufferAttribute(e,n),wf.fromBufferAttribute(e,i),Ef.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Sf,s.x),a.addScaledVector(wf,s.y),a.addScaledVector(Ef,s.z),a}static isFrontFacing(e,n,i,r){return yi.subVectors(i,n),Ji.subVectors(e,n),yi.cross(Ji).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),yi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ri.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Ri.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Ns.subVectors(r,i),Is.subVectors(s,i),xf.subVectors(e,i);const l=Ns.dot(xf),u=Is.dot(xf);if(l<=0&&u<=0)return n.copy(i);Mf.subVectors(e,r);const c=Ns.dot(Mf),f=Is.dot(Mf);if(c>=0&&f<=c)return n.copy(r);const d=l*f-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),n.copy(i).addScaledVector(Ns,a);yf.subVectors(e,s);const p=Ns.dot(yf),m=Is.dot(yf);if(m>=0&&p<=m)return n.copy(s);const y=p*u-l*m;if(y<=0&&u>=0&&m<=0)return o=u/(u-m),n.copy(i).addScaledVector(Is,o);const v=c*m-p*f;if(v<=0&&f-c>=0&&p-m>=0)return W0.subVectors(s,r),o=(f-c)/(f-c+(p-m)),n.copy(r).addScaledVector(W0,o);const h=1/(v+y+d);return a=y*h,o=d*h,n.copy(i).addScaledVector(Ns,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zr{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Si.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Si.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Si.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(s,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nl.copy(i.boundingBox)),Nl.applyMatrix4(e.matrixWorld),this.union(Nl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wa),Il.subVectors(this.max,Wa),Ds.subVectors(e.a,Wa),Us.subVectors(e.b,Wa),Fs.subVectors(e.c,Wa),Mr.subVectors(Us,Ds),yr.subVectors(Fs,Us),jr.subVectors(Ds,Fs);let n=[0,-Mr.z,Mr.y,0,-yr.z,yr.y,0,-jr.z,jr.y,Mr.z,0,-Mr.x,yr.z,0,-yr.x,jr.z,0,-jr.x,-Mr.y,Mr.x,0,-yr.y,yr.x,0,-jr.y,jr.x,0];return!Tf(n,Ds,Us,Fs,Il)||(n=[1,0,0,0,1,0,0,0,1],!Tf(n,Ds,Us,Fs,Il))?!1:(Dl.crossVectors(Mr,yr),n=[Dl.x,Dl.y,Dl.z],Tf(n,Ds,Us,Fs,Il))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ji=[new z,new z,new z,new z,new z,new z,new z,new z],Si=new z,Nl=new Zr,Ds=new z,Us=new z,Fs=new z,Mr=new z,yr=new z,jr=new z,Wa=new z,Il=new z,Dl=new z,es=new z;function Tf(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){es.fromArray(t,s);const o=r.x*Math.abs(es.x)+r.y*Math.abs(es.y)+r.z*Math.abs(es.z),l=e.dot(es),u=n.dot(es),c=i.dot(es);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}const Yt=new z,Ul=new ge;let KS=0;class ni extends As{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:KS++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=bS,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?Yp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ul.fromBufferAttribute(this,n),Ul.applyMatrix3(e),this.setXY(n,Ul.x,Ul.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix3(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix4(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyNormalMatrix(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.transformDirection(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):DS(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):US(e,this.array)}}class kx extends ni{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Bx extends ni{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class vt extends ni{constructor(e,n,i){super(new Float32Array(e),n,i)}}const ZS=new Zr,Xa=new z,Af=new z;class La{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):ZS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xa.subVectors(e,this.center);const n=Xa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Xa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Af.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xa.copy(e.center).add(Af)),this.expandByPoint(Xa.copy(e.center).sub(Af))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let JS=0;const li=new Tt,bf=new Zt,Os=new z,qn=new Zr,Ya=new Zr,tn=new z;class jt extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:JS++}),this.uuid=Ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(RS(e)?Bx:kx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,n,i){return li.makeTranslation(e,n,i),this.applyMatrix4(li),this}scale(e,n,i){return li.makeScale(e,n,i),this.applyMatrix4(li),this}lookAt(e){return bf.lookAt(e),bf.updateMatrix(),this.applyMatrix4(bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new La);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Ya.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(qn.min,Ya.min),qn.expandByPoint(tn),tn.addVectors(qn.max,Ya.max),qn.expandByPoint(tn)):(qn.expandByPoint(Ya.min),qn.expandByPoint(Ya.max))}qn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(tn));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)tn.fromBufferAttribute(o,u),l&&(Os.fromBufferAttribute(e,u),tn.add(Os)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ni(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],u=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new z,l[U]=new z;const c=new z,f=new z,d=new z,p=new ge,m=new ge,y=new ge,v=new z,h=new z;function g(U,C,R){u[U]=u[C]=u[R]=1,c.fromBufferAttribute(i,U),f.fromBufferAttribute(i,C),d.fromBufferAttribute(i,R),p.fromBufferAttribute(s,U),m.fromBufferAttribute(s,C),y.fromBufferAttribute(s,R),f.sub(c),d.sub(c),m.sub(p),y.sub(p);const N=1/(m.x*y.y-y.x*m.y);isFinite(N)&&(v.copy(f).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(N),h.copy(d).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(N),o[U].add(v),o[C].add(v),o[R].add(v),l[U].add(h),l[C].add(h),l[R].add(h))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let U=0,C=x.length;U<C;++U){const R=x[U],N=R.start,D=R.count;for(let P=N,I=N+D;P<I;P+=3)g(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const M=new z,E=new z,T=new z,_=new z;function w(U){T.fromBufferAttribute(r,U),_.copy(T);const C=o[U];M.copy(C),M.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(_,C);const N=E.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,N)}for(let U=0,C=i.count;U<C;++U)u[U]&&w(U);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new ni(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new z,s=new z,a=new z,o=new z,l=new z,u=new z,c=new z,f=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),y=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,y),a.fromBufferAttribute(n,v),c.subVectors(a,s),f.subVectors(r,s),c.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,v),o.add(c),l.add(c),u.add(c),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),c.subVectors(a,s),f.subVectors(r,s),c.cross(f),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)tn.fromBufferAttribute(e,n),tn.normalize(),e.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){const u=o.array,c=o.itemSize,f=o.normalized,d=new u.constructor(l.length*c);let p=0,m=0;for(let y=0,v=l.length;y<v;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*c;for(let h=0;h<c;h++)d[m++]=u[p++]}return new ni(d,c,f)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new jt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);n.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let c=0,f=u.length;c<f;c++){const d=u[c],p=e(d,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let f=0,d=u.length;f<d;f++){const p=u[f];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(n))}const s=e.morphAttributes;for(const u in s){const c=[],f=s[u];for(let d=0,p=f.length;d<p;d++)c.push(f[d].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,c=a.length;u<c;u++){const f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rf=new z,QS=new z,jS=new it;class br{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Rf.subVectors(i,n).cross(QS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Rf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||jS.getNormalMatrix(e),r=this.coplanarPoint(Rf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ew=0;class mr extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ew++}),this.uuid=Ca(),this.name="",this.type="Material",this.blending=So,this.side=Xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sx,this.blendDst=wx,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lf,this.stencilZFail=lf,this.stencilZPass=lf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){tt(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){tt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new br().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const er=new z,Cf=new z,Fl=new z,Ol=new z;class zx{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=er.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,n),er.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Cf.copy(e).add(n).multiplyScalar(.5),Fl.copy(n).sub(e).normalize(),Ol.copy(this.origin).sub(Cf);const s=e.distanceTo(n)*.5,a=-this.direction.dot(Fl),o=Ol.dot(this.direction),l=-Ol.dot(Fl),u=Ol.lengthSq(),c=Math.abs(1-a*a);let f,d,p,m;if(c>0)if(f=a*l-o,d=a*o-l,m=s*c,f>=0)if(d>=-m)if(d<=m){const y=1/c;f*=y,d*=y,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+u}else d=s,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+u;else d=-s,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+u;else d<=-m?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+u):d<=m?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+u);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Cf).addScaledVector(Fl,d),p}intersectSphere(e,n){if(e.radius<0)return null;er.subVectors(e.center,this.origin);const i=er.dot(this.direction),r=er.dot(er)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,f=e.x-a.x,d=e.y-a.y,p=e.z-a.z,m=n.x-a.x,y=n.y-a.y,v=n.z-a.z,h=i.x-a.x,g=i.y-a.y,x=i.z-a.z,M=Math.abs(l),E=Math.abs(u),T=Math.abs(c);let _,w,U,C,R,N,D,P,I,X,B,V;if(M>=E&&M>=T?(U=l,N=f,I=m,V=h,l>=0?(_=u,w=c,C=d,R=p,D=y,P=v,X=g,B=x):(_=c,w=u,C=p,R=d,D=v,P=y,X=x,B=g)):E>=T?(U=u,N=d,I=y,V=g,u>=0?(_=c,w=l,C=p,R=f,D=v,P=m,X=x,B=h):(_=l,w=c,C=f,R=p,D=m,P=v,X=h,B=x)):(U=c,N=p,I=v,V=x,c>=0?(_=l,w=u,C=f,R=d,D=m,P=y,X=h,B=g):(_=u,w=l,C=d,R=f,D=y,P=m,X=g,B=h)),U===0)return null;const H=_/U,Y=w/U,$=1/U,de=C-H*N,Fe=R-Y*N,ne=D-H*I,ve=P-Y*I,be=X-H*V,we=B-Y*V,oe=be*ve-we*ne,ie=de*we-Fe*be,Le=ne*Fe-ve*de;if(r){if(oe<0||ie<0||Le<0)return null}else if((oe<0||ie<0||Le<0)&&(oe>0||ie>0||Le>0))return null;const Oe=oe+ie+Le;if(Oe===0)return null;const He=$*(oe*N+ie*I+Le*V);return(Oe>0?He<0:He>0)?null:this.at(He/Oe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ol extends mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const X0=new Tt,ts=new zx,kl=new La,Y0=new z,Bl=new z,zl=new z,Hl=new z,Pf=new z,Gl=new z,q0=new z,Vl=new z;class je extends Zt{constructor(e=new jt,n=new ol){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Gl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=o[l],f=s[l];c!==0&&(Pf.fromBufferAttribute(f,e),a?Gl.addScaledVector(Pf,c):Gl.addScaledVector(Pf.sub(n),c))}n.add(Gl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(s),ts.copy(e.ray).recast(e.near),!(kl.containsPoint(ts.origin)===!1&&(ts.intersectSphere(kl,Y0)===null||ts.origin.distanceToSquared(Y0)>(e.far-e.near)**2))&&(X0.copy(s).invert(),ts.copy(e.ray).applyMatrix4(X0),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ts)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){const v=d[m],h=a[v.materialIndex],g=Math.max(v.start,p.start),x=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let M=g,E=x;M<E;M+=3){const T=o.getX(M),_=o.getX(M+1),w=o.getX(M+2);r=Wl(this,h,e,i,u,c,f,T,_,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let v=m,h=y;v<h;v+=3){const g=o.getX(v),x=o.getX(v+1),M=o.getX(v+2);r=Wl(this,a,e,i,u,c,f,g,x,M),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){const v=d[m],h=a[v.materialIndex],g=Math.max(v.start,p.start),x=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let M=g,E=x;M<E;M+=3){const T=M,_=M+1,w=M+2;r=Wl(this,h,e,i,u,c,f,T,_,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let v=m,h=y;v<h;v+=3){const g=v,x=v+1,M=v+2;r=Wl(this,a,e,i,u,c,f,g,x,M),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function tw(t,e,n,i,r,s,a,o){let l;if(e.side===Nn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Xr,o),l===null)return null;Vl.copy(o),Vl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Vl);return u<n.near||u>n.far?null:{distance:u,point:Vl.clone(),object:t}}function Wl(t,e,n,i,r,s,a,o,l,u){t.getVertexPosition(o,Bl),t.getVertexPosition(l,zl),t.getVertexPosition(u,Hl);const c=tw(t,e,n,i,Bl,zl,Hl,q0);if(c){const f=new z;Ri.getBarycoord(q0,Bl,zl,Hl,f),r&&(c.uv=Ri.getInterpolatedAttribute(r,o,l,u,f,new ge)),s&&(c.uv1=Ri.getInterpolatedAttribute(s,o,l,u,f,new ge)),a&&(c.normal=Ri.getInterpolatedAttribute(a,o,l,u,f,new z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:u,normal:new z,materialIndex:0};Ri.getNormal(Bl,zl,Hl,d.normal),c.face=d,c.barycoord=f}return c}class Hx extends yn{constructor(e=null,n=1,i=1,r,s,a,o,l,u=un,c=un,f,d){super(null,a,o,l,u,c,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $0 extends ni{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ks=new Tt,K0=new Tt,Xl=[],Z0=new Zr,nw=new Tt,qa=new je,$a=new La;class Ka extends je{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new $0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,nw)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Zr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ks),Z0.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(Z0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new La),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ks),$a.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union($a)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(qa.geometry=this.geometry,qa.material=this.material,qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(i),e.ray.intersectsSphere($a)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ks),K0.multiplyMatrices(i,ks),qa.matrixWorld=K0,qa.raycast(e,Xl);for(let a=0,o=Xl.length;a<o;a++){const l=Xl[a];l.instanceId=s,l.object=this,n.push(l)}Xl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new $0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hx(new Float32Array(r*this.count),r,this.count,Gp,Ci));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<i.length;u++)a+=i[u];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ns=new La,iw=new ge(.5,.5),Yl=new z;class Zo{constructor(e=new br,n=new br,i=new br,r=new br,s=new br,a=new br){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Pi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],c=s[4],f=s[5],d=s[6],p=s[7],m=s[8],y=s[9],v=s[10],h=s[11],g=s[12],x=s[13],M=s[14],E=s[15];if(r[0].setComponents(u-a,p-c,h-m,E-g).normalize(),r[1].setComponents(u+a,p+c,h+m,E+g).normalize(),r[2].setComponents(u+o,p+f,h+y,E+x).normalize(),r[3].setComponents(u-o,p-f,h-y,E-x).normalize(),i)r[4].setComponents(l,d,v,M).normalize(),r[5].setComponents(u-l,p-d,h-v,E-M).normalize();else if(r[4].setComponents(u-l,p-d,h-v,E-M).normalize(),n===Pi)r[5].setComponents(u+l,p+d,h+v,E+M).normalize();else if(n===Ko)r[5].setComponents(l,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);const n=iw.distanceTo(e.center);return ns.radius=.7071067811865476+n,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Yl.x=r.normal.x>0?e.max.x:e.min.x,Yl.y=r.normal.y>0?e.max.y:e.min.y,Yl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const J0=new Tt;class Zp{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];J0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Zo),i[r].setFromProjectionMatrix(J0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Zo),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Zp().copy(this)}}class rw extends mr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Q0=new Tt,Pd=new zx,ql=new La,$l=new z;class sw extends Zt{constructor(e=new jt,n=new rw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(r),ql.radius+=s,e.ray.intersectsSphere(ql)===!1)return;Q0.copy(r).invert(),Pd.copy(e.ray).applyMatrix4(Q0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,y=p;m<y;m++){const v=u.getX(m);$l.fromBufferAttribute(f,v),j0($l,v,l,r,e,n,this)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=d,y=p;m<y;m++)$l.fromBufferAttribute(f,m),j0($l,m,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function j0(t,e,n,i,r,s,a){const o=Pd.distanceSqToPoint(t);if(o<n){const l=new z;Pd.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Gx extends yn{constructor(e=[],n=xa,i,r,s,a,o,l,u,c){super(e,n,i,r,s,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class aw extends yn{constructor(e,n,i,r,s,a,o,l,u){super(e,n,i,r,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sa extends yn{constructor(e,n,i=Wi,r,s,a,o=un,l=un,u,c=Yr,f=1){if(c!==Yr&&c!==Dr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:f};super(d,r,s,a,o,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Vx extends Sa{constructor(e,n=Wi,i=xa,r,s,a=un,o=un,l,u=Yr){const c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,n,i,r,s,a,o,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Wx extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ri extends jt{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],c=[],f=[];let d=0,p=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(f,2));function m(y,v,h,g,x,M,E,T,_,w,U){const C=M/_,R=E/w,N=M/2,D=E/2,P=T/2,I=_+1,X=w+1;let B=0,V=0;const H=new z;for(let Y=0;Y<X;Y++){const $=Y*R-D;for(let de=0;de<I;de++){const Fe=de*C-N;H[y]=Fe*g,H[v]=$*x,H[h]=P,u.push(H.x,H.y,H.z),H[y]=0,H[v]=0,H[h]=T>0?1:-1,c.push(H.x,H.y,H.z),f.push(de/_),f.push(1-Y/w),B+=1}}for(let Y=0;Y<w;Y++)for(let $=0;$<_;$++){const de=d+$+I*Y,Fe=d+$+I*(Y+1),ne=d+($+1)+I*(Y+1),ve=d+($+1)+I*Y;l.push(de,Fe,ve),l.push(Fe,ne,ve),V+=6}o.addGroup(p,V,U),p+=V,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ll extends jt{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],u=[],c=n/2,f=Math.PI/2*e,d=n,p=2*f+d,m=i*2+s,y=r+1,v=new z,h=new z;for(let g=0;g<=m;g++){let x=0,M=0,E=0,T=0;if(g<=i){const U=g/i,C=U*Math.PI/2;M=-c-e*Math.cos(C),E=e*Math.sin(C),T=-e*Math.cos(C),x=U*f}else if(g<=i+s){const U=(g-i)/s;M=-c+U*n,E=e,T=0,x=f+U*d}else{const U=(g-i-s)/i,C=U*Math.PI/2;M=c+e*Math.sin(C),E=e*Math.cos(C),T=e*Math.sin(C),x=f+d+U*f}const _=Math.max(0,Math.min(1,x/p));let w=0;g===0?w=.5/r:g===m&&(w=-.5/r);for(let U=0;U<=r;U++){const C=U/r,R=C*Math.PI*2,N=Math.sin(R),D=Math.cos(R);h.x=-E*D,h.y=M,h.z=E*N,o.push(h.x,h.y,h.z),v.set(-E*D,T,E*N),v.normalize(),l.push(v.x,v.y,v.z),u.push(C+w,_)}if(g>0){const U=(g-1)*y;for(let C=0;C<r;C++){const R=U+C,N=U+C+1,D=g*y+C,P=g*y+C+1;a.push(R,N,D),a.push(N,P,D)}}}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Jp extends jt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],l=[],u=new z,c=new ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=n;f++,d+=3){const p=i+f/n*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),a.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(a[d]/e+1)/2,c.y=(a[d+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=n;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class gt extends jt{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],f=[],d=[],p=[];let m=0;const y=[],v=i/2;let h=0;g(),a===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(p,2));function g(){const M=new z,E=new z;let T=0;const _=(n-e)/i;for(let w=0;w<=s;w++){const U=[],C=w/s,R=C*(n-e)+e;for(let N=0;N<=r;N++){const D=N/r,P=D*l+o,I=Math.sin(P),X=Math.cos(P);E.x=R*I,E.y=-C*i+v,E.z=R*X,f.push(E.x,E.y,E.z),M.set(I,_,X).normalize(),d.push(M.x,M.y,M.z),p.push(D,1-C),U.push(m++)}y.push(U)}for(let w=0;w<r;w++)for(let U=0;U<s;U++){const C=y[U][w],R=y[U+1][w],N=y[U+1][w+1],D=y[U][w+1];(e>0||U!==0)&&(c.push(C,R,D),T+=3),(n>0||U!==s-1)&&(c.push(R,N,D),T+=3)}u.addGroup(h,T,0),h+=T}function x(M){const E=m,T=new ge,_=new z;let w=0;const U=M===!0?e:n,C=M===!0?1:-1;for(let N=1;N<=r;N++)f.push(0,v*C,0),d.push(0,C,0),p.push(.5,.5),m++;const R=m;for(let N=0;N<=r;N++){const P=N/r*l+o,I=Math.cos(P),X=Math.sin(P);_.x=U*X,_.y=v*C,_.z=U*I,f.push(_.x,_.y,_.z),d.push(0,C,0),T.x=I*.5+.5,T.y=X*.5*C+.5,p.push(T.x,T.y),m++}for(let N=0;N<r;N++){const D=E+N,P=R+N;M===!0?c.push(P,P+1,D):c.push(P+1,P,D),w+=3}u.addGroup(h,w,M===!0?1:2),h+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bc extends gt{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new bc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let a;n?a=n:a=e*i[s-1];let o=0,l=s-1,u;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),u=i[r]-a,u<0)o=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const c=i[r],d=i[r+1]-c,p=(a-c)/d;return(r+p)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new ge:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new z,r=[],s=[],a=[],o=new z,l=new Tt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new z)}s[0]=new z,a[0]=new z;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),d<=u&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(lt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos(lt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Qp extends qi{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new ge){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=u-this.aY;l=d*c-p*f+this.aX,u=d*f+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ow extends Qp{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function jp(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,u){r(a,o,u*(o-s),u*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,u,c,f){let d=(a-s)/u-(o-s)/(u+c)+(o-a)/c,p=(o-a)/c-(l-a)/(c+f)+(l-o)/f;d*=c,p*=c,r(a,o,d,p)},calc:function(s){const a=s*s,o=a*s;return t+e*s+n*a+i*o}}}const eg=new z,tg=new z,Lf=new jp,Nf=new jp,If=new jp;class lw extends qi{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new z){const i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let u,c;this.closed||o>0?u=r[(o-1)%s]:(tg.subVectors(r[0],r[1]).add(r[0]),u=tg);const f=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?c=r[(o+2)%s]:(eg.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=eg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(c),p);y<1e-4&&(y=1),m<1e-4&&(m=y),v<1e-4&&(v=y),Lf.initNonuniformCatmullRom(u.x,f.x,d.x,c.x,m,y,v),Nf.initNonuniformCatmullRom(u.y,f.y,d.y,c.y,m,y,v),If.initNonuniformCatmullRom(u.z,f.z,d.z,c.z,m,y,v)}else this.curveType==="catmullrom"&&(Lf.initCatmullRom(u.x,f.x,d.x,c.x,this.tension),Nf.initCatmullRom(u.y,f.y,d.y,c.y,this.tension),If.initCatmullRom(u.z,f.z,d.z,c.z,this.tension));return i.set(Lf.calc(l),Nf.calc(l),If.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ng(t,e,n,i,r){const s=(i-e)*.5,a=(r-n)*.5,o=t*t,l=t*o;return(2*n-2*i+s+a)*l+(-3*n+3*i-2*s-a)*o+s*t+n}function uw(t,e){const n=1-t;return n*n*e}function cw(t,e){return 2*(1-t)*t*e}function fw(t,e){return t*t*e}function wo(t,e,n,i){return uw(t,e)+cw(t,n)+fw(t,i)}function hw(t,e){const n=1-t;return n*n*n*e}function dw(t,e){const n=1-t;return 3*n*n*t*e}function pw(t,e){return 3*(1-t)*t*t*e}function mw(t,e){return t*t*t*e}function Eo(t,e,n,i,r){return hw(t,e)+dw(t,n)+pw(t,i)+mw(t,r)}class Xx extends qi{constructor(e=new ge,n=new ge,i=new ge,r=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new ge){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Eo(e,r.x,s.x,a.x,o.x),Eo(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gw extends qi{constructor(e=new z,n=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new z){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Eo(e,r.x,s.x,a.x,o.x),Eo(e,r.y,s.y,a.y,o.y),Eo(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yx extends qi{constructor(e=new ge,n=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new ge){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new ge){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vw extends qi{constructor(e=new z,n=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new z){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new z){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qx extends qi{constructor(e=new ge,n=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new ge){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(wo(e,r.x,s.x,a.x),wo(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class em extends qi{constructor(e=new z,n=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new z){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(wo(e,r.x,s.x,a.x),wo(e,r.y,s.y,a.y),wo(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tm extends qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new ge){const i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],u=r[a],c=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return i.set(ng(o,l.x,u.x,c.x,f.x),ng(o,l.y,u.y,c.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new ge().fromArray(r))}return this}}var ic=Object.freeze({__proto__:null,ArcCurve:ow,CatmullRomCurve3:lw,CubicBezierCurve:Xx,CubicBezierCurve3:gw,EllipseCurve:Qp,LineCurve:Yx,LineCurve3:vw,QuadraticBezierCurve:qx,QuadraticBezierCurve3:em,SplineCurve:tm});class _w extends qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(n.push(c),i=c)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new ic[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class ig extends _w{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new Yx(this.currentPoint.clone(),new ge(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new qx(this.currentPoint.clone(),new ge(e,n),new ge(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){const o=new Xx(this.currentPoint.clone(),new ge(e,n),new ge(i,r),new ge(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new tm(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,n+c,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){const u=new Qp(e,n,i,r,s,a,o,l);if(this.curves.length>0){const f=u.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class nm extends ig{constructor(e){super(e),this.uuid=Ca(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new ig().fromJSON(r))}return this}}function xw(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=$x(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,u;if(i&&(s=Ew(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let c=o,f=l;for(let d=n;d<r;d+=n){const p=t[d],m=t[d+1];p<o&&(o=p),m<l&&(l=m),p>c&&(c=p),m>f&&(f=m)}u=Math.max(c-o,f-l),u=u!==0?32767/u:0}return Jo(s,a,n,o,l,u,0),a}function $x(t,e,n,i,r){let s;if(r===Uw(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=rg(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=rg(a/i|0,t[a],t[a+1],s);return s&&wa(s,s.next)&&(jo(s),s=s.next),s}function ws(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(wa(n,n.next)||Ot(n.prev,n,n.next)===0)){if(jo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Jo(t,e,n,i,r,s,a){if(!t)return;!a&&s&&Cw(t,i,r,s);let o=t;for(;t.prev!==t.next;){const l=t.prev,u=t.next;if(s?yw(t,i,r,s):Mw(t)){e.push(l.i,t.i,u.i),jo(t),t=u.next,o=u.next;continue}if(t=u,t===o){a?a===1?(t=Sw(ws(t),e),Jo(t,e,n,i,r,s,2)):a===2&&ww(t,e,n,i,r,s):Jo(ws(t),e,n,i,r,s,1);break}}}function Mw(t){const e=t.prev,n=t,i=t.next;if(Ot(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,u=i.y,c=Math.min(r,s,a),f=Math.min(o,l,u),d=Math.max(r,s,a),p=Math.max(o,l,u);let m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=d&&m.y>=f&&m.y<=p&&lo(r,o,s,l,a,u,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yw(t,e,n,i){const r=t.prev,s=t,a=t.next;if(Ot(r,s,a)>=0)return!1;const o=r.x,l=s.x,u=a.x,c=r.y,f=s.y,d=a.y,p=Math.min(o,l,u),m=Math.min(c,f,d),y=Math.max(o,l,u),v=Math.max(c,f,d),h=Ld(p,m,e,n,i),g=Ld(y,v,e,n,i);let x=t.prevZ,M=t.nextZ;for(;x&&x.z>=h&&M&&M.z<=g;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=v&&x!==r&&x!==a&&lo(o,c,l,f,u,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=y&&M.y>=m&&M.y<=v&&M!==r&&M!==a&&lo(o,c,l,f,u,d,M.x,M.y)&&Ot(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=h;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=v&&x!==r&&x!==a&&lo(o,c,l,f,u,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=g;){if(M.x>=p&&M.x<=y&&M.y>=m&&M.y<=v&&M!==r&&M!==a&&lo(o,c,l,f,u,d,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Sw(t,e){let n=t;do{const i=n.prev,r=n.next.next;!wa(i,r)&&Zx(i,n,n.next,r)&&Qo(i,r)&&Qo(r,i)&&(e.push(i.i,n.i,r.i),jo(n),jo(n.next),n=t=r),n=n.next}while(n!==t);return ws(n)}function ww(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Nw(a,o)){let l=Jx(a,o);a=ws(a,a.next),l=ws(l,l.next),Jo(a,e,n,i,r,s,0),Jo(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function Ew(t,e,n,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,u=$x(t,o,l,i,!1);u===u.next&&(u.steiner=!0),r.push(Lw(u))}r.sort(Tw);for(let s=0;s<r.length;s++)n=Aw(r[s],n);return n}function Tw(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function Aw(t,e){const n=bw(t,e);if(!n)return e;const i=Jx(n,t);return ws(i,i.next),ws(n,n.next)}function bw(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,a;if(wa(t,n))return n;do{if(wa(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const f=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>s&&(s=f,a=n.x<n.next.x?n:n.next,f===i))return a}n=n.next}while(n!==e);if(!a)return null;const o=a,l=a.x,u=a.y;let c=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Kx(r<u?i:s,r,l,u,r<u?s:i,r,n.x,n.y)){const f=Math.abs(r-n.y)/(i-n.x);Qo(n,t)&&(f<c||f===c&&(n.x>a.x||n.x===a.x&&Rw(a,n)))&&(a=n,c=f)}n=n.next}while(n!==o);return a}function Rw(t,e){return Ot(t.prev,t,e.prev)<0&&Ot(e.next,t,t.next)<0}function Cw(t,e,n,i){let r=t;do r.z===0&&(r.z=Ld(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,Pw(r)}function Pw(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let u=0;u<n&&(o++,a=a.nextZ,!!a);u++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function Ld(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Lw(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Kx(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function lo(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&Kx(t,e,n,i,r,s,a,o)}function Nw(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Iw(t,e)&&(Qo(t,e)&&Qo(e,t)&&Dw(t,e)&&(Ot(t.prev,t,e.prev)||Ot(t,e.prev,e))||wa(t,e)&&Ot(t.prev,t,t.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function wa(t,e){return t.x===e.x&&t.y===e.y}function Zx(t,e,n,i){const r=Zl(Ot(t,e,n)),s=Zl(Ot(t,e,i)),a=Zl(Ot(n,i,t)),o=Zl(Ot(n,i,e));return!!(r!==s&&a!==o||r===0&&Kl(t,n,e)||s===0&&Kl(t,i,e)||a===0&&Kl(n,t,i)||o===0&&Kl(n,e,i))}function Kl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Zl(t){return t>0?1:t<0?-1:0}function Iw(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Zx(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Qo(t,e){return Ot(t.prev,t,t.next)<0?Ot(t,e,t.next)>=0&&Ot(t,t.prev,e)>=0:Ot(t,e,t.prev)<0||Ot(t,t.next,e)<0}function Dw(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Jx(t,e){const n=Nd(t.i,t.x,t.y),i=Nd(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function rg(t,e,n,i){const r=Nd(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function jo(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Nd(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uw(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}class Fw{static triangulate(e,n,i=2){return xw(e,n,i)}}class ia{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return ia.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];sg(e),ag(i,e);let a=e.length;n.forEach(sg);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,ag(i,n[l]);const o=Fw.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function sg(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function ag(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Rc extends jt{constructor(e=new nm([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];a(u)}this.setAttribute("position",new vt(r,3)),this.setAttribute("uv",new vt(s,2)),this.computeVertexNormals();function a(o){const l=[],u=n.curveSegments!==void 0?n.curveSegments:12,c=n.steps!==void 0?n.steps:1,f=n.depth!==void 0?n.depth:1;let d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,m=n.bevelSize!==void 0?n.bevelSize:p-.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,v=n.bevelSegments!==void 0?n.bevelSegments:3;const h=n.extrudePath,g=n.UVGenerator!==void 0?n.UVGenerator:Ow;let x,M=!1,E,T,_,w;if(h){x=h.getSpacedPoints(c),M=!0,d=!1;const ce=h.isCatmullRomCurve3?h.closed:!1;E=h.computeFrenetFrames(c,ce),T=new z,_=new z,w=new z}d||(v=0,p=0,m=0,y=0);const U=o.extractPoints(u);let C=U.shape;const R=U.holes;if(!ia.isClockWise(C)){C=C.reverse();for(let ce=0,xe=R.length;ce<xe;ce++){const Se=R[ce];ia.isClockWise(Se)&&(R[ce]=Se.reverse())}}function D(ce){const Se=10000000000000001e-36;let L=ce[0];for(let ye=1;ye<=ce.length;ye++){const Qe=ye%ce.length,Pe=ce[Qe],Re=Pe.x-L.x,Ge=Pe.y-L.y,nt=Re*Re+Ge*Ge,O=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(L.x),Math.abs(L.y)),mt=Se*O*O;if(nt<=mt){ce.splice(Qe,1),ye--;continue}L=Pe}}D(C),R.forEach(D);const P=R.length,I=C;for(let ce=0;ce<P;ce++){const xe=R[ce];C=C.concat(xe)}function X(ce,xe,Se){return xe||yt("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(xe,Se)}const B=C.length;function V(ce,xe,Se){let L,ye,Qe;const Pe=ce.x-xe.x,Re=ce.y-xe.y,Ge=Se.x-ce.x,nt=Se.y-ce.y,O=Pe*Pe+Re*Re,mt=Pe*nt-Re*Ge;if(Math.abs(mt)>Number.EPSILON){const et=Math.sqrt(O),ct=Math.sqrt(Ge*Ge+nt*nt),Z=xe.x-Re/et,Be=xe.y+Pe/et,G=Se.x-nt/ct,J=Se.y+Ge/ct,A=((G-Z)*nt-(J-Be)*Ge)/(Pe*nt-Re*Ge);L=Z+Pe*A-ce.x,ye=Be+Re*A-ce.y;const S=L*L+ye*ye;if(S<=2)return new ge(L,ye);Qe=Math.sqrt(S/2)}else{let et=!1;Pe>Number.EPSILON?Ge>Number.EPSILON&&(et=!0):Pe<-Number.EPSILON?Ge<-Number.EPSILON&&(et=!0):Math.sign(Re)===Math.sign(nt)&&(et=!0),et?(L=-Re,ye=Pe,Qe=Math.sqrt(O)):(L=Pe,ye=Re,Qe=Math.sqrt(O/2))}return new ge(L/Qe,ye/Qe)}const H=[];for(let ce=0,xe=I.length,Se=xe-1,L=ce+1;ce<xe;ce++,Se++,L++)Se===xe&&(Se=0),L===xe&&(L=0),H[ce]=V(I[ce],I[Se],I[L]);const Y=[];let $,de=H.concat();for(let ce=0,xe=P;ce<xe;ce++){const Se=R[ce];$=[];for(let L=0,ye=Se.length,Qe=ye-1,Pe=L+1;L<ye;L++,Qe++,Pe++)Qe===ye&&(Qe=0),Pe===ye&&(Pe=0),$[L]=V(Se[L],Se[Qe],Se[Pe]);Y.push($),de=de.concat($)}let Fe;if(v===0)Fe=ia.triangulateShape(I,R);else{const ce=[],xe=[];for(let Se=0;Se<v;Se++){const L=Se/v,ye=p*Math.cos(L*Math.PI/2),Qe=m*Math.sin(L*Math.PI/2)+y;for(let Pe=0,Re=I.length;Pe<Re;Pe++){const Ge=X(I[Pe],H[Pe],Qe);ie(Ge.x,Ge.y,-ye),L===0&&ce.push(Ge)}for(let Pe=0,Re=P;Pe<Re;Pe++){const Ge=R[Pe];$=Y[Pe];const nt=[];for(let O=0,mt=Ge.length;O<mt;O++){const et=X(Ge[O],$[O],Qe);ie(et.x,et.y,-ye),L===0&&nt.push(et)}L===0&&xe.push(nt)}}Fe=ia.triangulateShape(ce,xe)}const ne=Fe.length,ve=m+y;for(let ce=0;ce<B;ce++){const xe=d?X(C[ce],de[ce],ve):C[ce];M?(_.copy(E.normals[0]).multiplyScalar(xe.x),T.copy(E.binormals[0]).multiplyScalar(xe.y),w.copy(x[0]).add(_).add(T),ie(w.x,w.y,w.z)):ie(xe.x,xe.y,0)}for(let ce=1;ce<=c;ce++)for(let xe=0;xe<B;xe++){const Se=d?X(C[xe],de[xe],ve):C[xe];M?(_.copy(E.normals[ce]).multiplyScalar(Se.x),T.copy(E.binormals[ce]).multiplyScalar(Se.y),w.copy(x[ce]).add(_).add(T),ie(w.x,w.y,w.z)):ie(Se.x,Se.y,f/c*ce)}for(let ce=v-1;ce>=0;ce--){const xe=ce/v,Se=p*Math.cos(xe*Math.PI/2),L=m*Math.sin(xe*Math.PI/2)+y;for(let ye=0,Qe=I.length;ye<Qe;ye++){const Pe=X(I[ye],H[ye],L);ie(Pe.x,Pe.y,f+Se)}for(let ye=0,Qe=R.length;ye<Qe;ye++){const Pe=R[ye];$=Y[ye];for(let Re=0,Ge=Pe.length;Re<Ge;Re++){const nt=X(Pe[Re],$[Re],L);M?ie(nt.x,nt.y+x[c-1].y,x[c-1].x+Se):ie(nt.x,nt.y,f+Se)}}}be(),we();function be(){const ce=r.length/3;if(d){let xe=0,Se=B*xe;for(let L=0;L<ne;L++){const ye=Fe[L];Le(ye[2]+Se,ye[1]+Se,ye[0]+Se)}xe=c+v*2,Se=B*xe;for(let L=0;L<ne;L++){const ye=Fe[L];Le(ye[0]+Se,ye[1]+Se,ye[2]+Se)}}else{for(let xe=0;xe<ne;xe++){const Se=Fe[xe];Le(Se[2],Se[1],Se[0])}for(let xe=0;xe<ne;xe++){const Se=Fe[xe];Le(Se[0]+B*c,Se[1]+B*c,Se[2]+B*c)}}i.addGroup(ce,r.length/3-ce,0)}function we(){const ce=r.length/3;let xe=0;oe(I,xe),xe+=I.length;for(let Se=0,L=R.length;Se<L;Se++){const ye=R[Se];oe(ye,xe),xe+=ye.length}i.addGroup(ce,r.length/3-ce,1)}function oe(ce,xe){let Se=ce.length;for(;--Se>=0;){const L=Se;let ye=Se-1;ye<0&&(ye=ce.length-1);for(let Qe=0,Pe=c+v*2;Qe<Pe;Qe++){const Re=B*Qe,Ge=B*(Qe+1),nt=xe+L+Re,O=xe+ye+Re,mt=xe+ye+Ge,et=xe+L+Ge;Oe(nt,O,mt,et)}}}function ie(ce,xe,Se){l.push(ce),l.push(xe),l.push(Se)}function Le(ce,xe,Se){He(ce),He(xe),He(Se);const L=r.length/3,ye=g.generateTopUV(i,r,L-3,L-2,L-1);De(ye[0]),De(ye[1]),De(ye[2])}function Oe(ce,xe,Se,L){He(ce),He(xe),He(L),He(xe),He(Se),He(L);const ye=r.length/3,Qe=g.generateSideWallUV(i,r,ye-6,ye-3,ye-2,ye-1);De(Qe[0]),De(Qe[1]),De(Qe[3]),De(Qe[1]),De(Qe[2]),De(Qe[3])}function He(ce){r.push(l[ce*3+0]),r.push(l[ce*3+1]),r.push(l[ce*3+2])}function De(ce){s.push(ce.x),s.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return kw(n,i,e)}static fromJSON(e,n){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=n[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ic[r.type]().fromJSON(r)),new Rc(i,e.options)}}const Ow={generateTopUV:function(t,e,n,i,r){const s=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new ge(s,a),new ge(o,l),new ge(u,c)]},generateSideWallUV:function(t,e,n,i,r,s){const a=e[n*3],o=e[n*3+1],l=e[n*3+2],u=e[i*3],c=e[i*3+1],f=e[i*3+2],d=e[r*3],p=e[r*3+1],m=e[r*3+2],y=e[s*3],v=e[s*3+1],h=e[s*3+2];return Math.abs(o-c)<Math.abs(a-u)?[new ge(a,1-l),new ge(u,1-f),new ge(d,1-m),new ge(y,1-h)]:[new ge(o,1-l),new ge(c,1-f),new ge(p,1-m),new ge(v,1-h)]}};function kw(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){const s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}class dr extends jt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=lt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],u=[],c=1/n,f=new z,d=new ge,p=new z,m=new z,y=new z;let v=0,h=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,h=e[g+1].y-e[g].y,p.x=h*1,p.y=-v,p.z=h*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:v=e[g+1].x-e[g].x,h=e[g+1].y-e[g].y,p.x=h*1,p.y=-v,p.z=h*0,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let g=0;g<=n;g++){const x=i+g*c*r,M=Math.sin(x),E=Math.cos(x);for(let T=0;T<=e.length-1;T++){f.x=e[T].x*M,f.y=e[T].y,f.z=e[T].x*E,a.push(f.x,f.y,f.z),d.x=g/n,d.y=T/(e.length-1),o.push(d.x,d.y);const _=l[3*T+0]*M,w=l[3*T+1],U=l[3*T+0]*E;u.push(_,w,U)}}for(let g=0;g<n;g++)for(let x=0;x<e.length-1;x++){const M=x+g*e.length,E=M,T=M+e.length,_=M+e.length+1,w=M+1;s.push(E,T,w),s.push(_,w,T)}this.setIndex(s),this.setAttribute("position",new vt(a,3)),this.setAttribute("uv",new vt(o,2)),this.setAttribute("normal",new vt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dr(e.points,e.segments,e.phiStart,e.phiLength)}}class bi extends jt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),u=o+1,c=l+1,f=e/o,d=n/l,p=[],m=[],y=[],v=[];for(let h=0;h<c;h++){const g=h*d-a;for(let x=0;x<u;x++){const M=x*f-s;m.push(M,-g,0),y.push(0,0,1),v.push(x/o),v.push(1-h/l)}}for(let h=0;h<l;h++)for(let g=0;g<o;g++){const x=g+u*h,M=g+u*(h+1),E=g+1+u*(h+1),T=g+1+u*h;p.push(x,M,T),p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(y,3)),this.setAttribute("uv",new vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ze extends jt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let u=0;const c=[],f=new z,d=new z,p=[],m=[],y=[],v=[];for(let h=0;h<=i;h++){const g=[],x=h/i,M=a+x*o,E=e*Math.cos(M),T=Math.sqrt(e*e-E*E);let _=0;h===0&&a===0?_=.5/n:h===i&&l===Math.PI&&(_=-.5/n);for(let w=0;w<=n;w++){const U=w/n,C=r+U*s;f.x=-T*Math.cos(C),f.y=E,f.z=T*Math.sin(C),m.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),v.push(U+_,1-x),g.push(u++)}c.push(g)}for(let h=0;h<i;h++)for(let g=0;g<n;g++){const x=c[h][g+1],M=c[h][g],E=c[h+1][g],T=c[h+1][g+1];(h!==0||a>0)&&p.push(x,M,T),(h!==i-1||l<Math.PI)&&p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(y,3)),this.setAttribute("uv",new vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ze(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Yi extends jt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],f=[],d=new z,p=new z,m=new z;for(let y=0;y<=i;y++){const v=a+y/i*o;for(let h=0;h<=r;h++){const g=h/r*s;p.x=(e+n*Math.cos(v))*Math.cos(g),p.y=(e+n*Math.cos(v))*Math.sin(g),p.z=n*Math.sin(v),u.push(p.x,p.y,p.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),m.subVectors(p,d).normalize(),c.push(m.x,m.y,m.z),f.push(h/r),f.push(y/i)}}for(let y=1;y<=i;y++)for(let v=1;v<=r;v++){const h=(r+1)*y+v-1,g=(r+1)*(y-1)+v-1,x=(r+1)*(y-1)+v,M=(r+1)*y+v;l.push(h,g,M),l.push(g,x,M)}this.setIndex(l),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class im extends jt{constructor(e=new em(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(n,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new z,l=new z,u=new ge;let c=new z;const f=[],d=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(p,2));function y(){for(let x=0;x<n;x++)v(x);v(s===!1?n:0),g(),h()}function v(x){c=e.getPointAt(x/n,c);const M=a.normals[x],E=a.binormals[x];for(let T=0;T<=r;T++){const _=T/r*Math.PI*2,w=Math.sin(_),U=-Math.cos(_);l.x=U*M.x+w*E.x,l.y=U*M.y+w*E.y,l.z=U*M.z+w*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,f.push(o.x,o.y,o.z)}}function h(){for(let x=1;x<=n;x++)for(let M=1;M<=r;M++){const E=(r+1)*(x-1)+(M-1),T=(r+1)*x+(M-1),_=(r+1)*x+M,w=(r+1)*(x-1)+M;m.push(E,T,w),m.push(T,_,w)}}function g(){for(let x=0;x<=n;x++)for(let M=0;M<=r;M++)u.x=x/n,u.y=M/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new im(new ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ea(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(og(r))r.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(og(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Cn(t){const e={};for(let n=0;n<t.length;n++){const i=Ea(t[n]);for(const r in i)e[r]=i[r]}return e}function og(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Bw(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Qx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const el={clone:Ea,merge:Cn};var zw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zw,this.fragmentShader=Hw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ea(e.uniforms),this.uniformsGroups=Bw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(r.value);break;case"v2":this.uniforms[i].value=new ge().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(r.value);break;case"m3":this.uniforms[i].value=new it().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Tt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class jx extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class st extends mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gw extends mr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Je(16777215),this.specular=new Je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lg extends mr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Je(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Vw extends mr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ww extends mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xw extends mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Cc extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class e1 extends Cc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Df=new Tt,ug=new z,cg=new z;class t1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zo,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;ug.setFromMatrixPosition(e.matrixWorld),n.position.copy(ug),cg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(cg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Df.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Df,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Ko||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),n.multiply(Df)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Jl=new z,Ql=new Pa,Fi=new z;class n1 extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jl,Ql,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jl,Ql,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Jl,Ql,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jl,Ql,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Sr=new z,fg=new ge,hg=new ge;class Jn extends n1{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Cd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(uf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cd*2*Math.atan(Math.tan(uf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,n){return this.getViewBounds(e,fg,hg),n.subVectors(hg,fg)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(uf*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Yw extends t1{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0}}class i1 extends Cc{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Yw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class rm extends n1{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class qw extends t1{constructor(){super(new rm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Id extends Cc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new qw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Bs=-90,zs=1;class Dd extends Zt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Jn(Bs,zs,e,n);r.layers=this.layers,this.add(r);const s=new Jn(Bs,zs,e,n);s.layers=this.layers,this.add(s);const a=new Jn(Bs,zs,e,n);a.layers=this.layers,this.add(a);const o=new Jn(Bs,zs,e,n);o.layers=this.layers,this.add(o);const l=new Jn(Bs,zs,e,n);l.layers=this.layers,this.add(l);const u=new Jn(Bs,zs,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const u of n)this.remove(u);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,c]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(f,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class $w extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Kw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Zw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Zw(){this._document.hidden===!1&&this.reset()}function dg(t,e,n,i){const r=Jw(i);switch(n){case Cx:return t*e;case Gp:return t*e/r.components*r.byteLength;case Vp:return t*e/r.components*r.byteLength;case Ss:return t*e*2/r.components*r.byteLength;case Wp:return t*e*2/r.components*r.byteLength;case Px:return t*e*3/r.components*r.byteLength;case Hi:return t*e*4/r.components*r.byteLength;case Xp:return t*e*4/r.components*r.byteLength;case yu:case Su:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case wu:case Eu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ed:case nd:return Math.max(t,16)*Math.max(e,8)/4;case jh:case td:return Math.max(t,8)*Math.max(e,8)/2;case id:case rd:case ad:case od:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case sd:case Qu:case ld:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ud:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case cd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case fd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case hd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case dd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case pd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case md:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case gd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case vd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case _d:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case xd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Md:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case yd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Sd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case wd:case Ed:case Td:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Ad:case bd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ju:case Rd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Jw(t){switch(t){case jn:case Tx:return{byteLength:1,components:1};case $o:case Ax:case In:return{byteLength:2,components:1};case zp:case Hp:return{byteLength:2,components:4};case Wi:case Bp:case Ci:return{byteLength:4,components:1};case bx:case Rx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Np}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Np);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function r1(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Qw(t){const e=new WeakMap;function n(o,l){const u=o.array,c=o.usage,f=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,c),o.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,u){const c=l.array,f=l.updateRanges;if(t.bindBuffer(u,o),f.length===0)t.bufferSubData(u,0,c);else{f.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<f.length;p++){const m=f[d],y=f[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,f[d]=y)}f.length=d+1;for(let p=0,m=f.length;p<m;p++){const y=f[p];t.bufferSubData(u,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,n(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}var jw=`#ifdef USE_ALPHAHASH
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
#endif`,aE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oE=`#ifdef USE_BATCHING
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
#endif`,aT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
}`,a2=`#define DISTANCE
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
}`,o2=`#define DISTANCE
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
}`,ot={alphahash_fragment:jw,alphahash_pars_fragment:eE,alphamap_fragment:tE,alphamap_pars_fragment:nE,alphatest_fragment:iE,alphatest_pars_fragment:rE,aomap_fragment:sE,aomap_pars_fragment:aE,batching_pars_vertex:oE,batching_vertex:lE,begin_vertex:uE,beginnormal_vertex:cE,bsdfs:fE,iridescence_fragment:hE,bumpmap_pars_fragment:dE,clipping_planes_fragment:pE,clipping_planes_pars_fragment:mE,clipping_planes_pars_vertex:gE,clipping_planes_vertex:vE,color_fragment:_E,color_pars_fragment:xE,color_pars_vertex:ME,color_vertex:yE,common:SE,defaultnormal_vertex:wE,displacementmap_pars_vertex:EE,displacementmap_vertex:TE,emissivemap_fragment:AE,emissivemap_pars_fragment:bE,colorspace_fragment:RE,colorspace_pars_fragment:CE,envmap_fragment:PE,envmap_common_pars_fragment:LE,envmap_pars_fragment:NE,envmap_pars_vertex:IE,envmap_physical_pars_fragment:WE,envmap_vertex:DE,fog_vertex:UE,fog_pars_vertex:FE,fog_fragment:OE,fog_pars_fragment:kE,gradientmap_pars_fragment:BE,lightmap_pars_fragment:zE,lights_lambert_fragment:HE,lights_lambert_pars_fragment:GE,lights_pars_begin:VE,lights_toon_fragment:XE,lights_toon_pars_fragment:YE,lights_phong_fragment:qE,lights_phong_pars_fragment:$E,lights_physical_fragment:KE,lights_physical_pars_fragment:ZE,lights_fragment_begin:JE,lights_fragment_maps:QE,lights_fragment_end:jE,lightprobes_pars_fragment:eT,logdepthbuf_fragment:tT,logdepthbuf_pars_fragment:nT,logdepthbuf_pars_vertex:iT,logdepthbuf_vertex:rT,map_fragment:sT,map_pars_fragment:aT,map_particle_fragment:oT,map_particle_pars_fragment:lT,metalnessmap_fragment:uT,metalnessmap_pars_fragment:cT,morphinstance_vertex:fT,morphcolor_vertex:hT,morphnormal_vertex:dT,morphtarget_pars_vertex:pT,morphtarget_vertex:mT,normal_fragment_begin:gT,normal_fragment_maps:vT,normal_pars_fragment:_T,normal_pars_vertex:xT,normal_vertex:MT,normalmap_pars_fragment:yT,clearcoat_normal_fragment_begin:ST,clearcoat_normal_fragment_maps:wT,clearcoat_pars_fragment:ET,iridescence_pars_fragment:TT,opaque_fragment:AT,packing:bT,premultiplied_alpha_fragment:RT,project_vertex:CT,dithering_fragment:PT,dithering_pars_fragment:LT,roughnessmap_fragment:NT,roughnessmap_pars_fragment:IT,shadowmap_pars_fragment:DT,shadowmap_pars_vertex:UT,shadowmap_vertex:FT,shadowmask_pars_fragment:OT,skinbase_vertex:kT,skinning_pars_vertex:BT,skinning_vertex:zT,skinnormal_vertex:HT,specularmap_fragment:GT,specularmap_pars_fragment:VT,tonemapping_fragment:WT,tonemapping_pars_fragment:XT,transmission_fragment:YT,transmission_pars_fragment:qT,uv_pars_fragment:$T,uv_pars_vertex:KT,uv_vertex:ZT,worldpos_vertex:JT,background_vert:QT,background_frag:jT,backgroundCube_vert:e2,backgroundCube_frag:t2,cube_vert:n2,cube_frag:i2,depth_vert:r2,depth_frag:s2,distance_vert:a2,distance_frag:o2,equirect_vert:l2,equirect_frag:u2,linedashed_vert:c2,linedashed_frag:f2,meshbasic_vert:h2,meshbasic_frag:d2,meshlambert_vert:p2,meshlambert_frag:m2,meshmatcap_vert:g2,meshmatcap_frag:v2,meshnormal_vert:_2,meshnormal_frag:x2,meshphong_vert:M2,meshphong_frag:y2,meshphysical_vert:S2,meshphysical_frag:w2,meshtoon_vert:E2,meshtoon_frag:T2,points_vert:A2,points_frag:b2,shadow_vert:R2,shadow_frag:C2,sprite_vert:P2,sprite_frag:L2},ke={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Bi={basic:{uniforms:Cn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Cn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Cn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Cn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Cn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Je(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Cn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Cn([ke.points,ke.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Cn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Cn([ke.common,ke.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Cn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Cn([ke.sprite,ke.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Cn([ke.common,ke.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Cn([ke.lights,ke.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Bi.physical={uniforms:Cn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const jl={r:0,b:0,g:0},N2=new Tt,s1=new it;s1.set(-1,0,0,0,1,0,0,0,1);function I2(t,e,n,i,r,s){const a=new Je(0);let o=r===!0?0:1,l,u,c=null,f=0,d=null;function p(g){let x=g.isScene===!0?g.background:null;if(x&&x.isTexture){const M=g.backgroundBlurriness>0;x=e.get(x,M)}return x}function m(g){let x=!1;const M=p(g);M===null?v(a,o):M&&M.isColor&&(v(M,1),x=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(g,x){const M=p(x);M&&M.isCubeTexture?(u===void 0&&(u=new je(new ri(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Ea(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(N2.makeRotationFromEuler(x.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(s1),u.material.toneMapped=pt.getTransfer(M.colorSpace)!==wt,(c!==M||f!==M.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,c=M,f=M.version,d=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new je(new bi(2,2),new zn({name:"BackgroundMaterial",uniforms:Ea(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=pt.getTransfer(M.colorSpace)!==wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||f!==M.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,c=M,f=M.version,d=t.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,x){g.getRGB(jl,Qx(t)),n.buffers.color.setClear(jl.r,jl.g,jl.b,x,s)}function h(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,x=1){a.set(g),o=x,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,v(a,o)},render:m,addToRenderList:y,dispose:h}}function D2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(R,N,D,P,I){let X=!1;const B=f(R,P,D,N);s!==B&&(s=B,u(s.object)),X=p(R,P,D,I),X&&m(R,P,D,I),I!==null&&e.update(I,t.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(R,N,D,P),I!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return t.createVertexArray()}function u(R){return t.bindVertexArray(R)}function c(R){return t.deleteVertexArray(R)}function f(R,N,D,P){const I=P.wireframe===!0;let X=i[N.id];X===void 0&&(X={},i[N.id]=X);const B=R.isInstancedMesh===!0?R.id:0;let V=X[B];V===void 0&&(V={},X[B]=V);let H=V[D.id];H===void 0&&(H={},V[D.id]=H);let Y=H[I];return Y===void 0&&(Y=d(l()),H[I]=Y),Y}function d(R){const N=[],D=[],P=[];for(let I=0;I<n;I++)N[I]=0,D[I]=0,P[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:P,object:R,attributes:{},index:null}}function p(R,N,D,P){const I=s.attributes,X=N.attributes;let B=0;const V=D.getAttributes();for(const H in V)if(V[H].location>=0){const $=I[H];let de=X[H];if(de===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(de=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(de=R.instanceColor)),$===void 0||$.attribute!==de||de&&$.data!==de.data)return!0;B++}return s.attributesNum!==B||s.index!==P}function m(R,N,D,P){const I={},X=N.attributes;let B=0;const V=D.getAttributes();for(const H in V)if(V[H].location>=0){let $=X[H];$===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&($=R.instanceColor));const de={};de.attribute=$,$&&$.data&&(de.data=$.data),I[H]=de,B++}s.attributes=I,s.attributesNum=B,s.index=P}function y(){const R=s.newAttributes;for(let N=0,D=R.length;N<D;N++)R[N]=0}function v(R){h(R,0)}function h(R,N){const D=s.newAttributes,P=s.enabledAttributes,I=s.attributeDivisors;D[R]=1,P[R]===0&&(t.enableVertexAttribArray(R),P[R]=1),I[R]!==N&&(t.vertexAttribDivisor(R,N),I[R]=N)}function g(){const R=s.newAttributes,N=s.enabledAttributes;for(let D=0,P=N.length;D<P;D++)N[D]!==R[D]&&(t.disableVertexAttribArray(D),N[D]=0)}function x(R,N,D,P,I,X,B){B===!0?t.vertexAttribIPointer(R,N,D,I,X):t.vertexAttribPointer(R,N,D,P,I,X)}function M(R,N,D,P){y();const I=P.attributes,X=D.getAttributes(),B=N.defaultAttributeValues;for(const V in X){const H=X[V];if(H.location>=0){let Y=I[V];if(Y===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),Y!==void 0){const $=Y.normalized,de=Y.itemSize,Fe=e.get(Y);if(Fe===void 0)continue;const ne=Fe.buffer,ve=Fe.type,be=Fe.bytesPerElement,we=ve===t.INT||ve===t.UNSIGNED_INT||Y.gpuType===Bp;if(Y.isInterleavedBufferAttribute){const oe=Y.data,ie=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Le=Y.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Oe=0;Oe<H.locationSize;Oe++)h(H.location+Oe,oe.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Oe=0;Oe<H.locationSize;Oe++)v(H.location+Oe);t.bindBuffer(t.ARRAY_BUFFER,ne);for(let Oe=0;Oe<H.locationSize;Oe++)x(H.location+Oe,de/H.locationSize,ve,$,ie*be,(Le+de/H.locationSize*Oe)*be,we)}else{if(Y.isInstancedBufferAttribute){for(let oe=0;oe<H.locationSize;oe++)h(H.location+oe,Y.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let oe=0;oe<H.locationSize;oe++)v(H.location+oe);t.bindBuffer(t.ARRAY_BUFFER,ne);for(let oe=0;oe<H.locationSize;oe++)x(H.location+oe,de/H.locationSize,ve,$,de*be,de/H.locationSize*oe*be,we)}}else if(B!==void 0){const $=B[V];if($!==void 0)switch($.length){case 2:t.vertexAttrib2fv(H.location,$);break;case 3:t.vertexAttrib3fv(H.location,$);break;case 4:t.vertexAttrib4fv(H.location,$);break;default:t.vertexAttrib1fv(H.location,$)}}}}g()}function E(){U();for(const R in i){const N=i[R];for(const D in N){const P=N[D];for(const I in P){const X=P[I];for(const B in X)c(X[B].object),delete X[B];delete P[I]}}delete i[R]}}function T(R){if(i[R.id]===void 0)return;const N=i[R.id];for(const D in N){const P=N[D];for(const I in P){const X=P[I];for(const B in X)c(X[B].object),delete X[B];delete P[I]}}delete i[R.id]}function _(R){for(const N in i){const D=i[N];for(const P in D){const I=D[P];if(I[R.id]===void 0)continue;const X=I[R.id];for(const B in X)c(X[B].object),delete X[B];delete I[R.id]}}}function w(R){for(const N in i){const D=i[N],P=R.isInstancedMesh===!0?R.id:0,I=D[P];if(I!==void 0){for(const X in I){const B=I[X];for(const V in B)c(B[V].object),delete B[V];delete I[X]}delete D[P],Object.keys(D).length===0&&delete i[N]}}}function U(){C(),a=!0,s!==r&&(s=r,u(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:v,disableUnusedAttributes:g}}function U2(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function a(l,u,c){c!==0&&(t.drawArraysInstanced(i,l,u,c),n.update(u,i,c))}function o(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let p=0;p<c;p++)d+=u[p];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function F2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Hi&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const w=_===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==jn&&_!==Ci&&!w&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const c=l(u);c!==u&&(tt("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:v,maxAttributes:h,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:M,maxSamples:E,samples:T}}function O2(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new br,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=c(f,d,0)},this.setState=function(f,d,p){const m=f.clippingPlanes,y=f.clipIntersection,v=f.clipShadows,h=t.get(f);if(!r||m===null||m.length===0||s&&!v)s?c(null):u();else{const g=s?0:i,x=g*4;let M=h.clippingState||null;l.value=M,M=c(m,d,x,p);for(let E=0;E!==x;++E)M[E]=n[E];h.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,d,p,m){const y=f!==null?f.length:0;let v=null;if(y!==0){if(v=l.value,m!==!0||v===null){const h=p+y*4,g=d.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<h)&&(v=new Float32Array(h));for(let x=0,M=p;x!==y;++x,M+=4)a.copy(f[x]).applyMatrix4(g,o),a.normal.toArray(v,M),v[M+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}class sm extends Dn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Gx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ri(5,5,5),s=new zn({name:"CubemapFromEquirect",uniforms:Ea(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:ms});s.uniforms.tEquirect.value=n;const a=new je(r,s),o=n.minFilter;return n.minFilter===Ir&&(n.minFilter=Bn),new Dd(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const pg=256,k2=3,B2=20,a1=256,o1=16,z2=3,H2=new z,G2=new Je;class tl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Dd(1,10,null),this._boxMesh=new je(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=H2}=s,l=this._renderer;this._setSize(a);const u=this._allocateTarget(),c=this._getSourceTarget(!0);n>0&&(c.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(G2));const v=new Dd(i,r,c);return v.position.copy(o),v.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,n>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(pg,IS(e))}_fromTexture(e,n){e.mapping===xa||e.mapping===Yo?this._setSize(e.image.length===0?pg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=mg(e,!1,!1),i=Math.log2(e)-k2;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===xa||e.mapping===Yo?(this._cubemapMaterial===null&&(this._cubemapMaterial=vg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=V2(),this._integrationMaterial=W2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/o1);for(let a=0;a<=i;a++){const o=tl.lodToRoughness(a,i);if(a>i-z2)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(a1*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=X2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function mg(t,e,n){return new sm(t,{minFilter:Ir,generateMipmaps:e,type:In,colorSpace:ec,depthBuffer:n})}function ul(t,e,n){return new zn({name:t,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:n,side:Nn,blending:ms,depthTest:!1,depthWrite:!1})}function V2(){return ul("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${a1}u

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
	`)}function W2(){return ul("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:o1}},`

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
	`)}function X2(){return ul("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function gg(){return ul("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vg(){return ul("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Y2(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?a(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===sf||p===af)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const y=new sm(m.height);return y.fromEquirectangularTexture(t,d),e.set(d,y),d.addEventListener("dispose",u),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,m=p===sf||p===af,y=p===xa||p===Yo;if(m||y){let v=n.get(d);const h=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==h)return i===null&&(i=new tl(t)),v=m?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),v.texture;if(v!==void 0)return v.texture;{const g=d.image;return m&&g&&g.height>0||y&&g&&l(g)?(i===null&&(i=new tl(t)),v=m?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),d.addEventListener("dispose",c),v.texture):null}}}return d}function o(d,p){return p===sf?d.mapping=xa:p===af&&(d.mapping=Yo),d}function l(d){let p=0;const m=6;for(let y=0;y<m;y++)d[y]!==void 0&&p++;return p===m}function u(d){const p=d.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=n.get(p);m!==void 0&&(n.delete(p),m.dispose())}function f(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function q2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Tu("WebGLRenderer: "+i+" extension not supported."),r}}}function $2(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);const y=s.get(m);y&&(e.remove(y),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function u(m,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++),y}function c(m){const y=m.attributes;for(const v in y)e.update(y[v],t.ARRAY_BUFFER)}function f(m){const y=m.index,v=m.attributes.position;let h=0;if(v===void 0)return;const g=y!==null?y.array.length:v.array.length/3-1,x=v.count>=65535?Bx:kx,M=new x(Math.ceil(g/3)*6,1),E=M.array;if(y!==null){const _=y.array;h=y.version;for(let w=0,U=0;w<g;w+=3){const C=_[w+0],R=_[w+1],N=_[w+2];E[U++]=C,E[U++]=R,E[U++]=R,E[U++]=N,E[U++]=N,E[U++]=C}}else{h=v.version;for(let _=0,w=0;_<g;_+=3){const U=_+0,C=_+1,R=_+2;E[w++]=U,E[w++]=C,E[w++]=C,E[w++]=R,E[w++]=R,E[w++]=U}}M.version=h;const T=s.get(m);T&&e.remove(T),s.set(m,M)}function d(m){const y=s.get(m);if(y){const v=m.index;v!==null&&y.version<v.version&&f(m)}else f(m);return s.get(m)}function p(){for(const m in r){const y=r[m].deref();y!==void 0&&l(y)}}return{get:u,update:c,getWireframeAttribute:d,dispose:p}}function K2(t,e,n){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){t.drawElements(i,d,s,f*a),n.update(d,i,1)}function u(f,d,p){p!==0&&(t.drawElementsInstanced(i,d,s,f*a,p),n.update(d,i,p))}function c(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,p);let y=0;for(let v=0;v<p;v++)y+=d[v];n.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function Z2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:yt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function J2(t,e,n){const i=new WeakMap,r=new Ft;function s(a,o,l){const u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0;let d=i.get(o);if(d===void 0||d.count!==f){let C=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var p=C;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),y===!0&&(M=2),v===!0&&(M=3);let E=o.attributes.position.count*M,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*T*4*f),w=new Ux(_,E,T,f);w.type=Ci,w.needsUpdate=!0;const U=M*4;for(let R=0;R<f;R++){const N=h[R],D=g[R],P=x[R],I=E*T*4*R;for(let X=0;X<N.count;X++){const B=X*U;m===!0&&(r.fromBufferAttribute(N,X),_[I+B+0]=r.x,_[I+B+1]=r.y,_[I+B+2]=r.z,_[I+B+3]=0),y===!0&&(r.fromBufferAttribute(D,X),_[I+B+4]=r.x,_[I+B+5]=r.y,_[I+B+6]=r.z,_[I+B+7]=0),v===!0&&(r.fromBufferAttribute(P,X),_[I+B+8]=r.x,_[I+B+9]=r.y,_[I+B+10]=r.z,_[I+B+11]=P.itemSize===4?r.w:1)}}d={count:f,texture:w,size:new ge(E,T)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let m=0;for(let v=0;v<u.length;v++)m+=u[v];const y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function Q2(t,e,n,i,r){let s=new WeakMap;function a(u){const c=r.render.frame,f=u.geometry,d=e.get(u,f);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function o(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:a,dispose:o}}const j2={[Ip]:"LINEAR_TONE_MAPPING",[Dp]:"REINHARD_TONE_MAPPING",[Up]:"CINEON_TONE_MAPPING",[Ac]:"ACES_FILMIC_TONE_MAPPING",[Op]:"AGX_TONE_MAPPING",[kp]:"NEUTRAL_TONE_MAPPING",[Fp]:"CUSTOM_TONE_MAPPING"};function eA(t,e,n,i,r,s){const a=new Dn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const c=new jt;c.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new vt([0,2,0,0,2,0],2));const f=new jx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new je(c,f),p=new rm(-1,1,1,-1,0,1);let m=null,y=null,v=!1,h,g=null,x=[],M=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let _=0;_<x.length;_++){const w=x[_];w.setSize&&w.setSize(E,T)}},this.setEffects=function(E){x=E,M=x.length>0&&x[0].isRenderPass===!0;const T=a.width,_=a.height;x.length>0&&o===null&&(o=new Dn(T,_,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(T,_,{type:In,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&x.some(U=>U.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&u===null&&(u=new Sa(T,_),s===!0&&(u.format=Dr,u.type=Ma)),a.dispose(),a.depthTexture=w?u:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let U=0;U<x.length;U++){const C=x[U];C.setSize&&C.setSize(T,_),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(E,T){if(v||E.toneMapping===or&&x.length===0)return!1;if(g=T,T!==null){const _=T.width,w=T.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return M===!1&&E.setRenderTarget(a),h=E.toneMapping,E.toneMapping=or,!0},this.hasRenderPass=function(){return M},this.end=function(E,T){E.toneMapping=h,v=!0;let _=a,w=o;for(let U=0;U<x.length;U++){const C=x[U];C.enabled!==!1&&(C.render(E,w,_,T),C.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(m!==E.outputColorSpace||y!==E.toneMapping){m=E.outputColorSpace,y=E.toneMapping,f.defines={},pt.getTransfer(m)===wt&&(f.defines.SRGB_TRANSFER="");const U=j2[y];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(g),E.render(d,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}const l1=new yn,u1=new Sa(1,1),c1=new Vx(1),f1=new Ux,h1=new HS,d1=new Gx,_g=[],xg=[],Mg=new Float32Array(16),yg=new Float32Array(9),Sg=new Float32Array(4);function Na(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=_g[r];if(s===void 0&&(s=new Float32Array(r),_g[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Jt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Qt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Pc(t,e){let n=xg[e];n===void 0&&(n=new Int32Array(e),xg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function tA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function nA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2fv(this.addr,e),Qt(n,e)}}function iA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Jt(n,e))return;t.uniform3fv(this.addr,e),Qt(n,e)}}function rA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4fv(this.addr,e),Qt(n,e)}}function sA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Qt(n,e)}else{if(Jt(n,i))return;Sg.set(i),t.uniformMatrix2fv(this.addr,!1,Sg),Qt(n,i)}}function aA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Qt(n,e)}else{if(Jt(n,i))return;yg.set(i),t.uniformMatrix3fv(this.addr,!1,yg),Qt(n,i)}}function oA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Qt(n,e)}else{if(Jt(n,i))return;Mg.set(i),t.uniformMatrix4fv(this.addr,!1,Mg),Qt(n,i)}}function lA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function uA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2iv(this.addr,e),Qt(n,e)}}function cA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;t.uniform3iv(this.addr,e),Qt(n,e)}}function fA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4iv(this.addr,e),Qt(n,e)}}function hA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function dA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2uiv(this.addr,e),Qt(n,e)}}function pA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;t.uniform3uiv(this.addr,e),Qt(n,e)}}function mA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4uiv(this.addr,e),Qt(n,e)}}function Lc(t){return t.version===0&&(t.compareFunction=Ix,t.needsUpdate=!0),t}function gA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Lc(u1):s=l1,n.setTexture2D(e||s,r)}function vA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||h1,r)}function _A(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Lc(c1):s=d1,n.setTextureCube(e||s,r)}function xA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||f1,r)}function MA(t){switch(t){case 5126:return tA;case 35664:return nA;case 35665:return iA;case 35666:return rA;case 35674:return sA;case 35675:return aA;case 35676:return oA;case 5124:case 35670:return lA;case 35667:case 35671:return uA;case 35668:case 35672:return cA;case 35669:case 35673:return fA;case 5125:return hA;case 36294:return dA;case 36295:return pA;case 36296:return mA;case 35678:case 36198:case 36298:case 36306:case 35682:return gA;case 35679:case 36299:case 36307:return vA;case 35680:case 36300:case 36308:case 36293:return _A;case 36289:case 36303:case 36311:case 36292:return xA}}function yA(t,e){t.uniform1fv(this.addr,e)}function SA(t,e){const n=Na(e,this.size,2);t.uniform2fv(this.addr,n)}function wA(t,e){const n=Na(e,this.size,3);t.uniform3fv(this.addr,n)}function EA(t,e){const n=Na(e,this.size,4);t.uniform4fv(this.addr,n)}function TA(t,e){const n=Na(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function AA(t,e){const n=Na(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function bA(t,e){const n=Na(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function RA(t,e){t.uniform1iv(this.addr,e)}function CA(t,e){t.uniform2iv(this.addr,e)}function PA(t,e){t.uniform3iv(this.addr,e)}function LA(t,e){t.uniform4iv(this.addr,e)}function NA(t,e){t.uniform1uiv(this.addr,e)}function IA(t,e){t.uniform2uiv(this.addr,e)}function DA(t,e){t.uniform3uiv(this.addr,e)}function UA(t,e){t.uniform4uiv(this.addr,e)}function FA(t,e,n){const i=this.cache,r=e.length,s=Pc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Lc(u1):a=l1;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function OA(t,e,n){const i=this.cache,r=e.length,s=Pc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||h1,s[a])}function kA(t,e,n){const i=this.cache,r=e.length,s=Pc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Lc(c1):a=d1;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function BA(t,e,n){const i=this.cache,r=e.length,s=Pc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||f1,s[a])}function zA(t){switch(t){case 5126:return yA;case 35664:return SA;case 35665:return wA;case 35666:return EA;case 35674:return TA;case 35675:return AA;case 35676:return bA;case 5124:case 35670:return RA;case 35667:case 35671:return CA;case 35668:case 35672:return PA;case 35669:case 35673:return LA;case 5125:return NA;case 36294:return IA;case 36295:return DA;case 36296:return UA;case 35678:case 36198:case 36298:case 36306:case 35682:return FA;case 35679:case 36299:case 36307:return OA;case 35680:case 36300:case 36308:case 36293:return kA;case 36289:case 36303:case 36311:case 36292:return BA}}class HA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=MA(n.type)}}class GA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=zA(n.type)}}class VA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Uf=/(\w+)(\])?(\[|\.)?/g;function wg(t,e){t.seq.push(e),t.map[e.id]=e}function WA(t,e,n){const i=t.name,r=i.length;for(Uf.lastIndex=0;;){const s=Uf.exec(i),a=Uf.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){wg(n,u===void 0?new HA(o,t,e):new GA(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new VA(o),wg(n,f)),n=f}}}class Au{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);WA(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Eg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const XA=37297;let YA=0;function qA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const Tg=new it;function $A(t){pt._getMatrix(Tg,pt.workingColorSpace,t);const e=`mat3( ${Tg.elements.map(n=>n.toFixed(4))} )`;switch(pt.getTransfer(t)){case tc:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ag(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+qA(t.getShaderSource(e),o)}else return s}function KA(t,e){const n=$A(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ZA={[Ip]:"Linear",[Dp]:"Reinhard",[Up]:"Cineon",[Ac]:"ACESFilmic",[Op]:"AgX",[kp]:"Neutral",[Fp]:"Custom"};function JA(t,e){const n=ZA[e];return n===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const eu=new z;function QA(){pt.getLuminanceCoefficients(eu);const t=eu.x.toFixed(4),e=eu.y.toFixed(4),n=eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function eb(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function tb(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function uo(t){return t!==""}function bg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(t){return t.replace(nb,ib)}function ib(t,e){const n=ot[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ud(n)}const rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cg(t){return t.replace(rb,sb)}function sb(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const ab={[Mu]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function ob(t){return ab[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lb={[Yo]:"ENVMAP_MODE_REFRACTION"};function ub(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":lb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cb={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[gS]:"ENVMAP_BLENDING_MIX",[vS]:"ENVMAP_BLENDING_ADD"};function fb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":cb[t.combine]||"ENVMAP_BLENDING_NONE"}function hb(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=ob(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=ub(n),f=fb(n),d=jA(n),p=eb(s),m=r.createProgram();let y,v,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(uo).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(uo).join(`
`),v.length>0&&(v+=`
`)):(y=[Pg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),v=[Pg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==or?"#define TONE_MAPPING":"",n.toneMapping!==or?ot.tonemapping_pars_fragment:"",n.toneMapping!==or?JA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,KA("linearToOutputTexel",n.outputColorSpace),QA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(uo).join(`
`)),a=Ud(a),a=bg(a,n),a=Rg(a,n),o=Ud(o),o=bg(o,n),o=Rg(o,n),a=Cg(a),o=Cg(o),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",n.glslVersion===L0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===L0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=h+y+a,x=h+v+o,M=Eg(r,r.VERTEX_SHADER,g),E=Eg(r,r.FRAGMENT_SHADER,x);r.attachShader(m,M),r.attachShader(m,E),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(C){if(t.debug.checkShaderErrors){const R=r.getProgramInfoLog(m)||"",N=r.getShaderInfoLog(M)||"",D=r.getShaderInfoLog(E)||"",P=R.trim(),I=N.trim(),X=D.trim();let B=!0,V=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(B=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,M,E);else{const H=Ag(r,M,"vertex"),Y=Ag(r,E,"fragment");yt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+H+`
`+Y)}else P!==""?tt("WebGLProgram: Program Info Log:",P):(I===""||X==="")&&(V=!1);V&&(C.diagnostics={runnable:B,programLog:P,vertexShader:{log:I,prefix:y},fragmentShader:{log:X,prefix:v}})}r.deleteShader(M),r.deleteShader(E),_=new Au(r,m),w=tb(r,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let U=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(m,XA)),U},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=YA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}let db=0;class pb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new mb(e),n.set(e,i)),i}}class mb{constructor(e){this.id=db++,this.code=e,this.usedTimes=0}}function gb(t){return t===Ss||t===Qu||t===ju}function vb(t,e,n,i,r,s){const a=new Fx,o=new pb,l=new Set,u=[],c=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,U,C,R,N){const D=C.fog,P=R.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||I,X),V=d[_.type];let H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&tt("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));const Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=Y!==void 0?Y.length:0;let de=0;P.morphAttributes.position!==void 0&&(de=1),P.morphAttributes.normal!==void 0&&(de=2),P.morphAttributes.color!==void 0&&(de=3);let Fe,ne,ve,be;if(V){const Te=Bi[V];Fe=Te.vertexShader,ne=Te.fragmentShader}else{Fe=_.vertexShader,ne=_.fragmentShader;const Te=o.getVertexShaderStage(_),at=o.getFragmentShaderStage(_);o.update(_,Te,at),ve=Te.id,be=at.id}const we=t.getRenderTarget(),oe=t.state.buffers.depth.getReversed(),ie=R.isInstancedMesh===!0,Le=R.isBatchedMesh===!0,Oe=!!_.map,He=!!_.matcap,De=!!B,ce=De&&B.isPMREMTexture===!0,xe=!!_.aoMap,Se=!!_.lightMap,L=!!_.bumpMap&&_.wireframe===!1,ye=!!_.normalMap,Qe=!!_.displacementMap,Pe=!!_.emissiveMap,Re=!!_.metalnessMap,Ge=!!_.roughnessMap,nt=_.anisotropy>0,O=_.clearcoat>0,mt=_.diffuseRoughness>0,et=_.dispersion>0,ct=_.retroreflectivity>0,Z=_.iridescence>0,Be=_.sheen>0,G=_.transmission>0,J=nt&&!!_.anisotropyMap,A=O&&!!_.clearcoatMap,S=O&&!!_.clearcoatNormalMap,q=O&&!!_.clearcoatRoughnessMap,re=mt&&!!_.diffuseRoughnessMap,j=Z&&!!_.iridescenceMap,he=Z&&!!_.iridescenceThicknessMap,me=Be&&!!_.sheenColorMap,se=Be&&!!_.sheenRoughnessMap,ue=!!_.specularMap,_e=!!_.specularColorMap,F=!!_.specularIntensityMap,fe=G&&!!_.transmissionMap,le=G&&!!_.thicknessMap,Ce=!!_.gradientMap,Ae=!!_.alphaMap,k=_.alphaTest>0,te=!!_.alphaHash,pe=!!_.extensions;let K=or;_.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(K=t.toneMapping);const Me=ce?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,We={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:Fe,fragmentShader:ne,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:be,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Le,batchingColor:Le&&R._colorsTexture!==null,instancing:ie,instancingColor:ie&&R.instanceColor!==null,instancingMorph:ie&&R.morphTexture!==null,outputColorSpace:we===null?t.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:He,envMap:De,envMapMode:De&&B.mapping,envMapPMREM:ce,envMapMaxLod:ce?Me.length-1:null,envMapSize:ce?Me[0].width:null,aoMap:xe,lightMap:Se,bumpMap:L,normalMap:ye,displacementMap:Qe,emissiveMap:Pe,normalMapObjectSpace:ye&&_.normalMapType===MS,normalMapTangentSpace:ye&&_.normalMapType===ya,packedNormalMap:ye&&_.normalMapType===ya&&gb(_.normalMap.format),metalnessMap:Re,roughnessMap:Ge,anisotropy:nt,anisotropyMap:J,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:mt,diffuseRoughnessMap:re,dispersion:et,retroreflection:ct,iridescence:Z,iridescenceMap:j,iridescenceThicknessMap:he,sheen:Be,sheenColorMap:me,sheenRoughnessMap:se,specularMap:ue,specularColorMap:_e,specularIntensityMap:F,transmission:G,transmissionMap:fe,thicknessMap:le,gradientMap:Ce,opaque:_.transparent===!1&&_.blending===So&&_.alphaToCoverage===!1,alphaMap:Ae,alphaTest:k,alphaHash:te,combine:_.combine,mapUv:Oe&&p(_.map.channel),aoMapUv:xe&&p(_.aoMap.channel),lightMapUv:Se&&p(_.lightMap.channel),bumpMapUv:L&&p(_.bumpMap.channel),normalMapUv:ye&&p(_.normalMap.channel),displacementMapUv:Qe&&p(_.displacementMap.channel),emissiveMapUv:Pe&&p(_.emissiveMap.channel),metalnessMapUv:Re&&p(_.metalnessMap.channel),roughnessMapUv:Ge&&p(_.roughnessMap.channel),anisotropyMapUv:J&&p(_.anisotropyMap.channel),clearcoatMapUv:A&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(_.sheenRoughnessMap.channel),specularMapUv:ue&&p(_.specularMap.channel),specularColorMapUv:_e&&p(_.specularColorMap.channel),specularIntensityMapUv:F&&p(_.specularIntensityMap.channel),transmissionMapUv:fe&&p(_.transmissionMap.channel),thicknessMapUv:le&&p(_.thicknessMap.channel),alphaMapUv:Ae&&p(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ye||nt),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!P.attributes.uv&&(Oe||Ae),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&ye===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:oe,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:de,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&U.length>0,shadowMapType:t.shadowMap.type,toneMapping:K,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===wt,decodeVideoTextureEmissive:Pe&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Qn,flipSided:_.side===Nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:pe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&_.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function y(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const U in _.defines)w.push(U),w.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(v(w,_),h(w,_),w.push(t.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function v(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function h(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function g(_){const w=d[_.type];let U;if(w){const C=Bi[w];U=el.clone(C.uniforms)}else U=_.uniforms;return U}function x(_,w){let U=c.get(w);return U!==void 0?++U.usedTimes:(U=new hb(t,w,_,r),u.push(U),c.set(w,U)),U}function M(_){if(--_.usedTimes===0){const w=u.indexOf(_);u[w]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:g,acquireProgram:x,releaseProgram:M,releaseShaderCache:E,programs:u,dispose:T}}function _b(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function xb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Lg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ng(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,y,v,h){let g=t[e];return g===void 0?(g={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:v,group:h},t[e]=g):(g.id=d.id,g.object=d,g.geometry=p,g.material=m,g.materialVariant=a(d),g.groupOrder=y,g.renderOrder=d.renderOrder,g.z=v,g.group=h),e++,g}function l(d,p,m,y,v,h,g){g.reversedDepth===!0&&(v=-v);const x=o(d,p,m,y,v,h);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):n.push(x)}function u(d,p,m,y,v,h){const g=o(d,p,m,y,v,h);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):n.unshift(g)}function c(d,p){n.length>1&&n.sort(d||xb),i.length>1&&i.sort(p||Lg),r.length>1&&r.sort(p||Lg)}function f(){for(let d=e,p=t.length;d<p;d++){const m=t[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:f,sort:c}}function Mb(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new Ng,t.set(i,[a])):r>=s.length?(a=new Ng,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function yb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new Je};break;case"SpotLight":n={position:new z,direction:new z,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Je,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":n={color:new Je,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function Sb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let wb=0;function Eb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Tb(t){const e=new yb,n=Sb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new z);const r=new z,s=new Tt,a=new Tt;function o(u){let c=0,f=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,m=0,y=0,v=0,h=0,g=0,x=0,M=0,E=0,T=0,_=0,w=0,U=0,C=0;u.sort(Eb);for(let N=0,D=u.length;N<D;N++){const P=u[N],I=P.color,X=P.intensity,B=P.distance;let V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ss?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=I.r*X,f+=I.g*X,d+=I.b*X;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],X);C++}else if(P.isSunLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,$=n.get(P);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=V;const de=Y.getViewportCount();for(let Fe=0;Fe<de;Fe++)i.sunShadowMatrix[y+Fe]=Y.getMatrix(Fe),i.sunShadowCascade[y+Fe]=Y._cascadeData[Fe];y+=de,m++}i.sun[p]=H,p++}else if(P.isDirectionalLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,$=n.get(P);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,i.directionalShadow[v]=$,i.directionalShadowMap[v]=V,i.directionalShadowMatrix[v]=P.shadow.matrix,E++}i.directional[v]=H,v++}else if(P.isSpotLight){const H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(I).multiplyScalar(X),H.distance=B,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[g]=H;const Y=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,Y.updateMatrices(P),P.castShadow&&U++),i.spotLightMatrix[g]=Y.matrix,P.castShadow){const $=n.get(P);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,i.spotShadow[g]=$,i.spotShadowMap[g]=V,_++}g++}else if(P.isRectAreaLight){const H=e.get(P);H.color.copy(I).multiplyScalar(X),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[x]=H,x++}else if(P.isPointLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const Y=P.shadow,$=n.get(P);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,$.shadowCameraNear=Y.camera.near,$.shadowCameraFar=Y.camera.far,i.pointShadow[h]=$,i.pointShadowMap[h]=V,i.pointShadowMatrix[h]=P.shadow.matrix,T++}i.point[h]=H,h++}else if(P.isHemisphereLight){const H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(X),H.groundColor.copy(P.groundColor).multiplyScalar(X),i.hemi[M]=H,M++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=d;const R=i.hash;(R.sunLength!==p||R.directionalLength!==v||R.pointLength!==h||R.spotLength!==g||R.rectAreaLength!==x||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==T||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=v,i.spot.length=g,i.rectArea.length=x,i.point.length=h,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-U,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=C,R.sunLength=p,R.directionalLength=v,R.pointLength=h,R.spotLength=g,R.rectAreaLength=x,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=T,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=C,i.version=wb++)}function l(u,c){let f=0,d=0,p=0,m=0,y=0,v=0;const h=c.matrixWorldInverse;for(let g=0,x=u.length;g<x;g++){const M=u[g];if(M.isSunLight){const E=i.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(h),f++}else if(M.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),d++}else if(M.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),m++}else if(M.isRectAreaLight){const E=i.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),a.identity(),s.copy(M.matrixWorld),s.premultiply(h),a.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),p++}else if(M.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(h),v++}}}return{setup:o,setupView:l,state:i}}function Ig(t){const e=new Tb(t),n=[],i=[],r=[];function s(f){c.camera=f,n.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):n.push(f)}function o(f){i.push(f)}function l(){e.setup(n),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function u(f){e.setupView(n,f)}const c={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function Ab(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Ig(t),e.set(r,[o])):s>=a.length?(o=new Ig(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const bb=`void main() {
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
}`,Cb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Pb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Dg=new Tt,Za=new z,Ff=new z;function Lb(t,e,n){let i=new Zo;const r=new ge,s=new ge,a=new Ft,o=new Ww,l=new Xw,u={},c=n.maxTextureSize,f={[Xr]:Nn,[Nn]:Xr,[Qn]:Qn},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:bb,fragmentShader:Rb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new jt;m.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new je(m,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mu;let h=this.type;this.render=function(T,_,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===yx&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mu);const U=t.getRenderTarget(),C=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),N=t.state;N.setBlending(ms),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=h!==this.type;D&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(I=>I.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,I=T.length;P<I;P++){const X=T[P],B=X.shadow;if(B===void 0){tt("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const V=B.getFrameExtents();r.multiply(V),s.copy(B.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/V.x),r.x=s.x*V.x,B.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/V.y),r.y=s.y*V.y,B.mapSize.y=s.y));const H=t.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===oo){if(X.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Dn(r.x,r.y,{format:Ss,type:In,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Sa(r.x,r.y,Ci),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Yr,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=un,B.map.depthTexture.magFilter=un}else X.isPointLight?(B.map=new sm(r.x),B.map.depthTexture=new Vx(r.x,Wi)):(B.map=new Dn(r.x,r.y),B.map.depthTexture=new Sa(r.x,r.y,Wi)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Yr,this.type===Mu?(B.map.depthTexture.compareFunction=H?Nx:Lx,B.map.depthTexture.minFilter=Bn,B.map.depthTexture.magFilter=Bn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=un,B.map.depthTexture.magFilter=un);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const Y=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,w);const $=B.camera.layers.mask&4294967294?B.camera.layers:w.layers;for(let de=0;de<Y;de++){const Fe=B.getCamera(de);if(X.isPointLight){const ne=B.camera,ve=B.matrix,be=X.distance||ne.far;be!==ne.far&&(ne.far=be,ne.updateProjectionMatrix()),Za.setFromMatrixPosition(X.matrixWorld),ne.position.copy(Za),Ff.copy(ne.position),Ff.add(Cb[de]),ne.up.copy(Pb[de]),ne.lookAt(Ff),ne.updateMatrixWorld(),ve.makeTranslation(-Za.x,-Za.y,-Za.z),Dg.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Dg,ne.coordinateSystem,ne.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)t.setRenderTarget(B.map,de),t.clear();else{de===0&&(t.setRenderTarget(B.map),t.clear());const ne=B.getViewport(de);a.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),N.viewport(a)}i=B.getFrustum(de),M(_,w,Fe,X,$,this.type)}B.isPointLightShadow!==!0&&this.type===oo&&g(B,w),B.needsUpdate=!1}h=this.type,v.needsUpdate=!1,t.setRenderTarget(U,C,R)};function g(T,_){const w=e.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Dn(r.x,r.y,{format:Ss,type:In}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(_,null,w,d,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(_,null,w,p,y,null)}function x(T,_,w,U){let C=null;const R=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)C=R;else if(C=w.isPointLight===!0?l:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const N=C.uuid,D=_.uuid;let P=u[N];P===void 0&&(P={},u[N]=P);let I=P[D];I===void 0&&(I=C.clone(),P[D]=I,_.addEventListener("dispose",E)),C=I}if(C.visible=_.visible,C.wireframe=_.wireframe,U===oo?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:f[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const N=t.properties.get(C);N.light=w}return C}function M(T,_,w,U,C,R){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===oo)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const P=e.update(T),I=T.material;if(Array.isArray(I)){const X=P.groups;for(let B=0,V=X.length;B<V;B++){const H=X[B],Y=I[H.materialIndex];if(Y&&Y.visible){const $=x(T,Y,U,R);T.onBeforeShadow(t,T,_,w,P,$,H),t.renderBufferDirect(w,null,P,$,T,H),T.onAfterShadow(t,T,_,w,P,$,H)}}}else if(I.visible){const X=x(T,I,U,R);T.onBeforeShadow(t,T,_,w,P,X,null),t.renderBufferDirect(w,null,P,X,T,null),T.onAfterShadow(t,T,_,w,P,X,null)}}const D=T.children;for(let P=0,I=D.length;P<I;P++)M(D[P],_,w,U,C,R)}function E(T){T.target.removeEventListener("dispose",E);for(const w in u){const U=u[w],C=T.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function Nb(t,e){function n(){let F=!1;const fe=new Ft;let le=null;const Ce=new Ft(0,0,0,0);return{setMask:function(Ae){le!==Ae&&!F&&(t.colorMask(Ae,Ae,Ae,Ae),le=Ae)},setLocked:function(Ae){F=Ae},setClear:function(Ae,k,te,pe,K){K===!0&&(Ae*=pe,k*=pe,te*=pe),fe.set(Ae,k,te,pe),Ce.equals(fe)===!1&&(t.clearColor(Ae,k,te,pe),Ce.copy(fe))},reset:function(){F=!1,le=null,Ce.set(-1,0,0,0)}}}function i(){let F=!1,fe=!1,le=null,Ce=null,Ae=null;return{setReversed:function(k){if(fe!==k){const te=e.get("EXT_clip_control");k?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),fe=k;const pe=Ae;Ae=null,this.setClear(pe)}},getReversed:function(){return fe},setTest:function(k){k?oe(t.DEPTH_TEST):ie(t.DEPTH_TEST)},setMask:function(k){le!==k&&!F&&(t.depthMask(k),le=k)},setFunc:function(k){if(fe&&(k=LS[k]),Ce!==k){switch(k){case Xh:t.depthFunc(t.NEVER);break;case Yh:t.depthFunc(t.ALWAYS);break;case qh:t.depthFunc(t.LESS);break;case Xo:t.depthFunc(t.LEQUAL);break;case $h:t.depthFunc(t.EQUAL);break;case Kh:t.depthFunc(t.GEQUAL);break;case Zh:t.depthFunc(t.GREATER);break;case Jh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ce=k}},setLocked:function(k){F=k},setClear:function(k){Ae!==k&&(Ae=k,fe&&(k=1-k),t.clearDepth(k))},reset:function(){F=!1,le=null,Ce=null,Ae=null,fe=!1}}}function r(){let F=!1,fe=null,le=null,Ce=null,Ae=null,k=null,te=null,pe=null,K=null;return{setTest:function(Me){F||(Me?oe(t.STENCIL_TEST):ie(t.STENCIL_TEST))},setMask:function(Me){fe!==Me&&!F&&(t.stencilMask(Me),fe=Me)},setFunc:function(Me,We,Te){(le!==Me||Ce!==We||Ae!==Te)&&(t.stencilFunc(Me,We,Te),le=Me,Ce=We,Ae=Te)},setOp:function(Me,We,Te){(k!==Me||te!==We||pe!==Te)&&(t.stencilOp(Me,We,Te),k=Me,te=We,pe=Te)},setLocked:function(Me){F=Me},setClear:function(Me){K!==Me&&(t.clearStencil(Me),K=Me)},reset:function(){F=!1,fe=null,le=null,Ce=null,Ae=null,k=null,te=null,pe=null,K=null}}}const s=new n,a=new i,o=new r;let l={};const u=new WeakMap;let c={},f={},d={},p=new WeakMap,m=[],y=null,v=!1,h=null,g=null,x=null,M=null,E=null,T=null,_=null,w=new Je(0,0,0),U=0,C=!1,R=null,N=null,D=null,P=null,I=null;const X=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,V=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=V>=2);let Y=null,$={};const de=t.getParameter(t.SCISSOR_BOX),Fe=t.getParameter(t.VIEWPORT),ne=new Ft().fromArray(de),ve=new Ft().fromArray(Fe);function be(F,fe,le,Ce){const Ae=new Uint8Array(4),k=t.createTexture();t.bindTexture(F,k),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let te=0;te<le;te++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(fe,0,t.RGBA,1,1,Ce,0,t.RGBA,t.UNSIGNED_BYTE,Ae):t.texImage2D(fe+te,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ae);return k}const we={};we[t.TEXTURE_2D]=be(t.TEXTURE_2D,t.TEXTURE_2D,1),we[t.TEXTURE_CUBE_MAP]=be(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[t.TEXTURE_2D_ARRAY]=be(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),we[t.TEXTURE_3D]=be(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(t.DEPTH_TEST),a.setFunc(Xo),L(!1),ye(R0),oe(t.CULL_FACE),xe(ms);function oe(F){c[F]!==!0&&(t.enable(F),c[F]=!0)}function ie(F){c[F]!==!1&&(t.disable(F),c[F]=!1)}function Le(F,fe){return d[F]!==fe?(t.bindFramebuffer(F,fe),d[F]=fe,F===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=fe),F===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=fe),!0):!1}function Oe(F,fe){let le=m,Ce=!1;if(F){le=p.get(fe),le===void 0&&(le=[],p.set(fe,le));const Ae=F.textures;if(le.length!==Ae.length||le[0]!==t.COLOR_ATTACHMENT0){for(let k=0,te=Ae.length;k<te;k++)le[k]=t.COLOR_ATTACHMENT0+k;le.length=Ae.length,Ce=!0}}else le[0]!==t.BACK&&(le[0]=t.BACK,Ce=!0);Ce&&t.drawBuffers(le)}function He(F){return y!==F?(t.useProgram(F),y=F,!0):!1}const De={[Gs]:t.FUNC_ADD,[jy]:t.FUNC_SUBTRACT,[eS]:t.FUNC_REVERSE_SUBTRACT};De[tS]=t.MIN,De[nS]=t.MAX;const ce={[iS]:t.ZERO,[rS]:t.ONE,[sS]:t.SRC_COLOR,[Sx]:t.SRC_ALPHA,[fS]:t.SRC_ALPHA_SATURATE,[uS]:t.DST_COLOR,[oS]:t.DST_ALPHA,[aS]:t.ONE_MINUS_SRC_COLOR,[wx]:t.ONE_MINUS_SRC_ALPHA,[cS]:t.ONE_MINUS_DST_COLOR,[lS]:t.ONE_MINUS_DST_ALPHA,[hS]:t.CONSTANT_COLOR,[dS]:t.ONE_MINUS_CONSTANT_COLOR,[pS]:t.CONSTANT_ALPHA,[mS]:t.ONE_MINUS_CONSTANT_ALPHA};function xe(F,fe,le,Ce,Ae,k,te,pe,K,Me){if(F===ms){v===!0&&(ie(t.BLEND),v=!1);return}if(v===!1&&(oe(t.BLEND),v=!0),F!==Qy){if(F!==h||Me!==C){if((g!==Gs||E!==Gs)&&(t.blendEquation(t.FUNC_ADD),g=Gs,E=Gs),Me)switch(F){case So:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Wh:t.blendFunc(t.ONE,t.ONE);break;case C0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case P0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:yt("WebGLState: Invalid blending: ",F);break}else switch(F){case So:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Wh:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case C0:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case P0:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",F);break}x=null,M=null,T=null,_=null,w.set(0,0,0),U=0,h=F,C=Me}return}Ae=Ae||fe,k=k||le,te=te||Ce,(fe!==g||Ae!==E)&&(t.blendEquationSeparate(De[fe],De[Ae]),g=fe,E=Ae),(le!==x||Ce!==M||k!==T||te!==_)&&(t.blendFuncSeparate(ce[le],ce[Ce],ce[k],ce[te]),x=le,M=Ce,T=k,_=te),(pe.equals(w)===!1||K!==U)&&(t.blendColor(pe.r,pe.g,pe.b,K),w.copy(pe),U=K),h=F,C=!1}function Se(F,fe){F.side===Qn?ie(t.CULL_FACE):oe(t.CULL_FACE);let le=F.side===Nn;fe&&(le=!le),L(le),F.blending===So&&F.transparent===!1?xe(ms):xe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const Ce=F.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Pe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?oe(t.SAMPLE_ALPHA_TO_COVERAGE):ie(t.SAMPLE_ALPHA_TO_COVERAGE)}function L(F){R!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),R=F)}function ye(F){F!==Zy?(oe(t.CULL_FACE),F!==N&&(F===R0?t.cullFace(t.BACK):F===Jy?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ie(t.CULL_FACE),N=F}function Qe(F){F!==D&&(B&&t.lineWidth(F),D=F)}function Pe(F,fe,le){F?(oe(t.POLYGON_OFFSET_FILL),(P!==fe||I!==le)&&(P=fe,I=le,a.getReversed()&&(fe=-fe,le=-le),t.polygonOffset(fe,le))):ie(t.POLYGON_OFFSET_FILL)}function Re(F){F?oe(t.SCISSOR_TEST):ie(t.SCISSOR_TEST)}function Ge(F){F===void 0&&(F=t.TEXTURE0+X-1),Y!==F&&(t.activeTexture(F),Y=F)}function nt(F,fe,le){le===void 0&&(Y===null?le=t.TEXTURE0+X-1:le=Y);let Ce=$[le];Ce===void 0&&(Ce={type:void 0,texture:void 0},$[le]=Ce),(Ce.type!==F||Ce.texture!==fe)&&(Y!==le&&(t.activeTexture(le),Y=le),t.bindTexture(F,fe||we[F]),Ce.type=F,Ce.texture=fe)}function O(){const F=$[Y];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function mt(){try{t.compressedTexImage2D(...arguments)}catch(F){yt("WebGLState:",F)}}function et(){try{t.compressedTexImage3D(...arguments)}catch(F){yt("WebGLState:",F)}}function ct(){try{t.texSubImage2D(...arguments)}catch(F){yt("WebGLState:",F)}}function Z(){try{t.texSubImage3D(...arguments)}catch(F){yt("WebGLState:",F)}}function Be(){try{t.compressedTexSubImage2D(...arguments)}catch(F){yt("WebGLState:",F)}}function G(){try{t.compressedTexSubImage3D(...arguments)}catch(F){yt("WebGLState:",F)}}function J(){try{t.texStorage2D(...arguments)}catch(F){yt("WebGLState:",F)}}function A(){try{t.texStorage3D(...arguments)}catch(F){yt("WebGLState:",F)}}function S(){try{t.texImage2D(...arguments)}catch(F){yt("WebGLState:",F)}}function q(){try{t.texImage3D(...arguments)}catch(F){yt("WebGLState:",F)}}function re(F){return f[F]!==void 0?f[F]:t.getParameter(F)}function j(F,fe){f[F]!==fe&&(t.pixelStorei(F,fe),f[F]=fe)}function he(F){ne.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),ne.copy(F))}function me(F){ve.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),ve.copy(F))}function se(F,fe){let le=u.get(fe);le===void 0&&(le=new WeakMap,u.set(fe,le));let Ce=le.get(F);Ce===void 0&&(Ce=t.getUniformBlockIndex(fe,F.name),t.uniformBlockBinding(fe,Ce,Ce),le.set(F,Ce))}function ue(F,fe,le){const Ae=u.get(fe).get(F);l[Ae]!==le&&(t.bindBufferBase(t.UNIFORM_BUFFER,Ae,le),l[Ae]=le)}function _e(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},f={},Y=null,$={},d={},l={},p=new WeakMap,m=[],y=null,v=!1,h=null,g=null,x=null,M=null,E=null,T=null,_=null,w=new Je(0,0,0),U=0,C=!1,R=null,N=null,D=null,P=null,I=null,ne.set(0,0,t.canvas.width,t.canvas.height),ve.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:oe,disable:ie,bindFramebuffer:Le,drawBuffers:Oe,useProgram:He,setBlending:xe,setMaterial:Se,setFlipSided:L,setCullFace:ye,setLineWidth:Qe,setPolygonOffset:Pe,setScissorTest:Re,activeTexture:Ge,bindTexture:nt,unbindTexture:O,compressedTexImage2D:mt,compressedTexImage3D:et,texImage2D:S,texImage3D:q,pixelStorei:j,getParameter:re,updateUBOMapping:se,uniformBlockBinding:ue,texStorage2D:J,texStorage3D:A,texSubImage2D:ct,texSubImage3D:Z,compressedTexSubImage2D:Be,compressedTexSubImage3D:G,scissor:he,viewport:me,reset:_e}}function Ib(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ge,c=new WeakMap,f=new Set;let d;const p=new WeakMap,m=new Set,y=new FinalizationRegistry(A=>m.delete(A));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(A,S){return v?new OffscreenCanvas(A,S):nc("canvas")}function g(A,S,q){let re=1;const j=J(A);if((j.width>q||j.height>q)&&(re=q/Math.max(j.width,j.height)),re<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const he=Math.floor(re*j.width),me=Math.floor(re*j.height);d===void 0&&(d=h(he,me));const se=S?h(he,me):d;return se.width=he,se.height=me,se.getContext("2d").drawImage(A,0,0,he,me),tt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+he+"x"+me+")."),se}else return"data"in A&&tt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function x(A){return A.generateMipmaps}function M(A){t.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?t.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function T(A,S,q,re,j,he=!1){if(A!==null){if(t[A]!==void 0)return t[A];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let me;re&&(me=e.get("EXT_texture_norm16"),me||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=S;if(S===t.RED&&(q===t.FLOAT&&(se=t.R32F),q===t.HALF_FLOAT&&(se=t.R16F),q===t.UNSIGNED_BYTE&&(se=t.R8),q===t.UNSIGNED_SHORT&&me&&(se=me.R16_EXT),q===t.SHORT&&me&&(se=me.R16_SNORM_EXT)),S===t.RED_INTEGER&&(q===t.UNSIGNED_BYTE&&(se=t.R8UI),q===t.UNSIGNED_SHORT&&(se=t.R16UI),q===t.UNSIGNED_INT&&(se=t.R32UI),q===t.BYTE&&(se=t.R8I),q===t.SHORT&&(se=t.R16I),q===t.INT&&(se=t.R32I)),S===t.RG&&(q===t.FLOAT&&(se=t.RG32F),q===t.HALF_FLOAT&&(se=t.RG16F),q===t.UNSIGNED_BYTE&&(se=t.RG8),q===t.UNSIGNED_SHORT&&me&&(se=me.RG16_EXT),q===t.SHORT&&me&&(se=me.RG16_SNORM_EXT)),S===t.RG_INTEGER&&(q===t.UNSIGNED_BYTE&&(se=t.RG8UI),q===t.UNSIGNED_SHORT&&(se=t.RG16UI),q===t.UNSIGNED_INT&&(se=t.RG32UI),q===t.BYTE&&(se=t.RG8I),q===t.SHORT&&(se=t.RG16I),q===t.INT&&(se=t.RG32I)),S===t.RGB_INTEGER&&(q===t.UNSIGNED_BYTE&&(se=t.RGB8UI),q===t.UNSIGNED_SHORT&&(se=t.RGB16UI),q===t.UNSIGNED_INT&&(se=t.RGB32UI),q===t.BYTE&&(se=t.RGB8I),q===t.SHORT&&(se=t.RGB16I),q===t.INT&&(se=t.RGB32I)),S===t.RGBA_INTEGER&&(q===t.UNSIGNED_BYTE&&(se=t.RGBA8UI),q===t.UNSIGNED_SHORT&&(se=t.RGBA16UI),q===t.UNSIGNED_INT&&(se=t.RGBA32UI),q===t.BYTE&&(se=t.RGBA8I),q===t.SHORT&&(se=t.RGBA16I),q===t.INT&&(se=t.RGBA32I)),S===t.RGB&&(q===t.UNSIGNED_SHORT&&me&&(se=me.RGB16_EXT),q===t.SHORT&&me&&(se=me.RGB16_SNORM_EXT),q===t.UNSIGNED_INT_5_9_9_9_REV&&(se=t.RGB9_E5),q===t.UNSIGNED_INT_10F_11F_11F_REV&&(se=t.R11F_G11F_B10F)),S===t.RGBA){const ue=he?tc:pt.getTransfer(j);q===t.FLOAT&&(se=t.RGBA32F),q===t.HALF_FLOAT&&(se=t.RGBA16F),q===t.UNSIGNED_BYTE&&(se=ue===wt?t.SRGB8_ALPHA8:t.RGBA8),q===t.UNSIGNED_SHORT&&me&&(se=me.RGBA16_EXT),q===t.SHORT&&me&&(se=me.RGBA16_SNORM_EXT),q===t.UNSIGNED_SHORT_4_4_4_4&&(se=t.RGBA4),q===t.UNSIGNED_SHORT_5_5_5_1&&(se=t.RGB5_A1)}return(se===t.R16F||se===t.R32F||se===t.RG16F||se===t.RG32F||se===t.RGBA16F||se===t.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(A,S){let q;return A?S===null||S===Wi||S===Ma?q=t.DEPTH24_STENCIL8:S===Ci?q=t.DEPTH32F_STENCIL8:S===$o&&(q=t.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wi||S===Ma?q=t.DEPTH_COMPONENT24:S===Ci?q=t.DEPTH_COMPONENT32F:S===$o&&(q=t.DEPTH_COMPONENT16),q}function w(A,S){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==un&&A.minFilter!==Bn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function U(A){const S=new WeakRef(A);i.get(A).__ref=S,m.add(S),y.register(A,S,S)}function C(A){const S=i.get(A).__ref;S!==void 0&&(m.delete(S),y.unregister(S))}function R(A){D(A.target)}function N(A){P(A.target)}function D(A){A.removeEventListener("dispose",R),C(A),X(A),A.isVideoTexture&&c.delete(A),A.isHTMLTexture&&f.delete(A)}function P(A){A.removeEventListener("dispose",N),C(A),V(A)}function I(){for(const A of m){const S=A.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):D(S))}m.clear(),f.clear()}function X(A){const S=i.get(A);if(S.__webglInit===void 0)return;const q=A.source,re=p.get(q);if(re){const j=re[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(A),Object.keys(re).length===0&&p.delete(q)}i.remove(A)}function B(A){const S=i.get(A);t.deleteTexture(S.__webglTexture);const q=A.source,re=p.get(q);delete re[S.__cacheKey],a.memory.textures--}function V(A){const S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();const q=A.depthTexture;if(q&&q.renderTarget===A&&D(q),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let he=0;he<S.__webglFramebuffer[j].length;he++)t.deleteFramebuffer(S.__webglFramebuffer[j][he]);else t.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)t.deleteFramebuffer(S.__webglFramebuffer[j]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&t.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&t.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const re=A.textures;for(let j=0,he=re.length;j<he;j++){const me=i.get(re[j]);me.__webglTexture&&(t.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(re[j])}i.remove(A)}let H=0;function Y(){H=0}function $(){return H}function de(A){H=A}function Fe(){const A=H;return A>=r.maxTextures&&tt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,A}function ne(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function ve(A,S){const q=i.get(A);if(A.isVideoTexture&&Be(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&q.__version!==A.version){const re=A.image;if(re===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(q,A,S);return}}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,q.__webglTexture,t.TEXTURE0+S)}function be(A,S){const q=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){Se(q,A,S);return}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,q.__webglTexture,t.TEXTURE0+S)}function we(A,S){const q=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){Se(q,A,S);return}n.bindTexture(t.TEXTURE_3D,q.__webglTexture,t.TEXTURE0+S)}function oe(A,S){const q=i.get(A);if(A.version>0&&q.__version!==A.version){L(q,A,S);return}n.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture,t.TEXTURE0+S)}const ie={[qo]:t.REPEAT,[sr]:t.CLAMP_TO_EDGE,[Qh]:t.MIRRORED_REPEAT},Le={[un]:t.NEAREST,[_S]:t.NEAREST_MIPMAP_NEAREST,[Rl]:t.NEAREST_MIPMAP_LINEAR,[Bn]:t.LINEAR,[of]:t.LINEAR_MIPMAP_NEAREST,[Ir]:t.LINEAR_MIPMAP_LINEAR},Oe={[SS]:t.NEVER,[Ix]:t.ALWAYS,[wS]:t.LESS,[Lx]:t.LEQUAL,[ES]:t.EQUAL,[Nx]:t.GEQUAL,[TS]:t.GREATER,[AS]:t.NOTEQUAL};function He(A,S){if(S.type===Ci&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Bn||S.magFilter===of||S.magFilter===Rl||S.magFilter===Ir||S.minFilter===Bn||S.minFilter===of||S.minFilter===Rl||S.minFilter===Ir)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(A,t.TEXTURE_WRAP_S,ie[S.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,ie[S.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,ie[S.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,Le[S.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,Le[S.minFilter]),S.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,Oe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===un||S.minFilter!==Rl&&S.minFilter!==Ir||S.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function De(A,S){let q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",R),U(S));const re=S.source;let j=p.get(re);j===void 0&&(j={},p.set(re,j));const he=ne(S);if(he!==A.__cacheKey){j[he]===void 0&&(j[he]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,q=!0),j[he].usedTimes++;const me=j[A.__cacheKey];me!==void 0&&(j[A.__cacheKey].usedTimes--,me.usedTimes===0&&B(S)),A.__cacheKey=he,A.__webglTexture=j[he].texture}return q}function ce(A,S,q){return Math.floor(Math.floor(A/q)/S)}function xe(A,S,q,re){const he=A.updateRanges;if(he.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,q,re,S.data);else{he.sort((F,fe)=>F.start-fe.start);let me=0;for(let F=1;F<he.length;F++){const fe=he[me],le=he[F],Ce=fe.start+fe.count,Ae=ce(le.start,S.width,4),k=ce(fe.start,S.width,4);le.start<=Ce+1&&Ae===k&&ce(le.start+le.count-1,S.width,4)===Ae?fe.count=Math.max(fe.count,le.start+le.count-fe.start):(++me,he[me]=le)}he.length=me+1;const se=n.getParameter(t.UNPACK_ROW_LENGTH),ue=n.getParameter(t.UNPACK_SKIP_PIXELS),_e=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let F=0,fe=he.length;F<fe;F++){const le=he[F],Ce=Math.floor(le.start/4),Ae=Math.ceil(le.count/4),k=Ce%S.width,te=Math.floor(Ce/S.width),pe=Ae,K=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,k),n.pixelStorei(t.UNPACK_SKIP_ROWS,te),n.texSubImage2D(t.TEXTURE_2D,0,k,te,pe,K,q,re,S.data)}A.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,se),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ue),n.pixelStorei(t.UNPACK_SKIP_ROWS,_e)}}function Se(A,S,q){let re=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(re=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(re=t.TEXTURE_3D);const j=De(A,S),he=S.source;n.bindTexture(re,A.__webglTexture,t.TEXTURE0+q);const me=i.get(he);if(he.version!==me.__version||j===!0){if(n.activeTexture(t.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const K=pt.getPrimaries(pt.workingColorSpace),Me=S.colorSpace===Pr?null:pt.getPrimaries(S.colorSpace),We=S.colorSpace===Pr||K===Me?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}n.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment);let ue=g(S.image,!1,r.maxTextureSize);ue=G(S,ue);const _e=s.convert(S.format,S.colorSpace),F=s.convert(S.type);let fe=T(S.internalFormat,_e,F,S.normalized,S.colorSpace,S.isVideoTexture);He(re,S);let le;const Ce=S.mipmaps,Ae=S.isVideoTexture!==!0,k=me.__version===void 0||j===!0,te=he.dataReady,pe=w(S,ue);if(S.isDepthTexture)fe=_(S.format===Dr,S.type),k&&(Ae?n.texStorage2D(t.TEXTURE_2D,1,fe,ue.width,ue.height):n.texImage2D(t.TEXTURE_2D,0,fe,ue.width,ue.height,0,_e,F,null));else if(S.isDataTexture)if(Ce.length>0){Ae&&k&&n.texStorage2D(t.TEXTURE_2D,pe,fe,Ce[0].width,Ce[0].height);for(let K=0,Me=Ce.length;K<Me;K++)le=Ce[K],Ae?te&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,le.width,le.height,_e,F,le.data):n.texImage2D(t.TEXTURE_2D,K,fe,le.width,le.height,0,_e,F,le.data);S.generateMipmaps=!1}else Ae?(k&&n.texStorage2D(t.TEXTURE_2D,pe,fe,ue.width,ue.height),te&&xe(S,ue,_e,F)):n.texImage2D(t.TEXTURE_2D,0,fe,ue.width,ue.height,0,_e,F,ue.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ae&&k&&n.texStorage3D(t.TEXTURE_2D_ARRAY,pe,fe,Ce[0].width,Ce[0].height,ue.depth);for(let K=0,Me=Ce.length;K<Me;K++)if(le=Ce[K],S.format!==Hi)if(_e!==null)if(Ae){if(te)if(S.layerUpdates.size>0){const We=dg(le.width,le.height,S.format,S.type);for(const Te of S.layerUpdates){const at=le.data.subarray(Te*We/le.data.BYTES_PER_ELEMENT,(Te+1)*We/le.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,Te,le.width,le.height,1,_e,at)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,0,le.width,le.height,ue.depth,_e,le.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,K,fe,le.width,le.height,ue.depth,0,le.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?te&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,0,le.width,le.height,ue.depth,_e,F,le.data):n.texImage3D(t.TEXTURE_2D_ARRAY,K,fe,le.width,le.height,ue.depth,0,_e,F,le.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ae&&k&&n.texStorage2D(t.TEXTURE_2D,pe,fe,Ce[0].width,Ce[0].height);for(let K=0,Me=Ce.length;K<Me;K++)le=Ce[K],S.format!==Hi?_e!==null?Ae?te&&n.compressedTexSubImage2D(t.TEXTURE_2D,K,0,0,le.width,le.height,_e,le.data):n.compressedTexImage2D(t.TEXTURE_2D,K,fe,le.width,le.height,0,le.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?te&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,le.width,le.height,_e,F,le.data):n.texImage2D(t.TEXTURE_2D,K,fe,le.width,le.height,0,_e,F,le.data)}else if(S.isDataArrayTexture)if(Ae){if(k&&n.texStorage3D(t.TEXTURE_2D_ARRAY,pe,fe,ue.width,ue.height,ue.depth),te)if(S.layerUpdates.size>0){const K=dg(ue.width,ue.height,S.format,S.type);for(const Me of S.layerUpdates){const We=ue.data.subarray(Me*K/ue.data.BYTES_PER_ELEMENT,(Me+1)*K/ue.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Me,ue.width,ue.height,1,_e,F,We)}S.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,_e,F,ue.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,fe,ue.width,ue.height,ue.depth,0,_e,F,ue.data);else if(S.isData3DTexture)Ae?(k&&n.texStorage3D(t.TEXTURE_3D,pe,fe,ue.width,ue.height,ue.depth),te&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,_e,F,ue.data)):n.texImage3D(t.TEXTURE_3D,0,fe,ue.width,ue.height,ue.depth,0,_e,F,ue.data);else if(S.isFramebufferTexture){if(k)if(Ae)n.texStorage2D(t.TEXTURE_2D,pe,fe,ue.width,ue.height);else{let K=ue.width,Me=ue.height;for(let We=0;We<pe;We++)n.texImage2D(t.TEXTURE_2D,We,fe,K,Me,0,_e,F,null),K>>=1,Me>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in t){const K=t.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),ue.parentNode!==K){K.appendChild(ue),f.add(S),K.onpaint=Me=>{const We=Me.changedElements;for(const Te of f)We.includes(Te.image)&&(Te.needsUpdate=!0)},K.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ue);else{const We=t.RGBA,Te=t.RGBA,at=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,We,Te,at,ue)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Ae&&k){const K=J(Ce[0]);n.texStorage2D(t.TEXTURE_2D,pe,fe,K.width,K.height)}for(let K=0,Me=Ce.length;K<Me;K++)le=Ce[K],Ae?te&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,_e,F,le):n.texImage2D(t.TEXTURE_2D,K,fe,_e,F,le);S.generateMipmaps=!1}else if(Ae){if(k){const K=J(ue);n.texStorage2D(t.TEXTURE_2D,pe,fe,K.width,K.height)}te&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e,F,ue)}else n.texImage2D(t.TEXTURE_2D,0,fe,_e,F,ue);x(S)&&S.mipmapsAutoUpdate===!0&&M(re),me.__version=he.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function L(A,S,q){if(S.image.length!==6)return;const re=De(A,S),j=S.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+q);const he=i.get(j);if(j.version!==he.__version||re===!0){n.activeTexture(t.TEXTURE0+q);const me=pt.getPrimaries(pt.workingColorSpace),se=S.colorSpace===Pr?null:pt.getPrimaries(S.colorSpace),ue=S.colorSpace===Pr||me===se?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const _e=S.isCompressedTexture||S.image[0].isCompressedTexture,F=S.image[0]&&S.image[0].isDataTexture,fe=[];for(let Te=0;Te<6;Te++)!_e&&!F?fe[Te]=g(S.image[Te],!0,r.maxCubemapSize):fe[Te]=F?S.image[Te].image:S.image[Te],fe[Te]=G(S,fe[Te]);const le=fe[0],Ce=s.convert(S.format,S.colorSpace),Ae=s.convert(S.type);let k=T(S.internalFormat,Ce,Ae,S.normalized,S.colorSpace);const te=S.isVideoTexture!==!0,pe=he.__version===void 0||re===!0,K=j.dataReady;let Me=w(S,le);He(t.TEXTURE_CUBE_MAP,S);let We;if(S.isDepthTexture){if(k=_(S.format===Dr,S.type),pe)if(te)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,k,le.width,le.height);else for(let Te=0;Te<6;Te++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,k,le.width,le.height,0,Ce,Ae,null)}else if(_e){te&&pe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Me,k,le.width,le.height);for(let Te=0;Te<6;Te++){We=fe[Te].mipmaps;for(let at=0;at<We.length;at++){const bt=We[at];S.format!==Hi?Ce!==null?te?K&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,0,0,bt.width,bt.height,Ce,bt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,k,bt.width,bt.height,0,bt.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,0,0,bt.width,bt.height,Ce,Ae,bt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at,k,bt.width,bt.height,0,Ce,Ae,bt.data)}}}else{if(We=S.mipmaps,te&&pe){We.length>0&&Me++;const Te=J(fe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Me,k,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(F){te?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,fe[Te].width,fe[Te].height,Ce,Ae,fe[Te].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,k,fe[Te].width,fe[Te].height,0,Ce,Ae,fe[Te].data);for(let at=0;at<We.length;at++){const Nt=We[at].image[Te].image;te?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,0,0,Nt.width,Nt.height,Ce,Ae,Nt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,k,Nt.width,Nt.height,0,Ce,Ae,Nt.data)}}else{te?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,Ce,Ae,fe[Te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,k,Ce,Ae,fe[Te]);for(let at=0;at<We.length;at++){const bt=We[at];te?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,0,0,Ce,Ae,bt.image[Te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,at+1,k,Ce,Ae,bt.image[Te])}}}x(S)&&S.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),he.__version=j.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ye(A,S,q,re,j,he){const me=s.convert(q.format,q.colorSpace),se=s.convert(q.type),ue=T(q.internalFormat,me,se,q.normalized,q.colorSpace),_e=i.get(S),F=i.get(q);if(F.__renderTarget=S,!_e.__hasExternalTextures){const fe=Math.max(1,S.width>>he),le=Math.max(1,S.height>>he);j===t.TEXTURE_3D||j===t.TEXTURE_2D_ARRAY?n.texImage3D(j,he,ue,fe,le,S.depth,0,me,se,null):n.texImage2D(j,he,ue,fe,le,0,me,se,null)}n.bindFramebuffer(t.FRAMEBUFFER,A),Z(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,j,F.__webglTexture,0,ct(S)):(j===t.TEXTURE_2D||j>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,re,j,F.__webglTexture,he),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Qe(A,S,q){if(t.bindRenderbuffer(t.RENDERBUFFER,A),S.depthBuffer){const re=S.depthTexture,j=re&&re.isDepthTexture?re.type:null,he=_(S.stencilBuffer,j),me=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Z(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ct(S),he,S.width,S.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,ct(S),he,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,he,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,me,t.RENDERBUFFER,A)}else{const re=S.textures;for(let j=0;j<re.length;j++){const he=re[j],me=s.convert(he.format,he.colorSpace),se=s.convert(he.type),ue=T(he.internalFormat,me,se,he.normalized,he.colorSpace);Z(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ct(S),ue,S.width,S.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,ct(S),ue,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,ue,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Pe(A,S,q){const re=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=i.get(S.depthTexture);j.__renderTarget=S;const he=re?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||he.width!==S.width||he.height!==S.height)&&(he.width=S.width,he.height=S.height,S.depthTexture.needsUpdate=!0),re?oe(S.depthTexture,0):ve(S.depthTexture,0);const me=j.__webglTexture,se=ct(S),ue=re?t.TEXTURE_CUBE_MAP_POSITIVE_X+q:t.TEXTURE_2D,_e=S.depthTexture.format===Dr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(S.depthTexture.format===Yr)Z(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,ue,me,0,se):t.framebufferTexture2D(t.FRAMEBUFFER,_e,ue,me,0);else if(S.depthTexture.format===Dr)Z(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,ue,me,0,se):t.framebufferTexture2D(t.FRAMEBUFFER,_e,ue,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(A){const S=i.get(A),q=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const re=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),re){const j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",j)};re.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=re}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let re=0;re<6;re++)Pe(S.__webglFramebuffer[re],A,re);else A.texture.mipmaps.length>0?Pe(S.__webglFramebuffer[0],A,0):Pe(S.__webglFramebuffer,A,0);else if(q){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=t.createRenderbuffer(),Qe(S.__webglDepthbuffer[re],A,!1);else{const j=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer[re];t.bindRenderbuffer(t.RENDERBUFFER,he),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,he)}}else if(A.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),Qe(S.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,he),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,he)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ge(A,S,q){const re=i.get(A);S!==void 0&&ye(re.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),q!==void 0&&Re(A)}function nt(A){const S=A.texture,q=i.get(A),re=i.get(S);A.addEventListener("dispose",N),U(A);const j=A.textures,he=A.isWebGLCubeRenderTarget===!0,me=j.length>1;if(me||(re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture()),re.__version=S.version,a.memory.textures++),he){q.__webglFramebuffer=[];for(let se=0;se<6;se++)if(S.mipmaps.length>0){q.__webglFramebuffer[se]=[];for(let ue=0;ue<S.mipmaps.length;ue++)q.__webglFramebuffer[se][ue]=t.createFramebuffer()}else q.__webglFramebuffer[se]=t.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let se=0;se<S.mipmaps.length;se++)q.__webglFramebuffer[se]=t.createFramebuffer()}else q.__webglFramebuffer=t.createFramebuffer();if(me)for(let se=0,ue=j.length;se<ue;se++){const _e=i.get(j[se]);_e.__webglTexture===void 0&&(_e.__webglTexture=t.createTexture(),a.memory.textures++)}if(A.samples>0&&Z(A)===!1){q.__webglMultisampledFramebuffer=t.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let se=0;se<j.length;se++){const ue=j[se];q.__webglColorRenderbuffer[se]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,q.__webglColorRenderbuffer[se]);const _e=s.convert(ue.format,ue.colorSpace),F=s.convert(ue.type),fe=T(ue.internalFormat,_e,F,ue.normalized,ue.colorSpace,A.isXRRenderTarget===!0),le=ct(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,le,fe,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+se,t.RENDERBUFFER,q.__webglColorRenderbuffer[se])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(q.__webglDepthRenderbuffer=t.createRenderbuffer(),Qe(q.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(he){n.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),He(t.TEXTURE_CUBE_MAP,S);for(let se=0;se<6;se++)if(S.mipmaps.length>0)for(let ue=0;ue<S.mipmaps.length;ue++)ye(q.__webglFramebuffer[se][ue],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,ue);else ye(q.__webglFramebuffer[se],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);x(S)?M(t.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}else if(me){for(let se=0,ue=j.length;se<ue;se++){const _e=j[se],F=i.get(_e);let fe=t.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(fe=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(fe,F.__webglTexture),He(fe,_e),ye(q.__webglFramebuffer,A,_e,t.COLOR_ATTACHMENT0+se,fe,0),x(_e)&&M(fe)}n.unbindTexture()}else{let se=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(se=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,re.__webglTexture),He(se,S),S.mipmaps.length>0)for(let ue=0;ue<S.mipmaps.length;ue++)ye(q.__webglFramebuffer[ue],A,S,t.COLOR_ATTACHMENT0,se,ue);else ye(q.__webglFramebuffer,A,S,t.COLOR_ATTACHMENT0,se,0);x(S)?M(se):S.mipmaps.length>0&&t.texParameteri(se,t.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}A.depthBuffer&&Re(A)}function O(A){const S=A.textures;for(let q=0,re=S.length;q<re;q++){const j=S[q];if(x(j)&&j.mipmapsAutoUpdate===!0){const he=E(A),me=i.get(j).__webglTexture;n.bindTexture(he,me),M(he),n.unbindTexture()}}}const mt=[];function et(A){if(A.samples>0){if(Z(A)===!1){const S=A.textures,q=A.width,re=A.height;let j=t.COLOR_BUFFER_BIT;const he=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=i.get(A),se=S.length>1;if(se)for(let _e=0;_e<S.length;_e++)n.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let _e=0;_e<S.length;_e++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=t.STENCIL_BUFFER_BIT)),se){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,me.__webglColorRenderbuffer[_e]);const F=i.get(S[_e]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,F,0)}t.blitFramebuffer(0,0,q,re,0,0,q,re,j,t.NEAREST),l===!0&&(mt.length=0,mt.push(t.COLOR_ATTACHMENT0+_e),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&mt.push(he),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,mt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),se)for(let _e=0;_e<S.length;_e++){n.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,me.__webglColorRenderbuffer[_e]);const F=i.get(S[_e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,F,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const S=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function ct(A){return Math.min(r.maxSamples,A.samples)}function Z(A){const S=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Be(A){const S=a.render.frame;c.get(A)!==S&&(c.set(A,S),A.update())}function G(A,S){const q=A.colorSpace,re=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||q!==ec&&q!==Pr&&(pt.getTransfer(q)===wt?(re!==Hi||j!==jn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",q)),S}function J(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=Fe,this.resetTextureUnits=Y,this.getTextureUnits=$,this.setTextureUnits=de,this.setTexture2D=ve,this.setTexture2DArray=be,this.setTexture3D=we,this.setTextureCube=oe,this.rebindTextures=Ge,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Z,this.dispose=I}function Db(t,e){function n(i,r=Pr){let s;const a=pt.getTransfer(r);if(i===jn)return t.UNSIGNED_BYTE;if(i===zp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Hp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===bx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Rx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tx)return t.BYTE;if(i===Ax)return t.SHORT;if(i===$o)return t.UNSIGNED_SHORT;if(i===Bp)return t.INT;if(i===Wi)return t.UNSIGNED_INT;if(i===Ci)return t.FLOAT;if(i===In)return t.HALF_FLOAT;if(i===Cx)return t.ALPHA;if(i===Px)return t.RGB;if(i===Hi)return t.RGBA;if(i===Yr)return t.DEPTH_COMPONENT;if(i===Dr)return t.DEPTH_STENCIL;if(i===Gp)return t.RED;if(i===Vp)return t.RED_INTEGER;if(i===Ss)return t.RG;if(i===Wp)return t.RG_INTEGER;if(i===Xp)return t.RGBA_INTEGER;if(i===yu||i===Su||i===wu||i===Eu)if(a===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===yu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Su)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Eu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===yu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Su)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Eu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jh||i===ed||i===td||i===nd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===jh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ed)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===td)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===id||i===rd||i===sd||i===ad||i===od||i===Qu||i===ld)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===id||i===rd)return a===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===sd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ad)return s.COMPRESSED_R11_EAC;if(i===od)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Qu)return s.COMPRESSED_RG11_EAC;if(i===ld)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ud||i===cd||i===fd||i===hd||i===dd||i===pd||i===md||i===gd||i===vd||i===_d||i===xd||i===Md||i===yd||i===Sd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ud)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===md)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_d)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Md)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wd||i===Ed||i===Td)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===wd)return a===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ed)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Td)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ad||i===bd||i===ju||i===Rd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ad)return s.COMPRESSED_RED_RGTC1_EXT;if(i===bd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ju)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ma?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Ub=`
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

}`;class Ob{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Wx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new zn({vertexShader:Ub,fragmentShader:Fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new je(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kb extends As{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,c=null,f=null,d=null,p=null,m=null;const y=typeof XRWebGLBinding<"u",v=new Ob,h={},g=n.getContextAttributes();let x=null,M=null;const E=[],T=[],_=new ge;let w=null,U=null;const C=new Jn;C.viewport=new Ft;const R=new Jn;R.viewport=new Ft;const N=[C,R],D=new $w;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ve=E[ne];return ve===void 0&&(ve=new gf,E[ne]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ne){let ve=E[ne];return ve===void 0&&(ve=new gf,E[ne]=ve),ve.getGripSpace()},this.getHand=function(ne){let ve=E[ne];return ve===void 0&&(ve=new gf,E[ne]=ve),ve.getHandSpace()};function X(ne){const ve=T.indexOf(ne.inputSource);if(ve===-1)return;const be=E[ve];be!==void 0&&(be.update(ne.inputSource,ne.frame,u||a),be.dispatchEvent({type:ne.type,data:ne.inputSource}))}function B(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",V);for(let ne=0;ne<E.length;ne++){const ve=T[ne];ve!==null&&(T[ne]=null,E[ne].disconnect(ve))}P=null,I=null,v.reset();for(const ne in h)delete h[ne];if(e.setRenderTarget(x),p=null,d=null,f=null,r=null,M=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),U!==null){const ne=U.camera;ne.fov=U.fov,ne.zoom=U.zoom,ne.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ne){u=ne},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",B),r.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,we=null,oe=null;g.depth&&(oe=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,be=g.stencil?Dr:Yr,we=g.stencil?Ma:Wi);const ie={colorFormat:n.RGBA8,depthFormat:oe,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(ie),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Dn(d.textureWidth,d.textureHeight,{format:Hi,type:jn,depthTexture:new Sa(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const be={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,be),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Dn(p.framebufferWidth,p.framebufferHeight,{format:Hi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),Fe.setContext(r),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(ne){for(let ve=0;ve<ne.removed.length;ve++){const be=ne.removed[ve],we=T.indexOf(be);we>=0&&(T[we]=null,E[we].disconnect(be))}for(let ve=0;ve<ne.added.length;ve++){const be=ne.added[ve];let we=T.indexOf(be);if(we===-1){for(let ie=0;ie<E.length;ie++)if(ie>=T.length){T.push(be),we=ie;break}else if(T[ie]===null){T[ie]=be,we=ie;break}if(we===-1)break}const oe=E[we];oe&&oe.connect(be)}}function H(ne,ve){ve===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ve.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let ve=ne.near,be=ne.far;v.texture!==null&&(v.depthNear>0&&(ve=v.depthNear),v.depthFar>0&&(be=v.depthFar)),D.near=R.near=C.near=ve,D.far=R.far=C.far=be,(P!==D.near||I!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,I=D.far),D.layers.mask=ne.layers.mask|6,C.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;const we=ne.parent,oe=D.cameras;H(D,we);for(let ie=0;ie<oe.length;ie++)H(oe[ie],we);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&ne.isPerspectiveCamera&&(U={camera:ne,fov:ne.fov,zoom:ne.zoom}),Y(ne,D,we)};function Y(ne,ve,be){be===null?ne.matrix.copy(ve.matrixWorld):(ne.matrix.copy(be.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ve.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ve.projectionMatrix),ne.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Cd*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ne){l=ne,d!==null&&(d.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(ne){return h[ne]};let $=null;function de(ne,ve){if(c=ve.getViewerPose(u||a),m=ve,c!==null){const be=c.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let we=!1;be.length!==D.cameras.length&&(D.cameras.length=0,we=!0);for(let Oe=0;Oe<be.length;Oe++){const He=be[Oe];let De=null;if(p!==null)De=p.getViewport(He);else{const xe=f.getViewSubImage(d,He);De=xe.viewport,Oe===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let ce=N[Oe];ce===void 0&&(ce=new Jn,ce.layers.enable(Oe),ce.viewport=new Ft,N[Oe]=ce),ce.matrix.fromArray(He.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(He.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(De.x,De.y,De.width,De.height),Oe===0&&(D.matrix.copy(ce.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),we===!0&&D.cameras.push(ce)}const oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=i.getBinding();const Oe=f.getDepthInformation(be[0]);Oe&&Oe.isValid&&Oe.texture&&v.init(Oe,r.renderState)}if(oe&&oe.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let Oe=0;Oe<be.length;Oe++){const He=be[Oe].camera;if(He){let De=h[He];De||(De=new Wx,h[He]=De);const ce=f.getCameraImage(He);De.sourceTexture=ce}}}}for(let be=0;be<E.length;be++){const we=T[be],oe=E[be];we!==null&&oe!==void 0&&oe.update(we,ve,u||a)}$&&$(ne,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),m=null}const Fe=new r1;Fe.setAnimationLoop(de),this.setAnimationLoop=function(ne){$=ne},this.dispose=function(){}}}const Bb=new Tt,p1=new it;p1.set(-1,0,0,0,1,0,0,0,1);function zb(t,e){function n(v,h){v.matrixAutoUpdate===!0&&v.updateMatrix(),h.value.copy(v.matrix)}function i(v,h){h.color.getRGB(v.fogColor.value,Qx(t)),h.isFog?(v.fogNear.value=h.near,v.fogFar.value=h.far):h.isFogExp2&&(v.fogDensity.value=h.density)}function r(v,h,g,x,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(v,h):h.isMeshLambertMaterial?(s(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(v,h),f(v,h)):h.isMeshPhongMaterial?(s(v,h),c(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(v,h),d(v,h),h.isMeshPhysicalMaterial&&p(v,h,M)):h.isMeshMatcapMaterial?(s(v,h),m(v,h)):h.isMeshDepthMaterial?s(v,h):h.isMeshDistanceMaterial?(s(v,h),y(v,h)):h.isMeshNormalMaterial?s(v,h):h.isLineBasicMaterial?(a(v,h),h.isLineDashedMaterial&&o(v,h)):h.isPointsMaterial?l(v,h,g,x):h.isSpriteMaterial?u(v,h):h.isShadowMaterial?(v.color.value.copy(h.color),v.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(v,h){v.opacity.value=h.opacity,h.color&&v.diffuse.value.copy(h.color),h.emissive&&v.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(v.map.value=h.map,n(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,n(h.alphaMap,v.alphaMapTransform)),h.bumpMap&&(v.bumpMap.value=h.bumpMap,n(h.bumpMap,v.bumpMapTransform),v.bumpScale.value=h.bumpScale,h.side===Nn&&(v.bumpScale.value*=-1)),h.normalMap&&(v.normalMap.value=h.normalMap,n(h.normalMap,v.normalMapTransform),v.normalScale.value.copy(h.normalScale),h.side===Nn&&v.normalScale.value.negate()),h.displacementMap&&(v.displacementMap.value=h.displacementMap,n(h.displacementMap,v.displacementMapTransform),v.displacementScale.value=h.displacementScale,v.displacementBias.value=h.displacementBias),h.emissiveMap&&(v.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,v.emissiveMapTransform)),h.specularMap&&(v.specularMap.value=h.specularMap,n(h.specularMap,v.specularMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest);const g=e.get(h),x=g.envMap,M=g.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(p1),v.reflectivity.value=h.reflectivity,v.ior.value=h.ior,v.refractionRatio.value=h.refractionRatio),h.lightMap&&(v.lightMap.value=h.lightMap,v.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,v.lightMapTransform)),h.aoMap&&(v.aoMap.value=h.aoMap,v.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,v.aoMapTransform))}function a(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,h.map&&(v.map.value=h.map,n(h.map,v.mapTransform))}function o(v,h){v.dashSize.value=h.dashSize,v.totalSize.value=h.dashSize+h.gapSize,v.scale.value=h.scale}function l(v,h,g,x){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.size.value=h.size*g,v.scale.value=x*.5,h.map&&(v.map.value=h.map,n(h.map,v.uvTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,n(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function u(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.rotation.value=h.rotation,h.map&&(v.map.value=h.map,n(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,n(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function c(v,h){v.specular.value.copy(h.specular),v.shininess.value=Math.max(h.shininess,1e-4)}function f(v,h){h.gradientMap&&(v.gradientMap.value=h.gradientMap)}function d(v,h){v.metalness.value=h.metalness,h.metalnessMap&&(v.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,v.metalnessMapTransform)),v.roughness.value=h.roughness,h.roughnessMap&&(v.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,v.roughnessMapTransform)),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)}function p(v,h,g){v.ior.value=h.ior,h.diffuseRoughness>0&&(v.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),h.sheen>0&&(v.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),v.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(v.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,v.sheenColorMapTransform)),h.sheenRoughnessMap&&(v.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,v.sheenRoughnessMapTransform))),h.clearcoat>0&&(v.clearcoat.value=h.clearcoat,v.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(v.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,v.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(v.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Nn&&v.clearcoatNormalScale.value.negate())),h.dispersion>0&&(v.dispersion.value=h.dispersion),h.retroreflectivity>0&&(v.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(v.iridescence.value=h.iridescence,v.iridescenceIOR.value=h.iridescenceIOR,v.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(v.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,v.iridescenceMapTransform)),h.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),h.transmission>0&&(v.transmission.value=h.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),h.transmissionMap&&(v.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,v.transmissionMapTransform)),v.thickness.value=h.thickness,h.thicknessMap&&(v.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=h.attenuationDistance,v.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(v.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(v.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=h.specularIntensity,v.specularColor.value.copy(h.specularColor),h.specularColorMap&&(v.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,v.specularColorMapTransform)),h.specularIntensityMap&&(v.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,h){h.matcap&&(v.matcap.value=h.matcap)}function y(v,h){const g=e.get(h).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Hb(t,e,n,i){let r={},s={};function a(g,x){const M=x.program;i.uniformBlockBinding(g,M,r[g.id])}function o(g,x){let M=r[g.id];M===void 0&&(m(g),M=l(g),r[g.id]=M,g.addEventListener("dispose",v));const E=x.program;i.updateUBOMapping(g,E);const T=e.render.frame;s[g.id]!==T&&(u(g),s[g.id]=T)}function l(g){const x=t.createBuffer(),M=g.__size,E=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,M,E),t.bindBuffer(t.UNIFORM_BUFFER,null),x}function u(g){const x=r[g.id],M=g.uniforms,E=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let T=0,_=M.length;T<_;T++){const w=M[T];if(Array.isArray(w))for(let U=0,C=w.length;U<C;U++)c(w[U],T,U,E);else c(w,T,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(g,x,M,E){if(d(g,x,M,E)===!0){const T=g.__offset,_=g.value;if(Array.isArray(_)){let w=0;for(let U=0;U<_.length;U++){const C=_[U],R=y(C,!0);f(C,g.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,g.__data)}}function f(g,x,M){typeof g=="number"||typeof g=="boolean"?x[M]=g:g.isMatrix3?(x[M]=g.elements[0],x[M+1]=g.elements[1],x[M+2]=g.elements[2],x[M+3]=0,x[M+4]=g.elements[3],x[M+5]=g.elements[4],x[M+6]=g.elements[5],x[M+7]=0,x[M+8]=g.elements[6],x[M+9]=g.elements[7],x[M+10]=g.elements[8],x[M+11]=0):ArrayBuffer.isView(g)?x.set(g.subarray(0,x.length-M),M):g.toArray(x,M)}function d(g,x,M,E){const T=g.value,_=x+"_"+M;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);const w=E[_];let U=!1;for(let C=0;C<T.length;C++)p(T[C],w,C)===!0&&(U=!0);return U}return p(T,E,_)}function p(g,x,M){if(x[M]===void 0)return typeof g=="number"||typeof g=="boolean"?x[M]=g:ArrayBuffer.isView(g)?x[M]=g.slice():x[M]=g.clone(),!0;{const E=x[M];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return x[M]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function m(g){const x=g.uniforms;let M=0;const E=16;for(let _=0,w=x.length;_<w;_++){const U=Array.isArray(x[_])?x[_]:[x[_]];for(let C=0,R=U.length;C<R;C++){const N=U[C],D=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(x[_])||Array.isArray(N.value);let I=M;for(let B=0,V=D.length;B<V;B++){const H=D[B],Y=y(H,P),$=M%E,de=$%Y.boundary,Fe=$+de;M+=de,Fe!==0&&E-Fe<Y.storage&&(M+=E-Fe),B===0&&(I=M),M+=Y.storage}const X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((M-I)/Float32Array.BYTES_PER_ELEMENT),N.__offset=I}}const T=M%E;return T>0&&(M+=E-T),g.__size=M,g.__cache={},this}function y(g,x){const M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=16,M.storage=48):g.isMatrix4?(M.boundary=16,M.storage=64):g.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(M.boundary=16,M.storage=g.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",g),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(g){const x=g.target;x.removeEventListener("dispose",v),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function h(){for(const g in r)t.deleteBuffer(r[g]);r={},s={}}return{bind:a,update:o,dispose:h}}const Gb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oi=null;function Vb(){return Oi===null&&(Oi=new Hx(Gb,16,16,Ss,In),Oi.name="DFG_LUT",Oi.minFilter=Bn,Oi.magFilter=Bn,Oi.wrapS=sr,Oi.wrapT=sr,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}class Wb{constructor(e={}){const{canvas:n=CS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=jn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const y=p,v=new Set([Xp,Wp,Vp]),h=new Set([jn,Wi,$o,Ma,zp,Hp]),g=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const _=[],w=[];let U=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let R=!1,N=null,D=null,P=null,I=null;this._outputColorSpace=Zn;let X=0,B=0,V=null,H=-1,Y=null;const $=new Ft,de=new Ft;let Fe=null;const ne=new Je(0);let ve=0,be=n.width,we=n.height,oe=1,ie=null,Le=null;const Oe=new Ft(0,0,be,we),He=new Ft(0,0,be,we);let De=!1;const ce=new Zo,xe=new Zp;let Se=!1,L=!1;const ye=new Tt,Qe=new z,Pe=new Ft,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function nt(){return V===null?oe:1}let O=i;function mt(b,W){return n.getContext(b,W)}let et,ct,Z,Be,G,J,A,S,q,re,j,he,me,se,ue,_e,F,fe,le,Ce,Ae,k,te;try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Np}`),n.addEventListener("webglcontextlost",Me,!1),n.addEventListener("webglcontextrestored",We,!1),n.addEventListener("webglcontextcreationerror",Te,!1),O===null){const W="webgl2";if(O=mt(W,b),O===null)throw mt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(b){throw n.removeEventListener("webglcontextlost",Me,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",Te,!1),yt("WebGLRenderer: "+b.message),b}function pe(){et=new q2(O),et.init(),Ae=new Db(O,et),ct=new F2(O,et,e,Ae),Z=new Nb(O,et),ct.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),D=O.createFramebuffer(),P=O.createFramebuffer(),I=O.createFramebuffer(),Be=new Z2(O),G=new _b,J=new Ib(O,et,Z,G,ct,Ae,Be),A=new Y2(C),S=new Qw(O),k=new D2(O,S),q=new $2(O,S,Be,k),re=new Q2(O,q,S,k,Be),fe=new J2(O,ct,J),ue=new O2(G),j=new vb(C,A,et,ct,k,ue),he=new zb(C,G),me=new Mb,se=new Ab(et),F=new I2(C,A,Z,re,m,l),_e=new Lb(C,re,ct),te=new Hb(O,Be,ct,Z),le=new U2(O,et,Be),Ce=new K2(O,et,Be),Be.programs=j.programs,C.capabilities=ct,C.extensions=et,C.properties=G,C.renderLists=me,C.shadowMap=_e,C.state=Z,C.info=Be}y!==jn&&(U=new eA(y,n.width,n.height,o,r,s));const K=new kb(C,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=et.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=et.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(b){b!==void 0&&(oe=b,this.setSize(be,we,!1))},this.getSize=function(b){return b.set(be,we)},this.setSize=function(b,W,ae=!0){if(K.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}be=b,we=W,n.width=Math.floor(b*oe),n.height=Math.floor(W*oe),ae===!0&&(n.style.width=b+"px",n.style.height=W+"px"),U!==null&&U.setSize(n.width,n.height),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(be*oe,we*oe).floor()},this.setDrawingBufferSize=function(b,W,ae){be=b,we=W,oe=ae,n.width=Math.floor(b*ae),n.height=Math.floor(W*ae),this.setViewport(0,0,b,W)},this.setEffects=function(b){if(y===jn){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let W=0;W<b.length;W++)if(b[W].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy($)},this.getViewport=function(b){return b.copy(Oe)},this.setViewport=function(b,W,ae,Q){b.isVector4?Oe.set(b.x,b.y,b.z,b.w):Oe.set(b,W,ae,Q),Z.viewport($.copy(Oe).multiplyScalar(nt()).round())},this.getScissor=function(b){return b.copy(He)},this.setScissor=function(b,W,ae,Q){b.isVector4?He.set(b.x,b.y,b.z,b.w):He.set(b,W,ae,Q),Z.scissor(de.copy(He).multiplyScalar(nt()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(b){Z.setScissorTest(De=b)},this.setOpaqueSort=function(b){ie=b},this.setTransparentSort=function(b){Le=b},this.getClearColor=function(b){return b.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(b=!0,W=!0,ae=!0){let Q=0;if(b){let ee=!1;if(V!==null){const Ie=V.texture.format;ee=v.has(Ie)}if(ee){const Ie=V.texture.type,Xe=h.has(Ie),Ne=F.getClearColor(),ze=F.getClearAlpha(),$e=Ne.r,rt=Ne.g,ft=Ne.b;Xe?(g[0]=$e,g[1]=rt,g[2]=ft,g[3]=ze,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=$e,x[1]=rt,x[2]=ft,x[3]=ze,O.clearBufferiv(O.COLOR,0,x))}else Q|=O.COLOR_BUFFER_BIT}W&&(Q|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(Q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&O.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Me,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",Te,!1),F.dispose(),me.dispose(),se.dispose(),J.dispose(),G.dispose(),A.dispose(),re.dispose(),q.dispose(),k.dispose(),te.dispose(),j.dispose(),K.dispose(),K.removeEventListener("sessionstart",$i),K.removeEventListener("sessionend",Di),Wt.stop()};function Me(b){b.preventDefault(),I0("WebGLRenderer: Context Lost."),R=!0}function We(){I0("WebGLRenderer: Context Restored."),R=!1;const b=Be.autoReset,W=_e.enabled,ae=_e.autoUpdate,Q=_e.needsUpdate,ee=_e.type;pe(),Be.autoReset=b,_e.enabled=W,_e.autoUpdate=ae,_e.needsUpdate=Q,_e.type=ee}function Te(b){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function at(b){const W=b.target;W.removeEventListener("dispose",at),bt(W)}function bt(b){Nt(b),G.remove(b)}function Nt(b){const W=G.get(b).programs;W!==void 0&&(W.forEach(function(ae){j.releaseProgram(ae)}),b.isShaderMaterial&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,ae,Q,ee,Ie){W===null&&(W=Re);const Xe=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ne=_1(b,W,ae,Q,ee);Z.setMaterial(Q,Xe);let ze=ae.index,$e=1;if(Q.wireframe===!0){if(ze=q.getWireframeAttribute(ae),ze===void 0)return;$e=2}const rt=ae.drawRange,ft=ae.attributes.position;let Ye=rt.start*$e,ht=(rt.start+rt.count)*$e;Ie!==null&&(Ye=Math.max(Ye,Ie.start*$e),ht=Math.min(ht,(Ie.start+Ie.count)*$e)),ze!==null?(Ye=Math.max(Ye,0),ht=Math.min(ht,ze.count)):ft!=null&&(Ye=Math.max(Ye,0),ht=Math.min(ht,ft.count));const Xt=ht-Ye;if(Xt<0||Xt===1/0)return;k.setup(ee,Q,Ne,ae,ze);let Rt,At=le;if(ze!==null&&(Rt=S.get(ze),At=Ce,At.setIndex(Rt)),ee.isMesh)Q.wireframe===!0?(Z.setLineWidth(Q.wireframeLinewidth*nt()),At.setMode(O.LINES)):At.setMode(O.TRIANGLES);else if(ee.isLine){let hn=Q.linewidth;hn===void 0&&(hn=1),Z.setLineWidth(hn*nt()),ee.isLineSegments?At.setMode(O.LINES):ee.isLineLoop?At.setMode(O.LINE_LOOP):At.setMode(O.LINE_STRIP)}else ee.isPoints?At.setMode(O.POINTS):ee.isSprite&&At.setMode(O.TRIANGLES);if(ee.isBatchedMesh)if(et.get("WEBGL_multi_draw"))At.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const hn=ee._multiDrawStarts,qe=ee._multiDrawCounts,En=ee._multiDrawCount,St=ze?S.get(ze).bytesPerElement:1,Jr=G.get(Q).currentProgram.getUniforms();for(let dn=0;dn<En;dn++)Jr.setValue(O,"_gl_DrawID",dn),At.render(hn[dn]/St,qe[dn])}else if(ee.isInstancedMesh)At.renderInstances(Ye,Xt,ee.count);else if(ae.isInstancedBufferGeometry){const hn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,qe=Math.min(ae.instanceCount,hn);At.renderInstances(Ye,Xt,qe)}else At.render(Ye,Xt)};function Vt(b,W,ae,Q){N!==null&&b.isNodeMaterial&&N.setObject(Q,b),Se===!0&&ue.setState(b,ae,!1),b.transparent===!0&&b.side===Qn&&b.forceSinglePass===!1?(b.side=Nn,b.needsUpdate=!0,Da(b,W,Q),b.side=Xr,b.needsUpdate=!0,Da(b,W,Q),b.side=Qn):Da(b,W,Q)}this.compile=function(b,W,ae=null){ae===null&&(ae=b),N!==null&&N.renderStart(b,W,ae),T=se.get(ae),T.init(W),w.push(T),ae.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),b!==ae&&b.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),L=this.localClippingEnabled,Se=ue.init(this.clippingPlanes,L),Se===!0&&ue.setGlobalState(this.clippingPlanes,W),N!==null&&_e.render(T.state.shadowsArray,ae,W);const Q=new Set;return b.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Ie=ee.material;if(Ie)if(Array.isArray(Ie))for(let Xe=0;Xe<Ie.length;Xe++){const Ne=Ie[Xe];Vt(Ne,ae,W,ee),Q.add(Ne)}else Vt(Ie,ae,W,ee),Q.add(Ie)}),T=w.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(b,W,ae=null){const Q=this.compile(b,W,ae);return new Promise(ee=>{function Ie(){if(Q.forEach(function(Xe){const ze=G.get(Xe).currentProgram;(ze===void 0||ze.isReady())&&Q.delete(Xe)}),Q.size===0){ee(b);return}setTimeout(Ie,10)}et.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let wn=null;function Wn(b){wn&&wn(b)}function $i(){Wt.stop()}function Di(){Wt.start()}const Wt=new r1;Wt.setAnimationLoop(Wn),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(b){wn=b,K.setAnimationLoop(b),b===null?Wt.stop():Wt.start()},K.addEventListener("sessionstart",$i),K.addEventListener("sessionend",Di),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(b,W);const ae=K.enabled===!0&&K.isPresenting===!0,Q=U!==null&&(V===null||ae)&&U.begin(C,V);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(W),W=K.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,W,V),T=se.get(b,w.length),T.init(W),T.state.textureUnits=J.getTextureUnits(),w.push(T),ye.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?xe.setFromArrayCamera(W):ce.setFromProjectionMatrix(ye,Pi,W.reversedDepth),L=this.localClippingEnabled,Se=ue.init(this.clippingPlanes,L),E=me.get(b,_.length),E.init(),_.push(E),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){const Xe=C.xr.getDepthSensingMesh();Xe!==null&&Xn(Xe,W,-1/0,C.sortObjects)}Xn(b,W,0,C.sortObjects),E.finish(),N!==null&&N.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(ie,Le),Ge=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ge&&F.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),Se===!0&&ue.beginShadows();const ee=T.state.shadowsArray;if(_e.render(ee,b,W),Se===!0&&ue.endShadows(),(Q&&U.hasRenderPass())===!1){const Xe=E.opaque,Ne=E.transmissive;if(T.setupLights(),W.isArrayCamera){const ze=W.cameras;if(Ne.length>0)for(let $e=0,rt=ze.length;$e<rt;$e++){const ft=ze[$e];oi(Xe,Ne,b,ft)}Ge&&F.render(b);for(let $e=0,rt=ze.length;$e<rt;$e++){const ft=ze[$e];gi(E,b,ft,ft.viewport)}}else Ne.length>0&&oi(Xe,Ne,b,W),Ge&&F.render(b),gi(E,b,W)}V!==null&&B===0&&(J.updateMultisampleRenderTarget(V),J.updateRenderTargetMipmap(V)),Q&&U.end(C),b.isScene===!0&&b.onAfterRender(C,b,W),k.resetDefaultState(),H=-1,Y=null,w.pop(),w.length>0?(T=w[w.length-1],J.setTextureUnits(T.state.textureUnits),Se===!0&&ue.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,N!==null&&N.renderEnd()};function Xn(b,W,ae,Q){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)ae=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){const Xe=W.isArrayCamera?xe:ce;if(!b.frustumCulled||b.intersectsFrustum(Xe)){Q&&Pe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ye);const Ne=re.update(b),ze=b.material;ze.visible&&E.push(b,Ne,ze,ae,Pe.z,null,W)}}else if(b.isMesh||b.isLine||b.isPoints){const Xe=W.isArrayCamera?xe:ce;if(!b.frustumCulled||b.intersectsFrustum(Xe)){const Ne=re.update(b),ze=b.material;if(Q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Pe.copy(b.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Pe.copy(Ne.boundingSphere.center)),Pe.applyMatrix4(b.matrixWorld).applyMatrix4(ye)),Array.isArray(ze)){const $e=Ne.groups;for(let rt=0,ft=$e.length;rt<ft;rt++){const Ye=$e[rt],ht=ze[Ye.materialIndex];ht&&ht.visible&&E.push(b,Ne,ht,ae,Pe.z,Ye,W)}}else ze.visible&&E.push(b,Ne,ze,ae,Pe.z,null,W)}}}const Ie=b.children;for(let Xe=0,Ne=Ie.length;Xe<Ne;Xe++)Xn(Ie[Xe],W,ae,Q)}function gi(b,W,ae,Q){const{opaque:ee,transmissive:Ie,transparent:Xe}=b;T.setupLightsView(ae),Se===!0&&ue.setGlobalState(C.clippingPlanes,ae),Q&&Z.viewport($.copy(Q)),ee.length>0&&vi(ee,W,ae),Ie.length>0&&vi(Ie,W,ae),Xe.length>0&&vi(Xe,W,ae),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function oi(b,W,ae,Q){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Q.id]===void 0){const Ye=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Q.id]=new Dn(1,1,{generateMipmaps:!0,type:Ye?In:jn,minFilter:Ir,samples:Math.max(4,ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const Ie=T.state.transmissionRenderTarget[Q.id],Xe=Q.viewport||$;Ie.setSize(Xe.z*C.transmissionResolutionScale,Xe.w*C.transmissionResolutionScale);const Ne=C.getRenderTarget(),ze=C.getActiveCubeFace(),$e=C.getActiveMipmapLevel();C.setRenderTarget(Ie),C.getClearColor(ne),ve=C.getClearAlpha(),ve<1&&C.setClearColor(16777215,.5),C.clear(),Ge&&F.render(ae);const rt=C.toneMapping;C.toneMapping=or;const ft=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),T.setupLightsView(Q),Se===!0&&ue.setGlobalState(C.clippingPlanes,Q),vi(b,ae,Q),J.updateMultisampleRenderTarget(Ie),J.updateRenderTargetMipmap(Ie),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ht=0,Xt=W.length;ht<Xt;ht++){const Rt=W[ht],{object:At,geometry:hn,material:qe,group:En}=Rt;if(qe.side===Qn&&At.layers.test(Q.layers)){const St=qe.side;qe.side=Nn,qe.needsUpdate=!0,hm(At,ae,Q,hn,qe,En),qe.side=St,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(J.updateMultisampleRenderTarget(Ie),J.updateRenderTargetMipmap(Ie))}C.setRenderTarget(Ne,ze,$e),C.setClearColor(ne,ve),ft!==void 0&&(Q.viewport=ft),C.toneMapping=rt}function vi(b,W,ae){const Q=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,Ie=b.length;ee<Ie;ee++){const Xe=b[ee],{object:Ne,geometry:ze,group:$e}=Xe;let rt=Xe.material;rt.allowOverride===!0&&Q!==null&&(rt=Q),Ne.layers.test(ae.layers)&&hm(Ne,W,ae,ze,rt,$e)}}function hm(b,W,ae,Q,ee,Ie){N!==null&&ee.isNodeMaterial&&N.setObject(b,ee),b.onBeforeRender(C,W,ae,Q,ee,Ie),b.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ee.onBeforeRender(C,W,ae,Q,b,Ie),ee.transparent===!0&&ee.side===Qn&&ee.forceSinglePass===!1?(ee.side=Nn,ee.needsUpdate=!0,C.renderBufferDirect(ae,W,Q,ee,b,Ie),ee.side=Xr,ee.needsUpdate=!0,C.renderBufferDirect(ae,W,Q,ee,b,Ie),ee.side=Qn):C.renderBufferDirect(ae,W,Q,ee,b,Ie),b.onAfterRender(C,W,ae,Q,ee,Ie)}function dm(b){let W=0;for(const ae of b)ae.texture!==null&&W++;return W}function Da(b,W,ae){W.isScene!==!0&&(W=Re);const Q=G.get(b),ee=T.state.lights,Ie=T.state.shadowsArray,Xe=ee.state.version,Ne=j.getParameters(b,ee.state,Ie,W,ae,T.state.lightProbeGridArray),ze=j.getProgramCacheKey(Ne);let $e=Q.programs;Q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;const rt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Q.envMap=A.get(b.envMap||Q.environment,rt),Q.envMapRotation=Q.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,$e===void 0&&(b.addEventListener("dispose",at),$e=new Map,Q.programs=$e,Q.programVariants=new Map);let ft=$e.get(ze);if(ft!==void 0){if(Q.currentProgram===ft&&Q.lightsStateVersion===Xe)return mm(b,Ne),ft}else Ne.uniforms=j.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,ae,Ne),b.onBeforeCompile(Ne,C),ft=j.acquireProgram(Ne,ze),$e.set(ze,ft),Q.uniforms=Ne.uniforms;const Ye=Q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ye.clippingPlanes=ue.uniform),mm(b,Ne),Q.needsLights=M1(b),Q.lightsStateVersion=Xe,Q.needsLights&&(Ye.ambientLightColor.value=ee.state.ambient,Ye.lightProbe.value=ee.state.probe,Ye.sunLights.value=ee.state.sun,Ye.sunLightShadows.value=ee.state.sunShadow,Ye.directionalLights.value=ee.state.directional,Ye.directionalLightShadows.value=ee.state.directionalShadow,Ye.spotLights.value=ee.state.spot,Ye.spotLightShadows.value=ee.state.spotShadow,Ye.rectAreaLights.value=ee.state.rectArea,Ye.ltc_1.value=ee.state.rectAreaLTC1,Ye.ltc_2.value=ee.state.rectAreaLTC2,Ye.pointLights.value=ee.state.point,Ye.pointLightShadows.value=ee.state.pointShadow,Ye.hemisphereLights.value=ee.state.hemi,Ye.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ye.sunShadowCascade.value=ee.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ee.state.spotLightMatrix,Ye.spotLightMap.value=ee.state.spotLightMap,Ye.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=dm(T.state.lightProbeGridArray),Q.currentProgram=ft,Q.uniformsList=null,ft}function v1(b,W,ae,Q,ee){const Ie=G.get(b),Xe=Ie.currentProgram.id+","+Q+","+ee;let Ne=Ie.programVariants.get(Xe);return Ne===void 0?(Ne=Da(b,W,ae),Ie.programVariants.set(Xe,Ne)):(Ie.currentProgram=Ne,Ie.uniformsList=null,Ie.outputColorSpace=Q,Ie.toneMapping=ee),Ne}function pm(b){if(b.uniformsList===null){const W=b.currentProgram.getUniforms();b.uniformsList=Au.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function mm(b,W){const ae=G.get(b);ae.outputColorSpace=W.outputColorSpace,ae.batching=W.batching,ae.batchingColor=W.batchingColor,ae.instancing=W.instancing,ae.instancingColor=W.instancingColor,ae.instancingMorph=W.instancingMorph,ae.skinning=W.skinning,ae.morphTargets=W.morphTargets,ae.morphNormals=W.morphNormals,ae.morphColors=W.morphColors,ae.morphTargetsCount=W.morphTargetsCount,ae.numClippingPlanes=W.numClippingPlanes,ae.numIntersection=W.numClipIntersection,ae.vertexAlphas=W.vertexAlphas,ae.vertexTangents=W.vertexTangents,ae.toneMapping=W.toneMapping}function _1(b,W,ae,Q,ee){W.isScene!==!0&&(W=Re),J.resetTextureUnits();const Ie=W.fog,Xe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,Ne=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:pt.workingColorSpace,ze=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,$e=A.get(Q.envMap||Xe,ze),rt=Q.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ft=!!ae.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ye=!!ae.morphAttributes.position,ht=!!ae.morphAttributes.normal,Xt=!!ae.morphAttributes.color;let Rt=or;Q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Rt=C.toneMapping);const At=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,hn=At!==void 0?At.length:0,qe=G.get(Q),En=T.state.lights;if(Se===!0&&(L===!0||b!==Y)){const Dt=b===Y&&Q.id===H;ue.setState(Q,b,Dt)}let St=!1,Jr=!1;Q.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==En.state.version||ee.isBatchedMesh&&qe.batching===!1||!ee.isBatchedMesh&&qe.batching===!0||ee.isBatchedMesh&&qe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&qe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&qe.instancing===!1||!ee.isInstancedMesh&&qe.instancing===!0||ee.isSkinnedMesh&&qe.skinning===!1||!ee.isSkinnedMesh&&qe.skinning===!0||ee.isInstancedMesh&&qe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&qe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&qe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&qe.instancingMorph===!1&&ee.morphTexture!==null||qe.envMap!==$e||Q.fog===!0&&qe.fog!==Ie||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ue.numPlanes||qe.numIntersection!==ue.numIntersection)||qe.vertexAlphas!==rt||qe.vertexTangents!==ft||qe.morphTargets!==Ye||qe.morphNormals!==ht||qe.morphColors!==Xt||qe.morphTargetsCount!==hn||qe.numLightProbeGrids!==dm(T.state.lightProbeGridArray)?St=!0:(qe.outputColorSpace!==Ne||qe.toneMapping!==Rt)&&(Jr=!0):(St=!0,qe.__version=Q.version);let dn=qe.currentProgram;(St===!0||Jr===!0)&&(dn=Jr===!0?v1(Q,W,ee,Ne,Rt):Da(Q,W,ee),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,dn,qe));let cl=!1,gr=!1,Qr=!1;const _t=dn.getUniforms(),an=qe.uniforms;if(Z.useProgram(dn.program)&&(cl=!0,gr=!0,Qr=!0),Q.id!==H&&(H=Q.id,gr=!0),cl||Y!==b){Z.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),_t.setValue(O,"projectionMatrix",b.projectionMatrix),_t.setValue(O,"viewMatrix",b.matrixWorldInverse);const en=_t.map.cameraPosition;en!==void 0&&en.setValue(O,Qe.setFromMatrixPosition(b.matrixWorld)),ct.logarithmicDepthBuffer&&_t.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&_t.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),Y!==b&&(Y=b,gr=!0,Qr=!0)}if(qe.needsLights&&(En.state.sunShadowMap.length>0&&_t.setValue(O,"sunShadowMap",En.state.sunShadowMap,J),En.state.directionalShadowMap.length>0&&_t.setValue(O,"directionalShadowMap",En.state.directionalShadowMap,J),En.state.spotShadowMap.length>0&&_t.setValue(O,"spotShadowMap",En.state.spotShadowMap,J),En.state.pointShadowMap.length>0&&_t.setValue(O,"pointShadowMap",En.state.pointShadowMap,J)),ee.isSkinnedMesh){_t.setOptional(O,ee,"bindMatrix"),_t.setOptional(O,ee,"bindMatrixInverse");const Dt=ee.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),_t.setValue(O,"boneTexture",Dt.boneTexture,J))}ee.isBatchedMesh&&(_t.setOptional(O,ee,"batchingTexture"),_t.setValue(O,"batchingTexture",ee._matricesTexture,J),_t.setOptional(O,ee,"batchingIdTexture"),_t.setValue(O,"batchingIdTexture",ee._indirectTexture,J),_t.setOptional(O,ee,"batchingColorTexture"),ee._colorsTexture!==null&&_t.setValue(O,"batchingColorTexture",ee._colorsTexture,J));const _i=ae.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&fe.update(ee,ae,dn),(gr||qe.receiveShadow!==ee.receiveShadow)&&(qe.receiveShadow=ee.receiveShadow,_t.setValue(O,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(an.envMapIntensity.value=W.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Vb()),gr){if(_t.setValue(O,"toneMappingExposure",C.toneMappingExposure),qe.needsLights&&x1(an,Qr),Ie&&Q.fog===!0&&he.refreshFogUniforms(an,Ie),he.refreshMaterialUniforms(an,Q,oe,we,T.state.transmissionRenderTarget[b.id]),qe.needsLights&&qe.numLightProbeGrids>0){const Dt=M;let en=0;for(const Ki of T.state.lightProbeGridArray)Ki.texture!==null&&(Dt.textures[en]=Ki.texture,Dt.min[en]=Ki.boundingBox.min,Dt.max[en]=Ki.boundingBox.max,Dt.resolution[en]=Ki.resolution,en++);for(const Ki in Dt)Dt[Ki].length=en;an.probesSH.value=Dt.textures,an.probesMin.value=Dt.min,an.probesMax.value=Dt.max,an.probesResolution.value=Dt.resolution}Au.upload(O,pm(qe),an,J)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Au.upload(O,pm(qe),an,J),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&_t.setValue(O,"center",ee.center),_t.setValue(O,"modelViewMatrix",ee.modelViewMatrix),_t.setValue(O,"normalMatrix",ee.normalMatrix),_t.setValue(O,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){const Dt=Q.uniformsGroups;for(let en=0,Ki=Dt.length;en<Ki;en++){const vm=Dt[en];te.update(vm,dn),te.bind(vm,dn)}}return dn}function x1(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.sunLights.needsUpdate=W,b.sunLightShadows.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function M1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(b,W,ae){const Q=G.get(b);Q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),G.get(b.texture).__webglTexture=W,G.get(b.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ae,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,W){const ae=G.get(b);ae.__webglFramebuffer=W,ae.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(b,W=0,ae=0){V=b,X=W,B=ae;let Q=null,ee=!1,Ie=!1;if(b){const Ne=G.get(b);if(Ne.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer(O.FRAMEBUFFER,Ne.__webglFramebuffer),$.copy(b.viewport),de.copy(b.scissor),Fe=b.scissorTest,Z.viewport($),Z.scissor(de),Z.setScissorTest(Fe),H=-1;return}else if(Ne.__webglFramebuffer===void 0)J.setupRenderTarget(b);else if(Ne.__hasExternalTextures)J.rebindTextures(b,G.get(b.texture).__webglTexture,G.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const rt=b.depthTexture;if(Ne.__boundDepthTexture!==rt){if(rt!==null&&G.has(rt)&&(b.width!==rt.image.width||b.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(b)}}const ze=b.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ie=!0);const $e=G.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($e[W])?Q=$e[W][ae]:Q=$e[W],ee=!0):b.samples>0&&J.useMultisampledRTT(b)===!1?Q=G.get(b).__webglMultisampledFramebuffer:Array.isArray($e)?Q=$e[ae]:Q=$e,$.copy(b.viewport),de.copy(b.scissor),Fe=b.scissorTest}else $.copy(Oe).multiplyScalar(oe).floor(),de.copy(He).multiplyScalar(oe).floor(),Fe=De;if(ae!==0&&(Q=D),Z.bindFramebuffer(O.FRAMEBUFFER,Q)&&Z.drawBuffers(b,Q),Z.viewport($),Z.scissor(de),Z.setScissorTest(Fe),ee){const Ne=G.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ne.__webglTexture,ae)}else if(Ie){const Ne=W;for(let ze=0;ze<b.textures.length;ze++){const $e=G.get(b.textures[ze]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ze,$e.__webglTexture,ae,Ne)}}else if(b!==null&&ae!==0){const Ne=G.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ne.__webglTexture,ae)}H=-1};function gm(b){const W=G.get(b);return(W.__readFormat!==b.format||W.__readType!==b.type)&&(W.__readFormat=b.format,W.__readType=b.type,W.__formatReadable=ct.textureFormatReadable(b.format),W.__typeReadable=ct.textureTypeReadable(b.type)),W}this.readRenderTargetPixels=function(b,W,ae,Q,ee,Ie,Xe,Ne=0){if(!(b&&b.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=G.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe],Array.isArray(ze)&&(ze=ze[0])),ze){Z.bindFramebuffer(O.FRAMEBUFFER,ze);try{const $e=b.textures[Ne],rt=$e.format,ft=$e.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ne);const Ye=gm($e);if(Ye.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-Q&&ae>=0&&ae<=b.height-ee&&O.readPixels(W,ae,Q,ee,Ae.convert(rt),Ae.convert(ft),Ie)}finally{const $e=V!==null?G.get(V).__webglFramebuffer:null;Z.bindFramebuffer(O.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(b,W,ae,Q,ee,Ie,Xe,Ne=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=G.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe],Array.isArray(ze)&&(ze=ze[0])),ze)if(W>=0&&W<=b.width-Q&&ae>=0&&ae<=b.height-ee){Z.bindFramebuffer(O.FRAMEBUFFER,ze);const $e=b.textures[Ne],rt=$e.format,ft=$e.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ne);const Ye=gm($e);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ht),O.bufferData(O.PIXEL_PACK_BUFFER,Ie.byteLength,O.STREAM_READ),O.readPixels(W,ae,Q,ee,Ae.convert(rt),Ae.convert(ft),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Xt=V!==null?G.get(V).__webglFramebuffer:null;Z.bindFramebuffer(O.FRAMEBUFFER,Xt);const Rt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await PS(O,Rt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ht),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ie),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ht),O.deleteSync(Rt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,W=null,ae=0){const Q=Math.pow(2,-ae),ee=Math.floor(b.image.width*Q),Ie=Math.floor(b.image.height*Q),Xe=W!==null?W.x:0,Ne=W!==null?W.y:0;J.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,ae,0,0,Xe,Ne,ee,Ie),Z.unbindTexture()},this.copyTextureToTexture=function(b,W,ae=null,Q=null,ee=0,Ie=0){let Xe,Ne,ze,$e,rt,ft,Ye,ht,Xt;const Rt=b.isCompressedTexture?b.mipmaps[Ie]:b.image;if(ae!==null)Xe=ae.max.x-ae.min.x,Ne=ae.max.y-ae.min.y,ze=ae.isBox3?ae.max.z-ae.min.z:1,$e=ae.min.x,rt=ae.min.y,ft=ae.isBox3?ae.min.z:0;else{const _t=Math.pow(2,-ee);Xe=Math.floor(Rt.width*_t),Ne=Math.floor(Rt.height*_t),b.isDataArrayTexture?ze=Rt.depth:b.isData3DTexture?ze=Math.floor(Rt.depth*_t):ze=1,$e=0,rt=0,ft=0}Q!==null?(Ye=Q.x,ht=Q.y,Xt=Q.z):(Ye=0,ht=0,Xt=0);const At=Ae.convert(W.format),hn=Ae.convert(W.type);let qe;W.isData3DTexture?(J.setTexture3D(W,0),qe=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(J.setTexture2DArray(W,0),qe=O.TEXTURE_2D_ARRAY):(J.setTexture2D(W,0),qe=O.TEXTURE_2D),Z.activeTexture(O.TEXTURE0),Z.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),Z.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Z.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);const En=Z.getParameter(O.UNPACK_ROW_LENGTH),St=Z.getParameter(O.UNPACK_IMAGE_HEIGHT),Jr=Z.getParameter(O.UNPACK_SKIP_PIXELS),dn=Z.getParameter(O.UNPACK_SKIP_ROWS),cl=Z.getParameter(O.UNPACK_SKIP_IMAGES);Z.pixelStorei(O.UNPACK_ROW_LENGTH,Rt.width),Z.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rt.height),Z.pixelStorei(O.UNPACK_SKIP_PIXELS,$e),Z.pixelStorei(O.UNPACK_SKIP_ROWS,rt),Z.pixelStorei(O.UNPACK_SKIP_IMAGES,ft);const gr=b.isDataArrayTexture||b.isData3DTexture,Qr=W.isDataArrayTexture||W.isData3DTexture;if(b.isDepthTexture){const _t=G.get(b),an=G.get(W),_i=G.get(_t.__renderTarget),Dt=G.get(an.__renderTarget);Z.bindFramebuffer(O.READ_FRAMEBUFFER,_i.__webglFramebuffer),Z.bindFramebuffer(O.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let en=0;en<ze;en++)gr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,G.get(b).__webglTexture,ee,ft+en),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,G.get(W).__webglTexture,Ie,Xt+en)),O.blitFramebuffer($e,rt,$e+Xe,rt+Ne,Ye,ht,Ye+Xe,ht+Ne,O.DEPTH_BUFFER_BIT,O.NEAREST);Z.bindFramebuffer(O.READ_FRAMEBUFFER,null),Z.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ee!==0||b.isRenderTargetTexture||G.has(b)){const _t=G.get(b),an=G.get(W);Z.bindFramebuffer(O.READ_FRAMEBUFFER,P),Z.bindFramebuffer(O.DRAW_FRAMEBUFFER,I);for(let _i=0;_i<ze;_i++)gr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_t.__webglTexture,ee,ft+_i):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,ee),Qr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,an.__webglTexture,Ie,Xt+_i):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,an.__webglTexture,Ie),ee!==0?O.blitFramebuffer($e,rt,$e+Xe,rt+Ne,Ye,ht,Ye+Xe,ht+Ne,O.COLOR_BUFFER_BIT,O.NEAREST):Qr?O.copyTexSubImage3D(qe,Ie,Ye,ht,Xt+_i,$e,rt,Xe,Ne):O.copyTexSubImage2D(qe,Ie,Ye,ht,$e,rt,Xe,Ne);Z.bindFramebuffer(O.READ_FRAMEBUFFER,null),Z.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Qr?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(qe,Ie,Ye,ht,Xt,Xe,Ne,ze,At,hn,Rt.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(qe,Ie,Ye,ht,Xt,Xe,Ne,ze,At,Rt.data):O.texSubImage3D(qe,Ie,Ye,ht,Xt,Xe,Ne,ze,At,hn,Rt):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ie,Ye,ht,Xe,Ne,At,hn,Rt.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ie,Ye,ht,Rt.width,Rt.height,At,Rt.data):O.texSubImage2D(O.TEXTURE_2D,Ie,Ye,ht,Xe,Ne,At,hn,Rt);Z.pixelStorei(O.UNPACK_ROW_LENGTH,En),Z.pixelStorei(O.UNPACK_IMAGE_HEIGHT,St),Z.pixelStorei(O.UNPACK_SKIP_PIXELS,Jr),Z.pixelStorei(O.UNPACK_SKIP_ROWS,dn),Z.pixelStorei(O.UNPACK_SKIP_IMAGES,cl),Ie===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&O.generateMipmap(qe),Z.unbindTexture()},this.initRenderTarget=function(b){G.get(b).__webglFramebuffer===void 0&&J.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?J.setTextureCube(b,0):b.isData3DTexture?J.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?J.setTexture2DArray(b,0):J.setTexture2D(b,0),Z.unbindTexture()},this.resetState=function(){X=0,B=0,V=null,Z.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),n.unpackColorSpace=pt._getUnpackColorSpace()}}const bu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ia{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Xb=new rm(-1,1,1,-1,0,1);class Yb extends jt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}const qb=new Yb;class am{constructor(e){this._mesh=new je(qb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $b extends Ia{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof zn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=el.clone(e.uniforms),this.material=new zn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new am(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ug extends Ia{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Kb extends Ia{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Zb{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new ge);this._width=i.width,this._height=i.height,n=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $b(bu),this.copyPass.material.blending=ms,this.timer=new Kw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ug!==void 0&&(a instanceof Ug?i=!0:a instanceof Kb&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Jb extends Ia{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Je}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const Qb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ta extends Ia{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ge(e.x,e.y):new ge(256,256),this.clearColor=new Je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(s,a,{type:In,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new Dn(s,a,{type:In,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Dn(s,a,{type:In,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}const o=Qb;this.highPassUniforms=el.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new zn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ge(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=el.clone(bu.uniforms),this.blendMaterial=new zn({uniforms:this.copyUniforms,vertexShader:bu.vertexShader,fragmentShader:bu.fragmentShader,premultipliedAlpha:!0,blending:Wh,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Je,this._oldClearAlpha=1,this._basic=new ol,this._fsQuad=new am(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ge(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ta.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ta.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let a=0;a<e;a++)n.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=n[a],l=a+1<e?n[a+1]:0,u=o+l;r.push((a*o+(a+1)*l)/u),s.push(u)}return new zn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ge(.5,.5)},direction:{value:new ge(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}}Ta.BlurDirectionX=new ge(1,0);Ta.BlurDirectionY=new ge(0,1);const tu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class jb extends Ia{constructor(){super(),this.isOutputPass=!0,this.uniforms=el.clone(tu.uniforms),this.material=new jx({name:tu.name,uniforms:this.uniforms,vertexShader:tu.vertexShader,fragmentShader:tu.fragmentShader}),this._fsQuad=new am(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ip?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Up?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ac?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Op?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===kp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Fp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function xt(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},a={},o=t[0].morphTargetsRelative,l=new jt;l.morphTargetsRelative=o;let u=0;for(let c=0;c<t.length;++c){const f=t[c];let d=0,p=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==t[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(n)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(n){let c=0;const f=[];for(let d=0;d<t.length;++d){const p=t[d].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+c);c+=t[d].attributes.position.count}l.setIndex(f)}for(const c in s){const f=Fg(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(const c in a){const f=a[c][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<f;++d){const p=[];for(let y=0;y<a[c].length;++y)p.push(a[c][y][d]);const m=Fg(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function Fg(t){let e,n,i,r=-1,s=0;for(let u=0;u<t.length;++u){const c=t[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=c.itemSize),n!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*n}const a=new e(s),o=new ni(a,n,i);let l=0;for(let u=0;u<t.length;++u){const c=t[u];if(c.isInterleavedBufferAttribute){const f=l/n;for(let d=0,p=c.count;d<p;d++)for(let m=0;m<n;m++){const y=c.getComponent(d,m);o.setComponent(d+f,m,y)}}else a.set(c.array,l);l+=c.count*n}return r!==void 0&&(o.gpuType=r),o}const $n=30,eR=1.7,tR=1.9,Ja=3.7,rc=1,sc=3.85,wi=8,To=16,nR=2,Og=5.4,kg=1.5,Bg=2.1,iR=5.4,zg=16,rR=50,sR=150,m1=5,aR=40,oR=80,Hg=75,lR=10,Ao=[{at:0,caption:"NANA WANTS HER RUG"},{at:3.7,caption:"NANA CALLED GRANDPA"},{at:9,caption:"NANA CALLED BINGO NIGHT"},{at:15.9,caption:"NANA RENTED A BULL"},{at:21.8,caption:"GREAT GRANDMA!"}],Gg=[{at:2.7,power:.9},{at:5.6,power:1},{at:8.3,power:1.15},{at:10.8,power:1.3},{at:13.1,power:1.45},{at:15.3,power:1.5},{at:17.4,power:1.6},{at:19.4,power:1.7},{at:21.3,power:1.8},{at:23.3,power:2},{at:25,power:2.1},{at:26.6,power:2.2},{at:28.2,power:2.4}],uR=[{at:7.1,pair:!1},{at:12,pair:!1},{at:16.4,pair:!1},{at:20.3,pair:!0},{at:23.9,pair:!0},{at:26.3,pair:!1},{at:28.7,pair:!0}],Fd=[{from:0,title:"Carpet Burn"},{from:350,title:"Human Doormat"},{from:900,title:"Lint Wrangler"},{from:1700,title:"Shag Cowboy"},{from:2800,title:"Persian Outlaw"},{from:4e3,title:"Sultan of Static"},{from:5500,title:"Rug Whisperer"}];function Vg(t){let e=Fd[0].title;for(const n of Fd)t>=n.from&&(e=n.title);return e}function cR(t){for(const e of Fd)if(t<e.from)return e;return null}const fR=new z(0,1,0),fa=new z;class Wg{constructor(e,n,i=n){this.mesh=new je(new gt(i,n,1,10,1).translate(0,.5,0),e),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1}set(e,n){fa.subVectors(n,e);const i=Math.max(.01,fa.length());this.mesh.position.copy(e),this.mesh.scale.set(1,i,1),this.mesh.quaternion.setFromUnitVectors(fR,fa.divideScalar(i))}}class ac{constructor(e,n,i=e){this.middle=new z,this.upper=new Wg(e,n,n*.92),this.lower=new Wg(i,n*.92,n*.72),this.joint=new je(new Ze(n*.96,10,8),e),this.joint.castShadow=!0}addTo(e){e.add(this.upper.mesh,this.lower.mesh,this.joint)}set(e,n,i,r){const s=e.distanceTo(n),a=Math.sqrt(Math.max(0,r*r-s*s))/2;this.middle.addVectors(e,n).multiplyScalar(.5).addScaledVector(i,a+.02),this.upper.set(e,this.middle),this.lower.set(this.middle,n),this.joint.position.copy(this.middle)}}const xn=(t=0,e=0,n=0)=>new z(t,e,n),hR=t=>Math.max(-1,Math.min(1,t));function Ke(t,e){const n=new Je(e),i=t.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s+=1)r[s*3]=n.r,r[s*3+1]=n.g,r[s*3+2]=n.b;return t.setAttribute("color",new ni(r,3)),t}function dR(t){const e=new st({vertexColors:!0,roughness:.75,bumpMap:t.weave,bumpScale:.4}),n=[0,1,2,3,4,5].map(i=>Ke(new bc(.06,.16,6).translate(Math.cos(i/6*Math.PI*2)*.16,.2,Math.sin(i/6*Math.PI*2)*.16),16761402));return[xt([Ke(new gt(.21,.19,.36,16).translate(0,.18,0),2827320),Ke(new gt(.34,.34,.03,18),2827320),Ke(new gt(.197,.195,.07,16).translate(0,.06,0),14174047)]),xt([Ke(new gt(.05,.2,.4,14).translate(0,.2,0),4177770),Ke(new Yi(.13,.025,6,14).rotateX(Math.PI/2).translate(0,.18,0),16774358),Ke(new Ze(.08,10,8).translate(0,.42,0),16765788)]),xt([Ke(new gt(.15,.2,.28,16).translate(0,.14,0),12722218),Ke(new Ze(.05,8,6).translate(.19,.2,0),16765788),Ke(new gt(.012,.012,.2,5).rotateZ(1.2).translate(.1,.27,0),16765788)]),xt([Ke(new gt(.19,.18,.16,16,1,!0).translate(0,.08,0),16761402),...n,Ke(new Ze(.045,8,6).translate(0,.08,.185),16734789)])].map(i=>new je(i,e))}function ln(t){return t.castShadow=!0,t}function pR(t){const e=new st({color:1615776,roughness:.95,bumpMap:t.weave,bumpScale:.8,side:Qn}),n=new st({color:16765788,roughness:.9,bumpMap:t.weave,bumpScale:.6}),i=new st({map:t.stripes,bumpMap:t.weave,bumpScale:.3,roughness:.9}),r=new st({color:15776140,roughness:.65,bumpMap:t.paper,bumpScale:.15}),s=new st({color:11101999,roughness:.75,bumpMap:t.paper,bumpScale:.5}),a=new st({color:2758160,roughness:.8,bumpMap:t.paper,bumpScale:.3}),o=new st({color:16775920,roughness:.6,bumpMap:t.paper,bumpScale:.1}),l=new Ht,u=new Ht;l.add(u);const c=ln(new je(new dr([[.45,-.42],[.38,-.12],[.27,.12],[.31,.42],[.29,.6],[.12,.7],[0,.71]].map(([oe,ie])=>new ge(oe,ie)),18),e));c.scale.z=.82;const f=ln(new je(new Yi(.275,.05,8,20).rotateX(Math.PI/2).scale(1,1.2,.82).translate(0,.12,0),n)),d=[-1,1].map(oe=>{const ie=ln(new je(new ri(.07,.42,.03).translate(0,-.21,0),n));return ie.position.set(oe*.07,.1,.24),ie}),p=ln(new je(new Yi(.17,.055,8,16).rotateX(Math.PI/2).translate(0,.66,0),n)),m=new nm;for(let oe=0;oe<10;oe+=1){const ie=oe%2===0?.15:.065,Le=oe/10*Math.PI*2+Math.PI/2;oe===0?m.moveTo(Math.cos(Le)*ie,Math.sin(Le)*ie):m.lineTo(Math.cos(Le)*ie,Math.sin(Le)*ie)}const y=new je(new Rc(m,{depth:.02,bevelEnabled:!1}),n);y.position.set(0,.42,.245),u.add(c,f,...d,p,y);const v=new Ht;v.position.y=.92,v.add(ln(new je(new Ze(.235,18,14).scale(1,1.08,1),r))),v.add(ln(new je(xt([new Ze(.07,10,8).translate(0,0,-.25),new Ze(.06,8,6).translate(-.235,0,0),new Ze(.06,8,6).translate(.235,0,0)]),r))),v.add(new je(xt([-1,1].map(oe=>new Ze(.062,10,8).translate(oe*.09,.07,-.2))),o)),v.add(new je(xt([...[-1,1].map(oe=>new Ze(.028,8,6).translate(oe*.09,.07,-.255)),...[-1,1].map(oe=>new ll(.05,.13,4,8).rotateZ(Math.PI/2+oe*.45).translate(oe*.1,-.1,-.22)),new Ze(.24,14,8,0,Math.PI*2,Math.PI*.42,Math.PI*.26).translate(0,.02,.025)]),a)),u.add(v);const h=new Ht,g=new gt(.52,.52,.035,28,3),x=g.attributes.position;for(let oe=0;oe<x.count;oe+=1){const ie=x.getX(oe)/.52;x.setXYZ(oe,x.getX(oe)*.86,x.getY(oe)+ie*ie*.2,x.getZ(oe)*1.05)}g.computeVertexNormals(),h.add(ln(new je(g,s))),h.add(ln(new je(new gt(.17,.25,.3,18).scale(.9,1,1.1).translate(0,.16,0),s))),h.add(new je(new gt(.243,.255,.06,18).scale(.9,1,1.1).translate(0,.05,0),n)),v.add(h);const M=[.3,.37,.28,.4],E=dR(t).map(oe=>(oe.visible=!1,oe.castShadow=!0,v.add(oe),{mesh:oe,worn:0}));let T=0;const _=[-1,1].map(()=>new ac(i,.115)),w=[-1,1].map(()=>new ac(e,.095)),U=[-1,1].map(()=>ln(new je(new Ze(.13,12,8).scale(.85,.62,1.45),n))),C=[-1,1].map(()=>ln(new je(new Ze(.095,10,8),r)));for(const oe of[..._,...w])oe.addTo(l);l.add(...U,...C);const R=xn(),N=xn(),D=xn(),P=xn(),I=xn(),X=xn(),B=xn(),V=xn(),H=xn(.5,2.5,0);let Y=0,$={x:0,z:0,y:0},de=!1,Fe=1,ne=0,ve=0,be=!1,we=0;return{group:l,hand:R,head:N,pose(oe,ie){const Le=ie.mode==="fallen";Le&&!de&&($={x:ie.tiltX,z:ie.tiltZ,y:ie.foot+ie.air},Fe=ie.tiltZ>=0?1:-1),de=Le;const Oe=Le?Math.min(1,ie.after/.8):0,He=Le?Math.min(1,Math.max(0,ie.after-.62)/.18):0;if(Le){const Pe=Math.max(0,$.y+5.4*ie.after-7.6*ie.after*ie.after),Re=ie.after>.8?Math.abs(Math.sin((ie.after-.8)*9))*.28*Math.exp(-(ie.after-.8)*5):0;l.position.set(ie.x+ie.slide,Pe+Re,Oe*1.2);const Ge=1-Math.pow(1-Oe,1.6);l.rotation.set($.z*.9*(1-Ge)+Fe*Math.PI*2*Ge,Math.PI*Ge,-$.x*1.05*(1-Ge))}else{l.position.set(ie.x,ie.foot+ie.air,0);const Pe=ie.mode==="won"?Math.min(1,ie.after*2):0;l.rotation.set(ie.tiltZ*.85,Math.PI*Pe,-ie.tiltX*1.05)}const De=!Le&&ie.air>.02;De!==be&&(ve+=De?5.5:-6.5),ie.buck>we+.2&&(ve-=2.2*ie.buck),Le&&ie.after>.8&&ie.after-oe<=.8&&(ve-=9),be=De,we=ie.buck,ve+=(-190*ne-11*ve)*oe,ne=Math.max(-.42,Math.min(.42,ne+ve*oe)),l.scale.set(1-ne*.6,1+ne,1-ne*.6);const ce=Math.sin(ie.clock*9)*.03,xe=Le?.72-He*.56:.74-ie.buck*.16+ce+Math.min(.14,ie.air*.3);u.position.set(0,xe+.12,.02),u.rotation.set(Le?-.12*He:-.2-ie.buck*.25+ie.tiltZ*-.3,0,Le?0:ie.tiltX*.55-ie.leanX*.42),v.rotation.set(Le?.15*He:.12,Le&&He>=1?Math.sin(ie.clock*7)*.35:0,Le?0:ie.leanX*.2),u.updateMatrix();const Se=Le?Math.max(0,3.4*ie.after-2.35*ie.after*ie.after):ie.mode==="won"?Math.abs(Math.sin(ie.after*6))*.55:Math.min(.3,ie.air*.28);h.position.set(0,.17+Se,0),h.rotation.set(.08,Le?ie.after*9:0,Le?.24:Math.sin(ie.clock*9)*.05),T+=(hR(ie.tiltX)-T)*Math.min(1,oe*7);let L=.17+.29;E.forEach((Pe,Re)=>{Pe.worn=Re<ie.hats?Math.min(1,Pe.worn+oe*3.4):0,Pe.mesh.visible=Pe.worn>0;const Ge=1-Pe.worn,nt=Se*(1.25+Re*.3),O=(Re%2===0?1:-1)*(Le?ie.after*(.7+Re*.35):0);Pe.mesh.position.set((T-ie.tiltX)*.2*(Re+1)+Math.sin(ie.clock*9+Re)*.012*(Re+1)+O,L+nt+Ge*Ge*2.6,0),Pe.mesh.rotation.set(Ge*5,Le?ie.after*(6+Re*2):Re,(T-ie.tiltX)*.2*(Re+1)),L+=M[Re]}),d.forEach((Pe,Re)=>{Pe.rotation.set(.7+Math.sin(ie.clock*13+Re)*.35,0,(Re-.5)*.5)}),_.forEach((Pe,Re)=>{const Ge=Re===0?-1:1;D.set(Ge*.13,xe,0);const nt=ie.air>.05&&!Le?.18:0;if(P.set(Ge*(.4+nt),.09+nt*.7,Ge*-.12),Le){const O=Math.sin(ie.clock*22+Ge)*.3*(1-He);P.set(Ge*(.42+O),.12+(1-He)*.1+O*.5,-.62*He-.1)}I.set(Ge*.75,.15,-.65).normalize(),Pe.set(D,P,I,.84),U[Re].position.copy(P),U[Re].rotation.set(Le?He*1.1:0,-Ge*.45,0)}),l.updateMatrixWorld(!0);const ye=Math.sin(ie.clock*7),Qe=ie.moon!==null&&!Le;Y+=((Qe?1:0)-Y)*Math.min(1,oe*12),V.set(.62+ye*.12,2.05+Math.abs(ye)*.12,.05),ie.moon&&Qe&&(fa.copy(ie.moon),l.worldToLocal(fa),V.lerp(fa.clampLength(0,3),Y)),Le&&V.set(.5+He*.1,xe+.75*(1-He)+.05,.35*He+ye*.2*(1-He)),H.lerp(V,Math.min(1,oe*20)),w.forEach((Pe,Re)=>{const Ge=Re===0?-1:1;X.set(Ge*.27,.56,0).applyMatrix4(u.matrix),Ge>0?B.copy(H):Le?B.set(-.6,xe+.75*(1-He)+.05,.35*He-ye*.2*(1-He)):ie.mode==="won"?B.set(-.6,2.05+Math.abs(ye)*.12,0):B.set(-.72+ie.tiltX*.2,1.15+ie.tiltX*.5+ye*.05,-.12),I.set(Ge*.8,-.5,.2).normalize(),Pe.set(X,B,I,.78),C[Re].position.copy(B)}),R.copy(H),l.localToWorld(R),N.set(0,.95,0),u.localToWorld(N)}}}function mR(t){const e=new st({map:t.dots,bumpMap:t.weave,bumpScale:.4,roughness:.9}),n=new st({color:15164812,roughness:1,bumpMap:t.weave,bumpScale:1}),i=new st({color:15975330,roughness:.7,bumpMap:t.paper,bumpScale:.25}),r=new st({color:15131628,roughness:.9,bumpMap:t.velvet,bumpScale:1.2}),s=new st({color:16744370,roughness:.5,bumpMap:t.weave,bumpScale:.6}),a=new st({color:2825516,roughness:.35,metalness:.2,bumpMap:t.paper,bumpScale:.1}),o=new st({color:16777215,roughness:.4,bumpMap:t.paper,bumpScale:.1}),l=new Je(15975330),u=new Je(16734780),c=new Ht,f=new Ht;c.add(f);const d=ln(new je(new dr([[.5,-.3],[.47,-.1],[.4,.2],[.36,.38]].map(([P,I])=>new ge(P,I)),18),e)),p=ln(new je(new dr([[.43,.08],[.4,.3],[.34,.52],[.14,.66],[0,.67]].map(([P,I])=>new ge(P,I)),18),n));f.add(d,p);const m=new Ht;m.position.y=.92,m.add(ln(new je(xt([new Ze(.3,18,14),new Ze(.075,10,8).translate(0,-.03,.31)]),i))),m.add(ln(new je(xt([new Ze(.325,16,12,0,Math.PI*2,0,Math.PI*.48).rotateX(-.45),new Ze(.17,12,10).translate(0,.36,-.08)]),r))),m.add(ln(new je(xt([-.2,0,.2].map(P=>new gt(.065,.065,.17,10).rotateZ(Math.PI/2).translate(P,.27-Math.abs(P)*.35,.19))),s))),m.add(new je(xt([-1,1].map(P=>new Ze(.095,12,10).scale(1,1,.5).translate(P*.12,.05,.265))),o));const y=new je(xt([-1,1].map(P=>new Ze(.036,8,6).translate(P*.115,.04,.32))),a);m.add(y),m.add(new je(xt([...[-1,1].map(P=>new Yi(.115,.02,6,18).translate(P*.125,.05,.31)),...[-1,1].map(P=>new ri(.17,.045,.04).rotateZ(P*.5).translate(P*.12,.19,.31))]),a));const v=new je(new Ze(.09,10,8).scale(1.1,.7,.4),a);v.position.set(0,-.15,.265),m.add(v),f.add(m);const h=[-1,1].map(()=>new ac(i,.085)),g=[-1,1].map(()=>new ac(n,.09)),x=[-1,1].map(()=>ln(new je(new Ze(.14,12,8).scale(.9,.6,1.5),s))),M=[-1,1].map(()=>ln(new je(new Ze(.09,10,8),i)));for(const P of[...h,...g])P.addTo(c);c.add(...x,...M);const E=xn(),T=xn(0,.85,-2.9),_=xn(),w=xn(),U=xn(),C=xn(),R=xn();let N=0;const D={group:c,head:E,fists:T,carried:0,pose(P,I){const X=I.wind*I.wind*(3-2*I.wind),B=I.x+(I.mode==="ride"?I.side*(X*1.7+I.heave*.7):0);N+=(B-N)*Math.min(1,P*14);const V=I.mode==="won"?Math.min(1,I.after/.5):0,H=I.mode==="fallen"?1-Math.exp(-I.after*2.6):0;D.carried=H*5.4+(I.mode==="ride"?I.heave*.32:0);const Y=I.mode==="fallen"&&I.after>.7?Math.abs(Math.sin(I.after*8))*.4:0,$=Math.min(1,I.speed/6)*(1-V),de=I.clock*(11+I.speed*.7),Fe=I.mode==="ride"?X*.2:0;c.position.set(N,I.hop+Y+Math.abs(Math.sin(de))*.07*$,-sc-D.carried),c.rotation.set(-V*.35,Math.sin(de)*.06*$,-I.side*I.heave*.25);const ne=.62-Fe-V*.4;f.position.y=ne,f.rotation.set(-.16-X*.2-Math.min(1,I.heave)*.55,0,I.wind>0?Math.sin(I.clock*30)*.05*X+I.side*X*.2:0),m.rotation.set(I.mode==="ride"?.18+X*.2:-.1,0,Math.sin(de*.5)*.08);const ve=I.mode==="ride"?X*.34+Math.sin(I.clock*34)*X*.05:Y*.4;m.scale.set(1+ve,1+ve*.8,1+ve);const be=Math.max(X,Math.min(1,I.heave),Y*2,V*(.6+Math.sin(I.clock*9)*.4));v.scale.set(1,.5+be*1.5,1),i.color.copy(l).lerp(u,Math.min(1,Math.max(X,I.heave*.7))*.75),f.updateMatrix(),h.forEach((oe,ie)=>{const Le=ie===0?-1:1;_.set(Le*.16,ne-.15,0);const Oe=Math.sin(de+(ie===0?0:Math.PI));w.set(Le*(.19+X*.12),.08+Math.max(0,Oe)*.24*$,Math.cos(de+(ie===0?0:Math.PI))*.3*$+X*.15),V>0&&w.set(Le*(.2+V*.2),.08+V*.3,V*.75),U.set(0,.1,1),oe.set(_,w,U,.56),x[ie].position.copy(w),x[ie].rotation.set(-V*1.2,Le*.2,0)});const we=I.mode==="fallen"?H*.75+Y*.6:X*-.22+Math.min(1,I.heave)*.22-V*.62;g.forEach((oe,ie)=>{const Le=ie===0?-1:1;C.set(Le*.33,.5,.04).applyMatrix4(f.matrix),R.set(Le*.3,.85+we,sc-3),U.set(Le,-.3,0).normalize(),oe.set(C,R,U,.8),M[ie].position.copy(R)}),c.updateMatrixWorld(!0),T.set(N,.85+we+c.position.y,-3-D.carried),E.set(0,1.45,0),f.localToWorld(E)}};return D}const Of=3,Xg=4,gR=4.2,g1=21,vR=[{act:1,ahead:5.6,size:1.12,top:5208650,skirt:7031340,skin:15381388,hair:15855592,shoe:6042656,style:"bald",trousers:!0},{act:2,ahead:7.2,size:.95,top:15775308,skirt:4157360,skin:10183744,hair:14276064,shoe:16246527,style:"curls",trousers:!1},{act:2,ahead:8.5,size:1.05,top:14174047,skirt:3814216,skin:15911332,hair:9407136,shoe:2827320,style:"cap",trousers:!0},{act:2,ahead:9.8,size:.9,top:10121168,skirt:15982516,skin:16111549,hair:11061247,shoe:16744370,style:"curls",trousers:!1},{act:2,ahead:11.1,size:1.08,top:3122074,skirt:8006220,skin:7226668,hair:16052983,shoe:16765788,style:"bun",trousers:!1},{act:2,ahead:12.4,size:.98,top:15764044,skirt:3428462,skin:14262388,hair:15131628,shoe:3809848,style:"bald",trousers:!0}],kf=.62,Yg=(t,e)=>new dr(t.map(([n,i])=>new ge(n,i)),e);function qg(t,e){const n=e?28:14,i=2825516,r=[Ke(Yg(t.trousers?[[.02,-.22],[.36,-.2],[.41,0],[.38,.22]]:[[.54,-.32],[.48,-.1],[.4,.2],[.36,.38]],n),t.skirt),Ke(Yg([[.43,.06],[.41,.3],[.34,.52],[.14,.66],[0,.67]],n),t.top),Ke(new Ze(.3,n,e?20:10).translate(0,.92,0),t.skin),Ke(new Ze(.08,10,8).translate(0,.89,.31),t.skin)];for(const s of[-1,1])r.push(Ke(new Ze(.095,12,8).scale(1,1,.5).translate(s*.12,.97,.265),16777215),Ke(new Ze(.038,8,6).translate(s*.115,.96,.32),i),Ke(new Yi(.115,.02,6,16).translate(s*.125,.97,.31),i),Ke(new ri(.17,.05,.04).rotateZ(s*.5).translate(s*.12,1.12,.31),t.style==="bald"?t.hair:i));if(t.style==="bald")for(const s of[-1,1])r.push(Ke(new ll(.055,.14,3,8).rotateZ(Math.PI/2+s*.4).translate(s*.1,.82,.31),t.hair),Ke(new Ze(.12,10,8).translate(s*.27,.95,-.04),t.hair));else{if(r.push(Ke(new Ze(.325,n,10,0,Math.PI*2,0,Math.PI*.48).rotateX(-.45).translate(0,.92,0),t.hair)),t.style==="bun"&&r.push(Ke(new Ze(.17,12,10).translate(0,1.28,-.08),t.hair)),t.style==="curls")for(let s=0;s<7;s+=1)r.push(Ke(new Ze(.12,8,6).translate(Math.cos(s/6*Math.PI)*.27,.98+Math.sin(s/6*Math.PI)*.25,.02),t.hair));t.style==="cap"&&r.push(Ke(new gt(.27,.33,.12,14).translate(0,1.2,0),t.top),Ke(new gt(.2,.2,.03,12).translate(0,1.16,.26),t.top))}if(e){for(const s of[-.2,0,.2])r.push(Ke(new gt(.065,.065,.17,12).rotateZ(Math.PI/2).translate(s,1.19-Math.abs(s)*.35,.19),16744370));for(let s=0;s<11;s+=1){const a=s/10*Math.PI;r.push(Ke(new Ze(.045,8,6).translate(Math.cos(a)*.24,.64-Math.sin(a)*.12,.12+Math.sin(a)*.2),16774358))}}return xt(r)}function _R(){const e=[Ke(new Ze(.62,18,12).scale(1,.95,1.5).translate(0,.35,-.35),7025689),Ke(new Ze(.52,14,10).translate(0,.72,.2),5515023),Ke(new Ze(.4,14,10).scale(1,1,1.15).translate(0,.55,.85),7025689),Ke(new Ze(.27,12,9).scale(1.15,.8,.9).translate(0,.36,1.2),15251354),Ke(new Yi(.12,.03,6,16).translate(0,.25,1.42),16761402),Ke(new ri(1.3,.06,.9).translate(0,.95,-.45),12722218),Ke(new Ze(.22,10,8).translate(0,.98,.8),3873804)];for(const n of[-1,1]){const i=new im(new em(new z(n*.25,.85,.85),new z(n*.95,.85,.9),new z(n*1,1.4,1)),10,.085,7);e.push(Ke(i,16774358),Ke(new bc(.085,.24,7).translate(n*1,1.5,1.01),16774358),Ke(new Ze(.1,10,8).translate(n*.17,.68,1.2),16777215),Ke(new Ze(.05,8,6).translate(n*.16,.67,1.29),1707272),Ke(new ri(.24,.06,.05).rotateZ(n*.5).translate(n*.18,.82,1.24),1707272),Ke(new Ze(.05,6,5).translate(n*.11,.4,1.43),5515023),Ke(new Ze(.14,8,6).scale(1.6,.6,.7).translate(n*.45,.66,.75),7025689))}return xt(e)}function $g(t,e,n,i){return xt([Ke(new gt(e,e*.8,t,9).translate(0,-t/2,0),n),Ke(new Ze(e*1.6,10,7).scale(.9,.65,1.5).translate(0,-t+.02,e*.7),i)])}function xR(t,e){const n=new Ht,i=new st({vertexColors:!0,roughness:.85,bumpMap:t.weave,bumpScale:.5}),r=new st({color:3804956,roughness:.6,bumpMap:t.paper,bumpScale:.1}),s=new st({color:14267242,roughness:1,bumpMap:t.weave,bumpScale:1.2}),a=new Ze(.09,10,8).scale(1.1,.7,.4),o=new gt(.05,.05,1,7).translate(0,.5,0),l=(v,h=i)=>{const g=new je(v,h);return g.castShadow=!0,g.frustumCulled=!1,g},u={act:Xg,ahead:g1,size:gR,top:15164812,skirt:8015792,skin:15975330,hair:15855606,shoe:16744370,style:"bun",trousers:!1},c=(v,h,g,x,M,E)=>{const T=new Ht,_=new Ht;_.position.y=g,_.add(l(h));let w=null,U=null;const C=[];if(x){w=l(a,r),w.position.set(0,.76,.275),U=l(xt([-1,1].flatMap(N=>[Ke(new gt(.075,.1,.72,9).rotateX(Math.PI/2).rotateY(-N*.35).translate(N*.2,0,.36),v.top),Ke(new Ze(.1,10,8).translate(N*.08,0,.74),v.skin)]))),U.position.set(0,.42,.08),_.add(w,U);for(const N of[-1,1]){const D=l($g(.55,.095,v.trousers?v.skirt:v.skin,v.shoe));D.position.set(N*.17,kf-.02,0),C.push(D)}}else for(const N of[-.95,.35])for(const D of[-1,1]){const P=l($g(.85,.13,v.skirt,v.shoe));P.position.set(D*.34,.88,N),C.push(P)}T.add(_,...C),T.scale.setScalar(v.size),T.visible=!1;const R=l(o,s);return R.visible=!1,n.add(T,R),{look:v,group:T,body:_,mouth:w,legs:C,arms:U,rope:R,here:0,x:0,from:0,lastStep:0,down:!1,hold:M,reach:E}},f=vR.map(v=>c(v,qg(v,!1),kf,!0,.98,.8));f.push(c({act:Of,ahead:15.2,size:1.25,top:0,skirt:5515023,skin:0,hair:0,shoe:1707272,style:"bald",trousers:!1},_R(),.75,!1,1.02,1.4)),f.push(c(u,qg(u,!0),kf,!0,.98,.8)),f.forEach((v,h)=>{v.from=h%2===0?-1:1});const d=new z(0,1,0),p=new z,m=new z,y=new z;return{group:n,clear(){for(const v of f)v.here=0,v.down=!1,v.group.visible=!1,v.rope.visible=!1},pose(v,h){const g=h.wind*h.wind*(3-2*h.wind),x=Math.min(1.2,h.heave);let M=h.nanaX;p.set(h.nanaX,.95,-sc-h.carried-.25),f.forEach((E,T)=>{if(h.act<E.look.act)return;const _=E.look.act===Xg,w=E.here===0;E.here=Math.min(1,E.here+v/(_?.6:.5+T%5*.09));const U=M+(h.mode==="ride"?h.side*g*.28:0);w&&(E.x=U),E.x+=(U-E.x)*Math.min(1,v*12),M=E.x;const C=1-E.here,R=-E.look.ahead-h.carried*(_?.5:1)-x*.35,N=_?.42:E.look.act===Of?.8:1,D=(h.clock*(11+h.speed*.6)+T*1.7)*N,P=h.mode==="won"?Math.min(1,Math.max(0,h.after-.12-T*.09)/(_?.6:.32)):0,I=Math.min(1,h.speed/6)*(1-P),X=h.mode==="fallen"&&h.after>.5?Math.abs(Math.sin(h.after*(_?5:8)+T))*.45:0,B=E.x+(_?0:C*C*E.from*8)+(_||T===0?0:(T%2===0?-.5:.5)*(E.look.act===Of?0:1)),V=_?C*(2-C)*12:Math.sin(E.here*Math.PI)*.8;if(E.group.visible=!0,E.group.position.set(B,V+(_?0:h.hop(R))+X*E.look.size+Math.abs(Math.sin(D))*.08*I*E.look.size,R),E.group.rotation.set(-P*P*1.5,Math.sin(D)*.06*I,-h.side*(g*.16+x*.2)),E.body.rotation.set(-.14-g*.2-x*.42,0,h.wind>0?Math.sin(h.clock*30+T)*.04*g:0),E.mouth&&E.mouth.scale.set(1,.5+Math.max(g,x,X*2,P)*1.9,1),E.arms&&(E.arms.rotation.x=h.mode==="fallen"?-X*2.4:.1-g*.1+E.body.rotation.x*-.6-P*.6),E.legs.forEach((Y,$)=>{Y.rotation.x=Math.sin(D+($%3===0?0:Math.PI))*.75*I-P*.7}),_){E.here>=1&&!E.down&&h.mode!=="won"&&(E.down=!0,E.lastStep=Math.floor(D/Math.PI),e("land",B,R));const Y=Math.floor(D/Math.PI);E.down&&h.mode==="ride"&&Y!==E.lastStep&&(E.lastStep=Y,e("step",B,R)),h.mode==="won"&&P>=1&&E.down&&(E.down=!1,e("topple",B,R-4))}m.set(B,E.group.position.y+E.hold*E.look.size,R+E.reach*E.look.size),y.subVectors(m,p);const H=y.length();E.rope.visible=P<.3&&h.mode!=="fallen"&&E.here>.75,E.rope.position.copy(p),E.rope.scale.set(1,H,1),E.rope.quaternion.setFromUnitVectors(d,y.divideScalar(Math.max(.01,H))),p.set(B,E.group.position.y+.95*E.look.size,R-.25*E.look.size)})}}}function gs(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Tn(t,e,n,i,r){const s=t.canvas2d(e,n),a=s.getContext("2d");a&&r(a,e,n);const o=new aw(s);return i&&(o.colorSpace=Zn),o.wrapS=qo,o.wrapT=qo,o.anisotropy=t.quality==="low"?1:8,o}const MR=new Map([["R",["11110","10001","10001","11110","10100","10010","10001"]],["U",["10001","10001","10001","10001","10001","10001","01110"]],["G",["01110","10001","10000","10111","10001","10001","01110"]],["O",["01110","10001","10001","10001","10001","10001","01110"]],["D",["11110","10001","10001","10001","10001","10001","11110"]],["N",["10001","11001","11001","10101","10011","10011","10001"]],["A",["01110","10001","10001","11111","10001","10001","10001"]],["H",["10001","10001","10001","11111","10001","10001","10001"]],["Y",["10001","10001","01010","00100","00100","00100","00100"]],["I",["11111","00100","00100","00100","00100","00100","11111"]],["K",["10001","10010","10100","11000","10100","10010","10001"]],["F",["11111","10000","10000","11110","10000","10000","10000"]],["1",["00100","01100","00100","00100","00100","00100","01110"]],["0",["01110","10001","10011","10101","11001","10001","01110"]],["E",["11111","10000","10000","11110","10000","10000","11111"]]]);function oc(t,e,n,i,r,s){for(let a=0;a<t.length;a+=1){const o=MR.get(t[a]);if(o)for(let l=0;l<o.length;l+=1)for(let u=0;u<5;u+=1)o[l][u]==="1"&&s(e+(a*6+u)*i,n+l*r)}}const nu="#b3202e",is="#1f3563",rs="#f3dfb4",Qa="#e2a13b";function yR(t,e,n){const i=n*.055;t.clearRect(0,0,e,n),t.fillStyle=rs;for(let f=2;f<e;f+=12)t.fillRect(f,0,7,i+2),t.fillRect(f,n-i-2,7,i+2);t.save(),t.translate(0,i);const r=n-i*2;t.fillStyle=is,t.fillRect(0,0,e,r);const s=(f,d)=>{t.fillStyle=d,t.fillRect(f,f,e-f*2,r-f*2)};s(12,Qa),s(20,is);const a=(f,d,p,m)=>{t.fillStyle=m,t.beginPath(),t.moveTo(f,d-p),t.lineTo(f+p,d),t.lineTo(f,d+p),t.lineTo(f-p,d),t.closePath(),t.fill()};for(let f=48;f<r-30;f+=44)for(const d of[46,e-46])a(d,f,19,nu),a(d,f,9,rs);for(let f=90;f<e-60;f+=44)for(const d of[46,r-46])a(f,d,19,nu),a(f,d,9,rs);s(72,Qa),s(79,nu);const o=e/2,l=r*.33;for(const[f,d]of[[168,Qa],[156,is],[122,rs],[108,nu]]){t.fillStyle=d;for(let p=0;p<6;p+=1){const m=f*(1-p/6),y=f*1.45*((p+1)/6);t.fillRect(o-m,l-y,m*2,y*2)}}t.fillStyle=rs,t.beginPath(),t.moveTo(o-24,l-34),t.lineTo(o+24,l-34),t.lineTo(o+13,l+44),t.lineTo(o-13,l+44),t.closePath(),t.fill(),t.strokeStyle=rs,t.lineWidth=13,t.lineCap="round",t.beginPath(),t.moveTo(o-18,l-26),t.quadraticCurveTo(o-72,l-22,o-82,l-68),t.moveTo(o+18,l-26),t.quadraticCurveTo(o+72,l-22,o+82,l-68),t.stroke(),a(o-12,l-12,6,is),a(o+12,l-12,6,is);for(const f of[130])for(const d of[112,e-112])a(d,f,24,Qa),a(d,f,13,is);const u=r*.6;t.fillStyle=Qa,t.fillRect(79,u-10,e-158,r-79-u+10),t.fillStyle=is,t.fillRect(79,u,e-158,r-79-u),t.fillStyle=rs,oc("RUG",o-8.5*17,u+12,17,13,(f,d)=>t.fillRect(f,d,17.5,13.5)),oc("RODEO",o-14.5*11.4,u+116,11.4,15,(f,d)=>t.fillRect(f,d,12,15.5)),t.restore();const c=gs(5);for(let f=i;f<n-i;f+=3)t.fillStyle=`rgba(${c()<.5?"0,0,0":"255,240,210"},${(c()*.13).toFixed(3)})`,t.fillRect(0,f,e,2)}function Kg(t,e,n,i){const r=gs(11),s=e/8;t.fillStyle=i?"#222":"#3a1d10",t.fillRect(0,0,e,n);const a=(o,l,u,c,f,d)=>{for(const p of[-e,0,e])for(const m of[-n,0,n])if(!(o+p>e||o+p+u<0||l+m>n||l+m+c<0)){if(i){const y=Math.round(150+f*60);t.fillStyle=`rgb(${y},${y},${y})`}else t.fillStyle=`hsl(${(22+f*8).toFixed(1)},${(52+f*8).toFixed(1)}%,${(25+f*14).toFixed(1)}%)`;t.fillRect(o+p+1.5,l+m+1.5,u-3,c-3),t.fillStyle=i?"rgba(0,0,0,.12)":"rgba(30,10,0,.14)";for(const y of d)u>c?t.fillRect(o+p+3,l+m+y*c,u-6,1.4):t.fillRect(o+p+y*u,l+m+3,1.4,c-6)}};for(let o=0;o<8;o+=1)for(let l=0;l<2;l+=1){const u=(o+l*4)%8*s,c=()=>[.2+r()*.1,.45+r()*.1,.7+r()*.15];a(u,o*s,s*2,s,r(),c()),a(u+s*2,o*s,s,s*2,r(),c())}}function SR(t){const e=(i,r,s)=>{i.fillStyle="#4a1836",i.fillRect(0,0,r,s),i.fillStyle="#5f2145";for(let o=0;o<4;o+=1)o%2===0&&i.fillRect(o*r/4,0,r/4,s);const a=(o,l,u)=>{i.fillStyle="#8f3f5d";for(let c=0;c<6;c+=1)i.save(),i.translate(o,l),i.rotate(c/6*Math.PI*2),i.beginPath(),i.ellipse(0,-u*.55,u*.17,u*.4,0,0,Math.PI*2),i.fill(),i.restore();i.fillStyle="#c98a4a",i.beginPath(),i.arc(o,l,u*.16,0,Math.PI*2),i.fill()};a(r*.125,s*.25,r*.12),a(r*.625,s*.25,r*.12),a(r*.375,s*.75,r*.12),a(r*.875,s*.75,r*.12)},n=(i,r,s)=>(a,o,l)=>{const u=gs(s),c=a.createImageData(o,l);for(let f=0;f<o*l;f+=1){const d=i+(u()-.5)*r;c.data[f*4]=d,c.data[f*4+1]=d,c.data[f*4+2]=d,c.data[f*4+3]=255}a.putImageData(c,0,0)};return{parquet:Tn(t,512,512,!0,(i,r,s)=>Kg(i,r,s,!1)),parquetBump:Tn(t,512,512,!1,(i,r,s)=>Kg(i,r,s,!0)),wallpaper:Tn(t,512,256,!0,e),rug:Tn(t,512,896,!0,yR),weave:Tn(t,128,128,!1,(i,r,s)=>{i.fillStyle="#777",i.fillRect(0,0,r,s);for(let a=0;a<s;a+=8)for(let o=0;o<r;o+=8)i.fillStyle=(o+a)/8%2===0?"#c8c8c8":"#4c4c4c",i.fillRect(o+1,a+1,6,6)}),wax:Tn(t,256,256,!1,(i,r,s)=>{const a=gs(23);i.fillStyle="#666",i.fillRect(0,0,r,s);for(let o=0;o<26;o+=1){const l=a()*r,u=a()*s,c=4+a()*7,f=40+a()*120;for(const d of[-r,0,r])for(const p of[0,s]){const m=i.createLinearGradient(l+d-c,0,l+d+c,0);m.addColorStop(0,"rgba(110,110,110,0)"),m.addColorStop(.5,"rgba(225,225,225,.8)"),m.addColorStop(1,"rgba(110,110,110,0)"),i.fillStyle=m,i.fillRect(l+d-c,u+p-f,c*2,f)}}}),waxGlow:Tn(t,8,256,!1,(i,r,s)=>{const a=i.createLinearGradient(0,0,0,s);a.addColorStop(0,"#ffffff"),a.addColorStop(.12,"#a8a8a8"),a.addColorStop(.4,"#4a4a4a"),a.addColorStop(1,"#242424"),i.fillStyle=a,i.fillRect(0,0,r,s)}),paper:Tn(t,128,128,!1,n(190,90,31)),stripes:Tn(t,64,64,!0,(i,r,s)=>{i.fillStyle="#f4ecd9",i.fillRect(0,0,r,s),i.fillStyle="#4b82c4";for(let a=0;a<r;a+=16)i.fillRect(a,0,7,s)}),dots:Tn(t,128,128,!0,(i,r,s)=>{i.fillStyle="#8a63b8",i.fillRect(0,0,r,s),i.fillStyle="#f7e6ff";for(const[a,o]of[[32,32],[96,96]])i.beginPath(),i.arc(a,o,13,0,Math.PI*2),i.fill()}),velvet:Tn(t,256,64,!1,(i,r,s)=>{for(let a=0;a<r;a+=1){const o=Math.round(130+Math.sin(a/r*Math.PI*16)*90+Math.sin(a/r*Math.PI*6)*30);i.fillStyle=`rgb(${o},${o},${o})`,i.fillRect(a,0,1,s)}}),night:Tn(t,128,256,!0,(i,r,s)=>{const a=i.createLinearGradient(0,0,0,s);a.addColorStop(0,"#0d1c4a"),a.addColorStop(1,"#3d4f9a"),i.fillStyle=a,i.fillRect(0,0,r,s);const o=gs(77);i.fillStyle="#dfe8ff";for(let l=0;l<42;l+=1)i.fillRect(o()*r,o()*s*.8,1.6,1.6);i.fillStyle="#c99a4c";for(const l of[0,r/2-3,r-6])i.fillRect(l,0,6,s);for(let l=0;l<s;l+=50)i.fillRect(0,l,r,5)}),sign:Tn(t,1024,192,!0,(i,r,s)=>{i.fillStyle="#e0a744",i.fillRect(0,0,r,s),i.fillStyle="#5a0f1e",i.fillRect(9,9,r-18,s-18);const a=18;oc("RUG RODEO",(r-53*a)/2,(s-7*a)/2,a,a,(o,l)=>{i.fillStyle="#b5631d",i.beginPath(),i.arc(o+a/2,l+a/2,9.4,0,Math.PI*2),i.fill(),i.fillStyle="#fff0b8",i.beginPath(),i.arc(o+a/2,l+a/2,7.6,0,Math.PI*2),i.fill()})}),placards:Tn(t,512,1024,!0,(i,r,s)=>{const a=[["GO NANA","#fff4d6","#b3202e"],["HER RUG","#ffd35c","#2a0f1c"],["YOINK","#fff4d6","#1c6b34"],["OOF 10","#ffb7d3","#2a0f1c"]];a.forEach(([o,l,u],c)=>{const f=c*s/a.length,d=s/a.length,p=Math.min(15,(r-60)/(o.length*6-1));i.fillStyle=u,i.fillRect(0,f,r,d),i.fillStyle=l,i.fillRect(12,f+12,r-24,d-24),i.fillStyle=u,oc(o,(r-(o.length*6-1)*p)/2,f+(d-7*p*1.5)/2,p,p*1.5,(m,y)=>i.fillRect(m,y,p+.5,p*1.5+.5))})}),glow:Tn(t,128,128,!0,(i,r,s)=>{const a=i.createRadialGradient(r/2,s/2,0,r/2,s/2,r/2);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.3,"rgba(255,255,255,.35)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(0,0,r,s)})}}function wR(t){const e=new Kp,n=(s,a,o,l,u,c,f,d=Xr)=>{const p=new ol({side:d});p.color.setRGB(u,c,f);const m=new je(new Ze(l,16,10),p);m.position.set(s,a,o),e.add(m)};n(0,0,0,30,.13,.07,.1,Nn),n(-13,6,-4,3,1.2,8,2),n(13,6,4,3,9,1.6,1),n(0,16,0,4,7,5,3);const i=new tl(t.renderer),r=i.fromScene(e,.05).texture;return i.dispose(),r}const nn=24,Bf=5,Zg=24,An=9.8,wr=10,ja=7.9,zf=6.4,Hs=6.6,ER=new Je(.35,1,.42),TR=new Je(1,.3,.2);function Jg(t,e){const n=[new ge(0,0),new ge(e*1.25,0),new ge(e*1.12,.18)];for(let l=1;l<12;l+=1)n.push(new ge(e*(1+Math.sin(l*1.9)*.035),.18+(t-.35)*(l/12)));n.push(new ge(e*1.05,t-.1),new ge(e*.92,t),new ge(e*.5,t-.12),new ge(0,t-.16));const i=new dr(n,20),r=i.attributes.uv,s=i.attributes.position;for(let l=0;l<r.count;l+=1)r.setXY(l,r.getX(l)*2,s.getY(l)/t);const a=[i],o=gs(9);for(let l=0;l<9;l+=1){const u=l/9*Math.PI*2+o()*.4,c=.4+o()*1.5,f=new ll(.075+o()*.05,c,3,7);f.translate(Math.cos(u)*e*.99,t-.1-c/2,Math.sin(u)*e*.99);const d=f.attributes.uv,p=f.attributes.position;for(let m=0;m<d.count;m+=1)d.setXY(m,.5,p.getY(m)/t);a.push(f)}return xt(a)}function AR(){const t=[[0,0],[.16,.12],[.21,.3],[.16,.58],[.07,.88],[0,1.12]].map(([e,n])=>new ge(e,n));return new dr(new tm(t).getPoints(14).map(e=>new ge(Math.max(0,e.x),e.y)),12)}function ss(t,e,n,i,r,s,a=0){return new ri(t,e,n).rotateY(a).translate(i,r,s)}function bR(t,e){const n=new Ht,i=new Ht;n.add(i);const r=new Tt,s=(Z,Be,G="none")=>{const J=new Ka(Z,Be,Bf);for(let A=0;A<Bf;A+=1)J.setMatrixAt(A,r.makeTranslation(0,0,Zg-A*nn));return J.frustumCulled=!1,J.castShadow=G==="cast",J.receiveShadow=G!=="none",i.add(J),J},a=new st({map:e.parquet,bumpMap:e.parquetBump,bumpScale:.7,roughness:.42}),o=new st({map:e.wallpaper,bumpMap:e.weave,bumpScale:.3,roughness:.8,side:Qn}),l=new st({color:5057052,bumpMap:e.parquetBump,bumpScale:.4,roughness:.6}),u=new st({color:14722884,metalness:.75,roughness:.32,bumpMap:e.paper,bumpScale:.2}),c=new st({color:10256246,roughness:.85,bumpMap:e.paper,bumpScale:.4}),f=new st({color:3808308,roughness:.95,bumpMap:e.paper,bumpScale:.4}),d=new st({color:10231603,bumpMap:e.velvet,bumpScale:5,roughness:.85}),p=new st({map:e.night,emissiveMap:e.night,emissive:16777215,emissiveIntensity:.75,roughness:.25}),m=(Z,Be)=>new st({color:Z,emissive:Be,emissiveMap:e.waxGlow,emissiveIntensity:.95,roughness:.38,bumpMap:e.wax,bumpScale:1.6}),y=m(2068284,3133519),v=m(12722218,16726568),h=new ol({color:new Je(3.6,2,.6)}),g=new st({color:1774096,roughness:1,bumpMap:e.paper}),x=new bi(An*2,nn).rotateX(-Math.PI/2).translate(0,0,-nn/2),M=x.attributes.uv;for(let Z=0;Z<M.count;Z+=1)M.setXY(Z,M.getX(Z)*5,M.getY(Z)*6);s(x,a,"receive"),s(new bi(An*2,nn).rotateX(Math.PI/2).translate(0,wr,-nn/2),f);const E=[],T=[],_=[],w=[],U=[],C=[];for(const Z of[-1,1]){const Be=new bi(nn,wr-1.5).rotateY(-Z*Math.PI/2).translate(Z*An,1.5+(wr-1.5)/2,-nn/2),G=Be.attributes.uv;for(let J=0;J<G.count;J+=1)G.setXY(J,G.getX(J)*4,G.getY(J)*3);E.push(Be),T.push(ss(.3,1.5,nn,Z*(An-.05),.75,-nn/2)),_.push(ss(.4,.12,nn,Z*(An-.1),1.55,-nn/2),ss(.45,.3,nn,Z*(An-.15),wr-.35,-nn/2),ss(.35,.16,nn,Z*(An-.1),.08,-nn/2));for(const J of[0,1]){const A=-J*12;w.push(new gt(.42,.5,wr-1,14).translate(Z*(An-.1),wr/2,A)),_.push(new gt(.62,.45,.5,14).translate(Z*(An-.1),wr-.8,A),new gt(.55,.66,.5,14).translate(Z*(An-.1),.25,A));const S=A-6;U.push(new bi(3,5).rotateY(-Z*Math.PI/2).translate(Z*(An-.06),4.7,S));for(const q of[-1,1])C.push(new gt(.42,.62,5.9,10,1).scale(.55,1,1.15).translate(Z*(An-.3),4.6,S+q*1.75));C.push(ss(.5,.9,5,Z*(An-.3),7.6,S)),_.push(ss(.56,.14,5.1,Z*(An-.3),7.15,S))}}for(const Z of[0,-12])_.push(ss(An*2,.22,.5,0,wr-.1,Z));const R=[];for(const[Z,Be]of[[1.5,9],[.85,9.35]]){_.push(new Yi(Z,.06,6,28).rotateX(Math.PI/2).translate(0,Be,-12));for(let G=0;G<10;G+=1)R.push(new Ze(.085,8,6).scale(1,1.7,1).translate(Math.cos(G/10*Math.PI*2)*Z,Be+.2,-12+Math.sin(G/10*Math.PI*2)*Z))}_.push(new gt(.04,.04,1,6).translate(0,9.5,-12)),s(xt(E),o),s(xt(T),l,"receive"),s(xt(_),u),s(xt(w),c),s(xt(U),p),s(xt(C),d),s(xt(R),h);const N=new bi(9.4,1.76,20,1),D=N.attributes.position;for(let Z=0;Z<D.count;Z+=1){const Be=D.getX(Z)/4.7;D.setXYZ(Z,D.getX(Z),D.getY(Z)-.9+Be*Be*.35,Be*Be*1.1)}N.computeVertexNormals();const P=s(N,new st({map:e.sign,emissive:16777215,emissiveMap:e.sign,emissiveIntensity:.9,bumpMap:e.paper,bumpScale:.2,roughness:.5,side:Qn})),I=Jg(5.9,.68),X=AR().scale(1.7,1.5,1.7),B=[{x:-ja,z:-6,green:!0},{x:ja,z:-6,green:!1},{x:-ja,z:-18,green:!1},{x:ja,z:-18,green:!0}],V=(Z,Be,G)=>xt(B.filter(J=>G===null||J.green===G).map(J=>Z.clone().translate(J.x,Be,J.z))),H=[!0,!1].map(Z=>[s(V(I,.18,Z),Z?y:v,"cast"),s(V(new gt(.05,.06,.5,6),6.05,Z),g),s(V(X,6.15,Z),h)]);s(V(new gt(1.15,.8,.22,22),.11,null),u,"receive");const Y=[-1,-1,1,1].map(Z=>{const Be=new i1(16777215,0,26,1.3);return n.add(Be),{light:Be,side:Z}}),$=gs(4),de=t.quality==="low"?30:60,Fe=new st({roughness:.85,bumpMap:e.weave,bumpScale:.5}),ne=new st({vertexColors:!0,roughness:.7,bumpMap:e.paper,bumpScale:.2}),ve=new st({color:2365998,roughness:.7,bumpMap:e.weave,bumpScale:.4}),be=new dr([[0,0],[.44,0],[.36,.45],[.23,.85],[.3,1.1],[.24,1.3],[0,1.36]].map(([Z,Be])=>new ge(Z,Be)),12),we=xt([Ke(new Ze(.23,12,9).translate(0,1.55,0),16777215),Ke(new Ze(.05,6,5).translate(0,1.55,.23),16767440),Ke(new Ze(.07,8,6).scale(1,1.25,.5).translate(0,1.44,.195),2756380),...[-1,1].flatMap(Z=>[Ke(new Ze(.034,6,5).translate(Z*.085,1.61,.205),1707282),Ke(new Ze(.075,7,5).translate(Z*.5,1.86,.06),16777215)])]),oe=xt([-1,1].map(Z=>new gt(.055,.08,.82,7).translate(0,.41,0).rotateZ(-Z*.42).translate(Z*.17,1.12,.03))),ie=xt([new gt(.2,.19,.36,12).translate(0,1.92,0),new gt(.32,.32,.035,14).translate(0,1.75,0)]),Le=new Ka(be,Fe,de),Oe=new Ka(we,ne,de),He=new Ka(oe,Fe,de),De=new Ka(ie,ve,de),ce=[],xe=[14174047,4168312,15775308,5926864,15305648,2827320,2827320],Se=[15911332,14262388,10183744,7226668,16111549],L=new Je;for(let Z=0;Z<de;Z+=1){const Be=Z%2===0?-1:1,G=xe[Math.floor($()*xe.length)],A=Math.floor(Z/2)*2.9%(nn*3),S=Math.abs((A+6)%12-0)<1.3||Math.abs((A+6)%12-12)<1.3;ce.push({x:Be*(S?9.1:8.2+$()*.8),z:-A+14,tall:.92+$()*.28,beat:$()*Math.PI*2,hat:G===2827320}),Le.setColorAt(Z,L.setHex(G)),He.setColorAt(Z,L),Oe.setColorAt(Z,L.setHex(Se[Math.floor($()*Se.length)]))}for(const Z of[Le,Oe,He,De])Z.frustumCulled=!1,i.add(Z);const ye=[],Qe=[];[{side:-1,z:-2.6},{side:1,z:-9.4},{side:-1,z:-14.6},{side:1,z:-21.4}].forEach(({side:Z,z:Be},G)=>{const J=new ri(1.9,.95,.05),A=J.attributes.uv;for(let S=0;S<A.count;S+=1)A.setXY(S,A.getX(S),1-(G+1-A.getY(S))/4);ye.push(J.rotateZ(Z*.08).rotateY(-Z*.5).translate(Z*7.9,2.95,Be)),Qe.push(new gt(.035,.035,1.6,6).translate(Z*7.9,1.8,Be-.04))});const Pe=[s(xt(ye),new st({map:e.placards,emissive:16777215,emissiveMap:e.placards,emissiveIntensity:.18,bumpMap:e.paper,bumpScale:.3,roughness:.85})),s(xt(Qe),l)],Re=new Zt,Ge=Jg(Hs,.5),nt=new st({color:1181702,emissive:16734748,emissiveIntensity:2.4,emissiveMap:e.glow,map:e.glow,transparent:!0,depthWrite:!1,roughness:1}),O=new st({vertexColors:!0,roughness:.45,bumpMap:e.paper,bumpScale:.1}),mt=xt([-1,1].flatMap(Z=>[Ke(new Ze(.2,14,10).scale(1,1.2,.5).translate(Z*.21,0,.46),16777215),Ke(new Ze(.085,10,8).translate(Z*.17,-.03,.55),1707282),Ke(new ri(.3,.075,.07).rotateZ(-Z*.45).translate(Z*.23,.34,.5),1707282)])),et=xt([Ke(new Ze(.2,14,10).scale(1,1,.35).translate(0,0,.47),2756380),Ke(new Ze(.12,10,8).scale(1,.6,.35).translate(0,-.09,.51),16744335)]),ct=[0,1,2,3,4,5].map(()=>{const Z=new Ht,Be=new je(Ge,y);Be.castShadow=!0;const G=new je(X,h);G.position.y=Hs-.05;const J=new je(mt,O),A=new je(et,O);J.position.y=Hs*.72,A.position.y=Hs*.72-.52,Z.add(Be,G,J,A);const S=new je(new gt(.85,.6,.16,18).translate(0,.08,0),u),q=new je(new bi(1,1).rotateX(-Math.PI/2),nt);return q.position.y=.02,n.add(Z,S,q),{holder:Z,body:Be,fire:G,look:J,mouth:A,dish:S,mark:q,slot:{shown:null,hitAt:0}}});return{group:n,update(Z,Be,G,J,A,S){const q=G%nn;i.position.z=q;for(let j=0;j<Bf;j+=1){const he=Zg-j*nn-2,me=S===null?99:Math.abs(he+q-S-1),se=Math.max(0,Math.min(1,Math.max(1.5-me/6,(he+q+15)/6)));Re.position.set(0,8.65+se*.75,he),Re.rotation.set(-se*1.45+Math.sin(Be*2+j)*.04,0,0),Re.scale.setScalar(1),Re.updateMatrix(),P.setMatrixAt(j,Re.matrix)}P.instanceMatrix.needsUpdate=!0;const re=1+Math.sin(Be*17)*.05+Math.sin(Be*29)*.04;H.forEach((j,he)=>{const me=1+Math.sin(Be*6.5+he*Math.PI)*(.012+J*.06);for(const se of j)se.scale.y=me;j[2].position.y=(re-1)*1.5});for(const j of Pe)j.position.y=Math.abs(Math.sin(Be*(3+J*4)))*(.08+J*.4);for(let j=0;j<Y.length;j+=1){const{light:he,side:me}=Y[j],se=G+6,ue=Math.floor(se/12)+j%2,_e=se-ue*12,F=ue%2===0==me<0;he.position.set(me*(ja-1.6),6.2,_e),he.color.copy(F?ER:TR);const fe=Math.max(0,1-Math.abs(_e)/12);he.intensity=46*fe*re*(1+A*1.4)}for(let j=0;j<ce.length;j+=1){const he=ce[j],me=Math.abs(Math.sin(Be*(4+J*5)+he.beat))*(.06+J*.42);Re.position.set(he.x,me,he.z),Re.rotation.set(0,he.x<0?Math.PI/2:-Math.PI/2,Math.sin(Be*5+he.beat)*(.05+J*.12)),Re.scale.setScalar(he.tall),Re.updateMatrix(),Le.setMatrixAt(j,Re.matrix),Oe.setMatrixAt(j,Re.matrix),He.setMatrixAt(j,Re.matrix),he.hat?Re.position.y+=J*me*1.6:Re.scale.setScalar(.001),Re.updateMatrix(),De.setMatrixAt(j,Re.matrix)}Le.instanceMatrix.needsUpdate=!0,Oe.instanceMatrix.needsUpdate=!0,He.instanceMatrix.needsUpdate=!0,De.instanceMatrix.needsUpdate=!0},candles(Z,Be,G,J){const A=Be.filter(S=>S.at-G>-12&&S.at-G<70).slice(0,ct.length);ct.forEach((S,q)=>{const re=A.length>q?A[q]:null;if(S.holder.visible=re!==null,S.dish.visible=re!==null,S.mark.visible=re!==null&&re.tipping&&!re.passed,!re)return;const j=G-re.at,he=re.landed?0:Math.sin(Z*21)*(re.tipping?.03:0);S.holder.position.set(re.side*zf,.12+re.fall*.36,j),S.holder.rotation.z=re.side*(re.fall*(Math.PI/2)+he),S.slot.shown!==re&&(S.slot.shown=re,S.slot.hitAt=Z-9),re.landed||(S.slot.hitAt=Z);const me=Z-S.slot.hitAt,se=re.landed?Math.exp(-me*5)*Math.cos(me*24)*.2:0;S.holder.scale.set(1-se*1.6,1+se,1+se),S.dish.position.set(re.side*zf,0,j),S.body.material=re.side<0?y:v,S.fire.visible=!re.landed;const ue=re.landed?.35:re.tipping?1.25:.7;S.look.scale.set(ue>1?1.15:1,ue,1);const _e=re.landed?.25:re.tipping?1.1+Math.sin(Z*26)*(J?0:.25)+re.fall*.6:.3;S.mouth.scale.set(re.landed?1.3:.8+_e*.25,_e,1),S.mark.position.set(re.side*(zf-Hs/2),.02,j);const F=J?1:.75+Math.sin(Z*18)*.25;S.mark.scale.set(Hs*1.45,1,4.4*F)})}}}const RR=9,CR=10;function PR(){const t=new nm;t.absarc(0,0,.62,Math.PI*.32,Math.PI*1.68,!1),t.absarc(.3,0,.525,Math.PI*1.58,Math.PI*.42,!0),t.closePath();const e=new Rc(t,{depth:.09,bevelEnabled:!0,bevelSize:.03,bevelThickness:.025,bevelSegments:2,curveSegments:20});return e.translate(0,0,-.045),e}function LR(t){const e=new Ht,n=new st({color:16773316,emissive:16767370,emissiveIntensity:.28,roughness:.85,bumpMap:t.paper,bumpScale:.8}),i=new st({color:16761402,emissive:16751900,emissiveIntensity:.45,roughness:.45,metalness:.3,bumpMap:t.paper,bumpScale:.8}),r=new st({color:3809848,roughness:.9,bumpMap:t.paper}),s=new st({color:15325620,roughness:1,bumpMap:t.weave}),a=PR(),o=new gt(.012,.012,1,5).translate(0,.5,0),l=new Ze(.065,10,8),u=new Yi(.11,.026,5,10,Math.PI*.9),c=[];for(let f=0;f<RR;f+=1){const d=new Ht,p=new Ht,m=new je(a,n);m.castShadow=!0,p.add(m);const y=new je(l,r);y.position.set(-.36,.14,.08);const v=new je(u,r);v.position.set(-.32,-.08,.075),v.rotation.z=Math.PI*1.02,p.add(y,v);const h=new je(o,s);h.position.y=.55,d.add(p,h),d.visible=!1,e.add(d),c.push({group:d,moon:p,paper:m,string:h,showing:null,age:0})}return{group:e,update(f,d,p,m,y){for(const v of c){const h=v.showing;h&&(!p.includes(h)||m-h.at>3||v.age>.45)&&(v.showing=null,v.group.visible=!1)}for(const v of p){if(v.at-m>58||m-v.at>2.5||v.state==="taken"||c.some(g=>g.showing===v))continue;const h=c.find(g=>g.showing===null);if(!h)break;h.showing=v,h.age=0,h.paper.material=v.gold?i:n,h.group.visible=!0}for(const v of c){const h=v.showing;if(!h)continue;const g=Math.sin(d*1.7+h.at)*.06;if(h.state==="taken"){v.age+=f;const E=Math.min(1,v.age/.4);v.group.position.lerp(y,Math.min(1,f*18)),v.moon.scale.setScalar(Math.max(.01,1+Math.sin(E*Math.PI)*.7-E)*h.size),v.moon.rotation.y+=f*16,v.string.visible=!1;continue}const x=Math.max(0,m-h.at-.5);v.group.position.set(h.x+g,h.y+x*x*1.5,-(h.at-m)),v.group.rotation.z=-g*.6;const M=Math.max(0,1-Math.abs(h.at-m)/9);v.moon.scale.setScalar(h.size*(1+M*.16*Math.abs(Math.sin(d*8)))),v.string.position.y=.55*h.size,v.moon.rotation.y=Math.sin(d*1.2+h.at*2)*.4,v.string.visible=!0,v.string.scale.y=Math.max(.1,CR-v.group.position.y)}}}}const ui="#fff4d6",Vs="#ffd35c",us="#ff5a45",Ws="#6cf08a",Hf="#2a0f1c",eo="Rubik, ui-sans-serif, system-ui, sans-serif";class NR{constructor(e,n){this.shouts=[],this.big=null,this.spot=new z,this.clock=0,this.streaks=0,this.taken=[],this.warningShift=0,this.hopShift=0,this.kit=e,this.camera=n}shout(e,n,i,r=1,s=.9){this.shouts.length>5&&this.shouts.shift(),this.shouts.push({text:e,at:n.clone(),age:0,long:s,size:r,colour:i,shift:0})}caption(e,n,i=1.7,r=!1){this.big={text:e,colour:n,age:0,long:i,apart:r}}chatter(e,n,i,r=.95,s=.6){this.shouts.length<3&&!this.shouts.some(a=>a.text===e)&&this.shout(e,n,i,r,s)}streak(e){this.streaks=Math.max(this.streaks,e)}hush(){this.shouts=[]}clear(){var n;this.shouts=[],this.streaks=0,this.big=null;const e=this.kit.hud.canvas;(n=e.getContext("2d"))==null||n.clearRect(0,0,e.width,e.height)}draw(e,n){const i=this.kit.hud.canvas.getContext("2d");if(!i)return;this.clock+=e;const{width:r,height:s,free:a,shape:o}=this.kit.hud.layout(),l=this.kit.reducedMotion;i.clearRect(0,0,r,s);const u=o==="wide"?Math.min(34,Math.max(24,s/24)):o==="upright"?24:19,c={l:a.left+14,t:a.top+10,r:a.right-14,b:a.bottom-10};if(n.danger>.02){const d=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.42,r/2,s/2,Math.max(r,s)*.62);d.addColorStop(0,"rgba(255,60,40,0)"),d.addColorStop(1,`rgba(255,60,40,${(n.danger*.42).toFixed(3)})`),i.fillStyle=d,i.fillRect(0,0,r,s)}i.save(),i.beginPath(),i.rect(a.left,a.top,a.right-a.left,a.bottom-a.top),i.clip(),i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",this.streaks=l?0:this.streaks*Math.exp(-e*7),this.streaks>.06&&this.rush(i,r,s),this.taken=[];const f=this.drawCaption(i,e,u,o,c,l);if(n.countdown!==null){const d=l?1:1+.35*(n.countdown-Math.floor(n.countdown));this.word(i,String(Math.ceil(n.countdown)),(a.left+a.right)/2,f+u*1.3,u*2.1*d,ui,c),this.taken.push({l:(a.left+a.right)/2-u*1.1,r:(a.left+a.right)/2+u*1.1,t:f,b:f+u*2.7})}if(n.cue&&this.project(n.rider,r,s)){const d=l?0:Math.abs(Math.sin(this.clock*9))*u*.45,p=u*4.5+d,m=Math.max(c.l+u*1.6,Math.min(c.r-u*1.6,this.spot.x+n.cue.x*p)),y=u*1.95,v=n.cue.word?u*2.6:y;let h=Math.max(c.t+y,Math.min(c.b-v,this.spot.y-n.cue.y*(p+u*2.4)));for(const g of this.taken)m-y<g.r&&m+y>g.l&&h-y<g.b&&h+v>g.t&&(h=Math.min(c.b-v,g.b+y));this.arrow(i,m,h,Math.atan2(-n.cue.y,n.cue.x),u*(1.15+n.cue.strength*.7),n.cue.strength>.6?us:Vs),n.cue.word&&this.word(i,n.cue.word,m,h+u*1.9,u*.95,ui,c),this.taken.push({l:m-y,r:m+y,t:h-y,b:h+v})}if(n.hop&&this.project(n.hop,r,s)&&(this.hopShift=this.squeeze(i,"Hop!",this.spot.x,this.spot.y-u,u*1.25,1,Ws,c,this.hopShift)??0),n.nana&&this.project(n.nana,r,s)){const d=l?1:1+Math.sin(this.clock*40)*.05*n.wind;this.warningShift=this.squeeze(i,n.warning,this.spot.x,this.spot.y-u*1.3,u*(.9+n.wind*.5),d,us,c,this.warningShift)??0}for(const d of[...this.shouts].reverse()){if(d.age+=e,!this.project(d.at,r,s))continue;const p=d.age/d.long,m=l?1:p<.15?.4+p/.15*.8:1.2-Math.min(.2,(p-.15)*1.2);i.globalAlpha=Math.max(0,Math.min(1,(1-p)*3)),d.shift=this.squeeze(i,d.text,this.spot.x,this.spot.y-u*.6-(l?0:u*p*1.6),u*d.size,m,d.colour,c,d.shift)??0,i.globalAlpha=1}this.shouts=this.shouts.filter(d=>d.age<d.long),i.restore()}drawCaption(e,n,i,r,s,a){const o=this.big;if(!o)return s.t;if(o.age+=n,o.age>=o.long)return this.big=null,s.t;const l=(s.r-s.l)*.94;let u=i*(r==="wide"?2.7:r==="upright"?2.1:2);const c=_=>(e.font=`900 ${Math.round(u)}px ${eo}`,e.measureText(_).width+u*.3);let f=[o.text];if(c(o.text)>l&&o.text.includes(" ")){const _=o.text.split(" ");let w=1e9;for(let U=1;U<_.length;U+=1){const C=[_.slice(0,U).join(" "),_.slice(U).join(" ")],R=Math.max(c(C[0]),c(C[1]));R<w&&(w=R,f=C)}}const d=o.apart&&r!=="upright";d&&(f=o.text.split(" "));const p=Math.max(...f.map(c)),m=d?l*.36:l;p>m&&(u*=m/p);const y=a?1:Math.min(1,o.age/.12),v=a?1:y<1?.25+y*.8:1+.05*Math.exp(-(o.age-.12)*14)*Math.cos((o.age-.12)*40),h=o.long-o.age,g=u*1.02,x=s.t+(d?1:f.length)*g/2+u*.1;e.save(),e.globalAlpha=Math.max(0,Math.min(1,h*5)),e.translate((s.l+s.r)/2,x+(1-y)*i*3),a||e.rotate(-.035+(1-y)*.16),e.scale(v,v*(a?1:Math.max(.05,Math.min(1,h*8)))),e.font=`900 ${Math.round(u)}px ${eo}`,f.forEach((_,w)=>{const U=d?(w===0?-1:1)*l*.31:0,C=d?0:(w-(f.length-1)/2)*g;e.lineWidth=Math.max(5,u*.26),e.strokeStyle=Hf,e.strokeText(_,U,C+u*.05),e.fillStyle=o.colour,e.fillText(_,U,C)}),e.restore();const M=a?0:p*(.02+(1-y)*.07),E=Math.min(p,m)/2,T=(d?1:f.length)*g/2+u*.12+M;for(const _ of d?[-l*.31,l*.31]:[0])this.taken.push({l:(s.l+s.r)/2+_-E,r:(s.l+s.r)/2+_+E,t:x-T,b:x+T+(1-y)*i*3});return d?s.t:x+f.length*g/2}rush(e,n,i){const r=n/2,s=i*.52,a=Math.hypot(n,i)*.6,o=Math.floor(this.clock*24);e.fillStyle=ui,e.globalAlpha=Math.min(.6,this.streaks*.5),e.beginPath();for(let l=0;l<26;l+=1){const u=Math.sin(l*91.7+o*12.9),c=l/26*Math.PI*2+u*.09,f=.008+Math.abs(u)*.014,d=.62+Math.abs(Math.sin(l*37.1+o*7.3))*.2;e.moveTo(r+Math.cos(c)*n*.5*d,s+Math.sin(c)*i*.56*d),e.lineTo(r+Math.cos(c-f)*a,s+Math.sin(c-f)*a),e.lineTo(r+Math.cos(c+f)*a,s+Math.sin(c+f)*a),e.closePath()}e.fill(),e.globalAlpha=1}project(e,n,i){return this.spot.copy(e).project(this.camera),this.spot.z>1?!1:(this.spot.set((this.spot.x*.5+.5)*n,(-this.spot.y*.5+.5)*i,0),!0)}squeeze(e,n,i,r,s,a,o,l,u){e.font=`800 ${Math.round(s*1.2)}px ${eo}`;const c=Math.min((l.r-l.l)/2,e.measureText(n).width/2+s*.14),f=s*.68,d=Math.max(l.l+c,Math.min(l.r-c,i)),p=[u];for(let m=0;m<16;m+=1)p.push((m%2===0?-1:1)*Math.ceil(m/2)*s*.45);for(const m of p){const y=Math.max(l.t+f,Math.min(l.b-f,r+m)),v={l:d-c,r:d+c,t:y-f,b:y+f};if(!this.taken.some(h=>v.l<h.r&&v.r>h.l&&v.t<h.b&&v.b>h.t))return this.taken.push(v),this.word(e,n,d,y,s*a,o,l),m}return null}word(e,n,i,r,s,a,o){e.font=`800 ${Math.round(s)}px ${eo}`;const l=s*Math.min(1,(o.r-o.l)/(e.measureText(n).width+s*.24));e.font=`800 ${Math.round(l)}px ${eo}`;const u=Math.min((o.r-o.l)/2,e.measureText(n).width/2+l*.12),c=Math.max(o.l+u,Math.min(o.r-u,i)),f=Math.max(o.t+l*.55,Math.min(o.b-l*.55,r));e.lineWidth=Math.max(4,l*.24),e.strokeStyle=Hf,e.strokeText(n,c,f),e.fillStyle=a,e.fillText(n,c,f)}arrow(e,n,i,r,s,a){e.save(),e.translate(n,i),e.rotate(r),e.beginPath(),e.moveTo(s,0),e.lineTo(0,-s*.9),e.lineTo(0,-s*.4),e.lineTo(-s*.9,-s*.4),e.lineTo(-s*.9,s*.4),e.lineTo(0,s*.4),e.lineTo(0,s*.9),e.closePath(),e.lineWidth=Math.max(5,s*.3),e.strokeStyle=Hf,e.stroke(),e.fillStyle=a,e.fill(),e.restore()}}const IR=`
attribute float aSize; attribute vec4 aTint; varying vec4 vTint; uniform float uScale;
void main() { vTint = aTint; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; vTint.a *= smoothstep(1.5, 5.0, -p.z); gl_PointSize = aSize * uScale / max(0.1, -p.z); }`,DR=`
varying vec4 vTint;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0; float a = vTint.a * (1.0 - smoothstep(0.55, 1.0, d)); if (a < 0.01) discard;
  gl_FragColor = vec4(vTint.rgb, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class UR{constructor(e){this.live=[],this.geometry=new jt,this.uniforms={uScale:{value:600}},this.most=e,this.spots=new ni(new Float32Array(e*3),3),this.sizes=new ni(new Float32Array(e),1),this.tints=new ni(new Float32Array(e*4),4),this.geometry.setAttribute("position",this.spots),this.geometry.setAttribute("aSize",this.sizes),this.geometry.setAttribute("aTint",this.tints);const n=new zn({uniforms:this.uniforms,vertexShader:IR,fragmentShader:DR,transparent:!0,depthWrite:!1});this.points=new sw(this.geometry,n),this.points.frustumCulled=!1}emit(e){this.live.length>=this.most&&this.live.shift(),this.live.push({...e,age:0})}burst(e,n,i,r){for(let s=0;s<e;s+=1){const a=Math.random()*Math.PI*2,o=i*(.3+Math.random()*.7);this.emit({x:n.x,y:n.y,z:n.z,vx:Math.cos(a)*o,vy:(r.up??1)*i*(.2+Math.random()*.8),vz:Math.sin(a)*o,life:r.life*(.6+Math.random()*.6),size:r.size*(.6+Math.random()*.8),r:r.r,g:r.g,b:r.b,weight:r.weight,grow:r.grow})}}clear(){this.live=[]}update(e,n,i,r){this.uniforms.uScale.value=i/(2*Math.tan(r*Math.PI/360));const s=[];for(const a of this.live){if(a.age+=e,a.age>=a.life)continue;a.vy-=(a.weight??0)*e;const o=Math.exp(-e*1.4);a.vx*=o,a.vz*=o,a.x+=a.vx*e,a.y=Math.max(.04,a.y+a.vy*e),a.z+=a.vz*e+n;const l=s.length,u=1-a.age/a.life;this.spots.setXYZ(l,a.x,a.y,a.z),this.sizes.setX(l,a.size*(1+(a.grow??0)*(1-u))),this.tints.setXYZW(l,a.r,a.g,a.b,Math.min(1,u*1.6)*(a.grow?.45:1)),s.push(a)}this.live=s,this.geometry.setDrawRange(0,s.length),this.spots.needsUpdate=!0,this.sizes.needsUpdate=!0,this.tints.needsUpdate=!0}}const Er=(t,e,n)=>Math.max(e,Math.min(n,t));class bo{constructor(e){this.phase="ride",this.time=0,this.after=0,this.distance=0,this.speed=wi,this.x=0,this.vx=0,this.tiltX=0,this.tiltZ=0,this.spinX=0,this.spinZ=0,this.leanX=0,this.leanY=0,this.air=0,this.rise=0,this.surge=0,this.buckPower=0,this.score=0,this.combo=0,this.bestCombo=0,this.moonsTaken=0,this.pullsSurvived=0,this.dodges=0,this.candlesCleared=0,this.act=0,this.pullSide=0,this.pullWind=0,this.cause="lean",this.moons=[],this.candles=[],this.pullIndex=0,this.limp=0,this.sinceHop=9,this.lastJolt="buck",this.joltAge=9,this.pullOwed=0,this.pointsOwed=0,this.worst=0,this.nextBuck=1.2,this.buckSide=1,this.nextMoon=0,this.moonX=0,this.moonCount=0,this.secondsPaid=0,this.events=e,this.reset()}reset(){this.phase="ride",this.time=0,this.after=0,this.distance=0,this.speed=wi,this.x=0,this.vx=0,this.tiltX=0,this.tiltZ=0,this.spinX=0,this.spinZ=0,this.leanX=0,this.leanY=0,this.air=0,this.rise=0,this.surge=0,this.buckPower=0,this.score=0,this.combo=0,this.bestCombo=0,this.moonsTaken=0,this.pullsSurvived=0,this.dodges=0,this.candlesCleared=0,this.pullSide=0,this.pullWind=0,this.pullIndex=0,this.pullOwed=0,this.pointsOwed=0,this.worst=0,this.act=0,this.limp=0,this.sinceHop=9,this.joltAge=9,this.lastJolt="buck",this.nextBuck=1.2,this.buckSide=Math.random()<.5?-1:1,this.moons=[],this.nextMoon=17,this.moonX=0,this.moonCount=0,this.secondsPaid=0;let e=Math.random()<.5?-1:1;this.candles=uR.flatMap(({at:n,pair:i})=>{e=Math.random()<.7?-e:e;const r={at:bo.distanceAt(n),side:e,fall:0,speed:0,tipping:!1,landed:!1,passed:!1,pair:i,twin:!1};return i?[r,{...r,side:-e,twin:!0}]:[r]})}static distanceAt(e){return wi*e+(To-wi)*e*e/(2*$n)}static speedAt(e){return Math.sqrt(wi*wi+2*e*(To-wi)/$n)}get tilt(){return Math.hypot(this.tiltX,this.tiltZ)}get balance(){return this.phase==="fallen"?0:Er(1-this.tilt,.01,1)}get progress(){return Er(this.time/$n,0,1)}get handX(){return this.x+Math.sin(Er(this.tiltX,-1,1)*1.05)*2}step(e,n,i,r){if(this.phase!=="ride"){this.coast(e);return}this.time+=e,this.leanX=n,this.leanY=i;const s=this.time/$n;this.speed=wi+(To-wi)*Math.min(1,s),this.distance+=(this.speed+this.surge*3)*e,this.surge*=Math.exp(-e*4),this.buckPower*=Math.exp(-e*4.5),this.sinceHop+=e,this.joltAge+=e,this.act+1<Ao.length&&this.time>=Ao[this.act+1].at&&(this.act+=1,this.events.act(this.act)),this.balanceStep(e,n,i),this.hopStep(e,r),this.pullStep(e),this.buckStep(e,s),this.moonStep(),this.candleStep(e);const a=Math.floor(this.time);a>this.secondsPaid&&a<=$n&&(this.score+=(a-this.secondsPaid)*lR,this.secondsPaid=a),this.worst=Math.max(this.worst,this.tilt),this.tilt<.35&&(this.worst>.8&&this.tilt<1&&this.events.saved(),this.worst=0),this.tilt>=1?(this.phase="fallen",this.cause=this.joltAge<1.3?this.lastJolt:"lean",this.pullWind=0,this.events.fell(this.cause)):this.time>=$n&&(this.time=$n,this.phase="won",this.pullWind=0,this.events.won())}balanceStep(e,n,i){const r=this.air>.05?.6:1,s=Math.min(1,.4+this.time*.15),a=Og*n*(n*this.tiltX<0?kg:(1-.7*Math.abs(this.tiltX))*s)*r,o=-Og*i*(i*this.tiltZ>0?kg:.8)*r;this.limp=Math.abs(n)+Math.abs(i)>.05?0:this.limp+e;const l=nR*(1+Math.max(0,this.limp-3.5)*.5)*Math.min(1,.15+this.time*.2);this.spinX+=(l*this.tiltX+a-Bg*this.spinX)*e,this.spinZ+=(-2.2*this.tiltZ+o-Bg*this.spinZ)*e,this.tiltX+=this.spinX*e,this.tiltZ+=this.spinZ*e;const u=4.6*n+2.6*this.tiltX;this.vx+=(u-this.vx)*(1-Math.exp(-e*6)),this.x+=this.vx*e,Math.abs(this.x)>Ja&&(this.x=Er(this.x,-Ja,Ja),this.vx*=-.3)}hopStep(e,n){if(n&&this.air<=0&&this.sinceHop>.2&&(this.rise=iR,this.air=.001,this.events.hop()),this.air>0&&(this.rise-=zg*e,this.air+=this.rise*e,this.air<=0)){this.air=0,this.rise=0;const i=this.sinceHop<.95?.85:.3;this.jolt(this.tiltX>=0?i:-i,0,null),this.sinceHop=0,this.events.land()}}jolt(e,n,i){this.spinX+=e,this.spinZ+=n,i&&(this.lastJolt=i,this.joltAge=0)}pullStep(e){const n=this.pullIndex<Gg.length?Gg[this.pullIndex]:null;if(this.pullOwed>0&&(this.pullOwed-=e,this.pullOwed<=0&&(this.pullsSurvived+=1,this.score+=this.pointsOwed,this.events.held(this.pointsOwed))),!n){this.pullWind=0;return}const i=1.05-.35*(this.time/$n);if(this.time<n.at-i){this.pullWind=0;return}if(this.pullWind===0){const s=Math.random();this.pullSide=this.pullIndex>1&&s<.22?0:s<.61?-1:1,this.events.windUp(this.pullSide)}if(this.pullWind=Er((this.time-(n.at-i))/i,.001,1),this.time<n.at)return;const r=this.air>.12;r?(this.dodges+=1,this.score+=oR*(this.act+1)):(this.pullOwed=.9,this.pointsOwed=aR*(this.act+1),this.pullSide===0?this.jolt((Math.random()-.5)*.7,n.power*1.45,"pull"):this.jolt(-this.pullSide*n.power,n.power*.35,"pull")),this.vx+=this.pullSide*n.power*1.6,this.surge=n.power,this.events.yank(this.pullSide,n.power,r),this.pullIndex+=1,this.pullWind=0}buckStep(e,n){if(this.nextBuck-=e,this.nextBuck>0)return;this.nextBuck=.95-n*.35+Math.random()*.3,this.buckSide=Math.random()<.75?-this.buckSide:this.buckSide;const i=.3+n*.3;this.buckPower=.6+n*1.1,this.air<=0&&this.jolt(this.buckSide*i,i*.3,this.joltAge>1.3?"buck":null),this.events.buck(i)}moonStep(){for(;this.nextMoon<this.distance+62;){const e=Er(this.nextMoon/bo.distanceAt($n),0,1),n=1+e*.75,i=1.1+Math.random()*(2.1-e*.7);let r=this.moonX+(Math.random()<.5?-i:i);Math.abs(r)>3.6&&(r=this.moonX-Math.sign(r)*i),this.moonX=Er(r,-3.6,3.6),this.moonCount+=1;const s=this.moonCount%7===0;this.moons.push({at:this.nextMoon,x:this.moonX,y:s?3.5:2.55+Math.random()*.25,gold:s,size:n,state:"hanging"}),this.nextMoon+=(s?1.3:1.05-e*.2)*bo.speedAt(this.nextMoon)}for(const e of this.moons){if(e.state!=="hanging"||this.distance<e.at-.3)continue;if(Math.abs(e.x-this.handX)<.8+e.size*.25&&(!e.gold||this.air>.35)){e.state="taken",this.combo=Math.min(m1,this.combo+1),this.bestCombo=Math.max(this.bestCombo,this.combo),this.moonsTaken+=1;const i=(e.gold?sR:rR)*this.combo;this.score+=i,this.events.grab(e,i)}else this.distance>e.at+.7&&(e.state="missed",e.gold||(this.events.miss(this.combo>1),this.combo=0))}this.moons.length>0&&this.moons[0].at<this.distance-14&&this.moons.shift()}candleStep(e){for(const n of this.candles){const i=n.at-this.distance;if(!n.tipping&&i<this.speed*2.1&&(n.tipping=!0,n.speed=.12,n.twin||this.events.creak(n)),n.tipping&&!n.landed&&(n.speed+=(.35+n.fall*5)*e,n.fall+=n.speed*e,n.fall>=1&&(n.fall=1,n.landed=!0,this.events.thud(n))),n.passed||i>.4||(n.passed=!0,n.twin))continue;const r=!n.pair&&(n.side<0?this.x-rc>.1:this.x+rc<-.1);if(this.air>.3)this.candlesCleared+=1,this.score+=Hg,this.events.cleared(Hg);else if(!r){this.combo=0;const s=this.tiltX===0?n.side:Math.sign(this.tiltX);this.rise=3,this.air=.01,this.jolt(s*1.15,.6,"candle"),this.events.bump(n)}}}coast(e){this.after+=e,this.speed*=Math.exp(-e*(this.phase==="fallen"?2.1:1.7)),this.distance+=this.speed*e,this.surge*=Math.exp(-e*4),this.buckPower*=Math.exp(-e*4),this.vx*=Math.exp(-e*5),this.leanX*=Math.exp(-e*6),this.x=Er(this.x+this.vx*e,-Ja,Ja),this.phase==="won"&&(this.tiltX*=Math.exp(-e*6),this.tiltZ*=Math.exp(-e*6),this.air>0&&(this.rise-=zg*e,this.air=Math.max(0,this.air+this.rise*e)));for(const n of this.candles)n.tipping&&!n.landed&&(n.speed+=(.35+n.fall*5)*e,n.fall=Math.min(1,n.fall+n.speed*e),n.fall>=1&&(n.landed=!0,this.events.thud(n)))}}const Gf=5.2,Qg=2.5,Vf=10,Wf=34,jg=3;function FR(t){const e=new bi(Qg,Gf,Vf,Wf),n=new st({map:t.rug,bumpMap:t.weave,bumpScale:.6,roughness:.95,side:Qn,alphaTest:.5}),i=new je(e,n);i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1;const r=e.attributes.position;let s=.15;const a=(o,l,u,c)=>{const f=Math.pow(Math.max(0,1-o/.42),1.7),d=u*(5+c.speed*.55),p=(1-c.taut*.75)*Math.min(1,c.speed/5),m=Math.sin(o*11-d)*.085*p+Math.sin(o*17-d*1.3+l*1.4)*.03*p,y=Math.exp(-Math.pow((o-.62)/.16,2))*c.buck*.42,v=Math.pow(Math.max(0,o-.72)/.28,2)*(.1+c.buck*.55+Math.sin(d*.9)*.08)*Math.min(1,c.speed/5);return Math.max(.035,.13*Math.min(1,c.speed/4+.3)+m+y+v)+f*c.handY-l*c.bank*.16*(1-f)};return{mesh:i,underfoot:()=>s,pose(o,l){let u=0;for(let c=0;c<=Wf;c+=1){const f=c/Wf,d=Math.pow(1-f,2.2);for(let p=0;p<=Vf;p+=1){const m=p/Vf*2-1,y=1-.55*Math.pow(Math.max(0,1-f/.3),1.6);r.setXYZ(u,m*Qg*y/2+l.x+(l.handX-l.x)*d,Math.max(.03,a(f,m,o,l)+m*m*.05*(1-l.taut)),l.z-jg+f*Gf),u+=1}}r.needsUpdate=!0,e.computeVertexNormals(),s=a(jg/Gf,0,o,l)}}}const OR=196,dt=t=>OR*Math.pow(2,t/12),ev=[[0,4,7,12],[5,9,12,17],[0,4,7,12],[7,11,14,19],[0,4,7,16],[5,9,12,17],[7,11,14,17],[0,7,12,16]],kR=[0,2,3,1,2,3,1,3],BR=[[12,99,16,14,12,99,7,9],[17,99,16,17,21,99,17,99],[19,99,16,12,14,16,12,99],[14,99,11,14,19,99,18,17],[16,16,12,99,16,16,19,99],[21,99,17,21,24,21,17,99],[23,19,14,19,18,14,11,14],[12,99,12,12,12,99,99,99]];function zR(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9;const r=e.createDynamicsCompressor();r.threshold.value=-10,r.ratio.value=12,r.attack.value=.003,r.release.value=.16;const s=e.createGain();s.gain.value=1.3;const a=e.createWaveShaper(),o=new Float32Array(1025);for(let R=0;R<o.length;R+=1){const N=(R/512-1)*1.25;o[R]=Math.tanh(N)*1.08}a.curve=o,i.connect(r).connect(s).connect(a).connect(n);const l=e.createBuffer(2,Math.floor(e.sampleRate*1.5),e.sampleRate);for(let R=0;R<2;R+=1){const N=l.getChannelData(R);for(let D=0;D<N.length;D+=1)N[D]=(Math.random()*2-1)*Math.pow(1-D/N.length,3)}const u=e.createConvolver();u.buffer=l;const c=e.createGain();c.gain.value=.22,u.connect(c).connect(r);const f=e.createBuffer(1,e.sampleRate*2,e.sampleRate),d=f.getChannelData(0);for(let R=0;R<d.length;R+=1)d[R]=Math.random()*2-1;const p=(R,N,D)=>{const P=e.createBufferSource();P.buffer=f,P.loop=!0;const I=e.createBiquadFilter();I.type=R,I.frequency.value=N,I.Q.value=D;const X=e.createGain();return X.gain.value=0,P.connect(I).connect(X).connect(i),P.start(),{gain:X,filter:I}},m=p("bandpass",500,.6),y=p("bandpass",950,.9),v=e.createGain();v.gain.value=0,v.connect(i);const h=e.createGain();h.gain.value=.5,v.connect(h).connect(u);const g=(R,N,D,P,I,X,B=i,V=.006,H=.4)=>{const Y=e.createOscillator(),$=e.createGain();if(Y.type=R,Y.frequency.setValueAtTime(N,P),D!==N&&Y.frequency.exponentialRampToValueAtTime(Math.max(20,D),P+I),$.gain.setValueAtTime(1e-4,P),$.gain.exponentialRampToValueAtTime(X,P+V),$.gain.exponentialRampToValueAtTime(1e-4,P+I),Y.connect($).connect(B),B===i&&H>0){const de=e.createGain();de.gain.value=H,$.connect(de).connect(u)}Y.start(P),Y.stop(P+I+.03)},x=(R,N,D,P,I,X,B=i,V=.004,H=.9)=>{const Y=e.createBufferSource();Y.buffer=f,Y.loop=!0;const $=e.createBiquadFilter();$.type=R,$.Q.value=H,$.frequency.setValueAtTime(N,P),D!==N&&$.frequency.exponentialRampToValueAtTime(D,P+I);const de=e.createGain();de.gain.setValueAtTime(1e-4,P),de.gain.exponentialRampToValueAtTime(X,P+V),de.gain.exponentialRampToValueAtTime(1e-4,P+I),Y.connect($).connect(de).connect(B),Y.start(P,Math.random()),Y.stop(P+I+.03)},M=(R,N,D,P,I)=>{const X=e.createOscillator();X.type="sawtooth";const B=e.createGain();B.gain.setValueAtTime(1e-4,D),B.gain.exponentialRampToValueAtTime(I,D+.04),B.gain.setValueAtTime(I,D+P*.7),B.gain.exponentialRampToValueAtTime(1e-4,D+P),R.forEach((V,H)=>{const Y=D+P*H/Math.max(1,R.length-1);H===0?X.frequency.setValueAtTime(V,Y):X.frequency.linearRampToValueAtTime(V,Y)});for(const V of[0,1]){const H=e.createBiquadFilter();H.type="bandpass",H.Q.value=6,N.forEach((Y,$)=>{const de=D+P*$/Math.max(1,N.length-1),Fe=V===0?Y[0]:Y[1];$===0?H.frequency.setValueAtTime(Fe,de):H.frequency.linearRampToValueAtTime(Fe,de)}),X.connect(H).connect(B)}B.connect(i),B.connect(u),X.start(D),X.stop(D+P+.05)},E=(R,N,D,P=.32)=>{g("sawtooth",dt(R+_),dt(R+_),N,P,D,v,.003),g("square",dt(R+12+_),dt(R+12+_),N,P*.6,D*.35,v,.003)};let T=0,_=0,w=0,U=0,C=!1;return{update(R){T=R.act;const N=e.currentTime;if(m.gain.gain.setTargetAtTime(R.rush*(R.playing?.17:.05),N,.12),m.filter.frequency.setTargetAtTime(320+R.rush*700+R.danger*500,N,.12),y.gain.gain.setTargetAtTime(.016+R.cheer*.24,N,.09),y.filter.frequency.setTargetAtTime(700+R.cheer*700,N,.12),v.gain.setTargetAtTime(R.playing?1.5:.62,N,.15),R.playing!==C&&(C=R.playing,R.playing&&(w=0)),_=R.playing?T*2:0,e.state!=="running")return;U<N-.4&&(U=N+.03);const D=60/(R.playing?138+R.progress*62:104);for(;U<N+.13;){const P=Math.floor(w/8)%ev.length,I=U,X=w%8,B=ev[P];if(E(B[kR[X]%B.length],I,.075),X%4===0&&g("triangle",dt(B[0]-24+_),dt(B[0]-24+_),I,.3,.32,v),X%4===2&&R.playing&&g("triangle",dt(B[0]-17+_),dt(B[0]-17+_),I,.22,.24,v),R.playing){X%2===0&&g("sine",120,42,I,.14,X%4===0?.42:.2,v),X%4===2&&x("bandpass",1700,1500,I,.1,.2,v),x("highpass",7e3,7e3,I,.035,.035+R.progress*.03,v);const V=BR[P][X];V!==99&&(w>=16||X>7)&&(g("sawtooth",dt(V+12+_)*.985,dt(V+12+_),I,D*.62,.06,v,.02),g("sawtooth",dt(V+12+_)*1.004,dt(V+12+_)*1.004,I,D*.55,.035,v,.02))}w+=1,U+=D/2}},grab(R,N){const D=e.currentTime+.003;x("highpass",2600,5200,D,.12,.2);const P=12+[0,2,4,7,9,12][Math.min(5,R)];[0,4,7].forEach((I,X)=>g("triangle",dt(P+I),dt(P+I),D+X*.045,.34,.2)),N&&[12,16,19,24].forEach((I,X)=>g("square",dt(P+I),dt(P+I),D+.12+X*.05,.3,.05))},play(R){const N=e.currentTime+.003;if(R==="windUp"){M([170,240,330],[[480,1200],[620,1500]],N,.75,.2),x("bandpass",240,900,N,.75,.1,i,.5,5);for(let D=0;D<T;D+=1)M([150-D*22,205-D*26,270-D*34],[[420,1e3],[560,1300]],N+.03*D,.72,.1)}else if(R==="yank"){M([420,520,250],[[700,1700],[900,1400]],N,.34,.34),x("bandpass",3200,500,N,.2,.5),g("sine",160,45,N,.28+T*.05,.6);for(let D=0;D<T;D+=1)M([330-D*55,400-D*64,190-D*28],[[700,1300],[820,1200]],N+.02+D*.025,.36,.17)}else if(R==="dodge")g("sine",500,1700,N,.3,.22),M([300,620,760,420],[[300,2300],[300,2300],[760,1200],[760,1200]],N+.05,.75,.32);else if(R==="miss")g("triangle",300,170,N,.22,.13);else if(R==="hop")g("sine",190,640,N,.24,.3),g("triangle",95,320,N,.2,.16);else if(R==="land")g("sine",130,50,N,.16,.45),x("lowpass",900,200,N,.12,.3);else if(R==="buck")g("sine",92,44,N,.17,.32,i,.006,.1),x("lowpass",700,180,N,.12,.16);else if(R==="creak"){M([330,470,460,250],[[420,1900],[420,1900],[600,1100],[480,1200]],N+.05,.62,.26);for(let D=0;D<7;D+=1)g("sawtooth",210-D*14+Math.random()*24,120,N+D*.085,.07,.11)}else R==="thud"?(g("sine",95,28,N,.55,.75),g("triangle",240,520,N+.05,.16,.16),g("triangle",200,430,N+.24,.13,.09),x("lowpass",1100,110,N,.4,.6)):R==="bump"?(g("square",210,60,N,.24,.2),g("sine",120,38,N,.3,.7),M([520,380],[[800,1300],[600,1e3]],N+.03,.26,.24)):R==="clear"?g("triangle",dt(19),dt(24),N,.24,.2):R==="fall"?(g("sine",1500,190,N,.75,.3,i,.02),M([560,700,300],[[800,1250],[820,1300],[500,900]],N+.03,.7,.28)):R==="skid"?(g("sine",110,34,N,.35,.8),x("bandpass",2300,500,N+.04,.85,.42,i,.02,2),[0,-1,-2,-3].forEach((D,P)=>g("sawtooth",dt(D*1-5),dt(D-5.6),N+.35+P*.2,P===3?.7:.19,.13))):R==="win"?([0,4,7,12,7,12,16,19].forEach((D,P)=>{g("sawtooth",dt(D+12),dt(D+12),N+P*.1,P===7?1.1:.2,.11),g("triangle",dt(D),dt(D),N+P*.1,.3,.2)}),M([300,640,820,420],[[300,2300],[300,2300],[760,1200],[760,1200]],N+.5,1.1,.34)):R==="held"?[7,12].forEach((D,P)=>g("triangle",dt(D+12+_),dt(D+12+_),N+P*.07,.2,.16)):R==="saved"?(g("sine",420,1250,N,.22,.2),[12,16,19].forEach((D,P)=>g("square",dt(D+12),dt(D+12),N+.1+P*.05,.2,.05))):R==="join"?([0,0,7,12].forEach((D,P)=>{g("sawtooth",dt(D+T*2),dt(D+T*2),N+P*.09,P===3?.42:.1,.13),g("square",dt(D+7+T*2),dt(D+7+T*2),N+P*.09,P===3?.42:.1,.06)}),x("highpass",5e3,2500,N+.27,.7,.2)):R==="moo"?(M([118,150,146,92],[[300,800],[560,1050],[520,900],[300,700]],N+.25,1.15,.5),M([59,75,73,46],[[260,700],[420,900],[420,900],[260,700]],N+.25,1.15,.4)):R==="quake"?(g("sine",70,20,N,1.1,.95),x("lowpass",700,70,N,.9,.8),M([300,340,180],[[700,1100],[800,1200],[600,1e3]],N+.12,.9,.34)):R==="yelp"?M([360,720,560,640],[[420,900],[800,1250],[760,1200],[500,900]],N,.42,.3):R==="whisk"?x("bandpass",900,3400,N,.16,.12,i,.05,2):R==="rank"?([0,4,7,12,16].forEach((D,P)=>{g("square",dt(D+12+_),dt(D+12+_),N+P*.06,P===4?.5:.12,.09),g("triangle",dt(D+_),dt(D+_),N+P*.06,.3,.16)}),x("highpass",4200,7e3,N+.24,.6,.16)):R==="step"?g("sine",64,28,N,.26,.42,i,.006,.2):R==="tick"&&g("square",880,880,N,.07,.09)}}}const HR={pull:"Nana pulled the rug out from under you. She has it back.",candle:"You hit a candle at full carpet. The candle is fine.",lean:"You leaned until there was no more rug to lean on.",buck:"The rug bucked and you did not buck back."},GR={pull:"RUGGED!",candle:"WAXED!",lean:"TOO MUCH LEAN!",buck:"BUCKED OFF!"},VR=["Heave...","Heeave...","Heeeave...","HEEEAVE...","HEEEEAVE..."],WR=["Yoink!","Yoooink!","YOOOINK!","YOOOOOINK!","YOOOOOOOINK!"],bn=(t,e,n)=>Math.max(e,Math.min(n,t));function XR(t){const e=new Kp;e.background=new Je(1903386),e.fog=new $p(1903386,26,84),e.environment=wR(t),e.environmentIntensity=.4;const n=new Jn(50,16/9,.1,140);t.renderer.toneMappingExposure=.95;const i=SR(t),r=bR(t,i),s=FR(i),a=pR(i),o=mR(i),l=LR(i),u=new UR(t.quality==="low"?160:420);e.add(r.group,s.mesh,a.group,o.group,l.group,u.points),e.add(new e1(16769732,5909040,.55));const c=new Id(16769981,1.75);c.castShadow=!0;const f=t.quality==="high"?2048:1024;c.shadow.mapSize.set(f,f),c.shadow.camera.left=-10,c.shadow.camera.right=10,c.shadow.camera.top=12,c.shadow.camera.bottom=-20,c.shadow.camera.far=40,c.shadow.bias=-6e-4,c.shadow.normalBias=.03,c.position.set(3.5,15,7),c.target.position.set(0,0,-4),e.add(c,c.target);const d=new i1(16777215,0,15,1.2);e.add(d);let p=0,m=0;const y=(G,J,A,S,q)=>{R||q<p||(d.color.setHex(G),d.position.set(J,A,S),p=t.reducedMotion?q*.25:q)},v=zR(t),h=new NR(t,n),g=new ge,x=new z,M=new z,E=new z,T=new z(0,1.7,-4),_=new z,w=new z,U=new z;let C=0,R=!0,N=!1,D=0,P=0,I=0,X=0,B=0,V=0,H=!1,Y=0,$=!0,de=!1,Fe=!1,ne="",ve=0,be=0,we=0;const oe=()=>M.set(L.x,.1,2.5),ie=(G,J,A,S)=>{R||h.caption(G,J,A,S)},Le=G=>{R||(X=Math.max(X,G))},Oe=(G,J,A,S,q)=>{R||h.shout(G,J,A,S,q)},He=(G,J,A,S,q)=>{R||h.chatter(G,J,A,S,q)},De=G=>{R||v.play(G)},ce=(G,J,A,S)=>u.burst(G,{x:J,y:.15,z:A},S,{r:.78,g:.68,b:.6,size:.4,life:.8,grow:1.8,up:.5}),xe=xR(i,(G,J,A)=>{if(G==="step"){De("step"),Le(.09),ce(3,J,A+2,2),He("Stomp",M.set(J+2.6,.6,A+3),ui,.85,.45);return}De("quake"),Le(.75),m=1,I=1;for(let S=0;S<6;S+=1)ce(6,J-5+S*2,A+2,5)});e.add(xe.group);const Se={act(G){R||(De("join"),G===3&&De("moo"),ie(Ao[G].caption,G===4?us:Vs,1.9,G===4),I=1,m=Math.max(m,.6))},held(G){De("held"),u.burst(8,M.set(L.x,2.3,0),2.6,{r:1.6,g:1.3,b:.7,size:.11,life:.6,weight:5}),Oe(`Held on! +${G}`,oe(),ui,1.1),y(16769704,L.x,2,.5,26),I=Math.max(I,.6)},saved(){De("saved"),u.burst(16,M.set(L.x,2,0),3.4,{r:.5,g:1.7,b:.7,size:.13,life:.7,weight:5}),Oe("Saved it!",oe(),Ws,1.5),y(10354608,L.x,2.2,.6,40),I=1},windUp(){De("windUp")},yank(G,J,A){De(A?"dodge":"yank"),ce(12,L.x,1.6,2.4+J),Oe(A?"Rug dodged!":WR[L.act],A?oe():o.head,A?Ws:us,A?1.5:1.4+L.act*.14,1),y(A?10354608:16738890,L.x,1.6,-2.4,34+L.act*12),m=Math.max(m,.2+L.act*.12),I=Math.max(I,A?1:.45),Le(.1+J*.05+L.act*.05),R||h.streak(.9+L.act*.18)},grab(G,J){R||v.grab(L.combo,G.gold),E.set(G.x,G.y,0),u.burst(G.gold?26:14,E,G.gold?4.5:3.2,{r:1.7,g:G.gold?1.1:1.45,b:G.gold?.25:.8,size:.13,life:.7,weight:5}),Oe(L.combo>1?`+${J} x${L.combo}`:`+${J}`,E,G.gold?Vs:ui,G.gold?1.6:1+L.combo*.07),I=Math.max(I,.3+L.combo*.12),y(G.gold?16756782:16772528,G.x,G.y-.4,.6,24+L.combo*7),L.combo===m1&&!Fe&&(Fe=!0,ie("TO THE MOON!",Vs,1.3))},miss(G){if(!G){De("whisk");return}De("miss"),Oe("Streak lost",M.set(bn(L.x+1.6,-4,4),2.6,0),ui,1.05)},hop(){De("hop"),ce(6,L.x,.4,1.8),He("Boing!",oe(),Ws,1.15)},land(){De("land"),ce(9,L.x,.3,2.6),He("Flump",oe(),ui),Le(.05)},buck(){De("buck"),ce(5,L.x,1.8,2),we+=1,we%3===1&&He("Buck!",oe(),ui),L.act>1&&Le(.04+L.act*.02)},creak(G){De("creak"),Oe("TIMBER!",M.set(G.side*3.6,4.2,Math.min(-6,L.distance-G.at)),G.side<0?Ws:us,1.5,1.1)},thud(G){De("thud");const J=L.distance-G.at;for(let A=0;A<5;A+=1)ce(4,G.side*(6-A*1.5),J,2.6);He("THUD!",M.set(G.side*2.6,1.2,J),ui,1.3,.7),M.set(G.side*-.1,.5,J),u.burst(16,M,3.4,{r:2.6,g:1.2,b:.35,size:.14,life:.8,weight:6}),Le(.16+L.act*.03),y(G.side<0?7143306:16736328,0,1.4,J,46)},bump(G){De("bump");const J=G.side<0;M.set(L.x,.5,-.4),u.burst(22,M,4.4,{r:J?.15:.9,g:J?.75:.14,b:J?.25:.12,size:.17,life:.9,weight:11}),Oe("Ow! Wax!",oe(),us,1.5),I=Math.max(I,.6),Le(.34),y(J?7143306:16736328,L.x,1,.5,38)},cleared(G){De("clear"),u.burst(14,M.set(L.x,.6,.4),3.2,{r:.5,g:1.7,b:.7,size:.12,life:.7,weight:5}),Oe(`+${G} hop`,oe(),Ws,1.15),y(10354608,L.x,1,.5,24),I=Math.max(I,.7)},fell(G){De("fall"),h.hush(),ie(GR[G],us,1.6),m=Math.max(m,.5),Le(.3),B=0,V=bn(L.tiltX*3.2,-3,3),H=!1,I=1},won(){De("win"),ie("YEE HAW!",Vs,1.9),m=1,I=1;for(let G=0;G<110;G+=1){const[J,A,S]=[[.9,.18,.16],[.16,.75,.3],[1,.72,.2],[1,.95,.8]][G%4];u.emit({x:L.x+(Math.random()-.5)*7,y:5+Math.random()*3,z:-5+Math.random()*8,vx:(Math.random()-.5)*2,vy:1,vz:0,life:2.6+Math.random(),size:.16,r:J,g:A,b:S,weight:1.6})}}},L=new bo(Se),ye=()=>{const G=L.time<7;return L.phase!=="ride"?null:Math.abs(L.tiltX)>.4&&Math.abs(L.tiltX)>=Math.abs(L.tiltZ)?{x:-Math.sign(L.tiltX),y:0,strength:Math.abs(L.tiltX),word:G?"Lean!":""}:L.tiltZ>.45?{x:0,y:1,strength:L.tiltZ,word:"Forward!"}:L.pullWind>0?L.pullSide===0?{x:0,y:1,strength:.4,word:"Forward!"}:{x:L.pullSide,y:0,strength:.4,word:G?"Lean!":""}:null},Qe=G=>{const J=n.aspect<.8,A=L.x+B,S=L.phase==="ride"&&!t.reducedMotion?bn((L.speed-wi)/(To-wi),0,1)*11+Math.min(1,L.surge/2.5)*L.act*.9:L.phase==="ride"?5:0,q=t.hud.layout().shape==="short",re=R?J?98:q?80:70:(J?60:51)+S;if(Math.abs(n.fov-re)>.01&&(n.fov=$?re:n.fov+(re-n.fov)*(1-Math.exp(-G*6)),n.updateProjectionMatrix()),R){const he=t.reducedMotion?0:Math.sin(C*.35)*.5;if(J)x.set(6.5,2.1,-2.25+he*.3),M.set(0,-3.9,-1.85);else{const me=q?1.75:0;x.set(6.6,1.9,-1+he*.4),M.set(0,1.3,1.35+me+he*.4)}}else if(L.phase==="fallen"){const he=Math.min(1,L.after/1.1);x.set(A*.9,5-he*2.9,(J?9.8:7.3)-he*(J?.8:.6)),M.set(A-(J?0:he*1.9),1.1+he*(J?3.35:.15),-4+he*3.5)}else if(L.phase==="won"){const he=Math.min(1,L.after/1.4);x.set(A*.9,5-he*2.4,(J?9.8:7.3)-he*.9),M.set(A-(J?0:he*1.9),1.1+he*(J?4.2:.5),-4+he*2.5)}else x.set(A*(J?.82:.6),(J?6.3:5)+L.act*.3,J?9.8:7.3),M.set(A*(J?.86:.7),1.1+L.act*.22+(L.act===4?.7:0),-4);const j=$?1:1-Math.exp(-G*(L.phase==="ride"?9:5));$=!1,n.position.lerp(x,j),T.lerp(M,j),_.copy(T),t.reducedMotion&&(X=0),X>.002&&(n.position.x+=Math.sin(C*71)*X*.5,n.position.y+=Math.sin(C*83+1)*X*.5,X*=Math.exp(-G*7)),n.lookAt(_),!t.reducedMotion&&!R&&L.phase==="ride"&&n.rotateZ(L.tiltX*(.05+L.act*.012))},Pe=(G,J)=>{C+=G;const A=R||L.phase!=="ride"?.05:.05+L.act*.09;I=Math.max(A,I*Math.exp(-G*(L.phase==="ride"?1.9:.45)));const S=L.phase,q=bn(L.speed/To,0,1);if(m*=Math.exp(-G*5),(t.reducedMotion||R)&&(m=0),p*=Math.exp(-G*8),!R&&S==="ride"&&(L.tilt>.74&&C>ve&&(ve=C+2.4,De("yelp"),Oe("WHOA!",a.head,Vs,1.35,.8),I=Math.max(I,.7)),L.pullWind>.25&&C>be)){be=C+(t.quality==="low"?.09:.045);const me=Math.random()<.5?-1:1;u.emit({x:o.head.x+me*.35,y:o.head.y+.05,z:o.head.z,vx:me*(2.2+Math.random()),vy:.9,vz:0,life:.45,size:.2,r:.95,g:.93,b:.92,grow:2})}d.intensity=p;const re=me=>{let se=0;for(const ue of L.candles){const _e=Math.abs(L.distance-ue.at-me);ue.fall>.45&&_e<2.4&&(se=Math.max(se,1.25*(1-_e/2.4*(_e/2.4))))}return R?0:se};if(o.pose(G,{hop:re(-sc),clock:C,x:L.x,side:L.pullSide,wind:L.pullWind,heave:Math.min(1.4,L.surge*.75),speed:S==="won"?L.speed:L.speed+L.after*3,mode:S,after:L.after}),xe.pose(G,{clock:C,nanaX:o.fists.x,carried:o.carried,side:L.pullSide,wind:L.pullWind,heave:Math.min(1.2,L.surge*.6),speed:S==="won"?L.speed:L.speed+L.after*3,mode:S,after:L.after,act:R?0:L.act,hop:re}),s.pose(C,{x:L.x,z:-o.carried,handX:o.fists.x,handY:o.fists.y,buck:L.buckPower,taut:bn(Math.max(L.pullWind,L.surge*.8),0,1),bank:bn(L.tiltX,-1,1),speed:S==="fallen"?8:L.speed}),S==="fallen"){V*=Math.exp(-G*2.2);const me=5.6;B=bn(L.x+B+V*G,-me,me)-L.x,L.after>.78&&!H&&(H=!0,De("skid"),Oe("Whump!",a.head,ui,1.7,1.1),ce(20,L.x+B,1.1,3.6),R||(X=Math.max(X,.32))),H&&Math.random()<G*(t.quality==="low"?10:22)&&u.emit({x:L.x+B+(Math.random()-.5)*.4,y:.15,z:.75,vx:(Math.random()-.5)*.9,vy:1+Math.random()*.7,vz:-.3,life:1.3,size:.24,r:.42,g:.38,b:.4,grow:1.6})}else L.speed>3&&L.air<=0&&Math.random()<G*(t.quality==="low"?8:18)&&u.emit({x:L.x+(Math.random()-.5)*2.2,y:.1,z:2.1,vx:(Math.random()-.5)*.8,vy:.5+Math.random()*.5,vz:0,life:.8,size:.28,r:.78,g:.68,b:.6,grow:2});!R&&S==="ride"&&L.act>1&&Math.random()<G*(t.quality==="low"?12:16*L.act)&&u.emit({x:L.x+(Math.random()<.5?-1.1:1.1),y:.1,z:1.9,vx:(Math.random()-.5)*2.5,vy:1+Math.random()*2,vz:2,life:.45,size:.09,r:3,g:1.5,b:.4,weight:6});const j=L.moons.find(me=>me.state==="hanging"&&me.at-L.distance<3.4&&me.at-L.distance>-.6),he=j!==void 0&&S==="ride"&&Math.abs(j.x-L.handX)<1.7;j&&E.set(j.x,j.y,-(j.at-L.distance)),a.pose(G,{clock:C,x:L.x,foot:s.underfoot(),air:L.air,tiltX:L.tiltX,tiltZ:L.tiltZ,leanX:L.leanX,buck:L.buckPower,mode:S,after:L.after,hats:R?0:L.act,moon:he?E:null,slide:B}),l.update(G,C,L.moons,L.distance,a.hand),r.update(G,C,L.distance,I,m,!R&&L.act===Ao.length-1?-g1-o.carried*.5:null),r.candles(C,R?[]:L.candles,L.distance,t.reducedMotion),Qe(G),t.renderer.getDrawingBufferSize(g),u.update(G,J,g.y,n.fov),v.update({playing:!R&&!N&&S==="ride",progress:L.progress,rush:q*(S==="ride"?1:.4),danger:bn(L.tilt,0,1),cheer:R?.05:I,act:R?0:L.act})},Re=()=>{const G=Vg(L.score);if(G!==ne){if(ne!==""&&L.phase==="ride"){t.hud.say(`Now: ${G}`,2),De("rank"),I=1;for(let J=0;J<(t.quality==="low"?16:36);J+=1){const A=J%2===0?-1:1,[S,q,re]=[[.9,.18,.16],[.16,.75,.3],[1,.72,.2]][J%3];u.emit({x:L.x+A*4.6,y:1.8,z:-3+Math.random()*2,vx:-A*(2+Math.random()*3),vy:3+Math.random()*3,vz:0,life:1.4,size:.14,r:S,g:q,b:re,weight:5})}}ne=G}t.hud.counter("score","Score",String(L.score)),t.hud.counter("time","Hold on",String(Math.max(0,Math.ceil($n-L.time)))),t.hud.meter("balance","Balance",L.phase==="won"?1:L.balance)},Ge=G=>{const J=L.phase==="ride",A=$n-L.time;x.set(L.x,1.5,0),w.copy(o.head);const S=L.candles.find(j=>j.tipping&&!j.passed),q=S?S.at-L.distance:99,re=S!==void 0&&L.air<=0&&q<L.speed*.8&&(S.side<0?L.x-rc<.2:L.x+rc>-.2);re&&U.set(L.x,.9,-q),h.draw(G,{rider:x,cue:ye(),nana:J&&L.pullWind>0?w:null,wind:L.pullWind,warning:VR[L.act],hop:J&&re?U:null,countdown:J&&A<5?A:null,danger:J&&!t.reducedMotion?bn((L.tilt-.5)*2,0,1):0})},nt=()=>{N=!0,h.clear();const G=L.phase==="won",J=Vg(L.score),A=cR(L.score),S=[{label:"Time on the rug",value:`${L.time.toFixed(1)} s`},{label:"Paper moons",value:String(L.moonsTaken)},{label:"Best streak",value:`x${L.bestCombo}`},{label:"Pulls survived",value:String(L.pullsSurvived+L.dodges)}];A&&S.push({label:`${A.title} at`,value:String(A.from)}),t.end({won:G,title:J,reason:G?"Nana, Grandpa, bingo night, a bull and Great Grandma could not shift you.":HR[L.cause],results:S})};let O=null;const mt=new ge;let et="",ct="";const Z=G=>{if(ct!==t.quality){ct=t.quality;const J=[];e.traverse(A=>{A.visible||J.push(A)});for(const A of J)A.visible=!0;Be(G);for(const A of J)A.visible=!1}Be(G)},Be=G=>{if(t.quality==="low"){G.render(e,n);return}if(G.getDrawingBufferSize(mt),!O){const A=new Dn(mt.x,mt.y,{type:In,samples:t.quality==="high"?4:0});O=new Zb(G,A),O.setPixelRatio(1),O.addPass(new Jb(e,n)),O.addPass(new Ta(new ge(mt.x/2,mt.y/2),.3,.5,1.25)),O.addPass(new jb)}const J=`${mt.x}x${mt.y}`;J!==et&&(et=J,O.setSize(mt.x,mt.y)),O.render()};return{scene:e,camera:n,render:Z,start(){R=!1,N=!1,L.reset(),u.clear(),xe.clear(),m=0,p=0,Fe=!1,ne="",h.clear(),D=0,P=0,I=.8,X=0,B=0,V=0,H=!1,Y=0,$=!0,t.hud.objective("Stay on the rug"),h.caption(Ao[0].caption,ui,1.7),Re(),de=!1,ve=0,be=0,we=0},update(G,J){de||(de=!0,t.hud.say(J.device==="touch"?"Drag to lean. Tap Hop to hop.":J.device==="gamepad"?"Left stick leans. A hops.":"A and D lean. Space hops.",4)),D=bn(D*Math.exp(-G*7)+J.look.x*5,-1,1),P=bn(P*Math.exp(-G*7)+J.look.y*5,-1,1);const A=L.distance;L.step(G,bn(J.move.x+D,-1,1),bn(J.move.y+P,-1,1),J.pressed("jump")),Pe(G,L.distance-A);const S=Math.ceil($n-L.time);L.phase==="ride"&&S<=5&&S!==Y&&(Y=S,De("tick")),Re(),Ge(G),!N&&L.phase!=="ride"&&L.after>(L.phase==="won"?tR:eR)&&nt()},idle(G){!R&&L.phase==="ride"&&(R=!0,$=!0,h.clear(),xe.clear(),L.reset());const J=L.distance;if(R){(L.phase!=="ride"||L.time>$n-2)&&(L.reset(),B=0);const A=Math.sin(C*1.3)*.3;L.step(G,bn((A-L.tiltX)*4-L.spinX*1.4,-1,1)-L.x*.12,bn(L.tiltZ*3+L.spinZ,-1,1),!1),L.x*=Math.exp(-G*1.5)}else L.step(G,0,0,!1);Pe(G,L.distance-J)},snapshot(){return R?{score:0,progress:0,health:1,stats:{speed:0,distance:0,tilt:0,tiltBack:0,place:0,height:0,combo:0,moons:0,pulls:0,dodges:0,candles:0,act:0,pull:0,pullSide:0}}:{score:L.score,progress:L.progress,health:L.phase==="won"?1:L.balance,stats:{speed:Math.round(L.speed*10)/10,distance:Math.round(L.distance*10)/10,tilt:L.tiltX,tiltBack:L.tiltZ,place:L.x,height:L.air,combo:L.combo,moons:L.moonsTaken,pulls:L.pullsSurvived,dodges:L.dodges,candles:L.candlesCleared,act:L.act,pull:L.pullWind,pullSide:L.pullSide}}}}}const YR={title:"Rug Rodeo",tagline:"It is her rug. You are on it.",briefing:"Nana wants her rug back and you are riding it like a bull. Lean to stay on, hop the falling candles and grab paper moons. Last 30 seconds.",theme:{accent:"#ffd35c",ink:"#fff4d6",surface:"#2a0f1c"},actions:{jump:"Hop"},setup:XR},qR=["primary","secondary","jump","dash","use"],tv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],nv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},iu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},$R={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Xf=56,KR=.16;class ZR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,Xf);this.stickVector={x:s/o*(l/Xf),y:-a/o*(l/Xf)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,p;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const m of n)iu[m]&&o.add(iu[m]);for(const m of this.tapped)iu[m]&&o.add(iu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const y=E=>Math.abs(m.axes[E]??0)>KR?m.axes[E]:0,v=y(0),h=y(1),g=y(2),x=y(3);let M=v!==0||h!==0||g!==0||x!==0;i+=v,r-=h,s+=g*2.6*e,a-=x*1.8*e;for(const[E,T]of Object.entries($R))(d=m.buttons[Number(E)])!=null&&d.pressed&&(o.add(T),M=!0);(p=m.buttons[9])!=null&&p.pressed&&(u=!0),M&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:a*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const JR=[],Yf={items:JR},iv=Yf==null?void 0:Yf.items,om=(Array.isArray(iv)?iv:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),QR=new Set(om.map(t=>t.id)),rv=om.some(t=>t.kind==="coin"),ru={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},jR={low:1,medium:1.5,high:2},e3={low:1e6,medium:16e5,high:16e5},Od=new Set,Rn=t=>(t&&Od.size<4e3&&Od.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...Od],writable:!1,configurable:!1});function Ue(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function t3(t,e){var Ae;await W1();let n={...ru},i={},r=0;try{const k=JSON.parse(pn.loadSaved()||"{}");if(k&&typeof k=="object"){const te=k.settings||{};n={volume:typeof te.volume=="number"?Math.min(1,Math.max(0,te.volume)):ru.volume,sensitivity:typeof te.sensitivity=="number"?Math.min(3,Math.max(.2,te.sensitivity)):ru.sensitivity,invertY:te.invertY===!0,quality:["low","medium","high"].includes(te.quality)?te.quality:ru.quality,reducedMotion:typeof te.reducedMotion=="boolean"?te.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},k.store&&typeof k.store=="object"&&(i=k.store),typeof k.best=="number"&&Number.isFinite(k.best)&&(r=Math.max(0,Math.floor(k.best)))}}catch{}const s=()=>pn.save(JSON.stringify({settings:n,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),u=Ue("canvas",{id:"toki-view",tabindex:0}),c=Ue("canvas",{id:"toki-hud-canvas"}),f=Ue("div",{class:"toki-objective"}),d=Ue("div",{class:"toki-meters"}),p=Ue("div",{class:"toki-counters"}),m=Ue("div",{class:"toki-say",role:"status"}),y=Ue("div",{class:"toki-crosshair",hidden:!0}),v=Ue("div",{class:"toki-say-room"},[m]),h=Ue("div",{id:"toki-hud"},[f,d,p,v,y]),g=Ue("div",{class:"toki-safe"}),x=Ue("div",{class:"toki-stick",hidden:!0},[Ue("div",{class:"toki-knob"})]),M=Ue("div",{class:"toki-touch-buttons",hidden:!0}),E=Ue("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ge()}),T=Ue("div",{id:"toki-screen",hidden:!0}),_=Ue("div",{id:"toki-shell"},[u,c,h,x,M,E,T,g]);_.style.setProperty("--accent",t.theme.accent),_.style.setProperty("--ink",t.theme.ink),_.style.setProperty("--surface",t.theme.surface),e.replaceChildren(_),document.title=t.title;const w=new Wb({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=n.quality!=="low",w.shadowMap.type=yx,w.toneMapping=Ac,w.info.autoReset=!1;let U=1,C=0,R=!1;const N=()=>{const k=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),te=Math.sqrt(e3[n.quality]/k),pe=Math.min(window.devicePixelRatio||1,jR[n.quality],te)*U;Math.abs(pe-w.getPixelRatio())>.01&&w.setPixelRatio(pe)};N();const D=new AudioContext,P=D.createGain(),I=D.createAnalyser();I.fftSize=512,P.gain.value=n.volume,P.connect(I),I.connect(D.destination);const X=new Float32Array(I.fftSize);let B=0;const V=new Map,H=new Map;let Y=0,$=null,de=!1;const Fe=[],ne=()=>{const k=_.getBoundingClientRect(),te=e.clientWidth||1,pe=e.clientHeight||1,K=oi=>{const vi=oi.getBoundingClientRect();return vi.width<1||vi.height<1?null:Object.freeze({left:Math.floor(vi.left-k.left),top:Math.floor(vi.top-k.top),right:Math.ceil(vi.right-k.left),bottom:Math.ceil(vi.bottom-k.top)})},Me=window.getComputedStyle(g),We=oi=>Math.max(0,Math.round(parseFloat(oi)||0)),Te=Object.freeze({top:We(Me.paddingTop),right:We(Me.paddingRight),bottom:We(Me.paddingBottom),left:We(Me.paddingLeft)}),at=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),bt=K(f),Nt=K(d),Vt=K(p),wn=K(v),Wn=K(M),$i=K(E);let Di=Te.left,Wt=Te.top,Xn=te-Te.right,gi=pe-Te.bottom;for(const oi of[bt,$i,Vt,Nt,wn])oi&&(oi.top+oi.bottom<pe?Wt=Math.max(Wt,oi.bottom):gi=Math.min(gi,oi.top));return Wn&&Wn.top<gi&&Wn.bottom>Wt&&((Wn.left-Di)*(gi-Wt)>=(Xn-Di)*(Wn.top-Wt)?Xn=Math.min(Xn,Wn.left):gi=Wn.top),Xn=Math.max(Di,Xn),gi=Math.max(Wt,gi),Object.freeze({width:te,height:pe,shape:at==="upright"||at==="short"?at:"wide",touch:!E.hidden,inset:Te,objective:bt,meters:Nt,counters:Vt,say:wn,actions:Wn,pause:$i,free:Object.freeze({left:Di,top:Wt,right:Xn,bottom:gi})})},ve={layout(){return $??($=ne())},onLayout(k){typeof k=="function"&&Fe.length<8&&Fe.push(k)},objective(k){f.textContent!==k&&($=null),f.textContent=Rn(k),f.hidden=!k},meter(k,te,pe){let K=V.get(k);if(pe===null){K==null||K.row.remove(),V.delete(k),$=null;return}if(!K){$=null;const Me=Ue("div",{class:"toki-meter-fill"}),We=Ue("div",{class:"toki-meter"},[Ue("span",{text:Rn(te)}),Ue("div",{class:"toki-meter-track"},[Me])]);d.append(We),K={row:We,fill:Me},V.set(k,K)}K.fill.style.width=`${Math.round(Math.min(1,Math.max(0,pe))*100)}%`},counter(k,te,pe){let K=H.get(k);if(pe===null){K==null||K.row.remove(),H.delete(k),$=null;return}if(!K){$=null;const Me=Ue("strong"),We=Ue("div",{class:"toki-counter"},[Ue("span",{text:Rn(te)}),Me]);p.append(We),K={row:We,value:Me},H.set(k,K)}K.value.textContent!==pe&&((K.value.textContent||"").length!==pe.length&&($=null),K.value.textContent=Rn(pe))},say(k,te=4){m.textContent=Rn(k),m.hidden=!k,$=null,window.clearTimeout(Y),k&&(Y=window.setTimeout(()=>{m.hidden=!0,$=null},te*1e3))},crosshair(k){y.hidden=!k},canvas:c},be=()=>{var k;ve.objective("");for(const te of[...V.keys()])ve.meter(te,"",null);for(const te of[...H.keys()])ve.counter(te,"",null);ve.say(""),ve.crosshair(!1),(k=c.getContext("2d"))==null||k.clearRect(0,0,c.width,c.height)};let we=o?"preview":"title",oe=!1,ie={title:"",reason:"",results:[],newBest:!1};const Le=(k,te)=>typeof k=="string"||typeof k=="number"?String(k).replace(/\s+/g," ").trim().slice(0,te):"",Oe={renderer:w,audio:{ctx:D,out:P},hud:ve,owns:k=>QR.has(k)&&pn.owns(k),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(k,te){const pe=document.createElement("canvas");return pe.width=Math.max(1,Math.min(4096,Math.floor(k))),pe.height=Math.max(1,Math.min(4096,Math.floor(te))),pe},end(k){if(we!=="playing")return;we="ended",oe=!!(k!=null&&k.won),De.releaseAll(),Se();const te=Math.max(0,Math.floor(L.snapshot().score||0)),pe=(Array.isArray(k==null?void 0:k.results)?k.results:[]).slice(0,6).map(Me=>({label:Le(Me==null?void 0:Me.label,24),value:Le(Me==null?void 0:Me.value,24)})).filter(Me=>Me.label&&Me.value),K=te>r;K&&(r=te,s()),ie={title:Le(k==null?void 0:k.title,40),reason:Le(k==null?void 0:k.reason,160),results:pe,newBest:K},pn.gameOver(te,oe),re("ended")},store:{get:k=>i[k],set(k,te){k.length>32||Object.keys(i).length>=16&&!(k in i)||(i[k]=typeof te=="string"?te.slice(0,120):te,s())}}};if(o){const k=(a.get("preview")||"").split(",").filter(Boolean);pn.setOwnedForPreview(k),h.hidden=!0;const te=new Kp;te.background=new Je(1645345),te.add(new e1(14673663,2105898,1.1));const pe=new Id(16777215,2.4);pe.position.set(3,5,4),pe.castShadow=!0,te.add(pe);const K=new Id(10467327,1.2);K.position.set(-4,2,-3),te.add(K);const Me=new je(new Jp(1.6,48),new st({color:2369070,roughness:.9}));Me.rotation.x=-Math.PI/2,Me.receiveShadow=!0,te.add(Me);const We=t.preview?t.preview(Oe,k):new Ht,Te=new Zr().setFromObject(We),at=Te.getSize(new z),bt=Te.getCenter(new z),Nt=1.5/Math.max(at.x,at.y,at.z,.001),Vt=new Ht;We.position.sub(bt),Vt.add(We),Vt.scale.setScalar(Nt),Vt.position.y=at.y*Nt/2+.02,te.add(Vt);const wn=new Jn(38,1,.1,50);wn.position.set(2.1,1.5,2.6),wn.lookAt(0,.7,0);const Wn=()=>{const Wt=e.clientWidth||1,Xn=e.clientHeight||1;w.setSize(Wt,Xn,!1),wn.aspect=Wt/Xn,wn.updateProjectionMatrix()};new ResizeObserver(Wn).observe(e),Wn();let $i=0;const Di=Wt=>{l||(Vt.rotation.y=Wt*6e-4),w.info.reset(),w.render(te,wn),$i+=1,pn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:$i,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,look:ou,audioPeak:0,camera:[wn.position.x,wn.position.y,wn.position.z],yaw:0,pitch:0,device:"keyboard"}),$i===3&&pn.ready(),window.requestAnimationFrame(Di)};window.requestAnimationFrame(Di);return}const He=qR.filter(k=>typeof t.actions[k]=="string"),De=new ZR({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{we==="playing"?Ge():we==="paused"&&et==="pause"&&nt()},onTouch:()=>{ct=!0,Z()},onStick:k=>{x.hidden=!k,k&&(x.style.left=`${k.x}px`,x.style.top=`${k.y}px`,x.firstElementChild.style.transform=`translate(${k.dx}px, ${k.dy}px)`)}});for(const k of He){const te=Ue("button",{type:"button",class:`toki-touch toki-touch-${k}`,text:Rn(t.actions[k])}),pe=K=>Me=>{Me.preventDefault(),De.setTouchAction(k,K)};te.addEventListener("pointerdown",pe(!0));for(const K of["pointerup","pointercancel","pointerleave"])te.addEventListener(K,pe(!1));M.append(te)}let ce=!1;const xe=()=>{var k;if(De.device==="keyboard")try{const te=u.requestPointerLock();(k=te==null?void 0:te.catch)==null||k.call(te,()=>{})}catch{}},Se=()=>{document.pointerLockElement&&document.exitPointerLock(),ce=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?ce=!0:ce&&we==="playing"&&(ce=!1,Ge())}),document.addEventListener("visibilitychange",()=>{document.hidden&&we==="playing"&&Ge()}),u.addEventListener("pointerdown",k=>{window.focus(),we==="playing"&&k.pointerType==="mouse"&&xe()});const L=t.setup(Oe),ye={};for(const k of t.options||[])ye[k.id]=((Ae=k.choices[0])==null?void 0:Ae.id)??"";let Qe=0,Pe=0;const Re=()=>{be(),De.releaseAll(),L.start({...ye}),Qe=0,Pe=0,B=0,we="playing",re(null),D.resume(),pn.gameplayStart(),xe(),R=!1,C=0},Ge=()=>{we==="playing"&&(we="paused",De.releaseAll(),Se(),D.suspend(),re("pause"))},nt=()=>{we==="paused"&&(we="playing",re(null),D.resume(),xe())},O=()=>{be(),we="title",D.resume(),re("title")};pn.onPause(()=>Ge()),pn.onContinue(()=>{we!=="ended"||oe||!rv||!L.resume||(De.releaseAll(),L.resume(),we="playing",re(null),D.resume())}),window.addEventListener("keydown",k=>{k.code!=="Enter"||k.repeat||et!=="title"&&et!=="ended"&&et!=="pause"||(k.preventDefault(),et==="pause"?nt():Re())});const mt=k=>{var te;k&&(window.parent===window||(te=navigator.userActivation)!=null&&te.hasBeenActive)&&k.focus({preventScroll:!0})};let et=null,ct=!1;function Z(){const k=ct&&et===null;M.hidden===k&&($=null,de=!0),M.hidden=!k,E.hidden=!k}let Be="title";const G=(k,te,pe,K=!1)=>Ue("button",{id:k,type:"button",class:K?"toki-button toki-primary":"toki-button",text:te,onclick:pe}),J=(k,te,pe,K)=>Ue("div",{class:"toki-field"},[Ue("span",{class:"toki-label",text:k}),Ue("div",{class:"toki-segmented",role:"group","aria-label":k},te.map(Me=>Ue("button",{type:"button",class:"toki-segment","aria-pressed":String(pe()===Me.id),text:Me.label,onclick:()=>{K(Me.id),re(et)}})))]),A=(k,te,pe,K,Me,We)=>{const Te=Ue("input",{type:"range",min:te,max:pe,step:K,value:Me,"aria-label":k,oninput:()=>{We(Number(Te.value)),s()}});return Ue("label",{class:"toki-field"},[Ue("span",{class:"toki-label",text:k}),Te])},S=(k,te,pe)=>{const K=Ue("input",{type:"checkbox","aria-label":k,oninput:()=>{pe(K.checked),s()}});return K.checked=te,Ue("label",{class:"toki-field toki-toggle"},[Ue("span",{class:"toki-label",text:k}),K])},q=()=>om.length>0&&pn.hasStore()?G("toki-store","Store",()=>pn.openStore()):null;function re(k){if(et=k,Z(),T.hidden=k===null,T.dataset.screen=k??"",h.hidden=we!=="playing"&&we!=="paused",$=null,k===null){T.replaceChildren(),mt(u);return}let te;if(k==="title")te=Ue("div",{class:"toki-panel toki-title"},[Ue("h1",{text:Rn(t.title)}),Ue("p",{class:"toki-tagline",text:Rn(t.tagline)}),Ue("p",{class:"toki-briefing",text:Rn(t.briefing)}),...(t.options||[]).map(pe=>J(Rn(pe.label),pe.choices.map(K=>({id:K.id,label:Rn(K.label)})),()=>ye[pe.id],K=>{ye[pe.id]=K})),Ue("div",{class:"toki-row"},[G("toki-play","Play",Re,!0),q(),G("toki-settings","Settings",()=>{Be="title",re("settings")}),G("toki-controls","Controls",()=>{Be="title",re("controls")})])]);else if(k==="pause")te=Ue("div",{class:"toki-panel"},[Ue("h2",{text:"Paused"}),Ue("div",{class:"toki-column"},[G("toki-resume","Resume",nt,!0),q(),G("toki-settings","Settings",()=>{Be="pause",re("settings")}),G("toki-controls","Controls",()=>{Be="pause",re("controls")}),G("toki-restart","Restart",Re),G("toki-title","Quit to title",O)])]);else if(k==="ended"){const pe=Math.max(0,Math.floor(L.snapshot().score||0)),K=Me=>Me.toLocaleString("en-US");te=Ue("div",{class:`toki-panel toki-ended ${oe?"toki-won":"toki-lost"}`},[Ue("p",{class:"toki-tagline",text:oe?"Run complete":"Run over"}),Ue("h2",{text:Rn(ie.title)||(oe?"You made it":"Not this time")}),ie.reason?Ue("p",{class:"toki-briefing",text:Rn(ie.reason)}):null,Ue("div",{class:"toki-scoreline"},[Ue("div",{class:"toki-score"},[Ue("span",{class:"toki-label",text:"Score"}),Ue("strong",{text:K(pe)})]),Ue("div",{class:"toki-score toki-best"},[Ue("span",{class:"toki-label",text:ie.newBest?"New best":"Best"}),Ue("strong",{text:K(Math.max(r,pe))})])]),ie.results.length?Ue("dl",{class:"toki-results"},ie.results.flatMap(Me=>[Ue("dt",{text:Rn(Me.label)}),Ue("dd",{text:Rn(Me.value)})])):null,Ue("div",{class:"toki-row"},[G("toki-again","Play again",Re,!0),!oe&&rv&&L.resume&&pn.hasContinue()?G("toki-continue","Continue",()=>pn.offerContinue()):null,q(),G("toki-title","Title",O)])])}else if(k==="settings")te=Ue("div",{class:"toki-panel"},[Ue("h2",{text:"Settings"}),A("Volume",0,1,.05,n.volume,pe=>{n.volume=pe,P.gain.value=pe}),A("Look sensitivity",.2,3,.1,n.sensitivity,pe=>{n.sensitivity=pe}),S("Invert look up and down",n.invertY,pe=>{n.invertY=pe}),J("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,pe=>{n.quality=pe,w.shadowMap.enabled=pe!=="low",U=1,R=!1,C=0,N(),s()}),S("Reduce motion",n.reducedMotion,pe=>{n.reducedMotion=pe}),Ue("div",{class:"toki-row"},[G("toki-back","Back",()=>re(Be),!0)])]);else{const pe=[["Move",tv[0][1],"Left stick"],["Look",tv[1][1],"Right stick"],...He.map(K=>[t.actions[K],nv[K].keyboard,nv[K].controller]),["Pause","Esc or P","Start"]];te=Ue("div",{class:"toki-panel"},[Ue("h2",{text:"Controls"}),Ue("table",{class:"toki-table"},[Ue("thead",{},[Ue("tr",{},[Ue("th",{text:""}),Ue("th",{text:"Keyboard and mouse"}),Ue("th",{text:"Controller"})])]),Ue("tbody",{},pe.map(([K,Me,We])=>Ue("tr",{},[Ue("th",{text:K}),Ue("td",{text:Me}),Ue("td",{text:We})])))]),Ue("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ue("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ue("div",{class:"toki-row"},[G("toki-back","Back",()=>re(Be),!0)])])}T.replaceChildren(te),T.scrollTop=0,mt(te.querySelector(".toki-primary"))}const j=()=>{var pe;const k=e.clientWidth||1,te=e.clientHeight||1;N(),w.setSize(k,te,!1),L.camera.aspect=k/te,L.camera.updateProjectionMatrix(),c.width=k,c.height=te,$=null,de=!0,(pe=L.resize)==null||pe.call(L,k,te)};new ResizeObserver(j).observe(e),j();const he=new z,me=new z;let se=ou;const ue=()=>{const k=L.scene,te={...ou,environment:k.environment!==null,fog:k.fog!==null,post:typeof L.render=="function"};return k.traverseVisible(pe=>{if(pe instanceof Cc){te.lights+=1,pe.castShadow&&(te.shadowLights+=1);return}if(!(pe instanceof je))return;te.meshes+=1,pe.castShadow&&(te.casters+=1);const K=Array.isArray(pe.material)?pe.material[0]:pe.material;K&&(K instanceof st?(te.lit+=1,(K.map||K.bumpMap||K.normalMap||K.roughnessMap)&&(te.textured+=1),(K.bumpMap||K.normalMap)&&(te.relief+=1),(te.environment||K.envMap)&&(te.reflecting+=1)):K instanceof Vw||K instanceof Gw||K instanceof lg?(te.lit+=1,(K.map||K.bumpMap||K.normalMap)&&(te.textured+=1),(K.bumpMap||K.normalMap)&&(te.relief+=1),!(K instanceof lg)&&K.envMap&&(te.reflecting+=1)):K instanceof ol?te.unlit+=1:te.custom+=1)}),te},_e=[];let F=performance.now(),fe=0,le=0;const Ce=k=>{var bt;const te=(k-F)/1e3;F=k;const pe=Math.min(Math.max(te,0),1/20);if(le+=1,de){de=!1;const Nt=ve.layout();for(const Vt of Fe)Vt(Nt)}we==="playing"?(De.beginFrame(pe),L.update(pe,De),Qe+=1,Pe+=pe):(we==="title"||we==="ended")&&((bt=L.idle)==null||bt.call(L,pe)),w.info.reset(),L.render?L.render(w):w.render(L.scene,L.camera);const K=te>.25;we!=="paused"&&!K&&(_e.push(te),_e.length>90&&_e.shift());const Me=_e.reduce((Nt,Vt)=>Nt+Vt,0)/Math.max(1,_e.length),We=Me>0?1/Me:0;if(le%6===0&&D.state==="running"){I.getFloatTimeDomainData(X);let Nt=0;for(let Vt=0;Vt<X.length;Vt+=1)Nt+=X[Vt]*X[Vt];B=Math.max(B,Math.sqrt(Nt/X.length))}if(K)fe=0;else if(we!=="paused"&&_e.length>=45&&!R){if(C>0)We<C*1.1&&(R=!0,U=1,N(),_e.length=0),C=0,fe=0;else if(fe=We<50?fe+te:0,fe>1.5&&U>.5){const Nt=U===1;Nt&&(C=We),U=Math.max(.5,U*(Nt?.7:.85)),N(),fe=0,_e.length=0}}(le===2||le%60===0)&&(se=ue());const Te=L.snapshot();L.camera.getWorldPosition(me),L.camera.getWorldDirection(he);const at={phase:we,score:Math.max(0,Math.floor(Te.score||0)),progress:Math.min(1,Math.max(0,Te.progress||0)),health:Math.min(1,Math.max(0,Te.health??1)),stats:Te.stats||{},tick:Qe,runSeconds:Pe,fps:We,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,look:se,audioPeak:B,camera:[me.x,me.y,me.z],yaw:Math.atan2(he.x,he.z),pitch:Math.asin(Math.max(-1,Math.min(1,he.y))),device:De.device};pn.report(at),le===2&&pn.ready(),window.requestAnimationFrame(Ce)};re("title"),window.requestAnimationFrame(Ce)}function n3(){const t=co.useRef(null),e=co.useRef(!1);return co.useEffect(()=>{e.current||!t.current||(e.current=!0,t3(YR,t.current))},[]),gv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}Mx(document.getElementById("root")).render(gv.jsx(n3,{}));
