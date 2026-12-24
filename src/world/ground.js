/* ---------- 땅 ---------- */
const RAD = 46,
  POND = { x: -9, z: 10, a: 5.6, b: 3.9 },
  PAD = [];
for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) PAD.push([6.2 + i * 4.7, 7.6 + j * 4.6]);
for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) PAD.push([27.2 + i * 4.7, 8.4 + j * 4.6]);
const inPond = (x, z, g = 1) => ((x - POND.x) / POND.a / g) ** 2 + ((z - POND.z) / POND.b / g) ** 2 < 1;
const inPad = (x, z, g = 0.5) => PAD.some((p) => Math.abs(x - p[0]) < 2 + g && Math.abs(z - p[1]) < 1.9 + g);
const ROADS = [
    [
      [1, 28],
      [0.5, 18],
      [-1, 10],
      [0, 2],
    ],
    [
      [0, 2],
      [-3, -2],
      [-8, -4.5],
    ],
    [
      [0, 2],
      [5, -2],
      [9, -5],
    ],
    [
      [0, 2],
      [7, 2.5],
      [14, 1],
    ],
    [
      [0, 2],
      [-6, 3],
      [-14, 3],
    ],
    [
      [0, 2],
      [0.5, -5],
      [0.4, -9.5],
    ],
    [
      [5, 45],
      [4, 39],
      [1.5, 33],
      [1, 27],
    ],
    [
      [14, 1.4],
      [21, 2.6],
      [27.5, 0.5],
      [31, -5],
      [36, -9.5],
    ],
    [
      [-14, 3],
      [-20, 1],
      [-27, -2.6],
      [-32, -4.6],
    ],
    [
      [0.6, 22.6],
      [-7, 25.2],
      [-14, 27.4],
      [-21, 28.4],
    ],
    [
      [1.6, 32],
      [11, 31.6],
      [19, 29.4],
      [25, 28.4],
    ],
    [
      [9, -5],
      [15.5, -6],
      [17.6, -14],
      [17, -23],
      [13, -31],
    ],
    [
      [-21, 28.4],
      [-29, 17],
      [-31.5, 6],
      [-32, -4.6],
    ],
  ],
  PLAZA = [
    [0, 1, 4],
    [-21, 28.2, 5],
    [4.6, 42, 3.2],
    [-32.4, -3.4, 4],
    [25.5, 28, 4.2],
    [36, -9.6, 3],
    [13, -31.4, 4.2],
  ];
const roadPts = ROADS.flatMap((r) => new T.CatmullRomCurve3(r.map((p) => new T.Vector3(p[0], 0, p[1]))).getPoints(26));
const nearRoad = (x, z, d) =>
  PLAZA.some((p) => (x - p[0]) ** 2 + (z - p[1]) ** 2 < (p[2] + 0.2 + d) ** 2) ||
  roadPts.some((p) => (p.x - x) ** 2 + (p.z - z) ** 2 < (1 + d) ** 2);
const gtex = tex(innerWidth < 760 ? 2560 : 4096, innerWidth < 760 ? 2560 : 4096, (g, W) => {
  const k = W / RAD / 2,
    X = (v) => (v + RAD) * k;
  g.fillStyle = '#86bd58';
  g.fillRect(0, 0, W, W);
  for (let i = 0; i < 2200; i++) {
    g.fillStyle = ['#7fb552', '#8fc562', '#97cb68', '#79ae4e'][i % 4] + '55';
    g.beginPath();
    g.ellipse(rnd() * W, rnd() * W, rr(20, 90), rr(12, 50), rnd() * 3, 0, 7);
    g.fill();
  }
  g.lineCap = 'round';
  for (let i = 0; i < 22000; i++) {
    const x = rnd() * W,
      y = rnd() * W;
    g.strokeStyle = i % 2 ? '#6fa54688' : '#a5d67699';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x - 4, y - 7);
    g.lineTo(x, y);
    g.lineTo(x + 4, y - 6);
    g.stroke();
  }
  const road = (w, c) => {
    g.strokeStyle = g.fillStyle = c;
    g.lineWidth = w * k;
    g.lineJoin = 'round';
    for (let r = 0; r < ROADS.length; r++) {
      g.beginPath();
      for (let i = 0; i < 27; i++) {
        const p = roadPts[r * 27 + i];
        g.lineTo(X(p.x), X(p.z));
      }
      g.stroke();
    }
    for (const [px, pz, pr] of PLAZA) {
      g.beginPath();
      for (let i = 0; i <= 60; i++) {
        const a = (i / 60) * PI * 2,
          q = (pr + 0.25 * Math.sin(a * 7 + px) + w / 2 - 1) * k;
        g.lineTo(X(px) + Math.cos(a) * q, X(pz) + Math.sin(a) * q);
      }
      g.fill();
    }
  };
  road(2.3, '#a9b868');
  road(1.9, '#cfae7a');
  road(1.5, '#dcbf8d');
  for (let i = 0; i < 6500; i++) {
    const p = roadPts[(rnd() * roadPts.length) | 0],
      a = rnd() * 7,
      q = i % 3 ? rnd() * 0.8 : rnd() * 4,
      pz = PLAZA[i % 7],
      b = i % 3 ? p : { x: pz[0], z: pz[1] };
    g.fillStyle = ['#c9a773', '#ead3a6', '#b99763', '#f0dfb8'][i % 4] + 'aa';
    g.beginPath();
    g.ellipse(X(b.x + Math.cos(a) * q), X(b.z + Math.sin(a) * q), rr(1.5, 5), rr(1.5, 3.5), a, 0, 7);
    g.fill();
  }
  for (const p of PAD) {
    g.fillStyle = '#a88a5c';
    g.fillRect(X(p[0] - 2.35), X(p[1] - 2.3), 4.7 * k, 4.6 * k);
  }
  g.fillStyle = '#b9a878';
  g.beginPath();
  g.ellipse(X(POND.x), X(POND.z), (POND.a + 0.4) * k, (POND.b + 0.4) * k, 0, 0, 7);
  g.fill();
});
const groundMat = std({ map: gtex, roughness: 1 }, { snow: 0.92, rim: 0, gold: 1 });
{
  const g = new T.CircleGeometry(RAD, 96);
  g.rotateX(-PI / 2);
  /* 연못 자리를 파낸다 */
  const shape = new T.Shape();
  shape.absarc(0, 0, RAD, 0, PI * 2);
  const h = new T.Path();
  h.absellipse(POND.x, -POND.z, POND.a, POND.b, 0, PI * 2);
  shape.holes.push(h);
  const s = new T.ShapeGeometry(shape, 80),
    P = s.attributes.position,
    uv = s.attributes.uv;
  for (let i = 0; i < P.count; i++) uv.setXY(i, (P.getX(i) / RAD + 1) / 2, (P.getY(i) / RAD + 1) / 2);
  s.rotateX(-PI / 2);
  const m = new T.Mesh(s, groundMat);
  m.receiveShadow = true;
  S.add(m);
  const k = new Kit();
  k.add(
    new T.LatheGeometry(
      smooth(
        [
          [42, -4.5],
          [44.5, -3],
          [45.6, -1.3],
          [46.15, -0.35],
          [46, 0],
        ],
        16,
      ),
      128,
    ),
    (x, y, z) => (y > -0.45 ? '#77ab4d' : y > -1.5 ? '#b98e5c' : '#96714c'),
  );
  for (let i = 0; i < 150; i++) {
    const a = (i / 150) * PI * 2 + rr(-0.02, 0.02);
    if (Math.abs(a - PI / 2) < 0.05) continue;
    k.add(
      new T.DodecahedronGeometry(rr(0.4, 1.1), 1),
      ['#9b9a90', '#b1aea2', '#87887f'][i % 3],
      [Math.cos(a) * rr(44.8, 46), -2.3, Math.sin(a) * rr(44.8, 46)],
      [rnd() * 3, rnd() * 3, 0],
      [1, 0.8, 1],
    );
  }
  k.add(
    new T.LatheGeometry(
      smooth(
        [
          [0.01, -1.1],
          [0.7, -1],
          [0.93, -0.55],
          [1, 0],
        ],
        12,
      ),
      64,
    ),
    '#93805a',
    [POND.x, 0, POND.z],
    [0, 0, 0],
    [POND.a, 1, POND.b],
  );
  S.add(k.mesh());
  M.gm = m;
}
const waterMat = (foam, c1, c2) =>
  new T.ShaderMaterial({
    transparent: true,
    uniforms: { t: U.uT, d: { value: 1 }, c1: { value: new T.Color(c1) }, c2: { value: new T.Color(c2) }, ice: U.uSnow },
    vertexShader:
      'varying vec3 w;varying vec2 l;void main(){l=position.xz;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
    fragmentShader: `uniform float t,d,ice;uniform vec3 c1,c2;varying vec3 w;varying vec2 l;
  vec2 h(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5);}
  float v(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),o=.5+.4*sin(t*.7+6.28*h(i+g));float q=length(g+o-f);if(q<a){b=a;a=q;}else b=min(b,q);}return b-a;}
  void main(){float r=length(w.xz);vec3 c=mix(c1,c2,${foam ? 'smoothstep(45.,100.,r)' : 'smoothstep(.2,1.,length(l))'});
  float e=1.-smoothstep(.02,.09,v(w.xz*.55));c+=e*.13*${foam ? '(1.-smoothstep(60.,110.,r))' : '1.'};
  ${foam ? 'float s=r-45.9-.35*sin(t+atan(w.z,w.x)*9.);c=mix(c,vec3(.95),.75*(1.-smoothstep(.25,.5,abs(s-.6))));' : 'c=mix(c,vec3(.78,.88,.93),ice*.85);'}
  gl_FragColor=vec4(c*d,${foam ? '1.' : '.88'});
  #include <colorspace_fragment>
  }`,
  });
const sea = new T.Mesh(new T.CircleGeometry(200, 64).rotateX(-PI / 2), waterMat(1, '#4fb5b8', '#8ccbd2'));
sea.position.y = -2.2;
S.add(sea);
const pond = new T.Mesh(new T.CircleGeometry(1, 64).rotateX(-PI / 2), waterMat(0, '#3f9a94', '#6fc0b0'));
pond.position.set(POND.x, -0.16, POND.z);
pond.scale.set(POND.a, 1, POND.b);
S.add(pond);
