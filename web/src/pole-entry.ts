import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const MIN_FRAME_MS = 42; // ~24 fps
const MAX_DPR = 1.25;

function stripesTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d")!;
  const colors = ["#e0262b", "#f6f8fc", "#2b4fbf", "#f6f8fc"];
  const band = 64; // ancho de cada banda en la diagonal
  for (let i = -16; i < 24; i++) {
    g.fillStyle = colors[((i % 4) + 4) % 4];
    g.beginPath();
    g.moveTo(i * band, 0);
    g.lineTo(i * band + band, 0);
    g.lineTo(i * band + band - 512, 512);
    g.lineTo(i * band - 512, 512);
    g.closePath();
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 3);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function mount(root: HTMLElement) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
  } catch {
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
  root.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  camera.position.set(0, 0, 11.5);

  const light = new THREE.DirectionalLight(0xffffff, 1.4);
  light.position.set(3, 4, 6);
  scene.add(light);
  const red = new THREE.PointLight(0xff2a2a, 18, 14);
  red.position.set(-3.2, 0.5, 3);
  scene.add(red);
  const blue = new THREE.PointLight(0x3a63ff, 14, 14);
  blue.position.set(3.2, -1, 3);
  scene.add(blue);

  const group = new THREE.Group();
  scene.add(group);

  const tex = stripesTexture();
  const tube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 3.2, 36, 1, true),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.3, metalness: 0.05, envMapIntensity: 1.1 }),
  );
  group.add(tube);
  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.62, 3.3, 36, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.14, roughness: 0.06, metalness: 0, depthWrite: false }),
  );
  group.add(glass);

  const chrome = new THREE.MeshStandardMaterial({ color: 0xe8edf5, metalness: 1, roughness: 0.16 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xd9b25f, metalness: 1, roughness: 0.28 });
  function cap(sign: number) {
    const y = sign * 1.65;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.22, 32), chrome);
    base.position.y = y;
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.07, 32), gold);
    ring.position.y = y - sign * 0.04;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.6, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), chrome);
    dome.position.y = y + sign * 0.11;
    if (sign < 0) dome.rotation.x = Math.PI;
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 10), chrome);
    knob.position.y = y + sign * 0.72;
    group.add(base, ring, dome, knob);
  }
  cap(1);
  cap(-1);
  group.rotation.z = 0.1;

  let w = 1, h = 1;
  const resize = () => {
    w = Math.max(1, root.clientWidth);
    h = Math.max(1, root.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    draw();
  };

  let px = 0, py = 0;
  addEventListener("pointermove", (e) => { px = (e.clientX / innerWidth) * 2 - 1; py = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });

  function draw() {
    const r = root.getBoundingClientRect();
    const centre = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1..1 aprox.
    group.rotation.z = 0.1 + centre * 0.35;
    group.rotation.y = px * 0.35;
    group.rotation.x = py * 0.08;
    renderer.render(scene, camera);
  }

  let visible = false, raf = 0, last = performance.now();
  const frame = (now: number) => {
    raf = 0;
    if (!visible) return;
    raf = requestAnimationFrame(frame);
    const dt = now - last;
    if (dt < MIN_FRAME_MS) return;
    last = now;
    tex.offset.y -= Math.min(dt, 100) * 0.00016;
    draw();
  };
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !reduced && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    if (visible && reduced) draw();
  }, { rootMargin: "100px" });
  io.observe(root);
  new ResizeObserver(resize).observe(root);
  resize();
}

const el = document.getElementById("pole3d-root");
if (el) {
  // arranca solo cuando el bloque se acerca a la pantalla
  const start = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { start.disconnect(); mount(el); }
  }, { rootMargin: "400px" });
  start.observe(el);
}
