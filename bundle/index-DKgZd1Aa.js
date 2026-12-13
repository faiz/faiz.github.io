import{D as le,R as Wt,H as Ot,L as Mt,C as At,U as Me,V as ft,a as Fe,b as be,M as Yt,S as ye,c as xt,d as Gt,G as wt,e as Pt,B as We,f as Le,O as Ee,g as Ge,I as yt,h as Be,i as jt,F as Et,T as Ve,j as kt,A as Ue,P as He,k as Ye,N as Oe,l as fe,W as qe,m as Xe,n as je,o as pe,p as Se,q as Ze,r as me,s as ve,t as Bt,u as Ft,E as $e}from"./three-BeVFZSGS.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function s(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(a){if(a.ep)return;a.ep=!0;const o=s(a);fetch(a.href,o)}})();const ue=96,Zt=ue*.5,ae=37.5,tt=-.35,Te=-.71,Ce=.42,Pe=-.56,ne=Math.hypot(Te,Ce,Pe),_t=[Te/ne,Ce/ne,Pe/ne];function Q(t,e,s){return t<e?e:t>s?s:t}function h(t,e,s){return t+(e-t)*s}function st(t,e,s){const n=Q((s-t)/(e-t),0,1);return n*n*(3-2*n)}function Qt(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let s=Math.imul(e^e>>>15,1|e);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function $t(t,e){let s=Math.imul(t,374761393)+Math.imul(e,668265263);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function Ae(t,e){const s=Math.floor(t),n=Math.floor(e),a=t-s,o=e-n,i=a*a*(3-2*a),r=o*o*(3-2*o),l=$t(s,n),d=$t(s+1,n),p=$t(s,n+1),m=$t(s+1,n+1);return h(h(l,d,i),h(p,m,i),r)}function Jt(t,e,s=4){let n=0,a=.5,o=1,i=0;for(let r=0;r<s;r++)n+=a*Ae(t*o+r*19.3,e*o-r*11.7),i+=a,a*=.5,o*=2.03;return n/i}function St(t){return-4.5+.42*t+4.2*Math.sin(t*.085+.55)+1.5*Math.cos(t*.17-.8)}function Lt(t){const e=3.8*Math.exp(-Math.pow((t+10.5)/6.2,2)),s=-.35*Math.exp(-Math.pow((t-4.5)/4,2));return 2.15+e+s+.35*Math.sin(t*.23)}function ke(t,e){const s=(t+10.2)/6.8,n=(e+10.5)/6.4,a=s*s+n*n;return Math.exp(-a*1.35)}const re=[[5.5,19],[5.2,13],[3.8,7],[-1.5,4.5],[-9.5,6.2],[-15.5,6],[-17,-1.5],[-12,-4.5],[-4.5,-4.2],[1.5,-10.5],[7,-17],[14.5,-12],[16.5,-2.5],[14,7.5],[9.5,14.5],[5.5,19]];function Ke(t,e,s,n,a,o){const i=a-s,r=o-n,l=i*i+r*r,d=l>1e-6?Q(((t-s)*i+(e-n)*r)/l,0,1):0,p=s+i*d,m=n+r*d;return Math.hypot(t-p,e-m)}function Nt(t,e){let s=999;for(let n=0;n<re.length-1;n++){const a=re[n],o=re[n+1],i=Ke(t,e,a[0],a[1],o[0],o[1]);i<s&&(s=i)}return s}const he=[{x:1,z:9,r:7.5},{x:-3,z:2,r:6.8},{x:-10.5,z:-10.5,r:9.5},{x:14.5,z:-3.5,r:10.5},{x:-11.5,z:5.5,r:4.5},{x:5,z:-15.5,r:6.5}];function te(t,e){let s=0;for(const n of he){const a=Math.hypot(t-n.x,e-n.z);s=Math.max(s,1-st(n.r*.35,n.r*1.15,a))}return s}function Re(t,e){const s=st(-16.2,-21.5,e),n=Math.exp(-Math.pow((t+13.5)/11.5,2));return s*n*2.55}function K(t,e){const s=(Jt(t*.032+3.1,e*.032-2.4,4)-.5)*3.4,n=(Jt(t*.095-7.3,e*.095+5.2,3)-.5)*.85,a=(Ae(t*.35+1.1,e*.35-4.7)-.5)*.16;let o=.72+s+n+a;o+=st(6,26,t)*1.45,o+=st(-6,-26,e)*1.75;const i=Math.hypot(t+15,e-6);o-=.75*(1-st(2,12,i));const r=Math.hypot(t-14.5,e+3),l=1-st(3,11,r);o=h(o,1.55+n*.35,l*.65);const d=Math.hypot(t,e),p=st(30,47,d),m=d>1?Q((t*_t[0]+e*_t[2])/d,0,1):0,v=h(9.5,1.8,st(.2,.85,m));o+=p*p*v,o+=Re(t,e);const w=St(e),T=Lt(e),g=Math.abs(t-w),R=ke(t,e),x=1-st(-16.8,-19.8,e),C=(1-st(T*.65,T*2.85,g))*x,k=(1-st(T*.25,T*1.18,g))*x,z=h(-.72,-1.28,Q(R*1.35,0,1)),_=h(o,.14+n*.22+a*.4,C*.78);o=h(_,z+a*.35,k);const N=st(.24,.72,R)*x;o=h(o,-1.24+a*.3,N*.85);const W=Nt(t,e),E=st(tt+.08,tt+.45,o),u=(1-st(.8,2.3,W))*E;return o-=u*.07,o}function qt(t,e){const n=K(t-.22,e),a=K(t+.22,e),o=K(t,e-.22),i=K(t,e+.22),r=n-a,l=2*.22,d=o-i,p=1/Math.hypot(r,l,d);return[r*p,l*p,d*p]}function de(t,e,s=null,n=null){s===null&&(s=K(t,e)),n===null&&(n=qt(t,e)[1]);const a=St(e),o=Lt(e),i=Math.abs(t-a),r=Jt(t*.14+4.2,e*.14-8.1,3),l=Jt(t*.31-3.7,e*.31+2.9,2),d=Nt(t,e),p=Q(st(tt+.14,tt-.12,s),0,1),m=1-n,v=Q(st(.18,.38,m+(l-.5)*.08)+Re(t,e)*.48,0,1),w=te(t,e),T=Math.exp(-Math.pow(Math.max(0,i-o)/5.5,2)),g=1-st(3,14,Math.hypot(t+15,e-6)),R=st(.55,1.75,d),x=Q((.36+T*.52+g*.55+(1-w)*.24+(r-.44)*.72)*R,0,1),C=st(.36,.68,x)*(1-p)*(1-v*.72),k=Q(1-p-v*.85-C,0,1),z=Q(st(tt+.38,tt+.02,s),0,1),_=k+C+p+v+1e-5;return{duff:k/_,moss:C/_,pebbles:p/_,rock:v/_,wetness:z,trail:(1-R)*(1-p)}}const mt=[{id:"cathedral",name:"Cathedral Grove",subtitle:"Towering mossy firs, sunbeams, and sunlit fern trail",pos:[7.6,13.8],lookAt:[-3.5,2.2,.5]},{id:"crossing",name:"Moss Creek Crossing",subtitle:"Stepping stones, mossy nurse log, and clear mirrored brook",pos:[4.8,6.4],lookAt:[-5.5,1.2,-2.5]},{id:"pool",name:"Emerald Pool & Cascade",subtitle:"Mirrored canopy basin, mossy granite cascade, and submerged pebbles",pos:[-3.4,-3.6],lookAt:[-12.5,1.2,-14.8]},{id:"fernhollow",name:"Fern Hollow",subtitle:"Deep emerald bounce light, sword ferns, and woodland fungi",pos:[-15.2,6.8],lookAt:[-4.5,1.4,4.2]},{id:"birchglade",name:"Silver Birch Glade",subtitle:"Sun-drenched wildflowers, white birch bark, and swallowtail butterflies",pos:[16.2,-.8],lookAt:[4.5,1.8,-7.2]},{id:"rootarch",name:"Grandmother Overlook",subtitle:"Ancient buttressed beech overlooking the misty golden valley",pos:[7.2,-16.2],lookAt:[-5.5,1.4,.5]}];async function Qe(t=()=>{}){t("Loading C++ path-traced lightmaps",.15);const[e,s]=await Promise.all([fetch("./media/baked/terrain_gi.bin"),fetch("./media/baked/probes_sh.bin")]);if(!e.ok)throw new Error(`Failed to fetch terrain_gi.bin (${e.status})`);if(!s.ok)throw new Error(`Failed to fetch probes_sh.bin (${s.status})`);const[n,a]=await Promise.all([e.arrayBuffer(),s.arrayBuffer()]);t("Uploading HDR irradiance volumes",.35);const o=new DataView(n);if(o.getUint32(0,!0)!==826885972)throw new Error("Invalid terrain_gi.bin magic");const r=o.getUint32(4,!0),l=o.getUint32(8,!0),d=r*l*4,p=new Uint16Array(n,16,d),m=new Uint8Array(n,16+d*2,r*l*4),v=new le(p,r,l,Wt,Ot);v.magFilter=Mt,v.minFilter=Mt,v.wrapS=At,v.wrapT=At,v.generateMipmaps=!1,v.flipY=!1,v.needsUpdate=!0;const w=new le(m,r,l,Wt,Me);w.magFilter=Mt,w.minFilter=Mt,w.wrapS=At,w.wrapT=At,w.generateMipmaps=!1,w.flipY=!1,w.needsUpdate=!0;const T=new DataView(a);if(T.getUint32(0,!0)!==827344979)throw new Error("Invalid probes_sh.bin magic");const R=T.getUint32(4,!0),x=T.getUint32(8,!0),C=T.getUint32(12,!0),k=new ft(T.getFloat32(16,!0),T.getFloat32(20,!0),T.getFloat32(24,!0)),z=new ft(T.getFloat32(28,!0),T.getFloat32(32,!0),T.getFloat32(36,!0)),_=R*x*C,N=new Uint16Array(a,40,_*12),W=new Uint16Array(_*4),E=new Uint16Array(_*4),u=new Uint16Array(_*4),c=new Uint16Array(_*4),f=15360;for(let A=0;A<_;A++){const M=A*12,b=A*4;W[b]=N[M],W[b+1]=N[M+1],W[b+2]=N[M+2],W[b+3]=f,E[b]=N[M+3],E[b+1]=N[M+4],E[b+2]=N[M+5],E[b+3]=0,u[b]=N[M+6],u[b+1]=N[M+7],u[b+2]=N[M+8],u[b+3]=0,c[b]=N[M+9],c[b+1]=N[M+10],c[b+2]=N[M+11],c[b+3]=0}function y(A){const M=new Fe(A,R,x,C);return M.format=Wt,M.type=Ot,M.magFilter=Mt,M.minFilter=Mt,M.wrapS=At,M.wrapT=At,M.wrapR=At,M.generateMipmaps=!1,M.needsUpdate=!0,M}return{terrainGITex:v,terrainBentTex:w,probeSH0:y(W),probeSHX:y(E),probeSHY:y(u),probeSHZ:y(c),probeMin:k,probeMax:z}}function Je(){const t=Qt(20261213),e=[],s=[],n=[],a=[],o=[],i=[],r=[],l=[],d=[],p=[];function m(u,c,f=2.6){for(const y of mt)if(Math.hypot(u-y.pos[0],c-y.pos[1])<f)return!0;return!1}function v(u,c,f){for(const y of e)if(Math.hypot(u-y.x,c-y.z)<f+y.radius*.8)return!0;return!1}function w(u){const c=K(u.x,u.z),f={id:e.length,species:u.species,x:u.x,y:c-(u.sink??.28),z:u.z,height:u.height,radius:u.radius,leanX:u.leanX??(t()-.5)*.08,leanZ:u.leanZ??(t()-.5)*.08,seed:Math.floor(t()*1e9),hero:!!u.hero,crownDensity:u.crownDensity??1};return e.push(f),p.push({x:f.x,z:f.z,r:f.radius*1.15+.22}),f}const T=[{species:"fir",x:1.5,z:14.5,height:28.5,radius:1.08,leanX:-.02,leanZ:-.02,hero:!0},{species:"fir",x:9.8,z:12.2,height:29.5,radius:1.15,leanX:.02,leanZ:-.01,hero:!0},{species:"fir",x:-3.2,z:10.6,height:26,radius:.92,leanX:.04,leanZ:.02,hero:!0},{species:"oak",x:9.4,z:6.2,height:18.5,radius:.82,leanX:-.1,leanZ:-.04,hero:!0},{species:"maple",x:1.6,z:10.2,height:8.8,radius:.24,leanX:-.12,leanZ:-.08,hero:!0},{species:"oak",x:-7.2,z:1.5,height:19.5,radius:.88,leanX:.14,leanZ:.06,hero:!0},{species:"fir",x:6.8,z:2,height:26.5,radius:.96,leanX:-.03,leanZ:.02,hero:!0},{species:"maple",x:-5.8,z:6.8,height:8.2,radius:.22,leanX:.14,leanZ:-.08,hero:!0},{species:"oak",x:-16.8,z:-8.2,height:18,radius:.82,leanX:.16,leanZ:.03,hero:!0},{species:"maple",x:-3.4,z:-11.4,height:9.4,radius:.28,leanX:-.18,leanZ:.06,hero:!0},{species:"fir",x:-19.2,z:-15.6,height:28,radius:1.05,leanX:.03,leanZ:.02,hero:!0},{species:"fir",x:-6.8,z:-20.5,height:27,radius:.98,leanX:-.02,leanZ:.04,hero:!0},{species:"maple",x:-16.4,z:-17.2,height:7.8,radius:.23,leanX:.18,leanZ:.12,hero:!0},{species:"oak",x:5.2,z:-20,height:22,radius:1.28,leanX:-.05,leanZ:.08,hero:!0,crownDensity:1.25},{species:"fir",x:12.6,z:-18.2,height:27.5,radius:1.02,hero:!0},{species:"fir",x:-20.2,z:3.4,height:28,radius:1.1,hero:!0},{species:"oak",x:-19,z:11.2,height:19.5,radius:.86,leanX:.11,leanZ:-.08,hero:!0},{species:"fir",x:-11.8,z:12.8,height:26.5,radius:.95,hero:!0},{species:"maple",x:-12.6,z:2.2,height:7.6,radius:.21,leanX:-.12,leanZ:.1,hero:!0},{species:"birch",x:11.5,z:-6.8,height:15.8,radius:.27,leanX:.08,leanZ:.04,hero:!0},{species:"birch",x:10.6,z:-1.8,height:14.5,radius:.24,leanX:.06,leanZ:-.04,hero:!0},{species:"birch",x:19.5,z:-8.2,height:16.2,radius:.29,leanX:-.09,leanZ:.05,hero:!0},{species:"birch",x:21.4,z:-2,height:15.4,radius:.26,leanX:-.07,leanZ:-.03,hero:!0},{species:"birch",x:18.8,z:4.2,height:14.8,radius:.25,leanX:-.06,leanZ:-.06,hero:!0},{species:"birch",x:12.2,z:3.2,height:13.8,radius:.22,leanX:.07,leanZ:-.05,hero:!0},{species:"birch",x:15.6,z:-10.4,height:15.6,radius:.26,leanX:-.04,leanZ:.07,hero:!0},{species:"birch",x:20.6,z:1.5,height:13.2,radius:.21,leanX:-.1,leanZ:.02,hero:!0}];for(const u of T)w(u);for(let u=0;u<900&&e.length<104;u++){const c=t()*Math.PI*2,f=7.5+Math.pow(t(),.72)*34.5,y=Math.cos(c)*f,A=Math.sin(c)*f;if(Math.abs(y)>Zt-4||Math.abs(A)>Zt-4||K(y,A)<tt+.52||Nt(y,A)<2.5||m(y,A,3.8)||te(y,A)>.25&&t()<.96)continue;const L=f<24?5.2:4.4;if(v(y,A,L))continue;const U=Math.hypot(y-15.5,A+3),I=Math.hypot(y+15,A-6),F=t();let B="fir";U<12.5&&F<.65?B="birch":I<14&&F<.48?B=F<.26?"oak":"maple":F<.48?B="fir":F<.75?B="oak":F<.88?B="maple":B="birch";let V,X;B==="fir"?(V=h(21,30,t()),X=h(.55,1.02,t())):B==="oak"?(V=h(14.5,20.5,t()),X=h(.48,.86,t())):B==="birch"?(V=h(11.5,16.5,t()),X=h(.18,.3,t())):(V=h(5.5,9.5,t()),X=h(.14,.25,t())),w({species:B,x:y,z:A,height:V,radius:X,crownDensity:.85})}for(let u=0;u<54;u++){const c=u/54*Math.PI*2+(t()-.5)*.08,f=h(36,45,t()),y=Math.cos(c)*f,A=Math.sin(c)*f;if(Math.abs(y)>Zt-2.2||Math.abs(A)>Zt-2.2)continue;const M=(y*-.71+A*-.56)/f;if(M>.55&&u%2===0||v(y,A,3.6))continue;const b=t()<.68?"fir":"oak";w({species:b,x:y,z:A,height:b==="fir"?h(18,26,t()):h(14,19,t()),radius:b==="fir"?h(.58,.98,t()):h(.5,.84,t()),crownDensity:M>.4?.55:.78})}s.push({name:"creek_nurse_log",start:[-5.6,K(-5.6,-.4)+.22,-.4],end:[2.4,K(2.4,2.2)+.16,2.2],radiusStart:.48,radiusEnd:.34,species:"fir",seed:101,hasFerns:!0,hasMushrooms:!0}),s.push({name:"fern_hollow_log",start:[-13.2,K(-13.2,4.1)-.08,4.1],end:[-8.2,K(-8.2,7.6)+.14,7.6],radiusStart:.54,radiusEnd:.4,species:"oak",seed:202,hasFerns:!0,hasMushrooms:!0}),s.push({name:"cathedral_log",start:[7.8,K(7.8,10.8)+.14,10.8],end:[12.4,K(12.4,13.2)+.12,13.2],radiusStart:.36,radiusEnd:.24,species:"fir",seed:303,hasFerns:!0,hasMushrooms:!0}),s.push({name:"birch_log",start:[11.4,K(11.4,-4.4)+.12,-4.4],end:[15,K(15,-7.8)+.1,-7.8],radiusStart:.24,radiusEnd:.16,species:"birch",seed:404,hasFerns:!1,hasMushrooms:!0}),s.push({name:"pool_bank_log",start:[-14.2,K(-14.2,-5.2)+.18,-5.2],end:[-9.8,tt-.12,-7.4],radiusStart:.34,radiusEnd:.2,species:"oak",seed:505,hasFerns:!0,hasMushrooms:!0});const g=4.5,R=St(g);for(let u=0;u<6;u++){const c=u/5,f=h(R+2.35,R-2.35,c),y=g+Math.sin(c*Math.PI*1.4)*.45+(t()-.5)*.2;a.push({x:f,y:tt-.1,z:y,rx:h(.42,.58,t()),ry:.22,rz:h(.36,.52,t()),rotY:t()*Math.PI*2,seed:Math.floor(t()*1e9)})}const x=[{x:-14.8,z:-18.2,s:[2.6,1.35,2],rotY:.4},{x:-11.4,z:-18,s:[2.4,1.25,1.9],rotY:-.3},{x:-13,z:-19.8,s:[3.2,1.65,2.2],rotY:.15},{x:-16.8,z:-16.2,s:[2.5,1.5,2.1],rotY:.8},{x:-9.2,z:-16.8,s:[2.1,1.15,1.8],rotY:-.5},{x:-13.2,z:-16.7,s:[1.5,.72,1.3],rotY:.2},{x:-15.4,z:-12.6,s:[1.9,1.05,1.6],rotY:1.1},{x:-6.2,z:-13.8,s:[1.8,.95,1.5],rotY:2},{x:.4,z:13.6,s:[1.35,.82,1.15],rotY:.6},{x:8.6,z:11.4,s:[1.45,.88,1.25],rotY:1.8},{x:-16.4,z:3.4,s:[1.85,1.15,1.55],rotY:.9},{x:-17.6,z:9.2,s:[1.65,1.05,1.4],rotY:2.3},{x:6.4,z:-19.2,s:[1.75,.95,1.45],rotY:.5}];for(const u of x){const c=K(u.x,u.z)-u.s[1]*.25;n.push({x:u.x,y:c,z:u.z,sx:u.s[0],sy:u.s[1],sz:u.s[2],rotY:u.rotY,seed:Math.floor(t()*1e9),mossBoost:1}),u.s[0]>1.2&&p.push({x:u.x,z:u.z,r:Math.max(u.s[0],u.s[2])*.72})}for(let u=0;u<155;u++){const c=u<105;let f,y;if(c){y=h(-18.5,24,t());const I=St(y),F=Lt(y),B=t()<.5?-1:1;f=I+B*(F*h(.75,1.38,t()))}else{const I=t()*Math.PI*2,F=h(4,32,t());f=Math.cos(I)*F,y=Math.sin(I)*F}if(Nt(f,y)<1.55||m(f,y,2.5))continue;const A=K(f,y),M=c?h(.28,1.08,Math.pow(t(),1.4)):h(.45,1.45,Math.pow(t(),1.6)),b=M*h(.85,1.42,t()),L=M*h(.48,.85,t()),U=M*h(.85,1.42,t());n.push({x:f,y:A-L*.44,z:y,sx:b,sy:L,sz:U,rotY:t()*Math.PI*2,seed:Math.floor(t()*1e9),mossBoost:A<tt+.32?.52:.96}),M>.95&&p.push({x:f,z:y,r:Math.max(b,U)*.68})}for(let u=0;u<2600&&o.length<740;u++){let c,f;if(u<220){const I=t()*Math.PI*2,F=Math.pow(t(),.72)*12.5;c=-14+Math.cos(I)*F,f=6.2+Math.sin(I)*F}else if(u<620){f=h(-18.5,22,t());const I=t()<.5?-1:1;c=St(f)+I*(Lt(f)+h(.25,4.6,t()))}else{const I=t()*Math.PI*2,F=h(2,35,Math.sqrt(t()));c=Math.cos(I)*F,f=Math.sin(I)*F}const y=K(c,f);if(y<tt+.14||Nt(c,f)<1.05||m(c,f,1.5))continue;const M=qt(c,f)[1];if(M<.68||Math.hypot(c-15,f+3)<5.5&&t()<.65)continue;const L=de(c,f,y,M),U=h(.72,1.52,Math.pow(t(),.9))*(.9+L.moss*.25);o.push({x:c,y:y-.04,z:f,scale:U,rotY:t()*Math.PI*2,frondCount:Math.floor(h(7,11,t())),tint:h(.78,1.08,t()),seed:Math.floor(t()*1e9)})}for(const u of s)if(u.hasFerns)for(let c=0;c<7;c++){const f=h(.14,.86,(c+t()*.4)/7),y=h(u.start[0],u.end[0],f),A=h(u.start[1],u.end[1],f)+Math.sin(f*Math.PI)*.14,M=h(u.start[2],u.end[2],f),b=h(u.radiusStart,u.radiusEnd,f);o.push({x:y+(t()-.5)*.14,y:A+b*.8,z:M+(t()-.5)*.14,scale:h(.45,.82,t()),rotY:t()*Math.PI*2,frondCount:7,tint:h(.88,1.12,t()),seed:Math.floor(t()*1e9)})}for(let u=0;u<2e3&&i.length<480;u++){let c,f;if(u<340){const M=t()*Math.PI*2,b=Math.pow(t(),.72)*11;c=14.5+Math.cos(M)*b,f=-3+Math.sin(M)*b}else if(u<620){const M=Math.floor(t()*15),b=t()*Math.PI*2,L=h(1.5,24,Math.sqrt(t()));c=Math.cos(b)*L+(M%2===0?2:-1),f=Math.sin(b)*L}else{const M=he[Math.floor(t()*he.length)],b=t()*Math.PI*2,L=Math.sqrt(t())*M.r*1.1;c=M.x+Math.cos(b)*L,f=M.z+Math.sin(b)*L}const y=K(c,f);y<tt+.18||Nt(c,f)<.92||m(c,f,1.35)||qt(c,f)[1]<.75||i.push({x:c,y:y-.03,z:f,scale:h(.5,1.05,t()),rotY:t()*Math.PI*2,tint:h(.84,1.08,t()),phase:t()*Math.PI*2})}for(let u=0;u<2800&&r.length<860;u++){let c,f;if(u<520){f=h(-18.5,24,t());const M=t()<.5?-1:1;c=St(f)+M*(Lt(f)+h(-.1,2.4,t()))}else if(u<820){const M=t()*Math.PI*2,b=Math.sqrt(t())*12;c=14.5+Math.cos(M)*b,f=-3+Math.sin(M)*b}else{const M=t()*Math.PI*2,b=h(2,34,Math.sqrt(t()));c=Math.cos(M)*b,f=Math.sin(M)*b}const y=K(c,f);y<tt+.02||Nt(c,f)<.85||m(c,f,1.2)||qt(c,f)[1]<.72||r.push({x:c,y:y-.04,z:f,scale:h(.58,1.28,t()),rotY:t()*Math.PI*2,tint:h(.76,1.08,t()),phase:t()*Math.PI*2})}const C=[];for(let u=0;u<900&&C.length<185;u++){const c=t()*Math.PI*2,f=h(13,42.5,Math.pow(t(),.78)),y=Math.cos(c)*f,A=Math.sin(c)*f,M=K(y,A);M<tt+.45||Nt(y,A)<2.6||m(y,A,4.2)||te(y,A)>.55||C.push({x:y,y:M-.12,z:A,scale:h(.85,1.85,t()),rotY:t()*Math.PI*2,kind:t()<.55?"broadleaf":"conifer",tint:h(.72,1.02,t())})}function k(u,c,f,y,A,M=.45){for(let b=0;b<A;b++){const L=t()*Math.PI*2,U=Math.pow(t(),.7)*M,I=u+Math.cos(L)*U,F=f+Math.sin(L)*U,B=K(I,F);B<tt+.25||l.push({kind:y,x:I,y:B,z:F,scale:h(.65,1.38,t()),rotY:t()*Math.PI*2,tiltX:(t()-.5)*.22,tiltZ:(t()-.5)*.22})}}for(const u of s){if(!u.hasMushrooms)continue;const f=(Qt(u.seed)()-.5)*.45,y=u.end[0]-u.start[0],A=u.end[1]-u.start[1],M=u.end[2]-u.start[2],b=Math.hypot(y,M)||1,L=-M/b,U=y/b;for(let B=0;B<4;B++){const V=h(.2,.8,(B+t()*.3)/4),X=Math.sin(V*Math.PI),Z=u.start[0]+y*V+L*f*X,nt=u.start[1]+A*V+X*.14,J=u.start[2]+M*V+U*f*X,$=h(u.radiusStart,u.radiusEnd,V),j=B%2===0?1:-1;for(let at=0;at<3;at++)l.push({kind:"bracket",x:Z+L*j*($*.78),y:nt+(at-1)*.07+$*.18,z:J+U*j*($*.78),scale:h(.78,1.25,t()),rotY:Math.atan2(L*j,U*j)+(t()-.5)*.3,tiltX:0,tiltZ:0})}const I=(u.start[0]+u.end[0])*.5,F=(u.start[2]+u.end[2])*.5;k(I+.65,null,F+.75,"chanterelle",7,.75),k(I-.75,null,F-.55,"amanita",6,.7)}for(let u=0;u<30;u++){const c=e[u%Math.min(e.length,38)];if(!c||Math.hypot(c.x,c.z)>28)continue;const f=t()*Math.PI*2,y=c.radius+h(.25,.95,t()),A=c.x+Math.cos(f)*y,M=c.z+Math.sin(f)*y;if(K(A,M)<tt+.28)continue;const L=u%3===0?"amanita":"chanterelle";if(k(A,null,M,L,Math.floor(h(3,6,t())),.55),c.species!=="birch"&&u%2===0){const U=t()*Math.PI*2;for(let I=0;I<3;I++)l.push({kind:"bracket",x:c.x+Math.cos(U)*(c.radius*.85),y:c.y+.75+I*.13+t()*.3,z:c.z+Math.sin(U)*(c.radius*.85),scale:h(.75,1.25,t()),rotY:Math.atan2(Math.cos(U),Math.sin(U)),tiltX:0,tiltZ:0})}}const z=[],_=[[14.5,-3,6.5],[3.5,11,5],[-3.5,3.5,4.5],[-11,5.5,4],[5.5,-13.5,5]];for(let u=0;u<32;u++){const c=_[u%_.length],f=c[0]+(t()-.5)*c[2],y=c[1]+(t()-.5)*c[2],A=Math.max(K(f,y),tt)+h(.65,2.35,t());z.push({cx:f,cy:A,cz:y,rx:h(1.2,3.4,t()),rz:h(1.2,3.4,t()),speed:h(.38,.78,t())*(t()<.5?1:-1),phase:t()*Math.PI*2,flapSpeed:h(9.5,14.5,t()),scale:h(.08,.135,t()),hueShift:t()})}const N=[];for(let u=0;u<14;u++){const c=h(-15.5,12,t()),f=St(c)+(t()-.5)*Lt(c)*1.1;N.push({cx:f,cy:tt+h(.28,.95,t()),cz:c,rx:h(.9,2.4,t()),rz:h(1,2.8,t()),speed:h(.75,1.45,t()),phase:t()*Math.PI*2})}const W=[];for(let u=0;u<14;u++){const c=t()*Math.PI*2,f=h(.8,3.8,t());W.push({cx:-10.2+Math.cos(c)*f,cy:tt-h(.28,.68,t()),cz:-10.4+Math.sin(c)*f,rx:h(.8,2.2,t()),rz:h(.7,2,t()),speed:h(.22,.45,t())*(t()<.5?1:-1),phase:t()*Math.PI*2,scale:h(.18,.34,t())})}const E=[];for(let u=0;u<10;u++)E.push({cx:(t()-.5)*20,cy:h(12.5,22,t()),cz:(t()-.5)*20,rx:h(9,22,t()),rz:h(9,22,t()),speed:h(.18,.34,t())*(t()<.5?1:-1),phase:t()*Math.PI*2,scale:h(.22,.34,t())});return{trees:e,logs:s,boulders:n,steppingStones:a,ferns:o,wildflowers:i,grasses:r,shrubs:C,mushrooms:l,hangingMoss:d,colliders:p,butterflies:z,dragonflies:N,trout:W,birds:E}}class lt{constructor(){this.pos=[],this.norm=[],this.uv=[],this.col=[],this.idx=[],this.vCount=0}addVertex(e,s,n,a,o,i,r,l,d=1,p=1,m=1){return this.pos.push(e,s,n),this.norm.push(a,o,i),this.uv.push(r,l),this.col.push(d,p,m),this.vCount++}addTri(e,s,n){this.idx.push(e,s,n)}toArrays(){return{positions:new Float32Array(this.pos),normals:new Float32Array(this.norm),uvs:new Float32Array(this.uv),colors:new Float32Array(this.col),indices:new Uint32Array(this.idx)}}}function vt(t,e,s){const n=Math.hypot(t,e,s)||1;return[t/n,e/n,s/n]}function Xt(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}function to(t){const e=Math.abs(t[1])<.92?[0,1,0]:[1,0,0],s=vt(...Xt(e,t)),n=vt(...Xt(t,s));return[s,n]}function eo(t=216){const e=t+1,s=e*e,n=new Float32Array(s*3),a=new Float32Array(s*3),o=new Float32Array(s*2),i=new Float32Array(s*4),r=new Float32Array(s*2);for(let p=0;p<=t;p++){const m=p/t,v=(m-.5)*ue;for(let w=0;w<=t;w++){const T=w/t,g=(T-.5)*ue,R=p*e+w,x=K(g,v),C=qt(g,v),k=de(g,v,x,C[1]);n[R*3]=g,n[R*3+1]=x,n[R*3+2]=v,a[R*3]=C[0],a[R*3+1]=C[1],a[R*3+2]=C[2],o[R*2]=T,o[R*2+1]=m,i[R*4]=k.duff,i[R*4+1]=k.moss,i[R*4+2]=k.pebbles,i[R*4+3]=k.rock,r[R*2]=k.wetness,r[R*2+1]=k.trail}}const l=new Uint32Array(t*t*6);let d=0;for(let p=0;p<t;p++)for(let m=0;m<t;m++){const v=p*e+m,w=v+1,T=v+e,g=T+1;(m+p)%2===0?(l[d++]=v,l[d++]=T,l[d++]=w,l[d++]=w,l[d++]=T,l[d++]=g):(l[d++]=v,l[d++]=T,l[d++]=g,l[d++]=v,l[d++]=g,l[d++]=w)}return{positions:n,normals:a,uvs:o,weights:i,wetTrail:r,indices:l}}function Vt(t,e,s,n,a={}){const{uRepeat:o=1,vScale:i=.45,rootButtress:r=0,rootCount:l=6,rootPhase:d=0,capTop:p=!1,capBottom:m=!1,colBase:v=[.82,.8,.78],colTop:w=[1,1,1]}=a,T=e.length,g=[];let R=0;for(let x=0;x<T;x++){const C=e[x],k=s[x],z=x/Math.max(1,T-1);if(x>0){const A=e[x-1];R+=Math.hypot(C[0]-A[0],C[1]-A[1],C[2]-A[2])*i}let _;x===0?_=vt(e[1][0]-C[0],e[1][1]-C[1],e[1][2]-C[2]):x===T-1?_=vt(C[0]-e[x-1][0],C[1]-e[x-1][1],C[2]-e[x-1][2]):_=vt(e[x+1][0]-e[x-1][0],e[x+1][1]-e[x-1][1],e[x+1][2]-e[x-1][2]);const[N,W]=to(_),E=r>0?Math.pow(Math.max(0,1-z/.22),2.1)*r:0,u=t.vCount;g.push(u);const c=h(v[0],w[0],st(0,.25,z)),f=h(v[1],w[1],st(0,.25,z)),y=h(v[2],w[2],st(0,.25,z));for(let A=0;A<=n;A++){const M=A/n,b=M*Math.PI*2,L=Math.cos(b),U=Math.sin(b);let I=1;if(E>.001){const j=.5+.5*Math.cos(b*l+d+Math.sin(b*2)*.6);I=1+E*(.28+.85*Math.pow(j,1.8))}const F=k*I,B=N[0]*L+W[0]*U,V=N[1]*L+W[1]*U,X=N[2]*L+W[2]*U,[Z,nt,J]=vt(B,V,X),$=E>.01?h(.68,1,Q((I-1)/(E*.9+.01),0,1)):1;t.addVertex(C[0]+B*F,C[1]+V*F,C[2]+X*F,Z,nt,J,M*o,R,c*$,f*$,y*$)}}for(let x=0;x<T-1;x++){const C=g[x],k=g[x+1];for(let z=0;z<n;z++){const _=C+z,N=C+z+1,W=k+z,E=k+z+1;t.addTri(_,N,W),t.addTri(N,E,W)}}if(p&&T>1){const x=e[T-1],C=t.addVertex(x[0],x[1],x[2],0,1,0,.5,R+.1,w[0]*.72,w[1]*.65,w[2]*.55),k=g[T-1];for(let z=0;z<n;z++)t.addTri(k+z,k+z+1,C)}if(m&&T>1){const x=e[0],C=t.addVertex(x[0],x[1],x[2],0,.5,0,.5,0,v[0]*.65,v[1]*.58,v[2]*.48),k=g[0];for(let z=0;z<n;z++)t.addTri(k+z+1,k+z,C)}}function Ut(t,e,s,n,a,o,i,r,l){const d=vt(s[0],s[1],s[2]);let p=vt(n[0],n[1],n[2]);const m=vt(...Xt(p,d));p=vt(...Xt(d,m));const v=2,w=2,T=t.vCount;for(let R=0;R<=w;R++){const x=R/w;for(let C=0;C<=v;C++){const k=C/v,z=(k-.5)*a,_=-(k-.5)*(k-.5)*4*r,N=-x*x*i,W=x*o,E=e[0]+d[0]*W+p[0]*z+m[0]*(_+N),u=e[1]+d[1]*W+p[1]*z+m[1]*(_+N)-x*x*i*.25,c=e[2]+d[2]*W+p[2]*z+m[2]*(_+N),[f,y,A]=vt(m[0]*.72+d[0]*.35+p[0]*(k-.5)*.4,m[1]*.72+.42+d[1]*.2,m[2]*.72+d[2]*.35+p[2]*(k-.5)*.4),M=h(.84,1.08,x);t.addVertex(E,u,c,f,y,A,k,x,l[0]*M,l[1]*M,l[2]*M)}}const g=v+1;for(let R=0;R<w;R++)for(let x=0;x<v;x++){const C=T+R*g+x,k=C+1,z=C+g,_=z+1;t.addTri(C,k,z),t.addTri(k,_,z)}}function oo(t,e,s,n=1,a=null){const o=Qt(t.seed),{species:i,x:r,y:l,z:d,height:p,radius:m,leanX:v,leanZ:w,crownDensity:T}=t,g=t.hero,R=n>0?g?12:8:6,x=n>0?g?12:8:6,C=[],k=[],z=i==="oak"?.85:i==="maple"?.72:i==="birch"?.55:.25,_=o()*Math.PI*2,N=o()*Math.PI*2;for(let u=0;u<=R;u++){const c=u/R,f=Math.sin(c*Math.PI*1.15)*z,y=Math.sin(c*Math.PI*2.2)*z*.28,A=r+v*p*c*c+Math.cos(_)*f+Math.cos(N)*y,M=l+p*c,b=d+w*p*c*c+Math.sin(_)*f+Math.sin(N)*y;C.push([A,M,b]);const L=i==="fir"?Math.pow(1-c*.92,.85):i==="oak"?Math.pow(1-c*.78,.95):Math.pow(1-c*.88,.9);k.push(Math.max(.035,m*L))}Vt(e,C,k,x,{uRepeat:i==="birch"?1.5:Math.max(2,Math.round(m*3.5)),vScale:i==="birch"?.55:.36,rootButtress:i==="fir"?.82:i==="oak"?.94:i==="maple"?.42:.26,rootCount:i==="oak"?6:7,rootPhase:o()*Math.PI*2,capTop:!0,colBase:[.68,.7,.65],colTop:[1,1,1]});function W(u){const c=Q(u,0,1)*R,f=Math.min(R-1,Math.floor(c)),y=c-f,A=C[f],M=C[f+1];return[h(A[0],M[0],y),h(A[1],M[1],y),h(A[2],M[2],y),h(k[f],k[f+1],y)]}if(g&&(i==="oak"||i==="fir")){const u=i==="oak"?5:4;for(let c=0;c<u;c++){const f=c/u*Math.PI*2+(o()-.5)*.45,y=m*h(1.65,2.55,o()),A=[],M=[];for(let b=0;b<=5;b++){const L=b/5,U=Math.sin(L*Math.PI*1.5)*.16,I=r+Math.cos(f+U)*(m*.42+y*L),F=d+Math.sin(f+U)*(m*.42+y*L),B=K(I,F),V=Math.sin(L*Math.PI)*m*.14,X=h(l+m*.42,B-.12,Math.pow(L,.55))+V;A.push([I,X,F]),M.push(m*h(.32,.05,L))}Vt(e,A,M,6,{uRepeat:1,vScale:.72,capTop:!0,colBase:[.62,.68,.58]})}}const E=Math.hypot(r,d)<30;if(i==="fir"){const u=Math.round((g?11:8)*T);for(let A=0;A<u;A++){const M=A/Math.max(1,u-1),b=h(.42,.96,M),[L,U,I,F]=W(b),B=p*h(.21,.055,Math.pow(M,.85))*h(.84,1.18,o()),V=M>.82?3:g?4:3,X=A*2.39996+o()*.5;for(let Z=0;Z<V;Z++){const nt=X+Z/V*Math.PI*2+(o()-.5)*.35,J=B*h(.75,1.15,o()),$=Math.cos(nt),j=Math.sin(nt),at=[L+$*F*.5,U,I+j*F*.5],it=[L+$*J*.52,U-J*h(.14,.22,1-M),I+j*J*.52],rt=[L+$*J,U-J*h(.16,.05,M),I+j*J];J>1.2&&(Vt(e,[at,it,rt],[F*.34,F*.16,.03],5,{uRepeat:1,vScale:.8,capTop:!0,colBase:[.7,.7,.68]}),a&&E&&A<3&&(g||o()<.32)&&a.push({x:it[0],y:it[1]+.04,z:it[2],width:h(.75,1.35,o()),height:h(1.2,2.3,o()),rotY:nt+Math.PI*.5}));const S=2;for(let G=0;G<S;G++){const q=h(.42,.95,G/Math.max(1,S-1)),ct=h(at[0],rt[0],q),gt=h(at[1],rt[1],q)-(1-Math.abs(q-.5)*2)*.12,ut=h(at[2],rt[2],q),ht=J*h(.56,.44,q)*h(.9,1.15,o()),Rt=(G%2===0?1:-1)*h(.15,.48,o()),et=nt+Rt,Tt=[Math.cos(et),h(-.15,.22,M),Math.sin(et)],Ct=[-Math.sin(et),(o()-.5)*.32,Math.cos(et)],zt=h(.74,1.08,M*.6+q*.4);Ut(s,[ct,gt,ut],Tt,Ct,ht*1.12,ht*1.18,ht*.2,ht*.13,[zt*.96,zt*1.04,zt*.92]),G===S-1&&g&&Ut(s,[ct,gt+.12,ut],[Math.cos(et),h(.08,.36,M),Math.sin(et)],[-Math.sin(et)*.6,.72,Math.cos(et)*.6],ht*.88,ht*.98,ht*.13,ht*.11,[zt*.92,zt*1,zt*.88])}}}const[c,f,y]=W(.97);for(let A=0;A<3;A++){const M=A/3*Math.PI*2;Ut(s,[c,f-.5,y],[Math.cos(M)*.35,.95,Math.sin(M)*.35],[-Math.sin(M),0,Math.cos(M)],2,2.5,.2,.14,[1,1.06,.95])}}else if(i==="oak"||i==="maple"){const u=i==="maple",c=Math.round((g?u?5:7:u?4:5)*T);for(let f=0;f<c;f++){const y=f/Math.max(1,c-1),A=h(u?.42:.48,.92,y),[M,b,L,U]=W(A),I=f*2.39996+o()*.65,F=Math.cos(I),B=Math.sin(I),V=p*h(u?.52:.44,u?.3:.26,y)*h(.85,1.2,o()),X=h(u?.3:.38,.7,y),Z=[],nt=[];for(let $=0;$<=4;$++){const j=$/4,at=Math.sin(j*Math.PI*1.3+f)*V*.14,it=M+F*V*j-B*at,rt=b+V*j*X+Math.sin(j*Math.PI)*V*.16,S=L+B*V*j+F*at;Z.push([it,rt,S]),nt.push(Math.max(.03,U*h(.56,.12,j)))}if(Vt(e,Z,nt,g?7:5,{uRepeat:1.5,vScale:.55,capTop:!0}),a&&E&&f<4){const $=Z[2];a.push({x:$[0],y:$[1]+.04,z:$[2],width:h(.85,1.55,o()),height:h(1.3,2.5,o()),rotY:I+Math.PI*.5})}const J=g?4:3;for(let $=0;$<J;$++){const j=h(.5,1,$/Math.max(1,J-1)),at=Math.min(3,Math.floor(j*4)),it=j*4-at,rt=h(Z[at][0],Z[at+1][0],it),S=h(Z[at][1],Z[at+1][1],it),G=h(Z[at][2],Z[at+1][2],it),q=u?h(1.3,2,o()):h(1.85,2.95,o());for(let ct=0;ct<2;ct++){const gt=I+(ct-.5)*1.3+(o()-.5)*.65,ut=h(-.08,.52,o()),ht=[Math.cos(gt),ut,Math.sin(gt)],Rt=[-Math.sin(gt),(o()-.5)*.45,Math.cos(gt)],et=h(.76,1.14,y*.45+j*.55),Tt=u?[et*1.1,et*1.14,et*.76]:[et*.96,et*1.05,et*.86];Ut(s,[rt+(o()-.5)*.5,S+(o()-.5)*.35,G+(o()-.5)*.5],ht,Rt,q*1.08,q*1.08,q*.22,q*.14,Tt)}}}}else if(i==="birch"){const u=g?10:7;for(let c=0;c<u;c++){const f=c/Math.max(1,u-1),y=h(.34,.95,f),[A,M,b,L]=W(y),U=c*2.39996+o()*.5,I=Math.cos(U),F=Math.sin(U),B=p*h(.32,.14,f)*h(.85,1.2,o()),V=[A,M,b],X=[A+I*B*.55,M+B*.42,b+F*B*.55],Z=[A+I*B,M+B*.36,b+F*B];Vt(e,[V,X,Z],[L*.42,L*.2,.02],5,{uRepeat:1,vScale:.9,capTop:!0});for(let nt=0;nt<(g?3:2);nt++){const J=h(.45,1,nt/2),$=h(V[0],Z[0],J),j=h(V[1],Z[1],J),at=h(V[2],Z[2],J),it=U+(nt-1)*.9+(o()-.5)*.5,rt=h(1.75,2.75,o()),S=h(.85,1.16,f*.5+J*.5);Ut(s,[$,j,at],[Math.cos(it),h(.1,.45,o()),Math.sin(it)],[-Math.sin(it),(o()-.5)*.4,Math.cos(it)],rt,rt*1.08,rt*.25,rt*.12,[S*1.06,S*1.08,S*.8])}}}}function so(t,e){const s=Qt(t.seed),n=12,a=[],o=[],i=t.end[0]-t.start[0],r=t.end[1]-t.start[1],l=t.end[2]-t.start[2],d=(s()-.5)*.45,p=Math.hypot(i,l)||1,m=-l/p,v=i/p;for(let w=0;w<=n;w++){const T=w/n,g=Math.sin(T*Math.PI);a.push([t.start[0]+i*T+m*d*g,t.start[1]+r*T+g*.14,t.start[2]+l*T+v*d*g]);const R=st(0,.12,T)*st(1,.88,T),x=1+.08*Math.sin(T*17+t.seed);o.push(h(t.radiusStart,t.radiusEnd,T)*x*h(.68,1,R))}Vt(e,a,o,10,{uRepeat:2,vScale:.48,rootButtress:.22,rootCount:5,rootPhase:s()*6.28,capTop:!0,capBottom:!0,colBase:[.76,.8,.72],colTop:[.74,.78,.7]})}function Dt(t,e,s,n){const a=Math.sin(t*127.1+e*311.7+s*74.7+n*.0013)*43758.5453;return a-Math.floor(a)}function ge(t,e,s,n){const a=Math.floor(t),o=Math.floor(e),i=Math.floor(s),r=t-a,l=e-o,d=s-i,p=r*r*(3-2*r),m=l*l*(3-2*l),v=d*d*(3-2*d),w=Dt(a,o,i,n),T=Dt(a+1,o,i,n),g=Dt(a,o+1,i,n),R=Dt(a+1,o+1,i,n),x=Dt(a,o,i+1,n),C=Dt(a+1,o,i+1,n),k=Dt(a,o+1,i+1,n),z=Dt(a+1,o+1,i+1,n);return h(h(h(w,T,p),h(g,R,p),m),h(h(x,C,p),h(k,z,p),m),v)}function xe(t,e,s=!1){const n=s?7:9,a=s?12:14,{x:o,y:i,z:r,rotY:l,seed:d}=t,p=t.sx??t.rx??1,m=t.sy??t.ry??1,v=t.sz??t.rz??1,w=Math.cos(l),T=Math.sin(l),g=[];for(let C=0;C<=n;C++){const k=C/n,z=k*Math.PI,_=Math.sin(z),N=Math.cos(z),W=[];for(let E=0;E<=a;E++){const u=E/a,c=u*Math.PI*2,f=_*Math.cos(c),y=N,A=_*Math.sin(c),M=ge(f*1.9+4.1,y*2.4+1.7,A*1.9-2.3,d),b=ge(f*4.2-1.3,y*5+3.1,A*4.2+.9,d+77),L=Math.sin(y*9+M*3)*.055;let U=.78+M*.34+b*.12+L;s&&(U=.86+M*.18+b*.06);let I=f*p*U,F=y*m*U,B=A*v*U;s&&F>m*.45&&(F=h(F,m*.56,.72)),F<-m*.42&&(F=-m*.42);const V=o+I*w-B*T,X=i+F,Z=r+I*T+B*w;W.push([V,X,Z,u*2,k*2])}g.push(W)}const R=e.vCount,x=a+1;for(let C=0;C<=n;C++)for(let k=0;k<=a;k++){const z=g[C][k],_=g[C][(k-1+a)%a],N=g[C][(k+1)%a],W=g[Math.max(0,C-1)][k],E=g[Math.min(n,C+1)][k],u=[N[0]-_[0],N[1]-_[1],N[2]-_[2]],c=[E[0]-W[0],E[1]-W[1],E[2]-W[2]];let[f,y,A]=vt(...Xt(c,u));C===0&&(f=0,y=1,A=0),C===n&&(f=0,y=-1,A=0);const M=t.mossBoost??.9;e.addVertex(z[0],z[1],z[2],f,y,A,z[3],z[4],M,1,1)}for(let C=0;C<n;C++)for(let k=0;k<a;k++){const z=R+C*x+k,_=z+1,N=z+x,W=N+1;C>0&&e.addTri(z,N,_),C<n-1&&e.addTri(_,N,W)}}function ao(t=9){const e=new lt,s=2.39996323;for(let n=0;n<t;n++){const a=n<3?0:1,o=n*s,i=Math.cos(o),r=Math.sin(o),l=a===0?.68:.96+n%3*.1,d=l*.5,p=a===0?1.12:.72+n%2*.14,m=a===0?.42:.78,v=5,w=e.vCount;for(let T=0;T<=v;T++){const g=T/v,R=Math.sin(g*Math.PI*.56)*l*Math.cos(p*.45),x=Math.sin(p)*g*l-m*g*g*l*.55+.04,C=Math.sin(p)*l-2*m*g*l*.55,k=Math.cos(g*Math.PI*.56)*Math.PI*.56*l*Math.cos(p*.45),[z,_]=vt(-C,Math.max(.25,k),0);for(let N=0;N<=1;N++){const W=N,E=(W-.5)*d,u=i*R-r*E,c=x-Math.abs(W-.5)*.05,f=r*R+i*E,[y,A,M]=vt(i*z-r*(W-.5)*.25,Math.max(.35,_),r*z+i*(W-.5)*.25),b=h(.7,1.05,g);e.addVertex(u,c,f,y,A,M,W,g,b,b,b)}}for(let T=0;T<v;T++){const g=w+T*2;e.addTri(g,g+1,g+2),e.addTri(g+1,g+3,g+2)}}return e.toArrays()}function we(t=3,e=.78,s=.72,n=.22){const a=new lt;for(let o=0;o<t;o++){const i=o/t*Math.PI+o%2*.25,r=Math.cos(i),l=Math.sin(i),d=3,p=a.vCount;for(let m=0;m<=d;m++){const v=m/d,w=v*v*n;for(let T=0;T<=2;T++){const g=T/2,R=(g-.5)*e,x=-(g-.5)*(g-.5)*.14,C=r*R-l*(w+x),k=v*s,z=l*R+r*(w+x),_=h(.72,1.04,v);a.addVertex(C,k,z,-l*.35,.92,r*.35,g,v,_,_,_)}}for(let m=0;m<d;m++)for(let v=0;v<2;v++){const w=p+m*3+v;a.addTri(w,w+1,w+3),a.addTri(w+1,w+4,w+3)}}return a.toArrays()}function no(){const t=new lt,e=6,s=2.39996323;for(let n=0;n<e;n++){const a=n*s,o=n<2?.65:.28+n%2*.18,i=[Math.cos(a)*Math.cos(o),Math.sin(o),Math.sin(a)*Math.cos(o)],r=[-Math.sin(a),.15,Math.cos(a)],l=n<2?1.55:1.95,d=n<2?.95:.78;Ut(t,[Math.cos(a)*.15,.15+n%3*.25,Math.sin(a)*.15],i,r,l,l*1.05,.35,.18,[d*.88,d*1,d*.82])}return t.toArrays()}function ro(){const t=new lt,e=4;for(let s=0;s<2;s++){const n=s*Math.PI*.52,a=Math.cos(n),o=Math.sin(n),i=t.vCount;for(let r=0;r<=e;r++){const l=r/e,d=Math.sin(l*Math.PI)*.08;for(let p=0;p<=1;p++){const m=p,v=m-.5,w=a*v-o*d,T=-l,g=o*v+a*d;t.addVertex(w,T,g,-o,.25,a,m,1-l,.86,.92,.8)}}for(let r=0;r<e;r++){const l=i+r*2;t.addTri(l,l+1,l+2),t.addTri(l+1,l+3,l+2)}}return t.toArrays()}function ze(t,e,s,n,a=0){const o=e.length,i=t.vCount;for(let l=0;l<o;l++){const[d,p,m]=e[l],v=e[Math.max(0,l-1)],w=e[Math.min(o-1,l+1)],T=w[0]-v[0],g=w[1]-v[1],[R,x]=vt(g,-T,0);for(let C=0;C<=s;C++){const k=C/s,z=k*Math.PI*2,_=1+a*Math.sin(z*5+p*12)*st(.02,.14,d),N=d*_,W=Math.cos(z),E=Math.sin(z),u=n(l,o,k,z,d,p);t.addVertex(W*N,p,E*N,W*R,x,E*R,k,m,u[0],u[1],u[2])}}const r=s+1;for(let l=0;l<o-1;l++)for(let d=0;d<s;d++){const p=i+l*r+d;t.addTri(p,p+1,p+r),t.addTri(p+1,p+r+1,p+r)}}function io(){const t=new lt;return ze(t,[[.015,0,0],[.014,.04,.2],[.022,.08,.45],[.046,.115,.68],[.07,.132,.85],[.066,.138,.92],[.034,.118,.96],[.004,.108,1]],12,s=>{const n=s/7;return[h(.45,.72,n),h(.24,.34,n),h(.04,.025,n)]},.16),t.toArrays()}function co(){const t=new lt;return ze(t,[[.024,0,0],[.026,.02,.1],[.015,.06,.25],[.014,.11,.42],[.022,.118,.48],[.013,.132,.54],[.074,.135,.62],[.082,.148,.72],[.072,.175,.82],[.046,.198,.92],[.003,.208,1]],14,(s,n,a,o)=>s<=5?[.58,.54,.44]:s===6?[.38,.34,.26]:Math.sin(o*7+s*2.1)*Math.cos(s*3.7-o*3)>.64&&s>=7&&s<=9?[.74,.7,.58]:[.48,.038,.022],.04),t.toArrays()}function lo(){const t=new lt,e=10,s=4,n=t.vCount;for(let o=0;o<=s;o++){const i=o/s,r=h(.015,.14,i),l=h(.03,.006,i);for(let d=0;d<=e;d++){const p=d/e,m=(p-.5)*Math.PI*1.15,v=Math.sin(p*Math.PI*5)*.008*i,w=Math.sin(m)*r,T=Math.cos(m)*r,g=l+v,R=.5+.5*Math.sin(i*16),x=h(.16,.58,i*.72+R*.28),C=h(.09,.44,i*.78+R*.22),k=h(.04,.26,i*.82);t.addVertex(w,g,T,Math.sin(m)*.25,.95,Math.cos(m)*.25,p,i,x,C,k)}}const a=e+1;for(let o=0;o<s;o++)for(let i=0;i<e;i++){const r=n+o*a+i;t.addTri(r,r+a,r+1),t.addTri(r+1,r+a,r+a+1)}return t.toArrays()}function uo(){const t=new lt,e=[0,.5,1],s=[0,1];for(let n=0;n<2;n++)for(let a=0;a<3;a++){const o=e[a],i=s[n],r=(o-.5)*2,l=(i-.5)*2,d=Math.abs(r);t.addVertex(r,0,l,0,1,0,o,1-i,d,1,1)}return t.addTri(0,3,1),t.addTri(1,3,4),t.addTri(1,4,2),t.addTri(2,4,5),t.toArrays()}function ho(){const t=new lt,e=[[0,0,.04],[-.005,.004,.015],[.005,.004,.015],[0,-.003,-.045]],s=t.addVertex(...e[0],0,1,0,0,0,.05,.24,.3),n=t.addVertex(...e[1],-1,.5,0,0,0,.04,.2,.26),a=t.addVertex(...e[2],1,.5,0,0,0,.04,.2,.26),o=t.addVertex(...e[3],0,1,0,0,0,.03,.16,.22);t.addTri(s,n,a),t.addTri(n,o,a);const i=[[.012,.046,.005],[.002,.042,-.008]];for(const[r,l,d]of i)for(const p of[-1,1]){const m=t.addVertex(0,.003,r,0,1,0,0,0,.36,.44,.42),v=t.addVertex(p*l,.005,r+d,0,1,0,1,0,.45,.52,.5),w=t.addVertex(p*l*.65,.004,r+d-.008,0,1,0,1,1,.32,.4,.38);p>0?t.addTri(m,w,v):t.addTri(m,v,w)}return t.toArrays()}function De({useProbes:t=!0,useTerrainGI:e=!1}={}){return`
precision highp float;
${t?"precision highp sampler3D;":""}

const float PI = 3.14159265359;
const float WORLD_SIZE = 96.0;
const float WATER_Y = -0.35;

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
uniform int uGIMode;       // 0 = Full PBR + C++ GI, 1 = Direct Sun Only, 2 = C++ GI Bounce Only
uniform float uGIBoost;    // 1.0 default
uniform float uFlashlight; // 0.0 or 1.0
uniform vec3 uCamPos;
uniform vec3 uCamDir;

${t?`
// C++ Path-Traced 3D L1 SH Irradiance Probe Volume (36x14x36)
uniform sampler3D uProbeSH0;
uniform sampler3D uProbeSHX;
uniform sampler3D uProbeSHY;
uniform sampler3D uProbeSHZ;
uniform vec3 uProbeMin;
uniform vec3 uProbeMax;
`:""}

${e?`
// C++ Path-Traced 512x512 Terrain HDR Irradiance Lightmap
uniform sampler2D uTerrainGI;
`:""}

// C++ Path-Traced Bent Normal + Soft Sun Transmittance (shared across all materials)
uniform sampler2D uTerrainBent;

// Real-time High-Res Sun Shadow Map (dappled leaves + trunks)
uniform sampler2D uShadowMap;
uniform mat4 uShadowMatrix;
uniform vec2 uShadowTexelSize;

float saturate(float x) { return clamp(x, 0.0, 1.0); }

float interleavedGradientNoise(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i), hash31(i + vec3(1,0,0)), f.x),
        mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
        mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

// Physical Golden-Hour Sky Dome (matched to C++ GI baker)
vec3 evalGoldenSky(vec3 dir) {
  float up = saturate(dir.y);
  float horiz = pow(max(1.0 - up, 1e-4), 3.2);
  vec3 zenith = vec3(0.22, 0.46, 0.92);
  vec3 horizonCol = vec3(1.38, 0.88, 0.46);
  vec3 sky = mix(zenith, horizonCol, horiz);
  float sunCos = max(1e-4, dot(dir, uSunDir));
  float mie = pow(sunCos, 6.0) * 1.18 + pow(sunCos, 42.0) * 2.6;
  sky += vec3(1.0, 0.66, 0.28) * mie;
  float sunDisc = smoothstep(0.9982, 0.9994, sunCos);
  sky += vec3(14.0, 9.5, 4.5) * sunDisc;
  return sky * 0.94;
}

${t?`
// Sample C++ path-traced 3D L1 Spherical Harmonics multi-bounce GI
vec3 sampleProbeGI(vec3 worldPos, vec3 N) {
  vec3 uvw = clamp((worldPos - uProbeMin) / (uProbeMax - uProbeMin), 0.015, 0.985);
  vec3 c0 = texture(uProbeSH0, uvw).rgb;
  vec3 cx = texture(uProbeSHX, uvw).rgb;
  vec3 cy = texture(uProbeSHY, uvw).rgb;
  vec3 cz = texture(uProbeSHZ, uvw).rgb;
  vec3 irr = c0 + cx * N.x + cy * N.y + cz * N.z;
  return max(irr, c0 * 0.22) * uGIBoost;
}
`:""}

${e?`
// Sample C++ path-traced 512x512 Terrain HDR Irradiance + Directional Bent Normal
vec3 sampleTerrainGI(vec2 worldXZ, vec3 N, out float skyVis, out float softSunHint) {
  vec2 uv = clamp(worldXZ / WORLD_SIZE + 0.5, 0.002, 0.998);
  vec4 giSample = texture(uTerrainGI, uv);
  vec4 bentSample = texture(uTerrainBent, uv);
  skyVis = giSample.a;
  softSunHint = bentSample.a;
  vec3 bRaw = bentSample.rgb * 2.0 - 1.0 + vec3(0.0, 0.002, 0.0);
  vec3 bentDir = bRaw * inversesqrt(max(dot(bRaw, bRaw), 1e-6));
  float dirMod = mix(0.76, 1.24, saturate(dot(N, bentDir) * 0.5 + 0.5));
  return max(giSample.rgb, vec3(0.0)) * dirMod * uGIBoost;
}
`:""}

// 12-tap Vogel-disk PCF sun shadow map with normal-offset bias & golden-angle noise rotation
float sampleSunShadow(vec3 worldPos, vec3 N) {
  float ndl = saturate(dot(N, uSunDir));
  vec3 biasedPos = worldPos + N * mix(0.085, 0.025, ndl) + uSunDir * 0.04;
  vec4 sc = uShadowMatrix * vec4(biasedPos, 1.0);
  vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
  if (proj.x < 0.002 || proj.x > 0.998 || proj.y < 0.002 || proj.y > 0.998 || proj.z > 0.999) {
    vec2 uv = clamp(worldPos.xz / WORLD_SIZE + 0.5, 0.002, 0.998);
    return texture(uTerrainBent, uv).a;
  }

  float angle = interleavedGradientNoise(gl_FragCoord.xy) * 6.2831853;
  float ca = cos(angle), sa = sin(angle);
  mat2 rot = mat2(ca, -sa, sa, ca);
  float radius = 2.35;
  float shadow = 0.0;
  float depthBias = mix(0.00055, 0.00018, ndl);

  const int SAMPLES = 12;
  for (int i = 0; i < SAMPLES; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / float(SAMPLES));
    float theta = fi * 2.3999632;
    vec2 off = rot * (vec2(cos(theta), sin(theta)) * r * radius) * uShadowTexelSize;
    float mapDepth = texture(uShadowMap, proj.xy + off).r;
    shadow += (proj.z - depthBias <= mapDepth) ? 1.0 : 0.0;
  }
  float sm = shadow / float(SAMPLES);

  vec2 edgeD = min(proj.xy, 1.0 - proj.xy);
  float edgeFade = smoothstep(0.0, 0.06, min(edgeD.x, edgeD.y));
  vec2 uv = clamp(worldPos.xz / WORLD_SIZE + 0.5, 0.002, 0.998);
  float bakedHint = texture(uTerrainBent, uv).a;
  return mix(bakedHint, sm, edgeFade);
}

// Cook-Torrance GGX Direct Sun BRDF (clamped for FP16/mobile HDR safety)
vec3 evalDirectSunPBR(vec3 albedo, vec3 N, vec3 V, float roughness, float f0Val, float shadow) {
  if (uGIMode == 2) return vec3(0.0);
  float NdotL = max(dot(N, uSunDir), 0.0);
  if (NdotL <= 0.0001 || shadow <= 0.0001) return vec3(0.0);

  vec3 hRaw = uSunDir + V;
  vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
  float NdotV = max(dot(N, V), 0.001);
  float NdotH = max(dot(N, H), 0.0);
  float VdotH = saturate(dot(V, H));

  float rClamped = clamp(roughness, 0.08, 1.0);
  float a = rClamped * rClamped;
  float a2 = a * a;
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  float D = min(a2 / (PI * denom * denom + 1e-5), 80.0);

  float k = (rClamped + 1.0);
  k = (k * k) / 8.0;
  float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));

  vec3 F0 = vec3(f0Val);
  float omv = max(1.0 - VdotH, 1e-4);
  vec3 F = F0 + (1.0 - F0) * (omv * omv * omv * omv * omv);

  vec3 spec = min((D * G * F) / (4.0 * NdotV * NdotL + 0.001), vec3(4.0));
  vec3 kD = (vec3(1.0) - F);
  vec3 diffTerm = (kD * albedo / PI) * uSunColor;
  vec3 specTerm = min(spec * uSunColor, vec3(4.5));
  return (diffTerm + specTerm) * NdotL * shadow;
}

// Physical Indirect Specular IBL (ambient sky sheen without unshadowed sun-disc duplication!)
vec3 evalIndirectSpec(vec3 N, vec3 V, float roughness, float f0Val, vec3 giIrr, float skyVis) {
  if (uGIMode == 1) return vec3(0.0);
  vec3 R = reflect(-V, N);
  float NdotV = saturate(dot(N, V));
  float omv = max(1.0 - NdotV, 1e-4);
  float fres = omv * omv * omv * omv * omv;
  vec3 F = vec3(f0Val) + (max(vec3(1.0 - roughness), vec3(f0Val)) - vec3(f0Val)) * fres;
  vec3 reflDir = vec3(R.x, max(R.y, 0.04), R.z);
  reflDir *= inversesqrt(max(dot(reflDir, reflDir), 1e-6));
  float up = saturate(reflDir.y);
  float horiz = pow(max(1.0 - up, 1e-4), 2.8);
  vec3 ambientSky = mix(vec3(0.22, 0.44, 0.84), vec3(1.05, 0.72, 0.40), horiz);
  vec3 skyRefl = mix(giIrr * 1.10, ambientSky, skyVis * (1.0 - roughness * 0.72));
  return min(skyRefl * F * (1.0 - roughness * 0.80) * 0.48, vec3(2.2));
}

// Warm handheld forest lantern / trail flashlight (toggle with F or lantern button)
vec3 evalFlashlight(vec3 worldPos, vec3 albedo, vec3 N, vec3 V, float roughness) {
  if (uFlashlight < 0.01) return vec3(0.0);
  vec3 toLight = uCamPos + vec3(0.0, -0.18, 0.0) - worldPos;
  float dist = length(toLight);
  if (dist > 22.0) return vec3(0.0);
  vec3 L = toLight / max(dist, 0.001);
  float spot = dot(-L, normalize(uCamDir));
  float cone = smoothstep(0.76, 0.96, spot);
  if (cone <= 0.001) return vec3(0.0);
  float atten = 1.0 / (1.0 + 0.09 * dist + 0.045 * dist * dist);
  float ndl = max(dot(N, L), 0.0);
  vec3 hRaw = L + V;
  vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
  float ndh = max(dot(N, H), 1e-4);
  float spec = pow(ndh, mix(48.0, 6.0, roughness)) * (1.0 - roughness) * 0.25;
  vec3 lampCol = vec3(1.0, 0.80, 0.52) * 7.5 * uFlashlight * cone * atten;
  return (albedo / PI + vec3(spec)) * lampCol * ndl;
}

// Height-layered Golden-Hour Forest Aerial Perspective
vec3 applyForestAtmosphere(vec3 color, vec3 worldPos) {
  if (uGIMode == 1) return color;
  vec3 viewVec = worldPos - uCamPos;
  float dist = length(viewVec);
  vec3 V = viewVec / max(dist, 0.001);

  float effectiveDist = max(dist - 5.5, 0.0);
  float avgY = 0.5 * (uCamPos.y + worldPos.y);
  float heightDensity = exp(-max(avgY - WATER_Y, 0.0) * 0.22);
  float fogAmount = 1.0 - exp(-effectiveDist * (0.0038 + 0.0046 * heightDensity));
  fogAmount = clamp(fogAmount, 0.0, 0.68);

  float sunAlign = max(dot(V, uSunDir), 0.0);
  vec3 coolForestMist = vec3(0.055, 0.115, 0.105);
  vec3 warmSunMist = vec3(0.72, 0.46, 0.21);
  vec3 fogColor = mix(coolForestMist, warmSunMist, (sunAlign * sunAlign * sunAlign) * 0.72 + 0.12 * smoothstep(0.0, 0.45, V.y));

  ${t?"vec3 probeTint = sampleProbeGI(mix(uCamPos, worldPos, 0.5), vec3(0.0, 1.0, 0.0));":`vec2 midUv = clamp(mix(uCamPos.xz, worldPos.xz, 0.5) / WORLD_SIZE + 0.5, 0.002, 0.998);
       vec3 probeTint = texture(uTerrainGI, midUv).rgb * uGIBoost;`}
  fogColor *= mix(0.65, 1.15, clamp(probeTint.g * 1.2, 0.0, 1.0));

  return mix(color, fogColor, fogAmount);
}

// NaN-proof tangent-space normal perturbation from screen-space derivatives
vec3 perturbNormal(vec3 N, vec3 pos, vec2 uv, vec3 mapN, float scale) {
  vec3 Nn = N * inversesqrt(max(dot(N, N), 1e-8));
  vec3 q0 = dFdx(pos);
  vec3 q1 = dFdy(pos);
  vec2 st0 = dFdx(uv);
  vec2 st1 = dFdy(uv);

  vec3 Sraw = q0 * st1.t - q1 * st0.t;
  vec3 Sproj = Sraw - Nn * dot(Nn, Sraw);
  float sLen2 = dot(Sproj, Sproj);
  vec3 S;
  if (sLen2 > 1e-10) {
    S = Sproj * inversesqrt(sLen2);
  } else {
    vec3 upRef = abs(Nn.y) < 0.98 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    S = normalize(cross(upRef, Nn));
  }
  vec3 T = cross(Nn, S);
  vec3 nm = vec3((mapN.xy * 2.0 - 1.0) * scale, max(mapN.z * 2.0 - 1.0, 0.15));
  vec3 res = S * nm.x + T * nm.y + Nn * nm.z;
  return res * inversesqrt(max(dot(res, res), 1e-8));
}
`}const ee=De({useProbes:!0,useTerrainGI:!1}),fo=De({useProbes:!1,useTerrainGI:!0}),po=`
in vec4 aWeights;   // duff, moss, pebbles, rock
in vec2 aWetTrail;  // wetness, trail

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out vec4 vWeights;
out vec2 vWetTrail;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  vWeights = aWeights;
  vWetTrail = aWetTrail;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,mo=`
${fo}

uniform sampler2D uDuffAlb, uDuffNorm, uDuffOrm;
uniform sampler2D uMossAlb, uMossNorm, uMossOrm;
uniform sampler2D uPebbleAlb, uPebbleNorm;
uniform sampler2D uRockAlb, uRockNorm;
uniform float uClipWater;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec4 vWeights;
in vec2 vWetTrail;

out vec4 fragColor;

float causticPattern(vec2 p, float t) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float minD = 1.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 nb = vec2(float(x), float(y));
      vec2 rnd = fract(sin(vec2(dot(i + nb, vec2(127.1, 311.7)), dot(i + nb, vec2(269.5, 183.3)))) * 43758.5453);
      vec2 pt = nb + 0.5 + 0.42 * sin(t * 1.35 + 6.2831 * rnd) - f;
      minD = min(minD, dot(pt, pt));
    }
  }
  return pow(saturate(minD * 1.45), 2.4);
}

void sampleMatOrm(sampler2D tAlb, sampler2D tNorm, sampler2D tOrm, vec2 uv, float macroMix,
                  out vec3 alb, out vec3 nrm, out vec3 orm) {
  vec2 uvB = mat2(0.8, -0.6, 0.6, 0.8) * (uv * 0.43) + vec2(0.37, 0.61);
  alb = mix(texture(tAlb, uv).rgb, texture(tAlb, uvB).rgb, macroMix * 0.32);
  nrm = normalize(mix(texture(tNorm, uv).rgb, texture(tNorm, uvB).rgb, macroMix * 0.25));
  orm = mix(texture(tOrm, uv).rgb, texture(tOrm, uvB).rgb, macroMix * 0.28);
}

void sampleMatDerived(sampler2D tAlb, sampler2D tNorm, vec2 uv, float macroMix, float roughMin, float roughMax,
                      out vec3 alb, out vec3 nrm, out vec3 orm) {
  vec2 uvB = mat2(0.8, -0.6, 0.6, 0.8) * (uv * 0.43) + vec2(0.37, 0.61);
  alb = mix(texture(tAlb, uv).rgb, texture(tAlb, uvB).rgb, macroMix * 0.32);
  nrm = normalize(mix(texture(tNorm, uv).rgb, texture(tNorm, uvB).rgb, macroMix * 0.25));
  float lum = dot(alb, vec3(0.299, 0.587, 0.114));
  float h = clamp(0.25 + lum * 1.45, 0.0, 1.0);
  float ao = clamp(0.62 + 0.38 * h, 0.35, 1.0);
  float rgh = mix(roughMax, roughMin, h);
  orm = vec3(ao, rgh, h);
}

void main() {
  if (uClipWater > 0.5 && vWorldPos.y < WATER_Y - 0.04) discard;

  vec3 Ngeo = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorldPos);
  vec2 wp = vWorldPos.xz;

  float macroNoise = vnoise3(vec3(wp * 0.12, 1.7));
  float microVar = vnoise3(vec3(wp * 0.42, 4.3));

  vec3 duffAlb, duffN, duffO;
  vec3 mossAlb, mossN, mossO;
  vec3 pebAlb, pebN, pebO;
  vec3 rockAlb, rockN, rockO;

  sampleMatOrm(uDuffAlb, uDuffNorm, uDuffOrm, wp * 0.42, macroNoise, duffAlb, duffN, duffO);
  sampleMatOrm(uMossAlb, uMossNorm, uMossOrm, wp * 0.52, macroNoise, mossAlb, mossN, mossO);
  sampleMatDerived(uPebbleAlb, uPebbleNorm, wp * 0.58, macroNoise, 0.18, 0.46, pebAlb, pebN, pebO);
  sampleMatDerived(uRockAlb, uRockNorm, wp * 0.28, macroNoise, 0.56, 0.88, rockAlb, rockN, rockO);

  vec4 w = vWeights;
  float depth = 0.24;
  float hDuff = duffO.b + w.x;
  float hMoss = mossO.b + w.y;
  float hPeb  = pebO.b + w.z;
  float hRock = rockO.b + w.w;
  float hMax = max(max(hDuff, hMoss), max(hPeb, hRock)) - depth;
  vec4 bw = max(vec4(hDuff, hMoss, hPeb, hRock) - hMax, 0.0) * step(0.001, w);
  bw /= max(bw.x + bw.y + bw.z + bw.w, 1e-5);

  vec3 albedo = duffAlb * bw.x + mossAlb * bw.y + pebAlb * bw.z + rockAlb * bw.w;
  vec3 mapN   = normalize(duffN * bw.x + mossN * bw.y + pebN * bw.z + rockN * bw.w);
  vec3 orm    = duffO * bw.x + mossO * bw.y + pebO * bw.z + rockO * bw.w;

  float colorTint = mix(0.84, 1.16, macroNoise * 0.65 + microVar * 0.35);
  albedo *= vec3(colorTint, mix(colorTint, colorTint * 1.04, bw.y), colorTint * 0.96);
  albedo = mix(albedo, albedo * vec3(0.86, 0.81, 0.74), vWetTrail.y * 0.45);

  float ao = orm.r;
  float roughness = orm.g;

  float aboveWater = smoothstep(WATER_Y - 0.04, WATER_Y + 0.04, vWorldPos.y);
  float wet = saturate(vWetTrail.x + (1.0 - smoothstep(WATER_Y - 0.05, WATER_Y + 0.36, vWorldPos.y)) * 0.75);
  albedo *= mix(1.0, 0.48, wet * 0.85);
  // Damp shoreline stones have a satin sheen (r>=0.28); submerged stones under water match water IOR (no fake chrome mirror!)
  float shoreRough = mix(roughness, 0.28, wet * 0.85);
  roughness = mix(max(roughness, 0.60), shoreRough, aboveWater);
  float f0 = mix(0.004, mix(0.035, 0.05, wet), aboveWater);

  vec3 N = perturbNormal(Ngeo, vWorldPos, wp * 0.46, mapN, mix(0.95, 0.55, wet));

  float shadow = sampleSunShadow(vWorldPos, Ngeo);
  vec3 direct = evalDirectSunPBR(albedo, N, V, roughness, f0, shadow);

  if (vWorldPos.y < WATER_Y + 0.02 && uGIMode != 2) {
    float subDepth = WATER_Y - vWorldPos.y;
    vec2 cUv = wp * 1.55 + vec2(uTime * 0.18, -uTime * 0.32);
    float c1 = causticPattern(cUv, uTime);
    float c2 = causticPattern(cUv * 1.38 - vec2(uTime * 0.24, uTime * 0.16), uTime * 1.15);
    float caustics = (c1 + c2) * 0.65 * shadow * exp(-subDepth * 1.4) * smoothstep(0.0, 0.12, subDepth);
    direct += albedo * uSunColor * vec3(0.95, 1.12, 0.85) * caustics * 1.15;
  }

  float skyVis = 1.0, softSunHint = 0.5;
  vec3 giIrr = sampleTerrainGI(wp, N, skyVis, softSunHint);
  vec3 indirectDiff = (uGIMode == 1) ? (albedo * vec3(0.03, 0.04, 0.05)) : (albedo * giIrr * ao);
  vec3 indirectSpec = evalIndirectSpec(N, V, roughness, f0, giIrr, skyVis) * ao * mix(0.08, 1.0, aboveWater);
  vec3 lantern = evalFlashlight(vWorldPos, albedo, N, V, roughness);

  vec3 color = direct + indirectDiff + indirectSpec + lantern;

  if (vWorldPos.y < WATER_Y) {
    float d = WATER_Y - vWorldPos.y;
    vec3 absorb = exp(-d * vec3(0.62, 0.24, 0.30));
    color *= absorb;
  }

  color = applyForestAtmosphere(color, vWorldPos);
  fragColor = vec4(clamp(color, vec3(0.0), vec3(24.0)), 1.0);
}
`,vo=`
out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out vec3 vColor;

void main() {
  vec4 localPos = vec4(position, 1.0);
  vec3 localNorm = normal;

  #ifdef USE_INSTANCING
    localPos = instanceMatrix * localPos;
    localNorm = mat3(instanceMatrix) * localNorm;
  #endif

  vec4 wp = modelMatrix * localPos;
  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * localNorm);
  vUv = uv;

  #ifdef USE_COLOR
    vColor = color;
  #else
    vColor = vec3(1.0);
  #endif

  #ifdef USE_INSTANCING_COLOR
    vColor *= instanceColor;
  #endif

  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,go=`
${ee}

uniform sampler2D uAlbedoMap;
uniform sampler2D uNormalMap;
uniform sampler2D uOrmMap;
uniform sampler2D uMossAlb;
uniform sampler2D uMossNorm;

uniform float uUseTex;        // 1.0 for textured bark/rock/logs, 0.0 for vertex-colored sculpted mushrooms/fauna
uniform float uMossStrength;  // world-upward moss accumulation factor (0..1)
uniform float uNormalScale;
uniform float uRoughnessBase;
uniform float uSssStrength;   // translucent subsurface glow (mushrooms!)
uniform float uClipWater;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec3 vColor;

out vec4 fragColor;

void main() {
  if (uClipWater > 0.5 && vWorldPos.y < WATER_Y - 0.05) discard;

  vec3 Ngeo = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorldPos);

  vec3 albedo = vColor;
  vec3 N = Ngeo;
  float ao = 1.0;
  float roughness = uRoughnessBase;

  if (uUseTex > 0.5) {
    vec3 texAlb = texture(uAlbedoMap, vUv).rgb;
    vec3 texNorm = texture(uNormalMap, vUv).rgb;
    vec3 texOrm = texture(uOrmMap, vUv).rgb;

    // For boulders/rocks, vColor.r encodes mossBoost rather than darkening albedo
    float tint = mix(vColor.g, 1.0, 0.35);
    albedo = texAlb * mix(vColor, vec3(tint), step(0.55, uMossStrength) * 0.6);
    ao = texOrm.r;
    roughness = texOrm.g;
    N = perturbNormal(Ngeo, vWorldPos, vUv, texNorm, uNormalScale);

    // World-space upward velvet bryophyte moss accumulation on boulders, nurse logs, and gnarled limbs!
    if (uMossStrength > 0.01) {
      float mossNoise = vnoise3(vWorldPos * 1.15) * 0.65 + vnoise3(vWorldPos * 3.4) * 0.35;
      float upFace = smoothstep(0.32, 0.78, Ngeo.y + (mossNoise - 0.45) * 0.55);
      // Damp north/base moss climbing lower bark trunks
      float baseMoss = smoothstep(2.4, -0.2, vWorldPos.y) * smoothstep(0.42, 0.72, mossNoise) * 0.45;
      float mossMask = saturate((upFace + baseMoss) * uMossStrength);
      // Keep moss above water surface
      mossMask *= smoothstep(WATER_Y - 0.02, WATER_Y + 0.28, vWorldPos.y);

      // Compute derivatives uniformly inside uniform uMossStrength branch (never inside per-pixel mossMask if!)
      vec2 mUv = vWorldPos.xz * 0.75 + vWorldPos.y * 0.25;
      vec3 mAlb = texture(uMossAlb, mUv).rgb * mix(0.85, 1.15, mossNoise);
      vec3 mNorm = texture(uMossNorm, mUv).rgb;
      vec3 Nm = perturbNormal(Ngeo, vWorldPos, mUv, mNorm, 0.95);
      albedo = mix(albedo, mAlb, mossMask);
      vec3 nBlend = mix(N, Nm, mossMask * 0.85);
      N = nBlend * inversesqrt(max(dot(nBlend, nBlend), 1e-6));
      roughness = mix(roughness, 0.88, mossMask);
    }
  } else {
    // Organic subtle micro-noise for sculpted 3D mushrooms & fauna
    float n = vnoise3(vWorldPos * 28.0);
    albedo *= mix(0.90, 1.10, n);
  }

  // Wet shoreline darkening & satin water gloss (submerged rock stays diffuse under water!)
  float aboveWater = smoothstep(WATER_Y - 0.04, WATER_Y + 0.04, vWorldPos.y);
  float wet = saturate(1.0 - smoothstep(WATER_Y - 0.05, WATER_Y + 0.34, vWorldPos.y));
  albedo *= mix(1.0, 0.50, wet * 0.85);
  float shoreRough = mix(roughness, 0.28, wet * 0.85);
  roughness = mix(max(roughness, 0.58), shoreRough, aboveWater);
  float f0 = mix(0.005, mix(0.04, 0.055, wet), aboveWater);

  // Direct Sun + Crisp 12-tap Vogel PCF Shadows
  float shadow = sampleSunShadow(vWorldPos, Ngeo);
  vec3 direct = evalDirectSunPBR(albedo, N, V, roughness, f0, shadow);

  // Backlit subsurface warmth for mushrooms (chanterelles, amanitas, bracket fungi)
  if (uSssStrength > 0.01 && uGIMode != 2) {
    float wrapNdl = saturate((dot(N, uSunDir) + 0.55) / 1.55);
    float backDot = max(saturate(dot(-V, uSunDir + N * 0.3)), 1e-4);
    float backGlow = pow(backDot, 2.5);
    direct += albedo * uSunColor * (wrapNdl * 0.25 + backGlow * 0.65) * uSssStrength * (0.35 + 0.65 * shadow);
  }

  // C++ Path-Traced 3D L1 SH Multi-Bounce GI!
  vec3 giIrr = sampleProbeGI(vWorldPos + Ngeo * 0.18, N);
  vec3 indirectDiff = (uGIMode == 1) ? (albedo * vec3(0.03, 0.04, 0.05)) : (albedo * giIrr * ao);
  float skyApprox = saturate(0.25 + 0.55 * N.y);
  vec3 indirectSpec = evalIndirectSpec(N, V, roughness, f0, giIrr, skyApprox) * ao;
  vec3 lantern = evalFlashlight(vWorldPos, albedo, N, V, roughness);

  vec3 color = direct + indirectDiff + indirectSpec + lantern;
  color = applyForestAtmosphere(color, vWorldPos);
  fragColor = vec4(clamp(color, vec3(0.0), vec3(24.0)), 1.0);
}
`,xo=`
uniform float uTime;
uniform float uWindAmp;
uniform float uWindFreq;
uniform float uHanging;   // 1.0 for hanging moss (pinned at v=1 top), 0.0 for grounded plants/canopy
uniform float uButterfly; // 1.0 for articulated flapping butterfly wings!

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out vec3 vColor;

void main() {
  vec3 pos = position;
  vec3 norm = normal;

  #ifdef USE_COLOR
    vec3 col = color;
  #else
    vec3 col = vec3(1.0);
  #endif

  // Articulated butterfly wing flapping driven by vertex color R = |x|
  if (uButterfly > 0.5) {
    float wingMask = col.r;
    float flapPhase = uTime * 11.5;
    #ifdef USE_INSTANCING
      flapPhase += instanceMatrix[3][0] * 3.1 + instanceMatrix[3][2] * 2.7;
    #endif
    float angle = sin(flapPhase) * 0.92;
    float signX = sign(pos.x);
    float rx = abs(pos.x);
    pos.x = signX * rx * cos(angle);
    pos.y += rx * sin(angle);
    col = vec3(1.0);
  }

  vec4 localPos = vec4(pos, 1.0);
  vec3 localNorm = norm;

  #ifdef USE_INSTANCING
    localPos = instanceMatrix * localPos;
    localNorm = mat3(instanceMatrix) * localNorm;
  #endif

  vec4 wp = modelMatrix * localPos;

  // Organic traveling wind gust wave
  if (uWindAmp > 0.0001 && uButterfly < 0.5) {
    float pinWeight = uHanging > 0.5 ? (1.0 - uv.y) : uv.y;
    pinWeight = pinWeight * pinWeight;
    float phase = wp.x * 0.22 + wp.z * 0.17 + wp.y * 0.09;
    float gust = sin(uTime * uWindFreq + phase) + 0.45 * sin(uTime * uWindFreq * 2.13 - phase * 1.4);
    float flutter = sin(uTime * (uWindFreq * 3.8) + wp.x * 2.7 + wp.z * 2.3) * 0.22;
    wp.x += (gust + flutter) * uWindAmp * pinWeight;
    wp.z += (gust * 0.65 - flutter) * uWindAmp * pinWeight;
    wp.y -= abs(gust) * uWindAmp * 0.18 * pinWeight;
  }

  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * localNorm);
  vUv = uv;
  vColor = col;

  #ifdef USE_INSTANCING_COLOR
    vColor *= instanceColor;
  #endif

  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,wo=`
${ee}

uniform sampler2D uMap;
uniform float uAlphaCutoff;
uniform float uTranslucency;
uniform vec3 uSssTint;
uniform float uClipWater;
uniform float uRoughness;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec3 vColor;

out vec4 fragColor;

void main() {
  if (uClipWater > 0.5 && vWorldPos.y < WATER_Y - 0.05) discard;

  vec4 tex = texture(uMap, vUv);
  if (tex.a < uAlphaCutoff) discard;

  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCamPos - vWorldPos);

  vec3 albedo = tex.rgb * vColor;

  // Two-sided wrapped diffuse + sharp specular leaf waxy highlight + backlit chlorophyll SSS!
  float shadow = sampleSunShadow(vWorldPos, N);
  float rawNdl = dot(N, uSunDir);
  float wrapNdl = saturate((rawNdl + 0.38) / 1.38);

  vec3 direct = vec3(0.0);
  if (uGIMode != 2) {
    // Crisp sunlit leaf face + subtle waxy cuticle specular
    vec3 H = normalize(uSunDir + V);
    float spec = pow(max(dot(N, H), 0.0), mix(36.0, 12.0, uRoughness)) * (1.0 - uRoughness) * 0.16;
    direct += (albedo / PI * wrapNdl + vec3(spec) * max(rawNdl, 0.0)) * uSunColor * shadow;

    // Backlit translucent chlorophyll sun glow (luminous golden-emerald when looking toward sun!)
    float backAlign = pow(saturate(dot(-V, uSunDir + N * 0.28)), 3.0);
    float backFace = saturate(-rawNdl * 0.65 + 0.45);
    vec3 sss = albedo * uSssTint * uSunColor * uTranslucency * (backAlign * 0.95 + backFace * 0.35) * shadow;
    direct += sss;
  }

  // C++ Path-Traced 3D L1 SH Multi-Bounce GI!
  // Sample soft omni-directional spherical irradiance biased slightly upward for lush foliage bounce
  vec3 giFront = sampleProbeGI(vWorldPos, normalize(mix(N, vec3(0.0, 1.0, 0.0), 0.35)));
  vec3 giBack  = sampleProbeGI(vWorldPos, -N);
  vec3 giIrr = giFront + giBack * uTranslucency * 0.32 * uSssTint;
  vec3 indirect = (uGIMode == 1) ? (albedo * vec3(0.03, 0.04, 0.04)) : (albedo * giIrr);

  vec3 lantern = evalFlashlight(vWorldPos, albedo, N, V, uRoughness);
  vec3 color = direct + indirect + lantern;
  color = applyForestAtmosphere(color, vWorldPos);

  fragColor = vec4(color, 1.0);
}
`,Mo=`
uniform float uTime;
uniform float uWindAmp;
uniform float uWindFreq;
uniform float uHanging;

out vec2 vUv;

void main() {
  vec4 localPos = vec4(position, 1.0);
  #ifdef USE_INSTANCING
    localPos = instanceMatrix * localPos;
  #endif
  vec4 wp = modelMatrix * localPos;

  if (uWindAmp > 0.0001) {
    float pinWeight = uHanging > 0.5 ? (1.0 - uv.y) : uv.y;
    pinWeight = pinWeight * pinWeight;
    float phase = wp.x * 0.22 + wp.z * 0.17 + wp.y * 0.09;
    float gust = sin(uTime * uWindFreq + phase) + 0.45 * sin(uTime * uWindFreq * 2.13 - phase * 1.4);
    wp.x += gust * uWindAmp * pinWeight;
    wp.z += gust * 0.65 * uWindAmp * pinWeight;
  }

  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,bo=`
precision highp float;
uniform sampler2D uMap;
uniform float uAlphaCutoff;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float a = texture(uMap, vUv).a;
  if (a < uAlphaCutoff) discard;
  fragColor = vec4(gl_FragCoord.z, 0.0, 0.0, 1.0);
}
`,yo=`
in float aDepth; // Exact depth below WATER_Y (precomputed from getTerrainHeight)
in vec2 aFlow;   // Creek flow velocity direction

out vec3 vWorldPos;
out vec4 vClipPos;
out float vDepth;
out vec2 vFlow;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vDepth = aDepth;
  vFlow = aFlow;
  vClipPos = projectionMatrix * viewMatrix * wp;
  gl_Position = vClipPos;
}
`,So=`
${ee}

uniform sampler2D uPlanarRefl;

in vec3 vWorldPos;
in vec4 vClipPos;
in float vDepth;
in vec2 vFlow;

out vec4 fragColor;

// Delicate capillary woodland brook & calm Emerald Pool ripples (no coarse washboard waves!)
vec3 waterNormal(vec2 p, vec2 flow, float t) {
  vec2 d = vec2(0.0);
  vec2 adv = p - flow * t * 0.42;

  const vec2 dirs[5] = vec2[](
    vec2(0.86, 0.51),
    vec2(-0.42, 0.91),
    vec2(0.24, -0.97),
    vec2(-0.94, -0.34),
    vec2(0.68, -0.73)
  );
  const float freqs[5] = float[](4.8, 8.2, 13.4, 21.0, 31.5);
  const float speeds[5] = float[](1.5, -2.1, 2.8, -3.4, 4.5);
  const float amps[5] = float[](0.0020, 0.0014, 0.00095, 0.00062, 0.00040);

  for (int i = 0; i < 5; i++) {
    float ph = dot(adv, dirs[i]) * freqs[i] + t * speeds[i] + float(i) * 1.73;
    float deriv = cos(ph) * freqs[i] * amps[i];
    d += dirs[i] * deriv;
  }

  // Fine organic micro-eddy texture
  float n1 = vnoise3(vec3(adv * 3.8, t * 0.45));
  float n2 = vnoise3(vec3(adv * 3.8 + vec2(0.12, 0.0), t * 0.45));
  float n3 = vnoise3(vec3(adv * 3.8 + vec2(0.0, 0.12), t * 0.45));
  d += vec2(n2 - n1, n3 - n1) * 0.09;

  return normalize(vec3(-d.x, 1.0, -d.y));
}

void main() {
  if (vDepth <= 0.002) discard;

  vec3 V = normalize(uCamPos - vWorldPos);
  float flowSpeed = length(vFlow);
  vec3 Nraw = waterNormal(vWorldPos.xz, vFlow, uTime);
  // Calm glass-like mirror in Emerald Pool, delicate flowing capillary shimmer in narrow brook
  vec3 N = normalize(mix(vec3(0.0, 1.0, 0.0), Nraw, mix(0.42, 0.95, saturate(flowSpeed))));

  // Real-time planar reflection lookup: reflCam has up=(0,-1,0) which rotates 180 deg -> flip BOTH x and y!
  vec2 ndc = vClipPos.xy / max(vClipPos.w, 0.0001) * 0.5 + 0.5;
  vec2 reflUv = vec2(1.0 - ndc.x, 1.0 - ndc.y) + N.xz * 0.075;
  reflUv = clamp(reflUv, 0.004, 0.996);
  vec3 rawRefl = texture(uPlanarRefl, reflUv).rgb;
  vec3 planarRefl = vec3(
    (isnan(rawRefl.x) || isinf(rawRefl.x)) ? 0.08 : max(rawRefl.x, 0.0),
    (isnan(rawRefl.y) || isinf(rawRefl.y)) ? 0.12 : max(rawRefl.y, 0.0),
    (isnan(rawRefl.z) || isinf(rawRefl.z)) ? 0.09 : max(rawRefl.z, 0.0)
  );
  // Soft HDR shoulder on planar reflection prevents double-counting the blinding sky sun disc while keeping lush canopy reflections vivid!
  planarRefl = planarRefl / (vec3(1.0) + planarRefl * 0.52);

  // Physical Schlick Fresnel (F0=0.02 for clear water): transparent emerald looking down -> mirrored canopy at grazing angles
  vec3 Nfresnel = normalize(mix(vec3(0.0, 1.0, 0.0), N, 0.32));
  float NdotV = saturate(dot(Nfresnel, V));
  float omv = max(1.0 - NdotV, 1e-4);
  float fresnel = 0.02 + 0.98 * (omv * omv * omv * omv * omv);
  fresnel = clamp(fresnel * 1.05, 0.04, 0.84);

  // Rich deep translucent emerald-jade forest pool tint
  vec3 giTint = sampleProbeGI(vWorldPos + vec3(0.0, 0.25, 0.0), vec3(0.0, 1.0, 0.0));
  vec3 deepWaterCol = vec3(0.010, 0.062, 0.048) * (0.55 + giTint * 1.25);

  // Delicate sparkling golden sun glints broken up by crisp capillary ripples (never a flat white disc!)
  float shadow = sampleSunShadow(vWorldPos, vec3(0.0, 1.0, 0.0));
  vec3 hRaw = uSunDir + V;
  vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
  vec3 Nspec = normalize(vec3(Nraw.x * 3.4, 1.0, Nraw.z * 3.4));
  float ndh = dot(Nspec, H);
  float specTight = ndh > 0.01 ? pow(ndh, 850.0) * 0.28 : 0.0;
  float specBroad = ndh > 0.01 ? pow(ndh, 85.0) * 0.032 : 0.0;
  float specEnergy = min(specTight + specBroad, 0.20);
  vec3 sunGlint = uSunColor * specEnergy * shadow * (uGIMode == 2 ? 0.0 : 1.0);

  // Delicate shoreline & cascade plunge-pool micro-foam
  float cascadeDist = length(vWorldPos.xz - vec2(-13.2, -16.6));
  float plungeFoam = exp(-cascadeDist * cascadeDist * 0.35) * (0.55 + 0.45 * sin(uTime * 3.2 - cascadeDist * 5.0));
  float shoreRipple = smoothstep(0.11, 0.012, vDepth) * 0.12 * (0.5 + 0.5 * vnoise3(vec3(vWorldPos.xz * 5.5, uTime * 0.8)));
  float foam = saturate(plungeFoam * 0.72 + shoreRipple);
  vec3 foamCol = (giTint * 0.85 + uSunColor * shadow * 0.16) * vec3(0.88, 0.94, 0.92);

  vec3 surfCol = mix(deepWaterCol, planarRefl * 0.92, fresnel) + sunGlint;
  surfCol = mix(surfCol, foamCol, foam * 0.72);
  surfCol = applyForestAtmosphere(surfCol, vWorldPos);

  float depthAlpha = smoothstep(0.005, 0.15, vDepth);
  float opacity = depthAlpha * clamp(mix(0.24, 0.88, fresnel) + smoothstep(0.20, 1.10, vDepth) * 0.34 + foam * 0.55, 0.0, 0.94);

  fragColor = vec4(clamp(surfCol, vec3(0.0), vec3(12.0)), opacity);
}
`,To=`
out vec3 vWorldPos;
out vec2 vUv;
out vec3 vNormal;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vUv = uv;
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Co=`
${ee}

in vec3 vWorldPos;
in vec2 vUv;
in vec3 vNormal;

out vec4 fragColor;

void main() {
  vec2 flowUv = vec2(vUv.x * 3.5, vUv.y * 4.5 - uTime * 2.1);
  float n1 = vnoise3(vec3(flowUv * 2.2, uTime * 0.5));
  float n2 = vnoise3(vec3(flowUv * 5.4 + vec2(1.7, -uTime * 1.4), 2.3));
  float streak = smoothstep(0.26, 0.78, n1 * 0.65 + n2 * 0.55);

  // Soft edges left/right and splash burst at bottom (vUv.y ~ 1)
  float edgeFade = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
  float topBotFade = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.85, vUv.y);
  float alpha = saturate(edgeFade * topBotFade * (0.28 + streak * 0.62));
  if (alpha < 0.03) discard;

  vec3 N = normalize(vNormal);
  float shadow = sampleSunShadow(vWorldPos, N);
  vec3 gi = sampleProbeGI(vWorldPos, N);
  vec3 col = (gi * 0.85 + uSunColor * shadow * 0.22) * mix(vec3(0.45, 0.65, 0.62), vec3(0.96, 0.98, 0.96), streak);
  col = applyForestAtmosphere(col, vWorldPos);
  fragColor = vec4(col, alpha);
}
`,ie=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Po=`
out vec3 vDir;
void main() {
  vDir = position;
  vec4 clip = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
  gl_Position = clip.xyww;
}
`,Ao=`
precision highp float;
uniform vec3 uSunDir;
in vec3 vDir;
out vec4 fragColor;

void main() {
  vec3 dir = normalize(vDir);
  float up = clamp(dir.y, 0.0, 1.0);
  float horiz = pow(1.0 - up, 3.2);
  vec3 zenith = vec3(0.20, 0.44, 0.90);
  vec3 horizonCol = vec3(1.42, 0.88, 0.46);
  vec3 sky = mix(zenith, horizonCol, horiz);

  float sunCos = max(0.0, dot(dir, uSunDir));
  float mie = pow(sunCos, 6.0) * 1.25 + pow(sunCos, 42.0) * 2.8;
  sky += vec3(1.0, 0.66, 0.28) * mie;

  // Soft sunlit cirrus wisps high above the forest canopy
  if (dir.y > 0.04) {
    vec2 cloudUv = dir.xz / (dir.y + 0.18) * 1.4;
    float w = sin(cloudUv.x * 2.1 + cos(cloudUv.y * 1.7)) * 0.5 + 0.5;
    float w2 = sin(cloudUv.x * 4.7 - cloudUv.y * 3.8) * 0.5 + 0.5;
    float cirrus = smoothstep(0.52, 0.88, w * 0.65 + w2 * 0.35) * smoothstep(0.04, 0.25, dir.y) * 0.28;
    vec3 cloudCol = mix(vec3(0.95, 0.85, 0.78), vec3(1.65, 1.15, 0.62), pow(sunCos, 3.0));
    sky = mix(sky, cloudCol, cirrus);
  }

  float sunDisc = smoothstep(0.9984, 0.9995, sunCos);
  sky += vec3(20.0, 13.0, 5.8) * sunDisc;

  fragColor = vec4(sky * 0.95, 1.0);
}
`,ko=`
precision highp float;

uniform sampler2D tDepth;
uniform sampler2D uShadowMap;
uniform mat4 uInvProj;
uniform mat4 uInvView;
uniform mat4 uShadowMatrix;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
uniform int uSteps;
uniform float uIntensity;

in vec2 vUv;
out vec4 fragColor;

const float PI = 3.14159265359;

float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

float hash3(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float noise3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x),
        mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
        mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

// Henyey-Greenstein anisotropic forward scattering phase function (blazing god rays!)
float hgPhase(float cosTheta, float g) {
  float g2 = g * g;
  return (1.0 - g2) / (4.0 * PI * pow(max(1.0 + g2 - 2.0 * g * cosTheta, 0.001), 1.5));
}

void main() {
  float rawDepth = texture(tDepth, vUv).r;

  // Reconstruct world-space ray & endpoint
  vec4 ndc = vec4(vUv * 2.0 - 1.0, rawDepth * 2.0 - 1.0, 1.0);
  vec4 viewPos = uInvProj * ndc;
  viewPos /= viewPos.w;
  vec3 worldEnd = (uInvView * viewPos).xyz;

  vec3 rayVec = worldEnd - uCamPos;
  float maxDist = min(length(rayVec), 44.0);
  vec3 rayDir = rayVec / max(length(rayVec), 0.0001);

  float cosTheta = dot(rayDir, uSunDir);
  // Crisp sculpted golden shafts (tight forward Mie scattering without grey milk!)
  float phase = mix(hgPhase(cosTheta, 0.80) * 1.15, hgPhase(cosTheta, 0.22), 0.14);

  float jitter = ign(gl_FragCoord.xy + fract(uTime * 7.13) * 17.0);
  int steps = max(uSteps, 8);
  float stepLen = maxDist / float(steps);

  float scatter = 0.0;
  float transmittance = 1.0;

  for (int i = 0; i < 40; i++) {
    if (i >= steps) break;
    float t = (float(i) + jitter) * stepLen;
    vec3 p = uCamPos + rayDir * t;

    vec4 sc = uShadowMatrix * vec4(p, 1.0);
    vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
    float lit = 0.0;
    if (proj.x > 0.002 && proj.x < 0.998 && proj.y > 0.002 && proj.y < 0.998 && proj.z < 0.999) {
      float mapDepth = texture(uShadowMap, proj.xy).r;
      lit = (proj.z - 0.0005 <= mapDepth) ? 1.0 : 0.0;
    }

    if (lit > 0.01) {
      float heightFog = exp(-max(p.y + 0.2, 0.0) * 0.15);
      float wisp = 0.55 + 0.65 * noise3(p * 0.22 + vec3(uTime * 0.04, -uTime * 0.015, uTime * 0.03));
      float density = (0.0045 + 0.0095 * heightFog) * wisp;
      scatter += transmittance * density * stepLen * lit;
      transmittance *= exp(-density * stepLen * 0.45);
    }
  }

  // Clamp peak volumetric energy so sunbeams glow rich honey-gold without blowing out white!
  scatter = min(scatter, 0.85);
  vec3 shaftCol = uSunColor * vec3(1.12, 0.78, 0.36) * scatter * phase * uIntensity;
  fragColor = vec4(shaftCol, 1.0);
}
`,Ro=`
precision highp float;
uniform sampler2D tInput;
uniform vec2 uDirection; // (1/w, 0) or (0, 1/h)
uniform float uThreshold;

in vec2 vUv;
out vec4 fragColor;

vec3 sanitizeHDR(vec3 c) {
  return vec3(
    (isnan(c.x) || isinf(c.x)) ? 0.0 : clamp(c.x, 0.0, 24.0),
    (isnan(c.y) || isinf(c.y)) ? 0.0 : clamp(c.y, 0.0, 24.0),
    (isnan(c.z) || isinf(c.z)) ? 0.0 : clamp(c.z, 0.0, 24.0)
  );
}

vec3 thresh(vec3 raw) {
  vec3 c = sanitizeHDR(raw);
  if (uThreshold <= 0.0) return c;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float soft = smoothstep(uThreshold * 0.80, uThreshold * 1.6, l);
  return min(c, vec3(6.0)) * soft * 0.42;
}

void main() {
  const float weights[5] = float[](0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);
  vec3 result = thresh(texture(tInput, vUv).rgb) * weights[0];
  for (int i = 1; i < 5; i++) {
    vec2 off = uDirection * float(i) * 1.65;
    result += thresh(texture(tInput, vUv + off).rgb) * weights[i];
    result += thresh(texture(tInput, vUv - off).rgb) * weights[i];
  }
  fragColor = vec4(result, 1.0);
}
`,zo=`
precision highp float;

uniform sampler2D tScene;
uniform sampler2D tVolumetric;
uniform sampler2D tBloom;
uniform float uExposure;
uniform float uTime;
uniform float uBodyCamLens; // 0..1 subtle organic optical lens character (vignette, grain, whisper CA)

in vec2 vUv;
out vec4 fragColor;

vec3 sanitizeHDR(vec3 c) {
  return vec3(
    (isnan(c.x) || isinf(c.x)) ? 0.0 : clamp(c.x, 0.0, 32.0),
    (isnan(c.y) || isinf(c.y)) ? 0.0 : clamp(c.y, 0.0, 32.0),
    (isnan(c.z) || isinf(c.z)) ? 0.0 : clamp(c.z, 0.0, 32.0)
  );
}

vec3 agxDefaultContrastApprox(vec3 x) {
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

vec3 agxTonemap(vec3 val) {
  const mat3 agx_mat = mat3(
    0.842479062253094, 0.0423282422610123, 0.0423756549057051,
    0.0784335999999992, 0.878468636469772, 0.0784336,
    0.0792237451477643, 0.0791661274605434, 0.879142973793104
  );
  const mat3 agx_mat_inv = mat3(
    1.19687900512017, -0.0528968517574562, -0.0529716355144438,
    -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
    -0.0990297440797205, -0.0989611768448433, 1.15107367264116
  );
  const float min_ev = -12.47393;
  const float max_ev = 4.026069;

  val = max(val, vec3(1e-6));
  val = agx_mat * val;
  val = clamp(log2(val), min_ev, max_ev);
  val = (val - min_ev) / (max_ev - min_ev);
  val = agxDefaultContrastApprox(val);
  val = agx_mat_inv * val;

  // Cinematic AgX "Punchy" grade: deeper velvety shadows + rich living emerald & golden saturation!
  val = clamp(val, 0.0, 1.0);
  val = pow(val, vec3(1.18));
  float luma = dot(val, vec3(0.2126, 0.7152, 0.0722));
  val = mix(vec3(luma), val, 1.24);
  return clamp(val, 0.0, 1.0);
}

float filmHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 centered = vUv - 0.5;
  float r2 = dot(centered, centered);

  vec2 caOff = centered * r2 * 0.0014 * uBodyCamLens;
  vec3 hdr;
  hdr.r = texture(tScene, vUv + caOff).r;
  hdr.g = texture(tScene, vUv).g;
  hdr.b = texture(tScene, vUv - caOff).b;
  hdr = sanitizeHDR(hdr);

  vec3 vol = sanitizeHDR(texture(tVolumetric, vUv).rgb);
  vec3 bloom = sanitizeHDR(texture(tBloom, vUv).rgb);
  hdr += vol + bloom * 0.22;

  vec3 ldr = agxTonemap(hdr * uExposure);

  float vig = 1.0 - smoothstep(0.18, 0.80, r2) * (0.26 + 0.14 * uBodyCamLens);
  ldr *= vig;

  float grain = (filmHash(gl_FragCoord.xy + fract(uTime * 11.7) * 512.0) - 0.5) * 0.020 * uBodyCamLens;
  ldr = clamp(ldr + grain, 0.0, 1.0);

  vec3 srgb = pow(ldr, vec3(1.0 / 2.2));
  fragColor = vec4(srgb, 1.0);
}
`;function pt(t){const e=new jt;return e.setAttribute("position",new kt(t.positions,3)),e.setAttribute("normal",new kt(t.normals,3)),e.setAttribute("uv",new kt(t.uvs,2)),t.colors&&e.setAttribute("color",new kt(t.colors,3)),t.weights&&e.setAttribute("aWeights",new kt(t.weights,4)),t.wetTrail&&e.setAttribute("aWetTrail",new kt(t.wetTrail,2)),e.setIndex(new kt(t.indices,1)),e.computeBoundingSphere(),e}function Kt(t,e,{srgb:s=!1,repeat:n=!0,aniso:a=8}={}){return new Promise((o,i)=>{t.load(e,r=>{r.colorSpace=s?Ye:Oe,r.wrapS=n?fe:At,r.wrapT=n?fe:At,r.anisotropy=a,r.needsUpdate=!0,o(r)},void 0,r=>i(new Error(`Failed to load texture ${e}: ${r?.message||r}`)))})}async function Do(t,e){const s=new Ve,n=Math.min(t,8),a=["duff","moss","bark_fir","bark_oak","bark_birch","rock","pebbles"],o=["card_fern","card_broadleaf","card_conifer","card_birch","card_wildflowers","card_grass","card_hanging_moss","card_butterfly"],i=[],r={};let l=0;const d=a.length*3+o.length,p=(m,v)=>v.then(w=>{r[m]=w,l++,e("Loading forest materials & botanical textures",.35+l/d*.45)});for(const m of a)i.push(p(`${m}_albedo`,Kt(s,`./media/textures/${m}_albedo.webp`,{srgb:!0,repeat:!0,aniso:n}))),i.push(p(`${m}_normal`,Kt(s,`./media/textures/${m}_normal.webp`,{srgb:!1,repeat:!0,aniso:n}))),i.push(p(`${m}_orm`,Kt(s,`./media/textures/${m}_orm.webp`,{srgb:!1,repeat:!0,aniso:n})));for(const m of o)i.push(p(m,Kt(s,`./media/textures/${m}.webp`,{srgb:!0,repeat:!1,aniso:n})));return await Promise.all(i),r}function No(){const a=[],o=[],i=[],r=[];for(let p=0;p<=160;p++){const m=p/160,v=-18.5+(36- -18.5)*m,w=St(v),T=St(v+.5),g=Lt(v)+3.2,R=ke(w,v),x=Math.hypot(T-w,.5)||1,C=.25+(1-R)*.75,k=(T-w)/x*C,z=.5/x*C;for(let _=0;_<=76;_++){const N=_/76*2-1,W=w+N*g,E=K(W,v),u=Math.max(0,tt-E);a.push(W,tt,v),o.push(u),i.push(k,z)}}const l=77;for(let p=0;p<160;p++)for(let m=0;m<76;m++){const v=p*l+m,w=v+1,T=v+l,g=T+1;(o[v]>.001||o[w]>.001||o[T]>.001||o[g]>.001)&&r.push(v,T,w,w,T,g)}const d=new jt;return d.setAttribute("position",new Et(a,3)),d.setAttribute("aDepth",new Et(o,1)),d.setAttribute("aFlow",new Et(i,2)),d.setIndex(r),d.computeBoundingSphere(),d}function _o(){const s=[],n=[],a=[],o=[];for(let l=0;l<=18;l++){const d=l/18,p=-19+d*2.55,m=tt+2.35*Math.pow(1-d,1.35)-.05,v=1.65+d*1.15;for(let w=0;w<=12;w++){const T=w/12,g=-13.1+(T-.5)*v,R=Math.sin(T*Math.PI*3+d*5)*.08;s.push(g,m+R*.5,p+R*.4),n.push(0,.55,.84),a.push(T,d)}}const i=13;for(let l=0;l<18;l++)for(let d=0;d<12;d++){const p=l*i+d;o.push(p,p+i,p+1,p+1,p+i,p+i+1)}const r=new jt;return r.setAttribute("position",new Et(s,3)),r.setAttribute("normal",new Et(n,3)),r.setAttribute("uv",new Et(a,2)),r.setIndex(o),r}function Io(t){const s=new Float32Array(2700),n=new Float32Array(900*3);for(let r=0;r<900;r++){const l=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*34,p=Math.cos(l)*d,m=Math.sin(l)*d,v=Math.max(K(p,m),tt)+.35+Math.random()*8.5;s[r*3]=p,s[r*3+1]=v,s[r*3+2]=m,n[r*3]=Math.random()*6.283,n[r*3+1]=.6+Math.random()*1.4,n[r*3+2]=.5+Math.random()*1.2}const a=new jt;a.setAttribute("position",new kt(s,3)),a.setAttribute("aSeed",new kt(n,3));const o=new xt({glslVersion:wt,transparent:!0,depthWrite:!1,blending:Ue,uniforms:{uTime:t.uTime,uSunColor:t.uSunColor,uShadowMap:t.uShadowMap,uShadowMatrix:t.uShadowMatrix},vertexShader:`
      in vec3 aSeed;
      uniform float uTime;
      out float vLit;
      out float vAlpha;
      uniform sampler2D uShadowMap;
      uniform mat4 uShadowMatrix;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.28 * aSeed.y + aSeed.x) * 0.75;
        p.y += cos(uTime * 0.22 * aSeed.y + aSeed.x * 1.7) * 0.45;
        p.z += sin(uTime * 0.25 * aSeed.y - aSeed.x * 0.9) * 0.75;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float dist = max(-mv.z, 0.5);
        // Check sun shadow map so pollen sparkles magically inside volumetric sunbeams!
        vec4 sc = uShadowMatrix * vec4(p, 1.0);
        vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
        float lit = 0.22;
        if (proj.x > 0.01 && proj.x < 0.99 && proj.y > 0.01 && proj.y < 0.99 && proj.z < 0.999) {
          float md = texture(uShadowMap, proj.xy).r;
          lit = (proj.z - 0.001 <= md) ? 1.0 : 0.14;
        }
        vLit = lit;
        vAlpha = smoothstep(32.0, 6.0, dist) * smoothstep(0.6, 2.2, dist) * (0.45 + 0.55 * sin(uTime * 1.4 + aSeed.x * 3.0));
        gl_PointSize = clamp((24.0 * aSeed.z) / dist, 1.5, 9.0);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      precision highp float;
      uniform vec3 uSunColor;
      in float vLit;
      in float vAlpha;
      out vec4 fragColor;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float soft = exp(-d * d * 4.2);
        if (soft < 0.02) discard;
        vec3 col = mix(vec3(0.45, 0.72, 0.55), uSunColor * vec3(1.1, 0.95, 0.65), vLit);
        fragColor = vec4(col * soft * vAlpha * (0.28 + 0.95 * vLit), 1.0);
      }
    `}),i=new He(a,o);return i.frustumCulled=!1,i}async function Fo(t,e,s=()=>{}){const n=t.capabilities.getMaxAnisotropy(),a=await Do(n,s);s("Growing primeval canopy, flora & fauna",.85);const o=Je(),i=new le(new Uint8Array([255,255,255,255]),1,1);i.needsUpdate=!0;const r={uSunDir:{value:new ft(_t[0],_t[1],_t[2]).normalize()},uSunColor:{value:new ft(14.5,9,3.6)},uTime:{value:0},uGIMode:{value:0},uGIBoost:{value:.72},uFlashlight:{value:0},uCamPos:{value:new ft},uCamDir:{value:new ft(0,0,-1)},uProbeSH0:{value:e.probeSH0},uProbeSHX:{value:e.probeSHX},uProbeSHY:{value:e.probeSHY},uProbeSHZ:{value:e.probeSHZ},uProbeMin:{value:e.probeMin},uProbeMax:{value:e.probeMax},uTerrainGI:{value:e.terrainGITex},uTerrainBent:{value:e.terrainBentTex},uShadowMap:{value:i},uShadowMatrix:{value:new Yt},uShadowTexelSize:{value:new be(1/2048,1/2048)},uPlanarRefl:{value:i},uClipWater:{value:0}},l=new ye,d=[],p=new xt({glslVersion:wt,side:Gt,vertexShader:`
      void main() {
        vec4 lp = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          lp = instanceMatrix * lp;
        #endif
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * lp;
      }
    `,fragmentShader:`
      precision highp float;
      out vec4 fragColor;
      void main() { fragColor = vec4(gl_FragCoord.z, 0.0, 0.0, 1.0); }
    `});function m(P){return new xt({glslVersion:wt,vertexColors:P.vertexColors??!0,uniforms:{...r,uAlbedoMap:{value:P.albedo||i},uNormalMap:{value:P.normal||i},uOrmMap:{value:P.orm||i},uMossAlb:{value:a.moss_albedo},uMossNorm:{value:a.moss_normal},uUseTex:{value:P.albedo?1:0},uMossStrength:{value:P.mossStrength??.5},uNormalScale:{value:P.normalScale??1},uRoughnessBase:{value:P.roughnessBase??.65},uSssStrength:{value:P.sssStrength??0}},vertexShader:vo,fragmentShader:go})}function v(P){const H=new xt({glslVersion:wt,side:Gt,vertexColors:P.vertexColors??!0,uniforms:{...r,uMap:{value:P.map},uAlphaCutoff:{value:P.alphaCutoff??.36},uTranslucency:{value:P.translucency??.65},uSssTint:{value:new ft(...P.sssTint||[1.1,1.45,.45])},uRoughness:{value:P.roughness??.52},uWindAmp:{value:P.windAmp??.08},uWindFreq:{value:P.windFreq??1.25},uHanging:{value:P.hanging?1:0},uButterfly:{value:P.butterfly?1:0}},vertexShader:xo,fragmentShader:wo}),D=new xt({glslVersion:wt,side:Gt,uniforms:{uTime:r.uTime,uMap:{value:P.map},uAlphaCutoff:{value:P.alphaCutoff??.36},uWindAmp:{value:P.windAmp??.08},uWindFreq:{value:P.windFreq??1.25},uHanging:{value:P.hanging?1:0}},vertexShader:Mo,fragmentShader:bo});return{mat:H,depthMat:D}}const w=new Pt(new We(2,2,2),new xt({glslVersion:wt,side:Le,depthWrite:!1,depthTest:!0,uniforms:{uSunDir:r.uSunDir},vertexShader:Po,fragmentShader:Ao}));w.frustumCulled=!1,w.renderOrder=-10,l.add(w);const T=pt(eo(216)),g=new xt({glslVersion:wt,uniforms:{uSunDir:r.uSunDir,uSunColor:r.uSunColor,uTime:r.uTime,uGIMode:r.uGIMode,uGIBoost:r.uGIBoost,uFlashlight:r.uFlashlight,uCamPos:r.uCamPos,uCamDir:r.uCamDir,uTerrainGI:r.uTerrainGI,uTerrainBent:r.uTerrainBent,uShadowMap:r.uShadowMap,uShadowMatrix:r.uShadowMatrix,uShadowTexelSize:r.uShadowTexelSize,uClipWater:r.uClipWater,uDuffAlb:{value:a.duff_albedo},uDuffNorm:{value:a.duff_normal},uDuffOrm:{value:a.duff_orm},uMossAlb:{value:a.moss_albedo},uMossNorm:{value:a.moss_normal},uMossOrm:{value:a.moss_orm},uPebbleAlb:{value:a.pebbles_albedo},uPebbleNorm:{value:a.pebbles_normal},uRockAlb:{value:a.rock_albedo},uRockNorm:{value:a.rock_normal}},vertexShader:po,fragmentShader:mo}),R=new Pt(T,g);l.add(R),d.push({mesh:R,depthMat:p});const x={fir:new lt,oak:new lt,birch:new lt,maple:new lt},C={fir:new lt,oak:new lt,birch:new lt,maple:new lt},k=[];for(const P of o.trees)oo(P,x[P.species],C[P.species],1,k);const z={fir:{albedo:a.bark_fir_albedo,normal:a.bark_fir_normal,orm:a.bark_fir_orm,mossStrength:.45,normalScale:1.15},oak:{albedo:a.bark_oak_albedo,normal:a.bark_oak_normal,orm:a.bark_oak_orm,mossStrength:.78,normalScale:1.1},birch:{albedo:a.bark_birch_albedo,normal:a.bark_birch_normal,orm:a.bark_birch_orm,mossStrength:.14,normalScale:.78},maple:{albedo:a.bark_oak_albedo,normal:a.bark_oak_normal,orm:a.bark_oak_orm,mossStrength:.65,normalScale:.95}},_={fir:{map:a.card_conifer,alphaCutoff:.34,translucency:.55,windAmp:.08,windFreq:1,sssTint:[.95,1.38,.42]},oak:{map:a.card_broadleaf,alphaCutoff:.36,translucency:.78,windAmp:.11,windFreq:1.2,sssTint:[1.18,1.52,.38]},birch:{map:a.card_birch,alphaCutoff:.34,translucency:.88,windAmp:.14,windFreq:1.55,sssTint:[1.35,1.55,.42]},maple:{map:a.card_broadleaf,alphaCutoff:.36,translucency:.92,windAmp:.12,windFreq:1.35,sssTint:[1.32,1.62,.34]}};for(const P of["fir","oak","birch","maple"]){const H=new Pt(pt(x[P].toArrays()),m(z[P]));l.add(H),d.push({mesh:H,depthMat:p});const{mat:D,depthMat:O}=v(_[P]),ot=new Pt(pt(C[P].toArrays()),D);l.add(ot),d.push({mesh:ot,depthMat:O})}const N=new lt;for(const P of o.logs)so(P,N);const W=new Pt(pt(N.toArrays()),m({albedo:a.bark_oak_albedo,normal:a.bark_oak_normal,orm:a.bark_oak_orm,mossStrength:.95,normalScale:1.15}));l.add(W),d.push({mesh:W,depthMat:p});const E=new lt;for(const P of o.boulders)xe(P,E,!1);for(const P of o.steppingStones)xe(P,E,!0);const u=new Pt(pt(E.toArrays()),m({albedo:a.rock_albedo,normal:a.rock_normal,orm:a.rock_orm,mossStrength:.88,normalScale:1.12}));l.add(u),d.push({mesh:u,depthMat:p});const c=new Ee,f=new Ge,y=pt(ao(9)),{mat:A,depthMat:M}=v({map:a.card_fern,alphaCutoff:.34,translucency:.88,windAmp:.055,windFreq:1.45,sssTint:[1.1,1.55,.34],roughness:.48}),b=new yt(y,A,o.ferns.length);o.ferns.forEach((P,H)=>{c.position.set(P.x,P.y,P.z),c.rotation.set(0,P.rotY,0),c.scale.setScalar(P.scale),c.updateMatrix(),b.setMatrixAt(H,c.matrix),f.setRGB(.86*P.tint,.98*P.tint,.8*P.tint),b.setColorAt(H,f)}),b.instanceMatrix.needsUpdate=!0,b.instanceColor.needsUpdate=!0,l.add(b),d.push({mesh:b,depthMat:M});const L=pt(we(3,.82,.78,.16)),{mat:U}=v({map:a.card_wildflowers,alphaCutoff:.36,translucency:.38,windAmp:.045,windFreq:1.8,sssTint:[.95,.95,.9],roughness:.62}),I=new yt(L,U,o.wildflowers.length);o.wildflowers.forEach((P,H)=>{c.position.set(P.x,P.y,P.z),c.rotation.set(0,P.rotY,0),c.scale.setScalar(P.scale),c.updateMatrix(),I.setMatrixAt(H,c.matrix),f.setRGB(P.tint,P.tint,P.tint),I.setColorAt(H,f)}),I.instanceMatrix.needsUpdate=!0,I.instanceColor.needsUpdate=!0,l.add(I);const F=pt(we(3,.92,.82,.24)),{mat:B}=v({map:a.card_grass,alphaCutoff:.34,translucency:.76,windAmp:.068,windFreq:1.7,sssTint:[1.15,1.42,.38],roughness:.58}),V=new yt(F,B,o.grasses.length);o.grasses.forEach((P,H)=>{c.position.set(P.x,P.y,P.z),c.rotation.set(0,P.rotY,0),c.scale.setScalar(P.scale),c.updateMatrix(),V.setMatrixAt(H,c.matrix),f.setRGB(.9*P.tint,.98*P.tint,.82*P.tint),V.setColorAt(H,f)}),V.instanceMatrix.needsUpdate=!0,V.instanceColor.needsUpdate=!0,l.add(V);const X=pt(no()),Z=o.shrubs.filter(P=>P.kind==="broadleaf"),nt=o.shrubs.filter(P=>P.kind==="conifer");for(const[P,H]of[[Z,a.card_broadleaf],[nt,a.card_conifer]]){if(!P.length)continue;const{mat:D,depthMat:O}=v({map:H,alphaCutoff:.34,translucency:.65,windAmp:.06,windFreq:1.15,sssTint:[1.05,1.42,.38],roughness:.58}),ot=new yt(X,D,P.length);P.forEach((dt,bt)=>{c.position.set(dt.x,dt.y,dt.z),c.rotation.set(0,dt.rotY,0),c.scale.setScalar(dt.scale),c.updateMatrix(),ot.setMatrixAt(bt,c.matrix),f.setRGB(.84*dt.tint,.96*dt.tint,.78*dt.tint),ot.setColorAt(bt,f)}),ot.instanceMatrix.needsUpdate=!0,ot.instanceColor.needsUpdate=!0,l.add(ot),d.push({mesh:ot,depthMat:O})}if(k.length>0){const P=pt(ro()),{mat:H}=v({map:a.card_hanging_moss,alphaCutoff:.3,translucency:.85,windAmp:.12,windFreq:1.05,hanging:!0,sssTint:[1.15,1.4,.65],roughness:.78}),D=new yt(P,H,k.length);k.forEach((O,ot)=>{c.position.set(O.x,O.y,O.z),c.rotation.set(0,O.rotY,0),c.scale.set(O.width,O.height,O.width),c.updateMatrix(),D.setMatrixAt(ot,c.matrix),f.setRGB(.88,.94,.78),D.setColorAt(ot,f)}),D.instanceMatrix.needsUpdate=!0,D.instanceColor.needsUpdate=!0,l.add(D)}const J={chanterelle:[],amanita:[],bracket:[]};for(const P of o.mushrooms)J[P.kind].push(P);const $={chanterelle:pt(io()),amanita:pt(co()),bracket:pt(lo())},j=m({albedo:null,mossStrength:0,roughnessBase:.52,sssStrength:.22});for(const P of["chanterelle","amanita","bracket"]){const H=J[P];if(!H.length)continue;const D=new yt($[P],j,H.length);H.forEach((O,ot)=>{c.position.set(O.x,O.y,O.z),c.rotation.set(O.tiltX,O.rotY,O.tiltZ),c.scale.setScalar(O.scale),c.updateMatrix(),D.setMatrixAt(ot,c.matrix),f.setRGB(1,1,1),D.setColorAt(ot,f)}),D.instanceMatrix.needsUpdate=!0,D.instanceColor.needsUpdate=!0,l.add(D)}const at=pt(uo()),{mat:it}=v({map:a.card_butterfly,alphaCutoff:.32,translucency:.62,windAmp:0,butterfly:!0,sssTint:[1.25,1.12,.75],roughness:.45}),rt=new yt(at,it,o.butterflies.length);o.butterflies.forEach((P,H)=>{P.hueShift>.62?f.setRGB(.45,.85,1.35):f.setRGB(1.1,1,.9),rt.setColorAt(H,f)}),rt.instanceColor.needsUpdate=!0,rt.frustumCulled=!1,l.add(rt);const S=pt(ho()),G=m({albedo:null,mossStrength:0,roughnessBase:.28,sssStrength:.25,vertexColors:!0});G.side=Gt;const q=new yt(S,G,o.dragonflies.length);o.dragonflies.forEach((P,H)=>{f.setRGB(1,1,1),q.setColorAt(H,f)}),q.instanceColor.needsUpdate=!0,q.frustumCulled=!1,l.add(q);const ct=new Be(.11,8,6);ct.scale(.3,.4,1.85);const gt=m({albedo:null,mossStrength:0,roughnessBase:.35,sssStrength:.12,vertexColors:!1}),ut=new yt(ct,gt,o.trout.length);o.trout.forEach((P,H)=>{f.setRGB(.16,.2,.14),ut.setColorAt(H,f)}),ut.instanceColor.needsUpdate=!0,ut.frustumCulled=!1,l.add(ut);const ht=new jt;ht.setAttribute("position",new Et([0,0,.35,-.75,.06,-.1,0,0,-.25,0,0,.35,0,0,-.25,.75,.06,-.1],3)),ht.computeVertexNormals();const Rt=m({albedo:null,mossStrength:0,roughnessBase:.7,vertexColors:!1});Rt.side=Gt;const et=new yt(ht,Rt,o.birds.length);o.birds.forEach((P,H)=>{f.setRGB(.12,.11,.1),et.setColorAt(H,f)}),et.instanceColor.needsUpdate=!0,et.frustumCulled=!1,l.add(et);const Tt=new xt({glslVersion:wt,transparent:!0,depthWrite:!1,uniforms:{...r},vertexShader:yo,fragmentShader:So}),Ct=new Pt(No(),Tt);Ct.renderOrder=2,l.add(Ct);const zt=new xt({glslVersion:wt,transparent:!0,depthWrite:!1,side:Gt,uniforms:{...r},vertexShader:To,fragmentShader:Co}),oe=new Pt(_o(),zt);oe.renderOrder=3,l.add(oe);const se=Io(r);se.renderOrder=4,l.add(se);function _e(P){for(let H=0;H<o.butterflies.length;H++){const D=o.butterflies[H],O=P*D.speed+D.phase,ot=D.cx+Math.cos(O)*D.rx,dt=D.cz+Math.sin(O*2)*D.rz*.55,bt=D.cy+Math.sin(O*3.1+D.phase)*.35,It=-Math.sin(O)*D.rx*D.speed,Ht=Math.cos(O*2)*D.rz*1.1*D.speed;c.position.set(ot,bt,dt),c.rotation.set(.18*Math.sin(P*2.5+D.phase),Math.atan2(It,Ht),.25*Math.cos(O)),c.scale.setScalar(D.scale),c.updateMatrix(),rt.setMatrixAt(H,c.matrix)}rt.instanceMatrix.needsUpdate=!0;for(let H=0;H<o.dragonflies.length;H++){const D=o.dragonflies[H],O=P*D.speed+D.phase,ot=O+.35*Math.sin(O*2),dt=D.cx+Math.cos(ot)*D.rx,bt=D.cz+Math.sin(ot*.7)*D.rz,It=D.cy+Math.sin(P*4.2+D.phase)*.08,Ht=-Math.sin(ot)*D.rx,Ie=Math.cos(ot*.7)*D.rz*.7;c.position.set(dt,It,bt),c.rotation.set(0,Math.atan2(Ht,Ie),0),c.scale.setScalar(1.35),c.updateMatrix(),q.setMatrixAt(H,c.matrix)}q.instanceMatrix.needsUpdate=!0;for(let H=0;H<o.trout.length;H++){const D=o.trout[H],O=P*D.speed+D.phase,ot=D.cx+Math.cos(O)*D.rx,dt=D.cz+Math.sin(O)*D.rz,bt=-Math.sin(O)*D.rx*D.speed,It=Math.cos(O)*D.rz*D.speed;c.position.set(ot,D.cy+Math.sin(P*1.1+D.phase)*.04,dt),c.rotation.set(0,Math.atan2(bt,It)+Math.sin(P*7.5+D.phase)*.09,0),c.scale.setScalar(D.scale),c.updateMatrix(),ut.setMatrixAt(H,c.matrix)}ut.instanceMatrix.needsUpdate=!0;for(let H=0;H<o.birds.length;H++){const D=o.birds[H],O=P*D.speed+D.phase,ot=D.cx+Math.cos(O)*D.rx,dt=D.cz+Math.sin(O)*D.rz,bt=D.cy+Math.sin(O*2)*1.4,It=-Math.sin(O)*D.rx*D.speed,Ht=Math.cos(O)*D.rz*D.speed;c.position.set(ot,bt,dt),c.rotation.set(.1*Math.cos(P*5+D.phase),Math.atan2(It,Ht),D.speed>0?-.25:.25),c.scale.setScalar(D.scale),c.updateMatrix(),et.setMatrixAt(H,c.matrix)}et.instanceMatrix.needsUpdate=!0}return{scene:l,layout:o,shared:r,dummyTex:i,shadowCasters:d,waterMesh:Ct,cascadeMesh:oe,pollenPts:se,updateFauna:_e}}function Wo(t){try{const e=t.getExtension("WEBGL_debug_renderer_info"),s=e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),n=String(s||"").toLowerCase();return n.includes("swiftshader")||n.includes("llvmpipe")||n.includes("softpipe")||n.includes("microsoft basic render")}catch{return!1}}function Ne(){if(typeof window>"u")return!1;const t=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,e=/iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent||"");return!!(t||e||navigator.maxTouchPoints>1&&window.innerWidth<1100)}const ce={compat:{dpr:1,shadowSize:1024,reflW:384,reflH:216,volScale:.35,volSteps:14,reflEveryN:2,bloomScale:.25},mobile:{dpr:1.5,shadowSize:2048,reflW:512,reflH:288,volScale:.45,volSteps:20,reflEveryN:1,bloomScale:.35},medium:{dpr:1.25,shadowSize:2048,reflW:640,reflH:360,volScale:.5,volSteps:22,reflEveryN:1,bloomScale:.35},high:{dpr:1.5,shadowSize:3072,reflW:854,reflH:480,volScale:.5,volSteps:30,reflEveryN:1,bloomScale:.5},ultra:{dpr:2,shadowSize:4096,reflW:1024,reflH:576,volScale:.65,volSteps:38,reflEveryN:1,bloomScale:.5}};class Lo{constructor(e,s=()=>{}){this.canvas=e;const n=typeof window<"u"&&window.location.search.includes("capture=1");this.renderer=new qe({canvas:e,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:n,stencil:!1,depth:!0}),this.renderer.autoClear=!1,this.renderer.outputColorSpace=Xe,this.renderer.toneMapping=je;const a=this.renderer.getContext();this.isSoftware=Wo(a),this.isMobile=Ne(),this.maxFragSamplers=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),this.qualityName=this.isSoftware?"compat":this.isMobile?"mobile":"high",this.preset=ce[this.qualityName],this.width=window.innerWidth,this.height=window.innerHeight,this.frameCount=0,this.exposureBase=.96,this.currentExposure=.96,this.volumetricIntensity=.48,this.bodyCamLens=.65,this.sunCam=new pe(-26,26,26,-26,1,125),this.sunDir=new ft(_t[0],_t[1],_t[2]).normalize(),this.sunShadowMatrix=new Yt,this.lastShadowPos=new ft(999,999,999),this.reflCam=new Se,this.postCam=new pe(-1,1,1,-1,0,1);const o=new Ze(2,2);this.volMat=new xt({glslVersion:wt,depthTest:!1,depthWrite:!1,uniforms:{tDepth:{value:null},uShadowMap:{value:null},uInvProj:{value:new Yt},uInvView:{value:new Yt},uShadowMatrix:{value:new Yt},uCamPos:{value:new ft},uSunDir:{value:this.sunDir},uSunColor:{value:new ft(14.5,9,3.6)},uTime:{value:0},uSteps:{value:this.preset.volSteps},uIntensity:{value:this.volumetricIntensity}},vertexShader:ie,fragmentShader:ko}),this.blurMat=new xt({glslVersion:wt,depthTest:!1,depthWrite:!1,uniforms:{tInput:{value:null},uDirection:{value:new be(1/512,0)},uThreshold:{value:0}},vertexShader:ie,fragmentShader:Ro}),this.compMat=new xt({glslVersion:wt,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:null},tVolumetric:{value:null},tBloom:{value:null},uExposure:{value:this.currentExposure},uTime:{value:0},uBodyCamLens:{value:this.bodyCamLens}},vertexShader:ie,fragmentShader:zo}),this.postMesh=new Pt(o,this.compMat),this.postScene=new ye,this.postScene.add(this.postMesh),this._initTargets(),e.addEventListener("webglcontextlost",i=>{i.preventDefault(),s()})}setQuality(e){e==="auto"&&(e=this.isSoftware?"compat":this.isMobile?"mobile":"high"),ce[e]&&(this.qualityName=e,this.preset=ce[e],this.volMat.uniforms.uSteps.value=this.preset.volSteps,this._disposeTargets(),this._initTargets(),this.lastShadowPos.set(999,999,999))}_disposeTargets(){this.shadowRT?.dispose(),this.planarReflRT?.dispose(),this.hdrRT?.dispose(),this.volRT?.dispose(),this.volBlurRT?.dispose(),this.bloomRT1?.dispose(),this.bloomRT2?.dispose()}_initTargets(){const e=this.preset,s=Math.min(window.devicePixelRatio||1,e.dpr);this.renderer.setPixelRatio(s),this.renderer.setSize(this.width,this.height,!1);const n=Math.max(1,Math.floor(this.width*s)),a=Math.max(1,Math.floor(this.height*s)),o=new me(e.shadowSize,e.shadowSize);o.type=ve,o.minFilter=Bt,o.magFilter=Bt,this.shadowRT=new Ft(e.shadowSize,e.shadowSize,{minFilter:Bt,magFilter:Bt,format:Wt,type:Me,depthTexture:o}),this.planarReflRT=new Ft(e.reflW,e.reflH,{minFilter:Mt,magFilter:Mt,format:Wt,type:Ot,depthBuffer:!0});const i=new me(n,a);i.type=ve,i.minFilter=Bt,i.magFilter=Bt,this.hdrRT=new Ft(n,a,{minFilter:Mt,magFilter:Mt,format:Wt,type:Ot,depthTexture:i});const r=Math.max(64,Math.floor(n*e.volScale)),l=Math.max(36,Math.floor(a*e.volScale)),d={minFilter:Mt,magFilter:Mt,format:Wt,type:Ot,depthBuffer:!1};this.volRT=new Ft(r,l,d),this.volBlurRT=new Ft(r,l,d);const p=Math.max(64,Math.floor(n*e.bloomScale)),m=Math.max(36,Math.floor(a*e.bloomScale));this.bloomRT1=new Ft(p,m,d),this.bloomRT2=new Ft(p,m,d)}resize(e,s){this.width=Math.max(1,e),this.height=Math.max(1,s),this._disposeTargets(),this._initTargets()}_updateSunShadowMap(e,s){const n=new ft;s.getWorldDirection(n);const a=s.position.clone().addScaledVector(n,11);a.y=Math.max(a.y,1);const o=a.distanceTo(this.lastShadowPos)>.35;if(this.isSoftware&&!o&&this.frameCount>2&&this.frameCount%4!==0)return;this.lastShadowPos.copy(a);const i=28;this.sunCam.left=-i,this.sunCam.right=i,this.sunCam.top=i,this.sunCam.bottom=-i,this.sunCam.near=1,this.sunCam.far=128,this.sunCam.updateProjectionMatrix(),this.sunCam.position.copy(a).addScaledVector(this.sunDir,56),this.sunCam.lookAt(a),this.sunCam.updateMatrixWorld(!0);const r=this.preset.shadowSize,l=i*2/r,d=a.clone().applyMatrix4(this.sunCam.matrixWorldInverse);d.x=Math.round(d.x/l)*l,d.y=Math.round(d.y/l)*l;const p=d.applyMatrix4(this.sunCam.matrixWorld);this.sunCam.position.copy(p).addScaledVector(this.sunDir,56),this.sunCam.lookAt(p),this.sunCam.updateMatrixWorld(!0),this.sunShadowMatrix.multiplyMatrices(this.sunCam.projectionMatrix,this.sunCam.matrixWorldInverse),e.shared.uShadowMatrix.value.copy(this.sunShadowMatrix),e.shared.uShadowTexelSize.value.set(1/r,1/r);const m=this.renderer,v=new Set,w=[];for(const g of e.shadowCasters)v.add(g.mesh),w.push(g.mesh.material),g.mesh.material=g.depthMat;const T=[];for(const g of e.scene.children)!v.has(g)&&g.visible&&(g.visible=!1,T.push(g));e.shared.uShadowMap.value=e.dummyTex,m.setRenderTarget(this.shadowRT),m.clear(!0,!0,!1),m.render(e.scene,this.sunCam);for(let g=0;g<e.shadowCasters.length;g++)e.shadowCasters[g].mesh.material=w[g];for(const g of T)g.visible=!0;e.shared.uShadowMap.value=this.shadowRT.depthTexture}_renderPlanarReflection(e,s){if(this.frameCount%this.preset.reflEveryN!==0&&this.frameCount>1)return;this.reflCam.fov=s.fov,this.reflCam.aspect=s.aspect,this.reflCam.near=s.near,this.reflCam.far=s.far,this.reflCam.updateProjectionMatrix();const n=new ft;s.getWorldDirection(n);const a=s.position.clone().add(n);this.reflCam.position.set(s.position.x,2*tt-s.position.y,s.position.z);const o=new ft(a.x,2*tt-a.y,a.z);this.reflCam.up.set(0,-1,0),this.reflCam.lookAt(o),this.reflCam.updateMatrixWorld(!0),e.shared.uClipWater.value=1,e.shared.uCamPos.value.copy(this.reflCam.position),e.shared.uPlanarRefl.value=e.dummyTex,e.waterMesh.visible=!1,e.pollenPts.visible=!1;const i=this.renderer;i.setRenderTarget(this.planarReflRT),i.clear(!0,!0,!1),i.render(e.scene,this.reflCam),e.waterMesh.visible=!0,e.pollenPts.visible=!0,e.shared.uClipWater.value=0,e.shared.uPlanarRefl.value=this.planarReflRT.texture}render(e,s,n,a){this.frameCount++,e.shared.uTime.value=n,e.updateFauna(n),this._updateSunShadowMap(e,s),this._renderPlanarReflection(e,s),s.updateMatrixWorld(!0),e.shared.uCamPos.value.copy(s.position),s.getWorldDirection(e.shared.uCamDir.value);const o=this.renderer;o.setRenderTarget(this.hdrRT),o.clear(!0,!0,!1),o.render(e.scene,s),this.volMat.uniforms.tDepth.value=this.hdrRT.depthTexture,this.volMat.uniforms.uShadowMap.value=this.shadowRT.depthTexture,this.volMat.uniforms.uInvProj.value.copy(s.projectionMatrixInverse),this.volMat.uniforms.uInvView.value.copy(s.matrixWorld),this.volMat.uniforms.uShadowMatrix.value.copy(this.sunShadowMatrix),this.volMat.uniforms.uCamPos.value.copy(s.position),this.volMat.uniforms.uTime.value=n,this.volMat.uniforms.uIntensity.value=e.shared.uGIMode.value===0?this.volumetricIntensity:0,this.postMesh.material=this.volMat,o.setRenderTarget(this.volRT),o.render(this.postScene,this.postCam),this.postMesh.material=this.blurMat,this.blurMat.uniforms.uThreshold.value=0,this.blurMat.uniforms.tInput.value=this.volRT.texture,this.blurMat.uniforms.uDirection.value.set(1/this.volRT.width,0),o.setRenderTarget(this.volBlurRT),o.render(this.postScene,this.postCam),this.blurMat.uniforms.tInput.value=this.volBlurRT.texture,this.blurMat.uniforms.uDirection.value.set(0,1/this.volRT.height),o.setRenderTarget(this.volRT),o.render(this.postScene,this.postCam),this.blurMat.uniforms.uThreshold.value=1.85,this.blurMat.uniforms.tInput.value=this.hdrRT.texture,this.blurMat.uniforms.uDirection.value.set(1/this.bloomRT1.width,0),o.setRenderTarget(this.bloomRT1),o.render(this.postScene,this.postCam),this.blurMat.uniforms.uThreshold.value=0,this.blurMat.uniforms.tInput.value=this.bloomRT1.texture,this.blurMat.uniforms.uDirection.value.set(0,1/this.bloomRT2.height),o.setRenderTarget(this.bloomRT2),o.render(this.postScene,this.postCam);const i=te(s.position.x,s.position.z),r=Math.max(0,e.shared.uCamDir.value.dot(this.sunDir)),l=this.exposureBase*(1.14-i*.16-r*.18),d=1-Math.exp(-Math.min(a,.1)*1.8);this.currentExposure+=(l-this.currentExposure)*d,this.compMat.uniforms.tScene.value=this.hdrRT.texture,this.compMat.uniforms.tVolumetric.value=this.volRT.texture,this.compMat.uniforms.tBloom.value=this.bloomRT2.texture,this.compMat.uniforms.uExposure.value=this.currentExposure,this.compMat.uniforms.uTime.value=n,this.compMat.uniforms.uBodyCamLens.value=this.bodyCamLens,this.postMesh.material=this.compMat,o.setRenderTarget(null),o.clear(!0,!1,!1),o.render(this.postScene,this.postCam)}}class Eo{constructor(e,s,n,a={}){this.camera=e,this.dom=s,this.colliders=n.colliders,this.steppingStones=n.steppingStones,this.logs=n.logs,this.onFootstep=a.onFootstep||(()=>{}),this.onPointerLockChange=a.onPointerLockChange||(()=>{}),this.onToggleFlashlight=a.onToggleFlashlight||(()=>{}),this.pos=new ft,this.vel=new ft,this.yaw=0,this.pitch=0,this.targetYaw=0,this.targetPitch=0,this.eyeHeightStand=1.62,this.eyeHeightCrouch=.86,this.currentEyeH=this.eyeHeightStand,this.bodyCamStrength=1,this.isLocked=!1,this.isDragging=!1,this.isActive=!1,this.keys=new Set,this.touchFwd=0,this.touchRight=0,this.touchCrouch=!1,this._lookTouchId=null,this._lookLastX=0,this._lookLastY=0,this.stridePhase=0,this.lastStepHalf=0,this.camRoll=0,this.lastYaw=0,this._bindEvents(),this.goToVista(mt[0].id)}setTouchMove(e,s){this.touchFwd=Q(e,-1,1),this.touchRight=Q(s,-1,1)}setTouchCrouch(e){this.touchCrouch=!!e}resetTouchState(){this.touchFwd=0,this.touchRight=0,this._lookTouchId=null,this.isDragging=!1}_bindEvents(){window.addEventListener("keydown",s=>{const n=s.code;["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","KeyC","Space"].includes(n)&&this.keys.add(n),n==="KeyF"&&this.isActive&&this.onToggleFlashlight()}),window.addEventListener("keyup",s=>{this.keys.delete(s.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.resetTouchState()}),document.addEventListener("pointerlockchange",()=>{this.isLocked=document.pointerLockElement===this.dom,this.onPointerLockChange(this.isLocked)}),this.dom.addEventListener("mousedown",s=>{if(!(!this.isActive||s.button!==0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches)&&(this.isDragging=!0,!this.isLocked&&this.dom.requestPointerLock))try{const a=this.dom.requestPointerLock();a&&typeof a.catch=="function"&&a.catch(()=>{})}catch{}}),window.addEventListener("mouseup",()=>{this.isDragging=!1}),window.addEventListener("mousemove",s=>{if(!this.isActive||!this.isLocked&&!this.isDragging)return;const n=this.isLocked?.0021:.0034;this.targetYaw-=s.movementX*n,this.targetPitch=Q(this.targetPitch-s.movementY*n,-1.32,1.36)}),this.dom.addEventListener("touchstart",s=>{if(this.isActive&&(s.preventDefault(),this._lookTouchId===null))for(const n of s.changedTouches){this._lookTouchId=n.identifier,this._lookLastX=n.clientX,this._lookLastY=n.clientY;break}},{passive:!1}),this.dom.addEventListener("touchmove",s=>{if(!(!this.isActive||this._lookTouchId===null)){s.preventDefault();for(const n of s.changedTouches)if(n.identifier===this._lookTouchId){const a=n.clientX-this._lookLastX,o=n.clientY-this._lookLastY;this._lookLastX=n.clientX,this._lookLastY=n.clientY,this.targetYaw-=a*.0052,this.targetPitch=Q(this.targetPitch-o*.0046,-1.25,1.32);break}}},{passive:!1});const e=s=>{for(const n of s.changedTouches)if(n.identifier===this._lookTouchId){this._lookTouchId=null;break}};this.dom.addEventListener("touchend",e,{passive:!0}),this.dom.addEventListener("touchcancel",e,{passive:!0})}requestLock(){if(this.isActive=!0,!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches)&&this.dom.requestPointerLock)try{const s=this.dom.requestPointerLock();s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}getGroundInfo(e,s){let n=K(e,s),a="duff";for(const o of this.steppingStones){const i=(e-o.x)/(o.rx*1.15),r=(s-o.z)/(o.rz*1.15);if(i*i+r*r<1){const l=o.y+o.ry*.56;l>n&&(n=l,a="stone")}}for(const o of this.logs){const i=o.end[0]-o.start[0],r=o.end[2]-o.start[2],l=i*i+r*r,d=Q(((e-o.start[0])*i+(s-o.start[2])*r)/l,0,1),p=o.start[0]+i*d,m=o.start[2]+r*d,v=h(o.radiusStart,o.radiusEnd,d);if(Math.hypot(e-p,s-m)<v*1.1){const w=h(o.start[1],o.end[1],d)+Math.sin(d*Math.PI)*.14+v*.92;w>n&&(n=w,a="wood")}}if(a==="duff")if(n<tt+.04)n=Math.max(n,tt-.58),a="water";else{const o=de(e,s,n);o.rock>.48?a="stone":o.moss>.45?a="moss":a="duff"}return{y:n,surface:a}}goToVista(e){const s=mt.find(l=>l.id===e)||mt[0],n=this.getGroundInfo(s.pos[0],s.pos[1]);this.pos.set(s.pos[0],n.y,s.pos[1]),this.vel.set(0,0,0);const a=n.y+this.eyeHeightStand,o=s.lookAt[0]-s.pos[0],i=s.lookAt[1]-a,r=s.lookAt[2]-s.pos[1];this.targetYaw=Math.atan2(-o,-r),this.targetPitch=Q(Math.atan2(i,Math.hypot(o,r)),-1.1,1.1),this.yaw=this.targetYaw,this.pitch=this.targetPitch,this.lastYaw=this.yaw,this._applyCameraTransform(0,0)}update(e,s){const n=Math.min(e,.05),a=1-Math.exp(-n*(this.bodyCamStrength>.1?18:40));this.yaw+=(this.targetYaw-this.yaw)*a,this.pitch+=(this.targetPitch-this.pitch)*a;let o=0,i=0;this.isActive&&((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(o+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(o-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(i+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(i-=1),o=Q(o+this.touchFwd,-1,1),i=Q(i+this.touchRight,-1,1));const r=this.isActive&&(this.keys.has("KeyC")||this.touchCrouch),l=Math.min(1,Math.hypot(o,i)),d=this.isActive&&(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")),p=Math.hypot(this.touchFwd,this.touchRight)>.88,m=(d||p)&&!r,v=r?1.55:m?4.15:2.65,w=Math.sin(this.yaw),T=Math.cos(this.yaw);let g=-w*o+T*i,R=-T*o-w*i;const x=Math.hypot(g,R);if(x>.001){const b=l/x;g*=b,R*=b}const C=x>.001?11:9,k=1-Math.exp(-n*C);this.vel.x=h(this.vel.x,g*v,k),this.vel.z=h(this.vel.z,R*v,k);let z=this.pos.x+this.vel.x*n,_=this.pos.z+this.vel.z*n;const N=Math.hypot(z,_);N>ae&&(z*=ae/N,_*=ae/N);const W=.42;for(let b=0;b<2;b++)for(const L of this.colliders){const U=z-L.x,I=_-L.z,F=L.r+W,B=U*U+I*I;if(B<F*F&&B>1e-6){const V=Math.sqrt(B),X=F-V;z+=U/V*X,_+=I/V*X}}const E=this.getGroundInfo(z,_);this.pos.x=z,this.pos.z=_,this.pos.y=h(this.pos.y,E.y,1-Math.exp(-n*14));const u=r?this.eyeHeightCrouch:this.eyeHeightStand;this.currentEyeH=h(this.currentEyeH,u,1-Math.exp(-n*10));const c=Math.hypot(this.vel.x,this.vel.z),f=Q(c/2.6,0,1.35);if(c>.25){const b=m?9.6:r?5.6:7.4;this.stridePhase+=n*b;const L=Math.floor(this.stridePhase/Math.PI);L!==this.lastStepHalf&&(this.lastStepHalf=L,this.onFootstep(E.surface,Q(c/4,.35,1)))}const y=Q((this.yaw-this.lastYaw)/Math.max(n,.005),-4,4);this.lastYaw=this.yaw;const A=Math.sin(this.stridePhase)*.011*f,M=-y*.0085-i*.012;this.camRoll=h(this.camRoll,(A+M)*this.bodyCamStrength,1-Math.exp(-n*9)),this._applyCameraTransform(s,f)}_applyCameraTransform(e,s){const n=this.bodyCamStrength,a=Math.sin(e*1.45)*.012*n,o=Math.cos(e*1.15)*.003*n,i=(Math.abs(Math.sin(this.stridePhase))*-.052+Math.sin(this.stridePhase*2)*.012)*s*n,r=Math.cos(this.stridePhase)*.024*s*n,l=Math.sin(this.stridePhase*2)*.008*s*n,d=Math.cos(this.yaw),p=-Math.sin(this.yaw);this.camera.position.set(this.pos.x+d*r,this.pos.y+this.currentEyeH+a+i,this.pos.z+p*r);const m=new $e(this.pitch+o+l,this.yaw,this.camRoll,"YXZ");this.camera.quaternion.setFromEuler(m)}}class Go{constructor(){this.ctx=null,this.master=null,this.volume=.65,this.started=!1,this.nextBirdTime=0}start(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const s=this.ctx.sampleRate,n=s*3;this.noiseBuf=this.ctx.createBuffer(1,n,s);const a=this.noiseBuf.getChannelData(0);let o=0,i=0,r=0,l=0,d=0,p=0,m=0;for(let R=0;R<n;R++){const x=Math.random()*2-1;o=.99886*o+x*.0555179,i=.99332*i+x*.0750759,r=.969*r+x*.153852,l=.8665*l+x*.3104856,d=.55*d+x*.5329522,p=-.7616*p-x*.016898,a[R]=(o+i+r+l+d+p+m+x*.5362)*.06,m=x*.115926}const v=this.ctx.createBufferSource();v.buffer=this.noiseBuf,v.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=340,this.windFilter.Q.value=.75,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.24,v.connect(this.windFilter).connect(this.windGain).connect(this.master),v.start();const w=this.ctx.createBufferSource();w.buffer=this.noiseBuf,w.loop=!0,this.creekFilter=this.ctx.createBiquadFilter(),this.creekFilter.type="bandpass",this.creekFilter.frequency.value=950,this.creekFilter.Q.value=.65,this.creekPanner=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,this.creekGain=this.ctx.createGain(),this.creekGain.gain.value=.08,this.creekPanner?w.connect(this.creekFilter).connect(this.creekPanner).connect(this.creekGain).connect(this.master):w.connect(this.creekFilter).connect(this.creekGain).connect(this.master),w.start();const T=this.ctx.createBufferSource();T.buffer=this.noiseBuf,T.loop=!0;const g=this.ctx.createBiquadFilter();g.type="lowpass",g.frequency.value=620,this.cascPanner=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,this.cascGain=this.ctx.createGain(),this.cascGain.gain.value=.03,this.cascPanner?T.connect(g).connect(this.cascPanner).connect(this.cascGain).connect(this.master):T.connect(g).connect(this.cascGain).connect(this.master),T.start(),this.nextBirdTime=this.ctx.currentTime+2.5,this.started=!0}setVolume(e){this.volume=Q(e,0,1),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.05)}update(e,s,n){if(!this.started||!this.ctx||this.ctx.state!=="running")return;const a=this.ctx.currentTime,o=.5+.5*Math.sin(n*.27)*Math.cos(n*.13);this.windFilter.frequency.setTargetAtTime(240+o*290,a,.25),this.windGain.gain.setTargetAtTime(.16+o*.16,a,.25);const r=St(e.z)-e.x,l=Math.abs(r),d=Math.cos(s),p=-Math.sin(s),m=Q(r*d/(l+2),-.88,.88),v=Q(.42/(1+l*.16),.03,.36);this.creekPanner&&this.creekPanner.pan.setTargetAtTime(m,a,.12),this.creekGain.gain.setTargetAtTime(v,a,.12),this.creekFilter.frequency.setTargetAtTime(750+Math.sin(n*2.1)*140+v*700,a,.15);const w=-13.1-e.x,T=-17.5-e.z,g=Math.hypot(w,T),R=Q((w*d+T*p)/(g+1.5),-.9,.9),x=Q(.65/(1+g*.12),.015,.45);this.cascPanner&&this.cascPanner.pan.setTargetAtTime(R,a,.12),this.cascGain.gain.setTargetAtTime(x,a,.12),a>=this.nextBirdTime&&(this._playWoodlandBird(),this.nextBirdTime=a+3.2+Math.random()*5.8)}_playWoodlandBird(){if(!this.ctx||!this.master)return;const e=this.ctx.currentTime,s=(Math.random()-.5)*1.6,n=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,a=this.ctx.createGain(),o=this.ctx.createOscillator();o.type="sine";const i=2300+Math.random()*1700,r=2+Math.floor(Math.random()*3);a.gain.setValueAtTime(1e-4,e);let l=e;for(let d=0;d<r;d++){const p=.08+Math.random()*.09,m=i*(.88+Math.random()*.34),v=m*(.85+Math.random()*.32);o.frequency.setValueAtTime(m,l),o.frequency.exponentialRampToValueAtTime(v,l+p),a.gain.linearRampToValueAtTime(.028+Math.random()*.022,l+p*.25),a.gain.exponentialRampToValueAtTime(1e-4,l+p),l+=p+.05+Math.random()*.06}n?(n.pan.value=Q(s,-.9,.9),o.connect(a).connect(n).connect(this.master)):o.connect(a).connect(this.master),o.start(e),o.stop(l+.05)}playFootstep(e,s=.7){if(!this.started||!this.ctx||this.ctx.state!=="running"||!this.noiseBuf)return;const n=this.ctx.currentTime,a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;const o=this.ctx.createBiquadFilter(),i=this.ctx.createGain();let r=.14,l=.22*s;e==="water"?(o.type="bandpass",o.frequency.setValueAtTime(1400+Math.random()*450,n),o.frequency.exponentialRampToValueAtTime(520,n+.22),o.Q.value=1.2,r=.24,l=.32*s):e==="stone"?(o.type="highpass",o.frequency.value=950+Math.random()*350,r=.075,l=.18*s):e==="wood"?(o.type="bandpass",o.frequency.value=260+Math.random()*80,o.Q.value=2.6,r=.13,l=.28*s):e==="moss"?(o.type="lowpass",o.frequency.value=420+Math.random()*140,r=.15,l=.16*s):(o.type="bandpass",o.frequency.value=1200+Math.random()*500,o.Q.value=.9,r=.16,l=.22*s),i.gain.setValueAtTime(.001,n),i.gain.linearRampToValueAtTime(l,n+.014),i.gain.exponentialRampToValueAtTime(5e-4,n+r),a.connect(o).connect(i).connect(this.master),a.start(n,Math.random()*2.2,r+.04)}}const Y=t=>document.getElementById(t);function Bo(t,e,s,n){let a=null,o=0,i=0;const r=42;function l(m,v){const w=m-o,T=v-i,g=Math.hypot(w,T),R=Math.min(g,r),x=g>.001?w/g*(R/r):0,C=g>.001?T/g*(R/r):0;s.style.transform=`translate3d(${(x*r).toFixed(1)}px, ${(C*r).toFixed(1)}px, 0)`,Math.hypot(x,C)<.09?n(0,0):n(-C,x)}function d(){a=null,e.classList.remove("is-active"),s.style.transform="translate3d(0, 0, 0)",n(0,0)}t.addEventListener("touchstart",m=>{if(m.preventDefault(),m.stopPropagation(),a!==null)return;const v=m.changedTouches[0];if(!v)return;a=v.identifier;const w=e.getBoundingClientRect();o=w.left+w.width*.5,i=w.top+w.height*.5,e.classList.add("is-active"),l(v.clientX,v.clientY)},{passive:!1}),t.addEventListener("touchmove",m=>{if(a!==null){m.preventDefault(),m.stopPropagation();for(const v of m.changedTouches)if(v.identifier===a){l(v.clientX,v.clientY);break}}},{passive:!1});const p=m=>{if(a!==null){for(const v of m.changedTouches)if(v.identifier===a){d();break}}};return t.addEventListener("touchend",p,{passive:!0}),t.addEventListener("touchcancel",p,{passive:!0}),{reset:d}}async function Vo(){const t=Y("world"),e=Y("loader-overlay"),s=Y("loader-fill"),n=Y("loader-status"),a=Y("menu-overlay"),o=Y("settings-drawer"),i=Y("live-hud"),r=Y("live-hint-desktop"),l=Y("live-hint-touch"),d=Y("vista-select"),p=Y("place-name"),m=Y("place-sub"),v=Y("fallback-overlay"),w=Y("fallback-title"),T=Y("fallback-msg"),g=Ne()||window.location.search.includes("touch=1");g&&document.body.classList.add("is-touch"),Y("btn-reload").addEventListener("click",()=>window.location.reload());const R=(S,G)=>{n.textContent=S,s.style.width=`${Math.round(Math.min(1,Math.max(.05,G))*100)}%`};for(const S of mt){const G=document.createElement("option");G.value=S.id,G.textContent=S.name,d.appendChild(G)}let x;try{x=new Lo(t,()=>{w.textContent="Graphics Interrupted",T.textContent="The WebGL2 graphics context was lost. Reload to re-enter the grove.",v.classList.remove("is-hidden")})}catch(S){w.textContent="WebGL2 Required",T.textContent=`This real-time HDR Global Illumination experience requires a WebGL2 browser (${S?.message||S}).`,v.classList.remove("is-hidden"),e.classList.add("is-hidden");return}let C=60;const k=new Se(C,window.innerWidth/window.innerHeight,.12,180);function z(){const S=window.innerWidth,G=Math.max(1,window.innerHeight),q=S/G;k.aspect=q;const ct=q<1?Math.min(15,(1-q)*26):0;k.fov=Math.min(92,C+ct),k.updateProjectionMatrix()}z();let _,N;try{_=await Qe(R),N=await Fo(x.renderer,_,R)}catch(S){console.error(S),w.textContent="Asset Load Failed",T.textContent=String(S?.message||S),v.classList.remove("is-hidden"),e.classList.add("is-hidden");return}R("Waking the forest",1);const W=new Go;let E=!1,u=!1,c=!1,f=null;const y=Y("btn-touch-lantern"),A=Y("btn-touch-crouch");function M(S){E=!!S,N.shared.uFlashlight.value=E?1:0,y.classList.toggle("is-active",E),y.setAttribute("aria-pressed",String(E))}const b=new Eo(k,t,N.layout,{onFootstep:(S,G)=>W.playFootstep(S,G),onToggleFlashlight:()=>M(!E),onPointerLockChange:S=>{!S&&c&&!g&&I()}}),L=Bo(Y("touch-joy-zone"),Y("touch-joy-base"),Y("touch-joy-knob"),(S,G)=>b.setTouchMove(S,G));function U(S){u=!!S,b.setTouchCrouch(u),A.classList.toggle("is-active",u),A.setAttribute("aria-pressed",String(u))}A.addEventListener("click",S=>{S.stopPropagation(),U(!u)}),y.addEventListener("click",S=>{S.stopPropagation(),M(!E)});function I(){if(c=!1,b.isActive=!1,L.reset(),b.resetTouchState(),document.pointerLockElement===t&&document.exitPointerLock)try{document.exitPointerLock()}catch{}a.classList.remove("is-hidden"),i.classList.add("is-hidden"),Y("btn-explore").textContent="Resume Walk"}function F(S=!0){c=!0,b.isActive=!0,a.classList.add("is-hidden"),o.classList.add("is-hidden"),i.classList.remove("is-hidden"),r.classList.remove("is-faded"),l.classList.remove("is-faded"),clearTimeout(f),f=setTimeout(()=>{r.classList.add("is-faded"),l.classList.add("is-faded")},6500),W.start(),S&&!g&&b.requestLock()}let B="";function V(){let S=mt[0],G=1/0;for(const q of mt){const ct=Math.hypot(b.pos.x-q.pos[0],b.pos.z-q.pos[1]);ct<G&&(G=ct,S=q)}S.id!==B&&(B=S.id,p.textContent=S.name,m.textContent=S.subtitle)}d.addEventListener("change",()=>{b.goToVista(d.value),V()}),Y("btn-explore").addEventListener("click",()=>F(!0)),Y("btn-settings").addEventListener("click",()=>o.classList.toggle("is-hidden")),Y("btn-close-settings").addEventListener("click",()=>o.classList.add("is-hidden")),Y("btn-hud-menu").addEventListener("click",S=>{S.stopPropagation(),I()}),Y("btn-next-vista").addEventListener("click",S=>{S.stopPropagation();const G=Math.max(0,mt.findIndex(ct=>ct.id===(B||d.value))),q=mt[(G+1)%mt.length];d.value=q.id,b.goToVista(q.id),V()}),window.addEventListener("keydown",S=>{if(S.code==="Escape"&&c&&!b.isLocked&&I(),c&&S.code.startsWith("Digit")){const G=parseInt(S.code.slice(5),10)-1;G>=0&&G<mt.length&&(d.value=mt[G].id,b.goToVista(mt[G].id),V())}}),Y("gi-mode").addEventListener("change",S=>{N.shared.uGIMode.value=parseInt(S.target.value,10)}),Y("quality-select").addEventListener("change",S=>{x.setQuality(S.target.value),Y("quality-readout").textContent=x.qualityName}),Y("quality-readout").textContent=x.qualityName,Y("slider-exposure").addEventListener("input",S=>{const G=parseFloat(S.target.value);x.exposureBase=.96*Math.pow(2,G),Y("val-exposure").textContent=`${G>=0?"+":""}${G.toFixed(2)} EV`}),Y("slider-fov").addEventListener("input",S=>{C=parseInt(S.target.value,10),z(),Y("val-fov").textContent=`${C}°`}),Y("slider-bodycam").addEventListener("input",S=>{const G=parseInt(S.target.value,10);b.bodyCamStrength=G/100,x.bodyCamLens=G/100*.65,Y("val-bodycam").textContent=`${G}%`}),Y("slider-audio").addEventListener("input",S=>{const G=parseInt(S.target.value,10);W.setVolume(G/100),Y("val-audio").textContent=`${G}%`}),window.addEventListener("resize",()=>{z(),x.resize(window.innerWidth,window.innerHeight)});const X=new URLSearchParams(window.location.search),Z=X.get("vista");Z&&mt.some(S=>S.id===Z)&&(d.value=Z,b.goToVista(Z));const nt=X.get("gimode");nt!==null&&["0","1","2"].includes(nt)&&(N.shared.uGIMode.value=parseInt(nt,10),Y("gi-mode").value=nt);const J=X.get("quality");J&&(x.setQuality(J),Y("quality-select").value=J,Y("quality-readout").textContent=x.qualityName);let $=X.get("capture")==="1",j=0;window.__sylva={goToVista:S=>{d.value=S,b.goToVista(S),V()},setGIMode:S=>{N.shared.uGIMode.value=S,Y("gi-mode").value=String(S)},hideUI:()=>{a.classList.add("is-hidden"),o.classList.add("is-hidden"),i.classList.add("is-hidden")},startExplore:()=>F(!1),showMenu:()=>I(),setPaused:S=>{$=!!S},renderNow:(S=null)=>{S!==null?j=S:j+=.033,b.update(.016,j),x.lastShadowPos.set(999,999,999),x.frameCount=0,x.render(N,k,j,.016)},setCrouch:S=>U(S),stepPhysics:(S=10,G=.016)=>{for(let q=0;q<S;q++)j+=G,b.update(G,j);V()},getShaderStats:()=>{const S=x.renderer.getContext(),G=new Set([S.SAMPLER_2D,S.SAMPLER_3D,S.SAMPLER_CUBE,S.SAMPLER_2D_SHADOW,S.SAMPLER_2D_ARRAY,S.SAMPLER_2D_ARRAY_SHADOW,S.SAMPLER_CUBE_SHADOW,S.INT_SAMPLER_2D,S.INT_SAMPLER_3D,S.UNSIGNED_INT_SAMPLER_2D,S.UNSIGNED_INT_SAMPLER_3D]);return(x.renderer.info.programs||[]).map((ct,gt)=>{const ut=ct.program,ht=ut?S.getProgramParameter(ut,S.LINK_STATUS):!1,Rt=ut&&ht?S.getProgramParameter(ut,S.ACTIVE_UNIFORMS):0,et=[];for(let Tt=0;Tt<Rt;Tt++){const Ct=S.getActiveUniform(ut,Tt);Ct&&G.has(Ct.type)&&et.push(Ct.name)}return{idx:gt,name:ct.name||`program_${gt}`,linked:ht,samplerCount:et.length,samplers:et}})},getInfo:()=>{const S=x.renderer.getContext();return{quality:x.qualityName,isSoftware:x.isSoftware,isMobile:x.isMobile,isTouch:g,maxFragSamplers:S.getParameter(S.MAX_TEXTURE_IMAGE_UNITS),fov:k.fov,vistas:mt.map(G=>G.id),camPos:k.position.toArray(),playerPos:b.pos.toArray(),yaw:b.yaw,pitch:b.pitch,eyeHeight:b.currentEyeH,flashlightOn:E,crouchToggled:u,lastZoneId:B,exploring:c}}},V();const at=performance.now();b.update(.016,0),x.render(N,k,0,.016),e.classList.add("is-hidden"),X.get("autostart")==="1"?(F(!1),X.get("clean")==="1"&&i.classList.add("is-hidden")):a.classList.remove("is-hidden");let it=performance.now();function rt(S){if(requestAnimationFrame(rt),$)return;const G=Math.min((S-it)/1e3,.1);it=S;const q=(S-at)/1e3;b.update(G,q),W.update(b.pos,b.yaw,q),V(),x.render(N,k,q,G)}requestAnimationFrame(rt)}Vo();
