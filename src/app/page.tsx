'use client';

import { Canvas } from '@react-three/fiber';
import { Scene } from '@/components/xr-canvas/Scene';
import { useXrStore } from '@/store/useXrStore';
import { Suspense, useEffect } from 'react';
import { PointerEvents, XR, createXRStore } from '@react-three/xr';

const xrStore = createXRStore();

export default function Home() {
  const setIsPresenting = useXrStore((state) => state.setIsPresenting);

  useEffect(() => {
    return xrStore.subscribe((state: any) => {
      const presenting = Boolean(state?.session ?? state?.isPresenting);
      setIsPresenting(presenting);
    });
  }, [setIsPresenting]);

  useEffect(() => {
    const attempt = () => {
      const result = (xrStore as any).enterAR?.({
        requiredFeatures: ['local-floor'],
        optionalFeatures: ['hand-tracking', 'layers', 'bounded-floor'],
      });
      if (result && typeof result.catch === 'function') {
        result.catch((err: unknown) => console.log('[XR] enterAR blocked/failed', err));
      }
    };
    const id = setTimeout(attempt, 200);
    const onFirstClick = () => attempt();
    window.addEventListener('click', onFirstClick, { once: true });
    return () => {
      clearTimeout(id);
      window.removeEventListener('click', onFirstClick);
    };
  }, []);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-slate-900">
      <Canvas
        shadows
        camera={{ position: [0, 1.6, 1.5], fov: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          preserveDrawingBuffer: true,
        }}
        style={{ background: 'transparent' }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <PointerEvents />
        <XR store={xrStore}>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </XR>
      </Canvas>
    </main>
  );
}
