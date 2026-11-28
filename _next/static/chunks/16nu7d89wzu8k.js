(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,68834,e=>{var t=e.i(71645),i=e.i(8155);let r=e=>{let r=(0,i.f)(e),a=e=>(function(e,i=e=>e){let r=t.default.useSyncExternalStore(e.subscribe,t.default.useCallback(()=>i(e.getState()),[e,i]),()=>i(e.getInitialState()));return t.default.useDebugValue(r),r})(r,e);return Object.assign(a,r),a};e.s(["f",0,e=>e?r(e):r])},8155,e=>{let t=e=>{let t,i=new Set,r=(e,r)=>{let a="function"==typeof e?e(t):e;if(!Object.is(a,t)){let e=t;t=(null!=r?r:"object"!=typeof a||null===a)?a:Object.assign({},t,a),i.forEach(i=>i(t,e))}},a=()=>t,o={setState:r,getState:a,getInitialState:()=>l,subscribe:e=>(i.add(e),()=>i.delete(e))},l=t=e(r,a,o);return o};e.s(["f",0,e=>e?t(e):t])},17203,19837,e=>{function t(e,t){return"front_left"===t?{minX:0,maxX:e.width,minY:0,maxY:e.depth}:{minX:-e.width/2,maxX:e.width/2,minY:-e.depth/2,maxY:e.depth/2}}function i(e){return Math.max(e.w,e.d)/2}function r(e,t,a,o=0){for(let r of a){let a=e-r.x,l=t-r.y;if("rect"!==r.shape){let e=i(r)+o;if(a*a+l*l<=e*e)return r;continue}let n=-(r.rotation%360)*Math.PI/180,d=a*Math.cos(n)-l*Math.sin(n),s=a*Math.sin(n)+l*Math.cos(n);if(Math.abs(d)<=r.w/2+o&&Math.abs(s)<=r.d/2+o)return r}return null}e.s(["o",0,{none:"Без крепления",corners:"4 по углам",sides:"2 по бокам",custom:"Свои"},"x",0,{rect:"Прямоугольник",round:"Круг",hex:"Шестигранник",tri:"Треугольник"},"b",0,{rect:4,round:32,hex:6,tri:3},"a",0,{scheme:"corners",width:20,depth:20,height:25,inset:12,shape:"rect",rotation:0,custom:[]},"p",0,function(e,i,r){if("none"===e.scheme)return[];if("custom"===e.scheme)return e.custom;let a=t(i,r),o=Math.max(4,Math.min(e.width,i.width/3)),l=Math.max(4,Math.min(e.depth,i.depth/3)),n=Math.max(0,Math.min(e.inset,Math.min(o,l)/2)),d=Math.max(1,e.height),s=[],x=(t,i,r)=>{let x=i?a.minX+o/2-n:a.maxX-o/2+n,c=r?a.minY+l/2-n:a.maxY-l/2+n;s.push({x:x,y:c,w:o,d:l,height:d,shape:e.shape,rotation:e.rotation,label:t})};return"corners"===e.scheme?(x("Прижим 1 (передний левый)",!0,!0),x("Прижим 2 (передний правый)",!1,!0),x("Прижим 3 (задний правый)",!1,!1),x("Прижим 4 (задний левый)",!0,!1)):(s.push({x:(a.minX+a.maxX)/2,y:a.minY+l/2-n,w:2*o,d:l,height:d,shape:e.shape,rotation:e.rotation,label:"Прижим 1 (передний)"}),s.push({x:(a.minX+a.maxX)/2,y:a.maxY-l/2+n,w:2*o,d:l,height:d,shape:e.shape,rotation:e.rotation,label:"Прижим 2 (задний)"})),s},"r",0,function(e,t){let r=[];for(let a of e){let e=function(e){if("rect"!==e.shape){let t=i(e);return{minX:e.x-t,maxX:e.x+t,minY:e.y-t,maxY:e.y+t}}let t=e.rotation%360*Math.PI/180,r=Math.abs(Math.cos(t)),a=Math.abs(Math.sin(t)),o=e.w/2*r+e.d/2*a,l=e.w/2*a+e.d/2*r;return{minX:e.x-o,maxX:e.x+o,minY:e.y-l,maxY:e.y+l}}(a),o=Math.min(e.maxX,t.maxX)-Math.max(e.minX,t.minX),l=Math.min(e.maxY,t.maxY)-Math.max(e.minY,t.minY);o>.5&&l>.5&&r.push({clamp:a,dx:o,dy:l})}return r},"d",0,function(e){return e.reduce((e,t)=>Math.max(e,t.height),0)},"i",0,function(e,t,i=0){if(!t.length)return[];let a=[];for(let o of e){let e=r(o.x,o.y,t,i);e&&o.z<e.height&&a.push({x:o.x,y:o.y,z:o.z,clamp:e})}return a},"s",0,function(e,t,i,r){return{x:e,y:t,w:i.width,d:i.depth,height:i.height,shape:i.shape,rotation:i.rotation,label:`Прижим ${r+1}`}},"R",0,r,"G",0,function(e,t,r,a,o,l,n=0){if(!l.length)return null;for(let d of l){if(o>=d.height)continue;if("rect"!==d.shape){if(function(e,t,i,r,a,o){let l=a-i,n=o-r,d=l*l+n*n;if(0===d)return Math.hypot(e-i,t-r);let s=((e-i)*l+(t-r)*n)/d;return Math.hypot(e-(i+(s=Math.max(0,Math.min(1,s)))*l),t-(r+s*n))}(d.x,d.y,e,t,r,a)<=i(d)+n)return d;continue}let l=-(d.rotation%360)*Math.PI/180,s=Math.cos(l),x=Math.sin(l),c=(e-d.x)*s-(t-d.y)*x,G=(e-d.x)*x+(t-d.y)*s,u=(r-d.x)*s-(a-d.y)*x,h=(r-d.x)*x+(a-d.y)*s,m=-d.w/2-n,f=d.w/2+n,p=-d.d/2-n,y=d.d/2+n,X=c>=m&&c<=f&&G>=p&&G<=y,Y=u>=m&&u<=f&&h>=p&&h<=y;if(X||Y)return d;let M=u-c,Z=h-G,b=0,F=1,g=[-M,M,-Z,Z],v=[c-m,f-c,G-p,y-G],z=!0;for(let e=0;e<4;e++)if(0===g[e]){if(v[e]<0){z=!1;break}}else{let t=v[e]/g[e];if(g[e]<0){if(t>F){z=!1;break}t>b&&(b=t)}else{if(t<b){z=!1;break}t<F&&(F=t)}}if(z)return d}return null},"I",0,t],17203);let a={omp60:{id:"omp60",name:"Renishaw OMP60",ballDia:6,stylusLen:50,repeatabilityUm:1,sense:"±X, ±Y, +Z",forceXy:.75,forceZ:5.2,specFeed:480,transmission:"оптика ИК 360° · Ø63 мм · 878 г"},"omp40-2":{id:"omp40-2",name:"Renishaw OMP40-2",ballDia:6,stylusLen:50,repeatabilityUm:1,sense:"±X, ±Y, +Z",forceXy:.5,forceZ:5.85,specFeed:480,transmission:"ИК 360°, до 5 м"},omp400:{id:"omp400",name:"Renishaw OMP400",ballDia:6,stylusLen:50,repeatabilityUm:.25,sense:"±X, ±Y, +Z",forceXy:.3,forceZ:2.5,specFeed:480,transmission:"ИК 360° (тензодатчик)"},primo:{id:"primo",name:"Renishaw Primo Radio",ballDia:6,stylusLen:50,repeatabilityUm:1,sense:"±X, ±Y, +Z",forceXy:.5,forceZ:5.85,specFeed:480,transmission:"радио 2,4 ГГц, до 15 м"}};function o(e,t,i={x:0,y:0,z:0}){let r=("front_left"===t?0:-e.width/2)+i.x,a=("front_left"===t?0:-e.depth/2)+i.y;return{minX:r,maxX:r+e.width,minY:a,maxY:a+e.depth,minZ:-e.height+i.z,maxZ:i.z}}function l(e,t,i){let r=[e.x,e.y,e.z],a=[t.x,t.y,t.z],o=[i.minX,i.minY,i.minZ],l=[i.maxX,i.maxY,i.maxZ],n=-1/0,d=1/0;for(let e=0;e<3;e++){if(1e-9>Math.abs(a[e])){if(r[e]<o[e]-1e-9||r[e]>l[e]+1e-9)return null;continue}let t=(o[e]-r[e])/a[e],i=(l[e]-r[e])/a[e];n=Math.max(n,Math.min(t,i)),d=Math.min(d,Math.max(t,i))}if(n>d+1e-9)return null;let s=n>1e-6?n:d;return s<=1e-6||1/0===s?null:{t:s,point:{x:e.x+t.x*s,y:e.y+t.y*s,z:e.z+t.z*s}}}function n(e,t,i){var r;if(r=o(e.stock,e.originDatum,i),!(t.x>=r.minX-1e-9)||!(t.x<=r.maxX+1e-9)||!(t.y>=r.minY-1e-9)||!(t.y<=r.maxY+1e-9)||!(t.z>=r.minZ-1e-9)||!(t.z<=r.maxZ+1e-9))return!1;for(let r of e.features??[]){let e=r.x+i.x,a=r.y+i.y;if("bore"===r.kind){let i=(r.diameter??0)/2,o=t.x-e,l=t.y-a;if(i>0&&o*o+l*l<i*i-1e-9)return!1}else if("pocket"===r.kind&&Math.abs(t.x-e)<(r.width??0)/2-1e-9&&Math.abs(t.y-a)<(r.height??0)/2-1e-9)return!1}return!0}function d(e,t,i,r){let a=null;for(let n of(a=e.triangles&&e.triangles.length>=9?function(e,t,i){let r=null;for(let a=0;a+8<e.length;a+=9){let o=e[a],l=e[a+1],n=e[a+2],d=e[a+3],s=e[a+4],x=e[a+5],c=e[a+6],G=e[a+7],u=e[a+8],h=d-o,m=s-l,f=x-n,p=c-o,y=G-l,X=u-n,Y=i.y*X-i.z*y,M=i.z*p-i.x*X,Z=i.x*y-i.y*p,b=h*Y+m*M+f*Z;if(1e-7>Math.abs(b))continue;let F=1/b,g=t.x-o,v=t.y-l,z=t.z-n,k=(g*Y+v*M+z*Z)*F;if(k<0||k>1)continue;let w=v*f-z*m,I=z*h-g*f,$=g*m-v*h,N=(i.x*w+i.y*I+i.z*$)*F;if(N<0||k+N>1)continue;let S=(p*w+y*I+X*$)*F;S<=1e-7||(!r||S<r.t)&&(r={t:S,point:{x:t.x+i.x*S,y:t.y+i.y*S,z:t.z+i.z*S}})}return r}(e.triangles,t,i):function(e,t,i,r,a={x:0,y:0,z:0}){return l(i,r,o(e,t,a))}(e.stock,e.originDatum,t,i,r),e.features??[])){let e=function(e,t,i,r){let a=e.x+r.x,o=e.y+r.y;if("bore"===e.kind||"boss"===e.kind){let r=(e.diameter??0)/2;if(r<=0)return null;let l=t.x-a,n=t.y-o,d=i.x*i.x+i.y*i.y;if(d<1e-12)return null;let s=2*(l*i.x+n*i.y),x=s*s-4*d*(l*l+n*n-r*r);if(x<0)return null;let c=Math.sqrt(x),G=(-s-c)/(2*d),u=G>1e-6?G:(-s+c)/(2*d);return u<=1e-6?null:{t:u,point:{x:t.x+i.x*u,y:t.y+i.y*u,z:t.z+i.z*u}}}let l=(e.width??0)/2,n=(e.height??0)/2;if(l<=0||n<=0)return null;let d=t.x-a,s=t.y-o;if(Math.abs(d)>l-1e-9||Math.abs(s)>n-1e-9)return null;let x=null;for(let[e,r]of[[-l,"x"],[l,"x"],[-n,"y"],[n,"y"]]){let c="x"===r?i.x:i.y,G="x"===r?d:s;if(1e-9>Math.abs(c))continue;let u=(e-G)/c;if(u<=1e-6)continue;let h=t.x+i.x*u-a,m=t.y+i.y*u-o;Math.abs(h)>l+1e-9||Math.abs(m)>n+1e-9||(!x||u<x.t)&&(x={t:u,point:{x:t.x+i.x*u,y:t.y+i.y*u,z:t.z+i.z*u}})}return x}(n,t,i,r);e&&(!a||e.t<a.t)&&(a=e)}return a}let s={"+x":{x:1,y:0,z:0},"-x":{x:-1,y:0,z:0},"+y":{x:0,y:1,z:0},"-y":{x:0,y:-1,z:0},"+z":{x:0,y:0,z:1},"-z":{x:0,y:0,z:-1}};function x(e,t){if(!e.simulateRepeatability)return 0;let i=a[e.probe],r=Math.max(1,e.measureFeed/i.specFeed);return function(e){let t=0,i=0;for(;0===t;)t=e();for(;0===i;)i=e();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*i)}(t)*i.repeatabilityUm/2e3*r}e.s(["c",0,{"z-surface":"Одиночная поверхность Z (M1)","x-surface":"Одиночная поверхность X (M1)","y-surface":"Одиночная поверхность Y (M1)","corner-inner":"Внутренний угол (M6)","corner-outer":"Внешний угол (M7)",bore:"Отверстие (M2)",boss:"Бобышка (M3)",pocket:"Паз (M4)",web:"Ребро (M5)",line:"Линия (M8)",plane3:"Измерение плоскости в 3 точках (M9)",bore3:"Отверстие по 3 точкам (M12)",boss3:"Цилиндр по 3 точкам (M13)",block5in:"Блок внутренний по 5 точкам (M10)",block5out:"Блок наружный по 5 точкам (M11)",calibrate:"Калибровка по кольцу","calibrate-pin":"Калибровка XY по учебной детали (M101)","calibrate-z":"Калибровка по оси Z (M103)","calibrate-sphere":"Калибровка XYZ по сфере (M105)",corner3d:"Трехмерный угловой элемент (M14)",rotary:"Обновление поворотных осей (M15)"},"X",0,{"z-surface":"G65 P9811 Z…","x-surface":"G65 P9811 X…","y-surface":"G65 P9811 Y…","corner-inner":"G65 P9815 X… Y…","corner-outer":"G65 P9816 X… Y…",bore:"G65 P9814 D… (без Z)",boss:"G65 P9814 D… Z…",pocket:"G65 P9901 M4. A… D… I… J…",web:"G65 P9901 M5. A… D… I… J…",line:"G65 P9901 M8. A… D… I… J…",plane3:"G65 P9901 M9. D… E… K…",bore3:"G65 P9901 M12. D… U… V… F…",boss3:"G65 P9901 M13. D… U… V… F…",block5in:"G65 P9901 M10. D… E… I… J…",block5out:"G65 P9901 M11. D… E… I… J…",calibrate:"G65 P9803 D…","calibrate-pin":"G65 P9901 M101. B… V…","calibrate-z":"G65 P9901 M103. B… D… T… Q…","calibrate-sphere":"G65 P9901 M105. B… D… Z…",corner3d:"G65 P9901 M14. A… D… W… I… J… K…",rotary:"G65 P9901 M15. A… D…"},"t",0,{1:{x:0,y:0,z:0},2:{x:0,y:0,z:0},3:{x:0,y:0,z:0},4:{x:0,y:0,z:0},5:{x:0,y:0,z:0},6:{x:0,y:0,z:0}},"b",0,{probe:"omp60",ballRadiusCal:3,ballRadiusTrue:3,stylusOffsetX:0,stylusOffsetY:0,measureFeed:480,rapidFeed:3e3,overtravelXy:10,overtravelZ:4,safeZ:50,tolerance:.05,offsetNumber:1,simulateRepeatability:!1,fixture:{x:0,y:0,z:0}},"Y",0,a,"J",0,function(e){let t,i,r,{cycle:a,cfg:c,nominal:G}=e,u=c.ballRadiusTrue,h=c.ballRadiusCal,m=(r=(e.seed??0x13528a3)>>>0,()=>(r=1664525*r+0x3c6ef35f>>>0)/0x100000000),f=c.safeZ,p=[],y=[],X=[],Y=function(e,t){if(!t.fixture.x&&!t.fixture.y&&!t.fixture.z||!e.triangles)return e;let i=e.triangles,r=new Float32Array(i.length);for(let e=0;e<i.length;e+=3)r[e]=i[e]+t.fixture.x,r[e+1]=i[e+1]+t.fixture.y,r[e+2]=i[e+2]+t.fixture.z;return{...e,triangles:r}}(e.geom,c),M=JSON.parse(JSON.stringify(e.offsets)),Z=M[c.offsetNumber]??{x:0,y:0,z:0};M[c.offsetNumber]={...Z};let b={},F={},g=!0,v=0,z=e=>p.push({x:+e.x.toFixed(3),y:+e.y.toFixed(3),z:+e.z.toFixed(3)}),k=(e,t,i,r)=>{let a=s[t],o=r?l(e,a,r):d(Y,e,a,c.fixture);if(!o)return null;let n={x:o.point.x-a.x*u,y:o.point.y-a.y*u,z:o.point.z-a.z*u};return v+=Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z),y.push({x:+n.x.toFixed(4),y:+n.y.toFixed(4),z:+n.z.toFixed(4)}),z(n),({x:n.x+a.x*h,y:n.y+a.y*h,z:n.z+a.z*h})[i]},w=(e,t,i,r)=>{let a=Math.hypot(t,i,r)||1,o={x:t/a,y:i/a,z:r/a},l=d(Y,e,o,c.fixture);if(!l)return null;let n={x:l.point.x-o.x*u,y:l.point.y-o.y*u,z:l.point.z-o.z*u};return v+=Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z),y.push({x:+n.x.toFixed(4),y:+n.y.toFixed(4),z:+n.z.toFixed(4)}),z(n),{x:n.x+o.x*h,y:n.y+o.y*h,z:n.z+o.z*h}},I=(e,t,i,r)=>{let a=function(e,t,i,r){let a=e.x-i.x,o=e.y-i.y,l=e.z-i.z,n=t.x*t.x+t.y*t.y+t.z*t.z;if(n<1e-12)return null;let d=2*(a*t.x+o*t.y+l*t.z),s=d*d-4*n*(a*a+o*o+l*l-r*r);if(s<0)return null;let x=Math.sqrt(s),c=(-d-x)/(2*n);return(c<=1e-6&&(c=(-d+x)/(2*n)),c<=1e-6)?null:{t:c,point:{x:e.x+t.x*c,y:e.y+t.y*c,z:e.z+t.z*c}}}(e,t,i,r);if(!a)return null;let o={x:a.point.x-t.x*u,y:a.point.y-t.y*u,z:a.point.z-t.z*u};return v+=Math.hypot(o.x-e.x,o.y-e.y,o.z-e.z),y.push({x:+o.x.toFixed(4),y:+o.y.toFixed(4),z:+o.z.toFixed(4)}),z(o),{x:o.x+t.x*h,y:o.y+t.y*h,z:o.z+t.z*h}},$=(e,i)=>{let r=M[c.offsetNumber][e],a=+(r+i).toFixed(4);return M[c.offsetNumber][e]=a,t={kind:"offset",number:c.offsetNumber,axis:e,before:r,after:a},a};if("z-surface"===a){let{x:t,y:r}=e.target;z({x:t,y:r,z:f});let a=k({x:t,y:r,z:f},"-z","z");if(null===a)g=!1,i=`Нет касания по Z — поверхность ниже перебега Q${c.overtravelZ} мм`;else{let e=+(a+x(c,m)).toFixed(4),o=G.z??0;b={z:e},e<o-c.overtravelZ-c.tolerance?(g=!1,i=`Поверхность ниже перебега Q${c.overtravelZ} мм — касания по Z нет`,X.push(`Щуп опустился до Z${e.toFixed(3)} (номинал ${o.toFixed(3)}) без ожидаемого касания`)):(F={z:+(e-o).toFixed(4)},$("z",e-o),X.push(`Касание Z в точке X${t.toFixed(2)} Y${r.toFixed(2)} → поверхность Z${e.toFixed(3)}`))}z({x:t,y:r,z:f})}if("x-surface"===a||"y-surface"===a){let t,r,o="x-surface"===a,l=o?"x":"y",d=(o?G.x:G.y)??(o?e.target.x:e.target.y),s=e.depth??-5,u=h+c.overtravelXy,p=o?1===e.direction?1:-1===e.direction?-1:null:2===e.direction?1:-2===e.direction?-1:null;if(null!==p){t=o?p>0?"+x":"-x":p>0?"+y":"-y";let i=-p*u;r=o?{x:d+i,y:e.target.y,z:s}:{x:e.target.x,y:d+i,z:s}}else{let i=o?{x:d+1,y:e.target.y,z:s}:{x:e.target.x,y:d+1,z:s},a=n(Y,i,c.fixture);r=o?{x:d+(a?-u:u),y:e.target.y,z:s}:{x:e.target.x,y:d+(a?-u:u),z:s},t=o?a?"+x":"-x":a?"+y":"-y"}z({x:r.x,y:r.y,z:f}),z(r);let y=k(r,t,l);if(null===y)g=!1,i=`Нет касания по ${l.toUpperCase()} — поверхность вне перебега Q${c.overtravelXy} мм`;else{let e=+(y+x(c,m)).toFixed(4);b={[l]:e},Math.abs(e-d)>c.overtravelXy?(g=!1,i=`Поверхность вне перебега Q${c.overtravelXy} мм — ${l.toUpperCase()} не найден в ожидаемой зоне (измерено ${e.toFixed(3)} при номинале ${d.toFixed(3)})`,X.push(`Касание по ${l.toUpperCase()} в ${e.toFixed(3)} мм — дальше номинала ${d.toFixed(3)} чем на перебег Q${c.overtravelXy}, смещение не записано`)):(F={[l]:+(e-d).toFixed(4)},$(l,e-d),X.push(`${l.toUpperCase()} наружная поверхность: ${e.toFixed(3)} мм (номинал ${d.toFixed(3)})`))}z({x:r.x,y:r.y,z:f})}if("corner-inner"===a||"corner-outer"===a){let r,l="corner-inner"===a,n=e.depth??-5,d=G.x??e.target.x,s=G.y??e.target.y,u=h+c.overtravelXy,p=e.corner??(l?24:22),y=21===p||22===p?1:-1,Z=22===p||23===p?1:-1,v=y>0?"+x":"-x",w=Z>0?"+y":"-y";if(l&&0===(Y.features??[]).filter(e=>"pocket"===e.kind).length){let e=d+("-x"===v?20:-20),t=s+("-y"===w?20:-20);Y={...Y,features:[{kind:"pocket",x:e,y:t,width:40,height:40}]}}let I=l?{x:d-y*u,y:s-Z*u,z:n}:{x:d+y*u,y:s-Z*u,z:n};z({x:I.x,y:I.y,z:f}),z({x:I.x,y:I.y,z:n});let $=l?void 0:{...r=o(Y.stock,Y.originDatum,c.fixture),minX:y>0?Math.max(r.minX,d):r.minX,maxX:y>0?r.maxX:Math.min(r.maxX,d),minY:Z>0?Math.max(r.minY,s):r.minY,maxY:Z>0?r.maxY:Math.min(r.maxY,s)},N=k(I,w,"y",$),S=k(l?{x:d-y*u,y:s-Z*u,z:n}:{x:d-y*u,y:s+Z*u,z:n},v,"x",$);if(null===S||null===N)g=!1,i="Нет касания в углу — проверьте номинал X/Y, глубину и перебег Q";else{let e=+(S+x(c,m)).toFixed(4),r=+(N+x(c,m)).toFixed(4);b={x:e,y:r};let a=Math.abs(e-d)>c.overtravelXy,o=Math.abs(r-s)>c.overtravelXy;if(a||o)g=!1,i=`Стенка вне перебега Q${c.overtravelXy} мм — угол не найден в ожидаемой зоне (измерено X${e.toFixed(3)} Y${r.toFixed(3)} при номинале X${d.toFixed(3)} Y${s.toFixed(3)})`,X.push("Смещение угла не записано");else{let i=+(e-d).toFixed(4),a=+(r-s).toFixed(4);F={x:i,y:a};let o=M[c.offsetNumber].x;M[c.offsetNumber].x=+(o+i).toFixed(4),M[c.offsetNumber].y=+(M[c.offsetNumber].y+a).toFixed(4),t={kind:"offset",number:c.offsetNumber,axis:"xy",before:o,after:M[c.offsetNumber].x},X.push(`Угол ${l?"внутренний":"внешний"}: X${e.toFixed(3)} Y${r.toFixed(3)}, ошибки X${i>=0?"+":""}${i.toFixed(3)} Y${a>=0?"+":""}${a.toFixed(3)}`)}}z({x:I.x,y:I.y,z:f})}if("bore"===a||"boss"===a||"calibrate"===a){let r="boss"!==a,o="calibrate"===a?e.ringDia??G.diameter??50:G.diameter??20,l=e.target.x,n=e.target.y,d=e.depth??-5,s=o/2,x=r?"bore":"boss",u=[...Y.features??[]];u.some(e=>e.kind===x&&1e-6>Math.abs(e.x-l)&&1e-6>Math.abs(e.y-n))||u.push({kind:x,x:l,y:n,diameter:o}),Y={...Y,features:u},z({x:l,y:n,z:f});let m=[];for(let e of[{sx:r?l:l+s+c.overtravelXy,sy:n,dir:r?"+x":"-x",axis:"x"},{sx:r?l:l-s-c.overtravelXy,sy:n,dir:r?"-x":"+x",axis:"x"},{sx:l,sy:r?n:n+s+c.overtravelXy,dir:r?"+y":"-y",axis:"y"},{sx:l,sy:r?n:n-s-c.overtravelXy,dir:r?"-y":"+y",axis:"y"}]){z({x:e.sx,y:e.sy,z:f}),z({x:e.sx,y:e.sy,z:d});let t=k({x:e.sx,y:e.sy,z:d},e.dir,e.axis);if(null===t){g=!1,i="Нет касания стенки — проверьте диаметр D, глубину и положение центра";break}m.push({axis:e.axis,value:t}),z({x:e.sx,y:e.sy,z:f}),z({x:l,y:n,z:f})}if(g&&4===m.length){let e=m.filter(e=>"x"===e.axis).map(e=>e.value),d=m.filter(e=>"y"===e.axis).map(e=>e.value),s=(e[0]+e[1])/2,x=(d[0]+d[1])/2,u=(Math.abs(e[1]-e[0])+Math.abs(d[1]-d[0]))/2;if(Math.abs(u-o)>2*c.overtravelXy)b={x:+s.toFixed(4),y:+x.toFixed(4),diameter:+u.toFixed(4)},g=!1,i=("calibrate"===a?`Кольцо вне перебега Q${c.overtravelXy} мм`:`Стенка вне перебега Q${c.overtravelXy} мм`)+` — измеренный \xd8${u.toFixed(3)} при номинале \xd8${o.toFixed(3)}`,X.push("Смещение и радиус не изменены");else if("calibrate"===a){let e=h+(o-u)/2;b={x:+s.toFixed(4),y:+x.toFixed(4),diameter:+u.toFixed(4)},F={diameter:+(u-o).toFixed(4)};let i=+e.toFixed(4);t={kind:"radius",number:0,axis:"r",before:h,after:i},X.push(`Кольцо \xd8${o.toFixed(3)}: измерено \xd8${u.toFixed(4)} → радиус шарика ${h.toFixed(4)} → ${i.toFixed(4)} мм (Δ${(i-h>=0?"+":"")+(i-h).toFixed(4)})`)}else{let e=G.x??l,i=G.y??n,a=+(s-e).toFixed(4),d=+(x-i).toFixed(4),h=+(u-o).toFixed(4);b={x:+s.toFixed(4),y:+x.toFixed(4),diameter:+u.toFixed(4)},F={x:a,y:d,diameter:h};let m=M[c.offsetNumber].x;M[c.offsetNumber].x=+(m+a).toFixed(4),M[c.offsetNumber].y=+(M[c.offsetNumber].y+d).toFixed(4),t={kind:"offset",number:c.offsetNumber,axis:"xy",before:m,after:M[c.offsetNumber].x},X.push(`${r?"Отверстие":"Бобышка"} \xd8${o.toFixed(3)}: центр X${s.toFixed(3)} Y${x.toFixed(3)}, измерено \xd8${u.toFixed(3)} (Δ${h>=0?"+":""}${h.toFixed(3)})`)}}z({x:l,y:n,z:f})}if("pocket"===a||"web"===a){let t="pocket"===a,r=e.target.x,o=e.target.y,l=e.depth??-5,n=1==(2===e.direction||-2===e.direction?2:1),d=e.d??(n?G.width:G.height)??40,s=d/2,x=h+c.overtravelXy,u=n?"x":"y";if(t){let e=[...Y.features??[]];e.some(e=>"pocket"===e.kind&&1e-6>Math.abs(e.x-r)&&1e-6>Math.abs(e.y-o))||e.push(n?{kind:"pocket",x:r,y:o,width:d,height:Math.max(2*d,40)}:{kind:"pocket",x:r,y:o,width:Math.max(2*d,40),height:d}),Y={...Y,features:e}}let m=t?[{start:n?r:o,cross:n?o:r,dir:n?"+x":"+y"},{start:n?r:o,cross:n?o:r,dir:n?"-x":"-y"}]:[{start:n?r+s+x:r,cross:n?o:o+s+x,dir:n?"-x":"-y"},{start:n?r-s-x:r,cross:n?o:o-s-x,dir:n?"+x":"+y"}];z({x:r,y:o,z:f});let p=n?{minX:r-s+c.fixture.x,maxX:r+s+c.fixture.x,minY:o-1e4+c.fixture.y,maxY:o+1e4+c.fixture.y,minZ:-1e4,maxZ:1e4}:{minX:r-1e4+c.fixture.x,maxX:r+1e4+c.fixture.x,minY:o-s+c.fixture.y,maxY:o+s+c.fixture.y,minZ:-1e4,maxZ:1e4},y=[];for(let e of m){let r=n?{x:e.start,y:e.cross,z:l}:{x:e.cross,y:e.start,z:l};z({x:r.x,y:r.y,z:f}),z(r);let a=k(r,e.dir,u,t?void 0:p);if(null===a){g=!1,i=t?`Нет касания стенки паза по ${u.toUpperCase()} — проверьте габарит D, глубину и положение центра`:`Нет касания грани ребра по ${u.toUpperCase()} — проверьте габарит D, глубину и положение центра`;break}y.push(a),z({x:r.x,y:r.y,z:f})}if(z({x:r,y:o,z:f}),g&&2===y.length){let e=Math.max(y[0],y[1]),a=Math.min(y[0],y[1]),l=+(e-a).toFixed(4),s=+((e+a)/2).toFixed(4),x=(n?G.x:G.y)??(n?r:o),h=+(s-x).toFixed(4),m=+(l-d).toFixed(4);b=n?{x:s,width:l}:{y:s,height:l},F=n?{x:h,width:m}:{y:h,height:m},Math.abs(m)>2*c.overtravelXy?(g=!1,i=(t?"Стенка паза вне перебега":"Грань ребра вне перебега")+` Q${c.overtravelXy} мм — измеренная ширина ${l.toFixed(3)} при номинале ${d.toFixed(3)}`,X.push("Смещение не записано")):($(u,h),X.push(`${t?"Паз":"Ребро"} по ${u.toUpperCase()}: ширина ${l.toFixed(3)} мм (номинал ${d.toFixed(3)}, Δ${m>=0?"+":""}${m.toFixed(3)}), середина ${s.toFixed(3)} мм (номинал ${x.toFixed(3)}, Δ${h>=0?"+":""}${h.toFixed(3)})`))}}if("line"===a){let t=e.d??40,r=e.depth??-5,a=h+c.overtravelXy,o=e.direction??1,l=1===o||-1===o,n=1===o||2===o?1:-1,d=l?"x":"y",s=l?n>0?"+x":"-x":n>0?"+y":"-y",x=(l?G.x:G.y)??(l?e.target.x:e.target.y),{x:u,y:m}=e.target,p=[];for(let e of l?[{x:x-n*a,y:m,z:r},{x:x-n*a,y:m+t,z:r}]:[{x:u,y:x-n*a,z:r},{x:u+t,y:x-n*a,z:r}]){z({x:e.x,y:e.y,z:f}),z(e);let t=k(e,s,d);if(null===t){g=!1,i=`Нет касания по ${d.toUpperCase()} в точке линии — поверхность вне перебега Q${c.overtravelXy} мм`;break}p.push(t),z({x:e.x,y:e.y,z:f})}if(g&&2===p.length){let e=+((p[0]+p[1])/2).toFixed(4),t=+Math.abs(p[1]-p[0]).toFixed(4);b={[d]:e},Math.abs(e-x)>c.overtravelXy?(g=!1,i=`Поверхность вне перебега Q${c.overtravelXy} мм — линия ${d.toUpperCase()} не найдена (измерено ${e.toFixed(3)} при номинале ${x.toFixed(3)})`,X.push("Смещение не записано")):(F={[d]:+(e-x).toFixed(4)},$(d,e-x),X.push(`Линия по ${d.toUpperCase()}: поверхность ${e.toFixed(3)} мм (номинал ${x.toFixed(3)}), прямолинейность (разность точек) ${t.toFixed(4)} мм`))}}if("plane3"===a){let t=e.d??40,r=e.e??t,a=G.z??0,{x:o,y:l}=e.target,n=[];for(let e of[{x:o,y:l,z:f},{x:o+t,y:l,z:f},{x:o,y:l+r,z:f}]){z({x:e.x,y:e.y,z:f});let t=k(e,"-z","z");if(null===t){g=!1,i=`Нет касания по Z в точке плоскости X${e.x.toFixed(2)} Y${e.y.toFixed(2)} — поверхность ниже перебега Q${c.overtravelZ} мм`;break}n.push(t),z({x:e.x,y:e.y,z:f})}if(g&&3===n.length){let e=+((n[0]+n[1]+n[2])/3).toFixed(4),o=t>0?+((n[1]-n[0])/t*1e3).toFixed(3):0,l=r>0?+((n[2]-n[0])/r*1e3).toFixed(3):0;b={z:e},Math.abs(e-a)>c.overtravelZ?(g=!1,i=`Плоскость вне перебега Q${c.overtravelZ} мм — Z не найден (измерено ${e.toFixed(3)} при номинале ${a.toFixed(3)})`,X.push("Смещение не записано")):(F={z:+(e-a).toFixed(4)},$("z",e-a),X.push(`Плоскость по 3 точкам: Z${e.toFixed(3)} (номинал ${a.toFixed(3)}), наклон по X ${o.toFixed(3)} мкм/мм, по Y ${l.toFixed(3)} мкм/мм`))}}if("bore3"===a||"boss3"===a){let r="bore3"===a,o=e.target.x,l=e.target.y,n=e.depth??-5,d=G.diameter??20,s=d/2,x=h+c.overtravelXy,u=[e.u??0,e.v??120,e.f??240].map(e=>e*Math.PI/180),m=r?"bore":"boss",p=[...Y.features??[]];p.some(e=>e.kind===m&&1e-6>Math.abs(e.x-o)&&1e-6>Math.abs(e.y-l))||p.push({kind:m,x:o,y:l,diameter:d}),Y={...Y,features:p},z({x:o,y:l,z:f});let y=[];for(let e of u){let t=Math.cos(e),a=Math.sin(e),d=r?{x:o,y:l,z:n}:{x:o+t*(s+x),y:l+a*(s+x),z:n},c=r?t:-t,G=r?a:-a;z({x:d.x,y:d.y,z:f}),z(d);let u=w(d,c,G,0);if(!u){g=!1,i="Нет касания стенки — проверьте диаметр D, углы U/V/F, глубину и положение центра";break}y.push({x:u.x,y:u.y}),z({x:d.x,y:d.y,z:f}),z({x:o,y:l,z:f})}if(z({x:o,y:l,z:f}),g&&3===y.length){let[a,n,s]=y,x=2*(a.x*(n.y-s.y)+n.x*(s.y-a.y)+s.x*(a.y-n.y));if(1e-9>Math.abs(x))g=!1,i="Три точки касания лежат на одной прямой — центр окружности не определён";else{let u=a.x*a.x+a.y*a.y,h=n.x*n.x+n.y*n.y,m=s.x*s.x+s.y*s.y,f=(u*(n.y-s.y)+h*(s.y-a.y)+m*(a.y-n.y))/x,p=(u*(s.x-n.x)+h*(a.x-s.x)+m*(n.x-a.x))/x,y=2*Math.hypot(a.x-f,a.y-p);if(Math.abs(y-d)>2*c.overtravelXy)b={x:+f.toFixed(4),y:+p.toFixed(4),diameter:+y.toFixed(4)},g=!1,i=`Стенка вне перебега Q${c.overtravelXy} мм — измеренный \xd8${y.toFixed(3)} при номинале \xd8${d.toFixed(3)}`,X.push("Смещение не записано");else{let i=G.x??o,a=G.y??l,n=+(f-i).toFixed(4),s=+(p-a).toFixed(4),x=+(y-d).toFixed(4);b={x:+f.toFixed(4),y:+p.toFixed(4),diameter:+y.toFixed(4)},F={x:n,y:s,diameter:x};let u=M[c.offsetNumber].x;M[c.offsetNumber].x=+(u+n).toFixed(4),M[c.offsetNumber].y=+(M[c.offsetNumber].y+s).toFixed(4),t={kind:"offset",number:c.offsetNumber,axis:"xy",before:u,after:M[c.offsetNumber].x},X.push(`${r?"Отверстие":"Цилиндр"} по 3 точкам (U${e.u??0}\xb0 V${e.v??120}\xb0 F${e.f??240}\xb0): центр X${f.toFixed(3)} Y${p.toFixed(3)}, измерено \xd8${y.toFixed(3)} (номинал \xd8${d.toFixed(3)}, Δ${x>=0?"+":""}${x.toFixed(3)})`)}}}}if("block5in"===a||"block5out"===a){let r="block5in"===a,o=e.d??G.width??40,l=e.e??G.height??30,n=e.target.x,d=e.target.y,s=e.depth??-5,x=h+c.overtravelXy,u=c.fixture.x,m=c.fixture.y;if(r){let e=[...Y.features??[]];e.some(e=>"pocket"===e.kind&&1e-6>Math.abs(e.x-n)&&1e-6>Math.abs(e.y-d))||e.push({kind:"pocket",x:n,y:d,width:o,height:l}),Y={...Y,features:e}}z({x:n,y:d,z:f});let p={minX:n-o/2+u,maxX:n+o/2+u,minY:d-l/2+m,maxY:d+l/2+m,minZ:-1e4,maxZ:1e4},y=[],Z=[];for(let e of r?[{from:{x:n,y:d,z:s},dir:"+x",axis:"x"},{from:{x:n,y:d,z:s},dir:"-x",axis:"x"},{from:{x:n,y:d,z:s},dir:"+y",axis:"y"},{from:{x:n,y:d,z:s},dir:"-y",axis:"y"}]:[{from:{x:n+o/2+x,y:d,z:s},dir:"-x",axis:"x"},{from:{x:n-o/2-x,y:d,z:s},dir:"+x",axis:"x"},{from:{x:n,y:d+l/2+x,z:s},dir:"-y",axis:"y"},{from:{x:n,y:d-l/2-x,z:s},dir:"+y",axis:"y"}]){z({x:e.from.x,y:e.from.y,z:f}),z(e.from);let t=k(e.from,e.dir,e.axis,r?void 0:p);if(null===t){g=!1,i=`Нет касания стенки по ${e.axis.toUpperCase()} — проверьте габариты D/E, глубину и положение центра`;break}("x"===e.axis?y:Z).push(t),z({x:e.from.x,y:e.from.y,z:f}),z({x:n,y:d,z:f})}let v=null;if(g&&2===y.length&&2===Z.length){let e=r?s+2:f;z({x:n,y:d,z:e}),r&&z({x:n,y:d,z:e}),null===(v=k({x:n,y:d,z:e},"-z","z"))?(g=!1,i=`Нет касания по Z — дно полости ниже перебега Q${c.overtravelZ} мм`):z({x:n,y:d,z:f})}if(z({x:n,y:d,z:f}),g&&null!==v){let e=(y[0]+y[1])/2,a=(Z[0]+Z[1])/2,s=Math.abs(y[1]-y[0]),x=Math.abs(Z[1]-Z[0]);if(Math.abs(s-o)>2*c.overtravelXy||Math.abs(x-l)>2*c.overtravelXy)b={x:+e.toFixed(4),y:+a.toFixed(4),z:+v.toFixed(4),width:+s.toFixed(4),height:+x.toFixed(4)},g=!1,i=`Стенка блока вне перебега Q${c.overtravelXy} мм — измерено ${s.toFixed(3)}\xd7${x.toFixed(3)} при номинале ${o.toFixed(3)}\xd7${l.toFixed(3)}`,X.push("Смещение не записано");else{let i=G.x??n,u=G.y??d,h=G.z??v,m=+(e-i).toFixed(4),f=+(a-u).toFixed(4),p=+(v-h).toFixed(4),y=+(s-o).toFixed(4),Y=+(x-l).toFixed(4);b={x:+e.toFixed(4),y:+a.toFixed(4),z:+v.toFixed(4),width:+s.toFixed(4),height:+x.toFixed(4)},F={x:m,y:f,z:p,width:y,height:Y};let Z=M[c.offsetNumber].x;M[c.offsetNumber].x=+(Z+m).toFixed(4),M[c.offsetNumber].y=+(M[c.offsetNumber].y+f).toFixed(4),M[c.offsetNumber].z=+(M[c.offsetNumber].z+p).toFixed(4),t={kind:"offset",number:c.offsetNumber,axis:"xyz",before:Z,after:M[c.offsetNumber].x},X.push(`Блок ${r?"внутренний":"наружный"} по 5 точкам: центр X${e.toFixed(3)} Y${a.toFixed(3)}, Z${v.toFixed(3)}, габарит ${s.toFixed(3)}\xd7${x.toFixed(3)} (номинал ${o.toFixed(3)}\xd7${l.toFixed(3)})`)}}}if("corner3d"===a){let r=e.corner??24,a=e.w??5,o=e.d??10,l=G.z??0,{x:n,y:d}=e.target,s=h+c.overtravelXy,u=21===r||22===r?-1:1,p=21===r||24===r?1:-1;z({x:n,y:d,z:f});let y=k({x:n,y:d,z:f},"-z","z");if(null===y)g=!1,i=`Нет касания по Z — верхняя грань ниже перебега Q${c.overtravelZ} мм`;else{let e=+(y+x(c,m)).toFixed(4);z({x:n,y:d,z:e+a});let G=e-a,h={x:n+u*o,y:d-p*s,z:G};z({x:h.x,y:h.y,z:f}),z(h);let Y=k(h,p>0?"+y":"-y","y");z({x:h.x,y:h.y,z:e+a});let Z={x:n-u*s,y:d+p*o,z:G};z({x:Z.x,y:Z.y,z:f}),z(Z);let v=k(Z,u>0?"+x":"-x","x");if(z({x:Z.x,y:Z.y,z:f}),z({x:n,y:d,z:f}),null===Y||null===v)g=!1,i=`Нет касания вертикальной грани — материал не найден в перебеге Q${c.overtravelXy} мм (проверьте код угла A, положение D и номинал I/J)`;else{let a=+(v+x(c,m)).toFixed(4),o=+(Y+x(c,m)).toFixed(4);b={x:a,y:o,z:e};let s=Math.abs(e-l)>c.overtravelZ,G=Math.abs(a-n)>c.overtravelXy,u=Math.abs(o-d)>c.overtravelXy;if(s||G||u)g=!1,i=`Поверхность вне перебега Q — вершина угла не найдена в ожидаемой зоне (измерено X${a.toFixed(3)} Y${o.toFixed(3)} Z${e.toFixed(3)} при номинале X${n.toFixed(3)} Y${d.toFixed(3)} Z${l.toFixed(3)})`,X.push("Смещение не записано");else{let i=+(a-n).toFixed(4),s=+(o-d).toFixed(4),x=+(e-l).toFixed(4);F={x:i,y:s,z:x};let G=M[c.offsetNumber].x;M[c.offsetNumber].x=+(G+i).toFixed(4),M[c.offsetNumber].y=+(M[c.offsetNumber].y+s).toFixed(4),M[c.offsetNumber].z=+(M[c.offsetNumber].z+x).toFixed(4),t={kind:"offset",number:c.offsetNumber,axis:"xyz",before:G,after:M[c.offsetNumber].x},X.push(`Трехмерный угол (код ${r}): вершина X${a.toFixed(3)} Y${o.toFixed(3)} Z${e.toFixed(3)} (номинал X${n.toFixed(3)} Y${d.toFixed(3)} Z${l.toFixed(3)}), ошибки X${i>=0?"+":""}${i.toFixed(3)} Y${s>=0?"+":""}${s.toFixed(3)} Z${x>=0?"+":""}${x.toFixed(3)}`)}}}}if("rotary"===a){let t=e.rotaryAxis??"A",r=2!==e.direction,a=r?"x":"y",o=e.depth??-5,l=h+c.overtravelXy,d=(r?G.x:G.y)??(r?e.target.x:e.target.y),{x:s,y:u}=e.target,p=n(Y,r?{x:d+1,y:u,z:o}:{x:s,y:d+1,z:o},c.fixture),y=r?{x:d+(p?-l:l),y:u,z:o}:{x:s,y:d+(p?-l:l),z:o};z({x:y.x,y:y.y,z:f}),z(y);let M=k(y,r?p?"+x":"-x":p?"+y":"-y",a);if(null===M)g=!1,i=`Нет касания по ${a.toUpperCase()} — материал в зоне касания не найден, перебег Q${c.overtravelXy} мм (проверьте расстояние D от центра поворота)`;else{let r=+(M+x(c,m)).toFixed(4);if(b={[a]:r},Math.abs(r-d)>c.overtravelXy)g=!1,i=`Поверхность вне перебега Q${c.overtravelXy} мм — ${a.toUpperCase()} не найден (измерено ${r.toFixed(3)} при номинале ${d.toFixed(3)})`,X.push("Смещение поворотной оси не записано");else{let i=+(r-d).toFixed(4);F={[a]:i};let o=$(a,i);X.push(`Ось ${t}: вращение не выполняется, обновлено смещение поворотной оси на ${i>=0?"+":""}${i.toFixed(3)} мм (касание по ${a.toUpperCase()} на D${(e.d??0).toFixed(1)} мм от центра поворота, ${a.toUpperCase()} = ${r.toFixed(3)}, ${a.toUpperCase()} смещение ${o.toFixed(3)})`)}}z({x:y.x,y:y.y,z:f})}if("calibrate-pin"===a){let r=e.b??2*c.ballRadiusCal,a=e.d??G.diameter??25,o=e.target.x,l=e.target.y,n=e.depth??-5,d=a/2,s=[...Y.features??[]];s.some(e=>"boss"===e.kind&&1e-6>Math.abs(e.x-o)&&1e-6>Math.abs(e.y-l))||s.push({kind:"boss",x:o,y:l,diameter:a}),Y={...Y,features:s},z({x:o,y:l,z:f});let x=[{sx:o+d+c.overtravelXy,sy:l,dir:"-x",axis:"x"},{sx:o-d-c.overtravelXy,sy:l,dir:"+x",axis:"x"},{sx:o,sy:l+d+c.overtravelXy,dir:"-y",axis:"y"},{sx:o,sy:l-d-c.overtravelXy,dir:"+y",axis:"y"}],u=[];for(let e of x){z({x:e.sx,y:e.sy,z:f}),z({x:e.sx,y:e.sy,z:n});let t=k({x:e.sx,y:e.sy,z:n},e.dir,e.axis);if(null===t){g=!1,i=`Нет касания стенки штифта по ${e.axis.toUpperCase()} — материал не найден в перебеге Q${c.overtravelXy} мм`;break}u.push({axis:e.axis,value:t}),z({x:e.sx,y:e.sy,z:f}),z({x:o,y:l,z:f})}if(g&&4===u.length){let e=u.filter(e=>"x"===e.axis).map(e=>e.value),o=u.filter(e=>"y"===e.axis).map(e=>e.value),l=(e[0]+e[1])/2,n=(o[0]+o[1])/2,d=(Math.abs(e[1]-e[0])+Math.abs(o[1]-o[0]))/2;if(b={x:+l.toFixed(4),y:+n.toFixed(4),diameter:+d.toFixed(4)},Math.abs(d-a)>2*c.overtravelXy)g=!1,i=`Штифт вне перебега Q${c.overtravelXy} мм — измеренный \xd8${d.toFixed(3)} при номинале \xd8${a.toFixed(3)}`,X.push("Радиус шарика не изменён");else{let e=+(r/2-(d-a)/2).toFixed(4);F={diameter:+(d-a).toFixed(4)},t={kind:"radius",number:0,axis:"r",before:h,after:e},X.push(`Калибровка XY: штифт \xd8${d.toFixed(4)}, радиус шарика ${e.toFixed(4)} мм (${h.toFixed(4)} → ${e.toFixed(4)})`)}}z({x:o,y:l,z:f})}if("calibrate-z"===a){let t=e.d??20,{x:r,y:a}=e.target;z({x:r,y:a,z:f});let o=k({x:r,y:a,z:f},"-z","z");if(null===o)g=!1,i=`Нет касания по Z — верх объекта ниже перебега Q${c.overtravelZ} мм`;else{let r=+(o+x(c,m)).toFixed(4);b={z:r};let a=G.z??0;Math.abs(r-a)>c.overtravelZ?(g=!1,i=`Верх объекта вне перебега Q${c.overtravelZ} мм — измерено Z${r.toFixed(3)} при ожидаемом Z${a.toFixed(3)}`,X.push("Коррекция инструмента не записана")):(F={z:+(r-a).toFixed(4)},X.push("Датчик установлен в положение, где ранее находился инструмент"),X.push(`Верх объекта Z${r.toFixed(3)} (толщина ${t.toFixed(3)}), ошибка ${F.z>=0?"+":""}${F.z.toFixed(4)}`+(void 0!==e.t?`, коррекция инструмента T${e.t}`:"")))}z({x:r,y:a,z:f})}if("calibrate-sphere"===a){let r=e.b??2*c.ballRadiusCal,a=e.d??G.diameter??30,o=e.target.x,l=e.target.y,n=a/2,d=e.depth??0,u={x:o,y:l,z:d};z({x:o,y:l,z:f});let p=I({x:o,y:l,z:f},s["-z"],u,n);if(p){let e=+(p.z+x(c,m)).toFixed(4);z({x:o,y:l,z:f});let y=[{sx:o+n+c.overtravelXy,sy:l,dir:"-x",axis:"x"},{sx:o-n-c.overtravelXy,sy:l,dir:"+x",axis:"x"},{sx:o,sy:l+n+c.overtravelXy,dir:"-y",axis:"y"},{sx:o,sy:l-n-c.overtravelXy,dir:"+y",axis:"y"}],Y=[];for(let e of y){z({x:e.sx,y:e.sy,z:f}),z({x:e.sx,y:e.sy,z:d});let t=I({x:e.sx,y:e.sy,z:d},s[e.dir],u,n);if(!t){g=!1,i=`Нет касания сферы по ${e.axis.toUpperCase()} — материал не найден в перебеге Q${c.overtravelXy} мм`;break}Y.push({axis:e.axis,value:"x"===e.axis?t.x:t.y}),z({x:e.sx,y:e.sy,z:f}),z({x:o,y:l,z:f})}if(g&&4===Y.length){let o=Y.filter(e=>"x"===e.axis).map(e=>e.value),l=Y.filter(e=>"y"===e.axis).map(e=>e.value),s=(o[0]+o[1])/2,x=(l[0]+l[1])/2,u=(Math.abs(o[1]-o[0])+Math.abs(l[1]-l[0]))/2;if(b={x:+s.toFixed(4),y:+x.toFixed(4),z:e,diameter:+u.toFixed(4)},Math.abs(u-a)>2*c.overtravelXy)g=!1,i=`Сфера вне перебега Q${c.overtravelXy} мм — измеренный \xd8${u.toFixed(3)} при номинале \xd8${a.toFixed(3)}`,X.push("Радиус шарика и смещение Z не изменены");else{let i=+(r/2-(u-a)/2).toFixed(4),o=+(e-(G.z??d+n)).toFixed(4);F={z:o,diameter:+(u-a).toFixed(4)},$("z",o),t={kind:"radius",number:0,axis:"r",before:h,after:i},X.push(`Калибровка XYZ: сфера \xd8${u.toFixed(4)}, радиус шарика ${i.toFixed(4)} мм (${h.toFixed(4)} → ${i.toFixed(4)}), центр X${s.toFixed(3)} Y${x.toFixed(3)}, верх сферы Z${e.toFixed(3)} (смещение Z ${o>=0?"+":""}${o.toFixed(4)})`)}}z({x:o,y:l,z:f})}else g=!1,i=`Нет касания по Z — верх сферы вне перебега Q${c.overtravelZ} мм`}let N=Math.max(0,...Object.values(F).map(e=>Math.abs(e??0)));g&&N>c.tolerance&&X.push(`Отклонение ${N.toFixed(3)} мм больше допуска H${c.tolerance} — в Inspection Plus взвёлся бы флаг #198 (out of tolerance)`);let S=+(v/Math.max(60,c.measureFeed)+1.2*y.length).toFixed(1);return{cycle:a,ok:g,measured:b,nominal:{...G},error:F,contacts:y,path:p,offsets:M,updated:t,messages:X,alarm:i,durationSec:S,travelMm:+v.toFixed(1)}}],19837)},12785,73994,70202,62479,e=>{var t=e.i(17203),i=e.i(19837),r=e.i(68834);let a=/^\s*(?:N\d+\s*)?O(\d+)\b/i,o=/(?:\bM98\b|\bM98(?=\s))/i,l=/\bP\s*(\d+)/i,n=/\bL\s*(\d+)/i,d=/\bM99\b/i;function s(e){let t=e,i=t.indexOf(";");return i>=0&&(t=t.slice(0,i)),t=t.replace(/\([^)]*\)/g," ")}function x(e){let t=s(e);if(!o.test(t))return null;let i=t.match(l);if(!i)return null;let r=t.match(n);return{p:parseInt(i[1],10),l:r?Math.max(1,parseInt(r[1],10)):1}}let c=(e,t)=>{let i=t.x-e.x,r=t.y-e.y,a=Math.hypot(i,r);return a<1e-9?{x:0,y:0}:{x:-r/a,y:i/a}},G=(e,t,i)=>({x:e.x+t.x*i,y:e.y+t.y*i}),u=[{number:1,isoCode:"ISO 1641 - APMT1135",name:"Концевая фреза Ø6 (твёрдый сплав, 3 зуба)",type:"end_mill",category:"Milling",diameter:6,length:20,flutes:3,shankDiameter:6,color:"#e8c878",surfaceSpeed:250,chipLoad:.05,description:"Стандартная концевая фреза DIN 844 ISO 1641, 3 зуба, твёрдый сплав. Универсальная: карманы и контуры."},{number:2,isoCode:"ISO 1641 - APMT1604",name:"Концевая фреза Ø10 (черновая, 4 зуба)",type:"end_mill",category:"Milling",diameter:10,length:25,flutes:4,shankDiameter:10,color:"#d4a44a",surfaceSpeed:220,chipLoad:.07,description:"Четырёхзубая концевая фреза повышенной нагрузки: большой съём металла по алюминию и мягкой стали."},{number:3,isoCode:"DIN 338 - HSS-Co5",name:"Сверло спиральное Ø3 (HSS-Co)",type:"drill",category:"Drilling",diameter:3,length:30,flutes:2,shankDiameter:3,pointAngle:118,color:"#c0c6cf",surfaceSpeed:80,chipLoad:.06,description:"Сверло DIN 338 HSS-Co5 для циклов сверления G81/G83."},{number:4,isoCode:"ISO 13399 - BEM6-R3",name:"Сферическая фреза Ø6 (R3, 3D-обработка)",type:"ball_nose",category:"Finishing",diameter:6,length:18,flutes:2,shankDiameter:6,cornerRadius:3,color:"#b8e0a3",surfaceSpeed:200,chipLoad:.04,description:"Сферическая фреза для 3D-поверхностей и сложных CAD-контуров."},{number:5,isoCode:"ISO 90° - CHM10",name:"Фаска Ø10 (90°, снятие кромки)",type:"chamfer",category:"Finishing",diameter:10,length:12,flutes:2,shankDiameter:6,pointAngle:90,color:"#f4a460",surfaceSpeed:180,chipLoad:.05,description:"Двусторонняя фаска 90°: снятие заусенца и зенковка."},{number:6,isoCode:"ISO 22 - FMA50-45°",name:"Торцевая фреза Ø50 (45°, 5 пластин)",type:"face_mill",category:"Milling",diameter:50,length:14,flutes:5,shankDiameter:25,color:"#9aa6b2",surfaceSpeed:300,chipLoad:.12,description:"Сборная торцевая фреза по ISO 22, 45°: быстрое выравнивание плоскости."},{number:7,isoCode:"DIN 1897 - NC-NC8",name:"Центровочное сверло Ø8 (90°)",type:"spot_drill",category:"Drilling",diameter:8,length:14,flutes:2,shankDiameter:8,pointAngle:90,color:"#e0a3a3",surfaceSpeed:120,chipLoad:.05,description:"Жёсткое короткое NC-сверло для точного засверливания без ухода."},{number:8,isoCode:"DIN 212 - RM5-H7",name:"Развёртка Ø5 (допуск H7)",type:"reamer",category:"Holemaking",diameter:5,length:35,flutes:6,shankDiameter:5,color:"#a3c4e0",surfaceSpeed:30,chipLoad:.08,description:"Развёртка DIN 212 H7 со спиральной канавкой: отверстия под штифт по IT7."},{number:9,isoCode:"ISO 13399 - MEM2-2F",name:"Микрофреза Ø2 (2 зуба, короткая)",type:"end_mill",category:"Milling",diameter:2,length:8,flutes:2,shankDiameter:4,color:"#e2e8f0",surfaceSpeed:220,chipLoad:.015,description:"Микрофреза для мелких пазов, тонких рёбер и плат."},{number:10,isoCode:"DIN 844-K - ROUGH12",name:"Черновая фреза Ø12 (рифлёная)",type:"roughing_end_mill",category:"Milling",diameter:12,length:28,flutes:4,shankDiameter:12,color:"#eab308",surfaceSpeed:180,chipLoad:.09,description:"Черновая фреза с волновым профилем: большой съём металла, мелкая стружка."},{number:11,isoCode:"ISO 13399 - BEM3-R1.5",name:"Микросферическая фреза Ø3 (R1,5)",type:"ball_nose",category:"Finishing",diameter:3,length:10,flutes:2,shankDiameter:4,cornerRadius:1.5,color:"#86efac",surfaceSpeed:190,chipLoad:.025,description:"Сферическая фреза для чистовой 3D-обработки галтелей и полостей пресс-форм."},{number:12,isoCode:"ISO 1641 - BN10-R1",name:"Фреза с радиусом Ø10 R1",type:"bull_nose",category:"Milling",diameter:10,length:22,flutes:4,shankDiameter:10,cornerRadius:1,color:"#f97316",surfaceSpeed:230,chipLoad:.065,description:"Фреза с радиусом при вершине 1 мм: высокопроизводительная выборка карманов."},{number:13,isoCode:"DIN 338 - D6.8-M8",name:"Сверло под резьбу Ø6,8 (под M8)",type:"drill",category:"Drilling",diameter:6.8,length:40,flutes:2,shankDiameter:6.8,pointAngle:140,color:"#94a3b8",surfaceSpeed:90,chipLoad:.08,description:"Твердосплавное сверло 140° под последующее нарезание M8×1,25."},{number:14,isoCode:"DIN 338 - D8.5-M10",name:"Сверло под резьбу Ø8,5 (под M10)",type:"drill",category:"Drilling",diameter:8.5,length:45,flutes:2,shankDiameter:8.5,pointAngle:140,color:"#64748b",surfaceSpeed:90,chipLoad:.09,description:"Твердосплавное сверло под нарезание метрической M10×1,5."},{number:15,isoCode:"ISO 529 - TAP-M8",name:"Метчик спиральный M8×1,25",type:"tap",category:"Holemaking",diameter:8,length:22,flutes:3,shankDiameter:8,color:"#38bdf8",surfaceSpeed:20,chipLoad:1.25,description:"Машинный метчик ISO M8 со спиральной канавкой для глухих отверстий."},{number:16,isoCode:"ISO 13399 - TM-M6-M12",name:"Резьбовая фреза M6–M12",type:"thread_mill",category:"Milling",diameter:6,length:16,flutes:4,shankDiameter:6,color:"#c084fc",surfaceSpeed:160,chipLoad:.03,description:"Резьбовая фреза для винтовой интерполяции, шаг 1,0–1,75 мм."},{number:17,isoCode:"ANSI B94.19 - FLY40",name:"Летучая фреза Ø40 (одна пластина)",type:"fly_cutter",category:"Finishing",diameter:40,length:12,flutes:1,shankDiameter:16,color:"#a855f7",surfaceSpeed:350,chipLoad:.15,description:"Однозубая летучая фреза: зеркальная чистота на алюминии."},{number:18,isoCode:"ISO 1832 - CNMG 120408",name:"Точение наружное, черновая (CNMG 120408, 80°)",type:"lathe_turning",category:"Turning",diameter:12,length:25,flutes:1,shankDiameter:20,cornerRadius:.8,color:"#38bdf8",surfaceSpeed:260,chipLoad:.25,description:"Пластина CNMG 120408, 80°, твёрдый сплав: тяжёлое наружное точение."},{number:19,isoCode:"ISO 1832 - VNMG 160404",name:"Точение наружное, чистовая (VNMG 160404, 35°)",type:"lathe_finishing",category:"Turning",diameter:10,length:25,flutes:1,shankDiameter:20,cornerRadius:.4,color:"#4ade80",surfaceSpeed:320,chipLoad:.12,description:"Острая пластина VNMG 35° для точного точения профиля."},{number:20,isoCode:"ISO 1832 - 16ER 1.5ISO",name:"Точение резьбы (16ER, 60°)",type:"lathe_threading",category:"Turning",diameter:8,length:20,flutes:1,shankDiameter:20,color:"#f43f5e",surfaceSpeed:140,chipLoad:1.5,description:"Пластина для наружной метрической резьбы 60° под цикл G76."},{number:21,isoCode:"ISO 1832 - N123 3mm",name:"Отрезной и канавочный резец (3 мм)",type:"lathe_grooving",category:"Turning",diameter:3,length:20,flutes:1,shankDiameter:20,color:"#fb923c",surfaceSpeed:180,chipLoad:.08,description:"Нейтральный резец 3 мм: канавки и отрезка точёных деталей."},{number:22,isoCode:"ISO 1832 - S16T-CCMT 09",name:"Расточной резец для отверстий (CCMT 09T3)",type:"lathe_boring",category:"Turning",diameter:16,length:120,flutes:1,shankDiameter:16,cornerRadius:.4,color:"#a7f3d0",surfaceSpeed:210,chipLoad:.15,description:"Расточная оправка S16T с пластиной CCMT 80° для внутреннего растачивания."},{number:23,isoCode:"ISO 13399 - TCB-5DEG",name:"Конусная гравёрная фреза (5°, шарик R0,5)",type:"carving_tapered",category:"Finishing",diameter:6,length:30,flutes:2,shankDiameter:6,cornerRadius:.5,color:"#fef08a",surfaceSpeed:280,chipLoad:.02,description:"Конусная гравёрная фреза 5°, 2 зуба, шарик: глубокие 3D-рельефы."},{number:24,isoCode:"ISO 13399 - PCD-EM6",name:"Концевая фреза PCD Ø6 (алмаз)",type:"end_mill",category:"Milling",diameter:6,length:15,flutes:2,shankDiameter:6,color:"#67e8f9",surfaceSpeed:600,chipLoad:.06,description:"Фреза с алмазной наплавкой PCD: углеволокно и композиты."},{number:25,isoCode:"DIN 338 - HSS-Co5 Ø6",name:"Сверло спиральное Ø6 (HSS-Co)",type:"drill",category:"Drilling",diameter:6,length:40,flutes:2,shankDiameter:6,pointAngle:118,color:"#c0c6cf",surfaceSpeed:80,chipLoad:.09,description:"Сверло DIN 338 HSS-Co5 Ø6 для отверстий под M6 и циклов G81/G83."},{number:26,isoCode:"DIN 338 - HSS-Co5 Ø10",name:"Сверло спиральное Ø10 (HSS-Co)",type:"drill",category:"Drilling",diameter:10,length:50,flutes:2,shankDiameter:10,pointAngle:118,color:"#c0c6cf",surfaceSpeed:80,chipLoad:.12,description:"Сверло DIN 338 HSS-Co5 Ø10 для отверстий под M10 и цековок."},{number:27,isoCode:"DIN 338 - HSS-Co5 Ø12",name:"Сверло спиральное Ø12 (HSS-Co)",type:"drill",category:"Drilling",diameter:12,length:55,flutes:2,shankDiameter:12,pointAngle:118,color:"#c0c6cf",surfaceSpeed:80,chipLoad:.15,description:"Сверло DIN 338 HSS-Co5 Ø12 для крупных крепёжных отверстий."}],h=[];function m(e){h=e.slice()}function f(e){return h.find(t=>t.number===e)??u.find(t=>t.number===e)}function p(e){return f(e)??f(1)}function y(e,t){return Math.atan2(t,e)}e.s(["H",0,u,"A",0,function(){return[...h,...u]},"p",0,function(){return h},"B",0,f,"r",0,function(){for(let e=1;e<=99;e++)if(!f(e))return e;return 99},"C",0,m,"f",0,function(e){return(f(e)?.diameter??6)/2}],73994);let X={enabled:!0,seconds:4,z:100,x:null,y:null};function Y(e,t){return{...e,x:e.x??Math.round(t.width+40),y:e.y??Math.round(t.depth/2)}}function M(e,t={}){let i,r=function(e){let t=[],i=[],r=e.split("\n").map((e,t)=>({text:e,no:t+1})),o=[],l={o:null,lines:[]};for(let e of r){let t=s(e.text).match(a);t?((l.lines.length>0||null!==l.o)&&o.push(l),l={o:parseInt(t[1],10),lines:[e]}):l.lines.push(e)}(l.lines.length>0||null!==l.o)&&o.push(l);let n=new Map,c=[],G=o.filter(e=>null!==e.o),u=o.find(e=>null===e.o),h=G[0]??null;for(let e=1;e<G.length;e++){let t=G[e].o;n.set(t,G[e].lines),c.push(t)}if(0===n.size){for(let e of r){let i=x(e.text);i&&t.push({line:e.no,message:`M98 P${i.p} — subprogram O${i.p} not found in this file.`})}return{text:e,lineMap:r.map(e=>e.no),errors:t,warnings:i,calls:0,subprograms:[],maxDepth:0}}if(!h)return i.push({line:1,message:`Subprogram(s) defined (${c.join(", ")}) but no main program to call them.`}),{text:e,lineMap:r.map(e=>e.no),errors:t,warnings:i,calls:0,subprograms:c,maxDepth:0};let m=[],f=[],p=0,y=0,X=!1,Y=e=>{if(m.length>=25e4){X=!0;return}m.push(e.text),f.push(e.no)},M=(e,i,r,a)=>{i>y&&(y=i);for(let a=0;a<e.length;a++){if(X)return;let o=e[a],l=s(o.text);if(i>0&&d.test(l))return void Y(o);let c=x(o.text);if(c){let e=c.p,a=n.get(e);if(!a){t.push({line:o.no,message:`M98 P${e} — subprogram O${e} not found in this file.`}),Y(o);continue}if(r.includes(e)){t.push({line:o.no,message:`M98 P${e} — recursive call (O${e} already on the stack: ${r.join(" → ")}).`}),Y(o);continue}if(i>=8){t.push({line:o.no,message:`M98 P${e} — nesting deeper than 8 levels; call skipped.`}),Y(o);continue}p+=c.l;for(let t=0;t<c.l;t++){if(X)return;M(a,i+1,[...r,e],o.no)}continue}Y(o)}},Z=[...u?u.lines:[],...h.lines];for(let e of Z)if(d.test(s(e.text))){i.push({line:e.no,message:"M99 outside a subprogram — the control would end the program here."});break}M(Z,0,[],h.lines[0]?.no??1),X&&t.push({line:h.lines[0]?.no??1,message:`Expansion stopped at ${25e4.toLocaleString()} lines — check L counts for a runaway loop.`});let b=new Set;for(let e of r){let t=x(e.text);t&&b.add(t.p)}for(let e of c)if(!b.has(e)){let t=G.find(t=>t.o===e)?.lines[0]?.no??1;i.push({line:t,message:`O${e} is defined but never called — it will not be executed.`})}return{text:m.join("\n"),lineMap:f,errors:t,warnings:i,calls:p,subprograms:c,maxDepth:y}}(e),o=r.text.split("\n"),l=r.lineMap,n=[],u=[...r.errors],h=[...r.warnings],m={x:0,y:0,z:0},f=!0,X=!0,Y="XY",Z=0,b=100,F=0,g=!1,v=1,z="off",k=0,w=null,I=!1,$=0,N=null,S=null,T=e=>X?e:25.4*e,C={minX:0,maxX:0,minY:0,maxY:0,minZ:0,maxZ:0},R=0,D=Array.from({length:6},()=>({x:0,y:0,z:0})),J=0,O={x:0,y:0,z:0},P=0,A=0,L=0,H=!1,U=null,_=!1,Q=!1,B=Array.from({length:4},()=>({x:0,y:0,z:0})),E=0,j=6,V=!1,K=()=>{let e=D[J];return{x:e.x+O.x,y:e.y+O.y,z:e.z+O.z+P}},W=(e,t,i,r,a,o)=>{var l;let d;if("rapid"===e||"linear"===e)d=Math.hypot(t.x-m.x,t.y-m.y,t.z-m.z);else if("arc_cw"===e||"arc_ccw"===e){let e=o?.sweep??0;d=(o?.radius??0)*e}else d=0;let s={index:R++,line:i,type:e,from:{...m},to:{...t},feed:b,spindle:F,spindleOn:g,spindleDir:v,coolant:z,tool:k,length:d,source:r,comment:a,...o,comp:A,compRadius:0!==A?L:void 0,exactStop:Q};n.push(s),l=m={...t},C.minX=Math.min(C.minX,l.x),C.maxX=Math.max(C.maxX,l.x),C.minY=Math.min(C.minY,l.y),C.maxY=Math.max(C.maxY,l.y),C.minZ=Math.min(C.minZ,l.z),C.maxZ=Math.max(C.maxZ,l.z)};for(let e=0;e<o.length;e++){let r,a,n,d=l[e]??e+1,s=o[e];if(!s.trim())continue;let x=function(e,t){let i,r,a=e.replace(/\r$/,""),o=a.match(/\(([^)]*)\)/g);o&&(i=o.map(e=>e.slice(1,-1)).join(" ").trim(),a=a.replace(/\(([^)]*)\)/g," "));let l=a.indexOf(";");if(l>=0){let e=a.slice(l+1).trim();e&&(i=i?`${i} ${e}`:e),a=a.slice(0,l)}a=a.replace(/^\//,"").trim();let n=[],d=/([A-Za-z])\s*([-+]?\d*\.?\d+)/g;for(;null!==(r=d.exec(a));){let e=r[1].toUpperCase(),t=parseFloat(r[2]);n.push({letter:e,value:t})}return{lineNo:t,words:n,comment:i,raw:e.replace(/\r$/,"")}}(s,d);if(0===x.words.length)continue;let c=x.words.find(e=>"O"===e.letter);c&&!i&&(i=`O${Math.round(c.value)}`);let G=x.words.filter(e=>"G"===e.letter),u=x.words.filter(e=>"M"===e.letter),M=x.words.find(e=>"X"===e.letter)?.value,C=x.words.find(e=>"Y"===e.letter)?.value,R=x.words.find(e=>"Z"===e.letter)?.value,q=x.words.find(e=>"I"===e.letter)?.value,ee=x.words.find(e=>"J"===e.letter)?.value,et=x.words.find(e=>"K"===e.letter)?.value,ei=x.words.find(e=>"R"===e.letter)?.value,er=x.words.find(e=>"F"===e.letter)?.value,ea=x.words.find(e=>"S"===e.letter)?.value,eo=x.words.find(e=>"T"===e.letter)?.value,el=x.words.find(e=>"P"===e.letter)?.value,en=x.words.find(e=>"Q"===e.letter)?.value;if(void 0!==er&&(b=T(er)),void 0!==ea&&(F=Math.abs(ea)),null!==U&&void 0===ea){let e=L>0?2*L:j;e>0&&(F=1e3*U/(Math.PI*e))}if(null!==U&&void 0!==ea){U=Math.abs(ea);let e=L>0?2*L:j;e>0&&(F=1e3*U/(Math.PI*e))}if(E>0&&F>E&&(F=E),_&&F>0&&(b*=F),0===L&&(L=j/2),void 0!==eo){let e=Math.round(eo),i=t.toolChange;e!==k&&i?.enabled&&(m.z<i.z&&W("rapid",{x:m.x,y:m.y,z:i.z},d,s,"Смена инструмента: отвод",{spindleOn:!1}),null!==i.x&&null!==i.y&&(Math.abs(m.x-i.x)>.001||Math.abs(m.y-i.y)>.001)&&W("rapid",{x:i.x,y:i.y,z:Math.max(m.z,i.z)},d,s,"Смена инструмента: позиция смены",{spindleOn:!1}),W("dwell",{...m},d,s,`Смена инструмента T${k} → T${e}`,{dwell:Math.max(.5,i.seconds),tool:e,spindleOn:!1,spindle:0}));let r=p(k=e);r&&(j=r.diameter,L=r.diameter/2)}for(let e of u)switch(Math.round(e.value)){case 0:case 1:case 2:case 30:case 6:break;case 3:g=!0,v=1;break;case 4:g=!0,v=-1;break;case 5:g=!1;break;case 7:z="mist";break;case 8:z="flood";break;case 9:z="off"}let ed=null;for(let e of G){let t=Math.round(e.value);switch(t){case 0:case 1:case 2:case 3:ed=t,Z=t,w=null;break;case 4:ed=4;break;case 17:Y="XY";break;case 18:Y="XZ";break;case 19:Y="YZ";break;case 20:X=!1;break;case 21:X=!0;break;case 28:ed=0;break;case 90:f=!0;break;case 91:f=!1;break;case 80:w=null;break;case 81:case 82:case 83:w=t;break;case 40:A=0;break;case 41:case 42:{A=41===t?1:-1;let e=x.words.find(e=>"D"===e.letter),i=e?Math.round(e.value):0,r=i>0?p(i):void 0;L=r?r.diameter/2:j/2;break}case 43:case 44:{let e=x.words.find(e=>"H"===e.letter),i=e?Math.round(e.value):0,r=e=>e>0?p(e)?.length??0:0,a=r(i)-r(k);P=43===t?a:-a;break}case 49:P=0;break;case 50:E=void 0!==ea?Math.abs(ea):0,V=!0;break;case 52:O={x:T(M??0),y:T(C??0),z:T(R??0)},V=!0;break;case 53:O={x:0,y:0,z:0},D[J]={x:0,y:0,z:0};break;case 54:case 55:case 56:case 57:case 58:case 59:J=t-54;break;case 9:case 60:case 61:case 63:Q=!0;break;case 64:Q=!1;break;case 15:H=!1;break;case 16:H=!0;break;case 22:case 23:case 27:break;case 30:{let e=x.words.find(e=>"P"===e.letter);W("rapid",{...B[e?Math.max(0,Math.min(3,Math.round(e.value)-1)):0]},d,s,x.comment);break}case 94:_=!1;break;case 95:_=!0;break;case 96:U=void 0!==ea?Math.abs(ea):U??150;break;case 97:U=null;break;case 10:{V=!0;let e=x.words.find(e=>"L"===e.letter),t=x.words.find(e=>"P"===e.letter),i=e?Math.round(e.value):2,r=Math.max(0,Math.min(5,(t?Math.round(t.value):1)-1));if(2===i)D[r]={x:T(M??0),y:T(C??0),z:T(R??0)};else if(20===i)D[r]={x:m.x-T(M??0),y:m.y-T(C??0),z:m.z-T(R??0)};else if(1===i){let e=p(t?Math.round(t.value):0);e&&void 0!==R&&(e.length=Math.abs(T(R)))}break}case 73:case 74:case 76:case 81:case 82:case 83:case 84:case 85:case 86:case 87:case 88:case 89:null===w&&($=m.z),w=t;break;case 98:I=!0;break;case 99:I=!1;break;case 32:case 34:case 70:case 71:case 72:case 75:case 92:h.push({line:d,message:`G${t} — turning cycle. Switch the machine to Lathe mode to execute it.`});break;default:h.push({line:d,message:`Unsupported G-code G${t} (ignored)`})}}if(4===ed){let e=void 0!==el?el:void 0!==en?en:0;W("dwell",{...m},d,s,x.comment,{dwell:e});continue}if(G.some(e=>28===Math.round(e.value))){W("rapid",{x:0,y:0,z:0},d,s,x.comment),w=null;continue}let es=K(),ex=(e,t,i)=>{if(void 0===t)return e;let r=T(t);return f?r+i:e+r};if(H&&(void 0!==M||void 0!==C)){let e=Math.hypot(m.x-es.x,m.y-es.y),t=180*Math.atan2(m.y-es.y,m.x-es.x)/Math.PI,i=void 0!==M?T(M):e,o=void 0!==C?f?C:t+C:t,l=f?i:e+(void 0!==M?i:0),d=o*Math.PI/180;r=l*Math.cos(d)+es.x,a=l*Math.sin(d)+es.y,n=ex(m.z,R,es.z)}else r=ex(m.x,M,es.x),a=ex(m.y,C,es.y),n=ex(m.z,R,es.z);if(V){V=!1;continue}if(null!==w&&(void 0!==M||void 0!==C||void 0!==R)){let e=void 0!==ei?T(ei):N??5,t=void 0!==R?n:S??m.z,i=I?Math.max(e,$):e;N=e,S=t,W("rapid",{x:r,y:a,z:e},d,s,x.comment);let o=e=>({x:r,y:a,z:e});switch(w){case 73:{let r=void 0!==en&&Math.abs(T(en))>0?Math.abs(T(en)):3,a=e;for(;a>t;){let e=Math.max(t,a-r);W("linear",o(e),d,s,x.comment),(a=e)>t&&W("rapid",o(a+.5),d,s,x.comment)}W("rapid",o(i),d,s,x.comment);break}case 81:case 82:case 85:case 89:case 88:{W("linear",o(t),d,s,x.comment);let i=void 0!==el?el:0;(82===w||89===w||88===w)&&i>0&&W("dwell",o(t),d,s,x.comment,{dwell:i}),W(85===w||89===w?"linear":"rapid",o(e),d,s,x.comment);break}case 83:{let i=void 0!==en&&Math.abs(T(en))>0?Math.abs(T(en)):5,r=e;for(;r>t;){let a=Math.max(t,r-i);W("linear",o(a),d,s,x.comment),r=a,W("rapid",o(e),d,s,x.comment),r>t&&W("rapid",o(r+1),d,s,x.comment)}W("rapid",o(e),d,s,x.comment);break}case 84:case 74:{let i=84===w?-1:1;W("linear",o(t),d,s,x.comment),v=i,F=Math.abs(F),W("linear",o(e),d,s,x.comment),v=1===i?-1:1;break}case 86:W("linear",o(t),d,s,x.comment),g=!1,W("rapid",o(e),d,s,x.comment),g=!0;break;case 87:W("rapid",o(t),d,s,x.comment),W("linear",o(e),d,s,x.comment);break;case 76:W("linear",o(t),d,s,x.comment),void 0!==el&&el>0&&W("dwell",o(t),d,s,x.comment,{dwell:el}),W("rapid",o(e),d,s,x.comment);break;default:W("linear",o(t),d,s,x.comment),W("rapid",o(e),d,s,x.comment)}m={x:r,y:a,z:i};continue}if(void 0===M&&void 0===C&&void 0===R&&void 0===q&&void 0===ee&&void 0===et)continue;let ec=ed??Z;if(0===ec||1===ec)W(0===ec?"rapid":"linear",{x:r,y:a,z:n},d,s,x.comment);else{if(2!==ec&&3!==ec)continue;let e=2===ec,t=m.x,i=m.y,o=r,l=a,c=q,G=ee;"XZ"===Y?(t=m.x,i=m.z,o=r,l=n,c=q,G=et):"YZ"===Y&&(t=m.y,i=m.z,o=a,l=n,c=ee,G=et);let u=function(e,t,i,r,a,o){let l,n;if(void 0!==i||void 0!==r)l={x:e.x+(i??0),y:e.y+(r??0)};else if(void 0!==a){let i=(e.x+t.x)/2,r=(e.y+t.y)/2,n=t.x-e.x,d=t.y-e.y,s=Math.hypot(n,d),x=Math.sqrt(Math.max(0,a*a-s/2*(s/2))),c=a>=0?o?-1:1:o?1:-1;l={x:i+c*x*(-d/s),y:r+c*x*(n/s)}}else l={x:(e.x+t.x)/2,y:(e.y+t.y)/2};let d=Math.hypot(e.x-l.x,e.y-l.y),s=y(e.x-l.x,e.y-l.y),x=y(t.x-l.x,t.y-l.y);if(o)for(n=s-x;n<=0;)n+=2*Math.PI;else for(n=x-s;n<=0;)n+=2*Math.PI;return 1e-6>Math.hypot(t.x-e.x,t.y-e.y)&&(n=2*Math.PI),{center:l,radius:d,startAngle:s,endAngle:x,sweep:n}}({x:t,y:i},{x:o,y:l},void 0!==c?T(c):void 0,void 0!==G?T(G):void 0,void 0!==ei?T(ei):void 0,e),f=Math.hypot(o-u.center.x,l-u.center.y);Math.abs(f-u.radius)>.05&&Math.hypot(o-t,l-i)>1e-6&&h.push({line:d,message:`Arc endpoint not on declared radius (Δ=${(f-u.radius).toFixed(3)}mm)`}),W(e?"arc_cw":"arc_ccw",{x:r,y:a,z:n},d,s,x.comment,{center:u.center,radius:u.radius,plane:Y,sweep:u.sweep,startAngle:u.startAngle})}}let q={tool:k,feed:b,spindle:F,spindleOn:g,spindleDir:v,coolant:z};return{ok:0===u.length,moves:n.some(e=>(e.comp??0)!==0)?function(e){let t=[],i=0;for(;i<e.length;){let r=e[i].comp??0;if(!r||!e[i].compRadius){t.push(e[i]),i++;continue}let a=i,o=[];for(;a<e.length&&(e[a].comp??0)===r&&1e-9>Math.abs((e[a].compRadius??0)-(e[i].compRadius??0))&&("linear"===e[a].type||"arc_cw"===e[a].type||"arc_ccw"===e[a].type||"rapid"===e[a].type);)o.push(e[a]),a++;if(0===o.length){i=a+1;continue}let l=(e[i].compRadius??0)*r,n=[{x:o[0].from.x,y:o[0].from.y}];for(let e of o)n.push({x:e.to.x,y:e.to.y});let d=[];for(let e=0;e<n.length-1;e++)d.push(Math.hypot(n[e+1].x-n[e].x,n[e+1].y-n[e].y));let s=e=>d[e]>1e-6,x=d.map((e,t)=>s(t)?c(n[t],n[t+1]):null),u=e=>{for(let t=e;t>=0;t--)if(x[t])return x[t];return null},h=e=>{for(let t=e;t<x.length;t++)if(x[t])return x[t];return null},m=n.map((e,t)=>{let i=t>0?u(t-1):null,r=t<x.length?h(t):null;if(!i&&!r)return e;if(!i)return G(e,r,l);if(!r)return G(e,i,l);let a=i.x+r.x,o=i.y+r.y,n=Math.hypot(a,o);if(n<1e-6)return G(e,i,l);a/=n,o/=n;let d=a*i.x+o*i.y,s=d<=1e-6?4:Math.min(4,1/d);return{x:e.x+a*l*s,y:e.y+o*l*s}});for(let e=0;e<o.length;e++)s(e)||(o[e].comp=0,t.push(o[e]));let f=m[0];if(Math.hypot(f.x-n[0].x,f.y-n[0].y)>1e-6){let e=o[0];t.push({...e,type:"linear",from:{...e.from},to:{...e.from,x:f.x,y:f.y},length:Math.hypot(f.x-n[0].x,f.y-n[0].y),comp:0,compRadius:void 0,comment:"cutter comp lead-in"})}for(let e=0;e<o.length;e++){let i=o[e];if(!s(e))continue;let a=m[e],n=m[e+1];if(i.from={...i.from,x:a.x,y:a.y},i.to={...i.to,x:n.x,y:n.y},("arc_cw"===i.type||"arc_ccw"===i.type)&&void 0!==i.radius){let e="arc_cw"===i.type&&r>0||"arc_ccw"===i.type&&r<0;i.radius=e?i.radius+Math.abs(l):Math.max(.001,i.radius-Math.abs(l))}i.comp=0,t.push(i)}i=a}return t.forEach((e,t)=>{e.index=t}),t}(n):n,errors:u,warnings:h,finalState:q,bounds:C,programName:i,subprograms:r.subprograms.length>0?{found:r.subprograms,calls:r.calls,maxDepth:r.maxDepth}:void 0}}function Z(e,t){if("rapid"===e.type||"linear"===e.type)return{x:e.from.x+(e.to.x-e.from.x)*t,y:e.from.y+(e.to.y-e.from.y)*t,z:e.from.z+(e.to.z-e.from.z)*t};if("arc_cw"===e.type||"arc_ccw"===e.type){let i=e.sweep??0,r=e.startAngle??0,a=e.plane??"XY",o="arc_cw"===e.type?r-i*t:r+i*t,l=e.center.x,n=e.center.y,d=l+e.radius*Math.cos(o),s=n+e.radius*Math.sin(o);return"XZ"===a?{x:d,y:e.from.y+(e.to.y-e.from.y)*t,z:s}:"YZ"===a?{x:e.from.x+(e.to.x-e.from.x)*t,y:d,z:s}:{x:d,y:s,z:e.from.z+(e.to.z-e.from.z)*t}}return{...e.from}}e.s(["P",0,X,"n",0,function(e){let t=0;for(let i of e)if("dwell"===i.type)t+=i.dwell??0;else if(i.length>0){let e="rapid"===i.type?5e3:i.feed>0?i.feed:100;t+=i.length/e*60}return t},"X",0,M,"u",0,Y,"i",0,Z],70202);let b=[{id:"5-hole-drilling",name:"Паттерн пяти отверстий (G81)",description:"Создание паттерна из пяти отверстий с использованием стандартного цикла G81, безопасным подъёмом по оси Z и началом отсчета заготовки спереди слева (G54).",difficulty:"Beginner",machine:"Mill",workpiece:{width:150,depth:125,height:20},code:`
%
N0010 G21 G90 T1 M06 (Метрические единицы, абсолютные координаты, инструмент 1, смена инструмента)
N0020 G00 X0 Y0 Z12.0 (Ускоренное перемещение в безопасную высоту начала)
N0030 G00 X25 Y25 Z12.0 (Ускоренное перемещение в позицию первого отверстия)
N0040 G81 Z-10.0 S592 F100 M03 (Сверлильный цикл, глубина Z -10 мм, шпиндель включен)
N0050 G00 X25 Y100 Z12.0 (Перейти ко второму отверстию)
N0060 G81 Z-10.0 S592 F100 M03 (Сверлить второе отверстие)
N0070 G00 X50 Y62.5 Z12.0 (Перейти к третьему отверстию)
N0080 G81 Z-10.0 S592 F100 M03 (Сверлить третье отверстие)
N0090 G00 X125 Y25 Z12.0 (Перейти к четвёртому отверстию)
N0100 G81 Z-10.0 S592 F100 M03 (Сверлить четвёртое отверстие)
N0110 G00 X125 Y100 Z12.0 (Перейти к пятому отверстию)
N0120 G81 Z-10.0 S592 F100 M03 (Сверлить пятое отверстие)
N0130 G00 X0 Y0 Z12.0 M30 (Возврат в исходную точку, конец программы)
%
`},{id:"circle-bore",name:"Круглая полость / расточка",description:"Простая круговая полость, вырезанная одним полным окружностным движением G02. Хорошее введение в определение круга через смещения центра дуги (I/J). Два прохода по глубине очищают дно полости.",difficulty:"Beginner",machine:"Mill",workpiece:{width:120,depth:120,height:20},code:`
;
; ============================================================
; КРУГОВАЯ РАСТАЧКА
; ============================================================
; Растачивает круглую полость диаметром 50мм глубиной 4мм.
; Инструмент: концевая фреза \xd86 (T1) общего назначения.
; Стратегия: проход на глубину, полный круг G02 на каждом шаге Z.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить инструмент 1 (концевая фреза \xd86)
M03 S1200                ; включить шпиндель, 1200 об/мин, по часовой стрелке
G00 Z5                   ; ускоренно подняться на безопасную высоту отвода
G00 X25 Y0               ; ускоренно переместиться в начальную точку круга (справа, r=25)
G01 Z-2 F50              ; погрузиться на первую глубину, медленная подача погружения
G02 X25 Y0 I-25 J0 F150  ; полный круг по часовой стрелке (центр смещён I-25 J0 → центр в нуле)
G01 Z-4 F50              ; погружение на конечную глубину
G02 X25 Y0 I-25 J0 F150  ; второй чистовой проход полным кругом
G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"square-pocket",name:"Квадратная полость с чистовым проходом",description:"Формирование квадратной полости грубо за три шага по оси Z, затем финальный чистовой проход по периметру. Демонстрирует линейные перемещения G01 и технику обработки карманов с пошаговым углублением.",difficulty:"Beginner",machine:"Mill",workpiece:{width:80,depth:80,height:10},code:`
;
; ============================================================
; КВАДРАТНАЯ КАРМАННАЯ ОБРАБОТКА С ЧИСТОВЫМ ПРОХОДОМ
; ============================================================
; Выбирает квадратный карман размером 44\xd744мм глубиной 5мм, центр в нуле.
; Траектория центра фрезы (диаметр фрезы 6мм, стенка 1мм).
; Инструмент: концевая фреза \xd86 (T1).
; Стратегия: 3 черновых шага Z (-2, -4, -5) + 1 чистовой проход на глубине -5.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить инструмент 1 (концевая фреза \xd86)
M03 S1500                ; шпиндель ВКЛ, 1500 об/мин
G00 Z5                   ; ускоренно поднять по оси Z
G00 X-22 Y-22            ; ускоренно перейти в нижний левый угол траектории центра
G01 Z-2 F50              ; погрузиться на первый черновой уровень
G01 X22 Y-22 F200        ; обработать нижнюю кромку слева направо
G01 X22 Y22              ; обработать правую кромку снизу вверх
G01 X-22 Y22             ; обработать верхнюю кромку справа налево
G01 X-22 Y-22            ; обработать левую кромку сверху вниз (замкнуть контур)
G01 Z-4 F50              ; погрузиться на второй черновой уровень
G01 X22 Y-22 F200        ; повторить квадрат на уровне Z-4
G01 X22 Y22
G01 X-22 Y22
G01 X-22 Y-22
G01 Z-5 F50              ; погружение на конечную глубину
G01 X22 Y-22 F200        ; повторить квадрат на уровне Z-5
G01 X22 Y22
G01 X-22 Y22
G01 X-22 Y-22
G01 X22 Y-22 F150        ; финальный чистовой проход (медленнее для лучшего качества поверхности)
G01 X22 Y22
G01 X-22 Y22
G01 X-22 Y-22
G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"drilling-demo",name:"Демо сверления (G81)",description:"Просверливает пять отверстий крестообразно расположенными друг относительно друга с помощью стандартного цикла сверления G81. Первое отверстие устанавливает параметры цикла (глубину Z, плоскость возврата R, подачу), последующие отверстия используют только координаты X/Y. Команда G80 отменяет цикл.",difficulty:"Beginner",machine:"Mill",workpiece:{width:80,depth:80,height:10},code:`
;
; ============================================================
; ДЕМОНСТРАЦИЯ ЦИКЛА СВЕРЛЕНИЯ (G81)
; ============================================================
; Сверлит 5 отверстий глубиной 6мм крестообразно.
; Инструмент: сверло \xd83 (T3) малого диаметра.
; Позиции отверстий: (15,15), (-15,15), (-15,-15), (15,-15), (0,0).
; G81 = стандартный цикл сверления: ускоренно к R, подача к Z, возврат обратно к R.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T3 M06                   ; загрузить инструмент 3 (сверло \xd83)
M03 S3000                ; шпиндель ВКЛ, 3000 об/мин (высокая частота вращения для мелкого сверла)
G00 Z10                  ; ускоренно в безопасную позицию Z (очень высоко для сверления)
G00 X15 Y15              ; ускоренно в начальную точку отверстия
G81 X15 Y15 Z-6 R2 F60   ; начало стандартного цикла: сверлить до Z-6, подъем до Z=2, подача 60
X-15                     ; сверлить отверстие в точке (-15, 15) — G81 модальный
Y-15                     ; сверлить отверстие в точке (-15, -15)
X15                      ; сверлить отверстие в точке (15, -15)
X0 Y0                    ; сверлить центральное отверстие в точке (0, 0)
G80                      ; отмена стандартного цикла
G00 Z10                  ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"heart-contour",name:"Контур сердца",description:"Вырезает контур в форме сердца двумя против часовой стрелки дугами G03 сверху и двумя линейными отрезками G01 внизу. Выполняется за два хода по оси Z для прорезки материала толщиной 4 мм. Классический пример упражнений с дугами.",difficulty:"Intermediate",machine:"Mill",workpiece:{width:80,depth:80,height:10},code:`
;
; ============================================================
; ФОРМА КОНТУРА СЕРДЦА
; ============================================================
; обработка контура сердца глубиной 4мм, центрировано относительно начала координат.
; Инструмент: концевая фреза \xd86 (T1).
; Геометрия (все размеры в мм):
; - Верхняя выемка (промежуток между выступами): точка (0, 10)
; - Центр левого выступа: точка (-15, 10), радиус 15 → крайняя левая (-30, 10), верхняя (-15, 25)
; - Центр правого выступа: точка (15, 10), радиус 15 → крайняя правая (30, 10), верхняя (15, 25)
; - Нижняя точка: (0, -25)
; Путь обработки против часовой стрелки: выемка → левый выступ → низ → правый бок → правый выступ → выемка
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить инструмент 1 (концевая фреза \xd86)
M03 S1800                ; включить шпиндель, 1800 об/мин
G00 Z5                   ; ускоренно поднять по оси Z
G00 X0 Y10               ; ускоренно к верхней выемке (начало контура)

; — первый проход глубины на Z-2 —
G01 Z-2 F50              ; погружение на первую глубину
G03 X-30 Y10 I-15 J0 F150  ; левый выступ: круговая интерполяция против часовой в (-30,10), центр (-15,10)
G01 X0 Y-25              ; диагонально вниз к нижней точке
G01 X30 Y10              ; диагонально вверх к правой стороне
G03 X0 Y10 I-15 J0       ; правый выступ: круговая интерполяция против часовой обратно к выемке, центр (15,10)

; — второй проход глубины на Z-4 —
G01 Z-4 F50              ; погружение на конечную глубину
G03 X-30 Y10 I-15 J0 F150  ; левый выступ (второй проход)
G01 X0 Y-25              ; вниз к нижней точке
G01 X30 Y10              ; вверх к правой стороне
G03 X0 Y10 I-15 J0       ; правый выступ (второй проход)

G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"spiral-toolpath",name:"Спиральная траектория инструмента",description:"Аппроксимирует архимедову спираль (r = 5 + 2*θ, 2 оборота) с помощью 48 коротких линейных сегментов G01. Распространённая стратегия для обработки круглых полостей с постоянной нагрузкой стружки. Показывает, как дуги можно аппроксимировать множеством мелких линейных перемещений.",difficulty:"Intermediate",machine:"Mill",workpiece:{width:80,depth:80,height:10},code:`
;
; ============================================================
; СПИРАЛЬНЫЙ ИНСТРУМЕНТАЛЬНЫЙ ПУТЬ (Архимедова спираль, 2 оборота)
; ============================================================
; Аппроксимация уравнения r = 5 + 2*theta (theta 0..4*pi) с помощью 48 линейных сегментов G01.
; Спираль растет от радиуса r=5 (центр) наружу до ~30 (край).
; Инструмент: концевая фреза \xd86 (T1).
; Стратегия: однократное погружение в центре, затем движение вдоль спирали на глубине Z-2.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить инструмент 1 (концевая фреза \xd86)
M03 S2400                ; включить шпиндель, 2400 об/мин
G00 Z5                   ; ускоренно поднять по оси Z
G00 X5 Y0                ; ускоренно к началу спирали (радиус r=5 на оси X+)
G01 Z-2 F50              ; погружение на глубину резания
G01 X5 Y0 F200           ; остаться в начальной точке (первая точка спирали)
G01 X5.335 Y1.43         ; сегмент 1
G01 X5.237 Y3.024        ; сегмент 2
G01 X4.646 Y4.646        ; сегмент 3
G01 X3.547 Y6.144        ; сегмент 4
G01 X1.972 Y7.358        ; сегмент 5
G01 X0 Y8.142            ; сегмент 6
G01 X-2.243 Y8.37        ; сегмент 7
G01 X-4.594 Y7.958       ; сегмент 8
G01 X-6.868 Y6.868       ; сегмент 9
G01 X-8.865 Y5.118       ; сегмент 10
G01 X-10.393 Y2.785      ; сегмент 11
G01 X-11.283 Y0          ; сегмент 12 (четверть оборота)
G01 X-11.404 Y-3.056     ; сегмент 13
G01 X-10.678 Y-6.165     ; сегмент 14
G01 X-9.089 Y-9.089      ; сегмент 15
G01 X-6.689 Y-11.585     ; сегмент 16
G01 X-3.598 Y-13.428     ; сегмент 17
G01 X0 Y-14.425          ; сегмент 18
G01 X3.869 Y-14.439      ; сегмент 19
G01 X7.736 Y-13.399      ; сегмент 20
G01 X11.311 Y-11.311     ; сегмент 21
G01 X14.306 Y-8.26       ; сегмент 22
G01 X16.462 Y-4.411      ; сегмент 23
G01 X17.566 Y0           ; сегмент 24 (пол-оборота, r≈17.5)
G01 X17.474 Y4.682       ; сегмент 25
G01 X16.12 Y9.307        ; сегмент 26
G01 X13.532 Y13.532      ; сегмент 27
G01 X9.83 Y17.027        ; сегмент 28
G01 X5.224 Y19.497       ; сегмент 29
G01 X0 Y20.708           ; сегмент 30
G01 X-5.495 Y20.508      ; сегмент 31
G01 X-10.878 Y18.841     ; сегмент 32
G01 X-15.753 Y15.753     ; сегмент 33
G01 X-19.747 Y11.401     ; сегмент 34
G01 X-22.531 Y6.037      ; сегмент 35
G01 X-23.85 Y0           ; сегмент 36 (три четверти оборота)
G01 X-23.543 Y-6.308     ; сегмент 37
G01 X-21.561 Y-12.448    ; сегмент 38
G01 X-17.975 Y-17.975    ; сегмент 39
G01 X-12.972 Y-22.468    ; сегмент 40
G01 X-6.85 Y-25.566      ; сегмент 41
G01 X0 Y-26.991          ; сегмент 42
G01 X7.121 Y-26.577      ; сегмент 43
G01 X14.019 Y-24.282     ; сегмент 44
G01 X20.196 Y-20.196     ; сегмент 45
G01 X25.189 Y-14.543     ; сегмент 46
G01 X28.6 Y-7.663        ; сегмент 47
G01 X30.133 Y0           ; сегмент 48 (спираль завершена, r≈30)
G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"hi-engraving",name:"Гравировка 'HI'",description:"Гравирует буквы 'HI' методом подъема-спуска инструмента по оси Z. Между штрихами инструмент поднимается на безопасный уровень Z (G00 Z5), быстро перемещается к началу следующего штриха, затем опускается обратно на глубину резания. Моделирует работу гравировальных устройств и плоттеров.",difficulty:"Intermediate",machine:"Mill",workpiece:{width:80,depth:60,height:10},code:`
;
; ============================================================
; ГРАВИРОВКА "HI"
; ============================================================
; Гравировка букв H и I глубиной 1мм на заготовке.
; Инструмент: концевая фреза \xd86 (T1) — используется как гравёр.
; Геометрия:
; H: левая вертикальная линия X=-20, Y -15..15
; правая вертикальная линия X=-5, Y -15..15
; горизонтальная перекладина Y=0, X -20..-5
; I: вертикальная линия X=15, Y -15..15
; верхняя засечка Y=15, X 5..25
; нижняя засечка Y=-15, X 5..25
; Подъём инструмента = G00 Z5, опускание = G01 Z-1.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить инструмент 1 (концевая фреза \xd86)
M03 S3000                ; включить шпиндель, 3000 об/мин (высокая скорость для гравировки)
G00 Z5                   ; ускоренно поднять по оси Z

; — H: левая вертикальная черта —
G00 X-20 Y-15            ; ускоренно к низу левой вертикали
G01 Z-1 F40              ; опустить инструмент (погружение на глубину гравировки)
G01 X-20 Y15 F150        ; резать вверх до верха левой вертикали
G00 Z5                   ; поднять инструмент (возврат)

; — H: правая вертикальная черта —
G00 X-5 Y-15             ; ускоренно к низу правой вертикали
G01 Z-1 F40              ; опустить инструмент
G01 X-5 Y15 F150         ; резать вверх до верха правой вертикали
G00 Z5                   ; поднять инструмент

; — H: горизонтальная перекладина —
G00 X-20 Y0              ; ускоренно к левому краю поперечины
G01 Z-1 F40              ; опустить инструмент
G01 X-5 Y0 F150          ; резать вправо до правого края
G00 Z5                   ; поднять инструмент

; — I: нижняя засечка —
G00 X5 Y-15              ; ускоренно к левому концу нижней засечки
G01 Z-1 F40              ; опустить инструмент
G01 X25 Y-15 F150        ; резать вправо до правого края
G00 Z5                   ; поднять инструмент

; — I: вертикальная стойка —
G00 X15 Y-15             ; ускоренно к низу стойки буквы I
G01 Z-1 F40              ; опустить инструмент
G01 X15 Y15 F150         ; резать вверх до верха стойки
G00 Z5                   ; поднять инструмент

; — I: верхняя засечка —
G00 X5 Y15               ; ускоренно к левому концу верхней засечки
G01 Z-1 F40              ; опустить инструмент
G01 X25 Y15 F150         ; резать вправо до правого края
G00 Z5                   ; поднять инструмент (окончательно вернуть)

M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"grid-pockets",name:"Решетка карманов",description:"Обрабатывает решетку из четырёх одинаковых круглых карманов (2×2). Демонстрирует структуру повторяющихся элементов: подъем, ускоренное перемещение к следующему элементу, погружение, обработка, повтор. Подводит к понятию подпрограмм.",difficulty:"Intermediate",machine:"Mill",workpiece:{width:100,depth:100,height:10},code:`
;
; ============================================================
; РЕШЁТКА КАРМАНОВ (2 х 2)
; ============================================================
; Вырезаются четыре круглых кармана диаметром 20мм, глубиной 3мм, сеткой.
; Инструмент: концевая фреза \xd86 (T1).
; Центры карманов: (-25,-25), (25,-25), (-25,25), (25,25).
; Каждый карман одним полным круговым проходом G02 на глубине Z-3.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить инструмент 1 (концевая фреза \xd86)
M03 S1800                ; включить шпиндель, 1800 об/мин

; --- Карман 1 в точке (-25, -25) ---
G00 Z5                   ; подъём в безопасное положение по оси Z
G00 X-15 Y-25            ; ускоренно к началу кармана 1 (правый край круга, r=10)
G01 Z-3 F40              ; погружение на глубину, медленная подача
G02 X-15 Y-25 I-10 J0 F180  ; полный круг по часовой стрелке (центр смещён в точку (-25,-25))

; --- Карман 2 в точке (25, -25) ---
G00 Z5                   ; подъём в безопасное положение по оси Z
G00 X35 Y-25             ; ускоренно к началу кармана 2 (правый край окружности)
G01 Z-3 F40              ; погружение на глубину
G02 X35 Y-25 I-10 J0 F180  ; полный круг по часовой стрелке (центр в точке (25,-25))

; --- Карман 3 в точке (-25, 25) ---
G00 Z5                   ; подъём в безопасное положение по оси Z
G00 X-15 Y25             ; ускоренно к началу кармана 3
G01 Z-3 F40              ; погружение на глубину
G02 X-15 Y25 I-10 J0 F180  ; полный круг по часовой стрелке (центр в точке (-25,25))

; --- Карман 4 в точке (25, 25) ---
G00 Z5                   ; подъём в безопасное положение по оси Z
G00 X35 Y25              ; ускоренно к началу кармана 4
G01 Z-3 F40              ; погружение на глубину
G02 X35 Y25 I-10 J0 F180  ; полный круг по часовой стрелке (центр в точке (25,25))

G00 Z5                   ; окончательно отвод в безопасную позицию Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"gear-pocket",name:"Карман в форме шестеренки",description:"Формирует контур восьмизубчатой шестеренки чередующимися дугами G03 (зубцы на радиусе R28, впадины на радиусе R22), соединёнными короткими радиальными переходами G01. За два прохода по глубине формирует профиль шестеренки глубиной 6 мм. Упражнение на планирование в полярных координатах и расчёты центров дуг.",difficulty:"Advanced",machine:"Mill",workpiece:{width:80,depth:80,height:10},code:`
;
; ============================================================
; КАРМАН ГРЕБЕНЧАТОЙ ФОРМЫ (8 зубьев)
; ============================================================
; Фрезеруются контуры шестерни с 8 зубьями глубиной 6мм, центр в нуле.
; Инструмент: концевая фреза \xd86 (T1).
; Геометрия:
; - Наружный (верхний) радиус: R = 28
; - Внутренний (нижний) радиус: R = 22
; - 8 зубьев, угол зуба 45\xb0: дуга вершины 18\xb0, переход 4.5\xb0,
; дуга впадины 18\xb0, переход 4.5\xb0. 
; - Все дуги выполняются G03 (против часовой стрелки) относительно центра шестерни (ноль).
; - Переходы выполнены G01 (линейно) радиально-подобными движениями.
; Стратегия: два прохода на глубину (-3, -6) для чистой формы шестерни глубиной 6мм.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить инструмент 1 (концевая фреза \xd86)
M03 S2000                ; включить шпиндель, 2000 об/мин
G00 Z5                   ; ускоренно поднять по оси Z
G00 X28 Y0               ; ускоренно к вершине зуба 1 (справа, угол 0)

; --- первый проход глубины на Z-3 ---
G01 Z-3 F50              ; погружение на первую глубину
G03 X26.63 Y8.652 I-28 J0            ; дуга вершины зуба 1 (R28, 0..18\xb0)
G01 X20.325 Y8.419                   ; переход вершина → основание
G03 X16.729 Y14.288 I-20.325 J-8.419 ; дуга дна впадины (R22)
G01 X19.799 Y19.799                  ; переход основание → следующий зуб
G03 X12.712 Y24.948 I-19.799 J-19.799 ; дуга вершины зуба 2
G01 X8.419 Y20.325                   ; переход вершина → основание
G03 X1.726 Y21.932 I-8.419 J-20.325  ; дуга дна впадины
G01 X0 Y28                           ; переход основание → следующий зуб
G03 X-8.652 Y26.63 I0 J-28           ; дуга вершины зуба 3
G01 X-8.419 Y20.325                  ; переход вершина → основание
G03 X-14.288 Y16.729 I8.419 J-20.325 ; дуга дна впадины
G01 X-19.799 Y19.799                 ; переход основание → следующий зуб
G03 X-24.948 Y12.712 I19.799 J-19.799 ; дуга вершины зуба 4
G01 X-20.325 Y8.419                  ; переход вершина → основание
G03 X-21.932 Y1.726 I20.325 J-8.419  ; дуга дна впадины
G01 X-28 Y0                          ; переход основание → следующий зуб
G03 X-26.63 Y-8.652 I28 J0           ; дуга вершины зуба 5
G01 X-20.325 Y-8.419                 ; переход вершина → основание
G03 X-16.729 Y-14.288 I20.325 J8.419 ; дуга дна впадины
G01 X-19.799 Y-19.799                ; переход основание → следующий зуб
G03 X-12.712 Y-24.948 I19.799 J19.799 ; дуга вершины зуба 6
G01 X-8.419 Y-20.325                 ; переход вершина → основание
G03 X-1.726 Y-21.932 I8.419 J20.325  ; дуга дна впадины
G01 X0 Y-28                          ; переход основание → следующий зуб
G03 X8.652 Y-26.63 I0 J28            ; дуга вершины зуба 7
G01 X8.419 Y-20.325                  ; переход вершина → основание
G03 X14.288 Y-16.729 I-8.419 J20.325 ; дуга дна впадины
G01 X19.799 Y-19.799                 ; переход основание → следующий зуб
G03 X24.948 Y-12.712 I-19.799 J19.799 ; дуга вершины зуба 8
G01 X20.325 Y-8.419                  ; переход вершина → основание
G03 X21.932 Y-1.726 I-20.325 J8.419  ; дуга дна впадины
G01 X28 Y0                           ; переход корень -> возврат в начало

; --- второй проход на глубину Z-6 (контур повторяется полностью) ---
G01 Z-6 F50              ; погружение на конечную глубину
G03 X26.63 Y8.652 I-28 J0            ; дуга вершины зуба 1
G01 X20.325 Y8.419                   ; переход вершина → основание
G03 X16.729 Y14.288 I-20.325 J-8.419 ; дуга дна впадины
G01 X19.799 Y19.799                  ; переход основание → следующий зуб
G03 X12.712 Y24.948 I-19.799 J-19.799 ; дуга вершины зуба 2
G01 X8.419 Y20.325                   ; переход вершина → основание
G03 X1.726 Y21.932 I-8.419 J-20.325  ; дуга дна впадины
G01 X0 Y28                           ; переход основание → следующий зуб
G03 X-8.652 Y26.63 I0 J-28           ; дуга вершины зуба 3
G01 X-8.419 Y20.325                  ; переход вершина → основание
G03 X-14.288 Y16.729 I8.419 J-20.325 ; дуга дна впадины
G01 X-19.799 Y19.799                 ; переход основание → следующий зуб
G03 X-24.948 Y12.712 I19.799 J-19.799 ; дуга вершины зуба 4
G01 X-20.325 Y8.419                  ; переход вершина → основание
G03 X-21.932 Y1.726 I20.325 J-8.419  ; дуга дна впадины
G01 X-28 Y0                          ; переход основание → следующий зуб
G03 X-26.63 Y-8.652 I28 J0           ; дуга вершины зуба 5
G01 X-20.325 Y-8.419                 ; переход вершина → основание
G03 X-16.729 Y-14.288 I20.325 J8.419 ; дуга дна впадины
G01 X-19.799 Y-19.799                ; переход основание → следующий зуб
G03 X-12.712 Y-24.948 I19.799 J19.799 ; дуга вершины зуба 6
G01 X-8.419 Y-20.325                 ; переход вершина → основание
G03 X-1.726 Y-21.932 I8.419 J20.325  ; дуга дна впадины
G01 X0 Y-28                          ; переход основание → следующий зуб
G03 X8.652 Y-26.63 I0 J28            ; дуга вершины зуба 7
G01 X8.419 Y-20.325                  ; переход вершина → основание
G03 X14.288 Y-16.729 I-8.419 J20.325 ; дуга дна впадины
G01 X19.799 Y-19.799                 ; переход основание → следующий зуб
G03 X24.948 Y-12.712 I-19.799 J19.799 ; дуга вершины зуба 8
G01 X20.325 Y-8.419                  ; переход вершина → основание
G03 X21.932 Y-1.726 I-20.325 J8.419  ; дуга дна впадины
G01 X28 Y0                           ; переход корень -> возврат в начало

G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"star-pattern",name:"Звезда с закруглёнными углами",description:"Обработка пятиконечной звезды (наружный радиус R30, внутренний R12). Внутренние выемки выполнены плавными дугами G02 радиусом R2, плавно сопрягающимися с соседними гранями. Демонстрирует метод сглаживания острых углов дугами, касательными к предыдущему и последующему движениям. Два прохода по глубине.",difficulty:"Advanced",machine:"Mill",workpiece:{width:80,depth:80,height:10},code:`
;
; ============================================================
; ЗВЕЗДА С ФАСКАМИ ПО ДУГАМ
; ============================================================
; Фрезеруем контур пятиконечной звезды глубиной 4мм, центрованной на нуле.
; Инструмент: концевая фреза \xd86 (T1).
; Геометрия:
; - Внешние лучи на радиусе R=30 (верх, затем каждые 72\xb0 против часовой)
; - Внутренние углы на радиусе R=12 (между лучами)
; - Каждый внутренний угол скруглён дугой R2 G02 малого радиуса.
; - Центр дуги лежит на биссектрисе воздушной стороны, касаясь обоих краёв.
; Стратегия: два прохода глубины (-2, -4) для чистой звезды глубиной 4мм.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить инструмент 1 (концевая фреза \xd86)
M03 S2200                ; шпиндель ВКЛ, 2200 об/мин
G00 Z5                   ; ускоренно поднять по оси Z
G00 X0 Y30               ; ускоренно к верхней точке звезды (наружный вершина 0)

; — первый проход глубины на Z-2 —
G01 Z-2 F50              ; погружение на первую глубину
G01 X-6.596 Y11.023              ; подход к закруглённому внутреннему углу (левый верхний)
G02 X-8.445 Y9.68 I-1.889 J0.657 ; дуга фаски R2 (против часовой путь, по часовой фреза)
G01 X-28.532 Y9.271              ; наружная точка (слева)
G01 X-12.522 Y-2.867             ; подход к закруглённому внутреннему углу (нижний левый)
G02 X-11.816 Y-5.04 I-1.208 J-1.594 ; дуга фаски R2
G01 X-17.634 Y-24.271            ; наружная точка (нижняя левая)
G01 X-1.142 Y-12.795             ; подход к закруглённому внутреннему углу (низ)
G02 X1.142 Y-12.795 I1.142 J-1.642 ; дуга фаски R2
G01 X17.634 Y-24.271             ; наружная точка (правая нижняя)
G01 X11.816 Y-5.04               ; подход к закруглённому внутреннему углу (правый нижний)
G02 X12.522 Y-2.867 I1.914 J0.579 ; дуга фаски R2
G01 X28.532 Y9.271               ; наружная точка (справа)
G01 X8.445 Y9.68                 ; подход к закруглённому внутреннему углу (правый верхний)
G02 X6.596 Y11.023 I0.041 J2     ; дуга фаски R2
G01 X0 Y30                       ; замыкаем контур звезды обратно к вершине сверху

; — второй проход глубины на Z-4 —
G01 Z-4 F50              ; погружение на конечную глубину
G01 X-6.596 Y11.023              ; подход к закруглённому внутреннему углу
G02 X-8.445 Y9.68 I-1.889 J0.657 ; дуга фаски R2
G01 X-28.532 Y9.271              ; наружная точка (слева)
G01 X-12.522 Y-2.867             ; подход к закруглённому внутреннему углу
G02 X-11.816 Y-5.04 I-1.208 J-1.594 ; дуга фаски R2
G01 X-17.634 Y-24.271            ; наружная точка (нижняя левая)
G01 X-1.142 Y-12.795             ; подход к закруглённому внутреннему углу
G02 X1.142 Y-12.795 I1.142 J-1.642 ; дуга фаски R2
G01 X17.634 Y-24.271             ; наружная точка (правая нижняя)
G01 X11.816 Y-5.04               ; подход к закруглённому внутреннему углу
G02 X12.522 Y-2.867 I1.914 J0.579 ; дуга фаски R2
G01 X28.532 Y9.271               ; наружная точка (справа)
G01 X8.445 Y9.68                 ; подход к закруглённому внутреннему углу
G02 X6.596 Y11.023 I0.041 J2     ; дуга фаски R2
G01 X0 Y30                       ; замыкание контура звезды

G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"flower-daisy",name:"Цветок / ромашка",description:"Гравирует цветок с шестью лепестками. Каждый лепесток формируется двумя дугами G02 (верхняя и нижняя дуга), сходящимися на кончике и основании лепестка. Инструмент поднимается на безопасный уровень Z между лепестками. Изучает касательность дуг и вращательное размещение повторяющейся геометрии.",difficulty:"Advanced",machine:"Mill",workpiece:{width:80,depth:80,height:10},code:`
;
; ============================================================
; ЦВЕТОК / РОМЕЙКА (6 лепестков)
; ============================================================
; Гравировка цветка ромашка с шестью лепестками глубиной 2мм, центрованного на нуле.
; Инструмент: сфера \xd86 (T4) — округлый наконечник обеспечивает гладкую гравировку.
; Геометрия лепестка (локально: основание в нуле, верхушка вдоль оси X длиной L=20):
; - Длина лепестка L=20 (основание r=5, верхушка r=25)
; - Ширина лепестка w=8 (максимальная полуширина посередине)
; - Две дуги радиусом R=14.5, центры смещены перпендикулярно на h=10.5
; - Оси лепестков под углами 0\xb0, 60\xb0, 120\xb0, 180\xb0, 240\xb0, 300\xb0
; Каждый лепесток: G00 к основанию, G02 к верхушке (верхняя дуга), G02 назад к основанию (нижняя дуга).
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T4 M06                   ; загрузить инструмент 4 (сферический \xd86)
M03 S3000                ; шпиндель ВКЛ, 3000 об/мин
G00 Z5                   ; ускоренно поднять по оси Z

; --- Лепесток 1 (ось 0\xb0, +X) ---
G00 X5 Y0                ; ускоренно к основанию лепестка 1
G01 Z-2 F40              ; погружение на глубину
G02 X25 Y0 I10 J-10.5 F200  ; верхняя дуга до кончика (центр смещён 10,-10.5)
G02 X5 Y0 I-10 J10.5       ; нижняя дуга обратно к основанию (центр смещён -10,10.5)
G00 Z5                     ; отвод между лепестками

; --- Лепесток 2 (ось под углом 60\xb0) ---
G00 X2.5 Y4.33           ; ускоренно к основанию лепестка 2
G01 Z-2 F40              ; погружение
G02 X12.5 Y21.651 I14.093 J3.41  ; верхняя дуга до кончика
G02 X2.5 Y4.33 I-14.093 J-3.41  ; нижняя дуга обратно к основанию
G00 Z5                   ; отвод

; --- Лепесток 3 (ось под углом 120\xb0) ---
G00 X-2.5 Y4.33          ; ускоренно к основанию лепестка 3
G01 Z-2 F40              ; погружение
G02 X-12.5 Y21.651 I4.093 J13.91  ; верхняя дуга до кончика
G02 X-2.5 Y4.33 I-4.093 J-13.91  ; нижняя дуга обратно к основанию
G00 Z5                   ; отвод

; --- Лепесток 4 (ось под углом 180\xb0, ось -X) ---
G00 X-5 Y0               ; ускоренно к основанию лепестка 4
G01 Z-2 F40              ; погружение
G02 X-25 Y0 I-10 J10.5      ; верхняя дуга до кончика
G02 X-5 Y0 I10 J-10.5       ; нижняя дуга обратно к основанию
G00 Z5                   ; отвод

; --- Лепесток 5 (ось под углом 240\xb0) ---
G00 X-2.5 Y-4.33         ; ускоренно к основанию лепестка 5
G01 Z-2 F40              ; погружение
G02 X-12.5 Y-21.651 I-14.093 J-3.41  ; верхняя дуга до кончика
G02 X-2.5 Y-4.33 I14.093 J3.41       ; нижняя дуга обратно к основанию
G00 Z5                   ; отвод

; --- Лепесток 6 (ось под углом 300\xb0) ---
G00 X2.5 Y-4.33          ; ускоренно к основанию лепестка 6
G01 Z-2 F40              ; погружение
G02 X12.5 Y-21.651 I-4.093 J-13.91  ; верхняя дуга до кончика
G02 X2.5 Y-4.33 I4.093 J13.91       ; нижняя дуга обратно к основанию
G00 Z5                   ; конечный отвод

M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"face-surface",name:"Фасеточная поверхность (зигзаг)",description:"Выравнивает всю верхнюю поверхность заготовки плоской торцевой фрезой диаметром 50 мм зигзагообразным узором. Демонстрирует первую операцию большинства работ на станках с ЧПУ: выравнивание верхней поверхности необработанной заготовки. Три прохода на каждом уровне глубины с перекрытием 30 мм обеспечивают покрытие инструментом примерно на 80%.",difficulty:"Beginner",machine:"Mill",workpiece:{width:100,depth:80,height:10},code:`
;
; ============================================================
; ТОЧЕЧНАЯ ОБРАБОТКА (зигзаг)
; ============================================================
; Снимает припуск по всей верхней поверхности заготовки торцевой фрезой \xd850.
; Инструмент: Торцевая фреза \xd850 (T6).
; Стратегия: 3 параллельных прохода (Y=-30, 0, +30) зигзагом,
; перехват 30мм (~60% диаметра инструмента для хорошего покрытия), 0.5мм глубина за
; проход, 2 уровня глубины (Z-0.5 затем Z-1.0).
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T6 M06                   ; установить торцевую фрезу \xd850
M03 S3000                ; включить шпиндель, 3000 об/мин (торцевым фрезам подходит высокая частота)
G00 Z5                   ; ускоренно поднять по оси Z

; --- первый уровень глубины на Z-0.5 ---
G00 X-40 Y-30            ; ускоренно к началу первого прохода (левый нижний угол)
G01 Z-0.5 F200           ; погружение на глубину снятия припуска
G01 X40 Y-30 F500        ; проход 1: резка вдоль оси +X (нижний ряд)
G01 X40 Y0               ; перехват по оси Y к среднему ряду (продолжаем резку)
G01 X-40 Y0 F500         ; проход 2: резка вдоль оси -X (средний возврат)
G01 X-40 Y30             ; перехват по оси Y к верхнему ряду
G01 X40 Y30 F500         ; проход 3: резка вдоль оси +X (верхний ряд)
G00 Z5                   ; отвод

; --- второй уровень глубины на Z-1.0 (финишная очистка) ---
G00 X-40 Y-30            ; ускоренно назад к старту
G01 Z-1 F200             ; погружение на конечную глубину
G01 X40 Y-30 F500        ; проход 1
G01 X40 Y0               ; перехват
G01 X-40 Y0 F500         ; проход 2
G01 X-40 Y30             ; перехват
G01 X40 Y30 F500         ; проход 3
G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"hex-pocket",name:"Гексагональная полость",description:"Фрезеруют шестигранную (гексагональную) полость с использованием линейных сегментов G01. Правильный шестиугольник с радиусом вершины 20 мм (~34,6 мм сторона). Два рабочих прохода на глубину 4 мм.",difficulty:"Intermediate",machine:"Mill",workpiece:{width:80,depth:80,height:10},code:`
;
; ============================================================
; ГЕКСАГОНАЛЬНАЯ РОЗЕЧКА
; ============================================================
; Фрезеруем 6-гранную полость глубиной 4мм, центрированную в нуле.
; Инструмент: концевая фреза \xd86 (T1).
; Геометрия: правильный шестиугольник, вершина радиусом R=20 (между гранями ≈ 34.6мм).
; Вершины под углами 0\xb0, 60\xb0, 120\xb0, 180\xb0, 240\xb0, 300\xb0.
; Стратегия: два прохода глубины (-2, -4) по контуру шестигранника.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить торцевую фрезу \xd86
M03 S1800                ; включить шпиндель, 1800 об/мин
G00 Z5                   ; ускоренно поднять по оси Z
G00 X20 Y0               ; ускоренно к вершине 1 (угол 0\xb0)

; — первый проход глубины на Z-2 —
G01 Z-2 F50              ; погружение на первую глубину
G01 X10 Y17.32 F200      ; к вершине 2 (угол 60\xb0)
G01 X-10 Y17.32          ; к вершине 3 (угол 120\xb0)
G01 X-20 Y0              ; к вершине 4 (угол 180\xb0)
G01 X-10 Y-17.32         ; к вершине 5 (угол 240\xb0)
G01 X10 Y-17.32          ; к вершине 6 (угол 300\xb0)
G01 X20 Y0               ; замыкание шестиугольника (возврат к вершине 1)

; — второй проход глубины на Z-4 —
G01 Z-4 F50              ; погружение на конечную глубину
G01 X10 Y17.32 F200      ; вершина 2
G01 X-10 Y17.32          ; вершина 3
G01 X-20 Y0              ; вершина 4
G01 X-10 Y-17.32         ; вершина 5
G01 X10 Y-17.32          ; вершина 6
G01 X20 Y0               ; замыкание шестиугольника

G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"rect-cutter-comp",name:"Прямоугольный контур с коррекцией инструмента (G41)",description:"Вырезают внешний прямоугольный профиль размером 60×40 мм с помощью коррекции радиуса инструмента слева (G41). Включает подвод-отвод и два рабочих прохода.",difficulty:"Intermediate",machine:"Mill",workpiece:{width:100,depth:80,height:10},code:`
;
; ============================================================
; КОНТУР ПРЯМОУГОЛЬНИКА С КОРРЕКЦИЕЙ ФРЕЗЫ (G41)
; ============================================================
; Обработка наружного прямоугольного контура 60\xd740мм глубиной 4мм с
; G41 коррекцией радиуса фрезы влево (инструмент смещается на 3мм левее
; запрограммированной траектории). Симулятор отслеживает центральную линию
; (коррекция парсится, но не применяется); на реальном оборудовании
; Коррекция сместит инструмент левее траектории.
; Инструмент: концевая фреза \xd86 (T1).
; Стратегия: подход для включения коррекции, прямоугольник по ЧС, выход для
; отключения коррекции. Два рабочих прохода.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить торцевую фрезу \xd86
M03 S1800                ; включить шпиндель, 1800 об/мин
G00 Z5                   ; ускоренно поднять по оси Z
G00 X-40 Y-20            ; Ускоренно к точке подхода (вне заготовки)

; — первый проход глубины на Z-2 —
G01 Z-2 F50              ; погружение на первую глубину
G41 D1 X-30 Y-20 F150    ; включить коррекцию слева, заход в угол 1
G01 X-30 Y20             ; левая сторона (вверх, +Y)
G01 X30 Y20              ; верхняя сторона (вправо, +X)
G01 X30 Y-20             ; правая сторона (вниз, -Y)
G01 X-30 Y-20            ; нижняя сторона (влево, -X, замыкает контур)
G40 X-40 Y-20            ; отключить коррекцию, выход

; — второй проход глубины на Z-4 —
G01 Z-4 F50              ; погружение на конечную глубину
G41 D1 X-30 Y-20 F150    ; снова включить коррекцию
G01 X-30 Y20             ; левая сторона
G01 X30 Y20              ; верхняя кромка
G01 X30 Y-20             ; правая кромка
G01 X-30 Y-20            ; нижняя кромка
G40 X-40 Y-20            ; отключить коррекцию, выход

G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"circle-bore-finish",name:"Циркулярное растачивание с черновой и чистовой обработкой",description:"Растачивают круглое отверстие диаметром 60 мм глубиной 5 мм двумя инструментами: T2 (фреза Ø10) грубо обрабатывает за три шага Z, оставляя припуск 1 мм на стенке, затем T1 (фреза Ø6) выполняет финишный проход полной глубины для гладкой поверхности стенки.",difficulty:"Intermediate",machine:"Mill",workpiece:{width:100,depth:100,height:10},code:`
;
; ============================================================
; РАСТАЧИВАНИЕ КРУГА СО ШТУЧНОЙ И ЧИСТОВОЙ ОБРАБОТКАМИ
; ============================================================
; Фрезеруют круглое отверстие диаметром 60мм глубиной 5мм двумя инструментами:
; - Фреза T2 (концевая фреза \xd810) черновые проходы в 3 ступени Z, запас стенки 1мм
; (ось фрезы на радиусе r=24).
; - Фреза T1 (концевая фреза \xd86) чистовой проход на полную глубину
; (ось фрезы на радиусе r=27, стенка получается на радиусе r=30).
; Показана смена инструментов и стратегия черновой/чистой обработки.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY

; --- черновая обработка инструментом T2 (фреза \xd810) ---
T2 M06                   ; установить черновую концевую фрезу \xd810
M03 S1500                ; включить шпиндель, 1500 об/мин (медленнее для крупного инструмента)
G00 Z5                   ; ускоренно поднять по оси Z
G00 X24 Y0               ; ускоренно к началу круга (радиус r=24)
G01 Z-2 F50              ; черновой проход на глубине Z-2
G02 X24 Y0 I-24 J0 F200  ; полный круг по часовой стрелке
G01 Z-4 F50              ; черновой проход на глубине Z-4
G02 X24 Y0 I-24 J0 F200  ; полный круг по часовой стрелке
G01 Z-5 F50              ; заключительный черновой проход на глубине Z-5
G02 X24 Y0 I-24 J0 F200  ; полный круг по часовой стрелке
G00 Z5                   ; возврат вверх для смены инструмента
M05                      ; выключить шпиндель

; --- чистовая обработка инструментом T1 (фреза \xd86) ---
T1 M06                   ; установить чистовую концевую фрезу \xd86
M03 S2200                ; включить шпиндель, 2200 об/мин (быстрее для чистоты поверхности)
G00 Z5                   ; ускоренно поднять по оси Z
G00 X27 Y0               ; ускоренно к начальной точке чистого прохода (радиус r=27)
G01 Z-5 F50              ; погружение на конечную глубину (один чистовой проход)
G02 X27 Y0 I-27 J0 F150  ; полный круг по часовой стрелке, замедленная подача для качества поверхности
G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"peck-drill-array",name:"Матрица сверления с дроблением стружки (G83)",description:"Выполняет массив из девяти отверстий (3×3) диаметром 3 мм и глубиной 6 мм с использованием стандартного цикла сверления с дроблением стружки G83.",difficulty:"Intermediate",machine:"Mill",workpiece:{width:100,depth:80,height:10},code:`
;
; ============================================================
; СРЕЗАНИЕ СТРУЖКИ ПРИ СВЕРЛЕНИИ (G83)
; ============================================================
; Сверлит массив отверстий 3\xd73 сверлом \xd83, глубина отверстия 6мм, цикл G83.
; Инструмент: сверло \xd83 (T3).
; G83 = стандартный цикл сверления с дроблением стружки: ускоренно до R, подача вниз на Q (глубину врезания),
; ускоренно назад до R (или небольшой отвод для ломки стружки), повторять пока не достигнута глубина Z.
; Имитация упрощает цикл до одиночного погружения.
; Массив отверстий: X = -25, 0, +25; Y = -20, 0, +20 (всего 9 отверстий).
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T3 M06                   ; установить сверло \xd83
M03 S3000                ; шпиндель ВКЛ, 3000 об/мин (высокая частота вращения для мелкого сверла)
G00 Z10                  ; ускоренно в безопасную позицию Z (очень высоко для сверления)
G00 X-25 Y-20            ; ускоренно к первому отверстию (нижний левый угол)
G83 X-25 Y-20 Z-6 R2 Q2 F60  ; начало цикла с дроблением стружки: Z-6, R=2, врезание Q=2, подача 60
X0                      ; отверстие (0, -20) — G83 модальный
X25                      ; отверстие (25, -20)
Y0                      ; отверстие (25, 0)
X0                      ; отверстие (0, 0) — центр
X-25                     ; отверстие (-25, 0)
Y20                      ; отверстие (-25, 20)
X0                      ; отверстие (0, 20)
X25                      ; отверстие (25, 20)
G80                      ; отмена стандартного цикла
G00 Z10                  ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"slot-cutting",name:"Резка прямого паза",description:"Вырезает прямой паз шириной 6 мм (равной диаметру инструмента), глубиной 5 мм вдоль оси X через центр заготовки. Пять рабочих проходов чередуют направление подачи (подъём-спуск) для чистого дна и стенок паза.",difficulty:"Beginner",machine:"Mill",workpiece:{width:80,depth:60,height:10},code:`
;
; ============================================================
; РЕЗКА КАНАВОК (прямой паз, многоступенчато)
; ============================================================
; Фреза прорезает паз шириной 6мм (один диаметр инструмента), глубиной 5мм
; центрированный в нуле, вдоль оси X.
; Инструмент: концевая фреза \xd86 (T1) — ширина паза равна диаметру инструмента.
; Схема обработки: 5 проходов на глубину (Z-1 до Z-5), чередование направлений
; (попутно-затем встречно) для чистой поверхности дна паза.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить торцевую фрезу \xd86
M03 S2000                ; включить шпиндель, 2000 об/мин
G00 Z5                   ; ускоренно поднять по оси Z
G00 X-25 Y0              ; Ускоренно к левому краю паза (по центральной линии)
G01 Z-1 F50              ; Погружение на глубину 1
G01 X25 Y0 F200          ; Проход паза вправо
G01 Z-2 F50              ; Погружение на глубину 2 (справа)
G01 X-25 Y0 F200         ; Возврат обратно влево
G01 Z-3 F50              ; Погружение на глубину 3
G01 X25 Y0 F200          ; Движением направо
G01 Z-4 F50              ; Погружение на глубину 4
G01 X-25 Y0 F200         ; Возврат обратно влево
G01 Z-5 F50              ; погружение на конечную глубину
G01 X25 Y0 F200          ; Конечный проход справа
G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"circular-island",name:"Круглая полость с центральным островком",description:"Обрабатывают кольцевую полость: наружный диаметр 70 мм, центральный столбик-островок диаметром 20 мм остаётся целым. Используются концентрические окружности с перекрытием 5 мм для очистки основания полости. Два рабочих прохода.",difficulty:"Advanced",machine:"Mill",workpiece:{width:100,depth:100,height:10},code:`
;
; ============================================================
; КРУГОВАЯ КАРМАННАЯ ОБРАБОТКА С ЦЕНТРАЛЬНЫМ СТОЛБИКОМ
; ============================================================
; Миллинг кольцевой полости: внешний карман диаметром 70мм (R=35), с центральным
; островком-столбиком диаметром 20мм (R=10).
; Инструмент: концевая фреза \xd86 (T1, R=3).
; Схема обработки: концентрическими круговыми движениями внутрь
; (шаг 5мм) очищают дно кольца между R=13 (стенка острова+радиус инструмента)
; и R=32 (наружная стенка минус радиус инструмента).
; 2 прохода по глубине (-2,-4).
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить торцевую фрезу \xd86
M03 S1800                ; включить шпиндель, 1800 об/мин
G00 Z5                   ; ускоренно поднять по оси Z

; — первый проход глубины на Z-2 —
G00 X32 Y0               ; Ускоренно к начальной точке внешнего кольца (R=32)
G01 Z-2 F50              ; погружение на первую глубину
G02 X32 Y0 I-32 J0 F200  ; Внешнее кольцо по часовой стрелке (R=32)
G01 X27 Y0               ; Радиальное смещение внутрь к R=27
G03 X27 Y0 I-27 J0       ; Кольцо R=27 против часовой стрелки (чередуем направление)
G01 X22 Y0               ; Радиально к R=22
G02 X22 Y0 I-22 J0       ; Круг R=22 по часовой
G01 X17 Y0               ; Радиально к R=17
G03 X17 Y0 I-17 J0       ; Круг R=17 против часовой
G01 X13 Y0               ; Радиально к R=13 (стенка острова)
G02 X13 Y0 I-13 J0       ; Внутреннее кольцо по часовой (R=13)

; — второй проход глубины на Z-4 —
G00 Z5                   ; отвод
G00 X32 Y0               ; Перепозиционирование к внешнему кольцу
G01 Z-4 F50              ; погружение на конечную глубину
G02 X32 Y0 I-32 J0 F200  ; Внешнее кольцо по часовой
G01 X27 Y0               ; Радиально внутрь
G03 X27 Y0 I-27 J0       ; Круг R=27 против часовой
G01 X22 Y0               ; Радиально внутрь
G02 X22 Y0 I-22 J0       ; Круг R=22 по часовой
G01 X17 Y0               ; Радиально внутрь
G03 X17 Y0 I-17 J0       ; Круг R=17 против часовой
G01 X13 Y0               ; Радиально к внутренней стене острова
G02 X13 Y0 I-13 J0       ; Внутреннее кольцо по часовой

G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"engrave-cnc",name:"Гравировка надписи 'CNC'",description:"Гравируют буквы 'CNC' глубиной 1 мм с подъёмом и опусканием инструмента по оси Z. Каждая буква выполнена комбинацией дуг и линейных перемещений.",difficulty:"Intermediate",machine:"Mill",workpiece:{width:100,depth:60,height:10},code:`
;
; ============================================================
; ГРАВИРОВКА 'CNC'
; ============================================================
; Гравировка букв C-N-C, глубина 1мм, методом подъема-спуска инструмента
; Подъем по Z между проходами.
; Инструмент: концевая фреза \xd86 (T1, используется как гравёр).
; Геометрия (буква 20 мм в высоту, 17,32 мм в ширину):
; - C1 центр X=-25: дуга G03 240\xb0 (R10), раскрыта вправо
; - N  центр X=0: 3 хода G01 (левый вертикальный, диагональ,
; правый вертикальный)
; - C2 центр X=+25: то же, что C1
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить торцевую фрезу \xd86
M03 S3000                ; включить шпиндель, 3000 об/мин (высокая скорость для гравировки)
G00 Z5                   ; ускоренно поднять по оси Z

; --- C1 (первая C, центр -25, 0) ---
G00 X-20 Y8.66           ; ускоренно в точку C1 сверху справа (начало дуги)
G01 Z-1 F40              ; опустить инструмент (погружение на глубину гравировки)
G03 X-20 Y-8.66 I-5 J-8.66 F200  ; Круговая интерполяция против часовой стрелки 240\xb0
G00 Z5                   ; поднять инструмент (возврат)

; --- N (центрирована в точке 0, 0) ---
G00 X-5 Y-8.66           ; ускоренно в точку N снизу слева
G01 Z-1 F40              ; опустить инструмент
G01 X-5 Y8.66 F200       ; вертикально слева вверх
G01 X5 Y-8.66            ; диагонально вниз вправо
G01 X5 Y8.66             ; вертикально справа вверх
G00 Z5                   ; поднять инструмент

; --- C2 (вторая окружность, центрирована в точке +25, 0) ---
G00 X30 Y8.66            ; ускоренно в точку C2 сверху справа
G01 Z-1 F40              ; опустить инструмент
G03 X30 Y-8.66 I-5 J-8.66 F200  ; Круговая интерполяция против часовой стрелки 240\xb0
G00 Z5                   ; поднять инструмент (окончательно вернуть)

M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"dovetail-slot",name:"Паз типа ласточкин хвост (ступенчатым способом)",description:"Изготавливают паз с наклонными боковыми стенками («ласточкин хвост») ступенчато пятью прямоугольными проходами. Каждый последующий проход глубже на 1 мм и шире на 2 мм, формируя угол наклона стенок 45 градусов.",difficulty:"Advanced",machine:"Mill",workpiece:{width:100,depth:80,height:10},code:`
;
; ============================================================
; ПАЗ ШИФРОНКИ (ступенчатое приближение)
; ============================================================
; Фрезеруются боковые наклонные стенки паза (ласточкин хвост), аппроксимируя
; 5 ступенчатых прямоугольных проходов. Каждый глубже на 1мм и шире на 2мм
; чем предыдущий, формируя угол стенки 45\xb0.
; Инструмент: концевая фреза \xd86 (T1).
; Конечный паз: длина 40мм (X), верхняя ширина 22мм, нижняя ширина 30мм, глубина 5мм.
; Стратегия: на каждом уровне Z прорезать прямоугольник нужной ширины.
; Террасированные стенки приближенно имитируют непрерывный ласточкин хвост.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить торцевую фрезу \xd86
M03 S1800                ; включить шпиндель, 1800 об/мин
G00 Z5                   ; ускоренно поднять по оси Z

; --- проход Z-1 (ширина паза 22мм, вершина профиля) ---
G00 X-20 Y-11            ; Ускоренное движение в нижний левый угол прохода 1
G01 Z-1 F50              ; Погружение на глубину 1
G01 X20 Y-11 F200        ; Донный край (+X)
G01 X20 Y11              ; Правый край (+Y)
G01 X-20 Y11             ; Верхний край (-X)
G01 X-20 Y-11            ; Левый край (-Y, замыкание контура)
G00 Z5                   ; отвод

; --- проход Z-2 (ширина паза 24мм) ---
G00 X-20 Y-12
G01 Z-2 F50
G01 X20 Y-12 F200
G01 X20 Y12
G01 X-20 Y12
G01 X-20 Y-12
G00 Z5

; --- проход Z-3 (ширина паза 26мм) ---
G00 X-20 Y-13
G01 Z-3 F50
G01 X20 Y-13 F200
G01 X20 Y13
G01 X-20 Y13
G01 X-20 Y-13
G00 Z5

; --- проход Z-4 (ширина паза 28мм) ---
G00 X-20 Y-14
G01 Z-4 F50
G01 X20 Y-14 F200
G01 X20 Y14
G01 X-20 Y14
G01 X-20 Y-14
G00 Z5

; --- проход Z-5 (ширина паза 30мм, дно ласточкин хвост) ---
G00 X-20 Y-15
G01 Z-5 F50
G01 X20 Y-15 F200
G01 X20 Y15
G01 X-20 Y15
G01 X-20 Y-15
G00 Z5                   ; подъём в безопасное положение по оси Z

M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"bolt-circle",name:"Болтовое кольцо (центровка и сверление)",description:"Сверлят восемь отверстий по кругу диаметром 60 мм (радиус 30 мм) двумя инструментами: центровочное сверло T7 (Ø8) формирует конусообразное начало отверстия, затем сверло T3 (Ø3) высверливает сквозное отверстие. Углы расположения отверстий: 0°, 45°, 90°, 135°, 180°, 225°, 270°, 315°.",difficulty:"Advanced",machine:"Mill",workpiece:{width:100,depth:100,height:10},code:`
;
; ============================================================
; КРУГОВОЙ УЗОР БОЛТОВ (центрование\xa0+ сверление)
; ============================================================
; Сверлит 8 отверстий по окружности болтов диаметром 60мм (радиус 30)
; двумя инструментами:
; - T7 (центр. сверло \xd88) центрует каждое отверстие (Z-2) для
; создания конического начала сверлению.
; - T3 (сверло \xd83) сверлит насквозь (Z-8).
; Углы отверстий: 0, 45, 90, 135, 180, 225, 270, 315 град.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY

; --- этап 1: центровочное сверление инструментом T7 ---
T7 M06                   ; установить центр. сверло \xd88
M03 S2000                ; включить шпиндель, 2000 об/мин
G00 Z10                  ; ускоренно поднять по оси Z
G00 X30 Y0               ; ускоренно в отверстие 1 (угол 0\xb0)
G81 X30 Y0 Z-2 R2 F80    ; центровочное сверло отв. 1 (глубиной 2мм)
X21.21 Y21.21            ; отверстие 2 (45\xb0)
X0 Y30                   ; отверстие 3 (90\xb0)
X-21.21 Y21.21           ; отверстие 4 (135\xb0)
X-30 Y0                  ; отверстие 5 (180\xb0)
X-21.21 Y-21.21          ; отверстие 6 (225\xb0)
X0 Y-30                  ; отверстие 7 (270\xb0)
X21.21 Y-21.21           ; отверстие 8 (315\xb0)
G80                      ; отмена стандартного цикла
G00 Z10                  ; отвод
M05                      ; выключить шпиндель

; --- ШАГ 2: сквозное сверление инструментом T3 ---
T3 M06                   ; установить сверло \xd83
M03 S3000                ; шпиндель ВКЛ, 3000 об/мин
G00 Z10                  ; ускоренно поднять по оси Z
G00 X30 Y0               ; ускоренно в отверстие 1
G81 X30 Y0 Z-8 R2 F60    ; сверлить отверстие 1 насквозь (глубиной 8мм)
X21.21 Y21.21            ; Отверстие 2
X0 Y30                   ; Отверстие 3
X-21.21 Y21.21           ; Отверстие 4
X-30 Y0                  ; Отверстие 5
X-21.21 Y-21.21          ; Отверстие 6
X0 Y-30                  ; Отверстие 7
X21.21 Y-21.21           ; Отверстие 8
G80                      ; отмена стандартного цикла
G00 Z10                  ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"cam-lobe",name:"Профиль кулачка",description:"Фрезеруют профиль кулачкового механизма: базовая окружность радиусом 15 мм с тангенциально сопряжённым выступом высотой 30 мм. Профиль формируется часовой стрелкой по базовой дуге 240°, двум прямым фланкам, плавно переходящим в вершину выступа. Два рабочих прохода.",difficulty:"Advanced",machine:"Mill",workpiece:{width:100,depth:100,height:10},code:`
;
; ============================================================
; ПРОФИЛЬ КАМНЯ (касательные дуги + боковые стороны)
; ============================================================
; Обработка профиля камня: базовая окружность (R=15) с касательной выпуклостью
; до точки (0, 30). Профиль выполняется по часовой стрелке:
; - Базовая дуга: 240\xb0 базовой окружности (через нижнюю точку)
; - Левая боковая сторона: прямая линия, касательная к базе, вверх до вершины выступа
; - Правая сторона: прямая по касательной к основанию, назад к началу
; Стороны математически касательны к базовой окружности в точках
; перехода (12,99; 7,5) и (-12,99; 7,5) — получается плавный
; профиль без изломов.
; Инструмент: концевая фреза \xd86 (T1).
; Стратегия: два прохода по глубине (-3, -6).
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить торцевую фрезу \xd86
M03 S1800                ; включить шпиндель, 1800 об/мин
G00 Z5                   ; ускоренно поднять по оси Z
G00 X12.99 Y7.5          ; ускоренно в правую точку касания (начало)

; --- первый проход глубины на Z-3 ---
G01 Z-3 F50              ; погружение на первую глубину
G02 X-12.99 Y7.5 I-12.99 J-7.5 F200  ; базовая дуга по часовой 240\xb0 (через дно)
G01 X0 Y30                          ; левая боковая поверхность к вершине выступа
G01 X12.99 Y7.5                     ; правая сторона обратно в начало

; --- второй проход на глубину Z-6 ---
G01 Z-6 F50              ; погружение на конечную глубину
G02 X-12.99 Y7.5 I-12.99 J-7.5 F200  ; базовая дуга по часовой 240\xb0
G01 X0 Y30                          ; левая боковая поверхность к вершине
G01 X12.99 Y7.5                     ; правая сторона обратно в начало

G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"text-2024",name:"Гравировка текста '2024'",description:"Гравируют надпись '2024' глубиной 1 мм методом подъёма-опускания инструмента. Цифра '2' состоит из четырёх соединённых отрезков G01, цифра '0' — округлый прямоугольник (четыре отрезка G01 плюс четыре угловых дуги G02), цифра '4' — диагонально-вертикальная линия с горизонтальной планкой. Общая ширина — 52 мм, центровка относительно начала координат.",difficulty:"Intermediate",machine:"Mill",workpiece:{width:100,depth:60,height:10},code:`
;
; ============================================================
; ГРАВИРОВКА "2024"
; ============================================================
; Гравирует год "2024", глубиной 1мм методом подъём-опуск инструмента.
; Инструмент: концевая фреза \xd86 (T1, используется как гравёр).
; Геометрия: 4 цифры, каждая шириной 10мм \xd7 высотой 18мм, промежутки 4мм.
; - Цифра "2": 4 хода G01 (верхняя, правая верхняя, диагональ, нижняя)
; - Цифра "0": скругленный прямоугольник (4 края G01 + 4 дуги углов G02)
; - Цифра "2": аналогично первой "2"
; - Цифра "4": два штриха (диагональ+вертикаль непрерывно, затем горизонтально)
; Компоновка: цифры центрированы относительно начала координат, общая ширина 52мм.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить торцевую фрезу \xd86
M03 S3000                ; шпиндель ВКЛ, 3000 об/мин
G00 Z5                   ; ускоренно поднять по оси Z

; --- цифра "2" (первая слева, диапазон Х от -26 до -16) ---
G00 X-26 Y9              ; ускоренно в верхний левый угол "2"
G01 Z-1 F40              ; опустить инструмент
G01 X-16 Y9 F200         ; горизонтальная линия сверху
G01 X-16 Y0              ; правая вертикаль (верхняя половина)
G01 X-26 Y-9             ; диагональ (вниз-влево)
G01 X-16 Y-9             ; нижняя горизонталь
G00 Z5                   ; поднять инструмент

; --- цифра "0" (вторая, диапазон Х от -12 до -2) ---
G00 X-12 Y6.5            ; ускоренно к левому краю (немного ниже верхнего левого угла)
G01 Z-1 F40              ; опустить инструмент
G02 X-9.5 Y9 I2.5 J0 F200  ; верхне-левая дуга угла (по часовой стрелке)
G01 X-4.5 Y9               ; верхняя кромка
G02 X-2 Y6.5 I0 J-2.5      ; верхне-правая дуга угла
G01 X-2 Y-6.5              ; правая кромка
G02 X-4.5 Y-9 I-2.5 J0     ; нижне-правая дуга угла
G01 X-9.5 Y-9              ; нижняя кромка
G02 X-12 Y-6.5 I0 J2.5     ; нижне-левая дуга угла
G01 X-12 Y6.5              ; левый край (завершение контура)
G00 Z5                     ; поднять инструмент

; --- цифра "2" (третья, диапазон Х от 2 до 12) ---
G00 X2 Y9                 ; ускоренно в верхний левый угол "2"
G01 Z-1 F40               ; опустить инструмент
G01 X12 Y9 F200           ; горизонтальная линия сверху
G01 X12 Y0                ; правая вертикаль (верхняя половина)
G01 X2 Y-9                ; диагональ
G01 X12 Y-9               ; нижняя горизонталь
G00 Z5                    ; поднять инструмент

; --- цифра "4" (четвёртая справа, диапазон Х от 16 до 26) ---
G00 X17 Y-3               ; ускоренно к началу диагонали
G01 Z-1 F40               ; опустить инструмент
G01 X22 Y9 F200           ; диагональ вверх до верха
G01 X22 Y-9               ; вертикаль вниз до низа
G00 Z5                    ; поднять инструмент
G00 X17 Y0                ; ускоренно к началу горизонтальной линии
G01 Z-1 F40               ; опустить инструмент
G01 X25 Y0 F200           ; горизонтальная линия
G00 Z5                    ; поднять инструмент (окончательно вернуть)

M05                       ; выключить шпиндель
M30                       ; конец программы и перезагрузка
`},{id:"keyway-slot",name:"Шпоночный паз",description:"Изготавливают стандартный шпоночный паз длиной 40 мм, шириной 6 мм (диаметр инструмента), глубиной 4 мм с закруглёнными концами, образованными естественным профилем круглого инструмента. Четыре рабочих прохода попеременно меняют направление обработки.",difficulty:"Beginner",machine:"Mill",workpiece:{width:80,depth:60,height:10},code:`
;
; ============================================================
; ПРОТОЧКА ШЛИЦА
; ============================================================
; Выполняет стандартную проточку шлица длиной 40мм, шириной 6мм (один диаметр инструмента)
; глубиной 4мм, с закруглёнными концами (естественно формируемые круглым инструментом).
; Инструмент: концевая фреза \xd86 (T1).
; Стратегия: 4 прохода глубины попеременного направления. Проточка равна ширине инструмента.
; таким образом одиночный прямой проход на каждом уровне Z формирует полную проточку.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить торцевую фрезу \xd86
M03 S2200                ; шпиндель ВКЛ, 2200 об/мин
G00 Z5                   ; ускоренно поднять по оси Z
G00 X-17 Y0              ; ускоренно к левой границе проточки (центральная ось, X=-17)
G01 Z-1 F50              ; Погружение на глубину 1
G01 X17 Y0 F200          ; резать проточку до правого конца (X=+17)
G01 Z-2 F50              ; погружение на глубину 2
G01 X-17 Y0 F200         ; Возврат обратно влево
G01 Z-3 F50              ; Погружение на глубину 3
G01 X17 Y0 F200          ; Движением направо
G01 Z-4 F50              ; погружение на конечную глубину
G01 X-17 Y0 F200         ; окончательный проход обратно к левому концу
G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"star-burst",name:"Лучистая звезда",description:"Гравировка восьми радиальных лучей, расходящихся из центра глубиной 1 мм. Каждый луч начинается на расстоянии r=5 (внутренний край) и продолжается до r=30 (наружный край) под углами 0°, 45°, 90°, 135°, 180°, 225°, 270°, 315°. Используется подъём и опускание инструмента между лучами. Простой декоративный узор.",difficulty:"Intermediate",machine:"Mill",workpiece:{width:80,depth:80,height:10},code:`
;
; ============================================================
; ЛУЧИ ЗВЕЗДЫ
; ============================================================
; Гравирует 8 радиальных лучей, расходящихся из центра, глубиной 1мм.
; Инструмент: концевая фреза \xd86 (T1, используется как гравёр).
; Геометрия: каждый луч от r=5 (внутренний) до r=30 (наружный)
; Углы 0, 45, 90, 135, 180, 225, 270, 315 градусов
; Смена инструмента между лучами
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить торцевую фрезу \xd86
M03 S2500                ; Включение шпинделя, 2500 об/мин
G00 Z5                   ; ускоренно поднять по оси Z

; --- Луч 1 (0\xb0, ось +X) ---
G00 X5 Y0                ; Ускоренно к внутренней точке луча 1
G01 Z-1 F40              ; опустить инструмент
G01 X30 Y0 F250          ; Резать до внешней точки
G00 Z5                   ; поднять инструмент

; --- Луч 2 (45\xb0) ---
G00 X3.54 Y3.54          ; Ускоренно к внутренней точке луча 2
G01 Z-1 F40              ; опустить инструмент
G01 X21.21 Y21.21 F250   ; Резать до внешней точки
G00 Z5                   ; поднять инструмент

; --- Луч 3 (90\xb0, ось +Y) ---
G00 X0 Y5                ; Ускоренно к внутренней точке луча 3
G01 Z-1 F40              ; опустить инструмент
G01 X0 Y30 F250          ; Резать до внешней точки
G00 Z5                   ; поднять инструмент

; --- Луч 4 (135\xb0) ---
G00 X-3.54 Y3.54         ; Ускоренно к внутренней точке луча 4
G01 Z-1 F40              ; опустить инструмент
G01 X-21.21 Y21.21 F250  ; Резать до внешней точки
G00 Z5                   ; поднять инструмент

; --- Луч 5 (180\xb0, ось -X) ---
G00 X-5 Y0               ; Ускоренно к внутренней точке луча 5
G01 Z-1 F40              ; опустить инструмент
G01 X-30 Y0 F250         ; Резать до внешней точки
G00 Z5                   ; поднять инструмент

; --- Луч 6 (225\xb0) ---
G00 X-3.54 Y-3.54        ; Ускоренно к внутренней точке луча 6
G01 Z-1 F40              ; опустить инструмент
G01 X-21.21 Y-21.21 F250 ; Резать до внешней точки
G00 Z5                   ; поднять инструмент

; --- Луч 7 (270\xb0, ось -Y) ---
G00 X0 Y-5               ; Ускоренно к внутренней точке луча 7
G01 Z-1 F40              ; опустить инструмент
G01 X0 Y-30 F250         ; Резать до внешней точки
G00 Z5                   ; поднять инструмент

; --- Луч 8 (315\xb0) ---
G00 X3.54 Y-3.54         ; Ускоренно к внутренней точке луча 8
G01 Z-1 F40              ; опустить инструмент
G01 X21.21 Y-21.21 F250  ; Резать до внешней точки
G00 Z5                   ; поднять инструмент (окончательно вернуть)

M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"concentric-rings",name:"Концентрические кольца",description:"Вырезаются три концентрических круговых паза на трёх разных глубинах: внешний паз при r=27 (глубина Z-2), средний паз при r=17 (глубина Z-4), внутренний паз при r=7 (глубина Z-6). Каждый паз выполняется одним полным проходом, ширина паза равна диаметру инструмента. Создаётся ступенчато-колодезный визуальный эффект при взгляде сверху.",difficulty:"Intermediate",machine:"Mill",workpiece:{width:100,depth:100,height:10},code:`
;
; ============================================================
; КОНЦЕНТРИЧЕСКИЕ КОЛЬЦА (карманные полости разной глубины)
; ============================================================
; Три концентрических круговых паза на разных глубинах:
; - Наружное кольцо: r=27, глубина Z-2 (рез от r=24 до r=30)
; - Среднее кольцо: r=17, глубина Z-4 (рез от r=14 до r=20)
; - Внутреннее кольцо: r=7, глубина Z-6 (рез от r=4 до r=10)
; Инструмент: концевая фреза \xd86 (T1).
; Стратегия: однократный проход по кругу на каждое кольцо (ширина паза = диаметр инструмента)
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY
T1 M06                   ; загрузить торцевую фрезу \xd86
M03 S1800                ; включить шпиндель, 1800 об/мин
G00 Z5                   ; ускоренно поднять по оси Z

; --- Наружное кольцо r=27, глубина Z-2 ---
G00 X27 Y0               ; Ускоренно к началу наружного кольца
G01 Z-2 F50              ; погружение на глубину 2
G02 X27 Y0 I-27 J0 F200  ; Полный круг по часовой стрелке (r=27)
G00 Z5                   ; отвод

; --- Среднее кольцо r=17, глубина Z-4 ---
G00 X17 Y0               ; Ускоренно к началу среднего кольца
G01 Z-4 F50              ; Погружение на глубину 4
G02 X17 Y0 I-17 J0 F200  ; Полный круг по часовой стрелке (r=17)
G00 Z5                   ; отвод

; --- Внутреннее кольцо r=7, глубина Z-6 ---
G00 X7 Y0                ; Ускоренно к началу внутреннего кольца
G01 Z-6 F50              ; Глубинный подвод на глубину 6
G02 X7 Y0 I-7 J0 F200    ; Полный круг по часовой стрелке (r=7)
G00 Z5                   ; подъём в безопасное положение по оси Z

M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"trophy-base",name:"Подставка-кронштейн (многопозиционная обработка)",description:"Изготавливает основание-подставку, последовательно применяя четыре инструмента: торцевая фреза T6 выравнивает верхнюю поверхность, концевая фреза T1 вырезает прямоугольный карман размером 40×30 мм, сверло T3 формирует четыре сквозных отверстия по углам, фасочная фреза T5 снимает фаску по периметру заготовки. Демонстрирует полноценный многооперационный рабочий процесс ЧПУ с несколькими сменами инструментов.",difficulty:"Advanced",machine:"Mill",workpiece:{width:100,depth:80,height:10},code:`
;
; ============================================================
; ПОДСТАВКА-КУБОК (комбинированная обработка несколькими инструментами)
; ============================================================
; Изготавливает подставку-кубок последовательностью из 4 инструментов:
; 1. Т6 (Фасонная фреза \xd850): чистовая срезка поверхности сверху (зигзаг)
; Фреза концевая \xd86: прямоугольная полость 40\xd730, глубина 3мм
; Третий инструмент (сверло \xd83): сверлить сквозные отверстия в углах (Z-8)
; Пятый инструмент (фаска \xd810 90\xb0): снять фаску по периметру (Z-1)
; Деталь: 100 \xd7 80 \xd7 10 мм.
; Демонстрирует многооперационный процесс обработки.
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY

; ==== Шаг 1: Фрезерование поверхности инструментом T6 ====
T6 M06                   ; установить торцевую фрезу \xd850
M03 S3000                ; шпиндель ВКЛ, 3000 об/мин
G00 Z5                   ; ускоренно поднять по оси Z
G00 X-40 Y-30            ; Ускоренно к началу зигзага (нижний левый угол)
G01 Z-0.5 F200           ; погружение на глубину снятия припуска
G01 X40 Y-30 F500        ; Проход 1 (+X, нижний ряд)
G01 X40 Y0               ; Смещаемся по оси Y
G01 X-40 Y0 F500         ; Проход 2 (-X, средний ряд)
G01 X-40 Y30             ; Смещаемся по оси Y
G01 X40 Y30 F500         ; Проход 3 (+X, верхний ряд)
G00 Z5                   ; отвод
M05                      ; выключить шпиндель

; ==== Шаг 2: Прямоугольная полость инструментом T1 ====
T1 M06                   ; загрузить торцевую фрезу \xd86
M03 S1800                ; включить шпиндель, 1800 об/мин
G00 Z5                   ; ускоренно поднять по оси Z
G00 X-17 Y-12            ; Ускоренно к нижнему левому углу полости (по центру)
G01 Z-1 F50              ; Погружение на глубину 1
G01 X17 Y-12 F200        ; нижняя кромка
G01 X17 Y12              ; правая кромка
G01 X-17 Y12             ; верхняя кромка
G01 X-17 Y-12            ; левый край (завершение контура)
G01 Z-2 F50              ; погружение на глубину 2
G01 X17 Y-12 F200
G01 X17 Y12
G01 X-17 Y12
G01 X-17 Y-12
G01 Z-3 F50              ; погружение на конечную глубину
G01 X17 Y-12 F200
G01 X17 Y12
G01 X-17 Y12
G01 X-17 Y-12
G00 Z5                   ; отвод
M05                      ; выключить шпиндель

; ==== Шаг 3: Сверление четырёх угловых отверстий инструментом T3 ====
T3 M06                   ; установить сверло \xd83
M03 S3000                ; шпиндель ВКЛ, 3000 об/мин
G00 Z10                  ; ускоренно поднять по оси Z
G00 X-35 Y-25            ; Ускоренно к отверстию 1 (левый нижний угол)
G81 X-35 Y-25 Z-8 R2 F60 ; Сверлим отверстие 1 насквозь (глубиной 8мм)
X35                      ; Отверстие 2 (правый нижний угол)
Y25                      ; Отверстие 3 (верхний правый угол)
X-35                     ; Отверстие 4 (верхний левый угол)
G80                      ; отмена стандартного цикла
G00 Z10                  ; отвод
M05                      ; выключить шпиндель

; ==== Шаг 4: Фаска периметра инструментом T5 ====
T5 M06                   ; Загрузить инструмент для снятия фасок \xd810 90\xb0
M03 S2200                ; шпиндель ВКЛ, 2200 об/мин
G00 Z5                   ; ускоренно поднять по оси Z
G00 X-40 Y-30            ; Ускоренно к начальной точке фаски (со смещением 10мм от края)
G01 Z-1 F50              ; Вертикально опускаем до глубины фаски
G01 X40 Y-30 F300        ; Фаска нижнего края
G01 X40 Y30              ; Фаска правого края
G01 X-40 Y30             ; Фаска верхнего края
G01 X-40 Y-30            ; Фаска левого края (замыкаем контур)
G00 Z5                   ; подъём в безопасное положение по оси Z
M05                      ; выключить шпиндель
M30                      ; конец программы и перезагрузка
`},{id:"comprehensive-arc-drill",name:"Комплексная дуга и глубокое сверление в плоскостях XZ/YZ",description:"Демонстрация дуг в плоскости XZ (G18) и YZ (G19), а также точного глубокого сверления с дроблением стружки (G83) и выдержкой (G82). Показывает полную поддержку стандартных циклов G-кодов симулятора путём выреза полукруглых поверхностей в плоскостях XZ и YZ, а также сверления отверстий методом дробления стружки.",difficulty:"Advanced",machine:"Mill",workpiece:{width:100,depth:100,height:20},code:`
;
; ============================================================
; Комплексный тест дуг и сверления
; ============================================================
; Инструмент 4: сферическая фреза \xd86 для пространственных дуг
; Инструмент 3: сверло \xd83 для сверления с дроблением стружки
;
%
G21 G90 G17              ; мм, абсолютные координаты, плоскость XY по умолчанию
T4 M06                   ; Загрузка сферической фрезы \xd86
M03 S2500                ; Включение шпинделя
G00 Z10                  ; Безопасная высота по Z

; --- Дуговая интерполяция в плоскости XZ (G18) ---
G18                      ; Переключение на плоскость XZ (ось X горизонтальная, ось Z вертикальная)
G00 X-20 Y-10            ; Переместиться над заготовкой в начальную точку
G01 Z0 F150              ; Опустить до поверхности
G02 X20 Z0 I20 K0 F200   ; Круговая дуга по часовой стрелке в плоскости XZ (радиус 20, центр в точке X=0,Z=0)
G00 Z10                  ; отвод

; --- Круговая интерполяция в плоскости YZ (G19) ---
G19                      ; переход на плоскость YZ (Y-горизонтально, Z-вертикально)
G00 X0 Y-20              ; перейти в начальную точку
G01 Z0 F150              ; погружение
G02 Y20 Z0 J20 K0 F200   ; CW дуга в YZ-плоскости (радиус 20, центр Y=0,Z=0)
G00 Z10                  ; отвод

; --- Возврат в XY и сверление с дроблением стружки ---
G17                      ; восстановить плоскость XY
T3 M06                   ; установить сверло \xd83
M03 S3000                ; включить шпиндель для сверла
G00 X-30 Y-30            ; позиционирование для сверления с дроблением
G83 X-30 Y-30 Z-15 R2 Q3 F100 ; сверлить с дроблением до Z-15, глубина захода 3мм!
X30 Y30                  ; модальное сверление следующего отверстия
G80                      ; отмена стандартного цикла

G00 X0 Y0                ; позиция для центровочного сверла (тест выдержки)
G82 X0 Y0 Z-5 R2 P2 F100 ; сверлить до Z-5, пауза 2 секунды (P2)
G80
G00 Z10
M05
M30
`},{id:"fanuc-oi-deep-holes",name:"FANUC Oi — глубокие отверстия с G83",description:"Глубокое сверление четырёх отверстий диаметром Ø8 в стали 4140 способом дробления стружки (G83), оформлено в стиле, ожидаемом системой управления FANUC Oi (по источнику Александрова и др.: «Программирование для системы ЧПУ FANUC Oi», БНТУ, 2019 г.).",difficulty:"Intermediate",machine:"Mill",workpiece:{width:120,depth:120,height:40},code:`%
O0020 (ГЛУБОКИЕ ОТВЕРСТИЯ - FANUC Oi)
G17 G21 G40 G49 G80 G90   ; плоскость XY, мм, отменить коррекц/длину/циклы, абсолютные
G54                       ; смещение нуля детали
T3 M06                    ; сверло \xd88
M03 S450                  ; 450 об/мин (Vc ≈ 11 м/мин сталь 4140)
G00 X20 Y20 Z10           ; ускоренно над первым отверстием
G43 H03 Z10               ; применить коррекцию длины инструмента
G99                       ; возврат на уровень R между циклами

G83 Z-32 R2 Q4 F55        ; сверление с дроблением: полный выход каждые 4 мм
X90                       ; модально — второе отверстие
Y90                       ; третье отверстие
X20                       ; четвёртое отверстие
G80                       ; отмена стандартного цикла
G00 Z25                   ; освободить деталь

M05
M30
%
`},{id:"fanuc-oi-pocket-g41",name:"FANUC Oi — квадратная полость с коррекцией G41",description:"Фрезерование квадратной полости против часовой стрелки с использованием коррекции радиуса инструмента G41, выполненной по учебному методу FANUC Oi: плавный ввод на линейном участке, контурная обработка, отключение компенсации G40 на удалённом от стенки движении.",difficulty:"Advanced",machine:"Mill",workpiece:{width:150,depth:150,height:25},code:`%
O0021 (КАРМАН С G41 - FANUC Oi)
G17 G21 G40 G49 G80 G90
G54
T2 M06                    ; концевая фреза \xd810
M03 S3500
G00 X10 Y10 Z10
G43 H02 Z10
G00 X30 Y30 Z5            ; начальная точка вне угла кармана
G01 Z-3 F200              ; погружение

G41 D02 X40 Y40 F600      ; включить компенсацию, подвод к первой точке контура
G01 X110                  ; нижняя сторона
Y110                      ; подъём вдоль правой стороны
X40                       ; верхняя сторона
Y40                       ; обратно вдоль левой стороны
G40 X30 Y30               ; отключить компенсацию, отвод в стартовую точку

G00 Z10
M05
M30
%
`},{id:"subprogram-slot-row",name:"Подпрограмма — ряд одинаковых пазов (M98 L5)",description:"Пять одинаковых пазов выполняются ОДНОЙ подпрограммой. Основная программа пять раз вызывает подпрограмму O5001 через команду M98 P5001 L5; каждый проход смещает инструмент относительно предыдущего на 20 мм внутри самой подпрограммы (G91 X20), точно имитируя работу реального контроллера.",difficulty:"Intermediate",machine:"Mill",workpiece:{width:150,depth:60,height:20},code:`%
O5000 (ОСНОВНАЯ ПРОГРАММА - РЯД КАНАВОК ЧЕРЕЗ ПОДПРОГРАММУ)
G17 G21 G90 G40 G49 G80
G54
T1 M06                   ; T1 — Концевая фреза \xd86
G43 H1
M03 S2200
G00 X20 Y30 Z5
M98 P5001 L5             ; вызвать подпрограмму паза 5 раз
G00 Z20
M05
M30

O5001 (ОДНА КАНАВКА + ШАГ ПЕРЕКРЫТИЯ)
G01 Z-3 F180             ; погружение
G01 Y10 F500             ; резать вдоль оси Y
G00 Z3                   ; отвод
G90 G00 Y30              ; возврат в стартовую линию
G91 X20                  ; шаг вправо 20 мм для следующего паза
G90
M99                      ; возврат к вызвавшей программе
%
`},{id:"g43-tool-length",name:"Коррекция длины инструмента (G43 H1)",description:"Как стойка учитывает длину инструмента: G54 задаёт ноль детали, G43 H1 вводит коррекцию длины из таблицы, G49 её отменяет. Контур 80×60 на глубине 2 мм — правильный порядок кадров для реальной стойки.",difficulty:"Beginner",machine:"Mill",workpiece:{width:150,depth:125,height:20},code:`
%
O1001 (КОРРЕКЦИЯ ДЛИНЫ ИНСТРУМЕНТА G43)
(G54 - ноль детали, H1 - коррекция длины из таблицы)
N10 G21 G90 G17 G54 (мм, абсолютные, плоскость XY, ноль детали)
N20 T1 M06 (поставить инструмент 1)
N30 G43 H1 Z50 (ввести коррекцию длины и выйти на безопасную высоту)
N40 M03 S3000 (шпиндель вперёд, 3000 об/мин)
N50 G00 X-40 Y-30 (подход к началу контура)
N60 G01 Z-2 F200 (врезание на 2 мм)
N70 G01 X40 Y-30 F500 (резание по контуру)
N80 G01 X40 Y30
N90 G01 X-40 Y30
N100 G01 X-40 Y-30 (контур замкнут)
N110 G00 Z50 (отвод)
N120 G49 (отменить коррекцию длины)
N130 M05 M30 (шпиндель стоп, конец программы)
%
`},{id:"g52-hole-grid",name:"Локальный ноль G52 — сетка отверстий",description:"G52 позволяет временно переставить ноль в любое место детали, не трогая G54. Шесть отверстий Ø3 сверлятся по сетке 3×2, после чего локальный ноль возвращается в исходное положение.",difficulty:"Intermediate",machine:"Mill",workpiece:{width:150,depth:125,height:20},code:`
%
O1002 (ЛОКАЛЬНЫЙ НОЛЬ G52 - СЕТКА ОТВЕРСТИЙ)
N10 G21 G90 G17 G54
N20 T3 M06 (сверло \xd83)
N30 G43 H3 Z50
N40 M03 S1500
N50 G00 Z10 (безопасная высота)
N60 G52 X-30 Y-15 (локальный ноль в первое отверстие)
N70 G00 X0 Y0 (подход в новый ноль)
N80 G81 Z-8 R2 F80 (сверлить)
N90 G80 (отменить цикл)
N100 G52 X0 Y-15 (ноль во второе отверстие)
N110 G00 X0 Y0
N120 G81 Z-8 R2 F80
N130 G80
N140 G52 X30 Y-15 (третье)
N150 G00 X0 Y0
N160 G81 Z-8 R2 F80
N170 G80
N180 G52 X-30 Y15 (четвёртое)
N190 G00 X0 Y0
N200 G81 Z-8 R2 F80
N210 G80
N220 G52 X0 Y15 (пятое)
N230 G00 X0 Y0
N240 G81 Z-8 R2 F80
N250 G80
N260 G52 X30 Y15 (шестое)
N270 G00 X0 Y0
N280 G81 Z-8 R2 F80
N290 G80
N300 G52 X0 Y0 (вернуть ноль детали)
N310 G00 Z50
N320 G49
N330 M05 M30
%
`},{id:"m98-g52-pockets",name:"Подпрограмма + G52 — массив карманов",description:"Классический приём стойки Fanuc Oi: карман описан один раз в подпрограмме O6001, а вызов M98 P6001 L3 повторяет его трижды, сдвигая локальный ноль G52 на 40 мм по X внутри подпрограммы.",difficulty:"Advanced",machine:"Mill",workpiece:{width:200,depth:150,height:30},code:`
%
O1003 (МАССИВ КАРМАНОВ: ПОДПРОГРАММА + G52)
N10 G21 G90 G17 G54
N20 T1 M06 (концевая фреза \xd86)
N30 G43 H1 Z50
N40 M03 S2400
N50 G00 Z10
N60 G52 X-40 Y0 (локальный ноль в первый карман)
N70 M98 P6001 (первый карман)
N80 G52 X0 Y0 (второй карман в нуле детали)
N90 M98 P6001
N100 G52 X40 Y0 (третий карман)
N110 M98 P6001
N120 G52 X0 Y0 (вернуть ноль детали)
N130 G00 Z50
N140 M05 M30
%
O6001 (КАРМАН 20x20 ОТ ЛОКАЛЬНОГО НУЛЯ)
N10 G00 X0 Y0
N20 G01 Z-3 F150 (врезание)
N30 G01 X20 Y0 F450 (контур кармана)
N40 G01 X20 Y20
N50 G01 X0 Y20
N60 G01 X0 Y0
N70 G00 Z5 (отвод)
N80 M99 (возврат в основную программу)
%
`}];e.s(["f",0,b],62479);let F="gcode-lab.custom-tools.v1";function g(e){if("dwell"===e.type)return e.dwell??0;if(e.length<=0)return 0;let t="rapid"===e.type?8e3:e.feed>0?e.feed:100;return e.length/t*60}function v(e){let t=e.map(g),i=[],r=0;for(let e of t)i.push(r),r+=e;return{times:t,cum:i,total:r}}function z(e,t,i){if(0===e.length)return{position:{x:0,y:0,z:0},spindleRpm:0,spindleOn:!1,spindleDir:1,feed:0,tool:0,coolant:"off",isCutting:!1,currentLine:0};let r=Math.min(Math.max(t,0),e.length-1),a=e[r],o=Z(a,i),l="rapid"!==a.type&&"dwell"!==a.type&&o.z<-.01;return{position:o,spindleRpm:a.spindle,spindleOn:a.spindleOn,spindleDir:a.spindleDir,feed:a.feed,tool:a.tool,coolant:a.coolant,isCutting:l,currentLine:a.line}}function k(e,t,i){let r=M(t,{toolChange:Y(e.toolChange??X,i)}),a=v(r.moves),o=a.total,l=z(r.moves,0,0);return{source:t,parseResult:r,cumulative:a,cycleTimeSec:o,currentMoveIndex:0,currentT:0,elapsedTimeSec:0,...l,parseErrors:r.errors,parseWarnings:r.warnings,workpiece:i}}let w={width:b[0].workpiece.width,depth:b[0].workpiece.depth,height:b[0].workpiece.height},I=M(b[0].code,{toolChange:Y(X,w)}),$=v(I.moves),N=z(I.moves,0,0),S=(0,r.f)((e,r)=>({exampleId:b[0].id,source:b[0].code,programName:b[0].name,parseResult:I,workpiece:w,originDatum:"center",clampConfig:t.a,clampPlacing:!1,probeConfig:i.b,probeOffsets:i.t,lastProbe:null,modelHoles:[],probeMode:!1,probePos:null,machineId:"vmc_3axis",materialId:"aluminum-6061",playing:!1,speed:1,feedOverride:100,rapidOverride:100,spindleOverride:100,singleBlock:!1,optionalStop:!0,blockSkip:!0,machineMode:"run",customTools:[],currentMoveIndex:0,currentT:0,cumulative:$,cycleTimeSec:$.total,elapsedTimeSec:0,...N,parseErrors:I.errors,parseWarnings:I.warnings,loadExample:t=>{let i=b.find(e=>e.id===t);if(!i)return;let a=k(r(),i.code,{width:i.workpiece.width,depth:i.workpiece.depth,height:i.workpiece.height}),o=a.parseResult,l="center";if(o&&o.bounds){let{minX:e,minY:t}=o.bounds;e>=-5&&t>=-5&&(l="front_left")}e({exampleId:t,programName:i.name,playing:!1,originDatum:l,...a})},setSource:(t,i)=>{let a=r(),o=k(a,t,a.workpiece),l=o.parseResult,n=a.originDatum,d=a.workpiece;if(l&&l.bounds){let{minX:e,maxX:t,minY:i,maxY:r,minZ:a}=l.bounds;e>=-5&&i>=-5&&(n="front_left",d={width:Math.max(100,Math.ceil(t+25)),depth:Math.max(100,Math.ceil(r+25)),height:Math.max(20,Math.ceil(Math.abs(Math.min(0,a))+10))})}e({exampleId:null,programName:"Custom Program",playing:!!i?.keepPlay&&a.playing,originDatum:n,workpiece:d,...o})},setWorkpiece:t=>{e({workpiece:{...r().workpiece,...t}})},setOriginDatum:t=>{e({originDatum:t})},setMachineId:t=>{e({machineId:t})},autoFitWorkpiece:()=>{let t,i,a=r();if(!a.parseResult||0===a.parseResult.moves.length)return;let{minX:o,maxX:l,minY:n,maxY:d,minZ:s}=a.parseResult.bounds,x=Math.abs(Math.min(0,s)),c="front_left"===a.originDatum,G=Math.max(20,Math.ceil(x+10));if(c)t=Math.max(80,Math.ceil(Math.max(l+25,l-o+30))),i=Math.max(80,Math.ceil(Math.max(d+25,d-n+30)));else{let e=Math.max(Math.abs(n),Math.abs(d));t=Math.max(80,Math.ceil(2*Math.max(Math.abs(o),Math.abs(l))+30)),i=Math.max(80,Math.ceil(2*e+30))}e({workpiece:{width:t,depth:i,height:G}})},play:()=>{let t=r();t.parseResult&&0!==t.parseResult.moves.length&&(t.currentMoveIndex>=t.parseResult.moves.length-1&&t.currentT>=1&&e({currentMoveIndex:0,currentT:0,elapsedTimeSec:0}),e({playing:!0}))},pause:()=>e({playing:!1}),toggle:()=>{r().playing?e({playing:!1}):r().play()},reset:()=>e({playing:!1,currentMoveIndex:0,currentT:0,elapsedTimeSec:0}),stepForward:()=>{let t=r();if(!t.parseResult)return;let i=t.parseResult.moves,a=t.currentMoveIndex+1;a>=i.length&&(a=i.length-1);let o=z(i,a,0);e({playing:!1,currentMoveIndex:a,currentT:0,elapsedTimeSec:t.cumulative.cum[a]??0,...o})},stepBackward:()=>{let t=r();if(!t.parseResult)return;let i=t.parseResult.moves,a=t.currentMoveIndex-1;a<0&&(a=0);let o=z(i,a,0);e({playing:!1,currentMoveIndex:a,currentT:0,elapsedTimeSec:t.cumulative.cum[a]??0,...o})},jumpToMove:t=>{let i=r();if(!i.parseResult)return;let a=i.parseResult.moves,o=Math.min(Math.max(t,0),a.length-1),l=z(a,o,0);e({currentMoveIndex:o,currentT:0,elapsedTimeSec:i.cumulative.cum[o]??0,...l})},seek:t=>{let i=r();if(!i.parseResult||0===i.parseResult.moves.length)return;let a=Math.min(Math.max(t,0),1)*i.cumulative.total,o=i.cumulative.cum,l=0;for(let e=0;e<o.length;e++)if(o[e]<=a+1e-6)l=e;else break;let n=o[l]??0,d=i.cumulative.times[l]??0,s=d>0?(a-n)/d:0,x=z(i.parseResult.moves,l,Math.min(s,1));e({playing:!1,currentMoveIndex:l,currentT:Math.min(s,1),elapsedTimeSec:a,...x})},setSpeed:t=>e({speed:t}),setFeedOverride:t=>e({feedOverride:Math.min(200,Math.max(0,Math.round(t)))}),setRapidOverride:t=>e({rapidOverride:Math.min(100,Math.max(0,Math.round(t)))}),setSpindleOverride:t=>e({spindleOverride:Math.min(200,Math.max(0,Math.round(t)))}),toggleSingleBlock:()=>e(e=>({singleBlock:!e.singleBlock})),toggleOptionalStop:()=>e(e=>({optionalStop:!e.optionalStop})),toggleBlockSkip:()=>e(e=>({blockSkip:!e.blockSkip})),setMachineMode:t=>e({machineMode:t}),setMaterial:t=>e({materialId:t}),toolChange:X,soundEnabled:!0,setSoundEnabled:t=>e({soundEnabled:t}),setToolChange:t=>e(e=>{let i={...e.toolChange,...t},r=k({...e,toolChange:i},e.source,e.workpiece);return{toolChange:i,...r}}),setTool:t=>e({tool:t}),setClampConfig:t=>e(e=>({clampConfig:{...e.clampConfig,...t}})),setClampPlacing:t=>e({clampPlacing:t}),addClamp:(i,r)=>e(e=>{let a=e.clampConfig,o=[...a.custom,(0,t.s)(i,r,a,a.custom.length)];return{clampConfig:{...a,scheme:"custom",custom:o},clampPlacing:!1}}),updateClamp:(t,i)=>e(e=>{let r=e.clampConfig.custom.map((e,r)=>r===t?{...e,...i}:e);return{clampConfig:{...e.clampConfig,scheme:"custom",custom:r}}}),removeClamp:t=>e(e=>{let i=e.clampConfig.custom.filter((e,i)=>i!==t);return{clampConfig:{...e.clampConfig,custom:i}}}),setProbeConfig:t=>e(e=>({probeConfig:{...e.probeConfig,...t}})),setModelHoles:t=>e({modelHoles:t}),setProbeMode:t=>e({probeMode:t,probePos:null}),setProbePos:t=>e({probePos:t}),setProbeOffset:(t,i,r)=>e(e=>({probeOffsets:{...e.probeOffsets,[t]:{...e.probeOffsets[t]??{x:0,y:0,z:0},[i]:r}}})),applyProbeResult:t=>e(e=>({probeOffsets:t.offsets,lastProbe:t,probeConfig:t.updated?.kind==="radius"?{...e.probeConfig,ballRadiusCal:t.updated.after}:e.probeConfig})),targetMesh:null,setTargetMesh:t=>e({targetMesh:t}),hydrateCustomTools:()=>{try{let t=window.localStorage.getItem(F),i=t?JSON.parse(t):[],r=Array.isArray(i)?i.filter(e=>e&&"number"==typeof e.number):[];m(r),e({customTools:r})}catch{}},upsertCustomTool:t=>{let i=[...r().customTools.filter(e=>e.number!==t.number),t].sort((e,t)=>e.number-t.number);m(i);try{window.localStorage.setItem(F,JSON.stringify(i))}catch{}e({customTools:i})},removeCustomTool:t=>{let i=r().customTools.filter(e=>e.number!==t);m(i);try{window.localStorage.setItem(F,JSON.stringify(i))}catch{}e({customTools:i})},tick:t=>{let i=r();if(!i.playing||!i.parseResult||0===i.parseResult.moves.length)return;let a=i.parseResult.moves,o=i.currentMoveIndex,l=i.currentT,n=i.elapsedTimeSec,d=t*i.speed,s=!1;for(;d>0&&o<a.length;){let e=a[o],t=i.cumulative.times[o]??0,r="rapid"===e.type,x="dwell"===e.type?1:r?i.rapidOverride/100:i.feedOverride/100;if(t<=0)if("dwell"===e.type){let t=e.dwell??0,r=l*t,a=t-r,c=a/Math.max(x,1e-4);if(d>=c){if(d-=c,n+=a,o++,l=0,i.singleBlock){s=!0;break}continue}{let e=d*x;l=(r+e)/t,n+=e,d=0;break}}else{o++,l=0;continue}let c=t*(1-l),G=c/Math.max(x,1e-4);if(d>=G){if(d-=G,n+=c,o++,l=0,i.singleBlock){s=!0;break}}else{let e=d*x;l+=e/t,n+=e,d=0;break}}let x=i.playing;o>=a.length?(o=a.length-1,l=1,x=!1):s&&(x=!1);let c=z(a,o,l);e({currentMoveIndex:o,currentT:l,elapsedTimeSec:n,playing:x,...c})}}));e.s(["V",0,function(e){return e.cycleTimeSec<=0?0:Math.min(e.elapsedTimeSec/e.cycleTimeSec,1)},"h",0,S],12785)}])})();