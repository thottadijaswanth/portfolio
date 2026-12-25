import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ChapterId } from '../../types/portfolio';

interface ArchiveSpatialCanvasProps {
  activeChapter: ChapterId;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  public state = { hasError: false };
  public static getDerivedStateFromError() {
    return { hasError: true };
  }
  public render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const CHAPTER_TINTS: Record<
  ChapterId,
  { color: string; emberColor: string; speed: number; opacity: number }
> = {
  author: { color: '#e6bd6c', emberColor: '#ffcf7d', speed: 0.22, opacity: 0.54 },
  spellbook: { color: '#d7c37c', emberColor: '#98c79d', speed: 0.28, opacity: 0.58 },
  worlds: { color: '#f0c66b', emberColor: '#ffb85c', speed: 0.34, opacity: 0.65 },
  milestones: { color: '#df9d5c', emberColor: '#f28c68', speed: 0.24, opacity: 0.54 },
  unwritten: { color: '#c8ab7c', emberColor: '#e6ca96', speed: 0.14, opacity: 0.38 },
};

const GoldenSpatialDust: React.FC<{ activeChapter: ChapterId }> = ({ activeChapter }) => {
  const dustRef = useRef<THREE.Points>(null);
  const embersRef = useRef<THREE.Points>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 1.2;
      pointerRef.current.y = (0.5 - e.clientY / window.innerHeight) * 0.8;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const dustGeometry = useMemo(() => {
    const count = 110;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1.5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return geo;
  }, []);

  const emberGeometry = useMemo(() => {
    const count = 36;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 11;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 4 - 0.8;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return geo;
  }, []);

  // Explicitly dispose GPU geometry buffers on unmount
  useEffect(() => {
    return () => {
      dustGeometry.dispose();
      emberGeometry.dispose();
    };
  }, [dustGeometry, emberGeometry]);

  const tint = CHAPTER_TINTS[activeChapter] || CHAPTER_TINTS.author;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.08);
    const t = state.clock.elapsedTime;

    if (dustRef.current) {
      dustRef.current.rotation.y += dt * 0.025 * tint.speed * 3;
      dustRef.current.position.y = Math.sin(t * 0.25) * 0.14;
    }

    if (embersRef.current) {
      embersRef.current.rotation.y -= dt * 0.018 * tint.speed * 2;
      embersRef.current.position.y = Math.cos(t * 0.32) * 0.18;
    }

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      pointerRef.current.x * 0.45,
      0.04,
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      pointerRef.current.y * 0.35,
      0.04,
    );
    state.camera.lookAt(0, 0, -1.5);
  });

  return (
    <>
      <points ref={dustRef} geometry={dustGeometry}>
        <pointsMaterial
          size={0.052}
          color={tint.color}
          transparent
          opacity={tint.opacity}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <points ref={embersRef} geometry={emberGeometry}>
        <pointsMaterial
          size={0.075}
          color={tint.emberColor}
          transparent
          opacity={tint.opacity * 0.72}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
};

const ArchiveSpatialCanvas: React.FC<ArchiveSpatialCanvasProps> = ({ activeChapter }) => {
  const [supported, setSupported] = useState(false);
  const [tabPaused, setTabPaused] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }

    const onVisibility = () => setTabPaused(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  if (!supported) return null;

  return (
    <WebGLErrorBoundary>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0.8,
        }}
      >
        <Canvas
          dpr={[1, 1.5]}
          frameloop={tabPaused ? 'never' : 'always'}
          camera={{ position: [0, 0, 5], fov: 46 }}
          gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
        >
          <GoldenSpatialDust activeChapter={activeChapter} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};

export default ArchiveSpatialCanvas;
