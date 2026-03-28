import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SparkCloudProps {
  count?: number;
}

const SparkCloud: React.FC<SparkCloudProps> = ({ count = 2200 }) => {
  const meshRef = useRef<THREE.Points>(null);

  // Use a stable random seed state to satisfy pure render rules
  const [particleData] = useState(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const siz = new Float32Array(count);

    // Aesthetic colors: Neon Cyan (#00FFFF) and Cyber Green (#3CF91A)
    const colorChoices = [
      new THREE.Color("#00ffff"), // Cyan
      new THREE.Color("#3cf91a"), // Green
      new THREE.Color("#00ffd5"), // Cyan-Green
    ];

    for (let i = 0; i < count; i++) {
      // Sphere/Cylinder hybrid distribution behind the can
      const r = 2.5 + Math.random() * 5; // Distance from center
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.random() * Math.PI;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta); // X
      pos[i * 3 + 1] = r * Math.cos(phi); // Y
      pos[i * 3 + 2] = -4 + (Math.random() - 0.5) * 8; // Z (Deeply behind can)

      const selectedColor =
        colorChoices[Math.floor(Math.random() * colorChoices.length)];
      col[i * 3] = selectedColor.r;
      col[i * 3 + 1] = selectedColor.g;
      col[i * 3 + 2] = selectedColor.b;

      siz[i] = 1 + Math.random() * 3;
    }
    return { pos, col, siz };
  });

  // Slow orbital rotation
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.0015;
      meshRef.current.rotation.z += 0.0005;

      // Subtle flickering using time
      const time = state.clock.getElapsedTime();
      const material = meshRef.current.material;
      if (!Array.isArray(material)) {
        material.opacity = 0.4 + Math.sin(time * 2) * 0.15;
      }
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particleData.pos}
          itemSize={3}
          args={[particleData.pos, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particleData.col}
          itemSize={3}
          args={[particleData.col, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={particleData.siz}
          itemSize={1}
          args={[particleData.siz, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.5}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

export default SparkCloud;
