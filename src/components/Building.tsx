// components/Building.jsx
import { useGLTF } from "@react-three/drei";

export default function Building() {
  const { scene } = useGLTF("/assets/building.glb");

  return (
    <primitive
      object={scene}
      scale={1.5}
      onClick={(e) => {
        e.stopPropagation();
        alert("🏢 Building Clicked!");
      }}
    />
  );
}