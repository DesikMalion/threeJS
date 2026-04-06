import { create } from 'zustand';
import * as THREE from 'three';

interface XrState {
  isPresenting: boolean;
  pistonPosition: THREE.Vector3;
  setIsPresenting: (presenting: boolean) => void;
  setPistonPosition: (position: THREE.Vector3) => void;
}

export const useXrStore = create<XrState>((set) => ({
  isPresenting: false,
  pistonPosition: new THREE.Vector3(0.3, 1.2, -0.2),
  setIsPresenting: (presenting) => set({ isPresenting: presenting }),
  setPistonPosition: (position) => set({ pistonPosition: position.clone() }),
}));
