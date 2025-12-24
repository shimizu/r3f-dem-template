varying vec3 vColor;
varying float vElevation; // Real elevation in meters

uniform vec3 uOverrideColor;
uniform float uBlend;
uniform float uContourInterval;
uniform vec3 uContourColor;

void main() {
  // --- Base Color ---
  vec3 baseColor = mix(vColor, uOverrideColor, uBlend);

  // --- Contour Line ---
  float thickness = 1.5; // Line thickness in meters
  float antiAlias = 1.5; // Smoothing range in meters

  // Calculate the distance to the nearest contour line
  float distanceToContour = mod(vElevation, uContourInterval);
  distanceToContour = min(distanceToContour, uContourInterval - distanceToContour);

  // Use smoothstep for anti-aliasing the line
  float lineFactor = 1.0 - smoothstep(thickness - antiAlias, thickness + antiAlias, distanceToContour);

  // Mix the base color with the contour color for the line
  vec3 finalColor = mix(baseColor, uContourColor, lineFactor);

  gl_FragColor = vec4(finalColor, 1.0);
}