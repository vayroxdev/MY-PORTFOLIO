import React, { useEffect, useRef, useState } from 'react';

interface ThreeHeroCanvasProps {
  theme: 'dark' | 'light';
}

export const ThreeHeroCanvas: React.FC<ThreeHeroCanvasProps> = ({ theme }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [is3DReady, setIs3DReady] = useState(false);
  const [webGLSupported, setWebGLSupported] = useState(true);

  // Check if mobile device or low-power device
  const isDark = theme === 'dark';

  useEffect(() => {
    let isMounted = true;
    let cleanupThree: (() => void) | undefined;

    // F11: Respect prefers-reduced-motion, saveData mode, and low-spec hardware
    const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveDataActive = typeof navigator !== 'undefined' && (navigator as any)?.connection?.saveData === true;
    const isWeakHardware = typeof navigator !== 'undefined' && typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency < 4;

    if (prefersReducedMotion || saveDataActive || isWeakHardware) {
      setWebGLSupported(false);
      return;
    }

    // Check basic WebGL support
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setWebGLSupported(false);
        return;
      }
    } catch {
      setWebGLSupported(false);
      return;
    }

    // Schedule 3D initialization after main thread is completely idle (boosts mobile FCP/LCP/TBT)
    const initTimer = window.requestIdleCallback
      ? window.requestIdleCallback(initThreeScene, { timeout: 1200 })
      : setTimeout(initThreeScene, 300);

    async function initThreeScene() {
      if (!isMounted) return;
      const container = containerRef.current;
      if (!container) return;

      try {
        // Dynamically import Three.js only when ready
        const THREE = await import('three');
        if (!isMounted || !containerRef.current) return;

        const isMobile = window.innerWidth < 768;
        const width = container.clientWidth || (isMobile ? 320 : 450);
        const height = container.clientHeight || (isMobile ? 340 : 480);

        // Three.js Scene Setup
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
        camera.position.set(0, 0, 7.5);

        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: !isMobile, // Disable antialiasing on mobile GPU to preserve 60fps
          powerPreference: isMobile ? 'low-power' : 'high-performance',
          precision: isMobile ? 'mediump' : 'highp'
        });

        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.5));
        
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Group for the 3D Emblem
        const emblemGroup = new THREE.Group();
        scene.add(emblemGroup);

        // Procedural 3D "V" emblem
        const vShape = new THREE.Shape();
        vShape.moveTo(-1.5, 1.4);
        vShape.lineTo(-0.65, 1.4);
        vShape.lineTo(0.0, -1.2);
        vShape.lineTo(0.65, 1.4);
        vShape.lineTo(1.5, 1.4);
        vShape.lineTo(0.35, -1.8);
        vShape.lineTo(-0.35, -1.8);
        vShape.closePath();

        const extrudeSettings = {
          depth: 0.4,
          bevelEnabled: true,
          bevelSegments: isMobile ? 2 : 4,
          steps: 1,
          bevelSize: 0.1,
          bevelThickness: 0.12,
        };

        const vGeometry = new THREE.ExtrudeGeometry(vShape, extrudeSettings);
        vGeometry.center();

        const emblemMaterial = new THREE.MeshStandardMaterial({
          color: new THREE.Color(0x2563eb),
          emissive: new THREE.Color(isDark ? 0x0e2554 : 0x1e40af),
          emissiveIntensity: isDark ? 0.4 : 0.2,
          roughness: 0.25,
          metalness: 0.75,
        });

        const vMesh = new THREE.Mesh(vGeometry, emblemMaterial);
        emblemGroup.add(vMesh);

        // Glowing orbital ring
        const ringGeo = new THREE.TorusGeometry(2.3, 0.025, 12, isMobile ? 48 : 80);
        const ringMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(0x60a5fa),
          transparent: true,
          opacity: isDark ? 0.4 : 0.25,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 3;
        emblemGroup.add(ringMesh);

        // Cyber Particles (optimized count on mobile)
        const particleCount = isMobile ? 40 : 120;
        const particleGeo = new THREE.BufferGeometry();
        const particlePositions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
          particlePositions[i] = (Math.random() - 0.5) * 12;
          particlePositions[i + 1] = (Math.random() - 0.5) * 9;
          particlePositions[i + 2] = (Math.random() - 0.5) * 6;
        }

        particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
        const particleMat = new THREE.PointsMaterial({
          color: isDark ? 0x93c5fd : 0x2563eb,
          size: isMobile ? 0.09 : 0.07,
          transparent: true,
          opacity: isDark ? 0.6 : 0.4,
          blending: THREE.AdditiveBlending,
        });
        const particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, isDark ? 1.0 : 1.5);
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0x60a5fa, 2.2);
        dirLight.position.set(4, 4, 5);
        scene.add(dirLight);

        // Mouse interaction
        let targetRotationX = 0;
        let targetRotationY = 0;

        const handlePointerMove = (e: MouseEvent) => {
          const rect = container.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            targetRotationY = x * 1.5;
            targetRotationX = y * 1.0;
          }
        };

        window.addEventListener('mousemove', handlePointerMove, { passive: true });

        // Animation Loop with IntersectionObserver pausing when scrolled away
        let animationFrameId: number;
        const startTime = performance.now();
        let isVisible = true;

        const observer = new IntersectionObserver(
          ([entry]) => {
            isVisible = entry.isIntersecting;
          },
          { threshold: 0.05 }
        );
        observer.observe(container);

        const animate = () => {
          animationFrameId = requestAnimationFrame(animate);
          if (!isVisible) return; // Pause GPU processing when scrolled off-screen!

          const elapsed = (performance.now() - startTime) / 1000;
          emblemGroup.position.y = Math.sin(elapsed * 1.5) * 0.12;
          emblemGroup.rotation.y += (targetRotationY - emblemGroup.rotation.y) * 0.05 + 0.004;
          emblemGroup.rotation.x += (targetRotationX - emblemGroup.rotation.x) * 0.05;

          ringMesh.rotation.z = elapsed * 0.4;
          particles.rotation.y = elapsed * 0.03;

          renderer.render(scene, camera);
        };

        animate();
        setIs3DReady(true);

        // Resize Observer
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

        cleanupThree = () => {
          window.removeEventListener('mousemove', handlePointerMove);
          observer.disconnect();
          resizeObserver.disconnect();
          cancelAnimationFrame(animationFrameId);
          if (container.contains(renderer.domElement)) {
            container.removeChild(renderer.domElement);
          }
          vGeometry.dispose();
          emblemMaterial.dispose();
          ringGeo.dispose();
          ringMat.dispose();
          particleGeo.dispose();
          particleMat.dispose();
          renderer.dispose();
        };
      } catch (err) {
        console.warn('WebGL init fallback:', err);
        setWebGLSupported(false);
      }
    }

    return () => {
      isMounted = false;
      if (typeof initTimer === 'number') {
        clearTimeout(initTimer);
      } else if (window.cancelIdleCallback && typeof initTimer === 'number') {
        window.cancelIdleCallback(initTimer);
      } else {
        clearTimeout(initTimer as unknown as ReturnType<typeof setTimeout>);
      }
      if (cleanupThree) cleanupThree();
    };
  }, [theme, isDark]);

  if (!webGLSupported) {
    return (
      <div className="w-full h-[320px] sm:h-[420px] flex items-center justify-center">
        <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-3xl bg-gradient-to-tr from-blue-700 via-blue-600 to-cyan-500 flex items-center justify-center shadow-2xl shadow-blue-600/30 animate-pulse">
          <span className="font-display font-black text-6xl sm:text-7xl text-white tracking-wider">V</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[320px] sm:h-[420px] lg:h-[480px] flex items-center justify-center">
      {/* Three.js canvas container */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Lightweight Instant CSS Fallback / Pre-loader before Three.js hydrates */}
      {!is3DReady && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center">
            {/* Glowing orbital CSS ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400/40 animate-spin [animation-duration:8s]" />
            <div className="absolute inset-2 rounded-full border border-blue-500/30 animate-pulse" />
            
            {/* Styled 3D Letter Badge */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center shadow-xl shadow-blue-600/40 transform hover:scale-105 transition-transform">
              <span className="font-display font-black text-5xl sm:text-6xl text-white drop-shadow-md">V</span>
            </div>
          </div>
        </div>
      )}

      {/* 3D Interaction Hint Badge */}
      {is3DReady && (
        <div className="absolute bottom-1 sm:bottom-3 px-3 py-1 rounded-full bg-slate-900/60 dark:bg-black/60 backdrop-blur-md border border-white/10 text-[10px] sm:text-[11px] font-medium text-slate-300 pointer-events-none flex items-center gap-1.5 shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          Interactive 3D WebGL
        </div>
      )}
    </div>
  );
};
