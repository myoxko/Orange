/*
 * Orange Cosmos 캐릭터 — 사이트 3D 캐릭터(유리 캐릭터) 코드만 뺀 파일
 * 출처: 하임 수정본(v19)의 oc3d 번들 → 캐릭터 만들기(makeAvatar)와 그에 필요한 재질·얼굴·도형 코드만 (로직 그대로, 줄바꿈만)
 *
 * 필요한 것: three.js r186 (window.THREE 또는 import 후 OrangeCharacter.init(THREE))
 * 결과: window.OrangeCharacter
 *   .PRESETS / .TINTS / .MAT_LABELS / .HEAD_LABELS / .ACC_LABELS / .EYE_LABELS  — 커스텀 선택지(한글 이름 포함)
 *   .createEnv(renderer)            — 캐릭터 유리 재질용 환경맵(사이트와 같은 RoomEnvironment)
 *   .makeAvatar(envMap, look)       — 캐릭터 { root, setLook(look), update(t, camera, {motion}), setGlow(bool), setOpacity(a, body) }
 *   .portrait(look, size)           — 사이트와 같은 정면 초상 PNG(dataURL). 얼굴 텍스처가 준비된 뒤 호출(.whenReady)
 *   .faceSVG(look) / .preloadFaces() / .facesReady(look) / .whenReady(look)
 * look 예: { head:'cat', acc:'none', mat:'glass', tint:'frost', eyes:'cat', nose:'tri', mouth:'smile', cheeks:true }
 */
(function (root, factory) {
  const api = { init: (THREE) => Object.assign(api, factory(THREE)) };
  root.OrangeCharacter = api;
  if (root.THREE) api.init(root.THREE);
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis, function (THREE) {
  if (!THREE) throw new Error('three.js r186이 필요해요');
  if (!THREE) throw new Error('three.js가 먼저 필요해요 (vendor/oc3d.bundle.js 또는 three r186)');
  const ml = THREE;
  const mr = THREE.ACESFilmicToneMapping;
  const si = THREE.AmbientLight;
  const ve = THREE.BufferAttribute;
  const Rs = THREE.CatmullRomCurve3;
  const hn = THREE.DirectionalLight;
  const ze = THREE.DoubleSide;
  const vr = THREE.DynamicDrawUsage;
  const ii = THREE.HemisphereLight;
  const Ui = THREE.OctahedronGeometry;
  const zi = THREE.OrthographicCamera;
  const Ls = THREE.PMREMGenerator;
  const xi = THREE.Path;
  const Be = THREE.PerspectiveCamera;
  const en = THREE.PlaneGeometry;
  const Wn = THREE.RingGeometry;
  const Fi = THREE.ShapeGeometry;
  const Ye = THREE.Sphere;
  const lt = THREE.Vector2;
  const Ga = THREE.WebGLRenderer;
const qn = THREE.AdditiveBlending;
const nn = THREE.BackSide;
const qe = THREE.Box3;
const De = THREE.BoxGeometry;
const Jt = THREE.BufferGeometry;
const Li = THREE.CanvasTexture;
const Di = THREE.CircleGeometry;
const Mt = THREE.Color;
const As = THREE.ConeGeometry;
const ln = THREE.CylinderGeometry;
const Mn = THREE.Euler;
const Vn = THREE.ExtrudeGeometry;
const Tt = THREE.Float32BufferAttribute;
const He = THREE.Group;
const Ni = THREE.IcosahedronGeometry;
const sr = THREE.InstancedMesh;
const Si = THREE.MathUtils;
const ae = THREE.Matrix3;
const Wt = THREE.Matrix4;
const Yt = THREE.Mesh;
const Me = THREE.MeshBasicMaterial;
const cr = THREE.MeshLambertMaterial;
const ei = THREE.MeshPhysicalMaterial;
const Oe = THREE.MeshStandardMaterial;
const Ee = THREE.Object3D;
const Xn = THREE.PointLight;
const Xe = THREE.Quaternion;
const wa = THREE.Raycaster;
const Ss = THREE.RepeatWrapping;
const ke = THREE.SRGBColorSpace;
const kn = THREE.Scene;
const Ue = THREE.ShaderMaterial;
const sn = THREE.Shape;
const dn = THREE.SphereGeometry;
const es = THREE.Sprite;
const Ci = THREE.SpriteMaterial;
const Sn = THREE.TorusGeometry;
const C = THREE.Vector3;
var xl = class extends kn {
  constructor() {
    (super(), (this.name = "RoomEnvironment"), (this.position.y = -3.5));
    let t = new De();
    t.deleteAttribute("uv");
    let e = new Oe({ side: nn }),
      n = new Oe(),
      i = new Xn(16777215, 900, 28, 2);
    (i.position.set(0.418, 16.199, 0.3), this.add(i));
    let r = new Yt(t, e);
    (r.position.set(-0.757, 13.219, 0.717), r.scale.set(31.713, 28.305, 28.591), this.add(r));
    let a = new sr(t, n, 6),
      o = new Ee();
    (o.position.set(-10.906, 2.009, 1.846),
      o.rotation.set(0, -0.195, 0),
      o.scale.set(2.328, 7.905, 4.651),
      o.updateMatrix(),
      a.setMatrixAt(0, o.matrix),
      o.position.set(-5.607, -0.754, -0.758),
      o.rotation.set(0, 0.994, 0),
      o.scale.set(1.97, 1.534, 3.955),
      o.updateMatrix(),
      a.setMatrixAt(1, o.matrix),
      o.position.set(6.167, 0.857, 7.803),
      o.rotation.set(0, 0.561, 0),
      o.scale.set(3.927, 6.285, 3.687),
      o.updateMatrix(),
      a.setMatrixAt(2, o.matrix),
      o.position.set(-2.017, 0.018, 6.124),
      o.rotation.set(0, 0.333, 0),
      o.scale.set(2.002, 4.566, 2.064),
      o.updateMatrix(),
      a.setMatrixAt(3, o.matrix),
      o.position.set(2.291, -0.756, -2.621),
      o.rotation.set(0, -0.286, 0),
      o.scale.set(1.546, 1.552, 1.496),
      o.updateMatrix(),
      a.setMatrixAt(4, o.matrix),
      o.position.set(-2.193, -0.369, -5.547),
      o.rotation.set(0, 0.516, 0),
      o.scale.set(3.875, 3.487, 2.986),
      o.updateMatrix(),
      a.setMatrixAt(5, o.matrix),
      this.add(a));
    let c = new Yt(t, Wa(50));
    (c.position.set(-16.116, 14.37, 8.208), c.scale.set(0.1, 2.428, 2.739), this.add(c));
    let l = new Yt(t, Wa(50));
    (l.position.set(-16.109, 18.021, -8.207), l.scale.set(0.1, 2.425, 2.751), this.add(l));
    let h = new Yt(t, Wa(17));
    (h.position.set(14.904, 12.198, -1.832), h.scale.set(0.15, 4.265, 6.331), this.add(h));
    let d = new Yt(t, Wa(43));
    (d.position.set(-0.462, 8.89, 14.52), d.scale.set(4.38, 5.441, 0.088), this.add(d));
    let u = new Yt(t, Wa(20));
    (u.position.set(3.235, 11.486, -12.541), u.scale.set(2.5, 2, 0.1), this.add(u));
    let f = new Yt(t, Wa(100));
    (f.position.set(0, 20, 0), f.scale.set(1, 0.1, 1), this.add(f));
  }
  dispose() {
    let t = new Set();
    this.traverse((e) => {
      e.isMesh && (t.add(e.geometry), t.add(e.material));
    });
    for (let e of t) e.dispose();
  }
};
function Wa(s) {
  return new cr({ color: 0, emissive: 16777215, emissiveIntensity: s });
}
var _l = new C();
function oi(s, t, e, n, i, r) {
  let a = (2 * Math.PI * i) / 4,
    o = Math.max(r - 2 * i, 0),
    c = Math.PI / 4;
  (_l.copy(t), (_l[n] = 0), _l.normalize());
  let l = (0.5 * a) / (a + o),
    h = 1 - _l.angleTo(s) / c;
  return Math.sign(_l[e]) === 1 ? h * l : o / (a + o) + l + l * (1 - h);
}
var ld = class s extends De {
  constructor(t = 1, e = 1, n = 1, i = 2, r = 0.1) {
    let a = i * 2 + 1;
    if (
      ((r = Math.min(t / 2, e / 2, n / 2, r)),
      super(1, 1, 1, a, a, a),
      (this.type = "RoundedBoxGeometry"),
      (this.parameters = { width: t, height: e, depth: n, segments: i, radius: r }),
      a === 1)
    )
      return;
    let o = this.toNonIndexed();
    ((this.index = null),
      (this.attributes.position = o.attributes.position),
      (this.attributes.normal = o.attributes.normal),
      (this.attributes.uv = o.attributes.uv));
    let c = new C(),
      l = new C(),
      h = new C(t, e, n).divideScalar(2).subScalar(r),
      d = this.attributes.position.array,
      u = this.attributes.normal.array,
      f = this.attributes.uv.array,
      m = d.length / 6,
      _ = new C(),
      p = 0.5 / a;
    for (let g = 0, x = 0; g < d.length; g += 3, x += 2)
      switch (
        (c.fromArray(d, g),
        l.copy(c),
        (l.x -= Math.sign(l.x) * p),
        (l.y -= Math.sign(l.y) * p),
        (l.z -= Math.sign(l.z) * p),
        l.normalize(),
        (d[g + 0] = h.x * Math.sign(c.x) + l.x * r),
        (d[g + 1] = h.y * Math.sign(c.y) + l.y * r),
        (d[g + 2] = h.z * Math.sign(c.z) + l.z * r),
        (u[g + 0] = l.x),
        (u[g + 1] = l.y),
        (u[g + 2] = l.z),
        Math.floor(g / m))
      ) {
        case 0:
          (_.set(1, 0, 0), (f[x + 0] = oi(_, l, "z", "y", r, n)), (f[x + 1] = 1 - oi(_, l, "y", "z", r, e)));
          break;
        case 1:
          (_.set(-1, 0, 0),
            (f[x + 0] = 1 - oi(_, l, "z", "y", r, n)),
            (f[x + 1] = 1 - oi(_, l, "y", "z", r, e)));
          break;
        case 2:
          (_.set(0, 1, 0), (f[x + 0] = 1 - oi(_, l, "x", "z", r, t)), (f[x + 1] = oi(_, l, "z", "x", r, n)));
          break;
        case 3:
          (_.set(0, -1, 0),
            (f[x + 0] = 1 - oi(_, l, "x", "z", r, t)),
            (f[x + 1] = 1 - oi(_, l, "z", "x", r, n)));
          break;
        case 4:
          (_.set(0, 0, 1),
            (f[x + 0] = 1 - oi(_, l, "x", "y", r, t)),
            (f[x + 1] = 1 - oi(_, l, "y", "x", r, e)));
          break;
        case 5:
          (_.set(0, 0, -1), (f[x + 0] = oi(_, l, "x", "y", r, t)), (f[x + 1] = 1 - oi(_, l, "y", "x", r, e)));
          break;
      }
  }
  static fromJSON(t) {
    return new s(t.width, t.height, t.depth, t.segments, t.radius);
  }
};
var hd = class extends Jt {
    constructor(t = new Yt(), e = new C(), n = new Mn(), i = new C(1, 1, 1)) {
      super();
      let r = [],
        a = [],
        o = [],
        c = new C(),
        l = new ae().getNormalMatrix(t.matrixWorld),
        h = new Wt();
      (h.makeRotationFromEuler(n), h.setPosition(e));
      let d = new Wt();
      (d.copy(h).invert(),
        u(),
        this.setAttribute("position", new Tt(r, 3)),
        this.setAttribute("uv", new Tt(o, 2)),
        a.length > 0 && this.setAttribute("normal", new Tt(a, 3)));
      function u() {
        let p = [],
          g = new C(),
          x = new C(),
          M = t.geometry,
          y = M.attributes.position,
          b = M.attributes.normal;
        if (M.index !== null) {
          let S = M.index;
          for (let w = 0; w < S.count; w++)
            (g.fromBufferAttribute(y, S.getX(w)),
              b ? (x.fromBufferAttribute(b, S.getX(w)), f(p, g, x)) : f(p, g));
        } else {
          if (y === void 0) return;
          for (let S = 0; S < y.count; S++)
            (g.fromBufferAttribute(y, S), b ? (x.fromBufferAttribute(b, S), f(p, g, x)) : f(p, g));
        }
        ((p = m(p, c.set(1, 0, 0))),
          (p = m(p, c.set(-1, 0, 0))),
          (p = m(p, c.set(0, 1, 0))),
          (p = m(p, c.set(0, -1, 0))),
          (p = m(p, c.set(0, 0, 1))),
          (p = m(p, c.set(0, 0, -1))));
        for (let S = 0; S < p.length; S++) {
          let w = p[S];
          (o.push(0.5 + w.position.x / i.x, 0.5 + w.position.y / i.y),
            w.position.applyMatrix4(h),
            r.push(w.position.x, w.position.y, w.position.z),
            w.normal !== null && a.push(w.normal.x, w.normal.y, w.normal.z));
        }
      }
      function f(p, g, x = null) {
        (g.applyMatrix4(t.matrixWorld),
          g.applyMatrix4(d),
          x ? (x.applyNormalMatrix(l), p.push(new yl(g.clone(), x.clone()))) : p.push(new yl(g.clone())));
      }
      function m(p, g) {
        let x = [],
          M = 0.5 * Math.abs(i.dot(g));
        for (let y = 0; y < p.length; y += 3) {
          let b = 0,
            S,
            w,
            v,
            T,
            R = p[y + 0].position.dot(g) - M,
            P = p[y + 1].position.dot(g) - M,
            D = p[y + 2].position.dot(g) - M,
            U = R > 0,
            L = P > 0,
            H = D > 0;
          switch (((b = (U ? 1 : 0) + (L ? 1 : 0) + (H ? 1 : 0)), b)) {
            case 0: {
              (x.push(p[y]), x.push(p[y + 1]), x.push(p[y + 2]));
              break;
            }
            case 1: {
              if (
                (U && ((S = p[y + 1]), (w = p[y + 2]), (v = _(p[y], S, g, M)), (T = _(p[y], w, g, M))), L)
              ) {
                ((S = p[y]),
                  (w = p[y + 2]),
                  (v = _(p[y + 1], S, g, M)),
                  (T = _(p[y + 1], w, g, M)),
                  x.push(v),
                  x.push(w.clone()),
                  x.push(S.clone()),
                  x.push(w.clone()),
                  x.push(v.clone()),
                  x.push(T));
                break;
              }
              (H && ((S = p[y]), (w = p[y + 1]), (v = _(p[y + 2], S, g, M)), (T = _(p[y + 2], w, g, M))),
                x.push(S.clone()),
                x.push(w.clone()),
                x.push(v),
                x.push(T),
                x.push(v.clone()),
                x.push(w.clone()));
              break;
            }
            case 2: {
              (U ||
                ((S = p[y].clone()),
                (w = _(S, p[y + 1], g, M)),
                (v = _(S, p[y + 2], g, M)),
                x.push(S),
                x.push(w),
                x.push(v)),
                L ||
                  ((S = p[y + 1].clone()),
                  (w = _(S, p[y + 2], g, M)),
                  (v = _(S, p[y], g, M)),
                  x.push(S),
                  x.push(w),
                  x.push(v)),
                H ||
                  ((S = p[y + 2].clone()),
                  (w = _(S, p[y], g, M)),
                  (v = _(S, p[y + 1], g, M)),
                  x.push(S),
                  x.push(w),
                  x.push(v)));
              break;
            }
            case 3:
              break;
          }
        }
        return x;
      }
      function _(p, g, x, M) {
        let y = p.position.dot(x) - M,
          b = g.position.dot(x) - M,
          S = y / (y - b),
          w = new C(
            p.position.x + S * (g.position.x - p.position.x),
            p.position.y + S * (g.position.y - p.position.y),
            p.position.z + S * (g.position.z - p.position.z),
          ),
          v = null;
        return (
          p.normal !== null &&
            g.normal !== null &&
            (v = new C(
              p.normal.x + S * (g.normal.x - p.normal.x),
              p.normal.y + S * (g.normal.y - p.normal.y),
              p.normal.z + S * (g.normal.z - p.normal.z),
            )),
          new yl(w, v)
        );
      }
    }
  },
  yl = class {
    constructor(t, e = null) {
      ((this.position = t), (this.normal = e));
    }
    clone() {
      let t = this.position.clone(),
        e = this.normal !== null ? this.normal.clone() : null;
      return new this.constructor(t, e);
    }
  };
var le = C,
  ci = Xe,
  pn = 5.2,
  Er = new le(0, Math.cos(0.32), -Math.sin(0.32)),
  wb = new le(0, 0.84, 0.54).normalize(),
  fd = new le(0, 1, 0),
  Ab = ["home", "village", "museum"],
  Bp = Ab.map((s, t) => {
    let e = Si.degToRad(-35 - 120 * t),
      n = new le(Math.sin(e), 0, Math.cos(e));
    return (n.applyAxisAngle(new le(1, 0, 0), -0.32), { id: s, normal: n });
  }),
  Ds = (s) => Math.max(0, Math.min(1, s)),
  Rb = (s) => 1 - Math.pow(1 - Ds(s), 3),
  Tl = (s) => {
    let t = Ds(s);
    return t * t * (3 - 2 * t);
  };
var Xa = `
  varying vec3 direction;
  varying vec3 viewNormal;
  void main() {
    direction = normal;
    viewNormal = normalMatrix * normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,
  Pb = `
  varying vec3 direction;
  varying vec3 viewNormal;
  #ifdef PLATE
  varying float relief;
  #endif
  void main() {
    vec3 p = normalize(direction);
    float sweep = -0.65*p.x + 0.30*sin(2.6*p.y + 1.4*p.z) - 0.22*p.z;
    vec3 blue = vec3(0.16, 0.225, 0.69);
    vec3 violet = vec3(0.28, 0.105, 0.59);
    vec3 colour = mix(blue, violet, smoothstep(-0.50, 0.81, sweep));
    vec3 n = normalize(viewNormal);
    float coolAccent = pow(max(dot(n, normalize(vec3(0.96, 0.36, 0.09))), 0.0), 9.0);
    colour = mix(colour, vec3(0.13, 0.48, 0.72), 0.69*coolAccent);
    float warmEdge = pow(max(dot(n, normalize(vec3(0.88,-0.45,0.03))),0.0), 12.0);
    colour = mix(colour, vec3(0.82,0.42,0.29), 0.34*warmEdge);
    #ifdef CYAN_SPACE
    float light = smoothstep(-0.5, 0.9, dot(n, normalize(vec3(-0.55,0.65,0.45))));
    colour = mix(vec3(0.012,0.018,0.07), colour, 0.22 + 0.78*light);
    float edgeFacing = abs(n.z);
    #ifdef CYAN_MAIN
    edgeFacing = abs(dot(n, normalize(vec3(17.0,11.0,34.0))));
    #endif
    float edge = pow(1.0-edgeFacing, 2.6);
    float side = smoothstep(-0.25, 0.8, dot(n.xy, normalize(vec2(-0.7,0.7))));
    #ifdef CYAN_MAIN
    float colourHeight = n.y + 0.12*n.x + 0.06*sin(3.0*n.x);
    vec3 lowColour=vec3(0.035,0.025,0.16), midColour=vec3(0.055,0.12,0.82);
    vec3 highColour=vec3(0.10,0.54,0.77), accentColour=vec3(0.44,0.72,0.53);
    vec3 interior = mix(lowColour,midColour, smoothstep(-0.72,0.12,colourHeight));
    interior = mix(interior,highColour, smoothstep(0.05,0.85,colourHeight));
    interior = mix(interior,accentColour, 0.38*smoothstep(0.62,0.98,colourHeight));
    float interiorMask = smoothstep(0.50,0.82,abs(n.z));
    colour = mix(colour,interior,interiorMask);
    #endif
    float rimMix = edge*side*0.87;
    #ifdef CYAN_MAIN
    float limb = pow(1.0-abs(n.z),1.35);
    float variation = 0.46 + 0.16*n.y + 0.08*sin(3.0*atan(n.y,n.x)+0.7);
    float continuation = limb*variation;
    rimMix = max(rimMix,continuation);
    #endif
    vec3 rimColour=vec3(0.015,0.66,0.79);
    colour = mix(colour, rimColour, rimMix);
    #endif
    #ifdef PLATE
    #ifdef PLATE_VARIANT
    colour *= 0.88 * relief;
    #else
    float topTint = 0.09 * smoothstep(0.66, 1.0, relief);
    colour = mix(colour, vec3(1.0), topTint) * relief;
    #endif
    #endif
    gl_FragColor = vec4(colour, uOpacity);
  }
`,
  vl =
    `uniform float uOpacity;
` + Pb,
  Lb = `
  varying vec3 direction;
  uniform vec3 innerTint, outerTint;
  uniform float fingertip;
  void main() {
    float blend = smoothstep(-0.9, 0.9, normalize(direction).x);
    vec3 orange = mix(vec3(0.98,0.28,0.12), vec3(1.0,0.53,0.18), blend);
    float tip = dot(normalize(direction), vec3(0.8,-0.6,0.0));
    vec3 tint = mix(innerTint, outerTint, smoothstep(0.70,0.95,tip));
    gl_FragColor = vec4(mix(orange,tint,fingertip*smoothstep(0.48,0.91,tip)),1.0);
  }
`,
  Qg = `
  varying vec2 coord;
  void main() {
    coord = uv * 2.0 - 1.0;
    vec4 center = modelViewMatrix * vec4(0.0,0.0,0.0,1.0);
    center.xy += position.xy * length(modelViewMatrix[0].xyz);
    gl_Position = projectionMatrix * center;
  }
`,
  Db = `
  varying vec2 coord;
  void main() {
    float d = length(coord);
    float glow = exp(-6.5*d*d) * (1.0-smoothstep(0.75,1.0,d));
    gl_FragColor = vec4(1.0,0.27,0.045,0.42*glow);
  }
`,
  Nb = `
  varying vec3 direction;
  varying vec3 viewNormal;
  uniform float reveal;
  uniform vec3 innerTint, outerTint;
  uniform float lilac;
  float eyeDistance(vec2 p) {
    vec2 eye = vec2(abs(p.x) - 0.22, p.y - 0.12);
    eye.y -= clamp(eye.y, -0.14, 0.14);
    return length(eye) - 0.082;
  }
  void main() {
    vec3 n = normalize(direction);
    vec3 orange = mix(vec3(0.98,0.28,0.12), vec3(1.0,0.53,0.18), smoothstep(-0.9,0.9,n.x));
    vec3 v = normalize(viewNormal);
    float rim = pow(1.0 - abs(v.z), 1.6) * smoothstep(0.1, 0.95, dot(v.xy, vec2(0.8,-0.6)));
    orange = mix(orange, (innerTint + vec3(0.0,0.03,0.0)), reveal * rim);
    orange = mix(orange, outerTint, lilac * smoothstep(0.19,0.82,rim) * 0.86);
    float d = eyeDistance(n.xy);
    float aa = max(fwidth(d)*0.65, 0.008);
    float eye = 1.0 - smoothstep(-aa, aa, d);
    float inset = 1.0 - smoothstep(0.0, aa, d - 0.024);
    vec3 detail = mix(orange, orange*0.78, inset);
    detail = mix(detail, vec3(1.0,0.96,0.85), eye);
    gl_FragColor = vec4(mix(orange, detail, reveal * smoothstep(0.65,0.8,n.z)), 1.0);
  }
`,
  Ub = `varying vec2 coord;
  uniform float strength;
  uniform vec3 innerTint, outerTint;
  uniform float lilac;
  void main() {
    float r = length(coord);
    float edge = exp(-mix(80.0,60.0,lilac) * pow(r - 0.67, 2.0));
    float side = smoothstep(0.12, 0.68, dot(coord, vec2(0.8,-0.6)));
    vec3 tint = mix((innerTint - vec3(0.0,0.03,0.06)), outerTint, lilac*smoothstep(0.67,0.80,r));
    gl_FragColor = vec4(tint,(0.45+0.12*lilac)*strength*side*edge);
  }`,
  jg = {},
  Wi = (s, t) => jg[s] || (jg[s] = t()),
  Te = (s = 1, t = 24, e = 16, ...n) => Wi(`s${s},${t},${e},${n.join(",")}`, () => new dn(s, t, e, ...n)),
  m1 = (s, t, e) => Wi(`b${s},${t},${e}`, () => new De(s, t, e)),
  Ve = (s, t, e, n, ...i) => Wi(`c${s},${t},${e},${n},${i.join(",")}`, () => new ln(s, t, e, n, ...i)),
  qa = (s, t, e, n, i) => Wi(`t${s},${t},${e},${n},${i}`, () => new Sn(s, t, e, n, i)),
  Ns = (s, t, e, n) => Wi(`ci${s},${t},${e},${n}`, () => new Di(s, t, e, n)),
  wl = (s, t, e, ...n) => Wi(`co${s},${t},${e},${n.join(",")}`, () => new As(s, t, e, ...n)),
  Al = (s = 1, t = 0) => Wi(`i${s},${t}`, () => new Ni(s, t));
function Et(s, t = {}) {
  let e = new He();
  return (g1(e, t), s && s.add(e), e);
}
function g1(s, t) {
  return (
    t.p && s.position.set(...t.p),
    t.r && s.rotation.set(...t.r),
    t.rx != null && (s.rotation.x = t.rx),
    t.ry != null && (s.rotation.y = t.ry),
    t.rz != null && (s.rotation.z = t.rz),
    t.s != null && (Array.isArray(t.s) ? s.scale.set(...t.s) : s.scale.setScalar(t.s)),
    t.q && s.quaternion.copy(t.q),
    t.order != null && (s.renderOrder = t.order),
    s
  );
}
function st(s, t, e, n = {}) {
  let i = new Yt(t, e);
  return (g1(i, n), s.add(i), i);
}
var ds = {
    sky: { l: "\uD478\uB978 \uBE5B", c: "#4aa6ff", g: "#e4f2ff" },
    frost: { l: "\uD770 \uBE5B", c: "#dfe8ff", g: "#ffffff" },
    peach: { l: "\uB178\uC744 \uBE5B", c: "#ff9a6a", g: "#ffe8da" },
    moss: { l: "\uC232 \uBE5B", c: "#6fd69a", g: "#e2fbe9" },
    lilac: { l: "\uBCF4\uB77C \uBE5B", c: "#a98bff", g: "#efe9ff" },
  },
  sE = {
    satin: "\uBC18\uBB34\uAD11 \uC720\uB9AC",
    jelly: "\uC824\uB9AC",
    mist: "\uC548\uAC1C",
    glass: "\uC720\uB9AC",
    pearl: "\uC9C4\uC8FC",
    starry: "\uBCC4\uBC24",
    cloud: "\uAD6C\uB984",
    bubble: "\uBE44\uB217\uBC29\uC6B8",
    neon: "\uB124\uC628",
  },
  rE = {
    round: "\uB3D9\uAE00",
    wide: "\uB113\uC801",
    square: "\uB124\uBAA8",
    rice: "\uC8FC\uBA39\uBC25",
    tuft: "\uBB49\uAC8C \uD639",
    cloud: "\uAD6C\uB984",
    perm: "\uBF40\uAE00 \uD30C\uB9C8",
    bear: "\uACF0 \uADC0",
    cat: "\uACE0\uC591\uC774 \uADC0",
    antenna: "\uB354\uB4EC\uC774",
  },
  aE = {
    none: "\uC5C6\uC74C",
    headset: "\uD5E4\uB4DC\uC14B",
    crown: "\uC655\uAD00",
    halo: "\uACE0\uB9AC",
    sprout: "\uC0C8\uC2F9",
    star: "\uBCC4",
  },
  v1 = {
    site: {
      l: "\uAE30\uBCF8",
      look: { head: "round", acc: "none", mat: "satin", tint: "sky", eyes: "site" },
    },
    walk: {
      l: "\uBC24\uC0B0\uCC45",
      look: { head: "round", acc: "headset", mat: "jelly", tint: "sky", eyes: "sleep" },
    },
    glasscat: {
      l: "\uC720\uB9AC \uACE0\uC591\uC774",
      look: { head: "cat", acc: "none", mat: "glass", tint: "frost", eyes: "cat", nose: "tri" },
    },
    collector: {
      l: "\uBCC4 \uC218\uC9D1\uAC00",
      look: { head: "tuft", acc: "star", mat: "starry", tint: "lilac", eyes: "star" },
    },
    pearlbear: {
      l: "\uC9C4\uC8FC \uACF0",
      look: {
        head: "bear",
        acc: "none",
        mat: "pearl",
        tint: "peach",
        eyes: "bean",
        mouth: "smile",
        cheeks: !0,
      },
    },
    dj: {
      l: "\uB124\uC628 DJ",
      look: { head: "square", acc: "headset", mat: "neon", tint: "lilac", eyes: "slit" },
    },
    cloudwalk: {
      l: "\uAD6C\uB984 \uC815\uC6D0",
      look: { head: "cloud", acc: "sprout", mat: "cloud", tint: "sky", eyes: "happy", cheeks: !0 },
    },
    bubble: {
      l: "\uBE44\uB217\uBC29\uC6B8",
      look: { head: "perm", acc: "halo", mat: "bubble", tint: "frost", eyes: "round", nose: "big" },
    },
    mossy: {
      l: "\uC232\uC758 \uC548\uAC1C",
      look: { head: "wide", acc: "none", mat: "mist", tint: "moss", eyes: "lid" },
    },
  },
  md = {
    round: (s) => `<circle cx="${s}" cy="-4" r="6.4" stroke="none"/>`,
    bean: (s) => `<ellipse cx="${s}" cy="-4" rx="4.6" ry="6.6" stroke="none"/>`,
    dot: (s) => `<circle cx="${s}" cy="-4" r="3.4" stroke="none"/>`,
    happy: (s) => `<path d="M${s - 6} -2 Q${s} -10 ${s + 6} -2" fill="none"/>`,
    sleep: (s) => `<path d="M${s - 6} -6 Q${s} 0 ${s + 6} -6" fill="none"/>`,
    flat: (s) => `<path d="M${s - 5.5} -4 L${s + 5.5} -4" fill="none"/>`,
    tall: (s) => `<ellipse cx="${s}" cy="-4" rx="3.4" ry="8.4" stroke="none"/>`,
    slit: (s) => {
      let t = s < 0 ? -1 : -6,
        e = s < 0 ? -6 : -1;
      return `<path d="M${s - 10} ${t} Q${s} ${Math.min(t, e) - 4} ${s + 10} ${e} Q${s} ${Math.min(t, e) + 1} ${s - 10} ${t} Z" stroke="none"/>`;
    },
    cat: (s) =>
      `<path fill-rule="evenodd" d="M${s - 8} -4 a8 8.5 0 1 0 16 0 a8 8.5 0 1 0 -16 0 Z M${s - 1.5} -4 a1.5 5.6 0 1 0 3 0 a1.5 5.6 0 1 0 -3 0 Z" stroke="none"/>`,
    lid: (s) =>
      `<path fill-rule="evenodd" d="M${s - 10} -7 L${s + 10} -7 Q${s + 10} 4 ${s} 4 Q${s - 10} 4 ${s - 10} -7 Z M${s - 1.4} -7 L${s + 1.4} -7 L${s + 1.4} -2 Q${s} .6 ${s - 1.4} -2 Z" stroke="none"/>`,
    ring: (s) => `<circle cx="${s}" cy="-4" r="6" fill="none" stroke-width="3"/>`,
    star: (s) =>
      `<path d="M${s} -13 Q${s + 1.7} -5.7 ${s + 8.5} -4 Q${s + 1.7} -2.3 ${s} 5 Q${s - 1.7} -2.3 ${s - 8.5} -4 Q${s - 1.7} -5.7 ${s} -13 Z" stroke="none"/>`,
    heart: (s) =>
      `<path d="M${s} 3 C${s - 10} -3 ${s - 9} -12 ${s - 4} -11.5 C${s - 1.8} -11.2 ${s} -9.4 ${s} -8.2 C${s} -9.4 ${s + 1.8} -11.2 ${s + 4} -11.5 C${s + 9} -12 ${s + 10} -3 ${s} 3 Z" stroke="none"/>`,
  },
  oE = md,
  cE = {
    round: "\uB3D9\uAE00",
    bean: "\uCF69",
    dot: "\uC810",
    happy: "\uBC18\uB2EC",
    sleep: "\uAC10\uC740",
    flat: "\uC77C\uC790",
    tall: "\uAE38\uCB49",
    slit: "\uC2E4\uB208",
    cat: "\uACE0\uC591\uC774",
    lid: "\uC878\uB9B0 \uACE0\uC591\uC774",
    ring: "\uB9C1",
    star: "\uBCC4",
    heart: "\uD558\uD2B8",
  },
  lE = {
    tri: '<path d="M0 4.5 L4.8 11.5 L-4.8 11.5 Z" stroke-width="2.4"/>',
    big: '<ellipse cx="0" cy="8" rx="7.6" ry="6.2" stroke="none"/>',
  },
  hE = {
    smile: '<path d="M-7 18 Q0 25 7 18" fill="none"/>',
    o: '<ellipse cx="0" cy="21" rx="3.4" ry="4" stroke="none"/>',
  },
  uE = '<ellipse cx="-30" cy="9" rx="6.5" ry="4.2"/><ellipse cx="30" cy="9" rx="6.5" ry="4.2"/>',
  dE = `<filter id="lightmark" filterUnits="userSpaceOnUse" x="-80" y="-80" width="160" height="160" color-interpolation-filters="sRGB">
    <feMorphology in="SourceAlpha" operator="dilate" radius="1.8" result="dl"/><feGaussianBlur in="dl" stdDeviation="2.4" result="db"/>
    <feFlood flood-color="#2a0c00" flood-opacity=".62"/><feComposite in2="db" operator="in" result="ring"/>
    <feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="halo"/><feGaussianBlur in="SourceGraphic" stdDeviation=".3" result="core"/>
    <feMerge><feMergeNode in="ring"/><feMergeNode in="halo"/><feMergeNode in="core"/></feMerge></filter>`;
function M1(s, t = "all") {
  let e = "";
  t !== "eyes" && s.cheeks && (e += `<g filter="url(#lightmark)" fill="#ffc2b0" opacity=".75">${uE}</g>`);
  let n = t !== "rest" && md[s.eyes] ? md[s.eyes] : () => "";
  return (
    (e += `<g filter="url(#lightmark)" fill="#fff" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round">${n(-18)}${n(18)}${(t !== "eyes" && s.nose && lE[s.nose]) || ""}${(t !== "eyes" && s.mouth && hE[s.mouth]) || ""}</g>`),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-64 -64 128 128" width="512" height="512"><defs>${dE}</defs>${e}</svg>`
  );
}
var Up = {};
function wr(s, t) {
  let e = t + JSON.stringify([s.eyes, s.nose, s.mouth, s.cheeks]);
  if (Up[e]) return Up[e];
  let n = document.createElement("canvas");
  n.width = n.height = 512;
  let i = new Li(n);
  ((i.colorSpace = ke), (i.anisotropy = 4));
  let r = new Image();
  return (
    (r.onload = () => {
      (n.getContext("2d").drawImage(r, 0, 0, 512, 512), (i.needsUpdate = !0), (i.userData.ready = !0));
    }),
    (r.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(M1(s, t))),
    (Up[e] = i)
  );
}
function S1(s) {
  let t = Object.assign({ eyes: "site" }, s),
    e = [];
  return (
    t.eyes !== "site" && e.push(wr(t, "eyes")),
    (t.nose || t.mouth || t.cheeks) && e.push(wr(t, "rest")),
    e.every((n) => n.userData.ready)
  );
}
function b1() {
  (Object.values(v1).forEach((s) => {
    (wr(s.look, "eyes"), wr(s.look, "rest"));
  }),
    Object.keys(md).forEach((s) => wr({ eyes: s }, "eyes")));
}
function kp(s) {
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
var o1 = null,
  c1 = null;
function _d(s, t, e) {
  let n = document.createElement("canvas");
  ((n.width = s), (n.height = t), e(n.getContext("2d"), s, t));
  let i = new Li(n);
  return ((i.colorSpace = ke), (i.wrapS = Ss), i);
}
function l1() {
  return (
    o1 ||
    (o1 = _d(1024, 512, (s, t, e) => {
      let n = kp(7);
      ((s.fillStyle = "#0e1636"), s.fillRect(0, 0, t, e));
      for (let i = 0; i < 900; i++) {
        let r = n() * t,
          a = n() * e,
          o = n() < 0.92 ? n() * 1.2 + 0.3 : n() * 2.4 + 1;
        ((s.fillStyle = `rgba(${(200 + n() * 55) | 0},${(210 + n() * 45) | 0},255,${0.5 + n() * 0.5})`),
          s.beginPath(),
          s.arc(r, a, o, 0, 7),
          s.fill());
      }
    }))
  );
}
function fE() {
  return (
    c1 ||
    (c1 = _d(1024, 512, (s, t, e) => {
      let n = kp(11),
        i = s.createLinearGradient(0, 0, 0, e);
      (i.addColorStop(0, "#2a63c9"),
        i.addColorStop(0.55, "#5b9cf0"),
        i.addColorStop(1, "#a9d3ff"),
        (s.fillStyle = i),
        s.fillRect(0, 0, t, e));
      for (let r = 0; r < 26; r++) {
        let a = n() * t,
          o = e * 0.15 + n() * e * 0.7,
          c = 40 + n() * 90;
        for (let l = 0; l < 9; l++) {
          let h = a + (n() - 0.5) * c * 2.2,
            d = o + (n() - 0.5) * c * 0.6,
            u = c * (0.35 + n() * 0.5),
            f = s.createRadialGradient(h, d - u * 0.25, 0, h, d, u);
          (f.addColorStop(0, "rgba(255,255,255,.95)"),
            f.addColorStop(0.6, "rgba(235,243,255,.7)"),
            f.addColorStop(1, "rgba(210,225,250,0)"),
            (s.fillStyle = f),
            s.beginPath(),
            s.arc(h, d, u, 0, 7),
            s.fill());
        }
      }
    }))
  );
}
var E1 = new Mt(1, 1, 1);
function h1(s, t, e) {
  let n = ds[t] || ds.sky,
    i = new Mt(n.c),
    r = new Mt(n.g),
    a = (o) => new ei(Object.assign({ specularIntensity: 1, transparent: !0, envMap: e }, o));
  switch (s) {
    case "satin":
      return a({
        color: "#9cacc3",
        envMap: e,
        transmission: 0.84,
        thickness: 0.85,
        roughness: 0.39,
        attenuationColor: "#b4c2d5",
        attenuationDistance: 0.75,
        clearcoat: 0.16,
        clearcoatRoughness: 0.45,
        envMapIntensity: 0.52,
        ior: 1.36,
      });
    case "jelly":
      return a({
        color: i.clone().lerp(E1, 0.12),
        transmission: 0.94,
        thickness: 1.2,
        roughness: 0.05,
        ior: 1.25,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        attenuationColor: i,
        attenuationDistance: 0.9,
      });
    case "mist":
      return a({
        color: r.clone().lerp(i, 0.25),
        transmission: 0.8,
        thickness: 2,
        roughness: 0.6,
        ior: 1.2,
        attenuationColor: i,
        attenuationDistance: 2,
      });
    case "glass":
      return a({ color: 16777215, transmission: 1, thickness: 0.5, roughness: 0.03, ior: 1.5, clearcoat: 1 });
    case "pearl":
      return a({
        color: r.clone().lerp(i, 0.35),
        roughness: 0.25,
        transmission: 0.85,
        thickness: 1,
        iridescence: 1,
        iridescenceIOR: 1.6,
        iridescenceThicknessRange: [200, 800],
        sheen: 1,
        sheenColor: i,
        clearcoat: 0.6,
      });
    case "starry":
      return a({
        color: 16777215,
        map: l1(),
        emissive: 16777215,
        emissiveMap: l1(),
        emissiveIntensity: 0.9,
        transmission: 0.4,
        thickness: 1,
        roughness: 0.18,
        clearcoat: 1,
      });
    case "cloud":
      return a({
        color: 16777215,
        map: fE(),
        transmission: 0.22,
        thickness: 1,
        roughness: 0.45,
        clearcoat: 0.5,
      });
    case "bubble":
      return a({
        color: 16777215,
        transmission: 1,
        thickness: 0.04,
        roughness: 0,
        ior: 1.1,
        iridescence: 1,
        iridescenceIOR: 1.3,
        iridescenceThicknessRange: [100, 600],
        clearcoat: 1,
      });
    case "neon":
      return a({ color: 790564, transmission: 0.6, thickness: 1, roughness: 0.3, clearcoat: 1 });
  }
}
var pE = {
  satin: [0.7, 2.4, 0],
  jelly: [0.7, 2.4, 0],
  mist: [1, 1.8, 0],
  glass: [0.55, 3.2, 0],
  pearl: [0.55, 2.4, 0],
  starry: [0.8, 2.4, 0],
  cloud: [0.6, 2.4, 0],
  bubble: [1, 2.4, 1],
  neon: [2.4, 3.2, 1],
};
function mE(s, t) {
  let [e, n, i] = pE[s],
    r = s === "satin" ? new Mt(0.36, 0.62, 1) : new Mt((ds[t] || ds.sky).c).lerp(E1, 0.3);
  return new Ue({
    uniforms: { c: { value: r }, k: { value: e }, p: { value: n }, rb: { value: i }, uOpacity: { value: 1 } },
    vertexShader:
      "varying vec3 vN; varying vec3 vV; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }",
    fragmentShader: `uniform vec3 c; uniform float k,p,rb,uOpacity; varying vec3 vN; varying vec3 vV;
      vec3 hue(float h){ return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.); }
      void main(){ float f=pow(1.-max(dot(normalize(vN),normalize(vV)),0.),p); vec3 col=mix(c,hue(atan(vN.y,vN.x)/6.2832+.5),rb); gl_FragColor=vec4(col*f*k*uOpacity,1.); }`,
    blending: qn,
    transparent: !0,
    depthWrite: !1,
    toneMapped: !1,
  });
}
var Je = (s) => Te(s, 64, 48);
function gE() {
  return Wi("rice", () => {
    let s = new dn(1, 64, 48),
      t = s.attributes.position;
    for (let e = 0; e < t.count; e++) {
      let n = t.getY(e),
        r = 0.5 + 0.62 * ((1 - n) / 2);
      t.setXYZ(e, t.getX(e) * r * 1.18, n * 0.95, t.getZ(e) * r * 0.98);
    }
    return (s.computeVertexNormals(), s);
  });
}
function xE(s, t) {
  let e = [],
    n = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < s; i++) {
    let r = 1 - (i / (s - 1)) * 2,
      a = Math.sqrt(1 - r * r),
      o = n * i;
    e.push([Math.cos(o) * a * t, r * t, Math.sin(o) * a * t]);
  }
  return e;
}
var _E = {
    round: () => [{ g: Je(1) }],
    wide: () => [{ g: Je(1), s: [1.24, 0.86, 1.02] }],
    square: () => [{ g: Wi("rbox", () => new ld(1.8, 1.72, 1.6, 8, 0.52)) }],
    rice: () => [{ g: gE(), p: [0, 0.02, 0] }],
    tuft: () => [{ g: Je(0.98) }, { g: Je(0.42), p: [-0.42, 0.8, 0.05] }, { g: Je(0.3), p: [0.1, 0.98, 0] }],
    cloud: () => [
      { g: Je(0.86) },
      ...Array.from({ length: 12 }, (s, t) => {
        let e = (t / 12) * Math.PI * 2;
        return { g: Je(0.3), p: [Math.cos(e) * 0.86, Math.sin(e) * 0.86, 0] };
      }),
    ],
    perm: () => [
      { g: Je(0.9) },
      ...xE(90, 0.94)
        .filter(([s, t, e]) => t > -0.25 && !(e > 0.35 && Math.abs(s) < 0.66 && t < 0.6))
        .map((s) => ({ g: Te(0.25, 24, 16), p: s })),
    ],
    bear: () => [{ g: Je(1) }, { g: Je(0.34), p: [-0.72, 0.8, 0] }, { g: Je(0.34), p: [0.72, 0.8, 0] }],
    cat: () => [
      { g: Je(1) },
      { g: wl(0.34, 0.62, 40), p: [-0.55, 1, 0], r: [0, 0, 0.42] },
      { g: wl(0.34, 0.62, 40), p: [0.55, 1, 0], r: [0, 0, -0.42] },
    ],
    antenna: () => [
      { g: Je(1) },
      { g: Ve(0.035, 0.035, 0.62, 16), p: [-0.32, 1.18, 0], r: [0, 0, 0.45] },
      { g: Ve(0.035, 0.035, 0.62, 16), p: [0.32, 1.18, 0], r: [0, 0, -0.45] },
      { g: Je(0.11), p: [-0.47, 1.45, 0] },
      { g: Je(0.11), p: [0.47, 1.45, 0] },
    ],
  },
  yE = { rice: -0.14, wide: 0.02, tuft: 0.03 };
function vE() {
  return Wi("star4", () => {
    let s = new sn(),
      t = 0.26,
      e = 0.08;
    for (let i = 0; i < 8; i++) {
      let r = (i / 8) * Math.PI * 2 + Math.PI / 2,
        a = i % 2 ? e : t,
        o = Math.cos(r) * a,
        c = Math.sin(r) * a;
      i ? s.lineTo(o, c) : s.moveTo(o, c);
    }
    s.closePath();
    let n = new Vn(s, {
      depth: 0.06,
      bevelEnabled: !0,
      bevelSize: 0.03,
      bevelThickness: 0.03,
      bevelSegments: 3,
    });
    return (n.center(), n);
  });
}
function ME(s, t, e) {
  switch (s) {
    case "headset":
      return [
        { g: new Sn(e + 0.035, 0.07, 20, 80, Math.PI), s: [1, (t + 0.035) / (e + 0.035), 1] },
        { g: Ve(0.26, 0.26, 0.2, 40), p: [-(e + 0.03), -0.02, 0], r: [0, 0, Math.PI / 2] },
        { g: Ve(0.26, 0.26, 0.2, 40), p: [e + 0.03, -0.02, 0], r: [0, 0, Math.PI / 2] },
      ];
    case "crown":
      return [
        { g: Ve(0.4, 0.44, 0.2, 48), p: [0, t - 0.02, 0] },
        ...Array.from({ length: 5 }, (n, i) => {
          let r = (i / 5) * Math.PI * 2 + Math.PI / 2;
          return { g: wl(0.09, 0.28, 24), p: [Math.cos(r) * 0.38, t + 0.22, Math.sin(r) * 0.38] };
        }),
      ];
    case "halo":
      return [{ g: qa(0.5, 0.055, 20, 80), p: [0, t + 0.36, 0], r: [Math.PI / 2 + 0.12, 0, 0.1] }];
    case "sprout":
      return [
        { g: Ve(0.03, 0.035, 0.34, 16), p: [0, t + 0.12, 0] },
        { g: Je(1), p: [-0.21, t + 0.3, 0], s: [0.26, 0.05, 0.13], r: [0, 0, 0.5] },
        { g: Je(1), p: [0.23, t + 0.34, 0], s: [0.26, 0.05, 0.13], r: [0, 0, -0.5] },
      ];
    case "star":
      return [{ g: vE(), p: [e + 0.12, t - 0.3, 0.2], spin: !0 }];
  }
  return [];
}
var u1 = null,
  d1 = null,
  Fp = () =>
    u1 ||
    (u1 = _d(256, 256, (s, t, e) => {
      let n = s.createRadialGradient(128, 128, 0, 128, 128, 128);
      (n.addColorStop(0, "rgba(255,150,60,1)"),
        n.addColorStop(0.22, "rgba(255,115,25,.8)"),
        n.addColorStop(0.5, "rgba(255,95,15,.2)"),
        n.addColorStop(1, "rgba(255,90,10,0)"),
        (s.fillStyle = n),
        s.fillRect(0, 0, t, e));
    })),
  SE = () =>
    d1 ||
    (d1 = _d(256, 256, (s, t, e) => {
      let n = s.createRadialGradient(118, 112, 0, 128, 128, 128);
      (n.addColorStop(0, "rgba(255,196,120,1)"),
        n.addColorStop(0.3, "rgba(255,128,30,1)"),
        n.addColorStop(0.62, "rgba(255,96,8,.95)"),
        n.addColorStop(0.8, "rgba(255,90,10,.45)"),
        n.addColorStop(1, "rgba(255,90,10,0)"),
        (s.fillStyle = n),
        s.fillRect(0, 0, t, e));
    }));
function Sl(s, t = {}) {
  let e = new He(),
    n = Et(e, { s: 0.26 }),
    i = Et(n, { p: [0, 2.08, 0] }),
    r = Et(i, { p: [0, 1.15, 0] }),
    a = Et(i),
    o = Et(r),
    c = new Me({ color: new Mt(1.3, 0.36, 0.02), toneMapped: !1, transparent: !0 });
  st(o, Te(0.62, 48, 32), c);
  let l = new Me({ color: new Mt(1.3, 0.5, 0.08), toneMapped: !1, transparent: !0 });
  st(o, Te(0.15, 32, 24), l);
  let h = new Xn(16736768, 12, 8, 2);
  o.add(h);
  let d = (N, k) => {
      let Q = new Ci(Object.assign({ map: N, transparent: !0, depthWrite: !1, toneMapped: !1 }, k)),
        V = new es(Q);
      return (o.add(V), V);
    },
    u = d(Fp(), { blending: qn, depthTest: !1, opacity: 0.85 });
  (u.scale.set(2.5, 2.5, 1), (u.renderOrder = 5));
  let f = d(SE(), { depthTest: !1, opacity: 0.92 });
  (f.scale.set(1.55, 1.55, 1), (f.renderOrder = 5));
  let m = d(Fp(), { blending: qn, opacity: 0.3 });
  m.scale.set(6, 6, 1);
  let _ = () =>
      new Me({ transparent: !0, depthWrite: !1, polygonOffset: !0, polygonOffsetFactor: -4, toneMapped: !1 }),
    p = new Yt(new Jt(), _()),
    g = new Yt(new Jt(), _());
  ((p.renderOrder = g.renderOrder = 6), r.add(p, g));
  let x = new Me({ transparent: !0, depthWrite: !1, color: "#fff6e1", toneMapped: !1 }),
    M = [-1, 1].map((N) =>
      st(r, Te(1, 20, 16), x, {
        order: 6,
        p: [N * 0.29, 0.05, 0.975],
        ry: N * 0.29,
        s: [0.074, 0.106, 0.016],
      }),
    ),
    y = Et(r),
    b = Et(r),
    S = {},
    w = null,
    v = {},
    T = [],
    R = (N, k) => Et(N, { p: k });
  function P(N, k, Q, V) {
    let j = [];
    for (let Z of k) {
      let St = st(N, Z.g, Q, { p: Z.p, r: Z.r, s: Z.s }),
        mt = st(N, Z.g, V, { p: Z.p, r: Z.r, order: 3 });
      (mt.scale.copy(St.scale).multiplyScalar(1.006), Z.spin && T.push(St, mt), j.push(St));
    }
    return j;
  }
  function D(N) {
    ((T = []), [b, a, y].forEach((ft) => [...ft.children].forEach((_t) => ft.remove(_t))));
    let k = h1(N.mat, N.tint, s),
      Q = mE(N.mat, N.tint),
      V = N.mat === "satin" ? Object.assign(h1("satin", N.tint, s), {}) : k;
    (N.mat === "satin" &&
      (V.color.set("#464873"),
      (V.transmission = 0.53),
      V.attenuationColor.set("#5452a0"),
      (V.iridescence = 0.16)),
      (w = { mat: k, rim: Q, bodyMat: V }));
    let j = P(b, _E[N.head || "round"](), k, Q);
    ((S = {}),
      (S.torso = R(a, [0, -0.85, 0])),
      P(S.torso, [{ g: Je(1), s: [0.86, 0.9, 0.72] }], V, Q),
      (S.handL = R(a, [-1.27, -0.8, 0.15])),
      P(S.handL, [{ g: Je(0.21) }], k, Q),
      (S.handR = R(a, [1.27, -0.8, 0.15])),
      P(S.handR, [{ g: Je(0.21) }], k, Q),
      (S.footL = R(a, [-0.38, -1.92, 0.1])),
      P(S.footL, [{ g: Je(1), s: [0.27, 0.16, 0.33] }], k, Q),
      (S.footR = R(a, [0.38, -1.92, 0.1])),
      P(S.footR, [{ g: Je(1), s: [0.27, 0.16, 0.33] }], k, Q));
    for (let ft of Object.keys(S)) S[ft].userData.base = S[ft].position.clone();
    e.updateMatrixWorld(!0);
    let Z = new Wt().copy(r.matrixWorld).invert(),
      St = new qe();
    j.forEach((ft) => {
      let _t = new qe().setFromObject(ft);
      (_t.applyMatrix4(Z), St.union(_t));
    });
    let mt = St.max.y,
      ne = Math.max(-St.min.x, St.max.x);
    (P(y, ME(N.acc || "none", mt, ne), k, Q), (o.position.y = yE[N.head] || 0));
    let jt = o.position.y,
      ie = e.position.clone(),
      J = e.quaternion.clone(),
      nt = e.scale.clone();
    (e.position.set(0, 0, 0),
      e.quaternion.identity(),
      e.scale.set(1, 1, 1),
      r.scale.set(1, 1, 1),
      e.updateMatrixWorld(!0));
    let xt = j[0],
      pt = new le(0, jt, 0).applyMatrix4(r.matrixWorld),
      Ot = new wa(new le(pt.x, pt.y, pt.z + 6), new le(0, 0, -1)).intersectObject(xt, !1)[0],
      oe = Ot ? Ot.point.clone() : pt.clone().add(new le(0, 0, 0.26)),
      rt = new Wt().copy(r.matrixWorld).invert(),
      ht = oe.clone().applyMatrix4(rt),
      ct = 0.26;
    for (let ft of [p, g]) {
      let _t = new hd(xt, oe, new Mn(0, 0, 0), new le(2.06 * ct, 2.06 * ct, 2.6 * ct));
      (_t.applyMatrix4(rt),
        _t.translate(-ht.x, -ht.y, -ht.z),
        ft.geometry.dispose(),
        (ft.geometry = _t),
        ft.position.copy(ht));
    }
    (e.position.copy(ie), e.quaternion.copy(J), e.scale.copy(nt));
  }
  let U = 1,
    L = 1,
    H = {
      root: e,
      head: r,
      body: n,
      setLook(N) {
        N = Object.assign({ head: "round", acc: "none", mat: "satin", tint: "sky", eyes: "site" }, N);
        let k = [N.head, N.acc, N.mat, N.tint].join("|");
        k !== v.shape && (D(N), (v.shape = k), (v.face = null));
        let Q = JSON.stringify([N.eyes, N.nose, N.mouth, N.cheeks]);
        if (Q !== v.face) {
          v.face = Q;
          let V = N.eyes === "site";
          (M.forEach((Z) => {
            Z.visible = V;
          }),
            (p.visible = !V),
            V ||
              ((p.material.map = wr(N, "eyes")),
              p.material.color.setScalar(1.7),
              (p.material.needsUpdate = !0)));
          let j = N.nose || N.mouth || N.cheeks;
          ((g.visible = !!j),
            j &&
              ((g.material.map = wr(N, "rest")),
              g.material.color.setScalar(1.7),
              (g.material.needsUpdate = !0)));
        }
        H.setOpacity(U, L);
      },
      update(N, k, Q = {}) {
        let V = Q.motion || "idle",
          j = N * 6.2,
          Z = Math.sin(j),
          St = Math.cos(j);
        Object.values(S).forEach((pt) => pt.position.copy(pt.userData.base));
        let mt = 0,
          ne = 0;
        if (V === "walk")
          ((mt = Math.abs(Z) * 0.07),
            (ne = Z * 0.035),
            (S.footL.position.z += Z * 0.28),
            (S.footL.position.y += Math.max(0, St) * 0.14),
            (S.footR.position.z -= Z * 0.28),
            (S.footR.position.y += Math.max(0, -St) * 0.14),
            (S.handL.position.z -= Z * 0.22),
            (S.handR.position.z += Z * 0.22),
            (S.handL.position.y += Math.abs(Z) * 0.05),
            (S.handR.position.y += Math.abs(Z) * 0.05));
        else if (V === "wave") {
          let pt = Math.sin(N * 8);
          (S.handR.position.set(1.3 + pt * 0.12, 0.2 + Math.abs(pt) * 0.05, 0.25),
            (S.handL.position.y += Math.sin(N * 2) * 0.04),
            (ne = -0.04),
            (mt = Math.sin(N * 2) * 0.02));
        } else
          ((mt = Math.sin(N * 2) * 0.015),
            (S.handL.position.y += Math.sin(N * 2) * 0.06),
            (S.handR.position.y += Math.sin(N * 2 + 1.4) * 0.06));
        ((a.position.y = mt * 0.8),
          (a.rotation.z = ne * 0.6),
          (r.position.y = 1.15 + mt),
          (r.rotation.z = ne),
          (i.rotation.z = Math.sin(N * 0.7) * 0.018));
        let jt = Q.boing == null ? 10 : Q.boing,
          ie = jt < 1.2 ? Math.sin(jt * 15) * Math.exp(-jt * 5) * 0.08 : 0;
        r.scale.set(1 + ie, 1 - ie, 1 + ie);
        let J = (N + (Q.phase || 0)) % 5.5,
          nt = J > 5.15 && J < 5.4 ? Math.max(0.08, Math.abs(J - 5.275) / 0.125) : 1;
        (p.scale.set(1, nt, 1),
          M.forEach((pt) => {
            pt.scale.y = 0.106 * nt;
          }));
        let xt = 1 + Math.sin(N * 1.4) * 0.12;
        (c.color.setRGB(1.3 * xt, 0.36 * xt, 0.02 * xt),
          (h.intensity = 12 * xt * U * (Q.light == null ? 1 : Q.light)),
          (h.distance = 8 * (Q.lightRange || 1)),
          (u.material.opacity = 0.8 * xt * U),
          f.scale.setScalar(1.55 * (1 + (xt - 1) * 0.25)),
          T.forEach((pt) => {
            pt.rotation.y = N * 1.2;
          }));
      },
      setGlow(N) {
        u.visible = m.visible = N;
      },
      setOpacity(N, k = N) {
        ((U = N),
          (L = k),
          w && ((w.mat.opacity = N), (w.bodyMat.opacity = k), (w.rim.uniforms.uOpacity.value = N)),
          (c.opacity = l.opacity = N),
          (u.material.opacity = 0.85 * N),
          (f.material.opacity = 0.92 * N),
          (m.material.opacity = 0.3 * N),
          (p.material.opacity = g.material.opacity = x.opacity = N),
          (a.visible = k > 0.01),
          (e.visible = N > 0.001));
      },
    };
  return (H.setLook(t), H);
}

  // ---- 공개 API ----
  function createEnv(renderer) {
    const g = new Ls(renderer), t = g.fromScene(new xl(), 0.04).texture;
    g.dispose(); return t;
  }
  function whenReady(look) {
    return new Promise((res) => { const f = () => (S1(look || {}) ? res() : setTimeout(f, 40)); f(); });
  }
  // 사이트 엔진의 초상(portrait) 함수를 그대로 옮김
  let Jn = null, Ka = {}, wi = null, Xi = null, A = null, B = null;
  function portrait(look = {}, size = 256) {
    const key = JSON.stringify([look, size]);
    if (Ka[key]) return Ka[key];
    if (!Jn) {
      Jn = new Ga({ antialias: !0, alpha: !0, preserveDrawingBuffer: !0 });
      Jn.toneMapping = mr; Jn.toneMappingExposure = 1.1; Jn.outputColorSpace = ke; Jn.setClearColor(0, 0);
      const env = createEnv(Jn);
      wi = new kn(); wi.environment = env;
      wi.add(new ii(10470655, 1313541, 0.35), new si(16777215, 0.25));
      const Y = new hn(16777215, 0.9); Y.position.set(-3, 4, 5); wi.add(Y);
      B = new hn(4892415, 1.4); B.position.set(2.5, 1.5, -4); wi.add(B);
      Xi = Sl(env, {}); wi.add(Xi.root);
      A = new zi(-0.26 * 1.45, 0.26 * 1.45, 0.26 * 1.45, -0.26 * 1.45, 0.1, 10);
      A.position.set(0, 0.84, 3); A.lookAt(0, 0.84, 0);
    }
    Jn.setSize(size, size, !1);
    Xi.setLook(look); Xi.setOpacity(1, 0); Xi.setGlow(!1);
    B.color.set((ds[look.tint] || ds.sky).c);
    wi.updateMatrixWorld(); Xi.update(0, A, {}); Jn.render(wi, A);
    return (Ka[key] = Jn.domElement.toDataURL('image/png'));
  }
  return {
    THREE, makeAvatar: Sl, createEnv, portrait, whenReady,
    PRESETS: v1, TINTS: ds, MAT_LABELS: sE, HEAD_LABELS: rE, ACC_LABELS: aE, EYE_LABELS: cE, EYE_SVG: oE,
    NOSE_SVG: lE, MOUTH_SVG: hE,
    faceSVG: M1, facesReady: S1, preloadFaces: b1, materialFor: h1,
  };
});
