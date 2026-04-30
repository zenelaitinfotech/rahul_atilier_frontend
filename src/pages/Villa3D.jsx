import { useEffect, useRef } from "react";

const Villa3D = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    script.async = true;

    script.onload = () => {
      // PASTE YOUR FULL <script> JS CODE HERE
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="w-full h-screen overflow-hidden bg-black">
      <div ref={containerRef} id="villa-canvas"></div>
    </div>
  );
};

export default Villa3D;