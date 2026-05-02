import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, OrbitControls, Sparkles } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import Robot from './Robot';

export default function Scene({ emotion = 'neutral', interactive = true, robotPosition = [0, 0, 0] }) {
  return (
    <div className="w-full h-full absolute inset-0 -z-10">
      <Canvas shadows camera={{ position: [0, 0, 8], fov: 45 }}>
        <color attach="background" args={['#050505']} />
        
        <ambientLight intensity={0.02} />
        {/* Strong rim lights from behind/sides */}
        <spotLight position={[-8, 10, -8]} angle={0.5} penumbra={1} intensity={200} color="#ffffff" castShadow />
        <spotLight position={[8, 10, -8]} angle={0.5} penumbra={1} intensity={200} color="#ffffff" castShadow />
        {/* Subtle front fill light */}
        <pointLight position={[0, -2, 5]} intensity={10} color="#333333" />

        <Suspense fallback={null}>
          <Robot emotion={emotion} position={robotPosition} />
          <Environment preset="city" />
          
          {/* Subtle particles in the background */}
          <Sparkles 
            count={100} 
            scale={12} 
            size={2} 
            speed={emotion === 'angry' ? 2 : 0.2} 
            opacity={0.2} 
            color={
              emotion === 'happy' ? '#00f3ff' : 
              emotion === 'angry' ? '#ff003c' : 
              emotion === 'sad' ? '#4444aa' : '#ffffff'
            }
          />

          <ContactShadows 
            position={[0, -2.5, 0]} 
            opacity={0.4} 
            scale={10} 
            blur={2} 
            far={4} 
            color="#000000" 
          />

          {/* Post-processing effects for cinematic look */}
          <EffectComposer disableNormalPass>
            <Bloom 
              luminanceThreshold={1} 
              mipmapBlur 
              intensity={1.5} 
            />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>
        </Suspense>

        {interactive && (
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            minPolarAngle={Math.PI / 3} 
            maxPolarAngle={Math.PI / 2 + 0.2} 
            minAzimuthAngle={-Math.PI / 4}
            maxAzimuthAngle={Math.PI / 4}
          />
        )}
      </Canvas>
    </div>
  );
}
