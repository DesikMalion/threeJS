import { useCallback, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useXrStore } from '@/store/useXrStore';

export type XRInteractionEvent = {
  target?: any;
  nativeEvent?: any;
  inputSource?: any;
} & Record<string, any>;

export const useGrabbable = () => {
  const setPistonPosition = useXrStore((state) => state.setPistonPosition);

  const objectRef = useRef<THREE.Group>(null);
  const [isGrabbed, setIsGrabbed] = useState(false);
  const tmpWorldPos = useRef(new THREE.Vector3());
  const tmpWorldQuat = useRef(new THREE.Quaternion());
  const tmpInvParentQuat = useRef(new THREE.Quaternion());

  const grabbingGrip = useRef<THREE.Object3D | null>(null);
  const grabbingInputSource = useRef<any>(null);
  const lastGripDetected = useRef<boolean | null>(null);
  const lastLogAt = useRef(0);

  const hasLoggedAttach = useRef(false);
  const hasLoggedSceneObjects = useRef(false);

  const startGrab = useCallback((controllerLike: any, eventLike?: any) => {
    if (!controllerLike) {
      console.error('No controller found in event!');
      return;
    }

    if (!objectRef.current) return;
    if (isGrabbed) return;

    setIsGrabbed(true);

    const grip = (controllerLike?.grip ?? controllerLike?.controller ?? controllerLike) as THREE.Object3D | undefined;
    if (!grip) {
      console.error('No controller grip/controller object');
      setIsGrabbed(false);
      return;
    }

    grabbingGrip.current = grip;
    grabbingInputSource.current = eventLike?.inputSource ?? eventLike?.nativeEvent?.inputSource ?? null;

    try {
      const actuator = grabbingInputSource.current?.gamepad?.hapticActuators?.[0];
      actuator?.pulse?.(0.6, 100);
    } catch {
      // ignore
    }

    grip.updateMatrixWorld(true);
    objectRef.current.updateMatrixWorld(true);

    console.log('Object attached to controller');
    hasLoggedAttach.current = true;
  }, [isGrabbed]);

  const endGrab = useCallback(() => {
    if (objectRef.current) {
      objectRef.current.updateMatrixWorld(true);
      objectRef.current.getWorldPosition(tmpWorldPos.current);
      objectRef.current.getWorldQuaternion(tmpWorldQuat.current);
      setPistonPosition(tmpWorldPos.current.clone());
    }

    grabbingGrip.current = null;
    grabbingInputSource.current = null;
    hasLoggedAttach.current = false;
    setIsGrabbed(false);
  }, [setPistonPosition]);

  const onHoverStart = useCallback((event: XRInteractionEvent) => {
    console.log('Pointer over object');
    try {
      const inputSource = event?.inputSource ?? event?.nativeEvent?.inputSource;
      const actuator = inputSource?.gamepad?.hapticActuators?.[0];
      actuator?.pulse?.(0.1, 30);
    } catch {
    }
  }, []);

  const onSqueezeStart = useCallback(
    (event: XRInteractionEvent) => {
      console.log('Button Squeeze pressed');
      const target = event?.target ?? event?.nativeEvent?.target;
      startGrab(target, event);
    },
    [startGrab]
  );

  const onSelectStart = useCallback(
    (event: XRInteractionEvent) => {
      console.log('Button Select pressed');
      const target = event?.target ?? event?.nativeEvent?.target;
      startGrab(target, event);
    },
    [startGrab]
  );

  const onSqueezeEnd = useCallback(() => {
    endGrab();
  }, [endGrab]);

  useFrame(() => {
    if (!hasLoggedSceneObjects.current && objectRef.current) {
      console.log('Scene objects:', objectRef.current.children.map((c) => c.name || c.type));
      hasLoggedSceneObjects.current = true;
    }

    if (!isGrabbed) return;
    if (!objectRef.current) return;
    objectRef.current.matrixAutoUpdate = true;
    const grip = grabbingGrip.current;
    if (!grip) return;

    const hasGrip = Boolean((grip as any)?.getWorldPosition && (grip as any)?.getWorldQuaternion);
    const now = performance.now();
    if (lastGripDetected.current !== hasGrip || now - lastLogAt.current > 1000) {
      console.log('Controller Grip detected:', hasGrip);
      lastGripDetected.current = hasGrip;
      lastLogAt.current = now;
    }
    if (!hasGrip) return;

    grip.updateMatrixWorld(true);
    grip.getWorldPosition(tmpWorldPos.current);
    grip.getWorldQuaternion(tmpWorldQuat.current);

    objectRef.current.position.copy(tmpWorldPos.current);
    objectRef.current.quaternion.copy(tmpWorldQuat.current);
    objectRef.current.parent?.worldToLocal(objectRef.current.position);
    objectRef.current.updateMatrixWorld(true);
  });

  return {
    objectRef,
    isGrabbed,
    onHoverStart,
    onSqueezeStart,
    onSqueezeEnd,
    onSelectStart,
    startGrab,
    endGrab,
  };
};
