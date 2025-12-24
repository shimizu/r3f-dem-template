import React, { useEffect, useRef } from 'react';
import { scaleLinear } from 'd3-scale';
import { axisRight } from 'd3-axis';
import { select } from 'd3-selection';
import './Legend.css';

/**
 * 標高と色の対応を示す凡例コンポーネント
 * @param {object} props
 * @param {d3.scale} props.yScale - 標高値をY座標にマッピングするスケール
 * @param {d3.scale} props.colorScale - 標高値を色にマッピングするスケール
 */
const Legend = ({ yScale, colorScale }) => {
  const canvasRef = useRef(null);
  const axisRef = useRef(null);
  const width = 20;
  const height = 200;

  // カラーグラデーションの描画
  useEffect(() => {
    if (!canvasRef.current || !colorScale) return;
    const context = canvasRef.current.getContext('2d');

    // 凡例のキャンバスの高さ（ピクセル）と色のドメインをマッピングする新しいスケールを作成
    const legendYScale = scaleLinear().domain(colorScale.domain()).range([height, 0]);
    
    // 0からheightまでの各ピクセル行に対して色を塗りつぶす
    for (let i = 0; i < height; i++) {
      // ピクセル位置から対応する標高値を逆算
      const yValue = legendYScale.invert(i);
      // 標高値から色を取得
      context.fillStyle = colorScale(yValue);
      // 1ピクセルの矩形を描画
      context.fillRect(0, i, width, 1);
    }
  }, [colorScale, height, width]);

  // 軸の描画
  useEffect(() => {
    if (!axisRef.current || !yScale) return;
    
    // 軸の描画用にYスケールのレンジを調整
    const yAxisScale = yScale.copy().range([height, 0]);
    const yAxis = axisRight(yAxisScale).ticks(5);

    // d3を使ってSVG要素に軸を描画
    select(axisRef.current).call(yAxis);
  }, [yScale, height]);

  return (
    <div className="legend-container">
      <canvas ref={canvasRef} width={width} height={height} />
      <svg ref={axisRef} width={50} height={height} />
    </div>
  );
};

export default Legend;
