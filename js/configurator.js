const CONFIG_ITEMS = {
  cpu: ['r5', 'r7', 'i7', 'r7x3d'],
  gpu: ['rtx4060', 'rtx4070s', 'rtx4080s', 'rx7600'],
  ram: ['16gb', '32gb', '32gb4', '64gb'],
  storage: ['nvme1', 'nvme2', 'nvme4'],
  board: ['b550', 'b650', 'z790'],
  psu: ['650w', '750w', '850w', '1000w']
};

const selectedParts = {};

function getPart(group, id) {
  return PC_PARTS[group].items.find(item => item.id === id);
}

function fillSelect(group) {
  const select = document.getElementById(group);
  const items = CONFIG_ITEMS[group].map(id => getPart(group, id));

  select.innerHTML = items.map(item =>
    `<option value="${item.id}">${item.name} — ${formatPrice(item.price)}</option>`
  ).join('');

  select.addEventListener('change', () => {
    selectedParts[group] = select.value;
    updateSummary();
  });

  selectedParts[group] = select.value;
}

function updateSummary() {
  let total = 0;
  const summary = document.getElementById('build-summary');

  summary.innerHTML = Object.entries(selectedParts).map(([group, id]) => {
    const part = getPart(group, id);
    total += part.price;
    return `<div class="summary-line"><span>${PC_PARTS[group].label}</span><strong>${part.name}</strong></div>`;
  }).join('');

  document.getElementById('total-price').textContent = formatPrice(total);
}

function loadPreset() {
  const presetId = new URLSearchParams(location.search).get('preset');
  const build = READY_BUILDS.find(item => item.id === presetId);
  if (!build) return;

  Object.entries(build.preset).forEach(([group, id]) => {
    const select = document.getElementById(group);
    if (select && [...select.options].some(option => option.value === id)) {
      select.value = id;
      selectedParts[group] = id;
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  Object.keys(CONFIG_ITEMS).forEach(fillSelect);
  loadPreset();
  updateSummary();

  document.getElementById('add-build').addEventListener('click', () => {
    const parts = Object.entries(selectedParts).map(([group, id]) => getPart(group, id));
    const total = parts.reduce((sum, part) => sum + part.price, 0);
    const details = parts.map(part => part.name).join(', ');

    addToCart({ name: 'Власна збірка PotatoDrop', price: total, details });
  });
});
