import React, { useMemo } from 'react';
import * as THREE from 'three';
import { shaderMaterial } from '@react-three/drei';
import { extend } from '@react-three/fiber';

import vertexShader from '../shaders/customVertex.glsl?raw';
import fragmentShader from '../shaders/customFragment.glsl?raw';

// shaderMaterialヘルパーを使ってカスタムマテリアルを定義
const CustomMaterial = shaderMaterial(
  // 1. Uniforms: シェーダーに渡す変数
  {
    uBlend: 0.0,
    uOverrideColor: new THREE.Color('red'),
    uContourInterval: 50.0,
    uContourColor: new THREE.Color('white'),
    uShowContour: 1.0,
  },
  // 2. Vertex Shader: 頂点シェーダーのGLSLコード
  vertexShader,
  // 3. Fragment Shader: フラグメントシェーダーのGLSLコード
  fragmentShader
);

// extend関数を使って、カスタムマテリアルをReact Three Fiberのコンポーネントとして登録
// これにより、JSX内で <customMaterial /> のように小文字で使用できる
extend({ CustomMaterial });

const Surface = ({ data, scales, colorScale, contourInterval, contourColor, showContour }) => {
  const { yScale } = scales;
  const { width, height, widthSegments, heightSegments } = data;

  // 地形のジオメトリを生成。データが変更されたときのみ再計算
  const geometry = useMemo(() => {
    if (!colorScale) return new THREE.PlaneGeometry();

    const geom = new THREE.PlaneGeometry(width, height, widthSegments, heightSegments);
    geom.rotateX(-Math.PI / 2); // XZ平面に合わせる

    const positions = geom.attributes.position.array;
    const colors = [];
    const rawElevations = []; // シェーダーで等高線を計算するための生の標高値を格納

    for (let j = 0; j <= heightSegments; j++) {
      for (let i = 0; i <= widthSegments; i++) {
        const index = j * (widthSegments + 1) + i;
        
        // yValue: GeoTIFFから読み取った生の標高値
        const yValue = data.values[index] || 0;
        
        // 頂点のY座標をスケールに合わせて設定
        positions[index * 3 + 1] = yScale(yValue);
        
        // シェーダーに渡すための属性を配列に追加
        rawElevations.push(yValue);
        const color = new THREE.Color(colorScale(yValue));
        colors.push(color.r, color.g, color.b);
      }
    }

    // 計算した配列をジオメトリの属性として設定
    geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geom.setAttribute('rawElevation', new THREE.Float32BufferAttribute(rawElevations, 1));
    geom.computeVertexNormals(); // 法線を再計算してライティングを正しくする
    
    return geom;
  }, [width, height, widthSegments, heightSegments, yScale, data, colorScale]);

  return (
    <mesh geometry={geometry}>
      {/* カスタムマテリアルを使用し、GUIから受け取った値をuniform変数に渡す */}
      <customMaterial
        side={THREE.DoubleSide}
        uContourInterval={contourInterval}
        uContourColor={contourColor}
        uShowContour={showContour ? 1.0 : 0.0}
      />
    </mesh>
  );
};

export default Surface;
