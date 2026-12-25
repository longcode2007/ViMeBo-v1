// =========================================================================
// ViMeBo Demo v1.0 — PWA Local-First Core Engine (Zero external dependency)
// Namespace riêng: VMB_DEMO_V1:: (tách biệt hoàn toàn khỏi Web PC & Mobile cũ)
// Tái sử dụng dữ liệu thật: 35 Sơ cứu • 72 Bệnh • 68 Thuốc • 205 DAV • 38 Cây • 34 Tỉnh
// =========================================================================
(function () {
  const NS = 'VMB_DEMO_V1::';
  const KEY_CABINET = NS + 'cabinet_items';
  const KEY_KIT = NS + 'kit_checklist';
  const KEY_ICE = NS + 'ice_profile';
  const KEY_THEME = NS + 'theme';
  const KEY_FONT = NS + 'font_scale';
  const KEY_IOS_DISMISSED = NS + 'ios_banner_dismissed';

  const ESSENTIAL_KIT_17 = [
    'Nhiệt kế điện tử (đo sốt)',
    'Nước muối sinh lý NaCl 0,9% (chai/ống)',
    'Dung dịch sát khuẩn Povidone-Iodine 10%',
    'Gạc y tế vô trùng (nhiều kích cỡ)',
    'Băng cuộn & băng cá nhân (Urgo)',
    'Băng dính y tế & kéo cắt đầu tù',
    'Găng tay y tế dùng 1 lần',
    'Nhíp sạch gắp dị vật nhỏ',
    'Túi chườm nóng / lạnh',
    'Paracetamol hạ sốt, giảm đau (kiểm tra đúng hàm lượng)',
    'Oresol bù nước & điện giải (gói chuẩn)',
    'Cồn sát khuẩn tay nhanh 70°',
    'Khẩu trang y tế sạch',
    'Đèn pin nhỏ (kiểm tra khi mất điện)',
    'Còi cứu hộ / thẻ số điện thoại 115',
    'Nước rửa mắt / bông tẩy trang sạch',
    'Máy đo huyết áp (khuyên dùng nếu nhà có người lớn tuổi)'
  ];

  const DEFAULT_CABINET = [
    { id: 'c1', name: 'Paracetamol 500mg', shelf: 'Ngăn 1 — Hạ sốt', qty: '1 vỉ (10 viên)', exp: addDaysIso(180), open: '', tag: 'CƠ BẢN', note: 'Người lớn 500mg–1g cách 4–6h, tối đa 4g/ngày' },
    { id: 'c2', name: 'Oresol bù nước điện giải', shelf: 'Ngăn 1 — Tiêu hóa', qty: '5 gói', exp: addDaysIso(120), open: '', tag: 'MÙA MƯA', note: 'Pha đúng lượng nước ghi trên gói' },
    { id: 'c3', name: 'Nước muối sinh lý NaCl 0,9%', shelf: 'Ngăn 2 — Sơ cứu', qty: '2 chai 500ml', exp: addDaysIso(240), open: addDaysIso(-5), tag: 'DỤNG CỤ', note: 'Rửa vết thương, súc miệng, nhỏ mắt/mũi' },
    { id: 'c4', name: 'Povidone-Iodine 10% (sát khuẩn)', shelf: 'Ngăn 2 — Sơ cứu', qty: '1 lọ', exp: addDaysIso(20), open: addDaysIso(-40), tag: 'DỤNG CỤ', note: 'Chỉ bôi ngoài da, không uống' }
  ];

  const DEFAULT_KIT = { 0: true, 1: true, 2: true, 3: true, 4: true, 9: true, 10: true };

  let state = {
    cabinet: [],
    kit: {},
    ice: { name: '', age: '', blood: '', phone: '', allergy: '', chronic: '', address: '' },
    cabFilter: 'ALL',
    faMode: 'fa',
    faLevel: 'ALL',
    provRegion: 'ALL',
    situation: 'Chấn thương / Chảy máu',
    speaking: false
  };

  function addDaysIso(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      toast('Không thể lưu dữ liệu trên trình duyệt này.');
    }
  }

  // ---- DATA LOAD / SAVE ----
  function loadAllState() {
    const savedCab = loadJson(KEY_CABINET, null);
    state.cabinet = Array.isArray(savedCab) ? savedCab : DEFAULT_CABINET.slice();
    const savedKit = loadJson(KEY_KIT, null);
    state.kit = (savedKit && typeof savedKit === 'object') ? savedKit : Object.assign({}, DEFAULT_KIT);
    const savedIce = loadJson(KEY_ICE, null);
    state.ice = (savedIce && typeof savedIce === 'object')
      ? savedIce
      : { name: '', age: '', blood: '', phone: '', allergy: '', chronic: '', address: '' };
  }

  // ---- TAB NAVIGATION ----
  window.switchTab = function (name) {
    stopSpeech();
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));
    const p = document.getElementById('panel-' + name);
    const b = document.getElementById('tab-' + name);
    if (p) p.classList.add('active');
    if (b) b.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // ---- THEME & FONT SCALE ----
  window.toggleTheme = function () {
    const dark = document.body.classList.toggle('theme-dark');
    const btn = document.getElementById('btnTheme');
    if (btn) btn.textContent = dark ? '☀️' : '🌙';
    try { localStorage.setItem(KEY_THEME, dark ? 'dark' : 'light'); } catch (e) {}
  };

  window.cycleTextScale = function () {
    const cur = document.body.classList.contains('text-xl') ? 'xl' : (document.body.classList.contains('text-lg') ? 'lg' : 'md');
    document.body.classList.remove('text-lg', 'text-xl');
    let next = 'md', lbl = 'A';
    if (cur === 'md') { document.body.classList.add('text-lg'); next = 'lg'; lbl = 'A+'; }
    else if (cur === 'lg') { document.body.classList.add('text-xl'); next = 'xl'; lbl = 'A++'; }
    const btn = document.getElementById('btnFontScale');
    if (btn) btn.textContent = lbl;
    try { localStorage.setItem(KEY_FONT, next); } catch (e) {}
  };

  // ---- ONLINE / OFFLINE INDICATOR ----
  function updateNetStatus() {
    const pill = document.getElementById('netPill');
    if (!pill) return;
    if (navigator.onLine) {
      pill.textContent = '● Sẵn sàng Offline';
      pill.classList.remove('offline');
    } else {
      pill.textContent = '✈ Đang chạy Offline';
      pill.classList.add('offline');
    }
  }

  // ---- iOS 2-STEP BANNER ----
  function checkIosBanner() {
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    let dismissed = false;
    try { dismissed = localStorage.getItem(KEY_IOS_DISMISSED) === '1'; } catch (e) {}
    const el = document.getElementById('iosBanner');
    if (el && isIos && !isStandalone && !dismissed) {
      el.classList.add('show');
    }
  }

  window.dismissIosBanner = function () {
    const el = document.getElementById('iosBanner');
    if (el) el.classList.remove('show');
    try { localStorage.setItem(KEY_IOS_DISMISSED, '1'); } catch (e) {}
  };

  // =========================================================================
  // TAB 1: TỦ THUỐC & DỤNG CỤ GIA ĐÌNH
  // =========================================================================
  function getExpiryStatus(item) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let status = 'good';
    let label = 'Còn hạn';
    let diffDays = null;

    if (item.exp) {
      const ed = new Date(item.exp + 'T00:00:00');
      diffDays = Math.ceil((ed - today) / 86400000);
      if (diffDays < 0) { status = 'expired'; label = `Đã hết hạn (${Math.abs(diffDays)} ngày)`; }
      else if (diffDays <= 30) { status = 'soon'; label = `Sắp hết hạn (${diffDays} ngày)`; }
      else { label = `Còn ${diffDays} ngày`; }
    } else {
      label = 'Chưa nhập HSD';
    }

    // Warn opened liquid/syrup > 6 months
    let openWarn = '';
    if (item.open) {
      const od = new Date(item.open + 'T00:00:00');
      const openDays = Math.floor((today - od) / 86400000);
      if (openDays > 180) {
        status = 'expired';
        openWarn = ` • Đã mở nắp ${openDays} ngày`;
      } else if (openDays > 90) {
        if (status === 'good') status = 'soon';
        openWarn = ` • Đã mở ${openDays} ngày`;
      }
    }
    return { status, label: label + openWarn };
  }

  window.toggleAddForm = function (force, keepEdit) {
    const form = document.getElementById('addCabinetForm');
    if (!form) return;
    const show = typeof force === 'boolean' ? force : form.style.display === 'none';
    form.style.display = show ? 'block' : 'none';
    if (!keepEdit) {
      const eid = document.getElementById('cabEditId');
      if (eid) eid.value = '';
      const ft = document.getElementById('cabFormTitle');
      if (ft) ft.textContent = '➕ Thêm thuốc / vật tư mới';
      if (!show) {
        ['cabNameInput', 'cabShelfInput', 'cabQtyInput', 'cabExpInput', 'cabOpenInput', 'cabNoteInput'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.value = '';
        });
      }
    }
    if (show) document.getElementById('cabNameInput').focus();
  };

  window.editCabinetItem = function (id) {
    const item = state.cabinet.find(x => x.id === id);
    if (!item) return;
    document.getElementById('cabEditId').value = item.id;
    document.getElementById('cabFormTitle').textContent = '✏️ Đang sửa: ' + item.name;
    document.getElementById('cabNameInput').value = item.name || '';
    document.getElementById('cabShelfInput').value = item.shelf || '';
    document.getElementById('cabQtyInput').value = item.qty || '';
    document.getElementById('cabExpInput').value = item.exp || '';
    document.getElementById('cabOpenInput').value = item.open || '';
    document.getElementById('cabTagInput').value = item.tag || 'CƠ BẢN';
    document.getElementById('cabNoteInput').value = item.note || '';
    toggleAddForm(true, true);
    document.getElementById('addCabinetForm').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  window.onCabNameSuggest = function () {
    const inp = document.getElementById('cabNameInput');
    const box = document.getElementById('cabSuggestBox');
    if (!inp || !box) return;
    const q = norm(inp.value);
    if (q.length < 2) {
      box.classList.remove('open');
      box.innerHTML = '';
      return;
    }

    const hits = [];
    (window.VIMEBO_DRUGS || []).forEach(d => {
      if (norm(d.name + ' ' + (d.active || '') + ' ' + (d.group || '')).includes(q)) {
        hits.push({ name: d.name, sub: d.sysLabel || d.group || 'Thuốc lõi', note: d.group || '' });
      }
    });
    (window.VIMEBO_NATURAL_GARDEN || []).forEach(h => {
      if (norm(h.name + ' ' + (h.latin || '')).includes(q)) {
        hits.push({ name: h.name, sub: 'Thảo dược Nam/Bắc', note: h.partUsed || '' });
      }
    });
    (window.VIMEBO_DAV_VN || []).forEach(v => {
      if (hits.length < 10 && norm(v.brand + ' ' + (v.active || '')).includes(q)) {
        hits.push({ name: v.brand, sub: 'Biệt dược VN (DAV)', note: v.active || '' });
      }
    });

    if (!hits.length) {
      box.classList.remove('open');
      return;
    }

    box.innerHTML = hits.slice(0, 8).map((h, i) => `
      <button type="button" class="suggest-item" data-idx="${i}">
        <span><strong>${esc(h.name)}</strong><br/><span class="muted">${esc(h.note)}</span></span>
        <span class="badge b-brand">${esc(h.sub)}</span>
      </button>
    `).join('');
    box.classList.add('open');

    box.querySelectorAll('.suggest-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = hits[Number(btn.getAttribute('data-idx'))];
        document.getElementById('cabNameInput').value = picked.name;
        if (!document.getElementById('cabNoteInput').value) {
          document.getElementById('cabNoteInput').value = picked.note;
        }
        box.classList.remove('open');
      });
    });
  };

  window.saveCabinetItem = function () {
    const name = document.getElementById('cabNameInput').value.trim();
    if (!name) {
      toast('Vui lòng nhập tên thuốc hoặc vật tư.');
      return;
    }
    const editId = (document.getElementById('cabEditId')?.value || '').trim();
    const item = {
      id: editId || ('cab_' + Date.now()),
      name,
      shelf: document.getElementById('cabShelfInput').value.trim() || 'Ngăn chung',
      qty: document.getElementById('cabQtyInput').value.trim() || '1 đơn vị',
      exp: document.getElementById('cabExpInput').value,
      open: document.getElementById('cabOpenInput').value,
      tag: document.getElementById('cabTagInput').value,
      note: document.getElementById('cabNoteInput').value.trim()
    };
    if (editId) {
      const idx = state.cabinet.findIndex(x => x.id === editId);
      if (idx >= 0) state.cabinet[idx] = item;
      else state.cabinet.unshift(item);
    } else {
      state.cabinet.unshift(item);
    }
    saveJson(KEY_CABINET, state.cabinet);
    document.getElementById('cabSuggestBox').classList.remove('open');
    toggleAddForm(false, false);
    renderCabinet();
    toast(editId ? '✓ Đã cập nhật mục trong tủ thuốc.' : '✓ Đã thêm vào tủ thuốc gia đình.');
  };

  window.deleteCabinetItem = function (id) {
    state.cabinet = state.cabinet.filter(x => x.id !== id);
    saveJson(KEY_CABINET, state.cabinet);
    renderCabinet();
    toast('Đã xóa mục khỏi tủ thuốc.');
  };

  window.setCabFilter = function (f, el) {
    state.cabFilter = f;
    document.querySelectorAll('#cabFilterChips .chip').forEach(c => c.classList.remove('active'));
    if (el) el.classList.add('active');
    renderCabinet();
  };

  window.renderCabinet = function () {
    const q = norm(document.getElementById('cabSearchInput').value);
    let soonCount = 0, expCount = 0;

    state.cabinet.forEach(item => {
      const st = getExpiryStatus(item).status;
      if (st === 'soon') soonCount++;
      if (st === 'expired') expCount++;
    });

    const filtered = state.cabinet.filter(item => {
      const st = getExpiryStatus(item).status;
      if (state.cabFilter === 'ALERT' && st === 'good') return false;
      if (state.cabFilter !== 'ALL' && state.cabFilter !== 'ALERT' && item.tag !== state.cabFilter) return false;
      if (q && !norm(item.name + ' ' + item.shelf + ' ' + item.note + ' ' + item.tag).includes(q)) return false;
      return true;
    });

    document.getElementById('statCabTotal').textContent = state.cabinet.length;
    document.getElementById('statCabSoon').textContent = soonCount;
    document.getElementById('statCabExpired').textContent = expCount;

    const listEl = document.getElementById('cabinetList');
    if (!filtered.length) {
      listEl.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;"><div style="font-size:1.4rem;">🧰</div><div style="font-weight:800;margin-top:4px;">Chưa có mục phù hợp trong tủ thuốc</div><div class="muted">Bấm “+ Thêm thuốc / vật tư” ở trên để bắt đầu quản lý.</div></div>`;
      return;
    }

    listEl.innerHTML = filtered.map(item => {
      const ex = getExpiryStatus(item);
      const badgeCls = ex.status === 'expired' ? 'b-red' : (ex.status === 'soon' ? 'b-warn' : 'b-ok');
      return `
        <div class="item-card ${ex.status}">
          <div class="item-head">
            <div>
              <div class="item-name">${esc(item.name)}</div>
              <div class="muted" style="margin-top:2px;">📍 ${esc(item.shelf)} • SL: <strong>${esc(item.qty)}</strong></div>
            </div>
            <span class="badge ${badgeCls}">${esc(ex.label)}</span>
          </div>
          <div class="item-meta">
            <span class="badge b-sky">${esc(item.tag)}</span>
            ${item.exp ? `<span>HSD: ${esc(item.exp)}</span>` : ''}
            ${item.open ? `<span>Mở nắp: ${esc(item.open)}</span>` : ''}
          </div>
          ${item.note ? `<div class="muted" style="font-size:0.78rem;">💡 ${esc(item.note)}</div>` : ''}
          <div class="item-actions">
            <button type="button" class="btn btn-soft btn-sm" onclick="editCabinetItem('${esc(item.id)}')">✏️ Sửa</button>
            <button type="button" class="btn btn-soft btn-sm" onclick="deleteCabinetItem('${esc(item.id)}')">🗑️ Xóa</button>
          </div>
        </div>
      `;
    }).join('');
  };

  function renderKitChecklist() {
    const el = document.getElementById('kitChecklist');
    if (!el) return;
    let done = 0;
    el.innerHTML = ESSENTIAL_KIT_17.map((label, idx) => {
      const checked = Boolean(state.kit[idx]);
      if (checked) done++;
      return `
        <label class="check-row ${checked ? 'done' : ''}">
          <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleKitItem(${idx}, this.checked)" />
          <span>${esc(label)}</span>
        </label>
      `;
    }).join('');
    document.getElementById('kitBadge').textContent = `${done}/${ESSENTIAL_KIT_17.length} có sẵn`;
    document.getElementById('statKitDone').textContent = `${done}/${ESSENTIAL_KIT_17.length}`;
  }

  window.toggleKitItem = function (idx, val) {
    state.kit[idx] = val;
    saveJson(KEY_KIT, state.kit);
    renderKitChecklist();
  };

  window.printCabinetSheet = function () {
    const m = document.getElementById('printMetaLine');
    if (m) m.textContent = `Ngày in: ${new Date().toLocaleDateString('vi-VN')} • Tổng ${state.cabinet.length} mục • Chỉ dùng tham khảo, gọi 115 khi khẩn cấp.`;
    window.print();
  };

  window.openQrSheetModal = function () {
    const url = window.location.href.split('#')[0];
    document.getElementById('qrUrlText').textContent = url;
    // Simple offline SVG placeholder + external QR image fallback if online
    const wrap = document.getElementById('qrPreviewWrap');
    if (navigator.onLine) {
      wrap.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(url)}" alt="Mã QR ViMeBo Demo v1.0" width="220" height="220" style="display:block;" onerror="this.outerHTML='<div style=padding:20px;font-weight:800;color:#0F766E>Bật mạng để tạo ảnh QR hoặc sao chép link bên dưới</div>'" />`;
    } else {
      wrap.innerHTML = `<div style="padding:20px;font-weight:800;color:#0F766E;">Đang chạy Offline<br/><span style="font-size:0.8rem;color:#526B67;">Bật mạng để xuất ảnh QR dán nắp tủ</span></div>`;
    }
    document.getElementById('qrModal').classList.add('open');
  };

  window.closeQrModal = function () {
    document.getElementById('qrModal').classList.remove('open');
  };

  window.copyCurrentUrl = function () {
    const url = window.location.href.split('#')[0];
    navigator.clipboard?.writeText(url).then(() => toast('✓ Đã sao chép đường link Demo v1.0')).catch(() => toast(url));
  };

  // =========================================================================
  // TAB 2: SƠ CỨU TỪNG BƯỚC NGOẠI TUYẾN + TTS + ĐỐI CHIẾU TỦ THUỐC
  // =========================================================================
  window.switchFaMode = function (mode) {
    state.faMode = mode;
    document.getElementById('segFa').classList.toggle('active', mode === 'fa');
    document.getElementById('segDis').classList.toggle('active', mode === 'dis');
    document.getElementById('faFilterRow').style.display = mode === 'fa' ? 'flex' : 'none';
    renderFaOrDiseases();
  };

  window.setFaLevel = function (lv, el) {
    state.faLevel = lv;
    document.querySelectorAll('#faFilterRow .chip').forEach(c => c.classList.remove('active'));
    if (el) el.classList.add('active');
    renderFaOrDiseases();
  };

  window.renderFaOrDiseases = function () {
    const q = norm(document.getElementById('faSearchInput').value);
    const grid = document.getElementById('faGrid');
    const countEl = document.getElementById('faCountText');

    if (state.faMode === 'fa') {
      const list = (window.VIMEBO_FIRST_AID || []).filter(item => {
        if (state.faLevel === 'CPR' && !item.cpr) return false;
        if (state.faLevel !== 'ALL' && state.faLevel !== 'CPR' && item.level !== state.faLevel) return false;
        if (q && !norm(item.name + ' ' + (item.red || '') + ' ' + (item.steps || []).join(' ')).includes(q)) return false;
        return true;
      });
      countEl.textContent = `Hiển thị ${list.length} / ${(window.VIMEBO_FIRST_AID || []).length} phác đồ sơ cứu ngoại tuyến (AHA 2025)`;
      grid.innerHTML = list.map(item => {
        const cls = item.level === 'Đỏ' ? 'lv-red' : (item.level === 'Vàng' ? 'lv-warn' : 'lv-ok');
        const bCls = item.level === 'Đỏ' ? 'b-red' : (item.level === 'Vàng' ? 'b-warn' : 'b-ok');
        return `
          <button type="button" class="proto-card ${cls}" onclick="openFirstAidDetail('${esc(item.id)}')">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%;">
              <span class="badge ${bCls}">${esc(item.level || 'Sơ cứu')}</span>
              ${item.cpr ? '<span class="badge b-red">❤️ CPR</span>' : `<span class="muted">${esc(item.time || '')}</span>`}
            </div>
            <div style="font-weight:900;font-size:0.95rem;color:var(--ink);">${esc(item.name)}</div>
            <div class="muted" style="font-size:0.78rem;line-height:1.4;">${esc((item.red || '').slice(0, 92))}${(item.red || '').length > 92 ? '…' : ''}</div>
          </button>
        `;
      }).join('');
    } else {
      const list = (window.VIMEBO_DISEASES || []).filter(item => {
        const sym = Array.isArray(item.symptoms) ? item.symptoms.join(' ') : (item.symptoms || '');
        if (q && !norm(item.name + ' ' + (item.cat || '') + ' ' + (item.organ || '') + ' ' + sym).includes(q)) return false;
        return true;
      });
      countEl.textContent = `Hiển thị ${list.length} / ${(window.VIMEBO_DISEASES || []).length} bệnh lý thường gặp`;
      grid.innerHTML = list.map(item => `
        <button type="button" class="proto-card lv-ok" onclick="openDiseaseDetail('${esc(item.id)}')">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%;">
            <span class="badge b-sky">${esc(item.icd10 || item.organ || 'Bệnh lý')}</span>
            <span class="muted" style="font-size:0.7rem;">${esc(item.specialty || '')}</span>
          </div>
          <div style="font-weight:900;font-size:0.95rem;color:var(--ink);">${esc(item.name)}</div>
          <div class="muted" style="font-size:0.78rem;line-height:1.4;">${esc(String(item.symptoms || '').slice(0, 92))}…</div>
        </button>
      `).join('');
    }
  };

  function matchCabinetSupplies(text) {
    const t = norm(text);
    const hits = [];
    const keywords = [
      { k: 'gac', lbl: 'Gạc y tế vô trùng' },
      { k: 'bang', lbl: 'Băng cuộn / băng cá nhân' },
      { k: 'nuoc muoi', lbl: 'Nước muối sinh lý NaCl 0,9%' },
      { k: 'povidone', lbl: 'Povidone-Iodine 10%' },
      { k: 'sat khuan', lbl: 'Dung dịch sát khuẩn' },
      { k: 'oresol', lbl: 'Oresol bù nước điện giải' },
      { k: 'paracetamol', lbl: 'Paracetamol hạ sốt' },
      { k: 'ha sot', lbl: 'Paracetamol hạ sốt' },
      { k: 'nhiet ke', lbl: 'Nhiệt kế điện tử' },
      { k: 'chuom', lbl: 'Túi chườm nóng / lạnh' },
      { k: 'gang tay', lbl: 'Găng tay y tế' },
      { k: 'nhip', lbl: 'Nhíp gắp dị vật' }
    ];

    const availableCorpus = norm(
      state.cabinet.map(c => c.name + ' ' + c.note).join(' ') + ' ' +
      ESSENTIAL_KIT_17.filter((_, i) => state.kit[i]).join(' ')
    );

    const seen = new Set();
    keywords.forEach(item => {
      if (t.includes(item.k) && availableCorpus.includes(item.k) && !seen.has(item.lbl)) {
        seen.add(item.lbl);
        hits.push(item.lbl);
      }
    });
    return hits;
  }

  let activeSpeechText = '';
  let cprTimer = null;
  let cprAudioCtx = null;

  function stopCprMetronome() {
    if (cprTimer) { clearInterval(cprTimer); cprTimer = null; }
    const btn = document.getElementById('btnCprBeat');
    if (btn) btn.textContent = '❤️ Bật nhịp ép tim 110 BPM';
    const dot = document.getElementById('cprDot');
    if (dot) dot.classList.remove('beat');
  }

  window.toggleCprMetronome = function () {
    if (cprTimer) {
      stopCprMetronome();
      return;
    }
    const btn = document.getElementById('btnCprBeat');
    if (btn) btn.textContent = '⏹️ Dừng nhịp CPR';
    const tick = () => {
      const dot = document.getElementById('cprDot');
      if (dot) {
        dot.classList.add('beat');
        setTimeout(() => dot.classList.remove('beat'), 120);
      }
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          if (!cprAudioCtx) cprAudioCtx = new AC();
          const osc = cprAudioCtx.createOscillator();
          const gain = cprAudioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(880, cprAudioCtx.currentTime);
          gain.gain.setValueAtTime(0.16, cprAudioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, cprAudioCtx.currentTime + 0.08);
          osc.connect(gain);
          gain.connect(cprAudioCtx.destination);
          osc.start();
          osc.stop(cprAudioCtx.currentTime + 0.08);
        }
      } catch (e) {}
    };
    tick();
    cprTimer = setInterval(tick, Math.round(60000 / 110)); // 110 BPM (AHA 2025 chuẩn 100–120)
  };

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    state.speaking = false;
    const btn = document.getElementById('btnTtsSpeak');
    if (btn) btn.textContent = '🔊 Đọc to hướng dẫn (TTS)';
  }

  window.toggleTtsSpeak = function () {
    if (!('speechSynthesis' in window)) {
      toast('Trình duyệt này chưa hỗ trợ đọc giọng nói TTS.');
      return;
    }
    if (state.speaking) {
      stopSpeech();
      return;
    }
    const utter = new SpeechSynthesisUtterance(activeSpeechText);
    utter.lang = 'vi-VN';
    utter.rate = 0.96;
    utter.onend = stopSpeech;
    utter.onerror = stopSpeech;
    state.speaking = true;
    const btn = document.getElementById('btnTtsSpeak');
    if (btn) btn.textContent = '⏹️ Dừng đọc giọng nói';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  };

  window.openFirstAidDetail = function (id) {
    const item = (window.VIMEBO_FIRST_AID || []).find(x => x.id === id);
    if (!item) return;
    stopSpeech();

    const steps = Array.isArray(item.steps) ? item.steps : [];
    const matched = matchCabinetSupplies(item.name + ' ' + steps.join(' '));
    const bCls = item.level === 'Đỏ' ? 'b-red' : (item.level === 'Vàng' ? 'b-warn' : 'b-ok');

    activeSpeechText = `${item.name}. Dấu hiệu nguy hiểm: ${item.red || ''}. Các bước xử trí: ` +
      steps.map((s, i) => `Bước ${i + 1}: ${s}`).join('. ') +
      (item.dont ? `. Tuyệt đối không làm: ${item.dont}` : '');

    document.getElementById('detailBadges').innerHTML = `<span class="badge ${bCls}">${esc(item.level || 'Sơ cứu')}</span> ${item.cpr ? '<span class="badge b-red">❤️ Có ép tim CPR</span>' : ''}`;
    document.getElementById('detailTitle').textContent = item.name;
    document.getElementById('detailSub').textContent = `${item.time ? 'Thời gian vàng: ' + item.time + ' • ' : ''}Nguồn tham khảo: ${item.source || 'AHA 2025 / Bộ Y tế'}`;

    document.getElementById('detailBody').innerHTML = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <button type="button" class="btn btn-primary btn-sm" id="btnTtsSpeak" onclick="toggleTtsSpeak()">🔊 Đọc to hướng dẫn (TTS)</button>
        <a class="btn btn-danger btn-sm" href="tel:115">📞 Gọi 115 ngay</a>
      </div>
      ${item.cpr ? `<div class="cpr-bar"><div style="display:flex;align-items:center;gap:8px;"><span class="cpr-dot" id="cprDot"></span><strong style="color:var(--danger);font-size:0.84rem;">Nhịp ép tim chuẩn AHA 2025 (110 nhịp/phút • sâu 5–6cm)</strong></div><button type="button" class="btn btn-danger btn-sm" id="btnCprBeat" onclick="toggleCprMetronome()">❤️ Bật nhịp ép tim 110 BPM</button></div>` : ''}
      ${matched.length ? `<div class="cabinet-match-box"><strong>✅ Trong tủ thuốc nhà bạn hiện có sẵn:</strong> ${esc(matched.join(', '))}</div>` : ''}
      ${item.red ? `<div class="danger-box"><strong>🚩 Dấu hiệu cờ đỏ (Gọi 115 / đi viện ngay):</strong> ${esc(item.red)}</div>` : ''}
      <h4 style="margin:0 0 8px;">Các bước xử trí ban đầu:</h4>
      <ol class="step-list">
        ${steps.map((s, i) => `<li class="step-item"><span class="step-num">${i + 1}</span><span>${esc(s)}</span></li>`).join('')}
      </ol>
      ${item.dont ? `<div class="danger-box" style="margin-top:12px;"><strong>⛔ KHÔNG ĐƯỢC LÀM:</strong> ${esc(item.dont)}</div>` : ''}
      <div class="muted" style="margin-top:12px;border-top:1px solid var(--border);padding-top:8px;">Lưu ý: Thông tin hỗ trợ sơ cứu ban đầu, không thay thế nhân viên y tế chuyên môn.</div>
    `;
    document.getElementById('detailModal').classList.add('open');
  };

  window.openDiseaseDetail = function (id) {
    const item = (window.VIMEBO_DISEASES || []).find(x => x.id === id);
    if (!item) return;
    stopSpeech();

    const care = Array.isArray(item.careHome) ? item.careHome : (item.careHome ? [item.careHome] : []);
    const matched = matchCabinetSupplies(item.name + ' ' + care.join(' '));

    activeSpeechText = `${item.name}. Triệu chứng thường gặp: ${item.symptoms || ''}. Dấu hiệu nguy hiểm: ${item.redFlags || ''}. Chăm sóc tại nhà: ${care.join('. ')}`;

    document.getElementById('detailBadges').innerHTML = `<span class="badge b-sky">${esc(item.icd10 || 'ICD-10')}</span> <span class="badge b-brand">${esc(item.organ || '')}</span>`;
    document.getElementById('detailTitle').textContent = item.name;
    document.getElementById('detailSub').textContent = `${item.specialty || item.cat || ''} • Thông tin tham khảo, không tự chẩn đoán`;

    document.getElementById('detailBody').innerHTML = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <button type="button" class="btn btn-primary btn-sm" id="btnTtsSpeak" onclick="toggleTtsSpeak()">🔊 Đọc to hướng dẫn (TTS)</button>
        <a class="btn btn-danger btn-sm" href="tel:115">📞 Gọi 115</a>
      </div>
      ${matched.length ? `<div class="cabinet-match-box"><strong>✅ Trong tủ thuốc nhà bạn hiện có sẵn:</strong> ${esc(matched.join(', '))}</div>` : ''}
      ${item.symptoms ? `<div class="card" style="margin-bottom:10px;padding:12px;"><strong>Triệu chứng thường gặp:</strong><div class="muted" style="margin-top:4px;font-size:0.86rem;">${esc(item.symptoms)}</div></div>` : ''}
      ${item.redFlags ? `<div class="danger-box"><strong>🚩 Dấu hiệu cần đi khám / cấp cứu ngay:</strong> ${esc(item.redFlags)}</div>` : ''}
      ${care.length ? `<h4 style="margin:0 0 8px;">Chăm sóc &amp; theo dõi tham khảo tại nhà:</h4><ol class="step-list">${care.map((s, i) => `<li class="step-item"><span class="step-num">${i + 1}</span><span>${esc(s)}</span></li>`).join('')}</ol>` : ''}
      <div class="muted" style="margin-top:12px;border-top:1px solid var(--border);padding-top:8px;">Không phải công cụ chẩn đoán y khoa. Luôn hỏi ý kiến bác sĩ / dược sĩ khi triệu chứng kéo dài hoặc nặng hơn.</div>
    `;
    document.getElementById('detailModal').classList.add('open');
  };

  window.closeDetailModal = function () {
    stopSpeech();
    stopCprMetronome();
    document.getElementById('detailModal').classList.remove('open');
  };

  // =========================================================================
  // TAB 3: THẺ KHẨN CẤP 1 CHẠM + GIỮ 3 GIÂY CHỐNG BẤM NHẦM + 34 TỈNH 115
  // =========================================================================
  function renderIceSnapshot() {
    const p = state.ice;
    document.getElementById('snapName').textContent = p.name || 'Chưa cập nhật tên (Bấm Sửa thông tin)';
    document.getElementById('snapAgeBlood').textContent = `${p.age ? p.age + ' tuổi' : '—'} / ${p.blood || '—'}`;
    document.getElementById('snapIcePhone').textContent = p.phone || '—';
    document.getElementById('snapAllergy').textContent = p.allergy || 'Không ghi nhận';
    document.getElementById('snapChronic').textContent = p.chronic || 'Không ghi nhận';
    document.getElementById('snapAddress').textContent = `📍 Địa chỉ: ${p.address || 'Chưa cập nhật'}`;
  }

  window.toggleIceEditForm = function (force) {
    const card = document.getElementById('iceEditCard');
    const show = typeof force === 'boolean' ? force : card.style.display === 'none';
    card.style.display = show ? 'block' : 'none';
    if (show) {
      document.getElementById('iceName').value = state.ice.name || '';
      document.getElementById('iceAge').value = state.ice.age || '';
      document.getElementById('iceBlood').value = state.ice.blood || '';
      document.getElementById('icePhone').value = state.ice.phone || '';
      document.getElementById('iceAllergy').value = state.ice.allergy || '';
      document.getElementById('iceChronic').value = state.ice.chronic || '';
      document.getElementById('iceAddress').value = state.ice.address || '';
    }
  };

  window.saveIceProfile = function () {
    state.ice = {
      name: document.getElementById('iceName').value.trim(),
      age: document.getElementById('iceAge').value.trim(),
      blood: document.getElementById('iceBlood').value.trim(),
      phone: document.getElementById('icePhone').value.trim(),
      allergy: document.getElementById('iceAllergy').value.trim(),
      chronic: document.getElementById('iceChronic').value.trim(),
      address: document.getElementById('iceAddress').value.trim()
    };
    saveJson(KEY_ICE, state.ice);
    renderIceSnapshot();
    toggleIceEditForm(false);
    toast('✓ Đã lưu Thẻ Khẩn Cấp trên thiết bị này.');
  };

  window.pickSituation = function (sit, el) {
    state.situation = sit;
    document.querySelectorAll('#sosSituationGrid .sit-btn').forEach(b => b.classList.remove('active'));
    if (el) el.classList.add('active');
  };

  function setupHold3SecondsSos() {
    const btn = document.getElementById('sosHoldBtn');
    const fill = document.getElementById('sosHoldFill');
    const label = document.getElementById('sosHoldLabel');
    if (!btn) return;

    let timer = null;
    let startAt = 0;
    const DURATION = 3000;

    function resetHold() {
      if (timer) { clearInterval(timer); timer = null; }
      fill.style.width = '0%';
      label.textContent = 'GIỮ 3 GIÂY ĐỂ TẠO TIN NHẮN & GỌI KHẨN CẤP';
    }

    function startHold(ev) {
      if (ev.type === 'mousedown' && ev.button !== 0) return;
      ev.preventDefault();
      if (timer) return;
      startAt = Date.now();
      timer = setInterval(() => {
        const elapsed = Date.now() - startAt;
        const pct = Math.min(100, (elapsed / DURATION) * 100);
        fill.style.width = pct + '%';
        const left = Math.max(0, Math.ceil((DURATION - elapsed) / 1000));
        label.textContent = left > 0 ? `ĐANG GIỮ... CÒN ${left} GIÂY` : '✓ ĐÃ KÍCH HOẠT!';
        if (elapsed >= DURATION) {
          resetHold();
          triggerSosSnapshot();
        }
      }, 60);
    }

    btn.addEventListener('mousedown', startHold);
    btn.addEventListener('touchstart', startHold, { passive: false });
    ['mouseup', 'mouseleave', 'touchend', 'touchcancel'].forEach(evName => {
      btn.addEventListener(evName, resetHold);
    });
  }

  function buildSosMessage(gpsText, mapUrl) {
    const p = state.ice;
    return [
      `[CẤP CỨU] Tình huống: ${state.situation}`,
      `Người cần hỗ trợ: ${p.name || '(Chưa nhập)'}${p.age ? ' — ' + p.age + ' tuổi' : ''}${p.blood ? ' — Nhóm máu: ' + p.blood : ''}`,
      `Dị ứng: ${p.allergy || 'Không ghi nhận'}`,
      `Bệnh nền / Thuốc: ${p.chronic || 'Không ghi nhận'}`,
      `Địa chỉ: ${p.address || 'Chưa cập nhật'}`,
      `Vị trí GPS tức thời: ${gpsText}`,
      mapUrl ? `Bản đồ: ${mapUrl}` : ''
    ].filter(Boolean).join('\n');
  }

  function triggerSosSnapshot() {
    if (navigator.vibrate) try { navigator.vibrate([120, 60, 120]); } catch (e) {}
    const box = document.getElementById('sosResultBox');
    const gpsEl = document.getElementById('sosGpsStatus');
    const txtEl = document.getElementById('sosSummaryText');
    const smsEl = document.getElementById('sosSmsLink');
    const mapEl = document.getElementById('sosMapLink');
    box.classList.add('open');

    const updateText = (gpsText, mapUrl) => {
      const msg = buildSosMessage(gpsText, mapUrl);
      txtEl.value = msg;
      const phone = (state.ice.phone || '').replace(/\s+/g, '');
      smsEl.href = `sms:${phone}?body=${encodeURIComponent(msg)}`;
      if (mapUrl) {
        mapEl.href = mapUrl;
        mapEl.style.display = 'inline-flex';
      } else {
        mapEl.style.display = 'none';
      }
    };

    updateText('Đang xác định tọa độ...', '');
    if (!navigator.geolocation) {
      gpsEl.textContent = 'Trình duyệt không hỗ trợ GPS — vui lòng đọc địa chỉ nhà.';
      updateText('Không hỗ trợ GPS trên thiết bị này', '');
      return;
    }

    gpsEl.textContent = 'Đang lấy tọa độ GPS tức thời (không chạy nền)...';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        const mapUrl = `https://maps.google.com/?q=${lat},${lng}`;
        gpsEl.textContent = `✓ Đã lấy GPS tức thời: ${lat}, ${lng}`;
        updateText(`${lat}, ${lng}`, mapUrl);
      },
      () => {
        gpsEl.textContent = 'Không lấy được GPS (chưa cấp quyền / tín hiệu yếu) — hãy đọc địa chỉ nhà.';
        updateText('Chưa lấy được GPS', '');
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
    );
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  window.copySosSummary = function () {
    const val = document.getElementById('sosSummaryText').value;
    navigator.clipboard?.writeText(val).then(() => toast('✓ Đã sao chép tin nhắn khẩn cấp.')).catch(() => toast('Hãy giữ tay để chọn và sao chép.'));
  };

  window.setProvRegion = function (r, el) {
    state.provRegion = r;
    document.querySelectorAll('#panel-sos .chips .chip').forEach(c => c.classList.remove('active'));
    if (el) el.classList.add('active');
    renderProvinces();
  };

  window.renderProvinces = function () {
    const q = norm(document.getElementById('provSearchInput').value);
    const all = (window.VIMEBO_PROVINCES_34 && window.VIMEBO_PROVINCES_34.provinces) ? window.VIMEBO_PROVINCES_34.provinces : [];
    const list = all.filter(p => {
      if (state.provRegion !== 'ALL' && p.region !== state.provRegion) return false;
      if (q && !norm(p.name + ' ' + (p.hospital || '') + ' ' + (p.region || '')).includes(q)) return false;
      return true;
    });
    document.getElementById('provList').innerHTML = list.map(p => `
      <div class="item-card" style="padding:12px;">
        <div class="item-head">
          <div>
            <div class="item-name" style="font-size:0.88rem;">${esc(p.name)}</div>
            <div class="muted">${esc(p.hospital || '')}</div>
          </div>
          <span class="badge b-sky">Miền ${esc(p.region || '')}</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
          <a class="btn btn-danger btn-sm" href="tel:115">📞 115</a>
          ${p.dialPhone ? `<a class="btn btn-soft btn-sm" href="tel:${esc(p.dialPhone)}">🏥 ${esc(p.verifiedPhone || p.dialPhone)}</a>` : ''}
        </div>
      </div>
    `).join('');
  };

  // =========================================================================
  // SETTINGS: BACKUP JSON • IMPORT JSON • WIPE ALL DATA (LUẬT 91/2025/QH15)
  // =========================================================================
  window.openSettingsModal = function () {
    document.getElementById('settingsModal').classList.add('open');
  };

  window.closeSettingsModal = function () {
    document.getElementById('settingsModal').classList.remove('open');
  };

  window.exportBackupJson = function () {
    const payload = {
      app: 'ViMeBo Demo v1.0',
      namespace: NS,
      exportedAt: new Date().toISOString(),
      cabinet: state.cabinet,
      kit: state.kit,
      ice: state.ice
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `ViMeBo_Demo_v1_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast('✓ Đã tải xuống tệp sao lưu JSON.');
  };

  window.importBackupJson = function (ev) {
    const file = ev.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || '{}'));
        if (Array.isArray(data.cabinet)) state.cabinet = data.cabinet;
        if (data.kit && typeof data.kit === 'object') state.kit = data.kit;
        if (data.ice && typeof data.ice === 'object') state.ice = data.ice;
        saveJson(KEY_CABINET, state.cabinet);
        saveJson(KEY_KIT, state.kit);
        saveJson(KEY_ICE, state.ice);
        renderCabinet();
        renderKitChecklist();
        renderIceSnapshot();
        toast('✓ Đã khôi phục dữ liệu từ bản sao lưu JSON.');
        closeSettingsModal();
      } catch (e) {
        toast('Tệp JSON không hợp lệ.');
      }
      ev.target.value = '';
    };
    reader.readAsText(file);
  };

  window.wipeAllDemoData = async function () {
    const ok = window.confirm('Xác nhận xóa TRIỆT ĐỂ toàn bộ dữ liệu ViMeBo Demo v1.0 (Tủ thuốc, Checklist, Thẻ Khẩn Cấp & Cache Offline)?\n\nHành động này không thể hoàn tác.');
    if (!ok) return;
    try {
      Object.keys(localStorage)
        .filter(k => k.startsWith(NS))
        .forEach(k => localStorage.removeItem(k));
    } catch (e) {}

    if ('caches' in window) {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.filter(k => k.startsWith('vimebo-demo-')).map(k => caches.delete(k)));
      } catch (e) {}
    }

    toast('✓ Đã xóa sạch toàn bộ dữ liệu. Đang tải lại...');
    setTimeout(() => window.location.reload(), 600);
  };

  // ---- INIT ----
  function init() {
    loadAllState();

    // Restore theme & font scale
    try {
      if (localStorage.getItem(KEY_THEME) === 'dark') {
        document.body.classList.add('theme-dark');
        document.getElementById('btnTheme').textContent = '☀️';
      }
      const fs = localStorage.getItem(KEY_FONT);
      if (fs === 'lg') { document.body.classList.add('text-lg'); document.getElementById('btnFontScale').textContent = 'A+'; }
      if (fs === 'xl') { document.body.classList.add('text-xl'); document.getElementById('btnFontScale').textContent = 'A++'; }
    } catch (e) {}

    renderCabinet();
    renderKitChecklist();
    renderFaOrDiseases();
    renderIceSnapshot();
    renderProvinces();
    setupHold3SecondsSos();
    checkIosBanner();
    updateNetStatus();

    window.addEventListener('online', updateNetStatus);
    window.addEventListener('offline', updateNetStatus);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDetailModal();
        closeSettingsModal();
        closeQrModal();
        if (typeof closeQuizArena === 'function') closeQuizArena();
      }
    });

    // Register cache-first Service Worker for true offline PWA
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
