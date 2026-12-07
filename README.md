# Artificial Hands — website concept

A responsive React + Vite landing page with a procedural monochrome particle-hand visual.

## Run locally

```bash
npm install
npm run dev
```

## Build for deployment

```bash
npm run build
```

Vite outputs the production site to `dist/`.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: **Vite** (usually detected automatically).
4. Build command: `npm run build`
5. Output directory: `dist`

No environment variables or backend are required.

## About the animated visual

The hero hand is generated in the browser using Canvas 2D. Thousands of particles are sampled from a hand-shaped vector silhouette and animated with subtle surface flow, breathing and depth parallax. It does not load a video or retain microphone/camera data. The animation respects the device's reduced-motion preference.

The current “Explore the idea” buttons are in-page navigation, not an app download. Replace the CTA destination once an Android/PWA build is ready.
