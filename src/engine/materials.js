/* ---------- 재질: 가장자리 빛, 쌓이는 눈, 바람 ---------- */
function patch(m, { snow = 0, sway = 0, grow = 0, rim = 0.32, fill = 0, leafy = 0, cut = 0, gold = 0 } = {}) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader =
      'varying vec3 vWN,vP,vW;uniform float uT,uGrow;\n' +
      s.vertexShader
        .replace(
          '#include <beginnormal_vertex>',
          `#include <beginnormal_vertex>
      vec3 wn=objectNormal;
      #ifdef USE_INSTANCING
      wn=mat3(instanceMatrix)*wn;
      #endif
      vWN=normalize(mat3(modelMatrix)*wn);vP=position;`,
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
      ${grow ? 'transformed.y*=uGrow;' : ''}
      ${
        sway
          ? `float ph=0.;
      #ifdef USE_INSTANCING
      ph=instanceMatrix[3].x*.6+instanceMatrix[3].z*.4;
      #endif
      transformed.x+=sin(uT*1.7+ph+position.y*.5)*${sway.toFixed(3)}*max(position.y,0.);`
          : ''
      }
      ${leafy || cut ? 'vW=(modelMatrix*vec4(transformed,1.)).xyz;' : ''}`,
        );
    s.fragmentShader =
      'varying vec3 vWN,vP,vW;uniform vec3 uMe;uniform float uSnow,uDay,uGold;\n' +
      s.fragmentShader
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
      ${cut ? `vec3 cd=uMe-cameraPosition;float ct=dot(vW-cameraPosition,cd)/dot(cd,cd);if(vW.y>1.1&&ct>0.&&ct<.9){float cr=length(vW-cameraPosition-cd*ct)-1.5;if(cr<fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))))*.9)discard;}` : ''}${gold ? 'float gl=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(diffuseColor.rgb,gl*vec3(1.75,1.12,.36),uGold*smoothstep(.0,.12,diffuseColor.g-diffuseColor.r*.92));' : ''}
      ${leafy ? 'vec3 cd=uMe-cameraPosition;float ct=dot(vW-cameraPosition,cd)/dot(cd,cd);if(ct>0.&&ct<.97){float cr=length(vW-cameraPosition-cd*ct)-1.7;if(cr<fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))))*1.1)discard;}vec3 lp=vP*7.;float lf=sin(lp.x+2.*sin(lp.y*.9))*sin(lp.y*1.2+2.*sin(lp.z))*sin(lp.z*1.1+2.*sin(lp.x*.8));diffuseColor.rgb*=1.+.3*smoothstep(.05,.3,lf)-.2*smoothstep(.05,.3,-lf);' : ''}
      ${snow ? `diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.91,.97),uSnow*smoothstep(.3,.72,vWN.y)*${snow.toFixed(2)});` : ''}`,
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
      float rim=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);totalEmissiveRadiance+=rim*${rim.toFixed(2)}*diffuseColor.rgb*(.25+max(vWN.y,0.));${fill ? `totalEmissiveRadiance+=diffuseColor.rgb*${fill.toFixed(2)}*uDay;` : ''}`,
        );
  };
  m.customProgramCacheKey = () => [snow, sway, grow, rim, fill, leafy, cut, gold].join();
  return m;
}
const std = (o, p) => patch(new T.MeshStandardMaterial({ roughness: 0.86, ...o }), p);
const M = {
  folk: std({ vertexColors: true }, { rim: 0.5, fill: 0.2 }),
  world: std({ vertexColors: true }, { snow: 0.95, cut: 1 }),
  paper: new T.MeshStandardMaterial({ color: '#fff3d6', emissive: '#ffb347', emissiveIntensity: 0, roughness: 1 }),
  lamp: new T.MeshStandardMaterial({ vertexColors: true, emissive: '#ff7a3c', emissiveIntensity: 0, roughness: 0.7 }),
  leaf: std({ color: '#7fbf5a', vertexColors: true }, { snow: 0.8, sway: 0.012, leafy: 1 }),
  bloom: std({ color: '#f6b7c8', vertexColors: true }, { snow: 0.8, sway: 0.012, leafy: 1 }),
  rice: std({ color: '#8cc152', side: T.DoubleSide }, { sway: 0.12, grow: 1 }),
  grass: std({ color: '#6fb04c', side: T.DoubleSide }, { sway: 0.2, snow: 0.6 }),
};
