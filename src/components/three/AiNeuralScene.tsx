import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const NODE_COUNT = 26;

function LatticeCluster() {
  const groupRef = useRef<THREE.Group>(null);

  const { nodes, lineGeo } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    // Deterministic Fibonacci-sphere distribution (zero flicker)
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const r = 1.14 + (i % 3) * 0.13;
      pts.push(
        new THREE.Vector3(
          Math.cos(theta) * radiusAtY * r,
          y * r * 0.84,
          Math.sin(theta) * radiusAtY * r,
        ),
      );
    }

    const linePositions: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.16) {
          linePositions.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z,
          );
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    return { nodes: pts, lineGeo: geo };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.14;
    groupRef.current.rotation.x = Math.sin(t * 0.32) * 0.07;
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#5b52d1" transparent opacity={0.3} />
      </lineSegments>
      {nodes.map((pos, idx) => {
        const color =
          idx % 4 === 0 ? '#0b5cad' : idx % 3 === 0 ? '#14b8a6' : '#5b52d1';
        return (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[idx % 4 === 0 ? 0.066 : 0.044, 8, 8]} />
            <meshBasicMaterial color={color} />
          </mesh>
        );
      })}
    </group>
  );
}

export function AiNeuralScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  // Pause R3F rendering loop automatically when scrolled out of view
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="pj-ai-3d-wrap" aria-hidden="true">
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 3.8], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <LatticeCluster />
      </Canvas>
    </div>
  );
}

export default AiNeuralScene;
