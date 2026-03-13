import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';

import GeoTiffSurfaceScene from './scenes/GeoTiffSurfaceScene';
import Legend from './components/Legend';
import './App.css';

function App() {
  const [activeScales, setActiveScales] = useState(null);
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [showHeader, setShowHeader] = useState(true);

  return (
    <>
      {showHeader && (
        <div className="app-header">
          <div className="app-header-top">
            <h1 className="app-title">ホルムズ海峡インシデントビューア</h1>
            <button className="app-header-close" onClick={() => setShowHeader(false)}>
              &times;
            </button>
          </div>
          <p className="info-text">
            左クリック: 回転<br/>
            右クリック: 移動<br/>
            スクロール: ズーム<br/>
            マーカークリック: インシデント詳細を表示
          </p>
        </div>
      )}
      
      <Canvas 
        shadows
        camera={{
          position: [20, 20, 30],
          fov: 45
        }}
      >
        <GeoTiffSurfaceScene onScalesReady={setActiveScales} onSelectPoint={setSelectedPoint} />
      </Canvas>

      {activeScales && (
        <Legend yScale={activeScales.yScale} colorScale={activeScales.colorScale} />
      )}

      <div className="data-source">
        Data: <a href="https://www.ukmto.org/recent-incidents" target="_blank" rel="noopener noreferrer">UKMTO</a>
      </div>

      {selectedPoint && (
        <div className="detail-panel">
          <div className="detail-panel-header">
            <span className="detail-panel-title">
              #{selectedPoint.incidentNumber} - {selectedPoint.incidentTypeName}
            </span>
            <button className="detail-panel-close" onClick={() => setSelectedPoint(null)}>
              &times;
            </button>
          </div>
          <div className="detail-panel-meta">
            <span>{selectedPoint.place}</span>
            <span>{new Date(selectedPoint.utcDateOfIncident).toLocaleDateString()}</span>
          </div>
          <div className="detail-panel-body">
            {selectedPoint.otherDetails}
          </div>
        </div>
      )}
    </>
  );
}

export default App;
