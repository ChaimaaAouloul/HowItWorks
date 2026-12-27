import { useEffect, useRef, useState } from "react";
import {
  CircleGeometry,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  Path,
  Scene,
  Shape,
  Vector3,
  WebGLRenderer,
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

function wheel(teeth: number, color: number) {
  const profile = new Shape();
  const radius = 6 * teeth;
  for (let i = 0; i < teeth; i++) {
    for (const [offset, depth] of [
      [-0.5, -12],
      [-0.31, -12],
      [-0.14, 10],
      [0.14, 10],
      [0.31, -12],
    ]) {
      const a = ((i + offset) * Math.PI * 2) / teeth;
      const x = (radius + depth) * Math.cos(a),
        y = (radius + depth) * Math.sin(a);
      if (i === 0 && offset === -0.5) profile.moveTo(x, y);
      else profile.lineTo(x, y);
    }
  }
  profile.closePath();
  const bore = new Path();
  bore.absarc(0, 0, 13, 0, Math.PI * 2, true);
  profile.holes.push(bore);
  if (teeth === 16)
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const hole = new Path();
      hole.absarc(59 * Math.cos(a), 59 * Math.sin(a), 14, 0, Math.PI * 2, true);
      profile.holes.push(hole);
    }
  const geometry = new ExtrudeGeometry(profile, {
    depth: 21,
    bevelThickness: 1,
    bevelSize: 1,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geometry.translate(0, 0, -10.5);
  const gear = new Mesh(
    geometry,
    new MeshStandardMaterial({ color, roughness: 0.55 }),
  );
  const dot = new Mesh(
    new CircleGeometry(4, 24),
    new MeshStandardMaterial({ color: 0xc72e12 }),
  );
  dot.position.set(0, radius * 0.68, 11.6);
  gear.add(dot);
  return gear;
}

function assemble(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  const scene = new Scene();
  const camera = new OrthographicCamera(-210, 210, 140, -140, 1, 1200);
  camera.position.set(40, 210, 540);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.minZoom = 0.6;
  controls.maxZoom = 2.4;
  controls.update();
  controls.saveState();
  scene.add(new HemisphereLight(0xffffff, 0xf1d5bd, 1.9));
  const light = new DirectionalLight(0xffffff, 2.3);
  light.position.set(-3, 6, 4);
  scene.add(light);
  const pair = new Group();
  pair.rotation.z = 0.25;
  scene.add(pair);
  const gears = [wheel(16, 0x9270f2), wheel(8, 0xfff9e9)];
  gears.forEach((gear, i) => {
    gear.position.x = i ? 112 : -32;
    const axle = new Mesh(
      new CylinderGeometry(12, 12, 112, 32),
      new MeshStandardMaterial({ color: 0x454458 }),
    );
    axle.rotation.x = Math.PI / 2;
    axle.position.x = gear.position.x;
    pair.add(axle, gear);
  });
  // Limit zoom using the projected bounds of the rotating wheels and shafts.
  function fitAssembly() {
    camera.updateMatrixWorld();
    const center = new Vector3();
    let zoom = camera.zoom;
    for (const part of pair.children) {
      if (!(part instanceof Mesh)) continue;
      const geometry = part.geometry;
      if (!geometry.boundingSphere) geometry.computeBoundingSphere();
      const { radius } = geometry.boundingSphere;
      part.getWorldPosition(center).applyMatrix4(camera.matrixWorldInverse);
      zoom = Math.min(
        zoom,
        (camera.right - 8) / (Math.abs(center.x) + radius),
        (camera.top - 8) / (Math.abs(center.y) + radius),
      );
    }
    camera.zoom = zoom;
    camera.updateProjectionMatrix();
  }

  function render() {
    renderer.render(scene, camera);
  }
  const resize = new ResizeObserver(() => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    render();
  });
  resize.observe(canvas);
  function updateView() {
    fitAssembly();
    render();
  }
  controls.addEventListener("change", updateView);
  return {
    reset() {
      gears.forEach((gear) => (gear.position.z = 0));
      // OrbitControls emits change before restoring the camera orientation.
      // Fit once the saved position, rotation and zoom are all in effect.
      controls.removeEventListener("change", updateView);
      controls.reset();
      controls.addEventListener("change", updateView);
      updateView();
    },
    draw(angle: number, separation: number) {
      gears[0].rotation.z = -angle;
      gears[1].rotation.z = Math.PI / 8 + angle * 2;
      if (gears[0].position.z !== separation) {
        gears.forEach((gear) => (gear.position.z = separation));
        fitAssembly();
      }
      render();
    },
    dispose() {
      resize.disconnect();
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof Mesh) {
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
export default function GearModel({ angle }: { angle: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const model = useRef<ReturnType<typeof assemble> | null>(null);
  const [gap, setGap] = useState(0);
  const [failed, fail] = useState(false);
  useEffect(() => {
    try {
      model.current = assemble(canvas.current!);
    } catch {
      fail(true);
    }
    return () => model.current?.dispose();
  }, []);
  useEffect(() => model.current?.draw(angle, gap), [angle, gap]);
  return failed ? (
    <p>This device could not start WebGL. Choose 2D diagram to view the gears.</p>
  ) : (
    <>
      <canvas
        ref={canvas}
        aria-label="Meshing gears in 3D. Drag to rotate, scroll to zoom."
      />
      <label className="parameter">
        Exploded view
        <input
          type="range"
          min="0"
          max="80"
          value={gap}
          onChange={(e) => setGap(+e.target.value)}
        />
      </label>
      <button
        onClick={() => {
          model.current?.reset();
          setGap(0);
        }}
      >
        Reset view
      </button>
    </>
  );
}
