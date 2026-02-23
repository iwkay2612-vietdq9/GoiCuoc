// =========================================
// Google Fonts
// =========================================
const GOOGLE_FONTS = [
    'Be Vietnam Pro', 'Inter', 'Roboto', 'Montserrat', 'Nunito',
    'Open Sans', 'Lato', 'Poppins', 'Quicksand', 'Raleway',
    'Oswald', 'Playfair Display', 'Noto Sans', 'Source Sans 3', 'Barlow', 'Lexend',
    'Outfit', 'Cabin', 'Josefin Sans', 'Comfortaa', 'Kanit', 'Sarabun',
    'Mulish', 'Manrope', 'Fira Sans', 'Ubuntu', 'Dosis', 'Signika',
    'Rubik', 'Exo 2', 'Karla', 'IBM Plex Sans', 'Archivo', 'Plus Jakarta Sans',
];

// =========================================
// Package Data
// =========================================
const DEFAULT_PACKAGES = [
    { name: "5G90", details: ["4GB/ngày & 20GB lưu trữ Mybox"], syntax: "5G90 Vin gửi 290", price: "90K" },
    { name: "5G120", details: ["5GB/ngày & 25GB lưu trữ Mybox"], syntax: "5G120 Vin gửi 290", price: "120K" },
    { name: "5G135", details: ["4GB/ngày & 20GB lưu trữ Mybox"], syntax: "5G135 Vin gửi 290", price: "135K" },
    { name: "5G135T", details: ["11GB/ngày <=> 330gb/tháng", "Áp dụng cho 8 tỉnh thành trong danh sách KM"], syntax: "5G135T Vin gửi 290", price: "135K" },
    { name: "5G150", details: ["6GB/ngày & 30GB lưu trữ Mybox"], syntax: "5G150 Vin gửi 290", price: "150K" },
    { name: "5G150N", details: ["8GB/ngày <=> 240gb/ tháng"], syntax: "5G150N Vin gửi 290", price: "150K" },
    { name: "5G160B", details: ["4GB/ngày & 20GB lưu trữ Mybox", "10P/cuộc gọi nội mạng + 100P ngoại mạng"], syntax: "5G160B Vin gửi 290", price: "160K" },
    { name: "5G180B", details: ["6GB/ngày & 30GB lưu trữ Mybox", "20P/cuộc gọi nội mạng + 100P ngoại mạng"], syntax: "5G180B Vin gửi 290", price: "180K" },
    { name: "5G200", details: ["7GB/ngày & 40GB lưu trữ Mybox"], syntax: "5G200 Vin gửi 290", price: "200K" },
    { name: "5G230B", details: ["8GB/ngày & 50GB lưu trữ Mybox", "20P/cuộc gọi nội mạng + 150P ngoại mạng"], syntax: "5G230B Vin gửi 290", price: "230K" },
    { name: "5G280B", details: ["10GB/ngày & 70GB lưu trữ Mybox", "20P/cuộc gọi nội mạng + 200P ngoại mạng"], syntax: "5G280B Vin gửi 290", price: "280K" },
    { name: "5G330B", details: ["12GB/ngày & 100GB lưu trữ Mybox", "20P/cuộc gọi nội mạng + 300P ngoại mạng"], syntax: "5G330B Vin gửi 290", price: "330K" },
    { name: "5G380B", details: ["15GB/ngày & 150GB lưu trữ Mybox", "20P/cuộc gọi nội mạng + 300P ngoại mạng"], syntax: "5G380B Vin gửi 290", price: "380K" },
    { name: "5G480B", details: ["15GB/ngày & 150GB lưu trữ Mybox", "20P/cuộc gọi nội mạng + 300P ngoại mạng"], syntax: "5G480B Vin gửi 290", price: "480K" },
    { name: "ST90", details: ["3GB/ngày"], syntax: "ST90 Vin gửi 290", price: "90K" },
    { name: "ST120", details: ["4GB/ngày"], syntax: "ST120 Vin gửi 290", price: "120K" },
    { name: "ST150", details: ["5GB/ngày"], syntax: "ST150 Vin gửi 290", price: "150K" },
    { name: "V120", details: ["2GB/ngày", "Gọi nội mạng miễn phí + 50P ngoại mạng"], syntax: "V120 Vin gửi 290", price: "120K" },
    { name: "V150", details: ["4GB/ngày", "Gọi nội mạng miễn phí + 80P ngoại mạng"], syntax: "V150 Vin gửi 290", price: "150K" },
    { name: "V200", details: ["6GB/ngày", "Gọi nội mạng miễn phí + 100P ngoại mạng"], syntax: "V200 Vin gửi 290", price: "200K" },
    { name: "V250", details: ["8GB/ngày", "Gọi nội mạng miễn phí + 150P ngoại mạng"], syntax: "V250 Vin gửi 290", price: "250K" },
];

function loadPkgs() {
    const s = localStorage.getItem('goicuoc_packages');
    if (s) try { return JSON.parse(s); } catch (e) { }
    return JSON.parse(JSON.stringify(DEFAULT_PACKAGES));
}
function savePkgs() { localStorage.setItem('goicuoc_packages', JSON.stringify(allPkgs)); }

let allPkgs = loadPkgs();
let selectedPkgs = new Set();
let bgImage = null;
let editIdx = -1;
let titleFont = 'Be Vietnam Pro';
let contentFont = 'Be Vietnam Pro';

// =========================================
// DOM
// =========================================
const $ = id => document.getElementById(id);
const canvas = $('mainCanvas'), ctx = canvas.getContext('2d');
const titleInput = $('imageTitle');
const pkgListEl = $('packageList');
const searchInput = $('searchInput');
const selCountEl = $('selectedCount');

// Title controls
const sizeTitleR = $('sizeTitleText'), valTitleSzEl = $('valTitleSize');
const colorTitleTxtEl = $('colorTitleText'), hexTitleTxtEl = $('hexTitleText');
const colorTitleBgEl = $('colorTitleBg'), hexTitleBgEl = $('hexTitleBg');

// Font sizes
const sizeNameR = $('sizePackageName'), valNameEl = $('valPackageName');
const sizeDetR = $('sizeDetail'), valDetEl = $('valDetail');
const sizePrR = $('sizePrice'), valPrEl = $('valPrice');

// Column widths & row height
const colNameR = $('colWidthName'), valColNameEl = $('valColName');
const colPriceR = $('colWidthPrice'), valColPriceEl = $('valColPrice');
const rowHR = $('rowHeight'), valRowHEl = $('valRowHeight');

// Line
const lineStyleSel = $('lineStyle');
const lineWR = $('lineWidth'), valLWEl = $('valLineWidth');

// Colors
const colorNameEl = $('colorName'), hexNameEl = $('hexName');
const colorDet1El = $('colorDetail1'), hexDet1El = $('hexDetail1');
const colorDet2El = $('colorDetail2'), hexDet2El = $('hexDetail2');
const colorDet3El = $('colorDetail3'), hexDet3El = $('hexDetail3');
const colorSynEl = $('colorSyntax'), hexSynEl = $('hexSyntax');
const colorPrEl = $('colorPrice'), hexPrEl = $('hexPrice');

// Fonts
const fontTitleSel = $('fontTitle'), fontContSel = $('fontContent');

// BG
const bgInput = $('bgImageInput'), btnUpBg = $('btnUploadBg');
const btnRmBg = $('btnRemoveBg'), bgPrev = $('bgPreview'), bgPrevImg = $('bgPreviewImg');
const colorBgTopEl = $('colorBgTop'), hexBgTopEl = $('hexBgTop');
const colorBgBotEl = $('colorBgBottom'), hexBgBotEl = $('hexBgBottom');
const bgColorControls = $('bgColorControls');

// Modal
const modal = $('modalOverlay'), modTitle = $('modalTitle');
const modClose = $('modalClose'), btnCan = $('btnCancel'), btnSav = $('btnSave');
const btnAdd = $('btnAddPkg');
const mName = $('pkgNameInput'), mD1 = $('pkgDetail1Input'), mD2 = $('pkgDetail2Input'), mD3 = $('pkgDetail3Input');
const mSyn = $('pkgSyntaxInput'), mPr = $('pkgPriceInput');

// =========================================
// Init Font Selectors
// =========================================
GOOGLE_FONTS.forEach(f => {
    [fontTitleSel, fontContSel].forEach(sel => {
        const o = document.createElement('option');
        o.value = f; o.textContent = f;
        if (f === 'Be Vietnam Pro') o.selected = true;
        sel.appendChild(o);
    });
});

// =========================================
// Package List
// =========================================
function renderList(filter = '') {
    pkgListEl.innerHTML = '';
    const fl = filter.toLowerCase();
    // Build indexed array and sort alphabetically by package name
    const indexed = allPkgs.map((p, i) => ({ p, i }));
    indexed.sort((a, b) => a.p.name.localeCompare(b.p.name));
    indexed.forEach(({ p, i }) => {
        if (filter && !p.name.toLowerCase().includes(fl) && !p.details.join(' ').toLowerCase().includes(fl)) return;
        const el = document.createElement('div');
        el.className = 'package-item' + (selectedPkgs.has(i) ? ' selected' : '');
        el.innerHTML = `<div class="pkg-checkbox"></div><div class="pkg-info"><div class="pkg-name">${p.name}</div><div class="pkg-detail">${p.details[0]}${p.details.length > 1 ? ' | ' + p.details[1] : ''}</div></div><div class="pkg-price">${p.price}</div><div class="pkg-actions"><button class="pkg-btn-edit" data-i="${i}">✏</button><button class="pkg-btn-delete" data-i="${i}">🗑</button></div>`;
        el.addEventListener('click', e => { if (!e.target.closest('.pkg-actions')) toggle(i); });
        pkgListEl.appendChild(el);
    });
    pkgListEl.querySelectorAll('.pkg-btn-edit').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); openEdit(+b.dataset.i); }));
    pkgListEl.querySelectorAll('.pkg-btn-delete').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); delPkg(+b.dataset.i); }));
}

function toggle(i) {
    selectedPkgs.has(i) ? selectedPkgs.delete(i) : selectedPkgs.add(i);
    selCountEl.textContent = selectedPkgs.size;
    renderList(searchInput.value); drawCanvas();
}

// =========================================
// CRUD
// =========================================
function openNew() {
    editIdx = -1; modTitle.textContent = 'Thêm gói cước mới';
    mName.value = mD1.value = mD2.value = mD3.value = mSyn.value = mPr.value = '';
    modal.classList.add('active'); mName.focus();
}
function openEdit(i) {
    editIdx = i; const p = allPkgs[i]; modTitle.textContent = 'Sửa: ' + p.name;
    mName.value = p.name; mD1.value = p.details[0] || ''; mD2.value = p.details[1] || ''; mD3.value = p.details[2] || '';
    mSyn.value = p.syntax; mPr.value = p.price;
    modal.classList.add('active'); mName.focus();
}
function closeModal() { modal.classList.remove('active'); editIdx = -1; }
function savePkg() {
    const n = mName.value.trim(), d1 = mD1.value.trim(), d2 = mD2.value.trim(), d3 = mD3.value.trim();
    const syn = mSyn.value.trim(), pr = mPr.value.trim();
    if (!n || !d1 || !syn || !pr) { alert('Vui lòng điền đầy đủ *'); return; }
    const det = [d1]; if (d2) det.push(d2); if (d3) det.push(d3);
    editIdx >= 0 ? allPkgs[editIdx] = { name: n, details: det, syntax: syn, price: pr } : allPkgs.push({ name: n, details: det, syntax: syn, price: pr });
    savePkgs(); closeModal(); renderList(searchInput.value); drawCanvas();
}
function delPkg(i) {
    if (!confirm(`Xóa "${allPkgs[i].name}"?`)) return;
    selectedPkgs.delete(i);
    const ns = new Set();
    selectedPkgs.forEach(j => { if (j < i) ns.add(j); else if (j > i) ns.add(j - 1); });
    selectedPkgs = ns; allPkgs.splice(i, 1); savePkgs();
    selCountEl.textContent = selectedPkgs.size; renderList(searchInput.value); drawCanvas();
}

// =========================================
// Background
// =========================================
function uploadBg(f) {
    if (!f) return;
    const r = new FileReader();
    r.onload = e => {
        const img = new Image();
        img.onload = () => { bgImage = img; bgPrevImg.src = e.target.result; bgPrev.style.display = 'block'; btnRmBg.style.display = 'block'; bgColorControls.style.display = 'none'; drawCanvas(); };
        img.src = e.target.result;
    };
    r.readAsDataURL(f);
}
function removeBg() { bgImage = null; bgPrev.style.display = 'none'; btnRmBg.style.display = 'none'; bgInput.value = ''; bgColorControls.style.display = ''; drawCanvas(); }

// =========================================
// Auto-fit text: shrink font until it fits maxWidth
// =========================================
function fitText(text, weight, startSize, minSize, fontFamily, maxWidth) {
    let sz = startSize;
    ctx.font = `${weight} ${sz}px "${fontFamily}", sans-serif`;
    while (ctx.measureText(text).width > maxWidth && sz > minSize) {
        sz -= 1;
        ctx.font = `${weight} ${sz}px "${fontFamily}", sans-serif`;
    }
    return sz;
}

// =========================================
// Canvas Drawing
// =========================================
const W = 1080, H = 1920;

function drawCanvas() {
    const sel = Array.from(selectedPkgs).sort((a, b) => a - b).map(i => allPkgs[i]);
    const count = sel.length;
    ctx.clearRect(0, 0, W, H);

    // --- User colors ---
    const cName = colorNameEl.value;
    const cDet1 = colorDet1El.value;
    const cDet2 = colorDet2El.value;
    const cDet3 = colorDet3El.value;
    const cSyn = colorSynEl.value;
    const cPrice = colorPrEl.value;
    const cTitleTxt = colorTitleTxtEl.value;
    const cTitleBg = colorTitleBgEl.value;
    const titleFS = parseInt(sizeTitleR.value);

    // --- Background ---
    if (bgImage) {
        const iw = bgImage.width, ih = bgImage.height, cr = W / H, ir = iw / ih;
        let sx, sy, sw, sh;
        if (ir > cr) { sh = ih; sw = ih * cr; sx = (iw - sw) / 2; sy = 0; }
        else { sw = iw; sh = iw / cr; sx = 0; sy = (ih - sh) / 2; }
        ctx.drawImage(bgImage, sx, sy, sw, sh, 0, 0, W, H);
        ctx.fillStyle = 'rgba(255,255,240,0.75)'; ctx.fillRect(0, 0, W, H);
    } else {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, colorBgTopEl.value); g.addColorStop(1, colorBgBotEl.value);
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }

    if (count === 0) {
        ctx.fillStyle = '#90a4ae';
        ctx.font = `600 36px "${contentFont}", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('Chọn gói cước bên trái để tạo ảnh', W / 2, H / 2);
        ctx.textAlign = 'start'; return;
    }

    const title = titleInput.value || 'GÓI CƯỚC 5G';
    const pad = 50;

    // --- User settings ---
    const userNameFS = parseInt(sizeNameR.value);
    const userDetFS = parseInt(sizeDetR.value);
    const userPrFS = parseInt(sizePrR.value);
    const nameColW = parseInt(colNameR.value);
    const priceColW = parseInt(colPriceR.value);
    const lStyle = lineStyleSel.value;
    const lWidth = parseInt(lineWR.value);

    // --- Outer decorative border ---
    ctx.setLineDash([]);
    drawRRect(pad - 20, pad - 20, W - 2 * (pad - 20), H - 2 * (pad - 20), 28, null, cTitleBg, 8);

    // --- Header ---
    const hx = pad, hy = pad, hw = W - 2 * pad, hh = 100;
    drawRRect(hx, hy, hw, hh, 14, cTitleBg, null, 0);
    ctx.fillStyle = cTitleTxt;
    let hfs = titleFS;
    ctx.font = `900 ${hfs}px "${titleFont}", sans-serif`;
    while (ctx.measureText(title).width > hw - 50 && hfs > 16) {
        hfs -= 2; ctx.font = `900 ${hfs}px "${titleFont}", sans-serif`;
    }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(title, W / 2, hy + hh / 2);
    ctx.textAlign = 'start'; ctx.textBaseline = 'alphabetic';

    // --- Table geometry ---
    const tTop = hy + hh + 15;
    const tBot = H - pad - 10;
    const tH = tBot - tTop;
    const tX = pad, tW = W - 2 * pad;

    const userRowH = parseInt(rowHR.value);
    let rh;
    if (userRowH > 0) {
        rh = userRowH;
    } else {
        const maxRH = 220, minRH = 90;
        rh = Math.max(minRH, Math.min(maxRH, tH / count));
    }
    const totalH = rh * count;
    const startY = tTop + (tH - totalH) / 2;

    // Column positions
    const cellPad = 15;
    const div1X = tX + nameColW;
    const div2X = tX + tW - priceColW;
    const nameUsable = nameColW - cellPad * 2;
    const priceUsable = priceColW - cellPad * 2;
    const detUsable = (div2X - div1X) - cellPad * 2;

    // --- Draw row backgrounds ---
    sel.forEach((pkg, i) => {
        const y = startY + i * rh;
        ctx.fillStyle = i % 2 === 0 ? '#fff8e1' : '#fffde7';
        ctx.fillRect(tX, y, tW, rh);
    });

    // --- Draw text (auto-fit) ---
    sel.forEach((pkg, i) => {
        const y = startY + i * rh;
        const cy = y + rh / 2;

        // --- NAME ---
        const actualNameFS = fitText(pkg.name, '900', userNameFS, 12, contentFont, nameUsable);
        ctx.fillStyle = cName;
        ctx.font = `900 ${actualNameFS}px "${contentFont}", sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(pkg.name, tX + nameColW / 2, cy);

        // --- DETAILS ---
        const dLines = pkg.details;
        const synFS = Math.max(12, userDetFS - 2);
        const totalLines = dLines.length + 1;
        const lineH = Math.min(userDetFS * 1.5, (rh - cellPad * 2) / totalLines);
        const blockH = totalLines * lineH;
        const tsy = cy - blockH / 2 + lineH * 0.5;

        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';

        dLines.forEach((line, li) => {
            const fs = fitText(line, '700', userDetFS, 10, contentFont, detUsable);
            // Detail 1 = first line, Detail 2 = second line, Detail 3 = third line
            ctx.fillStyle = li === 0 ? cDet1 : li === 1 ? cDet2 : cDet3;
            ctx.font = `700 ${fs}px "${contentFont}", sans-serif`;
            ctx.fillText(line, div1X + cellPad, tsy + li * lineH);
        });

        // --- SYNTAX (full line, single color) ---
        const sny = tsy + dLines.length * lineH;
        const synLine = 'Cú pháp đăng ký: ' + pkg.syntax;
        const synActual = fitText(synLine, '600', synFS, 10, contentFont, detUsable);
        ctx.fillStyle = cSyn;
        ctx.font = `600 ${synActual}px "${contentFont}", sans-serif`;
        ctx.fillText(synLine, div1X + cellPad, sny);

        // --- PRICE ---
        const actualPrFS = fitText(pkg.price, '900', userPrFS, 14, contentFont, priceUsable);
        ctx.fillStyle = cPrice;
        ctx.font = `900 ${actualPrFS}px "${contentFont}", sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(pkg.price, div2X + priceColW / 2, cy);

        ctx.textAlign = 'start'; ctx.textBaseline = 'alphabetic';
    });

    // --- Draw table lines ON TOP ---
    applyLineDash(lStyle, lWidth);
    ctx.strokeStyle = '#888888';
    ctx.lineWidth = lWidth;

    ctx.strokeRect(tX, startY, tW, totalH);

    for (let i = 1; i < count; i++) {
        const ly = startY + i * rh;
        ctx.beginPath(); ctx.moveTo(tX, ly); ctx.lineTo(tX + tW, ly); ctx.stroke();
    }

    ctx.beginPath(); ctx.moveTo(div1X, startY); ctx.lineTo(div1X, startY + totalH); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(div2X, startY); ctx.lineTo(div2X, startY + totalH); ctx.stroke();

    ctx.setLineDash([]);
}

function applyLineDash(style, w) {
    switch (style) {
        case 'dashed': ctx.setLineDash([w * 4, w * 3]); break;
        case 'dotted': ctx.setLineDash([w, w * 2]); break;
        default: ctx.setLineDash([]); break;
    }
}

function drawRRect(x, y, w, h, r, fill, stroke, lw) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.setLineDash([]); ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
}

// =========================================
// Export
// =========================================
function generateRandomName() {
    const now = new Date();
    const ts = now.getFullYear().toString() +
        String(now.getMonth() + 1).padStart(2, '0') +
        String(now.getDate()).padStart(2, '0') +
        String(now.getHours()).padStart(2, '0') +
        String(now.getMinutes()).padStart(2, '0') +
        String(now.getSeconds()).padStart(2, '0');
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let rand = '';
    for (let i = 0; i < 6; i++) rand += chars[Math.floor(Math.random() * chars.length)];
    return `goicuoc_${ts}_${rand}`;
}

function exportImg(fmt) {
    if (selectedPkgs.size === 0) { alert('Chọn ít nhất 1 gói!'); return; }
    const a = document.createElement('a');
    const randomName = generateRandomName();
    a.download = randomName + (fmt === 'jpg' ? '.jpg' : '.png');
    a.href = canvas.toDataURL(fmt === 'jpg' ? 'image/jpeg' : 'image/png', 0.95);
    a.click();
}

// =========================================
// Excel Import & Template
// =========================================
function importFromExcel(file) {
    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const sheet = workbook.Sheets[workbook.SheetNames[0]];
            const rows = XLSX.utils.sheet_to_json(sheet);
            if (rows.length === 0) { alert('File Excel không có dữ liệu!'); return; }
            let added = 0;
            rows.forEach(row => {
                const name = (row['Tên gói'] || row['ten_goi'] || '').toString().trim();
                const d1 = (row['Mô tả 1'] || row['mo_ta_1'] || '').toString().trim();
                const d2 = (row['Mô tả 2'] || row['mo_ta_2'] || '').toString().trim();
                const d3 = (row['Mô tả 3'] || row['mo_ta_3'] || '').toString().trim();
                const syntax = (row['Cú pháp đăng ký'] || row['Cú pháp'] || row['cu_phap'] || '').toString().trim();
                const price = (row['Giá'] || row['gia'] || '').toString().trim();
                if (!name || !d1 || !syntax || !price) return;
                const details = [d1];
                if (d2) details.push(d2);
                if (d3) details.push(d3);
                allPkgs.push({ name, details, syntax, price });
                added++;
            });
            savePkgs();
            renderList(searchInput.value);
            drawCanvas();
            alert(`Đã import thành công ${added} gói cước!`);
        } catch (err) {
            alert('Lỗi đọc file Excel: ' + err.message);
        }
    };
    reader.readAsArrayBuffer(file);
}

function downloadTemplate() {
    const templateData = [
        { 'Tên gói': '5G90', 'Mô tả 1': '4GB/ngày & 20GB lưu trữ Mybox', 'Mô tả 2': '', 'Mô tả 3': '', 'Cú pháp đăng ký': '5G90 Vin gửi 290', 'Giá': '90K' },
        { 'Tên gói': '5G160B', 'Mô tả 1': '4GB/ngày & 20GB lưu trữ Mybox', 'Mô tả 2': '10P/cuộc gọi nội mạng + 100P ngoại mạng', 'Mô tả 3': '', 'Cú pháp đăng ký': '5G160B Vin gửi 290', 'Giá': '160K' },
        { 'Tên gói': '5G500B', 'Mô tả 1': '20GB/ngày & 200GB lưu trữ Mybox', 'Mô tả 2': '20P/cuộc gọi nội mạng + 500P ngoại mạng', 'Mô tả 3': 'Miễn phí ClipTV Premium', 'Cú pháp đăng ký': '5G500B Vin gửi 290', 'Giá': '500K' },
    ];
    const ws = XLSX.utils.json_to_sheet(templateData);
    // Set column widths
    ws['!cols'] = [
        { wch: 12 }, // Tên gói
        { wch: 40 }, // Mô tả 1
        { wch: 45 }, // Mô tả 2
        { wch: 45 }, // Mô tả 3
        { wch: 28 }, // Cú pháp đăng ký
        { wch: 10 }, // Giá
    ];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Gói cước');
    XLSX.writeFile(wb, 'mau_goi_cuoc.xlsx');
}

// =========================================
// Events
// =========================================
titleInput.addEventListener('input', drawCanvas);
searchInput.addEventListener('input', e => renderList(e.target.value));
$('btnExport').addEventListener('click', () => exportImg('png'));
$('btnExportJPG').addEventListener('click', () => exportImg('jpg'));
btnUpBg.addEventListener('click', () => bgInput.click());
bgInput.addEventListener('change', e => uploadBg(e.target.files[0]));
btnRmBg.addEventListener('click', removeBg);
btnAdd.addEventListener('click', openNew);
modClose.addEventListener('click', closeModal);
btnCan.addEventListener('click', closeModal);
btnSav.addEventListener('click', savePkg);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

// Excel import & template
const excelInput = $('excelImportInput');
$('btnImportExcel').addEventListener('click', () => excelInput.click());
excelInput.addEventListener('change', e => { if (e.target.files[0]) { importFromExcel(e.target.files[0]); e.target.value = ''; } });
$('btnDownloadTemplate').addEventListener('click', downloadTemplate);

fontTitleSel.addEventListener('change', e => { titleFont = e.target.value; drawCanvas(); });
fontContSel.addEventListener('change', e => { contentFont = e.target.value; drawCanvas(); });

// Range sliders
const allRanges = [
    [sizeNameR, valNameEl], [sizeDetR, valDetEl], [sizePrR, valPrEl],
    [sizeTitleR, valTitleSzEl],
    [colNameR, valColNameEl], [colPriceR, valColPriceEl], [lineWR, valLWEl]
];
allRanges.forEach(([range, valEl]) => {
    range.addEventListener('input', () => {
        allRanges.forEach(([r, v]) => v.textContent = r.value);
        drawCanvas();
    });
});

// Row height slider (special: 0 = auto)
rowHR.addEventListener('input', () => {
    const v = parseInt(rowHR.value);
    valRowHEl.textContent = v === 0 ? 'Tự động' : v;
    drawCanvas();
});

lineStyleSel.addEventListener('change', drawCanvas);

// Color pickers
const colorPickers = [
    [colorNameEl, hexNameEl], [colorDet1El, hexDet1El], [colorDet2El, hexDet2El], [colorDet3El, hexDet3El],
    [colorSynEl, hexSynEl], [colorPrEl, hexPrEl],
    [colorTitleTxtEl, hexTitleTxtEl], [colorTitleBgEl, hexTitleBgEl],
    [colorBgTopEl, hexBgTopEl], [colorBgBotEl, hexBgBotEl]
];
colorPickers.forEach(([picker, hexEl]) => {
    picker.addEventListener('input', () => {
        hexEl.textContent = picker.value;
        drawCanvas();
    });
});

document.addEventListener('keydown', e => {
    if (modal.classList.contains('active')) {
        if (e.key === 'Enter') savePkg();
        if (e.key === 'Escape') closeModal();
    }
});

// =========================================
// Init
// =========================================
renderList();
drawCanvas();
