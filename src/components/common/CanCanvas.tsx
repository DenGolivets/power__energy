import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei';
import CanModel from './CanModel';
import SparkCloud from './SparkCloud';

const CanCanvas: React.FC = () => {
  return (
    <div className="w-full h-full min-h-125 lg:min-h-187.5 relative cursor-grab active:cursor-grabbing overflow-visible">
      {/* 
         R3F Canvas Iteration 18: Position adjustment.
      */}
      <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />

        {/* 
           Camera distance 11.0, FOV 30.
        */}
        <PerspectiveCamera makeDefault position={[0, 0, 11.0]} fov={30} />
        
        {/* Soft, Diffuse Studio Lighting */}
        <ambientLight intensity={0.7} />
        
        <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={1.2} castShadow />
        
        <pointLight position={[-5, 2, 5]} intensity={0.6} color="#ffffff" />
        <pointLight position={[5, -2, 5]} intensity={0.4} color="#ffffff" />

        <Suspense fallback={null}>
          {/* 
             ITERATION 18:
             Lowering the entire ensemble slightly to follow user request.
          */}
          <group position={[0, -0.5, 0]}>
             <SparkCloud />
             <CanModel />
          </group>
          
          {/* 
             Syncing shadow position:
             Original was -1.65. New is -1.65 - 0.5 = -2.15.
          */}
          <ContactShadows 
            position={[0, -2.15, 0]} 
            opacity={0.3} 
            scale={12} 
            blur={2.5} 
            far={4} 
          />
          
          <Environment preset="studio" />
        </Suspense>

        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          minPolarAngle={Math.PI / 2.5}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
};

export default CanCanvas;
