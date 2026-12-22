import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export function latLngToVector3(lat, lng, radius = 1.52) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function createProceduralEarthTexture(isLight) {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  if (isLight) {
    oceanGrad.addColorStop(0, '#1D495E');
    oceanGrad.addColorStop(0.5, '#123A4E');
    oceanGrad.addColorStop(1, '#1D495E');
  } else {
    oceanGrad.addColorStop(0, '#0C2533');
    oceanGrad.addColorStop(0.5, '#071B26');
    oceanGrad.addColorStop(1, '#0C2533');
  }
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = isLight ? 'rgba(130, 195, 220, 0.16)' : 'rgba(88, 166, 194, 0.14)';
  ctx.lineWidth = 1;
  for (let lng = -150; lng <= 180; lng += 30) {
    const x = ((lng + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(88, 166, 194, 0.28)';
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();

  const drawPoly = (coords, fill, stroke) => {
    ctx.beginPath();
    coords.forEach(([lat, lng], idx) => {
      const x = ((lng + 180) / 360) * width;
      const y = ((90 - lat) / 180) * height;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.4;
    ctx.stroke();
  };

  const landFill = isLight ? '#2F6F62' : '#1E4644';
  const landStroke = isLight ? '#5EB09C' : '#3E7A74';
  const iceFill = isLight ? '#B8D4DE' : '#6A8F9E';
  const iceStroke = isLight ? '#DFEFF5' : '#96BAC7';

  drawPoly([
    [70, -165], [72, -130], [68, -95], [60, -65], [46, -60], [32, -80],
    [25, -82], [20, -97], [10, -83], [15, -93], [24, -110], [34, -120],
    [50, -128], [60, -145], [65, -165]
  ], landFill, landStroke);

  drawPoly([
    [11, -74], [8, -60], [-5, -35], [-22, -41], [-38, -57], [-54, -68],
    [-46, -75], [-18, -71], [-5, -81], [5, -77]
  ], landFill, landStroke);

  drawPoly([
    [36, -9], [44, -9], [51, 2], [60, 5], [70, 22], [70, 60], [72, 110],
    [66, 170], [52, 140], [38, 128], [22, 114], [10, 105], [8, 77],
    [22, 68], [25, 55], [14, 44], [30, 33], [36, 28], [41, 16], [44, 5]
  ], landFill, landStroke);

  drawPoly([
    [35, -6], [32, 11], [31, 32], [12, 44], [10, 51], [-12, 40],
    [-34, 20], [-25, 14], [-5, 11], [5, 2], [14, -17], [28, -13]
  ], landFill, landStroke);

  drawPoly([
    [-12, 131], [-15, 145], [-28, 153], [-38, 145], [-34, 115], [-21, 114]
  ], landFill, landStroke);

  drawPoly([
    [82, -52], [81, -18], [70, -22], [60, -44], [68, -54], [76, -68]
  ], iceFill, iceStroke);

  drawPoly([
    [-66, -180], [-72, -120], [-65, -60], [-70, 0], [-67, 70],
    [-66, 140], [-70, 180], [-90, 180], [-90, -180]
  ], iceFill, iceStroke);

  drawPoly([[-13, 49], [-16, 50], [-25, 47], [-25, 44], [-16, 44]], '#2D6B5E', '#58B69B');
  drawPoly([[66.5, -24], [66.3, -14], [63.5, -14], [63.8, -23]], '#395C6E', '#7DB4CE');
  drawPoly([[44, 145], [35, 140], [31, 130], [38, 138]], landFill, landStroke);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createGlobeScene({ container, islands, specialRegions = [], isLight, onMarkersUpdate }) {
  const scene = new THREE.Scene();

  const width = container.clientWidth || 560;
  const height = container.clientHeight || 460;

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(0.3, 1.0, 4.15);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.setClearColor(0x000000, 0);
  container.innerHTML = '';
  container.appendChild(renderer.domElement);
  renderer.domElement.className = 'pangea-canvas w-full h-full block';

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 2.4;
  controls.maxDistance = 5.8;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.45;

  const ambientLight = new THREE.AmbientLight(0xffffff, isLight ? 1.15 : 0.85);
  scene.add(ambientLight);

  const sunLight = new THREE.DirectionalLight(0xd9f2ff, isLight ? 1.3 : 1.15);
  sunLight.position.set(5, 3, 4);
  scene.add(sunLight);

  const rimLight = new THREE.DirectionalLight(0x47b897, 0.45);
  rimLight.position.set(-4, -2, -3);
  scene.add(rimLight);

  const radius = 1.5;
  const earthGeo = new THREE.SphereGeometry(radius, 64, 48);
  const earthTex = createProceduralEarthTexture(isLight);
  const earthMat = new THREE.MeshStandardMaterial({
    map: earthTex,
    roughness: 0.78,
    metalness: 0.08
  });
  const earthMesh = new THREE.Mesh(earthGeo, earthMat);
  scene.add(earthMesh);

  const atmoGeo = new THREE.SphereGeometry(radius * 1.06, 48, 36);
  const atmoMat = new THREE.MeshBasicMaterial({
    color: isLight ? 0x2f87a8 : 0x58a6c2,
    transparent: true,
    opacity: isLight ? 0.14 : 0.16,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending
  });
  const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
  scene.add(atmoMesh);

  const starCount = 420;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    const r = 12 + (i % 7) * 1.8;
    const theta = (i * 2.39996) % (Math.PI * 2);
    const phi = Math.acos(1 - (2 * (i + 0.5)) / starCount);
    starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = r * Math.cos(phi);
    starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({
    color: isLight ? 0x607480 : 0x9ba8ab,
    size: 0.05,
    transparent: true,
    opacity: isLight ? 0.35 : 0.55
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  const pinGroup = new THREE.Group();
  scene.add(pinGroup);
  const pinMeshes = [];
  const pinGeo = new THREE.SphereGeometry(0.028, 12, 12);
  const ringGeo = new THREE.RingGeometry(0.036, 0.052, 20);

  let currentIslands = islands;
  let currentSpecials = specialRegions;
  let pinMaterials = [];
  let specialExtraGeos = [];

  const rebuildPins = (list, specials) => {
    while (pinGroup.children.length > 0) {
      pinGroup.remove(pinGroup.children[0]);
    }
    pinMaterials.forEach((m) => m.dispose());
    pinMaterials = [];
    specialExtraGeos.forEach((g) => g.dispose());
    specialExtraGeos = [];
    pinMeshes.length = 0;

    list.forEach((isl) => {
      const pos = latLngToVector3(isl.coordinates.lat, isl.coordinates.lng, radius + 0.015);
      const colorHex = isl.biome === 'volcanic' ? 0xd9a44e : isl.biome === 'arctic' ? 0x9ad1ea : 0x47b897;
      const dotMat = new THREE.MeshBasicMaterial({ color: colorHex });
      const ringMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6
      });
      pinMaterials.push(dotMat, ringMat);

      const dot = new THREE.Mesh(pinGeo, dotMat);
      dot.position.copy(pos);
      pinGroup.add(dot);

      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos.clone().multiplyScalar(1.005));
      ring.lookAt(pos.clone().multiplyScalar(2));
      pinGroup.add(ring);

      pinMeshes.push({ id: isl.id, kind: 'island', worldPos: pos, item: isl });
    });

    (specials || []).forEach((reg) => {
      const pos = latLngToVector3(reg.coordinates.lat, reg.coordinates.lng, radius + 0.02);
      const isBermuda = reg.id === 'bermuda-triangle';
      const colorHex = isBermuda ? 0x58a6c2 : 0x47b897;

      if (isBermuda && reg.triangleVertices?.length === 3) {
        const pts = reg.triangleVertices.map((v) => latLngToVector3(v.lat, v.lng, radius + 0.022));
        pts.push(pts[0].clone());
        const triLineGeo = new THREE.BufferGeometry().setFromPoints(pts);
        const triLineMat = new THREE.LineBasicMaterial({ color: 0x58a6c2, transparent: true, opacity: 0.9 });
        specialExtraGeos.push(triLineGeo);
        pinMaterials.push(triLineMat);
        pinGroup.add(new THREE.Line(triLineGeo, triLineMat));
      } else {
        const basinGeo = new THREE.RingGeometry(0.08, 0.12, 28);
        const basinMat = new THREE.MeshBasicMaterial({
          color: 0x47b897,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.65
        });
        specialExtraGeos.push(basinGeo);
        pinMaterials.push(basinMat);
        const basinRing = new THREE.Mesh(basinGeo, basinMat);
        basinRing.position.copy(pos.clone().multiplyScalar(1.004));
        basinRing.lookAt(pos.clone().multiplyScalar(2));
        pinGroup.add(basinRing);
      }

      const dotMat = new THREE.MeshBasicMaterial({ color: colorHex });
      pinMaterials.push(dotMat);
      const dot = new THREE.Mesh(pinGeo, dotMat);
      dot.position.copy(pos);
      dot.scale.setScalar(1.25);
      pinGroup.add(dot);

      pinMeshes.push({ id: reg.id, kind: 'special', worldPos: pos, item: reg });
    });
  };

  rebuildPins(currentIslands, currentSpecials);

  let targetCamPos = null;
  let resumeAutoRotateTimer = null;

  const onControlStart = () => {
    targetCamPos = null;
    controls.autoRotate = false;
    if (resumeAutoRotateTimer) clearTimeout(resumeAutoRotateTimer);
  };
  const onControlEnd = () => {
    if (resumeAutoRotateTimer) clearTimeout(resumeAutoRotateTimer);
    resumeAutoRotateTimer = setTimeout(() => {
      controls.autoRotate = true;
    }, 6000);
  };
  controls.addEventListener('start', onControlStart);
  controls.addEventListener('end', onControlEnd);

  const focusIsland = (island) => {
    if (!island?.coordinates) return;
    const dir = latLngToVector3(island.coordinates.lat, island.coordinates.lng, 1).normalize();
    const dist = Math.min(Math.max(camera.position.length(), 3.2), 3.9);
    targetCamPos = dir.multiplyScalar(dist);
    controls.autoRotate = false;
    if (resumeAutoRotateTimer) clearTimeout(resumeAutoRotateTimer);
  };

  const resizeObserver = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  resizeObserver.observe(container);

  let frameId = 0;
  const projVec = new THREE.Vector3();
  const camDir = new THREE.Vector3();

  const animate = () => {
    frameId = requestAnimationFrame(animate);

    if (targetCamPos) {
      camera.position.lerp(targetCamPos, 0.07);
      if (camera.position.distanceTo(targetCamPos) < 0.04) {
        targetCamPos = null;
      }
    }

    controls.update();
    renderer.render(scene, camera);

    if (onMarkersUpdate) {
      const w = container.clientWidth || width;
      const h = container.clientHeight || height;
      camDir.copy(camera.position).normalize();
      const projected = pinMeshes.map(({ id, kind, worldPos }) => {
        const dot = worldPos.clone().normalize().dot(camDir);
        const visible = dot > 0.08;
        projVec.copy(worldPos).project(camera);
        return {
          id,
          kind,
          x: (projVec.x * 0.5 + 0.5) * w,
          y: (-projVec.y * 0.5 + 0.5) * h,
          visible
        };
      });
      onMarkersUpdate(projected);
    }
  };
  animate();

  return {
    focusIsland,
    updateIslands(nextList, nextSpecials) {
      currentIslands = nextList;
      if (nextSpecials) currentSpecials = nextSpecials;
      rebuildPins(currentIslands, currentSpecials);
    },
    dispose() {
      cancelAnimationFrame(frameId);
      if (resumeAutoRotateTimer) clearTimeout(resumeAutoRotateTimer);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      controls.dispose();
      earthGeo.dispose();
      earthTex.dispose();
      earthMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      pinGeo.dispose();
      ringGeo.dispose();
      specialExtraGeos.forEach((g) => g.dispose());
      pinMaterials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    }
  };
}
