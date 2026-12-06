const POTATO_LOGO_SVG = `
<svg width="26" height="26" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M32 6C19 6 11 17 11 32C11 48 19 58 32 58C45 58 53 47 53 31C53 16 44 6 32 6Z" fill="#D99B26" stroke="#F5B700" stroke-width="3"/>
  <rect x="15" y="22" width="34" height="11" rx="5.5" fill="#08090C" stroke="#00F0FF" stroke-width="2.5"/>
  <circle cx="24" cy="27.5" r="2.5" fill="#00F0FF"/>
  <circle cx="40" cy="27.5" r="2.5" fill="#00F0FF"/>
  <path d="M25 42C28 45 36 45 39 42" stroke="#08090C" stroke-width="3" stroke-linecap="round"/>
  <circle cx="20" cy="14" r="1.5" fill="#7A5210"/>
  <circle cx="43" cy="48" r="2" fill="#7A5210"/>
</svg>`;

const READY_BUILDS = [
  {
    id: 'anti-potato',
    category: 'budget',
    tier: 'Анти-Картопля Lite',
    name: 'PotatoDrop Start',
    desc: 'Ідеальний старт для FullHD-геймінгу без фризів та компромісів у кіберспорті.',
    price: 27900,
    specs: {
      cpu: 'AMD Ryzen 5 5600',
      gpu: 'NVIDIA RTX 4060 8GB',
      ram: '16GB DDR4 3200MHz',
      ssd: '1TB NVMe PCIe 4.0'
    },
    fps: { cs2: '290 FPS', stalker2: '72 FPS', cyberpunk: '85 FPS' },
    preset: { caseColor: 'black', cpu: 'r5', gpu: 'rtx4060', ram: '16gb', cooler: 'air', psu: '650w' }
  },
  {
    id: 'fries-turbo',
    category: 'optimal',
    tier: 'Фрі Turbo • Хіт продажів',
    name: 'PotatoDrop Crispy',
    desc: 'Золотий стандарт для 2K-моніторів: високий FPS, холодна робота та яскравий ARGB.',
    price: 46500,
    specs: {
      cpu: 'AMD Ryzen 5 7500F',
      gpu: 'NVIDIA RTX 4070 Super 12GB',
      ram: '32GB DDR5 6000MHz',
      ssd: '1TB NVMe Gen4'
    },
    fps: { cs2: '410 FPS', stalker2: '105 FPS', cyberpunk: '124 FPS' },
    preset: { caseColor: 'white', cpu: 'r7', gpu: 'rtx4070s', ram: '32gb', cooler: 'aio', psu: '750w' }
  },
  {
    id: 'puree-silent',
    category: 'work',
    tier: 'Пюрешка Silent',
    name: 'PotatoDrop Studio',
    desc: 'Безшумна робоча станція для монтажу 4K, 3D-рендеру та нічних ігрових сесій.',
    price: 54900,
    specs: {
      cpu: 'Intel Core i7-14700K',
      gpu: 'NVIDIA RTX 4070 Ti Super',
      ram: '64GB DDR5 6000MHz',
      ssd: '2TB NVMe Pro'
    },
    fps: { cs2: '460 FPS', stalker2: '118 FPS', cyberpunk: '138 FPS' },
    preset: { caseColor: 'black', cpu: 'i7', gpu: 'rtx4070s', ram: '64gb', cooler: 'aio', psu: '850w' }
  },
  {
    id: 'cyber-bulba',
    category: 'ultra',
    tier: 'Кібер-Бульба Ultra',
    name: 'PotatoDrop Overlord',
    desc: 'Абсолютний флагман для 4K Ultra з трасуванням променів та стримінгу.',
    price: 92000,
    specs: {
      cpu: 'AMD Ryzen 7 7800X3D',
      gpu: 'NVIDIA RTX 4080 Super 16GB',
      ram: '64GB DDR5 EXPO',
      ssd: '2TB NVMe Gen5'
    },
    fps: { cs2: '580 FPS', stalker2: '148 FPS', cyberpunk: '165 FPS' },
    preset: { caseColor: 'white', cpu: 'r7x3d', gpu: 'rtx4080s', ram: '64gb', cooler: 'aio', psu: '1000w' }
  }
];

const PC_PARTS = {
  caseColor: {
    label: 'Корпус Panorama Glass',
    items: [
      { id: 'black', name: 'Obsidian Black', meta: 'Загартоване скло + 4 кулери', price: 3200, score: 0, tdp: 0, color: 0x151821 },
      { id: 'white', name: 'Snow Potato White', meta: 'Білий акваріум + ARGB', price: 3600, score: 0, tdp: 0, color: 0xe6eaf2 }
    ]
  },
  cpu: {
    label: 'Процесор (CPU)',
    items: [
      { id: 'r5', name: 'AMD Ryzen 5 5600', meta: '6 ядер / 12 потоків • 4.4 GHz', price: 4800, score: 65, tdp: 65 },
      { id: 'r7', name: 'AMD Ryzen 5 7500F', meta: '6 ядер AM5 • 5.0 GHz', price: 7400, score: 85, tdp: 65 },
      { id: 'i7', name: 'Intel Core i7-14700K', meta: '20 ядер • 5.6 GHz', price: 15800, score: 112, tdp: 190 },
      { id: 'r7x3d', name: 'AMD Ryzen 7 7800X3D', meta: '3D V-Cache король ігор', price: 17500, score: 125, tdp: 120 }
    ]
  },
  gpu: {
    label: 'Відеокарта (GPU)',
    items: [
      { id: 'rtx4060', name: 'RTX 4060 Dual OC 8GB', meta: '2 вентилятори • DLSS 3', price: 13200, score: 70, tdp: 115, fans: 2 },
      { id: 'rtx4070s', name: 'RTX 4070 Super Gaming 12GB', meta: '3 вентилятори • 2K Ultra', price: 26500, score: 115, tdp: 220, fans: 3 },
      { id: 'rtx4080s', name: 'RTX 4080 Super ROG 16GB', meta: '3 вентилятори • 4K RayTracing', price: 46900, score: 160, tdp: 320, fans: 3 }
    ]
  },
  ram: {
    label: 'Оперативна памʼять (RAM)',
    items: [
      { id: '16gb', name: '16GB DDR5 RGB (2x8GB)', meta: '5600 MHz • 2 планки', price: 2600, score: 10, tdp: 10, sticks: 2 },
      { id: '32gb', name: '32GB DDR5 RGB (2x16GB)', meta: '6000 MHz CL30 • 2 планки', price: 4700, score: 20, tdp: 12, sticks: 2 },
      { id: '64gb', name: '64GB DDR5 RGB (4x16GB)', meta: '6000 MHz • Повні 4 слоти', price: 9200, score: 28, tdp: 20, sticks: 4 }
    ]
  },
  cooler: {
    label: 'Охолодження CPU',
    items: [
      { id: 'air', name: 'Баштовий кулер ARGB 120mm', meta: '4 теплові трубки • до 180W', price: 1400, cooling: 12, type: 'air' },
      { id: 'aio', name: 'Рідинна СРО 360mm Frozen', meta: '3 радіаторні кулери • LCD помпа', price: 4300, cooling: 26, type: 'aio' }
    ]
  },
  psu: {
    label: 'Блок живлення (PSU)',
    items: [
      { id: '650w', name: '650W 80+ Bronze', meta: 'Базовий запас надійності', price: 2400, watts: 650 },
      { id: '750w', name: '750W 80+ Gold Modular', meta: 'Японські конденсатори', price: 3900, watts: 750 },
      { id: '850w', name: '850W 80+ Gold ATX 3.0', meta: 'Кабель 12VHPWR в комплекті', price: 4800, watts: 850 },
      { id: '1000w', name: '1000W 80+ Platinum', meta: 'Максимальний запас під розгін', price: 6900, watts: 1000 }
    ]
  }
};
