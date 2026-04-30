import { ReactNode, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import FooterSection from "./FooterSection";
import Scene from "./Scene";
import UIOverlay from "./UIOverlay";
import bg from "../assets/backgorund.png";


const Layout = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  const handleMouseMove = (e: React.MouseEvent) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    setPos({ x, y });
  };

  return (
    <div onMouseMove={handleMouseMove} style={{
      
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed", // nice parallax effect
        minHeight: "100vh",
      }}>
      <Navbar />
      <main className="min-h-screen">
        {/* <div style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <Scene />
        <div style={{ position: "fixed", inset: 0, zIndex: 2 }}>
      </div>
        <UIOverlay />
      </div > */}
      <div style={{
            backgroundColor: "rgba(0,0,0,0.4)",
            minHeight: "100vh",
          }}>
        {children}
      </div></main>
      <FooterSection />
    </div>
  );
};

export default Layout;
