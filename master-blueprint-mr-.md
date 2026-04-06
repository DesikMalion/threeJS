# Project Specification: MR_Otomotif (Piston PoC)
# Target IDE: Trae (Builder Mode)

## 1. Goal
Create a Mixed Reality (MR) web application using Next.js. The app must display a 3D Piston model in a Passthrough environment. Users must be able to GRAB and MOVE the piston using Meta Quest controllers or hand tracking.

## 2. Tech Stack
- Framework: Next.js 14/15 (App Router, TypeScript)
- UI: Shadcn UI + Tailwind CSS
- 3D: @react-three/fiber, @react-three/drei
- XR: @react-three/xr (v6+)
- State: Zustand

## 3. Professional Directory Structure
Trae, please initialize the project with this exact structure:

- `/src/app/page.tsx` -> Entry point with Canvas & XR Provider.
- `/src/app/layout.tsx` -> Standard Next.js layout.
- `/src/components/2d-ui/StartOverlay.tsx` -> Shadcn button to "Enter MR".
- `/src/components/xr-canvas/Scene.tsx` -> Main XR Logic, Passthrough setup, & Session handling.
- `/src/components/xr-canvas/SceneLights.tsx` -> Ambient & Directional lights.
- `/src/components/3d-objects/Piston.tsx` -> 3D Mesh loader with <Interactive> wrapper.
- `/src/hooks/useGrabbable.ts` -> Logic for translating controller movement to object position.
- `/src/store/useXrStore.ts` -> State for 'isPresenting' (boolean) and 'pistonPosition' (Vector3).
- `/src/lib/utils.ts` -> Standard Shadcn utility.

## 4. Technical Rules (Critical)
1. **Passthrough:** Ensure `ARButton` or `XR` session is set to 'AR' mode with transparent background.
2. **Interaction:** Implement `onSelectStart` and `onSelectEnd` inside `useGrabbable.ts` to handle the grab mechanic.
3. **Assets:** Use this GLB placeholder: https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb (Label it as Piston for now).
4. **HTTPS:** The app must be accessible via HTTPS to trigger WebXR on Oculus Browser.

## 5. Implementation Steps for Trae
1. Install all necessary dependencies (three, @types/three, @react-three/fiber, @react-three/drei, @react-three/xr, zustand, lucide-react, clsx, tailwind-merge).
2. Setup Shadcn UI components.
3. Create the store and hooks first.
4. Build the 3D components and Scene.
5. Setup the main page with the XR Canvas.