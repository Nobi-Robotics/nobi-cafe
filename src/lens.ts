import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

// Read the scene's depth once. The mip chain doubles as a diffusion filter for
// the highlights and as the out-of-focus image for the close-up camera.
export function createLens(renderer: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera, scene: THREE.Scene) {
  const hdr = renderer.extensions.has('EXT_color_buffer_float');
  const target = new THREE.WebGLRenderTarget(1, 1, {
    type: hdr ? THREE.HalfFloatType : THREE.UnsignedByteType,
    depthTexture: new THREE.DepthTexture(1, 1),
    generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter,
  });
  const uniforms = {
    picture: { value: target.texture }, depthMap: { value: target.depthTexture },
    pixel: { value: new THREE.Vector2() }, clip: { value: new THREE.Vector2(camera.near, camera.far) },
    focus: { value: 0 }, fancy: { value: true },
  };
  const pass = new FullScreenQuad(new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false, uniforms,
    vertexShader: `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
    fragmentShader: `
      varying vec2 vUv;
      uniform sampler2D picture, depthMap;
      uniform vec2 pixel, clip;
      uniform float focus;
      uniform bool fancy;
      float depth(vec2 uv) {
        return clip.x * clip.y / mix(clip.y, clip.x, texture2D(depthMap, uv).r);
      }
      // Sample opposing directions so that contributions cancel on a slope.
      float horizon(float delta, float radius) {
        return delta * inversesqrt(delta * delta + radius * radius)
             * (1. - smoothstep(.09, .57, abs(delta)));
      }
      float contact(float z) {
        float sum = 0.;
        vec2 ray = vec2(.96, .28);
        for (int i=0; i<7; i++) {
          float r = .022 + .022 * float(i);
          vec2 d = ray * pixel * (2. * r / (z * pixel.y));
          float a = horizon(z - depth(vUv + d), r);
          float b = horizon(z - depth(vUv - d), r);
          sum += max(0., a + b - .08);
          ray = mat2(-.737,.676,-.676,-.737) * ray;
        }
        return min(.60, sum * .092);
      }
      void main() {
        float level = 0.;
        float occlusion = 0.;
        vec3 glow = vec3(0.);
        if (fancy) {
          float z = depth(vUv);
          float scale = log2(max(1., .001 / pixel.y));
          if (focus > 0.) {
            level = (3.5 + scale) * smoothstep(.16, .65, abs(z - focus) / z);
          } else {
            level = (1.35 + scale) * smoothstep(.31, .54, abs(vUv.y - .48));
          }
          if (level < 2.) occlusion = contact(z) * (1. - smoothstep(.3, 2., level));
          glow = max(vec3(0.), textureLod(picture,vUv,4. + scale).rgb - .62) * .19;
        }
        vec3 c = textureLod(picture, vUv, level).rgb;
        c *= 1. - occlusion * vec3(.85, 1., 1.);
        c += glow * vec3(1.,.82,.66);
        float edge = dot(vUv-.5,vUv-.5);
        c *= 1.04 - .46 * edge;
        // Soft highlight shoulder, preserve the pinks and warm white ceramics.
        vec3 h = max(c - .64, 0.);
        c = min(c, vec3(.64)) + h / (1. + 2.55 * h);
        c = mix(vec3(dot(c,vec3(.24,.68,.08))), c, 1.09);
        gl_FragColor = vec4(max(c,vec3(0.)) + vec3(.009,.004,.006),1.);
        #include <colorspace_fragment>
      }`,
  }));
  return {
    resize(fancy: boolean) {
      const size = renderer.getDrawingBufferSize(new THREE.Vector2());
      const samples = fancy && renderer.getPixelRatio() < 1.6 && size.x * size.y < 2400000 ? Math.min(renderer.capabilities.maxSamples, 4) : 0;
      if (samples !== target.samples || fancy !== uniforms.fancy.value) target.dispose();
      target.samples = samples;
      target.texture.generateMipmaps = fancy;
      target.texture.minFilter = fancy ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
      target.setSize(size.x, size.y);
      uniforms.pixel.value.set(1 / size.x, 1 / size.y);
      uniforms.fancy.value = fancy;
    },
    render(focus = 0) {
      uniforms.focus.value = focus;
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      pass.render(renderer);
    },
  };
}
