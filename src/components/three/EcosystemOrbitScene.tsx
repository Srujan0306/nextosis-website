import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

export interface EcosystemNodeSpec {
  id: string;
  label: string;
  color: string;
}

interface OrbitClusterProps {
  nodes: EcosystemNodeSpec[];
  activeId: string;
  onSelect: (id: string) => void;
}

function OrbitCluster({ nodes, activeId, onSelect }: OrbitClusterProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);

  const positions = useMemo(() => {
    const r = 2.08;
    return nodes.map((_, i) => {
      const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
      return new THREE.Vector3(
        Math.cos(angle) * r,
        Math.sin(angle) * r * 0.72,
        Math.sin(angle * 2) * 0.24,
      );
    });
  }, [nodes]);

  const origin = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.14,
        dt * 3,
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.09 + Math.sin(t * 0.45) * 0.02,
        dt * 3,
      );
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.32;
      coreRef.current.rotation.x += dt * 0.16;
    }
    if (ringRef.current) ringRef.current.rotation.z = -t * 0.08;
    if (outerRingRef.current) outerRingRef.current.rotation.z = t * 0.04;
  });

  return (
    <group ref={groupRef}>
      {/* Dual architectural orbital rings (Palette 1: Teal + Clinical Blue) */}
      <mesh ref={ringRef} rotation={[0.16, 0, 0]}>
        <ringGeometry args={[1.98, 2.01, 56]} />
        <meshBasicMaterial color="#14b8a6" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={outerRingRef} rotation={[-0.14, 0, 0]} position={[0, 0, -0.32]}>
        <ringGeometry args={[2.32, 2.345, 56]} />
        <meshBasicMaterial color="#0b5cad" transparent opacity={0.26} side={THREE.DoubleSide} />
      </mesh>

      {/* Central Nextosis™ Platform Core */}
      <mesh ref={coreRef} onClick={() => onSelect(nodes[0]?.id ?? '')}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#0e7c74"
          emissive="#14b8a6"
          emissiveIntensity={0.38}
          metalness={0.32}
          roughness={0.3}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.56, 14, 14]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.12} wireframe />
      </mesh>

      {/* 9 Connected Product Module Nodes */}
      {nodes.map((node, i) => {
        const pos = positions[i];
        const isActive = node.id === activeId;
        return (
          <group key={node.id}>
            <Line
              points={[origin, pos]}
              color={isActive ? node.color : '#64748b'}
              lineWidth={isActive ? 2.4 : 1.0}
              transparent
              opacity={isActive ? 0.94 : 0.3}
            />
            <mesh
              position={pos}
              scale={isActive ? 1.46 : 1}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(node.id);
              }}
              onPointerOver={() => {
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
              }}
            >
              <octahedronGeometry args={[0.17, 0]} />
              <meshStandardMaterial
                color={isActive ? node.color : '#334155'}
                emissive={node.color}
                emissiveIntensity={isActive ? 0.8 : 0.2}
                metalness={0.28}
                roughness={0.38}
              />
            </mesh>
            {isActive && (
              <mesh position={pos}>
                <ringGeometry args={[0.29, 0.325, 28]} />
                <meshBasicMaterial
                  color={node.color}
                  transparent
                  opacity={0.78}
                  side={THREE.DoubleSide}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function EcosystemOrbitScene({
  nodes,
  activeId,
  onSelect,
}: OrbitClusterProps) {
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
    <div
      ref={wrapRef}
      className="pjf-eco-canvas-wrap"
      role="img"
      aria-label="Interactive 3D Nextosis connected module hub representing all nine products"
    >
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 5, 6]} intensity={1.05} color="#e0f2fe" />
        <directionalLight position={[-4, -3, 2]} intensity={0.45} color="#c7d2fe" />
        <OrbitCluster nodes={nodes} activeId={activeId} onSelect={onSelect} />
      </Canvas>
    </div>
  );
}

export default EcosystemOrbitScene;
