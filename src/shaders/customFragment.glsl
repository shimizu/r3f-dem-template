// 頂点シェーダーから受け取る変数
varying vec3 vColor;         // 頂点カラー（地形のグラデーション）
varying float vElevation;    // 生の標高値（メートル単位）

// Reactコンポーネントから渡される変数 (uniform)
uniform vec3 uOverrideColor;   // 上書き用の色
uniform float uBlend;          // vColorとuOverrideColorのブレンド率 (0.0 = vColor, 1.0 = uOverrideColor)
uniform float uContourInterval;// 等高線の間隔（メートル単位）
uniform vec3 uContourColor;    // 等高線の色
uniform float uShowContour;    // 等高線の表示/非表示 (1.0 = 表示, 0.0 = 非表示)

void main() {
  // --- 1. ベースカラーの計算 ---
  // uBlend率に応じて、頂点カラーと上書き色を混合する
  vec3 baseColor = mix(vColor, uOverrideColor, uBlend);

  // --- 2. 等高線の計算 ---
  float thickness = 1.5; // 等高線の太さ（メートル単位）
  float antiAlias = 1.5; // アンチエイリアスのためのぼかし幅（メートル単位）

  // 標高を等高線の間隔で割った余りを計算し、最も近い等高線までの距離を求める
  float distanceToContour = mod(vElevation, uContourInterval);
  distanceToContour = min(distanceToContour, uContourInterval - distanceToContour);

  // smoothstep関数を使って、線のエッジを滑らかにする（アンチエイリアシング）
  // distanceToContourが (thickness - antiAlias) から (thickness + antiAlias) の範囲にあるとき、0から1に滑らかに変化する
  float lineFactor = 1.0 - smoothstep(thickness - antiAlias, thickness + antiAlias, distanceToContour);

  // uShowContourが0.0のとき、lineFactorを0にして等高線を非表示にする
  lineFactor *= uShowContour;

  // --- 3. 最終的な色の合成 ---
  // lineFactorに応じて、ベースカラーと等高線の色を混合する
  // lineFactorが1.0のとき等高線の色になり、0.0のときベースカラーになる
  vec3 finalColor = mix(baseColor, uContourColor, lineFactor);

  gl_FragColor = vec4(finalColor, 1.0);
}