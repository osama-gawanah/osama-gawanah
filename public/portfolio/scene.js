import { Box3, Ray, Raycaster, Vector2, Vector3, createRoom, createTexture, createView } from "./room.js";

const words = {
  desktop: [["Frontend engineering."], ["Web experiences in motion."]],
  phone: [["Frontend", "engineering."], ["Web experiences", "in motion."]],
};
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smoothstep = (start, end, progress) => {
  const x = clamp((progress - start) / (end - start));
  return x * x * (3 - 2 * x);
};

export function mountScene(canvas, { images, name, onReady, onError, onMotion, onTexturesLoaded }) {
  // The room derives its eight opening sets from one fewer than its channel capacity.
  const room = createRoom(canvas, Math.max(images.length, 9));
  const view = createView(room, words);
  const brandTexture = room.parts.paintStrip(name);
  const textures = [brandTexture, room.parts.black];
  const loaded = new Set();
  let settled = 0;
  const pointer = new Vector2();
  const raycaster = new Raycaster();
  const ray = new Ray();
  const hit = new Vector3();
  const bounds = new Box3(new Vector3(-0.35, -0.02, -0.265), new Vector3(0.35, 0.6, 0.265));
  const light = new Vector3(0, -2.2, 0.8);
  const lightTarget = light.clone();

  let target = 0;
  let progress = 0;
  let channel = 0;
  let position = 0;
  let inspection = null;
  let hover = -1;
  let tracking = false;
  let lightIntensity = 0;
  let time = 0;
  let tuningStart = null;
  let previous = 0;
  let frame = 0;
  let rendered = false;
  let paused = false;
  let disposed = false;
  let repeatVisit = false;
  try { repeatVisit = sessionStorage.getItem("osama-room-seen") === "1"; } catch {}

  room.sets.forEach((set) => { set.stripU.uTex.value = brandTexture; });

  images.forEach((url, index) => {
    const image = new Image();
    const settle = () => { if (!disposed) onTexturesLoaded(++settled); };
    image.onerror = settle;
    image.onload = () => {
      if (disposed) return;
      const texture = createTexture(image, room.renderer);
      textures.push(texture);

      const colorSample = document.createElement("canvas");
      colorSample.width = colorSample.height = 4;
      const context = colorSample.getContext("2d", { willReadFrequently: true });
      context.drawImage(image, 0, 0, 4, 4);
      const pixels = context.getImageData(0, 0, 4, 4).data;
      const rgb = [0, 0, 0];
      for (let p = 0; p < pixels.length; p += 4) {
        for (let c = 0; c < 3; c++) rgb[c] += (pixels[p + c] / 255) ** 2.2 / 16;
      }
      const mean = new Vector3(...rgb);
      // Additional channels have a set in the row beyond the eight in the opening room.
      room.hero[index]?.setTexture(texture, mean);
      room.row[index].setTexture(texture, mean);
      loaded.add(index);
      settle();
    };
    image.src = url;
  });

  function pick(x, y) {
    const rect = canvas.getBoundingClientRect();
    if (!rendered || !rect.width || !rect.height) return -1;
    pointer.set((x - rect.left) / rect.width * 2 - 1, 1 - (y - rect.top) / rect.height * 2);
    raycaster.setFromCamera(pointer, room.camera);
    const sets = progress < 0.12 ? room.hero : progress > 0.9 ? room.row : [];
    let selected = -1;
    let distance = Infinity;
    sets.forEach((set, index) => {
      if (!set.group.visible || index >= images.length) return;
      if (ray.copy(raycaster.ray).applyMatrix4(set.inv).intersectBox(bounds, hit)) {
        const next = hit.applyMatrix4(set.group.matrixWorld).distanceTo(raycaster.ray.origin);
        if (next < distance) { distance = next; selected = index; }
      }
    });
    return selected;
  }

  function render(now) {
    try {
      const elapsed = previous ? Math.min((now - previous) / 1000, 0.35) : 0.016;
      const follow = 1 - Math.exp(-elapsed * 7);
      previous = now;
      time += elapsed;
      progress += (target - progress) * follow;
      position += (channel * view.layout.rowPitch - position) * (1 - Math.exp(-elapsed * 6.5));
      room.global.uTime.value = time;
      const showPointer = tracking && progress < 0.03 && !inspection;
      lightIntensity += (Number(showPointer) - lightIntensity) * follow;
      light.lerp(lightTarget, 1 - Math.exp(-elapsed * 12));
      room.pointer(light, lightIntensity);

      view.openWall(progress);
      const tuningTime = tuningStart === null ? 0 : time - tuningStart;
      for (const { site, order: [powerOrder, pictureOrder] } of view.layout.hero) {
        const set = room.hero[site];
        set.group.visible = site < images.length;
        set.power = repeatVisit ? 1 : clamp((tuningTime - 0.15 - powerOrder * 0.075) / 0.3);
        set.tuneTo = loaded.has(site) && (repeatVisit || tuningTime > 1.25 + pictureOrder * 0.27) ? 1 : 0;
        set.dim += ((!showPointer || hover < 0 || hover === site ? 1 : 0.42) - set.dim) * follow;
      }
      const rowPosition = position / view.layout.rowPitch;
      room.row.forEach((set, index) => {
        const distance = index - rowPosition;
        set.group.visible = index < images.length && progress > 0.3 && (progress < 0.9 || Math.abs(distance) <= 8);
        set.group.rotation.z = clamp(distance, -1, 1) * -0.17;
        set.power += (1 - set.power) * (1 - Math.exp(-elapsed * 9));
        set.tuneTo = loaded.has(index) && progress > 0.9 ? 1 : 0;
        const rowDim = index === channel ? 1 : 0.3;
        const dim = progress > 0.9 ? rowDim : 0.6 * smoothstep(0.42, 0.72, progress);
        set.dim += (dim - set.dim) * follow;
      });
      room.sets.forEach((set) => set.update(elapsed));

      view.fly(progress, position);
      if (inspection) {
        const set = inspection.inRow ? room.row[inspection.index] : room.hero[inspection.index];
        const direction = inspection.closing ? -1 : 1;
        inspection.progress = clamp(inspection.progress + direction * elapsed / (inspection.closing ? 0.95 : 1.15));
        const approach = (1 - Math.cos(Math.PI * inspection.progress)) / 2;
        const closeUp = set.front.clone().addScaledVector(set.normal, view.name === "phone" ? 1.35 : 0.85);
        view.camPos.lerp(closeUp, approach);
        view.camTgt.lerp(set.front, approach);
        if (inspection.closing && inspection.progress === 0) inspection = null;
      }
      view.aim();
      view.updateWords(progress);
      onMotion(progress, inspection !== null);
      if (now - lastResize > 1200) view.watchSpeed(elapsed, time);
      room.light(progress, channel);
      room.post.render();

      if (!rendered) {
        rendered = true;
        try { sessionStorage.setItem("osama-room-seen", "1"); } catch {}
        onReady();
      }
      if (!paused) frame = requestAnimationFrame(render);
    } catch (error) {
      dispose();
      onError(error);
    }
  }

  let lastResize = performance.now();
  function resize() {
    view.resize();
    lastResize = performance.now();
  }

  const onContextLost = (event) => {
    event.preventDefault();
    dispose();
    onError(new Error("WebGL context lost"));
  };

  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    canvas.removeEventListener("webglcontextlost", onContextLost);
    view.disposeWords();
    const resources = new Set([...textures, ...(room.post.targets ?? []), room.post.blurM, room.post.compM, room.post.quad.geometry]);
    room.scene.traverse((object) => {
      if (object.geometry) resources.add(object.geometry);
      if (object.material) resources.add(object.material);
    });
    resources.forEach((resource) => resource.dispose());
    room.renderer.dispose();
  }

  resize();
  document.fonts.load('500 220px "Portfolio Inter"').then(() => { if (!disposed) view.drawWords(); }, () => {});
  frame = requestAnimationFrame(render);
  window.addEventListener("resize", resize, { passive: true });
  canvas.addEventListener("webglcontextlost", onContextLost);

  return {
    pick,
    start() { tuningStart = time; },
    seek(value, index) { target = value; channel = index; },
    highlight(index, active) {
      hover = index;
      tracking = active;
      if (active && Math.abs(raycaster.ray.direction.y) > 0.0001) {
        const depth = (room.hero[index]?.front.y ?? -2) - 0.28;
        raycaster.ray.at((depth - raycaster.ray.origin.y) / raycaster.ray.direction.y, lightTarget);
      }
    },
    inspect(index) {
      if (index === null) {
        if (inspection) inspection.closing = true;
      } else {
        inspection = { index, inRow: progress > 0.9, closing: false, progress: 0 };
      }
    },
    pause(value) {
      if (paused === value || disposed) return;
      paused = value;
      if (paused) cancelAnimationFrame(frame);
      else { previous = 0; frame = requestAnimationFrame(render); }
    },
    dispose,
  };
}
