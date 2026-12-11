(function(){
'use strict';
var d=document,W=window,root=d.documentElement;
var reduce=W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=W.matchMedia('(hover: hover) and (pointer: fine)');
var cssVar=function(n){return getComputedStyle(root).getPropertyValue(n).trim()};

W.cvhFx=(function(){
  var cv=null,ctx=null,rings=[],raf=0,dpr=Math.min(W.devicePixelRatio||1,2),col={};
  function hex(h){h=(h||'#000').replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');var n=parseInt(h,16);return [n>>16&255,n>>8&255,n&255]}
  function setup(){
    if(!cv){cv=d.createElement('canvas');cv.className='fx';cv.setAttribute('aria-hidden','true');d.body.appendChild(cv);ctx=cv.getContext('2d')}
    cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    col.a=hex(cssVar('--signal'));col.b=hex(cssVar('--signal-alt'));
  }
  var rgba=function(c,a){return 'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')'};
  function loop(){
    raf=0;ctx.clearRect(0,0,innerWidth,innerHeight);
    for(var i=rings.length-1;i>=0;i--){
      var r=rings[i];r.t+=1/60;var p=r.t/r.life;if(p<0)continue;if(p>=1){rings.splice(i,1);continue}
      var e=1-Math.pow(1-p,3);
      ctx.beginPath();ctx.arc(r.x,r.y,6+e*r.max,0,6.283);ctx.strokeStyle=rgba(r.c,(1-p)*.85);ctx.lineWidth=1.25;ctx.stroke();
      if(r.dot){ctx.beginPath();ctx.arc(r.x,r.y,3.5,0,6.283);ctx.fillStyle=rgba(r.c,1-p);ctx.fill()}
    }
    if(rings.length)raf=requestAnimationFrame(loop);else ctx.clearRect(0,0,innerWidth,innerHeight);
  }
  return {
    ping:function(x,y){
      if(reduce)return;setup();
      for(var k=0;k<3;k++)rings.push({x:x,y:y,t:-k*.14,life:1.1,max:130,c:k?col.a:col.b,dot:!k});
      if(!raf)raf=requestAnimationFrame(loop);
    }
  };
})();

d.addEventListener('DOMContentLoaded',function(){
function spot(el){
  el.classList.add('spot');
  el.addEventListener('pointermove',function(e){
    if(!fine.matches||e.pointerType!=='mouse')return;
    var r=el.getBoundingClientRect();
    el.style.setProperty('--mx',(e.clientX-r.left)+'px');
    el.style.setProperty('--my',(e.clientY-r.top)+'px');
  });
}
d.querySelectorAll('.proj__btn,.packet:not(.packet--end)').forEach(spot);

function tilt(el,max){
  var cur={rx:0,ry:0,px:0,py:0},tgt={rx:0,ry:0,px:0,py:0},raf=0;
  function frame(){
    raf=0;var done=true;
    for(var k in cur){cur[k]+=(tgt[k]-cur[k])*.12;if(Math.abs(tgt[k]-cur[k])>.005)done=false}
    var s=el.style;
    s.setProperty('--rx',cur.rx.toFixed(2)+'deg');s.setProperty('--ry',cur.ry.toFixed(2)+'deg');
    s.setProperty('--px',cur.px.toFixed(3));s.setProperty('--py',cur.py.toFixed(3));
    if(!done)raf=requestAnimationFrame(frame);
  }
  var kick=function(){if(!raf)raf=requestAnimationFrame(frame)};
  el.addEventListener('pointermove',function(e){
    if(reduce||!fine.matches||e.pointerType!=='mouse')return;
    var r=el.getBoundingClientRect(),nx=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2)),ny=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2));
    tgt.rx=-ny*max;tgt.ry=nx*max;tgt.px=nx;tgt.py=ny;kick();
  },{passive:true});
  el.addEventListener('pointerleave',function(){tgt.rx=tgt.ry=tgt.px=tgt.py=0;kick()});
}
d.querySelectorAll('.packet').forEach(function(p){tilt(p,6)});

if(reduce||!('IntersectionObserver' in W))return;

var thumbs=d.querySelectorAll('.proj__thumb');
var tio=new IntersectionObserver(function(es){
  es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;setTimeout(function(){el.classList.add('is-in')},+el.dataset.delay||0);tio.unobserve(el)});
},{rootMargin:'0px 0px -10% 0px'});
thumbs.forEach(function(t,i){t.classList.add('reveal');t.dataset.delay=String(i*90);tio.observe(t)});

var glyphs='01ABCDEF#%&<>/*+=';
function scramble(el){
  if(el.dataset.scrambled)return;
  el.dataset.scrambled='1';
  var html=el.innerHTML,text=el.textContent,len=text.length,start=null,dur=700;
  el.style.minWidth=el.offsetWidth+'px';
  function frame(t){
    if(start===null)start=t;
    var p=Math.min(1,(t-start)/dur),done=Math.floor(p*len),out='';
    for(var i=0;i<len;i++){
      var c=text[i];
      out+=(i<done||c===' '||c==='·'||c==='.'||c===',')?c:glyphs[(Math.random()*glyphs.length)|0];
    }
    el.textContent=out;
    if(p<1)requestAnimationFrame(frame);else{el.innerHTML=html;el.style.minWidth=''}
  }
  requestAnimationFrame(frame);
}
var io=new IntersectionObserver(function(es){
  es.forEach(function(e){if(e.isIntersecting){scramble(e.target);io.unobserve(e.target)}});
},{rootMargin:'0px 0px -12% 0px'});
d.querySelectorAll('.hop-head p,.hero__top>.mono:first-child').forEach(function(el){io.observe(el)});
});
})();

(function () {
'use strict';
const SCENE_CFG = {
  three: 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js',
  seed: 1558,
  nodes: { desktop: 64, mobile: 34 },
  neighbours: 3,
  curveSegments: 14,
  curveBend: 0.3,
  depth: [-40, 7],
  packets: { desktop: 34, mobile: 16 },
  burstSlots: 24,
  packetSpeed: 3.2,
  cam: { fov: 55, start: 14, travel: 30 },
  fade: [14, 46],
  size: { node: 0.28, route: 0.4, origin: 0.46, target: 0.62, packet: 0.2, pulse: 0.36, burst: 0.4 },
  orbit: { x: 2.4, y: 1.5, ease: 3.2 },
  hoverRadius: 130,
  pixelRatio: { desktop: 2, mobile: 1.5 },
};

const d = document, W = window, root = d.documentElement;
const mq = (q) => W.matchMedia(q).matches;
const reduce = mq('(prefers-reduced-motion: reduce)');
const mobile = mq('(max-width: 767px), (pointer: coarse)');
const lowEnd = mobile && ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4);

function webglOK() {
  try { const c = d.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); }
  catch (e) { return false; }
}

async function start() {
  if (d.readyState === 'loading') await new Promise((r) => d.addEventListener('DOMContentLoaded', r, { once: true }));
  const stage = d.querySelector('.hero__stage'), fallback = d.getElementById('net');
  if (!stage || !fallback || lowEnd || !webglOK()) return;
  let THREE;
  try { THREE = await import(SCENE_CFG.three); } catch (e) { return; }
  try { build(THREE, stage, fallback); } catch (e) { root.classList.remove('has-3d'); }
}
start();

function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

const POINT_VS = `
  attribute float aSize; attribute vec3 aColor; attribute float aAlpha; attribute float aRing;
  uniform float uScale; uniform float uMax; uniform float uFadeNear; uniform float uFadeFar;
  varying vec3 vColor; varying float vAlpha; varying float vRing;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float dist = -mv.z;
    gl_PointSize = clamp(aSize * uScale / max(dist, 0.1), 1.0, uMax);
    vAlpha = aAlpha * smoothstep(0.4, 2.6, dist) * (1.0 - smoothstep(uFadeNear, uFadeFar, dist));
    vColor = aColor; vRing = aRing;
    gl_Position = projectionMatrix * mv;
  }`;
const POINT_FS = `
  uniform float uDark; uniform vec3 uPaper;
  varying vec3 vColor; varying float vAlpha; varying float vRing;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float disc = 1.0 - smoothstep(0.30, 0.345, d);
    float inner = 1.0 - smoothstep(0.19, 0.235, d);
    vec3 lc = mix(vColor, uPaper, inner * vRing);
    float core = 1.0 - smoothstep(0.08, 0.16, d);
    float halo = exp(-d * d * 24.0) * 0.55;
    vec3 c = mix(lc, vColor * (1.0 + core * 0.35), uDark);
    float a = mix(disc, max(core, halo), uDark) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(c, a);
  }`;

function build(THREE, stage, fallback) {
  THREE.ColorManagement.enabled = false;
  const CFG = SCENE_CFG;
  const NODE_COUNT = mobile ? CFG.nodes.mobile : CFG.nodes.desktop;
  const PACKETS = mobile ? CFG.packets.mobile : CFG.packets.desktop;
  const SEG = CFG.curveSegments;

  const canvas = d.createElement('canvas');
  canvas.className = 'hero__net hero__net--3d';
  canvas.setAttribute('aria-hidden', 'true');
  fallback.after(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: mobile ? 'low-power' : 'high-performance' });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  let pixelRatio = Math.min(W.devicePixelRatio || 1, mobile ? CFG.pixelRatio.mobile : CFG.pixelRatio.desktop);
  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(CFG.cam.fov, 1, 0.1, 140);
  camera.position.set(0, 0, CFG.cam.start);
  scene.fog = new THREE.Fog(0xffffff, CFG.fade[0], CFG.fade[1] + 6);
  const tanHalf = Math.tan(THREE.MathUtils.degToRad(CFG.cam.fov / 2));

  const C = { paper: new THREE.Color(), ink: new THREE.Color(), sig: new THREE.Color(), alt: new THREE.Color(), dark: false };
  function readColors() {
    const cs = getComputedStyle(root), v = (n, f) => cs.getPropertyValue(n).trim() || f;
    const t = root.getAttribute('data-theme');
    C.dark = t ? t === 'dark' : mq('(prefers-color-scheme: dark)');
    C.paper.set(v('--paper', '#F4F2EC')); C.ink.set(v('--ink', '#062045'));
    C.sig.set(v('--signal', '#1652F0')); C.alt.set(v('--signal-alt', '#D15B1B'));
  }

  const lineMat = new THREE.LineBasicMaterial({ transparent: true, depthWrite: false, fog: true });
  const hotMat = new THREE.LineBasicMaterial({ transparent: true, depthWrite: false, depthTest: false, fog: false });
  const pointUniforms = () => ({
    uScale: { value: 400 }, uMax: { value: 64 }, uDark: { value: 0 }, uPaper: { value: new THREE.Color() },
    uFadeNear: { value: CFG.fade[0] }, uFadeFar: { value: CFG.fade[1] },
  });
  const nodeMat = new THREE.ShaderMaterial({ vertexShader: POINT_VS, fragmentShader: POINT_FS, uniforms: pointUniforms(), transparent: true, depthWrite: false, depthTest: false });
  const packMat = new THREE.ShaderMaterial({ vertexShader: POINT_VS, fragmentShader: POINT_FS, uniforms: pointUniforms(), transparent: true, depthWrite: false, depthTest: false });

  let nodes = [], edges = [], adj = [], origin = 0, dest = 0, builtAspect = 0;
  let lines = null, hot = null, nodePts = null, packPts = null;

  function makeNetwork(aspect) {
    const R = rng(CFG.seed);
    nodes = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const z = CFG.depth[0] + R() * (CFG.depth[1] - CFG.depth[0]);
      const dist = Math.min(CFG.cam.start - z, 26);
      const hh = dist * tanHalf * 1.05, hw = hh * aspect * 1.08;
      nodes.push(new THREE.Vector3((R() * 2 - 1) * hw, (R() * 2 - 1) * hh, z));
    }
    const seen = new Set(); edges = []; adj = nodes.map(() => []);
    const link = (i, j) => {
      const a = Math.min(i, j), b = Math.max(i, j), k = a * 4096 + b;
      if (a === b || seen.has(k)) return; seen.add(k);
      const A = nodes[a], B = nodes[b], len = A.distanceTo(B);
      const ctrl = A.clone().add(B).multiplyScalar(0.5).add(new THREE.Vector3(R() - 0.5, R() - 0.5, R() - 0.5).normalize().multiplyScalar(len * CFG.curveBend));
      const curve = new THREE.QuadraticBezierCurve3(A, ctrl, B);
      adj[a].push([edges.length, b]); adj[b].push([edges.length, a]);
      edges.push({ a, b, pts: curve.getPoints(SEG), len: curve.getLength() });
    };
    nodes.forEach((n, i) => {
      nodes.map((m, j) => [j, n.distanceToSquared(m)]).sort((x, y) => x[1] - y[1])
        .slice(1, CFG.neighbours + 1).forEach(([j]) => link(i, j));
    });
    for (;;) {
      const comp = new Array(nodes.length).fill(-1), q = [0]; comp[0] = 0;
      while (q.length) { const u = q.shift(); adj[u].forEach(([, v]) => { if (comp[v] < 0) { comp[v] = 0; q.push(v); } }); }
      if (comp.every((c) => c === 0)) break;
      let best = [0, 0, Infinity];
      nodes.forEach((a, i) => { if (comp[i] !== 0) return; nodes.forEach((b, j) => { if (comp[j] === 0) return; const dd = a.distanceToSquared(b); if (dd < best[2]) best = [i, j, dd]; }); });
      link(best[0], best[1]);
    }
    const v = new THREE.Vector3(), cam0 = camera.clone();
    cam0.position.set(0, 0, CFG.cam.start); cam0.lookAt(0, 0, CFG.cam.start - 18); cam0.updateMatrixWorld();
    const pick = (sx, sy) => { let b = 0, bd = Infinity; nodes.forEach((n, i) => { if (n.z < -14) return; v.copy(n).project(cam0); const dd = (v.x - sx) ** 2 + (v.y - sy) ** 2; if (dd < bd) { bd = dd; b = i; } }); return b; };
    origin = pick(-0.86, -0.8); dest = pick(0.8, 0.5);
  }

  function makePoints(count, mat, order) {
    const g = new THREE.BufferGeometry();
    const attr = (size) => new THREE.BufferAttribute(new Float32Array(count * size), size).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', attr(3)); g.setAttribute('aColor', attr(3));
    g.setAttribute('aSize', attr(1)); g.setAttribute('aAlpha', attr(1)); g.setAttribute('aRing', attr(1));
    const p = new THREE.Points(g, mat); p.renderOrder = order; p.frustumCulled = false; scene.add(p); return p;
  }

  function makeGeometry() {
    [lines, hot, nodePts, packPts].forEach((o) => { if (o) { scene.remove(o); o.geometry.dispose(); } });
    const lp = new Float32Array(edges.length * SEG * 6);
    let o = 0;
    edges.forEach((e) => { for (let s = 0; s < SEG; s++) { const p = e.pts[s], q = e.pts[s + 1]; lp[o++] = p.x; lp[o++] = p.y; lp[o++] = p.z; lp[o++] = q.x; lp[o++] = q.y; lp[o++] = q.z; } });
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(lp, 3));
    lines = new THREE.LineSegments(lg, lineMat); lines.renderOrder = 0; lines.frustumCulled = false; scene.add(lines);
    const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(edges.length * SEG * 6), 3).setUsage(THREE.DynamicDrawUsage));
    hot = new THREE.LineSegments(hg, hotMat); hot.renderOrder = 1; hot.frustumCulled = false; scene.add(hot);
    nodePts = makePoints(nodes.length, nodeMat, 2);
    nodes.forEach((n, i) => nodePts.geometry.attributes.position.setXYZ(i, n.x, n.y, n.z));
    nodePts.geometry.attributes.position.needsUpdate = true;
    packPts = makePoints(PACKETS + CFG.burstSlots + 3, packMat, 3);
  }

  let target = -1, path = [], pathEdges = new Set(), routePts = [], routeCum = [], routeLen = 0, hoverNode = -1;
  function setTarget(i) {
    if (i === target) return; target = i;
    const prev = new Array(nodes.length).fill(-1), q = [origin], seen = new Set([origin]);
    while (q.length) { const u = q.shift(); if (u === i) break; for (const [, v] of adj[u]) if (!seen.has(v)) { seen.add(v); prev[v] = u; q.push(v); } }
    path = [i]; while (path[0] !== origin && prev[path[0]] >= 0) path.unshift(prev[path[0]]);
    if (path[0] !== origin) path = [origin];
    pathEdges = new Set(); routePts = [];
    for (let k = 0; k < path.length - 1; k++) {
      const [e] = adj[path[k]].find(([, v]) => v === path[k + 1]); pathEdges.add(e);
      const pts = edges[e].a === path[k] ? edges[e].pts : edges[e].pts.slice().reverse();
      routePts.push(...(k ? pts.slice(1) : pts));
    }
    routeCum = [0]; routeLen = 0;
    for (let k = 1; k < routePts.length; k++) { routeLen += routePts[k].distanceTo(routePts[k - 1]); routeCum.push(routeLen); }
    writeHot(); paintNodes();
    if (root.classList.contains('has-cursor')) { const tag = d.getElementById('cursor-tag'), hops = path.length - 1; if (tag) tag.textContent = hops + ' hops · ' + (3 + hops * 11) + 'ms'; }
  }
  function writeHot() {
    const arr = hot.geometry.attributes.position.array; let o = 0;
    const put = (e) => { for (let s = 0; s < SEG; s++) { const p = edges[e].pts[s], q = edges[e].pts[s + 1]; arr[o++] = p.x; arr[o++] = p.y; arr[o++] = p.z; arr[o++] = q.x; arr[o++] = q.y; arr[o++] = q.z; } };
    const set = new Set(pathEdges); if (hoverNode >= 0) adj[hoverNode].forEach(([e]) => set.add(e));
    set.forEach(put);
    hot.geometry.setDrawRange(0, o / 3); hot.geometry.attributes.position.needsUpdate = true;
  }
  function paintNodes() {
    const g = nodePts.geometry.attributes, onPath = new Set(path);
    for (let i = 0; i < nodes.length; i++) {
      let c = C.ink, s = CFG.size.node, a = C.dark ? 0.7 : 0.85, ring = 1;
      if (onPath.has(i)) { c = C.sig; s = CFG.size.route; a = 1; ring = 0; }
      if (i === origin) { c = C.ink; s = CFG.size.origin; a = 1; ring = 0; }
      if (i === target) { c = C.alt; s = CFG.size.target; a = 1; ring = 0; }
      g.aColor.setXYZ(i, c.r, c.g, c.b); g.aSize.setX(i, s); g.aAlpha.setX(i, a); g.aRing.setX(i, C.dark ? 0 : ring);
    }
    g.aColor.needsUpdate = g.aSize.needsUpdate = g.aAlpha.needsUpdate = g.aRing.needsUpdate = true;
  }

  const P = { edge: [], dir: [], t: [], speed: [], life: [], kind: [] };
  const R2 = rng(CFG.seed + 7);
  function seedPackets() {
    const total = PACKETS + CFG.burstSlots;
    for (const k in P) P[k] = new Array(total).fill(0);
    for (let i = 0; i < total; i++) {
      P.edge[i] = (R2() * edges.length) | 0; P.dir[i] = R2() < 0.5 ? 0 : 1; P.t[i] = R2();
      P.speed[i] = CFG.packetSpeed * (0.55 + R2() * 0.8); P.kind[i] = i < PACKETS ? 0 : -1; P.life[i] = 0;
    }
  }
  const tmp = new THREE.Vector3();
  function along(e, t, dir, out) {
    const pts = edges[e].pts, f = (dir ? 1 - t : t) * SEG, i = Math.min(SEG - 1, Math.floor(f));
    return out.copy(pts[i]).lerp(pts[i + 1], f - i);
  }
  function hop(i) {
    const e = edges[P.edge[i]], at = P.dir[i] ? e.a : e.b, opts = adj[at];
    const next = opts.length > 1 ? opts.filter(([x]) => x !== P.edge[i]) : opts;
    const [ne] = next[(R2() * next.length) | 0];
    P.edge[i] = ne; P.dir[i] = edges[ne].a === at ? 0 : 1; P.t[i] = 0;
  }
  let burstCursor = 0;
  function burst(from, n) {
    const out = adj[from]; if (!out.length) return;
    for (let k = 0; k < n; k++) {
      const i = PACKETS + (burstCursor++ % CFG.burstSlots), [e] = out[k % out.length];
      P.edge[i] = e; P.dir[i] = edges[e].a === from ? 0 : 1; P.t[i] = -k * 0.04 / out.length;
      P.speed[i] = CFG.packetSpeed * (2 + R2() * 1.2); P.kind[i] = 2; P.life[i] = 1.4 + R2() * 1;
    }
  }
  let clock = 0;
  function updatePackets(dt) {
    const g = packPts.geometry.attributes, pos = g.position, total = PACKETS + CFG.burstSlots;
    for (let i = 0; i < total; i++) {
      const kind = P.kind[i];
      if (kind < 0) { g.aAlpha.setX(i, 0); continue; }
      if (kind === 2) { P.life[i] -= dt; if (P.life[i] <= 0) { P.kind[i] = -1; g.aAlpha.setX(i, 0); continue; } }
      P.t[i] += dt * P.speed[i] / edges[P.edge[i]].len;
      if (P.t[i] >= 1) hop(i);
      along(P.edge[i], Math.max(0, P.t[i]), P.dir[i], tmp); pos.setXYZ(i, tmp.x, tmp.y, tmp.z);
      const c = kind === 2 ? C.alt : C.sig;
      g.aColor.setXYZ(i, c.r, c.g, c.b); g.aRing.setX(i, 0);
      g.aSize.setX(i, kind === 2 ? CFG.size.burst : CFG.size.packet);
      g.aAlpha.setX(i, kind === 2 ? Math.min(1, P.life[i] * 1.5) * (P.t[i] < 0 ? 0 : 1) : (C.dark ? 0.5 : 0.6));
    }
    for (let q = 0; q < 3; q++) {
      const i = total + q;
      if (routePts.length < 2) { g.aAlpha.setX(i, 0); continue; }
      const want = (((clock * CFG.packetSpeed * 1.4) / Math.max(1, routeLen) + q / 3) % 1) * routeLen;
      let k = 0; while (k < routeCum.length - 2 && routeCum[k + 1] < want) k++;
      const segL = (routeCum[k + 1] - routeCum[k]) || 1; tmp.copy(routePts[k]).lerp(routePts[k + 1], (want - routeCum[k]) / segL);
      pos.setXYZ(i, tmp.x, tmp.y, tmp.z); g.aColor.setXYZ(i, C.sig.r, C.sig.g, C.sig.b); g.aSize.setX(i, CFG.size.pulse); g.aAlpha.setX(i, 1); g.aRing.setX(i, 0);
    }
    pos.needsUpdate = g.aColor.needsUpdate = g.aSize.needsUpdate = g.aAlpha.needsUpdate = g.aRing.needsUpdate = true;
  }

  const ringGeo = new THREE.RingGeometry(0.9, 1, 72);
  const rings = Array.from({ length: 9 }, () => {
    const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, fog: false }));
    m.visible = false; m.renderOrder = 4; m.userData = { t: 0, life: 1.7 }; scene.add(m); return m;
  });
  let ringCursor = 0;
  function sonar(i) {
    for (let k = 0; k < 3; k++) {
      const r = rings[ringCursor++ % rings.length];
      r.position.copy(nodes[i]); r.userData.t = -k * 0.17; r.visible = true;
      r.material.color.copy(k ? C.sig : C.alt);
    }
  }
  function updateRings(dt) {
    rings.forEach((r) => {
      if (!r.visible) return;
      const u = r.userData; u.t += dt; const p = u.t / u.life;
      if (p >= 1) { r.visible = false; return; }
      const e = 1 - Math.pow(1 - Math.max(0, p), 3);
      const dist = Math.max(2, r.position.distanceTo(camera.position));
      r.scale.setScalar(dist * (0.01 + e * 0.2)); r.quaternion.copy(camera.quaternion);
      r.material.opacity = p < 0 ? 0 : Math.pow(1 - p, 1.6);
    });
  }

  function applyTheme() {
    readColors();
    scene.fog.color.copy(C.paper);
    lineMat.color.copy(C.ink); lineMat.opacity = C.dark ? 0.16 : 0.17;
    hotMat.color.copy(C.sig); hotMat.opacity = C.dark ? 0.95 : 0.9;
    const blend = C.dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    [nodeMat, packMat].forEach((m) => { m.uniforms.uDark.value = C.dark ? 1 : 0; m.uniforms.uPaper.value.copy(C.paper); m.blending = blend; m.needsUpdate = true; });
    rings.forEach((r) => { r.material.blending = blend; r.material.needsUpdate = true; });
    hotMat.blending = blend; hotMat.needsUpdate = true;
    paintNodes();
  }

  let vw = 1, vh = 1;
  function resize() {
    const w = stage.clientWidth || 1, h = stage.clientHeight || 1;
    if (w === vw && h === vh) return; vw = w; vh = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const scale = renderer.getDrawingBufferSize(new THREE.Vector2()).y / (2 * tanHalf);
    [nodeMat, packMat].forEach((m) => { m.uniforms.uScale.value = scale; m.uniforms.uMax.value = 70 * pixelRatio; });
    const aspect = Math.max(0.55, w / h);
    if (!builtAspect || Math.abs(aspect / builtAspect - 1) > 0.3) {
      builtAspect = aspect; makeNetwork(aspect); makeGeometry(); seedPackets(); target = -1; hoverNode = -1; setTarget(dest);
    }
    kick();
  }

  const ptr = { x: 0, y: 0, nx: 0, ny: 0, inside: false };
  const orbit = { x: 0, y: 0 };
  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const r = canvas.getBoundingClientRect();
    ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.nx = ptr.x / r.width * 2 - 1; ptr.ny = ptr.y / r.height * 2 - 1; ptr.inside = true; kick();
  }, { passive: true });
  stage.addEventListener('pointerleave', () => { ptr.inside = false; kick(); });
  const scr = new THREE.Vector3();
  function nearestOnScreen(x, y, maxPx, nearBias = 0) {
    let best = -1, bd = Infinity;
    for (let i = 0; i < nodes.length; i++) {
      scr.copy(nodes[i]).project(camera); if (scr.z > 1 || scr.z < -1) continue;
      const sx = (scr.x + 1) / 2 * vw, sy = (1 - scr.y) / 2 * vh, dd = (sx - x) ** 2 + (sy - y) ** 2;
      if (dd > maxPx * maxPx) continue;
      const score = dd * (1 + nearBias * Math.max(0, nodes[i].distanceTo(camera.position) - 4) / 10);
      if (score < bd) { bd = score; best = i; }
    }
    return best;
  }
  stage.addEventListener('click', (e) => {
    if (e.target.closest('a,button')) return;
    const r = canvas.getBoundingClientRect(), i = nearestOnScreen(e.clientX - r.left, e.clientY - r.top, 1e5, 1.5);
    if (i < 0 || reduce) return;
    sonar(i); burst(i, 10); kick();
  });

  const hero = d.querySelector('.hero');
  let pTarget = 0, pNow = 0;
  const range = () => Math.max(innerHeight * 0.6, hero.offsetHeight - innerHeight);
  const readScroll = () => { const r = hero.getBoundingClientRect(); pTarget = Math.min(1, Math.max(0, -r.top / range())); };
  if (!reduce) {
    if (W.ScrollTrigger) {
      W.ScrollTrigger.create({ trigger: hero, start: 'top top', end: () => '+=' + range(), invalidateOnRefresh: true, onUpdate: (s) => { pTarget = s.progress; kick(); } });
    } else W.addEventListener('scroll', () => { readScroll(); kick(); }, { passive: true });
    readScroll();
  }

  let visible = true, raf = 0, last = performance.now(), frames = 0, slow = 0, firstDone = false;
  function frame(now) {
    raf = 0; if (!visible || d.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; clock += dt;
    const k = 1 - Math.exp(-dt * CFG.orbit.ease);
    if (!reduce) {
      pNow += (pTarget - pNow) * (1 - Math.exp(-dt * 6));
      const sway = Math.sin(clock * 0.23) * 0.16;
      orbit.x += ((ptr.inside ? ptr.nx : 0) + sway - orbit.x) * k;
      orbit.y += ((ptr.inside ? ptr.ny : 0) - orbit.y) * k;
    }
    const z = CFG.cam.start - pNow * CFG.cam.travel;
    camera.position.set(orbit.x * CFG.orbit.x, -orbit.y * CFG.orbit.y, z);
    camera.lookAt(-orbit.x * CFG.orbit.x * 0.6, orbit.y * CFG.orbit.y * 0.6, z - 18);
    camera.rotateZ(pNow * 0.14);
    camera.updateMatrixWorld();
    const hv = ptr.inside ? nearestOnScreen(ptr.x, ptr.y, CFG.hoverRadius) : -1;
    if (hv !== hoverNode) { hoverNode = hv; setTarget(hv >= 0 ? hv : dest); writeHot(); }
    if (!reduce) { updatePackets(dt); updateRings(dt); } else if (!frames) updatePackets(0);
    renderer.render(scene, camera);
    if (!firstDone) { firstDone = true; root.classList.add('has-3d'); }
    if (++frames < 120) { slow += dt; if (frames === 119 && slow / 119 > 1 / 40 && pixelRatio > 1) { pixelRatio = 1; renderer.setPixelRatio(1); vw = vh = 0; resize(); } }
    if (!reduce) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }

  readColors();
  resize();
  applyTheme();
  new ResizeObserver(() => resize()).observe(stage);
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) kick(); }).observe(canvas);
  d.addEventListener('visibilitychange', kick);
  d.addEventListener('cvh:theme', () => { applyTheme(); kick(); });
  kick();
}
})();
