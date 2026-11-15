import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Eye, EyeOff, Sparkles, RefreshCw } from 'lucide-react';

export default function ThreeVisualizer() {
  const mountRef = useRef(null);
  const [wireframeMode, setWireframeMode] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!mountRef.current || !isVisible) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 24;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // Group for all rotating objects
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Central Holographic Polyhedron (Gotham Core / Diamond Prism)
    const icosaGeometry = new THREE.IcosahedronGeometry(6.5, 1);
    const icosaMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4a843,
      emissive: 0x3d2906,
      roughness: 0.25,
      metalness: 0.85,
      wireframe: wireframeMode,
      transparent: true,
      opacity: 0.65,
    });
    const centralMesh = new THREE.Mesh(icosaGeometry, icosaMaterial);
    mainGroup.add(centralMesh);

    // 2. Inner Golden Wireframe Core
    const innerGeometry = new THREE.OctahedronGeometry(4.2, 0);
    const innerMaterial = new THREE.MeshBasicMaterial({
      color: 0xf3d685,
      wireframe: true,
      transparent: true,
      opacity: 0.8,
    });
    const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
    mainGroup.add(innerMesh);

    // 3. Orbital Holographic Rings (Gotham Signal Rings)
    const ringGroup = new THREE.Group();
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xd4a843,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(9.5, 0.08, 16, 100), ringMaterial);
    ring1.rotation.x = Math.PI / 3;
    ringGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(12, 0.06, 16, 100), ringMaterial);
    ring2.rotation.y = Math.PI / 4;
    ringGroup.add(ring2);

    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(14.5, 0.05, 16, 100), ringMaterial);
    ring3.rotation.x = -Math.PI / 5;
    ringGroup.add(ring3);

    mainGroup.add(ringGroup);

    // 4. Golden Ember Dust / Constellation Particles
    const particlesCount = 380;
    const positions = new Float32Array(particlesCount * 3);
    const scales = new Float32Array(particlesCount);

    for (let i = 0; i < particlesCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 55;
      positions[i + 1] = (Math.random() - 0.5) * 55;
      positions[i + 2] = (Math.random() - 0.5) * 35;
      scales[i / 3] = Math.random() * 2 + 0.5;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xe8c56d,
      size: 0.28,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });

    const particlesMesh = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particlesMesh);

    // 5. Lighting: Gotham Warm Gold + Cyan Accent Lights
    const ambientLight = new THREE.AmbientLight(0x1a1a24, 2.5);
    scene.add(ambientLight);

    const goldPointLight = new THREE.PointLight(0xd4a843, 4, 60);
    goldPointLight.position.set(12, 12, 15);
    scene.add(goldPointLight);

    const rimPointLight = new THREE.PointLight(0x38bdf8, 2.5, 50);
    rimPointLight.position.set(-15, -10, -10);
    scene.add(rimPointLight);

    // Mouse Tracking with Inertia
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      mouseX = (e.clientX / innerWidth) * 2 - 1;
      mouseY = -(e.clientY / innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Handle Window Resize
    const handleResize = () => {
      if (!mountRef.current) return;
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth camera interpolation towards mouse
      targetX += (mouseX * 4 - targetX) * 0.05;
      targetY += (mouseY * 3 - targetY) * 0.05;
      camera.position.x = targetX;
      camera.position.y = targetY;
      camera.lookAt(scene.position);

      // Rotations
      centralMesh.rotation.x = elapsedTime * 0.25;
      centralMesh.rotation.y = elapsedTime * 0.35;

      innerMesh.rotation.x = -elapsedTime * 0.4;
      innerMesh.rotation.z = elapsedTime * 0.3;

      ring1.rotation.z = elapsedTime * 0.2;
      ring2.rotation.x = elapsedTime * 0.15;
      ring3.rotation.y = -elapsedTime * 0.25;

      // Pulse breathing scale
      const pulse = 1 + Math.sin(elapsedTime * 1.5) * 0.05;
      centralMesh.scale.set(pulse, pulse, pulse);

      // Particle floating drift
      particlesMesh.rotation.y = elapsedTime * 0.04;
      particlesMesh.rotation.x = Math.sin(elapsedTime * 0.05) * 0.1;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      icosaGeometry.dispose();
      icosaMaterial.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      ringMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
    };
  }, [isVisible, wireframeMode]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      <div
        ref={mountRef}
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      />

      {/* 3D Visualizer Interactive Badge & Controls */}
      <div
        style={{
          position: 'absolute',
          bottom: '24px',
          right: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(17, 17, 21, 0.85)',
          backdropFilter: 'blur(10px)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '999px',
          padding: '6px 14px',
          pointerEvents: 'auto',
          zIndex: 10,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
        }}
      >
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.75rem',
            color: 'var(--gold)',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          <Sparkles size={13} /> Three.js 3D Engine
        </span>

        <span style={{ color: 'var(--border-light)' }}>|</span>

        <button
          type="button"
          onClick={() => setWireframeMode(!wireframeMode)}
          style={{
            background: 'none',
            border: 'none',
            color: wireframeMode ? 'var(--gold-light)' : 'var(--text-secondary)',
            cursor: 'pointer',
            fontSize: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '2px 6px',
            borderRadius: '4px',
            transition: 'all 0.2s ease',
          }}
          title="Toggle 3D Wireframe mode"
        >
          <RefreshCw size={12} />
          {wireframeMode ? 'Solid' : 'Wireframe'}
        </button>

        <button
          type="button"
          onClick={() => setIsVisible(!isVisible)}
          style={{
            background: 'none',
            border: 'none',
            color: isVisible ? 'var(--gold-light)' : 'var(--text-muted)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            padding: '2px',
          }}
          title={isVisible ? 'Hide 3D visualizer' : 'Show 3D visualizer'}
        >
          {isVisible ? <Eye size={14} /> : <EyeOff size={14} />}
        </button>
      </div>
    </div>
  );
}
