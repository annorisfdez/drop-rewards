import{t as e}from"./gsap.Cvhf0stK.js";import{At as t,I as n,It as r,K as i,at as a,bt as o,mt as s,r as c,st as l,vt as u,yt as d,z as f}from"./composite.frag.B51dQw2G.js";var p=800,m=1.3,h=7,g=9,_=.012;function v({renderer:v,gui:y=!1,selector:b=`.steps-center`,srcs:x=[`/assets/textures/step-01.avif`,`/assets/textures/step-02.avif`,`/assets/textures/step-03.avif`,`/assets/textures/step-04.avif`]}={}){let S=v.getPixelRatio(),C=()=>window.innerWidth,w=()=>window.innerHeight,T=()=>window.matchMedia(`(orientation: portrait)`).matches,E=document.querySelector(b),D=new r(C()*S,w()*S,{minFilter:n,magFilter:n,format:s,colorSpace:f}),O=new d,k=new a(50,C()/w(),1,p*2);k.position.z=p;let A=new t,j=x.map(()=>1),M=x.map((e,t)=>A.load(e,e=>{e.colorSpace=u,j[t]=e.image.width/e.image.height,t===I&&(N.uniforms.uAspectA.value=j[t],N.uniforms.uAspectB.value=j[t])})),N=new o({transparent:!0,uniforms:{uTexA:{value:M[0]},uTexB:{value:M[0]},uAspectA:{value:1},uAspectB:{value:1},uMix:{value:0},uPlaneAspect:{value:1},uOpacity:{value:0},uWaveFreq:{value:35},uWavePow:{value:.03},uWaveWidth:{value:.4},uFalloff:{value:8},uBoostStrength:{value:2},uCrossfadeWidth:{value:.08}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D uTexA;
      uniform sampler2D uTexB;
      uniform float uAspectA;
      uniform float uAspectB;
      uniform float uMix;
      uniform float uPlaneAspect;
      uniform float uOpacity;
      uniform float uWaveFreq;
      uniform float uWavePow;
      uniform float uWaveWidth;
      uniform float uFalloff;
      uniform float uBoostStrength;
      uniform float uCrossfadeWidth;

      vec4 sampleContain(sampler2D tex, float texAspect, vec2 uv) {
        float s = uPlaneAspect / texAspect;
        if (s > 1.0) uv.x = (uv.x - 0.5) * s + 0.5;
        else uv.y = (uv.y - 0.5) / s + 0.5;
        vec4 c = texture2D(tex, uv);
        vec2 e = step(vec2(0.0), uv) * step(uv, vec2(1.0));
        c.a *= e.x * e.y;
        return c;
      }

      void main() {
        float ar = 1.0 / uPlaneAspect;
        vec2 coord = vec2(vUv.x, vUv.y * ar);
        vec2 center = vec2(0.5, 0.5 * ar);

        float dist = distance(coord, center);
        float time = uMix;

        vec2 displaced = coord;
        float brightness = 0.0;
        float blend = 0.0;

        if (time > 0.001) {
          float trailing = dist - time;
          if (trailing < uWaveWidth && trailing < 0.0) {
            float age = -trailing;
            float decay = exp(-age * uFalloff);
            float wave = sin(age * uWaveFreq) * decay;
            vec2 direction = normalize(coord - center + 1e-5);
            displaced += direction * wave * uWavePow;
            brightness = abs(wave) * uBoostStrength * decay;
          }
          blend = smoothstep(0.0, uCrossfadeWidth, -trailing);
        }

        vec2 finalUv = vec2(displaced.x, displaced.y / ar);

        vec4 a = sampleContain(uTexA, uAspectA, finalUv);
        vec4 b = sampleContain(uTexB, uAspectB, finalUv);
        vec4 col = mix(a, b, blend);
        col.rgb += col.rgb * brightness;
        col.a *= uOpacity;
        gl_FragColor = col;
      }
    `}),P=new i(new l(1,1),N);O.add(P);let F=!1,I=0,L=null,R={scale:m,duration:2.15};function z(){k.fov=2*Math.atan(w()/2/p)*(180/Math.PI),k.aspect=C()/w(),k.updateProjectionMatrix()}function B(e=0){if(!E)return;let t=E.getBoundingClientRect(),n=j[I]||t.width/t.height,r=t.width/t.height,i=t.width,a=t.height;n>r?a=t.width/n:i=t.height*n,i*=R.scale,a*=R.scale,P.scale.set(i,a,1);let o=Math.sin(e*.7)*h,s=Math.cos(e*.55)*g;P.position.set(t.left+t.width/2-C()/2+o,-(t.top+t.height/2-w()/2)+s,0),P.rotation.z=Math.sin(e*.45)*_,N.uniforms.uPlaneAspect.value=i/a}function V(e=0){F&&(B(e),v.setRenderTarget(D),v.render(O,k))}function H(){D.setSize(C()*S,w()*S),z(),F&&T()&&W(!1)}function U(t){if(T()||t===I||t<0||t>=M.length)return;let n=N.uniforms;L?.kill(),n.uTexA.value=M[I],n.uAspectA.value=j[I],n.uMix.value=0,I=t,n.uTexB.value=M[t],n.uAspectB.value=j[t],L=e.to(n.uMix,{value:1,duration:R.duration,ease:`power1.inOut`,onComplete:()=>{n.uTexA.value=M[t],n.uAspectA.value=j[t],n.uMix.value=0,L=null}})}function W(t){t&&T()||(t?(F=!0,e.to(N.uniforms.uOpacity,{value:1,duration:.6,ease:`power2.out`,overwrite:!0})):e.to(N.uniforms.uOpacity,{value:0,duration:.6,ease:`power2.out`,overwrite:!0,onComplete:()=>{F=!1,v.setRenderTarget(D),v.clear(),v.setRenderTarget(null)}}))}z(),v.compileAsync(O,k);let G=null;return y&&c(async()=>{let{default:e}=await import(`./lil-gui.esm.riACrVWc.js`);return{default:e}},[]).then(({default:e})=>{let t=N.uniforms;G=new e({title:`Steps Image`}),G.add(R,`scale`,.5,2,.01).name(`scale`);let n=G.addFolder(`ripple`);n.add(t.uWavePow,`value`,0,.15,.001).name(`wave pow`),n.add(t.uWaveFreq,`value`,5,80,1).name(`wave freq`),n.add(t.uWaveWidth,`value`,.05,1,.01).name(`wave width`),n.add(t.uFalloff,`value`,0,30,.1).name(`falloff`),n.add(t.uBoostStrength,`value`,0,2,.01).name(`boost`),n.add(t.uCrossfadeWidth,`value`,.01,.4,.01).name(`crossfade`),n.add(R,`duration`,.2,3,.05).name(`duration`),G.add({next:()=>U((I+1)%M.length)},`next`).name(`► next texture`)}),{render:V,resize:H,setVisible:W,setActive:U,get texture(){return D.texture}}}export{v as createStepsImageScene};