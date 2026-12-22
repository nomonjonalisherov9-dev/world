import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { fbm2D, createSeededRandom } from '../utils/noise';

export function createBermudaScene({ container, region, onHotspotsUpdate }) {
  const rand = createSeededRandom(709);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x071822);
  scene.fog = new THREE.FogExp2(0x071822, 0.022);

  const width = container.clientWidth || 720;
  const height = container.clientHeight || 480;
  const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 150);
  const defaultCamPos = new THREE.Vector3(0.4, 7.8, 10.6);
  const defaultTarget = new THREE.Vector3(0, -0.3, 0.2);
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
  controls.maxPolarAngle = Math.PI * 0.47;
  controls.minDistance = 4.2;
  controls.maxDistance = 22;
  controls.target.copy(defaultTarget);

  const sunLight = new THREE.DirectionalLight(0xd9f2ff, 1.35);
  sunLight.position.set(10, 16, 8);
  scene.add(sunLight);

  const hemiLight = new THREE.HemisphereLight(0x8bc7de, 0x0a1c29, 0.72);
  scene.add(hemiLight);

  const lightningLight = new THREE.PointLight(0xcbe8ff, 0, 35);
  lightningLight.position.set(-2, 10, -2);
  scene.add(lightningLight);

  const disposableGeos = [];
  const disposableMats = [];

  const seabedGeo = new THREE.PlaneGeometry(18, 18, 96, 96);
  seabedGeo.rotateX(-Math.PI / 2);
  const sbPos = seabedGeo.attributes.position;
  const sbColors = new Float32Array(sbPos.count * 3);

  const sampleSeabed = (x, z) => {
    const n = fbm2D(x * 0.26, z * 0.26, 77, 4) * 0.55;
    let y = -1.65 + n;

    const miamiDist = Math.hypot(x + 4.3, z - 0.9);
    if (miamiDist < 3.1) {
      y = Math.max(y, -0.35 + (1 - miamiDist / 3.1) * 0.65);
    }

    const bermudaDist = Math.hypot(x - 3.2, z + 3.2);
    if (bermudaDist < 1.8) {
      y = Math.max(y, -0.9 + Math.pow(1 - bermudaDist / 1.8, 1.4) * 1.25);
    }

    const prDist = Math.hypot(x - 1.6, z - 4.1);
    if (prDist < 2.2) {
      y = Math.max(y, -0.5 + (1 - prDist / 2.2) * 0.9);
    }

    const trenchDx = (x - 1.5) / 3.4;
    const trenchDz = (z - 2.95) / 0.85;
    const trenchR = Math.hypot(trenchDx, trenchDz);
    if (trenchR < 1.35) {
      const plunge = Math.pow(Math.max(0, 1 - trenchR / 1.35), 1.6) * 2.55;
      y -= plunge;
    }
    return y;
  };

  for (let i = 0; i < sbPos.count; i += 1) {
    const x = sbPos.getX(i);
    const z = sbPos.getZ(i);
    const y = sampleSeabed(x, z);
    sbPos.setY(i, y);

    let r = 0.08;
    let g = 0.24;
    let b = 0.34;
    if (y > 0.02) {
      r = 0.36; g = 0.54; b = 0.42;
    } else if (y > -0.55) {
      r = 0.22; g = 0.64; b = 0.68;
    } else if (y > -1.8) {
      r = 0.1; g = 0.3; b = 0.42;
    } else if (y > -2.8) {
      r = 0.06; g = 0.16; b = 0.27;
    } else {
      r = 0.03; g = 0.07; b = 0.14;
    }
    sbColors[i * 3] = r;
    sbColors[i * 3 + 1] = g;
    sbColors[i * 3 + 2] = b;
  }
  seabedGeo.setAttribute('color', new THREE.BufferAttribute(sbColors, 3));
  seabedGeo.computeVertexNormals();
  disposableGeos.push(seabedGeo);

  const seabedMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.9,
    metalness: 0.05,
    flatShading: true
  });
  disposableMats.push(seabedMat);
  scene.add(new THREE.Mesh(seabedGeo, seabedMat));

  const oceanGeo = new THREE.PlaneGeometry(18, 18, 64, 64);
  oceanGeo.rotateX(-Math.PI / 2);
  disposableGeos.push(oceanGeo);

  const oceanMat = new THREE.MeshStandardMaterial({
    color: 0x0e4761,
    roughness: 0.26,
    metalness: 0.18,
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide
  });
  disposableMats.push(oceanMat);
  const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
  oceanMesh.position.y = 0.02;
  scene.add(oceanMesh);

  const vMiami = new THREE.Vector3(-3.8, 0.18, 0.9);
  const vBermuda = new THREE.Vector3(3.2, 0.18, -3.2);
  const vPuertoRico = new THREE.Vector3(1.6, 0.18, 3.6);
  const triGeo = new THREE.BufferGeometry().setFromPoints([vMiami, vBermuda, vPuertoRico, vMiami]);
  const triMat = new THREE.LineBasicMaterial({ color: 0x58a6c2, transparent: true, opacity: 0.85 });
  disposableGeos.push(triGeo);
  disposableMats.push(triMat);
  scene.add(new THREE.Line(triGeo, triMat));

  const reefGeo = new THREE.RingGeometry(0.45, 0.72, 24);
  reefGeo.rotateX(-Math.PI / 2);
  const reefMat = new THREE.MeshBasicMaterial({ color: 0x47b897, transparent: true, opacity: 0.45, side: THREE.DoubleSide });
  disposableGeos.push(reefGeo);
  disposableMats.push(reefMat);
  const reefRing = new THREE.Mesh(reefGeo, reefMat);
  reefRing.position.set(3.2, 0.06, -3.2);
  scene.add(reefRing);

  const streamCount = 140;
  const streamPos = new Float32Array(streamCount * 3);
  const streamT = new Float32Array(streamCount);
  for (let i = 0; i < streamCount; i += 1) {
    streamT[i] = rand();
    const t = streamT[i];
    const x = -5.6 + t * 9.5 + (rand() - 0.5) * 0.9;
    const z = 3.2 - t * 8.2 + Math.sin(t * 4) * 0.45 + (rand() - 0.5) * 0.6;
    streamPos[i * 3] = x;
    streamPos[i * 3 + 1] = 0.14;
    streamPos[i * 3 + 2] = z;
  }
  const streamGeo = new THREE.BufferGeometry();
  streamGeo.setAttribute('position', new THREE.BufferAttribute(streamPos, 3));
  const streamMat = new THREE.PointsMaterial({
    color: 0x7fd4eb,
    size: 0.13,
    transparent: true,
    opacity: 0.65
  });
  disposableGeos.push(streamGeo);
  disposableMats.push(streamMat);
  const gulfStreamPoints = new THREE.Points(streamGeo, streamMat);
  scene.add(gulfStreamPoints);

  const cloudGroup = new THREE.Group();
  cloudGroup.visible = false;
  const cloudGeo = new THREE.DodecahedronGeometry(1.15, 0);
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0x3b4d5c,
    roughness: 0.95,
    flatShading: true,
    transparent: true,
    opacity: 0.82
  });
  disposableGeos.push(cloudGeo);
  disposableMats.push(cloudMat);
  for (let i = 0; i < 9; i += 1) {
    const c = new THREE.Mesh(cloudGeo, cloudMat);
    c.position.set((rand() - 0.5) * 12, 4.4 + rand() * 1.1, (rand() - 0.5) * 10);
    c.scale.set(1.6 + rand() * 0.8, 0.48, 1.1 + rand() * 0.5);
    cloudGroup.add(c);
  }
  scene.add(cloudGroup);

  const rainCount = 520;
  const rainPos = new Float32Array(rainCount * 3);
  for (let i = 0; i < rainCount; i += 1) {
    rainPos[i * 3] = (rand() - 0.5) * 16;
    rainPos[i * 3 + 1] = rand() * 7;
    rainPos[i * 3 + 2] = (rand() - 0.5) * 16;
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.PointsMaterial({
    color: 0xa9cce0,
    size: 0.08,
    transparent: true,
    opacity: 0.55
  });
  disposableGeos.push(rainGeo);
  disposableMats.push(rainMat);
  const rainPoints = new THREE.Points(rainGeo, rainMat);
  rainPoints.visible = false;
  scene.add(rainPoints);

  const hotspots3D = (region.hotspots || []).map((hs) => ({
    ...hs,
    worldPos: new THREE.Vector3(...hs.position)
  }));

  let targetOceanOpacity = 0.92;
  let isStorm = false;
  let nextLightningAt = 5.5;
  let lightningIntensity = 0;
  let desiredCamPos = null;
  let desiredTarget = null;

  const setBathymetry = (enabled) => {
    targetOceanOpacity = enabled ? 0.24 : 0.92;
  };

  const setWeather = (mode) => {
    isStorm = mode === 'storm';
    cloudGroup.visible = isStorm;
    rainPoints.visible = isStorm;
    scene.background.setHex(isStorm ? 0x050d14 : 0x071822);
    scene.fog.color.setHex(isStorm ? 0x061019 : 0x071822);
    scene.fog.density = isStorm ? 0.036 : 0.022;
    sunLight.intensity = isStorm ? 0.55 : 1.35;
    hemiLight.intensity = isStorm ? 0.42 : 0.72;
  };

  const setCameraPreset = (preset) => {
    if (preset === 'top') {
      desiredCamPos = new THREE.Vector3(0.01, 15.5, 1.5);
      desiredTarget = new THREE.Vector3(0, -0.3, 0);
    } else {
      desiredCamPos = defaultCamPos.clone();
      desiredTarget = defaultTarget.clone();
    }
  };

  const focusHotspot = (hotspotId) => {
    const found = hotspots3D.find((h) => h.id === hotspotId);
    if (!found) return;
    desiredTarget = found.worldPos.clone();
    desiredCamPos = found.worldPos.clone().add(new THREE.Vector3(2.8, 3.6, 4.2));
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

    oceanMat.opacity += (targetOceanOpacity - oceanMat.opacity) * 0.08;

    const waveAmp = isStorm ? 0.16 : 0.05;
    const waveSpeed = isStorm ? 2.8 : 1.35;
    const oPos = oceanGeo.attributes.position;
    for (let i = 0; i < oPos.count; i += 1) {
      const ox = oPos.getX(i);
      const oz = oPos.getZ(i);
      oPos.setY(i, Math.sin(ox * 0.55 + elapsed * waveSpeed) * waveAmp + Math.cos(oz * 0.5 + elapsed * waveSpeed * 0.85) * waveAmp);
    }
    oPos.needsUpdate = true;

    const sAttr = streamGeo.attributes.position;
    for (let i = 0; i < streamCount; i += 1) {
      streamT[i] = (streamT[i] + 0.0022) % 1;
      const t = streamT[i];
      const offset = ((i % 7) - 3) * 0.14;
      sAttr.setXYZ(
        i,
        -5.6 + t * 9.5 + offset,
        0.16,
        3.2 - t * 8.2 + Math.sin(t * 4) * 0.45 + offset * 0.6
      );
    }
    sAttr.needsUpdate = true;

    if (isStorm) {
      cloudGroup.children.forEach((c, idx) => {
        c.position.x += 0.008 + (idx % 3) * 0.003;
        if (c.position.x > 7.5) c.position.x = -7.5;
      });
      const rAttr = rainGeo.attributes.position;
      for (let i = 0; i < rainCount; i += 1) {
        let ry = rAttr.getY(i) - 0.18;
        if (ry < 0) ry = 6.8;
        rAttr.setY(i, ry);
      }
      rAttr.needsUpdate = true;

      if (elapsed >= nextLightningAt) {
        lightningIntensity = 2.4;
        nextLightningAt = elapsed + 5.2 + rand() * 2.2;
      }
      if (lightningIntensity > 0.01) {
        lightningIntensity *= 0.9;
        lightningLight.intensity = lightningIntensity;
      } else {
        lightningLight.intensity = 0;
      }
    } else {
      lightningLight.intensity = 0;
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
    setBathymetry,
    setWeather,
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
