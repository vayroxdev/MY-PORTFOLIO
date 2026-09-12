import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ThreeHeroCanvasProps {
  theme: 'dark' | 'light';
}

export const ThreeHeroCanvas: React.FC<ThreeHeroCanvasProps> = ({ theme }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webGLSupported, setWebGLSupported] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL support
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebGLSupported(false);
        return;
      }
    } catch {
      setWebGLSupported(false);
      return;
    }

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 500;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Group for the 3D Emblem
    const emblemGroup = new THREE.Group();
    scene.add(emblemGroup);

    // Build procedural 3D beveled "V" emblem
    const vShape = new THREE.Shape();
    // Coordinates for stylized sharp V shape
    vShape.moveTo(-1.6, 1.5);
    vShape.lineTo(-0.7, 1.5);
    vShape.lineTo(0.0, -1.3);
    vShape.lineTo(0.7, 1.5);
    vShape.lineTo(1.6, 1.5);
    vShape.lineTo(0.4, -1.9);
    vShape.lineTo(-0.4, -1.9);
    vShape.closePath();

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.45,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 2,
      bevelSize: 0.12,
      bevelThickness: 0.14,
    };

    const vGeometry = new THREE.ExtrudeGeometry(vShape, extrudeSettings);
    vGeometry.center();

    // Material: Premium physical deep royal blue with metallic sheen
    const isDark = theme === 'dark';
    const emblemMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x2563eb),
      emissive: new THREE.Color(isDark ? 0x0f2b66 : 0x1d4ed8),
      emissiveIntensity: isDark ? 0.35 : 0.15,
      roughness: 0.18,
      metalness: 0.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
    });

    const vMesh = new THREE.Mesh(vGeometry, emblemMaterial);
    emblemGroup.add(vMesh);

    // Inner glowing core accent ring
    const ringGeo = new THREE.TorusGeometry(2.4, 0.03, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x60a5fa),
      transparent: true,
      opacity: isDark ? 0.35 : 0.2,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 3;
    emblemGroup.add(ringMesh);

    // Second orbital ring
    const ring2Geo = new THREE.TorusGeometry(2.8, 0.015, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x3b82f6),
      transparent: true,
      opacity: isDark ? 0.25 : 0.15,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Mesh.rotation.y = Math.PI / 4;
    emblemGroup.add(ring2Mesh);

    // Floating Cyber Particles
    const particleCount = 180;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 14;
      particlePositions[i + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i + 2] = (Math.random() - 0.5) * 8;
      particleScales[i / 3] = Math.random() * 0.08 + 0.03;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: isDark ? 0x93c5fd : 0x2563eb,
      size: 0.08,
      transparent: true,
      opacity: isDark ? 0.65 : 0.45,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, isDark ? 0.9 : 1.4);
    scene.add(ambientLight);

    const primaryLight = new THREE.DirectionalLight(0x60a5fa, 2.5);
    primaryLight.position.set(5, 5, 6);
    scene.add(primaryLight);

    const blueBackLight = new THREE.DirectionalLight(0x1d4ed8, 3.0);
    blueBackLight.position.set(-5, -3, -4);
    scene.add(blueBackLight);

    const topCyanLight = new THREE.PointLight(0x38bdf8, 2.0, 15);
    topCyanLight.position.set(0, 4, 3);
    scene.add(topCyanLight);

    // Pointer Interaction State
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX = x * 2;
      mouseY = y * 2;
      targetRotationY = mouseX * 0.85;
      targetRotationX = mouseY * 0.65;
    };

    window.addEventListener('mousemove', handlePointerMove);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Gentle continuous floating oscillation
      const floatY = Math.sin(elapsedTime * 1.5) * 0.15;
      emblemGroup.position.y = floatY;

      // Subtle base rotation + smooth cursor lerp
      emblemGroup.rotation.y += (targetRotationY - emblemGroup.rotation.y) * 0.05 + 0.003;
      emblemGroup.rotation.x += (targetRotationX - emblemGroup.rotation.x) * 0.05;

      // Orbiting rings
      ringMesh.rotation.z = elapsedTime * 0.4;
      ring2Mesh.rotation.x = elapsedTime * 0.3;

      // Particles subtle drift
      particles.rotation.y = elapsedTime * 0.03;
      particles.rotation.x = Math.sin(elapsedTime * 0.05) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Observer for dynamic responsive sizing
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newW, height: newH } = entry.contentRect;
        if (newW > 0 && newH > 0) {
          camera.aspect = newW / newH;
          camera.updateProjectionMatrix();
          renderer.setSize(newW, newH);
        }
      }
    });

    resizeObserver.observe(container);

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      vGeometry.dispose();
      emblemMaterial.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, [theme]);

  if (!webGLSupported) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="relative w-48 h-48 rounded-3xl bg-gradient-to-tr from-blue-700 to-blue-500 flex items-center justify-center shadow-2xl shadow-blue-600/30">
          <span className="font-display font-extrabold text-7xl text-white tracking-wider">V</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[540px] flex items-center justify-center">
      {/* Three.js canvas container */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      
      {/* 3D Interaction Hint Badge */}
      <div className="absolute bottom-2 sm:bottom-4 px-3 py-1 rounded-full bg-slate-900/60 dark:bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-medium text-slate-300 pointer-events-none flex items-center gap-1.5 shadow-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
        Interactive 3D WebGL • Move cursor to inspect
      </div>
    </div>
  );
};
