import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Suspense } from "react";
import { MengerSponge } from "./MengerSponge";

interface SceneProps {
  iteration: number;
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[15, 15, 8]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight
        position={[-15, -15, -8]}
        intensity={0.6}
      />
      <pointLight position={[10, 0, 10]} intensity={0.4} color={0x6b5dd6} />
      <pointLight position={[-10, 0, -10]} intensity={0.4} color={0xd66b6b} />
    </>
  );
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#7c3aed" wireframe />
    </mesh>
  );
}

export function Scene({ iteration }: SceneProps) {
  return (
    <Canvas
      camera={{
        position: [5, 5, 5],
        fov: 50,
        near: 0.1,
        far: 1000,
      }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
      }}
      style={{ background: "linear-gradient(135deg, #0f0f2e 0%, #1a0f3e 25%, #2d0f4e 50%, #1a0f3e 75%, #0f0f2e 100%)" }}
    >
      <color attach="background" args={["#0f0f2e"]} />
      
      <Lights />
      
      <Suspense fallback={<LoadingFallback />}>
        <MengerSponge iteration={iteration} size={3} />
      </Suspense>
      
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        autoRotate={true}
        autoRotateSpeed={0.5}
        minDistance={2}
        maxDistance={20}
      />
      
      <gridHelper args={[20, 20, "#6b2dd6", "#2d1a6b"]} position={[0, -2, 0]} />
    </Canvas>
  );
}
