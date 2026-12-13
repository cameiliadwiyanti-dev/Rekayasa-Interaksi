let currentPage = 'beranda';
let currentGalleryIndex = 0;
let currentSpeciesId = 'mahoni';
let selectedTree = TREES_DATA[0];

let gisMap = null;
let gisLayerGroup = null;
let gisVectorLayer = null;
let gisSatelliteLayer = null;
let gisBaseMode = 'vektor';
let mapSearchAttr = 'semua';
let activeSpeciesFilter = null;

let laporMiniMap = null;
let laporMarker = null;
let afiliasiMiniMap = null;
let afiliasiMarker = null;
let contactOfficeMap = null;
let contactVectorLayer = null;
let contactSatLayer = null;

let currentReportTab = 'kondisi';
let pendingSubmitType = 'kondisi';
let streetViewPanX = 0;

function navigateTo(pageId) {
  currentPage = pageId;

  document.querySelectorAll('.page-view').forEach((el) => el.classList.add('hidden'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.nav-link').forEach((btn) => {
    const isActive = btn.getAttribute('data-nav') === pageId;
    btn.classList.toggle('text-forest-800', isActive);
    btn.classList.toggle('font-semibold', isActive);
    btn.classList.toggle('border-b-2', isActive);
    btn.classList.toggle('border-forest-800', isActive);
    btn.classList.toggle('text-slate-600', !isActive);
    btn.classList.toggle('hover:text-forest-800', !isActive);
  });

  document.querySelectorAll('[data-nav-mobile]').forEach((btn) => {
    const isActive = btn.getAttribute('data-nav-mobile') === pageId;
    btn.classList.toggle('bg-forest-50', isActive);
    btn.classList.toggle('text-forest-800', isActive);
    btn.classList.toggle('font-semibold', isActive);
    btn.classList.toggle('text-slate-700', !isActive);
  });

  const drawer = document.getElementById('mobile-nav-drawer');
  if (drawer && !drawer.classList.contains('hidden')) {
    toggleMobileMenu(false);
  }

  window.scrollTo({ top: 0, behavior: 'instant' });

  if (pageId === 'peta') {
    setTimeout(() => {
      initGisMap();
      if (gisMap) gisMap.invalidateSize();
    }, 60);
  } else if (pageId === 'katalog') {
    renderCatalogGrid();
  } else if (pageId === 'lapor') {
    setTimeout(() => {
      initReportMaps();
      if (laporMiniMap) laporMiniMap.invalidateSize();
      if (afiliasiMiniMap) afiliasiMiniMap.invalidateSize();
    }, 60);
  } else if (pageId === 'kontak') {
    setTimeout(() => {
      initContactMap();
      if (contactOfficeMap) contactOfficeMap.invalidateSize();
    }, 60);
  }
}

function toggleMobileMenu(forceState) {
  const drawer = document.getElementById('mobile-nav-drawer');
  const openIcon = document.getElementById('mobile-icon-open');
  const closeIcon = document.getElementById('mobile-icon-close');
  const willOpen = typeof forceState === 'boolean' ? forceState : drawer.classList.contains('hidden');
  drawer.classList.toggle('hidden', !willOpen);
  openIcon.classList.toggle('hidden', willOpen);
  closeIcon.classList.toggle('hidden', !willOpen);
}

function renderHomeDominantSpecies() {
  const container = document.getElementById('home-dominant-species');
  if (!container) return;
  const topThree = SPECIES_DATA.slice(0, 3);
  container.innerHTML = topThree
    .map(
      (sp) => `
      <article onclick="openSpeciesDetail('${sp.id}')" class="group cursor-pointer rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-forest-600 hover:shadow-md transition-all duration-150 flex flex-col">
        <div class="h-44 overflow-hidden bg-slate-100">
          <img src="${sp.image}" alt="${sp.name}" referrerPolicy="no-referrer" onerror="this.src=window.FALLBACK_TREE_SVG" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>
        <div class="p-5 flex-1 flex flex-col">
          <div class="flex items-baseline justify-between gap-2">
            <h3 class="font-display font-bold text-lg text-slate-900 group-hover:text-forest-800">${sp.name}</h3>
            <span class="text-xs font-semibold text-forest-700 tabular-nums whitespace-nowrap">${sp.total} Pohon</span>
          </div>
          <p class="text-xs italic text-slate-500 mt-0.5">${sp.latin} · ${sp.type}</p>
          <p class="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-2 flex-1">${sp.shortDesc}</p>
        </div>
      </article>
    `
    )
    .join('');
}

function updateGalleryUI() {
  const slide = GALLERY_SLIDES[currentGalleryIndex];
  document.getElementById('gallery-img').src = slide.image;
  document.getElementById('gallery-img').alt = slide.title;
  document.getElementById('gallery-zone').textContent = slide.zone;
  document.getElementById('gallery-title').textContent = slide.title;
  document.getElementById('gallery-desc').textContent = slide.desc;
  document.getElementById('gallery-counter').textContent = `Lokasi ${currentGalleryIndex + 1} dari ${GALLERY_SLIDES.length}`;

  const dots = document.getElementById('gallery-dots').children;
  Array.from(dots).forEach((btn, idx) => {
    btn.textContent = idx === 0 ? 'Alun-Alun' : idx === 1 ? 'Jl. Ijen' : 'Tugu';
    btn.className =
      idx === currentGalleryIndex
        ? 'px-3 py-1 text-xs font-semibold rounded-md bg-forest-800 text-white transition-colors'
        : 'px-3 py-1 text-xs font-medium rounded-md text-slate-600 hover:bg-slate-100 transition-colors';
  });
}

function changeGallerySlide(delta) {
  currentGalleryIndex = (currentGalleryIndex + delta + GALLERY_SLIDES.length) % GALLERY_SLIDES.length;
  updateGalleryUI();
}

function setGallerySlide(idx) {
  currentGalleryIndex = idx;
  updateGalleryUI();
}

function openGalleryOnMap() {
  const slide = GALLERY_SLIDES[currentGalleryIndex];
  const tree = TREES_DATA.find((t) => t.id === slide.treeId) || TREES_DATA[0];
  navigateTo('peta');
  setTimeout(() => {
    focusTreeOnMap(tree);
  }, 150);
}

function initGisMap() {
  if (gisMap) {
    renderGisMarkers();
    return;
  }

  gisMap = L.map('gis-map', {
    center: [-7.9797, 112.6304],
    zoom: 13,
    zoomControl: false
  });

  gisVectorLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
  });

  gisSatelliteLayer = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
      attribution: 'Tiles &copy; Esri',
      maxZoom: 19
    }
  );

  gisVectorLayer.addTo(gisMap);
  gisLayerGroup = L.layerGroup().addTo(gisMap);

  setMapBaseLayer('vektor');
  renderGisMarkers();
  renderPopularResults();
}

function setMapBaseLayer(mode) {
  gisBaseMode = mode;
  if (gisMap) {
    if (mode === 'satelit') {
      if (gisMap.hasLayer(gisVectorLayer)) gisMap.removeLayer(gisVectorLayer);
      if (!gisMap.hasLayer(gisSatelliteLayer)) gisSatelliteLayer.addTo(gisMap);
    } else {
      if (gisMap.hasLayer(gisSatelliteLayer)) gisMap.removeLayer(gisSatelliteLayer);
      if (!gisMap.hasLayer(gisVectorLayer)) gisVectorLayer.addTo(gisMap);
    }
  }

  const activeCls = 'bg-forest-800 text-white';
  const idleCls = 'text-slate-600 hover:text-slate-900 bg-white';

  const vBtn = document.getElementById('btn-mode-vektor');
  const sBtn = document.getElementById('btn-mode-satelit');
  const vmBtn = document.getElementById('btn-mode-vektor-m');
  const smBtn = document.getElementById('btn-mode-satelit-m');

  [vBtn, vmBtn].forEach((b) => {
    if (b) {
      b.className = `px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
        mode === 'vektor' ? activeCls : idleCls
      }`;
    }
  });
  [sBtn, smBtn].forEach((b) => {
    if (b) {
      b.className = `px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
        mode === 'satelit' ? activeCls : idleCls
      }`;
    }
  });
}

function getFilteredTrees() {
  const q = (document.getElementById('map-search-input')?.value || '').trim().toLowerCase();
  const statusFilter = document.getElementById('map-status-select')?.value || 'Semua';

  return TREES_DATA.filter((tree) => {
    if (activeSpeciesFilter && tree.speciesId !== activeSpeciesFilter) return false;
    if (statusFilter !== 'Semua' && tree.status !== statusFilter) return false;

    if (!q) return true;
    if (mapSearchAttr === 'lokal') return tree.name.toLowerCase().includes(q) || tree.location.toLowerCase().includes(q);
    if (mapSearchAttr === 'ilmiah') return tree.latin.toLowerCase().includes(q);
    if (mapSearchAttr === 'id') return tree.id.toLowerCase().includes(q);
    return (
      tree.name.toLowerCase().includes(q) ||
      tree.latin.toLowerCase().includes(q) ||
      tree.location.toLowerCase().includes(q) ||
      tree.id.toLowerCase().includes(q)
    );
  });
}

function renderGisMarkers() {
  if (!gisMap || !gisLayerGroup) return;
  gisLayerGroup.clearLayers();

  const filtered = getFilteredTrees();

  document.getElementById('count-sangat-sehat').textContent = TREES_DATA.filter((t) => t.status === 'Sangat Sehat').length;
  document.getElementById('count-sehat').textContent = TREES_DATA.filter((t) => t.status === 'Sehat').length;
  document.getElementById('count-sakit-ringan').textContent = TREES_DATA.filter((t) => t.status === 'Sakit Ringan').length;
  document.getElementById('count-sakit-parah').textContent = TREES_DATA.filter((t) => t.status === 'Sakit Parah').length;

  const activeBar = document.getElementById('map-active-filter-bar');
  const statusFilter = document.getElementById('map-status-select').value;
  const q = document.getElementById('map-search-input').value.trim();
  document.getElementById('map-clear-search').classList.toggle('hidden', !q && !activeSpeciesFilter && statusFilter === 'Semua');

  if (activeSpeciesFilter || statusFilter !== 'Semua') {
    const spObj = SPECIES_DATA.find((s) => s.id === activeSpeciesFilter);
    const parts = [];
    if (spObj) parts.push(`Spesies: ${spObj.name}`);
    if (statusFilter !== 'Semua') parts.push(`Status: ${statusFilter}`);
    document.getElementById('map-active-filter-text').textContent = `${parts.join(' · ')} (${filtered.length} titik)`;
    activeBar.classList.remove('hidden');
    activeBar.classList.add('flex');
  } else {
    activeBar.classList.add('hidden');
    activeBar.classList.remove('flex');
  }

  filtered.forEach((tree) => {
    const color = STATUS_COLORS[tree.status] || '#16A34A';
    const icon = L.divIcon({
      className: 'custom-tree-pin',
      html: `<div class="tree-pin-marker" style="width:18px;height:18px;border-radius:9999px;background:${color};border:3px solid #FFFFFF;box-shadow:0 2px 6px rgba(0,0,0,0.35);cursor:pointer;"></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9]
    });

    const marker = L.marker([tree.lat, tree.lng], { icon });
    marker.bindTooltip(`${tree.name} (${tree.id})`, { direction: 'top', offset: [0, -8] });
    marker.on('click', () => {
      focusTreeOnMap(tree);
    });
    marker.addTo(gisLayerGroup);
  });
}

function focusTreeOnMap(tree) {
  selectedTree = tree;
  if (gisMap) {
    gisMap.flyTo([tree.lat, tree.lng], 15, { duration: 0.5 });
  }
  openTreeDetailCard(tree);
}

function openTreeDetailCard(tree) {
  selectedTree = tree;
  document.getElementById('tdc-img').src = tree.image;
  document.getElementById('tdc-name').textContent = tree.name;
  document.getElementById('tdc-latin').textContent = tree.latin;
  document.getElementById('tdc-id').textContent = tree.id;
  document.getElementById('tdc-height').textContent = tree.height;
  document.getElementById('tdc-diameter').textContent = tree.diameter;
  document.getElementById('tdc-location').textContent = tree.location;

  const badge = document.getElementById('tdc-status-badge');
  const color = STATUS_COLORS[tree.status] || '#16A34A';
  const badgeTextColor =
    tree.status === 'Sakit Parah'
      ? 'text-red-700'
      : tree.status === 'Sakit Ringan'
      ? 'text-amber-700'
      : 'text-forest-800';
  badge.className = `absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white shadow-sm ${badgeTextColor}`;
  badge.innerHTML = `<span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${color}"></span><span>${tree.status}</span>`;

  document.getElementById('tree-detail-card').classList.remove('hidden');
}

function closeTreeDetailCard() {
  document.getElementById('tree-detail-card').classList.add('hidden');
}

function toggleFilterPanel(forceState) {
  const panel = document.getElementById('map-filter-panel');
  const show = typeof forceState === 'boolean' ? forceState : panel.classList.contains('hidden');
  panel.classList.toggle('hidden', !show);
  if (show) renderPopularResults();
}

function setSearchAttr(attr) {
  mapSearchAttr = attr;
  document.querySelectorAll('.attr-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-attr') === attr;
    btn.className = isActive
      ? 'attr-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-forest-800 text-white transition-colors whitespace-nowrap'
      : 'attr-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors whitespace-nowrap';
  });
  applyMapFilters();
}

function handleMapSearchInput() {
  applyMapFilters();
  renderPopularResults();
}

function applyMapFilters() {
  renderGisMarkers();
  renderPopularResults();
}

function quickFilterStatus(status) {
  const select = document.getElementById('map-status-select');
  select.value = select.value === status ? 'Semua' : status;
  applyMapFilters();
}

function clearMapFilters() {
  activeSpeciesFilter = null;
  document.getElementById('map-search-input').value = '';
  document.getElementById('map-status-select').value = 'Semua';
  setSearchAttr('semua');
  applyMapFilters();
  recenterGisMap();
}

function renderPopularResults() {
  const container = document.getElementById('map-popular-results');
  if (!container) return;
  const matches = getFilteredTrees();
  const q = document.getElementById('map-search-input').value.trim();

  if (!q && matches.length === TREES_DATA.length) {
    const shortcuts = [
      { label: 'Pohon Mahoni · Jl. Ijen Boulevard', treeId: 'MLG-TR-1042', highlight: true },
      { label: 'Pohon Trembesi · Alun-Alun Malang', treeId: 'MLG-TR-1089' },
      { label: 'Palem Raja · Bundaran Tugu Malang', treeId: 'MLG-TR-1018' },
      { label: 'Pohon Tanjung · Kayutangan Heritage', treeId: 'MLG-TR-1150' },
      { label: 'Pohon Ki Acret · Jl. Soekarno Hatta', treeId: 'MLG-TR-1127' }
    ];
    container.innerHTML = shortcuts
      .map((item) => {
        const t = TREES_DATA.find((x) => x.id === item.treeId);
        return `
          <button type="button" onclick="selectTreeFromFilter('${item.treeId}')" class="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs font-medium transition-colors ${
            item.highlight ? 'bg-forest-50 text-forest-800 font-semibold' : 'text-slate-700 hover:bg-slate-50'
          }">
            <svg class="w-4 h-4 text-forest-700 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            <span class="truncate">${item.label}</span>
            <span class="ml-auto text-[11px] font-mono text-slate-400 shrink-0">${t ? t.id : ''}</span>
          </button>
        `;
      })
      .join('');
    return;
  }

  if (matches.length === 0) {
    container.innerHTML = '<p class="text-xs text-slate-500 py-2 px-1">Tidak ditemukan pohon yang cocok.</p>';
    return;
  }

  container.innerHTML = matches
    .slice(0, 6)
    .map(
      (t) => `
      <button type="button" onclick="selectTreeFromFilter('${t.id}')" class="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs text-slate-700 hover:bg-forest-50 hover:text-forest-900 transition-colors">
        <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${STATUS_COLORS[t.status]}"></span>
        <span class="truncate font-medium">${t.name} — ${t.location}</span>
        <span class="ml-auto font-mono text-[11px] text-slate-400 shrink-0">${t.id}</span>
      </button>
    `
    )
    .join('');
}

function selectTreeFromFilter(treeId) {
  const t = TREES_DATA.find((x) => x.id === treeId);
  if (t) {
    toggleFilterPanel(false);
    focusTreeOnMap(t);
  }
}

function toggleLegendBody() {
  const body = document.getElementById('legend-body');
  const chev = document.getElementById('legend-chevron');
  const hidden = body.classList.toggle('hidden');
  chev.style.transform = hidden ? 'rotate(180deg)' : 'rotate(0deg)';
}

function recenterGisMap() {
  if (gisMap) gisMap.flyTo([-7.9797, 112.6304], 13, { duration: 0.45 });
}

function zoomGisMap(delta) {
  if (gisMap) gisMap.setZoom(gisMap.getZoom() + delta);
}

function openSelectedTreeSpecies() {
  if (selectedTree && selectedTree.speciesId) {
    openSpeciesDetail(selectedTree.speciesId);
  }
}

function reportSelectedTree() {
  navigateTo('lapor');
  switchReportTab('kondisi');
  if (selectedTree) {
    document.getElementById('lapor-patokan').value = `Pohon ${selectedTree.name} (${selectedTree.id}) di ${selectedTree.location}`;
    setTimeout(() => {
      updateLaporPin(selectedTree.lat, selectedTree.lng);
    }, 120);
  }
}

function openStreetViewModal() {
  const modal = document.getElementById('streetview-modal');
  if (selectedTree) {
    document.getElementById('sv-address').textContent = selectedTree.svAddress || selectedTree.location;
    document.getElementById('sv-zone-title').textContent = selectedTree.location;
  }
  streetViewPanX = 0;
  panStreetView(0, true);
  document.getElementById('sv-pin-toast').classList.add('hidden');
  modal.classList.remove('hidden');
}

function closeStreetViewModal() {
  document.getElementById('streetview-modal').classList.add('hidden');
}

function panStreetView(delta, reset = false) {
  streetViewPanX = reset ? 0 : Math.max(-14, Math.min(14, streetViewPanX + delta));
  document.getElementById('sv-pan-container').style.transform = `scale(1.14) translateX(${streetViewPanX}%)`;
}

function showStreetViewPinInfo(status, title, desc) {
  document.getElementById('sv-toast-title').textContent = `${status} · ${title}`;
  document.getElementById('sv-toast-desc').textContent = desc;
  document.getElementById('sv-pin-toast').classList.remove('hidden');
}

function renderCatalogGrid() {
  const q = (document.getElementById('catalog-search-input')?.value || '').trim().toLowerCase();
  const typeFilter = document.getElementById('catalog-type-filter')?.value || 'Semua';
  const consFilter = document.getElementById('catalog-conservation-filter')?.value || 'Semua';

  const filtered = SPECIES_DATA.filter((sp) => {
    if (typeFilter !== 'Semua' && sp.type !== typeFilter) return false;
    if (consFilter !== 'Semua' && sp.conservation !== consFilter) return false;
    if (q && !sp.name.toLowerCase().includes(q) && !sp.latin.toLowerCase().includes(q)) return false;
    return true;
  });

  const grid = document.getElementById('catalog-grid');
  const empty = document.getElementById('catalog-empty');
  if (!grid || !empty) return;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  grid.innerHTML = filtered
    .map(
      (sp) => `
      <article class="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:border-forest-600 transition-colors shadow-2xs">
        <div class="relative h-52 bg-slate-100 overflow-hidden">
          <img src="${sp.image}" alt="${sp.name}" referrerPolicy="no-referrer" onerror="this.src=window.FALLBACK_TREE_SVG" class="w-full h-full object-cover" />
        </div>
        <div class="p-5 flex-1 flex flex-col">
          <p class="text-xs font-medium text-forest-700 mb-1">${sp.type}</p>
          <div class="flex items-baseline justify-between gap-2">
            <h3 class="font-display font-bold text-xl text-slate-900">${sp.name}</h3>
            <span class="text-xs font-semibold text-forest-800 tabular-nums whitespace-nowrap">Total: ${sp.total} Pohon</span>
          </div>
          <p class="text-sm italic text-slate-500 mt-0.5">${sp.latin}</p>
          <p class="mt-3 text-sm text-slate-600 leading-relaxed flex-1">${sp.shortDesc}</p>
          <button type="button" onclick="openSpeciesDetail('${sp.id}')" class="mt-5 w-full py-2.5 px-4 rounded-lg border border-emerald-200 bg-forest-50 hover:bg-forest-800 text-forest-900 hover:text-white font-semibold text-sm transition-colors">
            Detail Spesies
          </button>
        </div>
      </article>
    `
    )
    .join('');
}

function resetCatalogFilters() {
  document.getElementById('catalog-search-input').value = '';
  document.getElementById('catalog-type-filter').value = 'Semua';
  document.getElementById('catalog-conservation-filter').value = 'Semua';
  renderCatalogGrid();
}

function openSpeciesDetail(speciesId) {
  const sp = SPECIES_DATA.find((s) => s.id === speciesId) || SPECIES_DATA[0];
  currentSpeciesId = sp.id;

  if (currentPage !== 'katalog') {
    navigateTo('katalog');
  }

  document.getElementById('katalog-list-view').classList.add('hidden');
  document.getElementById('katalog-detail-view').classList.remove('hidden');

  document.getElementById('sd-name').textContent = sp.name;
  document.getElementById('sd-latin').textContent = sp.latin;
  document.getElementById('sd-traits').textContent = sp.traits;
  document.getElementById('sd-img-main').src = sp.image;
  document.getElementById('sd-img-leaf').src = sp.image;
  document.getElementById('sd-img-bark').src = sp.image;
  document.getElementById('sd-total').textContent = sp.total;
  document.getElementById('sd-spread').textContent = sp.spread;
  document.getElementById('sd-health').textContent = sp.healthRate;
  document.getElementById('sd-conservation').textContent = sp.conservation;

  document.getElementById('sd-physical').innerHTML = sp.physical.map((line) => `<p>${line}</p>`).join('');
  document.getElementById('sd-ecology').innerHTML = sp.ecology.map((line) => `<p>${line}</p>`).join('');
  document.getElementById('sd-map-cta-label').textContent = `Lihat ${sp.total} Pohon ${sp.name} di Peta GIS`;

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function closeSpeciesDetail() {
  document.getElementById('katalog-detail-view').classList.add('hidden');
  document.getElementById('katalog-list-view').classList.remove('hidden');
}

function viewSpeciesOnGisMap() {
  activeSpeciesFilter = currentSpeciesId;
  navigateTo('peta');
  setTimeout(() => {
    renderGisMarkers();
    const firstTree = TREES_DATA.find((t) => t.speciesId === currentSpeciesId);
    if (firstTree) focusTreeOnMap(firstTree);
  }, 150);
}

function switchReportTab(tab) {
  currentReportTab = tab;
  const isKondisi = tab === 'kondisi';

  const btnKondisi = document.getElementById('tab-btn-kondisi');
  const btnAfiliasi = document.getElementById('tab-btn-afiliasi');
  const formKondisi = document.getElementById('form-lapor-kondisi');
  const formAfiliasi = document.getElementById('form-lapor-afiliasi');

  btnKondisi.className = isKondisi
    ? 'py-4 px-3 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors bg-forest-800 text-white'
    : 'py-4 px-3 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors bg-white text-slate-700 hover:bg-slate-50';

  btnAfiliasi.className = !isKondisi
    ? 'py-4 px-3 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors bg-forest-800 text-white'
    : 'py-4 px-3 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors bg-white text-slate-700 hover:bg-slate-50';

  formKondisi.classList.toggle('hidden', !isKondisi);
  formAfiliasi.classList.toggle('hidden', isKondisi);

  setTimeout(() => {
    if (laporMiniMap) laporMiniMap.invalidateSize();
    if (afiliasiMiniMap) afiliasiMiniMap.invalidateSize();
  }, 50);
}

function initReportMaps() {
  if (!laporMiniMap) {
    laporMiniMap = L.map('lapor-mini-map', {
      center: [-7.9797, 112.6304],
      zoom: 14,
      zoomControl: true
    });
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Esri'
    }).addTo(laporMiniMap);

    laporMarker = L.marker([-7.9797, 112.6304]).addTo(laporMiniMap);
    laporMiniMap.on('click', (e) => {
      updateLaporPin(e.latlng.lat, e.latlng.lng);
    });
  }

  if (!afiliasiMiniMap) {
    afiliasiMiniMap = L.map('afiliasi-mini-map', {
      center: [-7.9772, 112.6341],
      zoom: 14,
      zoomControl: true
    });
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Esri'
    }).addTo(afiliasiMiniMap);

    afiliasiMarker = L.marker([-7.9772, 112.6341]).addTo(afiliasiMiniMap);
    afiliasiMiniMap.on('click', (e) => {
      afiliasiMarker.setLatLng(e.latlng);
      document.getElementById('afiliasi-coords-label').textContent = `${e.latlng.lat.toFixed(5)}, ${e.latlng.lng.toFixed(5)}`;
    });
  }
}

function updateLaporPin(lat, lng) {
  if (laporMarker && laporMiniMap) {
    laporMarker.setLatLng([lat, lng]);
    laporMiniMap.setView([lat, lng], 16);
  }
  document.getElementById('lapor-coords-label').textContent = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
}

function useMyGpsLocation() {
  const btnText = document.getElementById('gps-btn-text');
  btnText.textContent = 'Mengunci Koordinat GPS...';

  const applyFallbackMalang = () => {
    const simLat = -7.9742;
    const simLng = 112.6238;
    updateLaporPin(simLat, simLng);
    const patokan = document.getElementById('lapor-patokan');
    if (!patokan.value.trim()) {
      patokan.value = 'Jl. Besar Ijen Boulevard, Kec. Klojen, Kota Malang';
    }
    btnText.textContent = 'Lokasi GPS Terkunci (-7.97420, 112.62380)';
  };

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const inMalang = latitude > -8.2 && latitude < -7.8 && longitude > 112.4 && longitude < 112.8;
        if (inMalang) {
          updateLaporPin(latitude, longitude);
          btnText.textContent = `Lokasi GPS Terkunci (${latitude.toFixed(5)}, ${longitude.toFixed(5)})`;
        } else {
          applyFallbackMalang();
        }
      },
      () => {
        applyFallbackMalang();
      },
      { timeout: 3000 }
    );
  } else {
    setTimeout(applyFallbackMalang, 350);
  }
}

function handleFilePreview(input, previewId, maxMb) {
  const preview = document.getElementById(previewId);
  const file = input.files && input.files[0];
  if (!file) return;

  if (file.size > maxMb * 1024 * 1024) {
    openInfoModal(
      'Ukuran File Terlalu Besar',
      `Ukuran file "${file.name}" melebihi batas maksimal ${maxMb}MB. Silakan pilih file yang lebih kecil.`
    );
    input.value = '';
    return;
  }

  const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
  preview.innerHTML = `
    <svg class="w-7 h-7 text-forest-700 mb-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
    <p class="text-sm font-semibold text-forest-900 break-all">${file.name}</p>
    <p class="text-xs text-slate-500 mt-0.5">${sizeMb} MB · Siap dikirim</p>
  `;
}

function handleReportFormSubmit(event, type) {
  event.preventDefault();
  pendingSubmitType = type;

  if (type === 'kondisi') {
    const nama = document.getElementById('lapor-nama').value.trim();
    const wa = document.getElementById('lapor-wa').value.trim();
    const kategori = document.getElementById('lapor-kategori').value;
    const patokan = document.getElementById('lapor-patokan').value.trim();

    if (!nama || wa.length < 8 || !kategori || !patokan) {
      openInfoModal('Data Belum Lengkap', 'Mohon lengkapi nama pelapor, nomor WhatsApp aktif, kategori masalah, dan patokan lokasi sebelum mengirim laporan.');
      return;
    }

    document.getElementById('confirm-modal-title').textContent = 'Kirim Laporan Sekarang?';
    document.getElementById('confirm-modal-desc').textContent =
      'Pastikan data dan lokasi yang Anda masukkan sudah benar sebelum dikirim ke Dinas Lingkungan Hidup Kota Malang.';
  } else {
    const org = document.getElementById('afiliasi-org').value.trim();
    const pj = document.getElementById('afiliasi-pj').value.trim();
    const wa = document.getElementById('afiliasi-wa').value.trim();
    const email = document.getElementById('afiliasi-email').value.trim();
    const jenis = document.getElementById('afiliasi-jenis').value;

    if (!org || !pj || wa.length < 8 || !email || !jenis) {
      openInfoModal('Data Belum Lengkap', 'Mohon lengkapi seluruh informasi organisasi, penanggung jawab, email institusi, dan jenis kemitraan.');
      return;
    }

    document.getElementById('confirm-modal-title').textContent = 'Kirim Pengajuan Afiliasi?';
    document.getElementById('confirm-modal-desc').textContent =
      'Pastikan data organisasi dan proposal kemitraan RTH sudah benar sebelum dikirim ke DLH Kota Malang.';
  }

  document.getElementById('confirm-report-modal').classList.remove('hidden');
}

function closeConfirmModal() {
  document.getElementById('confirm-report-modal').classList.add('hidden');
}

function confirmSubmitReport() {
  closeConfirmModal();
  const randomTicket = Math.floor(1000 + Math.random() * 9000);
  const prefix = pendingSubmitType === 'kondisi' ? '#KP-' : '#AF-';
  document.getElementById('success-ticket-id').textContent = prefix + randomTicket;
  document.getElementById('success-report-modal').classList.remove('hidden');
}

function finishAndGoHome() {
  document.getElementById('success-report-modal').classList.add('hidden');
  document.getElementById('form-lapor-kondisi').reset();
  document.getElementById('form-lapor-afiliasi').reset();
  document.getElementById('gps-btn-text').textContent = 'Gunakan Lokasi GPS Saya';
  navigateTo('beranda');
}

function initContactMap() {
  if (contactOfficeMap) return;

  const dlhCoords = [-7.9921, 112.6289];
  contactOfficeMap = L.map('contact-office-map', {
    center: dlhCoords,
    zoom: 16
  });

  contactSatLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri'
  });
  contactVectorLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
  });

  contactSatLayer.addTo(contactOfficeMap);

  const marker = L.marker(dlhCoords).addTo(contactOfficeMap);
  marker.bindPopup('<strong>Dinas Lingkungan Hidup Kota Malang</strong><br/>Jl. Bingkil No. 1, Ciptomulyo, Sukun').openPopup();
}

function setContactMapMode(mode) {
  if (!contactOfficeMap) return;
  const satBtn = document.getElementById('contact-map-sat');
  const vecBtn = document.getElementById('contact-map-vec');

  if (mode === 'satelit') {
    if (contactOfficeMap.hasLayer(contactVectorLayer)) contactOfficeMap.removeLayer(contactVectorLayer);
    if (!contactOfficeMap.hasLayer(contactSatLayer)) contactSatLayer.addTo(contactOfficeMap);
    satBtn.className = 'px-2.5 py-1 rounded text-xs font-medium bg-forest-800 text-white';
    vecBtn.className = 'px-2.5 py-1 rounded text-xs font-medium text-slate-600 hover:text-slate-900';
  } else {
    if (contactOfficeMap.hasLayer(contactSatLayer)) contactOfficeMap.removeLayer(contactSatLayer);
    if (!contactOfficeMap.hasLayer(contactVectorLayer)) contactVectorLayer.addTo(contactOfficeMap);
    vecBtn.className = 'px-2.5 py-1 rounded text-xs font-medium bg-forest-800 text-white';
    satBtn.className = 'px-2.5 py-1 rounded text-xs font-medium text-slate-600 hover:text-slate-900';
  }
}

function openInfoModal(title, body) {
  document.getElementById('info-modal-title').textContent = title;
  document.getElementById('info-modal-body').textContent = body;
  document.getElementById('info-modal').classList.remove('hidden');
}

function closeInfoModal() {
  document.getElementById('info-modal').classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  renderHomeDominantSpecies();
  updateGalleryUI();
  renderCatalogGrid();
  navigateTo('beranda');
});
