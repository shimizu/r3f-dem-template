import { useState, useEffect, useMemo } from 'react';
import { fromUrl } from 'geotiff';
import { scaleLinear, scaleSequential } from 'd3-scale';
import { interpolateViridis } from 'd3-scale-chromatic';
import { extent } from 'd3-array';

const CHART_SIZE = 50;

export const useGeoTiff = (url) => {
  const [surfaceData, setSurfaceData] = useState(null);
  const [scales, setScales] = useState(null);

  useEffect(() => {
    const loadGeoTiff = async () => {
      try {
        const tiff = await fromUrl(url);
        const image = await tiff.getImage();
        const width = image.getWidth();
        const height = image.getHeight();
        const [values] = await image.readRasters();
        const noDataValue = image.getGDALNoData();

        const validValues = values.filter(v => v !== noDataValue);
        const yDomain = extent(validValues);

        const processedValues = values.map(v => (v === noDataValue ? yDomain[0] : v));

        const aspectRatio = width / height;
        const chartWidth = aspectRatio >= 1 ? CHART_SIZE : CHART_SIZE * aspectRatio;
        const chartHeight = aspectRatio >= 1 ? CHART_SIZE / aspectRatio : CHART_SIZE;

        // GeoTIFFの地理的なバウンディングボックスを取得 [minX, minY, maxX, maxY]
        const bbox = image.getBoundingBox();

        const data = {
          width: chartWidth,
          height: chartHeight,
          widthSegments: width - 1,
          heightSegments: height - 1,
          values: processedValues,
          yDomain: yDomain,
          bbox: bbox,
          pixelWidth: width,
          pixelHeight: height,
        };
        setSurfaceData(data);

        // 経度・緯度からピクセル座標へのスケール
        const lonScale = scaleLinear().domain([bbox[0], bbox[2]]).range([0, data.widthSegments]);
        const latScale = scaleLinear().domain([bbox[3], bbox[1]]).range([0, data.heightSegments]);

        const newScales = {
          xScale: scaleLinear().domain([0, data.widthSegments]).range([-data.width / 2, data.width / 2]),
          yScale: scaleLinear().domain(data.yDomain).range([0, 5]),
          zScale: scaleLinear().domain([0, data.heightSegments]).range([-data.height / 2, data.height / 2]),
          lonScale,
          latScale,
          domain: {
            xMin: 0, xMax: data.widthSegments,
            yMin: data.yDomain[0], yMax: data.yDomain[1],
            zMin: 0, zMax: data.heightSegments,
          }
        };
        setScales(newScales);

      } catch (error) {
        console.error('Error loading GeoTIFF:', error);
      }
    };

    if (url) {
      loadGeoTiff();
    }
  }, [url]);

  const colorScale = useMemo(() => {
    if (!scales) return null;
    const domain = scales.yScale.domain();
    // 0以下: Viridis、0以上: 黄色→オレンジ
    const negativeScale = scaleLinear().domain([domain[0], 0]).range(['darkblue', 'skyblue']);
    const positiveScale = scaleLinear().domain([0, domain[1]]).range(['beige', 'orange']);

    const scale = (value) => value <= 0 ? negativeScale(value) : positiveScale(value);
    scale.domain = () => domain;
    return scale;
  }, [scales]);

  return { surfaceData, scales, colorScale };
};
