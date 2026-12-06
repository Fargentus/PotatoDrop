let state = {
  caseColor: 'white',
  cpu: 'r7',
  gpu: 'rtx4070s',
  ram: '32gb',
  cooler: 'aio',
  psu: '750w'
};

let glassOpen = false;
let rgbMode = 0; // 0 = Gold/Cyan, 1 = Rainbow, 2 = Stealth Off
let isStressTesting = false;
let stressProgress = 0;

let scene, camera, renderer, pcGroup, glassPanel, gpuMesh, coolerGroup, ramGroup;
let fanBlades = [];
let rgbMaterials = [];
let isDragging = false;
let prevMouse = { x: 0, y: 0 };
let targetRotY = 0.55;
let targetRotX = 0.12;

function getSelectedPart(groupKey) {
  return PC_PARTS[groupKey].items.find(i => i.id === state[groupKey]);
}

function initThreeScene() {
  const wrapper = document.getElementById('canvas-wrapper');
  if (!wrapper) return;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(42, wrapper.clientWidth / wrapper.clientHeight, 0.1, 100);
  camera.position.set(0, 0.3, 6.2);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(wrapper.clientWidth, wrapper.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  wrapper.appendChild(renderer.domElement);

  const ambient = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(ambient);

  const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
  dirLight.position.set(5, 8, 6);
  scene.add(dirLight);

  const rimLight = new THREE.PointLight(0x00f0ff, 1.5, 12);
  rimLight.position.set(-3, 2, 3);
  scene.add(rimLight);

  pcGroup = new THREE.Group();
  scene.add(pcGroup);

  rebuild3DModel();
  bindCanvasEvents(wrapper);
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = wrapper.clientWidth / wrapper.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(wrapper.clientWidth, wrapper.clientHeight);
  });
}

function createFan(x, y, z, rotY = 0, rotX = 0, radius = 0.24) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.rotation.set(rotX, rotY, 0);

  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xf5b700,
    emissive: 0xf5b700,
    emissiveIntensity: 0.9
  });
  rgbMaterials.push(ringMat);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.022, 10, 28), ringMat);
  group.add(ring);

  const blades = new THREE.Group();
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x222633, roughness: 0.4 });
  for (let i = 0; i < 5; i++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(radius * 1.5, 0.04, 0.01), bladeMat);
    blade.rotation.z = (i * Math.PI) / 2.5;
    blades.add(blade);
  }
  group.add(blades);
  fanBlades.push(blades);
  return group;
}

function rebuild3DModel() {
  if (!pcGroup) return;
  while (pcGroup.children.length > 0) pcGroup.remove(pcGroup.children[0]);
  fanBlades = [];
  rgbMaterials = [];

  const casePart = getSelectedPart('caseColor');
  const gpuPart = getSelectedPart('gpu');
  const ramPart = getSelectedPart('ram');
  const coolerPart = getSelectedPart('cooler');

  const chassisMat = new THREE.MeshStandardMaterial({
    color: casePart.color,
    metalness: 0.35,
    roughness: 0.45
  });

  // Main Chassis Frame (Back, Bottom, Top, Right, Front pillar)
  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.1, 0.08), chassisMat);
  backPanel.position.set(0, 0, -1.45);
  pcGroup.add(backPanel);

  const rightPanel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.1, 2.98), chassisMat);
  rightPanel.position.set(-1.01, 0, 0);
  pcGroup.add(rightPanel);

  const topPanel = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 2.98), chassisMat);
  topPanel.position.set(0, 1.51, 0);
  pcGroup.add(topPanel);

  const bottomPanel = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.55, 2.98), chassisMat);
  bottomPanel.position.set(0, -1.27, 0);
  pcGroup.add(bottomPanel);

  // Motherboard
  const moboMat = new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.6 });
  const mobo = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.1, 1.8), moboMat);
  mobo.position.set(-0.92, 0.25, -0.35);
  pcGroup.add(mobo);

  // RAM Sticks
  ramGroup = new THREE.Group();
  const ramRgb = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    emissive: 0x00f0ff,
    emissiveIntensity: 1.1
  });
  rgbMaterials.push(ramRgb);

  for (let i = 0; i < ramPart.sticks; i++) {
    const stick = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.72, 0.03), ramRgb);
    stick.position.set(-0.84, 0.68, 0.12 + i * 0.09);
    ramGroup.add(stick);
  }
  pcGroup.add(ramGroup);

  // CPU Cooler (Air Tower vs 360mm AIO)
  coolerGroup = new THREE.Group();
  if (coolerPart.type === 'air') {
    const tower = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.75, 0.52),
      new THREE.MeshStandardMaterial({ color: 0x2c3242, metalness: 0.7, roughness: 0.3 })
    );
    tower.position.set(-0.62, 0.68, -0.35);
    coolerGroup.add(tower);
    coolerGroup.add(createFan(-0.62, 0.68, -0.07, 0, 0, 0.24));
  } else {
    // AIO Pump block + top 360mm radiator fans
    const pumpRgb = new THREE.MeshStandardMaterial({
      color: 0xf5b700,
      emissive: 0xf5b700,
      emissiveIntensity: 1.2
    });
    rgbMaterials.push(pumpRgb);
    const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.22, 24), pumpRgb);
    pump.rotation.z = Math.PI / 2;
    pump.position.set(-0.78, 0.68, -0.35);
    coolerGroup.add(pump);

    for (let i = 0; i < 3; i++) {
      coolerGroup.add(createFan(-0.15, 1.42, -0.85 + i * 0.85, 0, Math.PI / 2, 0.32));
    }
  }
  pcGroup.add(coolerGroup);

  // GPU
  gpuMesh = new THREE.Group();
  const gpuLen = gpuPart.fans === 3 ? 2.15 : 1.55;
  const gpuBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.28, gpuLen),
    new THREE.MeshStandardMaterial({ color: 0x1d2230, metalness: 0.6, roughness: 0.35 })
  );
  gpuBody.position.set(-0.52, -0.25, -0.15);
  gpuMesh.add(gpuBody);

  const gpuStripMat = new THREE.MeshStandardMaterial({
    color: 0xf5b700,
    emissive: 0xf5b700,
    emissiveIntensity: 1
  });
  rgbMaterials.push(gpuStripMat);
  const gpuStrip = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.05, gpuLen - 0.1), gpuStripMat);
  gpuStrip.position.set(-0.13, -0.25, -0.15);
  gpuMesh.add(gpuStrip);

  for (let i = 0; i < gpuPart.fans; i++) {
    const offset = (i - (gpuPart.fans - 1) / 2) * 0.62;
    gpuMesh.add(createFan(-0.52, -0.4, -0.15 + offset, 0, Math.PI / 2, 0.23));
  }
  pcGroup.add(gpuMesh);

  // Side Intake Fans
  for (let i = 0; i < 3; i++) {
    pcGroup.add(createFan(-0.88, -0.45 + i * 0.72, 0.95, Math.PI / 2, 0, 0.27));
  }

  // Tempered Glass Side Panel
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x88ccff,
    transparent: true,
    opacity: 0.16,
    roughness: 0.1,
    metalness: 0.1
  });
  glassPanel = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.95, 2.88), glassMat);
  glassPanel.position.set(1.02, 0.02, 0);
  pcGroup.add(glassPanel);
}

function bindCanvasEvents(wrapper) {
  wrapper.addEventListener('pointerdown', (e) => {
    isDragging = true;
    prevMouse = { x: e.clientX, y: e.clientY };
  });
  window.addEventListener('pointerup', () => (isDragging = false));
  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevMouse.x;
    const dy = e.clientY - prevMouse.y;
    targetRotY += dx * 0.008;
    targetRotX = Math.max(-0.4, Math.min(0.6, targetRotX + dy * 0.006));
    prevMouse = { x: e.clientX, y: e.clientY };
  });
}

function animate() {
  requestAnimationFrame(animate);
  if (!pcGroup) return;

  pcGroup.rotation.y += (targetRotY - pcGroup.rotation.y) * 0.1;
  pcGroup.rotation.x += (targetRotX - pcGroup.rotation.x) * 0.1;

  if (glassPanel) {
    const targetX = glassOpen ? 2.4 : 1.02;
    glassPanel.position.x += (targetX - glassPanel.position.x) * 0.12;
    glassPanel.material.opacity = glassOpen ? 0.05 : 0.16;
  }

  const spinSpeed = isStressTesting ? 0.35 : 0.08;
  fanBlades.forEach(b => (b.rotation.z += spinSpeed));

  const time = Date.now() * 0.003;
  rgbMaterials.forEach((mat, idx) => {
    if (isStressTesting) {
      mat.color.setHex(0xff3d57);
      mat.emissive.setHex(0xff3d57);
      mat.emissiveIntensity = 1.2 + Math.sin(time * 4) * 0.4;
    } else if (rgbMode === 0) {
      const hex = idx % 2 === 0 ? 0xf5b700 : 0x00f0ff;
      mat.color.setHex(hex);
      mat.emissive.setHex(hex);
      mat.emissiveIntensity = 1.0;
    } else if (rgbMode === 1) {
      mat.color.setHSL((time * 0.2 + idx * 0.15) % 1, 0.9, 0.55);
      mat.emissive.copy(mat.color);
      mat.emissiveIntensity = 1.1;
    } else {
      mat.color.setHex(0x222530);
      mat.emissive.setHex(0x000000);
      mat.emissiveIntensity = 0;
    }
  });

  renderer.render(scene, camera);
}

function calculateStats() {
  const c = getSelectedPart('caseColor');
  const cpu = getSelectedPart('cpu');
  const gpu = getSelectedPart('gpu');
  const ram = getSelectedPart('ram');
  const cooler = getSelectedPart('cooler');
  const psu = getSelectedPart('psu');

  const totalPrice = c.price + cpu.price + gpu.price + ram.price + cooler.price + psu.price;
  const totalWatts = cpu.tdp + gpu.tdp + ram.tdp + 65;
  const perfScore = cpu.score + gpu.score + ram.score;

  const baseCpuTemp = Math.max(34, Math.round(32 + cpu.tdp * 0.12 - cooler.cooling * 0.4));
  const baseGpuTemp = Math.max(36, Math.round(35 + gpu.tdp * 0.07));

  const cs2Fps = Math.round(perfScore * 1.85);
  const stalkerFps = Math.round(perfScore * 0.48);

  return { totalPrice, totalWatts, psuWatts: psu.watts, baseCpuTemp, baseGpuTemp, cs2Fps, stalkerFps };
}

function renderPartsUI() {
  const container = document.getElementById('parts-container');
  if (!container) return;

  container.innerHTML = Object.entries(PC_PARTS).map(([key, group]) => `
    <div class="part-group">
      <div class="part-group-title">
        <span>${group.label}</span>
      </div>
      <div class="part-options">
        ${group.items.map(item => `
          <div class="part-option ${state[key] === item.id ? 'selected' : ''}" onclick="selectPart('${key}', '${item.id}')">
            <div>
              <div class="part-name">${item.name}</div>
              <div class="part-meta">${item.meta}</div>
            </div>
            <div class="part-price">${formatPrice(item.price)}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  updateSummaryUI();
}

function selectPart(groupKey, itemId) {
  state[groupKey] = itemId;
  renderPartsUI();
  rebuild3DModel();
}

function updateSummaryUI() {
  const stats = calculateStats();
  document.getElementById('total-build-price').textContent = formatPrice(stats.totalPrice);
  document.getElementById('tele-watts').textContent = `${stats.totalWatts} / ${stats.psuWatts}W`;
  document.getElementById('tele-watts').style.color = stats.totalWatts > stats.psuWatts ? 'var(--danger)' : 'var(--green)';

  if (!isStressTesting) {
    document.getElementById('tele-cpu-temp').textContent = `${stats.baseCpuTemp}°C`;
    document.getElementById('tele-gpu-temp').textContent = `${stats.baseGpuTemp}°C`;
    document.getElementById('tele-fps').textContent = `${stats.cs2Fps} FPS`;
  }
}

function runStressTest() {
  if (isStressTesting) return;
  const stats = calculateStats();
  if (stats.totalWatts > stats.psuWatts) {
    showToast('Увага! Потужності блоку живлення не вистачає для цієї збірки!');
    return;
  }

  isStressTesting = true;
  stressProgress = 0;
  const btn = document.getElementById('stress-test-btn');
  const bar = document.getElementById('stress-progress');
  const status = document.getElementById('stress-status');

  btn.disabled = true;
  btn.textContent = 'Тестування 100%...';

  const interval = setInterval(() => {
    stressProgress += 5;
    bar.style.width = `${stressProgress}%`;

    const loadRatio = stressProgress / 100;
    const curCpu = Math.round(stats.baseCpuTemp + 26 * loadRatio + Math.random() * 2);
    const curGpu = Math.round(stats.baseGpuTemp + 28 * loadRatio + Math.random() * 2);

    document.getElementById('tele-cpu-temp').textContent = `${curCpu}°C`;
    document.getElementById('tele-gpu-temp').textContent = `${curGpu}°C`;
    document.getElementById('tele-fps').textContent = `${stats.cs2Fps} FPS`;
    status.textContent = `Навантаження 100% • S.T.A.L.K.E.R. 2 (2K): ~${stats.stalkerFps} FPS`;

    if (stressProgress >= 100) {
      clearInterval(interval);
      isStressTesting = false;
      btn.disabled = false;
      btn.textContent = 'Запустити тест потужності';
      status.textContent = `Тест пройдено стабільно! CS2: ${stats.cs2Fps} FPS • S.T.A.L.K.E.R. 2: ${stats.stalkerFps} FPS`;
      showToast('Стрес-тест пройдено! Троттлінгу не виявлено.');
    }
  }, 160);
}

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const presetId = params.get('preset');
  if (presetId) {
    const found = READY_BUILDS.find(b => b.id === presetId);
    if (found) state = { ...found.preset };
  }

  renderPartsUI();
  initThreeScene();

  document.getElementById('toggle-glass-btn')?.addEventListener('click', (e) => {
    glassOpen = !glassOpen;
    e.target.textContent = glassOpen ? 'Закрити скло' : 'Зняти скло';
  });

  document.getElementById('toggle-rgb-btn')?.addEventListener('click', () => {
    rgbMode = (rgbMode + 1) % 3;
  });

  document.getElementById('stress-test-btn')?.addEventListener('click', runStressTest);

  document.getElementById('add-custom-build-btn')?.addEventListener('click', () => {
    const stats = calculateStats();
    const cpu = getSelectedPart('cpu').name;
    const gpu = getSelectedPart('gpu').name;
    addToCart({
      name: 'Кастомна збірка PotatoDrop 3D',
      price: stats.totalPrice,
      details: `${cpu} + ${gpu}`
    });
  });
});
