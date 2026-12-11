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

const CHAPTER_TINTS: Record<ChapterId, { color: string; speed: number; opacity: number }> = {
  author: { color: '#e6bd6c', speed: 0.22, opacity: 0.55 },
  spellbook: { color: '#d7c37c', speed: 0.28, opacity: 0.6 },
  worlds: { color: '#f0c66b', speed: 0.34, opacity: 0.68 },
  milestones: { color: '#df9d5c', speed: 0.24, opacity: 0.54 },
  unwritten: { color: '#c8ab7c', speed: 0.12, opacity: 0.36 },
};

const GoldenSpatialDust: React.FC<{ activeChapter: ChapterId }> = ({ activeChapter }) => {
  const pointsRef = useRef<THREE.Points>(null);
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

  const count = 135;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1.5;
    }
    return arr;
  }, []);

  const tint = CHAPTER_TINTS[activeChapter] || CHAPTER_TINTS.author;

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y += delta * 0.025 * tint.speed * 3;
    pointsRef.current.position.y = Math.sin(t * 0.25) * 0.14;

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
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color={tint.color}
        transparent
        opacity={tint.opacity}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const ArchiveSpatialCanvas: React.FC<ArchiveSpatialCanvasProps> = ({ activeChapter }) => {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  if (!supported) return null;

  return (
    <WebGLErrorBoundary>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0.78,
        }}
      >
        <Canvas
          dpr={[1, 1.5]}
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
