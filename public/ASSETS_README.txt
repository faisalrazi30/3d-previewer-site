Add your exported assets here:

- /public/model.glb
  - Exported from Blender (baked textures) and Draco-compressed if possible.
  - The app will auto-detect whether this file exists. If it doesn't, a small placeholder "room" renders.

- /public/videos/*.mp4
  - Premiere Pro outputs used by hotspots.
  - Update hotspot `videoSrc` paths in `components/PortfolioExperience.tsx`.

