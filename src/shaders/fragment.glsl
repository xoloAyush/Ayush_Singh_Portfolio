varying vec2 vUv;
uniform sampler2D uTexture;
uniform float uPlaneAspect;
uniform float uImageAspect;

void main() {
    vec2 uv = vUv;
    float r = uPlaneAspect / uImageAspect;

    if (r < 1.0) {
        uv.x = (uv.x - 0.5) * r + 0.5;
    } else {
        uv.y = (uv.y - 0.5) / r + 0.5;
    }

    gl_FragColor = texture2D(uTexture, uv);
}