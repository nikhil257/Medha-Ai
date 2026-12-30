import { AmbientLight, Box3, DirectionalLight, Group, MathUtils, PerspectiveCamera, PMREMGenerator, Scene, Vector3, WebGLRenderer } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const FROM = -45; // degrees: faces the viewer's left while the section is coming in
const MOUSE = 35; // degrees either side

export async function initPlatformModel(box) {
  const canvas = box.querySelector('canvas');
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new Scene();
  scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment()).texture;
  scene.environmentIntensity = 0.7;
  const key = new DirectionalLight(0xffffff, 1.2);
  key.position.set(1, 1, 2);
  scene.add(key, new AmbientLight(0xffffff, 0.3));

  const model = (await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(box.dataset.model)).scene;
  const bounds = new Box3().setFromObject(model);
  const size = bounds.getSize(new Vector3());
  model.position.sub(bounds.getCenter(new Vector3())); // turn around its own middle
  const pivot = new Group();
  pivot.add(model);
  scene.add(pivot);

  const camera = new PerspectiveCamera(20, 1, 0.01, 20);
  camera.position.z = (size.y * 1.04) / 2 / Math.tan(MathUtils.degToRad(10)) + size.z / 2;

  let stale = true;
  new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = box;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    stale = true;
  }).observe(box);

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pointer = 0; // -1 (left edge) to 1 (right edge)
  let progress = still ? 1 : 0;
  let angle = still ? 0 : FROM;

  if (!still) {
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse') pointer = (e.clientX / innerWidth) * 2 - 1;
    });
    ScrollTrigger.create({
      trigger: box,
      start: 'top bottom',
      end: 'center center',
      onUpdate: (self) => (progress = self.progress),
      onRefresh: (self) => (progress = self.progress),
    });
  }

  const draw = () => {
    const target = FROM * (1 - progress) + MOUSE * pointer * progress;
    if (!stale && Math.abs(target - angle) < 0.01) return;
    angle += (target - angle) * (still ? 1 : 0.08);
    pivot.rotation.y = MathUtils.degToRad(angle);
    renderer.render(scene, camera);
    stale = false;
  };

  new IntersectionObserver(([entry]) => {
    gsap.ticker[entry.isIntersecting ? 'add' : 'remove'](draw);
  }).observe(box);
}
