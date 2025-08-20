import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface ModelProps {
  url: string;
  mouse: {
    x: number;
    y: number;
    scroll: number;
  };
  animateRobot: boolean;
  showText?: boolean; // Добавляем флаг для отображения текста
}

const Model: React.FC<ModelProps> = ({ url, mouse, animateRobot, showText = false }) => {
  const group = useRef<THREE.Group>(null);
  const { scene } = useGLTF(url);

  const targetRotation = useRef({ x: 0, y: 0 });
  const targetPositionX = useRef(0);

  useEffect(() => {
    if (group.current) {
      group.current.rotation.set(0, 0, 0);
      group.current.position.set(0, 0, 0);
    }
  }, [url]);

  useFrame(() => {
    if (!group.current) return;

    targetRotation.current.y = mouse.x * 0.4;
    targetRotation.current.x = -mouse.y * 0.4;
    targetPositionX.current = -mouse.scroll * 2.5;

    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      targetRotation.current.y,
      0.08
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      targetRotation.current.x,
      0.08
    );
    group.current.position.x = THREE.MathUtils.lerp(
      group.current.position.x,
      targetPositionX.current,
      0.08
    );
  });

  return (
    <>
      <primitive ref={group} object={scene} scale={1.5} />
      {showText && (
        <Html position={[0, -2.5, 0]}>
          <div style={{ color: 'white', fontSize: '20px', textAlign: 'center' }}>
            Название колоды
          </div>
        </Html>
      )}
    </>
  );
};

export default Model;
