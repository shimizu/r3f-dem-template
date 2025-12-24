attribute vec3 color;
attribute float rawElevation;

varying vec3 vColor;
varying float vElevation;

void main() {
  vColor = color;
  vElevation = rawElevation;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}