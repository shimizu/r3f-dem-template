# React 3D DEM Viewer

`@react-three/fiber` を使用して、DEM（デジタル標高モデル）データを3Dで可視化するためのテンプレートプロジェクトです。カスタムシェーダーによる等高線の描画や、GUIによるインタラクティブなパラメータ調整機能を備えています。

![DEM Viewer Screenshot](https://i.imgur.com/your-screenshot.png)
*(Note: Please replace this with a screenshot of your application)*

## 概要

このプロジェクトは、GeoTIFF形式のDEMデータを読み込み、3Dサーフェスとしてレンダリングします。`d3-scale`を使用して地形データに基づいたカラーグラデーションを生成し、GLSLカスタムシェーダーを用いてその上に等高線を重ねて描画します。

## 主な機能

-   **GeoTIFFデータの3Dサーフェス化**: GeoTIFFファイルを読み込み、3Dメッシュとして表示します。
-   **カスタムシェーダーによる等高線描画**: GLSLシェーダーを用いて、指定した間隔で等高線をリアルタイムに描画します。
-   **インタラクティブなGUI**: `leva`ライブラリを使用し、以下のパラメータをGUIから動的に変更できます。
    -   等高線の間隔 (m)
    -   等高線の色
-   **凡例の表示**: 地形の標高と色の対応を示す凡例を表示します。

## セットアップ

1.  依存関係をインストールします。
    ```bash
    npm install
    ```

2.  開発サーバーを起動します。
    ```bash
    npm run dev
    ```
    ブラウザで `http://localhost:5173` （または指定されたポート）にアクセスしてください。

## カスタマイズ

### 1. DEMデータを変更する

現在表示されているDEMデータは、佐渡島のものです。これを別のGeoTIFFファイルに変更するには、以下の手順を実行します。

1.  新しい `.tif` ファイルを `public/data/` ディレクトリに配置します。
2.  `src/scenes/GeoTiffSurfaceScene.jsx` ファイルを開き、`useGeoTiff` フックに渡しているファイルパスを変更します。

    ```javascript
    // src/scenes/GeoTiffSurfaceScene.jsx

    // 'data/your-new-dem-file.tif' の部分を変更
    const { surfaceData: data, scales, colorScale } = useGeoTiff('data/sado_dem.tif'); 
    ```

### 2. シェーダーをカスタマイズする

等高線の描画ロジックはGLSLシェーダーによって制御されています。シェーダーファイルは `src/shaders/` ディレクトリにあります。

-   **`customVertex.glsl`**: 頂点シェーダー。頂点座標の変換や、フラグメントシェーダーに渡すデータ（頂点カラー、生の標高値など）の準備を行います。
-   **`customFragment.glsl`**: フラグメントシェーダー。ピクセルごとの色を決定します。等高線の計算と描画ロジックはここに記述されています。

例えば、等高線の太さを変更するには、`customFragment.glsl` の `thickness` 変数を調整します。

### 3. GUIコントロールを調整する

GUIコントロールは `src/scenes/GeoTiffSurfaceScene.jsx` 内で `leva` の `useControls` フックを使用して定義されています。

スライダーの範囲やデフォルト値を変更するには、このオブジェクトを編集します。

```javascript
// src/scenes/GeoTiffSurfaceScene.jsx

const { contourInterval, contourColor } = useControls({
  // スライダーの範囲 (min, max) や初期値 (value) を変更
  contourInterval: { value: 50, min: 1, max: 200, step: 1, label: 'Contour Interval (m)' },
  // 色の初期値を変更
  contourColor: { value: '#ffffff', label: 'Contour Color' },
});
```