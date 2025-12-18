# Menger Sponge Fractal Visualization

## Overview
A 3D Menger Sponge fractal visualization built with Three.js and React. The application renders the famous mathematical fractal with interactive controls for adjusting the iteration level (0-3) and exploring the structure from all angles.

## Current State
Fully functional fractal visualization with:
- Interactive 3D rendering using @react-three/fiber
- Adjustable iteration levels (0-3)
- Auto-rotating camera with orbit controls
- Clean, modern UI overlay with fractal information

## Project Architecture

### Client Structure
```
client/src/
├── components/
│   ├── MengerSponge.tsx   # Fractal generation and rendering
│   ├── Scene.tsx          # Three.js canvas, lighting, and controls
│   ├── UI.tsx             # Control panel and information overlay
│   └── ui/                # Reusable UI components (shadcn/ui)
├── lib/
│   ├── stores/            # Zustand state management
│   └── utils.ts           # Utility functions
├── App.tsx                # Main application component
├── main.tsx               # React entry point
└── index.css              # Global styles with Tailwind
```

### Key Components

**MengerSponge.tsx**
- Recursive algorithm for generating Menger Sponge cube positions
- Optimized geometry buffer creation with vertex colors
- Supports iterations 0-3 (higher iterations exponentially increase cube count)

**Scene.tsx**
- Three.js Canvas with proper camera setup
- Directional and ambient lighting
- OrbitControls with auto-rotation
- Grid helper for spatial reference

**UI.tsx**
- Iteration level selector (buttons 0-3)
- Cube count display (formatted for large numbers)
- Fractal dimension information
- Control hints overlay

### Recent Changes
- December 1, 2025: Initial implementation of Menger Sponge fractal visualization

## Running the Application
```bash
npm run dev
```
The application runs on port 5000.

## Technical Notes
- Iteration level 3 generates 8,000 cubes (20^3)
- Fractal dimension of Menger Sponge is approximately 2.727
- Uses instanced mesh optimization for performance
- Vertex colors provide visual depth variation
