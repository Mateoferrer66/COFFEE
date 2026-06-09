import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Environment } from '@react-three/drei';
import * as THREE from 'three';

// Coffee bean abstraction using simple geometries or customized spheres
const CoffeeBean = ({ position, rotation, scale, color }) => {
  const mesh = useRef();
  
  useFrame((state) => {
    mesh.current.rotation.x += 0.005;
    mesh.current.rotation.y += 0.01;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={mesh} position={position} rotation={rotation} scale={scale}>
        {/* We use a squashed sphere to abstract a coffee bean */}
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial 
          color={color} 
          roughness={0.2}
          metalness={0.8}
          envMapIntensity={1}
        />
      </mesh>
    </Float>
  );
};

const ParticleSystem = () => {
  const count = 50;
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 20;
      const scale = Math.random() * 0.3 + 0.1;
      
      // Mix of dark brown and gold abstract beans
      const color = Math.random() > 0.8 ? '#d4af37' : '#3a2618';
      
      temp.push({ position: [x, y, z], scale: [scale, scale * 1.5, scale], color });
    }
    return temp;
  }, []);

  return (
    <>
      {particles.map((props, i) => (
        <CoffeeBean key={i} {...props} />
      ))}
    </>
  );
};

const CameraRig = ({ children }) => {
  const group = useRef();
  useFrame((state) => {
    // Parallax effect based on mouse pointer
    const t = state.clock.elapsedTime;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, (state.pointer.x * Math.PI) / 10, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, (state.pointer.y * Math.PI) / 10, 0.05);
  });
  return <group ref={group}>{children}</group>;
};

const Background3D = () => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <color attach="background" args={['#0a0807']} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#d4af37" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#5c3a21" />
        
        <CameraRig>
          <ParticleSystem />
          <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
        </CameraRig>
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

export default Background3D;
