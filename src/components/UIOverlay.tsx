// components/UIOverlay.jsx
import "./mood.css";

export default function UIOverlay() {
  return (
    <div className="overlay">
      <header className="header">
        <h1>OPEN TO WORK - Construction View</h1>
      </header>

      <div className="controls">
        <button>🏗️ View Floors</button>
        <button>📊 Construction Status</button>
        <button>📍 Location</button>
      </div>

      <div className="info-card">
        <h2>Building Details</h2>
        <p>Click on building parts to explore</p>
      </div>
    </div>
  );
}