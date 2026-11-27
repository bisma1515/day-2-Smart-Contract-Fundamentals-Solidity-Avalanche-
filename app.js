/* IEM Vault — data & fitur utama
 * Semua harga & spesifikasi adalah PERKIRAAN UMUM dan dapat berubah.
 * Jangan jadikan ini satu-satunya sumber sebelum membeli.
 */
'use strict';

var IEMS = [
  { id: 'chu-ii', name: 'Moondrop Chu II', brand: 'Moondrop', driver: 'DD', driverLabel: '1x Dynamic Driver (DD)', price: 19, signature: 'Neutral', impedance: '18 ohm (perkiraan)', sensitivity: '119 dB/Vrms (perkiraan)', desc: 'IEM entry-level populer, tuning netral dengan bass yang rapi. Cocok untuk pemula yang mau suara seimbang.' },
  { id: 'zero-2', name: '7Hz Salnotes Zero:2', brand: '7Hz', driver: 'DD', driverLabel: '1x Dynamic Driver (DD)', price: 25, signature: 'V-shaped', impedance: '32 ohm (perkiraan)', sensitivity: '110 dB/mW (perkiraan)', desc: 'V-shaped yang fun: bass dan treble sedikit terangkat, vokal tetap jelas. Nilai bagus di kelas budget.' },
  { id: 'waner', name: 'Tangzu Wan\u2019er S.G', brand: 'Tangzu', driver: 'DD', driverLabel: '1x Dynamic Driver (DD)', price: 20, signature: 'Warm', impedance: '16 ohm (perkiraan)', sensitivity: '107 dB/mW (perkiraan)', desc: 'Suara warm dan halus, nyaman untuk mendengarkan lama. Cocok untuk pop dan akustik.' },
  { id: 'zs10-pro-x', name: 'KZ ZS10 Pro X', brand: 'KZ', driver: 'Hybrid', driverLabel: '1DD + 4BA (hybrid)', price: 45, signature: 'V-shaped', impedance: '26 ohm (perkiraan)', sensitivity: '109 dB/mW (perkiraan)', desc: 'Hybrid dengan detail tinggi dan bass bertenaga. Karakter V-shaped yang enerjik.' },
  { id: 'hexa', name: 'Truthear Hexa', brand: 'Truthear', driver: 'Hybrid', driverLabel: '1DD + 3BA (hybrid)', price: 80, signature: 'Neutral', impedance: '17 ohm (perkiraan)', sensitivity: '120 dB/Vrms (perkiraan)', desc: 'Netral dan detail, sering direkomendasikan untuk yang mau suara referensi di harga menengah.' },
  { id: 'aria-2', name: 'Moondrop Aria 2', brand: 'Moondrop', driver: 'DD', driverLabel: '1x Dynamic Driver (DD)', price: 89, signature: 'Balanced', impedance: '16 ohm (perkiraan)', sensitivity: '121 dB/Vrms (perkiraan)', desc: 'Balanced dan musikal, penerus Aria yang populer. Nyaman dipakai lama, cocok all-rounder.' },
  { id: 'ew200', name: 'Simgot EW200', brand: 'Simgot', driver: 'DD', driverLabel: '1x Dynamic Driver (DD)', price: 40, signature: 'Bright', impedance: '16 ohm (perkiraan)', sensitivity: '120 dB/Vrms (perkiraan)', desc: 'Bright dan detail dengan treble yang hidup. Cocok untuk yang suka kejernihan dan separasi instrumen.' },
  { id: 'zero-red', name: 'Truthear Zero:RED', brand: 'Truthear', driver: 'DD', driverLabel: '2x Dynamic Driver (DD)', price: 55, signature: 'Bass-boosted', impedance: '10 ohm (perkiraan)', sensitivity: '117 dB/Vrms (perkiraan)', desc: 'Bass-boosted dengan sub-bass dalam, tuning Harman-ish. Populer untuk basshead yang tetap mau vokal jelas.' },
  { id: 'castor', name: 'KZ Castor', brand: 'KZ', driver: 'DD', driverLabel: '2x Dynamic Driver (DD)', price: 15, signature: 'Bass-boosted', impedance: '16 ohm (perkiraan)', sensitivity: '106 dB/mW (perkiraan)', desc: 'Budget dengan bass kuat dan versi tuning bass / Harman. Pilihan hemat untuk coba karakter bass.' },
  { id: 'kato', name: 'Moondrop Kato', brand: 'Moondrop', driver: 'DD', driverLabel: '1x Dynamic Driver (DD)', price: 190, signature: 'Balanced', impedance: '32 ohm (perkiraan)', sensitivity: '123 dB/Vrms (perkiraan)', desc: 'Balanced dengan bodi metal yang solid dan tuning rapi. Cocok untuk naik kelas dari IEM entry-level.' },
  { id: 'timeless-2', name: '7Hz Timeless II', brand: '7Hz', driver: 'Planar', driverLabel: 'Planar Magnetic 14.5 mm (perkiraan)', price: 220, signature: 'Balanced', impedance: '15 ohm (perkiraan)', sensitivity: '102 dB/mW (perkiraan)', desc: 'Planar dengan detail, kecepatan, dan soundstage yang luas. Cocok untuk yang penasaran dengan planar.' },
  { id: 's12-pro', name: 'Letshuoer S12 Pro', brand: 'Letshuoer', driver: 'Planar', driverLabel: 'Planar Magnetic 14.8 mm (perkiraan)', price: 170, signature: 'V-shaped', impedance: '16 ohm (perkiraan)', sensitivity: '102 dB/mW (perkiraan)', desc: 'Planar V-shaped yang enerjik dan detail. Salah satu planar paling populer di kelasnya.' }
];

var EQ_PRESETS = {
  flat:   { bass: 0,   mid: 0,   treble: 0 },
  bass:   { bass: 3,   mid: 0,   treble: -1 },
  vocal:  { bass: -1,  mid: 2.5, treble: 0.5 },
  treble: { bass: -1,  mid: 0,   treble: 2.5 },
  warm:   { bass: 2,   mid: 1,   treble: -2 }
};

var PAIRING_TIPS = {
  'chu-ii': 'Coba eartips silicone ukuran pas untuk seal yang baik. Dongle DAC murah sudah cukup; cocok untuk J-pop, akustik, dan vokal.',
  'zero-2': 'Cocok untuk EDM dan pop. Jika treble terasa tajam, coba foam tips atau turunkan treble 1 dB.',
  'waner': 'Pasangan nyaman untuk lagu santai dan podcast. Hindari EQ bass berlebih — karakternya sudah warm.',
  'zs10-pro-x': 'Coba kabel / tips berbeda kalau terasa terlalu enerjik. Cocok untuk rock dan lagu dengan banyak instrumen.',
  'hexa': 'Sumber bersih membantu detailnya keluar. Cocok untuk referensi, mixing ringan, dan lagu vokal.',
  'aria-2': 'All-rounder: aman untuk hampir semua genre. Coba wide-bore tips untuk soundstage yang terasa lebih lega.',
  'ew200': 'Untuk yang suka detail — hati-hati dengan rekaman yang kasar. Turunkan treble 1–2 dB bila terasa pedas.',
  'zero-red': 'Basshead-friendly. Tambahkan bass shelf di EQ bila mau lebih dalam, tapi jaga vokal tetap jelas.',
  'castor': 'Pilihan hemat untuk coba bass. Gunakan tips yang seal-nya rapat supaya bass tidak bocor.',
  'kato': 'Naik kelas yang aman: build bagus, tuning rapi. Cocok untuk koleksi utama harian.',
  'timeless-2': 'Planar: beri sumber dengan daya cukup (dongle DAC yang bagus). Cocok untuk lagu kompleks dan live.',
  's12-pro': 'Planar enerjik: pas untuk rock, metal, dan EDM. Coba EQ treble -1 dB kalau terasa terlalu bright.'
};

var COLLECTION_KEY = 'iemVaultCollection';
var WISHLIST_KEY = 'iemVaultWishlist';

function $(id) { return document.getElementById(id); }
function loadList(key) {
  try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { return []; }
}
function saveList(key, list) {
  try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) {}
}
function findIem(id) {
  for (var i = 0; i < IEMS.length; i++) { if (IEMS[i].id === id) return IEMS[i]; }
  return null;
}
function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderGrid() {
  var q = ($('searchInput').value || '').trim().toLowerCase();
  var sig = $('signatureFilter').value;
  var drv = $('driverFilter').value;
  var price = $('priceFilter').value;
  var sort = $('sortSelect').value;

  var list = IEMS.filter(function (iem) {
    if (q && (iem.name.toLowerCase().indexOf(q) === -1 && iem.brand.toLowerCase().indexOf(q) === -1)) return false;
    if (sig && iem.signature !== sig) return false;
    if (drv && iem.driver !== drv) return false;
    if (price === 'under-25' && !(iem.price < 25)) return false;
    if (price === '25-50' && !(iem.price >= 25 && iem.price <= 50)) return false;
    if (price === '50-100' && !(iem.price > 50 && iem.price <= 100)) return false;
    if (price === '100-200' && !(iem.price > 100 && iem.price <= 200)) return false;
    if (price === 'over-200' && !(iem.price > 200)) return false;
    return true;
  });

  list.sort(function (a, b) {
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'name-asc') return a.name.localeCompare(b.name);
    if (sort === 'name-desc') return b.name.localeCompare(a.name);
    return a.price - b.price; // price-asc (default)
  });

  var grid = $('iemGrid');
  grid.innerHTML = '';
  $('emptyState').hidden = list.length !== 0;
  $('resultCount').textContent = list.length + ' dari ' + IEMS.length + ' IEM ditampilkan. Harga USD, perkiraan umum.';

  list.forEach(function (iem) {
    var card = document.createElement('article');
    card.className = 'card';
    card.innerHTML =
      '<h3>' + escapeHtml(iem.name) + '</h3>' +
      '<p class="brand">' + escapeHtml(iem.brand) + ' · ' + escapeHtml(iem.driverLabel) + '</p>' +
      '<p class="price">$' + iem.price + ' <small>USD (perkiraan)</small></p>' +
      '<div class="chips"><span class="chip">' + escapeHtml(iem.signature) + '</span>' +
      '<span class="chip">' + escapeHtml(iem.impedance) + '</span>' +
      '<span class="chip">' + escapeHtml(iem.sensitivity) + '</span></div>' +
      '<p>' + escapeHtml(iem.desc) + '</p>' +
      '<div class="card-actions">' +
      '<button type="button" class="btn btn-small" data-detail="' + iem.id + '">Detail</button>' +
      '<button type="button" class="btn btn-small" data-collection="' + iem.id + '">+ Koleksi</button>' +
      '<button type="button" class="btn btn-small" data-wishlist="' + iem.id + '">+ Wishlist</button>' +
      '<button type="button" class="btn btn-small" data-compare="' + iem.id + '">Bandingkan</button>' +
      '</div>';
    grid.appendChild(card);
  });
}

function renderSaved() {
  var coll = loadList(COLLECTION_KEY);
  var wish = loadList(WISHLIST_KEY);

  function fill(listEl, countEl, ids, key, label) {
    listEl.innerHTML = '';
    countEl.textContent = ids.length;
    if (!ids.length) {
      var li = document.createElement('li');
      li.className = 'empty-note';
      li.textContent = 'Belum ada — ' + label + ' masih kosong.';
      listEl.appendChild(li);
      return;
    }
    ids.forEach(function (id) {
      var iem = findIem(id);
      if (!iem) return;
      var row = document.createElement('li');
      row.innerHTML = '<span>' + escapeHtml(iem.name) + ' · $' + iem.price + '</span>';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-small';
      btn.textContent = 'Hapus';
      btn.addEventListener('click', function () {
        saveList(key, loadList(key).filter(function (x) { return x !== id; }));
        renderSaved();
        renderGrid();
      });
      row.appendChild(btn);
      listEl.appendChild(row);
    });
  }

  fill($('collectionList'), $('collectionCount'), coll, COLLECTION_KEY, 'Koleksi');
  fill($('wishlistList'), $('wishlistCount'), wish, WISHLIST_KEY, 'Wishlist');
}

function toggleSaved(key, id, label) {
  var list = loadList(key);
  var idx = list.indexOf(id);
  if (idx === -1) { list.push(id); } else { list.splice(idx, 1); }
  saveList(key, list);
  renderSaved();
}

function fillSelect(selectEl, placeholder) {
  selectEl.innerHTML = '';
  if (placeholder) {
    var opt0 = document.createElement('option');
    opt0.value = '';
    opt0.textContent = placeholder;
    selectEl.appendChild(opt0);
  }
  IEMS.forEach(function (iem) {
    var opt = document.createElement('option');
    opt.value = iem.id;
    opt.textContent = iem.name + ' ($' + iem.price + ')';
    selectEl.appendChild(opt);
  });
}

function renderCompare() {
  var a = findIem($('compareA').value);
  var b = findIem($('compareB').value);
  var out = $('compareResult');
  if (!a || !b) {
    out.innerHTML = '<p class="hint">Pilih dua IEM yang berbeda untuk dibandingkan.</p>';
    return;
  }
  if (a.id === b.id) {
    out.innerHTML = '<p class="hint">Pilih dua IEM yang berbeda.</p>';
    return;
  }
  function row(label, va, vb) {
    return '<tr><th scope="row">' + label + '</th><td>' + escapeHtml(va) + '</td><td>' + escapeHtml(vb) + '</td></tr>';
  }
  var diff = a.price - b.price;
  var note = diff === 0 ? 'Harganya sama (perkiraan).'
    : diff > 0 ? escapeHtml(a.name) + ' lebih mahal sekitar $' + diff + ' (perkiraan).'
    : escapeHtml(b.name) + ' lebih mahal sekitar $' + (-diff) + ' (perkiraan).';
  out.innerHTML =
    '<table class="compare-table"><thead><tr><th scope="col"></th><th scope="col">' + escapeHtml(a.name) + '</th><th scope="col">' + escapeHtml(b.name) + '</th></tr></thead><tbody>' +
    row('Brand', a.brand, b.brand) +
    row('Harga (perkiraan)', '$' + a.price + ' USD', '$' + b.price + ' USD') +
    row('Driver', a.driverLabel, b.driverLabel) +
    row('Signature', a.signature, b.signature) +
    row('Impedansi', a.impedance, b.impedance) +
    row('Sensitivitas', a.sensitivity, b.sensitivity) +
    row('Kesan', a.desc, b.desc) +
    '</tbody></table><p class="hint">' + note + ' Spesifikasi &amp; harga perkiraan umum, dapat berubah.</p>';
}

function renderPairing() {
  var iem = findIem($('pairingIem').value) || IEMS[0];
  var tip = PAIRING_TIPS[iem.id] || 'Coba eartips yang seal-nya pas dan mulai dari sumber yang bersih.';
  $('pairingTips').innerHTML = '<p><strong>' + escapeHtml(iem.name) + '</strong> — ' + escapeHtml(iem.signature) + ' · ' + escapeHtml(iem.driverLabel) + '</p><p>' + escapeHtml(tip) + '</p>';
}

function updateEqLabels() {
  $('bassVal').textContent = $('bassSlider').value + ' dB';
  $('midVal').textContent = $('midSlider').value + ' dB';
  $('trebleVal').textContent = $('trebleSlider').value + ' dB';
}

function applyEqPreset() {
  var preset = EQ_PRESETS[$('eqPreset').value] || EQ_PRESETS.flat;
  $('bassSlider').value = preset.bass;
  $('midSlider').value = preset.mid;
  $('trebleSlider').value = preset.treble;
  updateEqLabels();
  var iem = findIem($('eqIem').value) || IEMS[0];
  $('eqResult').textContent =
    'Preset untuk ' + iem.name + ' (' + iem.signature + '):\n' +
    'Bass ' + preset.bass + ' dB · Mid ' + preset.mid + ' dB · Treble ' + preset.treble + ' dB\n' +
    'Titik awal saja — sesuaikan ±1–2 dB dengan telinga dan lagumu.';
}

function openModal(id) {
  var iem = findIem(id);
  if (!iem) return;
  var coll = loadList(COLLECTION_KEY);
  var wish = loadList(WISHLIST_KEY);
  $('modalBody').innerHTML =
    '<h2 id="modalTitle">' + escapeHtml(iem.name) + '</h2>' +
    '<p class="brand">' + escapeHtml(iem.brand) + ' · ' + escapeHtml(iem.driverLabel) + '</p>' +
    '<p class="price">$' + iem.price + ' <small>USD (perkiraan, dapat berubah)</small></p>' +
    '<p>' + escapeHtml(iem.desc) + '</p>' +
    '<dl>' +
    '<dt>Signature</dt><dd>' + escapeHtml(iem.signature) + '</dd>' +
    '<dt>Driver</dt><dd>' + escapeHtml(iem.driverLabel) + '</dd>' +
    '<dt>Impedansi</dt><dd>' + escapeHtml(iem.impedance) + '</dd>' +
    '<dt>Sensitivitas</dt><dd>' + escapeHtml(iem.sensitivity) + '</dd>' +
    '<dt>Tips pairing</dt><dd>' + escapeHtml(PAIRING_TIPS[iem.id] || '') + '</dd>' +
    '</dl>' +
    '<div class="card-actions">' +
    '<button type="button" class="btn btn-small" id="modalCollection">' + (coll.indexOf(id) !== -1 ? '✓ Di Koleksi — hapus' : '+ Koleksi Saya') + '</button>' +
    '<button type="button" class="btn btn-small" id="modalWishlist">' + (wish.indexOf(id) !== -1 ? '✓ Di Wishlist — hapus' : '+ Wishlist') + '</button>' +
    '</div>' +
    '<p class="hint">Spesifikasi &amp; harga adalah perkiraan umum, dapat berubah. Cek toko resmi sebelum membeli.</p>';
  $('detailModal').hidden = false;
  document.body.style.overflow = 'hidden';
  $('modalCollection').addEventListener('click', function () { toggleSaved(COLLECTION_KEY, id); openModal(id); });
  $('modalWishlist').addEventListener('click', function () { toggleSaved(WISHLIST_KEY, id); openModal(id); });
}

function closeModal() {
  $('detailModal').hidden = true;
  document.body.style.overflow = '';
}

function init() {
  fillSelect($('compareA'), '— Pilih IEM 1 —');
  fillSelect($('compareB'), '— Pilih IEM 2 —');
  fillSelect($('eqIem'));
  fillSelect($('pairingIem'));
  $('compareB').selectedIndex = 1;
  $('pairingIem').value = IEMS[0].id;
  $('eqIem').value = IEMS[0].id;

  $('searchInput').addEventListener('input', renderGrid);
  $('signatureFilter').addEventListener('change', renderGrid);
  $('driverFilter').addEventListener('change', renderGrid);
  $('priceFilter').addEventListener('change', renderGrid);
  $('sortSelect').addEventListener('change', renderGrid);
  $('resetFilters').addEventListener('click', function () {
    $('searchInput').value = '';
    $('signatureFilter').value = '';
    $('driverFilter').value = '';
    $('priceFilter').value = '';
    $('sortSelect').value = 'price-asc';
    renderGrid();
  });

  $('iemGrid').addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.dataset) return;
    if (t.dataset.detail) openModal(t.dataset.detail);
    else if (t.dataset.collection) { toggleSaved(COLLECTION_KEY, t.dataset.collection); renderGrid(); }
    else if (t.dataset.wishlist) { toggleSaved(WISHLIST_KEY, t.dataset.wishlist); renderGrid(); }
    else if (t.dataset.compare) {
      $('compareA').value = t.dataset.compare;
      $('compareResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  $('compareBtn').addEventListener('click', renderCompare);
  $('compareA').addEventListener('change', renderCompare);
  $('compareB').addEventListener('change', renderCompare);

  $('eqPreset').addEventListener('change', applyEqPreset);
  $('eqIem').addEventListener('change', applyEqPreset);
  $('eqApplyBtn').addEventListener('click', applyEqPreset);
  ['bassSlider', 'midSlider', 'trebleSlider'].forEach(function (id) {
    $(id).addEventListener('input', function () {
      updateEqLabels();
      var iem = findIem($('eqIem').value) || IEMS[0];
      $('eqResult').textContent =
        'Manual untuk ' + iem.name + ':\n' +
        'Bass ' + $('bassSlider').value + ' dB · Mid ' + $('midSlider').value + ' dB · Treble ' + $('trebleSlider').value + ' dB';
    });
  });

  $('pairingIem').addEventListener('change', renderPairing);
  $('modalClose').addEventListener('click', closeModal);
  $('modalBackdrop').addEventListener('click', closeModal);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  $('installHintBtn').addEventListener('click', function () {
    $('installHint').hidden = !$('installHint').hidden;
  });

  renderGrid();
  renderSaved();
  renderPairing();
  updateEqLabels();
  applyEqPreset();
}

document.addEventListener('DOMContentLoaded', init);
