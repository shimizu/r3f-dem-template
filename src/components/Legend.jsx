import React, { useEffect, useRef } from 'react';
import { scaleLinear } from 'd3-scale';
import { axisRight } from 'd3-axis';
import { select } from 'd3-selection';
import './Legend.css';

const Legend = ({ yScale, colorScale }) => {
  const canvasRef = useRef(null);
  const axisRef = useRef(null);
  const width = 20;
  const height = 200;

  useEffect(() => {
    if (!canvasRef.current || !colorScale) return;
    const context = canvasRef.current.getContext('2d');
    const colorScaleDomain = colorScale.domain();
    const colorScaleY = scaleLinear().domain(colorScaleDomain).range([height, 0]);

    for (let i = 0; i < height; i++) {
      const y = colorScaleY.invert(i);
      context.fillStyle = colorScale(y);
      context.fillRect(0, i, width, 1);
    }
  }, [colorScale, height, width]);

  useEffect(() => {
    if (!axisRef.current || !yScale) return;
    const yAxisScale = yScale.copy().range([height, 0]);
    const yAxis = axisRight(yAxisScale).ticks(5);
    select(axisRef.current)
      .call(yAxis)
      .selectAll('text')
      .style('fill', 'white');
    select(axisRef.current)
      .selectAll('line, path')
      .style('stroke', 'white');
  }, [yScale, height]);

  return (
    <div className="legend-container">
      <canvas ref={canvasRef} width={width} height={height} />
      <svg ref={axisRef} width={50} height={height} />
    </div>
  );
};

export default Legend;
