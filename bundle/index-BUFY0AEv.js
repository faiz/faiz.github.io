import{D as go,R as _e,H as no,L as se,C as fe,U as ss,V as $0,a as Es,b as Ze,M as be,S as Oo,c as bt,d as ae,G as wt,e as Ot,B as as,f as ns,O as Vs,g as Gs,I as xe,h as Us,i as Ee,F as qe,T as rs,j as kt,A as Zo,P as is,k as cs,N as ls,l as xo,m as qo,n as Hs,W as Os,o as Zs,p as Ys,q as Xo,r as qs,s as ds,t as Xs,u as jo,v as Qo,w as $e,x as ze,E as js}from"./three-DrDwRAln.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function o(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(n){if(n.ep)return;n.ep=!0;const s=o(n);fetch(n.href,s)}})();function It(t){let e=t>>>0;return()=>{e|=0,e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}const g0=(t,e,o)=>t<e?e:t>o?o:t,e0=(t,e,o)=>t+(e-t)*o;class _0{constructor(e=!0){this.positions=[],this.normals=[],this.uvs=[],this.colors=[],this.indices=[],this.vCount=0,this.lightmapEnabled=e,this.charts=[]}setLightmap(e){this.lightmapEnabled=!!e}addVertex(e,o,a,n,s,r,i,h,x=1,u=1,v=1){return this.positions.push(e,o,a),this.normals.push(n,s,r),this.uvs.push(i,h),this.colors.push(x,u,v),this.vCount++}addTri(e,o,a){this.indices.push(e,o,a)}_recordQuadChart(e,o,a){this.lightmapEnabled&&(o*a<.045||o<.06||a<.06||this.charts.push({startV:e,count:4,w:o,h:a,lu:[0,1,1,0],lv:[0,0,1,1]}))}addQuadPts(e,o,a,n,s=[1,1,1],r=.5,i=!1,h=!0){const x=o[0]-e[0],u=o[1]-e[1],v=o[2]-e[2],b=n[0]-e[0],m=n[1]-e[1],l=n[2]-e[2];let d=u*l-v*m,S=v*b-x*l,c=x*m-u*b;const g=Math.hypot(d,S,c)||1;d/=g,S/=g,c/=g,i&&(d=-d,S=-S,c=-c);const P=Math.hypot(x,u,v),w=Math.hypot(b,m,l),k=P*r,V=w*r,[I,F,C]=s,M=this.addVertex(e[0],e[1],e[2],d,S,c,0,0,I,F,C),p=this.addVertex(o[0],o[1],o[2],d,S,c,k,0,I,F,C),f=this.addVertex(a[0],a[1],a[2],d,S,c,k,V,I,F,C),y=this.addVertex(n[0],n[1],n[2],d,S,c,0,V,I,F,C);i?(this.addTri(M,f,p),this.addTri(M,y,f)):(this.addTri(M,p,f),this.addTri(M,f,y)),h&&this._recordQuadChart(M,P,w)}addQuadUV(e,o,a,n,s=0,r=0,i=1,h=1,x=[1,1,1],u=!1){const v=o[0]-e[0],b=o[1]-e[1],m=o[2]-e[2],l=n[0]-e[0],d=n[1]-e[1],S=n[2]-e[2];let c=b*S-m*d,g=m*l-v*S,P=v*d-b*l;const w=Math.hypot(c,g,P)||1;c/=w,g/=w,P/=w,u&&(c=-c,g=-g,P=-P);const k=Math.hypot(v,b,m),V=Math.hypot(l,d,S),[I,F,C]=x,M=this.addVertex(e[0],e[1],e[2],c,g,P,s,r,I,F,C),p=this.addVertex(o[0],o[1],o[2],c,g,P,i,r,I,F,C),f=this.addVertex(a[0],a[1],a[2],c,g,P,i,h,I,F,C),y=this.addVertex(n[0],n[1],n[2],c,g,P,s,h,I,F,C);u?(this.addTri(M,f,p),this.addTri(M,y,f)):(this.addTri(M,p,f),this.addTri(M,f,y)),this._recordQuadChart(M,k,V)}addBox(e,o,a,n,s,r,i=[1,1,1],h=.45,x=0,u=0,v=0){const b=n*.5,m=s*.5,l=r*.5,d=Math.cos(x),S=Math.sin(x),c=Math.cos(u),g=Math.sin(u),P=Math.cos(v),w=Math.sin(v),k=(I,F,C)=>{let M=I*P-F*w,p=I*w+F*P,f=C,y=p*c-f*g,T=p*g+f*c,A=M,U=A*d+T*S,H=-A*S+T*d;return[e+U,o+y,a+H]},V=[[[-b,-m,l],[b,-m,l],[b,m,l],[-b,m,l]],[[b,-m,-l],[-b,-m,-l],[-b,m,-l],[b,m,-l]],[[b,-m,l],[b,-m,-l],[b,m,-l],[b,m,l]],[[-b,-m,-l],[-b,-m,l],[-b,m,l],[-b,m,-l]],[[-b,m,l],[b,m,l],[b,m,-l],[-b,m,-l]],[[-b,-m,-l],[b,-m,-l],[b,-m,l],[-b,-m,l]]];for(const I of V)this.addQuadPts(k(...I[0]),k(...I[1]),k(...I[2]),k(...I[3]),i,h)}addCylinder(e,o,a,n,s,r,i=16,h=[1,1,1],x=.5,u=!0,v=!1){const[b,m,l]=h,d=this.vCount,S=(n-s)/Math.max(r,1e-4),c=Math.hypot(1,S),g=2*Math.PI*(.5*(n+s)),P=[],w=[];for(let k=0;k<=i;k++){const V=k/i,I=V*Math.PI*2,F=Math.cos(I),C=Math.sin(I),M=F/c,p=S/c,f=C/c;this.addVertex(e+F*n,o,a+C*n,M,p,f,V*g*x,0,b,m,l),this.addVertex(e+F*s,o+r,a+C*s,M,p,f,V*g*x,r*x,b,m,l),P.push(V,V),w.push(0,1)}for(let k=0;k<i;k++){const V=d+k*2;this.addTri(V,V+1,V+2),this.addTri(V+2,V+1,V+3)}if(this.lightmapEnabled&&g*r>=.08&&this.charts.push({startV:d,count:(i+1)*2,w:g,h:r,lu:P,lv:w}),u&&s>1e-4){const k=this.vCount,V=this.addVertex(e,o+r,a,0,1,0,.5,.5,b,m,l),I=this.vCount,F=[.5],C=[.5];for(let M=0;M<=i;M++){const p=M/i*Math.PI*2,f=Math.cos(p),y=Math.sin(p);this.addVertex(e+f*s,o+r,a+y*s,0,1,0,.5+f*s*x,.5+y*s*x,b,m,l),F.push(.5+f*.5),C.push(.5+y*.5)}for(let M=0;M<i;M++)this.addTri(V,I+M+1,I+M);this.lightmapEnabled&&s*s*3.14>=.08&&this.charts.push({startV:k,count:i+2,w:s*2,h:s*2,lu:F,lv:C})}if(v&&n>1e-4){const k=this.addVertex(e,o,a,0,-1,0,.5,.5,b,m,l),V=this.vCount;for(let I=0;I<=i;I++){const F=I/i*Math.PI*2,C=Math.cos(F),M=Math.sin(F);this.addVertex(e+C*n,o,a+M*n,0,-1,0,.5+C*n*x,.5+M*n*x,b,m,l)}for(let I=0;I<i;I++)this.addTri(k,V+I,V+I+1)}}addMoldedColumn(e,o,a,n,s,r=[1,1,1],i=null,h=12,x=.55){const u=i||r,v=n*2.55;this.addBox(e,o+.16,a,v,.32,v,u,x),this.addBox(e,o+.4,a,v*.88,.16,v*.88,u,x),this.addCylinder(e,o+.48,a,n*1.15,n*1.03,.14,h,u,x,!0,!1);const b=Math.max(.4,s-1.12);this.addCylinder(e,o+.62,a,n,n*.96,b,h,r,x,!1,!1);const m=o+.62+b;this.addCylinder(e,m,a,n*.98,n*1.24,.24,h,u,x,!0,!1),this.addBox(e,m+.37,a,v*1.05,.26,v*1.05,u,x)}addTube(e,o,a,n=8,s=[1,1,1],r=.8){const i=o[0]-e[0],h=o[1]-e[1],x=o[2]-e[2],u=Math.hypot(i,h,x);if(u<1e-5)return;const v=i/u,b=h/u,m=x/u,l=Math.abs(b)<.92?[0,1,0]:[1,0,0];let d=b*l[2]-m*l[1],S=m*l[0]-v*l[2],c=v*l[1]-b*l[0];const g=Math.hypot(d,S,c)||1;d/=g,S/=g,c/=g;const P=b*c-m*S,w=m*d-v*c,k=v*S-b*d,[V,I,F]=s,C=this.vCount;for(let M=0;M<=n;M++){const p=M/n,f=p*Math.PI*2,y=Math.cos(f),T=Math.sin(f),A=d*y+P*T,U=S*y+w*T,H=c*y+k*T;this.addVertex(e[0]+A*a,e[1]+U*a,e[2]+H*a,A,U,H,p,0,V,I,F),this.addVertex(o[0]+A*a,o[1]+U*a,o[2]+H*a,A,U,H,p,u*r,V,I,F)}for(let M=0;M<n;M++){const p=C+M*2;this.addTri(p,p+2,p+1),this.addTri(p+2,p+3,p+1)}}addWindowMullionGrid(e,o,a,n,s,r=.045,i=4,h=4,x=0,u=[.05,.05,.055],v=0){const b=Math.cos(x),m=Math.sin(x),l=(c,g,P)=>[e+c*b+P*m,o+g,a-c*m+P*b],d=v?It(v):null,S=this.lightmapEnabled;this.lightmapEnabled=!1,this.addBox(...l(-n*.5,s*.5,0),r*1.5,s,r*1.8,u,1,x),this.addBox(...l(n*.5,s*.5,0),r*1.5,s,r*1.8,u,1,x),this.addBox(...l(0,r*.75,0),n,r*1.5,r*1.8,u,1,x),this.addBox(...l(0,s-r*.75,0),n,r*1.5,r*1.8,u,1,x);for(let c=1;c<i;c++){const g=-n*.5+c/i*n;if(d&&d()<.22){const P=s*(.28+d()*.35);this.addBox(...l(g,P*.5,0),r,P,r*1.1,u,1,x,(d()-.5)*.14,(d()-.5)*.14)}else this.addBox(...l(g,s*.5,0),r,s,r*1.1,u,1,x)}for(let c=1;c<h;c++){const g=c/h*s;if(d&&d()<.25){const P=n*(.3+d()*.35),w=d()<.5?-1:1;this.addBox(...l(w*(n*.5-P*.5),g,0),P,r,r*1.1,u,1,x,0,(d()-.5)*.1)}else this.addBox(...l(0,g,0),n,r,r*1.1,u,1,x)}this.lightmapEnabled=S}addCorrugatedSheet(e,o,a,n,s,r=12,i=.032,h=[.22,.23,.24],x=0,u=0,v=0){const b=Math.cos(x),m=Math.sin(x),l=Math.cos(u),d=Math.sin(u),S=Math.cos(v),c=Math.sin(v),g=(k,V,I)=>{let F=k*S-V*c,C=k*c+V*S,M=I,p=C*l-M*d,f=C*d+M*l,y=F;return[e+y*b+f*m,o+p,a-y*m+f*b]},P=r*3,w=this.lightmapEnabled;this.lightmapEnabled=!1;for(let k=0;k<P;k++){const V=k/P,I=(k+1)/P,F=(V-.5)*n,C=(I-.5)*n,M=Math.sin(V*r*Math.PI*2)*i,p=Math.sin(I*r*Math.PI*2)*i,f=g(F,-s*.5,M),y=g(C,-s*.5,p),T=g(C,s*.5,p),A=g(F,s*.5,M);this.addQuadPts(f,y,T,A,h,.8,!1,!1),this.addQuadPts(y,f,A,T,h,.8,!1,!1)}this.lightmapEnabled=w}addBottle(e,o,a,n=.044,s=.2,r=.11,i=[.14,.05,.02]){const h=this.lightmapEnabled;this.lightmapEnabled=!1,this.addCylinder(e,o,a,n,n*.98,s,8,i,1,!1,!1),this.addCylinder(e,o+s,a,n*.98,n*.34,.055,8,i,1,!1,!1),this.addCylinder(e,o+s+.055,a,n*.34,n*.32,r,8,i,1,!0,!1),this.lightmapEnabled=h}addArchWall(e,o,a,n,s,r,i,h,x,u=0,v=[1,1,1],b=.38,m=!1,l=12){const d=Math.cos(u),S=Math.sin(u),c=(_,R,B)=>[e+_*d+B*S,o+R,a-_*S+B*d],g=n*.5,P=Math.min(i*.5,g-.15),w=r*.5,k=g-P;k>.05&&(this.addBox(...c(-(P+k*.5),s*.5,0),k,s,r,v,b,u),this.addBox(...c(P+k*.5,s*.5,0),k,s,r,v,b,u));const V=_=>{const R=e0(-P,P,_),B=Math.abs(_*2-1),z=m?h+x*Math.pow(1-B*B,.65)*(1-.18*B):h+x*Math.sqrt(Math.max(0,1-B*B));return[R,Math.min(z,s-.08)]},I=Math.max(.3,s-h),F=P*2,C=this.vCount,M=[],p=[];for(let _=0;_<l;_++){const R=_/l,B=(_+1)/l,[z,E]=V(R),[N,X]=V(B);this.addQuadPts(c(z,E,w),c(N,X,w),c(N,s,w),c(z,s,w),v,b,!1,!1);const O=g0((E-h)/I,0,1),W=g0((X-h)/I,0,1);M.push(R,B,B,R),p.push(O,W,1,1)}this.lightmapEnabled&&F*I>=.08&&this.charts.push({startV:C,count:l*4,w:F,h:I,lu:M,lv:p});const f=this.vCount,y=[],T=[];for(let _=0;_<l;_++){const R=_/l,B=(_+1)/l,[z,E]=V(R),[N,X]=V(B);this.addQuadPts(c(N,X,-w),c(z,E,-w),c(z,s,-w),c(N,s,-w),v,b,!1,!1);const O=g0((E-h)/I,0,1),W=g0((X-h)/I,0,1);y.push(1-B,1-R,1-R,1-B),T.push(W,O,1,1)}this.lightmapEnabled&&F*I>=.08&&this.charts.push({startV:f,count:l*4,w:F,h:I,lu:y,lv:T});const A=this.vCount,U=[],H=[];for(let _=0;_<l;_++){const R=_/l,B=(_+1)/l,[z,E]=V(R),[N,X]=V(B);this.addQuadPts(c(z,E,-w),c(N,X,-w),c(N,X,w),c(z,E,w),v,b,!1,!1),U.push(R,B,B,R),H.push(0,0,1,1)}this.lightmapEnabled&&F*r>=.08&&this.charts.push({startV:A,count:l*4,w:F*1.4,h:r,lu:U,lv:H});for(let _=0;_<l;_++){const[R]=V(_/l),[B]=V((_+1)/l);this.addQuadPts(c(R,s,w),c(B,s,w),c(B,s,-w),c(R,s,-w),v,b,!1,!1)}}addCurvedBanquette(e,o,a,n,s,r,i,h,x,u=16,v=[1,1,1],b=.85){const l=s-.24,d=Math.abs(x-h)*(.5*(n+s)),S=(g,P)=>{const w=this.vCount,k=[],V=[];for(let I=0;I<u;I++){const F=I/u,C=(I+1)/u,M=e0(h,x,F),p=e0(h,x,C);g(Math.cos(M),Math.sin(M),Math.cos(p),Math.sin(p)),k.push(C,F,F,C),V.push(0,0,1,1)}this.lightmapEnabled&&d*P>=.08&&this.charts.push({startV:w,count:u*4,w:d,h:P,lu:k,lv:V})},c=(g,P,w,k)=>[e+w*g,o+P,a+k*g];S((g,P,w,k)=>this.addQuadPts(c(n,0,w,k),c(n,0,g,P),c(n,r,g,P),c(n,r,w,k),v,b,!1,!1),r),S((g,P,w,k)=>this.addQuadPts(c(n,r,w,k),c(n,r,g,P),c(l,r,g,P),c(l,r,w,k),v,b,!1,!1),l-n),S((g,P,w,k)=>this.addQuadPts(c(l,r,w,k),c(l,r,g,P),c(l,i,g,P),c(l,i,w,k),v,b,!1,!1),i-r),S((g,P,w,k)=>this.addQuadPts(c(l,i,w,k),c(l,i,g,P),c(s,i,g,P),c(s,i,w,k),v,b,!1,!1),.24),S((g,P,w,k)=>this.addQuadPts(c(s,0,g,P),c(s,0,w,k),c(s,i,w,k),c(s,i,g,P),v,b,!1,!1),i);for(const[g,P]of[[h,!1],[x,!0]]){const w=Math.cos(g),k=Math.sin(g),V=(I,F)=>[e+w*I,o+F,a+k*I];this.addQuadPts(V(n,0),V(s,0),V(s,r),V(n,r),v,b,P),this.addQuadPts(V(l,r),V(s,r),V(s,i),V(l,i),v,b,P)}}addDrapedCurtain(e,o,a,n,s,r,i=9,h=.085,x=[1,1,1],u=.7){const v=a-e,b=n-o,m=Math.hypot(v,b)||1,l=-b/m,d=v/m,S=i*4,c=6,[g,P,w]=x,k=(y,T)=>{const A=Math.sin(y*i*Math.PI*2)*h*(.65+.55*T);return[e0(e,a,y)+l*A,e0(s,r,T),e0(o,n,y)+d*A]},V=Math.abs(s-r),I=this.vCount,F=[],C=[];for(let y=0;y<c;y++){const T=y/c,A=(y+1)/c;for(let U=0;U<S;U++){const H=U/S,_=(U+1)/S,R=k(H,T),B=k(_,T),z=k(_,A),E=k(H,A);this.addQuadPts(E,z,B,R,[g,P,w],u,!1,!1),F.push(H,_,_,H),C.push(A,A,T,T)}}this.lightmapEnabled&&m*V>=.08&&this.charts.push({startV:I,count:S*c*4,w:m,h:V,lu:F,lv:C});const M=this.vCount,p=[],f=[];for(let y=0;y<c;y++){const T=y/c,A=(y+1)/c;for(let U=0;U<S;U++){const H=U/S,_=(U+1)/S,R=k(H,T),B=k(_,T),z=k(_,A),E=k(H,A);this.addQuadPts(z,E,R,B,[g*.92,P*.92,w*.92],u,!1,!1),p.push(1-_,1-H,1-H,1-_),f.push(A,A,T,T)}}this.lightmapEnabled&&m*V>=.08&&this.charts.push({startV:M,count:S*c*4,w:m,h:V,lu:p,lv:f})}addFacetedSphere(e,o,a,n,s=12,r=20,i=[1,1,1]){const h=this.lightmapEnabled;this.lightmapEnabled=!1;const x=(u,v)=>{const b=u/s*Math.PI,m=v/r*Math.PI*2,l=Math.sin(b);return[e+n*l*Math.cos(m),o+n*Math.cos(b),a+n*l*Math.sin(m)]};for(let u=0;u<s;u++)for(let v=0;v<r;v++){const b=x(u,v),m=x(u,v+1),l=x(u+1,v+1),d=x(u+1,v);u===0?this.addQuadPts(b,d,l,b,i,1,!1,!1):u===s-1?this.addQuadPts(b,d,m,b,i,1,!1,!1):this.addQuadPts(d,l,m,b,i,1,!1,!1)}this.lightmapEnabled=h}addRubbleMound(e,o,a,n,s,r,i=1,h=[1,1,1],x=.55){const b=It(i),m=[],l=[];for(let C=0;C<=9;C++){const M=C/9,p=[],f=[];for(let y=0;y<28;y++){const T=y/28*Math.PI*2,A=C===0?0:.84+.22*Math.sin(T*3+i)*Math.cos(T*2-i*.7)+.09*Math.sin(T*5-i*1.3)+(b()-.5)*.06,U=M*A,H=Math.cos(T)*n*U,_=Math.sin(T)*s*U,R=Math.pow(Math.max(0,1-M*M),1.45),B=1+.12*Math.sin(H*2.4+i)*Math.cos(_*2.7-i),z=o+r*R*(C===9?0:B*(.94+.12*b()));p.push([e+H,z,a+_]),f.push([g0(.5+H/(n*2.5),.02,.98),g0(.5+_/(s*2.5),.02,.98)])}m.push(p),l.push(f)}const d=this.vCount,S=28,c=280,g=new Float32Array(c*3),P=[],w=[],[k,V,I]=h;for(let C=0;C<=9;C++)for(let M=0;M<28;M++){const p=m[C][M],f=l[C][M];this.addVertex(p[0],p[1],p[2],0,1,0,(p[0]-e)*x,(p[2]-a)*x,k,V,I),P.push(f[0]),w.push(f[1])}const F=(C,M,p)=>{const f=(d+C)*3,y=(d+M)*3,T=(d+p)*3,A=this.positions[y]-this.positions[f],U=this.positions[y+1]-this.positions[f+1],H=this.positions[y+2]-this.positions[f+2],_=this.positions[T]-this.positions[f],R=this.positions[T+1]-this.positions[f+1],B=this.positions[T+2]-this.positions[f+2],z=U*B-H*R,E=H*_-A*B,N=A*R-U*_;for(const X of[C,M,p])g[X*3]+=z,g[X*3+1]+=E,g[X*3+2]+=N;this.addTri(d+C,d+M,d+p)};for(let C=0;C<9;C++)for(let M=0;M<28;M++){const p=(M+1)%28,f=C*S+M,y=C*S+p,T=(C+1)*S+p,A=(C+1)*S+M;F(f,y,T),F(f,T,A)}for(let C=0;C<c;C++){const M=g[C*3],p=g[C*3+1],f=g[C*3+2],y=Math.hypot(M,p,f)||1,T=(d+C)*3;this.normals[T]=M/y,this.normals[T+1]=p/y,this.normals[T+2]=f/y}this.lightmapEnabled&&this.charts.push({startV:d,count:c,w:n*2.2,h:s*2.2,lu:P,lv:w})}toArrays(){return{positions:new Float32Array(this.positions),normals:new Float32Array(this.normals),uvs:new Float32Array(this.uvs),colors:new Float32Array(this.colors),indices:new Uint32Array(this.indices),charts:this.charts}}}function Co(t,e=640){const o=[];for(const x of t){const u=x.arrays.positions.length/3,v=new Float32Array(u*2);if(v.fill(-1),x.arrays.lmUvs=v,!(!(x.lightmap!==!1&&!x.foliage&&!x.emissive&&!x.dynamicSpinPos&&!x.decal&&!x.skyline)||!x.arrays.charts?.length))for(const m of x.arrays.charts)o.push({bucket:x,ch:m,area:m.w*m.h})}if(!o.length)return{packedCharts:0,texelsPerMeter:0};const a=2,n=x=>{const u=o.map((d,S)=>{let c=Math.max(4,Math.min(e-a*2,Math.ceil(d.ch.w*x))),g=Math.max(4,Math.min(e-a*2,Math.ceil(d.ch.h*x))),P=!1;if(g>c){const w=c;c=g,g=w,P=!0}return{idx:S,pw:c,ph:g,rot:P}});u.sort((d,S)=>S.ph-d.ph||S.pw-d.pw);const v=new Array(u.length);let b=a,m=a,l=0;for(const d of u){if(b+d.pw+a>e&&(b=a,m+=l+a,l=0),m+d.ph+a>e)return null;v[d.idx]={x:b,y:m,w:d.pw,h:d.ph,rot:d.rot},b+=d.pw+a,d.ph>l&&(l=d.ph)}return v};let s=1.5,r=36,i=null,h=s;for(let x=0;x<16;x++){const u=(s+r)*.5,v=n(u);v?(i=v,h=u,s=u):r=u}if(i||(i=n(1)),!i)return{packedCharts:0,texelsPerMeter:0};for(let x=0;x<o.length;x++){const{bucket:u,ch:v}=o[x],b=i[x],m=u.arrays.lmUvs;for(let l=0;l<v.count;l++){const d=(v.startV+l)*2,S=v.lu[l],c=v.lv[l],g=b.rot?c:S,P=b.rot?S:c;m[d]=(b.x+.5+g*Math.max(b.w-1,.01))/e,m[d+1]=(b.y+.5+P*Math.max(b.h-1,.01))/e}}return{packedCharts:o.length,texelsPerMeter:h}}function ko(t,e,o,a,n,s,r){let i=g0(t,r.minX+a,r.maxX-a),h=g0(e,r.minZ+a,r.maxZ-a);const x=o+.18,u=o+1.65;for(let v=0;v<3;v++){for(const b of n){if(u<b.minY||x>b.maxY)continue;const m=g0(i,b.x0,b.x1),l=g0(h,b.z0,b.z1),d=i-m,S=h-l,c=d*d+S*S;if(c<a*a)if(c>1e-8){const g=Math.sqrt(c),P=a-g;i+=d/g*P,h+=S/g*P}else{const g=i-b.x0,P=b.x1-i,w=h-b.z0,k=b.z1-h,V=Math.min(g,P,w,k);V===g?i=b.x0-a:V===P?i=b.x1+a:V===w?h=b.z0-a:h=b.z1+a}}for(const b of s){if(u<b.minY||x>b.maxY)continue;const m=i-b.x,l=h-b.z,d=b.r+a,S=m*m+l*l;if(S<d*d&&S>1e-8){const c=Math.sqrt(S),g=d-c;i+=m/c*g,h+=l/c*g}}}return{x:i,z:h}}const Io=[.225,.138,.07],Ro=[.392,.366,.32];function us(t){return!!(t&&(t.lightmapEnabled||Array.isArray(t.charts)&&t.charts.length>0))}function zt(t,e){return us(t)?[g0(e[0]/Io[0],.05,2.4),g0(e[1]/Io[1],.05,2.4),g0(e[2]/Io[2],.05,2.4)]:e}function nt(t){return[g0(t[0]/Ro[0],.012,1.6),g0(t[1]/Ro[1],.012,1.6),g0(t[2]/Ro[2],.012,1.6)]}function Bt(t,e,o,a=0){const n=Math.cos(a),s=Math.sin(a);return{cY:n,sY:s,toW:(r,i,h)=>[t+r*n+h*s,e+i,o-r*s+h*n],vecW:(r,i,h)=>[r*n+h*s,i,-r*s+h*n]}}function U0(t,e,o){const a=1+(o()*2-1)*e;return[Math.max(.002,t[0]*a),Math.max(.002,t[1]*a),Math.max(.002,t[2]*a)]}function j0(t,e,o){return[e0(t[0],e[0],o),e0(t[1],e[1],o),e0(t[2],e[2],o)]}function Gt(t,e){return[t[0]-e[0],t[1]-e[1],t[2]-e[2]]}function Mo(t,e){return[t[0]+e[0],t[1]+e[1],t[2]+e[2]]}function ye(t,e){return[t[0]*e,t[1]*e,t[2]*e]}function Jt(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}function Qs(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function Xt(t){const e=Math.hypot(t[0],t[1],t[2]);return e>1e-7?[t[0]/e,t[1]/e,t[2]/e]:[0,1,0]}function yt(t){const e=t-Math.floor(t);return 1-2*Math.abs(e-.5)}function hs(t,e=!1,o=!1,a=!1){const n=t.length-1,s=t[0].length-1,r=s+1,i=(n+1)*r,h=new Float64Array(i),x=new Float64Array(i),u=new Float64Array(i),v=e?-1:1;for(let m=0;m<n;m++)for(let l=0;l<s;l++){const d=t[m][l],S=t[m][l+1],c=t[m+1][l+1],g=t[m+1][l],P=m*r+l,w=m*r+(l+1),k=(m+1)*r+(l+1),V=(m+1)*r+l,I=Jt(Gt(S,d),Gt(c,d)),F=Jt(Gt(c,d),Gt(g,d)),C=I[0]*v,M=I[1]*v,p=I[2]*v,f=F[0]*v,y=F[1]*v,T=F[2]*v;h[P]+=C+f,x[P]+=M+y,u[P]+=p+T,h[w]+=C,x[w]+=M,u[w]+=p,h[k]+=C+f,x[k]+=M+y,u[k]+=p+T,h[V]+=f,x[V]+=y,u[V]+=T}if(o)for(let m=0;m<=n;m++){const l=m*r,d=m*r+s,S=h[l]+h[d],c=x[l]+x[d],g=u[l]+u[d];h[l]=h[d]=S,x[l]=x[d]=c,u[l]=u[d]=g}if(a)for(let m=0;m<=s;m++){const l=m,d=n*r+m,S=h[l]+h[d],c=x[l]+x[d],g=u[l]+u[d];h[l]=h[d]=S,x[l]=x[d]=c,u[l]=u[d]=g}for(const m of[0,n]){const l=t[m][0],d=t[m][Math.floor(s*.5)];if(Math.hypot(l[0]-d[0],l[1]-d[1],l[2]-d[2])<1e-5){let S=0,c=0,g=0;for(let P=0;P<=s;P++){const w=m*r+P;S+=h[w],c+=x[w],g+=u[w]}for(let P=0;P<=s;P++){const w=m*r+P;h[w]=S,x[w]=c,u[w]=g}}}const b=Array.from({length:n+1},()=>new Array(s+1));for(let m=0;m<=n;m++)for(let l=0;l<=s;l++){const d=m*r+l;b[m][l]=Xt([h[d],x[d],u[d]])}return b}function Lt(t,e,o=[1,1,1],a=1,n=!1,s=null){const r=e.length-1,i=e[0].length-1;if(r<1||i<1)return;const h=!!(s&&s.closedU),x=!!(s&&s.closedV),u=!!(s&&s.recordChart),v=s&&s.uvScaleV||a,b=s&&s.uvFn,m=typeof o=="function"?o:()=>o,l=s&&s.precomputedNormals||hs(e,n,h,x),d=t.vCount,S=i+1,c=u?[]:null,g=u?[]:null;for(let P=0;P<=r;P++){const w=P/r;for(let k=0;k<=i;k++){const V=k/i,I=e[P][k],F=l[P][k],C=m(V,w,P,k);let M=V*a,p=w*v,f=V,y=w;if(b){const T=b(V,w,P,k,I);M=T[0],p=T[1],T.length>=4&&(f=T[2],y=T[3])}t.addVertex(I[0],I[1],I[2],F[0],F[1],F[2],M,p,C[0],C[1],C[2]),u&&(c.push(f),g.push(y))}}for(let P=0;P<r;P++)for(let w=0;w<i;w++){const k=d+P*S+w,V=k+1,I=k+S,F=I+1;n?(t.addTri(k,F,V),t.addTri(k,I,F)):(t.addTri(k,V,F),t.addTri(k,F,I))}if(u&&t.lightmapEnabled){const P=s&&s.chartW||1.4,w=s&&s.chartH||2;P*w>=.05&&t.charts.push({startV:d,count:(r+1)*(i+1),w:P,h:w,lu:c,lv:g})}}function fs(t,e,o,a,n,s,r,i=1,h=[1,1,1],x=.85){const b=It(i),m=b()*6.28,l=b()*6.28,d=b()*6.28,S=b()*6.28,c=(w,k)=>{const V=1+.2*Math.sin(k*2+m)+.14*Math.cos(k*3+l)+.09*Math.sin(k*5+d),I=w*V,F=Math.cos(k)*n*I,C=Math.sin(k)*s*I,M=Math.pow(Math.max(0,1-Math.pow(w,1.75)),.92),p=1+.22*(yt(k*1.6+w*2.4+S)-.5)*(.4+.6*w)+.15*Math.cos(k*4-w*4.2)*w,f=o+(w>=.999?0:Math.max(0,r*M*p));return[e+F,f,a+C]},g=[];for(let w=0;w<=10;w++){const k=w/10,V=[];for(let I=0;I<=26;I++){const F=I%26/26*Math.PI*2;V.push(c(k,F))}g.push(V)}const P=[h[0]*.68,h[1]*.68,h[2]*.68];return Lt(t,g,(w,k)=>{const V=.86+.24*yt(w*5+k*3),I=j0(h,P,Math.pow(k,1.4));return[I[0]*V,I[1]*V,I[2]*V]},x,!1,{closedU:!0,recordChart:t.lightmapEnabled,chartW:n*2.2,chartH:s*2.2,uvFn:(w,k,V,I,F)=>{const C=F[0]-e,M=F[2]-a;return[(e+C)*x,(a+M)*x,g0(.5+C/(n*2.6),.02,.98),g0(.5+M/(s*2.6),.02,.98)]}}),c}function ne(t,e,o,a=.012,n=.8,s=2.4,r=null){const i=e.length-1,h=e[0].length-1;if(i<1||h<1)return;const x=r||s,u=hs(e,!1,!1,!1);Lt(t,e,o,s,!1,{precomputedNormals:u,uvScaleV:x});const v=Array.from({length:i+1},(m,l)=>Array.from({length:h+1},(d,S)=>{const c=e[l][S],g=u[l][S];return[c[0]-g[0]*a,c[1]-g[1]*a,c[2]-g[2]*a]})),b=u.map(m=>m.map(l=>[-l[0],-l[1],-l[2]]));Lt(t,v,(m,l,d,S)=>{const c=o(m,l,d,S);return[c[0]*n,c[1]*n,c[2]*n]},s,!0,{precomputedNormals:b,uvScaleV:x});for(let m=0;m<h;m++){const l=o((m+.5)/h,0,0,m),d=o((m+.5)/h,1,i-1,m);t.addQuadPts(v[0][m],v[0][m+1],e[0][m+1],e[0][m],l,s,!1,!1),t.addQuadPts(e[i][m],e[i][m+1],v[i][m+1],v[i][m],d,s,!1,!1)}for(let m=0;m<i;m++){const l=o(0,(m+.5)/i,m,0),d=o(1,(m+.5)/i,m,h-1);t.addQuadPts(v[m+1][0],v[m][0],e[m][0],e[m+1][0],l,s,!1,!1),t.addQuadPts(e[m+1][h],e[m][h],v[m][h],v[m+1][h],d,s,!1,!1)}}function S0(t,e,o,a,n,s,r=.65,i=null,h=!0){const x=Gt(o,e),u=Math.hypot(x[0],x[1],x[2]);if(u<1e-5)return;const v=[x[0]/u,x[1]/u,x[2]/u];let b=i||(Math.abs(v[1])<.92?[0,1,0]:[1,0,0]),m=Jt(b,v);Math.hypot(m[0],m[1],m[2])<1e-4&&(b=Math.abs(v[0])<.9?[1,0,0]:[0,0,1],m=Jt(b,v)),m=Xt(m);const l=Xt(Jt(v,m)),d=a*.5,S=n*.5,c=(M,p,f)=>[M[0]+m[0]*(p*d)+l[0]*(f*S),M[1]+m[1]*(p*d)+l[1]*(f*S),M[2]+m[2]*(p*d)+l[2]*(f*S)],g=c(e,-1,-1),P=c(e,1,-1),w=c(e,1,1),k=c(e,-1,1),V=c(o,-1,-1),I=c(o,1,-1),F=c(o,1,1),C=c(o,-1,1);t.addQuadPts(P,w,F,I,s,r,!1,!1),t.addQuadPts(k,g,V,C,s,r,!1,!1),t.addQuadPts(w,k,C,F,s,r,!1,!1),t.addQuadPts(g,P,I,V,s,r,!1,!1),h&&(t.addQuadPts(V,I,F,C,s,r,!1,!1),t.addQuadPts(P,g,k,w,s,r,!1,!1))}function E0(t,e,o,a=8,n=[1,1,1],s=!1,r=!0,i=1.6,h=!1,x=null){const u=e.length;if(u<2)return;const v=typeof o=="function"?o:()=>o,b=typeof n=="function"?n:()=>n,m=new Float64Array(u+1);for(let p=1;p<u;p++){const f=e[p][0]-e[p-1][0],y=e[p][1]-e[p-1][1],T=e[p][2]-e[p-1][2];m[p]=m[p-1]+Math.hypot(f,y,T)}if(s){const p=e[0][0]-e[u-1][0],f=e[0][1]-e[u-1][1],y=e[0][2]-e[u-1][2];m[u]=m[u-1]+Math.hypot(p,f,y)}else m[u]=m[u-1];const l=Math.max(1e-5,s?m[u]:m[u-1]),d=new Array(u);for(let p=0;p<u;p++){const f=s?e[(p-1+u)%u]:e[Math.max(0,p-1)],y=s?e[(p+1)%u]:e[Math.min(u-1,p+1)];d[p]=Xt(Gt(y,f))}const S=new Array(u),c=new Array(u),g=new Float64Array(u),P=d[0],w=Math.abs(P[1])<.92?[0,1,0]:[1,0,0];let k=Xt(Jt(w,P)),V=Xt(Jt(P,k));for(let p=0;p<u;p++){const f=d[p];if(p>0){const U=Gt(k,ye(f,Qs(k,f))),H=Math.hypot(U[0],U[1],U[2]);k=H>1e-5?ye(U,1/H):Xt(Jt(Math.abs(f[1])<.9?[0,1,0]:[1,0,0],f)),V=Xt(Jt(f,k))}const y=v(p/Math.max(1,s?u:u-1),p);g[p]=y;const T=new Array(a+1),A=new Array(a+1);for(let U=0;U<=a;U++){const H=U%a/a*Math.PI*2,_=Math.cos(H),R=Math.sin(H),B=k[0]*_+V[0]*R,z=k[1]*_+V[1]*R,E=k[2]*_+V[2]*R;T[U]=[e[p][0]+B*y,e[p][1]+z*y,e[p][2]+E*y],A[U]=[B,z,E]}S[p]=T,c[p]=A}const I=!!x,F=x&&typeof x=="object"&&x.uScale||4,C=x&&typeof x=="object"&&x.vScale||2.5,M=s?u:u-1;for(let p=0;p<M;p++){const f=(p+1)%u,y=S[p],T=S[f],A=c[p],U=c[f],H=p/Math.max(1,M),_=f/Math.max(1,M),R=h?null:b(H,p,0,0,A[0]),B=t.vCount,z=I?m[p]*C:m[p]/l*i,E=I?(s&&p===u-1?m[u]:m[p+1])*C:(s&&p===u-1?m[u]:m[p+1])/l*i,N=2*Math.PI*(.5*(g[p]+g[f])),X=I?N*F:i*.6;for(let O=0;O<=a;O++){const W=O%a,D=W/a*Math.PI*2,Y=h?b(H,p,D,W,A[O]):R,K=h?b(_,f,D,W,U[O]):R,n0=O/a*X;t.addVertex(y[O][0],y[O][1],y[O][2],A[O][0],A[O][1],A[O][2],n0,z,Y[0],Y[1],Y[2]),t.addVertex(T[O][0],T[O][1],T[O][2],U[O][0],U[O][1],U[O][2],n0,E,K[0],K[1],K[2])}for(let O=0;O<a;O++){const W=B+O*2;t.addTri(W,W+2,W+1),t.addTri(W+2,W+3,W+1)}}if(!s&&r){const p=b(0,0,0,0,c[0][0]),f=S[0],y=d[0],T=t.addVertex(e[0][0],e[0][1],e[0][2],-y[0],-y[1],-y[2],.5,.5,p[0],p[1],p[2]),A=t.vCount;for(let z=0;z<a;z++)t.addVertex(f[z][0],f[z][1],f[z][2],-y[0],-y[1],-y[2],.5,.5,p[0],p[1],p[2]);for(let z=0;z<a;z++)t.addTri(T,A+(z+1)%a,A+z);const U=b(1,M-1,0,0,c[u-1][0]),H=S[u-1],_=d[u-1],R=t.addVertex(e[u-1][0],e[u-1][1],e[u-1][2],_[0],_[1],_[2],.5,.5,U[0],U[1],U[2]),B=t.vCount;for(let z=0;z<a;z++)t.addVertex(H[z][0],H[z][1],H[z][2],_[0],_[1],_[2],.5,.5,U[0],U[1],U[2]);for(let z=0;z<a;z++)t.addTri(R,B+z,B+(z+1)%a)}}function Xe(t,e,o,a,n,s,r,i,h,x,u=1.15,v=0,b=0){const m=Math.cos(i),l=Math.sin(i),d=(I,F,C)=>{const M=F+I*b+C*v;return[e+I*m+C*l,o+M,a-I*l+C*m]},S=n*.5,c=r*.5,g=6,P=.42+h()*.36,w=new Array(g),k=new Array(g);for(let I=0;I<g;I++){const F=(I+.14+(h()-.5)*.28)/g*Math.PI*2,C=Math.cos(F),M=Math.sin(F),p=.64+h()*.54,f=p*P*(.72+h()*.44),y=s*(.42+h()*.44);w[I]=d(C*S*p,0,-M*c*p),k[I]=d(C*S*f,y,-M*c*f)}const V=d((h()-.5)*S*.32,s*(.78+h()*.36),(h()-.5)*c*.32);for(let I=0;I<g;I++){const F=(I+1)%g,C=.72+.22*(I*3%g)/g,M=[x[0]*C,x[1]*C,x[2]*C];t.addQuadPts(w[I],w[F],k[F],k[I],M,u,!1,!1);const p=Gt(k[I],V),f=Gt(k[F],V),y=Xt(Jt(p,f)),T=.88+.2*(I%2===0?1:.4),A=[x[0]*T,x[1]*T,x[2]*T],U=t.addVertex(V[0],V[1],V[2],y[0],y[1],y[2],V[0]*u,V[2]*u,A[0],A[1],A[2]),H=t.addVertex(k[I][0],k[I][1],k[I][2],y[0],y[1],y[2],k[I][0]*u,k[I][2]*u,A[0],A[1],A[2]),_=t.addVertex(k[F][0],k[F][1],k[F][2],y[0],y[1],y[2],k[F][0]*u,k[F][2]*u,A[0],A[1],A[2]);t.addTri(U,H,_)}}function Go(t,e,o,a,n,s,r,i,h,x,u=1.3,v=0,b=0){const m=Math.cos(i),l=Math.sin(i),d=(I,F,C)=>{const M=F+I*b+C*v;return[e+I*m+C*l,o+M,a-I*l+C*m]},S=5,c=new Array(S),g=new Array(S);for(let I=0;I<S;I++){const F=(I+(h()-.5)*.34)/S*Math.PI*2,C=.62+h()*.56,M=Math.cos(F)*n*C,p=-Math.sin(F)*s*C;c[I]=d(M,0,p),g[I]=d(M*.97,r,p*.97)}const P=j0(x,[.62,.58,.5],.65);for(let I=0;I<S;I++){const F=(I+1)%S;t.addQuadPts(c[I],c[F],g[F],g[I],P,u,!1,!1)}const w=Xt(Jt(Gt(g[1],g[0]),Gt(g[2],g[0]))),k=t.addVertex(g[0][0],g[0][1],g[0][2],w[0],w[1],w[2],g[0][0]*u,g[0][2]*u,x[0],x[1],x[2]);let V=t.addVertex(g[1][0],g[1][1],g[1][2],w[0],w[1],w[2],g[1][0]*u,g[1][2]*u,x[0],x[1],x[2]);for(let I=2;I<S;I++){const F=t.addVertex(g[I][0],g[I][1],g[I][2],w[0],w[1],w[2],g[I][0]*u,g[I][2]*u,x[0],x[1],x[2]);t.addTri(k,V,F),V=F}}function To(t,e,o,a,n,s,r,i,h){const x=Math.cos(r),u=Math.sin(r),v=(c,g,P)=>[e+c*x+P*u,o+g,a-c*u+P*x],b=Math.min(i,.005),m=v(-n*.5,.0015,0),l=v(n*.5,.002+b,.004),d=v(-n*.05,.0018+b*.6,s*.5),S=v(n*.05,.0012,-s*.5);t.addQuadPts(m,S,l,d,h,2.4,!1,!1),t.addQuadPts(m,d,l,S,[h[0]*.82,h[1]*.82,h[2]*.82],2.4,!1,!1)}function ro(t,e,o,a,n,s,r,i,h=null,x=!1){const u=Math.cos(r),v=Math.sin(r),b=x?n*.68:n,m=[e-s*.5*u,o+n,a+s*.5*v],l=[e,o+b,a],d=[e+s*.5*u,o+n,a-s*.5*v];if(E0(t,x?[m,l,d]:[m,d],x?(S,c)=>c===1?n*.68:n:n,12,i,!1,!0,1.4),h){const S=[e-s*.52*u,o+n,a+s*.52*v],c=[e+s*.52*u,o+n,a-s*.52*v];E0(t,[S,m],n*1.05,12,h,!1,!0,1.4),E0(t,[d,c],n*1.05,12,h,!1,!0,1.4)}}function $s(t,e,o,a,n,s,r,i,h,x,u,v){const b=[.19,.16,.13],m=nt(v);if(h){const l=x?s*.78:s;t.addCylinder(o,a,n,s*1.03,s,.009,12,b,1,!1,!0),t.addCylinder(o,a+.009,n,s,s,r*.2,12,u,1,!1,!1),e.addCylinder(o,a+r*.21,n,s*1.008,l*1.008,r*.28,12,m,2.4,!1,!1),e.addCylinder(o,a+r*.49,n,l*1.008,s*1.008,r*.28,12,ye(m,.88),2.4,!1,!1),t.addCylinder(o,a+r*.77,n,s,s,r*.16,12,u,1,!1,!1),t.addCylinder(o,a+r*.93,n,s*1.04,s*.96,.008,12,b,1,!0,!1)}else{ro(t,o,a,n,s,r,i,u,b,x);const l=Math.cos(i),d=Math.sin(i),S=r*.27,c=[o-S*l,a+s,n+S*d],g=[o,a+(x?s*.68:s),n],P=[o+S*l,a+s,n-S*d];E0(e,x?[c,g,P]:[c,P],x?(w,k)=>k===1?s*.695:s*1.012:s*1.012,12,m,!1,!1,2.4)}}function Wo(t,e,o,a,n,s=1.95,r=1,i=0){const h=t.lightmapEnabled,x=e?e.lightmapEnabled:!1;t.setLightmap(!1),e&&e.setLightmap(!1);const u=Math.hypot(r,i)||1,v=r/u,b=i/u,m=-b,l=v,d=Math.max(.65,Math.abs(s||1.95)),S=It(((Math.round(o*97)^Math.round(n*193))>>>0)+401),c=[1.36,1.22,.96],g=[1.06,1.02,.96],P=[.84,.8,.76],w=[.44,.39,.35],k=(_,R,B)=>[o+v*_+m*B,R,n+b*_+l*B],V=-.44,I=.16,F=.5*(V+I),C=.5*(I-V),p=a+.88-C,f=a-d+.15,y=.27,T=.031,A=5,U=a-.22,H=Math.min(U-.55,f+.22);for(const _ of[-1,1]){const R=_*y,B=o+v*V+m*R,z=n+b*V+l*R,E=_>0?0:2.41;e&&e.addCylinder(B,a-.004,z,.096,.084,.018,12,[.44,.4,.35],1.2,!0,!1),t.addCylinder(B,a+.006,z,.078,.07,.024,12,w,2.6,!0,!1),t.addCylinder(B,a+.028,z,.049,.039,.042,12,_>0?P:g,2.8,!0,!1);for(let D=0;D<4;D++){const Y=(D+.5)*Math.PI*.5;t.addCylinder(B+Math.cos(Y)*.057,a+.028,z+Math.sin(Y)*.057,.0075,.0075,.011,6,w,2.5,!0,!1)}const N=[],X=14;for(let D=0;D<=X;D++)N.push(k(V,e0(a+.02,p,D/X),R));const O=24;for(let D=1;D<=O;D++){const Y=Math.PI-D/O*Math.PI;N.push(k(F+Math.cos(Y)*C,p+Math.sin(Y)*C,R))}const W=20;for(let D=1;D<=W;D++)N.push(k(I,e0(p,f+.08,D/W),R));N.push(k(I*.65,f+.016,R)),N.push(k(.02,f,R)),E0(t,N,T,16,(D,Y,K,n0,a0)=>{const r0=N[Math.min(N.length-1,Y)][1],o0=a0?a0[1]:0,l0=.5+.5*Math.sin(D*17+Math.cos(K+E)*1.6+E),w0=Math.exp(-Math.pow((D-.433)/.165,2))*g0(.42+.72*o0,0,1);let Q=0;if(D>.6)for(let J=0;J<A;J++){const u0=e0(U,H,J/(A-1));Q=Math.max(Q,.55*Math.exp(-Math.pow((r0-u0)/.055,2)))}const L=g0((.1-D)/.1,0,1)*.55+g0((D-.76)/.24,0,1)*.68+Q;let Z=j0(P,g,l0);return Z=j0(Z,c,g0(w0*.9,0,.92)),Z=j0(Z,w,g0(L,0,.85)),Z},!1,!0,2.5,!0,{uScale:4,vScale:2.5}),S0(t,k(.002,f,R),k(.036,f,R),.08,.08,w,2.2)}for(let _=0;_<A;_++){const R=e0(U,H,_/(A-1)),B=_/Math.max(1,A-1),z=j0(g,w,.25+B*.6);S0(t,k(I,R,-y+.02),k(I,R,y-.02),.112,.018,z,2.4),S0(t,k(I+.05,R-.012,-y+.02),k(I+.05,R-.012,y-.02),.014,.028,w,2.4),S0(t,k(I-.05,R-.012,-y+.02),k(I-.05,R-.012,y-.02),.014,.028,w,2.4);for(const E of[-.03,0,.03]){const N=S()<.4?P:U0(c,.08,S);S0(t,k(I+E,R+.011,-y+.04),k(I+E,R+.011,y-.04),.01,.006,N,2.4)}for(const E of[-1,1]){const N=k(I,R,E*y);t.addCylinder(N[0],R-.028,N[2],T*1.3,T*1.3,.056,12,w,2.8,!0,!0),t.addCylinder(N[0],R+.026,N[2],T*1.22,T*1.12,.012,12,_<2?g:P,2.8,!0,!1)}}t.setLightmap(h),e&&e.setLightmap(x)}function Ks(t,e,o,a,n,s,r=0){const i=t.lightmapEnabled,h=e.lightmapEnabled,x=o.lightmapEnabled,u=zt(t,[.2,.1,.045]),v=zt(t,[.235,.118,.054]),b=zt(t,[.265,.135,.062]),m=[.038,.022,.017];t.setLightmap(!1),e.setLightmap(!1),o.setLightmap(!1);const{toW:l}=Bt(a,n,s,r),d=It(((Math.round(a*131)^Math.round(s*257))>>>0)+1932),S=1.75,c=2.05,g=2.55,P=2.6,w=2.92,k=[{bx:-.58,bz:-.58,sx:-.39,sz:-.4},{bx:.58,bz:-.58,sx:.39,sz:-.4},{bx:-.58,bz:.58,sx:-.39,sz:.4},{bx:.58,bz:.58,sx:.39,sz:.4}],V=(B,z)=>{if(z<=S){const E=z/S;return l(e0(k[B].bx,k[B].sx,E),z,e0(k[B].bz,k[B].sz,E))}return l(k[B].sx,z,k[B].sz)};for(let B=0;B<4;B++){S0(t,V(B,0),V(B,S+.04),.08,.08,U0(u,.09,d),.95),S0(t,V(B,S),V(B,P),.066,.066,U0(v,.09,d),.95);const z=V(B,.015);e.addBox(z[0],z[1],z[2],.11,.03,.11,m,1,r)}for(const B of[.52,1.18,S-.03])S0(t,V(0,B),V(1,B),.056,.066,U0(v,.09,d),.95),S0(t,V(0,B),V(2,B),.056,.066,U0(v,.09,d),.95),S0(t,V(1,B),V(3,B),.056,.066,U0(v,.09,d),.95),B>1.5&&S0(t,V(2,B),V(3,B),.056,.066,U0(b,.08,d),.95);for(const[B,z]of[[0,1],[0,2],[1,3]]){S0(t,V(B,.14),V(z,1.15),.038,.054,U0(u,.1,d),.95),S0(t,V(z,.14),V(B,1.15),.038,.054,U0(v,.1,d),.95);const E=ye(Mo(V(B,.645),V(z,.645)),.5);e.addBox(E[0],E[1],E[2],.056,.056,.056,m,1,r),S0(t,V(B,1.2),V(z,1.7),.036,.048,U0(v,.1,d),.95),S0(t,V(z,1.2),V(B,1.7),.036,.048,U0(u,.1,d),.95)}S0(t,l(-.27,0,.86),l(-.27,S,.43),.05,.074,v,.95),S0(t,l(.27,0,.86),l(.27,S,.43),.05,.074,v,.95);const I=6;for(let B=1;B<=I;B++){const z=B/(I+.5),E=S*z,N=e0(.86,.43,z),X=B===3?.032:(d()-.5)*.012;S0(t,l(-.3,E-X,N),l(.3,E+X,N),.098,.03,U0(b,.1,d),.95)}S0(t,l(-.37,1.34,.62),l(.37,1.34,.62),.145,.03,b,.95),S0(t,V(2,1.08),l(-.34,1.33,.6),.044,.044,u,.95),S0(t,V(3,1.08),l(.34,1.33,.6),.044,.044,u,.95);for(let B=0;B<7;B++){const z=e0(-.38,.38,B/6);S0(t,l(-.42,S+.016,z),l(.42,S+.016,z),.096,.026,U0(B%2===0?b:v,.1,d),.95)}S0(t,l(-.33,S,-.36),l(-.33,2.38,-.49),.048,.054,u,.95),S0(t,l(.33,S,-.36),l(.33,2.38,-.49),.048,.054,u,.95);for(let B=0;B<5;B++){const z=B/4;S0(t,l(-.38,e0(1.88,2.34,z),e0(-.38,-.48,z)),l(.38,e0(1.88,2.34,z),e0(-.38,-.48,z)),.024,.07,U0(b,.1,d),.95)}for(const B of[-1,1])S0(t,l(B*.41,c,-.42),l(B*.41,c,.44),.1,.03,b,.95),S0(t,l(B*.39,S,.05),l(B*.39,c-.01,.05),.044,.044,v,.95);E0(e,Array.from({length:10},(B,z)=>{const E=z/10*Math.PI*2;return l(.49+Math.cos(E)*.055,c-.01,.32+Math.sin(E)*.055)}),.006,5,m,!0,!1),S0(t,l(-.42,g,-.43),l(.42,g,-.43),.058,.066,v,.95),S0(t,l(-.42,g,.43),l(.42,g,.43),.058,.066,v,.95),S0(t,l(-.41,P,-.52),l(-.41,P,.52),.058,.066,v,.95),S0(t,l(.41,P,-.52),l(.41,P,.52),.058,.066,v,.95);for(const B of[-1,1])for(const z of[-1,1])S0(t,l(B*.39,2.34,z*.4),l(B*.22,g,z*.4),.036,.036,v,.95),S0(t,l(B*.39,2.34,z*.4),l(B*.39,P,z*.22),.036,.036,v,.95);S0(t,l(0,w,-.58),l(0,w,.58),.056,.066,u,.95);for(const B of[-.52,-.17,.17,.52])S0(t,l(-.56,P-.05,B),l(0,w,B),.044,.052,v,.95),S0(t,l(.56,P-.05,B),l(0,w,B),.044,.052,v,.95);const F=6;for(const B of[-1,1])for(let z=0;z<F;z++){const E=z/(F-1),N=B*e0(.045,.57,E),X=e0(w+.025,P-.04,E),O=B*Math.atan2(w-(P-.04),.56),W=[-Math.sin(O),Math.cos(O),0],D=[W[0]*Math.cos(r),W[1],-W[0]*Math.sin(r)],Y=B===1&&z===4?.04:0;S0(t,l(N+Y*.4,X,-.58),l(N-Y*.4,X-Y*.3,.58),.116,.02,U0(z%2===0?b:v,.12,d),.95,D)}const C=-.52,M=1.24,p=.04,f=.3,y=.068;E0(e,[l(-.45,M+f+.05,p),l(-.53,M+f+.05,p),l(-.56,M+f-.01,p),l(-.51,M+f-.04,p)],.01,6,m,!1,!0);const T=nt([.34,.052,.022]),A=nt([.34,.3,.24]),U=nt([.2,.16,.1]),H=16,_=[];for(let B=0;B<H;B++){const z=B/H*Math.PI*2;_.push(l(C-Math.sin(z)*.028,M+Math.sin(z)*f,p+Math.cos(z)*f))}E0(o,_,y,12,(B,z)=>{const E=Math.floor((z+1)%H/4)%2;return U0(E===0?T:A,.08,d)},!0,!1,2.6);const R=[];for(let B=0;B<H;B++){const z=B/H*Math.PI*2,E=1+.14*Math.abs(Math.sin(z*2)),N=(f+y*.92)*E;R.push(l(C-Math.sin(z)*.028-.012,M+Math.sin(z)*N,p+Math.cos(z)*N))}E0(o,R,.011,6,U,!0,!1,3),t.setLightmap(i),e.setLightmap(h),o.setLightmap(x)}function Js(t,e,o,a,n,s=0){const r=e.lightmapEnabled;e.setLightmap(!1);const{toW:i}=Bt(o,a,n,s),h=[.88,.84,.76],x=[.78,.74,.66],u=[.64,.6,.54],v=[.036,.024,.018],b=[.085,.042,.022],m=(f,y,T,A,U,H=1.35,_=!0)=>{const R=Gt(y,f),B=Gt(A,f),z=Xt(Jt(R,B)),E=Math.abs(z[0]),N=Math.abs(z[1]),X=Math.abs(z[2]),O=l0=>E>=N&&E>=X?[l0[2]*H,l0[1]*H]:N>=E&&N>=X?[l0[0]*H,l0[2]*H]:[l0[0]*H,l0[1]*H],W=O(f),D=O(y),Y=O(T),K=O(A),n0=t.addVertex(f[0],f[1],f[2],z[0],z[1],z[2],W[0],W[1],U[0],U[1],U[2]),a0=t.addVertex(y[0],y[1],y[2],z[0],z[1],z[2],D[0],D[1],U[0],U[1],U[2]),r0=t.addVertex(T[0],T[1],T[2],z[0],z[1],z[2],Y[0],Y[1],U[0],U[1],U[2]),o0=t.addVertex(A[0],A[1],A[2],z[0],z[1],z[2],K[0],K[1],U[0],U[1],U[2]);if(t.addTri(n0,a0,r0),t.addTri(n0,r0,o0),_&&t.lightmapEnabled){const l0=.5*(Math.hypot(R[0],R[1],R[2])+Math.hypot(T[0]-A[0],T[1]-A[1],T[2]-A[2])),p0=.5*(Math.hypot(B[0],B[1],B[2])+Math.hypot(T[0]-y[0],T[1]-y[1],T[2]-y[2]));l0*p0>=.045&&l0>=.06&&p0>=.06&&t.charts.push({startV:n0,count:4,w:l0,h:p0,lu:[0,1,1,0],lv:[0,0,1,1]})}},l=2.94,d=1.35;t.addBox(...i(0,.095,-.75),1.82,.21,4,x,d,s),t.addBox(...i(0,.26,-.05),1.52,.14,2.15,h,d,s);const S=8,c=f=>{const y=e0(.32,2.68,f),T=e0(.66,.52,Math.sin(f*Math.PI*.65))+Math.pow(f,2.1)*.34,A=e0(-.62,-.48,f),U=e0(.54,1.66,Math.pow(f,1.32));return{y,halfW:T,zBack:A,zFront:U}};for(let f=0;f<S;f++){const y=c(f/S),T=c((f+1)/S),A=f%2===0?h:x,U=i(-y.halfW,y.y,y.zBack),H=i(y.halfW,y.y,y.zBack),_=i(-y.halfW*.88,y.y,y.zFront),R=i(y.halfW*.88,y.y,y.zFront),B=i(-T.halfW,T.y,T.zBack),z=i(T.halfW,T.y,T.zBack),E=i(-T.halfW*.88,T.y,T.zFront),N=i(T.halfW*.88,T.y,T.zFront);m(_,R,N,E,h,d),m(H,U,B,z,x,d),m(U,_,E,B,A,d),m(R,H,z,N,A,d)}const g=t.lightmapEnabled;t.setLightmap(!1);for(const f of[-1,1])for(const y of[-.2,.18])S0(t,i(f*.62,.34,y),i(f*.72,2.58,y+.36),.095,.11,h,d);t.setLightmap(g);const P=9,w=-.96,k=3.35,V=f=>{const y=e0(w,k,f),T=f>.88?e0(1,.68,(f-.88)/.12):1,A=e0(.86,.74,f)*T,U=Math.exp(-Math.pow((y-.65)/1.25,2))*.32,H=l-(.22+U);return{lz:y,halfW:A,botY:H}};for(let f=0;f<P;f++){const y=V(f/P),T=V((f+1)/P),A=i(-y.halfW,l,y.lz),U=i(y.halfW,l,y.lz),H=i(-T.halfW,l,T.lz),_=i(T.halfW,l,T.lz),R=i(-y.halfW*.94,y.botY,y.lz),B=i(y.halfW*.94,y.botY,y.lz),z=i(-T.halfW*.94,T.botY,T.lz),E=i(T.halfW*.94,T.botY,T.lz);m(U,A,H,_,h,d),m(R,B,E,z,u,d),m(R,z,H,A,h,d),m(E,B,U,_,h,d),f===0&&m(B,R,A,U,x,d),f===P-1&&m(z,E,_,H,h,d)}t.setLightmap(!1);for(const f of[-1,1])S0(t,i(f*.79,l+.065,-.92),i(f*.71,l+.065,2.25),.13,.13,h,d);for(let f=0;f<8;f++){const y=e0(1.75,3.2,f/7);t.addBox(...i(0,l+.014,y),.86,.026,.15,[.46,.39,.3],1.5,s)}const I=11,F=-2.74,C=-.96;S0(t,i(0,.18,F+.12),i(0,l-.24,C),1.02,.34,x,d);for(let f=0;f<I;f++){const y=f/I,T=(f+1)/I,A=e0(.2,l,y),U=e0(.2,l,T),H=e0(F,C,y),_=e0(F,C,T),R=U-A,B=_-H;t.addBox(...i(0,A+R*.5,(H+_)*.5),1.14,R,B,x,d,s),t.addBox(...i(0,U-.018,(H+_)*.5-.018),1.18,.036,B+.036,h,d,s)}t.setLightmap(g);const M=.92,p=.022;for(const f of[-1,1]){const y=f*.55,T=f*.77,A=[i(y,.52,F-.08),i(y,.92,F-.06),i(y,1.12,F+.04),i(y,l+M,C),i(T,l+M,-.58),i(T,l+M,1.75),i(T,l+M*.92,1.94),i(T,l+M*.68,2.06),i(T,l+M*.36,2.1),i(T,l+.08,2.1)];E0(e,A,p,8,(H,_)=>_%3===1?b:v,!1,!0);const U=[i(y,.64,F),i(y,l+M*.5,C),i(T,l+M*.5,-.58),i(T,l+M*.5,2.08)];E0(e,U,p*.82,7,v,!1,!0);for(const H of[.04,.36,.68,.98]){const _=e0(.2,l,H),R=e0(F,C,H),B=i(y,_,R),z=i(y,_+M,R);e.addTube(B,z,p*.88,7,v),e.addCylinder(B[0],B[1],B[2],.044,.038,.022,8,b,1,!0,!1)}for(const H of[-.58,.2,.98,1.75]){const _=i(T,l+.08,H),R=i(T,l+M,H);e.addTube(_,R,p*.88,7,v),e.addCylinder(_[0],_[1],_[2],.046,.04,.024,8,b,1,!0,!1)}}e.setLightmap(r)}function ta(t,e,o,a,n,s,r,i=0){const h=t.lightmapEnabled,x=e.lightmapEnabled,u=o.lightmapEnabled,v=a.lightmapEnabled,b=zt(a,[.165,.105,.055]),m=zt(a,[.115,.072,.038]);t.setLightmap(!1),e.setLightmap(!1),o.setLightmap(!1),a.setLightmap(!1);const{toW:l}=Bt(n,s,r,i),d=It(((Math.round(n*73)^Math.round(r*179))>>>0)+5050),S=Bt(...l(-.36,-.01,-.06),i+.44),c=S.toW,g=[.4,.11,.05],P=[.16,.05,.02],w=[.1,.032,.016],k=[.32,.24,.18],V=nt([.014,.014,.016]),I=nt([.075,.034,.016]),F=[.3,.22,.1],C=28,M=26,p=.76,f=(G,j)=>{const q=(G-.5)*p,c0=Math.pow(Math.max(0,Math.sin(G*Math.PI)),.3),d0=1+.042*(Math.exp(-Math.pow((G-.09)/.018,2))+Math.exp(-Math.pow((G-.91)/.018,2))),P0=1-.068*(Math.exp(-Math.pow((G-.22)/.038,2))+Math.exp(-Math.pow((G-.78)/.038,2))),D0=1+.062*(yt(G*3.8+j*.65+.24)-.5)+.038*Math.cos(G*13.5-j*3-.8),V0=Math.cos(j),C0=Math.sin(j),y0=C0>.1?.036*Math.pow(C0,1.4)*Math.sin(G*Math.PI):0,I0=c0*d0*P0*D0,F0=.192*I0,Pt=.152*I0,G0=.132+C0*Pt-y0-.018*Math.sin(G*Math.PI),Ct=G0<.016?Math.max(0,G0)*.22:G0,Ut=V0*F0*(C0<0?1.18:.95)+Math.sin(G*Math.PI)*.032;return c(q,Ct,Ut)},y=[];for(let G=0;G<=C;G++){const j=G/C,q=[];for(let c0=0;c0<=M;c0++){const d0=c0%M/M*Math.PI*2;q.push(f(j,d0))}y.push(q)}Lt(t,y,(G,j)=>{const q=G*Math.PI*2,c0=Math.sin(q),d0=yt(j*3.8+q*.65+.24),P0=Math.abs(j-.09)<.02||Math.abs(j-.91)<.02,D0=Math.abs(q-(Math.PI*.5+.14))<.09&&j>.14&&j<.86;if(P0||D0)return w;const V0=g0((-c0+.05)*.95,0,.92),C0=Math.pow(.5+.5*Math.sin(j*7.1+1.3)*Math.cos(q*2-.5),2.6)*Math.max(0,c0);let y0=j0(P,g,g0(.28+.72*d0*Math.max(.18,.55+.45*c0),0,1));return y0=j0(y0,k,C0*.42),y0=j0(y0,P,V0),y0},5.6,!0,{closedU:!0,uvScaleV:4.8});const T=7,A=10,U=[];for(let G=0;G<=T;G++){const j=G/T,q=[];for(let c0=0;c0<=A;c0++){const d0=c0/A,P0=e0(.3,.7,d0),D0=e0(-.18,.52,j),V0=f(P0,D0),C0=Math.sin(d0*Math.PI)*Math.sin(j*Math.PI),y0=S.vecW(0,Math.sin(D0)*.4,Math.cos(D0)),I0=.004+Math.pow(C0,.65)*.032;q.push([V0[0]+y0[0]*I0,V0[1]+y0[1]*I0,V0[2]+y0[2]*I0])}U.push(q)}Lt(t,U,(G,j)=>j>.84?w:j0(P,g,.35+.55*Math.sin(G*Math.PI)*j),3.4,!1);for(const G of[.09,.91]){const j=[];for(let q=0;q<M;q++)j.push(f(G,q/M*Math.PI*2));E0(t,j,.0055,5,w,!0,!1,4)}for(const G of[.22,.78]){const j=[];for(let q=0;q<M;q++){const c0=q/M*Math.PI*2,d0=f(G,c0);j.push([d0[0],d0[1]+Math.max(0,Math.sin(c0))*.004,d0[2]])}E0(t,j,.0125,6,V,!0,!1,3.6)}const H=[],_=[],R=[];for(let G=0;G<=12;G++){const j=e0(.14,.86,G/12),q=f(j,Math.PI*.5+.14),c0=f(j,Math.PI*.5+.08),d0=f(j,Math.PI*.5+.2);H.push([q[0],q[1]+.005,q[2]]),_.push([c0[0],c0[1]+.004,c0[2]]),R.push([d0[0],d0[1]+.004,d0[2]])}E0(t,_,.005,5,w,!1,!0,4),E0(t,R,.005,5,w,!1,!0,4),E0(e,H.slice(1,11),.0055,5,F,!1,!0),e.addBox(H[4][0],H[4][1]+.006,H[4][2],.022,.01,.014,F,1,i+.44);const B=[],z=[];for(let G=0;G<=8;G++){const j=G/8,q=e0(-.15,.15,j),c0=Math.sin(j*Math.PI);B.push(c(q,.242+c0*.092,.052+c0*.036)),z.push(c(q,.215+c0*.03,-.095-c0*.118))}E0(t,B,(G,j)=>j>=3&&j<=5?.017:.012,6,(G,j)=>j>=3&&j<=4?I:V,!1,!0,3.4),E0(t,z,.012,6,V,!1,!0,3.4);for(const G of[-.36,.36]){const j=c(G,.125,.02);e.addCylinder(j[0],j[1],j[2],.018,.018,.008,8,F,1,!0,!0)}const E=[c(-.36,.125,.02),c(-.46,.012,.14),c(-.58,.01,.28),c(-.48,.01,.45),c(-.2,.01,.52),c(.1,.01,.4),c(.28,.012,.25),c(.36,.125,.02)];E0(t,E,.014,6,V,!1,!0,3.6);const N=[l(-.92,.004,.18),l(-1.14,.004,.06),l(-1.26,.004,.22),l(-1.08,.004,.4),l(-.88,.004,.3)];E0(t,N,.0125,6,V,!0,!1,3.6);const X=[.32,.25,.09],O=[.15,.12,.06],W=[.035,.035,.035],D=[l(.14,.036,-.52),l(.28,.036,-.26),l(.19,.036,0),l(.31,.036,.26),l(.47,.036,.46),l(.36,.038,.68),l(.18,.036,.84)],Y=32,K=[];for(let G=0;G<=Y;G++){const j=G/Y*(D.length-1),q=Math.min(D.length-2,Math.floor(j)),c0=j-q,d0=D[Math.max(0,q-1)],P0=D[q],D0=D[q+1],V0=D[Math.min(D.length-1,q+2)],C0=c0*c0,y0=C0*c0,I0=F0=>.5*(2*P0[F0]+(-d0[F0]+D0[F0])*c0+(2*d0[F0]-5*P0[F0]+4*D0[F0]-V0[F0])*C0+(-d0[F0]+3*P0[F0]-3*D0[F0]+V0[F0])*y0);K.push([I0(0),I0(1),I0(2)])}E0(t,K,(G,j)=>j%2===0?.042:.036,10,(G,j,q,c0,d0)=>{if(!(Math.floor(j/2)%2===0))return W;const D0=g0(.45-.45*(d0?d0[1]:0)+.35*Math.sin(G*19+q*2),0,.88);return j0(X,O,D0)},!1,!0,4.2,!1);for(const[G,j]of[[K[0],K[1]],[K[K.length-1],K[K.length-2]]]){const q=Xt(Gt(G,j)),c0=Mo(G,ye(q,.044));E0(e,[G,c0],.045,10,[.11,.095,.08],!1,!0),E0(e,[c0,Mo(c0,ye(q,.008))],.032,10,[.008,.008,.01],!1,!0)}const n0=nt([.105,.048,.022]),a0=nt([.14,.068,.032]),r0=nt([.042,.019,.01]),l0=Bt(...l(.76,-.006,.32),i-.36).toW;E0(t,[l0(-.2,.064,0),l0(-.08,.072,.01),l0(.08,.07,-.01),l0(.2,.062,0)],(G,j)=>j===1||j===2?.084:.068,12,n0,!1,!0,3.2);const p0=[];for(let G=0;G<=6;G++){const j=G/6,q=[];for(let c0=0;c0<=8;c0++){const d0=(c0/8-.5)*.36,P0=.138*Math.cos(j*1.25)+.016,D0=-.05+Math.sin(j*1.35)*.12;q.push(l0(d0,Math.max(.008,P0),D0))}p0.push(q)}ne(t,p0,G=>j0(n0,a0,Math.sin(G*Math.PI)*.55),.008,.8,3.2);for(const G of[-.11,.11]){S0(t,l0(G,.118,.03),l0(G,.014,.105),.024,.007,r0,2.8);const j=l0(G,.056,.08);e.addBox(j[0],j[1],j[2],.032,.026,.012,F,1,i-.36)}E0(t,[l0(-.07,.146,-.01),l0(0,.18,-.01),l0(.07,.146,-.01)],.01,6,r0,!1,!0,3);const w0=[[.45,.16,.72,.8,.105,b],[-1.02,.44,-.48,.82,.092,m],[-.82,-.56,-.18,-.42,.078,b],[-1.68,.08,-1.12,.44,.096,b],[1.06,-.42,1.54,-.1,.088,m],[-2.05,.58,-1.38,.92,.082,m],[-.24,.86,.36,1.24,.074,b]];for(const[G,j,q,c0,d0,P0]of w0)S0(a,l(G,.006,j),l(q,.006,c0),d0,.022,P0,1.05);const Q=[{lx:-.58,lz:.26,rx:.62,rz:.48,h:.026,col:[.28,.25,.21]},{lx:.14,lz:.42,rx:.54,rz:.42,h:.024,col:[.24,.22,.18]},{lx:.68,lz:-.14,rx:.6,rz:.46,h:.026,col:[.3,.27,.22]},{lx:-1.35,lz:-.18,rx:.74,rz:.56,h:.028,col:[.26,.23,.19]},{lx:-1.95,lz:.62,rx:.78,rz:.58,h:.026,col:[.25,.22,.18]}];for(let G=0;G<Q.length;G++){const j=Q[G],q=l(j.lx,-.006,j.lz);q[2]<13.18||fs(o,q[0],q[1],q[2],j.rx,j.rz,j.h,710+G*29,j.col,1.2)}const L=(G,j,q,c0)=>{for(let d0=0;d0<14;d0++){const P0=e0(G,j,d()),D0=e0(q,c0,d());if(Math.hypot(P0+.36,D0+.06)<.35)continue;const V0=l(P0,0,D0);if(!(V0[2]<13.16)&&!(Math.hypot(V0[0]-3.95,V0[2]-16.35)<.75))return V0}return l(-.95-d()*1.1,0,.3+d()*1.1)};for(let G=0;G<18;G++){const j=L(-2.4,1.9,-1.2,1.8),q=d()*Math.PI*2,c0=.11+d()*.22,d0=[j[0]-Math.cos(q)*c0,s+.003,j[2]-Math.sin(q)*c0],P0=[j[0]+Math.cos(q)*c0,s+.004,j[2]+Math.sin(q)*c0];d0[2]<13.14||P0[2]<13.14||S0(a,d0,P0,.026+d()*.028,.014,U0(G%2===0?b:m,.16,d),1.15)}for(let G=0;G<22;G++){const j=L(-2.3,1.8,-1.1,1.75),q=d()*Math.PI*2,c0=.1+d()*.13,d0=.12+d()*.15,P0=Bt(j[0],s,j[2],q),D0=nt(U0(G%3===0?[.24,.21,.16]:G%2===0?[.3,.27,.21]:[.18,.15,.11],.14,d)),V0=[];for(let C0=0;C0<=3;C0++){const y0=[];for(let I0=0;I0<=4;I0++){const F0=I0/4,Pt=C0/3,G0=.005*Math.pow(F0,2.2)*Math.sin(Pt*Math.PI);y0.push(P0.toW((F0-.5)*c0,.001+G0,(Pt-.5)*d0))}V0.push(y0)}ne(t,V0,(C0,y0)=>j0(D0,ye(D0,.65),yt(C0*2.5+y0*2)*.5),.002,.85,3.2)}const Z=nt([.068,.034,.015]),J=nt([.14,.076,.025]);for(let G=0;G<195;G++){const j=G<130?L(-2.3,1.9,-1.15,1.8):L(-3.4,2.4,-1.2,2.2);To(t,j[0],s-5e-4,j[2],.042+d()*.048,.024+d()*.028,d()*Math.PI*2,.003,U0(j0(Z,J,d()),.18,d))}const u0=[.22,.58,.64],s0=[.15,.42,.47],x0=[.68,.65,.58],m0=[.58,.54,.48],B0=[.38,.35,.31],N0=[.15,.14,.13];for(let G=0;G<780;G++){const j=G<520?L(-2.35,1.95,-1.2,1.8):L(-3.6,2.5,-1.25,2.3),q=d()*Math.PI*2;if(G%5===0){const c0=.018+Math.pow(d(),1.3)*.046,d0=.016+Math.pow(d(),1.3)*.044,P0=G%15===0?x0:G%10===0?u0:s0;Go(o,j[0],s-.006,j[2],c0,d0,.012,q,d,U0(P0,.18,d),1.4)}else{const d0=G%9===1?.048+d()*.068:.015+Math.pow(d(),1.55)*.044,P0=G%4===0?m0:G%2===0?N0:B0;Xe(o,j[0],s-.006,j[2],d0*(.8+d()*.68),.007+d0*(.34+d()*.46),d0*(.8+d()*.65),q,d,U0(P0,.22,d),1.35)}}t.setLightmap(h),e.setLightmap(x),o.setLightmap(u),a.setLightmap(v)}function ea(t,e,o,a,n,s,r=1.05){const i=t.lightmapEnabled;t.setLightmap(!1);const h=a-e,x=n-o,u=Math.hypot(h,x);if(u<.05){t.setLightmap(i);return}const v=h/u,b=x/u,m=-b,l=v,d=It(((Math.round((e+a)*61)^Math.round((o+n)*113))>>>0)+1934),S=[.02,.018,.018],c=[.042,.024,.016],g=(F,C,M=0)=>[e+v*F+m*M,s+C,o+b*F+l*M];S0(t,g(0,r),g(u,r),.072,.038,c),S0(t,g(0,r-.036),g(u,r-.036),.05,.032,S);const P=r-.165,w=.095,k=.04;S0(t,g(0,P),g(u,P),.044,.034,S),S0(t,g(0,w),g(u,w),.048,.036,S),S0(t,g(0,k),g(u,k),.038,.03,c);const V=Math.max(1,Math.round(u/1.68)),I=u/V;for(let F=0;F<=V;F++){const C=F*I,M=F%2===0?S:c,p=g(C,0);S0(t,g(C,0),g(C,r+.022),.062,.062,M),t.addCylinder(p[0],s,p[2],.06,.05,.058,8,c,1,!0,!1),t.addCylinder(p[0],s+r+.016,p[2],.046,.024,.042,8,c,1,!0,!1)}for(let F=0;F<V;F++){const C=F*I+.035,p=(F+1)*I-.035-C;if(p<.22)continue;const f=Math.max(2,Math.round(p/.42)),y=p/f;for(let U=1;U<f;U++){const H=C+U*y,_=U%2===0,R=_?.036:.032;S0(t,g(H,k),g(H,r-.032),R,R,_?c:S)}const T=Math.max(1,Math.round(p/.84)),A=p/T;for(let U=0;U<T;U++){const H=C+U*A,_=H+A,R=(H+_)*.5,B=(w+P)*.5,z=P-w,E=d()<.38?c:S;S0(t,g(H+.018,w+.012),g(_-.018,P-.012),.034,.032,E),S0(t,g(H+.018,P-.012),g(_-.018,w+.012),.034,.032,E);const N=Math.min(.185,A*.24),X=Math.min(.205,z*.28),O=g(R,B+X),W=g(R+N,B),D=g(R,B-X),Y=g(R-N,B);S0(t,O,W,.032,.032,c),S0(t,W,D,.032,.032,c),S0(t,D,Y,.032,.032,c),S0(t,Y,O,.032,.032,c);const K=[];for(let l0=0;l0<10;l0++){const p0=l0/10*Math.PI*2;K.push(g(R+Math.cos(p0)*N*.64,B+Math.sin(p0)*X*.64))}E0(t,K,.017,6,S,!0,!1);const n0=Math.min(.145,A*.175),a0=Math.min(.155,z*.21);for(const l0 of[-1,1])for(const p0 of[-1,1]){const w0=R+l0*(A*.26),Q=B+p0*(z*.24),L=[];for(let Z=0;Z<=8;Z++){const J=Z/8,u0=e0(-.35,Math.PI*1.58,J),s0=e0(1,.36,Math.pow(J,1.25)),x0=l0*Math.cos(u0)*n0*s0,m0=p0*Math.sin(u0)*a0*s0;L.push(g(w0+x0,Q+m0))}E0(t,L,.016,6,l0+p0===0?c:S,!1,!0)}const r0=(P+r-.036)*.5,o0=Math.min(.05,(r-.036-P)*.42);for(const l0 of[.18,.5,.82]){const p0=e0(H,_,l0),w0=[];for(let Q=0;Q<8;Q++){const L=Q/8*Math.PI*2;w0.push(g(p0+Math.cos(L)*o0,r0+Math.sin(L)*o0))}E0(t,w0,.0145,5,S,!0,!1)}}}t.setLightmap(i)}function $o(t,e,o,a,n=1.25,s=.82,r=.68,i=0){const h=t.lightmapEnabled;t.setLightmap(!1);const{toW:x}=Bt(e,o,a,i),u=Math.min(n,1.34),v=[.15,.09,.05],b=[.096,.058,.032],m=[.045,.028,.016],l=12,d=5,S=16,c=l+d+S,g=42,P=.048,w=.032,k=(l+d*.5)/c,V=F=>{const C=.085*Math.sin(F*Math.PI),M=-.21*Math.exp(-Math.pow((F-.24)/.045,2)),p=-.25*Math.exp(-Math.pow((F-.63)/.05,2)),f=F>.8?-.18*Math.pow((F-.8)/.2,1.2):0,y=.052*(yt(F*7.5+.3)-.5)+.03*(yt(F*16+.7)-.5);return C+M+p+f+y},I=[];for(let F=0;F<=c;F++){const C=[];for(let M=0;M<=g;M++){const p=M/g,f=1-.09*Math.pow(Math.abs(p*2-1),2.2),y=(p-.5)*u,T=(yt(p*6.5+.16)-.5)*.104+(yt(p*14+.62)-.5)*.038+Math.cos(p*Math.PI*3-.4)*.022,A=V(p);let U,H,_;if(F<l){const B=1-F/l,z=Math.max(.18,r+A*.82),E=.012*Math.sin(B*11+p*8)*B;U=w*(1-Math.min(1,B*5))-B*z,_=.16+.92*B,H=-P-.012*B+T*_+E}else if(F<=l+d){const B=(F-l)/d;H=e0(-P,P,B);const z=1-.22*Math.pow(Math.abs(B*2-1),3),E=.009*yt(p*6.5+.16);U=w*z+E,_=.15}else{const B=(F-l-d)/S,z=Math.max(.2,s+A),E=.03*Math.sin((p-B*.38)*Math.PI*4.5)*B+.014*(yt(p*9+B*4.5)-.5)*B;U=w*(1-Math.min(1,B*5))-B*z,_=.18+.98*B,H=P+.012*B+T*_+E}const R=y*(1-.048*_)*f;C.push(x(R,U,H))}I.push(C)}ne(t,I,(F,C)=>{const M=g0(yt(F*6.5+.16)*.74+yt(F*14+.62)*.26,0,1),p=.5+.5*Math.sin(F*13+C*9)*Math.cos(F*7-C*6);let f=M>.5?j0(b,v,(M-.5)*2):j0(m,b,M*2);(p>.58||C>.82||C<.16)&&(f=j0(f,m,.45));const y=Math.abs(C-k),T=y<.14?e0(.72,1,y/.14):1;return[f[0]*T,f[1]*T,f[2]*T]},.011,.85,3.6,3.6);for(const[F,C,M]of[[.2,.22,.035],[.59,.26,-.028],[.83,.2,.03]]){const p=(F-.5)*u*.94,f=Math.max(.2,s+V(F))-.03,y=[];for(let T=0;T<=4;T++){const A=T/4,U=e0(.036,.009,A),H=Math.sin(A*2.6)*M,_=-f-A*C;y.push([x(p-U,_,P+.02+H),x(p+U,_,P+.02-H*.6)])}ne(t,y,(T,A)=>j0(b,m,A*.72),.005,.85,3.6)}t.setLightmap(h)}function Lo(t,e,o,a,n,s=.82,r=2.02,i=0,h=0){const x=t.lightmapEnabled,u=e.lightmapEnabled,v=zt(t,[.215,.132,.07]),b=zt(t,[.23,.142,.075]),m=zt(t,[.105,.064,.033]),l=zt(t,[.205,.126,.066]),d=zt(t,[.235,.146,.077]),S=zt(t,[.248,.154,.082]),c=zt(t,[.225,.14,.074]);t.setLightmap(!1),e.setLightmap(!1);const g=Bt(o,a,n,i),P=Math.cos(h),w=Math.sin(h),k=(L,Z,J)=>{const u0=Z*P-J*w,s0=Z*w+J*P;return g.toW(L,u0,s0)},V=(L,Z,J)=>{const u0=Z*P-J*w,s0=Z*w+J*P;return g.vecW(L,u0,s0)},I=(L,Z,J,u0,s0,x0,m0,B0,N0=1.05)=>{const G=s0*.5,j=x0*.5,q=m0*.5,c0=[[[-G,-j,q],[G,-j,q],[G,j,q],[-G,j,q]],[[G,-j,-q],[-G,-j,-q],[-G,j,-q],[G,j,-q]],[[G,-j,q],[G,-j,-q],[G,j,-q],[G,j,q]],[[-G,-j,-q],[-G,-j,q],[-G,j,q],[-G,j,-q]],[[-G,j,q],[G,j,q],[G,j,-q],[-G,j,-q]],[[-G,-j,-q],[G,-j,-q],[G,-j,q],[-G,-j,q]]];for(const d0 of c0)L.addQuadPts(k(Z+d0[0][0],J+d0[0][1],u0+d0[0][2]),k(Z+d0[1][0],J+d0[1][1],u0+d0[1][2]),k(Z+d0[2][0],J+d0[2][1],u0+d0[2][2]),k(Z+d0[3][0],J+d0[3][1],u0+d0[3][2]),B0,N0,!1,!1)},F=It(((Math.round(o*149)^Math.round(n*263))>>>0)+1936),C=[.028,.02,.017],M=[.16,.1,.045],p=.088,f=.046,y=Math.abs(h)>.01?0:-.02,T=r-y,A=(r+y)*.5,U=.96,H=.11,_=.06,R=.14,B=.1,z=Math.max(.18,s-p*2),E=s*.5,N=V(0,1,0);I(t,p*.5,A,0,p+.004,T,f,U0(v,.06,F),1.05),I(t,s-p*.5,A,0,p+.004,T,f,U0(v,.06,F),1.05),S0(t,k(p-.015,_,0),k(s-p+.015,_,0),f*.96,R,b,1.05,N),S0(t,k(p-.015,U,0),k(s-p+.015,U,0),f*.96,H,b,1.05,N),S0(t,k(p-.015,r-B*.5,0),k(s-p+.015,r-B*.5,0),f*.96,B,b,1.05,N);const X=.11,O=U-H*.5+.01,W=Math.max(.1,O-X),D=(X+O)*.5;I(t,E,D,0,z+.03,W+.03,.028,m,1.05);const Y=7,K=z/Y;for(let L=0;L<Y;L++){const Z=p+(L+.5)*K;I(t,Z,D,0,K-.005,W+.006,.041,U0(L%2===0?l:d,.1,F),1.05+L%3*.08)}for(const L of[-1,1])S0(t,k(p+.01,X+.015,L*.024),k(s-p-.01,O-.015,L*.024),.016,.074,U0(b,.07,F),1.05);const n0=U+H*.5+.022,a0=r-B-.018,r0=18,o0=.63,l0=V(0,Math.cos(o0),-Math.sin(o0)),p0=F()<.5?4+Math.floor(F()*10):-1;for(let L=0;L<r0;L++){const Z=e0(n0,a0,L/(r0-1)),J=L===p0?-.016:(F()-.5)*.002,u0=U0(L%2===0?S:c,.09,F);S0(t,k(p-.008,Z,0),k(s-p+.008,Z+J,0),.065,.012,u0,1.05,l0)}for(const L of[.28,r-.28]){E0(e,[k(0,L-.055,0),k(0,L+.055,0)],.012,7,C,!1,!0);for(const Z of[-1,1])I(e,.065,L,Z*(f*.5+.003),.12,.038,.006,C,1)}const w0=s-p*.52,Q=U+.01;S0(e,k(w0,Q,-.055),k(w0,Q,.055),.012,.012,C);for(const L of[-1,1])I(e,w0,Q-.015,L*(f*.5+.004),.038,.125,.007,C,1),E0(e,[k(w0,Q,L*.035),k(w0,Q,L*.062),k(w0-.052,Q-.012,L*.064),k(w0-.105,Q-.028,L*.058)],.009,6,M,!1,!0);I(e,E,r-B*.5,f*.5+.004,.085,.048,.006,[.22,.21,.18],1),t.setLightmap(x),e.setLightmap(u)}function oa(t,e,o,a,n,s,r,i,h,x=3030){const u=a||o||e,v=[t,e,o,u].filter(Boolean),b=v.map(A=>A.lightmapEnabled),m=zt(t,[.195,.12,.064]),l=zt(t,[.135,.084,.044]);for(const A of v)A.setLightmap(!1);const d=Math.min(n,s),S=Math.max(n,s),c=d+.14,g=S-.14,P=Math.min(r,i)+.25,w=Math.max(r,i)-.25,k=It(x>>>0||3030),V=(A,U,H=1)=>{const B=[],z=[];for(let O=0;O<=26;O++){const W=O/26,D=[],Y=[];for(let K=0;K<=30;K++){const n0=K/30,a0=Math.sin(n0*Math.PI)*Math.sin(W*Math.PI),r0=Math.pow(Math.max(0,a0),.58)*.255,o0=n0*3.4+W*2.1+.15*Math.sin(W*5.2),l0=n0*4.2-W*2.9+.28+.12*Math.cos(n0*4.6),p0=Math.pow(yt(o0),1.35)*.072*Math.pow(a0,.45),w0=Math.pow(yt(l0),1.4)*.048*Math.pow(a0,.45),Q=(yt(n0*8.2+W*6.4)-.5)*.018*a0,L=-.068*Math.exp(-Math.pow((n0-.58)/.16,2)-Math.pow((W-.42)/.15,2)),Z=.056*Math.exp(-Math.pow((n0-.34)/.18,2)-Math.pow((W-.36)/.19,2)),J=(r0+p0+w0+Q+L+Z)*H,u0=Math.max(0,J),s0=1+.13*Math.sin(W*Math.PI*2.6+.4)-.09*Math.cos(n0*5+W*3),x0=1-.11*Math.cos(n0*Math.PI*2.4-.3)+.08*Math.sin(W*4.4);D.push([A+(n0-.5)*.54*H*s0,h-.008+u0,U+(W-.5)*.46*H*x0]);const m0=g0((p0+w0+Math.max(0,Z+L))/(.115*H)*.58+u0/(.31*H)*.42,0,1);Y.push(m0)}B.push(D),z.push(Y)}const E=[.68,.64,.58],N=[.4,.37,.33],X=[.16,.14,.12];ne(e,B,(O,W,D,Y)=>{const K=z[D]&&z[D][Y]!==void 0?z[D][Y]:.5,n0=Math.min(Math.min(O,1-O),Math.min(W,1-W)),a0=g0(1-n0*6.5,0,.88);let r0=K>.48?j0(N,E,(K-.48)/.52):j0(X,N,K/.48);return r0=j0(r0,X,a0*.85),r0},.01,.84,4.6,4.6);for(let O=0;O<16;O++){const W=O/16*Math.PI*2+k()*.35,D=(.16+k()*.28)*H,Y=(.048+k()*.085)*H,K=(.026+k()*.055)*H,n0=(.045+k()*.08)*H,a0=U0(O%3===0?[.76,.72,.65]:O%2===0?[.58,.54,.48]:[.36,.33,.29],.14,k),r0=g0(A+Math.cos(W)*D,d+.06,S-.06);Xe(u,r0,h-.006,U+Math.sin(W)*D,Y,K,n0,k()*6.28,k,a0,1.3)}},I=g0(8.92,d+.12,S-.12),F=g0(-4.2,P+.3,w-.3);V(I,F,1),w>5&&V(e0(c,g,.68),g0(7.8,P+.35,w-.35),.88);const C=(A,U,H,_,R,B,z,E)=>{const N=Bt(A,h-.006,U,B),X=12,O=14,W=[],D=[];for(let Y=0;Y<=X;Y++){const K=Y/X,n0=[],a0=[];for(let r0=0;r0<=O;r0++){const o0=r0/O,l0=Math.pow(Math.sin(o0*Math.PI)*Math.sin(K*Math.PI),.48),p0=Math.pow(yt(o0*3.6+K*2.2+.2),1.3)*.62,w0=Math.pow(yt(o0*2.4-K*3.4+.5),1.3)*.38,Q=Math.max(0,l0*R*(.28+.92*(p0+w0))),L=(o0-.5)*H+.03*Math.sin(K*6),Z=(K-.5)*_+.03*Math.cos(o0*5.5);n0.push(N.toW(L,Q,Z)),a0.push(g0(p0+w0,0,1))}W.push(n0),D.push(a0)}ne(e,W,(Y,K,n0,a0)=>j0(E,z,D[n0]&&D[n0][a0]!==void 0?D[n0][a0]:.5),.007,.84,4.2,4.2)},M=[[g0(7.98,c,g),-4.15,.52,.68,.095,.34,[.22,.17,.13],[.055,.042,.032]],[g0(8.16,c,g),-4.72,.42,.48,.078,-.52,[.34,.3,.25],[.1,.085,.07]],[g0(7.92,c,g),-3.48,.38,.46,.068,.85,[.14,.15,.16],[.04,.042,.046]],[g0(8.92,c,g),-5.42,.36,.34,.072,-.28,[.46,.42,.36],[.14,.12,.1]],[g0(8.52,c,g),-2.75,.4,.36,.062,.62,[.18,.12,.08],[.05,.034,.022]]];for(const[A,U,H,_,R,B,z,E]of M)U>P&&U<w&&C(A,U,H,_,R,B,z,E);const p=(A,U,H)=>{if(U<H*A&&P<-2.2)for(let B=0;B<8;B++){const z=g0(e0(7.72,9.68,k()),c,g),E=g0(e0(-5.65,-2.15,k()),P,w);if(Math.hypot(z-I,E-F)>.28)return[z,E]}const _=e0(c,g,k()),R=U%2===0&&P<-2?g0(e0(-10.2,-1.8,k()),P,w):e0(P,w,k());return[_,R]},f=[[[.18,.12,.08],[.055,.036,.022]],[[.3,.27,.22],[.1,.09,.075]],[[.11,.12,.13],[.032,.034,.038]],[[.24,.18,.11],[.075,.055,.034]]];for(let A=0;A<20;A++){const[U,H]=p(.62,A,20);if(Math.hypot(U-I,H-F)<.34)continue;const[_,R]=f[A%f.length];C(U,H,.2+k()*.18,.18+k()*.18,.028+k()*.03,k()*Math.PI*2,_,R)}for(let A=0;A<42;A++){const[U,H]=p(.66,A,42),_=k()*Math.PI*2,R=.12+k()*.24;S0(t,[g0(U-Math.cos(_)*R,d+.04,S-.04),h+.002,H-Math.sin(_)*R],[g0(U+Math.cos(_)*R,d+.04,S-.04),h+.003+(A%6===0?.012:0),H+Math.sin(_)*R],.034+k()*.026,.011,U0(A%2===0?m:l,.16,k),1.15)}for(let A=0;A<340;A++){const[U,H]=p(.7,A,340),R=A%7===0?.048+k()*.075:.016+Math.pow(k(),1.55)*.048,B=U0(A%4===0?[.76,.71,.63]:A%3===1?[.5,.46,.4]:[.24,.22,.19],.2,k);Xe(u,U,h-.006,H,R*(.82+k()*.65),.006+R*(.34+k()*.48),R*(.82+k()*.62),k()*6.28,k,B,1.35)}const y=nt([.07,.036,.015]),T=nt([.14,.075,.024]);for(let A=0;A<135;A++){const[U,H]=p(.68,A,135);To(e,U,h-5e-4,H,.044+k()*.048,.026+k()*.028,k()*Math.PI*2,.003,U0(j0(y,T,k()),.18,k))}for(let A=0;A<v.length;A++)v[A].setLightmap(b[A])}function sa(t,e,o,a=22,n=42,s=8.2,r=null){const i=t.lightmapEnabled,h=e.lightmapEnabled,x=o?o.lightmapEnabled:!1;t.setLightmap(!1),e.setLightmap(!1),o&&o.setLightmap(!1);const u=It(193808),v=Array.isArray(r)&&r.length>=2?r:[-n*.38,-n*.25,-n*.12,0,n*.12,n*.25,n*.38],b=(A=0)=>Array.isArray(s)&&s.length>0?s.length===v.length?s[A]:s[0]:typeof s=="number"?s:8.2,m=(A=0)=>Array.isArray(s)&&s.length>=2&&s.length!==v.length?s[1]:b(A)+1.35,l=Math.min(...v),d=Math.max(...v),S=a*.44,c=[nt([.29,.044,.032]),nt([.044,.15,.146]),nt([.29,.182,.055]),nt([.29,.258,.205])],g=[.02,.018,.017],P=b(0),w=6.41,k=P-2.35,V=P-1.6,I=[{p0:[-S,w+.08,10.4],p1:[S,w-.08,8.2],sag:w-4.9,flags:17,wBase:.41,hDrop:.55},{p0:[S,k+.18,4.1],p1:[-S,k+.08,2.8],sag:1.34,flags:15,wBase:.36,hDrop:.5},{p0:[-S,V+.1,-4.6],p1:[S,V-.04,-2.6],sag:1.28,flags:14,wBase:.35,hDrop:.48}];let F=0;for(const A of I){const U=Math.hypot(A.p1[0]-A.p0[0],A.p1[2]-A.p0[2])||20,H=16,_=E=>[e0(A.p0[0],A.p1[0],E),e0(A.p0[1],A.p1[1],E)-Math.sin(E*Math.PI)*A.sag,e0(A.p0[2],A.p1[2],E)],R=[];for(let E=0;E<=H;E++)R.push(_(E/H));E0(e,R,.008,5,g,!1,!1);const B=Xt(Gt(A.p1,A.p0)),z=Xt([-B[2],0,B[0]]);for(let E=0;E<A.flags;E++){if(u()<.04)continue;const N=e0(.05,.95,E/Math.max(1,A.flags-1)),X=(A.wBase*.5+(u()-.5)*.02)/U,O=A.hDrop+(u()-.3)*.08,W=(u()-.5)*.11,D=(u()-.5)*.06,Y=_(N-X),K=_(N+X),n0=ye(Mo(Y,K),.5),a0=[];for(let o0=0;o0<=3;o0++){const l0=o0/3,p0=1-l0*.94,w0=l0*l0,Q=[];for(let L=0;L<=2;L++){const Z=L/2-.5,J=[e0(n0[0],Z<0?Y[0]:Z>0?K[0]:n0[0],Math.abs(Z)*2*p0),e0(n0[1],Z<0?Y[1]:Z>0?K[1]:n0[1],Math.abs(Z)*2*p0)-l0*O,e0(n0[2],Z<0?Y[2]:Z>0?K[2]:n0[2],Math.abs(Z)*2*p0)];Q.push([J[0]+z[0]*W*w0+B[0]*D*w0,J[1],J[2]+z[2]*W*w0+B[2]*D*w0])}a0.push(Q)}const r0=U0(c[F++%c.length],.12,u);ne(t,a0,(o0,l0)=>j0(r0,ye(r0,.76),l0),.004,.88,2.2)}}const C=[.024,.022,.021],M=[.055,.026,.016],p=[.24,.22,.18],f=a*.285;for(let A=0;A<8;A++){const U=A<4?-1:1,H=A%4,_=e0(l*.82,d*.82,H/3),R=U*f,B=b(Math.min(v.length-1,H*2))+.15,z=1.45+(u()-.5)*.28,E=(u()-.5)*.09,N=(u()-.5)*.09,X=[R,B,_],O=[R+E,B-z,_+N],W=O[0],D=O[1],Y=O[2];e.addCylinder(R,B-.03,_,.055,.065,.04,8,M,1,!0,!0),e.addTube(X,O,.011,6,C),e.addCylinder(W,D-.11,Y,.052,.036,.12,10,M,1,!0,!1),e.addCylinder(W,D-.16,Y,.078,.05,.055,10,C,1,!1,!1),e.addCylinder(W,D-.28,Y,.23,.078,.12,16,C,.9,!1,!1),e.addCylinder(W,D-.35,Y,.29,.23,.07,16,A%2===0?M:C,.9,!1,!1);const K=[];for(let r0=0;r0<16;r0++){const o0=r0/16*Math.PI*2;K.push([W+Math.cos(o0)*.29,D-.35,Y+Math.sin(o0)*.29])}E0(e,K,.011,5,M,!0,!1);for(let r0=0;r0<16;r0++){const o0=r0/16*Math.PI*2,l0=(r0+1)/16*Math.PI*2,p0=[W+Math.cos(o0)*.072,D-.165,Y+Math.sin(o0)*.072],w0=[W+Math.cos(l0)*.072,D-.165,Y+Math.sin(l0)*.072],Q=[W+Math.cos(o0)*.282,D-.348,Y+Math.sin(o0)*.282],L=[W+Math.cos(l0)*.282,D-.348,Y+Math.sin(l0)*.282];e.addQuadPts(Q,L,w0,p0,p,1,!1,!1)}for(let r0=0;r0<4;r0++){const o0=r0/4*Math.PI*2;E0(e,[[W+Math.cos(o0)*.24,D-.34,Y+Math.sin(o0)*.24],[W+Math.cos(o0)*.15,D-.44,Y+Math.sin(o0)*.15],[W,D-.46,Y]],.0045,4,C,!1,!1)}const n0=o||e,a0=o?[.18,.17,.16]:[.16,.16,.15];n0.addCylinder(W,D-.255,Y,.044,.022,.045,8,a0,1,!1,!1),n0.addCylinder(W,D-.305,Y,.018,.044,.05,8,a0,1,!1,!0)}const y=[.014,.014,.016],T=[{cx:-a*.24,cz:e0(l,d,.24),y:m(1)-.35,rot:.35},{cx:a*.23,cz:e0(l,d,.38),y:m(2)-.4,rot:-.5},{cx:-a*.2,cz:e0(l,d,.66),y:m(4)-.3,rot:.72},{cx:a*.25,cz:e0(l,d,.8),y:m(5)-.38,rot:-.28}];for(const A of T){const U=Math.cos(A.rot),H=Math.sin(A.rot),_=(z,E,N)=>[A.cx+z*U+N*H,A.y+E,A.cz-z*H+N*U],R=[],B=34;for(let z=0;z<=B;z++){const E=z/B;if(E<.76){const N=E/.76*Math.PI*2*2.15+Math.PI*.5,X=.42+.06*Math.sin(E*9),O=.58+.1*Math.cos(E*7);R.push(_(Math.cos(N)*X,Math.min(.05,-.56+Math.sin(N)*O*.85),(E-.38)*.18+Math.sin(N*2)*.03))}else{const N=(E-.76)/.24,X=R[R.length-1];R.push([X[0]+U*.04*Math.sin(N*3.2),X[1]-.16,X[2]-H*.04*Math.cos(N*2.5)])}}E0(e,R,.0105,6,y,!1,!0)}t.setLightmap(i),e.setLightmap(h),o&&o.setLightmap(x)}function aa(t,e,o,a,n,s,r,i,h,x=null,u=null,v=null){const b=a||t,m=u||b,l=v||o,d=!!(u&&u!==a&&u!==t),S=!!(v&&v!==o),c=n||o,g=x||e,P=!!x,w=us(s),k=zt(t,[.165,.108,.06]),V=zt(t,[.13,.085,.046]),I=zt(t,[.105,.068,.037]),F=zt(t,[.138,.09,.048]),C=[];for(const $ of[t,e,o,b,m,l,c,s])$&&!C.includes($)&&C.push($);const M=C.map($=>$.lightmapEnabled);for(const $ of C)$.setLightmap(!1);const p=It(((Math.round(r*83)^Math.round(h*167))>>>0)+9041),f=r,y=h,T=f-1.08,A=y+.15,U=w?[.2,.19,.17]:[.052,.046,.039],H=w?[.15,.14,.13]:[.04,.035,.03],_=[{dx:-1.82,dz:-1.45,rx:.95,rz:.72,h:.04,col:H},{dx:.15,dz:-1.78,rx:1.35,rz:.62,h:.036,col:U},{dx:1.45,dz:-1.62,rx:1.05,rz:.68,h:.04,col:H},{dx:1.82,dz:-.42,rx:.68,rz:1.25,h:.036,col:U},{dx:1.8,dz:.95,rx:.72,rz:1.15,h:.038,col:H},{dx:-1.85,dz:-.25,rx:.7,rz:1.18,h:.038,col:H},{dx:-1.78,dz:1.05,rx:.78,rz:1.05,h:.042,col:U},{dx:-1.08,dz:.15,rx:.66,rz:.66,h:.03,col:H}];for(let $=0;$<_.length;$++){const i0=_[$];fs(s,f+i0.dx,i-.008,y+i0.dz,i0.rx,i0.rz,i0.h,430+$*31,i0.col,1.15)}const R=f-.42,B=y-.92,z=.07,E=1.24,N=1.96,X=.148,O=($,i0,v0,k0)=>{const{toW:A0}=Bt($,i0,v0,k0);for(const b0 of[-.54,0,.54])t.addBox(...A0(b0,.012,0),.11,.024,N,U0(V,.1,p),.95,k0);for(const b0 of[-.54,0,.54])for(const T0 of[-.89,0,.89])t.addBox(...A0(b0,.068,T0),.115,.088,.16,U0(I,.12,p),1.05,k0);for(const b0 of[-.89,0,.89])t.addBox(...A0(0,.124,b0),E,.024,.11,U0(k,.1,p),.95,k0);for(let b0=0;b0<7;b0++){const T0=e0(-.91,.91,b0/6),R0=U0(b0===6||b0%2===0?k:V,.11,p);t.addBox(...A0(0,.138,T0),E,.024,.12,R0,.95,k0+(p()-.5)*.006)}};O(R,i-.006,B,z),O(R+.032,i-.006+X,B-.026,z-.038);const W=i-.006+X*2,Y=Bt(R+.015,W,B-.03,z-.018).toW,K=24,n0=28,a0=1.12,r0=1.82,o0=.205,l0=.68,p0=.74,w0=[];for(let $=0;$<=n0;$++){const v0=$/n0*2-1,k0=[];for(let A0=0;A0<=K;A0++){const T0=A0/K*2-1,R0=g0(T0/l0,-1,1),M0=g0(v0/p0,-1,1),W0=Math.max(0,(Math.abs(T0)-l0)/(1-l0)),Q0=Math.max(0,(Math.abs(v0)-p0)/(1-p0)),Z0=g0(Math.hypot(W0,Q0),0,1),Y0=(R0+1)*.5,K0=(M0+1)*.5,at=Math.min(1-Math.abs(R0),1-Math.abs(M0)),J0=Math.pow(g0(at*2.4,0,1),.68),rt=Math.exp(-Math.pow((Y0-.48)/.36,2)-Math.pow((K0-.46)/.4,2))*.052,ft=.02*Math.sin(Y0*Math.PI*3.2+.5)*Math.cos(K0*Math.PI*2.6-.3)+.014*Math.sin(Y0*9.5+K0*7.2)*(.4+.6*J0)-.022*Math.pow(Math.max(0,Math.abs(M0)-.65)/.35,1.5)*(.5+.5*Math.sin(Y0*Math.PI*3)),pt=Math.max(.08,o0*(.68+.32*J0)-rt+ft),mt=Math.sin(Z0*Math.PI)*(.036+.014*Math.sin(Y0*7+K0*5)),ot=.022*Math.sin(K0*5.5+.8)+.016*Math.cos(Y0*6.2-.4),ct=Z0<=0?pt:Math.max(.002,pt*Math.cos(Z0*Math.PI*.5)),xt=R0*(a0*.5+mt*Math.abs(R0))+ot*(1-J0),St=M0*(r0*.5+mt*Math.abs(M0))+ot*.6*(1-J0);k0.push(Y(xt,ct,St))}w0.push(k0)}const Q=P?[.84,.8,.72]:nt([.32,.29,.24]),L=P?[.4,.34,.27]:nt([.13,.1,.075]),Z=P?[.5,.45,.38]:nt([.17,.14,.11]);Lt(g,w0,($,i0)=>{const v0=$*2-1,k0=i0*2-1,A0=g0(Math.max((Math.abs(v0)-l0)/(1-l0),(Math.abs(k0)-p0)/(1-p0)),0,1),b0=Math.exp(-Math.pow(($-.48)/.28,2)-Math.pow((i0-.44)/.3,2)),T0=Math.exp(-Math.pow(($-.38)/.26,2)-Math.pow((i0-.78)/.2,2)),R0=Math.pow(.5+.5*Math.sin($*11+1.1)*Math.cos(i0*9-.6),1.3);let M0=j0(Q,L,g0(b0*.8+T0*.7+R0*.38,0,.9));return A0>0&&(M0=j0(M0,Z,A0*.68)),M0},1,!0,{recordChart:P,chartW:a0+o0*2,chartH:r0+o0*2,uvFn:($,i0)=>[$*.75+.045*Math.sin(i0*7.5+$*3),i0*.85+.035*Math.cos($*6.5-i0*4),$,i0]});const J=g.lightmapEnabled;g.setLightmap(!1);const u0=[.88,.84,.78],s0=[.46,.43,.39],x0=[.18,.16,.14],m0=30,B0=32,N0=[],G=[];for(let $=0;$<=m0;$++){const i0=$/m0,v0=[],k0=[];for(let A0=0;A0<=B0;A0++){const b0=A0/B0,T0=e0(-.5,.68,b0)+.058*Math.sin(i0*Math.PI*2.4)+.022*Math.cos(b0*7.5),R0=e0(-.28,.84,i0)+.058*Math.sin(b0*Math.PI*2.8-.5),M0=g0(b0/.11,.32,1),W0=(Math.sin(g0(i0*1.08,0,1)*Math.PI)*.78+.22)*M0,Q0=b0*2.15+i0*1.55+.16*Math.sin(i0*5.4-b0*3.2),Z0=b0*2.85-i0*2.1+.24+.14*Math.cos(b0*4.8+i0*4.1),Y0=b0*5.4+i0*4.1+.35,K0=Math.pow(yt(Q0),1.24)*.09,at=Math.pow(yt(Z0),1.34)*.056,J0=(yt(Y0)-.5)*.022,rt=.038*Math.exp(-Math.pow((b0-.28)/.17,2)-Math.pow((i0-.27)/.18,2)),ft=.036*Math.exp(-Math.pow((b0-.66)/.18,2)-Math.pow((i0-.4)/.2,2)),pt=.03*Math.exp(-Math.pow((b0-.36)/.19,2)-Math.pow((i0-.74)/.17,2)),mt=.036*Math.exp(-Math.pow((b0-.48)/.22,2)-Math.pow((i0-.52)/.24,2)),ot=Math.max(0,(K0+at+rt+ft+pt-mt)*W0+J0);k0.push(g0(ot/.128,0,1));let ct;if(T0<=.49&&R0<=.74)ct=o0-.012+ot;else{const xt=Math.max(0,(T0-.49)/.19),St=Math.max(0,(R0-.74)/.14),vt=g0(Math.hypot(xt,St),0,1),Wt=vt*vt*(3-2*vt);ct=e0(o0-.008,.008,Wt)+ot*(1-.58*Wt)}v0.push(Y(T0,ct,R0))}N0.push(v0),G.push(k0)}ne(e,N0,($,i0,v0,k0)=>{const A0=G[v0]&&G[v0][k0]!==void 0?G[v0][k0]:.5;return A0>.48?j0(s0,u0,g0((A0-.48)/.52,0,1)):j0(x0,s0,g0(A0/.48,0,1))},.016,.78,3.8,3.8);const j=16,q=14,c0=[],d0=[];for(let $=0;$<=q;$++){const i0=$/q,v0=[],k0=[];for(let A0=0;A0<=j;A0++){const b0=A0/j,T0=Math.sin(b0*Math.PI)*Math.sin(i0*Math.PI),R0=Math.exp(-Math.pow((b0-.48)/.28,2)-Math.pow((i0-.5)/.32,2))*.044,M0=(.009*Math.sin(b0*Math.PI*5+i0*4)+.005*Math.cos(b0*11-i0*8))*T0,W0=-.04+(b0-.5)*.64+(i0-.5)*.08,Q0=-.6+(i0-.5)*.42-(b0-.5)*.06,Z0=o0-.014;v0.push(Y(W0,Z0+.018+Math.pow(T0,.58)*.112-R0+M0,Q0)),k0.push(Y(W0,Z0+.018-Math.pow(T0,.7)*.016,Q0))}c0.push(v0),d0.push(k0)}const P0=P?[.82,.78,.7]:nt([.32,.29,.24]),D0=P?[.42,.36,.28]:nt([.15,.12,.085]);Lt(g,c0,($,i0)=>{const v0=Math.exp(-Math.pow(($-.48)/.3,2)-Math.pow((i0-.5)/.34,2));return j0(P0,D0,v0*.78)},1.8,!0),Lt(g,d0,D0,1.8,!1),g.setLightmap(J);{const $=f-1.38,i0=i-.008,v0=y-.98,k0=.24,A0=.55,b0=24,T0=.185,R0=.268,M0=.335,W0=.105,Q0=[[T0,-W0*.72],[R0,-W0*1.06],[M0*.97,-W0*.88],[M0,-W0*.42],[M0,W0*.42],[M0*.97,W0*.88],[R0,W0*1.06],[T0,W0*.72],[T0,-W0*.72]],Z0=Math.cos(k0),Y0=Math.sin(k0),K0=Math.cos(A0),at=Math.sin(A0),J0=W0*Z0+M0*Math.abs(Y0),rt=(ct,xt,St)=>{const vt=Math.cos(St)*ct,Wt=Math.sin(St)*ct,ue=xt*Z0-Wt*Y0,he=xt*Y0+Wt*Z0;return[$+vt*K0+he*at,i0+J0+ue,v0-vt*at+he*K0]},ft=[];for(let ct=0;ct<Q0.length;ct++){const[xt,St]=Q0[ct],vt=[];for(let Wt=0;Wt<=b0;Wt++){const ue=Wt%b0/b0*Math.PI*2,he=ct>=2&&ct<=5?1+.012*Math.cos(ue*14):1;vt.push(rt(xt*he,St,ue))}ft.push(vt)}const pt=nt([.013,.013,.015]),mt=nt([.022,.022,.024]),ot=nt([.028,.026,.024]);Lt(e,ft,(ct,xt)=>{const St=xt>.24&&xt<.64,vt=.5+.5*Math.cos(ct*Math.PI*2*14);return St?j0(pt,mt,vt):ot},2.8,!0,{closedU:!0,closedV:!0})}const V0=($,i0,v0,k0,A0,b0=0)=>{const T0=[.044,.045,.05],R0=[.016,.017,.019],M0=16,W0=22,Q0=[];for(let Z0=0;Z0<=M0;Z0++){const Y0=Z0/M0,K0=e0(0,Math.PI*.95,Y0),at=1-.62*Math.exp(-Math.pow((Y0-.16)/.065,2)),J0=[];for(let rt=0;rt<=W0;rt++){const ft=rt%W0/W0*Math.PI*2+b0,pt=1+.15*(yt(ft*1.4+Y0*3.8)-.5)+.09*Math.cos(ft*4-Y0*5.5),mt=Math.sin(K0)*at*pt,ot=i-.008+k0*(.82+Math.cos(K0));J0.push([$+Math.cos(ft)*v0*mt,Math.max(i-.006,ot),i0+Math.sin(ft)*A0*mt])}Q0.push(J0)}Lt(e,Q0,(Z0,Y0)=>j0(R0,T0,g0(yt(Z0*6+Y0*4)*.8+.15,0,1)),3.2,!1,{closedU:!0})};V0(f-1.18,y-1.48,.25,.16,.23,.4),V0(R+.66,B+.12,.2,.13,.22,-.7),V0(f+1.56,y-1.38,.22,.14,.2,1.1);const C0=($,i0,v0,k0,A0,b0,T0,R0)=>{const M0=Bt($,i-.008,i0,b0),W0=14,Q0=16,Z0=[],Y0=[];for(let K0=0;K0<=W0;K0++){const at=K0/W0,J0=[],rt=[];for(let ft=0;ft<=Q0;ft++){const pt=ft/Q0,mt=Math.pow(Math.sin(pt*Math.PI)*Math.sin(at*Math.PI),.46),ot=Math.pow(yt(pt*3.2+at*2.1+.18),1.3)*.6,ct=Math.pow(yt(pt*2.3-at*3.1+.42),1.35)*.4,xt=.35*Math.exp(-Math.pow((pt-.35)/.22,2)-Math.pow((at-.62)/.16,2)),St=Math.max(0,mt*A0*(.26+.9*(ot+ct)+xt)),vt=(pt-.5)*v0+.036*Math.sin(at*5.6+.3),Wt=(at-.5)*k0+.034*Math.cos(pt*5.2-.4);J0.push(M0.toW(vt,St,Wt)),rt.push(g0(ot+ct+xt*.5,0,1))}Z0.push(J0),Y0.push(rt)}ne(e,Z0,(K0,at,J0,rt)=>j0(R0,T0,Y0[J0]&&Y0[J0][rt]!==void 0?Y0[J0][rt]:.5),.009,.82,4.4,4.4)};C0(R+.7,B+.44,.48,.54,.105,.38,[.12,.14,.16],[.038,.044,.052]),C0(R+.58,B+.68,.36,.38,.078,-.62,[.16,.13,.1],[.048,.038,.028]),C0(f-.96,y-1.28,.52,.46,.11,.74,[.13,.15,.11],[.04,.046,.034]),C0(R-.68,B+.42,.42,.5,.088,-.28,[.14,.13,.14],[.042,.04,.044]);const y0=R+.98,I0=B-.34,F0=-.14,G0=Bt(y0,i-.004,I0,F0).toW,Ct=[.028,.031,.032],Ut=[.068,.032,.017],Zt=[.008,.008,.01];for(const $ of[-.23,.23])S0(o,G0($,.015,-.11),G0($,.015,.11),.038,.03,Ut),S0(o,G0($,.03,0),G0($,.08,0),.035,.05,Ut);o.addBox(...G0(0,.33,0),.48,.48,.14,Zt,.9,F0),o.addBox(...G0(0,.575,0),.54,.035,.175,Ct,.9,F0),o.addBox(...G0(0,.09,0),.54,.035,.175,Ut,.9,F0),o.addBox(...G0(0,.33,-.075),.54,.46,.025,Ct,.9,F0),o.addBox(...G0(-.252,.33,0),.036,.46,.175,Ct,.9,F0),o.addBox(...G0(.252,.33,0),.036,.46,.175,Ct,.9,F0);for(let $=0;$<9;$++){const i0=e0(-.2,.2,$/8);o.addBox(...G0(i0,.33,.076),.022,.41,.026,$%3===0?Ut:Ct,1,F0)}for(const $ of[.2,.33,.46])o.addBox(...G0(0,$,.084),.46,.016,.012,Ut,1,F0);o.addCylinder(...G0(.275,.46,.02),.018,.018,.018,8,[.02,.02,.02],1,!0,!0),E0(o,[G0(-.15,.59,0),G0(-.14,.625,0),G0(.14,.625,0),G0(.15,.59,0)],.008,6,[.22,.2,.18],!1,!0);const Yt=y0+.44,Re=I0+.1,te=Bt(Yt,i-.005,Re,.22).toW;for(const $ of[-.16,.16])for(const i0 of[-.16,.16])t.addBox(...te($,.15,i0),.032,.3,.032,I,.95,.22);for(let $=0;$<4;$++){const i0=.045+$*.072;t.addBox(...te(0,i0,.16),.34,.048,.016,V,.95,.22),t.addBox(...te(0,i0,-.16),.34,.048,.016,V,.95,.22),t.addBox(...te(.16,i0,0),.016,.048,.34,V,.95,.22),t.addBox(...te(-.16,i0,0),.016,.048,.34,V,.95,.22)}for(let $=-2;$<=2;$++)t.addBox(...te(0,.305,$*.068),.34,.016,.052,k,.95,.22);const ee=.592;o.addBox(...G0(.01,ee+.085,0),.28,.17,.095,[.22,.19,.15],1,F0+.08),o.addBox(...G0(-.04,ee+.075,.048),.15,.105,.01,[.018,.018,.02],1,F0+.08),o.addBox(...G0(.03,ee+.145,.048),.22,.028,.01,[.34,.32,.25],1,F0+.08);for(const $ of[.06,.1]){const i0=G0(.095,ee+$,.052);o.addCylinder(i0[0],i0[1],i0[2],.014,.014,.014,8,[.32,.3,.26],1,!0,!0)}E0(o,[G0(-.12,ee+.17,0),G0(-.12,ee+.22,0),G0(.13,ee+.22,0),G0(.13,ee+.17,0)],.006,5,[.02,.02,.022],!1,!0),o.addTube(G0(.11,ee+.17,-.02),G0(.24,ee+.48,-.05),.003,4,[.38,.38,.38]);const Se=f+.06,Pe=y+.68,re=.16,O0=Bt(Se,i-.008,Pe,re).toW,Ce=d?[.9,.87,.82]:[.27,.17,.085],Qt=d?[1.02,.98,.92]:[.35,.22,.115],Dt=d?[.44,.4,.36]:[.12,.072,.033],Rt=d?[.32,.28,.23]:[.09,.055,.026],q0=.62,ut=.35,tt=.46,to=.011,pe=($,i0,v0,k0,A0,b0,T0,R0,M0,W0,Q0=!1)=>{const K0=Gt(i0,$),at=Gt(k0,$),J0=Xt(Jt(K0,at)),rt=[],ft=[];for(let mt=0;mt<=4;mt++){const ot=mt/4,ct=[],xt=[];for(let St=0;St<=4;St++){const vt=St/4,Wt=[e0($[0],i0[0],vt),e0($[1],i0[1],vt),e0($[2],i0[2],vt)],ue=[e0(k0[0],v0[0],vt),e0(k0[1],v0[1],vt),e0(k0[2],v0[2],vt)],he=Math.sin(vt*Math.PI)*Math.sin(ot*Math.PI)*M0+.004*Math.sin(vt*7.5+ot*5.2),Qe=ot>.75?-.01*Math.sin(vt*Math.PI*2.2+.4)*((ot-.75)/.25):0,Te=[e0(Wt[0],ue[0],ot)+J0[0]*he,e0(Wt[1],ue[1],ot)+J0[1]*he+Qe,e0(Wt[2],ue[2],ot)+J0[2]*he];ct.push(Te),xt.push([Te[0]-J0[0]*to,Te[1]-J0[1]*to,Te[2]-J0[2]*to])}rt.push(ct),ft.push(xt)}const pt={uvFn:(mt,ot)=>[e0(A0,T0,mt),e0(b0,R0,ot),mt,ot]};Lt(m,rt,(mt,ot)=>{const ct=Q0?g0(1-ot/(.28+.12*Math.sin(mt*5)),0,1):0,xt=g0(1-Math.min(Math.min(mt,1-mt),Math.min(ot,1-ot))*10,0,.35);return j0(W0,Rt,Math.max(ct*.85,xt*.45))},1,!1,pt),Lt(m,ft,Dt,1,!0,pt)};m.addQuadUV(O0(-q0*.5,.008,tt*.5),O0(q0*.5,.008,tt*.5),O0(q0*.5,.008,-tt*.5),O0(-q0*.5,.008,-tt*.5),.15,.15,.85,.85,Dt),pe(O0(-q0*.5,0,tt*.5),O0(q0*.5,0,tt*.5),O0(q0*.5,ut,tt*.5),O0(-q0*.5,ut,tt*.5),.04,.06,.92,.64,-.012,Ce,!0),pe(O0(q0*.5,0,-tt*.5),O0(-q0*.5,0,-tt*.5),O0(-q0*.5,ut,-tt*.5),O0(q0*.5,ut,-tt*.5),.08,.36,.94,.94,-.01,Ce,!0),pe(O0(q0*.5,0,tt*.5),O0(q0*.5,0,-tt*.5),O0(q0*.5,ut,-tt*.5),O0(q0*.5,ut,tt*.5),.18,.42,.86,.92,.011,Qt,!0),pe(O0(-q0*.5,0,-tt*.5),O0(-q0*.5,0,tt*.5),O0(-q0*.5,ut,tt*.5),O0(-q0*.5,ut,-tt*.5),.1,.12,.84,.86,.01,Qt,!0),pe(O0(-q0*.5,ut,tt*.5),O0(q0*.5,ut,tt*.5),O0(q0*.49,ut-.17,tt*.5+.17),O0(-q0*.5,ut-.19,tt*.5+.18),.08,.52,.9,.94,.014,Qt,!1),pe(O0(-q0*.5,ut,-tt*.5),O0(-q0*.5,ut,tt*.5),O0(-.03,ut+.012,tt*.47),O0(-.02,ut+.008,-tt*.47),.16,.1,.78,.52,-.012,Ce,!1),pe(O0(q0*.5,ut,-tt*.5),O0(-q0*.5,ut,-tt*.5),O0(-q0*.48,ut+.022,.02),O0(q0*.48,ut+.016,.04),.12,.48,.88,.88,-.01,Qt,!1),pe(O0(q0*.5,ut,tt*.5),O0(q0*.5,ut,-tt*.5),O0(q0*.5+.16,ut+.08,-tt*.47),O0(q0*.5+.15,ut+.05,tt*.48),.2,.14,.88,.6,.013,Qt,!1);const Ve=($,i0,v0,k0,A0,b0,T0)=>{const R0=Bt($,i0,v0,b0),M0=nt(T0),W0=[];for(let Q0=0;Q0<=4;Q0++){const Z0=[];for(let Y0=0;Y0<=5;Y0++){const K0=(Y0/5-.5)*k0,at=(Q0/4-.5)*A0,J0=.008*Math.pow(Y0/5,2)+.003*Math.sin(Q0*1.8+Y0);Z0.push(R0.toW(K0,J0,at))}W0.push(Z0)}ne(e,W0,()=>M0,.0022,.88,3)};Ve(...O0(.06,ut+.024,-.02),.22,.28,re+.18,[.4,.37,.31]),Ve(...O0(.13,ut+.03,.05),.18,.24,re-.28,[.36,.3,.17]),Ve(...O0(-.15,.006,.44),.24,.28,re+.52,[.32,.29,.24]);const zo=($,i0,v0,k0,A0)=>{o.addCylinder($,i0,v0,.029,.029,.012,12,[.22,.21,.19],1,!1,!0),o.addCylinder($,i0+.012,v0,.028,.028,.132,12,[.14,.13,.12],1,!1,!1),e.addCylinder($,i0+.028,v0,.0288,.0288,.086,12,nt(A0),2.8,!1,!1),o.addCylinder($,i0+.144,v0,.029,.019,.02,12,[.24,.23,.21],1,!0,!1),e.addCylinder($,i0+.164,v0,.019,.018,.032,12,nt(k0),2.8,!0,!1)},je=O0(-.17,ut+.02,.08);zo(je[0],je[1],je[2],[.26,.24,.2],[.18,.16,.14]),ro(o,...O0(-.44,.004,.16),.021,.112,re+1.15,[.12,.13,.13],[.17,.14,.11],!0),(($,i0,v0)=>{const k0=[.26,.29,.25],A0=nt([.18,.18,.16]);c.addCylinder($,i0,v0,.026,.027,.078,12,k0,1,!1,!0),c.addCylinder($,i0+.078,v0,.027,.022,.022,12,k0,1,!1,!1),c.addCylinder($,i0+.1,v0,.022,.026,.046,12,k0,1,!1,!1),c.addCylinder($,i0+.146,v0,.026,.011,.04,12,k0,1,!1,!1),e.addCylinder($,i0+.186,v0,.011,.011,.015,10,A0,2.2,!0,!1)})(...O0(.18,.004,-.38)),ro(c,...O0(-.12,.004,-.44),.022,.155,re+.42,[.22,.25,.21],null,!0);const f0=f+1.08,z0=y+.5;{const v0=Math.cos(.22),k0=Math.sin(.22),A0=Math.cos(.44),b0=Math.sin(.44),T0=(st,lt,Et)=>{const Ae=lt*v0-Et*k0,Le=lt*k0+Et*v0;return[f0+st*A0-Le*b0,i+.018+Ae,z0+st*b0+Le*A0]},R0=26,M0=(st,lt)=>1+(.048*Math.sin(st*3+.65)-.034*Math.cos(st*5-.42)+.018*Math.sin(st*7+1.2))*Math.pow(lt,.75),W0=[[.002,0],[.072,.003],[.128,.016],[.172,.04],[.206,.07],[.23,.098],[.242,.11],[.246,.114],[.234,.112]],Q0=[[.002,.009],[.066,.012],[.12,.024],[.164,.047],[.198,.076],[.222,.102],[.234,.112]],Z0=W0.map(([st,lt],Et)=>{const Ae=Et/(W0.length-1),Le=[];for(let He=0;He<=R0;He++){const Be=He%R0/R0*Math.PI*2,oo=M0(Be,Ae),Do=Ae>.7?.005*Math.cos(Be*3-.8):0;Le.push(T0(Math.cos(Be)*st*oo,lt+Do,Math.sin(Be)*st*oo))}return Le}),Y0=Q0.map(([st,lt],Et)=>{const Ae=Et/(Q0.length-1),Le=[];for(let He=0;He<=R0;He++){const Be=He%R0/R0*Math.PI*2,oo=M0(Be,Ae*.92),Do=Ae>.8?.005*Math.cos(Be*3-.8):0;Le.push(T0(Math.cos(Be)*st*oo,lt+Do,Math.sin(Be)*st*oo))}return Le}),K0=S?[.72,.96,1.48]:[.14,.14,.145],at=S?[.22,.28,.42]:[.035,.035,.038];Lt(l,Z0,(st,lt)=>{const Et=.5+.5*Math.sin(st*Math.PI*6+lt*5);return j0(at,K0,g0(Math.pow(lt,.85)*(.68+.32*Et),0,1))},2.6,!0,{closedU:!0,uvScaleV:1.8});const J0=[.06,.06,.065],rt=[.115,.115,.122],ft=[.16,.16,.17],pt=[.18,.185,.195];Lt(b,Y0,(st,lt)=>{const Et=.5+.5*Math.cos(st*Math.PI*8-lt*6);return lt>.84?j0(rt,ft,(lt-.84)/.16):j0(J0,rt,g0(Math.pow(lt,1.25)*(.65+.35*Et),0,1))},1.8,!1,{closedU:!0});const mt=[];for(let st=0;st<R0;st++){const lt=st/R0*Math.PI*2,Et=M0(lt,1),Ae=.005*Math.cos(lt*3-.8);mt.push(T0(Math.cos(lt)*.239*Et,.112+Ae,Math.sin(lt)*.239*Et))}E0(o,mt,.0068,7,(st,lt)=>lt%3===0?[.1,.1,.105]:pt,!0,!1);const ot=.18,ct=Math.cos(ot),xt=Math.sin(ot),St=M0(ot,.9),vt=T0(ct*.224*St,.088,xt*.224*St);o.addCylinder(vt[0],vt[1]-.01,vt[2],.022,.02,.022,8,[.09,.09,.095],1,!0,!0);for(const st of[-.014,.014]){const lt=ot+st*4.5,Et=T0(Math.cos(lt)*.232*St,.092,Math.sin(lt)*.232*St);o.addCylinder(Et[0],Et[1]-.004,Et[2],.0055,.0055,.008,6,pt,1,!0,!0)}const Wt=[T0(ct*.228*St,.094,xt*.228*St),T0(ct*.285,.124,xt*.285),T0(ct*.355,.152,xt*.355),T0(ct*.415,.168,xt*.415)];for(let st=0;st<Wt.length-1;st++)S0(o,Wt[st],Wt[st+1],st===2?.032:.026,.008,st===0?[.08,.08,.085]:[.15,.155,.16],1.2);const ue=[];for(let st=0;st<8;st++){const lt=st/8*Math.PI*2;ue.push(T0(ct*(.426+Math.cos(lt)*.012),.17,xt*(.426+Math.cos(lt)*.012)+Math.sin(lt)*.012))}E0(o,ue,.0035,5,pt,!0,!1);const he=ot+Math.PI,Qe=Math.cos(he),Te=Math.sin(he),_s=[T0(Qe*.226,.092,Te*.226-.03),T0(Qe*.268,.108,Te*.268-.018),T0(Qe*.268,.108,Te*.268+.018),T0(Qe*.226,.092,Te*.226+.03)];E0(o,_s,.0055,6,[.13,.13,.135],!1,!0)}const L0=($,i0,v0,k0,A0)=>{const T0=Bt($,i-.003,i0,v0).toW,R0=ye(A0,.42),M0=.078,W0=.034,Q0=[[T0(-M0,W0,-M0),T0(0,W0,-M0*1.02),T0(M0,W0,-M0)],[T0(-M0*1.02,W0*.45,0),T0(0,.004,0),T0(M0*1.02,W0*.45,0)],[T0(-M0,W0,M0),T0(0,W0,M0*1.02),T0(M0,W0,M0)]];ne(e,Q0,(J0,rt)=>Math.hypot(J0-.5,rt-.5)<.3?R0:A0,.004,.82,3);const Z0=Math.cos(k0),Y0=Math.sin(k0),K0=(J0,rt,ft)=>{const pt=ft*Y0+rt*Z0,mt=-M0-ft*Z0+rt*Y0;return T0(J0,Math.max(.004,W0+pt),mt)},at=[[K0(-M0,0,0),K0(0,.004,0),K0(M0,0,0)],[K0(-M0,.004,M0),K0(0,.026,M0),K0(M0,.004,M0)],[K0(-M0,0,M0*2),K0(0,.004,M0*2),K0(M0,0,M0*2)]];ne(e,at,(J0,rt)=>j0(A0,R0,.25*(1-Math.sin(J0*Math.PI)*Math.sin(rt*Math.PI))),.004,.82,3)},X0=f+.66,et=y+.58,ht=f+.82,_t=y+.86;L0(X0,et,.42,.36,[.54,.41,.19]),L0(ht,_t,.85,.24,[.46,.35,.16]);const Tt=f+1.38,Kt=y-.85,me=Bt(Tt,i-.005,Kt,-.18).toW;t.addBox(...me(0,.23,0),.44,.028,.28,k,.95,-.18);for(const $ of[-.17,.17]){for(const i0 of[-.1,.1])S0(t,me($*1.12,0,i0*1.12),me($,.22,i0),.034,.034,F,.95);S0(t,me($,.09,-.11),me($,.09,.11),.024,.028,F,.95)}{const $=me(-.02,.242,-.02),i0=10,v0=18,k0=[],A0=[];for(let Q0=0;Q0<=i0;Q0++){const Z0=Q0/i0,Y0=e0(.104,.13,Z0)+(Z0>.86?.005:0),K0=Z0*.205,at=[],J0=[];for(let rt=0;rt<=v0;rt++){const ft=rt%v0/v0*Math.PI*2,pt=1+.022*Math.sin(ft*3+Z0*2);at.push([$[0]+Math.cos(ft)*Y0*pt,$[1]+K0,$[2]+Math.sin(ft)*Y0*pt]),J0.push([$[0]+Math.cos(ft)*(Y0-.006)*pt,$[1]+Math.max(.008,K0),$[2]+Math.sin(ft)*(Y0-.006)*pt])}k0.push(at),A0.push(J0)}const b0=[.34,.31,.26],T0=[.16,.14,.11],R0=[.075,.062,.048],M0=[.12,.105,.088];Lt(e,k0,(Q0,Z0)=>{if(Z0>.86)return M0;const Y0=Math.pow(.5+.5*Math.sin(Q0*Math.PI*2*5+.8)*Math.cos(Q0*Math.PI*2*3-Z0*2.5),1.6),K0=g0(1-Z0/.28,0,1);let at=j0(b0,T0,Y0*.78);return at=j0(at,R0,K0*.88),at},3.6,!0,{closedU:!0}),Lt(e,A0,[.065,.058,.048],3.2,!1,{closedU:!0});const W0=[];for(let Q0=0;Q0<=10;Q0++){const Z0=Q0/10*Math.PI;W0.push([$[0]+Math.cos(Z0)*.136,$[1]+.185-Math.sin(Z0)*.095,$[2]+Math.sin(Z0)*.105])}E0(o,W0,.004,5,[.05,.03,.02],!1,!0)}const ie=f-1.72,ce=y+.6,At=[.14,.14,.12],Ft=[.042,.04,.033],$t=[.19,.18,.14];for(let $=0;$<5;$++){const i0=[],k0=.24+$%2*.045,A0=.36-$%2*.032,b0=$*.74;for(let T0=0;T0<24;T0++){const R0=T0/24*Math.PI*2,M0=.012*Math.sin(R0*3+$*1.4),W0=Math.max(0,Math.cos(R0))*(.11+$*.042);i0.push([ie+Math.cos(R0+b0)*(k0+M0)+$*.015,i-.006+.017+$*.019+W0,ce+Math.sin(R0+b0)*(A0-M0)])}E0(e,i0,(T0,R0)=>.0175*(1+.04*Math.sin(R0*2.2)),8,(T0,R0,M0,W0,Q0)=>{const Z0=Q0?Q0[1]:0,Y0=.5+.5*Math.sin(T0*23+M0*2+$*1.9),K0=g0(.45-.5*Z0,0,.85);let at=Y0>.62?j0(At,$t,(Y0-.62)*2):j0(Ft,At,Y0*1.6);return j0(at,Ft,K0)},!0,!1,4.4,!0)}const ve=[[ie+.16,i+.011,ce+.3],[ie+.28,i+.011,ce+.42],[ie+.42,i+.011,ce+.46]];E0(e,ve,.017,8,Ft,!1,!0,3.6),E0(o,[ve[2],[ie+.46,i+.012,ce+.47]],.02,8,[.16,.13,.07],!1,!0);const ge=($,i0)=>!(Math.abs($-R)<.78&&Math.abs(i0-B)<1.12||Math.abs($-Se)<.46&&Math.abs(i0-Pe)<.4||Math.hypot($-f0,i0-z0)<.44||Math.hypot($-X0,i0-et)<.22||Math.hypot($-ht,i0-_t)<.22||Math.hypot($-Tt,i0-Kt)<.32||Math.abs($-y0)<.38&&Math.abs(i0-I0)<.26||Math.abs($-T)<.38&&Math.abs(i0-A)<.38),Ht=$=>{const i0=[[f0-.32,z0+.18,.34],[f0+.14,z0-.34,.3],[Se+.48,Pe+.14,.32],[Tt-.26,Kt+.28,.34],[R+.72,B+.85,.36],[f-.65,y+.85,.42]],[v0,k0,A0]=i0[$%i0.length];for(let b0=0;b0<14;b0++){const T0=p()*Math.PI*2,R0=(.25+Math.pow(p(),.85)*.85)*A0,M0=g0(v0+Math.cos(T0)*R0,f-1.88,f+1.88),W0=g0(k0+Math.sin(T0)*R0,y-1.88,y+1.88);if(ge(M0,W0))return[M0,W0]}return[f+.58+p()*.45,y+.2+p()*.35]},le=[[.14,.088,.05],[.095,.105,.08],[.12,.13,.14],[.19,.135,.072]],de=[[.21,.18,.14],[.18,.12,.07],[.19,.17,.13],[.15,.1,.068]],Ge=[[.14,.068,.022],[.07,.12,.055],[.2,.23,.2]];let We=0,eo=0;for(let $=0;$<36;$++){const[i0,v0]=Ht($),k0=p()*Math.PI*2;if($%3===0){const A0=U0(Ge[$/3%Ge.length|0],.14,p),b0=.021+$%2*.002;if($%6===3&&We<4)We++,c.addBottle(i0,i-.003,v0,b0,.114,.058,A0),We%2===1&&e.addCylinder(i0,i+.026,v0,b0*1.025,b0*1.025,.044,10,nt([.2,.17,.13]),2.8,!1,!1);else{const R0=Math.cos(k0),M0=Math.sin(k0),W0=i-.003+b0;E0(c,[[i0-R0*.078,W0,v0+M0*.078],[i0+R0*.022,W0,v0-M0*.022],[i0+R0*.052,i-.002+b0*.62,v0-M0*.052],[i0+R0*.092,i-.002+b0*.42,v0-M0*.092]],(Q0,Z0)=>Z0<=1?b0:Z0===2?b0*.46:b0*.36,10,A0,!1,!0),$%9===0&&E0(e,[[i0-R0*.044,W0,v0+M0*.044],[i0+R0*.006,W0,v0-M0*.006]],b0*1.025,10,nt([.18,.15,.11]),!1,!1,2.8)}}else{const A0=U0(le[$%le.length],.14,p),b0=U0(de[($+1)%de.length],.12,p),T0=(.029+$%3*.004)*.65,R0=(.086+$%4*.018)*.72,M0=eo<4&&$%7===2;M0&&eo++;const W0=$%2===0||p()<.55;!M0&&$%2===1?ro(o,i0,i-.003,v0,T0,R0,k0,A0,[.16,.13,.1],W0):$s(o,e,i0,i-.003,v0,T0,R0,k0,M0,W0,A0,b0)}}const Ue=$=>{const i0=$%10;if(i0<=2)return[f+e0(-1.9,1.88,p()),y-1.32-Math.pow(p(),.7)*.62];if(i0<=4){const v0=$%4;return v0===0?[R+e0(-.68,.68,p()),B+.88+p()*.3]:v0===1?[R+.56+p()*.28,B+e0(-.98,.96,p())]:v0===2?[R-.56-p()*.28,B+e0(-.96,.94,p())]:[R+e0(-.55,.55,p()),B+e0(-.85,.85,p())]}if(i0<=6){const v0=p()*Math.PI*2,k0=.39+Math.pow(p(),1.3)*.34;return[T+Math.cos(v0)*k0,A+Math.sin(v0)*k0]}return i0<=8?[i0===7||p()<.65?f+1.44+Math.pow(p(),.75)*.52:f-1.46-Math.pow(p(),.75)*.48,y+e0(-1.85,1.65,p())]:[Tt-.15+(p()-.5)*.55,Kt+(p()-.5)*.65]};for(let $=0;$<16;$++){const[i0,v0]=$<7?Ht($+2):Ue($);if(!ge(i0,v0))continue;const k0=U0($%3===0?[.2,.14,.08]:$%2===0?[.28,.25,.18]:[.3,.28,.23],.14,p);Ve(i0,i+.001,v0,.11+p()*.11,.14+p()*.12,p()*Math.PI*2,k0)}for(let $=0;$<12;$++){const[i0,v0]=Ue($*3);if(!ge(i0,v0))continue;const k0=p()*Math.PI*2,A0=.18+p()*.26;S0(t,[i0-Math.cos(k0)*A0,i+.005,v0-Math.sin(k0)*A0],[i0+Math.cos(k0)*A0,i+.005,v0+Math.sin(k0)*A0],.048+p()*.042,.018,U0($%2===0?V:I,.15,p),1.05)}const Rs=nt([.095,.048,.018]);for(let $=0;$<44;$++){const[i0,v0]=$<14?Ht($):Ue($);To(e,i0,i-5e-4,v0,.046+p()*.046,.028+p()*.026,p()*6.28,.003,U0(Rs,.22,p))}const Ws=[.5,.47,.42],Ls=[.3,.135,.085],Ns=[.24,.23,.21],Fs=[.15,.14,.13];for(let $=0;$<260;$++){const[i0,v0]=Ue($);if(Math.abs(i0-T)<.34&&Math.abs(v0-A)<.34||Math.hypot(i0-f0,v0-z0)<.34||Math.abs(i0-Se)<.42&&Math.abs(v0-Pe)<.36)continue;const k0=$%9,A0=k0===0?.095+p()*.045:k0<=3?.056+p()*.038:.03+p()*.026,b0=$%6,T0=b0===0||b0===3?U0(Ls,.18,p):b0===1?U0(Ns,.16,p):b0===2?U0(Fs,.16,p):U0(Ws,.18,p);Xe(s,i0,i-.015,v0,A0*(.78+p()*.72),.018+A0*(.38+p()*.52),A0*(.78+p()*.68),p()*6.28,p,T0,1.35,(p()-.5)*.22,(p()-.5)*.22)}for(let $=0;$<C.length;$++)C[$].setLightmap(M[$])}function na(t,e,o,a,n,s,r,i,h,x=1337){const u=e||t,v=t.lightmapEnabled,b=u.lightmapEnabled,m=o.lightmapEnabled,l=a.lightmapEnabled,d=zt(o,[.115,.072,.039]),S=zt(o,[.18,.114,.06]),c=zt(o,[.22,.14,.074]),g=Math.min(n,s),P=Math.max(n,s),w=Math.min(r,i),k=Math.max(r,i),V=Math.max(2,P-g),I=Math.max(2,k-w),F=(W,D,Y=0)=>W>-4.8-Y&&W<.1+Y&&D>2.2-Y&&D<10.6+Y,C=(W,D,Y,K)=>W+Y>-4.8&&W-Y<.1&&D+K>2.2&&D-K<10.6,M=(W,D)=>{if(!(W>g+.05&&W<P-.05&&D>w+.05&&D<k-.05)){const n0=W>=g-.58&&W<=P+.58&&D>=w-.58&&D<=k+.58;if(typeof h!="function"||h.length===1)return n0?.07:0;const a0=h(W,D),r0=typeof a0=="number"&&Number.isFinite(a0)?a0:a0&&typeof a0.y=="number"?a0.y:0;return r0>-.25?r0:n0?.07:0}if(typeof h!="function")return-1.5;const K=h.length===1?h(D):h(W,D);return typeof K=="number"&&Number.isFinite(K)?K:K&&typeof K.y=="number"&&Number.isFinite(K.y)?K.y:-1.5},p=(W,D,Y)=>Y<-1.12&&D<e0(g,P,.62)?[W[0]*.44,W[1]*.44,W[2]*.44]:W,f=It(x>>>0||1337),y=[{fx:.14,fz:.28,rx:1.7,rz:2.05},{fx:.84,fz:.58,rx:1.45,rz:1.85},{fx:.52,fz:.22,rx:1.35,rz:1.5},{fx:.76,fz:.28,rx:1.25,rz:1.45},{fx:.78,fz:.76,rx:1.35,rz:1.55},{fx:.75,fz:.88,rx:1.22,rz:1.3}],T=[];for(let W=0;W<y.length;W++){const D=y[W],Y=g0(e0(g,P,D.fx),g+D.rx*.82,P-D.rx*.82),K=g0(e0(w,k,D.fz),w+D.rz*.82,k-D.rz*.82);C(Y,K,D.rx*1.15,D.rz*1.15)||T.push({mx:Y,mz:K,rx:D.rx,rz:D.rz,phase:W*1.37})}t.setLightmap(!1),u.setLightmap(!1),o.setLightmap(!1),a.setLightmap(!1);const A=[.042,.026,.019],U=[.095,.042,.02],H=[.22,.62,.68],_=[.14,.42,.48],R=[.36,.7,.74],B=[.74,.72,.66],z=[.54,.51,.46],E=[.24,.21,.18],N=[.3,.14,.085];for(let W=0;W<T.length;W++){const D=T[W];for(let Y=0;Y<56;Y++){const K=Math.pow(f(),.78)*.98,n0=f()*Math.PI*2,a0=1+.18*Math.sin(n0*2+D.phase)+.12*Math.cos(n0*3-D.phase),r0=g0(D.mx+Math.cos(n0)*D.rx*K*a0,g+.25,P-.25),o0=g0(D.mz+Math.sin(n0)*D.rz*K*a0,w+.25,k-.25);if(F(r0,o0,.18))continue;const l0=M(r0,o0),p0=f()*Math.PI*2,w0=(f()-.5)*.26,Q=(f()-.5)*.26;if(Y%4===0){const L=.045+f()*.088,Z=.04+f()*.08,J=p(U0(Y%8===0?B:Y%12===4?H:_,.16,f),r0,l0);Go(t,r0,l0-.006,o0,L,Z,.016,p0,f,J,1.3,w0*.5,Q*.5)}else{const L=Y<12?.12+f()*.17:.055+f()*.12,Z=p(U0(Y%5===1?N:Y%3===0?z:E,.2,f),r0,l0),J=Y%3===2?u:t;Xe(J,r0,l0-.014-L*.1,o0,L*(.82+f()*.72),.016+L*(.38+f()*.54),L*(.82+f()*.68),p0,f,Z,1.25,w0*.45,Q*.45)}}}const X=(W,D,Y,K=.04)=>{if(F(W,D,.36))return;const n0=M(W,D)+.016,r0=Bt(W,n0,D,Y).toW,o0=.52;a.addBox(...r0(0,0,o0*.46),o0,.028,.044,A,1,Y,K),a.addBox(...r0(0,0,-o0*.46),o0,.028,.044,A,1,Y,K),a.addBox(...r0(o0*.46,0,0),.044,.028,o0,A,1,Y,K),a.addBox(...r0(-o0*.46,0,0),.044,.028,o0,A,1,Y,K);for(let l0=0;l0<8;l0++){const p0=e0(-o0*.36,o0*.36,l0/7);a.addBox(...r0(0,0,p0),o0-.07,.022,.022,l0%2===0?U:A,1,Y,K)}};X(e0(g,P,.72),e0(w,k,.8),.28,.05),X(e0(g,P,.64),e0(w,k,.44),-.45,-.04),X(e0(g,P,.28),e0(w,k,.18),.62,.03),X(e0(g,P,.42),e0(w,k,.36),-.82,.04),X(P+.95,e0(w,k,.52),.19,.01),X(g-.92,e0(w,k,.68),-.34,.01);{const W=g0(2.4,g+1.15,P-1.15),D=g0(2.2,w+1.25,k-1.25),Y=M(W,D),K=Bt(W,Y,D,.46),n0=1.22,a0=(C0,y0,I0)=>K.toW(C0*n0,y0*n0,I0*n0);for(const C0 of[-1,1]){const y0=C0*.31,I0=C0<0?-.11:0,F0=.34+I0*.45,Pt=[a0(y0,.34,.82),a0(y0,.34,.18),a0(y0,F0,-.22),a0(y0*1.04,F0+.26,-.52),a0(y0*.96,F0+.52,-.78)];E0(a,Pt,.021,7,C0>0?U:A,!1,!0),E0(a,[a0(y0,.02,.74),a0(y0*1.05,.18,.68),a0(y0,.34,.66)],.018,6,A,!1,!0),E0(a,[a0(y0+I0*.6,.02,-.26),a0(y0+I0*.3,Math.max(.08,F0*.5),-.2),a0(y0,F0,-.2)],.018,6,U,!1,!0),E0(a,[a0(y0,.34,.14),a0(y0*1.08,.5,.1),a0(y0*1.08,.51,-.34),a0(y0,F0+.16,-.4)],.016,6,A,!1,!0)}a.addTube(a0(-.3,.81,-.78),a0(.3,.86,-.78),.02,7,U),a.addTube(a0(-.31,.34,.82),a0(.31,.34,.82),.02,7,A),a.addTube(a0(-.31,.03,.74),a0(.31,.03,.74),.017,6,A);for(let C0=0;C0<9;C0++){const y0=C0/8;if(C0===4){S0(o,a0(-.3,.3,.05),a0(.16,.03,.08),.082,.016,c,.95);continue}const I0=e0(.72,-.68,y0),F0=I0<-.22,Pt=F0?(-.22-I0)/.56:0,G0=(F0?.29+Pt*.48:.33)-.025,Ct=(F0?.34+Pt*.5:.34)-.02;S0(o,a0(-.3,G0,I0),a0(0,(G0+Ct)*.5-.035,I0),.084,.016,C0%2===0?c:S,.95),S0(o,a0(0,(G0+Ct)*.5-.035,I0),a0(.3,Ct,I0),.084,.016,C0%2===0?c:S,.95)}const r0=[[.85,3.65,2.55,4.75,.19,.044,.04],[1.2,.65,3.15,.15,.17,.04,.09],[.35,1.95,1.65,3.35,.16,.038,.02]];for(const[C0,y0,I0,F0,Pt,G0,Ct]of r0){const Ut=g0(C0,g+.5,P-.5),Zt=g0(y0,w+.5,k-.5),Yt=g0(I0,g+.5,P-.5),Re=g0(F0,w+.5,k-.5);S0(o,[Ut,M(Ut,Zt)+.022,Zt],[Yt,M(Yt,Re)+.022+Ct,Re],Pt,G0,c,.95)}const o0=g0(3.2,g+.6,P-.6),l0=g0(5.4,w+.6,k-.6),p0=M(o0,l0),w0=.24,Q=Math.cos(w0),L=Math.sin(w0),Z=(C0,y0,I0)=>[o0+C0,p0+.068+y0*Q-I0*L,l0+y0*L+I0*Q],J=[.88,.85,.78],u0=[.54,.51,.45],s0=20,x0=[[.01,0],[.22,0],[.26,.1],[.31,.23],[.33,.235]].map(([C0,y0])=>Array.from({length:s0+1},(I0,F0)=>{const Pt=F0%s0/s0*Math.PI*2,G0=1+.03*Math.sin(Pt*3);return Z(Math.cos(Pt)*C0*G0,y0,Math.sin(Pt)*C0*G0)}));Lt(t,x0,J,1.4,!0,{closedU:!0}),Lt(t,x0.slice(0,4),u0,1.4,!1,{closedU:!0});const m0=Array.from({length:s0},(C0,y0)=>{const I0=y0/s0*Math.PI*2;return Z(Math.cos(I0)*.325,.235,Math.sin(I0)*.325)});E0(a,m0,.014,6,A,!0,!1);for(const C0 of[-1,1])E0(a,[Z(C0*.3,.18,-.07),Z(C0*.37,.19,0),Z(C0*.3,.18,.07)],.01,5,A,!1,!0);const B0=g0(1.6,g+.7,P-.7),N0=g0(6.2,w+.7,k-.7),G=M(B0,N0),j=12,q=16,c0=[];for(let C0=0;C0<=j;C0++){const y0=C0/j,I0=e0(0,Math.PI*.94,y0),F0=1-.48*Math.exp(-Math.pow((y0-.18)/.08,2)),Pt=[];for(let G0=0;G0<=q;G0++){const Ct=G0%q/q*Math.PI*2,Ut=1+.15*Math.sin(Ct*3+y0*5)+.09*Math.cos(Ct*5-y0*4),Zt=Math.sin(I0)*F0*Ut,Yt=G+.15*(.84+Math.cos(I0));Pt.push([B0+Math.cos(Ct)*.34*Zt+y0*.08,Math.max(G+.006,Yt),N0+Math.sin(Ct)*.26*Zt])}c0.push(Pt)}Lt(t,c0,(C0,y0)=>j0([.42,.36,.28],[.84,.76,.62],.5+.5*Math.sin(C0*Math.PI*6+y0*7)),1.6,!1,{closedU:!0});const d0=e0(g,P,.28),P0=e0(w,k,.42);if(!F(d0,P0,.45)){const C0=M(d0,P0),y0=Bt(d0,C0,P0,-.78).toW;for(const I0 of[-.24,.24])E0(a,[y0(I0,.02,-.38),y0(I0,.38,.02),y0(I0,.04,.44)],.015,6,A,!1,!0),E0(a,[y0(I0,.03,.26),y0(I0,.42,-.2)],.015,6,U,!1,!0);for(const I0 of[-.14,0,.14])S0(o,y0(-.24,.24-I0*.4,I0),y0(.24,.24-I0*.4,I0),.06,.015,d,.95)}const D0=e0(g,P,.71),V0=e0(w,k,.66);if(!F(D0,V0,.35)){const C0=M(D0,V0);ro(a,D0,C0,V0,.14,.28,1.15,[.16,.15,.14],[.22,.21,.19],!0)}}for(let W=0;W<6;W++){let D=e0(g+.85,P-.85,.14+W*.31%.74);const Y=e0(w+1.1,k-1.1,.16+W*.23%.76);if(F(D,Y,.68)&&(D=e0(.75,P-.85,W*.29%1)),F(D,Y,.68))continue;const K=M(D,Y)-.024,n0=f()*Math.PI*2;Xe(t,D,K,Y,.54+W%2*.16,.24+W%3*.05,.42+W%2*.14,n0,f,p(z,D,K));for(let a0=0;a0<3;a0++){const r0=n0+(a0-1)*.28;E0(a,[[D+Math.cos(r0)*.18,K+.12,Y+Math.sin(r0)*.18],[D+Math.cos(r0)*.42,K+.18+a0*.04,Y+Math.sin(r0)*.42],[D+Math.cos(r0+.25)*.62,K+.07+a0*.05,Y+Math.sin(r0+.25)*.62]],.0085,5,U,!1,!0)}}for(let W=0;W<34;W++){const D=W<23;let Y,K;if(D){for(let L=0;L<8&&(Y=e0(g+.8,P-.8,f()),K=e0(w+.9,k-.9,f()),!!F(Y,K,.85));L++);if(F(Y,K,.45))continue}else{const L=W%3;L===0?(Y=g-.75-f()*2.3,K=e0(w-2,k+2.5,f())):L===1?(Y=P+.75+f()*2.4,K=e0(w-2,k+2.5,f())):(Y=e0(g-2.2,P+2.2,f()),K=k+.85+f()*3.2)}const n0=f()*Math.PI*2,a0=.46+f()*.72,r0=Y-Math.cos(n0)*a0,o0=K-Math.sin(n0)*a0,l0=Y+Math.cos(n0)*a0,p0=K+Math.sin(n0)*a0;if(D&&(r0<g+.3||r0>P-.3||l0<g+.3||l0>P-.3||o0<w+.3||o0>k-.3||p0<w+.3||p0>k-.3||F(r0,o0,.15)||F(l0,p0,.15)||F((r0+l0)*.5,(o0+p0)*.5,.15)))continue;const w0=M(r0,o0)+.014,Q=M(l0,p0)+.014+(W%4===0?.045:0);S0(o,[r0,w0,o0],[l0,Q,p0],.095+f()*.065,.022+f()*.012,U0(D?d:S,.16,f),.95)}const O=448;for(let W=0;W<O;W++){const D=W<290;let Y,K;if(D){for(let o0=0;o0<8;o0++){const l0=f(),p0=f()<.42?l0<.5?.04+f()*.22:.74+f()*.22:.05+l0*.9;if(Y=g+p0*V,K=w+(.03+f()*.94)*I,!F(Y,K,.24))break}if(F(Y,K,.2))continue}else{const o0=W%5;o0===0?(Y=g-(.55+f()*3.1),K=e0(w-2.8,k+4.2,f())):o0===1?(Y=P+(.55+f()*3.6),K=e0(w-2.8,k+4.2,f())):o0===2?(Y=e0(g-2.8,P+3.2,f()),K=w-(.55+f()*3.2)):(Y=e0(g-3.2,P+3.6,f()),K=k+(.62+f()*4.4))}const n0=M(Y,K),a0=f()*Math.PI*2,r0=W%6;if(r0===0||D&&r0===1){const o0=.036+Math.pow(f(),1.35)*.115,l0=.032+Math.pow(f(),1.35)*.105,p0=p(W%7===0?B:W%3===0?H:W%3===1?_:R,Y,n0);Go(t,Y,n0-.006,K,o0,l0,.015,a0,f,U0(p0,.16,f),1.3,(f()-.5)*.08,(f()-.5)*.08)}else if(r0===5&&W%18===5){const o0=.24+f()*.42,l0=[Y-Math.cos(a0)*o0,n0+.011,K-Math.sin(a0)*o0],p0=[Y+Math.cos(a0)*o0,n0+.011,K+Math.sin(a0)*o0];if(D&&(F(l0[0],l0[2],.12)||F(p0[0],p0[2],.12)))continue;a.addTube(l0,p0,.015,6,f()<.5?A:U)}else if(r0===4&&!D)To(u,Y,n0-5e-4,K,.055+f()*.05,.032+f()*.028,a0,.003,U0([.26,.2,.13],.2,f));else{const o0=.042+Math.pow(f(),1.5)*.2,l0=D&&r0===2?u:t,p0=D&&n0<-1.12?-.022:-.01,w0=p(U0(r0===3?N:r0===2?E:z,.2,f),Y,n0);Xe(l0,Y,n0+p0,K,o0*(.8+f()*.72),.012+o0*(.38+f()*.52),o0*(.8+f()*.68),a0,f,w0,1.25,(f()-.5)*.18,(f()-.5)*.18)}}t.setLightmap(v),u.setLightmap(b),o.setLightmap(m),a.setLightmap(l)}const ps=[{id:"pool_main",name:"Vaulted Pool Hall",subtitle:"Blazing arched windows, parallel god-rays, dark mirror rainwater puddles & Dolphin mural",pos:[4.25,16.95],startY:0,eyeH:1.92,lookAt:[-2.1,.72,-7.8]},{id:"balcony_cabins",name:"Upper Cabin Gallery",subtitle:"Wrought-iron balustrade shadows, draped cloth, Dolphin mural & ajar oak louvered doors",pos:[8.8,-1.65],startY:3.85,eyeH:1.5,lookAt:[6.85,4.32,-19]},{id:"squatter_room",name:"Squatter Side Room",subtitle:"Shadowed rusted ORB pillar, flat chrome OMZ graffiti, Euro-pallet mattress & littered floor",pos:[-6.05,20.38],startY:0,eyeH:1.66,lookAt:[-6.32,.56,25.6]},{id:"pool_floor",name:"Empty Basin Floor",subtitle:"Down inside the wet tiled pool beside black rainwater mirrors & diagonal window shafts",pos:[1.8,7.6],startY:-1.42,eyeH:1.52,lookAt:[-5.8,3.6,-6.5]},{id:"diving_mural",name:"Diving Tower & Mural",subtitle:"Beneath the cantilevered 1930s Art Deco diving platform looking back down the vaulted hall",pos:[-4.2,-14.8],startY:0,eyeH:1.58,lookAt:[2,3,8.5]}];function Me(t){const e=g0((12.5-t)/24.5,0,1);return-1.28-(e<.55?e*.52:.286+Math.pow((e-.55)/.45,1.25)*.814)}function oe(t){const e=g0(t/10.55,-1,1);return 8.35+3.8*Math.sqrt(Math.max(0,1-e*e))}function Ko(t){const e=g0(t/10.5,-1,1);return 8.15+1.95*(1-e*e)}function De(t,e,o,a){for(let n=e;n<t.vCount;n++){const s=n*3;t.positions[s]=2*o-t.positions[s],t.positions[s+2]=2*a-t.positions[s+2],t.normals[s]=-t.normals[s],t.normals[s+2]=-t.normals[s+2]}}function Vt(t,e,o,a,n,s,r=.65){const i=o[0]-e[0],h=o[1]-e[1],x=o[2]-e[2],u=Math.hypot(i,h,x);if(u<1e-4)return;const v=i/u,b=h/u,m=x/u,l=Math.abs(b)<.92?[0,1,0]:[1,0,0];let d=l[1]*m-l[2]*b,S=l[2]*v-l[0]*m,c=l[0]*b-l[1]*v;const g=Math.hypot(d,S,c)||1;d/=g,S/=g,c/=g;const P=b*c-m*S,w=m*d-v*c,k=v*S-b*d,V=a*.5,I=n*.5,F=(H,_,R)=>[H[0]+d*(_*V)+P*(R*I),H[1]+S*(_*V)+w*(R*I),H[2]+c*(_*V)+k*(R*I)],C=F(e,-1,-1),M=F(e,1,-1),p=F(e,1,1),f=F(e,-1,1),y=F(o,-1,-1),T=F(o,1,-1),A=F(o,1,1),U=F(o,-1,1);t.addQuadPts(M,p,A,T,s,r,!1,!1),t.addQuadPts(f,C,y,U,s,r,!1,!1),t.addQuadPts(p,f,U,A,s,r,!1,!1),t.addQuadPts(C,M,T,y,s,r,!1,!1),t.addQuadPts(y,T,A,U,s,r,!1,!1),t.addQuadPts(M,C,f,p,s,r,!1,!1)}function ra(t,e,o,a,n,s=0){const r=t.lightmapEnabled,i=e.lightmapEnabled;t.setLightmap(!1),e.setLightmap(!1);const h=Math.cos(s),x=Math.sin(s),u=(m,l,d)=>[o+m*h+d*x,a+l,n-m*x+d*h],v=[.88,.76,.62],b=[.022,.02,.02];for(const m of[-.82,0,.82])e.addBox(...u(m,.22,-.18),.045,.44,.055,b,1,s),e.addBox(...u(m,.22,.18),.045,.44,.055,b,1,s),e.addBox(...u(m,.42,0),.045,.045,.44,b,1,s);for(let m=0;m<4;m++){const l=e0(-.17,.17,m/3);t.addBox(...u(0,.455,l),1.92,.032,.082,v,.75,s)}t.setLightmap(r),e.setLightmap(i)}function ia(t,e,o,a,n,s,r){const i=It(r),h=s*.5,x=[.016,.015,.015],u=[.036,.019,.012],v=t.lightmapEnabled;t.setLightmap(!1);const b=n-a;t.addBox(e,a+b*.5,o-h+.035,.09,b,.075,x,1),t.addBox(e,a+b*.5,o+h-.035,.09,b,.075,x,1),t.addBox(e,a+.035,o,.1,.07,s,u,1),t.addBox(e,n,o,.11,.088,s,x,1);const m=6,l=5;for(let g=1;g<m;g++){const P=o-h+g/m*s,w=g===2||g===4;t.addBox(e,a+b*.5,P,w?.07:.044,b,w?.05:.032,x,1)}for(let g=1;g<l;g++){const P=a+g/l*b;if(i()<.12){const w=s*.42,k=i()<.5?-1:1;t.addBox(e,P,o+k*(h-w*.5),.044,.032,w,u,1)}else t.addBox(e,P,o,.044,.032,s,x,1)}const d=14,S=h*.42;for(let g=0;g<d;g++){const P=g/d*Math.PI,w=(g+1)/d*Math.PI;Vt(t,[e,n+Math.sin(P)*h,o+Math.cos(P)*h],[e,n+Math.sin(w)*h,o+Math.cos(w)*h],.088,.068,x),Vt(t,[e,n+Math.sin(P)*S,o+Math.cos(P)*S],[e,n+Math.sin(w)*S,o+Math.cos(w)*S],.048,.034,x)}const c=10;for(let g=1;g<c;g++){const P=g/c*Math.PI,w=[e,n+Math.sin(P)*(S*.22),o+Math.cos(P)*(S*.22)],k=[e,n+Math.sin(P)*h,o+Math.cos(P)*h];Vt(t,w,k,.046,.032,g%3===0?u:x)}for(let g=0;g<6;g++){const P=g/6*Math.PI,w=(g+1)/6*Math.PI;Vt(t,[e,n+Math.sin(P)*.24,o+Math.cos(P)*.24],[e,n+Math.sin(w)*.24,o+Math.cos(w)*.24],.048,.036,x)}t.setLightmap(v)}function ca(t,e){const o=t.lightmapEnabled;t.setLightmap(!1);const a=[.018,.017,.016],n=[.038,.02,.013],s=12;for(let r=0;r<s;r++){const i=e0(-10.45,10.45,r/s),h=e0(-10.45,10.45,(r+1)/s),x=[i,oe(i)-.14,e],u=[h,oe(h)-.14,e],v=[i,Ko(i),e],b=[h,Ko(h),e];Vt(t,x,u,.16,.14,a),Vt(t,v,b,.14,.12,a),r>0&&Vt(t,v,x,.075,.075,r%3===0?n:a),r>0&&r<s-1&&(Vt(t,v,u,.062,.058,a),Vt(t,x,b,.062,.058,r%2===0?n:a))}for(const r of[-1,1])t.addBox(r*10.18,7.92,e,.56,.72,.24,n,1);t.setLightmap(o)}function la(t,e,o,a,n,s,r,i=[.54,.64,.44]){const h=Math.cos(r),x=Math.sin(r),u=n*.5,v=(m,l,d)=>[e+m*h+d*x,o+l,a-m*x+d*h],b=3;for(let m=0;m<b;m++){const l=m/b,d=(m+1)/b,S=Math.sin(l*2.5)*.07,c=Math.sin(d*2.5)*.07,g=-l*s,P=-d*s;t.addQuadUV(v(-u,P,c),v(u,P,c),v(u,g,S),v(-u,g,S),.04,1-d,.96,1-l,i)}}function da(t,e,o,a,n,s,r,i=[1.28,1.2,.92]){const h=Math.cos(r),x=Math.sin(r),u=n*.5,v=(b,m,l)=>[e+b*h+l*x,o+m,a-b*x+l*h];t.addQuadUV(v(-u,0,0),v(u,0,0),v(u,s,0),v(-u,s,0),.02,.02,.98,.98,i)}function ua(t,e,o,a,n){const s=[],r=[],i=[],h=[],v=[[-2.5,6.4,4.7,5.4,.3],[-1.1,.8,4.3,4.6,.3],[-1.4,-5.6,4.8,5.4,.34],[2,-1.8,2.2,3,.22],[-3.7,9.6,3,2.5,.25]];for(let m=0;m<=112;m++){const l=m/112,d=e0(o+.08,a-.08,l),S=Me(d);for(let c=0;c<=76;c++){const g=c/76,P=e0(t+.08,e-.08,g),w=.24*Math.sin(P*.85+d*.55)+.14*Math.cos(P*1.65-d*1.25)+.08*Math.sin(P*3.1-d*2.4);let k=0;for(const[C,M,p,f,y]of v){const T=Math.hypot((P-C)/p,(d-M)/f)+w*.34,A=g0(1-T,0,1),U=A*A*(3-2*A);k=Math.max(k,U*y)}const V=.03*Math.sin(P*.65+d*.34)+.02*Math.cos(P*1.2-d*.78),I=Math.max(0,n-(S+V)),F=g0(Math.min(I*.62,k*1.38),0,.34);s.push(P,n,d),r.push(F),i.push(0,0)}}const b=77;for(let m=0;m<112;m++)for(let l=0;l<76;l++){const d=m*b+l,S=d+1,c=d+b,g=c+1;r[d]<=.001&&r[S]<=.001&&r[c]<=.001&&r[g]<=.001||(h.push(d,c,S),h.push(S,c,g))}return{positions:new Float32Array(s),depths:new Float32Array(r),flows:new Float32Array(i),indices:new Uint32Array(h)}}function ha(t=1024){const e=new _0(!0),o=new _0(!0),a=new _0(!0),n=new _0(!0),s=new _0(!0),r=new _0(!0),i=new _0(!0),h=new _0(!0),x=new _0(!0),u=new _0(!1),v=new _0(!1),b=new _0(!1),m=new _0(!1),l=new _0(!1),d=new _0(!1),S=new _0(!1),c=new _0(!1),g=new _0(!1),P=new _0(!1),w=new _0(!1),k=new _0(!1),V=new _0(!1),I=[],F=[],C=(h0,f0,z0,L0,X0=-3,et=14)=>{I.push({x0:Math.min(h0,f0),x1:Math.max(h0,f0),z0:Math.min(z0,L0),z1:Math.max(z0,L0),minY:X0,maxY:et})},M=-10.5,p=10.5,f=-19,y=19,T=7.35,A=3.85,U=8.45,H=-6.2,_=4.8,R=-12,B=12.5,z=-1.16,E=-9.8,N=-2,X=19.4,O=25.6,W=3.72,D=-6,Y=23,K=It(193607),n0=[.6,.58,.54];o.addBox(-8.35,-.15,0,4.3,.3,38,n0,.44),o.addBox(7.65,-.15,0,5.7,.3,38,n0,.44),o.addBox(-.7,-.15,-15.5,11,.3,7,n0,.44),o.addBox(-.7,-.15,15.75,11,.3,6.5,n0,.44);const a0=[.68,.67,.64],r0=.56,o0=.07;o.addBox(-.7,o0*.5,B+r0*.5,12.12,o0,r0,a0,.72),o.addBox(-.7,o0*.5,R-r0*.5,12.12,o0,r0,a0,.72),o.addBox(H-r0*.5,o0*.5,.25,r0,o0,24.5,a0,.72),o.addBox(_+r0*.5,o0*.5,.25,r0,o0,24.5,a0,.72),s.addBox(-.7,.008,B+r0+.12,12.3,.016,.22,[.26,.44,.44],1.1),s.addBox(-.7,.008,R-r0-.12,12.3,.016,.22,[.26,.44,.44],1.1),s.addBox(H-r0-.12,.008,.25,.22,.016,25.6,[.26,.44,.44],1.1),s.addBox(_+r0+.12,.008,.25,.22,.016,25.6,[.26,.44,.44],1.1);const l0=[.56,.65,.64],p0=[.52,.62,.6],w0=8;for(let h0=0;h0<w0;h0++){const f0=e0(R,B,h0/w0),z0=e0(R,B,(h0+1)/w0),L0=Me(f0),X0=Me(z0);e.addQuadPts([H,X0,z0],[_,X0,z0],[_,L0,f0],[H,L0,f0],l0,.52),e.addQuadPts([H,L0,f0],[H,X0,z0],[H,0,z0],[H,0,f0],p0,.55,!0),e.addQuadPts([_,X0,z0],[_,L0,f0],[_,0,f0],[_,0,z0],p0,.55,!0)}const Q=Me(R),L=Me(B);e.addQuadPts([H,Q,R],[_,Q,R],[_,0,R],[H,0,R],p0,.55),e.addQuadPts([_,L,B],[H,L,B],[H,0,B],[_,0,B],p0,.55),s.setLightmap(!1);for(const h0 of[-4.1,-1.9,.3,2.5])for(let f0=0;f0<w0;f0++){const z0=e0(R+1.6,B-1.6,f0/w0),L0=e0(R+1.6,B-1.6,(f0+1)/w0),X0=Me(z0)+.012,et=Me(L0)+.012;s.addQuadPts([h0-.11,et,L0],[h0+.11,et,L0],[h0+.11,X0,z0],[h0-.11,X0,z0],[.16,.32,.34],.8,!1,!1)}s.addQuadPts([H+.014,-.34,R],[H+.014,-.34,B],[H+.014,-.04,B],[H+.014,-.04,R],[.24,.44,.44],.9,!0,!1),s.addQuadPts([_-.014,-.34,B],[_-.014,-.34,R],[_-.014,-.04,R],[_-.014,-.04,B],[.24,.44,.44],.9,!0,!1),s.addQuadPts([H,-.34,R+.014],[_,-.34,R+.014],[_,-.04,R+.014],[H,-.04,R+.014],[.24,.44,.44],.9,!1,!1),s.addQuadPts([_,-.34,B-.014],[H,-.34,B-.014],[H,-.04,B-.014],[_,-.04,B-.014],[.24,.44,.44],.9,!1,!1),s.setLightmap(!0);const Z=5;for(let h0=0;h0<Z;h0++){const f0=e0(-.18,L+.12,h0/(Z-1)),z0=B-.22-h0*.34,L0=f0-L+.05;L0>.04&&e.addBox(3.45,L+L0*.5,z0,2.4,L0,.36,l0,.75)}const J=[[-3.6,-4.8,1.9,1.7,101],[-4.1,-9,1.8,1.6,202],[2.2,4.4,1.6,1.4,303],[1.8,-2.4,1.7,1.5,404]];o.setLightmap(!1),e.setLightmap(!1),r.setLightmap(!1);for(const[h0,f0,z0,L0,X0]of J){const et=It(X0*31+7);for(let ht=0;ht<34;ht++){const _t=et()*Math.PI*2,Tt=Math.pow(et(),.72)*.96,Kt=h0+Math.cos(_t)*z0*Tt,ke=f0+Math.sin(_t)*L0*Tt,me=(1-Tt*Tt)*.14,ie=Me(ke)+me*.65-.012,ce=.1+et()*.36,At=.03+et()*.11,Ft=.09+et()*.32,$t=et()*Math.PI*2,ve=(et()-.5)*.62,ge=(et()-.5)*.62;if(ht%3===0)e.addBox(Kt,ie+At*.3,ke,ce*.85,At*.38,Ft*.85,[.3,.42,.42],1.1,$t,ve,ge);else if(ht%4===0)r.addBox(Kt,ie+At*.32,ke,ce*1.15,At*.55,Ft*1.1,[.22,.21,.19],1,$t,ve*.4,ge*.4);else{const Ht=.22+et()*.22;o.addBox(Kt,ie+At*.36,ke,ce,At,Ft,[Ht,Ht*.97,Ht*.94],.95,$t,ve,ge)}}}o.setLightmap(!0),e.setLightmap(!0),r.setLightmap(!0);const u0=[.46,.45,.43],s0=[.34,.35,.35],x0=[-13.75,-8.25,-2.75,2.75,8.25,13.75],m0=5.5,B0=3.2,N0=1.18,G=5.85,j=B0*.5;a.addBox(M-.32,(N0+.08)*.5,0,.72,N0+.08,38.4,s0,.42),s.addBox(M+.02,.56,0,.08,1.12,38,[.3,.48,.48],.72),o.addBox(M-.22,1.16,0,.78,.32,38.4,[.3,.3,.29],.55),a.addBox(M-.32,(U+.6)*.5,-17.75,.66,U+.6,2.5,u0,.38),a.addBox(M-.32,(U+.6)*.5,17.75,.66,U+.6,2.5,u0,.38);for(let h0=0;h0<x0.length;h0++){const f0=x0[h0];if(a.addArchWall(M-.32,N0,f0,m0,U+.35-N0,.66,B0,G-N0,j,Math.PI*.5,u0,.38,!1,14),ia(v,M-.24,f0,N0+.08,G,B0-.06,5100+h0*73),h0<x0.length-1){const z0=f0+m0*.5;a.addBox(M+.14,4.75,z0,.34,7.1,.88,[.44,.43,.41],.48),o.addBox(M+.18,8.22,z0,.44,.34,1.06,[.48,.47,.44],.6)}(h0===1||h0===2||h0===3||h0===4)&&la(w,M+.16,G+1.45,f0-1.42,.72,2.8+h0%2*.85,Math.PI*.5+.12,[.18,.24,.15])}a.addBox(M-.05,U+.1,0,1.05,.65,38.4,[.42,.41,.39],.45),C(M-.9,M+.12,f,y),r.setLightmap(!1),r.addBox(-28,-.35,0,34,.3,62,[.16,.19,.14],.22),r.setLightmap(!0);for(let h0=0;h0<6;h0++){const f0=e0(-16.5,15.5,h0/5)+(K()-.5)*1.4;da(P,-18.8-h0%2*2.6,-.4,f0,7.4,9.6+K()*1.4,Math.PI*.5+(K()-.5)*.25,[1.14,1.08,.84])}const q=12;for(let h0=0;h0<q;h0++){const f0=e0(M,p,h0/q),z0=e0(M,p,(h0+1)/q),L0=(f0+z0)*.5,X0=oe(L0)+.25;L0>-1.7&&L0<.9?(a.addBox(L0,(X0+2.55)*.5,f-.32,z0-f0+.08,X0-2.55,.68,u0,.36),a.addBox(L0,1.32,f-1.55,z0-f0+.08,2.95,.28,[.08,.08,.09],.4)):a.addBox(L0,X0*.5,f-.32,z0-f0+.08,X0,.68,u0,.36);const et=L0>-7.8&&L0<-5,ht=Math.abs(L0)<4.5;et?a.addBox(L0,(X0+2.75)*.5,y+.32,z0-f0+.04,X0-2.75,.66,s0,.36):ht?(a.addBox(L0,3.2,y+.32,z0-f0+.04,6.4,.66,s0,.36),X0>9.1&&a.addBox(L0,(X0+9.1)*.5,y+.32,z0-f0+.04,X0-9.1,.66,s0,.36)):a.addBox(L0,X0*.5,y+.32,z0-f0+.04,X0,.66,s0,.36)}a.addBox(-.4,2.72,f-.92,3.2,.32,1.85,[.08,.08,.09],.4),a.addBox(-1.9,1.35,f-.92,.32,2.9,1.85,[.08,.08,.09],.4),a.addBox(1.1,1.35,f-.92,.32,2.9,1.85,[.08,.08,.09],.4),v.addWindowMullionGrid(0,6.4,y+.15,9,2.7,.048,7,3,0,[.018,.017,.016],777),s.addBox(-5.8,.58,f+.03,8.6,1.16,.06,[.34,.52,.5],.72),s.addBox(5.6,.58,f+.03,9.4,1.16,.06,[.34,.52,.5],.72),s.addBox(2.8,.58,y-.03,15.2,1.16,.06,[.34,.52,.5],.72);const c0=-6.25,d0=5.55,P0=3.85,D0=10.15,V0=f+.06;i.addQuadUV([c0,P0,V0],[d0,P0,V0],[d0,D0,V0],[c0,D0,V0],.01,.01,.99,.99,[.92,.88,.82]),o.addBox((c0+d0)*.5,P0-.09,V0+.04,d0-c0+.36,.18,.14,[.46,.44,.4],.6),o.addBox((c0+d0)*.5,D0+.09,V0+.04,d0-c0+.36,.18,.14,[.46,.44,.4],.6),o.addBox(c0-.09,(P0+D0)*.5,V0+.04,.18,D0-P0,.14,[.46,.44,.4],.6),o.addBox(d0+.09,(P0+D0)*.5,V0+.04,.18,D0-P0,.14,[.46,.44,.4],.6),k.addQuadUV([2.4,2.05,f+.07],[3.55,2.05,f+.07],[3.55,2.95,f+.07],[2.4,2.95,f+.07],.01,.01,.49,.49,[.68,.68,.66]),k.addQuadUV([1.2,2.3,y-.07],[-.4,2.3,y-.07],[-.4,3.6,y-.07],[1.2,3.6,y-.07],.01,.51,.49,.99,[.74,.74,.72]),k.addQuadUV([T+.6,A+2.1,y-.07],[T+1.8,A+2.1,y-.07],[T+1.8,A+3.1,y-.07],[T+.6,A+3.1,y-.07],.51,.01,.99,.49,[.72,.72,.7],!0),C(M,p,f-.8,f+.15),C(M,-7.85,y-.15,y+.65),C(-4.95,p,y-.15,y+.65);const C0=[-16.5,-11,-5.5,0,5.5,11,16.5];for(const h0 of C0)ca(v,h0);const y0=new Set(["0_1","0_2","1_1","1_2","3_0","4_0"]),I0=12,F0=[.13,.14,.17],Pt=[-19.2,-16.5,-11,-5.5,0,5.5,11,16.5,19.2];for(let h0=0;h0<Pt.length-1;h0++){const f0=Pt[h0],z0=Pt[h0+1],L0=h0-1;for(let X0=0;X0<I0;X0++){const et=e0(M-.35,p+.35,X0/I0),ht=e0(M-.35,p+.35,(X0+1)/I0),_t=oe(et),Tt=oe(ht),Kt=`${L0}_${X0}`;if(y0.has(Kt)){const ie=L0===0?.56:X0===0?.18:.05,ce=L0===0||L0===1?.04:X0===0?.24:.16,At=e0(f0,z0,ie),Ft=e0(f0,z0,1-ce);n.addQuadPts([et,_t,f0],[ht,Tt,f0],[ht,Tt,At],[et,_t,At],F0,.35,!0),n.addQuadPts([et,_t,Ft],[ht,Tt,Ft],[ht,Tt,z0],[et,_t,z0],F0,.35,!0);const $t=It(L0*911+X0*173+42);n.setLightmap(!1);for(let Ht=0;Ht<5;Ht++){const le=e0(et,ht,Ht/5),de=e0(et,ht,(Ht+1)/5),Ge=oe(le),We=oe(de),eo=(.04+$t()*.24)*(Ft-At),Ue=(.04+$t()*.22)*(Ft-At);n.addQuadPts([le,Ge,At],[de,We,At],[de,We,At+eo],[le,Ge,At+eo*.72],F0,.45,!0),n.addQuadPts([le,Ge,Ft-Ue*.75],[de,We,Ft-Ue],[de,We,Ft],[le,Ge,Ft],F0,.45,!0)}n.setLightmap(!0),v.setLightmap(!1);const ve=e0(et,ht,.38+$t()*.26),ge=oe(ve);Vt(v,[ve,ge-.03,At],[ve+($t()-.5)*.24,ge-.05,e0(At,Ft,.72+$t()*.28)],.052,.052,[.018,.018,.02]);for(let Ht=1;Ht<=2;Ht++){const le=e0(At,Ft,Ht/3+($t()-.5)*.08),de=e0(et,ht,.65+$t()*.35);Vt(v,[et,_t-.04,le],[de,oe(de)-.06,le+($t()-.5)*.1],.046,.046,[.016,.016,.018])}continue}const ke=.84+.3*((h0*7+X0*13)%5/4),me=[F0[0]*ke,F0[1]*ke,F0[2]*ke];n.addQuadPts([et,_t,f0],[ht,Tt,f0],[ht,Tt,z0],[et,_t,z0],me,.32,!0),n.addQuadPts([et,_t+.18,z0],[ht,Tt+.18,z0],[ht,Tt+.18,f0],[et,_t+.18,f0],[.11,.12,.14],.35,!0)}v.setLightmap(!1);for(const X0 of[.33,.67]){const et=e0(f0,z0,X0);for(let ht=0;ht<I0;ht++){const _t=`${L0}_${ht}`;if(y0.has(_t))continue;const Tt=e0(M,p,ht/I0),Kt=e0(M,p,(ht+1)/I0);Vt(v,[Tt,oe(Tt)-.08,et],[Kt,oe(Kt)-.08,et],.075,.095,[.016,.018,.022])}}}v.setLightmap(!1);for(const h0 of[-8.8,-6.2,-3.4,0,3.4,6.2,8.8]){const f0=oe(h0)-.12;v.addBox(h0,f0,0,.11,.14,38,[.016,.018,.022],.6)}const G0=13,Ct=18;o.addBox(9.95,A-.14,-3.1,5.4,.3,32,[.62,.59,.54],.54),o.addBox(7.72,A-.14,15.6,.75,.3,5.6,[.62,.59,.54],.54),o.addBox(9.95,A-.14,18.4,5.4,.3,1.2,[.62,.59,.54],.54),a.addBox(T+.04,A-.22,0,.32,.44,38,[.48,.45,.4],.5);const Ut=18;for(let h0=0;h0<Ut;h0++){const f0=e0(.11,A-.1,h0/(Ut-1)),z0=e0(G0,Ct,h0/(Ut-1));o.addBox(9.2,f0-.1,z0,2.1,.22,.34,[.54,.52,.48],.6)}a.addBox(8.12,A*.45,15.5,.16,A*.9,5.2,s0,.5),Vt(v,[8.14,.95,G0],[8.14,A+.98,Ct],.055,.055,[.02,.018,.016]);const Zt=[-16.5,-11,-5.5,0,5.5,11,16.5];for(let h0=0;h0<Zt.length;h0++){const f0=Zt[h0];s.addBox(T,.68,f0,.56,1.36,.56,[.36,.56,.54],.8),o.addBox(T,1.4,f0,.62,.09,.62,[.46,.44,.4],.75),a.addBox(T,2.52,f0,.48,2.16,.48,u0,.55),o.addBox(T,3.68,f0,.64,.22,.64,[.56,.5,.4],.75),o.addBox(T,A+.14,f0,.58,.28,.58,[.56,.48,.38],.75),s.addBox(T,A+1.56,f0,.48,2.56,.48,[.38,.58,.55],.78);for(const z0 of[-.24,.24])for(const L0 of[-.24,.24])v.addBox(T+z0,A+1.56,f0+L0,.045,2.56,.045,[.016,.018,.017],1);if(o.addBox(T,A+2.92,f0,.56,.16,.56,[.7,.56,.38],.75),o.addBox(T,A+3.12,f0,.68,.24,.68,[.78,.62,.42],.75),a.addBox(T,A+4.1,f0,.5,1.85,.5,u0,.5),C(T-.32,T+.32,f0-.32,f0+.32,0,9),h0<Zt.length-1){const z0=(f0+Zt[h0+1])*.5;a.addArchWall(T,A+2.25,z0,5.5,U+1.05-(A+2.25),.44,4.95,.82,1.15,Math.PI*.5,u0,.42,!1,10)}}for(let h0=0;h0<Zt.length-1;h0++)ea(v,T,Zt[h0]+.28,T,Zt[h0+1]-.28,A,1.04);C(T-.25,T+.22,f,y,A-.1,A+2),$o(l,T,A+1.04,-2.65,1.15,.86,.74,Math.PI*.5),$o(l,T,A+1.04,7.85,1.2,.8,.68,Math.PI*.5),a.addBox(12.35,A+2.9,0,.56,6.45,38.8,s0,.45),a.addBox(10.35,A+3.85,0,.46,2.65,38.6,[.4,.37,.33],.48),n.addBox(10,U+.12,0,5.6,.34,38.8,F0,.45),o.addBox(11.35,A-.12,-2,2.6,.28,30,[.22,.2,.18],.6),n.addBox(10.22,A+2.52,-2.2,.26,.68,27.2,[.55,.5,.44],.95);const Yt=10.18,Re=2.65,Bo=-14.2,te=[.84,.8,.74],ee=[Math.PI*.5+.18,Math.PI*.5+.92,Math.PI*.5+.08,Math.PI*.5+1.38,Math.PI*.5+1.32,Math.PI*.5+.42,Math.PI*.5+.68,Math.PI*.5+1.32,Math.PI*.5+1.04];n.addBox(Yt,A+2.38,-2.2,.18,.58,26.8,te,.95),n.addBox(Yt-.07,A+2.11,-2.2,.08,.1,26.8,[.64,.59,.52],.95);for(let h0=0;h0<9;h0++){const f0=Bo+h0*Re,z0=f0-Re*.5;n.addBox(11.18,A+1.32,z0,2.15,2.74,.12,te,.95),n.addBox(Yt,A+1.08,f0-.88,.16,2.28,.92,te,.95),n.addBox(Yt,A+1.08,f0+.88,.16,2.28,.92,te,.95),n.addBox(Yt+.02,A-.01,f0,.18,.04,1,[.46,.42,.36],.95),n.addBox(11.65,A+.46,f0,.42,.06,1.5,[.68,.64,.58],.95);const L0=f0+.43;h0!==4&&Lo(n,v,Yt-.04,A,L0,.86,2.08,ee[h0])}n.addBox(11.18,A+1.32,Bo+8.5*Re,2.15,2.74,.12,te,.95),C(Yt-.06,12.6,f,12.4,A-.1,A+3),Lo(n,v,9.85,A,-3.15,.88,2.08,Math.PI*.5+.38,.3),n.setLightmap(!1),Vt(n,[T+.82,A+.01,-5.85],[T+.24,A+2.86,-5.66],.2,.055,[.84,.78,.7]),n.setLightmap(!0),oa(n,l,S,o,T+.35,Yt-.35,-11,9.5,A,3901),v.setLightmap(!1);const Se=5.45,Pe=8.45,re=-6.8;for(let h0=0;h0<28;h0++){const f0=h0/28*Math.PI*2*1.9,z0=(h0+1)/28*Math.PI*2*1.9,L0=[Se+Math.cos(f0)*.44,Pe-.55+Math.sin(f0)*.58,re+(h0/28-.5)*.18],X0=[Se+Math.cos(z0)*.44,Pe-.55+Math.sin(z0)*.58,re+((h0+1)/28-.5)*.18];Vt(v,L0,X0,.02,.02,[.012,.012,.014])}Vt(v,[Se+.35,Pe-.72,re+.08],[Se+.52,Pe-1.95,re+.12],.018,.018,[.012,.012,.014]),a.addBox(p+.24,A*.5,0,.48,A,38,s0,.38);for(let h0=0;h0<8;h0++){const f0=-15.5+h0*3.1;Lo(n,v,p-.04,0,f0+.42,.84,2.04,Math.PI*.5+(h0%2===0?.22:.65))}for(const h0 of[-8.2,-1.6,5.2,10.6])ra(n,v,6.28,0,h0,Math.PI*.5);C(p-.05,p+.5,f,y,0,A-.1),o.addBox((E+N)*.5,-.15,(X+O)*.5,N-E+.6,.3,O-X+.8,[.56,.54,.5],.58);const lo=[.22,.23,.25];a.addBox(-5.9,W+.14,21.5,8.8,.28,4.65,lo,.45),a.addBox(-4.6,W+.14,24.2,5.5,.28,1.05,lo,.45),a.addBox(-5.9,W+.14,25.75,8.8,.28,2.3,lo,.45);const O0=[.2,.2,.21];a.addBox(-9.68,W+.14,23.84,.44,.24,.3,O0,.55,.48),a.addBox(-7.42,W+.14,23.85,.48,.24,.32,O0,.55,-.46),a.addBox(-9.66,W+.14,24.56,.46,.24,.3,O0,.55,-.5),a.addBox(-7.4,W+.14,24.55,.46,.24,.32,O0,.55,.44),v.setLightmap(!1),v.addBox(-5.9,W-.1,O-.32,7.2,.045,.045,[.015,.015,.016],1);for(let h0=0;h0<16;h0++){const f0=h0/16,z0=(h0+1)/16,L0=[e0(-6.8,-5.8,f0),W-.1-Math.sin(f0*Math.PI)*1.12,O-.38],X0=[e0(-6.8,-5.8,z0),W-.1-Math.sin(z0*Math.PI)*1.12,O-.38];Vt(v,L0,X0,.016,.016,[.01,.01,.012])}a.addBox(-2.15,W*.5,O+.18,.42,W,.36,s0,.45),a.addBox(-2.98,3.1,O+.18,1.35,1.28,.36,s0,.45);const Ce=[.04,.04,.05];a.addBox(-2.98,1.35,O+1.85,2,2.85,.32,Ce,.5),a.addBox(-2.98,2.68,O+.96,2,.3,2.05,Ce,.5),o.addBox(-2.98,-.15,O+.96,2,.3,2.05,Ce,.5),a.addBox(-2.12,1.35,O+.96,.3,2.85,2.05,Ce,.5),a.addBox(-3.84,1.35,O+.96,.3,2.85,2.05,Ce,.5),v.addBox(-2.34,1.22,O,.08,2.46,.14,[.018,.018,.018],1),v.addBox(-3.62,1.22,O,.08,2.46,.14,[.018,.018,.018],1),v.addBox(-2.98,2.46,O,1.34,.08,.14,[.018,.018,.018],1),a.addBox(-5.95,W*.5,O+.2,4.65,W,.34,s0,.45),h.addQuadUV([-3.65,0,O-.01],[-8.25,0,O-.01],[-8.25,W-.04,O-.01],[-3.65,W-.04,O-.01],.01,.01,.99,.99,[.54,.53,.52]),a.addBox(-8.95,3.1,O+.18,1.52,1.28,.36,s0,.45),a.addBox(-9.65,W*.5,O+.18,.36,W,.36,s0,.45),v.addBox(-8.27,1.22,O,.09,2.46,.16,[.014,.02,.02],1),v.addBox(-9.43,1.22,O,.09,2.46,.16,[.014,.02,.02],1),v.addBox(-8.85,2.46,O,1.24,.09,.16,[.014,.02,.02],1),k.addQuadUV([-8.48,2.66,O-.04],[-9.18,2.66,O-.04],[-9.18,3.24,O-.04],[-8.48,3.24,O-.04],.51,.51,.99,.99,[.68,.7,.72]);const Qt=[.1,.11,.13];o.addBox(-8.85,-.15,27.2,2.9,.3,3.4,Qt,.6),a.addBox(-8.85,W+.12,27.2,2.9,.24,3.4,Qt,.5),a.addBox(-7.55,W*.5,27.2,.28,W,3.4,Qt,.5),a.addBox(-10.15,.68,27.2,.28,1.36,3.4,Qt,.5),a.addBox(-10.15,3.1,27.2,.28,1.32,3.4,Qt,.5),a.addBox(-10.15,W*.5,26.25,.28,W,1.5,Qt,.5),a.addBox(-10.15,W*.5,28.58,.28,W,.76,Qt,.5),v.addWindowMullionGrid(-10.1,1.35,27.6,1.2,1.1,.048,3,2,Math.PI*.5,[.014,.015,.016],413),s.addBox(-8.85,.62,28.8,2.8,1.24,.24,[.12,.22,.24],.8),a.addBox(-8.85,2.48,28.8,2.8,2.48,.24,Qt,.5),a.addBox(N+.18,W*.5,(X+O)*.5,.36,W,O-X+.4,[.36,.35,.33],.42),a.addBox(E-.18,.36,(X+O)*.5,.36,.72,O-X+.4,s0,.45),a.addBox(E-.18,3.12,21.5,.36,1.2,4.65,s0,.45),a.addBox(E-.18,W*.5,19.55,.36,W,.52,s0,.45),a.addBox(E-.18,W*.5,23.51,.36,W,.62,s0,.45),a.addBox(E-.18,1.52,24.21,.36,3.05,.8,s0,.45),a.addBox(E-.18,W*.5,25.24,.36,W,1.32,s0,.45),v.addBox(E-.05,.74,21.5,.06,.06,3.4,[.015,.015,.016],1),v.addBox(E-.05,2.52,21.5,.06,.06,3.4,[.015,.015,.016],1),v.addBox(E-.05,1.63,19.82,.06,1.8,.06,[.015,.015,.016],1),v.addBox(E-.05,1.63,23.2,.06,1.8,.06,[.015,.015,.016],1),a.addBox(-14.8,.9,22.8,.4,1.8,10.5,[.16,.16,.16],.38),a.addBox(-9.1,W*.5,19.3,1.6,W,.42,s0,.45),a.addBox(-3.5,W*.5,19.3,3.1,W,.42,s0,.45);const Dt=-5.06,Rt=22.85;s.addBox(Dt,.44,Rt,.6,.88,.6,[.13,.21,.2],.88),o.addBox(Dt,.91,Rt,.64,.08,.64,[.18,.21,.2],.9),x.addBox(Dt,2.34,Rt,.56,W-.94,.56,[.64,.58,.52],.78),V.addQuadUV([Dt+.278,1.98,Rt-.29],[Dt-.278,1.98,Rt-.29],[Dt-.278,3.08,Rt-.29],[Dt+.278,3.08,Rt-.29],.04,.08,.96,.92,[.36,.34,.32]),V.addQuadUV([Dt+.278,1,Rt-.291],[Dt-.278,1,Rt-.291],[Dt-.278,1.94,Rt-.291],[Dt+.278,1.94,Rt-.291],.12,.04,.88,.62,[.44,.26,.22]),V.addQuadUV([Dt-.29,1.85,Rt-.278],[Dt-.29,1.85,Rt+.278],[Dt-.29,3.05,Rt+.278],[Dt-.29,3.05,Rt-.278],.04,.06,.96,.94,[.32,.3,.28]),C(Dt-.36,Dt+.36,Rt-.36,Rt+.36,0,W),C(E-.4,E+.15,X,O,0,W),C(N-.15,N+.4,X,O,0,W),C(E,N,O-.15,O+.4,0,W);const q0={wood:n.vCount,cloth:l.vCount,iron:v.vCount,clutter:S.vCount,glass:c.vCount,deck:o.vCount,mattress:u.vCount,cardboard:d.vCount,rust:m.vCount};aa(n,l,v,S,c,o,D,0,Y,u,d,m),De(n,q0.wood,D,Y),De(l,q0.cloth,D,Y),De(v,q0.iron,D,Y),De(S,q0.clutter,D,Y),De(c,q0.glass,D,Y),De(o,q0.deck,D,Y),De(u,q0.mattress,D,Y),De(d,q0.cardboard,D,Y),De(m,q0.rust,D,Y),ta(l,v,o,n,2.05,0,14.15,-.35),Wo(m,o,2.55,0,B,1.32,0,-1),Wo(m,o,H,0,8.6,1.48,1,0),Wo(m,o,_,0,4.8,1.66,-1,0),Ks(n,v,l,-7.55,0,4.65,Math.PI*.5+.16),C(-8.35,-6.8,3.85,5.45,0,3.1),Js(o,v,-.7,0,-13.55,0),C(-1.65,.25,-16.4,-12.6,0,3.5),sa(l,v,g,20.6,36,[8.45,10.6],C0),na(o,r,n,v,H,_,R,B,Me,1936),V.addQuadUV([_-.02,-1.25,2.4],[_-.02,-1.25,-.4],[_-.02,-.18,-.4],[_-.02,-.18,2.4],.04,.04,.96,.96,[.58,.58,.56]);const ut=ua(H,_,R,B,z),tt={minX:-10.1,maxX:10.2,minZ:-18.5,maxZ:25.3};function to(h0,f0,z0=0){if(h0>=8.15&&h0<=10.35&&f0>=G0-.25&&f0<=Ct+.3){const L0=g0((f0-G0)/(Ct-G0),0,1);return{y:e0(0,A,L0),surface:"stone"}}if(z0>2.2&&h0>=T-.15&&h0<=10.35&&f0<=18.8)return{y:A,surface:"stone"};if(f0>19)return{y:0,surface:"gravel"};if(h0>H+.12&&h0<_-.12&&f0>R+.12&&f0<B-.12){const L0=Me(f0),X0=L0<z+.04;return{y:L0,surface:X0?"water":"tile"}}return{y:0,surface:"stone"}}function pe(h0,f0){return{y:0,nx:0,ny:1,nz:0}}const Ve=[{key:"pool_tile",arrays:e.toArrays(),material:"pool_tile",bakeAlbedo:[.22,.31,.31],castShadow:!0,isFloor:!0},{key:"deck",arrays:o.toArrays(),material:"deck",bakeAlbedo:[.36,.35,.32],castShadow:!0,isFloor:!0},{key:"plaster",arrays:a.toArrays(),material:"piscine_plaster",bakeAlbedo:[.28,.28,.27],castShadow:!0},{key:"wood",arrays:n.toArrays(),material:"wood",bakeAlbedo:[.2,.15,.11],castShadow:!0},{key:"teal_tile",arrays:s.toArrays(),material:"teal_tile",bakeAlbedo:[.09,.24,.25],castShadow:!0},{key:"mud",arrays:r.toArrays(),material:"mud",bakeAlbedo:[.1,.1,.1],castShadow:!0},{key:"mural",arrays:i.toArrays(),material:"mural",bakeAlbedo:[.2,.2,.2],castShadow:!0},{key:"squatter_wall",arrays:h.toArrays(),material:"squatter_wall",bakeAlbedo:[.28,.28,.27],castShadow:!0},{key:"orb_pillar",arrays:x.toArrays(),material:"orb_pillar",bakeAlbedo:[.18,.15,.13],castShadow:!0},{key:"mattress",arrays:u.toArrays(),material:"mattress",bakeAlbedo:[.34,.32,.28],castShadow:!0,lightmap:!1},{key:"iron",arrays:v.toArrays(),material:"iron",bakeAlbedo:[.025,.025,.028],castShadow:!0,lightmap:!1},{key:"chrome",arrays:b.toArrays(),material:"chrome",bakeAlbedo:[.3,.25,.18],castShadow:!0,lightmap:!1},{key:"rust_metal",arrays:m.toArrays(),material:"rust_metal",bakeAlbedo:[.22,.16,.1],castShadow:!0,lightmap:!1},{key:"cloth",arrays:l.toArrays(),material:"cloth",bakeAlbedo:[.18,.14,.1],castShadow:!0,lightmap:!1},{key:"cardboard",arrays:d.toArrays(),material:"cardboard",bakeAlbedo:[.28,.21,.14],castShadow:!0,lightmap:!1},{key:"clutter",arrays:S.toArrays(),material:"clutter",bakeAlbedo:[.2,.18,.15],castShadow:!0,lightmap:!1},{key:"glass",arrays:c.toArrays(),material:"piscine_glass",bakeAlbedo:[.12,.14,.15],castShadow:!1,lightmap:!1},{key:"emissive",arrays:g.toArrays(),material:"emissive",bakeAlbedo:[.3,.28,.26],emissive:!0,castShadow:!1,lightmap:!1},{key:"trees",arrays:P.toArrays(),material:"trees",foliageCard:"card_trees",bakeAlbedo:[.18,.22,.12],foliage:!0,transmittance:.72,castShadow:!1,lightmap:!1},{key:"ivy",arrays:w.toArrays(),material:"ivy",foliageCard:"card_ivy",bakeAlbedo:[.06,.14,.06],foliage:!0,transmittance:.5,castShadow:!0,lightmap:!1},{key:"signs",arrays:k.toArrays(),decal:!0,decalTex:"signs",decalTransparent:!1,roughness:.3,lightmap:!1},{key:"graffiti",arrays:V.toArrays(),decal:!0,decalTex:"decal_graffiti",decalTransparent:!0,opacity:.96,roughness:.84,lightmap:!1}],zo=Co(Ve,t),je=[-.86,.36,-.36];return{id:"piscine",worldSize:64,waterY:z,waterGeo:ut,vistas:ps,meshes:Ve,lmStats:zo,navigation:{bounds:tt,getGroundInfo:to,collide:(h0,f0,z0,L0)=>ko(h0,f0,z0,L0,I,F,tt)},bakeEnv:{worldSize:64,waterY:z,sunDir:je,sunColor:[34,18.5,7.2],skyZenith:[.16,.46,1.12],skyHorizon:[.92,.76,.58],skyMie:[1.05,.74,.38],skyScale:.38,probeMin:[-11.5,-2.6,-19.5],probeMax:[12.5,12.6,29.2],probeDims:[22,12,32],previewCam:[4.25,1.92,16.95],previewLook:[-2.1,.72,-7.8],floorClearance:.04,sppFloor:48,sppProbe:64,envFlags:1},skyConfig:{indoor:!0,sunDir:je,sunColor:[30,16.8,6.8],skyZenith:[.16,.46,1.12],skyHorizon:[1.55,1.38,1.15],skyMie:[1.35,1.04,.66],sunDiscColor:[24,17,9],skyScale:.94,fogCool:[.005,.012,.024],fogWarm:[.58,.38,.18],fogDensity:35e-5,shadowExtent:26,shadowFocusDist:9,volumetricColor:[1.22,.86,.46],volumetricIntensity:.24,ssaoStrength:1,contrastBoost:1.24,exposureBase:.72},floorGridFn:pe}}const Uo=96,uo=Uo*.5,No=37.5,gt=-.35,ms=-.71,vs=.42,gs=-.56,Fo=Math.hypot(ms,vs,gs),Ie=[ms/Fo,vs/Fo,gs/Fo];function it(t,e,o){return t<e?e:t>o?o:t}function t0(t,e,o){return t+(e-t)*o}function Mt(t,e,o){const a=it((o-t)/(e-t),0,1);return a*a*(3-2*a)}function bo(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function ho(t,e){let o=Math.imul(t,374761393)+Math.imul(e,668265263);return o=(o^o>>>13)>>>0,o=Math.imul(o,1274126177)>>>0,((o^o>>>16)>>>0)/4294967296}function xs(t,e){const o=Math.floor(t),a=Math.floor(e),n=t-o,s=e-a,r=n*n*(3-2*n),i=s*s*(3-2*s),h=ho(o,a),x=ho(o+1,a),u=ho(o,a+1),v=ho(o+1,a+1);return t0(t0(h,x,r),t0(u,v,r),i)}function wo(t,e,o=4){let a=0,n=.5,s=1,r=0;for(let i=0;i<o;i++)a+=n*xs(t*s+i*19.3,e*s-i*11.7),r+=n,n*=.5,s*=2.03;return a/r}function we(t){return-4.5+.42*t+4.2*Math.sin(t*.085+.55)+1.5*Math.cos(t*.17-.8)}function Ye(t){const e=3.8*Math.exp(-Math.pow((t+10.5)/6.2,2)),o=-.35*Math.exp(-Math.pow((t-4.5)/4,2));return 2.15+e+o+.35*Math.sin(t*.23)}function Ms(t,e){const o=(t+10.2)/6.8,a=(e+10.5)/6.4,n=o*o+a*a;return Math.exp(-n*1.35)}const _o=[[5.5,19],[5.2,13],[3.8,7],[-1.5,4.5],[-9.5,6.2],[-15.5,6],[-17,-1.5],[-12,-4.5],[-4.5,-4.2],[1.5,-10.5],[7,-17],[14.5,-12],[16.5,-2.5],[14,7.5],[9.5,14.5],[5.5,19]];function fa(t,e,o,a,n,s){const r=n-o,i=s-a,h=r*r+i*i,x=h>1e-6?it(((t-o)*r+(e-a)*i)/h,0,1):0,u=o+r*x,v=a+i*x;return Math.hypot(t-u,e-v)}function Fe(t,e){let o=999;for(let a=0;a<_o.length-1;a++){const n=_o[a],s=_o[a+1],r=fa(t,e,n[0],n[1],s[0],s[1]);r<o&&(o=r)}return o}const Ho=[{x:1,z:9,r:7.5},{x:-3,z:2,r:6.8},{x:-10.5,z:-10.5,r:9.5},{x:14.5,z:-3.5,r:10.5},{x:-11.5,z:5.5,r:4.5},{x:5,z:-15.5,r:6.5}];function yo(t,e){let o=0;for(const a of Ho){const n=Math.hypot(t-a.x,e-a.z);o=Math.max(o,1-Mt(a.r*.35,a.r*1.15,n))}return o}function bs(t,e){const o=Mt(-16.2,-21.5,e),a=Math.exp(-Math.pow((t+13.5)/11.5,2));return o*a*2.55}function dt(t,e){const o=(wo(t*.032+3.1,e*.032-2.4,4)-.5)*3.4,a=(wo(t*.095-7.3,e*.095+5.2,3)-.5)*.85,n=(xs(t*.35+1.1,e*.35-4.7)-.5)*.16;let s=.72+o+a+n;s+=Mt(6,26,t)*1.45,s+=Mt(-6,-26,e)*1.75;const r=Math.hypot(t+15,e-6);s-=.75*(1-Mt(2,12,r));const i=Math.hypot(t-14.5,e+3),h=1-Mt(3,11,i);s=t0(s,1.55+a*.35,h*.65);const x=Math.hypot(t,e),u=Mt(30,47,x),v=x>1?it((t*Ie[0]+e*Ie[2])/x,0,1):0,b=t0(9.5,1.8,Mt(.2,.85,v));s+=u*u*b,s+=bs(t,e);const m=we(e),l=Ye(e),d=Math.abs(t-m),S=Ms(t,e),c=1-Mt(-16.8,-19.8,e),g=(1-Mt(l*.65,l*2.85,d))*c,P=(1-Mt(l*.25,l*1.18,d))*c,w=t0(-.72,-1.28,it(S*1.35,0,1)),k=t0(s,.14+a*.22+n*.4,g*.78);s=t0(k,w+n*.35,P);const V=Mt(.24,.72,S)*c;s=t0(s,-1.24+n*.3,V*.85);const I=Fe(t,e),F=Mt(gt+.08,gt+.45,s),C=(1-Mt(.8,2.3,I))*F;return s-=C*.07,s}function io(t,e){const a=dt(t-.22,e),n=dt(t+.22,e),s=dt(t,e-.22),r=dt(t,e+.22),i=a-n,h=2*.22,x=s-r,u=1/Math.hypot(i,h,x);return[i*u,h*u,x*u]}function Yo(t,e,o=null,a=null){o===null&&(o=dt(t,e)),a===null&&(a=io(t,e)[1]);const n=we(e),s=Ye(e),r=Math.abs(t-n),i=wo(t*.14+4.2,e*.14-8.1,3),h=wo(t*.31-3.7,e*.31+2.9,2),x=Fe(t,e),u=it(Mt(gt+.14,gt-.12,o),0,1),v=1-a,b=it(Mt(.18,.38,v+(h-.5)*.08)+bs(t,e)*.48,0,1),m=yo(t,e),l=Math.exp(-Math.pow(Math.max(0,r-s)/5.5,2)),d=1-Mt(3,14,Math.hypot(t+15,e-6)),S=Mt(.55,1.75,x),c=it((.36+l*.52+d*.55+(1-m)*.24+(i-.44)*.72)*S,0,1),g=Mt(.36,.68,c)*(1-u)*(1-b*.72),P=it(1-u-b*.85-g,0,1),w=it(Mt(gt+.38,gt+.02,o),0,1),k=P+g+u+b+1e-5;return{duff:P/k,moss:g/k,pebbles:u/k,rock:b/k,wetness:w,trail:(1-S)*(1-u)}}const So=[{id:"cathedral",name:"Cathedral Grove",subtitle:"Towering mossy firs, sunbeams, and sunlit fern trail",pos:[7.6,13.8],lookAt:[-3.5,2.2,.5]},{id:"crossing",name:"Moss Creek Crossing",subtitle:"Stepping stones, mossy nurse log, and clear mirrored brook",pos:[4.8,6.4],lookAt:[-5.5,1.2,-2.5]},{id:"pool",name:"Emerald Pool & Cascade",subtitle:"Mirrored canopy basin, mossy granite cascade, and submerged pebbles",pos:[-3.4,-3.6],lookAt:[-12.5,1.2,-14.8]},{id:"fernhollow",name:"Fern Hollow",subtitle:"Deep emerald bounce light, sword ferns, and woodland fungi",pos:[-15.2,6.8],lookAt:[-4.5,1.4,4.2]},{id:"birchglade",name:"Silver Birch Glade",subtitle:"Sun-drenched wildflowers, white birch bark, and swallowtail butterflies",pos:[16.2,-.8],lookAt:[4.5,1.8,-7.2]},{id:"rootarch",name:"Grandmother Overlook",subtitle:"Ancient buttressed beech overlooking the misty golden valley",pos:[7.2,-16.2],lookAt:[-5.5,1.4,.5]}],ws=[{id:"atrium",name:"Grand Atrium",subtitle:"Golden sunbeams slicing through broken skylight ribs onto puddles and the fountain",pos:[0,17.5],startY:0,lookAt:[0,3.8,-10]},{id:"fountain",name:"Skylight Puddles",subtitle:"Dark standing rainwater mirroring shattered mullions, cascading ivy, and palms",pos:[6.4,5.2],startY:0,lookAt:[-3.2,2.8,-7]},{id:"escalators",name:"Frozen Escalators",subtitle:"Stopped steel treads beneath the rusted Meridian Galleria marquee",pos:[-4.6,-5.2],startY:0,lookAt:[.4,4.6,-19.5]},{id:"mezzanine",name:"Mezzanine Overlook",subtitle:"Second-floor gallery with striped balustrade shadows and trailing ivy",pos:[-11.4,10.6],startY:4.6,lookAt:[2.5,2.2,-8.5]},{id:"arcade",name:"Shuttered Arcade",subtitle:"Water-stained drop ceilings, graffiti shutters, and buzzing 90s coral neon",pos:[14.8,6.2],startY:0,lookAt:[14.2,2.2,-13]}];function fo(t,e,o,a,n,s=1){const r=It(n),i=10+Math.floor(r()*4);for(let h=0;h<i;h++){const x=h/i*Math.PI*2+(r()-.5)*.45,u=(1.65+r()*.95)*s,v=(.68+r()*.28)*s,b=(1.15+r()*.95)*s,m=.55+r()*.45,l=Math.cos(x),d=Math.sin(x),S=-d,c=l,g=[.72+r()*.22,.82+r()*.16,.66+r()*.18],P=4;for(let w=0;w<P;w++){const k=w/P,V=(w+1)/P,I=k*u,F=V*u,C=o+Math.sin(k*Math.PI*.72)*b-k*k*m*s*.55,M=o+Math.sin(V*Math.PI*.72)*b-V*V*m*s*.55,p=v*.5*(.25+.75*Math.sin(k*Math.PI)),f=v*.5*(.25+.75*Math.sin(V*Math.PI)),y=[e+l*I-S*p,C,a+d*I-c*p],T=[e+l*I+S*p,C,a+d*I+c*p],A=[e+l*F+S*f,M,a+d*F+c*f],U=[e+l*F-S*f,M,a+d*F-c*f],H=-l*.2,_=.95,R=-d*.2,B=t.addVertex(y[0],y[1],y[2],H,_,R,.05,k,g[0],g[1],g[2]),z=t.addVertex(T[0],T[1],T[2],H,_,R,.95,k,g[0],g[1],g[2]),E=t.addVertex(A[0],A[1],A[2],H,_,R,.95,V,g[0],g[1],g[2]),N=t.addVertex(U[0],U[1],U[2],H,_,R,.05,V,g[0],g[1],g[2]);t.addTri(B,z,E),t.addTri(B,E,N)}}}function pa(t,e,o,a,n,s,r,i=[.76,.84,.68]){const h=Math.cos(r),x=Math.sin(r),u=n*.5,v=(m,l,d)=>[e+m*h+d*x,o+l,a-m*x+d*h],b=3;for(let m=0;m<b;m++){const l=m/b,d=(m+1)/b,S=Math.sin(l*2.4)*.1,c=Math.sin(d*2.4)*.1,g=-l*s,P=-d*s;t.addQuadUV(v(-u,P,c),v(u,P,c),v(u,g,S),v(-u,g,S),.04,1-d,.96,1-l,i)}}function ma(t=640){const e=new _0(!0),o=new _0(!0),a=new _0(!0),n=new _0(!0),s=new _0(!0),r=new _0(!1),i=new _0(!1),h=new _0(!1),x=new _0(!1),u=new _0(!1),v=new _0(!1),b=[],m=[],l=(L,Z,J,u0,s0=0,x0=16)=>{b.push({x0:L-J*.5,x1:L+J*.5,z0:Z-u0*.5,z1:Z+u0*.5,minY:s0,maxY:x0})},d=40,S=56,c=4.6,g=10.6,P=.025,w=It(1994),k=4.25;e.addBox(-12,-.15,0,16,.3,S,[.76,.74,.7],.34),e.addBox(12,-.15,0,16,.3,S,[.76,.74,.7],.34),e.addBox(0,-.15,-16,8.2,.3,24,[.76,.74,.7],.34),e.addBox(0,-.15,16,8.2,.3,24,[.76,.74,.7],.34);for(const L of[-1,1])for(const Z of[-1,1])e.addBox(L*3.55,-.15,Z*3.55,2.2,.3,2.2,[.76,.74,.7],.34);n.addBox(0,-.34,0,k*2.1,.16,k*2.1,[.2,.22,.21],.5),r.addBox(-9.5,.008,0,.32,.015,42,[.07,.24,.23],.5),r.addBox(9.5,.008,0,.32,.015,42,[.07,.24,.23],.5),r.addBox(-8.9,.008,0,.14,.015,41,[.32,.11,.1],.5),r.addBox(8.9,.008,0,.14,.015,41,[.32,.11,.1],.5);const V=8;for(let L=0;L<V;L++){const Z=L/V*Math.PI*2+Math.PI/8,J=(L+1)/V*Math.PI*2+Math.PI/8,u0=(Math.cos(Z)+Math.cos(J))*.5*k,s0=(Math.sin(Z)+Math.sin(J))*.5*k,x0=2*k*Math.sin(Math.PI/V)+.14,m0=Math.atan2(Math.cos(J)-Math.cos(Z),Math.sin(J)-Math.sin(Z))+Math.PI*.5,B0=L===2?.44:.6;n.addBox(u0,B0*.5-.1,s0,x0,B0+.16,.52,[.62,.6,.55],.55,m0),n.addBox(u0,B0-.01,s0,x0+.04,.08,.62,[.68,.65,.59],.6,m0)}n.addCylinder(0,-.25,0,1.55,1.32,.68,8,[.54,.52,.48],.55,!0),n.addCylinder(0,.43,0,.96,.72,.82,8,[.58,.55,.5],.55,!0),n.addCylinder(0,1.25,0,.44,.3,.58,8,[.5,.48,.44],.6,!0),r.addCylinder(0,1.83,0,.06,.04,.42,8,[.05,.18,.15],1,!0),m.push({x:0,z:0,r:k+.3,minY:0,maxY:1.5}),e.addBox(-15,c-.12,0,10,.24,S,[.74,.72,.68],.34),e.addBox(15,c-.12,0,10,.24,S,[.74,.72,.68],.34),s.addBox(-15,c-.36,0,9.8,.16,S-.4,[.76,.74,.7],.42),s.addBox(15,c-.36,0,9.8,.16,S-.4,[.76,.74,.7],.42),e.addBox(0,c-.12,-23.5,20,.24,9,[.74,.72,.68],.34),e.addBox(0,c-.12,23.5,20,.24,9,[.74,.72,.68],.34),s.addBox(0,c-.36,-23.5,19.6,.16,8.6,[.76,.74,.7],.42),s.addBox(0,c-.36,23.5,19.6,.16,8.6,[.76,.74,.7],.42),o.addBox(-10.1,c+.1,0,.34,.88,38.4,[.74,.66,.58],.38),o.addBox(10.1,c+.1,0,.34,.88,38.4,[.74,.66,.58],.38),o.addBox(0,c+.1,-19.1,20.4,.88,.34,[.74,.66,.58],.38),o.addBox(0,c+.1,19.1,20.4,.88,.34,[.74,.66,.58],.38),r.addBox(-9.92,c-.24,0,.08,.18,38.4,[.06,.24,.23],.5),r.addBox(9.92,c-.24,0,.08,.18,38.4,[.06,.24,.23],.5),r.addBox(0,c-.24,-18.92,20.4,.18,.08,[.06,.24,.23],.5),r.addBox(0,c-.24,18.92,20.4,.18,.08,[.06,.24,.23],.5);const I=c+1.08,F=c+.72,C=[.06,.2,.2],M=[.035,.038,.042];for(const L of[-1,1]){const Z=L*10.05;r.addTube([Z,I,-19],[Z,I,19],.042,8,C),r.addTube([Z,F,-19],[Z,F,19],.024,6,M);for(let J=-19;J<=19;J+=.65){const u0=Math.abs(J-4.4)<.8&&L===-1?.18:0;r.addTube([Z,c+.44,J],[Z+u0,I,J],.016,6,M)}l(Z,0,.45,38.2,c,c+1.8)}for(const[L,Z]of[[-10,-2.55],[2.55,10]]){r.addTube([L,I,-19.05],[Z,I,-19.05],.042,8,C),r.addTube([L,F,-19.05],[Z,F,-19.05],.024,6,M);for(let J=L;J<=Z;J+=.65)r.addTube([J,c+.44,-19.05],[J,I,-19.05],.016,6,M);l((L+Z)*.5,-19.05,Math.abs(Z-L),.45,c,c+1.8)}r.addTube([-10,I,19.05],[10,I,19.05],.042,8,C),r.addTube([-10,F,19.05],[10,F,19.05],.024,6,M);for(let L=-10;L<=10;L+=.65)r.addTube([L,c+.44,19.05],[L,I,19.05],.016,6,M);l(0,19.05,20,.45,c,c+1.8);const p=[-19,-11.4,-3.8,3.8,11.4,19];for(const L of[-1,1])for(const Z of p){const J=L*10.05;n.addMoldedColumn(J,0,Z,.5,g,[.68,.66,.61],[.54,.52,.48],10,.52),r.addCylinder(J,c-.16,Z,.6,.6,.3,10,[.06,.22,.21],.6,!0),m.push({x:J,z:Z,r:.62,minY:0,maxY:g})}for(const L of[-1,1]){const Z=L*12.2;r.addBox(Z,c-.66,0,.72,.42,48,[.16,.17,.18],.6);for(let J=-20;J<=20;J+=4)r.addTube([Z-.32,c-.42,J],[Z-.32,c-.85,J],.015,4,M),r.addTube([Z+.32,c-.42,J],[Z+.32,c-.85,J],.015,4,M);for(const J of[-14,-2.5,9.5])s.addBox(L*14.4,c-.55,J,1.25,.05,1.25,[.65,.62,.58],.8,.18*L,.48,-.35*L);for(const J of[-15,-5,5,15]){const u0=J===-5&&L===1||J===5&&L===-1,s0=L*15.6;u0?(r.addBox(s0,c-1.15,J,.28,.09,1.9,[.22,.23,.24],.8,.15,.38,.12),r.addTube([s0,c-.35,J-.85],[s0,c-.82,J-.85],.012,4,M)):r.addBox(s0,c-.52,J,.28,.09,1.9,[.2,.21,.22],.8)}}s.addBox(-15,g+.18,0,10.2,.36,S,[.68,.66,.62],.35),s.addBox(15,g+.18,0,10.2,.36,S,[.68,.66,.62],.35),n.addBox(0,g+.18,-23.5,20.4,.36,9.2,[.56,.54,.5],.35),n.addBox(0,g+.18,23.5,20.4,.36,9.2,[.56,.54,.5],.35);const f=20,y=3.85,T=[-19,-13.5,-8,-2.5,3,8.5,14,19],A=12;for(let L=0;L<T.length;L++){const Z=T[L];for(let J=0;J<A;J++){const u0=J/A,s0=(J+1)/A,x0=e0(Math.PI,0,u0),m0=e0(Math.PI,0,s0),B0=[Math.cos(x0)*(f*.5),g+Math.sin(x0)*y,Z],N0=[Math.cos(m0)*(f*.5),g+Math.sin(m0)*y,Z],G=[Math.cos(x0)*(f*.5-.55),g+Math.sin(x0)*(y-.48),Z],j=[Math.cos(m0)*(f*.5-.55),g+Math.sin(m0)*(y-.48),Z];r.addTube(B0,N0,.1,6,M),r.addTube(G,j,.065,6,[.06,.16,.16]),r.addTube(B0,j,.032,4,M)}}for(let L=0;L<T.length-1;L++){const Z=T[L],J=T[L+1],u0=(Z+J)*.5;for(let s0=0;s0<A;s0++){const x0=L===1&&s0>=6&&s0<=9||L===2&&s0>=5&&s0<=9||L===3&&s0>=6&&s0<=10||L===4&&s0>=5&&s0<=8||L===5&&s0>=7&&s0<=9,m0=e0(Math.PI,0,s0/A),B0=e0(Math.PI,0,(s0+1)/A),N0=[Math.cos(m0)*(f*.5),g+Math.sin(m0)*y,Z],G=[Math.cos(B0)*(f*.5),g+Math.sin(B0)*y,Z],j=[Math.cos(B0)*(f*.5),g+Math.sin(B0)*y,J],q=[Math.cos(m0)*(f*.5),g+Math.sin(m0)*y,J];if(!x0)n.addQuadPts(N0,G,j,q,[.46,.44,.41],.35),n.addQuadPts(G,N0,q,j,[.42,.4,.37],.35);else{const c0=[(N0[0]+G[0])*.5,(N0[1]+G[1])*.5,Z],d0=[(j[0]+q[0])*.5,(j[1]+q[1])*.5,J];r.addTube(c0,d0,.042,5,M);for(let P0=1;P0<=2;P0++){const D0=e0(Z,J,P0/3),V0=[N0[0],N0[1],D0],C0=[G[0],G[1],D0];(L+s0+P0)%5===0?r.addTube(V0,[(V0[0]+C0[0])*.5,V0[1]-.85,D0+.25],.04,5,M):r.addTube(V0,C0,.042,5,M)}}}for(const s0 of[.22,.4,.58,.78]){const x0=e0(Math.PI,0,s0),m0=Math.cos(x0)*(f*.5),B0=g+Math.sin(x0)*y;r.addTube([m0,B0,Z],[m0,B0,J],.055,6,M)}L===2&&r.addTube([2.2,g+3.4,u0],[1.4,g-1.2,u0+.6],.025,5,M)}o.addBox(0,g+1.9,-19.2,20.2,3.8,.45,[.58,.52,.46],.35),o.addBox(0,g+1.9,19.2,20.2,3.8,.45,[.58,.52,.46],.35);const U=[-20,-12,-4,4,12,20],H=[[.02,.52,.48,.98],[.52,.52,.98,.98],[.02,.02,.48,.48],[.52,.02,.98,.48]],_=(L,Z,J,u0,s0,x0,m0)=>{const[B0,N0,G,j]=H[m0],q=Math.cos(x0),c0=Math.sin(x0),d0=u0*.5,P0=s0*.5,D0=(V0,C0,y0)=>[L+V0*q+y0*c0,Z+C0,J-V0*c0+y0*q];u.addQuadUV(D0(-d0,-P0,0),D0(d0,-P0,0),D0(d0,P0,0),D0(-d0,P0,0),B0,N0,G,j,[.95,.93,.9])},R=(L,Z,J,u0,s0,x0,m0,B0,N0,G)=>{const j=Math.cos(x0),q=Math.sin(x0),c0=u0*.5,d0=s0*.5,P0=(D0,V0,C0)=>[L+D0*j+C0*q,Z+V0,J-D0*q+C0*j];v.addQuadUV(P0(-c0,-d0,0),P0(c0,-d0,0),P0(c0,d0,0),P0(-c0,d0,0),m0,B0,m0+N0,B0+G,[.88,.86,.84])};for(const L of[-1,1]){const Z=L*19.6,J=-L,u0=L===-1?Math.PI*.5:-Math.PI*.5;n.addBox(L*22.8,5.4,0,.5,11.2,S,[.22,.21,.2],.4),l(Z+L*.3,0,1.2,S,0,12);for(let s0=0;s0<U.length;s0++){const x0=U[s0];for(const m0 of[0,1]){const B0=m0===0?0:c,N0=m0===0?4.3:5.4;o.addBox(Z,B0+N0*.5,x0-3.65,.72,N0,.75,[.76,.68,.6],.42),o.addBox(Z,B0+N0*.5,x0+3.65,.72,N0,.75,[.76,.68,.6],.42),o.addBox(Z,B0+N0-.62,x0,.68,1.24,6.6,[.72,.64,.57],.42);const G=m0===0&&(L===1&&(s0===1||s0===3)||L===-1&&s0===2),j=G?1.55:m0===0?3.15:3.45;if(a.addBox(Z+L*.14,B0+N0-1.22-j*.5,x0,.18,j,6.5,[.6,.63,.66],.58),G&&(e.addBox(Z+L*1.6,B0-.14,x0,3.2,.28,6.6,[.42,.4,.38],.4),r.addBox(Z+L*1.4,B0+.55,x0-1.2,.55,1.4,2.2,[.14,.15,.16],.8,.22,0,.42*L),n.addBox(Z+L*1.1,B0+.25,x0+1.3,.65,.5,.58,[.36,.28,.2],1,.35),r.addWindowMullionGrid(Z+J*.18,B0,x0+2.4,1.55,3,.04,2,3,u0,M,400+s0*13)),m0===0&&L===1&&s0===2)_(Z+J*.38,B0+N0-.6,x0,3.8,1.18,u0,1);else if(m0===0&&L===1&&s0===3)_(Z+J*.38,B0+N0-.6,x0,3.8,1.18,u0,2);else if(m0===0&&L===-1&&s0===1)_(Z+J*.38,B0+N0-.6,x0,3.8,1.18,u0,2);else if(m0===0&&L===-1&&s0===3)_(Z+J*.38,B0+N0-.6,x0,3.8,1.18,u0,1);else{const q=(s0+m0)%2===0?[.06,.24,.23]:[.34,.12,.11];r.addBox(Z+J*.34,B0+N0-.58,x0,.14,.68,4.4,q,.6)}if(m0===0&&(L===1&&(s0===1||s0===3)||L===-1&&(s0===2||s0===4))){const c0=L===1&&s0===3||L===-1&&s0===4?[14,4.4,4]:[3.2,12.5,11.5];i.addTube([Z+J*.45,B0+N0-.55,x0-1.9],[Z+J*.45,B0+N0-.55,x0+1.9],.042,6,c0),i.addTube([Z+J*.45,B0+N0-.72,x0-1.5],[Z+J*.45,B0+N0-.72,x0+1.5],.032,6,c0)}if(m0===0&&!G&&(s0===1||s0===2||s0===4)){const q=[[.02,.76,.38,.22],[.3,.4,.4,.2],[.62,.56,.36,.22],[.02,.22,.34,.2],[.6,.2,.36,.2],[.02,.02,.38,.2]],[c0,d0,P0,D0]=q[(s0+(L>0?3:0))%q.length];R(Z+J*.06,1.55,x0+(w()-.5)*1.4,3,1.55,u0,c0,d0,P0,D0)}}}}o.addBox(0,5.4,-27.7,d+7,11.4,.7,[.7,.62,.55],.38),o.addBox(0,5.4,27.7,d+7,11.4,.7,[.7,.62,.55],.38),l(0,-27.7,d,1.2,0,12),l(0,27.7,d,1.2,0,12),n.addBox(0,8.35,-19.05,7.6,3.25,.22,[.36,.34,.32],.5),_(0,8.35,-18.88,7.2,3,0,0),i.addTube([-3.5,9.95,-18.8],[3.5,9.95,-18.8],.048,6,[11.5,4.4,4]),i.addTube([-3.4,6.75,-18.8],[3.4,6.75,-18.8],.044,6,[3,11.5,11]),R(-6.5,1.45,-27.25,3.2,1.55,0,.3,.4,.4,.2),R(6.8,1.4,-27.25,2.8,1.45,0,.62,.56,.36,.22),R(-9.9,c+.1,4,2.6,.8,Math.PI*.5,.02,.76,.38,.22),R(9.9,c+.1,-6.5,2.6,.8,-Math.PI*.5,.02,.02,.38,.2);const B=-9.6,z=-19.2,E=26,N=B-z,X=Math.atan2(c,N),O=Math.hypot(N,c);for(const L of[-1.45,1.45]){for(let u0=0;u0<E;u0++){const s0=(u0+.5)/E,x0=s0*c,m0=e0(B,z,s0);a.addBox(L,x0-.14,m0,1.62,.28,N/E+.06,[.46,.48,.5],.9)}const Z=c*.5+.36,J=(B+z)*.5;for(const u0 of[-.9,.9])r.addBox(L+u0,Z,J,.14,.96,O+.4,[.22,.24,.26],.6,0,X,0),r.addTube([L+u0,.96,B],[L+u0,c+.96,z],.055,8,[.02,.022,.025]);r.addBox(L,c*.5-.42,J,1.85,.38,O+.3,[.16,.17,.19],.6,0,X,0)}l(-2.55,(B+z)*.5,.42,N,0,c+1.2),l(2.55,(B+z)*.5,.42,N,0,c+1.2),l(0,(B+z)*.5,.72,N,0,c+1.2);const W=[[-6.8,7.8,101],[6.8,7.8,202],[-6.8,-7.8,303],[6.8,-7.8,404]];for(const[L,Z,J]of W)n.addCylinder(L,0,Z,1.85,1.94,.68,12,[.58,.56,.52],.55,!0),n.addCylinder(L,.66,Z,1.66,1.66,.06,12,[.1,.075,.055],.8,!0),n.addCylinder(L,.66,Z,.18,.13,.52,8,[.14,.095,.06],1.2,!0),fo(h,L,1.05,Z,J,1.18),m.push({x:L,z:Z,r:2.02,minY:0,maxY:2});fo(h,-3.9,0,3.6,511,.52),fo(h,4.3,0,-3.2,512,.46),fo(h,-8.6,0,-1.8,513,.44);const D=[[-9.82,c+.95,7.8,2.2,2.8,Math.PI*.5],[-9.82,c+.95,.8,2.5,3.4,Math.PI*.5],[-9.82,c+.95,-6.4,2.1,2.6,Math.PI*.5],[9.82,c+.95,5.2,2.4,3.1,-Math.PI*.5],[9.82,c+.95,-4.2,2.2,2.9,-Math.PI*.5],[9.82,c+.95,-13.5,2.3,2.5,-Math.PI*.5],[-5.8,c+.95,-18.85,2.4,3,0],[6.2,c+.95,-18.85,2.2,2.7,0],[3.8,g+2.2,-5.2,2,3.2,.4],[-1.8,g+2.8,.2,1.9,3,-.5],[4.4,g+1.8,5.8,2.2,3.3,.2]];for(const[L,Z,J,u0,s0,x0]of D)pa(x,L,Z,J,u0,s0,x0);const Y=[[-7.2,0,Math.PI*.5,!1],[7.2,0,Math.PI*.5,!1],[0,11.8,.08,!1],[-5.2,6.2,.42,!0]];for(const[L,Z,J,u0]of Y){if(u0)n.addBox(L,.34,Z,2.2,.42,.68,[.58,.55,.5],.6,J,1.25,.05),r.addBox(L+.12,.38,Z+.14,2.25,.08,.72,[.16,.08,.04],.8,J,1.25,.05);else{n.addBox(L,.22,Z,2.3,.44,.72,[.62,.59,.54],.6,J);for(let s0=-2;s0<=2;s0++){const x0=s0*.14,m0=Math.sin(J)*x0,B0=Math.cos(J)*x0;r.addBox(L+m0,.47,Z+B0,2.35,.06,.1,[.16,.08,.04],.8,J)}}Math.abs(J)>.7?l(L,Z,.8,2.4,0,1):l(L,Z,2.4,.8,0,1)}n.addBox(-4.6,.98,14.8,1.48,1.96,.46,[.52,.5,.46],.5,.24),r.addBox(-4.6,1.98,14.8,1.56,.08,.52,C,.5,.24),_(-4.6+Math.sin(.24)*.25,1.18,14.8+Math.cos(.24)*.25,1.26,1.26,.24,3),l(-4.6,14.8,1.55,.75,0,2.2);const K=(L,Z,J,u0=!1)=>{const s0=Math.cos(J),x0=Math.sin(J),m0=(G,j,q)=>[L+G*s0+q*x0,j,Z-G*x0+q*s0],B0=[.22,.23,.24],N0=[.16,.08,.04];if(u0)r.addBox(L,.34,Z,.92,.58,.55,B0,.8,J,0,1.45),r.addTube(m0(-.42,.14,-.26),m0(.45,.18,-.26),.02,5,N0),r.addTube(m0(-.42,.58,-.26),m0(.45,.56,-.26),.02,5,N0);else{for(const G of[.46,.72,.94])r.addTube(m0(-.32,G,-.45),m0(.32,G,-.45),.014,5,B0),r.addTube(m0(-.32,G,.45),m0(.32,G,.45),.014,5,B0),r.addTube(m0(-.32,G,-.45),m0(-.32,G,.45),.014,5,B0),r.addTube(m0(.32,G,-.45),m0(.32,G,.45),.014,5,B0);for(const G of[-.3,.3])for(const j of[-.42,.42])r.addTube(m0(G,.06,j),m0(G,.94,j),.016,5,N0),r.addCylinder(...m0(G,0,j),.055,.055,.04,8,M);r.addTube(m0(-.34,1.02,.5),m0(.34,1.02,.5),.025,6,[.42,.1,.08])}m.push({x:L,z:Z,r:.65,minY:0,maxY:1.2})};K(3.4,6.2,.65,!1),K(-5.2,-1.8,-.9,!0);const n0=[[-2.4,8.2],[2.8,10.4],[-3.8,3.2],[5.4,2.2],[-1.2,-6.2],[4.6,-5.8],[12.4,2.5],[13.2,-6.8],[-13.4,5.2],[-12.8,-8.5],[1.8,15.2],[-7.5,13.8],[8.2,11.4],[-6.2,-14.2],[6.4,-13.6]];for(let L=0;L<n0.length;L++){const[Z,J]=n0[L],u0=w()*Math.PI*2;s.addBox(Z,.022,J,.62+w()*.45,.035,.58+w()*.45,[.58,.55,.5],.9,u0,.03,.02),L%2===0?n.addBox(Z+.52,.16,J-.35,.52,.32,.44,[.32,.22,.13],1.1,u0+.6):n.addBox(Z-.45,.1,J+.32,.34,.18,.28,[.46,.44,.4],1.2,u0+1.1);for(let s0=0;s0<3;s0++){const x0=Z+(w()-.5)*1.8,m0=J+(w()-.5)*1.8;r.addCylinder(x0,0,m0,.035,.035,.12,6,s0===0?[.42,.06,.05]:[.22,.24,.26])}}for(const[L,Z,J]of[[8.8,8.8,.5],[-8.8,-4.2,-.8],[12.5,11.5,1.2]])r.addCylinder(L,0,Z,.28,.3,.82,10,[.1,.16,.16],.9,!0),r.addCylinder(L+.45,.22,Z+.25,.22,.22,.06,10,M,.9,!0);n.addBox(-9.15,.72,3.55,.12,1.45,1.15,[.24,.17,.1],.8,.12,0,-.22),n.addBox(9.18,.65,-3.5,.12,1.32,1.25,[.22,.16,.09],.8,-.18,0,.24);const a0=[[-5,21.8],[0,22.8],[5,21.8],[-3.2,25],[3.2,25]];for(const[L,Z]of a0){r.addCylinder(L,0,Z,.32,.07,.74,8,C,.8,!0),o.addCylinder(L,.74,Z,.68,.68,.06,12,[.68,.64,.58],.8,!0),m.push({x:L,z:Z,r:.75,minY:0,maxY:1.4});for(let J=0;J<3;J++){const u0=J*2.15+L*.3,s0=L+Math.cos(u0)*.96,x0=Z+Math.sin(u0)*.96;J===2&&L<0?r.addBox(s0,.22,x0,.42,.06,.42,[.36,.1,.09],.9,u0,1.3,.2):(r.addBox(s0,.44,x0,.42,.06,.42,[.38,.11,.1],.9,u0),r.addBox(s0+Math.cos(u0)*.18,.68,x0+Math.sin(u0)*.18,.06,.48,.42,[.38,.11,.1],.9,u0),r.addCylinder(s0,0,x0,.035,.035,.44,6,M))}}const r0=va(k-.16,P),o0={minX:-18.5,maxX:18.5,minZ:-26.5,maxZ:26.5};function l0(L,Z,J=0){const u0=L>=-2.35&&L<=-.55&&Z>=z-.5&&Z<=B+.5,s0=L>=.55&&L<=2.35&&Z>=z-.5&&Z<=B+.5;if(u0||s0){const m0=g0((B-Z)/(B-z),0,1);return{y:e0(0,c,m0),surface:"metal"}}const x0=Math.abs(L)>=9.6||Math.abs(Z)>=18.8;return J>2.6&&x0?{y:c,surface:"tile"}:{y:0,surface:"tile"}}function p0(L,Z){return{y:0,nx:0,ny:1,nz:0}}const w0=[{key:"terrazzo",arrays:e.toArrays(),material:"terrazzo",bakeAlbedo:[.38,.35,.3],castShadow:!0,isFloor:!0},{key:"plaster",arrays:o.toArrays(),material:"plaster",bakeAlbedo:[.4,.33,.28],castShadow:!0},{key:"shutter",arrays:a.toArrays(),material:"shutter",bakeAlbedo:[.28,.3,.32],castShadow:!0},{key:"concrete",arrays:n.toArrays(),material:"concrete",bakeAlbedo:[.32,.3,.27],castShadow:!0},{key:"ceiling",arrays:s.toArrays(),material:"ceiling",bakeAlbedo:[.36,.34,.3],castShadow:!0},{key:"accent",arrays:r.toArrays(),material:"accent",bakeAlbedo:[.16,.22,.22],castShadow:!0,lightmap:!1},{key:"emissive",arrays:i.toArrays(),material:"emissive",bakeAlbedo:[12,6,5.5],emissive:!0,castShadow:!1,lightmap:!1},{key:"palms",arrays:h.toArrays(),material:"palm",foliageCard:"card_palm",bakeAlbedo:[.09,.2,.07],foliage:!0,transmittance:.56,castShadow:!0,lightmap:!1},{key:"ivy",arrays:x.toArrays(),material:"ivy",foliageCard:"card_ivy",bakeAlbedo:[.06,.16,.05],foliage:!0,transmittance:.44,castShadow:!0,lightmap:!1},{key:"signs",arrays:u.toArrays(),decal:!0,decalTex:"signs",decalTransparent:!1,roughness:.36,lightmap:!1},{key:"graffiti",arrays:v.toArrays(),decal:!0,decalTex:"decal_graffiti",decalTransparent:!0,opacity:.9,roughness:.72,lightmap:!1}],Q=Co(w0,t);return{id:"mall",worldSize:64,waterY:P,waterGeo:r0,vistas:ws,meshes:w0,lmStats:Q,navigation:{bounds:o0,getGroundInfo:l0,collide:(L,Z,J,u0)=>ko(L,Z,J,u0,b,m,o0)},bakeEnv:{worldSize:64,waterY:P,sunDir:[.58,.45,-.68],sunColor:[24,15.2,7.6],skyZenith:[.18,.36,.74],skyHorizon:[1.15,.78,.44],skyMie:[1,.68,.32],skyScale:.88,probeMin:[-20,.4,-27.5],probeMax:[20,11.2,27.5],probeDims:[24,10,26],previewCam:[0,1.65,17.5],previewLook:[0,3.8,-10],floorClearance:.04,sppFloor:48,sppProbe:64,envFlags:1},skyConfig:{sunDir:[.58,.45,-.68],sunColor:[18.5,11.4,5.4],skyZenith:[.16,.36,.78],skyHorizon:[1.28,.84,.46],skyMie:[1.1,.72,.34],sunDiscColor:[16,10.5,5],skyScale:.96,fogCool:[.022,.032,.04],fogWarm:[.55,.36,.16],fogDensity:.0022,shadowExtent:25,shadowFocusDist:10,volumetricColor:[1.15,.8,.4],volumetricIntensity:.34,ssaoStrength:.94,contrastBoost:.92,exposureBase:.92},floorGridFn:p0}}function va(t,e){const o=[],a=[],n=[],s=[];let r=0;const i=24;o.push(0,e,0),a.push(.32),n.push(0,0);for(let x=0;x<=i;x++){const u=x/i*Math.PI*2;o.push(Math.cos(u)*t,e,Math.sin(u)*t),a.push(.28),n.push(0,0)}for(let x=1;x<=i;x++)s.push(r,r+x+1,r+x);r+=i+2;const h=[[-2.8,8.6,3.2,2.5],[3.6,9.8,2.8,2.1],[-4.2,-4.8,2.6,2.2],[2.8,-6.6,2.9,2.1],[-1.8,12.6,2.6,1.9]];for(const[x,u,v,b]of h){const d=r++;o.push(x,e,u),a.push(.14),n.push(0,0);for(let S=1;S<=4;S++){const c=S/4,g=(1-c)*.14;for(let P=0;P<22;P++){const w=P/22*Math.PI*2,k=.78+.28*Math.sin(w*3+x)*Math.cos(w*2-u);o.push(x+Math.cos(w)*v*c*k,e,u+Math.sin(w)*b*c*k),a.push(g),n.push(0,0)}}for(let S=0;S<22;S++){const c=(S+1)%22;s.push(d,d+1+c,d+1+S)}for(let S=1;S<4;S++){const c=d+1+(S-1)*22,g=d+1+S*22;for(let P=0;P<22;P++){const w=(P+1)%22;s.push(c+P,c+w,g+w),s.push(c+P,g+w,g+P)}}r+=88}return{positions:new Float32Array(o),depths:new Float32Array(a),flows:new Float32Array(n),indices:new Uint32Array(s)}}const ys=[{id:"dancefloor",name:"The Velvet Floor",subtitle:"Honed black marble mirroring the amber onyx bar, chandeliers, and mirror ball",pos:[0,10.2],startY:0,lookAt:[0,2.3,-12]},{id:"bar",name:"Amber Onyx Bar",subtitle:"Backlit veined onyx glowing behind sculpted liquor bottles and hanging stemware",pos:[-5.6,-9.4],startY:0,lookAt:[3.2,2,-14.8]},{id:"alcoves",name:"Crimson Alcoves",subtitle:"Tufted velvet banquettes, brass votives, and draped arched Art Deco cabanas",pos:[-4.4,2.4],startY:0,lookAt:[-12.6,1.8,-3.5]},{id:"cabana",name:"Private Cabana",subtitle:"Inside a gold-leaf Art Deco velvet sanctuary gazing across the empty reflections",pos:[13.5,-.4],startY:.34,lookAt:[-2,2,-.4]},{id:"djstage",name:"DJ Stage",subtitle:"From the vinyl console beneath the rose-magenta Club Velour neon script",pos:[0,13.8],startY:.68,lookAt:[0,2.5,-8]}];function ga(t=640){const e=new _0(!0),o=new _0(!0),a=new _0(!0),n=new _0(!0),s=new _0(!0),r=new _0(!1),i=new _0(!1),h=new _0(!1),x=new _0(!1),u=new _0(!1),v=new _0(!1),b=[],m=[],l=(N,X,O,W,D=0,Y=8)=>{b.push({x0:N-O*.5,x1:N+O*.5,z0:X-W*.5,z1:X+W*.5,minY:D,maxY:Y})},d=5.4,S=.34,c=.68,g=.014,P=It(4207),w=[.76,.54,.16],k=[.42,.28,.09],V=[.025,.024,.028],I=[.96,.44,.48],F=[.78,.34,.38],C=[22,4.4,13.5],M=[12.5,3.8,22],p=[22,12.2,4.2];e.addBox(0,-.15,0,15.4,.3,29,[.32,.3,.34],.36);for(const[N,X,O,W]of[[0,-11.4,12.6,.08],[0,10,12.6,.08],[-6.3,-.7,.08,21.4],[6.3,-.7,.08,21.4],[0,-9.8,9.8,.045],[0,8.4,9.8,.045],[-4.9,-.7,.045,18.2],[4.9,-.7,.045,18.2]])r.addBox(N,.008,X,O,.012,W,w,1);for(const N of[-1,1])n.addBox(N*12.2,S-.17,0,9.6,.34,34.4,[.76,.68,.72],.56),e.addBox(N*7.36,S*.5,0,.24,S,24.4,[.3,.28,.32],.5),r.addBox(N*7.22,S-.02,0,.06,.045,24.4,w,.8),h.addTube([N*7.21,S-.075,-12],[N*7.21,S-.075,12],.018,6,[11,3.6,7]);a.addBox(-17,d*.5,0,.6,d+.6,36.4,[.44,.34,.28],.42),a.addBox(17,d*.5,0,.6,d+.6,36.4,[.44,.34,.28],.42),a.addBox(0,d*.5,-18,34.6,d+.6,.6,[.44,.34,.28],.42),a.addBox(0,d*.5,18,34.6,d+.6,.6,[.44,.34,.28],.42),r.addBox(0,.14,-17.65,34,.24,.06,k,.8),r.addBox(0,.14,17.65,34,.24,.06,k,.8),a.addBox(0,d+.15,0,34.6,.3,36.4,[.36,.28,.24],.38),a.addBox(-11.8,d-.38,0,10.6,.76,35.6,[.42,.33,.27],.4),a.addBox(11.8,d-.38,0,10.6,.76,35.6,[.42,.33,.27],.4),a.addBox(0,d-.38,-14.2,13.4,.76,7.6,[.42,.33,.27],.4),a.addBox(0,d-.38,14.4,13.4,.76,7.2,[.42,.33,.27],.4);for(const N of[-6,-1,4,8.8])a.addBox(0,d-.24,N,13.2,.44,.38,[.38,.3,.25],.5),r.addBox(0,d-.47,N,13.2,.04,.42,w,.8);r.addBox(-6.52,d-.74,.2,.12,.08,21.4,w,.8),r.addBox(6.52,d-.74,.2,.12,.08,21.4,w,.8),r.addBox(0,d-.74,-10.45,13.1,.08,.12,w,.8),r.addBox(0,d-.74,10.85,13.1,.08,.12,w,.8),h.addTube([-6.35,d-.6,-10.2],[-6.35,d-.6,10.6],.046,6,C),h.addTube([6.35,d-.6,-10.2],[6.35,d-.6,10.6],.046,6,C),h.addTube([-6.35,d-.6,-10.2],[6.35,d-.6,-10.2],.046,6,M),h.addTube([-6.35,d-.6,10.6],[6.35,d-.6,10.6],.046,6,M),r.addCylinder(0,d-.22,0,1.35,1.15,.2,20,k,.8,!0),h.addTube([-.9,d-.18,-.9],[.9,d-.18,-.9],.025,6,C),h.addTube([-.9,d-.18,.9],[.9,d-.18,.9],.025,6,M),r.addCylinder(0,4.45,0,.032,.032,.95,8,w,1),x.addFacetedSphere(0,0,0,.56,14,24,[.96,.94,1]);const f=(N,X)=>{const O=d-.15;r.addCylinder(N,O-.85,X,.025,.025,.85,8,w),r.addCylinder(N,O-.92,X,.62,.62,.06,16,w,.8,!0),r.addCylinder(N,O-1.24,X,.42,.42,.05,14,w,.8,!0);for(let W=0;W<8;W++){const D=W/8*Math.PI*2,Y=N+Math.cos(D)*.54,K=X+Math.sin(D)*.54;r.addTube([Y,O-.92,K],[Y,O-1.15,K],.012,4,w),h.addCylinder(Y,O-1.3,K,.042,.042,.24,6,[13.5,8.4,3.6],1,!0)}h.addFacetedSphere(N,O-1.44,X,.12,6,10,[14.5,9.2,4.2])};f(-4,-5.8),f(4,-5.8),f(-4,5.2),f(4,5.2);for(const[N,X]of[[-6.55,-8.8],[6.55,-8.8],[-6.55,8.8],[6.55,8.8]]){e.addBox(N,.24,X,1.12,.48,1.12,[.24,.22,.26],.6),r.addBox(N,.51,X,1.18,.06,1.18,w,.8),a.addCylinder(N,.54,X,.44,.42,d-1.28,16,[.54,.42,.34],.55),r.addCylinder(N,d-.78,X,.46,.56,.18,16,w,.7,!0);const O=N<0?N+.47:N-.47;r.addBox(O,1.72,X,.1,.08,.18,w),r.addBox(O,3.32,X,.1,.08,.18,w),h.addBox(O,2.52,X,.07,1.5,.1,p),m.push({x:N,z:X,r:.62,minY:0,maxY:d})}const y=-13.3;a.addBox(0,.52,y,11.4,1.04,.96,[.46,.34,.26],.55);for(let N=-5.4;N<=5.4;N+=.45)r.addBox(N,.52,y+.49,.032,.96,.03,k);e.addBox(0,1.09,y+.12,11.9,.11,1.26,[.34,.31,.36],.55),r.addTube([-5.85,.22,y+.68],[5.85,.22,y+.68],.026,8,w);for(let N=-5.2;N<=5.2;N+=1.73)r.addTube([N,.22,y+.48],[N,.22,y+.68],.018,6,w),r.addTube([N,0,y+.68],[N,.22,y+.68],.018,6,w);h.addTube([-5.75,1.01,y+.62],[5.75,1.01,y+.62],.02,6,p),l(0,y-.8,12.2,3,0,3),r.addBox(0,2.25,-17.28,10.2,2.75,.16,k,.5),u.addQuadUV([-4.95,.96,-17.16],[4.95,.96,-17.16],[4.95,3.52,-17.16],[-4.95,3.52,-17.16],0,0,1,1,[1,.92,.8]),h.addBox(0,2.24,-17.22,9.6,2.35,.03,[8.5,4.6,1.4]),a.addBox(0,.48,-16.85,10.6,.96,.82,[.38,.28,.22],.5),e.addBox(0,.98,-16.82,10.8,.06,.88,[.3,.28,.32],.5);const T=[[.18,.06,.015],[.03,.12,.045],[.16,.018,.03],[.06,.04,.025],[.24,.14,.035],[.1,.12,.14]];for(let N=0;N<3;N++){const X=1.32+N*.68;r.addBox(0,X,-16.72,9.6,.042,.44,w,.9);for(const W of[-4.4,-1.5,1.5,4.4])r.addTube([W,.98,-16.54],[W,3.6,-16.54],.015,6,k);const O=19;for(let W=0;W<O;W++){const D=-4.5+W*.5+(P()-.5)*.1,Y=-16.68+(P()-.5)*.16,K=.038+P()*.018,n0=.16+P()*.11,a0=.07+P()*.07,r0=T[(W+N*2)%T.length];i.addBottle(D,X+.022,Y,K,n0,a0,r0),r.addCylinder(D,X+.022+n0+.055+a0,Y,K*.34,K*.34,.022,6,w)}}a.addBox(0,3.92,y-.15,12.2,.44,1.85,[.4,.3,.24],.45),r.addBox(0,3.69,y-.15,12.3,.045,1.9,w),h.addTube([-5.8,3.67,y+.68],[5.8,3.67,y+.68],.026,6,p);for(let N=-4.6;N<=4.6;N+=.44)r.addTube([N,3.68,y-.55],[N,3.45,y-.55],.008,4,w),i.addCylinder(N,3.3,y-.55,.055,.008,.1,8,[.42,.44,.48]),i.addCylinder(N,3.4,y-.55,.008,.008,.07,6,[.42,.44,.48]);for(const[N,X]of[[-3.4,y+.18],[-.4,y+.22],[2.8,y+.15],[4.4,y+.2]])r.addCylinder(N,1.15,X,.048,.042,.07,8,w,1,!0),h.addCylinder(N,1.22,X,.024,.024,.06,6,[14,7.6,2.2],1,!0),i.addCylinder(N+.24,1.15,X-.08,.036,.008,.012,8,[.38,.4,.44],1,!0),i.addCylinder(N+.24,1.16,X-.08,.007,.007,.1,6,[.38,.4,.44]),i.addCylinder(N+.24,1.26,X-.08,.012,.042,.09,8,[.28,.06,.08]);r.addCylinder(-1.4,1.15,y-.1,.042,.036,.21,10,w,1,!0),r.addCylinder(1.2,1.15,y-.08,.1,.125,.22,12,w,1,!0),i.addBottle(1.2,1.24,y-.08,.042,.18,.11,[.04,.13,.05]);for(let N=0;N<7;N++){const X=-4.5+N*1.5,O=y+1.22+(N%2===0?.04:-.03),W=(N%3-1)*.16;r.addCylinder(X,0,O,.24,.22,.035,14,w,.8,!0),r.addCylinder(X,.035,O,.042,.034,.72,10,w,.8);for(let a0=0;a0<10;a0++){const r0=a0/10*Math.PI*2,o0=(a0+1)/10*Math.PI*2;r.addTube([X+Math.cos(r0)*.2,.28,O+Math.sin(r0)*.2],[X+Math.cos(o0)*.2,.28,O+Math.sin(o0)*.2],.012,4,w)}r.addCylinder(X,.73,O,.235,.235,.03,14,w,.8,!0),o.addCylinder(X,.76,O,.23,.225,.1,14,I,1,!0);const D=Math.cos(W),Y=Math.sin(W),K=Y*.21,n0=D*.21;r.addTube([X+K-D*.12,.76,O+n0+Y*.12],[X+K-D*.12,1.06,O+n0+Y*.12],.014,5,w),r.addTube([X+K+D*.12,.76,O+n0-Y*.12],[X+K+D*.12,1.06,O+n0-Y*.12],.014,5,w),o.addBox(X+K,1.04,O+n0,.42,.22,.08,I,1,W),m.push({x:X,z:O,r:.34,minY:0,maxY:1.2})}for(const N of[-7.6,7.6])r.addBox(N,2.35,-17.64,2.68,2.68,.1,k),s.addQuadUV([N-1.24,1.11,-17.56],[N+1.24,1.11,-17.56],[N+1.24,3.59,-17.56],[N-1.24,3.59,-17.56],0,0,1,1,[.95,.9,.82]);const A=[-7.8,-.4,7];for(const N of[-1,1]){const X=-N,O=N*11.8;h.addTube([N*9.5,d-.84,-10.8],[N*9.5,d-.84,10.4],.036,6,C);for(const W of[-11.8,-10,10,11.8]){const D=N*7.55;r.addCylinder(D,S,W,.15,.13,.04,10,w,1,!0),r.addCylinder(D,S+.04,W,.026,.026,.88,8,w),r.addFacetedSphere(D,S+.95,W,.045,6,8,w)}o.addTube([N*7.55,S+.84,10],[N*7.55,S+.62,10.9],.025,6,I),o.addTube([N*7.55,S+.62,10.9],[N*7.55,S+.84,11.8],.025,6,I);for(let W=0;W<A.length;W++){const D=A[W];a.addArchWall(O,S,D,7.2,d-S-.72,.56,3.7,2.35,1.25,Math.PI*.5,[.54,.42,.34],.45,!1,14),a.addBox(N*14.4,(d+S)*.5,D-3.6,5.2,d-S,.42,[.46,.35,.28],.45),l(N*14.4,D-3.6,5.2,.55,0,d),l(O,D-2.75,.65,1.75,0,d),l(O,D+2.75,.65,1.75,0,d),o.addDrapedCurtain(O+X*.36,D-2.02,O+X*.36,D-1.05,d-.95,S+.02,7,.075,I,.85),o.addDrapedCurtain(O+X*.36,D+1.05,O+X*.36,D+2.02,d-.95,S+.02,7,.075,I,.85),r.addBox(O+X*.4,S+1.42,D-1.56,.14,.06,.44,w),r.addBox(O+X*.4,S+1.42,D+1.56,.14,.06,.44,w);const Y=N*15.1;a.addBox(Y,S+.1,D,2.3,.2,3.9,[.36,.26,.2],.6),o.addBox(Y,S+.34,D,2.15,.32,3.7,I,.85),o.addBox(N*16.2,S+.96,D,.46,.96,3.8,F,.85),o.addCylinder(Y+X*.12,S+.5,D-1.45,.15,.15,.68,10,[.68,.08,.12],1,!0),o.addCylinder(Y+X*.12,S+.5,D+1.45,.15,.15,.68,10,[.68,.08,.12],1,!0);const K=N*16.64;r.addBox(K,S+2.28,D,.08,1.88,2.38,k),N===-1?s.addQuadUV([K+.06,S+1.4,D+1.12],[K+.06,S+1.4,D-1.12],[K+.06,S+3.16,D-1.12],[K+.06,S+3.16,D+1.12],0,0,1,1,[.95,.9,.82]):s.addQuadUV([K-.06,S+1.4,D-1.12],[K-.06,S+1.4,D+1.12],[K-.06,S+3.16,D+1.12],[K-.06,S+3.16,D-1.12],0,0,1,1,[.95,.9,.82]),h.addTube([N*16.52,S+3.45,D-1.45],[N*16.52,S+3.45,D+1.45],.03,6,W===1?p:C),l(Y,D,2.35,3.85,0,1.6);const n0=N*9.45,a0=N===-1?Math.PI*.42:-Math.PI*.58,r0=N===-1?Math.PI*1.58:Math.PI*.58;o.addCurvedBanquette(n0,S,D,1.12,1.88,.48,1.24,a0,r0,16,I,.95),o.addBox(n0+N*1.4,S+.64,D-.58,.24,.34,.34,[.3,.03,.08],1,.4,.2,.15*N),o.addBox(n0+N*1.4,S+.64,D+.58,.24,.34,.34,[.3,.03,.08],1,-.35,-.18,.15*N);const o0=n0+X*.22;r.addCylinder(o0,S,D,.3,.09,.6,14,w,.8,!0),r.addCylinder(o0,S+.58,D,.68,.68,.032,16,w,.8,!0),e.addCylinder(o0,S+.6,D,.65,.65,.035,16,[.34,.32,.36],.8,!0),r.addCylinder(o0,S+.635,D,.052,.044,.08,10,w,1,!0),h.addCylinder(o0,S+.7,D,.028,.028,.075,8,[14,7.6,2.2],1,!0),r.addCylinder(o0+X*.26,S+.635,D-.22,.085,.11,.19,10,w,1,!0),i.addBottle(o0+X*.26,S+.71,D-.22,.038,.15,.09,[.04,.13,.05]),i.addCylinder(o0-X*.22,S+.635,D+.24,.034,.008,.012,8,[.4,.42,.46],1,!0),i.addCylinder(o0-X*.22,S+.645,D+.24,.007,.007,.095,6,[.4,.42,.46]),i.addCylinder(o0-X*.22,S+.74,D+.24,.012,.038,.08,8,[.26,.05,.07]),m.push({x:o0,z:D,r:.72,minY:0,maxY:1.4})}}const U=14.4;n.addBox(0,c-.34,U,12.6,c,6.4,[.76,.68,.72],.55),e.addBox(0,c*.25,U-3.45,5.2,c*.5,.68,[.32,.3,.34],.5),r.addBox(0,c-.02,U-3.16,12.6,.045,.08,w),h.addTube([-6.2,c-.08,U-3.18],[6.2,c-.08,U-3.18],.022,6,M),a.addBox(0,c+.58,U-1.35,3.8,1.16,1.02,[.46,.34,.26],.55),e.addBox(0,c+1.18,U-1.35,3.96,.07,1.12,[.28,.26,.3],.6),r.addBox(0,c+.58,U-1.88,3.84,.05,.05,w),h.addBox(0,c+.84,U-1.88,2.8,.05,.04,C);for(const N of[-.95,.95])r.addBox(N,c+1.24,U-1.35,.54,.06,.44,V),r.addCylinder(N-.04,c+1.27,U-1.35,.17,.17,.025,16,V,1,!0),r.addCylinder(N-.04,c+1.296,U-1.35,.048,.048,.008,10,[.65,.12,.16],1,!0),r.addTube([N+.18,c+1.3,U-1.5],[N+.09,c+1.31,U-1.24],.008,5,w);r.addBox(0,c+1.25,U-1.35,.68,.07,.48,V),h.addBox(-.14,c+1.295,U-1.35,.06,.015,.28,[3,12,10.5]),h.addBox(0,c+1.295,U-1.35,.06,.015,.28,C),h.addBox(.14,c+1.295,U-1.35,.06,.015,.28,p);for(const N of[-3.4,3.4]){a.addBox(N,c+.85,U-1.15,1.05,1.7,.85,[.16,.14,.15],.6,N<0?.22:-.22);const X=N<0?.22:-.22,O=N-Math.sin(X)*.44,W=U-1.15-Math.cos(X)*.44;r.addBox(O,c+.56,W,.56,.56,.04,k,1,X),r.addBox(O,c+1.24,W,.44,.44,.04,w,1,X),l(N,U-1.15,1.15,.95,0,3)}l(0,U-1.35,4,1.25,0,2.5);for(const N of[-4.6,4.6])r.addBox(N,c+2.15,17.64,2.55,2.55,.1,k),s.addQuadUV([N+1.18,c+.98,17.56],[N-1.18,c+.98,17.56],[N-1.18,c+3.32,17.56],[N+1.18,c+3.32,17.56],0,0,1,1,[.95,.9,.82]);v.addQuadUV([2.85,c+1.35,17.48],[-2.85,c+1.35,17.48],[-2.85,c+3.55,17.48],[2.85,c+3.55,17.48],0,0,1,1,[1,.95,.98]),h.addTube([-2.3,c+2.45,17.56],[2.3,c+2.45,17.56],.055,6,C);const H=xa(g),_={minX:-16.2,maxX:16.2,minZ:-17,maxZ:17};function R(N,X){return Math.abs(N)>=7.25?{y:S,surface:"carpet"}:X>=11.2&&Math.abs(N)<=6.3?{y:c,surface:"carpet"}:X>=10.6&&X<11.2&&Math.abs(N)<=2.6?{y:c*.5,surface:"marble"}:{y:0,surface:"marble"}}function B(){return{y:0,nx:0,ny:1,nz:0}}const z=[{key:"marble",arrays:e.toArrays(),material:"marble",bakeAlbedo:[.1,.09,.11],castShadow:!0,isFloor:!0},{key:"velvet",arrays:o.toArrays(),material:"velvet",bakeAlbedo:[.34,.05,.07],castShadow:!0},{key:"walnut",arrays:a.toArrays(),material:"walnut",bakeAlbedo:[.18,.11,.08],castShadow:!0},{key:"carpet",arrays:n.toArrays(),material:"carpet",bakeAlbedo:[.22,.07,.1],castShadow:!0,isFloor:!0},{key:"deco_mural",arrays:s.toArrays(),material:"deco_mural",bakeAlbedo:[.28,.2,.1],castShadow:!1},{key:"brass",arrays:r.toArrays(),material:"brass",bakeAlbedo:[.55,.38,.14],castShadow:!0,lightmap:!1},{key:"bottle",arrays:i.toArrays(),material:"bottle",bakeAlbedo:[.16,.12,.08],castShadow:!1,lightmap:!1},{key:"emissive",arrays:h.toArrays(),material:"emissive",bakeAlbedo:[12,5,8],emissive:!0,castShadow:!1,lightmap:!1},{key:"mirrorball",arrays:x.toArrays(),material:"mirrorball",bakeAlbedo:[.85,.85,.9],castShadow:!1,dynamicSpinPos:[0,4.45,0],lightmap:!1},{key:"onyxPanel",arrays:u.toArrays(),emissiveTex:"onyx",gain:2.35,blackKey:!1,lightmap:!1},{key:"neonSign",arrays:v.toArrays(),emissiveTex:"neon_script",gain:4.8,blackKey:!0,lightmap:!1}],E=Co(z,t);return{id:"club",worldSize:40,waterY:g,waterGeo:H,isMirrorFloor:!0,vistas:ys,meshes:z,lmStats:E,navigation:{bounds:_,getGroundInfo:R,collide:(N,X,O,W)=>ko(N,X,O,W,b,m,_)},bakeEnv:{worldSize:40,waterY:g,sunDir:[0,1,0],sunColor:[0,0,0],skyZenith:[0,0,0],skyHorizon:[0,0,0],skyMie:[0,0,0],skyScale:0,probeMin:[-16.6,.4,-17.4],probeMax:[16.6,5.2,17.4],probeDims:[24,8,24],previewCam:[0,1.65,10.2],previewLook:[0,2.3,-12],floorClearance:.04,sppFloor:56,sppProbe:72,envFlags:1},skyConfig:{sunDir:[.16,.95,-.26],sunColor:[1.15,.52,.85],skyZenith:[.015,.008,.022],skyHorizon:[.032,.012,.032],skyMie:[.045,.015,.04],sunDiscColor:[0,0,0],skyScale:.16,fogCool:[.01,.004,.016],fogWarm:[.04,.014,.026],fogDensity:.0024,shadowExtent:18,shadowFocusDist:4,volumetricColor:[.85,.3,.56],volumetricIntensity:.08,ssaoStrength:.9,contrastBoost:.88,exposureBase:.94,indoorClubLights:!0},floorGridFn:B}}function xa(t){const e=new Float32Array([-7.1,t,-13.1,7.1,t,-13.1,7.1,t,11.6,-7.1,t,11.6]),o=new Float32Array([.45,.45,.45,.45]),a=new Float32Array([0,0,0,0,0,0,0,0]),n=new Uint32Array([0,2,1,0,3,2]);return{positions:e,depths:o,flows:a,indices:n}}const Ss=[{id:"aldwych",name:"Aldwych Street",subtitle:"Wet granite cobbles, broken Victorian facades, and St. Jude's framed against smoky St. Paul's",pos:[.4,19.5],startY:0,lookAt:[-.4,3.6,-16]},{id:"church",name:"St. Jude's Ruin",subtitle:"Smoky golden sunrise pouring through roofless Gothic limestone lancet arches",pos:[-1.2,-9.8],startY:0,lookAt:[0,5,-23.5]},{id:"kiosk",name:"The Red Kiosk",subtitle:"An intact K6 telephone box, A.R.P. sandbag shelter, and rainwater puddle",pos:[3.2,11.2],startY:0,lookAt:[-5.6,1.8,5.2]},{id:"hearth",name:"Ember Hearth",subtitle:"Smoldering charred timber and glowing coals warming soot-blackened Victorian masonry",pos:[1.8,-1],startY:0,lookAt:[8.8,1.4,-5.8]},{id:"rubble",name:"High Rubble Rise",subtitle:"Atop the fallen brick embankment overlooking the quiet dawn streetscape",pos:[-6.8,-1.8],startY:1.55,lookAt:[2.5,2.8,12]}];function Ma(t,e,o,a,n,s,r,i=0){const h=Math.cos(i),x=Math.sin(i),u=(m,l,d)=>[n+m*h+d*x,s+l,r-m*x+d*h],v=[.44,.011,.011],b=[.014,.015,.018];e.addBox(...u(0,.06,0),1.08,.12,1.08,[.34,.33,.31],.8,i),o.addBox(...u(0,1.15,0),.72,2.02,.72,b,1,i),t.addBox(...u(0,1.16,-.45),.94,2.12,.08,v,.8,i);for(const m of[-.43,.43])for(const l of[-.43,.43])t.addBox(...u(m,1.18,l),.11,2.14,.11,v,.8,i);t.addBox(...u(0,.28,.44),.86,.36,.07,v,.8,i),t.addBox(...u(-.44,.28,0),.07,.36,.86,v,.8,i),t.addBox(...u(.44,.28,0),.07,.36,.86,v,.8,i),t.addWindowMullionGrid(...u(0,.46,.45),.78,1.56,.024,3,6,i,v,0),t.addWindowMullionGrid(...u(-.45,.46,0),.78,1.56,.024,3,6,i+Math.PI*.5,v,0),t.addWindowMullionGrid(...u(.45,.46,0),.78,1.56,.024,3,6,i-Math.PI*.5,v,0),t.addBox(...u(0,2.18,0),.98,.24,.98,v,.8,i),a.addBox(...u(0,2.18,.495),.66,.11,.02,[2.8,2.5,1.9],.8,i),a.addBox(...u(.495,2.18,0),.02,.11,.66,[2.8,2.5,1.9],.8,i),t.addBox(...u(0,2.34,0),1.04,.09,1.04,v,.8,i),t.addBox(...u(0,2.44,0),.92,.13,.92,v,.8,i),t.addBox(...u(0,2.54,0),.74,.1,.74,v,.8,i),t.addBox(...u(0,2.61,0),.52,.06,.52,v,.8,i)}function so(t,e,o,a,n=.06,s=.08,r=!1){const i=[.02,.022,.025],h=.95;t.addCylinder(o,0,a,.16,.1,h,8,i,.8,!0),t.addCylinder(o,h,a,.13,.08,.18,8,i,.8,!0);const x=[o+n*3.8,4.35,a+s*3.8];t.addTube([o,h,a],x,.055,8,i);const u=3.58,v=o+n*2.95,b=a+s*2.95;t.addTube([v-.36,u,b],[v+.36,u,b],.022,6,i),t.addCylinder(x[0],x[1]-.06,x[2],.1,.18,.1,6,i,.8,!0);for(let m=0;m<6;m++){const l=m/6*Math.PI*2;t.addTube([x[0]+Math.cos(l)*.17,x[1]+.04,x[2]+Math.sin(l)*.17],[x[0]+Math.cos(l)*.24,x[1]+.44,x[2]+Math.sin(l)*.24],.012,4,i)}return t.addCylinder(x[0],x[1]+.44,x[2],.26,.04,.24,6,i,.8,!0),r&&e.addFacetedSphere(x[0],x[1]+.22,x[2],.08,6,8,[9.5,5.2,1.8]),x}function po(t,e,o,a=.65,n=10){const s=[.015,.016,.018];let r=e;for(let i=1;i<=n;i++){const h=i/n,x=Math.sin(h*Math.PI)*a,u=[e0(e[0],o[0],h),e0(e[1],o[1],h)-x,e0(e[2],o[2],h)];t.addTube(r,u,.012,4,s),r=u}}function ba(t=640){const e=new _0(!0),o=new _0(!0),a=new _0(!0),n=new _0(!0),s=new _0(!0),r=new _0(!0),i=new _0(!1),h=new _0(!1),x=new _0(!1),u=new _0(!1),v=new _0(!1),b=[],m=[],l=[],d=(z,E,N,X,O=0,W=16)=>{b.push({x0:z-N*.5,x1:z+N*.5,z0:E-X*.5,z1:E+X*.5,minY:O,maxY:W})},S=.018,c=It(1940),g=[.022,.017,.013],P=[.02,.022,.026];for(let O=0;O<36;O++){const W=O/36,D=(O+1)/36,Y=-Math.PI*.5+(W-.5)*Math.PI*2,K=-Math.PI*.5+(D-.5)*Math.PI*2,n0=[Math.cos(Y)*52,-2.5,Math.sin(Y)*52],a0=[Math.cos(K)*52,-2.5,Math.sin(K)*52],r0=[Math.cos(K)*52,26,Math.sin(K)*52],o0=[Math.cos(Y)*52,26,Math.sin(Y)*52],l0=W*2-.5,p0=D*2-.5;v.addQuadUV(n0,a0,r0,o0,l0,0,p0,1,[.95,.88,.8])}e.addBox(0,-.15,4,38,.3,60,[.78,.78,.82],.44),a.addBox(-11.5,.07,4,11.4,.14,54,[.62,.6,.58],.44),a.addBox(11.5,.07,4,11.4,.14,54,[.62,.6,.58],.44),a.addBox(-5.82,.08,4,.26,.16,52,[.54,.52,.5],.7),a.addBox(5.82,.08,4,.26,.16,52,[.54,.52,.5],.7),a.addArchWall(-4.6,0,-24.5,4.6,13,1.05,2.7,1.6,6.2,0,[.76,.73,.68],.34,!0,14),a.addArchWall(0,0,-24.5,5.2,14.6,1.05,3.2,1.8,7.6,0,[.78,.75,.7],.34,!0,14),a.addArchWall(4.6,0,-24.5,4.6,13,1.05,2.7,1.6,6.2,0,[.76,.73,.68],.34,!0,14);for(const z of[-7.4,-2.55,2.55,7.4])a.addBox(z,2.8,-24.4,.95,5.6,1.85,[.68,.65,.6],.38),a.addBox(z,7.4,-24.45,.78,4.6,1.55,[.68,.65,.6],.38),Math.abs(z)>5&&a.addBox(z,11.2,-24.5,1.25,3.4,1.35,[.64,.61,.57],.38);i.addWindowMullionGrid(-4.6,1.5,-24.5,2.45,5.2,.055,2,4,0,[.16,.15,.14],701),i.addWindowMullionGrid(0,1.7,-24.5,2.95,6.4,.06,3,5,0,[.16,.15,.14],702),i.addWindowMullionGrid(4.6,1.5,-24.5,2.45,5.2,.055,2,4,0,[.16,.15,.14],703),d(0,-24.5,16.5,1.6,0,15);for(const z of[-1,1]){const E=z*7.6;a.addArchWall(E,0,-21.2,5.6,10.4,.95,3.2,1.5,4.8,Math.PI*.5,[.72,.69,.65],.36,!0,12),a.addArchWall(E,0,-15.8,5.4,8.4,.95,3,1.4,4,Math.PI*.5,[.68,.65,.62],.36,!0,12),a.addMoldedColumn(E-z*.35,0,-18.5,.36,7.6,[.66,.63,.59],[.58,.55,.52],8),d(E,-18.5,1.3,11.5,0,12)}i.addTube([-7.4,8.8,-21],[1.4,1.1,-22.2],.16,6,g),i.addTube([7.4,7.4,-16.8],[.6,.22,-18.4],.15,6,g),i.addTube([-7.2,7.6,-15.5],[-2.2,9,-15.5],.14,6,g),i.addTube([7.2,8.4,-20.5],[3.6,9.6,-21.2],.13,6,g),a.addBox(0,.16,-22.3,4.6,.32,2.2,[.62,.59,.54],.5),a.addBox(0,.64,-22.5,3.2,.84,1.15,[.7,.67,.62],.5),d(0,-22.4,3.6,1.6,0,2);for(const[z,E,N,X]of[[-3.6,-19.2,.12,!1],[-3.8,-16.8,-.25,!0],[3.8,-19.8,-.18,!1]]){const O=[.055,.036,.022];X?(i.addBox(z,.28,E,2.6,.1,.45,O,.8,N,1.1,.1),i.addBox(z,.54,E+.2,2.6,.48,.08,O,.8,N,1.1,.1)):(i.addBox(z,.44,E,2.7,.08,.44,O,.8,N),i.addBox(z,.78,E+.18,2.7,.58,.08,O,.8,N),i.addBox(z-1.25,.44,E,.1,.88,.48,O,.8,N),i.addBox(z+1.25,.44,E,.1,.88,.48,O,.8,N))}const w=[[-9.5,8.2,3,2,!0],[-1,8.4,2,3,!1],[7.6,8.4,3,3,!0],[16.4,8.8,3,2,!1]],k=[[.02,.52,.48,.98],[.52,.52,.98,.98],[.02,.02,.48,.48],[.52,.02,.98,.48]],V=(z,E,N,X,O,W,D)=>{const[Y,K,n0,a0]=k[D],r0=Math.cos(W),o0=Math.sin(W),l0=X*.5,p0=O*.5,w0=(Q,L,Z)=>[z+Q*r0+Z*o0,E+L,N-Q*o0+Z*r0];u.addQuadUV(w0(-l0,-p0,0),w0(l0,-p0,0),w0(l0,p0,0),w0(-l0,p0,0),Y,K,n0,a0,[.92,.9,.86])};for(const z of[-1,1]){const E=z*9.4,N=z*16.5,X=z===-1?Math.PI*.5:-Math.PI*.5;for(let O=0;O<w.length;O++){const[W,D,Y,K,n0]=w[O],a0=Math.max(Y,K)*3.45,r0=[.78-O*.03,.72-O*.03,.68-O*.02];o.addBox(z*13,a0*.44,W-D*.5,7.2,a0*.88,.52,[.68,.62,.58],.42),o.addBox(z*13,a0*.4,W+D*.5,7.2,a0*.8,.52,[.66,.6,.56],.42),o.addBox(N,a0*.36,W,.65,a0*.72,D,[.64,.58,.54],.42),n.addBox(N-z*.36,4.8,W,.08,4.6,D-.6,[.82,.78,.74],.42),n.addBox(z*12.6,5.2,W-D*.5+.3,6.2,3.2,.08,[.8,.76,.72],.42);const o0=a0*.86;o.addBox(z*12.6,o0+1.1,W-D*.48,1.15,2.2,.82,[.66,.58,.54],.5),a.addBox(z*12.6,o0+2.25,W-D*.48,1.28,.16,.95,[.62,.59,.55],.6);for(const Q of[-.3,0,.3])o.addCylinder(z*12.6+Q,o0+2.33,W-D*.48,.11,.09,.52,8,[.46,.22,.14],.9,!0);const l0=E-z*.4;h.addTube([l0,.15,W-D*.48],[l0,a0*.72,W-D*.48],.052,6,P),h.addBox(l0,a0*.72,W-D*.48,.22,.24,.24,P);const p0=z===1&&O===0,w0=z===-1&&O===1;if(p0||w0){o.addBox(E,3.6,W-D*.38,.75,7.2,2.1,r0,.42),o.addBox(E,2.4,W+D*.38,.75,4.8,2,r0,.42),n.addBox(z*12.8,4.9,W+D*.5-.3,5.8,3,.08,[.8,.76,.72],.42);for(let Q=0;Q<7;Q++){const L=W-2.8+Q*.95,Z=2.6+c()*3.2;i.addTube([E,3.55,L],[E+z*Z,3.55-c()*1.1,L+(c()-.5)*.5],.1,6,g),Q%2===0&&i.addTube([E+z*.4,6.4,L],[E+z*4.8,4.8+c()*1.4,L],.11,6,g)}w0&&h.addBox(E+z*1.8,4.25,W+1.2,1.35,1.1,.06,P,1,.3,.18,.14),d(E+z*2.2,W,4.5,D,0,12)}else{o.addArchWall(E,0,W-D*.24,D*.48,3.6,.74,2.2,2.1,.85,Math.PI*.5,r0,.42,!1,10),o.addArchWall(E,0,W+D*.24,D*.48,3.6,.74,2.2,2.1,.85,Math.PI*.5,r0,.42,!1,10),a.addBox(E-z*.1,3.62,W,.94,.28,D+.12,[.7,.67,.62],.55),o.addArchWall(E,3.7,W-D*.24,D*.48,3.4,.7,1.55,1.9,.65,Math.PI*.5,r0,.42,!1,8),o.addArchWall(E,3.7,W+D*.24,D*.48,3.4,.7,1.55,1.9,.65,Math.PI*.5,r0,.42,!1,8),a.addBox(E-z*.1,7.12,W,.92,.24,D+.1,[.66,.63,.58],.55),i.addWindowMullionGrid(E,3.85,W-D*.24,1.48,2.35,.036,3,4,X,g,800+O*17+(z>0?50:0)),i.addWindowMullionGrid(E,3.85,W+D*.24,1.48,2.35,.036,3,4,X,g,811+O*19+(z>0?50:0)),i.addWindowMullionGrid(E,.2,W-D*.24,2.12,2.55,.04,3,4,X,g,823+O*23),Y>=3&&(o.addArchWall(E,7.2,W-D*.24,D*.48,3.2,.64,1.45,1.7,.6,Math.PI*.5,r0,.42,!1,8),i.addWindowMullionGrid(E,7.35,W-D*.24,1.38,2.1,.032,2,3,X,g,850+O*11)),K>=3&&!n0&&o.addArchWall(E,7.2,W+D*.24,D*.48,2.8,.64,1.45,1.5,.55,Math.PI*.5,r0,.42,!1,8);for(let L=0;L<5;L++){const Z=W-D*.38+L*(D*.19),J=7.3+(L%2===0?2.6:1.1);i.addTube([E,J,Z],[E+z*4.5,J+1.8-c()*1.2,Z+(c()-.5)*.4],.09,6,g)}z===-1&&O===2?V(E+.56,3.55,W,3.8,1.05,X,1):z===1&&O===2?V(E-.56,3.55,W,3.6,1.05,X,2):z===-1&&O===3&&V(E+.52,2.95,W-1.5,1.35,1.25,X,0);const Q=E-z*1.05;h.addTube([Q,.16,W-D*.44],[Q,.16,W+D*.44],.022,6,P),h.addTube([Q,1.04,W-D*.44],[Q,1.04,W+D*.44],.024,6,P);for(let L=W-D*.42;L<=W+D*.42;L+=.28){const Z=(Math.round(L*3)+O)%11===0?.14:0;h.addTube([Q,.14,L],[Q+Z,1.12,L],.012,4,P)}d(E,W,1.3,D,0,14)}}}s.addRubbleMound(0,0,26.2,9.5,4.2,2.3,1941,[.8,.75,.72],.5),o.addArchWall(-6.5,0,26.5,9,9.2,.9,3,2.5,1.2,0,[.7,.64,.6],.4),o.addArchWall(6.5,0,26.5,9,8,.9,3,2.2,1.1,0,[.68,.62,.58],.4);const I=[{cx:-6.8,cz:-1.8,rx:4.4,rz:4.6,h:1.65,seed:101,walkable:!0},{cx:6.9,cz:-8.6,rx:3.4,rz:3.6,h:1.25,seed:202,walkable:!0},{cx:-5.8,cz:-13.2,rx:3.2,rz:3,h:1.15,seed:303,walkable:!0},{cx:5.8,cz:4.4,rx:2.9,rz:3.2,h:1.05,seed:404,walkable:!0},{cx:-6.4,cz:13.8,rx:3.2,rz:2.8,h:.95,seed:505,walkable:!0}];for(const z of I)s.addRubbleMound(z.cx,0,z.cz,z.rx,z.rz,z.h,z.seed,[.86,.82,.78],.54),l.push(z);for(let z=0;z<58;z++){const E=(c()<.5?-1:1)*(3.2+c()*4.8),N=-20+c()*40;if(z%3===0)i.addBox(E,.025,N,.34+c()*.25,.03,.24+c()*.22,[.055,.06,.072],1,c()*3.14);else{const X=.1+c()*.22;s.addBox(E,X*.5,N,.24+c()*.34,X,.2+c()*.3,[.78,.73,.68],.9,c()*3.14)}}const F=(z,E,N,X,O=0)=>{r.addBox(z,X*.5+.14,E,N,X,.82,[.84,.78,.66],.95,O),r.addBox(z,X+.26,E,N*.88,.24,.62,[.8,.74,.62],.95,O),Math.abs(O)>.7?d(z,E,.95,N,0,X+.6):d(z,E,N,.95,0,X+.6)};F(-6.5,8.6,3.8,1.15,Math.PI*.5),F(6.8,-4.6,3.6,1.15,Math.PI*.5),F(6.5,11.4,3.4,1.05,Math.PI*.5),F(-4.2,-20.5,2.6,.95,.18),h.addCorrugatedSheet(7.4,.82,11.4,2.2,1.65,10,.035,[.16,.17,.18],Math.PI*.5,.38,0),V(-6.05,1.62,8.6,.82,.82,Math.PI*.5,0),Ma(h,a,i,x,-5.6,.14,5.2,Math.PI*.44),d(-5.6,5.2,1.18,1.18,0,2.8);const C=so(h,x,-5.6,13.8,.06,-.05,!1),M=so(h,x,5.6,15.2,-.1,.06,!0),p=so(h,x,5.6,1.6,.07,.04,!1),f=so(h,x,-5.6,-7.8,.14,-.08,!1);so(h,x,5.6,-13.4,-.08,.09,!1);for(const[z,E]of[[-5.6,13.8],[5.6,15.2],[5.6,1.6],[-5.6,-7.8],[5.6,-13.4]])m.push({x:z,z:E,r:.28,minY:0,maxY:4.5});po(h,[C[0],C[1]-.1,C[2]],[M[0],M[1]-.1,M[2]],1.35,12),po(h,[-8.9,6.8,7.6],[8.9,6.4,3.2],1.65,14),po(h,[p[0],p[1]-.1,p[2]],[f[0],f[1]-.1,f[2]],1.95,14),po(h,[8.9,5.2,-4.5],[4.2,.04,-3.2],.95,10);for(const[z,E]of[[-5.5,9.5],[-5.5,2.2],[5.5,8.2],[5.5,-6.2]])h.addCylinder(z,.14,E,.11,.085,.92,8,P,.8,!0),h.addFacetedSphere(z,1.09,E,.095,6,8,P);i.addBox(-2.2,.72,13,2.5,.14,.08,[.16,.11,.06],.8,.24),i.addBox(-2.2,.44,13,2.4,.12,.08,[.14,.095,.055],.8,.24),i.addTube([-3.1,0,12.7],[-2.9,.92,13.2],.05,6,g),i.addTube([-1.3,0,12.8],[-1.5,.92,13.3],.05,6,g),V(-2.15,.62,13.08,.84,.84,.24,3),d(-2.2,13,2.5,.65,0,1.2);{const N=[.12,.08,.045];i.addBox(4.4,.36,6.8,1.45,.1,.88,N,.8,-.55,.42,.15),i.addBox(4.4+.1,.56,6.8+.32,1.45,.34,.06,N,.8,-.55,.42,.15),i.addTube([4.4-.5,.22,6.8-.3],[4.4-1.5,.08,6.8-.9],.04,6,N),i.addTube([4.4-.3,.28,6.8+.2],[4.4-1.3,.12,6.8-.4],.04,6,N),h.addCylinder(4.4+.62,.36,6.8-.28,.38,.38,.06,12,P,1,!0),i.addBox(4.4-.9,.22,6.8+.85,.52,.44,.46,[.18,.12,.065],.9,.4),i.addBox(4.4-.3,.16,6.8+1.18,.44,.32,.38,[.15,.1,.055],.9,-.7),d(4.4,6.8,1.7,1.4,0,1.2)}{const z=[.24,.2,.14],E=[[5.3,.05,-2.5],[4.1,.04,-3.6],[3.6,.04,-5.2],[4.4,.04,-6.5],[5.8,.05,-7.2]];for(let N=0;N<E.length-1;N++)i.addTube(E[N],E[N+1],.048,6,z);h.addTube([5.8,.05,-7.2],[6.2,.07,-7.4],.036,6,[.55,.38,.12])}const y=6.75,T=-6.75;s.addRubbleMound(y,0,T,1.55,1.55,.46,777,[.22,.18,.15],.8);for(let z=0;z<18;z++){const E=z/18*Math.PI*2+c()*.4,N=.12+c()*.68,X=y+Math.cos(E)*N,O=T+Math.sin(E)*N,W=.28+(1-N)*.24,D=.72+c()*.75;x.addBox(X,W,O,.18+c()*.16,.1+c()*.08,.16+c()*.16,[9.2*D,1.45*D,.16*D],1,c()*3.14,c()*.6,c()*.6)}i.addTube([y-1.35,.22,T-.65],[y+1.25,.84,T+.55],.11,6,g),i.addTube([y+1.1,.26,T-.85],[y-1.15,.88,T+.85],.1,6,g),i.addTube([y-.75,.28,T+.95],[y+.85,.68,T-.75],.09,6,g);const A=wa(S),U={minX:-10.5,maxX:10.5,minZ:-23.4,maxZ:23};function H(z,E){let N=0,X="stone";Math.abs(z)>5.8&&E>-15.5&&(N=.14);for(const O of l){const W=(z-O.cx)/O.rx,D=(E-O.cz)/O.rz,Y=W*W+D*D;if(Y<1){const K=O.h*Math.pow(1-Y,1.35);K>N&&(N=K,X="gravel")}}return N<.05&&(Math.hypot((z-.6)/3.4,(E-7.8)/4.8)<1||Math.hypot((z+1.2)/3.2,(E+4.8)/4.4)<1||Math.hypot((z-.4)/2.6,(E+15.8)/3.2)<1)&&(X="water"),{y:N,surface:X}}function _(z,E){return{y:H(z,E).y,nx:0,ny:1,nz:0}}const R=[{key:"cobbles",arrays:e.toArrays(),material:"cobbles",bakeAlbedo:[.14,.14,.16],castShadow:!0,isFloor:!0},{key:"brick",arrays:o.toArrays(),material:"brick",bakeAlbedo:[.22,.12,.09],castShadow:!0},{key:"limestone",arrays:a.toArrays(),material:"limestone",bakeAlbedo:[.28,.26,.23],castShadow:!0},{key:"wallpaper",arrays:n.toArrays(),material:"wallpaper",bakeAlbedo:[.3,.26,.22],castShadow:!1},{key:"rubble",arrays:s.toArrays(),material:"rubble",bakeAlbedo:[.24,.19,.16],castShadow:!0,isFloor:!0},{key:"sandbag",arrays:r.toArrays(),material:"sandbag",bakeAlbedo:[.3,.25,.18],castShadow:!0},{key:"timber",arrays:i.toArrays(),material:"timber",bakeAlbedo:[.03,.025,.02],castShadow:!0,lightmap:!1},{key:"rediron",arrays:h.toArrays(),material:"rediron",bakeAlbedo:[.22,.06,.05],castShadow:!0,lightmap:!1},{key:"emissive",arrays:x.toArrays(),material:"emissive",bakeAlbedo:[12,2.2,.3],emissive:!0,castShadow:!1,lightmap:!1},{key:"signs",arrays:u.toArrays(),decal:!0,decalTex:"signs",decalTransparent:!1,roughness:.32,lightmap:!1},{key:"skyline",arrays:v.toArrays(),skyline:!0,skylineTex:"skyline",gain:1.18,lightmap:!1}],B=Co(R,t);return{id:"london",worldSize:64,waterY:S,waterGeo:A,vistas:Ss,meshes:R,lmStats:B,navigation:{bounds:U,getGroundInfo:H,collide:(z,E,N,X)=>ko(z,E,N,X,b,m,U)},bakeEnv:{worldSize:64,waterY:S,sunDir:[.1,.24,-.965],sunColor:[24,11.4,4.2],skyZenith:[.14,.22,.38],skyHorizon:[1.12,.56,.24],skyMie:[1.15,.56,.2],skyScale:.85,probeMin:[-14,.3,-25],probeMax:[14,13.5,25],probeDims:[24,10,28],previewCam:[.4,1.65,19.5],previewLook:[-.4,3.6,-16],floorClearance:.06,sppFloor:48,sppProbe:64,envFlags:1},skyConfig:{sunDir:[.1,.24,-.965],sunColor:[18,8.4,3],skyZenith:[.09,.15,.28],skyHorizon:[1.08,.48,.2],skyMie:[1.05,.46,.16],sunDiscColor:[16,7.8,2.8],skyScale:.86,fogCool:[.02,.028,.044],fogWarm:[.44,.2,.08],fogDensity:.0022,shadowExtent:28,shadowFocusDist:12,volumetricColor:[1.18,.58,.22],volumetricIntensity:.3,ssaoStrength:.94,contrastBoost:.92,exposureBase:.86},floorGridFn:_}}function wa(t){const e=[{cx:.6,cz:7.8,rx:3.4,rz:4.8,seed:1.1},{cx:-1.2,cz:-4.8,rx:3.2,rz:4.4,seed:2.7},{cx:.4,cz:-15.8,rx:2.6,rz:3.2,seed:4.3},{cx:-.6,cz:15.2,rx:2.5,rz:2.8,seed:5.9}],o=[],a=[],n=[],s=[];for(const r of e){const i=o.length/3,h=4,x=24;o.push(r.cx,t,r.cz),a.push(.15),n.push(0,0);for(let u=1;u<=h;u++){const v=u/h,b=(1-v)*.15;for(let m=0;m<x;m++){const l=m/x*Math.PI*2,d=.78+.18*Math.sin(l*3+r.seed)+.12*Math.cos(l*5-r.seed);o.push(r.cx+Math.cos(l)*r.rx*v*d,t,r.cz+Math.sin(l)*r.rz*v*d),a.push(b),n.push(0,0)}}for(let u=0;u<x;u++){const v=(u+1)%x;s.push(i,i+1+v,i+1+u)}for(let u=1;u<h;u++){const v=i+1+(u-1)*x,b=i+1+u*x;for(let m=0;m<x;m++){const l=(m+1)%x;s.push(v+m,v+l,b+l),s.push(v+m,b+l,b+m)}}}return{positions:new Float32Array(o),depths:new Float32Array(a),flows:new Float32Array(n),indices:new Uint32Array(s)}}async function ao(t=()=>{},e="./media/baked"){t("Loading C++ path-traced lightmaps",.15);const[o,a]=await Promise.all([fetch(`${e}/terrain_gi.bin`),fetch(`${e}/probes_sh.bin`)]);if(!o.ok)throw new Error(`Failed to fetch ${e}/terrain_gi.bin (${o.status})`);if(!a.ok)throw new Error(`Failed to fetch ${e}/probes_sh.bin (${a.status})`);const[n,s]=await Promise.all([o.arrayBuffer(),a.arrayBuffer()]);t("Uploading HDR irradiance volumes",.35);const r=new DataView(n);if(r.getUint32(0,!0)!==826885972)throw new Error("Invalid terrain_gi.bin magic");const h=r.getUint32(4,!0),x=r.getUint32(8,!0),u=h*x*4,v=new Uint16Array(n,16,u),b=new Uint8Array(n,16+u*2,h*x*4),m=new go(v,h,x,_e,no);m.magFilter=se,m.minFilter=se,m.wrapS=fe,m.wrapT=fe,m.generateMipmaps=!1,m.flipY=!1,m.needsUpdate=!0;const l=new go(b,h,x,_e,ss);l.magFilter=se,l.minFilter=se,l.wrapS=fe,l.wrapT=fe,l.generateMipmaps=!1,l.flipY=!1,l.needsUpdate=!0;const d=new DataView(s);if(d.getUint32(0,!0)!==827344979)throw new Error("Invalid probes_sh.bin magic");const c=d.getUint32(4,!0),g=d.getUint32(8,!0),P=d.getUint32(12,!0),w=new $0(d.getFloat32(16,!0),d.getFloat32(20,!0),d.getFloat32(24,!0)),k=new $0(d.getFloat32(28,!0),d.getFloat32(32,!0),d.getFloat32(36,!0)),V=c*g*P,I=new Uint16Array(s,40,V*12),F=new Uint16Array(V*4),C=new Uint16Array(V*4),M=new Uint16Array(V*4),p=new Uint16Array(V*4),f=15360;for(let _=0;_<V;_++){const R=_*12,B=_*4;F[B]=I[R],F[B+1]=I[R+1],F[B+2]=I[R+2],F[B+3]=f,C[B]=I[R+3],C[B+1]=I[R+4],C[B+2]=I[R+5],C[B+3]=0,M[B]=I[R+6],M[B+1]=I[R+7],M[B+2]=I[R+8],M[B+3]=0,p[B]=I[R+9],p[B+1]=I[R+10],p[B+2]=I[R+11],p[B+3]=0}function y(_){const R=new Es(_,c,g,P);return R.format=_e,R.type=no,R.magFilter=se,R.minFilter=se,R.wrapS=fe,R.wrapT=fe,R.wrapR=fe,R.generateMipmaps=!1,R.needsUpdate=!0,R}const T=y(F),A=y(C),U=y(M),H=y(p);return{terrainGITex:m,terrainBentTex:l,probeSH0:T,probeSHX:A,probeSHY:U,probeSHZ:H,probeMin:w,probeMax:k,dispose(){m.dispose(),l.dispose(),T.dispose(),A.dispose(),U.dispose(),H.dispose()}}}function ya(){const t=bo(20261213),e=[],o=[],a=[],n=[],s=[],r=[],i=[],h=[],x=[],u=[];function v(C,M,p=2.6){for(const f of So)if(Math.hypot(C-f.pos[0],M-f.pos[1])<p)return!0;return!1}function b(C,M,p){for(const f of e)if(Math.hypot(C-f.x,M-f.z)<p+f.radius*.8)return!0;return!1}function m(C){const M=dt(C.x,C.z),p={id:e.length,species:C.species,x:C.x,y:M-(C.sink??.28),z:C.z,height:C.height,radius:C.radius,leanX:C.leanX??(t()-.5)*.08,leanZ:C.leanZ??(t()-.5)*.08,seed:Math.floor(t()*1e9),hero:!!C.hero,crownDensity:C.crownDensity??1};return e.push(p),u.push({x:p.x,z:p.z,r:p.radius*1.15+.22}),p}const l=[{species:"fir",x:1.5,z:14.5,height:28.5,radius:1.08,leanX:-.02,leanZ:-.02,hero:!0},{species:"fir",x:9.8,z:12.2,height:29.5,radius:1.15,leanX:.02,leanZ:-.01,hero:!0},{species:"fir",x:-3.2,z:10.6,height:26,radius:.92,leanX:.04,leanZ:.02,hero:!0},{species:"oak",x:9.4,z:6.2,height:18.5,radius:.82,leanX:-.1,leanZ:-.04,hero:!0},{species:"maple",x:1.6,z:10.2,height:8.8,radius:.24,leanX:-.12,leanZ:-.08,hero:!0},{species:"oak",x:-7.2,z:1.5,height:19.5,radius:.88,leanX:.14,leanZ:.06,hero:!0},{species:"fir",x:6.8,z:2,height:26.5,radius:.96,leanX:-.03,leanZ:.02,hero:!0},{species:"maple",x:-5.8,z:6.8,height:8.2,radius:.22,leanX:.14,leanZ:-.08,hero:!0},{species:"oak",x:-16.8,z:-8.2,height:18,radius:.82,leanX:.16,leanZ:.03,hero:!0},{species:"maple",x:-3.4,z:-11.4,height:9.4,radius:.28,leanX:-.18,leanZ:.06,hero:!0},{species:"fir",x:-19.2,z:-15.6,height:28,radius:1.05,leanX:.03,leanZ:.02,hero:!0},{species:"fir",x:-6.8,z:-20.5,height:27,radius:.98,leanX:-.02,leanZ:.04,hero:!0},{species:"maple",x:-16.4,z:-17.2,height:7.8,radius:.23,leanX:.18,leanZ:.12,hero:!0},{species:"oak",x:5.2,z:-20,height:22,radius:1.28,leanX:-.05,leanZ:.08,hero:!0,crownDensity:1.25},{species:"fir",x:12.6,z:-18.2,height:27.5,radius:1.02,hero:!0},{species:"fir",x:-20.2,z:3.4,height:28,radius:1.1,hero:!0},{species:"oak",x:-19,z:11.2,height:19.5,radius:.86,leanX:.11,leanZ:-.08,hero:!0},{species:"fir",x:-11.8,z:12.8,height:26.5,radius:.95,hero:!0},{species:"maple",x:-12.6,z:2.2,height:7.6,radius:.21,leanX:-.12,leanZ:.1,hero:!0},{species:"birch",x:11.5,z:-6.8,height:15.8,radius:.27,leanX:.08,leanZ:.04,hero:!0},{species:"birch",x:10.6,z:-1.8,height:14.5,radius:.24,leanX:.06,leanZ:-.04,hero:!0},{species:"birch",x:19.5,z:-8.2,height:16.2,radius:.29,leanX:-.09,leanZ:.05,hero:!0},{species:"birch",x:21.4,z:-2,height:15.4,radius:.26,leanX:-.07,leanZ:-.03,hero:!0},{species:"birch",x:18.8,z:4.2,height:14.8,radius:.25,leanX:-.06,leanZ:-.06,hero:!0},{species:"birch",x:12.2,z:3.2,height:13.8,radius:.22,leanX:.07,leanZ:-.05,hero:!0},{species:"birch",x:15.6,z:-10.4,height:15.6,radius:.26,leanX:-.04,leanZ:.07,hero:!0},{species:"birch",x:20.6,z:1.5,height:13.2,radius:.21,leanX:-.1,leanZ:.02,hero:!0}];for(const C of l)m(C);for(let C=0;C<900&&e.length<104;C++){const M=t()*Math.PI*2,p=7.5+Math.pow(t(),.72)*34.5,f=Math.cos(M)*p,y=Math.sin(M)*p;if(Math.abs(f)>uo-4||Math.abs(y)>uo-4||dt(f,y)<gt+.52||Fe(f,y)<2.5||v(f,y,3.8)||yo(f,y)>.25&&t()<.96)continue;const U=p<24?5.2:4.4;if(b(f,y,U))continue;const H=Math.hypot(f-15.5,y+3),_=Math.hypot(f+15,y-6),R=t();let B="fir";H<12.5&&R<.65?B="birch":_<14&&R<.48?B=R<.26?"oak":"maple":R<.48?B="fir":R<.75?B="oak":R<.88?B="maple":B="birch";let z,E;B==="fir"?(z=t0(21,30,t()),E=t0(.55,1.02,t())):B==="oak"?(z=t0(14.5,20.5,t()),E=t0(.48,.86,t())):B==="birch"?(z=t0(11.5,16.5,t()),E=t0(.18,.3,t())):(z=t0(5.5,9.5,t()),E=t0(.14,.25,t())),m({species:B,x:f,z:y,height:z,radius:E,crownDensity:.85})}for(let C=0;C<54;C++){const M=C/54*Math.PI*2+(t()-.5)*.08,p=t0(36,45,t()),f=Math.cos(M)*p,y=Math.sin(M)*p;if(Math.abs(f)>uo-2.2||Math.abs(y)>uo-2.2)continue;const T=(f*-.71+y*-.56)/p;if(T>.55&&C%2===0||b(f,y,3.6))continue;const A=t()<.68?"fir":"oak";m({species:A,x:f,z:y,height:A==="fir"?t0(18,26,t()):t0(14,19,t()),radius:A==="fir"?t0(.58,.98,t()):t0(.5,.84,t()),crownDensity:T>.4?.55:.78})}o.push({name:"creek_nurse_log",start:[-5.6,dt(-5.6,-.4)+.22,-.4],end:[2.4,dt(2.4,2.2)+.16,2.2],radiusStart:.48,radiusEnd:.34,species:"fir",seed:101,hasFerns:!0,hasMushrooms:!0}),o.push({name:"fern_hollow_log",start:[-13.2,dt(-13.2,4.1)-.08,4.1],end:[-8.2,dt(-8.2,7.6)+.14,7.6],radiusStart:.54,radiusEnd:.4,species:"oak",seed:202,hasFerns:!0,hasMushrooms:!0}),o.push({name:"cathedral_log",start:[7.8,dt(7.8,10.8)+.14,10.8],end:[12.4,dt(12.4,13.2)+.12,13.2],radiusStart:.36,radiusEnd:.24,species:"fir",seed:303,hasFerns:!0,hasMushrooms:!0}),o.push({name:"birch_log",start:[11.4,dt(11.4,-4.4)+.12,-4.4],end:[15,dt(15,-7.8)+.1,-7.8],radiusStart:.24,radiusEnd:.16,species:"birch",seed:404,hasFerns:!1,hasMushrooms:!0}),o.push({name:"pool_bank_log",start:[-14.2,dt(-14.2,-5.2)+.18,-5.2],end:[-9.8,gt-.12,-7.4],radiusStart:.34,radiusEnd:.2,species:"oak",seed:505,hasFerns:!0,hasMushrooms:!0});const d=4.5,S=we(d);for(let C=0;C<6;C++){const M=C/5,p=t0(S+2.35,S-2.35,M),f=d+Math.sin(M*Math.PI*1.4)*.45+(t()-.5)*.2;n.push({x:p,y:gt-.1,z:f,rx:t0(.42,.58,t()),ry:.22,rz:t0(.36,.52,t()),rotY:t()*Math.PI*2,seed:Math.floor(t()*1e9)})}const c=[{x:-14.8,z:-18.2,s:[2.6,1.35,2],rotY:.4},{x:-11.4,z:-18,s:[2.4,1.25,1.9],rotY:-.3},{x:-13,z:-19.8,s:[3.2,1.65,2.2],rotY:.15},{x:-16.8,z:-16.2,s:[2.5,1.5,2.1],rotY:.8},{x:-9.2,z:-16.8,s:[2.1,1.15,1.8],rotY:-.5},{x:-13.2,z:-16.7,s:[1.5,.72,1.3],rotY:.2},{x:-15.4,z:-12.6,s:[1.9,1.05,1.6],rotY:1.1},{x:-6.2,z:-13.8,s:[1.8,.95,1.5],rotY:2},{x:.4,z:13.6,s:[1.35,.82,1.15],rotY:.6},{x:8.6,z:11.4,s:[1.45,.88,1.25],rotY:1.8},{x:-16.4,z:3.4,s:[1.85,1.15,1.55],rotY:.9},{x:-17.6,z:9.2,s:[1.65,1.05,1.4],rotY:2.3},{x:6.4,z:-19.2,s:[1.75,.95,1.45],rotY:.5}];for(const C of c){const M=dt(C.x,C.z)-C.s[1]*.25;a.push({x:C.x,y:M,z:C.z,sx:C.s[0],sy:C.s[1],sz:C.s[2],rotY:C.rotY,seed:Math.floor(t()*1e9),mossBoost:1}),C.s[0]>1.2&&u.push({x:C.x,z:C.z,r:Math.max(C.s[0],C.s[2])*.72})}for(let C=0;C<155;C++){const M=C<105;let p,f;if(M){f=t0(-18.5,24,t());const _=we(f),R=Ye(f),B=t()<.5?-1:1;p=_+B*(R*t0(.75,1.38,t()))}else{const _=t()*Math.PI*2,R=t0(4,32,t());p=Math.cos(_)*R,f=Math.sin(_)*R}if(Fe(p,f)<1.55||v(p,f,2.5))continue;const y=dt(p,f),T=M?t0(.28,1.08,Math.pow(t(),1.4)):t0(.45,1.45,Math.pow(t(),1.6)),A=T*t0(.85,1.42,t()),U=T*t0(.48,.85,t()),H=T*t0(.85,1.42,t());a.push({x:p,y:y-U*.44,z:f,sx:A,sy:U,sz:H,rotY:t()*Math.PI*2,seed:Math.floor(t()*1e9),mossBoost:y<gt+.32?.52:.96}),T>.95&&u.push({x:p,z:f,r:Math.max(A,H)*.68})}for(let C=0;C<2600&&s.length<740;C++){let M,p;if(C<220){const _=t()*Math.PI*2,R=Math.pow(t(),.72)*12.5;M=-14+Math.cos(_)*R,p=6.2+Math.sin(_)*R}else if(C<620){p=t0(-18.5,22,t());const _=t()<.5?-1:1;M=we(p)+_*(Ye(p)+t0(.25,4.6,t()))}else{const _=t()*Math.PI*2,R=t0(2,35,Math.sqrt(t()));M=Math.cos(_)*R,p=Math.sin(_)*R}const f=dt(M,p);if(f<gt+.14||Fe(M,p)<1.05||v(M,p,1.5))continue;const T=io(M,p)[1];if(T<.68||Math.hypot(M-15,p+3)<5.5&&t()<.65)continue;const U=Yo(M,p,f,T),H=t0(.72,1.52,Math.pow(t(),.9))*(.9+U.moss*.25);s.push({x:M,y:f-.04,z:p,scale:H,rotY:t()*Math.PI*2,frondCount:Math.floor(t0(7,11,t())),tint:t0(.78,1.08,t()),seed:Math.floor(t()*1e9)})}for(const C of o)if(C.hasFerns)for(let M=0;M<7;M++){const p=t0(.14,.86,(M+t()*.4)/7),f=t0(C.start[0],C.end[0],p),y=t0(C.start[1],C.end[1],p)+Math.sin(p*Math.PI)*.14,T=t0(C.start[2],C.end[2],p),A=t0(C.radiusStart,C.radiusEnd,p);s.push({x:f+(t()-.5)*.14,y:y+A*.8,z:T+(t()-.5)*.14,scale:t0(.45,.82,t()),rotY:t()*Math.PI*2,frondCount:7,tint:t0(.88,1.12,t()),seed:Math.floor(t()*1e9)})}for(let C=0;C<2e3&&r.length<480;C++){let M,p;if(C<340){const T=t()*Math.PI*2,A=Math.pow(t(),.72)*11;M=14.5+Math.cos(T)*A,p=-3+Math.sin(T)*A}else if(C<620){const T=Math.floor(t()*15),A=t()*Math.PI*2,U=t0(1.5,24,Math.sqrt(t()));M=Math.cos(A)*U+(T%2===0?2:-1),p=Math.sin(A)*U}else{const T=Ho[Math.floor(t()*Ho.length)],A=t()*Math.PI*2,U=Math.sqrt(t())*T.r*1.1;M=T.x+Math.cos(A)*U,p=T.z+Math.sin(A)*U}const f=dt(M,p);f<gt+.18||Fe(M,p)<.92||v(M,p,1.35)||io(M,p)[1]<.75||r.push({x:M,y:f-.03,z:p,scale:t0(.5,1.05,t()),rotY:t()*Math.PI*2,tint:t0(.84,1.08,t()),phase:t()*Math.PI*2})}for(let C=0;C<2800&&i.length<860;C++){let M,p;if(C<520){p=t0(-18.5,24,t());const T=t()<.5?-1:1;M=we(p)+T*(Ye(p)+t0(-.1,2.4,t()))}else if(C<820){const T=t()*Math.PI*2,A=Math.sqrt(t())*12;M=14.5+Math.cos(T)*A,p=-3+Math.sin(T)*A}else{const T=t()*Math.PI*2,A=t0(2,34,Math.sqrt(t()));M=Math.cos(T)*A,p=Math.sin(T)*A}const f=dt(M,p);f<gt+.02||Fe(M,p)<.85||v(M,p,1.2)||io(M,p)[1]<.72||i.push({x:M,y:f-.04,z:p,scale:t0(.58,1.28,t()),rotY:t()*Math.PI*2,tint:t0(.76,1.08,t()),phase:t()*Math.PI*2})}const g=[];for(let C=0;C<900&&g.length<185;C++){const M=t()*Math.PI*2,p=t0(13,42.5,Math.pow(t(),.78)),f=Math.cos(M)*p,y=Math.sin(M)*p,T=dt(f,y);T<gt+.45||Fe(f,y)<2.6||v(f,y,4.2)||yo(f,y)>.55||g.push({x:f,y:T-.12,z:y,scale:t0(.85,1.85,t()),rotY:t()*Math.PI*2,kind:t()<.55?"broadleaf":"conifer",tint:t0(.72,1.02,t())})}function P(C,M,p,f,y,T=.45){for(let A=0;A<y;A++){const U=t()*Math.PI*2,H=Math.pow(t(),.7)*T,_=C+Math.cos(U)*H,R=p+Math.sin(U)*H,B=dt(_,R);B<gt+.25||h.push({kind:f,x:_,y:B,z:R,scale:t0(.65,1.38,t()),rotY:t()*Math.PI*2,tiltX:(t()-.5)*.22,tiltZ:(t()-.5)*.22})}}for(const C of o){if(!C.hasMushrooms)continue;const p=(bo(C.seed)()-.5)*.45,f=C.end[0]-C.start[0],y=C.end[1]-C.start[1],T=C.end[2]-C.start[2],A=Math.hypot(f,T)||1,U=-T/A,H=f/A;for(let B=0;B<4;B++){const z=t0(.2,.8,(B+t()*.3)/4),E=Math.sin(z*Math.PI),N=C.start[0]+f*z+U*p*E,X=C.start[1]+y*z+E*.14,O=C.start[2]+T*z+H*p*E,W=t0(C.radiusStart,C.radiusEnd,z),D=B%2===0?1:-1;for(let Y=0;Y<3;Y++)h.push({kind:"bracket",x:N+U*D*(W*.78),y:X+(Y-1)*.07+W*.18,z:O+H*D*(W*.78),scale:t0(.78,1.25,t()),rotY:Math.atan2(U*D,H*D)+(t()-.5)*.3,tiltX:0,tiltZ:0})}const _=(C.start[0]+C.end[0])*.5,R=(C.start[2]+C.end[2])*.5;P(_+.65,null,R+.75,"chanterelle",7,.75),P(_-.75,null,R-.55,"amanita",6,.7)}for(let C=0;C<30;C++){const M=e[C%Math.min(e.length,38)];if(!M||Math.hypot(M.x,M.z)>28)continue;const p=t()*Math.PI*2,f=M.radius+t0(.25,.95,t()),y=M.x+Math.cos(p)*f,T=M.z+Math.sin(p)*f;if(dt(y,T)<gt+.28)continue;const U=C%3===0?"amanita":"chanterelle";if(P(y,null,T,U,Math.floor(t0(3,6,t())),.55),M.species!=="birch"&&C%2===0){const H=t()*Math.PI*2;for(let _=0;_<3;_++)h.push({kind:"bracket",x:M.x+Math.cos(H)*(M.radius*.85),y:M.y+.75+_*.13+t()*.3,z:M.z+Math.sin(H)*(M.radius*.85),scale:t0(.75,1.25,t()),rotY:Math.atan2(Math.cos(H),Math.sin(H)),tiltX:0,tiltZ:0})}}const w=[],k=[[14.5,-3,6.5],[3.5,11,5],[-3.5,3.5,4.5],[-11,5.5,4],[5.5,-13.5,5]];for(let C=0;C<32;C++){const M=k[C%k.length],p=M[0]+(t()-.5)*M[2],f=M[1]+(t()-.5)*M[2],y=Math.max(dt(p,f),gt)+t0(.65,2.35,t());w.push({cx:p,cy:y,cz:f,rx:t0(1.2,3.4,t()),rz:t0(1.2,3.4,t()),speed:t0(.38,.78,t())*(t()<.5?1:-1),phase:t()*Math.PI*2,flapSpeed:t0(9.5,14.5,t()),scale:t0(.08,.135,t()),hueShift:t()})}const V=[];for(let C=0;C<14;C++){const M=t0(-15.5,12,t()),p=we(M)+(t()-.5)*Ye(M)*1.1;V.push({cx:p,cy:gt+t0(.28,.95,t()),cz:M,rx:t0(.9,2.4,t()),rz:t0(1,2.8,t()),speed:t0(.75,1.45,t()),phase:t()*Math.PI*2})}const I=[];for(let C=0;C<14;C++){const M=t()*Math.PI*2,p=t0(.8,3.8,t());I.push({cx:-10.2+Math.cos(M)*p,cy:gt-t0(.28,.68,t()),cz:-10.4+Math.sin(M)*p,rx:t0(.8,2.2,t()),rz:t0(.7,2,t()),speed:t0(.22,.45,t())*(t()<.5?1:-1),phase:t()*Math.PI*2,scale:t0(.18,.34,t())})}const F=[];for(let C=0;C<10;C++)F.push({cx:(t()-.5)*20,cy:t0(12.5,22,t()),cz:(t()-.5)*20,rx:t0(9,22,t()),rz:t0(9,22,t()),speed:t0(.18,.34,t())*(t()<.5?1:-1),phase:t()*Math.PI*2,scale:t0(.22,.34,t())});return{trees:e,logs:o,boulders:a,steppingStones:n,ferns:s,wildflowers:r,grasses:i,shrubs:g,mushrooms:h,hangingMoss:x,colliders:u,butterflies:w,dragonflies:V,trout:I,birds:F}}class Nt{constructor(){this.pos=[],this.norm=[],this.uv=[],this.col=[],this.idx=[],this.vCount=0}addVertex(e,o,a,n,s,r,i,h,x=1,u=1,v=1){return this.pos.push(e,o,a),this.norm.push(n,s,r),this.uv.push(i,h),this.col.push(x,u,v),this.vCount++}addTri(e,o,a){this.idx.push(e,o,a)}toArrays(){return{positions:new Float32Array(this.pos),normals:new Float32Array(this.norm),uvs:new Float32Array(this.uv),colors:new Float32Array(this.col),indices:new Uint32Array(this.idx)}}}function jt(t,e,o){const a=Math.hypot(t,e,o)||1;return[t/a,e/a,o/a]}function co(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}function Sa(t){const e=Math.abs(t[1])<.92?[0,1,0]:[1,0,0],o=jt(...co(e,t)),a=jt(...co(t,o));return[o,a]}function Pa(t=216){const e=t+1,o=e*e,a=new Float32Array(o*3),n=new Float32Array(o*3),s=new Float32Array(o*2),r=new Float32Array(o*4),i=new Float32Array(o*2);for(let u=0;u<=t;u++){const v=u/t,b=(v-.5)*Uo;for(let m=0;m<=t;m++){const l=m/t,d=(l-.5)*Uo,S=u*e+m,c=dt(d,b),g=io(d,b),P=Yo(d,b,c,g[1]);a[S*3]=d,a[S*3+1]=c,a[S*3+2]=b,n[S*3]=g[0],n[S*3+1]=g[1],n[S*3+2]=g[2],s[S*2]=l,s[S*2+1]=v,r[S*4]=P.duff,r[S*4+1]=P.moss,r[S*4+2]=P.pebbles,r[S*4+3]=P.rock,i[S*2]=P.wetness,i[S*2+1]=P.trail}}const h=new Uint32Array(t*t*6);let x=0;for(let u=0;u<t;u++)for(let v=0;v<t;v++){const b=u*e+v,m=b+1,l=b+e,d=l+1;(v+u)%2===0?(h[x++]=b,h[x++]=l,h[x++]=m,h[x++]=m,h[x++]=l,h[x++]=d):(h[x++]=b,h[x++]=l,h[x++]=d,h[x++]=b,h[x++]=d,h[x++]=m)}return{positions:a,normals:n,uvs:s,weights:r,wetTrail:i,indices:h}}function Ke(t,e,o,a,n={}){const{uRepeat:s=1,vScale:r=.45,rootButtress:i=0,rootCount:h=6,rootPhase:x=0,capTop:u=!1,capBottom:v=!1,colBase:b=[.82,.8,.78],colTop:m=[1,1,1]}=n,l=e.length,d=[];let S=0;for(let c=0;c<l;c++){const g=e[c],P=o[c],w=c/Math.max(1,l-1);if(c>0){const y=e[c-1];S+=Math.hypot(g[0]-y[0],g[1]-y[1],g[2]-y[2])*r}let k;c===0?k=jt(e[1][0]-g[0],e[1][1]-g[1],e[1][2]-g[2]):c===l-1?k=jt(g[0]-e[c-1][0],g[1]-e[c-1][1],g[2]-e[c-1][2]):k=jt(e[c+1][0]-e[c-1][0],e[c+1][1]-e[c-1][1],e[c+1][2]-e[c-1][2]);const[V,I]=Sa(k),F=i>0?Math.pow(Math.max(0,1-w/.22),2.1)*i:0,C=t.vCount;d.push(C);const M=t0(b[0],m[0],Mt(0,.25,w)),p=t0(b[1],m[1],Mt(0,.25,w)),f=t0(b[2],m[2],Mt(0,.25,w));for(let y=0;y<=a;y++){const T=y/a,A=T*Math.PI*2,U=Math.cos(A),H=Math.sin(A);let _=1;if(F>.001){const D=.5+.5*Math.cos(A*h+x+Math.sin(A*2)*.6);_=1+F*(.28+.85*Math.pow(D,1.8))}const R=P*_,B=V[0]*U+I[0]*H,z=V[1]*U+I[1]*H,E=V[2]*U+I[2]*H,[N,X,O]=jt(B,z,E),W=F>.01?t0(.68,1,it((_-1)/(F*.9+.01),0,1)):1;t.addVertex(g[0]+B*R,g[1]+z*R,g[2]+E*R,N,X,O,T*s,S,M*W,p*W,f*W)}}for(let c=0;c<l-1;c++){const g=d[c],P=d[c+1];for(let w=0;w<a;w++){const k=g+w,V=g+w+1,I=P+w,F=P+w+1;t.addTri(k,V,I),t.addTri(V,F,I)}}if(u&&l>1){const c=e[l-1],g=t.addVertex(c[0],c[1],c[2],0,1,0,.5,S+.1,m[0]*.72,m[1]*.65,m[2]*.55),P=d[l-1];for(let w=0;w<a;w++)t.addTri(P+w,P+w+1,g)}if(v&&l>1){const c=e[0],g=t.addVertex(c[0],c[1],c[2],0,.5,0,.5,0,b[0]*.65,b[1]*.58,b[2]*.48),P=d[0];for(let w=0;w<a;w++)t.addTri(P+w+1,P+w,g)}}function Je(t,e,o,a,n,s,r,i,h){const x=jt(o[0],o[1],o[2]);let u=jt(a[0],a[1],a[2]);const v=jt(...co(u,x));u=jt(...co(x,v));const b=2,m=2,l=t.vCount;for(let S=0;S<=m;S++){const c=S/m;for(let g=0;g<=b;g++){const P=g/b,w=(P-.5)*n,k=-(P-.5)*(P-.5)*4*i,V=-c*c*r,I=c*s,F=e[0]+x[0]*I+u[0]*w+v[0]*(k+V),C=e[1]+x[1]*I+u[1]*w+v[1]*(k+V)-c*c*r*.25,M=e[2]+x[2]*I+u[2]*w+v[2]*(k+V),[p,f,y]=jt(v[0]*.72+x[0]*.35+u[0]*(P-.5)*.4,v[1]*.72+.42+x[1]*.2,v[2]*.72+x[2]*.35+u[2]*(P-.5)*.4),T=t0(.84,1.08,c);t.addVertex(F,C,M,p,f,y,P,c,h[0]*T,h[1]*T,h[2]*T)}}const d=b+1;for(let S=0;S<m;S++)for(let c=0;c<b;c++){const g=l+S*d+c,P=g+1,w=g+d,k=w+1;t.addTri(g,P,w),t.addTri(P,k,w)}}function Ca(t,e,o,a=1,n=null){const s=bo(t.seed),{species:r,x:i,y:h,z:x,height:u,radius:v,leanX:b,leanZ:m,crownDensity:l}=t,d=t.hero,S=a>0?d?12:8:6,c=a>0?d?12:8:6,g=[],P=[],w=r==="oak"?.85:r==="maple"?.72:r==="birch"?.55:.25,k=s()*Math.PI*2,V=s()*Math.PI*2;for(let C=0;C<=S;C++){const M=C/S,p=Math.sin(M*Math.PI*1.15)*w,f=Math.sin(M*Math.PI*2.2)*w*.28,y=i+b*u*M*M+Math.cos(k)*p+Math.cos(V)*f,T=h+u*M,A=x+m*u*M*M+Math.sin(k)*p+Math.sin(V)*f;g.push([y,T,A]);const U=r==="fir"?Math.pow(1-M*.92,.85):r==="oak"?Math.pow(1-M*.78,.95):Math.pow(1-M*.88,.9);P.push(Math.max(.035,v*U))}Ke(e,g,P,c,{uRepeat:r==="birch"?1.5:Math.max(2,Math.round(v*3.5)),vScale:r==="birch"?.55:.36,rootButtress:r==="fir"?.82:r==="oak"?.94:r==="maple"?.42:.26,rootCount:r==="oak"?6:7,rootPhase:s()*Math.PI*2,capTop:!0,colBase:[.68,.7,.65],colTop:[1,1,1]});function I(C){const M=it(C,0,1)*S,p=Math.min(S-1,Math.floor(M)),f=M-p,y=g[p],T=g[p+1];return[t0(y[0],T[0],f),t0(y[1],T[1],f),t0(y[2],T[2],f),t0(P[p],P[p+1],f)]}if(d&&(r==="oak"||r==="fir")){const C=r==="oak"?5:4;for(let M=0;M<C;M++){const p=M/C*Math.PI*2+(s()-.5)*.45,f=v*t0(1.65,2.55,s()),y=[],T=[];for(let A=0;A<=5;A++){const U=A/5,H=Math.sin(U*Math.PI*1.5)*.16,_=i+Math.cos(p+H)*(v*.42+f*U),R=x+Math.sin(p+H)*(v*.42+f*U),B=dt(_,R),z=Math.sin(U*Math.PI)*v*.14,E=t0(h+v*.42,B-.12,Math.pow(U,.55))+z;y.push([_,E,R]),T.push(v*t0(.32,.05,U))}Ke(e,y,T,6,{uRepeat:1,vScale:.72,capTop:!0,colBase:[.62,.68,.58]})}}const F=Math.hypot(i,x)<30;if(r==="fir"){const C=Math.round((d?11:8)*l);for(let y=0;y<C;y++){const T=y/Math.max(1,C-1),A=t0(.42,.96,T),[U,H,_,R]=I(A),B=u*t0(.21,.055,Math.pow(T,.85))*t0(.84,1.18,s()),z=T>.82?3:d?4:3,E=y*2.39996+s()*.5;for(let N=0;N<z;N++){const X=E+N/z*Math.PI*2+(s()-.5)*.35,O=B*t0(.75,1.15,s()),W=Math.cos(X),D=Math.sin(X),Y=[U+W*R*.5,H,_+D*R*.5],K=[U+W*O*.52,H-O*t0(.14,.22,1-T),_+D*O*.52],n0=[U+W*O,H-O*t0(.16,.05,T),_+D*O];O>1.2&&(Ke(e,[Y,K,n0],[R*.34,R*.16,.03],5,{uRepeat:1,vScale:.8,capTop:!0,colBase:[.7,.7,.68]}),n&&F&&y<3&&(d||s()<.32)&&n.push({x:K[0],y:K[1]+.04,z:K[2],width:t0(.75,1.35,s()),height:t0(1.2,2.3,s()),rotY:X+Math.PI*.5}));const a0=2;for(let r0=0;r0<a0;r0++){const o0=t0(.42,.95,r0/Math.max(1,a0-1)),l0=t0(Y[0],n0[0],o0),p0=t0(Y[1],n0[1],o0)-(1-Math.abs(o0-.5)*2)*.12,w0=t0(Y[2],n0[2],o0),Q=O*t0(.56,.44,o0)*t0(.9,1.15,s()),L=(r0%2===0?1:-1)*t0(.15,.48,s()),Z=X+L,J=[Math.cos(Z),t0(-.15,.22,T),Math.sin(Z)],u0=[-Math.sin(Z),(s()-.5)*.32,Math.cos(Z)],s0=t0(.74,1.08,T*.6+o0*.4);Je(o,[l0,p0,w0],J,u0,Q*1.12,Q*1.18,Q*.2,Q*.13,[s0*.96,s0*1.04,s0*.92]),r0===a0-1&&d&&Je(o,[l0,p0+.12,w0],[Math.cos(Z),t0(.08,.36,T),Math.sin(Z)],[-Math.sin(Z)*.6,.72,Math.cos(Z)*.6],Q*.88,Q*.98,Q*.13,Q*.11,[s0*.92,s0*1,s0*.88])}}}const[M,p,f]=I(.97);for(let y=0;y<3;y++){const T=y/3*Math.PI*2;Je(o,[M,p-.5,f],[Math.cos(T)*.35,.95,Math.sin(T)*.35],[-Math.sin(T),0,Math.cos(T)],2,2.5,.2,.14,[1,1.06,.95])}}else if(r==="oak"||r==="maple"){const C=r==="maple",M=Math.round((d?C?5:7:C?4:5)*l);for(let p=0;p<M;p++){const f=p/Math.max(1,M-1),y=t0(C?.42:.48,.92,f),[T,A,U,H]=I(y),_=p*2.39996+s()*.65,R=Math.cos(_),B=Math.sin(_),z=u*t0(C?.52:.44,C?.3:.26,f)*t0(.85,1.2,s()),E=t0(C?.3:.38,.7,f),N=[],X=[];for(let W=0;W<=4;W++){const D=W/4,Y=Math.sin(D*Math.PI*1.3+p)*z*.14,K=T+R*z*D-B*Y,n0=A+z*D*E+Math.sin(D*Math.PI)*z*.16,a0=U+B*z*D+R*Y;N.push([K,n0,a0]),X.push(Math.max(.03,H*t0(.56,.12,D)))}if(Ke(e,N,X,d?7:5,{uRepeat:1.5,vScale:.55,capTop:!0}),n&&F&&p<4){const W=N[2];n.push({x:W[0],y:W[1]+.04,z:W[2],width:t0(.85,1.55,s()),height:t0(1.3,2.5,s()),rotY:_+Math.PI*.5})}const O=d?4:3;for(let W=0;W<O;W++){const D=t0(.5,1,W/Math.max(1,O-1)),Y=Math.min(3,Math.floor(D*4)),K=D*4-Y,n0=t0(N[Y][0],N[Y+1][0],K),a0=t0(N[Y][1],N[Y+1][1],K),r0=t0(N[Y][2],N[Y+1][2],K),o0=C?t0(1.3,2,s()):t0(1.85,2.95,s());for(let l0=0;l0<2;l0++){const p0=_+(l0-.5)*1.3+(s()-.5)*.65,w0=t0(-.08,.52,s()),Q=[Math.cos(p0),w0,Math.sin(p0)],L=[-Math.sin(p0),(s()-.5)*.45,Math.cos(p0)],Z=t0(.76,1.14,f*.45+D*.55),J=C?[Z*1.1,Z*1.14,Z*.76]:[Z*.96,Z*1.05,Z*.86];Je(o,[n0+(s()-.5)*.5,a0+(s()-.5)*.35,r0+(s()-.5)*.5],Q,L,o0*1.08,o0*1.08,o0*.22,o0*.14,J)}}}}else if(r==="birch"){const C=d?10:7;for(let M=0;M<C;M++){const p=M/Math.max(1,C-1),f=t0(.34,.95,p),[y,T,A,U]=I(f),H=M*2.39996+s()*.5,_=Math.cos(H),R=Math.sin(H),B=u*t0(.32,.14,p)*t0(.85,1.2,s()),z=[y,T,A],E=[y+_*B*.55,T+B*.42,A+R*B*.55],N=[y+_*B,T+B*.36,A+R*B];Ke(e,[z,E,N],[U*.42,U*.2,.02],5,{uRepeat:1,vScale:.9,capTop:!0});for(let X=0;X<(d?3:2);X++){const O=t0(.45,1,X/2),W=t0(z[0],N[0],O),D=t0(z[1],N[1],O),Y=t0(z[2],N[2],O),K=H+(X-1)*.9+(s()-.5)*.5,n0=t0(1.75,2.75,s()),a0=t0(.85,1.16,p*.5+O*.5);Je(o,[W,D,Y],[Math.cos(K),t0(.1,.45,s()),Math.sin(K)],[-Math.sin(K),(s()-.5)*.4,Math.cos(K)],n0,n0*1.08,n0*.25,n0*.12,[a0*1.06,a0*1.08,a0*.8])}}}}function ka(t,e){const o=bo(t.seed),a=12,n=[],s=[],r=t.end[0]-t.start[0],i=t.end[1]-t.start[1],h=t.end[2]-t.start[2],x=(o()-.5)*.45,u=Math.hypot(r,h)||1,v=-h/u,b=r/u;for(let m=0;m<=a;m++){const l=m/a,d=Math.sin(l*Math.PI);n.push([t.start[0]+r*l+v*x*d,t.start[1]+i*l+d*.14,t.start[2]+h*l+b*x*d]);const S=Mt(0,.12,l)*Mt(1,.88,l),c=1+.08*Math.sin(l*17+t.seed);s.push(t0(t.radiusStart,t.radiusEnd,l)*c*t0(.68,1,S))}Ke(e,n,s,10,{uRepeat:2,vScale:.48,rootButtress:.22,rootCount:5,rootPhase:o()*6.28,capTop:!0,capBottom:!0,colBase:[.76,.8,.72],colTop:[.74,.78,.7]})}function Ne(t,e,o,a){const n=Math.sin(t*127.1+e*311.7+o*74.7+a*.0013)*43758.5453;return n-Math.floor(n)}function Jo(t,e,o,a){const n=Math.floor(t),s=Math.floor(e),r=Math.floor(o),i=t-n,h=e-s,x=o-r,u=i*i*(3-2*i),v=h*h*(3-2*h),b=x*x*(3-2*x),m=Ne(n,s,r,a),l=Ne(n+1,s,r,a),d=Ne(n,s+1,r,a),S=Ne(n+1,s+1,r,a),c=Ne(n,s,r+1,a),g=Ne(n+1,s,r+1,a),P=Ne(n,s+1,r+1,a),w=Ne(n+1,s+1,r+1,a);return t0(t0(t0(m,l,u),t0(d,S,u),v),t0(t0(c,g,u),t0(P,w,u),v),b)}function ts(t,e,o=!1){const a=o?7:9,n=o?12:14,{x:s,y:r,z:i,rotY:h,seed:x}=t,u=t.sx??t.rx??1,v=t.sy??t.ry??1,b=t.sz??t.rz??1,m=Math.cos(h),l=Math.sin(h),d=[];for(let g=0;g<=a;g++){const P=g/a,w=P*Math.PI,k=Math.sin(w),V=Math.cos(w),I=[];for(let F=0;F<=n;F++){const C=F/n,M=C*Math.PI*2,p=k*Math.cos(M),f=V,y=k*Math.sin(M),T=Jo(p*1.9+4.1,f*2.4+1.7,y*1.9-2.3,x),A=Jo(p*4.2-1.3,f*5+3.1,y*4.2+.9,x+77),U=Math.sin(f*9+T*3)*.055;let H=.78+T*.34+A*.12+U;o&&(H=.86+T*.18+A*.06);let _=p*u*H,R=f*v*H,B=y*b*H;o&&R>v*.45&&(R=t0(R,v*.56,.72)),R<-v*.42&&(R=-v*.42);const z=s+_*m-B*l,E=r+R,N=i+_*l+B*m;I.push([z,E,N,C*2,P*2])}d.push(I)}const S=e.vCount,c=n+1;for(let g=0;g<=a;g++)for(let P=0;P<=n;P++){const w=d[g][P],k=d[g][(P-1+n)%n],V=d[g][(P+1)%n],I=d[Math.max(0,g-1)][P],F=d[Math.min(a,g+1)][P],C=[V[0]-k[0],V[1]-k[1],V[2]-k[2]],M=[F[0]-I[0],F[1]-I[1],F[2]-I[2]];let[p,f,y]=jt(...co(M,C));g===0&&(p=0,f=1,y=0),g===a&&(p=0,f=-1,y=0);const T=t.mossBoost??.9;e.addVertex(w[0],w[1],w[2],p,f,y,w[3],w[4],T,1,1)}for(let g=0;g<a;g++)for(let P=0;P<n;P++){const w=S+g*c+P,k=w+1,V=w+c,I=V+1;g>0&&e.addTri(w,V,k),g<a-1&&e.addTri(k,V,I)}}function Ta(t=9){const e=new Nt,o=2.39996323;for(let a=0;a<t;a++){const n=a<3?0:1,s=a*o,r=Math.cos(s),i=Math.sin(s),h=n===0?.68:.96+a%3*.1,x=h*.5,u=n===0?1.12:.72+a%2*.14,v=n===0?.42:.78,b=5,m=e.vCount;for(let l=0;l<=b;l++){const d=l/b,S=Math.sin(d*Math.PI*.56)*h*Math.cos(u*.45),c=Math.sin(u)*d*h-v*d*d*h*.55+.04,g=Math.sin(u)*h-2*v*d*h*.55,P=Math.cos(d*Math.PI*.56)*Math.PI*.56*h*Math.cos(u*.45),[w,k]=jt(-g,Math.max(.25,P),0);for(let V=0;V<=1;V++){const I=V,F=(I-.5)*x,C=r*S-i*F,M=c-Math.abs(I-.5)*.05,p=i*S+r*F,[f,y,T]=jt(r*w-i*(I-.5)*.25,Math.max(.35,k),i*w+r*(I-.5)*.25),A=t0(.7,1.05,d);e.addVertex(C,M,p,f,y,T,I,d,A,A,A)}}for(let l=0;l<b;l++){const d=m+l*2;e.addTri(d,d+1,d+2),e.addTri(d+1,d+3,d+2)}}return e.toArrays()}function es(t=3,e=.78,o=.72,a=.22){const n=new Nt;for(let s=0;s<t;s++){const r=s/t*Math.PI+s%2*.25,i=Math.cos(r),h=Math.sin(r),x=3,u=n.vCount;for(let v=0;v<=x;v++){const b=v/x,m=b*b*a;for(let l=0;l<=2;l++){const d=l/2,S=(d-.5)*e,c=-(d-.5)*(d-.5)*.14,g=i*S-h*(m+c),P=b*o,w=h*S+i*(m+c),k=t0(.72,1.04,b);n.addVertex(g,P,w,-h*.35,.92,i*.35,d,b,k,k,k)}}for(let v=0;v<x;v++)for(let b=0;b<2;b++){const m=u+v*3+b;n.addTri(m,m+1,m+3),n.addTri(m+1,m+4,m+3)}}return n.toArrays()}function Aa(){const t=new Nt,e=6,o=2.39996323;for(let a=0;a<e;a++){const n=a*o,s=a<2?.65:.28+a%2*.18,r=[Math.cos(n)*Math.cos(s),Math.sin(s),Math.sin(n)*Math.cos(s)],i=[-Math.sin(n),.15,Math.cos(n)],h=a<2?1.55:1.95,x=a<2?.95:.78;Je(t,[Math.cos(n)*.15,.15+a%3*.25,Math.sin(n)*.15],r,i,h,h*1.05,.35,.18,[x*.88,x*1,x*.82])}return t.toArrays()}function Ba(){const t=new Nt,e=4;for(let o=0;o<2;o++){const a=o*Math.PI*.52,n=Math.cos(a),s=Math.sin(a),r=t.vCount;for(let i=0;i<=e;i++){const h=i/e,x=Math.sin(h*Math.PI)*.08;for(let u=0;u<=1;u++){const v=u,b=v-.5,m=n*b-s*x,l=-h,d=s*b+n*x;t.addVertex(m,l,d,-s,.25,n,v,1-h,.86,.92,.8)}}for(let i=0;i<e;i++){const h=r+i*2;t.addTri(h,h+1,h+2),t.addTri(h+1,h+3,h+2)}}return t.toArrays()}function Ps(t,e,o,a,n=0){const s=e.length,r=t.vCount;for(let h=0;h<s;h++){const[x,u,v]=e[h],b=e[Math.max(0,h-1)],m=e[Math.min(s-1,h+1)],l=m[0]-b[0],d=m[1]-b[1],[S,c]=jt(d,-l,0);for(let g=0;g<=o;g++){const P=g/o,w=P*Math.PI*2,k=1+n*Math.sin(w*5+u*12)*Mt(.02,.14,x),V=x*k,I=Math.cos(w),F=Math.sin(w),C=a(h,s,P,w,x,u);t.addVertex(I*V,u,F*V,I*S,c,F*S,P,v,C[0],C[1],C[2])}}const i=o+1;for(let h=0;h<s-1;h++)for(let x=0;x<o;x++){const u=r+h*i+x;t.addTri(u,u+1,u+i),t.addTri(u+1,u+i+1,u+i)}}function za(){const t=new Nt;return Ps(t,[[.015,0,0],[.014,.04,.2],[.022,.08,.45],[.046,.115,.68],[.07,.132,.85],[.066,.138,.92],[.034,.118,.96],[.004,.108,1]],12,o=>{const a=o/7;return[t0(.45,.72,a),t0(.24,.34,a),t0(.04,.025,a)]},.16),t.toArrays()}function Da(){const t=new Nt;return Ps(t,[[.024,0,0],[.026,.02,.1],[.015,.06,.25],[.014,.11,.42],[.022,.118,.48],[.013,.132,.54],[.074,.135,.62],[.082,.148,.72],[.072,.175,.82],[.046,.198,.92],[.003,.208,1]],14,(o,a,n,s)=>o<=5?[.58,.54,.44]:o===6?[.38,.34,.26]:Math.sin(s*7+o*2.1)*Math.cos(o*3.7-s*3)>.64&&o>=7&&o<=9?[.74,.7,.58]:[.48,.038,.022],.04),t.toArrays()}function Ia(){const t=new Nt,e=10,o=4,a=t.vCount;for(let s=0;s<=o;s++){const r=s/o,i=t0(.015,.14,r),h=t0(.03,.006,r);for(let x=0;x<=e;x++){const u=x/e,v=(u-.5)*Math.PI*1.15,b=Math.sin(u*Math.PI*5)*.008*r,m=Math.sin(v)*i,l=Math.cos(v)*i,d=h+b,S=.5+.5*Math.sin(r*16),c=t0(.16,.58,r*.72+S*.28),g=t0(.09,.44,r*.78+S*.22),P=t0(.04,.26,r*.82);t.addVertex(m,d,l,Math.sin(v)*.25,.95,Math.cos(v)*.25,u,r,c,g,P)}}const n=e+1;for(let s=0;s<o;s++)for(let r=0;r<e;r++){const i=a+s*n+r;t.addTri(i,i+n,i+1),t.addTri(i+1,i+n,i+n+1)}return t.toArrays()}function Ra(){const t=new Nt,e=[0,.5,1],o=[0,1];for(let a=0;a<2;a++)for(let n=0;n<3;n++){const s=e[n],r=o[a],i=(s-.5)*2,h=(r-.5)*2,x=Math.abs(i);t.addVertex(i,0,h,0,1,0,s,1-r,x,1,1)}return t.addTri(0,3,1),t.addTri(1,3,4),t.addTri(1,4,2),t.addTri(2,4,5),t.toArrays()}function Wa(){const t=new Nt,e=[[0,0,.04],[-.005,.004,.015],[.005,.004,.015],[0,-.003,-.045]],o=t.addVertex(...e[0],0,1,0,0,0,.05,.24,.3),a=t.addVertex(...e[1],-1,.5,0,0,0,.04,.2,.26),n=t.addVertex(...e[2],1,.5,0,0,0,.04,.2,.26),s=t.addVertex(...e[3],0,1,0,0,0,.03,.16,.22);t.addTri(o,a,n),t.addTri(a,s,n);const r=[[.012,.046,.005],[.002,.042,-.008]];for(const[i,h,x]of r)for(const u of[-1,1]){const v=t.addVertex(0,.003,i,0,1,0,0,0,.36,.44,.42),b=t.addVertex(u*h,.005,i+x,0,1,0,1,0,.45,.52,.5),m=t.addVertex(u*h*.65,.004,i+x-.008,0,1,0,1,1,.32,.4,.38);u>0?t.addTri(v,m,b):t.addTri(v,b,m)}return t.toArrays()}function Cs({useProbes:t=!0,useTerrainGI:e=!1}={}){return`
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
`}const Ao=Cs({useProbes:!0,useTerrainGI:!1}),La=Cs({useProbes:!1,useTerrainGI:!0}),Na=`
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
`,Fa=`
${La}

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
`,_a=`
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
`,Ea=`
${Ao}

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

// NaN/Inf-safe HDR output (zero magenta firefly pixels)
vec3 safeHDR(vec3 c, float hi) {
  return vec3(
    (isnan(c.x) || isinf(c.x)) ? 0.0 : clamp(c.x, 0.0, hi),
    (isnan(c.y) || isinf(c.y)) ? 0.0 : clamp(c.y, 0.0, hi),
    (isnan(c.z) || isinf(c.z)) ? 0.0 : clamp(c.z, 0.0, hi)
  );
}
float safeA(float a) { return (isnan(a) || isinf(a)) ? 0.0 : clamp(a, 0.0, 1.0); }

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
  fragColor = vec4(safeHDR(color, 24.0), 1.0);
}
`,ks=`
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
`,Ts=`
${Ao}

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

// NaN/Inf-safe HDR output (zero magenta firefly pixels)
vec3 safeHDR(vec3 c, float hi) {
  return vec3(
    (isnan(c.x) || isinf(c.x)) ? 0.0 : clamp(c.x, 0.0, hi),
    (isnan(c.y) || isinf(c.y)) ? 0.0 : clamp(c.y, 0.0, hi),
    (isnan(c.z) || isinf(c.z)) ? 0.0 : clamp(c.z, 0.0, hi)
  );
}
float safeA(float a) { return (isnan(a) || isinf(a)) ? 0.0 : clamp(a, 0.0, 1.0); }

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

  fragColor = vec4(safeHDR(color, 24.0), 1.0);
}
`,As=`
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
`,Bs=`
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
`,Va=`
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
`,Ga=`
${Ao}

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
`,Ua=`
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
`,Ha=`
${Ao}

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
`,Oe=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,zs=`
out vec3 vDir;
void main() {
  vDir = position;
  vec4 clip = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
  gl_Position = clip.xyww;
}
`,Ds=`
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uSkyMie;
uniform vec3 uSunDiscColor;
uniform float uSkyScale;
in vec3 vDir;
out vec4 fragColor;

// NaN/Inf-safe HDR output (zero magenta firefly pixels)
vec3 safeHDR(vec3 c, float hi) {
  return vec3(
    (isnan(c.x) || isinf(c.x)) ? 0.0 : clamp(c.x, 0.0, hi),
    (isnan(c.y) || isinf(c.y)) ? 0.0 : clamp(c.y, 0.0, hi),
    (isnan(c.z) || isinf(c.z)) ? 0.0 : clamp(c.z, 0.0, hi)
  );
}
float safeA(float a) { return (isnan(a) || isinf(a)) ? 0.0 : clamp(a, 0.0, 1.0); }

void main() {
  vec3 dir = normalize(vDir);
  float up = clamp(dir.y, 0.0, 1.0);
  float horiz = pow(max(1.0 - up, 1e-4), 3.0);
  vec3 sky = mix(uSkyZenith, uSkyHorizon, horiz);

  float sunCos = max(1e-4, dot(dir, uSunDir));
  // Intense golden-white forward Mie glow so sun-facing arched windows blaze
  float mie = pow(sunCos, 3.0) * 1.65 + pow(sunCos, 16.0) * 3.8 + pow(sunCos, 44.0) * 2.9;
  sky += uSkyMie * mie;
  // Below the horizon fade to dark earth: nothing under the horizon ever bleeds cream-white
  if (dir.y < 0.0) {
    sky = mix(sky, mix(uSkyHorizon * 0.14, vec3(0.015, 0.014, 0.016), smoothstep(0.0, -0.14, dir.y)), smoothstep(0.0, -0.04, dir.y));
  }

  if (dir.y > 0.03) {
    vec2 cloudUv = dir.xz / (dir.y + 0.16) * 1.5;
    float w = sin(cloudUv.x * 2.2 + cos(cloudUv.y * 1.8)) * 0.5 + 0.5;
    float w2 = sin(cloudUv.x * 5.1 - cloudUv.y * 4.1) * 0.5 + 0.5;
    float cirrus = smoothstep(0.48, 0.88, w * 0.62 + w2 * 0.38) * smoothstep(0.03, 0.24, dir.y) * 0.34;
    vec3 cloudCol = mix(uSkyHorizon * 0.58, uSkyHorizon * 1.24, pow(sunCos, 3.0));
    sky = mix(sky, cloudCol, cirrus);
  }

  float sunDisc = smoothstep(0.9983, 0.9994, sunCos);
  sky += uSunDiscColor * sunDisc;

  fragColor = vec4(safeHDR(sky * uSkyScale, 24.0), 1.0);
}
`,Oa=`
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
  vec4 ndc = vec4(vUv * 2.0 - 1.0, rawDepth * 2.0 - 1.0, 1.0);
  vec4 viewPos = uInvProj * ndc;
  viewPos /= viewPos.w;
  vec3 worldEnd = (uInvView * viewPos).xyz;

  vec3 rayVec = worldEnd - uCamPos;
  float maxDist = min(length(rayVec), 34.0);
  vec3 rayDir = rayVec / max(length(rayVec), 0.0001);

  float cosTheta = dot(rayDir, uSunDir);
  // v9: near-pure forward Mie (HG g = 0.78, peak clamped <= 0.78) with only a 3% isotropic share:
  // shafts stay directional with genuinely DARK gaps between the window piers (no uniform haze sheet).
  float phase = mix(min(hgPhase(cosTheta, 0.78), 0.78) * 1.05, hgPhase(cosTheta, 0.18) * 0.75, 0.03);

  // Static low-discrepancy jitter (no frame flicker); the separable blur reconstructs it smoothly
  float jitter = ign(gl_FragCoord.xy);
  float jitter2 = ign(gl_FragCoord.yx * 1.37 + 11.0);
  int steps = clamp(uSteps, 10, 48);
  // Per-pixel stepLen jitter decorrelates banding so thin mullion gaps carve individual light streaks
  float stepScale = 0.94 + 0.12 * jitter2;
  float invSteps = 1.0 / float(steps);

  float scatter = 0.0;
  float transmittance = 1.0;

  for (int i = 0; i < 48; i++) {
    if (i >= steps) break;
    // Mildly front-loaded distribution (x^1.35): denser samples near the camera where shafts read sharpest
    float x = clamp((float(i) + jitter) * invSteps * stepScale, 0.0, 1.0);
    float t = maxDist * pow(x, 1.35);
    float stepLen = maxDist * 1.35 * pow(max(x, 0.02), 0.35) * invSteps * stepScale;
    vec3 p = uCamPos + rayDir * t;

    vec4 sc = uShadowMatrix * vec4(p, 1.0);
    vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
    float lit = 0.0;
    if (proj.x > 0.002 && proj.x < 0.998 && proj.y > 0.002 && proj.y < 0.998 && proj.z < 0.999) {
      float mapDepth = texture(uShadowMap, proj.xy).r;
      lit = (proj.z - 0.00025 <= mapDepth) ? 1.0 : 0.0;
    }

    // Strict 0.0 scatter in shadow: dark corners stay pitch-crisp, only sunlit air glows golden
    if (lit > 0.5) {
      // Sharp upward decay + ceiling cut-off: the dark timber vault & trusses never glow beige
      float heightFog = exp(-max(p.y - 1.0, 0.0) * 0.28);
      float ceilFade = 1.0 - smoothstep(8.2, 11.4, p.y);
      // v9: near-camera clarity pushed to 3.2..8.8 m -> no blurry near-camera wedge at frame edges
      // (balcony left edge), near basin water stays pitch dark; mid/far shafts carry the look.
      float nearFade = smoothstep(3.2, 8.8, t);
      // Floor-hugging dusty mist (pool basin & concrete floors), ~0.55x
      float floorMist = exp(-max(p.y + 0.35, 0.0) * 1.15) * 0.36;
      // 3D turbulent dusty air wisps (2 octaves, slowly drifting)
      vec3 wp = p * 0.26 + vec3(uTime * 0.035, -uTime * 0.018, uTime * 0.025);
      float turb = noise3(wp) * 0.65 + noise3(wp * 2.7 + vec3(5.1, 1.3, 7.7)) * 0.35;
      float wisp = 0.24 + 1.10 * smoothstep(0.18, 0.86, turb);
      // Broad, gentle vertical gradient instead of a world-Y step: low sunken-basin air is thinner
      // (0.32x at -1.8 m) and ramps continuously to full density by 3.6 m -> no horizontal fog shelf.
      float lowAtten = mix(0.32, 1.0, smoothstep(-1.8, 3.6, p.y));
      // v9: base density ~0.55x of v8 (no uniform fog sheet); v10: x1.28 so separated shafts pop
      float density = 1.28 * (0.00028 + 0.0029 * heightFog + 0.0026 * floorMist) * wisp * ceilFade * nearFade * lowAtten;
      scatter += transmittance * density * stepLen;
      transmittance *= exp(-density * stepLen * 0.42);
    }
  }

  scatter = min(scatter, 0.44);
  vec3 shaftCol = uSunColor * uVolColor * scatter * phase * uIntensity;
  shaftCol = vec3(
    (isnan(shaftCol.x) || isinf(shaftCol.x)) ? 0.0 : clamp(shaftCol.x, 0.0, 24.0),
    (isnan(shaftCol.y) || isinf(shaftCol.y)) ? 0.0 : clamp(shaftCol.y, 0.0, 24.0),
    (isnan(shaftCol.z) || isinf(shaftCol.z)) ? 0.0 : clamp(shaftCol.z, 0.0, 24.0)
  );
  fragColor = vec4(shaftCol, 1.0);
}
`,Za=`
precision highp float;
uniform sampler2D tInput;
uniform vec2 uDirection;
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
  // Soft quadratic knee: sunlit arched windows & roof holes bloom smoothly into adjacent dark mullions
  float soft = smoothstep(uThreshold * 0.70, uThreshold * 1.60, l);
  // Karis-style luminance weighting tames single-pixel specular fireflies (no sparkly bloom flicker)
  float karis = 1.0 / (1.0 + max(l - uThreshold * 2.5, 0.0) * 0.12);
  return min(c, vec3(7.0)) * soft * karis * 0.50;
}

void main() {
  const float weights[5] = float[](0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);
  vec3 result = thresh(texture(tInput, vUv).rgb) * weights[0];
  for (int i = 1; i < 5; i++) {
    vec2 off = uDirection * float(i) * 1.15;
    result += thresh(texture(tInput, vUv + off).rgb) * weights[i];
    result += thresh(texture(tInput, vUv - off).rgb) * weights[i];
  }
  fragColor = vec4(result, 1.0);
}
`,Ya=`
precision highp float;
uniform sampler2D tInput;
uniform vec2 uTexel;      // source texel size
uniform float uThreshold; // > 0 only on the first (prefilter) pass

in vec2 vUv;
out vec4 fragColor;

const vec3 LW = vec3(0.2126, 0.7152, 0.0722);

vec3 tap(vec2 o) {
  vec3 c = texture(tInput, vUv + o * uTexel).rgb;
  return vec3(
    (isnan(c.x) || isinf(c.x)) ? 0.0 : clamp(c.x, 0.0, 24.0),
    (isnan(c.y) || isinf(c.y)) ? 0.0 : clamp(c.y, 0.0, 24.0),
    (isnan(c.z) || isinf(c.z)) ? 0.0 : clamp(c.z, 0.0, 24.0)
  );
}

vec3 prefilter(vec3 c) {
  float br = max(c.r, max(c.g, c.b));
  float knee = uThreshold * 0.5;
  float rq = clamp(br - uThreshold + knee, 0.0, 2.0 * knee);
  rq = rq * rq / (4.0 * knee + 1e-5);
  float w = max(rq, br - uThreshold) / max(br, 1e-5);
  return c * w;
}

void main() {
  vec3 a = tap(vec2(-2.0, -2.0)), b = tap(vec2(0.0, -2.0)), c = tap(vec2(2.0, -2.0));
  vec3 d = tap(vec2(-1.0, -1.0)), e = tap(vec2(1.0, -1.0));
  vec3 f = tap(vec2(-2.0, 0.0)), g = tap(vec2(0.0, 0.0)), h = tap(vec2(2.0, 0.0));
  vec3 i = tap(vec2(-1.0, 1.0)), j = tap(vec2(1.0, 1.0));
  vec3 k = tap(vec2(-2.0, 2.0)), l = tap(vec2(0.0, 2.0)), m = tap(vec2(2.0, 2.0));

  vec3 g0 = (d + e + i + j) * 0.25;
  vec3 g1 = (a + b + f + g) * 0.25;
  vec3 g2 = (b + c + g + h) * 0.25;
  vec3 g3 = (f + g + k + l) * 0.25;
  vec3 g4 = (g + h + l + m) * 0.25;

  vec3 result;
  if (uThreshold > 0.0) {
    g0 = prefilter(g0); g1 = prefilter(g1); g2 = prefilter(g2); g3 = prefilter(g3); g4 = prefilter(g4);
    // Karis partial average: each group weighted by 1/(1+luma) -> no single-pixel firefly blooms
    float w0 = 0.5   / (1.0 + dot(g0, LW));
    float w1 = 0.125 / (1.0 + dot(g1, LW));
    float w2 = 0.125 / (1.0 + dot(g2, LW));
    float w3 = 0.125 / (1.0 + dot(g3, LW));
    float w4 = 0.125 / (1.0 + dot(g4, LW));
    result = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / max(w0 + w1 + w2 + w3 + w4, 1e-5);
  } else {
    result = g0 * 0.5 + (g1 + g2 + g3 + g4) * 0.125;
  }
  fragColor = vec4(result, 1.0);
}
`,qa=`
precision highp float;
uniform sampler2D tInput;  // coarser level (already accumulated)
uniform sampler2D tBase;   // finer level (downsample chain)
uniform vec2 uTexel;       // coarser-level texel size
uniform float uRadius;     // tent radius in coarse texels
uniform float uUpWeight;   // energy-normalised blend weight of the upsampled coarse contribution

in vec2 vUv;
out vec4 fragColor;

vec3 tap(vec2 o) {
  return max(texture(tInput, vUv + o * uTexel * uRadius).rgb, vec3(0.0));
}

void main() {
  vec3 up = tap(vec2(0.0)) * 4.0
          + (tap(vec2(-1.0, 0.0)) + tap(vec2(1.0, 0.0)) + tap(vec2(0.0, -1.0)) + tap(vec2(0.0, 1.0))) * 2.0
          + (tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0)));
  up *= 1.0 / 16.0;
  vec3 base = max(texture(tBase, vUv).rgb, vec3(0.0));
  // Energy-normalised: U0 = .5 L0 + .25 L1 + .125 L2 + .125 L3 -> smooth exponential tail, 1x energy
  vec3 outC = mix(base, up, uUpWeight);
  outC = vec3(
    (isnan(outC.x) || isinf(outC.x)) ? 0.0 : min(outC.x, 64.0),
    (isnan(outC.y) || isinf(outC.y)) ? 0.0 : min(outC.y, 64.0),
    (isnan(outC.z) || isinf(outC.z)) ? 0.0 : min(outC.z, 64.0)
  );
  fragColor = vec4(outC, 1.0);
}
`,Xa=`
precision highp float;

uniform sampler2D tScene;
uniform sampler2D tVolumetric;
uniform sampler2D tBloom;
uniform sampler2D tSSAO;
uniform float uExposure;
uniform float uTime;
uniform float uBodyCamLens;
uniform float uSSAOStrength;
uniform float uContrastBoost;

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

vec3 agxTonemap(vec3 val, float contrastBoost) {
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

  val = clamp(val, 0.0, 1.0);
  float cb1 = clamp(contrastBoost, 0.0, 1.0);
  // v10 black-point toe crush (soft, kink-free): ~(val - 0.003) for mids, quadratic roll to 0 below ~0.004
  // so deep shadows land near sRGB 5..12 instead of lifted sepia grey. Pure black stays exactly 0.
  const float TOE = 0.0030;
  vec3 crushed = (val * val) / (val + vec3(TOE)) * (1.0 + TOE);
  val = mix(val, crushed, cb1);
  // Steeper filmic contrast
  val = pow(val, vec3(1.13 + contrastBoost * 0.10));
  float luma = dot(val, vec3(0.2126, 0.7152, 0.0722));
  val = mix(vec3(luma), val, 1.20);

  // Neutral-cool white balance (~ -300 K) over the shadow..midtone range: kills the global sepia cast
  float midMask = 1.0 - smoothstep(0.30, 0.75, luma);
  val *= mix(vec3(1.0), vec3(0.95, 0.98, 1.05), midMask * cb1);
  // Complementary split-tone: shadows (luma < 0.35) cool teal-slate/blue (R -0.025, B +0.020 relative,
  // purely multiplicative -> black is never lifted); sunlit highlights (luma > 0.38) fiery warm orange-amber.
  float shMask = 1.0 - smoothstep(0.04, 0.35, luma);
  float deepMask = 1.0 - smoothstep(0.0, 0.06, luma);
  val *= mix(vec3(1.0), vec3(0.975, 1.0, 1.020), shMask * cb1);
  val *= mix(vec3(1.0), vec3(0.90, 0.98, 1.10), deepMask * 0.45 * cb1);
  float hiWarm = smoothstep(0.38, 0.85, luma) * cb1;
  val *= mix(vec3(1.0), vec3(1.08, 0.98, 0.86), hiWarm);
  return clamp(val, 0.0, 1.0);
}

float filmHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Luminance-only unsharp detail in a compressed (Reinhard) domain: halo-free on HDR edges
vec3 microSharpen(vec3 hdr, vec2 uv, vec2 texel, float amount) {
  const vec3 LW = vec3(0.2126, 0.7152, 0.0722);
  float lc = dot(hdr, LW);
  float ln = dot(sanitizeHDR(texture(tScene, uv + vec2(texel.x, 0.0)).rgb), LW)
           + dot(sanitizeHDR(texture(tScene, uv - vec2(texel.x, 0.0)).rgb), LW)
           + dot(sanitizeHDR(texture(tScene, uv + vec2(0.0, texel.y)).rgb), LW)
           + dot(sanitizeHDR(texture(tScene, uv - vec2(0.0, texel.y)).rgb), LW);
  ln *= 0.25;
  float cc = lc / (1.0 + lc);
  float cn = ln / (1.0 + ln);
  float cs = clamp(cc + amount * (cc - cn), 0.0, 0.995);
  float ls = cs / (1.0 - cs);
  float ratio = clamp(ls / max(lc, 1e-5), 0.85, 1.18);
  return lc > 1e-5 ? hdr * ratio : hdr;
}

void main() {
  vec2 centered = vUv - 0.5;
  float r2 = dot(centered, centered);

  // Whisper chromatic aberration only at the extreme corners of the body-cam lens
  // 0 across the central 50% of the frame, <= ~0.9 px at the extreme corners
  float caMask = smoothstep(0.0625, 0.50, r2);
  vec2 caOff = centered * caMask * 0.0021 * uBodyCamLens;
  vec3 hdr;
  hdr.r = texture(tScene, clamp(vUv + caOff, vec2(0.001), vec2(0.999))).r;
  hdr.g = texture(tScene, vUv).g;
  hdr.b = texture(tScene, clamp(vUv - caOff, vec2(0.001), vec2(0.999))).b;
  hdr = sanitizeHDR(hdr);

  // Crisp photographic micro-contrast (4-tap luminance unsharp) right before AgX: concrete grit & brick
  vec2 texel = 1.0 / vec2(textureSize(tScene, 0));
  hdr = microSharpen(hdr, vUv, texel, 0.06);

  // Apply real-time depth-reconstructed GTAO + Screen-Space Sun Contact Shadows!
  // Luminance-aware: deepens shadowed crevices & contact points dramatically without dimming glowing neon/sky!
  vec3 ssaoSample = texture(tSSAO, vUv).rgb;
  float gtao = clamp(ssaoSample.r, 0.08, 1.0);
  float contactSh = clamp(ssaoSample.g, 0.14, 1.0);
  float linZ = ssaoSample.b;
  if (linZ < 75.0 && uSSAOStrength > 0.01) {
    float hdrLum = dot(hdr, vec3(0.2126, 0.7152, 0.0722));
    // Protect blazing HDR emissives / specular hotspots from AO darkening
    float emProtect = smoothstep(1.2, 4.2, hdrLum);
    float occFactor = mix(1.0, gtao, uSSAOStrength * (1.0 - emProtect * 0.82));
    // v9: contact shadows mostly ignore emissive protection -> sunlit floor debris still locks to the floor
    float csFactor = mix(1.0, contactSh, min(uSSAOStrength * 0.95, 1.0) * (1.0 - emProtect * 0.25));
    // Colored multi-bounce AO prevents muddy grey-black occlusion by saturating deep shadows slightly!
    vec3 colAO = mix(hdr * 0.55 + vec3(0.002), vec3(1.0), occFactor);
    hdr *= mix(vec3(occFactor), colAO, 0.35) * csFactor;
  }

  vec3 vol = sanitizeHDR(texture(tVolumetric, vUv).rgb);
  // Mip-pyramid bloom (4 levels, energy-conserving upsample): smooth exponential falloff around only the
  // hottest sun-blasted window pixels, subtle warm-ivory lens glare, zero hard-edged halo rings.
  vec3 bloom = sanitizeHDR(texture(tBloom, vUv).rgb);
  hdr += vol + bloom * vec3(1.04, 0.98, 0.90) * 0.14;

  vec3 ldr = agxTonemap(hdr * uExposure, uContrastBoost);

  // Organic body-cam vignette: aspect-aware ellipse with slow optical breathing irregularity
  vec2 vc = centered * vec2(1.0, 0.86);
  float vr2 = dot(vc, vc);
  float wobble = 1.0 + 0.06 * sin(atan(vc.y, vc.x) * 3.0 + 1.7) * smoothstep(0.08, 0.30, vr2);
  float vig = 1.0 - smoothstep(0.12, 0.78, vr2 * wobble) * (0.414 + 0.253 * uBodyCamLens);
  ldr *= vig;

  // Fine photographic film grain, strongest in midtones (invisible in clipped highlights & crushed blacks)
  float gl = dot(ldr, vec3(0.2126, 0.7152, 0.0722));
  float grainAmp = 0.005 * uBodyCamLens * (0.35 + 2.6 * gl * (1.0 - gl));
  float grain = (filmHash(gl_FragCoord.xy + fract(uTime * 11.7) * 512.0) - 0.5) * grainAmp;
  ldr = clamp(ldr + grain, 0.0, 1.0);

  vec3 srgb = pow(ldr, vec3(1.0 / 2.2));
  fragColor = vec4(srgb, 1.0);
}
`;function qt(t){const e=new Ee;return e.setAttribute("position",new kt(t.positions,3)),e.setAttribute("normal",new kt(t.normals,3)),e.setAttribute("uv",new kt(t.uvs,2)),t.colors&&e.setAttribute("color",new kt(t.colors,3)),t.weights&&e.setAttribute("aWeights",new kt(t.weights,4)),t.wetTrail&&e.setAttribute("aWetTrail",new kt(t.wetTrail,2)),e.setIndex(new kt(t.indices,1)),e.computeBoundingSphere(),e}function mo(t,e,{srgb:o=!1,repeat:a=!0,aniso:n=8}={}){return new Promise((s,r)=>{t.load(e,i=>{i.colorSpace=o?cs:ls,i.wrapS=a?xo:fe,i.wrapT=a?xo:fe,i.anisotropy=n,i.needsUpdate=!0,s(i)},void 0,i=>r(new Error(`Failed to load texture ${e}: ${i?.message||i}`)))})}async function ja(t,e){const o=new rs,a=Math.min(t,8),n=["duff","moss","bark_fir","bark_oak","bark_birch","rock","pebbles"],s=["card_fern","card_broadleaf","card_conifer","card_birch","card_wildflowers","card_grass","card_hanging_moss","card_butterfly"],r=[],i={};let h=0;const x=n.length*3+s.length,u=(v,b)=>b.then(m=>{i[v]=m,h++,e("Loading forest materials & botanical textures",.35+h/x*.45)});for(const v of n)r.push(u(`${v}_albedo`,mo(o,`./media/textures/${v}_albedo.webp`,{srgb:!0,repeat:!0,aniso:a}))),r.push(u(`${v}_normal`,mo(o,`./media/textures/${v}_normal.webp`,{srgb:!1,repeat:!0,aniso:a}))),r.push(u(`${v}_orm`,mo(o,`./media/textures/${v}_orm.webp`,{srgb:!1,repeat:!0,aniso:a})));for(const v of s)r.push(u(v,mo(o,`./media/textures/${v}.webp`,{srgb:!0,repeat:!1,aniso:a})));return await Promise.all(r),i}function Qa(){const n=[],s=[],r=[],i=[];for(let u=0;u<=160;u++){const v=u/160,b=-18.5+(36- -18.5)*v,m=we(b),l=we(b+.5),d=Ye(b)+3.2,S=Ms(m,b),c=Math.hypot(l-m,.5)||1,g=.25+(1-S)*.75,P=(l-m)/c*g,w=.5/c*g;for(let k=0;k<=76;k++){const V=k/76*2-1,I=m+V*d,F=dt(I,b),C=Math.max(0,gt-F);n.push(I,gt,b),s.push(C),r.push(P,w)}}const h=77;for(let u=0;u<160;u++)for(let v=0;v<76;v++){const b=u*h+v,m=b+1,l=b+h,d=l+1;(s[b]>.001||s[m]>.001||s[l]>.001||s[d]>.001)&&i.push(b,l,m,m,l,d)}const x=new Ee;return x.setAttribute("position",new qe(n,3)),x.setAttribute("aDepth",new qe(s,1)),x.setAttribute("aFlow",new qe(r,2)),x.setIndex(i),x.computeBoundingSphere(),x}function $a(){const o=[],a=[],n=[],s=[];for(let h=0;h<=18;h++){const x=h/18,u=-19+x*2.55,v=gt+2.35*Math.pow(1-x,1.35)-.05,b=1.65+x*1.15;for(let m=0;m<=12;m++){const l=m/12,d=-13.1+(l-.5)*b,S=Math.sin(l*Math.PI*3+x*5)*.08;o.push(d,v+S*.5,u+S*.4),a.push(0,.55,.84),n.push(l,x)}}const r=13;for(let h=0;h<18;h++)for(let x=0;x<12;x++){const u=h*r+x;s.push(u,u+r,u+1,u+1,u+r,u+r+1)}const i=new Ee;return i.setAttribute("position",new qe(o,3)),i.setAttribute("normal",new qe(a,3)),i.setAttribute("uv",new qe(n,2)),i.setIndex(s),i}function Ka(t){const o=new Float32Array(2700),a=new Float32Array(900*3);for(let i=0;i<900;i++){const h=Math.random()*Math.PI*2,x=Math.sqrt(Math.random())*34,u=Math.cos(h)*x,v=Math.sin(h)*x,b=Math.max(dt(u,v),gt)+.35+Math.random()*8.5;o[i*3]=u,o[i*3+1]=b,o[i*3+2]=v,a[i*3]=Math.random()*6.283,a[i*3+1]=.6+Math.random()*1.4,a[i*3+2]=.5+Math.random()*1.2}const n=new Ee;n.setAttribute("position",new kt(o,3)),n.setAttribute("aSeed",new kt(a,3));const s=new bt({glslVersion:wt,transparent:!0,depthWrite:!1,blending:Zo,uniforms:{uTime:t.uTime,uSunColor:t.uSunColor,uShadowMap:t.uShadowMap,uShadowMatrix:t.uShadowMatrix},vertexShader:`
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
    `}),r=new is(n,s);return r.frustumCulled=!1,r}async function Ja(t,e,o=()=>{}){const a=t.capabilities.getMaxAnisotropy(),n=await ja(a,o);o("Growing primeval canopy, flora & fauna",.85);const s=ya(),r=new go(new Uint8Array([255,255,255,255]),1,1);r.needsUpdate=!0;const i={uSunDir:{value:new $0(Ie[0],Ie[1],Ie[2]).normalize()},uSunColor:{value:new $0(14.5,9,3.6)},uTime:{value:0},uGIMode:{value:0},uGIBoost:{value:.72},uFlashlight:{value:0},uCamPos:{value:new $0},uCamDir:{value:new $0(0,0,-1)},uProbeSH0:{value:e.probeSH0},uProbeSHX:{value:e.probeSHX},uProbeSHY:{value:e.probeSHY},uProbeSHZ:{value:e.probeSHZ},uProbeMin:{value:e.probeMin},uProbeMax:{value:e.probeMax},uTerrainGI:{value:e.terrainGITex},uTerrainBent:{value:e.terrainBentTex},uShadowMap:{value:r},uShadowMatrix:{value:new be},uShadowTexelSize:{value:new Ze(1/2048,1/2048)},uPlanarRefl:{value:r},uClipWater:{value:0}},h=new Oo,x=[],u=new bt({glslVersion:wt,side:ae,vertexShader:`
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
    `});function v(G){return new bt({glslVersion:wt,vertexColors:G.vertexColors??!0,uniforms:{...i,uAlbedoMap:{value:G.albedo||r},uNormalMap:{value:G.normal||r},uOrmMap:{value:G.orm||r},uMossAlb:{value:n.moss_albedo},uMossNorm:{value:n.moss_normal},uUseTex:{value:G.albedo?1:0},uMossStrength:{value:G.mossStrength??.5},uNormalScale:{value:G.normalScale??1},uRoughnessBase:{value:G.roughnessBase??.65},uSssStrength:{value:G.sssStrength??0}},vertexShader:_a,fragmentShader:Ea})}function b(G){const j=new bt({glslVersion:wt,side:ae,vertexColors:G.vertexColors??!0,uniforms:{...i,uMap:{value:G.map},uAlphaCutoff:{value:G.alphaCutoff??.36},uTranslucency:{value:G.translucency??.65},uSssTint:{value:new $0(...G.sssTint||[1.1,1.45,.45])},uRoughness:{value:G.roughness??.52},uWindAmp:{value:G.windAmp??.08},uWindFreq:{value:G.windFreq??1.25},uHanging:{value:G.hanging?1:0},uButterfly:{value:G.butterfly?1:0}},vertexShader:ks,fragmentShader:Ts}),q=new bt({glslVersion:wt,side:ae,uniforms:{uTime:i.uTime,uMap:{value:G.map},uAlphaCutoff:{value:G.alphaCutoff??.36},uWindAmp:{value:G.windAmp??.08},uWindFreq:{value:G.windFreq??1.25},uHanging:{value:G.hanging?1:0}},vertexShader:As,fragmentShader:Bs});return{mat:j,depthMat:q}}const m=new Ot(new as(2,2,2),new bt({glslVersion:wt,side:ns,depthWrite:!1,depthTest:!0,uniforms:{uSunDir:i.uSunDir,uSkyZenith:{value:new $0(.2,.44,.9)},uSkyHorizon:{value:new $0(1.42,.88,.46)},uSkyMie:{value:new $0(1,.66,.28)},uSunDiscColor:{value:new $0(20,13,5.8)},uSkyScale:{value:.95}},vertexShader:zs,fragmentShader:Ds}));m.frustumCulled=!1,m.renderOrder=-10,h.add(m);const l=qt(Pa(216)),d=new bt({glslVersion:wt,uniforms:{uSunDir:i.uSunDir,uSunColor:i.uSunColor,uTime:i.uTime,uGIMode:i.uGIMode,uGIBoost:i.uGIBoost,uFlashlight:i.uFlashlight,uCamPos:i.uCamPos,uCamDir:i.uCamDir,uTerrainGI:i.uTerrainGI,uTerrainBent:i.uTerrainBent,uShadowMap:i.uShadowMap,uShadowMatrix:i.uShadowMatrix,uShadowTexelSize:i.uShadowTexelSize,uClipWater:i.uClipWater,uDuffAlb:{value:n.duff_albedo},uDuffNorm:{value:n.duff_normal},uDuffOrm:{value:n.duff_orm},uMossAlb:{value:n.moss_albedo},uMossNorm:{value:n.moss_normal},uMossOrm:{value:n.moss_orm},uPebbleAlb:{value:n.pebbles_albedo},uPebbleNorm:{value:n.pebbles_normal},uRockAlb:{value:n.rock_albedo},uRockNorm:{value:n.rock_normal}},vertexShader:Na,fragmentShader:Fa}),S=new Ot(l,d);h.add(S),x.push({mesh:S,depthMat:u});const c={fir:new Nt,oak:new Nt,birch:new Nt,maple:new Nt},g={fir:new Nt,oak:new Nt,birch:new Nt,maple:new Nt},P=[];for(const G of s.trees)Ca(G,c[G.species],g[G.species],1,P);const w={fir:{albedo:n.bark_fir_albedo,normal:n.bark_fir_normal,orm:n.bark_fir_orm,mossStrength:.45,normalScale:1.15},oak:{albedo:n.bark_oak_albedo,normal:n.bark_oak_normal,orm:n.bark_oak_orm,mossStrength:.78,normalScale:1.1},birch:{albedo:n.bark_birch_albedo,normal:n.bark_birch_normal,orm:n.bark_birch_orm,mossStrength:.14,normalScale:.78},maple:{albedo:n.bark_oak_albedo,normal:n.bark_oak_normal,orm:n.bark_oak_orm,mossStrength:.65,normalScale:.95}},k={fir:{map:n.card_conifer,alphaCutoff:.34,translucency:.55,windAmp:.08,windFreq:1,sssTint:[.95,1.38,.42]},oak:{map:n.card_broadleaf,alphaCutoff:.36,translucency:.78,windAmp:.11,windFreq:1.2,sssTint:[1.18,1.52,.38]},birch:{map:n.card_birch,alphaCutoff:.34,translucency:.88,windAmp:.14,windFreq:1.55,sssTint:[1.35,1.55,.42]},maple:{map:n.card_broadleaf,alphaCutoff:.36,translucency:.92,windAmp:.12,windFreq:1.35,sssTint:[1.32,1.62,.34]}};for(const G of["fir","oak","birch","maple"]){const j=new Ot(qt(c[G].toArrays()),v(w[G]));h.add(j),x.push({mesh:j,depthMat:u});const{mat:q,depthMat:c0}=b(k[G]),d0=new Ot(qt(g[G].toArrays()),q);h.add(d0),x.push({mesh:d0,depthMat:c0})}const V=new Nt;for(const G of s.logs)ka(G,V);const I=new Ot(qt(V.toArrays()),v({albedo:n.bark_oak_albedo,normal:n.bark_oak_normal,orm:n.bark_oak_orm,mossStrength:.95,normalScale:1.15}));h.add(I),x.push({mesh:I,depthMat:u});const F=new Nt;for(const G of s.boulders)ts(G,F,!1);for(const G of s.steppingStones)ts(G,F,!0);const C=new Ot(qt(F.toArrays()),v({albedo:n.rock_albedo,normal:n.rock_normal,orm:n.rock_orm,mossStrength:.88,normalScale:1.12}));h.add(C),x.push({mesh:C,depthMat:u});const M=new Vs,p=new Gs,f=qt(Ta(9)),{mat:y,depthMat:T}=b({map:n.card_fern,alphaCutoff:.34,translucency:.88,windAmp:.055,windFreq:1.45,sssTint:[1.1,1.55,.34],roughness:.48}),A=new xe(f,y,s.ferns.length);s.ferns.forEach((G,j)=>{M.position.set(G.x,G.y,G.z),M.rotation.set(0,G.rotY,0),M.scale.setScalar(G.scale),M.updateMatrix(),A.setMatrixAt(j,M.matrix),p.setRGB(.86*G.tint,.98*G.tint,.8*G.tint),A.setColorAt(j,p)}),A.instanceMatrix.needsUpdate=!0,A.instanceColor.needsUpdate=!0,h.add(A),x.push({mesh:A,depthMat:T});const U=qt(es(3,.82,.78,.16)),{mat:H}=b({map:n.card_wildflowers,alphaCutoff:.36,translucency:.38,windAmp:.045,windFreq:1.8,sssTint:[.95,.95,.9],roughness:.62}),_=new xe(U,H,s.wildflowers.length);s.wildflowers.forEach((G,j)=>{M.position.set(G.x,G.y,G.z),M.rotation.set(0,G.rotY,0),M.scale.setScalar(G.scale),M.updateMatrix(),_.setMatrixAt(j,M.matrix),p.setRGB(G.tint,G.tint,G.tint),_.setColorAt(j,p)}),_.instanceMatrix.needsUpdate=!0,_.instanceColor.needsUpdate=!0,h.add(_);const R=qt(es(3,.92,.82,.24)),{mat:B}=b({map:n.card_grass,alphaCutoff:.34,translucency:.76,windAmp:.068,windFreq:1.7,sssTint:[1.15,1.42,.38],roughness:.58}),z=new xe(R,B,s.grasses.length);s.grasses.forEach((G,j)=>{M.position.set(G.x,G.y,G.z),M.rotation.set(0,G.rotY,0),M.scale.setScalar(G.scale),M.updateMatrix(),z.setMatrixAt(j,M.matrix),p.setRGB(.9*G.tint,.98*G.tint,.82*G.tint),z.setColorAt(j,p)}),z.instanceMatrix.needsUpdate=!0,z.instanceColor.needsUpdate=!0,h.add(z);const E=qt(Aa()),N=s.shrubs.filter(G=>G.kind==="broadleaf"),X=s.shrubs.filter(G=>G.kind==="conifer");for(const[G,j]of[[N,n.card_broadleaf],[X,n.card_conifer]]){if(!G.length)continue;const{mat:q,depthMat:c0}=b({map:j,alphaCutoff:.34,translucency:.65,windAmp:.06,windFreq:1.15,sssTint:[1.05,1.42,.38],roughness:.58}),d0=new xe(E,q,G.length);G.forEach((P0,D0)=>{M.position.set(P0.x,P0.y,P0.z),M.rotation.set(0,P0.rotY,0),M.scale.setScalar(P0.scale),M.updateMatrix(),d0.setMatrixAt(D0,M.matrix),p.setRGB(.84*P0.tint,.96*P0.tint,.78*P0.tint),d0.setColorAt(D0,p)}),d0.instanceMatrix.needsUpdate=!0,d0.instanceColor.needsUpdate=!0,h.add(d0),x.push({mesh:d0,depthMat:c0})}if(P.length>0){const G=qt(Ba()),{mat:j}=b({map:n.card_hanging_moss,alphaCutoff:.3,translucency:.85,windAmp:.12,windFreq:1.05,hanging:!0,sssTint:[1.15,1.4,.65],roughness:.78}),q=new xe(G,j,P.length);P.forEach((c0,d0)=>{M.position.set(c0.x,c0.y,c0.z),M.rotation.set(0,c0.rotY,0),M.scale.set(c0.width,c0.height,c0.width),M.updateMatrix(),q.setMatrixAt(d0,M.matrix),p.setRGB(.88,.94,.78),q.setColorAt(d0,p)}),q.instanceMatrix.needsUpdate=!0,q.instanceColor.needsUpdate=!0,h.add(q)}const O={chanterelle:[],amanita:[],bracket:[]};for(const G of s.mushrooms)O[G.kind].push(G);const W={chanterelle:qt(za()),amanita:qt(Da()),bracket:qt(Ia())},D=v({albedo:null,mossStrength:0,roughnessBase:.52,sssStrength:.22});for(const G of["chanterelle","amanita","bracket"]){const j=O[G];if(!j.length)continue;const q=new xe(W[G],D,j.length);j.forEach((c0,d0)=>{M.position.set(c0.x,c0.y,c0.z),M.rotation.set(c0.tiltX,c0.rotY,c0.tiltZ),M.scale.setScalar(c0.scale),M.updateMatrix(),q.setMatrixAt(d0,M.matrix),p.setRGB(1,1,1),q.setColorAt(d0,p)}),q.instanceMatrix.needsUpdate=!0,q.instanceColor.needsUpdate=!0,h.add(q)}const Y=qt(Ra()),{mat:K}=b({map:n.card_butterfly,alphaCutoff:.32,translucency:.62,windAmp:0,butterfly:!0,sssTint:[1.25,1.12,.75],roughness:.45}),n0=new xe(Y,K,s.butterflies.length);s.butterflies.forEach((G,j)=>{G.hueShift>.62?p.setRGB(.45,.85,1.35):p.setRGB(1.1,1,.9),n0.setColorAt(j,p)}),n0.instanceColor.needsUpdate=!0,n0.frustumCulled=!1,h.add(n0);const a0=qt(Wa()),r0=v({albedo:null,mossStrength:0,roughnessBase:.28,sssStrength:.25,vertexColors:!0});r0.side=ae;const o0=new xe(a0,r0,s.dragonflies.length);s.dragonflies.forEach((G,j)=>{p.setRGB(1,1,1),o0.setColorAt(j,p)}),o0.instanceColor.needsUpdate=!0,o0.frustumCulled=!1,h.add(o0);const l0=new Us(.11,8,6);l0.scale(.3,.4,1.85);const p0=v({albedo:null,mossStrength:0,roughnessBase:.35,sssStrength:.12,vertexColors:!1}),w0=new xe(l0,p0,s.trout.length);s.trout.forEach((G,j)=>{p.setRGB(.16,.2,.14),w0.setColorAt(j,p)}),w0.instanceColor.needsUpdate=!0,w0.frustumCulled=!1,h.add(w0);const Q=new Ee;Q.setAttribute("position",new qe([0,0,.35,-.75,.06,-.1,0,0,-.25,0,0,.35,0,0,-.25,.75,.06,-.1],3)),Q.computeVertexNormals();const L=v({albedo:null,mossStrength:0,roughnessBase:.7,vertexColors:!1});L.side=ae;const Z=new xe(Q,L,s.birds.length);s.birds.forEach((G,j)=>{p.setRGB(.12,.11,.1),Z.setColorAt(j,p)}),Z.instanceColor.needsUpdate=!0,Z.frustumCulled=!1,h.add(Z);const J=new bt({glslVersion:wt,transparent:!0,depthWrite:!1,uniforms:{...i},vertexShader:Va,fragmentShader:Ga}),u0=new Ot(Qa(),J);u0.renderOrder=2,h.add(u0);const s0=new bt({glslVersion:wt,transparent:!0,depthWrite:!1,side:ae,uniforms:{...i},vertexShader:Ua,fragmentShader:Ha}),x0=new Ot($a(),s0);x0.renderOrder=3,h.add(x0);const m0=Ka(i);m0.renderOrder=4,h.add(m0);function B0(G){for(let j=0;j<s.butterflies.length;j++){const q=s.butterflies[j],c0=G*q.speed+q.phase,d0=q.cx+Math.cos(c0)*q.rx,P0=q.cz+Math.sin(c0*2)*q.rz*.55,D0=q.cy+Math.sin(c0*3.1+q.phase)*.35,V0=-Math.sin(c0)*q.rx*q.speed,C0=Math.cos(c0*2)*q.rz*1.1*q.speed;M.position.set(d0,D0,P0),M.rotation.set(.18*Math.sin(G*2.5+q.phase),Math.atan2(V0,C0),.25*Math.cos(c0)),M.scale.setScalar(q.scale),M.updateMatrix(),n0.setMatrixAt(j,M.matrix)}n0.instanceMatrix.needsUpdate=!0;for(let j=0;j<s.dragonflies.length;j++){const q=s.dragonflies[j],c0=G*q.speed+q.phase,d0=c0+.35*Math.sin(c0*2),P0=q.cx+Math.cos(d0)*q.rx,D0=q.cz+Math.sin(d0*.7)*q.rz,V0=q.cy+Math.sin(G*4.2+q.phase)*.08,C0=-Math.sin(d0)*q.rx,y0=Math.cos(d0*.7)*q.rz*.7;M.position.set(P0,V0,D0),M.rotation.set(0,Math.atan2(C0,y0),0),M.scale.setScalar(1.35),M.updateMatrix(),o0.setMatrixAt(j,M.matrix)}o0.instanceMatrix.needsUpdate=!0;for(let j=0;j<s.trout.length;j++){const q=s.trout[j],c0=G*q.speed+q.phase,d0=q.cx+Math.cos(c0)*q.rx,P0=q.cz+Math.sin(c0)*q.rz,D0=-Math.sin(c0)*q.rx*q.speed,V0=Math.cos(c0)*q.rz*q.speed;M.position.set(d0,q.cy+Math.sin(G*1.1+q.phase)*.04,P0),M.rotation.set(0,Math.atan2(D0,V0)+Math.sin(G*7.5+q.phase)*.09,0),M.scale.setScalar(q.scale),M.updateMatrix(),w0.setMatrixAt(j,M.matrix)}w0.instanceMatrix.needsUpdate=!0;for(let j=0;j<s.birds.length;j++){const q=s.birds[j],c0=G*q.speed+q.phase,d0=q.cx+Math.cos(c0)*q.rx,P0=q.cz+Math.sin(c0)*q.rz,D0=q.cy+Math.sin(c0*2)*1.4,V0=-Math.sin(c0)*q.rx*q.speed,C0=Math.cos(c0)*q.rz*q.speed;M.position.set(d0,D0,P0),M.rotation.set(.1*Math.cos(G*5+q.phase),Math.atan2(V0,C0),q.speed>0?-.25:.25),M.scale.setScalar(q.scale),M.updateMatrix(),Z.setMatrixAt(j,M.matrix)}Z.instanceMatrix.needsUpdate=!0}function N0(){const G=new Set,j=new Set;h.traverse(q=>{q.geometry&&j.add(q.geometry),q.material&&G.add(q.material)});for(const q of x)q.depthMat&&G.add(q.depthMat);for(const q of j)q.dispose();for(const q of G)q.dispose();for(const q of Object.values(n))q?.dispose();r.dispose(),e.dispose?.()}return{id:"sylva",scene:h,layout:s,shared:i,dummyTex:r,shadowCasters:x,waterMesh:u0,waterY:gt,cascadeMesh:x0,pollenPts:m0,skyConfig:{sunDir:Ie,sunColor:[14.5,9,3.6],shadowExtent:26,shadowFocusDist:11,volumetricColor:[1.12,.78,.36],volumetricIntensity:.48,exposureBase:.96,useCanopyAdaptation:!0},updateFauna:B0,update:B0,dispose:N0}}const tn=`
in vec2 aLmUv;

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out vec2 vLmUv;
out vec3 vColor;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  vLmUv = aLmUv;
  #ifdef USE_COLOR
    vColor = color;
  #else
    vColor = vec3(1.0);
  #endif
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,en=`
precision highp float;
precision highp sampler3D;

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
uniform int uGIMode;      // 0: Full C++ GI + Direct, 1: Direct Only, 2: GI Only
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

// 10 fragment samplers total (4 SH 3D + 2 UV2 lightmap/bent + 1 shadow + 3 PBR maps = 10 <= 16!)
uniform sampler3D uProbeSH0;
uniform sampler3D uProbeSHX;
uniform sampler3D uProbeSHY;
uniform sampler3D uProbeSHZ;
uniform vec3 uProbeMin;
uniform vec3 uProbeMax;

uniform sampler2D uTerrainGI;   // V3 UV2 Atlas: RGB = 4-bounce HDR GI, A = ray-traced local crevice AO!
uniform sampler2D uTerrainBent; // V3 UV2 Atlas: RGB = bent normal, A = sky visibility!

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
uniform float uWeathering;   // 0..1 procedural rising damp, vertical leak drips & grime breakup
uniform float uClubSparkle;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec2 vLmUv;
in vec3 vColor;

out vec4 fragColor;

const float PI = 3.14159265359;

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

float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.55;
  for (int i = 0; i < 3; i++) {
    v += a * vnoise3(p);
    p = p * 2.07 + vec3(13.1, 7.7, 5.3);
    a *= 0.45;
  }
  return v;
}

vec3 sampleProbeGI(vec3 worldPos, vec3 N) {
  vec3 uvw = clamp((worldPos - uProbeMin) / max(uProbeMax - uProbeMin, vec3(0.01)), 0.015, 0.985);
  vec3 c0 = texture(uProbeSH0, uvw).rgb;
  vec3 cx = texture(uProbeSHX, uvw).rgb;
  vec3 cy = texture(uProbeSHY, uvw).rgb;
  vec3 cz = texture(uProbeSHZ, uvw).rgb;
  vec3 irr = c0 + cx * N.x + cy * N.y + cz * N.z;
  return max(irr, c0 * 0.22) * uGIBoost;
}

// Razor-sharp contact-hardening PCF: tight 1.05-texel kernel + 4-tap blocker search so thin
// 3-4 cm window mullions, louver slats & balcony rail bars cast crisp inky shadows (no peter-panning),
// while only far-away occluders (roof trusses 5-10 m up) widen into a soft physical sun penumbra.
float sampleShadow(vec3 worldPos, vec3 N) {
  float sunMag = uSunColor.x + uSunColor.y + uSunColor.z;
  if (sunMag < 0.01) return 0.0;
  float ndl = saturate(dot(N, uSunDir));
  vec3 biasedPos = worldPos + N * mix(0.026, 0.012, ndl) + uSunDir * 0.008;
  vec4 sc = uShadowMatrix * vec4(biasedPos, 1.0);
  vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
  if (proj.x < 0.002 || proj.x > 0.998 || proj.y < 0.002 || proj.y > 0.998 || proj.z > 0.999) {
    return 0.0;
  }

  float angle = interleavedGradientNoise(gl_FragCoord.xy) * 6.2831853;
  float ca = cos(angle), sa = sin(angle);
  mat2 rot = mat2(ca, -sa, sa, ca);
  float depthBias = max(0.00045 * (1.0 - ndl), 0.00018);

  // 1. Blocker search (4 rotated taps @ 2.2 texels) -> average occluder distance in metres
  float blockerSum = 0.0;
  float blockerCnt = 0.0;
  for (int i = 0; i < 4; i++) {
    float th = float(i) * 1.5707963 + 0.7853982;
    vec2 off = rot * vec2(cos(th), sin(th)) * 2.2 * uShadowTexelSize;
    float d = texture(uShadowMap, proj.xy + off).r;
    if (d < proj.z - depthBias) {
      blockerSum += proj.z - d;
      blockerCnt += 1.0;
    }
  }
  // Ortho sun camera: near 1.0, far 128.0 -> depth delta * 127 = metres between receiver & blocker
  float blockerDist = blockerCnt > 0.0 ? (blockerSum / blockerCnt) * 127.0 : 0.0;
  float radius = 1.05 * clamp(0.62 + blockerDist * 0.24, 0.62, 2.1);

  // 2. Tight Vogel-disc PCF
  float shadow = 0.0;
  const int SAMPLES = 12;
  for (int i = 0; i < SAMPLES; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / float(SAMPLES));
    float theta = fi * 2.3999632;
    vec2 off = rot * (vec2(cos(theta), sin(theta)) * r * radius) * uShadowTexelSize;
    float mapDepth = texture(uShadowMap, proj.xy + off).r;
    shadow += (proj.z - depthBias <= mapDepth) ? 1.0 : 0.0;
  }
  shadow /= float(SAMPLES);
  // Inky edge contrast: compress the dithered PCF ramp into a crisp photographic terminator
  return smoothstep(0.06, 0.94, shadow);
}

// Mikkelsen surface-gradient bump from a procedural height field (screen-space derivatives, 0 samplers)
vec3 bumpFromHeight(vec3 N, vec3 pos, float h) {
  vec3 dpdx = dFdx(pos);
  vec3 dpdy = dFdy(pos);
  float dhx = dFdx(h);
  float dhy = dFdy(h);
  vec3 r1 = cross(dpdy, N);
  vec3 r2 = cross(N, dpdx);
  float det = dot(dpdx, r1);
  if (abs(det) < 1e-10) return N;
  vec3 grad = sign(det) * (dhx * r1 + dhy * r2) / abs(det);
  vec3 res = N - grad;
  float l2 = dot(res, res);
  return l2 > 1e-8 ? res * inversesqrt(l2) : N;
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
  vec3 nm = vec3((mapN.xy * 2.0 - 1.0) * scale, max(mapN.z * 2.0 - 1.0, 0.14));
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

  float r = clamp(roughness, 0.05, 1.0);
  float a = r * r;
  float a2 = a * a;
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  float D = min(a2 / (PI * denom * denom + 1e-5), 110.0);

  float k = (r + 1.0);
  k = (k * k) / 8.0;
  float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));

  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  float omv = max(1.0 - VdotH, 1e-4);
  vec3 F = F0 + (1.0 - F0) * (omv * omv * omv * omv * omv);

  vec3 spec = min((D * G * F) / (4.0 * NdotV * NdotL + 0.001), vec3(3.2));
  // Matte fabrics / burlap / plaster (rough >= 0.88): no grazing white specular rim at all
  spec *= 1.0 - smoothstep(0.84, 0.95, roughness);
  vec3 kD = (vec3(1.0) - F) * (1.0 - metalness);
  vec3 directDiff = kD * albedo / PI * uSunColor * NdotL * shadow;
  // Soft shoulder on sunlit matte walls (rough > 0.6): plaster & OMZ spray paint peak ~0.85 display
  // with full texture detail instead of clipping to a flat white wedge.
  directDiff = mix(directDiff, directDiff / (vec3(1.0) + directDiff * 0.16), smoothstep(0.55, 0.65, roughness));
  return directDiff + min(spec * uSunColor, vec3(3.2)) * NdotL * shadow;
}

vec3 evalFlashlight(vec3 worldPos, vec3 albedo, vec3 N, vec3 V, float roughness) {
  if (uFlashlight < 0.01) return vec3(0.0);
  vec3 toLight = uCamPos + vec3(0.0, -0.18, 0.0) - worldPos;
  float dist = length(toLight);
  if (dist > 26.0) return vec3(0.0);
  vec3 L = toLight / max(dist, 0.001);
  float spot = dot(-L, normalize(uCamDir));
  float cone = smoothstep(0.75, 0.96, spot);
  if (cone <= 0.001) return vec3(0.0);
  float atten = 1.0 / (1.0 + 0.07 * dist + 0.035 * dist * dist);
  float ndl = max(dot(N, L), 0.0);
  vec3 hRaw = L + V;
  vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
  float spec = pow(max(dot(N, H), 1e-4), mix(56.0, 6.0, roughness)) * (1.0 - roughness) * 0.30;
  vec3 lampCol = vec3(1.0, 0.84, 0.58) * 8.5 * uFlashlight * cone * atten;
  return (albedo / PI + vec3(spec)) * lampCol * ndl;
}

vec3 applyAtmosphere(vec3 color, vec3 worldPos) {
  if (uGIMode == 1) return color;
  vec3 viewVec = worldPos - uCamPos;
  float dist = length(viewVec);
  vec3 V = viewVec / max(dist, 0.001);
  float effectiveDist = max(dist - 4.5, 0.0);
  // Capped at 0.45: distant air thickens a little but blacks never lift to mud
  float fogAmount = clamp(1.0 - exp(-effectiveDist * uFogDensity), 0.0, 0.45);
  float sunAlign = max(dot(V, uSunDir), 0.0);
  vec3 fogCol = mix(uFogCool, uFogWarm, (sunAlign * sunAlign * sunAlign) * 0.58 + 0.08 * saturate(V.y));
  return mix(color, fogCol, fogAmount);
}

// NaN/Inf-safe HDR output (zero magenta firefly pixels)
vec3 safeHDR(vec3 c, float hi) {
  return vec3(
    (isnan(c.x) || isinf(c.x)) ? 0.0 : clamp(c.x, 0.0, hi),
    (isnan(c.y) || isinf(c.y)) ? 0.0 : clamp(c.y, 0.0, hi),
    (isnan(c.z) || isinf(c.z)) ? 0.0 : clamp(c.z, 0.0, hi)
  );
}
float safeA(float a) { return (isnan(a) || isinf(a)) ? 0.0 : clamp(a, 0.0, 1.0); }

void main() {
  if (uClipWater > 0.5 && vWorldPos.y < uWaterY - 0.04) discard;

  if (uEmissive > 0.5) {
    vec3 em = vColor * uEmissiveGain;
    em = applyAtmosphere(em, vWorldPos);
    fragColor = vec4(safeHDR(em, 24.0), 1.0);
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
    // Multi-scale anti-tiling macro modulation eliminates artificial repeating wallpaper/brick patterns!
    float macro1 = fbm3(vWorldPos * 0.24);
    float macro2 = vnoise3(vWorldPos * 1.15 + vec3(4.2, 1.7, 9.3));
    float toneVar = mix(0.72, 1.20, macro1) * mix(0.90, 1.08, macro2);
    albedo = texAlb * vColor * toneVar;
    // Deeper cavity response from the ORM occlusion channel (mortar joints, tile grout, wood grain)
    ao = mix(0.24, 1.0, texOrm.r * texOrm.r);
    roughness = clamp(mix(texOrm.g, uRoughnessBase, 0.20) + (macro2 - 0.5) * 0.16, 0.06, 0.99);
    // Stronger micro-relief contrast so raking sun rakes across brick, plaster & concrete grit
    N = perturbNormal(Ngeo, vWorldPos, vUv, texNorm, uNormalScale);
  } else {
    float n1 = fbm3(vWorldPos * 2.2);
    float n2 = vnoise3(vWorldPos * 11.5);
    albedo *= mix(0.74, 1.16, n1) * mix(0.90, 1.08, n2);
    roughness = clamp(roughness + (n1 - 0.5) * 0.22, 0.06, 0.98);
    // Procedural micro-relief (pitted plaster / cast-iron / cardboard fibre) via surface-gradient bump
    float microH = n2 * 0.0012 + n1 * 0.0008;
    N = bumpFromHeight(N, vWorldPos, microH * (0.55 + uWeathering * 0.75));
  }

  // =========================================================================
  // PROCEDURAL DERELICT WEATHERING: Rising Damp, Waterlines, Dual-Scale Grime,
  // Peeling-Paint Edges & Rain/Soot Streaks
  // =========================================================================
  float isVert = 1.0 - abs(Ngeo.y);
  float crevGrime = 0.0;
  if (uWeathering > 0.01) {
    // 1. Rising damp & floor-line grime (dark soot/dirt hugging baseboards, curbs, pool walls & mezzanine edges!)
    // Upper floor level: Piscine balcony (sunken-water world) 3.85 m, Mall/London/Club mezzanines 4.4 m
    float balcY = uWaterY < -0.2 ? 3.85 : 4.4;
    float localFloorH = min(abs(vWorldPos.y), abs(vWorldPos.y - balcY));
    float dampNoise = fbm3(vWorldPos * 1.6);
    float risingDamp = smoothstep(1.05, 0.0, localFloorH + dampNoise * 0.50) * isVert;
    // 1b. Sharp dark tide/waterline band left by evaporated standing water
    float tideH = 0.42 + (dampNoise - 0.5) * 0.30;
    float tideD = (localFloorH - tideH) * 16.0;
    float tideLine = exp(-tideD * tideD) * isVert * smoothstep(0.30, 0.65, dampNoise + 0.15);
    // 2. Vertical rain-drip & rust leak streaks flowing downward on walls/columns!
    float streak = fbm3(vec3(vWorldPos.x * 2.4, vWorldPos.y * 0.24, vWorldPos.z * 2.4));
    float dripMask = smoothstep(0.54, 0.86, streak) * isVert;
    // 3. Dual-scale grime: broad soot/dust stains + fine speckled dirt breakup
    float grimeBroad = smoothstep(0.42, 0.85, fbm3(vWorldPos * 0.48 + vec3(7.1)));
    float grimeFine = smoothstep(0.50, 0.88, vnoise3(vWorldPos * 6.3 + vec3(3.7, 1.1, 8.9)));
    float grimePatch = clamp(grimeBroad + grimeFine * 0.45 * (0.4 + grimeBroad), 0.0, 1.0);
    // 4. Peeling paint / spalled plaster: dark crisp contour line + exposed warm under-layer inside
    float peelN = fbm3(vWorldPos * 1.9 + vec3(11.3, 2.9, 5.7));
    float peelEdge = (1.0 - smoothstep(0.0, 0.035, abs(peelN - 0.58))) * isVert;
    float peelIn = smoothstep(0.58, 0.62, peelN) * isVert;

    float dirt = clamp((risingDamp * 0.60 + dripMask * 0.38 + grimePatch * 0.26 + tideLine * 0.55 + peelEdge * 0.42) * uWeathering, 0.0, 0.80);
    vec3 grimeTint = vec3(0.060, 0.052, 0.042);
    albedo = mix(albedo, albedo * mix(vec3(0.94, 0.90, 0.82), vec3(1.0), 0.5) * 0.85, peelIn * uWeathering * 0.45);
    albedo = mix(albedo, albedo * 0.28 + grimeTint * 0.10, dirt);
    roughness = mix(roughness, 0.95, grimePatch * uWeathering * 0.38);
    roughness = mix(roughness, 0.42, risingDamp * uWeathering * 0.50);
    crevGrime = (risingDamp * 0.5 + grimeFine * 0.25) * uWeathering;

    // 5. Macro world-space variation: large damp patches, vertical seepage streaks & baseboard grime
    //    gradient so big flat walls/floors never show uniform texture tiling (0 extra samplers).
    if (uWeathering > 0.1) {
      float macroDamp = vnoise3(vWorldPos * 0.18) * 0.6 + vnoise3(vWorldPos * 0.48 + vec3(3.1, 7.7, 1.9)) * 0.4;
      albedo *= mix(0.78, 1.08, macroDamp);
      roughness = clamp(roughness + (macroDamp - 0.5) * 0.24, 0.05, 0.99);
      if (abs(Ngeo.y) < 0.45) {
        float seep = vnoise3(vec3(vWorldPos.x * 0.65, vWorldPos.y * 0.12, vWorldPos.z * 0.65));
        albedo *= mix(1.0, 0.80, smoothstep(0.45, 0.85, seep) * uWeathering);
      }
      if (uWeathering > 0.4 && roughness > 0.5) {
        float grimeBand = mix(0.74, 1.0, smoothstep(0.0, 0.95, localFloorH));
        albedo *= mix(1.0, grimeBand, smoothstep(0.4, 0.7, uWeathering));
      }
    }
  }

  // Patchy glossy wet floor sheen: standing rainwater films on floors, pool tiles & rain-slick cobbles!
  float wetMask = 0.0;
  if (uWetEdge > 0.01) {
    float pNoise = fbm3(vec3(vWorldPos.x * 0.28, 0.5, vWorldPos.z * 0.28) + vec3(2.3, 0.0, 5.1));
    float micro = vnoise3(vWorldPos * 1.8);
    float speck = vnoise3(vWorldPos * 7.5 + vec3(1.3, 0.0, 6.1));
    float upFace = smoothstep(0.55, 0.92, Ngeo.y);
    float lowBand = smoothstep(0.85, -0.05, vWorldPos.y);
    float field = pNoise + (micro - 0.5) * 0.16 + (speck - 0.5) * 0.05;
    float wetPatch = smoothstep(0.46, 0.60, field) * max(upFace * lowBand, smoothstep(0.45, 0.0, vWorldPos.y) * 0.55);
    // Damp halo around each wet patch (darker, rougher soaked concrete band)
    float dampHalo = smoothstep(0.36, 0.48, field) * (1.0 - smoothstep(0.46, 0.60, field)) * upFace * lowBand;
    float w = wetPatch * uWetEdge;
    wetMask = w;
    albedo *= mix(1.0, 0.34, w) * mix(1.0, 0.70, dampHalo * uWetEdge);
    roughness = mix(roughness, 0.05, w * w);
    roughness = mix(roughness, max(roughness * 0.70, 0.30), dampHalo * uWetEdge);
    // Calm water film smooths micro-normal bumps inside standing wet patches!
    N = normalize(mix(N, Ngeo, w * 0.92));

    // Dark glossy wet tile under & around SUNKEN standing water (Piscine basin, waterY < -0.2 m):
    // wider organic noise-feathered shoreline across West/center/deep-end puddle beds (& submerged rubble bases)
    // so reflections always sit inside a broad dark-wet sheet while the East sunlit tile strip stays crisp.
    if (uWaterY < -0.2) {
      float shoreN = vnoise3(vWorldPos * 0.85 + vec3(2.1, 0.0, 5.3)) * 0.62 + vnoise3(vWorldPos * 3.4) * 0.38;
      float shoreTop = uWaterY + 0.32 + (shoreN - 0.5) * 0.22;
      float basinPool = max(
        smoothstep(3.9, -0.1, vWorldPos.x + (shoreN - 0.5) * 2.2),
        smoothstep(2.4, -3.4, vWorldPos.z + (shoreN - 0.5) * 2.0)
      );
      // v9: wider soft feather (shoreTop -> waterY - 0.06) and darker soaked tile (0.22x albedo)
      float wetZone = smoothstep(shoreTop, uWaterY - 0.06, vWorldPos.y)
                    * basinPool * mix(0.80, 1.0, upFace) * saturate(uWetEdge * 1.35 + 0.25);
      albedo *= mix(1.0, 0.22, wetZone);
      roughness = mix(roughness, 0.05, wetZone);
      N = normalize(mix(N, Ngeo, wetZone * 0.88));
      wetMask = max(wetMask, wetZone);
    }
  }

  float shadow = sampleShadow(vWorldPos, Ngeo);
  vec3 direct = evalDirectPBR(albedo, N, V, roughness, metalness, shadow);

  // =========================================================================
  // C++20 4-BOUNCE GI: Per-Surface 640x640 UV2 Lightmap + Ray-Traced Local AO!
  // =========================================================================
  vec3 giIrr;
  float bakedAO = 1.0;
  float skyVis = saturate(0.22 + 0.55 * N.y);

  if (vLmUv.x >= 0.0) {
    vec4 lm = texture(uTerrainGI, vLmUv);
    vec4 bn = texture(uTerrainBent, vLmUv);
    vec3 bRaw = bn.rgb * 2.0 - 1.0 + vec3(0.0, 0.002, 0.0);
    vec3 bDir = bRaw * inversesqrt(max(dot(bRaw, bRaw), 1e-6));
    // Micro-normal directional modulation against C++ ray-traced bent normal!
    float dirMod = mix(0.62, 1.30, saturate(dot(N, bDir) * 0.5 + 0.5));
    giIrr = max(lm.rgb, vec3(0.0)) * dirMod * uGIBoost;
    bakedAO = clamp(lm.a, 0.14, 1.0);
    skyVis = saturate(bn.a);
  } else {
    giIrr = sampleProbeGI(vWorldPos + Ngeo * 0.12, N);
  }

  // Bounced-light saturation + split GI tint.
  float giL = dot(giIrr, vec3(0.2126, 0.7152, 0.0722));
  float warmMask = smoothstep(0.03, 0.55, giL);
  giIrr = max(mix(vec3(giL), giIrr, 1.0 + 0.20 * warmMask), vec3(0.0));
  vec3 giTint = mix(vec3(0.93, 0.98, 1.06), vec3(1.02, 1.00, 0.96), warmMask);
  if (uWeathering > 0.25) {
    // v9: the old warm umber multiplier on DARK GI washed every shadow sepia-yellow -> removed.
    // Weathered rooms: deep dark GI (giL < 0.14) goes cool slate-teal, and only brighter bounce
    // (giL > 0.24) turns warm amber -> cool shadows vs warm sunlit bounce.
    float wAmt = smoothstep(0.25, 0.55, uWeathering);
    vec3 splitTint = mix(vec3(0.84, 0.98, 1.28), vec3(1.06, 0.98, 0.86), smoothstep(0.14, 0.24, giL));
    giTint = mix(giTint, splitTint, wAmt);
  }
  giIrr *= giTint;

  // Shadowed burlap / cloth folds (fabric only: uRoughnessBase >= 0.93, i.e. cloth / sandbag = 0.94;
  // 0.90 plaster, ceiling vault, timber & rubble untouched). v9: lift cut way back so the drape stays
  // dark moody burnt-umber; only a faint N.V-wrapped bounce keeps fold relief from going to void.
  float clothMask = smoothstep(0.925, 0.935, uRoughnessBase);
  if (clothMask > 0.0) {
    float lowGI = 1.0 - smoothstep(0.035, 0.32, giL);
    float foldWrap = mix(0.38, 1.22, saturate(dot(N, V) * 0.80 + 0.12 + 0.18 * (0.5 - 0.5 * N.y)));
    giIrr += clothMask * lowGI * foldWrap * vec3(0.062, 0.048, 0.036) * uGIBoost;
  }

  // v10 crevice AO (eased from v9 1.55/0.08): corners, under-balcony corridors & vaulted trusses drop into authentic near-black
  float crevAO = pow(bakedAO, 1.30);
  float totalAO = ao * mix(0.14, 1.0, crevAO) * (1.0 - crevGrime * 0.18 * (1.0 - crevAO));
  // Cloth keeps fold AO for depth, floored at 0.24 (deep creases dark umber, not void)
  totalAO = mix(totalAO, max(totalAO, 0.24), clothMask * 0.75);
  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  vec3 kD = (1.0 - metalness) * (1.0 - F0);
  vec3 indirectDiff = (uGIMode == 1)
    ? (albedo * vec3(0.015, 0.018, 0.022) * totalAO)
    : (kD * albedo * giIrr * totalAO);

  // Specular IBL: ZERO pale sky-fog sheen on rough plaster/concrete/wood; only glossy wet tiles,
  // brass/chrome pool ladders & puddle films reflect the baked SH environment + sky.
  vec3 R = reflect(-V, N);
  float NdotV = saturate(dot(N, V));
  float omv = max(1.0 - NdotV, 1e-4);
  float omv5 = omv * omv * omv * omv * omv;
  float gloss = saturate(1.0 - roughness);
  // Grazing Fresnel clamped on matte surfaces (rough > 0.85) -> no bright fold-top rim on cloth
  float matteKill = 1.0 - smoothstep(0.84, 0.95, roughness);
  vec3 F = F0 + (max(vec3(gloss), F0) - F0) * omv5 * matteKill;
  vec3 probeRefl = sampleProbeGI(vWorldPos + R * 1.35, R);
  float up = saturate(R.y);
  float horiz = pow(max(1.0 - up, 1e-4), 2.8);
  vec3 ambSky = mix(uSkyZenith, uSkyHorizon, horiz);
  float skyW = skyVis * pow(gloss, 2.5);
  vec3 envRefl = mix(probeRefl * 1.45, ambSky, skyW * 0.60) * pow(gloss, 3.0);
  // Rough surfaces (roughness > 0.45) get no environment sheen at all: kills floor speckle & grey wash
  envRefl *= 1.0 - smoothstep(0.45, 0.70, roughness);
  // Specular occlusion: no reflections leaking out of dark crevices
  float specOcc = saturate(pow(NdotV + totalAO, exp2(-16.0 * roughness - 1.0)) - 1.0 + totalAO);
  // Sharp glossy grazing rim on weathered chrome/brass ladders & wet ceramic tiles
  // Strictly truly-shiny surfaces only (chrome/brass ladders, standing water) - never dark rubber/iron edges
  float rimMask = smoothstep(0.68, 0.92, gloss) * max(metalness * 0.7, wetMask);
  vec3 rimSpec = probeRefl * (omv5 * 2.4) * rimMask * matteKill;
  vec3 indirectSpec = (uGIMode == 1)
    ? vec3(0.0)
    : min((envRefl * F * mix(0.62, 1.45, metalness) + rimSpec) * specOcc, vec3(5.0));

  // Subtle orbiting faceted mirror-ball sparkles sweeping across Club Velour walls & booths!
  vec3 discoSparkle = vec3(0.0);
  if (uClubSparkle > 0.5 && uGIMode != 1) {
    vec3 fromBall = vWorldPos - vec3(0.0, 4.45, 0.0);
    float bDist = length(fromBall);
    if (bDist > 0.8 && bDist < 17.5) {
      vec3 bd = fromBall / bDist;
      float az = atan(bd.z, bd.x) + uTime * 0.22;
      float el = asin(clamp(bd.y, -1.0, 1.0));
      float gx = fract(az * 8.0 / PI) - 0.5;
      float gy = fract(el * 7.0 / PI) - 0.5;
      float spot = exp(-(gx * gx + gy * gy) * 165.0) * saturate(dot(N, -bd));
      float atten = 1.0 / (1.0 + 0.025 * bDist * bDist);
      vec3 tint = mix(vec3(1.0, 0.55, 0.84), vec3(1.0, 0.82, 0.55), fract(floor(az * 8.0 / PI) * 0.37));
      discoSparkle = albedo * tint * spot * atten * 2.2 * bakedAO;
    }
  }

  vec3 lantern = evalFlashlight(vWorldPos, albedo, N, V, roughness);
  vec3 color = direct + indirectDiff + indirectSpec + discoSparkle + lantern;
  color = applyAtmosphere(color, vWorldPos);
  // Zero-NaN guarantee: any NaN/Inf channel collapses to black before hitting the HalfFloat target
  color = vec3(
    (isnan(color.x) || isinf(color.x)) ? 0.0 : color.x,
    (isnan(color.y) || isinf(color.y)) ? 0.0 : color.y,
    (isnan(color.z) || isinf(color.z)) ? 0.0 : color.z
  );
  fragColor = vec4(clamp(color, vec3(0.0), vec3(24.0)), 1.0);
}
`,on=`
in float aDepth;
in vec2 aFlow;

uniform mat4 uReflVP; // planar-reflection camera view-projection (projective texture lookup)

out vec3 vWorldPos;
out vec4 vClipPos;
out vec4 vReflClip;
out float vDepth;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vDepth = aDepth;
  vClipPos = projectionMatrix * viewMatrix * wp;
  vReflClip = uReflVP * wp;
  gl_Position = vClipPos;
}
`,sn=`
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
uniform float uReflStrength;  // 0.72..0.95
uniform vec3 uWaterTint;      // deep dark puddle/fountain/marble tint

in vec3 vWorldPos;
in vec4 vClipPos;
in vec4 vReflClip;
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
  return max(c0 + cx * N.x + cy * N.y + cz * N.z, c0 * 0.22) * uGIBoost;
}

vec3 calmRippleNormal(vec2 p, float t) {
  // Broad gentle liquid undulation + medium ripples + fine roof-drip micro-ripples
  float w0 = vnoise3(vec3(p * 1.15, t * 0.12 + 1.7));
  float w1 = vnoise3(vec3(p * 1.15 + vec2(0.18, 0.0), t * 0.12 + 1.7));
  float w2 = vnoise3(vec3(p * 1.15 + vec2(0.0, 0.18), t * 0.12 + 1.7));
  vec2 d = vec2(w1 - w0, w2 - w0) * 0.018;
  float n1 = vnoise3(vec3(p * 2.8, t * 0.18));
  float n2 = vnoise3(vec3(p * 2.8 + vec2(0.12, 0.0), t * 0.18));
  float n3 = vnoise3(vec3(p * 2.8 + vec2(0.0, 0.12), t * 0.18));
  d += vec2(n2 - n1, n3 - n1) * 0.022;
  float m1 = vnoise3(vec3(p * 9.5, t * 0.55 + 3.1));
  float m2 = vnoise3(vec3(p * 9.5 + vec2(0.05, 0.0), t * 0.55 + 3.1));
  float m3 = vnoise3(vec3(p * 9.5 + vec2(0.0, 0.05), t * 0.55 + 3.1));
  d += vec2(m2 - m1, m3 - m1) * 0.010;
  return normalize(vec3(-d.x, 1.0, -d.y));
}

vec3 reflTap(vec2 uv, float shoulder) {
  vec3 r = texture(uPlanarRefl, clamp(uv, 0.002, 0.998)).rgb;
  vec3 s = vec3(
    (isnan(r.x) || isinf(r.x)) ? 0.02 : clamp(r.x, 0.0, 64.0),
    (isnan(r.y) || isinf(r.y)) ? 0.02 : clamp(r.y, 0.0, 64.0),
    (isnan(r.z) || isinf(r.z)) ? 0.02 : clamp(r.z, 0.0, 64.0)
  );
  // HDR shoulder applied PER TAP before averaging: a single 28.0 sky texel can no longer dominate
  // the filter and clip into hard white stair-stepped blocks -> silky soft-edged window streaks.
  return s / (vec3(1.0) + s * shoulder);
}

// 9-tap continuous anisotropic micro-roughness filter (same sampler, 0 extra samplers):
// 5 overlapping vertical taps + 4 diagonal taps stretch reflections into soft vertical water streaks
// without skipping texels (zero ghost banding and zero diagonal stair-steps).
vec3 sampleReflSoft(vec2 uv, vec2 stepUv, float shoulder) {
  vec3 c = reflTap(uv, shoulder) * 4.0;
  c += (reflTap(uv + vec2(0.0, stepUv.y), shoulder) + reflTap(uv - vec2(0.0, stepUv.y), shoulder)) * 2.5;
  c += (reflTap(uv + vec2(0.0, stepUv.y * 2.0), shoulder) + reflTap(uv - vec2(0.0, stepUv.y * 2.0), shoulder)) * 1.25;
  c += (reflTap(uv + stepUv, shoulder) + reflTap(uv - stepUv, shoulder)
      + reflTap(uv + vec2(stepUv.x, -stepUv.y), shoulder) + reflTap(uv + vec2(-stepUv.x, stepUv.y), shoulder)) * 1.125;
  return c * (1.0 / 16.0);
}

void main() {
  if (vDepth <= 0.002) discard;

  vec3 V = normalize(uCamPos - vWorldPos);
  vec3 N = (uMirrorMode > 0.5)
    ? vec3(0.0, 1.0, 0.0)
    : calmRippleNormal(vWorldPos.xz, uTime);

  // v9: spatially varying puddle micro-roughness (0.05 glassy .. 0.30 murky) from multi-octave world noise.
  float roughN = vnoise3(vec3(vWorldPos.xz * 0.42, 6.1)) * 0.55
               + vnoise3(vec3(vWorldPos.xz * 1.30, 2.9)) * 0.30
               + vnoise3(vec3(vWorldPos.xz * 4.10, 8.3)) * 0.15;
  float puddleRough = mix(0.05, 0.30, smoothstep(0.30, 0.72, roughN));
  float roughT = (puddleRough - 0.05) / 0.25;

  // Organic liquid ripple UV offset (N.xz, scaled up in rougher patches) + slow low-frequency domain warp
  // + fine capillary octave in murky patches, so straight reflected window borders warp & break up.
  float distort = (uMirrorMode > 0.5) ? 0.0025 : 0.55 * mix(1.0, 2.4, roughT);
  vec2 lowWarp = vec2(vnoise3(vec3(vWorldPos.xz * 0.95, uTime * 0.04 + 2.3)) - 0.5,
                      vnoise3(vec3(vWorldPos.xz * 0.95 + 7.1, uTime * 0.04 + 5.9)) - 0.5) * 0.0060;
  vec2 capWarp = vec2(vnoise3(vec3(vWorldPos.xz * 21.0, uTime * 0.85 + 1.1)) - 0.5,
                      vnoise3(vec3(vWorldPos.xz * 21.0 + 3.7, uTime * 0.85 + 4.4)) - 0.5) * 0.040 * roughT;
  vec2 tileGrad = (uMirrorMode > 0.5)
    ? vec2(vnoise3(vec3(vWorldPos.xz * 2.5, 1.3)) - 0.5, vnoise3(vec3(vWorldPos.xz * 2.5, 4.7)) - 0.5) * 0.14
    : N.xz + lowWarp / 0.55 + capWarp;

  // Exact projective lookup: project the surface point through the mirrored reflection camera.
  // Fallback to the legacy screen-flip mapping only if uReflVP was never supplied (w == 0).
  vec2 reflUv;
  if (abs(vReflClip.w) > 1e-5) {
    reflUv = vReflClip.xy / vReflClip.w * 0.5 + 0.5 + tileGrad * distort;
  } else {
    vec2 ndc = vClipPos.xy / max(vClipPos.w, 0.0001) * 0.5 + 0.5;
    reflUv = vec2(1.0 - ndc.x, 1.0 - ndc.y) + tileGrad * distort;
  }
  reflUv = clamp(reflUv, 0.004, 0.996);
  // Clamp total ripple displacement: 0.005 UV in glassy patches up to 0.014 UV in murky rough patches
  float maxDisp = (uMirrorMode > 0.5) ? 0.0042 : mix(0.005, 0.014, roughT);
  vec2 baseUv = (abs(vReflClip.w) > 1e-5) ? vReflClip.xy / vReflClip.w * 0.5 + 0.5 : reflUv;
  reflUv = (abs(vReflClip.w) > 1e-5) ? clamp(baseUv + clamp(reflUv - baseUv, vec2(-maxDisp), vec2(maxDisp)), 0.004, 0.996) : reflUv;

  // Organic shoreline depth (shared by the reflection blur radius and the puddle mask)
  float shoreNoise = vnoise3(vec3(vWorldPos.xz * 0.85, 1.7)) * 0.55
                   + vnoise3(vec3(vWorldPos.xz * 2.6, 4.3)) * 0.30
                   + vnoise3(vec3(vWorldPos.xz * 7.8, 8.9)) * 0.15;
  float isShallow = smoothstep(0.26, 0.12, vDepth);
  float effDepth = vDepth - isShallow * (shoreNoise - 0.36) * 0.16;

  // Soft micro-roughness reflection using exact RT texel size
  vec2 rtTexel = 1.0 / vec2(textureSize(uPlanarRefl, 0));
  // v9: puddle blur radius follows roughness (1.4 .. 4.0 texels) + extra in very shallow film; a per-pixel
  // hash jitter of the step decorrelates the 9 taps so wide radii read as murky scatter, never ghost copies.
  float tapJit = 0.80 + 0.40 * hash31(vec3(gl_FragCoord.xy, 3.7));
  float blurScale = (uMirrorMode > 0.5)
    ? 0.85
    : mix(1.4, 4.0, roughT) * mix(1.35, 1.0, smoothstep(0.015, 0.20, effDepth)) * tapJit;
  vec2 reflStep = (uMirrorMode > 0.5)
    ? rtTexel * blurScale
    : vec2(rtTexel.x * 1.15, rtTexel.y * 1.65) * blurScale;
  // Softer per-tap shoulder (1.55) for puddles: reflected windows read as murky water, not white cutouts
  vec3 planarRefl = sampleReflSoft(reflUv, reflStep, (uMirrorMode > 0.5) ? 0.14 : 1.55);

  float NdotV = saturate(dot(vec3(0.0, 1.0, 0.0), V));
  float omv = max(1.0 - NdotV, 1e-4);
  float schlick = 0.04 + 0.96 * (omv * omv * omv * omv * omv);

  vec3 gi = sampleProbeGI(vWorldPos + vec3(0.0, 0.25, 0.0), vec3(0.0, 1.0, 0.0));

  vec3 surfCol;
  float opacity;
  if (uMirrorMode > 0.5) {
    // Deep honed Nero Marquina black marble mirror: rich obsidian reflections with subtle stone grain!
    float sheen = clamp(0.14 + schlick * 0.64, 0.14, 0.72) * uReflStrength;
    float vein = smoothstep(0.22, 0.85, vnoise3(vec3(vWorldPos.xz * 1.4, 3.1)));
    // Darken low-luminance areas so reflection deepens the obsidian floor instead of washing it grey!
    surfCol = mix(vec3(0.006, 0.004, 0.008), planarRefl * (0.90 + 0.22 * vein), 0.92);
    opacity = sheen * mix(0.62, 0.96, vein);
  } else {
    // v8: pitch-black wet-oil water body (contrasts ~20:1 against sunlit right-basin tiles!)
    vec3 baseCol = vec3(0.0008, 0.0014, 0.0018) * (0.55 + min(gi, vec3(2.5)) * 0.22);
    float rl = dot(planarRefl, vec3(0.2126, 0.7152, 0.0722));
    // Reflection-border band: mid-luminance transition between a bright reflected window and dark wall.
    // Scum/silt islands cluster here so the reflected frame loses its straight rectangular outline.
    float edgeBand = smoothstep(0.03, 0.16, rl) * (1.0 - smoothstep(0.32, 0.78, rl));
    // Floating surface scum / silt / leaf specks breaking up the reflection
    vec3 swp = vec3(vWorldPos.xz, 0.37).xzy;
    float scumN = vnoise3(swp * 1.6) * 0.50 + vnoise3(swp * 6.2 + vec3(4.1, 0.0, 2.7)) * 0.35
                + vnoise3(swp * 17.0 + vec3(1.9, 0.0, 6.3)) * 0.15;
    float scumMask = smoothstep(0.58 - 0.17 * edgeBand, 0.80 - 0.12 * edgeBand, scumN);
    // Organic jagged shoreline (3-octave contour computed above); deep basins keep a solid edge
    if (effDepth <= 0.004) discard;

    float fresnel = clamp(0.04 + schlick * 0.92, 0.04, 0.95);
    vec3 hRaw = uSunDir + V;
    vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
    float ndh = dot(N, H);
    float spec = ndh > 0.01 ? (pow(ndh, 900.0) * 0.45 + pow(ndh, 180.0) * 0.03) : 0.0;
    vec3 glint = min(uSunColor * spec, vec3(10.0)) * (uGIMode == 2 ? 0.0 : 1.0);

    // v9: true Schlick Fresnel (F0 = 0.02 water) x turbidity x scum x wide shoreline fade.
    float physF = 0.02 + 0.98 * pow(omv, 5.0);
    float depthFade = smoothstep(0.026, 0.19, effDepth);
    float reflWeight = clamp(physF * 0.82 + 0.09 * smoothstep(0.22, 0.85, omv), 0.06, 0.72)
                     * (1.0 - scumMask * 0.88) * depthFade * mix(1.0, 0.82, roughT);
    // Noise-jittered key threshold: the window/wall cut-off line in the reflection meanders organically.
    float keyJit = (vnoise3(vec3(vWorldPos.xz * 3.4, 9.7)) - 0.5) * 0.12;
    // v9: dark walls 0.08 (inky), bright windows only 0.56 and tinted murky cool-slate -> reflected windows
    // read as dim water reflections instead of white paper cut-outs / decal strips.
    vec3 reflKeyed = planarRefl * mix(0.08, 0.56, smoothstep(0.08 + keyJit, 0.46 + keyJit, rl)) * vec3(0.84, 0.92, 0.96);
    vec3 waterCol = mix(baseCol, reflKeyed * uReflStrength, reflWeight) + glint * (1.0 - scumMask) * depthFade;
    vec3 scumCol = vec3(0.0034, 0.0031, 0.0026) * (0.55 + min(gi, vec3(2.5)) * 0.20);
    waterCol = mix(waterCol, scumCol, scumMask * 0.82);

    // Pitch-dark wet mud / grime rim hugging the shoreline (no milky grey fringe!)
    float mudRim = 1.0 - smoothstep(0.004, 0.030, effDepth);
    vec3 mudCol = vec3(0.010, 0.008, 0.006) * (1.0 + min(gi, vec3(4.0)) * 0.25);
    surfCol = mix(waterCol, mudCol + glint * 0.25, mudRim * 0.35);

    // Shallow edges turn smoothly transparent (wet cracked tile shows through); deep pockets = obsidian
    float bodyOp = mix(0.46, 0.86, smoothstep(0.012, 0.14, effDepth));
    bodyOp = max(bodyOp, scumMask * 0.85);
    // v9: wider, noise-feathered transparency ramp (0.004 .. ~0.10 m) -> no hard outline / dark disc edge
    float edgeFeather = smoothstep(0.004, 0.10, effDepth + (shoreNoise - 0.5) * 0.035);
    opacity = edgeFeather * clamp(mix(bodyOp, 0.94, pow(fresnel, 0.85)), 0.0, 0.94);
    // Soft damp-darkened fringe (smooth onset, not a step) so the puddle edge melts irregularly into the tile
    opacity = max(opacity, mudRim * 0.32 * smoothstep(0.004, 0.014, effDepth));
  }

  if (uGIMode != 1) {
    vec3 viewVec = vWorldPos - uCamPos;
    float dist = length(viewVec);
    vec3 dir = viewVec / max(dist, 0.001);
    float fogAmount = clamp(1.0 - exp(-max(dist - 4.5, 0.0) * uFogDensity), 0.0, 0.56);
    float sunAlign = max(dot(dir, uSunDir), 0.0);
    vec3 fogCol = mix(uFogCool, uFogWarm, (sunAlign * sunAlign * sunAlign) * 0.58);
    surfCol = mix(surfCol, fogCol, fogAmount);
  }

  surfCol = vec3(
    (isnan(surfCol.x) || isinf(surfCol.x)) ? 0.0 : surfCol.x,
    (isnan(surfCol.y) || isinf(surfCol.y)) ? 0.0 : surfCol.y,
    (isnan(surfCol.z) || isinf(surfCol.z)) ? 0.0 : surfCol.z
  );
  fragColor = vec4(clamp(surfCol, vec3(0.0), vec3(16.0)), clamp(opacity, 0.0, 1.0));
}
`,Eo=`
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
`,an=`
precision highp float;

uniform sampler2D uMap;
uniform sampler3D uProbeSH0;
uniform sampler3D uProbeSHX;
uniform sampler3D uProbeSHY;
uniform sampler3D uProbeSHZ;
uniform sampler2D uShadowMap;
uniform vec3 uProbeMin;
uniform vec3 uProbeMax;
uniform mat4 uShadowMatrix;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uCamPos;
uniform vec3 uFogCool;
uniform vec3 uFogWarm;
uniform float uFogDensity;
uniform float uGIBoost;
uniform float uWaterY;
uniform float uClipWater;
uniform float uAlphaCutoff;
uniform float uOpacity;
uniform float uRoughness;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec3 vColor;

out vec4 fragColor;

const float PI = 3.14159265359;

vec3 sampleProbeGI(vec3 worldPos, vec3 N) {
  vec3 uvw = clamp((worldPos - uProbeMin) / max(uProbeMax - uProbeMin, vec3(0.01)), 0.015, 0.985);
  vec3 c0 = texture(uProbeSH0, uvw).rgb;
  vec3 cx = texture(uProbeSHX, uvw).rgb;
  vec3 cy = texture(uProbeSHY, uvw).rgb;
  vec3 cz = texture(uProbeSHZ, uvw).rgb;
  return max(c0 + cx * N.x + cy * N.y + cz * N.z, c0 * 0.25) * uGIBoost;
}

float sampleShadowSimple(vec3 wp, vec3 N) {
  if (uSunColor.x + uSunColor.y + uSunColor.z < 0.01) return 0.0;
  vec4 sc = uShadowMatrix * vec4(wp + N * 0.04, 1.0);
  vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
  if (proj.x < 0.002 || proj.x > 0.998 || proj.y < 0.002 || proj.y > 0.998 || proj.z > 0.999) return 0.5;
  return (proj.z - 0.0005 <= texture(uShadowMap, proj.xy).r) ? 1.0 : 0.0;
}

// NaN/Inf-safe HDR output (zero magenta firefly pixels)
vec3 safeHDR(vec3 c, float hi) {
  return vec3(
    (isnan(c.x) || isinf(c.x)) ? 0.0 : clamp(c.x, 0.0, hi),
    (isnan(c.y) || isinf(c.y)) ? 0.0 : clamp(c.y, 0.0, hi),
    (isnan(c.z) || isinf(c.z)) ? 0.0 : clamp(c.z, 0.0, hi)
  );
}
float safeA(float a) { return (isnan(a) || isinf(a)) ? 0.0 : clamp(a, 0.0, 1.0); }

void main() {
  if (uClipWater > 0.5 && vWorldPos.y < uWaterY - 0.04) discard;
  vec4 tex = texture(uMap, vUv);
  float alpha = tex.a * uOpacity;
  if (alpha < uAlphaCutoff) discard;

  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCamPos - vWorldPos);

  vec3 albedo = tex.rgb * vColor;
  float sh = sampleShadowSimple(vWorldPos, N);
  float ndl = max(dot(N, uSunDir), 0.0);
  vec3 direct = (albedo / PI) * uSunColor * ndl * sh;

  // Enamel / glossy paint specular glint on vintage signs!
  if (ndl > 0.001 && sh > 0.01) {
    vec3 H = normalize(uSunDir + V);
    float spec = pow(max(dot(N, H), 0.0), mix(48.0, 8.0, uRoughness)) * (1.0 - uRoughness) * 0.35;
    direct += uSunColor * spec * ndl * sh;
  }

  vec3 gi = max(sampleProbeGI(vWorldPos + N * 0.14, N), vec3(0.055));
  vec3 col = direct + albedo * gi;

  vec3 viewVec = vWorldPos - uCamPos;
  float dist = length(viewVec);
  vec3 Vdir = viewVec / max(dist, 0.001);
  float fogAmt = clamp(1.0 - exp(-max(dist - 4.0, 0.0) * uFogDensity), 0.0, 0.65);
  float sunAlign = max(dot(Vdir, uSunDir), 0.0);
  vec3 fogCol = mix(uFogCool, uFogWarm, pow(sunAlign, 3.0) * 0.55);
  col = mix(col, fogCol, fogAmt);

  fragColor = vec4(safeHDR(col, 18.0), safeA(alpha));
}
`,nn=`
precision highp float;

uniform sampler2D uMap;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uFogCool;
uniform vec3 uFogWarm;
uniform float uFogDensity;
uniform float uWaterY;
uniform float uClipWater;
uniform float uGain;
uniform float uBlackKey; // > 0.5 keys black background to transparent for cursive neon script!

in vec3 vWorldPos;
in vec2 vUv;
in vec3 vColor;

out vec4 fragColor;

// NaN/Inf-safe HDR output (zero magenta firefly pixels)
vec3 safeHDR(vec3 c, float hi) {
  return vec3(
    (isnan(c.x) || isinf(c.x)) ? 0.0 : clamp(c.x, 0.0, hi),
    (isnan(c.y) || isinf(c.y)) ? 0.0 : clamp(c.y, 0.0, hi),
    (isnan(c.z) || isinf(c.z)) ? 0.0 : clamp(c.z, 0.0, hi)
  );
}
float safeA(float a) { return (isnan(a) || isinf(a)) ? 0.0 : clamp(a, 0.0, 1.0); }

void main() {
  if (uClipWater > 0.5 && vWorldPos.y < uWaterY - 0.04) discard;
  vec3 tex = texture(uMap, vUv).rgb;
  float alpha = 1.0;
  if (uBlackKey > 0.5) {
    float mx = max(tex.r, max(tex.g, tex.b));
    alpha = smoothstep(0.03, 0.20, mx);
    if (alpha < 0.02) discard;
  }
  vec3 em = tex * vColor * uGain;
  float dist = length(vWorldPos - uCamPos);
  float fogAmt = clamp(1.0 - exp(-max(dist - 5.0, 0.0) * uFogDensity * 0.65), 0.0, 0.48);
  em = mix(em, uFogCool * 0.5, fogAmt);
  fragColor = vec4(safeHDR(em, 20.0), safeA(alpha));
}
`,rn=`
precision highp float;

uniform sampler2D uMap;
uniform float uGain;
uniform float uWaterY;
uniform float uClipWater;

in vec3 vWorldPos;
in vec2 vUv;
in vec3 vColor;

out vec4 fragColor;

// NaN/Inf-safe HDR output (zero magenta firefly pixels)
vec3 safeHDR(vec3 c, float hi) {
  return vec3(
    (isnan(c.x) || isinf(c.x)) ? 0.0 : clamp(c.x, 0.0, hi),
    (isnan(c.y) || isinf(c.y)) ? 0.0 : clamp(c.y, 0.0, hi),
    (isnan(c.z) || isinf(c.z)) ? 0.0 : clamp(c.z, 0.0, hi)
  );
}
float safeA(float a) { return (isnan(a) || isinf(a)) ? 0.0 : clamp(a, 0.0, 1.0); }

void main() {
  if (uClipWater > 0.5 && vWorldPos.y < uWaterY - 0.04) discard;
  vec3 tex = texture(uMap, vUv).rgb;
  // Soft alpha feather at top edge so smoky skyline blends seamlessly into physical Rayleigh/Mie sky!
  float topFade = smoothstep(0.99, 0.68, vUv.y);
  float botFade = smoothstep(0.0, 0.06, vUv.y);
  float alpha = topFade * botFade;
  if (alpha < 0.01) discard;
  fragColor = vec4(safeHDR(tex * vColor * uGain, 24.0), safeA(alpha));
}
`,cn=`
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ln=`
precision highp float;
out vec4 fragColor;
void main() {
  fragColor = vec4(gl_FragCoord.z, 0.0, 0.0, 1.0);
}
`;function dn(t){const e=new Ee;if(e.setAttribute("position",new kt(t.positions,3)),e.setAttribute("normal",new kt(t.normals,3)),e.setAttribute("uv",new kt(t.uvs,2)),t.colors&&e.setAttribute("color",new kt(t.colors,3)),t.lmUvs)e.setAttribute("aLmUv",new kt(t.lmUvs,2));else{const o=new Float32Array(t.positions.length/3*2);o.fill(-1),e.setAttribute("aLmUv",new kt(o,2))}return e.setIndex(new kt(t.indices,1)),e.computeBoundingSphere(),e}function un(t){const e=new Ee;return e.setAttribute("position",new kt(t.positions,3)),e.setAttribute("aDepth",new kt(t.depths,1)),e.setAttribute("aFlow",new kt(t.flows,2)),e.setIndex(new kt(t.indices,1)),e.computeBoundingSphere(),e}function hn(){const t=new go(new Uint8Array([128,128,128,255]),1,1,_e);return t.needsUpdate=!0,t}function fn(t,e){const o=t==="club",a=t==="london",n=t==="piscine",s=n?1850:o?380:680,r=new Float32Array(s*3),i=new Float32Array(s*3),h=n?10.6:o?15.5:a?11.5:16.5,x=n?21.5:o?16.5:a?22:23,u=n?-1.1:.3,v=n?11.2:o?4.8:a?10.5:10.2;for(let S=0;S<s;S++)r[S*3]=(Math.random()*2-1)*h,r[S*3+1]=u+Math.random()*v,r[S*3+2]=(Math.random()*2-1)*x+(n?3.5:0),i[S*3]=Math.random()*6.283,i[S*3+1]=.5+Math.random()*1.4,i[S*3+2]=n?.35+Math.random()*.85:.55+Math.random()*1.1;const b=new Ee;b.setAttribute("position",new kt(r,3)),b.setAttribute("aSeed",new kt(i,3));const m=n?new $0(1.65,1.18,.58):o?new $0(1.4,.55,.92):a?new $0(1.05,.62,.36):new $0(1.25,.95,.6),l=new bt({glslVersion:wt,transparent:!0,depthWrite:!1,blending:Zo,uniforms:{uTime:e.uTime,uPartColor:{value:m},uDriftUp:{value:a?.38:.04},uSunGate:{value:n?1:0},uShadowMap:e.uShadowMap,uShadowMatrix:e.uShadowMatrix},vertexShader:`
      in vec3 aSeed;
      uniform float uTime;
      uniform float uDriftUp;
      out float vAlpha;
      out float vTint;
      out vec3 vWorldPos;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.24 * aSeed.y + aSeed.x) * 0.55;
        p.y += mod(uTime * uDriftUp * aSeed.y + aSeed.x, 4.0) * 0.22 + cos(uTime * 0.20 * aSeed.y + aSeed.x) * 0.28;
        p.z += cos(uTime * 0.22 * aSeed.y - aSeed.x) * 0.55;
        vWorldPos = p;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float dist = max(-mv.z, 0.5);
        vAlpha = smoothstep(26.0, 3.0, dist) * smoothstep(0.45, 1.6, dist) * (0.45 + 0.55 * sin(uTime * 1.4 + aSeed.x * 3.0));
        vAlpha = max(vAlpha, 0.0);
        vTint = fract(aSeed.x * 1.73);
        gl_PointSize = clamp((14.0 * aSeed.z) / dist, 1.0, 4.8);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      precision highp float;
      uniform vec3 uPartColor;
      uniform float uSunGate;
      uniform sampler2D uShadowMap;
      uniform mat4 uShadowMatrix;
      in float vAlpha;
      in float vTint;
      in vec3 vWorldPos;
      out vec4 fragColor;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d2 = dot(c, c);
        if (d2 > 0.25) discard;
        float sunVis = 1.0;
        if (uSunGate > 0.5) {
          vec4 sc = uShadowMatrix * vec4(vWorldPos, 1.0);
          vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
          sunVis = 0.0;
          if (proj.x > 0.004 && proj.x < 0.996 && proj.y > 0.004 && proj.y < 0.996 && proj.z < 0.999) {
            float mapD = texture(uShadowMap, proj.xy).r;
            sunVis = (proj.z - 0.0004 <= mapD) ? 1.0 : 0.0;
          }
          if (sunVis < 0.05) discard;
        }
        float soft = exp(-d2 * 22.0);
        vec3 col = mix(uPartColor, vec3(1.45, 1.28, 0.94), vTint * 0.25);
        fragColor = vec4(col * 0.82, soft * vAlpha * sunVis * 0.62);
      }
    `}),d=new is(b,l);return d.frustumCulled=!1,d.renderOrder=5,d}const pn={piscine:{base:"./media/textures/piscine",pbr:["pool_tile","deck","plaster","wood","teal_tile","mud","mattress","mural","squatter_wall","cloth","cardboard","orb_pillar","rust_metal"],cards:["card_trees","card_ivy","decal_graffiti","signs"]},mall:{base:"./media/textures/mall",pbr:["terrazzo","plaster","shutter","concrete","ceiling"],cards:["card_palm","card_ivy","decal_graffiti","signs"]},club:{base:"./media/textures/club",pbr:["marble","velvet","walnut","carpet","deco_mural"],cards:["onyx","neon_script"]},london:{base:"./media/textures/london",pbr:["cobbles","brick","rubble","sandbag","limestone","wallpaper"],cards:["signs","skyline"]}},mn={piscine:ha,mall:ma,club:ga,london:ba},vn={piscine:1024,mall:640,club:640,london:640};async function vo(t,e,o,a=()=>{}){const n=mn[t],s=pn[t];if(!n||!s)throw new Error(`Unknown architectural world: ${t}`);a("Loading architectural PBR & decal textures",.48);const r=new rs,i=Math.min(8,e.capabilities.getMaxAnisotropy()),h={};function x(f,y=!1,T=!0){return new Promise((A,U)=>{r.load(f,H=>{H.wrapS=T?xo:fe,H.wrapT=T?xo:fe,H.anisotropy=i,H.colorSpace=y?cs:ls,H.needsUpdate=!0,A(H)},void 0,()=>U(new Error(`Failed to load texture ${f}`)))})}const u=[];for(const f of s.pbr){const y=f!=="mural"&&f!=="squatter_wall";u.push(x(`${s.base}/${f}_albedo.webp`,!0,y).then(T=>{h[`${f}_albedo`]=T})),u.push(x(`${s.base}/${f}_normal.webp`,!1,y).then(T=>{h[`${f}_normal`]=T})),u.push(x(`${s.base}/${f}_orm.webp`,!1,y).then(T=>{h[`${f}_orm`]=T}))}for(const f of s.cards){const y=f==="skyline";u.push(x(`${s.base}/${f}.webp`,!0,y).then(T=>{h[f]=T}))}await Promise.all(u),a("Constructing world architecture & UV2 maps",.78);const v=n(vn[t]||640),b=v.skyConfig,m=new Oo,l=hn(),d=[],c={uSunDir:{value:new $0(...b.sunDir).normalize()},uSunColor:{value:new $0(...b.sunColor)},uTime:{value:0},uGIMode:{value:0},uGIBoost:{value:t==="club"?2.05:t==="piscine"?.96:t==="mall"?1.02:.96},uFlashlight:{value:0},uCamPos:{value:new $0},uCamDir:{value:new $0(0,0,-1)},uWorldSize:{value:v.worldSize},uWaterY:{value:v.waterY},uSkyZenith:{value:new $0(...b.skyZenith)},uSkyHorizon:{value:new $0(...b.skyHorizon)},uFogCool:{value:new $0(...b.fogCool)},uFogWarm:{value:new $0(...b.fogWarm)},uFogDensity:{value:b.fogDensity},uProbeSH0:{value:o.probeSH0},uProbeSHX:{value:o.probeSHX},uProbeSHY:{value:o.probeSHY},uProbeSHZ:{value:o.probeSHZ},uProbeMin:{value:o.probeMin},uProbeMax:{value:o.probeMax},uTerrainGI:{value:o.terrainGITex},uTerrainBent:{value:o.terrainBentTex},uShadowMap:{value:l},uShadowMatrix:{value:new be},uShadowTexelSize:{value:new Ze(1/2048,1/2048)},uPlanarRefl:{value:l},uReflVP:{value:new be},uClipWater:{value:0}},g=new bt({glslVersion:wt,vertexShader:cn,fragmentShader:ln}),P=new Ot(new as(2,2,2),new bt({glslVersion:wt,side:ns,depthWrite:!1,depthTest:!0,uniforms:{uSunDir:c.uSunDir,uSkyZenith:c.uSkyZenith,uSkyHorizon:c.uSkyHorizon,uSkyMie:{value:new $0(...b.skyMie)},uSunDiscColor:{value:new $0(...b.sunDiscColor)},uSkyScale:{value:b.skyScale}},vertexShader:zs,fragmentShader:Ds}));P.frustumCulled=!1,P.renderOrder=-10,m.add(P);const w={pool_tile:{tex:"pool_tile",rough:.34,metal:0,normalScale:.78,wetEdge:.78,weathering:.8},deck:{tex:"deck",rough:.74,metal:0,normalScale:.66,wetEdge:.62,weathering:.82},piscine_plaster:{tex:"plaster",rough:.9,metal:0,normalScale:.78,weathering:.88},wood:{tex:"wood",rough:.72,metal:0,normalScale:.85,weathering:.44,doubleSide:!0},teal_tile:{tex:"teal_tile",rough:.24,metal:.04,normalScale:.85,wetEdge:.36,weathering:.54},mud:{tex:"mud",rough:.84,metal:0,normalScale:1.35,wetEdge:.88,weathering:.48},mattress:{tex:"mattress",rough:.92,metal:0,normalScale:.68,weathering:.18},mural:{tex:"mural",rough:.88,metal:0,normalScale:.58,weathering:.36},squatter_wall:{tex:"squatter_wall",rough:.72,metal:.1,normalScale:.52,weathering:.18},iron:{tex:null,rough:.46,metal:.8,normalScale:.45,weathering:.58,doubleSide:!0},chrome:{tex:null,rough:.22,metal:.92,normalScale:.35,weathering:.38},cloth:{tex:"cloth",rough:.94,metal:0,normalScale:1.25,weathering:.38,doubleSide:!0},cardboard:{tex:"cardboard",rough:.88,metal:0,normalScale:1.1,weathering:.34,doubleSide:!0},orb_pillar:{tex:"orb_pillar",rough:.88,metal:0,normalScale:1.22,weathering:.72},rust_metal:{tex:"rust_metal",rough:.58,metal:.36,normalScale:1.15,weathering:.4,doubleSide:!0},clutter:{tex:null,rough:.86,metal:.04,normalScale:.45,weathering:.5,doubleSide:!0},piscine_glass:{tex:null,rough:.22,metal:.12,normalScale:.25,weathering:.26,doubleSide:!0},terrazzo:{tex:"terrazzo",rough:.42,metal:0,normalScale:1.05,wetEdge:.65,weathering:.65},plaster:{tex:"plaster",rough:.88,metal:0,normalScale:1.35,weathering:.82},shutter:{tex:"shutter",rough:.46,metal:.68,normalScale:1.25,weathering:.55},concrete:{tex:"concrete",rough:.8,metal:0,normalScale:1.25,wetEdge:.45,weathering:.78},ceiling:{tex:"ceiling",rough:.9,metal:0,normalScale:1.3,weathering:.55,doubleSide:!0},accent:{tex:null,rough:.44,metal:.52,normalScale:.5,weathering:.45},glass:{tex:null,rough:.14,metal:.1,normalScale:.2,weathering:.15},marble:{tex:"marble",rough:.14,metal:.06,normalScale:.45,clubSparkle:1,weathering:0},velvet:{tex:"velvet",rough:.86,metal:0,normalScale:1.35,clubSparkle:1,doubleSide:!0,weathering:0},walnut:{tex:"walnut",rough:.44,metal:.05,normalScale:1.35,clubSparkle:1,weathering:0},carpet:{tex:"carpet",rough:.9,metal:0,normalScale:.9,clubSparkle:1,weathering:0},deco_mural:{tex:"deco_mural",rough:.36,metal:.62,normalScale:1.35,clubSparkle:1,weathering:0},brass:{tex:null,rough:.2,metal:.92,normalScale:.4,clubSparkle:1,weathering:0},bottle:{tex:null,rough:.08,metal:.14,normalScale:.2,clubSparkle:.5,weathering:0},mirrorball:{tex:null,rough:.06,metal:.98,normalScale:.2,weathering:0},cobbles:{tex:"cobbles",rough:.38,metal:0,normalScale:1.45,wetEdge:.95,weathering:.68},brick:{tex:"brick",rough:.88,metal:0,normalScale:1.4,wetEdge:.28,weathering:.85},limestone:{tex:"limestone",rough:.82,metal:0,normalScale:1.45,wetEdge:.3,weathering:.85},wallpaper:{tex:"wallpaper",rough:.88,metal:0,normalScale:1.35,weathering:.7},rubble:{tex:"rubble",rough:.9,metal:0,normalScale:1.45,wetEdge:.32,weathering:.72},sandbag:{tex:"sandbag",rough:.94,metal:0,normalScale:1.45,weathering:.62},timber:{tex:null,rough:.9,metal:0,normalScale:.6,weathering:.55},rediron:{tex:null,rough:.28,metal:.5,normalScale:.5,wetEdge:.35,weathering:.35},emissive:{tex:null,emissive:1,emissiveGain:t==="club"?.38:t==="london"?.3:.44}};let k=null,V=null;for(const f of v.meshes){if(!f.arrays.indices.length)continue;const y=dn(f.arrays);if(f.foliage){const _=h[f.foliageCard||"card_palm"]||l,R=f.foliageCard==="card_ivy",B=f.foliageCard==="card_trees",z=new bt({glslVersion:wt,side:ae,vertexColors:!0,uniforms:{...c,uMap:{value:_},uAlphaCutoff:{value:B?.44:R?.42:.34},uTranslucency:{value:B?.62:R?.55:.52},uSssTint:{value:B?new $0(1.08,1.02,.72):new $0(.88,1.25,.44)},uRoughness:{value:B?.38:.44},uWindAmp:{value:B?.025:R?.015:.025},uWindFreq:{value:B?.58:.75},uHanging:{value:R?1:0},uButterfly:{value:0}},vertexShader:ks,fragmentShader:Ts}),E=new bt({glslVersion:wt,side:ae,uniforms:{uTime:c.uTime,uMap:{value:_},uAlphaCutoff:{value:B?.28:R?.38:.34},uWindAmp:{value:B?.032:R?.018:.025},uWindFreq:{value:B?.62:.75},uHanging:{value:R?1:0}},vertexShader:As,fragmentShader:Bs}),N=new Ot(y,z);m.add(N),f.castShadow&&d.push({mesh:N,depthMat:E});continue}if(f.decal){const _=h[f.decalTex]||l,R=f.decalTransparent!==!1,B=new bt({glslVersion:wt,side:f.doubleSide?ae:qo,vertexColors:!0,transparent:R,depthWrite:!R,polygonOffset:R,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uMap:{value:_},uProbeSH0:c.uProbeSH0,uProbeSHX:c.uProbeSHX,uProbeSHY:c.uProbeSHY,uProbeSHZ:c.uProbeSHZ,uShadowMap:c.uShadowMap,uProbeMin:c.uProbeMin,uProbeMax:c.uProbeMax,uShadowMatrix:c.uShadowMatrix,uSunDir:c.uSunDir,uSunColor:c.uSunColor,uCamPos:c.uCamPos,uFogCool:c.uFogCool,uFogWarm:c.uFogWarm,uFogDensity:c.uFogDensity,uGIBoost:c.uGIBoost,uWaterY:c.uWaterY,uClipWater:c.uClipWater,uAlphaCutoff:{value:R?.08:0},uOpacity:{value:f.opacity??.96},uRoughness:{value:f.roughness??.55}},vertexShader:Eo,fragmentShader:an}),z=new Ot(y,B);R&&(z.renderOrder=3),m.add(z);continue}if(f.emissiveTex){const _=h[f.emissiveTex]||l,R=!!f.blackKey,B=new bt({glslVersion:wt,side:ae,vertexColors:!0,transparent:R,depthWrite:!R,blending:R?Zo:Hs,uniforms:{uMap:{value:_},uCamPos:c.uCamPos,uSunDir:c.uSunDir,uFogCool:c.uFogCool,uFogWarm:c.uFogWarm,uFogDensity:c.uFogDensity,uWaterY:c.uWaterY,uClipWater:c.uClipWater,uGain:{value:f.gain??2.4},uBlackKey:{value:R?1:0}},vertexShader:Eo,fragmentShader:nn}),z=new Ot(y,B);R&&(z.renderOrder=4),m.add(z);continue}if(f.skyline){const _=h[f.skylineTex||"skyline"]||l,R=new bt({glslVersion:wt,side:ae,vertexColors:!0,transparent:!0,depthWrite:!1,uniforms:{uMap:{value:_},uGain:{value:f.gain??1.25},uWaterY:c.uWaterY,uClipWater:c.uClipWater},vertexShader:Eo,fragmentShader:rn}),B=new Ot(y,R);B.renderOrder=-5,m.add(B);continue}const T=w[f.material]||{tex:null,rough:.72,metal:0,normalScale:.85,weathering:.4},A=T.tex&&h[`${T.tex}_albedo`]?1:0,U=new bt({glslVersion:wt,side:T.doubleSide||f.doubleSide?ae:qo,vertexColors:!0,uniforms:{uSunDir:c.uSunDir,uSunColor:c.uSunColor,uTime:c.uTime,uGIMode:c.uGIMode,uGIBoost:c.uGIBoost,uFlashlight:c.uFlashlight,uCamPos:c.uCamPos,uCamDir:c.uCamDir,uWorldSize:c.uWorldSize,uWaterY:c.uWaterY,uSkyZenith:c.uSkyZenith,uSkyHorizon:c.uSkyHorizon,uFogCool:c.uFogCool,uFogWarm:c.uFogWarm,uFogDensity:c.uFogDensity,uProbeSH0:c.uProbeSH0,uProbeSHX:c.uProbeSHX,uProbeSHY:c.uProbeSHY,uProbeSHZ:c.uProbeSHZ,uProbeMin:c.uProbeMin,uProbeMax:c.uProbeMax,uTerrainGI:c.uTerrainGI,uTerrainBent:c.uTerrainBent,uShadowMap:c.uShadowMap,uShadowMatrix:c.uShadowMatrix,uShadowTexelSize:c.uShadowTexelSize,uAlbedoMap:{value:A?h[`${T.tex}_albedo`]:l},uNormalMap:{value:A?h[`${T.tex}_normal`]:l},uOrmMap:{value:A?h[`${T.tex}_orm`]:l},uUseTex:{value:A},uNormalScale:{value:T.normalScale??.9},uRoughnessBase:{value:T.rough??.7},uMetalness:{value:T.metal??0},uUseFloorLM:{value:0},uEmissive:{value:T.emissive??0},uEmissiveGain:{value:T.emissiveGain??.4},uClipWater:c.uClipWater,uWetEdge:{value:T.wetEdge??0},uWeathering:{value:T.weathering??0},uClubSparkle:{value:T.clubSparkle??0}},vertexShader:tn,fragmentShader:en}),H=new Ot(y,U);f.dynamicSpinPos&&(H.position.set(...f.dynamicSpinPos),k=H),T.emissive&&(V=U),m.add(H),f.castShadow&&d.push({mesh:H,depthMat:g})}const I=new bt({glslVersion:wt,transparent:!0,depthWrite:!1,uniforms:{uSunDir:c.uSunDir,uSunColor:c.uSunColor,uTime:c.uTime,uGIMode:c.uGIMode,uGIBoost:c.uGIBoost,uCamPos:c.uCamPos,uFogCool:c.uFogCool,uFogWarm:c.uFogWarm,uFogDensity:c.uFogDensity,uProbeSH0:c.uProbeSH0,uProbeSHX:c.uProbeSHX,uProbeSHY:c.uProbeSHY,uProbeSHZ:c.uProbeSHZ,uProbeMin:c.uProbeMin,uProbeMax:c.uProbeMax,uTerrainBent:c.uTerrainBent,uShadowMap:c.uShadowMap,uShadowMatrix:c.uShadowMatrix,uPlanarRefl:c.uPlanarRefl,uReflVP:c.uReflVP,uMirrorMode:{value:v.isMirrorFloor?1:0},uReflStrength:{value:v.isMirrorFloor?.94:t==="piscine"?.98:.92},uWaterTint:{value:t==="piscine"?new $0(.008,.015,.016):t==="london"?new $0(.012,.015,.02):new $0(.009,.022,.024)}},vertexShader:on,fragmentShader:sn}),F=new Ot(un(v.waterGeo),I);F.renderOrder=2,m.add(F);const C=fn(t,c);m.add(C);function M(f){if(k&&(k.rotation.y=f*.24),V)if(t==="mall"){const y=.93+.07*Math.sin(f*23)*Math.sin(f*7.3);V.uniforms.uEmissiveGain.value=.44*y}else t==="london"&&(V.uniforms.uEmissiveGain.value=.26+.07*Math.sin(f*2.4)*Math.cos(f*1.1))}function p(){const f=new Set,y=new Set;m.traverse(T=>{T.geometry&&y.add(T.geometry),T.material&&f.add(T.material)});for(const T of d)T.depthMat&&f.add(T.depthMat);for(const T of y)T.dispose();for(const T of f)T.dispose();for(const T of Object.values(h))T?.dispose();l.dispose(),o.dispose?.()}return{id:t,scene:m,shared:c,dummyTex:l,shadowCasters:d,waterMesh:F,waterY:v.waterY,pollenPts:C,vistas:v.vistas,navigation:v.navigation,skyConfig:b,update:M,updateFauna:M,dispose:p}}const Po=[{id:"piscine",shortName:"Piscine",tag:"1930s Bathhouse",title:"Piscine des Ormes",kicker:"Afterlight · 1930s Municipal Pool · C++ 1024² UV2 GI",subtitle:"Explore an abandoned 1930s French bathhouse bathed in late-afternoon sun. Piercing beams stream through arched industrial windows and collapsed roof trusses across obsidian rainwater, louvered gallery cabins, a Dolphin mural, and a hidden squatter room.",accent:"#f4be6a",accentGlow:"rgba(244, 190, 106, 0.34)",bakedPath:"./media/baked/piscine",techNote:"4-bounce C++ SAH-BVH path-traced 1024² UV2 HDR lightmap + ray-traced crevice AO + 3D L1 SH probes · contact-hardening PCF + screen-space contact shadows · obsidian planar rainwater mirror · volumetric god-rays.",vistas:ps,async load(t,e){const o=await ao(e,this.bakedPath);return vo("piscine",t,o,e)}},{id:"sylva",shortName:"Sylva",tag:"Primeval Forest",title:"Sylva",kicker:"Golden Hour · C++ Multi-Bounce GI · HDR",subtitle:"Walk through a pristine old-growth forest at golden hour. Sunlight filters through centuries of fir, beech, and birch canopy onto velvet moss, sword ferns, woodland fungi, and a crystal stream.",accent:"#f2c06b",accentGlow:"rgba(242, 192, 107, 0.30)",bakedPath:"./media/baked",techNote:"4-bounce C++ SAH-BVH path-traced HDR lightmap (512²) + 18,144 3D L1 SH irradiance probes · real-time planar creek reflections · volumetric sunbeams · AgX HDR.",vistas:So,async load(t,e){const o=await ao(e,this.bakedPath);return Ja(t,o,e)}},{id:"mall",shortName:"Meridian",tag:"Abandoned Mall",title:"Meridian Galleria",kicker:"Late Afternoon · Vaulted Skylight · C++ 4-Bounce GI",subtitle:"Wander a silent two-story 1990s shopping mall reclaimed by afternoon light. Broken skylight trusses cast geometric shadows across cracked terrazzo, a rain-filled fountain, overgrown palms, and walkable frozen escalators.",accent:"#5ad4c6",accentGlow:"rgba(90, 212, 198, 0.30)",bakedPath:"./media/baked/mall",techNote:"4-bounce C++ SAH-BVH skylight + 90s neon emissive NEE path-traced lightmap (384²) + 12,288 3D L1 SH probes · walkable two-level mezzanine · planar rainwater mirror.",vistas:ws,async load(t,e){const o=await ao(e,this.bakedPath);return vo("mall",t,o,e)}},{id:"club",shortName:"Club Velour",tag:"Empty Lounge",title:"Club Velour",kicker:"After Hours · Pure Neon Emissive GI · HDR",subtitle:"Step inside an empty subterranean velvet lounge long after closing time. Glowing magenta coves, a backlit amber cocktail bar, draped crimson cabanas, and a turning mirror ball shimmer across polished black marble.",accent:"#f06ba8",accentGlow:"rgba(240, 107, 168, 0.32)",bakedPath:"./media/baked/club",techNote:"100% indoor C++ 4-bounce emissive area-light NEE (432 neon & bar emitters) · 384² floor lightmap + 10,240 3D L1 SH probes · planar Nero Marquina marble mirror · orbiting mirror-ball sparkles.",vistas:ys,async load(t,e){const o=await ao(e,this.bakedPath);return vo("club",t,o,e)}},{id:"london",shortName:"London 1940",tag:"Post-Blitz Dawn",title:"London 1940",kicker:"Smoky Sunrise · Blitz Morning · C++ 4-Bounce GI",subtitle:"Stand on a quiet rain-slicked London cobblestone street at dawn after an overnight raid. Low amber sunlight streams through roofless Victorian Gothic church arches past soot-stained brick, sandbags, glowing embers, and an intact red telephone box.",accent:"#e89152",accentGlow:"rgba(232, 145, 82, 0.30)",bakedPath:"./media/baked/london",techNote:"4-bounce C++ SAH-BVH dawn sky + smoldering hearth emissive GI (384² lightmap + 12,240 3D L1 SH probes) · planar cobblestone puddle mirrors · volumetric dawn shafts.",vistas:Ss,async load(t,e){const o=await ao(e,this.bakedPath);return vo("london",t,o,e)}}];function os(t){return Po.find(e=>e.id===t)||Po[0]}const gn=`
precision highp float;

uniform sampler2D tDepth;
uniform mat4 uProj;
uniform mat4 uInvProj;
uniform vec2 uTexelSize;
uniform vec3 uSunDirView;
uniform float uHasSun;
uniform float uTime;

in vec2 vUv;
out vec4 fragColor;

const float PI = 3.14159265359;

float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

vec3 viewPosFromDepth(vec2 uv, float depth) {
  vec4 ndc = vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
  vec4 vp = uInvProj * ndc;
  return vp.xyz / max(abs(vp.w), 1e-6) * sign(vp.w);
}

vec3 reconstructNormal(vec2 uv, vec3 P) {
  vec2 dx = vec2(uTexelSize.x, 0.0);
  vec2 dy = vec2(0.0, uTexelSize.y);
  float dL = texture(tDepth, uv - dx).r;
  float dR = texture(tDepth, uv + dx).r;
  float dD = texture(tDepth, uv - dy).r;
  float dU = texture(tDepth, uv + dy).r;

  vec3 PL = viewPosFromDepth(uv - dx, dL);
  vec3 PR = viewPosFromDepth(uv + dx, dR);
  vec3 PD = viewPosFromDepth(uv - dy, dD);
  vec3 PU = viewPosFromDepth(uv + dy, dU);

  vec3 dPx = (abs(PR.z - P.z) < abs(P.z - PL.z)) ? (PR - P) : (P - PL);
  vec3 dPy = (abs(PU.z - P.z) < abs(P.z - PD.z)) ? (PU - P) : (P - PD);
  vec3 N = cross(dPx, dPy);
  float len2 = dot(N, N);
  return len2 > 1e-10 ? N * inversesqrt(len2) : vec3(0.0, 0.0, 1.0);
}

void main() {
  float depth = texture(tDepth, vUv).r;
  if (depth >= 0.9994) {
    fragColor = vec4(1.0, 1.0, 100.0, 1.0);
    return;
  }

  vec3 P = viewPosFromDepth(vUv, depth);
  float linZ = max(-P.z, 0.05);
  vec3 N = reconstructNormal(vUv, P);
  vec3 V = normalize(-P);

  // Multi-radius GTAO: tight 0.25 m micro-crevice horizon (cans, boxes, bricks, slats, rail feet)
  // + medium 0.95 m room-corner / pillar-base horizon, both scaled smoothly into screen space.
  float projScale = uProj[1][1] * 0.5;
  float aspect = uTexelSize.x / max(uTexelSize.y, 1e-6);
  float microRadius = 0.16; // v9: tighter micro horizon -> bricks, bags, boxes & bottles lock into the floor
  float medRadius = mix(0.95, 1.12, clamp(linZ / 16.0, 0.0, 1.0));
  float microScreen = clamp((microRadius * projScale) / linZ, 0.0035, 0.045);
  float medScreen = clamp((medRadius * projScale) / linZ, 0.008, 0.085);

  float noise = ign(gl_FragCoord.xy);
  float baseAngle = noise * PI * 0.5;
  float stepJitter = fract(noise * 7.31);

  float occMicro = 0.0;
  float occMed = 0.0;
  const int DIRS = 4;
  const int MICRO_STEPS = 2;
  const int MED_STEPS = 4;

  for (int d = 0; d < DIRS; d++) {
    float ang = baseAngle + (float(d) / float(DIRS)) * PI;
    vec2 dir = vec2(cos(ang) * aspect, sin(ang));

    float hMicroP = 0.0, hMicroN = 0.0;
    float hMedP = 0.0, hMedN = 0.0;

    for (int s = 0; s < MICRO_STEPS + MED_STEPS; s++) {
      bool isMicro = s < MICRO_STEPS;
      float fi = isMicro ? float(s) : float(s - MICRO_STEPS);
      float cnt = isMicro ? float(MICRO_STEPS) : float(MED_STEPS);
      float frac = (fi + 0.35 + 0.55 * stepJitter) / cnt;
      float rad = isMicro ? microScreen : medScreen;
      float wR = isMicro ? microRadius : medRadius;
      vec2 off = dir * (rad * frac * frac);

      for (int sgn = 0; sgn < 2; sgn++) {
        vec2 uvS = sgn == 0 ? vUv + off : vUv - off;
        if (uvS.x <= 0.002 || uvS.x >= 0.998 || uvS.y <= 0.002 || uvS.y >= 0.998) continue;
        float dS = texture(tDepth, uvS).r;
        if (dS >= 0.9994) continue;
        vec3 diff = viewPosFromDepth(uvS, dS) - P;
        float dist = sqrt(max(dot(diff, diff), 1e-6));
        float falloff = clamp(1.0 - dist / (wR * 1.35), 0.0, 1.0);
        float h = max(dot(N, diff / dist) - (isMicro ? 0.10 : 0.14), 0.0) * falloff * falloff;
        if (isMicro) {
          if (sgn == 0) hMicroP = max(hMicroP, h); else hMicroN = max(hMicroN, h);
        } else {
          if (sgn == 0) hMedP = max(hMedP, h); else hMedN = max(hMedN, h);
        }
      }
    }
    occMicro += 0.5 * (hMicroP + hMicroN);
    occMed += 0.5 * (hMedP + hMedN);
  }

  occMicro /= float(DIRS);
  occMed /= float(DIRS);
  float aoMed = clamp(1.0 - occMed * 1.70, 0.18, 1.0);
  float aoMicro = clamp(1.0 - occMicro * 2.25, 0.16, 1.0);
  float ao = clamp(pow(aoMed, 1.18) * aoMicro, 0.08, 1.0);

  // Sharp 8-step Screen-Space Sun Contact Shadows (0.03 m .. 0.85 m along the sun ray)
  float contactShadow = 1.0;
  if (uHasSun > 0.5 && linZ < 24.0 && dot(N, uSunDirView) > 0.04) {
    float marchDist = mix(0.30, 0.72, clamp(linZ / 18.0, 0.0, 1.0));
    float thickness = mix(0.05, 0.22, clamp(linZ / 20.0, 0.0, 1.0));
    float hitShadow = 0.0;
    const int CS_STEPS = 8;
    for (int i = 1; i <= CS_STEPS; i++) {
      float fi = (float(i) - 0.35 + 0.5 * stepJitter) / float(CS_STEPS);
      float t = fi * fi * marchDist + 0.008; // quadratic: dense near the contact point
      vec3 sampleP = P + uSunDirView * t;
      vec4 clip = uProj * vec4(sampleP, 1.0);
      vec2 suv = (clip.xy / max(clip.w, 1e-5)) * 0.5 + 0.5;
      if (suv.x < 0.003 || suv.x > 0.997 || suv.y < 0.003 || suv.y > 0.997) break;
      float sd = texture(tDepth, suv).r;
      if (sd >= 0.9994) continue;
      vec3 sceneP = viewPosFromDepth(suv, sd);
      float dz = sceneP.z - sampleP.z; // Positive means scene surface is closer to camera than ray -> occluded!
      if (dz > 0.012 && dz < thickness) {
        float fade = 1.0 - float(i) / float(CS_STEPS + 2);
        hitShadow = max(hitShadow, fade);
      }
    }
    contactShadow = mix(1.0, 0.14, hitShadow * smoothstep(24.0, 14.0, linZ));
  }

  fragColor = vec4(ao, contactShadow, linZ, 1.0);
}
`,xn=`
precision highp float;

uniform sampler2D tInput;
uniform vec2 uDirection; // (1/w, 0) or (0, 1/h)

in vec2 vUv;
out vec4 fragColor;

void main() {
  vec4 center = texture(tInput, vUv);
  float cZ = center.b;
  if (cZ > 80.0) {
    fragColor = vec4(1.0, 1.0, cZ, 1.0);
    return;
  }

  const float wSpat[5] = float[](0.26, 0.22, 0.15, 0.09, 0.045);
  vec2 sum = center.rg * wSpat[0];
  float wSum = wSpat[0];
  float depthSigma = max(0.10, cZ * 0.06);

  // Wider 9-tap bilateral wipes out IGN salt-and-pepper noise while keeping silhouettes halo-free
  for (int i = 1; i <= 4; i++) {
    vec2 off = uDirection * float(i) * 1.35;
    vec4 s1 = texture(tInput, vUv + off);
    vec4 s2 = texture(tInput, vUv - off);
    float w1 = wSpat[i] * exp(-abs(s1.b - cZ) / depthSigma);
    float w2 = wSpat[i] * exp(-abs(s2.b - cZ) / depthSigma);
    sum += s1.rg * w1 + s2.rg * w2;
    wSum += w1 + w2;
  }

  fragColor = vec4(sum / max(wSum, 1e-4), cZ, 1.0);
}
`;function Mn(t){try{const e=t.getExtension("WEBGL_debug_renderer_info"),o=e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),a=String(o||"").toLowerCase();return a.includes("swiftshader")||a.includes("llvmpipe")||a.includes("softpipe")||a.includes("microsoft basic render")}catch{return!1}}function Is(){if(typeof window>"u")return!1;const t=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,e=/iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent||"");return!!(t||e||navigator.maxTouchPoints>1&&window.innerWidth<1100)}const Vo={compat:{dpr:1,shadowSize:2048,reflW:854,reflH:480,volScale:.5,volSteps:40,ssaoScale:.5,reflEveryN:2,bloomScale:.35},mobile:{dpr:1.5,shadowSize:2048,reflW:640,reflH:360,volScale:.45,volSteps:20,ssaoScale:.5,reflEveryN:1,bloomScale:.35},medium:{dpr:1.25,shadowSize:2048,reflW:768,reflH:432,volScale:.5,volSteps:22,ssaoScale:.5,reflEveryN:1,bloomScale:.35},high:{dpr:1.5,shadowSize:3072,reflW:1024,reflH:576,volScale:.5,volSteps:42,ssaoScale:.5,reflEveryN:1,bloomScale:.5},ultra:{dpr:2,shadowSize:4096,reflW:1280,reflH:720,volScale:.65,volSteps:44,ssaoScale:.65,reflEveryN:1,bloomScale:.5}};class bn{constructor(e,o=()=>{}){this.canvas=e;const a=typeof window<"u"&&window.location.search.includes("capture=1");this.renderer=new Os({canvas:e,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:a,stencil:!1,depth:!0}),this.renderer.autoClear=!1,this.renderer.outputColorSpace=Zs,this.renderer.toneMapping=Ys;const n=this.renderer.getContext();this.isSoftware=Mn(n),this.isMobile=Is(),this.maxFragSamplers=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),this.qualityName=this.isSoftware?"compat":this.isMobile?"mobile":"high",this.preset=Vo[this.qualityName],this.width=window.innerWidth,this.height=window.innerHeight,this.frameCount=0,this.exposureBase=.96,this.currentExposure=.96,this.volumetricIntensity=.48,this.bodyCamLens=.65,this.ssaoStrength=.85,this.contrastBoost=.45,this.hasSun=!0,this.sunCam=new Xo(-26,26,26,-26,1,125),this.sunDir=new $0(Ie[0],Ie[1],Ie[2]).normalize(),this.shadowExtent=26,this.shadowFocusDist=11,this.useCanopyAdaptation=!0,this.sunShadowMatrix=new be,this.lastShadowPos=new $0(999,999,999),this._sunDirView=new $0,this._normalMat3=new qs,this.reflCam=new ds,this.reflVP=new be,this.postCam=new Xo(-1,1,1,-1,0,1);const s=new Xs(2,2);this.ssaoMat=new bt({glslVersion:wt,depthTest:!1,depthWrite:!1,uniforms:{tDepth:{value:null},uProj:{value:new be},uInvProj:{value:new be},uTexelSize:{value:new Ze(1/640,1/360)},uSunDirView:{value:new $0(0,1,0)},uHasSun:{value:1},uTime:{value:0}},vertexShader:Oe,fragmentShader:gn}),this.ssaoBlurMat=new bt({glslVersion:wt,depthTest:!1,depthWrite:!1,uniforms:{tInput:{value:null},uDirection:{value:new Ze(1/640,0)}},vertexShader:Oe,fragmentShader:xn}),this.volMat=new bt({glslVersion:wt,depthTest:!1,depthWrite:!1,uniforms:{tDepth:{value:null},uShadowMap:{value:null},uInvProj:{value:new be},uInvView:{value:new be},uShadowMatrix:{value:new be},uCamPos:{value:new $0},uSunDir:{value:this.sunDir},uSunColor:{value:new $0(14.5,9,3.6)},uVolColor:{value:new $0(1.12,.78,.36)},uTime:{value:0},uSteps:{value:this.preset.volSteps},uIntensity:{value:this.volumetricIntensity}},vertexShader:Oe,fragmentShader:Oa}),this.blurMat=new bt({glslVersion:wt,depthTest:!1,depthWrite:!1,uniforms:{tInput:{value:null},uDirection:{value:new Ze(1/512,0)},uThreshold:{value:0}},vertexShader:Oe,fragmentShader:Za}),this.bloomDownMat=new bt({glslVersion:wt,depthTest:!1,depthWrite:!1,uniforms:{tInput:{value:null},uTexel:{value:new Ze(1/1280,1/720)},uThreshold:{value:0}},vertexShader:Oe,fragmentShader:Ya}),this.bloomUpMat=new bt({glslVersion:wt,depthTest:!1,depthWrite:!1,uniforms:{tInput:{value:null},tBase:{value:null},uTexel:{value:new Ze(1/160,1/90)},uRadius:{value:1},uUpWeight:{value:1}},vertexShader:Oe,fragmentShader:qa}),this.compMat=new bt({glslVersion:wt,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:null},tVolumetric:{value:null},tBloom:{value:null},tSSAO:{value:null},uExposure:{value:this.currentExposure},uTime:{value:0},uBodyCamLens:{value:this.bodyCamLens},uSSAOStrength:{value:this.ssaoStrength},uContrastBoost:{value:this.contrastBoost}},vertexShader:Oe,fragmentShader:Xa}),this.postMesh=new Ot(s,this.compMat),this.postScene=new Oo,this.postScene.add(this.postMesh),this._initTargets(),e.addEventListener("webglcontextlost",r=>{r.preventDefault(),o()})}setQuality(e){e==="auto"&&(e=this.isSoftware?"compat":this.isMobile?"mobile":"high"),Vo[e]&&(this.qualityName=e,this.preset=Vo[e],this.volMat.uniforms.uSteps.value=this.preset.volSteps,this._disposeTargets(),this._initTargets(),this.lastShadowPos.set(999,999,999))}_disposeTargets(){this.shadowRT?.dispose(),this.planarReflRT?.dispose(),this.hdrRT?.dispose(),this.ssaoRT1?.dispose(),this.ssaoRT2?.dispose(),this.volRT?.dispose(),this.volBlurRT?.dispose();for(const e of this.bloomDown||[])e.dispose();for(const e of this.bloomUp||[])e.dispose();this.bloomDown=[],this.bloomUp=[]}_initTargets(){const e=this.preset,o=Math.min(window.devicePixelRatio||1,e.dpr);this.renderer.setPixelRatio(o),this.renderer.setSize(this.width,this.height,!1);const a=Math.max(1,Math.floor(this.width*o)),n=Math.max(1,Math.floor(this.height*o)),s=new jo(e.shadowSize,e.shadowSize);s.type=Qo,s.minFilter=$e,s.magFilter=$e,this.shadowRT=new ze(e.shadowSize,e.shadowSize,{minFilter:$e,magFilter:$e,format:_e,type:ss,depthTexture:s}),this.planarReflRT=new ze(e.reflW,e.reflH,{minFilter:se,magFilter:se,format:_e,type:no,depthBuffer:!0});const r=new jo(a,n);r.type=Qo,r.minFilter=$e,r.magFilter=$e,this.hdrRT=new ze(a,n,{minFilter:se,magFilter:se,format:_e,type:no,depthTexture:r});const i={minFilter:se,magFilter:se,format:_e,type:no,depthBuffer:!1},h=Math.max(64,Math.floor(a*(e.ssaoScale||.5))),x=Math.max(36,Math.floor(n*(e.ssaoScale||.5)));this.ssaoRT1=new ze(h,x,i),this.ssaoRT2=new ze(h,x,i);const u=Math.max(64,Math.floor(a*e.volScale)),v=Math.max(36,Math.floor(n*e.volScale));this.volRT=new ze(u,v,i),this.volBlurRT=new ze(u,v,i),this.bloomDown=[],this.bloomUp=[];for(let b=0;b<4;b++){const m=2<<b,l=Math.max(8,Math.floor(a/m)),d=Math.max(8,Math.floor(n/m));this.bloomDown.push(new ze(l,d,i)),b<3&&this.bloomUp.push(new ze(l,d,i))}}resize(e,o){this.width=Math.max(1,e),this.height=Math.max(1,o),this._disposeTargets(),this._initTargets()}configureWorld(e,o=0){const a=e.skyConfig||{};a.sunDir&&this.sunDir.set(a.sunDir[0],a.sunDir[1],a.sunDir[2]).normalize(),a.sunColor?(this.volMat.uniforms.uSunColor.value.set(a.sunColor[0],a.sunColor[1],a.sunColor[2]),this.hasSun=a.sunColor[0]+a.sunColor[1]+a.sunColor[2]>.05):this.hasSun=!0,a.volumetricColor&&this.volMat.uniforms.uVolColor.value.set(a.volumetricColor[0],a.volumetricColor[1],a.volumetricColor[2]),this.volumetricIntensity=a.volumetricIntensity??.45,this.shadowExtent=a.shadowExtent??(e.id==="sylva"?26:18),a.indoor&&a.shadowExtent===void 0&&(this.shadowExtent=17),this.shadowFocusDist=a.shadowFocusDist??11,this.useCanopyAdaptation=!!a.useCanopyAdaptation,this.ssaoStrength=a.ssaoStrength??(e.id==="sylva"?.55:.92),this.contrastBoost=a.contrastBoost??(e.id==="sylva"?.15:.85),this.worldExposureBase=a.exposureBase??.96,this.exposureBase=this.worldExposureBase*Math.pow(2,o),this.currentExposure=this.exposureBase,this.lastShadowPos.set(999,999,999),this.frameCount=0}_updateSunShadowMap(e,o){const a=new $0;o.getWorldDirection(a);const n=o.position.clone().addScaledVector(a,this.shadowFocusDist);n.y=Math.max(n.y,1);const s=n.distanceTo(this.lastShadowPos)>.35;if(this.isSoftware&&!s&&this.frameCount>2&&this.frameCount%4!==0)return;this.lastShadowPos.copy(n);const r=this.shadowExtent;this.sunCam.left=-r,this.sunCam.right=r,this.sunCam.top=r,this.sunCam.bottom=-r,this.sunCam.near=1,this.sunCam.far=128,this.sunCam.updateProjectionMatrix(),this.sunCam.position.copy(n).addScaledVector(this.sunDir,56),this.sunCam.lookAt(n),this.sunCam.updateMatrixWorld(!0);const i=this.preset.shadowSize,h=r*2/i,x=n.clone().applyMatrix4(this.sunCam.matrixWorldInverse);x.x=Math.round(x.x/h)*h,x.y=Math.round(x.y/h)*h;const u=x.applyMatrix4(this.sunCam.matrixWorld);this.sunCam.position.copy(u).addScaledVector(this.sunDir,56),this.sunCam.lookAt(u),this.sunCam.updateMatrixWorld(!0),this.sunShadowMatrix.multiplyMatrices(this.sunCam.projectionMatrix,this.sunCam.matrixWorldInverse),e.shared.uShadowMatrix.value.copy(this.sunShadowMatrix),e.shared.uShadowTexelSize.value.set(1/i,1/i);const v=this.renderer,b=new Set,m=[];for(const d of e.shadowCasters)b.add(d.mesh),m.push(d.mesh.material),d.mesh.material=d.depthMat;const l=[];for(const d of e.scene.children)!b.has(d)&&d.visible&&(d.visible=!1,l.push(d));e.shared.uShadowMap.value=e.dummyTex,v.setRenderTarget(this.shadowRT),v.clear(!0,!0,!1),v.render(e.scene,this.sunCam);for(let d=0;d<e.shadowCasters.length;d++)e.shadowCasters[d].mesh.material=m[d];for(const d of l)d.visible=!0;e.shared.uShadowMap.value=this.shadowRT.depthTexture}_renderPlanarReflection(e,o){if(!e.waterMesh||this.frameCount%this.preset.reflEveryN!==0&&this.frameCount>1)return;const a=e.waterY??gt;this.reflCam.fov=o.fov,this.reflCam.aspect=o.aspect,this.reflCam.near=o.near,this.reflCam.far=o.far,this.reflCam.updateProjectionMatrix();const n=new $0;o.getWorldDirection(n);const s=o.position.clone().add(n);this.reflCam.position.set(o.position.x,2*a-o.position.y,o.position.z);const r=new $0(s.x,2*a-s.y,s.z);this.reflCam.up.set(0,-1,0),this.reflCam.lookAt(r),this.reflCam.updateMatrixWorld(!0),this.reflVP.multiplyMatrices(this.reflCam.projectionMatrix,this.reflCam.matrixWorldInverse),e.shared.uReflVP&&e.shared.uReflVP.value.copy(this.reflVP),e.shared.uClipWater.value=1,e.shared.uCamPos.value.copy(this.reflCam.position),e.shared.uPlanarRefl.value=e.dummyTex,e.waterMesh.visible=!1,e.pollenPts&&(e.pollenPts.visible=!1);const i=this.renderer;i.setRenderTarget(this.planarReflRT),i.clear(!0,!0,!1),i.render(e.scene,this.reflCam),e.waterMesh.visible=!0,e.pollenPts&&(e.pollenPts.visible=!0),e.shared.uClipWater.value=0,e.shared.uPlanarRefl.value=this.planarReflRT.texture}render(e,o,a,n){this.frameCount++,e.shared.uTime.value=a,e.update?e.update(a,n):e.updateFauna&&e.updateFauna(a),this._updateSunShadowMap(e,o),this._renderPlanarReflection(e,o),o.updateMatrixWorld(!0),e.shared.uCamPos.value.copy(o.position),o.getWorldDirection(e.shared.uCamDir.value);const s=this.renderer;s.setRenderTarget(this.hdrRT),s.clear(!0,!0,!1),s.render(e.scene,o),this._normalMat3.setFromMatrix4(o.matrixWorldInverse),this._sunDirView.copy(this.sunDir).applyMatrix3(this._normalMat3).normalize(),this.ssaoMat.uniforms.tDepth.value=this.hdrRT.depthTexture,this.ssaoMat.uniforms.uProj.value.copy(o.projectionMatrix),this.ssaoMat.uniforms.uInvProj.value.copy(o.projectionMatrixInverse),this.ssaoMat.uniforms.uTexelSize.value.set(1/this.hdrRT.width,1/this.hdrRT.height),this.ssaoMat.uniforms.uSunDirView.value.copy(this._sunDirView),this.ssaoMat.uniforms.uHasSun.value=this.hasSun?1:0,this.ssaoMat.uniforms.uTime.value=a,this.postMesh.material=this.ssaoMat,s.setRenderTarget(this.ssaoRT1),s.render(this.postScene,this.postCam),this.postMesh.material=this.ssaoBlurMat,this.ssaoBlurMat.uniforms.tInput.value=this.ssaoRT1.texture,this.ssaoBlurMat.uniforms.uDirection.value.set(1/this.ssaoRT1.width,0),s.setRenderTarget(this.ssaoRT2),s.render(this.postScene,this.postCam),this.ssaoBlurMat.uniforms.tInput.value=this.ssaoRT2.texture,this.ssaoBlurMat.uniforms.uDirection.value.set(0,1/this.ssaoRT1.height),s.setRenderTarget(this.ssaoRT1),s.render(this.postScene,this.postCam),this.volMat.uniforms.tDepth.value=this.hdrRT.depthTexture,this.volMat.uniforms.uShadowMap.value=this.shadowRT.depthTexture,this.volMat.uniforms.uInvProj.value.copy(o.projectionMatrixInverse),this.volMat.uniforms.uInvView.value.copy(o.matrixWorld),this.volMat.uniforms.uShadowMatrix.value.copy(this.sunShadowMatrix),this.volMat.uniforms.uCamPos.value.copy(o.position),this.volMat.uniforms.uTime.value=a,this.volMat.uniforms.uIntensity.value=e.shared.uGIMode.value===0?this.volumetricIntensity:0,this.postMesh.material=this.volMat,s.setRenderTarget(this.volRT),s.render(this.postScene,this.postCam),this.postMesh.material=this.blurMat;const r=e.id==="sylva"?1:.25;this.blurMat.uniforms.uThreshold.value=0,this.blurMat.uniforms.tInput.value=this.volRT.texture,this.blurMat.uniforms.uDirection.value.set(r/this.volRT.width,0),s.setRenderTarget(this.volBlurRT),s.render(this.postScene,this.postCam),this.blurMat.uniforms.tInput.value=this.volBlurRT.texture,this.blurMat.uniforms.uDirection.value.set(0,r/this.volRT.height),s.setRenderTarget(this.volRT),s.render(this.postScene,this.postCam);const i=e.id==="club"?1.15:e.id==="sylva"?1.55:e.id==="piscine"?2.6:1.3;this.postMesh.material=this.bloomDownMat;let h=this.hdrRT.texture,x=this.hdrRT.width,u=this.hdrRT.height;for(let g=0;g<this.bloomDown.length;g++){const P=this.bloomDown[g];this.bloomDownMat.uniforms.tInput.value=h,this.bloomDownMat.uniforms.uTexel.value.set(1/x,1/u),this.bloomDownMat.uniforms.uThreshold.value=g===0?i:0,s.setRenderTarget(P),s.render(this.postScene,this.postCam),h=P.texture,x=P.width,u=P.height}this.postMesh.material=this.bloomUpMat;let v=this.bloomDown[this.bloomDown.length-1];for(let g=this.bloomUp.length-1;g>=0;g--){const P=this.bloomUp[g];this.bloomUpMat.uniforms.tInput.value=v.texture,this.bloomUpMat.uniforms.tBase.value=this.bloomDown[g].texture,this.bloomUpMat.uniforms.uTexel.value.set(1/v.width,1/v.height),this.bloomUpMat.uniforms.uRadius.value=1,this.bloomUpMat.uniforms.uUpWeight.value=.5,s.setRenderTarget(P),s.render(this.postScene,this.postCam),v=P}const b=this.bloomUp[0].texture,m=this.useCanopyAdaptation?yo(o.position.x,o.position.z):.45,l=Math.max(0,e.shared.uCamDir.value.dot(this.sunDir)),d=e.id==="club"?0:l*.14,S=this.exposureBase*(1.1-m*.14-d),c=1-Math.exp(-Math.min(n,.1)*1.8);this.currentExposure+=(S-this.currentExposure)*c,this.compMat.uniforms.tScene.value=this.hdrRT.texture,this.compMat.uniforms.tVolumetric.value=this.volRT.texture,this.compMat.uniforms.tBloom.value=b,this.compMat.uniforms.tSSAO.value=this.ssaoRT1.texture,this.compMat.uniforms.uExposure.value=this.currentExposure,this.compMat.uniforms.uTime.value=a,this.compMat.uniforms.uBodyCamLens.value=this.bodyCamLens,this.compMat.uniforms.uSSAOStrength.value=this.ssaoStrength,this.compMat.uniforms.uContrastBoost.value=this.contrastBoost,this.postMesh.material=this.compMat,s.setRenderTarget(null),s.clear(!0,!1,!1),s.render(this.postScene,this.postCam)}}class wn{constructor(e,o,a,n={}){this.camera=e,this.dom=o,this.colliders=a?.colliders||[],this.steppingStones=a?.steppingStones||[],this.logs=a?.logs||[],this.navigation=null,this.vistas=So,this.onFootstep=n.onFootstep||(()=>{}),this.onPointerLockChange=n.onPointerLockChange||(()=>{}),this.onToggleFlashlight=n.onToggleFlashlight||(()=>{}),this.pos=new $0,this.vel=new $0,this.yaw=0,this.pitch=0,this.targetYaw=0,this.targetPitch=0,this.eyeHeightStand=1.62,this.eyeHeightCrouch=.86,this.currentEyeH=this.eyeHeightStand,this.bodyCamStrength=1,this.isLocked=!1,this.isDragging=!1,this.isActive=!1,this.keys=new Set,this.touchFwd=0,this.touchRight=0,this.touchCrouch=!1,this._lookTouchId=null,this._lookLastX=0,this._lookLastY=0,this.stridePhase=0,this.lastStepHalf=0,this.camRoll=0,this.lastYaw=0,this._bindEvents(),this.goToVista(this.vistas[0].id)}setWorld(e,o){this.vistas=o||e.vistas||So,this.navigation=e.navigation||null,this.colliders=e.layout?.colliders||[],this.steppingStones=e.layout?.steppingStones||[],this.logs=e.layout?.logs||[],this.resetTouchState(),this.goToVista(this.vistas[0].id)}setTouchMove(e,o){this.touchFwd=it(e,-1,1),this.touchRight=it(o,-1,1)}setTouchCrouch(e){this.touchCrouch=!!e}resetTouchState(){this.touchFwd=0,this.touchRight=0,this._lookTouchId=null,this.isDragging=!1}_bindEvents(){window.addEventListener("keydown",o=>{const a=o.code;["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","KeyC","Space"].includes(a)&&this.keys.add(a),a==="KeyF"&&this.isActive&&this.onToggleFlashlight()}),window.addEventListener("keyup",o=>{this.keys.delete(o.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.resetTouchState()}),document.addEventListener("pointerlockchange",()=>{this.isLocked=document.pointerLockElement===this.dom,this.onPointerLockChange(this.isLocked)}),this.dom.addEventListener("mousedown",o=>{if(!(!this.isActive||o.button!==0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches)&&(this.isDragging=!0,!this.isLocked&&this.dom.requestPointerLock))try{const n=this.dom.requestPointerLock();n&&typeof n.catch=="function"&&n.catch(()=>{})}catch{}}),window.addEventListener("mouseup",()=>{this.isDragging=!1}),window.addEventListener("mousemove",o=>{if(!this.isActive||!this.isLocked&&!this.isDragging)return;const a=this.isLocked?.0021:.0034;this.targetYaw-=o.movementX*a,this.targetPitch=it(this.targetPitch-o.movementY*a,-1.32,1.36)}),this.dom.addEventListener("touchstart",o=>{if(this.isActive&&(o.preventDefault(),this._lookTouchId===null))for(const a of o.changedTouches){this._lookTouchId=a.identifier,this._lookLastX=a.clientX,this._lookLastY=a.clientY;break}},{passive:!1}),this.dom.addEventListener("touchmove",o=>{if(!(!this.isActive||this._lookTouchId===null)){o.preventDefault();for(const a of o.changedTouches)if(a.identifier===this._lookTouchId){const n=a.clientX-this._lookLastX,s=a.clientY-this._lookLastY;this._lookLastX=a.clientX,this._lookLastY=a.clientY,this.targetYaw-=n*.0052,this.targetPitch=it(this.targetPitch-s*.0046,-1.25,1.32);break}}},{passive:!1});const e=o=>{for(const a of o.changedTouches)if(a.identifier===this._lookTouchId){this._lookTouchId=null;break}};this.dom.addEventListener("touchend",e,{passive:!0}),this.dom.addEventListener("touchcancel",e,{passive:!0})}requestLock(){if(this.isActive=!0,!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches)&&this.dom.requestPointerLock)try{const o=this.dom.requestPointerLock();o&&typeof o.catch=="function"&&o.catch(()=>{})}catch{}}getGroundInfo(e,o,a=this.pos.y){if(this.navigation)return this.navigation.getGroundInfo(e,o,a);let n=dt(e,o),s="duff";for(const r of this.steppingStones){const i=(e-r.x)/(r.rx*1.15),h=(o-r.z)/(r.rz*1.15);if(i*i+h*h<1){const x=r.y+r.ry*.56;x>n&&(n=x,s="stone")}}for(const r of this.logs){const i=r.end[0]-r.start[0],h=r.end[2]-r.start[2],x=i*i+h*h,u=it(((e-r.start[0])*i+(o-r.start[2])*h)/x,0,1),v=r.start[0]+i*u,b=r.start[2]+h*u,m=t0(r.radiusStart,r.radiusEnd,u);if(Math.hypot(e-v,o-b)<m*1.1){const l=t0(r.start[1],r.end[1],u)+Math.sin(u*Math.PI)*.14+m*.92;l>n&&(n=l,s="wood")}}if(s==="duff")if(n<gt+.04)n=Math.max(n,gt-.58),s="water";else{const r=Yo(e,o,n);r.rock>.48?s="stone":r.moss>.45?s="moss":s="duff"}return{y:n,surface:s}}goToVista(e){const o=this.vistas.find(u=>u.id===e)||this.vistas[0],a=o.startY??0,n=this.getGroundInfo(o.pos[0],o.pos[1],a),s=o.startY!==void 0?o.startY:n.y;this.pos.set(o.pos[0],s,o.pos[1]),this.vel.set(0,0,0),this.vistaEyeH=o.eyeH!==void 0?o.eyeH:this.eyeHeightStand,this.currentEyeH=this.vistaEyeH;const r=s+this.currentEyeH,i=o.lookAt[0]-o.pos[0],h=o.lookAt[1]-r,x=o.lookAt[2]-o.pos[1];this.targetYaw=Math.atan2(-i,-x),this.targetPitch=it(Math.atan2(h,Math.hypot(i,x)),-1.1,1.1),this.yaw=this.targetYaw,this.pitch=this.targetPitch,this.lastYaw=this.yaw,this._applyCameraTransform(0,0)}update(e,o){const a=Math.min(e,.05),n=1-Math.exp(-a*(this.bodyCamStrength>.1?18:40));this.yaw+=(this.targetYaw-this.yaw)*n,this.pitch+=(this.targetPitch-this.pitch)*n;let s=0,r=0;this.isActive&&((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(s+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(s-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(r+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(r-=1),s=it(s+this.touchFwd,-1,1),r=it(r+this.touchRight,-1,1));const i=this.isActive&&(this.keys.has("KeyC")||this.touchCrouch),h=Math.min(1,Math.hypot(s,r)),x=this.isActive&&(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")),u=Math.hypot(this.touchFwd,this.touchRight)>.88,v=(x||u)&&!i,b=i?1.55:v?4.15:2.65,m=Math.sin(this.yaw),l=Math.cos(this.yaw);let d=-m*s+l*r,S=-l*s-m*r;const c=Math.hypot(d,S);if(c>.001){const T=h/c;d*=T,S*=T}const g=c>.001?11:9,P=1-Math.exp(-a*g);this.vel.x=t0(this.vel.x,d*b,P),this.vel.z=t0(this.vel.z,S*b,P);let w=this.pos.x+this.vel.x*a,k=this.pos.z+this.vel.z*a;const V=.42;if(this.navigation){const T=this.navigation.collide(w,k,this.pos.y,V);w=T.x,k=T.z}else{const T=Math.hypot(w,k);T>No&&(w*=No/T,k*=No/T);for(let A=0;A<2;A++)for(const U of this.colliders){const H=w-U.x,_=k-U.z,R=U.r+V,B=H*H+_*_;if(B<R*R&&B>1e-6){const z=Math.sqrt(B),E=R-z;w+=H/z*E,k+=_/z*E}}}const I=this.getGroundInfo(w,k,this.pos.y);this.pos.x=w,this.pos.z=k,this.pos.y=t0(this.pos.y,I.y,1-Math.exp(-a*14));const F=Math.hypot(this.vel.x,this.vel.z);F>.25&&(this.vistaEyeH=this.eyeHeightStand);const C=i?this.eyeHeightCrouch:this.vistaEyeH??this.eyeHeightStand;this.currentEyeH=t0(this.currentEyeH,C,1-Math.exp(-a*10));const M=it(F/2.6,0,1.35);if(F>.25){const T=v?9.6:i?5.6:7.4;this.stridePhase+=a*T;const A=Math.floor(this.stridePhase/Math.PI);A!==this.lastStepHalf&&(this.lastStepHalf=A,this.onFootstep(I.surface,it(F/4,.35,1)))}const p=it((this.yaw-this.lastYaw)/Math.max(a,.005),-4,4);this.lastYaw=this.yaw;const f=Math.sin(this.stridePhase)*.011*M,y=-p*.0085-r*.012;this.camRoll=t0(this.camRoll,(f+y)*this.bodyCamStrength,1-Math.exp(-a*9)),this._applyCameraTransform(o,M)}_applyCameraTransform(e,o){const a=this.bodyCamStrength,n=Math.sin(e*1.45)*.012*a,s=Math.cos(e*1.15)*.003*a,r=(Math.abs(Math.sin(this.stridePhase))*-.052+Math.sin(this.stridePhase*2)*.012)*o*a,i=Math.cos(this.stridePhase)*.024*o*a,h=Math.sin(this.stridePhase*2)*.008*o*a,x=Math.cos(this.yaw),u=-Math.sin(this.yaw);this.camera.position.set(this.pos.x+x*i,this.pos.y+this.currentEyeH+n+r,this.pos.z+u*i);const v=new js(this.pitch+s+h,this.yaw,this.camRoll,"YXZ");this.camera.quaternion.setFromEuler(v)}}class yn{constructor(){this.ctx=null,this.master=null,this.volume=.65,this.started=!1,this.worldId="sylva",this.nextEventTime=0}setEnvironment(e){this.worldId=e||"sylva",this.started&&this.ctx&&(this.nextEventTime=this.ctx.currentTime+2.2)}start(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const o=this.ctx.sampleRate,a=o*3;this.noiseBuf=this.ctx.createBuffer(1,a,o);const n=this.noiseBuf.getChannelData(0);let s=0,r=0,i=0,h=0,x=0,u=0,v=0;for(let d=0;d<a;d++){const S=Math.random()*2-1;s=.99886*s+S*.0555179,r=.99332*r+S*.0750759,i=.969*i+S*.153852,h=.8665*h+S*.3104856,x=.55*x+S*.5329522,u=-.7616*u-S*.016898,n[d]=(s+r+i+h+x+u+v+S*.5362)*.06,v=S*.115926}const b=this.ctx.createBufferSource();b.buffer=this.noiseBuf,b.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=340,this.windFilter.Q.value=.75,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.22,b.connect(this.windFilter).connect(this.windGain).connect(this.master),b.start();const m=this.ctx.createBufferSource();m.buffer=this.noiseBuf,m.loop=!0,this.creekFilter=this.ctx.createBiquadFilter(),this.creekFilter.type="bandpass",this.creekFilter.frequency.value=950,this.creekFilter.Q.value=.65,this.creekPanner=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,this.creekGain=this.ctx.createGain(),this.creekGain.gain.value=.06,this.creekPanner?m.connect(this.creekFilter).connect(this.creekPanner).connect(this.creekGain).connect(this.master):m.connect(this.creekFilter).connect(this.creekGain).connect(this.master),m.start();const l=this.ctx.createBufferSource();l.buffer=this.noiseBuf,l.loop=!0,this.cascFilt=this.ctx.createBiquadFilter(),this.cascFilt.type="lowpass",this.cascFilt.frequency.value=620,this.cascPanner=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,this.cascGain=this.ctx.createGain(),this.cascGain.gain.value=.02,this.cascPanner?l.connect(this.cascFilt).connect(this.cascPanner).connect(this.cascGain).connect(this.master):l.connect(this.cascFilt).connect(this.cascGain).connect(this.master),l.start(),this.humOsc=this.ctx.createOscillator(),this.humOsc.type="sine",this.humOsc.frequency.value=60,this.humGain=this.ctx.createGain(),this.humGain.gain.value=0,this.humOsc.connect(this.humGain).connect(this.master),this.humOsc.start(),this.nextEventTime=this.ctx.currentTime+2.5,this.started=!0}setVolume(e){this.volume=it(e,0,1),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.05)}update(e,o,a){if(!this.started||!this.ctx||this.ctx.state!=="running")return;const n=this.ctx.currentTime,s=Math.cos(o),r=-Math.sin(o);if(this.worldId==="sylva"){const i=.5+.5*Math.sin(a*.27)*Math.cos(a*.13);this.windFilter.frequency.setTargetAtTime(240+i*290,n,.25),this.windFilter.Q.setTargetAtTime(.75,n,.25),this.windGain.gain.setTargetAtTime(.16+i*.16,n,.25),this.humGain.gain.setTargetAtTime(0,n,.2);const x=we(e.z)-e.x,u=Math.abs(x),v=it(x*s/(u+2),-.88,.88),b=it(.42/(1+u*.16),.03,.36);this.creekPanner&&this.creekPanner.pan.setTargetAtTime(v,n,.12),this.creekGain.gain.setTargetAtTime(b,n,.12),this.creekFilter.frequency.setTargetAtTime(750+Math.sin(a*2.1)*140+b*700,n,.15);const m=-13.1-e.x,l=-17.5-e.z,d=Math.hypot(m,l);this.cascPanner&&this.cascPanner.pan.setTargetAtTime(it((m*s+l*r)/(d+1.5),-.9,.9),n,.12),this.cascGain.gain.setTargetAtTime(it(.65/(1+d*.12),.015,.45),n,.12),n>=this.nextEventTime&&(this._playWoodlandBird(),this.nextEventTime=n+3.4+Math.random()*5.8)}else if(this.worldId==="mall")this.windFilter.frequency.setTargetAtTime(165+Math.sin(a*.18)*35,n,.3),this.windFilter.Q.setTargetAtTime(1.8,n,.3),this.windGain.gain.setTargetAtTime(.14,n,.25),this.creekGain.gain.setTargetAtTime(0,n,.2),this.cascGain.gain.setTargetAtTime(.035,n,.2),this.humOsc.frequency.setTargetAtTime(60,n,.1),this.humGain.gain.setTargetAtTime(.014,n,.2),n>=this.nextEventTime&&(this._playEchoDrip(e,s,r),this.nextEventTime=n+1.8+Math.random()*3.8);else if(this.worldId==="club")this.windFilter.frequency.setTargetAtTime(115,n,.3),this.windFilter.Q.setTargetAtTime(1.2,n,.3),this.windGain.gain.setTargetAtTime(.1,n,.25),this.creekGain.gain.setTargetAtTime(0,n,.2),this.cascGain.gain.setTargetAtTime(.025,n,.2),this.humOsc.frequency.setTargetAtTime(52,n,.1),this.humGain.gain.setTargetAtTime(.02,n,.2);else if(this.worldId==="piscine"){const i=.5+.5*Math.sin(a*.22)*Math.cos(a*.11);this.windFilter.frequency.setTargetAtTime(195+i*140,n,.3),this.windFilter.Q.setTargetAtTime(1.5,n,.3),this.windGain.gain.setTargetAtTime(.13+i*.08,n,.25),this.creekGain.gain.setTargetAtTime(0,n,.2),this.cascGain.gain.setTargetAtTime(.025,n,.2),this.humGain.gain.setTargetAtTime(0,n,.2),n>=this.nextEventTime&&(Math.random()<.72?this._playEchoDrip(e,s,r):this._playWoodlandBird(),this.nextEventTime=n+1.9+Math.random()*3.6)}else if(this.worldId==="london"){const i=.5+.5*Math.sin(a*.21)*Math.cos(a*.09);this.windFilter.frequency.setTargetAtTime(210+i*220,n,.3),this.windFilter.Q.setTargetAtTime(1.6,n,.3),this.windGain.gain.setTargetAtTime(.14+i*.14,n,.25),this.humGain.gain.setTargetAtTime(0,n,.2);const h=8.4-e.x,x=-6-e.z,u=Math.hypot(h,x);this.creekPanner&&this.creekPanner.pan.setTargetAtTime(it((h*s+x*r)/(u+1.2),-.9,.9),n,.12),this.creekFilter.frequency.setTargetAtTime(2100+Math.sin(a*7.5)*420,n,.12),this.creekGain.gain.setTargetAtTime(it(.28/(1+u*.35),.005,.18),n,.15),this.cascGain.gain.setTargetAtTime(.02,n,.2),n>=this.nextEventTime&&(this._playDistantLondonBell(),this.nextEventTime=n+9.5+Math.random()*11)}}_playWoodlandBird(){if(!this.ctx||!this.master)return;const e=this.ctx.currentTime,o=(Math.random()-.5)*1.6,a=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,n=this.ctx.createGain(),s=this.ctx.createOscillator();s.type="sine";const r=2300+Math.random()*1700,i=2+Math.floor(Math.random()*3);n.gain.setValueAtTime(1e-4,e);let h=e;for(let x=0;x<i;x++){const u=.08+Math.random()*.09,v=r*(.88+Math.random()*.34),b=v*(.85+Math.random()*.32);s.frequency.setValueAtTime(v,h),s.frequency.exponentialRampToValueAtTime(b,h+u),n.gain.linearRampToValueAtTime(.028+Math.random()*.022,h+u*.25),n.gain.exponentialRampToValueAtTime(1e-4,h+u),h+=u+.05+Math.random()*.06}a?(a.pan.value=it(o,-.9,.9),s.connect(n).connect(a).connect(this.master)):s.connect(n).connect(this.master),s.start(e),s.stop(h+.05)}_playEchoDrip(e,o,a){if(!this.ctx||!this.master)return;const n=this.ctx.currentTime,s=Math.hypot(e.x,e.z),r=it((-e.x*o-e.z*a)/(s+2),-.85,.85),i=it(.11/(1+s*.08),.015,.08);[0,.24,.52].forEach((h,x)=>{const u=this.ctx.createOscillator(),v=this.ctx.createGain(),b=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,m=1150+Math.random()*480;u.type="sine",u.frequency.setValueAtTime(m,n+h),u.frequency.exponentialRampToValueAtTime(m*1.65,n+h+.055),v.gain.setValueAtTime(1e-4,n+h),v.gain.linearRampToValueAtTime(i*Math.pow(.45,x),n+h+.008),v.gain.exponentialRampToValueAtTime(1e-4,n+h+.075),b?(b.pan.value=r*(x===0?1:-.4),u.connect(v).connect(b).connect(this.master)):u.connect(v).connect(this.master),u.start(n+h),u.stop(n+h+.09)})}_playDistantLondonBell(){if(!this.ctx||!this.master)return;const e=this.ctx.currentTime,o=[[196,.026,4.2],[392,.012,2.8],[466.16,.009,2.2]];for(const[a,n,s]of o){const r=this.ctx.createOscillator(),i=this.ctx.createGain();r.type="sine",r.frequency.value=a,i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(n,e+.04),i.gain.exponentialRampToValueAtTime(1e-4,e+s),r.connect(i).connect(this.master),r.start(e),r.stop(e+s+.05)}}playFootstep(e,o=.7){if(!this.started||!this.ctx||this.ctx.state!=="running"||!this.noiseBuf)return;const a=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noiseBuf;const s=this.ctx.createBiquadFilter(),r=this.ctx.createGain();let i=.14,h=.22*o;e==="water"?(s.type="bandpass",s.frequency.setValueAtTime(1400+Math.random()*450,a),s.frequency.exponentialRampToValueAtTime(520,a+.22),s.Q.value=1.2,i=.24,h=.3*o):e==="tile"||e==="marble"||e==="stone"||e==="cobble"?(s.type="highpass",s.frequency.value=(e==="marble"?1250:950)+Math.random()*350,i=.07,h=.19*o):e==="metal"?(s.type="bandpass",s.frequency.value=720+Math.random()*220,s.Q.value=3.2,i=.11,h=.24*o):e==="gravel"?(s.type="bandpass",s.frequency.value=1650+Math.random()*550,s.Q.value=.85,i=.17,h=.25*o):e==="carpet"||e==="moss"?(s.type="lowpass",s.frequency.value=340+Math.random()*110,i=.13,h=.13*o):e==="wood"?(s.type="bandpass",s.frequency.value=260+Math.random()*80,s.Q.value=2.6,i=.13,h=.26*o):(s.type="bandpass",s.frequency.value=1200+Math.random()*500,s.Q.value=.9,i=.16,h=.22*o),r.gain.setValueAtTime(.001,a),r.gain.linearRampToValueAtTime(h,a+.012),r.gain.exponentialRampToValueAtTime(5e-4,a+i),n.connect(s).connect(r).connect(this.master),n.start(a,Math.random()*2.2,i+.04)}}const H0=t=>document.getElementById(t);function Sn(t,e,o,a){let n=null,s=0,r=0;const i=42;function h(v,b){const m=v-s,l=b-r,d=Math.hypot(m,l),S=Math.min(d,i),c=d>.001?m/d*(S/i):0,g=d>.001?l/d*(S/i):0;o.style.transform=`translate3d(${(c*i).toFixed(1)}px, ${(g*i).toFixed(1)}px, 0)`,Math.hypot(c,g)<.09?a(0,0):a(-g,c)}function x(){n=null,e.classList.remove("is-active"),o.style.transform="translate3d(0, 0, 0)",a(0,0)}t.addEventListener("touchstart",v=>{if(v.preventDefault(),v.stopPropagation(),n!==null)return;const b=v.changedTouches[0];if(!b)return;n=b.identifier;const m=e.getBoundingClientRect();s=m.left+m.width*.5,r=m.top+m.height*.5,e.classList.add("is-active"),h(b.clientX,b.clientY)},{passive:!1}),t.addEventListener("touchmove",v=>{if(n!==null){v.preventDefault(),v.stopPropagation();for(const b of v.changedTouches)if(b.identifier===n){h(b.clientX,b.clientY);break}}},{passive:!1});const u=v=>{if(n!==null){for(const b of v.changedTouches)if(b.identifier===n){x();break}}};return t.addEventListener("touchend",u,{passive:!0}),t.addEventListener("touchcancel",u,{passive:!0}),{reset:x}}async function Pn(){const t=H0("world"),e=H0("loader-overlay"),o=H0("loader-title"),a=H0("loader-fill"),n=H0("loader-status"),s=H0("menu-overlay"),r=H0("settings-drawer"),i=H0("live-hud"),h=H0("live-hint-desktop"),x=H0("live-hint-touch"),u=H0("world-picker"),v=H0("vista-select"),b=H0("place-name"),m=H0("place-sub"),l=H0("fallback-overlay"),d=H0("fallback-title"),S=H0("fallback-msg"),c=new URLSearchParams(window.location.search),g=Is()||c.get("touch")==="1";g&&document.body.classList.add("is-touch"),H0("btn-reload").addEventListener("click",()=>window.location.reload());const P=(Q,L)=>{n.textContent=Q,a.style.width=`${Math.round(Math.min(1,Math.max(.05,L))*100)}%`};let w;try{w=new bn(t,()=>{d.textContent="Graphics Interrupted",S.textContent="The WebGL2 graphics context was lost. Reload to re-enter.",l.classList.remove("is-hidden")})}catch(Q){d.textContent="WebGL2 Required",S.textContent=`This real-time HDR Global Illumination experience requires a WebGL2 browser (${Q?.message||Q}).`,l.classList.remove("is-hidden"),e.classList.add("is-hidden");return}let k=60,V=0,I=0;const F=new ds(k,window.innerWidth/window.innerHeight,.12,180);function C(){const Q=window.innerWidth,L=Math.max(1,window.innerHeight),Z=Q/L;F.aspect=Z;const J=Z<1?Math.min(15,(1-Z)*26):0;F.fov=Math.min(92,k+J),F.updateProjectionMatrix()}C();const M=new yn;let p=null,f=os(c.get("world")||"piscine"),y=!1,T=!1,A=!1,U=!1,H=null,_="";const R=H0("btn-touch-lantern"),B=H0("btn-touch-crouch");function z(Q){T=!!Q,p&&(p.shared.uFlashlight.value=T?1:0),R.classList.toggle("is-active",T),R.setAttribute("aria-pressed",String(T))}const E=new wn(F,t,null,{onFootstep:(Q,L)=>M.playFootstep(Q,L),onToggleFlashlight:()=>z(!T),onPointerLockChange:Q=>{!Q&&U&&!g&&D()}}),N=Sn(H0("touch-joy-zone"),H0("touch-joy-base"),H0("touch-joy-knob"),(Q,L)=>E.setTouchMove(Q,L));function X(Q){A=!!Q,E.setTouchCrouch(A),B.classList.toggle("is-active",A),B.setAttribute("aria-pressed",String(A))}B.addEventListener("click",Q=>{Q.stopPropagation(),X(!A)}),R.addEventListener("click",Q=>{Q.stopPropagation(),z(!T)});function O(){const Q=f.vistas;let L=Q[0],Z=1/0;for(const J of Q){const u0=J.startY!==void 0?(E.pos.y-J.startY)*2.5:0,s0=Math.hypot(E.pos.x-J.pos[0],E.pos.z-J.pos[1],u0);s0<Z&&(Z=s0,L=J)}L.id!==_&&(_=L.id,b.textContent=L.name,m.textContent=L.subtitle)}function W(Q){document.documentElement.style.setProperty("--amber",Q.accent),H0("menu-kicker-text").textContent=Q.kicker,H0("menu-title").textContent=Q.title,H0("menu-subtitle").textContent=Q.subtitle,H0("tech-note").textContent=Q.techNote,o.textContent=Q.title,document.title=`${Q.title} — Real-Time C++ Global Illumination`,v.innerHTML="";for(const L of Q.vistas){const Z=document.createElement("option");Z.value=L.id,Z.textContent=L.name,v.appendChild(Z)}for(const L of u.querySelectorAll(".world-card")){const Z=L.dataset.world===Q.id;L.classList.toggle("is-active",Z),L.setAttribute("aria-selected",String(Z))}}for(const Q of Po){const L=document.createElement("button");L.type="button",L.className="world-card",L.dataset.world=Q.id,L.setAttribute("role","tab"),L.style.setProperty("--card-accent",Q.accent),L.style.setProperty("--card-glow",Q.accentGlow),L.innerHTML=`
      <span class="world-card-top">
        <span class="world-card-dot"></span>
        <span class="world-card-name">${Q.shortName}</span>
      </span>
      <span class="world-card-tag">${Q.tag}</span>
    `,L.addEventListener("click",()=>{Q.id===f.id||y||a0(Q.id,!0)}),u.appendChild(L)}function D(){if(U=!1,E.isActive=!1,N.reset(),E.resetTouchState(),document.pointerLockElement===t&&document.exitPointerLock)try{document.exitPointerLock()}catch{}s.classList.remove("is-hidden"),i.classList.add("is-hidden"),H0("btn-explore").textContent="Resume Walk"}function Y(Q=!0){U=!0,E.isActive=!0,s.classList.add("is-hidden"),r.classList.add("is-hidden"),i.classList.remove("is-hidden"),h.classList.remove("is-faded"),x.classList.remove("is-faded"),clearTimeout(H),H=setTimeout(()=>{h.classList.add("is-faded"),x.classList.add("is-faded")},6500),M.start(),Q&&!g&&E.requestLock()}let K=c.get("capture")==="1",n0=0;async function a0(Q,L=!1,Z=null){const J=os(Q);y=!0,W(J),e.classList.remove("is-hidden"),P(`Entering ${J.title}`,.08);const u0=p;if(p=null,u0?.dispose)try{u0.dispose()}catch{}try{const s0=await J.load(w.renderer,P);f=J,p=s0,p.shared.uGIMode.value=I,p.shared.uFlashlight.value=T?1:0,w.configureWorld(p,V),E.setWorld(p,J.vistas),M.setEnvironment(J.id);const x0=Z&&J.vistas.some(m0=>m0.id===Z)?Z:J.vistas[0].id;if(v.value=x0,_="",E.goToVista(x0),O(),L&&window.history?.replaceState){const m0=new URL(window.location.href);m0.searchParams.set("world",J.id),m0.searchParams.delete("vista"),window.history.replaceState({},"",m0.toString())}P("Ready",1),E.update(.016,n0),w.render(p,F,n0,.016),H0("btn-explore").textContent="Explore",e.classList.add("is-hidden")}catch(s0){console.error(s0),d.textContent="Asset Load Failed",S.textContent=String(s0?.message||s0),l.classList.remove("is-hidden"),e.classList.add("is-hidden")}finally{y=!1}}v.addEventListener("change",()=>{E.goToVista(v.value),O(),K&&p&&w.render(p,F,n0,.016)}),H0("btn-explore").addEventListener("click",()=>Y(!0)),H0("btn-settings").addEventListener("click",()=>r.classList.toggle("is-hidden")),H0("btn-close-settings").addEventListener("click",()=>r.classList.add("is-hidden")),H0("btn-hud-menu").addEventListener("click",Q=>{Q.stopPropagation(),D()}),H0("btn-next-vista").addEventListener("click",Q=>{Q.stopPropagation();const L=f.vistas,Z=Math.max(0,L.findIndex(u0=>u0.id===(_||v.value))),J=L[(Z+1)%L.length];v.value=J.id,E.goToVista(J.id),O()}),window.addEventListener("keydown",Q=>{if(Q.code==="Escape"&&U&&!E.isLocked&&D(),U&&Q.code.startsWith("Digit")){const L=parseInt(Q.code.slice(5),10)-1,Z=f.vistas;L>=0&&L<Z.length&&(v.value=Z[L].id,E.goToVista(Z[L].id),O())}}),H0("gi-mode").addEventListener("change",Q=>{I=parseInt(Q.target.value,10),p&&(p.shared.uGIMode.value=I)}),H0("quality-select").addEventListener("change",Q=>{w.setQuality(Q.target.value),H0("quality-readout").textContent=w.qualityName}),H0("quality-readout").textContent=w.qualityName,H0("slider-exposure").addEventListener("input",Q=>{V=parseFloat(Q.target.value);const L=w.worldExposureBase||.96;w.exposureBase=L*Math.pow(2,V),H0("val-exposure").textContent=`${V>=0?"+":""}${V.toFixed(2)} EV`}),H0("slider-fov").addEventListener("input",Q=>{k=parseInt(Q.target.value,10),C(),H0("val-fov").textContent=`${k}°`}),H0("slider-bodycam").addEventListener("input",Q=>{const L=parseInt(Q.target.value,10);E.bodyCamStrength=L/100,w.bodyCamLens=L/100*.65,H0("val-bodycam").textContent=`${L}%`}),H0("slider-audio").addEventListener("input",Q=>{const L=parseInt(Q.target.value,10);M.setVolume(L/100),H0("val-audio").textContent=`${L}%`}),window.addEventListener("resize",()=>{C(),w.resize(window.innerWidth,window.innerHeight)});const r0=c.get("gimode");r0!==null&&["0","1","2"].includes(r0)&&(I=parseInt(r0,10),H0("gi-mode").value=r0);const o0=c.get("quality");o0&&(w.setQuality(o0),H0("quality-select").value=o0,H0("quality-readout").textContent=w.qualityName),window.__sylva={loadWorld:async(Q,L=null)=>{await a0(Q,!1,L)},goToVista:Q=>{v.value=Q,E.goToVista(Q),O()},setGIMode:Q=>{I=Q,p&&(p.shared.uGIMode.value=Q),H0("gi-mode").value=String(Q)},hideUI:()=>{s.classList.add("is-hidden"),r.classList.add("is-hidden"),i.classList.add("is-hidden")},startExplore:()=>Y(!1),showMenu:()=>D(),setPaused:Q=>{K=!!Q},renderNow:(Q=null)=>{p&&(Q!==null?n0=Q:n0+=.033,E.update(.016,n0),w.lastShadowPos.set(999,999,999),w.frameCount=0,w.render(p,F,n0,.016))},setCrouch:Q=>X(Q),stepPhysics:(Q=10,L=.016)=>{for(let Z=0;Z<Q;Z++)n0+=L,E.update(L,n0);O()},getShaderStats:()=>{const Q=w.renderer.getContext(),L=new Set([Q.SAMPLER_2D,Q.SAMPLER_3D,Q.SAMPLER_CUBE,Q.SAMPLER_2D_SHADOW,Q.SAMPLER_2D_ARRAY,Q.SAMPLER_2D_ARRAY_SHADOW,Q.SAMPLER_CUBE_SHADOW,Q.INT_SAMPLER_2D,Q.INT_SAMPLER_3D,Q.UNSIGNED_INT_SAMPLER_2D,Q.UNSIGNED_INT_SAMPLER_3D]);return(w.renderer.info.programs||[]).map((J,u0)=>{const s0=J.program,x0=s0?Q.getProgramParameter(s0,Q.LINK_STATUS):!1,m0=s0&&x0?Q.getProgramParameter(s0,Q.ACTIVE_UNIFORMS):0,B0=[];for(let N0=0;N0<m0;N0++){const G=Q.getActiveUniform(s0,N0);G&&L.has(G.type)&&B0.push(G.name)}return{idx:u0,name:J.name||`program_${u0}`,linked:x0,samplerCount:B0.length,samplers:B0}})},getInfo:()=>{const Q=w.renderer.getContext();return{worldId:f.id,loaded:!!p&&!y,worlds:Po.map(L=>L.id),quality:w.qualityName,isSoftware:w.isSoftware,isMobile:w.isMobile,isTouch:g,maxFragSamplers:Q.getParameter(Q.MAX_TEXTURE_IMAGE_UNITS),fov:F.fov,vistas:f.vistas.map(L=>L.id),camPos:F.position.toArray(),playerPos:E.pos.toArray(),yaw:E.yaw,pitch:E.pitch,eyeHeight:E.currentEyeH,flashlightOn:T,crouchToggled:A,lastZoneId:_,exploring:U}}},await a0(f.id,!1,c.get("vista")),c.get("autostart")==="1"?(Y(!1),c.get("clean")==="1"&&i.classList.add("is-hidden")):s.classList.remove("is-hidden");const l0=performance.now();let p0=l0;function w0(Q){if(requestAnimationFrame(w0),K||!p||y)return;const L=Math.min((Q-p0)/1e3,.1);p0=Q;const Z=(Q-l0)/1e3;E.update(L,Z),M.update(E.pos,E.yaw,Z),O(),w.render(p,F,Z,L)}requestAnimationFrame(w0)}Pn();
