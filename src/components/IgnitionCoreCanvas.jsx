import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import './IgnitionCoreCanvas.css';

export function IgnitionCoreCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.08, 7.55);

    const assembly = new THREE.Group();
    scene.add(assembly);

    // Outer faceted dark-navy metallic core
    const outerGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x09162b,
      metalness: 0.68,
      roughness: 0.24,
      clearcoat: 0.55,
      clearcoatRoughness: 0.18,
      flatShading: true,
    });
    const outerCore = new THREE.Mesh(outerGeo, outerMat);
    assembly.add(outerCore);

    // Precision architectural wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(1.42, 0);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x1e3558,
      transparent: true,
      opacity: 0.48,
    });
    const cageMesh = new THREE.LineSegments(cageEdges, cageMat);
    assembly.add(cageMesh);

    // Inner molten ember octahedron
    const emberGeo = new THREE.OctahedronGeometry(0.62, 0);
    const emberMat = new THREE.MeshStandardMaterial({
      color: 0xff5a00,
      emissive: 0xff6a00,
      emissiveIntensity: 1.15,
      metalness: 0.2,
      roughness: 0.28,
      flatShading: true,
    });
    const emberCore = new THREE.Mesh(emberGeo, emberMat);
    assembly.add(emberCore);

    // Twin inclined orbital rings
    const ringGeoA = new THREE.TorusGeometry(1.58, 0.022, 14, 96);
    const ringMatA = new THREE.MeshStandardMaterial({
      color: 0xff7b1a,
      emissive: 0xff5a00,
      emissiveIntensity: 0.42,
      metalness: 0.6,
      roughness: 0.3,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.set(Math.PI / 2.6, 0.38, 0);
    assembly.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(1.86, 0.014, 12, 96);
    const ringMatB = new THREE.MeshStandardMaterial({
      color: 0x0f2444,
      metalness: 0.72,
      roughness: 0.26,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.set(-Math.PI / 3.2, -0.55, 0.2);
    assembly.add(ringB);

    // Restrained orbiting ember nodes
    const sparkCount = 72;
    const sparkPositions = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i += 1) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / sparkCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.78 + (i % 4) * 0.1;
      sparkPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      sparkPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      sparkPositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    const sparkMat = new THREE.PointsMaterial({
      color: 0xff8a1f,
      size: 0.045,
      transparent: true,
      opacity: 0.78,
    });
    const sparks = new THREE.Points(sparkGeo, sparkMat);
    assembly.add(sparks);

    // Lighting setup
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x0b1628, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(3.6, 4.4, 5.2);
    scene.add(keyLight);

    const emberRimLight = new THREE.DirectionalLight(0xff7714, 2.4);
    emberRimLight.position.set(-4.2, -1.4, 2.6);
    scene.add(emberRimLight);

    const topCoolLight = new THREE.DirectionalLight(0x9fc2ff, 0.9);
    topCoolLight.position.set(-1.5, 4.5, -3.0);
    scene.add(topCoolLight);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotX = 0.22;
    let targetRotY = -0.35;
    let velX = 0;
    let velY = 0;

    const resize = () => {
      const width = Math.max(1, canvas.clientWidth);
      const height = Math.max(1, canvas.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(canvas);
    resize();

    const onPointerDown = (event) => {
      isDragging = true;
      prevX = event.clientX;
      prevY = event.clientY;
      canvas.setPointerCapture?.(event.pointerId);
    };

    const onPointerMove = (event) => {
      if (isDragging) {
        const dx = event.clientX - prevX;
        const dy = event.clientY - prevY;
        velY = dx * 0.008;
        velX = dy * 0.008;
        targetRotY += velY;
        targetRotX += velX;
        prevX = event.clientX;
        prevY = event.clientY;
      } else if (!reduceMotion) {
        const rect = canvas.getBoundingClientRect();
        const nx = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        const ny = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        targetRotY += (nx * 0.35 - velY) * 0.025;
        targetRotX = 0.22 + ny * 0.22;
      }
    };

    const onPointerUp = (event) => {
      isDragging = false;
      canvas.releasePointerCapture?.(event.pointerId);
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    let lastTime = performance.now();

    const renderFrame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;
      const t = now * 0.001;

      if (!isDragging) {
        targetRotY += velY;
        targetRotX += velX;
        velX *= 0.92;
        velY *= 0.92;
        if (!reduceMotion) {
          targetRotY += dt * 0.28;
        }
      }

      assembly.rotation.x += (targetRotX - assembly.rotation.x) * 0.09;
      assembly.rotation.y += (targetRotY - assembly.rotation.y) * 0.09;

      if (!reduceMotion) {
        assembly.position.y = Math.sin(t * 1.15) * 0.08;
        emberCore.rotation.y = -t * 0.7;
        emberCore.rotation.z = t * 0.45;
        ringA.rotation.z = t * 0.24;
        ringB.rotation.z = -t * 0.18;
        sparks.rotation.y = -t * 0.14;
      }

      renderer.render(scene, camera);
      if (!reduceMotion || isDragging || Math.abs(velX) > 0.001 || Math.abs(velY) > 0.001) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(renderFrame);
    };

    startLoop();
    if (reduceMotion) {
      canvas.addEventListener('pointerdown', startLoop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', startLoop);
      window.removeEventListener('pointerup', onPointerUp);

      outerGeo.dispose();
      outerMat.dispose();
      cageGeo.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      emberGeo.dispose();
      emberMat.dispose();
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D Ignitus Poietik architectural core"
      className="ignition-core-canvas"
    />
  );
}
