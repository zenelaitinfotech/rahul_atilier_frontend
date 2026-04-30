import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

const Model = () => {
  const { scene } = useGLTF("/scene.gltf"); // 👈 your file path

  return <primitive object={scene} scale={1.2} />;
};

const InteriorViewer = () => {
  return (
    <div className="w-full h-[500px]">
      <Canvas camera={{ position: [0, 2, 5] }}>
        {/* Lights */}
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} />

        {/* 3D Model */}
        <Model />

        {/* Controls */}
        <OrbitControls enableZoom enableRotate />
      </Canvas>
    </div>
  );
};

export default InteriorViewer;