function createBuildCardHTML(build) {
  return `<article class="card build-card">
    <div><div class="build-tier">${build.tier}</div><h3 class="build-card-title">${build.name}</h3>
      <p class="build-description">${build.desc}</p>
      <ul class="build-specs">
        <li><strong>CPU:</strong> ${build.specs.cpu}</li><li><strong>GPU:</strong> ${build.specs.gpu}</li>
        <li><strong>RAM:</strong> ${build.specs.ram}</li><li><strong>SSD:</strong> ${build.specs.ssd}</li>
      </ul>
      <div class="fps-disclaimer">Орієнтовні діапазони FPS, не гарантія. Залежать від роздільності, пресету, патчів та сцени:</div>
      <div class="fps-pills"><span class="fps-pill">CS2: ${build.fps.cs2}</span><span class="fps-pill">S.T.A.L.K.E.R. 2: ${build.fps.stalker2}</span><span class="fps-pill">Cyberpunk: ${build.fps.cyberpunk}</span></div>
    </div>
    <div class="build-footer"><div class="price">${formatPrice(build.price)}</div><div class="build-actions">
      <a href="configurator.html?preset=${build.id}" class="btn btn-secondary btn-sm">Налаштувати</a>
      <button class="btn btn-primary btn-sm" onclick='addToCart(${JSON.stringify({name:build.name,price:build.price,details:`${build.specs.cpu} + ${build.specs.gpu}`})})'>У кошик</button>
    </div></div></article>`;
}
document.addEventListener('DOMContentLoaded', () => {
  const popular = document.getElementById('popular-builds');
  if (popular) popular.innerHTML = READY_BUILDS.slice(0,3).map(createBuildCardHTML).join('');
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;
  const search = document.getElementById('catalog-search');
  const sort = document.getElementById('catalog-sort');
  let filter='all';
  const render = () => {
    let list = READY_BUILDS.filter(b => (filter==='all'||b.category===filter) &&
      (!search?.value || (b.name+' '+b.desc+' '+Object.values(b.specs).join(' ')).toLowerCase().includes(search.value.toLowerCase())));
    if (sort?.value==='price-up') list.sort((a,b)=>a.price-b.price);
    if (sort?.value==='price-down') list.sort((a,b)=>b.price-a.price);
    grid.innerHTML = list.length ? list.map(createBuildCardHTML).join('') : '<div class="card">За цим запитом збірок не знайдено.</div>';
  };
  document.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('.filter-btn').forEach(x=>x.classList.remove('active'));
    btn.classList.add('active'); filter=btn.dataset.filter; render();
  }));
  search?.addEventListener('input',render); sort?.addEventListener('change',render); render();
});
