// The four 3D rings: metal, stones, light. 1 unit is roughly 8.5 mm.
import * as THREE from 'three';
import { ConvexGeometry } from '../vendor/addons/ConvexGeometry.js';
import { OrbitControls } from '../vendor/addons/OrbitControls.js';

export const METALS = { silver: { c: '#e4e6ea', r: .11 }, gold: { c: '#e9b862', r: .13 } };
// a = how strongly the stone absorbs each colour, c = swatch and small-stone colour
export const STONES = {
  clear: { a: [.02, .02, .015], c: '#f2f6fb' }, garnet: { a: [.12, 3.4, 2.9], c: '#a30f24' },
  sapphire: { a: [3.0, 1.5, .12], c: '#1c45b8' }, emerald: { a: [2.7, .22, 1.5], c: '#0d8a55' },
  carnelian: { a: [0, 0, 0], c: '#8e1a08' }, onyx: { a: [0, 0, 0], c: '#050507' }, lapis: { a: [0, 0, 0], c: '#0e2a86' }, jade: { a: [0, 0, 0], c: '#0b5a3a' }
};

// One studio, used both for the metal's reflections and inside the stones
const STUDIO = `
float box(vec3 d, vec3 c, float w, float h){ c = normalize(c); float k = dot(d,c); if(k<=.05) return 0.; vec3 r = normalize(cross(vec3(0.,1.,.001),c)), u = cross(c,r); vec3 p = d/k; return smoothstep(w,w*.78,abs(dot(p,r)))*smoothstep(h,h*.78,abs(dot(p,u))); }
vec3 studio(vec3 d){
  vec3 c = mix(vec3(.02,.022,.027), vec3(.16,.17,.19), smoothstep(-.7,1.,d.y));
  c += vec3(1.,1.,1.02)*3.4*box(d,vec3(0.,1.,.25),.75,.42);
  c += vec3(.93,.97,1.)*4.6*box(d,vec3(-1.,.3,.45),.2,.95);
  c += vec3(1.,.97,.93)*3.8*box(d,vec3(1.,.35,.25),.12,.95);
  c += vec3(1.)*5.5*box(d,vec3(.42,.62,1.),.2,.13);
  c += vec3(.95,.98,1.)*2.2*box(d,vec3(0.,.12,-1.),1.1,.1);
  c += vec3(.9,.95,1.)*1.5*box(d,vec3(-.2,-.75,.7),.8,.2);
  c += vec3(1.)*1.6*box(d,vec3(-.35,.1,1.),.16,.8);
  return c; }
vec3 sparks(vec3 d){ vec2 g = vec2(atan(d.z,d.x)*3.2, d.y*6.); vec2 i = floor(g), f = fract(g)-.5; float h = fract(sin(dot(i,vec2(12.98,78.23)))*43758.5); return vec3(1.)*step(.55,h)*smoothstep(.2,.08,length(f))*7.*smoothstep(-.35,.2,d.y); }`;

const GEM_VS = `varying vec3 vP, vC; void main(){ vP = position; vC = (inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const GEM_FS = n => `precision highp float; varying vec3 vP, vC; uniform vec4 uPl[${n}]; uniform vec3 uA; uniform mat3 uRot; ${STUDIO}
vec3 light(vec3 d){ d = normalize(uRot*d); return studio(d)+sparks(d); }
float fres(float c, float e){ float g = e*e-1.+c*c; if(g<=0.) return 1.; g = sqrt(g); float a=(g-c)/(g+c), b=(c*(g+c)-1.)/(c*(g-c)+1.); return .5*a*a*(1.+b*b); }
void main(){
  vec3 rd = normalize(vP-vC), p = vP, nn = vec3(0.,1.,0.); float m = -9.;
  for(int i=0;i<${n};i++){ float k = dot(uPl[i].xyz,p)-uPl[i].w; if(k>m){ m=k; nn=uPl[i].xyz; } }
  const float I = 2.2; float F = fres(max(dot(-rd,nn),0.),I);
  vec3 col = F*light(reflect(rd,nn)), thr = vec3(1.-F); rd = refract(rd,nn,1./I);
  for(int b=0;b<7;b++){
    float t = 9.; vec3 hn = nn;
    for(int i=0;i<${n};i++){ float k = dot(uPl[i].xyz,rd); if(k>1e-4){ float s=(uPl[i].w-dot(uPl[i].xyz,p))/k; if(s<t && s>1e-4){ t=s; hn=uPl[i].xyz; } } }
    if(t>8.) break; p += rd*t; thr *= exp(-uA*t);
    float f = fres(dot(rd,hn),1./I);
    if(f<.999){ vec3 o = refract(rd,-hn,I); vec3 oR = refract(rd,-hn,I-.05), oB = refract(rd,-hn,I+.05); if(dot(oB,oB)<.01) oB=o; if(dot(oR,oR)<.01) oR=o;
      col += thr*(1.-f)*vec3(light(oR).r, light(o).g, light(oB).b); }
    thr *= f; if(max(thr.r,max(thr.g,thr.b))<.02) break; rd = reflect(rd,hn);
  }
  col += thr*.12; gl_FragColor = vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// ---- stone cuts, described as planes then intersected into a solid
const pl = (az, tilt, px, py, pz) => { const s = Math.sin(tilt), n = [s * Math.cos(az), Math.cos(tilt), s * Math.sin(az)]; return [...n, n[0] * px + n[1] * py + n[2] * pz]; };
const D = Math.PI / 180;
function brilliant() {
  const P = [[0, 1, 0, .34]];
  for (let i = 0; i < 8; i++) {
    const a = i * 45 * D, b = a + 22.5 * D;
    P.push(pl(a, 34.5 * D, Math.cos(a), .03, Math.sin(a)), pl(b, 23 * D, .56 * Math.cos(b), .34, .56 * Math.sin(b)), pl(a, 139.2 * D, Math.cos(a), -.03, Math.sin(a)));
    for (const s of [-1, 1]) { const g = b + s * 11.25 * D; P.push(pl(g, 41 * D, Math.cos(g), .035, Math.sin(g)), pl(g, 137.6 * D, Math.cos(g) * .985, -.03, Math.sin(g) * .985)); }
  }
  for (let i = 0; i < 16; i++) { const a = (i * 22.5 + 11.25) * D; P.push(pl(a, 90 * D, .985 * Math.cos(a), 0, .985 * Math.sin(a))); }
  return P;
}
function emeraldCut(L = 1, W = .7, C = .24) {
  const P = [[0, 1, 0, .26]], k = Math.SQRT1_2;
  const sides = [[0, L], [180, L], [90, W], [270, W], [45, (L + W - C) * k], [135, (L + W - C) * k], [225, (L + W - C) * k], [315, (L + W - C) * k]];
  for (const [deg, d] of sides) {
    const a = deg * D, at = (r, h, t) => P.push(pl(a, t * D, Math.cos(a) * r, h, Math.sin(a) * r));
    at(d, 0, 90); at(d, .03, 47); at(d - .1, .135, 34); at(d, -.03, 128); at(d - .14, -.2, 137); at(d - .32, -.36, 146);
  }
  return P;
}
function solid(P) {
  const pts = [], v = new THREE.Vector3(), M = new THREE.Matrix3();
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) for (let k = j + 1; k < P.length; k++) {
    const a = P[i], b = P[j], c = P[k]; M.set(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    if (Math.abs(M.determinant()) < 1e-4) continue;
    v.set(a[3], b[3], c[3]).applyMatrix3(M.invert());
    if (P.every(q => q[0] * v.x + q[1] * v.y + q[2] * v.z <= q[3] + 1e-5) && !pts.some(o => o.distanceToSquared(v) < 1e-7)) pts.push(v.clone());
  }
  return new ConvexGeometry(pts);
}
const cache = {};
const cut = k => cache[k] ||= (() => { const planes = k === 'em' ? emeraldCut() : brilliant(); return { planes, geo: solid(planes) }; })();

function gem(kind, size) {
  const { planes, geo } = cut(kind);
  const mat = new THREE.ShaderMaterial({ vertexShader: GEM_VS, fragmentShader: GEM_FS(planes.length), uniforms: { uPl: { value: planes.map(p => new THREE.Vector4(...p)) }, uA: { value: new THREE.Vector3() }, uRot: { value: new THREE.Matrix3() } } });
  const m = new THREE.Mesh(geo, mat); m.scale.setScalar(size); m.userData.gem = true;
  m.onBeforeRender = () => mat.uniforms.uRot.value.setFromMatrix4(new THREE.Matrix4().extractRotation(m.matrixWorld));
  return m;
}

// ---- metalwork
const sgn = (v, p) => Math.sign(v) * Math.abs(v) ** p;
function band({ w, t, z = () => 0, R = 1, flat = .8, N = 260, M = 36 }) { // angle 0 is the top of the ring
  const pos = [], idx = [];
  for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, W = w(a), T = t(a), Z = z(a);
    for (let j = 0; j < M; j++) { const f = j / M * Math.PI * 2, r = R + T / 2 + T / 2 * sgn(Math.sin(f), Math.sin(f) > 0 ? flat : .35); pos.push(Math.sin(a) * r, Math.cos(a) * r, Z + W * sgn(Math.cos(f), .7)); } }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M, c = (i + 1) % N * M + j, d = (i + 1) % N * M + (j + 1) % M; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const tube = (pts, r, seg = 40, closed = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), closed), seg, r, 14, closed);
const top = (a, p = 2) => Math.max(0, Math.cos(a)) ** p;

const BUILD = {
  noor(g, metal) {
    const add = geo => g.add(new THREE.Mesh(geo, metal));
    add(band({ w: a => .115 - .03 * top(a, 6), t: a => .13 + .02 * top(a, 4) }));
    const s = gem('br', .46), y = 1.6; s.position.y = y; g.add(s);
    for (let i = 0; i < 6; i++) { const a = (i * 60 + 30) * D, c = Math.cos(a), n = Math.sin(a), at = (r, h) => [c * r, h, n * r];
      add(tube([at(.09, 1.1), at(.24, 1.26), at(.4, 1.48), at(.468, y), at(.445, y + .06), at(.385, y + .1)], .034));
      const tip = new THREE.Mesh(new THREE.SphereGeometry(.038, 18, 14), metal); tip.position.set(...at(.385, y + .1)); g.add(tip); }
    const rail = new THREE.TorusGeometry(.265, .024, 14, 80); rail.rotateX(Math.PI / 2); rail.translate(0, 1.33, 0); add(rail);
  },
  aqeeq(g, metal) {
    const add = geo => g.add(new THREE.Mesh(geo, metal));
    add(band({ w: a => .2 + .3 * top(a, 2.2), t: a => .13 + .13 * top(a, 3), flat: .62 }));
    const sx = .5, sz = .66, y = 1.2;
    const lathe = p => { const l = new THREE.LatheGeometry(p.map(q => new THREE.Vector2(...q)), 120); l.scale(sx, 1, sz); l.translate(0, y, 0); return l; };
    add(lathe([[.7, -.16], [.98, -.06], [1.1, .02], [1.12, .06], [1.08, .1], [1.0, .115], [.98, .17], [.95, .2], [.915, .195], [.9, .1]]));
    const n = 58, beads = new THREE.InstancedMesh(new THREE.SphereGeometry(.027, 14, 10), metal, n), M = new THREE.Matrix4();
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; M.makeTranslation(Math.cos(a) * 1.055 * sx, y + .115, Math.sin(a) * 1.055 * sz); beads.setMatrixAt(i, M); } g.add(beads);
    const cab = new THREE.SphereGeometry(1, 90, 40, 0, Math.PI * 2, 0, Math.PI / 2); cab.scale(sx * .925, .23, sz * .925);
    const m = new THREE.Mesh(cab, new THREE.MeshPhysicalMaterial({ roughness: .22, clearcoat: 1, clearcoatRoughness: .03, sheen: .4, sheenRoughness: .5 })); m.position.y = y + .12; m.userData.stone = true; g.add(m);
  },
  mawj(g, metal) {
    const wave = (a, k) => k * .2 + .06 * Math.sin(6 * a + .5);
    for (const k of [-1, 0, 1]) g.add(new THREE.Mesh(band({ w: () => k ? .07 : .115, t: a => (k ? .15 : .11), z: a => wave(a, k), flat: .9 }), metal));
    const n = 44, st = new THREE.InstancedMesh(cut('br').geo, new THREE.MeshPhysicalMaterial({ metalness: .55, roughness: .02, flatShading: true, clearcoat: 1, envMapIntensity: 1.9 }), n), o = new THREE.Object3D();
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r = 1.12; o.position.set(Math.sin(a) * r, Math.cos(a) * r, wave(a, 0)); o.rotation.set(0, 0, -a); o.scale.setScalar(.078); o.updateMatrix(); st.setMatrixAt(i, o.matrix); }
    st.userData.stone = true; g.add(st);
  },
  dijla(g, metal) {
    const add = geo => g.add(new THREE.Mesh(geo, metal)), K = 13;
    for (const p of [0, Math.PI]) { const pts = []; for (let i = 0; i < 300; i++) { const a = i / 300 * Math.PI * 2, r = 1.1 + .06 * Math.cos(K * a + p); pts.push([Math.sin(a) * r, Math.cos(a) * r, .075 * Math.sin(K * a + p)]); } add(tube(pts, .066, 900, true)); }
    const S = .5, y = 1.52, s = gem('em', S); s.position.y = y; g.add(s);
    const L = S, W = .7 * S, C = .13, loop = (k, h, r) => { const a = L * k, b = W * k, c = C * k; const q = [[a, b - c], [a - c, b], [-a + c, b], [-a, b - c], [-a, -b + c], [-a + c, -b], [a - c, -b], [a, -b + c]]; const path = new THREE.CurvePath(); q.forEach((e, i) => { const f = q[(i + 1) % 8]; path.add(new THREE.LineCurve3(new THREE.Vector3(e[0], h, e[1]), new THREE.Vector3(f[0], h, f[1]))); }); add(new THREE.TubeGeometry(path, 240, r, 12, true)); };
    loop(.97, y - .045, .03); loop(.62, y - .24, .024);
    for (const i of [-1, 1]) for (const j of [-1, 1]) { const u = L - C / 2, v = W - C / 2, at = (k, h) => [i * u * k, h, j * v * k];
      add(tube([at(.2, 1.12), at(.55, 1.26), at(.95, y - .1), at(1.05, y), at(1.0, y + .06), at(.88, y + .085)], .036));
      const tip = new THREE.Mesh(new THREE.SphereGeometry(.04, 18, 14), metal); tip.position.set(...at(.88, y + .085)); g.add(tip); }
  }
};

export function makeStage(canvas, { preserve = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: preserve, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .95;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(27, 1, .1, 50);
  const room = new THREE.Scene(); room.add(new THREE.Mesh(new THREE.SphereGeometry(5, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec3 v; ${STUDIO} void main(){ gl_FragColor = vec4(studio(normalize(v)),1.); }` })));
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(room, .012).texture; pm.dispose();
  const metal = new THREE.MeshPhysicalMaterial({ metalness: 1 }); let ring;
  const api = {
    renderer, scene, camera,
    show(id) { if (ring) scene.remove(ring); ring = new THREE.Group(); BUILD[id](ring, metal); ring.position.y = -.34 + (id === 'mawj' ? .34 : 0); scene.add(ring); return api; },
    metal(k) { const m = METALS[k]; metal.color.set(m.c); metal.roughness = m.r; return api; },
    stone(k) { const s = STONES[k]; ring.traverse(o => { if (o.userData.gem) o.material.uniforms.uA.value.set(...s.a).multiplyScalar(1.15); else if (o.userData.stone) o.material.color.set(s.c); }); return api; },
    size(w, h, dpr) { renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < .8 ? 27 * Math.min(1.5, .8 / (w / h)) : 27; camera.updateProjectionMatrix(); return api; },
    draw() { renderer.render(scene, camera); }
  };
  camera.position.set(2.5, 3.6, 5.9); camera.lookAt(0, 0, 0);
  return api;
}

export function viewer(canvas, id, { metal, stone, still }) {
  const s = makeStage(canvas).show(id).metal(metal).stone(stone), c = new OrbitControls(s.camera, canvas);
  Object.assign(c, { enableDamping: true, enablePan: false, enableZoom: false, rotateSpeed: .8, autoRotate: !still, autoRotateSpeed: 1.1, minPolarAngle: .35, maxPolarAngle: 1.75 });
  canvas.style.touchAction = 'pan-y';
  let dirty = true, seen = true, idle; c.addEventListener('change', () => dirty = true);
  c.addEventListener('start', () => { c.autoRotate = false; clearTimeout(idle); }); c.addEventListener('end', () => { if (!still) idle = setTimeout(() => c.autoRotate = true, 4000); });
  let dpr = Math.min(devicePixelRatio, 2), slow = 0, last = 0;
  const fit = () => { const r = canvas.getBoundingClientRect(); if (r.width) { s.size(r.width, r.height, dpr); dirty = true; } };
  new ResizeObserver(fit).observe(canvas); new IntersectionObserver(e => seen = e[0].isIntersecting).observe(canvas); fit();
  s.renderer.setAnimationLoop(t => { const dt = t - last; last = t; if (!seen) return; c.update(); if (!dirty) return; dirty = false; s.draw();
    if (dt > 30 && dt < 250) { if (++slow > 60 && dpr > 1) { dpr = Math.max(1, dpr - .5); slow = 0; fit(); } } else slow = Math.max(0, slow - 1); });
  return { metal: k => { s.metal(k); dirty = true; }, stone: k => { s.stone(k); dirty = true; }, turn(dx) { const a = s.camera.position; a.applyAxisAngle(new THREE.Vector3(0, 1, 0), dx); dirty = true; } };
}
