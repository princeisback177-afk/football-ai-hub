"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Wireframe, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

export function FootballOrb() {
  const meshRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.2;
      meshRef.current.rotation.z = time * 0.1;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = -time * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <group>
        {/* Inner Glowing Core */}
        <mesh ref={coreRef} scale={1.8}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color="#2563EB"
            emissive="#06B6D4"
            emissiveIntensity={2}
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
            wireframe={false}
          />
        </mesh>

        {/* Outer Tech Wireframe */}
        <mesh ref={meshRef} scale={2}>
          <icosahedronGeometry args={[1, 2]} />
          <meshPhysicalMaterial
            color="#0F172A"
            emissive="#F59E0B"
            emissiveIntensity={0.5}
            roughness={0.1}
            metalness={1}
            wireframe={true}
            transparent={true}
            opacity={0.8}
          />
        </mesh>

        {/* Halo Glow */}
        <mesh scale={2.5}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial
            color="#2563EB"
            transparent
            opacity={0.1}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
          />
        </mesh>
      </group>
    </Float>
  );
}
