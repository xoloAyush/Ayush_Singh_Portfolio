
varying vec2 vUv;
uniform float uScrollSpeed;

void main() {
    vec3 pos = position;

    float normalizeY = uv.y * 2.0 - 1.0;
    float curveFactor = 1.0 - normalizeY * normalizeY;

    pos.x += uScrollSpeed * curveFactor * 0.25;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    vUv = uv;
}