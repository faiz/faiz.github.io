import{D as re,R as _t,H as Kt,L as Pt,C as At,U as Ie,V as J,a as io,b as ye,M as Xt,S as Se,c as pt,d as Ft,G as vt,e as St,B as Fe,f as We,O as co,g as lo,I as Rt,h as uo,i as Et,F as Yt,T as Be,j as ft,A as Le,P as _e,k as Ee,N as Ge,l as ie,m as ho,W as fo,n as mo,o as po,p as Pe,q as Ve,r as vo,s as ke,t as Ae,u as Ot,v as Vt,E as xo}from"./three-CjDO6yBT.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function a(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=a(o);fetch(o.href,s)}})();const we=96,oe=we*.5,me=37.5,rt=-.35,He=-.71,Ye=.42,Ue=-.56,pe=Math.hypot(He,Ye,Ue),Wt=[He/pe,Ye/pe,Ue/pe];function ot(e,t,a){return e<t?t:e>a?a:e}function P(e,t,a){return e+(t-e)*a}function ct(e,t,a){const n=ot((a-e)/(t-e),0,1);return n*n*(3-2*n)}function ce(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let a=Math.imul(t^t>>>15,1|t);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296}}function se(e,t){let a=Math.imul(e,374761393)+Math.imul(t,668265263);return a=(a^a>>>13)>>>0,a=Math.imul(a,1274126177)>>>0,((a^a>>>16)>>>0)/4294967296}function Oe(e,t){const a=Math.floor(e),n=Math.floor(t),o=e-a,s=t-n,r=o*o*(3-2*o),l=s*s*(3-2*s),u=se(a,n),p=se(a+1,n),f=se(a,n+1),m=se(a+1,n+1);return P(P(u,p,r),P(f,m,r),l)}function le(e,t,a=4){let n=0,o=.5,s=1,r=0;for(let l=0;l<a;l++)n+=o*Oe(e*s+l*19.3,t*s-l*11.7),r+=o,o*=.5,s*=2.03;return n/r}function Nt(e){return-4.5+.42*e+4.2*Math.sin(e*.085+.55)+1.5*Math.cos(e*.17-.8)}function Ht(e){const t=3.8*Math.exp(-Math.pow((e+10.5)/6.2,2)),a=-.35*Math.exp(-Math.pow((e-4.5)/4,2));return 2.15+t+a+.35*Math.sin(e*.23)}function qe(e,t){const a=(e+10.2)/6.8,n=(t+10.5)/6.4,o=a*a+n*n;return Math.exp(-o*1.35)}const ve=[[5.5,19],[5.2,13],[3.8,7],[-1.5,4.5],[-9.5,6.2],[-15.5,6],[-17,-1.5],[-12,-4.5],[-4.5,-4.2],[1.5,-10.5],[7,-17],[14.5,-12],[16.5,-2.5],[14,7.5],[9.5,14.5],[5.5,19]];function go(e,t,a,n,o,s){const r=o-a,l=s-n,u=r*r+l*l,p=u>1e-6?ot(((e-a)*r+(t-n)*l)/u,0,1):0,f=a+r*p,m=n+l*p;return Math.hypot(e-f,t-m)}function Lt(e,t){let a=999;for(let n=0;n<ve.length-1;n++){const o=ve[n],s=ve[n+1],r=go(e,t,o[0],o[1],s[0],s[1]);r<a&&(a=r)}return a}const Me=[{x:1,z:9,r:7.5},{x:-3,z:2,r:6.8},{x:-10.5,z:-10.5,r:9.5},{x:14.5,z:-3.5,r:10.5},{x:-11.5,z:5.5,r:4.5},{x:5,z:-15.5,r:6.5}];function ue(e,t){let a=0;for(const n of Me){const o=Math.hypot(e-n.x,t-n.z);a=Math.max(a,1-ct(n.r*.35,n.r*1.15,o))}return a}function Ze(e,t){const a=ct(-16.2,-21.5,t),n=Math.exp(-Math.pow((e+13.5)/11.5,2));return a*n*2.55}function st(e,t){const a=(le(e*.032+3.1,t*.032-2.4,4)-.5)*3.4,n=(le(e*.095-7.3,t*.095+5.2,3)-.5)*.85,o=(Oe(e*.35+1.1,t*.35-4.7)-.5)*.16;let s=.72+a+n+o;s+=ct(6,26,e)*1.45,s+=ct(-6,-26,t)*1.75;const r=Math.hypot(e+15,t-6);s-=.75*(1-ct(2,12,r));const l=Math.hypot(e-14.5,t+3),u=1-ct(3,11,l);s=P(s,1.55+n*.35,u*.65);const p=Math.hypot(e,t),f=ct(30,47,p),m=p>1?ot((e*Wt[0]+t*Wt[2])/p,0,1):0,i=P(9.5,1.8,ct(.2,.85,m));s+=f*f*i,s+=Ze(e,t);const h=Nt(t),x=Ht(t),b=Math.abs(e-h),A=qe(e,t),g=1-ct(-16.8,-19.8,t),C=(1-ct(x*.65,x*2.85,b))*g,k=(1-ct(x*.25,x*1.18,b))*g,y=P(-.72,-1.28,ot(A*1.35,0,1)),N=P(s,.14+n*.22+o*.4,C*.78);s=P(N,y+o*.35,k);const I=ct(.24,.72,A)*g;s=P(s,-1.24+o*.3,I*.85);const S=Lt(e,t),w=ct(rt+.08,rt+.45,s),c=(1-ct(.8,2.3,S))*w;return s-=c*.07,s}function Jt(e,t){const n=st(e-.22,t),o=st(e+.22,t),s=st(e,t-.22),r=st(e,t+.22),l=n-o,u=2*.22,p=s-r,f=1/Math.hypot(l,u,p);return[l*f,u*f,p*f]}function Ce(e,t,a=null,n=null){a===null&&(a=st(e,t)),n===null&&(n=Jt(e,t)[1]);const o=Nt(t),s=Ht(t),r=Math.abs(e-o),l=le(e*.14+4.2,t*.14-8.1,3),u=le(e*.31-3.7,t*.31+2.9,2),p=Lt(e,t),f=ot(ct(rt+.14,rt-.12,a),0,1),m=1-n,i=ot(ct(.18,.38,m+(u-.5)*.08)+Ze(e,t)*.48,0,1),h=ue(e,t),x=Math.exp(-Math.pow(Math.max(0,r-s)/5.5,2)),b=1-ct(3,14,Math.hypot(e+15,t-6)),A=ct(.55,1.75,p),g=ot((.36+x*.52+b*.55+(1-h)*.24+(l-.44)*.72)*A,0,1),C=ct(.36,.68,g)*(1-f)*(1-i*.72),k=ot(1-f-i*.85-C,0,1),y=ot(ct(rt+.38,rt+.02,a),0,1),N=k+C+f+i+1e-5;return{duff:k/N,moss:C/N,pebbles:f/N,rock:i/N,wetness:y,trail:(1-A)*(1-f)}}const de=[{id:"cathedral",name:"Cathedral Grove",subtitle:"Towering mossy firs, sunbeams, and sunlit fern trail",pos:[7.6,13.8],lookAt:[-3.5,2.2,.5]},{id:"crossing",name:"Moss Creek Crossing",subtitle:"Stepping stones, mossy nurse log, and clear mirrored brook",pos:[4.8,6.4],lookAt:[-5.5,1.2,-2.5]},{id:"pool",name:"Emerald Pool & Cascade",subtitle:"Mirrored canopy basin, mossy granite cascade, and submerged pebbles",pos:[-3.4,-3.6],lookAt:[-12.5,1.2,-14.8]},{id:"fernhollow",name:"Fern Hollow",subtitle:"Deep emerald bounce light, sword ferns, and woodland fungi",pos:[-15.2,6.8],lookAt:[-4.5,1.4,4.2]},{id:"birchglade",name:"Silver Birch Glade",subtitle:"Sun-drenched wildflowers, white birch bark, and swallowtail butterflies",pos:[16.2,-.8],lookAt:[4.5,1.8,-7.2]},{id:"rootarch",name:"Grandmother Overlook",subtitle:"Ancient buttressed beech overlooking the misty golden valley",pos:[7.2,-16.2],lookAt:[-5.5,1.4,.5]}];function ee(e){let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let a=Math.imul(t^t>>>15,1|t);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296}}const Qt=(e,t,a)=>e<t?t:e>a?a:e,zt=(e,t,a)=>e+(t-e)*a;class ht{constructor(){this.positions=[],this.normals=[],this.uvs=[],this.colors=[],this.indices=[],this.vCount=0}addVertex(t,a,n,o,s,r,l,u,p=1,f=1,m=1){return this.positions.push(t,a,n),this.normals.push(o,s,r),this.uvs.push(l,u),this.colors.push(p,f,m),this.vCount++}addTri(t,a,n){this.indices.push(t,a,n)}addQuadPts(t,a,n,o,s=[1,1,1],r=.5,l=!1){const u=a[0]-t[0],p=a[1]-t[1],f=a[2]-t[2],m=o[0]-t[0],i=o[1]-t[1],h=o[2]-t[2];let x=p*h-f*i,b=f*m-u*h,A=u*i-p*m;const g=Math.hypot(x,b,A)||1;x/=g,b/=g,A/=g,l&&(x=-x,b=-b,A=-A);const C=Math.hypot(u,p,f)*r,k=Math.hypot(m,i,h)*r,[y,N,I]=s,S=this.addVertex(t[0],t[1],t[2],x,b,A,0,0,y,N,I),w=this.addVertex(a[0],a[1],a[2],x,b,A,C,0,y,N,I),c=this.addVertex(n[0],n[1],n[2],x,b,A,C,k,y,N,I),d=this.addVertex(o[0],o[1],o[2],x,b,A,0,k,y,N,I);l?(this.addTri(S,c,w),this.addTri(S,d,c)):(this.addTri(S,w,c),this.addTri(S,c,d))}addBox(t,a,n,o,s,r,l=[1,1,1],u=.45,p=0,f=0,m=0){const i=o*.5,h=s*.5,x=r*.5,b=Math.cos(p),A=Math.sin(p),g=Math.cos(f),C=Math.sin(f),k=Math.cos(m),y=Math.sin(m),N=(S,w,c)=>{let d=S*k-w*y,v=S*y+w*k,M=c,z=v*g-M*C,T=v*C+M*g,B=d,H=B*b+T*A,V=-B*A+T*b;return[t+H,a+z,n+V]},I=[[[-i,-h,x],[i,-h,x],[i,h,x],[-i,h,x]],[[i,-h,-x],[-i,-h,-x],[-i,h,-x],[i,h,-x]],[[i,-h,x],[i,-h,-x],[i,h,-x],[i,h,x]],[[-i,-h,-x],[-i,-h,x],[-i,h,x],[-i,h,-x]],[[-i,h,x],[i,h,x],[i,h,-x],[-i,h,-x]],[[-i,-h,-x],[i,-h,-x],[i,-h,x],[-i,-h,x]]];for(const S of I)this.addQuadPts(N(...S[0]),N(...S[1]),N(...S[2]),N(...S[3]),l,u)}addCylinder(t,a,n,o,s,r,l=16,u=[1,1,1],p=.5,f=!0,m=!1){const[i,h,x]=u,b=this.vCount,A=(o-s)/Math.max(r,1e-4),g=Math.hypot(1,A),C=2*Math.PI*(.5*(o+s));for(let k=0;k<=l;k++){const y=k/l,N=y*Math.PI*2,I=Math.cos(N),S=Math.sin(N),w=I/g,c=A/g,d=S/g;this.addVertex(t+I*o,a,n+S*o,w,c,d,y*C*p,0,i,h,x),this.addVertex(t+I*s,a+r,n+S*s,w,c,d,y*C*p,r*p,i,h,x)}for(let k=0;k<l;k++){const y=b+k*2;this.addTri(y,y+1,y+2),this.addTri(y+2,y+1,y+3)}if(f&&s>1e-4){const k=this.addVertex(t,a+r,n,0,1,0,.5,.5,i,h,x),y=this.vCount;for(let N=0;N<=l;N++){const I=N/l*Math.PI*2,S=Math.cos(I),w=Math.sin(I);this.addVertex(t+S*s,a+r,n+w*s,0,1,0,.5+S*s*p,.5+w*s*p,i,h,x)}for(let N=0;N<l;N++)this.addTri(k,y+N+1,y+N)}if(m&&o>1e-4){const k=this.addVertex(t,a,n,0,-1,0,.5,.5,i,h,x),y=this.vCount;for(let N=0;N<=l;N++){const I=N/l*Math.PI*2,S=Math.cos(I),w=Math.sin(I);this.addVertex(t+S*o,a,n+w*o,0,-1,0,.5+S*o*p,.5+w*o*p,i,h,x)}for(let N=0;N<l;N++)this.addTri(k,y+N,y+N+1)}}addTube(t,a,n,o=8,s=[1,1,1],r=.8){const l=a[0]-t[0],u=a[1]-t[1],p=a[2]-t[2],f=Math.hypot(l,u,p);if(f<1e-5)return;const m=l/f,i=u/f,h=p/f,x=Math.abs(i)<.92?[0,1,0]:[1,0,0];let b=i*x[2]-h*x[1],A=h*x[0]-m*x[2],g=m*x[1]-i*x[0];const C=Math.hypot(b,A,g)||1;b/=C,A/=C,g/=C;const k=i*g-h*A,y=h*b-m*g,N=m*A-i*b,[I,S,w]=s,c=this.vCount;for(let d=0;d<=o;d++){const v=d/o,M=v*Math.PI*2,z=Math.cos(M),T=Math.sin(M),B=b*z+k*T,H=A*z+y*T,V=g*z+N*T;this.addVertex(t[0]+B*n,t[1]+H*n,t[2]+V*n,B,H,V,v,0,I,S,w),this.addVertex(a[0]+B*n,a[1]+H*n,a[2]+V*n,B,H,V,v,f*r,I,S,w)}for(let d=0;d<o;d++){const v=c+d*2;this.addTri(v,v+2,v+1),this.addTri(v+2,v+3,v+1)}}addArchWall(t,a,n,o,s,r,l,u,p,f=0,m=[1,1,1],i=.38,h=!1,x=12){const b=Math.cos(f),A=Math.sin(f),g=(S,w,c)=>[t+S*b+c*A,a+w,n-S*A+c*b],C=o*.5,k=Math.min(l*.5,C-.15),y=r*.5,N=C-k;N>.05&&(this.addBox(...g(-(k+N*.5),s*.5,0),N,s,r,m,i,f),this.addBox(...g(k+N*.5,s*.5,0),N,s,r,m,i,f));const I=S=>{const w=zt(-k,k,S),c=Math.abs(S*2-1);let d;return h?d=u+p*Math.pow(1-c*c,.65)*(1-.18*c):d=u+p*Math.sqrt(Math.max(0,1-c*c)),[w,Math.min(d,s-.08)]};for(let S=0;S<x;S++){const[w,c]=I(S/x),[d,v]=I((S+1)/x);this.addQuadPts(g(w,c,y),g(d,v,y),g(d,s,y),g(w,s,y),m,i),this.addQuadPts(g(d,v,-y),g(w,c,-y),g(w,s,-y),g(d,s,-y),m,i),this.addQuadPts(g(w,c,-y),g(d,v,-y),g(d,v,y),g(w,c,y),m,i),this.addQuadPts(g(w,s,y),g(d,s,y),g(d,s,-y),g(w,s,-y),m,i)}}addCurvedBanquette(t,a,n,o,s,r,l,u,p,f=16,m=[1,1,1],i=.85){const x=s-.24;for(let b=0;b<f;b++){const A=zt(u,p,b/f),g=zt(u,p,(b+1)/f),C=Math.cos(A),k=Math.sin(A),y=Math.cos(g),N=Math.sin(g),I=(S,w,c,d)=>[t+c*S,a+w,n+d*S];this.addQuadPts(I(o,0,y,N),I(o,0,C,k),I(o,r,C,k),I(o,r,y,N),m,i),this.addQuadPts(I(o,r,y,N),I(o,r,C,k),I(x,r,C,k),I(x,r,y,N),m,i),this.addQuadPts(I(x,r,y,N),I(x,r,C,k),I(x,l,C,k),I(x,l,y,N),m,i),this.addQuadPts(I(x,l,y,N),I(x,l,C,k),I(s,l,C,k),I(s,l,y,N),m,i),this.addQuadPts(I(s,0,C,k),I(s,0,y,N),I(s,l,y,N),I(s,l,C,k),m,i)}for(const[b,A]of[[u,!1],[p,!0]]){const g=Math.cos(b),C=Math.sin(b),k=(y,N)=>[t+g*y,a+N,n+C*y];this.addQuadPts(k(o,0),k(s,0),k(s,r),k(o,r),m,i,A),this.addQuadPts(k(x,r),k(s,r),k(s,l),k(x,l),m,i,A)}}addDrapedCurtain(t,a,n,o,s,r,l=9,u=.085,p=[1,1,1],f=.7){const m=n-t,i=o-a,h=Math.hypot(m,i)||1,x=-i/h,b=m/h,A=l*4,g=6,[C,k,y]=p,N=(I,S)=>{const w=Math.sin(I*l*Math.PI*2)*u*(.65+.55*S),c=zt(t,n,I)+x*w,d=zt(a,o,I)+b*w,v=zt(s,r,S);return[c,v,d]};for(let I=0;I<g;I++){const S=I/g,w=(I+1)/g;for(let c=0;c<A;c++){const d=c/A,v=(c+1)/A,M=N(d,S),z=N(v,S),T=N(v,w),B=N(d,w);this.addQuadPts(B,T,z,M,[C,k,y],f),this.addQuadPts(T,B,M,z,[C*.92,k*.92,y*.92],f)}}}addFacetedSphere(t,a,n,o,s=12,r=20,l=[1,1,1]){const u=(p,f)=>{const m=p/s*Math.PI,i=f/r*Math.PI*2,h=Math.sin(m);return[t+o*h*Math.cos(i),a+o*Math.cos(m),n+o*h*Math.sin(i)]};for(let p=0;p<s;p++)for(let f=0;f<r;f++){const m=u(p,f),i=u(p,f+1),h=u(p+1,f+1),x=u(p+1,f);p===0?this.addQuadPts(m,x,h,m,l,1):p===s-1?this.addQuadPts(m,x,i,m,l,1):this.addQuadPts(x,h,i,m,l,1)}}addRubbleMound(t,a,n,o,s,r,l=1,u=[1,1,1],p=.55){const i=ee(l),h=[];for(let x=0;x<=5;x++){const b=x/5,A=[];for(let g=0;g<14;g++){const C=g/14*Math.PI*2,k=x===0?0:.82+.34*Math.sin(C*3+l)*Math.cos(C*2-l*.7)+(i()-.5)*.18,y=b*k,N=t+Math.cos(C)*o*y,I=n+Math.sin(C)*s*y,S=Math.pow(Math.max(0,1-b*b),1.35),w=a+r*S*(x===5?0:.88+.24*i());A.push([N,w,I])}h.push(A)}for(let x=0;x<5;x++)for(let b=0;b<14;b++){const A=(b+1)%14;this.addQuadPts(h[x+1][b],h[x+1][A],h[x][A],h[x][b],u,p)}}toArrays(){return{positions:new Float32Array(this.positions),normals:new Float32Array(this.normals),uvs:new Float32Array(this.uvs),colors:new Float32Array(this.colors),indices:new Uint32Array(this.indices)}}}function Te(e,t,a,n,o,s,r){let l=Qt(e,r.minX+n,r.maxX-n),u=Qt(t,r.minZ+n,r.maxZ-n);const p=a+.18,f=a+1.65;for(let m=0;m<3;m++){for(const i of o){if(f<i.minY||p>i.maxY)continue;const h=Qt(l,i.x0,i.x1),x=Qt(u,i.z0,i.z1),b=l-h,A=u-x,g=b*b+A*A;if(g<n*n)if(g>1e-8){const C=Math.sqrt(g),k=n-C;l+=b/C*k,u+=A/C*k}else{const C=l-i.x0,k=i.x1-l,y=u-i.z0,N=i.z1-u,I=Math.min(C,k,y,N);I===C?l=i.x0-n:I===k?l=i.x1+n:I===y?u=i.z0-n:u=i.z1+n}}for(const i of s){if(f<i.minY||p>i.maxY)continue;const h=l-i.x,x=u-i.z,b=i.r+n,A=h*h+x*x;if(A<b*b&&A>1e-8){const g=Math.sqrt(A),C=b-g;l+=h/g*C,u+=x/g*C}}}return{x:l,z:u}}const Xe=[{id:"atrium",name:"Grand Atrium",subtitle:"Vaulted skylight shafts over cracked terrazzo and the rain-filled fountain",pos:[0,17.5],startY:0,lookAt:[0,4.2,-10]},{id:"fountain",name:"Sunken Fountain",subtitle:"Still rainwater mirroring the broken steel skylight and overgrown palms",pos:[6.8,4.8],startY:0,lookAt:[-2.5,3.6,-6.5]},{id:"escalators",name:"Frozen Escalators",subtitle:"Stopped steel treads rising toward the sunlit mezzanine balcony",pos:[-4.2,-5.5],startY:0,lookAt:[.5,4.8,-19.5]},{id:"mezzanine",name:"Mezzanine Overlook",subtitle:"Second-floor gallery gazing down across the silent two-tier concourse",pos:[-11.5,11],startY:4.6,lookAt:[2,2.2,-8]},{id:"arcade",name:"Shuttered Arcade",subtitle:"Deep bounce light beneath the overhang with a humming 90s coral neon tube",pos:[15.5,6],startY:0,lookAt:[14.5,2.3,-12]}];function bo(e,t,a,n,o,s=1){const r=ee(o),l=9+Math.floor(r()*4);for(let u=0;u<l;u++){const p=u/l*Math.PI*2+(r()-.5)*.4,f=(1.65+r()*.95)*s,m=(.68+r()*.28)*s,i=(1.15+r()*.95)*s,h=.55+r()*.45,x=Math.cos(p),b=Math.sin(p),A=-b,g=x,C=[.78+r()*.22,.86+r()*.16,.74+r()*.18],k=4;for(let y=0;y<k;y++){const N=y/k,I=(y+1)/k,S=N*f,w=I*f,c=a+Math.sin(N*Math.PI*.72)*i-N*N*h*s*.55,d=a+Math.sin(I*Math.PI*.72)*i-I*I*h*s*.55,v=m*.5*(.25+.75*Math.sin(N*Math.PI)),M=m*.5*(.25+.75*Math.sin(I*Math.PI)),z=[t+x*S-A*v,c,n+b*S-g*v],T=[t+x*S+A*v,c,n+b*S+g*v],B=[t+x*w+A*M,d,n+b*w+g*M],H=[t+x*w-A*M,d,n+b*w-g*M],V=-x*.2,D=.95,R=-b*.2,F=e.addVertex(z[0],z[1],z[2],V,D,R,.05,N,C[0],C[1],C[2]),L=e.addVertex(T[0],T[1],T[2],V,D,R,.95,N,C[0],C[1],C[2]),E=e.addVertex(B[0],B[1],B[2],V,D,R,.95,I,C[0],C[1],C[2]),U=e.addVertex(H[0],H[1],H[2],V,D,R,.05,I,C[0],C[1],C[2]);e.addTri(F,L,E),e.addTri(F,E,U)}}}function wo(){const e=new ht,t=new ht,a=new ht,n=new ht,o=new ht,s=new ht,r=new ht,l=[],u=[],p=(D,R,F,L,E=0,U=16)=>{l.push({x0:D-F*.5,x1:D+F*.5,z0:R-L*.5,z1:R+L*.5,minY:E,maxY:U})},f=40,m=56,i=4.6,h=10.6,x=.16;e.addBox(0,-.15,0,f,.3,m,[.96,.94,.9],.34),o.addBox(-8.2,.008,0,.38,.016,46,[.22,.56,.54],.5),o.addBox(8.2,.008,0,.38,.016,46,[.22,.56,.54],.5),o.addBox(-7.6,.008,0,.16,.016,46,[.8,.42,.38],.5),o.addBox(7.6,.008,0,.16,.016,46,[.8,.42,.38],.5);const b=4.2;for(let D=0;D<8;D++){const R=D/8*Math.PI*2+Math.PI/8,F=(D+1)/8*Math.PI*2+Math.PI/8,L=(Math.cos(R)+Math.cos(F))*.5*b,E=(Math.sin(R)+Math.sin(F))*.5*b,U=2*b*Math.sin(Math.PI/8)+.18,tt=Math.atan2(Math.sin(F)-Math.sin(R),Math.cos(F)-Math.cos(R));n.addBox(L,.3,E,U,.6,.58,[.94,.91,.85],.55,-tt)}n.addCylinder(0,.02,0,b-.15,b-.15,.08,16,[.58,.64,.63],.5,!0),n.addCylinder(0,.08,0,1.55,1.35,.52,12,[.88,.85,.78],.55,!0),n.addCylinder(0,.6,0,.88,.62,.72,12,[.9,.87,.8],.6,!0),n.addCylinder(0,1.32,0,.22,.16,.45,10,[.68,.65,.58],.6,!0),u.push({x:0,z:0,r:b+.25,minY:0,maxY:2.2});const A=.55;e.addBox(-14.9,i-A*.5,0,10.2,A,m,[.94,.91,.87],.34),e.addBox(14.9,i-A*.5,0,10.2,A,m,[.94,.91,.87],.34),e.addBox(0,i-A*.5,-23.5,20,A,9,[.94,.91,.87],.34),e.addBox(0,i-A*.5,23.5,20,A,9,[.94,.91,.87],.34),t.addBox(-9.8,i-.12,0,.42,.92,38.4,[.96,.9,.84],.35),t.addBox(9.8,i-.12,0,.42,.92,38.4,[.96,.9,.84],.35),t.addBox(0,i-.12,-19,20,.92,.42,[.96,.9,.84],.35),t.addBox(0,i-.12,19,20,.92,.42,[.96,.9,.84],.35),o.addBox(-9.56,i-.25,0,.08,.16,38.4,[.18,.58,.56],.5),o.addBox(9.56,i-.25,0,.08,.16,38.4,[.18,.58,.56],.5),o.addBox(0,i-.25,-18.76,19.6,.16,.08,[.18,.58,.56],.5),o.addBox(0,i-.25,18.76,19.6,.16,.08,[.18,.58,.56],.5);const g=(D,R,F,L)=>{const E=i+1.05;o.addTube([D,E,R],[F,E,L],.045,8,[.2,.55,.54]),o.addTube([D,i+.55,R],[F,i+.55,L],.025,6,[.76,.66,.44]);const U=Math.hypot(F-D,L-R),tt=Math.max(2,Math.round(U/2.6));for(let nt=0;nt<=tt;nt++){const Q=nt/tt;o.addCylinder(zt(D,F,Q),i,zt(R,L,Q),.032,.032,1.05,6,[.22,.52,.52])}const X=Math.min(D,F)-.18,j=Math.max(D,F)+.18,K=Math.min(R,L)-.18,et=Math.max(R,L)+.18;l.push({x0:X,x1:j,z0:K,z1:et,minY:i-.2,maxY:i+2.5})};g(-9.7,-18.9,-9.7,18.9),g(9.7,-18.9,9.7,18.9),g(-9.7,18.9,9.7,18.9),g(-9.7,-18.9,-3.3,-18.9),g(3.3,-18.9,9.7,-18.9);const C=[-18.6,-11.2,-3.8,3.8,11.2,18.6];for(const D of C)for(const R of[-9.9,9.9])n.addCylinder(R,0,D,.46,.44,h+.2,12,[.9,.88,.84],.45,!1),o.addCylinder(R,0,D,.52,.52,.35,12,[.2,.52,.5],.5,!0),o.addCylinder(R,i,D,.5,.5,.22,12,[.2,.52,.5],.5,!0),u.push({x:R,z:D,r:.52,minY:0,maxY:12});const k=-10.2,y=-19;for(const D of[-1.45,1.45]){for(let X=0;X<22;X++){const j=X/22,K=(X+1)/22,et=zt(k,y,(j+K)*.5),nt=zt(0,i,K),Q=Math.abs(y-k)/22+.04;a.addBox(D,nt-.14,et,1.65,.28,Q,[.52,.55,.58],.9)}const L=Math.atan2(i,Math.abs(y-k)),E=Math.hypot(i,y-k)+.6,U=(k+y)*.5,tt=i*.5;for(const X of[-1,1]){const j=D+X*.965;n.addBox(j,tt+.22,U,.24,1.15,E,[.68,.7,.72],.4,0,L,0),o.addTube([j,.95,k+.2],[j,i+.95,y-.1],.06,8,[.03,.032,.036]),p(j,U,.28,Math.abs(y-k),0,i+1.4)}n.addBox(D,i*.34,y+1.8,1.65+.5,i*.68,3.6,[.8,.78,.74],.4),p(D,y+1.8,1.65+.5,3.6,0,i-1.2)}t.addBox(-20.2,h*.5,0,.6,h+.4,m+.8,[.92,.87,.82],.32),t.addBox(20.2,h*.5,0,.6,h+.4,m+.8,[.92,.87,.82],.32),t.addBox(0,h*.5,-28.2,f+.8,h+.4,.6,[.92,.87,.82],.32),t.addBox(0,h*.5,28.2,f+.8,h+.4,.6,[.92,.87,.82],.32),t.addBox(-15,h+.2,0,10.6,.45,m,[.86,.84,.8],.3),t.addBox(15,h+.2,0,10.6,.45,m,[.86,.84,.8],.3),t.addBox(0,h+.2,-23.5,20.6,.45,9.4,[.86,.84,.8],.3),t.addBox(0,h+.2,23.5,20.6,.45,9.4,[.86,.84,.8],.3);const N=[-21,-13,-5,3,11,19],I=[[.24,.72,.7],[.92,.46,.42],[.9,.74,.34],[.54,.48,.78]],S=ee(9090);for(let D=0;D<2;D++){const R=D*i;for(const F of[-1,1]){const L=F*19.3;N.forEach((E,U)=>{const tt=I[(U+D*2+(F>0?1:0))%I.length];t.addBox(L-F*.25,R+3.65,E,.55,1.25,6.8,[.95,.9,.85],.38),o.addBox(L-F*.55,R+3.65,E,.14,.62,5.4,tt,.5),t.addBox(L-F*.25,R+1.6,E-3.3,.55,3.2,.65,[.88,.85,.8],.4),t.addBox(L-F*.25,R+1.6,E+3.3,.55,3.2,.65,[.88,.85,.8],.4);const j=D===0&&U===2&&F===1||D===0&&U===4&&F===-1?1.55:3.05,K=R+3.05-j*.5;if(a.addBox(L+F*.08,K,E,.16,j,6,[.84,.86,.88],.55),D===0&&F===1&&(U===1||U===3)||D===0&&F===-1&&U===2||D===1&&F===1&&U===4){const Q=U%2===1?[14,4.2,3.6]:[3.2,12.5,11.5],ut=L-F*.68;s.addTube([ut,R+3.65,E-2.1],[ut,R+3.65,E+2.1],.055,6,Q),s.addTube([ut,R+3.45,E-1.6],[ut,R+3.45,E+1.6],.04,6,Q)}}),p(L-F*.1,0,1,m,R,R+4.4)}}t.addArchWall(0,i,-27.4,24,6.4,.8,12.5,.6,5.2,0,[.94,.89,.83],.35,!1,14),t.addArchWall(0,0,27.4,24,h,.8,11,3.8,5.4,0,[.94,.89,.83],.35,!1,14),s.addTube([-4.4,i+4.5,-18.6],[4.4,i+4.5,-18.6],.065,6,[13.5,5,4.2]),s.addTube([-3.8,i+4.25,-18.6],[3.8,i+4.25,-18.6],.05,6,[3,11.5,11]);const w=10,c=3.8,d=14;for(let D=-19;D<=19.01;D+=3.8)for(let R=0;R<d;R++){const F=R/d*Math.PI,L=(R+1)/d*Math.PI,E=[-Math.cos(F)*w,h+Math.sin(F)*c,D],U=[-Math.cos(L)*w,h+Math.sin(L)*c,D];o.addTube(E,U,.13,6,[.84,.86,.88]);const tt=[-Math.cos(F)*(w-.55),h+Math.sin(F)*(c-.55),D],X=[-Math.cos(L)*(w-.55),h+Math.sin(L)*(c-.55),D];o.addTube(tt,X,.075,6,[.22,.5,.5]),R%2===0&&o.addTube(E,X,.045,5,[.68,.72,.74])}for(let D=1;D<d;D+=2){const R=D/d*Math.PI,F=-Math.cos(R)*w,L=h+Math.sin(R)*c;o.addTube([F,L,-19],[F,L,19],.085,6,[.78,.81,.83])}for(let D=-17.1;D<=17.1;D+=3.8)if(!(Math.abs(D)<9.5||S()<.45))for(const F of[-1,1]){const L=F*7.8;t.addBox(L,h+1.85,D,3.6,.12,3.55,[.82,.84,.82],.4,0,0,-F*.48)}[[-6.2,-7.2],[6.2,-7.2],[-6.2,7.6],[6.2,7.6],[-6.5,15.8],[6.5,15.8],[-12.8,13.5],[12.8,-13.5]].forEach(([D,R],F)=>{const L=F>=6,E=L?i:0,U=L?1.05:1.45;n.addCylinder(D,E,R,U,U+.08,.72,10,[.82,.78,.74],.55,!0),n.addCylinder(D,E+.66,R,U-.14,U-.14,.08,10,[.06,.045,.032],.8,!0),n.addCylinder(D,E+.66,R,.16,.1,.58,8,[.09,.065,.042],1,!0),bo(r,D,E+.92,R,400+F*37,L?.85:1.18),u.push({x:D,z:R,r:U+.12,minY:E,maxY:E+2.5})});const M=[[-7.4,0,Math.PI*.5],[7.4,0,Math.PI*.5],[-7.4,11.8,Math.PI*.5],[7.4,11.8,Math.PI*.5],[0,12.2,0]];for(const[D,R,F]of M)n.addBox(D,.22,R,2.3,.44,.72,[.8,.76,.7],.6,F),o.addBox(D,.47,R,2.35,.08,.76,[.22,.11,.06],.8,F),Math.abs(F)>.5?p(D,R,.8,2.4,0,1):p(D,R,2.4,.8,0,1);const z=[[-5,21.8],[0,22.8],[5,21.8],[-3.2,25],[3.2,25]];for(const[D,R]of z){o.addCylinder(D,0,R,.34,.08,.74,8,[.06,.24,.24],.8,!0),t.addCylinder(D,.74,R,.68,.68,.06,12,[.88,.84,.78],.8,!0),u.push({x:D,z:R,r:.75,minY:0,maxY:1.4});for(let F=0;F<3;F++){const L=F*2.15+D*.3,E=D+Math.cos(L)*.95,U=R+Math.sin(L)*.95;o.addBox(E,.44,U,.42,.06,.42,[.58,.18,.16],.9,L),o.addBox(E+Math.cos(L)*.18,.68,U+Math.sin(L)*.18,.06,.48,.42,[.58,.18,.16],.9,L),o.addCylinder(E,0,U,.04,.04,.44,6,[.12,.13,.15])}}n.addBox(-4.6,.95,14.5,1.4,1.9,.42,[.76,.74,.7],.5,.25),s.addBox(-4.6,1.25,14.5,1.15,.95,.45,[5.5,7.2,6.8],.5,.25),p(-4.6,14.5,1.5,.7,0,2.2);const T=Mo(b-.22,x),B={minX:-18.5,maxX:18.5,minZ:-26.5,maxZ:26.5};function H(D,R,F=0){const L=D>=-2.35&&D<=-.55&&R>=y-.5&&R<=k+.5,E=D>=.55&&D<=2.35&&R>=y-.5&&R<=k+.5;if(L||E){const tt=Qt((k-R)/(k-y),0,1);return{y:zt(0,i,tt),surface:"metal"}}const U=Math.abs(D)>=9.6||Math.abs(R)>=18.8;return F>2.6&&U?{y:i,surface:"tile"}:{y:0,surface:"tile"}}function V(D,R){return Math.hypot(D,R)<b-.3?{y:.12,nx:0,ny:1,nz:0}:{y:0,nx:0,ny:1,nz:0}}return{id:"mall",worldSize:64,waterY:x,waterGeo:T,vistas:Xe,meshes:[{key:"terrazzo",arrays:e.toArrays(),material:"terrazzo",bakeAlbedo:[.46,.43,.37],castShadow:!0,isFloor:!0},{key:"plaster",arrays:t.toArrays(),material:"plaster",bakeAlbedo:[.52,.43,.36],castShadow:!0},{key:"shutter",arrays:a.toArrays(),material:"shutter",bakeAlbedo:[.36,.38,.4],castShadow:!0},{key:"concrete",arrays:n.toArrays(),material:"concrete",bakeAlbedo:[.42,.4,.36],castShadow:!0},{key:"accent",arrays:o.toArrays(),material:"accent",bakeAlbedo:[.24,.38,.38],castShadow:!0},{key:"emissive",arrays:s.toArrays(),material:"emissive",bakeAlbedo:[10,6,5.5],emissive:!0,castShadow:!1},{key:"palms",arrays:r.toArrays(),material:"palm",bakeAlbedo:[.1,.22,.08],foliage:!0,transmittance:.56,castShadow:!0}],navigation:{bounds:B,getGroundInfo:H,collide:(D,R,F,L)=>Te(D,R,F,L,l,u,B)},bakeEnv:{worldSize:64,waterY:x,sunDir:[.44,.62,-.65],sunColor:[18.5,13.5,8.2],skyZenith:[.32,.54,.92],skyHorizon:[1.35,1.02,.72],skyMie:[1,.76,.44],skyScale:1.15,probeMin:[-20,.4,-27.5],probeMax:[20,11.2,27.5],probeDims:[32,12,32],previewCam:[0,1.65,17.5],previewLook:[0,4.2,-10],floorClearance:.08,sppFloor:48,sppProbe:84,envFlags:1},skyConfig:{sunDir:[.44,.62,-.65],sunColor:[12.5,9,5.2],skyZenith:[.22,.46,.88],skyHorizon:[1.26,.92,.6],skyMie:[1,.72,.4],sunDiscColor:[13,9.4,5.2],skyScale:.92,fogCool:[.055,.075,.082],fogWarm:[.48,.36,.22],fogDensity:.0024,shadowExtent:26,shadowFocusDist:10,volumetricColor:[1.06,.82,.5],volumetricIntensity:.3,exposureBase:.78},floorGridFn:V}}function Mo(e,t){const n=[0,t,0],o=[.42],s=[0,0],r=[];for(let f=0;f<=24;f++){const m=f/24*Math.PI*2;n.push(Math.cos(m)*e,t,Math.sin(m)*e),o.push(.28),s.push(0,0)}for(let f=1;f<=24;f++)r.push(0,f+1,f);const l=n.length/3,u=-1.8,p=7.8;n.push(u,.015,p),o.push(.14),s.push(0,0);for(let f=0;f<=18;f++){const m=f/18*Math.PI*2,i=2.1+.45*Math.sin(m*3+.7)+.25*Math.cos(m*2);n.push(u+Math.cos(m)*i,.015,p+Math.sin(m)*i*.75),o.push(.01),s.push(0,0)}for(let f=1;f<=18;f++)r.push(l,l+f+1,l+f);return{positions:new Float32Array(n),depths:new Float32Array(o),flows:new Float32Array(s),indices:new Uint32Array(r)}}const je=[{id:"dancefloor",name:"The Velvet Floor",subtitle:"Polished black marble mirroring crimson arches, amber bar glow, and the mirror ball",pos:[0,10.2],startY:0,lookAt:[0,2.3,-12]},{id:"bar",name:"Amber Bar",subtitle:"Empty after-hours marble counter lined with backlit amber glass tiers",pos:[-5.8,-9.6],startY:0,lookAt:[3.2,2,-14.8]},{id:"alcoves",name:"Crimson Alcoves",subtitle:"Curved diamond-tufted velvet banquettes beneath magenta neon coves",pos:[-4.5,2.5],startY:0,lookAt:[-12.8,1.8,-3.5]},{id:"cabana",name:"Private Cabana",subtitle:"Inside a draped velvet sanctuary gazing across the empty reflections",pos:[12.4,-3.8],startY:.34,lookAt:[-2,2.2,-1.5]},{id:"djstage",name:"DJ Stage",subtitle:"From the fluted walnut console overlooking the silent neon lounge",pos:[0,13.8],startY:.68,lookAt:[0,2.6,-8]}];function yo(){const e=new ht,t=new ht,a=new ht,n=new ht,o=new ht,s=new ht,r=new ht,l=[],u=[],p=(S,w,c,d,v=0,M=6)=>{l.push({x0:S-c*.5,x1:S+c*.5,z0:w-d*.5,z1:w+d*.5,minY:v,maxY:M})},f=34,m=36,i=5.4,h=.34,x=.012;e.addBox(0,-.15,0,f,.3,m,[.42,.4,.44],.42),n.addBox(-12.1,h*.5,0,9.8,h,23,[.95,.9,.92],.52),n.addBox(12.1,h*.5,0,9.8,h,23,[.95,.9,.92],.52);for(const S of[-1,1]){const w=S*7.2;o.addBox(w,h-.02,0,.12,.04,23,[.85,.68,.36],.8),o.addBox(w-S*.36,h*.48,0,.34,.17,23,[.22,.18,.2],.8),s.addTube([w-S*.04,h-.06,-11],[w-S*.04,h-.06,11],.028,6,[12,2.2,6.2])}a.addBox(-17.2,i*.5,0,.5,i+.4,m+.8,[.9,.86,.84],.4),a.addBox(17.2,i*.5,0,.5,i+.4,m+.8,[.9,.86,.84],.4),a.addBox(0,i*.5,-18.2,f+.8,i+.4,.5,[.9,.86,.84],.4),a.addBox(0,i*.5,18.2,f+.8,i+.4,.5,[.9,.86,.84],.4),a.addBox(-11.5,i+.2,0,11.4,.4,m,[.35,.3,.32],.35),a.addBox(11.5,i+.2,0,11.4,.4,m,[.35,.3,.32],.35),a.addBox(0,i+.2,-12,12.2,.4,12.4,[.35,.3,.32],.35),a.addBox(0,i+.2,12,12.2,.4,12.4,[.35,.3,.32],.35),a.addBox(0,6.35,0,12.4,.3,12.4,[.28,.24,.28],.35),a.addBox(-5.9,5.85,0,.3,.95,12.2,[.42,.34,.36],.4),a.addBox(5.9,5.85,0,.3,.95,12.2,[.42,.34,.36],.4),a.addBox(0,5.85,-5.9,12.2,.95,.3,[.42,.34,.36],.4),a.addBox(0,5.85,5.9,12.2,.95,.3,[.42,.34,.36],.4);const b=5.56;s.addTube([-5.55,b,-5.55],[5.55,b,-5.55],.065,6,[15.5,2.6,8.2]),s.addTube([5.55,b,-5.55],[5.55,b,5.55],.065,6,[15.5,2.6,8.2]),s.addTube([5.55,b,5.55],[-5.55,b,5.55],.065,6,[5.5,3.6,16.5]),s.addTube([-5.55,b,5.55],[-5.55,b,-5.55],.065,6,[15.5,2.6,8.2]);for(const S of[-1,1]){const w=S*11.4;s.addTube([w,i-.08,-9.5],[w,i-.08,9.5],.055,6,[14,4.2,6.8]);for(const c of[-6.4,6.4])a.addCylinder(S*6.5,0,c,.44,.44,i,14,[.92,.88,.84],.55,!1),o.addCylinder(S*6.5,0,c,.5,.5,.26,14,[.85,.68,.36],.6,!0),o.addCylinder(S*6.5,i-.24,c,.5,.5,.24,14,[.85,.68,.36],.6,!0),s.addTube([S*6.02,1.4,c],[S*6.02,4,c],.04,6,[15,8.2,2.8]),u.push({x:S*6.5,z:c,r:.52,minY:0,maxY:6})}a.addBox(0,.54,-13.6,12.2,1.08,.92,[.92,.88,.84],.5),e.addBox(0,1.11,-13.6,12.6,.08,1.18,[.95,.92,.9],.6),o.addTube([-6,.22,-13.02],[6,.22,-13.02],.028,6,[.88,.72,.38]),s.addTube([-5.8,1.02,-13.06],[5.8,1.02,-13.06],.042,6,[16.5,9.2,2.6]),p(0,-13.6,12.6,1.25,0,2.5);for(let S=-3;S<=3;S++){const w=S*1.65,c=-12.35;o.addCylinder(w,0,c,.22,.04,.72,10,[.85,.68,.36],.8,!0),t.addCylinder(w,.72,c,.24,.25,.12,12,[.96,.88,.9],1.2,!0),u.push({x:w,z:c,r:.3,minY:0,maxY:1.2})}a.addBox(0,.45,-17.2,12.6,.9,.85,[.86,.82,.8],.45),s.addBox(0,2.45,-17.78,10.6,2.95,.08,[13.5,7.6,2.4],.4);const A=ee(7711);for(let S=0;S<3;S++){const w=1.25+S*.78;o.addBox(0,w,-17.42,10.6,.05,.42,[.88,.7,.36],.8);for(let c=0;c<13;c++){const d=-4.8+c*.8+(A()-.5)*.14,v=.28+A()*.18,M=.048+A()*.022,z=[[.16,.48,.22],[.72,.36,.1],[.58,.14,.24],[.24,.28,.56]],T=z[Math.floor(A()*z.length)];o.addCylinder(d,w+.03,-17.38,M,M*.92,v*.65,8,T,1,!0),o.addCylinder(d,w+.03+v*.65,-17.38,M*.36,M*.32,v*.35,8,T,1,!0)}}a.addBox(0,4.15,-13.6,12.6,.32,1.5,[.76,.72,.7],.45),s.addTube([-5.8,3.96,-13.6],[5.8,3.96,-13.6],.045,6,[16,9.8,3.5]);const g=[-3.8,3.8];for(const S of[-1,1]){for(const w of g){const c=S*9.8,d=S<0?Math.PI*.55:-Math.PI*.45,v=S<0?Math.PI*1.45:Math.PI*.45;t.addCurvedBanquette(c,h,w,1.45,2.25,.46,1.18,d,v,14,[.98,.9,.92],.9),o.addCylinder(c-S*.15,h,w,.28,.06,.56,10,[.85,.68,.36],.8,!0),e.addCylinder(c-S*.15,h+.56,w,.72,.72,.05,14,[.95,.95,.98],.8,!0),s.addCylinder(c-S*.15,h+.61,w,.065,.055,.22,8,[16.5,9.6,3.2],1,!0),u.push({x:c-S*.15,z:w,r:.78,minY:h,maxY:2}),u.push({x:c+S*1.65,z:w,r:.75,minY:h,maxY:2})}a.addArchWall(S*12.6,h,-3.8,6.8,i-h,.45,3.6,2.5,1.45,Math.PI*.5,[.86,.82,.8],.45,!1,12),a.addArchWall(S*12.6,h,3.8,6.8,i-h,.45,3.6,2.5,1.45,Math.PI*.5,[.86,.82,.8],.45,!1,12),t.addBox(S*14.8,h+2.4,0,4.4,4.8,.36,[.9,.82,.86],.6),p(S*14.8,0,4.4,.45,0,5.5);for(const w of g){t.addDrapedCurtain(S*12.32,w-1.95,S*12.32,w-1.05,i-.15,h+.02,5,.09,[.84,.16,.24],.7),t.addDrapedCurtain(S*12.32,w+1.05,S*12.32,w+1.95,i-.15,h+.02,5,.09,[.84,.16,.24],.7);const c=S*15.1;t.addBox(S*16.75,h+1.85,w,.24,3.7,5.2,[.96,.88,.9],.75),t.addCylinder(c,h,w,1.38,1.42,.46,18,[.94,.84,.88],.85,!0),t.addCylinder(c+S*.72,h+.46,w-.45,.22,.22,.58,10,[.64,.18,.34],1,!0),t.addCylinder(c+S*.72,h+.46,w+.45,.22,.22,.58,10,[.64,.18,.34],1,!0),u.push({x:c,z:w,r:1.45,minY:h,maxY:2});const v=S<0&&w<0||S>0&&w>0?[15,2.8,7.6]:[6.5,3.2,16];s.addTube([S*16.52,h+3.85,w-2.2],[S*16.52,h+3.85,w+2.2],.055,6,v),p(S*12.6,w-2.65,.55,1.5,0,5.5),p(S*12.6,w+2.65,.55,1.5,0,5.5)}}const C=.68;n.addBox(0,C*.5,14.8,11.4,C,6.2,[.92,.86,.9],.5),o.addBox(0,C-.02,11.72,11.4,.05,.1,[.85,.68,.36],.8),a.addBox(0,C+.58,12.6,3.6,1.16,.92,[.94,.9,.86],.55),e.addBox(0,C+1.18,12.6,3.7,.06,1.02,[.92,.92,.96],.6),s.addTube([-1.65,C+.96,12.1],[1.65,C+.96,12.1],.04,6,[6.5,3.6,17]),s.addTube([-1.65,C+.25,12.1],[1.65,C+.25,12.1],.035,6,[15.5,2.4,8]),p(0,12.6,3.7,1.05,C,C+2.2);for(const S of[-4.4,4.4])a.addBox(S,C+1.45,13.8,1.05,2.9,.95,[.16,.15,.18],.6),o.addCylinder(S,C+.8,13.3,.34,.34,.06,14,[.35,.3,.28],1,!0),p(S,13.8,1.1,1,C,C+3.2);for(let S=-3;S<=3;S++){const w=S*1.15,c=3.2-Math.abs(S)*.42,d=Math.abs(S)%2===0?[16,2.8,8.8]:[5.8,3.8,16.5];s.addTube([w,C+.55,17.65],[w,C+.55+c,17.65],.048,6,d)}o.addCylinder(0,4.95,0,.03,.03,1.35,8,[.75,.72,.68],1),r.addFacetedSphere(0,0,0,.52,12,22,[.98,.96,1]);const k=So(x),y={minX:-16.2,maxX:16.2,minZ:-16.5,maxZ:16.6};function N(S,w){return w>=11.6&&Math.abs(S)<=5.7?{y:C,surface:"carpet"}:Math.abs(S)>=7.1&&Math.abs(w)<=11.5?{y:h,surface:"carpet"}:{y:0,surface:"marble"}}function I(S,w){return{y:N(S,w).y,nx:0,ny:1,nz:0}}return{id:"club",worldSize:40,waterY:x,waterGeo:k,isMirrorFloor:!0,mirrorBallPos:[0,4.55,0],vistas:je,meshes:[{key:"marble",arrays:e.toArrays(),material:"marble",bakeAlbedo:[.16,.15,.17],castShadow:!0,isFloor:!0},{key:"velvet",arrays:t.toArrays(),material:"velvet",bakeAlbedo:[.32,.06,.1],castShadow:!0},{key:"walnut",arrays:a.toArrays(),material:"walnut",bakeAlbedo:[.22,.15,.11],castShadow:!0},{key:"carpet",arrays:n.toArrays(),material:"carpet",bakeAlbedo:[.2,.14,.18],castShadow:!0,isFloor:!0},{key:"brass",arrays:o.toArrays(),material:"brass",bakeAlbedo:[.55,.44,.24],castShadow:!0},{key:"emissive",arrays:s.toArrays(),material:"emissive",bakeAlbedo:[14,4.5,8],emissive:!0,castShadow:!1},{key:"mirrorball",arrays:r.toArrays(),material:"mirrorball",bakeAlbedo:[.85,.85,.9],castShadow:!1,dynamicSpinPos:[0,4.55,0]}],navigation:{bounds:y,getGroundInfo:N,collide:(S,w,c,d)=>Te(S,w,c,d,l,u,y)},bakeEnv:{worldSize:40,waterY:x,sunDir:[0,1,0],sunColor:[0,0,0],skyZenith:[0,0,0],skyHorizon:[0,0,0],skyMie:[0,0,0],skyScale:0,probeMin:[-16.6,.4,-17.4],probeMax:[16.6,5.2,17.4],probeDims:[32,10,32],previewCam:[0,1.65,10.2],previewLook:[0,2.3,-12],floorClearance:.08,sppFloor:56,sppProbe:96,envFlags:1},skyConfig:{sunDir:[.18,.94,-.28],sunColor:[1.35,.58,.95],skyZenith:[.02,.01,.03],skyHorizon:[.04,.015,.04],skyMie:[.06,.02,.05],sunDiscColor:[0,0,0],skyScale:.2,fogCool:[.014,.005,.02],fogWarm:[.048,.014,.032],fogDensity:.0032,shadowExtent:18,shadowFocusDist:4,volumetricColor:[.85,.28,.56],volumetricIntensity:.1,exposureBase:.92,indoorClubLights:!0},floorGridFn:I}}function So(e){const t=new Float32Array([-7.1,e,-13.1,7.1,e,-13.1,7.1,e,11.6,-7.1,e,11.6]),a=new Float32Array([.45,.45,.45,.45]),n=new Float32Array([0,0,0,0,0,0,0,0]),o=new Uint32Array([0,2,1,0,3,2]);return{positions:t,depths:a,flows:n,indices:o}}const $e=[{id:"aldwych",name:"Aldwych Street",subtitle:"Rain-slicked cobbles and shattered Victorian brick facades toward the smoky sunrise",pos:[.4,19.5],startY:0,lookAt:[-.4,3.8,-16]},{id:"church",name:"St. Jude's Ruin",subtitle:"Dawn sunbeams pouring through three roofless Victorian Gothic lancet arches",pos:[-1.2,-9.8],startY:0,lookAt:[0,5.2,-23.5]},{id:"kiosk",name:"The Red Kiosk",subtitle:"An intact K6 telephone box and sandbag bunker beside a rainwater mirror puddle",pos:[3.2,11.2],startY:0,lookAt:[-5.6,1.8,5.2]},{id:"hearth",name:"Ember Hearth",subtitle:"Smoldering charred timber casting warm amber GI across soot-blackened masonry",pos:[1.8,-1],startY:0,lookAt:[8.8,1.5,-5.8]},{id:"rubble",name:"High Rubble Rise",subtitle:"Atop the fallen brick embankment overlooking the quiet morning street",pos:[-6.8,-1.8],startY:1.55,lookAt:[2.5,2.8,12]}];function Co(e,t,a,n,o,s,r=0){const l=Math.cos(r),u=Math.sin(r),p=(m,i,h)=>[n+m*l+h*u,o+i,s-m*u+h*l];t.addBox(...p(0,.06,0),1.06,.12,1.06,[.22,.21,.2],.8,r);const f=[.46,.012,.012];for(const m of[-.42,.42])for(const i of[-.42,.42])e.addBox(...p(m,1.18,i),.11,2.12,.11,f,.8,r);e.addBox(...p(0,.34,0),.92,.46,.92,f,.8,r),e.addBox(...p(0,2.14,0),.96,.28,.96,f,.8,r),e.addBox(...p(0,2.34,0),.88,.16,.88,f,.8,r),e.addBox(...p(0,2.45,0),.66,.1,.66,f,.8,r);for(let m=0;m<3;m++){const i=.85+m*.38;t.addBox(...p(0,i,0),.88,.03,.88,[.45,.42,.36],1,r)}a.addBox(...p(0,1.28,0),.78,1.48,.78,[.05,.06,.06],.9,r)}function To(e,t,a,n,o,s=0){const r=a+Math.sin(s)*4.4,l=n+Math.cos(s)*4.4,u=[.022,.024,.028];e.addCylinder(a,n,o,.18,.11,1.15,8,u,.8,!0),e.addTube([a,n+1,o],[r,l,o],.055,8,u),e.addTube([r-.35,l-.35,o],[r+.35,l-.35,o],.024,6,u),e.addCylinder(r,l,o,.16,.22,.42,6,u,1,!1),e.addCylinder(r,l+.42,o,.26,.03,.24,6,u,1,!0),t.addCylinder(r,l+.04,o,.12,.16,.34,6,[.36,.35,.32],1,!0)}function Po(){const e=new ht,t=new ht,a=new ht,n=new ht,o=new ht,s=new ht,r=new ht,l=new ht,u=[],p=[],f=[],m=(w,c,d,v,M=0,z=16)=>{u.push({x0:w-d*.5,x1:w+d*.5,z0:c-v*.5,z1:c+v*.5,minY:M,maxY:z})},i=.018;e.addBox(0,-.15,0,56,.3,66,[.92,.9,.92],.46),o.addBox(-11.5,.07,4,11.4,.14,52,[.64,.62,.6],.42),o.addBox(11.5,.07,4,11.4,.14,52,[.64,.62,.6],.42),o.addArchWall(-4.6,0,-24.5,4.6,13,1,2.7,1.6,6.2,0,[.68,.64,.6],.32,!0,14),o.addArchWall(0,0,-24.5,5.2,14.4,1,3.2,1.8,7.6,0,[.7,.66,.62],.32,!0,14),o.addArchWall(4.6,0,-24.5,4.6,13,1,2.7,1.6,6.2,0,[.68,.64,.6],.32,!0,14),o.addBox(-7.4,6.2,-24.5,1.4,12.4,1.3,[.62,.59,.56],.35),o.addBox(7.4,5.4,-24.5,1.4,10.8,1.3,[.62,.59,.56],.35),m(0,-24.5,16.5,1.5,0,15);for(const w of[-1,1]){const c=w*7.6;o.addArchWall(c,0,-21.2,5.6,10.2,.9,3.2,1.5,4.8,Math.PI*.5,[.64,.6,.57],.34,!0,12),o.addArchWall(c,0,-15.8,5.4,8.2,.9,3,1.4,4,Math.PI*.5,[.6,.56,.54],.34,!0,12),m(c,-18.5,1.2,11.5,0,12)}s.addTube([-7.4,8.6,-21],[1.2,1.4,-22.2],.16,6,[.026,.02,.015]),s.addTube([7.4,7.2,-16.8],[.8,.25,-18.4],.15,6,[.022,.017,.013]),s.addTube([-7.2,7.6,-15.5],[-2.5,8.8,-15.5],.14,6,[.028,.021,.016]),o.addBox(0,.45,-22.4,3.4,.9,1.25,[.66,.63,.58],.5),m(0,-22.4,3.5,1.35,0,2);const h=ee(1940),x=[[-9.5,8.2,3,2,!0],[-1,8.4,2,3,!1],[7.6,8.4,3,3,!0],[16.4,8.8,3,2,!1]];for(const w of[-1,1]){const c=w*9.4,d=w*16.5;for(let v=0;v<x.length;v++){const[M,z,T,B,H]=x[v],V=Math.max(T,B)*3.45,D=[.84-v*.03,.78-v*.03,.74-v*.02];if(t.addBox(w*13,V*.44,M-z*.5,7.2,V*.88,.52,[.76,.7,.66],.42),t.addBox(w*13,V*.4,M+z*.5,7.2,V*.8,.52,[.74,.68,.65],.42),t.addBox(d,V*.36,M,.65,V*.72,z,[.72,.66,.62],.42),w===1&&v===0||w===-1&&v===1){t.addBox(c,3.6,M-z*.38,.75,7.2,2.1,D,.42),t.addBox(c,2.4,M+z*.38,.75,4.8,2,D,.42);for(let L=0;L<6;L++){const E=M-2.6+L*1.05,U=2.6+h()*3;s.addTube([c,3.55,E],[c+w*U,3.55-h()*.9,E+(h()-.5)*.5],.1,6,[.024,.018,.014]),L%2===0&&s.addTube([c+w*.4,6.4,E],[c+w*4.8,4.8+h()*1.4,E],.11,6,[.02,.015,.012])}m(c+w*2.2,M,4.5,z,0,12)}else{t.addArchWall(c,0,M-z*.24,z*.48,3.6,.72,2.2,2.1,.85,Math.PI*.5,D,.42,!1,10),t.addArchWall(c,0,M+z*.24,z*.48,3.6,.72,2.2,2.1,.85,Math.PI*.5,D,.42,!1,10),o.addBox(c-w*.08,3.62,M,.88,.24,z+.1,[.72,.69,.64],.55),t.addArchWall(c,3.7,M-z*.24,z*.48,3.4,.68,1.55,1.9,.65,Math.PI*.5,D,.42,!1,8),t.addArchWall(c,3.7,M+z*.24,z*.48,3.4,.68,1.55,1.9,.65,Math.PI*.5,D,.42,!1,8),o.addBox(c-w*.08,7.12,M,.86,.22,z+.08,[.68,.65,.6],.55),T>=3&&t.addArchWall(c,7.2,M-z*.24,z*.48,3.2,.62,1.45,1.7,.6,Math.PI*.5,D,.42,!1,8),B>=3&&!H&&t.addArchWall(c,7.2,M+z*.24,z*.48,2.8,.62,1.45,1.5,.55,Math.PI*.5,D,.42,!1,8);for(let L=0;L<5;L++){const E=M-z*.38+L*(z*.19),U=7.3+(L%2===0?2.6:1.1);s.addTube([c,U,E],[c+w*4.5,U+1.8-h()*1.2,E+(h()-.5)*.4],.09,6,[.022,.017,.013])}m(c,M,1.2,z,0,14)}}}a.addRubbleMound(0,0,26.2,9.5,4.2,2.3,1941,[.85,.8,.78],.5),t.addArchWall(-6.5,0,26.5,9,9.2,.9,3,2.5,1.2,0,[.76,.7,.66],.4),t.addArchWall(6.5,0,26.5,9,8,.9,3,2.2,1.1,0,[.74,.68,.64],.4);const b=[{cx:-6.8,cz:-1.8,rx:4.4,rz:4.6,h:1.65,seed:101,walkable:!0},{cx:6.9,cz:-8.6,rx:3.4,rz:3.6,h:1.25,seed:202,walkable:!0},{cx:-5.8,cz:-13.2,rx:3.2,rz:3,h:1.15,seed:303,walkable:!0},{cx:5.8,cz:4.4,rx:2.9,rz:3.2,h:1.05,seed:404,walkable:!0},{cx:-6.4,cz:13.8,rx:3.2,rz:2.8,h:.95,seed:505,walkable:!0}];for(const w of b)a.addRubbleMound(w.cx,0,w.cz,w.rx,w.rz,w.h,w.seed,[.92,.88,.85],.52),f.push(w);for(let w=0;w<36;w++){const c=(h()<.5?-1:1)*(3.8+h()*4.2),d=-18+h()*38,v=.12+h()*.24;a.addBox(c,v*.5,d,.28+h()*.35,v,.22+h()*.32,[.85,.8,.76],.9,h()*3.14)}const A=8.4,g=-6;a.addRubbleMound(A,0,g,2.6,2.4,.85,777,[.18,.15,.14],.6),l.addBox(A-.55,.26,g+.2,1.35,.2,1.2,[11.5,2.1,.32],.8,.35),l.addTube([A-1,.36,g-.25],[A+.05,.28,g+.65],.07,6,[13.5,3,.45]),s.addTube([A-1.25,.58,g+.75],[A+.55,.24,g-.55],.12,6,[.022,.016,.013]),s.addTube([A-.95,.24,g-.55],[A+.35,.52,g+.55],.1,6,[.02,.015,.012]),p.push({x:A-.4,z:g,r:1.65,minY:0,maxY:2.5}),Co(r,o,e,-5.6,.14,5.4,.18),m(-5.6,5.4,1.18,1.18,0,2.8);const C=[[-7.3,8.4,1.35,1.15,3.8,.04],[7.2,10.6,1.35,1.2,4.2,-.06],[7.2,-1.8,1.4,1.05,3.4,.08],[-4.8,-19.2,2.8,.95,1.2,.12]];for(const[w,c,d,v,M,z]of C)n.addBox(w,v*.5,c,d,v,M,[.76,.72,.66],.72,z),n.addBox(w,v+.22,c,d*.84,.44,M*.92,[.72,.68,.62],.72,z),m(w,c,d+.1,M+.1,0,v+.8);const k=[[-5.8,14.5,0],[5.8,13.8,-.14],[-5.8,-6.4,.07],[5.8,.8,0]];for(const[w,c,d]of k)To(r,o,w,.14,c,d),p.push({x:w,z:c,r:.24,minY:0,maxY:5});for(const[w,c]of[[-5.7,2.4],[-5.7,9.8],[5.7,6.2],[5.7,-4.5]])r.addCylinder(w,.14,c,.12,.09,.92,8,[.022,.024,.028],1,!0),p.push({x:w,z:c,r:.18,minY:0,maxY:1.2});s.addBox(-2.2,.82,13.4,2.4,.18,.09,[.14,.1,.06],.8,.28),s.addBox(-2.2,.52,13.4,2.2,.12,.07,[.22,.18,.13],.8,.28),s.addTube([-3.1,0,13],[-2.9,.9,13.15],.045,6,[.08,.06,.04]),s.addTube([-1.3,0,13.8],[-1.5,.9,13.65],.045,6,[.08,.06,.04]);const y=ko(i),N={minX:-8.6,maxX:8.6,minZ:-23,maxZ:23};function I(w,c){let d=Math.abs(w)>=5.75&&c>-14?.14:0,v=Math.abs(w)>=5.75?"stone":"cobble";for(const M of f){const z=(w-M.cx)/M.rx,T=(c-M.cz)/M.rz,B=z*z+T*T;if(B<1){const H=M.h*Math.pow(1-B,1.35);H>d&&(d=H,v="gravel")}}return d<.05&&(Math.hypot((w-.6)/3.4,(c-7.8)/4.8)<1||Math.hypot((w+1.2)/3.2,(c+4.8)/4.4)<1||Math.hypot((w-.4)/2.6,(c+15.8)/3.2)<1)&&(v="water"),{y:d,surface:v}}function S(w,c){return{y:I(w,c).y,nx:0,ny:1,nz:0}}return{id:"london",worldSize:64,waterY:i,waterGeo:y,vistas:$e,meshes:[{key:"cobbles",arrays:e.toArrays(),material:"cobbles",bakeAlbedo:[.16,.16,.17],castShadow:!0,isFloor:!0},{key:"brick",arrays:t.toArrays(),material:"brick",bakeAlbedo:[.24,.14,.11],castShadow:!0},{key:"rubble",arrays:a.toArrays(),material:"rubble",bakeAlbedo:[.26,.21,.18],castShadow:!0,isFloor:!0},{key:"sandbag",arrays:n.toArrays(),material:"sandbag",bakeAlbedo:[.34,.29,.22],castShadow:!0},{key:"stone",arrays:o.toArrays(),material:"stone",bakeAlbedo:[.36,.34,.31],castShadow:!0},{key:"timber",arrays:s.toArrays(),material:"timber",bakeAlbedo:[.05,.04,.035],castShadow:!0},{key:"rediron",arrays:r.toArrays(),material:"rediron",bakeAlbedo:[.38,.1,.09],castShadow:!0},{key:"emissive",arrays:l.toArrays(),material:"emissive",bakeAlbedo:[15,4.5,1.2],emissive:!0,castShadow:!1}],navigation:{bounds:N,getGroundInfo:I,collide:(w,c,d,v)=>Te(w,c,d,v,u,p,N)},bakeEnv:{worldSize:64,waterY:i,sunDir:[.06,.28,-.958],sunColor:[18.5,9.6,4],skyZenith:[.22,.32,.48],skyHorizon:[1.38,.72,.36],skyMie:[1.15,.58,.22],skyScale:1.05,probeMin:[-14,.3,-25],probeMax:[14,13.5,25],probeDims:[30,12,34],previewCam:[.4,1.65,19.5],previewLook:[-.4,3.8,-16],floorClearance:.1,sppFloor:48,sppProbe:84,envFlags:0},skyConfig:{sunDir:[.06,.28,-.958],sunColor:[12.5,6.4,2.6],skyZenith:[.12,.19,.34],skyHorizon:[1.18,.56,.26],skyMie:[1.05,.5,.18],sunDiscColor:[14,7.2,2.8],skyScale:.88,fogCool:[.048,.058,.078],fogWarm:[.54,.28,.12],fogDensity:.0044,shadowExtent:28,shadowFocusDist:12,volumetricColor:[1.12,.58,.24],volumetricIntensity:.34,exposureBase:.84},floorGridFn:S}}function ko(e){const t=[{cx:.6,cz:7.8,rx:3.3,rz:4.6,seed:1.1},{cx:-1.2,cz:-4.8,rx:3.1,rz:4.2,seed:2.7},{cx:.4,cz:-15.8,rx:2.5,rz:3,seed:4.3}],a=[],n=[],o=[],s=[];for(const r of t){const l=a.length/3;a.push(r.cx,e,r.cz),n.push(.24),o.push(0,0);const u=22;for(let p=0;p<=u;p++){const f=p/u*Math.PI*2,m=.84+.16*Math.sin(f*3+r.seed)+.1*Math.cos(f*5-r.seed);a.push(r.cx+Math.cos(f)*r.rx*m,e,r.cz+Math.sin(f)*r.rz*m),n.push(.008),o.push(0,0)}for(let p=1;p<=u;p++)s.push(l,l+p+1,l+p)}return{positions:new Float32Array(a),depths:new Float32Array(n),flows:new Float32Array(o),indices:new Uint32Array(s)}}async function ae(e=()=>{},t="./media/baked"){e("Loading C++ path-traced lightmaps",.15);const[a,n]=await Promise.all([fetch(`${t}/terrain_gi.bin`),fetch(`${t}/probes_sh.bin`)]);if(!a.ok)throw new Error(`Failed to fetch ${t}/terrain_gi.bin (${a.status})`);if(!n.ok)throw new Error(`Failed to fetch ${t}/probes_sh.bin (${n.status})`);const[o,s]=await Promise.all([a.arrayBuffer(),n.arrayBuffer()]);e("Uploading HDR irradiance volumes",.35);const r=new DataView(o);if(r.getUint32(0,!0)!==826885972)throw new Error("Invalid terrain_gi.bin magic");const u=r.getUint32(4,!0),p=r.getUint32(8,!0),f=u*p*4,m=new Uint16Array(o,16,f),i=new Uint8Array(o,16+f*2,u*p*4),h=new re(m,u,p,_t,Kt);h.magFilter=Pt,h.minFilter=Pt,h.wrapS=At,h.wrapT=At,h.generateMipmaps=!1,h.flipY=!1,h.needsUpdate=!0;const x=new re(i,u,p,_t,Ie);x.magFilter=Pt,x.minFilter=Pt,x.wrapS=At,x.wrapT=At,x.generateMipmaps=!1,x.flipY=!1,x.needsUpdate=!0;const b=new DataView(s);if(b.getUint32(0,!0)!==827344979)throw new Error("Invalid probes_sh.bin magic");const g=b.getUint32(4,!0),C=b.getUint32(8,!0),k=b.getUint32(12,!0),y=new J(b.getFloat32(16,!0),b.getFloat32(20,!0),b.getFloat32(24,!0)),N=new J(b.getFloat32(28,!0),b.getFloat32(32,!0),b.getFloat32(36,!0)),I=g*C*k,S=new Uint16Array(s,40,I*12),w=new Uint16Array(I*4),c=new Uint16Array(I*4),d=new Uint16Array(I*4),v=new Uint16Array(I*4),M=15360;for(let D=0;D<I;D++){const R=D*12,F=D*4;w[F]=S[R],w[F+1]=S[R+1],w[F+2]=S[R+2],w[F+3]=M,c[F]=S[R+3],c[F+1]=S[R+4],c[F+2]=S[R+5],c[F+3]=0,d[F]=S[R+6],d[F+1]=S[R+7],d[F+2]=S[R+8],d[F+3]=0,v[F]=S[R+9],v[F+1]=S[R+10],v[F+2]=S[R+11],v[F+3]=0}function z(D){const R=new io(D,g,C,k);return R.format=_t,R.type=Kt,R.magFilter=Pt,R.minFilter=Pt,R.wrapS=At,R.wrapT=At,R.wrapR=At,R.generateMipmaps=!1,R.needsUpdate=!0,R}const T=z(w),B=z(c),H=z(d),V=z(v);return{terrainGITex:h,terrainBentTex:x,probeSH0:T,probeSHX:B,probeSHY:H,probeSHZ:V,probeMin:y,probeMax:N,dispose(){h.dispose(),x.dispose(),T.dispose(),B.dispose(),H.dispose(),V.dispose()}}}function Ao(){const e=ce(20261213),t=[],a=[],n=[],o=[],s=[],r=[],l=[],u=[],p=[],f=[];function m(c,d,v=2.6){for(const M of de)if(Math.hypot(c-M.pos[0],d-M.pos[1])<v)return!0;return!1}function i(c,d,v){for(const M of t)if(Math.hypot(c-M.x,d-M.z)<v+M.radius*.8)return!0;return!1}function h(c){const d=st(c.x,c.z),v={id:t.length,species:c.species,x:c.x,y:d-(c.sink??.28),z:c.z,height:c.height,radius:c.radius,leanX:c.leanX??(e()-.5)*.08,leanZ:c.leanZ??(e()-.5)*.08,seed:Math.floor(e()*1e9),hero:!!c.hero,crownDensity:c.crownDensity??1};return t.push(v),f.push({x:v.x,z:v.z,r:v.radius*1.15+.22}),v}const x=[{species:"fir",x:1.5,z:14.5,height:28.5,radius:1.08,leanX:-.02,leanZ:-.02,hero:!0},{species:"fir",x:9.8,z:12.2,height:29.5,radius:1.15,leanX:.02,leanZ:-.01,hero:!0},{species:"fir",x:-3.2,z:10.6,height:26,radius:.92,leanX:.04,leanZ:.02,hero:!0},{species:"oak",x:9.4,z:6.2,height:18.5,radius:.82,leanX:-.1,leanZ:-.04,hero:!0},{species:"maple",x:1.6,z:10.2,height:8.8,radius:.24,leanX:-.12,leanZ:-.08,hero:!0},{species:"oak",x:-7.2,z:1.5,height:19.5,radius:.88,leanX:.14,leanZ:.06,hero:!0},{species:"fir",x:6.8,z:2,height:26.5,radius:.96,leanX:-.03,leanZ:.02,hero:!0},{species:"maple",x:-5.8,z:6.8,height:8.2,radius:.22,leanX:.14,leanZ:-.08,hero:!0},{species:"oak",x:-16.8,z:-8.2,height:18,radius:.82,leanX:.16,leanZ:.03,hero:!0},{species:"maple",x:-3.4,z:-11.4,height:9.4,radius:.28,leanX:-.18,leanZ:.06,hero:!0},{species:"fir",x:-19.2,z:-15.6,height:28,radius:1.05,leanX:.03,leanZ:.02,hero:!0},{species:"fir",x:-6.8,z:-20.5,height:27,radius:.98,leanX:-.02,leanZ:.04,hero:!0},{species:"maple",x:-16.4,z:-17.2,height:7.8,radius:.23,leanX:.18,leanZ:.12,hero:!0},{species:"oak",x:5.2,z:-20,height:22,radius:1.28,leanX:-.05,leanZ:.08,hero:!0,crownDensity:1.25},{species:"fir",x:12.6,z:-18.2,height:27.5,radius:1.02,hero:!0},{species:"fir",x:-20.2,z:3.4,height:28,radius:1.1,hero:!0},{species:"oak",x:-19,z:11.2,height:19.5,radius:.86,leanX:.11,leanZ:-.08,hero:!0},{species:"fir",x:-11.8,z:12.8,height:26.5,radius:.95,hero:!0},{species:"maple",x:-12.6,z:2.2,height:7.6,radius:.21,leanX:-.12,leanZ:.1,hero:!0},{species:"birch",x:11.5,z:-6.8,height:15.8,radius:.27,leanX:.08,leanZ:.04,hero:!0},{species:"birch",x:10.6,z:-1.8,height:14.5,radius:.24,leanX:.06,leanZ:-.04,hero:!0},{species:"birch",x:19.5,z:-8.2,height:16.2,radius:.29,leanX:-.09,leanZ:.05,hero:!0},{species:"birch",x:21.4,z:-2,height:15.4,radius:.26,leanX:-.07,leanZ:-.03,hero:!0},{species:"birch",x:18.8,z:4.2,height:14.8,radius:.25,leanX:-.06,leanZ:-.06,hero:!0},{species:"birch",x:12.2,z:3.2,height:13.8,radius:.22,leanX:.07,leanZ:-.05,hero:!0},{species:"birch",x:15.6,z:-10.4,height:15.6,radius:.26,leanX:-.04,leanZ:.07,hero:!0},{species:"birch",x:20.6,z:1.5,height:13.2,radius:.21,leanX:-.1,leanZ:.02,hero:!0}];for(const c of x)h(c);for(let c=0;c<900&&t.length<104;c++){const d=e()*Math.PI*2,v=7.5+Math.pow(e(),.72)*34.5,M=Math.cos(d)*v,z=Math.sin(d)*v;if(Math.abs(M)>oe-4||Math.abs(z)>oe-4||st(M,z)<rt+.52||Lt(M,z)<2.5||m(M,z,3.8)||ue(M,z)>.25&&e()<.96)continue;const H=v<24?5.2:4.4;if(i(M,z,H))continue;const V=Math.hypot(M-15.5,z+3),D=Math.hypot(M+15,z-6),R=e();let F="fir";V<12.5&&R<.65?F="birch":D<14&&R<.48?F=R<.26?"oak":"maple":R<.48?F="fir":R<.75?F="oak":R<.88?F="maple":F="birch";let L,E;F==="fir"?(L=P(21,30,e()),E=P(.55,1.02,e())):F==="oak"?(L=P(14.5,20.5,e()),E=P(.48,.86,e())):F==="birch"?(L=P(11.5,16.5,e()),E=P(.18,.3,e())):(L=P(5.5,9.5,e()),E=P(.14,.25,e())),h({species:F,x:M,z,height:L,radius:E,crownDensity:.85})}for(let c=0;c<54;c++){const d=c/54*Math.PI*2+(e()-.5)*.08,v=P(36,45,e()),M=Math.cos(d)*v,z=Math.sin(d)*v;if(Math.abs(M)>oe-2.2||Math.abs(z)>oe-2.2)continue;const T=(M*-.71+z*-.56)/v;if(T>.55&&c%2===0||i(M,z,3.6))continue;const B=e()<.68?"fir":"oak";h({species:B,x:M,z,height:B==="fir"?P(18,26,e()):P(14,19,e()),radius:B==="fir"?P(.58,.98,e()):P(.5,.84,e()),crownDensity:T>.4?.55:.78})}a.push({name:"creek_nurse_log",start:[-5.6,st(-5.6,-.4)+.22,-.4],end:[2.4,st(2.4,2.2)+.16,2.2],radiusStart:.48,radiusEnd:.34,species:"fir",seed:101,hasFerns:!0,hasMushrooms:!0}),a.push({name:"fern_hollow_log",start:[-13.2,st(-13.2,4.1)-.08,4.1],end:[-8.2,st(-8.2,7.6)+.14,7.6],radiusStart:.54,radiusEnd:.4,species:"oak",seed:202,hasFerns:!0,hasMushrooms:!0}),a.push({name:"cathedral_log",start:[7.8,st(7.8,10.8)+.14,10.8],end:[12.4,st(12.4,13.2)+.12,13.2],radiusStart:.36,radiusEnd:.24,species:"fir",seed:303,hasFerns:!0,hasMushrooms:!0}),a.push({name:"birch_log",start:[11.4,st(11.4,-4.4)+.12,-4.4],end:[15,st(15,-7.8)+.1,-7.8],radiusStart:.24,radiusEnd:.16,species:"birch",seed:404,hasFerns:!1,hasMushrooms:!0}),a.push({name:"pool_bank_log",start:[-14.2,st(-14.2,-5.2)+.18,-5.2],end:[-9.8,rt-.12,-7.4],radiusStart:.34,radiusEnd:.2,species:"oak",seed:505,hasFerns:!0,hasMushrooms:!0});const b=4.5,A=Nt(b);for(let c=0;c<6;c++){const d=c/5,v=P(A+2.35,A-2.35,d),M=b+Math.sin(d*Math.PI*1.4)*.45+(e()-.5)*.2;o.push({x:v,y:rt-.1,z:M,rx:P(.42,.58,e()),ry:.22,rz:P(.36,.52,e()),rotY:e()*Math.PI*2,seed:Math.floor(e()*1e9)})}const g=[{x:-14.8,z:-18.2,s:[2.6,1.35,2],rotY:.4},{x:-11.4,z:-18,s:[2.4,1.25,1.9],rotY:-.3},{x:-13,z:-19.8,s:[3.2,1.65,2.2],rotY:.15},{x:-16.8,z:-16.2,s:[2.5,1.5,2.1],rotY:.8},{x:-9.2,z:-16.8,s:[2.1,1.15,1.8],rotY:-.5},{x:-13.2,z:-16.7,s:[1.5,.72,1.3],rotY:.2},{x:-15.4,z:-12.6,s:[1.9,1.05,1.6],rotY:1.1},{x:-6.2,z:-13.8,s:[1.8,.95,1.5],rotY:2},{x:.4,z:13.6,s:[1.35,.82,1.15],rotY:.6},{x:8.6,z:11.4,s:[1.45,.88,1.25],rotY:1.8},{x:-16.4,z:3.4,s:[1.85,1.15,1.55],rotY:.9},{x:-17.6,z:9.2,s:[1.65,1.05,1.4],rotY:2.3},{x:6.4,z:-19.2,s:[1.75,.95,1.45],rotY:.5}];for(const c of g){const d=st(c.x,c.z)-c.s[1]*.25;n.push({x:c.x,y:d,z:c.z,sx:c.s[0],sy:c.s[1],sz:c.s[2],rotY:c.rotY,seed:Math.floor(e()*1e9),mossBoost:1}),c.s[0]>1.2&&f.push({x:c.x,z:c.z,r:Math.max(c.s[0],c.s[2])*.72})}for(let c=0;c<155;c++){const d=c<105;let v,M;if(d){M=P(-18.5,24,e());const D=Nt(M),R=Ht(M),F=e()<.5?-1:1;v=D+F*(R*P(.75,1.38,e()))}else{const D=e()*Math.PI*2,R=P(4,32,e());v=Math.cos(D)*R,M=Math.sin(D)*R}if(Lt(v,M)<1.55||m(v,M,2.5))continue;const z=st(v,M),T=d?P(.28,1.08,Math.pow(e(),1.4)):P(.45,1.45,Math.pow(e(),1.6)),B=T*P(.85,1.42,e()),H=T*P(.48,.85,e()),V=T*P(.85,1.42,e());n.push({x:v,y:z-H*.44,z:M,sx:B,sy:H,sz:V,rotY:e()*Math.PI*2,seed:Math.floor(e()*1e9),mossBoost:z<rt+.32?.52:.96}),T>.95&&f.push({x:v,z:M,r:Math.max(B,V)*.68})}for(let c=0;c<2600&&s.length<740;c++){let d,v;if(c<220){const D=e()*Math.PI*2,R=Math.pow(e(),.72)*12.5;d=-14+Math.cos(D)*R,v=6.2+Math.sin(D)*R}else if(c<620){v=P(-18.5,22,e());const D=e()<.5?-1:1;d=Nt(v)+D*(Ht(v)+P(.25,4.6,e()))}else{const D=e()*Math.PI*2,R=P(2,35,Math.sqrt(e()));d=Math.cos(D)*R,v=Math.sin(D)*R}const M=st(d,v);if(M<rt+.14||Lt(d,v)<1.05||m(d,v,1.5))continue;const T=Jt(d,v)[1];if(T<.68||Math.hypot(d-15,v+3)<5.5&&e()<.65)continue;const H=Ce(d,v,M,T),V=P(.72,1.52,Math.pow(e(),.9))*(.9+H.moss*.25);s.push({x:d,y:M-.04,z:v,scale:V,rotY:e()*Math.PI*2,frondCount:Math.floor(P(7,11,e())),tint:P(.78,1.08,e()),seed:Math.floor(e()*1e9)})}for(const c of a)if(c.hasFerns)for(let d=0;d<7;d++){const v=P(.14,.86,(d+e()*.4)/7),M=P(c.start[0],c.end[0],v),z=P(c.start[1],c.end[1],v)+Math.sin(v*Math.PI)*.14,T=P(c.start[2],c.end[2],v),B=P(c.radiusStart,c.radiusEnd,v);s.push({x:M+(e()-.5)*.14,y:z+B*.8,z:T+(e()-.5)*.14,scale:P(.45,.82,e()),rotY:e()*Math.PI*2,frondCount:7,tint:P(.88,1.12,e()),seed:Math.floor(e()*1e9)})}for(let c=0;c<2e3&&r.length<480;c++){let d,v;if(c<340){const T=e()*Math.PI*2,B=Math.pow(e(),.72)*11;d=14.5+Math.cos(T)*B,v=-3+Math.sin(T)*B}else if(c<620){const T=Math.floor(e()*15),B=e()*Math.PI*2,H=P(1.5,24,Math.sqrt(e()));d=Math.cos(B)*H+(T%2===0?2:-1),v=Math.sin(B)*H}else{const T=Me[Math.floor(e()*Me.length)],B=e()*Math.PI*2,H=Math.sqrt(e())*T.r*1.1;d=T.x+Math.cos(B)*H,v=T.z+Math.sin(B)*H}const M=st(d,v);M<rt+.18||Lt(d,v)<.92||m(d,v,1.35)||Jt(d,v)[1]<.75||r.push({x:d,y:M-.03,z:v,scale:P(.5,1.05,e()),rotY:e()*Math.PI*2,tint:P(.84,1.08,e()),phase:e()*Math.PI*2})}for(let c=0;c<2800&&l.length<860;c++){let d,v;if(c<520){v=P(-18.5,24,e());const T=e()<.5?-1:1;d=Nt(v)+T*(Ht(v)+P(-.1,2.4,e()))}else if(c<820){const T=e()*Math.PI*2,B=Math.sqrt(e())*12;d=14.5+Math.cos(T)*B,v=-3+Math.sin(T)*B}else{const T=e()*Math.PI*2,B=P(2,34,Math.sqrt(e()));d=Math.cos(T)*B,v=Math.sin(T)*B}const M=st(d,v);M<rt+.02||Lt(d,v)<.85||m(d,v,1.2)||Jt(d,v)[1]<.72||l.push({x:d,y:M-.04,z:v,scale:P(.58,1.28,e()),rotY:e()*Math.PI*2,tint:P(.76,1.08,e()),phase:e()*Math.PI*2})}const C=[];for(let c=0;c<900&&C.length<185;c++){const d=e()*Math.PI*2,v=P(13,42.5,Math.pow(e(),.78)),M=Math.cos(d)*v,z=Math.sin(d)*v,T=st(M,z);T<rt+.45||Lt(M,z)<2.6||m(M,z,4.2)||ue(M,z)>.55||C.push({x:M,y:T-.12,z,scale:P(.85,1.85,e()),rotY:e()*Math.PI*2,kind:e()<.55?"broadleaf":"conifer",tint:P(.72,1.02,e())})}function k(c,d,v,M,z,T=.45){for(let B=0;B<z;B++){const H=e()*Math.PI*2,V=Math.pow(e(),.7)*T,D=c+Math.cos(H)*V,R=v+Math.sin(H)*V,F=st(D,R);F<rt+.25||u.push({kind:M,x:D,y:F,z:R,scale:P(.65,1.38,e()),rotY:e()*Math.PI*2,tiltX:(e()-.5)*.22,tiltZ:(e()-.5)*.22})}}for(const c of a){if(!c.hasMushrooms)continue;const v=(ce(c.seed)()-.5)*.45,M=c.end[0]-c.start[0],z=c.end[1]-c.start[1],T=c.end[2]-c.start[2],B=Math.hypot(M,T)||1,H=-T/B,V=M/B;for(let F=0;F<4;F++){const L=P(.2,.8,(F+e()*.3)/4),E=Math.sin(L*Math.PI),U=c.start[0]+M*L+H*v*E,tt=c.start[1]+z*L+E*.14,X=c.start[2]+T*L+V*v*E,j=P(c.radiusStart,c.radiusEnd,L),K=F%2===0?1:-1;for(let et=0;et<3;et++)u.push({kind:"bracket",x:U+H*K*(j*.78),y:tt+(et-1)*.07+j*.18,z:X+V*K*(j*.78),scale:P(.78,1.25,e()),rotY:Math.atan2(H*K,V*K)+(e()-.5)*.3,tiltX:0,tiltZ:0})}const D=(c.start[0]+c.end[0])*.5,R=(c.start[2]+c.end[2])*.5;k(D+.65,null,R+.75,"chanterelle",7,.75),k(D-.75,null,R-.55,"amanita",6,.7)}for(let c=0;c<30;c++){const d=t[c%Math.min(t.length,38)];if(!d||Math.hypot(d.x,d.z)>28)continue;const v=e()*Math.PI*2,M=d.radius+P(.25,.95,e()),z=d.x+Math.cos(v)*M,T=d.z+Math.sin(v)*M;if(st(z,T)<rt+.28)continue;const H=c%3===0?"amanita":"chanterelle";if(k(z,null,T,H,Math.floor(P(3,6,e())),.55),d.species!=="birch"&&c%2===0){const V=e()*Math.PI*2;for(let D=0;D<3;D++)u.push({kind:"bracket",x:d.x+Math.cos(V)*(d.radius*.85),y:d.y+.75+D*.13+e()*.3,z:d.z+Math.sin(V)*(d.radius*.85),scale:P(.75,1.25,e()),rotY:Math.atan2(Math.cos(V),Math.sin(V)),tiltX:0,tiltZ:0})}}const y=[],N=[[14.5,-3,6.5],[3.5,11,5],[-3.5,3.5,4.5],[-11,5.5,4],[5.5,-13.5,5]];for(let c=0;c<32;c++){const d=N[c%N.length],v=d[0]+(e()-.5)*d[2],M=d[1]+(e()-.5)*d[2],z=Math.max(st(v,M),rt)+P(.65,2.35,e());y.push({cx:v,cy:z,cz:M,rx:P(1.2,3.4,e()),rz:P(1.2,3.4,e()),speed:P(.38,.78,e())*(e()<.5?1:-1),phase:e()*Math.PI*2,flapSpeed:P(9.5,14.5,e()),scale:P(.08,.135,e()),hueShift:e()})}const I=[];for(let c=0;c<14;c++){const d=P(-15.5,12,e()),v=Nt(d)+(e()-.5)*Ht(d)*1.1;I.push({cx:v,cy:rt+P(.28,.95,e()),cz:d,rx:P(.9,2.4,e()),rz:P(1,2.8,e()),speed:P(.75,1.45,e()),phase:e()*Math.PI*2})}const S=[];for(let c=0;c<14;c++){const d=e()*Math.PI*2,v=P(.8,3.8,e());S.push({cx:-10.2+Math.cos(d)*v,cy:rt-P(.28,.68,e()),cz:-10.4+Math.sin(d)*v,rx:P(.8,2.2,e()),rz:P(.7,2,e()),speed:P(.22,.45,e())*(e()<.5?1:-1),phase:e()*Math.PI*2,scale:P(.18,.34,e())})}const w=[];for(let c=0;c<10;c++)w.push({cx:(e()-.5)*20,cy:P(12.5,22,e()),cz:(e()-.5)*20,rx:P(9,22,e()),rz:P(9,22,e()),speed:P(.18,.34,e())*(e()<.5?1:-1),phase:e()*Math.PI*2,scale:P(.22,.34,e())});return{trees:t,logs:a,boulders:n,steppingStones:o,ferns:s,wildflowers:r,grasses:l,shrubs:C,mushrooms:u,hangingMoss:p,colliders:f,butterflies:y,dragonflies:I,trout:S,birds:w}}class mt{constructor(){this.pos=[],this.norm=[],this.uv=[],this.col=[],this.idx=[],this.vCount=0}addVertex(t,a,n,o,s,r,l,u,p=1,f=1,m=1){return this.pos.push(t,a,n),this.norm.push(o,s,r),this.uv.push(l,u),this.col.push(p,f,m),this.vCount++}addTri(t,a,n){this.idx.push(t,a,n)}toArrays(){return{positions:new Float32Array(this.pos),normals:new Float32Array(this.norm),uvs:new Float32Array(this.uv),colors:new Float32Array(this.col),indices:new Uint32Array(this.idx)}}}function Mt(e,t,a){const n=Math.hypot(e,t,a)||1;return[e/n,t/n,a/n]}function te(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function zo(e){const t=Math.abs(e[1])<.92?[0,1,0]:[1,0,0],a=Mt(...te(t,e)),n=Mt(...te(e,a));return[a,n]}function Do(e=216){const t=e+1,a=t*t,n=new Float32Array(a*3),o=new Float32Array(a*3),s=new Float32Array(a*2),r=new Float32Array(a*4),l=new Float32Array(a*2);for(let f=0;f<=e;f++){const m=f/e,i=(m-.5)*we;for(let h=0;h<=e;h++){const x=h/e,b=(x-.5)*we,A=f*t+h,g=st(b,i),C=Jt(b,i),k=Ce(b,i,g,C[1]);n[A*3]=b,n[A*3+1]=g,n[A*3+2]=i,o[A*3]=C[0],o[A*3+1]=C[1],o[A*3+2]=C[2],s[A*2]=x,s[A*2+1]=m,r[A*4]=k.duff,r[A*4+1]=k.moss,r[A*4+2]=k.pebbles,r[A*4+3]=k.rock,l[A*2]=k.wetness,l[A*2+1]=k.trail}}const u=new Uint32Array(e*e*6);let p=0;for(let f=0;f<e;f++)for(let m=0;m<e;m++){const i=f*t+m,h=i+1,x=i+t,b=x+1;(m+f)%2===0?(u[p++]=i,u[p++]=x,u[p++]=h,u[p++]=h,u[p++]=x,u[p++]=b):(u[p++]=i,u[p++]=x,u[p++]=b,u[p++]=i,u[p++]=b,u[p++]=h)}return{positions:n,normals:o,uvs:s,weights:r,wetTrail:l,indices:u}}function qt(e,t,a,n,o={}){const{uRepeat:s=1,vScale:r=.45,rootButtress:l=0,rootCount:u=6,rootPhase:p=0,capTop:f=!1,capBottom:m=!1,colBase:i=[.82,.8,.78],colTop:h=[1,1,1]}=o,x=t.length,b=[];let A=0;for(let g=0;g<x;g++){const C=t[g],k=a[g],y=g/Math.max(1,x-1);if(g>0){const z=t[g-1];A+=Math.hypot(C[0]-z[0],C[1]-z[1],C[2]-z[2])*r}let N;g===0?N=Mt(t[1][0]-C[0],t[1][1]-C[1],t[1][2]-C[2]):g===x-1?N=Mt(C[0]-t[g-1][0],C[1]-t[g-1][1],C[2]-t[g-1][2]):N=Mt(t[g+1][0]-t[g-1][0],t[g+1][1]-t[g-1][1],t[g+1][2]-t[g-1][2]);const[I,S]=zo(N),w=l>0?Math.pow(Math.max(0,1-y/.22),2.1)*l:0,c=e.vCount;b.push(c);const d=P(i[0],h[0],ct(0,.25,y)),v=P(i[1],h[1],ct(0,.25,y)),M=P(i[2],h[2],ct(0,.25,y));for(let z=0;z<=n;z++){const T=z/n,B=T*Math.PI*2,H=Math.cos(B),V=Math.sin(B);let D=1;if(w>.001){const K=.5+.5*Math.cos(B*u+p+Math.sin(B*2)*.6);D=1+w*(.28+.85*Math.pow(K,1.8))}const R=k*D,F=I[0]*H+S[0]*V,L=I[1]*H+S[1]*V,E=I[2]*H+S[2]*V,[U,tt,X]=Mt(F,L,E),j=w>.01?P(.68,1,ot((D-1)/(w*.9+.01),0,1)):1;e.addVertex(C[0]+F*R,C[1]+L*R,C[2]+E*R,U,tt,X,T*s,A,d*j,v*j,M*j)}}for(let g=0;g<x-1;g++){const C=b[g],k=b[g+1];for(let y=0;y<n;y++){const N=C+y,I=C+y+1,S=k+y,w=k+y+1;e.addTri(N,I,S),e.addTri(I,w,S)}}if(f&&x>1){const g=t[x-1],C=e.addVertex(g[0],g[1],g[2],0,1,0,.5,A+.1,h[0]*.72,h[1]*.65,h[2]*.55),k=b[x-1];for(let y=0;y<n;y++)e.addTri(k+y,k+y+1,C)}if(m&&x>1){const g=t[0],C=e.addVertex(g[0],g[1],g[2],0,.5,0,.5,0,i[0]*.65,i[1]*.58,i[2]*.48),k=b[0];for(let y=0;y<n;y++)e.addTri(k+y+1,k+y,C)}}function Zt(e,t,a,n,o,s,r,l,u){const p=Mt(a[0],a[1],a[2]);let f=Mt(n[0],n[1],n[2]);const m=Mt(...te(f,p));f=Mt(...te(p,m));const i=2,h=2,x=e.vCount;for(let A=0;A<=h;A++){const g=A/h;for(let C=0;C<=i;C++){const k=C/i,y=(k-.5)*o,N=-(k-.5)*(k-.5)*4*l,I=-g*g*r,S=g*s,w=t[0]+p[0]*S+f[0]*y+m[0]*(N+I),c=t[1]+p[1]*S+f[1]*y+m[1]*(N+I)-g*g*r*.25,d=t[2]+p[2]*S+f[2]*y+m[2]*(N+I),[v,M,z]=Mt(m[0]*.72+p[0]*.35+f[0]*(k-.5)*.4,m[1]*.72+.42+p[1]*.2,m[2]*.72+p[2]*.35+f[2]*(k-.5)*.4),T=P(.84,1.08,g);e.addVertex(w,c,d,v,M,z,k,g,u[0]*T,u[1]*T,u[2]*T)}}const b=i+1;for(let A=0;A<h;A++)for(let g=0;g<i;g++){const C=x+A*b+g,k=C+1,y=C+b,N=y+1;e.addTri(C,k,y),e.addTri(k,N,y)}}function Ro(e,t,a,n=1,o=null){const s=ce(e.seed),{species:r,x:l,y:u,z:p,height:f,radius:m,leanX:i,leanZ:h,crownDensity:x}=e,b=e.hero,A=n>0?b?12:8:6,g=n>0?b?12:8:6,C=[],k=[],y=r==="oak"?.85:r==="maple"?.72:r==="birch"?.55:.25,N=s()*Math.PI*2,I=s()*Math.PI*2;for(let c=0;c<=A;c++){const d=c/A,v=Math.sin(d*Math.PI*1.15)*y,M=Math.sin(d*Math.PI*2.2)*y*.28,z=l+i*f*d*d+Math.cos(N)*v+Math.cos(I)*M,T=u+f*d,B=p+h*f*d*d+Math.sin(N)*v+Math.sin(I)*M;C.push([z,T,B]);const H=r==="fir"?Math.pow(1-d*.92,.85):r==="oak"?Math.pow(1-d*.78,.95):Math.pow(1-d*.88,.9);k.push(Math.max(.035,m*H))}qt(t,C,k,g,{uRepeat:r==="birch"?1.5:Math.max(2,Math.round(m*3.5)),vScale:r==="birch"?.55:.36,rootButtress:r==="fir"?.82:r==="oak"?.94:r==="maple"?.42:.26,rootCount:r==="oak"?6:7,rootPhase:s()*Math.PI*2,capTop:!0,colBase:[.68,.7,.65],colTop:[1,1,1]});function S(c){const d=ot(c,0,1)*A,v=Math.min(A-1,Math.floor(d)),M=d-v,z=C[v],T=C[v+1];return[P(z[0],T[0],M),P(z[1],T[1],M),P(z[2],T[2],M),P(k[v],k[v+1],M)]}if(b&&(r==="oak"||r==="fir")){const c=r==="oak"?5:4;for(let d=0;d<c;d++){const v=d/c*Math.PI*2+(s()-.5)*.45,M=m*P(1.65,2.55,s()),z=[],T=[];for(let B=0;B<=5;B++){const H=B/5,V=Math.sin(H*Math.PI*1.5)*.16,D=l+Math.cos(v+V)*(m*.42+M*H),R=p+Math.sin(v+V)*(m*.42+M*H),F=st(D,R),L=Math.sin(H*Math.PI)*m*.14,E=P(u+m*.42,F-.12,Math.pow(H,.55))+L;z.push([D,E,R]),T.push(m*P(.32,.05,H))}qt(t,z,T,6,{uRepeat:1,vScale:.72,capTop:!0,colBase:[.62,.68,.58]})}}const w=Math.hypot(l,p)<30;if(r==="fir"){const c=Math.round((b?11:8)*x);for(let z=0;z<c;z++){const T=z/Math.max(1,c-1),B=P(.42,.96,T),[H,V,D,R]=S(B),F=f*P(.21,.055,Math.pow(T,.85))*P(.84,1.18,s()),L=T>.82?3:b?4:3,E=z*2.39996+s()*.5;for(let U=0;U<L;U++){const tt=E+U/L*Math.PI*2+(s()-.5)*.35,X=F*P(.75,1.15,s()),j=Math.cos(tt),K=Math.sin(tt),et=[H+j*R*.5,V,D+K*R*.5],nt=[H+j*X*.52,V-X*P(.14,.22,1-T),D+K*X*.52],Q=[H+j*X,V-X*P(.16,.05,T),D+K*X];X>1.2&&(qt(t,[et,nt,Q],[R*.34,R*.16,.03],5,{uRepeat:1,vScale:.8,capTop:!0,colBase:[.7,.7,.68]}),o&&w&&z<3&&(b||s()<.32)&&o.push({x:nt[0],y:nt[1]+.04,z:nt[2],width:P(.75,1.35,s()),height:P(1.2,2.3,s()),rotY:tt+Math.PI*.5}));const ut=2;for(let gt=0;gt<ut;gt++){const dt=P(.42,.95,gt/Math.max(1,ut-1)),Ct=P(et[0],Q[0],dt),Tt=P(et[1],Q[1],dt)-(1-Math.abs(dt-.5)*2)*.12,yt=P(et[2],Q[2],dt),W=X*P(.56,.44,dt)*P(.9,1.15,s()),Y=(gt%2===0?1:-1)*P(.15,.48,s()),O=tt+Y,at=[Math.cos(O),P(-.15,.22,T),Math.sin(O)],bt=[-Math.sin(O),(s()-.5)*.32,Math.cos(O)],lt=P(.74,1.08,T*.6+dt*.4);Zt(a,[Ct,Tt,yt],at,bt,W*1.12,W*1.18,W*.2,W*.13,[lt*.96,lt*1.04,lt*.92]),gt===ut-1&&b&&Zt(a,[Ct,Tt+.12,yt],[Math.cos(O),P(.08,.36,T),Math.sin(O)],[-Math.sin(O)*.6,.72,Math.cos(O)*.6],W*.88,W*.98,W*.13,W*.11,[lt*.92,lt*1,lt*.88])}}}const[d,v,M]=S(.97);for(let z=0;z<3;z++){const T=z/3*Math.PI*2;Zt(a,[d,v-.5,M],[Math.cos(T)*.35,.95,Math.sin(T)*.35],[-Math.sin(T),0,Math.cos(T)],2,2.5,.2,.14,[1,1.06,.95])}}else if(r==="oak"||r==="maple"){const c=r==="maple",d=Math.round((b?c?5:7:c?4:5)*x);for(let v=0;v<d;v++){const M=v/Math.max(1,d-1),z=P(c?.42:.48,.92,M),[T,B,H,V]=S(z),D=v*2.39996+s()*.65,R=Math.cos(D),F=Math.sin(D),L=f*P(c?.52:.44,c?.3:.26,M)*P(.85,1.2,s()),E=P(c?.3:.38,.7,M),U=[],tt=[];for(let j=0;j<=4;j++){const K=j/4,et=Math.sin(K*Math.PI*1.3+v)*L*.14,nt=T+R*L*K-F*et,Q=B+L*K*E+Math.sin(K*Math.PI)*L*.16,ut=H+F*L*K+R*et;U.push([nt,Q,ut]),tt.push(Math.max(.03,V*P(.56,.12,K)))}if(qt(t,U,tt,b?7:5,{uRepeat:1.5,vScale:.55,capTop:!0}),o&&w&&v<4){const j=U[2];o.push({x:j[0],y:j[1]+.04,z:j[2],width:P(.85,1.55,s()),height:P(1.3,2.5,s()),rotY:D+Math.PI*.5})}const X=b?4:3;for(let j=0;j<X;j++){const K=P(.5,1,j/Math.max(1,X-1)),et=Math.min(3,Math.floor(K*4)),nt=K*4-et,Q=P(U[et][0],U[et+1][0],nt),ut=P(U[et][1],U[et+1][1],nt),gt=P(U[et][2],U[et+1][2],nt),dt=c?P(1.3,2,s()):P(1.85,2.95,s());for(let Ct=0;Ct<2;Ct++){const Tt=D+(Ct-.5)*1.3+(s()-.5)*.65,yt=P(-.08,.52,s()),W=[Math.cos(Tt),yt,Math.sin(Tt)],Y=[-Math.sin(Tt),(s()-.5)*.45,Math.cos(Tt)],O=P(.76,1.14,M*.45+K*.55),at=c?[O*1.1,O*1.14,O*.76]:[O*.96,O*1.05,O*.86];Zt(a,[Q+(s()-.5)*.5,ut+(s()-.5)*.35,gt+(s()-.5)*.5],W,Y,dt*1.08,dt*1.08,dt*.22,dt*.14,at)}}}}else if(r==="birch"){const c=b?10:7;for(let d=0;d<c;d++){const v=d/Math.max(1,c-1),M=P(.34,.95,v),[z,T,B,H]=S(M),V=d*2.39996+s()*.5,D=Math.cos(V),R=Math.sin(V),F=f*P(.32,.14,v)*P(.85,1.2,s()),L=[z,T,B],E=[z+D*F*.55,T+F*.42,B+R*F*.55],U=[z+D*F,T+F*.36,B+R*F];qt(t,[L,E,U],[H*.42,H*.2,.02],5,{uRepeat:1,vScale:.9,capTop:!0});for(let tt=0;tt<(b?3:2);tt++){const X=P(.45,1,tt/2),j=P(L[0],U[0],X),K=P(L[1],U[1],X),et=P(L[2],U[2],X),nt=V+(tt-1)*.9+(s()-.5)*.5,Q=P(1.75,2.75,s()),ut=P(.85,1.16,v*.5+X*.5);Zt(a,[j,K,et],[Math.cos(nt),P(.1,.45,s()),Math.sin(nt)],[-Math.sin(nt),(s()-.5)*.4,Math.cos(nt)],Q,Q*1.08,Q*.25,Q*.12,[ut*1.06,ut*1.08,ut*.8])}}}}function No(e,t){const a=ce(e.seed),n=12,o=[],s=[],r=e.end[0]-e.start[0],l=e.end[1]-e.start[1],u=e.end[2]-e.start[2],p=(a()-.5)*.45,f=Math.hypot(r,u)||1,m=-u/f,i=r/f;for(let h=0;h<=n;h++){const x=h/n,b=Math.sin(x*Math.PI);o.push([e.start[0]+r*x+m*p*b,e.start[1]+l*x+b*.14,e.start[2]+u*x+i*p*b]);const A=ct(0,.12,x)*ct(1,.88,x),g=1+.08*Math.sin(x*17+e.seed);s.push(P(e.radiusStart,e.radiusEnd,x)*g*P(.68,1,A))}qt(t,o,s,10,{uRepeat:2,vScale:.48,rootButtress:.22,rootCount:5,rootPhase:a()*6.28,capTop:!0,capBottom:!0,colBase:[.76,.8,.72],colTop:[.74,.78,.7]})}function Bt(e,t,a,n){const o=Math.sin(e*127.1+t*311.7+a*74.7+n*.0013)*43758.5453;return o-Math.floor(o)}function ze(e,t,a,n){const o=Math.floor(e),s=Math.floor(t),r=Math.floor(a),l=e-o,u=t-s,p=a-r,f=l*l*(3-2*l),m=u*u*(3-2*u),i=p*p*(3-2*p),h=Bt(o,s,r,n),x=Bt(o+1,s,r,n),b=Bt(o,s+1,r,n),A=Bt(o+1,s+1,r,n),g=Bt(o,s,r+1,n),C=Bt(o+1,s,r+1,n),k=Bt(o,s+1,r+1,n),y=Bt(o+1,s+1,r+1,n);return P(P(P(h,x,f),P(b,A,f),m),P(P(g,C,f),P(k,y,f),m),i)}function De(e,t,a=!1){const n=a?7:9,o=a?12:14,{x:s,y:r,z:l,rotY:u,seed:p}=e,f=e.sx??e.rx??1,m=e.sy??e.ry??1,i=e.sz??e.rz??1,h=Math.cos(u),x=Math.sin(u),b=[];for(let C=0;C<=n;C++){const k=C/n,y=k*Math.PI,N=Math.sin(y),I=Math.cos(y),S=[];for(let w=0;w<=o;w++){const c=w/o,d=c*Math.PI*2,v=N*Math.cos(d),M=I,z=N*Math.sin(d),T=ze(v*1.9+4.1,M*2.4+1.7,z*1.9-2.3,p),B=ze(v*4.2-1.3,M*5+3.1,z*4.2+.9,p+77),H=Math.sin(M*9+T*3)*.055;let V=.78+T*.34+B*.12+H;a&&(V=.86+T*.18+B*.06);let D=v*f*V,R=M*m*V,F=z*i*V;a&&R>m*.45&&(R=P(R,m*.56,.72)),R<-m*.42&&(R=-m*.42);const L=s+D*h-F*x,E=r+R,U=l+D*x+F*h;S.push([L,E,U,c*2,k*2])}b.push(S)}const A=t.vCount,g=o+1;for(let C=0;C<=n;C++)for(let k=0;k<=o;k++){const y=b[C][k],N=b[C][(k-1+o)%o],I=b[C][(k+1)%o],S=b[Math.max(0,C-1)][k],w=b[Math.min(n,C+1)][k],c=[I[0]-N[0],I[1]-N[1],I[2]-N[2]],d=[w[0]-S[0],w[1]-S[1],w[2]-S[2]];let[v,M,z]=Mt(...te(d,c));C===0&&(v=0,M=1,z=0),C===n&&(v=0,M=-1,z=0);const T=e.mossBoost??.9;t.addVertex(y[0],y[1],y[2],v,M,z,y[3],y[4],T,1,1)}for(let C=0;C<n;C++)for(let k=0;k<o;k++){const y=A+C*g+k,N=y+1,I=y+g,S=I+1;C>0&&t.addTri(y,I,N),C<n-1&&t.addTri(N,I,S)}}function Io(e=9){const t=new mt,a=2.39996323;for(let n=0;n<e;n++){const o=n<3?0:1,s=n*a,r=Math.cos(s),l=Math.sin(s),u=o===0?.68:.96+n%3*.1,p=u*.5,f=o===0?1.12:.72+n%2*.14,m=o===0?.42:.78,i=5,h=t.vCount;for(let x=0;x<=i;x++){const b=x/i,A=Math.sin(b*Math.PI*.56)*u*Math.cos(f*.45),g=Math.sin(f)*b*u-m*b*b*u*.55+.04,C=Math.sin(f)*u-2*m*b*u*.55,k=Math.cos(b*Math.PI*.56)*Math.PI*.56*u*Math.cos(f*.45),[y,N]=Mt(-C,Math.max(.25,k),0);for(let I=0;I<=1;I++){const S=I,w=(S-.5)*p,c=r*A-l*w,d=g-Math.abs(S-.5)*.05,v=l*A+r*w,[M,z,T]=Mt(r*y-l*(S-.5)*.25,Math.max(.35,N),l*y+r*(S-.5)*.25),B=P(.7,1.05,b);t.addVertex(c,d,v,M,z,T,S,b,B,B,B)}}for(let x=0;x<i;x++){const b=h+x*2;t.addTri(b,b+1,b+2),t.addTri(b+1,b+3,b+2)}}return t.toArrays()}function Re(e=3,t=.78,a=.72,n=.22){const o=new mt;for(let s=0;s<e;s++){const r=s/e*Math.PI+s%2*.25,l=Math.cos(r),u=Math.sin(r),p=3,f=o.vCount;for(let m=0;m<=p;m++){const i=m/p,h=i*i*n;for(let x=0;x<=2;x++){const b=x/2,A=(b-.5)*t,g=-(b-.5)*(b-.5)*.14,C=l*A-u*(h+g),k=i*a,y=u*A+l*(h+g),N=P(.72,1.04,i);o.addVertex(C,k,y,-u*.35,.92,l*.35,b,i,N,N,N)}}for(let m=0;m<p;m++)for(let i=0;i<2;i++){const h=f+m*3+i;o.addTri(h,h+1,h+3),o.addTri(h+1,h+4,h+3)}}return o.toArrays()}function Fo(){const e=new mt,t=6,a=2.39996323;for(let n=0;n<t;n++){const o=n*a,s=n<2?.65:.28+n%2*.18,r=[Math.cos(o)*Math.cos(s),Math.sin(s),Math.sin(o)*Math.cos(s)],l=[-Math.sin(o),.15,Math.cos(o)],u=n<2?1.55:1.95,p=n<2?.95:.78;Zt(e,[Math.cos(o)*.15,.15+n%3*.25,Math.sin(o)*.15],r,l,u,u*1.05,.35,.18,[p*.88,p*1,p*.82])}return e.toArrays()}function Wo(){const e=new mt,t=4;for(let a=0;a<2;a++){const n=a*Math.PI*.52,o=Math.cos(n),s=Math.sin(n),r=e.vCount;for(let l=0;l<=t;l++){const u=l/t,p=Math.sin(u*Math.PI)*.08;for(let f=0;f<=1;f++){const m=f,i=m-.5,h=o*i-s*p,x=-u,b=s*i+o*p;e.addVertex(h,x,b,-s,.25,o,m,1-u,.86,.92,.8)}}for(let l=0;l<t;l++){const u=r+l*2;e.addTri(u,u+1,u+2),e.addTri(u+1,u+3,u+2)}}return e.toArrays()}function Qe(e,t,a,n,o=0){const s=t.length,r=e.vCount;for(let u=0;u<s;u++){const[p,f,m]=t[u],i=t[Math.max(0,u-1)],h=t[Math.min(s-1,u+1)],x=h[0]-i[0],b=h[1]-i[1],[A,g]=Mt(b,-x,0);for(let C=0;C<=a;C++){const k=C/a,y=k*Math.PI*2,N=1+o*Math.sin(y*5+f*12)*ct(.02,.14,p),I=p*N,S=Math.cos(y),w=Math.sin(y),c=n(u,s,k,y,p,f);e.addVertex(S*I,f,w*I,S*A,g,w*A,k,m,c[0],c[1],c[2])}}const l=a+1;for(let u=0;u<s-1;u++)for(let p=0;p<a;p++){const f=r+u*l+p;e.addTri(f,f+1,f+l),e.addTri(f+1,f+l+1,f+l)}}function Bo(){const e=new mt;return Qe(e,[[.015,0,0],[.014,.04,.2],[.022,.08,.45],[.046,.115,.68],[.07,.132,.85],[.066,.138,.92],[.034,.118,.96],[.004,.108,1]],12,a=>{const n=a/7;return[P(.45,.72,n),P(.24,.34,n),P(.04,.025,n)]},.16),e.toArrays()}function Lo(){const e=new mt;return Qe(e,[[.024,0,0],[.026,.02,.1],[.015,.06,.25],[.014,.11,.42],[.022,.118,.48],[.013,.132,.54],[.074,.135,.62],[.082,.148,.72],[.072,.175,.82],[.046,.198,.92],[.003,.208,1]],14,(a,n,o,s)=>a<=5?[.58,.54,.44]:a===6?[.38,.34,.26]:Math.sin(s*7+a*2.1)*Math.cos(a*3.7-s*3)>.64&&a>=7&&a<=9?[.74,.7,.58]:[.48,.038,.022],.04),e.toArrays()}function _o(){const e=new mt,t=10,a=4,n=e.vCount;for(let s=0;s<=a;s++){const r=s/a,l=P(.015,.14,r),u=P(.03,.006,r);for(let p=0;p<=t;p++){const f=p/t,m=(f-.5)*Math.PI*1.15,i=Math.sin(f*Math.PI*5)*.008*r,h=Math.sin(m)*l,x=Math.cos(m)*l,b=u+i,A=.5+.5*Math.sin(r*16),g=P(.16,.58,r*.72+A*.28),C=P(.09,.44,r*.78+A*.22),k=P(.04,.26,r*.82);e.addVertex(h,b,x,Math.sin(m)*.25,.95,Math.cos(m)*.25,f,r,g,C,k)}}const o=t+1;for(let s=0;s<a;s++)for(let r=0;r<t;r++){const l=n+s*o+r;e.addTri(l,l+o,l+1),e.addTri(l+1,l+o,l+o+1)}return e.toArrays()}function Eo(){const e=new mt,t=[0,.5,1],a=[0,1];for(let n=0;n<2;n++)for(let o=0;o<3;o++){const s=t[o],r=a[n],l=(s-.5)*2,u=(r-.5)*2,p=Math.abs(l);e.addVertex(l,0,u,0,1,0,s,1-r,p,1,1)}return e.addTri(0,3,1),e.addTri(1,3,4),e.addTri(1,4,2),e.addTri(2,4,5),e.toArrays()}function Go(){const e=new mt,t=[[0,0,.04],[-.005,.004,.015],[.005,.004,.015],[0,-.003,-.045]],a=e.addVertex(...t[0],0,1,0,0,0,.05,.24,.3),n=e.addVertex(...t[1],-1,.5,0,0,0,.04,.2,.26),o=e.addVertex(...t[2],1,.5,0,0,0,.04,.2,.26),s=e.addVertex(...t[3],0,1,0,0,0,.03,.16,.22);e.addTri(a,n,o),e.addTri(n,s,o);const r=[[.012,.046,.005],[.002,.042,-.008]];for(const[l,u,p]of r)for(const f of[-1,1]){const m=e.addVertex(0,.003,l,0,1,0,0,0,.36,.44,.42),i=e.addVertex(f*u,.005,l+p,0,1,0,1,0,.45,.52,.5),h=e.addVertex(f*u*.65,.004,l+p-.008,0,1,0,1,1,.32,.4,.38);f>0?e.addTri(m,h,i):e.addTri(m,i,h)}return e.toArrays()}function Ke({useProbes:e=!0,useTerrainGI:t=!1}={}){return`
precision highp float;
${e?"precision highp sampler3D;":""}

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

${e?`
// C++ Path-Traced 3D L1 SH Irradiance Probe Volume (36x14x36)
uniform sampler3D uProbeSH0;
uniform sampler3D uProbeSHX;
uniform sampler3D uProbeSHY;
uniform sampler3D uProbeSHZ;
uniform vec3 uProbeMin;
uniform vec3 uProbeMax;
`:""}

${t?`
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

${e?`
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

${t?`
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

  ${e?"vec3 probeTint = sampleProbeGI(mix(uCamPos, worldPos, 0.5), vec3(0.0, 1.0, 0.0));":`vec2 midUv = clamp(mix(uCamPos.xz, worldPos.xz, 0.5) / WORLD_SIZE + 0.5, 0.002, 0.998);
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
`}const fe=Ke({useProbes:!0,useTerrainGI:!1}),Vo=Ke({useProbes:!1,useTerrainGI:!0}),Ho=`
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
`,Yo=`
${Vo}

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
`,Uo=`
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
`,Oo=`
${fe}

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
`,Je=`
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
`,to=`
${fe}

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
`,eo=`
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
`,oo=`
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
`,qo=`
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
`,Zo=`
${fe}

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
`,Xo=`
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
`,jo=`
${fe}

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
`,xe=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,so=`
out vec3 vDir;
void main() {
  vDir = position;
  vec4 clip = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
  gl_Position = clip.xyww;
}
`,ao=`
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uSkyMie;
uniform vec3 uSunDiscColor;
uniform float uSkyScale;
in vec3 vDir;
out vec4 fragColor;

void main() {
  vec3 dir = normalize(vDir);
  float up = clamp(dir.y, 0.0, 1.0);
  float horiz = pow(max(1.0 - up, 1e-4), 3.2);
  vec3 sky = mix(uSkyZenith, uSkyHorizon, horiz);

  float sunCos = max(1e-4, dot(dir, uSunDir));
  float mie = pow(sunCos, 6.0) * 1.25 + pow(sunCos, 42.0) * 2.8;
  sky += uSkyMie * mie;

  // Soft sunlit cirrus / smoky dawn cloud wisps
  if (dir.y > 0.04) {
    vec2 cloudUv = dir.xz / (dir.y + 0.18) * 1.4;
    float w = sin(cloudUv.x * 2.1 + cos(cloudUv.y * 1.7)) * 0.5 + 0.5;
    float w2 = sin(cloudUv.x * 4.7 - cloudUv.y * 3.8) * 0.5 + 0.5;
    float cirrus = smoothstep(0.52, 0.88, w * 0.65 + w2 * 0.35) * smoothstep(0.04, 0.25, dir.y) * 0.28;
    vec3 cloudCol = mix(uSkyHorizon * 0.72, uSkyHorizon * 1.18, pow(sunCos, 3.0));
    sky = mix(sky, cloudCol, cirrus);
  }

  float sunDisc = smoothstep(0.9984, 0.9995, sunCos);
  sky += uSunDiscColor * sunDisc;

  fragColor = vec4(sky * uSkyScale, 1.0);
}
`,$o=`
precision highp float;

uniform sampler2D tDepth;
uniform sampler2D uShadowMap;
uniform mat4 uInvProj;
uniform mat4 uInvView;
uniform mat4 uShadowMatrix;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uVolColor;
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
  if (uIntensity <= 0.001) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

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
  float phase = mix(hgPhase(cosTheta, 0.78) * 1.15, hgPhase(cosTheta, 0.22), 0.16);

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
      float heightFog = exp(-max(p.y + 0.2, 0.0) * 0.14);
      float wisp = 0.55 + 0.65 * noise3(p * 0.22 + vec3(uTime * 0.04, -uTime * 0.015, uTime * 0.03));
      float density = (0.0045 + 0.0095 * heightFog) * wisp;
      scatter += transmittance * density * stepLen * lit;
      transmittance *= exp(-density * stepLen * 0.45);
    }
  }

  scatter = min(scatter, 0.85);
  vec3 shaftCol = uSunColor * uVolColor * scatter * phase * uIntensity;
  fragColor = vec4(shaftCol, 1.0);
}
`,Qo=`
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
`,Ko=`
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
`;function wt(e){const t=new Et;return t.setAttribute("position",new ft(e.positions,3)),t.setAttribute("normal",new ft(e.normals,3)),t.setAttribute("uv",new ft(e.uvs,2)),e.colors&&t.setAttribute("color",new ft(e.colors,3)),e.weights&&t.setAttribute("aWeights",new ft(e.weights,4)),e.wetTrail&&t.setAttribute("aWetTrail",new ft(e.wetTrail,2)),t.setIndex(new ft(e.indices,1)),t.computeBoundingSphere(),t}function ne(e,t,{srgb:a=!1,repeat:n=!0,aniso:o=8}={}){return new Promise((s,r)=>{e.load(t,l=>{l.colorSpace=a?Ee:Ge,l.wrapS=n?ie:At,l.wrapT=n?ie:At,l.anisotropy=o,l.needsUpdate=!0,s(l)},void 0,l=>r(new Error(`Failed to load texture ${t}: ${l?.message||l}`)))})}async function Jo(e,t){const a=new Be,n=Math.min(e,8),o=["duff","moss","bark_fir","bark_oak","bark_birch","rock","pebbles"],s=["card_fern","card_broadleaf","card_conifer","card_birch","card_wildflowers","card_grass","card_hanging_moss","card_butterfly"],r=[],l={};let u=0;const p=o.length*3+s.length,f=(m,i)=>i.then(h=>{l[m]=h,u++,t("Loading forest materials & botanical textures",.35+u/p*.45)});for(const m of o)r.push(f(`${m}_albedo`,ne(a,`./media/textures/${m}_albedo.webp`,{srgb:!0,repeat:!0,aniso:n}))),r.push(f(`${m}_normal`,ne(a,`./media/textures/${m}_normal.webp`,{srgb:!1,repeat:!0,aniso:n}))),r.push(f(`${m}_orm`,ne(a,`./media/textures/${m}_orm.webp`,{srgb:!1,repeat:!0,aniso:n})));for(const m of s)r.push(f(m,ne(a,`./media/textures/${m}.webp`,{srgb:!0,repeat:!1,aniso:n})));return await Promise.all(r),l}function ts(){const o=[],s=[],r=[],l=[];for(let f=0;f<=160;f++){const m=f/160,i=-18.5+(36- -18.5)*m,h=Nt(i),x=Nt(i+.5),b=Ht(i)+3.2,A=qe(h,i),g=Math.hypot(x-h,.5)||1,C=.25+(1-A)*.75,k=(x-h)/g*C,y=.5/g*C;for(let N=0;N<=76;N++){const I=N/76*2-1,S=h+I*b,w=st(S,i),c=Math.max(0,rt-w);o.push(S,rt,i),s.push(c),r.push(k,y)}}const u=77;for(let f=0;f<160;f++)for(let m=0;m<76;m++){const i=f*u+m,h=i+1,x=i+u,b=x+1;(s[i]>.001||s[h]>.001||s[x]>.001||s[b]>.001)&&l.push(i,x,h,h,x,b)}const p=new Et;return p.setAttribute("position",new Yt(o,3)),p.setAttribute("aDepth",new Yt(s,1)),p.setAttribute("aFlow",new Yt(r,2)),p.setIndex(l),p.computeBoundingSphere(),p}function es(){const a=[],n=[],o=[],s=[];for(let u=0;u<=18;u++){const p=u/18,f=-19+p*2.55,m=rt+2.35*Math.pow(1-p,1.35)-.05,i=1.65+p*1.15;for(let h=0;h<=12;h++){const x=h/12,b=-13.1+(x-.5)*i,A=Math.sin(x*Math.PI*3+p*5)*.08;a.push(b,m+A*.5,f+A*.4),n.push(0,.55,.84),o.push(x,p)}}const r=13;for(let u=0;u<18;u++)for(let p=0;p<12;p++){const f=u*r+p;s.push(f,f+r,f+1,f+1,f+r,f+r+1)}const l=new Et;return l.setAttribute("position",new Yt(a,3)),l.setAttribute("normal",new Yt(n,3)),l.setAttribute("uv",new Yt(o,2)),l.setIndex(s),l}function os(e){const a=new Float32Array(2700),n=new Float32Array(900*3);for(let l=0;l<900;l++){const u=Math.random()*Math.PI*2,p=Math.sqrt(Math.random())*34,f=Math.cos(u)*p,m=Math.sin(u)*p,i=Math.max(st(f,m),rt)+.35+Math.random()*8.5;a[l*3]=f,a[l*3+1]=i,a[l*3+2]=m,n[l*3]=Math.random()*6.283,n[l*3+1]=.6+Math.random()*1.4,n[l*3+2]=.5+Math.random()*1.2}const o=new Et;o.setAttribute("position",new ft(a,3)),o.setAttribute("aSeed",new ft(n,3));const s=new pt({glslVersion:vt,transparent:!0,depthWrite:!1,blending:Le,uniforms:{uTime:e.uTime,uSunColor:e.uSunColor,uShadowMap:e.uShadowMap,uShadowMatrix:e.uShadowMatrix},vertexShader:`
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
    `}),r=new _e(o,s);return r.frustumCulled=!1,r}async function ss(e,t,a=()=>{}){const n=e.capabilities.getMaxAnisotropy(),o=await Jo(n,a);a("Growing primeval canopy, flora & fauna",.85);const s=Ao(),r=new re(new Uint8Array([255,255,255,255]),1,1);r.needsUpdate=!0;const l={uSunDir:{value:new J(Wt[0],Wt[1],Wt[2]).normalize()},uSunColor:{value:new J(14.5,9,3.6)},uTime:{value:0},uGIMode:{value:0},uGIBoost:{value:.72},uFlashlight:{value:0},uCamPos:{value:new J},uCamDir:{value:new J(0,0,-1)},uProbeSH0:{value:t.probeSH0},uProbeSHX:{value:t.probeSHX},uProbeSHY:{value:t.probeSHY},uProbeSHZ:{value:t.probeSHZ},uProbeMin:{value:t.probeMin},uProbeMax:{value:t.probeMax},uTerrainGI:{value:t.terrainGITex},uTerrainBent:{value:t.terrainBentTex},uShadowMap:{value:r},uShadowMatrix:{value:new Xt},uShadowTexelSize:{value:new ye(1/2048,1/2048)},uPlanarRefl:{value:r},uClipWater:{value:0}},u=new Se,p=[],f=new pt({glslVersion:vt,side:Ft,vertexShader:`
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
    `});function m(_){return new pt({glslVersion:vt,vertexColors:_.vertexColors??!0,uniforms:{...l,uAlbedoMap:{value:_.albedo||r},uNormalMap:{value:_.normal||r},uOrmMap:{value:_.orm||r},uMossAlb:{value:o.moss_albedo},uMossNorm:{value:o.moss_normal},uUseTex:{value:_.albedo?1:0},uMossStrength:{value:_.mossStrength??.5},uNormalScale:{value:_.normalScale??1},uRoughnessBase:{value:_.roughnessBase??.65},uSssStrength:{value:_.sssStrength??0}},vertexShader:Uo,fragmentShader:Oo})}function i(_){const q=new pt({glslVersion:vt,side:Ft,vertexColors:_.vertexColors??!0,uniforms:{...l,uMap:{value:_.map},uAlphaCutoff:{value:_.alphaCutoff??.36},uTranslucency:{value:_.translucency??.65},uSssTint:{value:new J(..._.sssTint||[1.1,1.45,.45])},uRoughness:{value:_.roughness??.52},uWindAmp:{value:_.windAmp??.08},uWindFreq:{value:_.windFreq??1.25},uHanging:{value:_.hanging?1:0},uButterfly:{value:_.butterfly?1:0}},vertexShader:Je,fragmentShader:to}),G=new pt({glslVersion:vt,side:Ft,uniforms:{uTime:l.uTime,uMap:{value:_.map},uAlphaCutoff:{value:_.alphaCutoff??.36},uWindAmp:{value:_.windAmp??.08},uWindFreq:{value:_.windFreq??1.25},uHanging:{value:_.hanging?1:0}},vertexShader:eo,fragmentShader:oo});return{mat:q,depthMat:G}}const h=new St(new Fe(2,2,2),new pt({glslVersion:vt,side:We,depthWrite:!1,depthTest:!0,uniforms:{uSunDir:l.uSunDir,uSkyZenith:{value:new J(.2,.44,.9)},uSkyHorizon:{value:new J(1.42,.88,.46)},uSkyMie:{value:new J(1,.66,.28)},uSunDiscColor:{value:new J(20,13,5.8)},uSkyScale:{value:.95}},vertexShader:so,fragmentShader:ao}));h.frustumCulled=!1,h.renderOrder=-10,u.add(h);const x=wt(Do(216)),b=new pt({glslVersion:vt,uniforms:{uSunDir:l.uSunDir,uSunColor:l.uSunColor,uTime:l.uTime,uGIMode:l.uGIMode,uGIBoost:l.uGIBoost,uFlashlight:l.uFlashlight,uCamPos:l.uCamPos,uCamDir:l.uCamDir,uTerrainGI:l.uTerrainGI,uTerrainBent:l.uTerrainBent,uShadowMap:l.uShadowMap,uShadowMatrix:l.uShadowMatrix,uShadowTexelSize:l.uShadowTexelSize,uClipWater:l.uClipWater,uDuffAlb:{value:o.duff_albedo},uDuffNorm:{value:o.duff_normal},uDuffOrm:{value:o.duff_orm},uMossAlb:{value:o.moss_albedo},uMossNorm:{value:o.moss_normal},uMossOrm:{value:o.moss_orm},uPebbleAlb:{value:o.pebbles_albedo},uPebbleNorm:{value:o.pebbles_normal},uRockAlb:{value:o.rock_albedo},uRockNorm:{value:o.rock_normal}},vertexShader:Ho,fragmentShader:Yo}),A=new St(x,b);u.add(A),p.push({mesh:A,depthMat:f});const g={fir:new mt,oak:new mt,birch:new mt,maple:new mt},C={fir:new mt,oak:new mt,birch:new mt,maple:new mt},k=[];for(const _ of s.trees)Ro(_,g[_.species],C[_.species],1,k);const y={fir:{albedo:o.bark_fir_albedo,normal:o.bark_fir_normal,orm:o.bark_fir_orm,mossStrength:.45,normalScale:1.15},oak:{albedo:o.bark_oak_albedo,normal:o.bark_oak_normal,orm:o.bark_oak_orm,mossStrength:.78,normalScale:1.1},birch:{albedo:o.bark_birch_albedo,normal:o.bark_birch_normal,orm:o.bark_birch_orm,mossStrength:.14,normalScale:.78},maple:{albedo:o.bark_oak_albedo,normal:o.bark_oak_normal,orm:o.bark_oak_orm,mossStrength:.65,normalScale:.95}},N={fir:{map:o.card_conifer,alphaCutoff:.34,translucency:.55,windAmp:.08,windFreq:1,sssTint:[.95,1.38,.42]},oak:{map:o.card_broadleaf,alphaCutoff:.36,translucency:.78,windAmp:.11,windFreq:1.2,sssTint:[1.18,1.52,.38]},birch:{map:o.card_birch,alphaCutoff:.34,translucency:.88,windAmp:.14,windFreq:1.55,sssTint:[1.35,1.55,.42]},maple:{map:o.card_broadleaf,alphaCutoff:.36,translucency:.92,windAmp:.12,windFreq:1.35,sssTint:[1.32,1.62,.34]}};for(const _ of["fir","oak","birch","maple"]){const q=new St(wt(g[_].toArrays()),m(y[_]));u.add(q),p.push({mesh:q,depthMat:f});const{mat:G,depthMat:$}=i(N[_]),it=new St(wt(C[_].toArrays()),G);u.add(it),p.push({mesh:it,depthMat:$})}const I=new mt;for(const _ of s.logs)No(_,I);const S=new St(wt(I.toArrays()),m({albedo:o.bark_oak_albedo,normal:o.bark_oak_normal,orm:o.bark_oak_orm,mossStrength:.95,normalScale:1.15}));u.add(S),p.push({mesh:S,depthMat:f});const w=new mt;for(const _ of s.boulders)De(_,w,!1);for(const _ of s.steppingStones)De(_,w,!0);const c=new St(wt(w.toArrays()),m({albedo:o.rock_albedo,normal:o.rock_normal,orm:o.rock_orm,mossStrength:.88,normalScale:1.12}));u.add(c),p.push({mesh:c,depthMat:f});const d=new co,v=new lo,M=wt(Io(9)),{mat:z,depthMat:T}=i({map:o.card_fern,alphaCutoff:.34,translucency:.88,windAmp:.055,windFreq:1.45,sssTint:[1.1,1.55,.34],roughness:.48}),B=new Rt(M,z,s.ferns.length);s.ferns.forEach((_,q)=>{d.position.set(_.x,_.y,_.z),d.rotation.set(0,_.rotY,0),d.scale.setScalar(_.scale),d.updateMatrix(),B.setMatrixAt(q,d.matrix),v.setRGB(.86*_.tint,.98*_.tint,.8*_.tint),B.setColorAt(q,v)}),B.instanceMatrix.needsUpdate=!0,B.instanceColor.needsUpdate=!0,u.add(B),p.push({mesh:B,depthMat:T});const H=wt(Re(3,.82,.78,.16)),{mat:V}=i({map:o.card_wildflowers,alphaCutoff:.36,translucency:.38,windAmp:.045,windFreq:1.8,sssTint:[.95,.95,.9],roughness:.62}),D=new Rt(H,V,s.wildflowers.length);s.wildflowers.forEach((_,q)=>{d.position.set(_.x,_.y,_.z),d.rotation.set(0,_.rotY,0),d.scale.setScalar(_.scale),d.updateMatrix(),D.setMatrixAt(q,d.matrix),v.setRGB(_.tint,_.tint,_.tint),D.setColorAt(q,v)}),D.instanceMatrix.needsUpdate=!0,D.instanceColor.needsUpdate=!0,u.add(D);const R=wt(Re(3,.92,.82,.24)),{mat:F}=i({map:o.card_grass,alphaCutoff:.34,translucency:.76,windAmp:.068,windFreq:1.7,sssTint:[1.15,1.42,.38],roughness:.58}),L=new Rt(R,F,s.grasses.length);s.grasses.forEach((_,q)=>{d.position.set(_.x,_.y,_.z),d.rotation.set(0,_.rotY,0),d.scale.setScalar(_.scale),d.updateMatrix(),L.setMatrixAt(q,d.matrix),v.setRGB(.9*_.tint,.98*_.tint,.82*_.tint),L.setColorAt(q,v)}),L.instanceMatrix.needsUpdate=!0,L.instanceColor.needsUpdate=!0,u.add(L);const E=wt(Fo()),U=s.shrubs.filter(_=>_.kind==="broadleaf"),tt=s.shrubs.filter(_=>_.kind==="conifer");for(const[_,q]of[[U,o.card_broadleaf],[tt,o.card_conifer]]){if(!_.length)continue;const{mat:G,depthMat:$}=i({map:q,alphaCutoff:.34,translucency:.65,windAmp:.06,windFreq:1.15,sssTint:[1.05,1.42,.38],roughness:.58}),it=new Rt(E,G,_.length);_.forEach((xt,Dt)=>{d.position.set(xt.x,xt.y,xt.z),d.rotation.set(0,xt.rotY,0),d.scale.setScalar(xt.scale),d.updateMatrix(),it.setMatrixAt(Dt,d.matrix),v.setRGB(.84*xt.tint,.96*xt.tint,.78*xt.tint),it.setColorAt(Dt,v)}),it.instanceMatrix.needsUpdate=!0,it.instanceColor.needsUpdate=!0,u.add(it),p.push({mesh:it,depthMat:$})}if(k.length>0){const _=wt(Wo()),{mat:q}=i({map:o.card_hanging_moss,alphaCutoff:.3,translucency:.85,windAmp:.12,windFreq:1.05,hanging:!0,sssTint:[1.15,1.4,.65],roughness:.78}),G=new Rt(_,q,k.length);k.forEach(($,it)=>{d.position.set($.x,$.y,$.z),d.rotation.set(0,$.rotY,0),d.scale.set($.width,$.height,$.width),d.updateMatrix(),G.setMatrixAt(it,d.matrix),v.setRGB(.88,.94,.78),G.setColorAt(it,v)}),G.instanceMatrix.needsUpdate=!0,G.instanceColor.needsUpdate=!0,u.add(G)}const X={chanterelle:[],amanita:[],bracket:[]};for(const _ of s.mushrooms)X[_.kind].push(_);const j={chanterelle:wt(Bo()),amanita:wt(Lo()),bracket:wt(_o())},K=m({albedo:null,mossStrength:0,roughnessBase:.52,sssStrength:.22});for(const _ of["chanterelle","amanita","bracket"]){const q=X[_];if(!q.length)continue;const G=new Rt(j[_],K,q.length);q.forEach(($,it)=>{d.position.set($.x,$.y,$.z),d.rotation.set($.tiltX,$.rotY,$.tiltZ),d.scale.setScalar($.scale),d.updateMatrix(),G.setMatrixAt(it,d.matrix),v.setRGB(1,1,1),G.setColorAt(it,v)}),G.instanceMatrix.needsUpdate=!0,G.instanceColor.needsUpdate=!0,u.add(G)}const et=wt(Eo()),{mat:nt}=i({map:o.card_butterfly,alphaCutoff:.32,translucency:.62,windAmp:0,butterfly:!0,sssTint:[1.25,1.12,.75],roughness:.45}),Q=new Rt(et,nt,s.butterflies.length);s.butterflies.forEach((_,q)=>{_.hueShift>.62?v.setRGB(.45,.85,1.35):v.setRGB(1.1,1,.9),Q.setColorAt(q,v)}),Q.instanceColor.needsUpdate=!0,Q.frustumCulled=!1,u.add(Q);const ut=wt(Go()),gt=m({albedo:null,mossStrength:0,roughnessBase:.28,sssStrength:.25,vertexColors:!0});gt.side=Ft;const dt=new Rt(ut,gt,s.dragonflies.length);s.dragonflies.forEach((_,q)=>{v.setRGB(1,1,1),dt.setColorAt(q,v)}),dt.instanceColor.needsUpdate=!0,dt.frustumCulled=!1,u.add(dt);const Ct=new uo(.11,8,6);Ct.scale(.3,.4,1.85);const Tt=m({albedo:null,mossStrength:0,roughnessBase:.35,sssStrength:.12,vertexColors:!1}),yt=new Rt(Ct,Tt,s.trout.length);s.trout.forEach((_,q)=>{v.setRGB(.16,.2,.14),yt.setColorAt(q,v)}),yt.instanceColor.needsUpdate=!0,yt.frustumCulled=!1,u.add(yt);const W=new Et;W.setAttribute("position",new Yt([0,0,.35,-.75,.06,-.1,0,0,-.25,0,0,.35,0,0,-.25,.75,.06,-.1],3)),W.computeVertexNormals();const Y=m({albedo:null,mossStrength:0,roughnessBase:.7,vertexColors:!1});Y.side=Ft;const O=new Rt(W,Y,s.birds.length);s.birds.forEach((_,q)=>{v.setRGB(.12,.11,.1),O.setColorAt(q,v)}),O.instanceColor.needsUpdate=!0,O.frustumCulled=!1,u.add(O);const at=new pt({glslVersion:vt,transparent:!0,depthWrite:!1,uniforms:{...l},vertexShader:qo,fragmentShader:Zo}),bt=new St(ts(),at);bt.renderOrder=2,u.add(bt);const lt=new pt({glslVersion:vt,transparent:!0,depthWrite:!1,side:Ft,uniforms:{...l},vertexShader:Xo,fragmentShader:jo}),It=new St(es(),lt);It.renderOrder=3,u.add(It);const kt=os(l);kt.renderOrder=4,u.add(kt);function Ut(_){for(let q=0;q<s.butterflies.length;q++){const G=s.butterflies[q],$=_*G.speed+G.phase,it=G.cx+Math.cos($)*G.rx,xt=G.cz+Math.sin($*2)*G.rz*.55,Dt=G.cy+Math.sin($*3.1+G.phase)*.35,Gt=-Math.sin($)*G.rx*G.speed,$t=Math.cos($*2)*G.rz*1.1*G.speed;d.position.set(it,Dt,xt),d.rotation.set(.18*Math.sin(_*2.5+G.phase),Math.atan2(Gt,$t),.25*Math.cos($)),d.scale.setScalar(G.scale),d.updateMatrix(),Q.setMatrixAt(q,d.matrix)}Q.instanceMatrix.needsUpdate=!0;for(let q=0;q<s.dragonflies.length;q++){const G=s.dragonflies[q],$=_*G.speed+G.phase,it=$+.35*Math.sin($*2),xt=G.cx+Math.cos(it)*G.rx,Dt=G.cz+Math.sin(it*.7)*G.rz,Gt=G.cy+Math.sin(_*4.2+G.phase)*.08,$t=-Math.sin(it)*G.rx,ro=Math.cos(it*.7)*G.rz*.7;d.position.set(xt,Gt,Dt),d.rotation.set(0,Math.atan2($t,ro),0),d.scale.setScalar(1.35),d.updateMatrix(),dt.setMatrixAt(q,d.matrix)}dt.instanceMatrix.needsUpdate=!0;for(let q=0;q<s.trout.length;q++){const G=s.trout[q],$=_*G.speed+G.phase,it=G.cx+Math.cos($)*G.rx,xt=G.cz+Math.sin($)*G.rz,Dt=-Math.sin($)*G.rx*G.speed,Gt=Math.cos($)*G.rz*G.speed;d.position.set(it,G.cy+Math.sin(_*1.1+G.phase)*.04,xt),d.rotation.set(0,Math.atan2(Dt,Gt)+Math.sin(_*7.5+G.phase)*.09,0),d.scale.setScalar(G.scale),d.updateMatrix(),yt.setMatrixAt(q,d.matrix)}yt.instanceMatrix.needsUpdate=!0;for(let q=0;q<s.birds.length;q++){const G=s.birds[q],$=_*G.speed+G.phase,it=G.cx+Math.cos($)*G.rx,xt=G.cz+Math.sin($)*G.rz,Dt=G.cy+Math.sin($*2)*1.4,Gt=-Math.sin($)*G.rx*G.speed,$t=Math.cos($)*G.rz*G.speed;d.position.set(it,Dt,xt),d.rotation.set(.1*Math.cos(_*5+G.phase),Math.atan2(Gt,$t),G.speed>0?-.25:.25),d.scale.setScalar(G.scale),d.updateMatrix(),O.setMatrixAt(q,d.matrix)}O.instanceMatrix.needsUpdate=!0}function jt(){const _=new Set,q=new Set;u.traverse(G=>{G.geometry&&q.add(G.geometry),G.material&&_.add(G.material)});for(const G of p)G.depthMat&&_.add(G.depthMat);for(const G of q)G.dispose();for(const G of _)G.dispose();for(const G of Object.values(o))G?.dispose();r.dispose(),t.dispose?.()}return{id:"sylva",scene:u,layout:s,shared:l,dummyTex:r,shadowCasters:p,waterMesh:bt,waterY:rt,cascadeMesh:It,pollenPts:kt,skyConfig:{sunDir:Wt,sunColor:[14.5,9,3.6],shadowExtent:26,shadowFocusDist:11,volumetricColor:[1.12,.78,.36],volumetricIntensity:.48,exposureBase:.96,useCanopyAdaptation:!0},updateFauna:Ut,update:Ut,dispose:jt}}const as=`
out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out vec3 vColor;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  #ifdef USE_COLOR
    vColor = color;
  #else
    vColor = vec3(1.0);
  #endif
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ns=`
precision highp float;
precision highp sampler3D;

const float PI = 3.14159265359;

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
uniform int uGIMode;       // 0 = Full PBR + C++ GI, 1 = Direct Only, 2 = C++ GI Bounce Only
uniform float uGIBoost;
uniform float uFlashlight;
uniform vec3 uCamPos;
uniform vec3 uCamDir;

uniform float uWorldSize;
uniform float uWaterY;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uFogCool;
uniform vec3 uFogWarm;
uniform float uFogDensity;

// Strictly 10 fragment samplers total (6 full units under 16-sampler mobile/iOS WebGL2 limit!):
uniform sampler3D uProbeSH0;
uniform sampler3D uProbeSHX;
uniform sampler3D uProbeSHY;
uniform sampler3D uProbeSHZ;
uniform vec3 uProbeMin;
uniform vec3 uProbeMax;

uniform sampler2D uTerrainGI;
uniform sampler2D uTerrainBent;
uniform sampler2D uShadowMap;
uniform mat4 uShadowMatrix;
uniform vec2 uShadowTexelSize;

uniform sampler2D uAlbedoMap;
uniform sampler2D uNormalMap;
uniform sampler2D uOrmMap;

uniform float uUseTex;
uniform float uNormalScale;
uniform float uRoughnessBase;
uniform float uMetalness;
uniform float uUseFloorLM;
uniform float uEmissive;
uniform float uEmissiveGain;
uniform float uClipWater;
uniform float uWetEdge;
uniform float uClubSparkle;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec3 vColor;

out vec4 fragColor;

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
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i), hash31(i + vec3(1,0,0)), f.x),
        mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
        mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

vec3 sampleProbeGI(vec3 worldPos, vec3 N) {
  vec3 uvw = clamp((worldPos - uProbeMin) / max(uProbeMax - uProbeMin, vec3(0.01)), 0.015, 0.985);
  vec3 c0 = texture(uProbeSH0, uvw).rgb;
  vec3 cx = texture(uProbeSHX, uvw).rgb;
  vec3 cy = texture(uProbeSHY, uvw).rgb;
  vec3 cz = texture(uProbeSHZ, uvw).rgb;
  vec3 irr = c0 + cx * N.x + cy * N.y + cz * N.z;
  return max(irr, c0 * 0.25) * uGIBoost;
}

float sampleShadow(vec3 worldPos, vec3 N) {
  float sunMag = uSunColor.x + uSunColor.y + uSunColor.z;
  if (sunMag < 0.01) return 0.0;
  float ndl = saturate(dot(N, uSunDir));
  vec3 biasedPos = worldPos + N * mix(0.07, 0.02, ndl) + uSunDir * 0.03;
  vec4 sc = uShadowMatrix * vec4(biasedPos, 1.0);
  vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
  if (proj.x < 0.002 || proj.x > 0.998 || proj.y < 0.002 || proj.y > 0.998 || proj.z > 0.999) {
    vec2 uv = clamp(worldPos.xz / uWorldSize + 0.5, 0.002, 0.998);
    return texture(uTerrainBent, uv).a;
  }

  float angle = interleavedGradientNoise(gl_FragCoord.xy) * 6.2831853;
  float ca = cos(angle), sa = sin(angle);
  mat2 rot = mat2(ca, -sa, sa, ca);
  float shadow = 0.0;
  float depthBias = mix(0.00055, 0.00018, ndl);
  const int SAMPLES = 12;
  for (int i = 0; i < SAMPLES; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / float(SAMPLES));
    float theta = fi * 2.3999632;
    vec2 off = rot * (vec2(cos(theta), sin(theta)) * r * 2.2) * uShadowTexelSize;
    float mapDepth = texture(uShadowMap, proj.xy + off).r;
    shadow += (proj.z - depthBias <= mapDepth) ? 1.0 : 0.0;
  }
  return shadow / float(SAMPLES);
}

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

vec3 evalDirectPBR(vec3 albedo, vec3 N, vec3 V, float roughness, float metalness, float shadow) {
  if (uGIMode == 2) return vec3(0.0);
  float NdotL = max(dot(N, uSunDir), 0.0);
  if (NdotL <= 0.0001 || shadow <= 0.0001) return vec3(0.0);

  vec3 hRaw = uSunDir + V;
  vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
  float NdotV = max(dot(N, V), 0.001);
  float NdotH = max(dot(N, H), 0.0);
  float VdotH = saturate(dot(V, H));

  float r = clamp(roughness, 0.08, 1.0);
  float a = r * r;
  float a2 = a * a;
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  float D = min(a2 / (PI * denom * denom + 1e-5), 80.0);

  float k = (r + 1.0);
  k = (k * k) / 8.0;
  float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));

  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  float omv = max(1.0 - VdotH, 1e-4);
  vec3 F = F0 + (1.0 - F0) * (omv * omv * omv * omv * omv);

  vec3 spec = min((D * G * F) / (4.0 * NdotV * NdotL + 0.001), vec3(4.5));
  vec3 kD = (vec3(1.0) - F) * (1.0 - metalness);
  return (kD * albedo / PI * uSunColor + min(spec * uSunColor, vec3(4.5))) * NdotL * shadow;
}

vec3 evalFlashlight(vec3 worldPos, vec3 albedo, vec3 N, vec3 V, float roughness) {
  if (uFlashlight < 0.01) return vec3(0.0);
  vec3 toLight = uCamPos + vec3(0.0, -0.18, 0.0) - worldPos;
  float dist = length(toLight);
  if (dist > 24.0) return vec3(0.0);
  vec3 L = toLight / max(dist, 0.001);
  float spot = dot(-L, normalize(uCamDir));
  float cone = smoothstep(0.75, 0.96, spot);
  if (cone <= 0.001) return vec3(0.0);
  float atten = 1.0 / (1.0 + 0.08 * dist + 0.038 * dist * dist);
  float ndl = max(dot(N, L), 0.0);
  vec3 hRaw = L + V;
  vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
  float spec = pow(max(dot(N, H), 1e-4), mix(48.0, 6.0, roughness)) * (1.0 - roughness) * 0.25;
  vec3 lampCol = vec3(1.0, 0.84, 0.58) * 8.0 * uFlashlight * cone * atten;
  return (albedo / PI + vec3(spec)) * lampCol * ndl;
}

vec3 applyAtmosphere(vec3 color, vec3 worldPos) {
  if (uGIMode == 1) return color;
  vec3 viewVec = worldPos - uCamPos;
  float dist = length(viewVec);
  vec3 V = viewVec / max(dist, 0.001);
  float effectiveDist = max(dist - 3.5, 0.0);
  float fogAmount = clamp(1.0 - exp(-effectiveDist * uFogDensity), 0.0, 0.72);
  float sunAlign = max(dot(V, uSunDir), 0.0);
  vec3 fogCol = mix(uFogCool, uFogWarm, (sunAlign * sunAlign * sunAlign) * 0.65 + 0.12 * saturate(V.y));
  return mix(color, fogCol, fogAmount);
}

void main() {
  if (uClipWater > 0.5 && vWorldPos.y < uWaterY - 0.04) discard;

  // Emissive HDR light fixtures (neon tubes, backlit bar wall, flickering mall signs, London embers!)
  if (uEmissive > 0.5) {
    vec3 em = vColor * uEmissiveGain;
    // Gentle subtle shimmer for London embers or club neon warmth
    em = applyAtmosphere(em, vWorldPos);
    fragColor = vec4(clamp(em, vec3(0.0), vec3(24.0)), 1.0);
    return;
  }

  vec3 Ngeo = normalize(vNormal);
  if (!gl_FrontFacing) Ngeo = -Ngeo;
  vec3 V = normalize(uCamPos - vWorldPos);

  vec3 albedo = vColor;
  vec3 N = Ngeo;
  float ao = 1.0;
  float roughness = uRoughnessBase;
  float metalness = uMetalness;

  if (uUseTex > 0.5) {
    vec3 texAlb = texture(uAlbedoMap, vUv).rgb;
    vec3 texNorm = texture(uNormalMap, vUv).rgb;
    vec3 texOrm = texture(uOrmMap, vUv).rgb;
    float macro = vnoise3(vWorldPos * 0.22);
    albedo = texAlb * vColor * mix(0.90, 1.10, macro);
    ao = texOrm.r;
    roughness = mix(texOrm.g, uRoughnessBase, 0.22);
    N = perturbNormal(Ngeo, vWorldPos, vUv, texNorm, uNormalScale);
  } else {
    float n = vnoise3(vWorldPos * 12.0);
    albedo *= mix(0.92, 1.08, n);
  }

  // Subtle damp rain sheen on London cobbles / Mall fountain wet rim
  if (uWetEdge > 0.01) {
    float wetPatch = smoothstep(0.32, 0.75, vnoise3(vWorldPos * 0.35 + vec3(2.1))) * smoothstep(0.6, -0.05, vWorldPos.y);
    float w = wetPatch * uWetEdge;
    albedo *= mix(1.0, 0.62, w);
    roughness = mix(roughness, 0.22, w);
  }

  float shadow = sampleShadow(vWorldPos, Ngeo);
  vec3 direct = evalDirectPBR(albedo, N, V, roughness, metalness, shadow);

  // Hybrid C++ 4-Bounce GI: sharp floor HDR lightmap on ground plane + 3D L1 SH volume everywhere else!
  vec3 probeGI = sampleProbeGI(vWorldPos + Ngeo * 0.16, N);
  vec3 giIrr = probeGI;
  float skyVis = saturate(0.25 + 0.55 * N.y);
  if (uUseFloorLM > 0.5 && vWorldPos.y < 1.85) {
    vec2 luv = clamp(vWorldPos.xz / uWorldSize + 0.5, 0.003, 0.997);
    vec4 fl = texture(uTerrainGI, luv);
    vec4 bn = texture(uTerrainBent, luv);
    vec3 bRaw = bn.rgb * 2.0 - 1.0 + vec3(0.0, 0.002, 0.0);
    vec3 bDir = bRaw * inversesqrt(max(dot(bRaw, bRaw), 1e-6));
    float dirMod = mix(0.78, 1.22, saturate(dot(N, bDir) * 0.5 + 0.5));
    vec3 floorGI = max(fl.rgb, vec3(0.0)) * dirMod * uGIBoost;
    float blend = smoothstep(1.85, 0.65, vWorldPos.y) * smoothstep(0.35, 0.85, Ngeo.y);
    giIrr = mix(probeGI, floorGI, blend * 0.82);
    skyVis = mix(skyVis, fl.a, blend);
  }

  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  vec3 kD = (1.0 - metalness) * (1.0 - F0);
  vec3 indirectDiff = (uGIMode == 1) ? (albedo * vec3(0.025, 0.028, 0.032)) : (kD * albedo * giIrr * ao);

  // Indirect Specular IBL (reflects directional SH probe color on metals/marble/mirror ball + soft sky!)
  vec3 R = reflect(-V, N);
  float NdotV = saturate(dot(N, V));
  float omv = max(1.0 - NdotV, 1e-4);
  vec3 F = F0 + (max(vec3(1.0 - roughness), F0) - F0) * (omv * omv * omv * omv * omv);
  vec3 probeRefl = sampleProbeGI(vWorldPos + R * 1.4, R);
  float up = saturate(R.y);
  float horiz = pow(max(1.0 - up, 1e-4), 2.8);
  vec3 ambSky = mix(uSkyZenith, uSkyHorizon, horiz);
  vec3 envRefl = mix(probeRefl * 1.35, ambSky, skyVis * (1.0 - roughness * 0.65) * 0.45);
  vec3 indirectSpec = (uGIMode == 1) ? vec3(0.0) : min(envRefl * F * mix(0.55, 1.35, metalness) * (1.0 - roughness * 0.72) * ao, vec3(4.5));

  // Subtle orbiting faceted mirror-ball sparkles sweeping across Club Velour walls & booths!
  vec3 discoSparkle = vec3(0.0);
  if (uClubSparkle > 0.5 && uGIMode != 1) {
    vec3 fromBall = vWorldPos - vec3(0.0, 4.55, 0.0);
    float bDist = length(fromBall);
    if (bDist > 0.8 && bDist < 17.5) {
      vec3 bd = fromBall / bDist;
      float az = atan(bd.z, bd.x) + uTime * 0.22;
      float el = asin(clamp(bd.y, -1.0, 1.0));
      float gx = fract(az * 7.5 / PI) - 0.5;
      float gy = fract(el * 6.5 / PI) - 0.5;
      float spot = exp(-(gx * gx + gy * gy) * 140.0) * saturate(dot(N, -bd));
      float atten = 1.0 / (1.0 + 0.025 * bDist * bDist);
      vec3 tint = mix(vec3(1.0, 0.52, 0.82), vec3(0.68, 0.78, 1.0), fract(floor(az * 7.5 / PI) * 0.37));
      discoSparkle = albedo * tint * spot * atten * 2.4;
    }
  }

  vec3 lantern = evalFlashlight(vWorldPos, albedo, N, V, roughness);
  vec3 color = direct + indirectDiff + indirectSpec + discoSparkle + lantern;
  color = applyAtmosphere(color, vWorldPos);
  fragColor = vec4(clamp(color, vec3(0.0), vec3(24.0)), 1.0);
}
`,rs=`
in float aDepth;
in vec2 aFlow;

out vec3 vWorldPos;
out vec4 vClipPos;
out float vDepth;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vDepth = aDepth;
  vClipPos = projectionMatrix * viewMatrix * wp;
  gl_Position = vClipPos;
}
`,is=`
precision highp float;
precision highp sampler3D;

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
uniform int uGIMode;
uniform float uGIBoost;
uniform vec3 uCamPos;

uniform vec3 uFogCool;
uniform vec3 uFogWarm;
uniform float uFogDensity;

uniform sampler3D uProbeSH0;
uniform sampler3D uProbeSHX;
uniform sampler3D uProbeSHY;
uniform sampler3D uProbeSHZ;
uniform vec3 uProbeMin;
uniform vec3 uProbeMax;
uniform sampler2D uTerrainBent;
uniform sampler2D uShadowMap;
uniform mat4 uShadowMatrix;
uniform sampler2D uPlanarRefl;

uniform float uMirrorMode;    // 0.0 = rainwater pool/puddle, 1.0 = polished black marble floor mirror
uniform float uReflStrength;  // 0.55..0.92
uniform vec3 uWaterTint;      // deep puddle/fountain/marble tint

in vec3 vWorldPos;
in vec4 vClipPos;
in float vDepth;

out vec4 fragColor;

float saturate(float x) { return clamp(x, 0.0, 1.0); }

float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float vnoise3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i), hash31(i + vec3(1,0,0)), f.x),
        mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
        mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

vec3 sampleProbeGI(vec3 worldPos, vec3 N) {
  vec3 uvw = clamp((worldPos - uProbeMin) / max(uProbeMax - uProbeMin, vec3(0.01)), 0.015, 0.985);
  vec3 c0 = texture(uProbeSH0, uvw).rgb;
  vec3 cx = texture(uProbeSHX, uvw).rgb;
  vec3 cy = texture(uProbeSHY, uvw).rgb;
  vec3 cz = texture(uProbeSHZ, uvw).rgb;
  return max(c0 + cx * N.x + cy * N.y + cz * N.z, c0 * 0.25) * uGIBoost;
}

vec3 calmRippleNormal(vec2 p, float t) {
  float n1 = vnoise3(vec3(p * 2.4, t * 0.22));
  float n2 = vnoise3(vec3(p * 2.4 + vec2(0.14, 0.0), t * 0.22));
  float n3 = vnoise3(vec3(p * 2.4 + vec2(0.0, 0.14), t * 0.22));
  vec2 d = vec2(n2 - n1, n3 - n1) * 0.055;
  // Concentric occasional gentle skylight rain-drop ring near center of Mall fountain
  float r = length(p);
  float ring = sin(r * 11.0 - t * 3.8) * exp(-r * 0.85) * 0.008;
  d += (r > 0.01 ? (p / r) * ring : vec2(0.0));
  return normalize(vec3(-d.x, 1.0, -d.y));
}

void main() {
  if (vDepth <= 0.002) discard;

  vec3 V = normalize(uCamPos - vWorldPos);
  vec3 N = (uMirrorMode > 0.5)
    ? vec3(0.0, 1.0, 0.0)
    : calmRippleNormal(vWorldPos.xz, uTime);

  // Subtle tile-vein roughness modulation on Club Velour polished black marble mirror floor
  float distort = (uMirrorMode > 0.5) ? 0.008 : 0.045;
  vec2 tileGrad = (uMirrorMode > 0.5)
    ? vec2(vnoise3(vec3(vWorldPos.xz * 2.1, 1.3)) - 0.5, vnoise3(vec3(vWorldPos.xz * 2.1, 4.7)) - 0.5) * 0.18
    : N.xz;

  vec2 ndc = vClipPos.xy / max(vClipPos.w, 0.0001) * 0.5 + 0.5;
  vec2 reflUv = vec2(1.0 - ndc.x, 1.0 - ndc.y) + tileGrad * distort;
  reflUv = clamp(reflUv, 0.004, 0.996);

  vec3 rawRefl = texture(uPlanarRefl, reflUv).rgb;
  vec3 planarRefl = vec3(
    (isnan(rawRefl.x) || isinf(rawRefl.x)) ? 0.04 : max(rawRefl.x, 0.0),
    (isnan(rawRefl.y) || isinf(rawRefl.y)) ? 0.04 : max(rawRefl.y, 0.0),
    (isnan(rawRefl.z) || isinf(rawRefl.z)) ? 0.04 : max(rawRefl.z, 0.0)
  );
  // Soft HDR compression keeps vibrant neon/arch reflections rich without blinding blowouts
  planarRefl = planarRefl / (vec3(1.0) + planarRefl * 0.35);

  float NdotV = saturate(dot(vec3(0.0, 1.0, 0.0), V));
  float omv = max(1.0 - NdotV, 1e-4);
  float schlick = 0.04 + 0.96 * (omv * omv * omv * omv * omv);

  vec3 gi = sampleProbeGI(vWorldPos + vec3(0.0, 0.25, 0.0), vec3(0.0, 1.0, 0.0));
  vec3 baseCol = uWaterTint * (0.45 + gi * 1.15);

  vec3 surfCol;
  float opacity;
  if (uMirrorMode > 0.5) {
    // Polished Nero Marquina black marble overlay: translucent mirror sheen letting dark gold-veined marble show through!
    float sheen = clamp(0.18 + schlick * 0.72, 0.18, 0.78) * uReflStrength;
    // Soft glossy marble-vein variation
    float vein = smoothstep(0.25, 0.85, vnoise3(vec3(vWorldPos.xz * 1.35, 3.1)));
    surfCol = planarRefl * (0.85 + 0.25 * vein);
    opacity = sheen * mix(0.68, 1.0, vein);
  } else {
    float fresnel = clamp(schlick * 1.15, 0.08, 0.90);
    // Gentle sunlit sparkle on London puddles / Mall fountain
    vec3 hRaw = uSunDir + V;
    vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
    float ndh = dot(N, H);
    float spec = ndh > 0.01 ? pow(ndh, 520.0) * 0.16 : 0.0;
    vec3 glint = uSunColor * spec * (uGIMode == 2 ? 0.0 : 1.0);
    surfCol = mix(baseCol, planarRefl * uReflStrength, fresnel) + glint;
    float edgeFade = smoothstep(0.008, 0.11, vDepth);
    opacity = edgeFade * clamp(mix(0.32, 0.90, fresnel), 0.0, 0.92);
  }

  // Match world aerial perspective
  if (uGIMode != 1) {
    vec3 viewVec = vWorldPos - uCamPos;
    float dist = length(viewVec);
    vec3 dir = viewVec / max(dist, 0.001);
    float fogAmount = clamp(1.0 - exp(-max(dist - 3.5, 0.0) * uFogDensity), 0.0, 0.72);
    float sunAlign = max(dot(dir, uSunDir), 0.0);
    vec3 fogCol = mix(uFogCool, uFogWarm, (sunAlign * sunAlign * sunAlign) * 0.65);
    surfCol = mix(surfCol, fogCol, fogAmount);
  }

  fragColor = vec4(clamp(surfCol, vec3(0.0), vec3(12.0)), opacity);
}
`,cs=`
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ls=`
precision highp float;
out vec4 fragColor;
void main() {
  fragColor = vec4(gl_FragCoord.z, 0.0, 0.0, 1.0);
}
`;function us(e){const t=new Et;return t.setAttribute("position",new ft(e.positions,3)),t.setAttribute("normal",new ft(e.normals,3)),t.setAttribute("uv",new ft(e.uvs,2)),e.colors&&t.setAttribute("color",new ft(e.colors,3)),t.setIndex(new ft(e.indices,1)),t.computeBoundingSphere(),t}function ds(e){const t=new Et;return t.setAttribute("position",new ft(e.positions,3)),t.setAttribute("aDepth",new ft(e.depths,1)),t.setAttribute("aFlow",new ft(e.flows,2)),t.setIndex(new ft(e.indices,1)),t.computeBoundingSphere(),t}function hs(){const e=new re(new Uint8Array([128,128,128,255]),1,1,_t);return e.needsUpdate=!0,e}function fs(e,t){const a=e==="club",n=e==="london",o=a?420:620,s=new Float32Array(o*3),r=new Float32Array(o*3),l=a?15.5:n?11:17,u=a?16.5:n?22:24,p=a?4.8:n?11:10.5;for(let x=0;x<o;x++)s[x*3]=(Math.random()*2-1)*l,s[x*3+1]=.35+Math.random()*p,s[x*3+2]=(Math.random()*2-1)*u,r[x*3]=Math.random()*6.283,r[x*3+1]=.5+Math.random()*1.4,r[x*3+2]=.6+Math.random()*1.1;const f=new Et;f.setAttribute("position",new ft(s,3)),f.setAttribute("aSeed",new ft(r,3));const m=a?new J(1.4,.52,.95):n?new J(.95,.64,.44):new J(1.15,.96,.7),i=new pt({glslVersion:vt,transparent:!0,depthWrite:!1,blending:Le,uniforms:{uTime:t.uTime,uPartColor:{value:m},uDriftUp:{value:n?.35:.08}},vertexShader:`
      in vec3 aSeed;
      uniform float uTime;
      uniform float uDriftUp;
      out float vAlpha;
      out float vTint;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.26 * aSeed.y + aSeed.x) * 0.65;
        p.y += mod(uTime * uDriftUp * aSeed.y + aSeed.x, 4.0) * 0.25 + cos(uTime * 0.21 * aSeed.y + aSeed.x) * 0.35;
        p.z += cos(uTime * 0.24 * aSeed.y - aSeed.x) * 0.65;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float dist = max(-mv.z, 0.5);
        vAlpha = smoothstep(28.0, 4.5, dist) * smoothstep(0.6, 2.0, dist) * (0.45 + 0.55 * sin(uTime * 1.3 + aSeed.x * 3.0));
        vAlpha = max(vAlpha, 0.0);
        vTint = fract(aSeed.x * 1.73);
        gl_PointSize = clamp((19.0 * aSeed.z) / dist, 1.4, 7.5);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      precision highp float;
      uniform vec3 uPartColor;
      in float vAlpha;
      in float vTint;
      out vec4 fragColor;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d2 = dot(c, c);
        if (d2 > 0.25) discard;
        float soft = exp(-d2 * 18.0);
        vec3 col = mix(uPartColor, uPartColor.bgr * 0.8 + vec3(0.2), vTint * 0.35);
        fragColor = vec4(col * 0.72, soft * vAlpha * 0.55);
      }
    `}),h=new _e(f,i);return h.frustumCulled=!1,h.renderOrder=4,h}const ms={mall:{base:"./media/textures/mall",pbr:["terrazzo","plaster","shutter","concrete"],cards:["card_palm"]},club:{base:"./media/textures/club",pbr:["marble","velvet","walnut","carpet"],cards:[]},london:{base:"./media/textures/london",pbr:["cobbles","brick","rubble","sandbag"],cards:[]}},ps={mall:wo,club:yo,london:Po};async function ge(e,t,a,n=()=>{}){const o=ps[e],s=ms[e];if(!o||!s)throw new Error(`Unknown architectural world: ${e}`);n("Loading architectural PBR textures",.48);const r=new Be,l=Math.min(8,t.capabilities.getMaxAnisotropy()),u={};function p(M,z=!1,T=!0){return new Promise((B,H)=>{r.load(M,V=>{V.wrapS=T?ie:At,V.wrapT=T?ie:At,V.anisotropy=l,V.colorSpace=z?Ee:Ge,V.needsUpdate=!0,B(V)},void 0,()=>H(new Error(`Failed to load texture ${M}`)))})}const f=[];for(const M of s.pbr)f.push(p(`${s.base}/${M}_albedo.webp`,!0,!0).then(z=>{u[`${M}_albedo`]=z})),f.push(p(`${s.base}/${M}_normal.webp`,!1,!0).then(z=>{u[`${M}_normal`]=z})),f.push(p(`${s.base}/${M}_orm.webp`,!1,!0).then(z=>{u[`${M}_orm`]=z}));for(const M of s.cards)f.push(p(`${s.base}/${M}.webp`,!0,!1).then(z=>{u[M]=z}));await Promise.all(f),n("Constructing world architecture",.78);const m=o(),i=m.skyConfig,h=new Se,x=hs(),b=[],g={uSunDir:{value:new J(...i.sunDir).normalize()},uSunColor:{value:new J(...i.sunColor)},uTime:{value:0},uGIMode:{value:0},uGIBoost:{value:e==="club"?1.18:1.02},uFlashlight:{value:0},uCamPos:{value:new J},uCamDir:{value:new J(0,0,-1)},uWorldSize:{value:m.worldSize},uWaterY:{value:m.waterY},uSkyZenith:{value:new J(...i.skyZenith)},uSkyHorizon:{value:new J(...i.skyHorizon)},uFogCool:{value:new J(...i.fogCool)},uFogWarm:{value:new J(...i.fogWarm)},uFogDensity:{value:i.fogDensity},uProbeSH0:{value:a.probeSH0},uProbeSHX:{value:a.probeSHX},uProbeSHY:{value:a.probeSHY},uProbeSHZ:{value:a.probeSHZ},uProbeMin:{value:a.probeMin},uProbeMax:{value:a.probeMax},uTerrainGI:{value:a.terrainGITex},uTerrainBent:{value:a.terrainBentTex},uShadowMap:{value:x},uShadowMatrix:{value:new Xt},uShadowTexelSize:{value:new ye(1/2048,1/2048)},uPlanarRefl:{value:x},uClipWater:{value:0}},C=new pt({glslVersion:vt,vertexShader:cs,fragmentShader:ls}),k=new St(new Fe(2,2,2),new pt({glslVersion:vt,side:We,depthWrite:!1,depthTest:!0,uniforms:{uSunDir:g.uSunDir,uSkyZenith:g.uSkyZenith,uSkyHorizon:g.uSkyHorizon,uSkyMie:{value:new J(...i.skyMie)},uSunDiscColor:{value:new J(...i.sunDiscColor)},uSkyScale:{value:i.skyScale}},vertexShader:so,fragmentShader:ao}));k.frustumCulled=!1,k.renderOrder=-10,h.add(k);const y={terrazzo:{tex:"terrazzo",rough:.34,metal:0,normalScale:.72,floorLM:1,wetEdge:.25},plaster:{tex:"plaster",rough:.84,metal:0,normalScale:.85,floorLM:0},shutter:{tex:"shutter",rough:.44,metal:.65,normalScale:1.15,floorLM:0},concrete:{tex:"concrete",rough:.76,metal:0,normalScale:1.05,floorLM:0,wetEdge:.35},accent:{tex:null,rough:.42,metal:.38,normalScale:.5,floorLM:0},marble:{tex:"marble",rough:.18,metal:.08,normalScale:.45,floorLM:1,clubSparkle:1},velvet:{tex:"velvet",rough:.86,metal:0,normalScale:1.25,floorLM:0,clubSparkle:1,doubleSide:!0},walnut:{tex:"walnut",rough:.54,metal:.05,normalScale:1.2,floorLM:0,clubSparkle:1},carpet:{tex:"carpet",rough:.9,metal:0,normalScale:.8,floorLM:1,clubSparkle:1},brass:{tex:null,rough:.24,metal:.88,normalScale:.5,floorLM:0,clubSparkle:1},mirrorball:{tex:null,rough:.08,metal:.96,normalScale:.2,floorLM:0},cobbles:{tex:"cobbles",rough:.42,metal:0,normalScale:1.25,floorLM:1,wetEdge:.88},brick:{tex:"brick",rough:.86,metal:0,normalScale:1.25,floorLM:0,wetEdge:.25},rubble:{tex:"rubble",rough:.88,metal:0,normalScale:1.3,floorLM:1,wetEdge:.22},sandbag:{tex:"sandbag",rough:.92,metal:0,normalScale:1.35,floorLM:0},stone:{tex:"brick",rough:.78,metal:0,normalScale:.62,floorLM:0,wetEdge:.3},timber:{tex:null,rough:.88,metal:0,normalScale:.6,floorLM:0},rediron:{tex:null,rough:.32,metal:.45,normalScale:.5,floorLM:0,wetEdge:.35},emissive:{tex:null,emissive:1,emissiveGain:e==="club"?.36:e==="london"?.32:.42}};let N=null,I=null;for(const M of m.meshes){if(!M.arrays.indices.length)continue;const z=us(M.arrays);if(M.foliage){const D=u.card_palm||x,R=new pt({glslVersion:vt,side:Ft,vertexColors:!0,uniforms:{...g,uMap:{value:D},uAlphaCutoff:{value:.34},uTranslucency:{value:.52},uSssTint:{value:new J(.95,1.32,.48)},uRoughness:{value:.48},uWindAmp:{value:.025},uWindFreq:{value:.75},uHanging:{value:0},uButterfly:{value:0}},vertexShader:Je,fragmentShader:to}),F=new pt({glslVersion:vt,side:Ft,uniforms:{uTime:g.uTime,uMap:{value:D},uAlphaCutoff:{value:.34},uWindAmp:{value:.025},uWindFreq:{value:.75},uHanging:{value:0}},vertexShader:eo,fragmentShader:oo}),L=new St(z,R);h.add(L),M.castShadow&&b.push({mesh:L,depthMat:F});continue}const T=y[M.material]||{tex:null,rough:.7,metal:0,normalScale:.8,floorLM:0},B=T.tex&&u[`${T.tex}_albedo`]?1:0,H=new pt({glslVersion:vt,side:T.doubleSide?Ft:ho,vertexColors:!0,uniforms:{uSunDir:g.uSunDir,uSunColor:g.uSunColor,uTime:g.uTime,uGIMode:g.uGIMode,uGIBoost:g.uGIBoost,uFlashlight:g.uFlashlight,uCamPos:g.uCamPos,uCamDir:g.uCamDir,uWorldSize:g.uWorldSize,uWaterY:g.uWaterY,uSkyZenith:g.uSkyZenith,uSkyHorizon:g.uSkyHorizon,uFogCool:g.uFogCool,uFogWarm:g.uFogWarm,uFogDensity:g.uFogDensity,uProbeSH0:g.uProbeSH0,uProbeSHX:g.uProbeSHX,uProbeSHY:g.uProbeSHY,uProbeSHZ:g.uProbeSHZ,uProbeMin:g.uProbeMin,uProbeMax:g.uProbeMax,uTerrainGI:g.uTerrainGI,uTerrainBent:g.uTerrainBent,uShadowMap:g.uShadowMap,uShadowMatrix:g.uShadowMatrix,uShadowTexelSize:g.uShadowTexelSize,uAlbedoMap:{value:B?u[`${T.tex}_albedo`]:x},uNormalMap:{value:B?u[`${T.tex}_normal`]:x},uOrmMap:{value:B?u[`${T.tex}_orm`]:x},uUseTex:{value:B},uNormalScale:{value:T.normalScale??.9},uRoughnessBase:{value:T.rough??.7},uMetalness:{value:T.metal??0},uUseFloorLM:{value:T.floorLM??0},uEmissive:{value:T.emissive??0},uEmissiveGain:{value:T.emissiveGain??.4},uClipWater:g.uClipWater,uWetEdge:{value:T.wetEdge??0},uClubSparkle:{value:T.clubSparkle??0}},vertexShader:as,fragmentShader:ns}),V=new St(z,H);M.dynamicSpinPos&&(V.position.set(...M.dynamicSpinPos),N=V),T.emissive&&(I=H),h.add(V),M.castShadow&&b.push({mesh:V,depthMat:C})}const S=new pt({glslVersion:vt,transparent:!0,depthWrite:!1,uniforms:{uSunDir:g.uSunDir,uSunColor:g.uSunColor,uTime:g.uTime,uGIMode:g.uGIMode,uGIBoost:g.uGIBoost,uCamPos:g.uCamPos,uFogCool:g.uFogCool,uFogWarm:g.uFogWarm,uFogDensity:g.uFogDensity,uProbeSH0:g.uProbeSH0,uProbeSHX:g.uProbeSHX,uProbeSHY:g.uProbeSHY,uProbeSHZ:g.uProbeSHZ,uProbeMin:g.uProbeMin,uProbeMax:g.uProbeMax,uTerrainBent:g.uTerrainBent,uShadowMap:g.uShadowMap,uShadowMatrix:g.uShadowMatrix,uPlanarRefl:g.uPlanarRefl,uMirrorMode:{value:m.isMirrorFloor?1:0},uReflStrength:{value:m.isMirrorFloor?.9:e==="london"?.88:.86},uWaterTint:{value:e==="london"?new J(.022,.026,.032):new J(.014,.042,.044)}},vertexShader:rs,fragmentShader:is}),w=new St(ds(m.waterGeo),S);w.renderOrder=2,h.add(w);const c=fs(e,g);h.add(c);function d(M){if(N&&(N.rotation.y=M*.24),I)if(e==="mall"){const z=.94+.06*Math.sin(M*23)*Math.sin(M*7.3);I.uniforms.uEmissiveGain.value=.42*z}else e==="london"&&(I.uniforms.uEmissiveGain.value=.28+.08*Math.sin(M*2.4)*Math.cos(M*1.1))}function v(){const M=new Set,z=new Set;h.traverse(T=>{T.geometry&&z.add(T.geometry),T.material&&M.add(T.material)});for(const T of b)T.depthMat&&M.add(T.depthMat);for(const T of z)T.dispose();for(const T of M)T.dispose();for(const T of Object.values(u))T?.dispose();x.dispose(),a.dispose?.()}return{id:e,scene:h,shared:g,dummyTex:x,shadowCasters:b,waterMesh:w,waterY:m.waterY,pollenPts:c,vistas:m.vistas,navigation:m.navigation,skyConfig:i,update:d,updateFauna:d,dispose:v}}const he=[{id:"sylva",shortName:"Sylva",tag:"Primeval Forest",title:"Sylva",kicker:"Golden Hour · C++ Multi-Bounce GI · HDR",subtitle:"Walk through a pristine old-growth forest at golden hour. Sunlight filters through centuries of fir, beech, and birch canopy onto velvet moss, sword ferns, woodland fungi, and a crystal stream.",accent:"#f2c06b",accentGlow:"rgba(242, 192, 107, 0.30)",bakedPath:"./media/baked",techNote:"4-bounce C++ SAH-BVH path-traced HDR lightmap (512²) + 18,144 3D L1 SH irradiance probes · real-time planar creek reflections · volumetric sunbeams · AgX HDR.",vistas:de,async load(e,t){const a=await ae(t,this.bakedPath);return ss(e,a,t)}},{id:"mall",shortName:"Meridian",tag:"Abandoned Mall",title:"Meridian Galleria",kicker:"Late Afternoon · Vaulted Skylight · C++ 4-Bounce GI",subtitle:"Wander a silent two-story 1990s shopping mall reclaimed by afternoon light. Broken skylight trusses cast geometric shadows across cracked terrazzo, a rain-filled fountain, overgrown palms, and walkable frozen escalators.",accent:"#5ad4c6",accentGlow:"rgba(90, 212, 198, 0.30)",bakedPath:"./media/baked/mall",techNote:"4-bounce C++ SAH-BVH skylight + 90s neon emissive NEE path-traced lightmap (384²) + 12,288 3D L1 SH probes · walkable two-level mezzanine · planar rainwater mirror.",vistas:Xe,async load(e,t){const a=await ae(t,this.bakedPath);return ge("mall",e,a,t)}},{id:"club",shortName:"Club Velour",tag:"Empty Lounge",title:"Club Velour",kicker:"After Hours · Pure Neon Emissive GI · HDR",subtitle:"Step inside an empty subterranean velvet lounge long after closing time. Glowing magenta coves, a backlit amber cocktail bar, draped crimson cabanas, and a turning mirror ball shimmer across polished black marble.",accent:"#f06ba8",accentGlow:"rgba(240, 107, 168, 0.32)",bakedPath:"./media/baked/club",techNote:"100% indoor C++ 4-bounce emissive area-light NEE (432 neon & bar emitters) · 384² floor lightmap + 10,240 3D L1 SH probes · planar Nero Marquina marble mirror · orbiting mirror-ball sparkles.",vistas:je,async load(e,t){const a=await ae(t,this.bakedPath);return ge("club",e,a,t)}},{id:"london",shortName:"London 1940",tag:"Post-Blitz Dawn",title:"London 1940",kicker:"Smoky Sunrise · Blitz Morning · C++ 4-Bounce GI",subtitle:"Stand on a quiet rain-slicked London cobblestone street at dawn after an overnight raid. Low amber sunlight streams through roofless Victorian Gothic church arches past soot-stained brick, sandbags, glowing embers, and an intact red telephone box.",accent:"#e89152",accentGlow:"rgba(232, 145, 82, 0.30)",bakedPath:"./media/baked/london",techNote:"4-bounce C++ SAH-BVH dawn sky + smoldering hearth emissive GI (384² lightmap + 12,240 3D L1 SH probes) · planar cobblestone puddle mirrors · volumetric dawn shafts.",vistas:$e,async load(e,t){const a=await ae(t,this.bakedPath);return ge("london",e,a,t)}}];function Ne(e){return he.find(t=>t.id===e)||he[0]}function vs(e){try{const t=e.getExtension("WEBGL_debug_renderer_info"),a=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER),n=String(a||"").toLowerCase();return n.includes("swiftshader")||n.includes("llvmpipe")||n.includes("softpipe")||n.includes("microsoft basic render")}catch{return!1}}function no(){if(typeof window>"u")return!1;const e=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,t=/iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent||"");return!!(e||t||navigator.maxTouchPoints>1&&window.innerWidth<1100)}const be={compat:{dpr:1,shadowSize:1024,reflW:384,reflH:216,volScale:.35,volSteps:14,reflEveryN:2,bloomScale:.25},mobile:{dpr:1.5,shadowSize:2048,reflW:512,reflH:288,volScale:.45,volSteps:20,reflEveryN:1,bloomScale:.35},medium:{dpr:1.25,shadowSize:2048,reflW:640,reflH:360,volScale:.5,volSteps:22,reflEveryN:1,bloomScale:.35},high:{dpr:1.5,shadowSize:3072,reflW:854,reflH:480,volScale:.5,volSteps:30,reflEveryN:1,bloomScale:.5},ultra:{dpr:2,shadowSize:4096,reflW:1024,reflH:576,volScale:.65,volSteps:38,reflEveryN:1,bloomScale:.5}};class xs{constructor(t,a=()=>{}){this.canvas=t;const n=typeof window<"u"&&window.location.search.includes("capture=1");this.renderer=new fo({canvas:t,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:n,stencil:!1,depth:!0}),this.renderer.autoClear=!1,this.renderer.outputColorSpace=mo,this.renderer.toneMapping=po;const o=this.renderer.getContext();this.isSoftware=vs(o),this.isMobile=no(),this.maxFragSamplers=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),this.qualityName=this.isSoftware?"compat":this.isMobile?"mobile":"high",this.preset=be[this.qualityName],this.width=window.innerWidth,this.height=window.innerHeight,this.frameCount=0,this.exposureBase=.96,this.currentExposure=.96,this.volumetricIntensity=.48,this.bodyCamLens=.65,this.sunCam=new Pe(-26,26,26,-26,1,125),this.sunDir=new J(Wt[0],Wt[1],Wt[2]).normalize(),this.shadowExtent=26,this.shadowFocusDist=11,this.useCanopyAdaptation=!0,this.sunShadowMatrix=new Xt,this.lastShadowPos=new J(999,999,999),this.reflCam=new Ve,this.postCam=new Pe(-1,1,1,-1,0,1);const s=new vo(2,2);this.volMat=new pt({glslVersion:vt,depthTest:!1,depthWrite:!1,uniforms:{tDepth:{value:null},uShadowMap:{value:null},uInvProj:{value:new Xt},uInvView:{value:new Xt},uShadowMatrix:{value:new Xt},uCamPos:{value:new J},uSunDir:{value:this.sunDir},uSunColor:{value:new J(14.5,9,3.6)},uVolColor:{value:new J(1.12,.78,.36)},uTime:{value:0},uSteps:{value:this.preset.volSteps},uIntensity:{value:this.volumetricIntensity}},vertexShader:xe,fragmentShader:$o}),this.blurMat=new pt({glslVersion:vt,depthTest:!1,depthWrite:!1,uniforms:{tInput:{value:null},uDirection:{value:new ye(1/512,0)},uThreshold:{value:0}},vertexShader:xe,fragmentShader:Qo}),this.compMat=new pt({glslVersion:vt,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:null},tVolumetric:{value:null},tBloom:{value:null},uExposure:{value:this.currentExposure},uTime:{value:0},uBodyCamLens:{value:this.bodyCamLens}},vertexShader:xe,fragmentShader:Ko}),this.postMesh=new St(s,this.compMat),this.postScene=new Se,this.postScene.add(this.postMesh),this._initTargets(),t.addEventListener("webglcontextlost",r=>{r.preventDefault(),a()})}setQuality(t){t==="auto"&&(t=this.isSoftware?"compat":this.isMobile?"mobile":"high"),be[t]&&(this.qualityName=t,this.preset=be[t],this.volMat.uniforms.uSteps.value=this.preset.volSteps,this._disposeTargets(),this._initTargets(),this.lastShadowPos.set(999,999,999))}_disposeTargets(){this.shadowRT?.dispose(),this.planarReflRT?.dispose(),this.hdrRT?.dispose(),this.volRT?.dispose(),this.volBlurRT?.dispose(),this.bloomRT1?.dispose(),this.bloomRT2?.dispose()}_initTargets(){const t=this.preset,a=Math.min(window.devicePixelRatio||1,t.dpr);this.renderer.setPixelRatio(a),this.renderer.setSize(this.width,this.height,!1);const n=Math.max(1,Math.floor(this.width*a)),o=Math.max(1,Math.floor(this.height*a)),s=new ke(t.shadowSize,t.shadowSize);s.type=Ae,s.minFilter=Ot,s.magFilter=Ot,this.shadowRT=new Vt(t.shadowSize,t.shadowSize,{minFilter:Ot,magFilter:Ot,format:_t,type:Ie,depthTexture:s}),this.planarReflRT=new Vt(t.reflW,t.reflH,{minFilter:Pt,magFilter:Pt,format:_t,type:Kt,depthBuffer:!0});const r=new ke(n,o);r.type=Ae,r.minFilter=Ot,r.magFilter=Ot,this.hdrRT=new Vt(n,o,{minFilter:Pt,magFilter:Pt,format:_t,type:Kt,depthTexture:r});const l=Math.max(64,Math.floor(n*t.volScale)),u=Math.max(36,Math.floor(o*t.volScale)),p={minFilter:Pt,magFilter:Pt,format:_t,type:Kt,depthBuffer:!1};this.volRT=new Vt(l,u,p),this.volBlurRT=new Vt(l,u,p);const f=Math.max(64,Math.floor(n*t.bloomScale)),m=Math.max(36,Math.floor(o*t.bloomScale));this.bloomRT1=new Vt(f,m,p),this.bloomRT2=new Vt(f,m,p)}resize(t,a){this.width=Math.max(1,t),this.height=Math.max(1,a),this._disposeTargets(),this._initTargets()}configureWorld(t,a=0){const n=t.skyConfig||{};n.sunDir&&this.sunDir.set(n.sunDir[0],n.sunDir[1],n.sunDir[2]).normalize(),n.sunColor&&this.volMat.uniforms.uSunColor.value.set(n.sunColor[0],n.sunColor[1],n.sunColor[2]),n.volumetricColor&&this.volMat.uniforms.uVolColor.value.set(n.volumetricColor[0],n.volumetricColor[1],n.volumetricColor[2]),this.volumetricIntensity=n.volumetricIntensity??.45,this.shadowExtent=n.shadowExtent??26,this.shadowFocusDist=n.shadowFocusDist??11,this.useCanopyAdaptation=!!n.useCanopyAdaptation,this.worldExposureBase=n.exposureBase??.96,this.exposureBase=this.worldExposureBase*Math.pow(2,a),this.currentExposure=this.exposureBase,this.lastShadowPos.set(999,999,999),this.frameCount=0}_updateSunShadowMap(t,a){const n=new J;a.getWorldDirection(n);const o=a.position.clone().addScaledVector(n,this.shadowFocusDist);o.y=Math.max(o.y,1);const s=o.distanceTo(this.lastShadowPos)>.35;if(this.isSoftware&&!s&&this.frameCount>2&&this.frameCount%4!==0)return;this.lastShadowPos.copy(o);const r=this.shadowExtent;this.sunCam.left=-r,this.sunCam.right=r,this.sunCam.top=r,this.sunCam.bottom=-r,this.sunCam.near=1,this.sunCam.far=128,this.sunCam.updateProjectionMatrix(),this.sunCam.position.copy(o).addScaledVector(this.sunDir,56),this.sunCam.lookAt(o),this.sunCam.updateMatrixWorld(!0);const l=this.preset.shadowSize,u=r*2/l,p=o.clone().applyMatrix4(this.sunCam.matrixWorldInverse);p.x=Math.round(p.x/u)*u,p.y=Math.round(p.y/u)*u;const f=p.applyMatrix4(this.sunCam.matrixWorld);this.sunCam.position.copy(f).addScaledVector(this.sunDir,56),this.sunCam.lookAt(f),this.sunCam.updateMatrixWorld(!0),this.sunShadowMatrix.multiplyMatrices(this.sunCam.projectionMatrix,this.sunCam.matrixWorldInverse),t.shared.uShadowMatrix.value.copy(this.sunShadowMatrix),t.shared.uShadowTexelSize.value.set(1/l,1/l);const m=this.renderer,i=new Set,h=[];for(const b of t.shadowCasters)i.add(b.mesh),h.push(b.mesh.material),b.mesh.material=b.depthMat;const x=[];for(const b of t.scene.children)!i.has(b)&&b.visible&&(b.visible=!1,x.push(b));t.shared.uShadowMap.value=t.dummyTex,m.setRenderTarget(this.shadowRT),m.clear(!0,!0,!1),m.render(t.scene,this.sunCam);for(let b=0;b<t.shadowCasters.length;b++)t.shadowCasters[b].mesh.material=h[b];for(const b of x)b.visible=!0;t.shared.uShadowMap.value=this.shadowRT.depthTexture}_renderPlanarReflection(t,a){if(!t.waterMesh||this.frameCount%this.preset.reflEveryN!==0&&this.frameCount>1)return;const n=t.waterY??rt;this.reflCam.fov=a.fov,this.reflCam.aspect=a.aspect,this.reflCam.near=a.near,this.reflCam.far=a.far,this.reflCam.updateProjectionMatrix();const o=new J;a.getWorldDirection(o);const s=a.position.clone().add(o);this.reflCam.position.set(a.position.x,2*n-a.position.y,a.position.z);const r=new J(s.x,2*n-s.y,s.z);this.reflCam.up.set(0,-1,0),this.reflCam.lookAt(r),this.reflCam.updateMatrixWorld(!0),t.shared.uClipWater.value=1,t.shared.uCamPos.value.copy(this.reflCam.position),t.shared.uPlanarRefl.value=t.dummyTex,t.waterMesh.visible=!1,t.pollenPts&&(t.pollenPts.visible=!1);const l=this.renderer;l.setRenderTarget(this.planarReflRT),l.clear(!0,!0,!1),l.render(t.scene,this.reflCam),t.waterMesh.visible=!0,t.pollenPts&&(t.pollenPts.visible=!0),t.shared.uClipWater.value=0,t.shared.uPlanarRefl.value=this.planarReflRT.texture}render(t,a,n,o){this.frameCount++,t.shared.uTime.value=n,t.update?t.update(n,o):t.updateFauna&&t.updateFauna(n),this._updateSunShadowMap(t,a),this._renderPlanarReflection(t,a),a.updateMatrixWorld(!0),t.shared.uCamPos.value.copy(a.position),a.getWorldDirection(t.shared.uCamDir.value);const s=this.renderer;s.setRenderTarget(this.hdrRT),s.clear(!0,!0,!1),s.render(t.scene,a),this.volMat.uniforms.tDepth.value=this.hdrRT.depthTexture,this.volMat.uniforms.uShadowMap.value=this.shadowRT.depthTexture,this.volMat.uniforms.uInvProj.value.copy(a.projectionMatrixInverse),this.volMat.uniforms.uInvView.value.copy(a.matrixWorld),this.volMat.uniforms.uShadowMatrix.value.copy(this.sunShadowMatrix),this.volMat.uniforms.uCamPos.value.copy(a.position),this.volMat.uniforms.uTime.value=n,this.volMat.uniforms.uIntensity.value=t.shared.uGIMode.value===0?this.volumetricIntensity:0,this.postMesh.material=this.volMat,s.setRenderTarget(this.volRT),s.render(this.postScene,this.postCam),this.postMesh.material=this.blurMat,this.blurMat.uniforms.uThreshold.value=0,this.blurMat.uniforms.tInput.value=this.volRT.texture,this.blurMat.uniforms.uDirection.value.set(1/this.volRT.width,0),s.setRenderTarget(this.volBlurRT),s.render(this.postScene,this.postCam),this.blurMat.uniforms.tInput.value=this.volBlurRT.texture,this.blurMat.uniforms.uDirection.value.set(0,1/this.volRT.height),s.setRenderTarget(this.volRT),s.render(this.postScene,this.postCam),this.blurMat.uniforms.uThreshold.value=t.id==="club"?1.35:1.85,this.blurMat.uniforms.tInput.value=this.hdrRT.texture,this.blurMat.uniforms.uDirection.value.set(1/this.bloomRT1.width,0),s.setRenderTarget(this.bloomRT1),s.render(this.postScene,this.postCam),this.blurMat.uniforms.uThreshold.value=0,this.blurMat.uniforms.tInput.value=this.bloomRT1.texture,this.blurMat.uniforms.uDirection.value.set(0,1/this.bloomRT2.height),s.setRenderTarget(this.bloomRT2),s.render(this.postScene,this.postCam);const r=this.useCanopyAdaptation?ue(a.position.x,a.position.z):.45,l=Math.max(0,t.shared.uCamDir.value.dot(this.sunDir)),u=t.id==="club"?0:l*.16,p=this.exposureBase*(1.12-r*.14-u),f=1-Math.exp(-Math.min(o,.1)*1.8);this.currentExposure+=(p-this.currentExposure)*f,this.compMat.uniforms.tScene.value=this.hdrRT.texture,this.compMat.uniforms.tVolumetric.value=this.volRT.texture,this.compMat.uniforms.tBloom.value=this.bloomRT2.texture,this.compMat.uniforms.uExposure.value=this.currentExposure,this.compMat.uniforms.uTime.value=n,this.compMat.uniforms.uBodyCamLens.value=this.bodyCamLens,this.postMesh.material=this.compMat,s.setRenderTarget(null),s.clear(!0,!1,!1),s.render(this.postScene,this.postCam)}}class gs{constructor(t,a,n,o={}){this.camera=t,this.dom=a,this.colliders=n?.colliders||[],this.steppingStones=n?.steppingStones||[],this.logs=n?.logs||[],this.navigation=null,this.vistas=de,this.onFootstep=o.onFootstep||(()=>{}),this.onPointerLockChange=o.onPointerLockChange||(()=>{}),this.onToggleFlashlight=o.onToggleFlashlight||(()=>{}),this.pos=new J,this.vel=new J,this.yaw=0,this.pitch=0,this.targetYaw=0,this.targetPitch=0,this.eyeHeightStand=1.62,this.eyeHeightCrouch=.86,this.currentEyeH=this.eyeHeightStand,this.bodyCamStrength=1,this.isLocked=!1,this.isDragging=!1,this.isActive=!1,this.keys=new Set,this.touchFwd=0,this.touchRight=0,this.touchCrouch=!1,this._lookTouchId=null,this._lookLastX=0,this._lookLastY=0,this.stridePhase=0,this.lastStepHalf=0,this.camRoll=0,this.lastYaw=0,this._bindEvents(),this.goToVista(this.vistas[0].id)}setWorld(t,a){this.vistas=a||t.vistas||de,this.navigation=t.navigation||null,this.colliders=t.layout?.colliders||[],this.steppingStones=t.layout?.steppingStones||[],this.logs=t.layout?.logs||[],this.resetTouchState(),this.goToVista(this.vistas[0].id)}setTouchMove(t,a){this.touchFwd=ot(t,-1,1),this.touchRight=ot(a,-1,1)}setTouchCrouch(t){this.touchCrouch=!!t}resetTouchState(){this.touchFwd=0,this.touchRight=0,this._lookTouchId=null,this.isDragging=!1}_bindEvents(){window.addEventListener("keydown",a=>{const n=a.code;["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","KeyC","Space"].includes(n)&&this.keys.add(n),n==="KeyF"&&this.isActive&&this.onToggleFlashlight()}),window.addEventListener("keyup",a=>{this.keys.delete(a.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.resetTouchState()}),document.addEventListener("pointerlockchange",()=>{this.isLocked=document.pointerLockElement===this.dom,this.onPointerLockChange(this.isLocked)}),this.dom.addEventListener("mousedown",a=>{if(!(!this.isActive||a.button!==0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches)&&(this.isDragging=!0,!this.isLocked&&this.dom.requestPointerLock))try{const o=this.dom.requestPointerLock();o&&typeof o.catch=="function"&&o.catch(()=>{})}catch{}}),window.addEventListener("mouseup",()=>{this.isDragging=!1}),window.addEventListener("mousemove",a=>{if(!this.isActive||!this.isLocked&&!this.isDragging)return;const n=this.isLocked?.0021:.0034;this.targetYaw-=a.movementX*n,this.targetPitch=ot(this.targetPitch-a.movementY*n,-1.32,1.36)}),this.dom.addEventListener("touchstart",a=>{if(this.isActive&&(a.preventDefault(),this._lookTouchId===null))for(const n of a.changedTouches){this._lookTouchId=n.identifier,this._lookLastX=n.clientX,this._lookLastY=n.clientY;break}},{passive:!1}),this.dom.addEventListener("touchmove",a=>{if(!(!this.isActive||this._lookTouchId===null)){a.preventDefault();for(const n of a.changedTouches)if(n.identifier===this._lookTouchId){const o=n.clientX-this._lookLastX,s=n.clientY-this._lookLastY;this._lookLastX=n.clientX,this._lookLastY=n.clientY,this.targetYaw-=o*.0052,this.targetPitch=ot(this.targetPitch-s*.0046,-1.25,1.32);break}}},{passive:!1});const t=a=>{for(const n of a.changedTouches)if(n.identifier===this._lookTouchId){this._lookTouchId=null;break}};this.dom.addEventListener("touchend",t,{passive:!0}),this.dom.addEventListener("touchcancel",t,{passive:!0})}requestLock(){if(this.isActive=!0,!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches)&&this.dom.requestPointerLock)try{const a=this.dom.requestPointerLock();a&&typeof a.catch=="function"&&a.catch(()=>{})}catch{}}getGroundInfo(t,a,n=this.pos.y){if(this.navigation)return this.navigation.getGroundInfo(t,a,n);let o=st(t,a),s="duff";for(const r of this.steppingStones){const l=(t-r.x)/(r.rx*1.15),u=(a-r.z)/(r.rz*1.15);if(l*l+u*u<1){const p=r.y+r.ry*.56;p>o&&(o=p,s="stone")}}for(const r of this.logs){const l=r.end[0]-r.start[0],u=r.end[2]-r.start[2],p=l*l+u*u,f=ot(((t-r.start[0])*l+(a-r.start[2])*u)/p,0,1),m=r.start[0]+l*f,i=r.start[2]+u*f,h=P(r.radiusStart,r.radiusEnd,f);if(Math.hypot(t-m,a-i)<h*1.1){const x=P(r.start[1],r.end[1],f)+Math.sin(f*Math.PI)*.14+h*.92;x>o&&(o=x,s="wood")}}if(s==="duff")if(o<rt+.04)o=Math.max(o,rt-.58),s="water";else{const r=Ce(t,a,o);r.rock>.48?s="stone":r.moss>.45?s="moss":s="duff"}return{y:o,surface:s}}goToVista(t){const a=this.vistas.find(f=>f.id===t)||this.vistas[0],n=a.startY??0,o=this.getGroundInfo(a.pos[0],a.pos[1],n),s=a.startY!==void 0?a.startY:o.y;this.pos.set(a.pos[0],s,a.pos[1]),this.vel.set(0,0,0);const r=s+this.eyeHeightStand,l=a.lookAt[0]-a.pos[0],u=a.lookAt[1]-r,p=a.lookAt[2]-a.pos[1];this.targetYaw=Math.atan2(-l,-p),this.targetPitch=ot(Math.atan2(u,Math.hypot(l,p)),-1.1,1.1),this.yaw=this.targetYaw,this.pitch=this.targetPitch,this.lastYaw=this.yaw,this._applyCameraTransform(0,0)}update(t,a){const n=Math.min(t,.05),o=1-Math.exp(-n*(this.bodyCamStrength>.1?18:40));this.yaw+=(this.targetYaw-this.yaw)*o,this.pitch+=(this.targetPitch-this.pitch)*o;let s=0,r=0;this.isActive&&((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(s+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(s-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(r+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(r-=1),s=ot(s+this.touchFwd,-1,1),r=ot(r+this.touchRight,-1,1));const l=this.isActive&&(this.keys.has("KeyC")||this.touchCrouch),u=Math.min(1,Math.hypot(s,r)),p=this.isActive&&(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")),f=Math.hypot(this.touchFwd,this.touchRight)>.88,m=(p||f)&&!l,i=l?1.55:m?4.15:2.65,h=Math.sin(this.yaw),x=Math.cos(this.yaw);let b=-h*s+x*r,A=-x*s-h*r;const g=Math.hypot(b,A);if(g>.001){const T=u/g;b*=T,A*=T}const C=g>.001?11:9,k=1-Math.exp(-n*C);this.vel.x=P(this.vel.x,b*i,k),this.vel.z=P(this.vel.z,A*i,k);let y=this.pos.x+this.vel.x*n,N=this.pos.z+this.vel.z*n;const I=.42;if(this.navigation){const T=this.navigation.collide(y,N,this.pos.y,I);y=T.x,N=T.z}else{const T=Math.hypot(y,N);T>me&&(y*=me/T,N*=me/T);for(let B=0;B<2;B++)for(const H of this.colliders){const V=y-H.x,D=N-H.z,R=H.r+I,F=V*V+D*D;if(F<R*R&&F>1e-6){const L=Math.sqrt(F),E=R-L;y+=V/L*E,N+=D/L*E}}}const S=this.getGroundInfo(y,N,this.pos.y);this.pos.x=y,this.pos.z=N,this.pos.y=P(this.pos.y,S.y,1-Math.exp(-n*14));const w=l?this.eyeHeightCrouch:this.eyeHeightStand;this.currentEyeH=P(this.currentEyeH,w,1-Math.exp(-n*10));const c=Math.hypot(this.vel.x,this.vel.z),d=ot(c/2.6,0,1.35);if(c>.25){const T=m?9.6:l?5.6:7.4;this.stridePhase+=n*T;const B=Math.floor(this.stridePhase/Math.PI);B!==this.lastStepHalf&&(this.lastStepHalf=B,this.onFootstep(S.surface,ot(c/4,.35,1)))}const v=ot((this.yaw-this.lastYaw)/Math.max(n,.005),-4,4);this.lastYaw=this.yaw;const M=Math.sin(this.stridePhase)*.011*d,z=-v*.0085-r*.012;this.camRoll=P(this.camRoll,(M+z)*this.bodyCamStrength,1-Math.exp(-n*9)),this._applyCameraTransform(a,d)}_applyCameraTransform(t,a){const n=this.bodyCamStrength,o=Math.sin(t*1.45)*.012*n,s=Math.cos(t*1.15)*.003*n,r=(Math.abs(Math.sin(this.stridePhase))*-.052+Math.sin(this.stridePhase*2)*.012)*a*n,l=Math.cos(this.stridePhase)*.024*a*n,u=Math.sin(this.stridePhase*2)*.008*a*n,p=Math.cos(this.yaw),f=-Math.sin(this.yaw);this.camera.position.set(this.pos.x+p*l,this.pos.y+this.currentEyeH+o+r,this.pos.z+f*l);const m=new xo(this.pitch+s+u,this.yaw,this.camRoll,"YXZ");this.camera.quaternion.setFromEuler(m)}}class bs{constructor(){this.ctx=null,this.master=null,this.volume=.65,this.started=!1,this.worldId="sylva",this.nextEventTime=0}setEnvironment(t){this.worldId=t||"sylva",this.started&&this.ctx&&(this.nextEventTime=this.ctx.currentTime+2.2)}start(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const a=this.ctx.sampleRate,n=a*3;this.noiseBuf=this.ctx.createBuffer(1,n,a);const o=this.noiseBuf.getChannelData(0);let s=0,r=0,l=0,u=0,p=0,f=0,m=0;for(let b=0;b<n;b++){const A=Math.random()*2-1;s=.99886*s+A*.0555179,r=.99332*r+A*.0750759,l=.969*l+A*.153852,u=.8665*u+A*.3104856,p=.55*p+A*.5329522,f=-.7616*f-A*.016898,o[b]=(s+r+l+u+p+f+m+A*.5362)*.06,m=A*.115926}const i=this.ctx.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=340,this.windFilter.Q.value=.75,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.22,i.connect(this.windFilter).connect(this.windGain).connect(this.master),i.start();const h=this.ctx.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0,this.creekFilter=this.ctx.createBiquadFilter(),this.creekFilter.type="bandpass",this.creekFilter.frequency.value=950,this.creekFilter.Q.value=.65,this.creekPanner=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,this.creekGain=this.ctx.createGain(),this.creekGain.gain.value=.06,this.creekPanner?h.connect(this.creekFilter).connect(this.creekPanner).connect(this.creekGain).connect(this.master):h.connect(this.creekFilter).connect(this.creekGain).connect(this.master),h.start();const x=this.ctx.createBufferSource();x.buffer=this.noiseBuf,x.loop=!0,this.cascFilt=this.ctx.createBiquadFilter(),this.cascFilt.type="lowpass",this.cascFilt.frequency.value=620,this.cascPanner=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,this.cascGain=this.ctx.createGain(),this.cascGain.gain.value=.02,this.cascPanner?x.connect(this.cascFilt).connect(this.cascPanner).connect(this.cascGain).connect(this.master):x.connect(this.cascFilt).connect(this.cascGain).connect(this.master),x.start(),this.humOsc=this.ctx.createOscillator(),this.humOsc.type="sine",this.humOsc.frequency.value=60,this.humGain=this.ctx.createGain(),this.humGain.gain.value=0,this.humOsc.connect(this.humGain).connect(this.master),this.humOsc.start(),this.nextEventTime=this.ctx.currentTime+2.5,this.started=!0}setVolume(t){this.volume=ot(t,0,1),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.05)}update(t,a,n){if(!this.started||!this.ctx||this.ctx.state!=="running")return;const o=this.ctx.currentTime,s=Math.cos(a),r=-Math.sin(a);if(this.worldId==="sylva"){const l=.5+.5*Math.sin(n*.27)*Math.cos(n*.13);this.windFilter.frequency.setTargetAtTime(240+l*290,o,.25),this.windFilter.Q.setTargetAtTime(.75,o,.25),this.windGain.gain.setTargetAtTime(.16+l*.16,o,.25),this.humGain.gain.setTargetAtTime(0,o,.2);const p=Nt(t.z)-t.x,f=Math.abs(p),m=ot(p*s/(f+2),-.88,.88),i=ot(.42/(1+f*.16),.03,.36);this.creekPanner&&this.creekPanner.pan.setTargetAtTime(m,o,.12),this.creekGain.gain.setTargetAtTime(i,o,.12),this.creekFilter.frequency.setTargetAtTime(750+Math.sin(n*2.1)*140+i*700,o,.15);const h=-13.1-t.x,x=-17.5-t.z,b=Math.hypot(h,x);this.cascPanner&&this.cascPanner.pan.setTargetAtTime(ot((h*s+x*r)/(b+1.5),-.9,.9),o,.12),this.cascGain.gain.setTargetAtTime(ot(.65/(1+b*.12),.015,.45),o,.12),o>=this.nextEventTime&&(this._playWoodlandBird(),this.nextEventTime=o+3.4+Math.random()*5.8)}else if(this.worldId==="mall")this.windFilter.frequency.setTargetAtTime(165+Math.sin(n*.18)*35,o,.3),this.windFilter.Q.setTargetAtTime(1.8,o,.3),this.windGain.gain.setTargetAtTime(.14,o,.25),this.creekGain.gain.setTargetAtTime(0,o,.2),this.cascGain.gain.setTargetAtTime(.035,o,.2),this.humOsc.frequency.setTargetAtTime(60,o,.1),this.humGain.gain.setTargetAtTime(.014,o,.2),o>=this.nextEventTime&&(this._playEchoDrip(t,s,r),this.nextEventTime=o+1.8+Math.random()*3.8);else if(this.worldId==="club")this.windFilter.frequency.setTargetAtTime(115,o,.3),this.windFilter.Q.setTargetAtTime(1.2,o,.3),this.windGain.gain.setTargetAtTime(.1,o,.25),this.creekGain.gain.setTargetAtTime(0,o,.2),this.cascGain.gain.setTargetAtTime(.025,o,.2),this.humOsc.frequency.setTargetAtTime(52,o,.1),this.humGain.gain.setTargetAtTime(.02,o,.2);else if(this.worldId==="london"){const l=.5+.5*Math.sin(n*.21)*Math.cos(n*.09);this.windFilter.frequency.setTargetAtTime(210+l*220,o,.3),this.windFilter.Q.setTargetAtTime(1.6,o,.3),this.windGain.gain.setTargetAtTime(.14+l*.14,o,.25),this.humGain.gain.setTargetAtTime(0,o,.2);const u=8.4-t.x,p=-6-t.z,f=Math.hypot(u,p);this.creekPanner&&this.creekPanner.pan.setTargetAtTime(ot((u*s+p*r)/(f+1.2),-.9,.9),o,.12),this.creekFilter.frequency.setTargetAtTime(2100+Math.sin(n*7.5)*420,o,.12),this.creekGain.gain.setTargetAtTime(ot(.28/(1+f*.35),.005,.18),o,.15),this.cascGain.gain.setTargetAtTime(.02,o,.2),o>=this.nextEventTime&&(this._playDistantLondonBell(),this.nextEventTime=o+9.5+Math.random()*11)}}_playWoodlandBird(){if(!this.ctx||!this.master)return;const t=this.ctx.currentTime,a=(Math.random()-.5)*1.6,n=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,o=this.ctx.createGain(),s=this.ctx.createOscillator();s.type="sine";const r=2300+Math.random()*1700,l=2+Math.floor(Math.random()*3);o.gain.setValueAtTime(1e-4,t);let u=t;for(let p=0;p<l;p++){const f=.08+Math.random()*.09,m=r*(.88+Math.random()*.34),i=m*(.85+Math.random()*.32);s.frequency.setValueAtTime(m,u),s.frequency.exponentialRampToValueAtTime(i,u+f),o.gain.linearRampToValueAtTime(.028+Math.random()*.022,u+f*.25),o.gain.exponentialRampToValueAtTime(1e-4,u+f),u+=f+.05+Math.random()*.06}n?(n.pan.value=ot(a,-.9,.9),s.connect(o).connect(n).connect(this.master)):s.connect(o).connect(this.master),s.start(t),s.stop(u+.05)}_playEchoDrip(t,a,n){if(!this.ctx||!this.master)return;const o=this.ctx.currentTime,s=Math.hypot(t.x,t.z),r=ot((-t.x*a-t.z*n)/(s+2),-.85,.85),l=ot(.11/(1+s*.08),.015,.08);[0,.24,.52].forEach((u,p)=>{const f=this.ctx.createOscillator(),m=this.ctx.createGain(),i=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,h=1150+Math.random()*480;f.type="sine",f.frequency.setValueAtTime(h,o+u),f.frequency.exponentialRampToValueAtTime(h*1.65,o+u+.055),m.gain.setValueAtTime(1e-4,o+u),m.gain.linearRampToValueAtTime(l*Math.pow(.45,p),o+u+.008),m.gain.exponentialRampToValueAtTime(1e-4,o+u+.075),i?(i.pan.value=r*(p===0?1:-.4),f.connect(m).connect(i).connect(this.master)):f.connect(m).connect(this.master),f.start(o+u),f.stop(o+u+.09)})}_playDistantLondonBell(){if(!this.ctx||!this.master)return;const t=this.ctx.currentTime,a=[[196,.026,4.2],[392,.012,2.8],[466.16,.009,2.2]];for(const[n,o,s]of a){const r=this.ctx.createOscillator(),l=this.ctx.createGain();r.type="sine",r.frequency.value=n,l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(o,t+.04),l.gain.exponentialRampToValueAtTime(1e-4,t+s),r.connect(l).connect(this.master),r.start(t),r.stop(t+s+.05)}}playFootstep(t,a=.7){if(!this.started||!this.ctx||this.ctx.state!=="running"||!this.noiseBuf)return;const n=this.ctx.currentTime,o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const s=this.ctx.createBiquadFilter(),r=this.ctx.createGain();let l=.14,u=.22*a;t==="water"?(s.type="bandpass",s.frequency.setValueAtTime(1400+Math.random()*450,n),s.frequency.exponentialRampToValueAtTime(520,n+.22),s.Q.value=1.2,l=.24,u=.3*a):t==="tile"||t==="marble"||t==="stone"||t==="cobble"?(s.type="highpass",s.frequency.value=(t==="marble"?1250:950)+Math.random()*350,l=.07,u=.19*a):t==="metal"?(s.type="bandpass",s.frequency.value=720+Math.random()*220,s.Q.value=3.2,l=.11,u=.24*a):t==="gravel"?(s.type="bandpass",s.frequency.value=1650+Math.random()*550,s.Q.value=.85,l=.17,u=.25*a):t==="carpet"||t==="moss"?(s.type="lowpass",s.frequency.value=340+Math.random()*110,l=.13,u=.13*a):t==="wood"?(s.type="bandpass",s.frequency.value=260+Math.random()*80,s.Q.value=2.6,l=.13,u=.26*a):(s.type="bandpass",s.frequency.value=1200+Math.random()*500,s.Q.value=.9,l=.16,u=.22*a),r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(u,n+.012),r.gain.exponentialRampToValueAtTime(5e-4,n+l),o.connect(s).connect(r).connect(this.master),o.start(n,Math.random()*2.2,l+.04)}}const Z=e=>document.getElementById(e);function ws(e,t,a,n){let o=null,s=0,r=0;const l=42;function u(m,i){const h=m-s,x=i-r,b=Math.hypot(h,x),A=Math.min(b,l),g=b>.001?h/b*(A/l):0,C=b>.001?x/b*(A/l):0;a.style.transform=`translate3d(${(g*l).toFixed(1)}px, ${(C*l).toFixed(1)}px, 0)`,Math.hypot(g,C)<.09?n(0,0):n(-C,g)}function p(){o=null,t.classList.remove("is-active"),a.style.transform="translate3d(0, 0, 0)",n(0,0)}e.addEventListener("touchstart",m=>{if(m.preventDefault(),m.stopPropagation(),o!==null)return;const i=m.changedTouches[0];if(!i)return;o=i.identifier;const h=t.getBoundingClientRect();s=h.left+h.width*.5,r=h.top+h.height*.5,t.classList.add("is-active"),u(i.clientX,i.clientY)},{passive:!1}),e.addEventListener("touchmove",m=>{if(o!==null){m.preventDefault(),m.stopPropagation();for(const i of m.changedTouches)if(i.identifier===o){u(i.clientX,i.clientY);break}}},{passive:!1});const f=m=>{if(o!==null){for(const i of m.changedTouches)if(i.identifier===o){p();break}}};return e.addEventListener("touchend",f,{passive:!0}),e.addEventListener("touchcancel",f,{passive:!0}),{reset:p}}async function Ms(){const e=Z("world"),t=Z("loader-overlay"),a=Z("loader-title"),n=Z("loader-fill"),o=Z("loader-status"),s=Z("menu-overlay"),r=Z("settings-drawer"),l=Z("live-hud"),u=Z("live-hint-desktop"),p=Z("live-hint-touch"),f=Z("world-picker"),m=Z("vista-select"),i=Z("place-name"),h=Z("place-sub"),x=Z("fallback-overlay"),b=Z("fallback-title"),A=Z("fallback-msg"),g=new URLSearchParams(window.location.search),C=no()||g.get("touch")==="1";C&&document.body.classList.add("is-touch"),Z("btn-reload").addEventListener("click",()=>window.location.reload());const k=(W,Y)=>{o.textContent=W,n.style.width=`${Math.round(Math.min(1,Math.max(.05,Y))*100)}%`};let y;try{y=new xs(e,()=>{b.textContent="Graphics Interrupted",A.textContent="The WebGL2 graphics context was lost. Reload to re-enter.",x.classList.remove("is-hidden")})}catch(W){b.textContent="WebGL2 Required",A.textContent=`This real-time HDR Global Illumination experience requires a WebGL2 browser (${W?.message||W}).`,x.classList.remove("is-hidden"),t.classList.add("is-hidden");return}let N=60,I=0,S=0;const w=new Ve(N,window.innerWidth/window.innerHeight,.12,180);function c(){const W=window.innerWidth,Y=Math.max(1,window.innerHeight),O=W/Y;w.aspect=O;const at=O<1?Math.min(15,(1-O)*26):0;w.fov=Math.min(92,N+at),w.updateProjectionMatrix()}c();const d=new bs;let v=null,M=Ne(g.get("world")||"sylva"),z=!1,T=!1,B=!1,H=!1,V=null,D="";const R=Z("btn-touch-lantern"),F=Z("btn-touch-crouch");function L(W){T=!!W,v&&(v.shared.uFlashlight.value=T?1:0),R.classList.toggle("is-active",T),R.setAttribute("aria-pressed",String(T))}const E=new gs(w,e,null,{onFootstep:(W,Y)=>d.playFootstep(W,Y),onToggleFlashlight:()=>L(!T),onPointerLockChange:W=>{!W&&H&&!C&&K()}}),U=ws(Z("touch-joy-zone"),Z("touch-joy-base"),Z("touch-joy-knob"),(W,Y)=>E.setTouchMove(W,Y));function tt(W){B=!!W,E.setTouchCrouch(B),F.classList.toggle("is-active",B),F.setAttribute("aria-pressed",String(B))}F.addEventListener("click",W=>{W.stopPropagation(),tt(!B)}),R.addEventListener("click",W=>{W.stopPropagation(),L(!T)});function X(){const W=M.vistas;let Y=W[0],O=1/0;for(const at of W){const bt=at.startY!==void 0?(E.pos.y-at.startY)*2.5:0,lt=Math.hypot(E.pos.x-at.pos[0],E.pos.z-at.pos[1],bt);lt<O&&(O=lt,Y=at)}Y.id!==D&&(D=Y.id,i.textContent=Y.name,h.textContent=Y.subtitle)}function j(W){document.documentElement.style.setProperty("--amber",W.accent),Z("menu-kicker-text").textContent=W.kicker,Z("menu-title").textContent=W.title,Z("menu-subtitle").textContent=W.subtitle,Z("tech-note").textContent=W.techNote,a.textContent=W.title,document.title=`${W.title} — Real-Time C++ Global Illumination`,m.innerHTML="";for(const Y of W.vistas){const O=document.createElement("option");O.value=Y.id,O.textContent=Y.name,m.appendChild(O)}for(const Y of f.querySelectorAll(".world-card")){const O=Y.dataset.world===W.id;Y.classList.toggle("is-active",O),Y.setAttribute("aria-selected",String(O))}}for(const W of he){const Y=document.createElement("button");Y.type="button",Y.className="world-card",Y.dataset.world=W.id,Y.setAttribute("role","tab"),Y.style.setProperty("--card-accent",W.accent),Y.style.setProperty("--card-glow",W.accentGlow),Y.innerHTML=`
      <span class="world-card-top">
        <span class="world-card-dot"></span>
        <span class="world-card-name">${W.shortName}</span>
      </span>
      <span class="world-card-tag">${W.tag}</span>
    `,Y.addEventListener("click",()=>{W.id===M.id||z||ut(W.id,!0)}),f.appendChild(Y)}function K(){if(H=!1,E.isActive=!1,U.reset(),E.resetTouchState(),document.pointerLockElement===e&&document.exitPointerLock)try{document.exitPointerLock()}catch{}s.classList.remove("is-hidden"),l.classList.add("is-hidden"),Z("btn-explore").textContent="Resume Walk"}function et(W=!0){H=!0,E.isActive=!0,s.classList.add("is-hidden"),r.classList.add("is-hidden"),l.classList.remove("is-hidden"),u.classList.remove("is-faded"),p.classList.remove("is-faded"),clearTimeout(V),V=setTimeout(()=>{u.classList.add("is-faded"),p.classList.add("is-faded")},6500),d.start(),W&&!C&&E.requestLock()}let nt=g.get("capture")==="1",Q=0;async function ut(W,Y=!1,O=null){const at=Ne(W);z=!0,j(at),t.classList.remove("is-hidden"),k(`Entering ${at.title}`,.08);const bt=v;if(v=null,bt?.dispose)try{bt.dispose()}catch{}try{const lt=await at.load(y.renderer,k);M=at,v=lt,v.shared.uGIMode.value=S,v.shared.uFlashlight.value=T?1:0,y.configureWorld(v,I),E.setWorld(v,at.vistas),d.setEnvironment(at.id);const It=O&&at.vistas.some(kt=>kt.id===O)?O:at.vistas[0].id;if(m.value=It,D="",E.goToVista(It),X(),Y&&window.history?.replaceState){const kt=new URL(window.location.href);kt.searchParams.set("world",at.id),kt.searchParams.delete("vista"),window.history.replaceState({},"",kt.toString())}k("Ready",1),E.update(.016,Q),y.render(v,w,Q,.016),Z("btn-explore").textContent="Explore",t.classList.add("is-hidden")}catch(lt){console.error(lt),b.textContent="Asset Load Failed",A.textContent=String(lt?.message||lt),x.classList.remove("is-hidden"),t.classList.add("is-hidden")}finally{z=!1}}m.addEventListener("change",()=>{E.goToVista(m.value),X(),nt&&v&&y.render(v,w,Q,.016)}),Z("btn-explore").addEventListener("click",()=>et(!0)),Z("btn-settings").addEventListener("click",()=>r.classList.toggle("is-hidden")),Z("btn-close-settings").addEventListener("click",()=>r.classList.add("is-hidden")),Z("btn-hud-menu").addEventListener("click",W=>{W.stopPropagation(),K()}),Z("btn-next-vista").addEventListener("click",W=>{W.stopPropagation();const Y=M.vistas,O=Math.max(0,Y.findIndex(bt=>bt.id===(D||m.value))),at=Y[(O+1)%Y.length];m.value=at.id,E.goToVista(at.id),X()}),window.addEventListener("keydown",W=>{if(W.code==="Escape"&&H&&!E.isLocked&&K(),H&&W.code.startsWith("Digit")){const Y=parseInt(W.code.slice(5),10)-1,O=M.vistas;Y>=0&&Y<O.length&&(m.value=O[Y].id,E.goToVista(O[Y].id),X())}}),Z("gi-mode").addEventListener("change",W=>{S=parseInt(W.target.value,10),v&&(v.shared.uGIMode.value=S)}),Z("quality-select").addEventListener("change",W=>{y.setQuality(W.target.value),Z("quality-readout").textContent=y.qualityName}),Z("quality-readout").textContent=y.qualityName,Z("slider-exposure").addEventListener("input",W=>{I=parseFloat(W.target.value);const Y=y.worldExposureBase||.96;y.exposureBase=Y*Math.pow(2,I),Z("val-exposure").textContent=`${I>=0?"+":""}${I.toFixed(2)} EV`}),Z("slider-fov").addEventListener("input",W=>{N=parseInt(W.target.value,10),c(),Z("val-fov").textContent=`${N}°`}),Z("slider-bodycam").addEventListener("input",W=>{const Y=parseInt(W.target.value,10);E.bodyCamStrength=Y/100,y.bodyCamLens=Y/100*.65,Z("val-bodycam").textContent=`${Y}%`}),Z("slider-audio").addEventListener("input",W=>{const Y=parseInt(W.target.value,10);d.setVolume(Y/100),Z("val-audio").textContent=`${Y}%`}),window.addEventListener("resize",()=>{c(),y.resize(window.innerWidth,window.innerHeight)});const gt=g.get("gimode");gt!==null&&["0","1","2"].includes(gt)&&(S=parseInt(gt,10),Z("gi-mode").value=gt);const dt=g.get("quality");dt&&(y.setQuality(dt),Z("quality-select").value=dt,Z("quality-readout").textContent=y.qualityName),window.__sylva={loadWorld:async(W,Y=null)=>{await ut(W,!1,Y)},goToVista:W=>{m.value=W,E.goToVista(W),X()},setGIMode:W=>{S=W,v&&(v.shared.uGIMode.value=W),Z("gi-mode").value=String(W)},hideUI:()=>{s.classList.add("is-hidden"),r.classList.add("is-hidden"),l.classList.add("is-hidden")},startExplore:()=>et(!1),showMenu:()=>K(),setPaused:W=>{nt=!!W},renderNow:(W=null)=>{v&&(W!==null?Q=W:Q+=.033,E.update(.016,Q),y.lastShadowPos.set(999,999,999),y.frameCount=0,y.render(v,w,Q,.016))},setCrouch:W=>tt(W),stepPhysics:(W=10,Y=.016)=>{for(let O=0;O<W;O++)Q+=Y,E.update(Y,Q);X()},getShaderStats:()=>{const W=y.renderer.getContext(),Y=new Set([W.SAMPLER_2D,W.SAMPLER_3D,W.SAMPLER_CUBE,W.SAMPLER_2D_SHADOW,W.SAMPLER_2D_ARRAY,W.SAMPLER_2D_ARRAY_SHADOW,W.SAMPLER_CUBE_SHADOW,W.INT_SAMPLER_2D,W.INT_SAMPLER_3D,W.UNSIGNED_INT_SAMPLER_2D,W.UNSIGNED_INT_SAMPLER_3D]);return(y.renderer.info.programs||[]).map((at,bt)=>{const lt=at.program,It=lt?W.getProgramParameter(lt,W.LINK_STATUS):!1,kt=lt&&It?W.getProgramParameter(lt,W.ACTIVE_UNIFORMS):0,Ut=[];for(let jt=0;jt<kt;jt++){const _=W.getActiveUniform(lt,jt);_&&Y.has(_.type)&&Ut.push(_.name)}return{idx:bt,name:at.name||`program_${bt}`,linked:It,samplerCount:Ut.length,samplers:Ut}})},getInfo:()=>{const W=y.renderer.getContext();return{worldId:M.id,worlds:he.map(Y=>Y.id),quality:y.qualityName,isSoftware:y.isSoftware,isMobile:y.isMobile,isTouch:C,maxFragSamplers:W.getParameter(W.MAX_TEXTURE_IMAGE_UNITS),fov:w.fov,vistas:M.vistas.map(Y=>Y.id),camPos:w.position.toArray(),playerPos:E.pos.toArray(),yaw:E.yaw,pitch:E.pitch,eyeHeight:E.currentEyeH,flashlightOn:T,crouchToggled:B,lastZoneId:D,exploring:H}}},await ut(M.id,!1,g.get("vista")),g.get("autostart")==="1"?(et(!1),g.get("clean")==="1"&&l.classList.add("is-hidden")):s.classList.remove("is-hidden");const Ct=performance.now();let Tt=Ct;function yt(W){if(requestAnimationFrame(yt),nt||!v||z)return;const Y=Math.min((W-Tt)/1e3,.1);Tt=W;const O=(W-Ct)/1e3;E.update(Y,O),d.update(E.pos,E.yaw,O),X(),y.render(v,w,O,Y)}requestAnimationFrame(yt)}Ms();
