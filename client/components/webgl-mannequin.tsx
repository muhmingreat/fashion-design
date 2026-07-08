'use client';

import { Canvas } from '@react-three/fiber';
import { GroupProps } from 'three';
import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';

type BodyType = 'Female' | 'Male' | 'Neutral';

type WebGLMannequinProps = {
  bodyType: BodyType;
  rotationY: number;
  scale: number;
  textureUrl?: string;
  bodyProfile?: {
    shoulder?: number;
    waist?: number;
    hip?: number;
    torsoHeight?: number;
  };
};

const bodyPresets: Record<BodyType, { shoulder: number; waist: number; hip: number; torsoHeight: number }> = {
  Female: { shoulder: 1.35, waist: 0.92, hip: 1.25, torsoHeight: 1.5 },
  Male: { shoulder: 1.5, waist: 1.08, hip: 1.08, torsoHeight: 1.58 },
  Neutral: { shoulder: 1.42, waist: 1.0, hip: 1.16, torsoHeight: 1.54 },
};

function MannequinMesh({ bodyType, rotationY, scale, textureUrl, bodyProfile }: WebGLMannequinProps & GroupProps) {
  const shape = useMemo(() => {
    const preset = bodyPresets[bodyType];
    return {
      shoulder: bodyProfile?.shoulder ?? preset.shoulder,
      waist: bodyProfile?.waist ?? preset.waist,
      hip: bodyProfile?.hip ?? preset.hip,
      torsoHeight: bodyProfile?.torsoHeight ?? preset.torsoHeight,
    };
  }, [bodyType, bodyProfile]);

  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let disposed = false;

    if (!textureUrl) {
      setTexture(null);
      return;
    }

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    loader.load(
      textureUrl,
      (loaded) => {
        if (disposed) return;
        loaded.colorSpace = THREE.SRGBColorSpace;
        setTexture(loaded);
      },
      undefined,
      () => {
        if (!disposed) {
          setTexture(null);
        }
      }
    );

    return () => {
      disposed = true;
    };
  }, [textureUrl]);

  return (
    <group rotation={[0, rotationY, 0]} scale={scale}>
      <mesh position={[0, 1.15, -0.95]}>
        <planeGeometry args={[1.9, 2.7]} />
        {texture ? (
          <meshStandardMaterial map={texture} transparent opacity={0.62} />
        ) : (
          <meshStandardMaterial color="#374151" transparent opacity={0.25} />
        )}
      </mesh>

      <mesh position={[0, -1.92, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.25, 48]} />
        <meshStandardMaterial color="#111827" />
      </mesh>

      <mesh position={[0, 2.1, 0]}>
        <sphereGeometry args={[0.29, 30, 30]} />
        <meshStandardMaterial color="#f1c7a5" metalness={0.08} roughness={0.72} />
      </mesh>
      <mesh position={[0, 1.82, 0]}>
        <cylinderGeometry args={[0.11, 0.14, 0.19, 24]} />
        <meshStandardMaterial color="#e9b78e" metalness={0.08} roughness={0.72} />
      </mesh>

      <mesh position={[0, 1.2, 0]} scale={[shape.shoulder, shape.torsoHeight, shape.waist]}>
        <cylinderGeometry args={[0.42, 0.52, 1.38, 28]} />
        {texture ? (
          <meshStandardMaterial map={texture} metalness={0.32} roughness={0.35} />
        ) : (
          <meshStandardMaterial color="#6d28d9" metalness={0.24} roughness={0.42} />
        )}
      </mesh>

      <mesh position={[0, 0.37, 0]} scale={[shape.hip, 1.0, 1.05]}>
        <sphereGeometry args={[0.47, 28, 28]} />
        <meshStandardMaterial color="#8b5cf6" metalness={0.32} roughness={0.3} />
      </mesh>

      <mesh position={[-0.74, 1.1, 0]} rotation={[0, 0, Math.PI / 7]}>
        <cylinderGeometry args={[0.11, 0.13, 0.94, 16]} />
        <meshStandardMaterial color="#f1c7a5" metalness={0.12} roughness={0.62} />
      </mesh>
      <mesh position={[0.74, 1.1, 0]} rotation={[0, 0, -Math.PI / 7]}>
        <cylinderGeometry args={[0.11, 0.13, 0.94, 16]} />
        <meshStandardMaterial color="#f1c7a5" metalness={0.12} roughness={0.62} />
      </mesh>
      <mesh position={[-0.92, 0.62, 0]}>
        <sphereGeometry args={[0.11, 18, 18]} />
        <meshStandardMaterial color="#e9b78e" metalness={0.12} roughness={0.62} />
      </mesh>
      <mesh position={[0.92, 0.62, 0]}>
        <sphereGeometry args={[0.11, 18, 18]} />
        <meshStandardMaterial color="#e9b78e" metalness={0.12} roughness={0.62} />
      </mesh>

      <mesh position={[-0.24, -0.9, 0]}>
        <cylinderGeometry args={[0.15, 0.18, 1.42, 18]} />
        <meshStandardMaterial color="#374151" metalness={0.2} roughness={0.55} />
      </mesh>
      <mesh position={[0.24, -0.9, 0]}>
        <cylinderGeometry args={[0.15, 0.18, 1.42, 18]} />
        <meshStandardMaterial color="#374151" metalness={0.2} roughness={0.55} />
      </mesh>
      <mesh position={[-0.24, -1.7, 0.12]} scale={[1.2, 0.55, 1]}>
        <sphereGeometry args={[0.16, 20, 20]} />
        <meshStandardMaterial color="#111827" metalness={0.22} roughness={0.5} />
      </mesh>
      <mesh position={[0.24, -1.7, 0.12]} scale={[1.2, 0.55, 1]}>
        <sphereGeometry args={[0.16, 20, 20]} />
        <meshStandardMaterial color="#111827" metalness={0.22} roughness={0.5} />
      </mesh>
    </group>
  );
}

export function WebGLMannequin({ bodyType, rotationY, scale, textureUrl, bodyProfile }: WebGLMannequinProps) {
  return (
    <Canvas camera={{ position: [0, 1.2, 4.2], fov: 35 }} dpr={[1, 1.5]}>
      <color attach="background" args={['#1f2937']} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 3]} intensity={1.2} />
      <directionalLight position={[-3, 2, -3]} intensity={0.45} color="#a78bfa" />
      <MannequinMesh bodyType={bodyType} rotationY={rotationY} scale={scale} textureUrl={textureUrl} bodyProfile={bodyProfile} />
    </Canvas>
  );
}
