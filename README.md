# ICAT College of Design & Media — Homepage (React + TypeScript + Vite)

## Why React + TypeScript + Vite?
- **Fastest workflow** for modern component-based web apps (instant Vite HMR & optimized bundle).
- **Native support in Google AI Studio & GitHub**, making pull/push edits seamless.
- **Modular architecture**: every section has its own `.tsx` and `.css` file inside `src/components/`.

## Quick Start
```bash
npm install
npm run dev
```

## How to Upload & Replace Images
Drop your real ICAT images into `public/assets/` using the exact filenames listed in each folder's `README.txt`.
Every image uses `SmartImage`—it loads your local `/assets/...` file first and automatically falls back to a high-res preview image until you upload your own file.

## GitHub <-> Google AI Studio Workflow
1. Push this folder to your GitHub repository.
2. Connect the repository in Google AI Studio.
3. Edit any component in GitHub (or upload images to `public/assets/`) and pull the latest commit into AI Studio.
