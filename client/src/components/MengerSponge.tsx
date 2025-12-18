import { useLayoutEffect, useRef, useMemo } from "react";
import * as THREE from "three";

interface MengerSpongeProps {
  iteration: number;
  size?: number;
}

interface CubePosition {
  x: number;
  y: number;
  z: number;
  size: number;
  depth: number;
}

// Premium vibrant color palette - fully saturated rainbow colors
const COLOR_PALETTE = [
  { h: 0, s: 1, l: 0.5 }, // Vivid Red
  { h: 20, s: 1, l: 0.48 }, // Vivid Orange-Red
  { h: 40, s: 1, l: 0.5 }, // Vivid Orange
  { h: 60, s: 1, l: 0.5 }, // Vivid Yellow
  { h: 80, s: 1, l: 0.5 }, // Vivid Yellow-Green
  { h: 120, s: 1, l: 0.5 }, // Vivid Green
  { h: 150, s: 1, l: 0.48 }, // Vivid Cyan-Green
  { h: 180, s: 1, l: 0.45 }, // Vivid Cyan
  { h: 210, s: 1, l: 0.5 }, // Vivid Sky Blue
  { h: 240, s: 1, l: 0.5 }, // Vivid Blue
  { h: 270, s: 1, l: 0.5 }, // Vivid Indigo
  { h: 300, s: 1, l: 0.5 }, // Vivid Purple
  { h: 330, s: 1, l: 0.5 }, // Vivid Magenta
];

function hslToRgb(h: number, s: number, l: number): THREE.Color {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;

  let r = 0,
    g = 0,
    b = 0;

  if (h < 60) {
    r = c;
    g = x;
    b = 0;
  } else if (h < 120) {
    r = x;
    g = c;
    b = 0;
  } else if (h < 180) {
    r = 0;
    g = c;
    b = x;
  } else if (h < 240) {
    r = 0;
    g = x;
    b = c;
  } else if (h < 300) {
    r = x;
    g = 0;
    b = c;
  } else {
    r = c;
    g = 0;
    b = x;
  }

  return new THREE.Color(r + m, g + m, b + m);
}

function generateMengerSponge(iteration: number, size: number): CubePosition[] {
  if (iteration === 0) {
    return [{ x: 0, y: 0, z: 0, size, depth: 0 }];
  }

  const cubes: CubePosition[] = [];

  function subdivide(
    cx: number,
    cy: number,
    cz: number,
    currentSize: number,
    currentIteration: number,
    depth: number
  ) {
    if (currentIteration === 0) {
      cubes.push({ x: cx, y: cy, z: cz, size: currentSize, depth });
      return;
    }

    const subSize = currentSize / 3;
    const offset = currentSize / 3;

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          const zeroCount =
            (x === 0 ? 1 : 0) + (y === 0 ? 1 : 0) + (z === 0 ? 1 : 0);

          if (zeroCount < 2) {
            const newX = cx + x * offset;
            const newY = cy + y * offset;
            const newZ = cz + z * offset;
            subdivide(
              newX,
              newY,
              newZ,
              subSize,
              currentIteration - 1,
              depth + 1
            );
          }
        }
      }
    }
  }

  subdivide(0, 0, 0, size, iteration, 0);
  return cubes;
}

export function MengerSponge({ iteration, size = 3 }: MengerSpongeProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  // Memoize the cube data generation so it only runs when iteration/size changes
  const cubes = useMemo(
    () => generateMengerSponge(iteration, size),
    [iteration, size]
  );

  useLayoutEffect(() => {
    if (!meshRef.current) return;

    const tempObject = new THREE.Object3D();

    cubes.forEach((cube, i) => {
      const { x, y, z, size: cubeSize, depth } = cube;

      // Set position and scale
      tempObject.position.set(x, y, z);
      tempObject.scale.set(cubeSize, cubeSize, cubeSize);
      tempObject.updateMatrix();
      meshRef.current!.setMatrixAt(i, tempObject.matrix);

      // Set color
      const posHash =
        Math.floor(Math.abs(x * 7) + Math.abs(y * 13) + Math.abs(z * 19)) %
        COLOR_PALETTE.length;
      const depthIndex = depth % COLOR_PALETTE.length;
      const colorIndex =
        Math.floor((posHash + depthIndex * 2) / 3) % COLOR_PALETTE.length;
      const baseColorHsl = COLOR_PALETTE[colorIndex];
      const depthBrightness = Math.max(
        0.65,
        1 - (depth / Math.max(1, iteration + 1)) * 0.35
      );
      const color = hslToRgb(
        baseColorHsl.h,
        baseColorHsl.s,
        baseColorHsl.l * depthBrightness
      );

      meshRef.current!.setColorAt(i, color);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor)
      meshRef.current.instanceColor.needsUpdate = true;
  }, [cubes, iteration]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, cubes.length]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        metalness={0.5}
        roughness={0.25}
        emissive={0x0a0a1a}
        emissiveIntensity={0.4}
      />
    </instancedMesh>
  );
}
