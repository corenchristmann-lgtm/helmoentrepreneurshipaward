"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Environment,
  PresentationControls,
} from "@react-three/drei";
import * as THREE from "three";

// Trophy Mesh Component
function TrophyMesh() {
  const meshRef = React.useRef<THREE.Mesh>(null);

  // Subtle rotation animation
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={0.5}
      floatingRange={[-0.1, 0.1]}
    >
      <group ref={meshRef}>
        {/* Base */}
        <mesh position={[0, -1.2, 0]}>
          <cylinderGeometry args={[0.8, 1, 0.3, 32]} />
          <meshStandardMaterial
            color="#1a1a2e"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Stem */}
        <mesh position={[0, -0.6, 0]}>
          <cylinderGeometry args={[0.15, 0.3, 0.8, 32]} />
          <meshStandardMaterial
            color="#d4af37"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Cup Base */}
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.5, 0.2, 0.4, 32]} />
          <MeshDistortMaterial
            color="#f47d20"
            metalness={0.7}
            roughness={0.2}
            distort={0.1}
            speed={2}
          />
        </mesh>

        {/* Main Cup */}
        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.7, 0.5, 1, 32]} />
          <MeshDistortMaterial
            color="#f47d20"
            metalness={0.8}
            roughness={0.15}
            distort={0.05}
            speed={2}
          />
        </mesh>

        {/* Cup Rim */}
        <mesh position={[0, 1.25, 0]}>
          <torusGeometry args={[0.7, 0.08, 16, 32]} />
          <meshStandardMaterial
            color="#d4af37"
            metalness={0.95}
            roughness={0.05}
          />
        </mesh>

        {/* Left Handle */}
        <mesh position={[-0.9, 0.5, 0]} rotation={[0, 0, Math.PI / 6]}>
          <torusGeometry args={[0.25, 0.05, 16, 32, Math.PI]} />
          <meshStandardMaterial
            color="#d4af37"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Right Handle */}
        <mesh position={[0.9, 0.5, 0]} rotation={[0, 0, -Math.PI / 6]}>
          <torusGeometry args={[0.25, 0.05, 16, 32, Math.PI]} />
          <meshStandardMaterial
            color="#d4af37"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Star on top */}
        <mesh position={[0, 1.6, 0]}>
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial
            color="#ffd700"
            metalness={1}
            roughness={0}
            emissive="#ffd700"
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>
    </Float>
  );
}

// Particles Component
function Particles({ count = 100 }: { count?: number }) {
  const points = React.useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, [count]);

  const pointsRef = React.useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  const geometry = React.useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(points, 3));
    return geo;
  }, [points]);

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.02}
        color="#d4af37"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// Main Trophy3D Component
interface Trophy3DProps {
  className?: string;
}

export function Trophy3D({ className }: Trophy3DProps) {
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // SSR fallback
    return (
      <div
        className={className}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, rgba(244, 125, 32, 0.1), rgba(212, 175, 55, 0.1))",
          borderRadius: "50%",
        }}
        aria-label="Trophée HELMo Entrepreneurship Award"
      >
        <svg
          viewBox="0 0 100 100"
          className="h-32 w-32 text-primary"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M50 10 L60 40 L90 40 L65 60 L75 90 L50 70 L25 90 L35 60 L10 40 L40 40 Z"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={className}
      role="img"
      aria-label="Trophée 3D interactif du HELMo Entrepreneurship Award"
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.3}
          penumbra={1}
          intensity={1}
          castShadow
        />
        <spotLight
          position={[-10, -10, -10]}
          angle={0.3}
          penumbra={1}
          intensity={0.5}
        />

        <PresentationControls
          global
          rotation={[0.1, 0.2, 0]}
          polar={[-0.4, 0.4]}
          azimuth={[-0.4, 0.4]}
        >
          <TrophyMesh />
        </PresentationControls>

        <Particles count={50} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
