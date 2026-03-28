import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture, Environment } from '@react-three/drei';
import * as THREE from 'three';

const CanModel: React.FC = () => {
  const meshRef = useRef<THREE.Group>(null);
  
  const texture = useTexture('/textures/can_label.png', (t) => {
    t.anisotropy = 16;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
  });
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.04;
    }
  });

  // SATIN BRAND MATERIAL (Iteration 16 - No sharp rays)
  const labelMaterial = {
    roughness: 0.5, // Blurred reflections for a professional look
    metalness: 0.2
  };

  // ULTIMATE MATTE MATERIAL (Absolute Black)
  const hardwareMaterial = {
    color: "#000000",
    roughness: 1.0,
    metalness: 0.0
  };

  return (
    <group ref={meshRef} scale={1.0}>
      {/* 
         MAIN BODY: Satin Label
      */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1, 1, 3.2, 64]} />
        <meshStandardMaterial 
          map={texture} 
          {...labelMaterial}
        />
      </mesh>

      {/* 
         TOP ASSEMBLY: 100% Matte Black
      */}
      <group position={[0, 1.6, 0]}>
         <mesh position={[0, 0.04, 0]}>
            <cylinderGeometry args={[0.92, 0.92, 0.04, 64]} />
            <meshStandardMaterial {...hardwareMaterial} />
         </mesh>
         
         <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.99, 1.0, 0.1, 64]} />
            <meshStandardMaterial {...hardwareMaterial} />
         </mesh>

         <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.95, 0.03, 16, 64]} />
            <meshStandardMaterial {...hardwareMaterial} />
         </mesh>
         
         <mesh position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.95, 0.98, 0.05, 64]} />
            <meshStandardMaterial {...hardwareMaterial} />
         </mesh>
      </group>
      
      {/* 
         BOTTOM ASSEMBLY: 100% Matte Black
      */}
      <group position={[0, -1.6, 0]}>
        <mesh position={[0, -0.06, 0]}>
           <cylinderGeometry args={[0.85, 0.95, 0.1, 64]} />
           <meshStandardMaterial {...hardwareMaterial} />
        </mesh>
        
        <mesh position={[0, 0.02, 0]}>
           <cylinderGeometry args={[1.001, 1.0, 0.06, 64]} />
           <meshStandardMaterial {...hardwareMaterial} />
        </mesh>

        <mesh position={[0, -0.01, 0]}>
           <cylinderGeometry args={[0.95, 0.98, 0.05, 64]} />
           <meshStandardMaterial {...hardwareMaterial} />
        </mesh>
      </group>

      <Environment preset="studio" />
    </group>
  );
};

export default CanModel;
