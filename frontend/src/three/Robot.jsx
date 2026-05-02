import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useSpring, animated } from '@react-spring/three';
import * as THREE from 'three';
import { Float, RoundedBox } from '@react-three/drei';

export default function Robot({ emotion = 'neutral', position = [0, 0, 0] }) {
  const group = useRef();
  const headRef = useRef();
  const { mouse, viewport } = useThree();

  const emotionConfig = useMemo(() => {
    switch (emotion) {
      case 'happy': return { color: '#00f3ff', floatSpeed: 3, floatIntensity: 2.0 };
      case 'angry': return { color: '#ff003c', floatSpeed: 6, floatIntensity: 2.5 };
      case 'sad': return { color: '#4444aa', floatSpeed: 0.5, floatIntensity: 0.5 };
      case 'surprised': return { color: '#facc15', floatSpeed: 4, floatIntensity: 0.5 };
      case 'scared': return { color: '#4ade80', floatSpeed: 8, floatIntensity: 0.2 };
      case 'confused': return { color: '#f97316', floatSpeed: 1, floatIntensity: 1.5 };
      default: return { color: '#ffffff', floatSpeed: 2, floatIntensity: 1.2 };
    }
  }, [emotion]);

  const { color } = useSpring({
    color: emotionConfig.color,
    config: { mass: 1, tension: 170, friction: 26 }
  });

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (headRef.current) {
      // Head tracking - amplified slightly for cuteness (wobble)
      const targetX = (mouse.y * viewport.height) / 10;
      const targetY = (mouse.x * viewport.width) / 10;
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -targetX * 0.2, 0.1);
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetY * 0.3, 0.1);
      
      // Emotion specific head movements
      if (emotion === 'happy') {
        headRef.current.position.y = 0.9 + Math.sin(t * 10) * 0.05;
      } else if (emotion === 'angry') {
        headRef.current.position.x = Math.sin(t * 40) * 0.02;
        headRef.current.position.y = 0.9;
      } else if (emotion === 'sad') {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.5, 0.05);
        headRef.current.position.y = 0.85;
      } else if (emotion === 'surprised') {
        headRef.current.position.y = THREE.MathUtils.lerp(headRef.current.position.y, 1.05, 0.2); // Pops up
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -0.2, 0.1); // Looks up
      } else if (emotion === 'scared') {
        headRef.current.position.x = Math.sin(t * 60) * 0.015; // Shivering
        headRef.current.position.y = 0.85; // Cowering
      } else if (emotion === 'confused') {
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 2) * 0.3, 0.05); // Tilts head slowly
        headRef.current.position.y = 0.9;
      } else {
        headRef.current.position.x = 0;
        headRef.current.position.y = 0.9;
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0, 0.1);
      }
    }
  });

  // Create LED matrix for eyes - bigger dots, wider spacing for a cute look
  const createEyeGrid = (offsetX) => {
    const dots = [];
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4; col++) {
        dots.push(
          <animated.mesh key={`${row}-${col}`} position={[offsetX + col * 0.05 - 0.075, -row * 0.05 + 0.05, 0.41]}>
            <sphereGeometry args={[0.015, 8, 8]} />
            <animated.meshBasicMaterial color={color} />
          </animated.mesh>
        );
      }
    }
    return dots;
  };

  const bodyMaterial = <meshStandardMaterial color="#1a1a1a" roughness={0.7} metalness={0.1} />;
  const jointMaterial = <meshStandardMaterial color="#050505" roughness={0.3} metalness={0.8} />;

  return (
    <group position={position}>
      <Float speed={emotionConfig.floatSpeed} rotationIntensity={emotionConfig.floatIntensity * 0.15} floatIntensity={emotionConfig.floatIntensity} floatingRange={[-0.1, 0.1]}>
        <group ref={group} scale={[1.4, 1.4, 1.4]} position={[0, -0.2, 0]}>
          
          {/* Head (Oversized for cuteness) */}
          <group ref={headRef} position={[0, 0.9, 0]}>
            {/* Stubby Neck */}
            <mesh position={[0, -0.4, 0]} castShadow>
              <cylinderGeometry args={[0.1, 0.12, 0.15, 32]} />
              {jointMaterial}
            </mesh>

            {/* Inner Head / Face Plate */}
            <mesh position={[0, 0, 0]} castShadow>
              <capsuleGeometry args={[0.42, 0.38, 32, 32]} />
              <meshStandardMaterial color="#000" roughness={1} metalness={0} />
            </mesh>

            {/* Outer Helmet (Glossy Glass) */}
            <mesh position={[0, 0, 0]} receiveShadow>
              <capsuleGeometry args={[0.44, 0.40, 32, 32]} />
              <meshPhysicalMaterial 
                color="#000" 
                transmission={0.9} 
                opacity={1} 
                metalness={0.1} 
                roughness={0} 
                ior={1.5} 
                thickness={0.5} 
                transparent
              />
            </mesh>

            {/* LED Eyes (Positioned slightly lower on the face) */}
            <group position={[0, -0.05, 0.08]}>
              {createEyeGrid(-0.16)}
              {createEyeGrid(0.16)}
              <animated.pointLight color={color} intensity={4} distance={3} position={[0, 0, 0.5]} />
            </group>
          </group>

          {/* Torso (Chubby and rounded) */}
          <group position={[0, 0.1, 0]}>
            <RoundedBox args={[0.8, 0.7, 0.6]} radius={0.3} smoothness={4} position={[0, 0, 0]} castShadow receiveShadow>
              {bodyMaterial}
            </RoundedBox>
          </group>

          {/* Left Arm (Stubby) */}
          <group position={[-0.5, 0.2, 0]}>
            {/* Shoulder Joint */}
            <mesh castShadow receiveShadow>
              <sphereGeometry args={[0.15, 32, 32]} />
              {jointMaterial}
            </mesh>
            {/* Upper Arm */}
            <RoundedBox args={[0.2, 0.3, 0.2]} radius={0.08} smoothness={4} position={[-0.1, -0.2, 0]} rotation={[0, 0, -0.3]} castShadow receiveShadow>
              {bodyMaterial}
            </RoundedBox>
            {/* Hand / Paw (No elbow for cuter look, just a round mitt) */}
            <mesh position={[-0.2, -0.4, 0.05]} castShadow receiveShadow>
              <sphereGeometry args={[0.12, 32, 32]} />
              {jointMaterial}
            </mesh>
          </group>

          {/* Right Arm (Stubby) */}
          <group position={[0.5, 0.2, 0]}>
            {/* Shoulder Joint */}
            <mesh castShadow receiveShadow>
              <sphereGeometry args={[0.15, 32, 32]} />
              {jointMaterial}
            </mesh>
            {/* Upper Arm */}
            <RoundedBox args={[0.2, 0.3, 0.2]} radius={0.08} smoothness={4} position={[0.1, -0.2, 0]} rotation={[0, 0, 0.3]} castShadow receiveShadow>
              {bodyMaterial}
            </RoundedBox>
            {/* Hand / Paw */}
            <mesh position={[0.2, -0.4, 0.05]} castShadow receiveShadow>
              <sphereGeometry args={[0.12, 32, 32]} />
              {jointMaterial}
            </mesh>
          </group>

          {/* Left Leg (Stubby) */}
          <group position={[-0.2, -0.3, 0]}>
            {/* Hip Joint */}
            <mesh castShadow receiveShadow>
              <sphereGeometry args={[0.12, 32, 32]} />
              {jointMaterial}
            </mesh>
            {/* Leg */}
            <RoundedBox args={[0.2, 0.3, 0.2]} radius={0.08} smoothness={4} position={[0, -0.2, 0]} castShadow receiveShadow>
              {bodyMaterial}
            </RoundedBox>
            {/* Foot */}
            <RoundedBox args={[0.25, 0.15, 0.3]} radius={0.05} smoothness={4} position={[0, -0.4, 0.05]} castShadow receiveShadow>
              {jointMaterial}
            </RoundedBox>
          </group>

          {/* Right Leg (Stubby) */}
          <group position={[0.2, -0.3, 0]}>
            {/* Hip Joint */}
            <mesh castShadow receiveShadow>
              <sphereGeometry args={[0.12, 32, 32]} />
              {jointMaterial}
            </mesh>
            {/* Leg */}
            <RoundedBox args={[0.2, 0.3, 0.2]} radius={0.08} smoothness={4} position={[0, -0.2, 0]} castShadow receiveShadow>
              {bodyMaterial}
            </RoundedBox>
            {/* Foot */}
            <RoundedBox args={[0.25, 0.15, 0.3]} radius={0.05} smoothness={4} position={[0, -0.4, 0.05]} castShadow receiveShadow>
              {jointMaterial}
            </RoundedBox>
          </group>

        </group>
      </Float>
    </group>
  );
}
