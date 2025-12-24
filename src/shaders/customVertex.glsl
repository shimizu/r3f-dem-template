// JavaScriptから受け取る頂点属性
attribute vec3 color;        // 頂点ごとの色
attribute float rawElevation;  // スケーリングされていない生の標高値

// フラグメントシェーダーに渡す変数 (varying)
varying vec3 vColor;         // 頂点カラーをそのままフラグメントシェーダーへ
varying float vElevation;    // 生の標高値をそのままフラグメントシェーダーへ

void main() {
  // varying変数に値をセット
  vColor = color;
  vElevation = rawElevation;

  // three.jsが提供する標準の行列を使って頂点座標を変換し、gl_Positionにセットする
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}