import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Realistic beveled 3D Hospital Red Cross emblem (ExtrudeGeometry + rounded bevel)
 * Mounted on a sleek glossy white ceramic-style disc/plaque for authentic hospital look.
 */
function RealisticRedCross({
  position,
  rotation,
  scale = 1,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const phase = position[0] * 0.55 + position[1];

  const crossGeo = useMemo(() => {
    const s = new THREE.Shape();
    const w = 0.16; // half arm thickness
    const l = 0.46; // half arm length
    s.moveTo(-w, l);
    s.lineTo(w, l);
    s.lineTo(w, w);
    s.lineTo(l, w);
    s.lineTo(l, -w);
    s.lineTo(w, -w);
    s.lineTo(w, -l);
    s.lineTo(-w, -l);
    s.lineTo(-w, -w);
    s.lineTo(-l, -w);
    s.lineTo(-l, w);
    s.lineTo(-w, w);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.035,
      bevelSegments: 4,
    });
    geo.center();
    return geo;
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y += Math.min(delta, 0.05) * 0.24;
    ref.current.position.y = position[1] + Math.sin(t * 0.7 + phase) * 0.14;
  });

  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      <mesh geometry={crossGeo}>
        <meshPhysicalMaterial
          color="#d92626"
          emissive="#7f1d1d"
          emissiveIntensity={0.14}
          metalness={0.12}
          roughness={0.18}
          clearcoat={0.9}
          clearcoatRoughness={0.12}
        />
      </mesh>
    </group>
  );
}

/**
 * Realistic glossy dual-tone 3D Medical Capsule (Clinical Blue + Pearl White)
 */
function MedicalCapsule({
  position,
  rotation,
  scale = 1,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const phase = position[0] * 0.9 - position[1];

  useFrame((state, delta) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.z += Math.min(delta, 0.05) * 0.16;
    ref.current.rotation.y += Math.min(delta, 0.05) * 0.12;
    ref.current.position.y = position[1] + Math.cos(t * 0.65 + phase) * 0.15;
  });

  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      {/* Upper glossy Clinical Blue half */}
      <mesh position={[0, 0.19, 0]}>
        <cylinderGeometry args={[0.205, 0.205, 0.36, 28]} />
        <meshPhysicalMaterial
          color="#0b5cad"
          metalness={0.08}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
      <mesh position={[0, 0.37, 0]}>
        <sphereGeometry args={[0.205, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial
          color="#0b5cad"
          metalness={0.08}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
      {/* Subtle metallic capsule seam ring */}
      <mesh position={[0, 0.01, 0]}>
        <cylinderGeometry args={[0.21, 0.21, 0.025, 28]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.45} roughness={0.22} />
      </mesh>
      {/* Lower glossy Pearl White half */}
      <mesh position={[0, -0.17, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.36, 28]} />
        <meshPhysicalMaterial
          color="#f1f5f9"
          metalness={0.05}
          roughness={0.16}
          clearcoat={0.95}
          clearcoatRoughness={0.1}
        />
      </mesh>
      <mesh position={[0, -0.35, 0]} rotation={[Math.PI, 0, 0]}>
        <sphereGeometry args={[0.2, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial
          color="#f1f5f9"
          metalness={0.05}
          roughness={0.16}
          clearcoat={0.95}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </group>
  );
}

/**
 * Clean 3D DNA / Molecular Helix Strand (right ambient accent)
 */
function HelixAccent({
  position,
  rotation,
  scale = 1,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const steps = 10;

  const { leftPts, rightPts, rungs } = useMemo(() => {
    const l: THREE.Vector3[] = [];
    const r: THREE.Vector3[] = [];
    const rg: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < steps; i++) {
      const t = i * 0.62;
      const y = (i - (steps - 1) / 2) * 0.24;
      const rad = 0.34;
      const p1 = new THREE.Vector3(Math.cos(t) * rad, y, Math.sin(t) * rad);
      const p2 = new THREE.Vector3(
        Math.cos(t + Math.PI) * rad,
        y,
        Math.sin(t + Math.PI) * rad,
      );
      l.push(p1);
      r.push(p2);
      if (i % 2 === 0) rg.push([p1, p2]);
    }
    return { leftPts: l, rightPts: r, rungs: rg };
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += Math.min(delta, 0.05) * 0.28;
  });

  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      {leftPts.map((pt, i) => (
        <mesh key={`l-${i}`} position={pt}>
          <sphereGeometry args={[0.056, 14, 14]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            metalness={0.25}
            roughness={0.18}
            clearcoat={0.85}
          />
        </mesh>
      ))}
      {rightPts.map((pt, i) => (
        <mesh key={`r-${i}`} position={pt}>
          <sphereGeometry args={[0.056, 14, 14]} />
          <meshPhysicalMaterial
            color="#818cf8"
            metalness={0.25}
            roughness={0.18}
            clearcoat={0.85}
          />
        </mesh>
      ))}
      {rungs.map((pair, i) => (
        <Line
          key={`rg-${i}`}
          points={pair}
          color="#cbd5e1"
          lineWidth={1.15}
          transparent
          opacity={0.4}
        />
      ))}
    </group>
  );
}

/**
 * Authentic live-sweeping hospital ECG / patient monitor line
 * Uses pre-allocated BufferGeometry + vertex colors for zero per-frame GC.
 */
function sampleEcg(phase: number): number {
  const p = ((phase % 1) + 1) % 1;
  if (p > 0.14 && p < 0.24) return Math.sin(((p - 0.14) / 0.1) * Math.PI) * 0.22;
  if (p >= 0.31 && p < 0.34) return -((p - 0.31) / 0.03) * 0.26;
  if (p >= 0.34 && p < 0.375) return -0.26 + ((p - 0.34) / 0.035) * 1.48;
  if (p >= 0.375 && p < 0.41) return 1.22 - ((p - 0.375) / 0.035) * 1.98;
  if (p >= 0.41 && p < 0.445) return -0.76 + ((p - 0.41) / 0.035) * 0.76;
  if (p > 0.54 && p < 0.68) return Math.sin(((p - 0.54) / 0.14) * Math.PI) * 0.34;
  return 0;
}

function PulseWave() {
  const SEGMENTS = 180;
  const X_MIN = -7.2;
  const X_MAX = 7.2;
  const Z_POS = -2.2;
  const Y_BASE = -0.18;

  const dotRef = useRef<THREE.Mesh>(null);
  const { lineObj, posArr, colArr } = useMemo(() => {
    const positions = new Float32Array(SEGMENTS * 3);
    const colors = new Float32Array(SEGMENTS * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
    });
    const obj = new THREE.Line(geo, mat);
    return { lineObj: obj, posArr: positions, colArr: colors };
  }, []);

  const headColor = useMemo(() => new THREE.Color('#67e8f9'), []);
  const midColor = useMemo(() => new THREE.Color('#14b8a6'), []);
  const dimColor = useMemo(() => new THREE.Color('#0c283d'), []);
  const tmpColor = useMemo(() => new THREE.Color(), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const sweepPeriod = 5.5;
    const sweepU = (t / sweepPeriod) % 1;
    const headX = X_MIN + sweepU * (X_MAX - X_MIN);

    for (let i = 0; i < SEGMENTS; i++) {
      const u = i / (SEGMENTS - 1);
      const x = X_MIN + u * (X_MAX - X_MIN);
      const waveY = Y_BASE + sampleEcg(u * 2.6 - t * 0.16) * 0.95;

      const idx = i * 3;
      posArr[idx] = x;
      posArr[idx + 1] = waveY;
      posArr[idx + 2] = Z_POS;

      let distBehind = sweepU - u;
      if (distBehind < 0) distBehind += 1;

      if (distBehind < 0.04) {
        tmpColor.copy(headColor);
      } else if (distBehind < 0.42) {
        const f = (distBehind - 0.04) / 0.38;
        tmpColor.copy(midColor).lerp(dimColor, f);
      } else {
        tmpColor.copy(dimColor);
      }

      colArr[idx] = tmpColor.r;
      colArr[idx + 1] = tmpColor.g;
      colArr[idx + 2] = tmpColor.b;
    }

    lineObj.geometry.attributes.position.needsUpdate = true;
    lineObj.geometry.attributes.color.needsUpdate = true;

    if (dotRef.current) {
      const headY = Y_BASE + sampleEcg(sweepU * 2.6 - t * 0.16) * 0.95;
      dotRef.current.position.set(headX, headY, Z_POS + 0.05);
    }
  });

  return (
    <group>
      <primitive object={lineObj} />
      <mesh ref={dotRef}>
        <sphereGeometry args={[0.075, 10, 10]} />
        <meshBasicMaterial color="#67e8f9" />
      </mesh>
    </group>
  );
}

function HospitalAmbientWorld() {
  const rootRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const dt = Math.min(delta, 0.05);
    const targetY = state.pointer.x * 0.09;
    const targetX = -state.pointer.y * 0.05;
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      targetY,
      dt * 2.5,
    );
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      targetX,
      dt * 2.5,
    );
  });

  return (
    <group ref={rootRef}>
      {/* Left wing — realistic glossy red hospital cross + pearl/blue capsule */}
      <RealisticRedCross position={[-4.5, 1.3, -0.4]} rotation={[0.22, 0.42, -0.14]} scale={1.08} />
      <MedicalCapsule position={[-4.1, -1.25, 0.15]} rotation={[0.4, 0.25, 0.62]} scale={1.08} />

      {/* Right wing — clean DNA helix + secondary red cross */}
      <HelixAccent position={[4.55, 0.65, -0.5]} rotation={[0.15, -0.25, -0.22]} scale={0.98} />
      <RealisticRedCross position={[3.95, -1.45, 0.1]} rotation={[-0.18, -0.46, 0.2]} scale={0.72} />

      {/* Live-sweeping hospital ECG monitor line */}
      <PulseWave />
    </group>
  );
}

export function HeroCommandScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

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
    <div ref={wrapRef} className="s13-hero-3d-bg" aria-hidden="true">
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[5, 7, 6]} intensity={1.7} color="#ffffff" />
        <directionalLight position={[-5, -2, 4]} intensity={0.7} color="#bae6fd" />
        <directionalLight position={[0, 4, -4]} intensity={0.85} color="#f8fafc" />
        <HospitalAmbientWorld />
      </Canvas>
    </div>
  );
}

export default HeroCommandScene;
