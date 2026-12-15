import{D as he,R as Ot,H as ee,L as It,C as Wt,U as Ge,V as dt,a as mo,b as oe,M as Ht,S as Ae,c as St,d as Ft,G as Pt,e as zt,B as Ue,f as He,O as po,g as vo,I as Lt,h as xo,i as qt,F as Xt,T as Ye,j as Tt,A as De,P as Oe,k as qe,N as Ze,l as fe,m as Ne,n as go,W as bo,o as wo,p as Mo,q as Ie,r as yo,s as Xe,t as So,u as Fe,v as We,w as jt,x as Vt,E as Po}from"./three-DrDwRAln.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function s(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(n){if(n.ep)return;n.ep=!0;const a=s(n);fetch(n.href,a)}})();const Te=96,re=Te*.5,we=37.5,gt=-.35,je=-.71,$e=.42,Qe=-.56,Me=Math.hypot(je,$e,Qe),Gt=[je/Me,$e/Me,Qe/Me];function vt(e,t,s){return e<t?t:e>s?s:e}function B(e,t,s){return e+(t-e)*s}function bt(e,t,s){const r=vt((s-e)/(t-e),0,1);return r*r*(3-2*r)}function me(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function ie(e,t){let s=Math.imul(e,374761393)+Math.imul(t,668265263);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function Ke(e,t){const s=Math.floor(e),r=Math.floor(t),n=e-s,a=t-r,o=n*n*(3-2*n),l=a*a*(3-2*a),c=ie(s,r),u=ie(s+1,r),d=ie(s,r+1),m=ie(s+1,r+1);return B(B(c,u,o),B(d,m,o),l)}function pe(e,t,s=4){let r=0,n=.5,a=1,o=0;for(let l=0;l<s;l++)r+=n*Ke(e*a+l*19.3,t*a-l*11.7),o+=n,n*=.5,a*=2.03;return r/o}function Et(e){return-4.5+.42*e+4.2*Math.sin(e*.085+.55)+1.5*Math.cos(e*.17-.8)}function Zt(e){const t=3.8*Math.exp(-Math.pow((e+10.5)/6.2,2)),s=-.35*Math.exp(-Math.pow((e-4.5)/4,2));return 2.15+t+s+.35*Math.sin(e*.23)}function Je(e,t){const s=(e+10.2)/6.8,r=(t+10.5)/6.4,n=s*s+r*r;return Math.exp(-n*1.35)}const ye=[[5.5,19],[5.2,13],[3.8,7],[-1.5,4.5],[-9.5,6.2],[-15.5,6],[-17,-1.5],[-12,-4.5],[-4.5,-4.2],[1.5,-10.5],[7,-17],[14.5,-12],[16.5,-2.5],[14,7.5],[9.5,14.5],[5.5,19]];function Co(e,t,s,r,n,a){const o=n-s,l=a-r,c=o*o+l*l,u=c>1e-6?vt(((e-s)*o+(t-r)*l)/c,0,1):0,d=s+o*u,m=r+l*u;return Math.hypot(e-d,t-m)}function Yt(e,t){let s=999;for(let r=0;r<ye.length-1;r++){const n=ye[r],a=ye[r+1],o=Co(e,t,n[0],n[1],a[0],a[1]);o<s&&(s=o)}return s}const ke=[{x:1,z:9,r:7.5},{x:-3,z:2,r:6.8},{x:-10.5,z:-10.5,r:9.5},{x:14.5,z:-3.5,r:10.5},{x:-11.5,z:5.5,r:4.5},{x:5,z:-15.5,r:6.5}];function ve(e,t){let s=0;for(const r of ke){const n=Math.hypot(e-r.x,t-r.z);s=Math.max(s,1-bt(r.r*.35,r.r*1.15,n))}return s}function to(e,t){const s=bt(-16.2,-21.5,t),r=Math.exp(-Math.pow((e+13.5)/11.5,2));return s*r*2.55}function xt(e,t){const s=(pe(e*.032+3.1,t*.032-2.4,4)-.5)*3.4,r=(pe(e*.095-7.3,t*.095+5.2,3)-.5)*.85,n=(Ke(e*.35+1.1,t*.35-4.7)-.5)*.16;let a=.72+s+r+n;a+=bt(6,26,e)*1.45,a+=bt(-6,-26,t)*1.75;const o=Math.hypot(e+15,t-6);a-=.75*(1-bt(2,12,o));const l=Math.hypot(e-14.5,t+3),c=1-bt(3,11,l);a=B(a,1.55+r*.35,c*.65);const u=Math.hypot(e,t),d=bt(30,47,u),m=u>1?vt((e*Gt[0]+t*Gt[2])/u,0,1):0,p=B(9.5,1.8,bt(.2,.85,m));a+=d*d*p,a+=to(e,t);const v=Et(t),f=Zt(t),h=Math.abs(e-v),w=Je(e,t),i=1-bt(-16.8,-19.8,t),g=(1-bt(f*.65,f*2.85,h))*i,P=(1-bt(f*.25,f*1.18,h))*i,b=B(-.72,-1.28,vt(w*1.35,0,1)),D=B(a,.14+r*.22+n*.4,g*.78);a=B(D,b+n*.35,P);const F=bt(.24,.72,w)*i;a=B(a,-1.24+n*.3,F*.85);const N=Yt(e,t),Y=bt(gt+.08,gt+.45,a),M=(1-bt(.8,2.3,N))*Y;return a-=M*.07,a}function se(e,t){const r=xt(e-.22,t),n=xt(e+.22,t),a=xt(e,t-.22),o=xt(e,t+.22),l=r-n,c=2*.22,u=a-o,d=1/Math.hypot(l,c,u);return[l*d,c*d,u*d]}function ze(e,t,s=null,r=null){s===null&&(s=xt(e,t)),r===null&&(r=se(e,t)[1]);const n=Et(t),a=Zt(t),o=Math.abs(e-n),l=pe(e*.14+4.2,t*.14-8.1,3),c=pe(e*.31-3.7,t*.31+2.9,2),u=Yt(e,t),d=vt(bt(gt+.14,gt-.12,s),0,1),m=1-r,p=vt(bt(.18,.38,m+(c-.5)*.08)+to(e,t)*.48,0,1),v=ve(e,t),f=Math.exp(-Math.pow(Math.max(0,o-a)/5.5,2)),h=1-bt(3,14,Math.hypot(e+15,t-6)),w=bt(.55,1.75,u),i=vt((.36+f*.52+h*.55+(1-v)*.24+(l-.44)*.72)*w,0,1),g=bt(.36,.68,i)*(1-d)*(1-p*.72),P=vt(1-d-p*.85-g,0,1),b=vt(bt(gt+.38,gt+.02,s),0,1),D=P+g+d+p+1e-5;return{duff:P/D,moss:g/D,pebbles:d/D,rock:p/D,wetness:b,trail:(1-w)*(1-d)}}const xe=[{id:"cathedral",name:"Cathedral Grove",subtitle:"Towering mossy firs, sunbeams, and sunlit fern trail",pos:[7.6,13.8],lookAt:[-3.5,2.2,.5]},{id:"crossing",name:"Moss Creek Crossing",subtitle:"Stepping stones, mossy nurse log, and clear mirrored brook",pos:[4.8,6.4],lookAt:[-5.5,1.2,-2.5]},{id:"pool",name:"Emerald Pool & Cascade",subtitle:"Mirrored canopy basin, mossy granite cascade, and submerged pebbles",pos:[-3.4,-3.6],lookAt:[-12.5,1.2,-14.8]},{id:"fernhollow",name:"Fern Hollow",subtitle:"Deep emerald bounce light, sword ferns, and woodland fungi",pos:[-15.2,6.8],lookAt:[-4.5,1.4,4.2]},{id:"birchglade",name:"Silver Birch Glade",subtitle:"Sun-drenched wildflowers, white birch bark, and swallowtail butterflies",pos:[16.2,-.8],lookAt:[4.5,1.8,-7.2]},{id:"rootarch",name:"Grandmother Overlook",subtitle:"Ancient buttressed beech overlooking the misty golden valley",pos:[7.2,-16.2],lookAt:[-5.5,1.4,.5]}];function Kt(e){let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}const _t=(e,t,s)=>e<t?t:e>s?s:e,Dt=(e,t,s)=>e+(t-e)*s;class pt{constructor(t=!0){this.positions=[],this.normals=[],this.uvs=[],this.colors=[],this.indices=[],this.vCount=0,this.lightmapEnabled=t,this.charts=[]}setLightmap(t){this.lightmapEnabled=!!t}addVertex(t,s,r,n,a,o,l,c,u=1,d=1,m=1){return this.positions.push(t,s,r),this.normals.push(n,a,o),this.uvs.push(l,c),this.colors.push(u,d,m),this.vCount++}addTri(t,s,r){this.indices.push(t,s,r)}_recordQuadChart(t,s,r){this.lightmapEnabled&&(s*r<.045||s<.06||r<.06||this.charts.push({startV:t,count:4,w:s,h:r,lu:[0,1,1,0],lv:[0,0,1,1]}))}addQuadPts(t,s,r,n,a=[1,1,1],o=.5,l=!1,c=!0){const u=s[0]-t[0],d=s[1]-t[1],m=s[2]-t[2],p=n[0]-t[0],v=n[1]-t[1],f=n[2]-t[2];let h=d*f-m*v,w=m*p-u*f,i=u*v-d*p;const g=Math.hypot(h,w,i)||1;h/=g,w/=g,i/=g,l&&(h=-h,w=-w,i=-i);const P=Math.hypot(u,d,m),b=Math.hypot(p,v,f),D=P*o,F=b*o,[N,Y,M]=a,x=this.addVertex(t[0],t[1],t[2],h,w,i,0,0,N,Y,M),y=this.addVertex(s[0],s[1],s[2],h,w,i,D,0,N,Y,M),S=this.addVertex(r[0],r[1],r[2],h,w,i,D,F,N,Y,M),k=this.addVertex(n[0],n[1],n[2],h,w,i,0,F,N,Y,M);l?(this.addTri(x,S,y),this.addTri(x,k,S)):(this.addTri(x,y,S),this.addTri(x,S,k)),c&&this._recordQuadChart(x,P,b)}addQuadUV(t,s,r,n,a=0,o=0,l=1,c=1,u=[1,1,1],d=!1){const m=s[0]-t[0],p=s[1]-t[1],v=s[2]-t[2],f=n[0]-t[0],h=n[1]-t[1],w=n[2]-t[2];let i=p*w-v*h,g=v*f-m*w,P=m*h-p*f;const b=Math.hypot(i,g,P)||1;i/=b,g/=b,P/=b,d&&(i=-i,g=-g,P=-P);const D=Math.hypot(m,p,v),F=Math.hypot(f,h,w),[N,Y,M]=u,x=this.addVertex(t[0],t[1],t[2],i,g,P,a,o,N,Y,M),y=this.addVertex(s[0],s[1],s[2],i,g,P,l,o,N,Y,M),S=this.addVertex(r[0],r[1],r[2],i,g,P,l,c,N,Y,M),k=this.addVertex(n[0],n[1],n[2],i,g,P,a,c,N,Y,M);d?(this.addTri(x,S,y),this.addTri(x,k,S)):(this.addTri(x,y,S),this.addTri(x,S,k)),this._recordQuadChart(x,D,F)}addBox(t,s,r,n,a,o,l=[1,1,1],c=.45,u=0,d=0,m=0){const p=n*.5,v=a*.5,f=o*.5,h=Math.cos(u),w=Math.sin(u),i=Math.cos(d),g=Math.sin(d),P=Math.cos(m),b=Math.sin(m),D=(N,Y,M)=>{let x=N*P-Y*b,y=N*b+Y*P,S=M,k=y*i-S*g,A=y*g+S*i,O=x,X=O*h+A*w,Q=-O*w+A*h;return[t+X,s+k,r+Q]},F=[[[-p,-v,f],[p,-v,f],[p,v,f],[-p,v,f]],[[p,-v,-f],[-p,-v,-f],[-p,v,-f],[p,v,-f]],[[p,-v,f],[p,-v,-f],[p,v,-f],[p,v,f]],[[-p,-v,-f],[-p,-v,f],[-p,v,f],[-p,v,-f]],[[-p,v,f],[p,v,f],[p,v,-f],[-p,v,-f]],[[-p,-v,-f],[p,-v,-f],[p,-v,f],[-p,-v,f]]];for(const N of F)this.addQuadPts(D(...N[0]),D(...N[1]),D(...N[2]),D(...N[3]),l,c)}addCylinder(t,s,r,n,a,o,l=16,c=[1,1,1],u=.5,d=!0,m=!1){const[p,v,f]=c,h=this.vCount,w=(n-a)/Math.max(o,1e-4),i=Math.hypot(1,w),g=2*Math.PI*(.5*(n+a)),P=[],b=[];for(let D=0;D<=l;D++){const F=D/l,N=F*Math.PI*2,Y=Math.cos(N),M=Math.sin(N),x=Y/i,y=w/i,S=M/i;this.addVertex(t+Y*n,s,r+M*n,x,y,S,F*g*u,0,p,v,f),this.addVertex(t+Y*a,s+o,r+M*a,x,y,S,F*g*u,o*u,p,v,f),P.push(F,F),b.push(0,1)}for(let D=0;D<l;D++){const F=h+D*2;this.addTri(F,F+1,F+2),this.addTri(F+2,F+1,F+3)}if(this.lightmapEnabled&&g*o>=.08&&this.charts.push({startV:h,count:(l+1)*2,w:g,h:o,lu:P,lv:b}),d&&a>1e-4){const D=this.vCount,F=this.addVertex(t,s+o,r,0,1,0,.5,.5,p,v,f),N=this.vCount,Y=[.5],M=[.5];for(let x=0;x<=l;x++){const y=x/l*Math.PI*2,S=Math.cos(y),k=Math.sin(y);this.addVertex(t+S*a,s+o,r+k*a,0,1,0,.5+S*a*u,.5+k*a*u,p,v,f),Y.push(.5+S*.5),M.push(.5+k*.5)}for(let x=0;x<l;x++)this.addTri(F,N+x+1,N+x);this.lightmapEnabled&&a*a*3.14>=.08&&this.charts.push({startV:D,count:l+2,w:a*2,h:a*2,lu:Y,lv:M})}if(m&&n>1e-4){const D=this.addVertex(t,s,r,0,-1,0,.5,.5,p,v,f),F=this.vCount;for(let N=0;N<=l;N++){const Y=N/l*Math.PI*2,M=Math.cos(Y),x=Math.sin(Y);this.addVertex(t+M*n,s,r+x*n,0,-1,0,.5+M*n*u,.5+x*n*u,p,v,f)}for(let N=0;N<l;N++)this.addTri(D,F+N,F+N+1)}}addMoldedColumn(t,s,r,n,a,o=[1,1,1],l=null,c=12,u=.55){const d=l||o,m=n*2.55;this.addBox(t,s+.16,r,m,.32,m,d,u),this.addBox(t,s+.4,r,m*.88,.16,m*.88,d,u),this.addCylinder(t,s+.48,r,n*1.15,n*1.03,.14,c,d,u,!0,!1);const p=Math.max(.4,a-1.12);this.addCylinder(t,s+.62,r,n,n*.96,p,c,o,u,!1,!1);const v=s+.62+p;this.addCylinder(t,v,r,n*.98,n*1.24,.24,c,d,u,!0,!1),this.addBox(t,v+.37,r,m*1.05,.26,m*1.05,d,u)}addTube(t,s,r,n=8,a=[1,1,1],o=.8){const l=s[0]-t[0],c=s[1]-t[1],u=s[2]-t[2],d=Math.hypot(l,c,u);if(d<1e-5)return;const m=l/d,p=c/d,v=u/d,f=Math.abs(p)<.92?[0,1,0]:[1,0,0];let h=p*f[2]-v*f[1],w=v*f[0]-m*f[2],i=m*f[1]-p*f[0];const g=Math.hypot(h,w,i)||1;h/=g,w/=g,i/=g;const P=p*i-v*w,b=v*h-m*i,D=m*w-p*h,[F,N,Y]=a,M=this.vCount;for(let x=0;x<=n;x++){const y=x/n,S=y*Math.PI*2,k=Math.cos(S),A=Math.sin(S),O=h*k+P*A,X=w*k+b*A,Q=i*k+D*A;this.addVertex(t[0]+O*r,t[1]+X*r,t[2]+Q*r,O,X,Q,y,0,F,N,Y),this.addVertex(s[0]+O*r,s[1]+X*r,s[2]+Q*r,O,X,Q,y,d*o,F,N,Y)}for(let x=0;x<n;x++){const y=M+x*2;this.addTri(y,y+2,y+1),this.addTri(y+2,y+3,y+1)}}addWindowMullionGrid(t,s,r,n,a,o=.045,l=4,c=4,u=0,d=[.05,.05,.055],m=0){const p=Math.cos(u),v=Math.sin(u),f=(i,g,P)=>[t+i*p+P*v,s+g,r-i*v+P*p],h=m?Kt(m):null,w=this.lightmapEnabled;this.lightmapEnabled=!1,this.addBox(...f(-n*.5,a*.5,0),o*1.5,a,o*1.8,d,1,u),this.addBox(...f(n*.5,a*.5,0),o*1.5,a,o*1.8,d,1,u),this.addBox(...f(0,o*.75,0),n,o*1.5,o*1.8,d,1,u),this.addBox(...f(0,a-o*.75,0),n,o*1.5,o*1.8,d,1,u);for(let i=1;i<l;i++){const g=-n*.5+i/l*n;if(h&&h()<.22){const P=a*(.28+h()*.35);this.addBox(...f(g,P*.5,0),o,P,o*1.1,d,1,u,(h()-.5)*.14,(h()-.5)*.14)}else this.addBox(...f(g,a*.5,0),o,a,o*1.1,d,1,u)}for(let i=1;i<c;i++){const g=i/c*a;if(h&&h()<.25){const P=n*(.3+h()*.35),b=h()<.5?-1:1;this.addBox(...f(b*(n*.5-P*.5),g,0),P,o,o*1.1,d,1,u,0,(h()-.5)*.1)}else this.addBox(...f(0,g,0),n,o,o*1.1,d,1,u)}this.lightmapEnabled=w}addCorrugatedSheet(t,s,r,n,a,o=12,l=.032,c=[.22,.23,.24],u=0,d=0,m=0){const p=Math.cos(u),v=Math.sin(u),f=Math.cos(d),h=Math.sin(d),w=Math.cos(m),i=Math.sin(m),g=(D,F,N)=>{let Y=D*w-F*i,M=D*i+F*w,x=N,y=M*f-x*h,S=M*h+x*f,k=Y;return[t+k*p+S*v,s+y,r-k*v+S*p]},P=o*3,b=this.lightmapEnabled;this.lightmapEnabled=!1;for(let D=0;D<P;D++){const F=D/P,N=(D+1)/P,Y=(F-.5)*n,M=(N-.5)*n,x=Math.sin(F*o*Math.PI*2)*l,y=Math.sin(N*o*Math.PI*2)*l,S=g(Y,-a*.5,x),k=g(M,-a*.5,y),A=g(M,a*.5,y),O=g(Y,a*.5,x);this.addQuadPts(S,k,A,O,c,.8,!1,!1),this.addQuadPts(k,S,O,A,c,.8,!1,!1)}this.lightmapEnabled=b}addBottle(t,s,r,n=.044,a=.2,o=.11,l=[.14,.05,.02]){const c=this.lightmapEnabled;this.lightmapEnabled=!1,this.addCylinder(t,s,r,n,n*.98,a,8,l,1,!1,!1),this.addCylinder(t,s+a,r,n*.98,n*.34,.055,8,l,1,!1,!1),this.addCylinder(t,s+a+.055,r,n*.34,n*.32,o,8,l,1,!0,!1),this.lightmapEnabled=c}addArchWall(t,s,r,n,a,o,l,c,u,d=0,m=[1,1,1],p=.38,v=!1,f=12){const h=Math.cos(d),w=Math.sin(d),i=(U,_,Z)=>[t+U*h+Z*w,s+_,r-U*w+Z*h],g=n*.5,P=Math.min(l*.5,g-.15),b=o*.5,D=g-P;D>.05&&(this.addBox(...i(-(P+D*.5),a*.5,0),D,a,o,m,p,d),this.addBox(...i(P+D*.5,a*.5,0),D,a,o,m,p,d));const F=U=>{const _=Dt(-P,P,U),Z=Math.abs(U*2-1),R=v?c+u*Math.pow(1-Z*Z,.65)*(1-.18*Z):c+u*Math.sqrt(Math.max(0,1-Z*Z));return[_,Math.min(R,a-.08)]},N=Math.max(.3,a-c),Y=P*2,M=this.vCount,x=[],y=[];for(let U=0;U<f;U++){const _=U/f,Z=(U+1)/f,[R,I]=F(_),[T,V]=F(Z);this.addQuadPts(i(R,I,b),i(T,V,b),i(T,a,b),i(R,a,b),m,p,!1,!1);const H=_t((I-c)/N,0,1),q=_t((V-c)/N,0,1);x.push(_,Z,Z,_),y.push(H,q,1,1)}this.lightmapEnabled&&Y*N>=.08&&this.charts.push({startV:M,count:f*4,w:Y,h:N,lu:x,lv:y});const S=this.vCount,k=[],A=[];for(let U=0;U<f;U++){const _=U/f,Z=(U+1)/f,[R,I]=F(_),[T,V]=F(Z);this.addQuadPts(i(T,V,-b),i(R,I,-b),i(R,a,-b),i(T,a,-b),m,p,!1,!1);const H=_t((I-c)/N,0,1),q=_t((V-c)/N,0,1);k.push(1-Z,1-_,1-_,1-Z),A.push(q,H,1,1)}this.lightmapEnabled&&Y*N>=.08&&this.charts.push({startV:S,count:f*4,w:Y,h:N,lu:k,lv:A});const O=this.vCount,X=[],Q=[];for(let U=0;U<f;U++){const _=U/f,Z=(U+1)/f,[R,I]=F(_),[T,V]=F(Z);this.addQuadPts(i(R,I,-b),i(T,V,-b),i(T,V,b),i(R,I,b),m,p,!1,!1),X.push(_,Z,Z,_),Q.push(0,0,1,1)}this.lightmapEnabled&&Y*o>=.08&&this.charts.push({startV:O,count:f*4,w:Y*1.4,h:o,lu:X,lv:Q});for(let U=0;U<f;U++){const[_]=F(U/f),[Z]=F((U+1)/f);this.addQuadPts(i(_,a,b),i(Z,a,b),i(Z,a,-b),i(_,a,-b),m,p,!1,!1)}}addCurvedBanquette(t,s,r,n,a,o,l,c,u,d=16,m=[1,1,1],p=.85){const f=a-.24,h=Math.abs(u-c)*(.5*(n+a)),w=(g,P)=>{const b=this.vCount,D=[],F=[];for(let N=0;N<d;N++){const Y=N/d,M=(N+1)/d,x=Dt(c,u,Y),y=Dt(c,u,M);g(Math.cos(x),Math.sin(x),Math.cos(y),Math.sin(y)),D.push(M,Y,Y,M),F.push(0,0,1,1)}this.lightmapEnabled&&h*P>=.08&&this.charts.push({startV:b,count:d*4,w:h,h:P,lu:D,lv:F})},i=(g,P,b,D)=>[t+b*g,s+P,r+D*g];w((g,P,b,D)=>this.addQuadPts(i(n,0,b,D),i(n,0,g,P),i(n,o,g,P),i(n,o,b,D),m,p,!1,!1),o),w((g,P,b,D)=>this.addQuadPts(i(n,o,b,D),i(n,o,g,P),i(f,o,g,P),i(f,o,b,D),m,p,!1,!1),f-n),w((g,P,b,D)=>this.addQuadPts(i(f,o,b,D),i(f,o,g,P),i(f,l,g,P),i(f,l,b,D),m,p,!1,!1),l-o),w((g,P,b,D)=>this.addQuadPts(i(f,l,b,D),i(f,l,g,P),i(a,l,g,P),i(a,l,b,D),m,p,!1,!1),.24),w((g,P,b,D)=>this.addQuadPts(i(a,0,g,P),i(a,0,b,D),i(a,l,b,D),i(a,l,g,P),m,p,!1,!1),l);for(const[g,P]of[[c,!1],[u,!0]]){const b=Math.cos(g),D=Math.sin(g),F=(N,Y)=>[t+b*N,s+Y,r+D*N];this.addQuadPts(F(n,0),F(a,0),F(a,o),F(n,o),m,p,P),this.addQuadPts(F(f,o),F(a,o),F(a,l),F(f,l),m,p,P)}}addDrapedCurtain(t,s,r,n,a,o,l=9,c=.085,u=[1,1,1],d=.7){const m=r-t,p=n-s,v=Math.hypot(m,p)||1,f=-p/v,h=m/v,w=l*4,i=6,[g,P,b]=u,D=(k,A)=>{const O=Math.sin(k*l*Math.PI*2)*c*(.65+.55*A);return[Dt(t,r,k)+f*O,Dt(a,o,A),Dt(s,n,k)+h*O]},F=Math.abs(a-o),N=this.vCount,Y=[],M=[];for(let k=0;k<i;k++){const A=k/i,O=(k+1)/i;for(let X=0;X<w;X++){const Q=X/w,U=(X+1)/w,_=D(Q,A),Z=D(U,A),R=D(U,O),I=D(Q,O);this.addQuadPts(I,R,Z,_,[g,P,b],d,!1,!1),Y.push(Q,U,U,Q),M.push(O,O,A,A)}}this.lightmapEnabled&&v*F>=.08&&this.charts.push({startV:N,count:w*i*4,w:v,h:F,lu:Y,lv:M});const x=this.vCount,y=[],S=[];for(let k=0;k<i;k++){const A=k/i,O=(k+1)/i;for(let X=0;X<w;X++){const Q=X/w,U=(X+1)/w,_=D(Q,A),Z=D(U,A),R=D(U,O),I=D(Q,O);this.addQuadPts(R,I,_,Z,[g*.92,P*.92,b*.92],d,!1,!1),y.push(1-U,1-Q,1-Q,1-U),S.push(O,O,A,A)}}this.lightmapEnabled&&v*F>=.08&&this.charts.push({startV:x,count:w*i*4,w:v,h:F,lu:y,lv:S})}addFacetedSphere(t,s,r,n,a=12,o=20,l=[1,1,1]){const c=this.lightmapEnabled;this.lightmapEnabled=!1;const u=(d,m)=>{const p=d/a*Math.PI,v=m/o*Math.PI*2,f=Math.sin(p);return[t+n*f*Math.cos(v),s+n*Math.cos(p),r+n*f*Math.sin(v)]};for(let d=0;d<a;d++)for(let m=0;m<o;m++){const p=u(d,m),v=u(d,m+1),f=u(d+1,m+1),h=u(d+1,m);d===0?this.addQuadPts(p,h,f,p,l,1,!1,!1):d===a-1?this.addQuadPts(p,h,v,p,l,1,!1,!1):this.addQuadPts(h,f,v,p,l,1,!1,!1)}this.lightmapEnabled=c}addRubbleMound(t,s,r,n,a,o,l=1,c=[1,1,1],u=.55){const p=Kt(l),v=[],f=[];for(let g=0;g<=5;g++){const P=g/5,b=[],D=[];for(let F=0;F<16;F++){const N=F/16*Math.PI*2,Y=g===0?0:.82+.34*Math.sin(N*3+l)*Math.cos(N*2-l*.7)+(p()-.5)*.18,M=P*Y,x=Math.cos(N)*n*M,y=Math.sin(N)*a*M,S=Math.pow(Math.max(0,1-P*P),1.35),k=s+o*S*(g===5?0:.88+.24*p());b.push([t+x,k,r+y]),D.push([_t(.5+x/(n*2.5),.02,.98),_t(.5+y/(a*2.5),.02,.98)])}v.push(b),f.push(D)}const h=this.vCount,w=[],i=[];for(let g=0;g<5;g++)for(let P=0;P<16;P++){const b=(P+1)%16;this.addQuadPts(v[g][P],v[g][b],v[g+1][b],v[g+1][P],c,u,!1,!1);const D=f[g][P],F=f[g][b],N=f[g+1][b],Y=f[g+1][P];w.push(D[0],F[0],N[0],Y[0]),i.push(D[1],F[1],N[1],Y[1])}this.lightmapEnabled&&this.charts.push({startV:h,count:320,w:n*2.2,h:a*2.2,lu:w,lv:i})}toArrays(){return{positions:new Float32Array(this.positions),normals:new Float32Array(this.normals),uvs:new Float32Array(this.uvs),colors:new Float32Array(this.colors),indices:new Uint32Array(this.indices),charts:this.charts}}}function Re(e,t=640){const s=[];for(const u of e){const d=u.arrays.positions.length/3,m=new Float32Array(d*2);if(m.fill(-1),u.arrays.lmUvs=m,!(!(u.lightmap!==!1&&!u.foliage&&!u.emissive&&!u.dynamicSpinPos&&!u.decal&&!u.skyline)||!u.arrays.charts?.length))for(const v of u.arrays.charts)s.push({bucket:u,ch:v,area:v.w*v.h})}if(!s.length)return{packedCharts:0,texelsPerMeter:0};const r=2,n=u=>{const d=s.map((h,w)=>{let i=Math.max(4,Math.min(t-r*2,Math.ceil(h.ch.w*u))),g=Math.max(4,Math.min(t-r*2,Math.ceil(h.ch.h*u))),P=!1;if(g>i){const b=i;i=g,g=b,P=!0}return{idx:w,pw:i,ph:g,rot:P}});d.sort((h,w)=>w.ph-h.ph||w.pw-h.pw);const m=new Array(d.length);let p=r,v=r,f=0;for(const h of d){if(p+h.pw+r>t&&(p=r,v+=f+r,f=0),v+h.ph+r>t)return null;m[h.idx]={x:p,y:v,w:h.pw,h:h.ph,rot:h.rot},p+=h.pw+r,h.ph>f&&(f=h.ph)}return m};let a=1.5,o=36,l=null,c=a;for(let u=0;u<16;u++){const d=(a+o)*.5,m=n(d);m?(l=m,c=d,a=d):o=d}if(l||(l=n(1)),!l)return{packedCharts:0,texelsPerMeter:0};for(let u=0;u<s.length;u++){const{bucket:d,ch:m}=s[u],p=l[u],v=d.arrays.lmUvs;for(let f=0;f<m.count;f++){const h=(m.startV+f)*2,w=m.lu[f],i=m.lv[f],g=p.rot?i:w,P=p.rot?w:i;v[h]=(p.x+.5+g*Math.max(p.w-1,.01))/t,v[h+1]=(p.y+.5+P*Math.max(p.h-1,.01))/t}}return{packedCharts:s.length,texelsPerMeter:c}}function Be(e,t,s,r,n,a,o){let l=_t(e,o.minX+r,o.maxX-r),c=_t(t,o.minZ+r,o.maxZ-r);const u=s+.18,d=s+1.65;for(let m=0;m<3;m++){for(const p of n){if(d<p.minY||u>p.maxY)continue;const v=_t(l,p.x0,p.x1),f=_t(c,p.z0,p.z1),h=l-v,w=c-f,i=h*h+w*w;if(i<r*r)if(i>1e-8){const g=Math.sqrt(i),P=r-g;l+=h/g*P,c+=w/g*P}else{const g=l-p.x0,P=p.x1-l,b=c-p.z0,D=p.z1-c,F=Math.min(g,P,b,D);F===g?l=p.x0-r:F===P?l=p.x1+r:F===b?c=p.z0-r:c=p.z1+r}}for(const p of a){if(d<p.minY||u>p.maxY)continue;const v=l-p.x,f=c-p.z,h=p.r+r,w=v*v+f*f;if(w<h*h&&w>1e-8){const i=Math.sqrt(w),g=h-i;l+=v/i*g,c+=f/i*g}}}return{x:l,z:c}}const eo=[{id:"atrium",name:"Grand Atrium",subtitle:"Golden sunbeams slicing through broken skylight ribs onto puddles and the fountain",pos:[0,17.5],startY:0,lookAt:[0,3.8,-10]},{id:"fountain",name:"Skylight Puddles",subtitle:"Dark standing rainwater mirroring shattered mullions, cascading ivy, and palms",pos:[6.4,5.2],startY:0,lookAt:[-3.2,2.8,-7]},{id:"escalators",name:"Frozen Escalators",subtitle:"Stopped steel treads beneath the rusted Meridian Galleria marquee",pos:[-4.6,-5.2],startY:0,lookAt:[.4,4.6,-19.5]},{id:"mezzanine",name:"Mezzanine Overlook",subtitle:"Second-floor gallery with striped balustrade shadows and trailing ivy",pos:[-11.4,10.6],startY:4.6,lookAt:[2.5,2.2,-8.5]},{id:"arcade",name:"Shuttered Arcade",subtitle:"Water-stained drop ceilings, graffiti shutters, and buzzing 90s coral neon",pos:[14.8,6.2],startY:0,lookAt:[14.2,2.2,-13]}];function le(e,t,s,r,n,a=1){const o=Kt(n),l=10+Math.floor(o()*4);for(let c=0;c<l;c++){const u=c/l*Math.PI*2+(o()-.5)*.45,d=(1.65+o()*.95)*a,m=(.68+o()*.28)*a,p=(1.15+o()*.95)*a,v=.55+o()*.45,f=Math.cos(u),h=Math.sin(u),w=-h,i=f,g=[.72+o()*.22,.82+o()*.16,.66+o()*.18],P=4;for(let b=0;b<P;b++){const D=b/P,F=(b+1)/P,N=D*d,Y=F*d,M=s+Math.sin(D*Math.PI*.72)*p-D*D*v*a*.55,x=s+Math.sin(F*Math.PI*.72)*p-F*F*v*a*.55,y=m*.5*(.25+.75*Math.sin(D*Math.PI)),S=m*.5*(.25+.75*Math.sin(F*Math.PI)),k=[t+f*N-w*y,M,r+h*N-i*y],A=[t+f*N+w*y,M,r+h*N+i*y],O=[t+f*Y+w*S,x,r+h*Y+i*S],X=[t+f*Y-w*S,x,r+h*Y-i*S],Q=-f*.2,U=.95,_=-h*.2,Z=e.addVertex(k[0],k[1],k[2],Q,U,_,.05,D,g[0],g[1],g[2]),R=e.addVertex(A[0],A[1],A[2],Q,U,_,.95,D,g[0],g[1],g[2]),I=e.addVertex(O[0],O[1],O[2],Q,U,_,.95,F,g[0],g[1],g[2]),T=e.addVertex(X[0],X[1],X[2],Q,U,_,.05,F,g[0],g[1],g[2]);e.addTri(Z,R,I),e.addTri(Z,I,T)}}}function To(e,t,s,r,n,a,o,l=[.76,.84,.68]){const c=Math.cos(o),u=Math.sin(o),d=n*.5,m=(v,f,h)=>[t+v*c+h*u,s+f,r-v*u+h*c],p=3;for(let v=0;v<p;v++){const f=v/p,h=(v+1)/p,w=Math.sin(f*2.4)*.1,i=Math.sin(h*2.4)*.1,g=-f*a,P=-h*a;e.addQuadUV(m(-d,P,i),m(d,P,i),m(d,g,w),m(-d,g,w),.04,1-h,.96,1-f,l)}}function ko(e=640){const t=new pt(!0),s=new pt(!0),r=new pt(!0),n=new pt(!0),a=new pt(!0),o=new pt(!1),l=new pt(!1),c=new pt(!1),u=new pt(!1),d=new pt(!1),m=new pt(!1),p=[],v=[],f=(C,z,G,J,$=0,et=16)=>{p.push({x0:C-G*.5,x1:C+G*.5,z0:z-J*.5,z1:z+J*.5,minY:$,maxY:et})},h=40,w=56,i=4.6,g=10.6,P=.025,b=Kt(1994),D=4.25;t.addBox(-12,-.15,0,16,.3,w,[.76,.74,.7],.34),t.addBox(12,-.15,0,16,.3,w,[.76,.74,.7],.34),t.addBox(0,-.15,-16,8.2,.3,24,[.76,.74,.7],.34),t.addBox(0,-.15,16,8.2,.3,24,[.76,.74,.7],.34);for(const C of[-1,1])for(const z of[-1,1])t.addBox(C*3.55,-.15,z*3.55,2.2,.3,2.2,[.76,.74,.7],.34);n.addBox(0,-.34,0,D*2.1,.16,D*2.1,[.2,.22,.21],.5),o.addBox(-9.5,.008,0,.32,.015,42,[.07,.24,.23],.5),o.addBox(9.5,.008,0,.32,.015,42,[.07,.24,.23],.5),o.addBox(-8.9,.008,0,.14,.015,41,[.32,.11,.1],.5),o.addBox(8.9,.008,0,.14,.015,41,[.32,.11,.1],.5);const F=8;for(let C=0;C<F;C++){const z=C/F*Math.PI*2+Math.PI/8,G=(C+1)/F*Math.PI*2+Math.PI/8,J=(Math.cos(z)+Math.cos(G))*.5*D,$=(Math.sin(z)+Math.sin(G))*.5*D,et=2*D*Math.sin(Math.PI/F)+.14,tt=Math.atan2(Math.cos(G)-Math.cos(z),Math.sin(G)-Math.sin(z))+Math.PI*.5,rt=C===2?.44:.6;n.addBox(J,rt*.5-.1,$,et,rt+.16,.52,[.62,.6,.55],.55,tt),n.addBox(J,rt-.01,$,et+.04,.08,.62,[.68,.65,.59],.6,tt)}n.addCylinder(0,-.25,0,1.55,1.32,.68,8,[.54,.52,.48],.55,!0),n.addCylinder(0,.43,0,.96,.72,.82,8,[.58,.55,.5],.55,!0),n.addCylinder(0,1.25,0,.44,.3,.58,8,[.5,.48,.44],.6,!0),o.addCylinder(0,1.83,0,.06,.04,.42,8,[.05,.18,.15],1,!0),v.push({x:0,z:0,r:D+.3,minY:0,maxY:1.5}),t.addBox(-15,i-.12,0,10,.24,w,[.74,.72,.68],.34),t.addBox(15,i-.12,0,10,.24,w,[.74,.72,.68],.34),a.addBox(-15,i-.36,0,9.8,.16,w-.4,[.76,.74,.7],.42),a.addBox(15,i-.36,0,9.8,.16,w-.4,[.76,.74,.7],.42),t.addBox(0,i-.12,-23.5,20,.24,9,[.74,.72,.68],.34),t.addBox(0,i-.12,23.5,20,.24,9,[.74,.72,.68],.34),a.addBox(0,i-.36,-23.5,19.6,.16,8.6,[.76,.74,.7],.42),a.addBox(0,i-.36,23.5,19.6,.16,8.6,[.76,.74,.7],.42),s.addBox(-10.1,i+.1,0,.34,.88,38.4,[.74,.66,.58],.38),s.addBox(10.1,i+.1,0,.34,.88,38.4,[.74,.66,.58],.38),s.addBox(0,i+.1,-19.1,20.4,.88,.34,[.74,.66,.58],.38),s.addBox(0,i+.1,19.1,20.4,.88,.34,[.74,.66,.58],.38),o.addBox(-9.92,i-.24,0,.08,.18,38.4,[.06,.24,.23],.5),o.addBox(9.92,i-.24,0,.08,.18,38.4,[.06,.24,.23],.5),o.addBox(0,i-.24,-18.92,20.4,.18,.08,[.06,.24,.23],.5),o.addBox(0,i-.24,18.92,20.4,.18,.08,[.06,.24,.23],.5);const N=i+1.08,Y=i+.72,M=[.06,.2,.2],x=[.035,.038,.042];for(const C of[-1,1]){const z=C*10.05;o.addTube([z,N,-19],[z,N,19],.042,8,M),o.addTube([z,Y,-19],[z,Y,19],.024,6,x);for(let G=-19;G<=19;G+=.65){const J=Math.abs(G-4.4)<.8&&C===-1?.18:0;o.addTube([z,i+.44,G],[z+J,N,G],.016,6,x)}f(z,0,.45,38.2,i,i+1.8)}for(const[C,z]of[[-10,-2.55],[2.55,10]]){o.addTube([C,N,-19.05],[z,N,-19.05],.042,8,M),o.addTube([C,Y,-19.05],[z,Y,-19.05],.024,6,x);for(let G=C;G<=z;G+=.65)o.addTube([G,i+.44,-19.05],[G,N,-19.05],.016,6,x);f((C+z)*.5,-19.05,Math.abs(z-C),.45,i,i+1.8)}o.addTube([-10,N,19.05],[10,N,19.05],.042,8,M),o.addTube([-10,Y,19.05],[10,Y,19.05],.024,6,x);for(let C=-10;C<=10;C+=.65)o.addTube([C,i+.44,19.05],[C,N,19.05],.016,6,x);f(0,19.05,20,.45,i,i+1.8);const y=[-19,-11.4,-3.8,3.8,11.4,19];for(const C of[-1,1])for(const z of y){const G=C*10.05;n.addMoldedColumn(G,0,z,.5,g,[.68,.66,.61],[.54,.52,.48],10,.52),o.addCylinder(G,i-.16,z,.6,.6,.3,10,[.06,.22,.21],.6,!0),v.push({x:G,z,r:.62,minY:0,maxY:g})}for(const C of[-1,1]){const z=C*12.2;o.addBox(z,i-.66,0,.72,.42,48,[.16,.17,.18],.6);for(let G=-20;G<=20;G+=4)o.addTube([z-.32,i-.42,G],[z-.32,i-.85,G],.015,4,x),o.addTube([z+.32,i-.42,G],[z+.32,i-.85,G],.015,4,x);for(const G of[-14,-2.5,9.5])a.addBox(C*14.4,i-.55,G,1.25,.05,1.25,[.65,.62,.58],.8,.18*C,.48,-.35*C);for(const G of[-15,-5,5,15]){const J=G===-5&&C===1||G===5&&C===-1,$=C*15.6;J?(o.addBox($,i-1.15,G,.28,.09,1.9,[.22,.23,.24],.8,.15,.38,.12),o.addTube([$,i-.35,G-.85],[$,i-.82,G-.85],.012,4,x)):o.addBox($,i-.52,G,.28,.09,1.9,[.2,.21,.22],.8)}}a.addBox(-15,g+.18,0,10.2,.36,w,[.68,.66,.62],.35),a.addBox(15,g+.18,0,10.2,.36,w,[.68,.66,.62],.35),n.addBox(0,g+.18,-23.5,20.4,.36,9.2,[.56,.54,.5],.35),n.addBox(0,g+.18,23.5,20.4,.36,9.2,[.56,.54,.5],.35);const S=20,k=3.85,A=[-19,-13.5,-8,-2.5,3,8.5,14,19],O=12;for(let C=0;C<A.length;C++){const z=A[C];for(let G=0;G<O;G++){const J=G/O,$=(G+1)/O,et=Dt(Math.PI,0,J),tt=Dt(Math.PI,0,$),rt=[Math.cos(et)*(S*.5),g+Math.sin(et)*k,z],ft=[Math.cos(tt)*(S*.5),g+Math.sin(tt)*k,z],E=[Math.cos(et)*(S*.5-.55),g+Math.sin(et)*(k-.48),z],K=[Math.cos(tt)*(S*.5-.55),g+Math.sin(tt)*(k-.48),z];o.addTube(rt,ft,.1,6,x),o.addTube(E,K,.065,6,[.06,.16,.16]),o.addTube(rt,K,.032,4,x)}}for(let C=0;C<A.length-1;C++){const z=A[C],G=A[C+1],J=(z+G)*.5;for(let $=0;$<O;$++){const et=C===1&&$>=6&&$<=9||C===2&&$>=5&&$<=9||C===3&&$>=6&&$<=10||C===4&&$>=5&&$<=8||C===5&&$>=7&&$<=9,tt=Dt(Math.PI,0,$/O),rt=Dt(Math.PI,0,($+1)/O),ft=[Math.cos(tt)*(S*.5),g+Math.sin(tt)*k,z],E=[Math.cos(rt)*(S*.5),g+Math.sin(rt)*k,z],K=[Math.cos(rt)*(S*.5),g+Math.sin(rt)*k,G],j=[Math.cos(tt)*(S*.5),g+Math.sin(tt)*k,G];if(!et)n.addQuadPts(ft,E,K,j,[.46,.44,.41],.35),n.addQuadPts(E,ft,j,K,[.42,.4,.37],.35);else{const at=[(ft[0]+E[0])*.5,(ft[1]+E[1])*.5,z],ut=[(K[0]+j[0])*.5,(K[1]+j[1])*.5,G];o.addTube(at,ut,.042,5,x);for(let mt=1;mt<=2;mt++){const yt=Dt(z,G,mt/3),At=[ft[0],ft[1],yt],Nt=[E[0],E[1],yt];(C+$+mt)%5===0?o.addTube(At,[(At[0]+Nt[0])*.5,At[1]-.85,yt+.25],.04,5,x):o.addTube(At,Nt,.042,5,x)}}}for(const $ of[.22,.4,.58,.78]){const et=Dt(Math.PI,0,$),tt=Math.cos(et)*(S*.5),rt=g+Math.sin(et)*k;o.addTube([tt,rt,z],[tt,rt,G],.055,6,x)}C===2&&o.addTube([2.2,g+3.4,J],[1.4,g-1.2,J+.6],.025,5,x)}s.addBox(0,g+1.9,-19.2,20.2,3.8,.45,[.58,.52,.46],.35),s.addBox(0,g+1.9,19.2,20.2,3.8,.45,[.58,.52,.46],.35);const X=[-20,-12,-4,4,12,20],Q=[[.02,.52,.48,.98],[.52,.52,.98,.98],[.02,.02,.48,.48],[.52,.02,.98,.48]],U=(C,z,G,J,$,et,tt)=>{const[rt,ft,E,K]=Q[tt],j=Math.cos(et),at=Math.sin(et),ut=J*.5,mt=$*.5,yt=(At,Nt,ne)=>[C+At*j+ne*at,z+Nt,G-At*at+ne*j];d.addQuadUV(yt(-ut,-mt,0),yt(ut,-mt,0),yt(ut,mt,0),yt(-ut,mt,0),rt,ft,E,K,[.95,.93,.9])},_=(C,z,G,J,$,et,tt,rt,ft,E)=>{const K=Math.cos(et),j=Math.sin(et),at=J*.5,ut=$*.5,mt=(yt,At,Nt)=>[C+yt*K+Nt*j,z+At,G-yt*j+Nt*K];m.addQuadUV(mt(-at,-ut,0),mt(at,-ut,0),mt(at,ut,0),mt(-at,ut,0),tt,rt,tt+ft,rt+E,[.88,.86,.84])};for(const C of[-1,1]){const z=C*19.6,G=-C,J=C===-1?Math.PI*.5:-Math.PI*.5;n.addBox(C*22.8,5.4,0,.5,11.2,w,[.22,.21,.2],.4),f(z+C*.3,0,1.2,w,0,12);for(let $=0;$<X.length;$++){const et=X[$];for(const tt of[0,1]){const rt=tt===0?0:i,ft=tt===0?4.3:5.4;s.addBox(z,rt+ft*.5,et-3.65,.72,ft,.75,[.76,.68,.6],.42),s.addBox(z,rt+ft*.5,et+3.65,.72,ft,.75,[.76,.68,.6],.42),s.addBox(z,rt+ft-.62,et,.68,1.24,6.6,[.72,.64,.57],.42);const E=tt===0&&(C===1&&($===1||$===3)||C===-1&&$===2),K=E?1.55:tt===0?3.15:3.45;if(r.addBox(z+C*.14,rt+ft-1.22-K*.5,et,.18,K,6.5,[.6,.63,.66],.58),E&&(t.addBox(z+C*1.6,rt-.14,et,3.2,.28,6.6,[.42,.4,.38],.4),o.addBox(z+C*1.4,rt+.55,et-1.2,.55,1.4,2.2,[.14,.15,.16],.8,.22,0,.42*C),n.addBox(z+C*1.1,rt+.25,et+1.3,.65,.5,.58,[.36,.28,.2],1,.35),o.addWindowMullionGrid(z+G*.18,rt,et+2.4,1.55,3,.04,2,3,J,x,400+$*13)),tt===0&&C===1&&$===2)U(z+G*.38,rt+ft-.6,et,3.8,1.18,J,1);else if(tt===0&&C===1&&$===3)U(z+G*.38,rt+ft-.6,et,3.8,1.18,J,2);else if(tt===0&&C===-1&&$===1)U(z+G*.38,rt+ft-.6,et,3.8,1.18,J,2);else if(tt===0&&C===-1&&$===3)U(z+G*.38,rt+ft-.6,et,3.8,1.18,J,1);else{const j=($+tt)%2===0?[.06,.24,.23]:[.34,.12,.11];o.addBox(z+G*.34,rt+ft-.58,et,.14,.68,4.4,j,.6)}if(tt===0&&(C===1&&($===1||$===3)||C===-1&&($===2||$===4))){const at=C===1&&$===3||C===-1&&$===4?[14,4.4,4]:[3.2,12.5,11.5];l.addTube([z+G*.45,rt+ft-.55,et-1.9],[z+G*.45,rt+ft-.55,et+1.9],.042,6,at),l.addTube([z+G*.45,rt+ft-.72,et-1.5],[z+G*.45,rt+ft-.72,et+1.5],.032,6,at)}if(tt===0&&!E&&($===1||$===2||$===4)){const j=[[.02,.76,.38,.22],[.3,.4,.4,.2],[.62,.56,.36,.22],[.02,.22,.34,.2],[.6,.2,.36,.2],[.02,.02,.38,.2]],[at,ut,mt,yt]=j[($+(C>0?3:0))%j.length];_(z+G*.06,1.55,et+(b()-.5)*1.4,3,1.55,J,at,ut,mt,yt)}}}}s.addBox(0,5.4,-27.7,h+7,11.4,.7,[.7,.62,.55],.38),s.addBox(0,5.4,27.7,h+7,11.4,.7,[.7,.62,.55],.38),f(0,-27.7,h,1.2,0,12),f(0,27.7,h,1.2,0,12),n.addBox(0,8.35,-19.05,7.6,3.25,.22,[.36,.34,.32],.5),U(0,8.35,-18.88,7.2,3,0,0),l.addTube([-3.5,9.95,-18.8],[3.5,9.95,-18.8],.048,6,[11.5,4.4,4]),l.addTube([-3.4,6.75,-18.8],[3.4,6.75,-18.8],.044,6,[3,11.5,11]),_(-6.5,1.45,-27.25,3.2,1.55,0,.3,.4,.4,.2),_(6.8,1.4,-27.25,2.8,1.45,0,.62,.56,.36,.22),_(-9.9,i+.1,4,2.6,.8,Math.PI*.5,.02,.76,.38,.22),_(9.9,i+.1,-6.5,2.6,.8,-Math.PI*.5,.02,.02,.38,.2);const Z=-9.6,R=-19.2,I=26,T=Z-R,V=Math.atan2(i,T),H=Math.hypot(T,i);for(const C of[-1.45,1.45]){for(let J=0;J<I;J++){const $=(J+.5)/I,et=$*i,tt=Dt(Z,R,$);r.addBox(C,et-.14,tt,1.62,.28,T/I+.06,[.46,.48,.5],.9)}const z=i*.5+.36,G=(Z+R)*.5;for(const J of[-.9,.9])o.addBox(C+J,z,G,.14,.96,H+.4,[.22,.24,.26],.6,0,V,0),o.addTube([C+J,.96,Z],[C+J,i+.96,R],.055,8,[.02,.022,.025]);o.addBox(C,i*.5-.42,G,1.85,.38,H+.3,[.16,.17,.19],.6,0,V,0)}f(-2.55,(Z+R)*.5,.42,T,0,i+1.2),f(2.55,(Z+R)*.5,.42,T,0,i+1.2),f(0,(Z+R)*.5,.72,T,0,i+1.2);const q=[[-6.8,7.8,101],[6.8,7.8,202],[-6.8,-7.8,303],[6.8,-7.8,404]];for(const[C,z,G]of q)n.addCylinder(C,0,z,1.85,1.94,.68,12,[.58,.56,.52],.55,!0),n.addCylinder(C,.66,z,1.66,1.66,.06,12,[.1,.075,.055],.8,!0),n.addCylinder(C,.66,z,.18,.13,.52,8,[.14,.095,.06],1.2,!0),le(c,C,1.05,z,G,1.18),v.push({x:C,z,r:2.02,minY:0,maxY:2});le(c,-3.9,0,3.6,511,.52),le(c,4.3,0,-3.2,512,.46),le(c,-8.6,0,-1.8,513,.44);const W=[[-9.82,i+.95,7.8,2.2,2.8,Math.PI*.5],[-9.82,i+.95,.8,2.5,3.4,Math.PI*.5],[-9.82,i+.95,-6.4,2.1,2.6,Math.PI*.5],[9.82,i+.95,5.2,2.4,3.1,-Math.PI*.5],[9.82,i+.95,-4.2,2.2,2.9,-Math.PI*.5],[9.82,i+.95,-13.5,2.3,2.5,-Math.PI*.5],[-5.8,i+.95,-18.85,2.4,3,0],[6.2,i+.95,-18.85,2.2,2.7,0],[3.8,g+2.2,-5.2,2,3.2,.4],[-1.8,g+2.8,.2,1.9,3,-.5],[4.4,g+1.8,5.8,2.2,3.3,.2]];for(const[C,z,G,J,$,et]of W)To(u,C,z,G,J,$,et);const ot=[[-7.2,0,Math.PI*.5,!1],[7.2,0,Math.PI*.5,!1],[0,11.8,.08,!1],[-5.2,6.2,.42,!0]];for(const[C,z,G,J]of ot){if(J)n.addBox(C,.34,z,2.2,.42,.68,[.58,.55,.5],.6,G,1.25,.05),o.addBox(C+.12,.38,z+.14,2.25,.08,.72,[.16,.08,.04],.8,G,1.25,.05);else{n.addBox(C,.22,z,2.3,.44,.72,[.62,.59,.54],.6,G);for(let $=-2;$<=2;$++){const et=$*.14,tt=Math.sin(G)*et,rt=Math.cos(G)*et;o.addBox(C+tt,.47,z+rt,2.35,.06,.1,[.16,.08,.04],.8,G)}}Math.abs(G)>.7?f(C,z,.8,2.4,0,1):f(C,z,2.4,.8,0,1)}n.addBox(-4.6,.98,14.8,1.48,1.96,.46,[.52,.5,.46],.5,.24),o.addBox(-4.6,1.98,14.8,1.56,.08,.52,M,.5,.24),U(-4.6+Math.sin(.24)*.25,1.18,14.8+Math.cos(.24)*.25,1.26,1.26,.24,3),f(-4.6,14.8,1.55,.75,0,2.2);const st=(C,z,G,J=!1)=>{const $=Math.cos(G),et=Math.sin(G),tt=(E,K,j)=>[C+E*$+j*et,K,z-E*et+j*$],rt=[.22,.23,.24],ft=[.16,.08,.04];if(J)o.addBox(C,.34,z,.92,.58,.55,rt,.8,G,0,1.45),o.addTube(tt(-.42,.14,-.26),tt(.45,.18,-.26),.02,5,ft),o.addTube(tt(-.42,.58,-.26),tt(.45,.56,-.26),.02,5,ft);else{for(const E of[.46,.72,.94])o.addTube(tt(-.32,E,-.45),tt(.32,E,-.45),.014,5,rt),o.addTube(tt(-.32,E,.45),tt(.32,E,.45),.014,5,rt),o.addTube(tt(-.32,E,-.45),tt(-.32,E,.45),.014,5,rt),o.addTube(tt(.32,E,-.45),tt(.32,E,.45),.014,5,rt);for(const E of[-.3,.3])for(const K of[-.42,.42])o.addTube(tt(E,.06,K),tt(E,.94,K),.016,5,ft),o.addCylinder(...tt(E,0,K),.055,.055,.04,8,x);o.addTube(tt(-.34,1.02,.5),tt(.34,1.02,.5),.025,6,[.42,.1,.08])}v.push({x:C,z,r:.65,minY:0,maxY:1.2})};st(3.4,6.2,.65,!1),st(-5.2,-1.8,-.9,!0);const nt=[[-2.4,8.2],[2.8,10.4],[-3.8,3.2],[5.4,2.2],[-1.2,-6.2],[4.6,-5.8],[12.4,2.5],[13.2,-6.8],[-13.4,5.2],[-12.8,-8.5],[1.8,15.2],[-7.5,13.8],[8.2,11.4],[-6.2,-14.2],[6.4,-13.6]];for(let C=0;C<nt.length;C++){const[z,G]=nt[C],J=b()*Math.PI*2;a.addBox(z,.022,G,.62+b()*.45,.035,.58+b()*.45,[.58,.55,.5],.9,J,.03,.02),C%2===0?n.addBox(z+.52,.16,G-.35,.52,.32,.44,[.32,.22,.13],1.1,J+.6):n.addBox(z-.45,.1,G+.32,.34,.18,.28,[.46,.44,.4],1.2,J+1.1);for(let $=0;$<3;$++){const et=z+(b()-.5)*1.8,tt=G+(b()-.5)*1.8;o.addCylinder(et,0,tt,.035,.035,.12,6,$===0?[.42,.06,.05]:[.22,.24,.26])}}for(const[C,z,G]of[[8.8,8.8,.5],[-8.8,-4.2,-.8],[12.5,11.5,1.2]])o.addCylinder(C,0,z,.28,.3,.82,10,[.1,.16,.16],.9,!0),o.addCylinder(C+.45,.22,z+.25,.22,.22,.06,10,x,.9,!0);n.addBox(-9.15,.72,3.55,.12,1.45,1.15,[.24,.17,.1],.8,.12,0,-.22),n.addBox(9.18,.65,-3.5,.12,1.32,1.25,[.22,.16,.09],.8,-.18,0,.24);const ct=[[-5,21.8],[0,22.8],[5,21.8],[-3.2,25],[3.2,25]];for(const[C,z]of ct){o.addCylinder(C,0,z,.32,.07,.74,8,M,.8,!0),s.addCylinder(C,.74,z,.68,.68,.06,12,[.68,.64,.58],.8,!0),v.push({x:C,z,r:.75,minY:0,maxY:1.4});for(let G=0;G<3;G++){const J=G*2.15+C*.3,$=C+Math.cos(J)*.96,et=z+Math.sin(J)*.96;G===2&&C<0?o.addBox($,.22,et,.42,.06,.42,[.36,.1,.09],.9,J,1.3,.2):(o.addBox($,.44,et,.42,.06,.42,[.38,.11,.1],.9,J),o.addBox($+Math.cos(J)*.18,.68,et+Math.sin(J)*.18,.06,.48,.42,[.38,.11,.1],.9,J),o.addCylinder($,0,et,.035,.035,.44,6,x))}}const ht=Ao(D-.16,P),lt={minX:-18.5,maxX:18.5,minZ:-26.5,maxZ:26.5};function wt(C,z,G=0){const J=C>=-2.35&&C<=-.55&&z>=R-.5&&z<=Z+.5,$=C>=.55&&C<=2.35&&z>=R-.5&&z<=Z+.5;if(J||$){const tt=_t((Z-z)/(Z-R),0,1);return{y:Dt(0,i,tt),surface:"metal"}}const et=Math.abs(C)>=9.6||Math.abs(z)>=18.8;return G>2.6&&et?{y:i,surface:"tile"}:{y:0,surface:"tile"}}function Ct(C,z){return{y:0,nx:0,ny:1,nz:0}}const Mt=[{key:"terrazzo",arrays:t.toArrays(),material:"terrazzo",bakeAlbedo:[.38,.35,.3],castShadow:!0,isFloor:!0},{key:"plaster",arrays:s.toArrays(),material:"plaster",bakeAlbedo:[.4,.33,.28],castShadow:!0},{key:"shutter",arrays:r.toArrays(),material:"shutter",bakeAlbedo:[.28,.3,.32],castShadow:!0},{key:"concrete",arrays:n.toArrays(),material:"concrete",bakeAlbedo:[.32,.3,.27],castShadow:!0},{key:"ceiling",arrays:a.toArrays(),material:"ceiling",bakeAlbedo:[.36,.34,.3],castShadow:!0},{key:"accent",arrays:o.toArrays(),material:"accent",bakeAlbedo:[.16,.22,.22],castShadow:!0,lightmap:!1},{key:"emissive",arrays:l.toArrays(),material:"emissive",bakeAlbedo:[12,6,5.5],emissive:!0,castShadow:!1,lightmap:!1},{key:"palms",arrays:c.toArrays(),material:"palm",foliageCard:"card_palm",bakeAlbedo:[.09,.2,.07],foliage:!0,transmittance:.56,castShadow:!0,lightmap:!1},{key:"ivy",arrays:u.toArrays(),material:"ivy",foliageCard:"card_ivy",bakeAlbedo:[.06,.16,.05],foliage:!0,transmittance:.44,castShadow:!0,lightmap:!1},{key:"signs",arrays:d.toArrays(),decal:!0,decalTex:"signs",decalTransparent:!1,roughness:.36,lightmap:!1},{key:"graffiti",arrays:m.toArrays(),decal:!0,decalTex:"decal_graffiti",decalTransparent:!0,opacity:.9,roughness:.72,lightmap:!1}],L=Re(Mt,e);return{id:"mall",worldSize:64,waterY:P,waterGeo:ht,vistas:eo,meshes:Mt,lmStats:L,navigation:{bounds:lt,getGroundInfo:wt,collide:(C,z,G,J)=>Be(C,z,G,J,p,v,lt)},bakeEnv:{worldSize:64,waterY:P,sunDir:[.58,.45,-.68],sunColor:[24,15.2,7.6],skyZenith:[.18,.36,.74],skyHorizon:[1.15,.78,.44],skyMie:[1,.68,.32],skyScale:.88,probeMin:[-20,.4,-27.5],probeMax:[20,11.2,27.5],probeDims:[24,10,26],previewCam:[0,1.65,17.5],previewLook:[0,3.8,-10],floorClearance:.04,sppFloor:48,sppProbe:64,envFlags:1},skyConfig:{sunDir:[.58,.45,-.68],sunColor:[18.5,11.4,5.4],skyZenith:[.16,.36,.78],skyHorizon:[1.28,.84,.46],skyMie:[1.1,.72,.34],sunDiscColor:[16,10.5,5],skyScale:.96,fogCool:[.022,.032,.04],fogWarm:[.55,.36,.16],fogDensity:.0022,shadowExtent:25,shadowFocusDist:10,volumetricColor:[1.15,.8,.4],volumetricIntensity:.34,ssaoStrength:.94,contrastBoost:.92,exposureBase:.92},floorGridFn:Ct}}function Ao(e,t){const s=[],r=[],n=[],a=[];let o=0;const l=24;s.push(0,t,0),r.push(.32),n.push(0,0);for(let u=0;u<=l;u++){const d=u/l*Math.PI*2;s.push(Math.cos(d)*e,t,Math.sin(d)*e),r.push(.28),n.push(0,0)}for(let u=1;u<=l;u++)a.push(o,o+u+1,o+u);o+=l+2;const c=[[-2.8,8.6,3.2,2.5],[3.6,9.8,2.8,2.1],[-4.2,-4.8,2.6,2.2],[2.8,-6.6,2.9,2.1],[-1.8,12.6,2.6,1.9]];for(const[u,d,m,p]of c){const h=o++;s.push(u,t,d),r.push(.14),n.push(0,0);for(let w=1;w<=4;w++){const i=w/4,g=(1-i)*.14;for(let P=0;P<22;P++){const b=P/22*Math.PI*2,D=.78+.28*Math.sin(b*3+u)*Math.cos(b*2-d);s.push(u+Math.cos(b)*m*i*D,t,d+Math.sin(b)*p*i*D),r.push(g),n.push(0,0)}}for(let w=0;w<22;w++){const i=(w+1)%22;a.push(h,h+1+i,h+1+w)}for(let w=1;w<4;w++){const i=h+1+(w-1)*22,g=h+1+w*22;for(let P=0;P<22;P++){const b=(P+1)%22;a.push(i+P,i+b,g+b),a.push(i+P,g+b,g+P)}}o+=88}return{positions:new Float32Array(s),depths:new Float32Array(r),flows:new Float32Array(n),indices:new Uint32Array(a)}}const oo=[{id:"dancefloor",name:"The Velvet Floor",subtitle:"Honed black marble mirroring the amber onyx bar, chandeliers, and mirror ball",pos:[0,10.2],startY:0,lookAt:[0,2.3,-12]},{id:"bar",name:"Amber Onyx Bar",subtitle:"Backlit veined onyx glowing behind sculpted liquor bottles and hanging stemware",pos:[-5.6,-9.4],startY:0,lookAt:[3.2,2,-14.8]},{id:"alcoves",name:"Crimson Alcoves",subtitle:"Tufted velvet banquettes, brass votives, and draped arched Art Deco cabanas",pos:[-4.4,2.4],startY:0,lookAt:[-12.6,1.8,-3.5]},{id:"cabana",name:"Private Cabana",subtitle:"Inside a gold-leaf Art Deco velvet sanctuary gazing across the empty reflections",pos:[13.5,-.4],startY:.34,lookAt:[-2,2,-.4]},{id:"djstage",name:"DJ Stage",subtitle:"From the vinyl console beneath the rose-magenta Club Velour neon script",pos:[0,13.8],startY:.68,lookAt:[0,2.5,-8]}];function Do(e=640){const t=new pt(!0),s=new pt(!0),r=new pt(!0),n=new pt(!0),a=new pt(!0),o=new pt(!1),l=new pt(!1),c=new pt(!1),u=new pt(!1),d=new pt(!1),m=new pt(!1),p=[],v=[],f=(T,V,H,q,W=0,ot=8)=>{p.push({x0:T-H*.5,x1:T+H*.5,z0:V-q*.5,z1:V+q*.5,minY:W,maxY:ot})},h=5.4,w=.34,i=.68,g=.014,P=Kt(4207),b=[.76,.54,.16],D=[.42,.28,.09],F=[.025,.024,.028],N=[.96,.44,.48],Y=[.78,.34,.38],M=[22,4.4,13.5],x=[12.5,3.8,22],y=[22,12.2,4.2];t.addBox(0,-.15,0,15.4,.3,29,[.32,.3,.34],.36);for(const[T,V,H,q]of[[0,-11.4,12.6,.08],[0,10,12.6,.08],[-6.3,-.7,.08,21.4],[6.3,-.7,.08,21.4],[0,-9.8,9.8,.045],[0,8.4,9.8,.045],[-4.9,-.7,.045,18.2],[4.9,-.7,.045,18.2]])o.addBox(T,.008,V,H,.012,q,b,1);for(const T of[-1,1])n.addBox(T*12.2,w-.17,0,9.6,.34,34.4,[.76,.68,.72],.56),t.addBox(T*7.36,w*.5,0,.24,w,24.4,[.3,.28,.32],.5),o.addBox(T*7.22,w-.02,0,.06,.045,24.4,b,.8),c.addTube([T*7.21,w-.075,-12],[T*7.21,w-.075,12],.018,6,[11,3.6,7]);r.addBox(-17,h*.5,0,.6,h+.6,36.4,[.44,.34,.28],.42),r.addBox(17,h*.5,0,.6,h+.6,36.4,[.44,.34,.28],.42),r.addBox(0,h*.5,-18,34.6,h+.6,.6,[.44,.34,.28],.42),r.addBox(0,h*.5,18,34.6,h+.6,.6,[.44,.34,.28],.42),o.addBox(0,.14,-17.65,34,.24,.06,D,.8),o.addBox(0,.14,17.65,34,.24,.06,D,.8),r.addBox(0,h+.15,0,34.6,.3,36.4,[.36,.28,.24],.38),r.addBox(-11.8,h-.38,0,10.6,.76,35.6,[.42,.33,.27],.4),r.addBox(11.8,h-.38,0,10.6,.76,35.6,[.42,.33,.27],.4),r.addBox(0,h-.38,-14.2,13.4,.76,7.6,[.42,.33,.27],.4),r.addBox(0,h-.38,14.4,13.4,.76,7.2,[.42,.33,.27],.4);for(const T of[-6,-1,4,8.8])r.addBox(0,h-.24,T,13.2,.44,.38,[.38,.3,.25],.5),o.addBox(0,h-.47,T,13.2,.04,.42,b,.8);o.addBox(-6.52,h-.74,.2,.12,.08,21.4,b,.8),o.addBox(6.52,h-.74,.2,.12,.08,21.4,b,.8),o.addBox(0,h-.74,-10.45,13.1,.08,.12,b,.8),o.addBox(0,h-.74,10.85,13.1,.08,.12,b,.8),c.addTube([-6.35,h-.6,-10.2],[-6.35,h-.6,10.6],.046,6,M),c.addTube([6.35,h-.6,-10.2],[6.35,h-.6,10.6],.046,6,M),c.addTube([-6.35,h-.6,-10.2],[6.35,h-.6,-10.2],.046,6,x),c.addTube([-6.35,h-.6,10.6],[6.35,h-.6,10.6],.046,6,x),o.addCylinder(0,h-.22,0,1.35,1.15,.2,20,D,.8,!0),c.addTube([-.9,h-.18,-.9],[.9,h-.18,-.9],.025,6,M),c.addTube([-.9,h-.18,.9],[.9,h-.18,.9],.025,6,x),o.addCylinder(0,4.45,0,.032,.032,.95,8,b,1),u.addFacetedSphere(0,0,0,.56,14,24,[.96,.94,1]);const S=(T,V)=>{const H=h-.15;o.addCylinder(T,H-.85,V,.025,.025,.85,8,b),o.addCylinder(T,H-.92,V,.62,.62,.06,16,b,.8,!0),o.addCylinder(T,H-1.24,V,.42,.42,.05,14,b,.8,!0);for(let q=0;q<8;q++){const W=q/8*Math.PI*2,ot=T+Math.cos(W)*.54,st=V+Math.sin(W)*.54;o.addTube([ot,H-.92,st],[ot,H-1.15,st],.012,4,b),c.addCylinder(ot,H-1.3,st,.042,.042,.24,6,[13.5,8.4,3.6],1,!0)}c.addFacetedSphere(T,H-1.44,V,.12,6,10,[14.5,9.2,4.2])};S(-4,-5.8),S(4,-5.8),S(-4,5.2),S(4,5.2);for(const[T,V]of[[-6.55,-8.8],[6.55,-8.8],[-6.55,8.8],[6.55,8.8]]){t.addBox(T,.24,V,1.12,.48,1.12,[.24,.22,.26],.6),o.addBox(T,.51,V,1.18,.06,1.18,b,.8),r.addCylinder(T,.54,V,.44,.42,h-1.28,16,[.54,.42,.34],.55),o.addCylinder(T,h-.78,V,.46,.56,.18,16,b,.7,!0);const H=T<0?T+.47:T-.47;o.addBox(H,1.72,V,.1,.08,.18,b),o.addBox(H,3.32,V,.1,.08,.18,b),c.addBox(H,2.52,V,.07,1.5,.1,y),v.push({x:T,z:V,r:.62,minY:0,maxY:h})}const k=-13.3;r.addBox(0,.52,k,11.4,1.04,.96,[.46,.34,.26],.55);for(let T=-5.4;T<=5.4;T+=.45)o.addBox(T,.52,k+.49,.032,.96,.03,D);t.addBox(0,1.09,k+.12,11.9,.11,1.26,[.34,.31,.36],.55),o.addTube([-5.85,.22,k+.68],[5.85,.22,k+.68],.026,8,b);for(let T=-5.2;T<=5.2;T+=1.73)o.addTube([T,.22,k+.48],[T,.22,k+.68],.018,6,b),o.addTube([T,0,k+.68],[T,.22,k+.68],.018,6,b);c.addTube([-5.75,1.01,k+.62],[5.75,1.01,k+.62],.02,6,y),f(0,k-.8,12.2,3,0,3),o.addBox(0,2.25,-17.28,10.2,2.75,.16,D,.5),d.addQuadUV([-4.95,.96,-17.16],[4.95,.96,-17.16],[4.95,3.52,-17.16],[-4.95,3.52,-17.16],0,0,1,1,[1,.92,.8]),c.addBox(0,2.24,-17.22,9.6,2.35,.03,[8.5,4.6,1.4]),r.addBox(0,.48,-16.85,10.6,.96,.82,[.38,.28,.22],.5),t.addBox(0,.98,-16.82,10.8,.06,.88,[.3,.28,.32],.5);const A=[[.18,.06,.015],[.03,.12,.045],[.16,.018,.03],[.06,.04,.025],[.24,.14,.035],[.1,.12,.14]];for(let T=0;T<3;T++){const V=1.32+T*.68;o.addBox(0,V,-16.72,9.6,.042,.44,b,.9);for(const q of[-4.4,-1.5,1.5,4.4])o.addTube([q,.98,-16.54],[q,3.6,-16.54],.015,6,D);const H=19;for(let q=0;q<H;q++){const W=-4.5+q*.5+(P()-.5)*.1,ot=-16.68+(P()-.5)*.16,st=.038+P()*.018,nt=.16+P()*.11,ct=.07+P()*.07,ht=A[(q+T*2)%A.length];l.addBottle(W,V+.022,ot,st,nt,ct,ht),o.addCylinder(W,V+.022+nt+.055+ct,ot,st*.34,st*.34,.022,6,b)}}r.addBox(0,3.92,k-.15,12.2,.44,1.85,[.4,.3,.24],.45),o.addBox(0,3.69,k-.15,12.3,.045,1.9,b),c.addTube([-5.8,3.67,k+.68],[5.8,3.67,k+.68],.026,6,y);for(let T=-4.6;T<=4.6;T+=.44)o.addTube([T,3.68,k-.55],[T,3.45,k-.55],.008,4,b),l.addCylinder(T,3.3,k-.55,.055,.008,.1,8,[.42,.44,.48]),l.addCylinder(T,3.4,k-.55,.008,.008,.07,6,[.42,.44,.48]);for(const[T,V]of[[-3.4,k+.18],[-.4,k+.22],[2.8,k+.15],[4.4,k+.2]])o.addCylinder(T,1.15,V,.048,.042,.07,8,b,1,!0),c.addCylinder(T,1.22,V,.024,.024,.06,6,[14,7.6,2.2],1,!0),l.addCylinder(T+.24,1.15,V-.08,.036,.008,.012,8,[.38,.4,.44],1,!0),l.addCylinder(T+.24,1.16,V-.08,.007,.007,.1,6,[.38,.4,.44]),l.addCylinder(T+.24,1.26,V-.08,.012,.042,.09,8,[.28,.06,.08]);o.addCylinder(-1.4,1.15,k-.1,.042,.036,.21,10,b,1,!0),o.addCylinder(1.2,1.15,k-.08,.1,.125,.22,12,b,1,!0),l.addBottle(1.2,1.24,k-.08,.042,.18,.11,[.04,.13,.05]);for(let T=0;T<7;T++){const V=-4.5+T*1.5,H=k+1.22+(T%2===0?.04:-.03),q=(T%3-1)*.16;o.addCylinder(V,0,H,.24,.22,.035,14,b,.8,!0),o.addCylinder(V,.035,H,.042,.034,.72,10,b,.8);for(let ct=0;ct<10;ct++){const ht=ct/10*Math.PI*2,lt=(ct+1)/10*Math.PI*2;o.addTube([V+Math.cos(ht)*.2,.28,H+Math.sin(ht)*.2],[V+Math.cos(lt)*.2,.28,H+Math.sin(lt)*.2],.012,4,b)}o.addCylinder(V,.73,H,.235,.235,.03,14,b,.8,!0),s.addCylinder(V,.76,H,.23,.225,.1,14,N,1,!0);const W=Math.cos(q),ot=Math.sin(q),st=ot*.21,nt=W*.21;o.addTube([V+st-W*.12,.76,H+nt+ot*.12],[V+st-W*.12,1.06,H+nt+ot*.12],.014,5,b),o.addTube([V+st+W*.12,.76,H+nt-ot*.12],[V+st+W*.12,1.06,H+nt-ot*.12],.014,5,b),s.addBox(V+st,1.04,H+nt,.42,.22,.08,N,1,q),v.push({x:V,z:H,r:.34,minY:0,maxY:1.2})}for(const T of[-7.6,7.6])o.addBox(T,2.35,-17.64,2.68,2.68,.1,D),a.addQuadUV([T-1.24,1.11,-17.56],[T+1.24,1.11,-17.56],[T+1.24,3.59,-17.56],[T-1.24,3.59,-17.56],0,0,1,1,[.95,.9,.82]);const O=[-7.8,-.4,7];for(const T of[-1,1]){const V=-T,H=T*11.8;c.addTube([T*9.5,h-.84,-10.8],[T*9.5,h-.84,10.4],.036,6,M);for(const q of[-11.8,-10,10,11.8]){const W=T*7.55;o.addCylinder(W,w,q,.15,.13,.04,10,b,1,!0),o.addCylinder(W,w+.04,q,.026,.026,.88,8,b),o.addFacetedSphere(W,w+.95,q,.045,6,8,b)}s.addTube([T*7.55,w+.84,10],[T*7.55,w+.62,10.9],.025,6,N),s.addTube([T*7.55,w+.62,10.9],[T*7.55,w+.84,11.8],.025,6,N);for(let q=0;q<O.length;q++){const W=O[q];r.addArchWall(H,w,W,7.2,h-w-.72,.56,3.7,2.35,1.25,Math.PI*.5,[.54,.42,.34],.45,!1,14),r.addBox(T*14.4,(h+w)*.5,W-3.6,5.2,h-w,.42,[.46,.35,.28],.45),f(T*14.4,W-3.6,5.2,.55,0,h),f(H,W-2.75,.65,1.75,0,h),f(H,W+2.75,.65,1.75,0,h),s.addDrapedCurtain(H+V*.36,W-2.02,H+V*.36,W-1.05,h-.95,w+.02,7,.075,N,.85),s.addDrapedCurtain(H+V*.36,W+1.05,H+V*.36,W+2.02,h-.95,w+.02,7,.075,N,.85),o.addBox(H+V*.4,w+1.42,W-1.56,.14,.06,.44,b),o.addBox(H+V*.4,w+1.42,W+1.56,.14,.06,.44,b);const ot=T*15.1;r.addBox(ot,w+.1,W,2.3,.2,3.9,[.36,.26,.2],.6),s.addBox(ot,w+.34,W,2.15,.32,3.7,N,.85),s.addBox(T*16.2,w+.96,W,.46,.96,3.8,Y,.85),s.addCylinder(ot+V*.12,w+.5,W-1.45,.15,.15,.68,10,[.68,.08,.12],1,!0),s.addCylinder(ot+V*.12,w+.5,W+1.45,.15,.15,.68,10,[.68,.08,.12],1,!0);const st=T*16.64;o.addBox(st,w+2.28,W,.08,1.88,2.38,D),T===-1?a.addQuadUV([st+.06,w+1.4,W+1.12],[st+.06,w+1.4,W-1.12],[st+.06,w+3.16,W-1.12],[st+.06,w+3.16,W+1.12],0,0,1,1,[.95,.9,.82]):a.addQuadUV([st-.06,w+1.4,W-1.12],[st-.06,w+1.4,W+1.12],[st-.06,w+3.16,W+1.12],[st-.06,w+3.16,W-1.12],0,0,1,1,[.95,.9,.82]),c.addTube([T*16.52,w+3.45,W-1.45],[T*16.52,w+3.45,W+1.45],.03,6,q===1?y:M),f(ot,W,2.35,3.85,0,1.6);const nt=T*9.45,ct=T===-1?Math.PI*.42:-Math.PI*.58,ht=T===-1?Math.PI*1.58:Math.PI*.58;s.addCurvedBanquette(nt,w,W,1.12,1.88,.48,1.24,ct,ht,16,N,.95),s.addBox(nt+T*1.4,w+.64,W-.58,.24,.34,.34,[.3,.03,.08],1,.4,.2,.15*T),s.addBox(nt+T*1.4,w+.64,W+.58,.24,.34,.34,[.3,.03,.08],1,-.35,-.18,.15*T);const lt=nt+V*.22;o.addCylinder(lt,w,W,.3,.09,.6,14,b,.8,!0),o.addCylinder(lt,w+.58,W,.68,.68,.032,16,b,.8,!0),t.addCylinder(lt,w+.6,W,.65,.65,.035,16,[.34,.32,.36],.8,!0),o.addCylinder(lt,w+.635,W,.052,.044,.08,10,b,1,!0),c.addCylinder(lt,w+.7,W,.028,.028,.075,8,[14,7.6,2.2],1,!0),o.addCylinder(lt+V*.26,w+.635,W-.22,.085,.11,.19,10,b,1,!0),l.addBottle(lt+V*.26,w+.71,W-.22,.038,.15,.09,[.04,.13,.05]),l.addCylinder(lt-V*.22,w+.635,W+.24,.034,.008,.012,8,[.4,.42,.46],1,!0),l.addCylinder(lt-V*.22,w+.645,W+.24,.007,.007,.095,6,[.4,.42,.46]),l.addCylinder(lt-V*.22,w+.74,W+.24,.012,.038,.08,8,[.26,.05,.07]),v.push({x:lt,z:W,r:.72,minY:0,maxY:1.4})}}const X=14.4;n.addBox(0,i-.34,X,12.6,i,6.4,[.76,.68,.72],.55),t.addBox(0,i*.25,X-3.45,5.2,i*.5,.68,[.32,.3,.34],.5),o.addBox(0,i-.02,X-3.16,12.6,.045,.08,b),c.addTube([-6.2,i-.08,X-3.18],[6.2,i-.08,X-3.18],.022,6,x),r.addBox(0,i+.58,X-1.35,3.8,1.16,1.02,[.46,.34,.26],.55),t.addBox(0,i+1.18,X-1.35,3.96,.07,1.12,[.28,.26,.3],.6),o.addBox(0,i+.58,X-1.88,3.84,.05,.05,b),c.addBox(0,i+.84,X-1.88,2.8,.05,.04,M);for(const T of[-.95,.95])o.addBox(T,i+1.24,X-1.35,.54,.06,.44,F),o.addCylinder(T-.04,i+1.27,X-1.35,.17,.17,.025,16,F,1,!0),o.addCylinder(T-.04,i+1.296,X-1.35,.048,.048,.008,10,[.65,.12,.16],1,!0),o.addTube([T+.18,i+1.3,X-1.5],[T+.09,i+1.31,X-1.24],.008,5,b);o.addBox(0,i+1.25,X-1.35,.68,.07,.48,F),c.addBox(-.14,i+1.295,X-1.35,.06,.015,.28,[3,12,10.5]),c.addBox(0,i+1.295,X-1.35,.06,.015,.28,M),c.addBox(.14,i+1.295,X-1.35,.06,.015,.28,y);for(const T of[-3.4,3.4]){r.addBox(T,i+.85,X-1.15,1.05,1.7,.85,[.16,.14,.15],.6,T<0?.22:-.22);const V=T<0?.22:-.22,H=T-Math.sin(V)*.44,q=X-1.15-Math.cos(V)*.44;o.addBox(H,i+.56,q,.56,.56,.04,D,1,V),o.addBox(H,i+1.24,q,.44,.44,.04,b,1,V),f(T,X-1.15,1.15,.95,0,3)}f(0,X-1.35,4,1.25,0,2.5);for(const T of[-4.6,4.6])o.addBox(T,i+2.15,17.64,2.55,2.55,.1,D),a.addQuadUV([T+1.18,i+.98,17.56],[T-1.18,i+.98,17.56],[T-1.18,i+3.32,17.56],[T+1.18,i+3.32,17.56],0,0,1,1,[.95,.9,.82]);m.addQuadUV([2.85,i+1.35,17.48],[-2.85,i+1.35,17.48],[-2.85,i+3.55,17.48],[2.85,i+3.55,17.48],0,0,1,1,[1,.95,.98]),c.addTube([-2.3,i+2.45,17.56],[2.3,i+2.45,17.56],.055,6,M);const Q=zo(g),U={minX:-16.2,maxX:16.2,minZ:-17,maxZ:17};function _(T,V){return Math.abs(T)>=7.25?{y:w,surface:"carpet"}:V>=11.2&&Math.abs(T)<=6.3?{y:i,surface:"carpet"}:V>=10.6&&V<11.2&&Math.abs(T)<=2.6?{y:i*.5,surface:"marble"}:{y:0,surface:"marble"}}function Z(){return{y:0,nx:0,ny:1,nz:0}}const R=[{key:"marble",arrays:t.toArrays(),material:"marble",bakeAlbedo:[.1,.09,.11],castShadow:!0,isFloor:!0},{key:"velvet",arrays:s.toArrays(),material:"velvet",bakeAlbedo:[.34,.05,.07],castShadow:!0},{key:"walnut",arrays:r.toArrays(),material:"walnut",bakeAlbedo:[.18,.11,.08],castShadow:!0},{key:"carpet",arrays:n.toArrays(),material:"carpet",bakeAlbedo:[.22,.07,.1],castShadow:!0,isFloor:!0},{key:"deco_mural",arrays:a.toArrays(),material:"deco_mural",bakeAlbedo:[.28,.2,.1],castShadow:!1},{key:"brass",arrays:o.toArrays(),material:"brass",bakeAlbedo:[.55,.38,.14],castShadow:!0,lightmap:!1},{key:"bottle",arrays:l.toArrays(),material:"bottle",bakeAlbedo:[.16,.12,.08],castShadow:!1,lightmap:!1},{key:"emissive",arrays:c.toArrays(),material:"emissive",bakeAlbedo:[12,5,8],emissive:!0,castShadow:!1,lightmap:!1},{key:"mirrorball",arrays:u.toArrays(),material:"mirrorball",bakeAlbedo:[.85,.85,.9],castShadow:!1,dynamicSpinPos:[0,4.45,0],lightmap:!1},{key:"onyxPanel",arrays:d.toArrays(),emissiveTex:"onyx",gain:2.35,blackKey:!1,lightmap:!1},{key:"neonSign",arrays:m.toArrays(),emissiveTex:"neon_script",gain:4.8,blackKey:!0,lightmap:!1}],I=Re(R,e);return{id:"club",worldSize:40,waterY:g,waterGeo:Q,isMirrorFloor:!0,vistas:oo,meshes:R,lmStats:I,navigation:{bounds:U,getGroundInfo:_,collide:(T,V,H,q)=>Be(T,V,H,q,p,v,U)},bakeEnv:{worldSize:40,waterY:g,sunDir:[0,1,0],sunColor:[0,0,0],skyZenith:[0,0,0],skyHorizon:[0,0,0],skyMie:[0,0,0],skyScale:0,probeMin:[-16.6,.4,-17.4],probeMax:[16.6,5.2,17.4],probeDims:[24,8,24],previewCam:[0,1.65,10.2],previewLook:[0,2.3,-12],floorClearance:.04,sppFloor:56,sppProbe:72,envFlags:1},skyConfig:{sunDir:[.16,.95,-.26],sunColor:[1.15,.52,.85],skyZenith:[.015,.008,.022],skyHorizon:[.032,.012,.032],skyMie:[.045,.015,.04],sunDiscColor:[0,0,0],skyScale:.16,fogCool:[.01,.004,.016],fogWarm:[.04,.014,.026],fogDensity:.0024,shadowExtent:18,shadowFocusDist:4,volumetricColor:[.85,.3,.56],volumetricIntensity:.08,ssaoStrength:.9,contrastBoost:.88,exposureBase:.94,indoorClubLights:!0},floorGridFn:Z}}function zo(e){const t=new Float32Array([-7.1,e,-13.1,7.1,e,-13.1,7.1,e,11.6,-7.1,e,11.6]),s=new Float32Array([.45,.45,.45,.45]),r=new Float32Array([0,0,0,0,0,0,0,0]),n=new Uint32Array([0,2,1,0,3,2]);return{positions:t,depths:s,flows:r,indices:n}}const so=[{id:"aldwych",name:"Aldwych Street",subtitle:"Wet granite cobbles, broken Victorian facades, and St. Jude's framed against smoky St. Paul's",pos:[.4,19.5],startY:0,lookAt:[-.4,3.6,-16]},{id:"church",name:"St. Jude's Ruin",subtitle:"Smoky golden sunrise pouring through roofless Gothic limestone lancet arches",pos:[-1.2,-9.8],startY:0,lookAt:[0,5,-23.5]},{id:"kiosk",name:"The Red Kiosk",subtitle:"An intact K6 telephone box, A.R.P. sandbag shelter, and rainwater puddle",pos:[3.2,11.2],startY:0,lookAt:[-5.6,1.8,5.2]},{id:"hearth",name:"Ember Hearth",subtitle:"Smoldering charred timber and glowing coals warming soot-blackened Victorian masonry",pos:[1.8,-1],startY:0,lookAt:[8.8,1.4,-5.8]},{id:"rubble",name:"High Rubble Rise",subtitle:"Atop the fallen brick embankment overlooking the quiet dawn streetscape",pos:[-6.8,-1.8],startY:1.55,lookAt:[2.5,2.8,12]}];function Ro(e,t,s,r,n,a,o,l=0){const c=Math.cos(l),u=Math.sin(l),d=(v,f,h)=>[n+v*c+h*u,a+f,o-v*u+h*c],m=[.44,.011,.011],p=[.014,.015,.018];t.addBox(...d(0,.06,0),1.08,.12,1.08,[.34,.33,.31],.8,l),s.addBox(...d(0,1.15,0),.72,2.02,.72,p,1,l),e.addBox(...d(0,1.16,-.45),.94,2.12,.08,m,.8,l);for(const v of[-.43,.43])for(const f of[-.43,.43])e.addBox(...d(v,1.18,f),.11,2.14,.11,m,.8,l);e.addBox(...d(0,.28,.44),.86,.36,.07,m,.8,l),e.addBox(...d(-.44,.28,0),.07,.36,.86,m,.8,l),e.addBox(...d(.44,.28,0),.07,.36,.86,m,.8,l),e.addWindowMullionGrid(...d(0,.46,.45),.78,1.56,.024,3,6,l,m,0),e.addWindowMullionGrid(...d(-.45,.46,0),.78,1.56,.024,3,6,l+Math.PI*.5,m,0),e.addWindowMullionGrid(...d(.45,.46,0),.78,1.56,.024,3,6,l-Math.PI*.5,m,0),e.addBox(...d(0,2.18,0),.98,.24,.98,m,.8,l),r.addBox(...d(0,2.18,.495),.66,.11,.02,[2.8,2.5,1.9],.8,l),r.addBox(...d(.495,2.18,0),.02,.11,.66,[2.8,2.5,1.9],.8,l),e.addBox(...d(0,2.34,0),1.04,.09,1.04,m,.8,l),e.addBox(...d(0,2.44,0),.92,.13,.92,m,.8,l),e.addBox(...d(0,2.54,0),.74,.1,.74,m,.8,l),e.addBox(...d(0,2.61,0),.52,.06,.52,m,.8,l)}function Jt(e,t,s,r,n=.06,a=.08,o=!1){const l=[.02,.022,.025],c=.95;e.addCylinder(s,0,r,.16,.1,c,8,l,.8,!0),e.addCylinder(s,c,r,.13,.08,.18,8,l,.8,!0);const u=[s+n*3.8,4.35,r+a*3.8];e.addTube([s,c,r],u,.055,8,l);const d=3.58,m=s+n*2.95,p=r+a*2.95;e.addTube([m-.36,d,p],[m+.36,d,p],.022,6,l),e.addCylinder(u[0],u[1]-.06,u[2],.1,.18,.1,6,l,.8,!0);for(let v=0;v<6;v++){const f=v/6*Math.PI*2;e.addTube([u[0]+Math.cos(f)*.17,u[1]+.04,u[2]+Math.sin(f)*.17],[u[0]+Math.cos(f)*.24,u[1]+.44,u[2]+Math.sin(f)*.24],.012,4,l)}return e.addCylinder(u[0],u[1]+.44,u[2],.26,.04,.24,6,l,.8,!0),o&&t.addFacetedSphere(u[0],u[1]+.22,u[2],.08,6,8,[9.5,5.2,1.8]),u}function ce(e,t,s,r=.65,n=10){const a=[.015,.016,.018];let o=t;for(let l=1;l<=n;l++){const c=l/n,u=Math.sin(c*Math.PI)*r,d=[Dt(t[0],s[0],c),Dt(t[1],s[1],c)-u,Dt(t[2],s[2],c)];e.addTube(o,d,.012,4,a),o=d}}function Bo(e=640){const t=new pt(!0),s=new pt(!0),r=new pt(!0),n=new pt(!0),a=new pt(!0),o=new pt(!0),l=new pt(!1),c=new pt(!1),u=new pt(!1),d=new pt(!1),m=new pt(!1),p=[],v=[],f=[],h=(R,I,T,V,H=0,q=16)=>{p.push({x0:R-T*.5,x1:R+T*.5,z0:I-V*.5,z1:I+V*.5,minY:H,maxY:q})},w=.018,i=Kt(1940),g=[.022,.017,.013],P=[.02,.022,.026];for(let H=0;H<36;H++){const q=H/36,W=(H+1)/36,ot=-Math.PI*.5+(q-.5)*Math.PI*2,st=-Math.PI*.5+(W-.5)*Math.PI*2,nt=[Math.cos(ot)*52,-2.5,Math.sin(ot)*52],ct=[Math.cos(st)*52,-2.5,Math.sin(st)*52],ht=[Math.cos(st)*52,26,Math.sin(st)*52],lt=[Math.cos(ot)*52,26,Math.sin(ot)*52],wt=q*2-.5,Ct=W*2-.5;m.addQuadUV(nt,ct,ht,lt,wt,0,Ct,1,[.95,.88,.8])}t.addBox(0,-.15,4,38,.3,60,[.78,.78,.82],.44),r.addBox(-11.5,.07,4,11.4,.14,54,[.62,.6,.58],.44),r.addBox(11.5,.07,4,11.4,.14,54,[.62,.6,.58],.44),r.addBox(-5.82,.08,4,.26,.16,52,[.54,.52,.5],.7),r.addBox(5.82,.08,4,.26,.16,52,[.54,.52,.5],.7),r.addArchWall(-4.6,0,-24.5,4.6,13,1.05,2.7,1.6,6.2,0,[.76,.73,.68],.34,!0,14),r.addArchWall(0,0,-24.5,5.2,14.6,1.05,3.2,1.8,7.6,0,[.78,.75,.7],.34,!0,14),r.addArchWall(4.6,0,-24.5,4.6,13,1.05,2.7,1.6,6.2,0,[.76,.73,.68],.34,!0,14);for(const R of[-7.4,-2.55,2.55,7.4])r.addBox(R,2.8,-24.4,.95,5.6,1.85,[.68,.65,.6],.38),r.addBox(R,7.4,-24.45,.78,4.6,1.55,[.68,.65,.6],.38),Math.abs(R)>5&&r.addBox(R,11.2,-24.5,1.25,3.4,1.35,[.64,.61,.57],.38);l.addWindowMullionGrid(-4.6,1.5,-24.5,2.45,5.2,.055,2,4,0,[.16,.15,.14],701),l.addWindowMullionGrid(0,1.7,-24.5,2.95,6.4,.06,3,5,0,[.16,.15,.14],702),l.addWindowMullionGrid(4.6,1.5,-24.5,2.45,5.2,.055,2,4,0,[.16,.15,.14],703),h(0,-24.5,16.5,1.6,0,15);for(const R of[-1,1]){const I=R*7.6;r.addArchWall(I,0,-21.2,5.6,10.4,.95,3.2,1.5,4.8,Math.PI*.5,[.72,.69,.65],.36,!0,12),r.addArchWall(I,0,-15.8,5.4,8.4,.95,3,1.4,4,Math.PI*.5,[.68,.65,.62],.36,!0,12),r.addMoldedColumn(I-R*.35,0,-18.5,.36,7.6,[.66,.63,.59],[.58,.55,.52],8),h(I,-18.5,1.3,11.5,0,12)}l.addTube([-7.4,8.8,-21],[1.4,1.1,-22.2],.16,6,g),l.addTube([7.4,7.4,-16.8],[.6,.22,-18.4],.15,6,g),l.addTube([-7.2,7.6,-15.5],[-2.2,9,-15.5],.14,6,g),l.addTube([7.2,8.4,-20.5],[3.6,9.6,-21.2],.13,6,g),r.addBox(0,.16,-22.3,4.6,.32,2.2,[.62,.59,.54],.5),r.addBox(0,.64,-22.5,3.2,.84,1.15,[.7,.67,.62],.5),h(0,-22.4,3.6,1.6,0,2);for(const[R,I,T,V]of[[-3.6,-19.2,.12,!1],[-3.8,-16.8,-.25,!0],[3.8,-19.8,-.18,!1]]){const H=[.055,.036,.022];V?(l.addBox(R,.28,I,2.6,.1,.45,H,.8,T,1.1,.1),l.addBox(R,.54,I+.2,2.6,.48,.08,H,.8,T,1.1,.1)):(l.addBox(R,.44,I,2.7,.08,.44,H,.8,T),l.addBox(R,.78,I+.18,2.7,.58,.08,H,.8,T),l.addBox(R-1.25,.44,I,.1,.88,.48,H,.8,T),l.addBox(R+1.25,.44,I,.1,.88,.48,H,.8,T))}const b=[[-9.5,8.2,3,2,!0],[-1,8.4,2,3,!1],[7.6,8.4,3,3,!0],[16.4,8.8,3,2,!1]],D=[[.02,.52,.48,.98],[.52,.52,.98,.98],[.02,.02,.48,.48],[.52,.02,.98,.48]],F=(R,I,T,V,H,q,W)=>{const[ot,st,nt,ct]=D[W],ht=Math.cos(q),lt=Math.sin(q),wt=V*.5,Ct=H*.5,Mt=(L,C,z)=>[R+L*ht+z*lt,I+C,T-L*lt+z*ht];d.addQuadUV(Mt(-wt,-Ct,0),Mt(wt,-Ct,0),Mt(wt,Ct,0),Mt(-wt,Ct,0),ot,st,nt,ct,[.92,.9,.86])};for(const R of[-1,1]){const I=R*9.4,T=R*16.5,V=R===-1?Math.PI*.5:-Math.PI*.5;for(let H=0;H<b.length;H++){const[q,W,ot,st,nt]=b[H],ct=Math.max(ot,st)*3.45,ht=[.78-H*.03,.72-H*.03,.68-H*.02];s.addBox(R*13,ct*.44,q-W*.5,7.2,ct*.88,.52,[.68,.62,.58],.42),s.addBox(R*13,ct*.4,q+W*.5,7.2,ct*.8,.52,[.66,.6,.56],.42),s.addBox(T,ct*.36,q,.65,ct*.72,W,[.64,.58,.54],.42),n.addBox(T-R*.36,4.8,q,.08,4.6,W-.6,[.82,.78,.74],.42),n.addBox(R*12.6,5.2,q-W*.5+.3,6.2,3.2,.08,[.8,.76,.72],.42);const lt=ct*.86;s.addBox(R*12.6,lt+1.1,q-W*.48,1.15,2.2,.82,[.66,.58,.54],.5),r.addBox(R*12.6,lt+2.25,q-W*.48,1.28,.16,.95,[.62,.59,.55],.6);for(const L of[-.3,0,.3])s.addCylinder(R*12.6+L,lt+2.33,q-W*.48,.11,.09,.52,8,[.46,.22,.14],.9,!0);const wt=I-R*.4;c.addTube([wt,.15,q-W*.48],[wt,ct*.72,q-W*.48],.052,6,P),c.addBox(wt,ct*.72,q-W*.48,.22,.24,.24,P);const Ct=R===1&&H===0,Mt=R===-1&&H===1;if(Ct||Mt){s.addBox(I,3.6,q-W*.38,.75,7.2,2.1,ht,.42),s.addBox(I,2.4,q+W*.38,.75,4.8,2,ht,.42),n.addBox(R*12.8,4.9,q+W*.5-.3,5.8,3,.08,[.8,.76,.72],.42);for(let L=0;L<7;L++){const C=q-2.8+L*.95,z=2.6+i()*3.2;l.addTube([I,3.55,C],[I+R*z,3.55-i()*1.1,C+(i()-.5)*.5],.1,6,g),L%2===0&&l.addTube([I+R*.4,6.4,C],[I+R*4.8,4.8+i()*1.4,C],.11,6,g)}Mt&&c.addBox(I+R*1.8,4.25,q+1.2,1.35,1.1,.06,P,1,.3,.18,.14),h(I+R*2.2,q,4.5,W,0,12)}else{s.addArchWall(I,0,q-W*.24,W*.48,3.6,.74,2.2,2.1,.85,Math.PI*.5,ht,.42,!1,10),s.addArchWall(I,0,q+W*.24,W*.48,3.6,.74,2.2,2.1,.85,Math.PI*.5,ht,.42,!1,10),r.addBox(I-R*.1,3.62,q,.94,.28,W+.12,[.7,.67,.62],.55),s.addArchWall(I,3.7,q-W*.24,W*.48,3.4,.7,1.55,1.9,.65,Math.PI*.5,ht,.42,!1,8),s.addArchWall(I,3.7,q+W*.24,W*.48,3.4,.7,1.55,1.9,.65,Math.PI*.5,ht,.42,!1,8),r.addBox(I-R*.1,7.12,q,.92,.24,W+.1,[.66,.63,.58],.55),l.addWindowMullionGrid(I,3.85,q-W*.24,1.48,2.35,.036,3,4,V,g,800+H*17+(R>0?50:0)),l.addWindowMullionGrid(I,3.85,q+W*.24,1.48,2.35,.036,3,4,V,g,811+H*19+(R>0?50:0)),l.addWindowMullionGrid(I,.2,q-W*.24,2.12,2.55,.04,3,4,V,g,823+H*23),ot>=3&&(s.addArchWall(I,7.2,q-W*.24,W*.48,3.2,.64,1.45,1.7,.6,Math.PI*.5,ht,.42,!1,8),l.addWindowMullionGrid(I,7.35,q-W*.24,1.38,2.1,.032,2,3,V,g,850+H*11)),st>=3&&!nt&&s.addArchWall(I,7.2,q+W*.24,W*.48,2.8,.64,1.45,1.5,.55,Math.PI*.5,ht,.42,!1,8);for(let C=0;C<5;C++){const z=q-W*.38+C*(W*.19),G=7.3+(C%2===0?2.6:1.1);l.addTube([I,G,z],[I+R*4.5,G+1.8-i()*1.2,z+(i()-.5)*.4],.09,6,g)}R===-1&&H===2?F(I+.56,3.55,q,3.8,1.05,V,1):R===1&&H===2?F(I-.56,3.55,q,3.6,1.05,V,2):R===-1&&H===3&&F(I+.52,2.95,q-1.5,1.35,1.25,V,0);const L=I-R*1.05;c.addTube([L,.16,q-W*.44],[L,.16,q+W*.44],.022,6,P),c.addTube([L,1.04,q-W*.44],[L,1.04,q+W*.44],.024,6,P);for(let C=q-W*.42;C<=q+W*.42;C+=.28){const z=(Math.round(C*3)+H)%11===0?.14:0;c.addTube([L,.14,C],[L+z,1.12,C],.012,4,P)}h(I,q,1.3,W,0,14)}}}a.addRubbleMound(0,0,26.2,9.5,4.2,2.3,1941,[.8,.75,.72],.5),s.addArchWall(-6.5,0,26.5,9,9.2,.9,3,2.5,1.2,0,[.7,.64,.6],.4),s.addArchWall(6.5,0,26.5,9,8,.9,3,2.2,1.1,0,[.68,.62,.58],.4);const N=[{cx:-6.8,cz:-1.8,rx:4.4,rz:4.6,h:1.65,seed:101,walkable:!0},{cx:6.9,cz:-8.6,rx:3.4,rz:3.6,h:1.25,seed:202,walkable:!0},{cx:-5.8,cz:-13.2,rx:3.2,rz:3,h:1.15,seed:303,walkable:!0},{cx:5.8,cz:4.4,rx:2.9,rz:3.2,h:1.05,seed:404,walkable:!0},{cx:-6.4,cz:13.8,rx:3.2,rz:2.8,h:.95,seed:505,walkable:!0}];for(const R of N)a.addRubbleMound(R.cx,0,R.cz,R.rx,R.rz,R.h,R.seed,[.86,.82,.78],.54),f.push(R);for(let R=0;R<58;R++){const I=(i()<.5?-1:1)*(3.2+i()*4.8),T=-20+i()*40;if(R%3===0)l.addBox(I,.025,T,.34+i()*.25,.03,.24+i()*.22,[.055,.06,.072],1,i()*3.14);else{const V=.1+i()*.22;a.addBox(I,V*.5,T,.24+i()*.34,V,.2+i()*.3,[.78,.73,.68],.9,i()*3.14)}}const Y=(R,I,T,V,H=0)=>{o.addBox(R,V*.5+.14,I,T,V,.82,[.84,.78,.66],.95,H),o.addBox(R,V+.26,I,T*.88,.24,.62,[.8,.74,.62],.95,H),Math.abs(H)>.7?h(R,I,.95,T,0,V+.6):h(R,I,T,.95,0,V+.6)};Y(-6.5,8.6,3.8,1.15,Math.PI*.5),Y(6.8,-4.6,3.6,1.15,Math.PI*.5),Y(6.5,11.4,3.4,1.05,Math.PI*.5),Y(-4.2,-20.5,2.6,.95,.18),c.addCorrugatedSheet(7.4,.82,11.4,2.2,1.65,10,.035,[.16,.17,.18],Math.PI*.5,.38,0),F(-6.05,1.62,8.6,.82,.82,Math.PI*.5,0),Ro(c,r,l,u,-5.6,.14,5.2,Math.PI*.44),h(-5.6,5.2,1.18,1.18,0,2.8);const M=Jt(c,u,-5.6,13.8,.06,-.05,!1),x=Jt(c,u,5.6,15.2,-.1,.06,!0),y=Jt(c,u,5.6,1.6,.07,.04,!1),S=Jt(c,u,-5.6,-7.8,.14,-.08,!1);Jt(c,u,5.6,-13.4,-.08,.09,!1);for(const[R,I]of[[-5.6,13.8],[5.6,15.2],[5.6,1.6],[-5.6,-7.8],[5.6,-13.4]])v.push({x:R,z:I,r:.28,minY:0,maxY:4.5});ce(c,[M[0],M[1]-.1,M[2]],[x[0],x[1]-.1,x[2]],1.35,12),ce(c,[-8.9,6.8,7.6],[8.9,6.4,3.2],1.65,14),ce(c,[y[0],y[1]-.1,y[2]],[S[0],S[1]-.1,S[2]],1.95,14),ce(c,[8.9,5.2,-4.5],[4.2,.04,-3.2],.95,10);for(const[R,I]of[[-5.5,9.5],[-5.5,2.2],[5.5,8.2],[5.5,-6.2]])c.addCylinder(R,.14,I,.11,.085,.92,8,P,.8,!0),c.addFacetedSphere(R,1.09,I,.095,6,8,P);l.addBox(-2.2,.72,13,2.5,.14,.08,[.16,.11,.06],.8,.24),l.addBox(-2.2,.44,13,2.4,.12,.08,[.14,.095,.055],.8,.24),l.addTube([-3.1,0,12.7],[-2.9,.92,13.2],.05,6,g),l.addTube([-1.3,0,12.8],[-1.5,.92,13.3],.05,6,g),F(-2.15,.62,13.08,.84,.84,.24,3),h(-2.2,13,2.5,.65,0,1.2);{const T=[.12,.08,.045];l.addBox(4.4,.36,6.8,1.45,.1,.88,T,.8,-.55,.42,.15),l.addBox(4.4+.1,.56,6.8+.32,1.45,.34,.06,T,.8,-.55,.42,.15),l.addTube([4.4-.5,.22,6.8-.3],[4.4-1.5,.08,6.8-.9],.04,6,T),l.addTube([4.4-.3,.28,6.8+.2],[4.4-1.3,.12,6.8-.4],.04,6,T),c.addCylinder(4.4+.62,.36,6.8-.28,.38,.38,.06,12,P,1,!0),l.addBox(4.4-.9,.22,6.8+.85,.52,.44,.46,[.18,.12,.065],.9,.4),l.addBox(4.4-.3,.16,6.8+1.18,.44,.32,.38,[.15,.1,.055],.9,-.7),h(4.4,6.8,1.7,1.4,0,1.2)}{const R=[.24,.2,.14],I=[[5.3,.05,-2.5],[4.1,.04,-3.6],[3.6,.04,-5.2],[4.4,.04,-6.5],[5.8,.05,-7.2]];for(let T=0;T<I.length-1;T++)l.addTube(I[T],I[T+1],.048,6,R);c.addTube([5.8,.05,-7.2],[6.2,.07,-7.4],.036,6,[.55,.38,.12])}const k=6.75,A=-6.75;a.addRubbleMound(k,0,A,1.55,1.55,.46,777,[.22,.18,.15],.8);for(let R=0;R<18;R++){const I=R/18*Math.PI*2+i()*.4,T=.12+i()*.68,V=k+Math.cos(I)*T,H=A+Math.sin(I)*T,q=.28+(1-T)*.24,W=.72+i()*.75;u.addBox(V,q,H,.18+i()*.16,.1+i()*.08,.16+i()*.16,[9.2*W,1.45*W,.16*W],1,i()*3.14,i()*.6,i()*.6)}l.addTube([k-1.35,.22,A-.65],[k+1.25,.84,A+.55],.11,6,g),l.addTube([k+1.1,.26,A-.85],[k-1.15,.88,A+.85],.1,6,g),l.addTube([k-.75,.28,A+.95],[k+.85,.68,A-.75],.09,6,g);const O=No(w),X={minX:-10.5,maxX:10.5,minZ:-23.4,maxZ:23};function Q(R,I){let T=0,V="stone";Math.abs(R)>5.8&&I>-15.5&&(T=.14);for(const H of f){const q=(R-H.cx)/H.rx,W=(I-H.cz)/H.rz,ot=q*q+W*W;if(ot<1){const st=H.h*Math.pow(1-ot,1.35);st>T&&(T=st,V="gravel")}}return T<.05&&(Math.hypot((R-.6)/3.4,(I-7.8)/4.8)<1||Math.hypot((R+1.2)/3.2,(I+4.8)/4.4)<1||Math.hypot((R-.4)/2.6,(I+15.8)/3.2)<1)&&(V="water"),{y:T,surface:V}}function U(R,I){return{y:Q(R,I).y,nx:0,ny:1,nz:0}}const _=[{key:"cobbles",arrays:t.toArrays(),material:"cobbles",bakeAlbedo:[.14,.14,.16],castShadow:!0,isFloor:!0},{key:"brick",arrays:s.toArrays(),material:"brick",bakeAlbedo:[.22,.12,.09],castShadow:!0},{key:"limestone",arrays:r.toArrays(),material:"limestone",bakeAlbedo:[.28,.26,.23],castShadow:!0},{key:"wallpaper",arrays:n.toArrays(),material:"wallpaper",bakeAlbedo:[.3,.26,.22],castShadow:!1},{key:"rubble",arrays:a.toArrays(),material:"rubble",bakeAlbedo:[.24,.19,.16],castShadow:!0,isFloor:!0},{key:"sandbag",arrays:o.toArrays(),material:"sandbag",bakeAlbedo:[.3,.25,.18],castShadow:!0},{key:"timber",arrays:l.toArrays(),material:"timber",bakeAlbedo:[.03,.025,.02],castShadow:!0,lightmap:!1},{key:"rediron",arrays:c.toArrays(),material:"rediron",bakeAlbedo:[.22,.06,.05],castShadow:!0,lightmap:!1},{key:"emissive",arrays:u.toArrays(),material:"emissive",bakeAlbedo:[12,2.2,.3],emissive:!0,castShadow:!1,lightmap:!1},{key:"signs",arrays:d.toArrays(),decal:!0,decalTex:"signs",decalTransparent:!1,roughness:.32,lightmap:!1},{key:"skyline",arrays:m.toArrays(),skyline:!0,skylineTex:"skyline",gain:1.18,lightmap:!1}],Z=Re(_,e);return{id:"london",worldSize:64,waterY:w,waterGeo:O,vistas:so,meshes:_,lmStats:Z,navigation:{bounds:X,getGroundInfo:Q,collide:(R,I,T,V)=>Be(R,I,T,V,p,v,X)},bakeEnv:{worldSize:64,waterY:w,sunDir:[.1,.24,-.965],sunColor:[24,11.4,4.2],skyZenith:[.14,.22,.38],skyHorizon:[1.12,.56,.24],skyMie:[1.15,.56,.2],skyScale:.85,probeMin:[-14,.3,-25],probeMax:[14,13.5,25],probeDims:[24,10,28],previewCam:[.4,1.65,19.5],previewLook:[-.4,3.6,-16],floorClearance:.06,sppFloor:48,sppProbe:64,envFlags:1},skyConfig:{sunDir:[.1,.24,-.965],sunColor:[18,8.4,3],skyZenith:[.09,.15,.28],skyHorizon:[1.08,.48,.2],skyMie:[1.05,.46,.16],sunDiscColor:[16,7.8,2.8],skyScale:.86,fogCool:[.02,.028,.044],fogWarm:[.44,.2,.08],fogDensity:.0022,shadowExtent:28,shadowFocusDist:12,volumetricColor:[1.18,.58,.22],volumetricIntensity:.3,ssaoStrength:.94,contrastBoost:.92,exposureBase:.86},floorGridFn:U}}function No(e){const t=[{cx:.6,cz:7.8,rx:3.4,rz:4.8,seed:1.1},{cx:-1.2,cz:-4.8,rx:3.2,rz:4.4,seed:2.7},{cx:.4,cz:-15.8,rx:2.6,rz:3.2,seed:4.3},{cx:-.6,cz:15.2,rx:2.5,rz:2.8,seed:5.9}],s=[],r=[],n=[],a=[];for(const o of t){const l=s.length/3,c=4,u=24;s.push(o.cx,e,o.cz),r.push(.15),n.push(0,0);for(let d=1;d<=c;d++){const m=d/c,p=(1-m)*.15;for(let v=0;v<u;v++){const f=v/u*Math.PI*2,h=.78+.18*Math.sin(f*3+o.seed)+.12*Math.cos(f*5-o.seed);s.push(o.cx+Math.cos(f)*o.rx*m*h,e,o.cz+Math.sin(f)*o.rz*m*h),r.push(p),n.push(0,0)}}for(let d=0;d<u;d++){const m=(d+1)%u;a.push(l,l+1+m,l+1+d)}for(let d=1;d<c;d++){const m=l+1+(d-1)*u,p=l+1+d*u;for(let v=0;v<u;v++){const f=(v+1)%u;a.push(m+v,m+f,p+f),a.push(m+v,p+f,p+v)}}}return{positions:new Float32Array(s),depths:new Float32Array(r),flows:new Float32Array(n),indices:new Uint32Array(a)}}async function ue(e=()=>{},t="./media/baked"){e("Loading C++ path-traced lightmaps",.15);const[s,r]=await Promise.all([fetch(`${t}/terrain_gi.bin`),fetch(`${t}/probes_sh.bin`)]);if(!s.ok)throw new Error(`Failed to fetch ${t}/terrain_gi.bin (${s.status})`);if(!r.ok)throw new Error(`Failed to fetch ${t}/probes_sh.bin (${r.status})`);const[n,a]=await Promise.all([s.arrayBuffer(),r.arrayBuffer()]);e("Uploading HDR irradiance volumes",.35);const o=new DataView(n);if(o.getUint32(0,!0)!==826885972)throw new Error("Invalid terrain_gi.bin magic");const c=o.getUint32(4,!0),u=o.getUint32(8,!0),d=c*u*4,m=new Uint16Array(n,16,d),p=new Uint8Array(n,16+d*2,c*u*4),v=new he(m,c,u,Ot,ee);v.magFilter=It,v.minFilter=It,v.wrapS=Wt,v.wrapT=Wt,v.generateMipmaps=!1,v.flipY=!1,v.needsUpdate=!0;const f=new he(p,c,u,Ot,Ge);f.magFilter=It,f.minFilter=It,f.wrapS=Wt,f.wrapT=Wt,f.generateMipmaps=!1,f.flipY=!1,f.needsUpdate=!0;const h=new DataView(a);if(h.getUint32(0,!0)!==827344979)throw new Error("Invalid probes_sh.bin magic");const i=h.getUint32(4,!0),g=h.getUint32(8,!0),P=h.getUint32(12,!0),b=new dt(h.getFloat32(16,!0),h.getFloat32(20,!0),h.getFloat32(24,!0)),D=new dt(h.getFloat32(28,!0),h.getFloat32(32,!0),h.getFloat32(36,!0)),F=i*g*P,N=new Uint16Array(a,40,F*12),Y=new Uint16Array(F*4),M=new Uint16Array(F*4),x=new Uint16Array(F*4),y=new Uint16Array(F*4),S=15360;for(let U=0;U<F;U++){const _=U*12,Z=U*4;Y[Z]=N[_],Y[Z+1]=N[_+1],Y[Z+2]=N[_+2],Y[Z+3]=S,M[Z]=N[_+3],M[Z+1]=N[_+4],M[Z+2]=N[_+5],M[Z+3]=0,x[Z]=N[_+6],x[Z+1]=N[_+7],x[Z+2]=N[_+8],x[Z+3]=0,y[Z]=N[_+9],y[Z+1]=N[_+10],y[Z+2]=N[_+11],y[Z+3]=0}function k(U){const _=new mo(U,i,g,P);return _.format=Ot,_.type=ee,_.magFilter=It,_.minFilter=It,_.wrapS=Wt,_.wrapT=Wt,_.wrapR=Wt,_.generateMipmaps=!1,_.needsUpdate=!0,_}const A=k(Y),O=k(M),X=k(x),Q=k(y);return{terrainGITex:v,terrainBentTex:f,probeSH0:A,probeSHX:O,probeSHY:X,probeSHZ:Q,probeMin:b,probeMax:D,dispose(){v.dispose(),f.dispose(),A.dispose(),O.dispose(),X.dispose(),Q.dispose()}}}function Io(){const e=me(20261213),t=[],s=[],r=[],n=[],a=[],o=[],l=[],c=[],u=[],d=[];function m(M,x,y=2.6){for(const S of xe)if(Math.hypot(M-S.pos[0],x-S.pos[1])<y)return!0;return!1}function p(M,x,y){for(const S of t)if(Math.hypot(M-S.x,x-S.z)<y+S.radius*.8)return!0;return!1}function v(M){const x=xt(M.x,M.z),y={id:t.length,species:M.species,x:M.x,y:x-(M.sink??.28),z:M.z,height:M.height,radius:M.radius,leanX:M.leanX??(e()-.5)*.08,leanZ:M.leanZ??(e()-.5)*.08,seed:Math.floor(e()*1e9),hero:!!M.hero,crownDensity:M.crownDensity??1};return t.push(y),d.push({x:y.x,z:y.z,r:y.radius*1.15+.22}),y}const f=[{species:"fir",x:1.5,z:14.5,height:28.5,radius:1.08,leanX:-.02,leanZ:-.02,hero:!0},{species:"fir",x:9.8,z:12.2,height:29.5,radius:1.15,leanX:.02,leanZ:-.01,hero:!0},{species:"fir",x:-3.2,z:10.6,height:26,radius:.92,leanX:.04,leanZ:.02,hero:!0},{species:"oak",x:9.4,z:6.2,height:18.5,radius:.82,leanX:-.1,leanZ:-.04,hero:!0},{species:"maple",x:1.6,z:10.2,height:8.8,radius:.24,leanX:-.12,leanZ:-.08,hero:!0},{species:"oak",x:-7.2,z:1.5,height:19.5,radius:.88,leanX:.14,leanZ:.06,hero:!0},{species:"fir",x:6.8,z:2,height:26.5,radius:.96,leanX:-.03,leanZ:.02,hero:!0},{species:"maple",x:-5.8,z:6.8,height:8.2,radius:.22,leanX:.14,leanZ:-.08,hero:!0},{species:"oak",x:-16.8,z:-8.2,height:18,radius:.82,leanX:.16,leanZ:.03,hero:!0},{species:"maple",x:-3.4,z:-11.4,height:9.4,radius:.28,leanX:-.18,leanZ:.06,hero:!0},{species:"fir",x:-19.2,z:-15.6,height:28,radius:1.05,leanX:.03,leanZ:.02,hero:!0},{species:"fir",x:-6.8,z:-20.5,height:27,radius:.98,leanX:-.02,leanZ:.04,hero:!0},{species:"maple",x:-16.4,z:-17.2,height:7.8,radius:.23,leanX:.18,leanZ:.12,hero:!0},{species:"oak",x:5.2,z:-20,height:22,radius:1.28,leanX:-.05,leanZ:.08,hero:!0,crownDensity:1.25},{species:"fir",x:12.6,z:-18.2,height:27.5,radius:1.02,hero:!0},{species:"fir",x:-20.2,z:3.4,height:28,radius:1.1,hero:!0},{species:"oak",x:-19,z:11.2,height:19.5,radius:.86,leanX:.11,leanZ:-.08,hero:!0},{species:"fir",x:-11.8,z:12.8,height:26.5,radius:.95,hero:!0},{species:"maple",x:-12.6,z:2.2,height:7.6,radius:.21,leanX:-.12,leanZ:.1,hero:!0},{species:"birch",x:11.5,z:-6.8,height:15.8,radius:.27,leanX:.08,leanZ:.04,hero:!0},{species:"birch",x:10.6,z:-1.8,height:14.5,radius:.24,leanX:.06,leanZ:-.04,hero:!0},{species:"birch",x:19.5,z:-8.2,height:16.2,radius:.29,leanX:-.09,leanZ:.05,hero:!0},{species:"birch",x:21.4,z:-2,height:15.4,radius:.26,leanX:-.07,leanZ:-.03,hero:!0},{species:"birch",x:18.8,z:4.2,height:14.8,radius:.25,leanX:-.06,leanZ:-.06,hero:!0},{species:"birch",x:12.2,z:3.2,height:13.8,radius:.22,leanX:.07,leanZ:-.05,hero:!0},{species:"birch",x:15.6,z:-10.4,height:15.6,radius:.26,leanX:-.04,leanZ:.07,hero:!0},{species:"birch",x:20.6,z:1.5,height:13.2,radius:.21,leanX:-.1,leanZ:.02,hero:!0}];for(const M of f)v(M);for(let M=0;M<900&&t.length<104;M++){const x=e()*Math.PI*2,y=7.5+Math.pow(e(),.72)*34.5,S=Math.cos(x)*y,k=Math.sin(x)*y;if(Math.abs(S)>re-4||Math.abs(k)>re-4||xt(S,k)<gt+.52||Yt(S,k)<2.5||m(S,k,3.8)||ve(S,k)>.25&&e()<.96)continue;const X=y<24?5.2:4.4;if(p(S,k,X))continue;const Q=Math.hypot(S-15.5,k+3),U=Math.hypot(S+15,k-6),_=e();let Z="fir";Q<12.5&&_<.65?Z="birch":U<14&&_<.48?Z=_<.26?"oak":"maple":_<.48?Z="fir":_<.75?Z="oak":_<.88?Z="maple":Z="birch";let R,I;Z==="fir"?(R=B(21,30,e()),I=B(.55,1.02,e())):Z==="oak"?(R=B(14.5,20.5,e()),I=B(.48,.86,e())):Z==="birch"?(R=B(11.5,16.5,e()),I=B(.18,.3,e())):(R=B(5.5,9.5,e()),I=B(.14,.25,e())),v({species:Z,x:S,z:k,height:R,radius:I,crownDensity:.85})}for(let M=0;M<54;M++){const x=M/54*Math.PI*2+(e()-.5)*.08,y=B(36,45,e()),S=Math.cos(x)*y,k=Math.sin(x)*y;if(Math.abs(S)>re-2.2||Math.abs(k)>re-2.2)continue;const A=(S*-.71+k*-.56)/y;if(A>.55&&M%2===0||p(S,k,3.6))continue;const O=e()<.68?"fir":"oak";v({species:O,x:S,z:k,height:O==="fir"?B(18,26,e()):B(14,19,e()),radius:O==="fir"?B(.58,.98,e()):B(.5,.84,e()),crownDensity:A>.4?.55:.78})}s.push({name:"creek_nurse_log",start:[-5.6,xt(-5.6,-.4)+.22,-.4],end:[2.4,xt(2.4,2.2)+.16,2.2],radiusStart:.48,radiusEnd:.34,species:"fir",seed:101,hasFerns:!0,hasMushrooms:!0}),s.push({name:"fern_hollow_log",start:[-13.2,xt(-13.2,4.1)-.08,4.1],end:[-8.2,xt(-8.2,7.6)+.14,7.6],radiusStart:.54,radiusEnd:.4,species:"oak",seed:202,hasFerns:!0,hasMushrooms:!0}),s.push({name:"cathedral_log",start:[7.8,xt(7.8,10.8)+.14,10.8],end:[12.4,xt(12.4,13.2)+.12,13.2],radiusStart:.36,radiusEnd:.24,species:"fir",seed:303,hasFerns:!0,hasMushrooms:!0}),s.push({name:"birch_log",start:[11.4,xt(11.4,-4.4)+.12,-4.4],end:[15,xt(15,-7.8)+.1,-7.8],radiusStart:.24,radiusEnd:.16,species:"birch",seed:404,hasFerns:!1,hasMushrooms:!0}),s.push({name:"pool_bank_log",start:[-14.2,xt(-14.2,-5.2)+.18,-5.2],end:[-9.8,gt-.12,-7.4],radiusStart:.34,radiusEnd:.2,species:"oak",seed:505,hasFerns:!0,hasMushrooms:!0});const h=4.5,w=Et(h);for(let M=0;M<6;M++){const x=M/5,y=B(w+2.35,w-2.35,x),S=h+Math.sin(x*Math.PI*1.4)*.45+(e()-.5)*.2;n.push({x:y,y:gt-.1,z:S,rx:B(.42,.58,e()),ry:.22,rz:B(.36,.52,e()),rotY:e()*Math.PI*2,seed:Math.floor(e()*1e9)})}const i=[{x:-14.8,z:-18.2,s:[2.6,1.35,2],rotY:.4},{x:-11.4,z:-18,s:[2.4,1.25,1.9],rotY:-.3},{x:-13,z:-19.8,s:[3.2,1.65,2.2],rotY:.15},{x:-16.8,z:-16.2,s:[2.5,1.5,2.1],rotY:.8},{x:-9.2,z:-16.8,s:[2.1,1.15,1.8],rotY:-.5},{x:-13.2,z:-16.7,s:[1.5,.72,1.3],rotY:.2},{x:-15.4,z:-12.6,s:[1.9,1.05,1.6],rotY:1.1},{x:-6.2,z:-13.8,s:[1.8,.95,1.5],rotY:2},{x:.4,z:13.6,s:[1.35,.82,1.15],rotY:.6},{x:8.6,z:11.4,s:[1.45,.88,1.25],rotY:1.8},{x:-16.4,z:3.4,s:[1.85,1.15,1.55],rotY:.9},{x:-17.6,z:9.2,s:[1.65,1.05,1.4],rotY:2.3},{x:6.4,z:-19.2,s:[1.75,.95,1.45],rotY:.5}];for(const M of i){const x=xt(M.x,M.z)-M.s[1]*.25;r.push({x:M.x,y:x,z:M.z,sx:M.s[0],sy:M.s[1],sz:M.s[2],rotY:M.rotY,seed:Math.floor(e()*1e9),mossBoost:1}),M.s[0]>1.2&&d.push({x:M.x,z:M.z,r:Math.max(M.s[0],M.s[2])*.72})}for(let M=0;M<155;M++){const x=M<105;let y,S;if(x){S=B(-18.5,24,e());const U=Et(S),_=Zt(S),Z=e()<.5?-1:1;y=U+Z*(_*B(.75,1.38,e()))}else{const U=e()*Math.PI*2,_=B(4,32,e());y=Math.cos(U)*_,S=Math.sin(U)*_}if(Yt(y,S)<1.55||m(y,S,2.5))continue;const k=xt(y,S),A=x?B(.28,1.08,Math.pow(e(),1.4)):B(.45,1.45,Math.pow(e(),1.6)),O=A*B(.85,1.42,e()),X=A*B(.48,.85,e()),Q=A*B(.85,1.42,e());r.push({x:y,y:k-X*.44,z:S,sx:O,sy:X,sz:Q,rotY:e()*Math.PI*2,seed:Math.floor(e()*1e9),mossBoost:k<gt+.32?.52:.96}),A>.95&&d.push({x:y,z:S,r:Math.max(O,Q)*.68})}for(let M=0;M<2600&&a.length<740;M++){let x,y;if(M<220){const U=e()*Math.PI*2,_=Math.pow(e(),.72)*12.5;x=-14+Math.cos(U)*_,y=6.2+Math.sin(U)*_}else if(M<620){y=B(-18.5,22,e());const U=e()<.5?-1:1;x=Et(y)+U*(Zt(y)+B(.25,4.6,e()))}else{const U=e()*Math.PI*2,_=B(2,35,Math.sqrt(e()));x=Math.cos(U)*_,y=Math.sin(U)*_}const S=xt(x,y);if(S<gt+.14||Yt(x,y)<1.05||m(x,y,1.5))continue;const A=se(x,y)[1];if(A<.68||Math.hypot(x-15,y+3)<5.5&&e()<.65)continue;const X=ze(x,y,S,A),Q=B(.72,1.52,Math.pow(e(),.9))*(.9+X.moss*.25);a.push({x,y:S-.04,z:y,scale:Q,rotY:e()*Math.PI*2,frondCount:Math.floor(B(7,11,e())),tint:B(.78,1.08,e()),seed:Math.floor(e()*1e9)})}for(const M of s)if(M.hasFerns)for(let x=0;x<7;x++){const y=B(.14,.86,(x+e()*.4)/7),S=B(M.start[0],M.end[0],y),k=B(M.start[1],M.end[1],y)+Math.sin(y*Math.PI)*.14,A=B(M.start[2],M.end[2],y),O=B(M.radiusStart,M.radiusEnd,y);a.push({x:S+(e()-.5)*.14,y:k+O*.8,z:A+(e()-.5)*.14,scale:B(.45,.82,e()),rotY:e()*Math.PI*2,frondCount:7,tint:B(.88,1.12,e()),seed:Math.floor(e()*1e9)})}for(let M=0;M<2e3&&o.length<480;M++){let x,y;if(M<340){const A=e()*Math.PI*2,O=Math.pow(e(),.72)*11;x=14.5+Math.cos(A)*O,y=-3+Math.sin(A)*O}else if(M<620){const A=Math.floor(e()*15),O=e()*Math.PI*2,X=B(1.5,24,Math.sqrt(e()));x=Math.cos(O)*X+(A%2===0?2:-1),y=Math.sin(O)*X}else{const A=ke[Math.floor(e()*ke.length)],O=e()*Math.PI*2,X=Math.sqrt(e())*A.r*1.1;x=A.x+Math.cos(O)*X,y=A.z+Math.sin(O)*X}const S=xt(x,y);S<gt+.18||Yt(x,y)<.92||m(x,y,1.35)||se(x,y)[1]<.75||o.push({x,y:S-.03,z:y,scale:B(.5,1.05,e()),rotY:e()*Math.PI*2,tint:B(.84,1.08,e()),phase:e()*Math.PI*2})}for(let M=0;M<2800&&l.length<860;M++){let x,y;if(M<520){y=B(-18.5,24,e());const A=e()<.5?-1:1;x=Et(y)+A*(Zt(y)+B(-.1,2.4,e()))}else if(M<820){const A=e()*Math.PI*2,O=Math.sqrt(e())*12;x=14.5+Math.cos(A)*O,y=-3+Math.sin(A)*O}else{const A=e()*Math.PI*2,O=B(2,34,Math.sqrt(e()));x=Math.cos(A)*O,y=Math.sin(A)*O}const S=xt(x,y);S<gt+.02||Yt(x,y)<.85||m(x,y,1.2)||se(x,y)[1]<.72||l.push({x,y:S-.04,z:y,scale:B(.58,1.28,e()),rotY:e()*Math.PI*2,tint:B(.76,1.08,e()),phase:e()*Math.PI*2})}const g=[];for(let M=0;M<900&&g.length<185;M++){const x=e()*Math.PI*2,y=B(13,42.5,Math.pow(e(),.78)),S=Math.cos(x)*y,k=Math.sin(x)*y,A=xt(S,k);A<gt+.45||Yt(S,k)<2.6||m(S,k,4.2)||ve(S,k)>.55||g.push({x:S,y:A-.12,z:k,scale:B(.85,1.85,e()),rotY:e()*Math.PI*2,kind:e()<.55?"broadleaf":"conifer",tint:B(.72,1.02,e())})}function P(M,x,y,S,k,A=.45){for(let O=0;O<k;O++){const X=e()*Math.PI*2,Q=Math.pow(e(),.7)*A,U=M+Math.cos(X)*Q,_=y+Math.sin(X)*Q,Z=xt(U,_);Z<gt+.25||c.push({kind:S,x:U,y:Z,z:_,scale:B(.65,1.38,e()),rotY:e()*Math.PI*2,tiltX:(e()-.5)*.22,tiltZ:(e()-.5)*.22})}}for(const M of s){if(!M.hasMushrooms)continue;const y=(me(M.seed)()-.5)*.45,S=M.end[0]-M.start[0],k=M.end[1]-M.start[1],A=M.end[2]-M.start[2],O=Math.hypot(S,A)||1,X=-A/O,Q=S/O;for(let Z=0;Z<4;Z++){const R=B(.2,.8,(Z+e()*.3)/4),I=Math.sin(R*Math.PI),T=M.start[0]+S*R+X*y*I,V=M.start[1]+k*R+I*.14,H=M.start[2]+A*R+Q*y*I,q=B(M.radiusStart,M.radiusEnd,R),W=Z%2===0?1:-1;for(let ot=0;ot<3;ot++)c.push({kind:"bracket",x:T+X*W*(q*.78),y:V+(ot-1)*.07+q*.18,z:H+Q*W*(q*.78),scale:B(.78,1.25,e()),rotY:Math.atan2(X*W,Q*W)+(e()-.5)*.3,tiltX:0,tiltZ:0})}const U=(M.start[0]+M.end[0])*.5,_=(M.start[2]+M.end[2])*.5;P(U+.65,null,_+.75,"chanterelle",7,.75),P(U-.75,null,_-.55,"amanita",6,.7)}for(let M=0;M<30;M++){const x=t[M%Math.min(t.length,38)];if(!x||Math.hypot(x.x,x.z)>28)continue;const y=e()*Math.PI*2,S=x.radius+B(.25,.95,e()),k=x.x+Math.cos(y)*S,A=x.z+Math.sin(y)*S;if(xt(k,A)<gt+.28)continue;const X=M%3===0?"amanita":"chanterelle";if(P(k,null,A,X,Math.floor(B(3,6,e())),.55),x.species!=="birch"&&M%2===0){const Q=e()*Math.PI*2;for(let U=0;U<3;U++)c.push({kind:"bracket",x:x.x+Math.cos(Q)*(x.radius*.85),y:x.y+.75+U*.13+e()*.3,z:x.z+Math.sin(Q)*(x.radius*.85),scale:B(.75,1.25,e()),rotY:Math.atan2(Math.cos(Q),Math.sin(Q)),tiltX:0,tiltZ:0})}}const b=[],D=[[14.5,-3,6.5],[3.5,11,5],[-3.5,3.5,4.5],[-11,5.5,4],[5.5,-13.5,5]];for(let M=0;M<32;M++){const x=D[M%D.length],y=x[0]+(e()-.5)*x[2],S=x[1]+(e()-.5)*x[2],k=Math.max(xt(y,S),gt)+B(.65,2.35,e());b.push({cx:y,cy:k,cz:S,rx:B(1.2,3.4,e()),rz:B(1.2,3.4,e()),speed:B(.38,.78,e())*(e()<.5?1:-1),phase:e()*Math.PI*2,flapSpeed:B(9.5,14.5,e()),scale:B(.08,.135,e()),hueShift:e()})}const F=[];for(let M=0;M<14;M++){const x=B(-15.5,12,e()),y=Et(x)+(e()-.5)*Zt(x)*1.1;F.push({cx:y,cy:gt+B(.28,.95,e()),cz:x,rx:B(.9,2.4,e()),rz:B(1,2.8,e()),speed:B(.75,1.45,e()),phase:e()*Math.PI*2})}const N=[];for(let M=0;M<14;M++){const x=e()*Math.PI*2,y=B(.8,3.8,e());N.push({cx:-10.2+Math.cos(x)*y,cy:gt-B(.28,.68,e()),cz:-10.4+Math.sin(x)*y,rx:B(.8,2.2,e()),rz:B(.7,2,e()),speed:B(.22,.45,e())*(e()<.5?1:-1),phase:e()*Math.PI*2,scale:B(.18,.34,e())})}const Y=[];for(let M=0;M<10;M++)Y.push({cx:(e()-.5)*20,cy:B(12.5,22,e()),cz:(e()-.5)*20,rx:B(9,22,e()),rz:B(9,22,e()),speed:B(.18,.34,e())*(e()<.5?1:-1),phase:e()*Math.PI*2,scale:B(.22,.34,e())});return{trees:t,logs:s,boulders:r,steppingStones:n,ferns:a,wildflowers:o,grasses:l,shrubs:g,mushrooms:c,hangingMoss:u,colliders:d,butterflies:b,dragonflies:F,trout:N,birds:Y}}class kt{constructor(){this.pos=[],this.norm=[],this.uv=[],this.col=[],this.idx=[],this.vCount=0}addVertex(t,s,r,n,a,o,l,c,u=1,d=1,m=1){return this.pos.push(t,s,r),this.norm.push(n,a,o),this.uv.push(l,c),this.col.push(u,d,m),this.vCount++}addTri(t,s,r){this.idx.push(t,s,r)}toArrays(){return{positions:new Float32Array(this.pos),normals:new Float32Array(this.norm),uvs:new Float32Array(this.uv),colors:new Float32Array(this.col),indices:new Uint32Array(this.idx)}}}function Bt(e,t,s){const r=Math.hypot(e,t,s)||1;return[e/r,t/r,s/r]}function ae(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function Fo(e){const t=Math.abs(e[1])<.92?[0,1,0]:[1,0,0],s=Bt(...ae(t,e)),r=Bt(...ae(e,s));return[s,r]}function Wo(e=216){const t=e+1,s=t*t,r=new Float32Array(s*3),n=new Float32Array(s*3),a=new Float32Array(s*2),o=new Float32Array(s*4),l=new Float32Array(s*2);for(let d=0;d<=e;d++){const m=d/e,p=(m-.5)*Te;for(let v=0;v<=e;v++){const f=v/e,h=(f-.5)*Te,w=d*t+v,i=xt(h,p),g=se(h,p),P=ze(h,p,i,g[1]);r[w*3]=h,r[w*3+1]=i,r[w*3+2]=p,n[w*3]=g[0],n[w*3+1]=g[1],n[w*3+2]=g[2],a[w*2]=f,a[w*2+1]=m,o[w*4]=P.duff,o[w*4+1]=P.moss,o[w*4+2]=P.pebbles,o[w*4+3]=P.rock,l[w*2]=P.wetness,l[w*2+1]=P.trail}}const c=new Uint32Array(e*e*6);let u=0;for(let d=0;d<e;d++)for(let m=0;m<e;m++){const p=d*t+m,v=p+1,f=p+t,h=f+1;(m+d)%2===0?(c[u++]=p,c[u++]=f,c[u++]=v,c[u++]=v,c[u++]=f,c[u++]=h):(c[u++]=p,c[u++]=f,c[u++]=h,c[u++]=p,c[u++]=h,c[u++]=v)}return{positions:r,normals:n,uvs:a,weights:o,wetTrail:l,indices:c}}function $t(e,t,s,r,n={}){const{uRepeat:a=1,vScale:o=.45,rootButtress:l=0,rootCount:c=6,rootPhase:u=0,capTop:d=!1,capBottom:m=!1,colBase:p=[.82,.8,.78],colTop:v=[1,1,1]}=n,f=t.length,h=[];let w=0;for(let i=0;i<f;i++){const g=t[i],P=s[i],b=i/Math.max(1,f-1);if(i>0){const k=t[i-1];w+=Math.hypot(g[0]-k[0],g[1]-k[1],g[2]-k[2])*o}let D;i===0?D=Bt(t[1][0]-g[0],t[1][1]-g[1],t[1][2]-g[2]):i===f-1?D=Bt(g[0]-t[i-1][0],g[1]-t[i-1][1],g[2]-t[i-1][2]):D=Bt(t[i+1][0]-t[i-1][0],t[i+1][1]-t[i-1][1],t[i+1][2]-t[i-1][2]);const[F,N]=Fo(D),Y=l>0?Math.pow(Math.max(0,1-b/.22),2.1)*l:0,M=e.vCount;h.push(M);const x=B(p[0],v[0],bt(0,.25,b)),y=B(p[1],v[1],bt(0,.25,b)),S=B(p[2],v[2],bt(0,.25,b));for(let k=0;k<=r;k++){const A=k/r,O=A*Math.PI*2,X=Math.cos(O),Q=Math.sin(O);let U=1;if(Y>.001){const W=.5+.5*Math.cos(O*c+u+Math.sin(O*2)*.6);U=1+Y*(.28+.85*Math.pow(W,1.8))}const _=P*U,Z=F[0]*X+N[0]*Q,R=F[1]*X+N[1]*Q,I=F[2]*X+N[2]*Q,[T,V,H]=Bt(Z,R,I),q=Y>.01?B(.68,1,vt((U-1)/(Y*.9+.01),0,1)):1;e.addVertex(g[0]+Z*_,g[1]+R*_,g[2]+I*_,T,V,H,A*a,w,x*q,y*q,S*q)}}for(let i=0;i<f-1;i++){const g=h[i],P=h[i+1];for(let b=0;b<r;b++){const D=g+b,F=g+b+1,N=P+b,Y=P+b+1;e.addTri(D,F,N),e.addTri(F,Y,N)}}if(d&&f>1){const i=t[f-1],g=e.addVertex(i[0],i[1],i[2],0,1,0,.5,w+.1,v[0]*.72,v[1]*.65,v[2]*.55),P=h[f-1];for(let b=0;b<r;b++)e.addTri(P+b,P+b+1,g)}if(m&&f>1){const i=t[0],g=e.addVertex(i[0],i[1],i[2],0,.5,0,.5,0,p[0]*.65,p[1]*.58,p[2]*.48),P=h[0];for(let b=0;b<r;b++)e.addTri(P+b+1,P+b,g)}}function Qt(e,t,s,r,n,a,o,l,c){const u=Bt(s[0],s[1],s[2]);let d=Bt(r[0],r[1],r[2]);const m=Bt(...ae(d,u));d=Bt(...ae(u,m));const p=2,v=2,f=e.vCount;for(let w=0;w<=v;w++){const i=w/v;for(let g=0;g<=p;g++){const P=g/p,b=(P-.5)*n,D=-(P-.5)*(P-.5)*4*l,F=-i*i*o,N=i*a,Y=t[0]+u[0]*N+d[0]*b+m[0]*(D+F),M=t[1]+u[1]*N+d[1]*b+m[1]*(D+F)-i*i*o*.25,x=t[2]+u[2]*N+d[2]*b+m[2]*(D+F),[y,S,k]=Bt(m[0]*.72+u[0]*.35+d[0]*(P-.5)*.4,m[1]*.72+.42+u[1]*.2,m[2]*.72+u[2]*.35+d[2]*(P-.5)*.4),A=B(.84,1.08,i);e.addVertex(Y,M,x,y,S,k,P,i,c[0]*A,c[1]*A,c[2]*A)}}const h=p+1;for(let w=0;w<v;w++)for(let i=0;i<p;i++){const g=f+w*h+i,P=g+1,b=g+h,D=b+1;e.addTri(g,P,b),e.addTri(P,D,b)}}function _o(e,t,s,r=1,n=null){const a=me(e.seed),{species:o,x:l,y:c,z:u,height:d,radius:m,leanX:p,leanZ:v,crownDensity:f}=e,h=e.hero,w=r>0?h?12:8:6,i=r>0?h?12:8:6,g=[],P=[],b=o==="oak"?.85:o==="maple"?.72:o==="birch"?.55:.25,D=a()*Math.PI*2,F=a()*Math.PI*2;for(let M=0;M<=w;M++){const x=M/w,y=Math.sin(x*Math.PI*1.15)*b,S=Math.sin(x*Math.PI*2.2)*b*.28,k=l+p*d*x*x+Math.cos(D)*y+Math.cos(F)*S,A=c+d*x,O=u+v*d*x*x+Math.sin(D)*y+Math.sin(F)*S;g.push([k,A,O]);const X=o==="fir"?Math.pow(1-x*.92,.85):o==="oak"?Math.pow(1-x*.78,.95):Math.pow(1-x*.88,.9);P.push(Math.max(.035,m*X))}$t(t,g,P,i,{uRepeat:o==="birch"?1.5:Math.max(2,Math.round(m*3.5)),vScale:o==="birch"?.55:.36,rootButtress:o==="fir"?.82:o==="oak"?.94:o==="maple"?.42:.26,rootCount:o==="oak"?6:7,rootPhase:a()*Math.PI*2,capTop:!0,colBase:[.68,.7,.65],colTop:[1,1,1]});function N(M){const x=vt(M,0,1)*w,y=Math.min(w-1,Math.floor(x)),S=x-y,k=g[y],A=g[y+1];return[B(k[0],A[0],S),B(k[1],A[1],S),B(k[2],A[2],S),B(P[y],P[y+1],S)]}if(h&&(o==="oak"||o==="fir")){const M=o==="oak"?5:4;for(let x=0;x<M;x++){const y=x/M*Math.PI*2+(a()-.5)*.45,S=m*B(1.65,2.55,a()),k=[],A=[];for(let O=0;O<=5;O++){const X=O/5,Q=Math.sin(X*Math.PI*1.5)*.16,U=l+Math.cos(y+Q)*(m*.42+S*X),_=u+Math.sin(y+Q)*(m*.42+S*X),Z=xt(U,_),R=Math.sin(X*Math.PI)*m*.14,I=B(c+m*.42,Z-.12,Math.pow(X,.55))+R;k.push([U,I,_]),A.push(m*B(.32,.05,X))}$t(t,k,A,6,{uRepeat:1,vScale:.72,capTop:!0,colBase:[.62,.68,.58]})}}const Y=Math.hypot(l,u)<30;if(o==="fir"){const M=Math.round((h?11:8)*f);for(let k=0;k<M;k++){const A=k/Math.max(1,M-1),O=B(.42,.96,A),[X,Q,U,_]=N(O),Z=d*B(.21,.055,Math.pow(A,.85))*B(.84,1.18,a()),R=A>.82?3:h?4:3,I=k*2.39996+a()*.5;for(let T=0;T<R;T++){const V=I+T/R*Math.PI*2+(a()-.5)*.35,H=Z*B(.75,1.15,a()),q=Math.cos(V),W=Math.sin(V),ot=[X+q*_*.5,Q,U+W*_*.5],st=[X+q*H*.52,Q-H*B(.14,.22,1-A),U+W*H*.52],nt=[X+q*H,Q-H*B(.16,.05,A),U+W*H];H>1.2&&($t(t,[ot,st,nt],[_*.34,_*.16,.03],5,{uRepeat:1,vScale:.8,capTop:!0,colBase:[.7,.7,.68]}),n&&Y&&k<3&&(h||a()<.32)&&n.push({x:st[0],y:st[1]+.04,z:st[2],width:B(.75,1.35,a()),height:B(1.2,2.3,a()),rotY:V+Math.PI*.5}));const ct=2;for(let ht=0;ht<ct;ht++){const lt=B(.42,.95,ht/Math.max(1,ct-1)),wt=B(ot[0],nt[0],lt),Ct=B(ot[1],nt[1],lt)-(1-Math.abs(lt-.5)*2)*.12,Mt=B(ot[2],nt[2],lt),L=H*B(.56,.44,lt)*B(.9,1.15,a()),C=(ht%2===0?1:-1)*B(.15,.48,a()),z=V+C,G=[Math.cos(z),B(-.15,.22,A),Math.sin(z)],J=[-Math.sin(z),(a()-.5)*.32,Math.cos(z)],$=B(.74,1.08,A*.6+lt*.4);Qt(s,[wt,Ct,Mt],G,J,L*1.12,L*1.18,L*.2,L*.13,[$*.96,$*1.04,$*.92]),ht===ct-1&&h&&Qt(s,[wt,Ct+.12,Mt],[Math.cos(z),B(.08,.36,A),Math.sin(z)],[-Math.sin(z)*.6,.72,Math.cos(z)*.6],L*.88,L*.98,L*.13,L*.11,[$*.92,$*1,$*.88])}}}const[x,y,S]=N(.97);for(let k=0;k<3;k++){const A=k/3*Math.PI*2;Qt(s,[x,y-.5,S],[Math.cos(A)*.35,.95,Math.sin(A)*.35],[-Math.sin(A),0,Math.cos(A)],2,2.5,.2,.14,[1,1.06,.95])}}else if(o==="oak"||o==="maple"){const M=o==="maple",x=Math.round((h?M?5:7:M?4:5)*f);for(let y=0;y<x;y++){const S=y/Math.max(1,x-1),k=B(M?.42:.48,.92,S),[A,O,X,Q]=N(k),U=y*2.39996+a()*.65,_=Math.cos(U),Z=Math.sin(U),R=d*B(M?.52:.44,M?.3:.26,S)*B(.85,1.2,a()),I=B(M?.3:.38,.7,S),T=[],V=[];for(let q=0;q<=4;q++){const W=q/4,ot=Math.sin(W*Math.PI*1.3+y)*R*.14,st=A+_*R*W-Z*ot,nt=O+R*W*I+Math.sin(W*Math.PI)*R*.16,ct=X+Z*R*W+_*ot;T.push([st,nt,ct]),V.push(Math.max(.03,Q*B(.56,.12,W)))}if($t(t,T,V,h?7:5,{uRepeat:1.5,vScale:.55,capTop:!0}),n&&Y&&y<4){const q=T[2];n.push({x:q[0],y:q[1]+.04,z:q[2],width:B(.85,1.55,a()),height:B(1.3,2.5,a()),rotY:U+Math.PI*.5})}const H=h?4:3;for(let q=0;q<H;q++){const W=B(.5,1,q/Math.max(1,H-1)),ot=Math.min(3,Math.floor(W*4)),st=W*4-ot,nt=B(T[ot][0],T[ot+1][0],st),ct=B(T[ot][1],T[ot+1][1],st),ht=B(T[ot][2],T[ot+1][2],st),lt=M?B(1.3,2,a()):B(1.85,2.95,a());for(let wt=0;wt<2;wt++){const Ct=U+(wt-.5)*1.3+(a()-.5)*.65,Mt=B(-.08,.52,a()),L=[Math.cos(Ct),Mt,Math.sin(Ct)],C=[-Math.sin(Ct),(a()-.5)*.45,Math.cos(Ct)],z=B(.76,1.14,S*.45+W*.55),G=M?[z*1.1,z*1.14,z*.76]:[z*.96,z*1.05,z*.86];Qt(s,[nt+(a()-.5)*.5,ct+(a()-.5)*.35,ht+(a()-.5)*.5],L,C,lt*1.08,lt*1.08,lt*.22,lt*.14,G)}}}}else if(o==="birch"){const M=h?10:7;for(let x=0;x<M;x++){const y=x/Math.max(1,M-1),S=B(.34,.95,y),[k,A,O,X]=N(S),Q=x*2.39996+a()*.5,U=Math.cos(Q),_=Math.sin(Q),Z=d*B(.32,.14,y)*B(.85,1.2,a()),R=[k,A,O],I=[k+U*Z*.55,A+Z*.42,O+_*Z*.55],T=[k+U*Z,A+Z*.36,O+_*Z];$t(t,[R,I,T],[X*.42,X*.2,.02],5,{uRepeat:1,vScale:.9,capTop:!0});for(let V=0;V<(h?3:2);V++){const H=B(.45,1,V/2),q=B(R[0],T[0],H),W=B(R[1],T[1],H),ot=B(R[2],T[2],H),st=Q+(V-1)*.9+(a()-.5)*.5,nt=B(1.75,2.75,a()),ct=B(.85,1.16,y*.5+H*.5);Qt(s,[q,W,ot],[Math.cos(st),B(.1,.45,a()),Math.sin(st)],[-Math.sin(st),(a()-.5)*.4,Math.cos(st)],nt,nt*1.08,nt*.25,nt*.12,[ct*1.06,ct*1.08,ct*.8])}}}}function Lo(e,t){const s=me(e.seed),r=12,n=[],a=[],o=e.end[0]-e.start[0],l=e.end[1]-e.start[1],c=e.end[2]-e.start[2],u=(s()-.5)*.45,d=Math.hypot(o,c)||1,m=-c/d,p=o/d;for(let v=0;v<=r;v++){const f=v/r,h=Math.sin(f*Math.PI);n.push([e.start[0]+o*f+m*u*h,e.start[1]+l*f+h*.14,e.start[2]+c*f+p*u*h]);const w=bt(0,.12,f)*bt(1,.88,f),i=1+.08*Math.sin(f*17+e.seed);a.push(B(e.radiusStart,e.radiusEnd,f)*i*B(.68,1,w))}$t(t,n,a,10,{uRepeat:2,vScale:.48,rootButtress:.22,rootCount:5,rootPhase:s()*6.28,capTop:!0,capBottom:!0,colBase:[.76,.8,.72],colTop:[.74,.78,.7]})}function Ut(e,t,s,r){const n=Math.sin(e*127.1+t*311.7+s*74.7+r*.0013)*43758.5453;return n-Math.floor(n)}function _e(e,t,s,r){const n=Math.floor(e),a=Math.floor(t),o=Math.floor(s),l=e-n,c=t-a,u=s-o,d=l*l*(3-2*l),m=c*c*(3-2*c),p=u*u*(3-2*u),v=Ut(n,a,o,r),f=Ut(n+1,a,o,r),h=Ut(n,a+1,o,r),w=Ut(n+1,a+1,o,r),i=Ut(n,a,o+1,r),g=Ut(n+1,a,o+1,r),P=Ut(n,a+1,o+1,r),b=Ut(n+1,a+1,o+1,r);return B(B(B(v,f,d),B(h,w,d),m),B(B(i,g,d),B(P,b,d),m),p)}function Le(e,t,s=!1){const r=s?7:9,n=s?12:14,{x:a,y:o,z:l,rotY:c,seed:u}=e,d=e.sx??e.rx??1,m=e.sy??e.ry??1,p=e.sz??e.rz??1,v=Math.cos(c),f=Math.sin(c),h=[];for(let g=0;g<=r;g++){const P=g/r,b=P*Math.PI,D=Math.sin(b),F=Math.cos(b),N=[];for(let Y=0;Y<=n;Y++){const M=Y/n,x=M*Math.PI*2,y=D*Math.cos(x),S=F,k=D*Math.sin(x),A=_e(y*1.9+4.1,S*2.4+1.7,k*1.9-2.3,u),O=_e(y*4.2-1.3,S*5+3.1,k*4.2+.9,u+77),X=Math.sin(S*9+A*3)*.055;let Q=.78+A*.34+O*.12+X;s&&(Q=.86+A*.18+O*.06);let U=y*d*Q,_=S*m*Q,Z=k*p*Q;s&&_>m*.45&&(_=B(_,m*.56,.72)),_<-m*.42&&(_=-m*.42);const R=a+U*v-Z*f,I=o+_,T=l+U*f+Z*v;N.push([R,I,T,M*2,P*2])}h.push(N)}const w=t.vCount,i=n+1;for(let g=0;g<=r;g++)for(let P=0;P<=n;P++){const b=h[g][P],D=h[g][(P-1+n)%n],F=h[g][(P+1)%n],N=h[Math.max(0,g-1)][P],Y=h[Math.min(r,g+1)][P],M=[F[0]-D[0],F[1]-D[1],F[2]-D[2]],x=[Y[0]-N[0],Y[1]-N[1],Y[2]-N[2]];let[y,S,k]=Bt(...ae(x,M));g===0&&(y=0,S=1,k=0),g===r&&(y=0,S=-1,k=0);const A=e.mossBoost??.9;t.addVertex(b[0],b[1],b[2],y,S,k,b[3],b[4],A,1,1)}for(let g=0;g<r;g++)for(let P=0;P<n;P++){const b=w+g*i+P,D=b+1,F=b+i,N=F+1;g>0&&t.addTri(b,F,D),g<r-1&&t.addTri(D,F,N)}}function Eo(e=9){const t=new kt,s=2.39996323;for(let r=0;r<e;r++){const n=r<3?0:1,a=r*s,o=Math.cos(a),l=Math.sin(a),c=n===0?.68:.96+r%3*.1,u=c*.5,d=n===0?1.12:.72+r%2*.14,m=n===0?.42:.78,p=5,v=t.vCount;for(let f=0;f<=p;f++){const h=f/p,w=Math.sin(h*Math.PI*.56)*c*Math.cos(d*.45),i=Math.sin(d)*h*c-m*h*h*c*.55+.04,g=Math.sin(d)*c-2*m*h*c*.55,P=Math.cos(h*Math.PI*.56)*Math.PI*.56*c*Math.cos(d*.45),[b,D]=Bt(-g,Math.max(.25,P),0);for(let F=0;F<=1;F++){const N=F,Y=(N-.5)*u,M=o*w-l*Y,x=i-Math.abs(N-.5)*.05,y=l*w+o*Y,[S,k,A]=Bt(o*b-l*(N-.5)*.25,Math.max(.35,D),l*b+o*(N-.5)*.25),O=B(.7,1.05,h);t.addVertex(M,x,y,S,k,A,N,h,O,O,O)}}for(let f=0;f<p;f++){const h=v+f*2;t.addTri(h,h+1,h+2),t.addTri(h+1,h+3,h+2)}}return t.toArrays()}function Ee(e=3,t=.78,s=.72,r=.22){const n=new kt;for(let a=0;a<e;a++){const o=a/e*Math.PI+a%2*.25,l=Math.cos(o),c=Math.sin(o),u=3,d=n.vCount;for(let m=0;m<=u;m++){const p=m/u,v=p*p*r;for(let f=0;f<=2;f++){const h=f/2,w=(h-.5)*t,i=-(h-.5)*(h-.5)*.14,g=l*w-c*(v+i),P=p*s,b=c*w+l*(v+i),D=B(.72,1.04,p);n.addVertex(g,P,b,-c*.35,.92,l*.35,h,p,D,D,D)}}for(let m=0;m<u;m++)for(let p=0;p<2;p++){const v=d+m*3+p;n.addTri(v,v+1,v+3),n.addTri(v+1,v+4,v+3)}}return n.toArrays()}function Vo(){const e=new kt,t=6,s=2.39996323;for(let r=0;r<t;r++){const n=r*s,a=r<2?.65:.28+r%2*.18,o=[Math.cos(n)*Math.cos(a),Math.sin(a),Math.sin(n)*Math.cos(a)],l=[-Math.sin(n),.15,Math.cos(n)],c=r<2?1.55:1.95,u=r<2?.95:.78;Qt(e,[Math.cos(n)*.15,.15+r%3*.25,Math.sin(n)*.15],o,l,c,c*1.05,.35,.18,[u*.88,u*1,u*.82])}return e.toArrays()}function Go(){const e=new kt,t=4;for(let s=0;s<2;s++){const r=s*Math.PI*.52,n=Math.cos(r),a=Math.sin(r),o=e.vCount;for(let l=0;l<=t;l++){const c=l/t,u=Math.sin(c*Math.PI)*.08;for(let d=0;d<=1;d++){const m=d,p=m-.5,v=n*p-a*u,f=-c,h=a*p+n*u;e.addVertex(v,f,h,-a,.25,n,m,1-c,.86,.92,.8)}}for(let l=0;l<t;l++){const c=o+l*2;e.addTri(c,c+1,c+2),e.addTri(c+1,c+3,c+2)}}return e.toArrays()}function ao(e,t,s,r,n=0){const a=t.length,o=e.vCount;for(let c=0;c<a;c++){const[u,d,m]=t[c],p=t[Math.max(0,c-1)],v=t[Math.min(a-1,c+1)],f=v[0]-p[0],h=v[1]-p[1],[w,i]=Bt(h,-f,0);for(let g=0;g<=s;g++){const P=g/s,b=P*Math.PI*2,D=1+n*Math.sin(b*5+d*12)*bt(.02,.14,u),F=u*D,N=Math.cos(b),Y=Math.sin(b),M=r(c,a,P,b,u,d);e.addVertex(N*F,d,Y*F,N*w,i,Y*w,P,m,M[0],M[1],M[2])}}const l=s+1;for(let c=0;c<a-1;c++)for(let u=0;u<s;u++){const d=o+c*l+u;e.addTri(d,d+1,d+l),e.addTri(d+1,d+l+1,d+l)}}function Uo(){const e=new kt;return ao(e,[[.015,0,0],[.014,.04,.2],[.022,.08,.45],[.046,.115,.68],[.07,.132,.85],[.066,.138,.92],[.034,.118,.96],[.004,.108,1]],12,s=>{const r=s/7;return[B(.45,.72,r),B(.24,.34,r),B(.04,.025,r)]},.16),e.toArrays()}function Ho(){const e=new kt;return ao(e,[[.024,0,0],[.026,.02,.1],[.015,.06,.25],[.014,.11,.42],[.022,.118,.48],[.013,.132,.54],[.074,.135,.62],[.082,.148,.72],[.072,.175,.82],[.046,.198,.92],[.003,.208,1]],14,(s,r,n,a)=>s<=5?[.58,.54,.44]:s===6?[.38,.34,.26]:Math.sin(a*7+s*2.1)*Math.cos(s*3.7-a*3)>.64&&s>=7&&s<=9?[.74,.7,.58]:[.48,.038,.022],.04),e.toArrays()}function Yo(){const e=new kt,t=10,s=4,r=e.vCount;for(let a=0;a<=s;a++){const o=a/s,l=B(.015,.14,o),c=B(.03,.006,o);for(let u=0;u<=t;u++){const d=u/t,m=(d-.5)*Math.PI*1.15,p=Math.sin(d*Math.PI*5)*.008*o,v=Math.sin(m)*l,f=Math.cos(m)*l,h=c+p,w=.5+.5*Math.sin(o*16),i=B(.16,.58,o*.72+w*.28),g=B(.09,.44,o*.78+w*.22),P=B(.04,.26,o*.82);e.addVertex(v,h,f,Math.sin(m)*.25,.95,Math.cos(m)*.25,d,o,i,g,P)}}const n=t+1;for(let a=0;a<s;a++)for(let o=0;o<t;o++){const l=r+a*n+o;e.addTri(l,l+n,l+1),e.addTri(l+1,l+n,l+n+1)}return e.toArrays()}function Oo(){const e=new kt,t=[0,.5,1],s=[0,1];for(let r=0;r<2;r++)for(let n=0;n<3;n++){const a=t[n],o=s[r],l=(a-.5)*2,c=(o-.5)*2,u=Math.abs(l);e.addVertex(l,0,c,0,1,0,a,1-o,u,1,1)}return e.addTri(0,3,1),e.addTri(1,3,4),e.addTri(1,4,2),e.addTri(2,4,5),e.toArrays()}function qo(){const e=new kt,t=[[0,0,.04],[-.005,.004,.015],[.005,.004,.015],[0,-.003,-.045]],s=e.addVertex(...t[0],0,1,0,0,0,.05,.24,.3),r=e.addVertex(...t[1],-1,.5,0,0,0,.04,.2,.26),n=e.addVertex(...t[2],1,.5,0,0,0,.04,.2,.26),a=e.addVertex(...t[3],0,1,0,0,0,.03,.16,.22);e.addTri(s,r,n),e.addTri(r,a,n);const o=[[.012,.046,.005],[.002,.042,-.008]];for(const[l,c,u]of o)for(const d of[-1,1]){const m=e.addVertex(0,.003,l,0,1,0,0,0,.36,.44,.42),p=e.addVertex(d*c,.005,l+u,0,1,0,1,0,.45,.52,.5),v=e.addVertex(d*c*.65,.004,l+u-.008,0,1,0,1,1,.32,.4,.38);d>0?e.addTri(m,v,p):e.addTri(m,p,v)}return e.toArrays()}function no({useProbes:e=!0,useTerrainGI:t=!1}={}){return`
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
`}const be=no({useProbes:!0,useTerrainGI:!1}),Zo=no({useProbes:!1,useTerrainGI:!0}),Xo=`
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
`,jo=`
${Zo}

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
`,$o=`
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
`,Qo=`
${be}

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
`,ro=`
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
`,io=`
${be}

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
`,lo=`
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
`,co=`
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
`,Ko=`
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
`,Jo=`
${be}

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
`,t0=`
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
`,e0=`
${be}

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
`,te=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,uo=`
out vec3 vDir;
void main() {
  vDir = position;
  vec4 clip = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
  gl_Position = clip.xyww;
}
`,ho=`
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
  float horiz = pow(max(1.0 - up, 1e-4), 3.0);
  vec3 sky = mix(uSkyZenith, uSkyHorizon, horiz);

  float sunCos = max(1e-4, dot(dir, uSunDir));
  float mie = pow(sunCos, 6.0) * 1.15 + pow(sunCos, 44.0) * 2.9;
  sky += uSkyMie * mie;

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

  fragColor = vec4(sky * uSkyScale, 1.0);
}
`,o0=`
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
  float maxDist = min(length(rayVec), 42.0);
  vec3 rayDir = rayVec / max(length(rayVec), 0.0001);

  float cosTheta = dot(rayDir, uSunDir);
  // Strong anisotropic forward scatter + subtle side-scatter so diagonal skylight/arch shafts pop even at 60-90 deg!
  float phase = mix(hgPhase(cosTheta, 0.76) * 1.15, hgPhase(cosTheta, 0.18) * 1.45, 0.24);

  float jitter = ign(gl_FragCoord.xy + fract(uTime * 7.13) * 17.0);
  int steps = max(uSteps, 10);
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
      lit = (proj.z - 0.00045 <= mapDepth) ? 1.0 : 0.0;
    }

    if (lit > 0.01) {
      float heightFog = exp(-max(p.y + 0.1, 0.0) * 0.12);
      float wisp = 0.45 + 0.80 * noise3(p * 0.26 + vec3(uTime * 0.035, -uTime * 0.018, uTime * 0.025));
      float density = (0.0055 + 0.0105 * heightFog) * wisp;
      scatter += transmittance * density * stepLen * lit;
      transmittance *= exp(-density * stepLen * 0.42);
    }
  }

  scatter = min(scatter, 0.92);
  vec3 shaftCol = uSunColor * uVolColor * scatter * phase * uIntensity;
  fragColor = vec4(shaftCol, 1.0);
}
`,s0=`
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
  float soft = smoothstep(uThreshold * 0.75, uThreshold * 1.55, l);
  return min(c, vec3(7.0)) * soft * 0.48;
}

void main() {
  const float weights[5] = float[](0.227027, 0.1945946, 0.1216216, 0.054054, 0.016216);
  vec3 result = thresh(texture(tInput, vUv).rgb) * weights[0];
  for (int i = 1; i < 5; i++) {
    vec2 off = uDirection * float(i) * 1.85;
    result += thresh(texture(tInput, vUv + off).rgb) * weights[i];
    result += thresh(texture(tInput, vUv - off).rgb) * weights[i];
  }
  fragColor = vec4(result, 1.0);
}
`,a0=`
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
  // Filmic punchy contrast: deep velvety chiaroscuro shadows + blazing warm sunlit highlights!
  val = pow(val, vec3(1.16 + contrastBoost * 0.14));
  float luma = dot(val, vec3(0.2126, 0.7152, 0.0722));
  val = mix(vec3(luma), val, 1.22);

  // Subtle photographic shadow cool-slate / highlight warm-amber split-tone (Afterlight cinema look!)
  float shMask = pow(clamp(1.0 - luma * 2.2, 0.0, 1.0), 1.6);
  float hiMask = pow(clamp((luma - 0.35) * 1.5, 0.0, 1.0), 1.4);
  val *= mix(vec3(1.0), vec3(0.92, 0.97, 1.06), shMask * 0.42 * contrastBoost);
  val *= mix(vec3(1.0), vec3(1.04, 1.01, 0.95), hiMask * 0.30 * contrastBoost);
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

  vec2 caOff = centered * r2 * 0.0016 * uBodyCamLens;
  vec3 hdr;
  hdr.r = texture(tScene, vUv + caOff).r;
  hdr.g = texture(tScene, vUv).g;
  hdr.b = texture(tScene, vUv - caOff).b;
  hdr = sanitizeHDR(hdr);

  // Apply real-time depth-reconstructed GTAO + Screen-Space Sun Contact Shadows!
  // Luminance-aware: deepens shadowed crevices & contact points dramatically without dimming glowing neon/sky!
  vec3 ssaoSample = texture(tSSAO, vUv).rgb;
  float gtao = clamp(ssaoSample.r, 0.15, 1.0);
  float contactSh = clamp(ssaoSample.g, 0.30, 1.0);
  float linZ = ssaoSample.b;
  if (linZ < 75.0 && uSSAOStrength > 0.01) {
    float hdrLum = dot(hdr, vec3(0.2126, 0.7152, 0.0722));
    // Protect blazing HDR emissives / specular hotspots from AO darkening
    float emProtect = smoothstep(1.2, 4.2, hdrLum);
    float occFactor = mix(1.0, gtao, uSSAOStrength * (1.0 - emProtect * 0.82));
    float csFactor = mix(1.0, contactSh, uSSAOStrength * 0.78 * (1.0 - emProtect * 0.65));
    // Colored multi-bounce AO prevents muddy grey-black occlusion by saturating deep shadows slightly!
    vec3 colAO = mix(hdr * 0.55 + vec3(0.002), vec3(1.0), occFactor);
    hdr *= mix(vec3(occFactor), colAO, 0.35) * csFactor;
  }

  vec3 vol = sanitizeHDR(texture(tVolumetric, vUv).rgb);
  vec3 bloom = sanitizeHDR(texture(tBloom, vUv).rgb);
  hdr += vol + bloom * 0.28;

  vec3 ldr = agxTonemap(hdr * uExposure, uContrastBoost);

  float vig = 1.0 - smoothstep(0.16, 0.78, r2) * (0.28 + 0.18 * uBodyCamLens);
  ldr *= vig;

  float grain = (filmHash(gl_FragCoord.xy + fract(uTime * 11.7) * 512.0) - 0.5) * 0.024 * uBodyCamLens;
  ldr = clamp(ldr + grain, 0.0, 1.0);

  vec3 srgb = pow(ldr, vec3(1.0 / 2.2));
  fragColor = vec4(srgb, 1.0);
}
`;function Rt(e){const t=new qt;return t.setAttribute("position",new Tt(e.positions,3)),t.setAttribute("normal",new Tt(e.normals,3)),t.setAttribute("uv",new Tt(e.uvs,2)),e.colors&&t.setAttribute("color",new Tt(e.colors,3)),e.weights&&t.setAttribute("aWeights",new Tt(e.weights,4)),e.wetTrail&&t.setAttribute("aWetTrail",new Tt(e.wetTrail,2)),t.setIndex(new Tt(e.indices,1)),t.computeBoundingSphere(),t}function de(e,t,{srgb:s=!1,repeat:r=!0,aniso:n=8}={}){return new Promise((a,o)=>{e.load(t,l=>{l.colorSpace=s?qe:Ze,l.wrapS=r?fe:Wt,l.wrapT=r?fe:Wt,l.anisotropy=n,l.needsUpdate=!0,a(l)},void 0,l=>o(new Error(`Failed to load texture ${t}: ${l?.message||l}`)))})}async function n0(e,t){const s=new Ye,r=Math.min(e,8),n=["duff","moss","bark_fir","bark_oak","bark_birch","rock","pebbles"],a=["card_fern","card_broadleaf","card_conifer","card_birch","card_wildflowers","card_grass","card_hanging_moss","card_butterfly"],o=[],l={};let c=0;const u=n.length*3+a.length,d=(m,p)=>p.then(v=>{l[m]=v,c++,t("Loading forest materials & botanical textures",.35+c/u*.45)});for(const m of n)o.push(d(`${m}_albedo`,de(s,`./media/textures/${m}_albedo.webp`,{srgb:!0,repeat:!0,aniso:r}))),o.push(d(`${m}_normal`,de(s,`./media/textures/${m}_normal.webp`,{srgb:!1,repeat:!0,aniso:r}))),o.push(d(`${m}_orm`,de(s,`./media/textures/${m}_orm.webp`,{srgb:!1,repeat:!0,aniso:r})));for(const m of a)o.push(d(m,de(s,`./media/textures/${m}.webp`,{srgb:!0,repeat:!1,aniso:r})));return await Promise.all(o),l}function r0(){const n=[],a=[],o=[],l=[];for(let d=0;d<=160;d++){const m=d/160,p=-18.5+(36- -18.5)*m,v=Et(p),f=Et(p+.5),h=Zt(p)+3.2,w=Je(v,p),i=Math.hypot(f-v,.5)||1,g=.25+(1-w)*.75,P=(f-v)/i*g,b=.5/i*g;for(let D=0;D<=76;D++){const F=D/76*2-1,N=v+F*h,Y=xt(N,p),M=Math.max(0,gt-Y);n.push(N,gt,p),a.push(M),o.push(P,b)}}const c=77;for(let d=0;d<160;d++)for(let m=0;m<76;m++){const p=d*c+m,v=p+1,f=p+c,h=f+1;(a[p]>.001||a[v]>.001||a[f]>.001||a[h]>.001)&&l.push(p,f,v,v,f,h)}const u=new qt;return u.setAttribute("position",new Xt(n,3)),u.setAttribute("aDepth",new Xt(a,1)),u.setAttribute("aFlow",new Xt(o,2)),u.setIndex(l),u.computeBoundingSphere(),u}function i0(){const s=[],r=[],n=[],a=[];for(let c=0;c<=18;c++){const u=c/18,d=-19+u*2.55,m=gt+2.35*Math.pow(1-u,1.35)-.05,p=1.65+u*1.15;for(let v=0;v<=12;v++){const f=v/12,h=-13.1+(f-.5)*p,w=Math.sin(f*Math.PI*3+u*5)*.08;s.push(h,m+w*.5,d+w*.4),r.push(0,.55,.84),n.push(f,u)}}const o=13;for(let c=0;c<18;c++)for(let u=0;u<12;u++){const d=c*o+u;a.push(d,d+o,d+1,d+1,d+o,d+o+1)}const l=new qt;return l.setAttribute("position",new Xt(s,3)),l.setAttribute("normal",new Xt(r,3)),l.setAttribute("uv",new Xt(n,2)),l.setIndex(a),l}function l0(e){const s=new Float32Array(2700),r=new Float32Array(900*3);for(let l=0;l<900;l++){const c=Math.random()*Math.PI*2,u=Math.sqrt(Math.random())*34,d=Math.cos(c)*u,m=Math.sin(c)*u,p=Math.max(xt(d,m),gt)+.35+Math.random()*8.5;s[l*3]=d,s[l*3+1]=p,s[l*3+2]=m,r[l*3]=Math.random()*6.283,r[l*3+1]=.6+Math.random()*1.4,r[l*3+2]=.5+Math.random()*1.2}const n=new qt;n.setAttribute("position",new Tt(s,3)),n.setAttribute("aSeed",new Tt(r,3));const a=new St({glslVersion:Pt,transparent:!0,depthWrite:!1,blending:De,uniforms:{uTime:e.uTime,uSunColor:e.uSunColor,uShadowMap:e.uShadowMap,uShadowMatrix:e.uShadowMatrix},vertexShader:`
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
    `}),o=new Oe(n,a);return o.frustumCulled=!1,o}async function c0(e,t,s=()=>{}){const r=e.capabilities.getMaxAnisotropy(),n=await n0(r,s);s("Growing primeval canopy, flora & fauna",.85);const a=Io(),o=new he(new Uint8Array([255,255,255,255]),1,1);o.needsUpdate=!0;const l={uSunDir:{value:new dt(Gt[0],Gt[1],Gt[2]).normalize()},uSunColor:{value:new dt(14.5,9,3.6)},uTime:{value:0},uGIMode:{value:0},uGIBoost:{value:.72},uFlashlight:{value:0},uCamPos:{value:new dt},uCamDir:{value:new dt(0,0,-1)},uProbeSH0:{value:t.probeSH0},uProbeSHX:{value:t.probeSHX},uProbeSHY:{value:t.probeSHY},uProbeSHZ:{value:t.probeSHZ},uProbeMin:{value:t.probeMin},uProbeMax:{value:t.probeMax},uTerrainGI:{value:t.terrainGITex},uTerrainBent:{value:t.terrainBentTex},uShadowMap:{value:o},uShadowMatrix:{value:new Ht},uShadowTexelSize:{value:new oe(1/2048,1/2048)},uPlanarRefl:{value:o},uClipWater:{value:0}},c=new Ae,u=[],d=new St({glslVersion:Pt,side:Ft,vertexShader:`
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
    `});function m(E){return new St({glslVersion:Pt,vertexColors:E.vertexColors??!0,uniforms:{...l,uAlbedoMap:{value:E.albedo||o},uNormalMap:{value:E.normal||o},uOrmMap:{value:E.orm||o},uMossAlb:{value:n.moss_albedo},uMossNorm:{value:n.moss_normal},uUseTex:{value:E.albedo?1:0},uMossStrength:{value:E.mossStrength??.5},uNormalScale:{value:E.normalScale??1},uRoughnessBase:{value:E.roughnessBase??.65},uSssStrength:{value:E.sssStrength??0}},vertexShader:$o,fragmentShader:Qo})}function p(E){const K=new St({glslVersion:Pt,side:Ft,vertexColors:E.vertexColors??!0,uniforms:{...l,uMap:{value:E.map},uAlphaCutoff:{value:E.alphaCutoff??.36},uTranslucency:{value:E.translucency??.65},uSssTint:{value:new dt(...E.sssTint||[1.1,1.45,.45])},uRoughness:{value:E.roughness??.52},uWindAmp:{value:E.windAmp??.08},uWindFreq:{value:E.windFreq??1.25},uHanging:{value:E.hanging?1:0},uButterfly:{value:E.butterfly?1:0}},vertexShader:ro,fragmentShader:io}),j=new St({glslVersion:Pt,side:Ft,uniforms:{uTime:l.uTime,uMap:{value:E.map},uAlphaCutoff:{value:E.alphaCutoff??.36},uWindAmp:{value:E.windAmp??.08},uWindFreq:{value:E.windFreq??1.25},uHanging:{value:E.hanging?1:0}},vertexShader:lo,fragmentShader:co});return{mat:K,depthMat:j}}const v=new zt(new Ue(2,2,2),new St({glslVersion:Pt,side:He,depthWrite:!1,depthTest:!0,uniforms:{uSunDir:l.uSunDir,uSkyZenith:{value:new dt(.2,.44,.9)},uSkyHorizon:{value:new dt(1.42,.88,.46)},uSkyMie:{value:new dt(1,.66,.28)},uSunDiscColor:{value:new dt(20,13,5.8)},uSkyScale:{value:.95}},vertexShader:uo,fragmentShader:ho}));v.frustumCulled=!1,v.renderOrder=-10,c.add(v);const f=Rt(Wo(216)),h=new St({glslVersion:Pt,uniforms:{uSunDir:l.uSunDir,uSunColor:l.uSunColor,uTime:l.uTime,uGIMode:l.uGIMode,uGIBoost:l.uGIBoost,uFlashlight:l.uFlashlight,uCamPos:l.uCamPos,uCamDir:l.uCamDir,uTerrainGI:l.uTerrainGI,uTerrainBent:l.uTerrainBent,uShadowMap:l.uShadowMap,uShadowMatrix:l.uShadowMatrix,uShadowTexelSize:l.uShadowTexelSize,uClipWater:l.uClipWater,uDuffAlb:{value:n.duff_albedo},uDuffNorm:{value:n.duff_normal},uDuffOrm:{value:n.duff_orm},uMossAlb:{value:n.moss_albedo},uMossNorm:{value:n.moss_normal},uMossOrm:{value:n.moss_orm},uPebbleAlb:{value:n.pebbles_albedo},uPebbleNorm:{value:n.pebbles_normal},uRockAlb:{value:n.rock_albedo},uRockNorm:{value:n.rock_normal}},vertexShader:Xo,fragmentShader:jo}),w=new zt(f,h);c.add(w),u.push({mesh:w,depthMat:d});const i={fir:new kt,oak:new kt,birch:new kt,maple:new kt},g={fir:new kt,oak:new kt,birch:new kt,maple:new kt},P=[];for(const E of a.trees)_o(E,i[E.species],g[E.species],1,P);const b={fir:{albedo:n.bark_fir_albedo,normal:n.bark_fir_normal,orm:n.bark_fir_orm,mossStrength:.45,normalScale:1.15},oak:{albedo:n.bark_oak_albedo,normal:n.bark_oak_normal,orm:n.bark_oak_orm,mossStrength:.78,normalScale:1.1},birch:{albedo:n.bark_birch_albedo,normal:n.bark_birch_normal,orm:n.bark_birch_orm,mossStrength:.14,normalScale:.78},maple:{albedo:n.bark_oak_albedo,normal:n.bark_oak_normal,orm:n.bark_oak_orm,mossStrength:.65,normalScale:.95}},D={fir:{map:n.card_conifer,alphaCutoff:.34,translucency:.55,windAmp:.08,windFreq:1,sssTint:[.95,1.38,.42]},oak:{map:n.card_broadleaf,alphaCutoff:.36,translucency:.78,windAmp:.11,windFreq:1.2,sssTint:[1.18,1.52,.38]},birch:{map:n.card_birch,alphaCutoff:.34,translucency:.88,windAmp:.14,windFreq:1.55,sssTint:[1.35,1.55,.42]},maple:{map:n.card_broadleaf,alphaCutoff:.36,translucency:.92,windAmp:.12,windFreq:1.35,sssTint:[1.32,1.62,.34]}};for(const E of["fir","oak","birch","maple"]){const K=new zt(Rt(i[E].toArrays()),m(b[E]));c.add(K),u.push({mesh:K,depthMat:d});const{mat:j,depthMat:at}=p(D[E]),ut=new zt(Rt(g[E].toArrays()),j);c.add(ut),u.push({mesh:ut,depthMat:at})}const F=new kt;for(const E of a.logs)Lo(E,F);const N=new zt(Rt(F.toArrays()),m({albedo:n.bark_oak_albedo,normal:n.bark_oak_normal,orm:n.bark_oak_orm,mossStrength:.95,normalScale:1.15}));c.add(N),u.push({mesh:N,depthMat:d});const Y=new kt;for(const E of a.boulders)Le(E,Y,!1);for(const E of a.steppingStones)Le(E,Y,!0);const M=new zt(Rt(Y.toArrays()),m({albedo:n.rock_albedo,normal:n.rock_normal,orm:n.rock_orm,mossStrength:.88,normalScale:1.12}));c.add(M),u.push({mesh:M,depthMat:d});const x=new po,y=new vo,S=Rt(Eo(9)),{mat:k,depthMat:A}=p({map:n.card_fern,alphaCutoff:.34,translucency:.88,windAmp:.055,windFreq:1.45,sssTint:[1.1,1.55,.34],roughness:.48}),O=new Lt(S,k,a.ferns.length);a.ferns.forEach((E,K)=>{x.position.set(E.x,E.y,E.z),x.rotation.set(0,E.rotY,0),x.scale.setScalar(E.scale),x.updateMatrix(),O.setMatrixAt(K,x.matrix),y.setRGB(.86*E.tint,.98*E.tint,.8*E.tint),O.setColorAt(K,y)}),O.instanceMatrix.needsUpdate=!0,O.instanceColor.needsUpdate=!0,c.add(O),u.push({mesh:O,depthMat:A});const X=Rt(Ee(3,.82,.78,.16)),{mat:Q}=p({map:n.card_wildflowers,alphaCutoff:.36,translucency:.38,windAmp:.045,windFreq:1.8,sssTint:[.95,.95,.9],roughness:.62}),U=new Lt(X,Q,a.wildflowers.length);a.wildflowers.forEach((E,K)=>{x.position.set(E.x,E.y,E.z),x.rotation.set(0,E.rotY,0),x.scale.setScalar(E.scale),x.updateMatrix(),U.setMatrixAt(K,x.matrix),y.setRGB(E.tint,E.tint,E.tint),U.setColorAt(K,y)}),U.instanceMatrix.needsUpdate=!0,U.instanceColor.needsUpdate=!0,c.add(U);const _=Rt(Ee(3,.92,.82,.24)),{mat:Z}=p({map:n.card_grass,alphaCutoff:.34,translucency:.76,windAmp:.068,windFreq:1.7,sssTint:[1.15,1.42,.38],roughness:.58}),R=new Lt(_,Z,a.grasses.length);a.grasses.forEach((E,K)=>{x.position.set(E.x,E.y,E.z),x.rotation.set(0,E.rotY,0),x.scale.setScalar(E.scale),x.updateMatrix(),R.setMatrixAt(K,x.matrix),y.setRGB(.9*E.tint,.98*E.tint,.82*E.tint),R.setColorAt(K,y)}),R.instanceMatrix.needsUpdate=!0,R.instanceColor.needsUpdate=!0,c.add(R);const I=Rt(Vo()),T=a.shrubs.filter(E=>E.kind==="broadleaf"),V=a.shrubs.filter(E=>E.kind==="conifer");for(const[E,K]of[[T,n.card_broadleaf],[V,n.card_conifer]]){if(!E.length)continue;const{mat:j,depthMat:at}=p({map:K,alphaCutoff:.34,translucency:.65,windAmp:.06,windFreq:1.15,sssTint:[1.05,1.42,.38],roughness:.58}),ut=new Lt(I,j,E.length);E.forEach((mt,yt)=>{x.position.set(mt.x,mt.y,mt.z),x.rotation.set(0,mt.rotY,0),x.scale.setScalar(mt.scale),x.updateMatrix(),ut.setMatrixAt(yt,x.matrix),y.setRGB(.84*mt.tint,.96*mt.tint,.78*mt.tint),ut.setColorAt(yt,y)}),ut.instanceMatrix.needsUpdate=!0,ut.instanceColor.needsUpdate=!0,c.add(ut),u.push({mesh:ut,depthMat:at})}if(P.length>0){const E=Rt(Go()),{mat:K}=p({map:n.card_hanging_moss,alphaCutoff:.3,translucency:.85,windAmp:.12,windFreq:1.05,hanging:!0,sssTint:[1.15,1.4,.65],roughness:.78}),j=new Lt(E,K,P.length);P.forEach((at,ut)=>{x.position.set(at.x,at.y,at.z),x.rotation.set(0,at.rotY,0),x.scale.set(at.width,at.height,at.width),x.updateMatrix(),j.setMatrixAt(ut,x.matrix),y.setRGB(.88,.94,.78),j.setColorAt(ut,y)}),j.instanceMatrix.needsUpdate=!0,j.instanceColor.needsUpdate=!0,c.add(j)}const H={chanterelle:[],amanita:[],bracket:[]};for(const E of a.mushrooms)H[E.kind].push(E);const q={chanterelle:Rt(Uo()),amanita:Rt(Ho()),bracket:Rt(Yo())},W=m({albedo:null,mossStrength:0,roughnessBase:.52,sssStrength:.22});for(const E of["chanterelle","amanita","bracket"]){const K=H[E];if(!K.length)continue;const j=new Lt(q[E],W,K.length);K.forEach((at,ut)=>{x.position.set(at.x,at.y,at.z),x.rotation.set(at.tiltX,at.rotY,at.tiltZ),x.scale.setScalar(at.scale),x.updateMatrix(),j.setMatrixAt(ut,x.matrix),y.setRGB(1,1,1),j.setColorAt(ut,y)}),j.instanceMatrix.needsUpdate=!0,j.instanceColor.needsUpdate=!0,c.add(j)}const ot=Rt(Oo()),{mat:st}=p({map:n.card_butterfly,alphaCutoff:.32,translucency:.62,windAmp:0,butterfly:!0,sssTint:[1.25,1.12,.75],roughness:.45}),nt=new Lt(ot,st,a.butterflies.length);a.butterflies.forEach((E,K)=>{E.hueShift>.62?y.setRGB(.45,.85,1.35):y.setRGB(1.1,1,.9),nt.setColorAt(K,y)}),nt.instanceColor.needsUpdate=!0,nt.frustumCulled=!1,c.add(nt);const ct=Rt(qo()),ht=m({albedo:null,mossStrength:0,roughnessBase:.28,sssStrength:.25,vertexColors:!0});ht.side=Ft;const lt=new Lt(ct,ht,a.dragonflies.length);a.dragonflies.forEach((E,K)=>{y.setRGB(1,1,1),lt.setColorAt(K,y)}),lt.instanceColor.needsUpdate=!0,lt.frustumCulled=!1,c.add(lt);const wt=new xo(.11,8,6);wt.scale(.3,.4,1.85);const Ct=m({albedo:null,mossStrength:0,roughnessBase:.35,sssStrength:.12,vertexColors:!1}),Mt=new Lt(wt,Ct,a.trout.length);a.trout.forEach((E,K)=>{y.setRGB(.16,.2,.14),Mt.setColorAt(K,y)}),Mt.instanceColor.needsUpdate=!0,Mt.frustumCulled=!1,c.add(Mt);const L=new qt;L.setAttribute("position",new Xt([0,0,.35,-.75,.06,-.1,0,0,-.25,0,0,.35,0,0,-.25,.75,.06,-.1],3)),L.computeVertexNormals();const C=m({albedo:null,mossStrength:0,roughnessBase:.7,vertexColors:!1});C.side=Ft;const z=new Lt(L,C,a.birds.length);a.birds.forEach((E,K)=>{y.setRGB(.12,.11,.1),z.setColorAt(K,y)}),z.instanceColor.needsUpdate=!0,z.frustumCulled=!1,c.add(z);const G=new St({glslVersion:Pt,transparent:!0,depthWrite:!1,uniforms:{...l},vertexShader:Ko,fragmentShader:Jo}),J=new zt(r0(),G);J.renderOrder=2,c.add(J);const $=new St({glslVersion:Pt,transparent:!0,depthWrite:!1,side:Ft,uniforms:{...l},vertexShader:t0,fragmentShader:e0}),et=new zt(i0(),$);et.renderOrder=3,c.add(et);const tt=l0(l);tt.renderOrder=4,c.add(tt);function rt(E){for(let K=0;K<a.butterflies.length;K++){const j=a.butterflies[K],at=E*j.speed+j.phase,ut=j.cx+Math.cos(at)*j.rx,mt=j.cz+Math.sin(at*2)*j.rz*.55,yt=j.cy+Math.sin(at*3.1+j.phase)*.35,At=-Math.sin(at)*j.rx*j.speed,Nt=Math.cos(at*2)*j.rz*1.1*j.speed;x.position.set(ut,yt,mt),x.rotation.set(.18*Math.sin(E*2.5+j.phase),Math.atan2(At,Nt),.25*Math.cos(at)),x.scale.setScalar(j.scale),x.updateMatrix(),nt.setMatrixAt(K,x.matrix)}nt.instanceMatrix.needsUpdate=!0;for(let K=0;K<a.dragonflies.length;K++){const j=a.dragonflies[K],at=E*j.speed+j.phase,ut=at+.35*Math.sin(at*2),mt=j.cx+Math.cos(ut)*j.rx,yt=j.cz+Math.sin(ut*.7)*j.rz,At=j.cy+Math.sin(E*4.2+j.phase)*.08,Nt=-Math.sin(ut)*j.rx,ne=Math.cos(ut*.7)*j.rz*.7;x.position.set(mt,At,yt),x.rotation.set(0,Math.atan2(Nt,ne),0),x.scale.setScalar(1.35),x.updateMatrix(),lt.setMatrixAt(K,x.matrix)}lt.instanceMatrix.needsUpdate=!0;for(let K=0;K<a.trout.length;K++){const j=a.trout[K],at=E*j.speed+j.phase,ut=j.cx+Math.cos(at)*j.rx,mt=j.cz+Math.sin(at)*j.rz,yt=-Math.sin(at)*j.rx*j.speed,At=Math.cos(at)*j.rz*j.speed;x.position.set(ut,j.cy+Math.sin(E*1.1+j.phase)*.04,mt),x.rotation.set(0,Math.atan2(yt,At)+Math.sin(E*7.5+j.phase)*.09,0),x.scale.setScalar(j.scale),x.updateMatrix(),Mt.setMatrixAt(K,x.matrix)}Mt.instanceMatrix.needsUpdate=!0;for(let K=0;K<a.birds.length;K++){const j=a.birds[K],at=E*j.speed+j.phase,ut=j.cx+Math.cos(at)*j.rx,mt=j.cz+Math.sin(at)*j.rz,yt=j.cy+Math.sin(at*2)*1.4,At=-Math.sin(at)*j.rx*j.speed,Nt=Math.cos(at)*j.rz*j.speed;x.position.set(ut,yt,mt),x.rotation.set(.1*Math.cos(E*5+j.phase),Math.atan2(At,Nt),j.speed>0?-.25:.25),x.scale.setScalar(j.scale),x.updateMatrix(),z.setMatrixAt(K,x.matrix)}z.instanceMatrix.needsUpdate=!0}function ft(){const E=new Set,K=new Set;c.traverse(j=>{j.geometry&&K.add(j.geometry),j.material&&E.add(j.material)});for(const j of u)j.depthMat&&E.add(j.depthMat);for(const j of K)j.dispose();for(const j of E)j.dispose();for(const j of Object.values(n))j?.dispose();o.dispose(),t.dispose?.()}return{id:"sylva",scene:c,layout:a,shared:l,dummyTex:o,shadowCasters:u,waterMesh:J,waterY:gt,cascadeMesh:et,pollenPts:tt,skyConfig:{sunDir:Gt,sunColor:[14.5,9,3.6],shadowExtent:26,shadowFocusDist:11,volumetricColor:[1.12,.78,.36],volumetricIntensity:.48,exposureBase:.96,useCanopyAdaptation:!0},updateFauna:rt,update:rt,dispose:ft}}const u0=`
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
`,d0=`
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

float sampleShadow(vec3 worldPos, vec3 N) {
  float sunMag = uSunColor.x + uSunColor.y + uSunColor.z;
  if (sunMag < 0.01) return 0.0;
  float ndl = saturate(dot(N, uSunDir));
  vec3 biasedPos = worldPos + N * mix(0.065, 0.018, ndl) + uSunDir * 0.025;
  vec4 sc = uShadowMatrix * vec4(biasedPos, 1.0);
  vec3 proj = sc.xyz / sc.w * 0.5 + 0.5;
  if (proj.x < 0.002 || proj.x > 0.998 || proj.y < 0.002 || proj.y > 0.998 || proj.z > 0.999) {
    return 0.0;
  }

  float angle = interleavedGradientNoise(gl_FragCoord.xy) * 6.2831853;
  float ca = cos(angle), sa = sin(angle);
  mat2 rot = mat2(ca, -sa, sa, ca);
  float shadow = 0.0;
  float depthBias = mix(0.00048, 0.00014, ndl);
  const int SAMPLES = 12;
  for (int i = 0; i < SAMPLES; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / float(SAMPLES));
    float theta = fi * 2.3999632;
    vec2 off = rot * (vec2(cos(theta), sin(theta)) * r * 1.85) * uShadowTexelSize;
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

  vec3 spec = min((D * G * F) / (4.0 * NdotV * NdotL + 0.001), vec3(6.0));
  vec3 kD = (vec3(1.0) - F) * (1.0 - metalness);
  return (kD * albedo / PI * uSunColor + min(spec * uSunColor, vec3(6.0))) * NdotL * shadow;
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
  float fogAmount = clamp(1.0 - exp(-effectiveDist * uFogDensity), 0.0, 0.56);
  float sunAlign = max(dot(V, uSunDir), 0.0);
  vec3 fogCol = mix(uFogCool, uFogWarm, (sunAlign * sunAlign * sunAlign) * 0.58 + 0.08 * saturate(V.y));
  return mix(color, fogCol, fogAmount);
}

void main() {
  if (uClipWater > 0.5 && vWorldPos.y < uWaterY - 0.04) discard;

  if (uEmissive > 0.5) {
    vec3 em = vColor * uEmissiveGain;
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
    // Multi-scale anti-tiling macro modulation eliminates artificial repeating wallpaper/brick patterns!
    float macro1 = fbm3(vWorldPos * 0.24);
    float macro2 = vnoise3(vWorldPos * 1.15 + vec3(4.2, 1.7, 9.3));
    float toneVar = mix(0.76, 1.18, macro1) * mix(0.92, 1.08, macro2);
    albedo = texAlb * vColor * toneVar;
    ao = mix(0.32, 1.0, texOrm.r * texOrm.r);
    roughness = clamp(mix(texOrm.g, uRoughnessBase, 0.20) + (macro2 - 0.5) * 0.14, 0.06, 0.99);
    N = perturbNormal(Ngeo, vWorldPos, vUv, texNorm, uNormalScale);
  } else {
    float n1 = fbm3(vWorldPos * 2.2);
    float n2 = vnoise3(vWorldPos * 11.5);
    albedo *= mix(0.78, 1.15, n1) * mix(0.92, 1.08, n2);
    roughness = clamp(roughness + (n1 - 0.5) * 0.20, 0.06, 0.98);
  }

  // =========================================================================
  // PROCEDURAL DERELICT WEATHERING: Rising Damp, Floor-Line Grime & Rain Streaks
  // =========================================================================
  if (uWeathering > 0.01) {
    float isVert = 1.0 - abs(Ngeo.y);
    // 1. Rising damp & floor-line grime (dark soot/dirt hugging baseboards, curbs & mezzanine edges!)
    float localFloorH = min(abs(vWorldPos.y), abs(vWorldPos.y - 4.4));
    float dampNoise = fbm3(vWorldPos * 1.6);
    float risingDamp = smoothstep(0.95, 0.0, localFloorH + dampNoise * 0.45) * isVert;
    // 2. Vertical rain-drip & rust leak streaks flowing downward on walls/columns!
    float streak = fbm3(vec3(vWorldPos.x * 2.4, vWorldPos.y * 0.24, vWorldPos.z * 2.4));
    float dripMask = smoothstep(0.56, 0.88, streak) * isVert;
    // 3. Patchy dust / soot stains on floors & walls
    float grimePatch = smoothstep(0.42, 0.85, fbm3(vWorldPos * 0.48 + vec3(7.1)));

    float dirt = clamp((risingDamp * 0.55 + dripMask * 0.36 + grimePatch * 0.22) * uWeathering, 0.0, 0.72);
    vec3 grimeTint = vec3(0.06, 0.055, 0.05);
    albedo = mix(albedo, albedo * 0.32 + grimeTint * 0.12, dirt);
    roughness = mix(roughness, 0.94, grimePatch * uWeathering * 0.35);
    roughness = mix(roughness, 0.48, risingDamp * uWeathering * 0.45);
  }

  // Sharp procedural wet puddle depressions on floors, curbs, and rain-slick cobbles!
  if (uWetEdge > 0.01) {
    float pNoise = fbm3(vec3(vWorldPos.x * 0.28, 0.5, vWorldPos.z * 0.28) + vec3(2.3, 0.0, 5.1));
    float micro = vnoise3(vWorldPos * 1.8);
    float upFace = smoothstep(0.55, 0.92, Ngeo.y);
    float lowBand = smoothstep(0.85, -0.05, vWorldPos.y);
    float wetPatch = smoothstep(0.44, 0.72, pNoise + (micro - 0.5) * 0.14) * max(upFace * lowBand, smoothstep(0.45, 0.0, vWorldPos.y) * 0.55);
    float w = wetPatch * uWetEdge;
    albedo *= mix(1.0, 0.40, w);
    roughness = mix(roughness, 0.07, w * w);
    // Calm water film smooths micro-normal bumps inside standing wet patches!
    N = normalize(mix(N, Ngeo, w * 0.65));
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
    float dirMod = mix(0.68, 1.28, saturate(dot(N, bDir) * 0.5 + 0.5));
    giIrr = max(lm.rgb, vec3(0.0)) * dirMod * uGIBoost;
    bakedAO = clamp(lm.a, 0.14, 1.0);
    skyVis = bn.a;
  } else {
    giIrr = sampleProbeGI(vWorldPos + Ngeo * 0.12, N);
  }

  float totalAO = ao * mix(0.30, 1.0, bakedAO);
  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  vec3 kD = (1.0 - metalness) * (1.0 - F0);
  vec3 indirectDiff = (uGIMode == 1)
    ? (albedo * vec3(0.015, 0.018, 0.022) * totalAO)
    : (kD * albedo * giIrr * totalAO);

  // Specular IBL: crisp wet / metallic / velvet-sheen reflection of baked SH environment + sky!
  vec3 R = reflect(-V, N);
  float NdotV = saturate(dot(N, V));
  float omv = max(1.0 - NdotV, 1e-4);
  vec3 F = F0 + (max(vec3(1.0 - roughness), F0) - F0) * (omv * omv * omv * omv * omv);
  vec3 probeRefl = sampleProbeGI(vWorldPos + R * 1.35, R);
  float up = saturate(R.y);
  float horiz = pow(max(1.0 - up, 1e-4), 2.8);
  vec3 ambSky = mix(uSkyZenith, uSkyHorizon, horiz);
  vec3 envRefl = mix(probeRefl * 1.45, ambSky, skyVis * (1.0 - roughness * 0.65) * 0.52);
  vec3 indirectSpec = (uGIMode == 1)
    ? vec3(0.0)
    : min(envRefl * F * mix(0.62, 1.45, metalness) * (1.0 - roughness * 0.72) * totalAO, vec3(5.0));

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
  fragColor = vec4(clamp(color, vec3(0.0), vec3(24.0)), 1.0);
}
`,h0=`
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
`,f0=`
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
  float n1 = vnoise3(vec3(p * 2.6, t * 0.18));
  float n2 = vnoise3(vec3(p * 2.6 + vec2(0.12, 0.0), t * 0.18));
  float n3 = vnoise3(vec3(p * 2.6 + vec2(0.0, 0.12), t * 0.18));
  vec2 d = vec2(n2 - n1, n3 - n1) * 0.028; // Ultra-still mirror-like rainwater puddle!
  float r = length(p);
  float ring = sin(r * 13.0 - t * 3.6) * exp(-r * 0.95) * 0.006;
  d += (r > 0.01 ? (p / r) * ring : vec2(0.0));
  return normalize(vec3(-d.x, 1.0, -d.y));
}

void main() {
  if (vDepth <= 0.002) discard;

  vec3 V = normalize(uCamPos - vWorldPos);
  vec3 N = (uMirrorMode > 0.5)
    ? vec3(0.0, 1.0, 0.0)
    : calmRippleNormal(vWorldPos.xz, uTime);

  float distort = (uMirrorMode > 0.5) ? 0.005 : 0.022;
  vec2 tileGrad = (uMirrorMode > 0.5)
    ? vec2(vnoise3(vec3(vWorldPos.xz * 2.5, 1.3)) - 0.5, vnoise3(vec3(vWorldPos.xz * 2.5, 4.7)) - 0.5) * 0.14
    : N.xz;

  vec2 ndc = vClipPos.xy / max(vClipPos.w, 0.0001) * 0.5 + 0.5;
  vec2 reflUv = vec2(1.0 - ndc.x, 1.0 - ndc.y) + tileGrad * distort;
  reflUv = clamp(reflUv, 0.004, 0.996);

  vec3 rawRefl = texture(uPlanarRefl, reflUv).rgb;
  vec3 planarRefl = vec3(
    (isnan(rawRefl.x) || isinf(rawRefl.x)) ? 0.02 : max(rawRefl.x, 0.0),
    (isnan(rawRefl.y) || isinf(rawRefl.y)) ? 0.02 : max(rawRefl.y, 0.0),
    (isnan(rawRefl.z) || isinf(rawRefl.z)) ? 0.02 : max(rawRefl.z, 0.0)
  );
  // Crisp high-dynamic-range reflection preserves bright broken skylight & neon reflections!
  planarRefl = planarRefl / (vec3(1.0) + planarRefl * 0.20);

  float NdotV = saturate(dot(vec3(0.0, 1.0, 0.0), V));
  float omv = max(1.0 - NdotV, 1e-4);
  float schlick = 0.04 + 0.96 * (omv * omv * omv * omv * omv);

  vec3 gi = sampleProbeGI(vWorldPos + vec3(0.0, 0.25, 0.0), vec3(0.0, 1.0, 0.0));
  vec3 baseCol = uWaterTint * (0.16 + gi * 0.35);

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
    // Organic ragged rainwater puddle shoreline (like Afterlight's standing concrete/cobble pools!)
    float shoreNoise = vnoise3(vec3(vWorldPos.xz * 0.85, 1.7)) * 0.65
                     + vnoise3(vec3(vWorldPos.xz * 2.6, 4.3)) * 0.35;
    // Deep fountain basins (vDepth > 0.25) keep full solid edge; shallow puddles get jagged organic contours!
    float isShallow = smoothstep(0.26, 0.12, vDepth);
    float effDepth = vDepth - isShallow * (shoreNoise - 0.36) * 0.14;
    if (effDepth <= 0.004) discard;

    float fresnel = clamp(0.04 + schlick * 0.92, 0.04, 0.95);
    vec3 hRaw = uSunDir + V;
    vec3 H = hRaw * inversesqrt(max(dot(hRaw, hRaw), 1e-6));
    float ndh = dot(N, H);
    float spec = ndh > 0.01 ? pow(ndh, 720.0) * 0.35 : 0.0;
    vec3 glint = uSunColor * spec * (uGIMode == 2 ? 0.0 : 1.0);

    // Physical clear-dark rainwater: looking steeply down reveals dark wet stones underneath;
    // looking across at grazing angles turns into a crisp dark mirror of broken skylights & Gothic arches!
    float wetRim = smoothstep(0.004, 0.055, effDepth);
    float reflMix = clamp(fresnel * 1.45, 0.10, 0.96);
    surfCol = mix(baseCol * 0.35, mix(baseCol * 0.55, planarRefl * uReflStrength, reflMix) + glint, wetRim);
    // Deep fountain basin stays richer; shallow street/mall puddles stay glassy dark-transparent at steep angles!
    float baseOp = mix(0.26, 0.52, smoothstep(0.08, 0.28, vDepth));
    opacity = smoothstep(0.004, 0.036, effDepth) * clamp(mix(baseOp, 0.94, pow(fresnel, 0.85)), 0.0, 0.96);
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

  fragColor = vec4(clamp(surfCol, vec3(0.0), vec3(16.0)), opacity);
}
`,Se=`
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
`,m0=`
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

  fragColor = vec4(clamp(col, vec3(0.0), vec3(18.0)), alpha);
}
`,p0=`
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
  fragColor = vec4(clamp(em, vec3(0.0), vec3(20.0)), alpha);
}
`,v0=`
precision highp float;

uniform sampler2D uMap;
uniform float uGain;
uniform float uWaterY;
uniform float uClipWater;

in vec3 vWorldPos;
in vec2 vUv;
in vec3 vColor;

out vec4 fragColor;

void main() {
  if (uClipWater > 0.5 && vWorldPos.y < uWaterY - 0.04) discard;
  vec3 tex = texture(uMap, vUv).rgb;
  // Soft alpha feather at top edge so smoky skyline blends seamlessly into physical Rayleigh/Mie sky!
  float topFade = smoothstep(0.99, 0.68, vUv.y);
  float botFade = smoothstep(0.0, 0.06, vUv.y);
  float alpha = topFade * botFade;
  if (alpha < 0.01) discard;
  fragColor = vec4(tex * vColor * uGain, alpha);
}
`,x0=`
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,g0=`
precision highp float;
out vec4 fragColor;
void main() {
  fragColor = vec4(gl_FragCoord.z, 0.0, 0.0, 1.0);
}
`;function b0(e){const t=new qt;if(t.setAttribute("position",new Tt(e.positions,3)),t.setAttribute("normal",new Tt(e.normals,3)),t.setAttribute("uv",new Tt(e.uvs,2)),e.colors&&t.setAttribute("color",new Tt(e.colors,3)),e.lmUvs)t.setAttribute("aLmUv",new Tt(e.lmUvs,2));else{const s=new Float32Array(e.positions.length/3*2);s.fill(-1),t.setAttribute("aLmUv",new Tt(s,2))}return t.setIndex(new Tt(e.indices,1)),t.computeBoundingSphere(),t}function w0(e){const t=new qt;return t.setAttribute("position",new Tt(e.positions,3)),t.setAttribute("aDepth",new Tt(e.depths,1)),t.setAttribute("aFlow",new Tt(e.flows,2)),t.setIndex(new Tt(e.indices,1)),t.computeBoundingSphere(),t}function M0(){const e=new he(new Uint8Array([128,128,128,255]),1,1,Ot);return e.needsUpdate=!0,e}function y0(e,t){const s=e==="club",r=e==="london",n=s?380:680,a=new Float32Array(n*3),o=new Float32Array(n*3),l=s?15.5:r?11.5:16.5,c=s?16.5:r?22:23,u=s?4.8:r?10.5:10.2;for(let f=0;f<n;f++)a[f*3]=(Math.random()*2-1)*l,a[f*3+1]=.3+Math.random()*u,a[f*3+2]=(Math.random()*2-1)*c,o[f*3]=Math.random()*6.283,o[f*3+1]=.5+Math.random()*1.4,o[f*3+2]=.55+Math.random()*1.1;const d=new qt;d.setAttribute("position",new Tt(a,3)),d.setAttribute("aSeed",new Tt(o,3));const m=s?new dt(1.4,.55,.92):r?new dt(1.05,.62,.36):new dt(1.25,.95,.6),p=new St({glslVersion:Pt,transparent:!0,depthWrite:!1,blending:De,uniforms:{uTime:t.uTime,uPartColor:{value:m},uDriftUp:{value:r?.38:.06}},vertexShader:`
      in vec3 aSeed;
      uniform float uTime;
      uniform float uDriftUp;
      out float vAlpha;
      out float vTint;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.24 * aSeed.y + aSeed.x) * 0.65;
        p.y += mod(uTime * uDriftUp * aSeed.y + aSeed.x, 4.0) * 0.24 + cos(uTime * 0.20 * aSeed.y + aSeed.x) * 0.32;
        p.z += cos(uTime * 0.22 * aSeed.y - aSeed.x) * 0.65;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float dist = max(-mv.z, 0.5);
        vAlpha = smoothstep(26.0, 4.0, dist) * smoothstep(0.6, 2.0, dist) * (0.45 + 0.55 * sin(uTime * 1.3 + aSeed.x * 3.0));
        vAlpha = max(vAlpha, 0.0);
        vTint = fract(aSeed.x * 1.73);
        gl_PointSize = clamp((16.5 * aSeed.z) / dist, 1.2, 6.2);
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
        float soft = exp(-d2 * 19.0);
        vec3 col = mix(uPartColor, uPartColor.bgr * 0.7 + vec3(0.22), vTint * 0.30);
        fragColor = vec4(col * 0.72, soft * vAlpha * 0.52);
      }
    `}),v=new Oe(d,p);return v.frustumCulled=!1,v.renderOrder=5,v}const S0={mall:{base:"./media/textures/mall",pbr:["terrazzo","plaster","shutter","concrete","ceiling"],cards:["card_palm","card_ivy","decal_graffiti","signs"]},club:{base:"./media/textures/club",pbr:["marble","velvet","walnut","carpet","deco_mural"],cards:["onyx","neon_script"]},london:{base:"./media/textures/london",pbr:["cobbles","brick","rubble","sandbag","limestone","wallpaper"],cards:["signs","skyline"]}},P0={mall:ko,club:Do,london:Bo};async function Pe(e,t,s,r=()=>{}){const n=P0[e],a=S0[e];if(!n||!a)throw new Error(`Unknown architectural world: ${e}`);r("Loading architectural PBR & decal textures",.48);const o=new Ye,l=Math.min(8,t.capabilities.getMaxAnisotropy()),c={};function u(S,k=!1,A=!0){return new Promise((O,X)=>{o.load(S,Q=>{Q.wrapS=A?fe:Wt,Q.wrapT=A?fe:Wt,Q.anisotropy=l,Q.colorSpace=k?qe:Ze,Q.needsUpdate=!0,O(Q)},void 0,()=>X(new Error(`Failed to load texture ${S}`)))})}const d=[];for(const S of a.pbr)d.push(u(`${a.base}/${S}_albedo.webp`,!0,!0).then(k=>{c[`${S}_albedo`]=k})),d.push(u(`${a.base}/${S}_normal.webp`,!1,!0).then(k=>{c[`${S}_normal`]=k})),d.push(u(`${a.base}/${S}_orm.webp`,!1,!0).then(k=>{c[`${S}_orm`]=k}));for(const S of a.cards){const k=S==="skyline";d.push(u(`${a.base}/${S}.webp`,!0,k).then(A=>{c[S]=A}))}await Promise.all(d),r("Constructing world architecture & UV2 maps",.78);const m=n(640),p=m.skyConfig,v=new Ae,f=M0(),h=[],i={uSunDir:{value:new dt(...p.sunDir).normalize()},uSunColor:{value:new dt(...p.sunColor)},uTime:{value:0},uGIMode:{value:0},uGIBoost:{value:e==="club"?2.05:e==="mall"?1.02:.96},uFlashlight:{value:0},uCamPos:{value:new dt},uCamDir:{value:new dt(0,0,-1)},uWorldSize:{value:m.worldSize},uWaterY:{value:m.waterY},uSkyZenith:{value:new dt(...p.skyZenith)},uSkyHorizon:{value:new dt(...p.skyHorizon)},uFogCool:{value:new dt(...p.fogCool)},uFogWarm:{value:new dt(...p.fogWarm)},uFogDensity:{value:p.fogDensity},uProbeSH0:{value:s.probeSH0},uProbeSHX:{value:s.probeSHX},uProbeSHY:{value:s.probeSHY},uProbeSHZ:{value:s.probeSHZ},uProbeMin:{value:s.probeMin},uProbeMax:{value:s.probeMax},uTerrainGI:{value:s.terrainGITex},uTerrainBent:{value:s.terrainBentTex},uShadowMap:{value:f},uShadowMatrix:{value:new Ht},uShadowTexelSize:{value:new oe(1/2048,1/2048)},uPlanarRefl:{value:f},uClipWater:{value:0}},g=new St({glslVersion:Pt,vertexShader:x0,fragmentShader:g0}),P=new zt(new Ue(2,2,2),new St({glslVersion:Pt,side:He,depthWrite:!1,depthTest:!0,uniforms:{uSunDir:i.uSunDir,uSkyZenith:i.uSkyZenith,uSkyHorizon:i.uSkyHorizon,uSkyMie:{value:new dt(...p.skyMie)},uSunDiscColor:{value:new dt(...p.sunDiscColor)},uSkyScale:{value:p.skyScale}},vertexShader:uo,fragmentShader:ho}));P.frustumCulled=!1,P.renderOrder=-10,v.add(P);const b={terrazzo:{tex:"terrazzo",rough:.42,metal:0,normalScale:1.05,wetEdge:.65,weathering:.65},plaster:{tex:"plaster",rough:.88,metal:0,normalScale:1.35,weathering:.82},shutter:{tex:"shutter",rough:.46,metal:.68,normalScale:1.25,weathering:.55},concrete:{tex:"concrete",rough:.8,metal:0,normalScale:1.25,wetEdge:.45,weathering:.78},ceiling:{tex:"ceiling",rough:.9,metal:0,normalScale:1.3,weathering:.55,doubleSide:!0},accent:{tex:null,rough:.44,metal:.52,normalScale:.5,weathering:.45},glass:{tex:null,rough:.14,metal:.1,normalScale:.2,weathering:.15},marble:{tex:"marble",rough:.14,metal:.06,normalScale:.45,clubSparkle:1,weathering:0},velvet:{tex:"velvet",rough:.86,metal:0,normalScale:1.35,clubSparkle:1,doubleSide:!0,weathering:0},walnut:{tex:"walnut",rough:.44,metal:.05,normalScale:1.35,clubSparkle:1,weathering:0},carpet:{tex:"carpet",rough:.9,metal:0,normalScale:.9,clubSparkle:1,weathering:0},deco_mural:{tex:"deco_mural",rough:.36,metal:.62,normalScale:1.35,clubSparkle:1,weathering:0},brass:{tex:null,rough:.2,metal:.92,normalScale:.4,clubSparkle:1,weathering:0},bottle:{tex:null,rough:.08,metal:.14,normalScale:.2,clubSparkle:.5,weathering:0},mirrorball:{tex:null,rough:.06,metal:.98,normalScale:.2,weathering:0},cobbles:{tex:"cobbles",rough:.38,metal:0,normalScale:1.45,wetEdge:.95,weathering:.68},brick:{tex:"brick",rough:.88,metal:0,normalScale:1.4,wetEdge:.28,weathering:.85},limestone:{tex:"limestone",rough:.82,metal:0,normalScale:1.45,wetEdge:.3,weathering:.85},wallpaper:{tex:"wallpaper",rough:.88,metal:0,normalScale:1.35,weathering:.7},rubble:{tex:"rubble",rough:.9,metal:0,normalScale:1.45,wetEdge:.32,weathering:.72},sandbag:{tex:"sandbag",rough:.94,metal:0,normalScale:1.45,weathering:.62},timber:{tex:null,rough:.9,metal:0,normalScale:.6,weathering:.55},rediron:{tex:null,rough:.28,metal:.5,normalScale:.5,wetEdge:.35,weathering:.35},emissive:{tex:null,emissive:1,emissiveGain:e==="club"?.38:e==="london"?.3:.44}};let D=null,F=null;for(const S of m.meshes){if(!S.arrays.indices.length)continue;const k=b0(S.arrays);if(S.foliage){const U=c[S.foliageCard||"card_palm"]||f,_=S.foliageCard==="card_ivy",Z=new St({glslVersion:Pt,side:Ft,vertexColors:!0,uniforms:{...i,uMap:{value:U},uAlphaCutoff:{value:_?.38:.34},uTranslucency:{value:_?.42:.52},uSssTint:{value:new dt(.88,1.25,.44)},uRoughness:{value:.44},uWindAmp:{value:_?.018:.025},uWindFreq:{value:.75},uHanging:{value:_?1:0},uButterfly:{value:0}},vertexShader:ro,fragmentShader:io}),R=new St({glslVersion:Pt,side:Ft,uniforms:{uTime:i.uTime,uMap:{value:U},uAlphaCutoff:{value:_?.38:.34},uWindAmp:{value:_?.018:.025},uWindFreq:{value:.75},uHanging:{value:_?1:0}},vertexShader:lo,fragmentShader:co}),I=new zt(k,Z);v.add(I),S.castShadow&&h.push({mesh:I,depthMat:R});continue}if(S.decal){const U=c[S.decalTex]||f,_=S.decalTransparent!==!1,Z=new St({glslVersion:Pt,side:S.doubleSide?Ft:Ne,vertexColors:!0,transparent:_,depthWrite:!_,polygonOffset:_,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uMap:{value:U},uProbeSH0:i.uProbeSH0,uProbeSHX:i.uProbeSHX,uProbeSHY:i.uProbeSHY,uProbeSHZ:i.uProbeSHZ,uShadowMap:i.uShadowMap,uProbeMin:i.uProbeMin,uProbeMax:i.uProbeMax,uShadowMatrix:i.uShadowMatrix,uSunDir:i.uSunDir,uSunColor:i.uSunColor,uCamPos:i.uCamPos,uFogCool:i.uFogCool,uFogWarm:i.uFogWarm,uFogDensity:i.uFogDensity,uGIBoost:i.uGIBoost,uWaterY:i.uWaterY,uClipWater:i.uClipWater,uAlphaCutoff:{value:_?.08:0},uOpacity:{value:S.opacity??.96},uRoughness:{value:S.roughness??.55}},vertexShader:Se,fragmentShader:m0}),R=new zt(k,Z);_&&(R.renderOrder=3),v.add(R);continue}if(S.emissiveTex){const U=c[S.emissiveTex]||f,_=!!S.blackKey,Z=new St({glslVersion:Pt,side:Ft,vertexColors:!0,transparent:_,depthWrite:!_,blending:_?De:go,uniforms:{uMap:{value:U},uCamPos:i.uCamPos,uSunDir:i.uSunDir,uFogCool:i.uFogCool,uFogWarm:i.uFogWarm,uFogDensity:i.uFogDensity,uWaterY:i.uWaterY,uClipWater:i.uClipWater,uGain:{value:S.gain??2.4},uBlackKey:{value:_?1:0}},vertexShader:Se,fragmentShader:p0}),R=new zt(k,Z);_&&(R.renderOrder=4),v.add(R);continue}if(S.skyline){const U=c[S.skylineTex||"skyline"]||f,_=new St({glslVersion:Pt,side:Ft,vertexColors:!0,transparent:!0,depthWrite:!1,uniforms:{uMap:{value:U},uGain:{value:S.gain??1.25},uWaterY:i.uWaterY,uClipWater:i.uClipWater},vertexShader:Se,fragmentShader:v0}),Z=new zt(k,_);Z.renderOrder=-5,v.add(Z);continue}const A=b[S.material]||{tex:null,rough:.72,metal:0,normalScale:.85,weathering:.4},O=A.tex&&c[`${A.tex}_albedo`]?1:0,X=new St({glslVersion:Pt,side:A.doubleSide||S.doubleSide?Ft:Ne,vertexColors:!0,uniforms:{uSunDir:i.uSunDir,uSunColor:i.uSunColor,uTime:i.uTime,uGIMode:i.uGIMode,uGIBoost:i.uGIBoost,uFlashlight:i.uFlashlight,uCamPos:i.uCamPos,uCamDir:i.uCamDir,uWorldSize:i.uWorldSize,uWaterY:i.uWaterY,uSkyZenith:i.uSkyZenith,uSkyHorizon:i.uSkyHorizon,uFogCool:i.uFogCool,uFogWarm:i.uFogWarm,uFogDensity:i.uFogDensity,uProbeSH0:i.uProbeSH0,uProbeSHX:i.uProbeSHX,uProbeSHY:i.uProbeSHY,uProbeSHZ:i.uProbeSHZ,uProbeMin:i.uProbeMin,uProbeMax:i.uProbeMax,uTerrainGI:i.uTerrainGI,uTerrainBent:i.uTerrainBent,uShadowMap:i.uShadowMap,uShadowMatrix:i.uShadowMatrix,uShadowTexelSize:i.uShadowTexelSize,uAlbedoMap:{value:O?c[`${A.tex}_albedo`]:f},uNormalMap:{value:O?c[`${A.tex}_normal`]:f},uOrmMap:{value:O?c[`${A.tex}_orm`]:f},uUseTex:{value:O},uNormalScale:{value:A.normalScale??.9},uRoughnessBase:{value:A.rough??.7},uMetalness:{value:A.metal??0},uUseFloorLM:{value:0},uEmissive:{value:A.emissive??0},uEmissiveGain:{value:A.emissiveGain??.4},uClipWater:i.uClipWater,uWetEdge:{value:A.wetEdge??0},uWeathering:{value:A.weathering??0},uClubSparkle:{value:A.clubSparkle??0}},vertexShader:u0,fragmentShader:d0}),Q=new zt(k,X);S.dynamicSpinPos&&(Q.position.set(...S.dynamicSpinPos),D=Q),A.emissive&&(F=X),v.add(Q),S.castShadow&&h.push({mesh:Q,depthMat:g})}const N=new St({glslVersion:Pt,transparent:!0,depthWrite:!1,uniforms:{uSunDir:i.uSunDir,uSunColor:i.uSunColor,uTime:i.uTime,uGIMode:i.uGIMode,uGIBoost:i.uGIBoost,uCamPos:i.uCamPos,uFogCool:i.uFogCool,uFogWarm:i.uFogWarm,uFogDensity:i.uFogDensity,uProbeSH0:i.uProbeSH0,uProbeSHX:i.uProbeSHX,uProbeSHY:i.uProbeSHY,uProbeSHZ:i.uProbeSHZ,uProbeMin:i.uProbeMin,uProbeMax:i.uProbeMax,uTerrainBent:i.uTerrainBent,uShadowMap:i.uShadowMap,uShadowMatrix:i.uShadowMatrix,uPlanarRefl:i.uPlanarRefl,uMirrorMode:{value:m.isMirrorFloor?1:0},uReflStrength:{value:m.isMirrorFloor?.94:.92},uWaterTint:{value:e==="london"?new dt(.012,.015,.02):new dt(.009,.022,.024)}},vertexShader:h0,fragmentShader:f0}),Y=new zt(w0(m.waterGeo),N);Y.renderOrder=2,v.add(Y);const M=y0(e,i);v.add(M);function x(S){if(D&&(D.rotation.y=S*.24),F)if(e==="mall"){const k=.93+.07*Math.sin(S*23)*Math.sin(S*7.3);F.uniforms.uEmissiveGain.value=.44*k}else e==="london"&&(F.uniforms.uEmissiveGain.value=.26+.07*Math.sin(S*2.4)*Math.cos(S*1.1))}function y(){const S=new Set,k=new Set;v.traverse(A=>{A.geometry&&k.add(A.geometry),A.material&&S.add(A.material)});for(const A of h)A.depthMat&&S.add(A.depthMat);for(const A of k)A.dispose();for(const A of S)A.dispose();for(const A of Object.values(c))A?.dispose();f.dispose(),s.dispose?.()}return{id:e,scene:v,shared:i,dummyTex:f,shadowCasters:h,waterMesh:Y,waterY:m.waterY,pollenPts:M,vistas:m.vistas,navigation:m.navigation,skyConfig:p,update:x,updateFauna:x,dispose:y}}const ge=[{id:"sylva",shortName:"Sylva",tag:"Primeval Forest",title:"Sylva",kicker:"Golden Hour · C++ Multi-Bounce GI · HDR",subtitle:"Walk through a pristine old-growth forest at golden hour. Sunlight filters through centuries of fir, beech, and birch canopy onto velvet moss, sword ferns, woodland fungi, and a crystal stream.",accent:"#f2c06b",accentGlow:"rgba(242, 192, 107, 0.30)",bakedPath:"./media/baked",techNote:"4-bounce C++ SAH-BVH path-traced HDR lightmap (512²) + 18,144 3D L1 SH irradiance probes · real-time planar creek reflections · volumetric sunbeams · AgX HDR.",vistas:xe,async load(e,t){const s=await ue(t,this.bakedPath);return c0(e,s,t)}},{id:"mall",shortName:"Meridian",tag:"Abandoned Mall",title:"Meridian Galleria",kicker:"Late Afternoon · Vaulted Skylight · C++ 4-Bounce GI",subtitle:"Wander a silent two-story 1990s shopping mall reclaimed by afternoon light. Broken skylight trusses cast geometric shadows across cracked terrazzo, a rain-filled fountain, overgrown palms, and walkable frozen escalators.",accent:"#5ad4c6",accentGlow:"rgba(90, 212, 198, 0.30)",bakedPath:"./media/baked/mall",techNote:"4-bounce C++ SAH-BVH skylight + 90s neon emissive NEE path-traced lightmap (384²) + 12,288 3D L1 SH probes · walkable two-level mezzanine · planar rainwater mirror.",vistas:eo,async load(e,t){const s=await ue(t,this.bakedPath);return Pe("mall",e,s,t)}},{id:"club",shortName:"Club Velour",tag:"Empty Lounge",title:"Club Velour",kicker:"After Hours · Pure Neon Emissive GI · HDR",subtitle:"Step inside an empty subterranean velvet lounge long after closing time. Glowing magenta coves, a backlit amber cocktail bar, draped crimson cabanas, and a turning mirror ball shimmer across polished black marble.",accent:"#f06ba8",accentGlow:"rgba(240, 107, 168, 0.32)",bakedPath:"./media/baked/club",techNote:"100% indoor C++ 4-bounce emissive area-light NEE (432 neon & bar emitters) · 384² floor lightmap + 10,240 3D L1 SH probes · planar Nero Marquina marble mirror · orbiting mirror-ball sparkles.",vistas:oo,async load(e,t){const s=await ue(t,this.bakedPath);return Pe("club",e,s,t)}},{id:"london",shortName:"London 1940",tag:"Post-Blitz Dawn",title:"London 1940",kicker:"Smoky Sunrise · Blitz Morning · C++ 4-Bounce GI",subtitle:"Stand on a quiet rain-slicked London cobblestone street at dawn after an overnight raid. Low amber sunlight streams through roofless Victorian Gothic church arches past soot-stained brick, sandbags, glowing embers, and an intact red telephone box.",accent:"#e89152",accentGlow:"rgba(232, 145, 82, 0.30)",bakedPath:"./media/baked/london",techNote:"4-bounce C++ SAH-BVH dawn sky + smoldering hearth emissive GI (384² lightmap + 12,240 3D L1 SH probes) · planar cobblestone puddle mirrors · volumetric dawn shafts.",vistas:so,async load(e,t){const s=await ue(t,this.bakedPath);return Pe("london",e,s,t)}}];function Ve(e){return ge.find(t=>t.id===e)||ge[0]}const C0=`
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

  // World-space AO radius scaled smoothly to screen space (grounds crevices from 0.05m .. 1.05m!)
  float worldRadius = mix(0.62, 1.15, clamp(linZ / 16.0, 0.0, 1.0));
  float projScale = uProj[1][1] * 0.5;
  float screenRadius = clamp((worldRadius * projScale) / linZ, 0.008, 0.085);
  float aspect = uTexelSize.x / max(uTexelSize.y, 1e-6);

  float noise = ign(gl_FragCoord.xy);
  float baseAngle = noise * PI * 0.5;
  float stepJitter = fract(noise * 7.31);

  float occ = 0.0;
  const int DIRS = 4;
  const int STEPS = 4;

  for (int d = 0; d < DIRS; d++) {
    float ang = baseAngle + (float(d) / float(DIRS)) * PI;
    vec2 dir = vec2(cos(ang) * aspect, sin(ang));

    float maxHPos = 0.0;
    float maxHNeg = 0.0;

    for (int s = 0; s < STEPS; s++) {
      float frac = (float(s) + 0.35 + 0.55 * stepJitter) / float(STEPS);
      vec2 off = dir * (screenRadius * frac * frac);

      // Positive slice direction
      vec2 uvP = vUv + off;
      if (uvP.x > 0.002 && uvP.x < 0.998 && uvP.y > 0.002 && uvP.y < 0.998) {
        float dP = texture(tDepth, uvP).r;
        if (dP < 0.9994) {
          vec3 diff = viewPosFromDepth(uvP, dP) - P;
          float dist2 = dot(diff, diff);
          float dist = sqrt(max(dist2, 1e-6));
          float falloff = clamp(1.0 - dist / (worldRadius * 1.35), 0.0, 1.0);
          float h = max(dot(N, diff / dist) - 0.14, 0.0) * falloff * falloff;
          maxHPos = max(maxHPos, h);
        }
      }

      // Negative slice direction
      vec2 uvN = vUv - off;
      if (uvN.x > 0.002 && uvN.x < 0.998 && uvN.y > 0.002 && uvN.y < 0.998) {
        float dN = texture(tDepth, uvN).r;
        if (dN < 0.9994) {
          vec3 diff = viewPosFromDepth(uvN, dN) - P;
          float dist2 = dot(diff, diff);
          float dist = sqrt(max(dist2, 1e-6));
          float falloff = clamp(1.0 - dist / (worldRadius * 1.35), 0.0, 1.0);
          float h = max(dot(N, diff / dist) - 0.14, 0.0) * falloff * falloff;
          maxHNeg = max(maxHNeg, h);
        }
      }
    }
    occ += 0.5 * (maxHPos + maxHNeg);
  }

  occ /= float(DIRS);
  float ao = clamp(1.0 - occ * 1.75, 0.18, 1.0);
  ao = pow(ao, 1.18);

  // Short-Range Screen-Space Sun Contact Shadows (0.04m .. 0.85m along sun ray!)
  float contactShadow = 1.0;
  if (uHasSun > 0.5 && linZ < 24.0 && dot(N, uSunDirView) > 0.04) {
    float marchDist = mix(0.45, 0.90, clamp(linZ / 18.0, 0.0, 1.0));
    float thickness = mix(0.06, 0.24, clamp(linZ / 20.0, 0.0, 1.0));
    float hitShadow = 0.0;
    const int CS_STEPS = 7;
    for (int i = 1; i <= CS_STEPS; i++) {
      float t = ((float(i) - 0.3 + 0.5 * stepJitter) / float(CS_STEPS)) * marchDist;
      vec3 sampleP = P + uSunDirView * t;
      vec4 clip = uProj * vec4(sampleP, 1.0);
      vec2 suv = (clip.xy / max(clip.w, 1e-5)) * 0.5 + 0.5;
      if (suv.x < 0.003 || suv.x > 0.997 || suv.y < 0.003 || suv.y > 0.997) break;
      float sd = texture(tDepth, suv).r;
      if (sd >= 0.9994) continue;
      vec3 sceneP = viewPosFromDepth(suv, sd);
      float dz = sceneP.z - sampleP.z; // Positive means scene surface is closer to camera than ray -> occluded!
      if (dz > 0.018 && dz < thickness) {
        float fade = 1.0 - float(i) / float(CS_STEPS + 1);
        hitShadow = max(hitShadow, fade);
      }
    }
    contactShadow = mix(1.0, 0.42, hitShadow * smoothstep(24.0, 14.0, linZ));
  }

  fragColor = vec4(ao, contactShadow, linZ, 1.0);
}
`,T0=`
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

  const float wSpat[4] = float[](0.30, 0.24, 0.14, 0.07);
  vec2 sum = center.rg * wSpat[0];
  float wSum = wSpat[0];
  float depthSigma = max(0.06, cZ * 0.045);

  for (int i = 1; i <= 3; i++) {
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
`;function k0(e){try{const t=e.getExtension("WEBGL_debug_renderer_info"),s=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER),r=String(s||"").toLowerCase();return r.includes("swiftshader")||r.includes("llvmpipe")||r.includes("softpipe")||r.includes("microsoft basic render")}catch{return!1}}function fo(){if(typeof window>"u")return!1;const e=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches,t=/iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent||"");return!!(e||t||navigator.maxTouchPoints>1&&window.innerWidth<1100)}const Ce={compat:{dpr:1,shadowSize:1536,reflW:448,reflH:252,volScale:.4,volSteps:18,ssaoScale:.5,reflEveryN:2,bloomScale:.25},mobile:{dpr:1.5,shadowSize:2048,reflW:512,reflH:288,volScale:.45,volSteps:20,ssaoScale:.5,reflEveryN:1,bloomScale:.35},medium:{dpr:1.25,shadowSize:2048,reflW:640,reflH:360,volScale:.5,volSteps:22,ssaoScale:.5,reflEveryN:1,bloomScale:.35},high:{dpr:1.5,shadowSize:3072,reflW:854,reflH:480,volScale:.5,volSteps:30,ssaoScale:.5,reflEveryN:1,bloomScale:.5},ultra:{dpr:2,shadowSize:4096,reflW:1024,reflH:576,volScale:.65,volSteps:38,ssaoScale:.65,reflEveryN:1,bloomScale:.5}};class A0{constructor(t,s=()=>{}){this.canvas=t;const r=typeof window<"u"&&window.location.search.includes("capture=1");this.renderer=new bo({canvas:t,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:r,stencil:!1,depth:!0}),this.renderer.autoClear=!1,this.renderer.outputColorSpace=wo,this.renderer.toneMapping=Mo;const n=this.renderer.getContext();this.isSoftware=k0(n),this.isMobile=fo(),this.maxFragSamplers=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),this.qualityName=this.isSoftware?"compat":this.isMobile?"mobile":"high",this.preset=Ce[this.qualityName],this.width=window.innerWidth,this.height=window.innerHeight,this.frameCount=0,this.exposureBase=.96,this.currentExposure=.96,this.volumetricIntensity=.48,this.bodyCamLens=.65,this.ssaoStrength=.85,this.contrastBoost=.45,this.hasSun=!0,this.sunCam=new Ie(-26,26,26,-26,1,125),this.sunDir=new dt(Gt[0],Gt[1],Gt[2]).normalize(),this.shadowExtent=26,this.shadowFocusDist=11,this.useCanopyAdaptation=!0,this.sunShadowMatrix=new Ht,this.lastShadowPos=new dt(999,999,999),this._sunDirView=new dt,this._normalMat3=new yo,this.reflCam=new Xe,this.postCam=new Ie(-1,1,1,-1,0,1);const a=new So(2,2);this.ssaoMat=new St({glslVersion:Pt,depthTest:!1,depthWrite:!1,uniforms:{tDepth:{value:null},uProj:{value:new Ht},uInvProj:{value:new Ht},uTexelSize:{value:new oe(1/640,1/360)},uSunDirView:{value:new dt(0,1,0)},uHasSun:{value:1},uTime:{value:0}},vertexShader:te,fragmentShader:C0}),this.ssaoBlurMat=new St({glslVersion:Pt,depthTest:!1,depthWrite:!1,uniforms:{tInput:{value:null},uDirection:{value:new oe(1/640,0)}},vertexShader:te,fragmentShader:T0}),this.volMat=new St({glslVersion:Pt,depthTest:!1,depthWrite:!1,uniforms:{tDepth:{value:null},uShadowMap:{value:null},uInvProj:{value:new Ht},uInvView:{value:new Ht},uShadowMatrix:{value:new Ht},uCamPos:{value:new dt},uSunDir:{value:this.sunDir},uSunColor:{value:new dt(14.5,9,3.6)},uVolColor:{value:new dt(1.12,.78,.36)},uTime:{value:0},uSteps:{value:this.preset.volSteps},uIntensity:{value:this.volumetricIntensity}},vertexShader:te,fragmentShader:o0}),this.blurMat=new St({glslVersion:Pt,depthTest:!1,depthWrite:!1,uniforms:{tInput:{value:null},uDirection:{value:new oe(1/512,0)},uThreshold:{value:0}},vertexShader:te,fragmentShader:s0}),this.compMat=new St({glslVersion:Pt,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:null},tVolumetric:{value:null},tBloom:{value:null},tSSAO:{value:null},uExposure:{value:this.currentExposure},uTime:{value:0},uBodyCamLens:{value:this.bodyCamLens},uSSAOStrength:{value:this.ssaoStrength},uContrastBoost:{value:this.contrastBoost}},vertexShader:te,fragmentShader:a0}),this.postMesh=new zt(a,this.compMat),this.postScene=new Ae,this.postScene.add(this.postMesh),this._initTargets(),t.addEventListener("webglcontextlost",o=>{o.preventDefault(),s()})}setQuality(t){t==="auto"&&(t=this.isSoftware?"compat":this.isMobile?"mobile":"high"),Ce[t]&&(this.qualityName=t,this.preset=Ce[t],this.volMat.uniforms.uSteps.value=this.preset.volSteps,this._disposeTargets(),this._initTargets(),this.lastShadowPos.set(999,999,999))}_disposeTargets(){this.shadowRT?.dispose(),this.planarReflRT?.dispose(),this.hdrRT?.dispose(),this.ssaoRT1?.dispose(),this.ssaoRT2?.dispose(),this.volRT?.dispose(),this.volBlurRT?.dispose(),this.bloomRT1?.dispose(),this.bloomRT2?.dispose()}_initTargets(){const t=this.preset,s=Math.min(window.devicePixelRatio||1,t.dpr);this.renderer.setPixelRatio(s),this.renderer.setSize(this.width,this.height,!1);const r=Math.max(1,Math.floor(this.width*s)),n=Math.max(1,Math.floor(this.height*s)),a=new Fe(t.shadowSize,t.shadowSize);a.type=We,a.minFilter=jt,a.magFilter=jt,this.shadowRT=new Vt(t.shadowSize,t.shadowSize,{minFilter:jt,magFilter:jt,format:Ot,type:Ge,depthTexture:a}),this.planarReflRT=new Vt(t.reflW,t.reflH,{minFilter:It,magFilter:It,format:Ot,type:ee,depthBuffer:!0});const o=new Fe(r,n);o.type=We,o.minFilter=jt,o.magFilter=jt,this.hdrRT=new Vt(r,n,{minFilter:It,magFilter:It,format:Ot,type:ee,depthTexture:o});const l={minFilter:It,magFilter:It,format:Ot,type:ee,depthBuffer:!1},c=Math.max(64,Math.floor(r*(t.ssaoScale||.5))),u=Math.max(36,Math.floor(n*(t.ssaoScale||.5)));this.ssaoRT1=new Vt(c,u,l),this.ssaoRT2=new Vt(c,u,l);const d=Math.max(64,Math.floor(r*t.volScale)),m=Math.max(36,Math.floor(n*t.volScale));this.volRT=new Vt(d,m,l),this.volBlurRT=new Vt(d,m,l);const p=Math.max(64,Math.floor(r*t.bloomScale)),v=Math.max(36,Math.floor(n*t.bloomScale));this.bloomRT1=new Vt(p,v,l),this.bloomRT2=new Vt(p,v,l)}resize(t,s){this.width=Math.max(1,t),this.height=Math.max(1,s),this._disposeTargets(),this._initTargets()}configureWorld(t,s=0){const r=t.skyConfig||{};r.sunDir&&this.sunDir.set(r.sunDir[0],r.sunDir[1],r.sunDir[2]).normalize(),r.sunColor?(this.volMat.uniforms.uSunColor.value.set(r.sunColor[0],r.sunColor[1],r.sunColor[2]),this.hasSun=r.sunColor[0]+r.sunColor[1]+r.sunColor[2]>.05):this.hasSun=!0,r.volumetricColor&&this.volMat.uniforms.uVolColor.value.set(r.volumetricColor[0],r.volumetricColor[1],r.volumetricColor[2]),this.volumetricIntensity=r.volumetricIntensity??.45,this.shadowExtent=r.shadowExtent??26,this.shadowFocusDist=r.shadowFocusDist??11,this.useCanopyAdaptation=!!r.useCanopyAdaptation,this.ssaoStrength=r.ssaoStrength??(t.id==="sylva"?.55:.92),this.contrastBoost=r.contrastBoost??(t.id==="sylva"?.15:.85),this.worldExposureBase=r.exposureBase??.96,this.exposureBase=this.worldExposureBase*Math.pow(2,s),this.currentExposure=this.exposureBase,this.lastShadowPos.set(999,999,999),this.frameCount=0}_updateSunShadowMap(t,s){const r=new dt;s.getWorldDirection(r);const n=s.position.clone().addScaledVector(r,this.shadowFocusDist);n.y=Math.max(n.y,1);const a=n.distanceTo(this.lastShadowPos)>.35;if(this.isSoftware&&!a&&this.frameCount>2&&this.frameCount%4!==0)return;this.lastShadowPos.copy(n);const o=this.shadowExtent;this.sunCam.left=-o,this.sunCam.right=o,this.sunCam.top=o,this.sunCam.bottom=-o,this.sunCam.near=1,this.sunCam.far=128,this.sunCam.updateProjectionMatrix(),this.sunCam.position.copy(n).addScaledVector(this.sunDir,56),this.sunCam.lookAt(n),this.sunCam.updateMatrixWorld(!0);const l=this.preset.shadowSize,c=o*2/l,u=n.clone().applyMatrix4(this.sunCam.matrixWorldInverse);u.x=Math.round(u.x/c)*c,u.y=Math.round(u.y/c)*c;const d=u.applyMatrix4(this.sunCam.matrixWorld);this.sunCam.position.copy(d).addScaledVector(this.sunDir,56),this.sunCam.lookAt(d),this.sunCam.updateMatrixWorld(!0),this.sunShadowMatrix.multiplyMatrices(this.sunCam.projectionMatrix,this.sunCam.matrixWorldInverse),t.shared.uShadowMatrix.value.copy(this.sunShadowMatrix),t.shared.uShadowTexelSize.value.set(1/l,1/l);const m=this.renderer,p=new Set,v=[];for(const h of t.shadowCasters)p.add(h.mesh),v.push(h.mesh.material),h.mesh.material=h.depthMat;const f=[];for(const h of t.scene.children)!p.has(h)&&h.visible&&(h.visible=!1,f.push(h));t.shared.uShadowMap.value=t.dummyTex,m.setRenderTarget(this.shadowRT),m.clear(!0,!0,!1),m.render(t.scene,this.sunCam);for(let h=0;h<t.shadowCasters.length;h++)t.shadowCasters[h].mesh.material=v[h];for(const h of f)h.visible=!0;t.shared.uShadowMap.value=this.shadowRT.depthTexture}_renderPlanarReflection(t,s){if(!t.waterMesh||this.frameCount%this.preset.reflEveryN!==0&&this.frameCount>1)return;const r=t.waterY??gt;this.reflCam.fov=s.fov,this.reflCam.aspect=s.aspect,this.reflCam.near=s.near,this.reflCam.far=s.far,this.reflCam.updateProjectionMatrix();const n=new dt;s.getWorldDirection(n);const a=s.position.clone().add(n);this.reflCam.position.set(s.position.x,2*r-s.position.y,s.position.z);const o=new dt(a.x,2*r-a.y,a.z);this.reflCam.up.set(0,-1,0),this.reflCam.lookAt(o),this.reflCam.updateMatrixWorld(!0),t.shared.uClipWater.value=1,t.shared.uCamPos.value.copy(this.reflCam.position),t.shared.uPlanarRefl.value=t.dummyTex,t.waterMesh.visible=!1,t.pollenPts&&(t.pollenPts.visible=!1);const l=this.renderer;l.setRenderTarget(this.planarReflRT),l.clear(!0,!0,!1),l.render(t.scene,this.reflCam),t.waterMesh.visible=!0,t.pollenPts&&(t.pollenPts.visible=!0),t.shared.uClipWater.value=0,t.shared.uPlanarRefl.value=this.planarReflRT.texture}render(t,s,r,n){this.frameCount++,t.shared.uTime.value=r,t.update?t.update(r,n):t.updateFauna&&t.updateFauna(r),this._updateSunShadowMap(t,s),this._renderPlanarReflection(t,s),s.updateMatrixWorld(!0),t.shared.uCamPos.value.copy(s.position),s.getWorldDirection(t.shared.uCamDir.value);const a=this.renderer;a.setRenderTarget(this.hdrRT),a.clear(!0,!0,!1),a.render(t.scene,s),this._normalMat3.setFromMatrix4(s.matrixWorldInverse),this._sunDirView.copy(this.sunDir).applyMatrix3(this._normalMat3).normalize(),this.ssaoMat.uniforms.tDepth.value=this.hdrRT.depthTexture,this.ssaoMat.uniforms.uProj.value.copy(s.projectionMatrix),this.ssaoMat.uniforms.uInvProj.value.copy(s.projectionMatrixInverse),this.ssaoMat.uniforms.uTexelSize.value.set(1/this.hdrRT.width,1/this.hdrRT.height),this.ssaoMat.uniforms.uSunDirView.value.copy(this._sunDirView),this.ssaoMat.uniforms.uHasSun.value=this.hasSun?1:0,this.ssaoMat.uniforms.uTime.value=r,this.postMesh.material=this.ssaoMat,a.setRenderTarget(this.ssaoRT1),a.render(this.postScene,this.postCam),this.postMesh.material=this.ssaoBlurMat,this.ssaoBlurMat.uniforms.tInput.value=this.ssaoRT1.texture,this.ssaoBlurMat.uniforms.uDirection.value.set(1/this.ssaoRT1.width,0),a.setRenderTarget(this.ssaoRT2),a.render(this.postScene,this.postCam),this.ssaoBlurMat.uniforms.tInput.value=this.ssaoRT2.texture,this.ssaoBlurMat.uniforms.uDirection.value.set(0,1/this.ssaoRT1.height),a.setRenderTarget(this.ssaoRT1),a.render(this.postScene,this.postCam),this.volMat.uniforms.tDepth.value=this.hdrRT.depthTexture,this.volMat.uniforms.uShadowMap.value=this.shadowRT.depthTexture,this.volMat.uniforms.uInvProj.value.copy(s.projectionMatrixInverse),this.volMat.uniforms.uInvView.value.copy(s.matrixWorld),this.volMat.uniforms.uShadowMatrix.value.copy(this.sunShadowMatrix),this.volMat.uniforms.uCamPos.value.copy(s.position),this.volMat.uniforms.uTime.value=r,this.volMat.uniforms.uIntensity.value=t.shared.uGIMode.value===0?this.volumetricIntensity:0,this.postMesh.material=this.volMat,a.setRenderTarget(this.volRT),a.render(this.postScene,this.postCam),this.postMesh.material=this.blurMat,this.blurMat.uniforms.uThreshold.value=0,this.blurMat.uniforms.tInput.value=this.volRT.texture,this.blurMat.uniforms.uDirection.value.set(1/this.volRT.width,0),a.setRenderTarget(this.volBlurRT),a.render(this.postScene,this.postCam),this.blurMat.uniforms.tInput.value=this.volBlurRT.texture,this.blurMat.uniforms.uDirection.value.set(0,1/this.volRT.height),a.setRenderTarget(this.volRT),a.render(this.postScene,this.postCam),this.blurMat.uniforms.uThreshold.value=t.id==="club"?1.15:1.55,this.blurMat.uniforms.tInput.value=this.hdrRT.texture,this.blurMat.uniforms.uDirection.value.set(1/this.bloomRT1.width,0),a.setRenderTarget(this.bloomRT1),a.render(this.postScene,this.postCam),this.blurMat.uniforms.uThreshold.value=0,this.blurMat.uniforms.tInput.value=this.bloomRT1.texture,this.blurMat.uniforms.uDirection.value.set(0,1/this.bloomRT2.height),a.setRenderTarget(this.bloomRT2),a.render(this.postScene,this.postCam);const o=this.useCanopyAdaptation?ve(s.position.x,s.position.z):.45,l=Math.max(0,t.shared.uCamDir.value.dot(this.sunDir)),c=t.id==="club"?0:l*.14,u=this.exposureBase*(1.1-o*.14-c),d=1-Math.exp(-Math.min(n,.1)*1.8);this.currentExposure+=(u-this.currentExposure)*d,this.compMat.uniforms.tScene.value=this.hdrRT.texture,this.compMat.uniforms.tVolumetric.value=this.volRT.texture,this.compMat.uniforms.tBloom.value=this.bloomRT2.texture,this.compMat.uniforms.tSSAO.value=this.ssaoRT1.texture,this.compMat.uniforms.uExposure.value=this.currentExposure,this.compMat.uniforms.uTime.value=r,this.compMat.uniforms.uBodyCamLens.value=this.bodyCamLens,this.compMat.uniforms.uSSAOStrength.value=this.ssaoStrength,this.compMat.uniforms.uContrastBoost.value=this.contrastBoost,this.postMesh.material=this.compMat,a.setRenderTarget(null),a.clear(!0,!1,!1),a.render(this.postScene,this.postCam)}}class D0{constructor(t,s,r,n={}){this.camera=t,this.dom=s,this.colliders=r?.colliders||[],this.steppingStones=r?.steppingStones||[],this.logs=r?.logs||[],this.navigation=null,this.vistas=xe,this.onFootstep=n.onFootstep||(()=>{}),this.onPointerLockChange=n.onPointerLockChange||(()=>{}),this.onToggleFlashlight=n.onToggleFlashlight||(()=>{}),this.pos=new dt,this.vel=new dt,this.yaw=0,this.pitch=0,this.targetYaw=0,this.targetPitch=0,this.eyeHeightStand=1.62,this.eyeHeightCrouch=.86,this.currentEyeH=this.eyeHeightStand,this.bodyCamStrength=1,this.isLocked=!1,this.isDragging=!1,this.isActive=!1,this.keys=new Set,this.touchFwd=0,this.touchRight=0,this.touchCrouch=!1,this._lookTouchId=null,this._lookLastX=0,this._lookLastY=0,this.stridePhase=0,this.lastStepHalf=0,this.camRoll=0,this.lastYaw=0,this._bindEvents(),this.goToVista(this.vistas[0].id)}setWorld(t,s){this.vistas=s||t.vistas||xe,this.navigation=t.navigation||null,this.colliders=t.layout?.colliders||[],this.steppingStones=t.layout?.steppingStones||[],this.logs=t.layout?.logs||[],this.resetTouchState(),this.goToVista(this.vistas[0].id)}setTouchMove(t,s){this.touchFwd=vt(t,-1,1),this.touchRight=vt(s,-1,1)}setTouchCrouch(t){this.touchCrouch=!!t}resetTouchState(){this.touchFwd=0,this.touchRight=0,this._lookTouchId=null,this.isDragging=!1}_bindEvents(){window.addEventListener("keydown",s=>{const r=s.code;["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","KeyC","Space"].includes(r)&&this.keys.add(r),r==="KeyF"&&this.isActive&&this.onToggleFlashlight()}),window.addEventListener("keyup",s=>{this.keys.delete(s.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.resetTouchState()}),document.addEventListener("pointerlockchange",()=>{this.isLocked=document.pointerLockElement===this.dom,this.onPointerLockChange(this.isLocked)}),this.dom.addEventListener("mousedown",s=>{if(!(!this.isActive||s.button!==0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches)&&(this.isDragging=!0,!this.isLocked&&this.dom.requestPointerLock))try{const n=this.dom.requestPointerLock();n&&typeof n.catch=="function"&&n.catch(()=>{})}catch{}}),window.addEventListener("mouseup",()=>{this.isDragging=!1}),window.addEventListener("mousemove",s=>{if(!this.isActive||!this.isLocked&&!this.isDragging)return;const r=this.isLocked?.0021:.0034;this.targetYaw-=s.movementX*r,this.targetPitch=vt(this.targetPitch-s.movementY*r,-1.32,1.36)}),this.dom.addEventListener("touchstart",s=>{if(this.isActive&&(s.preventDefault(),this._lookTouchId===null))for(const r of s.changedTouches){this._lookTouchId=r.identifier,this._lookLastX=r.clientX,this._lookLastY=r.clientY;break}},{passive:!1}),this.dom.addEventListener("touchmove",s=>{if(!(!this.isActive||this._lookTouchId===null)){s.preventDefault();for(const r of s.changedTouches)if(r.identifier===this._lookTouchId){const n=r.clientX-this._lookLastX,a=r.clientY-this._lookLastY;this._lookLastX=r.clientX,this._lookLastY=r.clientY,this.targetYaw-=n*.0052,this.targetPitch=vt(this.targetPitch-a*.0046,-1.25,1.32);break}}},{passive:!1});const t=s=>{for(const r of s.changedTouches)if(r.identifier===this._lookTouchId){this._lookTouchId=null;break}};this.dom.addEventListener("touchend",t,{passive:!0}),this.dom.addEventListener("touchcancel",t,{passive:!0})}requestLock(){if(this.isActive=!0,!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches)&&this.dom.requestPointerLock)try{const s=this.dom.requestPointerLock();s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}getGroundInfo(t,s,r=this.pos.y){if(this.navigation)return this.navigation.getGroundInfo(t,s,r);let n=xt(t,s),a="duff";for(const o of this.steppingStones){const l=(t-o.x)/(o.rx*1.15),c=(s-o.z)/(o.rz*1.15);if(l*l+c*c<1){const u=o.y+o.ry*.56;u>n&&(n=u,a="stone")}}for(const o of this.logs){const l=o.end[0]-o.start[0],c=o.end[2]-o.start[2],u=l*l+c*c,d=vt(((t-o.start[0])*l+(s-o.start[2])*c)/u,0,1),m=o.start[0]+l*d,p=o.start[2]+c*d,v=B(o.radiusStart,o.radiusEnd,d);if(Math.hypot(t-m,s-p)<v*1.1){const f=B(o.start[1],o.end[1],d)+Math.sin(d*Math.PI)*.14+v*.92;f>n&&(n=f,a="wood")}}if(a==="duff")if(n<gt+.04)n=Math.max(n,gt-.58),a="water";else{const o=ze(t,s,n);o.rock>.48?a="stone":o.moss>.45?a="moss":a="duff"}return{y:n,surface:a}}goToVista(t){const s=this.vistas.find(d=>d.id===t)||this.vistas[0],r=s.startY??0,n=this.getGroundInfo(s.pos[0],s.pos[1],r),a=s.startY!==void 0?s.startY:n.y;this.pos.set(s.pos[0],a,s.pos[1]),this.vel.set(0,0,0);const o=a+this.eyeHeightStand,l=s.lookAt[0]-s.pos[0],c=s.lookAt[1]-o,u=s.lookAt[2]-s.pos[1];this.targetYaw=Math.atan2(-l,-u),this.targetPitch=vt(Math.atan2(c,Math.hypot(l,u)),-1.1,1.1),this.yaw=this.targetYaw,this.pitch=this.targetPitch,this.lastYaw=this.yaw,this._applyCameraTransform(0,0)}update(t,s){const r=Math.min(t,.05),n=1-Math.exp(-r*(this.bodyCamStrength>.1?18:40));this.yaw+=(this.targetYaw-this.yaw)*n,this.pitch+=(this.targetPitch-this.pitch)*n;let a=0,o=0;this.isActive&&((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(a+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(a-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(o+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(o-=1),a=vt(a+this.touchFwd,-1,1),o=vt(o+this.touchRight,-1,1));const l=this.isActive&&(this.keys.has("KeyC")||this.touchCrouch),c=Math.min(1,Math.hypot(a,o)),u=this.isActive&&(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")),d=Math.hypot(this.touchFwd,this.touchRight)>.88,m=(u||d)&&!l,p=l?1.55:m?4.15:2.65,v=Math.sin(this.yaw),f=Math.cos(this.yaw);let h=-v*a+f*o,w=-f*a-v*o;const i=Math.hypot(h,w);if(i>.001){const A=c/i;h*=A,w*=A}const g=i>.001?11:9,P=1-Math.exp(-r*g);this.vel.x=B(this.vel.x,h*p,P),this.vel.z=B(this.vel.z,w*p,P);let b=this.pos.x+this.vel.x*r,D=this.pos.z+this.vel.z*r;const F=.42;if(this.navigation){const A=this.navigation.collide(b,D,this.pos.y,F);b=A.x,D=A.z}else{const A=Math.hypot(b,D);A>we&&(b*=we/A,D*=we/A);for(let O=0;O<2;O++)for(const X of this.colliders){const Q=b-X.x,U=D-X.z,_=X.r+F,Z=Q*Q+U*U;if(Z<_*_&&Z>1e-6){const R=Math.sqrt(Z),I=_-R;b+=Q/R*I,D+=U/R*I}}}const N=this.getGroundInfo(b,D,this.pos.y);this.pos.x=b,this.pos.z=D,this.pos.y=B(this.pos.y,N.y,1-Math.exp(-r*14));const Y=l?this.eyeHeightCrouch:this.eyeHeightStand;this.currentEyeH=B(this.currentEyeH,Y,1-Math.exp(-r*10));const M=Math.hypot(this.vel.x,this.vel.z),x=vt(M/2.6,0,1.35);if(M>.25){const A=m?9.6:l?5.6:7.4;this.stridePhase+=r*A;const O=Math.floor(this.stridePhase/Math.PI);O!==this.lastStepHalf&&(this.lastStepHalf=O,this.onFootstep(N.surface,vt(M/4,.35,1)))}const y=vt((this.yaw-this.lastYaw)/Math.max(r,.005),-4,4);this.lastYaw=this.yaw;const S=Math.sin(this.stridePhase)*.011*x,k=-y*.0085-o*.012;this.camRoll=B(this.camRoll,(S+k)*this.bodyCamStrength,1-Math.exp(-r*9)),this._applyCameraTransform(s,x)}_applyCameraTransform(t,s){const r=this.bodyCamStrength,n=Math.sin(t*1.45)*.012*r,a=Math.cos(t*1.15)*.003*r,o=(Math.abs(Math.sin(this.stridePhase))*-.052+Math.sin(this.stridePhase*2)*.012)*s*r,l=Math.cos(this.stridePhase)*.024*s*r,c=Math.sin(this.stridePhase*2)*.008*s*r,u=Math.cos(this.yaw),d=-Math.sin(this.yaw);this.camera.position.set(this.pos.x+u*l,this.pos.y+this.currentEyeH+n+o,this.pos.z+d*l);const m=new Po(this.pitch+a+c,this.yaw,this.camRoll,"YXZ");this.camera.quaternion.setFromEuler(m)}}class z0{constructor(){this.ctx=null,this.master=null,this.volume=.65,this.started=!1,this.worldId="sylva",this.nextEventTime=0}setEnvironment(t){this.worldId=t||"sylva",this.started&&this.ctx&&(this.nextEventTime=this.ctx.currentTime+2.2)}start(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const s=this.ctx.sampleRate,r=s*3;this.noiseBuf=this.ctx.createBuffer(1,r,s);const n=this.noiseBuf.getChannelData(0);let a=0,o=0,l=0,c=0,u=0,d=0,m=0;for(let h=0;h<r;h++){const w=Math.random()*2-1;a=.99886*a+w*.0555179,o=.99332*o+w*.0750759,l=.969*l+w*.153852,c=.8665*c+w*.3104856,u=.55*u+w*.5329522,d=-.7616*d-w*.016898,n[h]=(a+o+l+c+u+d+m+w*.5362)*.06,m=w*.115926}const p=this.ctx.createBufferSource();p.buffer=this.noiseBuf,p.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=340,this.windFilter.Q.value=.75,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.22,p.connect(this.windFilter).connect(this.windGain).connect(this.master),p.start();const v=this.ctx.createBufferSource();v.buffer=this.noiseBuf,v.loop=!0,this.creekFilter=this.ctx.createBiquadFilter(),this.creekFilter.type="bandpass",this.creekFilter.frequency.value=950,this.creekFilter.Q.value=.65,this.creekPanner=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,this.creekGain=this.ctx.createGain(),this.creekGain.gain.value=.06,this.creekPanner?v.connect(this.creekFilter).connect(this.creekPanner).connect(this.creekGain).connect(this.master):v.connect(this.creekFilter).connect(this.creekGain).connect(this.master),v.start();const f=this.ctx.createBufferSource();f.buffer=this.noiseBuf,f.loop=!0,this.cascFilt=this.ctx.createBiquadFilter(),this.cascFilt.type="lowpass",this.cascFilt.frequency.value=620,this.cascPanner=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,this.cascGain=this.ctx.createGain(),this.cascGain.gain.value=.02,this.cascPanner?f.connect(this.cascFilt).connect(this.cascPanner).connect(this.cascGain).connect(this.master):f.connect(this.cascFilt).connect(this.cascGain).connect(this.master),f.start(),this.humOsc=this.ctx.createOscillator(),this.humOsc.type="sine",this.humOsc.frequency.value=60,this.humGain=this.ctx.createGain(),this.humGain.gain.value=0,this.humOsc.connect(this.humGain).connect(this.master),this.humOsc.start(),this.nextEventTime=this.ctx.currentTime+2.5,this.started=!0}setVolume(t){this.volume=vt(t,0,1),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.05)}update(t,s,r){if(!this.started||!this.ctx||this.ctx.state!=="running")return;const n=this.ctx.currentTime,a=Math.cos(s),o=-Math.sin(s);if(this.worldId==="sylva"){const l=.5+.5*Math.sin(r*.27)*Math.cos(r*.13);this.windFilter.frequency.setTargetAtTime(240+l*290,n,.25),this.windFilter.Q.setTargetAtTime(.75,n,.25),this.windGain.gain.setTargetAtTime(.16+l*.16,n,.25),this.humGain.gain.setTargetAtTime(0,n,.2);const u=Et(t.z)-t.x,d=Math.abs(u),m=vt(u*a/(d+2),-.88,.88),p=vt(.42/(1+d*.16),.03,.36);this.creekPanner&&this.creekPanner.pan.setTargetAtTime(m,n,.12),this.creekGain.gain.setTargetAtTime(p,n,.12),this.creekFilter.frequency.setTargetAtTime(750+Math.sin(r*2.1)*140+p*700,n,.15);const v=-13.1-t.x,f=-17.5-t.z,h=Math.hypot(v,f);this.cascPanner&&this.cascPanner.pan.setTargetAtTime(vt((v*a+f*o)/(h+1.5),-.9,.9),n,.12),this.cascGain.gain.setTargetAtTime(vt(.65/(1+h*.12),.015,.45),n,.12),n>=this.nextEventTime&&(this._playWoodlandBird(),this.nextEventTime=n+3.4+Math.random()*5.8)}else if(this.worldId==="mall")this.windFilter.frequency.setTargetAtTime(165+Math.sin(r*.18)*35,n,.3),this.windFilter.Q.setTargetAtTime(1.8,n,.3),this.windGain.gain.setTargetAtTime(.14,n,.25),this.creekGain.gain.setTargetAtTime(0,n,.2),this.cascGain.gain.setTargetAtTime(.035,n,.2),this.humOsc.frequency.setTargetAtTime(60,n,.1),this.humGain.gain.setTargetAtTime(.014,n,.2),n>=this.nextEventTime&&(this._playEchoDrip(t,a,o),this.nextEventTime=n+1.8+Math.random()*3.8);else if(this.worldId==="club")this.windFilter.frequency.setTargetAtTime(115,n,.3),this.windFilter.Q.setTargetAtTime(1.2,n,.3),this.windGain.gain.setTargetAtTime(.1,n,.25),this.creekGain.gain.setTargetAtTime(0,n,.2),this.cascGain.gain.setTargetAtTime(.025,n,.2),this.humOsc.frequency.setTargetAtTime(52,n,.1),this.humGain.gain.setTargetAtTime(.02,n,.2);else if(this.worldId==="london"){const l=.5+.5*Math.sin(r*.21)*Math.cos(r*.09);this.windFilter.frequency.setTargetAtTime(210+l*220,n,.3),this.windFilter.Q.setTargetAtTime(1.6,n,.3),this.windGain.gain.setTargetAtTime(.14+l*.14,n,.25),this.humGain.gain.setTargetAtTime(0,n,.2);const c=8.4-t.x,u=-6-t.z,d=Math.hypot(c,u);this.creekPanner&&this.creekPanner.pan.setTargetAtTime(vt((c*a+u*o)/(d+1.2),-.9,.9),n,.12),this.creekFilter.frequency.setTargetAtTime(2100+Math.sin(r*7.5)*420,n,.12),this.creekGain.gain.setTargetAtTime(vt(.28/(1+d*.35),.005,.18),n,.15),this.cascGain.gain.setTargetAtTime(.02,n,.2),n>=this.nextEventTime&&(this._playDistantLondonBell(),this.nextEventTime=n+9.5+Math.random()*11)}}_playWoodlandBird(){if(!this.ctx||!this.master)return;const t=this.ctx.currentTime,s=(Math.random()-.5)*1.6,r=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,n=this.ctx.createGain(),a=this.ctx.createOscillator();a.type="sine";const o=2300+Math.random()*1700,l=2+Math.floor(Math.random()*3);n.gain.setValueAtTime(1e-4,t);let c=t;for(let u=0;u<l;u++){const d=.08+Math.random()*.09,m=o*(.88+Math.random()*.34),p=m*(.85+Math.random()*.32);a.frequency.setValueAtTime(m,c),a.frequency.exponentialRampToValueAtTime(p,c+d),n.gain.linearRampToValueAtTime(.028+Math.random()*.022,c+d*.25),n.gain.exponentialRampToValueAtTime(1e-4,c+d),c+=d+.05+Math.random()*.06}r?(r.pan.value=vt(s,-.9,.9),a.connect(n).connect(r).connect(this.master)):a.connect(n).connect(this.master),a.start(t),a.stop(c+.05)}_playEchoDrip(t,s,r){if(!this.ctx||!this.master)return;const n=this.ctx.currentTime,a=Math.hypot(t.x,t.z),o=vt((-t.x*s-t.z*r)/(a+2),-.85,.85),l=vt(.11/(1+a*.08),.015,.08);[0,.24,.52].forEach((c,u)=>{const d=this.ctx.createOscillator(),m=this.ctx.createGain(),p=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null,v=1150+Math.random()*480;d.type="sine",d.frequency.setValueAtTime(v,n+c),d.frequency.exponentialRampToValueAtTime(v*1.65,n+c+.055),m.gain.setValueAtTime(1e-4,n+c),m.gain.linearRampToValueAtTime(l*Math.pow(.45,u),n+c+.008),m.gain.exponentialRampToValueAtTime(1e-4,n+c+.075),p?(p.pan.value=o*(u===0?1:-.4),d.connect(m).connect(p).connect(this.master)):d.connect(m).connect(this.master),d.start(n+c),d.stop(n+c+.09)})}_playDistantLondonBell(){if(!this.ctx||!this.master)return;const t=this.ctx.currentTime,s=[[196,.026,4.2],[392,.012,2.8],[466.16,.009,2.2]];for(const[r,n,a]of s){const o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="sine",o.frequency.value=r,l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(n,t+.04),l.gain.exponentialRampToValueAtTime(1e-4,t+a),o.connect(l).connect(this.master),o.start(t),o.stop(t+a+.05)}}playFootstep(t,s=.7){if(!this.started||!this.ctx||this.ctx.state!=="running"||!this.noiseBuf)return;const r=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noiseBuf;const a=this.ctx.createBiquadFilter(),o=this.ctx.createGain();let l=.14,c=.22*s;t==="water"?(a.type="bandpass",a.frequency.setValueAtTime(1400+Math.random()*450,r),a.frequency.exponentialRampToValueAtTime(520,r+.22),a.Q.value=1.2,l=.24,c=.3*s):t==="tile"||t==="marble"||t==="stone"||t==="cobble"?(a.type="highpass",a.frequency.value=(t==="marble"?1250:950)+Math.random()*350,l=.07,c=.19*s):t==="metal"?(a.type="bandpass",a.frequency.value=720+Math.random()*220,a.Q.value=3.2,l=.11,c=.24*s):t==="gravel"?(a.type="bandpass",a.frequency.value=1650+Math.random()*550,a.Q.value=.85,l=.17,c=.25*s):t==="carpet"||t==="moss"?(a.type="lowpass",a.frequency.value=340+Math.random()*110,l=.13,c=.13*s):t==="wood"?(a.type="bandpass",a.frequency.value=260+Math.random()*80,a.Q.value=2.6,l=.13,c=.26*s):(a.type="bandpass",a.frequency.value=1200+Math.random()*500,a.Q.value=.9,l=.16,c=.22*s),o.gain.setValueAtTime(.001,r),o.gain.linearRampToValueAtTime(c,r+.012),o.gain.exponentialRampToValueAtTime(5e-4,r+l),n.connect(a).connect(o).connect(this.master),n.start(r,Math.random()*2.2,l+.04)}}const it=e=>document.getElementById(e);function R0(e,t,s,r){let n=null,a=0,o=0;const l=42;function c(m,p){const v=m-a,f=p-o,h=Math.hypot(v,f),w=Math.min(h,l),i=h>.001?v/h*(w/l):0,g=h>.001?f/h*(w/l):0;s.style.transform=`translate3d(${(i*l).toFixed(1)}px, ${(g*l).toFixed(1)}px, 0)`,Math.hypot(i,g)<.09?r(0,0):r(-g,i)}function u(){n=null,t.classList.remove("is-active"),s.style.transform="translate3d(0, 0, 0)",r(0,0)}e.addEventListener("touchstart",m=>{if(m.preventDefault(),m.stopPropagation(),n!==null)return;const p=m.changedTouches[0];if(!p)return;n=p.identifier;const v=t.getBoundingClientRect();a=v.left+v.width*.5,o=v.top+v.height*.5,t.classList.add("is-active"),c(p.clientX,p.clientY)},{passive:!1}),e.addEventListener("touchmove",m=>{if(n!==null){m.preventDefault(),m.stopPropagation();for(const p of m.changedTouches)if(p.identifier===n){c(p.clientX,p.clientY);break}}},{passive:!1});const d=m=>{if(n!==null){for(const p of m.changedTouches)if(p.identifier===n){u();break}}};return e.addEventListener("touchend",d,{passive:!0}),e.addEventListener("touchcancel",d,{passive:!0}),{reset:u}}async function B0(){const e=it("world"),t=it("loader-overlay"),s=it("loader-title"),r=it("loader-fill"),n=it("loader-status"),a=it("menu-overlay"),o=it("settings-drawer"),l=it("live-hud"),c=it("live-hint-desktop"),u=it("live-hint-touch"),d=it("world-picker"),m=it("vista-select"),p=it("place-name"),v=it("place-sub"),f=it("fallback-overlay"),h=it("fallback-title"),w=it("fallback-msg"),i=new URLSearchParams(window.location.search),g=fo()||i.get("touch")==="1";g&&document.body.classList.add("is-touch"),it("btn-reload").addEventListener("click",()=>window.location.reload());const P=(L,C)=>{n.textContent=L,r.style.width=`${Math.round(Math.min(1,Math.max(.05,C))*100)}%`};let b;try{b=new A0(e,()=>{h.textContent="Graphics Interrupted",w.textContent="The WebGL2 graphics context was lost. Reload to re-enter.",f.classList.remove("is-hidden")})}catch(L){h.textContent="WebGL2 Required",w.textContent=`This real-time HDR Global Illumination experience requires a WebGL2 browser (${L?.message||L}).`,f.classList.remove("is-hidden"),t.classList.add("is-hidden");return}let D=60,F=0,N=0;const Y=new Xe(D,window.innerWidth/window.innerHeight,.12,180);function M(){const L=window.innerWidth,C=Math.max(1,window.innerHeight),z=L/C;Y.aspect=z;const G=z<1?Math.min(15,(1-z)*26):0;Y.fov=Math.min(92,D+G),Y.updateProjectionMatrix()}M();const x=new z0;let y=null,S=Ve(i.get("world")||"sylva"),k=!1,A=!1,O=!1,X=!1,Q=null,U="";const _=it("btn-touch-lantern"),Z=it("btn-touch-crouch");function R(L){A=!!L,y&&(y.shared.uFlashlight.value=A?1:0),_.classList.toggle("is-active",A),_.setAttribute("aria-pressed",String(A))}const I=new D0(Y,e,null,{onFootstep:(L,C)=>x.playFootstep(L,C),onToggleFlashlight:()=>R(!A),onPointerLockChange:L=>{!L&&X&&!g&&W()}}),T=R0(it("touch-joy-zone"),it("touch-joy-base"),it("touch-joy-knob"),(L,C)=>I.setTouchMove(L,C));function V(L){O=!!L,I.setTouchCrouch(O),Z.classList.toggle("is-active",O),Z.setAttribute("aria-pressed",String(O))}Z.addEventListener("click",L=>{L.stopPropagation(),V(!O)}),_.addEventListener("click",L=>{L.stopPropagation(),R(!A)});function H(){const L=S.vistas;let C=L[0],z=1/0;for(const G of L){const J=G.startY!==void 0?(I.pos.y-G.startY)*2.5:0,$=Math.hypot(I.pos.x-G.pos[0],I.pos.z-G.pos[1],J);$<z&&(z=$,C=G)}C.id!==U&&(U=C.id,p.textContent=C.name,v.textContent=C.subtitle)}function q(L){document.documentElement.style.setProperty("--amber",L.accent),it("menu-kicker-text").textContent=L.kicker,it("menu-title").textContent=L.title,it("menu-subtitle").textContent=L.subtitle,it("tech-note").textContent=L.techNote,s.textContent=L.title,document.title=`${L.title} — Real-Time C++ Global Illumination`,m.innerHTML="";for(const C of L.vistas){const z=document.createElement("option");z.value=C.id,z.textContent=C.name,m.appendChild(z)}for(const C of d.querySelectorAll(".world-card")){const z=C.dataset.world===L.id;C.classList.toggle("is-active",z),C.setAttribute("aria-selected",String(z))}}for(const L of ge){const C=document.createElement("button");C.type="button",C.className="world-card",C.dataset.world=L.id,C.setAttribute("role","tab"),C.style.setProperty("--card-accent",L.accent),C.style.setProperty("--card-glow",L.accentGlow),C.innerHTML=`
      <span class="world-card-top">
        <span class="world-card-dot"></span>
        <span class="world-card-name">${L.shortName}</span>
      </span>
      <span class="world-card-tag">${L.tag}</span>
    `,C.addEventListener("click",()=>{L.id===S.id||k||ct(L.id,!0)}),d.appendChild(C)}function W(){if(X=!1,I.isActive=!1,T.reset(),I.resetTouchState(),document.pointerLockElement===e&&document.exitPointerLock)try{document.exitPointerLock()}catch{}a.classList.remove("is-hidden"),l.classList.add("is-hidden"),it("btn-explore").textContent="Resume Walk"}function ot(L=!0){X=!0,I.isActive=!0,a.classList.add("is-hidden"),o.classList.add("is-hidden"),l.classList.remove("is-hidden"),c.classList.remove("is-faded"),u.classList.remove("is-faded"),clearTimeout(Q),Q=setTimeout(()=>{c.classList.add("is-faded"),u.classList.add("is-faded")},6500),x.start(),L&&!g&&I.requestLock()}let st=i.get("capture")==="1",nt=0;async function ct(L,C=!1,z=null){const G=Ve(L);k=!0,q(G),t.classList.remove("is-hidden"),P(`Entering ${G.title}`,.08);const J=y;if(y=null,J?.dispose)try{J.dispose()}catch{}try{const $=await G.load(b.renderer,P);S=G,y=$,y.shared.uGIMode.value=N,y.shared.uFlashlight.value=A?1:0,b.configureWorld(y,F),I.setWorld(y,G.vistas),x.setEnvironment(G.id);const et=z&&G.vistas.some(tt=>tt.id===z)?z:G.vistas[0].id;if(m.value=et,U="",I.goToVista(et),H(),C&&window.history?.replaceState){const tt=new URL(window.location.href);tt.searchParams.set("world",G.id),tt.searchParams.delete("vista"),window.history.replaceState({},"",tt.toString())}P("Ready",1),I.update(.016,nt),b.render(y,Y,nt,.016),it("btn-explore").textContent="Explore",t.classList.add("is-hidden")}catch($){console.error($),h.textContent="Asset Load Failed",w.textContent=String($?.message||$),f.classList.remove("is-hidden"),t.classList.add("is-hidden")}finally{k=!1}}m.addEventListener("change",()=>{I.goToVista(m.value),H(),st&&y&&b.render(y,Y,nt,.016)}),it("btn-explore").addEventListener("click",()=>ot(!0)),it("btn-settings").addEventListener("click",()=>o.classList.toggle("is-hidden")),it("btn-close-settings").addEventListener("click",()=>o.classList.add("is-hidden")),it("btn-hud-menu").addEventListener("click",L=>{L.stopPropagation(),W()}),it("btn-next-vista").addEventListener("click",L=>{L.stopPropagation();const C=S.vistas,z=Math.max(0,C.findIndex(J=>J.id===(U||m.value))),G=C[(z+1)%C.length];m.value=G.id,I.goToVista(G.id),H()}),window.addEventListener("keydown",L=>{if(L.code==="Escape"&&X&&!I.isLocked&&W(),X&&L.code.startsWith("Digit")){const C=parseInt(L.code.slice(5),10)-1,z=S.vistas;C>=0&&C<z.length&&(m.value=z[C].id,I.goToVista(z[C].id),H())}}),it("gi-mode").addEventListener("change",L=>{N=parseInt(L.target.value,10),y&&(y.shared.uGIMode.value=N)}),it("quality-select").addEventListener("change",L=>{b.setQuality(L.target.value),it("quality-readout").textContent=b.qualityName}),it("quality-readout").textContent=b.qualityName,it("slider-exposure").addEventListener("input",L=>{F=parseFloat(L.target.value);const C=b.worldExposureBase||.96;b.exposureBase=C*Math.pow(2,F),it("val-exposure").textContent=`${F>=0?"+":""}${F.toFixed(2)} EV`}),it("slider-fov").addEventListener("input",L=>{D=parseInt(L.target.value,10),M(),it("val-fov").textContent=`${D}°`}),it("slider-bodycam").addEventListener("input",L=>{const C=parseInt(L.target.value,10);I.bodyCamStrength=C/100,b.bodyCamLens=C/100*.65,it("val-bodycam").textContent=`${C}%`}),it("slider-audio").addEventListener("input",L=>{const C=parseInt(L.target.value,10);x.setVolume(C/100),it("val-audio").textContent=`${C}%`}),window.addEventListener("resize",()=>{M(),b.resize(window.innerWidth,window.innerHeight)});const ht=i.get("gimode");ht!==null&&["0","1","2"].includes(ht)&&(N=parseInt(ht,10),it("gi-mode").value=ht);const lt=i.get("quality");lt&&(b.setQuality(lt),it("quality-select").value=lt,it("quality-readout").textContent=b.qualityName),window.__sylva={loadWorld:async(L,C=null)=>{await ct(L,!1,C)},goToVista:L=>{m.value=L,I.goToVista(L),H()},setGIMode:L=>{N=L,y&&(y.shared.uGIMode.value=L),it("gi-mode").value=String(L)},hideUI:()=>{a.classList.add("is-hidden"),o.classList.add("is-hidden"),l.classList.add("is-hidden")},startExplore:()=>ot(!1),showMenu:()=>W(),setPaused:L=>{st=!!L},renderNow:(L=null)=>{y&&(L!==null?nt=L:nt+=.033,I.update(.016,nt),b.lastShadowPos.set(999,999,999),b.frameCount=0,b.render(y,Y,nt,.016))},setCrouch:L=>V(L),stepPhysics:(L=10,C=.016)=>{for(let z=0;z<L;z++)nt+=C,I.update(C,nt);H()},getShaderStats:()=>{const L=b.renderer.getContext(),C=new Set([L.SAMPLER_2D,L.SAMPLER_3D,L.SAMPLER_CUBE,L.SAMPLER_2D_SHADOW,L.SAMPLER_2D_ARRAY,L.SAMPLER_2D_ARRAY_SHADOW,L.SAMPLER_CUBE_SHADOW,L.INT_SAMPLER_2D,L.INT_SAMPLER_3D,L.UNSIGNED_INT_SAMPLER_2D,L.UNSIGNED_INT_SAMPLER_3D]);return(b.renderer.info.programs||[]).map((G,J)=>{const $=G.program,et=$?L.getProgramParameter($,L.LINK_STATUS):!1,tt=$&&et?L.getProgramParameter($,L.ACTIVE_UNIFORMS):0,rt=[];for(let ft=0;ft<tt;ft++){const E=L.getActiveUniform($,ft);E&&C.has(E.type)&&rt.push(E.name)}return{idx:J,name:G.name||`program_${J}`,linked:et,samplerCount:rt.length,samplers:rt}})},getInfo:()=>{const L=b.renderer.getContext();return{worldId:S.id,worlds:ge.map(C=>C.id),quality:b.qualityName,isSoftware:b.isSoftware,isMobile:b.isMobile,isTouch:g,maxFragSamplers:L.getParameter(L.MAX_TEXTURE_IMAGE_UNITS),fov:Y.fov,vistas:S.vistas.map(C=>C.id),camPos:Y.position.toArray(),playerPos:I.pos.toArray(),yaw:I.yaw,pitch:I.pitch,eyeHeight:I.currentEyeH,flashlightOn:A,crouchToggled:O,lastZoneId:U,exploring:X}}},await ct(S.id,!1,i.get("vista")),i.get("autostart")==="1"?(ot(!1),i.get("clean")==="1"&&l.classList.add("is-hidden")):a.classList.remove("is-hidden");const wt=performance.now();let Ct=wt;function Mt(L){if(requestAnimationFrame(Mt),st||!y||k)return;const C=Math.min((L-Ct)/1e3,.1);Ct=L;const z=(L-wt)/1e3;I.update(C,z),x.update(I.pos,I.yaw,z),H(),b.render(y,Y,z,C)}requestAnimationFrame(Mt)}B0();
