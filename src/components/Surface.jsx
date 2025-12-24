import React, { useMemo } from 'react';
import * as THREE from 'three';
import { shaderMaterial } from '@react-three/drei';
import { extend } from '@react-three/fiber';

import vertexShader from '../shaders/customVertex.glsl?raw';
import fragmentShader from '../shaders/customFragment.glsl?raw';

const CustomMaterial = shaderMaterial(
  {
    uBlend: 0.0,
    uOverrideColor: new THREE.Color('red'),
    uContourInterval: 50.0,
    uContourColor: new THREE.Color('white'),
  },
  vertexShader,
  fragmentShader
);

extend({ CustomMaterial });

const Surface = ({ data, scales, colorScale, contourInterval, contourColor }) => {
  const { yScale } = scales;
  const { width, height, widthSegments, heightSegments } = data;

  const geometry = useMemo(() => {
    if (!colorScale) return new THREE.PlaneGeometry();

    const geom = new THREE.PlaneGeometry(width, height, widthSegments, heightSegments);
    geom.rotateX(-Math.PI / 2); // XZ平面に合わせる

    const positions = geom.attributes.position.array;
    const colors = [];
    const rawElevations = [];

    for (let j = 0; j <= heightSegments; j++) {
      for (let i = 0; i <= widthSegments; i++) {
        const index = j * (widthSegments + 1) + i;
        
        const yValue = data.values[index] || 0;
        positions[index * 3 + 1] = yScale(yValue);
        rawElevations.push(yValue);

        const color = new THREE.Color(colorScale(yValue));
        colors.push(color.r, color.g, color.b);
      }
    }

    geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geom.setAttribute('rawElevation', new THREE.Float32BufferAttribute(rawElevations, 1));
    geom.computeVertexNormals();
    
    return geom;
  }, [width, height, widthSegments, heightSegments, yScale, data, colorScale]);

  return (
    <mesh geometry={geometry}>
      <customMaterial
        side={THREE.DoubleSide}
        uContourInterval={contourInterval}
        uContourColor={contourColor}
      />
    </mesh>
  );
};

export default Surface;
