import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export type SceneName = 'gym' | 'walk' | 'ride' | 'summit';
type Parent = T.Object3D;
const black = 0x162035,
  orange = 0xff932e,
  cream = 0xffedd4,
  skin = 0xb9663d,
  hair = 0x181523;
const steel = 0x8799ae,
  navy = 0x263353;

// Shared materials and primitive meshes for a small, low-poly travel diorama.
export function makeScene(canvas: HTMLCanvasElement, kind: SceneName) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.65));
  const scene = new T.Scene();
  const world = new T.Group();
  scene.add(world);
  const camera = new T.OrthographicCamera(-2, 2, 2, -2, 0.1, 45);
  const gym = kind === 'gym',
    riding = kind === 'ride',
    walking = kind === 'walk',
    peak = kind === 'summit';
  const height = gym ? 1.93 : riding ? 1.48 : 1.52;
  camera.position.set(0, height + (walking ? 0.65 : 3), 12);
  camera.lookAt(0, height, 0);
  scene.add(new T.HemisphereLight(0xfff4de, 0xa4aade, 1.7));
  const sun = new T.DirectionalLight(0xffe7bc, 2.4);
  sun.position.set(4, 7, 5);
  const rim = new T.DirectionalLight(0x8ccdff, 3.5);
  rim.position.set(-3, 4, -4);
  scene.add(sun, rim);

  const materials = new Map<number, T.MeshStandardMaterial>();
  const sphere = new T.SphereGeometry(1, 16, 12);
  function place<O extends Parent>(parent: Parent, obj: O, x: number, y: number, z: number) {
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  }
  function group(parent: Parent, x = 0, y = 0, z = 0) {
    return place(parent, new T.Group(), x, y, z);
  }
  function mesh(parent: Parent, geo: T.BufferGeometry, color: number, x: number, y: number, z: number) {
    if (!materials.has(color))
      materials.set(
        color,
        new T.MeshStandardMaterial({
          color,
          roughness: 0.74,
          metalness: color === steel ? 0.4 : 0,
        })
      );
    return place(parent, new T.Mesh(geo, materials.get(color)), x, y, z);
  }
  function box(
    parent: Parent,
    color: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0.05
  ) {
    return mesh(parent, new RoundedBoxGeometry(w, h, d, 2, r), color, x, y, z);
  }
  function oval(
    parent: Parent,
    color: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number
  ) {
    const m = mesh(parent, sphere, color, x, y, z);
    m.scale.set(w, h, d);
    return m;
  }
  function drum(
    parent: Parent,
    color: number,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    side = false
  ) {
    const m = mesh(parent, new T.CylinderGeometry(r, r, h, 24), color, x, y, z);
    if (side) m.rotation.z = Math.PI / 2;
    return m;
  }
  function limb(parent: Parent, color: number, a: T.Vector3, b: T.Vector3, r: number) {
    const m = mesh(parent, new T.CylinderGeometry(r, r * 1.05, 1, 12), color, 0, 0, 0);
    const delta = new T.Vector3(),
      axis = new T.Vector3(0, 1, 0);
    const update = () => {
      delta.subVectors(b, a);
      m.position.lerpVectors(a, b, 0.5);
      m.scale.y = delta.length();
      m.quaternion.setFromUnitVectors(axis, delta.normalize());
    };
    update();
    return update;
  }
  function fir(x: number, z: number, scale: number) {
    const tree = group(world, x, 0, z);
    tree.scale.setScalar(scale);
    drum(tree, 0x593b33, 0, 0.36, 0, 0.09, 0.72);
    [0x184448, 0x205752, 0x387273].forEach((color, i) => {
      mesh(tree, new T.ConeGeometry(0.55 - 0.08 * i, 1, 8), peak ? 0xc1d4e0 : color, 0, 0.84 + i * 0.39, 0);
    });
  }
  if (!walking) {
    const size = riding ? 2.25 : 1.9;
    drum(world, black, 0, -0.16, 0, size, 0.31);
    drum(world, 0xc57e42, 0, -0.075, 0, size + 0.009, 0.032);
    drum(world, peak ? 0xcbd9e8 : 0x3e536a, 0, 0, 0, size, 0.07);
    if (!peak) {
      fir(-1.15, -0.8, 0.93);
      fir(-0.68, -1.35, 1.16);
      fir(1.15, -1, 0.72);
    }
    if (riding) {
      box(world, navy, 0, 0.05, 0, 1.54, 0.04, 4.14);
      for (const z of [-1.65, -0.85, 0, 0.85, 1.65]) box(world, cream, 0.62, 0.08, z, 0.05, 0.02, 0.37);
    }
    if (gym) {
      for (const x of [-1.32, 1.32]) {
        drum(world, steel, x, 1.12, -0.44, 0.055, 2.26);
        box(world, black, x, 0.09, -0.44, 0.27, 0.13, 1.3);
        drum(world, orange, x, 2.2, -0.44, 0.087, 0.18);
      }
    }
  }
  const root = group(world, 0, riding ? 1.24 : 1.16, riding ? -0.46 : 0);
  const tee = gym ? 0x20305b : riding ? 0xf1e1ca : 0x738174;
  box(root, tee, 0, 0.48, 0, 0.86, 0.99, 0.55, 0.2);
  if (gym) box(root, 0xa34c33, 0, 0.72, 0.25, 0.73, 0.072, 0.04);
  if (walking || peak) {
    box(root, black, 0, 0.43, -0.39, 0.72, 0.92, 0.36, 0.1);
    box(root, orange, 0.23, 0.42, -0.58, 0.065, 0.78, 0.03);
    oval(root, tee, 0, 0.91, -0.18, 0.51, 0.22, 0.37);
  }
  const head = group(root, 0, 1.39, 0.035);
  drum(root, skin, 0, 0.99, 0, 0.16, 0.32);
  box(head, skin, 0, 0, 0, 0.84, 0.92, 0.8, 0.32);
  oval(head, hair, 0, -0.236, 0, 0.416, 0.26, 0.356);
  oval(head, skin, 0, -0.131, 0.206, 0.367, 0.26, 0.208);
  oval(head, skin, 0, -0.107, 0.406, 0.069, 0.061, 0.066);
  for (const dir of [-1, 1]) {
    oval(head, skin, dir * 0.413, -0.057, 0, 0.072, 0.116, 0.091);
    oval(head, black, dir * 0.175, 0.017, 0.392, 0.041, 0.062, 0.021);
    box(head, hair, dir * 0.171, 0.131, 0.39, 0.146, 0.034, 0.036).rotation.z = dir * 0.09;
  }
  const smile = new T.TorusGeometry(0.106, 0.014, 5, 16, Math.PI * 0.76);
  mesh(head, smile, cream, 0, -0.138, 0.411).rotation.z = Math.PI * 1.12;
  oval(head, hair, 0, 0.21, -0.1, 0.48, 0.39, 0.44);
  for (let i = 0; i < 6; i++) {
    const tuft = oval(
      head,
      hair,
      0.125 * i - 0.33,
      0.38 + Math.sin(i * 0.65) * 0.084,
      0.19,
      0.176,
      0.18,
      0.268
    );
    tuft.rotation.z = -0.54;
  }
  if (walking) {
    mesh(head, new T.TorusGeometry(0.548, 0.05, 6, 22, Math.PI), orange, 0, 0.042, 0);
    for (const dir of [-1, 1]) {
      drum(head, black, dir * 0.474, -0.016, 0, 0.173, 0.18, true);
      drum(head, orange, dir * 0.56, -0.016, 0, 0.133, 0.04, true);
    }
  }

  // Press in front of the face before settling the bar over the shoulders.
  const reachZ = (lift: number) => 0.54 - 0.36 * Math.max(0, (lift - 0.81) / 0.19) ** 2;
  const moveLegs: ((phase: number) => void)[] = [];
  const reach: ((lift: number) => void)[] = [];
  const bar = group(root);
  if (gym) {
    drum(bar, steel, 0, 0, 0, 0.047, 3.54, true);
    for (const d of [-1, 1]) {
      drum(bar, black, 1.22 * d, 0, 0, 0.411, 0.16, true);
      drum(bar, 0x354462, 1.39 * d, 0, 0, 0.36, 0.14, true);
      drum(bar, orange, 1.48 * d, 0, 0, 0.231, 0.05, true);
      drum(bar, steel, 1.52 * d, 0, 0, 0.125, 0.06, true);
    }
  }
  for (const d of [-1, 1]) {
    const leg = group(root, d * 0.199, 0, 0);
    const calf = group(leg, 0, -0.51, 0);
    const pants = walking ? 0x49688c : black;
    box(leg, pants, 0, -0.2, 0, 0.354, 0.67, 0.414, 0.14);
    box(calf, pants, 0, -0.21, 0, 0.295, 0.57, 0.34, 0.12);
    box(calf, cream, 0, -0.494, 0.074, 0.324, 0.196, 0.533, 0.085);
    box(calf, steel, 0, -0.56, 0.079, 0.33, 0.075, 0.54, 0.035);
    const arm = group(root, d * 0.435, 0.77, 0);
    if (gym || riding) {
      const a = new T.Vector3(0, 0, 0),
        b = new T.Vector3(),
        c = new T.Vector3();
      const upper = limb(arm, tee, a, b, 0.137);
      const fore = limb(arm, skin, b, c, 0.099);
      const elbow = oval(arm, tee, 0, 0, 0, 0.137, 0.141, 0.137);
      const hand = oval(arm, skin, 0, 0, 0, 0.132, 0.13, 0.116);
      reach.push((lift) => {
        b.set(d * (0.31 - 0.18 * lift), -0.38 + 0.89 * lift, 0.222);
        c.set(d * 0.294, 0.17 + 1.07 * lift, reachZ(lift));
        if (riding) {
          b.set(0.142 * d, -0.298, 0.39);
          c.set(0.124 * d, -0.133, 1.01);
        }
        upper();
        fore();
        elbow.position.copy(b);
        hand.position.copy(c);
      });
    } else {
      box(arm, tee, d * 0.06, -0.33, 0.025, 0.23, 0.79, 0.31, 0.105);
      oval(arm, skin, d * 0.06, -0.719, 0.067, 0.116, 0.148, 0.123);
    }
    if (riding) {
      leg.rotation.x = -1.56;
      calf.rotation.x = 1.48;
      leg.position.x = d * 0.31;
      leg.scale.y = 1.075;
      calf.scale.y = 1.28;
    }
    if (walking)
      moveLegs.push((phase) => {
        const step = Math.sin(phase) * d;
        leg.rotation.x = step * 0.47 - 0.17;
        calf.rotation.x = Math.max(0.07, Math.cos(phase) * d * 0.76 + 0.18);
        arm.rotation.x = -step * 0.54 - 0.05;
        arm.rotation.z = 0.14 * d;
      });
  }

  const wheels: T.Group[] = [];
  if (riding) {
    for (const z of [-1.02, 1.075]) {
      const wheel = group(world, 0, 0.503, z);
      wheels.push(wheel);
      drum(wheel, 0x0f1626, 0, 0, 0, 0.43, 0.255, true);
      drum(wheel, steel, 0, 0, 0, 0.29, 0.269, true);
      drum(wheel, black, 0, 0, 0, 0.228, 0.28, true);
      for (let i = 0; i < 4; i++) box(wheel, steel, 0, 0, 0, 0.299, 0.42, 0.046).rotation.x = i * 0.785;
    }
    box(world, black, 0, 0.48, 0.15, 0.77, 0.162, 1.55);
    box(world, 0x242e42, 0, 0.86, -0.764, 0.94, 0.62, 1.48, 0.24);
    box(world, 0x121423, 0, 1.163, -0.692, 0.97, 0.196, 1.49, 0.092);
    box(world, 0xef5338, 0, 0.923, -1.474, 0.574, 0.164, 0.109);
    box(world, navy, 0, 1.197, 0.915, 0.86, 1.3, 0.371, 0.176).rotation.x = -0.23;
    oval(world, navy, 0, 0.948, 1.15, 0.248, 0.18, 0.482);
    box(world, black, 0, 1.832, 0.767, 0.769, 0.467, 0.48, 0.165);
    box(world, 0xffe498, 0, 1.844, 0.97, 0.58, 0.26, 0.19, 0.083);
    drum(world, black, 0, 1.856, 0.593, 0.056, 1.39, true);
    for (const d of [-1, 1]) {
      box(world, orange, d * 0.311, 1.27, 1.116, 0.095, 0.319, 0.05).rotation.x = -0.23;
      box(world, steel, d * 0.32, 0.77, 1.02, 0.058, 0.62, 0.078).rotation.x = -0.13;
      box(world, steel, d * 0.471, 2.05, 0.792, 0.038, 0.453, 0.04).rotation.z = -0.4 * d;
      oval(world, black, d * 0.583, 2.275, 0.808, 0.178, 0.128, 0.079);
    }
  }
  const yaw = { gym: -0.31, ride: -0.87, walk: 1.25, summit: 2.87 }[kind];
  const viewHeight = { gym: 4.51, ride: 4.66, walk: 3.34, summit: 4.28 }[kind];
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    const half = viewHeight / 2;
    camera.left = (-half * w) / h;
    camera.right = -camera.left;
    camera.top = half;
    camera.bottom = -half;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  function draw(time: number, turn: number, action: number, moving: boolean) {
    world.rotation.y = yaw + turn + (moving && !walking ? Math.sin(time * 0.68) * 0.12 : 0);
    const phase = time * 5.3;
    const lift = gym ? (1 - Math.cos(action * Math.PI * 2)) / 2 : 0;
    bar.position.set(0, 0.94 + lift * 1.07, reachZ(lift));
    for (const update of reach) update(lift);
    for (const update of moveLegs) update(phase);
    if (walking) root.position.y = 1.07 + 0.044 * Math.cos(phase * 2);
    if (riding) {
      root.position.y = 1.24 + Math.sin(time * 4) * 0.016;
      wheels.forEach((w) => {
        w.rotation.x = time * 2;
      });
    }
    head.rotation.y = peak ? 0 : Math.sin(time * 0.99) * 0.12;
    head.rotation.x = Math.cos(time * 1.63) * 0.035;
    renderer.render(scene, camera);
  }
  return {
    resize,
    draw,
    dispose() {
      const geometries = new Set<T.BufferGeometry>();
      scene.traverse((node) => {
        if (node instanceof T.Mesh) geometries.add(node.geometry);
      });
      for (const item of geometries) item.dispose();
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    },
  };
}
