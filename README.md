# Immersive 3D Interior Design Portfolio (Next.js + React Three Fiber)

High-performance, scroll-driven (“scrollytelling”) 3D portfolio built with:

- Next.js (App Router)
- Three.js via `@react-three/fiber`
- Helpers from `@react-three/drei` (`useGLTF`, `ScrollControls`, `Environment`, `Html`, `Preload`, etc.)
- GSAP for smooth camera motion
- Tailwind CSS for UI styling

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Add your assets

- **3D model**: put your Blender export at `public/model.glb`
  - Draco decoding is enabled in the loader (`useGLTF(url, true)`).
  - If `model.glb` is missing, the app renders a small placeholder interior so the page still works.
- **Videos**: put `.mp4` files in `public/videos/` and update hotspot paths in `components/PortfolioExperience.tsx`

## Directory layout

- `app/`: Next.js App Router entry
- `components/canvas/`: React Three Fiber scene, camera controller, model loader, hotspots
- `components/ui/`: Loader + video modal overlay