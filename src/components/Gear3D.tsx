'use client';

import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

function GearModel() {
  const ref = useRef<THREE.Group>(null);
  const { scene } = useGLTF('models/gear2.glb');

  // Устанавливаем фиолетовый материал для всех мешей в сцене
  scene.traverse((child: any) => {
    if (child.isMesh) {
      child.material = new THREE.MeshStandardMaterial({ color: '#dad4fc' });
    }
  });

  useFrame(() => {
    if (ref.current) {
      ref.current.rotateZ(0.003);
    }
  });

  return (
    <primitive
      object={scene}
      ref={ref}
      scale={1.5}
      rotation={[Math.PI / 1.5, 0.5, Math.PI / 2]}
    />
  );
}


export default function Gear3D() {
  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} />
      <Suspense fallback={null}>
        <GearModel />
      </Suspense>
    </Canvas>
  );
}
