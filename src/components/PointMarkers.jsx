import React, { useState, useEffect, useMemo } from 'react';
import * as THREE from 'three';

// incidentTypeNameに応じたマーカー色のマッピング
const INCIDENT_COLOR_MAP = {
  'Attack': 'red',
  'Suspicious Activity': 'orange',
  'Advisory': 'yellow',
};

// JSONのポイントデータを円錐で表示するコンポーネント（色はインシデント種別で決定）
const PointMarkers = ({ url, scales, surfaceData, onSelect }) => {
  const [points, setPoints] = useState(null);
  const { xScale, yScale, zScale, lonScale, latScale } = scales;

  // JSONファイルを読み込む
  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => setPoints(data))
      .catch(err => console.error('Error loading JSON:', err));
  }, [url]);

  // 各ポイントのシーン上の座標を計算
  const markers = useMemo(() => {
    if (!points || !surfaceData) return [];

    return points.map((item, i) => {
      const lon = item.locationLongitude;
      const lat = item.locationLatitude;

      // 経度・緯度をピクセル座標に変換
      const px = lonScale(lon);
      const pz = latScale(lat);

      // ピクセル座標からシーン座標に変換
      const sceneX = xScale(px);
      const sceneZ = zScale(pz);

      // ピクセル座標から標高値をサンプリング
      const col = Math.round(px);
      const row = Math.round(pz);
      const { widthSegments, heightSegments } = surfaceData;
      const clampedCol = Math.max(0, Math.min(widthSegments, col));
      const clampedRow = Math.max(0, Math.min(heightSegments, row));
      const index = clampedRow * (widthSegments + 1) + clampedCol;
      const elevation = 60 //surfaceData.values[index] || 0;
      const sceneY = yScale(elevation);

      const color = INCIDENT_COLOR_MAP[item.incidentTypeName] || 'gray';
      return { key: i, position: [sceneX, sceneY, sceneZ], data: item, color };
    });
  }, [points, surfaceData, xScale, yScale, zScale, lonScale, latScale]);

  if (!markers.length) return null;

  return (
    <group>
      {markers.map(({ key, position, data, color }) => (
        <mesh
          key={key}
          position={position}
          onClick={(e) => {
            e.stopPropagation();
            onSelect?.(data);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
        >
          {/* 円錐: 底面が円で先端がとがった形状 */}
          <coneGeometry args={[0.3, 0.5, 32]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ))}
    </group>
  );
};

export default PointMarkers;
