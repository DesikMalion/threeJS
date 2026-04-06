'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Center, useGLTF } from '@react-three/drei';
import { Interactive } from '@react-three/xr';
import { useGrabbable } from '@/hooks/useGrabbable';
import { useXrStore } from '@/store/useXrStore';
import * as THREE from 'three';

const PISTON_URL = '/models/Piston.glb';

export const Piston = () => {
  const { scene } = useGLTF(PISTON_URL);
  
  // 1. Clone scene agar tidak terjadi konflik referensi
  const clonedScene = useMemo(() => {
    const cloned = scene.clone(true);
    cloned.traverse((child: any) => {
      if (!child?.isMesh) return;

      child.castShadow = true;
      child.receiveShadow = true;

      const rawMat = child.material;
      const mats = Array.isArray(rawMat) ? rawMat : [rawMat];
      const clonedMats = mats.map((m: any) => {
        const next = m?.clone ? m.clone() : m;
        if (next && 'envMapIntensity' in next) next.envMapIntensity = 1;
        if (next) next.needsUpdate = true;
        return next;
      });
      child.material = Array.isArray(rawMat) ? clonedMats : clonedMats[0];
    });
    return cloned;
  }, [scene]);
  
  const pistonPosition = useXrStore((state) => state.pistonPosition);
  const { objectRef, onHoverStart, onSqueezeStart, onSqueezeEnd, onSelectStart, startGrab } = useGrabbable();
  const [isHovered, setIsHovered] = useState(false);
  const hitboxRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    hitboxRef.current?.layers.enableAll();
  }, []);

  return (
    <Interactive
      onHoverStart={(e: any) => {
        setIsHovered(true);
        onHoverStart(e);
      }}
      onHoverEnd={() => setIsHovered(false)}
      onPointerOver={(e: any) => {
        setIsHovered(true);
        onHoverStart(e);
      }}
      onPointerOut={() => setIsHovered(false)}
      onSqueezeStart={(e: any) => {
        console.log('Interactive Squeeze Triggered');
        onSqueezeStart(e);
      }}
      onSelectStart={(e: any) => {
        console.log('Interactive Squeeze Triggered');
        onSelectStart(e);
      }}
      onPointerDown={(e: any) => {
        console.log('Interactive Squeeze Triggered');
        startGrab(e?.state?.controller ?? e?.controller ?? e?.target, e);
      }}
      onSqueezeEnd={onSqueezeEnd}
    >
      <group ref={objectRef}>
        <mesh
          ref={hitboxRef}
          name="piston-hitbox"
          visible={true}
          onPointerOver={(e) => {
            e.stopPropagation();
            setIsHovered(true);
            onHoverStart(e as any);
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            setIsHovered(false);
          }}
          onPointerDown={(e: any) => {
            e.stopPropagation();
            console.log('Interactive Squeeze Triggered');
            startGrab(e?.state?.controller ?? e?.controller ?? e?.target, e);
          }}
        >
          <boxGeometry args={[0.4, 0.4, 0.4]} />
          <meshBasicMaterial color={isHovered ? 'yellow' : 'green'} wireframe transparent opacity={0.8} />
        </mesh>

        <Center>
          <primitive object={clonedScene} scale={0.1} />
        </Center>
      </group>
    </Interactive>
  );
};

useGLTF.preload(PISTON_URL);
