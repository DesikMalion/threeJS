'use client';

import { Component, type ReactNode, Suspense, useEffect, useRef } from 'react';
import { Piston } from '@/components/3d-objects/Piston';
import { Environment } from '@react-three/drei';
import * as XRLib from '@react-three/xr';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useXrStore } from '@/store/useXrStore';

const Controllers = (XRLib as any).Controllers as undefined | ((props: any) => ReactNode);
const Hands = (XRLib as any).Hands as undefined | ((props: any) => ReactNode);

class PistonErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const AutoRecenterPiston = () => {
  const setPistonPosition = useXrStore((s) => s.setPistonPosition);
  const isPresenting = useXrStore((s) => s.isPresenting);
  const pistonPosition = useXrStore((s) => s.pistonPosition);
  const placedRef = useRef(false);

  useEffect(() => {
    if (!isPresenting) placedRef.current = false;
  }, [isPresenting]);

  useFrame((state) => {
    const presenting = isPresenting || state.gl.xr.isPresenting;
    if (!presenting) return;

    const cameraPos = new THREE.Vector3();
    const cameraDir = new THREE.Vector3();
    state.camera.getWorldPosition(cameraPos);
    state.camera.getWorldDirection(cameraDir);

    const right = new THREE.Vector3().crossVectors(cameraDir, state.camera.up).normalize();
    const target = cameraPos
      .clone()
      .add(cameraDir.normalize().multiplyScalar(0.2))
      .add(right.multiplyScalar(0.3));
    target.y = 1.2;

    if (!placedRef.current) {
      setPistonPosition(target);
      placedRef.current = true;
      return;
    }

    const dist = pistonPosition.distanceTo(cameraPos);
    if (dist > 5) setPistonPosition(target);
  });

  return null;
};

export const Scene = () => {
  return (
    <group position={[0, 0, 0]}>
      {Controllers ? <Controllers rayDirection="forward" raycaster={{ near: 0.1, far: 10 }} /> : null}
      {Hands ? <Hands /> : null}

      <ambientLight intensity={2} />
      <pointLight position={[5, 5, 5]} intensity={1.5} castShadow />
      <Environment preset="warehouse" />

      <AutoRecenterPiston />

      <PistonErrorBoundary
        fallback={
          <mesh position={[0, 1.1, -0.4]}>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
            <meshStandardMaterial color="green" />
          </mesh>
        }
      >
        <Suspense
          fallback={
            <mesh position={[0, 1.1, -0.4]}>
              <boxGeometry args={[0.2, 0.2, 0.2]} />
              <meshStandardMaterial color="green" />
            </mesh>
          }
        >
          <Piston />
        </Suspense>
      </PistonErrorBoundary>
    </group>
  );
};
