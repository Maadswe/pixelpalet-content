/* Pixelpalet tegne-motor (kun hjælpefunktioner, ingen spilkode) */
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function norm(h){h=h.toLowerCase();if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];return h}
function hex2rgb(h){h=norm(h).slice(1);return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function rgb2hex(r,g,b){return'#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('')}
function lum(h){const[r,g,b]=hex2rgb(h);return(0.2126*r+0.7152*g+0.0722*b)/255}

function inPoly(x,y,p){let ins=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const xi=p[i][0],yi=p[i][1],xj=p[j][0],yj=p[j][1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))ins=!ins}return ins}
function canvasGrid(w,h,bg){
  const g=new Array(w*h).fill(bg);
  const o={w,h,g,
    set(x,y,c){x=Math.floor(x);y=Math.floor(y);if(x>=0&&y>=0&&x<w&&y<h)g[y*w+x]=c;return o},
    fn(f,c){for(let Y=0;Y<h;Y++)for(let X=0;X<w;X++){const r=f(X+.5,Y+.5,X,Y);if(r)g[Y*w+X]=(typeof r==='string')?r:c}return o},
    rect(x0,y0,x1,y1,c){return o.fn((x,y,X,Y)=>X>=x0&&X<=x1&&Y>=y0&&Y<=y1,c)},
    ell(cx,cy,rx,ry,c){if(typeof ry==='string'){c=ry;ry=rx}return o.fn((x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1,c)},
    poly(p,c){return o.fn((x,y)=>inPoly(x,y,p),c)}
  };return o}
function stars(G,seed,n,cols,maxY){const R=rng(seed);for(let i=0;i<n;i++)G.set(R()*G.w,R()*(maxY||G.h),cols[Math.floor(R()*cols.length)])}


function mix(a,b,t){const A=hex2rgb(a),B=hex2rgb(b);return rgb2hex(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,A[2]+(B[2]-A[2])*t)}
function gline(G,x0,y0,x1,y1,c,r){const n=Math.ceil(Math.hypot(x1-x0,y1-y0)*2)+1;for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n;if(r<=0.6)G.set(x,y,c);else for(let dy=-Math.ceil(r);dy<=Math.ceil(r);dy++)for(let dx=-Math.ceil(r);dx<=Math.ceil(r);dx++)if(dx*dx+dy*dy<=r*r)G.set(x+dx,y+dy,c)}}
function rotEll(G,cx,cy,rx,ry,ang,c){const ca=Math.cos(ang),sa=Math.sin(ang);G.fn((x,y)=>{const dx=x-cx,dy=y-cy,u=dx*ca+dy*sa,v=-dx*sa+dy*ca;return(u/rx)**2+(v/ry)**2<=1},c)}
function pastelBg(w,h,c1,c2,kind){const G=canvasGrid(w,h,c1);
  if(kind==='check')G.fn((x,y,X,Y)=>((X>>2)+(Y>>2))%2===0,c2);
  else if(kind==='stripe')G.fn((x,y,X,Y)=>((X+Y)>>2)%2===0,c2);
  else if(kind==='hearts'){for(let j=0;j<Math.ceil(h/12);j++)for(let i=0;i<Math.ceil(w/12)+1;i++)heartStamp(G,4+i*12-(j%2)*6,4+j*12,c2)}
  else if(kind==='stars'){for(let j=0;j<4;j++)for(let i=0;i<4;i++)G.poly(starPts(6+i*12+(j%2)*6,6+j*12,2.6,1.1),c2)}
  else if(kind==='plain'){}
  else dotsBg(G,c2,8,2);return G}
/* ===================== 1.1: fælles hjælpere ===================== */
function blobFill(G,inB,c,o){o=o||{};const sh=o.sh||mix(c,'#000000',0.16),ol=o.ol===undefined?mix(c,'#3b2a33',0.6):o.ol;
  G.fn((x,y)=>{if(!inB(x,y))return 0;if(ol&&(!inB(x-1,y)||!inB(x+1,y)||!inB(x,y-1)||!inB(x,y+1)))return ol;if(o.noSh)return c;if(!inB(x+1.6,y+1.8))return sh;return c})}
function hilite(G,x,y,rx,ry,c){G.ell(x,y,rx,ry,c||'#ffffff')}
/* kawaii-ansigt: s = skala, o.eyes = dot|happy|wink|sleep|star|big, o.mouth = v|w|o|open|flat|cat */
function kface(G,cx,cy,s,o){o=o||{};const d=o.dark||'#3b2a33',ex=(o.gap||4.2)*s,E=o.eyes||'dot';
  for(const sx of[-1,1]){const x=cx+sx*ex;
    const kind=E==='wink'?(sx<0?'dot':'happy'):E;
    if(kind==='dot'){G.ell(x,cy,1.2*s,1.55*s,d);G.set(x-0.5*s,cy-0.7*s,'#ffffff')}
    else if(kind==='big'){G.ell(x,cy,1.8*s,2.2*s,d);G.ell(x-0.6*s,cy-0.9*s,0.7*s,0.7*s,'#ffffff');G.set(x+0.7*s,cy+0.9*s,'#ffffff')}
    else if(kind==='happy'){gline(G,x-1.5*s,cy+0.7*s,x,cy-0.8*s,d,0.5);gline(G,x,cy-0.8*s,x+1.5*s,cy+0.7*s,d,0.5)}
    else if(kind==='sleep'){gline(G,x-1.5*s,cy-0.3*s,x,cy+0.7*s,d,0.5);gline(G,x,cy+0.7*s,x+1.5*s,cy-0.3*s,d,0.5)}
    else if(kind==='star'){G.set(x,cy-1.4*s,d);G.rect(Math.floor(x-1.4*s),Math.floor(cy),Math.floor(x+1.4*s),Math.floor(cy),d);G.ell(x,cy,0.9*s,0.9*s,d);G.set(x-1*s,cy+1.3*s,d);G.set(x+1*s,cy+1.3*s,d)}
    if(o.blush!==false)G.ell(x+sx*2.4*s,cy+2.1*s,1.6*s,0.85*s,o.blush||'#ff9eb5')}
  const my=Math.floor(cy+(o.my||1.9)*s),mx=Math.floor(cx),M=o.mouth||'v',mc=o.mc||d;
  if(M==='v'){G.set(mx-1,my,mc);G.set(mx,my+1,mc);G.set(mx+1,my,mc)}
  else if(M==='w'){G.set(mx-2,my,mc);G.set(mx-1,my+1,mc);G.set(mx,my,mc);G.set(mx+1,my+1,mc);G.set(mx+2,my,mc)}
  else if(M==='cat'){G.set(mx,my,mc);G.set(mx-1,my+1,mc);G.set(mx+1,my+1,mc);G.set(mx-2,my,mc);G.set(mx+2,my,mc)}
  else if(M==='o')G.ell(mx+0.5,my+0.8,0.9*s,1.1*s,o.mo||'#c9184a');
  else if(M==='open'){G.fn((x,y)=>Math.hypot((x-mx-0.5)/(1.5*s),(y-my)/(1.6*s))<=1&&y>=my,o.mo||'#c9184a');G.ell(mx+0.5,my+1.1*s,0.8*s,0.5*s,'#ff8fab')}
  else if(M==='flat')G.rect(mx-1,my,mx+1,my,mc)}
function heartPts(cx,cy,s){const p=[];for(let k=0;k<40;k++){const t=k/40*Math.PI*2;p.push([cx+s*16*Math.pow(Math.sin(t),3)/16,cy-s*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16])}return p}
function starPts(cx,cy,r1,r2,n,rot){const p=[];n=n||5;for(let k=0;k<n*2;k++){const a=(rot||-Math.PI/2)+k*Math.PI/n,r=k%2?r2:r1;p.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}return p}
function heartStamp(G,x,y,c){['.X.X.','XXXXX','.XXX.','..X..'].forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch==='X')G.set(x+i,y+j,c)}))}
/* pastelbaggrunde */
function pastelBg(w,h,c1,c2,kind){const G=canvasGrid(w,h,c1);
  if(kind==='check')G.fn((x,y,X,Y)=>((X>>2)+(Y>>2))%2===0,c2);
  else if(kind==='stripe')G.fn((x,y,X,Y)=>((X+Y)>>2)%2===0,c2);
  else if(kind==='hearts'){for(let j=0;j<Math.ceil(h/12);j++)for(let i=0;i<Math.ceil(w/12)+1;i++)heartStamp(G,4+i*12-(j%2)*6,4+j*12,c2)}
  else if(kind==='stars'){for(let j=0;j<4;j++)for(let i=0;i<4;i++)G.poly(starPts(6+i*12+(j%2)*6,6+j*12,2.6,1.1),c2)}
  else if(kind==='plain'){}
  else dotsBg(G,c2,8,2);return G}
function plate(G,cx,cy,rx,ry,c,c2){G.ell(cx,cy,rx,ry,c2||'#d9e2ec');G.ell(cx,cy-0.6,rx-1.5,ry-1.2,c||'#ffffff');G.ell(cx,cy-0.2,rx*0.72,ry*0.62,mix(c||'#ffffff','#d9e2ec',0.45))}

function dotsBg(G,c2,step,off){G.fn((x,y,X,Y)=>((X%step===off&&Y%step===off)||(X%step===(off+step/2)%step&&Y%step===(off+step/2)%step)),c2)}

