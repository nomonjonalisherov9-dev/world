import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { fbm2D, createSeededRandom } from '../utils/noise';

function createMeetingOfWatersTexture() {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  for (let x = 0; x < w; x += 2) {
    const t = x / w;
    const blend = Math.max(0, (t - 0.52) / 0.48);
    const grad = ctx.createLinearGradient(x, 0, x, h);
    const topR = Math.round(30 + blend * (102 - 30));
    const topG = Math.round(34 + blend * (86 - 34));
    const topB = Math.round(41 + blend * (62 - 41));
    const botR = Math.round(173 + blend * (108 - 173));
    const botG = Math.round(130 + blend * (90 - 130));
    const botB = Math.round(75 + blend * (64 - 75));

    const split = 0.48 + Math.sin(t * 14) * 0.04;
    grad.addColorStop(0, `rgb(${topR},${topG},${topB})`);
    grad.addColorStop(Math.max(0.05, split - 0.06 - blend * 0.2), `rgb(${topR},${topG},${topB})`);
    grad.addColorStop(Math.min(0.95, split + 0.06 + blend * 0.2), `rgb(${botR},${botG},${botB})`);
    grad.addColorStop(1, `rgb(${botR},${botG},${botB})`);
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, 2, h);
  }

  ctx.strokeStyle = 'rgba(230, 235, 234, 0.14)';
  ctx.lineWidth = 1.5;
  for (let y = 24; y < h; y += 36) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 16) {
      const yy = y + Math.sin(x * 0.05 + y) * 3;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createAmazonScene({ container, region, onHotspotsUpdate }) {
  const rand = createSeededRandom(823);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x091a16);
  scene.fog = new THREE.FogExp2(0x091a16, 0.02);

  const width = container.clientWidth || 720;
  const height = container.clientHeight || 480;
  const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 150);
  const defaultCamPos = new THREE.Vector3(1.2, 8.2, 11.2);
  const defaultTarget = new THREE.Vector3(0, 0.5, 0);
  camera.position.copy(defaultCamPos);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  container.innerHTML = '';
  container.appendChild(renderer.domElement);
  renderer.domElement.className = 'pangea-canvas w-full h-full block';

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.maxPolarAngle = Math.PI * 0.46;
  controls.minDistance = 4.5;
  controls.maxDistance = 22;
  controls.target.copy(defaultTarget);

  const sunLight = new THREE.DirectionalLight(0xfff4dc, 1.45);
  sunLight.position.set(12, 18, 9);
  scene.add(sunLight);

  const hemiLight = new THREE.HemisphereLight(0x9bd6c5, 0x10241b, 0.78);
  scene.add(hemiLight);

  const disposableGeos = [];
  const disposableMats = [];
  const disposableTex = [];

  const riverCenterZ = (x) => Math.sin(x * 0.42) * 1.15 + Math.cos(x * 0.21) * 0.35;

  const isInRiver = (x, z) => {
    const mainZ = riverCenterZ(x);
    const halfWidth = x > 3.2 ? 1.45 : x > -0.3 ? 0.72 : 0.45;
    if (x > 3.4 && x < 5.2 && Math.hypot(x - 4.25, z - mainZ) < 0.78) {
      return false;
    }
    if (Math.abs(z - mainZ) < halfWidth) return true;
    if (x < -0.2 && x > -5.5) {
      const negroZ = riverCenterZ(-0.2) - (0.2 - x) * 0.52;
      if (Math.abs(z - negroZ) < 0.36) return true;
    }
    return false;
  };

  const sampleTerrain = (x, z) => {
    const n = fbm2D(x * 0.25, z * 0.25, 19, 4) * 0.45;
    if (x < -4.2) {
      const ridge = Math.min(1, (-4.2 - x) / 3.4);
      const peak = Math.abs(fbm2D(x * 0.45, z * 0.45, 51, 4));
      return 0.4 + ridge * (2.6 + peak * 1.6);
    }
    if (x > 3.4 && x < 5.2 && Math.hypot(x - 4.25, z - riverCenterZ(4.25)) < 0.85) {
      return 0.32 + n * 0.25;
    }
    if (isInRiver(x, z)) {
      return -0.38;
    }
    const distRiver = Math.abs(z - riverCenterZ(x));
    const bank = Math.min(1, distRiver / 2.2);
    return 0.14 + bank * 0.48 + n * 0.35;
  };

  const groundGeo = new THREE.PlaneGeometry(16, 12, 96, 72);
  groundGeo.rotateX(-Math.PI / 2);
  const gPos = groundGeo.attributes.position;
  const gColors = new Float32Array(gPos.count * 3);

  for (let i = 0; i < gPos.count; i += 1) {
    const x = gPos.getX(i);
    const z = gPos.getZ(i);
    const y = sampleTerrain(x, z);
    gPos.setY(i, y);

    let r = 0.12;
    let g = 0.31;
    let b = 0.19;
    if (y > 2.3) {
      r = 0.78; g = 0.83; b = 0.86;
    } else if (y > 1.15) {
      r = 0.34; g = 0.32; b = 0.29;
    } else if (y < 0.02) {
      r = 0.22; g = 0.2; b = 0.15;
    } else if (y < 0.32) {
      r = 0.16; g = 0.36; b = 0.22;
    }
    gColors[i * 3] = r;
    gColors[i * 3 + 1] = g;
    gColors[i * 3 + 2] = b;
  }
  groundGeo.setAttribute('color', new THREE.BufferAttribute(gColors, 3));
  groundGeo.computeVertexNormals();
  disposableGeos.push(groundGeo);

  const groundMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.92,
    flatShading: true
  });
  disposableMats.push(groundMat);
  scene.add(new THREE.Mesh(groundGeo, groundMat));

  const riverTex = createMeetingOfWatersTexture();
  disposableTex.push(riverTex);
  const waterGeo = new THREE.PlaneGeometry(16, 12, 24, 24);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMat = new THREE.MeshStandardMaterial({
    map: riverTex,
    roughness: 0.28,
    metalness: 0.12,
    transparent: true,
    opacity: 0.9
  });
  disposableGeos.push(waterGeo);
  disposableMats.push(waterMat);
  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.position.y = 0.04;
  scene.add(waterMesh);

  const dummy = new THREE.Object3D();
  const layerGroups = {
    emergent: [],
    canopy: [],
    understory: [],
    floor: []
  };

  const addLayerInstances = (layerKey, count, geo, mat, minScale, maxScale, yOffset) => {
    const pts = [];
    let tries = 0;
    while (pts.length < count && tries < count * 12) {
      tries += 1;
      const x = -3.8 + rand() * 10.8;
      const z = (rand() - 0.5) * 10.6;
      if (isInRiver(x, z)) continue;
      const y = sampleTerrain(x, z);
      if (y < 0.14 || y > 1.1) continue;
      pts.push({ x, y, z, s: minScale + rand() * (maxScale - minScale), rot: rand() * Math.PI * 2 });
    }
    if (!pts.length) return;
    disposableGeos.push(geo);
    disposableMats.push(mat);
    const mesh = new THREE.InstancedMesh(geo, mat, pts.length);
    pts.forEach((p, idx) => {
      dummy.position.set(p.x, p.y + yOffset * p.s, p.z);
      dummy.rotation.set(0, p.rot, 0);
      dummy.scale.set(p.s, p.s, p.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    scene.add(mesh);
    layerGroups[layerKey].push({ mesh, mat });
  };

  addLayerInstances(
    'floor',
    180,
    new THREE.ConeGeometry(0.18, 0.16, 5),
    new THREE.MeshStandardMaterial({ color: 0x1a3824, roughness: 0.95, transparent: true, opacity: 1, flatShading: true }),
    0.7,
    1.3,
    0.08
  );
  addLayerInstances(
    'understory',
    150,
    new THREE.DodecahedronGeometry(0.24, 0),
    new THREE.MeshStandardMaterial({ color: 0x224d31, roughness: 0.9, transparent: true, opacity: 1, flatShading: true }),
    0.75,
    1.3,
    0.34
  );
  addLayerInstances(
    'canopy',
    190,
    new THREE.SphereGeometry(0.38, 7, 5),
    new THREE.MeshStandardMaterial({ color: 0x286b42, roughness: 0.85, transparent: true, opacity: 1, flatShading: true }),
    0.85,
    1.45,
    0.72
  );
  addLayerInstances(
    'emergent',
    38,
    new THREE.CylinderGeometry(0.45, 0.25, 0.34, 7),
    new THREE.MeshStandardMaterial({ color: 0x3b8c58, roughness: 0.82, transparent: true, opacity: 1, flatShading: true }),
    0.9,
    1.35,
    1.28
  );
  addLayerInstances(
    'emergent',
    38,
    new THREE.CylinderGeometry(0.06, 0.11, 1.2, 6),
    new THREE.MeshStandardMaterial({ color: 0x5c4632, roughness: 0.92, transparent: true, opacity: 1 }),
    0.9,
    1.35,
    0.58
  );

  const rainCount = 480;
  const rainPos = new Float32Array(rainCount * 3);
  for (let i = 0; i < rainCount; i += 1) {
    rainPos[i * 3] = (rand() - 0.5) * 16;
    rainPos[i * 3 + 1] = rand() * 7;
    rainPos[i * 3 + 2] = (rand() - 0.5) * 12;
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.PointsMaterial({ color: 0x9ec9c0, size: 0.075, transparent: true, opacity: 0.55 });
  disposableGeos.push(rainGeo);
  disposableMats.push(rainMat);
  const rainPoints = new THREE.Points(rainGeo, rainMat);
  rainPoints.visible = false;
  scene.add(rainPoints);

  const hotspots3D = (region.hotspots || []).map((hs) => ({
    ...hs,
    worldPos: new THREE.Vector3(...hs.position)
  }));

  let targetWaterY = 0.04;
  let isRaining = false;
  let desiredCamPos = null;
  let desiredTarget = null;

  const setForestLayer = (layer) => {
    const levels = ['floor', 'understory', 'canopy', 'emergent'];
    const selectedIdx = levels.indexOf(layer);
    levels.forEach((key, idx) => {
      const items = layerGroups[key] || [];
      items.forEach(({ mesh, mat }) => {
        if (layer === 'all') {
          mesh.visible = true;
          mat.opacity = 1;
        } else if (idx > selectedIdx) {
          mesh.visible = false;
        } else if (idx === selectedIdx) {
          mesh.visible = true;
          mat.opacity = 1;
        } else {
          mesh.visible = true;
          mat.opacity = 0.65;
        }
      });
    });
  };

  const setWeather = (mode) => {
    isRaining = mode === 'rain';
    rainPoints.visible = isRaining;
    scene.background.setHex(isRaining ? 0x071310 : 0x091a16);
    scene.fog.color.setHex(isRaining ? 0x091815 : 0x091a16);
    scene.fog.density = isRaining ? 0.036 : 0.02;
    sunLight.intensity = isRaining ? 0.72 : 1.45;
  };

  const setFloodSeason = (enabled) => {
    targetWaterY = enabled ? 0.34 : 0.04;
  };

  const setCameraPreset = (preset) => {
    if (preset === 'top') {
      desiredCamPos = new THREE.Vector3(0.01, 15.8, 1.5);
      desiredTarget = new THREE.Vector3(0, 0.4, 0);
    } else {
      desiredCamPos = defaultCamPos.clone();
      desiredTarget = defaultTarget.clone();
    }
  };

  const focusHotspot = (hotspotId) => {
    const found = hotspots3D.find((h) => h.id === hotspotId);
    if (!found) return;
    desiredTarget = found.worldPos.clone();
    desiredCamPos = found.worldPos.clone().add(new THREE.Vector3(2.8, 3.8, 4.2));
  };

  const onControlStart = () => {
    desiredCamPos = null;
    desiredTarget = null;
  };
  controls.addEventListener('start', onControlStart);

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

  const animate = () => {
    frameId = requestAnimationFrame(animate);

    riverTex.offset.x -= 0.0014;
    waterMesh.position.y += (targetWaterY - waterMesh.position.y) * 0.06;

    if (isRaining) {
      const rAttr = rainGeo.attributes.position;
      for (let i = 0; i < rainCount; i += 1) {
        let ry = rAttr.getY(i) - 0.16;
        if (ry < 0) ry = 6.8;
        rAttr.setY(i, ry);
      }
      rAttr.needsUpdate = true;
    }

    if (desiredCamPos && desiredTarget) {
      camera.position.lerp(desiredCamPos, 0.065);
      controls.target.lerp(desiredTarget, 0.075);
      if (camera.position.distanceTo(desiredCamPos) < 0.08 && controls.target.distanceTo(desiredTarget) < 0.08) {
        desiredCamPos = null;
        desiredTarget = null;
      }
    }

    controls.update();
    renderer.render(scene, camera);

    if (onHotspotsUpdate) {
      const w = container.clientWidth || width;
      const h = container.clientHeight || height;
      const list = hotspots3D.map((hs) => {
        projVec.copy(hs.worldPos).project(camera);
        const visible = projVec.z < 1 && projVec.x > -1.05 && projVec.x < 1.05 && projVec.y > -1.05 && projVec.y < 1.05;
        return {
          id: hs.id,
          type: hs.type,
          x: (projVec.x * 0.5 + 0.5) * w,
          y: (-projVec.y * 0.5 + 0.5) * h,
          visible
        };
      });
      onHotspotsUpdate(list);
    }
  };
  animate();

  return {
    setForestLayer,
    setWeather,
    setFloodSeason,
    setCameraPreset,
    focusHotspot,
    dispose() {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      disposableTex.forEach((tx) => tx.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    }
  };
}
