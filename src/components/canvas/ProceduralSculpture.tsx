'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';


const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uTime;
  uniform float uScroll;
  varying vec2 vUv;

  float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float noise(vec3 p) {
    vec3 i = floor(p); vec3 f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(mix(hash(i), hash(i+vec3(1,0,0)), f.x), mix(hash(i+vec3(0,1,0)), hash(i+vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i+vec3(0,0,1)), hash(i+vec3(1,0,1)), f.x), mix(hash(i+vec3(0,1,1)), hash(i+vec3(1,1,1)), f.x), f.y), f.z);
  }
  float field(vec3 p) {
    float t = uTime * 0.19;
    float n = noise(p * 2.1 + vec3(t, -t*0.7, t*0.5));
    float n2 = noise(p * 4.2 - vec3(t*0.8, t*0.4, -t));
    float d = length(p) - 0.78;
    d += (n - 0.5) * 0.40 + (n2 - 0.5) * 0.11;
    d += sin(p.x * 4.2 + p.z * 2.8 + t) * sin(p.y * 3.6 - t * 0.8) * 0.055;
    vec2 pointer = uPointer * vec2(0.34, 0.24);
    float influence = exp(-length(p.xy - pointer) * 3.2);
    d += influence * sin(p.z * 8.0 + uTime * 1.3) * 0.055;
    d += sin(p.x * 3.0 + p.y * 2.2 + uScroll * 3.5) * 0.026;
    return d;
  }
  vec3 normalAt(vec3 p) {
    vec2 e = vec2(0.002, 0.0);
    return normalize(vec3(field(p+e.xyy)-field(p-e.xyy), field(p+e.yxy)-field(p-e.yxy), field(p+e.yyx)-field(p-e.yyx)));
  }
  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5*uResolution) / uResolution.y;
    vec3 ro = vec3(0.0, 0.0, 2.8);
    vec3 rd = normalize(vec3(uv, -1.85));
    float total = 0.0; float distanceField = 0.0; vec3 p;
    for(int i=0; i<76; i++) {
      p = ro + rd * total;
      distanceField = field(p);
      if(distanceField < 0.002 || total > 5.5) break;
      total += max(distanceField * 0.72, 0.009);
    }
    vec3 color = vec3(0.018, 0.018, 0.019);
    if(total < 5.5) {
      vec3 n = normalAt(p);
      vec3 viewDir = normalize(-rd);
      vec3 lightA = normalize(vec3(-0.65, 0.75, 0.8));
      vec3 lightB = normalize(vec3(0.8, -0.3, 0.55));
      float diffuse = max(dot(n, lightA), 0.0);
      float rim = pow(1.0 - max(dot(n, viewDir), 0.0), 2.4);
      float spec = pow(max(dot(reflect(-lightA, n), viewDir), 0.0), 34.0);
      float bands = 0.5 + 0.5*sin(p.y*15.0 + noise(p*5.0 + uTime*0.1)*4.0);
      float silver = 0.12 + diffuse*0.24 + rim*0.36 + spec*0.8;
      silver += smoothstep(0.77, 0.98, bands) * 0.09;
      silver += max(dot(n, lightB), 0.0) * 0.10;
      color = vec3(silver * 0.94, silver * 0.97, silver);
      color *= 0.78 + 0.22 * smoothstep(1.25, 0.15, length(p.xy));
    }
    float vignette = smoothstep(1.35, 0.15, length(uv));
    color = mix(vec3(0.008), color, vignette);
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export default function ProceduralSculpture() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: false, antialias: false, powerPreference: 'low-power' });
    } catch {
      container.classList.add('liquid-fallback');
      return;
    }

    const canvas = renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    container.prepend(canvas);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1 : 1.35));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 5);
    camera.position.z = 1;
    const material = new THREE.ShaderMaterial({
      vertexShader, fragmentShader,
      uniforms: {
        uResolution: { value: new THREE.Vector2(container.clientWidth * renderer.getPixelRatio(), container.clientHeight * renderer.getPixelRatio()) },
        uPointer: { value: new THREE.Vector2() },
        uTime: { value: 0 }, uScroll: { value: 0 },
      },
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let visible = true;
    let frame = 0;
    const start = performance.now();
    const smoothPointer = new THREE.Vector2();
    const targetPointer = new THREE.Vector2();
    const onPointer = (event: PointerEvent) => {
      if (reduceMotion) return;
      const rect = container.getBoundingClientRect();
      targetPointer.set(((event.clientX - rect.left) / rect.width - 0.5) * 2, -((event.clientY - rect.top) / rect.height - 0.5) * 2);
    };
    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      material.uniforms.uScroll.value = THREE.MathUtils.clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0, 1);
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(container);
    const resize = new ResizeObserver(() => {
      const width = container.clientWidth; const height = container.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height);
      material.uniforms.uResolution.value.set(width * renderer.getPixelRatio(), height * renderer.getPixelRatio());
    });
    resize.observe(container);
    if (!reduceMotion) container.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const animate = (now: number) => {
      frame = requestAnimationFrame(animate);
      if (!visible || document.hidden) return;
      smoothPointer.lerp(targetPointer, 0.035);
      material.uniforms.uPointer.value.copy(smoothPointer);
      material.uniforms.uTime.value = reduceMotion ? 0 : (now - start) / 1000;
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame); observer.disconnect(); resize.disconnect();
      container.removeEventListener('pointermove', onPointer); window.removeEventListener('scroll', onScroll);
      mesh.geometry.dispose(); material.dispose(); renderer.dispose(); canvas.remove();
    };
  }, []);

  return (
    <div ref={containerRef} className="liquid-scene" role="img" aria-label="An evolving silver liquid-metal sculpture in a dark field">
      <div className="liquid-scene__grain" aria-hidden="true" />
      <div className="liquid-scene__caption" aria-hidden="true"><span>FIELD STUDY / 01</span><span>FORM IN MOTION</span></div>
      <div className="liquid-scene__crosshair" aria-hidden="true">+</div>
    </div>
  );
}
