function createBuildCardHTML(build) {
  return `
    <div class="card build-card">
      <div>
        <div class="build-tier">${build.tier}</div>
        <h3 style="font-size:1.35rem; margin-bottom:8px;">${build.name}</h3>
        <p style="color:var(--muted); font-size:0.88rem; line-height:1.5;">${build.desc}</p>
        <ul class="build-specs">
          <li><strong>CPU:</strong> ${build.specs.cpu}</li>
          <li><strong>GPU:</strong> ${build.specs.gpu}</li>
          <li><strong>RAM:</strong> ${build.specs.ram}</li>
          <li><strong>SSD:</strong> ${build.specs.ssd}</li>
        </ul>
        <div class="fps-pills">
          <span class="fps-pill">CS2: ${build.fps.cs2}</span>
          <span class="fps-pill">S.T.A.L.K.E.R. 2: ${build.fps.stalker2}</span>
          <span class="fps-pill">CP2077: ${build.fps.cyberpunk}</span>
        </div>
      </div>
      <div class="build-footer">
        <div class="price">${formatPrice(build.price)}</div>
        <div style="display:flex; gap:8px;">
          <a href="configurator.html?preset=${build.id}" class="btn btn-secondary btn-sm">В 3D</a>
          <button class="btn btn-primary btn-sm" onclick='addToCart(${JSON.stringify({
            name: build.name,
            price: build.price,
            details: `${build.specs.cpu} + ${build.specs.gpu}`
          })})'>Купити</button>
        </div>
      </div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  const popularContainer = document.getElementById('popular-builds');
  if (popularContainer) {
    popularContainer.innerHTML = READY_BUILDS.slice(0, 3).map(createBuildCardHTML).join('');
  }

  const catalogGrid = document.getElementById('catalog-grid');
  if (catalogGrid) {
    const renderCatalog = (filter = 'all') => {
      const list = filter === 'all' ? READY_BUILDS : READY_BUILDS.filter(b => b.category === filter);
      catalogGrid.innerHTML = list.map(createBuildCardHTML).join('');
    };

    renderCatalog();

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCatalog(btn.dataset.filter);
      });
    });
  }
});
