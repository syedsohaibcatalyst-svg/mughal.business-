import { MathUtils, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, Scene, SRGBColorSpace, Texture, WebGLRenderer } from 'three';

// Photo relief projected back through the neutral camera, so the original
// composition is intact at rest. Soft depth fields separate sky, facade and site.
export function createHeroCamera(host: HTMLElement, photo: HTMLImageElement, onFailure: () => void) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
  const gl = renderer.getContext();
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 740 ? 1 : 1.35));
  renderer.setClearColor(0, 0);
  const canvas = renderer.domElement;
  canvas.className = 'hero-webgl-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  host.append(canvas);

  const camera = new PerspectiveCamera(39, 1, .1, 40);
  const scene = new Scene();
  const texture = new Texture(photo);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  const geometry = new PlaneGeometry(2, 2, 72, 48);
  const material = new MeshBasicMaterial({ map: texture });
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  const distance = 6;
  const tan = Math.tan(MathUtils.degToRad(camera.fov / 2));
  const uv = geometry.attributes.uv;
  const vertices = geometry.attributes.position;
  let x = 0, y = 0, progress = 0, px = 0, py = 0;
  let frame = 0;
  let painted = false;
  let size = { width: 0, height: 0 };
  const pixel = new Uint8Array(4);
  // Check the presented buffer after initialization and resize. A clear buffer
  // or a flat texture-upload placeholder must never cover the HTML photograph.
  const hasPhotograph = () => {
    let low = Infinity, high = -Infinity;
    for (const v of [.2, .5, .8]) {
      for (const u of [.25, .5, .75]) {
        gl.readPixels(Math.floor(canvas.width * u), Math.floor(canvas.height * v), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
        if (pixel[3] < 250) return false;
        const tone = pixel[0] + pixel[1] + pixel[2];
        low = Math.min(low, tone);
        high = Math.max(high, tone);
      }
    }
    return high - low > 12 && gl.getError() === gl.NO_ERROR;
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
  const resize = () => {
    const width = host.clientWidth, height = host.clientHeight;
    if (!width || !height || (width === size.width && height === size.height)) return;
    size = { width, height };
    painted = false;
    delete host.dataset.heroWebgl;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const aspect = photo.naturalWidth / photo.naturalHeight;
    const imageHeight = Math.max(distance * tan, distance * tan * camera.aspect / aspect) * 1.09;
    for (let i = 0; i < uv.count; i++) {
      const u = uv.getX(i), v = uv.getY(i);
      const foreground = 1 - MathUtils.smoothstep(v, .04, .47);
      const facade = Math.exp(-(((u - .51) / .23) ** 2 + ((v - .52) / .32) ** 2));
      const z = foreground * .72 + facade * .61;
      const projection = 1 - z / distance;
      vertices.setXYZ(i, (u * 2 - 1) * imageHeight * aspect * projection, (v * 2 - 1) * imageHeight * projection, z);
    }
    vertices.needsUpdate = true;
    schedule();
  };
  function draw() {
    frame = 0;
    if (!size.width || !size.height) return;
    if (gl.isContextLost()) { onFailure(); return; }
    px = MathUtils.lerp(px, x, .12);
    py = MathUtils.lerp(py, y, .12);
    const z = distance - progress * .38;
    camera.position.set(px * .44 + progress * .19, py * .32 - progress * .12, z);
    camera.lookAt(camera.position.x * .74, camera.position.y * .78, 0);
    try {
      renderer.render(scene, camera);
      if (!painted) {
        if (!hasPhotograph()) { onFailure(); return; }
        painted = true;
        host.dataset.heroWebgl = 'ready';
      }
    } catch {
      onFailure();
      return;
    }
    if (Math.abs(px - x) + Math.abs(py - y) > .002) schedule();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  return {
    update(nextX: number, nextY: number, nextProgress: number) {
      x = nextX; y = nextY; progress = nextProgress; schedule();
    },
    dispose() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      delete host.dataset.heroWebgl;
      canvas.remove();
      geometry.dispose(); material.dispose(); texture.dispose(); renderer.dispose();
    },
  };
}
