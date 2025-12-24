import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';

import GeoTiffSurfaceScene from './scenes/GeoTiffSurfaceScene';
import Legend from './components/Legend';
import './App.css';

function App() {
  const [activeScales, setActiveScales] = useState(null);

  return (
    <>
      <div className="app-header">
        <h1 className="app-title">3D DEM Viewer</h1>
        <p className="info-text">
          Left Click: Rotate<br/>
          Right Click: Pan<br/>
          Scroll: Zoom
        </p>
      </div>
      
      <Canvas 
        shadows
        camera={{
          position: [20, 20, 30],
          fov: 45
        }}
      >
        <GeoTiffSurfaceScene onScalesReady={setActiveScales} />
      </Canvas>

      {activeScales && (
        <Legend yScale={activeScales.yScale} colorScale={activeScales.colorScale} />
      )}
    </>
  );
}

export default App;
