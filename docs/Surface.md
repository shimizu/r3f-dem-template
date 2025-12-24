# Surface Component

3Dサーフェス（曲面）をレンダリングするコンポーネントです。カスタムシェーダーを使用して等高線を描画する機能も含まれています。

## Props

| Name              | Type     | Description                                                                                                                              |
|-------------------|----------|------------------------------------------------------------------------------------------------------------------------------------------|
| `data`            | `Object` | サーフェスのデータオブジェクト。`{ width, height, widthSegments, heightSegments, values }` の形式。`values` は高さ情報の1次元配列。 |
| `scales`          | `Object` | d3-scaleのスケールオブジェクト (`yScale`など)。                                                                                        |
| `colorScale`      | `Object` | `d3-scale-chromatic`などで作成されたカラースケール関数。                                                                                   |
| `contourInterval` | `Number` | 等高線の間隔（メートル単位）。シェーダーの`uContourInterval` uniformに渡されます。                                                         |
| `contourColor`    | `String` | 等高線の色。シェーダーの`uContourColor` uniformに渡されます。                                                                             |

## 使用例

```jsx
import Surface from './components/Surface';
import { useControls } from 'leva';
import { useGeoTiff } from '../hooks/useGeoTiff';

const MyScene = () => {
  const { surfaceData: data, scales, colorScale } = useGeoTiff('data/sado_dem.tif');
  const { contourInterval, contourColor } = useControls({
    contourInterval: { value: 50, label: 'Contour Interval (m)' },
    contourColor: { value: '#ffffff', label: 'Contour Color' },
  });

  if (!data) return null;

  return (
    <Surface 
      data={data} 
      scales={scales} 
      colorScale={colorScale}
      contourInterval={contourInterval}
      contourColor={contourColor}
    />
  );
};
```

