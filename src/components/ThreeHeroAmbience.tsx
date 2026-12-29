import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeHeroAmbienceProps {
  colorMode: 'day' | 'night';
}

function createEmberTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 248, 224, 1)');
  grad.addColorStop(0.32, 'rgba(255, 224, 160, 0.85)');
  grad.addColorStop(0.68, 'rgba(218, 130, 56, 0.25)');
  grad.addColorStop(1, 'rgba(218, 130, 56, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Lightweight Three.js WebGL ambience inspired by Desi Tadka's candlelit
 * wooden lattice (jaali) dining room and warm spice kitchen:
 * interlocking antique-brass rings, dual octagonal star frame, pendant halo,
 * and multi-hue rising embers anchored strictly on the right side so the hero
 * headline sits on calm, legible space.
 */
export function ThreeHeroAmbience({ colorMode }: ThreeHeroAmbienceProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.4);

    const isNight = colorMode === 'night';

    // Warm dining-room lighting rig for brushed antique brass
    const ambientLight = new THREE.AmbientLight(isNight ? 0xffe6bd : 0xfff1d6, isNight ? 1.1 : 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(isNight ? 0xf5c976 : 0xffdf9a, isNight ? 16 : 14, 18);
    keyLight.position.set(4.5, 2.8, 4.2);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xd45d1e, isNight ? 9 : 7, 14);
    rimLight.position.set(0.6, -2.2, 2.8);
    scene.add(rimLight);

    // Anchor mandala strictly on the right half so left headline stays quiet
    const baseAnchorX = width < 640 ? 1.8 : 2.4;
    const baseAnchorY = 0.04;
    const group = new THREE.Group();
    group.position.set(baseAnchorX, baseAnchorY, 0);
    scene.add(group);

    const brassColor = isNight ? 0xdfb660 : 0xc48b28;
    const deepBrassColor = isNight ? 0xc2933a : 0x9e6c1c;
    const terracottaTint = isNight ? 0xdf5a4b : 0xa32920;

    // 1. Outer filigree torus ring
    const outerGeo = new THREE.TorusGeometry(2.26, 0.024, 14, 96);
    const outerMat = new THREE.MeshStandardMaterial({
      color: brassColor,
      metalness: 0.85,
      roughness: 0.34,
      transparent: true,
      opacity: isNight ? 0.56 : 0.44,
    });
    const outerRing = new THREE.Mesh(outerGeo, outerMat);
    group.add(outerRing);

    // 2. Delicate inner filigree ring
    const filigreeGeo = new THREE.TorusGeometry(2.04, 0.01, 10, 96);
    const filigreeMat = new THREE.MeshStandardMaterial({
      color: deepBrassColor,
      metalness: 0.8,
      roughness: 0.42,
      transparent: true,
      opacity: isNight ? 0.42 : 0.32,
    });
    const filigreeRing = new THREE.Mesh(filigreeGeo, filigreeMat);
    filigreeRing.position.z = 0.14;
    group.add(filigreeRing);

    // 3. Faceted lattice torus knot (jaali weave core)
    const innerGeo = new THREE.TorusKnotGeometry(1.32, 0.02, 128, 10, 2, 5);
    const innerMat = new THREE.MeshStandardMaterial({
      color: brassColor,
      metalness: 0.78,
      roughness: 0.38,
      transparent: true,
      opacity: isNight ? 0.34 : 0.26,
      wireframe: true,
    });
    const innerLattice = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerLattice);

    // 4. Dual octagonal brass frames forming a subtle 8-pointed jaali star
    const octGeo = new THREE.RingGeometry(1.76, 1.815, 8);
    const octMat = new THREE.MeshBasicMaterial({
      color: brassColor,
      transparent: true,
      opacity: isNight ? 0.32 : 0.24,
      side: THREE.DoubleSide,
    });
    const octRingA = new THREE.Mesh(octGeo, octMat);
    octRingA.position.z = -0.32;
    group.add(octRingA);

    const octRingB = new THREE.Mesh(octGeo, octMat);
    octRingB.rotation.z = Math.PI / 8;
    octRingB.position.z = -0.34;
    group.add(octRingB);

    // 5. Delicate vertical brass pendant halo (evoking dining-booth pendant lamps)
    const pendantGroup = new THREE.Group();
    const haloGeo = new THREE.TorusGeometry(0.56, 0.014, 12, 64);
    const haloMat = new THREE.MeshStandardMaterial({
      color: isNight ? 0xeccb7e : 0xd6a03e,
      metalness: 0.88,
      roughness: 0.28,
      transparent: true,
      opacity: isNight ? 0.46 : 0.36,
    });
    const haloRing = new THREE.Mesh(haloGeo, haloMat);
    haloRing.rotation.y = Math.PI / 2;
    pendantGroup.add(haloRing);

    const rodGeo = new THREE.CylinderGeometry(0.008, 0.008, 2.9, 8);
    const rodMat = new THREE.MeshBasicMaterial({
      color: deepBrassColor,
      transparent: true,
      opacity: isNight ? 0.3 : 0.22,
    });
    const rod = new THREE.Mesh(rodGeo, rodMat);
    rod.position.y = 2.02;
    pendantGroup.add(rod);

    const dropGeo = new THREE.OctahedronGeometry(0.11, 1);
    const dropMat = new THREE.MeshStandardMaterial({
      color: terracottaTint,
      emissive: isNight ? 0xd45d1e : 0xa32920,
      emissiveIntensity: isNight ? 0.45 : 0.28,
      metalness: 0.5,
      roughness: 0.3,
      transparent: true,
      opacity: isNight ? 0.72 : 0.58,
    });
    const dropFinial = new THREE.Mesh(dropGeo, dropMat);
    dropFinial.position.y = 0;
    pendantGroup.add(dropFinial);

    pendantGroup.position.set(0.18, 0.12, 0.38);
    group.add(pendantGroup);

    // Warm multi-hue floating embers (turmeric gold, saffron amber, subtle terracotta spark)
    const particleCount = isNight ? 148 : 112;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const drifts = new Float32Array(particleCount);

    const palette = isNight
      ? [new THREE.Color(0xdfb660), new THREE.Color(0xe58043), new THREE.Color(0xdf5a4b)]
      : [new THREE.Color(0xc99632), new THREE.Color(0xd45d1e), new THREE.Color(0xa32920)];

    for (let i = 0; i < particleCount; i++) {
      // Bias slightly toward center-right so embers lift off the mandala side
      positions[i * 3] = -2.2 + Math.random() * 8.6;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4.6;
      speeds[i] = 0.002 + Math.random() * 0.0042;
      drifts[i] = Math.random() * Math.PI * 2;

      const roll = Math.random();
      const chosen = roll < 0.54 ? palette[0] : roll < 0.84 ? palette[1] : palette[2];
      colors[i * 3] = chosen.r;
      colors[i * 3 + 1] = chosen.g;
      colors[i * 3 + 2] = chosen.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const emberTexture = createEmberTexture();
    const pMat = new THREE.PointsMaterial({
      size: isNight ? 0.14 : 0.115,
      map: emberTexture ?? undefined,
      vertexColors: true,
      transparent: true,
      opacity: isNight ? 0.72 : 0.58,
      depthWrite: false,
      blending: isNight ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    let anchorX = baseAnchorX;
    let contextLost = false;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      anchorX = w < 640 ? 1.8 : 2.4;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    let rafId = 0;
    let t = 0;
    const animate = () => {
      if (contextLost) return;
      t += 0.0055;

      const breath = 1 + Math.sin(t * 0.9) * 0.018;
      group.scale.setScalar(breath);

      outerRing.rotation.z = t * 0.34;
      outerRing.rotation.x = Math.sin(t * 0.55) * 0.22 + mouseY * 0.12;
      filigreeRing.rotation.z = -t * 0.22;
      filigreeRing.rotation.y = Math.cos(t * 0.4) * 0.25 + mouseX * 0.1;

      innerLattice.rotation.y = t * 0.48 + mouseX * 0.18;
      innerLattice.rotation.x = t * 0.26 + mouseY * 0.13;

      octRingA.rotation.z = -t * 0.18;
      octRingB.rotation.z = t * 0.14 + Math.PI / 8;

      pendantGroup.rotation.y = t * 0.38 + mouseX * 0.15;
      pendantGroup.rotation.z = Math.sin(t * 0.7) * 0.045;

      group.position.x += (anchorX + mouseX * 0.26 - group.position.x) * 0.045;
      group.position.y += (baseAnchorY - mouseY * 0.2 - group.position.y) * 0.045;

      const posAttr = pGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let y = posAttr.getY(i) + speeds[i];
        let x = posAttr.getX(i) + Math.sin(t * 0.9 + drifts[i]) * 0.0014;
        if (y > 3.2) {
          y = -3.2;
          x = -2.2 + Math.random() * 8.6;
        }
        posAttr.setXY(i, x, y);
      }
      posAttr.needsUpdate = true;

      renderer?.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer?.domElement.removeEventListener('webglcontextlost', handleContextLost);
      outerGeo.dispose();
      outerMat.dispose();
      filigreeGeo.dispose();
      filigreeMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      octGeo.dispose();
      octMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      rodGeo.dispose();
      rodMat.dispose();
      dropGeo.dispose();
      dropMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      emberTexture?.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [colorMode]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-30 sm:opacity-70 lg:opacity-85"
    />
  );
}
