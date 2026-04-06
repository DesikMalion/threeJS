'use client';

import { useXrStore } from '@/store/useXrStore';

export const StartOverlay = () => {
  const isPresenting = useXrStore((state) => state.isPresenting);

  if (isPresenting) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm transition-all duration-300">
      <div className="bg-white p-8 rounded-2xl shadow-2xl flex flex-col items-center gap-6 max-w-md w-full mx-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">MR_Otomotif</h1>
        <p className="text-gray-500 leading-relaxed">
          Sistem Pembelajaran Piston Interaktif dalam Mixed Reality (Passthrough).
        </p>
        <p className="text-sm text-gray-600">
          Klik tombol <span className="font-semibold">Enter AR</span> untuk mulai.
        </p>
        
        <div className="flex flex-col gap-2 w-full pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-400 uppercase font-semibold tracking-wider">
            Instruksi
          </p>
          <ul className="text-sm text-gray-600 space-y-2 text-left list-disc list-inside">
            <li>Gunakan Controller Meta Quest atau Hand Tracking</li>
            <li>Dekati Piston untuk berinteraksi</li>
            <li>Tahan Trigger untuk mengambil dan memindahkan</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
