'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uHover;
  uniform vec2 uPointer;
  uniform vec2 uPointerVel;
  uniform float uPixelRatio;
  uniform float uPointScale;

  attribute float aLum;
  attribute vec3 aSeed;

  varying float vLum;
  varying float vMist;
  varying float vEdge;

  // 2D/3D Simplex-style hash & gradient noise for divergence-free curl mist
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  // Approximate 3D curl noise for smooth, smoke-like mist dispersion
  vec3 curlNoise(vec3 p) {
    const float e = 0.12;
    float n1 = snoise(p + vec3(0.0, e, 0.0));
    float n2 = snoise(p - vec3(0.0, e, 0.0));
    float n3 = snoise(p + vec3(0.0, 0.0, e));
    float n4 = snoise(p - vec3(0.0, 0.0, e));
    float n5 = snoise(p + vec3(e, 0.0, 0.0));
    float n6 = snoise(p - vec3(e, 0.0, 0.0));

    float x = (n1 - n2) - (n3 - n4);
    float y = (n3 - n4) - (n5 - n6);
    float z = (n5 - n6) - (n1 - n2);
    return normalize(vec3(x, y, z) + 0.0001);
  }

  void main() {
    vLum = aLum;
    vec3 pos = position;

    // Smooth elliptical edge mask: keep face & shoulders at 100% clarity, fade outer vignette into #080808
    vec2 normPos = pos.xy * vec2(1.05, 0.88);
    float radial = length(normPos);
    vEdge = 1.0 - smoothstep(0.72, 1.08, radial);

    // Subtle resting micro-breath so grains feel alive without losing crispness
    float idleDrift = sin(uTime * 0.7 + aSeed.x * 6.2831) * 0.0025;
    pos.z += idleDrift;

    // Distance & vector from cursor in portrait space
    vec2 fromCursor = pos.xy - uPointer;
    float distToCursor = length(fromCursor);
    float cursorField = exp(-distToCursor * 2.1);

    // Per-grain mass/drag factor (lighter grains disperse further and swirl faster)
    float lightness = 0.55 + 0.9 * aSeed.y;

    // Overall mist factor: global hover lift + intense localized field near cursor
    float mist = uHover * (0.36 + 0.88 * cursorField) * lightness;
    mist = clamp(mist, 0.0, 1.5);
    vMist = mist;

    if (mist > 0.001) {
      // Two-octave divergence-free curl noise: broad fluid eddies + fine wispy filaments
      vec3 flowBroad = curlNoise(vec3(pos.xy * 1.55, uTime * 0.24 + aSeed.z * 1.5));
      vec3 flowFine = curlNoise(vec3(pos.xy * 4.25 + flowBroad.xy * 0.35, uTime * 0.45 + aSeed.x * 3.0));
      vec3 curl = normalize(flowBroad * 0.72 + flowFine * 0.28 + 0.0001);

      // Tangential vortex swirl + radial repulsion around cursor
      vec2 radialDir = fromCursor / max(distToCursor, 0.001);
      vec2 tangentDir = vec2(-radialDir.y, radialDir.x);

      // Cursor wake momentum from pointer velocity
      vec2 wake = uPointerVel * cursorField * 2.4 * uHover;

      // Combine curl turbulence, vortex swirl, radial scatter, thermal buoyancy, and 3D depth
      vec3 drift = curl * (0.34 * mist);
      drift.xy += radialDir * (0.18 * cursorField * uHover * lightness);
      drift.xy += tangentDir * (0.14 * cursorField * uHover * (aSeed.x - 0.35));
      drift.xy += wake;
      drift.y += 0.16 * mist * (0.3 + aSeed.x);
      drift.z += (aSeed.z - 0.5) * 0.48 * mist;

      // Non-linear ease for snappy dispersion & smooth spring-like settle
      float phase = smoothstep(0.0, 1.0, min(mist, 1.0));
      pos += drift * (0.65 + 0.35 * phase);
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Keep grains minute even when dissolved into mist (no thick blobs)
    float baseSize = mix(0.85, 1.48, aLum);
    float mistScale = mix(1.0, 0.72 + 0.32 * aSeed.y, clamp(mist, 0.0, 1.0));
    gl_PointSize = baseSize * mistScale * uPixelRatio * uPointScale * (2.6 / max(-mvPosition.z, 0.5));
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  varying float vLum;
  varying float vMist;
  varying float vEdge;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    // Crisp grain at rest for clear facial features, softening into mist on hover
    float edgeSoftness = mix(0.14, 0.48, clamp(vMist, 0.0, 1.0));
    float alpha = 1.0 - smoothstep(0.5 - edgeSoftness, 0.5, dist);

    // Fade outer vignette & attenuate opacity into delicate mist on hover
    alpha *= vEdge;
    alpha *= mix(0.98, 0.28, clamp(vMist * 0.9, 0.0, 1.0));

    // High-contrast monochrome portrait tone matching #F1F1F1 / #858585
    float contrastLum = smoothstep(0.04, 0.92, vLum);
    float tone = mix(0.10, 0.98, pow(contrastLum, 0.88));
    vec3 color = vec3(tone * 0.97, tone * 0.98, tone);

    gl_FragColor = vec4(color, alpha);
  }
`;

export default function PortraitParticleField() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      container.classList.add('liquid-fallback');
      return;
    }

    const canvas = renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    container.prepend(canvas);

    const pixelRatio = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      20
    );
    camera.position.z = 2.85;

    let points: THREE.Points | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let disposed = false;

    const targetPointer = new THREE.Vector2(0, 0);
    const smoothPointer = new THREE.Vector2(0, 0);
    const prevPointer = new THREE.Vector2(0, 0);
    const pointerVel = new THREE.Vector2(0, 0);
    const tempVel = new THREE.Vector2(0, 0);
    let targetHover = 0;
    let smoothHover = 0;
    let hoverVelocity = 0;

    // Load portrait and sample 100,000+ grains onto BufferGeometry
    const img = new Image();
    img.src = '/images/harshit-portrait.jpg';
    img.onload = () => {
      if (disposed) return;

      const cols = 340;
      const rows = Math.round(cols * (img.height / Math.max(img.width, 1)));
      const offscreen = document.createElement('canvas');
      offscreen.width = cols;
      offscreen.height = rows;
      const ctx = offscreen.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, cols, rows);
      const pixels = ctx.getImageData(0, 0, cols, rows).data;

      const positions: number[] = [];
      const luminances: number[] = [];
      const seeds: number[] = [];

      const aspect = cols / rows;
      const scaleY = 2.05;
      const scaleX = scaleY * aspect;

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = (y * cols + x) * 4;
          const r = pixels[idx];
          const g = pixels[idx + 1];
          const b = pixels[idx + 2];
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          // Normalized plane coords [-1, 1]
          const nx = (x / (cols - 1) - 0.5) * 2;
          const ny = -(y / (rows - 1) - 0.5) * 2;
          const radial = Math.hypot(nx * 1.04, ny * 0.88);

          // Skip only far outer dark corners so 100,000+ grains remain while blending seamlessly
          if (radial > 1.08 || (lum < 0.045 && radial > 0.72)) continue;

          // Minimal jitter so fine facial details (eyes, glasses) stay sharp
          const jx = (Math.random() - 0.5) * (scaleX / cols) * 0.25;
          const jy = (Math.random() - 0.5) * (scaleY / rows) * 0.25;

          positions.push(
            (x / (cols - 1) - 0.5) * scaleX + jx,
            -(y / (rows - 1) - 0.5) * scaleY + jy,
            (lum - 0.5) * 0.08
          );
          luminances.push(lum);
          seeds.push(Math.random(), Math.random(), Math.random());
        }
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('aLum', new THREE.Float32BufferAttribute(luminances, 1));
      geometry.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 3));

      material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        uniforms: {
          uTime: { value: 0 },
          uHover: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uPointerVel: { value: new THREE.Vector2(0, 0) },
          uPixelRatio: { value: pixelRatio },
          uPointScale: { value: container.clientHeight / 420 },
        },
      });

      points = new THREE.Points(geometry, material);
      scene.add(points);
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
      // Map normalized container coords into portrait world space
      targetPointer.set(nx * 0.95, ny * 1.05);
    };

    const onPointerEnter = (e: PointerEvent) => {
      targetHover = 1;
      updatePointer(e.clientX, e.clientY);
    };
    const onPointerMove = (e: PointerEvent) => {
      targetHover = 1;
      updatePointer(e.clientX, e.clientY);
    };
    const onPointerLeave = () => {
      targetHover = 0;
    };

    container.addEventListener('pointerenter', onPointerEnter);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    let visible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const onResize = () => {
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (material) {
        material.uniforms.uPointScale.value = h / 420;
      }
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const start = performance.now();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!visible || document.hidden) return;

      // Damped spring physics for hover dissolve & settle-back
      const stiffness = targetHover > smoothHover ? 0.018 : 0.011;
      const damping = targetHover > smoothHover ? 0.82 : 0.86;
      const force = (targetHover - smoothHover) * stiffness;
      hoverVelocity = (hoverVelocity + force) * damping;
      smoothHover = Math.max(0, smoothHover + hoverVelocity);

      prevPointer.copy(smoothPointer);
      smoothPointer.lerp(targetPointer, 0.14);
      pointerVel.lerp(
        tempVel.copy(smoothPointer).sub(prevPointer),
        0.25
      );

      if (material) {
        material.uniforms.uTime.value = (performance.now() - start) * 0.001;
        material.uniforms.uHover.value = smoothHover;
        material.uniforms.uPointer.value.copy(smoothPointer);
        material.uniforms.uPointerVel.value.copy(pointerVel);
      }

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointerenter', onPointerEnter);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      geometry?.dispose();
      material?.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="liquid-scene portrait-scene"
      role="img"
      aria-label="Interactive monochrome grain portrait of Harshit Gupta that dissolves into mist on hover"
    >
      <div className="liquid-scene__crosshair" aria-hidden="true">+</div>
      <div className="liquid-scene__caption" aria-hidden="true">
        <span>GRAIN FORMATION // 100,000+ PARTICLES</span>
        <span>HOVER TO DISPERSE</span>
      </div>
    </div>
  );
}
