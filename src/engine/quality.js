/* ---------- 화질 ---------- */
/* ---------- 후처리: 틈새 그늘, 빛 번짐, 색 보정 ---------- */
const post = (() => {
  const tri = new T.BufferGeometry();
  tri.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const oc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1),
    sc = new T.Scene(),
    q = new T.Mesh(tri);
  q.frustumCulled = false;
  sc.add(q);
  const mk = (u, f) =>
      new T.ShaderMaterial({
        uniforms: u,
        depthTest: false,
        depthWrite: false,
        vertexShader: 'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',
        fragmentShader: 'varying vec2 v;\n' + f,
      }),
    U1 = (x) => ({ value: x });
  let A,
    B,
    C1,
    D,
    w = 0,
    h = 0;
  const opt = { type: T.HalfFloatType, depthBuffer: false };
  const ao = mk(
      { z: U1(null), n: U1(0.5), f: U1(400), k: U1(new T.Vector2()) },
      `uniform sampler2D z;uniform float n,f;uniform vec2 k;float lin(vec2 u){float d=texture2D(z,u).x*2.-1.;return 2.*n*f/(f+n-d*(f-n));}vec3 pos(vec2 u){float d=lin(u);return vec3((u*2.-1.)*k*d,-d);}
  void main(){vec3 p=pos(v);if(-p.z>90.){gl_FragColor=vec4(1.);return;}vec3 N=normalize(cross(dFdx(p),dFdy(p)));float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.283,o=0.;for(int i=0;i<12;i++){float t=(float(i)+.5)/12.,r=.95*t;a+=2.399;vec2 u=v+vec2(cos(a),sin(a))*r/(-p.z)/k*.5;vec3 d=pos(u)-p;float l=length(d);o+=max(0.,dot(N,d)/(l+.001)-.12)*smoothstep(1.5,.2,l);}
  gl_FragColor=vec4(vec3(clamp(1.-o/12.*2.3,0.,1.)),1.);}`,
    ),
    br = mk(
      { t: U1(null) },
      'uniform sampler2D t;void main(){vec3 c=min(texture2D(t,v).rgb,vec3(4.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.86,1.35,l),1.);}',
    ),
    bl = mk(
      { t: U1(null), d: U1(new T.Vector2()) },
      'uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.2;for(int i=1;i<6;i++){float w=.4/float(i+1)*.58;c+=(texture2D(t,v+d*float(i)*1.4).rgb+texture2D(t,v-d*float(i)*1.4).rgb)*w;}gl_FragColor=vec4(c,1.);}',
    ),
    fin = mk(
      { t: U1(null), a: U1(null), b: U1(null), px: U1(new T.Vector2()), on: U1(1), dusk: U1(0) },
      `uniform sampler2D t,a,b;uniform vec2 px;uniform float on,dusk;void main(){vec3 c=texture2D(t,v).rgb;if(on>.5){float o=0.;for(int y=-1;y<3;y++)for(int x=-1;x<3;x++)o+=texture2D(a,v+(vec2(float(x),float(y))-.5)*px).r;o/=16.;c*=mix(vec3(.34,.3,.42),vec3(1.),o);}
  c+=texture2D(b,v).rgb*(.35+.35*dusk);float l=dot(c,vec3(.25,.65,.1));c=mix(vec3(l),c,1.1);c=c*(1.+.1*c)/(1.+.12*c*c);c*=mix(vec3(.97,.985,1.05),vec3(1.04,1.01,.95),smoothstep(.05,.6,l));vec2 q=v-.5;c*=1.13-dot(q,q)*.26;gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)/255.;}`,
    );
  const go = (m, t) => {
    q.material = m;
    R.setRenderTarget(t);
    R.render(sc, oc);
  };
  return {
    render() {
      const Q = QL[ql];
      if (!Q.post || !R.capabilities.isWebGL2) {
        R.setRenderTarget(null);
        R.render(S, cam);
        return;
      }
      const s = R.getDrawingBufferSize(new T.Vector2());
      if (!A || s.x != w || s.y != h) {
        [A, B, C1, D].forEach((x) => x && x.dispose());
        w = s.x;
        h = s.y;
        A = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, samples: 4, depthTexture: new T.DepthTexture(w, h, T.UnsignedIntType) });
        const a = w >> 1,
          b = h >> 1;
        B = new T.WebGLRenderTarget(a, b, { depthBuffer: false });
        C1 = new T.WebGLRenderTarget(w >> 2, h >> 2, opt);
        D = new T.WebGLRenderTarget(w >> 2, h >> 2, opt);
      }
      R.setRenderTarget(A);
      R.render(S, cam);
      if (Q.post > 1) {
        ao.uniforms.z.value = A.depthTexture;
        const y = Math.tan((cam.fov * PI) / 360);
        ao.uniforms.k.value.set(y * cam.aspect, y);
        go(ao, B);
      }
      br.uniforms.t.value = A.texture;
      go(br, C1);
      for (let i = 0; i < 2; i++) {
        bl.uniforms.t.value = C1.texture;
        bl.uniforms.d.value.set((4 / w) * (1 + i), 0);
        go(bl, D);
        bl.uniforms.t.value = D.texture;
        bl.uniforms.d.value.set(0, (4 / h) * (1 + i));
        go(bl, C1);
      }
      Object.assign(fin.uniforms.t, { value: A.texture });
      fin.uniforms.a.value = B.texture;
      fin.uniforms.b.value = C1.texture;
      fin.uniforms.px.value.set(2 / w, 2 / h);
      fin.uniforms.on.value = Q.post > 1 ? 1 : 0;
      fin.uniforms.dusk.value = 1 - U.uDay.value;
      go(fin, null);
    },
  };
})();

const QN = {
    auto: ['자동', '기기 속도에 맞춰 알아서 바꿉니다'],
    low: ['낮음', '그림자를 끄고 풀을 줄입니다. 오래된 휴대폰용'],
    mid: ['보통', '부드러움과 그림의 균형'],
    high: ['높음', '고운 그림자, 틈새 그늘, 빛 번짐까지. 컴퓨터용'],
  },
  QK = 'eosa-quality';
let qm = 'auto',
  slow = 0,
  qt = 0;
try {
  const q = localStorage.getItem(QK);
  if (QN[q]) qm = q;
} catch (e) {}
const flowerN = flowers.count,
  grassN = grassM.count;
function quality(l) {
  ql = l;
  const q = QL[l];
  sun.castShadow = q.sh > 0;
  if (q.sh && sun.shadow.mapSize.x != q.sh) {
    sun.shadow.mapSize.setScalar(q.sh);
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
  }
  grassM.count = (grassN * q.gr) | 0;
  flowers.count = (flowerN * q.gr) | 0;
  slow = 0.016;
  qt = 0;
  size();
}
const pickQ = (m) => {
  qm = m;
  try {
    localStorage.setItem(QK, m);
  } catch (e) {}
  quality({ auto: innerWidth < 760 ? 1 : 2, low: 0, mid: 1, high: 2 }[m]);
};
function tune(dt) {
  slow = mix(slow || dt, dt, 0.03);
  qt += dt;
  if (qm == 'auto' && ql > 0 && qt > 5 && slow > 0.03 && !document.hidden) quality(ql - 1);
}
function qSheet() {
  sheet(
    `<h2>설정</h2><p><button class="btn" id="sn" aria-pressed="${snd}">소리 ${snd ? '켜짐' : '꺼짐'}</button> <button class="btn" id="tg">이름표 ${tagOn ? '켜짐' : '꺼짐'}</button> <button class="btn" id="rp">플레이 기록</button></p><p>화질</p><div class="cl">${Object.entries(
      QN,
    )
      .map(([k, v]) => `<button data-q="${k}" aria-pressed="${k == qm}"><span><b>${v[0]}</b>${v[1]}</span></button>`)
      .join('')}</div><p id="fps" style="margin-top:14px"></p><div class="row"><button class="btn go" id="ok">닫기</button></div>`,
    (p) => {
      const f = () => {
          const e = $('fps');
          if (!e) return clearInterval(iv);
          e.textContent = `지금 초당 약 ${Math.min(99, Math.round(1 / slow))}장, 적용된 화질은 ${['낮음', '보통', '높음'][ql]}입니다. 30장 아래면 한 단계 낮춰 보세요.`;
        },
        iv = setInterval(f, 500);
      f();
      p.querySelector('#tg').onclick = (e) => {
        tagOn = !tagOn;
        try {
          localStorage.setItem('eosa-tag', tagOn ? 'on' : 'off');
        } catch (_) {}
        e.target.textContent = '이름표 ' + (tagOn ? '켜짐' : '꺼짐');
      };
      p.querySelector('#rp').onclick = () => {
        clearInterval(iv);
        shut();
        sheet(
          `<h2>플레이 기록</h2><p>이 기기에만 남고 어디로도 보내지 않습니다. 만든 사람에게 의견을 줄 때 복사해서 보내 주세요.</p><div id="rpt"></div><div class="row"><button class="btn go" id="rc">복사</button><button class="btn" id="ok">닫기</button></div>`,
          (q) => {
            const t = report();
            q.querySelector('#rpt').textContent = t;
            q.querySelector('#ok').onclick = shut;
            q.querySelector('#rc').onclick = async (e) => {
              try {
                await navigator.clipboard.writeText(t);
                e.target.textContent = '복사했습니다';
              } catch (_) {
                e.target.textContent = '글을 직접 골라 복사해 주세요';
              }
            };
          },
        );
      };
      p.querySelector('#sn').onclick = (e) => {
        setSnd(!snd);
        e.target.textContent = '소리 ' + (snd ? '켜짐' : '꺼짐');
      };
      p.querySelectorAll('[data-q]').forEach(
        (b) =>
          (b.onclick = () => {
            pickQ(b.dataset.q);
            p.querySelectorAll('[data-q]').forEach((x) => x.setAttribute('aria-pressed', x == b));
            f();
          }),
      );
      p.querySelector('#ok').onclick = () => {
        clearInterval(iv);
        shut();
      };
    },
  );
}
$('qual').onclick = () => busy() || qSheet();
