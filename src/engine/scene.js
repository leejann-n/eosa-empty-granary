/* ---------- 장면 ---------- */
const canvas = $('view'),
  R = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: false });
R.shadowMap.enabled = true;
R.shadowMap.type = T.PCFSoftShadowMap;
const S = new T.Scene();
S.fog = new T.Fog('#cfe9ee', 62, 170);
const cam = new T.PerspectiveCamera(32, 1, 0.5, 400);
const hemi = new T.HemisphereLight('#dff2ff', '#9a8a62', 1.5),
  sun = new T.DirectionalLight('#fff1d6', 2.6);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(innerWidth < 760 ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -27, right: 27, top: 27, bottom: -27, near: 5, far: 120 });
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.04;
sun.shadow.radius = 4;
S.add(hemi, sun, sun.target);
const sky = new T.Mesh(
  ball(300, 32, 24),
  new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: { a: { value: new T.Color('#69b9dd') }, b: { value: new T.Color('#e6f4ef') }, n: { value: 0 } },
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform vec3 a,b;uniform float n;varying vec3 p;float h(vec3 q){return fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);}
  void main(){vec3 c=mix(b,a,smoothstep(-.02,.5,p.y));vec3 g=floor(p*130.);float s=step(.9975,h(g))*(1.-smoothstep(.1,.45,length(fract(p*130.)-.5)));
  gl_FragColor=vec4(c+s*n*smoothstep(.02,.25,p.y),1.);
  #include <colorspace_fragment>
  }`,
  }),
);
S.add(sky);
/* 수묵화 같은 먼 산 */
const hills = [0, 1, 2].map((k) => {
  const p = [],
    ix = [],
    n = 160,
    rad = 150 - k * 16;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * PI * 2,
      h =
        (26 - k * 7) *
        (0.35 + 0.65 * Math.abs(Math.sin(a * (3 + k) + k * 2)) ** 1.4) *
        (0.8 + 0.2 * Math.sin(a * 17 + k * 4) + 0.07 * Math.sin(a * 41));
    p.push(Math.cos(a) * rad, -4, Math.sin(a) * rad, Math.cos(a) * rad, h, Math.sin(a) * rad);
    if (i < n) {
      const b = i * 2;
      ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.setIndex(ix);
  const m = new T.Mesh(g, new T.MeshBasicMaterial({ side: T.DoubleSide, fog: false }));
  S.add(m);
  return m;
});
