import{D as le,R as It,H as Ot,L as vt,C as Ct,U as Me,V as ct,a as Ie,b as be,M as Yt,S as ye,c as ft,d as Lt,G as pt,e as Tt,B as _e,f as Fe,O as We,g as Le,I as Mt,h as Ee,i as Zt,F as Ft,T as Ve,j as Pt,A as Ge,P as Be,k as Ue,N as He,l as fe,W as Ye,m as Oe,n as qe,o as pe,p as Se,q as Xe,r as me,s as ve,t as Et,u as Rt,E as Ze}from"./three-BeVFZSGS.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function s(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(a){if(a.ep)return;a.ep=!0;const o=s(a);fetch(a.href,o)}})();const ue=96,$t=ue*.5,ae=37.5,Z=-.35,Te=-.71,Ce=.42,Pe=-.56,ne=Math.hypot(Te,Ce,Pe),Nt=[Te/ne,Ce/ne,Pe/ne];function Q(t,e,s){return t<e?e:t>s?s:t}function h(t,e,s){return t+(e-t)*s}function $(t,e,s){const n=Q((s-t)/(e-t),0,1);return n*n*(3-2*n)}function Jt(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let s=Math.imul(e^e>>>15,1|e);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Kt(t,e){let s=Math.imul(t,374761393)+Math.imul(e,668265263);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function Ae(t,e){const s=Math.floor(t),n=Math.floor(e),a=t-s,o=e-n,r=a*a*(3-2*a),l=o*o*(3-2*o),i=Kt(s,n),f=Kt(s+1,n),p=Kt(s,n+1),m=Kt(s+1,n+1);return h(h(i,f,r),h(p,m,r),l)}function te(t,e,s=4){let n=0,a=.5,o=1,r=0;for(let l=0;l<s;l++)n+=a*Ae(t*o+l*19.3,e*o-l*11.7),r+=a,a*=.5,o*=2.03;return n/r}function bt(t){return-4.5+.42*t+4.2*Math.sin(t*.085+.55)+1.5*Math.cos(t*.17-.8)}function _t(t){const e=3.8*Math.exp(-Math.pow((t+10.5)/6.2,2)),s=-.35*Math.exp(-Math.pow((t-4.5)/4,2));return 2.15+e+s+.35*Math.sin(t*.23)}function ke(t,e){const s=(t+10.2)/6.8,n=(e+10.5)/6.4,a=s*s+n*n;return Math.exp(-a*1.35)}const re=[[5.5,19],[5.2,13],[3.8,7],[-1.5,4.5],[-9.5,6.2],[-15.5,6],[-17,-1.5],[-12,-4.5],[-4.5,-4.2],[1.5,-10.5],[7,-17],[14.5,-12],[16.5,-2.5],[14,7.5],[9.5,14.5],[5.5,19]];function je(t,e,s,n,a,o){const r=a-s,l=o-n,i=r*r+l*l,f=i>1e-6?Q(((t-s)*r+(e-n)*l)/i,0,1):0,p=s+r*f,m=n+l*f;return Math.hypot(t-p,e-m)}function zt(t,e){let s=999;for(let n=0;n<re.length-1;n++){const a=re[n],o=re[n+1],r=je(t,e,a[0],a[1],o[0],o[1]);r<s&&(s=r)}return s}const he=[{x:1,z:9,r:7.5},{x:-3,z:2,r:6.8},{x:-10.5,z:-10.5,r:9.5},{x:14.5,z:-3.5,r:10.5},{x:-11.5,z:5.5,r:4.5},{x:5,z:-15.5,r:6.5}];function ee(t,e){let s=0;for(const n of he){const a=Math.hypot(t-n.x,e-n.z);s=Math.max(s,1-$(n.r*.35,n.r*1.15,a))}return s}function ze(t,e){const s=$(-16.2,-21.5,e),n=Math.exp(-Math.pow((t+13.5)/11.5,2));return s*n*2.55}function q(t,e){const s=(te(t*.032+3.1,e*.032-2.4,4)-.5)*3.4,n=(te(t*.095-7.3,e*.095+5.2,3)-.5)*.85,a=(Ae(t*.35+1.1,e*.35-4.7)-.5)*.16;let o=.72+s+n+a;o+=$(6,26,t)*1.45,o+=$(-6,-26,e)*1.75;const r=Math.hypot(t+15,e-6);o-=.75*(1-$(2,12,r));const l=Math.hypot(t-14.5,e+3),i=1-$(3,11,l);o=h(o,1.55+n*.35,i*.65);const f=Math.hypot(t,e),p=$(30,47,f),m=f>1?Q((t*Nt[0]+e*Nt[2])/f,0,1):0,g=h(9.5,1.8,$(.2,.85,m));o+=p*p*g,o+=ze(t,e);const M=bt(e),b=_t(e),v=Math.abs(t-M),k=ke(t,e),T=1-$(-16.8,-19.8,e),y=(1-$(b*.65,b*2.85,v))*T,z=(1-$(b*.25,b*1.18,v))*T,N=h(-.72,-1.28,Q(k*1.35,0,1)),I=h(o,.14+n*.22+a*.4,y*.78);o=h(I,N+a*.35,z);const _=$(.24,.72,k)*T;o=h(o,-1.24+a*.3,_*.85);const D=zt(t,e),G=$(Z+.08,Z+.45,o),u=(1-$(.8,2.3,D))*G;return o-=u*.07,o}function qt(t,e){const n=q(t-.22,e),a=q(t+.22,e),o=q(t,e-.22),r=q(t,e+.22),l=n-a,i=2*.22,f=o-r,p=1/Math.hypot(l,i,f);return[l*p,i*p,f*p]}function de(t,e,s=null,n=null){s===null&&(s=q(t,e)),n===null&&(n=qt(t,e)[1]);const a=bt(e),o=_t(e),r=Math.abs(t-a),l=te(t*.14+4.2,e*.14-8.1,3),i=te(t*.31-3.7,e*.31+2.9,2),f=zt(t,e),p=Q($(Z+.14,Z-.12,s),0,1),m=1-n,g=Q($(.18,.38,m+(i-.5)*.08)+ze(t,e)*.48,0,1),M=ee(t,e),b=Math.exp(-Math.pow(Math.max(0,r-o)/5.5,2)),v=1-$(3,14,Math.hypot(t+15,e-6)),k=$(.55,1.75,f),T=Q((.36+b*.52+v*.55+(1-M)*.24+(l-.44)*.72)*k,0,1),y=$(.36,.68,T)*(1-p)*(1-g*.72),z=Q(1-p-g*.85-y,0,1),N=Q($(Z+.38,Z+.02,s),0,1),I=z+y+p+g+1e-5;return{duff:z/I,moss:y/I,pebbles:p/I,rock:g/I,wetness:N,trail:(1-k)*(1-p)}}const mt=[{id:"cathedral",name:"Cathedral Grove",subtitle:"Towering mossy firs, sunbeams, and sunlit fern trail",pos:[7.6,13.8],lookAt:[-3.5,2.2,.5]},{id:"crossing",name:"Moss Creek Crossing",subtitle:"Stepping stones, mossy nurse log, and clear mirrored brook",pos:[4.8,6.4],lookAt:[-5.5,1.2,-2.5]},{id:"pool",name:"Emerald Pool & Cascade",subtitle:"Mirrored canopy basin, mossy granite cascade, and submerged pebbles",pos:[-3.4,-3.6],lookAt:[-12.5,1.2,-14.8]},{id:"fernhollow",name:"Fern Hollow",subtitle:"Deep emerald bounce light, sword ferns, and woodland fungi",pos:[-15.2,6.8],lookAt:[-4.5,1.4,4.2]},{id:"birchglade",name:"Silver Birch Glade",subtitle:"Sun-drenched wildflowers, white birch bark, and swallowtail butterflies",pos:[16.2,-.8],lookAt:[4.5,1.8,-7.2]},{id:"rootarch",name:"Grandmother Overlook",subtitle:"Ancient buttressed beech overlooking the misty golden valley",pos:[7.2,-16.2],lookAt:[-5.5,1.4,.5]}];async function $e(t=()=>{}){t("Loading C++ path-traced lightmaps",.15);const[e,s]=await Promise.all([fetch("./media/baked/terrain_gi.bin"),fetch("./media/baked/probes_sh.bin")]);if(!e.ok)throw new Error(`Failed to fetch terrain_gi.bin (${e.status})`);if(!s.ok)throw new Error(`Failed to fetch probes_sh.bin (${s.status})`);const[n,a]=await Promise.all([e.arrayBuffer(),s.arrayBuffer()]);t("Uploading HDR irradiance volumes",.35);const o=new DataView(n);if(o.getUint32(0,!0)!==826885972)throw new Error("Invalid terrain_gi.bin magic");const l=o.getUint32(4,!0),i=o.getUint32(8,!0),f=l*i*4,p=new Uint16Array(n,16,f),m=new Uint8Array(n,16+f*2,l*i*4),g=new le(p,l,i,It,Ot);g.magFilter=vt,g.minFilter=vt,g.wrapS=Ct,g.wrapT=Ct,g.generateMipmaps=!1,g.flipY=!1,g.needsUpdate=!0;const M=new le(m,l,i,It,Me);M.magFilter=vt,M.minFilter=vt,M.wrapS=Ct,M.wrapT=Ct,M.generateMipmaps=!1,M.flipY=!1,M.needsUpdate=!0;const b=new DataView(a);if(b.getUint32(0,!0)!==827344979)throw new Error("Invalid probes_sh.bin magic");const k=b.getUint32(4,!0),T=b.getUint32(8,!0),y=b.getUint32(12,!0),z=new ct(b.getFloat32(16,!0),b.getFloat32(20,!0),b.getFloat32(24,!0)),N=new ct(b.getFloat32(28,!0),b.getFloat32(32,!0),b.getFloat32(36,!0)),I=k*T*y,_=new Uint16Array(a,40,I*12),D=new Uint16Array(I*4),G=new Uint16Array(I*4),u=new Uint16Array(I*4),c=new Uint16Array(I*4),d=15360;for(let S=0;S<I;S++){const x=S*12,A=S*4;D[A]=_[x],D[A+1]=_[x+1],D[A+2]=_[x+2],D[A+3]=d,G[A]=_[x+3],G[A+1]=_[x+4],G[A+2]=_[x+5],G[A+3]=0,u[A]=_[x+6],u[A+1]=_[x+7],u[A+2]=_[x+8],u[A+3]=0,c[A]=_[x+9],c[A+1]=_[x+10],c[A+2]=_[x+11],c[A+3]=0}function w(S){const x=new Ie(S,k,T,y);return x.format=It,x.type=Ot,x.magFilter=vt,x.minFilter=vt,x.wrapS=Ct,x.wrapT=Ct,x.wrapR=Ct,x.generateMipmaps=!1,x.needsUpdate=!0,x}return{terrainGITex:g,terrainBentTex:M,probeSH0:w(D),probeSHX:w(G),probeSHY:w(u),probeSHZ:w(c),probeMin:z,probeMax:N}}function Ke(){const t=Jt(20261213),e=[],s=[],n=[],a=[],o=[],r=[],l=[],i=[],f=[],p=[];function m(u,c,d=2.6){for(const w of mt)if(Math.hypot(u-w.pos[0],c-w.pos[1])<d)return!0;return!1}function g(u,c,d){for(const w of e)if(Math.hypot(u-w.x,c-w.z)<d+w.radius*.8)return!0;return!1}function M(u){const c=q(u.x,u.z),d={id:e.length,species:u.species,x:u.x,y:c-(u.sink??.28),z:u.z,height:u.height,radius:u.radius,leanX:u.leanX??(t()-.5)*.08,leanZ:u.leanZ??(t()-.5)*.08,seed:Math.floor(t()*1e9),hero:!!u.hero,crownDensity:u.crownDensity??1};return e.push(d),p.push({x:d.x,z:d.z,r:d.radius*1.15+.22}),d}const b=[{species:"fir",x:1.5,z:14.5,height:28.5,radius:1.08,leanX:-.02,leanZ:-.02,hero:!0},{species:"fir",x:9.8,z:12.2,height:29.5,radius:1.15,leanX:.02,leanZ:-.01,hero:!0},{species:"fir",x:-3.2,z:10.6,height:26,radius:.92,leanX:.04,leanZ:.02,hero:!0},{species:"oak",x:9.4,z:6.2,height:18.5,radius:.82,leanX:-.1,leanZ:-.04,hero:!0},{species:"maple",x:1.6,z:10.2,height:8.8,radius:.24,leanX:-.12,leanZ:-.08,hero:!0},{species:"oak",x:-7.2,z:1.5,height:19.5,radius:.88,leanX:.14,leanZ:.06,hero:!0},{species:"fir",x:6.8,z:2,height:26.5,radius:.96,leanX:-.03,leanZ:.02,hero:!0},{species:"maple",x:-5.8,z:6.8,height:8.2,radius:.22,leanX:.14,leanZ:-.08,hero:!0},{species:"oak",x:-16.8,z:-8.2,height:18,radius:.82,leanX:.16,leanZ:.03,hero:!0},{species:"maple",x:-3.4,z:-11.4,height:9.4,radius:.28,leanX:-.18,leanZ:.06,hero:!0},{species:"fir",x:-19.2,z:-15.6,height:28,radius:1.05,leanX:.03,leanZ:.02,hero:!0},{species:"fir",x:-6.8,z:-20.5,height:27,radius:.98,leanX:-.02,leanZ:.04,hero:!0},{species:"maple",x:-16.4,z:-17.2,height:7.8,radius:.23,leanX:.18,leanZ:.12,hero:!0},{species:"oak",x:5.2,z:-20,height:22,radius:1.28,leanX:-.05,leanZ:.08,hero:!0,crownDensity:1.25},{species:"fir",x:12.6,z:-18.2,height:27.5,radius:1.02,hero:!0},{species:"fir",x:-20.2,z:3.4,height:28,radius:1.1,hero:!0},{species:"oak",x:-19,z:11.2,height:19.5,radius:.86,leanX:.11,leanZ:-.08,hero:!0},{species:"fir",x:-11.8,z:12.8,height:26.5,radius:.95,hero:!0},{species:"maple",x:-12.6,z:2.2,height:7.6,radius:.21,leanX:-.12,leanZ:.1,hero:!0},{species:"birch",x:11.5,z:-6.8,height:15.8,radius:.27,leanX:.08,leanZ:.04,hero:!0},{species:"birch",x:10.6,z:-1.8,height:14.5,radius:.24,leanX:.06,leanZ:-.04,hero:!0},{species:"birch",x:19.5,z:-8.2,height:16.2,radius:.29,leanX:-.09,leanZ:.05,hero:!0},{species:"birch",x:21.4,z:-2,height:15.4,radius:.26,leanX:-.07,leanZ:-.03,hero:!0},{species:"birch",x:18.8,z:4.2,height:14.8,radius:.25,leanX:-.06,leanZ:-.06,hero:!0},{species:"birch",x:12.2,z:3.2,height:13.8,radius:.22,leanX:.07,leanZ:-.05,hero:!0},{species:"birch",x:15.6,z:-10.4,height:15.6,radius:.26,leanX:-.04,leanZ:.07,hero:!0},{species:"birch",x:20.6,z:1.5,height:13.2,radius:.21,leanX:-.1,leanZ:.02,hero:!0}];for(const u of b)M(u);for(let u=0;u<900&&e.length<104;u++){const c=t()*Math.PI*2,d=7.5+Math.pow(t(),.72)*34.5,w=Math.cos(c)*d,S=Math.sin(c)*d;if(Math.abs(w)>$t-4||Math.abs(S)>$t-4||q(w,S)<Z+.52||zt(w,S)<2.5||m(w,S,3.8)||ee(w,S)>.25&&t()<.96)continue;const E=d<24?5.2:4.4;if(g(w,S,E))continue;const V=Math.hypot(w-15.5,S+3),F=Math.hypot(w+15,S-6),L=t();let U="fir";V<12.5&&L<.65?U="birch":F<14&&L<.48?U=L<.26?"oak":"maple":L<.48?U="fir":L<.75?U="oak":L<.88?U="maple":U="birch";let C,W;U==="fir"?(C=h(21,30,t()),W=h(.55,1.02,t())):U==="oak"?(C=h(14.5,20.5,t()),W=h(.48,.86,t())):U==="birch"?(C=h(11.5,16.5,t()),W=h(.18,.3,t())):(C=h(5.5,9.5,t()),W=h(.14,.25,t())),M({species:U,x:w,z:S,height:C,radius:W,crownDensity:.85})}for(let u=0;u<54;u++){const c=u/54*Math.PI*2+(t()-.5)*.08,d=h(36,45,t()),w=Math.cos(c)*d,S=Math.sin(c)*d;if(Math.abs(w)>$t-2.2||Math.abs(S)>$t-2.2)continue;const x=(w*-.71+S*-.56)/d;if(x>.55&&u%2===0||g(w,S,3.6))continue;const A=t()<.68?"fir":"oak";M({species:A,x:w,z:S,height:A==="fir"?h(18,26,t()):h(14,19,t()),radius:A==="fir"?h(.58,.98,t()):h(.5,.84,t()),crownDensity:x>.4?.55:.78})}s.push({name:"creek_nurse_log",start:[-5.6,q(-5.6,-.4)+.22,-.4],end:[2.4,q(2.4,2.2)+.16,2.2],radiusStart:.48,radiusEnd:.34,species:"fir",seed:101,hasFerns:!0,hasMushrooms:!0}),s.push({name:"fern_hollow_log",start:[-13.2,q(-13.2,4.1)-.08,4.1],end:[-8.2,q(-8.2,7.6)+.14,7.6],radiusStart:.54,radiusEnd:.4,species:"oak",seed:202,hasFerns:!0,hasMushrooms:!0}),s.push({name:"cathedral_log",start:[7.8,q(7.8,10.8)+.14,10.8],end:[12.4,q(12.4,13.2)+.12,13.2],radiusStart:.36,radiusEnd:.24,species:"fir",seed:303,hasFerns:!0,hasMushrooms:!0}),s.push({name:"birch_log",start:[11.4,q(11.4,-4.4)+.12,-4.4],end:[15,q(15,-7.8)+.1,-7.8],radiusStart:.24,radiusEnd:.16,species:"birch",seed:404,hasFerns:!1,hasMushrooms:!0}),s.push({name:"pool_bank_log",start:[-14.2,q(-14.2,-5.2)+.18,-5.2],end:[-9.8,Z-.12,-7.4],radiusStart:.34,radiusEnd:.2,species:"oak",seed:505,hasFerns:!0,hasMushrooms:!0});const v=4.5,k=bt(v);for(let u=0;u<6;u++){const c=u/5,d=h(k+2.35,k-2.35,c),w=v+Math.sin(c*Math.PI*1.4)*.45+(t()-.5)*.2;a.push({x:d,y:Z-.1,z:w,rx:h(.42,.58,t()),ry:.22,rz:h(.36,.52,t()),rotY:t()*Math.PI*2,seed:Math.floor(t()*1e9)})}const T=[{x:-14.8,z:-18.2,s:[2.6,1.35,2],rotY:.4},{x:-11.4,z:-18,s:[2.4,1.25,1.9],rotY:-.3},{x:-13,z:-19.8,s:[3.2,1.65,2.2],rotY:.15},{x:-16.8,z:-16.2,s:[2.5,1.5,2.1],rotY:.8},{x:-9.2,z:-16.8,s:[2.1,1.15,1.8],rotY:-.5},{x:-13.2,z:-16.7,s:[1.5,.72,1.3],rotY:.2},{x:-15.4,z:-12.6,s:[1.9,1.05,1.6],rotY:1.1},{x:-6.2,z:-13.8,s:[1.8,.95,1.5],rotY:2},{x:.4,z:13.6,s:[1.35,.82,1.15],rotY:.6},{x:8.6,z:11.4,s:[1.45,.88,1.25],rotY:1.8},{x:-16.4,z:3.4,s:[1.85,1.15,1.55],rotY:.9},{x:-17.6,z:9.2,s:[1.65,1.05,1.4],rotY:2.3},{x:6.4,z:-19.2,s:[1.75,.95,1.45],rotY:.5}];for(const u of T){const c=q(u.x,u.z)-u.s[1]*.25;n.push({x:u.x,y:c,z:u.z,sx:u.s[0],sy:u.s[1],sz:u.s[2],rotY:u.rotY,seed:Math.floor(t()*1e9),mossBoost:1}),u.s[0]>1.2&&p.push({x:u.x,z:u.z,r:Math.max(u.s[0],u.s[2])*.72})}for(let u=0;u<155;u++){const c=u<105;let d,w;if(c){w=h(-18.5,24,t());const F=bt(w),L=_t(w),U=t()<.5?-1:1;d=F+U*(L*h(.75,1.38,t()))}else{const F=t()*Math.PI*2,L=h(4,32,t());d=Math.cos(F)*L,w=Math.sin(F)*L}if(zt(d,w)<1.55||m(d,w,2.5))continue;const S=q(d,w),x=c?h(.28,1.08,Math.pow(t(),1.4)):h(.45,1.45,Math.pow(t(),1.6)),A=x*h(.85,1.42,t()),E=x*h(.48,.85,t()),V=x*h(.85,1.42,t());n.push({x:d,y:S-E*.44,z:w,sx:A,sy:E,sz:V,rotY:t()*Math.PI*2,seed:Math.floor(t()*1e9),mossBoost:S<Z+.32?.52:.96}),x>.95&&p.push({x:d,z:w,r:Math.max(A,V)*.68})}for(let u=0;u<2600&&o.length<740;u++){let c,d;if(u<220){const F=t()*Math.PI*2,L=Math.pow(t(),.72)*12.5;c=-14+Math.cos(F)*L,d=6.2+Math.sin(F)*L}else if(u<620){d=h(-18.5,22,t());const F=t()<.5?-1:1;c=bt(d)+F*(_t(d)+h(.25,4.6,t()))}else{const F=t()*Math.PI*2,L=h(2,35,Math.sqrt(t()));c=Math.cos(F)*L,d=Math.sin(F)*L}const w=q(c,d);if(w<Z+.14||zt(c,d)<1.05||m(c,d,1.5))continue;const x=qt(c,d)[1];if(x<.68||Math.hypot(c-15,d+3)<5.5&&t()<.65)continue;const E=de(c,d,w,x),V=h(.72,1.52,Math.pow(t(),.9))*(.9+E.moss*.25);o.push({x:c,y:w-.04,z:d,scale:V,rotY:t()*Math.PI*2,frondCount:Math.floor(h(7,11,t())),tint:h(.78,1.08,t()),seed:Math.floor(t()*1e9)})}for(const u of s)if(u.hasFerns)for(let c=0;c<7;c++){const d=h(.14,.86,(c+t()*.4)/7),w=h(u.start[0],u.end[0],d),S=h(u.start[1],u.end[1],d)+Math.sin(d*Math.PI)*.14,x=h(u.start[2],u.end[2],d),A=h(u.radiusStart,u.radiusEnd,d);o.push({x:w+(t()-.5)*.14,y:S+A*.8,z:x+(t()-.5)*.14,scale:h(.45,.82,t()),rotY:t()*Math.PI*2,frondCount:7,tint:h(.88,1.12,t()),seed:Math.floor(t()*1e9)})}for(let u=0;u<2e3&&r.length<480;u++){let c,d;if(u<340){const x=t()*Math.PI*2,A=Math.pow(t(),.72)*11;c=14.5+Math.cos(x)*A,d=-3+Math.sin(x)*A}else if(u<620){const x=Math.floor(t()*15),A=t()*Math.PI*2,E=h(1.5,24,Math.sqrt(t()));c=Math.cos(A)*E+(x%2===0?2:-1),d=Math.sin(A)*E}else{const x=he[Math.floor(t()*he.length)],A=t()*Math.PI*2,E=Math.sqrt(t())*x.r*1.1;c=x.x+Math.cos(A)*E,d=x.z+Math.sin(A)*E}const w=q(c,d);w<Z+.18||zt(c,d)<.92||m(c,d,1.35)||qt(c,d)[1]<.75||r.push({x:c,y:w-.03,z:d,scale:h(.5,1.05,t()),rotY:t()*Math.PI*2,tint:h(.84,1.08,t()),phase:t()*Math.PI*2})}for(let u=0;u<2800&&l.length<860;u++){let c,d;if(u<520){d=h(-18.5,24,t());const x=t()<.5?-1:1;c=bt(d)+x*(_t(d)+h(-.1,2.4,t()))}else if(u<820){const x=t()*Math.PI*2,A=Math.sqrt(t())*12;c=14.5+Math.cos(x)*A,d=-3+Math.sin(x)*A}else{const x=t()*Math.PI*2,A=h(2,34,Math.sqrt(t()));c=Math.cos(x)*A,d=Math.sin(x)*A}const w=q(c,d);w<Z+.02||zt(c,d)<.85||m(c,d,1.2)||qt(c,d)[1]<.72||l.push({x:c,y:w-.04,z:d,scale:h(.58,1.28,t()),rotY:t()*Math.PI*2,tint:h(.76,1.08,t()),phase:t()*Math.PI*2})}const y=[];for(let u=0;u<900&&y.length<185;u++){const c=t()*Math.PI*2,d=h(13,42.5,Math.pow(t(),.78)),w=Math.cos(c)*d,S=Math.sin(c)*d,x=q(w,S);x<Z+.45||zt(w,S)<2.6||m(w,S,4.2)||ee(w,S)>.55||y.push({x:w,y:x-.12,z:S,scale:h(.85,1.85,t()),rotY:t()*Math.PI*2,kind:t()<.55?"broadleaf":"conifer",tint:h(.72,1.02,t())})}function z(u,c,d,w,S,x=.45){for(let A=0;A<S;A++){const E=t()*Math.PI*2,V=Math.pow(t(),.7)*x,F=u+Math.cos(E)*V,L=d+Math.sin(E)*V,U=q(F,L);U<Z+.25||i.push({kind:w,x:F,y:U,z:L,scale:h(.65,1.38,t()),rotY:t()*Math.PI*2,tiltX:(t()-.5)*.22,tiltZ:(t()-.5)*.22})}}for(const u of s){if(!u.hasMushrooms)continue;const d=(Jt(u.seed)()-.5)*.45,w=u.end[0]-u.start[0],S=u.end[1]-u.start[1],x=u.end[2]-u.start[2],A=Math.hypot(w,x)||1,E=-x/A,V=w/A;for(let U=0;U<4;U++){const C=h(.2,.8,(U+t()*.3)/4),W=Math.sin(C*Math.PI),O=u.start[0]+w*C+E*d*W,ot=u.start[1]+S*C+W*.14,J=u.start[2]+x*C+V*d*W,X=h(u.radiusStart,u.radiusEnd,C),K=U%2===0?1:-1;for(let tt=0;tt<3;tt++)i.push({kind:"bracket",x:O+E*K*(X*.78),y:ot+(tt-1)*.07+X*.18,z:J+V*K*(X*.78),scale:h(.78,1.25,t()),rotY:Math.atan2(E*K,V*K)+(t()-.5)*.3,tiltX:0,tiltZ:0})}const F=(u.start[0]+u.end[0])*.5,L=(u.start[2]+u.end[2])*.5;z(F+.65,null,L+.75,"chanterelle",7,.75),z(F-.75,null,L-.55,"amanita",6,.7)}for(let u=0;u<30;u++){const c=e[u%Math.min(e.length,38)];if(!c||Math.hypot(c.x,c.z)>28)continue;const d=t()*Math.PI*2,w=c.radius+h(.25,.95,t()),S=c.x+Math.cos(d)*w,x=c.z+Math.sin(d)*w;if(q(S,x)<Z+.28)continue;const E=u%3===0?"amanita":"chanterelle";if(z(S,null,x,E,Math.floor(h(3,6,t())),.55),c.species!=="birch"&&u%2===0){const V=t()*Math.PI*2;for(let F=0;F<3;F++)i.push({kind:"bracket",x:c.x+Math.cos(V)*(c.radius*.85),y:c.y+.75+F*.13+t()*.3,z:c.z+Math.sin(V)*(c.radius*.85),scale:h(.75,1.25,t()),rotY:Math.atan2(Math.cos(V),Math.sin(V)),tiltX:0,tiltZ:0})}}const N=[],I=[[14.5,-3,6.5],[3.5,11,5],[-3.5,3.5,4.5],[-11,5.5,4],[5.5,-13.5,5]];for(let u=0;u<32;u++){const c=I[u%I.length],d=c[0]+(t()-.5)*c[2],w=c[1]+(t()-.5)*c[2],S=Math.max(q(d,w),Z)+h(.65,2.35,t());N.push({cx:d,cy:S,cz:w,rx:h(1.2,3.4,t()),rz:h(1.2,3.4,t()),speed:h(.38,.78,t())*(t()<.5?1:-1),phase:t()*Math.PI*2,flapSpeed:h(9.5,14.5,t()),scale:h(.08,.135,t()),hueShift:t()})}const _=[];for(let u=0;u<14;u++){const c=h(-15.5,12,t()),d=bt(c)+(t()-.5)*_t(c)*1.1;_.push({cx:d,cy:Z+h(.28,.95,t()),cz:c,rx:h(.9,2.4,t()),rz:h(1,2.8,t()),speed:h(.75,1.45,t()),phase:t()*Math.PI*2})}const D=[];for(let u=0;u<14;u++){const c=t()*Math.PI*2,d=h(.8,3.8,t());D.push({cx:-10.2+Math.cos(c)*d,cy:Z-h(.28,.68,t()),cz:-10.4+Math.sin(c)*d,rx:h(.8,2.2,t()),rz:h(.7,2,t()),speed:h(.22,.45,t())*(t()<.5?1:-1),phase:t()*Math.PI*2,scale:h(.18,.34,t())})}const G=[];for(let u=0;u<10;u++)G.push({cx:(t()-.5)*20,cy:h(12.5,22,t()),cz:(t()-.5)*20,rx:h(9,22,t()),rz:h(9,22,t()),speed:h(.18,.34,t())*(t()<.5?1:-1),phase:t()*Math.PI*2,scale:h(.22,.34,t())});return{trees:e,logs:s,boulders:n,steppingStones:a,ferns:o,wildflowers:r,grasses:l,shrubs:y,mushrooms:i,hangingMoss:f,colliders:p,butterflies:N,dragonflies:_,trout:D,birds:G}}class at{constructor(){this.pos=[],this.norm=[],this.uv=[],this.col=[],this.idx=[],this.vCount=0}addVertex(e,s,n,a,o,r,l,i,f=1,p=1,m=1){return this.pos.push(e,s,n),this.norm.push(a,o,r),this.uv.push(l,i),this.col.push(f,p,m),this.vCount++}addTri(e,s,n){this.idx.push(e,s,n)}toArrays(){return{positions:new Float32Array(this.pos),normals:new Float32Array(this.norm),uvs:new Float32Array(this.uv),colors:new Float32Array(this.col),indices:new Uint32Array(this.idx)}}}function ut(t,e,s){const n=Math.hypot(t,e,s)||1;return[t/n,e/n,s/n]}function Xt(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}function Qe(t){const e=Math.abs(t[1])<.92?[0,1,0]:[1,0,0],s=ut(...Xt(e,t)),n=ut(...Xt(t,s));return[s,n]}function Je(t=216){const e=t+1,s=e*e,n=new Float32Array(s*3),a=new Float32Array(s*3),o=new Float32Array(s*2),r=new Float32Array(s*4),l=new Float32Array(s*2);for(let p=0;p<=t;p++){const m=p/t,g=(m-.5)*ue;for(let M=0;M<=t;M++){const b=M/t,v=(b-.5)*ue,k=p*e+M,T=q(v,g),y=qt(v,g),z=de(v,g,T,y[1]);n[k*3]=v,n[k*3+1]=T,n[k*3+2]=g,a[k*3]=y[0],a[k*3+1]=y[1],a[k*3+2]=y[2],o[k*2]=b,o[k*2+1]=m,r[k*4]=z.duff,r[k*4+1]=z.moss,r[k*4+2]=z.pebbles,r[k*4+3]=z.rock,l[k*2]=z.wetness,l[k*2+1]=z.trail}}const i=new Uint32Array(t*t*6);let f=0;for(let p=0;p<t;p++)for(let m=0;m<t;m++){const g=p*e+m,M=g+1,b=g+e,v=b+1;(m+p)%2===0?(i[f++]=g,i[f++]=b,i[f++]=M,i[f++]=M,i[f++]=b,i[f++]=v):(i[f++]=g,i[f++]=b,i[f++]=v,i[f++]=g,i[f++]=v,i[f++]=M)}return{positions:n,normals:a,uvs:o,weights:r,wetTrail:l,indices:i}}function Vt(t,e,s,n,a={}){const{uRepeat:o=1,vScale:r=.45,rootButtress:l=0,rootCount:i=6,rootPhase:f=0,capTop:p=!1,capBottom:m=!1,colBase:g=[.82,.8,.78],colTop:M=[1,1,1]}=a,b=e.length,v=[];let k=0;for(let T=0;T<b;T++){const y=e[T],z=s[T],N=T/Math.max(1,b-1);if(T>0){const S=e[T-1];k+=Math.hypot(y[0]-S[0],y[1]-S[1],y[2]-S[2])*r}let I;T===0?I=ut(e[1][0]-y[0],e[1][1]-y[1],e[1][2]-y[2]):T===b-1?I=ut(y[0]-e[T-1][0],y[1]-e[T-1][1],y[2]-e[T-1][2]):I=ut(e[T+1][0]-e[T-1][0],e[T+1][1]-e[T-1][1],e[T+1][2]-e[T-1][2]);const[_,D]=Qe(I),G=l>0?Math.pow(Math.max(0,1-N/.22),2.1)*l:0,u=t.vCount;v.push(u);const c=h(g[0],M[0],$(0,.25,N)),d=h(g[1],M[1],$(0,.25,N)),w=h(g[2],M[2],$(0,.25,N));for(let S=0;S<=n;S++){const x=S/n,A=x*Math.PI*2,E=Math.cos(A),V=Math.sin(A);let F=1;if(G>.001){const K=.5+.5*Math.cos(A*i+f+Math.sin(A*2)*.6);F=1+G*(.28+.85*Math.pow(K,1.8))}const L=z*F,U=_[0]*E+D[0]*V,C=_[1]*E+D[1]*V,W=_[2]*E+D[2]*V,[O,ot,J]=ut(U,C,W),X=G>.01?h(.68,1,Q((F-1)/(G*.9+.01),0,1)):1;t.addVertex(y[0]+U*L,y[1]+C*L,y[2]+W*L,O,ot,J,x*o,k,c*X,d*X,w*X)}}for(let T=0;T<b-1;T++){const y=v[T],z=v[T+1];for(let N=0;N<n;N++){const I=y+N,_=y+N+1,D=z+N,G=z+N+1;t.addTri(I,_,D),t.addTri(_,G,D)}}if(p&&b>1){const T=e[b-1],y=t.addVertex(T[0],T[1],T[2],0,1,0,.5,k+.1,M[0]*.72,M[1]*.65,M[2]*.55),z=v[b-1];for(let N=0;N<n;N++)t.addTri(z+N,z+N+1,y)}if(m&&b>1){const T=e[0],y=t.addVertex(T[0],T[1],T[2],0,.5,0,.5,0,g[0]*.65,g[1]*.58,g[2]*.48),z=v[0];for(let N=0;N<n;N++)t.addTri(z+N+1,z+N,y)}}function Gt(t,e,s,n,a,o,r,l,i){const f=ut(s[0],s[1],s[2]);let p=ut(n[0],n[1],n[2]);const m=ut(...Xt(p,f));p=ut(...Xt(f,m));const g=2,M=2,b=t.vCount;for(let k=0;k<=M;k++){const T=k/M;for(let y=0;y<=g;y++){const z=y/g,N=(z-.5)*a,I=-(z-.5)*(z-.5)*4*l,_=-T*T*r,D=T*o,G=e[0]+f[0]*D+p[0]*N+m[0]*(I+_),u=e[1]+f[1]*D+p[1]*N+m[1]*(I+_)-T*T*r*.25,c=e[2]+f[2]*D+p[2]*N+m[2]*(I+_),[d,w,S]=ut(m[0]*.72+f[0]*.35+p[0]*(z-.5)*.4,m[1]*.72+.42+f[1]*.2,m[2]*.72+f[2]*.35+p[2]*(z-.5)*.4),x=h(.84,1.08,T);t.addVertex(G,u,c,d,w,S,z,T,i[0]*x,i[1]*x,i[2]*x)}}const v=g+1;for(let k=0;k<M;k++)for(let T=0;T<g;T++){const y=b+k*v+T,z=y+1,N=y+v,I=N+1;t.addTri(y,z,N),t.addTri(z,I,N)}}function to(t,e,s,n=1,a=null){const o=Jt(t.seed),{species:r,x:l,y:i,z:f,height:p,radius:m,leanX:g,leanZ:M,crownDensity:b}=t,v=t.hero,k=n>0?v?12:8:6,T=n>0?v?12:8:6,y=[],z=[],N=r==="oak"?.85:r==="maple"?.72:r==="birch"?.55:.25,I=o()*Math.PI*2,_=o()*Math.PI*2;for(let u=0;u<=k;u++){const c=u/k,d=Math.sin(c*Math.PI*1.15)*N,w=Math.sin(c*Math.PI*2.2)*N*.28,S=l+g*p*c*c+Math.cos(I)*d+Math.cos(_)*w,x=i+p*c,A=f+M*p*c*c+Math.sin(I)*d+Math.sin(_)*w;y.push([S,x,A]);const E=r==="fir"?Math.pow(1-c*.92,.85):r==="oak"?Math.pow(1-c*.78,.95):Math.pow(1-c*.88,.9);z.push(Math.max(.035,m*E))}Vt(e,y,z,T,{uRepeat:r==="birch"?1.5:Math.max(2,Math.round(m*3.5)),vScale:r==="birch"?.55:.36,rootButtress:r==="fir"?.82:r==="oak"?.94:r==="maple"?.42:.26,rootCount:r==="oak"?6:7,rootPhase:o()*Math.PI*2,capTop:!0,colBase:[.68,.7,.65],colTop:[1,1,1]});function D(u){const c=Q(u,0,1)*k,d=Math.min(k-1,Math.floor(c)),w=c-d,S=y[d],x=y[d+1];return[h(S[0],x[0],w),h(S[1],x[1],w),h(S[2],x[2],w),h(z[d],z[d+1],w)]}if(v&&(r==="oak"||r==="fir")){const u=r==="oak"?5:4;for(let c=0;c<u;c++){const d=c/u*Math.PI*2+(o()-.5)*.45,w=m*h(1.65,2.55,o()),S=[],x=[];for(let A=0;A<=5;A++){const E=A/5,V=Math.sin(E*Math.PI*1.5)*.16,F=l+Math.cos(d+V)*(m*.42+w*E),L=f+Math.sin(d+V)*(m*.42+w*E),U=q(F,L),C=Math.sin(E*Math.PI)*m*.14,W=h(i+m*.42,U-.12,Math.pow(E,.55))+C;S.push([F,W,L]),x.push(m*h(.32,.05,E))}Vt(e,S,x,6,{uRepeat:1,vScale:.72,capTop:!0,colBase:[.62,.68,.58]})}}const G=Math.hypot(l,f)<30;if(r==="fir"){const u=Math.round((v?11:8)*b);for(let S=0;S<u;S++){const x=S/Math.max(1,u-1),A=h(.42,.96,x),[E,V,F,L]=D(A),U=p*h(.21,.055,Math.pow(x,.85))*h(.84,1.18,o()),C=x>.82?3:v?4:3,W=S*2.39996+o()*.5;for(let O=0;O<C;O++){const ot=W+O/C*Math.PI*2+(o()-.5)*.35,J=U*h(.75,1.15,o()),X=Math.cos(ot),K=Math.sin(ot),tt=[E+X*L*.5,V,F+K*L*.5],rt=[E+X*J*.52,V-J*h(.14,.22,1-x),F+K*J*.52],st=[E+X*J,V-J*h(.16,.05,x),F+K*J];J>1.2&&(Vt(e,[tt,rt,st],[L*.34,L*.16,.03],5,{uRepeat:1,vScale:.8,capTop:!0,colBase:[.7,.7,.68]}),a&&G&&S<3&&(v||o()<.32)&&a.push({x:rt[0],y:rt[1]+.04,z:rt[2],width:h(.75,1.35,o()),height:h(1.2,2.3,o()),rotY:ot+Math.PI*.5}));const dt=2;for(let xt=0;xt<dt;xt++){const nt=h(.42,.95,xt/Math.max(1,dt-1)),yt=h(tt[0],st[0],nt),St=h(tt[1],st[1],nt)-(1-Math.abs(nt-.5)*2)*.12,gt=h(tt[2],st[2],nt),ht=J*h(.56,.44,nt)*h(.9,1.15,o()),Wt=(xt%2===0?1:-1)*h(.15,.48,o()),et=ot+Wt,Bt=[Math.cos(et),h(-.15,.22,x),Math.sin(et)],Ut=[-Math.sin(et),(o()-.5)*.32,Math.cos(et)],At=h(.74,1.08,x*.6+nt*.4);Gt(s,[yt,St,gt],Bt,Ut,ht*1.12,ht*1.18,ht*.2,ht*.13,[At*.96,At*1.04,At*.92]),xt===dt-1&&v&&Gt(s,[yt,St+.12,gt],[Math.cos(et),h(.08,.36,x),Math.sin(et)],[-Math.sin(et)*.6,.72,Math.cos(et)*.6],ht*.88,ht*.98,ht*.13,ht*.11,[At*.92,At*1,At*.88])}}}const[c,d,w]=D(.97);for(let S=0;S<3;S++){const x=S/3*Math.PI*2;Gt(s,[c,d-.5,w],[Math.cos(x)*.35,.95,Math.sin(x)*.35],[-Math.sin(x),0,Math.cos(x)],2,2.5,.2,.14,[1,1.06,.95])}}else if(r==="oak"||r==="maple"){const u=r==="maple",c=Math.round((v?u?5:7:u?4:5)*b);for(let d=0;d<c;d++){const w=d/Math.max(1,c-1),S=h(u?.42:.48,.92,w),[x,A,E,V]=D(S),F=d*2.39996+o()*.65,L=Math.cos(F),U=Math.sin(F),C=p*h(u?.52:.44,u?.3:.26,w)*h(.85,1.2,o()),W=h(u?.3:.38,.7,w),O=[],ot=[];for(let X=0;X<=4;X++){const K=X/4,tt=Math.sin(K*Math.PI*1.3+d)*C*.14,rt=x+L*C*K-U*tt,st=A+C*K*W+Math.sin(K*Math.PI)*C*.16,dt=E+U*C*K+L*tt;O.push([rt,st,dt]),ot.push(Math.max(.03,V*h(.56,.12,K)))}if(Vt(e,O,ot,v?7:5,{uRepeat:1.5,vScale:.55,capTop:!0}),a&&G&&d<4){const X=O[2];a.push({x:X[0],y:X[1]+.04,z:X[2],width:h(.85,1.55,o()),height:h(1.3,2.5,o()),rotY:F+Math.PI*.5})}const J=v?4:3;for(let X=0;X<J;X++){const K=h(.5,1,X/Math.max(1,J-1)),tt=Math.min(3,Math.floor(K*4)),rt=K*4-tt,st=h(O[tt][0],O[tt+1][0],rt),dt=h(O[tt][1],O[tt+1][1],rt),xt=h(O[tt][2],O[tt+1][2],rt),nt=u?h(1.3,2,o()):h(1.85,2.95,o());for(let yt=0;yt<2;yt++){const St=F+(yt-.5)*1.3+(o()-.5)*.65,gt=h(-.08,.52,o()),ht=[Math.cos(St),gt,Math.sin(St)],Wt=[-Math.sin(St),(o()-.5)*.45,Math.cos(St)],et=h(.76,1.14,w*.45+K*.55),Bt=u?[et*1.1,et*1.14,et*.76]:[et*.96,et*1.05,et*.86];Gt(s,[st+(o()-.5)*.5,dt+(o()-.5)*.35,xt+(o()-.5)*.5],ht,Wt,nt*1.08,nt*1.08,nt*.22,nt*.14,Bt)}}}}else if(r==="birch"){const u=v?10:7;for(let c=0;c<u;c++){const d=c/Math.max(1,u-1),w=h(.34,.95,d),[S,x,A,E]=D(w),V=c*2.39996+o()*.5,F=Math.cos(V),L=Math.sin(V),U=p*h(.32,.14,d)*h(.85,1.2,o()),C=[S,x,A],W=[S+F*U*.55,x+U*.42,A+L*U*.55],O=[S+F*U,x+U*.36,A+L*U];Vt(e,[C,W,O],[E*.42,E*.2,.02],5,{uRepeat:1,vScale:.9,capTop:!0});for(let ot=0;ot<(v?3:2);ot++){const J=h(.45,1,ot/2),X=h(C[0],O[0],J),K=h(C[1],O[1],J),tt=h(C[2],O[2],J),rt=V+(ot-1)*.9+(o()-.5)*.5,st=h(1.75,2.75,o()),dt=h(.85,1.16,d*.5+J*.5);Gt(s,[X,K,tt],[Math.cos(rt),h(.1,.45,o()),Math.sin(rt)],[-Math.sin(rt),(o()-.5)*.4,Math.cos(rt)],st,st*1.08,st*.25,st*.12,[dt*1.06,dt*1.08,dt*.8])}}}}function eo(t,e){const s=Jt(t.seed),n=12,a=[],o=[],r=t.end[0]-t.start[0],l=t.end[1]-t.start[1],i=t.end[2]-t.start[2],f=(s()-.5)*.45,p=Math.hypot(r,i)||1,m=-i/p,g=r/p;for(let M=0;M<=n;M++){const b=M/n,v=Math.sin(b*Math.PI);a.push([t.start[0]+r*b+m*f*v,t.start[1]+l*b+v*.14,t.start[2]+i*b+g*f*v]);const k=$(0,.12,b)*$(1,.88,b),T=1+.08*Math.sin(b*17+t.seed);o.push(h(t.radiusStart,t.radiusEnd,b)*T*h(.68,1,k))}Vt(e,a,o,10,{uRepeat:2,vScale:.48,rootButtress:.22,rootCount:5,rootPhase:s()*6.28,capTop:!0,capBottom:!0,colBase:[.76,.8,.72],colTop:[.74,.78,.7]})}function kt(t,e,s,n){const a=Math.sin(t*127.1+e*311.7+s*74.7+n*.0013)*43758.5453;return a-Math.floor(a)}function ge(t,e,s,n){const a=Math.floor(t),o=Math.floor(e),r=Math.floor(s),l=t-a,i=e-o,f=s-r,p=l*l*(3-2*l),m=i*i*(3-2*i),g=f*f*(3-2*f),M=kt(a,o,r,n),b=kt(a+1,o,r,n),v=kt(a,o+1,r,n),k=kt(a+1,o+1,r,n),T=kt(a,o,r+1,n),y=kt(a+1,o,r+1,n),z=kt(a,o+1,r+1,n),N=kt(a+1,o+1,r+1,n);return h(h(h(M,b,p),h(v,k,p),m),h(h(T,y,p),h(z,N,p),m),g)}function xe(t,e,s=!1){const n=s?7:9,a=s?12:14,{x:o,y:r,z:l,rotY:i,seed:f}=t,p=t.sx??t.rx??1,m=t.sy??t.ry??1,g=t.sz??t.rz??1,M=Math.cos(i),b=Math.sin(i),v=[];for(let y=0;y<=n;y++){const z=y/n,N=z*Math.PI,I=Math.sin(N),_=Math.cos(N),D=[];for(let G=0;G<=a;G++){const u=G/a,c=u*Math.PI*2,d=I*Math.cos(c),w=_,S=I*Math.sin(c),x=ge(d*1.9+4.1,w*2.4+1.7,S*1.9-2.3,f),A=ge(d*4.2-1.3,w*5+3.1,S*4.2+.9,f+77),E=Math.sin(w*9+x*3)*.055;let V=.78+x*.34+A*.12+E;s&&(V=.86+x*.18+A*.06);let F=d*p*V,L=w*m*V,U=S*g*V;s&&L>m*.45&&(L=h(L,m*.56,.72)),L<-m*.42&&(L=-m*.42);const C=o+F*M-U*b,W=r+L,O=l+F*b+U*M;D.push([C,W,O,u*2,z*2])}v.push(D)}const k=e.vCount,T=a+1;for(let y=0;y<=n;y++)for(let z=0;z<=a;z++){const N=v[y][z],I=v[y][(z-1+a)%a],_=v[y][(z+1)%a],D=v[Math.max(0,y-1)][z],G=v[Math.min(n,y+1)][z],u=[_[0]-I[0],_[1]-I[1],_[2]-I[2]],c=[G[0]-D[0],G[1]-D[1],G[2]-D[2]];let[d,w,S]=ut(...Xt(c,u));y===0&&(d=0,w=1,S=0),y===n&&(d=0,w=-1,S=0);const x=t.mossBoost??.9;e.addVertex(N[0],N[1],N[2],d,w,S,N[3],N[4],x,1,1)}for(let y=0;y<n;y++)for(let z=0;z<a;z++){const N=k+y*T+z,I=N+1,_=N+T,D=_+1;y>0&&e.addTri(N,_,I),y<n-1&&e.addTri(I,_,D)}}function oo(t=9){const e=new at,s=2.39996323;for(let n=0;n<t;n++){const a=n<3?0:1,o=n*s,r=Math.cos(o),l=Math.sin(o),i=a===0?.68:.96+n%3*.1,f=i*.5,p=a===0?1.12:.72+n%2*.14,m=a===0?.42:.78,g=5,M=e.vCount;for(let b=0;b<=g;b++){const v=b/g,k=Math.sin(v*Math.PI*.56)*i*Math.cos(p*.45),T=Math.sin(p)*v*i-m*v*v*i*.55+.04,y=Math.sin(p)*i-2*m*v*i*.55,z=Math.cos(v*Math.PI*.56)*Math.PI*.56*i*Math.cos(p*.45),[N,I]=ut(-y,Math.max(.25,z),0);for(let _=0;_<=1;_++){const D=_,G=(D-.5)*f,u=r*k-l*G,c=T-Math.abs(D-.5)*.05,d=l*k+r*G,[w,S,x]=ut(r*N-l*(D-.5)*.25,Math.max(.35,I),l*N+r*(D-.5)*.25),A=h(.7,1.05,v);e.addVertex(u,c,d,w,S,x,D,v,A,A,A)}}for(let b=0;b<g;b++){const v=M+b*2;e.addTri(v,v+1,v+2),e.addTri(v+1,v+3,v+2)}}return e.toArrays()}function we(t=3,e=.78,s=.72,n=.22){const a=new at;for(let o=0;o<t;o++){const r=o/t*Math.PI+o%2*.25,l=Math.cos(r),i=Math.sin(r),f=3,p=a.vCount;for(let m=0;m<=f;m++){const g=m/f,M=g*g*n;for(let b=0;b<=2;b++){const v=b/2,k=(v-.5)*e,T=-(v-.5)*(v-.5)*.14,y=l*k-i*(M+T),z=g*s,N=i*k+l*(M+T),I=h(.72,1.04,g);a.addVertex(y,z,N,-i*.35,.92,l*.35,v,g,I,I,I)}}for(let m=0;m<f;m++)for(let g=0;g<2;g++){const M=p+m*3+g;a.addTri(M,M+1,M+3),a.addTri(M+1,M+4,M+3)}}return a.toArrays()}function so(){const t=new at,e=6,s=2.39996323;for(let n=0;n<e;n++){const a=n*s,o=n<2?.65:.28+n%2*.18,r=[Math.cos(a)*Math.cos(o),Math.sin(o),Math.sin(a)*Math.cos(o)],l=[-Math.sin(a),.15,Math.cos(a)],i=n<2?1.55:1.95,f=n<2?.95:.78;Gt(t,[Math.cos(a)*.15,.15+n%3*.25,Math.sin(a)*.15],r,l,i,i*1.05,.35,.18,[f*.88,f*1,f*.82])}return t.toArrays()}function ao(){const t=new at,e=4;for(let s=0;s<2;s++){const n=s*Math.PI*.52,a=Math.cos(n),o=Math.sin(n),r=t.vCount;for(let l=0;l<=e;l++){const i=l/e,f=Math.sin(i*Math.PI)*.08;for(let p=0;p<=1;p++){const m=p,g=m-.5,M=a*g-o*f,b=-i,v=o*g+a*f;t.addVertex(M,b,v,-o,.25,a,m,1-i,.86,.92,.8)}}for(let l=0;l<e;l++){const i=r+l*2;t.addTri(i,i+1,i+2),t.addTri(i+1,i+3,i+2)}}return t.toArrays()}function Ne(t,e,s,n,a=0){const o=e.length,r=t.vCount;for(let i=0;i<o;i++){const[f,p,m]=e[i],g=e[Math.max(0,i-1)],M=e[Math.min(o-1,i+1)],b=M[0]-g[0],v=M[1]-g[1],[k,T]=ut(v,-b,0);for(let y=0;y<=s;y++){const z=y/s,N=z*Math.PI*2,I=1+a*Math.sin(N*5+p*12)*$(.02,.14,f),_=f*I,D=Math.cos(N),G=Math.sin(N),u=n(i,o,z,N,f,p);t.addVertex(D*_,p,G*_,D*k,T,G*k,z,m,u[0],u[1],u[2])}}const l=s+1;for(let i=0;i<o-1;i++)for(let f=0;f<s;f++){const p=r+i*l+f;t.addTri(p,p+1,p+l),t.addTri(p+1,p+l+1,p+l)}}function no(){const t=new at;return Ne(t,[[.015,0,0],[.014,.04,.2],[.022,.08,.45],[.046,.115,.68],[.07,.132,.85],[.066,.138,.92],[.034,.118,.96],[.004,.108,1]],12,s=>{const n=s/7;return[h(.45,.72,n),h(.24,.34,n),h(.04,.025,n)]},.16),t.toArrays()}function ro(){const t=new at;return Ne(t,[[.024,0,0],[.026,.02,.1],[.015,.06,.25],[.014,.11,.42],[.022,.118,.48],[.013,.132,.54],[.074,.135,.62],[.082,.148,.72],[.072,.175,.82],[.046,.198,.92],[.003,.208,1]],14,(s,n,a,o)=>s<=5?[.58,.54,.44]:s===6?[.38,.34,.26]:Math.sin(o*7+s*2.1)*Math.cos(s*3.7-o*3)>.64&&s>=7&&s<=9?[.74,.7,.58]:[.48,.038,.022],.04),t.toArrays()}function io(){const t=new at,e=10,s=4,n=t.vCount;for(let o=0;o<=s;o++){const r=o/s,l=h(.015,.14,r),i=h(.03,.006,r);for(let f=0;f<=e;f++){const p=f/e,m=(p-.5)*Math.PI*1.15,g=Math.sin(p*Math.PI*5)*.008*r,M=Math.sin(m)*l,b=Math.cos(m)*l,v=i+g,k=.5+.5*Math.sin(r*16),T=h(.16,.58,r*.72+k*.28),y=h(.09,.44,r*.78+k*.22),z=h(.04,.26,r*.82);t.addVertex(M,v,b,Math.sin(m)*.25,.95,Math.cos(m)*.25,p,r,T,y,z)}}const a=e+1;for(let o=0;o<s;o++)for(let r=0;r<e;r++){const l=n+o*a+r;t.addTri(l,l+a,l+1),t.addTri(l+1,l+a,l+a+1)}return t.toArrays()}function co(){const t=new at,e=[0,.5,1],s=[0,1];for(let n=0;n<2;n++)for(let a=0;a<3;a++){const o=e[a],r=s[n],l=(o-.5)*2,i=(r-.5)*2,f=Math.abs(l);t.addVertex(l,0,i,0,1,0,o,1-r,f,1,1)}return t.addTri(0,3,1),t.addTri(1,3,4),t.addTri(1,4,2),t.addTri(2,4,5),t.toArrays()}function lo(){const t=new at,e=[[0,0,.04],[-.005,.004,.015],[.005,.004,.015],[0,-.003,-.045]],s=t.addVertex(...e[0],0,1,0,0,0,.05,.24,.3),n=t.addVertex(...e[1],-1,.5,0,0,0,.04,.2,.26),a=t.addVertex(...e[2],1,.5,0,0,0,.04,.2,.26),o=t.addVertex(...e[3],0,1,0,0,0,.03,.16,.22);t.addTri(s,n,a),t.addTri(n,o,a);const r=[[.012,.046,.005],[.002,.042,-.008]];for(const[l,i,f]of r)for(const p of[-1,1]){const m=t.addVertex(0,.003,l,0,1,0,0,0,.36,.44,.42),g=t.addVertex(p*i,.005,l+f,0,1,0,1,0,.45,.52,.5),M=t.addVertex(p*i*.65,.004,l+f-.008,0,1,0,1,1,.32,.4,.38);p>0?t.addTri(m,M,g):t.addTri(m,g,M)}return t.toArrays()}const jt=`
precision highp float;
precision highp sampler3D;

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

// C++ Path-Traced 3D L1 SH Irradiance Probe Volume (36x14x36)
uniform sampler3D uProbeSH0;
uniform sampler3D uProbeSHX;
uniform sampler3D uProbeSHY;
uniform sampler3D uProbeSHZ;
uniform vec3 uProbeMin;
uniform vec3 uProbeMax;

// C++ Path-Traced 512x512 Terrain HDR Irradiance Lightmap + Bent Normal
uniform sampler2D uTerrainGI;
uniform sampler2D uTerrainBent;

// Real-time High-Res Sun Shadow Map (dappled leaves + trunks)
uniform sampler2D uShadowMap;
uniform mat4 uShadowMatrix;
uniform vec2 uShadowTexelSize;

float saturate(float x) { return clamp(x, 0.0, 1.0); }

float interleavedGradientNoise(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

// Fast 3D hash / value noise for world-space moss, dampness, and micro variation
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
  float horiz = pow(1.0 - up, 3.2);
  vec3 zenith = vec3(0.22, 0.46, 0.92);
  vec3 horizonCol = vec3(1.38, 0.88, 0.46);
  vec3 sky = mix(zenith, horizonCol, horiz);
  float sunCos = max(0.0, dot(dir, uSunDir));
  float mie = pow(sunCos, 6.0) * 1.18 + pow(sunCos, 42.0) * 2.6;
  sky += vec3(1.0, 0.66, 0.28) * mie;
  // Crisp blazing golden sun disc
  float sunDisc = smoothstep(0.9982, 0.9994, sunCos);
  sky += vec3(18.0, 12.0, 5.5) * sunDisc;
  return sky * 0.94;
}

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

// Sample C++ path-traced 512x512 Terrain HDR Irradiance + Directional Bent Normal
vec3 sampleTerrainGI(vec2 worldXZ, vec3 N, out float skyVis, out float softSunHint) {
  vec2 uv = clamp(worldXZ / WORLD_SIZE + 0.5, 0.002, 0.998);
  vec4 giSample = texture(uTerrainGI, uv);
  vec4 bentSample = texture(uTerrainBent, uv);
  skyVis = giSample.a;
  softSunHint = bentSample.a;
  vec3 bentDir = normalize(bentSample.rgb * 2.0 - 1.0 + vec3(0.0, 0.001, 0.0));
  // Subtle directional normal relief driven by C++ dominant indirect bounce vector
  float dirMod = mix(0.76, 1.24, saturate(dot(N, bentDir) * 0.5 + 0.5));
  return max(giSample.rgb, vec3(0.0)) * dirMod * uGIBoost;
}

// 12-tap Vogel-disk PCF sun shadow map with normal-offset bias & golden-angle noise rotation
float sampleSunShadow(vec3 worldPos, vec3 N) {
  float ndl = saturate(dot(N, uSunDir));
  vec3 biasedPos = worldPos + N * mix(0.085, 0.025, ndl) + uSunDir * 0.04;
  vec4 sc = uShadowMatrix * vec4(biasedPos, 1.0);
  vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
  if (proj.x < 0.002 || proj.x > 0.998 || proj.y < 0.002 || proj.y > 0.998 || proj.z > 0.999) {
    // Graceful transition to C++ baked soft sun transmittance outside focus frustum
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

  // Smooth fade near shadow frustum edges into baked sun hint
  vec2 edgeD = min(proj.xy, 1.0 - proj.xy);
  float edgeFade = smoothstep(0.0, 0.06, min(edgeD.x, edgeD.y));
  vec2 uv = clamp(worldPos.xz / WORLD_SIZE + 0.5, 0.002, 0.998);
  float bakedHint = texture(uTerrainBent, uv).a;
  return mix(bakedHint, sm, edgeFade);
}

// Cook-Torrance GGX Direct Sun BRDF
vec3 evalDirectSunPBR(vec3 albedo, vec3 N, vec3 V, float roughness, float f0Val, float shadow) {
  if (uGIMode == 2) return vec3(0.0);
  float NdotL = max(dot(N, uSunDir), 0.0);
  if (NdotL <= 0.0001 || shadow <= 0.0001) return vec3(0.0);

  vec3 H = normalize(uSunDir + V);
  float NdotV = max(dot(N, V), 0.001);
  float NdotH = max(dot(N, H), 0.0);
  float VdotH = max(dot(V, H), 0.0);

  float a = max(roughness * roughness, 0.004);
  float a2 = a * a;
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  float D = a2 / (PI * denom * denom + 1e-6);

  float k = (roughness + 1.0);
  k = (k * k) / 8.0;
  float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));

  vec3 F0 = vec3(f0Val);
  vec3 F = F0 + (1.0 - F0) * pow(1.0 - VdotH, 5.0);

  vec3 spec = (D * G * F) / (4.0 * NdotV * NdotL + 0.001);
  vec3 kD = (vec3(1.0) - F);
  return (kD * albedo / PI + spec) * uSunColor * NdotL * shadow;
}

// Physical Indirect Specular IBL (wet rock, birch satin sheen, glossy waterlines)
vec3 evalIndirectSpec(vec3 N, vec3 V, float roughness, float f0Val, vec3 giIrr, float skyVis) {
  if (uGIMode == 1) return vec3(0.0);
  vec3 R = reflect(-V, N);
  float NdotV = max(dot(N, V), 0.001);
  vec3 F = vec3(f0Val) + (max(vec3(1.0 - roughness), vec3(f0Val)) - vec3(f0Val)) * pow(1.0 - NdotV, 5.0);
  vec3 skyRefl = mix(giIrr * 1.15, evalGoldenSky(normalize(vec3(R.x, max(R.y, 0.04), R.z))), skyVis * (1.0 - roughness * 0.72));
  return skyRefl * F * (1.0 - roughness * 0.82) * 0.55;
}

// Warm handheld forest lantern / trail flashlight (toggle with F)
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
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), mix(48.0, 6.0, roughness)) * (1.0 - roughness) * 0.25;
  vec3 lampCol = vec3(1.0, 0.80, 0.52) * 7.5 * uFlashlight * cone * atten;
  return (albedo / PI + vec3(spec)) * lampCol * ndl;
}

// Height-layered Golden-Hour Forest Aerial Perspective (clean near-field contrast, rich atmospheric depth beyond 22m!)
vec3 applyForestAtmosphere(vec3 color, vec3 worldPos) {
  if (uGIMode == 1) return color; // Pure direct-only comparison with zero atmospheric fill
  vec3 viewVec = worldPos - uCamPos;
  float dist = length(viewVec);
  vec3 V = viewVec / max(dist, 0.001);

  // Keep foreground 0..10m crystal sharp, then build gentle cool-emerald -> golden distance depth
  float effectiveDist = max(dist - 5.5, 0.0);
  float avgY = 0.5 * (uCamPos.y + worldPos.y);
  float heightDensity = exp(-max(avgY - WATER_Y, 0.0) * 0.22);
  float fogAmount = 1.0 - exp(-effectiveDist * (0.0038 + 0.0046 * heightDensity));
  fogAmount = clamp(fogAmount, 0.0, 0.68);

  float sunAlign = max(dot(V, uSunDir), 0.0);
  vec3 coolForestMist = vec3(0.055, 0.115, 0.105);
  vec3 warmSunMist = vec3(0.72, 0.46, 0.21);
  vec3 fogColor = mix(coolForestMist, warmSunMist, pow(sunAlign, 3.0) * 0.72 + 0.12 * smoothstep(0.0, 0.45, V.y));

  vec3 probeTint = sampleProbeGI(mix(uCamPos, worldPos, 0.5), vec3(0.0, 1.0, 0.0));
  fogColor *= mix(0.65, 1.15, clamp(probeTint.g * 1.2, 0.0, 1.0));

  return mix(color, fogColor, fogAmount);
}

// Compute tangent-space normal perturbation from screen-space derivatives (works cleanly on all procedural meshes!)
vec3 perturbNormal(vec3 N, vec3 pos, vec2 uv, vec3 mapN, float scale) {
  vec3 q0 = dFdx(pos);
  vec3 q1 = dFdy(pos);
  vec2 st0 = dFdx(uv);
  vec2 st1 = dFdy(uv);
  vec3 S = normalize(q0 * st1.t - q1 * st0.t + 1e-6);
  vec3 T = normalize(-q0 * st1.s + q1 * st0.s + 1e-6);
  vec3 Nn = normalize(N);
  // Ensure right-handed orthonormal frame
  S = normalize(S - Nn * dot(Nn, S));
  T = cross(Nn, S);
  vec3 nm = vec3((mapN.xy * 2.0 - 1.0) * scale, mapN.z * 2.0 - 1.0);
  return normalize(S * nm.x + T * nm.y + Nn * max(nm.z, 0.15));
}
`,uo=`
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
`,ho=`
${jt}

uniform sampler2D uDuffAlb, uDuffNorm, uDuffOrm;
uniform sampler2D uMossAlb, uMossNorm, uMossOrm;
uniform sampler2D uPebbleAlb, uPebbleNorm, uPebbleOrm;
uniform sampler2D uRockAlb, uRockNorm, uRockOrm;
uniform float uClipWater; // > 0 when rendering planar reflection (clips below WATER_Y)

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

void sampleMat(sampler2D tAlb, sampler2D tNorm, sampler2D tOrm, vec2 uv, float macroMix,
               out vec3 alb, out vec3 nrm, out vec3 orm) {
  vec2 uvB = mat2(0.8, -0.6, 0.6, 0.8) * (uv * 0.43) + vec2(0.37, 0.61);
  alb = mix(texture(tAlb, uv).rgb, texture(tAlb, uvB).rgb, macroMix * 0.32);
  nrm = normalize(mix(texture(tNorm, uv).rgb, texture(tNorm, uvB).rgb, macroMix * 0.25));
  orm = mix(texture(tOrm, uv).rgb, texture(tOrm, uvB).rgb, macroMix * 0.28);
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

  sampleMat(uDuffAlb, uDuffNorm, uDuffOrm, wp * 0.42, macroNoise, duffAlb, duffN, duffO);
  sampleMat(uMossAlb, uMossNorm, uMossOrm, wp * 0.52, macroNoise, mossAlb, mossN, mossO);
  sampleMat(uPebbleAlb, uPebbleNorm, uPebbleOrm, wp * 0.58, macroNoise, pebAlb, pebN, pebO);
  sampleMat(uRockAlb, uRockNorm, uRockOrm, wp * 0.28, macroNoise, rockAlb, rockN, rockO);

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

  float wet = saturate(vWetTrail.x + (1.0 - smoothstep(WATER_Y - 0.05, WATER_Y + 0.36, vWorldPos.y)) * 0.75);
  albedo *= mix(1.0, 0.48, wet * 0.85);
  roughness = mix(roughness, 0.14, wet * 0.88);
  float f0 = mix(0.035, 0.055, wet);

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
  vec3 indirectSpec = evalIndirectSpec(N, V, roughness, f0, giIrr, skyVis) * ao;
  vec3 lantern = evalFlashlight(vWorldPos, albedo, N, V, roughness);

  vec3 color = direct + indirectDiff + indirectSpec + lantern;

  if (vWorldPos.y < WATER_Y) {
    float d = WATER_Y - vWorldPos.y;
    vec3 absorb = exp(-d * vec3(0.62, 0.24, 0.30));
    color *= absorb;
  }

  color = applyForestAtmosphere(color, vWorldPos);
  fragColor = vec4(color, 1.0);
}
`,fo=`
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
`,po=`
${jt}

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

      if (mossMask > 0.01) {
        vec2 mUv = vWorldPos.xz * 0.75 + vWorldPos.y * 0.25;
        vec3 mAlb = texture(uMossAlb, mUv).rgb * mix(0.85, 1.15, mossNoise);
        vec3 mNorm = texture(uMossNorm, mUv).rgb;
        vec3 Nm = perturbNormal(Ngeo, vWorldPos, mUv, mNorm, 0.95);
        albedo = mix(albedo, mAlb, mossMask);
        N = normalize(mix(N, Nm, mossMask * 0.85));
        roughness = mix(roughness, 0.88, mossMask);
      }
    }
  } else {
    // Organic subtle micro-noise for sculpted 3D mushrooms & fauna
    float n = vnoise3(vWorldPos * 28.0);
    albedo *= mix(0.90, 1.10, n);
  }

  // Wet shoreline darkening & satin water gloss
  float wet = saturate(1.0 - smoothstep(WATER_Y - 0.05, WATER_Y + 0.34, vWorldPos.y));
  albedo *= mix(1.0, 0.50, wet * 0.85);
  roughness = mix(roughness, 0.14, wet * 0.85);
  float f0 = mix(0.04, 0.06, wet);

  // Direct Sun + Crisp 12-tap Vogel PCF Shadows
  float shadow = sampleSunShadow(vWorldPos, Ngeo);
  vec3 direct = evalDirectSunPBR(albedo, N, V, roughness, f0, shadow);

  // Backlit subsurface warmth for mushrooms (chanterelles, amanitas, bracket fungi)
  if (uSssStrength > 0.01 && uGIMode != 2) {
    float wrapNdl = saturate((dot(N, uSunDir) + 0.55) / 1.55);
    float backGlow = pow(saturate(dot(-V, uSunDir + N * 0.3)), 2.5);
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
  fragColor = vec4(color, 1.0);
}
`,mo=`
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
`,vo=`
${jt}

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
`,go=`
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
`,xo=`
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
`,wo=`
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
`,Mo=`
${jt}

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
  vec2 reflUv = vec2(1.0 - ndc.x, 1.0 - ndc.y) + N.xz * 0.085;
  reflUv = clamp(reflUv, 0.004, 0.996);
  vec3 planarRefl = texture(uPlanarRefl, reflUv).rgb;

  // Smooth physical Schlick Fresnel using calm macro normal so grazing pool reflections are pure liquid glass!
  vec3 Nfresnel = normalize(mix(vec3(0.0, 1.0, 0.0), N, 0.35));
  float NdotV = max(dot(Nfresnel, V), 0.001);
  float fresnel = 0.025 + 0.975 * pow(1.0 - NdotV, 4.4);
  fresnel = clamp(fresnel * 1.15, 0.06, 0.94);

  // Rich deep translucent emerald-jade forest pool tint
  vec3 giTint = sampleProbeGI(vWorldPos + vec3(0.0, 0.25, 0.0), vec3(0.0, 1.0, 0.0));
  vec3 deepWaterCol = vec3(0.006, 0.036, 0.028) * (0.45 + giTint * 1.15);

  // Sparkling diamond golden sun glints on capillary ripples
  float shadow = sampleSunShadow(vWorldPos, vec3(0.0, 1.0, 0.0));
  vec3 H = normalize(uSunDir + V);
  float specTight = pow(max(dot(N, H), 0.0), 640.0) * 6.5;
  float specBroad = pow(max(dot(N, H), 0.0), 80.0) * 0.14;
  vec3 sunGlint = uSunColor * (specTight + specBroad) * shadow * (uGIMode == 2 ? 0.0 : 1.0);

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
  float opacity = depthAlpha * clamp(mix(0.28, 0.94, fresnel) + smoothstep(0.22, 1.15, vDepth) * 0.32 + foam * 0.55, 0.0, 0.96);

  fragColor = vec4(surfCol, opacity);
}
`,bo=`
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
`,yo=`
${jt}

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
`,So=`
out vec3 vDir;
void main() {
  vDir = position;
  vec4 clip = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
  gl_Position = clip.xyww;
}
`,To=`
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
`,Co=`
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
`,Po=`
precision highp float;
uniform sampler2D tInput;
uniform vec2 uDirection; // (1/w, 0) or (0, 1/h)
uniform float uThreshold;

in vec2 vUv;
out vec4 fragColor;

vec3 thresh(vec3 c) {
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
`,Ao=`
precision highp float;

uniform sampler2D tScene;
uniform sampler2D tVolumetric;
uniform sampler2D tBloom;
uniform float uExposure;
uniform float uTime;
uniform float uBodyCamLens; // 0..1 subtle organic optical lens character (vignette, grain, whisper CA)

in vec2 vUv;
out vec4 fragColor;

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

  vec2 caOff = centered * r2 * 0.0045 * uBodyCamLens;
  vec3 hdr;
  hdr.r = texture(tScene, vUv + caOff).r;
  hdr.g = texture(tScene, vUv).g;
  hdr.b = texture(tScene, vUv - caOff).b;

  vec3 vol = texture(tVolumetric, vUv).rgb;
  vec3 bloom = texture(tBloom, vUv).rgb;
  hdr += vol + bloom * 0.22;

  vec3 ldr = agxTonemap(hdr * uExposure);

  float vig = 1.0 - smoothstep(0.18, 0.80, r2) * (0.26 + 0.14 * uBodyCamLens);
  ldr *= vig;

  float grain = (filmHash(gl_FragCoord.xy + fract(uTime * 11.7) * 512.0) - 0.5) * 0.020 * uBodyCamLens;
  ldr = clamp(ldr + grain, 0.0, 1.0);

  vec3 srgb = pow(ldr, vec3(1.0 / 2.2));
  fragColor = vec4(srgb, 1.0);
}
`;function lt(t){const e=new Zt;return e.setAttribute("position",new Pt(t.positions,3)),e.setAttribute("normal",new Pt(t.normals,3)),e.setAttribute("uv",new Pt(t.uvs,2)),t.colors&&e.setAttribute("color",new Pt(t.colors,3)),t.weights&&e.setAttribute("aWeights",new Pt(t.weights,4)),t.wetTrail&&e.setAttribute("aWetTrail",new Pt(t.wetTrail,2)),e.setIndex(new Pt(t.indices,1)),e.computeBoundingSphere(),e}function Qt(t,e,{srgb:s=!1,repeat:n=!0,aniso:a=8}={}){return new Promise((o,r)=>{t.load(e,l=>{l.colorSpace=s?Ue:He,l.wrapS=n?fe:Ct,l.wrapT=n?fe:Ct,l.anisotropy=a,l.needsUpdate=!0,o(l)},void 0,l=>r(new Error(`Failed to load texture ${e}: ${l?.message||l}`)))})}async function ko(t,e){const s=new Ve,n=Math.min(t,8),a=["duff","moss","bark_fir","bark_oak","bark_birch","rock","pebbles"],o=["card_fern","card_broadleaf","card_conifer","card_birch","card_wildflowers","card_grass","card_hanging_moss","card_butterfly"],r=[],l={};let i=0;const f=a.length*3+o.length,p=(m,g)=>g.then(M=>{l[m]=M,i++,e("Loading forest materials & botanical textures",.35+i/f*.45)});for(const m of a)r.push(p(`${m}_albedo`,Qt(s,`./media/textures/${m}_albedo.webp`,{srgb:!0,repeat:!0,aniso:n}))),r.push(p(`${m}_normal`,Qt(s,`./media/textures/${m}_normal.webp`,{srgb:!1,repeat:!0,aniso:n}))),r.push(p(`${m}_orm`,Qt(s,`./media/textures/${m}_orm.webp`,{srgb:!1,repeat:!0,aniso:n})));for(const m of o)r.push(p(m,Qt(s,`./media/textures/${m}.webp`,{srgb:!0,repeat:!1,aniso:n})));return await Promise.all(r),l}function zo(){const a=[],o=[],r=[],l=[];for(let p=0;p<=160;p++){const m=p/160,g=-18.5+(36- -18.5)*m,M=bt(g),b=bt(g+.5),v=_t(g)+3.2,k=ke(M,g),T=Math.hypot(b-M,.5)||1,y=.25+(1-k)*.75,z=(b-M)/T*y,N=.5/T*y;for(let I=0;I<=76;I++){const _=I/76*2-1,D=M+_*v,G=q(D,g),u=Math.max(0,Z-G);a.push(D,Z,g),o.push(u),r.push(z,N)}}const i=77;for(let p=0;p<160;p++)for(let m=0;m<76;m++){const g=p*i+m,M=g+1,b=g+i,v=b+1;(o[g]>.001||o[M]>.001||o[b]>.001||o[v]>.001)&&l.push(g,b,M,M,b,v)}const f=new Zt;return f.setAttribute("position",new Ft(a,3)),f.setAttribute("aDepth",new Ft(o,1)),f.setAttribute("aFlow",new Ft(r,2)),f.setIndex(l),f.computeBoundingSphere(),f}function No(){const s=[],n=[],a=[],o=[];for(let i=0;i<=18;i++){const f=i/18,p=-19+f*2.55,m=Z+2.35*Math.pow(1-f,1.35)-.05,g=1.65+f*1.15;for(let M=0;M<=12;M++){const b=M/12,v=-13.1+(b-.5)*g,k=Math.sin(b*Math.PI*3+f*5)*.08;s.push(v,m+k*.5,p+k*.4),n.push(0,.55,.84),a.push(b,f)}}const r=13;for(let i=0;i<18;i++)for(let f=0;f<12;f++){const p=i*r+f;o.push(p,p+r,p+1,p+1,p+r,p+r+1)}const l=new Zt;return l.setAttribute("position",new Ft(s,3)),l.setAttribute("normal",new Ft(n,3)),l.setAttribute("uv",new Ft(a,2)),l.setIndex(o),l}function Do(t){const s=new Float32Array(2700),n=new Float32Array(900*3);for(let l=0;l<900;l++){const i=Math.random()*Math.PI*2,f=Math.sqrt(Math.random())*34,p=Math.cos(i)*f,m=Math.sin(i)*f,g=Math.max(q(p,m),Z)+.35+Math.random()*8.5;s[l*3]=p,s[l*3+1]=g,s[l*3+2]=m,n[l*3]=Math.random()*6.283,n[l*3+1]=.6+Math.random()*1.4,n[l*3+2]=.5+Math.random()*1.2}const a=new Zt;a.setAttribute("position",new Pt(s,3)),a.setAttribute("aSeed",new Pt(n,3));const o=new ft({glslVersion:pt,transparent:!0,depthWrite:!1,blending:Ge,uniforms:{uTime:t.uTime,uSunColor:t.uSunColor,uShadowMap:t.uShadowMap,uShadowMatrix:t.uShadowMatrix},vertexShader:`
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
    `}),r=new Be(a,o);return r.frustumCulled=!1,r}async function Ro(t,e,s=()=>{}){const n=t.capabilities.getMaxAnisotropy(),a=await ko(n,s);s("Growing primeval canopy, flora & fauna",.85);const o=Ke(),r=new le(new Uint8Array([255,255,255,255]),1,1);r.needsUpdate=!0;const l={uSunDir:{value:new ct(Nt[0],Nt[1],Nt[2]).normalize()},uSunColor:{value:new ct(14.5,9,3.6)},uTime:{value:0},uGIMode:{value:0},uGIBoost:{value:.72},uFlashlight:{value:0},uCamPos:{value:new ct},uCamDir:{value:new ct(0,0,-1)},uProbeSH0:{value:e.probeSH0},uProbeSHX:{value:e.probeSHX},uProbeSHY:{value:e.probeSHY},uProbeSHZ:{value:e.probeSHZ},uProbeMin:{value:e.probeMin},uProbeMax:{value:e.probeMax},uTerrainGI:{value:e.terrainGITex},uTerrainBent:{value:e.terrainBentTex},uShadowMap:{value:r},uShadowMatrix:{value:new Yt},uShadowTexelSize:{value:new be(1/2048,1/2048)},uPlanarRefl:{value:r},uClipWater:{value:0}},i=new ye,f=[],p=new ft({glslVersion:pt,side:Lt,vertexShader:`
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
    `});function m(P){return new ft({glslVersion:pt,vertexColors:P.vertexColors??!0,uniforms:{...l,uAlbedoMap:{value:P.albedo||r},uNormalMap:{value:P.normal||r},uOrmMap:{value:P.orm||r},uMossAlb:{value:a.moss_albedo},uMossNorm:{value:a.moss_normal},uUseTex:{value:P.albedo?1:0},uMossStrength:{value:P.mossStrength??.5},uNormalScale:{value:P.normalScale??1},uRoughnessBase:{value:P.roughnessBase??.65},uSssStrength:{value:P.sssStrength??0}},vertexShader:fo,fragmentShader:po})}function g(P){const B=new ft({glslVersion:pt,side:Lt,vertexColors:P.vertexColors??!0,uniforms:{...l,uMap:{value:P.map},uAlphaCutoff:{value:P.alphaCutoff??.36},uTranslucency:{value:P.translucency??.65},uSssTint:{value:new ct(...P.sssTint||[1.1,1.45,.45])},uRoughness:{value:P.roughness??.52},uWindAmp:{value:P.windAmp??.08},uWindFreq:{value:P.windFreq??1.25},uHanging:{value:P.hanging?1:0},uButterfly:{value:P.butterfly?1:0}},vertexShader:mo,fragmentShader:vo}),R=new ft({glslVersion:pt,side:Lt,uniforms:{uTime:l.uTime,uMap:{value:P.map},uAlphaCutoff:{value:P.alphaCutoff??.36},uWindAmp:{value:P.windAmp??.08},uWindFreq:{value:P.windFreq??1.25},uHanging:{value:P.hanging?1:0}},vertexShader:go,fragmentShader:xo});return{mat:B,depthMat:R}}const M=new Tt(new _e(2,2,2),new ft({glslVersion:pt,side:Fe,depthWrite:!1,depthTest:!0,uniforms:{uSunDir:l.uSunDir},vertexShader:So,fragmentShader:To}));M.frustumCulled=!1,M.renderOrder=-10,i.add(M);const b=lt(Je(216)),v=new ft({glslVersion:pt,uniforms:{...l,uDuffAlb:{value:a.duff_albedo},uDuffNorm:{value:a.duff_normal},uDuffOrm:{value:a.duff_orm},uMossAlb:{value:a.moss_albedo},uMossNorm:{value:a.moss_normal},uMossOrm:{value:a.moss_orm},uPebbleAlb:{value:a.pebbles_albedo},uPebbleNorm:{value:a.pebbles_normal},uPebbleOrm:{value:a.pebbles_orm},uRockAlb:{value:a.rock_albedo},uRockNorm:{value:a.rock_normal},uRockOrm:{value:a.rock_orm}},vertexShader:uo,fragmentShader:ho}),k=new Tt(b,v);i.add(k),f.push({mesh:k,depthMat:p});const T={fir:new at,oak:new at,birch:new at,maple:new at},y={fir:new at,oak:new at,birch:new at,maple:new at},z=[];for(const P of o.trees)to(P,T[P.species],y[P.species],1,z);const N={fir:{albedo:a.bark_fir_albedo,normal:a.bark_fir_normal,orm:a.bark_fir_orm,mossStrength:.45,normalScale:1.15},oak:{albedo:a.bark_oak_albedo,normal:a.bark_oak_normal,orm:a.bark_oak_orm,mossStrength:.78,normalScale:1.1},birch:{albedo:a.bark_birch_albedo,normal:a.bark_birch_normal,orm:a.bark_birch_orm,mossStrength:.14,normalScale:.78},maple:{albedo:a.bark_oak_albedo,normal:a.bark_oak_normal,orm:a.bark_oak_orm,mossStrength:.65,normalScale:.95}},I={fir:{map:a.card_conifer,alphaCutoff:.34,translucency:.55,windAmp:.08,windFreq:1,sssTint:[.95,1.38,.42]},oak:{map:a.card_broadleaf,alphaCutoff:.36,translucency:.78,windAmp:.11,windFreq:1.2,sssTint:[1.18,1.52,.38]},birch:{map:a.card_birch,alphaCutoff:.34,translucency:.88,windAmp:.14,windFreq:1.55,sssTint:[1.35,1.55,.42]},maple:{map:a.card_broadleaf,alphaCutoff:.36,translucency:.92,windAmp:.12,windFreq:1.35,sssTint:[1.32,1.62,.34]}};for(const P of["fir","oak","birch","maple"]){const B=new Tt(lt(T[P].toArrays()),m(N[P]));i.add(B),f.push({mesh:B,depthMat:p});const{mat:R,depthMat:H}=g(I[P]),j=new Tt(lt(y[P].toArrays()),R);i.add(j),f.push({mesh:j,depthMat:H})}const _=new at;for(const P of o.logs)eo(P,_);const D=new Tt(lt(_.toArrays()),m({albedo:a.bark_oak_albedo,normal:a.bark_oak_normal,orm:a.bark_oak_orm,mossStrength:.95,normalScale:1.15}));i.add(D),f.push({mesh:D,depthMat:p});const G=new at;for(const P of o.boulders)xe(P,G,!1);for(const P of o.steppingStones)xe(P,G,!0);const u=new Tt(lt(G.toArrays()),m({albedo:a.rock_albedo,normal:a.rock_normal,orm:a.rock_orm,mossStrength:.88,normalScale:1.12}));i.add(u),f.push({mesh:u,depthMat:p});const c=new We,d=new Le,w=lt(oo(9)),{mat:S,depthMat:x}=g({map:a.card_fern,alphaCutoff:.34,translucency:.88,windAmp:.055,windFreq:1.45,sssTint:[1.1,1.55,.34],roughness:.48}),A=new Mt(w,S,o.ferns.length);o.ferns.forEach((P,B)=>{c.position.set(P.x,P.y,P.z),c.rotation.set(0,P.rotY,0),c.scale.setScalar(P.scale),c.updateMatrix(),A.setMatrixAt(B,c.matrix),d.setRGB(.86*P.tint,.98*P.tint,.8*P.tint),A.setColorAt(B,d)}),A.instanceMatrix.needsUpdate=!0,A.instanceColor.needsUpdate=!0,i.add(A),f.push({mesh:A,depthMat:x});const E=lt(we(3,.82,.78,.16)),{mat:V}=g({map:a.card_wildflowers,alphaCutoff:.36,translucency:.38,windAmp:.045,windFreq:1.8,sssTint:[.95,.95,.9],roughness:.62}),F=new Mt(E,V,o.wildflowers.length);o.wildflowers.forEach((P,B)=>{c.position.set(P.x,P.y,P.z),c.rotation.set(0,P.rotY,0),c.scale.setScalar(P.scale),c.updateMatrix(),F.setMatrixAt(B,c.matrix),d.setRGB(P.tint,P.tint,P.tint),F.setColorAt(B,d)}),F.instanceMatrix.needsUpdate=!0,F.instanceColor.needsUpdate=!0,i.add(F);const L=lt(we(3,.92,.82,.24)),{mat:U}=g({map:a.card_grass,alphaCutoff:.34,translucency:.76,windAmp:.068,windFreq:1.7,sssTint:[1.15,1.42,.38],roughness:.58}),C=new Mt(L,U,o.grasses.length);o.grasses.forEach((P,B)=>{c.position.set(P.x,P.y,P.z),c.rotation.set(0,P.rotY,0),c.scale.setScalar(P.scale),c.updateMatrix(),C.setMatrixAt(B,c.matrix),d.setRGB(.9*P.tint,.98*P.tint,.82*P.tint),C.setColorAt(B,d)}),C.instanceMatrix.needsUpdate=!0,C.instanceColor.needsUpdate=!0,i.add(C);const W=lt(so()),O=o.shrubs.filter(P=>P.kind==="broadleaf"),ot=o.shrubs.filter(P=>P.kind==="conifer");for(const[P,B]of[[O,a.card_broadleaf],[ot,a.card_conifer]]){if(!P.length)continue;const{mat:R,depthMat:H}=g({map:B,alphaCutoff:.34,translucency:.65,windAmp:.06,windFreq:1.15,sssTint:[1.05,1.42,.38],roughness:.58}),j=new Mt(W,R,P.length);P.forEach((it,wt)=>{c.position.set(it.x,it.y,it.z),c.rotation.set(0,it.rotY,0),c.scale.setScalar(it.scale),c.updateMatrix(),j.setMatrixAt(wt,c.matrix),d.setRGB(.84*it.tint,.96*it.tint,.78*it.tint),j.setColorAt(wt,d)}),j.instanceMatrix.needsUpdate=!0,j.instanceColor.needsUpdate=!0,i.add(j),f.push({mesh:j,depthMat:H})}if(z.length>0){const P=lt(ao()),{mat:B}=g({map:a.card_hanging_moss,alphaCutoff:.3,translucency:.85,windAmp:.12,windFreq:1.05,hanging:!0,sssTint:[1.15,1.4,.65],roughness:.78}),R=new Mt(P,B,z.length);z.forEach((H,j)=>{c.position.set(H.x,H.y,H.z),c.rotation.set(0,H.rotY,0),c.scale.set(H.width,H.height,H.width),c.updateMatrix(),R.setMatrixAt(j,c.matrix),d.setRGB(.88,.94,.78),R.setColorAt(j,d)}),R.instanceMatrix.needsUpdate=!0,R.instanceColor.needsUpdate=!0,i.add(R)}const J={chanterelle:[],amanita:[],bracket:[]};for(const P of o.mushrooms)J[P.kind].push(P);const X={chanterelle:lt(no()),amanita:lt(ro()),bracket:lt(io())},K=m({albedo:null,mossStrength:0,roughnessBase:.52,sssStrength:.22});for(const P of["chanterelle","amanita","bracket"]){const B=J[P];if(!B.length)continue;const R=new Mt(X[P],K,B.length);B.forEach((H,j)=>{c.position.set(H.x,H.y,H.z),c.rotation.set(H.tiltX,H.rotY,H.tiltZ),c.scale.setScalar(H.scale),c.updateMatrix(),R.setMatrixAt(j,c.matrix),d.setRGB(1,1,1),R.setColorAt(j,d)}),R.instanceMatrix.needsUpdate=!0,R.instanceColor.needsUpdate=!0,i.add(R)}const tt=lt(co()),{mat:rt}=g({map:a.card_butterfly,alphaCutoff:.32,translucency:.62,windAmp:0,butterfly:!0,sssTint:[1.25,1.12,.75],roughness:.45}),st=new Mt(tt,rt,o.butterflies.length);o.butterflies.forEach((P,B)=>{P.hueShift>.62?d.setRGB(.45,.85,1.35):d.setRGB(1.1,1,.9),st.setColorAt(B,d)}),st.instanceColor.needsUpdate=!0,st.frustumCulled=!1,i.add(st);const dt=lt(lo()),xt=m({albedo:null,mossStrength:0,roughnessBase:.28,sssStrength:.25,vertexColors:!0});xt.side=Lt;const nt=new Mt(dt,xt,o.dragonflies.length);o.dragonflies.forEach((P,B)=>{d.setRGB(1,1,1),nt.setColorAt(B,d)}),nt.instanceColor.needsUpdate=!0,nt.frustumCulled=!1,i.add(nt);const yt=new Ee(.11,8,6);yt.scale(.3,.4,1.85);const St=m({albedo:null,mossStrength:0,roughnessBase:.35,sssStrength:.12,vertexColors:!1}),gt=new Mt(yt,St,o.trout.length);o.trout.forEach((P,B)=>{d.setRGB(.16,.2,.14),gt.setColorAt(B,d)}),gt.instanceColor.needsUpdate=!0,gt.frustumCulled=!1,i.add(gt);const ht=new Zt;ht.setAttribute("position",new Ft([0,0,.35,-.75,.06,-.1,0,0,-.25,0,0,.35,0,0,-.25,.75,.06,-.1],3)),ht.computeVertexNormals();const Wt=m({albedo:null,mossStrength:0,roughnessBase:.7,vertexColors:!1});Wt.side=Lt;const et=new Mt(ht,Wt,o.birds.length);o.birds.forEach((P,B)=>{d.setRGB(.12,.11,.1),et.setColorAt(B,d)}),et.instanceColor.needsUpdate=!0,et.frustumCulled=!1,i.add(et);const Bt=new ft({glslVersion:pt,transparent:!0,depthWrite:!1,uniforms:{...l},vertexShader:wo,fragmentShader:Mo}),Ut=new Tt(zo(),Bt);Ut.renderOrder=2,i.add(Ut);const At=new ft({glslVersion:pt,transparent:!0,depthWrite:!1,side:Lt,uniforms:{...l},vertexShader:bo,fragmentShader:yo}),oe=new Tt(No(),At);oe.renderOrder=3,i.add(oe);const se=Do(l);se.renderOrder=4,i.add(se);function De(P){for(let B=0;B<o.butterflies.length;B++){const R=o.butterflies[B],H=P*R.speed+R.phase,j=R.cx+Math.cos(H)*R.rx,it=R.cz+Math.sin(H*2)*R.rz*.55,wt=R.cy+Math.sin(H*3.1+R.phase)*.35,Dt=-Math.sin(H)*R.rx*R.speed,Ht=Math.cos(H*2)*R.rz*1.1*R.speed;c.position.set(j,wt,it),c.rotation.set(.18*Math.sin(P*2.5+R.phase),Math.atan2(Dt,Ht),.25*Math.cos(H)),c.scale.setScalar(R.scale),c.updateMatrix(),st.setMatrixAt(B,c.matrix)}st.instanceMatrix.needsUpdate=!0;for(let B=0;B<o.dragonflies.length;B++){const R=o.dragonflies[B],H=P*R.speed+R.phase,j=H+.35*Math.sin(H*2),it=R.cx+Math.cos(j)*R.rx,wt=R.cz+Math.sin(j*.7)*R.rz,Dt=R.cy+Math.sin(P*4.2+R.phase)*.08,Ht=-Math.sin(j)*R.rx,Re=Math.cos(j*.7)*R.rz*.7;c.position.set(it,Dt,wt),c.rotation.set(0,Math.atan2(Ht,Re),0),c.scale.setScalar(1.35),c.updateMatrix(),nt.setMatrixAt(B,c.matrix)}nt.instanceMatrix.needsUpdate=!0;for(let B=0;B<o.trout.length;B++){const R=o.trout[B],H=P*R.speed+R.phase,j=R.cx+Math.cos(H)*R.rx,it=R.cz+Math.sin(H)*R.rz,wt=-Math.sin(H)*R.rx*R.speed,Dt=Math.cos(H)*R.rz*R.speed;c.position.set(j,R.cy+Math.sin(P*1.1+R.phase)*.04,it),c.rotation.set(0,Math.atan2(wt,Dt)+Math.sin(P*7.5+R.phase)*.09,0),c.scale.setScalar(R.scale),c.updateMatrix(),gt.setMatrixAt(B,c.matrix)}gt.instanceMatrix.needsUpdate=!0;for(let B=0;B<o.birds.length;B++){const R=o.birds[B],H=P*R.speed+R.phase,j=R.cx+Math.cos(H)*R.rx,it=R.cz+Math.sin(H)*R.rz,wt=R.cy+Math.sin(H*2)*1.4,Dt=-Math.sin(H)*R.rx*R.speed,Ht=Math.cos(H)*R.rz*R.speed;c.position.set(j,wt,it),c.rotation.set(.1*Math.cos(P*5+R.phase),Math.atan2(Dt,Ht),R.speed>0?-.25:.25),c.scale.setScalar(R.scale),c.updateMatrix(),et.setMatrixAt(B,c.matrix)}et.instanceMatrix.needsUpdate=!0}return{scene:i,layout:o,shared:l,dummyTex:r,shadowCasters:f,waterMesh:Ut,cascadeMesh:oe,pollenPts:se,updateFauna:De}}function Io(t){try{const e=t.getExtension("WEBGL_debug_renderer_info"),s=e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),n=String(s||"").toLowerCase();return n.includes("swiftshader")||n.includes("llvmpipe")||n.includes("softpipe")||n.includes("microsoft basic render")}catch{return!1}}const ce={compat:{dpr:1,shadowSize:1024,reflW:384,reflH:216,volScale:.35,volSteps:14,reflEveryN:2,bloomScale:.25},medium:{dpr:1.25,shadowSize:2048,reflW:640,reflH:360,volScale:.5,volSteps:22,reflEveryN:1,bloomScale:.35},high:{dpr:1.5,shadowSize:3072,reflW:854,reflH:480,volScale:.5,volSteps:30,reflEveryN:1,bloomScale:.5},ultra:{dpr:2,shadowSize:4096,reflW:1024,reflH:576,volScale:.65,volSteps:38,reflEveryN:1,bloomScale:.5}};class _o{constructor(e,s=()=>{}){this.canvas=e;const n=typeof window<"u"&&window.location.search.includes("capture=1");this.renderer=new Ye({canvas:e,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:n,stencil:!1,depth:!0}),this.renderer.autoClear=!1,this.renderer.outputColorSpace=Oe,this.renderer.toneMapping=qe;const a=this.renderer.getContext();this.isSoftware=Io(a),this.qualityName=this.isSoftware?"compat":"high",this.preset=ce[this.qualityName],this.width=window.innerWidth,this.height=window.innerHeight,this.frameCount=0,this.exposureBase=.96,this.currentExposure=.96,this.volumetricIntensity=.48,this.bodyCamLens=.65,this.sunCam=new pe(-26,26,26,-26,1,125),this.sunDir=new ct(Nt[0],Nt[1],Nt[2]).normalize(),this.sunShadowMatrix=new Yt,this.lastShadowPos=new ct(999,999,999),this.reflCam=new Se,this.postCam=new pe(-1,1,1,-1,0,1);const o=new Xe(2,2);this.volMat=new ft({glslVersion:pt,depthTest:!1,depthWrite:!1,uniforms:{tDepth:{value:null},uShadowMap:{value:null},uInvProj:{value:new Yt},uInvView:{value:new Yt},uShadowMatrix:{value:new Yt},uCamPos:{value:new ct},uSunDir:{value:this.sunDir},uSunColor:{value:new ct(14.5,9,3.6)},uTime:{value:0},uSteps:{value:this.preset.volSteps},uIntensity:{value:this.volumetricIntensity}},vertexShader:ie,fragmentShader:Co}),this.blurMat=new ft({glslVersion:pt,depthTest:!1,depthWrite:!1,uniforms:{tInput:{value:null},uDirection:{value:new be(1/512,0)},uThreshold:{value:0}},vertexShader:ie,fragmentShader:Po}),this.compMat=new ft({glslVersion:pt,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:null},tVolumetric:{value:null},tBloom:{value:null},uExposure:{value:this.currentExposure},uTime:{value:0},uBodyCamLens:{value:this.bodyCamLens}},vertexShader:ie,fragmentShader:Ao}),this.postMesh=new Tt(o,this.compMat),this.postScene=new ye,this.postScene.add(this.postMesh),this._initTargets(),e.addEventListener("webglcontextlost",r=>{r.preventDefault(),s()})}setQuality(e){e==="auto"&&(e=this.isSoftware?"compat":"high"),ce[e]&&(this.qualityName=e,this.preset=ce[e],this.volMat.uniforms.uSteps.value=this.preset.volSteps,this._disposeTargets(),this._initTargets(),this.lastShadowPos.set(999,999,999))}_disposeTargets(){this.shadowRT?.dispose(),this.planarReflRT?.dispose(),this.hdrRT?.dispose(),this.volRT?.dispose(),this.volBlurRT?.dispose(),this.bloomRT1?.dispose(),this.bloomRT2?.dispose()}_initTargets(){const e=this.preset,s=Math.min(window.devicePixelRatio||1,e.dpr);this.renderer.setPixelRatio(s),this.renderer.setSize(this.width,this.height,!1);const n=Math.max(1,Math.floor(this.width*s)),a=Math.max(1,Math.floor(this.height*s)),o=new me(e.shadowSize,e.shadowSize);o.type=ve,o.minFilter=Et,o.magFilter=Et,this.shadowRT=new Rt(e.shadowSize,e.shadowSize,{minFilter:Et,magFilter:Et,format:It,type:Me,depthTexture:o}),this.planarReflRT=new Rt(e.reflW,e.reflH,{minFilter:vt,magFilter:vt,format:It,type:Ot,depthBuffer:!0});const r=new me(n,a);r.type=ve,r.minFilter=Et,r.magFilter=Et,this.hdrRT=new Rt(n,a,{minFilter:vt,magFilter:vt,format:It,type:Ot,depthTexture:r});const l=Math.max(64,Math.floor(n*e.volScale)),i=Math.max(36,Math.floor(a*e.volScale)),f={minFilter:vt,magFilter:vt,format:It,type:Ot,depthBuffer:!1};this.volRT=new Rt(l,i,f),this.volBlurRT=new Rt(l,i,f);const p=Math.max(64,Math.floor(n*e.bloomScale)),m=Math.max(36,Math.floor(a*e.bloomScale));this.bloomRT1=new Rt(p,m,f),this.bloomRT2=new Rt(p,m,f)}resize(e,s){this.width=Math.max(1,e),this.height=Math.max(1,s),this._disposeTargets(),this._initTargets()}_updateSunShadowMap(e,s){const n=new ct;s.getWorldDirection(n);const a=s.position.clone().addScaledVector(n,11);a.y=Math.max(a.y,1);const o=a.distanceTo(this.lastShadowPos)>.35;if(this.isSoftware&&!o&&this.frameCount>2&&this.frameCount%4!==0)return;this.lastShadowPos.copy(a);const r=28;this.sunCam.left=-r,this.sunCam.right=r,this.sunCam.top=r,this.sunCam.bottom=-r,this.sunCam.near=1,this.sunCam.far=128,this.sunCam.updateProjectionMatrix(),this.sunCam.position.copy(a).addScaledVector(this.sunDir,56),this.sunCam.lookAt(a),this.sunCam.updateMatrixWorld(!0);const l=this.preset.shadowSize,i=r*2/l,f=a.clone().applyMatrix4(this.sunCam.matrixWorldInverse);f.x=Math.round(f.x/i)*i,f.y=Math.round(f.y/i)*i;const p=f.applyMatrix4(this.sunCam.matrixWorld);this.sunCam.position.copy(p).addScaledVector(this.sunDir,56),this.sunCam.lookAt(p),this.sunCam.updateMatrixWorld(!0),this.sunShadowMatrix.multiplyMatrices(this.sunCam.projectionMatrix,this.sunCam.matrixWorldInverse),e.shared.uShadowMatrix.value.copy(this.sunShadowMatrix),e.shared.uShadowTexelSize.value.set(1/l,1/l);const m=this.renderer,g=new Set,M=[];for(const v of e.shadowCasters)g.add(v.mesh),M.push(v.mesh.material),v.mesh.material=v.depthMat;const b=[];for(const v of e.scene.children)!g.has(v)&&v.visible&&(v.visible=!1,b.push(v));e.shared.uShadowMap.value=e.dummyTex,m.setRenderTarget(this.shadowRT),m.clear(!0,!0,!1),m.render(e.scene,this.sunCam);for(let v=0;v<e.shadowCasters.length;v++)e.shadowCasters[v].mesh.material=M[v];for(const v of b)v.visible=!0;e.shared.uShadowMap.value=this.shadowRT.depthTexture}_renderPlanarReflection(e,s){if(this.frameCount%this.preset.reflEveryN!==0&&this.frameCount>1)return;this.reflCam.fov=s.fov,this.reflCam.aspect=s.aspect,this.reflCam.near=s.near,this.reflCam.far=s.far,this.reflCam.updateProjectionMatrix();const n=new ct;s.getWorldDirection(n);const a=s.position.clone().add(n);this.reflCam.position.set(s.position.x,2*Z-s.position.y,s.position.z);const o=new ct(a.x,2*Z-a.y,a.z);this.reflCam.up.set(0,-1,0),this.reflCam.lookAt(o),this.reflCam.updateMatrixWorld(!0),e.shared.uClipWater.value=1,e.shared.uCamPos.value.copy(this.reflCam.position),e.shared.uPlanarRefl.value=e.dummyTex,e.waterMesh.visible=!1,e.pollenPts.visible=!1;const r=this.renderer;r.setRenderTarget(this.planarReflRT),r.clear(!0,!0,!1),r.render(e.scene,this.reflCam),e.waterMesh.visible=!0,e.pollenPts.visible=!0,e.shared.uClipWater.value=0,e.shared.uPlanarRefl.value=this.planarReflRT.texture}render(e,s,n,a){this.frameCount++,e.shared.uTime.value=n,e.updateFauna(n),this._updateSunShadowMap(e,s),this._renderPlanarReflection(e,s),s.updateMatrixWorld(!0),e.shared.uCamPos.value.copy(s.position),s.getWorldDirection(e.shared.uCamDir.value);const o=this.renderer;o.setRenderTarget(this.hdrRT),o.clear(!0,!0,!1),o.render(e.scene,s),this.volMat.uniforms.tDepth.value=this.hdrRT.depthTexture,this.volMat.uniforms.uShadowMap.value=this.shadowRT.depthTexture,this.volMat.uniforms.uInvProj.value.copy(s.projectionMatrixInverse),this.volMat.uniforms.uInvView.value.copy(s.matrixWorld),this.volMat.uniforms.uShadowMatrix.value.copy(this.sunShadowMatrix),this.volMat.uniforms.uCamPos.value.copy(s.position),this.volMat.uniforms.uTime.value=n,this.volMat.uniforms.uIntensity.value=e.shared.uGIMode.value===0?this.volumetricIntensity:0,this.postMesh.material=this.volMat,o.setRenderTarget(this.volRT),o.render(this.postScene,this.postCam),this.postMesh.material=this.blurMat,this.blurMat.uniforms.uThreshold.value=0,this.blurMat.uniforms.tInput.value=this.volRT.texture,this.blurMat.uniforms.uDirection.value.set(1/this.volRT.width,0),o.setRenderTarget(this.volBlurRT),o.render(this.postScene,this.postCam),this.blurMat.uniforms.tInput.value=this.volBlurRT.texture,this.blurMat.uniforms.uDirection.value.set(0,1/this.volRT.height),o.setRenderTarget(this.volRT),o.render(this.postScene,this.postCam),this.blurMat.uniforms.uThreshold.value=1.85,this.blurMat.uniforms.tInput.value=this.hdrRT.texture,this.blurMat.uniforms.uDirection.value.set(1/this.bloomRT1.width,0),o.setRenderTarget(this.bloomRT1),o.render(this.postScene,this.postCam),this.blurMat.uniforms.uThreshold.value=0,this.blurMat.uniforms.tInput.value=this.bloomRT1.texture,this.blurMat.uniforms.uDirection.value.set(0,1/this.bloomRT2.height),o.setRenderTarget(this.bloomRT2),o.render(this.postScene,this.postCam);const r=ee(s.position.x,s.position.z),l=Math.max(0,e.shared.uCamDir.value.dot(this.sunDir)),i=this.exposureBase*(1.14-r*.16-l*.18),f=1-Math.exp(-Math.min(a,.1)*1.8);this.currentExposure+=(i-this.currentExposure)*f,this.compMat.uniforms.tScene.value=this.hdrRT.texture,this.compMat.uniforms.tVolumetric.value=this.volRT.texture,this.compMat.uniforms.tBloom.value=this.bloomRT2.texture,this.compMat.uniforms.uExposure.value=this.currentExposure,this.compMat.uniforms.uTime.value=n,this.compMat.uniforms.uBodyCamLens.value=this.bodyCamLens,this.postMesh.material=this.compMat,o.setRenderTarget(null),o.clear(!0,!1,!1),o.render(this.postScene,this.postCam)}}class Fo{constructor(e,s,n,a={}){this.camera=e,this.dom=s,this.colliders=n.colliders,this.steppingStones=n.steppingStones,this.logs=n.logs,this.onFootstep=a.onFootstep||(()=>{}),this.onPointerLockChange=a.onPointerLockChange||(()=>{}),this.onToggleFlashlight=a.onToggleFlashlight||(()=>{}),this.pos=new ct,this.vel=new ct,this.yaw=0,this.pitch=0,this.targetYaw=0,this.targetPitch=0,this.eyeHeightStand=1.62,this.eyeHeightCrouch=.86,this.currentEyeH=this.eyeHeightStand,this.bodyCamStrength=1,this.isLocked=!1,this.isDragging=!1,this.isActive=!1,this.keys=new Set,this.stridePhase=0,this.lastStepHalf=0,this.camRoll=0,this.lastYaw=0,this._bindEvents(),this.goToVista(mt[0].id)}_bindEvents(){window.addEventListener("keydown",s=>{const n=s.code;["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","KeyC","Space"].includes(n)&&this.keys.add(n),n==="KeyF"&&this.isActive&&this.onToggleFlashlight()}),window.addEventListener("keyup",s=>{this.keys.delete(s.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.isDragging=!1}),document.addEventListener("pointerlockchange",()=>{this.isLocked=document.pointerLockElement===this.dom,this.onPointerLockChange(this.isLocked)}),this.dom.addEventListener("mousedown",s=>{if(!(!this.isActive||s.button!==0)&&(this.isDragging=!0,!this.isLocked&&this.dom.requestPointerLock))try{this.dom.requestPointerLock()}catch{}}),window.addEventListener("mouseup",()=>{this.isDragging=!1}),window.addEventListener("mousemove",s=>{if(!this.isActive||!this.isLocked&&!this.isDragging)return;const n=this.isLocked?.0021:.0034;this.targetYaw-=s.movementX*n,this.targetPitch=Q(this.targetPitch-s.movementY*n,-1.32,1.36)});let e=null;this.dom.addEventListener("touchstart",s=>{s.touches.length===1&&(e={x:s.touches[0].clientX,y:s.touches[0].clientY})},{passive:!0}),this.dom.addEventListener("touchmove",s=>{if(!this.isActive||!e||s.touches.length!==1)return;const n=s.touches[0].clientX-e.x,a=s.touches[0].clientY-e.y;e={x:s.touches[0].clientX,y:s.touches[0].clientY},this.targetYaw-=n*.0045,this.targetPitch=Q(this.targetPitch-a*.0045,-1.25,1.3)},{passive:!0}),this.dom.addEventListener("touchend",()=>{e=null})}requestLock(){if(this.isActive=!0,this.dom.requestPointerLock)try{const e=this.dom.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}getGroundInfo(e,s){let n=q(e,s),a="duff";for(const o of this.steppingStones){const r=(e-o.x)/(o.rx*1.15),l=(s-o.z)/(o.rz*1.15);if(r*r+l*l<1){const i=o.y+o.ry*.56;i>n&&(n=i,a="stone")}}for(const o of this.logs){const r=o.end[0]-o.start[0],l=o.end[2]-o.start[2],i=r*r+l*l,f=Q(((e-o.start[0])*r+(s-o.start[2])*l)/i,0,1),p=o.start[0]+r*f,m=o.start[2]+l*f,g=h(o.radiusStart,o.radiusEnd,f);if(Math.hypot(e-p,s-m)<g*1.1){const M=h(o.start[1],o.end[1],f)+Math.sin(f*Math.PI)*.14+g*.92;M>n&&(n=M,a="wood")}}if(a==="duff")if(n<Z+.04)n=Math.max(n,Z-.58),a="water";else{const o=de(e,s,n);o.rock>.48?a="stone":o.moss>.45?a="moss":a="duff"}return{y:n,surface:a}}goToVista(e){const s=mt.find(i=>i.id===e)||mt[0],n=this.getGroundInfo(s.pos[0],s.pos[1]);this.pos.set(s.pos[0],n.y,s.pos[1]),this.vel.set(0,0,0);const a=n.y+this.eyeHeightStand,o=s.lookAt[0]-s.pos[0],r=s.lookAt[1]-a,l=s.lookAt[2]-s.pos[1];this.targetYaw=Math.atan2(-o,-l),this.targetPitch=Q(Math.atan2(r,Math.hypot(o,l)),-1.1,1.1),this.yaw=this.targetYaw,this.pitch=this.targetPitch,this.lastYaw=this.yaw,this._applyCameraTransform(0,0)}update(e,s){const n=Math.min(e,.05),a=1-Math.exp(-n*(this.bodyCamStrength>.1?18:40));this.yaw+=(this.targetYaw-this.yaw)*a,this.pitch+=(this.targetPitch-this.pitch)*a;let o=0,r=0;this.isActive&&((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(o+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(o-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(r+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(r-=1));const l=this.isActive&&this.keys.has("KeyC"),i=this.isActive&&(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"))&&!l,f=l?1.55:i?4.35:2.55,p=Math.sin(this.yaw),m=Math.cos(this.yaw);let g=-p*o+m*r,M=-m*o-p*r;const b=Math.hypot(g,M);b>.001&&(g/=b,M/=b);const v=b>.001?11:9,k=1-Math.exp(-n*v);this.vel.x=h(this.vel.x,g*f,k),this.vel.z=h(this.vel.z,M*f,k);let T=this.pos.x+this.vel.x*n,y=this.pos.z+this.vel.z*n;const z=Math.hypot(T,y);z>ae&&(T*=ae/z,y*=ae/z);const N=.42;for(let w=0;w<2;w++)for(const S of this.colliders){const x=T-S.x,A=y-S.z,E=S.r+N,V=x*x+A*A;if(V<E*E&&V>1e-6){const F=Math.sqrt(V),L=E-F;T+=x/F*L,y+=A/F*L}}const I=this.getGroundInfo(T,y);this.pos.x=T,this.pos.z=y,this.pos.y=h(this.pos.y,I.y,1-Math.exp(-n*14));const _=l?this.eyeHeightCrouch:this.eyeHeightStand;this.currentEyeH=h(this.currentEyeH,_,1-Math.exp(-n*10));const D=Math.hypot(this.vel.x,this.vel.z),G=Q(D/2.6,0,1.35);if(D>.25){const w=i?9.8:l?5.6:7.4;this.stridePhase+=n*w;const S=Math.floor(this.stridePhase/Math.PI);S!==this.lastStepHalf&&(this.lastStepHalf=S,this.onFootstep(I.surface,Q(D/4,.35,1)))}const u=Q((this.yaw-this.lastYaw)/Math.max(n,.005),-4,4);this.lastYaw=this.yaw;const c=Math.sin(this.stridePhase)*.011*G,d=-u*.0085-r*.012;this.camRoll=h(this.camRoll,(c+d)*this.bodyCamStrength,1-Math.exp(-n*9)),this._applyCameraTransform(s,G)}_applyCameraTransform(e,s){const n=this.bodyCamStrength,a=Math.sin(e*1.45)*.012*n,o=Math.cos(e*1.15)*.003*n,r=(Math.abs(Math.sin(this.stridePhase))*-.052+Math.sin(this.stridePhase*2)*.012)*s*n,l=Math.cos(this.stridePhase)*.024*s*n,i=Math.sin(this.stridePhase*2)*.008*s*n,f=Math.cos(this.yaw),p=-Math.sin(this.yaw);this.camera.position.set(this.pos.x+f*l,this.pos.y+this.currentEyeH+a+r,this.pos.z+p*l);const m=new Ze(this.pitch+o+i,this.yaw,this.camRoll,"YXZ");this.camera.quaternion.setFromEuler(m)}}class Wo{constructor(){this.ctx=null,this.master=null,this.volume=.65,this.started=!1,this.nextBirdTime=0}start(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const s=this.ctx.sampleRate,n=s*3;this.noiseBuf=this.ctx.createBuffer(1,n,s);const a=this.noiseBuf.getChannelData(0);let o=0,r=0,l=0,i=0,f=0,p=0,m=0;for(let k=0;k<n;k++){const T=Math.random()*2-1;o=.99886*o+T*.0555179,r=.99332*r+T*.0750759,l=.969*l+T*.153852,i=.8665*i+T*.3104856,f=.55*f+T*.5329522,p=-.7616*p-T*.016898,a[k]=(o+r+l+i+f+p+m+T*.5362)*.06,m=T*.115926}const g=this.ctx.createBufferSource();g.buffer=this.noiseBuf,g.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=340,this.windFilter.Q.value=.75,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.24,g.connect(this.windFilter).connect(this.windGain).connect(this.master),g.start();const M=this.ctx.createBufferSource();M.buffer=this.noiseBuf,M.loop=!0,this.creekFilter=this.ctx.createBiquadFilter(),this.creekFilter.type="bandpass",this.creekFilter.frequency.value=950,this.creekFilter.Q.value=.65,this.creekPanner=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,this.creekGain=this.ctx.createGain(),this.creekGain.gain.value=.08,this.creekPanner?M.connect(this.creekFilter).connect(this.creekPanner).connect(this.creekGain).connect(this.master):M.connect(this.creekFilter).connect(this.creekGain).connect(this.master),M.start();const b=this.ctx.createBufferSource();b.buffer=this.noiseBuf,b.loop=!0;const v=this.ctx.createBiquadFilter();v.type="lowpass",v.frequency.value=620,this.cascPanner=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,this.cascGain=this.ctx.createGain(),this.cascGain.gain.value=.03,this.cascPanner?b.connect(v).connect(this.cascPanner).connect(this.cascGain).connect(this.master):b.connect(v).connect(this.cascGain).connect(this.master),b.start(),this.nextBirdTime=this.ctx.currentTime+2.5,this.started=!0}setVolume(e){this.volume=Q(e,0,1),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.05)}update(e,s,n){if(!this.started||!this.ctx||this.ctx.state!=="running")return;const a=this.ctx.currentTime,o=.5+.5*Math.sin(n*.27)*Math.cos(n*.13);this.windFilter.frequency.setTargetAtTime(240+o*290,a,.25),this.windGain.gain.setTargetAtTime(.16+o*.16,a,.25);const l=bt(e.z)-e.x,i=Math.abs(l),f=Math.cos(s),p=-Math.sin(s),m=Q(l*f/(i+2),-.88,.88),g=Q(.42/(1+i*.16),.03,.36);this.creekPanner&&this.creekPanner.pan.setTargetAtTime(m,a,.12),this.creekGain.gain.setTargetAtTime(g,a,.12),this.creekFilter.frequency.setTargetAtTime(750+Math.sin(n*2.1)*140+g*700,a,.15);const M=-13.1-e.x,b=-17.5-e.z,v=Math.hypot(M,b),k=Q((M*f+b*p)/(v+1.5),-.9,.9),T=Q(.65/(1+v*.12),.015,.45);this.cascPanner&&this.cascPanner.pan.setTargetAtTime(k,a,.12),this.cascGain.gain.setTargetAtTime(T,a,.12),a>=this.nextBirdTime&&(this._playWoodlandBird(),this.nextBirdTime=a+3.2+Math.random()*5.8)}_playWoodlandBird(){if(!this.ctx||!this.master)return;const e=this.ctx.currentTime,s=(Math.random()-.5)*1.6,n=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,a=this.ctx.createGain(),o=this.ctx.createOscillator();o.type="sine";const r=2300+Math.random()*1700,l=2+Math.floor(Math.random()*3);a.gain.setValueAtTime(1e-4,e);let i=e;for(let f=0;f<l;f++){const p=.08+Math.random()*.09,m=r*(.88+Math.random()*.34),g=m*(.85+Math.random()*.32);o.frequency.setValueAtTime(m,i),o.frequency.exponentialRampToValueAtTime(g,i+p),a.gain.linearRampToValueAtTime(.028+Math.random()*.022,i+p*.25),a.gain.exponentialRampToValueAtTime(1e-4,i+p),i+=p+.05+Math.random()*.06}n?(n.pan.value=Q(s,-.9,.9),o.connect(a).connect(n).connect(this.master)):o.connect(a).connect(this.master),o.start(e),o.stop(i+.05)}playFootstep(e,s=.7){if(!this.started||!this.ctx||this.ctx.state!=="running"||!this.noiseBuf)return;const n=this.ctx.currentTime,a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;const o=this.ctx.createBiquadFilter(),r=this.ctx.createGain();let l=.14,i=.22*s;e==="water"?(o.type="bandpass",o.frequency.setValueAtTime(1400+Math.random()*450,n),o.frequency.exponentialRampToValueAtTime(520,n+.22),o.Q.value=1.2,l=.24,i=.32*s):e==="stone"?(o.type="highpass",o.frequency.value=950+Math.random()*350,l=.075,i=.18*s):e==="wood"?(o.type="bandpass",o.frequency.value=260+Math.random()*80,o.Q.value=2.6,l=.13,i=.28*s):e==="moss"?(o.type="lowpass",o.frequency.value=420+Math.random()*140,l=.15,i=.16*s):(o.type="bandpass",o.frequency.value=1200+Math.random()*500,o.Q.value=.9,l=.16,i=.22*s),r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(i,n+.014),r.gain.exponentialRampToValueAtTime(5e-4,n+l),a.connect(o).connect(r).connect(this.master),a.start(n,Math.random()*2.2,l+.04)}}const Y=t=>document.getElementById(t);async function Lo(){const t=Y("world"),e=Y("loader-overlay"),s=Y("loader-fill"),n=Y("loader-status"),a=Y("menu-overlay"),o=Y("settings-drawer"),r=Y("live-hud"),l=Y("live-hint"),i=Y("vista-select"),f=Y("place-name"),p=Y("place-sub"),m=Y("fallback-overlay"),g=Y("fallback-title"),M=Y("fallback-msg");Y("btn-reload").addEventListener("click",()=>window.location.reload());const b=(C,W)=>{n.textContent=C,s.style.width=`${Math.round(Math.min(1,Math.max(.05,W))*100)}%`};for(const C of mt){const W=document.createElement("option");W.value=C.id,W.textContent=C.name,i.appendChild(W)}let v;try{v=new _o(t,()=>{g.textContent="Graphics Interrupted",M.textContent="The WebGL2 graphics context was lost. Reload to re-enter the grove.",m.classList.remove("is-hidden")})}catch(C){g.textContent="WebGL2 Required",M.textContent=`This real-time HDR Global Illumination experience requires a WebGL2 browser (${C?.message||C}).`,m.classList.remove("is-hidden"),e.classList.add("is-hidden");return}const k=new Se(60,window.innerWidth/window.innerHeight,.12,180);let T,y;try{T=await $e(b),y=await Ro(v.renderer,T,b)}catch(C){console.error(C),g.textContent="Asset Load Failed",M.textContent=String(C?.message||C),m.classList.remove("is-hidden"),e.classList.add("is-hidden");return}b("Waking the forest",1);const z=new Wo;let N=!1,I=!1,_=null;const D=new Fo(k,t,y.layout,{onFootstep:(C,W)=>z.playFootstep(C,W),onToggleFlashlight:()=>{N=!N,y.shared.uFlashlight.value=N?1:0},onPointerLockChange:C=>{!C&&I&&G()}});function G(){I=!1,D.isActive=!1,a.classList.remove("is-hidden"),r.classList.add("is-hidden"),Y("btn-explore").textContent="Resume Walk"}function u(C=!0){I=!0,D.isActive=!0,a.classList.add("is-hidden"),o.classList.add("is-hidden"),r.classList.remove("is-hidden"),l.classList.remove("is-faded"),clearTimeout(_),_=setTimeout(()=>l.classList.add("is-faded"),7e3),z.start(),C&&D.requestLock()}let c="";function d(){let C=mt[0],W=1/0;for(const O of mt){const ot=Math.hypot(D.pos.x-O.pos[0],D.pos.z-O.pos[1]);ot<W&&(W=ot,C=O)}C.id!==c&&(c=C.id,f.textContent=C.name,p.textContent=C.subtitle)}i.addEventListener("change",()=>{D.goToVista(i.value),d()}),Y("btn-explore").addEventListener("click",()=>u(!0)),Y("btn-settings").addEventListener("click",()=>o.classList.toggle("is-hidden")),Y("btn-close-settings").addEventListener("click",()=>o.classList.add("is-hidden")),window.addEventListener("keydown",C=>{if(C.code==="Escape"&&I&&!D.isLocked&&G(),I&&C.code.startsWith("Digit")){const W=parseInt(C.code.slice(5),10)-1;W>=0&&W<mt.length&&(i.value=mt[W].id,D.goToVista(mt[W].id),d())}}),Y("gi-mode").addEventListener("change",C=>{y.shared.uGIMode.value=parseInt(C.target.value,10)}),Y("quality-select").addEventListener("change",C=>{v.setQuality(C.target.value),Y("quality-readout").textContent=v.qualityName}),Y("quality-readout").textContent=v.qualityName,Y("slider-exposure").addEventListener("input",C=>{const W=parseFloat(C.target.value);v.exposureBase=1.08*Math.pow(2,W),Y("val-exposure").textContent=`${W>=0?"+":""}${W.toFixed(2)} EV`}),Y("slider-fov").addEventListener("input",C=>{const W=parseInt(C.target.value,10);k.fov=W,k.updateProjectionMatrix(),Y("val-fov").textContent=`${W}°`}),Y("slider-bodycam").addEventListener("input",C=>{const W=parseInt(C.target.value,10);D.bodyCamStrength=W/100,v.bodyCamLens=W/100*.65,Y("val-bodycam").textContent=`${W}%`}),Y("slider-audio").addEventListener("input",C=>{const W=parseInt(C.target.value,10);z.setVolume(W/100),Y("val-audio").textContent=`${W}%`}),window.addEventListener("resize",()=>{k.aspect=window.innerWidth/window.innerHeight,k.updateProjectionMatrix(),v.resize(window.innerWidth,window.innerHeight)});const w=new URLSearchParams(window.location.search),S=w.get("vista");S&&mt.some(C=>C.id===S)&&(i.value=S,D.goToVista(S));const x=w.get("gimode");x!==null&&["0","1","2"].includes(x)&&(y.shared.uGIMode.value=parseInt(x,10),Y("gi-mode").value=x);const A=w.get("quality");A&&(v.setQuality(A),Y("quality-select").value=A,Y("quality-readout").textContent=v.qualityName);let E=w.get("capture")==="1",V=0;window.__sylva={goToVista:C=>{i.value=C,D.goToVista(C),d()},setGIMode:C=>{y.shared.uGIMode.value=C,Y("gi-mode").value=String(C)},hideUI:()=>{a.classList.add("is-hidden"),o.classList.add("is-hidden"),r.classList.add("is-hidden")},showMenu:()=>G(),setPaused:C=>{E=!!C},renderNow:(C=null)=>{C!==null?V=C:V+=.033,D.update(.016,V),v.lastShadowPos.set(999,999,999),v.frameCount=0,v.render(y,k,V,.016)},setCrouch:C=>{C?D.keys.add("KeyC"):D.keys.delete("KeyC")},getInfo:()=>({quality:v.qualityName,isSoftware:v.isSoftware,vistas:mt.map(C=>C.id),camPos:k.position.toArray()})},d();const F=performance.now();D.update(.016,0),v.render(y,k,0,.016),e.classList.add("is-hidden"),w.get("autostart")==="1"?(u(!1),w.get("clean")==="1"&&r.classList.add("is-hidden")):a.classList.remove("is-hidden");let L=performance.now();function U(C){if(requestAnimationFrame(U),E)return;const W=Math.min((C-L)/1e3,.1);L=C;const O=(C-F)/1e3;D.update(W,O),z.update(D.pos,D.yaw,O),d(),v.render(y,k,O,W)}requestAnimationFrame(U)}Lo();
