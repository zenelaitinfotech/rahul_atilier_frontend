// components/Scene.jsx
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import Building from "./Building";

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 2, 6], fov: 50 }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 5, 5]} />

      {/* 360 Environment */}
      <Environment preset="city" />

      {/* 3D Building */}
      <Building />

      {/* 360 Controls */}
      <OrbitControls enableZoom enablePan enableRotate />
    </Canvas>
  );
}