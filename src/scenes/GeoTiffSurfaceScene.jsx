import React, { useEffect } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useControls } from 'leva';
import { useGeoTiff } from '../hooks/useGeoTiff';
import Axis from '../components/Axis';
import Surface from '../components/Surface';
import PointMarkers from '../components/PointMarkers';

function GeoTiffSurfaceScene({ onScalesReady, onSelectPoint }) {
  const { surfaceData: data, scales, colorScale } = useGeoTiff('data/output_GEBCOIceTopo_resize.tif');

  // levaのuseControlsフックを使って、GUIコントロールを作成
  const { contourInterval, contourColor, showContour } = useControls({
    // "Show Contour"というラベルの等高線表示切り替えチェックボックス
    showContour: { value: false, label: 'Show Contour' },
    // "Contour Interval (m)"というラベルのスライダーコントロール
    contourInterval: { value: 50, min: 5, max: 200, step: 1, label: 'Contour Interval (m)' },
    // "Contour Color"というラベルのカラーピッカーコントロール
    contourColor: { value: '#ffffff', label: 'Contour Color' },
  });

  useEffect(() => {
    if (scales && colorScale) {
      onScalesReady({ yScale: scales.yScale, colorScale });
    }
    // コンポーネントがアンマウントされるときにLegendをクリアする
    return () => {
      onScalesReady(null);
    };
  }, [scales, colorScale, onScalesReady]);

  if (!data || !scales) {
    return null;
  }

  return (
    <>
      <color attach="background" args={['#1a1a2e']} />
      
      <ambientLight intensity={0.8} />
      <directionalLight
        castShadow
        position={[50, 50, 50]}
        intensity={1.5}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={150}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
      />
      <directionalLight position={[-50, -30, -50]} intensity={0.5} />
      
      <OrbitControls makeDefault />

      <group>
        <Axis scales={scales} domain={scales.domain} />
        <Surface
          data={data}
          scales={scales}
          colorScale={colorScale}
          contourInterval={contourInterval}
          contourColor={contourColor}
          showContour={showContour}
        />
        <PointMarkers
          url="data/point.json"
          scales={scales}
          surfaceData={data}
          onSelect={onSelectPoint}
        />
      </group>
    </>
  );
}

export default GeoTiffSurfaceScene;
