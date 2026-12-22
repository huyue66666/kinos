function jM(r,e){for(var i=0;i<e.length;i++){const s=e[i];if(typeof s!="string"&&!Array.isArray(s)){for(const l in s)if(l!=="default"&&!(l in r)){const c=Object.getOwnPropertyDescriptor(s,l);c&&Object.defineProperty(r,l,c.get?c:{enumerable:!0,get:()=>s[l]})}}}return Object.freeze(Object.defineProperty(r,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function ZM(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Ed={exports:{}},Ho={};var g_;function QM(){if(g_)return Ho;g_=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var m in l)m!=="key"&&(c[m]=l[m])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:f,ref:l!==void 0?l:null,props:c}}return Ho.Fragment=e,Ho.jsx=i,Ho.jsxs=i,Ho}var __;function JM(){return __||(__=1,Ed.exports=QM()),Ed.exports}var O=JM(),Td={exports:{}},ht={};var v_;function $M(){if(v_)return ht;v_=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),S=Symbol.for("react.activity"),g=Symbol.iterator;function v(N){return N===null||typeof N!="object"?null:(N=g&&N[g]||N["@@iterator"],typeof N=="function"?N:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,x={};function M(N,Q,pe){this.props=N,this.context=Q,this.refs=x,this.updater=pe||y}M.prototype.isReactComponent={},M.prototype.setState=function(N,Q){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,Q,"setState")},M.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function U(){}U.prototype=M.prototype;function B(N,Q,pe){this.props=N,this.context=Q,this.refs=x,this.updater=pe||y}var A=B.prototype=new U;A.constructor=B,w(A,M.prototype),A.isPureReactComponent=!0;var L=Array.isArray;function D(){}var P={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function I(N,Q,pe){var Ee=pe.ref;return{$$typeof:r,type:N,key:Q,ref:Ee!==void 0?Ee:null,props:pe}}function Y(N,Q){return I(N.type,Q,N.props)}function X(N){return typeof N=="object"&&N!==null&&N.$$typeof===r}function $(N){var Q={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(pe){return Q[pe]})}var te=/\/+/g;function G(N,Q){return typeof N=="object"&&N!==null&&N.key!=null?$(""+N.key):Q.toString(36)}function V(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(D,D):(N.status="pending",N.then(function(Q){N.status==="pending"&&(N.status="fulfilled",N.value=Q)},function(Q){N.status==="pending"&&(N.status="rejected",N.reason=Q)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function F(N,Q,pe,Ee,we){var Pe=typeof N;(Pe==="undefined"||Pe==="boolean")&&(N=null);var ae=!1;if(N===null)ae=!0;else switch(Pe){case"bigint":case"string":case"number":ae=!0;break;case"object":switch(N.$$typeof){case r:case e:ae=!0;break;case _:return ae=N._init,F(ae(N._payload),Q,pe,Ee,we)}}if(ae)return we=we(N),ae=Ee===""?"."+G(N,0):Ee,L(we)?(pe="",ae!=null&&(pe=ae.replace(te,"$&/")+"/"),F(we,Q,pe,"",function(et){return et})):we!=null&&(X(we)&&(we=Y(we,pe+(we.key==null||N&&N.key===we.key?"":(""+we.key).replace(te,"$&/")+"/")+ae)),Q.push(we)),1;ae=0;var ve=Ee===""?".":Ee+":";if(L(N))for(var Ce=0;Ce<N.length;Ce++)Ee=N[Ce],Pe=ve+G(Ee,Ce),ae+=F(Ee,Q,pe,Pe,we);else if(Ce=v(N),typeof Ce=="function")for(N=Ce.call(N),Ce=0;!(Ee=N.next()).done;)Ee=Ee.value,Pe=ve+G(Ee,Ce++),ae+=F(Ee,Q,pe,Pe,we);else if(Pe==="object"){if(typeof N.then=="function")return F(V(N),Q,pe,Ee,we);throw Q=String(N),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return ae}function H(N,Q,pe){if(N==null)return N;var Ee=[],we=0;return F(N,Ee,"","",function(Pe){return Q.call(pe,Pe,we++)}),Ee}function le(N){if(N._status===-1){var Q=N._result;Q=Q(),Q.then(function(pe){(N._status===0||N._status===-1)&&(N._status=1,N._result=pe)},function(pe){(N._status===0||N._status===-1)&&(N._status=2,N._result=pe)}),N._status===-1&&(N._status=0,N._result=Q)}if(N._status===1)return N._result.default;throw N._result}var ne=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)},ie={map:H,forEach:function(N,Q,pe){H(N,function(){Q.apply(this,arguments)},pe)},count:function(N){var Q=0;return H(N,function(){Q++}),Q},toArray:function(N){return H(N,function(Q){return Q})||[]},only:function(N){if(!X(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return ht.Activity=S,ht.Children=ie,ht.Component=M,ht.Fragment=i,ht.Profiler=l,ht.PureComponent=B,ht.StrictMode=s,ht.Suspense=p,ht.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,ht.__COMPILER_RUNTIME={__proto__:null,c:function(N){return P.H.useMemoCache(N)}},ht.cache=function(N){return function(){return N.apply(null,arguments)}},ht.cacheSignal=function(){return null},ht.cloneElement=function(N,Q,pe){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var Ee=w({},N.props),we=N.key;if(Q!=null)for(Pe in Q.key!==void 0&&(we=""+Q.key),Q)!T.call(Q,Pe)||Pe==="key"||Pe==="__self"||Pe==="__source"||Pe==="ref"&&Q.ref===void 0||(Ee[Pe]=Q[Pe]);var Pe=arguments.length-2;if(Pe===1)Ee.children=pe;else if(1<Pe){for(var ae=Array(Pe),ve=0;ve<Pe;ve++)ae[ve]=arguments[ve+2];Ee.children=ae}return I(N.type,we,Ee)},ht.createContext=function(N){return N={$$typeof:f,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:c,_context:N},N},ht.createElement=function(N,Q,pe){var Ee,we={},Pe=null;if(Q!=null)for(Ee in Q.key!==void 0&&(Pe=""+Q.key),Q)T.call(Q,Ee)&&Ee!=="key"&&Ee!=="__self"&&Ee!=="__source"&&(we[Ee]=Q[Ee]);var ae=arguments.length-2;if(ae===1)we.children=pe;else if(1<ae){for(var ve=Array(ae),Ce=0;Ce<ae;Ce++)ve[Ce]=arguments[Ce+2];we.children=ve}if(N&&N.defaultProps)for(Ee in ae=N.defaultProps,ae)we[Ee]===void 0&&(we[Ee]=ae[Ee]);return I(N,Pe,we)},ht.createRef=function(){return{current:null}},ht.forwardRef=function(N){return{$$typeof:m,render:N}},ht.isValidElement=X,ht.lazy=function(N){return{$$typeof:_,_payload:{_status:-1,_result:N},_init:le}},ht.memo=function(N,Q){return{$$typeof:h,type:N,compare:Q===void 0?null:Q}},ht.startTransition=function(N){var Q=P.T,pe={};P.T=pe;try{var Ee=N(),we=P.S;we!==null&&we(pe,Ee),typeof Ee=="object"&&Ee!==null&&typeof Ee.then=="function"&&Ee.then(D,ne)}catch(Pe){ne(Pe)}finally{Q!==null&&pe.types!==null&&(Q.types=pe.types),P.T=Q}},ht.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},ht.use=function(N){return P.H.use(N)},ht.useActionState=function(N,Q,pe){return P.H.useActionState(N,Q,pe)},ht.useCallback=function(N,Q){return P.H.useCallback(N,Q)},ht.useContext=function(N){return P.H.useContext(N)},ht.useDebugValue=function(){},ht.useDeferredValue=function(N,Q){return P.H.useDeferredValue(N,Q)},ht.useEffect=function(N,Q){return P.H.useEffect(N,Q)},ht.useEffectEvent=function(N){return P.H.useEffectEvent(N)},ht.useId=function(){return P.H.useId()},ht.useImperativeHandle=function(N,Q,pe){return P.H.useImperativeHandle(N,Q,pe)},ht.useInsertionEffect=function(N,Q){return P.H.useInsertionEffect(N,Q)},ht.useLayoutEffect=function(N,Q){return P.H.useLayoutEffect(N,Q)},ht.useMemo=function(N,Q){return P.H.useMemo(N,Q)},ht.useOptimistic=function(N,Q){return P.H.useOptimistic(N,Q)},ht.useReducer=function(N,Q,pe){return P.H.useReducer(N,Q,pe)},ht.useRef=function(N){return P.H.useRef(N)},ht.useState=function(N){return P.H.useState(N)},ht.useSyncExternalStore=function(N,Q,pe){return P.H.useSyncExternalStore(N,Q,pe)},ht.useTransition=function(){return P.H.useTransition()},ht.version="19.2.1",ht}var x_;function fu(){return x_||(x_=1,Td.exports=$M()),Td.exports}var dt=fu();const ey=ZM(dt),ty=jM({__proto__:null,default:ey},[dt]);var Ad={exports:{}},Go={},Rd={exports:{}},wd={};var S_;function ny(){return S_||(S_=1,(function(r){function e(F,H){var le=F.length;F.push(H);e:for(;0<le;){var ne=le-1>>>1,ie=F[ne];if(0<l(ie,H))F[ne]=H,F[le]=ie,le=ne;else break e}}function i(F){return F.length===0?null:F[0]}function s(F){if(F.length===0)return null;var H=F[0],le=F.pop();if(le!==H){F[0]=le;e:for(var ne=0,ie=F.length,N=ie>>>1;ne<N;){var Q=2*(ne+1)-1,pe=F[Q],Ee=Q+1,we=F[Ee];if(0>l(pe,le))Ee<ie&&0>l(we,pe)?(F[ne]=we,F[Ee]=le,ne=Ee):(F[ne]=pe,F[Q]=le,ne=Q);else if(Ee<ie&&0>l(we,le))F[ne]=we,F[Ee]=le,ne=Ee;else break e}}return H}function l(F,H){var le=F.sortIndex-H.sortIndex;return le!==0?le:F.id-H.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var f=Date,m=f.now();r.unstable_now=function(){return f.now()-m}}var p=[],h=[],_=1,S=null,g=3,v=!1,y=!1,w=!1,x=!1,M=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function A(F){for(var H=i(h);H!==null;){if(H.callback===null)s(h);else if(H.startTime<=F)s(h),H.sortIndex=H.expirationTime,e(p,H);else break;H=i(h)}}function L(F){if(w=!1,A(F),!y)if(i(p)!==null)y=!0,D||(D=!0,$());else{var H=i(h);H!==null&&V(L,H.startTime-F)}}var D=!1,P=-1,T=5,I=-1;function Y(){return x?!0:!(r.unstable_now()-I<T)}function X(){if(x=!1,D){var F=r.unstable_now();I=F;var H=!0;try{e:{y=!1,w&&(w=!1,U(P),P=-1),v=!0;var le=g;try{t:{for(A(F),S=i(p);S!==null&&!(S.expirationTime>F&&Y());){var ne=S.callback;if(typeof ne=="function"){S.callback=null,g=S.priorityLevel;var ie=ne(S.expirationTime<=F);if(F=r.unstable_now(),typeof ie=="function"){S.callback=ie,A(F),H=!0;break t}S===i(p)&&s(p),A(F)}else s(p);S=i(p)}if(S!==null)H=!0;else{var N=i(h);N!==null&&V(L,N.startTime-F),H=!1}}break e}finally{S=null,g=le,v=!1}H=void 0}}finally{H?$():D=!1}}}var $;if(typeof B=="function")$=function(){B(X)};else if(typeof MessageChannel<"u"){var te=new MessageChannel,G=te.port2;te.port1.onmessage=X,$=function(){G.postMessage(null)}}else $=function(){M(X,0)};function V(F,H){P=M(function(){F(r.unstable_now())},H)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(F){F.callback=null},r.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<F?Math.floor(1e3/F):5},r.unstable_getCurrentPriorityLevel=function(){return g},r.unstable_next=function(F){switch(g){case 1:case 2:case 3:var H=3;break;default:H=g}var le=g;g=H;try{return F()}finally{g=le}},r.unstable_requestPaint=function(){x=!0},r.unstable_runWithPriority=function(F,H){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var le=g;g=F;try{return H()}finally{g=le}},r.unstable_scheduleCallback=function(F,H,le){var ne=r.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?ne+le:ne):le=ne,F){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=le+ie,F={id:_++,callback:H,priorityLevel:F,startTime:le,expirationTime:ie,sortIndex:-1},le>ne?(F.sortIndex=le,e(h,F),i(p)===null&&F===i(h)&&(w?(U(P),P=-1):w=!0,V(L,le-ne))):(F.sortIndex=ie,e(p,F),y||v||(y=!0,D||(D=!0,$()))),F},r.unstable_shouldYield=Y,r.unstable_wrapCallback=function(F){var H=g;return function(){var le=g;g=H;try{return F.apply(this,arguments)}finally{g=le}}}})(wd)),wd}var M_;function iy(){return M_||(M_=1,Rd.exports=ny()),Rd.exports}var Cd={exports:{}},Pn={};var y_;function ay(){if(y_)return Pn;y_=1;var r=fu();function e(p){var h="https://react.dev/errors/"+p;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)h+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+p+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,h,_){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:""+S,children:p,containerInfo:h,implementation:_}}var f=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(p,h){if(p==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Pn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Pn.createPortal=function(p,h){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(e(299));return c(p,h,null,_)},Pn.flushSync=function(p){var h=f.T,_=s.p;try{if(f.T=null,s.p=2,p)return p()}finally{f.T=h,s.p=_,s.d.f()}},Pn.preconnect=function(p,h){typeof p=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,s.d.C(p,h))},Pn.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},Pn.preinit=function(p,h){if(typeof p=="string"&&h&&typeof h.as=="string"){var _=h.as,S=m(_,h.crossOrigin),g=typeof h.integrity=="string"?h.integrity:void 0,v=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;_==="style"?s.d.S(p,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:S,integrity:g,fetchPriority:v}):_==="script"&&s.d.X(p,{crossOrigin:S,integrity:g,fetchPriority:v,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Pn.preinitModule=function(p,h){if(typeof p=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var _=m(h.as,h.crossOrigin);s.d.M(p,{crossOrigin:_,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&s.d.M(p)},Pn.preload=function(p,h){if(typeof p=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var _=h.as,S=m(_,h.crossOrigin);s.d.L(p,_,{crossOrigin:S,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Pn.preloadModule=function(p,h){if(typeof p=="string")if(h){var _=m(h.as,h.crossOrigin);s.d.m(p,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:_,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else s.d.m(p)},Pn.requestFormReset=function(p){s.d.r(p)},Pn.unstable_batchedUpdates=function(p,h){return p(h)},Pn.useFormState=function(p,h,_){return f.H.useFormState(p,h,_)},Pn.useFormStatus=function(){return f.H.useHostTransitionStatus()},Pn.version="19.2.1",Pn}var b_;function sy(){if(b_)return Cd.exports;b_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Cd.exports=ay(),Cd.exports}var E_;function ry(){if(E_)return Go;E_=1;var r=iy(),e=fu(),i=sy();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function f(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(s(188))}function h(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,o=n;;){var u=a.return;if(u===null)break;var d=u.alternate;if(d===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===a)return p(u),t;if(d===o)return p(u),n;d=d.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=d;else{for(var b=!1,C=u.child;C;){if(C===a){b=!0,a=u,o=d;break}if(C===o){b=!0,o=u,a=d;break}C=C.sibling}if(!b){for(C=d.child;C;){if(C===a){b=!0,a=d,o=u;break}if(C===o){b=!0,o=d,a=u;break}C=C.sibling}if(!b)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}var S=Object.assign,g=Symbol.for("react.element"),v=Symbol.for("react.transitional.element"),y=Symbol.for("react.portal"),w=Symbol.for("react.fragment"),x=Symbol.for("react.strict_mode"),M=Symbol.for("react.profiler"),U=Symbol.for("react.consumer"),B=Symbol.for("react.context"),A=Symbol.for("react.forward_ref"),L=Symbol.for("react.suspense"),D=Symbol.for("react.suspense_list"),P=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),I=Symbol.for("react.activity"),Y=Symbol.for("react.memo_cache_sentinel"),X=Symbol.iterator;function $(t){return t===null||typeof t!="object"?null:(t=X&&t[X]||t["@@iterator"],typeof t=="function"?t:null)}var te=Symbol.for("react.client.reference");function G(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===te?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case w:return"Fragment";case M:return"Profiler";case x:return"StrictMode";case L:return"Suspense";case D:return"SuspenseList";case I:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case y:return"Portal";case B:return t.displayName||"Context";case U:return(t._context.displayName||"Context")+".Consumer";case A:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case P:return n=t.displayName||null,n!==null?n:G(t.type)||"Memo";case T:n=t._payload,t=t._init;try{return G(t(n))}catch{}}return null}var V=Array.isArray,F=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},ne=[],ie=-1;function N(t){return{current:t}}function Q(t){0>ie||(t.current=ne[ie],ne[ie]=null,ie--)}function pe(t,n){ie++,ne[ie]=t.current,t.current=n}var Ee=N(null),we=N(null),Pe=N(null),ae=N(null);function ve(t,n){switch(pe(Pe,n),pe(we,t),pe(Ee,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?z0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=z0(n),t=H0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Q(Ee),pe(Ee,t)}function Ce(){Q(Ee),Q(we),Q(Pe)}function et(t){t.memoizedState!==null&&pe(ae,t);var n=Ee.current,a=H0(n,t.type);n!==a&&(pe(we,t),pe(Ee,a))}function Se(t){we.current===t&&(Q(Ee),Q(we)),ae.current===t&&(Q(ae),Fo._currentValue=le)}var qe,Mt;function tt(t){if(qe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);qe=n&&n[1]||"",Mt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qe+t+Mt}var rt=!1;function bt(t,n){if(!t||rt)return"";rt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var Te=function(){throw Error()};if(Object.defineProperty(Te.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Te,[])}catch(_e){var de=_e}Reflect.construct(t,[],Te)}else{try{Te.call()}catch(_e){de=_e}t.call(Te.prototype)}}else{try{throw Error()}catch(_e){de=_e}(Te=t())&&typeof Te.catch=="function"&&Te.catch(function(){})}}catch(_e){if(_e&&de&&typeof _e.stack=="string")return[_e.stack,de.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),b=d[0],C=d[1];if(b&&C){var k=b.split(`
`),fe=C.split(`
`);for(u=o=0;o<k.length&&!k[o].includes("DetermineComponentFrameRoot");)o++;for(;u<fe.length&&!fe[u].includes("DetermineComponentFrameRoot");)u++;if(o===k.length||u===fe.length)for(o=k.length-1,u=fe.length-1;1<=o&&0<=u&&k[o]!==fe[u];)u--;for(;1<=o&&0<=u;o--,u--)if(k[o]!==fe[u]){if(o!==1||u!==1)do if(o--,u--,0>u||k[o]!==fe[u]){var Me=`
`+k[o].replace(" at new "," at ");return t.displayName&&Me.includes("<anonymous>")&&(Me=Me.replace("<anonymous>",t.displayName)),Me}while(1<=o&&0<=u);break}}}finally{rt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?tt(a):""}function lt(t,n){switch(t.tag){case 26:case 27:case 5:return tt(t.type);case 16:return tt("Lazy");case 13:return t.child!==n&&n!==null?tt("Suspense Fallback"):tt("Suspense");case 19:return tt("SuspenseList");case 0:case 15:return bt(t.type,!1);case 11:return bt(t.type.render,!1);case 1:return bt(t.type,!0);case 31:return tt("Activity");default:return""}}function ot(t){try{var n="",a=null;do n+=lt(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Pt=Object.prototype.hasOwnProperty,Zt=r.unstable_scheduleCallback,Be=r.unstable_cancelCallback,ft=r.unstable_shouldYield,W=r.unstable_requestPaint,Et=r.unstable_now,wt=r.unstable_getCurrentPriorityLevel,z=r.unstable_ImmediatePriority,E=r.unstable_UserBlockingPriority,J=r.unstable_NormalPriority,ce=r.unstable_LowPriority,me=r.unstable_IdlePriority,Re=r.log,Ue=r.unstable_setDisableYieldValue,ge=null,Z=null;function ye(t){if(typeof Re=="function"&&Ue(t),Z&&typeof Z.setStrictMode=="function")try{Z.setStrictMode(ge,t)}catch{}}var Oe=Math.clz32?Math.clz32:je,Le=Math.log,Ne=Math.LN2;function je(t){return t>>>=0,t===0?32:31-(Le(t)/Ne|0)|0}var nt=256,ct=262144,j=4194304;function De(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function xe(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var u=0,d=t.suspendedLanes,b=t.pingedLanes;t=t.warmLanes;var C=o&134217727;return C!==0?(o=C&~d,o!==0?u=De(o):(b&=C,b!==0?u=De(b):a||(a=C&~t,a!==0&&(u=De(a))))):(C=o&~d,C!==0?u=De(C):b!==0?u=De(b):a||(a=o&~t,a!==0&&(u=De(a)))),u===0?0:n!==0&&n!==u&&(n&d)===0&&(d=u&-u,a=n&-n,d>=a||d===32&&(a&4194048)!==0)?n:u}function Fe(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ze(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ae(){var t=j;return j<<=1,(j&62914560)===0&&(j=4194304),t}function Je(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ke(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function kt(t,n,a,o,u,d){var b=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var C=t.entanglements,k=t.expirationTimes,fe=t.hiddenUpdates;for(a=b&~a;0<a;){var Me=31-Oe(a),Te=1<<Me;C[Me]=0,k[Me]=-1;var de=fe[Me];if(de!==null)for(fe[Me]=null,Me=0;Me<de.length;Me++){var _e=de[Me];_e!==null&&(_e.lane&=-536870913)}a&=~Te}o!==0&&Lt(t,o,0),d!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=d&~(b&~n))}function Lt(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Oe(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function On(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Oe(a),u=1<<o;u&n|t[o]&n&&(t[o]|=n),a&=~u}}function si(t,n){var a=n&-n;return a=(a&42)!==0?1:Kr(a),(a&(t.suspendedLanes|n))!==0?0:a}function Kr(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function jr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Zr(){var t=H.p;return t!==0?t:(t=window.event,t===void 0?32:c_(t.type))}function Xs(t,n){var a=H.p;try{return H.p=t,n()}finally{H.p=a}}var Vi=Math.random().toString(36).slice(2),dn="__reactFiber$"+Vi,Rn="__reactProps$"+Vi,jn="__reactContainer$"+Vi,us="__reactEvents$"+Vi,cl="__reactListeners$"+Vi,ul="__reactHandles$"+Vi,fs="__reactResources$"+Vi,Na="__reactMarker$"+Vi;function Ua(t){delete t[dn],delete t[Rn],delete t[us],delete t[cl],delete t[ul]}function aa(t){var n=t[dn];if(n)return n;for(var a=t.parentNode;a;){if(n=a[jn]||a[dn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Y0(t);t!==null;){if(a=t[dn])return a;t=Y0(t)}return n}t=a,a=t.parentNode}return null}function sa(t){if(t=t[dn]||t[jn]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ds(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function La(t){var n=t[fs];return n||(n=t[fs]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function hn(t){t[Na]=!0}var fl=new Set,Qr={};function R(t,n){q(t,n),q(t+"Capture",n)}function q(t,n){for(Qr[t]=n,t=0;t<n.length;t++)fl.add(n[t])}var he=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),re={},oe={};function He(t){return Pt.call(oe,t)?!0:Pt.call(re,t)?!1:he.test(t)?oe[t]=!0:(re[t]=!0,!1)}function Xe(t,n,a){if(He(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function Ie(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function ke(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+o)}}function Ve(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function mt(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function yt(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,d=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(b){a=""+b,d.call(this,b)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(b){a=""+b},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ze(t){if(!t._valueTracker){var n=mt(t)?"checked":"value";t._valueTracker=yt(t,n,""+t[n])}}function Ft(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=mt(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}function $t(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Qt=/[\n"\\]/g;function vt(t){return t.replace(Qt,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function pn(t,n,a,o,u,d,b,C){t.name="",b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.type=b:t.removeAttribute("type"),n!=null?b==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Ve(n)):t.value!==""+Ve(n)&&(t.value=""+Ve(n)):b!=="submit"&&b!=="reset"||t.removeAttribute("value"),n!=null?Sn(t,b,Ve(n)):a!=null?Sn(t,b,Ve(a)):o!=null&&t.removeAttribute("value"),u==null&&d!=null&&(t.defaultChecked=!!d),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?t.name=""+Ve(C):t.removeAttribute("name")}function Ye(t,n,a,o,u,d,b,C){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(t.type=d),n!=null||a!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){Ze(t);return}a=a!=null?""+Ve(a):"",n=n!=null?""+Ve(n):a,C||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=C?t.checked:!!o,t.defaultChecked=!!o,b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"&&(t.name=b),Ze(t)}function Sn(t,n,a){n==="number"&&$t(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function xt(t,n,a,o){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&o&&(t[a].defaultSelected=!0)}else{for(a=""+Ve(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Gn(t,n,a){if(n!=null&&(n=""+Ve(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Ve(a):""}function ri(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(V(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=Ve(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),Ze(t)}function kn(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Oa=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ht(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||Oa.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function nn(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&Ht(t,u,o)}else for(var d in n)n.hasOwnProperty(d)&&Ht(t,d,n[d])}function _i(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var qt=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Xi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Di(t){return Xi.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function vi(){}var Su=null;function Mu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ws=null,qs=null;function Bp(t){var n=sa(t);if(n&&(t=n.stateNode)){var a=t[Rn]||null;e:switch(t=n.stateNode,n.type){case"input":if(pn(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+vt(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var u=o[Rn]||null;if(!u)throw Error(s(90));pn(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&Ft(o)}break e;case"textarea":Gn(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&xt(t,!!a.multiple,n,!1)}}}var yu=!1;function zp(t,n,a){if(yu)return t(n,a);yu=!0;try{var o=t(n);return o}finally{if(yu=!1,(Ws!==null||qs!==null)&&(Jl(),Ws&&(n=Ws,t=qs,qs=Ws=null,Bp(n),t)))for(n=0;n<t.length;n++)Bp(t[n])}}function Jr(t,n){var a=t.stateNode;if(a===null)return null;var o=a[Rn]||null;if(o===null)return null;a=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bu=!1;if(ra)try{var $r={};Object.defineProperty($r,"passive",{get:function(){bu=!0}}),window.addEventListener("test",$r,$r),window.removeEventListener("test",$r,$r)}catch{bu=!1}var Pa=null,Eu=null,dl=null;function Hp(){if(dl)return dl;var t,n=Eu,a=n.length,o,u="value"in Pa?Pa.value:Pa.textContent,d=u.length;for(t=0;t<a&&n[t]===u[t];t++);var b=a-t;for(o=1;o<=b&&n[a-o]===u[d-o];o++);return dl=u.slice(t,1<o?1-o:void 0)}function hl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function pl(){return!0}function Gp(){return!1}function Zn(t){function n(a,o,u,d,b){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=d,this.target=b,this.currentTarget=null;for(var C in t)t.hasOwnProperty(C)&&(a=t[C],this[C]=a?a(d):d[C]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?pl:Gp,this.isPropagationStopped=Gp,this}return S(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=pl)},persist:function(){},isPersistent:pl}),n}var hs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ml=Zn(hs),eo=S({},hs,{view:0,detail:0}),Yx=Zn(eo),Tu,Au,to,gl=S({},eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==to&&(to&&t.type==="mousemove"?(Tu=t.screenX-to.screenX,Au=t.screenY-to.screenY):Au=Tu=0,to=t),Tu)},movementY:function(t){return"movementY"in t?t.movementY:Au}}),kp=Zn(gl),Kx=S({},gl,{dataTransfer:0}),jx=Zn(Kx),Zx=S({},eo,{relatedTarget:0}),Ru=Zn(Zx),Qx=S({},hs,{animationName:0,elapsedTime:0,pseudoElement:0}),Jx=Zn(Qx),$x=S({},hs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),eS=Zn($x),tS=S({},hs,{data:0}),Vp=Zn(tS),nS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},iS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},aS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=aS[t])?!!n[t]:!1}function wu(){return sS}var rS=S({},eo,{key:function(t){if(t.key){var n=nS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?iS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wu,charCode:function(t){return t.type==="keypress"?hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),oS=Zn(rS),lS=S({},gl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xp=Zn(lS),cS=S({},eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wu}),uS=Zn(cS),fS=S({},hs,{propertyName:0,elapsedTime:0,pseudoElement:0}),dS=Zn(fS),hS=S({},gl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),pS=Zn(hS),mS=S({},hs,{newState:0,oldState:0}),gS=Zn(mS),_S=[9,13,27,32],Cu=ra&&"CompositionEvent"in window,no=null;ra&&"documentMode"in document&&(no=document.documentMode);var vS=ra&&"TextEvent"in window&&!no,Wp=ra&&(!Cu||no&&8<no&&11>=no),qp=" ",Yp=!1;function Kp(t,n){switch(t){case"keyup":return _S.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ys=!1;function xS(t,n){switch(t){case"compositionend":return jp(n);case"keypress":return n.which!==32?null:(Yp=!0,qp);case"textInput":return t=n.data,t===qp&&Yp?null:t;default:return null}}function SS(t,n){if(Ys)return t==="compositionend"||!Cu&&Kp(t,n)?(t=Hp(),dl=Eu=Pa=null,Ys=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Wp&&n.locale!=="ko"?null:n.data;default:return null}}var MS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!MS[t.type]:n==="textarea"}function Qp(t,n,a,o){Ws?qs?qs.push(o):qs=[o]:Ws=o,n=sc(n,"onChange"),0<n.length&&(a=new ml("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var io=null,ao=null;function yS(t){L0(t,0)}function _l(t){var n=ds(t);if(Ft(n))return t}function Jp(t,n){if(t==="change")return n}var $p=!1;if(ra){var Du;if(ra){var Nu="oninput"in document;if(!Nu){var em=document.createElement("div");em.setAttribute("oninput","return;"),Nu=typeof em.oninput=="function"}Du=Nu}else Du=!1;$p=Du&&(!document.documentMode||9<document.documentMode)}function tm(){io&&(io.detachEvent("onpropertychange",nm),ao=io=null)}function nm(t){if(t.propertyName==="value"&&_l(ao)){var n=[];Qp(n,ao,t,Mu(t)),zp(yS,n)}}function bS(t,n,a){t==="focusin"?(tm(),io=n,ao=a,io.attachEvent("onpropertychange",nm)):t==="focusout"&&tm()}function ES(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return _l(ao)}function TS(t,n){if(t==="click")return _l(n)}function AS(t,n){if(t==="input"||t==="change")return _l(n)}function RS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var oi=typeof Object.is=="function"?Object.is:RS;function so(t,n){if(oi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!Pt.call(n,u)||!oi(t[u],n[u]))return!1}return!0}function im(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function am(t,n){var a=im(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=im(a)}}function sm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?sm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function rm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=$t(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=$t(t.document)}return n}function Uu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var wS=ra&&"documentMode"in document&&11>=document.documentMode,Ks=null,Lu=null,ro=null,Ou=!1;function om(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ou||Ks==null||Ks!==$t(o)||(o=Ks,"selectionStart"in o&&Uu(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),ro&&so(ro,o)||(ro=o,o=sc(Lu,"onSelect"),0<o.length&&(n=new ml("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Ks)))}function ps(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var js={animationend:ps("Animation","AnimationEnd"),animationiteration:ps("Animation","AnimationIteration"),animationstart:ps("Animation","AnimationStart"),transitionrun:ps("Transition","TransitionRun"),transitionstart:ps("Transition","TransitionStart"),transitioncancel:ps("Transition","TransitionCancel"),transitionend:ps("Transition","TransitionEnd")},Pu={},lm={};ra&&(lm=document.createElement("div").style,"AnimationEvent"in window||(delete js.animationend.animation,delete js.animationiteration.animation,delete js.animationstart.animation),"TransitionEvent"in window||delete js.transitionend.transition);function ms(t){if(Pu[t])return Pu[t];if(!js[t])return t;var n=js[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in lm)return Pu[t]=n[a];return t}var cm=ms("animationend"),um=ms("animationiteration"),fm=ms("animationstart"),CS=ms("transitionrun"),DS=ms("transitionstart"),NS=ms("transitioncancel"),dm=ms("transitionend"),hm=new Map,Fu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Fu.push("scrollEnd");function Ni(t,n){hm.set(t,n),R(n,[t])}var vl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},xi=[],Zs=0,Iu=0;function xl(){for(var t=Zs,n=Iu=Zs=0;n<t;){var a=xi[n];xi[n++]=null;var o=xi[n];xi[n++]=null;var u=xi[n];xi[n++]=null;var d=xi[n];if(xi[n++]=null,o!==null&&u!==null){var b=o.pending;b===null?u.next=u:(u.next=b.next,b.next=u),o.pending=u}d!==0&&pm(a,u,d)}}function Sl(t,n,a,o){xi[Zs++]=t,xi[Zs++]=n,xi[Zs++]=a,xi[Zs++]=o,Iu|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Bu(t,n,a,o){return Sl(t,n,a,o),Ml(t)}function gs(t,n){return Sl(t,null,null,n),Ml(t)}function pm(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var u=!1,d=t.return;d!==null;)d.childLanes|=a,o=d.alternate,o!==null&&(o.childLanes|=a),d.tag===22&&(t=d.stateNode,t===null||t._visibility&1||(u=!0)),t=d,d=d.return;return t.tag===3?(d=t.stateNode,u&&n!==null&&(u=31-Oe(a),t=d.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=a|536870912),d):null}function Ml(t){if(50<Co)throw Co=0,Kf=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Qs={};function US(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function li(t,n,a,o){return new US(t,n,a,o)}function zu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=li(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function mm(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function yl(t,n,a,o,u,d){var b=0;if(o=t,typeof t=="function")zu(t)&&(b=1);else if(typeof t=="string")b=IM(t,a,Ee.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case I:return t=li(31,a,n,u),t.elementType=I,t.lanes=d,t;case w:return _s(a.children,u,d,n);case x:b=8,u|=24;break;case M:return t=li(12,a,n,u|2),t.elementType=M,t.lanes=d,t;case L:return t=li(13,a,n,u),t.elementType=L,t.lanes=d,t;case D:return t=li(19,a,n,u),t.elementType=D,t.lanes=d,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case B:b=10;break e;case U:b=9;break e;case A:b=11;break e;case P:b=14;break e;case T:b=16,o=null;break e}b=29,a=Error(s(130,t===null?"null":typeof t,"")),o=null}return n=li(b,a,n,u),n.elementType=t,n.type=o,n.lanes=d,n}function _s(t,n,a,o){return t=li(7,t,o,n),t.lanes=a,t}function Hu(t,n,a){return t=li(6,t,null,n),t.lanes=a,t}function gm(t){var n=li(18,null,null,0);return n.stateNode=t,n}function Gu(t,n,a){return n=li(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var _m=new WeakMap;function Si(t,n){if(typeof t=="object"&&t!==null){var a=_m.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ot(n)},_m.set(t,n),n)}return{value:t,source:n,stack:ot(n)}}var Js=[],$s=0,bl=null,oo=0,Mi=[],yi=0,Fa=null,Wi=1,qi="";function la(t,n){Js[$s++]=oo,Js[$s++]=bl,bl=t,oo=n}function vm(t,n,a){Mi[yi++]=Wi,Mi[yi++]=qi,Mi[yi++]=Fa,Fa=t;var o=Wi;t=qi;var u=32-Oe(o)-1;o&=~(1<<u),a+=1;var d=32-Oe(n)+u;if(30<d){var b=u-u%5;d=(o&(1<<b)-1).toString(32),o>>=b,u-=b,Wi=1<<32-Oe(n)+u|a<<u|o,qi=d+t}else Wi=1<<d|a<<u|o,qi=t}function ku(t){t.return!==null&&(la(t,1),vm(t,1,0))}function Vu(t){for(;t===bl;)bl=Js[--$s],Js[$s]=null,oo=Js[--$s],Js[$s]=null;for(;t===Fa;)Fa=Mi[--yi],Mi[yi]=null,qi=Mi[--yi],Mi[yi]=null,Wi=Mi[--yi],Mi[yi]=null}function xm(t,n){Mi[yi++]=Wi,Mi[yi++]=qi,Mi[yi++]=Fa,Wi=n.id,qi=n.overflow,Fa=t}var wn=null,en=null,Ot=!1,Ia=null,bi=!1,Xu=Error(s(519));function Ba(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw lo(Si(n,t)),Xu}function Sm(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[dn]=t,n[Rn]=o,a){case"dialog":At("cancel",n),At("close",n);break;case"iframe":case"object":case"embed":At("load",n);break;case"video":case"audio":for(a=0;a<No.length;a++)At(No[a],n);break;case"source":At("error",n);break;case"img":case"image":case"link":At("error",n),At("load",n);break;case"details":At("toggle",n);break;case"input":At("invalid",n),Ye(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":At("invalid",n);break;case"textarea":At("invalid",n),ri(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||I0(n.textContent,a)?(o.popover!=null&&(At("beforetoggle",n),At("toggle",n)),o.onScroll!=null&&At("scroll",n),o.onScrollEnd!=null&&At("scrollend",n),o.onClick!=null&&(n.onclick=vi),n=!0):n=!1,n||Ba(t,!0)}function Mm(t){for(wn=t.return;wn;)switch(wn.tag){case 5:case 31:case 13:bi=!1;return;case 27:case 3:bi=!0;return;default:wn=wn.return}}function er(t){if(t!==wn)return!1;if(!Ot)return Mm(t),Ot=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||cd(t.type,t.memoizedProps)),a=!a),a&&en&&Ba(t),Mm(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));en=q0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));en=q0(t)}else n===27?(n=en,Ja(t.type)?(t=pd,pd=null,en=t):en=n):en=wn?Ti(t.stateNode.nextSibling):null;return!0}function vs(){en=wn=null,Ot=!1}function Wu(){var t=Ia;return t!==null&&(ei===null?ei=t:ei.push.apply(ei,t),Ia=null),t}function lo(t){Ia===null?Ia=[t]:Ia.push(t)}var qu=N(null),xs=null,ca=null;function za(t,n,a){pe(qu,n._currentValue),n._currentValue=a}function ua(t){t._currentValue=qu.current,Q(qu)}function Yu(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function Ku(t,n,a,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var d=u.dependencies;if(d!==null){var b=u.child;d=d.firstContext;e:for(;d!==null;){var C=d;d=u;for(var k=0;k<n.length;k++)if(C.context===n[k]){d.lanes|=a,C=d.alternate,C!==null&&(C.lanes|=a),Yu(d.return,a,t),o||(b=null);break e}d=C.next}}else if(u.tag===18){if(b=u.return,b===null)throw Error(s(341));b.lanes|=a,d=b.alternate,d!==null&&(d.lanes|=a),Yu(b,a,t),b=null}else b=u.child;if(b!==null)b.return=u;else for(b=u;b!==null;){if(b===t){b=null;break}if(u=b.sibling,u!==null){u.return=b.return,b=u;break}b=b.return}u=b}}function tr(t,n,a,o){t=null;for(var u=n,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var b=u.alternate;if(b===null)throw Error(s(387));if(b=b.memoizedProps,b!==null){var C=u.type;oi(u.pendingProps.value,b.value)||(t!==null?t.push(C):t=[C])}}else if(u===ae.current){if(b=u.alternate,b===null)throw Error(s(387));b.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Fo):t=[Fo])}u=u.return}t!==null&&Ku(n,t,a,o),n.flags|=262144}function El(t){for(t=t.firstContext;t!==null;){if(!oi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ss(t){xs=t,ca=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Cn(t){return ym(xs,t)}function Tl(t,n){return xs===null&&Ss(t),ym(t,n)}function ym(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ca===null){if(t===null)throw Error(s(308));ca=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ca=ca.next=n;return a}var LS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},OS=r.unstable_scheduleCallback,PS=r.unstable_NormalPriority,mn={$$typeof:B,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ju(){return{controller:new LS,data:new Map,refCount:0}}function co(t){t.refCount--,t.refCount===0&&OS(PS,function(){t.controller.abort()})}var uo=null,Zu=0,nr=0,ir=null;function FS(t,n){if(uo===null){var a=uo=[];Zu=0,nr=ed(),ir={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Zu++,n.then(bm,bm),n}function bm(){if(--Zu===0&&uo!==null){ir!==null&&(ir.status="fulfilled");var t=uo;uo=null,nr=0,ir=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function IS(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var Em=F.S;F.S=function(t,n){o0=Et(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&FS(t,n),Em!==null&&Em(t,n)};var Ms=N(null);function Qu(){var t=Ms.current;return t!==null?t:Jt.pooledCache}function Al(t,n){n===null?pe(Ms,Ms.current):pe(Ms,n.pool)}function Tm(){var t=Qu();return t===null?null:{parent:mn._currentValue,pool:t}}var ar=Error(s(460)),Ju=Error(s(474)),Rl=Error(s(542)),wl={then:function(){}};function Am(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Rm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(vi,vi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Cm(t),t;default:if(typeof n.status=="string")n.then(vi,vi);else{if(t=Jt,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Cm(t),t}throw bs=n,ar}}function ys(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(bs=a,ar):a}}var bs=null;function wm(){if(bs===null)throw Error(s(459));var t=bs;return bs=null,t}function Cm(t){if(t===ar||t===Rl)throw Error(s(483))}var sr=null,fo=0;function Cl(t){var n=fo;return fo+=1,sr===null&&(sr=[]),Rm(sr,t,n)}function ho(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Dl(t,n){throw n.$$typeof===g?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Dm(t){function n(ee,K){if(t){var ue=ee.deletions;ue===null?(ee.deletions=[K],ee.flags|=16):ue.push(K)}}function a(ee,K){if(!t)return null;for(;K!==null;)n(ee,K),K=K.sibling;return null}function o(ee){for(var K=new Map;ee!==null;)ee.key!==null?K.set(ee.key,ee):K.set(ee.index,ee),ee=ee.sibling;return K}function u(ee,K){return ee=oa(ee,K),ee.index=0,ee.sibling=null,ee}function d(ee,K,ue){return ee.index=ue,t?(ue=ee.alternate,ue!==null?(ue=ue.index,ue<K?(ee.flags|=67108866,K):ue):(ee.flags|=67108866,K)):(ee.flags|=1048576,K)}function b(ee){return t&&ee.alternate===null&&(ee.flags|=67108866),ee}function C(ee,K,ue,be){return K===null||K.tag!==6?(K=Hu(ue,ee.mode,be),K.return=ee,K):(K=u(K,ue),K.return=ee,K)}function k(ee,K,ue,be){var it=ue.type;return it===w?Me(ee,K,ue.props.children,be,ue.key):K!==null&&(K.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===T&&ys(it)===K.type)?(K=u(K,ue.props),ho(K,ue),K.return=ee,K):(K=yl(ue.type,ue.key,ue.props,null,ee.mode,be),ho(K,ue),K.return=ee,K)}function fe(ee,K,ue,be){return K===null||K.tag!==4||K.stateNode.containerInfo!==ue.containerInfo||K.stateNode.implementation!==ue.implementation?(K=Gu(ue,ee.mode,be),K.return=ee,K):(K=u(K,ue.children||[]),K.return=ee,K)}function Me(ee,K,ue,be,it){return K===null||K.tag!==7?(K=_s(ue,ee.mode,be,it),K.return=ee,K):(K=u(K,ue),K.return=ee,K)}function Te(ee,K,ue){if(typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint")return K=Hu(""+K,ee.mode,ue),K.return=ee,K;if(typeof K=="object"&&K!==null){switch(K.$$typeof){case v:return ue=yl(K.type,K.key,K.props,null,ee.mode,ue),ho(ue,K),ue.return=ee,ue;case y:return K=Gu(K,ee.mode,ue),K.return=ee,K;case T:return K=ys(K),Te(ee,K,ue)}if(V(K)||$(K))return K=_s(K,ee.mode,ue,null),K.return=ee,K;if(typeof K.then=="function")return Te(ee,Cl(K),ue);if(K.$$typeof===B)return Te(ee,Tl(ee,K),ue);Dl(ee,K)}return null}function de(ee,K,ue,be){var it=K!==null?K.key:null;if(typeof ue=="string"&&ue!==""||typeof ue=="number"||typeof ue=="bigint")return it!==null?null:C(ee,K,""+ue,be);if(typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case v:return ue.key===it?k(ee,K,ue,be):null;case y:return ue.key===it?fe(ee,K,ue,be):null;case T:return ue=ys(ue),de(ee,K,ue,be)}if(V(ue)||$(ue))return it!==null?null:Me(ee,K,ue,be,null);if(typeof ue.then=="function")return de(ee,K,Cl(ue),be);if(ue.$$typeof===B)return de(ee,K,Tl(ee,ue),be);Dl(ee,ue)}return null}function _e(ee,K,ue,be,it){if(typeof be=="string"&&be!==""||typeof be=="number"||typeof be=="bigint")return ee=ee.get(ue)||null,C(K,ee,""+be,it);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case v:return ee=ee.get(be.key===null?ue:be.key)||null,k(K,ee,be,it);case y:return ee=ee.get(be.key===null?ue:be.key)||null,fe(K,ee,be,it);case T:return be=ys(be),_e(ee,K,ue,be,it)}if(V(be)||$(be))return ee=ee.get(ue)||null,Me(K,ee,be,it,null);if(typeof be.then=="function")return _e(ee,K,ue,Cl(be),it);if(be.$$typeof===B)return _e(ee,K,ue,Tl(K,be),it);Dl(K,be)}return null}function Qe(ee,K,ue,be){for(var it=null,It=null,$e=K,_t=K=0,Dt=null;$e!==null&&_t<ue.length;_t++){$e.index>_t?(Dt=$e,$e=null):Dt=$e.sibling;var Bt=de(ee,$e,ue[_t],be);if(Bt===null){$e===null&&($e=Dt);break}t&&$e&&Bt.alternate===null&&n(ee,$e),K=d(Bt,K,_t),It===null?it=Bt:It.sibling=Bt,It=Bt,$e=Dt}if(_t===ue.length)return a(ee,$e),Ot&&la(ee,_t),it;if($e===null){for(;_t<ue.length;_t++)$e=Te(ee,ue[_t],be),$e!==null&&(K=d($e,K,_t),It===null?it=$e:It.sibling=$e,It=$e);return Ot&&la(ee,_t),it}for($e=o($e);_t<ue.length;_t++)Dt=_e($e,ee,_t,ue[_t],be),Dt!==null&&(t&&Dt.alternate!==null&&$e.delete(Dt.key===null?_t:Dt.key),K=d(Dt,K,_t),It===null?it=Dt:It.sibling=Dt,It=Dt);return t&&$e.forEach(function(is){return n(ee,is)}),Ot&&la(ee,_t),it}function st(ee,K,ue,be){if(ue==null)throw Error(s(151));for(var it=null,It=null,$e=K,_t=K=0,Dt=null,Bt=ue.next();$e!==null&&!Bt.done;_t++,Bt=ue.next()){$e.index>_t?(Dt=$e,$e=null):Dt=$e.sibling;var is=de(ee,$e,Bt.value,be);if(is===null){$e===null&&($e=Dt);break}t&&$e&&is.alternate===null&&n(ee,$e),K=d(is,K,_t),It===null?it=is:It.sibling=is,It=is,$e=Dt}if(Bt.done)return a(ee,$e),Ot&&la(ee,_t),it;if($e===null){for(;!Bt.done;_t++,Bt=ue.next())Bt=Te(ee,Bt.value,be),Bt!==null&&(K=d(Bt,K,_t),It===null?it=Bt:It.sibling=Bt,It=Bt);return Ot&&la(ee,_t),it}for($e=o($e);!Bt.done;_t++,Bt=ue.next())Bt=_e($e,ee,_t,Bt.value,be),Bt!==null&&(t&&Bt.alternate!==null&&$e.delete(Bt.key===null?_t:Bt.key),K=d(Bt,K,_t),It===null?it=Bt:It.sibling=Bt,It=Bt);return t&&$e.forEach(function(KM){return n(ee,KM)}),Ot&&la(ee,_t),it}function jt(ee,K,ue,be){if(typeof ue=="object"&&ue!==null&&ue.type===w&&ue.key===null&&(ue=ue.props.children),typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case v:e:{for(var it=ue.key;K!==null;){if(K.key===it){if(it=ue.type,it===w){if(K.tag===7){a(ee,K.sibling),be=u(K,ue.props.children),be.return=ee,ee=be;break e}}else if(K.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===T&&ys(it)===K.type){a(ee,K.sibling),be=u(K,ue.props),ho(be,ue),be.return=ee,ee=be;break e}a(ee,K);break}else n(ee,K);K=K.sibling}ue.type===w?(be=_s(ue.props.children,ee.mode,be,ue.key),be.return=ee,ee=be):(be=yl(ue.type,ue.key,ue.props,null,ee.mode,be),ho(be,ue),be.return=ee,ee=be)}return b(ee);case y:e:{for(it=ue.key;K!==null;){if(K.key===it)if(K.tag===4&&K.stateNode.containerInfo===ue.containerInfo&&K.stateNode.implementation===ue.implementation){a(ee,K.sibling),be=u(K,ue.children||[]),be.return=ee,ee=be;break e}else{a(ee,K);break}else n(ee,K);K=K.sibling}be=Gu(ue,ee.mode,be),be.return=ee,ee=be}return b(ee);case T:return ue=ys(ue),jt(ee,K,ue,be)}if(V(ue))return Qe(ee,K,ue,be);if($(ue)){if(it=$(ue),typeof it!="function")throw Error(s(150));return ue=it.call(ue),st(ee,K,ue,be)}if(typeof ue.then=="function")return jt(ee,K,Cl(ue),be);if(ue.$$typeof===B)return jt(ee,K,Tl(ee,ue),be);Dl(ee,ue)}return typeof ue=="string"&&ue!==""||typeof ue=="number"||typeof ue=="bigint"?(ue=""+ue,K!==null&&K.tag===6?(a(ee,K.sibling),be=u(K,ue),be.return=ee,ee=be):(a(ee,K),be=Hu(ue,ee.mode,be),be.return=ee,ee=be),b(ee)):a(ee,K)}return function(ee,K,ue,be){try{fo=0;var it=jt(ee,K,ue,be);return sr=null,it}catch($e){if($e===ar||$e===Rl)throw $e;var It=li(29,$e,null,ee.mode);return It.lanes=be,It.return=ee,It}}}var Es=Dm(!0),Nm=Dm(!1),Ha=!1;function $u(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ef(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ka(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Gt&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Ml(t),pm(t,null,a),n}return Sl(t,o,n,a),Ml(t)}function po(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,On(t,a)}}function tf(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,d=null;if(a=a.firstBaseUpdate,a!==null){do{var b={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};d===null?u=d=b:d=d.next=b,a=a.next}while(a!==null);d===null?u=d=n:d=d.next=n}else u=d=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var nf=!1;function mo(){if(nf){var t=ir;if(t!==null)throw t}}function go(t,n,a,o){nf=!1;var u=t.updateQueue;Ha=!1;var d=u.firstBaseUpdate,b=u.lastBaseUpdate,C=u.shared.pending;if(C!==null){u.shared.pending=null;var k=C,fe=k.next;k.next=null,b===null?d=fe:b.next=fe,b=k;var Me=t.alternate;Me!==null&&(Me=Me.updateQueue,C=Me.lastBaseUpdate,C!==b&&(C===null?Me.firstBaseUpdate=fe:C.next=fe,Me.lastBaseUpdate=k))}if(d!==null){var Te=u.baseState;b=0,Me=fe=k=null,C=d;do{var de=C.lane&-536870913,_e=de!==C.lane;if(_e?(Ct&de)===de:(o&de)===de){de!==0&&de===nr&&(nf=!0),Me!==null&&(Me=Me.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});e:{var Qe=t,st=C;de=n;var jt=a;switch(st.tag){case 1:if(Qe=st.payload,typeof Qe=="function"){Te=Qe.call(jt,Te,de);break e}Te=Qe;break e;case 3:Qe.flags=Qe.flags&-65537|128;case 0:if(Qe=st.payload,de=typeof Qe=="function"?Qe.call(jt,Te,de):Qe,de==null)break e;Te=S({},Te,de);break e;case 2:Ha=!0}}de=C.callback,de!==null&&(t.flags|=64,_e&&(t.flags|=8192),_e=u.callbacks,_e===null?u.callbacks=[de]:_e.push(de))}else _e={lane:de,tag:C.tag,payload:C.payload,callback:C.callback,next:null},Me===null?(fe=Me=_e,k=Te):Me=Me.next=_e,b|=de;if(C=C.next,C===null){if(C=u.shared.pending,C===null)break;_e=C,C=_e.next,_e.next=null,u.lastBaseUpdate=_e,u.shared.pending=null}}while(!0);Me===null&&(k=Te),u.baseState=k,u.firstBaseUpdate=fe,u.lastBaseUpdate=Me,d===null&&(u.shared.lanes=0),Ya|=b,t.lanes=b,t.memoizedState=Te}}function Um(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Lm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Um(a[t],n)}var rr=N(null),Nl=N(0);function Om(t,n){t=xa,pe(Nl,t),pe(rr,n),xa=t|n.baseLanes}function af(){pe(Nl,xa),pe(rr,rr.current)}function sf(){xa=Nl.current,Q(rr),Q(Nl)}var ci=N(null),Ei=null;function Va(t){var n=t.alternate;pe(cn,cn.current&1),pe(ci,t),Ei===null&&(n===null||rr.current!==null||n.memoizedState!==null)&&(Ei=t)}function rf(t){pe(cn,cn.current),pe(ci,t),Ei===null&&(Ei=t)}function Pm(t){t.tag===22?(pe(cn,cn.current),pe(ci,t),Ei===null&&(Ei=t)):Xa()}function Xa(){pe(cn,cn.current),pe(ci,ci.current)}function ui(t){Q(ci),Ei===t&&(Ei=null),Q(cn)}var cn=N(0);function Ul(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||dd(a)||hd(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,gt=null,Yt=null,gn=null,Ll=!1,or=!1,Ts=!1,Ol=0,_o=0,lr=null,BS=0;function sn(){throw Error(s(321))}function of(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!oi(t[a],n[a]))return!1;return!0}function lf(t,n,a,o,u,d){return fa=d,gt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,F.H=t===null||t.memoizedState===null?vg:bf,Ts=!1,d=a(o,u),Ts=!1,or&&(d=Im(n,a,o,u)),Fm(t),d}function Fm(t){F.H=So;var n=Yt!==null&&Yt.next!==null;if(fa=0,gn=Yt=gt=null,Ll=!1,_o=0,lr=null,n)throw Error(s(300));t===null||_n||(t=t.dependencies,t!==null&&El(t)&&(_n=!0))}function Im(t,n,a,o){gt=t;var u=0;do{if(or&&(lr=null),_o=0,or=!1,25<=u)throw Error(s(301));if(u+=1,gn=Yt=null,t.updateQueue!=null){var d=t.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}F.H=xg,d=n(a,o)}while(or);return d}function zS(){var t=F.H,n=t.useState()[0];return n=typeof n.then=="function"?vo(n):n,t=t.useState()[0],(Yt!==null?Yt.memoizedState:null)!==t&&(gt.flags|=1024),n}function cf(){var t=Ol!==0;return Ol=0,t}function uf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function ff(t){if(Ll){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Ll=!1}fa=0,gn=Yt=gt=null,or=!1,_o=Ol=0,lr=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?gt.memoizedState=gn=t:gn=gn.next=t,gn}function un(){if(Yt===null){var t=gt.alternate;t=t!==null?t.memoizedState:null}else t=Yt.next;var n=gn===null?gt.memoizedState:gn.next;if(n!==null)gn=n,Yt=t;else{if(t===null)throw gt.alternate===null?Error(s(467)):Error(s(310));Yt=t,t={memoizedState:Yt.memoizedState,baseState:Yt.baseState,baseQueue:Yt.baseQueue,queue:Yt.queue,next:null},gn===null?gt.memoizedState=gn=t:gn=gn.next=t}return gn}function Pl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function vo(t){var n=_o;return _o+=1,lr===null&&(lr=[]),t=Rm(lr,t,n),n=gt,(gn===null?n.memoizedState:gn.next)===null&&(n=n.alternate,F.H=n===null||n.memoizedState===null?vg:bf),t}function Fl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return vo(t);if(t.$$typeof===B)return Cn(t)}throw Error(s(438,String(t)))}function df(t){var n=null,a=gt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=gt.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Pl(),gt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=Y;return n.index++,a}function da(t,n){return typeof n=="function"?n(t):n}function Il(t){var n=un();return hf(n,Yt,t)}function hf(t,n,a){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=t.baseQueue,d=o.pending;if(d!==null){if(u!==null){var b=u.next;u.next=d.next,d.next=b}n.baseQueue=u=d,o.pending=null}if(d=t.baseState,u===null)t.memoizedState=d;else{n=u.next;var C=b=null,k=null,fe=n,Me=!1;do{var Te=fe.lane&-536870913;if(Te!==fe.lane?(Ct&Te)===Te:(fa&Te)===Te){var de=fe.revertLane;if(de===0)k!==null&&(k=k.next={lane:0,revertLane:0,gesture:null,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null}),Te===nr&&(Me=!0);else if((fa&de)===de){fe=fe.next,de===nr&&(Me=!0);continue}else Te={lane:0,revertLane:fe.revertLane,gesture:null,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null},k===null?(C=k=Te,b=d):k=k.next=Te,gt.lanes|=de,Ya|=de;Te=fe.action,Ts&&a(d,Te),d=fe.hasEagerState?fe.eagerState:a(d,Te)}else de={lane:Te,revertLane:fe.revertLane,gesture:fe.gesture,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null},k===null?(C=k=de,b=d):k=k.next=de,gt.lanes|=Te,Ya|=Te;fe=fe.next}while(fe!==null&&fe!==n);if(k===null?b=d:k.next=C,!oi(d,t.memoizedState)&&(_n=!0,Me&&(a=ir,a!==null)))throw a;t.memoizedState=d,t.baseState=b,t.baseQueue=k,o.lastRenderedState=d}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function pf(t){var n=un(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var o=a.dispatch,u=a.pending,d=n.memoizedState;if(u!==null){a.pending=null;var b=u=u.next;do d=t(d,b.action),b=b.next;while(b!==u);oi(d,n.memoizedState)||(_n=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),a.lastRenderedState=d}return[d,o]}function Bm(t,n,a){var o=gt,u=un(),d=Ot;if(d){if(a===void 0)throw Error(s(407));a=a()}else a=n();var b=!oi((Yt||u).memoizedState,a);if(b&&(u.memoizedState=a,_n=!0),u=u.queue,_f(Gm.bind(null,o,u,t),[t]),u.getSnapshot!==n||b||gn!==null&&gn.memoizedState.tag&1){if(o.flags|=2048,cr(9,{destroy:void 0},Hm.bind(null,o,u,a,n),null),Jt===null)throw Error(s(349));d||(fa&127)!==0||zm(o,n,a)}return a}function zm(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=gt.updateQueue,n===null?(n=Pl(),gt.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Hm(t,n,a,o){n.value=a,n.getSnapshot=o,km(n)&&Vm(t)}function Gm(t,n,a){return a(function(){km(n)&&Vm(t)})}function km(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!oi(t,a)}catch{return!0}}function Vm(t){var n=gs(t,2);n!==null&&ti(n,t,2)}function mf(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),Ts){ye(!0);try{a()}finally{ye(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},n}function Xm(t,n,a,o){return t.baseState=a,hf(t,Yt,typeof o=="function"?o:da)}function HS(t,n,a,o,u){if(Hl(t))throw Error(s(485));if(t=n.action,t!==null){var d={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(b){d.listeners.push(b)}};F.T!==null?a(!0):d.isTransition=!1,o(d),a=n.pending,a===null?(d.next=n.pending=d,Wm(n,d)):(d.next=a.next,n.pending=a.next=d)}}function Wm(t,n){var a=n.action,o=n.payload,u=t.state;if(n.isTransition){var d=F.T,b={};F.T=b;try{var C=a(u,o),k=F.S;k!==null&&k(b,C),qm(t,n,C)}catch(fe){gf(t,n,fe)}finally{d!==null&&b.types!==null&&(d.types=b.types),F.T=d}}else try{d=a(u,o),qm(t,n,d)}catch(fe){gf(t,n,fe)}}function qm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Ym(t,n,o)},function(o){return gf(t,n,o)}):Ym(t,n,a)}function Ym(t,n,a){n.status="fulfilled",n.value=a,Km(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Wm(t,a)))}function gf(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Km(n),n=n.next;while(n!==o)}t.action=null}function Km(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function jm(t,n){return n}function Zm(t,n){if(Ot){var a=Jt.formState;if(a!==null){e:{var o=gt;if(Ot){if(en){t:{for(var u=en,d=bi;u.nodeType!==8;){if(!d){u=null;break t}if(u=Ti(u.nextSibling),u===null){u=null;break t}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){en=Ti(u.nextSibling),o=u.data==="F!";break e}}Ba(o)}o=!1}o&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:jm,lastRenderedState:n},a.queue=o,a=mg.bind(null,gt,o),o.dispatch=a,o=mf(!1),d=yf.bind(null,gt,!1,o.queue),o=Vn(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,a=HS.bind(null,gt,u,d,a),u.dispatch=a,o.memoizedState=t,[n,a,!1]}function Qm(t){var n=un();return Jm(n,Yt,t)}function Jm(t,n,a){if(n=hf(t,n,jm)[0],t=Il(da)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=vo(n)}catch(b){throw b===ar?Rl:b}else o=n;n=un();var u=n.queue,d=u.dispatch;return a!==n.memoizedState&&(gt.flags|=2048,cr(9,{destroy:void 0},GS.bind(null,u,a),null)),[o,d,t]}function GS(t,n){t.action=n}function $m(t){var n=un(),a=Yt;if(a!==null)return Jm(n,a,t);un(),n=n.memoizedState,a=un();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function cr(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=gt.updateQueue,n===null&&(n=Pl(),gt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function eg(){return un().memoizedState}function Bl(t,n,a,o){var u=Vn();gt.flags|=t,u.memoizedState=cr(1|n,{destroy:void 0},a,o===void 0?null:o)}function zl(t,n,a,o){var u=un();o=o===void 0?null:o;var d=u.memoizedState.inst;Yt!==null&&o!==null&&of(o,Yt.memoizedState.deps)?u.memoizedState=cr(n,d,a,o):(gt.flags|=t,u.memoizedState=cr(1|n,d,a,o))}function tg(t,n){Bl(8390656,8,t,n)}function _f(t,n){zl(2048,8,t,n)}function kS(t){gt.flags|=4;var n=gt.updateQueue;if(n===null)n=Pl(),gt.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function ng(t){var n=un().memoizedState;return kS({ref:n,nextImpl:t}),function(){if((Gt&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function ig(t,n){return zl(4,2,t,n)}function ag(t,n){return zl(4,4,t,n)}function sg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function rg(t,n,a){a=a!=null?a.concat([t]):null,zl(4,4,sg.bind(null,n,t),a)}function vf(){}function og(t,n){var a=un();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&of(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function lg(t,n){var a=un();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&of(n,o[1]))return o[0];if(o=t(),Ts){ye(!0);try{t()}finally{ye(!1)}}return a.memoizedState=[o,n],o}function xf(t,n,a){return a===void 0||(fa&1073741824)!==0&&(Ct&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=c0(),gt.lanes|=t,Ya|=t,a)}function cg(t,n,a,o){return oi(a,n)?a:rr.current!==null?(t=xf(t,a,o),oi(t,n)||(_n=!0),t):(fa&42)===0||(fa&1073741824)!==0&&(Ct&261930)===0?(_n=!0,t.memoizedState=a):(t=c0(),gt.lanes|=t,Ya|=t,n)}function ug(t,n,a,o,u){var d=H.p;H.p=d!==0&&8>d?d:8;var b=F.T,C={};F.T=C,yf(t,!1,n,a);try{var k=u(),fe=F.S;if(fe!==null&&fe(C,k),k!==null&&typeof k=="object"&&typeof k.then=="function"){var Me=IS(k,o);xo(t,n,Me,hi(t))}else xo(t,n,o,hi(t))}catch(Te){xo(t,n,{then:function(){},status:"rejected",reason:Te},hi())}finally{H.p=d,b!==null&&C.types!==null&&(b.types=C.types),F.T=b}}function VS(){}function Sf(t,n,a,o){if(t.tag!==5)throw Error(s(476));var u=fg(t).queue;ug(t,u,n,le,a===null?VS:function(){return dg(t),a(o)})}function fg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:le},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function dg(t){var n=fg(t);n.next===null&&(n=t.alternate.memoizedState),xo(t,n.next.queue,{},hi())}function Mf(){return Cn(Fo)}function hg(){return un().memoizedState}function pg(){return un().memoizedState}function XS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=hi();t=Ga(a);var o=ka(n,t,a);o!==null&&(ti(o,n,a),po(o,n,a)),n={cache:ju()},t.payload=n;return}n=n.return}}function WS(t,n,a){var o=hi();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Hl(t)?gg(n,a):(a=Bu(t,n,a,o),a!==null&&(ti(a,t,o),_g(a,n,o)))}function mg(t,n,a){var o=hi();xo(t,n,a,o)}function xo(t,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Hl(t))gg(n,u);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var b=n.lastRenderedState,C=d(b,a);if(u.hasEagerState=!0,u.eagerState=C,oi(C,b))return Sl(t,n,u,0),Jt===null&&xl(),!1}catch{}if(a=Bu(t,n,u,o),a!==null)return ti(a,t,o),_g(a,n,o),!0}return!1}function yf(t,n,a,o){if(o={lane:2,revertLane:ed(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Hl(t)){if(n)throw Error(s(479))}else n=Bu(t,a,o,2),n!==null&&ti(n,t,2)}function Hl(t){var n=t.alternate;return t===gt||n!==null&&n===gt}function gg(t,n){or=Ll=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function _g(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,On(t,a)}}var So={readContext:Cn,use:Fl,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn};So.useEffectEvent=sn;var vg={readContext:Cn,use:Fl,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:Cn,useEffect:tg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Bl(4194308,4,sg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Bl(4194308,4,t,n)},useInsertionEffect:function(t,n){Bl(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var o=t();if(Ts){ye(!0);try{t()}finally{ye(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=Vn();if(a!==void 0){var u=a(n);if(Ts){ye(!0);try{a(n)}finally{ye(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=WS.bind(null,gt,t),[o.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=mf(t);var n=t.queue,a=mg.bind(null,gt,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:vf,useDeferredValue:function(t,n){var a=Vn();return xf(a,t,n)},useTransition:function(){var t=mf(!1);return t=ug.bind(null,gt,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=gt,u=Vn();if(Ot){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Jt===null)throw Error(s(349));(Ct&127)!==0||zm(o,n,a)}u.memoizedState=a;var d={value:a,getSnapshot:n};return u.queue=d,tg(Gm.bind(null,o,d,t),[t]),o.flags|=2048,cr(9,{destroy:void 0},Hm.bind(null,o,d,a,n),null),a},useId:function(){var t=Vn(),n=Jt.identifierPrefix;if(Ot){var a=qi,o=Wi;a=(o&~(1<<32-Oe(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Ol++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=BS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Mf,useFormState:Zm,useActionState:Zm,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=yf.bind(null,gt,!0,a),a.dispatch=n,[t,n]},useMemoCache:df,useCacheRefresh:function(){return Vn().memoizedState=XS.bind(null,gt)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Gt&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},bf={readContext:Cn,use:Fl,useCallback:og,useContext:Cn,useEffect:_f,useImperativeHandle:rg,useInsertionEffect:ig,useLayoutEffect:ag,useMemo:lg,useReducer:Il,useRef:eg,useState:function(){return Il(da)},useDebugValue:vf,useDeferredValue:function(t,n){var a=un();return cg(a,Yt.memoizedState,t,n)},useTransition:function(){var t=Il(da)[0],n=un().memoizedState;return[typeof t=="boolean"?t:vo(t),n]},useSyncExternalStore:Bm,useId:hg,useHostTransitionStatus:Mf,useFormState:Qm,useActionState:Qm,useOptimistic:function(t,n){var a=un();return Xm(a,Yt,t,n)},useMemoCache:df,useCacheRefresh:pg};bf.useEffectEvent=ng;var xg={readContext:Cn,use:Fl,useCallback:og,useContext:Cn,useEffect:_f,useImperativeHandle:rg,useInsertionEffect:ig,useLayoutEffect:ag,useMemo:lg,useReducer:pf,useRef:eg,useState:function(){return pf(da)},useDebugValue:vf,useDeferredValue:function(t,n){var a=un();return Yt===null?xf(a,t,n):cg(a,Yt.memoizedState,t,n)},useTransition:function(){var t=pf(da)[0],n=un().memoizedState;return[typeof t=="boolean"?t:vo(t),n]},useSyncExternalStore:Bm,useId:hg,useHostTransitionStatus:Mf,useFormState:$m,useActionState:$m,useOptimistic:function(t,n){var a=un();return Yt!==null?Xm(a,Yt,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:df,useCacheRefresh:pg};xg.useEffectEvent=ng;function Ef(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:S({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Tf={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=hi(),u=Ga(o);u.payload=n,a!=null&&(u.callback=a),n=ka(t,u,o),n!==null&&(ti(n,t,o),po(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=hi(),u=Ga(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ka(t,u,o),n!==null&&(ti(n,t,o),po(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=hi(),o=Ga(a);o.tag=2,n!=null&&(o.callback=n),n=ka(t,o,a),n!==null&&(ti(n,t,a),po(n,t,a))}};function Sg(t,n,a,o,u,d,b){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,d,b):n.prototype&&n.prototype.isPureReactComponent?!so(a,o)||!so(u,d):!0}function Mg(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&Tf.enqueueReplaceState(n,n.state,null)}function As(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=S({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function yg(t){vl(t)}function bg(t){console.error(t)}function Eg(t){vl(t)}function Gl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Tg(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Af(t,n,a){return a=Ga(a),a.tag=3,a.payload={element:null},a.callback=function(){Gl(t,n)},a}function Ag(t){return t=Ga(t),t.tag=3,t}function Rg(t,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var d=o.value;t.payload=function(){return u(d)},t.callback=function(){Tg(n,a,o)}}var b=a.stateNode;b!==null&&typeof b.componentDidCatch=="function"&&(t.callback=function(){Tg(n,a,o),typeof u!="function"&&(Ka===null?Ka=new Set([this]):Ka.add(this));var C=o.stack;this.componentDidCatch(o.value,{componentStack:C!==null?C:""})})}function qS(t,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&tr(n,a,u,!0),a=ci.current,a!==null){switch(a.tag){case 31:case 13:return Ei===null?$l():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===wl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Qf(t,o,u)),!1;case 22:return a.flags|=65536,o===wl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Qf(t,o,u)),!1}throw Error(s(435,a.tag))}return Qf(t,o,u),$l(),!1}if(Ot)return n=ci.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Xu&&(t=Error(s(422),{cause:o}),lo(Si(t,a)))):(o!==Xu&&(n=Error(s(423),{cause:o}),lo(Si(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=Si(o,a),u=Af(t.stateNode,o,u),tf(t,u),rn!==4&&(rn=2)),!1;var d=Error(s(520),{cause:o});if(d=Si(d,a),wo===null?wo=[d]:wo.push(d),rn!==4&&(rn=2),n===null)return!0;o=Si(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Af(a.stateNode,o,t),tf(a,t),!1;case 1:if(n=a.type,d=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Ka===null||!Ka.has(d))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Ag(u),Rg(u,t,a,o),tf(a,u),!1}a=a.return}while(a!==null);return!1}var Rf=Error(s(461)),_n=!1;function Dn(t,n,a,o){n.child=t===null?Nm(n,null,a,o):Es(n,t.child,a,o)}function wg(t,n,a,o,u){a=a.render;var d=n.ref;if("ref"in o){var b={};for(var C in o)C!=="ref"&&(b[C]=o[C])}else b=o;return Ss(n),o=lf(t,n,a,b,d,u),C=cf(),t!==null&&!_n?(uf(t,n,u),ha(t,n,u)):(Ot&&C&&ku(n),n.flags|=1,Dn(t,n,o,u),n.child)}function Cg(t,n,a,o,u){if(t===null){var d=a.type;return typeof d=="function"&&!zu(d)&&d.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=d,Dg(t,n,d,o,u)):(t=yl(a.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,!Pf(t,u)){var b=d.memoizedProps;if(a=a.compare,a=a!==null?a:so,a(b,o)&&t.ref===n.ref)return ha(t,n,u)}return n.flags|=1,t=oa(d,o),t.ref=n.ref,t.return=n,n.child=t}function Dg(t,n,a,o,u){if(t!==null){var d=t.memoizedProps;if(so(d,o)&&t.ref===n.ref)if(_n=!1,n.pendingProps=o=d,Pf(t,u))(t.flags&131072)!==0&&(_n=!0);else return n.lanes=t.lanes,ha(t,n,u)}return wf(t,n,a,o,u)}function Ng(t,n,a,o){var u=o.children,d=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|a:a,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~d}else o=0,n.child=null;return Ug(t,n,d,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Al(n,d!==null?d.cachePool:null),d!==null?Om(n,d):af(),Pm(n);else return o=n.lanes=536870912,Ug(t,n,d!==null?d.baseLanes|a:a,a,o)}else d!==null?(Al(n,d.cachePool),Om(n,d),Xa(),n.memoizedState=null):(t!==null&&Al(n,null),af(),Xa());return Dn(t,n,u,a),n.child}function Mo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Ug(t,n,a,o,u){var d=Qu();return d=d===null?null:{parent:mn._currentValue,pool:d},n.memoizedState={baseLanes:a,cachePool:d},t!==null&&Al(n,null),af(),Pm(n),t!==null&&tr(t,n,o,!0),n.childLanes=u,null}function kl(t,n){return n=Xl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Lg(t,n,a){return Es(n,t.child,null,a),t=kl(n,n.pendingProps),t.flags|=2,ui(n),n.memoizedState=null,t}function YS(t,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Ot){if(o.mode==="hidden")return t=kl(n,o),n.lanes=536870912,Mo(null,t);if(rf(n),(t=en)?(t=W0(t,bi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Fa!==null?{id:Wi,overflow:qi}:null,retryLane:536870912,hydrationErrors:null},a=gm(t),a.return=n,n.child=a,wn=n,en=null)):t=null,t===null)throw Ba(n);return n.lanes=536870912,null}return kl(n,o)}var d=t.memoizedState;if(d!==null){var b=d.dehydrated;if(rf(n),u)if(n.flags&256)n.flags&=-257,n=Lg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(_n||tr(t,n,a,!1),u=(a&t.childLanes)!==0,_n||u){if(o=Jt,o!==null&&(b=si(o,a),b!==0&&b!==d.retryLane))throw d.retryLane=b,gs(t,b),ti(o,t,b),Rf;$l(),n=Lg(t,n,a)}else t=d.treeContext,en=Ti(b.nextSibling),wn=n,Ot=!0,Ia=null,bi=!1,t!==null&&xm(n,t),n=kl(n,o),n.flags|=4096;return n}return t=oa(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Vl(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function wf(t,n,a,o,u){return Ss(n),a=lf(t,n,a,o,void 0,u),o=cf(),t!==null&&!_n?(uf(t,n,u),ha(t,n,u)):(Ot&&o&&ku(n),n.flags|=1,Dn(t,n,a,u),n.child)}function Og(t,n,a,o,u,d){return Ss(n),n.updateQueue=null,a=Im(n,o,a,u),Fm(t),o=cf(),t!==null&&!_n?(uf(t,n,d),ha(t,n,d)):(Ot&&o&&ku(n),n.flags|=1,Dn(t,n,a,d),n.child)}function Pg(t,n,a,o,u){if(Ss(n),n.stateNode===null){var d=Qs,b=a.contextType;typeof b=="object"&&b!==null&&(d=Cn(b)),d=new a(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=Tf,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},$u(n),b=a.contextType,d.context=typeof b=="object"&&b!==null?Cn(b):Qs,d.state=n.memoizedState,b=a.getDerivedStateFromProps,typeof b=="function"&&(Ef(n,a,b,o),d.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(b=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),b!==d.state&&Tf.enqueueReplaceState(d,d.state,null),go(n,o,d,u),mo(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){d=n.stateNode;var C=n.memoizedProps,k=As(a,C);d.props=k;var fe=d.context,Me=a.contextType;b=Qs,typeof Me=="object"&&Me!==null&&(b=Cn(Me));var Te=a.getDerivedStateFromProps;Me=typeof Te=="function"||typeof d.getSnapshotBeforeUpdate=="function",C=n.pendingProps!==C,Me||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(C||fe!==b)&&Mg(n,d,o,b),Ha=!1;var de=n.memoizedState;d.state=de,go(n,o,d,u),mo(),fe=n.memoizedState,C||de!==fe||Ha?(typeof Te=="function"&&(Ef(n,a,Te,o),fe=n.memoizedState),(k=Ha||Sg(n,a,k,o,de,fe,b))?(Me||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=fe),d.props=o,d.state=fe,d.context=b,o=k):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,ef(t,n),b=n.memoizedProps,Me=As(a,b),d.props=Me,Te=n.pendingProps,de=d.context,fe=a.contextType,k=Qs,typeof fe=="object"&&fe!==null&&(k=Cn(fe)),C=a.getDerivedStateFromProps,(fe=typeof C=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(b!==Te||de!==k)&&Mg(n,d,o,k),Ha=!1,de=n.memoizedState,d.state=de,go(n,o,d,u),mo();var _e=n.memoizedState;b!==Te||de!==_e||Ha||t!==null&&t.dependencies!==null&&El(t.dependencies)?(typeof C=="function"&&(Ef(n,a,C,o),_e=n.memoizedState),(Me=Ha||Sg(n,a,Me,o,de,_e,k)||t!==null&&t.dependencies!==null&&El(t.dependencies))?(fe||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,_e,k),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,_e,k)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||b===t.memoizedProps&&de===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&de===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=_e),d.props=o,d.state=_e,d.context=k,o=Me):(typeof d.componentDidUpdate!="function"||b===t.memoizedProps&&de===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&de===t.memoizedState||(n.flags|=1024),o=!1)}return d=o,Vl(t,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,t!==null&&o?(n.child=Es(n,t.child,null,u),n.child=Es(n,null,a,u)):Dn(t,n,a,u),n.memoizedState=d.state,t=n.child):t=ha(t,n,u),t}function Fg(t,n,a,o){return vs(),n.flags|=256,Dn(t,n,a,o),n.child}var Cf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Df(t){return{baseLanes:t,cachePool:Tm()}}function Nf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=di),t}function Ig(t,n,a){var o=n.pendingProps,u=!1,d=(n.flags&128)!==0,b;if((b=d)||(b=t!==null&&t.memoizedState===null?!1:(cn.current&2)!==0),b&&(u=!0,n.flags&=-129),b=(n.flags&32)!==0,n.flags&=-33,t===null){if(Ot){if(u?Va(n):Xa(),(t=en)?(t=W0(t,bi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Fa!==null?{id:Wi,overflow:qi}:null,retryLane:536870912,hydrationErrors:null},a=gm(t),a.return=n,n.child=a,wn=n,en=null)):t=null,t===null)throw Ba(n);return hd(t)?n.lanes=32:n.lanes=536870912,null}var C=o.children;return o=o.fallback,u?(Xa(),u=n.mode,C=Xl({mode:"hidden",children:C},u),o=_s(o,u,a,null),C.return=n,o.return=n,C.sibling=o,n.child=C,o=n.child,o.memoizedState=Df(a),o.childLanes=Nf(t,b,a),n.memoizedState=Cf,Mo(null,o)):(Va(n),Uf(n,C))}var k=t.memoizedState;if(k!==null&&(C=k.dehydrated,C!==null)){if(d)n.flags&256?(Va(n),n.flags&=-257,n=Lf(t,n,a)):n.memoizedState!==null?(Xa(),n.child=t.child,n.flags|=128,n=null):(Xa(),C=o.fallback,u=n.mode,o=Xl({mode:"visible",children:o.children},u),C=_s(C,u,a,null),C.flags|=2,o.return=n,C.return=n,o.sibling=C,n.child=o,Es(n,t.child,null,a),o=n.child,o.memoizedState=Df(a),o.childLanes=Nf(t,b,a),n.memoizedState=Cf,n=Mo(null,o));else if(Va(n),hd(C)){if(b=C.nextSibling&&C.nextSibling.dataset,b)var fe=b.dgst;b=fe,o=Error(s(419)),o.stack="",o.digest=b,lo({value:o,source:null,stack:null}),n=Lf(t,n,a)}else if(_n||tr(t,n,a,!1),b=(a&t.childLanes)!==0,_n||b){if(b=Jt,b!==null&&(o=si(b,a),o!==0&&o!==k.retryLane))throw k.retryLane=o,gs(t,o),ti(b,t,o),Rf;dd(C)||$l(),n=Lf(t,n,a)}else dd(C)?(n.flags|=192,n.child=t.child,n=null):(t=k.treeContext,en=Ti(C.nextSibling),wn=n,Ot=!0,Ia=null,bi=!1,t!==null&&xm(n,t),n=Uf(n,o.children),n.flags|=4096);return n}return u?(Xa(),C=o.fallback,u=n.mode,k=t.child,fe=k.sibling,o=oa(k,{mode:"hidden",children:o.children}),o.subtreeFlags=k.subtreeFlags&65011712,fe!==null?C=oa(fe,C):(C=_s(C,u,a,null),C.flags|=2),C.return=n,o.return=n,o.sibling=C,n.child=o,Mo(null,o),o=n.child,C=t.child.memoizedState,C===null?C=Df(a):(u=C.cachePool,u!==null?(k=mn._currentValue,u=u.parent!==k?{parent:k,pool:k}:u):u=Tm(),C={baseLanes:C.baseLanes|a,cachePool:u}),o.memoizedState=C,o.childLanes=Nf(t,b,a),n.memoizedState=Cf,Mo(t.child,o)):(Va(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(b=n.deletions,b===null?(n.deletions=[t],n.flags|=16):b.push(t)),n.child=a,n.memoizedState=null,a)}function Uf(t,n){return n=Xl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Xl(t,n){return t=li(22,t,null,n),t.lanes=0,t}function Lf(t,n,a){return Es(n,t.child,null,a),t=Uf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Bg(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Yu(t.return,n,a)}function Of(t,n,a,o,u,d){var b=t.memoizedState;b===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:d}:(b.isBackwards=n,b.rendering=null,b.renderingStartTime=0,b.last=o,b.tail=a,b.tailMode=u,b.treeForkCount=d)}function zg(t,n,a){var o=n.pendingProps,u=o.revealOrder,d=o.tail;o=o.children;var b=cn.current,C=(b&2)!==0;if(C?(b=b&1|2,n.flags|=128):b&=1,pe(cn,b),Dn(t,n,o,a),o=Ot?oo:0,!C&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Bg(t,a,n);else if(t.tag===19)Bg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&Ul(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Of(n,!1,u,a,d,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&Ul(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Of(n,!0,a,null,d,o);break;case"together":Of(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function ha(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ya|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(tr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Pf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&El(t)))}function KS(t,n,a){switch(n.tag){case 3:ve(n,n.stateNode.containerInfo),za(n,mn,t.memoizedState.cache),vs();break;case 27:case 5:et(n);break;case 4:ve(n,n.stateNode.containerInfo);break;case 10:za(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,rf(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Va(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Ig(t,n,a):(Va(n),t=ha(t,n,a),t!==null?t.sibling:null);Va(n);break;case 19:var u=(t.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(tr(t,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return zg(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),pe(cn,cn.current),o)break;return null;case 22:return n.lanes=0,Ng(t,n,a,n.pendingProps);case 24:za(n,mn,t.memoizedState.cache)}return ha(t,n,a)}function Hg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)_n=!0;else{if(!Pf(t,a)&&(n.flags&128)===0)return _n=!1,KS(t,n,a);_n=(t.flags&131072)!==0}else _n=!1,Ot&&(n.flags&1048576)!==0&&vm(n,oo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=ys(n.elementType),n.type=t,typeof t=="function")zu(t)?(o=As(t,o),n.tag=1,n=Pg(null,n,t,o,a)):(n.tag=0,n=wf(null,n,t,o,a));else{if(t!=null){var u=t.$$typeof;if(u===A){n.tag=11,n=wg(null,n,t,o,a);break e}else if(u===P){n.tag=14,n=Cg(null,n,t,o,a);break e}}throw n=G(t)||t,Error(s(306,n,""))}}return n;case 0:return wf(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=As(o,n.pendingProps),Pg(t,n,o,u,a);case 3:e:{if(ve(n,n.stateNode.containerInfo),t===null)throw Error(s(387));o=n.pendingProps;var d=n.memoizedState;u=d.element,ef(t,n),go(n,o,null,a);var b=n.memoizedState;if(o=b.cache,za(n,mn,o),o!==d.cache&&Ku(n,[mn],a,!0),mo(),o=b.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:b.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=Fg(t,n,o,a);break e}else if(o!==u){u=Si(Error(s(424)),n),lo(u),n=Fg(t,n,o,a);break e}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,en=Ti(t.firstChild),wn=n,Ot=!0,Ia=null,bi=!0,a=Nm(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(vs(),o===u){n=ha(t,n,a);break e}Dn(t,n,o,a)}n=n.child}return n;case 26:return Vl(t,n),t===null?(a=Q0(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ot||(a=n.type,t=n.pendingProps,o=rc(Pe.current).createElement(a),o[dn]=n,o[Rn]=t,Nn(o,a,t),hn(o),n.stateNode=o):n.memoizedState=Q0(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return et(n),t===null&&Ot&&(o=n.stateNode=K0(n.type,n.pendingProps,Pe.current),wn=n,bi=!0,u=en,Ja(n.type)?(pd=u,en=Ti(o.firstChild)):en=u),Dn(t,n,n.pendingProps.children,a),Vl(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Ot&&((u=o=en)&&(o=EM(o,n.type,n.pendingProps,bi),o!==null?(n.stateNode=o,wn=n,en=Ti(o.firstChild),bi=!1,u=!0):u=!1),u||Ba(n)),et(n),u=n.type,d=n.pendingProps,b=t!==null?t.memoizedProps:null,o=d.children,cd(u,d)?o=null:b!==null&&cd(u,b)&&(n.flags|=32),n.memoizedState!==null&&(u=lf(t,n,zS,null,null,a),Fo._currentValue=u),Vl(t,n),Dn(t,n,o,a),n.child;case 6:return t===null&&Ot&&((t=a=en)&&(a=TM(a,n.pendingProps,bi),a!==null?(n.stateNode=a,wn=n,en=null,t=!0):t=!1),t||Ba(n)),null;case 13:return Ig(t,n,a);case 4:return ve(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=Es(n,null,o,a):Dn(t,n,o,a),n.child;case 11:return wg(t,n,n.type,n.pendingProps,a);case 7:return Dn(t,n,n.pendingProps,a),n.child;case 8:return Dn(t,n,n.pendingProps.children,a),n.child;case 12:return Dn(t,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,za(n,n.type,o.value),Dn(t,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,Ss(n),u=Cn(u),o=o(u),n.flags|=1,Dn(t,n,o,a),n.child;case 14:return Cg(t,n,n.type,n.pendingProps,a);case 15:return Dg(t,n,n.type,n.pendingProps,a);case 19:return zg(t,n,a);case 31:return YS(t,n,a);case 22:return Ng(t,n,a,n.pendingProps);case 24:return Ss(n),o=Cn(mn),t===null?(u=Qu(),u===null&&(u=Jt,d=ju(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=a),u=d),n.memoizedState={parent:o,cache:u},$u(n),za(n,mn,u)):((t.lanes&a)!==0&&(ef(t,n),go(n,null,null,a),mo()),u=t.memoizedState,d=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),za(n,mn,o)):(o=d.cache,za(n,mn,o),o!==u.cache&&Ku(n,[mn],a,!0))),Dn(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function pa(t){t.flags|=4}function Ff(t,n,a,o,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(h0())t.flags|=8192;else throw bs=wl,Ju}else t.flags&=-16777217}function Gg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!n_(n))if(h0())t.flags|=8192;else throw bs=wl,Ju}function Wl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ae():536870912,t.lanes|=n,hr|=n)}function yo(t,n){if(!Ot)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function tn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function jS(t,n,a){var o=n.pendingProps;switch(Vu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tn(n),null;case 1:return tn(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),ua(mn),Ce(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(er(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Wu())),tn(n),null;case 26:var u=n.type,d=n.memoizedState;return t===null?(pa(n),d!==null?(tn(n),Gg(n,d)):(tn(n),Ff(n,u,null,o,a))):d?d!==t.memoizedState?(pa(n),tn(n),Gg(n,d)):(tn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&pa(n),tn(n),Ff(n,u,t,o,a)),null;case 27:if(Se(n),a=Pe.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&pa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return tn(n),null}t=Ee.current,er(n)?Sm(n):(t=K0(u,o,a),n.stateNode=t,pa(n))}return tn(n),null;case 5:if(Se(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&pa(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return tn(n),null}if(d=Ee.current,er(n))Sm(n);else{var b=rc(Pe.current);switch(d){case 1:d=b.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=b.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=b.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=b.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=b.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?b.createElement("select",{is:o.is}):b.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?b.createElement(u,{is:o.is}):b.createElement(u)}}d[dn]=n,d[Rn]=o;e:for(b=n.child;b!==null;){if(b.tag===5||b.tag===6)d.appendChild(b.stateNode);else if(b.tag!==4&&b.tag!==27&&b.child!==null){b.child.return=b,b=b.child;continue}if(b===n)break e;for(;b.sibling===null;){if(b.return===null||b.return===n)break e;b=b.return}b.sibling.return=b.return,b=b.sibling}n.stateNode=d;e:switch(Nn(d,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&pa(n)}}return tn(n),Ff(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&pa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(t=Pe.current,er(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,u=wn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[dn]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||I0(t.nodeValue,a)),t||Ba(n,!0)}else t=rc(t).createTextNode(o),t[dn]=n,n.stateNode=t}return tn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=er(n),a!==null){if(t===null){if(!o)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[dn]=n}else vs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),t=!1}else a=Wu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ui(n),n):(ui(n),null);if((n.flags&128)!==0)throw Error(s(558))}return tn(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=er(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[dn]=n}else vs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),u=!1}else u=Wu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ui(n),n):(ui(n),null)}return ui(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==u&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Wl(n,n.updateQueue),tn(n),null);case 4:return Ce(),t===null&&ad(n.stateNode.containerInfo),tn(n),null;case 10:return ua(n.type),tn(n),null;case 19:if(Q(cn),o=n.memoizedState,o===null)return tn(n),null;if(u=(n.flags&128)!==0,d=o.rendering,d===null)if(u)yo(o,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(d=Ul(t),d!==null){for(n.flags|=128,yo(o,!1),t=d.updateQueue,n.updateQueue=t,Wl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)mm(a,t),a=a.sibling;return pe(cn,cn.current&1|2),Ot&&la(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&Et()>Zl&&(n.flags|=128,u=!0,yo(o,!1),n.lanes=4194304)}else{if(!u)if(t=Ul(d),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Wl(n,t),yo(o,!0),o.tail===null&&o.tailMode==="hidden"&&!d.alternate&&!Ot)return tn(n),null}else 2*Et()-o.renderingStartTime>Zl&&a!==536870912&&(n.flags|=128,u=!0,yo(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(t=o.last,t!==null?t.sibling=d:n.child=d,o.last=d)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=Et(),t.sibling=null,a=cn.current,pe(cn,u?a&1|2:a&1),Ot&&la(n,o.treeForkCount),t):(tn(n),null);case 22:case 23:return ui(n),sf(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(tn(n),n.subtreeFlags&6&&(n.flags|=8192)):tn(n),a=n.updateQueue,a!==null&&Wl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&Q(Ms),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ua(mn),tn(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function ZS(t,n){switch(Vu(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ua(mn),Ce(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Se(n),null;case 31:if(n.memoizedState!==null){if(ui(n),n.alternate===null)throw Error(s(340));vs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ui(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));vs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Q(cn),null;case 4:return Ce(),null;case 10:return ua(n.type),null;case 22:case 23:return ui(n),sf(),t!==null&&Q(Ms),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ua(mn),null;case 25:return null;default:return null}}function kg(t,n){switch(Vu(n),n.tag){case 3:ua(mn),Ce();break;case 26:case 27:case 5:Se(n);break;case 4:Ce();break;case 31:n.memoizedState!==null&&ui(n);break;case 13:ui(n);break;case 19:Q(cn);break;case 10:ua(n.type);break;case 22:case 23:ui(n),sf(),t!==null&&Q(Ms);break;case 24:ua(mn)}}function bo(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&t)===t){o=void 0;var d=a.create,b=a.inst;o=d(),b.destroy=o}a=a.next}while(a!==u)}}catch(C){Wt(n,n.return,C)}}function Wa(t,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var d=u.next;o=d;do{if((o.tag&t)===t){var b=o.inst,C=b.destroy;if(C!==void 0){b.destroy=void 0,u=n;var k=a,fe=C;try{fe()}catch(Me){Wt(u,k,Me)}}}o=o.next}while(o!==d)}}catch(Me){Wt(n,n.return,Me)}}function Vg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Lm(n,a)}catch(o){Wt(t,t.return,o)}}}function Xg(t,n,a){a.props=As(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Wt(t,n,o)}}function Eo(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(u){Wt(t,n,u)}}function Yi(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Wt(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Wt(t,n,u)}else a.current=null}function Wg(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Wt(t,t.return,u)}}function If(t,n,a){try{var o=t.stateNode;vM(o,t.type,a,n),o[Rn]=n}catch(u){Wt(t,t.return,u)}}function qg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ja(t.type)||t.tag===4}function Bf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||qg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function zf(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=vi));else if(o!==4&&(o===27&&Ja(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(zf(t,n,a),t=t.sibling;t!==null;)zf(t,n,a),t=t.sibling}function ql(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(o!==4&&(o===27&&Ja(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(ql(t,n,a),t=t.sibling;t!==null;)ql(t,n,a),t=t.sibling}function Yg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Nn(n,o,a),n[dn]=t,n[Rn]=a}catch(d){Wt(t,t.return,d)}}var ma=!1,vn=!1,Hf=!1,Kg=typeof WeakSet=="function"?WeakSet:Set,En=null;function QS(t,n){if(t=t.containerInfo,od=hc,t=rm(t),Uu(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,d=o.focusNode;o=o.focusOffset;try{a.nodeType,d.nodeType}catch{a=null;break e}var b=0,C=-1,k=-1,fe=0,Me=0,Te=t,de=null;t:for(;;){for(var _e;Te!==a||u!==0&&Te.nodeType!==3||(C=b+u),Te!==d||o!==0&&Te.nodeType!==3||(k=b+o),Te.nodeType===3&&(b+=Te.nodeValue.length),(_e=Te.firstChild)!==null;)de=Te,Te=_e;for(;;){if(Te===t)break t;if(de===a&&++fe===u&&(C=b),de===d&&++Me===o&&(k=b),(_e=Te.nextSibling)!==null)break;Te=de,de=Te.parentNode}Te=_e}a=C===-1||k===-1?null:{start:C,end:k}}else a=null}a=a||{start:0,end:0}}else a=null;for(ld={focusedElem:t,selectionRange:a},hc=!1,En=n;En!==null;)if(n=En,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,En=t;else for(;En!==null;){switch(n=En,d=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&d!==null){t=void 0,a=n,u=d.memoizedProps,d=d.memoizedState,o=a.stateNode;try{var Qe=As(a.type,u);t=o.getSnapshotBeforeUpdate(Qe,d),o.__reactInternalSnapshotBeforeUpdate=t}catch(st){Wt(a,a.return,st)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)fd(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":fd(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(s(163))}if(t=n.sibling,t!==null){t.return=n.return,En=t;break}En=n.return}}function jg(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:_a(t,a),o&4&&bo(5,a);break;case 1:if(_a(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(b){Wt(a,a.return,b)}else{var u=As(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(b){Wt(a,a.return,b)}}o&64&&Vg(a),o&512&&Eo(a,a.return);break;case 3:if(_a(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Lm(t,n)}catch(b){Wt(a,a.return,b)}}break;case 27:n===null&&o&4&&Yg(a);case 26:case 5:_a(t,a),n===null&&o&4&&Wg(a),o&512&&Eo(a,a.return);break;case 12:_a(t,a);break;case 31:_a(t,a),o&4&&Jg(t,a);break;case 13:_a(t,a),o&4&&$g(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=rM.bind(null,a),AM(t,a))));break;case 22:if(o=a.memoizedState!==null||ma,!o){n=n!==null&&n.memoizedState!==null||vn,u=ma;var d=vn;ma=o,(vn=n)&&!d?va(t,a,(a.subtreeFlags&8772)!==0):_a(t,a),ma=u,vn=d}break;case 30:break;default:_a(t,a)}}function Zg(t){var n=t.alternate;n!==null&&(t.alternate=null,Zg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ua(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var an=null,Qn=!1;function ga(t,n,a){for(a=a.child;a!==null;)Qg(t,n,a),a=a.sibling}function Qg(t,n,a){if(Z&&typeof Z.onCommitFiberUnmount=="function")try{Z.onCommitFiberUnmount(ge,a)}catch{}switch(a.tag){case 26:vn||Yi(a,n),ga(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:vn||Yi(a,n);var o=an,u=Qn;Ja(a.type)&&(an=a.stateNode,Qn=!1),ga(t,n,a),Lo(a.stateNode),an=o,Qn=u;break;case 5:vn||Yi(a,n);case 6:if(o=an,u=Qn,an=null,ga(t,n,a),an=o,Qn=u,an!==null)if(Qn)try{(an.nodeType===9?an.body:an.nodeName==="HTML"?an.ownerDocument.body:an).removeChild(a.stateNode)}catch(d){Wt(a,n,d)}else try{an.removeChild(a.stateNode)}catch(d){Wt(a,n,d)}break;case 18:an!==null&&(Qn?(t=an,V0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Mr(t)):V0(an,a.stateNode));break;case 4:o=an,u=Qn,an=a.stateNode.containerInfo,Qn=!0,ga(t,n,a),an=o,Qn=u;break;case 0:case 11:case 14:case 15:Wa(2,a,n),vn||Wa(4,a,n),ga(t,n,a);break;case 1:vn||(Yi(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Xg(a,n,o)),ga(t,n,a);break;case 21:ga(t,n,a);break;case 22:vn=(o=vn)||a.memoizedState!==null,ga(t,n,a),vn=o;break;default:ga(t,n,a)}}function Jg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Mr(t)}catch(a){Wt(n,n.return,a)}}}function $g(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Mr(t)}catch(a){Wt(n,n.return,a)}}function JS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Kg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Kg),n;default:throw Error(s(435,t.tag))}}function Yl(t,n){var a=JS(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=oM.bind(null,t,o);o.then(u,u)}})}function Jn(t,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],d=t,b=n,C=b;e:for(;C!==null;){switch(C.tag){case 27:if(Ja(C.type)){an=C.stateNode,Qn=!1;break e}break;case 5:an=C.stateNode,Qn=!1;break e;case 3:case 4:an=C.stateNode.containerInfo,Qn=!0;break e}C=C.return}if(an===null)throw Error(s(160));Qg(d,b,u),an=null,Qn=!1,d=u.alternate,d!==null&&(d.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)e0(n,t),n=n.sibling}var Ui=null;function e0(t,n){var a=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Jn(n,t),$n(t),o&4&&(Wa(3,t,t.return),bo(3,t),Wa(5,t,t.return));break;case 1:Jn(n,t),$n(t),o&512&&(vn||a===null||Yi(a,a.return)),o&64&&ma&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=Ui;if(Jn(n,t),$n(t),o&512&&(vn||a===null||Yi(a,a.return)),o&4){var d=a!==null?a.memoizedState:null;if(o=t.memoizedState,a===null)if(o===null)if(t.stateNode===null){e:{o=t.type,a=t.memoizedProps,u=u.ownerDocument||u;t:switch(o){case"title":d=u.getElementsByTagName("title")[0],(!d||d[Na]||d[dn]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=u.createElement(o),u.head.insertBefore(d,u.querySelector("head > title"))),Nn(d,o,a),d[dn]=t,hn(d),o=d;break e;case"link":var b=e_("link","href",u).get(o+(a.href||""));if(b){for(var C=0;C<b.length;C++)if(d=b[C],d.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&d.getAttribute("rel")===(a.rel==null?null:a.rel)&&d.getAttribute("title")===(a.title==null?null:a.title)&&d.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){b.splice(C,1);break t}}d=u.createElement(o),Nn(d,o,a),u.head.appendChild(d);break;case"meta":if(b=e_("meta","content",u).get(o+(a.content||""))){for(C=0;C<b.length;C++)if(d=b[C],d.getAttribute("content")===(a.content==null?null:""+a.content)&&d.getAttribute("name")===(a.name==null?null:a.name)&&d.getAttribute("property")===(a.property==null?null:a.property)&&d.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&d.getAttribute("charset")===(a.charSet==null?null:a.charSet)){b.splice(C,1);break t}}d=u.createElement(o),Nn(d,o,a),u.head.appendChild(d);break;default:throw Error(s(468,o))}d[dn]=t,hn(d),o=d}t.stateNode=o}else t_(u,t.type,t.stateNode);else t.stateNode=$0(u,o,t.memoizedProps);else d!==o?(d===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):d.count--,o===null?t_(u,t.type,t.stateNode):$0(u,o,t.memoizedProps)):o===null&&t.stateNode!==null&&If(t,t.memoizedProps,a.memoizedProps)}break;case 27:Jn(n,t),$n(t),o&512&&(vn||a===null||Yi(a,a.return)),a!==null&&o&4&&If(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Jn(n,t),$n(t),o&512&&(vn||a===null||Yi(a,a.return)),t.flags&32){u=t.stateNode;try{kn(u,"")}catch(Qe){Wt(t,t.return,Qe)}}o&4&&t.stateNode!=null&&(u=t.memoizedProps,If(t,u,a!==null?a.memoizedProps:u)),o&1024&&(Hf=!0);break;case 6:if(Jn(n,t),$n(t),o&4){if(t.stateNode===null)throw Error(s(162));o=t.memoizedProps,a=t.stateNode;try{a.nodeValue=o}catch(Qe){Wt(t,t.return,Qe)}}break;case 3:if(cc=null,u=Ui,Ui=oc(n.containerInfo),Jn(n,t),Ui=u,$n(t),o&4&&a!==null&&a.memoizedState.isDehydrated)try{Mr(n.containerInfo)}catch(Qe){Wt(t,t.return,Qe)}Hf&&(Hf=!1,t0(t));break;case 4:o=Ui,Ui=oc(t.stateNode.containerInfo),Jn(n,t),$n(t),Ui=o;break;case 12:Jn(n,t),$n(t);break;case 31:Jn(n,t),$n(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Yl(t,o)));break;case 13:Jn(n,t),$n(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(jl=Et()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Yl(t,o)));break;case 22:u=t.memoizedState!==null;var k=a!==null&&a.memoizedState!==null,fe=ma,Me=vn;if(ma=fe||u,vn=Me||k,Jn(n,t),vn=Me,ma=fe,$n(t),o&8192)e:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||k||ma||vn||Rs(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){k=a=n;try{if(d=k.stateNode,u)b=d.style,typeof b.setProperty=="function"?b.setProperty("display","none","important"):b.display="none";else{C=k.stateNode;var Te=k.memoizedProps.style,de=Te!=null&&Te.hasOwnProperty("display")?Te.display:null;C.style.display=de==null||typeof de=="boolean"?"":(""+de).trim()}}catch(Qe){Wt(k,k.return,Qe)}}}else if(n.tag===6){if(a===null){k=n;try{k.stateNode.nodeValue=u?"":k.memoizedProps}catch(Qe){Wt(k,k.return,Qe)}}}else if(n.tag===18){if(a===null){k=n;try{var _e=k.stateNode;u?X0(_e,!0):X0(k.stateNode,!1)}catch(Qe){Wt(k,k.return,Qe)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Yl(t,a))));break;case 19:Jn(n,t),$n(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Yl(t,o)));break;case 30:break;case 21:break;default:Jn(n,t),$n(t)}}function $n(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(qg(o)){a=o;break}o=o.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,d=Bf(t);ql(t,d,u);break;case 5:var b=a.stateNode;a.flags&32&&(kn(b,""),a.flags&=-33);var C=Bf(t);ql(t,C,b);break;case 3:case 4:var k=a.stateNode.containerInfo,fe=Bf(t);zf(t,fe,k);break;default:throw Error(s(161))}}catch(Me){Wt(t,t.return,Me)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function t0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;t0(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function _a(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)jg(t,n.alternate,n),n=n.sibling}function Rs(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Wa(4,n,n.return),Rs(n);break;case 1:Yi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Xg(n,n.return,a),Rs(n);break;case 27:Lo(n.stateNode);case 26:case 5:Yi(n,n.return),Rs(n);break;case 22:n.memoizedState===null&&Rs(n);break;case 30:Rs(n);break;default:Rs(n)}t=t.sibling}}function va(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=t,d=n,b=d.flags;switch(d.tag){case 0:case 11:case 15:va(u,d,a),bo(4,d);break;case 1:if(va(u,d,a),o=d,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(fe){Wt(o,o.return,fe)}if(o=d,u=o.updateQueue,u!==null){var C=o.stateNode;try{var k=u.shared.hiddenCallbacks;if(k!==null)for(u.shared.hiddenCallbacks=null,u=0;u<k.length;u++)Um(k[u],C)}catch(fe){Wt(o,o.return,fe)}}a&&b&64&&Vg(d),Eo(d,d.return);break;case 27:Yg(d);case 26:case 5:va(u,d,a),a&&o===null&&b&4&&Wg(d),Eo(d,d.return);break;case 12:va(u,d,a);break;case 31:va(u,d,a),a&&b&4&&Jg(u,d);break;case 13:va(u,d,a),a&&b&4&&$g(u,d);break;case 22:d.memoizedState===null&&va(u,d,a),Eo(d,d.return);break;case 30:break;default:va(u,d,a)}n=n.sibling}}function Gf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&co(a))}function kf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&co(t))}function Li(t,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)n0(t,n,a,o),n=n.sibling}function n0(t,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Li(t,n,a,o),u&2048&&bo(9,n);break;case 1:Li(t,n,a,o);break;case 3:Li(t,n,a,o),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&co(t)));break;case 12:if(u&2048){Li(t,n,a,o),t=n.stateNode;try{var d=n.memoizedProps,b=d.id,C=d.onPostCommit;typeof C=="function"&&C(b,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(k){Wt(n,n.return,k)}}else Li(t,n,a,o);break;case 31:Li(t,n,a,o);break;case 13:Li(t,n,a,o);break;case 23:break;case 22:d=n.stateNode,b=n.alternate,n.memoizedState!==null?d._visibility&2?Li(t,n,a,o):To(t,n):d._visibility&2?Li(t,n,a,o):(d._visibility|=2,ur(t,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&Gf(b,n);break;case 24:Li(t,n,a,o),u&2048&&kf(n.alternate,n);break;default:Li(t,n,a,o)}}function ur(t,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=t,b=n,C=a,k=o,fe=b.flags;switch(b.tag){case 0:case 11:case 15:ur(d,b,C,k,u),bo(8,b);break;case 23:break;case 22:var Me=b.stateNode;b.memoizedState!==null?Me._visibility&2?ur(d,b,C,k,u):To(d,b):(Me._visibility|=2,ur(d,b,C,k,u)),u&&fe&2048&&Gf(b.alternate,b);break;case 24:ur(d,b,C,k,u),u&&fe&2048&&kf(b.alternate,b);break;default:ur(d,b,C,k,u)}n=n.sibling}}function To(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,u=o.flags;switch(o.tag){case 22:To(a,o),u&2048&&Gf(o.alternate,o);break;case 24:To(a,o),u&2048&&kf(o.alternate,o);break;default:To(a,o)}n=n.sibling}}var Ao=8192;function fr(t,n,a){if(t.subtreeFlags&Ao)for(t=t.child;t!==null;)i0(t,n,a),t=t.sibling}function i0(t,n,a){switch(t.tag){case 26:fr(t,n,a),t.flags&Ao&&t.memoizedState!==null&&BM(a,Ui,t.memoizedState,t.memoizedProps);break;case 5:fr(t,n,a);break;case 3:case 4:var o=Ui;Ui=oc(t.stateNode.containerInfo),fr(t,n,a),Ui=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=Ao,Ao=16777216,fr(t,n,a),Ao=o):fr(t,n,a));break;default:fr(t,n,a)}}function a0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Ro(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];En=o,r0(o,t)}a0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)s0(t),t=t.sibling}function s0(t){switch(t.tag){case 0:case 11:case 15:Ro(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:Ro(t);break;case 12:Ro(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Kl(t)):Ro(t);break;default:Ro(t)}}function Kl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];En=o,r0(o,t)}a0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Wa(8,n,n.return),Kl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Kl(n));break;default:Kl(n)}t=t.sibling}}function r0(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:Wa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:co(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,En=o;else e:for(a=t;En!==null;){o=En;var u=o.sibling,d=o.return;if(Zg(o),o===a){En=null;break e}if(u!==null){u.return=d,En=u;break e}En=d}}}var $S={getCacheForType:function(t){var n=Cn(mn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Cn(mn).controller.signal}},eM=typeof WeakMap=="function"?WeakMap:Map,Gt=0,Jt=null,Tt=null,Ct=0,Xt=0,fi=null,qa=!1,dr=!1,Vf=!1,xa=0,rn=0,Ya=0,ws=0,Xf=0,di=0,hr=0,wo=null,ei=null,Wf=!1,jl=0,o0=0,Zl=1/0,Ql=null,Ka=null,Mn=0,ja=null,pr=null,Sa=0,qf=0,Yf=null,l0=null,Co=0,Kf=null;function hi(){return(Gt&2)!==0&&Ct!==0?Ct&-Ct:F.T!==null?ed():Zr()}function c0(){if(di===0)if((Ct&536870912)===0||Ot){var t=ct;ct<<=1,(ct&3932160)===0&&(ct=262144),di=t}else di=536870912;return t=ci.current,t!==null&&(t.flags|=32),di}function ti(t,n,a){(t===Jt&&(Xt===2||Xt===9)||t.cancelPendingCommit!==null)&&(mr(t,0),Za(t,Ct,di,!1)),Ke(t,a),((Gt&2)===0||t!==Jt)&&(t===Jt&&((Gt&2)===0&&(ws|=a),rn===4&&Za(t,Ct,di,!1)),Ki(t))}function u0(t,n,a){if((Gt&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Fe(t,n),u=o?iM(t,n):Zf(t,n,!0),d=o;do{if(u===0){dr&&!o&&Za(t,n,0,!1);break}else{if(a=t.current.alternate,d&&!tM(a)){u=Zf(t,n,!1),d=!1;continue}if(u===2){if(d=n,t.errorRecoveryDisabledLanes&d)var b=0;else b=t.pendingLanes&-536870913,b=b!==0?b:b&536870912?536870912:0;if(b!==0){n=b;e:{var C=t;u=wo;var k=C.current.memoizedState.isDehydrated;if(k&&(mr(C,b).flags|=256),b=Zf(C,b,!1),b!==2){if(Vf&&!k){C.errorRecoveryDisabledLanes|=d,ws|=d,u=4;break e}d=ei,ei=u,d!==null&&(ei===null?ei=d:ei.push.apply(ei,d))}u=b}if(d=!1,u!==2)continue}}if(u===1){mr(t,0),Za(t,n,0,!0);break}e:{switch(o=t,d=u,d){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Za(o,n,di,!qa);break e;case 2:ei=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=jl+300-Et(),10<u)){if(Za(o,n,di,!qa),xe(o,0,!0)!==0)break e;Sa=n,o.timeoutHandle=G0(f0.bind(null,o,a,ei,Ql,Wf,n,di,ws,hr,qa,d,"Throttled",-0,0),u);break e}f0(o,a,ei,Ql,Wf,n,di,ws,hr,qa,d,null,-0,0)}}break}while(!0);Ki(t)}function f0(t,n,a,o,u,d,b,C,k,fe,Me,Te,de,_e){if(t.timeoutHandle=-1,Te=n.subtreeFlags,Te&8192||(Te&16785408)===16785408){Te={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:vi},i0(n,d,Te);var Qe=(d&62914560)===d?jl-Et():(d&4194048)===d?o0-Et():0;if(Qe=zM(Te,Qe),Qe!==null){Sa=d,t.cancelPendingCommit=Qe(x0.bind(null,t,n,d,a,o,u,b,C,k,Me,Te,null,de,_e)),Za(t,d,b,!fe);return}}x0(t,n,d,a,o,u,b,C,k)}function tM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],d=u.getSnapshot;u=u.value;try{if(!oi(d(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Za(t,n,a,o){n&=~Xf,n&=~ws,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var d=31-Oe(u),b=1<<d;o[d]=-1,u&=~b}a!==0&&Lt(t,a,n)}function Jl(){return(Gt&6)===0?(Do(0),!1):!0}function jf(){if(Tt!==null){if(Xt===0)var t=Tt.return;else t=Tt,ca=xs=null,ff(t),sr=null,fo=0,t=Tt;for(;t!==null;)kg(t.alternate,t),t=t.return;Tt=null}}function mr(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,MM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Sa=0,jf(),Jt=t,Tt=a=oa(t.current,null),Ct=n,Xt=0,fi=null,qa=!1,dr=Fe(t,n),Vf=!1,hr=di=Xf=ws=Ya=rn=0,ei=wo=null,Wf=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var u=31-Oe(o),d=1<<u;n|=t[u],o&=~d}return xa=n,xl(),a}function d0(t,n){gt=null,F.H=So,n===ar||n===Rl?(n=wm(),Xt=3):n===Ju?(n=wm(),Xt=4):Xt=n===Rf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,fi=n,Tt===null&&(rn=1,Gl(t,Si(n,t.current)))}function h0(){var t=ci.current;return t===null?!0:(Ct&4194048)===Ct?Ei===null:(Ct&62914560)===Ct||(Ct&536870912)!==0?t===Ei:!1}function p0(){var t=F.H;return F.H=So,t===null?So:t}function m0(){var t=F.A;return F.A=$S,t}function $l(){rn=4,qa||(Ct&4194048)!==Ct&&ci.current!==null||(dr=!0),(Ya&134217727)===0&&(ws&134217727)===0||Jt===null||Za(Jt,Ct,di,!1)}function Zf(t,n,a){var o=Gt;Gt|=2;var u=p0(),d=m0();(Jt!==t||Ct!==n)&&(Ql=null,mr(t,n)),n=!1;var b=rn;e:do try{if(Xt!==0&&Tt!==null){var C=Tt,k=fi;switch(Xt){case 8:jf(),b=6;break e;case 3:case 2:case 9:case 6:ci.current===null&&(n=!0);var fe=Xt;if(Xt=0,fi=null,gr(t,C,k,fe),a&&dr){b=0;break e}break;default:fe=Xt,Xt=0,fi=null,gr(t,C,k,fe)}}nM(),b=rn;break}catch(Me){d0(t,Me)}while(!0);return n&&t.shellSuspendCounter++,ca=xs=null,Gt=o,F.H=u,F.A=d,Tt===null&&(Jt=null,Ct=0,xl()),b}function nM(){for(;Tt!==null;)g0(Tt)}function iM(t,n){var a=Gt;Gt|=2;var o=p0(),u=m0();Jt!==t||Ct!==n?(Ql=null,Zl=Et()+500,mr(t,n)):dr=Fe(t,n);e:do try{if(Xt!==0&&Tt!==null){n=Tt;var d=fi;t:switch(Xt){case 1:Xt=0,fi=null,gr(t,n,d,1);break;case 2:case 9:if(Am(d)){Xt=0,fi=null,_0(n);break}n=function(){Xt!==2&&Xt!==9||Jt!==t||(Xt=7),Ki(t)},d.then(n,n);break e;case 3:Xt=7;break e;case 4:Xt=5;break e;case 7:Am(d)?(Xt=0,fi=null,_0(n)):(Xt=0,fi=null,gr(t,n,d,7));break;case 5:var b=null;switch(Tt.tag){case 26:b=Tt.memoizedState;case 5:case 27:var C=Tt;if(b?n_(b):C.stateNode.complete){Xt=0,fi=null;var k=C.sibling;if(k!==null)Tt=k;else{var fe=C.return;fe!==null?(Tt=fe,ec(fe)):Tt=null}break t}}Xt=0,fi=null,gr(t,n,d,5);break;case 6:Xt=0,fi=null,gr(t,n,d,6);break;case 8:jf(),rn=6;break e;default:throw Error(s(462))}}aM();break}catch(Me){d0(t,Me)}while(!0);return ca=xs=null,F.H=o,F.A=u,Gt=a,Tt!==null?0:(Jt=null,Ct=0,xl(),rn)}function aM(){for(;Tt!==null&&!ft();)g0(Tt)}function g0(t){var n=Hg(t.alternate,t,xa);t.memoizedProps=t.pendingProps,n===null?ec(t):Tt=n}function _0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Og(a,n,n.pendingProps,n.type,void 0,Ct);break;case 11:n=Og(a,n,n.pendingProps,n.type.render,n.ref,Ct);break;case 5:ff(n);default:kg(a,n),n=Tt=mm(n,xa),n=Hg(a,n,xa)}t.memoizedProps=t.pendingProps,n===null?ec(t):Tt=n}function gr(t,n,a,o){ca=xs=null,ff(n),sr=null,fo=0;var u=n.return;try{if(qS(t,u,n,a,Ct)){rn=1,Gl(t,Si(a,t.current)),Tt=null;return}}catch(d){if(u!==null)throw Tt=u,d;rn=1,Gl(t,Si(a,t.current)),Tt=null;return}n.flags&32768?(Ot||o===1?t=!0:dr||(Ct&536870912)!==0?t=!1:(qa=t=!0,(o===2||o===9||o===3||o===6)&&(o=ci.current,o!==null&&o.tag===13&&(o.flags|=16384))),v0(n,t)):ec(n)}function ec(t){var n=t;do{if((n.flags&32768)!==0){v0(n,qa);return}t=n.return;var a=jS(n.alternate,n,xa);if(a!==null){Tt=a;return}if(n=n.sibling,n!==null){Tt=n;return}Tt=n=t}while(n!==null);rn===0&&(rn=5)}function v0(t,n){do{var a=ZS(t.alternate,t);if(a!==null){a.flags&=32767,Tt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Tt=t;return}Tt=t=a}while(t!==null);rn=6,Tt=null}function x0(t,n,a,o,u,d,b,C,k){t.cancelPendingCommit=null;do tc();while(Mn!==0);if((Gt&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));if(d=n.lanes|n.childLanes,d|=Iu,kt(t,a,d,b,C,k),t===Jt&&(Tt=Jt=null,Ct=0),pr=n,ja=t,Sa=a,qf=d,Yf=u,l0=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,lM(J,function(){return E0(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=F.T,F.T=null,u=H.p,H.p=2,b=Gt,Gt|=4;try{QS(t,n,a)}finally{Gt=b,H.p=u,F.T=o}}Mn=1,S0(),M0(),y0()}}function S0(){if(Mn===1){Mn=0;var t=ja,n=pr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=F.T,F.T=null;var o=H.p;H.p=2;var u=Gt;Gt|=4;try{e0(n,t);var d=ld,b=rm(t.containerInfo),C=d.focusedElem,k=d.selectionRange;if(b!==C&&C&&C.ownerDocument&&sm(C.ownerDocument.documentElement,C)){if(k!==null&&Uu(C)){var fe=k.start,Me=k.end;if(Me===void 0&&(Me=fe),"selectionStart"in C)C.selectionStart=fe,C.selectionEnd=Math.min(Me,C.value.length);else{var Te=C.ownerDocument||document,de=Te&&Te.defaultView||window;if(de.getSelection){var _e=de.getSelection(),Qe=C.textContent.length,st=Math.min(k.start,Qe),jt=k.end===void 0?st:Math.min(k.end,Qe);!_e.extend&&st>jt&&(b=jt,jt=st,st=b);var ee=am(C,st),K=am(C,jt);if(ee&&K&&(_e.rangeCount!==1||_e.anchorNode!==ee.node||_e.anchorOffset!==ee.offset||_e.focusNode!==K.node||_e.focusOffset!==K.offset)){var ue=Te.createRange();ue.setStart(ee.node,ee.offset),_e.removeAllRanges(),st>jt?(_e.addRange(ue),_e.extend(K.node,K.offset)):(ue.setEnd(K.node,K.offset),_e.addRange(ue))}}}}for(Te=[],_e=C;_e=_e.parentNode;)_e.nodeType===1&&Te.push({element:_e,left:_e.scrollLeft,top:_e.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<Te.length;C++){var be=Te[C];be.element.scrollLeft=be.left,be.element.scrollTop=be.top}}hc=!!od,ld=od=null}finally{Gt=u,H.p=o,F.T=a}}t.current=n,Mn=2}}function M0(){if(Mn===2){Mn=0;var t=ja,n=pr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=F.T,F.T=null;var o=H.p;H.p=2;var u=Gt;Gt|=4;try{jg(t,n.alternate,n)}finally{Gt=u,H.p=o,F.T=a}}Mn=3}}function y0(){if(Mn===4||Mn===3){Mn=0,W();var t=ja,n=pr,a=Sa,o=l0;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?Mn=5:(Mn=0,pr=ja=null,b0(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Ka=null),jr(a),n=n.stateNode,Z&&typeof Z.onCommitFiberRoot=="function")try{Z.onCommitFiberRoot(ge,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=F.T,u=H.p,H.p=2,F.T=null;try{for(var d=t.onRecoverableError,b=0;b<o.length;b++){var C=o[b];d(C.value,{componentStack:C.stack})}}finally{F.T=n,H.p=u}}(Sa&3)!==0&&tc(),Ki(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===Kf?Co++:(Co=0,Kf=t):Co=0,Do(0)}}function b0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,co(n)))}function tc(){return S0(),M0(),y0(),E0()}function E0(){if(Mn!==5)return!1;var t=ja,n=qf;qf=0;var a=jr(Sa),o=F.T,u=H.p;try{H.p=32>a?32:a,F.T=null,a=Yf,Yf=null;var d=ja,b=Sa;if(Mn=0,pr=ja=null,Sa=0,(Gt&6)!==0)throw Error(s(331));var C=Gt;if(Gt|=4,s0(d.current),n0(d,d.current,b,a),Gt=C,Do(0,!1),Z&&typeof Z.onPostCommitFiberRoot=="function")try{Z.onPostCommitFiberRoot(ge,d)}catch{}return!0}finally{H.p=u,F.T=o,b0(t,n)}}function T0(t,n,a){n=Si(a,n),n=Af(t.stateNode,n,2),t=ka(t,n,2),t!==null&&(Ke(t,2),Ki(t))}function Wt(t,n,a){if(t.tag===3)T0(t,t,a);else for(;n!==null;){if(n.tag===3){T0(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ka===null||!Ka.has(o))){t=Si(a,t),a=Ag(2),o=ka(n,a,2),o!==null&&(Rg(a,o,n,t),Ke(o,2),Ki(o));break}}n=n.return}}function Qf(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new eM;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(Vf=!0,u.add(a),t=sM.bind(null,t,n,a),n.then(t,t))}function sM(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Jt===t&&(Ct&a)===a&&(rn===4||rn===3&&(Ct&62914560)===Ct&&300>Et()-jl?(Gt&2)===0&&mr(t,0):Xf|=a,hr===Ct&&(hr=0)),Ki(t)}function A0(t,n){n===0&&(n=Ae()),t=gs(t,n),t!==null&&(Ke(t,n),Ki(t))}function rM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),A0(t,a)}function oM(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),A0(t,a)}function lM(t,n){return Zt(t,n)}var nc=null,_r=null,Jf=!1,ic=!1,$f=!1,Qa=0;function Ki(t){t!==_r&&t.next===null&&(_r===null?nc=_r=t:_r=_r.next=t),ic=!0,Jf||(Jf=!0,uM())}function Do(t,n){if(!$f&&ic){$f=!0;do for(var a=!1,o=nc;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var d=0;else{var b=o.suspendedLanes,C=o.pingedLanes;d=(1<<31-Oe(42|t)+1)-1,d&=u&~(b&~C),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(a=!0,D0(o,d))}else d=Ct,d=xe(o,o===Jt?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||Fe(o,d)||(a=!0,D0(o,d));o=o.next}while(a);$f=!1}}function cM(){R0()}function R0(){ic=Jf=!1;var t=0;Qa!==0&&SM()&&(t=Qa);for(var n=Et(),a=null,o=nc;o!==null;){var u=o.next,d=w0(o,n);d===0?(o.next=null,a===null?nc=u:a.next=u,u===null&&(_r=a)):(a=o,(t!==0||(d&3)!==0)&&(ic=!0)),o=u}Mn!==0&&Mn!==5||Do(t),Qa!==0&&(Qa=0)}function w0(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,d=t.pendingLanes&-62914561;0<d;){var b=31-Oe(d),C=1<<b,k=u[b];k===-1?((C&a)===0||(C&o)!==0)&&(u[b]=ze(C,n)):k<=n&&(t.expiredLanes|=C),d&=~C}if(n=Jt,a=Ct,a=xe(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(Xt===2||Xt===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&Be(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Fe(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&Be(o),jr(a)){case 2:case 8:a=E;break;case 32:a=J;break;case 268435456:a=me;break;default:a=J}return o=C0.bind(null,t),a=Zt(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&Be(o),t.callbackPriority=2,t.callbackNode=null,2}function C0(t,n){if(Mn!==0&&Mn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(tc()&&t.callbackNode!==a)return null;var o=Ct;return o=xe(t,t===Jt?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(u0(t,o,n),w0(t,Et()),t.callbackNode!=null&&t.callbackNode===a?C0.bind(null,t):null)}function D0(t,n){if(tc())return null;u0(t,n,!0)}function uM(){yM(function(){(Gt&6)!==0?Zt(z,cM):R0()})}function ed(){if(Qa===0){var t=nr;t===0&&(t=nt,nt<<=1,(nt&261888)===0&&(nt=256)),Qa=t}return Qa}function N0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Di(""+t)}function U0(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function fM(t,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var d=N0((u[Rn]||null).action),b=o.submitter;b&&(n=(n=b[Rn]||null)?N0(n.formAction):b.getAttribute("formAction"),n!==null&&(d=n,b=null));var C=new ml("action","action",null,o,u);t.push({event:C,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Qa!==0){var k=b?U0(u,b):new FormData(u);Sf(a,{pending:!0,data:k,method:u.method,action:d},null,k)}}else typeof d=="function"&&(C.preventDefault(),k=b?U0(u,b):new FormData(u),Sf(a,{pending:!0,data:k,method:u.method,action:d},d,k))},currentTarget:u}]})}}for(var td=0;td<Fu.length;td++){var nd=Fu[td],dM=nd.toLowerCase(),hM=nd[0].toUpperCase()+nd.slice(1);Ni(dM,"on"+hM)}Ni(cm,"onAnimationEnd"),Ni(um,"onAnimationIteration"),Ni(fm,"onAnimationStart"),Ni("dblclick","onDoubleClick"),Ni("focusin","onFocus"),Ni("focusout","onBlur"),Ni(CS,"onTransitionRun"),Ni(DS,"onTransitionStart"),Ni(NS,"onTransitionCancel"),Ni(dm,"onTransitionEnd"),q("onMouseEnter",["mouseout","mouseover"]),q("onMouseLeave",["mouseout","mouseover"]),q("onPointerEnter",["pointerout","pointerover"]),q("onPointerLeave",["pointerout","pointerover"]),R("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),R("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),R("onBeforeInput",["compositionend","keypress","textInput","paste"]),R("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),R("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),R("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var No="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),pM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(No));function L0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],u=o.event;o=o.listeners;e:{var d=void 0;if(n)for(var b=o.length-1;0<=b;b--){var C=o[b],k=C.instance,fe=C.currentTarget;if(C=C.listener,k!==d&&u.isPropagationStopped())break e;d=C,u.currentTarget=fe;try{d(u)}catch(Me){vl(Me)}u.currentTarget=null,d=k}else for(b=0;b<o.length;b++){if(C=o[b],k=C.instance,fe=C.currentTarget,C=C.listener,k!==d&&u.isPropagationStopped())break e;d=C,u.currentTarget=fe;try{d(u)}catch(Me){vl(Me)}u.currentTarget=null,d=k}}}}function At(t,n){var a=n[us];a===void 0&&(a=n[us]=new Set);var o=t+"__bubble";a.has(o)||(O0(n,t,2,!1),a.add(o))}function id(t,n,a){var o=0;n&&(o|=4),O0(a,t,o,n)}var ac="_reactListening"+Math.random().toString(36).slice(2);function ad(t){if(!t[ac]){t[ac]=!0,fl.forEach(function(a){a!=="selectionchange"&&(pM.has(a)||id(a,!1,t),id(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[ac]||(n[ac]=!0,id("selectionchange",!1,n))}}function O0(t,n,a,o){switch(c_(n)){case 2:var u=kM;break;case 8:u=VM;break;default:u=xd}a=u.bind(null,n,a,t),u=void 0,!bu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function sd(t,n,a,o,u){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var b=o.tag;if(b===3||b===4){var C=o.stateNode.containerInfo;if(C===u)break;if(b===4)for(b=o.return;b!==null;){var k=b.tag;if((k===3||k===4)&&b.stateNode.containerInfo===u)return;b=b.return}for(;C!==null;){if(b=aa(C),b===null)return;if(k=b.tag,k===5||k===6||k===26||k===27){o=d=b;continue e}C=C.parentNode}}o=o.return}zp(function(){var fe=d,Me=Mu(a),Te=[];e:{var de=hm.get(t);if(de!==void 0){var _e=ml,Qe=t;switch(t){case"keypress":if(hl(a)===0)break e;case"keydown":case"keyup":_e=oS;break;case"focusin":Qe="focus",_e=Ru;break;case"focusout":Qe="blur",_e=Ru;break;case"beforeblur":case"afterblur":_e=Ru;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":_e=kp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":_e=jx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":_e=uS;break;case cm:case um:case fm:_e=Jx;break;case dm:_e=dS;break;case"scroll":case"scrollend":_e=Yx;break;case"wheel":_e=pS;break;case"copy":case"cut":case"paste":_e=eS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":_e=Xp;break;case"toggle":case"beforetoggle":_e=gS}var st=(n&4)!==0,jt=!st&&(t==="scroll"||t==="scrollend"),ee=st?de!==null?de+"Capture":null:de;st=[];for(var K=fe,ue;K!==null;){var be=K;if(ue=be.stateNode,be=be.tag,be!==5&&be!==26&&be!==27||ue===null||ee===null||(be=Jr(K,ee),be!=null&&st.push(Uo(K,be,ue))),jt)break;K=K.return}0<st.length&&(de=new _e(de,Qe,null,a,Me),Te.push({event:de,listeners:st}))}}if((n&7)===0){e:{if(de=t==="mouseover"||t==="pointerover",_e=t==="mouseout"||t==="pointerout",de&&a!==Su&&(Qe=a.relatedTarget||a.fromElement)&&(aa(Qe)||Qe[jn]))break e;if((_e||de)&&(de=Me.window===Me?Me:(de=Me.ownerDocument)?de.defaultView||de.parentWindow:window,_e?(Qe=a.relatedTarget||a.toElement,_e=fe,Qe=Qe?aa(Qe):null,Qe!==null&&(jt=c(Qe),st=Qe.tag,Qe!==jt||st!==5&&st!==27&&st!==6)&&(Qe=null)):(_e=null,Qe=fe),_e!==Qe)){if(st=kp,be="onMouseLeave",ee="onMouseEnter",K="mouse",(t==="pointerout"||t==="pointerover")&&(st=Xp,be="onPointerLeave",ee="onPointerEnter",K="pointer"),jt=_e==null?de:ds(_e),ue=Qe==null?de:ds(Qe),de=new st(be,K+"leave",_e,a,Me),de.target=jt,de.relatedTarget=ue,be=null,aa(Me)===fe&&(st=new st(ee,K+"enter",Qe,a,Me),st.target=ue,st.relatedTarget=jt,be=st),jt=be,_e&&Qe)t:{for(st=mM,ee=_e,K=Qe,ue=0,be=ee;be;be=st(be))ue++;be=0;for(var it=K;it;it=st(it))be++;for(;0<ue-be;)ee=st(ee),ue--;for(;0<be-ue;)K=st(K),be--;for(;ue--;){if(ee===K||K!==null&&ee===K.alternate){st=ee;break t}ee=st(ee),K=st(K)}st=null}else st=null;_e!==null&&P0(Te,de,_e,st,!1),Qe!==null&&jt!==null&&P0(Te,jt,Qe,st,!0)}}e:{if(de=fe?ds(fe):window,_e=de.nodeName&&de.nodeName.toLowerCase(),_e==="select"||_e==="input"&&de.type==="file")var It=Jp;else if(Zp(de))if($p)It=AS;else{It=ES;var $e=bS}else _e=de.nodeName,!_e||_e.toLowerCase()!=="input"||de.type!=="checkbox"&&de.type!=="radio"?fe&&_i(fe.elementType)&&(It=Jp):It=TS;if(It&&(It=It(t,fe))){Qp(Te,It,a,Me);break e}$e&&$e(t,de,fe),t==="focusout"&&fe&&de.type==="number"&&fe.memoizedProps.value!=null&&Sn(de,"number",de.value)}switch($e=fe?ds(fe):window,t){case"focusin":(Zp($e)||$e.contentEditable==="true")&&(Ks=$e,Lu=fe,ro=null);break;case"focusout":ro=Lu=Ks=null;break;case"mousedown":Ou=!0;break;case"contextmenu":case"mouseup":case"dragend":Ou=!1,om(Te,a,Me);break;case"selectionchange":if(wS)break;case"keydown":case"keyup":om(Te,a,Me)}var _t;if(Cu)e:{switch(t){case"compositionstart":var Dt="onCompositionStart";break e;case"compositionend":Dt="onCompositionEnd";break e;case"compositionupdate":Dt="onCompositionUpdate";break e}Dt=void 0}else Ys?Kp(t,a)&&(Dt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(Dt="onCompositionStart");Dt&&(Wp&&a.locale!=="ko"&&(Ys||Dt!=="onCompositionStart"?Dt==="onCompositionEnd"&&Ys&&(_t=Hp()):(Pa=Me,Eu="value"in Pa?Pa.value:Pa.textContent,Ys=!0)),$e=sc(fe,Dt),0<$e.length&&(Dt=new Vp(Dt,t,null,a,Me),Te.push({event:Dt,listeners:$e}),_t?Dt.data=_t:(_t=jp(a),_t!==null&&(Dt.data=_t)))),(_t=vS?xS(t,a):SS(t,a))&&(Dt=sc(fe,"onBeforeInput"),0<Dt.length&&($e=new Vp("onBeforeInput","beforeinput",null,a,Me),Te.push({event:$e,listeners:Dt}),$e.data=_t)),fM(Te,t,fe,a,Me)}L0(Te,n)})}function Uo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function sc(t,n){for(var a=n+"Capture",o=[];t!==null;){var u=t,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=Jr(t,a),u!=null&&o.unshift(Uo(t,u,d)),u=Jr(t,n),u!=null&&o.push(Uo(t,u,d))),t.tag===3)return o;t=t.return}return[]}function mM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function P0(t,n,a,o,u){for(var d=n._reactName,b=[];a!==null&&a!==o;){var C=a,k=C.alternate,fe=C.stateNode;if(C=C.tag,k!==null&&k===o)break;C!==5&&C!==26&&C!==27||fe===null||(k=fe,u?(fe=Jr(a,d),fe!=null&&b.unshift(Uo(a,fe,k))):u||(fe=Jr(a,d),fe!=null&&b.push(Uo(a,fe,k)))),a=a.return}b.length!==0&&t.push({event:n,listeners:b})}var gM=/\r\n?/g,_M=/\u0000|\uFFFD/g;function F0(t){return(typeof t=="string"?t:""+t).replace(gM,`
`).replace(_M,"")}function I0(t,n){return n=F0(n),F0(t)===n}function Kt(t,n,a,o,u,d){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||kn(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&kn(t,""+o);break;case"className":Ie(t,"class",o);break;case"tabIndex":Ie(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Ie(t,a,o);break;case"style":nn(t,o,d);break;case"data":if(n!=="object"){Ie(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Di(""+o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(a==="formAction"?(n!=="input"&&Kt(t,n,"name",u.name,u,null),Kt(t,n,"formEncType",u.formEncType,u,null),Kt(t,n,"formMethod",u.formMethod,u,null),Kt(t,n,"formTarget",u.formTarget,u,null)):(Kt(t,n,"encType",u.encType,u,null),Kt(t,n,"method",u.method,u,null),Kt(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=Di(""+o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=vi);break;case"onScroll":o!=null&&At("scroll",t);break;case"onScrollEnd":o!=null&&At("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=Di(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""+o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":At("beforetoggle",t),At("toggle",t),Xe(t,"popover",o);break;case"xlinkActuate":ke(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":ke(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":ke(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":ke(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":ke(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":ke(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":ke(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":ke(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":ke(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Xe(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=qt.get(a)||a,Xe(t,a,o))}}function rd(t,n,a,o,u,d){switch(a){case"style":nn(t,o,d);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"children":typeof o=="string"?kn(t,o):(typeof o=="number"||typeof o=="bigint")&&kn(t,""+o);break;case"onScroll":o!=null&&At("scroll",t);break;case"onScrollEnd":o!=null&&At("scrollend",t);break;case"onClick":o!=null&&(t.onclick=vi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Qr.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),d=t[Rn]||null,d=d!=null?d[a]:null,typeof d=="function"&&t.removeEventListener(n,d,u),typeof o=="function")){typeof d!="function"&&d!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,o,u);break e}a in t?t[a]=o:o===!0?t.setAttribute(a,""):Xe(t,a,o)}}}function Nn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":At("error",t),At("load",t);var o=!1,u=!1,d;for(d in a)if(a.hasOwnProperty(d)){var b=a[d];if(b!=null)switch(d){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Kt(t,n,d,b,a,null)}}u&&Kt(t,n,"srcSet",a.srcSet,a,null),o&&Kt(t,n,"src",a.src,a,null);return;case"input":At("invalid",t);var C=d=b=u=null,k=null,fe=null;for(o in a)if(a.hasOwnProperty(o)){var Me=a[o];if(Me!=null)switch(o){case"name":u=Me;break;case"type":b=Me;break;case"checked":k=Me;break;case"defaultChecked":fe=Me;break;case"value":d=Me;break;case"defaultValue":C=Me;break;case"children":case"dangerouslySetInnerHTML":if(Me!=null)throw Error(s(137,n));break;default:Kt(t,n,o,Me,a,null)}}Ye(t,d,C,k,fe,b,u,!1);return;case"select":At("invalid",t),o=b=d=null;for(u in a)if(a.hasOwnProperty(u)&&(C=a[u],C!=null))switch(u){case"value":d=C;break;case"defaultValue":b=C;break;case"multiple":o=C;default:Kt(t,n,u,C,a,null)}n=d,a=b,t.multiple=!!o,n!=null?xt(t,!!o,n,!1):a!=null&&xt(t,!!o,a,!0);return;case"textarea":At("invalid",t),d=u=o=null;for(b in a)if(a.hasOwnProperty(b)&&(C=a[b],C!=null))switch(b){case"value":o=C;break;case"defaultValue":u=C;break;case"children":d=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(s(91));break;default:Kt(t,n,b,C,a,null)}ri(t,o,u,d);return;case"option":for(k in a)a.hasOwnProperty(k)&&(o=a[k],o!=null)&&(k==="selected"?t.selected=o&&typeof o!="function"&&typeof o!="symbol":Kt(t,n,k,o,a,null));return;case"dialog":At("beforetoggle",t),At("toggle",t),At("cancel",t),At("close",t);break;case"iframe":case"object":At("load",t);break;case"video":case"audio":for(o=0;o<No.length;o++)At(No[o],t);break;case"image":At("error",t),At("load",t);break;case"details":At("toggle",t);break;case"embed":case"source":case"link":At("error",t),At("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(fe in a)if(a.hasOwnProperty(fe)&&(o=a[fe],o!=null))switch(fe){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Kt(t,n,fe,o,a,null)}return;default:if(_i(n)){for(Me in a)a.hasOwnProperty(Me)&&(o=a[Me],o!==void 0&&rd(t,n,Me,o,a,void 0));return}}for(C in a)a.hasOwnProperty(C)&&(o=a[C],o!=null&&Kt(t,n,C,o,a,null))}function vM(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,b=null,C=null,k=null,fe=null,Me=null;for(_e in a){var Te=a[_e];if(a.hasOwnProperty(_e)&&Te!=null)switch(_e){case"checked":break;case"value":break;case"defaultValue":k=Te;default:o.hasOwnProperty(_e)||Kt(t,n,_e,null,o,Te)}}for(var de in o){var _e=o[de];if(Te=a[de],o.hasOwnProperty(de)&&(_e!=null||Te!=null))switch(de){case"type":d=_e;break;case"name":u=_e;break;case"checked":fe=_e;break;case"defaultChecked":Me=_e;break;case"value":b=_e;break;case"defaultValue":C=_e;break;case"children":case"dangerouslySetInnerHTML":if(_e!=null)throw Error(s(137,n));break;default:_e!==Te&&Kt(t,n,de,_e,o,Te)}}pn(t,b,C,k,fe,Me,d,u);return;case"select":_e=b=C=de=null;for(d in a)if(k=a[d],a.hasOwnProperty(d)&&k!=null)switch(d){case"value":break;case"multiple":_e=k;default:o.hasOwnProperty(d)||Kt(t,n,d,null,o,k)}for(u in o)if(d=o[u],k=a[u],o.hasOwnProperty(u)&&(d!=null||k!=null))switch(u){case"value":de=d;break;case"defaultValue":C=d;break;case"multiple":b=d;default:d!==k&&Kt(t,n,u,d,o,k)}n=C,a=b,o=_e,de!=null?xt(t,!!a,de,!1):!!o!=!!a&&(n!=null?xt(t,!!a,n,!0):xt(t,!!a,a?[]:"",!1));return;case"textarea":_e=de=null;for(C in a)if(u=a[C],a.hasOwnProperty(C)&&u!=null&&!o.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Kt(t,n,C,null,o,u)}for(b in o)if(u=o[b],d=a[b],o.hasOwnProperty(b)&&(u!=null||d!=null))switch(b){case"value":de=u;break;case"defaultValue":_e=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==d&&Kt(t,n,b,u,o,d)}Gn(t,de,_e);return;case"option":for(var Qe in a)de=a[Qe],a.hasOwnProperty(Qe)&&de!=null&&!o.hasOwnProperty(Qe)&&(Qe==="selected"?t.selected=!1:Kt(t,n,Qe,null,o,de));for(k in o)de=o[k],_e=a[k],o.hasOwnProperty(k)&&de!==_e&&(de!=null||_e!=null)&&(k==="selected"?t.selected=de&&typeof de!="function"&&typeof de!="symbol":Kt(t,n,k,de,o,_e));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var st in a)de=a[st],a.hasOwnProperty(st)&&de!=null&&!o.hasOwnProperty(st)&&Kt(t,n,st,null,o,de);for(fe in o)if(de=o[fe],_e=a[fe],o.hasOwnProperty(fe)&&de!==_e&&(de!=null||_e!=null))switch(fe){case"children":case"dangerouslySetInnerHTML":if(de!=null)throw Error(s(137,n));break;default:Kt(t,n,fe,de,o,_e)}return;default:if(_i(n)){for(var jt in a)de=a[jt],a.hasOwnProperty(jt)&&de!==void 0&&!o.hasOwnProperty(jt)&&rd(t,n,jt,void 0,o,de);for(Me in o)de=o[Me],_e=a[Me],!o.hasOwnProperty(Me)||de===_e||de===void 0&&_e===void 0||rd(t,n,Me,de,o,_e);return}}for(var ee in a)de=a[ee],a.hasOwnProperty(ee)&&de!=null&&!o.hasOwnProperty(ee)&&Kt(t,n,ee,null,o,de);for(Te in o)de=o[Te],_e=a[Te],!o.hasOwnProperty(Te)||de===_e||de==null&&_e==null||Kt(t,n,Te,de,o,_e)}function B0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function xM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],d=u.transferSize,b=u.initiatorType,C=u.duration;if(d&&C&&B0(b)){for(b=0,C=u.responseEnd,o+=1;o<a.length;o++){var k=a[o],fe=k.startTime;if(fe>C)break;var Me=k.transferSize,Te=k.initiatorType;Me&&B0(Te)&&(k=k.responseEnd,b+=Me*(k<C?1:(C-fe)/(k-fe)))}if(--o,n+=8*(d+b)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var od=null,ld=null;function rc(t){return t.nodeType===9?t:t.ownerDocument}function z0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function H0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function cd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ud=null;function SM(){var t=window.event;return t&&t.type==="popstate"?t===ud?!1:(ud=t,!0):(ud=null,!1)}var G0=typeof setTimeout=="function"?setTimeout:void 0,MM=typeof clearTimeout=="function"?clearTimeout:void 0,k0=typeof Promise=="function"?Promise:void 0,yM=typeof queueMicrotask=="function"?queueMicrotask:typeof k0<"u"?function(t){return k0.resolve(null).then(t).catch(bM)}:G0;function bM(t){setTimeout(function(){throw t})}function Ja(t){return t==="head"}function V0(t,n){var a=n,o=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(u),Mr(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Lo(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Lo(a);for(var d=a.firstChild;d;){var b=d.nextSibling,C=d.nodeName;d[Na]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&d.rel.toLowerCase()==="stylesheet"||a.removeChild(d),d=b}}else a==="body"&&Lo(t.ownerDocument.body);a=u}while(a);Mr(n)}function X0(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function fd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":fd(a),Ua(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function EM(t,n,a,o){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[Na])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(d=t.getAttribute("rel"),d==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(d!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(d=t.getAttribute("src"),(d!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===d)return t}else return t;if(t=Ti(t.nextSibling),t===null)break}return null}function TM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ti(t.nextSibling),t===null))return null;return t}function W0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ti(t.nextSibling),t===null))return null;return t}function dd(t){return t.data==="$?"||t.data==="$~"}function hd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function AM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function Ti(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var pd=null;function q0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ti(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Y0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function K0(t,n,a){switch(n=rc(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Lo(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ua(t)}var Ai=new Map,j0=new Set;function oc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Ma=H.d;H.d={f:RM,r:wM,D:CM,C:DM,L:NM,m:UM,X:OM,S:LM,M:PM};function RM(){var t=Ma.f(),n=Jl();return t||n}function wM(t){var n=sa(t);n!==null&&n.tag===5&&n.type==="form"?dg(n):Ma.r(t)}var vr=typeof document>"u"?null:document;function Z0(t,n,a){var o=vr;if(o&&typeof n=="string"&&n){var u=vt(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),j0.has(u)||(j0.add(u),t={rel:t,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Nn(n,"link",t),hn(n),o.head.appendChild(n)))}}function CM(t){Ma.D(t),Z0("dns-prefetch",t,null)}function DM(t,n){Ma.C(t,n),Z0("preconnect",t,n)}function NM(t,n,a){Ma.L(t,n,a);var o=vr;if(o&&t&&n){var u='link[rel="preload"][as="'+vt(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+vt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+vt(a.imageSizes)+'"]')):u+='[href="'+vt(t)+'"]';var d=u;switch(n){case"style":d=xr(t);break;case"script":d=Sr(t)}Ai.has(d)||(t=S({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ai.set(d,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(Oo(d))||n==="script"&&o.querySelector(Po(d))||(n=o.createElement("link"),Nn(n,"link",t),hn(n),o.head.appendChild(n)))}}function UM(t,n){Ma.m(t,n);var a=vr;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+vt(o)+'"][href="'+vt(t)+'"]',d=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Sr(t)}if(!Ai.has(d)&&(t=S({rel:"modulepreload",href:t},n),Ai.set(d,t),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Po(d)))return}o=a.createElement("link"),Nn(o,"link",t),hn(o),a.head.appendChild(o)}}}function LM(t,n,a){Ma.S(t,n,a);var o=vr;if(o&&t){var u=La(o).hoistableStyles,d=xr(t);n=n||"default";var b=u.get(d);if(!b){var C={loading:0,preload:null};if(b=o.querySelector(Oo(d)))C.loading=5;else{t=S({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ai.get(d))&&md(t,a);var k=b=o.createElement("link");hn(k),Nn(k,"link",t),k._p=new Promise(function(fe,Me){k.onload=fe,k.onerror=Me}),k.addEventListener("load",function(){C.loading|=1}),k.addEventListener("error",function(){C.loading|=2}),C.loading|=4,lc(b,n,o)}b={type:"stylesheet",instance:b,count:1,state:C},u.set(d,b)}}}function OM(t,n){Ma.X(t,n);var a=vr;if(a&&t){var o=La(a).hoistableScripts,u=Sr(t),d=o.get(u);d||(d=a.querySelector(Po(u)),d||(t=S({src:t,async:!0},n),(n=Ai.get(u))&&gd(t,n),d=a.createElement("script"),hn(d),Nn(d,"link",t),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function PM(t,n){Ma.M(t,n);var a=vr;if(a&&t){var o=La(a).hoistableScripts,u=Sr(t),d=o.get(u);d||(d=a.querySelector(Po(u)),d||(t=S({src:t,async:!0,type:"module"},n),(n=Ai.get(u))&&gd(t,n),d=a.createElement("script"),hn(d),Nn(d,"link",t),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function Q0(t,n,a,o){var u=(u=Pe.current)?oc(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=xr(a.href),a=La(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=xr(a.href);var d=La(u).hoistableStyles,b=d.get(t);if(b||(u=u.ownerDocument||u,b={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(t,b),(d=u.querySelector(Oo(t)))&&!d._p&&(b.instance=d,b.state.loading=5),Ai.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ai.set(t,a),d||FM(u,t,a,b.state))),n&&o===null)throw Error(s(528,""));return b}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Sr(a),a=La(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function xr(t){return'href="'+vt(t)+'"'}function Oo(t){return'link[rel="stylesheet"]['+t+"]"}function J0(t){return S({},t,{"data-precedence":t.precedence,precedence:null})}function FM(t,n,a,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),Nn(n,"link",a),hn(n),t.head.appendChild(n))}function Sr(t){return'[src="'+vt(t)+'"]'}function Po(t){return"script[async]"+t}function $0(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+vt(a.href)+'"]');if(o)return n.instance=o,hn(o),o;var u=S({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),hn(o),Nn(o,"style",u),lc(o,a.precedence,t),n.instance=o;case"stylesheet":u=xr(a.href);var d=t.querySelector(Oo(u));if(d)return n.state.loading|=4,n.instance=d,hn(d),d;o=J0(a),(u=Ai.get(u))&&md(o,u),d=(t.ownerDocument||t).createElement("link"),hn(d);var b=d;return b._p=new Promise(function(C,k){b.onload=C,b.onerror=k}),Nn(d,"link",o),n.state.loading|=4,lc(d,a.precedence,t),n.instance=d;case"script":return d=Sr(a.src),(u=t.querySelector(Po(d)))?(n.instance=u,hn(u),u):(o=a,(u=Ai.get(d))&&(o=S({},a),gd(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),hn(u),Nn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,lc(o,a.precedence,t));return n.instance}function lc(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,d=u,b=0;b<o.length;b++){var C=o[b];if(C.dataset.precedence===n)d=C;else if(d!==u)break}d?d.parentNode.insertBefore(t,d.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function md(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function gd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var cc=null;function e_(t,n,a){if(cc===null){var o=new Map,u=cc=new Map;u.set(a,o)}else u=cc,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var d=a[u];if(!(d[Na]||d[dn]||t==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var b=d.getAttribute(n)||"";b=t+b;var C=o.get(b);C?C.push(d):o.set(b,[d])}}return o}function t_(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function IM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function n_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function BM(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=xr(o.href),d=n.querySelector(Oo(u));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=uc.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=d,hn(d);return}d=n.ownerDocument||n,o=J0(o),(u=Ai.get(u))&&md(o,u),d=d.createElement("link"),hn(d);var b=d;b._p=new Promise(function(C,k){b.onload=C,b.onerror=k}),Nn(d,"link",o),a.instance=d}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=uc.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var _d=0;function zM(t,n){return t.stylesheets&&t.count===0&&dc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&dc(t,t.stylesheets),t.unsuspend){var d=t.unsuspend;t.unsuspend=null,d()}},6e4+n);0<t.imgBytes&&_d===0&&(_d=62500*xM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&dc(t,t.stylesheets),t.unsuspend)){var d=t.unsuspend;t.unsuspend=null,d()}},(t.imgBytes>_d?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function uc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)dc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var fc=null;function dc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,fc=new Map,n.forEach(HM,t),fc=null,uc.call(t))}function HM(t,n){if(!(n.state.loading&4)){var a=fc.get(t);if(a)var o=a.get(null);else{a=new Map,fc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var b=u[d];(b.nodeName==="LINK"||b.getAttribute("media")!=="not all")&&(a.set(b.dataset.precedence,b),o=b)}o&&a.set(null,o)}u=n.instance,b=u.getAttribute("data-precedence"),d=a.get(b)||o,d===o&&a.set(null,u),a.set(b,u),this.count++,o=uc.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),d?d.parentNode.insertBefore(u,d.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Fo={$$typeof:B,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function GM(t,n,a,o,u,d,b,C,k){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Je(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Je(0),this.hiddenUpdates=Je(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=b,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=k,this.incompleteTransitions=new Map}function i_(t,n,a,o,u,d,b,C,k,fe,Me,Te){return t=new GM(t,n,a,b,k,fe,Me,Te,C),n=1,d===!0&&(n|=24),d=li(3,null,null,n),t.current=d,d.stateNode=t,n=ju(),n.refCount++,t.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:a,cache:n},$u(d),t}function a_(t){return t?(t=Qs,t):Qs}function s_(t,n,a,o,u,d){u=a_(u),o.context===null?o.context=u:o.pendingContext=u,o=Ga(n),o.payload={element:a},d=d===void 0?null:d,d!==null&&(o.callback=d),a=ka(t,o,n),a!==null&&(ti(a,t,n),po(a,t,n))}function r_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function vd(t,n){r_(t,n),(t=t.alternate)&&r_(t,n)}function o_(t){if(t.tag===13||t.tag===31){var n=gs(t,67108864);n!==null&&ti(n,t,67108864),vd(t,67108864)}}function l_(t){if(t.tag===13||t.tag===31){var n=hi();n=Kr(n);var a=gs(t,n);a!==null&&ti(a,t,n),vd(t,n)}}var hc=!0;function kM(t,n,a,o){var u=F.T;F.T=null;var d=H.p;try{H.p=2,xd(t,n,a,o)}finally{H.p=d,F.T=u}}function VM(t,n,a,o){var u=F.T;F.T=null;var d=H.p;try{H.p=8,xd(t,n,a,o)}finally{H.p=d,F.T=u}}function xd(t,n,a,o){if(hc){var u=Sd(o);if(u===null)sd(t,n,o,pc,a),u_(t,o);else if(WM(u,t,n,a,o))o.stopPropagation();else if(u_(t,o),n&4&&-1<XM.indexOf(t)){for(;u!==null;){var d=sa(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var b=De(d.pendingLanes);if(b!==0){var C=d;for(C.pendingLanes|=2,C.entangledLanes|=2;b;){var k=1<<31-Oe(b);C.entanglements[1]|=k,b&=~k}Ki(d),(Gt&6)===0&&(Zl=Et()+500,Do(0))}}break;case 31:case 13:C=gs(d,2),C!==null&&ti(C,d,2),Jl(),vd(d,2)}if(d=Sd(o),d===null&&sd(t,n,o,pc,a),d===u)break;u=d}u!==null&&o.stopPropagation()}else sd(t,n,o,null,a)}}function Sd(t){return t=Mu(t),Md(t)}var pc=null;function Md(t){if(pc=null,t=aa(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=f(n),t!==null)return t;t=null}else if(a===31){if(t=m(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return pc=t,null}function c_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wt()){case z:return 2;case E:return 8;case J:case ce:return 32;case me:return 268435456;default:return 32}default:return 32}}var yd=!1,$a=null,es=null,ts=null,Io=new Map,Bo=new Map,ns=[],XM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function u_(t,n){switch(t){case"focusin":case"focusout":$a=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ts=null;break;case"pointerover":case"pointerout":Io.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bo.delete(n.pointerId)}}function zo(t,n,a,o,u,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:d,targetContainers:[u]},n!==null&&(n=sa(n),n!==null&&o_(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function WM(t,n,a,o,u){switch(n){case"focusin":return $a=zo($a,t,n,a,o,u),!0;case"dragenter":return es=zo(es,t,n,a,o,u),!0;case"mouseover":return ts=zo(ts,t,n,a,o,u),!0;case"pointerover":var d=u.pointerId;return Io.set(d,zo(Io.get(d)||null,t,n,a,o,u)),!0;case"gotpointercapture":return d=u.pointerId,Bo.set(d,zo(Bo.get(d)||null,t,n,a,o,u)),!0}return!1}function f_(t){var n=aa(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){t.blockedOn=n,Xs(t.priority,function(){l_(a)});return}}else if(n===31){if(n=m(a),n!==null){t.blockedOn=n,Xs(t.priority,function(){l_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function mc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Sd(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);Su=o,a.target.dispatchEvent(o),Su=null}else return n=sa(a),n!==null&&o_(n),t.blockedOn=a,!1;n.shift()}return!0}function d_(t,n,a){mc(t)&&a.delete(n)}function qM(){yd=!1,$a!==null&&mc($a)&&($a=null),es!==null&&mc(es)&&(es=null),ts!==null&&mc(ts)&&(ts=null),Io.forEach(d_),Bo.forEach(d_)}function gc(t,n){t.blockedOn===n&&(t.blockedOn=null,yd||(yd=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,qM)))}var _c=null;function h_(t){_c!==t&&(_c=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){_c===t&&(_c=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(Md(o||a)===null)continue;break}var d=sa(a);d!==null&&(t.splice(n,3),n-=3,Sf(d,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function Mr(t){function n(k){return gc(k,t)}$a!==null&&gc($a,t),es!==null&&gc(es,t),ts!==null&&gc(ts,t),Io.forEach(n),Bo.forEach(n);for(var a=0;a<ns.length;a++){var o=ns[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<ns.length&&(a=ns[0],a.blockedOn===null);)f_(a),a.blockedOn===null&&ns.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],d=a[o+1],b=u[Rn]||null;if(typeof d=="function")b||h_(a);else if(b){var C=null;if(d&&d.hasAttribute("formAction")){if(u=d,b=d[Rn]||null)C=b.formAction;else if(Md(u)!==null)continue}else C=b.action;typeof C=="function"?a[o+1]=C:(a.splice(o,3),o-=3),h_(a)}}}function p_(){function t(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(b){return u=b})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function bd(t){this._internalRoot=t}vc.prototype.render=bd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=hi();s_(a,o,t,n,null,null)},vc.prototype.unmount=bd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;s_(t.current,2,null,t,null,null),Jl(),n[jn]=null}};function vc(t){this._internalRoot=t}vc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Zr();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ns.length&&n!==0&&n<ns[a].priority;a++);ns.splice(a,0,t),a===0&&f_(t)}};var m_=e.version;if(m_!=="19.2.1")throw Error(s(527,m_,"19.2.1"));H.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=h(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var YM={bundleType:0,version:"19.2.1",rendererPackageName:"react-dom",currentDispatcherRef:F,reconcilerVersion:"19.2.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var xc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!xc.isDisabled&&xc.supportsFiber)try{ge=xc.inject(YM),Z=xc}catch{}}return Go.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,o="",u=yg,d=bg,b=Eg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(b=n.onRecoverableError)),n=i_(t,1,!1,null,null,a,o,null,u,d,b,p_),t[jn]=n.current,ad(t),new bd(n)},Go.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var o=!1,u="",d=yg,b=bg,C=Eg,k=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(d=a.onUncaughtError),a.onCaughtError!==void 0&&(b=a.onCaughtError),a.onRecoverableError!==void 0&&(C=a.onRecoverableError),a.formState!==void 0&&(k=a.formState)),n=i_(t,1,!0,n,a??null,o,u,k,d,b,C,p_),n.context=a_(null),a=n.current,o=hi(),o=Kr(o),u=Ga(o),u.callback=null,ka(a,u,o),a=o,n.current.lanes=a,Ke(n,a),Ki(n),t[jn]=n.current,ad(t),new vc(n)},Go.version="19.2.1",Go}var T_;function oy(){if(T_)return Ad.exports;T_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Ad.exports=ry(),Ad.exports}var ly=oy();function cy(r,e){if(r instanceof RegExp)return{keys:!1,pattern:r};var i,s,l,c,f=[],m="",p=r.split("/");for(p[0]||p.shift();l=p.shift();)i=l[0],i==="*"?(f.push(i),m+=l[1]==="?"?"(?:/(.*))?":"/(.*)"):i===":"?(s=l.indexOf("?",1),c=l.indexOf(".",1),f.push(l.substring(1,~s?s:~c?c:l.length)),m+=~s&&!~c?"(?:/([^/]+?))?":"/([^/]+?)",~c&&(m+=(~s?"?":"")+"\\"+l.substring(c))):m+="/"+l;return{keys:f,pattern:new RegExp("^"+m+(e?"(?=$|/)":"/?$"),"i")}}var Dd={exports:{}},Nd={};var A_;function uy(){if(A_)return Nd;A_=1;var r=fu();function e(S,g){return S===g&&(S!==0||1/S===1/g)||S!==S&&g!==g}var i=typeof Object.is=="function"?Object.is:e,s=r.useState,l=r.useEffect,c=r.useLayoutEffect,f=r.useDebugValue;function m(S,g){var v=g(),y=s({inst:{value:v,getSnapshot:g}}),w=y[0].inst,x=y[1];return c(function(){w.value=v,w.getSnapshot=g,p(w)&&x({inst:w})},[S,v,g]),l(function(){return p(w)&&x({inst:w}),S(function(){p(w)&&x({inst:w})})},[S]),f(v),v}function p(S){var g=S.getSnapshot;S=S.value;try{var v=g();return!i(S,v)}catch{return!0}}function h(S,g){return g()}var _=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?h:m;return Nd.useSyncExternalStore=r.useSyncExternalStore!==void 0?r.useSyncExternalStore:_,Nd}var R_;function fy(){return R_||(R_=1,Dd.exports=uy()),Dd.exports}var dy=fy();const hy=ty.useInsertionEffect,py=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",my=py?dt.useLayoutEffect:dt.useEffect,gy=hy||my,ax=r=>{const e=dt.useRef([r,(...i)=>e[0](...i)]).current;return gy(()=>{e[0]=r}),e[1]},_y="popstate",cp="pushState",up="replaceState",vy="hashchange",w_=[_y,cp,up,vy],xy=r=>{for(const e of w_)addEventListener(e,r);return()=>{for(const e of w_)removeEventListener(e,r)}},sx=(r,e)=>dy.useSyncExternalStore(xy,r,e),Sy=()=>location.search,My=({ssrSearch:r=""}={})=>sx(Sy,()=>r),C_=()=>location.pathname,yy=({ssrPath:r}={})=>sx(C_,r?()=>r:C_),by=(r,{replace:e=!1,state:i=null}={})=>history[e?up:cp](i,"",r),Ey=(r={})=>[yy(r),by],D_=Symbol.for("wouter_v3");if(typeof history<"u"&&typeof window[D_]>"u"){for(const r of[cp,up]){const e=history[r];history[r]=function(){const i=e.apply(this,arguments),s=new Event(r);return s.arguments=arguments,dispatchEvent(s),i}}Object.defineProperty(window,D_,{value:!0})}const Ty=(r,e)=>e.toLowerCase().indexOf(r.toLowerCase())?"~"+e:e.slice(r.length)||"/",rx=(r="")=>r==="/"?"":r,Ay=(r,e)=>r[0]==="~"?r.slice(1):rx(e)+r,Ry=(r="",e)=>Ty(N_(rx(r)),N_(e)),N_=r=>{try{return decodeURI(r)}catch{return r}},ox={hook:Ey,searchHook:My,parser:cy,base:"",ssrPath:void 0,ssrSearch:void 0,ssrContext:void 0,hrefs:r=>r},lx=dt.createContext(ox),rl=()=>dt.useContext(lx),cx={},ux=dt.createContext(cx),wy=()=>dt.useContext(ux),du=r=>{const[e,i]=r.hook(r);return[Ry(r.base,e),ax((s,l)=>i(Ay(s,r.base),l))]},Cy=()=>du(rl()),fx=(r,e,i,s)=>{const{pattern:l,keys:c}=e instanceof RegExp?{keys:!1,pattern:e}:r(e||"*",s),f=l.exec(i)||[],[m,...p]=f;return m!==void 0?[!0,(()=>{const h=c!==!1?Object.fromEntries(c.map((S,g)=>[S,p[g]])):f.groups;let _={...p};return h&&Object.assign(_,h),_})(),...s?[m]:[]]:[!1,null]},dx=({children:r,...e})=>{const i=rl(),s=e.hook?ox:i;let l=s;const[c,f]=e.ssrPath?.split("?")??[];f&&(e.ssrSearch=f,e.ssrPath=c),e.hrefs=e.hrefs??e.hook?.hrefs;let m=dt.useRef({}),p=m.current,h=p;for(let _ in s){const S=_==="base"?s[_]+(e[_]||""):e[_]||s[_];p===h&&S!==h[_]&&(m.current=h={...h}),h[_]=S,(S!==s[_]||S!==l[_])&&(l=h)}return dt.createElement(lx.Provider,{value:l,children:r})},U_=({children:r,component:e},i)=>e?dt.createElement(e,{params:i}):typeof r=="function"?r(i):r,Dy=r=>{let e=dt.useRef(cx);const i=e.current;return e.current=Object.keys(r).length!==Object.keys(i).length||Object.entries(r).some(([s,l])=>l!==i[s])?r:i},Ud=({path:r,nest:e,match:i,...s})=>{const l=rl(),[c]=du(l),[f,m,p]=i??fx(l.parser,r,c,e),h=Dy({...wy(),...m});if(!f)return null;const _=p?dt.createElement(dx,{base:p},U_(s,h)):U_(s,h);return dt.createElement(ux.Provider,{value:h,children:_})};dt.forwardRef((r,e)=>{const i=rl(),[s,l]=du(i),{to:c="",href:f=c,onClick:m,asChild:p,children:h,className:_,replace:S,state:g,...v}=r,y=ax(x=>{x.ctrlKey||x.metaKey||x.altKey||x.shiftKey||x.button!==0||(m?.(x),x.defaultPrevented||(x.preventDefault(),l(f,r)))}),w=i.hrefs(f[0]==="~"?f.slice(1):i.base+f,i);return p&&dt.isValidElement(h)?dt.cloneElement(h,{onClick:y,href:w}):dt.createElement("a",{...v,onClick:y,href:w,className:_?.call?_(s===f):_,children:h,ref:e})});const xh=r=>Array.isArray(r)?r.flatMap(e=>xh(e&&e.type===dt.Fragment?e.props.children:e)):[r],Ny=({children:r,location:e})=>{const i=rl(),[s]=du(i);typeof window<"u"&&(window.__WOUTER_ROUTES__||(window.__WOUTER_ROUTES__=[]),xh(r).forEach(c=>{if(dt.isValidElement(c)&&c.props.path){const f=c.props.path;window.__WOUTER_ROUTES__.includes(f)||window.__WOUTER_ROUTES__.push(f)}}));for(const l of xh(r)){let c=0;if(dt.isValidElement(l)&&(c=fx(i.parser,l.props.path,e||s,l.props.nest))[0])return dt.cloneElement(l,{match:c})}return null},Bs={assets:{galleryPeopleUrl:"/kinos/media/gallery-people.webp",galleryPlacesUrl:"/kinos/media/gallery-places.webp"},cloud:{modelUrl:"/kinos/media/Zaghetto.pcd",fov:30,size:.78,bleed:.07,wide:1.3,pointSize:.005,streak:.8,grain:.335,radius:.4,saturation:.6,goldenStops:[{pos:0,hex:"#FFFFFF"},{pos:32,hex:"#C8A9EB"},{pos:100,hex:"#E2E626"}],faceYaw:.05,facePitch:.19,headShare:.45,headY:.1,glowStrength:.02,glowRadius:.9,glowThreshold:0,glowGamma:.6,touchStrength:.6,veilFace:.1,veilEdge:.6,veilSide:.45,scatter:.05,drift:.01,dustRatio:.7,dustSize:-.45},ground:{darkRgb:[0,0,0],lightRgb:[232,229,239]}},We={locale:{lang:"zh-CN",dir:"ltr",clockLocale:"zh-CN",numberLocale:"zh-CN"},meta:{title:"Kin — 私人 AI 操作系统"},header:{homeLabel:"Kin",statusLabel:"Kin 正在聆听",navLabel:"页面区块",mobileMenuLabel:"打开导航菜单",mobileMenuCloseLabel:"关闭导航菜单",navLinks:[{id:"status",label:"状态",href:"#status",action:"modal",modal:"status"},{id:"agents",label:"代理",href:"#agents",action:"scroll"},{id:"memory",label:"记忆",href:"#memory",action:"scroll"}],signInLabel:"登录",signInHref:"#signin",ctaLabel:"加入候补名单",ctaHref:"#access"},hero:{srHeading:"你好，我是 Kin",pixelTitleLines:["你好，","我是 Kin"],badge:"私测版",meta:"Kin OS 0.9 · 设备端记忆",leadLine1:"Kin 是你的私人操作系统",leadLine2:"看见你的一切。",leadSecondary:"行动前先征得你的同意。"},os:{srHeading:"把你周围的一切，安静地放在一个地方。",frameBadge:"Kin OS",frameTitlePrimary:"把你周围的一切，",frameTitleSecondary:"安静地放在一个地方。",gallery:[{id:"people",className:"ow--img-b",src:Bs.assets.galleryPeopleUrl,alt:"存储在人物图库中的肖像照片",caption:"人物",count:"4",at:.42,drift:12},{id:"places",className:"ow--img-c",src:Bs.assets.galleryPlacesUrl,alt:"存储在地点图库中的高地溪流风景",caption:"地点",count:"9",at:.48,drift:16}],addImageLabel:"添加图片",toolbarChips:[{label:"总结",kbd:"⌘S"},{label:"改写",kbd:"⌘R"},{label:"稍后处理",kbd:"L"}],focusChart:{title:"本周专注度",delta:"+12%",bars:[46,62,34,28,74,58,66],nowIndex:6,axisStart:"周四",axisEnd:"现在"},composer:{placeholder:"问 Kin 任何事…",typedPrompt:"把我和 Ana 的下午 3 点安排改到周五，并告诉她改期原因。",chips:["图片","文档"]},toastText:"完成。Ana 的时间已更新。"},memory:{badge:"设备端",eyebrow:"记忆",titlePrimary:"Kin 替你记住，所以你不必费心。",titleSecondary:"它保留的一切，都只留在你的设备上。",body:"那些你希望朋友替你记住的人、地点和承诺，都存放在只有你能触及的地方。",chips:[{label:"人物"},{label:"地点"},{label:"承诺"},{label:"偏好"}],rememberedPanel:{title:"已记住",rangeAriaLabel:"时间范围",defaultRange:"Week",ranges:["Day","Week","Month"],rangeLabels:{Day:"日",Week:"周",Month:"月"},nowLabel:"现在",keptSuffix:"个时刻已保留",forgottenSuffix:"个时刻按要求忘记",datasets:{Day:{values:[14,22,46,38,18,26,58,44,30,62,40,72],axis:["上午 8 点","上午 10 点","中午 12 点","下午 2 点","下午 4 点","现在"],now:11,keptCount:48,forgottenCount:9},Week:{values:[48,62,30,24,70,56,66],axis:["周四","周五","周六","周日","周一","周二","现在"],now:6,keptCount:1204,forgottenCount:312},Month:{values:[34,52,28,61,44,22,57,70,38,26,49,63,31,55,72,40,24,58,66,35,47,69,29,53,74,42,36,60,51,68],axis:["9 月 22 日","9 月 29 日","10 月 6 日","10 月 13 日","现在"],now:29,keptCount:4892,forgottenCount:1140}}},storagePanel:{title:"存储位置",badge:"已加密",devicePercent:100,deviceLabel:"此设备 · 100%",cloudLabel:"云端 · 0%",chips:[{label:"随时忘记",kbd:"⌘⌫"},{label:"导出",kbd:"⌘E"}]}},agents:{badge:"实时",eyebrow:"代理",titlePrimary:"它替你行动。",titleSecondary:"但会在行动前先询问。",body:"从收件箱、日历到日常事务，代理替你处理繁琐工作；遇到需要你决定的事，它会停下来。",chips:[{label:"询问 Kin",kbd:"⌘K"},{label:"总结",kbd:"⌘S"},{label:"稍后处理",kbd:"L"}],timeSavedPanel:{title:"今日节省时间",minutesCount:134,initialFormatted:"2 小时 14 分",values:[10,10,10,10,10,10,10,10,10,10,84,10,10,10,10,24,24,24,66,40,10,10,10,52,10,92,30,10,10,48,64],axis:["上午 6 点","上午 8 点","上午 10 点","中午 12 点","下午 2 点","现在"],now:30,handledCount:3240,nowLabel:"现在",noteSuffix:"本周已处理 · 还有 3 项等待你的决定"},goldenTimePanel:{title:"黄金时间",badge:"需要你处理 · 3",percentCount:78,statLabel:"在你专注时处理",totalTicks:48,litTicks:37,note:"22% 需要你确认 · 它们会在 9:30 等你"}},modals:{demoNoticeBadge:"交互式演示",closeLabel:"关闭对话框",access:{title:"申请私测版访问权限",subtitle:"Kin OS 0.9 将以安静且经过硬件验证的批次逐步开放。",demoDisclaimer:"仅为交互式演示——不会传输、存储或订阅任何信息。",emailLabel:"工作或个人邮箱",emailPlaceholder:"you@domain.example",focusLabel:"你希望 Kin 首先守护什么？",focusOptions:["日程与承诺","收件箱整理","私密设备端记忆"],submitLabel:"预览候补资格",confirmedTitle:"演示资格已预留",confirmedBody:"模拟排位：Kin OS 0.9 私测队列第 4,182 位。没有发送或存储任何邮件。",resetLabel:"重新填写"},signin:{title:"登录 Kin OS",subtitle:"使用通行密钥或设备密钥解锁你的本地安全区。",demoDisclaimer:"仅为交互式演示——不会进行真实身份验证或账户查询。",handleLabel:"设备标识或邮箱",handlePlaceholder:"kin.local · alex",passkeyLabel:"模拟通行密钥解锁",unlockedTitle:"本地安全区已解锁（演示）",unlockedBody:"模拟本地会话仅对当前预览标签页有效，不会签发任何云端令牌。",enclaveMeta:"密钥指纹 · 9F4A·C8E2 · 仅设备端",lockLabel:"锁定演示会话"},status:{title:"系统状态",subtitle:"Kin OS 0.9 本地运行时与渲染器遥测。",demoDisclaimer:"交互式演示——模拟本地操作系统遥测，以及浏览器渲染器的实时状态。",renderer:{name:"点云舞台",fallbackDetail:"CSS 点阵降级模式已启用（WebGL 不可用）",activePrefix:"运行中 · ",activeSuffix:" 个 .pcd 点 + GPGPU 液体唤醒",initializing:"正在初始化 Three.js WebGL 点云人像…",fallbackLabel:"降级模式",webglLabel:"WebGL"},jumpHeading:"跳转到区块",jumpLinks:[{label:"顶部 · 首屏",href:"#top"},{label:"OS 界面",href:"#os"},{label:"设备端记忆",href:"#memory"},{label:"实时代理",href:"#agents"}],subsystems:[{name:"设备端记忆安全区",state:"运行正常",detail:"本地加密索引 · 云端同步 0%",tone:"lavender"},{name:"实时代理防护",state:"正在聆听",detail:"行动前询问策略 · 3 项待审核",tone:"live"},{name:"语音与上下文总线",state:"待机",detail:"本地推理就绪 · 唤醒延迟 14 毫秒",tone:"quiet"}]}}};function Uy(){const{timeSavedPanel:r,goldenTimePanel:e}=We.agents;return O.jsx("section",{"data-loc":"client/src/components/kin/AgentsSection.tsx:8",className:"screen screen--left",id:"agents","data-screen":"agents",children:O.jsxs("div",{"data-loc":"client/src/components/kin/AgentsSection.tsx:9",className:"screen__col",children:[O.jsxs("header",{"data-loc":"client/src/components/kin/AgentsSection.tsx:10",className:"screen__head","data-reveal":!0,"data-depth":"0.04",children:[O.jsxs("p",{"data-loc":"client/src/components/kin/AgentsSection.tsx:11",className:"screen__eyebrow",children:[O.jsxs("span",{"data-loc":"client/src/components/kin/AgentsSection.tsx:12",className:"badge","data-sq":!0,children:[O.jsx("i",{"data-loc":"client/src/components/kin/AgentsSection.tsx:13",className:"badge__dot badge__dot--live","aria-hidden":"true"}),We.agents.badge]}),O.jsx("span",{"data-loc":"client/src/components/kin/AgentsSection.tsx:19",children:We.agents.eyebrow})]}),O.jsxs("h2",{"data-loc":"client/src/components/kin/AgentsSection.tsx:21",className:"screen__title",children:[We.agents.titlePrimary," ",O.jsx("span",{"data-loc":"client/src/components/kin/AgentsSection.tsx:23",className:"screen__sub",children:We.agents.titleSecondary})]}),O.jsx("p",{"data-loc":"client/src/components/kin/AgentsSection.tsx:27",className:"screen__text",children:We.agents.body})]}),O.jsx("ul",{"data-loc":"client/src/components/kin/AgentsSection.tsx:30",className:"chips","data-reveal":!0,"data-depth":"0.06",children:We.agents.chips.map(i=>O.jsxs("li",{"data-loc":"client/src/components/kin/AgentsSection.tsx:32",className:"chip","data-sq":!0,children:[i.label,i.kbd?O.jsx("kbd",{"data-loc":"client/src/components/kin/AgentsSection.tsx:34","data-sq":!0,children:i.kbd}):null]},i.label))}),O.jsxs("article",{"data-loc":"client/src/components/kin/AgentsSection.tsx:39",className:"panel","data-sq":!0,"data-reveal":!0,"data-depth":"0.1",children:[O.jsxs("div",{"data-loc":"client/src/components/kin/AgentsSection.tsx:40",className:"panel__head",children:[O.jsx("h3",{"data-loc":"client/src/components/kin/AgentsSection.tsx:41",className:"panel__title",children:r.title}),O.jsx("span",{"data-loc":"client/src/components/kin/AgentsSection.tsx:42",className:"badge","data-sq":!0,children:O.jsx("span",{"data-loc":"client/src/components/kin/AgentsSection.tsx:43","data-count":String(r.minutesCount),"data-format":"hm",children:r.initialFormatted})})]}),O.jsxs("div",{"data-loc":"client/src/components/kin/AgentsSection.tsx:51",className:"bars",children:[O.jsx("div",{"data-loc":"client/src/components/kin/AgentsSection.tsx:52",className:"bars__plot is-grown","aria-hidden":"true",children:r.values.map((i,s)=>{const l=s===r.now?"now":s<r.now&&i>10?"on":"";return O.jsx("i",{"data-loc":"client/src/components/kin/AgentsSection.tsx:61",className:l||void 0,style:{"--h":i,"--j":s}},s)})}),O.jsx("div",{"data-loc":"client/src/components/kin/AgentsSection.tsx:69",className:"bars__axis",children:r.axis.map(i=>O.jsx("span",{"data-loc":"client/src/components/kin/AgentsSection.tsx:71",className:i===r.nowLabel?"is-now":void 0,children:i},i))})]}),O.jsxs("p",{"data-loc":"client/src/components/kin/AgentsSection.tsx:80",className:"panel__note",children:[O.jsx("span",{"data-loc":"client/src/components/kin/AgentsSection.tsx:81","data-count":String(r.handledCount),children:r.handledCount.toLocaleString(We.locale.numberLocale)})," ",r.noteSuffix]})]}),O.jsxs("article",{"data-loc":"client/src/components/kin/AgentsSection.tsx:90",className:"panel","data-sq":!0,"data-reveal":!0,"data-depth":"0.1",children:[O.jsxs("div",{"data-loc":"client/src/components/kin/AgentsSection.tsx:91",className:"panel__head",children:[O.jsx("h3",{"data-loc":"client/src/components/kin/AgentsSection.tsx:92",className:"panel__title",children:e.title}),O.jsx("span",{"data-loc":"client/src/components/kin/AgentsSection.tsx:93",className:"badge badge--yellow","data-sq":!0,children:e.badge})]}),O.jsxs("div",{"data-loc":"client/src/components/kin/AgentsSection.tsx:97",className:"stat",children:[O.jsxs("p",{"data-loc":"client/src/components/kin/AgentsSection.tsx:98",className:"stat__value",children:[O.jsx("span",{"data-loc":"client/src/components/kin/AgentsSection.tsx:99","data-count":String(e.percentCount),children:e.percentCount}),O.jsx("small",{"data-loc":"client/src/components/kin/AgentsSection.tsx:102",children:"%"})]}),O.jsx("p",{"data-loc":"client/src/components/kin/AgentsSection.tsx:104",className:"stat__label",children:e.statLabel})]}),O.jsx("div",{"data-loc":"client/src/components/kin/AgentsSection.tsx:106",className:"ticks","aria-hidden":"true",children:Array.from({length:e.totalTicks},(i,s)=>O.jsx("i",{"data-loc":"client/src/components/kin/AgentsSection.tsx:108",className:s<e.litTicks?"on":"now",style:{"--j":s}},s))}),O.jsx("p",{"data-loc":"client/src/components/kin/AgentsSection.tsx:115",className:"panel__note",children:e.note})]})]})})}function Ly(){return O.jsxs("section",{"data-loc":"client/src/components/kin/HeroSection.tsx:5",className:"hero",children:[O.jsx("h1",{"data-loc":"client/src/components/kin/HeroSection.tsx:6",className:"sr-only",children:We.hero.srHeading}),O.jsxs("div",{"data-loc":"client/src/components/kin/HeroSection.tsx:7",className:"hero__note","data-sq":!0,children:[O.jsxs("div",{"data-loc":"client/src/components/kin/HeroSection.tsx:8",className:"hero__meta",children:[O.jsxs("span",{"data-loc":"client/src/components/kin/HeroSection.tsx:9",className:"badge","data-sq":!0,children:[O.jsx("i",{"data-loc":"client/src/components/kin/HeroSection.tsx:10",className:"badge__dot","aria-hidden":"true"}),We.hero.badge]}),O.jsx("span",{"data-loc":"client/src/components/kin/HeroSection.tsx:13",children:We.hero.meta})]}),O.jsxs("p",{"data-loc":"client/src/components/kin/HeroSection.tsx:15",className:"hero__lead",children:[We.hero.leadLine1,O.jsx("br",{"data-loc":"client/src/components/kin/HeroSection.tsx:17"})," ",We.hero.leadLine2," ",O.jsx("span",{"data-loc":"client/src/components/kin/HeroSection.tsx:18",children:We.hero.leadSecondary})]})]})]})}function Oy({activeModal:r,onClose:e,onNavigateSection:i,webglFallback:s,pointCount:l}){const c=dt.useRef(null),[f,m]=dt.useState(""),[p,h]=dt.useState(We.modals.access.focusOptions[0]),[_,S]=dt.useState(!1),[g,v]=dt.useState(""),[y,w]=dt.useState(!1);if(dt.useEffect(()=>{if(!r)return;const A=document.activeElement;c.current?.focus();const L=D=>{D.key==="Escape"&&e()};return window.addEventListener("keydown",L),()=>{window.removeEventListener("keydown",L),A?.focus?.()}},[r,e]),!r)return null;const{modals:x}=We,M=A=>{A.preventDefault(),S(!0)},U=A=>{A.preventDefault(),w(!0)},B=s?x.status.renderer.fallbackDetail:l>0?`${x.status.renderer.activePrefix}${l.toLocaleString(We.locale.numberLocale)}${x.status.renderer.activeSuffix}`:x.status.renderer.initializing;return O.jsx("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:69",className:"kin-modal-backdrop",role:"presentation",onClick:A=>{A.target===A.currentTarget&&e()},children:O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:76",className:"kin-modal",role:"dialog","aria-modal":"true","aria-labelledby":"kin-modal-title","data-modal-id":r,children:[O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:83",className:"kin-modal__top",children:[O.jsxs("span",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:84",className:"badge",children:[O.jsx("i",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:85",className:`badge__dot${r==="status"?" badge__dot--live":""}`,"aria-hidden":"true"}),x.demoNoticeBadge]}),O.jsx("button",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:91",ref:c,type:"button",className:"kin-modal__close",onClick:e,"aria-label":x.closeLabel,children:"×"})]}),r==="access"?O.jsxs(O.Fragment,{children:[O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:104",className:"kin-modal__head",children:[O.jsx("h2",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:105",className:"kin-modal__title",id:"kin-modal-title",children:x.access.title}),O.jsx("p",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:108",className:"kin-modal__sub",children:x.access.subtitle})]}),O.jsx("p",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:110",className:"kin-modal__disclaimer",children:x.access.demoDisclaimer}),_?O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:115",className:"kin-result",role:"status",children:[O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:116",className:"kin-result__head",children:[O.jsx("span",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:117",className:"done","aria-hidden":"true"}),O.jsx("span",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:118",children:x.access.confirmedTitle})]}),O.jsx("p",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:120",className:"kin-result__text",children:x.access.confirmedBody}),O.jsxs("p",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:121",className:"kin-result__meta",children:[f.trim()||x.access.emailPlaceholder," ·"," ",p]}),O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:125",className:"kin-modal__actions",children:[O.jsx("button",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:126",type:"button",className:"kin-btn kin-btn--secondary",onClick:()=>S(!1),children:x.access.resetLabel}),O.jsx("button",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:133",type:"button",className:"kin-btn kin-btn--primary",onClick:e,children:"完成"})]})]}):O.jsxs("form",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:143",className:"kin-modal__form",onSubmit:M,children:[O.jsxs("label",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:144",className:"kin-field",children:[O.jsx("span",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:145",className:"kin-field__label",children:x.access.emailLabel}),O.jsx("input",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:148",type:"email",className:"kin-field__input",placeholder:x.access.emailPlaceholder,value:f,onChange:A=>m(A.target.value),required:!0})]}),O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:158",className:"kin-field",children:[O.jsx("span",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:159",className:"kin-field__label",children:x.access.focusLabel}),O.jsx("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:162",className:"kin-choice-row",role:"group",children:x.access.focusOptions.map(A=>O.jsx("button",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:164",type:"button",className:`kin-choice${p===A?" is-on":""}`,"aria-pressed":p===A,onClick:()=>h(A),children:A},A))})]}),O.jsx("button",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:177",type:"submit",className:"kin-btn kin-btn--primary kin-btn--full",children:x.access.submitLabel})]})]}):null,r==="signin"?O.jsxs(O.Fragment,{children:[O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:190",className:"kin-modal__head",children:[O.jsx("h2",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:191",className:"kin-modal__title",id:"kin-modal-title",children:x.signin.title}),O.jsx("p",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:194",className:"kin-modal__sub",children:x.signin.subtitle})]}),O.jsx("p",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:196",className:"kin-modal__disclaimer",children:x.signin.demoDisclaimer}),y?O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:201",className:"kin-result",role:"status",children:[O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:202",className:"kin-result__head",children:[O.jsx("span",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:203",className:"done","aria-hidden":"true"}),O.jsx("span",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:204",children:x.signin.unlockedTitle})]}),O.jsx("p",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:206",className:"kin-result__text",children:x.signin.unlockedBody}),O.jsxs("p",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:207",className:"kin-result__meta",children:[g.trim()||x.signin.handlePlaceholder," ·"," ",x.signin.enclaveMeta]}),O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:211",className:"kin-modal__actions",children:[O.jsx("button",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:212",type:"button",className:"kin-btn kin-btn--secondary",onClick:()=>w(!1),children:x.signin.lockLabel}),O.jsx("button",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:219",type:"button",className:"kin-btn kin-btn--primary",onClick:e,children:"继续探索"})]})]}):O.jsxs("form",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:229",className:"kin-modal__form",onSubmit:U,children:[O.jsxs("label",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:230",className:"kin-field",children:[O.jsx("span",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:231",className:"kin-field__label",children:x.signin.handleLabel}),O.jsx("input",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:234",type:"text",className:"kin-field__input",placeholder:x.signin.handlePlaceholder,value:g,onChange:A=>v(A.target.value)})]}),O.jsx("button",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:243",type:"submit",className:"kin-btn kin-btn--primary kin-btn--full",children:x.signin.passkeyLabel})]})]}):null,r==="status"?O.jsxs(O.Fragment,{children:[O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:256",className:"kin-modal__head",children:[O.jsx("h2",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:257",className:"kin-modal__title",id:"kin-modal-title",children:x.status.title}),O.jsx("p",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:260",className:"kin-modal__sub",children:x.status.subtitle})]}),O.jsx("p",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:262",className:"kin-modal__disclaimer",children:x.status.demoDisclaimer}),O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:266",className:"kin-status-list",children:[O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:267",className:"kin-status-row",children:[O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:268",children:[O.jsx("p",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:269",className:"kin-status-row__name",children:x.status.renderer.name}),O.jsx("p",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:270",className:"kin-status-row__detail",children:B})]}),O.jsxs("span",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:272",className:`kin-status-pill${s?" kin-status-pill--quiet":" kin-status-pill--live"}`,children:[O.jsx("i",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:275",className:"kin-status-pill__dot","aria-hidden":"true"}),s?x.status.renderer.fallbackLabel:x.status.renderer.webglLabel]})]}),x.status.subsystems.map(A=>O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:283",className:"kin-status-row",children:[O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:284",children:[O.jsx("p",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:285",className:"kin-status-row__name",children:A.name}),O.jsx("p",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:286",className:"kin-status-row__detail",children:A.detail})]}),O.jsxs("span",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:288",className:`kin-status-pill kin-status-pill--${A.tone}`,children:[O.jsx("i",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:291",className:"kin-status-pill__dot","aria-hidden":"true"}),A.state]})]},A.name))]}),O.jsxs("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:298",className:"kin-field",children:[O.jsx("span",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:299",className:"kin-field__label",children:x.status.jumpHeading}),O.jsx("div",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:302",className:"kin-jump-grid",children:x.status.jumpLinks.map(A=>O.jsxs("a",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:304",href:A.href,className:"kin-jump-link",onClick:L=>{L.preventDefault(),e(),i(A.href)},children:[O.jsx("span",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:314",children:A.label}),O.jsx("span",{"data-loc":"client/src/components/kin/KinDemoModals.tsx:315","aria-hidden":"true",children:"↘"})]},A.href))})]})]}):null]})})}function Py({onNavigateSection:r,onOpenModal:e}){const[i,s]=dt.useState(!1);dt.useEffect(()=>{if(!i)return;const c=f=>{f.key==="Escape"&&s(!1)};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[i]);const l=(c,f,m)=>{c.preventDefault(),s(!1),m?e(m):r(f)};return O.jsxs(O.Fragment,{children:[O.jsx("header",{"data-loc":"client/src/components/kin/KinHeader.tsx:40",className:"hd","data-header":!0,children:O.jsxs("div",{"data-loc":"client/src/components/kin/KinHeader.tsx:41",className:"hd__bar","data-sq":!0,children:[O.jsx("a",{"data-loc":"client/src/components/kin/KinHeader.tsx:42",className:"hd__tile",href:"#top","aria-label":We.header.homeLabel,"data-sq":!0,onClick:c=>l(c,"#top"),children:O.jsxs("span",{"data-loc":"client/src/components/kin/KinHeader.tsx:49",className:"mark","aria-hidden":"true",children:[O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:50"}),O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:51"}),O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:52"}),O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:53"}),O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:54"}),O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:55"}),O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:56"}),O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:57"}),O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:58"})]})}),O.jsxs("time",{"data-loc":"client/src/components/kin/KinHeader.tsx:62",className:"hd__clock","data-clock":!0,children:[O.jsx("span",{"data-loc":"client/src/components/kin/KinHeader.tsx:63","data-hm":!0,children:"14:05"}),O.jsx("span",{"data-loc":"client/src/components/kin/KinHeader.tsx:64",className:"hd__sec","data-s":!0,children:":00"})]}),O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:69",className:"hd__rule","aria-hidden":"true"}),O.jsxs("button",{"data-loc":"client/src/components/kin/KinHeader.tsx:71",type:"button",className:"hd__status",onClick:()=>e("status"),"aria-label":`${We.header.statusLabel} — 查看系统状态`,children:[O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:77",className:"hd__dot","aria-hidden":"true"}),We.header.statusLabel]}),O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:81",className:"hd__rule hd__rule--status","aria-hidden":"true"}),O.jsx("nav",{"data-loc":"client/src/components/kin/KinHeader.tsx:83",className:"hd__nav","aria-label":We.header.navLabel,children:We.header.navLinks.map(c=>O.jsx("a",{"data-loc":"client/src/components/kin/KinHeader.tsx:85",href:c.href,onClick:f=>l(f,c.href,c.action==="modal"?c.modal:void 0),children:c.label},c.id))}),O.jsx("a",{"data-loc":"client/src/components/kin/KinHeader.tsx:101",className:"hd__btn hd__btn--card",href:We.header.signInHref,"data-sq":!0,onClick:c=>l(c,We.header.signInHref,"signin"),children:We.header.signInLabel}),O.jsx("button",{"data-loc":"client/src/components/kin/KinHeader.tsx:112",type:"button",className:"hd__menu-btn","data-sq":!0,"aria-expanded":i,"aria-controls":"kin-mobile-nav","aria-label":i?We.header.mobileMenuCloseLabel:We.header.mobileMenuLabel,onClick:()=>s(c=>!c),children:O.jsxs("span",{"data-loc":"client/src/components/kin/KinHeader.tsx:125",className:"hd__menu-lines","aria-hidden":"true",children:[O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:126"}),O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:127"})]})}),O.jsx("a",{"data-loc":"client/src/components/kin/KinHeader.tsx:131",className:"hd__btn hd__btn--main",href:We.header.ctaHref,"data-sq":!0,onClick:c=>l(c,We.header.ctaHref,"access"),children:We.header.ctaLabel})]})}),i?O.jsxs(O.Fragment,{children:[O.jsx("div",{"data-loc":"client/src/components/kin/KinHeader.tsx:146",className:"kin-mobile-drawer-backdrop",onClick:()=>s(!1),"aria-hidden":"true"}),O.jsxs("nav",{"data-loc":"client/src/components/kin/KinHeader.tsx:151",id:"kin-mobile-nav",className:"kin-mobile-drawer","aria-label":We.header.navLabel,children:[O.jsxs("div",{"data-loc":"client/src/components/kin/KinHeader.tsx:156",className:"kin-mobile-drawer__status",children:[O.jsxs("span",{"data-loc":"client/src/components/kin/KinHeader.tsx:157",style:{display:"inline-flex",alignItems:"center",gap:8},children:[O.jsx("i",{"data-loc":"client/src/components/kin/KinHeader.tsx:158",className:"hd__dot","aria-hidden":"true"}),We.header.statusLabel]}),O.jsx("span",{"data-loc":"client/src/components/kin/KinHeader.tsx:161",style:{color:"var(--lavender)",fontSize:12},children:We.hero.badge})]}),O.jsxs("div",{"data-loc":"client/src/components/kin/KinHeader.tsx:166",className:"kin-mobile-drawer__links",children:[O.jsxs("a",{"data-loc":"client/src/components/kin/KinHeader.tsx:167",className:"kin-mobile-drawer__link",href:"#os",onClick:c=>l(c,"#os"),children:[O.jsx("span",{"data-loc":"client/src/components/kin/KinHeader.tsx:172",children:"OS 界面"}),O.jsx("span",{"data-loc":"client/src/components/kin/KinHeader.tsx:173","aria-hidden":"true",children:"↘"})]}),We.header.navLinks.map(c=>O.jsxs("a",{"data-loc":"client/src/components/kin/KinHeader.tsx:176",className:"kin-mobile-drawer__link",href:c.href,onClick:f=>l(f,c.href,c.action==="modal"?c.modal:void 0),children:[O.jsx("span",{"data-loc":"client/src/components/kin/KinHeader.tsx:188",children:c.label}),O.jsx("span",{"data-loc":"client/src/components/kin/KinHeader.tsx:189","aria-hidden":"true",children:c.action==="modal"?"↗":"↘"})]},c.id))]}),O.jsxs("div",{"data-loc":"client/src/components/kin/KinHeader.tsx:196",className:"kin-mobile-drawer__actions",children:[O.jsx("a",{"data-loc":"client/src/components/kin/KinHeader.tsx:197",className:"kin-btn kin-btn--secondary",href:We.header.signInHref,onClick:c=>l(c,We.header.signInHref,"signin"),children:We.header.signInLabel}),O.jsx("a",{"data-loc":"client/src/components/kin/KinHeader.tsx:206",className:"kin-btn kin-btn--primary",href:We.header.ctaHref,onClick:c=>l(c,We.header.ctaHref,"access"),children:We.header.ctaLabel})]})]})]}):null]})}function Fy(){const[r,e]=We.hero.pixelTitleLines;return O.jsxs("div",{"data-loc":"client/src/components/kin/KinStage.tsx:7",className:"stage","data-stage":!0,"aria-hidden":"true",children:[O.jsxs("p",{"data-loc":"client/src/components/kin/KinStage.tsx:8",className:"hero__title",children:[O.jsx("span",{"data-loc":"client/src/components/kin/KinStage.tsx:9",children:r})," ",O.jsx("span",{"data-loc":"client/src/components/kin/KinStage.tsx:9",children:e})]}),O.jsx("div",{"data-loc":"client/src/components/kin/KinStage.tsx:11",className:"stage__fallback","aria-hidden":"true"}),O.jsxs("div",{"data-loc":"client/src/components/kin/KinStage.tsx:12",className:"frame-head","data-frame-head":!0,children:[O.jsxs("span",{"data-loc":"client/src/components/kin/KinStage.tsx:13",className:"badge","data-sq":!0,children:[O.jsx("i",{"data-loc":"client/src/components/kin/KinStage.tsx:14",className:"badge__dot","aria-hidden":"true"}),We.os.frameBadge]}),O.jsxs("p",{"data-loc":"client/src/components/kin/KinStage.tsx:17",className:"frame-head__title",children:[We.os.frameTitlePrimary," ",O.jsx("span",{"data-loc":"client/src/components/kin/KinStage.tsx:19",children:We.os.frameTitleSecondary})]})]})]})}function Iy(){const{rememberedPanel:r,storagePanel:e}=We.memory,[i,s]=dt.useState(r.defaultRange),[l,c]=dt.useState(!1),[f,m]=dt.useState(!0),p=dt.useRef({}),h=r.datasets[i];dt.useEffect(()=>{if(!l)return;let v=0,y=0;return v=window.requestAnimationFrame(()=>{y=window.requestAnimationFrame(()=>{m(!0)})}),()=>{window.cancelAnimationFrame(v),window.cancelAnimationFrame(y)}},[i,l]);const _=v=>{v!==i&&(c(!0),m(!1),s(v))},S=(v,y)=>{const w=r.ranges;if(v.key==="ArrowRight"){v.preventDefault();const x=w[(y+1)%w.length];_(x),p.current[x]?.focus()}else if(v.key==="ArrowLeft"){v.preventDefault();const x=w[(y-1+w.length)%w.length];_(x),p.current[x]?.focus()}},g=v=>v.toLocaleString(We.locale.numberLocale);return O.jsx("section",{"data-loc":"client/src/components/kin/MemorySection.tsx:63",className:"screen screen--right",id:"memory","data-screen":"memory",children:O.jsxs("div",{"data-loc":"client/src/components/kin/MemorySection.tsx:68",className:"screen__col",children:[O.jsxs("header",{"data-loc":"client/src/components/kin/MemorySection.tsx:69",className:"screen__head","data-reveal":!0,"data-depth":"0.04",children:[O.jsxs("p",{"data-loc":"client/src/components/kin/MemorySection.tsx:70",className:"screen__eyebrow",children:[O.jsxs("span",{"data-loc":"client/src/components/kin/MemorySection.tsx:71",className:"badge","data-sq":!0,children:[O.jsx("i",{"data-loc":"client/src/components/kin/MemorySection.tsx:72",className:"badge__dot","aria-hidden":"true"}),We.memory.badge]}),O.jsx("span",{"data-loc":"client/src/components/kin/MemorySection.tsx:75",children:We.memory.eyebrow})]}),O.jsxs("h2",{"data-loc":"client/src/components/kin/MemorySection.tsx:77",className:"screen__title",children:[We.memory.titlePrimary," ",O.jsx("span",{"data-loc":"client/src/components/kin/MemorySection.tsx:79",className:"screen__sub",children:We.memory.titleSecondary})]}),O.jsx("p",{"data-loc":"client/src/components/kin/MemorySection.tsx:83",className:"screen__text",children:We.memory.body})]}),O.jsx("ul",{"data-loc":"client/src/components/kin/MemorySection.tsx:86",className:"chips","data-reveal":!0,"data-depth":"0.06",children:We.memory.chips.map(v=>O.jsx("li",{"data-loc":"client/src/components/kin/MemorySection.tsx:88",className:"chip","data-sq":!0,children:v.label},v.label))}),O.jsxs("article",{"data-loc":"client/src/components/kin/MemorySection.tsx:94",className:"panel","data-sq":!0,"data-reveal":!0,"data-depth":"0.1",children:[O.jsxs("div",{"data-loc":"client/src/components/kin/MemorySection.tsx:95",className:"panel__head",children:[O.jsx("h3",{"data-loc":"client/src/components/kin/MemorySection.tsx:96",className:"panel__title",children:r.title}),O.jsx("div",{"data-loc":"client/src/components/kin/MemorySection.tsx:97",className:"seg","data-sq":!0,role:"tablist","aria-label":r.rangeAriaLabel,children:r.ranges.map((v,y)=>{const w=v===i;return O.jsx("button",{"data-loc":"client/src/components/kin/MemorySection.tsx:106",ref:x=>{p.current[v]=x},className:`seg__btn${w?" is-on":""}`,"data-sq":!0,role:"tab","aria-selected":w,tabIndex:w?0:-1,type:"button","data-range":v,onClick:()=>_(v),onKeyDown:x=>S(x,y),children:r.rangeLabels[v]},v)})})]}),O.jsxs("div",{"data-loc":"client/src/components/kin/MemorySection.tsx:128",className:"bars",role:"tabpanel","aria-label":`${r.title} — ${r.rangeLabels[i]}`,children:[O.jsx("div",{"data-loc":"client/src/components/kin/MemorySection.tsx:133",className:`bars__plot${f?" is-grown":""}`,"aria-hidden":"true",children:h.values.map((v,y)=>{const w=y===h.now?"now":y<h.now&&v>10?"on":"";return O.jsx("i",{"data-loc":"client/src/components/kin/MemorySection.tsx:145",className:w||void 0,style:{"--h":v,"--j":y}},`${i}-${y}`)})}),O.jsx("div",{"data-loc":"client/src/components/kin/MemorySection.tsx:153",className:"bars__axis",children:h.axis.map(v=>O.jsx("span",{"data-loc":"client/src/components/kin/MemorySection.tsx:155",className:v===r.nowLabel?"is-now":void 0,children:v},`${i}-${v}`))})]}),O.jsx("p",{"data-loc":"client/src/components/kin/MemorySection.tsx:167",className:"panel__note",children:l?O.jsxs(O.Fragment,{children:[O.jsx("span",{"data-loc":"client/src/components/kin/MemorySection.tsx:170",children:g(h.keptCount)})," ",r.keptSuffix," ·"," ",O.jsx("span",{"data-loc":"client/src/components/kin/MemorySection.tsx:172",children:g(h.forgottenCount)})," ",r.forgottenSuffix]}):O.jsxs(O.Fragment,{children:[O.jsx("span",{"data-loc":"client/src/components/kin/MemorySection.tsx:177","data-count":String(h.keptCount),children:g(h.keptCount)})," ",r.keptSuffix," ·"," ",O.jsx("span",{"data-loc":"client/src/components/kin/MemorySection.tsx:181","data-count":String(h.forgottenCount),children:g(h.forgottenCount)})," ",r.forgottenSuffix]})},i)]}),O.jsxs("article",{"data-loc":"client/src/components/kin/MemorySection.tsx:190",className:"panel","data-sq":!0,"data-reveal":!0,"data-depth":"0.1",children:[O.jsxs("div",{"data-loc":"client/src/components/kin/MemorySection.tsx:191",className:"panel__head",children:[O.jsx("h3",{"data-loc":"client/src/components/kin/MemorySection.tsx:192",className:"panel__title",children:e.title}),O.jsx("span",{"data-loc":"client/src/components/kin/MemorySection.tsx:193",className:"badge badge--quiet","data-sq":!0,children:e.badge})]}),O.jsx("div",{"data-loc":"client/src/components/kin/MemorySection.tsx:197",className:"track","aria-hidden":"true",children:O.jsx("i",{"data-loc":"client/src/components/kin/MemorySection.tsx:198",style:{"--w":e.devicePercent,"--c":"var(--lavender)"}})}),O.jsxs("div",{"data-loc":"client/src/components/kin/MemorySection.tsx:207",className:"legend",children:[O.jsxs("span",{"data-loc":"client/src/components/kin/MemorySection.tsx:208",children:[O.jsx("i",{"data-loc":"client/src/components/kin/MemorySection.tsx:209",style:{"--c":"var(--lavender)"}}),e.deviceLabel]}),O.jsxs("span",{"data-loc":"client/src/components/kin/MemorySection.tsx:212",children:[O.jsx("i",{"data-loc":"client/src/components/kin/MemorySection.tsx:213",style:{"--c":"var(--fill-3)"}}),e.cloudLabel]})]}),O.jsx("ul",{"data-loc":"client/src/components/kin/MemorySection.tsx:217",className:"chips",children:e.chips.map(v=>O.jsxs("li",{"data-loc":"client/src/components/kin/MemorySection.tsx:219",className:"chip","data-sq":!0,children:[v.label,v.kbd?O.jsx("kbd",{"data-loc":"client/src/components/kin/MemorySection.tsx:221","data-sq":!0,children:v.kbd}):null]},v.label))})]})]})})}function By(){return O.jsxs("section",{"data-loc":"client/src/components/kin/OsSection.tsx:6",className:"os",id:"os","data-screen":"os","aria-labelledby":"os-title",children:[O.jsx("h2",{"data-loc":"client/src/components/kin/OsSection.tsx:12",className:"sr-only",id:"os-title",children:We.os.srHeading}),O.jsxs("div",{"data-loc":"client/src/components/kin/OsSection.tsx:15",className:"os__pin",children:[We.os.gallery.map(r=>O.jsxs("figure",{"data-loc":"client/src/components/kin/OsSection.tsx:17",className:`ow ow--img ${r.className}`,"data-at":String(r.at),"data-drift":String(r.drift),"data-sq":!0,children:[O.jsx("img",{"data-loc":"client/src/components/kin/OsSection.tsx:24",className:"ph",src:r.src,alt:r.alt,width:640,height:430,decoding:"async","data-sq":!0}),O.jsxs("figcaption",{"data-loc":"client/src/components/kin/OsSection.tsx:33",children:[r.caption," ",O.jsx("span",{"data-loc":"client/src/components/kin/OsSection.tsx:34",children:r.count})]})]},r.id)),O.jsxs("div",{"data-loc":"client/src/components/kin/OsSection.tsx:39",className:"ow ow--add","data-at":".50","data-drift":"18","data-sq":!0,children:[O.jsx("span",{"data-loc":"client/src/components/kin/OsSection.tsx:40",children:We.os.addImageLabel}),O.jsx("span",{"data-loc":"client/src/components/kin/OsSection.tsx:41",className:"lkey","data-sq":!0,"aria-hidden":"true",children:O.jsx("i",{"data-loc":"client/src/components/kin/OsSection.tsx:42",className:"plus"})})]}),O.jsx("div",{"data-loc":"client/src/components/kin/OsSection.tsx:46",className:"ow ow--tools","data-at":".40","data-drift":"9","data-sq":!0,children:We.os.toolbarChips.map(r=>O.jsxs("span",{"data-loc":"client/src/components/kin/OsSection.tsx:48",className:"lchip","data-sq":!0,children:[r.label,r.kbd?O.jsx("kbd",{"data-loc":"client/src/components/kin/OsSection.tsx:50","data-sq":!0,children:r.kbd}):null]},r.label))}),O.jsxs("article",{"data-loc":"client/src/components/kin/OsSection.tsx:55",className:"ow ow--chart","data-at":".46","data-drift":"14","data-sq":!0,children:[O.jsxs("div",{"data-loc":"client/src/components/kin/OsSection.tsx:61",className:"ow__head",children:[O.jsx("span",{"data-loc":"client/src/components/kin/OsSection.tsx:62",children:We.os.focusChart.title}),O.jsx("span",{"data-loc":"client/src/components/kin/OsSection.tsx:63",className:"ow__up",children:We.os.focusChart.delta})]}),O.jsx("div",{"data-loc":"client/src/components/kin/OsSection.tsx:65",className:"minibars","aria-hidden":"true",children:We.os.focusChart.bars.map((r,e)=>O.jsx("i",{"data-loc":"client/src/components/kin/OsSection.tsx:67",className:e===We.os.focusChart.nowIndex?"now":void 0,style:{"--h":r}},e))}),O.jsxs("div",{"data-loc":"client/src/components/kin/OsSection.tsx:76",className:"minibars__axis",children:[O.jsx("span",{"data-loc":"client/src/components/kin/OsSection.tsx:77",children:We.os.focusChart.axisStart}),O.jsx("span",{"data-loc":"client/src/components/kin/OsSection.tsx:78",children:We.os.focusChart.axisEnd})]})]}),O.jsxs("div",{"data-loc":"client/src/components/kin/OsSection.tsx:82",className:"ow ow--composer","data-at":".58","data-drift":"6","data-sq":!0,children:[O.jsxs("p",{"data-loc":"client/src/components/kin/OsSection.tsx:88",className:"composer__text","data-type":We.os.composer.typedPrompt,children:[O.jsx("span",{"data-loc":"client/src/components/kin/OsSection.tsx:92","data-typed":!0,children:We.os.composer.placeholder}),O.jsx("i",{"data-loc":"client/src/components/kin/OsSection.tsx:93",className:"caret-text","aria-hidden":"true"})]}),O.jsxs("div",{"data-loc":"client/src/components/kin/OsSection.tsx:95",className:"composer__bar",children:[O.jsx("span",{"data-loc":"client/src/components/kin/OsSection.tsx:96",className:"lkey","data-sq":!0,"aria-hidden":"true",children:O.jsx("i",{"data-loc":"client/src/components/kin/OsSection.tsx:97",className:"plus"})}),We.os.composer.chips.map(r=>O.jsx("span",{"data-loc":"client/src/components/kin/OsSection.tsx:100",className:"lchip","data-sq":!0,children:r},r)),O.jsxs("span",{"data-loc":"client/src/components/kin/OsSection.tsx:104",className:"composer__end",children:[O.jsx("span",{"data-loc":"client/src/components/kin/OsSection.tsx:105",className:"lkey","data-sq":!0,"aria-hidden":"true",children:O.jsx("i",{"data-loc":"client/src/components/kin/OsSection.tsx:106",className:"mic"})}),O.jsx("span",{"data-loc":"client/src/components/kin/OsSection.tsx:108",className:"lkey lkey--send","data-sq":!0,"aria-hidden":"true",children:O.jsx("i",{"data-loc":"client/src/components/kin/OsSection.tsx:109",className:"arrow arrow--up"})})]})]}),O.jsx("i",{"data-loc":"client/src/components/kin/OsSection.tsx:113",className:"composer__glow","aria-hidden":"true"})]}),O.jsxs("div",{"data-loc":"client/src/components/kin/OsSection.tsx:116",className:"ow ow--toast","data-at":".72","data-drift":"11","data-sq":!0,role:"status",children:[O.jsx("span",{"data-loc":"client/src/components/kin/OsSection.tsx:123",className:"done","aria-hidden":"true"}),We.os.toastText]})]})]})}const fp="186",zy=0,L_=1,Hy=2,Zc=1,Gy=2,Ko=3,zs=0,ii=1,$i=2,ta=0,Qo=1,Sh=2,O_=3,P_=4,ky=5,Pr=100,Vy=101,Xy=102,Wy=103,qy=104,Yy=200,Ky=201,jy=202,Zy=203,hx=204,px=205,Qy=206,Jy=207,$y=208,eb=209,tb=210,nb=211,ib=212,ab=213,sb=214,Mh=0,yh=1,bh=2,el=3,Eh=4,Th=5,Ah=6,Rh=7,mx=0,rb=1,ob=2,na=0,dp=1,hp=2,pp=3,mp=4,gp=5,_p=6,vp=7,gx=300,Hs=301,Hr=302,Ld=303,Od=304,hu=306,wh=1e3,Hi=1001,Ch=1002,fn=1003,lb=1004,Sc=1005,Un=1006,Pd=1007,Fs=1008,Ci=1009,_x=1010,vx=1011,tl=1012,xp=1013,ia=1014,ni=1015,Hn=1016,Sp=1017,Mp=1018,nl=1020,xx=35902,Sx=35899,Mx=1021,yx=1022,Yn=1023,Da=1026,Is=1027,bx=1028,yp=1029,Gs=1030,bp=1031,Ep=1033,Qc=33776,Jc=33777,$c=33778,eu=33779,Dh=35840,Nh=35841,Uh=35842,Lh=35843,Oh=36196,Ph=37492,Fh=37496,Ih=37488,Bh=37489,iu=37490,zh=37491,Hh=37808,Gh=37809,kh=37810,Vh=37811,Xh=37812,Wh=37813,qh=37814,Yh=37815,Kh=37816,jh=37817,Zh=37818,Qh=37819,Jh=37820,$h=37821,ep=36492,tp=36494,np=36495,ip=36283,ap=36284,au=36285,sp=36286,cb=3200,F_=0,ub=1,cs="",qn="srgb",su="srgb-linear",ru="linear",Vt="srgb",Fd=7680,fb=519,db=512,hb=513,pb=514,Tp=515,mb=516,gb=517,Ap=518,_b=519,vb=35044,I_="300 es",ea=2e3,ou=2001;function xb(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function lu(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Sb(){const r=lu("canvas");return r.style.display="block",r}const B_={};function z_(...r){const e="THREE."+r.shift();console.log(e,...r)}function Ex(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=r[1];i&&i.isStackTrace?r[0]+=" "+i.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ut(...r){r=Ex(r);const e="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...r)}}function zt(...r){r=Ex(r);const e="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...r)}}function Br(...r){const e=r.join(" ");e in B_||(B_[e]=!0,ut(...r))}function Mb(r,e,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const yb={[Mh]:yh,[bh]:Ah,[Eh]:Rh,[el]:Th,[yh]:Mh,[Ah]:bh,[Rh]:Eh,[Th]:el};class Vs{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let H_=1234567;const Jo=Math.PI/180,il=180/Math.PI;function Vr(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Fn[r&255]+Fn[r>>8&255]+Fn[r>>16&255]+Fn[r>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[s&255]+Fn[s>>8&255]+Fn[s>>16&255]+Fn[s>>24&255]).toLowerCase()}function Rt(r,e,i){return Math.max(e,Math.min(i,r))}function Rp(r,e){return(r%e+e)%e}function bb(r,e,i,s,l){return s+(r-e)*(l-s)/(i-e)}function Eb(r,e,i){return r!==e?(i-r)/(e-r):0}function $o(r,e,i){return(1-i)*r+i*e}function Tb(r,e,i,s){return $o(r,e,1-Math.exp(-i*s))}function Ab(r,e=1){return e-Math.abs(Rp(r,e*2)-e)}function Rb(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*(3-2*r))}function wb(r,e,i){return r<=e?0:r>=i?1:(r=(r-e)/(i-e),r*r*r*(r*(r*6-15)+10))}function Cb(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Db(r,e){return r+Math.random()*(e-r)}function Nb(r){return r*(.5-Math.random())}function Ub(r){r!==void 0&&(H_=r);let e=H_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lb(r){return r*Jo}function Ob(r){return r*il}function Pb(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Fb(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ib(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Bb(r,e,i,s,l){const c=Math.cos,f=Math.sin,m=c(i/2),p=f(i/2),h=c((e+s)/2),_=f((e+s)/2),S=c((e-s)/2),g=f((e-s)/2),v=c((s-e)/2),y=f((s-e)/2);switch(l){case"XYX":r.set(m*_,p*S,p*g,m*h);break;case"YZY":r.set(p*g,m*_,p*S,m*h);break;case"ZXZ":r.set(p*S,p*g,m*_,m*h);break;case"XZX":r.set(m*_,p*y,p*v,m*h);break;case"YXY":r.set(p*v,m*_,p*y,m*h);break;case"ZYZ":r.set(p*y,p*v,m*_,m*h);break;default:ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Fr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Xn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const G_={DEG2RAD:Jo,RAD2DEG:il,generateUUID:Vr,clamp:Rt,euclideanModulo:Rp,mapLinear:bb,inverseLerp:Eb,lerp:$o,damp:Tb,pingpong:Ab,smoothstep:Rb,smootherstep:wb,randInt:Cb,randFloat:Db,randFloatSpread:Nb,seededRandom:Ub,degToRad:Lb,radToDeg:Ob,isPowerOfTwo:Pb,ceilPowerOfTwo:Fb,floorPowerOfTwo:Ib,setQuaternionFromProperEuler:Bb,normalize:Xn,denormalize:Fr},Lp=class Lp{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Rt(this.x,e.x,i.x),this.y=Rt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Rt(this.x,e,i),this.y=Rt(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Rt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Rt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,f=this.y-e.y;return this.x=c*s-f*l+e.x,this.y=c*l+f*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lp.prototype.isVector2=!0;let at=Lp;class Xr{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,f,m){let p=s[l+0],h=s[l+1],_=s[l+2],S=s[l+3],g=c[f+0],v=c[f+1],y=c[f+2],w=c[f+3];if(S!==w||p!==g||h!==v||_!==y){let x=p*g+h*v+_*y+S*w;x<0&&(g=-g,v=-v,y=-y,w=-w,x=-x);let M=1-m;if(x<.9995){const U=Math.acos(x),B=Math.sin(U);M=Math.sin(M*U)/B,m=Math.sin(m*U)/B,p=p*M+g*m,h=h*M+v*m,_=_*M+y*m,S=S*M+w*m}else{p=p*M+g*m,h=h*M+v*m,_=_*M+y*m,S=S*M+w*m;const U=1/Math.sqrt(p*p+h*h+_*_+S*S);p*=U,h*=U,_*=U,S*=U}}e[i]=p,e[i+1]=h,e[i+2]=_,e[i+3]=S}static multiplyQuaternionsFlat(e,i,s,l,c,f){const m=s[l],p=s[l+1],h=s[l+2],_=s[l+3],S=c[f],g=c[f+1],v=c[f+2],y=c[f+3];return e[i]=m*y+_*S+p*v-h*g,e[i+1]=p*y+_*g+h*S-m*v,e[i+2]=h*y+_*v+m*g-p*S,e[i+3]=_*y-m*S-p*g-h*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,f=e._order,m=Math.cos,p=Math.sin,h=m(s/2),_=m(l/2),S=m(c/2),g=p(s/2),v=p(l/2),y=p(c/2);switch(f){case"XYZ":this._x=g*_*S+h*v*y,this._y=h*v*S-g*_*y,this._z=h*_*y+g*v*S,this._w=h*_*S-g*v*y;break;case"YXZ":this._x=g*_*S+h*v*y,this._y=h*v*S-g*_*y,this._z=h*_*y-g*v*S,this._w=h*_*S+g*v*y;break;case"ZXY":this._x=g*_*S-h*v*y,this._y=h*v*S+g*_*y,this._z=h*_*y+g*v*S,this._w=h*_*S-g*v*y;break;case"ZYX":this._x=g*_*S-h*v*y,this._y=h*v*S+g*_*y,this._z=h*_*y-g*v*S,this._w=h*_*S+g*v*y;break;case"YZX":this._x=g*_*S+h*v*y,this._y=h*v*S+g*_*y,this._z=h*_*y-g*v*S,this._w=h*_*S-g*v*y;break;case"XZY":this._x=g*_*S-h*v*y,this._y=h*v*S-g*_*y,this._z=h*_*y+g*v*S,this._w=h*_*S+g*v*y;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],f=i[1],m=i[5],p=i[9],h=i[2],_=i[6],S=i[10],g=s+m+S;if(g>0){const v=.5/Math.sqrt(g+1);this._w=.25/v,this._x=(_-p)*v,this._y=(c-h)*v,this._z=(f-l)*v}else if(s>m&&s>S){const v=2*Math.sqrt(1+s-m-S);this._w=(_-p)/v,this._x=.25*v,this._y=(l+f)/v,this._z=(c+h)/v}else if(m>S){const v=2*Math.sqrt(1+m-s-S);this._w=(c-h)/v,this._x=(l+f)/v,this._y=.25*v,this._z=(p+_)/v}else{const v=2*Math.sqrt(1+S-s-m);this._w=(f-l)/v,this._x=(c+h)/v,this._y=(p+_)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,f=e._w,m=i._x,p=i._y,h=i._z,_=i._w;return this._x=s*_+f*m+l*h-c*p,this._y=l*_+f*p+c*m-s*h,this._z=c*_+f*h+s*p-l*m,this._w=f*_-s*m-l*p-c*h,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,c=e._z,f=e._w,m=this.dot(e);m<0&&(s=-s,l=-l,c=-c,f=-f,m=-m);let p=1-i;if(m<.9995){const h=Math.acos(m),_=Math.sin(h);p=Math.sin(p*h)/_,i=Math.sin(i*h)/_,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+f*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+f*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Op=class Op{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(k_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(k_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,f=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*f,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,f=e.y,m=e.z,p=e.w,h=2*(f*l-m*s),_=2*(m*i-c*l),S=2*(c*s-f*i);return this.x=i+p*h+f*S-m*_,this.y=s+p*_+m*h-c*S,this.z=l+p*S+c*_-f*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Rt(this.x,e.x,i.x),this.y=Rt(this.y,e.y,i.y),this.z=Rt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Rt(this.x,e,i),this.y=Rt(this.y,e,i),this.z=Rt(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Rt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,f=i.x,m=i.y,p=i.z;return this.x=l*p-c*m,this.y=c*f-s*p,this.z=s*m-l*f,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Id.copy(this).projectOnVector(e),this.sub(Id)}reflect(e){return this.sub(Id.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Rt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Op.prototype.isVector3=!0;let se=Op;const Id=new se,k_=new Xr,Pp=class Pp{constructor(e,i,s,l,c,f,m,p,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,f,m,p,h)}set(e,i,s,l,c,f,m,p,h){const _=this.elements;return _[0]=e,_[1]=l,_[2]=m,_[3]=i,_[4]=c,_[5]=p,_[6]=s,_[7]=f,_[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,f=s[0],m=s[3],p=s[6],h=s[1],_=s[4],S=s[7],g=s[2],v=s[5],y=s[8],w=l[0],x=l[3],M=l[6],U=l[1],B=l[4],A=l[7],L=l[2],D=l[5],P=l[8];return c[0]=f*w+m*U+p*L,c[3]=f*x+m*B+p*D,c[6]=f*M+m*A+p*P,c[1]=h*w+_*U+S*L,c[4]=h*x+_*B+S*D,c[7]=h*M+_*A+S*P,c[2]=g*w+v*U+y*L,c[5]=g*x+v*B+y*D,c[8]=g*M+v*A+y*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],m=e[5],p=e[6],h=e[7],_=e[8];return i*f*_-i*m*h-s*c*_+s*m*p+l*c*h-l*f*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],m=e[5],p=e[6],h=e[7],_=e[8],S=_*f-m*h,g=m*p-_*c,v=h*c-f*p,y=i*S+s*g+l*v;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/y;return e[0]=S*w,e[1]=(l*h-_*s)*w,e[2]=(m*s-l*f)*w,e[3]=g*w,e[4]=(_*i-l*p)*w,e[5]=(l*c-m*i)*w,e[6]=v*w,e[7]=(s*p-h*i)*w,e[8]=(f*i-s*c)*w,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,f,m){const p=Math.cos(c),h=Math.sin(c);return this.set(s*p,s*h,-s*(p*f+h*m)+f+e,-l*h,l*p,-l*(-h*f+p*m)+m+i,0,0,1),this}scale(e,i){return Br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bd.makeScale(e,i)),this}rotate(e){return Br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bd.makeRotation(-e)),this}translate(e,i){return Br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pp.prototype.isMatrix3=!0;let pt=Pp;const Bd=new pt,V_=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),X_=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zb(){const r={enabled:!0,workingColorSpace:su,spaces:{},convert:function(l,c,f){return this.enabled===!1||c===f||!c||!f||(this.spaces[c].transfer===Vt&&(l.r=Ca(l.r),l.g=Ca(l.g),l.b=Ca(l.b)),this.spaces[c].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===Vt&&(l.r=zr(l.r),l.g=zr(l.g),l.b=zr(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===cs?ru:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,f){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Br("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Br("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[su]:{primaries:e,whitePoint:s,transfer:ru,toXYZ:V_,fromXYZ:X_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:e,whitePoint:s,transfer:Vt,toXYZ:V_,fromXYZ:X_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),r}const Nt=zb();function Ca(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function zr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let yr;class Hb{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{yr===void 0&&(yr=lu("canvas")),yr.width=e.width,yr.height=e.height;const l=yr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=yr}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=lu("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=Ca(c[f]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ca(i[s]/255)*255):i[s]=Ca(i[s]);return{data:i,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gb=0;class wp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gb++}),this.uuid=Vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,m=l.length;f<m;f++)l[f].isDataTexture?c.push(zd(l[f].image)):c.push(zd(l[f]))}else c=zd(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function zd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Hb.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}let kb=0;const Hd=new se;class Kn extends Vs{constructor(e=Kn.DEFAULT_IMAGE,i=Kn.DEFAULT_MAPPING,s=Hi,l=Hi,c=Un,f=Fs,m=Yn,p=Ci,h=Kn.DEFAULT_ANISOTROPY,_=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kb++}),this.uuid=Vr(),this.name="",this.source=new wp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=h,this.format=m,this.internalFormat=null,this.type=p,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Hd).x}get height(){return this.source.getSize(Hd).y}get depth(){return this.source.getSize(Hd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){ut(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ut(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wh:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case Ch:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wh:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case Ch:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=gx;Kn.DEFAULT_ANISOTROPY=1;const Fp=class Fp{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*s+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*s+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*s+f[11]*l+f[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const p=e.elements,h=p[0],_=p[4],S=p[8],g=p[1],v=p[5],y=p[9],w=p[2],x=p[6],M=p[10];if(Math.abs(_-g)<.01&&Math.abs(S-w)<.01&&Math.abs(y-x)<.01){if(Math.abs(_+g)<.1&&Math.abs(S+w)<.1&&Math.abs(y+x)<.1&&Math.abs(h+v+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const B=(h+1)/2,A=(v+1)/2,L=(M+1)/2,D=(_+g)/4,P=(S+w)/4,T=(y+x)/4;return B>A&&B>L?B<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(B),l=D/s,c=P/s):A>L?A<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(A),s=D/l,c=T/l):L<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(L),s=P/c,l=T/c),this.set(s,l,c,i),this}let U=Math.sqrt((x-y)*(x-y)+(S-w)*(S-w)+(g-_)*(g-_));return Math.abs(U)<.001&&(U=1),this.x=(x-y)/U,this.y=(S-w)/U,this.z=(g-_)/U,this.w=Math.acos((h+v+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Rt(this.x,e.x,i.x),this.y=Rt(this.y,e.y,i.y),this.z=Rt(this.z,e.z,i.z),this.w=Rt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Rt(this.x,e,i),this.y=Rt(this.y,e,i),this.z=Rt(this.z,e,i),this.w=Rt(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Rt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fp.prototype.isVector4=!0;let on=Fp;class Vb extends Vs{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new on(0,0,e,i),this.scissorTest=!1,this.viewport=new on(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:s.depth},c=new Kn(l),f=s.count;for(let m=0;m<f;m++)this.textures[m]=c.clone(),this.textures[m].isRenderTargetTexture=!0,this.textures[m].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new wp(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Vb{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Tx extends Kn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=fn,this.minFilter=fn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xb extends Kn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=fn,this.minFilter=fn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const uu=class uu{constructor(e,i,s,l,c,f,m,p,h,_,S,g,v,y,w,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,f,m,p,h,_,S,g,v,y,w,x)}set(e,i,s,l,c,f,m,p,h,_,S,g,v,y,w,x){const M=this.elements;return M[0]=e,M[4]=i,M[8]=s,M[12]=l,M[1]=c,M[5]=f,M[9]=m,M[13]=p,M[2]=h,M[6]=_,M[10]=S,M[14]=g,M[3]=v,M[7]=y,M[11]=w,M[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uu().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/br.setFromMatrixColumn(e,0).length(),c=1/br.setFromMatrixColumn(e,1).length(),f=1/br.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*f,i[9]=s[9]*f,i[10]=s[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,f=Math.cos(s),m=Math.sin(s),p=Math.cos(l),h=Math.sin(l),_=Math.cos(c),S=Math.sin(c);if(e.order==="XYZ"){const g=f*_,v=f*S,y=m*_,w=m*S;i[0]=p*_,i[4]=-p*S,i[8]=h,i[1]=v+y*h,i[5]=g-w*h,i[9]=-m*p,i[2]=w-g*h,i[6]=y+v*h,i[10]=f*p}else if(e.order==="YXZ"){const g=p*_,v=p*S,y=h*_,w=h*S;i[0]=g+w*m,i[4]=y*m-v,i[8]=f*h,i[1]=f*S,i[5]=f*_,i[9]=-m,i[2]=v*m-y,i[6]=w+g*m,i[10]=f*p}else if(e.order==="ZXY"){const g=p*_,v=p*S,y=h*_,w=h*S;i[0]=g-w*m,i[4]=-f*S,i[8]=y+v*m,i[1]=v+y*m,i[5]=f*_,i[9]=w-g*m,i[2]=-f*h,i[6]=m,i[10]=f*p}else if(e.order==="ZYX"){const g=f*_,v=f*S,y=m*_,w=m*S;i[0]=p*_,i[4]=y*h-v,i[8]=g*h+w,i[1]=p*S,i[5]=w*h+g,i[9]=v*h-y,i[2]=-h,i[6]=m*p,i[10]=f*p}else if(e.order==="YZX"){const g=f*p,v=f*h,y=m*p,w=m*h;i[0]=p*_,i[4]=w-g*S,i[8]=y*S+v,i[1]=S,i[5]=f*_,i[9]=-m*_,i[2]=-h*_,i[6]=v*S+y,i[10]=g-w*S}else if(e.order==="XZY"){const g=f*p,v=f*h,y=m*p,w=m*h;i[0]=p*_,i[4]=-S,i[8]=h*_,i[1]=g*S+w,i[5]=f*_,i[9]=v*S-y,i[2]=y*S-v,i[6]=m*_,i[10]=w*S+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wb,e,qb)}lookAt(e,i,s){const l=this.elements;return pi.subVectors(e,i),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),as.crossVectors(s,pi),as.lengthSq()===0&&(Math.abs(s.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),as.crossVectors(s,pi)),as.normalize(),Mc.crossVectors(pi,as),l[0]=as.x,l[4]=Mc.x,l[8]=pi.x,l[1]=as.y,l[5]=Mc.y,l[9]=pi.y,l[2]=as.z,l[6]=Mc.z,l[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,f=s[0],m=s[4],p=s[8],h=s[12],_=s[1],S=s[5],g=s[9],v=s[13],y=s[2],w=s[6],x=s[10],M=s[14],U=s[3],B=s[7],A=s[11],L=s[15],D=l[0],P=l[4],T=l[8],I=l[12],Y=l[1],X=l[5],$=l[9],te=l[13],G=l[2],V=l[6],F=l[10],H=l[14],le=l[3],ne=l[7],ie=l[11],N=l[15];return c[0]=f*D+m*Y+p*G+h*le,c[4]=f*P+m*X+p*V+h*ne,c[8]=f*T+m*$+p*F+h*ie,c[12]=f*I+m*te+p*H+h*N,c[1]=_*D+S*Y+g*G+v*le,c[5]=_*P+S*X+g*V+v*ne,c[9]=_*T+S*$+g*F+v*ie,c[13]=_*I+S*te+g*H+v*N,c[2]=y*D+w*Y+x*G+M*le,c[6]=y*P+w*X+x*V+M*ne,c[10]=y*T+w*$+x*F+M*ie,c[14]=y*I+w*te+x*H+M*N,c[3]=U*D+B*Y+A*G+L*le,c[7]=U*P+B*X+A*V+L*ne,c[11]=U*T+B*$+A*F+L*ie,c[15]=U*I+B*te+A*H+L*N,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],f=e[1],m=e[5],p=e[9],h=e[13],_=e[2],S=e[6],g=e[10],v=e[14],y=e[3],w=e[7],x=e[11],M=e[15],U=p*v-h*g,B=m*v-h*S,A=m*g-p*S,L=f*v-h*_,D=f*g-p*_,P=f*S-m*_;return i*(w*U-x*B+M*A)-s*(y*U-x*L+M*D)+l*(y*B-w*L+M*P)-c*(y*A-w*D+x*P)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[1],f=e[5],m=e[9],p=e[2],h=e[6],_=e[10];return i*(f*_-m*h)-s*(c*_-m*p)+l*(c*h-f*p)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],m=e[5],p=e[6],h=e[7],_=e[8],S=e[9],g=e[10],v=e[11],y=e[12],w=e[13],x=e[14],M=e[15],U=i*m-s*f,B=i*p-l*f,A=i*h-c*f,L=s*p-l*m,D=s*h-c*m,P=l*h-c*p,T=_*w-S*y,I=_*x-g*y,Y=_*M-v*y,X=S*x-g*w,$=S*M-v*w,te=g*M-v*x,G=U*te-B*$+A*X+L*Y-D*I+P*T;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/G;return e[0]=(m*te-p*$+h*X)*V,e[1]=(l*$-s*te-c*X)*V,e[2]=(w*P-x*D+M*L)*V,e[3]=(g*D-S*P-v*L)*V,e[4]=(p*Y-f*te-h*I)*V,e[5]=(i*te-l*Y+c*I)*V,e[6]=(x*A-y*P-M*B)*V,e[7]=(_*P-g*A+v*B)*V,e[8]=(f*$-m*Y+h*T)*V,e[9]=(s*Y-i*$-c*T)*V,e[10]=(y*D-w*A+M*U)*V,e[11]=(S*A-_*D-v*U)*V,e[12]=(m*I-f*X-p*T)*V,e[13]=(i*X-s*I+l*T)*V,e[14]=(w*B-y*L-x*U)*V,e[15]=(_*L-S*B+g*U)*V,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,f=e.x,m=e.y,p=e.z,h=c*f,_=c*m;return this.set(h*f+s,h*m-l*p,h*p+l*m,0,h*m+l*p,_*m+s,_*p-l*f,0,h*p-l*m,_*p+l*f,c*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,f){return this.set(1,s,c,0,e,1,f,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,f=i._y,m=i._z,p=i._w,h=c+c,_=f+f,S=m+m,g=c*h,v=c*_,y=c*S,w=f*_,x=f*S,M=m*S,U=p*h,B=p*_,A=p*S,L=s.x,D=s.y,P=s.z;return l[0]=(1-(w+M))*L,l[1]=(v+A)*L,l[2]=(y-B)*L,l[3]=0,l[4]=(v-A)*D,l[5]=(1-(g+M))*D,l[6]=(x+U)*D,l[7]=0,l[8]=(y+B)*P,l[9]=(x-U)*P,l[10]=(1-(g+w))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const c=this.determinantAffine();if(c===0)return s.set(1,1,1),i.identity(),this;let f=br.set(l[0],l[1],l[2]).length();const m=br.set(l[4],l[5],l[6]).length(),p=br.set(l[8],l[9],l[10]).length();c<0&&(f=-f),Oi.copy(this);const h=1/f,_=1/m,S=1/p;return Oi.elements[0]*=h,Oi.elements[1]*=h,Oi.elements[2]*=h,Oi.elements[4]*=_,Oi.elements[5]*=_,Oi.elements[6]*=_,Oi.elements[8]*=S,Oi.elements[9]*=S,Oi.elements[10]*=S,i.setFromRotationMatrix(Oi),s.x=f,s.y=m,s.z=p,this}makePerspective(e,i,s,l,c,f,m=ea,p=!1){const h=this.elements,_=2*c/(i-e),S=2*c/(s-l),g=(i+e)/(i-e),v=(s+l)/(s-l);let y,w;if(p)y=c/(f-c),w=f*c/(f-c);else if(m===ea)y=-(f+c)/(f-c),w=-2*f*c/(f-c);else if(m===ou)y=-f/(f-c),w=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+m);return h[0]=_,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=S,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,i,s,l,c,f,m=ea,p=!1){const h=this.elements,_=2/(i-e),S=2/(s-l),g=-(i+e)/(i-e),v=-(s+l)/(s-l);let y,w;if(p)y=1/(f-c),w=f/(f-c);else if(m===ea)y=-2/(f-c),w=-(f+c)/(f-c);else if(m===ou)y=-1/(f-c),w=-c/(f-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+m);return h[0]=_,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=S,h[9]=0,h[13]=v,h[2]=0,h[6]=0,h[10]=y,h[14]=w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};uu.prototype.isMatrix4=!0;let ln=uu;const br=new se,Oi=new ln,Wb=new se(0,0,0),qb=new se(1,1,1),as=new se,Mc=new se,pi=new se,W_=new ln,q_=new Xr;class ks{constructor(e=0,i=0,s=0,l=ks.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],f=l[4],m=l[8],p=l[1],h=l[5],_=l[9],S=l[2],g=l[6],v=l[10];switch(i){case"XYZ":this._y=Math.asin(Rt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,v),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(m,v),this._z=Math.atan2(p,h)):(this._y=Math.atan2(-S,c),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-S,v),this._z=Math.atan2(-f,h)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Rt(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(g,v),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-f,h));break;case"YZX":this._z=Math.asin(Rt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,h),this._y=Math.atan2(-S,c)):(this._x=0,this._y=Math.atan2(m,v));break;case"XZY":this._z=Math.asin(-Rt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(m,c)):(this._x=Math.atan2(-_,v),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return W_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(W_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return q_.setFromEuler(this),this.setFromQuaternion(q_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ks.DEFAULT_ORDER="XYZ";class Ax{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Yb=0;const Y_=new se,Er=new Xr,ya=new ln,yc=new se,ko=new se,Kb=new se,jb=new Xr,K_=new se(1,0,0),j_=new se(0,1,0),Z_=new se(0,0,1),Q_={type:"added"},Zb={type:"removed"},Tr={type:"childadded",child:null},Gd={type:"childremoved",child:null};class ai extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yb++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ai.DEFAULT_UP.clone();const e=new se,i=new ks,s=new Xr,l=new se(1,1,1);function c(){s.setFromEuler(i,!1)}function f(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new ln},normalMatrix:{value:new pt}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=ai.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ax,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Er.setFromAxisAngle(e,i),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,i){return Er.setFromAxisAngle(e,i),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(K_,e)}rotateY(e){return this.rotateOnAxis(j_,e)}rotateZ(e){return this.rotateOnAxis(Z_,e)}translateOnAxis(e,i){return Y_.copy(e).applyQuaternion(this.quaternion),this.position.add(Y_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(K_,e)}translateY(e){return this.translateOnAxis(j_,e)}translateZ(e){return this.translateOnAxis(Z_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?yc.copy(e):yc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(ko,yc,this.up):ya.lookAt(yc,ko,this.up),this.quaternion.setFromRotationMatrix(ya),l&&(ya.extractRotation(l.matrixWorld),Er.setFromRotationMatrix(ya),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(zt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Q_),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Zb),Gd.child=e,this.dispatchEvent(Gd),Gd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ya.multiply(e.parent.matrixWorld)),e.applyMatrix4(ya),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Q_),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const f=this.children[s].getObjectByProperty(e,i);if(f!==void 0)return f}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,Kb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,jb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const c=this.children;for(let f=0,m=c.length;f<m;f++)c[f].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(m=>({...m,boundingBox:m.boundingBox?m.boundingBox.toJSON():void 0,boundingSphere:m.boundingSphere?m.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(m=>({...m})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(m,p){return m[p.uuid]===void 0&&(m[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const m=this.geometry.parameters;if(m!==void 0&&m.shapes!==void 0){const p=m.shapes;if(Array.isArray(p))for(let h=0,_=p.length;h<_;h++){const S=p[h];c(e.shapes,S)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const m=[];for(let p=0,h=this.material.length;p<h;p++)m.push(c(e.materials,this.material[p]));l.material=m}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let m=0;m<this.children.length;m++)l.children.push(this.children[m].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let m=0;m<this.animations.length;m++){const p=this.animations[m];l.animations.push(c(e.animations,p))}}if(i){const m=f(e.geometries),p=f(e.materials),h=f(e.textures),_=f(e.images),S=f(e.shapes),g=f(e.skeletons),v=f(e.animations),y=f(e.nodes);m.length>0&&(s.geometries=m),p.length>0&&(s.materials=p),h.length>0&&(s.textures=h),_.length>0&&(s.images=_),S.length>0&&(s.shapes=S),g.length>0&&(s.skeletons=g),v.length>0&&(s.animations=v),y.length>0&&(s.nodes=y)}return s.object=l,s;function f(m){const p=[];for(const h in m){const _=m[h];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ai.DEFAULT_UP=new se(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class jo extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qb={type:"move"};class kd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,f=null;const m=this._targetRay,p=this._grip,h=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(h&&e.hand){f=!0;for(const w of e.hand.values()){const x=i.getJointPose(w,s),M=this._getHandJoint(h,w);x!==null&&(M.matrix.fromArray(x.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=x.radius),M.visible=x!==null}const _=h.joints["index-finger-tip"],S=h.joints["thumb-tip"],g=_.position.distanceTo(S.position),v=.02,y=.005;h.inputState.pinching&&g>v+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=v-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));m!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(m.matrix.fromArray(l.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,l.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(l.linearVelocity)):m.hasLinearVelocity=!1,l.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(l.angularVelocity)):m.hasAngularVelocity=!1,this.dispatchEvent(Qb)))}return m!==null&&(m.visible=l!==null),p!==null&&(p.visible=c!==null),h!==null&&(h.visible=f!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new jo;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const Rx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},bc={h:0,s:0,l:0};function Vd(r,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(e-r)*6*i:i<1/2?e:i<2/3?r+(e-r)*6*(2/3-i):r}class Ut{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Nt.workingColorSpace){return this.r=e,this.g=i,this.b=s,Nt.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Nt.workingColorSpace){if(e=Rp(e,1),i=Rt(i,0,1),s=Rt(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,f=2*s-c;this.r=Vd(f,c,e+1/3),this.g=Vd(f,c,e),this.b=Vd(f,c,e-1/3)}return Nt.colorSpaceToWorking(this,l),this}setStyle(e,i=qn){function s(c){c!==void 0&&parseFloat(c)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const f=l[1],m=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(m))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(m))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(m))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:ut("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=qn){const s=Rx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return Nt.workingToColorSpace(In.copy(this),e),Math.round(Rt(In.r*255,0,255))*65536+Math.round(Rt(In.g*255,0,255))*256+Math.round(Rt(In.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Nt.workingColorSpace){Nt.workingToColorSpace(In.copy(this),i);const s=In.r,l=In.g,c=In.b,f=Math.max(s,l,c),m=Math.min(s,l,c);let p,h;const _=(m+f)/2;if(m===f)p=0,h=0;else{const S=f-m;switch(h=_<=.5?S/(f+m):S/(2-f-m),f){case s:p=(l-c)/S+(l<c?6:0);break;case l:p=(c-s)/S+2;break;case c:p=(s-l)/S+4;break}p/=6}return e.h=p,e.s=h,e.l=_,e}getRGB(e,i=Nt.workingColorSpace){return Nt.workingToColorSpace(In.copy(this),i),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=qn){Nt.workingToColorSpace(In.copy(this),e);const i=In.r,s=In.g,l=In.b;return e!==qn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+i,ss.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ss),e.getHSL(bc);const s=$o(ss.h,bc.h,i),l=$o(ss.s,bc.s,i),c=$o(ss.l,bc.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new Ut;Ut.NAMES=Rx;class Jb extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ks,this.environmentIntensity=1,this.environmentRotation=new ks,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Pi=new se,ba=new se,Xd=new se,Ea=new se,Ar=new se,Rr=new se,J_=new se,Wd=new se,qd=new se,Yd=new se,Kd=new on,jd=new on,Zd=new on;class zi{constructor(e=new se,i=new se,s=new se){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Pi.subVectors(e,i),l.cross(Pi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Pi.subVectors(l,i),ba.subVectors(s,i),Xd.subVectors(e,i);const f=Pi.dot(Pi),m=Pi.dot(ba),p=Pi.dot(Xd),h=ba.dot(ba),_=ba.dot(Xd),S=f*h-m*m;if(S===0)return c.set(0,0,0),null;const g=1/S,v=(h*p-m*_)*g,y=(f*_-m*p)*g;return c.set(1-v-y,y,v)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ea)===null?!1:Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getInterpolation(e,i,s,l,c,f,m,p){return this.getBarycoord(e,i,s,l,Ea)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Ea.x),p.addScaledVector(f,Ea.y),p.addScaledVector(m,Ea.z),p)}static getInterpolatedAttribute(e,i,s,l,c,f){return Kd.setScalar(0),jd.setScalar(0),Zd.setScalar(0),Kd.fromBufferAttribute(e,i),jd.fromBufferAttribute(e,s),Zd.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(Kd,c.x),f.addScaledVector(jd,c.y),f.addScaledVector(Zd,c.z),f}static isFrontFacing(e,i,s,l){return Pi.subVectors(s,i),ba.subVectors(e,i),Pi.cross(ba).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),ba.subVectors(this.a,this.b),Pi.cross(ba).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return zi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return zi.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let f,m;Ar.subVectors(l,s),Rr.subVectors(c,s),Wd.subVectors(e,s);const p=Ar.dot(Wd),h=Rr.dot(Wd);if(p<=0&&h<=0)return i.copy(s);qd.subVectors(e,l);const _=Ar.dot(qd),S=Rr.dot(qd);if(_>=0&&S<=_)return i.copy(l);const g=p*S-_*h;if(g<=0&&p>=0&&_<=0)return f=p/(p-_),i.copy(s).addScaledVector(Ar,f);Yd.subVectors(e,c);const v=Ar.dot(Yd),y=Rr.dot(Yd);if(y>=0&&v<=y)return i.copy(c);const w=v*h-p*y;if(w<=0&&h>=0&&y<=0)return m=h/(h-y),i.copy(s).addScaledVector(Rr,m);const x=_*y-v*S;if(x<=0&&S-_>=0&&v-y>=0)return J_.subVectors(c,l),m=(S-_)/(S-_+(v-y)),i.copy(l).addScaledVector(J_,m);const M=1/(x+w+g);return f=w*M,m=g*M,i.copy(s).addScaledVector(Ar,f).addScaledVector(Rr,m)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Wr{constructor(e=new se(1/0,1/0,1/0),i=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Fi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Fi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Fi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let f=0,m=c.count;f<m;f++)e.isMesh===!0?e.getVertexPosition(f,Fi):Fi.fromBufferAttribute(c,f),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ec.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ec.copy(s.boundingBox)),Ec.applyMatrix4(e.matrixWorld),this.union(Ec)}const l=e.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),Tc.subVectors(this.max,Vo),wr.subVectors(e.a,Vo),Cr.subVectors(e.b,Vo),Dr.subVectors(e.c,Vo),rs.subVectors(Cr,wr),os.subVectors(Dr,Cr),Cs.subVectors(wr,Dr);let i=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Cs.z,Cs.y,rs.z,0,-rs.x,os.z,0,-os.x,Cs.z,0,-Cs.x,-rs.y,rs.x,0,-os.y,os.x,0,-Cs.y,Cs.x,0];return!Qd(i,wr,Cr,Dr,Tc)||(i=[1,0,0,0,1,0,0,0,1],!Qd(i,wr,Cr,Dr,Tc))?!1:(Ac.crossVectors(rs,os),i=[Ac.x,Ac.y,Ac.z],Qd(i,wr,Cr,Dr,Tc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ta[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ta[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ta[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ta[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ta[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ta[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ta[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ta[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ta),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ta=[new se,new se,new se,new se,new se,new se,new se,new se],Fi=new se,Ec=new Wr,wr=new se,Cr=new se,Dr=new se,rs=new se,os=new se,Cs=new se,Vo=new se,Tc=new se,Ac=new se,Ds=new se;function Qd(r,e,i,s,l){for(let c=0,f=r.length-3;c<=f;c+=3){Ds.fromArray(r,c);const m=l.x*Math.abs(Ds.x)+l.y*Math.abs(Ds.y)+l.z*Math.abs(Ds.z),p=e.dot(Ds),h=i.dot(Ds),_=s.dot(Ds);if(Math.max(-Math.max(p,h,_),Math.min(p,h,_))>m)return!1}return!0}const wa=$b();function $b(){const r=new ArrayBuffer(4),e=new Float32Array(r),i=new Uint32Array(r),s=new Uint32Array(512),l=new Uint32Array(512);for(let p=0;p<256;++p){const h=p-127;h<-27?(s[p]=0,s[p|256]=32768,l[p]=24,l[p|256]=24):h<-14?(s[p]=1024>>-h-14,s[p|256]=1024>>-h-14|32768,l[p]=-h-1,l[p|256]=-h-1):h<=15?(s[p]=h+15<<10,s[p|256]=h+15<<10|32768,l[p]=13,l[p|256]=13):h<128?(s[p]=31744,s[p|256]=64512,l[p]=24,l[p|256]=24):(s[p]=31744,s[p|256]=64512,l[p]=13,l[p|256]=13)}const c=new Uint32Array(2048),f=new Uint32Array(64),m=new Uint32Array(64);for(let p=1;p<1024;++p){let h=p<<13,_=0;for(;(h&8388608)===0;)h<<=1,_-=8388608;h&=-8388609,_+=947912704,c[p]=h|_}for(let p=1024;p<2048;++p)c[p]=939524096+(p-1024<<13);for(let p=1;p<31;++p)f[p]=p<<23;f[31]=1199570944,f[32]=2147483648;for(let p=33;p<63;++p)f[p]=2147483648+(p-32<<23);f[63]=3347054592;for(let p=1;p<64;++p)p!==32&&(m[p]=1024);return{floatView:e,uint32View:i,baseTable:s,shiftTable:l,mantissaTable:c,exponentTable:f,offsetTable:m}}function eE(r){Math.abs(r)>65504&&ut("DataUtils.toHalfFloat(): Value out of range."),r=Rt(r,-65504,65504),wa.floatView[0]=r;const e=wa.uint32View[0],i=e>>23&511;return wa.baseTable[i]+((e&8388607)>>wa.shiftTable[i])}function tE(r){const e=r>>10;return wa.uint32View[0]=wa.mantissaTable[wa.offsetTable[e]+(r&1023)]+wa.exponentTable[e],wa.floatView[0]}class nE{static toHalfFloat(e){return eE(e)}static fromHalfFloat(e){return tE(e)}}const xn=new se,Rc=new at;let iE=0;class Gi extends Vs{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=vb,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Rc.fromBufferAttribute(this,i),Rc.applyMatrix3(e),this.setXY(i,Rc.x,Rc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix3(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix4(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.applyNormalMatrix(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.transformDirection(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Fr(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Xn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Fr(i,this.array)),i}setX(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Fr(i,this.array)),i}setY(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Fr(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Fr(i,this.array)),i}setW(e,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array),l=Xn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=Xn(i,this.array),s=Xn(s,this.array),l=Xn(l,this.array),c=Xn(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class wx extends Gi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class aE extends Gi{constructor(e,i,s){super(new Int32Array(e),i,s)}}class Cx extends Gi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class zn extends Gi{constructor(e,i,s){super(new Float32Array(e),i,s)}}const sE=new Wr,Xo=new se,Jd=new se;class pu{constructor(e=new se,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):sE.setFromPoints(e).getCenter(s);let l=0;for(let c=0,f=e.length;c<f;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);const i=Xo.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Xo,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add(Jd)),this.expandByPoint(Xo.copy(e.center).sub(Jd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let rE=0;const Ri=new ln,$d=new ai,Nr=new se,mi=new Wr,Wo=new Wr,Tn=new se;class gi extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rE++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xb(e)?Cx:wx)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new pt().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,i,s){return Ri.makeTranslation(e,i,s),this.applyMatrix4(Ri),this}scale(e,i,s){return Ri.makeScale(e,i,s),this.applyMatrix4(Ri),this}lookAt(e){return $d.lookAt(e),$d.updateMatrix(),this.applyMatrix4($d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const f=e[l];s.push(f.x,f.y,f.z||0)}this.setAttribute("position",new zn(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wr);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];mi.setFromBufferAttribute(c),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){const s=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),i)for(let c=0,f=i.length;c<f;c++){const m=i[c];Wo.setFromBufferAttribute(m),this.morphTargetsRelative?(Tn.addVectors(mi.min,Wo.min),mi.expandByPoint(Tn),Tn.addVectors(mi.max,Wo.max),mi.expandByPoint(Tn)):(mi.expandByPoint(Wo.min),mi.expandByPoint(Wo.max))}mi.getCenter(s);let l=0;for(let c=0,f=e.count;c<f;c++)Tn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Tn));if(i)for(let c=0,f=i.length;c<f;c++){const m=i[c],p=this.morphTargetsRelative;for(let h=0,_=m.count;h<_;h++)Tn.fromBufferAttribute(m,h),p&&(Nr.fromBufferAttribute(e,h),Tn.add(Nr)),l=Math.max(l,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;let f=this.getAttribute("tangent");(f===void 0||f.count!==s.count)&&(f=new Gi(new Float32Array(4*s.count),4),this.setAttribute("tangent",f));const m=[],p=[];for(let T=0;T<s.count;T++)m[T]=new se,p[T]=new se;const h=new se,_=new se,S=new se,g=new at,v=new at,y=new at,w=new se,x=new se;function M(T,I,Y){h.fromBufferAttribute(s,T),_.fromBufferAttribute(s,I),S.fromBufferAttribute(s,Y),g.fromBufferAttribute(c,T),v.fromBufferAttribute(c,I),y.fromBufferAttribute(c,Y),_.sub(h),S.sub(h),v.sub(g),y.sub(g);const X=1/(v.x*y.y-y.x*v.y);isFinite(X)&&(w.copy(_).multiplyScalar(y.y).addScaledVector(S,-v.y).multiplyScalar(X),x.copy(S).multiplyScalar(v.x).addScaledVector(_,-y.x).multiplyScalar(X),m[T].add(w),m[I].add(w),m[Y].add(w),p[T].add(x),p[I].add(x),p[Y].add(x))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let T=0,I=U.length;T<I;++T){const Y=U[T],X=Y.start,$=Y.count;for(let te=X,G=X+$;te<G;te+=3)M(e.getX(te+0),e.getX(te+1),e.getX(te+2))}const B=new se,A=new se,L=new se,D=new se;function P(T){L.fromBufferAttribute(l,T),D.copy(L);const I=m[T];B.copy(I),B.sub(L.multiplyScalar(L.dot(I))).normalize(),A.crossVectors(D,I);const X=A.dot(p[T])<0?-1:1;f.setXYZW(T,B.x,B.y,B.z,X)}for(let T=0,I=U.length;T<I;++T){const Y=U[T],X=Y.start,$=Y.count;for(let te=X,G=X+$;te<G;te+=3)P(e.getX(te+0)),P(e.getX(te+1)),P(e.getX(te+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Gi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let g=0,v=s.count;g<v;g++)s.setXYZ(g,0,0,0);const l=new se,c=new se,f=new se,m=new se,p=new se,h=new se,_=new se,S=new se;if(e)for(let g=0,v=e.count;g<v;g+=3){const y=e.getX(g+0),w=e.getX(g+1),x=e.getX(g+2);l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,w),f.fromBufferAttribute(i,x),_.subVectors(f,c),S.subVectors(l,c),_.cross(S),m.fromBufferAttribute(s,y),p.fromBufferAttribute(s,w),h.fromBufferAttribute(s,x),m.add(_),p.add(_),h.add(_),s.setXYZ(y,m.x,m.y,m.z),s.setXYZ(w,p.x,p.y,p.z),s.setXYZ(x,h.x,h.y,h.z)}else for(let g=0,v=i.count;g<v;g+=3)l.fromBufferAttribute(i,g+0),c.fromBufferAttribute(i,g+1),f.fromBufferAttribute(i,g+2),_.subVectors(f,c),S.subVectors(l,c),_.cross(S),s.setXYZ(g+0,_.x,_.y,_.z),s.setXYZ(g+1,_.x,_.y,_.z),s.setXYZ(g+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(m,p){const h=m.array,_=m.itemSize,S=m.normalized,g=new h.constructor(p.length*_);let v=0,y=0;for(let w=0,x=p.length;w<x;w++){m.isInterleavedBufferAttribute?v=p[w]*m.data.stride+m.offset:v=p[w]*_;for(let M=0;M<_;M++)g[y++]=h[v++]}return new Gi(g,_,S)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new gi,s=this.index.array,l=this.attributes;for(const m in l){const p=l[m],h=e(p,s);i.setAttribute(m,h)}const c=this.morphAttributes;for(const m in c){const p=[],h=c[m];for(let _=0,S=h.length;_<S;_++){const g=h[_],v=e(g,s);p.push(v)}i.morphAttributes[m]=p}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let m=0,p=f.length;m<p;m++){const h=f[m];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const h in p)p[h]!==void 0&&(e[h]=p[h]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const h=s[p];e.data.attributes[p]=h.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const h=this.morphAttributes[p],_=[];for(let S=0,g=h.length;S<g;S++){const v=h[S];_.push(v.toJSON(e.data))}_.length>0&&(l[p]=_,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const m=this.boundingSphere;return m!==null&&(e.data.boundingSphere=m.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const h in l){const _=l[h];this.setAttribute(h,_.clone(i))}const c=e.morphAttributes;for(const h in c){const _=[],S=c[h];for(let g=0,v=S.length;g<v;g++)_.push(S[g].clone(i));this.morphAttributes[h]=_}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let h=0,_=f.length;h<_;h++){const S=f[h];this.addGroup(S.start,S.count,S.materialIndex)}const m=e.boundingBox;m!==null&&(this.boundingBox=m.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eh=new se,oE=new se,lE=new pt;class Qi{constructor(e=new se(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=eh.subVectors(s,i).cross(oE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(eh),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return s===!0&&(f<0||f>1)?null:i.copy(e.start).addScaledVector(l,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||lE.getNormalMatrix(e),l=this.coplanarPoint(eh).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let cE=0;class ol extends Vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cE++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Qo,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hx,this.blendDst=px,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=el,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fb,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fd,this.stencilZFail=Fd,this.stencilZPass=Fd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){ut(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ut(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const f=[];for(const m in c){const p=c[m];delete p.metadata,f.push(p)}return f}if(i){const c=l(e.textures),f=l(e.images);c.length>0&&(s.textures=c),f.length>0&&(s.images=f)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Qi().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new at().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Aa=new se,th=new se,wc=new se,Cc=new se;class Cp{constructor(e=new se,i=new se(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Aa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Aa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Aa.copy(this.origin).addScaledVector(this.direction,i),Aa.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){th.copy(e).add(i).multiplyScalar(.5),wc.copy(i).sub(e).normalize(),Cc.copy(this.origin).sub(th);const c=e.distanceTo(i)*.5,f=-this.direction.dot(wc),m=Cc.dot(this.direction),p=-Cc.dot(wc),h=Cc.lengthSq(),_=Math.abs(1-f*f);let S,g,v,y;if(_>0)if(S=f*p-m,g=f*m-p,y=c*_,S>=0)if(g>=-y)if(g<=y){const w=1/_;S*=w,g*=w,v=S*(S+f*g+2*m)+g*(f*S+g+2*p)+h}else g=c,S=Math.max(0,-(f*g+m)),v=-S*S+g*(g+2*p)+h;else g=-c,S=Math.max(0,-(f*g+m)),v=-S*S+g*(g+2*p)+h;else g<=-y?(S=Math.max(0,-(-f*c+m)),g=S>0?-c:Math.min(Math.max(-c,-p),c),v=-S*S+g*(g+2*p)+h):g<=y?(S=0,g=Math.min(Math.max(-c,-p),c),v=g*(g+2*p)+h):(S=Math.max(0,-(f*c+m)),g=S>0?c:Math.min(Math.max(-c,-p),c),v=-S*S+g*(g+2*p)+h);else g=f>0?-c:c,S=Math.max(0,-(f*g+m)),v=-S*S+g*(g+2*p)+h;return s&&s.copy(this.origin).addScaledVector(this.direction,S),l&&l.copy(th).addScaledVector(wc,g),v}intersectSphere(e,i){if(e.radius<0)return null;Aa.subVectors(e.center,this.origin);const s=Aa.dot(this.direction),l=Aa.dot(Aa)-s*s,c=e.radius*e.radius;if(l>c)return null;const f=Math.sqrt(c-l),m=s-f,p=s+f;return p<0?null:m<0?this.at(p,i):this.at(m,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,f,m,p;const h=1/this.direction.x,_=1/this.direction.y,S=1/this.direction.z,g=this.origin;return h>=0?(s=(e.min.x-g.x)*h,l=(e.max.x-g.x)*h):(s=(e.max.x-g.x)*h,l=(e.min.x-g.x)*h),_>=0?(c=(e.min.y-g.y)*_,f=(e.max.y-g.y)*_):(c=(e.max.y-g.y)*_,f=(e.min.y-g.y)*_),s>f||c>l||((c>s||isNaN(s))&&(s=c),(f<l||isNaN(l))&&(l=f),S>=0?(m=(e.min.z-g.z)*S,p=(e.max.z-g.z)*S):(m=(e.max.z-g.z)*S,p=(e.min.z-g.z)*S),s>p||m>l)||((m>s||s!==s)&&(s=m),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Aa)!==null}intersectTriangle(e,i,s,l,c){const f=this.origin,m=this.direction,p=m.x,h=m.y,_=m.z,S=e.x-f.x,g=e.y-f.y,v=e.z-f.z,y=i.x-f.x,w=i.y-f.y,x=i.z-f.z,M=s.x-f.x,U=s.y-f.y,B=s.z-f.z,A=Math.abs(p),L=Math.abs(h),D=Math.abs(_);let P,T,I,Y,X,$,te,G,V,F,H,le;if(A>=L&&A>=D?(I=p,$=S,V=y,le=M,p>=0?(P=h,T=_,Y=g,X=v,te=w,G=x,F=U,H=B):(P=_,T=h,Y=v,X=g,te=x,G=w,F=B,H=U)):L>=D?(I=h,$=g,V=w,le=U,h>=0?(P=_,T=p,Y=v,X=S,te=x,G=y,F=B,H=M):(P=p,T=_,Y=S,X=v,te=y,G=x,F=M,H=B)):(I=_,$=v,V=x,le=B,_>=0?(P=p,T=h,Y=S,X=g,te=y,G=w,F=M,H=U):(P=h,T=p,Y=g,X=S,te=w,G=y,F=U,H=M)),I===0)return null;const ne=P/I,ie=T/I,N=1/I,Q=Y-ne*$,pe=X-ie*$,Ee=te-ne*V,we=G-ie*V,Pe=F-ne*le,ae=H-ie*le,ve=Pe*we-ae*Ee,Ce=Q*ae-pe*Pe,et=Ee*pe-we*Q;if(l){if(ve<0||Ce<0||et<0)return null}else if((ve<0||Ce<0||et<0)&&(ve>0||Ce>0||et>0))return null;const Se=ve+Ce+et;if(Se===0)return null;const qe=N*(ve*$+Ce*V+et*le);return(Se>0?qe<0:qe>0)?null:this.at(qe/Se,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dp extends ol{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ks,this.combine=mx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $_=new ln,Ns=new Cp,Dc=new pu,ev=new se,Nc=new se,Uc=new se,Lc=new se,nh=new se,Oc=new se,tv=new se,Pc=new se;class ki extends ai{constructor(e=new gi,i=new Dp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const m=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[m]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,f=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const m=this.morphTargetInfluences;if(c&&m){Oc.set(0,0,0);for(let p=0,h=c.length;p<h;p++){const _=m[p],S=c[p];_!==0&&(nh.fromBufferAttribute(S,e),f?Oc.addScaledVector(nh,_):Oc.addScaledVector(nh.sub(i),_))}i.add(Oc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Dc.copy(s.boundingSphere),Dc.applyMatrix4(c),Ns.copy(e.ray).recast(e.near),!(Dc.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Dc,ev)===null||Ns.origin.distanceToSquared(ev)>(e.far-e.near)**2))&&($_.copy(c).invert(),Ns.copy(e.ray).applyMatrix4($_),!(s.boundingBox!==null&&Ns.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Ns)))}_computeIntersections(e,i,s){let l;const c=this.geometry,f=this.material,m=c.index,p=c.attributes.position,h=c.attributes.uv,_=c.attributes.uv1,S=c.attributes.normal,g=c.groups,v=c.drawRange;if(m!==null)if(Array.isArray(f))for(let y=0,w=g.length;y<w;y++){const x=g[y],M=f[x.materialIndex],U=Math.max(x.start,v.start),B=Math.min(m.count,Math.min(x.start+x.count,v.start+v.count));for(let A=U,L=B;A<L;A+=3){const D=m.getX(A),P=m.getX(A+1),T=m.getX(A+2);l=Fc(this,M,e,s,h,_,S,D,P,T),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const y=Math.max(0,v.start),w=Math.min(m.count,v.start+v.count);for(let x=y,M=w;x<M;x+=3){const U=m.getX(x),B=m.getX(x+1),A=m.getX(x+2);l=Fc(this,f,e,s,h,_,S,U,B,A),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(f))for(let y=0,w=g.length;y<w;y++){const x=g[y],M=f[x.materialIndex],U=Math.max(x.start,v.start),B=Math.min(p.count,Math.min(x.start+x.count,v.start+v.count));for(let A=U,L=B;A<L;A+=3){const D=A,P=A+1,T=A+2;l=Fc(this,M,e,s,h,_,S,D,P,T),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const y=Math.max(0,v.start),w=Math.min(p.count,v.start+v.count);for(let x=y,M=w;x<M;x+=3){const U=x,B=x+1,A=x+2;l=Fc(this,f,e,s,h,_,S,U,B,A),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}}}function uE(r,e,i,s,l,c,f,m){let p;if(e.side===ii?p=s.intersectTriangle(f,c,l,!0,m):p=s.intersectTriangle(l,c,f,e.side===zs,m),p===null)return null;Pc.copy(m),Pc.applyMatrix4(r.matrixWorld);const h=i.ray.origin.distanceTo(Pc);return h<i.near||h>i.far?null:{distance:h,point:Pc.clone(),object:r}}function Fc(r,e,i,s,l,c,f,m,p,h){r.getVertexPosition(m,Nc),r.getVertexPosition(p,Uc),r.getVertexPosition(h,Lc);const _=uE(r,e,i,s,Nc,Uc,Lc,tv);if(_){const S=new se;zi.getBarycoord(tv,Nc,Uc,Lc,S),l&&(_.uv=zi.getInterpolatedAttribute(l,m,p,h,S,new at)),c&&(_.uv1=zi.getInterpolatedAttribute(c,m,p,h,S,new at)),f&&(_.normal=zi.getInterpolatedAttribute(f,m,p,h,S,new se),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const g={a:m,b:p,c:h,normal:new se,materialIndex:0};zi.getNormal(Nc,Uc,Lc,g.normal),_.face=g,_.barycoord=S}return _}class mu extends Kn{constructor(e=null,i=1,s=1,l,c,f,m,p,h=fn,_=fn,S,g){super(null,f,m,p,h,_,l,c,S,g),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nv extends Gi{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Us=new pu,fE=new at(.5,.5),Ic=new se;class Dx{constructor(e=new Qi,i=new Qi,s=new Qi,l=new Qi,c=new Qi,f=new Qi){this.planes=[e,i,s,l,c,f]}set(e,i,s,l,c,f){const m=this.planes;return m[0].copy(e),m[1].copy(i),m[2].copy(s),m[3].copy(l),m[4].copy(c),m[5].copy(f),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=ea,s=!1){const l=this.planes,c=e.elements,f=c[0],m=c[1],p=c[2],h=c[3],_=c[4],S=c[5],g=c[6],v=c[7],y=c[8],w=c[9],x=c[10],M=c[11],U=c[12],B=c[13],A=c[14],L=c[15];if(l[0].setComponents(h-f,v-_,M-y,L-U).normalize(),l[1].setComponents(h+f,v+_,M+y,L+U).normalize(),l[2].setComponents(h+m,v+S,M+w,L+B).normalize(),l[3].setComponents(h-m,v-S,M-w,L-B).normalize(),s)l[4].setComponents(p,g,x,A).normalize(),l[5].setComponents(h-p,v-g,M-x,L-A).normalize();else if(l[4].setComponents(h-p,v-g,M-x,L-A).normalize(),i===ea)l[5].setComponents(h+p,v+g,M+x,L+A).normalize();else if(i===ou)l[5].setComponents(p,g,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Us.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);const i=fE.distanceTo(e.center);return Us.radius=.7071067811865476+i,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Ic.x=l.normal.x>0?e.max.x:e.min.x,Ic.y=l.normal.y>0?e.max.y:e.min.y,Ic.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nx extends ol{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const iv=new ln,rp=new Cp,Bc=new pu,zc=new se;class dE extends ai{constructor(e=new gi,i=new Nx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,f=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Bc.copy(s.boundingSphere),Bc.applyMatrix4(l),Bc.radius+=c,e.ray.intersectsSphere(Bc)===!1)return;iv.copy(l).invert(),rp.copy(e.ray).applyMatrix4(iv);const m=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=m*m,h=s.index,S=s.attributes.position;if(h!==null){const g=Math.max(0,f.start),v=Math.min(h.count,f.start+f.count);for(let y=g,w=v;y<w;y++){const x=h.getX(y);zc.fromBufferAttribute(S,x),av(zc,x,p,l,e,i,this)}}else{const g=Math.max(0,f.start),v=Math.min(S.count,f.start+f.count);for(let y=g,w=v;y<w;y++)zc.fromBufferAttribute(S,y),av(zc,y,p,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const m=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[m]=c}}}}}function av(r,e,i,s,l,c,f){const m=rp.distanceSqToPoint(r);if(m<i){const p=new se;rp.closestPointToPoint(r,p),p.applyMatrix4(s);const h=l.ray.origin.distanceTo(p);if(h<l.near||h>l.far)return;c.push({distance:h,distanceToRay:Math.sqrt(m),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:f})}}class Ux extends Kn{constructor(e=[],i=Hs,s,l,c,f,m,p,h,_){super(e,i,s,l,c,f,m,p,h,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class al extends Kn{constructor(e,i,s=ia,l,c,f,m=fn,p=fn,h,_=Da,S=1){if(_!==Da&&_!==Is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:i,depth:S};super(g,l,c,f,m,p,_,s,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class hE extends al{constructor(e,i=ia,s=Hs,l,c,f=fn,m=fn,p,h=Da){const _={width:e,height:e,depth:1},S=[_,_,_,_,_,_];super(e,e,i,s,l,c,f,m,p,h),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Lx extends Kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ll extends gi{constructor(e=1,i=1,s=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:f};const m=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const p=[],h=[],_=[],S=[];let g=0,v=0;y("z","y","x",-1,-1,s,i,e,f,c,0),y("z","y","x",1,-1,s,i,-e,f,c,1),y("x","z","y",1,1,e,s,i,l,f,2),y("x","z","y",1,-1,e,s,-i,l,f,3),y("x","y","z",1,-1,e,i,s,l,c,4),y("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new zn(h,3)),this.setAttribute("normal",new zn(_,3)),this.setAttribute("uv",new zn(S,2));function y(w,x,M,U,B,A,L,D,P,T,I){const Y=A/P,X=L/T,$=A/2,te=L/2,G=D/2,V=P+1,F=T+1;let H=0,le=0;const ne=new se;for(let ie=0;ie<F;ie++){const N=ie*X-te;for(let Q=0;Q<V;Q++){const pe=Q*Y-$;ne[w]=pe*U,ne[x]=N*B,ne[M]=G,h.push(ne.x,ne.y,ne.z),ne[w]=0,ne[x]=0,ne[M]=D>0?1:-1,_.push(ne.x,ne.y,ne.z),S.push(Q/P),S.push(1-ie/T),H+=1}}for(let ie=0;ie<T;ie++)for(let N=0;N<P;N++){const Q=g+N+V*ie,pe=g+N+V*(ie+1),Ee=g+(N+1)+V*(ie+1),we=g+(N+1)+V*ie;p.push(Q,pe,we),p.push(pe,Ee,we),le+=6}m.addGroup(v,le,I),v+=le,g+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class gu extends gi{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,f=i/2,m=Math.floor(s),p=Math.floor(l),h=m+1,_=p+1,S=e/m,g=i/p,v=[],y=[],w=[],x=[];for(let M=0;M<_;M++){const U=M*g-f;for(let B=0;B<h;B++){const A=B*S-c;y.push(A,-U,0),w.push(0,0,1),x.push(B/m),x.push(1-M/p)}}for(let M=0;M<p;M++)for(let U=0;U<m;U++){const B=U+h*M,A=U+h*(M+1),L=U+1+h*(M+1),D=U+1+h*M;v.push(B,A,D),v.push(A,L,D)}this.setIndex(v),this.setAttribute("position",new zn(y,3)),this.setAttribute("normal",new zn(w,3)),this.setAttribute("uv",new zn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gu(e.width,e.height,e.widthSegments,e.heightSegments)}}function Gr(r){const e={};for(const i in r){e[i]={};for(const s in r[i]){const l=r[i][s];if(sv(l))l.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(sv(l[0])){const c=[];for(let f=0,m=l.length;f<m;f++)c[f]=l[f].clone();e[i][s]=c}else e[i][s]=l.slice();else e[i][s]=l}}return e}function Wn(r){const e={};for(let i=0;i<r.length;i++){const s=Gr(r[i]);for(const l in s)e[l]=s[l]}return e}function sv(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function pE(r){const e=[];for(let i=0;i<r.length;i++)e.push(r[i].clone());return e}function Ox(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}const sl={clone:Gr,merge:Wn};var mE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends ol{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mE,this.fragmentShader=gE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=pE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Ut().setHex(l.value);break;case"v2":this.uniforms[s].value=new at().fromArray(l.value);break;case"v3":this.uniforms[s].value=new se().fromArray(l.value);break;case"v4":this.uniforms[s].value=new on().fromArray(l.value);break;case"m3":this.uniforms[s].value=new pt().fromArray(l.value);break;case"m4":this.uniforms[s].value=new ln().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Px extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _E extends ol{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vE extends ol{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const rv={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(ov(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!ov(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function ov(r){try{const e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class xE{constructor(e,i,s){const l=this;let c=!1,f=0,m=0,p;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=s,this._abortController=null,this.itemStart=function(_){m++,c===!1&&l.onStart!==void 0&&l.onStart(_,f,m),c=!0},this.itemEnd=function(_){f++,l.onProgress!==void 0&&l.onProgress(_,f,m),f===m&&(c=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(_){l.onError!==void 0&&l.onError(_)},this.resolveURL=function(_){return _=_.normalize("NFC"),p?p(_):_},this.setURLModifier=function(_){return p=_,this},this.addHandler=function(_,S){return h.push(_,S),this},this.removeHandler=function(_){const S=h.indexOf(_);return S!==-1&&h.splice(S,2),this},this.getHandler=function(_){for(let S=0,g=h.length;S<g;S+=2){const v=h[S],y=h[S+1];if(v.global&&(v.lastIndex=0),v.test(_))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const SE=new xE;class Np{constructor(e){this.manager=e!==void 0?e:SE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,i){const s=this;return new Promise(function(l,c){s.load(e,l,i,c)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Np.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ra={};class ME extends Error{constructor(e,i){super(e),this.response=i}}class yE extends Np{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,i,s,l){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=rv.get(`file:${e}`);if(c!==void 0){this.manager.itemStart(e),setTimeout(()=>{i&&i(c),this.manager.itemEnd(e)},0);return}if(Ra[e]!==void 0){Ra[e].push({onLoad:i,onProgress:s,onError:l});return}Ra[e]=[],Ra[e].push({onLoad:i,onProgress:s,onError:l});const f=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),m=this.mimeType,p=this.responseType;fetch(f).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&ut("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const _=Ra[e],S=h.body.getReader(),g=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),v=g?parseInt(g):0,y=v!==0;let w=0;const x=new ReadableStream({start(M){U();function U(){S.read().then(({done:B,value:A})=>{if(B)M.close();else{w+=A.byteLength;const L=new ProgressEvent("progress",{lengthComputable:y,loaded:w,total:v});for(let D=0,P=_.length;D<P;D++){const T=_[D];T.onProgress&&T.onProgress(L)}M.enqueue(A),U()}},B=>{M.error(B)})}}});return new Response(x)}else throw new ME(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(p){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(_=>new DOMParser().parseFromString(_,m));case"json":return h.json();default:if(m==="")return h.text();{const S=/charset="?([^;"\s]*)"?/i.exec(m),g=S&&S[1]?S[1].toLowerCase():void 0,v=new TextDecoder(g);return h.arrayBuffer().then(y=>v.decode(y))}}}).then(h=>{rv.add(`file:${e}`,h);const _=Ra[e];delete Ra[e];for(let S=0,g=_.length;S<g;S++){const v=_[S];v.onLoad&&v.onLoad(h)}}).catch(h=>{const _=Ra[e];if(_===void 0)throw this.manager.itemError(e),h;delete Ra[e];for(let S=0,g=_.length;S<g;S++){const v=_[S];v.onError&&v.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Hc=new se,Gc=new Xr,ji=new se;class Fx extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=ea,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hc,Gc,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Gc,ji.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(Hc,Gc,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Gc,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ls=new se,lv=new at,cv=new at;class wi extends Fx{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=il*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return il*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,i){return this.getViewBounds(e,lv,cv),i.subVectors(cv,lv)}setViewOffset(e,i,s,l,c,f){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Jo*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,h=f.fullHeight;c+=f.offsetX*l/p,i-=f.offsetY*s/h,l*=f.width/p,s*=f.height/h}const m=this.filmOffset;m!==0&&(c+=e*m/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class Up extends Fx{constructor(e=-1,i=1,s=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,f=s+e,m=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=h*this.view.offsetX,f=c+h*this.view.width,m-=_*this.view.offsetY,p=m-_*this.view.height}this.projectionMatrix.makeOrthographic(c,f,m,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class bE extends gi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Ur=-90,Lr=1;class EE extends ai{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new wi(Ur,Lr,e,i);l.layers=this.layers,this.add(l);const c=new wi(Ur,Lr,e,i);c.layers=this.layers,this.add(c);const f=new wi(Ur,Lr,e,i);f.layers=this.layers,this.add(f);const m=new wi(Ur,Lr,e,i);m.layers=this.layers,this.add(m);const p=new wi(Ur,Lr,e,i);p.layers=this.layers,this.add(p);const h=new wi(Ur,Lr,e,i);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,f,m,p]=i;for(const h of i)this.remove(h);if(e===ea)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),m.up.set(0,1,0),m.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===ou)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),m.up.set(0,-1,0),m.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of i)this.add(h),h.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,f,m,p,h,_]=this.children,S=e.getRenderTarget(),g=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,c),e.setRenderTarget(s,1,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(s,2,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(s,3,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(s,4,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),s.texture.generateMipmaps=w,e.setRenderTarget(s,5,l),x&&e.autoClear===!1&&e.clearDepth(),e.render(i,_),e.setRenderTarget(S,g,v),e.xr.enabled=y,s.texture.needsPMREMUpdate=!0}}class TE extends wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class AE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=RE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function RE(){this._document.hidden===!1&&this.reset()}const Ip=class Ip{constructor(e,i,s,l){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,s,l)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let s=0;s<4;s++)this.elements[s]=e[s+i];return this}set(e,i,s,l){const c=this.elements;return c[0]=e,c[2]=i,c[1]=s,c[3]=l,this}};Ip.prototype.isMatrix2=!0;let uv=Ip;function fv(r,e,i,s){const l=wE(s);switch(i){case Mx:return r*e;case bx:return r*e/l.components*l.byteLength;case yp:return r*e/l.components*l.byteLength;case Gs:return r*e*2/l.components*l.byteLength;case bp:return r*e*2/l.components*l.byteLength;case yx:return r*e*3/l.components*l.byteLength;case Yn:return r*e*4/l.components*l.byteLength;case Ep:return r*e*4/l.components*l.byteLength;case Qc:case Jc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case $c:case eu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Nh:case Lh:return Math.max(r,16)*Math.max(e,8)/4;case Dh:case Uh:return Math.max(r,8)*Math.max(e,8)/2;case Oh:case Ph:case Ih:case Bh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Fh:case iu:case zh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case kh:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Wh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case qh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Kh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case jh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Qh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Jh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case $h:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ep:case tp:case np:return Math.ceil(r/4)*Math.ceil(e/4)*16;case ip:case ap:return Math.ceil(r/4)*Math.ceil(e/4)*8;case au:case sp:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function wE(r){switch(r){case Ci:case _x:return{byteLength:1,components:1};case tl:case vx:case Hn:return{byteLength:2,components:1};case Sp:case Mp:return{byteLength:2,components:4};case ia:case xp:case ni:return{byteLength:4,components:1};case xx:case Sx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fp}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fp);function Ix(){let r=null,e=!1,i=null,s=null;function l(c,f){s=r.requestAnimationFrame(l),i(c,f)}return{start:function(){e!==!0&&i!==null&&r!==null&&(s=r.requestAnimationFrame(l),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function CE(r){const e=new WeakMap;function i(m,p){const h=m.array,_=m.usage,S=h.byteLength,g=r.createBuffer();r.bindBuffer(p,g),r.bufferData(p,h,_),m.onUploadCallback();let v;if(h instanceof Float32Array)v=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=r.HALF_FLOAT;else if(h instanceof Uint16Array)m.isFloat16BufferAttribute?v=r.HALF_FLOAT:v=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=r.SHORT;else if(h instanceof Uint32Array)v=r.UNSIGNED_INT;else if(h instanceof Int32Array)v=r.INT;else if(h instanceof Int8Array)v=r.BYTE;else if(h instanceof Uint8Array)v=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:m.version,size:S}}function s(m,p,h){const _=p.array,S=p.updateRanges;if(r.bindBuffer(h,m),S.length===0)r.bufferSubData(h,0,_);else{S.sort((v,y)=>v.start-y.start);let g=0;for(let v=1;v<S.length;v++){const y=S[g],w=S[v];w.start<=y.start+y.count+1?y.count=Math.max(y.count,w.start+w.count-y.start):(++g,S[g]=w)}S.length=g+1;for(let v=0,y=S.length;v<y;v++){const w=S[v];r.bufferSubData(h,w.start*_.BYTES_PER_ELEMENT,_,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(m){return m.isInterleavedBufferAttribute&&(m=m.data),e.get(m)}function c(m){m.isInterleavedBufferAttribute&&(m=m.data);const p=e.get(m);p&&(r.deleteBuffer(p.buffer),e.delete(m))}function f(m,p){if(m.isInterleavedBufferAttribute&&(m=m.data),m.isGLBufferAttribute){const _=e.get(m);(!_||_.version<m.version)&&e.set(m,{buffer:m.buffer,type:m.type,bytesPerElement:m.elementSize,version:m.version});return}const h=e.get(m);if(h===void 0)e.set(m,i(m,p));else if(h.version<m.version){if(h.size!==m.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,m,p),h.version=m.version}}return{get:l,remove:c,update:f}}var DE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NE=`#ifdef USE_ALPHAHASH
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
#endif`,UE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,LE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,PE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,FE=`#ifdef USE_AOMAP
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
#endif`,IE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,BE=`#ifdef USE_BATCHING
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
#endif`,zE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,HE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,GE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,VE=`#ifdef USE_IRIDESCENCE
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
#endif`,XE=`#ifdef USE_BUMPMAP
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
#endif`,WE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,YE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,KE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ZE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,QE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,JE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$E=`#define PI 3.141592653589793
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
} // validated`,eT=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,tT=`vec3 transformedNormal = objectNormal;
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
#endif`,nT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,aT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rT="gl_FragColor = linearToOutputTexel( gl_FragColor );",oT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lT=`#ifdef USE_ENVMAP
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
#endif`,cT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,uT=`#ifdef USE_ENVMAP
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
#endif`,fT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dT=`#ifdef USE_ENVMAP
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
#endif`,hT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_T=`#ifdef USE_GRADIENTMAP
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
}`,vT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ST=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,MT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ET=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,TT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,wT=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,CT=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,DT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,NT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,UT=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,LT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,OT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,IT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,BT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,HT=`#if defined( USE_POINTS_UV )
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
#endif`,GT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,WT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qT=`#ifdef USE_MORPHTARGETS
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
#endif`,YT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ZT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$T=`#ifdef USE_NORMALMAP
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
#endif`,e1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m1=`float getShadowMask() {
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
}`,g1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,S1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const D1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N1=`uniform sampler2D t2D;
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`#include <common>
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
}`,I1=`#if DEPTH_PACKING == 3200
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
}`,B1=`#define DISTANCE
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
}`,z1=`#define DISTANCE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`uniform float scale;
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
}`,V1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,q1=`#define LAMBERT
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
}`,Y1=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,K1=`#define MATCAP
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
}`,j1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,Q1=`#define NORMAL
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
}`,J1=`#define PHONG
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
}`,$1=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,eA=`#define STANDARD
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
}`,tA=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,nA=`#define TOON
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
}`,iA=`#define TOON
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
}`,aA=`uniform float size;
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
}`,sA=`uniform vec3 diffuse;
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
}`,rA=`#include <common>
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
}`,oA=`uniform vec3 color;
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
}`,lA=`uniform float rotation;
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
}`,cA=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:DE,alphahash_pars_fragment:NE,alphamap_fragment:UE,alphamap_pars_fragment:LE,alphatest_fragment:OE,alphatest_pars_fragment:PE,aomap_fragment:FE,aomap_pars_fragment:IE,batching_pars_vertex:BE,batching_vertex:zE,begin_vertex:HE,beginnormal_vertex:GE,bsdfs:kE,iridescence_fragment:VE,bumpmap_pars_fragment:XE,clipping_planes_fragment:WE,clipping_planes_pars_fragment:qE,clipping_planes_pars_vertex:YE,clipping_planes_vertex:KE,color_fragment:jE,color_pars_fragment:ZE,color_pars_vertex:QE,color_vertex:JE,common:$E,cube_uv_reflection_fragment:eT,defaultnormal_vertex:tT,displacementmap_pars_vertex:nT,displacementmap_vertex:iT,emissivemap_fragment:aT,emissivemap_pars_fragment:sT,colorspace_fragment:rT,colorspace_pars_fragment:oT,envmap_fragment:lT,envmap_common_pars_fragment:cT,envmap_pars_fragment:uT,envmap_pars_vertex:fT,envmap_physical_pars_fragment:yT,envmap_vertex:dT,fog_vertex:hT,fog_pars_vertex:pT,fog_fragment:mT,fog_pars_fragment:gT,gradientmap_pars_fragment:_T,lightmap_pars_fragment:vT,lights_lambert_fragment:xT,lights_lambert_pars_fragment:ST,lights_pars_begin:MT,lights_toon_fragment:bT,lights_toon_pars_fragment:ET,lights_phong_fragment:TT,lights_phong_pars_fragment:AT,lights_physical_fragment:RT,lights_physical_pars_fragment:wT,lights_fragment_begin:CT,lights_fragment_maps:DT,lights_fragment_end:NT,lightprobes_pars_fragment:UT,logdepthbuf_fragment:LT,logdepthbuf_pars_fragment:OT,logdepthbuf_pars_vertex:PT,logdepthbuf_vertex:FT,map_fragment:IT,map_pars_fragment:BT,map_particle_fragment:zT,map_particle_pars_fragment:HT,metalnessmap_fragment:GT,metalnessmap_pars_fragment:kT,morphinstance_vertex:VT,morphcolor_vertex:XT,morphnormal_vertex:WT,morphtarget_pars_vertex:qT,morphtarget_vertex:YT,normal_fragment_begin:KT,normal_fragment_maps:jT,normal_pars_fragment:ZT,normal_pars_vertex:QT,normal_vertex:JT,normalmap_pars_fragment:$T,clearcoat_normal_fragment_begin:e1,clearcoat_normal_fragment_maps:t1,clearcoat_pars_fragment:n1,iridescence_pars_fragment:i1,opaque_fragment:a1,packing:s1,premultiplied_alpha_fragment:r1,project_vertex:o1,dithering_fragment:l1,dithering_pars_fragment:c1,roughnessmap_fragment:u1,roughnessmap_pars_fragment:f1,shadowmap_pars_fragment:d1,shadowmap_pars_vertex:h1,shadowmap_vertex:p1,shadowmask_pars_fragment:m1,skinbase_vertex:g1,skinning_pars_vertex:_1,skinning_vertex:v1,skinnormal_vertex:x1,specularmap_fragment:S1,specularmap_pars_fragment:M1,tonemapping_fragment:y1,tonemapping_pars_fragment:b1,transmission_fragment:E1,transmission_pars_fragment:T1,uv_pars_fragment:A1,uv_pars_vertex:R1,uv_vertex:w1,worldpos_vertex:C1,background_vert:D1,background_frag:N1,backgroundCube_vert:U1,backgroundCube_frag:L1,cube_vert:O1,cube_frag:P1,depth_vert:F1,depth_frag:I1,distance_vert:B1,distance_frag:z1,equirect_vert:H1,equirect_frag:G1,linedashed_vert:k1,linedashed_frag:V1,meshbasic_vert:X1,meshbasic_frag:W1,meshlambert_vert:q1,meshlambert_frag:Y1,meshmatcap_vert:K1,meshmatcap_frag:j1,meshnormal_vert:Z1,meshnormal_frag:Q1,meshphong_vert:J1,meshphong_frag:$1,meshphysical_vert:eA,meshphysical_frag:tA,meshtoon_vert:nA,meshtoon_frag:iA,points_vert:aA,points_frag:sA,shadow_vert:rA,shadow_frag:oA,sprite_vert:lA,sprite_frag:cA},Ge={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new se},probesMax:{value:new se},probesResolution:{value:new se}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Ji={basic:{uniforms:Wn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Wn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Wn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Wn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Wn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Ut(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Wn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Wn([Ge.points,Ge.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Wn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Wn([Ge.common,Ge.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Wn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Wn([Ge.sprite,Ge.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:Wn([Ge.common,Ge.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:Wn([Ge.lights,Ge.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Ji.physical={uniforms:Wn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};const kc={r:0,b:0,g:0},uA=new ln,Bx=new pt;Bx.set(-1,0,0,0,1,0,0,0,1);function fA(r,e,i,s,l,c){const f=new Ut(0);let m=l===!0?0:1,p,h,_=null,S=0,g=null;function v(U){let B=U.isScene===!0?U.background:null;if(B&&B.isTexture){const A=U.backgroundBlurriness>0;B=e.get(B,A)}return B}function y(U){let B=!1;const A=v(U);A===null?x(f,m):A&&A.isColor&&(x(A,1),B=!0);const L=r.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,c):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(r.autoClear||B)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function w(U,B){const A=v(B);A&&(A.isCubeTexture||A.mapping===hu)?(h===void 0&&(h=new ki(new ll(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Gr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=A,h.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(uA.makeRotationFromEuler(B.backgroundRotation)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Bx),h.material.toneMapped=Nt.getTransfer(A.colorSpace)!==Vt,(_!==A||S!==A.version||g!==r.toneMapping)&&(h.material.needsUpdate=!0,_=A,S=A.version,g=r.toneMapping),h.layers.enableAll(),U.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(p===void 0&&(p=new ki(new gu(2,2),new An({name:"BackgroundMaterial",uniforms:Gr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=A,p.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,p.material.toneMapped=Nt.getTransfer(A.colorSpace)!==Vt,A.matrixAutoUpdate===!0&&A.updateMatrix(),p.material.uniforms.uvTransform.value.copy(A.matrix),(_!==A||S!==A.version||g!==r.toneMapping)&&(p.material.needsUpdate=!0,_=A,S=A.version,g=r.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null))}function x(U,B){U.getRGB(kc,Ox(r)),i.buffers.color.setClear(kc.r,kc.g,kc.b,B,c)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return f},setClearColor:function(U,B=1){f.set(U),m=B,x(f,m)},getClearAlpha:function(){return m},setClearAlpha:function(U){m=U,x(f,m)},render:y,addToRenderList:w,dispose:M}}function dA(r,e){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=g(null);let c=l,f=!1;function m(X,$,te,G,V){let F=!1;const H=S(X,G,te,$);c!==H&&(c=H,h(c.object)),F=v(X,G,te,V),F&&y(X,G,te,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(F||f)&&(f=!1,A(X,$,te,G),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function p(){return r.createVertexArray()}function h(X){return r.bindVertexArray(X)}function _(X){return r.deleteVertexArray(X)}function S(X,$,te,G){const V=G.wireframe===!0;let F=s[$.id];F===void 0&&(F={},s[$.id]=F);const H=X.isInstancedMesh===!0?X.id:0;let le=F[H];le===void 0&&(le={},F[H]=le);let ne=le[te.id];ne===void 0&&(ne={},le[te.id]=ne);let ie=ne[V];return ie===void 0&&(ie=g(p()),ne[V]=ie),ie}function g(X){const $=[],te=[],G=[];for(let V=0;V<i;V++)$[V]=0,te[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:te,attributeDivisors:G,object:X,attributes:{},index:null}}function v(X,$,te,G){const V=c.attributes,F=$.attributes;let H=0;const le=te.getAttributes();for(const ne in le)if(le[ne].location>=0){const N=V[ne];let Q=F[ne];if(Q===void 0&&(ne==="instanceMatrix"&&X.instanceMatrix&&(Q=X.instanceMatrix),ne==="instanceColor"&&X.instanceColor&&(Q=X.instanceColor)),N===void 0||N.attribute!==Q||Q&&N.data!==Q.data)return!0;H++}return c.attributesNum!==H||c.index!==G}function y(X,$,te,G){const V={},F=$.attributes;let H=0;const le=te.getAttributes();for(const ne in le)if(le[ne].location>=0){let N=F[ne];N===void 0&&(ne==="instanceMatrix"&&X.instanceMatrix&&(N=X.instanceMatrix),ne==="instanceColor"&&X.instanceColor&&(N=X.instanceColor));const Q={};Q.attribute=N,N&&N.data&&(Q.data=N.data),V[ne]=Q,H++}c.attributes=V,c.attributesNum=H,c.index=G}function w(){const X=c.newAttributes;for(let $=0,te=X.length;$<te;$++)X[$]=0}function x(X){M(X,0)}function M(X,$){const te=c.newAttributes,G=c.enabledAttributes,V=c.attributeDivisors;te[X]=1,G[X]===0&&(r.enableVertexAttribArray(X),G[X]=1),V[X]!==$&&(r.vertexAttribDivisor(X,$),V[X]=$)}function U(){const X=c.newAttributes,$=c.enabledAttributes;for(let te=0,G=$.length;te<G;te++)$[te]!==X[te]&&(r.disableVertexAttribArray(te),$[te]=0)}function B(X,$,te,G,V,F,H){H===!0?r.vertexAttribIPointer(X,$,te,V,F):r.vertexAttribPointer(X,$,te,G,V,F)}function A(X,$,te,G){w();const V=G.attributes,F=te.getAttributes(),H=$.defaultAttributeValues;for(const le in F){const ne=F[le];if(ne.location>=0){let ie=V[le];if(ie===void 0&&(le==="instanceMatrix"&&X.instanceMatrix&&(ie=X.instanceMatrix),le==="instanceColor"&&X.instanceColor&&(ie=X.instanceColor)),ie!==void 0){const N=ie.normalized,Q=ie.itemSize,pe=e.get(ie);if(pe===void 0)continue;const Ee=pe.buffer,we=pe.type,Pe=pe.bytesPerElement,ae=we===r.INT||we===r.UNSIGNED_INT||ie.gpuType===xp;if(ie.isInterleavedBufferAttribute){const ve=ie.data,Ce=ve.stride,et=ie.offset;if(ve.isInstancedInterleavedBuffer){for(let Se=0;Se<ne.locationSize;Se++)M(ne.location+Se,ve.meshPerAttribute);X.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Se=0;Se<ne.locationSize;Se++)x(ne.location+Se);r.bindBuffer(r.ARRAY_BUFFER,Ee);for(let Se=0;Se<ne.locationSize;Se++)B(ne.location+Se,Q/ne.locationSize,we,N,Ce*Pe,(et+Q/ne.locationSize*Se)*Pe,ae)}else{if(ie.isInstancedBufferAttribute){for(let ve=0;ve<ne.locationSize;ve++)M(ne.location+ve,ie.meshPerAttribute);X.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ve=0;ve<ne.locationSize;ve++)x(ne.location+ve);r.bindBuffer(r.ARRAY_BUFFER,Ee);for(let ve=0;ve<ne.locationSize;ve++)B(ne.location+ve,Q/ne.locationSize,we,N,Q*Pe,Q/ne.locationSize*ve*Pe,ae)}}else if(H!==void 0){const N=H[le];if(N!==void 0)switch(N.length){case 2:r.vertexAttrib2fv(ne.location,N);break;case 3:r.vertexAttrib3fv(ne.location,N);break;case 4:r.vertexAttrib4fv(ne.location,N);break;default:r.vertexAttrib1fv(ne.location,N)}}}}U()}function L(){I();for(const X in s){const $=s[X];for(const te in $){const G=$[te];for(const V in G){const F=G[V];for(const H in F)_(F[H].object),delete F[H];delete G[V]}}delete s[X]}}function D(X){if(s[X.id]===void 0)return;const $=s[X.id];for(const te in $){const G=$[te];for(const V in G){const F=G[V];for(const H in F)_(F[H].object),delete F[H];delete G[V]}}delete s[X.id]}function P(X){for(const $ in s){const te=s[$];for(const G in te){const V=te[G];if(V[X.id]===void 0)continue;const F=V[X.id];for(const H in F)_(F[H].object),delete F[H];delete V[X.id]}}}function T(X){for(const $ in s){const te=s[$],G=X.isInstancedMesh===!0?X.id:0,V=te[G];if(V!==void 0){for(const F in V){const H=V[F];for(const le in H)_(H[le].object),delete H[le];delete V[F]}delete te[G],Object.keys(te).length===0&&delete s[$]}}}function I(){Y(),f=!0,c!==l&&(c=l,h(c.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:m,reset:I,resetDefaultState:Y,dispose:L,releaseStatesOfGeometry:D,releaseStatesOfObject:T,releaseStatesOfProgram:P,initAttributes:w,enableAttribute:x,disableUnusedAttributes:U}}function hA(r,e,i){let s;function l(p){s=p}function c(p,h){r.drawArrays(s,p,h),i.update(h,s,1)}function f(p,h,_){_!==0&&(r.drawArraysInstanced(s,p,h,_),i.update(h,s,_))}function m(p,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,h,0,_);let g=0;for(let v=0;v<_;v++)g+=h[v];i.update(g,s,1)}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=m}function pA(r,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=r.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(P){return!(P!==Yn&&s.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function m(P){const T=P===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ci&&P!==ni&&!T&&s.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function p(P){if(P==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp";const _=p(h);_!==h&&(ut("WebGLRenderer:",h,"not supported, using",_,"instead."),h=_);const S=i.logarithmicDepthBuffer===!0,g=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&g===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const v=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=r.getParameter(r.MAX_TEXTURE_SIZE),x=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),M=r.getParameter(r.MAX_VERTEX_ATTRIBS),U=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),B=r.getParameter(r.MAX_VARYING_VECTORS),A=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),L=r.getParameter(r.MAX_SAMPLES),D=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:m,precision:h,logarithmicDepthBuffer:S,reversedDepthBuffer:g,maxTextures:v,maxVertexTextures:y,maxTextureSize:w,maxCubemapSize:x,maxAttributes:M,maxVertexUniforms:U,maxVaryings:B,maxFragmentUniforms:A,maxSamples:L,samples:D}}function mA(r){const e=this;let i=null,s=0,l=!1,c=!1;const f=new Qi,m=new pt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(S,g){const v=S.length!==0||g||s!==0||l;return l=g,s=S.length,v},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(S,g){i=_(S,g,0)},this.setState=function(S,g,v){const y=S.clippingPlanes,w=S.clipIntersection,x=S.clipShadows,M=r.get(S);if(!l||y===null||y.length===0||c&&!x)c?_(null):h();else{const U=c?0:s,B=U*4;let A=M.clippingState||null;p.value=A,A=_(y,g,B,v);for(let L=0;L!==B;++L)A[L]=i[L];M.clippingState=A,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=U}};function h(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(S,g,v,y){const w=S!==null?S.length:0;let x=null;if(w!==0){if(x=p.value,y!==!0||x===null){const M=v+w*4,U=g.matrixWorldInverse;m.getNormalMatrix(U),(x===null||x.length<M)&&(x=new Float32Array(M));for(let B=0,A=v;B!==w;++B,A+=4)f.copy(S[B]).applyMatrix4(U,m),f.normal.toArray(x,A),x[A+3]=f.constant}p.value=x,p.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}const Ir=4,gA=6,_A=20,vA=256,qo=new Up,dv=new Ut;let ih=null,ah=0,sh=0,rh=!1;const xA=new se,Ls=new se;class hv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,s=.1,l=100,c={}){const{size:f=256,position:m=xA}=c;ih=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,l,p,m),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ih,ah,sh),this._renderer.xr.enabled=rh,e.scissorTest=!1,Or(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Hs||e.mapping===Hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ih=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Hn,format:Yn,colorSpace:su,depthBuffer:!1},l=pv(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pv(e,i,s);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=SA(c)),this._blurMaterial=yA(c,e,i),this._ggxMaterial=MA(c,e,i)}return l}_compileMaterial(e){const i=new ki(new gi,e);this._renderer.compile(i,qo)}_sceneToCubeUV(e,i,s,l,c){const p=new wi(90,1,i,s),h=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],S=this._renderer,g=S.autoClear,v=S.toneMapping;S.getClearColor(dv),S.toneMapping=na,S.autoClear=!1,S.state.buffers.depth.getReversed()&&(S.setRenderTarget(l),S.clearDepth(),S.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ki(new ll,new Dp({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1})));const w=this._backgroundBox,x=w.material;let M=!1;const U=e.background;U?U.isColor&&(x.color.copy(U),e.background=null,M=!0):(x.color.copy(dv),M=!0);for(let B=0;B<6;B++){const A=B%3;A===0?(p.up.set(0,h[B],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+_[B],c.y,c.z)):A===1?(p.up.set(0,0,h[B]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+_[B],c.z)):(p.up.set(0,h[B],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+_[B]));const L=this._cubeSize;Or(l,A*L,B>2?L:0,L,L),S.setRenderTarget(l),M&&S.render(w,p),S.render(e,p)}S.toneMapping=v,S.autoClear=g,e.background=U}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Hs||e.mapping===Hr;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=gv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mv());const c=l?this._cubemapMaterial:this._equirectMaterial,f=this._lodMeshes[0];f.material=c;const m=c.uniforms;m.envMap.value=e;const p=this._cubeSize;Or(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(f,qo)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(e,c-1,c);i.autoClear=s}_applyGGXFilter(e,i,s){const l=this._renderer,c=this._pingPongRenderTarget,f=this._ggxMaterial,m=this._lodMeshes[s];m.material=f;const p=f.uniforms,h=s/(this._lodMeshes.length-1),_=i/(this._lodMeshes.length-1),S=Math.sqrt(h*h-_*_),g=h*1.25,v=S*g,{_lodMax:y}=this,w=this._sizeLods[s],x=3*w*(s>y-Ir?s-y+Ir:0),M=4*(this._cubeSize-w);p.envMap.value=e.texture,p.roughness.value=v,p.mipInt.value=y-i,Or(c,x,M,3*w,2*w),l.setRenderTarget(c),l.render(m,qo),p.envMap.value=c.texture,p.roughness.value=0,p.mipInt.value=y-s,Or(e,x,M,3*w,2*w),l.setRenderTarget(e),l.render(m,qo)}_blur(e,i,s,l){const c=this._pingPongRenderTarget,f=Math.min(l,Math.PI)/Math.SQRT2;this._blurPass(e,c,i,s,f),this._blurPass(c,e,s,s,f)}_blurPass(e,i,s,l,c){const f=this._renderer,m=this._blurMaterial,p=this._lodMeshes[l];p.material=m;const h=m.uniforms;h.envMap.value=e.texture,h.sigma.value=c,h.mipInt.value=this._lodMax-s;const _=this._sizeLods[l],S=3*_*(l>this._lodMax-Ir?l-this._lodMax+Ir:0),g=4*(this._cubeSize-_);Or(i,S,g,3*_,2*_),f.setRenderTarget(i),f.render(p,qo)}}function SA(r){const e=[],i=[];let s=r;const l=r-Ir+1+gA;for(let c=0;c<l;c++){const f=Math.pow(2,s);e.push(f);const m=1/(f-2),p=-m,h=1+m,_=[p,p,h,p,h,h,p,p,h,h,p,h],S=6,g=6,v=3,y=new Float32Array(v*g*S),w=new Float32Array(v*g*S);for(let M=0;M<S;M++){const U=M%3*2/3-1,B=M>2?0:-1,A=[U,B,0,U+2/3,B,0,U+2/3,B+1,0,U,B,0,U+2/3,B+1,0,U,B+1,0];y.set(A,v*g*M);for(let L=0;L<g;L++){const D=_[L*2]*2-1,P=_[L*2+1]*2-1;M===0?Ls.set(1,P,D):M===1?Ls.set(-D,1,-P):M===2?Ls.set(-D,P,1):M===3?Ls.set(-1,P,-D):M===4?Ls.set(-D,-1,P):Ls.set(D,P,-1),Ls.toArray(w,(M*g+L)*v)}}const x=new gi;x.setAttribute("position",new Gi(y,v)),x.setAttribute("outputDirection",new Gi(w,v)),i.push(new ki(x,null)),s>Ir&&s--}return{lodMeshes:i,sizeLods:e}}function pv(r,e,i){const s=new Ln(r,e,i);return s.texture.mapping=hu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Or(r,e,i,s,l){r.viewport.set(e,i,s,l),r.scissor.set(e,i,s,l)}function MA(r,e,i){return new An({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vA,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_u(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ta,depthTest:!1,depthWrite:!1})}function yA(r,e,i){return new An({name:"SphericalGaussianBlur",defines:{SAMPLES:_A,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:_u(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ta,depthTest:!1,depthWrite:!1})}function mv(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ta,depthTest:!1,depthWrite:!1})}function gv(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ta,depthTest:!1,depthWrite:!1})}function _u(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class zx extends Ln{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Ux(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ll(5,5,5),c=new An({name:"CubemapFromEquirect",uniforms:Gr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ii,blending:ta});c.uniforms.tEquirect.value=i;const f=new ki(l,c),m=i.minFilter;return i.minFilter===Fs&&(i.minFilter=Un),new EE(1,10,this).update(e,f),i.minFilter=m,f.geometry.dispose(),f.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(i,s,l);e.setRenderTarget(c)}}function bA(r){let e=new WeakMap,i=new WeakMap,s=null;function l(g,v=!1){return g==null?null:v?f(g):c(g)}function c(g){if(g&&g.isTexture){const v=g.mapping;if(v===Ld||v===Od)if(e.has(g)){const y=e.get(g).texture;return m(y,g.mapping)}else{const y=g.image;if(y&&y.height>0){const w=new zx(y.height);return w.fromEquirectangularTexture(r,g),e.set(g,w),g.addEventListener("dispose",h),m(w.texture,g.mapping)}else return null}}return g}function f(g){if(g&&g.isTexture){const v=g.mapping,y=v===Ld||v===Od,w=v===Hs||v===Hr;if(y||w){let x=i.get(g);const M=x!==void 0?x.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==M)return s===null&&(s=new hv(r)),x=y?s.fromEquirectangular(g,x):s.fromCubemap(g,x),x.texture.pmremVersion=g.pmremVersion,i.set(g,x),x.texture;if(x!==void 0)return x.texture;{const U=g.image;return y&&U&&U.height>0||w&&U&&p(U)?(s===null&&(s=new hv(r)),x=y?s.fromEquirectangular(g):s.fromCubemap(g),x.texture.pmremVersion=g.pmremVersion,i.set(g,x),g.addEventListener("dispose",_),x.texture):null}}}return g}function m(g,v){return v===Ld?g.mapping=Hs:v===Od&&(g.mapping=Hr),g}function p(g){let v=0;const y=6;for(let w=0;w<y;w++)g[w]!==void 0&&v++;return v===y}function h(g){const v=g.target;v.removeEventListener("dispose",h);const y=e.get(v);y!==void 0&&(e.delete(v),y.dispose())}function _(g){const v=g.target;v.removeEventListener("dispose",_);const y=i.get(v);y!==void 0&&(i.delete(v),y.dispose())}function S(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:S}}function EA(r){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=r.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Br("WebGLRenderer: "+s+" extension not supported."),l}}}function TA(r,e,i,s){const l={},c=new WeakMap;function f(S){const g=S.target;g.index!==null&&e.remove(g.index);for(const y in g.attributes)e.remove(g.attributes[y]);g.removeEventListener("dispose",f),delete l[g.id];const v=c.get(g);v&&(e.remove(v),c.delete(g)),s.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function m(S,g){return l[g.id]===!0||(g.addEventListener("dispose",f),l[g.id]=!0,i.memory.geometries++),g}function p(S){const g=S.attributes;for(const v in g)e.update(g[v],r.ARRAY_BUFFER)}function h(S){const g=[],v=S.index,y=S.attributes.position;let w=0;if(y===void 0)return;if(v!==null){const U=v.array;w=v.version;for(let B=0,A=U.length;B<A;B+=3){const L=U[B+0],D=U[B+1],P=U[B+2];g.push(L,D,D,P,P,L)}}else{const U=y.array;w=y.version;for(let B=0,A=U.length/3-1;B<A;B+=3){const L=B+0,D=B+1,P=B+2;g.push(L,D,D,P,P,L)}}const x=new(y.count>=65535?Cx:wx)(g,1);x.version=w;const M=c.get(S);M&&e.remove(M),c.set(S,x)}function _(S){const g=c.get(S);if(g){const v=S.index;v!==null&&g.version<v.version&&h(S)}else h(S);return c.get(S)}return{get:m,update:p,getWireframeAttribute:_}}function AA(r,e,i){let s;function l(S){s=S}let c,f;function m(S){c=S.type,f=S.bytesPerElement}function p(S,g){r.drawElements(s,g,c,S*f),i.update(g,s,1)}function h(S,g,v){v!==0&&(r.drawElementsInstanced(s,g,c,S*f,v),i.update(g,s,v))}function _(S,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,g,0,c,S,0,v);let w=0;for(let x=0;x<v;x++)w+=g[x];i.update(w,s,1)}this.setMode=l,this.setIndex=m,this.render=p,this.renderInstances=h,this.renderMultiDraw=_}function RA(r){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,f,m){switch(i.calls++,f){case r.TRIANGLES:i.triangles+=m*(c/3);break;case r.LINES:i.lines+=m*(c/2);break;case r.LINE_STRIP:i.lines+=m*(c-1);break;case r.LINE_LOOP:i.lines+=m*c;break;case r.POINTS:i.points+=m*c;break;default:zt("WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function wA(r,e,i){const s=new WeakMap,l=new on;function c(f,m,p){const h=f.morphTargetInfluences,_=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,S=_!==void 0?_.length:0;let g=s.get(m);if(g===void 0||g.count!==S){let Y=function(){T.dispose(),s.delete(m),m.removeEventListener("dispose",Y)};var v=Y;g!==void 0&&g.texture.dispose();const y=m.morphAttributes.position!==void 0,w=m.morphAttributes.normal!==void 0,x=m.morphAttributes.color!==void 0,M=m.morphAttributes.position||[],U=m.morphAttributes.normal||[],B=m.morphAttributes.color||[];let A=0;y===!0&&(A=1),w===!0&&(A=2),x===!0&&(A=3);let L=m.attributes.position.count*A,D=1;L>e.maxTextureSize&&(D=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const P=new Float32Array(L*D*4*S),T=new Tx(P,L,D,S);T.type=ni,T.needsUpdate=!0;const I=A*4;for(let X=0;X<S;X++){const $=M[X],te=U[X],G=B[X],V=L*D*4*X;for(let F=0;F<$.count;F++){const H=F*I;y===!0&&(l.fromBufferAttribute($,F),P[V+H+0]=l.x,P[V+H+1]=l.y,P[V+H+2]=l.z,P[V+H+3]=0),w===!0&&(l.fromBufferAttribute(te,F),P[V+H+4]=l.x,P[V+H+5]=l.y,P[V+H+6]=l.z,P[V+H+7]=0),x===!0&&(l.fromBufferAttribute(G,F),P[V+H+8]=l.x,P[V+H+9]=l.y,P[V+H+10]=l.z,P[V+H+11]=G.itemSize===4?l.w:1)}}g={count:S,texture:T,size:new at(L,D)},s.set(m,g),m.addEventListener("dispose",Y)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",f.morphTexture,i);else{let y=0;for(let x=0;x<h.length;x++)y+=h[x];const w=m.morphTargetsRelative?1:1-y;p.getUniforms().setValue(r,"morphTargetBaseInfluence",w),p.getUniforms().setValue(r,"morphTargetInfluences",h)}p.getUniforms().setValue(r,"morphTargetsTexture",g.texture,i),p.getUniforms().setValue(r,"morphTargetsTextureSize",g.size)}return{update:c}}function CA(r,e,i,s,l){let c=new WeakMap;function f(h){const _=l.render.frame,S=h.geometry,g=e.get(h,S);if(c.get(g)!==_&&(e.update(g),c.set(g,_)),h.isInstancedMesh&&(h.hasEventListener("dispose",p)===!1&&h.addEventListener("dispose",p),c.get(h)!==_&&(i.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,r.ARRAY_BUFFER),c.set(h,_))),h.isSkinnedMesh){const v=h.skeleton;c.get(v)!==_&&(v.update(),c.set(v,_))}return g}function m(){c=new WeakMap}function p(h){const _=h.target;_.removeEventListener("dispose",p),s.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:f,dispose:m}}const DA={[dp]:"LINEAR_TONE_MAPPING",[hp]:"REINHARD_TONE_MAPPING",[pp]:"CINEON_TONE_MAPPING",[mp]:"ACES_FILMIC_TONE_MAPPING",[_p]:"AGX_TONE_MAPPING",[vp]:"NEUTRAL_TONE_MAPPING",[gp]:"CUSTOM_TONE_MAPPING"};function NA(r,e,i,s,l,c){const f=new Ln(e,i,{type:r,depthBuffer:l,stencilBuffer:c,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let m=null,p=null;const h=new gi;h.setAttribute("position",new zn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zn([0,2,0,0,2,0],2));const _=new Px({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),S=new ki(h,_),g=new Up(-1,1,1,-1,0,1);let v=null,y=null,w=!1,x,M=null,U=[],B=!1;this.setSize=function(A,L){f.setSize(A,L),m!==null&&m.setSize(A,L),p!==null&&p.setSize(A,L);for(let D=0;D<U.length;D++){const P=U[D];P.setSize&&P.setSize(A,L)}},this.setEffects=function(A){U=A,B=U.length>0&&U[0].isRenderPass===!0;const L=f.width,D=f.height;U.length>0&&m===null&&(m=new Ln(L,D,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),p=new Ln(L,D,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));for(let P=0;P<U.length;P++){const T=U[P];T.setSize&&T.setSize(L,D)}},this.begin=function(A,L){if(w||A.toneMapping===na&&U.length===0)return!1;if(M=L,L!==null){const D=L.width,P=L.height;(f.width!==D||f.height!==P)&&this.setSize(D,P)}return B===!1&&A.setRenderTarget(f),x=A.toneMapping,A.toneMapping=na,!0},this.hasRenderPass=function(){return B},this.end=function(A,L){A.toneMapping=x,w=!0;let D=f,P=m;for(let T=0;T<U.length;T++){const I=U[T];I.enabled!==!1&&(I.render(A,P,D,L),I.needsSwap!==!1&&(D=P,P=P===m?p:m))}if(v!==A.outputColorSpace||y!==A.toneMapping){v=A.outputColorSpace,y=A.toneMapping,_.defines={},Nt.getTransfer(v)===Vt&&(_.defines.SRGB_TRANSFER="");const T=DA[y];T&&(_.defines[T]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=D.texture,A.setRenderTarget(M),A.render(S,g),M=null,w=!1},this.isCompositing=function(){return w},this.dispose=function(){f.dispose(),m!==null&&m.dispose(),p!==null&&p.dispose(),h.dispose(),_.dispose()}}const Hx=new Kn,op=new al(1,1),Gx=new Tx,kx=new Xb,Vx=new Ux,_v=[],vv=[],xv=new Float32Array(16),Sv=new Float32Array(9),Mv=new Float32Array(4);function qr(r,e,i){const s=r[0];if(s<=0||s>0)return r;const l=e*i;let c=_v[l];if(c===void 0&&(c=new Float32Array(l),_v[l]=c),e!==0){s.toArray(c,0);for(let f=1,m=0;f!==e;++f)m+=i,r[f].toArray(c,m)}return c}function yn(r,e){if(r.length!==e.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==e[i])return!1;return!0}function bn(r,e){for(let i=0,s=e.length;i<s;i++)r[i]=e[i]}function vu(r,e){let i=vv[e];i===void 0&&(i=new Int32Array(e),vv[e]=i);for(let s=0;s!==e;++s)i[s]=r.allocateTextureUnit();return i}function UA(r,e){const i=this.cache;i[0]!==e&&(r.uniform1f(this.addr,e),i[0]=e)}function LA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;r.uniform2fv(this.addr,e),bn(i,e)}}function OA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(yn(i,e))return;r.uniform3fv(this.addr,e),bn(i,e)}}function PA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;r.uniform4fv(this.addr,e),bn(i,e)}}function FA(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(yn(i,e))return;r.uniformMatrix2fv(this.addr,!1,e),bn(i,e)}else{if(yn(i,s))return;Mv.set(s),r.uniformMatrix2fv(this.addr,!1,Mv),bn(i,s)}}function IA(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(yn(i,e))return;r.uniformMatrix3fv(this.addr,!1,e),bn(i,e)}else{if(yn(i,s))return;Sv.set(s),r.uniformMatrix3fv(this.addr,!1,Sv),bn(i,s)}}function BA(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(yn(i,e))return;r.uniformMatrix4fv(this.addr,!1,e),bn(i,e)}else{if(yn(i,s))return;xv.set(s),r.uniformMatrix4fv(this.addr,!1,xv),bn(i,s)}}function zA(r,e){const i=this.cache;i[0]!==e&&(r.uniform1i(this.addr,e),i[0]=e)}function HA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;r.uniform2iv(this.addr,e),bn(i,e)}}function GA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(yn(i,e))return;r.uniform3iv(this.addr,e),bn(i,e)}}function kA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;r.uniform4iv(this.addr,e),bn(i,e)}}function VA(r,e){const i=this.cache;i[0]!==e&&(r.uniform1ui(this.addr,e),i[0]=e)}function XA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;r.uniform2uiv(this.addr,e),bn(i,e)}}function WA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(yn(i,e))return;r.uniform3uiv(this.addr,e),bn(i,e)}}function qA(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;r.uniform4uiv(this.addr,e),bn(i,e)}}function YA(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(op.compareFunction=i.isReversedDepthBuffer()?Ap:Tp,c=op):c=Hx,i.setTexture2D(e||c,l)}function KA(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||kx,l)}function jA(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Vx,l)}function ZA(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Gx,l)}function QA(r){switch(r){case 5126:return UA;case 35664:return LA;case 35665:return OA;case 35666:return PA;case 35674:return FA;case 35675:return IA;case 35676:return BA;case 5124:case 35670:return zA;case 35667:case 35671:return HA;case 35668:case 35672:return GA;case 35669:case 35673:return kA;case 5125:return VA;case 36294:return XA;case 36295:return WA;case 36296:return qA;case 35678:case 36198:case 36298:case 36306:case 35682:return YA;case 35679:case 36299:case 36307:return KA;case 35680:case 36300:case 36308:case 36293:return jA;case 36289:case 36303:case 36311:case 36292:return ZA}}function JA(r,e){r.uniform1fv(this.addr,e)}function $A(r,e){const i=qr(e,this.size,2);r.uniform2fv(this.addr,i)}function eR(r,e){const i=qr(e,this.size,3);r.uniform3fv(this.addr,i)}function tR(r,e){const i=qr(e,this.size,4);r.uniform4fv(this.addr,i)}function nR(r,e){const i=qr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function iR(r,e){const i=qr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function aR(r,e){const i=qr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function sR(r,e){r.uniform1iv(this.addr,e)}function rR(r,e){r.uniform2iv(this.addr,e)}function oR(r,e){r.uniform3iv(this.addr,e)}function lR(r,e){r.uniform4iv(this.addr,e)}function cR(r,e){r.uniform1uiv(this.addr,e)}function uR(r,e){r.uniform2uiv(this.addr,e)}function fR(r,e){r.uniform3uiv(this.addr,e)}function dR(r,e){r.uniform4uiv(this.addr,e)}function hR(r,e,i){const s=this.cache,l=e.length,c=vu(i,l);yn(s,c)||(r.uniform1iv(this.addr,c),bn(s,c));let f;this.type===r.SAMPLER_2D_SHADOW?f=op:f=Hx;for(let m=0;m!==l;++m)i.setTexture2D(e[m]||f,c[m])}function pR(r,e,i){const s=this.cache,l=e.length,c=vu(i,l);yn(s,c)||(r.uniform1iv(this.addr,c),bn(s,c));for(let f=0;f!==l;++f)i.setTexture3D(e[f]||kx,c[f])}function mR(r,e,i){const s=this.cache,l=e.length,c=vu(i,l);yn(s,c)||(r.uniform1iv(this.addr,c),bn(s,c));for(let f=0;f!==l;++f)i.setTextureCube(e[f]||Vx,c[f])}function gR(r,e,i){const s=this.cache,l=e.length,c=vu(i,l);yn(s,c)||(r.uniform1iv(this.addr,c),bn(s,c));for(let f=0;f!==l;++f)i.setTexture2DArray(e[f]||Gx,c[f])}function _R(r){switch(r){case 5126:return JA;case 35664:return $A;case 35665:return eR;case 35666:return tR;case 35674:return nR;case 35675:return iR;case 35676:return aR;case 5124:case 35670:return sR;case 35667:case 35671:return rR;case 35668:case 35672:return oR;case 35669:case 35673:return lR;case 5125:return cR;case 36294:return uR;case 36295:return fR;case 36296:return dR;case 35678:case 36198:case 36298:case 36306:case 35682:return hR;case 35679:case 36299:case 36307:return pR;case 35680:case 36300:case 36308:case 36293:return mR;case 36289:case 36303:case 36311:case 36292:return gR}}class vR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=QA(i.type)}}class xR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=_R(i.type)}}class SR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const m=l[c];m.setValue(e,i[m.id],s)}}}const oh=/(\w+)(\])?(\[|\.)?/g;function yv(r,e){r.seq.push(e),r.map[e.id]=e}function MR(r,e,i){const s=r.name,l=s.length;for(oh.lastIndex=0;;){const c=oh.exec(s),f=oh.lastIndex;let m=c[1];const p=c[2]==="]",h=c[3];if(p&&(m=m|0),h===void 0||h==="["&&f+2===l){yv(i,h===void 0?new vR(m,r,e):new xR(m,r,e));break}else{let S=i.map[m];S===void 0&&(S=new SR(m),yv(i,S)),i=S}}}class tu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let f=0;f<s;++f){const m=e.getActiveUniform(i,f),p=e.getUniformLocation(i,m.name);MR(m,p,this)}const l=[],c=[];for(const f of this.seq)f.type===e.SAMPLER_2D_SHADOW||f.type===e.SAMPLER_CUBE_SHADOW||f.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(f):c.push(f);l.length>0&&(this.seq=l.concat(c))}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,f=i.length;c!==f;++c){const m=i[c],p=s[m.id];p.needsUpdate!==!1&&m.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const f=e[l];f.id in i&&s.push(f)}return s}}function bv(r,e,i){const s=r.createShader(e);return r.shaderSource(s,i),r.compileShader(s),s}const yR=37297;let bR=0;function ER(r,e){const i=r.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let f=l;f<c;f++){const m=f+1;s.push(`${m===e?">":" "} ${m}: ${i[f]}`)}return s.join(`
`)}const Ev=new pt;function TR(r){Nt._getMatrix(Ev,Nt.workingColorSpace,r);const e=`mat3( ${Ev.elements.map(i=>i.toFixed(4))} )`;switch(Nt.getTransfer(r)){case ru:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Tv(r,e,i){const s=r.getShaderParameter(e,r.COMPILE_STATUS),c=(r.getShaderInfoLog(e)||"").trim();if(s&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const m=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+ER(r.getShaderSource(e),m)}else return c}function AR(r,e){const i=TR(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const RR={[dp]:"Linear",[hp]:"Reinhard",[pp]:"Cineon",[mp]:"ACESFilmic",[_p]:"AgX",[vp]:"Neutral",[gp]:"Custom"};function wR(r,e){const i=RR[e];return i===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Vc=new se;function CR(){Nt.getLuminanceCoefficients(Vc);const r=Vc.x.toFixed(4),e=Vc.y.toFixed(4),i=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DR(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function NR(r){const e=[];for(const i in r){const s=r[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function UR(r,e){const i={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(e,l),f=c.name;let m=1;c.type===r.FLOAT_MAT2&&(m=2),c.type===r.FLOAT_MAT3&&(m=3),c.type===r.FLOAT_MAT4&&(m=4),i[f]={type:c.type,location:r.getAttribLocation(e,f),locationSize:m}}return i}function Zo(r){return r!==""}function Av(r,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rv(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const LR=/^[ \t]*#include +<([\w\d./]+)>/gm;function lp(r){return r.replace(LR,PR)}const OR=new Map;function PR(r,e){let i=St[e];if(i===void 0){const s=OR.get(e);if(s!==void 0)i=St[s],ut('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return lp(i)}const FR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wv(r){return r.replace(FR,IR)}function IR(r,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Cv(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const BR={[Zc]:"SHADOWMAP_TYPE_PCF",[Ko]:"SHADOWMAP_TYPE_VSM"};function zR(r){return BR[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const HR={[Hs]:"ENVMAP_TYPE_CUBE",[Hr]:"ENVMAP_TYPE_CUBE",[hu]:"ENVMAP_TYPE_CUBE_UV"};function GR(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":HR[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const kR={[Hr]:"ENVMAP_MODE_REFRACTION"};function VR(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":kR[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const XR={[mx]:"ENVMAP_BLENDING_MULTIPLY",[rb]:"ENVMAP_BLENDING_MIX",[ob]:"ENVMAP_BLENDING_ADD"};function WR(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":XR[r.combine]||"ENVMAP_BLENDING_NONE"}function qR(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function YR(r,e,i,s){const l=r.getContext(),c=i.defines;let f=i.vertexShader,m=i.fragmentShader;const p=zR(i),h=GR(i),_=VR(i),S=WR(i),g=qR(i),v=DR(i),y=NR(c),w=l.createProgram();let x,M,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(Zo).join(`
`),x.length>0&&(x+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(Zo).join(`
`),M.length>0&&(M+=`
`)):(x=[Cv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),M=[Cv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+_:"",i.envMap?"#define "+S:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==na?"#define TONE_MAPPING":"",i.toneMapping!==na?St.tonemapping_pars_fragment:"",i.toneMapping!==na?wR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,AR("linearToOutputTexel",i.outputColorSpace),CR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Zo).join(`
`)),f=lp(f),f=Av(f,i),f=Rv(f,i),m=lp(m),m=Av(m,i),m=Rv(m,i),f=wv(f),m=wv(m),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,x=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,M=["#define varying in",i.glslVersion===I_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===I_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const B=U+x+f,A=U+M+m,L=bv(l,l.VERTEX_SHADER,B),D=bv(l,l.FRAGMENT_SHADER,A);l.attachShader(w,L),l.attachShader(w,D),i.index0AttributeName!==void 0?l.bindAttribLocation(w,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function P(X){if(r.debug.checkShaderErrors){const $=l.getProgramInfoLog(w)||"",te=l.getShaderInfoLog(L)||"",G=l.getShaderInfoLog(D)||"",V=$.trim(),F=te.trim(),H=G.trim();let le=!0,ne=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(le=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,w,L,D);else{const ie=Tv(l,L,"vertex"),N=Tv(l,D,"fragment");zt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+V+`
`+ie+`
`+N)}else V!==""?ut("WebGLProgram: Program Info Log:",V):(F===""||H==="")&&(ne=!1);ne&&(X.diagnostics={runnable:le,programLog:V,vertexShader:{log:F,prefix:x},fragmentShader:{log:H,prefix:M}})}l.deleteShader(L),l.deleteShader(D),T=new tu(l,w),I=UR(l,w)}let T;this.getUniforms=function(){return T===void 0&&P(this),T};let I;this.getAttributes=function(){return I===void 0&&P(this),I};let Y=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=l.getProgramParameter(w,yR)),Y},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=bR++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=L,this.fragmentShader=D,this}let KR=0;class jR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new ZR(e),i.set(e,s)),s}}class ZR{constructor(e){this.id=KR++,this.code=e,this.usedTimes=0}}function QR(r){return r===Gs||r===iu||r===au}function JR(r,e,i,s,l,c){const f=new Ax,m=new jR,p=new Set,h=[],_=new Map,S=s.logarithmicDepthBuffer;let g=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(T){return p.add(T),T===0?"uv":`uv${T}`}function w(T,I,Y,X,$,te){const G=X.fog,V=$.geometry,F=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?X.environment:null,H=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,le=e.get(T.envMap||F,H),ne=le&&le.mapping===hu?le.image.height:null,ie=v[T.type];T.precision!==null&&(g=s.getMaxPrecision(T.precision),g!==T.precision&&ut("WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead."));const N=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Q=N!==void 0?N.length:0;let pe=0;V.morphAttributes.position!==void 0&&(pe=1),V.morphAttributes.normal!==void 0&&(pe=2),V.morphAttributes.color!==void 0&&(pe=3);let Ee,we,Pe,ae;if(ie){const kt=Ji[ie];Ee=kt.vertexShader,we=kt.fragmentShader}else{Ee=T.vertexShader,we=T.fragmentShader;const kt=m.getVertexShaderStage(T),Lt=m.getFragmentShaderStage(T);m.update(T,kt,Lt),Pe=kt.id,ae=Lt.id}const ve=r.getRenderTarget(),Ce=r.state.buffers.depth.getReversed(),et=$.isInstancedMesh===!0,Se=$.isBatchedMesh===!0,qe=!!T.map,Mt=!!T.matcap,tt=!!le,rt=!!T.aoMap,bt=!!T.lightMap,lt=!!T.bumpMap&&T.wireframe===!1,ot=!!T.normalMap,Pt=!!T.displacementMap,Zt=!!T.emissiveMap,Be=!!T.metalnessMap,ft=!!T.roughnessMap,W=T.anisotropy>0,Et=T.clearcoat>0,wt=T.dispersion>0,z=T.retroreflectivity>0,E=T.iridescence>0,J=T.sheen>0,ce=T.transmission>0,me=W&&!!T.anisotropyMap,Re=Et&&!!T.clearcoatMap,Ue=Et&&!!T.clearcoatNormalMap,ge=Et&&!!T.clearcoatRoughnessMap,Z=E&&!!T.iridescenceMap,ye=E&&!!T.iridescenceThicknessMap,Oe=J&&!!T.sheenColorMap,Le=J&&!!T.sheenRoughnessMap,Ne=!!T.specularMap,je=!!T.specularColorMap,nt=!!T.specularIntensityMap,ct=ce&&!!T.transmissionMap,j=ce&&!!T.thicknessMap,De=!!T.gradientMap,xe=!!T.alphaMap,Fe=T.alphaTest>0,ze=!!T.alphaHash,Ae=!!T.extensions;let Je=na;T.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Je=r.toneMapping);const Ke={shaderID:ie,shaderType:T.type,shaderName:T.name,vertexShader:Ee,fragmentShader:we,defines:T.defines,customVertexShaderID:Pe,customFragmentShaderID:ae,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:Se,batchingColor:Se&&$._colorsTexture!==null,instancing:et,instancingColor:et&&$.instanceColor!==null,instancingMorph:et&&$.morphTexture!==null,outputColorSpace:ve===null?r.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:qe,matcap:Mt,envMap:tt,envMapMode:tt&&le.mapping,envMapCubeUVHeight:ne,aoMap:rt,lightMap:bt,bumpMap:lt,normalMap:ot,displacementMap:Pt,emissiveMap:Zt,normalMapObjectSpace:ot&&T.normalMapType===ub,normalMapTangentSpace:ot&&T.normalMapType===F_,packedNormalMap:ot&&T.normalMapType===F_&&QR(T.normalMap.format),metalnessMap:Be,roughnessMap:ft,anisotropy:W,anisotropyMap:me,clearcoat:Et,clearcoatMap:Re,clearcoatNormalMap:Ue,clearcoatRoughnessMap:ge,dispersion:wt,retroreflection:z,iridescence:E,iridescenceMap:Z,iridescenceThicknessMap:ye,sheen:J,sheenColorMap:Oe,sheenRoughnessMap:Le,specularMap:Ne,specularColorMap:je,specularIntensityMap:nt,transmission:ce,transmissionMap:ct,thicknessMap:j,gradientMap:De,opaque:T.transparent===!1&&T.blending===Qo&&T.alphaToCoverage===!1,alphaMap:xe,alphaTest:Fe,alphaHash:ze,combine:T.combine,mapUv:qe&&y(T.map.channel),aoMapUv:rt&&y(T.aoMap.channel),lightMapUv:bt&&y(T.lightMap.channel),bumpMapUv:lt&&y(T.bumpMap.channel),normalMapUv:ot&&y(T.normalMap.channel),displacementMapUv:Pt&&y(T.displacementMap.channel),emissiveMapUv:Zt&&y(T.emissiveMap.channel),metalnessMapUv:Be&&y(T.metalnessMap.channel),roughnessMapUv:ft&&y(T.roughnessMap.channel),anisotropyMapUv:me&&y(T.anisotropyMap.channel),clearcoatMapUv:Re&&y(T.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&y(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&y(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&y(T.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&y(T.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&y(T.sheenColorMap.channel),sheenRoughnessMapUv:Le&&y(T.sheenRoughnessMap.channel),specularMapUv:Ne&&y(T.specularMap.channel),specularColorMapUv:je&&y(T.specularColorMap.channel),specularIntensityMapUv:nt&&y(T.specularIntensityMap.channel),transmissionMapUv:ct&&y(T.transmissionMap.channel),thicknessMapUv:j&&y(T.thicknessMap.channel),alphaMapUv:xe&&y(T.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ot||W),vertexNormals:!!V.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!V.attributes.uv&&(qe||xe),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||V.attributes.normal===void 0&&ot===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:Ce,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:pe,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:te.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:T.dithering,shadowMapEnabled:r.shadowMap.enabled&&Y.length>0,shadowMapType:r.shadowMap.type,toneMapping:Je,decodeVideoTexture:qe&&T.map.isVideoTexture===!0&&Nt.getTransfer(T.map.colorSpace)===Vt,decodeVideoTextureEmissive:Zt&&T.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(T.emissiveMap.colorSpace)===Vt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===$i,flipSided:T.side===ii,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ae&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&T.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ke.vertexUv1s=p.has(1),Ke.vertexUv2s=p.has(2),Ke.vertexUv3s=p.has(3),p.clear(),Ke}function x(T){const I=[];if(T.shaderID?I.push(T.shaderID):(I.push(T.customVertexShaderID),I.push(T.customFragmentShaderID)),T.defines!==void 0)for(const Y in T.defines)I.push(Y),I.push(T.defines[Y]);return T.isRawShaderMaterial===!1&&(M(I,T),U(I,T),I.push(r.outputColorSpace)),I.push(T.customProgramCacheKey),I.join()}function M(T,I){T.push(I.precision),T.push(I.outputColorSpace),T.push(I.envMapMode),T.push(I.envMapCubeUVHeight),T.push(I.mapUv),T.push(I.alphaMapUv),T.push(I.lightMapUv),T.push(I.aoMapUv),T.push(I.bumpMapUv),T.push(I.normalMapUv),T.push(I.displacementMapUv),T.push(I.emissiveMapUv),T.push(I.metalnessMapUv),T.push(I.roughnessMapUv),T.push(I.anisotropyMapUv),T.push(I.clearcoatMapUv),T.push(I.clearcoatNormalMapUv),T.push(I.clearcoatRoughnessMapUv),T.push(I.iridescenceMapUv),T.push(I.iridescenceThicknessMapUv),T.push(I.sheenColorMapUv),T.push(I.sheenRoughnessMapUv),T.push(I.specularMapUv),T.push(I.specularColorMapUv),T.push(I.specularIntensityMapUv),T.push(I.transmissionMapUv),T.push(I.thicknessMapUv),T.push(I.combine),T.push(I.fogExp2),T.push(I.sizeAttenuation),T.push(I.morphTargetsCount),T.push(I.morphAttributeCount),T.push(I.numSunLights),T.push(I.numDirLights),T.push(I.numPointLights),T.push(I.numSpotLights),T.push(I.numSpotLightMaps),T.push(I.numHemiLights),T.push(I.numRectAreaLights),T.push(I.numSunLightShadows),T.push(I.numDirLightShadows),T.push(I.numPointLightShadows),T.push(I.numSpotLightShadows),T.push(I.numSpotLightShadowsWithMaps),T.push(I.numLightProbes),T.push(I.shadowMapType),T.push(I.toneMapping),T.push(I.numClippingPlanes),T.push(I.numClipIntersection),T.push(I.depthPacking)}function U(T,I){f.disableAll(),I.instancing&&f.enable(0),I.instancingColor&&f.enable(1),I.instancingMorph&&f.enable(2),I.matcap&&f.enable(3),I.envMap&&f.enable(4),I.normalMapObjectSpace&&f.enable(5),I.normalMapTangentSpace&&f.enable(6),I.clearcoat&&f.enable(7),I.iridescence&&f.enable(8),I.alphaTest&&f.enable(9),I.vertexColors&&f.enable(10),I.vertexAlphas&&f.enable(11),I.vertexUv1s&&f.enable(12),I.vertexUv2s&&f.enable(13),I.vertexUv3s&&f.enable(14),I.vertexTangents&&f.enable(15),I.anisotropy&&f.enable(16),I.alphaHash&&f.enable(17),I.batching&&f.enable(18),I.dispersion&&f.enable(19),I.retroreflection&&f.enable(24),I.batchingColor&&f.enable(20),I.gradientMap&&f.enable(21),I.packedNormalMap&&f.enable(22),I.vertexNormals&&f.enable(23),T.push(f.mask),f.disableAll(),I.fog&&f.enable(0),I.useFog&&f.enable(1),I.flatShading&&f.enable(2),I.logarithmicDepthBuffer&&f.enable(3),I.reversedDepthBuffer&&f.enable(4),I.skinning&&f.enable(5),I.morphTargets&&f.enable(6),I.morphNormals&&f.enable(7),I.morphColors&&f.enable(8),I.premultipliedAlpha&&f.enable(9),I.shadowMapEnabled&&f.enable(10),I.doubleSided&&f.enable(11),I.flipSided&&f.enable(12),I.useDepthPacking&&f.enable(13),I.dithering&&f.enable(14),I.transmission&&f.enable(15),I.sheen&&f.enable(16),I.opaque&&f.enable(17),I.pointsUvs&&f.enable(18),I.decodeVideoTexture&&f.enable(19),I.decodeVideoTextureEmissive&&f.enable(20),I.alphaToCoverage&&f.enable(21),I.numLightProbeGrids>0&&f.enable(22),I.hasPositionAttribute&&f.enable(23),T.push(f.mask)}function B(T){const I=v[T.type];let Y;if(I){const X=Ji[I];Y=sl.clone(X.uniforms)}else Y=T.uniforms;return Y}function A(T,I){let Y=_.get(I);return Y!==void 0?++Y.usedTimes:(Y=new YR(r,I,T,l),h.push(Y),_.set(I,Y)),Y}function L(T){if(--T.usedTimes===0){const I=h.indexOf(T);h[I]=h[h.length-1],h.pop(),_.delete(T.cacheKey),T.destroy()}}function D(T){m.remove(T)}function P(){m.dispose()}return{getParameters:w,getProgramCacheKey:x,getUniforms:B,acquireProgram:A,releaseProgram:L,releaseShaderCache:D,programs:h,dispose:P}}function $R(){let r=new WeakMap;function e(f){return r.has(f)}function i(f){let m=r.get(f);return m===void 0&&(m={},r.set(f,m)),m}function s(f){r.delete(f)}function l(f,m,p){r.get(f)[m]=p}function c(){r=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function e2(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Dv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Nv(){const r=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function f(g){let v=0;return g.isInstancedMesh&&(v+=2),g.isSkinnedMesh&&(v+=1),v}function m(g,v,y,w,x,M){let U=r[e];return U===void 0?(U={id:g.id,object:g,geometry:v,material:y,materialVariant:f(g),groupOrder:w,renderOrder:g.renderOrder,z:x,group:M},r[e]=U):(U.id=g.id,U.object=g,U.geometry=v,U.material=y,U.materialVariant=f(g),U.groupOrder=w,U.renderOrder=g.renderOrder,U.z=x,U.group=M),e++,U}function p(g,v,y,w,x,M,U){U.reversedDepth===!0&&(x=-x);const B=m(g,v,y,w,x,M);y.transmission>0?s.push(B):y.transparent===!0?l.push(B):i.push(B)}function h(g,v,y,w,x,M){const U=m(g,v,y,w,x,M);y.transmission>0?s.unshift(U):y.transparent===!0?l.unshift(U):i.unshift(U)}function _(g,v){i.length>1&&i.sort(g||e2),s.length>1&&s.sort(v||Dv),l.length>1&&l.sort(v||Dv)}function S(){for(let g=e,v=r.length;g<v;g++){const y=r[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:p,unshift:h,finish:S,sort:_}}function t2(){let r=new WeakMap;function e(s,l){const c=r.get(s);let f;return c===void 0?(f=new Nv,r.set(s,[f])):l>=c.length?(f=new Nv,c.push(f)):f=c[l],f}function i(){r=new WeakMap}return{get:e,dispose:i}}function n2(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new se,color:new Ut};break;case"SpotLight":i={position:new se,direction:new se,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new se,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":i={direction:new se,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":i={color:new Ut,position:new se,halfWidth:new se,halfHeight:new se};break}return r[e.id]=i,i}}}function i2(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=i,i}}}let a2=0;function s2(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function r2(r){const e=new n2,i=i2(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new se);const l=new se,c=new ln,f=new ln;function m(h){let _=0,S=0,g=0;for(let $=0;$<9;$++)s.probe[$].set(0,0,0);let v=0,y=0,w=0,x=0,M=0,U=0,B=0,A=0,L=0,D=0,P=0,T=0,I=0,Y=0;h.sort(s2);for(let $=0,te=h.length;$<te;$++){const G=h[$],V=G.color,F=G.intensity,H=G.distance;let le=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Gs?le=G.shadow.map.texture:le=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)_+=V.r*F,S+=V.g*F,g+=V.b*F;else if(G.isLightProbe){for(let ne=0;ne<9;ne++)s.probe[ne].addScaledVector(G.sh.coefficients[ne],F);Y++}else if(G.isSunLight){const ne=e.get(G);if(ne.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ie=G.shadow,N=i.get(G);N.shadowIntensity=ie.intensity,N.shadowBias=ie.bias,N.shadowNormalBias=ie.normalBias,N.shadowRadius=ie.radius,N.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),s.sunShadow[y]=N,s.sunShadowMap[y]=le;const Q=ie.getViewportCount();for(let pe=0;pe<Q;pe++)s.sunShadowMatrix[w+pe]=ie.getMatrix(pe),s.sunShadowCascade[w+pe]=ie._cascadeData[pe];w+=Q,y++}s.sun[v]=ne,v++}else if(G.isDirectionalLight){const ne=e.get(G);if(ne.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ie=G.shadow,N=i.get(G);N.shadowIntensity=ie.intensity,N.shadowBias=ie.bias,N.shadowNormalBias=ie.normalBias,N.shadowRadius=ie.radius,N.shadowMapSize=ie.mapSize,s.directionalShadow[x]=N,s.directionalShadowMap[x]=le,s.directionalShadowMatrix[x]=G.shadow.matrix,L++}s.directional[x]=ne,x++}else if(G.isSpotLight){const ne=e.get(G);ne.position.setFromMatrixPosition(G.matrixWorld),ne.color.copy(V).multiplyScalar(F),ne.distance=H,ne.coneCos=Math.cos(G.angle),ne.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ne.decay=G.decay,s.spot[U]=ne;const ie=G.shadow;if(G.map&&(s.spotLightMap[T]=G.map,T++,ie.updateMatrices(G),G.castShadow&&I++),s.spotLightMatrix[U]=ie.matrix,G.castShadow){const N=i.get(G);N.shadowIntensity=ie.intensity,N.shadowBias=ie.bias,N.shadowNormalBias=ie.normalBias,N.shadowRadius=ie.radius,N.shadowMapSize=ie.mapSize,s.spotShadow[U]=N,s.spotShadowMap[U]=le,P++}U++}else if(G.isRectAreaLight){const ne=e.get(G);ne.color.copy(V).multiplyScalar(F),ne.halfWidth.set(G.width*.5,0,0),ne.halfHeight.set(0,G.height*.5,0),s.rectArea[B]=ne,B++}else if(G.isPointLight){const ne=e.get(G);if(ne.color.copy(G.color).multiplyScalar(G.intensity),ne.distance=G.distance,ne.decay=G.decay,G.castShadow){const ie=G.shadow,N=i.get(G);N.shadowIntensity=ie.intensity,N.shadowBias=ie.bias,N.shadowNormalBias=ie.normalBias,N.shadowRadius=ie.radius,N.shadowMapSize=ie.mapSize,N.shadowCameraNear=ie.camera.near,N.shadowCameraFar=ie.camera.far,s.pointShadow[M]=N,s.pointShadowMap[M]=le,s.pointShadowMatrix[M]=G.shadow.matrix,D++}s.point[M]=ne,M++}else if(G.isHemisphereLight){const ne=e.get(G);ne.skyColor.copy(G.color).multiplyScalar(F),ne.groundColor.copy(G.groundColor).multiplyScalar(F),s.hemi[A]=ne,A++}}B>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ge.LTC_FLOAT_1,s.rectAreaLTC2=Ge.LTC_FLOAT_2):(s.rectAreaLTC1=Ge.LTC_HALF_1,s.rectAreaLTC2=Ge.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=S,s.ambient[2]=g;const X=s.hash;(X.sunLength!==v||X.directionalLength!==x||X.pointLength!==M||X.spotLength!==U||X.rectAreaLength!==B||X.hemiLength!==A||X.numSunShadows!==y||X.numDirectionalShadows!==L||X.numPointShadows!==D||X.numSpotShadows!==P||X.numSpotMaps!==T||X.numLightProbes!==Y)&&(s.sun.length=v,s.directional.length=x,s.spot.length=U,s.rectArea.length=B,s.point.length=M,s.hemi.length=A,s.sunShadow.length=y,s.sunShadowMap.length=y,s.sunShadowMatrix.length=w,s.sunShadowCascade.length=w,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.directionalShadowMatrix.length=L,s.pointShadow.length=D,s.pointShadowMap.length=D,s.pointShadowMatrix.length=D,s.spotShadow.length=P,s.spotShadowMap.length=P,s.spotLightMatrix.length=P+T-I,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=Y,X.sunLength=v,X.directionalLength=x,X.pointLength=M,X.spotLength=U,X.rectAreaLength=B,X.hemiLength=A,X.numSunShadows=y,X.numDirectionalShadows=L,X.numPointShadows=D,X.numSpotShadows=P,X.numSpotMaps=T,X.numLightProbes=Y,s.version=a2++)}function p(h,_){let S=0,g=0,v=0,y=0,w=0,x=0;const M=_.matrixWorldInverse;for(let U=0,B=h.length;U<B;U++){const A=h[U];if(A.isSunLight){const L=s.sun[S];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(M),S++}else if(A.isDirectionalLight){const L=s.directional[g];L.direction.setFromMatrixPosition(A.matrixWorld),l.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(M),g++}else if(A.isSpotLight){const L=s.spot[y];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(M),L.direction.setFromMatrixPosition(A.matrixWorld),l.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(M),y++}else if(A.isRectAreaLight){const L=s.rectArea[w];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(M),f.identity(),c.copy(A.matrixWorld),c.premultiply(M),f.extractRotation(c),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),L.halfWidth.applyMatrix4(f),L.halfHeight.applyMatrix4(f),w++}else if(A.isPointLight){const L=s.point[v];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(M),v++}else if(A.isHemisphereLight){const L=s.hemi[x];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(M),x++}}}return{setup:m,setupView:p,state:s}}function Uv(r){const e=new r2(r),i=[],s=[],l=[];function c(g){S.camera=g,i.length=0,s.length=0,l.length=0}function f(g){i.push(g)}function m(g){s.push(g)}function p(g){l.push(g)}function h(){e.setup(i)}function _(g){e.setupView(i,g)}const S={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:S,setupLights:h,setupLightsView:_,pushLight:f,pushShadow:m,pushLightProbeGrid:p}}function o2(r){let e=new WeakMap;function i(l,c=0){const f=e.get(l);let m;return f===void 0?(m=new Uv(r),e.set(l,[m])):c>=f.length?(m=new Uv(r),f.push(m)):m=f[c],m}function s(){e=new WeakMap}return{get:i,dispose:s}}const l2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c2=`uniform sampler2D shadow_pass;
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
}`,u2=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],f2=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],Lv=new ln,Yo=new se,lh=new se;function d2(r,e,i){let s=new Dx;const l=new at,c=new at,f=new on,m=new _E,p=new vE,h={},_=i.maxTextureSize,S={[zs]:ii,[ii]:zs,[$i]:$i},g=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:l2,fragmentShader:c2}),v=g.clone();v.defines.HORIZONTAL_PASS=1;const y=new gi;y.setAttribute("position",new Gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new ki(y,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zc;let M=this.type;this.render=function(D,P,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||D.length===0)return;this.type===Gy&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zc);const I=r.getRenderTarget(),Y=r.getActiveCubeFace(),X=r.getActiveMipmapLevel(),$=r.state;$.setBlending(ta),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const te=M!==this.type;te&&P.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=D.length;G<V;G++){const F=D[G],H=F.shadow;if(H===void 0){ut("WebGLShadowMap:",F,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;l.copy(H.mapSize);const le=H.getFrameExtents();l.multiply(le),c.copy(H.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/le.x),l.x=c.x*le.x,H.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/le.y),l.y=c.y*le.y,H.mapSize.y=c.y));const ne=r.state.buffers.depth.getReversed();if(H.camera._reversedDepth=ne,H.map===null||te===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ko){if(F.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ln(l.x,l.y,{format:Gs,type:Hn,minFilter:Un,magFilter:Un,generateMipmaps:!1}),H.map.texture.name=F.name+".shadowMap",H.map.depthTexture=new al(l.x,l.y,ni),H.map.depthTexture.name=F.name+".shadowMapDepth",H.map.depthTexture.format=Da,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn}else F.isPointLight?(H.map=new zx(l.x),H.map.depthTexture=new hE(l.x,ia)):(H.map=new Ln(l.x,l.y),H.map.depthTexture=new al(l.x,l.y,ia)),H.map.depthTexture.name=F.name+".shadowMap",H.map.depthTexture.format=Da,this.type===Zc?(H.map.depthTexture.compareFunction=ne?Ap:Tp,H.map.depthTexture.minFilter=Un,H.map.depthTexture.magFilter=Un):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==l.x||H.map.height!==l.y)&&H.map.setSize(l.x,l.y);const ie=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();F.isPointLight!==!0&&H.updateMatrices(F,T);for(let N=0;N<ie;N++){const Q=H.getCamera(N);if(F.isPointLight){const pe=H.camera,Ee=H.matrix,we=F.distance||pe.far;we!==pe.far&&(pe.far=we,pe.updateProjectionMatrix()),Yo.setFromMatrixPosition(F.matrixWorld),pe.position.copy(Yo),lh.copy(pe.position),lh.add(u2[N]),pe.up.copy(f2[N]),pe.lookAt(lh),pe.updateMatrixWorld(),Ee.makeTranslation(-Yo.x,-Yo.y,-Yo.z),Lv.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Lv,pe.coordinateSystem,pe.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)r.setRenderTarget(H.map,N),r.clear();else{N===0&&(r.setRenderTarget(H.map),r.clear());const pe=H.getViewport(N);f.set(c.x*pe.x,c.y*pe.y,c.x*pe.z,c.y*pe.w),$.viewport(f)}s=H.getFrustum(N),A(P,T,Q,F,this.type)}H.isPointLightShadow!==!0&&this.type===Ko&&U(H,T),H.needsUpdate=!1}M=this.type,x.needsUpdate=!1,r.setRenderTarget(I,Y,X)};function U(D,P){const T=e.update(w);g.defines.VSM_SAMPLES!==D.blurSamples&&(g.defines.VSM_SAMPLES=D.blurSamples,v.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,v.needsUpdate=!0),D.mapPass===null?D.mapPass=new Ln(l.x,l.y,{format:Gs,type:Hn}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),g.uniforms.shadow_pass.value=D.map.depthTexture,g.uniforms.resolution.value.set(D.map.width,D.map.height),g.uniforms.radius.value=D.radius,r.setRenderTarget(D.mapPass),r.clear(),r.renderBufferDirect(P,null,T,g,w,null),v.uniforms.shadow_pass.value=D.mapPass.texture,v.uniforms.resolution.value.set(D.map.width,D.map.height),v.uniforms.radius.value=D.radius,r.setRenderTarget(D.map),r.clear(),r.renderBufferDirect(P,null,T,v,w,null)}function B(D,P,T,I){let Y=null;const X=T.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(X!==void 0)Y=X;else if(Y=T.isPointLight===!0?p:m,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const $=Y.uuid,te=P.uuid;let G=h[$];G===void 0&&(G={},h[$]=G);let V=G[te];V===void 0&&(V=Y.clone(),G[te]=V,P.addEventListener("dispose",L)),Y=V}if(Y.visible=P.visible,Y.wireframe=P.wireframe,I===Ko?Y.side=P.shadowSide!==null?P.shadowSide:P.side:Y.side=P.shadowSide!==null?P.shadowSide:S[P.side],Y.alphaMap=P.alphaMap,Y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,Y.map=P.map,Y.clipShadows=P.clipShadows,Y.clippingPlanes=P.clippingPlanes,Y.clipIntersection=P.clipIntersection,Y.displacementMap=P.displacementMap,Y.displacementScale=P.displacementScale,Y.displacementBias=P.displacementBias,Y.wireframeLinewidth=P.wireframeLinewidth,Y.linewidth=P.linewidth,T.isPointLight===!0&&Y.isMeshDistanceMaterial===!0){const $=r.properties.get(Y);$.light=T}return Y}function A(D,P,T,I,Y){if(D.visible===!1)return;if(D.layers.test(P.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&Y===Ko)&&(!D.frustumCulled||D.intersectsFrustum(s))){D.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,D.matrixWorld);const te=e.update(D),G=D.material;if(Array.isArray(G)){const V=te.groups;for(let F=0,H=V.length;F<H;F++){const le=V[F],ne=G[le.materialIndex];if(ne&&ne.visible){const ie=B(D,ne,I,Y);D.onBeforeShadow(r,D,P,T,te,ie,le),r.renderBufferDirect(T,null,te,ie,D,le),D.onAfterShadow(r,D,P,T,te,ie,le)}}}else if(G.visible){const V=B(D,G,I,Y);D.onBeforeShadow(r,D,P,T,te,V,null),r.renderBufferDirect(T,null,te,V,D,null),D.onAfterShadow(r,D,P,T,te,V,null)}}const $=D.children;for(let te=0,G=$.length;te<G;te++)A($[te],P,T,I,Y)}function L(D){D.target.removeEventListener("dispose",L);for(const T in h){const I=h[T],Y=D.target.uuid;Y in I&&(I[Y].dispose(),delete I[Y])}}}function h2(r,e){function i(){let j=!1;const De=new on;let xe=null;const Fe=new on(0,0,0,0);return{setMask:function(ze){xe!==ze&&!j&&(r.colorMask(ze,ze,ze,ze),xe=ze)},setLocked:function(ze){j=ze},setClear:function(ze,Ae,Je,Ke,kt){kt===!0&&(ze*=Ke,Ae*=Ke,Je*=Ke),De.set(ze,Ae,Je,Ke),Fe.equals(De)===!1&&(r.clearColor(ze,Ae,Je,Ke),Fe.copy(De))},reset:function(){j=!1,xe=null,Fe.set(-1,0,0,0)}}}function s(){let j=!1,De=!1,xe=null,Fe=null,ze=null;return{setReversed:function(Ae){if(De!==Ae){const Je=e.get("EXT_clip_control");Ae?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),De=Ae;const Ke=ze;ze=null,this.setClear(Ke)}},getReversed:function(){return De},setTest:function(Ae){Ae?ve(r.DEPTH_TEST):Ce(r.DEPTH_TEST)},setMask:function(Ae){xe!==Ae&&!j&&(r.depthMask(Ae),xe=Ae)},setFunc:function(Ae){if(De&&(Ae=yb[Ae]),Fe!==Ae){switch(Ae){case Mh:r.depthFunc(r.NEVER);break;case yh:r.depthFunc(r.ALWAYS);break;case bh:r.depthFunc(r.LESS);break;case el:r.depthFunc(r.LEQUAL);break;case Eh:r.depthFunc(r.EQUAL);break;case Th:r.depthFunc(r.GEQUAL);break;case Ah:r.depthFunc(r.GREATER);break;case Rh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Fe=Ae}},setLocked:function(Ae){j=Ae},setClear:function(Ae){ze!==Ae&&(ze=Ae,De&&(Ae=1-Ae),r.clearDepth(Ae))},reset:function(){j=!1,xe=null,Fe=null,ze=null,De=!1}}}function l(){let j=!1,De=null,xe=null,Fe=null,ze=null,Ae=null,Je=null,Ke=null,kt=null;return{setTest:function(Lt){j||(Lt?ve(r.STENCIL_TEST):Ce(r.STENCIL_TEST))},setMask:function(Lt){De!==Lt&&!j&&(r.stencilMask(Lt),De=Lt)},setFunc:function(Lt,On,si){(xe!==Lt||Fe!==On||ze!==si)&&(r.stencilFunc(Lt,On,si),xe=Lt,Fe=On,ze=si)},setOp:function(Lt,On,si){(Ae!==Lt||Je!==On||Ke!==si)&&(r.stencilOp(Lt,On,si),Ae=Lt,Je=On,Ke=si)},setLocked:function(Lt){j=Lt},setClear:function(Lt){kt!==Lt&&(r.clearStencil(Lt),kt=Lt)},reset:function(){j=!1,De=null,xe=null,Fe=null,ze=null,Ae=null,Je=null,Ke=null,kt=null}}}const c=new i,f=new s,m=new l,p=new WeakMap,h=new WeakMap;let _={},S={},g={},v=new WeakMap,y=[],w=null,x=!1,M=null,U=null,B=null,A=null,L=null,D=null,P=null,T=new Ut(0,0,0),I=0,Y=!1,X=null,$=null,te=null,G=null,V=null;const F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,le=0;const ne=r.getParameter(r.VERSION);ne.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(ne)[1]),H=le>=1):ne.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),H=le>=2);let ie=null,N={};const Q=r.getParameter(r.SCISSOR_BOX),pe=r.getParameter(r.VIEWPORT),Ee=new on().fromArray(Q),we=new on().fromArray(pe);function Pe(j,De,xe,Fe){const ze=new Uint8Array(4),Ae=r.createTexture();r.bindTexture(j,Ae),r.texParameteri(j,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(j,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Je=0;Je<xe;Je++)j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?r.texImage3D(De,0,r.RGBA,1,1,Fe,0,r.RGBA,r.UNSIGNED_BYTE,ze):r.texImage2D(De+Je,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ze);return Ae}const ae={};ae[r.TEXTURE_2D]=Pe(r.TEXTURE_2D,r.TEXTURE_2D,1),ae[r.TEXTURE_CUBE_MAP]=Pe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[r.TEXTURE_2D_ARRAY]=Pe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ae[r.TEXTURE_3D]=Pe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),m.setClear(0),ve(r.DEPTH_TEST),f.setFunc(el),lt(!1),ot(L_),ve(r.CULL_FACE),rt(ta);function ve(j){_[j]!==!0&&(r.enable(j),_[j]=!0)}function Ce(j){_[j]!==!1&&(r.disable(j),_[j]=!1)}function et(j,De){return g[j]!==De?(r.bindFramebuffer(j,De),g[j]=De,j===r.DRAW_FRAMEBUFFER&&(g[r.FRAMEBUFFER]=De),j===r.FRAMEBUFFER&&(g[r.DRAW_FRAMEBUFFER]=De),!0):!1}function Se(j,De){let xe=y,Fe=!1;if(j){xe=v.get(De),xe===void 0&&(xe=[],v.set(De,xe));const ze=j.textures;if(xe.length!==ze.length||xe[0]!==r.COLOR_ATTACHMENT0){for(let Ae=0,Je=ze.length;Ae<Je;Ae++)xe[Ae]=r.COLOR_ATTACHMENT0+Ae;xe.length=ze.length,Fe=!0}}else xe[0]!==r.BACK&&(xe[0]=r.BACK,Fe=!0);Fe&&r.drawBuffers(xe)}function qe(j){return w!==j?(r.useProgram(j),w=j,!0):!1}const Mt={[Pr]:r.FUNC_ADD,[Vy]:r.FUNC_SUBTRACT,[Xy]:r.FUNC_REVERSE_SUBTRACT};Mt[Wy]=r.MIN,Mt[qy]=r.MAX;const tt={[Yy]:r.ZERO,[Ky]:r.ONE,[jy]:r.SRC_COLOR,[hx]:r.SRC_ALPHA,[tb]:r.SRC_ALPHA_SATURATE,[$y]:r.DST_COLOR,[Qy]:r.DST_ALPHA,[Zy]:r.ONE_MINUS_SRC_COLOR,[px]:r.ONE_MINUS_SRC_ALPHA,[eb]:r.ONE_MINUS_DST_COLOR,[Jy]:r.ONE_MINUS_DST_ALPHA,[nb]:r.CONSTANT_COLOR,[ib]:r.ONE_MINUS_CONSTANT_COLOR,[ab]:r.CONSTANT_ALPHA,[sb]:r.ONE_MINUS_CONSTANT_ALPHA};function rt(j,De,xe,Fe,ze,Ae,Je,Ke,kt,Lt){if(j===ta){x===!0&&(Ce(r.BLEND),x=!1);return}if(x===!1&&(ve(r.BLEND),x=!0),j!==ky){if(j!==M||Lt!==Y){if((U!==Pr||L!==Pr)&&(r.blendEquation(r.FUNC_ADD),U=Pr,L=Pr),Lt)switch(j){case Qo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Sh:r.blendFunc(r.ONE,r.ONE);break;case O_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case P_:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:zt("WebGLState: Invalid blending: ",j);break}else switch(j){case Qo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Sh:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case O_:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case P_:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",j);break}B=null,A=null,D=null,P=null,T.set(0,0,0),I=0,M=j,Y=Lt}return}ze=ze||De,Ae=Ae||xe,Je=Je||Fe,(De!==U||ze!==L)&&(r.blendEquationSeparate(Mt[De],Mt[ze]),U=De,L=ze),(xe!==B||Fe!==A||Ae!==D||Je!==P)&&(r.blendFuncSeparate(tt[xe],tt[Fe],tt[Ae],tt[Je]),B=xe,A=Fe,D=Ae,P=Je),(Ke.equals(T)===!1||kt!==I)&&(r.blendColor(Ke.r,Ke.g,Ke.b,kt),T.copy(Ke),I=kt),M=j,Y=!1}function bt(j,De){j.side===$i?Ce(r.CULL_FACE):ve(r.CULL_FACE);let xe=j.side===ii;De&&(xe=!xe),lt(xe),j.blending===Qo&&j.transparent===!1?rt(ta):rt(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),f.setFunc(j.depthFunc),f.setTest(j.depthTest),f.setMask(j.depthWrite),c.setMask(j.colorWrite);const Fe=j.stencilWrite;m.setTest(Fe),Fe&&(m.setMask(j.stencilWriteMask),m.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),m.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Zt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?ve(r.SAMPLE_ALPHA_TO_COVERAGE):Ce(r.SAMPLE_ALPHA_TO_COVERAGE)}function lt(j){X!==j&&(j?r.frontFace(r.CW):r.frontFace(r.CCW),X=j)}function ot(j){j!==zy?(ve(r.CULL_FACE),j!==$&&(j===L_?r.cullFace(r.BACK):j===Hy?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ce(r.CULL_FACE),$=j}function Pt(j){j!==te&&(H&&r.lineWidth(j),te=j)}function Zt(j,De,xe){j?(ve(r.POLYGON_OFFSET_FILL),(G!==De||V!==xe)&&(G=De,V=xe,f.getReversed()&&(De=-De),r.polygonOffset(De,xe))):Ce(r.POLYGON_OFFSET_FILL)}function Be(j){j?ve(r.SCISSOR_TEST):Ce(r.SCISSOR_TEST)}function ft(j){j===void 0&&(j=r.TEXTURE0+F-1),ie!==j&&(r.activeTexture(j),ie=j)}function W(j,De,xe){xe===void 0&&(ie===null?xe=r.TEXTURE0+F-1:xe=ie);let Fe=N[xe];Fe===void 0&&(Fe={type:void 0,texture:void 0},N[xe]=Fe),(Fe.type!==j||Fe.texture!==De)&&(ie!==xe&&(r.activeTexture(xe),ie=xe),r.bindTexture(j,De||ae[j]),Fe.type=j,Fe.texture=De)}function Et(){const j=N[ie];j!==void 0&&j.type!==void 0&&(r.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function wt(){try{r.compressedTexImage2D(...arguments)}catch(j){zt("WebGLState:",j)}}function z(){try{r.compressedTexImage3D(...arguments)}catch(j){zt("WebGLState:",j)}}function E(){try{r.texSubImage2D(...arguments)}catch(j){zt("WebGLState:",j)}}function J(){try{r.texSubImage3D(...arguments)}catch(j){zt("WebGLState:",j)}}function ce(){try{r.compressedTexSubImage2D(...arguments)}catch(j){zt("WebGLState:",j)}}function me(){try{r.compressedTexSubImage3D(...arguments)}catch(j){zt("WebGLState:",j)}}function Re(){try{r.texStorage2D(...arguments)}catch(j){zt("WebGLState:",j)}}function Ue(){try{r.texStorage3D(...arguments)}catch(j){zt("WebGLState:",j)}}function ge(){try{r.texImage2D(...arguments)}catch(j){zt("WebGLState:",j)}}function Z(){try{r.texImage3D(...arguments)}catch(j){zt("WebGLState:",j)}}function ye(j){return S[j]!==void 0?S[j]:r.getParameter(j)}function Oe(j,De){S[j]!==De&&(r.pixelStorei(j,De),S[j]=De)}function Le(j){Ee.equals(j)===!1&&(r.scissor(j.x,j.y,j.z,j.w),Ee.copy(j))}function Ne(j){we.equals(j)===!1&&(r.viewport(j.x,j.y,j.z,j.w),we.copy(j))}function je(j,De){let xe=h.get(De);xe===void 0&&(xe=new WeakMap,h.set(De,xe));let Fe=xe.get(j);Fe===void 0&&(Fe=r.getUniformBlockIndex(De,j.name),xe.set(j,Fe))}function nt(j,De){const Fe=h.get(De).get(j);p.get(De)!==Fe&&(r.uniformBlockBinding(De,Fe,j.__bindingPointIndex),p.set(De,Fe))}function ct(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),f.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),_={},S={},ie=null,N={},g={},v=new WeakMap,y=[],w=null,x=!1,M=null,U=null,B=null,A=null,L=null,D=null,P=null,T=new Ut(0,0,0),I=0,Y=!1,X=null,$=null,te=null,G=null,V=null,Ee.set(0,0,r.canvas.width,r.canvas.height),we.set(0,0,r.canvas.width,r.canvas.height),c.reset(),f.reset(),m.reset()}return{buffers:{color:c,depth:f,stencil:m},enable:ve,disable:Ce,bindFramebuffer:et,drawBuffers:Se,useProgram:qe,setBlending:rt,setMaterial:bt,setFlipSided:lt,setCullFace:ot,setLineWidth:Pt,setPolygonOffset:Zt,setScissorTest:Be,activeTexture:ft,bindTexture:W,unbindTexture:Et,compressedTexImage2D:wt,compressedTexImage3D:z,texImage2D:ge,texImage3D:Z,pixelStorei:Oe,getParameter:ye,updateUBOMapping:je,uniformBlockBinding:nt,texStorage2D:Re,texStorage3D:Ue,texSubImage2D:E,texSubImage3D:J,compressedTexSubImage2D:ce,compressedTexSubImage3D:me,scissor:Le,viewport:Ne,reset:ct}}function p2(r,e,i,s,l,c,f){const m=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new at,_=new WeakMap,S=new Set;let g;const v=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(z,E){return y?new OffscreenCanvas(z,E):lu("canvas")}function x(z,E,J){let ce=1;const me=wt(z);if((me.width>J||me.height>J)&&(ce=J/Math.max(me.width,me.height)),ce<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const Re=Math.floor(ce*me.width),Ue=Math.floor(ce*me.height);g===void 0&&(g=w(Re,Ue));const ge=E?w(Re,Ue):g;return ge.width=Re,ge.height=Ue,ge.getContext("2d").drawImage(z,0,0,Re,Ue),ut("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Re+"x"+Ue+")."),ge}else return"data"in z&&ut("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),z;return z}function M(z){return z.generateMipmaps}function U(z){r.generateMipmap(z)}function B(z){return z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?r.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function A(z,E,J,ce,me,Re=!1){if(z!==null){if(r[z]!==void 0)return r[z];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Ue;ce&&(Ue=e.get("EXT_texture_norm16"),Ue||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=E;if(E===r.RED&&(J===r.FLOAT&&(ge=r.R32F),J===r.HALF_FLOAT&&(ge=r.R16F),J===r.UNSIGNED_BYTE&&(ge=r.R8),J===r.UNSIGNED_SHORT&&Ue&&(ge=Ue.R16_EXT),J===r.SHORT&&Ue&&(ge=Ue.R16_SNORM_EXT)),E===r.RED_INTEGER&&(J===r.UNSIGNED_BYTE&&(ge=r.R8UI),J===r.UNSIGNED_SHORT&&(ge=r.R16UI),J===r.UNSIGNED_INT&&(ge=r.R32UI),J===r.BYTE&&(ge=r.R8I),J===r.SHORT&&(ge=r.R16I),J===r.INT&&(ge=r.R32I)),E===r.RG&&(J===r.FLOAT&&(ge=r.RG32F),J===r.HALF_FLOAT&&(ge=r.RG16F),J===r.UNSIGNED_BYTE&&(ge=r.RG8),J===r.UNSIGNED_SHORT&&Ue&&(ge=Ue.RG16_EXT),J===r.SHORT&&Ue&&(ge=Ue.RG16_SNORM_EXT)),E===r.RG_INTEGER&&(J===r.UNSIGNED_BYTE&&(ge=r.RG8UI),J===r.UNSIGNED_SHORT&&(ge=r.RG16UI),J===r.UNSIGNED_INT&&(ge=r.RG32UI),J===r.BYTE&&(ge=r.RG8I),J===r.SHORT&&(ge=r.RG16I),J===r.INT&&(ge=r.RG32I)),E===r.RGB_INTEGER&&(J===r.UNSIGNED_BYTE&&(ge=r.RGB8UI),J===r.UNSIGNED_SHORT&&(ge=r.RGB16UI),J===r.UNSIGNED_INT&&(ge=r.RGB32UI),J===r.BYTE&&(ge=r.RGB8I),J===r.SHORT&&(ge=r.RGB16I),J===r.INT&&(ge=r.RGB32I)),E===r.RGBA_INTEGER&&(J===r.UNSIGNED_BYTE&&(ge=r.RGBA8UI),J===r.UNSIGNED_SHORT&&(ge=r.RGBA16UI),J===r.UNSIGNED_INT&&(ge=r.RGBA32UI),J===r.BYTE&&(ge=r.RGBA8I),J===r.SHORT&&(ge=r.RGBA16I),J===r.INT&&(ge=r.RGBA32I)),E===r.RGB&&(J===r.UNSIGNED_SHORT&&Ue&&(ge=Ue.RGB16_EXT),J===r.SHORT&&Ue&&(ge=Ue.RGB16_SNORM_EXT),J===r.UNSIGNED_INT_5_9_9_9_REV&&(ge=r.RGB9_E5),J===r.UNSIGNED_INT_10F_11F_11F_REV&&(ge=r.R11F_G11F_B10F)),E===r.RGBA){const Z=Re?ru:Nt.getTransfer(me);J===r.FLOAT&&(ge=r.RGBA32F),J===r.HALF_FLOAT&&(ge=r.RGBA16F),J===r.UNSIGNED_BYTE&&(ge=Z===Vt?r.SRGB8_ALPHA8:r.RGBA8),J===r.UNSIGNED_SHORT&&Ue&&(ge=Ue.RGBA16_EXT),J===r.SHORT&&Ue&&(ge=Ue.RGBA16_SNORM_EXT),J===r.UNSIGNED_SHORT_4_4_4_4&&(ge=r.RGBA4),J===r.UNSIGNED_SHORT_5_5_5_1&&(ge=r.RGB5_A1)}return(ge===r.R16F||ge===r.R32F||ge===r.RG16F||ge===r.RG32F||ge===r.RGBA16F||ge===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function L(z,E){let J;return z?E===null||E===ia||E===nl?J=r.DEPTH24_STENCIL8:E===ni?J=r.DEPTH32F_STENCIL8:E===tl&&(J=r.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ia||E===nl?J=r.DEPTH_COMPONENT24:E===ni?J=r.DEPTH_COMPONENT32F:E===tl&&(J=r.DEPTH_COMPONENT16),J}function D(z,E){return M(z)===!0||z.isFramebufferTexture&&z.minFilter!==fn&&z.minFilter!==Un?Math.log2(Math.max(E.width,E.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?E.mipmaps.length:1}function P(z){const E=z.target;E.removeEventListener("dispose",P),I(E),E.isVideoTexture&&_.delete(E),E.isHTMLTexture&&S.delete(E)}function T(z){const E=z.target;E.removeEventListener("dispose",T),X(E)}function I(z){const E=s.get(z);if(E.__webglInit===void 0)return;const J=z.source,ce=v.get(J);if(ce){const me=ce[E.__cacheKey];me.usedTimes--,me.usedTimes===0&&Y(z),Object.keys(ce).length===0&&v.delete(J)}s.remove(z)}function Y(z){const E=s.get(z);r.deleteTexture(E.__webglTexture);const J=z.source,ce=v.get(J);delete ce[E.__cacheKey],f.memory.textures--}function X(z){const E=s.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),s.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(E.__webglFramebuffer[ce]))for(let me=0;me<E.__webglFramebuffer[ce].length;me++)r.deleteFramebuffer(E.__webglFramebuffer[ce][me]);else r.deleteFramebuffer(E.__webglFramebuffer[ce]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[ce])}else{if(Array.isArray(E.__webglFramebuffer))for(let ce=0;ce<E.__webglFramebuffer.length;ce++)r.deleteFramebuffer(E.__webglFramebuffer[ce]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ce=0;ce<E.__webglColorRenderbuffer.length;ce++)E.__webglColorRenderbuffer[ce]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[ce]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const J=z.textures;for(let ce=0,me=J.length;ce<me;ce++){const Re=s.get(J[ce]);Re.__webglTexture&&(r.deleteTexture(Re.__webglTexture),f.memory.textures--),s.remove(J[ce])}s.remove(z)}let $=0;function te(){$=0}function G(){return $}function V(z){$=z}function F(){const z=$;return z>=l.maxTextures&&ut("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+l.maxTextures),$+=1,z}function H(z){const E=[];return E.push(z.wrapS),E.push(z.wrapT),E.push(z.wrapR||0),E.push(z.magFilter),E.push(z.minFilter),E.push(z.anisotropy),E.push(z.internalFormat),E.push(z.format),E.push(z.type),E.push(z.generateMipmaps),E.push(z.premultiplyAlpha),E.push(z.flipY),E.push(z.unpackAlignment),E.push(z.colorSpace),E.join()}function le(z,E){const J=s.get(z);if(z.isVideoTexture&&W(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&J.__version!==z.version){const ce=z.image;if(ce===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(J,z,E);return}}else z.isExternalTexture&&(J.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(r.TEXTURE_2D,J.__webglTexture,r.TEXTURE0+E)}function ne(z,E){const J=s.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&J.__version!==z.version){Ce(J,z,E);return}else z.isExternalTexture&&(J.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(r.TEXTURE_2D_ARRAY,J.__webglTexture,r.TEXTURE0+E)}function ie(z,E){const J=s.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&J.__version!==z.version){Ce(J,z,E);return}i.bindTexture(r.TEXTURE_3D,J.__webglTexture,r.TEXTURE0+E)}function N(z,E){const J=s.get(z);if(z.isCubeDepthTexture!==!0&&z.version>0&&J.__version!==z.version){et(J,z,E);return}i.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture,r.TEXTURE0+E)}const Q={[wh]:r.REPEAT,[Hi]:r.CLAMP_TO_EDGE,[Ch]:r.MIRRORED_REPEAT},pe={[fn]:r.NEAREST,[lb]:r.NEAREST_MIPMAP_NEAREST,[Sc]:r.NEAREST_MIPMAP_LINEAR,[Un]:r.LINEAR,[Pd]:r.LINEAR_MIPMAP_NEAREST,[Fs]:r.LINEAR_MIPMAP_LINEAR},Ee={[db]:r.NEVER,[_b]:r.ALWAYS,[hb]:r.LESS,[Tp]:r.LEQUAL,[pb]:r.EQUAL,[Ap]:r.GEQUAL,[mb]:r.GREATER,[gb]:r.NOTEQUAL};function we(z,E){if(E.type===ni&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Un||E.magFilter===Pd||E.magFilter===Sc||E.magFilter===Fs||E.minFilter===Un||E.minFilter===Pd||E.minFilter===Sc||E.minFilter===Fs)&&ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(z,r.TEXTURE_WRAP_S,Q[E.wrapS]),r.texParameteri(z,r.TEXTURE_WRAP_T,Q[E.wrapT]),(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(z,r.TEXTURE_WRAP_R,Q[E.wrapR]),r.texParameteri(z,r.TEXTURE_MAG_FILTER,pe[E.magFilter]),r.texParameteri(z,r.TEXTURE_MIN_FILTER,pe[E.minFilter]),E.compareFunction&&(r.texParameteri(z,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(z,r.TEXTURE_COMPARE_FUNC,Ee[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fn||E.minFilter!==Sc&&E.minFilter!==Fs||E.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");r.texParameterf(z,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,l.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function Pe(z,E){let J=!1;z.__webglInit===void 0&&(z.__webglInit=!0,E.addEventListener("dispose",P));const ce=E.source;let me=v.get(ce);me===void 0&&(me={},v.set(ce,me));const Re=H(E);if(Re!==z.__cacheKey){me[Re]===void 0&&(me[Re]={texture:r.createTexture(),usedTimes:0},f.memory.textures++,J=!0),me[Re].usedTimes++;const Ue=me[z.__cacheKey];Ue!==void 0&&(me[z.__cacheKey].usedTimes--,Ue.usedTimes===0&&Y(E)),z.__cacheKey=Re,z.__webglTexture=me[Re].texture}return J}function ae(z,E,J){return Math.floor(Math.floor(z/J)/E)}function ve(z,E,J,ce){const Re=z.updateRanges;if(Re.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,J,ce,E.data);else{Re.sort((Oe,Le)=>Oe.start-Le.start);let Ue=0;for(let Oe=1;Oe<Re.length;Oe++){const Le=Re[Ue],Ne=Re[Oe],je=Le.start+Le.count,nt=ae(Ne.start,E.width,4),ct=ae(Le.start,E.width,4);Ne.start<=je+1&&nt===ct&&ae(Ne.start+Ne.count-1,E.width,4)===nt?Le.count=Math.max(Le.count,Ne.start+Ne.count-Le.start):(++Ue,Re[Ue]=Ne)}Re.length=Ue+1;const ge=i.getParameter(r.UNPACK_ROW_LENGTH),Z=i.getParameter(r.UNPACK_SKIP_PIXELS),ye=i.getParameter(r.UNPACK_SKIP_ROWS);i.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let Oe=0,Le=Re.length;Oe<Le;Oe++){const Ne=Re[Oe],je=Math.floor(Ne.start/4),nt=Math.ceil(Ne.count/4),ct=je%E.width,j=Math.floor(je/E.width),De=nt,xe=1;i.pixelStorei(r.UNPACK_SKIP_PIXELS,ct),i.pixelStorei(r.UNPACK_SKIP_ROWS,j),i.texSubImage2D(r.TEXTURE_2D,0,ct,j,De,xe,J,ce,E.data)}z.clearUpdateRanges(),i.pixelStorei(r.UNPACK_ROW_LENGTH,ge),i.pixelStorei(r.UNPACK_SKIP_PIXELS,Z),i.pixelStorei(r.UNPACK_SKIP_ROWS,ye)}}function Ce(z,E,J){let ce=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=r.TEXTURE_3D);const me=Pe(z,E),Re=E.source;i.bindTexture(ce,z.__webglTexture,r.TEXTURE0+J);const Ue=s.get(Re);if(Re.version!==Ue.__version||me===!0){if(i.activeTexture(r.TEXTURE0+J),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const xe=Nt.getPrimaries(Nt.workingColorSpace),Fe=E.colorSpace===cs?null:Nt.getPrimaries(E.colorSpace),ze=E.colorSpace===cs||xe===Fe?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}i.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=x(E.image,!1,l.maxTextureSize);Z=Et(E,Z);const ye=c.convert(E.format,E.colorSpace),Oe=c.convert(E.type);let Le=A(E.internalFormat,ye,Oe,E.normalized,E.colorSpace,E.isVideoTexture);we(ce,E);let Ne;const je=E.mipmaps,nt=E.isVideoTexture!==!0,ct=Ue.__version===void 0||me===!0,j=Re.dataReady,De=D(E,Z);if(E.isDepthTexture)Le=L(E.format===Is,E.type),ct&&(nt?i.texStorage2D(r.TEXTURE_2D,1,Le,Z.width,Z.height):i.texImage2D(r.TEXTURE_2D,0,Le,Z.width,Z.height,0,ye,Oe,null));else if(E.isDataTexture)if(je.length>0){nt&&ct&&i.texStorage2D(r.TEXTURE_2D,De,Le,je[0].width,je[0].height);for(let xe=0,Fe=je.length;xe<Fe;xe++)Ne=je[xe],nt?j&&i.texSubImage2D(r.TEXTURE_2D,xe,0,0,Ne.width,Ne.height,ye,Oe,Ne.data):i.texImage2D(r.TEXTURE_2D,xe,Le,Ne.width,Ne.height,0,ye,Oe,Ne.data);E.generateMipmaps=!1}else nt?(ct&&i.texStorage2D(r.TEXTURE_2D,De,Le,Z.width,Z.height),j&&ve(E,Z,ye,Oe)):i.texImage2D(r.TEXTURE_2D,0,Le,Z.width,Z.height,0,ye,Oe,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){nt&&ct&&i.texStorage3D(r.TEXTURE_2D_ARRAY,De,Le,je[0].width,je[0].height,Z.depth);for(let xe=0,Fe=je.length;xe<Fe;xe++)if(Ne=je[xe],E.format!==Yn)if(ye!==null)if(nt){if(j)if(E.layerUpdates.size>0){const ze=fv(Ne.width,Ne.height,E.format,E.type);for(const Ae of E.layerUpdates){const Je=Ne.data.subarray(Ae*ze/Ne.data.BYTES_PER_ELEMENT,(Ae+1)*ze/Ne.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,Ae,Ne.width,Ne.height,1,ye,Je)}}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,0,Ne.width,Ne.height,Z.depth,ye,Ne.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,xe,Le,Ne.width,Ne.height,Z.depth,0,Ne.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?j&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,xe,0,0,0,Ne.width,Ne.height,Z.depth,ye,Oe,Ne.data):i.texImage3D(r.TEXTURE_2D_ARRAY,xe,Le,Ne.width,Ne.height,Z.depth,0,ye,Oe,Ne.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{nt&&ct&&i.texStorage2D(r.TEXTURE_2D,De,Le,je[0].width,je[0].height);for(let xe=0,Fe=je.length;xe<Fe;xe++)Ne=je[xe],E.format!==Yn?ye!==null?nt?j&&i.compressedTexSubImage2D(r.TEXTURE_2D,xe,0,0,Ne.width,Ne.height,ye,Ne.data):i.compressedTexImage2D(r.TEXTURE_2D,xe,Le,Ne.width,Ne.height,0,Ne.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?j&&i.texSubImage2D(r.TEXTURE_2D,xe,0,0,Ne.width,Ne.height,ye,Oe,Ne.data):i.texImage2D(r.TEXTURE_2D,xe,Le,Ne.width,Ne.height,0,ye,Oe,Ne.data)}else if(E.isDataArrayTexture)if(nt){if(ct&&i.texStorage3D(r.TEXTURE_2D_ARRAY,De,Le,Z.width,Z.height,Z.depth),j)if(E.layerUpdates.size>0){const xe=fv(Z.width,Z.height,E.format,E.type);for(const Fe of E.layerUpdates){const ze=Z.data.subarray(Fe*xe/Z.data.BYTES_PER_ELEMENT,(Fe+1)*xe/Z.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Fe,Z.width,Z.height,1,ye,Oe,ze)}E.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ye,Oe,Z.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,Le,Z.width,Z.height,Z.depth,0,ye,Oe,Z.data);else if(E.isData3DTexture)nt?(ct&&i.texStorage3D(r.TEXTURE_3D,De,Le,Z.width,Z.height,Z.depth),j&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ye,Oe,Z.data)):i.texImage3D(r.TEXTURE_3D,0,Le,Z.width,Z.height,Z.depth,0,ye,Oe,Z.data);else if(E.isFramebufferTexture){if(ct)if(nt)i.texStorage2D(r.TEXTURE_2D,De,Le,Z.width,Z.height);else{let xe=Z.width,Fe=Z.height;for(let ze=0;ze<De;ze++)i.texImage2D(r.TEXTURE_2D,ze,Le,xe,Fe,0,ye,Oe,null),xe>>=1,Fe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in r){const xe=r.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),Z.parentNode!==xe){xe.appendChild(Z),S.add(E),xe.onpaint=Fe=>{const ze=Fe.changedElements;for(const Ae of S)ze.includes(Ae.image)&&(Ae.needsUpdate=!0)},xe.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,Z);else{const ze=r.RGBA,Ae=r.RGBA,Je=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,ze,Ae,Je,Z)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(je.length>0){if(nt&&ct){const xe=wt(je[0]);i.texStorage2D(r.TEXTURE_2D,De,Le,xe.width,xe.height)}for(let xe=0,Fe=je.length;xe<Fe;xe++)Ne=je[xe],nt?j&&i.texSubImage2D(r.TEXTURE_2D,xe,0,0,ye,Oe,Ne):i.texImage2D(r.TEXTURE_2D,xe,Le,ye,Oe,Ne);E.generateMipmaps=!1}else if(nt){if(ct){const xe=wt(Z);i.texStorage2D(r.TEXTURE_2D,De,Le,xe.width,xe.height)}j&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,ye,Oe,Z)}else i.texImage2D(r.TEXTURE_2D,0,Le,ye,Oe,Z);M(E)&&U(ce),Ue.__version=Re.version,E.onUpdate&&E.onUpdate(E)}z.__version=E.version}function et(z,E,J){if(E.image.length!==6)return;const ce=Pe(z,E),me=E.source;i.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+J);const Re=s.get(me);if(me.version!==Re.__version||ce===!0){i.activeTexture(r.TEXTURE0+J);const Ue=Nt.getPrimaries(Nt.workingColorSpace),ge=E.colorSpace===cs?null:Nt.getPrimaries(E.colorSpace),Z=E.colorSpace===cs||Ue===ge?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const ye=E.isCompressedTexture||E.image[0].isCompressedTexture,Oe=E.image[0]&&E.image[0].isDataTexture,Le=[];for(let Ae=0;Ae<6;Ae++)!ye&&!Oe?Le[Ae]=x(E.image[Ae],!0,l.maxCubemapSize):Le[Ae]=Oe?E.image[Ae].image:E.image[Ae],Le[Ae]=Et(E,Le[Ae]);const Ne=Le[0],je=c.convert(E.format,E.colorSpace),nt=c.convert(E.type),ct=A(E.internalFormat,je,nt,E.normalized,E.colorSpace),j=E.isVideoTexture!==!0,De=Re.__version===void 0||ce===!0,xe=me.dataReady;let Fe=D(E,Ne);we(r.TEXTURE_CUBE_MAP,E);let ze;if(ye){j&&De&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Fe,ct,Ne.width,Ne.height);for(let Ae=0;Ae<6;Ae++){ze=Le[Ae].mipmaps;for(let Je=0;Je<ze.length;Je++){const Ke=ze[Je];E.format!==Yn?je!==null?j?xe&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je,0,0,Ke.width,Ke.height,je,Ke.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je,ct,Ke.width,Ke.height,0,Ke.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?xe&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je,0,0,Ke.width,Ke.height,je,nt,Ke.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je,ct,Ke.width,Ke.height,0,je,nt,Ke.data)}}}else{if(ze=E.mipmaps,j&&De){ze.length>0&&Fe++;const Ae=wt(Le[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Fe,ct,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Oe){j?xe&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Le[Ae].width,Le[Ae].height,je,nt,Le[Ae].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ct,Le[Ae].width,Le[Ae].height,0,je,nt,Le[Ae].data);for(let Je=0;Je<ze.length;Je++){const kt=ze[Je].image[Ae].image;j?xe&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je+1,0,0,kt.width,kt.height,je,nt,kt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je+1,ct,kt.width,kt.height,0,je,nt,kt.data)}}else{j?xe&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,je,nt,Le[Ae]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ct,je,nt,Le[Ae]);for(let Je=0;Je<ze.length;Je++){const Ke=ze[Je];j?xe&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je+1,0,0,je,nt,Ke.image[Ae]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je+1,ct,je,nt,Ke.image[Ae])}}}M(E)&&U(r.TEXTURE_CUBE_MAP),Re.__version=me.version,E.onUpdate&&E.onUpdate(E)}z.__version=E.version}function Se(z,E,J,ce,me,Re){const Ue=c.convert(J.format,J.colorSpace),ge=c.convert(J.type),Z=A(J.internalFormat,Ue,ge,J.normalized,J.colorSpace),ye=s.get(E),Oe=s.get(J);if(Oe.__renderTarget=E,!ye.__hasExternalTextures){const Le=Math.max(1,E.width>>Re),Ne=Math.max(1,E.height>>Re);me===r.TEXTURE_3D||me===r.TEXTURE_2D_ARRAY?i.texImage3D(me,Re,Z,Le,Ne,E.depth,0,Ue,ge,null):i.texImage2D(me,Re,Z,Le,Ne,0,Ue,ge,null)}i.bindFramebuffer(r.FRAMEBUFFER,z),ft(E)?m.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ce,me,Oe.__webglTexture,0,Be(E)):(me===r.TEXTURE_2D||me>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ce,me,Oe.__webglTexture,Re),i.bindFramebuffer(r.FRAMEBUFFER,null)}function qe(z,E,J){if(r.bindRenderbuffer(r.RENDERBUFFER,z),E.depthBuffer){const ce=E.depthTexture,me=ce&&ce.isDepthTexture?ce.type:null,Re=L(E.stencilBuffer,me),Ue=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ft(E)?m.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Be(E),Re,E.width,E.height):J?r.renderbufferStorageMultisample(r.RENDERBUFFER,Be(E),Re,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Re,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ue,r.RENDERBUFFER,z)}else{const ce=E.textures;for(let me=0;me<ce.length;me++){const Re=ce[me],Ue=c.convert(Re.format,Re.colorSpace),ge=c.convert(Re.type),Z=A(Re.internalFormat,Ue,ge,Re.normalized,Re.colorSpace);ft(E)?m.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Be(E),Z,E.width,E.height):J?r.renderbufferStorageMultisample(r.RENDERBUFFER,Be(E),Z,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Z,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Mt(z,E,J){const ce=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(r.FRAMEBUFFER,z),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=s.get(E.depthTexture);if(me.__renderTarget=E,(!me.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ce){if(me.__webglInit===void 0&&(me.__webglInit=!0,E.depthTexture.addEventListener("dispose",P)),me.__webglTexture===void 0){me.__webglTexture=r.createTexture(),i.bindTexture(r.TEXTURE_CUBE_MAP,me.__webglTexture),we(r.TEXTURE_CUBE_MAP,E.depthTexture);const ye=c.convert(E.depthTexture.format),Oe=c.convert(E.depthTexture.type);let Le;E.depthTexture.format===Da?Le=r.DEPTH_COMPONENT24:E.depthTexture.format===Is&&(Le=r.DEPTH24_STENCIL8);for(let Ne=0;Ne<6;Ne++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Le,E.width,E.height,0,ye,Oe,null)}}else le(E.depthTexture,0);const Re=me.__webglTexture,Ue=Be(E),ge=ce?r.TEXTURE_CUBE_MAP_POSITIVE_X+J:r.TEXTURE_2D,Z=E.depthTexture.format===Is?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(E.depthTexture.format===Da)ft(E)?m.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,ge,Re,0,Ue):r.framebufferTexture2D(r.FRAMEBUFFER,Z,ge,Re,0);else if(E.depthTexture.format===Is)ft(E)?m.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,ge,Re,0,Ue):r.framebufferTexture2D(r.FRAMEBUFFER,Z,ge,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(z){const E=s.get(z),J=z.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==z.depthTexture){const ce=z.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){const me=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",me)};ce.addEventListener("dispose",me),E.__depthDisposeCallback=me}E.__boundDepthTexture=ce}if(z.depthTexture&&!E.__autoAllocateDepthBuffer)if(J)for(let ce=0;ce<6;ce++)Mt(E.__webglFramebuffer[ce],z,ce);else{const ce=z.texture.mipmaps;ce&&ce.length>0?Mt(E.__webglFramebuffer[0],z,0):Mt(E.__webglFramebuffer,z,0)}else if(J){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(i.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=r.createRenderbuffer(),qe(E.__webglDepthbuffer[ce],z,!1);else{const me=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Re=E.__webglDepthbuffer[ce];r.bindRenderbuffer(r.RENDERBUFFER,Re),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,Re)}}else{const ce=z.texture.mipmaps;if(ce&&ce.length>0?i.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),qe(E.__webglDepthbuffer,z,!1);else{const me=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Re=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Re),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,Re)}}i.bindFramebuffer(r.FRAMEBUFFER,null)}function rt(z,E,J){const ce=s.get(z);E!==void 0&&Se(ce.__webglFramebuffer,z,z.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),J!==void 0&&tt(z)}function bt(z){const E=z.texture,J=s.get(z),ce=s.get(E);z.addEventListener("dispose",T);const me=z.textures,Re=z.isWebGLCubeRenderTarget===!0,Ue=me.length>1;if(Ue||(ce.__webglTexture===void 0&&(ce.__webglTexture=r.createTexture()),ce.__version=E.version,f.memory.textures++),Re){J.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer[ge]=[];for(let Z=0;Z<E.mipmaps.length;Z++)J.__webglFramebuffer[ge][Z]=r.createFramebuffer()}else J.__webglFramebuffer[ge]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer=[];for(let ge=0;ge<E.mipmaps.length;ge++)J.__webglFramebuffer[ge]=r.createFramebuffer()}else J.__webglFramebuffer=r.createFramebuffer();if(Ue)for(let ge=0,Z=me.length;ge<Z;ge++){const ye=s.get(me[ge]);ye.__webglTexture===void 0&&(ye.__webglTexture=r.createTexture(),f.memory.textures++)}if(z.samples>0&&ft(z)===!1){J.__webglMultisampledFramebuffer=r.createFramebuffer(),J.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ge=0;ge<me.length;ge++){const Z=me[ge];J.__webglColorRenderbuffer[ge]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,J.__webglColorRenderbuffer[ge]);const ye=c.convert(Z.format,Z.colorSpace),Oe=c.convert(Z.type),Le=A(Z.internalFormat,ye,Oe,Z.normalized,Z.colorSpace,z.isXRRenderTarget===!0),Ne=Be(z);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ne,Le,z.width,z.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,J.__webglColorRenderbuffer[ge])}r.bindRenderbuffer(r.RENDERBUFFER,null),z.depthBuffer&&(J.__webglDepthRenderbuffer=r.createRenderbuffer(),qe(J.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Re){i.bindTexture(r.TEXTURE_CUBE_MAP,ce.__webglTexture),we(r.TEXTURE_CUBE_MAP,E);for(let ge=0;ge<6;ge++)if(E.mipmaps&&E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)Se(J.__webglFramebuffer[ge][Z],z,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Z);else Se(J.__webglFramebuffer[ge],z,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);M(E)&&U(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ue){for(let ge=0,Z=me.length;ge<Z;ge++){const ye=me[ge],Oe=s.get(ye);let Le=r.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Le=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Le,Oe.__webglTexture),we(Le,ye),Se(J.__webglFramebuffer,z,ye,r.COLOR_ATTACHMENT0+ge,Le,0),M(ye)&&U(Le)}i.unbindTexture()}else{let ge=r.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ge=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(ge,ce.__webglTexture),we(ge,E),E.mipmaps&&E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)Se(J.__webglFramebuffer[Z],z,E,r.COLOR_ATTACHMENT0,ge,Z);else Se(J.__webglFramebuffer,z,E,r.COLOR_ATTACHMENT0,ge,0);M(E)&&U(ge),i.unbindTexture()}z.depthBuffer&&tt(z)}function lt(z){const E=z.textures;for(let J=0,ce=E.length;J<ce;J++){const me=E[J];if(M(me)){const Re=B(z),Ue=s.get(me).__webglTexture;i.bindTexture(Re,Ue),U(Re),i.unbindTexture()}}}const ot=[],Pt=[];function Zt(z){if(z.samples>0){if(ft(z)===!1){const E=z.textures,J=z.width,ce=z.height;let me=r.COLOR_BUFFER_BIT;const Re=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ue=s.get(z),ge=E.length>1;if(ge)for(let ye=0;ye<E.length;ye++)i.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const Z=z.texture.mipmaps;Z&&Z.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let ye=0;ye<E.length;ye++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(me|=r.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(me|=r.STENCIL_BUFFER_BIT)),ge){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ue.__webglColorRenderbuffer[ye]);const Oe=s.get(E[ye]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Oe,0)}r.blitFramebuffer(0,0,J,ce,0,0,J,ce,me,r.NEAREST),p===!0&&(ot.length=0,Pt.length=0,ot.push(r.COLOR_ATTACHMENT0+ye),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&(ot.push(Re),Pt.push(Re),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Pt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ot))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ge)for(let ye=0;ye<E.length;ye++){i.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.RENDERBUFFER,Ue.__webglColorRenderbuffer[ye]);const Oe=s.get(E[ye]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.TEXTURE_2D,Oe,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&p){const E=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function Be(z){return Math.min(l.maxSamples,z.samples)}function ft(z){const E=s.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function W(z){const E=f.render.frame;_.get(z)!==E&&(_.set(z,E),z.update())}function Et(z,E){const J=z.colorSpace,ce=z.format,me=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||J!==su&&J!==cs&&(Nt.getTransfer(J)===Vt?(ce!==Yn||me!==Ci)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",J)),E}function wt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(h.width=z.naturalWidth||z.width,h.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(h.width=z.displayWidth,h.height=z.displayHeight):(h.width=z.width,h.height=z.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=te,this.getTextureUnits=G,this.setTextureUnits=V,this.setTexture2D=le,this.setTexture2DArray=ne,this.setTexture3D=ie,this.setTextureCube=N,this.rebindTextures=rt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ft,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function m2(r,e){function i(s,l=cs){let c;const f=Nt.getTransfer(l);if(s===Ci)return r.UNSIGNED_BYTE;if(s===Sp)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Mp)return r.UNSIGNED_SHORT_5_5_5_1;if(s===xx)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===Sx)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===_x)return r.BYTE;if(s===vx)return r.SHORT;if(s===tl)return r.UNSIGNED_SHORT;if(s===xp)return r.INT;if(s===ia)return r.UNSIGNED_INT;if(s===ni)return r.FLOAT;if(s===Hn)return r.HALF_FLOAT;if(s===Mx)return r.ALPHA;if(s===yx)return r.RGB;if(s===Yn)return r.RGBA;if(s===Da)return r.DEPTH_COMPONENT;if(s===Is)return r.DEPTH_STENCIL;if(s===bx)return r.RED;if(s===yp)return r.RED_INTEGER;if(s===Gs)return r.RG;if(s===bp)return r.RG_INTEGER;if(s===Ep)return r.RGBA_INTEGER;if(s===Qc||s===Jc||s===$c||s===eu)if(f===Vt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Qc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Jc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===$c)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===eu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Qc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Jc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===$c)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===eu)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Dh||s===Nh||s===Uh||s===Lh)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Dh)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Nh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Uh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Lh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Oh||s===Ph||s===Fh||s===Ih||s===Bh||s===iu||s===zh)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Oh||s===Ph)return f===Vt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Fh)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===Ih)return c.COMPRESSED_R11_EAC;if(s===Bh)return c.COMPRESSED_SIGNED_R11_EAC;if(s===iu)return c.COMPRESSED_RG11_EAC;if(s===zh)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Hh||s===Gh||s===kh||s===Vh||s===Xh||s===Wh||s===qh||s===Yh||s===Kh||s===jh||s===Zh||s===Qh||s===Jh||s===$h)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Hh)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Gh)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===kh)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Vh)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Xh)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Wh)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===qh)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Yh)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Kh)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===jh)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Zh)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Qh)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Jh)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===$h)return f===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ep||s===tp||s===np)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===ep)return f===Vt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===tp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===np)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===ip||s===ap||s===au||s===sp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===ip)return c.COMPRESSED_RED_RGTC1_EXT;if(s===ap)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===au)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===sp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===nl?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const g2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_2=`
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

}`;class v2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new Lx(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new An({vertexShader:g2,fragmentShader:_2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ki(new gu(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class x2 extends Vs{constructor(e,i){super();const s=this;let l=null,c=1,f=null,m="local-floor",p=1,h=null,_=null,S=null,g=null,v=null,y=null;const w=typeof XRWebGLBinding<"u",x=new v2,M={},U=i.getContextAttributes();let B=null,A=null;const L=[],D=[],P=new at;let T=null,I=null;const Y=new wi;Y.viewport=new on;const X=new wi;X.viewport=new on;const $=[Y,X],te=new TE;let G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let ve=L[ae];return ve===void 0&&(ve=new kd,L[ae]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ae){let ve=L[ae];return ve===void 0&&(ve=new kd,L[ae]=ve),ve.getGripSpace()},this.getHand=function(ae){let ve=L[ae];return ve===void 0&&(ve=new kd,L[ae]=ve),ve.getHandSpace()};function F(ae){const ve=D.indexOf(ae.inputSource);if(ve===-1)return;const Ce=L[ve];Ce!==void 0&&(Ce.update(ae.inputSource,ae.frame,h||f),Ce.dispatchEvent({type:ae.type,data:ae.inputSource}))}function H(){l.removeEventListener("select",F),l.removeEventListener("selectstart",F),l.removeEventListener("selectend",F),l.removeEventListener("squeeze",F),l.removeEventListener("squeezestart",F),l.removeEventListener("squeezeend",F),l.removeEventListener("end",H),l.removeEventListener("inputsourceschange",le);for(let ae=0;ae<L.length;ae++){const ve=D[ae];ve!==null&&(D[ae]=null,L[ae].disconnect(ve))}G=null,V=null,x.reset();for(const ae in M)delete M[ae];if(e.setRenderTarget(B),v=null,g=null,S=null,l=null,A=null,Pe.stop(),s.isPresenting=!1,e.setPixelRatio(T),e.setSize(P.width,P.height,!1),I!==null){const ae=I.camera;ae.fov=I.fov,ae.zoom=I.zoom,ae.updateProjectionMatrix(),I=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){c=ae,s.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){m=ae,s.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||f},this.setReferenceSpace=function(ae){h=ae},this.getBaseLayer=function(){return g!==null?g:v},this.getBinding=function(){return S===null&&w&&(S=new XRWebGLBinding(l,i)),S},this.getFrame=function(){return y},this.getSession=function(){return l},this.setSession=async function(ae){if(l=ae,l!==null){if(B=e.getRenderTarget(),l.addEventListener("select",F),l.addEventListener("selectstart",F),l.addEventListener("selectend",F),l.addEventListener("squeeze",F),l.addEventListener("squeezestart",F),l.addEventListener("squeezeend",F),l.addEventListener("end",H),l.addEventListener("inputsourceschange",le),U.xrCompatible!==!0&&await i.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(P),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,et=null,Se=null;U.depth&&(Se=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ce=U.stencil?Is:Da,et=U.stencil?nl:ia);const qe={colorFormat:i.RGBA8,depthFormat:Se,scaleFactor:c};S=this.getBinding(),g=S.createProjectionLayer(qe),l.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),A=new Ln(g.textureWidth,g.textureHeight,{format:Yn,type:Ci,depthTexture:new al(g.textureWidth,g.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const Ce={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:c};v=new XRWebGLLayer(l,i,Ce),l.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),A=new Ln(v.framebufferWidth,v.framebufferHeight,{format:Yn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(p),h=null,f=await l.requestReferenceSpace(m),Pe.setContext(l),Pe.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function le(ae){for(let ve=0;ve<ae.removed.length;ve++){const Ce=ae.removed[ve],et=D.indexOf(Ce);et>=0&&(D[et]=null,L[et].disconnect(Ce))}for(let ve=0;ve<ae.added.length;ve++){const Ce=ae.added[ve];let et=D.indexOf(Ce);if(et===-1){for(let qe=0;qe<L.length;qe++)if(qe>=D.length){D.push(Ce),et=qe;break}else if(D[qe]===null){D[qe]=Ce,et=qe;break}if(et===-1)break}const Se=L[et];Se&&Se.connect(Ce)}}const ne=new se,ie=new se;function N(ae,ve,Ce){ne.setFromMatrixPosition(ve.matrixWorld),ie.setFromMatrixPosition(Ce.matrixWorld);const et=ne.distanceTo(ie),Se=ve.projectionMatrix.elements,qe=Ce.projectionMatrix.elements,Mt=Se[14]/(Se[10]-1),tt=Se[14]/(Se[10]+1),rt=(Se[9]+1)/Se[5],bt=(Se[9]-1)/Se[5],lt=(Se[8]-1)/Se[0],ot=(qe[8]+1)/qe[0],Pt=Mt*lt,Zt=Mt*ot,Be=et/(-lt+ot),ft=Be*-lt;if(ve.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(ft),ae.translateZ(Be),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),Se[10]===-1)ae.projectionMatrix.copy(ve.projectionMatrix),ae.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{const W=Mt+Be,Et=tt+Be,wt=Pt-ft,z=Zt+(et-ft),E=rt*tt/Et*W,J=bt*tt/Et*W;ae.projectionMatrix.makePerspective(wt,z,E,J,W,Et),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function Q(ae,ve){ve===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(ve.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(l===null)return;let ve=ae.near,Ce=ae.far;x.texture!==null&&(x.depthNear>0&&(ve=x.depthNear),x.depthFar>0&&(Ce=x.depthFar)),te.near=X.near=Y.near=ve,te.far=X.far=Y.far=Ce,(G!==te.near||V!==te.far)&&(l.updateRenderState({depthNear:te.near,depthFar:te.far}),G=te.near,V=te.far),te.layers.mask=ae.layers.mask|6,Y.layers.mask=te.layers.mask&-5,X.layers.mask=te.layers.mask&-3;const et=ae.parent,Se=te.cameras;Q(te,et);for(let qe=0;qe<Se.length;qe++)Q(Se[qe],et);Se.length===2?N(te,Y,X):te.projectionMatrix.copy(Y.projectionMatrix),I===null&&ae.isPerspectiveCamera&&(I={camera:ae,fov:ae.fov,zoom:ae.zoom}),pe(ae,te,et)};function pe(ae,ve,Ce){Ce===null?ae.matrix.copy(ve.matrixWorld):(ae.matrix.copy(Ce.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(ve.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(ve.projectionMatrix),ae.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=il*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(g===null&&v===null))return p},this.setFoveation=function(ae){p=ae,g!==null&&(g.fixedFoveation=ae),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=ae)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(te)},this.getCameraTexture=function(ae){return M[ae]};let Ee=null;function we(ae,ve){if(_=ve.getViewerPose(h||f),y=ve,_!==null){const Ce=_.views;v!==null&&(e.setRenderTargetFramebuffer(A,v.framebuffer),e.setRenderTarget(A));let et=!1;Ce.length!==te.cameras.length&&(te.cameras.length=0,et=!0);for(let tt=0;tt<Ce.length;tt++){const rt=Ce[tt];let bt=null;if(v!==null)bt=v.getViewport(rt);else{const ot=S.getViewSubImage(g,rt);bt=ot.viewport,tt===0&&(e.setRenderTargetTextures(A,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(A))}let lt=$[tt];lt===void 0&&(lt=new wi,lt.layers.enable(tt),lt.viewport=new on,$[tt]=lt),lt.matrix.fromArray(rt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(rt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(bt.x,bt.y,bt.width,bt.height),tt===0&&(te.matrix.copy(lt.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),et===!0&&te.cameras.push(lt)}const Se=l.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&w){S=s.getBinding();const tt=S.getDepthInformation(Ce[0]);tt&&tt.isValid&&tt.texture&&x.init(tt,l.renderState)}if(Se&&Se.includes("camera-access")&&w){e.state.unbindTexture(),S=s.getBinding();for(let tt=0;tt<Ce.length;tt++){const rt=Ce[tt].camera;if(rt){let bt=M[rt];bt||(bt=new Lx,M[rt]=bt);const lt=S.getCameraImage(rt);bt.sourceTexture=lt}}}}for(let Ce=0;Ce<L.length;Ce++){const et=D[Ce],Se=L[Ce];et!==null&&Se!==void 0&&Se.update(et,ve,h||f)}Ee&&Ee(ae,ve),ve.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ve}),y=null}const Pe=new Ix;Pe.setAnimationLoop(we),this.setAnimationLoop=function(ae){Ee=ae},this.dispose=function(){}}}const S2=new ln,Xx=new pt;Xx.set(-1,0,0,0,1,0,0,0,1);function M2(r,e){function i(x,M){x.matrixAutoUpdate===!0&&x.updateMatrix(),M.value.copy(x.matrix)}function s(x,M){M.color.getRGB(x.fogColor.value,Ox(r)),M.isFog?(x.fogNear.value=M.near,x.fogFar.value=M.far):M.isFogExp2&&(x.fogDensity.value=M.density)}function l(x,M,U,B,A){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?c(x,M):M.isMeshLambertMaterial?(c(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(c(x,M),S(x,M)):M.isMeshPhongMaterial?(c(x,M),_(x,M),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(c(x,M),g(x,M),M.isMeshPhysicalMaterial&&v(x,M,A)):M.isMeshMatcapMaterial?(c(x,M),y(x,M)):M.isMeshDepthMaterial?c(x,M):M.isMeshDistanceMaterial?(c(x,M),w(x,M)):M.isMeshNormalMaterial?c(x,M):M.isLineBasicMaterial?(f(x,M),M.isLineDashedMaterial&&m(x,M)):M.isPointsMaterial?p(x,M,U,B):M.isSpriteMaterial?h(x,M):M.isShadowMaterial?(x.color.value.copy(M.color),x.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function c(x,M){x.opacity.value=M.opacity,M.color&&x.diffuse.value.copy(M.color),M.emissive&&x.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.bumpMap&&(x.bumpMap.value=M.bumpMap,i(M.bumpMap,x.bumpMapTransform),x.bumpScale.value=M.bumpScale,M.side===ii&&(x.bumpScale.value*=-1)),M.normalMap&&(x.normalMap.value=M.normalMap,i(M.normalMap,x.normalMapTransform),x.normalScale.value.copy(M.normalScale),M.side===ii&&x.normalScale.value.negate()),M.displacementMap&&(x.displacementMap.value=M.displacementMap,i(M.displacementMap,x.displacementMapTransform),x.displacementScale.value=M.displacementScale,x.displacementBias.value=M.displacementBias),M.emissiveMap&&(x.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,x.emissiveMapTransform)),M.specularMap&&(x.specularMap.value=M.specularMap,i(M.specularMap,x.specularMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest);const U=e.get(M),B=U.envMap,A=U.envMapRotation;B&&(x.envMap.value=B,x.envMapRotation.value.setFromMatrix4(S2.makeRotationFromEuler(A)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Xx),x.reflectivity.value=M.reflectivity,x.ior.value=M.ior,x.refractionRatio.value=M.refractionRatio),M.lightMap&&(x.lightMap.value=M.lightMap,x.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,x.lightMapTransform)),M.aoMap&&(x.aoMap.value=M.aoMap,x.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,x.aoMapTransform))}function f(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform))}function m(x,M){x.dashSize.value=M.dashSize,x.totalSize.value=M.dashSize+M.gapSize,x.scale.value=M.scale}function p(x,M,U,B){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.size.value=M.size*U,x.scale.value=B*.5,M.map&&(x.map.value=M.map,i(M.map,x.uvTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function h(x,M){x.diffuse.value.copy(M.color),x.opacity.value=M.opacity,x.rotation.value=M.rotation,M.map&&(x.map.value=M.map,i(M.map,x.mapTransform)),M.alphaMap&&(x.alphaMap.value=M.alphaMap,i(M.alphaMap,x.alphaMapTransform)),M.alphaTest>0&&(x.alphaTest.value=M.alphaTest)}function _(x,M){x.specular.value.copy(M.specular),x.shininess.value=Math.max(M.shininess,1e-4)}function S(x,M){M.gradientMap&&(x.gradientMap.value=M.gradientMap)}function g(x,M){x.metalness.value=M.metalness,M.metalnessMap&&(x.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,x.metalnessMapTransform)),x.roughness.value=M.roughness,M.roughnessMap&&(x.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,x.roughnessMapTransform)),M.envMap&&(x.envMapIntensity.value=M.envMapIntensity)}function v(x,M,U){x.ior.value=M.ior,M.sheen>0&&(x.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),x.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(x.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,x.sheenColorMapTransform)),M.sheenRoughnessMap&&(x.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,x.sheenRoughnessMapTransform))),M.clearcoat>0&&(x.clearcoat.value=M.clearcoat,x.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(x.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,x.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(x.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===ii&&x.clearcoatNormalScale.value.negate())),M.dispersion>0&&(x.dispersion.value=M.dispersion),M.retroreflectivity>0&&(x.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(x.iridescence.value=M.iridescence,x.iridescenceIOR.value=M.iridescenceIOR,x.iridescenceThicknessMinimum.value=M.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=M.iridescenceThicknessRange[1],M.iridescenceMap&&(x.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,x.iridescenceMapTransform)),M.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),M.transmission>0&&(x.transmission.value=M.transmission,x.transmissionSamplerMap.value=U.texture,x.transmissionSamplerSize.value.set(U.width,U.height),M.transmissionMap&&(x.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,x.transmissionMapTransform)),x.thickness.value=M.thickness,M.thicknessMap&&(x.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=M.attenuationDistance,x.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(x.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(x.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=M.specularIntensity,x.specularColor.value.copy(M.specularColor),M.specularColorMap&&(x.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,x.specularColorMapTransform)),M.specularIntensityMap&&(x.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,M){M.matcap&&(x.matcap.value=M.matcap)}function w(x,M){const U=e.get(M).light;x.referencePosition.value.setFromMatrixPosition(U.matrixWorld),x.nearDistance.value=U.shadow.camera.near,x.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function y2(r,e,i,s){let l={},c={},f=[];const m=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function p(A,L){const D=L.program;s.uniformBlockBinding(A,D)}function h(A,L){let D=l[A.id];D===void 0&&(x(A),D=_(A),l[A.id]=D,A.addEventListener("dispose",U));const P=L.program;s.updateUBOMapping(A,P);const T=e.render.frame;c[A.id]!==T&&(g(A),c[A.id]=T)}function _(A){const L=S();A.__bindingPointIndex=L;const D=r.createBuffer(),P=A.__size,T=A.usage;return r.bindBuffer(r.UNIFORM_BUFFER,D),r.bufferData(r.UNIFORM_BUFFER,P,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,L,D),D}function S(){for(let A=0;A<m;A++)if(f.indexOf(A)===-1)return f.push(A),A;return zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){const L=l[A.id],D=A.uniforms,P=A.__cache;r.bindBuffer(r.UNIFORM_BUFFER,L);for(let T=0,I=D.length;T<I;T++){const Y=D[T];if(Array.isArray(Y))for(let X=0,$=Y.length;X<$;X++)v(Y[X],T,X,P);else v(Y,T,0,P)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function v(A,L,D,P){if(w(A,L,D,P)===!0){const T=A.__offset,I=A.value;if(Array.isArray(I)){let Y=0;for(let X=0;X<I.length;X++){const $=I[X],te=M($);y($,A.__data,Y),typeof $!="number"&&typeof $!="boolean"&&!$.isMatrix3&&!ArrayBuffer.isView($)&&(Y+=te.storage/Float32Array.BYTES_PER_ELEMENT)}}else y(I,A.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,T,A.__data)}}function y(A,L,D){typeof A=="number"||typeof A=="boolean"?L[0]=A:A.isMatrix3?(L[0]=A.elements[0],L[1]=A.elements[1],L[2]=A.elements[2],L[3]=0,L[4]=A.elements[3],L[5]=A.elements[4],L[6]=A.elements[5],L[7]=0,L[8]=A.elements[6],L[9]=A.elements[7],L[10]=A.elements[8],L[11]=0):ArrayBuffer.isView(A)?L.set(new A.constructor(A.buffer,A.byteOffset,L.length)):A.toArray(L,D)}function w(A,L,D,P){const T=A.value,I=L+"_"+D;if(P[I]===void 0)return typeof T=="number"||typeof T=="boolean"?P[I]=T:ArrayBuffer.isView(T)?P[I]=T.slice():P[I]=T.clone(),!0;{const Y=P[I];if(typeof T=="number"||typeof T=="boolean"){if(Y!==T)return P[I]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(Y.equals(T)===!1)return Y.copy(T),!0}}return!1}function x(A){const L=A.uniforms;let D=0;const P=16;for(let I=0,Y=L.length;I<Y;I++){const X=Array.isArray(L[I])?L[I]:[L[I]];for(let $=0,te=X.length;$<te;$++){const G=X[$],V=Array.isArray(G.value)?G.value:[G.value];for(let F=0,H=V.length;F<H;F++){const le=V[F],ne=M(le),ie=D%P,N=ie%ne.boundary,Q=ie+N;D+=N,Q!==0&&P-Q<ne.storage&&(D+=P-Q),G.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=D,D+=ne.storage}}}const T=D%P;return T>0&&(D+=P-T),A.__size=D,A.__cache={},this}function M(A){const L={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(L.boundary=4,L.storage=4):A.isVector2?(L.boundary=8,L.storage=8):A.isVector3||A.isColor?(L.boundary=16,L.storage=12):A.isVector4?(L.boundary=16,L.storage=16):A.isMatrix3?(L.boundary=48,L.storage=48):A.isMatrix4?(L.boundary=64,L.storage=64):A.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(L.boundary=16,L.storage=A.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",A),L}function U(A){const L=A.target;L.removeEventListener("dispose",U);const D=f.indexOf(L.__bindingPointIndex);f.splice(D,1),r.deleteBuffer(l[L.id]),delete l[L.id],delete c[L.id]}function B(){for(const A in l)r.deleteBuffer(l[A]);f=[],l={},c={}}return{bind:p,update:h,dispose:B}}const b2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Zi=null;function E2(){return Zi===null&&(Zi=new mu(b2,16,16,Gs,Hn),Zi.name="DFG_LUT",Zi.minFilter=Un,Zi.magFilter=Un,Zi.wrapS=Hi,Zi.wrapT=Hi,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}class T2{constructor(e={}){const{canvas:i=Sb(),context:s=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:m=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:h=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:g=!1,outputBufferType:v=Ci}=e;this.isWebGLRenderer=!0;let y;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=s.getContextAttributes().alpha}else y=f;const w=v,x=new Set([Ep,bp,yp]),M=new Set([Ci,ia,tl,nl,Sp,Mp]),U=new Uint32Array(4),B=new Int32Array(4),A=new se;let L=null,D=null;const P=[],T=[];let I=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=na,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const Y=this;let X=!1,$=null,te=null,G=null,V=null;this._outputColorSpace=qn;let F=0,H=0,le=null,ne=-1,ie=null;const N=new on,Q=new on;let pe=null;const Ee=new Ut(0);let we=0,Pe=i.width,ae=i.height,ve=1,Ce=null,et=null;const Se=new on(0,0,Pe,ae),qe=new on(0,0,Pe,ae);let Mt=!1;const tt=new Dx;let rt=!1,bt=!1;const lt=new ln,ot=new se,Pt=new on,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function ft(){return le===null?ve:1}let W=s;function Et(R,q){return i.getContext(R,q)}let wt,z,E,J,ce,me,Re,Ue,ge,Z,ye,Oe,Le,Ne,je,nt,ct,j,De,xe,Fe,ze,Ae;try{const R={alpha:!0,depth:l,stencil:c,antialias:m,premultipliedAlpha:p,preserveDrawingBuffer:h,powerPreference:_,failIfMajorPerformanceCaveat:S};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${fp}`),i.addEventListener("webglcontextlost",kt,!1),i.addEventListener("webglcontextrestored",Lt,!1),i.addEventListener("webglcontextcreationerror",On,!1),W===null){const q="webgl2";if(W=Et(q,R),W===null)throw Et(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(R){throw i.removeEventListener("webglcontextlost",kt,!1),i.removeEventListener("webglcontextrestored",Lt,!1),i.removeEventListener("webglcontextcreationerror",On,!1),zt("WebGLRenderer: "+R.message),R}function Je(){wt=new EA(W),wt.init(),Fe=new m2(W,wt),z=new pA(W,wt,e,Fe),E=new h2(W,wt),z.reversedDepthBuffer&&g&&E.buffers.depth.setReversed(!0),te=W.createFramebuffer(),G=W.createFramebuffer(),V=W.createFramebuffer(),J=new RA(W),ce=new $R,me=new p2(W,wt,E,ce,z,Fe,J),Re=new bA(Y),Ue=new CE(W),ze=new dA(W,Ue),ge=new TA(W,Ue,J,ze),Z=new CA(W,ge,Ue,ze,J),j=new wA(W,z,me),je=new mA(ce),ye=new JR(Y,Re,wt,z,ze,je),Oe=new M2(Y,ce),Le=new t2,Ne=new o2(wt),ct=new fA(Y,Re,E,Z,y,p),nt=new d2(Y,Z,z),Ae=new y2(W,J,z,E),De=new hA(W,wt,J),xe=new AA(W,wt,J),J.programs=ye.programs,Y.capabilities=z,Y.extensions=wt,Y.properties=ce,Y.renderLists=Le,Y.shadowMap=nt,Y.state=E,Y.info=J}w!==Ci&&(I=new NA(w,i.width,i.height,m,l,c));const Ke=new x2(Y,W);this.xr=Ke,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const R=wt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=wt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(R){R!==void 0&&(ve=R,this.setSize(Pe,ae,!1))},this.getSize=function(R){return R.set(Pe,ae)},this.setSize=function(R,q,he=!0){if(Ke.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=R,ae=q,i.width=Math.floor(R*ve),i.height=Math.floor(q*ve),he===!0&&(i.style.width=R+"px",i.style.height=q+"px"),I!==null&&I.setSize(i.width,i.height),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(Pe*ve,ae*ve).floor()},this.setDrawingBufferSize=function(R,q,he){Pe=R,ae=q,ve=he,i.width=Math.floor(R*he),i.height=Math.floor(q*he),this.setViewport(0,0,R,q)},this.setEffects=function(R){if(w===Ci){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let q=0;q<R.length;q++)if(R[q].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(N)},this.getViewport=function(R){return R.copy(Se)},this.setViewport=function(R,q,he,re){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,q,he,re),E.viewport(N.copy(Se).multiplyScalar(ve).round())},this.getScissor=function(R){return R.copy(qe)},this.setScissor=function(R,q,he,re){R.isVector4?qe.set(R.x,R.y,R.z,R.w):qe.set(R,q,he,re),E.scissor(Q.copy(qe).multiplyScalar(ve).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(R){E.setScissorTest(Mt=R)},this.setOpaqueSort=function(R){Ce=R},this.setTransparentSort=function(R){et=R},this.getClearColor=function(R){return R.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,he=!0){let re=0;if(R){let oe=!1;if(le!==null){const He=le.texture.format;oe=x.has(He)}if(oe){const He=le.texture.type,Xe=M.has(He),Ie=ct.getClearColor(),ke=ct.getClearAlpha(),Ve=Ie.r,mt=Ie.g,yt=Ie.b;Xe?(U[0]=Ve,U[1]=mt,U[2]=yt,U[3]=ke,W.clearBufferuiv(W.COLOR,0,U)):(B[0]=Ve,B[1]=mt,B[2]=yt,B[3]=ke,W.clearBufferiv(W.COLOR,0,B))}else re|=W.COLOR_BUFFER_BIT}q&&(re|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(re|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&W.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),$=R},this.dispose=function(){i.removeEventListener("webglcontextlost",kt,!1),i.removeEventListener("webglcontextrestored",Lt,!1),i.removeEventListener("webglcontextcreationerror",On,!1),ct.dispose(),Le.dispose(),Ne.dispose(),ce.dispose(),Re.dispose(),Z.dispose(),ze.dispose(),Ae.dispose(),ye.dispose(),Ke.dispose(),Ke.removeEventListener("sessionstart",dn),Ke.removeEventListener("sessionend",Rn),jn.stop()};function kt(R){R.preventDefault(),z_("WebGLRenderer: Context Lost."),X=!0}function Lt(){z_("WebGLRenderer: Context Restored."),X=!1;const R=J.autoReset,q=nt.enabled,he=nt.autoUpdate,re=nt.needsUpdate,oe=nt.type;Je(),J.autoReset=R,nt.enabled=q,nt.autoUpdate=he,nt.needsUpdate=re,nt.type=oe}function On(R){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function si(R){const q=R.target;q.removeEventListener("dispose",si),Kr(q)}function Kr(R){jr(R),ce.remove(R)}function jr(R){const q=ce.get(R).programs;q!==void 0&&(q.forEach(function(he){ye.releaseProgram(he)}),R.isShaderMaterial&&ye.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,he,re,oe,He){q===null&&(q=Zt);const Xe=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,Ie=La(R,q,he,re,oe);E.setMaterial(re,Xe);let ke=he.index,Ve=1;if(re.wireframe===!0){if(ke=ge.getWireframeAttribute(he),ke===void 0)return;Ve=2}const mt=he.drawRange,yt=he.attributes.position;let Ze=mt.start*Ve,Ft=(mt.start+mt.count)*Ve;He!==null&&(Ze=Math.max(Ze,He.start*Ve),Ft=Math.min(Ft,(He.start+He.count)*Ve)),ke!==null?(Ze=Math.max(Ze,0),Ft=Math.min(Ft,ke.count)):yt!=null&&(Ze=Math.max(Ze,0),Ft=Math.min(Ft,yt.count));const $t=Ft-Ze;if($t<0||$t===1/0)return;ze.setup(oe,re,Ie,he,ke);let Qt,vt=De;if(ke!==null&&(Qt=Ue.get(ke),vt=xe,vt.setIndex(Qt)),oe.isMesh)re.wireframe===!0?(E.setLineWidth(re.wireframeLinewidth*ft()),vt.setMode(W.LINES)):vt.setMode(W.TRIANGLES);else if(oe.isLine){let pn=re.linewidth;pn===void 0&&(pn=1),E.setLineWidth(pn*ft()),oe.isLineSegments?vt.setMode(W.LINES):oe.isLineLoop?vt.setMode(W.LINE_LOOP):vt.setMode(W.LINE_STRIP)}else oe.isPoints?vt.setMode(W.POINTS):oe.isSprite&&vt.setMode(W.TRIANGLES);if(oe.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))vt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const pn=oe._multiDrawStarts,Ye=oe._multiDrawCounts,Sn=oe._multiDrawCount,xt=ke?Ue.get(ke).bytesPerElement:1,Gn=ce.get(re).currentProgram.getUniforms();for(let ri=0;ri<Sn;ri++)Gn.setValue(W,"_gl_DrawID",ri),vt.render(pn[ri]/xt,Ye[ri])}else if(oe.isInstancedMesh)vt.renderInstances(Ze,$t,oe.count);else if(he.isInstancedBufferGeometry){const pn=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Ye=Math.min(he.instanceCount,pn);vt.renderInstances(Ze,$t,Ye)}else vt.render(Ze,$t)};function Zr(R,q,he,re){$!==null&&R.isNodeMaterial&&$.setObject(re,R),rt===!0&&je.setState(R,he,!1),R.transparent===!0&&R.side===$i&&R.forceSinglePass===!1?(R.side=ii,R.needsUpdate=!0,Ua(R,q,re),R.side=zs,R.needsUpdate=!0,Ua(R,q,re),R.side=$i):Ua(R,q,re)}this.compile=function(R,q,he=null){he===null&&(he=R),$!==null&&$.renderStart(R,q,he),D=Ne.get(he),D.init(q),T.push(D),he.traverseVisible(function(oe){oe.isLight&&oe.layers.test(q.layers)&&(D.pushLight(oe),oe.castShadow&&D.pushShadow(oe))}),R!==he&&R.traverseVisible(function(oe){oe.isLight&&oe.layers.test(q.layers)&&(D.pushLight(oe),oe.castShadow&&D.pushShadow(oe))}),D.setupLights(),$!==null&&$.updateLights(D.state.lightsArray),bt=this.localClippingEnabled,rt=je.init(this.clippingPlanes,bt),rt===!0&&je.setGlobalState(this.clippingPlanes,q),$!==null&&nt.render(D.state.shadowsArray,he,q);const re=new Set;return R.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const He=oe.material;if(He)if(Array.isArray(He))for(let Xe=0;Xe<He.length;Xe++){const Ie=He[Xe];Zr(Ie,he,q,oe),re.add(Ie)}else Zr(He,he,q,oe),re.add(He)}),D=T.pop(),$!==null&&$.renderEnd(),re},this.compileAsync=function(R,q,he=null){const re=this.compile(R,q,he);return new Promise(oe=>{function He(){if(re.forEach(function(Xe){const ke=ce.get(Xe).currentProgram;(ke===void 0||ke.isReady())&&re.delete(Xe)}),re.size===0){oe(R);return}setTimeout(He,10)}wt.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let Xs=null;function Vi(R){Xs&&Xs(R)}function dn(){jn.stop()}function Rn(){jn.start()}const jn=new Ix;jn.setAnimationLoop(Vi),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(R){Xs=R,Ke.setAnimationLoop(R),R===null?jn.stop():jn.start()},Ke.addEventListener("sessionstart",dn),Ke.addEventListener("sessionend",Rn),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;$!==null&&$.renderStart(R,q);const he=Ke.enabled===!0&&Ke.isPresenting===!0,re=I!==null&&(le===null||he)&&I.begin(Y,le);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(q),q=Ke.getCamera()),R.isScene===!0&&R.onBeforeRender(Y,R,q,le),D=Ne.get(R,T.length),D.init(q),D.state.textureUnits=me.getTextureUnits(),T.push(D),lt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),tt.setFromProjectionMatrix(lt,ea,q.reversedDepth),bt=this.localClippingEnabled,rt=je.init(this.clippingPlanes,bt),L=Le.get(R,P.length),L.init(),P.push(L),Ke.enabled===!0&&Ke.isPresenting===!0){const Xe=Y.xr.getDepthSensingMesh();Xe!==null&&us(Xe,q,-1/0,Y.sortObjects)}us(R,q,0,Y.sortObjects),L.finish(),$!==null&&$.updateLights(D.state.lightsArray),Y.sortObjects===!0&&L.sort(Ce,et),Be=Ke.enabled===!1||Ke.isPresenting===!1||Ke.hasDepthSensing()===!1,Be&&ct.addToRenderList(L,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),rt===!0&&je.beginShadows();const oe=D.state.shadowsArray;if(nt.render(oe,R,q),rt===!0&&je.endShadows(),(re&&I.hasRenderPass())===!1){const Xe=L.opaque,Ie=L.transmissive;if(D.setupLights(),q.isArrayCamera){const ke=q.cameras;if(Ie.length>0)for(let Ve=0,mt=ke.length;Ve<mt;Ve++){const yt=ke[Ve];ul(Xe,Ie,R,yt)}Be&&ct.render(R);for(let Ve=0,mt=ke.length;Ve<mt;Ve++){const yt=ke[Ve];cl(L,R,yt,yt.viewport)}}else Ie.length>0&&ul(Xe,Ie,R,q),Be&&ct.render(R),cl(L,R,q)}le!==null&&H===0&&(me.updateMultisampleRenderTarget(le),me.updateRenderTargetMipmap(le)),re&&I.end(Y),R.isScene===!0&&R.onAfterRender(Y,R,q),ze.resetDefaultState(),ne=-1,ie=null,T.pop(),T.length>0?(D=T[T.length-1],me.setTextureUnits(D.state.textureUnits),rt===!0&&je.setGlobalState(Y.clippingPlanes,D.state.camera)):D=null,P.pop(),P.length>0?L=P[P.length-1]:L=null,$!==null&&$.renderEnd()};function us(R,q,he,re){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)he=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLightProbeGrid)D.pushLightProbeGrid(R);else if(R.isLight)D.pushLight(R),R.castShadow&&D.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(tt)){re&&Pt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(lt);const Xe=Z.update(R),Ie=R.material;Ie.visible&&L.push(R,Xe,Ie,he,Pt.z,null,q)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(tt))){const Xe=Z.update(R),Ie=R.material;if(re&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pt.copy(R.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),Pt.copy(Xe.boundingSphere.center)),Pt.applyMatrix4(R.matrixWorld).applyMatrix4(lt)),Array.isArray(Ie)){const ke=Xe.groups;for(let Ve=0,mt=ke.length;Ve<mt;Ve++){const yt=ke[Ve],Ze=Ie[yt.materialIndex];Ze&&Ze.visible&&L.push(R,Xe,Ze,he,Pt.z,yt,q)}}else Ie.visible&&L.push(R,Xe,Ie,he,Pt.z,null,q)}}const He=R.children;for(let Xe=0,Ie=He.length;Xe<Ie;Xe++)us(He[Xe],q,he,re)}function cl(R,q,he,re){const{opaque:oe,transmissive:He,transparent:Xe}=R;D.setupLightsView(he),rt===!0&&je.setGlobalState(Y.clippingPlanes,he),re&&E.viewport(N.copy(re)),oe.length>0&&fs(oe,q,he),He.length>0&&fs(He,q,he),Xe.length>0&&fs(Xe,q,he),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function ul(R,q,he,re){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[re.id]===void 0){const Ze=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[re.id]=new Ln(1,1,{generateMipmaps:!0,type:Ze?Hn:Ci,minFilter:Fs,samples:Math.max(4,z.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}const He=D.state.transmissionRenderTarget[re.id],Xe=re.viewport||N;He.setSize(Xe.z*Y.transmissionResolutionScale,Xe.w*Y.transmissionResolutionScale);const Ie=Y.getRenderTarget(),ke=Y.getActiveCubeFace(),Ve=Y.getActiveMipmapLevel();Y.setRenderTarget(He),Y.getClearColor(Ee),we=Y.getClearAlpha(),we<1&&Y.setClearColor(16777215,.5),Y.clear(),Be&&ct.render(he);const mt=Y.toneMapping;Y.toneMapping=na;const yt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),D.setupLightsView(re),rt===!0&&je.setGlobalState(Y.clippingPlanes,re),fs(R,he,re),me.updateMultisampleRenderTarget(He),me.updateRenderTargetMipmap(He),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Ft=0,$t=q.length;Ft<$t;Ft++){const Qt=q[Ft],{object:vt,geometry:pn,material:Ye,group:Sn}=Qt;if(Ye.side===$i&&vt.layers.test(re.layers)){const xt=Ye.side;Ye.side=ii,Ye.needsUpdate=!0,Na(vt,he,re,pn,Ye,Sn),Ye.side=xt,Ye.needsUpdate=!0,Ze=!0}}Ze===!0&&(me.updateMultisampleRenderTarget(He),me.updateRenderTargetMipmap(He))}Y.setRenderTarget(Ie,ke,Ve),Y.setClearColor(Ee,we),yt!==void 0&&(re.viewport=yt),Y.toneMapping=mt}function fs(R,q,he){const re=q.isScene===!0?q.overrideMaterial:null;for(let oe=0,He=R.length;oe<He;oe++){const Xe=R[oe],{object:Ie,geometry:ke,group:Ve}=Xe;let mt=Xe.material;mt.allowOverride===!0&&re!==null&&(mt=re),Ie.layers.test(he.layers)&&Na(Ie,q,he,ke,mt,Ve)}}function Na(R,q,he,re,oe,He){$!==null&&oe.isNodeMaterial&&$.setObject(R,oe),R.onBeforeRender(Y,q,he,re,oe,He),R.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),oe.onBeforeRender(Y,q,he,re,R,He),oe.transparent===!0&&oe.side===$i&&oe.forceSinglePass===!1?(oe.side=ii,oe.needsUpdate=!0,Y.renderBufferDirect(he,q,re,oe,R,He),oe.side=zs,oe.needsUpdate=!0,Y.renderBufferDirect(he,q,re,oe,R,He),oe.side=$i):Y.renderBufferDirect(he,q,re,oe,R,He),R.onAfterRender(Y,q,he,re,oe,He)}function Ua(R,q,he){q.isScene!==!0&&(q=Zt);const re=ce.get(R),oe=D.state.lights,He=D.state.shadowsArray,Xe=oe.state.version,Ie=ye.getParameters(R,oe.state,He,q,he,D.state.lightProbeGridArray),ke=ye.getProgramCacheKey(Ie);let Ve=re.programs;re.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?q.environment:null,re.fog=q.fog;const mt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;re.envMap=Re.get(R.envMap||re.environment,mt),re.envMapRotation=re.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,Ve===void 0&&(R.addEventListener("dispose",si),Ve=new Map,re.programs=Ve);let yt=Ve.get(ke);if(yt!==void 0){if(re.currentProgram===yt&&re.lightsStateVersion===Xe)return sa(R,Ie),yt}else Ie.uniforms=ye.getUniforms(R),$!==null&&R.isNodeMaterial&&$.build(R,he,Ie),R.onBeforeCompile(Ie,Y),yt=ye.acquireProgram(Ie,ke),Ve.set(ke,yt),re.uniforms=Ie.uniforms;const Ze=re.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ze.clippingPlanes=je.uniform),sa(R,Ie),re.needsLights=fl(R),re.lightsStateVersion=Xe,re.needsLights&&(Ze.ambientLightColor.value=oe.state.ambient,Ze.lightProbe.value=oe.state.probe,Ze.sunLights.value=oe.state.sun,Ze.sunLightShadows.value=oe.state.sunShadow,Ze.directionalLights.value=oe.state.directional,Ze.directionalLightShadows.value=oe.state.directionalShadow,Ze.spotLights.value=oe.state.spot,Ze.spotLightShadows.value=oe.state.spotShadow,Ze.rectAreaLights.value=oe.state.rectArea,Ze.ltc_1.value=oe.state.rectAreaLTC1,Ze.ltc_2.value=oe.state.rectAreaLTC2,Ze.pointLights.value=oe.state.point,Ze.pointLightShadows.value=oe.state.pointShadow,Ze.hemisphereLights.value=oe.state.hemi,Ze.sunShadowMatrix.value=oe.state.sunShadowMatrix,Ze.sunShadowCascade.value=oe.state.sunShadowCascade,Ze.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Ze.spotLightMatrix.value=oe.state.spotLightMatrix,Ze.spotLightMap.value=oe.state.spotLightMap,Ze.pointShadowMatrix.value=oe.state.pointShadowMatrix),re.lightProbeGrid=D.state.lightProbeGridArray.length>0,re.currentProgram=yt,re.uniformsList=null,yt}function aa(R){if(R.uniformsList===null){const q=R.currentProgram.getUniforms();R.uniformsList=tu.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function sa(R,q){const he=ce.get(R);he.outputColorSpace=q.outputColorSpace,he.batching=q.batching,he.batchingColor=q.batchingColor,he.instancing=q.instancing,he.instancingColor=q.instancingColor,he.instancingMorph=q.instancingMorph,he.skinning=q.skinning,he.morphTargets=q.morphTargets,he.morphNormals=q.morphNormals,he.morphColors=q.morphColors,he.morphTargetsCount=q.morphTargetsCount,he.numClippingPlanes=q.numClippingPlanes,he.numIntersection=q.numClipIntersection,he.vertexAlphas=q.vertexAlphas,he.vertexTangents=q.vertexTangents,he.toneMapping=q.toneMapping}function ds(R,q){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;A.setFromMatrixPosition(q.matrixWorld);for(let he=0,re=R.length;he<re;he++){const oe=R[he];if(oe.texture!==null&&oe.boundingBox.containsPoint(A))return oe}return null}function La(R,q,he,re,oe){q.isScene!==!0&&(q=Zt),me.resetTextureUnits();const He=q.fog,Xe=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?q.environment:null,Ie=le===null?Y.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Nt.workingColorSpace,ke=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Ve=Re.get(re.envMap||Xe,ke),mt=re.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,yt=!!he.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ze=!!he.morphAttributes.position,Ft=!!he.morphAttributes.normal,$t=!!he.morphAttributes.color;let Qt=na;re.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Qt=Y.toneMapping);const vt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,pn=vt!==void 0?vt.length:0,Ye=ce.get(re),Sn=D.state.lights;if(rt===!0&&(bt===!0||R!==ie)){const qt=R===ie&&re.id===ne;je.setState(re,R,qt)}let xt=!1;re.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Sn.state.version||Ye.outputColorSpace!==Ie||oe.isBatchedMesh&&Ye.batching===!1||!oe.isBatchedMesh&&Ye.batching===!0||oe.isBatchedMesh&&Ye.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&Ye.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&Ye.instancing===!1||!oe.isInstancedMesh&&Ye.instancing===!0||oe.isSkinnedMesh&&Ye.skinning===!1||!oe.isSkinnedMesh&&Ye.skinning===!0||oe.isInstancedMesh&&Ye.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&Ye.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&Ye.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&Ye.instancingMorph===!1&&oe.morphTexture!==null||Ye.envMap!==Ve||re.fog===!0&&Ye.fog!==He||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==je.numPlanes||Ye.numIntersection!==je.numIntersection)||Ye.vertexAlphas!==mt||Ye.vertexTangents!==yt||Ye.morphTargets!==Ze||Ye.morphNormals!==Ft||Ye.morphColors!==$t||Ye.toneMapping!==Qt||Ye.morphTargetsCount!==pn||!!Ye.lightProbeGrid!=D.state.lightProbeGridArray.length>0)&&(xt=!0):(xt=!0,Ye.__version=re.version);let Gn=Ye.currentProgram;xt===!0&&(Gn=Ua(re,q,oe),$&&re.isNodeMaterial&&$.onUpdateProgram(re,Gn,Ye));let ri=!1,kn=!1,Oa=!1;const Ht=Gn.getUniforms(),nn=Ye.uniforms;if(E.useProgram(Gn.program)&&(ri=!0,kn=!0,Oa=!0),re.id!==ne&&(ne=re.id,kn=!0),Ye.needsLights){const qt=ds(D.state.lightProbeGridArray,oe);Ye.lightProbeGrid!==qt&&(Ye.lightProbeGrid=qt,kn=!0)}if(ri||ie!==R){E.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ht.setValue(W,"projectionMatrix",R.projectionMatrix),Ht.setValue(W,"viewMatrix",R.matrixWorldInverse);const Xi=Ht.map.cameraPosition;Xi!==void 0&&Xi.setValue(W,ot.setFromMatrixPosition(R.matrixWorld)),z.logarithmicDepthBuffer&&Ht.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Ht.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),ie!==R&&(ie=R,kn=!0,Oa=!0)}if(Ye.needsLights&&(Sn.state.sunShadowMap.length>0&&Ht.setValue(W,"sunShadowMap",Sn.state.sunShadowMap,me),Sn.state.directionalShadowMap.length>0&&Ht.setValue(W,"directionalShadowMap",Sn.state.directionalShadowMap,me),Sn.state.spotShadowMap.length>0&&Ht.setValue(W,"spotShadowMap",Sn.state.spotShadowMap,me),Sn.state.pointShadowMap.length>0&&Ht.setValue(W,"pointShadowMap",Sn.state.pointShadowMap,me)),oe.isSkinnedMesh){Ht.setOptional(W,oe,"bindMatrix"),Ht.setOptional(W,oe,"bindMatrixInverse");const qt=oe.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Ht.setValue(W,"boneTexture",qt.boneTexture,me))}oe.isBatchedMesh&&(Ht.setOptional(W,oe,"batchingTexture"),Ht.setValue(W,"batchingTexture",oe._matricesTexture,me),Ht.setOptional(W,oe,"batchingIdTexture"),Ht.setValue(W,"batchingIdTexture",oe._indirectTexture,me),Ht.setOptional(W,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Ht.setValue(W,"batchingColorTexture",oe._colorsTexture,me));const _i=he.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&j.update(oe,he,Gn),(kn||Ye.receiveShadow!==oe.receiveShadow)&&(Ye.receiveShadow=oe.receiveShadow,Ht.setValue(W,"receiveShadow",oe.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&q.environment!==null&&(nn.envMapIntensity.value=q.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=E2()),kn){if(Ht.setValue(W,"toneMappingExposure",Y.toneMappingExposure),Ye.needsLights&&hn(nn,Oa),He&&re.fog===!0&&Oe.refreshFogUniforms(nn,He),Oe.refreshMaterialUniforms(nn,re,ve,ae,D.state.transmissionRenderTarget[R.id]),Ye.needsLights&&Ye.lightProbeGrid){const qt=Ye.lightProbeGrid;nn.probesSH.value=qt.texture,nn.probesMin.value.copy(qt.boundingBox.min),nn.probesMax.value.copy(qt.boundingBox.max),nn.probesResolution.value.copy(qt.resolution)}tu.upload(W,aa(Ye),nn,me)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(tu.upload(W,aa(Ye),nn,me),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Ht.setValue(W,"center",oe.center),Ht.setValue(W,"modelViewMatrix",oe.modelViewMatrix),Ht.setValue(W,"normalMatrix",oe.normalMatrix),Ht.setValue(W,"modelMatrix",oe.matrixWorld),re.uniformsGroups!==void 0){const qt=re.uniformsGroups;for(let Xi=0,Di=qt.length;Xi<Di;Xi++){const vi=qt[Xi];Ae.update(vi,Gn),Ae.bind(vi,Gn)}}return Gn}function hn(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.sunLights.needsUpdate=q,R.sunLightShadows.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function fl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(R,q,he){const re=ce.get(R);re.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),ce.get(R.texture).__webglTexture=q,ce.get(R.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:he,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){const he=ce.get(R);he.__webglFramebuffer=q,he.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,he=0){le=R,F=q,H=he;let re=null,oe=!1,He=!1;if(R){const Ie=ce.get(R);if(Ie.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(W.FRAMEBUFFER,Ie.__webglFramebuffer),N.copy(R.viewport),Q.copy(R.scissor),pe=R.scissorTest,E.viewport(N),E.scissor(Q),E.setScissorTest(pe),ne=-1;return}else if(Ie.__webglFramebuffer===void 0)me.setupRenderTarget(R);else if(Ie.__hasExternalTextures)me.rebindTextures(R,ce.get(R.texture).__webglTexture,ce.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const mt=R.depthTexture;if(Ie.__boundDepthTexture!==mt){if(mt!==null&&ce.has(mt)&&(R.width!==mt.image.width||R.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(R)}}const ke=R.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(He=!0);const Ve=ce.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ve[q])?re=Ve[q][he]:re=Ve[q],oe=!0):R.samples>0&&me.useMultisampledRTT(R)===!1?re=ce.get(R).__webglMultisampledFramebuffer:Array.isArray(Ve)?re=Ve[he]:re=Ve,N.copy(R.viewport),Q.copy(R.scissor),pe=R.scissorTest}else N.copy(Se).multiplyScalar(ve).floor(),Q.copy(qe).multiplyScalar(ve).floor(),pe=Mt;if(he!==0&&(re=te),E.bindFramebuffer(W.FRAMEBUFFER,re)&&E.drawBuffers(R,re),E.viewport(N),E.scissor(Q),E.setScissorTest(pe),oe){const Ie=ce.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ie.__webglTexture,he)}else if(He){const Ie=q;for(let ke=0;ke<R.textures.length;ke++){const Ve=ce.get(R.textures[ke]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+ke,Ve.__webglTexture,he,Ie)}}else if(R!==null&&he!==0){const Ie=ce.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ie.__webglTexture,he)}ne=-1};function Qr(R){const q=ce.get(R);return(q.__readFormat!==R.format||q.__readType!==R.type)&&(q.__readFormat=R.format,q.__readType=R.type,q.__formatReadable=z.textureFormatReadable(R.format),q.__typeReadable=z.textureTypeReadable(R.type)),q}this.readRenderTargetPixels=function(R,q,he,re,oe,He,Xe,Ie=0){if(!(R&&R.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xe!==void 0&&(ke=ke[Xe]),ke){E.bindFramebuffer(W.FRAMEBUFFER,ke);try{const Ve=R.textures[Ie],mt=Ve.format,yt=Ve.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ie);const Ze=Qr(Ve);if(Ze.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-re&&he>=0&&he<=R.height-oe&&W.readPixels(q,he,re,oe,Fe.convert(mt),Fe.convert(yt),He)}finally{const Ve=le!==null?ce.get(le).__webglFramebuffer:null;E.bindFramebuffer(W.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(R,q,he,re,oe,He,Xe,Ie=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xe!==void 0&&(ke=ke[Xe]),ke)if(q>=0&&q<=R.width-re&&he>=0&&he<=R.height-oe){E.bindFramebuffer(W.FRAMEBUFFER,ke);const Ve=R.textures[Ie],mt=Ve.format,yt=Ve.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ie);const Ze=Qr(Ve);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ft=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ft),W.bufferData(W.PIXEL_PACK_BUFFER,He.byteLength,W.STREAM_READ),W.readPixels(q,he,re,oe,Fe.convert(mt),Fe.convert(yt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const $t=le!==null?ce.get(le).__webglFramebuffer:null;E.bindFramebuffer(W.FRAMEBUFFER,$t);const Qt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Mb(W,Qt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ft),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,He),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ft),W.deleteSync(Qt),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,he=0){const re=Math.pow(2,-he),oe=Math.floor(R.image.width*re),He=Math.floor(R.image.height*re),Xe=q!==null?q.x:0,Ie=q!==null?q.y:0;me.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,he,0,0,Xe,Ie,oe,He),E.unbindTexture()},this.copyTextureToTexture=function(R,q,he=null,re=null,oe=0,He=0){let Xe,Ie,ke,Ve,mt,yt,Ze,Ft,$t;const Qt=R.isCompressedTexture?R.mipmaps[He]:R.image;if(he!==null)Xe=he.max.x-he.min.x,Ie=he.max.y-he.min.y,ke=he.isBox3?he.max.z-he.min.z:1,Ve=he.min.x,mt=he.min.y,yt=he.isBox3?he.min.z:0;else{const nn=Math.pow(2,-oe);Xe=Math.floor(Qt.width*nn),Ie=Math.floor(Qt.height*nn),R.isDataArrayTexture?ke=Qt.depth:R.isData3DTexture?ke=Math.floor(Qt.depth*nn):ke=1,Ve=0,mt=0,yt=0}re!==null?(Ze=re.x,Ft=re.y,$t=re.z):(Ze=0,Ft=0,$t=0);const vt=Fe.convert(q.format),pn=Fe.convert(q.type);let Ye;q.isData3DTexture?(me.setTexture3D(q,0),Ye=W.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(me.setTexture2DArray(q,0),Ye=W.TEXTURE_2D_ARRAY):(me.setTexture2D(q,0),Ye=W.TEXTURE_2D),E.activeTexture(W.TEXTURE0),E.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,q.flipY),E.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),E.pixelStorei(W.UNPACK_ALIGNMENT,q.unpackAlignment);const Sn=E.getParameter(W.UNPACK_ROW_LENGTH),xt=E.getParameter(W.UNPACK_IMAGE_HEIGHT),Gn=E.getParameter(W.UNPACK_SKIP_PIXELS),ri=E.getParameter(W.UNPACK_SKIP_ROWS),kn=E.getParameter(W.UNPACK_SKIP_IMAGES);E.pixelStorei(W.UNPACK_ROW_LENGTH,Qt.width),E.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Qt.height),E.pixelStorei(W.UNPACK_SKIP_PIXELS,Ve),E.pixelStorei(W.UNPACK_SKIP_ROWS,mt),E.pixelStorei(W.UNPACK_SKIP_IMAGES,yt);const Oa=R.isDataArrayTexture||R.isData3DTexture,Ht=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){const nn=ce.get(R),_i=ce.get(q),qt=ce.get(nn.__renderTarget),Xi=ce.get(_i.__renderTarget);E.bindFramebuffer(W.READ_FRAMEBUFFER,qt.__webglFramebuffer),E.bindFramebuffer(W.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let Di=0;Di<ke;Di++)Oa&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ce.get(R).__webglTexture,oe,yt+Di),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ce.get(q).__webglTexture,He,$t+Di)),W.blitFramebuffer(Ve,mt,Xe,Ie,Ze,Ft,Xe,Ie,W.DEPTH_BUFFER_BIT,W.NEAREST);E.bindFramebuffer(W.READ_FRAMEBUFFER,null),E.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(oe!==0||R.isRenderTargetTexture||ce.has(R)){const nn=ce.get(R),_i=ce.get(q);E.bindFramebuffer(W.READ_FRAMEBUFFER,G),E.bindFramebuffer(W.DRAW_FRAMEBUFFER,V);for(let qt=0;qt<ke;qt++)Oa?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,nn.__webglTexture,oe,yt+qt):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,nn.__webglTexture,oe),Ht?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,_i.__webglTexture,He,$t+qt):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,_i.__webglTexture,He),oe!==0?W.blitFramebuffer(Ve,mt,Xe,Ie,Ze,Ft,Xe,Ie,W.COLOR_BUFFER_BIT,W.NEAREST):Ht?W.copyTexSubImage3D(Ye,He,Ze,Ft,$t+qt,Ve,mt,Xe,Ie):W.copyTexSubImage2D(Ye,He,Ze,Ft,Ve,mt,Xe,Ie);E.bindFramebuffer(W.READ_FRAMEBUFFER,null),E.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ht?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Ye,He,Ze,Ft,$t,Xe,Ie,ke,vt,pn,Qt.data):q.isCompressedArrayTexture?W.compressedTexSubImage3D(Ye,He,Ze,Ft,$t,Xe,Ie,ke,vt,Qt.data):W.texSubImage3D(Ye,He,Ze,Ft,$t,Xe,Ie,ke,vt,pn,Qt):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,He,Ze,Ft,Xe,Ie,vt,pn,Qt.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,He,Ze,Ft,Qt.width,Qt.height,vt,Qt.data):W.texSubImage2D(W.TEXTURE_2D,He,Ze,Ft,Xe,Ie,vt,pn,Qt);E.pixelStorei(W.UNPACK_ROW_LENGTH,Sn),E.pixelStorei(W.UNPACK_IMAGE_HEIGHT,xt),E.pixelStorei(W.UNPACK_SKIP_PIXELS,Gn),E.pixelStorei(W.UNPACK_SKIP_ROWS,ri),E.pixelStorei(W.UNPACK_SKIP_IMAGES,kn),He===0&&q.generateMipmaps&&W.generateMipmap(Ye),E.unbindTexture()},this.initRenderTarget=function(R){ce.get(R).__webglFramebuffer===void 0&&me.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?me.setTextureCube(R,0):R.isData3DTexture?me.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?me.setTexture2DArray(R,0):me.setTexture2D(R,0),E.unbindTexture()},this.resetState=function(){F=0,H=0,le=null,E.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ea}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),i.unpackColorSpace=Nt._getUnpackColorSpace()}}class A2 extends Np{constructor(e){super(e),this.littleEndian=!0}load(e,i,s,l){const c=this,f=new yE(c.manager);f.setPath(c.path),f.setResponseType("arraybuffer"),f.setRequestHeader(c.requestHeader),f.setWithCredentials(c.withCredentials),f.load(e,function(m){try{i(c.parse(m))}catch(p){l?l(p):console.error(p),c.manager.itemError(e)}},s,l)}_getDataView(e,i,s,l){switch(s){case"F":return l===8?e.getFloat64(i,this.littleEndian):e.getFloat32(i,this.littleEndian);case"I":return l===1?e.getInt8(i):l===2?e.getInt16(i,this.littleEndian):e.getInt32(i,this.littleEndian);case"U":return l===1?e.getUint8(i):l===2?e.getUint16(i,this.littleEndian):e.getUint32(i,this.littleEndian)}}parse(e){function i(v,y){const w=v.length,x=new Uint8Array(y);let M=0,U=0,B,A,L;do if(B=v[M++],B<32){if(B++,U+B>y)throw new Error("THREE.PCDLoader: Output buffer is not large enough");if(M+B>w)throw new Error("THREE.PCDLoader: Invalid compressed data");do x[U++]=v[M++];while(--B)}else{if(A=B>>5,L=U-((B&31)<<8)-1,M>=w)throw new Error("THREE.PCDLoader: Invalid compressed data");if(A===7&&(A+=v[M++],M>=w))throw new Error("THREE.PCDLoader: Invalid compressed data");if(L-=v[M++],U+A+2>y)throw new Error("THREE.PCDLoader: Output buffer is not large enough");if(L<0)throw new Error("THREE.PCDLoader: Invalid compressed data");if(L>=U)throw new Error("THREE.PCDLoader: Invalid compressed data");do x[U++]=x[L++];while(--A+2)}while(M<w);return x}function s(v){const y={},w=new Uint8Array(v);let x="",M="",U=0,B=!1;const A=w.length;for(;U<A&&B===!1;){const T=String.fromCharCode(w[U++]);T===`
`||T==="\r"?(M.trim().toLowerCase().startsWith("data")&&(B=!0),M=""):M+=T,x+=T}const L=x.search(/[\r\n]DATA\s(\S*)\s/i),D=/[\r\n]DATA\s(\S*)\s/i.exec(x.slice(L-1));if(y.data=D[1],y.headerLen=D[0].length+L,y.str=x.slice(0,y.headerLen),y.str=y.str.replace(/^#.*/gm,""),y.version=/^VERSION (.*)/im.exec(y.str),y.fields=/^FIELDS (.*)/im.exec(y.str),y.size=/^SIZE (.*)/im.exec(y.str),y.type=/^TYPE (.*)/im.exec(y.str),y.count=/^COUNT (.*)/im.exec(y.str),y.width=/^WIDTH (.*)/im.exec(y.str),y.height=/^HEIGHT (.*)/im.exec(y.str),y.viewpoint=/^VIEWPOINT (.*)/im.exec(y.str),y.points=/^POINTS (.*)/im.exec(y.str),y.version!==null&&(y.version=parseFloat(y.version[1])),y.fields=y.fields!==null?y.fields[1].split(" "):[],y.type!==null&&(y.type=y.type[1].split(" ")),y.width!==null&&(y.width=parseInt(y.width[1])),y.height!==null&&(y.height=parseInt(y.height[1])),y.viewpoint!==null&&(y.viewpoint=y.viewpoint[1]),y.points!==null&&(y.points=parseInt(y.points[1],10)),y.points===null&&(y.points=y.width*y.height),y.size!==null&&(y.size=y.size[1].split(" ").map(function(T){return parseInt(T,10)})),y.count!==null)y.count=y.count[1].split(" ").map(function(T){return parseInt(T,10)});else{y.count=[];for(let T=0,I=y.fields.length;T<I;T++)y.count.push(1)}y.offset={};let P=0;for(let T=0,I=y.fields.length;T<I;T++)y.data==="ascii"?y.offset[y.fields[T]]=T:(y.offset[y.fields[T]]=P,P+=y.size[T]*y.count[T]);return y.rowSize=P,y}const l=s(e),c=[],f=[],m=[],p=[],h=[],_=new Ut;if(l.data==="ascii"){const v=l.offset,x=new TextDecoder().decode(e).slice(l.headerLen).split(`
`);for(let M=0,U=x.length;M<U;M++){if(x[M]==="")continue;const B=x[M].split(" ");if(v.x!==void 0&&(c.push(parseFloat(B[v.x])),c.push(parseFloat(B[v.y])),c.push(parseFloat(B[v.z]))),v.rgb!==void 0){const A=l.fields.findIndex(X=>X==="rgb"),L=l.type[A],D=parseFloat(B[v.rgb]);let P=D;if(L==="F"){const X=new Float32Array(1);X[0]=D,P=new Int32Array(X.buffer)[0]}const T=(P>>16&255)/255,I=(P>>8&255)/255,Y=(P>>0&255)/255;_.setRGB(T,I,Y,qn),m.push(_.r,_.g,_.b)}v.normal_x!==void 0&&(f.push(parseFloat(B[v.normal_x])),f.push(parseFloat(B[v.normal_y])),f.push(parseFloat(B[v.normal_z]))),v.intensity!==void 0&&p.push(parseFloat(B[v.intensity])),v.label!==void 0&&h.push(parseInt(B[v.label]))}}if(l.data==="binary_compressed"){const v=new Uint32Array(e.slice(l.headerLen,l.headerLen+8)),y=v[0],w=v[1],x=i(new Uint8Array(e,l.headerLen+8,y),w),M=new DataView(x.buffer),U=l.offset;for(let B=0;B<l.points;B++){if(U.x!==void 0){const A=l.fields.indexOf("x"),L=l.fields.indexOf("y"),D=l.fields.indexOf("z");c.push(this._getDataView(M,l.points*U.x+l.size[A]*B,l.type[A],l.size[A])),c.push(this._getDataView(M,l.points*U.y+l.size[L]*B,l.type[L],l.size[L])),c.push(this._getDataView(M,l.points*U.z+l.size[D]*B,l.type[D],l.size[D]))}if(U.rgb!==void 0){const A=l.fields.indexOf("rgb"),L=M.getUint8(l.points*U.rgb+l.size[A]*B+2)/255,D=M.getUint8(l.points*U.rgb+l.size[A]*B+1)/255,P=M.getUint8(l.points*U.rgb+l.size[A]*B+0)/255;_.setRGB(L,D,P,qn),m.push(_.r,_.g,_.b)}if(U.normal_x!==void 0){const A=l.fields.indexOf("normal_x"),L=l.fields.indexOf("normal_y"),D=l.fields.indexOf("normal_z");f.push(this._getDataView(M,l.points*U.normal_x+l.size[A]*B,l.type[A],l.size[A])),f.push(this._getDataView(M,l.points*U.normal_y+l.size[L]*B,l.type[L],l.size[L])),f.push(this._getDataView(M,l.points*U.normal_z+l.size[D]*B,l.type[D],l.size[D]))}if(U.intensity!==void 0){const A=l.fields.indexOf("intensity");p.push(this._getDataView(M,l.points*U.intensity+l.size[A]*B,l.type[A],l.size[A]))}if(U.label!==void 0){const A=l.fields.indexOf("label");h.push(this._getDataView(M,l.points*U.label+l.size[A]*B,l.type[A],l.size[A]))}}}if(l.data==="binary"){const v=new DataView(e,l.headerLen),y=l.offset;for(let w=0,x=0;w<l.points;w++,x+=l.rowSize){if(y.x!==void 0){const M=l.fields.indexOf("x"),U=l.fields.indexOf("y"),B=l.fields.indexOf("z");c.push(this._getDataView(v,x+y.x,l.type[M],l.size[M])),c.push(this._getDataView(v,x+y.y,l.type[U],l.size[U])),c.push(this._getDataView(v,x+y.z,l.type[B],l.size[B]))}if(y.rgb!==void 0){const M=v.getUint8(x+y.rgb+2)/255,U=v.getUint8(x+y.rgb+1)/255,B=v.getUint8(x+y.rgb+0)/255;_.setRGB(M,U,B,qn),m.push(_.r,_.g,_.b)}if(y.normal_x!==void 0){const M=l.fields.indexOf("normal_x"),U=l.fields.indexOf("normal_y"),B=l.fields.indexOf("normal_z");f.push(this._getDataView(v,x+y.normal_x,l.type[M],l.size[M])),f.push(this._getDataView(v,x+y.normal_y,l.type[U],l.size[U])),f.push(this._getDataView(v,x+y.normal_z,l.type[B],l.size[B]))}if(y.intensity!==void 0){const M=l.fields.indexOf("intensity");p.push(this._getDataView(v,x+y.intensity,l.type[M],l.size[M]))}if(y.label!==void 0){const M=l.fields.indexOf("label");h.push(this._getDataView(v,x+y.label,l.type[M],l.size[M]))}}}const S=new gi;c.length>0&&S.setAttribute("position",new zn(c,3)),f.length>0&&S.setAttribute("normal",new zn(f,3)),m.length>0&&S.setAttribute("color",new zn(m,3)),p.length>0&&S.setAttribute("intensity",new zn(p,1)),h.length>0&&S.setAttribute("label",new aE(h,1)),S.computeBoundingSphere();const g=new Nx({size:.005});return m.length>0&&(g.vertexColors=!0),new dE(S,g)}}const nu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Yr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const R2=new Up(-1,1,1,-1,0,1);class w2 extends gi{constructor(){super(),this.setAttribute("position",new zn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zn([0,2,0,0,2,0],2))}}const C2=new w2;class xu{constructor(e){this._mesh=new ki(C2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,R2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class D2 extends Yr{constructor(e,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,e instanceof An?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=sl.clone(e.uniforms),this.material=new An({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new xu(this.material)}render(e,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ov extends Yr{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,s){const l=e.getContext(),c=e.state;c.buffers.color.setMask(!1),c.buffers.depth.setMask(!1),c.buffers.color.setLocked(!0),c.buffers.depth.setLocked(!0);let f,m;this.inverse?(f=0,m=1):(f=1,m=0),c.buffers.stencil.setTest(!0),c.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),c.buffers.stencil.setFunc(l.ALWAYS,f,4294967295),c.buffers.stencil.setClear(m),c.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),c.buffers.color.setLocked(!1),c.buffers.depth.setLocked(!1),c.buffers.color.setMask(!0),c.buffers.depth.setMask(!0),c.buffers.stencil.setLocked(!1),c.buffers.stencil.setFunc(l.EQUAL,1,4294967295),c.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),c.buffers.stencil.setLocked(!0)}}class N2 extends Yr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class U2{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const s=e.getSize(new at);this._width=s.width,this._height=s.height,i=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new D2(nu),this.copyPass.material.blending=ta,this.timer=new AE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,c=this.passes.length;l<c;l++){const f=this.passes[l];if(f.enabled!==!1){if(f.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),f.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),f.needsSwap){if(s){const m=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(m.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),p.setFunc(m.EQUAL,1,4294967295)}this.swapBuffers()}Ov!==void 0&&(f instanceof Ov?s=!0:f instanceof N2&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let c=0;c<this.passes.length;c++)this.passes[c].setSize(s,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Xc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class L2 extends Yr{constructor(){super(),this.isOutputPass=!0,this.uniforms=sl.clone(Xc.uniforms),this.material=new Px({name:Xc.name,uniforms:this.uniforms,vertexShader:Xc.vertexShader,fragmentShader:Xc.fragmentShader}),this._fsQuad=new xu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Nt.getTransfer(this._outputColorSpace)===Vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mp?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_p?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class O2 extends Yr{constructor(e,i,s=null,l=null,c=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=c,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ut}render(e,i,s){const l=e.autoClear;e.autoClear=!1;let c,f;this.overrideMaterial!==null&&(f=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(c=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(c),this.overrideMaterial!==null&&(this.scene.overrideMaterial=f),e.autoClear=l}}const P2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class kr extends Yr{constructor(e,i=1,s,l){super(),this.strength=i,this.radius=s,this.threshold=l,this.resolution=e!==void 0?new at(e.x,e.y):new at(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let c=Math.round(this.resolution.x/2),f=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(c,f,{type:Hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let _=0;_<this.nMips;_++){const S=new Ln(c,f,{type:Hn,depthBuffer:!1});S.texture.name="UnrealBloomPass.h"+_,S.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(S);const g=new Ln(c,f,{type:Hn,depthBuffer:!1});g.texture.name="UnrealBloomPass.v"+_,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),c=Math.round(c/2),f=Math.round(f/2)}const m=P2;this.highPassUniforms=sl.clone(m.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new An({uniforms:this.highPassUniforms,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader}),this.separableBlurMaterials=[];const p=[6,10,14,18,22];c=Math.round(this.resolution.x/2),f=Math.round(this.resolution.y/2);for(let _=0;_<this.nMips;_++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[_])),this.separableBlurMaterials[_].uniforms.invSize.value=new at(1/c,1/f),c=Math.round(c/2),f=Math.round(f/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new se(1,1,1),new se(1,1,1),new se(1,1,1),new se(1,1,1),new se(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=sl.clone(nu.uniforms),this.blendMaterial=new An({uniforms:this.copyUniforms,vertexShader:nu.vertexShader,fragmentShader:nu.fragmentShader,premultipliedAlpha:!0,blending:Sh,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new Dp,this._fsQuad=new xu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,i){let s=Math.round(e/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let c=0;c<this.nMips;c++)this.renderTargetsHorizontal[c].setSize(s,l),this.renderTargetsVertical[c].setSize(s,l),this.separableBlurMaterials[c].uniforms.invSize.value=new at(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(e,i,s,l,c){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const f=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),c&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let m=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this._fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=m.texture,this.separableBlurMaterials[p].uniforms.direction.value=kr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[p]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=kr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[p]),e.clear(),this._fsQuad.render(e),m=this.renderTargetsVertical[p];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,c&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=f}_getSeparableBlurMaterial(e){const i=[],s=e/3;for(let f=0;f<e;f++)i.push(.39894*Math.exp(-.5*f*f/(s*s))/s);const l=[],c=[];for(let f=1;f<e;f+=2){const m=i[f],p=f+1<e?i[f+1]:0,h=m+p;l.push((f*m+(f+1)*p)/h),c.push(h)}return new An({defines:{KERNEL_PAIRS:l.length},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:l},gaussianWeights:{value:c}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new An({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}kr.BlurDirectionX=new at(1,0);kr.BlurDirectionY=new at(0,1);const F2=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4,I2=r=>r<=.0031308?12.92*r:1.055*r**(1/2.4)-.055;function B2(r){return r.map(({pos:e,hex:i})=>{const s=parseInt(i.slice(1),16),l=[(s>>16&255)/255,(s>>8&255)/255,(s&255)/255];return[e,l]})}function z2(r){const[e,i,s]=r.map(F2),l=Math.cbrt(.4122214708*e+.5363325363*i+.0514459929*s),c=Math.cbrt(.2119034982*e+.6806995451*i+.1073969566*s),f=Math.cbrt(.0883024619*e+.2817188376*i+.6299787005*s);return[.2104542553*l+.793617785*c-.0040720468*f,1.9779984951*l-2.428592205*c+.4505937099*f,.0259040371*l+.7827717662*c-.808675766*f]}function H2(r,e,i){const s=e*Math.cos(i),l=e*Math.sin(i),c=(r+.3963377774*s+.2158037573*l)**3,f=(r-.1055613458*s-.0638541728*l)**3,m=(r-.0894841775*s-1.291485548*l)**3;return[4.0767416621*c-3.3077115913*f+.2309699292*m,-1.2684380046*c+2.6097574011*f-.3413193965*m,-.0041960863*c-.7034186147*f+1.707614701*m]}function G2(r,e){return r.map(([i,s])=>{const[l,c,f]=z2(s),m=H2(l,Math.hypot(c,f)*e,Math.atan2(f,c)).map(p=>I2(Math.min(1,Math.max(0,p))));return[i,m]})}function k2(){try{const r=document.createElement("canvas");return!!(r.getContext("webgl2",{failIfMajorPerformanceCaveat:!1})||r.getContext("webgl",{failIfMajorPerformanceCaveat:!1}))}catch{return!1}}function V2(r,e,i){const l=i*(e.max.y-e.min.y),c=e.max.y-l,f=new Float32Array(48).fill(1/0),m=new Float32Array(48).fill(-1/0);for(let h=0;h<r.length;h+=3){if(r[h+1]<c)continue;const _=Math.min(47,Math.floor((r[h+1]-c)/l*48));f[_]=Math.min(f[_],r[h]),m[_]=Math.max(m[_],r[h])}const p=[];for(let h=0;h<48;h++)f[h]<=m[h]&&p.push((f[h]+m[h])/2);return p.sort((h,_)=>h-_),p[p.length>>1]??0}async function X2(r,e){const{geometry:i}=await new A2().loadAsync(r);i.rotateX(Math.PI),i.rotateY(e.faceYaw),i.rotateX(e.facePitch),i.computeBoundingBox();const s=i.boundingBox;if(!s)throw new Error("PCD geometry missing bounding box");const l=s.getCenter(new se),c=i.getAttribute("position");l.x=V2(c.array,s,e.headShare),i.translate(-l.x,-l.y,-l.z);const f=new Float32Array(c.array);return i.dispose(),f}const ch=r=>r.toFixed(4);function Pv(r,e){const i=l=>`vec3(${l.map(ch).join(", ")})`,s=e.slice(1).map(([l,c],f)=>`  c = mix(c, ${i(c)}, clamp((t - ${ch(e[f][0]/100)}) / ${ch((l-e[f][0])/100)}, 0., 1.));`).join(`
`);return`vec3 ${r}(float t){
  vec3 c = ${i(e[0][1])};
${s}
  return c;
}`}function W2(r,e){const i=B2(e.goldenStops),s=G2(i,e.saturation);return new An({uniforms:r,side:$i,vertexShader:`
attribute vec3 aHome;
attribute vec2 aRef;
uniform sampler2D uState, uFlow;
uniform vec2 uViewport, uOrigin, uCenter;
uniform float uUnits, uSize, uStreak, uSpan, uRadius, uScatter, uTime;
varying float vTail, vFade, vInk, vDrop;
varying vec2 vNdc;
varying vec3 vGrad, vTouched;
${Pv("ramp",s)}
${Pv("touched",i)}
void main(){
  vec4 st = texture2D(uState, aRef);
  vec3 r = fract(sin(vec3(dot(aRef, vec2(12.9898, 78.233)), dot(aRef, vec2(39.3468, 11.135)), dot(aRef, vec2(73.156, 52.235)))) * vec3(43758.5453, 24634.6345, 9631.7453));
  float k = uScatter * uScatter;
  vec3 fling = normalize(r - .5 + 1e-3) * (.35 + .65 * r.x) * ${e.scatter.toFixed(3)};
  vec3 drift = vec3(sin(uTime * .7 + r.y * 6.2832), cos(uTime * .6 + r.z * 6.2832), 0.) * ${e.drift.toFixed(3)};
  vDrop = step(1. - uScatter * ${e.dustRatio.toFixed(2)}, r.z);
  vec3 p = aHome + vec3(st.xy * uUnits, 0.) + (fling + drift) * k;
  mat4 mvp = projectionMatrix * modelViewMatrix;
  vec4 c = mvp * vec4(p, 1.);
  vec4 c2 = c + mvp * vec4(st.zw * uUnits, 0., 0.);
  vec2 v = (c2.xy / c2.w - c.xy / c.w) * .5 * uViewport;
  float sp = length(v);
  vec2 dir = sp > 1e-3 ? v / sp : vec2(1., 0.);
  float len = min(sp * 1.25, 18.) * uStreak;
  float h = uSize * (1. + uScatter * ${e.dustSize.toFixed(2)}) / (2. * c.w) * .5 * uViewport.y;
  vFade = smoothstep(0., 1.5, len);
  vec2 axis = normalize(mix(vec2(1., 0.), dir * sign(dir.x + 1e-6), vFade));
  vec2 lc = position.xy * vec2(h + len * .5, h);
  vec2 off = axis * lc.x + vec2(-axis.y, axis.x) * lc.y - dir * len * .5;
  vTail = (dot(off, -dir) - h) / max(len, 1e-3);
  c.xy += off / (.5 * uViewport) * c.w;
  gl_Position = c;
  vNdc = c.xy / c.w;

  float t = distance(aHome.xy, uCenter) / uRadius;
  vGrad = ramp(t);
  vTouched = touched(t);
  vInk = clamp(texture2D(uFlow, clamp((p.xy - uOrigin) / uSpan, 0., 1.)).w, 0., 1.);
}`,fragmentShader:`
uniform float uGrain, uDim, uHeadR;
uniform vec2 uHead, uViewport;
varying float vTail, vFade, vInk, vDrop;
varying vec2 vNdc;
varying vec3 vGrad, vTouched;
float hash(vec2 p, vec2 k, float m){ return fract(sin(dot(p, k)) * m); }
vec3 overlay(vec3 b, vec3 s){ return mix(2. * b * s, 1. - 2. * (1. - b) * (1. - s), step(.5, b)); }
vec3 linear(vec3 c){ return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
void main(){
  if (vDrop > .5 || clamp(vTail, 0., 1.) * .55 * vFade > hash(gl_FragCoord.xy, vec2(12.9898, 78.233), 43758.5453)) discard;
  vec3 col = mix(vGrad, vTouched, vInk * ${e.touchStrength.toFixed(2)});
  col = mix(col, overlay(col, vec3(hash(gl_FragCoord.xy, vec2(39.3468, 11.135), 24634.6345))), uGrain);
  float r = length((vNdc - uHead) * vec2(uViewport.x / uViewport.y, 1.)) / uHeadR;
  float edge = smoothstep(.3, 1.3, r);
  float dir = -clamp(uHead.x / .3, -1., 1.);
  float side = smoothstep(-.2, 1., dir * (vNdc.x - uHead.x));
  col *= (1. - uDim * ${e.veilFace.toFixed(2)}) * (1. - uDim * ${e.veilEdge.toFixed(2)} * edge) * (1. - uDim * ${e.veilSide.toFixed(2)} * side);
  gl_FragColor = vec4(linear(col), 1.);
  #include <colorspace_fragment>
}`})}function Fv(r){r.dataset.webglFallback="true";const e={fallback:!0,renderer:null,scene:null,camera:null,rig:null,points:null,uniforms:null,bloom:null,ready:null,home:null,pointCount:0,box:null,texSide:0,head:new se(0,Bs.cloud.headY,0),unitsPerPx:0,localPerPx:0,heroY:0,pose:null,headNdc:new at,headPx:{w:0,h:0},onPlace:null,stageBox:{s:1,tx:0,ty:0},framed:!1,render:()=>{},place:()=>{},dispose:()=>{delete r.dataset.webglFallback}};return e.ready=Promise.resolve(e),e}function q2(r,e=Bs.cloud,i){if(!k2())return i?.(),Fv(r);let s;try{s=new T2({antialias:!1,alpha:!0})}catch{return i?.(),Fv(r)}delete r.dataset.webglFallback,s.setPixelRatio(Math.min(window.devicePixelRatio,2)),s.setClearColor(0,0),r.appendChild(s.domElement);const l=new Jb,c=new wi(e.fov,1,.01,40),f=new jo;f.rotation.order="YXZ",l.add(f);const m=new mu(new Float32Array(4),1,1,Yn,ni);m.needsUpdate=!0;const p={uState:{value:m},uFlow:{value:m},uOrigin:{value:new at},uSpan:{value:1},uUnits:{value:1},uSize:{value:e.pointSize},uStreak:{value:e.streak},uViewport:{value:new at(1,1)},uCenter:{value:new at(0,e.headY)},uRadius:{value:e.radius},uGrain:{value:e.grain},uScatter:{value:0},uDim:{value:0},uHead:{value:new at},uHeadR:{value:1},uTime:{value:0}};let h=!1;const _=new Ln(1,1,{type:Hn}),S=new U2(s,_),g=new kr(new at(1,1),e.glowStrength,e.glowRadius,e.glowThreshold),v=g.compositeMaterial;v.fragmentShader=v.fragmentShader.replace("vec3 bloom = 3.0 * bloomStrength * (","vec3 bloom = 3.0 * (").replace("float bloomAlpha",`float lum = max( dot( bloom, vec3( .2126, .7152, .0722 ) ), 1e-5 );
       bloom = bloomStrength * bloom * ( pow( lum, ${e.glowGamma.toFixed(2)} ) / lum );
       float bloomAlpha`),v.needsUpdate=!0;const y=()=>s.getPixelRatio();if(typeof g._getSeparableBlurMaterial=="function"){const V=[3,5,7,9,11];g.separableBlurMaterials.forEach((F,H)=>{F.dispose(),g.separableBlurMaterials[H]=g._getSeparableBlurMaterial(V[H])})}const w=new at(1,1);g.highPassUniforms.uSrc={value:w},g.materialHighPassFilter.fragmentShader=g.materialHighPassFilter.fragmentShader.replace("uniform sampler2D tDiffuse;",`uniform sampler2D tDiffuse;
uniform vec2 uSrc;`).replace("vec4 texel = texture2D( tDiffuse, vUv );",`vec4 texel = .25 * ( texture2D( tDiffuse, vUv + uSrc * vec2( -1., -1. ) ) + texture2D( tDiffuse, vUv + uSrc * vec2( 1., -1. ) )
         + texture2D( tDiffuse, vUv + uSrc * vec2( -1., 1. ) ) + texture2D( tDiffuse, vUv + uSrc * vec2( 1., 1. ) ) );`),g.materialHighPassFilter.needsUpdate=!0;const x=g.setSize.bind(g);g.setSize=(V,F)=>{const H=y();x(Math.round(V/H),Math.round(F/H)),w.set(H/2/V,H/2/F)};const M=new L2;M.material.fragmentShader=M.material.fragmentShader.replace(/#ifdef SRGB_TRANSFER[\s\S]*?#endif/,V=>`${V}
gl_FragColor.a = max( gl_FragColor.a, max( gl_FragColor.r, max( gl_FragColor.g, gl_FragColor.b ) ) );`),S.addPass(new O2(l,c)),S.addPass(g),S.addPass(M);const U=new se,B=new se,A=new se,L=new at;let D=[0,0,0],P=0;function T(){h||G.fallback||S.render()}function I(V,F=[0,0,0],H=0){if(G.pose=V,D=F,P=H,!G.box)return;const{x:le,y:ne,scale:ie,yaw:N,pitch:Q,roll:pe}=V;f.scale.setScalar(ie),f.rotation.set(Q+F[0]*H,N+F[1]*H,pe+F[2]*H),B.copy(U).multiplyScalar(ie).applyEuler(f.rotation);const Ee=(c.position.z-B.z)*Math.tan(G_.degToRad(e.fov/2));f.position.set(le*Ee*c.aspect-B.x,ne*Ee-B.y,0),f.rotation.set(Q+F[0],N+F[1],pe+F[2]),f.updateMatrixWorld(),G.localPerPx=G.unitsPerPx/ie,p.uUnits.value=G.localPerPx,p.uSize.value=e.pointSize*ie,G.points&&(A.copy(G.head),G.points.localToWorld(A).project(c),G.headNdc.set(A.x,A.y),G.headPx.w=L.x*ie/G.unitsPerPx,G.headPx.h=L.y*ie/G.unitsPerPx,p.uHead.value.copy(G.headNdc),p.uHeadR.value=Math.max(G.headPx.h/r.clientHeight,.001)),G.onPlace?.()}function Y(){const V=G.box;if(!V||!r.clientHeight)return;const F=V.getSize(new se),H=Math.max(F.y/e.size,F.x/(e.wide*c.aspect));c.position.set(0,0,H/2/Math.tan(G_.degToRad(e.fov/2))),c.lookAt(0,0,0),U.set(0,e.headY-V.min.y,0),G.heroY=(-H/2-e.bleed*H+U.y)/(H/2),G.unitsPerPx=H/r.clientHeight,document.documentElement.style.setProperty("--bust-top",`${((1+e.bleed-F.y/H)*100).toFixed(2)}%`),I(G.pose||{x:0,y:G.heroY,scale:1,yaw:0,pitch:0,roll:0},D,P)}function X(){if(h||G.fallback)return;const V=r.clientWidth,F=r.clientHeight;!V||!F||(s.setSize(V,F,!1),S.setPixelRatio(s.getPixelRatio()),S.setSize(V,F),c.aspect=V/F,c.updateProjectionMatrix(),p.uViewport.value.set(V,F),Y(),T())}const $=new ResizeObserver(X);$.observe(r);const te=V=>{V.preventDefault(),G.fallback=!0,r.dataset.webglFallback="true",i?.()};s.domElement.addEventListener("webglcontextlost",te);const G={fallback:!1,renderer:s,scene:l,camera:c,rig:f,points:null,uniforms:p,bloom:g,ready:null,home:null,pointCount:0,box:null,texSide:0,head:new se(0,e.headY,0),unitsPerPx:0,localPerPx:0,heroY:0,pose:null,headNdc:new at,headPx:{w:0,h:0},onPlace:null,stageBox:{s:1,tx:0,ty:0},framed:!1,render:T,place:I,dispose(){h||(h=!0,$.disconnect(),s.domElement.removeEventListener("webglcontextlost",te),G.points&&(G.points.geometry.dispose(),G.points.material.dispose()),m.dispose(),g.dispose(),_.dispose(),S.dispose(),s.dispose(),s.domElement.remove())}};return X(),G.ready=X2(e.modelUrl,e).then(V=>{if(h)return G;const F=V.length/3;G.home=V,G.pointCount=F,G.box=new Wr().setFromArray(V);const H=G.box.max.y,le=e.headY-(H-e.headY);let ne=1/0,ie=-1/0;for(let Ee=1;Ee<V.length;Ee+=3)V[Ee]<le||(ne=Math.min(ne,V[Ee-1]),ie=Math.max(ie,V[Ee-1]));L.set(ie-ne,H-le),G.texSide=2**Math.ceil(Math.log2(Math.sqrt(F)));const N=new bE;N.setAttribute("position",new zn([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),N.setIndex([0,1,2,2,1,3]),N.setAttribute("aHome",new nv(V,3));const Q=new Float32Array(F*2),pe=G.texSide;for(let Ee=0;Ee<F;Ee++)Q[Ee*2]=(Ee%pe+.5)/pe,Q[Ee*2+1]=(Math.floor(Ee/pe)+.5)/pe;return N.setAttribute("aRef",new nv(Q,2)),N.instanceCount=F,G.points=new ki(N,W2(p,e)),G.points.frustumCulled=!1,G.points.position.y=-G.box.min.y,f.add(G.points),X(),G}).catch(()=>(h||(G.fallback=!0,r.dataset.webglFallback="true",i?.()),G)),G}class Y2{constructor(e,i,s){this.variables=[],this.currentTextureIndex=0;let l=ni;const c={passThruTexture:{value:null}},f=h(S(),c),m=new xu(f);this.setDataType=function(g){return l=g,this},this.addVariable=function(g,v,y){const w=this.createShaderMaterial(v),x={name:g,initialValueTexture:y,material:w,dependencies:null,renderTargets:[],wrapS:null,wrapT:null,minFilter:fn,magFilter:fn};return this.variables.push(x),x},this.setVariableDependencies=function(g,v){g.dependencies=v},this.init=function(){if(s.capabilities.maxVertexTextures===0)return"No support for vertex shader textures.";for(let g=0;g<this.variables.length;g++){const v=this.variables[g];v.renderTargets[0]=this.createRenderTarget(e,i,v.wrapS,v.wrapT,v.minFilter,v.magFilter),v.renderTargets[1]=this.createRenderTarget(e,i,v.wrapS,v.wrapT,v.minFilter,v.magFilter),this.renderTexture(v.initialValueTexture,v.renderTargets[0]),this.renderTexture(v.initialValueTexture,v.renderTargets[1]);const y=v.material,w=y.uniforms;if(v.dependencies!==null)for(let x=0;x<v.dependencies.length;x++){const M=v.dependencies[x];if(M.name!==v.name){let U=!1;for(let B=0;B<this.variables.length;B++)if(M.name===this.variables[B].name){U=!0;break}if(!U)return"Variable dependency not found. Variable="+v.name+", dependency="+M.name}w[M.name]={value:null},y.fragmentShader=`
uniform sampler2D `+M.name+`;
`+y.fragmentShader}}return this.currentTextureIndex=0,null},this.compute=function(){const g=this.currentTextureIndex,v=this.currentTextureIndex===0?1:0;for(let y=0,w=this.variables.length;y<w;y++){const x=this.variables[y];if(x.dependencies!==null){const M=x.material.uniforms;for(let U=0,B=x.dependencies.length;U<B;U++){const A=x.dependencies[U];M[A.name].value=A.renderTargets[g].texture}}this.doRenderTarget(x.material,x.renderTargets[v])}this.currentTextureIndex=v},this.getCurrentRenderTarget=function(g){return g.renderTargets[this.currentTextureIndex]},this.getAlternateRenderTarget=function(g){return g.renderTargets[this.currentTextureIndex===0?1:0]},this.dispose=function(){m.dispose();const g=this.variables;for(let v=0;v<g.length;v++){const y=g[v];y.initialValueTexture&&y.initialValueTexture.dispose();const w=y.renderTargets;for(let x=0;x<w.length;x++)w[x].dispose();y.material.dispose()}};function p(g){g.defines.resolution="vec2( "+e.toFixed(1)+", "+i.toFixed(1)+" )"}this.addResolutionDefine=p;function h(g,v){v=v||{};const y=new An({name:"GPUComputationShader",uniforms:v,vertexShader:_(),fragmentShader:g});return p(y),y}this.createShaderMaterial=h,this.createRenderTarget=function(g,v,y,w,x,M){return g=g||e,v=v||i,y=y||Hi,w=w||Hi,x=x||fn,M=M||fn,new Ln(g,v,{wrapS:y,wrapT:w,minFilter:x,magFilter:M,format:Yn,type:l,depthBuffer:!1})},this.createTexture=function(){const g=new Float32Array(e*i*4),v=new mu(g,e,i,Yn,ni);return v.needsUpdate=!0,v},this.renderTexture=function(g,v){c.passThruTexture.value=g,this.doRenderTarget(f,v),c.passThruTexture.value=null},this.doRenderTarget=function(g,v){const y=s.getRenderTarget(),w=s.xr.enabled,x=s.shadowMap.autoUpdate;s.xr.enabled=!1,s.shadowMap.autoUpdate=!1,m.material=g,s.setRenderTarget(v),m.render(s),m.material=f,s.xr.enabled=w,s.shadowMap.autoUpdate=x,s.setRenderTarget(y)};function _(){return`void main()	{

	gl_Position = vec4( position, 1.0 );

}
`}function S(){return`uniform sampler2D passThruTexture;

void main() {

	vec2 uv = gl_FragCoord.xy / resolution.xy;

	gl_FragColor = texture2D( passThruTexture, uv );

}
`}}}const K2=.5,j2=150,Z2=1,Q2=.6,J2=1.2,$2=.15,ew=110,tw=.97,nw=`
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y);
}
vec2 curl(vec2 p){
  const float e = .35;
  float a = vnoise(p + vec2(0., e)) - vnoise(p - vec2(0., e));
  float b = vnoise(p + vec2(e, 0.)) - vnoise(p - vec2(e, 0.));
  return vec2(a, -b) / (2. * e);
}`,iw=`
uniform vec2 uMouse, uVel, uOrigin;
uniform float uSpan, uUnits, uRadius, uPresence, uDecay, uInkRadius, uInkDecay;
void main(){
  vec2 uv = gl_FragCoord.xy / resolution.xy, texel = 1. / resolution.xy;
  vec2 suv = uv - texture2D(flow, uv).xy * texel * 2.5;
  vec4 c = texture2D(flow, suv) * .52
    + .12 * (texture2D(flow, suv + vec2(texel.x, 0.)) + texture2D(flow, suv - vec2(texel.x, 0.))
           + texture2D(flow, suv + vec2(0., texel.y)) + texture2D(flow, suv - vec2(0., texel.y)));
  vec2 v = c.xy;
  float p = c.z;
  vec2 d = (uOrigin + uv * uSpan - uMouse) / uUnits;
  float f = exp(-dot(d, d) / (uRadius * uRadius)) * uPresence;
  v += uVel * f * .22;
  p = max(p, f * clamp(length(uVel) * 2.5, 0., 1.));
  v *= uDecay;
  p *= uDecay;
  v = sign(v) * max(abs(v) - 1.2 / 127., 0.);
  p = max(p - 1.2 / 255., 0.);
  float ink = max(max(c.w * uInkDecay - .002, 0.), exp(-dot(d, d) / (uInkRadius * uInkRadius)) * uPresence);
  gl_FragColor = vec4(clamp(v, -1., 1.), p, ink);
}`,aw=`
uniform sampler2D uHome;
uniform vec2 uMouse, uOrigin;
uniform float uSpan, uUnits, uRadius, uPresence, uStrength, uSpread, uTurb, uReturn, uTime, uDt;
${nw}
void main(){
  vec2 uv = gl_FragCoord.xy / resolution.xy;
  vec4 hm = texture2D(uHome, uv);
  if (hm.w <= 0.) { gl_FragColor = vec4(0.); return; }
  vec4 st = texture2D(state, uv);
  vec2 off = st.xy, vel = st.zw;
  float sd = hm.z, light = .45 + sd * 1.1;

  vec2 p = hm.xy / uUnits + off;
  vec4 fl = texture2D(flow, clamp((hm.xy + off * uUnits - uOrigin) / uSpan, 0., 1.));
  vec2 toM = p - uMouse / uUnits;
  float r2 = dot(toM, toM);
  float f = exp(-r2 / (uRadius * uRadius)) * uPresence;
  vec2 n = toM * inversesqrt(r2 + 1.);
  float e = clamp(fl.z * 2. + f, 0., 1.);

  vec2 acc = n * f * 1.25 * uStrength * uSpread * light;
  acc += vec2(-n.y, n.x) * f * 1.45 * uStrength * uSpread * (.4 + sd);
  acc += (fl.xy * 42. * uSpread * light - vel) * e * .08;
  vec2 q = p * .0095 + vec2(uTime * .35, -uTime * .2);
  acc += (curl(q) + .5 * curl(q * 2.3 + 7.1)) * e * 1.2 * uSpread * uTurb * light;
  acc -= off * (.006 + .02 * uReturn) * (.65 + sd * .7);

  vel += acc * uDt;
  vel *= pow(mix(.93, .955, e), uDt);
  off += vel * uDt;
  if (dot(off, off) < .0004 && dot(vel, vel) < .0004) { off = vec2(0.); vel = vec2(0.); }
  gl_FragColor = vec4(off, vel);
}`;function sw(r){const{renderer:e,home:i,box:s,texSide:l,uniforms:c}=r;if(!e||!i||!s||!c||!l)return null;const f=new Y2(l,l,e);f.setDataType(Hn);const m=new Float32Array(l*l*4);for(let x=0,M=i.length/3;x<M;x++)m.set([i[x*3],i[x*3+1],Math.random(),1],x*4);const p=new mu(m,l,l,Yn,ni);p.needsUpdate=!0;const h=Math.max(s.max.x-s.min.x,s.max.y-s.min.y)+2*$2,_={uMouse:{value:new at},uVel:{value:new at},uOrigin:{value:new at((s.min.x+s.max.x-h)/2,(s.min.y+s.max.y-h)/2)},uSpan:{value:h},uUnits:{value:1},uRadius:{value:j2},uPresence:{value:0},uDecay:{value:1},uInkRadius:{value:ew},uInkDecay:{value:1},uHome:{value:p},uStrength:{value:K2},uSpread:{value:Z2},uTurb:{value:Q2},uReturn:{value:J2},uTime:{value:0},uDt:{value:1}},S=f.addVariable("flow",iw,f.createTexture()),g=f.addVariable("state",aw,f.createTexture());if(S.minFilter=S.magFilter=Un,f.setVariableDependencies(S,[S]),f.setVariableDependencies(g,[g,S]),Object.assign(S.material.uniforms,_),Object.assign(g.material.uniforms,_),f.init())return p.dispose(),null;const y=()=>{c.uState.value=f.getCurrentRenderTarget(g).texture,c.uFlow.value=f.getCurrentRenderTarget(S).texture};c.uOrigin.value.copy(_.uOrigin.value),c.uSpan.value=h,y();const w=f.createTexture();return{step(x,M,U,B,A,L,D){_.uMouse.value.set(M,U),_.uVel.value.set(B,A),_.uPresence.value=L,_.uUnits.value=r.localPerPx,_.uDecay.value=Math.pow(.968,x),_.uInkDecay.value=Math.pow(tw,x),_.uDt.value=x,_.uTime.value=D,f.compute(),y()},reset(){for(const x of[S,g])for(const M of x.renderTargets)f.renderTexture(w,M);y()},measure(){const x=P=>{const T=new Uint16Array(l*l*4);return e.readRenderTargetPixels(f.getCurrentRenderTarget(P),0,0,l,l,T),T},M=nE.fromHalfFloat,U=x(g),B=x(S);let A=0,L=0,D=0;for(let P=0;P<U.length;P+=4){const T=Math.hypot(M(U[P]),M(U[P+1]));T>A&&(A=T),T>.5&&L++,D=Math.max(D,M(B[P+3]))}return{maxOffsetPx:Math.round(A*10)/10,moved:L,maxInk:Math.round(D*1e3)/1e3}},dispose(){p.dispose(),w.dispose(),f.dispose()}}}const uh={k:30,c:11},rw={k:26,c:10},Iv={k:10,c:6},ow=.035,lw=.05,cw=.07,uw=.04,fh=.41,Bv=.6,fw=-.35,dw=.3,hw=.18,zv={k:110,c:15},pw={k:45,c:9},Hv={k:18,c:8},Wc=.1,Gv=.22,mw=.1,gw=.035,kv=40,qc=270,_w=1500,vw=.25,xw=1/240,Bn=()=>({x:0,v:0,t:0}),Ii=(r,e,i)=>Math.max(e,Math.min(i,r)),dh=(r,e)=>1-Math.pow(1-r,e);function Bi(r,{k:e,c:i},s,l){const c=Math.ceil(s/xw),f=c>0?s/c:0;for(let m=0;m<c;m++)r.v+=(e*(r.t-r.x)-i*r.v)*f,r.x+=r.v*f;return Math.abs(r.t-r.x)<l&&Math.abs(r.v)<l*10?(r.x=r.t,r.v=0,!1):!0}function Sw(r,e){const{camera:i,rig:s,points:l,head:c,box:f,render:m,uniforms:p}=r;if(r.fallback||!i||!s||!l||!f||!p)return null;const h=window.matchMedia("(hover: hover) and (pointer: fine)"),_=window.matchMedia("(prefers-reduced-motion: reduce)"),S=()=>h.matches&&!_.matches,g=Bn(),v=Bn(),y=Bn();let w=!1,x=0,M=0,U=0,B=0,A=0,L=0;const D={x:Bn(),y:Bn(),scale:Bn(),yaw:Bn(),pitch:Bn(),roll:Bn()},P=Bn(),T=Bn(),I=Bn(),Y=Bn(),X=Bn();function $(){const Z=e.at(window.scrollY,r.heroY);for(const ye of Object.keys(D))D[ye].t=Z.pose[ye];P.t=_.matches?0:Z.scatter,T.t=Z.hero,I.t=Z.dim}function te(){$();for(const Z of[...Object.values(D),P,T,I])Z.x=Z.t,Z.v=0}const G=Bn(),V=Bn();G.x=G.t=c.x,V.x=V.t=c.y;let F,H=0,le=0,ne=!0,ie=0,N=0,Q=qc,pe=0;const Ee=new at,we=new at,Pe={left:0,top:0,width:1,height:1},ae=()=>{const{s:Z,tx:ye,ty:Oe}=r.stageBox,Le=window.innerWidth,Ne=window.innerHeight;Pe.width=Math.max(1,Le*Z),Pe.height=Math.max(1,Ne*Z),Pe.left=(Le-Pe.width)/2+ye,Pe.top=(Ne-Pe.height)/2+Oe};ae();const ve=new Cp,Ce=new ln,et=new se;function Se(Z,ye){return i.updateMatrixWorld(),ve.origin.setFromMatrixPosition(i.matrixWorld),ve.direction.set((Z-Pe.left)/Pe.width*2-1,-((ye-Pe.top)/Pe.height)*2+1,.5).unproject(i).sub(ve.origin).normalize(),ve}const qe=new se,Mt=new Qi(new se(0,0,1),-fh);function tt(){const Z=T.x;let ye=g.t/(Z||1),Oe=v.t/(Z||1);qe.copy(c).add(l.position).add(s.position),Se(x,M).intersectPlane(Mt,et)&&(ye=Ii(Math.atan2(et.x-qe.x,fh),-Bv,Bv),Oe=Ii(Math.atan2(qe.y-et.y,fh),fw,dw)),g.t=Z*ye,v.t=Z*Oe,y.t=-g.t*hw,Y.t=Ii(x/Math.max(1,window.innerWidth)*2-1,-1,1),X.t=Ii(1-M/Math.max(1,window.innerHeight)*2,-1,1)}function rt(){tt(),Be()}const bt=new Qi(new se(0,0,1),0),lt=(Z,ye)=>Se(Z,ye).applyMatrix4(Ce.copy(l.matrixWorld).invert()).intersectPlane(bt,et);function ot(Z){if(!F)return!1;const ye=Ii(Z*60,.25,3);if(N&&performance.now()-pe>_w&&(N=0),H+=(x-H)*dh(Gv,ye),le+=(M-le)*dh(Gv,ye),ie+=(N-ie)*dh(N>ie?mw:gw,ye),ie<.001&&!N&&(ie=0),Q=ie>0?0:Q+ye,Q>=qc)return!1;const Oe=lt(H,le);if(Oe){const Le=r.localPerPx||1,Ne=ne?0:Ii((Oe.x-Ee.x)/Le/ye,-60,60),je=ne?0:Ii((Oe.y-Ee.y)/Le/ye,-60,60);we.x+=(Ne-we.x)*.5,we.y+=(je-we.y)*.5,Ee.set(Oe.x,Oe.y),ne=!1}return A+=ye/60*(1+ie*1.6),F.step(ye,Ee.x,Ee.y,Ii(we.x/kv,-1,1),Ii(we.y/kv,-1,1),ie,A),!0}function Pt(Z){L+=Z,ae(),$();let ye=!1;if(_.matches)te();else{for(const On of Object.keys(D))ye=Bi(D[On],uh,Z,1e-4)||ye;const Ke=Bi(P,rw,Z,1e-4),kt=Bi(T,uh,Z,1e-4),Lt=Bi(I,uh,Z,1e-4);ye=ye||Ke||kt||Lt}w?tt():Y.t=X.t=0;const Oe=Bi(g,zv,Z,1e-4),Le=Bi(v,zv,Z,1e-4),Ne=Bi(y,pw,Z,1e-4),je=Oe||Le||Ne,nt=Bi(Y,Iv,Z,1e-4),ct=Bi(X,Iv,Z,1e-4),j=nt||ct,De=1-T.x;r.place({x:D.x.x+Y.x*ow*De,y:D.y.x+X.x*lw*De,scale:D.scale.x,yaw:D.yaw.x+Y.x*cw*De,pitch:D.pitch.x-X.x*uw*De,roll:D.roll.x},[v.x,g.x,y.x],De),p.uScatter.value=P.x,p.uDim.value=I.x,p.uTime.value=L;const xe=w?lt(x,M):null;G.t=xe?Ii(xe.x,f.min.x-Wc,f.max.x+Wc):c.x,V.t=xe?Ii(xe.y,f.min.y-Wc,f.max.y+Wc):c.y;const Fe=Bi(G,Hv,Z,1e-5),ze=Bi(V,Hv,Z,1e-5),Ae=Fe||ze;p.uCenter.value.set(G.x,V.x);const Je=F?ot(Z):!1;return m(),!!(ye||j||P.x>.001||je||Ae||Je)}function Zt(Z){const ye=B?Math.min(Math.max((Z-B)/1e3,0),vw):.016666666666666666;B=Z,U=Pt(ye)?window.requestAnimationFrame(Zt):0,U||(B=0)}const Be=()=>{!U&&!document.hidden&&(U=window.requestAnimationFrame(Zt))},ft=()=>{U&&window.cancelAnimationFrame(U),U=0,B=0};function W(){w=!1,N=0,g.t=v.t=y.t=0,Be()}function Et(){ft(),w=!1,ie=N=0,Q=qc,ne=!0;for(const Z of[g,v,y,Y,X])Z.x=Z.v=Z.t=0;G.x=G.t=c.x,V.x=V.t=c.y,G.v=V.v=0,p.uCenter.value.set(c.x,c.y),F?.reset(),te(),Pt(0)}const wt=Z=>{!S()||Z.pointerType==="touch"||(x=Z.clientX,M=Z.clientY,pe=performance.now(),F===void 0&&(F=sw(r)),ie===0&&(H=x,le=M,ne=!0),w=!0,N=1,rt())},z=()=>{w&&rt(),Be()},E=()=>{w&&W()},J=Z=>{w&&!Z.relatedTarget&&W()},ce=()=>{document.hidden?ft():Be()},me=()=>{S()||Et()};window.addEventListener("pointermove",wt,{passive:!0}),window.addEventListener("resize",z,{passive:!0}),window.addEventListener("scroll",Be,{passive:!0}),document.documentElement.addEventListener("pointerleave",E),document.addEventListener("pointerout",J),document.addEventListener("visibilitychange",ce),h.addEventListener("change",me),_.addEventListener("change",me);const Re=Z=>Math.round(Z*1e5)/1e5,Ue=new se,ge=Z=>(s.updateMatrixWorld(),Ue.set(0,Z,0).applyMatrix4(l.matrixWorld).project(i),[Re(Ue.x),Re(Ue.y)]);return te(),Pt(0),{get liquid(){return F},state:()=>({yaw:Re(g.x),pitch:Re(v.x),roll:Re(y.x),targetYaw:Re(g.t),targetPitch:Re(v.t),targetRoll:Re(y.t),presence:Re(ie),cursor:[Re(Ee.x),Re(Ee.y)],glow:[Re(G.x),Re(V.x)],wake:Math.round(Math.hypot(we.x,we.y)*100)/100,settle:Math.round(Math.min(Q,qc)),unitsPerPx:Math.round(r.unitsPerPx*1e7)/1e7,headNdc:ge(c.y),bottomNdc:ge(f.min.y),topNdc:ge(f.max.y),raf:U?1:0,pose:Object.fromEntries(Object.entries(D).map(([Z,ye])=>[Z,Re(ye.x)])),dust:Re(P.x),hero:Re(T.x),dim:Re(I.x),float:[Re(Y.x),Re(X.x)]}),destroy(){ft(),window.removeEventListener("pointermove",wt),window.removeEventListener("resize",z),window.removeEventListener("scroll",Be),document.documentElement.removeEventListener("pointerleave",E),document.removeEventListener("pointerout",J),document.removeEventListener("visibilitychange",ce),h.removeEventListener("change",me),_.removeEventListener("change",me),F?.dispose()}}}const hh=1.7,Vv=.5,Xv=1,Mw=.05,yw=.03,Wv=.45,Wx=.56,bw=28,qv=3.6,Ew=44,Tw=.55,Yv=1.5,Aw=[.06,.5],Rw=[.1,.42],ww=[.2,.44],Cw=.22,Kv={k:26,c:10},Yc={k:16,c:8},jv=-4,ph=[7,20],Zv=[1,.7,1.15,.8,1.2,.6,.9],Qv=1/Wx,Dw=34,Nw=350,Ps=(r,e,i)=>Math.max(e,Math.min(i,r)),Os=(r,[e,i])=>Ps((r-e)/(i-e),0,1),Jv=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,Uw=r=>1-Math.pow(1-r,4),Lw=r=>r>=1?1:1-Math.pow(2,-10*r),mh=r=>r*r*(3-2*r);function Ow(r){const{section:e,stage:i,head:s,header:l,cloud:c}=r;if(!e||!i)return null;const f=window.matchMedia("(prefers-reduced-motion: reduce)"),m=document.documentElement,p=Bs.ground.darkRgb,h=Bs.ground.lightRgb,_=[...e.querySelectorAll(".ow")].map((Se,qe)=>({el:Se,at:Number(Se.dataset.at)||0,outAt:0,drift:Number(Se.dataset.drift)||0,sway:Zv[qe%Zv.length],landed:!1,glassy:!1,css:"",cx:0,cy:0,sx:{x:0,v:0},sy:{x:0,v:0},k:0,c:0}));[..._].sort((Se,qe)=>qe.at-Se.at).forEach((Se,qe,Mt)=>{Se.outAt=qe*(1-Wv)/Math.max(Mt.length-1,1)});const S=_.map(Se=>Se.drift),g=Math.min(...S),v=Math.max(...S);for(const Se of _)Se.k=ph[0]+(ph[1]-ph[0])*((Se.drift-g)/Math.max(v-g,1)),Se.c=2*Math.sqrt(Se.k)*.95;const y=e.querySelector(".minibars"),w=e.querySelector(".composer__text"),x=w?.querySelector("[data-typed]")??null,M=x?.textContent??"";let U=0,B=0,A=0,L=0;const D={x:0,v:0,t:0};let P=0,T=0;const I={x:0,v:0},Y={x:0,v:0};let X=0,$=0;const te=hh+Vv+Xv,G=()=>{D.t=Ps((window.scrollY-B)/Math.max(1,window.innerHeight),0,te)};function V(){B=e.getBoundingClientRect().top+window.scrollY;for(const Se of _)Se.cx=Se.el.offsetLeft+Se.el.offsetWidth/2-window.innerWidth/2,Se.cy=Se.el.offsetTop+Se.el.offsetHeight/2-window.innerHeight/2,Se.css="";G()}function F(Se){if(f.matches)return D.x=D.t,D.v=0,!1;const qe=Math.ceil(Se/(1/240)),Mt=qe>0?Se/qe:0;for(let tt=0;tt<qe;tt++)D.v+=(Kv.k*(D.t-D.x)-Kv.c*D.v)*Mt,D.x+=D.v*Mt;return Math.abs(D.t-D.x)<2e-4&&Math.abs(D.v)<.002?(D.x=D.t,D.v=0,!1):!0}let H=!1;function le(){const Se=H?D.t>yw:D.t>Mw;Se!==H&&(H=Se,m.classList.toggle("is-hero-out",Se))}let ne="",ie="",N="";function Q(){if(!w||!x)return;const Se=w.dataset.type??"";if(window.clearTimeout(U),f.matches){x.textContent=Se,w.classList.remove("is-empty");return}let qe=0;const Mt=()=>{qe+=1,x.textContent=Se.slice(0,qe),w.classList.remove("is-empty"),qe<Se.length&&(U=window.setTimeout(Mt,Dw))};U=window.setTimeout(Mt,Nw)}function pe(Se){y&&Se.contains(y)&&y.classList.add("is-grown"),w&&Se.contains(w)&&Q()}function Ee(Se){y&&Se.contains(y)&&y.classList.remove("is-grown"),w&&x&&Se.contains(w)&&(window.clearTimeout(U),x.textContent=M,w.classList.add("is-empty"))}w?.classList.add("is-empty");function we(){le();const Se=Ps(D.x/hh,0,1),qe=Ps((D.x-hh-Vv)/Xv,0,1),Mt=Jv(Os(Se,Aw))*(1-Jv(qe)),tt=1-(1-Wx)*Mt,rt=Se>0&&qe<1;i.classList.toggle("is-framed",rt);const bt=(X*jv*Mt).toFixed(1),lt=($*jv*Mt).toFixed(1),ot=rt?`translate(${bt}px, ${lt}px) scale(${tt.toFixed(4)})|${(bw*Mt/tt).toFixed(1)}px`:"|";if(c.stageBox.s=rt?tt:1,c.stageBox.tx=rt?Number(bt):0,c.stageBox.ty=rt?Number(lt):0,ot!==ne){ne=ot;const[Be,ft]=ot.split("|");i.style.transform=Be,i.style.borderRadius=ft}c.framed=rt;const Pt=Os(Se,Rw)*(1-Os(qe,[.3,.9])),Zt=Pt>0?`rgb(${h.map((Be,ft)=>Math.round(p[ft]+(Be-p[ft])*Pt)).join(", ")})`:"";if(Zt!==ie&&(ie=Zt,m.style.backgroundColor=Zt),l?.classList.toggle("is-light",Pt>.5),s){const Be=Uw(Os(Se,ww))*(1-mh(Os(qe,[0,.4]))),ft=Be>0?`${Be.toFixed(3)}|translateY(${((1-Be)*24).toFixed(1)}px) scale(${Qv.toFixed(4)})`:`0|scale(${Qv.toFixed(4)})`;if(ft!==N){N=ft;const[W,Et]=ft.split("|");s.style.opacity=W,s.style.transform=Et,s.style.filter=Be>0&&Be<1?`blur(${((1-Be)*10).toFixed(1)}px)`:""}}for(const Be of _){const ft=Os(Se,[Be.at,Be.at+Cw]),W=Os(qe,[Be.outAt,Be.outAt+Wv]),Et=f.matches?ft>0?1:0:Lw(ft),wt=f.matches?W>0?1:0:Math.pow(W,2.2),z=1+(qv-1)*(1-Et+wt),E=Et*(1-W),J=Be.cx*(z-1)+Be.sx.x*Be.drift*E,ce=Be.cy*(z-1)+Be.sy.x*Be.drift*Be.sway*E,me=(f.matches?ft:mh(Ps(ft/.45,0,1)))*(1-(f.matches?W:mh(Ps((W-.3)/.7,0,1)))),Ue=(ft>0&&ft<1||W>0&&W<1)&&!f.matches?Ew*Math.pow((z-1)/(qv-1),Tw):0,ge=f.matches?1:Ps((Yv-z)/(Yv-1),0,1),Z=ge>0;Z!==Be.glassy&&(Be.glassy=Z,Be.el.classList.toggle("has-glass",Z));const ye=`${me.toFixed(3)}|translate(${J.toFixed(1)}px, ${ce.toFixed(1)}px) scale(${z.toFixed(4)})|${Ue>.05?`blur(${Ue.toFixed(1)}px)`:""}|${ge.toFixed(3)}`;if(ye!==Be.css){Be.css=ye;const[Oe,Le,Ne,je]=ye.split("|");Be.el.style.opacity=Oe,Be.el.style.transform=Le,Be.el.style.filter=Ne,Be.el.style.setProperty("--glass",je),Be.el.style.setProperty("--solid",(1-Number(je)).toFixed(3))}ft===1&&!Be.landed?(Be.landed=!0,pe(Be.el)):ft<1&&Be.landed&&(Be.landed=!1,Ee(Be.el))}}function Pe(Se){const qe=L?Math.min(Math.max((Se-L)/1e3,0),.25):.016666666666666666;L=Se,G();const Mt=F(qe);let tt=!1;const rt=Math.ceil(qe/(1/240)),bt=rt>0?qe/rt:0,lt=(ot,Pt,Zt,Be)=>{for(let ft=0;ft<rt;ft++)ot.v+=(Zt*(Pt-ot.x)-Be*ot.v)*bt,ot.x+=ot.v*bt;Math.abs(Pt-ot.x)<.001&&Math.abs(ot.v)<.01?(ot.x=Pt,ot.v=0):tt=!0};lt(I,P,Yc.k,Yc.c),lt(Y,T,Yc.k,Yc.c);for(const ot of _)lt(ot.sx,P,ot.k,ot.c),lt(ot.sy,T,ot.k,ot.c);X=I.x,$=Y.x,we(),A=Mt||tt?window.requestAnimationFrame(Pe):0,A||(L=0)}const ae=()=>{!A&&!document.hidden&&(A=window.requestAnimationFrame(Pe))},ve=()=>{V(),ae()},Ce=Se=>{D.x<=0||f.matches||Se.pointerType==="touch"||(P=Se.clientX/Math.max(1,window.innerWidth)*2-1,T=Se.clientY/Math.max(1,window.innerHeight)*2-1,ae())};window.addEventListener("scroll",ae,{passive:!0}),window.addEventListener("resize",ve,{passive:!0}),window.addEventListener("pointermove",Ce,{passive:!0});const et=new ResizeObserver(V);return et.observe(document.body),V(),D.x=D.t,we(),{get p(){return D.x},destroy(){A&&window.cancelAnimationFrame(A),window.clearTimeout(U),et.disconnect(),window.removeEventListener("scroll",ae),window.removeEventListener("resize",ve),window.removeEventListener("pointermove",Ce),m.style.backgroundColor="",m.classList.remove("is-hero-out"),l?.classList.remove("is-light"),i.classList.remove("is-framed"),i.style.transform="",i.style.borderRadius=""}}}function Pw(r){if(!r)return null;const e=r.querySelector("[data-clock]"),i=r.querySelector("[data-hm]"),s=r.querySelector("[data-s]");if(!e||!i||!s)return null;const l=new Intl.DateTimeFormat(We.locale.clockLocale,{hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});let c=0;function f(){const p=new Date,[h,_,S]=l.format(p).split(":"),g=`${h}:${_}`;i.textContent!==g&&(i.textContent=g),s.textContent=`:${S}`,e.dateTime=p.toISOString(),window.clearTimeout(c),c=window.setTimeout(f,1e3-p.getMilliseconds()+5)}const m=()=>{document.hidden||f()};return document.addEventListener("visibilitychange",m),f(),{tick:f,destroy(){window.clearTimeout(c),document.removeEventListener("visibilitychange",m)}}}const Fw={"rv--word":45,"rv--chip":60},Iw=1400,$v=[{sel:".screen__eyebrow",kind:"rv"},{sel:".screen__title .w",kind:"rv--word"},{sel:".screen__text",kind:"rv"},{sel:".chips > li",kind:"rv--chip"},{sel:".panel__head",kind:"rv"},{sel:".panel__text",kind:"rv"},{sel:".stat",kind:"rv"},{sel:".bars",kind:"rv"},{sel:".ticks",kind:"rv"},{sel:".track",kind:"rv"},{sel:".legend",kind:"rv"},{sel:".panel__note",kind:"rv"}];function Bw(r){if(r.dataset.wordsSplit==="true")return;r.dataset.wordsSplit="true",r.setAttribute("aria-label",(r.textContent??"").replace(/\s+/g," ").trim());const e=i=>{for(const s of[...i.childNodes]){if(s.nodeType===Node.ELEMENT_NODE){e(s);continue}if(s.nodeType!==Node.TEXT_NODE||!s.textContent?.trim())continue;const l=document.createDocumentFragment();for(const c of s.textContent.split(/(\s+)/)){if(!c)continue;if(/^\s+$/.test(c)){l.append(" ");continue}const f=document.createElement("span");f.className="w",f.setAttribute("aria-hidden","true"),f.textContent=c,l.append(f)}s.replaceWith(l)}};e(r)}function zw(r){let e=0;r.classList.contains("panel")&&(r.classList.add("rv","rv--panel"),r.style.setProperty("--d","0"),e=160);const i=$v.map(c=>c.sel).join(","),s=[...r.querySelectorAll(i)];let l=null;for(const c of s){const f=$v.find(p=>c.matches(p.sel));if(!f)continue;const{kind:m}=f;l==="rv--word"&&m!=="rv--word"&&(e+=60),c.classList.add("rv"),m!=="rv"&&c.classList.add(m),c.style.setProperty("--d",String(e)),e+=Fw[m]??90,l=m}}function gh(r,e){if(r.dataset.format==="hm"){const i=Math.round(e);return`${Math.floor(i/60)} h ${i%60} m`}return Math.round(e).toLocaleString(We.locale.numberLocale)}function Hw(r,e){const i=Number(r.dataset.count);if(Number.isNaN(i))return;if(r._kinCountRaf&&window.cancelAnimationFrame(r._kinCountRaf),e){r.textContent=gh(r,i);return}const s=performance.now(),l=250,c=f=>{const m=Math.min(Math.max((f-s-l)/Iw,0),1);r.textContent=gh(r,i*(m===1?1:1-Math.pow(2,-10*m))),m<1&&(r._kinCountRaf=window.requestAnimationFrame(c))};r.textContent=gh(r,0),r._kinCountRaf=window.requestAnimationFrame(c)}function Gw(r=document){const e=window.matchMedia("(prefers-reduced-motion: reduce)");r.querySelectorAll(".screen__title").forEach(Bw);const i=[...r.querySelectorAll("[data-reveal]")];i.forEach(zw);const s=g=>{g.classList.contains("is-in")||(g.classList.add("is-in"),g.querySelectorAll("[data-count]").forEach(v=>Hw(v,e.matches)))},l=new IntersectionObserver(g=>{for(const v of g){const y=v.target;v.isIntersecting?s(y):y.classList.contains("is-in")&&v.rootBounds&&(y.dataset.dir=v.boundingClientRect.top<v.rootBounds.top+v.rootBounds.height/2?"up":"down",y.classList.remove("is-in"))}},{rootMargin:"0px 0px -4% 0px",threshold:.01});i.forEach(g=>l.observe(g));const c=()=>{const g=window.innerHeight;for(const v of i){const y=v.getBoundingClientRect();y.top<g*.96&&y.bottom>g*.02&&s(v)}};c();const f=[...r.querySelectorAll("[data-depth]")].map(g=>({el:g,k:Number(g.dataset.depth)||0,mid:0}));let m=0;function p(){if(m=0,c(),e.matches){for(const v of f)v.el.style.translate="";return}const g=window.scrollY+window.innerHeight/2;for(const v of f){const y=v.mid-g;Math.abs(y)>window.innerHeight*1.5||(v.el.style.translate=`0 ${(-y*v.k).toFixed(1)}px`)}}function h(){for(const g of f){g.el.style.translate="";const v=g.el.getBoundingClientRect();g.mid=v.top+window.scrollY+v.height/2}p()}const _=()=>{m||(m=window.requestAnimationFrame(p))};let S=null;return f.length>0&&(window.addEventListener("scroll",_,{passive:!0}),S=new ResizeObserver(h),S.observe(document.body),h()),{revealVisible:c,destroy(){l.disconnect(),S?.disconnect(),window.removeEventListener("scroll",_),m&&window.cancelAnimationFrame(m),i.forEach(g=>{g.querySelectorAll("[data-count]").forEach(v=>{v._kinCountRaf&&window.cancelAnimationFrame(v._kinCountRaf)})})}}}const cu={x:-.66,y:.64,scale:3.3,yaw:.48,pitch:.03,roll:-.28},kw={...cu,x:.66,yaw:-.48,roll:.28},Vw=Object.keys(cu),Xw=.08,Ww=[.12,.8],qw=[2.2,3.2],Yw=[-1,-.2],_h=[-.6,.1],Kw=.42,qx=(r,e,i)=>Math.max(e,Math.min(i,r)),Kc=(r,e,i)=>{const s=qx((i-r)/(e-r),0,1);return s*s*(3-2*s)};function jw(r){let e=0,i=0,s=0,l=1;const c=p=>p.getBoundingClientRect().top+window.scrollY;function f(){l=window.innerHeight||1,e=c(r.os),i=c(r.memory),s=c(r.agents)}const m=new ResizeObserver(f);return m.observe(document.body),window.addEventListener("resize",f,{passive:!0}),f(),{at(p,h){const _=(B,[A,L])=>Kc(B+A*l,B+L*l,p),S=_(e,Ww),g=_(e,qw),v=_(i,Yw),y=qx((p-(s+_h[0]*l))/((_h[1]-_h[0])*l),0,1),w=Kc(.3,.7,y),x=Kc(0,.4,y)*(1-Kc(.6,1,y)),M={x:0,y:h-Xw*S*(1-g),scale:1,yaw:0,pitch:0,roll:0},U={x:0,y:0,scale:1,yaw:0,pitch:0,roll:0};for(const B of Vw){const A=cu[B]+(kw[B]-cu[B])*w;U[B]=M[B]+(A-M[B])*v}return U.scale*=1-Kw*x,{pose:U,scatter:x,hero:1-S,dim:v}},destroy(){m.disconnect(),window.removeEventListener("resize",f)}}}const Zw=.6,jc=r=>r*Math.PI/180;function Qw(r,e,i){const s=Math.max(0,Math.min(e,i/r-1)),l=Math.min((1+s)*r,i),c=90*(1-s),f=Math.sin(jc(c/2))*r*Math.SQRT2,m=(90-c)/2,p=r*Math.tan(jc(m/2))*Math.cos(jc(45*s)),h=p*Math.tan(jc(45*s)),_=(l-f-p-h)/3;return{a:2*_,b:_,c:p,d:h,p:l,arc:f}}function Jw(r,e,i,s=Zw){const l=Math.min(r,e)/2,c=Math.min(i,l);if(!(c>0)||!(r>0)||!(e>0))return`M0 0H${r}V${e}H0Z`;const{a:f,b:m,c:p,d:h,p:_,arc:S}=Qw(c,s,l),g=x=>+x.toFixed(3),v=f+m,y=f+m+p,w=m+p;return[`M${g(r-_)} 0`,`c${g(f)} 0 ${g(v)} 0 ${g(y)} ${g(h)}`,`a${g(c)} ${g(c)} 0 0 1 ${g(S)} ${g(S)}`,`c${g(h)} ${g(p)} ${g(h)} ${g(w)} ${g(h)} ${g(y)}`,`L${g(r)} ${g(e-_)}`,`c0 ${g(f)} 0 ${g(v)} ${g(-h)} ${g(y)}`,`a${g(c)} ${g(c)} 0 0 1 ${g(-S)} ${g(S)}`,`c${g(-p)} ${g(h)} ${g(-w)} ${g(h)} ${g(-y)} ${g(h)}`,`L${g(_)} ${g(e)}`,`c${g(-f)} 0 ${g(-v)} 0 ${g(-y)} ${g(-h)}`,`a${g(c)} ${g(c)} 0 0 1 ${g(-S)} ${g(-S)}`,`c${g(-h)} ${g(-p)} ${g(-h)} ${g(-w)} ${g(-h)} ${g(-y)}`,`L0 ${g(_)}`,`c0 ${g(-f)} 0 ${g(-v)} ${g(h)} ${g(-y)}`,`a${g(c)} ${g(c)} 0 0 1 ${g(S)} ${g(-S)}`,`c${g(p)} ${g(-h)} ${g(w)} ${g(-h)} ${g(y)} ${g(-h)}`,"Z"].join(" ")}function ex(r){const e=r.offsetWidth,i=r.offsetHeight;if(!e||!i)return;const s=parseFloat(window.getComputedStyle(r).borderTopLeftRadius)||0;r.style.clipPath=`path("${Jw(e,i,s)}")`}function $w(r=document){const e=new Set,i=new ResizeObserver(l=>{for(const c of l)ex(c.target)}),s=()=>{r.querySelectorAll("[data-sq]").forEach(l=>{ex(l),e.has(l)||(e.add(l),i.observe(l))})};return s(),{refresh:s,destroy(){i.disconnect(),e.clear()}}}const eC=16,tx=[.75,1.5,3,6,12,24];function tC(r){const e=document.createElement("div");e.setAttribute("aria-hidden","true"),e.dataset.kinVeil="true",Object.assign(e.style,{position:"fixed",left:"0",right:"0",bottom:"0",height:`${eC}vh`,pointerEvents:"none",zIndex:"2"});const i=tx.length;return tx.forEach((s,l)=>{const c=h=>`${Math.min(100,h/i*100).toFixed(2)}%`,f=l+3>i?"#000":"transparent",m=`linear-gradient(to bottom, transparent ${c(l)}, #000 ${c(l+1)}, #000 ${c(l+2)}, ${f} ${c(l+3)})`,p=document.createElement("div");Object.assign(p.style,{position:"absolute",inset:"0",backdropFilter:`blur(${s}px)`,webkitBackdropFilter:`blur(${s}px)`,maskImage:m,webkitMaskImage:m}),e.append(p)}),r.append(e),{el:e,destroy(){e.remove()}}}const vh={"#access":"access","#signin":"signin","#status":"status"};function nC(){const[r,e]=dt.useState(null),[i,s]=dt.useState(!1),[l,c]=dt.useState(0),f=dt.useRef(null),m=dt.useCallback(_=>{const S=window.matchMedia("(prefers-reduced-motion: reduce)").matches,g=S?"auto":"smooth";if(_==="#top"||_===""){window.scrollTo({top:0,behavior:g}),window.location.hash!=="#top"&&window.history.replaceState(null,"","#top");return}const v=_.replace(/^#/,""),y=document.getElementById(v);if(!y)return;let w;if(v==="os")w=y.getBoundingClientRect().top+window.scrollY+window.innerHeight*1.75;else{const M=y.querySelector(".screen__col")??y;w=Math.max(0,M.getBoundingClientRect().top+window.scrollY-88)}window.scrollTo({top:w,behavior:g}),window.location.hash!==_&&window.history.replaceState(null,"",_),window.setTimeout(()=>{f.current?.revealVisible()},S?30:450)},[]),p=dt.useCallback(_=>{e(_);const S=`#${_}`;window.location.hash!==S&&window.history.replaceState(null,"",S)},[]),h=dt.useCallback(()=>{e(null),window.location.hash in vh&&window.history.replaceState(null,"",window.location.pathname+window.location.search)},[]);return dt.useEffect(()=>{document.documentElement.lang=We.locale.lang,document.documentElement.dir=We.locale.dir,document.title=We.meta.title;const _=document.querySelector("[data-header]"),S=document.querySelector("[data-stage]"),g=document.querySelector("[data-frame-head]"),v=document.querySelector('[data-screen="os"]'),y=document.querySelector('[data-screen="memory"]'),w=document.querySelector('[data-screen="agents"]'),x=document.querySelector(".hero__title");if(!S||!v||!y||!w)return;const M=new URLSearchParams(window.location.search).get("at");if(M!==null){window.history.scrollRestoration="manual";const te=Number(M);Number.isNaN(te)||window.scrollTo(0,te*Math.max(0,document.documentElement.scrollHeight-window.innerHeight))}const U=Pw(_),B=$w(document),A=Gw(document);f.current=A;const L=q2(S,Bs.cloud,()=>{s(!0)}),D=tC(document.body),P=jw({os:v,memory:y,agents:w}),T=Ow({section:v,stage:S,head:g,header:_,cloud:L});let I=null,Y=!0;L.ready.then(te=>{if(Y){if(te.fallback){s(!0);return}c(te.pointCount),I=Sw(te,P),I&&(te.state=I.state,Object.defineProperty(te,"liquid",{configurable:!0,get:()=>I?.liquid}))}});let X=null;if(x){let te=0,G=0,V="";const F=()=>{te=x.offsetTop-x.offsetHeight/2,G=x.offsetLeft,V=""};X=new ResizeObserver(F),X.observe(document.body),F(),L.onPlace=()=>{if(document.documentElement.classList.contains("is-hero-out"))return;const H=L.headNdc,{w:le,h:ne}=L.headPx,ie=(H.x+1)/2*window.innerWidth-G,N=(1-H.y)/2*window.innerHeight-te,Q=[ie,N,le*.5/.64,ne*.5*1.08/.64].map(Math.round).join("|");if(Q===V)return;V=Q;const[pe,Ee,we,Pe]=Q.split("|");x.style.setProperty("--hx",`${pe}px`),x.style.setProperty("--hy",`${Ee}px`),x.style.setProperty("--hrx",`${we}px`),x.style.setProperty("--hry",`${Pe}px`)}}window.__site={cloud:L,header:U},M!==null&&A.revealVisible();const $=()=>{const te=window.location.hash;te in vh?e(vh[te]):(te==="#memory"||te==="#agents"||te==="#os")&&m(te)};return $(),window.addEventListener("hashchange",$),()=>{Y=!1,window.removeEventListener("hashchange",$),X?.disconnect(),I?.destroy(),T?.destroy(),P.destroy(),D.destroy(),A.destroy(),f.current=null,B.destroy(),U?.destroy(),L.dispose(),delete window.__site}},[m]),O.jsxs(O.Fragment,{children:[O.jsx(Py,{"data-loc":"client/src/pages/Home.tsx:245",onNavigateSection:m,onOpenModal:p}),O.jsxs("main",{"data-loc":"client/src/pages/Home.tsx:250",id:"top",children:[O.jsx(Ly,{"data-loc":"client/src/pages/Home.tsx:251"}),O.jsx(By,{"data-loc":"client/src/pages/Home.tsx:252"}),O.jsx(Iy,{"data-loc":"client/src/pages/Home.tsx:253"}),O.jsx(Uy,{"data-loc":"client/src/pages/Home.tsx:254"})]}),O.jsx(Fy,{"data-loc":"client/src/pages/Home.tsx:257"}),O.jsx(Oy,{"data-loc":"client/src/pages/Home.tsx:259",activeModal:r,onClose:h,onNavigateSection:m,webglFallback:i,pointCount:l})]})}const nx="/404";function ix(){const[,r]=Cy();return dt.useEffect(()=>{const e=document.createElement("meta");return e.name="robots",e.content="noindex",document.head.appendChild(e),window.location.pathname.replace(/\/$/,"")!==nx&&window.location.replace(nx),()=>e.remove()},[]),O.jsx("main",{"data-loc":"client/src/pages/NotFound.tsx:24",className:"kin-notfound",children:O.jsxs("section",{"data-loc":"client/src/pages/NotFound.tsx:25",className:"kin-notfound__card","aria-labelledby":"notfound-title",children:[O.jsx("p",{"data-loc":"client/src/pages/NotFound.tsx:26",className:"kin-notfound__code","aria-hidden":"true",children:"404"}),O.jsx("h1",{"data-loc":"client/src/pages/NotFound.tsx:29",className:"kin-modal__title",id:"notfound-title",children:"这个地址没有内容"}),O.jsx("p",{"data-loc":"client/src/pages/NotFound.tsx:32",className:"kin-modal__sub",children:"返回 Kin，探索点云舞台、设备端记忆和实时代理。"}),O.jsx("button",{"data-loc":"client/src/pages/NotFound.tsx:35",type:"button",className:"kin-btn kin-btn--primary",onClick:()=>r("/"),children:"返回 Kin"})]})})}function iC(){return O.jsx(dx,{"data-loc":"client/src/App.tsx:7",base:"/kinos/".replace(/\/$/,""),children:O.jsxs(Ny,{"data-loc":"client/src/App.tsx:8",children:[O.jsx(Ud,{"data-loc":"client/src/App.tsx:9",path:"/",component:nC}),O.jsx(Ud,{"data-loc":"client/src/App.tsx:10",path:"/404",component:ix}),O.jsx(Ud,{"data-loc":"client/src/App.tsx:11",component:ix})]})})}ly.createRoot(document.getElementById("root")).render(O.jsx(dt.StrictMode,{"data-loc":"client/src/main.tsx:9",children:O.jsx(iC,{"data-loc":"client/src/main.tsx:10"})}));
