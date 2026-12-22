import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { fbm2D, createSeededRandom } from '../utils/noise';

const BIOME_PALETTES = {
  tropical: {
    sand: [0.81, 0.74, 0.55],
    low: [0.18, 0.45, 0.27],
    mid: [0.12, 0.36, 0.22],
    high: [0.36, 0.35, 0.31],
    peak: [0.54, 0.52, 0.48],
    water: 0x0e4d64,
    treeColor: 0x256844,
    trunkColor: 0x5c4632
  },
  volcanic: {
    sand: [0.18, 0.19, 0.21],
    low: [0.24, 0.31, 0.23],
    mid: [0.22, 0.22, 0.24],
    high: [0.16, 0.16, 0.18],
    peak: [0.85, 0.9, 0.94],
    water: 0x0a2c3d,
    treeColor: 0x3b4f3a,
    trunkColor: 0x33302d
  },
  atoll: {
    sand: [0.9, 0.86, 0.72],
    low: [0.22, 0.56, 0.38],
    mid: [0.16, 0.44, 0.31],
    high: [0.29, 0.32, 0.31],
    peak: [0.38, 0.41, 0.4],
    water: 0x168ea6,
    treeColor: 0x2f7d4d,
    trunkColor: 0x6e553b
  },
  arid: {
    sand: [0.82, 0.73, 0.56],
    low: [0.68, 0.53, 0.38],
    mid: [0.57, 0.41, 0.3],
    high: [0.47, 0.34, 0.27],
    peak: [0.62, 0.52, 0.44],
    water: 0x10556e,
    treeColor: 0x3f6b47,
    trunkColor: 0x6c5442
  },
  arctic: {
    sand: [0.52, 0.61, 0.67],
    low: [0.69, 0.79, 0.85],
    mid: [0.82, 0.89, 0.94],
    high: [0.91, 0.95, 0.98],
    peak: [0.96, 0.98, 1.0],
    water: 0x0a3247,
    treeColor: 0x8bb6c9,
    trunkColor: 0x4b5d69
  },
  temperate: {
    sand: [0.72, 0.67, 0.54],
    low: [0.24, 0.47, 0.27],
    mid: [0.19, 0.38, 0.23],
    high: [0.42, 0.43, 0.41],
    peak: [0.76, 0.79, 0.82],
    water: 0x10435c,
    treeColor: 0x285936,
    trunkColor: 0x4d3a29
  },
  mediterranean: {
    sand: [0.84, 0.77, 0.6],
    low: [0.42, 0.5, 0.28],
    mid: [0.34, 0.42, 0.25],
    high: [0.6, 0.56, 0.48],
    peak: [0.74, 0.71, 0.64],
    water: 0x145d7a,
    treeColor: 0x3b6338,
    trunkColor: 0x5c4734
  },
  subantarctic: {
    sand: [0.36, 0.39, 0.4],
    low: [0.34, 0.42, 0.3],
    mid: [0.32, 0.35, 0.36],
    high: [0.56, 0.61, 0.64],
    peak: [0.88, 0.92, 0.95],
    water: 0x0b2d3f,
    treeColor: 0x45543e,
    trunkColor: 0x383633
  }
};

const LIGHTING_PRESETS = {
  day: {
    bg: 0x0b202d,
    fog: 0x0b202d,
    sunColor: 0xfff5e4,
    sunIntensity: 1.55,
    sunPos: [14, 18, 12],
    hemiSky: 0x9fd3e8,
    hemiGround: 0x1a303d,
    hemiIntensity: 0.75
  },
  sunset: {
    bg: 0x1a151b,
    fog: 0x1f191d,
    sunColor: 0xff9a5a,
    sunIntensity: 1.45,
    sunPos: [-18, 6, 10],
    hemiSky: 0xe69c73,
    hemiGround: 0x1b1e29,
    hemiIntensity: 0.6
  },
  night: {
    bg: 0x050e15,
    fog: 0x061018,
    sunColor: 0x7cb0d9,
    sunIntensity: 0.75,
    sunPos: [10, 14, -12],
    hemiSky: 0x2d4e6b,
    hemiGround: 0x071018,
    hemiIntensity: 0.45
  }
};

export function createIslandScene({ container, island, onHotspotsUpdate }) {
  const terrainCfg = island.terrain || {
    seed: 101,
    elevation: 3.8,
    size: 9.5,
    coastRoughness: 0.4,
    hasVolcano: island.biome === 'volcanic',
    hasSnow: island.biome === 'arctic',
    hasLagoon: island.biome === 'atoll',
    hasBaobab: false
  };
  const biome = BIOME_PALETTES[island.biome] ? island.biome : 'tropical';
  const pal = BIOME_PALETTES[biome];
  const rand = createSeededRandom(terrainCfg.seed * 17 + 31);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(LIGHTING_PRESETS.day.bg);
  scene.fog = new THREE.FogExp2(LIGHTING_PRESETS.day.fog, 0.019);

  const width = container.clientWidth || 720;
  const height = container.clientHeight || 480;
  const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 150);
  const defaultCamPos = new THREE.Vector3(10.5, 8.2, 11.2);
  const defaultTarget = new THREE.Vector3(0, 0.8, 0);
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
  controls.minDistance = 4.8;
  controls.maxDistance = 24;
  controls.target.copy(defaultTarget);

  const sunLight = new THREE.DirectionalLight(LIGHTING_PRESETS.day.sunColor, LIGHTING_PRESETS.day.sunIntensity);
  sunLight.position.set(...LIGHTING_PRESETS.day.sunPos);
  scene.add(sunLight);

  const hemiLight = new THREE.HemisphereLight(
    LIGHTING_PRESETS.day.hemiSky,
    LIGHTING_PRESETS.day.hemiGround,
    LIGHTING_PRESETS.day.hemiIntensity
  );
  scene.add(hemiLight);

  const disposableGeos = [];
  const disposableMats = [];

  const radiusLimit = (terrainCfg.size || 9.5) * 0.56;

  const sampleHeight = (x, z) => {
    const dist = Math.sqrt(x * x + z * z);
    const angle = Math.atan2(z, x);
    const coastWarp =
      fbm2D(Math.cos(angle) * 1.4, Math.sin(angle) * 1.4, terrainCfg.seed + 5, 3) *
      (terrainCfg.coastRoughness || 0.4) *
      1.65;

    if (terrainCfg.hasLagoon) {
      const centralPeak = Math.max(0, 1 - dist / 2.35);
      const peakNoise = fbm2D(x * 0.42, z * 0.42, terrainCfg.seed, 4) * 0.65;
      const peakH = Math.pow(centralPeak, 1.5) * (terrainCfg.elevation || 3.4) + (centralPeak > 0.15 ? peakNoise * centralPeak : 0);

      const ringCenter = 4.25;
      const ringDist = Math.abs(dist - ringCenter);
      const passAngle = Math.abs(angle - Math.PI);
      const isPass = passAngle < 0.25 && x < 0;
      const motuWave = fbm2D(x * 0.35, z * 0.35, terrainCfg.seed + 99, 3);
      const motuH = !isPass && ringDist < 0.72 ? (1 - ringDist / 0.72) * (0.48 + motuWave * 0.35) : -0.4;

      const lagoonFloor = dist < ringCenter - 0.5 && dist > 1.9 ? -0.25 : -0.9;
      return Math.max(peakH, motuH, lagoonFloor);
    }

    const normDist = dist / (radiusLimit + coastWarp);
    if (normDist >= 1.18) return -1.2;

    const falloff = Math.max(0, 1 - Math.pow(normDist, 1.85));
    const n1 = fbm2D(x * 0.22, z * 0.22, terrainCfg.seed, 5);
    const n2 = Math.abs(fbm2D(x * 0.5, z * 0.5, terrainCfg.seed + 33, 3));
    let h = falloff * ((terrainCfg.elevation || 3.8) * (0.62 + n1 * 0.42) + n2 * 0.9) - 0.45;

    if (terrainCfg.hasVolcano) {
      const craterDist = Math.sqrt((x - 0.2) * (x - 0.2) + (z + 0.3) * (z + 0.3));
      if (craterDist < 1.9) {
        const cone = (1 - craterDist / 1.9) * 2.1;
        h += cone;
        if (craterDist < 0.65) {
          h -= (1 - craterDist / 0.65) * 1.45;
        }
      }
    }

    if (biome === 'arctic') {
      const dome = Math.max(0, 1 - Math.pow(normDist, 2.3)) * 2.1;
      h = Math.max(h, dome - 0.25);
    }

    return h;
  };

  const segments = 96;
  const planeSize = 18;
  const terrainGeo = new THREE.PlaneGeometry(planeSize, planeSize, segments, segments);
  terrainGeo.rotateX(-Math.PI / 2);

  const posAttr = terrainGeo.attributes.position;
  const colors = new Float32Array(posAttr.count * 3);
  const maxElev = (terrainCfg.elevation || 3.8) + (terrainCfg.hasVolcano ? 1.4 : 0.6);

  for (let i = 0; i < posAttr.count; i += 1) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const y = sampleHeight(x, z);
    posAttr.setY(i, y);

    let c = pal.sand;
    if (y < 0.14) {
      c = pal.sand;
    } else if (y < maxElev * 0.32) {
      c = pal.low;
    } else if (y < maxElev * 0.58) {
      c = pal.mid;
    } else if (y < maxElev * 0.78) {
      c = pal.high;
    } else {
      c = terrainCfg.hasSnow ? [0.93, 0.96, 0.99] : pal.peak;
    }

    const jitter = (fbm2D(x * 1.1, z * 1.1, terrainCfg.seed + 7, 2) * 0.04);
    colors[i * 3] = Math.min(1, Math.max(0, c[0] + jitter));
    colors[i * 3 + 1] = Math.min(1, Math.max(0, c[1] + jitter));
    colors[i * 3 + 2] = Math.min(1, Math.max(0, c[2] + jitter));
  }

  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  terrainGeo.computeVertexNormals();
  disposableGeos.push(terrainGeo);

  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: biome === 'arctic' ? 0.55 : 0.88,
    metalness: 0.04,
    flatShading: true
  });
  disposableMats.push(terrainMat);

  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  scene.add(terrainMesh);

  const oceanGeo = new THREE.PlaneGeometry(58, 58, 48, 48);
  oceanGeo.rotateX(-Math.PI / 2);
  const oceanBaseY = new Float32Array(oceanGeo.attributes.position.count);
  for (let i = 0; i < oceanBaseY.length; i += 1) {
    oceanBaseY[i] = 0;
  }
  disposableGeos.push(oceanGeo);

  const oceanMat = new THREE.MeshStandardMaterial({
    color: pal.water,
    roughness: 0.28,
    metalness: 0.18,
    transparent: true,
    opacity: terrainCfg.hasLagoon ? 0.82 : 0.9
  });
  disposableMats.push(oceanMat);

  const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
  oceanMesh.position.y = 0.02;
  scene.add(oceanMesh);

  const foamGeo = new THREE.RingGeometry(radiusLimit * 0.84, radiusLimit * 1.03, 48);
  foamGeo.rotateX(-Math.PI / 2);
  const foamMat = new THREE.MeshBasicMaterial({
    color: terrainCfg.hasLagoon ? 0x62d9e8 : 0xa5d2e0,
    transparent: true,
    opacity: terrainCfg.hasLagoon ? 0.25 : 0.14
  });
  disposableGeos.push(foamGeo);
  disposableMats.push(foamMat);
  const foamMesh = new THREE.Mesh(foamGeo, foamMat);
  foamMesh.position.y = 0.04;
  scene.add(foamMesh);

  const dummy = new THREE.Object3D();

  const populateInstances = (count, minH, maxH, geo, mat, scaleMin, scaleMax, yOffset = 0, radiusMin = 0, radiusMax = 8) => {
    const valid = [];
    let attempts = 0;
    while (valid.length < count && attempts < count * 14) {
      attempts += 1;
      const x = (rand() - 0.5) * 12;
      const z = (rand() - 0.5) * 12;
      const d = Math.sqrt(x * x + z * z);
      if (d < radiusMin || d > radiusMax) continue;
      const y = sampleHeight(x, z);
      if (y >= minH && y <= maxH) {
        valid.push({ x, y, z, s: scaleMin + rand() * (scaleMax - scaleMin), rot: rand() * Math.PI * 2 });
      }
    }
    if (valid.length === 0) return null;
    disposableGeos.push(geo);
    disposableMats.push(mat);
    const mesh = new THREE.InstancedMesh(geo, mat, valid.length);
    valid.forEach((p, idx) => {
      dummy.position.set(p.x, p.y + yOffset * p.s, p.z);
      dummy.rotation.set(0, p.rot, 0);
      dummy.scale.set(p.s, p.s, p.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    scene.add(mesh);
    return mesh;
  };

  if (biome === 'tropical' || biome === 'atoll' || biome === 'temperate' || biome === 'mediterranean') {
    const trunkGeo = new THREE.CylinderGeometry(0.03, 0.055, 0.38, 6);
    const crownGeo = new THREE.ConeGeometry(0.22, 0.42, 7);
    const trunkMat = new THREE.MeshStandardMaterial({ color: pal.trunkColor, roughness: 0.9 });
    const crownMat = new THREE.MeshStandardMaterial({ color: pal.treeColor, roughness: 0.85, flatShading: true });
    populateInstances(biome === 'atoll' ? 55 : 110, 0.16, 1.9, trunkGeo, trunkMat, 0.7, 1.3, 0.18);
    populateInstances(biome === 'atoll' ? 55 : 110, 0.16, 1.9, crownGeo, crownMat, 0.75, 1.35, 0.42);
  }

  if (terrainCfg.hasBaobab) {
    const baoTrunkGeo = new THREE.CylinderGeometry(0.11, 0.14, 0.9, 8);
    const baoCrownGeo = new THREE.CylinderGeometry(0.38, 0.24, 0.18, 8);
    const baoTrunkMat = new THREE.MeshStandardMaterial({ color: 0x8b6b52, roughness: 0.92 });
    const baoCrownMat = new THREE.MeshStandardMaterial({ color: 0x3f6e42, roughness: 0.86, flatShading: true });
    populateInstances(16, 0.2, 1.2, baoTrunkGeo, baoTrunkMat, 0.9, 1.35, 0.44, 1.2, 4.8);
    populateInstances(16, 0.2, 1.2, baoCrownGeo, baoCrownMat, 0.95, 1.35, 0.92, 1.2, 4.8);
  }

  if (biome === 'arid') {
    const dragonTrunkGeo = new THREE.CylinderGeometry(0.05, 0.08, 0.55, 6);
    const dragonUmbrellaGeo = new THREE.SphereGeometry(0.32, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.52);
    const dragonTrunkMat = new THREE.MeshStandardMaterial({ color: 0x7a6552, roughness: 0.92 });
    const dragonUmbrellaMat = new THREE.MeshStandardMaterial({ color: 0x3b6944, roughness: 0.82, flatShading: true });
    populateInstances(42, 0.25, 2.2, dragonTrunkGeo, dragonTrunkMat, 0.8, 1.3, 0.25);
    populateInstances(42, 0.25, 2.2, dragonUmbrellaGeo, dragonUmbrellaMat, 0.85, 1.35, 0.48);

    const rockGeo = new THREE.DodecahedronGeometry(0.22, 0);
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x8c5c44, roughness: 0.94, flatShading: true });
    populateInstances(38, 0.18, 2.6, rockGeo, rockMat, 0.7, 1.6, 0.08);
  }

  if (biome === 'volcanic' || biome === 'subantarctic') {
    const basaltGeo = new THREE.DodecahedronGeometry(0.24, 0);
    const basaltMat = new THREE.MeshStandardMaterial({ color: 0x26292e, roughness: 0.92, flatShading: true });
    populateInstances(55, 0.15, 2.6, basaltGeo, basaltMat, 0.7, 1.7, 0.08);
  }

  if (biome === 'arctic') {
    const bergGeo = new THREE.ConeGeometry(0.55, 0.85, 6);
    const bergMat = new THREE.MeshStandardMaterial({
      color: 0xcbe8f5,
      roughness: 0.35,
      metalness: 0.08,
      flatShading: true
    });
    disposableGeos.push(bergGeo);
    disposableMats.push(bergMat);
    const bergCount = 24;
    const bergMesh = new THREE.InstancedMesh(bergGeo, bergMat, bergCount);
    for (let i = 0; i < bergCount; i += 1) {
      const ang = (i / bergCount) * Math.PI * 2 + rand() * 0.3;
      const dist = radiusLimit * 1.15 + rand() * 3.8;
      const s = 0.55 + rand() * 1.1;
      dummy.position.set(Math.cos(ang) * dist, 0.16 * s, Math.sin(ang) * dist);
      dummy.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
      dummy.scale.set(s * 1.2, s * 0.75, s);
      dummy.updateMatrix();
      bergMesh.setMatrixAt(i, dummy.matrix);
    }
    bergMesh.instanceMatrix.needsUpdate = true;
    scene.add(bergMesh);
  }

  let smokePoints = null;
  let smokeVelocities = null;
  let lavaLight = null;
  if (terrainCfg.hasVolcano) {
    const craterY = sampleHeight(0.2, -0.3) + 0.25;
    const lavaGeo = new THREE.CircleGeometry(0.45, 20);
    lavaGeo.rotateX(-Math.PI / 2);
    const lavaMat = new THREE.MeshBasicMaterial({ color: 0xe8642c });
    disposableGeos.push(lavaGeo);
    disposableMats.push(lavaMat);
    const lavaMesh = new THREE.Mesh(lavaGeo, lavaMat);
    lavaMesh.position.set(0.2, craterY, -0.3);
    scene.add(lavaMesh);

    lavaLight = new THREE.PointLight(0xff6b2b, 2.2, 6);
    lavaLight.position.set(0.2, craterY + 0.5, -0.3);
    scene.add(lavaLight);

    const smokeCount = 34;
    const smokePos = new Float32Array(smokeCount * 3);
    smokeVelocities = new Float32Array(smokeCount);
    for (let i = 0; i < smokeCount; i += 1) {
      smokePos[i * 3] = 0.2 + (rand() - 0.5) * 0.5;
      smokePos[i * 3 + 1] = craterY + rand() * 2.8;
      smokePos[i * 3 + 2] = -0.3 + (rand() - 0.5) * 0.5;
      smokeVelocities[i] = 0.008 + rand() * 0.01;
    }
    const smokeGeo = new THREE.BufferGeometry();
    smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePos, 3));
    const smokeMat = new THREE.PointsMaterial({
      color: 0xa6aeb5,
      size: 0.26,
      transparent: true,
      opacity: 0.35
    });
    disposableGeos.push(smokeGeo);
    disposableMats.push(smokeMat);
    smokePoints = new THREE.Points(smokeGeo, smokeMat);
    scene.add(smokePoints);
  }

  const hotspots3D = (island.hotspots || []).map((hs) => {
    const [hx, , hz] = hs.position;
    const hy = Math.max(0.25, sampleHeight(hx, hz)) + 0.38;
    return {
      ...hs,
      worldPos: new THREE.Vector3(hx, hy, hz)
    };
  });

  let desiredCamPos = null;
  let desiredTarget = null;

  const setLighting = (mode) => {
    const p = LIGHTING_PRESETS[mode] || LIGHTING_PRESETS.day;
    scene.background.setHex(p.bg);
    scene.fog.color.setHex(p.fog);
    sunLight.color.setHex(p.sunColor);
    sunLight.intensity = p.sunIntensity;
    sunLight.position.set(...p.sunPos);
    hemiLight.color.setHex(p.hemiSky);
    hemiLight.groundColor.setHex(p.hemiGround);
    hemiLight.intensity = p.hemiIntensity;
  };

  const setCameraPreset = (preset) => {
    if (preset === 'top') {
      desiredCamPos = new THREE.Vector3(0.01, 16.5, 2.2);
      desiredTarget = new THREE.Vector3(0, 0.4, 0);
    } else if (preset === 'overview' || preset === 'reset') {
      desiredCamPos = defaultCamPos.clone();
      desiredTarget = defaultTarget.clone();
    }
  };

  const focusHotspot = (hotspotId) => {
    const found = hotspots3D.find((h) => h.id === hotspotId);
    if (!found) return;
    desiredTarget = found.worldPos.clone();
    const offset = found.worldPos.clone().setY(0).normalize();
    if (offset.lengthSq() < 0.01) offset.set(1, 0, 1).normalize();
    desiredCamPos = found.worldPos.clone().add(new THREE.Vector3(offset.x * 4.5 + 1.8, 3.4, offset.z * 4.5 + 1.8));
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
  let elapsed = 0;
  const projVec = new THREE.Vector3();

  const animate = () => {
    frameId = requestAnimationFrame(animate);
    elapsed += 0.016;

    const oPos = oceanGeo.attributes.position;
    for (let i = 0; i < oPos.count; i += 1) {
      const ox = oPos.getX(i);
      const oz = oPos.getZ(i);
      const wave = Math.sin(ox * 0.45 + elapsed * 1.4) * 0.045 + Math.cos(oz * 0.45 + elapsed * 1.1) * 0.045;
      oPos.setY(i, wave);
    }
    oPos.needsUpdate = true;

    if (smokePoints && smokeVelocities) {
      const sPos = smokePoints.geometry.attributes.position;
      const baseH = sampleHeight(0.2, -0.3) + 0.25;
      for (let i = 0; i < smokeVelocities.length; i += 1) {
        let sy = sPos.getY(i) + smokeVelocities[i];
        if (sy > baseH + 3.2) {
          sy = baseH;
        }
        sPos.setY(i, sy);
      }
      sPos.needsUpdate = true;
    }

    if (lavaLight) {
      lavaLight.intensity = 2.0 + Math.sin(elapsed * 4.2) * 0.35;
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
    setLighting,
    setCameraPreset,
    focusHotspot,
    dispose() {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    }
  };
}
