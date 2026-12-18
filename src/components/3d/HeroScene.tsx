"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function AbstractComposition() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Subtle mouse-based parallax
      const targetX = state.pointer.x * 0.25;
      const targetY = state.pointer.y * 0.2;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -targetY,
        0.05
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.22;
      coreRef.current.rotation.x += delta * 0.12;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.28;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.12;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.2;
      ring2Ref.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.35) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Sculpted Metallic Core */}
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={coreRef} castShadow>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.92}
            roughness={0.14}
            emissive="#0f292e"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Inner Glowing Wireframe Shell */}
        <mesh scale={1.18}>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshBasicMaterial
            color="#14b8a6"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>
      </Float>

      {/* Primary Orbiting Ring */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[1.95, 0.032, 24, 96]} />
        <meshStandardMaterial
          color="#14b8a6"
          metalness={0.85}
          roughness={0.15}
          emissive="#14b8a6"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Secondary Orbiting Ring */}
      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[2.35, 0.022, 20, 96]} />
        <meshStandardMaterial
          color="#0d9488"
          metalness={0.85}
          roughness={0.2}
          emissive="#0d9488"
          emissiveIntensity={0.35}
        />
      </mesh>

      {/* Floating Chrome Sphere */}
      <Float speed={2.4} rotationIntensity={0.2} floatIntensity={0.9}>
        <mesh position={[-1.85, 1.05, 0.55]}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial
            color="#e2e8f0"
            metalness={0.98}
            roughness={0.08}
          />
        </mesh>
      </Float>

      {/* Floating Glass-like Sphere */}
      <Float speed={2.0} rotationIntensity={0.3} floatIntensity={0.8}>
        <mesh position={[1.95, -0.85, 0.45]}>
          <sphereGeometry args={[0.36, 32, 32]} />
          <meshPhysicalMaterial
            color="#14b8a6"
            metalness={0.1}
            roughness={0.05}
            transmission={0.75}
            thickness={0.8}
            transparent
            opacity={0.85}
          />
        </mesh>
      </Float>

      {/* Floating Geometric Octahedron */}
      <Float speed={2.2} rotationIntensity={0.6} floatIntensity={0.7}>
        <mesh position={[1.45, 1.35, -0.45]}>
          <octahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial
            color="#0d9488"
            metalness={0.88}
            roughness={0.18}
            emissive="#14b8a6"
            emissiveIntensity={0.3}
          />
        </mesh>
      </Float>

      {/* Subtle Particle Field */}
      <Sparkles
        count={42}
        scale={6}
        size={2.2}
        speed={0.35}
        opacity={0.5}
        color="#14b8a6"
      />
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.45} />
      <hemisphereLight args={["#14b8a6", "#101827", 0.6]} />
      <directionalLight position={[5, 5, 5]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={3.5} color="#14b8a6" />
      <pointLight position={[4, 3, -2]} intensity={3.0} color="#0d9488" />
      <AbstractComposition />
    </Canvas>
  );
}
