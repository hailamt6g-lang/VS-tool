/*
 * Release v1.0.0 -VietSchoolTool
 */
(async function () { 
'use strict';

    // ================= KHÓA MẬT KHẨU =================
    //crypto.subtle.digest('SHA-256', new TextEncoder().encode('Password')).then(b => console.log(Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('')))
    const PW_HASH = '8c3a0ce566cf5ddbb56afc54b1c980b319fcff7807bcbbfcffb607f2cd1e1603';
    const PW_MAX_TRY = 5;
    const pwOk = await new Promise(resolve => {
        if (!(window.crypto && crypto.subtle)) { alert('Trình duyệt / trang này không hỗ trợ xác thực mật khẩu (cần https).'); resolve(false); return; }
        const sha = async s => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))).map(b => b.toString(16).padStart(2, '0')).join('');
        const ov = document.createElement('div');
        ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(8,9,18,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;font:14px/1.45 "Inter","Segoe UI",system-ui,sans-serif';
        ov.innerHTML =
            '<div style="width:min(92vw,340px);background:#171a2e;color:#e8eaf6;border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:20px;box-shadow:0 20px 60px rgba(0,0,0,.6);display:flex;flex-direction:column;gap:10px">' +
            '<b style="font-size:16px">🔒 VietSchool Tool</b>' +
            '<span style="color:#8b90ad;font-size:12.5px">Nhập mật khẩu để sử dụng tool.</span>' +
            '<input id="ja-pw-i" type="password" autocomplete="off" placeholder="Mật khẩu" style="width:100%;box-sizing:border-box;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);color:#e8eaf6;border-radius:10px;padding:10px 12px;font:inherit;outline:0;font-size:16px">' +
            '<span id="ja-pw-e" style="color:#f87171;font-size:12px;min-height:16px"></span>' +
            '<div style="display:flex;gap:8px">' +
            '<button id="ja-pw-ok" style="flex:1;border:0;border-radius:10px;padding:10px;font:inherit;font-weight:600;color:#fff;cursor:pointer;background:linear-gradient(135deg,#7c5cff,#22d3ee)">Mở khóa</button>' +
            '<button id="ja-pw-no" style="flex:1;border:1px solid rgba(255,255,255,.15);border-radius:10px;padding:10px;font:inherit;font-weight:600;color:#e8eaf6;cursor:pointer;background:rgba(255,255,255,.06)">Hủy</button>' +
            '</div></div>';
        document.body.appendChild(ov);
        const inp = ov.querySelector('#ja-pw-i'), err = ov.querySelector('#ja-pw-e');
        let tries = 0, busy = false;
        const finish = v => { ov.remove(); resolve(v); };
        const submit = async () => {
            if (busy) return; busy = true;
            const h = await sha(inp.value);
            if (h === PW_HASH) { finish(true); return; }
            tries++; inp.value = '';
            if (tries >= PW_MAX_TRY) { finish(false); return; }
            err.textContent = 'Sai mật khẩu (còn ' + (PW_MAX_TRY - tries) + ' lần thử).';
            busy = false; inp.focus();
        };
        ov.querySelector('#ja-pw-ok').onclick = submit;
        ov.querySelector('#ja-pw-no').onclick = () => finish(false);
        ['keydown', 'keypress', 'keyup'].forEach(ev => ov.addEventListener(ev, e => e.stopPropagation()));
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); else if (e.key === 'Escape') finish(false); });
        setTimeout(() => inp.focus(), 50);
    });
    if (!pwOk) { console.log('🔒 Chưa mở khóa - tool không được tải.'); return; }
    // ================= HẾT KHÓA MẬT KHẨU =================

console.log('⏳ Chờ 5 giây rồi load JoinAll...'); 
await new Promise(r => setTimeout(r, 5000)); 
 console.log('✅ Bắt đầu load JoinAll.');


    if (window.__joinAllGui) { window.__joinAllGui.remove(); }

    const DEF = { batch: 20, rest: 30, warnMin: 60, notif: true, sound: true, wake: false, theme: 'dark', accent: 0, min: false, fz: 1, alpha: 0.62, w: 380, h: 200, recover: true, keep: true, dry: false, early: true, sm: 100, gl: true, glb: 24, gls: 180, glt: true, e_on: false, e_scope: 'all', e_todo: false, e_anchor: 'auto', e_sel: [], e_foc: '', e_foconly: false, e_line: true, e_box: true, e_dot: false, e_name: true, e_info: true, e_dist: true, e_bar: true, e_stat: true, e_cnt: true, e_arrow: true, e_radar: true, e_glow: true, e_bstyle: '2d', e_lorg: 'b', e_dunit: 'time', e_ca: '#00ffff', e_cu: '#ff4d4d', e_cd: '#22c55e', e_cx: '#9ca3af', e_bystate: true, e_alpha: 0.9, e_rad: 6, e_lw: 2, e_fz: 1, e_rb: false, e_rbs: 30, tw: 300, tao: 1, tlen: 0, tx: 0, ty: 20, tfz: 1, tdur: 8, tal: 1, trad: 0, tbg: '', ttx: '', tac: '', tpos: 'tr', excl: '', pin: '', layout: 'auto', digest: true, tabLbl: 0, custom: false, c1: '#7c5cff', c2: '#22d3ee', grad: true, ang: 135, bg: '', rad: 11, hideBtn: [], hideTab: [], pc: {} };
    const cfg = Object.assign({}, DEF);
    const ACCENTS = [['Tím', '#7c5cff', '#22d3ee'], ['Lục', '#10b981', '#22d3ee'], ['Cam', '#f97316', '#ec4899'], ['Dương', '#3b82f6', '#06b6d4'], ['Hồng', '#ec4899', '#8b5cf6']];
    // các phần màu có thể chỉnh riêng: [khóa, nhãn, biến CSS, alpha (-1: nền bảng theo độ trong suốt, 0: đặc)]
    const PARTS = [['bg', 'Nền bảng', '--bg', -1], ['tx', 'Chữ chính', '--tx', 0], ['mu', 'Chữ phụ', '--mu', 0], ['logtx', 'Chữ nhật ký', '--logtx', 0],
        ['card', 'Thẻ / ô nổi', '--card', 0], ['view', 'Vùng nội dung', '--view', 0.35], ['line', 'Viền và đường kẻ', '--line', 0.18],
        ['a1', 'Màu chủ đạo 1 (nút, tab đang chọn)', '--a1', 0], ['a2', 'Màu chủ đạo 2 (gradient, số liệu)', '--a2', 0],
        ['ok', 'Thành công', '--ok', 0], ['warn', 'Cảnh báo', '--warn', 0], ['err', 'Lỗi', '--err', 0]];
    function sanitizeCfg(c) {
        const o = {};
        if (!c || typeof c !== 'object') return o;
        const n = (k, min, max, int) => { const v = Number(c[k]); if (c[k] !== null && c[k] !== '' && isFinite(v)) o[k] = Math.max(min, Math.min(max, int ? Math.round(v) : v)); };
        n('batch', 1, 50, true); n('rest', 5, 600, true); n('warnMin', 5, 10080, true);
        n('tabLbl', 0, 2, true); n('ang', 0, 360, true); n('rad', 0, 20, true);
        ['c1', 'c2'].forEach(k => { if (typeof c[k] === 'string' && /^#[0-9a-f]{6}$/i.test(c[k])) o[k] = c[k]; });
        n('sm', 0, 200, true); n('glb', 0, 60, true); n('gls', 100, 300, true);
        ['gl', 'glt', 'e_on', 'e_todo', 'e_foconly', 'e_bystate', 'e_rb', 'e_line', 'e_box', 'e_dot', 'e_name', 'e_info', 'e_dist', 'e_bar', 'e_stat', 'e_cnt', 'e_arrow', 'e_radar', 'e_glow'].forEach(k => { if (typeof c[k] === 'boolean') o[k] = c[k]; });
        n('e_alpha', 0.1, 1); n('e_rad', 0, 30, true); n('e_lw', 1, 8, true); n('e_fz', 0.6, 2); n('e_rbs', 1, 100, true);
        ['e_ca', 'e_cu', 'e_cd', 'e_cx'].forEach(k => { if (typeof c[k] === 'string' && /^#[0-9a-f]{6}$/i.test(c[k])) o[k] = c[k]; });
        [['e_scope', ['all', 'pick']], ['e_anchor', ['auto', 'page', 'radar']], ['e_bstyle', ['2d', '3d', 'corner', 'fill']], ['e_lorg', ['b', 'c', 't', 'm']], ['e_dunit', ['time', 'px']]].forEach(x => { if (x[1].indexOf(c[x[0]]) >= 0) o[x[0]] = c[x[0]]; });
        if (typeof c.e_foc === 'string' && c.e_foc.length <= 64) o.e_foc = c.e_foc;
        if (Array.isArray(c.e_sel)) o.e_sel = c.e_sel.filter(x => typeof x === 'string' && x.length <= 64).slice(0, 20000);
        n('tw', 200, 900, true); n('tlen', 0, 600, true); n('tx', 0, 1000, true); n('ty', 0, 1000, true); n('tfz', 0.8, 1.6); n('tdur', 2, 120, true); n('tal', 0.05, 1); n('tao', 0.2, 1); n('trad', 0, 20, true);
        ['tbg', 'ttx', 'tac'].forEach(k => { if (typeof c[k] === 'string' && (c[k] === '' || /^#[0-9a-f]{6}$/i.test(c[k]))) o[k] = c[k]; });
        if (['tr', 'tl', 'br', 'bl'].indexOf(c.tpos) >= 0) o.tpos = c.tpos;
        if (typeof c.bg === 'string' && (c.bg === '' || /^#[0-9a-f]{6}$/i.test(c.bg))) o.bg = c.bg;
        if (Array.isArray(c.hideBtn)) o.hideBtn = c.hideBtn.filter(x => ['ja-refresh', 'ja-retry', 'ja-report', 'ja-csv', 'ja-clear'].indexOf(x) >= 0);
        if (Array.isArray(c.hideTab)) o.hideTab = c.hideTab.filter(x => ['rooms', 'stat', 'tool', 'esp', 'login', 'music'].indexOf(x) >= 0); n('fz', 0.8, 1.4); n('alpha', 0.35, 1); n('w', 320, 20000, true); n('h', 140, 20000, true);
        ['notif', 'sound', 'wake', 'min', 'recover', 'keep', 'dry', 'early', 'digest', 'custom', 'grad'].forEach(k => { if (typeof c[k] === 'boolean') o[k] = c[k]; });
        ['excl', 'pin'].forEach(k => { if (typeof c[k] === 'string') o[k] = c[k].slice(0, 300); });
        if (c.pc && typeof c.pc === 'object' && !Array.isArray(c.pc)) { o.pc = {}; PARTS.forEach(p => { const v = c.pc[p[0]]; if (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v)) o.pc[p[0]] = v.toLowerCase(); }); }
        if (c.layout === 'auto' || c.layout === 'mob' || c.layout === 'pc') o.layout = c.layout;
        if (c.theme === 'dark' || c.theme === 'light') o.theme = c.theme;
        if (Number.isInteger(c.accent) && c.accent >= 0 && c.accent < ACCENTS.length) o.accent = c.accent;
        return o;
    }
    const loadJSON = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === 'object' ? v : d; } catch (e) { return d; } };
    const saveJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
    Object.assign(cfg, sanitizeCfg(loadJSON('ja-cfg', {})));

    // ---- thống kê + trạng thái phòng đã xong (lưu localStorage) ----
    const KINDS = ['xacnhan', 'daxacnhan', 'khongcan', 'vaophongKT'];
    const st = loadJSON('ja-stats', { days: {} });
    if (!st.days || typeof st.days !== 'object' || Array.isArray(st.days)) st.days = {};
    const doneStore = loadJSON('ja-done', {});
    const restored = new Map();   // id(chuỗi) -> kind, áp dụng khi lấy được danh sách phòng
    let dirty = false, runMark = 0;
    const dayKey = d => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    (function () {
        const lim = Date.now() - 90 * 864e5;
        Object.keys(doneStore).forEach(id => {
            const v = doneStore[id];
            if (Array.isArray(v) && KINDS.indexOf(v[0]) >= 0 && v[1] > lim) restored.set(id, v[0]); else delete doneStore[id];
        });
        const dl = Object.keys(st.days).sort();
        while (dl.length > 90) delete st.days[dl.shift()];
    })();
    const dayRec = k => { const r = st.days[k]; if (!Array.isArray(r) || r.length < 2) st.days[k] = [0, 0]; return st.days[k]; };
    const monRec = k => { const r = dayRec(k); if (!r[2] || typeof r[2] !== 'object' || Array.isArray(r[2])) r[2] = {}; return r[2]; };
    // ---- cờ thủ công theo phòng: ign (bỏ qua) / pin (ghim); 1 = bật, 0 = ép tắt (ghi đè từ khóa) ----
    const flags = { ign: {}, pin: {} };
    (function () {
        const f = loadJSON('ja-flags', {});
        ['ign', 'pin'].forEach(t => {
            const o = f[t]; if (!o || typeof o !== 'object') return;
            Object.keys(o).slice(0, 3000).forEach(id => { if (/^[\w-]{1,40}$/.test(id) && (o[id] === 0 || o[id] === 1)) flags[t][id] = o[id]; });
        });
    })();
    let flagVer = 0;
    const saveFlags = () => { flagVer++; saveJSON('ja-flags', flags); };
    // ---- nhật ký lưu lâu dài ----
    const LOGMAX = 500;
    let logStore = loadJSON('ja-log', []);
    if (!Array.isArray(logStore)) logStore = [];
    logStore = logStore.filter(e => Array.isArray(e) && e.length === 3 && isFinite(e[0]) && typeof e[2] === 'string').slice(-LOGMAX);
    let logDirty = false, logTick = 0, logFilter = '';
    // ---- ảnh chụp danh sách phòng (phát hiện thay đổi) + dòng thời gian + cấu hình Telegram ----
    let snap = loadJSON('ja-snap', {}); if (Array.isArray(snap)) snap = {};
    let tl = loadJSON('ja-tl', []); if (!Array.isArray(tl)) tl = [];
    tl = tl.filter(e => Array.isArray(e) && e.length === 4 && isFinite(e[0])).slice(-300);
    let tlDirty = false, snapDirty = false;
    function tlAdd(id, kind, text) { tl.push([Date.now(), String(id), kind, String(text).slice(0, 200)]); if (tl.length > 300) tl.splice(0, tl.length - 300); tlDirty = true; }
    function persistAll() { flushRun(); saveJSON('ja-stats', st); saveJSON('ja-done', doneStore); saveJSON('ja-flags', flags); if (logDirty) { saveJSON('ja-log', logStore); logDirty = false; } if (tlDirty) { saveJSON('ja-tl', tl); tlDirty = false; } if (snapDirty) { saveJSON('ja-snap', snap); snapDirty = false; } dirty = false; }
    function flushRun() {
        if (!runMark) return;
        const n = Date.now(); let d = n - runMark; runMark = n;
        if (d > 60000) d = 60000;            // máy ngủ / tab bị treo: không cộng quá 60 giây
        if (d > 0) { dayRec(dayKey())[1] += d / 1000; dirty = true; }
    }
    function markDone(id, kind) {
        done.set(id, kind);
        doneStore[String(id)] = [kind, Date.now()];
        dayRec(dayKey())[0]++;
        const xi = info.get(id), mn = String((xi && xi.TenMonHoc) || 'Khác').slice(0, 60), mr = monRec(dayKey());
        mr[mn] = (Number(mr[mn]) || 0) + 1;
        tlAdd(id, 'Hoàn thành', '[' + ((xi && xi.TenLop) || '') + ' | ' + mn + '] ' + ((xi && xi.TenBaiHoc) || id));
        persistAll();
    }
    // [mã glyph Font Awesome 6 Solid, emoji dự phòng nếu không tải được font]
    const ICONS = {
        cap: ['\uf19d', '🎓'], play: ['\uf04b', '▶'], pause: ['\uf04c', '⏸'], minus: ['\uf068', '–'], plus: ['\uf067', '+'],
        xmark: ['\uf00d', '✕'], sync: ['\uf021', '🔄'], retry: ['\uf0ad', '🔧'], clip: ['\uf46d', '📋'], csv: ['\uf6dd', '⬇'],
        trash: ['\uf2ed', '🗑'], chart: ['\uf080', '📊'], down: ['\uf019', '⬇'], up: ['\uf093', '⬆'], term: ['\uf120', '≣'], school: ['\uf549', '🏫'], gear: ['\uf013', '⚙'], search: ['\uf002', '🔍'],
        moon: ['\uf186', '🌙'], sun: ['\uf185', '☀'], warn: ['\uf071', '⚠'], check: ['\uf058', '✓'], bell: ['\uf0f3', '🔔'],
        redo: ['\uf2f9', '↻'], ban: ['\uf05e', '⊘'], star: ['\uf005', '★'], link: ['\uf0c1', '🔗'], copy: ['\uf0c5', '⧉'], eye: ['\uf06e', '👁'], open: ['\uf08e', '↗'], toolbox: ['\uf552', '🧰'], bars: ['\uf0c9', '☰'], robot: ['\uf544', '🤖'], image: ['\uf03e', '🖼'], camera: ['\uf030', '📷'], send: ['\uf1d8', '➤']
    };
    ICONS.palette = ['\uf53f', '🎨'];
    ICONS.expand = ['\uf065', '⛶']; ICONS.compress = ['\uf066', '🗗'];
    ICONS.eyeslash = ['\uf070', '🙈']; ICONS.db = ['\uf1c0', '🗄'];
    ICONS.crosshair = ['\uf05b', '🎯']; ICONS.pin = ['\uf3c5', '📍']; ICONS.key = ['\uf084', '🔑']; ICONS.lock = ['\uf023', '🔒']; ICONS.user = ['\uf007', '👤']; ICONS.login = ['\uf090', '➡']; ICONS.edit = ['\uf044', '✎'];
    ICONS.music = ['\uf001', '♪']; ICONS.prev = ['\uf048', '⏮']; ICONS.next = ['\uf051', '⏭']; ICONS.shuffle = ['\uf074', '🔀']; ICONS.repeat = ['\uf363', '🔁']; ICONS.vol = ['\uf028', '🔊']; ICONS.reset = ['\uf0e2', '↺'];
    let faState = null; // null: đang tải, true: ok, false: dùng emoji
    function fa(n) { const i = ICONS[n]; return '<i class="ja-i" data-e="' + i[1] + '">' + (faState === false ? i[1] : i[0]) + '</i>'; }
    const knownIds = new Set(), warned = new Set();
    let seeded = false;
    let tickTimer = null;
    let tries = new Map();           // số lần thử của từng phòng
    const failed = new Set();         // phòng lần thử gần nhất bị lỗi
    let failStreak = 0, sessionWarned = false, failRun = 0, lastRecover = 0, recovering = false, lastPlanSig = '', lastStatHtml = '';
    let wl = null, actx = null;
    const CMD_TIMEOUT_MS = 30000;
    const MAX_TRY = 3;
    const DLL = 'Elearning.Core.LearningRoom';

    let running = false;
    let loopId = 0;
    let listCall = null;
    const listCalls = new Map();   // mọi biến thể lệnh lấy danh sách mà trang đã gọi (Hiện tại, Sắp tới…)
    const done = new Map();
    const info = new Map();
    const ktAnswer = new Map();
    let ktAll = null;
    const stats = { total: 0, pending: 0, ok: 0, err: 0 };
    let statusKey = 'idle';
    let lastRooms = null;
    let wake = false;

    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const toDate = s => new Date(String(s).replace(' ', 'T'));
    const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    // ---- từ khóa bỏ qua / ưu tiên (không phân biệt hoa thường, không cần gõ dấu) ----
    const norm = s => String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase();
    const parseKw = s => String(s || '').split(/[,;\n]/).map(x => norm(x).trim()).filter(Boolean);
    let exclKw = parseKw(cfg.excl), pinKw = parseKw(cfg.pin);
    function hay(x) {
        const h = [x.TenMonHoc, x.TenLop, x.TenBaiHoc];
        Object.keys(x).forEach(k => { if (/giao.?vien|^gv|tengv/i.test(k) && typeof x[k] === 'string') h.push(x[k]); });
        return norm(h.join(' | '));
    }
    const kwHit = (x, list) => { if (!list.length) return false; const t = hay(x); return list.some(k => t.indexOf(k) >= 0); };
    const notStarted = (r, now) => !cfg.early && !!r.ThoiGianBatDau && toDate(r.ThoiGianBatDau) > now;   // cfg.early bật: phòng 'Sắp tới' vẫn vào được dù chưa tới giờ mở
    const flagOf = (t, x) => { const v = flags[t][String(x.BaiHocLopID)]; return v === 1 ? true : v === 0 ? false : null; };
    const isIgnored = x => { const f = flagOf('ign', x); return f !== null ? f : kwHit(x, exclKw); };
    const isPinned = x => { const f = flagOf('pin', x); return f !== null ? f : kwHit(x, pinKw); };

    /* ====================== GUI ====================== */
    const css = `
    #ja-root{color-scheme:dark;--bg:rgba(15,17,28,var(--bga,.85));--panel:rgba(255,255,255,.04);--line:rgba(255,255,255,.09);--tx:#e8eaf6;--mu:#8b90ad;--view:rgba(0,0,0,.28);--logtx:#c5c9e6;--card:#171a2e;--ib:rgba(255,255,255,.07);
      --a1:#7c5cff;--a2:#22d3ee;--ok:#34d399;--warn:#fbbf24;--err:#f87171;
      position:fixed;top:80px;right:24px;width:var(--w,380px);z-index:2147483646;font:13px/1.45 'Inter','Segoe UI',system-ui,sans-serif;color:var(--tx);
      background:var(--bg);backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%);
      border:1px solid var(--line);border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.55),0 0 0 1px color-mix(in srgb,var(--a1) 15%,transparent);
      overflow:hidden;user-select:none;animation:ja-in calc(.35s*var(--sm,1)) cubic-bezier(.2,.9,.3,1.2)}
    @keyframes ja-in{from{opacity:0;transform:translateY(-10px) scale(.96)}to{opacity:1;transform:none}}
    @font-face{font-family:'JAFA';font-style:normal;font-weight:900;font-display:block;src:url(https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/webfonts/fa-solid-900.woff2) format('woff2')}
    #ja-root .ja-i{font-family:'JAFA';font-weight:900;font-style:normal;font-variant:normal;line-height:1;display:inline-block;-webkit-font-smoothing:antialiased;text-rendering:auto}
    #ja-root.nofa .ja-i{font-family:inherit;font-weight:400}
    #ja-root .ja-btn .ja-i,#ja-root .ja-tab .ja-i{margin-right:5px}
    #ja-root .ja-btn.ic .ja-i{margin:0;font-size:14px}
    #ja-root .ja-ib .ja-i{font-size:13px}
    #ja-logo .ja-i{font-size:15px;color:#fff}
    .ja-sr{position:relative;flex:1 1 100%}
    .ja-sr .ja-i{position:absolute;left:10px;top:50%;transform:translateY(-50%);font-size:12px;color:var(--mu);pointer-events:none}
    .ja-sr input{width:100%;padding-left:30px !important}
    .ja-log .ja-i{margin-right:4px}
    #ja-card h4 .ja-i{margin-right:6px}
    #ja-root *{box-sizing:border-box}
    #ja-head{display:flex;align-items:center;gap:10px;padding:12px 14px;cursor:grab;touch-action:none;
      background:linear-gradient(135deg,color-mix(in srgb,var(--a1) 35%,transparent),color-mix(in srgb,var(--a2) 18%,transparent));border-bottom:1px solid var(--line)}
    #ja-head.drag{cursor:grabbing}
    #ja-logo{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;font-size:15px;
      background:linear-gradient(var(--ang,135deg),var(--a1),var(--a2));box-shadow:0 4px 14px color-mix(in srgb,var(--a1) 50%,transparent)}
    #ja-title{flex:1;min-width:0}
    #ja-title b{display:block;font-size:14px;letter-spacing:.2px}
    #ja-title span{display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--mu)}
    #ja-dot,#ja-mdot{width:8px;height:8px;border-radius:50%;background:var(--mu);flex:none}
    #ja-dot.run,#ja-mdot.run{background:var(--ok);box-shadow:0 0 0 0 rgba(52,211,153,.7);animation:ja-pulse calc(1.6s*var(--sm,1)) infinite}
    #ja-dot.wait,#ja-mdot.wait{background:var(--warn);animation:ja-pulse2 calc(1.6s*var(--sm,1)) infinite}
    #ja-dot.stop,#ja-mdot.stop{background:var(--err)}
    @keyframes ja-pulse{70%{box-shadow:0 0 0 8px rgba(52,211,153,0)}100%{box-shadow:0 0 0 0 rgba(52,211,153,0)}}
    @keyframes ja-pulse2{70%{box-shadow:0 0 0 8px rgba(251,191,36,0)}100%{box-shadow:0 0 0 0 rgba(251,191,36,0)}}
    .ja-ib{width:28px;height:28px;border:0;border-radius:8px;background:var(--ib);color:var(--tx);cursor:pointer;font-size:14px;transition:calc(.15s*var(--sm,1))}
    .ja-ib:hover{background:color-mix(in srgb,var(--tx) 18%,transparent)}
    #ja-body{padding:14px;display:flex;flex-direction:column;gap:12px}
    #ja-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
    .ja-st{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:8px 6px;text-align:center}
    .ja-st b{display:block;font-size:18px;font-weight:700}
    .ja-st span{font-size:10.5px;color:var(--mu);text-transform:uppercase;letter-spacing:.6px}
    .ja-st.t b{color:var(--a2)}.ja-st.p b{color:var(--warn)}.ja-st.o b{color:var(--ok)}.ja-st.e b{color:var(--err)}
    #ja-bar{height:6px;border-radius:99px;background:var(--ib);overflow:hidden}
    #ja-bar i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,var(--a1),var(--a2));transition:width calc(.5s*var(--sm,1))}
    #ja-btns{display:flex;gap:8px}
    .ja-btn{flex:1;border:0;border-radius:var(--br,11px);padding:10px 12px;font-weight:600;font-size:13px;font-family:inherit;color:#fff;cursor:pointer;transition:calc(.18s*var(--sm,1))}
    .ja-btn.main{background:linear-gradient(var(--ang,135deg),var(--a1),var(--a2));box-shadow:0 6px 18px color-mix(in srgb,var(--a1) 40%,transparent)}
    .ja-btn.main.stop{background:linear-gradient(135deg,#ef4444,#f97316);box-shadow:0 6px 18px rgba(239,68,68,.35)}
    .ja-btn.sec{background:var(--panel);border:1px solid var(--line);color:var(--tx)}
    .ja-btn.ic{flex:0 0 38px;padding:10px 0}
    .ja-btn.spin{pointer-events:none;opacity:.7}
    .ja-btn.spin span{display:inline-block;animation:ja-spin calc(.8s*var(--sm,1)) linear infinite}
    @keyframes ja-spin{to{transform:rotate(360deg)}}
    .ja-btn:hover{transform:translateY(-1px);filter:brightness(1.1)}
    .ja-btn:active{transform:none}
    #ja-tabs{display:flex;gap:4px;padding:3px;background:var(--panel);border:1px solid var(--line);border-radius:10px}
    .ja-tab{flex:1;border:0;background:none;color:var(--mu);padding:6px;border-radius:8px;font-weight:600;font-size:12px;font-family:inherit;cursor:pointer;transition:calc(.15s*var(--sm,1))}
    .ja-tab.on{background:color-mix(in srgb,var(--a1) 30%,transparent);color:var(--tx)}
    .ja-view{height:var(--vh,200px);overflow-y:auto;border-radius:12px;background:var(--view);border:1px solid var(--line);padding:8px;user-select:text}
    .ja-view::-webkit-scrollbar{width:6px}.ja-view::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--tx) 25%,transparent);border-radius:9px}
    .ja-log{font-size:calc(11.5px*var(--fz,1));line-height:1.5;font-family:ui-monospace,Menlo,Consolas,monospace;padding:2px 0;word-break:break-word;color:var(--logtx)}
    .ja-log em{font-style:normal;color:var(--mu);margin-right:6px}
    .ja-log.ok{color:var(--ok)}.ja-log.warn{color:var(--warn)}.ja-log.err{color:var(--err)}
    .ja-room{padding:8px 10px;border-radius:10px;background:var(--panel);margin-bottom:6px;border:1px solid var(--line)}
    .ja-room b{display:block;font-size:calc(12.5px*var(--fz,1));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .ja-room small{color:var(--mu);display:flex;justify-content:space-between;gap:8px;margin-top:2px;font-size:calc(11px*var(--fz,1))}
    .ja-badge{padding:1px 8px;border-radius:99px;font-size:10.5px;font-weight:600;background:color-mix(in srgb,var(--tx) 12%,transparent);flex:none}
    .ja-badge.ok{background:rgba(52,211,153,.18);color:var(--ok)}
    .ja-badge.pd{background:rgba(251,191,36,.16);color:var(--warn)}
    .ja-empty{color:var(--mu);text-align:center;padding:60px 0;font-size:12px}
    #ja-root.min{width:auto}
    #ja-root.min #ja-body{display:none}
    #ja-root.min #ja-grip{display:none}
    #ja-grip{position:absolute;right:0;bottom:0;width:26px;height:26px;cursor:nwse-resize;touch-action:none;z-index:6;
      background:linear-gradient(135deg,transparent 0 52%,var(--mu) 52% 58%,transparent 58% 70%,var(--mu) 70% 76%,transparent 76% 88%,var(--mu) 88% 94%,transparent 94%);
      opacity:.55;transition:opacity calc(.15s*var(--sm,1));border-bottom-right-radius:18px}
    #ja-grip:hover,#ja-grip.on{opacity:1}
    #ja-root.min #ja-title{display:none}
    #ja-mini{display:none;flex:1;min-width:0;align-items:center;gap:8px;font-weight:600;font-size:12.5px;white-space:nowrap;cursor:pointer}
    #ja-root.min #ja-mini{display:flex}
    #ja-mini b{font-size:15px}
    #ja-mini .sep{color:var(--mu)}
    #ja-root.min #ja-head{border-bottom:0;padding:8px 10px}
    #ja-modal{position:absolute;inset:0;background:rgba(8,9,18,.78);backdrop-filter:blur(6px);display:flex;visibility:hidden;opacity:0;pointer-events:none;transition:opacity calc(.25s*var(--sm,1)) ease,visibility 0s linear calc(.25s*var(--sm,1));align-items:center;justify-content:center;padding:16px;z-index:5}
    #ja-modal.show{visibility:visible;opacity:1;pointer-events:auto;transition:opacity calc(.25s*var(--sm,1)) ease,visibility 0s}
    #ja-modal #ja-card{transform:scale(.92) translateY(10px);transition:transform calc(.32s*var(--sm,1)) cubic-bezier(.2,.9,.3,1.2)}
    #ja-modal.show #ja-card{transform:none}
    #ja-card{width:100%;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;box-shadow:0 14px 40px rgba(0,0,0,.5)}
    #ja-card h4{margin:0 0 4px;font-size:14px;color:var(--warn)}
    #ja-card p{margin:0 0 12px;color:var(--mu);font-size:12px}
    #ja-card .nm{font-weight:600;font-size:13px;margin-bottom:2px}
    #ja-card .ds{font-size:12px;color:var(--mu);margin-bottom:12px}
    #ja-card .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    #ja-root.light{color-scheme:light;--bg:rgba(255,255,255,var(--bga,.85));--panel:rgba(0,0,0,.04);--line:rgba(0,0,0,.1);--tx:#1b1e3a;--mu:#666b8c;--view:rgba(0,0,0,.04);--logtx:#2b2f52;--card:#fff;--ib:rgba(0,0,0,.07);
      box-shadow:0 20px 60px rgba(30,30,60,.25),0 0 0 1px color-mix(in srgb,var(--a1) 25%,transparent)}
    #ja-root.light .ja-log em{color:var(--mu)}
    .ja-btn.ic{flex:0 0 38px;padding:10px 0}
    #ja-rwrap{display:flex;flex-direction:column;height:var(--vh,200px);min-height:0;box-sizing:border-box}
    #ja-rwrap #ja-filter{flex:0 0 auto;margin-bottom:6px}
    #ja-rwrap .ja-view{flex:1 1 auto;height:auto !important;min-height:0;overflow-y:auto}
    #ja-filter{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}
    #ja-filter input,#ja-filter select,.ja-row input[type=number]{background:var(--panel);border:1px solid var(--line);color:var(--tx);border-radius:9px;padding:6px 8px;font-size:12px;font-family:inherit;outline:0;min-width:0}
    #ja-filter input:focus,#ja-filter select:focus,.ja-row input[type=number]:focus{border-color:var(--a1)}
    #ja-filter input{flex:1 1 100%}
    #ja-filter select{flex:1 1 0}
    #ja-filter option{background:var(--card);color:var(--tx)}
    .ja-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 2px;border-bottom:1px solid var(--line)}
    .ja-row:last-child{border:0}
    .ja-row label{font-size:calc(12px*var(--fz,1))}
    .ja-row input[type=number]{width:72px;text-align:center}
    .ja-row input[type=checkbox]{width:18px;height:18px;accent-color:var(--a1);cursor:pointer}
    .ja-seg{display:flex;gap:4px}
    .ja-seg button{border:1px solid var(--line);background:var(--panel);color:var(--tx);padding:4px 12px;border-radius:8px;cursor:pointer;font-weight:600;font-size:11.5px;font-family:inherit}
    .ja-seg button.on{background:linear-gradient(var(--ang,135deg),var(--a1),var(--a2));color:#fff;border-color:transparent}
    #ja-sw{display:flex;gap:6px}
    #ja-sw button{width:22px;height:22px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0}
    #ja-sw button.on{border-color:var(--tx)}
    .ja-badge.er{background:rgba(248,113,113,.18);color:var(--err)}
    .ja-tab{padding:6px 2px !important;font-size:11.5px !important;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}
    .ja-row input[type=range]{width:120px;accent-color:var(--a1);cursor:pointer}
    .ja-row .vv{font-weight:700;color:var(--a2);margin-left:4px;font-size:11.5px}
    .ja-row.col{flex-wrap:wrap}
    .ja-seg button.dg{color:var(--err)}
    .ja-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px}
    .ja-c2{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:7px 4px;text-align:center}
    .ja-c2 b{display:block;font-size:17px;color:var(--a2)}
    .ja-c2 span{font-size:10px;color:var(--mu);text-transform:uppercase;letter-spacing:.4px}
    .ja-run{display:flex;justify-content:space-between;font-size:11.5px;color:var(--mu);margin-bottom:10px;padding:0 2px}
    .ja-run b{color:var(--tx)}
    .ja-chart{display:flex;align-items:flex-end;gap:6px;height:96px;padding:0 2px}
    .ja-col{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:3px;font-size:10px;color:var(--mu)}
    .ja-col i{display:block;width:100%;border-radius:6px 6px 3px 3px;background:linear-gradient(180deg,var(--a2),var(--a1));min-height:3px;transition:height calc(.4s*var(--sm,1))}
    .ja-col.td i{box-shadow:0 0 10px color-mix(in srgb,var(--a2) 60%,transparent)}
    .ja-h{font-size:11px;font-weight:700;color:var(--mu);text-transform:uppercase;letter-spacing:.5px;margin:12px 2px 6px}
    .ja-hm{display:grid;grid-template-rows:repeat(7,auto);grid-auto-flow:column;grid-auto-columns:1fr;gap:3px}
    .ja-hm i{display:block;height:11px;border-radius:3px;background:var(--ib)}
    .ja-hm i.x{background:none}
    .ja-hm i.l1{background:color-mix(in srgb,var(--a2) 28%,transparent)}.ja-hm i.l2{background:color-mix(in srgb,var(--a2) 50%,transparent)}
    .ja-hm i.l3{background:color-mix(in srgb,var(--a2) 75%,transparent)}.ja-hm i.l4{background:var(--a2)}
    .ja-hb{display:flex;align-items:center;gap:8px;font-size:11.5px;margin-bottom:5px}
    .ja-hb .n{flex:0 0 38%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .ja-hb b{flex:1;height:8px;border-radius:99px;background:var(--ib);overflow:hidden}
    .ja-hb b i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--a1),var(--a2))}
    .ja-hb em{font-style:normal;color:var(--mu);min-width:22px;text-align:right}
    .ja-note{font-size:11px;color:var(--mu);padding:2px}
    #ja-lf{display:flex;gap:4px;margin-bottom:6px;flex-wrap:wrap}
    #ja-lf button{flex:1;border:1px solid var(--line);background:var(--panel);color:var(--tx);padding:4px 6px;border-radius:8px;cursor:pointer;font-weight:600;font-size:11px;font-family:inherit;white-space:nowrap}
    #ja-lf button.on{background:linear-gradient(var(--ang,135deg),var(--a1),var(--a2));color:#fff;border-color:transparent}
    #ja-lwrap{display:flex;flex-direction:column;height:var(--vh,200px);min-height:0;box-sizing:border-box}
    #ja-lwrap #ja-lf{flex:0 0 auto;margin-bottom:6px}
    #ja-lwrap .ja-view{flex:1 1 auto;height:auto !important;min-height:0;overflow-y:auto}
    #ja-log.f-err .ja-log:not(.err),#ja-log.f-warn .ja-log:not(.warn),#ja-log.f-ok .ja-log:not(.ok){display:none}
    .ja-log.sep{color:var(--mu);text-align:center;font-style:italic;border-top:1px dashed var(--line);margin-top:4px;padding-top:4px}
    .ja-room.ign{opacity:.55}.ja-room.pin{border-color:color-mix(in srgb,var(--warn) 60%,transparent)}
    .ja-room b .ja-i{color:var(--warn);margin-right:5px;font-size:11px}
    .ja-act{display:flex;gap:5px;margin-top:6px}
    .ja-act button{flex:1;border:1px solid var(--line);background:var(--panel);color:var(--tx);border-radius:8px;padding:4px 0;cursor:pointer;font-size:11px;font-family:inherit;transition:calc(.15s*var(--sm,1))}
    .ja-act button:hover{background:color-mix(in srgb,var(--a1) 25%,transparent)}
    .ja-act button.on{background:color-mix(in srgb,var(--a1) 35%,transparent);border-color:var(--a1)}
    .ja-act .ja-i{margin:0 !important;font-size:11px}
    .ja-row input[type=text],.ja-row input[type=password]{background:var(--panel);border:1px solid var(--line);color:var(--tx);border-radius:9px;padding:6px 8px;font-size:12px;font-family:inherit;outline:0;width:100%;min-width:0;user-select:text}
    .ja-row input[type=text]:focus,.ja-row input[type=password]:focus{border-color:var(--a1)}
    .ja-row.col input[type=text],.ja-row.col input[type=password]{margin-top:2px}
    .ja-seg.wrap{flex-wrap:wrap}
    #ja-root.mob{width:min(var(--w,380px),calc(100vw - 12px));max-width:calc(100vw - 8px);border-radius:16px;touch-action:pan-x pan-y;overflow:auto;max-height:calc(100vh - 8px);max-height:calc(100dvh - 8px);overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
    #ja-root .ja-view,#ja-root #ja-cmsg,#ja-root #ja-tout,#ja-root #ja-cset,#ja-root #ja-pall,#ja-root #ja-cimg,#ja-root #ja-pane,#ja-root #ja-tabs{touch-action:pan-x pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
    #ja-root.mob .ja-view{overflow:auto !important}
    #ja-root.mob #ja-tabs{overflow-y:auto;max-height:70vh}
    #ja-root.mob.min{width:auto}
    #ja-root.mob #ja-grip{display:block;position:absolute;right:0;bottom:0;width:38px;height:38px;cursor:nwse-resize;touch-action:none !important;-webkit-touch-action:none;opacity:.85;z-index:99}
    #ja-root.mob #ja-grip::after{content:'';position:absolute;right:6px;bottom:6px;width:14px;height:14px;border-right:3px solid var(--tx);border-bottom:3px solid var(--tx);border-radius:2px}
    #ja-root.mob #ja-head{cursor:grab;touch-action:none !important;-webkit-touch-action:none}
    #ja-root.mob .ja-ib{width:38px;height:38px}
    #ja-root.mob .ja-btn{padding:12px;font-size:14px}
    #ja-root.mob .ja-btn.ic{flex:0 0 44px;padding:12px 0}
    #ja-root.mob .ja-tab{padding:10px 2px !important;font-size:12px !important}
    #ja-root.mob .ja-tab .tl{display:none}
    #ja-root.mob .ja-tab.on .tl{display:inline}
    #ja-root.mob .ja-view{height:var(--vh,300px);max-height:78vh}
    #ja-root.mob #ja-lwrap,#ja-root.mob #ja-rwrap,#ja-root.mob #ja-tool{height:var(--vh,300px);max-height:78vh}
    #ja-root.mob #ja-lwrap .ja-view,#ja-root.mob #ja-rwrap .ja-view{height:auto !important;flex:1 1 auto}
    #ja-root.mob input,#ja-root.mob select{font-size:16px !important}
    #ja-root.mob .ja-row input[type=number]{width:84px}
    #ja-root.mob .ja-act button{min-height:36px}
    #ja-root.mob .ja-seg button,#ja-root.mob #ja-lf button{padding:8px 10px}
    #ja-root.mob #ja-card .g .ja-btn{padding:14px 8px}
    #ja-tbar{margin-bottom:6px;flex-wrap:wrap}
    #ja-tbar button{flex:1 1 44%}
    .ja-pre{white-space:pre-wrap;font:11.5px/1.5 ui-monospace,Menlo,Consolas,monospace;color:var(--logtx);margin:8px 0;user-select:text;word-break:break-word}
    #ja-pal{position:absolute;inset:0;background:rgba(8,9,18,.78);backdrop-filter:blur(6px);display:block;visibility:hidden;opacity:0;pointer-events:none;transition:opacity calc(.2s*var(--sm,1)) ease,visibility 0s linear calc(.2s*var(--sm,1));padding:12px;z-index:7}
    #ja-pal.show{visibility:visible;opacity:1;pointer-events:auto;transition:opacity calc(.2s*var(--sm,1)) ease,visibility 0s}
    #ja-pal #ja-palc{transform:translateY(-10px) scale(.97);transition:transform calc(.28s*var(--sm,1)) cubic-bezier(.2,.9,.3,1.2)}
    #ja-pal.show #ja-palc{transform:none}
    #ja-palc{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;box-shadow:0 14px 40px rgba(0,0,0,.5)}
    #ja-pali{width:100%;background:var(--panel);border:1px solid var(--line);color:var(--tx);border-radius:9px;padding:8px 10px;font:inherit;outline:0;user-select:text}
    #ja-pali:focus{border-color:var(--a1)}
    #ja-pall{max-height:240px;overflow-y:auto;margin-top:8px}
    .ja-pi{padding:7px 9px;border-radius:8px;cursor:pointer;font-size:12.5px;display:flex;justify-content:space-between;gap:8px}
    .ja-pi small{color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .ja-pi.on,.ja-pi:hover{background:color-mix(in srgb,var(--a1) 28%,transparent)}
    .ja-col em{font-style:normal;color:var(--tx);font-weight:600}
    .ja-cd{font-weight:600;color:var(--mu)}.ja-cd.soon{color:var(--warn)}.ja-cd.urgent{color:var(--err)}
    #ja-main{display:flex;gap:8px;align-items:stretch}
    #ja-pane{flex:1;min-width:0;display:flex;flex-direction:column;gap:12px}
    #ja-root #ja-tabs{flex:none;flex-direction:column;gap:3px;padding:3px;align-self:flex-start}
    #ja-root #ja-tabs .ja-tab,#ja-root #ja-tabs .ja-tab-t{flex:none;display:flex;align-items:center;justify-content:center;gap:8px;border:0;background:none;color:var(--mu);padding:9px 10px !important;border-radius:8px;font-weight:600;font-size:12px !important;font-family:inherit;cursor:pointer;white-space:nowrap;text-align:left;overflow:visible}
    #ja-root #ja-tabs .ja-tab-t{color:var(--tx);border-bottom:1px solid var(--line);border-radius:8px 8px 0 0}
    #ja-root #ja-tabs .ja-tab.on{background:color-mix(in srgb,var(--a1) 30%,transparent);color:var(--tx)}
    #ja-root #ja-tabs .ja-i{margin:0;font-size:14px}
    #ja-root #ja-tabs .tl{display:none}
    #ja-root.tl-on #ja-tabs .tl{display:inline}
    #ja-root.tl-on #ja-tabs .ja-tab,#ja-root.tl-on #ja-tabs .ja-tab-t{justify-content:flex-start}
    #ja-tool{display:none;flex-direction:column;height:var(--vh,200px);min-height:0;overflow:hidden;padding:10px;box-sizing:border-box}
    #ja-tool #ja-tbar{flex:0 0 auto;margin-bottom:6px}
    #ja-chat{display:none;flex-direction:column;flex:1 1 auto;min-height:0;overflow:hidden}
    #ja-chat details{font-size:12px;color:var(--mu)}#ja-chat summary{cursor:pointer}
    #ja-cset{flex:0 0 auto;max-height:45%;overflow-y:auto}
    #ja-cp{flex:0 0 auto}
    #ja-cpf{flex:0 0 auto}
    #ja-cmsg{flex:1 1 auto;display:flex;flex-direction:column;gap:6px;min-height:60px;overflow-y:auto;padding-right:4px}
    #ja-tout{flex:1 1 auto;min-height:0;overflow-y:auto}
    .ja-m{padding:7px 10px;border-radius:10px;font-size:calc(12px*var(--fz,1));line-height:1.5;word-break:break-word;max-width:94%}
    .ja-m.u{align-self:flex-end;background:color-mix(in srgb,var(--a1) 30%,transparent)}
    .ja-m.a{align-self:flex-start;background:var(--panel);border:1px solid var(--line)}
    .ja-m.e{align-self:flex-start;background:rgba(248,113,113,.15);color:var(--err)}
    .ja-m img{display:block;max-width:100%;max-height:120px;border-radius:6px;margin-bottom:4px}
    .ja-m code{background:var(--ib);padding:0 4px;border-radius:4px}
    #ja-cin{flex:0 0 auto;position:static !important;bottom:auto !important;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px;display:flex;flex-direction:column;gap:6px;margin-top:6px}
    #ja-ct{width:100%;resize:none;background:var(--panel);border:1px solid var(--line);color:var(--tx);border-radius:9px;padding:6px 8px;font:inherit;outline:0;user-select:text}
    #ja-ct:focus{border-color:var(--a1)}
    #ja-cimg img{height:48px;border-radius:6px;cursor:pointer}
    #ja-root.mob #ja-ct{font-size:16px}
    #ja-root input,#ja-root textarea{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}
    #ja-root input[type=color]{width:42px;height:30px;padding:0;border:1px solid var(--line);border-radius:8px;background:none;cursor:pointer}
    #ja-cp button span{margin-left:6px;opacity:.6}#ja-cp button span:hover{opacity:1;color:var(--err)}
    #ja-cpf{display:none;flex-direction:column;gap:6px;padding:8px;border:1px solid var(--line);border-radius:10px;background:var(--panel)}
    #ja-cpf input,#ja-cpf textarea{width:100%;background:var(--card);border:1px solid var(--line);color:var(--tx);border-radius:9px;padding:6px 8px;font:inherit;outline:0}
    #ja-cpf input:focus,#ja-cpf textarea:focus{border-color:var(--a1)}
    .ja-seg button.on{background:linear-gradient(var(--ang,135deg),var(--a1),var(--a2));color:#fff;border-color:transparent}
    /* #ja-cin bottom fixed */
    #ja-ct{background:var(--panel);border-radius:10px;background-clip:padding-box;color-scheme:dark}
    #ja-root.light #ja-ct{color-scheme:light}
    .ja-mc{display:flex;align-items:center;gap:6px;width:100%}
    .ja-mc span{width:76px;flex:none;font-size:11.5px;color:var(--mu)}
    .ja-mc select{flex:1;min-width:0;background:var(--panel);border:1px solid var(--line);color:var(--tx);border-radius:9px;padding:6px 8px;font-size:12px;font-family:inherit;outline:0}
    .ja-mc select option,.ja-mc select optgroup{background:var(--card);color:var(--tx)}
    #ja-color .ja-cr{display:flex;align-items:center;gap:6px}
    #ja-color input[type=color]{width:40px;height:26px;padding:0;border:1px solid var(--line);border-radius:7px;background:none;cursor:pointer}
    #ja-color .ja-cr button{border:1px solid var(--line);background:var(--panel);color:var(--tx);border-radius:7px;padding:2px 8px;cursor:pointer;font-size:12px}
    #ja-color .ja-cr button:disabled{opacity:.35;cursor:default}
    #ja-pvw{position:sticky;top:-8px;z-index:3;padding:6px 0 8px;margin-top:-8px;background:var(--card)}
    #ja-pv{border-radius:12px;overflow:hidden;font-size:11.5px;background:var(--bg);color:var(--tx);border:1px solid var(--line);user-select:none}
    #ja-pv .pv-t{display:flex;align-items:center;gap:6px;padding:6px 9px;font-weight:700;border-bottom:1px solid var(--line)}
    #ja-pv .pv-t i{width:8px;height:8px;border-radius:50%;background:var(--ok);display:inline-block}
    #ja-pv .pv-tabs{display:flex;gap:4px;padding:5px 7px}
    #ja-pv .pv-tabs span{flex:1;text-align:center;padding:4px;border-radius:7px;color:var(--mu);font-weight:600}
    #ja-pv .pv-tabs span.on{background:color-mix(in srgb,var(--a1) 30%,transparent);color:var(--tx)}
    #ja-pv .pv-v{margin:0 7px;padding:6px 8px;border-radius:9px;background:var(--view);border:1px solid var(--line);color:var(--logtx)}
    #ja-pv .pv-v b{font-weight:600}
    #ja-pv .pv-card{margin-top:5px;padding:5px 8px;border-radius:8px;background:var(--card);border:1px solid var(--line);display:flex;justify-content:space-between}
    #ja-pv .pv-card em{font-style:normal;color:var(--mu)}
    #ja-pv .pv-b{display:flex;gap:5px;padding:7px}
    #ja-pv .pv-b span{padding:4px 12px;border-radius:8px;font-weight:700;border:1px solid var(--line)}
    #ja-pv .pv-b span.m{background:linear-gradient(var(--ang,135deg),var(--a1),var(--a2));color:#fff;border-color:transparent}
    #ja-cimg{display:flex;flex-wrap:wrap;gap:6px;max-height:130px;overflow-y:auto;padding:4px 0}
    #ja-cimg .th{position:relative;display:inline-block;border:1px solid var(--line);border-radius:8px;padding:2px;background:var(--panel)}
    #ja-cimg img{height:46px;width:auto;max-width:70px;object-fit:cover;border-radius:6px;cursor:zoom-in;display:block}
    #ja-cimg .th .x{position:absolute;top:-5px;right:-5px;width:18px;height:18px;border-radius:50%;background:var(--err);color:#fff;font-size:11px;font-weight:700;line-height:18px;text-align:center;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.5);z-index:2}
    #ja-cimg-count{font-size:11.5px;color:var(--a2);font-weight:600;display:flex;align-items:center;gap:6px;padding:2px 4px;width:100%}
    .ja-m img{cursor:zoom-in}
    #ja-gst button{font-size:11px;padding:3px 8px}
    #ja-lb{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;cursor:zoom-out;padding:16px}
    #ja-lb img{max-width:96vw;max-height:92vh;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.6)}
    #ja-lb b{position:absolute;top:12px;right:18px;color:#fff;font:600 22px system-ui,sans-serif;cursor:pointer}
    #ja-szbox{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;width:min(92vw,380px);background:#171a2e;color:#e8eaf6;border:1px solid rgba(255,255,255,.15);border-left:3px solid #fbbf24;border-radius:14px;padding:12px 14px;font:13px/1.45 'Inter','Segoe UI',system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.55);display:flex;flex-direction:column;gap:8px}
    #ja-szbox span{color:#a9aed0}
    #ja-szbox .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    #ja-szbox label{display:flex;align-items:center;gap:6px;cursor:pointer}
    #ja-szbox input[type=number],#ja-szbox select{background:rgba(255,255,255,.06);color:#e8eaf6;border:1px solid rgba(255,255,255,.15);border-radius:9px;padding:4px 6px;font:inherit;width:64px;color-scheme:dark}
    #ja-szbox select{width:auto}
    #ja-szbox button{flex:1;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:#e8eaf6;border-radius:9px;padding:7px 8px;font:inherit;cursor:pointer}
    #ja-szbox.light{background:#fff;color:#1b1e3a;border-color:rgba(0,0,0,.15);border-left-color:#d97706;box-shadow:0 12px 40px rgba(30,30,60,.25)}
    #ja-szbox.light span{color:#666b8c}
    #ja-szbox.light input[type=number],#ja-szbox.light select{background:rgba(0,0,0,.05);color:#1b1e3a;border-color:rgba(0,0,0,.18);color-scheme:light}
    #ja-szbox.light button{background:rgba(0,0,0,.05);color:#1b1e3a;border-color:rgba(0,0,0,.18)}
    #ja-szbox button[data-a=reset],#ja-szbox.light button[data-a=reset]{background:linear-gradient(135deg,var(--a1,#7c5cff),var(--a2,#22d3ee));border-color:transparent;color:#fff}
    #ja-root.full{left:0 !important;top:0 !important;right:0 !important;width:100vw !important;max-height:100vh;overflow-y:auto;border-radius:0}
    #ja-root.full #ja-grip{display:none}
    #ja-root.full #ja-head{cursor:default}
    #ja-root.full .ja-view{height:var(--vh,200px)}
    #ja-root.full #ja-lwrap,#ja-root.full #ja-rwrap,#ja-root.full #ja-tool{height:var(--vh,200px)}
    #ja-root.full #ja-lwrap .ja-view,#ja-root.full #ja-rwrap .ja-view{height:auto !important;flex:1 1 auto}
    `;
    const cssExtra = `
    #ja-pvw{padding:4px 0 6px !important}
    #ja-pv{font-size:11px}
    #ja-pv .pv-t{padding:4px 8px}
    #ja-pv .pv-tabs{padding:4px 6px;gap:3px}
    #ja-pv .pv-tabs span{padding:2px}
    #ja-pv .pv-v{padding:4px 7px;line-height:1.35}
    #ja-pv .pv-card{margin-top:3px;padding:3px 7px}
    #ja-pv .pv-b{padding:5px 7px}
    #ja-pv .pv-b span{padding:3px 10px}
    #ja-color .ja-bt{margin:2px 0 4px}
    #ja-cgrid{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
    #ja-cgrid .ja-row{border-bottom:1px solid var(--line);padding:5px 2px;min-width:0}
    #ja-cgrid .ja-row label{font-size:calc(11.5px*var(--fz,1));line-height:1.25;min-width:0}
    #ja-root.mob #ja-cgrid{grid-template-columns:1fr}
    #ja-dt{width:100%;resize:vertical;min-height:150px;background:var(--panel);border:1px solid var(--line);color:var(--tx);border-radius:9px;padding:6px 8px;font:11.5px/1.5 ui-monospace,Menlo,Consolas,monospace;outline:0;user-select:text;color-scheme:dark}
    #ja-dt:focus{border-color:var(--a1)}
    #ja-root.light #ja-dt{color-scheme:light}
    #ja-data .ja-room b{font-family:ui-monospace,Menlo,Consolas,monospace}
    /* thông báo kiểu "CHEAT" (trượt vào, nền đen, viền + tiêu đề cyan) */
    #ja-tc{position:fixed;top:20px;right:0;z-index:2147483647;width:min(var(--tw,300px),calc(100vw - 8px));display:flex;flex-direction:column;gap:8px;pointer-events:none;font:calc(14px*var(--tfz,1))/1.35 -apple-system,BlinkMacSystemFont,'Segoe UI','Roboto','Oxygen','Ubuntu','Cantarell','Fira Sans','Droid Sans','Helvetica Neue',sans-serif;box-sizing:border-box;overflow:visible}
    #ja-tc *{box-sizing:border-box}
    #ja-tc .ja-tt{pointer-events:auto;cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;width:100%;min-height:var(--tlen,0px);padding:8px 25px;font-weight:700;
      background:var(--tac,#00ffff);color:var(--tac,#00ffff);border-left:5px solid var(--tac,#00ffff);border-radius:var(--trad,0px);box-shadow:0 4px 6px rgba(0,0,0,.3);
      transform:translateX(var(--tfrom,120%));opacity:0;transition:transform .5s ease,opacity .5s ease,background-color .5s ease;word-break:break-word;user-select:none}
    #ja-tc .ja-tt.show{transform:none;opacity:var(--tao,1)}
    #ja-tc .ja-tt.show-content{background:var(--tbg,#000);color:var(--ttx,#fff)}
    #ja-tc .ja-tt .ja-n-title{font-size:calc(19px*var(--tfz,1));font-weight:700;color:var(--tac,#00ffff);margin-bottom:2px}
    #ja-tc .ja-tt .ja-n-desc{font-size:calc(10px*var(--tfz,1));color:var(--tac,#00ffff);white-space:pre-line}
    #ja-tc .ja-tt .ja-n-msg{font-size:calc(14px*var(--tfz,1));white-space:pre-line;margin-top:4px}
    #ja-tc .ja-tt .ja-n-msg:empty{display:none}
    /* ---- hiệu ứng mượt toàn tool ---- */
    @keyframes ja-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
    :where(#ja-root *){transition:background-color .22s ease,color .22s ease,border-color .22s ease,box-shadow .22s ease,opacity .22s ease,filter .22s ease;scroll-behavior:smooth}
    #ja-root .ja-view{animation:ja-fade .28s ease}
    #ja-root .ja-btn:hover,#ja-root .ja-ib:hover{transform:translateY(-1px);filter:brightness(1.1);box-shadow:0 6px 16px rgba(0,0,0,.28)}
    #ja-root .ja-seg button:hover,#ja-root .ja-act button:hover{transform:translateY(-1px);filter:brightness(1.12)}
    #ja-root .ja-btn:active,#ja-root .ja-ib:active,#ja-root .ja-seg button:active,#ja-root .ja-act button:active,#ja-root .ja-tab:active{transform:scale(.96)}
    #ja-root .ja-seg button,#ja-root .ja-act button,#ja-root .ja-ib,#ja-root .ja-tab{transition:background-color .22s ease,color .22s ease,border-color .22s ease,box-shadow .22s ease,filter .22s ease,transform .18s cubic-bezier(.3,.9,.4,1.2)}
    #ja-root .ja-row:hover{background:color-mix(in srgb,var(--a1) 6%,transparent)}
    #ja-root input[type=range]{transition:filter .2s ease}
    #ja-root input[type=range]:hover{filter:brightness(1.15)}
    #ja-body{animation:ja-fade calc(.28s*var(--sm,1)) ease}
    #ja-lb{animation:ja-fade calc(.25s*var(--sm,1)) ease}
    /* ---- liquid glass ---- */
    #ja-root.lg{--card:rgba(34,38,64,.5);--ib:rgba(255,255,255,.1);--panel:rgba(255,255,255,.07);--line:rgba(255,255,255,.16);
      backdrop-filter:blur(var(--glb,24px)) saturate(var(--gls,180%)) brightness(1.06);-webkit-backdrop-filter:blur(var(--glb,24px)) saturate(var(--gls,180%)) brightness(1.06);
      background-image:linear-gradient(135deg,rgba(255,255,255,.18),rgba(255,255,255,.03) 38%,rgba(255,255,255,.09));
      border:1px solid rgba(255,255,255,.3);
      box-shadow:0 22px 60px rgba(0,0,0,.42),inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(255,255,255,.14),inset 1px 0 0 rgba(255,255,255,.22),inset -1px 0 0 rgba(255,255,255,.1),inset 0 0 46px rgba(255,255,255,.06)}
    #ja-root.lg.light{--card:rgba(255,255,255,.55);--ib:rgba(0,0,0,.07);--panel:rgba(255,255,255,.4);--line:rgba(0,0,0,.12);border-color:rgba(255,255,255,.75)}
    #ja-root.lg::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;background:radial-gradient(130% 55% at 18% -12%,rgba(255,255,255,.3),transparent 58%),radial-gradient(90% 40% at 100% 110%,rgba(255,255,255,.12),transparent 60%);mix-blend-mode:screen}
    #ja-root.lg #ja-modal,#ja-root.lg #ja-pal{backdrop-filter:blur(calc(var(--glb,24px)*.5)) saturate(var(--gls,180%));-webkit-backdrop-filter:blur(calc(var(--glb,24px)*.5)) saturate(var(--gls,180%))}
    #ja-tc.lg .ja-tt{backdrop-filter:blur(var(--glb,24px)) saturate(var(--gls,180%));-webkit-backdrop-filter:blur(var(--glb,24px)) saturate(var(--gls,180%));border:1px solid rgba(255,255,255,.3);border-left-width:5px;box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 -1px 0 rgba(255,255,255,.1),0 10px 28px rgba(0,0,0,.35)}
    /* ---- ESP ---- */
    #ja-espcv{position:fixed;left:0;top:0;pointer-events:none;z-index:2147483000}
    #ja-e-list{max-height:280px;overflow-y:auto;border:1px solid var(--line);border-radius:10px;background:var(--view);padding:2px 6px;width:100%;margin-top:4px}
    .ja-er{display:flex;align-items:center;gap:8px;padding:6px 2px;border-bottom:1px solid var(--line)}
    .ja-er:last-child{border-bottom:0}
    .ja-ec{display:flex;gap:8px;align-items:center;flex:1;min-width:0;cursor:pointer}
    .ja-ec input{width:17px;height:17px;accent-color:var(--a1);flex:none;cursor:pointer}
    .ja-ec span{min-width:0;display:block}
    .ja-ec b{display:block;font-size:calc(12px*var(--fz,1));overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .ja-ec small{display:block;color:var(--mu);font-size:calc(10.5px*var(--fz,1));overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .ja-er button{flex:none;border:1px solid var(--line);background:var(--panel);color:var(--tx);border-radius:8px;width:30px;height:28px;cursor:pointer}
    .ja-er button.on{background:linear-gradient(var(--ang,135deg),var(--a1),var(--a2));color:#fff;border-color:transparent}
    .ja-row select{background:var(--panel);border:1px solid var(--line);color:var(--tx);border-radius:9px;padding:6px 8px;font-size:12px;font-family:inherit;outline:0;max-width:60%}
    /* ---- fast login ---- */
    .ja-li{display:flex;align-items:center;gap:8px;padding:8px 2px;border-bottom:1px solid var(--line);flex-wrap:wrap}
    .ja-li .nm{flex:1 1 120px;min-width:0}
    .ja-li .nm b{display:block;font-size:calc(12.5px*var(--fz,1));overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .ja-li .nm small{color:var(--mu);font-size:calc(10.5px*var(--fz,1))}
    .ja-li .bt{display:flex;gap:4px;flex-wrap:wrap}
    #ja-l-scan .ja-li{padding:5px 2px;cursor:pointer}
    #ja-l-scan .ja-li:hover{background:color-mix(in srgb,var(--a1) 10%,transparent)}
    #ja-login .ja-row.col input[type=text],#ja-login .ja-row.col input[type=password]{width:100%}
    /* ---- music ---- */
    #ja-m-now{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:10px;margin-bottom:8px}
    #ja-m-stage{display:none;border-radius:10px;overflow:hidden;background:#000;margin-bottom:8px}
    #ja-m-stage.vid{display:block;animation:ja-fade calc(.3s*var(--sm,1)) ease}
    #ja-m-stage:not(.vid){display:block;position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden}
    #ja-m-stage video{display:block;width:100%;max-height:170px;object-fit:contain}
    #ja-m-title{font-weight:700;font-size:calc(13.5px*var(--fz,1));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    #ja-m-sub{color:var(--mu);font-size:calc(11px*var(--fz,1));display:block;margin-bottom:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .ja-msk{display:flex;align-items:center;gap:8px}
    .ja-msk em{font-style:normal;font-size:10.5px;color:var(--mu);min-width:32px;text-align:center;font-variant-numeric:tabular-nums}
    .ja-msk input,.ja-m-vol input{flex:1;min-width:0;width:auto;accent-color:var(--a1);cursor:pointer}
    .ja-m-ctl{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 4px}
    .ja-m-ctl .ja-ib{width:34px;height:34px;flex:none}
    .ja-m-ctl .ja-ib.on{background:color-mix(in srgb,var(--a1) 40%,transparent);color:var(--tx)}
    .ja-m-ctl .ja-btn.ic{flex:0 0 46px;width:46px;height:46px;border-radius:50%;padding:0;display:grid;place-items:center}
    .ja-m-ctl .ja-btn.ic .ja-i{margin:0;font-size:16px}
    .ja-m-vol{display:flex;align-items:center;gap:8px;color:var(--mu);margin-top:4px}
    .ja-m-vol .vv{min-width:30px;text-align:right;font-weight:700;color:var(--a2);font-size:11.5px}
    #ja-m-url{width:100%;background:var(--panel);border:1px solid var(--line);color:var(--tx);border-radius:9px;padding:6px 8px;font-size:12px;font-family:inherit;outline:0;resize:vertical;min-height:44px;user-select:text;margin-top:2px}
    #ja-m-url:focus{border-color:var(--a1)}
    #ja-music .ja-row.col input[type=text]{width:100%}
    .ja-mi{display:flex;align-items:center;gap:8px;padding:6px;border-radius:10px;cursor:pointer;border:1px solid transparent;transition:background calc(.18s*var(--sm,1)),border-color calc(.18s*var(--sm,1)),transform calc(.18s*var(--sm,1))}
    .ja-mi:hover{background:color-mix(in srgb,var(--a1) 12%,transparent)}
    .ja-mi:active{transform:scale(.985)}
    .ja-mi.on{background:color-mix(in srgb,var(--a1) 24%,transparent);border-color:color-mix(in srgb,var(--a1) 55%,transparent)}
    .ja-mi .n{flex:0 0 24px;text-align:center;font-size:11px;color:var(--mu);display:grid;place-items:center}
    .ja-mi .t{flex:1;min-width:0;font-size:calc(12px*var(--fz,1));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .ja-mi .t small{display:block;color:var(--mu);font-size:10px;overflow:hidden;text-overflow:ellipsis}
    .ja-mi button{border:0;background:none;color:var(--mu);cursor:pointer;padding:5px;border-radius:7px;font-size:11px;transition:background calc(.15s*var(--sm,1))}
    .ja-mi button:hover{background:var(--ib);color:var(--tx)}
    .ja-mi button[data-a=rm]:hover{color:var(--err)}
    .ja-eq{display:inline-flex;gap:2px;align-items:flex-end;height:12px}
    .ja-eq i{width:3px;background:var(--a2);border-radius:2px;animation:ja-eqa calc(.9s*var(--sm,1)) ease-in-out infinite}
    .ja-eq i:nth-child(2){animation-delay:.2s}.ja-eq i:nth-child(3){animation-delay:.4s}
    .ja-eq.off i{animation-play-state:paused}
    @keyframes ja-eqa{0%,100%{height:3px}50%{height:12px}}
    @media (prefers-reduced-motion:reduce){:where(#ja-root *),#ja-root .ja-view,#ja-tc .ja-tt{animation:none !important;transition-duration:.01s !important}}
    /* ---- ô nhập số cạnh slider / ô nhập mã màu ---- */
    .ja-rb{display:flex;align-items:center;gap:6px;margin-left:auto;flex-shrink:0}
    .ja-rb input[type=range]{width:100px}
    .ja-row .ja-rb input.ja-nb{width:64px;padding:5px 4px}
    .ja-row:has(.ja-rb){flex-wrap:wrap;row-gap:4px}
    input.ja-hb{width:76px;background:var(--panel);border:1px solid var(--line);color:var(--tx);border-radius:9px;padding:5px 4px;font-size:11.5px;font-family:ui-monospace,Menlo,Consolas,monospace;text-align:center;outline:0;min-width:0}
    input.ja-hb:focus,.ja-row input.ja-nb:focus{border-color:var(--a1)}
    `;
    const cssLayout = `
    /* ===== Bố cục mới: tab ngang ở trên, nội dung bên dưới ===== */
    #ja-root #ja-main{flex-direction:column;gap:10px}
    #ja-root #ja-tabs{flex-direction:row;align-self:stretch;width:100%;overflow-x:auto;overflow-y:hidden;max-height:none;gap:4px;padding:4px;border-radius:14px;scrollbar-width:thin}
    #ja-root #ja-tabs::-webkit-scrollbar{height:4px}
    #ja-root #ja-tabs::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--tx) 25%,transparent);border-radius:9px}
    #ja-root #ja-tabs #ja-tgl{display:none}
    #ja-root #ja-tabs .ja-tab{flex:0 0 auto;flex-direction:column;gap:3px;min-width:58px;padding:7px 10px !important;border-radius:10px;font-size:10.5px !important}
    #ja-root #ja-tabs .ja-tab .ja-i{font-size:15px}
    #ja-root #ja-tabs .ja-tab .tl,#ja-root.mob #ja-tabs .ja-tab .tl{display:block;font-size:10.5px;line-height:1.1}
    #ja-root #ja-tabs .ja-tab.on{background:linear-gradient(var(--ang,135deg),var(--a1),var(--a2));color:#fff;box-shadow:0 4px 14px color-mix(in srgb,var(--a1) 40%,transparent)}

    /* ===== Thống kê gọn một hàng, thanh tiến độ mảnh ===== */
    #ja-root #ja-stats{gap:6px}
    #ja-root .ja-st{display:flex;flex-direction:row-reverse;align-items:center;justify-content:center;gap:6px;padding:6px 4px;border-radius:10px}
    #ja-root .ja-st b{font-size:16px}
    #ja-root .ja-st span{font-size:9.5px}
    #ja-root #ja-bar{height:4px;margin-top:-4px}

    /* ===== Thanh nút: nút chính to, các nút phụ gọn ===== */
    #ja-root #ja-btns{gap:6px}
    #ja-root #ja-btns .ja-btn.main{flex:1 1 auto}
    #ja-root #ja-btns .ja-btn.ic{flex:0 0 34px;padding:9px 0;border-radius:10px}

    /* ===== Thẻ phòng, ô nội dung, tiêu đề ===== */
    #ja-root #ja-head{padding:10px 12px}
    #ja-root .ja-view{border-radius:14px;padding:10px}
    #ja-root .ja-room{border-radius:12px;padding:10px 12px;border-left:3px solid var(--a1)}
    #ja-root .ja-room.pin{border-left-color:var(--warn)}
    #ja-root .ja-room.ign{border-left-color:var(--mu)}
    #ja-root .ja-log{padding:3px 0;border-bottom:1px dashed color-mix(in srgb,var(--line) 70%,transparent)}

    /* ===== Cài đặt: chia vùng rõ hơn ===== */
    #ja-root #ja-set .ja-row,#ja-root #ja-esp .ja-row{padding:9px 6px;border-radius:8px}
    #ja-root #ja-set .ja-row:nth-child(even){background:color-mix(in srgb,var(--tx) 3%,transparent)}
`;
const style = document.createElement('style'); style.textContent = css + cssExtra + cssLayout; document.head.appendChild(style);
    const root = document.createElement('div');
    root.id = 'ja-root';
    root.innerHTML = `
      <div id="ja-head">
        <div id="ja-logo">${fa('cap')}</div>
        <div id="ja-title"><b>VietSchool Tool - by Lam Tran & Tanh</b><span><i id="ja-dot"></i><em id="ja-status" style="font-style:normal">Sẵn sàng</em></span></div>
        <div id="ja-mini"><i id="ja-mdot"></i><span id="ja-mini-t">…</span></div>
        <button class="ja-ib" id="ja-pb" title="Bảng lệnh nhanh (Alt+K)">${fa('search')}</button>
        <button class="ja-ib" id="ja-full" title="Toàn màn hình">${fa('expand')}</button>
        <button class="ja-ib" id="ja-min" title="Thu nhỏ">${fa('minus')}</button>
        <button class="ja-ib" id="ja-close" title="Đóng và gỡ script">${fa('xmark')}</button>
      </div>
      <div id="ja-body">
        <div id="ja-stats">
          <div class="ja-st t"><b id="ja-t">0</b><span>Tổng</span></div>
          <div class="ja-st p"><b id="ja-p">0</b><span>Chờ</span></div>
          <div class="ja-st o"><b id="ja-o">0</b><span>Xong</span></div>
          <div class="ja-st e"><b id="ja-e">0</b><span>Lỗi</span></div>
        </div>
        <div id="ja-bar"><i></i></div>
        <div id="ja-btns">
          <button class="ja-btn main" id="ja-toggle">${fa('play')}Bắt đầu</button>
          <button class="ja-btn sec ic" id="ja-refresh" title="Làm mới danh sách phòng"><span>${fa('sync')}</span></button>
          <button class="ja-btn sec ic" id="ja-retry" title="Thử lại phòng lỗi ngay"><span>${fa('retry')}</span></button>
          <button class="ja-btn sec ic" id="ja-report" title="In báo cáo ra Console">${fa('clip')}</button>
          <button class="ja-btn sec ic" id="ja-csv" title="Xuất CSV">${fa('csv')}</button>
          <button class="ja-btn sec ic" id="ja-clear" title="Xóa nhật ký">${fa('trash')}</button>
        </div>
        <div id="ja-main"><div id="ja-tabs"><button class="ja-tab-t" id="ja-tgl" title="Mở / thu nhãn tab">${fa('bars')}<span class="tl">Thu gọn</span></button><button class="ja-tab on" data-v="log">${fa('term')}<span class="tl">Nhật ký</span></button><button class="ja-tab" data-v="rooms">${fa('school')}<span class="tl">Phòng</span></button><button class="ja-tab" data-v="stat">${fa('chart')}<span class="tl">Thống kê</span></button><button class="ja-tab" data-v="tool">${fa('toolbox')}<span class="tl">Công cụ</span></button><button class="ja-tab" data-v="esp">${fa('crosshair')}<span class="tl">ESP</span></button><button class="ja-tab" data-v="login">${fa('key')}<span class="tl">Đăng nhập nhanh</span></button><button class="ja-tab" data-v="music">${fa('music')}<span class="tl">Music</span></button><button class="ja-tab" data-v="color">${fa('palette')}<span class="tl">Màu</span></button><button class="ja-tab" data-v="data">${fa('db')}<span class="tl">Dữ liệu</span></button><button class="ja-tab" data-v="set">${fa('gear')}<span class="tl">Cài đặt</span></button></div>
        <div id="ja-pane">
        <div id="ja-lwrap">
          <div id="ja-lf"><button data-f="" class="on">Tất cả</button><button data-f="err">Lỗi</button><button data-f="warn">Cảnh báo</button><button data-f="ok">Thành công</button><button id="ja-logx" title="Xuất nhật ký ra file txt">${fa('down')} txt</button></div>
          <div class="ja-view" id="ja-log"></div>
        </div>
        <div id="ja-rwrap" style="display:none">
          <div id="ja-filter">
            <div class="ja-sr">${fa('search')}<input id="ja-q" placeholder="Tìm bài, lớp, môn…"></div>
            <select id="ja-fl"></select><select id="ja-fm"></select><select id="ja-ff"><option value="">Mọi trạng thái</option><option value="todo">Chưa xong</option><option value="done">Đã xong</option><option value="ign">Bỏ qua</option><option value="pin">Ghim</option></select>
          </div>
          <div class="ja-view" id="ja-rooms"></div>
        </div>
        <div class="ja-view" id="ja-stat" style="display:none"></div>
        <div class="ja-view" id="ja-tool" style="display:none">
          <div class="ja-seg" id="ja-tbar"><button data-t="chat">${fa('robot')} Chat AI</button><button data-t="tl">Lịch sử thay đổi</button><button data-t="rep">Báo cáo tuần</button></div>
          <div id="ja-chat">
            <details id="ja-cset"><summary>Cài đặt AI (API key, model)</summary>
              <div class="ja-seg" style="margin:4px 0"><button id="ja-gget">Tạo key mới ở Google AI Studio</button></div>
              <div class="ja-row col"><label>Gemini API key (lưu riêng trên trình duyệt này, không nằm trong file sao lưu)</label><div class="ja-mc"><input type="password" id="ja-gk" autocomplete="off" placeholder="API key" style="flex:1"><button class="ja-ib" id="ja-gkeye" style="flex:none" title="Hiện / ẩn API key">${fa('eye')}</button></div>
                <label style="margin-top:4px">Thứ tự model: 1 chính + tối đa 2 dự phòng (tự chuyển khi lỗi hoặc hết lượt)</label>
                <div class="ja-mc"><span>Chính</span><select id="ja-m0"></select></div>
                <div class="ja-mc"><span>Dự phòng 1</span><select id="ja-m1"></select></div>
                <div class="ja-mc"><span>Dự phòng 2</span><select id="ja-m2"></select></div>
                <div class="ja-seg wrap"><button id="ja-gtest">Kiểm tra model</button><button id="ja-gopt">Tối ưu prompt: Bật</button></div>
                <div class="ja-seg wrap" id="ja-gst"></div></div>
            </details>
            <div class="ja-seg wrap" id="ja-cp"></div>
            <div id="ja-cpf"><input type="text" id="ja-cpn" maxlength="30" placeholder="Tên prompt (vd: Giải toán)" autocomplete="off"><textarea id="ja-cpt" rows="3" maxlength="2000" placeholder="Nội dung prompt"></textarea><div class="ja-seg"><button id="ja-cps" class="on">Lưu prompt</button><button id="ja-cpx">Hủy</button></div></div>
            <div id="ja-cmsg"></div>
            <div id="ja-cin">
              <div id="ja-cimg"></div>
              <textarea id="ja-ct" rows="2" placeholder="Hỏi AI… (Enter gửi, Shift+Enter xuống dòng, dán ảnh được)"></textarea>
              <div class="ja-seg wrap"><button id="ja-cup">${fa('image')} Ảnh</button><button id="ja-ccap">${fa('camera')} Chụp màn hình</button><button id="ja-csend" class="on">${fa('send')} Gửi</button><button id="ja-cclr" class="dg">${fa('trash')}</button></div>
              <input type="file" id="ja-cf" accept="image/*" multiple style="display:none">
            </div>
          </div>
          <div id="ja-tout"></div>
        </div>
        <div class="ja-view" id="ja-esp" style="display:none">
          <div class="ja-row"><label>${fa('crosshair')} Bật ESP (lớp phủ chỉ dẫn vị trí các phòng)</label><input type="checkbox" id="ja-e-on"></div>
          <div class="ja-row col"><label>Phạm vi</label><div class="ja-seg wrap" id="ja-e-scope"><button data-v="all">Toàn bộ room</button><button data-v="pick">Chọn từng cái</button></div></div>
          <div class="ja-row"><label>Chỉ phòng chưa xong</label><input type="checkbox" id="ja-e-todo"></div>
          <div class="ja-row col"><label>Cách định vị trên màn hình</label><div class="ja-seg wrap" id="ja-e-anchor"><button data-v="auto">Tự động</button><button data-v="page">Bám phần tử trên trang</button><button data-v="radar">Radar ảo</button></div></div>
          <div class="ja-row col"><label>Thành phần hiển thị (bấm để bật / tắt)</label><div class="ja-seg wrap" id="ja-e-feat"></div></div>
          <div class="ja-row col"><label>Kiểu box</label><div class="ja-seg wrap" id="ja-e-bstyle"><button data-v="2d">2D</button><button data-v="3d">3D</button><button data-v="corner">Corner</button><button data-v="fill">Tô nền</button></div></div>
          <div class="ja-row col"><label>Line bắt đầu từ</label><div class="ja-seg wrap" id="ja-e-lorg"><button data-v="b">Dưới</button><button data-v="c">Giữa</button><button data-v="t">Trên</button><button data-v="m">Con trỏ</button></div></div>
          <div class="ja-row col"><label>Distance tính theo</label><div class="ja-seg wrap" id="ja-e-dunit"><button data-v="time">Thời gian còn lại</button><button data-v="px">Pixel</button></div></div>
          <div class="ja-row"><label>Màu theo trạng thái</label><input type="checkbox" id="ja-e-bystate"></div>
          <div class="ja-row"><label>Màu chung / chưa xong</label><div class="ja-seg" style="align-items:center"><input type="color" id="ja-e-ca"></div></div>
          <div class="ja-row"><label>Sắp hết hạn (dưới 1 giờ)</label><div class="ja-seg" style="align-items:center"><input type="color" id="ja-e-cu"></div></div>
          <div class="ja-row"><label>Đã xong</label><div class="ja-seg" style="align-items:center"><input type="color" id="ja-e-cd"></div></div>
          <div class="ja-row"><label>Hết hạn / chưa mở</label><div class="ja-seg" style="align-items:center"><input type="color" id="ja-e-cx"></div></div>
          <div class="ja-row"><label>Độ trong suốt ESP <span class="vv" id="ja-v-ealpha"></span></label><input type="range" id="ja-e-alpha" min="0.1" max="1" step="0.05"></div>
          <div class="ja-row"><label>Độ bo tròn <span class="vv" id="ja-v-erad"></span></label><input type="range" id="ja-e-rad" min="0" max="30" step="1"></div>
          <div class="ja-row"><label>Độ dày nét <span class="vv" id="ja-v-elw"></span></label><input type="range" id="ja-e-lw" min="1" max="8" step="1"></div>
          <div class="ja-row"><label>Cỡ chữ ESP <span class="vv" id="ja-v-efz"></span></label><input type="range" id="ja-e-fz" min="0.6" max="2" step="0.05"></div>
          <div class="ja-row"><label>Rainbow mode</label><input type="checkbox" id="ja-e-rb"></div>
          <div class="ja-row"><label>Tốc độ rainbow <span class="vv" id="ja-v-erbs"></span></label><input type="range" id="ja-e-rbs" min="1" max="100" step="1"></div>
          <div class="ja-row col"><label>Chọn phòng để hiện ESP (không giới hạn số lượng) · <span id="ja-e-cnt"></span></label>
            <input type="text" id="ja-e-q" placeholder="Tìm bài, lớp, môn…" autocomplete="off">
            <div class="ja-seg wrap"><button id="ja-e-all">Chọn tất cả (đang lọc)</button><button id="ja-e-none">Bỏ chọn</button><button id="ja-e-inv">Đảo chọn</button><button id="ja-e-unloc">Bỏ định vị</button></div>
            <div id="ja-e-list"></div></div>
          <div class="ja-row"><label>Chỉ hiện bài đang định vị (bấm ${fa('pin')} ở từng bài)</label><input type="checkbox" id="ja-e-foconly"></div>
          <div class="ja-row"><label style="color:var(--mu)">ESP ở đây là lớp phủ chỉ dẫn: vẽ đường, khung, tên, thời gian còn lại của từng phòng lên màn hình. Nếu bài có xuất hiện trên trang thì khung bám theo phần tử đó, không thì hiện ở radar ảo (càng gần hạn càng gần và to).</label></div>
        </div>
        <div class="ja-view" id="ja-login" style="display:none">
          <div class="ja-row"><label style="color:var(--mu)">Lưu tài khoản hoặc token ngay trên trình duyệt này (không nằm trong file sao lưu, không gửi đi đâu). Khi cần chỉ bấm "Đăng nhập nhanh": tool tự điền ô đăng nhập và bấm nút, hoặc ghi token vào đúng chỗ rồi tải lại trang. Cần dán script ở trang đang có ô đăng nhập.</label></div>
          <div id="ja-l-list"></div>
          <div class="ja-row col"><label id="ja-l-title">Thêm tài khoản mới</label>
            <input type="text" id="ja-l-label" placeholder="Tên gợi nhớ (vd: Tài khoản chính)" autocomplete="off">
            <input type="text" id="ja-l-user" placeholder="Tài khoản / email / mã học sinh" autocomplete="off">
            <input type="password" id="ja-l-pass" placeholder="Mật khẩu" autocomplete="new-password">
            <input type="password" id="ja-l-tok" placeholder="Token (tùy chọn)" autocomplete="off">
            <div class="ja-seg wrap" style="align-items:center;width:100%"><select id="ja-l-tk"><option value="localStorage">Token lưu ở localStorage</option><option value="sessionStorage">Token lưu ở sessionStorage</option><option value="cookie">Token lưu ở cookie</option></select><input type="text" id="ja-l-tkey" placeholder="Tên khóa token" autocomplete="off" style="flex:1;min-width:110px"></div>
            <input type="text" id="ja-l-url" placeholder="Link trang đăng nhập (tùy chọn)" autocomplete="off">
            <details style="width:100%"><summary style="cursor:pointer;color:var(--mu)">Nâng cao: CSS selector cho trang lạ</summary>
              <input type="text" id="ja-l-su" placeholder="Selector ô tài khoản (để trống = tự dò)" autocomplete="off"><input type="text" id="ja-l-sp" placeholder="Selector ô mật khẩu" autocomplete="off"><input type="text" id="ja-l-ss" placeholder="Selector nút đăng nhập" autocomplete="off"></details>
            <label style="display:flex;gap:8px;align-items:center;width:100%;cursor:pointer"><input type="checkbox" id="ja-l-enc" style="width:17px;height:17px"> Mã hóa mật khẩu và token bằng mật khẩu chính (an toàn hơn)</label>
            <input type="password" id="ja-l-mp" placeholder="Mật khẩu chính (chỉ cần khi dùng mã hóa; chỉ giữ trong bộ nhớ)" autocomplete="off">
            <div class="ja-seg wrap"><button id="ja-l-save" class="on">${fa('check')} Lưu</button><button id="ja-l-grab">Lấy từ ô đang nhập</button><button id="ja-l-sc">Quét token trên trang</button><button id="ja-l-new">Xóa form</button></div>
            <div id="ja-l-scan" style="width:100%"></div>
          </div>
          <div class="ja-row"><label>Tự đăng nhập khi mở script ở trang có ô đăng nhập (dùng tài khoản được chọn ★)</label><input type="checkbox" id="ja-l-auto"></div>
          <div class="ja-row col"><label>Bảo mật</label><div class="ja-seg wrap"><button id="ja-l-lock">${fa('lock')} Khóa (quên mật khẩu chính)</button><button id="ja-l-wipe" class="dg">${fa('trash')} Xóa toàn bộ dữ liệu đăng nhập</button></div></div>
          <div class="ja-row"><label style="color:var(--mu)">Lưu không mã hóa thì ai chạy được script trên cùng trang web này đều đọc được. Nên bật mã hóa nếu dùng máy chung. Không có captcha / xác thực 2 bước thì mới tự động hoàn toàn được.</label></div>
        </div>
        <div class="ja-view" id="ja-music" style="display:none">
          <div id="ja-m-now">
            <div id="ja-m-stage"></div>
            <div id="ja-m-title">Chưa phát</div>
            <small id="ja-m-sub">Chọn một bài trong danh sách bên dưới</small>
            <div class="ja-msk"><em id="ja-m-cur">0:00</em><input type="range" id="ja-m-seek" min="0" max="1000" step="1" value="0"><em id="ja-m-dur">0:00</em></div>
            <div class="ja-m-ctl">
              <button class="ja-ib" id="ja-m-sh" title="Phát ngẫu nhiên">${fa('shuffle')}</button>
              <button class="ja-ib" id="ja-m-prev" title="Bài trước">${fa('prev')}</button>
              <button class="ja-btn main ic" id="ja-m-pp" title="Phát / tạm dừng">${fa('play')}</button>
              <button class="ja-ib" id="ja-m-next" title="Bài tiếp">${fa('next')}</button>
              <button class="ja-ib" id="ja-m-rep" title="Lặp lại: tắt / cả danh sách / một bài">${fa('repeat')}</button>
            </div>
            <div class="ja-m-vol">${fa('vol')}<input type="range" id="ja-m-vol" min="0" max="100" step="1"><span class="vv" id="ja-m-vv"></span></div>
          </div>
          <div class="ja-h">Thêm bài</div>
          <div class="ja-row col"><label>Dán link trực tiếp tới file mp3, mp4, mov, m4a, ogg, wav, webm... (mỗi dòng một link)</label>
            <textarea id="ja-m-url" rows="2" placeholder="https://.../bai-hat.mp3" autocomplete="off" spellcheck="false"></textarea>
            <input type="text" id="ja-m-name" placeholder="Tên bài (tùy chọn, chỉ áp dụng khi thêm 1 link)" autocomplete="off">
            <div class="ja-seg wrap"><button id="ja-m-add" class="on">${fa('plus')} Thêm bài</button><button id="ja-m-reset">${fa('reset')} Khôi phục bài mẫu</button><button id="ja-m-clr" class="dg">${fa('trash')} Xóa hết</button></div>
          </div>
          <div class="ja-row col"><label>Link config nhạc trên GitHub (file JSON dạng raw). Tool tự đồng bộ khi mở, bài trong config sẽ thay nhạc mặc định, bài bạn tự thêm vẫn giữ nguyên</label>
            <input type="text" id="ja-m-cu" placeholder="https://raw.githubusercontent.com/.../music.json" autocomplete="off" spellcheck="false">
            <div class="ja-seg wrap"><button id="ja-m-sync" class="on">${fa('sync')} Đồng bộ từ GitHub</button></div></div>
          <div class="ja-h">Danh sách phát · <span id="ja-m-cnt"></span></div>
          <div class="ja-row col" style="padding-top:0"><input type="text" id="ja-m-q" placeholder="Tìm bài..." autocomplete="off"></div>
          <div id="ja-m-list"></div>
          <div class="ja-row"><label style="color:var(--mu)">Link mẫu lấy từ SoundHelix (mp3) và bộ video mẫu của Google (mp4). Link YouTube / Spotify không phát trực tiếp được, cần link file. Định dạng .mov / .mkv chỉ phát được nếu trình duyệt hỗ trợ codec.</label></div>
        </div>
        <div class="ja-view" id="ja-color" style="display:none"></div>
        <div class="ja-view" id="ja-data" style="display:none"></div>
        <div class="ja-view" id="ja-set" style="display:none">
          <div class="ja-row"><label>Số phòng chạy song song</label><input type="number" id="ja-s-batch" min="1" max="50"></div>
          <div class="ja-row"><label>Nghỉ giữa các lần quét (giây)</label><input type="number" id="ja-s-rest" min="5" max="600"></div>
          <div class="ja-row"><label>Báo trước hạn chót (phút)</label><input type="number" id="ja-s-warn" min="5" max="10080"></div>
          <div class="ja-row"><label>Thông báo trình duyệt</label><input type="checkbox" id="ja-s-notif"></div>
          <div class="ja-row"><label>Âm báo khi có thông báo</label><input type="checkbox" id="ja-s-sound"></div>
          <div class="ja-row"><label>Giữ màn hình không ngủ</label><input type="checkbox" id="ja-s-wake"></div>
          <div class="ja-row"><label>Tự phục hồi khi lỗi phiên / mạng</label><input type="checkbox" id="ja-s-rec"></div>
          <div class="ja-row"><label>Giữ phiên (ping 4 phút/lần khi nghỉ)</label><input type="checkbox" id="ja-s-keep"></div>
          <div class="ja-row"><label>Vào cả phòng "Sắp tới" (chưa đến giờ mở)</label><input type="checkbox" id="ja-s-early"></div>
          <div class="ja-row"><label>Tóm tắt đầu ngày (lần quét đầu tiên mỗi ngày)</label><input type="checkbox" id="ja-s-dig"></div>
          <div class="ja-row col"><label>Bỏ qua phòng chứa từ khóa (môn, lớp, bài, giáo viên; ngăn cách bằng dấu phẩy)</label><input type="text" id="ja-s-excl" placeholder="vd: the duc, am nhac"></div>
          <div class="ja-row col"><label>Ưu tiên phòng chứa từ khóa</label><input type="text" id="ja-s-pin" placeholder="vd: toan, van"></div>
          <div class="ja-row col"><label>Chế độ xem trước (chỉ liệt kê, không gửi lệnh)</label><div class="ja-seg"><button id="ja-s-dry">${fa('eye')} Đang tắt</button><button id="ja-plan">Xem kế hoạch ngay</button></div></div>
          <div class="ja-row col"><label>Bố cục</label><div class="ja-seg" id="ja-s-lay"><button data-l="auto">Tự động</button><button data-l="mob">Điện thoại</button><button data-l="pc">Máy tính</button></div></div>
          <div class="ja-row col"><label>Vị trí bảng</label><div class="ja-seg wrap" id="ja-s-pos"><button data-p="tl">↖ Trên trái</button><button data-p="tr">↗ Trên phải</button><button data-p="bl">↙ Dưới trái</button><button data-p="br">↘ Dưới phải</button><button data-p="reset">Đặt lại</button></div></div>
          <div class="ja-row col"><label>Thông báo nổi: vị trí trên màn hình</label><div class="ja-seg wrap" id="ja-s-tpos"><button data-p="tl">↖ Trên trái</button><button data-p="tr">↗ Trên phải</button><button data-p="bl">↙ Dưới trái</button><button data-p="br">↘ Dưới phải</button></div></div>
          <div class="ja-row"><label>Thông báo: chiều rộng (dài ngang) <span class="vv" id="ja-v-tw"></span></label><input type="range" id="ja-s-tw" min="200" max="900" step="10"></div>
          <div class="ja-row"><label>Thông báo: chiều cao (kéo dài xuống) <span class="vv" id="ja-v-tlen"></span></label><input type="range" id="ja-s-tlen" min="0" max="600" step="5"></div>
          <div class="ja-row"><label>Thông báo: vị trí X (cách mép trái/phải) <span class="vv" id="ja-v-tx"></span></label><input type="range" id="ja-s-tx" min="0" max="1000" step="5"></div>
          <div class="ja-row"><label>Thông báo: vị trí Y (cách mép trên/dưới) <span class="vv" id="ja-v-ty"></span></label><input type="range" id="ja-s-ty" min="0" max="1000" step="5"></div>
          <div class="ja-row"><label>Thông báo: cỡ chữ <span class="vv" id="ja-v-tfz"></span></label><input type="range" id="ja-s-tfz" min="0.8" max="1.6" step="0.05"></div>
          <div class="ja-row"><label>Thông báo: thời gian sống <span class="vv" id="ja-v-tdur"></span></label><input type="range" id="ja-s-tdur" min="2" max="120" step="1"></div>
          <div class="ja-row"><label>Thông báo: độ trong suốt nền <span class="vv" id="ja-v-tal"></span></label><input type="range" id="ja-s-tal" min="0.05" max="1" step="0.05"></div>
          <div class="ja-row"><label>Thông báo: độ trong suốt toàn bộ (cả chữ) <span class="vv" id="ja-v-tao"></span></label><input type="range" id="ja-s-tao" min="0.2" max="1" step="0.05"></div>
          <div class="ja-row"><label>Thông báo: bo góc <span class="vv" id="ja-v-trad"></span></label><input type="range" id="ja-s-trad" min="0" max="20" step="1"></div>
          <div class="ja-row"><label>Thông báo: màu nền</label><div class="ja-seg" style="align-items:center"><input type="color" id="ja-tbg"><button data-tr="tbg">Mặc định</button></div></div>
          <div class="ja-row"><label>Thông báo: màu chữ</label><div class="ja-seg" style="align-items:center"><input type="color" id="ja-ttx"><button data-tr="ttx">Mặc định</button></div></div>
          <div class="ja-row"><label>Thông báo: màu nhấn (viền trái, biểu tượng)</label><div class="ja-seg" style="align-items:center"><input type="color" id="ja-tac"><button data-tr="tac">Mặc định</button></div></div>
          <div class="ja-row col"><label>Xem thử thông báo</label><div class="ja-seg"><button id="ja-ttest">${fa('bell')} Thử thông báo</button></div></div>
          <div class="ja-row"><label>Giao diện</label><div class="ja-seg" id="ja-s-theme"><button data-t="dark">${fa('moon')} Tối</button><button data-t="light">${fa('sun')} Sáng</button></div></div>
          <div class="ja-row"><label>Liquid glass (kính mờ)</label><input type="checkbox" id="ja-s-gl"></div>
          <div class="ja-row"><label>Độ mờ kính <span class="vv" id="ja-v-glb"></span></label><input type="range" id="ja-s-glb" min="0" max="60" step="1"></div>
          <div class="ja-row"><label>Độ rực màu của kính <span class="vv" id="ja-v-gls"></span></label><input type="range" id="ja-s-gls" min="100" max="300" step="5"></div>
          <div class="ja-row"><label>Áp dụng kính cho thông báo</label><input type="checkbox" id="ja-s-glt"></div>
          <div class="ja-row"><label>Độ mượt hiệu ứng toàn tool (0 = tắt) <span class="vv" id="ja-v-sm"></span></label><input type="range" id="ja-s-sm" min="0" max="200" step="5"></div>
          <div class="ja-row"><label>Cỡ chữ <span class="vv" id="ja-v-fz"></span></label><input type="range" id="ja-s-fz" min="0.8" max="1.4" step="0.05"></div>
          <div class="ja-row"><label>Độ trong suốt <span class="vv" id="ja-v-al"></span></label><input type="range" id="ja-s-al" min="0.35" max="1" step="0.05"></div>
          <div class="ja-row"><label>Chiều cao bảng <span class="vv" id="ja-v-h"></span></label><input type="range" id="ja-s-h" min="150" max="950" step="10"></div>
          <div class="ja-row"><label>Chiều rộng bảng <span class="vv" id="ja-v-w"></span></label><input type="range" id="ja-s-w" min="320" max="1400" step="20"></div>
          <div class="ja-row"><label style="color:var(--mu)">Kéo thanh tiêu đề để di chuyển (chạm đúp tiêu đề: đặt lại vị trí). Kích thước: kéo góc dưới phải (chạm đúp: đặt lại)</label></div>
          <div class="ja-row col"><label>Sao lưu & dữ liệu</label><div class="ja-seg"><button id="ja-exp">${fa('down')} Xuất</button><button id="ja-imp">${fa('up')} Nhập</button><button id="ja-rst" class="dg">${fa('trash')} Xóa</button></div></div>
          <div class="ja-row col"><label>Đặt lại cài đặt (giữ nguyên thống kê, phòng đã xong, nhật ký, API key)</label><div class="ja-seg"><button id="ja-rall" class="dg">${fa('redo')} Đặt lại tất cả cài đặt</button></div></div>
          <input type="file" id="ja-file" accept=".json,application/json" style="display:none">
          <div class="ja-row"><label>Màu chủ đạo (có sẵn)</label><div id="ja-sw"></div></div>
          <div class="ja-row col"><label>Màu tùy chỉnh và phối gradient</label><div class="ja-seg wrap" style="align-items:center"><input type="color" id="ja-c1" title="Màu 1"><input type="color" id="ja-c2" title="Màu 2"><button id="ja-grad"></button><button id="ja-cuse">Dùng màu này</button></div></div>
          <div class="ja-row"><label>Góc gradient <span class="vv" id="ja-v-ang"></span></label><input type="range" id="ja-s-ang" min="0" max="360" step="15"></div>
          <div class="ja-row"><label>Màu nền bảng</label><div class="ja-seg" style="align-items:center"><input type="color" id="ja-bgc"><button id="ja-bgr">Mặc định</button></div></div>
          <div class="ja-row"><label>Bo góc nút <span class="vv" id="ja-v-rad"></span></label><input type="range" id="ja-s-rad" min="0" max="20" step="1"></div>
          <div class="ja-row col"><label>Nút trên thanh điều khiển (bấm để hiện / ẩn)</label><div class="ja-seg wrap" id="ja-hb"></div></div>
          <div class="ja-row col"><label>Tab (bấm để hiện / ẩn; Nhật ký và Cài đặt luôn hiện)</label><div class="ja-seg wrap" id="ja-ht"></div></div>
          <div class="ja-row"><label style="color:var(--mu)">Phím tắt: Alt+J ẩn/hiện · Alt+R làm mới · Alt+S chạy/dừng · Alt+K bảng lệnh</label></div>
        </div>
        </div></div>
      </div>
      <div id="ja-pal"><div id="ja-palc"><input id="ja-pali" placeholder="Gõ để tìm lệnh hoặc phòng… (Esc đóng)" autocomplete="off"><div id="ja-pall"></div></div></div>
      <div id="ja-grip" title="Kéo để đổi kích thước (chạm đúp: đặt lại)"></div>
      <div id="ja-modal"><div id="ja-card">
        <h4>${fa('warn')}PHÒNG KIỂM TRA</h4><p>Vào phòng có thể bắt đầu tính giờ làm bài.</p>
        <div class="nm" id="ja-m-name"></div><div class="ds" id="ja-m-desc"></div>
        <div class="g">
          <button class="ja-btn main" data-a="y">Vào phòng</button>
          <button class="ja-btn sec" data-a="n">Bỏ qua</button>
          <button class="ja-btn sec" data-a="all">Vào tất cả</button>
          <button class="ja-btn sec" data-a="none">Bỏ qua tất cả</button>
        </div>
      </div></div>`;
    document.body.appendChild(root);
    window.__joinAllGui = { remove: destroy };
    // trang chủ (modal Bootstrap, phím tắt...) có thể cướp focus hoặc nuốt phím khi gõ trong bảng này
    root.addEventListener('focusin', e => e.stopPropagation());
    ['keydown', 'keypress', 'keyup'].forEach(ev => root.addEventListener(ev, e => { if (e.target.matches && e.target.matches('input,textarea,select')) e.stopPropagation(); }));

    const $ = id => root.querySelector('#' + id);
    const logBox = $('ja-log'), roomsBox = $('ja-rooms');
    const tc = document.createElement('div'); tc.id = 'ja-tc'; document.body.appendChild(tc);
    function faFallback() {
        faState = false; root.classList.add('nofa'); tc.classList.add('nofa');
        root.querySelectorAll('.ja-i').forEach(el => { el.textContent = el.dataset.e; });
    }
    try {
        Promise.race([document.fonts.load("900 16px JAFA", "\uf021"), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 6000))])
            .then(fs => { if (fs && fs.length) faState = true; else faFallback(); }).catch(faFallback);
    } catch (e) { faFallback(); }

    function setStatus(key, text) {
        statusKey = key;
        $('ja-status').textContent = text;
        const dc = key === 'run' ? 'run' : key === 'wait' ? 'wait' : key === 'stop' ? 'stop' : '';
        $('ja-dot').className = dc; $('ja-mdot').className = dc;
        const b = $('ja-toggle');
        const on = key === 'run' || key === 'wait';
        b.innerHTML = on ? fa('pause') + 'Dừng' : fa('play') + (loopId ? 'Chạy tiếp' : 'Bắt đầu');
        b.classList.toggle('stop', on);
    }
    function addLogEl(ts, msg, type) {
        const d = document.createElement('div');
        d.className = 'ja-log ' + (type || '');
        const dt = new Date(ts), t = dt.toLocaleTimeString('vi-VN', { hour12: false });
        d.title = dt.toLocaleString('vi-VN', { hour12: false });
        d.innerHTML = '<em>' + t + '</em>' + esc(msg).replace(/✅/g, fa('check')).replace(/🔔/g, fa('bell'));
        logBox.appendChild(d);
        while (logBox.children.length > 300) logBox.removeChild(logBox.firstChild);
        return d;
    }
    function log(msg, type) {
        console.log(msg);
        const ts = Date.now();
        addLogEl(ts, msg, type);
        logBox.scrollTop = logBox.scrollHeight;
        logStore.push([ts, type || '', String(msg)]);
        if (logStore.length > LOGMAX) logStore.splice(0, logStore.length - LOGMAX);
        logDirty = true;
    }
    function restoreLog() {
        const old = logStore.slice(-200);
        if (!old.length) return;
        old.forEach(e => addLogEl(e[0], e[2], e[1]));
        const d = document.createElement('div'); d.className = 'ja-log sep'; d.textContent = '— nhật ký các phiên trước (' + old.length + ' dòng) —';
        logBox.appendChild(d); logBox.scrollTop = logBox.scrollHeight;
    }
    function setLogFilter(f) {
        logFilter = f;
        logBox.className = 'ja-view' + (f ? ' f-' + f : '');
        root.querySelectorAll('#ja-lf button[data-f]').forEach(b => b.classList.toggle('on', b.dataset.f === f));
        logBox.scrollTop = logBox.scrollHeight;
    }
    function exportLogTxt() {
        const rows = logStore.filter(e => !logFilter || e[1] === logFilter);
        if (!rows.length) { log('Chưa có nhật ký để xuất.', 'warn'); return; }
        const L = { ok: 'OK', warn: 'CANH BAO', err: 'LOI', '': 'INFO' };
        const f = ts => { const d = new Date(ts); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds()); };
        const txt = rows.map(e => '[' + f(e[0]) + '] [' + (L[e[1]] || 'INFO') + '] ' + e[2]).join('\r\n');
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(['\ufeff' + txt], { type: 'text/plain;charset=utf-8' }));
        a.download = 'nhatky_' + dayKey() + '.txt';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        log('Đã xuất ' + rows.length + ' dòng nhật ký.', 'ok');
    }
    function renderStats() {
        $('ja-t').textContent = stats.total;
        $('ja-p').textContent = stats.pending;
        $('ja-o').textContent = done.size;
        $('ja-e').textContent = stats.err;
        const pct = stats.total ? Math.min(100, Math.round(done.size / stats.total * 100)) : 0;
        root.querySelector('#ja-bar i').style.width = pct + '%';
    }
    const pad2 = n => String(n).padStart(2, '0');
    function srvNow() { return lastRooms ? lastRooms.now.getTime() + (Date.now() - lastRooms.at) : Date.now(); }
    function fmtLeft(ms) {
        if (ms <= 0) return 'hết hạn';
        const m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60, sec = Math.floor(ms / 1000) % 60;
        if (d > 0) return 'còn ' + d + 'n ' + h + 'g';
        if (h > 0) return 'còn ' + h + 'g ' + mm + 'p';
        return 'còn ' + mm + 'p ' + pad2(sec) + 's';
    }
    function fillSel(sel, vals, allLabel) {
        const cur = sel.value;
        sel.innerHTML = '<option value="">' + allLabel + '</option>' + vals.map(v => '<option value="' + esc(v) + '">' + esc(v) + '</option>').join('');
        sel.value = vals.indexOf(cur) >= 0 ? cur : '';
    }
    function roomStatus(x, now) {
        const k = done.get(x.BaiHocLopID);
        if (k) return [k, 'ok'];
        if (isIgnored(x)) return ['bỏ qua', 'pd'];
        if (failed.has(x.BaiHocLopID)) return ['lỗi', 'er'];
        if (notStarted(x, now)) return ['chưa mở', 'pd'];
        if (x.ThoiGianKetThuc && toDate(x.ThoiGianKetThuc) < now) return ['hết hạn', 'pd'];
        if (x.LaKiemTra) return ['kiểm tra', 'pd'];
        return ['chưa xong', 'pd'];
    }
    const roomLink = x => '#/JoinRoom/' + x.BaiHocGiaoVienID + '/' + x.LopID + '/' + x.BaiHocLopID + '/' + (x.LaKiemTra ? 'true' : 'false') + '/0';
    const endMs = x => x.ThoiGianKetThuc ? toDate(x.ThoiGianKetThuc).getTime() : Infinity;
    function renderRooms() {
        const all = lastRooms ? lastRooms.rooms : Array.from(info.values());
        const fl = $('ja-fl'), fm = $('ja-fm'), ff = $('ja-ff').value;
        const uniq = k => Array.from(new Set(all.map(x => x[k]).filter(Boolean))).sort();
        fillSel(fl, uniq('TenLop'), 'Tất cả lớp');
        fillSel(fm, uniq('TenMonHoc'), 'Tất cả môn');
        const q = $('ja-q').value.trim().toLowerCase();
        const arr = all.filter(x => (!fl.value || x.TenLop === fl.value) && (!fm.value || x.TenMonHoc === fm.value) &&
            (!q || norm(x.TenBaiHoc + ' ' + x.TenLop + ' ' + x.TenMonHoc).indexOf(norm(q)) >= 0) &&
            (!ff || (ff === 'todo' ? !done.has(x.BaiHocLopID) && !isIgnored(x) : ff === 'done' ? done.has(x.BaiHocLopID) : ff === 'ign' ? isIgnored(x) : isPinned(x))));
        if (!all.length) { roomsBox.innerHTML = '<div class="ja-empty">Chưa có danh sách phòng - bấm nút làm mới để lấy danh sách</div>'; return; }
        if (!arr.length) { roomsBox.innerHTML = '<div class="ja-empty">Không có phòng khớp bộ lọc</div>'; return; }
        arr.sort((a, b) => {
            const da = done.has(a.BaiHocLopID) ? 1 : 0, db = done.has(b.BaiHocLopID) ? 1 : 0;
            if (da !== db) return da - db;
            const pa = isPinned(a) ? 0 : 1, pb = isPinned(b) ? 0 : 1;
            if (pa !== pb) return pa - pb;
            const ea = endMs(a), eb = endMs(b);
            return ea === eb ? 0 : (ea < eb ? -1 : 1);
        });
        const now = lastRooms ? lastRooms.now : new Date();
        roomsBox.innerHTML = arr.map(x => {
            const st = roomStatus(x, now), k = st[0], cls = st[1];
            let cd = '';
            if (x.ThoiGianKetThuc) {
                const d = toDate(x.ThoiGianKetThuc);
                cd = '<small><span>Hạn: ' + pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) +
                    '</span><span class="ja-cd" data-end="' + d.getTime() + '"></span></small>';
            }
            const ig = isIgnored(x), pn = isPinned(x), id = esc(x.BaiHocLopID);
            const ab = (a, ic, t, on) => '<button data-act="' + a + '" data-id="' + id + '" title="' + t + '"' + (on ? ' class="on"' : '') + '>' + fa(ic) + '</button>';
            return '<div class="ja-room' + (ig ? ' ign' : '') + (pn ? ' pin' : '') + '"><b>' + (pn ? fa('star') : '') + esc(x.TenBaiHoc) + '</b><small><span>' + esc(x.TenLop) + ' · ' + esc(x.TenMonHoc) +
                '</span><span class="ja-badge ' + cls + '">' + esc(k) + '</span></small>' + cd +
                '<div class="ja-act">' + ab('redo', 'redo', 'Chạy lại phòng này', false) + ab('ign', 'ban', ig ? 'Bỏ chế độ bỏ qua' : 'Bỏ qua phòng này', ig) +
                ab('pin', 'star', pn ? 'Bỏ ghim' : 'Ghim ưu tiên', pn) + ab('open', 'open', 'Mở phòng trên trang', false) + ab('copy', 'copy', 'Sao chép link', false) + '</div></div>';
        }).join('');
    }
    function tickCountdown() {
        const n = srvNow();
        roomsBox.querySelectorAll('.ja-cd').forEach(el => {
            const left = parseInt(el.dataset.end) - n;
            el.textContent = fmtLeft(left);
            el.className = 'ja-cd' + (left <= 0 ? '' : left < 3600000 ? ' urgent' : left < 86400000 ? ' soon' : '');
        });
    }
    let roomsSig = '', saveTick = 0;
    function fmtDur(sec) {
        sec = Math.floor(sec);
        const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
        return h > 0 ? h + 'g ' + m + 'p' : (m > 0 ? m + 'p ' + (sec % 60) + 's' : sec + 's');
    }
    function updateMini() {
        if (!root.classList.contains('min')) return;
        const n = srvNow();
        const open = (lastRooms ? lastRooms.rooms : []).filter(r => !done.has(r.BaiHocLopID) && !isIgnored(r) &&
            (cfg.early || !r.ThoiGianBatDau || toDate(r.ThoiGianBatDau).getTime() <= n) && (!r.ThoiGianKetThuc || toDate(r.ThoiGianKetThuc).getTime() > n));
        let nearest = Infinity;
        open.forEach(r => { if (r.ThoiGianKetThuc) nearest = Math.min(nearest, toDate(r.ThoiGianKetThuc).getTime() - n); });
        let h = '<b>' + open.length + '</b> chờ';
        if (nearest !== Infinity) h += ' <span class="sep">·</span> <span class="ja-cd ' + (nearest < 3600000 ? 'urgent' : nearest < 86400000 ? 'soon' : '') + '">' + fmtLeft(nearest) + '</span>';
        $('ja-mini-t').innerHTML = h;
    }
    function renderStatsTab() {
        const box = $('ja-stat');
        const cnt = d => (st.days[dayKey(d)] || [0, 0])[0] || 0;
        const days = [];
        for (let i = 6; i >= 0; i--) days.push(new Date(Date.now() - i * 864e5));
        const vals = days.map(cnt);
        const max = Math.max(1, ...vals);
        const today = st.days[dayKey()] || [0, 0];
        let tn = 0, ts = 0;
        Object.keys(st.days).forEach(k => { const r = st.days[k]; if (Array.isArray(r)) { tn += r[0] || 0; ts += r[1] || 0; } });
        const w7 = vals.reduce((a, b) => a + b, 0);
        // theo tuần (8 tuần, bắt đầu từ thứ Hai)
        const wsOf = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
        const w0 = wsOf(new Date());
        const wk = [];
        for (let i = 7; i >= 0; i--) {
            const s0 = new Date(w0); s0.setDate(s0.getDate() - i * 7);
            let n = 0; for (let j = 0; j < 7; j++) { const d = new Date(s0); d.setDate(s0.getDate() + j); n += cnt(d); }
            wk.push([s0, n]);
        }
        const wmax = Math.max(1, ...wk.map(x => x[1]));
        // theo môn (30 ngày gần nhất)
        const subj = {};
        for (let i = 0; i < 30; i++) {
            const r = st.days[dayKey(new Date(Date.now() - i * 864e5))];
            if (r && r[2] && typeof r[2] === 'object') Object.keys(r[2]).forEach(m => { subj[m] = (subj[m] || 0) + (Number(r[2][m]) || 0); });
        }
        const sl = Object.keys(subj).map(m => [m, subj[m]]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 8);
        const smax = Math.max(1, ...sl.map(x => x[1]));
        // lịch nhiệt 13 tuần
        const hs = new Date(w0); hs.setDate(hs.getDate() - 12 * 7);
        const nowD = new Date(), cells = []; let hmax = 1;
        for (let w = 0; w < 13; w++) for (let dd = 0; dd < 7; dd++) {
            const d = new Date(hs); d.setDate(hs.getDate() + w * 7 + dd);
            const fut = d > nowD, n = fut ? 0 : cnt(d);
            hmax = Math.max(hmax, n); cells.push([d, n, fut]);
        }
        const html =
            '<div class="ja-cards"><div class="ja-c2"><b>' + (today[0] || 0) + '</b><span>Hôm nay</span></div><div class="ja-c2"><b>' + w7 +
            '</b><span>7 ngày</span></div><div class="ja-c2"><b>' + tn + '</b><span>Tổng</span></div></div>' +
            '<div class="ja-run"><span>Chạy hôm nay: <b>' + fmtDur(today[1] || 0) + '</b></span><span>Tổng: <b>' + fmtDur(ts) + '</b></span></div>' +
            '<div class="ja-h" style="margin-top:2px">7 ngày gần nhất</div>' +
            '<div class="ja-chart">' + days.map((d, i) => '<div class="ja-col' + (i === 6 ? ' td' : '') + '"><em>' + vals[i] + '</em><i style="height:' +
                Math.round(vals[i] / max * 62) + 'px"></i>' + pad2(d.getDate()) + '/' + (d.getMonth() + 1) + '</div>').join('') + '</div>' +
            '<div class="ja-h">Theo tuần (8 tuần, mốc thứ Hai)</div>' +
            '<div class="ja-chart">' + wk.map((x, i) => '<div class="ja-col' + (i === 7 ? ' td' : '') + '"><em>' + x[1] + '</em><i style="height:' +
                Math.round(x[1] / wmax * 62) + 'px"></i>' + pad2(x[0].getDate()) + '/' + (x[0].getMonth() + 1) + '</div>').join('') + '</div>' +
            '<div class="ja-h">Theo môn (30 ngày)</div>' +
            (sl.length ? sl.map(x => '<div class="ja-hb"><span class="n" title="' + esc(x[0]) + '">' + esc(x[0]) + '</span><b><i style="width:' + Math.round(x[1] / smax * 100) +
                '%"></i></b><em>' + x[1] + '</em></div>').join('') : '<div class="ja-note">Chưa có dữ liệu theo môn - số liệu được ghi từ phiên bản này trở đi.</div>') +
            '<div class="ja-h">Lịch hoàn thành (13 tuần, mỗi cột là một tuần)</div>' +
            '<div class="ja-hm">' + cells.map(c => '<i class="' + (c[2] ? 'x' : c[1] ? 'l' + Math.ceil(c[1] / hmax * 4) : '') + '" title="' +
                pad2(c[0].getDate()) + '/' + pad2(c[0].getMonth() + 1) + ': ' + c[1] + ' phòng"></i>').join('') + '</div>';
        if (html !== lastStatHtml) { lastStatHtml = html; const sc = box.scrollTop; box.innerHTML = html; box.scrollTop = sc; }
    }
    function setMin(on, noSave) {
        on = !!on;
        root.classList.toggle('min', on);
        $('ja-min').innerHTML = fa(on ? 'plus' : 'minus');
        $('ja-min').title = on ? 'Mở rộng' : 'Thu nhỏ';
        if (on) updateMini();
        if (on && root.classList.contains('full')) { root.classList.remove('full'); $('ja-full').innerHTML = fa('expand'); }
        cfg.min = on; if (!noSave) { saveCfg(); popRoot(); }
    }
    const roomsSigNow = () => [lastRooms ? lastRooms.at : 0, done.size, failed.size, info.size, flagVer, $('ja-q').value, $('ja-fl').value, $('ja-fm').value, $('ja-ff').value].join('|');
    function refreshRoomsView() { roomsSig = roomsSigNow(); renderRooms(); tickCountdown(); }
    ['ja-q'].forEach(id => $(id).oninput = refreshRoomsView);
    ['ja-fl', 'ja-fm', 'ja-ff'].forEach(id => $(id).onchange = refreshRoomsView);

    // ---- điều khiển từng phòng ----
    function roomById(id) { return (lastRooms ? lastRooms.rooms : Array.from(info.values())).find(r => String(r.BaiHocLopID) === String(id)); }
    function copyText(t, m) {
        const ok = () => toast(m ? m[0] : 'Đã sao chép link', m ? m[1] : 'Dán vào thanh địa chỉ để mở phòng.');
        const fb = () => {
            const ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;opacity:0';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); ok(); } catch (e) { log('Không sao chép được link.', 'warn'); }
            ta.remove();
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, fb); else fb();
    }
    roomsBox.addEventListener('click', e => {
        const b = e.target.closest('button[data-act]'); if (!b) return;
        const x = roomById(b.dataset.id); if (!x) return;
        const id = x.BaiHocLopID, k = String(id), tag = '[' + x.TenLop + ' | ' + x.TenMonHoc + '] ', a = b.dataset.act;
        if (a === 'redo') {
            done.delete(id); delete doneStore[k]; restored.delete(k); tries.delete(id); failed.delete(id); warned.delete(id); ktAnswer.delete(id);
            wake = true; persistAll();
            log(tag + 'chạy lại phòng này.', 'ok');
            if (isIgnored(x)) log(tag + 'đang ở chế độ bỏ qua nên chưa chạy - bấm nút cấm để bỏ chế độ bỏ qua.', 'warn');
            if (!running) start();
            renderStats(); refreshRoomsView();
        } else if (a === 'ign') {
            const now = !isIgnored(x); flags.ign[k] = now ? 1 : 0; saveFlags(); wake = true;
            log(tag + (now ? 'đã bỏ qua (tool sẽ không xử lý phòng này).' : 'đã bỏ chế độ bỏ qua.'), now ? 'warn' : 'ok'); refreshRoomsView();
        } else if (a === 'pin') {
            const now = !isPinned(x); flags.pin[k] = now ? 1 : 0; saveFlags();
            log(tag + (now ? 'đã ghim - được xử lý trước.' : 'đã bỏ ghim.'), 'ok'); refreshRoomsView();
        } else if (a === 'open') {
            if (x.LaKiemTra && !window.confirm('Đây là phòng KIỂM TRA. Vào phòng có thể bắt đầu tính giờ làm bài. Tiếp tục mở?')) return;
            const lk = roomLink(x), before = location.hash;
            log(tag + 'mở phòng: ' + lk);
            if (before === lk) { location.hash = ''; setTimeout(() => { location.hash = lk; }, 80); } else location.hash = lk;
            setTimeout(() => {
                if (location.hash === before && before !== lk) {
                    log(tag + 'trang không tự chuyển, mở bằng tab mới.', 'warn');
                    window.open(location.href.split('#')[0] + lk, '_blank');
                }
            }, 1500);
        } else if (a === 'copy') {
            copyText(location.href.split('#')[0] + roomLink(x));
        }
    });

    // ---- thông báo ----
    function toast(t, b, m) {
        // title / description / message như showNotification() cũ; gọi 2 tham số thì dòng đầu của nội dung là mô tả, phần còn lại là message
        let desc = b, msg = m;
        if (m === undefined) { const L = String(b == null ? '' : b).split('\n'); desc = L.shift(); msg = L.join('\n'); }
        const d = document.createElement('div');
        d.className = 'ja-tt';
        d.innerHTML = '<div class="ja-n-title">' + esc(t) + '</div><div class="ja-n-desc">' + esc(desc) + '</div><div class="ja-n-msg">' + esc(msg) + '</div>';
        let gone = false;
        const close = () => {
            if (gone) return; gone = true;
            d.classList.remove('show-content');            // nền chuyển lại sang màu nhấn (như lúc mới hiện)
            setTimeout(() => d.classList.remove('show'), 500 * smk()); // rồi mới trượt ra
            setTimeout(() => d.remove(), 1050 * smk());
        };
        d.onclick = close;
        tc.appendChild(d);
        while (tc.children.length > 6) tc.removeChild(tc.firstChild);
        requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('show')));
        setTimeout(() => { if (!gone) d.classList.add('show-content'); }, 500 * smk());
        // thời gian sống = tổng thời gian từ lúc hiện tới lúc biến mất hẳn (đã tính 1 giây hiệu ứng kết thúc)
        setTimeout(close, Math.max(0.5, (cfg.tdur || 8) - 1.05 * smk()) * 1000);
    }
    function applyToastStyle() {
        const hx = v => /^#[0-9a-f]{6}$/i.test(v || '');
        const bg = hx(cfg.tbg) ? cfg.tbg : '#000000';
        const tx = hx(cfg.ttx) ? cfg.ttx : '#ffffff';
        const ac = hx(cfg.tac) ? cfg.tac : '#00ffff';
        const c = hexRgb(bg), P = (k, v) => tc.style.setProperty(k, v);
        const glass = !!(cfg.gl && cfg.glt);
        tc.classList.toggle('lg', glass); P('--glb', cfg.glb + 'px'); P('--gls', cfg.gls + '%'); P('--sm', smk());
        P('--tao', cfg.tao == null ? 1 : cfg.tao); P('--tbg', 'rgba(' + c.join(',') + ',' + (glass ? cfg.tal * 0.62 : cfg.tal) + ')'); P('--ttx', tx); P('--tac', ac);
        P('--tw', cfg.tw + 'px'); P('--tlen', (cfg.tlen || 0) + 'px');
        const ox = (cfg.tx || 0) + 'px', oy = (cfg.ty == null ? 20 : cfg.ty) + 'px'; P('--tfz', cfg.tfz); P('--trad', cfg.trad + 'px');
        const top = cfg.tpos[0] === 't', left = cfg.tpos[1] === 'l';
        P('--tfrom', left ? '-120%' : '120%');
        tc.style.top = top ? oy : 'auto'; tc.style.bottom = top ? 'auto' : oy;
        tc.style.left = left ? ox : 'auto'; tc.style.right = left ? 'auto' : ox;
        tc.style.flexDirection = top ? 'column' : 'column-reverse';
        [['ja-tbg', bg], ['ja-ttx', tx], ['ja-tac', ac]].forEach(x => { const el = $(x[0]); if (el) el.value = x[1]; });
        root.querySelectorAll('#ja-s-tpos button').forEach(b => b.classList.toggle('on', b.dataset.p === cfg.tpos));
    }
    function beep() {
        if (!cfg.sound) return;
        try {
            actx = actx || new (window.AudioContext || window.webkitAudioContext)();
            if (actx.state === 'suspended') actx.resume();
            [880, 1175].forEach((f, i) => {
                const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.16;
                o.type = 'sine'; o.frequency.value = f;
                g.gain.setValueAtTime(0.0001, t);
                g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
                g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
                o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.16);
            });
        } catch (e) { }
    }
    function askPerm() {
        if (cfg.notif && 'Notification' in window && Notification.permission === 'default') { try { Notification.requestPermission(); } catch (e) { } }
    }
    function notify(title, body) {
        log('🔔 ' + title + ': ' + body.replace(/\n/g, ' | '), 'warn');
        toast(title, body);
        beep();
        if (cfg.notif && 'Notification' in window && Notification.permission === 'granted') { try { new Notification(title, { body: body }); } catch (e) { } }
    }
    function checkNew(data) {
        if (!seeded) { data.rooms.forEach(r => knownIds.add(r.BaiHocLopID)); seeded = true; return; }
        data.rooms.forEach(r => {
            if (!knownIds.has(r.BaiHocLopID)) {
                knownIds.add(r.BaiHocLopID);
                notify('Phòng mới', r.TenLop + ' · ' + r.TenMonHoc + '\n' + r.TenBaiHoc);
            }
        });
    }
    function checkExpiry() {
        if (!lastRooms) return;
        const n = srvNow();
        lastRooms.rooms.forEach(r => {
            if (!r.ThoiGianKetThuc || done.has(r.BaiHocLopID) || warned.has(r.BaiHocLopID) || isIgnored(r)) return;
            if (!cfg.early && r.ThoiGianBatDau && toDate(r.ThoiGianBatDau).getTime() > n) return;
            const left = toDate(r.ThoiGianKetThuc).getTime() - n;
            if (left > 0 && left <= cfg.warnMin * 60000) {
                warned.add(r.BaiHocLopID);
                notify('Sắp hết hạn', r.TenLop + ' · ' + r.TenMonHoc + '\n' + r.TenBaiHoc + ' (' + fmtLeft(left) + ')');
            }
        });
    }

    tickTimer = setInterval(() => {
        renderStats();
        if (roomsSigNow() !== roomsSig && !roomsBox.matches(':hover')) refreshRoomsView(); else tickCountdown();
        checkExpiry();
        if (running) flushRun(); else if (runMark) { flushRun(); runMark = 0; }
        updateMini();
        if ($('ja-stat').style.display !== 'none') renderStatsTab();
        if (dirty && ++saveTick >= 15) { saveTick = 0; persistAll(); }
        if (logDirty && ++logTick >= 5) { logTick = 0; saveJSON('ja-log', logStore); logDirty = false; }
        if ($('ja-tool').style.display !== 'none' && ++toolTick % 30 === 0 && toolSec !== 'chat') renderTool();
    }, 1000);
    refreshRoomsView();

    // ---- giao diện & cài đặt ----
    function saveCfg() { try { localStorage.setItem('ja-cfg', JSON.stringify(cfg)); } catch (e) { } }
    const HB = [['ja-refresh', 'Làm mới'], ['ja-retry', 'Thử lại lỗi'], ['ja-report', 'Báo cáo'], ['ja-csv', 'CSV'], ['ja-clear', 'Xóa nhật ký']];
    const HT = [['rooms', 'Phòng'], ['stat', 'Thống kê'], ['tool', 'Công cụ'], ['esp', 'ESP'], ['login', 'Đăng nhập nhanh'], ['music', 'Music']];
    function buildHide() {
        const mk = (L, hid) => L.map(b => '<button data-k="' + b[0] + '"' + (hid.indexOf(b[0]) < 0 ? ' class="on"' : '') + '>' + b[1] + '</button>').join('');
        $('ja-hb').innerHTML = mk(HB, cfg.hideBtn); $('ja-ht').innerHTML = mk(HT, cfg.hideTab);
    }
    // Đổi sáng/tối: màu nền/chữ/viền tùy chỉnh (cfg.bg, cfg.pc) được ghi thẳng vào style nên sẽ đè theme -> xóa các phần phụ thuộc theme
    const THEME_PARTS = ['bg', 'tx', 'mu', 'logtx', 'card', 'view', 'line'];
    function setTheme(t) {
        cfg.theme = t; cfg.bg = '';
        if (cfg.pc) { const pc = Object.assign({}, cfg.pc); THEME_PARTS.forEach(k => delete pc[k]); cfg.pc = pc; }
        pd = Object.assign({}, cfg.pc || {});
        applyTheme(); saveCfg();
        if ($('ja-color') && $('ja-color').firstChild) buildColor();
    }
    function applyTheme() {
        root.classList.toggle('light', cfg.theme === 'light');
        const szb = document.getElementById('ja-szbox'); if (szb) szb.classList.toggle('light', cfg.theme === 'light');
        applyToastStyle();
        root.classList.toggle('lg', !!cfg.gl);
        root.style.setProperty('--glb', cfg.glb + 'px'); root.style.setProperty('--gls', cfg.gls + '%'); root.style.setProperty('--sm', smk());
        const p = ACCENTS[cfg.accent] || ACCENTS[0];
        const c1 = cfg.custom ? cfg.c1 : p[1];
        const c2 = cfg.grad ? (cfg.custom ? cfg.c2 : p[2]) : c1;
        root.style.setProperty('--a1', c1); root.style.setProperty('--a2', c2);
        root.style.setProperty('--ang', cfg.ang + 'deg'); root.style.setProperty('--br', cfg.rad + 'px');
        if (/^#[0-9a-f]{6}$/i.test(cfg.bg || '')) {
            const v = parseInt(cfg.bg.slice(1), 16);
            root.style.setProperty('--bg', 'rgba(' + (v >> 16 & 255) + ',' + (v >> 8 & 255) + ',' + (v & 255) + ',var(--bga,.85))');
        } else root.style.removeProperty('--bg');
        root.querySelectorAll('#ja-s-theme button').forEach(b => b.classList.toggle('on', b.dataset.t === cfg.theme));
        root.querySelectorAll('#ja-sw button').forEach((b, i) => b.classList.toggle('on', !cfg.custom && i === cfg.accent));
        const g = $('ja-grad'); if (g) { g.textContent = cfg.grad ? 'Gradient: bật' : 'Gradient: tắt'; g.classList.toggle('on', !!cfg.grad); }
        if ($('ja-c1')) { $('ja-c1').value = cfg.c1; $('ja-c2').value = cfg.c2; $('ja-bgc').value = /^#[0-9a-f]{6}$/i.test(cfg.bg || '') ? cfg.bg : (cfg.theme === 'light' ? '#ffffff' : '#0f111c'); }
        const pc = cfg.pc || {};
        PARTS.forEach(p => {
            const v = pc[p[0]];
            if (v) root.style.setProperty(p[2], pcVal(p, v));
            else if (p[0] !== 'a1' && p[0] !== 'a2' && !(p[0] === 'bg' && /^#[0-9a-f]{6}$/i.test(cfg.bg || ''))) root.style.removeProperty(p[2]);
        });
        HB.forEach(b => { const el = $(b[0]); if (el) el.style.display = cfg.hideBtn.indexOf(b[0]) >= 0 ? 'none' : ''; });
        HT.forEach(t => {
            const el = root.querySelector('.ja-tab[data-v="' + t[0] + '"]'); if (!el) return;
            const hid = cfg.hideTab.indexOf(t[0]) >= 0; el.style.display = hid ? 'none' : '';
            if (hid && el.classList.contains('on')) { const l = root.querySelector('.ja-tab[data-v="log"]'); if (l) l.click(); }
        });
    }
    const numIn = (el, min, max, def) => { let v = parseInt(el.value); if (isNaN(v)) v = def; v = Math.max(min, Math.min(max, v)); el.value = v; return v; };
    $('ja-s-batch').value = cfg.batch; $('ja-s-rest').value = cfg.rest; $('ja-s-warn').value = cfg.warnMin; $('ja-s-notif').checked = !!cfg.notif; $('ja-s-sound').checked = !!cfg.sound; $('ja-s-wake').checked = !!cfg.wake;
    $('ja-s-batch').onchange = e => { cfg.batch = numIn(e.target, 1, 50, DEF.batch); saveCfg(); };
    $('ja-s-rest').onchange = e => { cfg.rest = numIn(e.target, 5, 600, DEF.rest); saveCfg(); };
    $('ja-s-warn').onchange = e => { cfg.warnMin = numIn(e.target, 5, 10080, DEF.warnMin); saveCfg(); };
    $('ja-s-notif').onchange = e => { cfg.notif = e.target.checked; askPerm(); saveCfg(); };
    $('ja-s-sound').onchange = e => { cfg.sound = e.target.checked; saveCfg(); if (cfg.sound) beep(); };
    $('ja-s-wake').onchange = e => { cfg.wake = e.target.checked; saveCfg(); setWake(cfg.wake, false); };
    $('ja-s-rec').onchange = e => { cfg.recover = e.target.checked; saveCfg(); };
    $('ja-s-early').onchange = e => { cfg.early = e.target.checked; lastPlanSig = ''; saveCfg(); wake = true; refreshRoomsView(); log('Vào phòng sắp tới (chưa đến giờ mở): ' + (cfg.early ? 'BẬT' : 'TẮT'), cfg.early ? 'ok' : 'warn'); };
    root.querySelectorAll('#ja-s-tpos button').forEach(b => b.onclick = () => { cfg.tpos = b.dataset.p; saveCfg(); applyToastStyle(); toast('Vị trí thông báo', 'Thông báo sẽ hiện ở đây.'); });
    ['tbg', 'ttx', 'tac'].forEach(k => { $('ja-' + k).oninput = e => { cfg[k] = e.target.value; applyToastStyle(); }; $('ja-' + k).onchange = saveCfg; });
    root.querySelectorAll('button[data-tr]').forEach(b => b.onclick = () => { cfg[b.dataset.tr] = ''; saveCfg(); applyToastStyle(); });
    $('ja-ttest').onclick = () => { toast('Thông báo thử', 'Đây là mô tả mẫu', 'Nội dung mẫu để xem cỡ chữ, màu và kích thước.'); beep(); };
    $('ja-s-keep').onchange = e => { cfg.keep = e.target.checked; saveCfg(); };
    $('ja-s-excl').onchange = e => {
        cfg.excl = e.target.value.slice(0, 300); exclKw = parseKw(cfg.excl); saveCfg(); flagVer++; wake = true;
        log('Từ khóa bỏ qua: ' + (exclKw.join(', ') || '(trống)'), exclKw.length ? 'warn' : ''); refreshRoomsView();
    };
    $('ja-s-pin').onchange = e => {
        cfg.pin = e.target.value.slice(0, 300); pinKw = parseKw(cfg.pin); saveCfg(); flagVer++;
        log('Từ khóa ưu tiên: ' + (pinKw.join(', ') || '(trống)')); refreshRoomsView();
    };
    const updDry = () => { const b = $('ja-s-dry'); b.innerHTML = fa('eye') + (cfg.dry ? ' Đang bật' : ' Đang tắt'); b.classList.toggle('on', !!cfg.dry); };
    $('ja-s-dry').onclick = () => {
        cfg.dry = !cfg.dry; lastPlanSig = ''; saveCfg(); updDry(); wake = true;
        log(cfg.dry ? 'Chế độ XEM TRƯỚC bật: chỉ liệt kê, KHÔNG vào phòng / xác nhận.' : 'Chế độ xem trước tắt: tool hoạt động bình thường.', cfg.dry ? 'warn' : 'ok');
    };
    $('ja-plan').onclick = () => dryPlan();
    const syncLay = () => root.querySelectorAll('#ja-s-lay button').forEach(b => b.classList.toggle('on', b.dataset.l === cfg.layout));
    root.querySelectorAll('#ja-s-lay button').forEach(b => b.onclick = () => { cfg.layout = b.dataset.l; saveCfg(); applyLook(); syncLay(); });
    root.querySelectorAll('#ja-s-pos button').forEach(b => b.onclick = () => dock(b.dataset.p));
    ACCENTS.forEach((a, i) => {
        const b = document.createElement('button');
        b.title = a[0]; b.style.background = 'linear-gradient(135deg,' + a[1] + ',' + a[2] + ')';
        b.onclick = () => { cfg.accent = i; cfg.custom = false; applyTheme(); saveCfg(); };
        $('ja-sw').appendChild(b);
    });
    root.querySelectorAll('#ja-s-theme button').forEach(b => b.onclick = () => setTheme(b.dataset.t));
    $('ja-c1').oninput = e => { cfg.c1 = e.target.value; cfg.custom = true; applyTheme(); };
    $('ja-c2').oninput = e => { cfg.c2 = e.target.value; cfg.custom = true; cfg.grad = true; applyTheme(); };
    $('ja-c1').onchange = $('ja-c2').onchange = saveCfg;
    $('ja-cuse').onclick = () => { cfg.custom = true; applyTheme(); saveCfg(); };
    $('ja-grad').onclick = () => { cfg.grad = !cfg.grad; applyTheme(); saveCfg(); };
    $('ja-bgc').oninput = e => { cfg.bg = e.target.value; applyTheme(); };
    $('ja-bgc').onchange = saveCfg;
    $('ja-bgr').onclick = () => { cfg.bg = ''; applyTheme(); saveCfg(); };
    const toggleHide = (key, e) => {
        const b = e.target.closest('button[data-k]'); if (!b) return;
        const k = b.dataset.k, a = cfg[key].slice(), i = a.indexOf(k);
        if (i >= 0) a.splice(i, 1); else a.push(k);
        cfg[key] = a; saveCfg(); buildHide(); applyTheme();
    };
    $('ja-hb').onclick = e => toggleHide('hideBtn', e);
    $('ja-ht').onclick = e => toggleHide('hideTab', e);
    buildHide();
    function hexRgb(h) { const v = parseInt(h.slice(1), 16); return [v >> 16 & 255, v >> 8 & 255, v & 255]; }
    function pcVal(p, hex) {
        const c = hexRgb(hex);
        if (p[3] === -1) return 'rgba(' + c.join(',') + ',var(--bga,.85))';
        if (p[3] > 0) return 'rgba(' + c.join(',') + ',' + p[3] + ')';
        return hex;
    }
    applyTheme();

    // ---- tab Màu: chỉnh từng phần, xem trước rồi mới áp dụng ----
    let pd = Object.assign({}, cfg.pc || {});
    const toHex = s => {
        s = String(s || '').trim(); let m = s.match(/^#([0-9a-f]{6})$/i); if (m) return '#' + m[1].toLowerCase();
        m = s.match(/^#([0-9a-f]{3})$/i); if (m) return '#' + m[1].split('').map(c => c + c).join('').toLowerCase();
        m = s.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/); if (m) return '#' + [m[1], m[2], m[3]].map(x => Math.min(255, +x).toString(16).padStart(2, '0')).join('');
        return '#888888';
    };
    function baseCol() {   // màu gốc của giao diện hiện tại (chưa tính phần đã ghi đè)
        const saved = {};
        PARTS.forEach(p => { if (p[0] === 'a1' || p[0] === 'a2' || p[0] === 'bg') return; saved[p[2]] = root.style.getPropertyValue(p[2]); root.style.removeProperty(p[2]); });
        const cs = getComputedStyle(root), o = {};
        PARTS.forEach(p => { if (saved[p[2]] !== undefined) o[p[0]] = toHex(cs.getPropertyValue(p[2])); });
        Object.keys(saved).forEach(k => { if (saved[k]) root.style.setProperty(k, saved[k]); });
        const ac = ACCENTS[cfg.accent] || ACCENTS[0];
        o.a1 = cfg.custom ? cfg.c1 : ac[1];
        o.a2 = cfg.grad ? (cfg.custom ? cfg.c2 : ac[2]) : o.a1;
        o.bg = /^#[0-9a-f]{6}$/i.test(cfg.bg || '') ? cfg.bg : (cfg.theme === 'light' ? '#ffffff' : '#0f111c');
        return o;
    }
    const pdDiff = () => PARTS.filter(p => (pd[p[0]] || '') !== ((cfg.pc || {})[p[0]] || '')).length;
    function pvUpdate() {
        const base = baseCol();
        $('ja-pv').style.cssText = PARTS.map(p => {
            const v = pd[p[0]] || base[p[0]];
            return p[2] + ':' + (p[0] === 'bg' ? v : pcVal(p, v)) + ';';
        }).join('');
        const n = pdDiff(), b = $('ja-capply'); if (b) { b.textContent = n ? 'Áp dụng (' + n + ' thay đổi)' : 'Áp dụng'; b.disabled = !n; b.style.opacity = n ? '' : '.5'; }
        root.querySelectorAll('#ja-color button[data-r]').forEach(x => { x.disabled = !pd[x.dataset.r]; });
    }
    function buildColor() {
        const base = baseCol();
        $('ja-color').innerHTML =
            '<div id="ja-pvw"><div id="ja-pv"><div class="pv-t"><i></i>Xem trước (chưa áp dụng)</div>' +
            '<div class="pv-tabs"><span class="on">Nhật ký</span><span>Phòng</span><span>Cài đặt</span></div>' +
            '<div class="pv-v"><div>12:00 Đang quét danh sách phòng…</div><div style="display:flex;gap:10px;flex-wrap:wrap"><span style="color:var(--ok)">12:01 Đã vào phòng</span><span style="color:var(--warn)">12:02 Sắp hết hạn</span><span style="color:var(--err)">12:03 Lỗi phiên</span></div>' +
            '<div class="pv-card"><b>Bài 5 · Hóa học</b><em>Chữ phụ</em></div></div>' +
            '<div class="pv-b"><span class="m">Bắt đầu</span><span>Phụ</span></div></div></div>' +
            '<div class="ja-seg ja-bt"><button id="ja-capply" class="on">Áp dụng</button><button id="ja-cundo">Hoàn tác</button><button id="ja-cdef" class="dg">Về mặc định hết</button></div>' +
            '<div id="ja-cgrid">' + PARTS.map(p => '<div class="ja-row"><label>' + esc(p[1]) + '</label><span class="ja-cr"><input type="color" data-k="' + p[0] + '" value="' + (pd[p[0]] || base[p[0]]) + '"><button data-r="' + p[0] + '" title="Về màu mặc định của phần này">↺</button></span></div>').join('') + '</div>' +
            '<div class="ja-row"><label style="color:var(--mu)">Chọn màu để xem ở khung trên; bấm Áp dụng thì bảng thật mới đổi. Màu chủ đạo có sẵn và màu tùy chỉnh ở tab Cài đặt vẫn dùng được, phần chỉnh riêng ở đây sẽ ưu tiên hơn.</label></div>';
        pvUpdate();
    }
    $('ja-color').addEventListener('input', e => {
        const k = e.target.dataset && e.target.dataset.k; if (!k) return;
        pd[k] = e.target.value.toLowerCase(); pvUpdate();
    });
    $('ja-color').addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.id === 'ja-capply') { cfg.pc = Object.assign({}, pd); saveCfg(); applyTheme(); pvUpdate(); log('Đã áp dụng màu tùy chỉnh.', 'ok'); }
        else if (b.id === 'ja-cundo') { pd = Object.assign({}, cfg.pc || {}); buildColor(); }
        else if (b.id === 'ja-cdef') { pd = {}; buildColor(); }
        else if (b.dataset.r) {
            delete pd[b.dataset.r];
            const inp = root.querySelector('#ja-color input[data-k="' + b.dataset.r + '"]'); if (inp) inp.value = baseCol()[b.dataset.r];
            pvUpdate();
        }
    });

    function applyLayout() {
        root.classList.toggle('mob', cfg.layout === 'mob' || (cfg.layout !== 'pc' && innerWidth <= 640));
    }
    function applyLook() {
        root.style.setProperty('--fz', cfg.fz); root.style.setProperty('--bga', cfg.alpha);
        root.style.setProperty('--w', cfg.w + 'px'); root.style.setProperty('--vh', cfg.h + 'px');
        applyLayout();
        const wEff = root.classList.contains('full') ? innerWidth : root.classList.contains('mob') ? Math.min(cfg.w, innerWidth - 16) : cfg.w;
        root.classList.toggle('tl-on', cfg.tabLbl === 1 || (cfg.tabLbl !== 2 && wEff >= 440));
        if (root.classList.contains('full')) fitFull();
    }
    const RANGES = [
        ['ja-s-fz', 'fz', 'ja-v-fz', v => Math.round(v * 100) + '%'], ['ja-s-al', 'alpha', 'ja-v-al', v => Math.round(v * 100) + '%'],
        ['ja-s-ang', 'ang', 'ja-v-ang', v => v + '°'], ['ja-s-rad', 'rad', 'ja-v-rad', v => v + 'px'],
        ['ja-s-h', 'h', 'ja-v-h', v => v + 'px'], ['ja-s-w', 'w', 'ja-v-w', v => v + 'px'],
        ['ja-s-tw', 'tw', 'ja-v-tw', v => v + 'px'], ['ja-s-tlen', 'tlen', 'ja-v-tlen', v => v + 'px'],
        ['ja-s-glb', 'glb', 'ja-v-glb', v => v + 'px'], ['ja-s-gls', 'gls', 'ja-v-gls', v => v + '%'], ['ja-s-sm', 'sm', 'ja-v-sm', v => v + '%'],
        ['ja-e-alpha', 'e_alpha', 'ja-v-ealpha', v => Math.round(v * 100) + '%'], ['ja-e-rad', 'e_rad', 'ja-v-erad', v => v + 'px'], ['ja-e-lw', 'e_lw', 'ja-v-elw', v => v + 'px'],
        ['ja-e-fz', 'e_fz', 'ja-v-efz', v => Math.round(v * 100) + '%'], ['ja-e-rbs', 'e_rbs', 'ja-v-erbs', v => v], ['ja-s-tx', 'tx', 'ja-v-tx', v => v + 'px'], ['ja-s-ty', 'ty', 'ja-v-ty', v => v + 'px'], ['ja-s-tfz', 'tfz', 'ja-v-tfz', v => Math.round(v * 100) + '%'], ['ja-s-tdur', 'tdur', 'ja-v-tdur', v => v + ' giây'],
        ['ja-s-tal', 'tal', 'ja-v-tal', v => Math.round(v * 100) + '%'], ['ja-s-tao', 'tao', 'ja-v-tao', v => Math.round(v * 100) + '%'], ['ja-s-trad', 'trad', 'ja-v-trad', v => v + 'px']
    ];
    function syncSettingsUI() {
        $('ja-s-batch').value = cfg.batch; $('ja-s-rest').value = cfg.rest; $('ja-s-warn').value = cfg.warnMin;
        $('ja-s-notif').checked = !!cfg.notif; $('ja-s-sound').checked = !!cfg.sound; $('ja-s-wake').checked = !!cfg.wake;
        $('ja-s-rec').checked = !!cfg.recover; $('ja-s-keep').checked = !!cfg.keep; $('ja-s-early').checked = !!cfg.early; $('ja-s-dig').checked = !!cfg.digest;
        $('ja-s-excl').value = cfg.excl || ''; $('ja-s-pin').value = cfg.pin || '';
        exclKw = parseKw(cfg.excl); pinKw = parseKw(cfg.pin); flagVer++;
        RANGES.forEach(r => { $(r[0]).value = cfg[r[1]]; $(r[2]).textContent = r[3](cfg[r[1]]); });
        updDry(); syncLay();
        buildHide(); applyTheme(); miscSyncUI(); espSyncUI(); loginSyncUI();
        pd = Object.assign({}, cfg.pc || {}); buildColor();
    }
    RANGES.forEach(r => {
        const el = $(r[0]);
        el.oninput = () => { cfg[r[1]] = parseFloat(el.value); $(r[2]).textContent = r[3](cfg[r[1]]); applyLook(); applyTheme(); };
        el.onchange = saveCfg;
    });

    // ---- ô nhập số cạnh mỗi slider + ô nhập mã màu cạnh mỗi bảng chọn màu (tự áp dụng cả phần được tạo sau) ----
    const nativeVal = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    function hookValue(el, fn) {
        Object.defineProperty(el, 'value', { configurable: true, get() { return nativeVal.get.call(this); }, set(v) { nativeVal.set.call(this, v); fn(); } });
    }
    function enhanceInputs() {
        root.querySelectorAll('input[type=range]:not([data-eb])').forEach(sl => {
            sl.dataset.eb = '1';
            const mn = parseFloat(sl.min), mx = parseFloat(sl.max), sc = mx <= 2 ? 100 : 1; // slider dạng 0–1 hiện theo %
            sl.step = sc === 100 ? '0.01' : '1';
            const lo = Math.round(mn * sc), hi = Math.round(mx * sc);
            const box = document.createElement('input');
            box.type = 'number'; box.className = 'ja-nb'; box.min = lo; box.max = hi; box.step = '1'; box.setAttribute('inputmode', 'decimal');
            box.title = 'Nhập giá trị (' + lo + ' – ' + hi + (sc === 100 ? ' %' : '') + ')';
            const wrap = document.createElement('span'); wrap.className = 'ja-rb';
            sl.parentNode.insertBefore(wrap, sl); wrap.appendChild(sl); wrap.appendChild(box);
            const fmt = () => Math.round(parseFloat(sl.value) * sc * 100) / 100;
            const show = () => { if (document.activeElement !== box) box.value = fmt(); };
            const fire = t => sl.dispatchEvent(new Event(t, { bubbles: true }));
            const apply = commit => {
                let v = parseFloat(box.value);
                if (!isFinite(v)) { if (commit) box.value = fmt(); return; }
                if (!commit && (v < lo || v > hi)) return; // đang gõ dở thì chưa áp dụng
                v = Math.max(lo, Math.min(hi, v));
                sl.value = v / sc; fire('input');
                if (commit) { fire('change'); box.value = fmt(); }
            };
            box.addEventListener('input', () => apply(false));
            box.addEventListener('change', () => apply(true));
            box.addEventListener('keydown', e => { if (e.key === 'Enter') box.blur(); });
            sl.addEventListener('input', show);
            hookValue(sl, show); show();
        });
        root.querySelectorAll('input[type=color]:not([data-eb])').forEach(ci => {
            ci.dataset.eb = '1';
            const box = document.createElement('input');
            box.type = 'text'; box.className = 'ja-hb'; box.maxLength = 7; box.spellcheck = false; box.placeholder = '#rrggbb'; box.title = 'Nhập mã màu hex';
            ci.insertAdjacentElement('afterend', box);
            const ok = v => /^#[0-9a-f]{6}$/i.test(v);
            const norm = () => { let v = box.value.trim(); if (v && v[0] !== '#') v = '#' + v; return v; };
            const show = () => { if (document.activeElement !== box) box.value = ci.value; };
            box.addEventListener('input', () => { const v = norm(); if (ok(v)) { ci.value = v.toLowerCase(); ci.dispatchEvent(new Event('input', { bubbles: true })); } });
            box.addEventListener('change', () => { const v = norm(); if (ok(v)) { ci.value = v.toLowerCase(); ci.dispatchEvent(new Event('input', { bubbles: true })); ci.dispatchEvent(new Event('change', { bubbles: true })); } box.value = ci.value; });
            box.addEventListener('keydown', e => { if (e.key === 'Enter') box.blur(); });
            ci.addEventListener('input', show); ci.addEventListener('change', show);
            hookValue(ci, show); show();
        });
    }
    enhanceInputs();
    new MutationObserver(enhanceInputs).observe(root, { childList: true, subtree: true });

    // sao lưu / khôi phục
    $('ja-exp').onclick = () => {
        persistAll();
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'JoinAllLop', v: 2, cfg: cfg, stats: st, done: doneStore, flags: flags }, null, 1)], { type: 'application/json' }));
        a.download = 'joinall_backup_' + dayKey() + '.json';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        log('Đã xuất sao lưu (cài đặt, thống kê, phòng đã xong).', 'ok');
    };
    function importData(text) {
        let o;
        try { o = JSON.parse(text); } catch (e) { log('File không phải JSON hợp lệ.', 'err'); return; }
        if (!o || o.app !== 'JoinAllLop') { log('File không đúng định dạng sao lưu của script.', 'err'); return; }
        let nd = 0, ns = 0;
        if (o.cfg) { Object.assign(cfg, sanitizeCfg(o.cfg)); saveCfg(); }
        if (o.stats && o.stats.days && typeof o.stats.days === 'object') {
            Object.keys(o.stats.days).slice(0, 400).forEach(k => {
                const v = o.stats.days[k];
                if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || !Array.isArray(v)) return;
                const c = Number(v[0]), sec = Number(v[1]);
                if (!isFinite(c) || !isFinite(sec) || c < 0 || sec < 0) return;
                const cur = dayRec(k);
                cur[0] = Math.max(cur[0], Math.min(100000, Math.round(c))); cur[1] = Math.max(cur[1], Math.min(86400, sec));
                if (v[2] && typeof v[2] === 'object' && !Array.isArray(v[2])) {
                    const mr = monRec(k);
                    Object.keys(v[2]).slice(0, 60).forEach(m => {
                        const n = Number(v[2][m]);
                        if (m.length <= 60 && isFinite(n) && n >= 0) mr[m] = Math.max(Number(mr[m]) || 0, Math.min(100000, Math.round(n)));
                    });
                }
                ns++;
            });
        }
        if (o.done && typeof o.done === 'object') {
            Object.keys(o.done).slice(0, 5000).forEach(id => {
                const v = o.done[id];
                if (!/^[\w-]{1,40}$/.test(id) || !Array.isArray(v) || KINDS.indexOf(v[0]) < 0 || !isFinite(Number(v[1]))) return;
                doneStore[id] = [v[0], Number(v[1])]; restored.set(id, v[0]); nd++;
            });
        }
        if (o.flags && typeof o.flags === 'object') {
            ['ign', 'pin'].forEach(t => {
                const f = o.flags[t]; if (!f || typeof f !== 'object') return;
                Object.keys(f).slice(0, 3000).forEach(id => { if (/^[\w-]{1,40}$/.test(id) && (f[id] === 0 || f[id] === 1)) flags[t][id] = f[id]; });
            });
        }
        persistAll(); syncSettingsUI(); applyLook(); setMin(cfg.min, true); setWake(cfg.wake, true);
        renderStatsTab(); refreshRoomsView();
        log('Đã nhập sao lưu: ' + ns + ' ngày thống kê, ' + nd + ' phòng. Bấm làm mới để áp dụng trạng thái phòng.', 'ok');
    }
    $('ja-imp').onclick = () => $('ja-file').click();
    $('ja-file').onchange = e => {
        const f = e.target.files[0]; e.target.value = '';
        if (!f) return;
        if (f.size > 2e6) { log('File quá lớn (giới hạn 2MB).', 'err'); return; }
        const rd = new FileReader();
        rd.onload = () => importData(String(rd.result));
        rd.readAsText(f);
    };
    $('ja-rst').onclick = () => {
        if (!window.confirm('Xóa toàn bộ thống kê, trạng thái phòng, cờ bỏ qua/ghim và nhật ký đã lưu trên máy này?')) return;
        st.days = {}; Object.keys(doneStore).forEach(k => delete doneStore[k]);
        restored.clear(); done.clear(); failed.clear();
        flags.ign = {}; flags.pin = {}; flagVer++; tl.length = 0; snap = {}; tlDirty = true; snapDirty = true; logStore.length = 0; logBox.innerHTML = ''; logDirty = true; lastStatHtml = '';
        persistAll(); log('Đã xóa dữ liệu đã lưu.', 'warn'); renderStatsTab(); refreshRoomsView();
    };
    $('ja-rall').onclick = () => {
        if (!window.confirm('Đặt lại TẤT CẢ cài đặt (giao diện, màu, kích thước, vị trí, từ khóa, tùy chọn…) về mặc định? Thống kê, phòng đã xong, nhật ký và API key được giữ nguyên.')) return;
        Object.assign(cfg, DEF, { hideBtn: [], hideTab: [], pc: {} });
        exclKw = parseKw(cfg.excl); pinKw = parseKw(cfg.pin); lastPlanSig = '';
        saveCfg(); try { localStorage.removeItem('ja-pos'); localStorage.removeItem('ja-szmute'); } catch (e) { }
        if (root.classList.contains('full')) setFull(false);
        root.style.left = ''; root.style.top = ''; root.style.right = '';
        syncSettingsUI(); applyLook(); setMin(false, true); setWake(false, true); wake = true; refreshRoomsView();
        log('Đã đặt lại tất cả cài đặt về mặc định.', 'ok');
    };

    // ================= độ mượt + kính =================
    function smk() { return (cfg.sm == null ? 100 : cfg.sm) / 100; }
    function popRoot() { const k = smk(); if (!k || !root.animate) return; try { root.animate([{ transform: 'scale(.97)', opacity: .75 }, { transform: 'none', opacity: 1 }], { duration: 260 * k, easing: 'cubic-bezier(.2,.9,.3,1.2)' }); } catch (e) { } }
    function smoothIn(el) { const k = smk(); if (!k || !el.animate) return; try { el.animate([{ opacity: 0, transform: 'translateY(-10px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 340 * k, easing: 'cubic-bezier(.2,.9,.3,1.2)' }); } catch (e) { } }
    function smoothOut(el, cb) {
        const k = smk(); let fin = false; const go = () => { if (fin) return; fin = true; try { cb(); } finally { try { a && a.cancel(); } catch (e) { } } };
        let a = null;
        if (!k || !el.animate) { go(); return; }
        try { a = el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-10px) scale(.96)' }], { duration: 240 * k, easing: 'ease-in', fill: 'forwards' }); a.onfinish = go; setTimeout(go, 240 * k + 120); } catch (e) { go(); }
    }
    let rootBusy = false;
    function toggleRoot() {
        if (rootBusy) return;
        if (root.style.display === 'none') { root.style.display = ''; smoothIn(root); }
        else { rootBusy = true; smoothOut(root, () => { root.style.display = 'none'; rootBusy = false; }); }
    }
    function miscSyncUI() { $('ja-s-gl').checked = !!cfg.gl; $('ja-s-glt').checked = !!cfg.glt; }
    $('ja-s-gl').onchange = e => { cfg.gl = e.target.checked; saveCfg(); applyTheme(); };
    $('ja-s-glt').onchange = e => { cfg.glt = e.target.checked; saveCfg(); applyTheme(); };

    // ================= ESP: lớp phủ chỉ dẫn vị trí các phòng =================
    const E_FEATS = [['e_line', 'Line'], ['e_box', 'Box'], ['e_dot', 'Chấm'], ['e_name', 'Tên'], ['e_info', 'Lớp · môn'], ['e_dist', 'Distance'], ['e_bar', 'Time bar'], ['e_stat', 'Trạng thái'], ['e_cnt', 'Count'], ['e_arrow', 'Mũi tên viền'], ['e_radar', 'Radar'], ['e_glow', 'Glow']];
    const E_SEGS = [['ja-e-scope', 'e_scope'], ['ja-e-anchor', 'e_anchor'], ['ja-e-bstyle', 'e_bstyle'], ['ja-e-lorg', 'e_lorg'], ['ja-e-dunit', 'e_dunit']];
    const E_COLS = [['ja-e-ca', 'e_ca'], ['ja-e-cu', 'e_cu'], ['ja-e-cd', 'e_cd'], ['ja-e-cx', 'e_cx']];
    const eCv = document.createElement('canvas'); eCv.id = 'ja-espcv'; eCv.style.display = 'none'; document.body.appendChild(eCv);
    const eCx = eCv.getContext('2d');
    let eRaf = 0, eLast = 0, eDomAt = 0, eSel = new Set(cfg.e_sel || []), eListSig = '';
    const eMouse = { x: innerWidth / 2, y: innerHeight / 2 }, eDom = new Map(), eSt = new Map();
    const eMove = ev => { eMouse.x = ev.clientX; eMouse.y = ev.clientY; };
    window.addEventListener('pointermove', eMove, { passive: true });
    $('ja-e-feat').innerHTML = E_FEATS.map(f => '<button data-k="' + f[0] + '">' + f[1] + '</button>').join('');

    function espResize() {
        const d = Math.min(2, window.devicePixelRatio || 1);
        eCv.width = Math.round(innerWidth * d); eCv.height = Math.round(innerHeight * d);
        eCv.style.width = innerWidth + 'px'; eCv.style.height = innerHeight + 'px';
        eCx.setTransform(d, 0, 0, d, 0, 0);
    }
    window.addEventListener('resize', espResize);
    function espStart() { if (eRaf) return; espResize(); eCv.style.display = ''; eLast = 0; eRaf = requestAnimationFrame(espFrame); espIndexDom(true); }
    function espStop() { if (eRaf) cancelAnimationFrame(eRaf); eRaf = 0; eCv.style.display = 'none'; eCx.clearRect(0, 0, eCv.width, eCv.height); }
    const eIv = setInterval(() => {
        if ($('ja-esp').style.display === 'none') return;
        const sig = (lastRooms ? lastRooms.at : 0) + '|' + done.size + '|' + cfg.e_foc; if (sig !== eListSig) espRenderList();
    }, 2000);
    function espDestroy() { espStop(); clearInterval(eIv); window.removeEventListener('pointermove', eMove); window.removeEventListener('resize', espResize); eCv.remove(); }

    function espSyncSegs() {
        E_SEGS.forEach(sg => $(sg[0]).querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === cfg[sg[1]])));
        $('ja-e-feat').querySelectorAll('button').forEach(b => b.classList.toggle('on', !!cfg[b.dataset.k]));
    }
    function espSyncUI() {
        $('ja-e-on').checked = !!cfg.e_on; $('ja-e-todo').checked = !!cfg.e_todo; $('ja-e-foconly').checked = !!cfg.e_foconly;
        $('ja-e-bystate').checked = !!cfg.e_bystate; $('ja-e-rb').checked = !!cfg.e_rb;
        E_COLS.forEach(c => { $(c[0]).value = cfg[c[1]]; });
        eSel = new Set(cfg.e_sel || []);
        espSyncSegs(); espRenderList(); eDom.clear();
        if (cfg.e_on) espStart(); else espStop();
    }
    $('ja-e-on').onchange = e => { cfg.e_on = e.target.checked; saveCfg(); if (cfg.e_on) espStart(); else espStop(); };
    [['ja-e-todo', 'e_todo'], ['ja-e-foconly', 'e_foconly'], ['ja-e-bystate', 'e_bystate'], ['ja-e-rb', 'e_rb']].forEach(c => { $(c[0]).onchange = e => { cfg[c[1]] = e.target.checked; saveCfg(); }; });
    E_SEGS.forEach(sg => $(sg[0]).querySelectorAll('button').forEach(b => b.onclick = () => {
        cfg[sg[1]] = b.dataset.v; saveCfg(); espSyncSegs();
        if (sg[1] === 'e_scope') espRenderList(); if (sg[1] === 'e_anchor') espIndexDom(true);
    }));
    $('ja-e-feat').onclick = ev => { const b = ev.target.closest('button[data-k]'); if (!b) return; cfg[b.dataset.k] = !cfg[b.dataset.k]; saveCfg(); b.classList.toggle('on', !!cfg[b.dataset.k]); };
    E_COLS.forEach(c => { const el = $(c[0]); el.oninput = e => { cfg[c[1]] = e.target.value; }; el.onchange = saveCfg; });

    function espRooms() {
        const all = lastRooms ? lastRooms.rooms : [];
        if (cfg.e_foc && cfg.e_foconly) return all.filter(r => String(r.BaiHocLopID) === cfg.e_foc);
        let arr = all;
        if (cfg.e_todo) arr = arr.filter(r => !done.has(r.BaiHocLopID) && !isIgnored(r));
        if (cfg.e_scope === 'pick') arr = arr.filter(r => eSel.has(String(r.BaiHocLopID)));
        return arr;
    }
    // tìm phần tử của từng bài trên trang (theo id trong link, hoặc theo chữ tên bài)
    function espIndexDom(force) {
        const t = performance.now();
        if (!force && t - eDomAt < 2500) return; eDomAt = t;
        if (cfg.e_anchor === 'radar') { eDom.clear(); return; }
        const rooms = lastRooms ? lastRooms.rooms : []; if (!rooms.length) return;
        const exact = new Map(), list = [];
        try {
            const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
            let n, c = 0;
            while ((n = w.nextNode()) && c < 8000) {
                const v = n.nodeValue; if (!v || v.length < 3) continue;
                const pe = n.parentElement; if (!pe || pe.closest('#ja-root,#ja-tc,#ja-espcv,script,style,noscript')) continue;
                c++; const tx = norm(v.trim()); if (tx.length >= 3 && tx.length <= 240) { exact.set(tx, pe); list.push([tx, pe]); }
            }
        } catch (e) { }
        eDom.clear();
        rooms.slice(0, 300).forEach(r => {
            const id = String(r.BaiHocLopID); let el = null;
            try { if (/^[\w-]{1,64}$/.test(id)) { el = document.querySelector('[href*="' + id + '"],[data-id="' + id + '"]'); if (el && el.closest('#ja-root,#ja-tc')) el = null; } } catch (e) { }
            if (!el) {
                const key = norm(String(r.TenBaiHoc || '').trim());
                if (key.length >= 3) { el = exact.get(key) || null; if (!el && list.length <= 3000) { const hit = list.find(x => x[0].indexOf(key) >= 0); if (hit) el = hit[1]; } }
            }
            if (el) {
                const bx = el.closest('tr,li,a,button,[class*="card"],[class*="item"],[class*="row"]');
                if (bx && !bx.closest('#ja-root')) { const b = bx.getBoundingClientRect(); if (b.height < innerHeight * 0.6 && b.width < innerWidth * 0.95) el = bx; }
                eDom.set(id, el);
            }
        });
    }
    function eCol(it, t) {
        if (cfg.e_rb) return 'hsl(' + (((t / 1000) * cfg.e_rbs * 3.6 + it.i * 24) % 360) + ',100%,60%)';
        if (!cfg.e_bystate) return cfg.e_ca;
        if (done.has(it.r.BaiHocLopID)) return cfg.e_cd;
        if (it.left <= 0 || it.stl === 'chưa mở') return cfg.e_cx;
        return it.left < 3600000 ? cfg.e_cu : cfg.e_ca;
    }
    function ePath(x, y, w, h, r) {
        r = Math.max(0, Math.min(r, w / 2, h / 2)); const c = eCx;
        c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    }
    function eCorner(x, y, w, h, r) {
        const c = eCx, L = Math.max(8, Math.min(w, h) * 0.28); r = Math.min(r, L - 2);
        const k = (px, py, dx, dy) => { c.beginPath(); c.moveTo(px, py + dy * L); c.lineTo(px, py + dy * r); c.quadraticCurveTo(px, py, px + dx * r, py); c.lineTo(px + dx * L, py); c.stroke(); };
        k(x, y, 1, 1); k(x + w, y, -1, 1); k(x, y + h, 1, -1); k(x + w, y + h, -1, -1);
    }
    function e3d(x, y, w, h) {
        const c = eCx, d = Math.min(w, h) * 0.22, fx = x, fy = y + d, fw = w - d, fh = h - d, bx = x + d, by = y;
        c.strokeRect(fx, fy, fw, fh); c.strokeRect(bx, by, fw, fh);
        c.beginPath(); [[fx, fy, bx, by], [fx + fw, fy, bx + fw, by], [fx, fy + fh, bx, by + fh], [fx + fw, fy + fh, bx + fw, by + fh]].forEach(l => { c.moveTo(l[0], l[1]); c.lineTo(l[2], l[3]); }); c.stroke();
    }
    function eTxt(str, x, y, size, col, align, bold) {
        const c = eCx; c.font = (bold ? '700 ' : '500 ') + Math.round(size) + 'px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
        c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 3; c.strokeStyle = 'rgba(0,0,0,.78)'; c.strokeText(str, x, y); c.fillStyle = col; c.fillText(str, x, y);
    }
    const eCut = (s2, n) => { s2 = String(s2 == null ? '' : s2); return s2.length > n ? s2.slice(0, n - 1) + '…' : s2; };
    function eDraw(it, t, org, W, H) {
        const c = eCx, p = it.p, col = eCol(it, t), fz = cfg.e_fz, lw = cfg.e_lw, foc = it.foc;
        const cx = p.x + p.w / 2, cy = p.y + p.h / 2;
        c.save();
        c.globalAlpha = cfg.e_alpha * (cfg.e_foc && !foc ? 0.55 : 1);
        c.strokeStyle = col; c.fillStyle = col; c.lineWidth = foc ? lw + 1.5 : lw; c.lineJoin = 'round'; c.lineCap = 'round';
        if (cx < 0 || cx > W || cy < 0 || cy > H) {
            if (cfg.e_arrow) {
                const ang = Math.atan2(cy - H / 2, cx - W / 2), m = 30, ex = Math.max(m, Math.min(W - m, cx)), ey = Math.max(m, Math.min(H - m, cy));
                c.save(); c.translate(ex, ey); c.rotate(ang); c.beginPath(); c.moveTo(15, 0); c.lineTo(-9, -10); c.lineTo(-4, 0); c.lineTo(-9, 10); c.closePath(); c.fill(); c.restore();
                if (cfg.e_name) eTxt(eCut(it.r.TenBaiHoc, 22), ex, ey + (ey > H / 2 ? -22 : 22), 11 * fz, col, ex < 90 ? 'left' : ex > W - 90 ? 'right' : 'center', true);
            }
            c.restore(); return;
        }
        if (cfg.e_glow || foc) { c.shadowColor = col; c.shadowBlur = foc ? 20 : 11; }
        if (cfg.e_line) { const ey = org.y <= cy ? p.y : p.y + p.h; c.beginPath(); c.moveTo(org.x, org.y); c.lineTo(cx, ey); c.stroke(); }
        if (cfg.e_box) {
            const st = cfg.e_bstyle;
            if (st === 'corner') eCorner(p.x, p.y, p.w, p.h, cfg.e_rad);
            else if (st === '3d') e3d(p.x, p.y, p.w, p.h);
            else { ePath(p.x, p.y, p.w, p.h, cfg.e_rad); if (st === 'fill') { c.save(); c.globalAlpha *= 0.18; c.fill(); c.restore(); } c.stroke(); }
        }
        if (cfg.e_dot) { c.beginPath(); c.arc(cx, p.y + Math.min(10, p.h / 4), 2.5 + lw, 0, 6.2832); c.fill(); }
        c.shadowBlur = 0;
        if (foc) { // vòng sóng định vị
            const ph = ((t / 1000) * 0.9) % 1, rad = Math.max(p.w, p.h) / 2 + 6 + ph * 46;
            c.save(); c.globalAlpha = cfg.e_alpha * (1 - ph) * 0.7; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, rad, 0, 6.2832); c.stroke(); c.restore();
        }
        if (cfg.e_bar) {
            const bx = p.x - lw - 8, bw = 4, fr = it.fr;
            c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(bx, p.y, bw, p.h);
            c.fillStyle = 'hsl(' + Math.round(fr * 120) + ',90%,50%)'; c.fillRect(bx, p.y + p.h * (1 - fr), bw, p.h * fr);
            c.lineWidth = 1; c.strokeStyle = col; c.strokeRect(bx - 0.5, p.y - 0.5, bw + 1, p.h + 1);
        }
        let ty = p.y - 8 * fz;
        if (cfg.e_name) { eTxt(eCut(it.r.TenBaiHoc, 28), cx, ty, 12 * fz, col, 'center', true); ty -= 13 * fz; }
        if (cfg.e_info) { eTxt(eCut((it.r.TenLop || '') + ' · ' + (it.r.TenMonHoc || ''), 34), cx, ty, 10 * fz, 'rgba(255,255,255,.88)', 'center', false); ty -= 12 * fz; }
        if (foc) eTxt('◎ ĐỊNH VỊ', cx, ty, 10.5 * fz, col, 'center', true);
        let by2 = p.y + p.h + 9 * fz;
        if (cfg.e_dist) {
            const d = cfg.e_dunit === 'px' ? Math.round(Math.hypot(cx - org.x, cy - org.y)) + ' px' : (it.left === Infinity ? 'không hạn' : fmtLeft(it.left));
            eTxt(d, cx, by2, 11 * fz, col, 'center', true); by2 += 14 * fz;
        }
        if (cfg.e_stat) {
            const lab = it.stl || '', w2 = lab.length * 6 * fz + 14; c.font = '600 ' + Math.round(9.5 * fz) + 'px system-ui,sans-serif';
            ePath(cx - w2 / 2, by2 - 7 * fz, w2, 14 * fz, 7 * fz); c.save(); c.globalAlpha *= 0.35; c.fillStyle = '#000'; c.fill(); c.restore(); c.lineWidth = 1; c.stroke();
            eTxt(lab, cx, by2, 9.5 * fz, col, 'center', false);
        }
        c.restore();
    }
    function eRadar(items, t, H) {
        const c = eCx, R = 60 * cfg.e_fz, cx = 14 + R, cy = H - 14 - R;
        const col = cfg.e_rb ? 'hsl(' + (((t / 1000) * cfg.e_rbs * 3.6) % 360) + ',100%,60%)' : cfg.e_ca;
        c.save(); c.globalAlpha = cfg.e_alpha;
        c.beginPath(); c.arc(cx, cy, R, 0, 6.2832); c.fillStyle = 'rgba(0,0,0,.42)'; c.fill(); c.strokeStyle = col; c.lineWidth = 1.5; c.stroke();
        c.lineWidth = 1; c.globalAlpha = cfg.e_alpha * 0.4;
        [0.33, 0.66].forEach(f => { c.beginPath(); c.arc(cx, cy, R * f, 0, 6.2832); c.stroke(); });
        c.beginPath(); c.moveTo(cx - R, cy); c.lineTo(cx + R, cy); c.moveTo(cx, cy - R); c.lineTo(cx, cy + R); c.stroke();
        const sw = ((t / 1000) * 1.6) % 6.2832; c.globalAlpha = cfg.e_alpha * 0.28; c.fillStyle = col;
        c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R, sw - 0.55, sw); c.closePath(); c.fill();
        c.globalAlpha = cfg.e_alpha;
        items.forEach(it => {
            const rr = it.u * R * 0.92, x = cx + Math.sin(it.a) * rr, y = cy - Math.cos(it.a) * rr;
            c.fillStyle = eCol(it, t); c.beginPath(); c.arc(x, y, it.foc ? 4 + Math.sin(t / 150) * 1.5 : 2.6, 0, 6.2832); c.fill();
        });
        c.fillStyle = col; c.beginPath(); c.arc(cx, cy, 2.4, 0, 6.2832); c.fill();
        c.restore();
    }
    function eHud(items, t, W) {
        const c = eCx, n = items.length, todo = items.filter(it => !done.has(it.r.BaiHocLopID)).length, urg = items.filter(it => !done.has(it.r.BaiHocLopID) && it.left > 0 && it.left < 3600000).length;
        const str = 'ESP · ' + n + ' phòng · ' + todo + ' chưa xong · ' + urg + ' sắp hết hạn', fs = 11.5 * cfg.e_fz;
        const col = cfg.e_rb ? 'hsl(' + (((t / 1000) * cfg.e_rbs * 3.6) % 360) + ',100%,60%)' : cfg.e_ca;
        c.save(); c.font = '700 ' + Math.round(fs) + 'px system-ui,sans-serif'; const w = c.measureText(str).width + 24;
        c.globalAlpha = cfg.e_alpha; ePath(W / 2 - w / 2, 8, w, fs + 12, (fs + 12) / 2); c.fillStyle = 'rgba(0,0,0,.5)'; c.fill(); c.strokeStyle = col; c.lineWidth = 1.2; c.stroke();
        eTxt(str, W / 2, 8 + (fs + 12) / 2, fs, col, 'center', true); c.restore();
    }
    function espFrame(ts) {
        eRaf = requestAnimationFrame(espFrame);
        const W = innerWidth, H = innerHeight, c = eCx;
        const dt = eLast ? Math.min(0.1, (ts - eLast) / 1000) : 0.016; eLast = ts;
        c.clearRect(0, 0, W, H);
        if (document.hidden || !lastRooms) return;
        espIndexDom(false);
        const now = srvNow(), sm = smk(), k = sm <= 0 ? 1 : 1 - Math.exp(-dt / (0.08 * sm)), t = performance.now(), nowD = new Date(now);
        const org = cfg.e_lorg === 'c' ? { x: W / 2, y: H / 2 } : cfg.e_lorg === 't' ? { x: W / 2, y: 0 } : cfg.e_lorg === 'm' ? { x: eMouse.x, y: eMouse.y } : { x: W / 2, y: H };
        const items = [];
        espRooms().slice(0, 150).forEach(r => {
            const id = String(r.BaiHocLopID), end = endMs(r), left = end === Infinity ? Infinity : end - now;
            let rc = null;
            if (cfg.e_anchor !== 'radar') { const el = eDom.get(id); if (el && el.isConnected) { const b = el.getBoundingClientRect(); if (b.width > 2 && b.height > 2) rc = b; } }
            if (!rc && cfg.e_anchor === 'page') return;
            const st0 = r.ThoiGianBatDau ? toDate(r.ThoiGianBatDau).getTime() : 0;
            let fr = end === Infinity ? 1 : (st0 && end > st0 ? (end - now) / (end - st0) : left / (7 * 864e5));
            fr = done.has(r.BaiHocLopID) ? 1 : Math.max(0, Math.min(1, fr));
            items.push({ r, id, end, left, rc, fr, foc: id === cfg.e_foc, stl: roomStatus(r, nowD)[0] });
        });
        const ord = items.slice().sort((a, b) => (a.left === b.left ? 0 : a.left < b.left ? -1 : 1));
        ord.forEach((it, j) => {
            it.a = ord.length === 1 ? 0 : (-65 + 130 * j / (ord.length - 1)) * Math.PI / 180;
            const hrs = it.left === Infinity ? 336 : Math.max(0, it.left / 3.6e6);
            it.u = Math.min(1, Math.log1p(hrs) / Math.log1p(336)); it.s = 1 - 0.55 * it.u;
        });
        items.forEach((it, i) => {
            it.i = i; let tx, ty, tw, th;
            if (it.rc) { tx = it.rc.left; ty = it.rc.top; tw = it.rc.width; th = it.rc.height; }
            else {
                tw = Math.max(34, 62 * it.s * cfg.e_fz); th = tw * 1.55;
                const R = H * 0.74 * (0.1 + 0.9 * it.u); let vx = W / 2 + Math.sin(it.a) * R * 1.25; const vy = H - 34 - Math.cos(it.a) * R;
                vx = Math.max(tw / 2 + 8, Math.min(W - tw / 2 - 8, vx)); tx = vx - tw / 2; ty = Math.max(54, vy - th);
            }
            let p = eSt.get(it.id);
            if (!p) { p = { x: tx, y: ty, w: tw, h: th }; eSt.set(it.id, p); }
            else if (it.rc) { p.x = tx; p.y = ty; p.w = tw; p.h = th; }
            else { p.x += (tx - p.x) * k; p.y += (ty - p.y) * k; p.w += (tw - p.w) * k; p.h += (th - p.h) * k; }
            it.p = p;
        });
        for (let j = ord.length - 1; j >= 0; j--) if (!ord[j].foc) eDraw(ord[j], t, org, W, H);
        ord.forEach(it => { if (it.foc) eDraw(it, t, org, W, H); });
        if (cfg.e_cnt) eHud(items, t, W);
        if (cfg.e_radar) eRadar(items, t, H);
    }

    // ----- danh sách chọn phòng + định vị -----
    function espCommitSel() { cfg.e_sel = Array.from(eSel); saveCfg(); espUpdCnt(); }
    function espUpdCnt() { const all = lastRooms ? lastRooms.rooms.length : info.size; $('ja-e-cnt').textContent = (cfg.e_scope === 'pick' ? eSel.size + ' đã chọn / ' : 'tất cả ') + all + ' phòng'; }
    function espFiltered() {
        const all = lastRooms ? lastRooms.rooms : Array.from(info.values()), q = norm($('ja-e-q').value.trim());
        return all.filter(x => !q || norm(x.TenBaiHoc + ' ' + x.TenLop + ' ' + x.TenMonHoc).indexOf(q) >= 0);
    }
    function espRenderList() {
        const box = $('ja-e-list'); if (!box) return;
        eListSig = (lastRooms ? lastRooms.at : 0) + '|' + done.size + '|' + cfg.e_foc;
        const arr = espFiltered(), now = srvNow(), pick = cfg.e_scope === 'pick', sc = box.scrollTop;
        espUpdCnt();
        if (!arr.length) { box.innerHTML = '<div class="ja-empty">' + (lastRooms ? 'Không có phòng khớp' : 'Chưa có danh sách phòng - bấm làm mới ở tab Phòng') + '</div>'; return; }
        box.innerHTML = arr.slice(0, 1500).map(x => {
            const id = esc(x.BaiHocLopID), end = endMs(x), on = String(x.BaiHocLopID) === cfg.e_foc;
            return '<div class="ja-er"><label class="ja-ec"><input type="checkbox" data-sel="' + id + '"' + (pick ? (eSel.has(String(x.BaiHocLopID)) ? ' checked' : '') : ' checked disabled title="Chuyển sang Chọn từng cái để chọn"') + '><span><b>' + esc(x.TenBaiHoc) + '</b><small>' + esc(x.TenLop) + ' · ' + esc(x.TenMonHoc) + (end === Infinity ? '' : ' · ' + fmtLeft(end - now)) + '</small></span></label><button data-loc="' + id + '" title="Định vị bài này"' + (on ? ' class="on"' : '') + '>' + fa('pin') + '</button></div>';
        }).join('');
        box.scrollTop = sc;
    }
    $('ja-e-q').oninput = espRenderList;
    $('ja-e-list').addEventListener('change', ev => {
        const id = ev.target.dataset && ev.target.dataset.sel; if (!id) return;
        if (ev.target.checked) eSel.add(id); else eSel.delete(id); espCommitSel();
    });
    $('ja-e-list').addEventListener('click', ev => { const b = ev.target.closest('button[data-loc]'); if (b) espLocate(b.dataset.loc); });
    const espToPick = () => { if (cfg.e_scope !== 'pick') { cfg.e_scope = 'pick'; espSyncSegs(); } };
    $('ja-e-all').onclick = () => { espToPick(); espFiltered().forEach(x => eSel.add(String(x.BaiHocLopID))); espCommitSel(); espRenderList(); };
    $('ja-e-none').onclick = () => {
        espToPick();
        if (!$('ja-e-q').value.trim()) eSel.clear(); else espFiltered().forEach(x => eSel.delete(String(x.BaiHocLopID)));
        espCommitSel(); espRenderList();
    };
    $('ja-e-inv').onclick = () => { espToPick(); espFiltered().forEach(x => { const id = String(x.BaiHocLopID); if (eSel.has(id)) eSel.delete(id); else eSel.add(id); }); espCommitSel(); espRenderList(); };
    $('ja-e-unloc').onclick = () => { cfg.e_foc = ''; saveCfg(); espRenderList(); };
    function espLocate(id) {
        cfg.e_foc = cfg.e_foc === id ? '' : id; saveCfg();
        if (cfg.e_foc) {
            if (!cfg.e_on) { cfg.e_on = true; $('ja-e-on').checked = true; espStart(); }
            espIndexDom(true);
            const el = eDom.get(id);
            if (el && el.scrollIntoView) { try { el.scrollIntoView({ behavior: smk() ? 'smooth' : 'auto', block: 'center' }); } catch (e) { } toast('Định vị', 'Đã tìm thấy bài này trên trang và đánh dấu.'); }
            else toast('Định vị', 'Không thấy bài này trên trang, ESP chỉ hiện ở radar ảo.');
        }
        espRenderList();
    }

    // ================= Đăng nhập nhanh =================
    const LG_KEY = 'ja-login';
    let lMaster = '', lEditId = '', lScan = [];
    function lgLoad() { try { const d = JSON.parse(localStorage.getItem(LG_KEY) || 'null'); if (d && Array.isArray(d.items)) return { items: d.items.slice(0, 50), def: String(d.def || ''), autoOn: !!d.autoOn }; } catch (e) { } return { items: [], def: '', autoOn: false }; }
    function lgSave(d) { try { localStorage.setItem(LG_KEY, JSON.stringify(d)); return true; } catch (e) { toast('Đăng nhập nhanh', 'Không lưu được vào trình duyệt.'); return false; } }
    const lb64 = u => { let r = ''; u.forEach(b => { r += String.fromCharCode(b); }); return btoa(r); };
    const lunb64 = x => Uint8Array.from(atob(x), ch => ch.charCodeAt(0));
    async function lKey(pw, salt) {
        const km = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
        return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: 150000, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    }
    async function lEnc(obj, pw) {
        const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), k = await lKey(pw, salt);
        const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, new TextEncoder().encode(JSON.stringify(obj))));
        return { s: lb64(salt), i: lb64(iv), c: lb64(c) };
    }
    async function lDec(sec, pw) {
        const k = await lKey(pw, lunb64(sec.s)), p = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: lunb64(sec.i) }, k, lunb64(sec.c));
        return JSON.parse(new TextDecoder().decode(p));
    }
    function loginSyncUI() { if (!$('ja-l-auto')) return; $('ja-l-auto').checked = !!lgLoad().autoOn; loginRenderList(); }
    function loginDestroy() { lMaster = ''; }
    function loginRenderList() {
        const box = $('ja-l-list'); if (!box) return;
        const d = lgLoad();
        if (!d.items.length) { box.innerHTML = '<div class="ja-empty">Chưa lưu tài khoản nào</div>'; return; }
        box.innerHTML = d.items.map(it => '<div class="ja-li" data-id="' + esc(it.id) + '"><div class="nm"><b>' + (d.def === it.id ? fa('star') + ' ' : '') + esc(it.label) + '</b><small>' + esc(it.user || '(chưa có tài khoản)') + (it.hasPass ? ' · mật khẩu' : '') + (it.hasTok ? ' · token' : '') + (it.enc ? ' · đã mã hóa' : '') + '</small></div>' +
            '<div class="ja-seg bt"><button class="on" data-a="go">' + fa('login') + ' Đăng nhập nhanh</button><button data-a="fill">Chỉ điền</button><button data-a="def" title="Chọn làm tài khoản mặc định (tự đăng nhập)">' + fa('star') + '</button><button data-a="edit" title="Sửa">' + fa('edit') + '</button>' + (it.url ? '<button data-a="url" title="Mở trang đăng nhập">' + fa('open') + '</button>' : '') + '<button class="dg" data-a="del" title="Xóa">' + fa('trash') + '</button></div></div>').join('');
    }
    function findLoginForm(sel) {
        sel = sel || {};
        const vis = el => { try { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; } catch (e) { return false; } };
        const ours = el => !!el.closest('#ja-root,#ja-tc');
        let pw = null;
        try { pw = sel.p ? document.querySelector(sel.p) : Array.from(document.querySelectorAll('input[type=password]')).find(e => vis(e) && !ours(e)); } catch (e) { }
        if (!pw) return null;
        const scope = pw.form || pw.closest('div,section,main') || document.body;
        let user = null;
        try { if (sel.u) user = document.querySelector(sel.u); } catch (e) { }
        if (!user) {
            const cands = Array.from((pw.form || document).querySelectorAll('input')).filter(e => vis(e) && !ours(e) && /^(text|email|tel|number|)$/i.test(e.type));
            const before = cands.filter(e => e.compareDocumentPosition(pw) & Node.DOCUMENT_POSITION_FOLLOWING);
            user = before[before.length - 1] || cands[0] || null;
        }
        let btn = null;
        try { if (sel.s) btn = document.querySelector(sel.s); } catch (e) { }
        if (!btn) {
            let box = scope;
            for (let i = 0; i < 4 && box && !btn; i++, box = box.parentElement) {
                const bs = Array.from(box.querySelectorAll('button,input[type=submit],input[type=button],a.btn,a[role=button]')).filter(e => vis(e) && !ours(e));
                btn = bs.find(e => e.type === 'submit') || bs.find(e => /đăng nhập|dang nhap|login|log in|sign in|vào|submit/i.test((e.textContent || e.value || '').trim())) || null;
            }
        }
        return { pw: pw, user: user, btn: btn, form: pw.form || null };
    }
    function setNative(el, v) {
        const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        el.focus(); Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v);
        el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
    }
    function applyToken(it, tok) {
        const key = it.tkey; if (!key) return false;
        try {
            if (it.tkind === 'sessionStorage') sessionStorage.setItem(key, tok);
            else if (it.tkind === 'cookie') document.cookie = encodeURIComponent(key) + '=' + encodeURIComponent(tok) + '; path=/; max-age=' + (86400 * 30);
            else localStorage.setItem(key, tok);
        } catch (e) { toast('Đăng nhập nhanh', 'Không ghi được token.'); return false; }
        return true;
    }
    async function loginRun(id, onlyFill, silent) {
        const d = lgLoad(), it = d.items.find(x => x.id === id); if (!it) return;
        let pass = it.pass || '', tok = it.tok || '';
        if (it.enc) {
            if (!lMaster) { if (!silent) toast('Đăng nhập nhanh', 'Nhập mật khẩu chính ở ô "Mật khẩu chính" rồi bấm lại.'); return; }
            try { const sc = await lDec(it.sec, lMaster); pass = sc.pass || ''; tok = sc.tok || ''; } catch (e) { toast('Đăng nhập nhanh', 'Sai mật khẩu chính.'); return; }
        }
        const f = findLoginForm(it.sel);
        if (f && it.user && pass) {
            if (f.user) setNative(f.user, it.user);
            setNative(f.pw, pass);
            if (onlyFill) { toast('Đăng nhập nhanh', 'Đã điền ô đăng nhập. Bấm nút đăng nhập của trang để vào.'); return; }
            setTimeout(() => {
                if (f.btn) f.btn.click();
                else if (f.form && f.form.requestSubmit) f.form.requestSubmit();
                else if (f.form) f.form.submit();
                else f.pw.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true }));
            }, 250 * smk() + 100);
            toast('Đăng nhập nhanh', 'Đã điền và bấm đăng nhập cho "' + it.label + '".'); log('Đăng nhập nhanh: ' + it.label, 'ok');
        } else if (tok && it.tkey && !onlyFill) {
            if (applyToken(it, tok)) { toast('Đăng nhập nhanh', 'Đã ghi token, đang tải lại trang…'); log('Đăng nhập nhanh bằng token: ' + it.label, 'ok'); setTimeout(() => location.reload(), 500 * smk() + 200); }
        } else if (!silent) {
            toast('Đăng nhập nhanh', f ? 'Tài khoản này chưa lưu mật khẩu.' : 'Không thấy ô đăng nhập trên trang này' + (it.url ? ' - bấm nút mở trang đăng nhập rồi dán lại script.' : '.'));
        }
    }
    function loginForm(it) {
        lEditId = it ? it.id : '';
        $('ja-l-title').textContent = it ? 'Sửa: ' + it.label + ' (để trống mật khẩu / token = giữ nguyên)' : 'Thêm tài khoản mới';
        $('ja-l-label').value = it ? it.label : ''; $('ja-l-user').value = it ? it.user || '' : '';
        $('ja-l-pass').value = ''; $('ja-l-tok').value = '';
        $('ja-l-tk').value = it ? it.tkind || 'localStorage' : 'localStorage'; $('ja-l-tkey').value = it ? it.tkey || '' : '';
        $('ja-l-url').value = it ? it.url || '' : '';
        $('ja-l-su').value = it && it.sel ? it.sel.u || '' : ''; $('ja-l-sp').value = it && it.sel ? it.sel.p || '' : ''; $('ja-l-ss').value = it && it.sel ? it.sel.s || '' : '';
        $('ja-l-enc').checked = it ? !!it.enc : false;
    }
    async function loginSave() {
        const d = lgLoad(), old = lEditId ? d.items.find(x => x.id === lEditId) : null;
        const user = $('ja-l-user').value.trim(), pass = $('ja-l-pass').value, tok = $('ja-l-tok').value.trim();
        const it = {
            id: old ? old.id : 'a' + Date.now().toString(36), label: $('ja-l-label').value.trim() || user || 'Tài khoản', user: user, url: $('ja-l-url').value.trim(),
            tkind: $('ja-l-tk').value, tkey: $('ja-l-tkey').value.trim(), sel: { u: $('ja-l-su').value.trim(), p: $('ja-l-sp').value.trim(), s: $('ja-l-ss').value.trim() }
        };
        if (old && !pass && !tok) { ['enc', 'sec', 'pass', 'tok', 'hasPass', 'hasTok'].forEach(k => { if (old[k] !== undefined) it[k] = old[k]; }); }
        else {
            it.enc = $('ja-l-enc').checked; it.hasPass = !!pass; it.hasTok = !!tok;
            if (it.enc) {
                if (!(window.crypto && crypto.subtle)) { toast('Đăng nhập nhanh', 'Trình duyệt / trang này không hỗ trợ mã hóa (cần https).'); return; }
                if (!lMaster) { toast('Đăng nhập nhanh', 'Nhập mật khẩu chính trước khi lưu dạng mã hóa.'); return; }
                it.sec = await lEnc({ pass: pass, tok: tok }, lMaster);
            } else { it.pass = pass; it.tok = tok; }
        }
        if (!it.user && !it.hasTok) { toast('Đăng nhập nhanh', 'Cần ít nhất tài khoản + mật khẩu hoặc token.'); return; }
        const i = d.items.findIndex(x => x.id === it.id); if (i >= 0) d.items[i] = it; else d.items.push(it);
        if (!d.def) d.def = it.id;
        if (lgSave(d)) { toast('Đăng nhập nhanh', 'Đã lưu "' + it.label + '" trên trình duyệt này.'); loginForm(null); loginRenderList(); }
    }
    $('ja-l-save').onclick = () => { loginSave(); };
    $('ja-l-new').onclick = () => loginForm(null);
    $('ja-l-mp').oninput = e => { lMaster = e.target.value; };
    $('ja-l-auto').onchange = e => { const d = lgLoad(); d.autoOn = e.target.checked; lgSave(d); };
    $('ja-l-lock').onclick = () => { lMaster = ''; $('ja-l-mp').value = ''; toast('Đăng nhập nhanh', 'Đã khóa: cần nhập lại mật khẩu chính để dùng tài khoản mã hóa.'); };
    $('ja-l-wipe').onclick = () => { if (!window.confirm('Xóa TOÀN BỘ tài khoản / token đã lưu trên trình duyệt này?')) return; try { localStorage.removeItem(LG_KEY); } catch (e) { } lMaster = ''; $('ja-l-mp').value = ''; loginForm(null); loginRenderList(); };
    $('ja-l-grab').onclick = () => {
        const f = findLoginForm({ u: $('ja-l-su').value.trim(), p: $('ja-l-sp').value.trim() });
        if (!f) { toast('Đăng nhập nhanh', 'Không thấy ô đăng nhập trên trang này.'); return; }
        if (f.user && f.user.value) $('ja-l-user').value = f.user.value;
        if (f.pw.value) $('ja-l-pass').value = f.pw.value;
        if (!$('ja-l-url').value) $('ja-l-url').value = location.href.split('#')[0];
        toast('Đăng nhập nhanh', 'Đã lấy từ ô trên trang. Bấm Lưu để cất.');
    };
    $('ja-l-sc').onclick = () => {
        const RE = /token|auth|jwt|session|sid|bearer|access|login|ticket/i; lScan = [];
        [['localStorage', localStorage], ['sessionStorage', sessionStorage]].forEach(x => {
            try { for (let i = 0; i < x[1].length; i++) { const key = x[1].key(i); if (RE.test(key) && !/^ja-/.test(key)) lScan.push([x[0], key, String(x[1].getItem(key) || '')]); } } catch (e) { }
        });
        try { document.cookie.split(';').forEach(pr => { const i = pr.indexOf('='); if (i > 0) { const key = pr.slice(0, i).trim(); if (RE.test(key)) { let v = pr.slice(i + 1).trim(); try { v = decodeURIComponent(v); } catch (e) { } lScan.push(['cookie', key, v]); } } }); } catch (e) { }
        const box = $('ja-l-scan');
        box.innerHTML = lScan.length ? '<div style="color:var(--mu);font-size:11px;margin:4px 0">Bấm vào một dòng để dùng làm token:</div>' + lScan.map((x, i) => '<div class="ja-li" data-i="' + i + '"><div class="nm"><b>' + esc(x[1]) + '</b><small>' + esc(x[0]) + ' · ' + esc(x[2].slice(0, 6)) + '… (' + x[2].length + ' ký tự)</small></div></div>').join('') : '<div class="ja-empty">Không thấy khóa nào trông giống token trên trang này</div>';
    };
    $('ja-l-scan').addEventListener('click', ev => {
        const r = ev.target.closest('.ja-li[data-i]'); if (!r) return; const x = lScan[+r.dataset.i]; if (!x) return;
        $('ja-l-tk').value = x[0]; $('ja-l-tkey').value = x[1]; $('ja-l-tok').value = x[2]; toast('Đăng nhập nhanh', 'Đã điền token. Bấm Lưu để cất.');
    });
    $('ja-l-list').addEventListener('click', ev => {
        const b = ev.target.closest('button[data-a]'); if (!b) return; const li = b.closest('.ja-li'); const id = li && li.dataset.id; if (!id) return;
        const d = lgLoad(), it = d.items.find(x => x.id === id), a = b.dataset.a;
        if (a === 'go') loginRun(id, false); else if (a === 'fill') loginRun(id, true);
        else if (a === 'def') { d.def = id; lgSave(d); loginRenderList(); }
        else if (a === 'edit' && it) { loginForm(it); $('ja-l-label').scrollIntoView({ block: 'center', behavior: smk() ? 'smooth' : 'auto' }); }
        else if (a === 'url' && it && it.url) location.href = it.url;
        else if (a === 'del' && it) { if (!window.confirm('Xóa "' + it.label + '"?')) return; d.items = d.items.filter(x => x.id !== id); if (d.def === id) d.def = d.items[0] ? d.items[0].id : ''; lgSave(d); loginRenderList(); }
    });
    setTimeout(() => { const d = lgLoad(); if (d.autoOn && d.def && findLoginForm({})) loginRun(d.def, false, true); }, 1500);

    syncSettingsUI(); applyLook(); setMin(cfg.min, true);

    // tabs
    root.querySelectorAll('.ja-tab').forEach(t => t.onclick = () => {
        root.querySelectorAll('.ja-tab').forEach(x => x.classList.toggle('on', x === t));
        $('ja-lwrap').style.display = t.dataset.v === 'log' ? 'flex' : 'none';
        $('ja-rwrap').style.display = t.dataset.v === 'rooms' ? 'flex' : 'none';
        $('ja-set').style.display = t.dataset.v === 'set' ? '' : 'none';
        $('ja-color').style.display = t.dataset.v === 'color' ? '' : 'none';
        $('ja-data').style.display = t.dataset.v === 'data' ? '' : 'none';
        if (t.dataset.v === 'data') renderData();
        if (t.dataset.v === 'color') buildColor();
        $('ja-stat').style.display = t.dataset.v === 'stat' ? '' : 'none';
        $('ja-tool').style.display = t.dataset.v === 'tool' ? 'flex' : 'none';
        if (t.dataset.v === 'stat') renderStatsTab();
        if (t.dataset.v === 'tool') renderTool();
        $('ja-esp').style.display = t.dataset.v === 'esp' ? '' : 'none';
        $('ja-login').style.display = t.dataset.v === 'login' ? '' : 'none';
        if (t.dataset.v === 'esp') espRenderList();
        if (t.dataset.v === 'login') loginRenderList();
        $('ja-music').style.display = t.dataset.v === 'music' ? '' : 'none';
        if (t.dataset.v === 'music') muRenderList();
    });
    $('ja-min').onclick = () => setMin(!root.classList.contains('min'));
    $('ja-tgl').onclick = () => { cfg.tabLbl = root.classList.contains('tl-on') ? 2 : 1; applyLook(); saveCfg(); };
    $('ja-clear').onclick = () => { logBox.innerHTML = ''; logStore.length = 0; saveJSON('ja-log', []); logDirty = false; };
    root.querySelectorAll('#ja-lf button[data-f]').forEach(b => b.onclick = () => setLogFilter(b.dataset.f));
    $('ja-logx').onclick = exportLogTxt;

    // ---- vị trí bảng: lưu, hít cạnh, góc nhanh, đặt lại ----
    function savePos() { try { localStorage.setItem('ja-pos', JSON.stringify({ x: parseInt(root.style.left) || 0, y: parseInt(root.style.top) || 0 })); } catch (e) { } }
    function placeAt(x, y) { root.style.left = x + 'px'; root.style.top = y + 'px'; root.style.right = 'auto'; }
    function clampPos() {
        const r = root.getBoundingClientRect();
        const isMob = root.classList.contains('mob');
        const minX = 8 - r.width + 80;
        const maxX = Math.max(minX, innerWidth - 80);
        const minY = isMob ? 4 : 0;
        const maxY = Math.max(minY, innerHeight - 44);
        const x = Math.max(minX, Math.min(maxX, r.left)), y = Math.max(minY, Math.min(maxY, r.top));
        if (Math.round(x) !== Math.round(r.left) || Math.round(y) !== Math.round(r.top)) { placeAt(Math.round(x), Math.round(y)); savePos(); }
    }
    function snapPos() {
        const r = root.getBoundingClientRect(), isMob = root.classList.contains('mob');
        const T = isMob ? 16 : 24, M = isMob ? 6 : 12;
        let x = r.left, y = r.top;
        if (Math.abs(r.left) < T) x = M; else if (Math.abs(innerWidth - r.right) < T) x = innerWidth - r.width - M;
        if (Math.abs(r.top) < T) y = M; else if (Math.abs(innerHeight - r.bottom) < T) y = innerHeight - r.height - M;
        if (x !== r.left || y !== r.top) placeAt(Math.round(x), Math.round(y));
    }
    function dock(c) {
        if (c === 'reset') { root.style.left = ''; root.style.top = ''; root.style.right = ''; try { localStorage.removeItem('ja-pos'); } catch (e) { } return; }
        const r = root.getBoundingClientRect(), M = root.classList.contains('mob') ? 6 : 12;
        placeAt(c[1] === 'l' ? M : Math.max(M, innerWidth - r.width - M), c[0] === 't' ? M : Math.max(0, innerHeight - r.height - M));
        savePos();
    }

    // draggable (hỗ trợ di chuyển bảng cả trên máy tính và điện thoại)
    (function () {
        const head = $('ja-head');
        let sx, sy, ox, oy, dragging = false, moved = false;
        try {
            const p = JSON.parse(localStorage.getItem('ja-pos') || 'null');
            if (p && typeof p.x === 'number' && typeof p.y === 'number') {
                root.style.left = p.x + 'px'; root.style.top = p.y + 'px'; root.style.right = 'auto';
            } else if (root.classList.contains('mob')) {
                root.style.left = '6px'; root.style.top = '10px'; root.style.right = 'auto';
            }
        } catch (e) { }

        function startDrag(cx, cy, target, pid) {
            if (target && target.closest('button')) return false;
            if (root.classList.contains('full')) return false;
            dragging = true; moved = false; head.classList.add('drag');
            if (pid != null && head.setPointerCapture) {
                try { head.setPointerCapture(pid); } catch (er) { }
            }
            const r = root.getBoundingClientRect();
            sx = cx; sy = cy; ox = r.left; oy = r.top;
            root.style.left = ox + 'px'; root.style.top = oy + 'px'; root.style.right = 'auto';
            return true;
        }

        function moveDrag(cx, cy) {
            if (!dragging) return;
            const dx = cx - sx, dy = cy - sy;
            if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
            const w = root.offsetWidth, h = root.offsetHeight;
            const isMob = root.classList.contains('mob');
            const minX = 8 - w + 80;
            const maxX = Math.max(minX, innerWidth - 80);
            const minY = isMob ? 4 : 0;
            const maxY = Math.max(minY, innerHeight - 44);
            const x = Math.max(minX, Math.min(maxX, ox + dx));
            const y = Math.max(minY, Math.min(maxY, oy + dy));
            root.style.left = Math.round(x) + 'px'; root.style.top = Math.round(y) + 'px';
        }

        function endDrag() {
            if (!dragging) return;
            dragging = false; head.classList.remove('drag');
            if (!moved && root.classList.contains('min')) setMin(false);
            if (moved) snapPos();
            savePos();
        }

        head.addEventListener('pointerdown', e => {
            if (startDrag(e.clientX, e.clientY, e.target, e.pointerId)) {
                e.preventDefault();
            }
        });
        head.addEventListener('pointermove', e => {
            if (dragging) { moveDrag(e.clientX, e.clientY); e.preventDefault(); }
        });
        head.addEventListener('pointerup', endDrag);
        head.addEventListener('pointercancel', endDrag);

        // Hỗ trợ touch trực tiếp trên điện thoại
        head.addEventListener('touchstart', e => {
            if (!e.touches || !e.touches[0]) return;
            const t = e.touches[0];
            if (startDrag(t.clientX, t.clientY, e.target, null)) {
                e.preventDefault();
            }
        }, { passive: false });
        head.addEventListener('touchmove', e => {
            if (!dragging || !e.touches || !e.touches[0]) return;
            const t = e.touches[0];
            moveDrag(t.clientX, t.clientY);
            e.preventDefault();
        }, { passive: false });
        head.addEventListener('touchend', endDrag);
        head.addEventListener('touchcancel', endDrag);
    })();

    $('ja-full').onclick = () => { setFull(!root.classList.contains('full')); popRoot(); };
    $('ja-head').addEventListener('dblclick', e => { if (e.target.closest('button') || root.classList.contains('full') || root.classList.contains('mob') || root.classList.contains('min')) return; dock('reset'); });
    const onResize = () => { applyLook(); clampPos(); };
    window.addEventListener('resize', onResize);
    clampPos();
    setTimeout(checkOversize, 800);

    // ---- cảnh báo khi kích thước vượt màn hình ----
    const SZ_KEY = 'ja-szmute';
    let szBox = null;
    function closeSzBox() { if (szBox) { szBox.remove(); szBox = null; } }
    function checkOversize() {
        if (root.classList.contains('mob') || root.classList.contains('full')) return;
        const r = root.getBoundingClientRect();
        if (r.width <= innerWidth + 1 && r.height <= innerHeight + 1) return;
        if (Date.now() < (Number(loadJSON(SZ_KEY, {}).until) || 0)) return;
        closeSzBox();
        szBox = document.createElement('div'); szBox.id = 'ja-szbox'; szBox.classList.toggle('light', cfg.theme === 'light');
        szBox.style.setProperty('--a1', getComputedStyle(root).getPropertyValue('--a1') || '#7c5cff');
        szBox.style.setProperty('--a2', getComputedStyle(root).getPropertyValue('--a2') || '#22d3ee');
        szBox.innerHTML = '<b>Kích thước vượt quá màn hình</b><span>Bảng đang ' + Math.round(r.width) + '×' + Math.round(r.height) + 'px, màn hình chỉ ' + innerWidth + '×' + innerHeight + 'px.</span>' +
            '<div class="row"><label><input type="checkbox" id="ja-sz-ck"> Không hiện lại trong</label><input type="number" id="ja-sz-n" min="1" max="9999" value="10"><select id="ja-sz-u"><option value="1">giây</option><option value="60" selected>phút</option><option value="3600">giờ</option></select></div>' +
            '<div class="row"><button data-a="reset">Đặt lại kích thước ban đầu</button><button data-a="skip">Bỏ qua</button></div>';
        ['keydown', 'keypress', 'keyup'].forEach(ev => szBox.addEventListener(ev, e => e.stopPropagation()));
        szBox.addEventListener('click', e => {
            const b = e.target.closest('button[data-a]'); if (!b) return;
            if (szBox.querySelector('#ja-sz-ck').checked) {
                const v = Math.max(1, Math.min(9999, parseInt(szBox.querySelector('#ja-sz-n').value) || 1));
                saveJSON(SZ_KEY, { until: Date.now() + v * Number(szBox.querySelector('#ja-sz-u').value) * 1000 });
            }
            if (b.dataset.a === 'reset') { cfg.w = DEF.w; cfg.h = DEF.h; cfg.tabLbl = 0; applyLook(); saveCfg(); }
            closeSzBox();
        });
        document.body.appendChild(szBox);
    }

    // ---- toàn màn hình ----
    function fitFull() {
        root.style.setProperty('--w', innerWidth + 'px');
        root.style.setProperty('--vh', '200px');
        const ex = root.offsetHeight - 200;
        root.style.setProperty('--vh', Math.max(140, innerHeight - ex - 4) + 'px');
    }
    function setFull(on) {
        if (on && root.classList.contains('min')) setMin(false);
        root.classList.toggle('full', on);
        const b = $('ja-full'); b.innerHTML = fa(on ? 'compress' : 'expand'); b.title = on ? 'Thu về cỡ thường' : 'Toàn màn hình';
        applyLook(); if (!on) clampPos();
    }

    // ---- xem ảnh toàn màn hình ----
    let lbEl = null;
    function closeLb() { if (lbEl) { lbEl.remove(); lbEl = null; document.removeEventListener('keydown', lbKey, true); } }
    function lbKey(e) { if (e.key === 'Escape') { e.stopPropagation(); closeLb(); } }
    function openLightbox(src) {
        closeLb();
        lbEl = document.createElement('div'); lbEl.id = 'ja-lb';
        const im = document.createElement('img'); im.src = src;
        const x = document.createElement('b'); x.textContent = '✕';
        lbEl.appendChild(im); lbEl.appendChild(x);
        lbEl.onclick = closeLb;
        document.body.appendChild(lbEl);
        document.addEventListener('keydown', lbKey, true);
    }

    // đổi kích thước bằng cách kéo góc (hỗ trợ cả kéo ngang & kéo dọc trên máy tính và điện thoại)
    (function () {
        const grip = $('ja-grip');
        let sx, sy, w0, h0, on = false;

        function startResize(cx, cy, pid) {
            on = true; grip.classList.add('on');
            if (pid != null && grip.setPointerCapture) {
                try { grip.setPointerCapture(pid); } catch (er) { }
            }
            const r = root.getBoundingClientRect();
            root.style.left = r.left + 'px'; root.style.top = r.top + 'px'; root.style.right = 'auto';
            sx = cx; sy = cy; w0 = cfg.w; h0 = cfg.h; cfg.tabLbl = 0;
            return true;
        }

        function moveResize(cx, cy) {
            if (!on) return;
            const isMob = root.classList.contains('mob');
            const maxW = Math.round(window.innerWidth - (isMob ? 8 : 20));
            const maxH = Math.round(window.innerHeight * (isMob ? 0.88 : 0.95));
            const minW = isMob ? 260 : 320;
            const minH = 140;

            // Kéo ngang (chiều rộng)
            cfg.w = Math.round(Math.max(minW, Math.min(maxW, w0 + cx - sx)));
            // Kéo dọc (chiều cao)
            cfg.h = Math.round(Math.max(minH, Math.min(maxH, h0 + cy - sy)));

            applyLook();
            if ($('ja-s-h')) { $('ja-s-h').value = cfg.h; if ($('ja-v-h')) $('ja-v-h').textContent = cfg.h + 'px'; }
            if ($('ja-s-w')) { $('ja-s-w').value = cfg.w; if ($('ja-v-w')) $('ja-v-w').textContent = cfg.w + 'px'; }
        }

        function endResize() {
            if (!on) return;
            on = false; grip.classList.remove('on');
            saveCfg();
            checkOversize();
        }

        grip.addEventListener('pointerdown', e => {
            startResize(e.clientX, e.clientY, e.pointerId);
            e.preventDefault(); e.stopPropagation();
        });
        grip.addEventListener('pointermove', e => {
            if (on) { moveResize(e.clientX, e.clientY); e.preventDefault(); e.stopPropagation(); }
        });
        grip.addEventListener('pointerup', endResize);
        grip.addEventListener('pointercancel', endResize);

        // Hỗ trợ touch trực tiếp trên điện thoại
        grip.addEventListener('touchstart', e => {
            if (!e.touches || !e.touches[0]) return;
            const t = e.touches[0];
            startResize(t.clientX, t.clientY, null);
            e.preventDefault(); e.stopPropagation();
        }, { passive: false });
        grip.addEventListener('touchmove', e => {
            if (!on || !e.touches || !e.touches[0]) return;
            const t = e.touches[0];
            moveResize(t.clientX, t.clientY);
            e.preventDefault(); e.stopPropagation();
        }, { passive: false });
        grip.addEventListener('touchend', endResize);
        grip.addEventListener('touchcancel', endResize);

        grip.addEventListener('dblclick', () => {
            cfg.w = root.classList.contains('mob') ? Math.min(DEF.w, window.innerWidth - 16) : DEF.w;
            cfg.h = root.classList.contains('mob') ? 320 : DEF.h;
            cfg.tabLbl = 0;
            applyLook(); saveCfg();
            if ($('ja-s-h')) { $('ja-s-h').value = cfg.h; if ($('ja-v-h')) $('ja-v-h').textContent = cfg.h + 'px'; }
            if ($('ja-s-w')) { $('ja-s-w').value = cfg.w; if ($('ja-v-w')) $('ja-v-w').textContent = cfg.w + 'px'; }
        });
    })();

    // hộp thoại hỏi phòng Kiểm tra (thay cho window.prompt)
    function askModal(r) {
        return new Promise(resolve => {
            $('ja-m-name').textContent = r.TenBaiHoc;
            $('ja-m-desc').textContent = r.TenLop + ' | ' + r.TenMonHoc + ' | Hạn: ' + r.ThoiGianKetThuc;
            const m = $('ja-modal'); m.classList.add('show');
            setMin(false);
            m.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { m.classList.remove('show'); resolve(b.dataset.a); });
        });
    }

    /* ====================== TÍNH NĂNG MỞ RỘNG ====================== */
    let toolTick = 0, toolSec = 'chat', lastReport = '';
    const fmtDT = d => pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    const cdClass = left => left <= 0 ? '' : left < 3600000 ? ' urgent' : left < 86400000 ? ' soon' : '';
    const roomTag = r => '[' + (r.TenLop || '') + ' | ' + (r.TenMonHoc || '') + '] ' + (r.TenBaiHoc || '');
    function downloadText(name, text, mime) {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(['\ufeff' + text], { type: mime }));
        a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }

    $('ja-s-dig').onchange = e => { cfg.digest = e.target.checked; saveCfg(); };

    // ---- phát hiện thay đổi danh sách phòng ----
    function detectChanges(data, wasSeeded) {
        if (!data.rooms.length) return;
        const first = Object.keys(snap).length === 0, cur = {}, nowMs = data.now.getTime();
        let nn = 0, extra = 0, newSince = 0;
        const note = (t, b) => { if (nn++ < 3) notify(t, b); else extra++; };
        data.rooms.forEach(r => {
            const id = String(r.BaiHocLopID), e = r.ThoiGianKetThuc || '', b = r.ThoiGianBatDau || '', nm = r.TenBaiHoc || '';
            cur[id] = [nm, r.TenLop || '', r.TenMonHoc || '', b, e];
            const p = snap[id], tag = roomTag(r);
            if (first) return;
            if (!p) { tlAdd(id, 'Mới', tag); if (!wasSeeded) newSince++; return; }
            if (p[4] !== e) { tlAdd(id, 'Đổi hạn', tag + ': ' + (p[4] || '-') + ' → ' + (e || '-')); note('Đổi hạn chót', tag + '\n' + (p[4] || '-') + ' → ' + (e || '-')); }
            else if (p[3] !== b) { tlAdd(id, 'Đổi giờ mở', tag + ': ' + (p[3] || '-') + ' → ' + (b || '-')); note('Đổi giờ mở', tag + '\n' + (p[3] || '-') + ' → ' + (b || '-')); }
            if (p[0] !== nm) tlAdd(id, 'Đổi tên', p[0] + ' → ' + nm);
        });
        if (!first) Object.keys(snap).forEach(id => {
            if (cur[id]) return;
            const p = snap[id], endT = p[4] ? toDate(p[4]).getTime() : Infinity;
            if (endT <= nowMs || done.has(id) || restored.has(id) || doneStore[id]) return;
            const tag = '[' + p[1] + ' | ' + p[2] + '] ' + p[0];
            tlAdd(id, 'Biến mất', tag);
            note('Phòng biến mất', tag + '\nKhông còn trong danh sách (bị xóa, đóng, hoặc do bộ lọc của trang).');
        });
        if (newSince > 0) notify('Phòng mới từ lần trước', newSince + ' phòng mới xuất hiện từ lần quét gần nhất.');
        if (extra > 0) notify('Thay đổi khác', '+' + extra + ' thay đổi nữa, xem tab Công cụ > Lịch sử thay đổi.');
        const a = JSON.stringify(cur);
        if (a !== JSON.stringify(snap)) { snap = cur; snapDirty = true; }
    }

    // ---- tóm tắt đầu ngày ----
    function dailyDigest(data) {
        if (!cfg.digest) return;
        const k = dayKey(); let last = '';
        try { last = localStorage.getItem('ja-dig') || ''; } catch (e) { }
        if (last === k) return;
        try { localStorage.setItem('ja-dig', k); } catch (e) { }
        const n = data.now.getTime();
        const open = data.rooms.filter(r => !done.has(r.BaiHocLopID) && !isIgnored(r) && (cfg.early || !r.ThoiGianBatDau || toDate(r.ThoiGianBatDau).getTime() <= n) && (!r.ThoiGianKetThuc || toDate(r.ThoiGianKetThuc).getTime() > n));
        if (!open.length) return;
        let nearest = Infinity; open.forEach(r => { if (r.ThoiGianKetThuc) nearest = Math.min(nearest, toDate(r.ThoiGianKetThuc).getTime() - n); });
        const kt = open.filter(r => r.LaKiemTra).length;
        notify('Tóm tắt hôm nay', open.length + ' phòng cần làm' + (kt ? ' (' + kt + ' kiểm tra)' : '') + (nearest !== Infinity ? ', gần hạn nhất ' + fmtLeft(nearest) : '') + '.');
    }

    // ---- công cụ: kế hoạch hôm nay / lịch sử / báo cáo tuần ----
    function tlHtml() {
        const L = tl.slice(-100).reverse();
        if (!L.length) return '<div class="ja-empty">Chưa có thay đổi nào được ghi lại</div>';
        const cls = { 'Hoàn thành': 'ok', 'Mới': 'ok', 'Đổi hạn': 'warn', 'Đổi giờ mở': 'warn', 'Biến mất': 'err' };
        return L.map(e => '<div class="ja-log ' + (cls[e[2]] || '') + '"><em>' + fmtDT(new Date(e[0])) + '</em>[' + esc(e[2]) + '] ' + esc(e[3]) + '</div>').join('') +
            '<div class="ja-seg" style="margin-top:8px"><button data-x="tlclear" class="dg">Xóa lịch sử</button></div>';
    }
    function weeklyReport() {
        const n = srvNow(), rooms = lastRooms ? lastRooms.rooms : [];
        const days = []; for (let i = 6; i >= 0; i--) days.push(new Date(Date.now() - i * 864e5));
        const total = days.reduce((a, d) => a + ((st.days[dayKey(d)] || [0])[0] || 0), 0);
        const subj = {};
        days.forEach(d => { const r = st.days[dayKey(d)]; if (r && r[2] && typeof r[2] === 'object') Object.keys(r[2]).forEach(m => { subj[m] = (subj[m] || 0) + (Number(r[2][m]) || 0); }); });
        const sj = Object.keys(subj).filter(m => subj[m] > 0).sort((a, b) => subj[b] - subj[a]).map(m => m + ' ' + subj[m]).join(', ');
        const endv = r => r.ThoiGianKetThuc ? toDate(r.ThoiGianKetThuc).getTime() : Infinity;
        const base = r => !done.has(r.BaiHocLopID) && !isIgnored(r);
        const todo = rooms.filter(r => base(r) && endv(r) > n && (cfg.early || !r.ThoiGianBatDau || toDate(r.ThoiGianBatDau).getTime() <= n)).sort((a, b) => endv(a) - endv(b));
        const over = rooms.filter(r => base(r) && !r.LaKiemTra && endv(r) <= n && endv(r) > n - 14 * 864e5).sort((a, b) => endv(b) - endv(a));
        const kt = rooms.filter(r => base(r) && r.LaKiemTra && r.ThoiGianBatDau && toDate(r.ThoiGianBatDau).getTime() > n && toDate(r.ThoiGianBatDau).getTime() < n + 7 * 864e5).sort((a, b) => toDate(a.ThoiGianBatDau) - toDate(b.ThoiGianBatDau));
        const sec = (title, L, fn) => [title + ' (' + L.length + ')'].concat(L.slice(0, 12).map(fn), L.length > 12 ? ['  … và ' + (L.length - 12) + ' phòng nữa'] : []);
        const L = ['BÁO CÁO TUẦN (' + fmtDT(days[0]).slice(0, 5) + ' – ' + fmtDT(days[6]).slice(0, 5) + ')', 'Hoàn thành: ' + total + ' phòng', 'Theo môn: ' + (sj || 'chưa có dữ liệu'), ''];
        return L.concat(
            sec('Còn cần làm', todo, r => '  - ' + roomTag(r) + (r.ThoiGianKetThuc ? ' (hạn ' + fmtDT(toDate(r.ThoiGianKetThuc)) + ')' : '')), [''],
            sec('Quá hạn 14 ngày qua, chưa ghi nhận hoàn thành', over, r => '  - ' + roomTag(r) + ' (hạn ' + fmtDT(toDate(r.ThoiGianKetThuc)) + ')'), [''],
            sec('Kiểm tra sắp mở trong 7 ngày', kt, r => '  - ' + roomTag(r) + ' (mở ' + fmtDT(toDate(r.ThoiGianBatDau)) + ')'), [''],
            ['Lưu ý: "hoàn thành" dựa trên ghi nhận của tool trên trình duyệt này.']).join('\n');
    }
    function renderTool() {
        const box = $('ja-tool'), sc = box.scrollTop;
        root.querySelectorAll('#ja-tbar button[data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === toolSec));
        const isChat = toolSec === 'chat';
        $('ja-chat').style.display = isChat ? 'flex' : 'none';
        $('ja-tout').style.display = isChat ? 'none' : '';
        if (isChat) return;
        let h = '';
        if (toolSec === 'tl') h = tlHtml();
        else if (toolSec === 'rep') {
            lastReport = weeklyReport();
            h = '<pre class="ja-pre">' + esc(lastReport) + '</pre><div class="ja-seg wrap"><button data-x="copy">Sao chép</button><button data-x="txt">Tải txt</button></div>';
        }
        $('ja-tout').innerHTML = h; box.scrollTop = sc;
    }
    $('ja-tool').addEventListener('click', e => {
        const bt = e.target.closest('button[data-t]');
        if (bt) { toolSec = bt.dataset.t; renderTool(); return; }
        const bx = e.target.closest('button[data-x]'); if (!bx) return;
        const x = bx.dataset.x;
        if (x === 'copy') copyText(lastReport);
        else if (x === 'txt') { downloadText('baocao_' + dayKey() + '.txt', lastReport, 'text/plain;charset=utf-8'); log('Đã tải báo cáo tuần.', 'ok'); }
        else if (x === 'tlclear') { tl.length = 0; tlDirty = true; renderTool(); }
    });

    // ---- Chat AI (Gemini) ----
    const DEFAULT_KEY = 'your-api-key'; // thay bằng key thật hoặc nhập trong Cài đặt AI
    const DEF_MODEL = 'gemini-2.5-flash';
    const DEF_CHAIN = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash'];
    // Danh sách model có sẵn của Gemini (đã khôi phục cả dòng 3.x; model nào tài khoản không có sẽ hiện "(không có)" sau khi kiểm tra)
    const MODEL_GROUPS = [
        ['Khuyên dùng (Tốc độ & Ổn định)', ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash', 'gemini-2.0-flash-lite']],
        ['Gemini 3 (mới nhất, preview)', ['gemini-3-pro-preview', 'gemini-3-flash-preview', 'gemini-3.1-pro-preview', 'gemini-3.1-flash-lite-preview']],
        ['Gemini 2.5 Pro & 1.5', ['gemini-2.5-pro', 'gemini-1.5-flash', 'gemini-1.5-pro']],
        ['Bản mới nhất (alias)', ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-pro-latest']],
        ['Gemma (nhẹ, ít bị giới hạn)', ['gemma-3-27b-it', 'gemma-3-12b-it', 'gemma-3-4b-it']]
    ];
    const cleanM = x => String(x || '').replace(/[^\w.\-]/g, '').slice(0, 60);
    const gm = loadJSON('ja-gm', {});
    const gCfg = { k: String(gm.k || DEFAULT_KEY).slice(0, 200), ch: [], o: gm.o !== false };
    (function () {
        let ch = Array.isArray(gm.ch) ? gm.ch.map(cleanM).filter(Boolean) : [];
        const mClean = cleanM(gm.m);
        const validMain = mClean || DEF_MODEL;
        if (!ch.length) ch = [validMain].concat(DEF_CHAIN.slice(1));
        gCfg.ch = ch.filter((m, i) => ch.indexOf(m) === i).slice(0, 3);
    })();
    gCfg.m = gCfg.ch[0];
    const GM_SYS = 'Bạn là trợ lý học tập cho học sinh Việt Nam. Trả lời bằng tiếng Việt, ngắn gọn, giải thích từng bước để học sinh hiểu bài. Không bịa thông tin; nếu không chắc hãy nói rõ.';
    const GM_SYS_OPT = 'Bạn là gia sư cho học sinh Việt Nam. Quy tắc: ' +
        '(1) Trả lời bằng tiếng Việt (trừ khi được yêu cầu ngôn ngữ khác), vào thẳng trọng tâm, không mở bài dài dòng. ' +
        '(2) Toán / lý / hóa / sinh: giải từng bước, tự kiểm tra lại phép tính trước khi kết luận, ghi đáp án cuối ở dòng "Đáp án: …". ' +
        '(3) Trắc nghiệm: nêu đáp án trước rồi giải thích 1-2 câu. ' +
        '(4) Có ảnh: đọc kỹ đề trong ảnh; chỗ nào mờ hoặc thiếu thì nói rõ, không đoán. ' +
        '(5) Không bịa số liệu hay nguồn; không chắc thì nói không chắc. ' +
        '(6) Chỉ dùng **chữ đậm** và danh sách đơn giản, không dùng bảng hay tiêu đề #. ' +
        '(7) Đề thiếu dữ kiện thì hỏi lại đúng một câu ngắn.';
    const PROMPTS = [
        ['Giải thích bài trong ảnh', 'Hãy giải thích từng bước bài trong ảnh để mình hiểu cách làm, không chỉ đưa đáp án.'],
        ['Tóm tắt nội dung', 'Tóm tắt nội dung trong ảnh thành các ý chính ngắn gọn.'],
        ['Giải thích dễ hiểu', 'Giải thích thật đơn giản, có ví dụ: '],
        ['Tạo câu hỏi ôn tập', 'Tạo 5 câu hỏi trắc nghiệm ôn tập từ nội dung này, kèm đáp án và giải thích: '],
        ['Soát lỗi bài viết', 'Soát lỗi chính tả, ngữ pháp và gợi ý cách viết hay hơn cho đoạn sau: '],
        ['Dịch sang tiếng Anh', 'Dịch sang tiếng Anh tự nhiên: ']
    ];
    const gHist = []; let gImgs = [], gBusy = false;
    const MAX_IMGS = 10;
    $('ja-gk').value = gCfg.k;
    const saveGm = () => { gCfg.k = $('ja-gk').value.trim().slice(0, 200); gCfg.m = gCfg.ch[0]; saveJSON('ja-gm', gCfg); };
    $('ja-gget').onclick = () => window.open('https://aistudio.google.com/apikey', '_blank', 'noopener');
    $('ja-gk').onchange = () => { saveGm(); gAutoList(); };
    $('ja-gkeye').onclick = () => { const i = $('ja-gk'), show = i.type === 'password'; i.type = show ? 'text' : 'password'; $('ja-gkeye').innerHTML = fa(show ? 'eyeslash' : 'eye'); $('ja-gkeye').title = show ? 'Ẩn API key' : 'Hiện API key'; };
    // ---- chọn / kiểm tra model ----
    const GM_BASE = 'https://generativelanguage.googleapis.com/v1beta/';
    const gOk = {}; let gProbe = null, gAvail = null;
    const gBad = {};   // model -> thời điểm hết "nghỉ" (tạm bỏ qua sau khi bị 429 / 404 / lỗi máy chủ để không phí lượt)
    async function gFetch(url, opt, ms) {
        const ac = typeof AbortController === 'function' ? new AbortController() : null, t = setTimeout(() => { if (ac) ac.abort(); }, ms);
        try { return await fetch(url, Object.assign({ signal: ac ? ac.signal : undefined }, opt || {})); } finally { clearTimeout(t); }
    }
    async function gListModels() {
        const res = await gFetch(GM_BASE + 'models?pageSize=1000&key=' + encodeURIComponent(gCfg.k), {}, 12000);
        let j = {}; try { j = await res.json(); } catch (e) { }
        if (!res.ok) throw new Error((j.error && j.error.message) || ('HTTP ' + res.status));
        return (j.models || []).filter(m => /^models\/(gemini|gemma)-/.test(m.name) && (m.supportedGenerationMethods || []).indexOf('generateContent') >= 0 && !/embed|tts|image|live|audio|robotics|computer|aqa|learnlm|native/i.test(m.name)).map(m => m.name.slice(7));
    }
    async function gPing(m) {
        const t0 = Date.now();
        try {
            const res = await gFetch(GM_BASE + 'models/' + encodeURIComponent(m) + ':generateContent?key=' + encodeURIComponent(gCfg.k), {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'ping' }] }], generationConfig: { maxOutputTokens: 16 } })
            }, 15000);
            return res.ok ? Date.now() - t0 : false;
        } catch (e) { return false; }
    }
    function mOpts(slot, cur) {
        const known = new Set(); let h = '';
        if (slot > 0) h += '<option value="">— Không dùng —</option>';
        const groups = MODEL_GROUPS.map(g => [g[0], g[1].slice()]);
        if (gAvail) {   // thêm model có thật trong tài khoản mà danh sách trên chưa có
            const all = new Set(); MODEL_GROUPS.forEach(g => g[1].forEach(m => all.add(m)));
            const extra = gAvail.filter(m => !all.has(m)); if (extra.length) groups.push(['Có trong tài khoản của bạn', extra]);
        }
        groups.forEach(g => {
            h += '<optgroup label="' + esc(g[0]) + '">' + g[1].map(m => { known.add(m); return '<option value="' + esc(m) + '"' + (m === cur ? ' selected' : '') + '>' + esc(m) + (gAvail && gAvail.indexOf(m) < 0 ? ' (không có)' : '') + (gOk[m] === false ? ' ✕' : '') + '</option>'; }).join('') + '</optgroup>';
        });
        if (cur && !known.has(cur)) h += '<option value="' + esc(cur) + '" selected>' + esc(cur) + '</option>';
        h += '<option value="__c">Khác (tự nhập tên model)…</option>';
        return h;
    }
    function gRender() {
        for (let i = 0; i < 3; i++) { const el = $('ja-m' + i); el.innerHTML = mOpts(i, gCfg.ch[i] || ''); if (i > 0 && !gCfg.ch[i]) el.value = ''; }
        $('ja-gst').innerHTML = Object.keys(gOk).map(m => '<button data-m="' + esc(m) + '"' + (m === gCfg.ch[0] ? ' class="on"' : '') + ' title="Bấm để đặt làm model chính">' + (gOk[m] === false ? '✕ ' : '✓ ') + esc(m) + (gOk[m] === false ? '' : ' · ' + gOk[m] + 'ms') + '</button>').join('');
    }
    function gSetChain() {
        const v = [0, 1, 2].map(i => cleanM($('ja-m' + i).value)).filter(Boolean);
        gCfg.ch = v.filter((m, i) => v.indexOf(m) === i).slice(0, 3);
        if (!gCfg.ch.length) gCfg.ch = [DEF_MODEL];
        saveGm(); gRender();
    }
    [0, 1, 2].forEach(i => {
        $('ja-m' + i).onchange = e => {
            if (e.target.value === '__c') {
                const n = cleanM(window.prompt('Nhập tên model (vd: gemini-2.5-flash):', '')); 
                if (!n) { gRender(); return; }
                e.target.innerHTML += '<option value="' + esc(n) + '">' + esc(n) + '</option>'; e.target.value = n;
            }
            gSetChain();
        };
    });
    const gOptLbl = () => { $('ja-gopt').textContent = 'Tối ưu prompt: ' + (gCfg.o ? 'Bật' : 'Tắt'); $('ja-gopt').classList.toggle('on', gCfg.o); };
    $('ja-gopt').onclick = () => { gCfg.o = !gCfg.o; saveGm(); gOptLbl(); };
    // kiểm tra: lấy danh sách model thật (không tốn lượt) + chỉ ping các model trong chuỗi (tối đa 3 lượt)
    function gCheck() {
        if (!gCfg.k || gCfg.k === DEFAULT_KEY) { log('Hãy nhập API key trước khi kiểm tra model.', 'warn'); return Promise.resolve(null); }
        if (gProbe) return gProbe;
        gProbe = (async () => {
            try { gAvail = await gListModels(); } catch (e) { log('Không lấy được danh sách model: ' + e.message + ' (chỉ thử các model đang chọn).', 'warn'); }
            gRender();
            for (const m of gCfg.ch) { if (gAvail && gAvail.indexOf(m) < 0) { gOk[m] = false; } else gOk[m] = await gPing(m); gRender(); }
        })().finally(() => { gProbe = null; });
        return gProbe;
    }
    $('ja-gtest').onclick = async () => {
        $('ja-gtest').disabled = true; $('ja-gtest').textContent = 'Đang kiểm tra…';
        await gCheck();
        $('ja-gtest').disabled = false; $('ja-gtest').textContent = 'Kiểm tra model';
        const n = gCfg.ch.filter(m => gOk[m] !== false && gOk[m] !== undefined).length;
        log('Kiểm tra xong: ' + n + '/' + gCfg.ch.length + ' model trong chuỗi chạy được.', n ? 'ok' : 'warn');
    };
    $('ja-gst').onclick = e => {
        const b = e.target.closest('button[data-m]'); if (!b) return;
        gCfg.ch = [b.dataset.m].concat(gCfg.ch.filter(x => x !== b.dataset.m)).slice(0, 3); saveGm(); gRender();
    };
    // tự lấy danh sách model thật của tài khoản (không tốn lượt) để menu luôn đủ model có sẵn
    function gAutoList() {
        if (!gCfg.k || gCfg.k === DEFAULT_KEY || gProbe) return;
        gListModels().then(l => { if (l && l.length) { gAvail = l; gRender(); } }).catch(() => { });
    }
    gRender(); gOptLbl(); gAutoList();
    $('ja-cmsg').addEventListener('click', e => { if (e.target.tagName === 'IMG') openLightbox(e.target.src); });

    let cps = loadJSON('ja-cps', []); if (!Array.isArray(cps)) cps = [];
    cps = cps.filter(x => Array.isArray(x) && typeof x[0] === 'string' && typeof x[1] === 'string').slice(0, 30);
    const saveCps = () => saveJSON('ja-cps', cps);
    function renderPrompts() {
        $('ja-cp').innerHTML = PROMPTS.map((p, i) => '<button data-p="' + i + '">' + esc(p[0]) + '</button>').join('') +
            cps.map((p, i) => '<button data-c="' + i + '">' + esc(p[0]) + '<span data-del="' + i + '" title="Xóa prompt này">✕</span></button>').join('') +
            '<button data-new="1" class="on">＋ Tạo prompt</button>';
    }
    renderPrompts();
    const cpForm = show => { $('ja-cpf').style.display = show ? 'flex' : 'none'; if (show) { $('ja-cpn').value = ''; $('ja-cpt').value = $('ja-ct').value; $('ja-cpn').focus(); } };
    $('ja-cp').onclick = e => {
        const d = e.target.closest('[data-del]');
        if (d) { cps.splice(parseInt(d.dataset.del), 1); saveCps(); renderPrompts(); return; }
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.new) { cpForm($('ja-cpf').style.display !== 'flex'); return; }
        const p = b.dataset.p !== undefined ? PROMPTS[b.dataset.p] : cps[b.dataset.c]; if (!p) return;
        const t = $('ja-ct'); t.value = p[1]; t.focus();
    };
    $('ja-cps').onclick = () => {
        const n = $('ja-cpn').value.trim().slice(0, 30), t = $('ja-cpt').value.trim().slice(0, 2000);
        if (!n || !t) { log('Prompt cần có cả tên và nội dung.', 'warn'); return; }
        if (cps.length >= 30) { log('Tối đa 30 prompt tùy chỉnh.', 'warn'); return; }
        cps.push([n, t]); saveCps(); renderPrompts(); cpForm(false); log('Đã lưu prompt "' + n + '".', 'ok');
    };
    $('ja-cpx').onclick = () => cpForm(false);
    const mdLite = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`\n]+)`/g, '<code>$1</code>').replace(/\n/g, '<br>');
    function addMsg(cls, html) {
        const d = document.createElement('div'); d.className = 'ja-m ' + cls; d.innerHTML = html;
        $('ja-cmsg').appendChild(d); $('ja-tool').scrollTop = $('ja-tool').scrollHeight; return d;
    }
    const showImg = () => {
        const box = $('ja-cimg');
        if (!gImgs.length) { box.innerHTML = ''; return; }
        box.innerHTML = '<div id="ja-cimg-count"><span>' + fa('image') + ' ' + gImgs.length + '/' + MAX_IMGS + ' ảnh đính kèm:</span>' + (gImgs.length > 1 ? '<button id="ja-cimg-clear" style="margin-left:auto;border:none;background:none;color:var(--err);cursor:pointer;font-size:11px">Xóa hết ảnh</button>' : '') + '</div>' +
            gImgs.map((src, i) =>
                '<span class="th" title="Ảnh ' + (i + 1) + '"><img src="' + src + '" data-i="' + i + '"><b class="x" data-xi="' + i + '" title="Bỏ ảnh ' + (i + 1) + '">✕</b><span style="position:absolute;bottom:2px;left:2px;background:rgba(0,0,0,.6);color:#fff;font-size:9px;padding:1px 3px;border-radius:3px">#' + (i + 1) + '</span></span>'
            ).join('');
        const cnt = $('ja-cup');
        if (cnt) cnt.style.opacity = gImgs.length >= MAX_IMGS ? '.4' : '';
    };
    $('ja-cimg').onclick = e => {
        if (e.target.id === 'ja-cimg-clear') { gImgs = []; showImg(); return; }
        const xb = e.target.closest('[data-xi]');
        if (xb) { const i = parseInt(xb.dataset.xi); if (i >= 0 && i < gImgs.length) { gImgs.splice(i, 1); showImg(); } return; }
        const im = e.target.closest('img[data-i]');
        if (im) openLightbox(im.src);
    };
    function shrink(src) {
        return new Promise((res, rej) => {
            const im = new Image();
            im.onload = () => {
                const k = Math.min(1, (gCfg.o ? 1024 : 1280) / Math.max(im.width, im.height)), c = document.createElement('canvas');
                c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k));
                c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', gCfg.o ? 0.75 : 0.8));
            };
            im.onerror = () => rej(new Error('Không đọc được ảnh'));
            im.src = src;
        });
    }
    async function loadFiles(fileList) {
        const files = Array.from(fileList || []).filter(f => f && ((f.type && /^image\//.test(f.type)) || /\.(jpe?g|png|gif|webp|bmp|jfif|heic)$/i.test(f.name || '')));
        if (!files.length) return;
        const remain = MAX_IMGS - gImgs.length;
        if (remain <= 0) { log('Đã đủ ' + MAX_IMGS + ' ảnh tối đa.', 'warn'); return; }
        const toLoad = files.slice(0, remain);
        if (files.length > remain) log('Chỉ nhận thêm ' + remain + ' ảnh (tối đa ' + MAX_IMGS + ' ảnh).', 'warn');
        for (const f of toLoad) {
            if (f.size > 10e6) { log('Bỏ qua "' + (f.name || 'ảnh') + '": file quá 10MB.', 'warn'); continue; }
            try {
                const b64 = await new Promise((res, rej) => {
                    const rd = new FileReader();
                    rd.onload = () => res(String(rd.result));
                    rd.onerror = () => rej(new Error('Lỗi đọc file ' + (f.name || '')));
                    rd.readAsDataURL(f);
                });
                const sh = await shrink(b64);
                if (gImgs.length < MAX_IMGS) {
                    gImgs.push(sh);
                    showImg();
                }
            } catch (err) {
                log(err.message, 'warn');
            }
        }
        showImg();
    }
    function fileToImg(f) { loadFiles([f]); }
    $('ja-cup').onclick = () => { if (gImgs.length >= MAX_IMGS) { log('Đã đủ ' + MAX_IMGS + ' ảnh tối đa.', 'warn'); return; } $('ja-cf').value = ''; $('ja-cf').click(); };
    $('ja-cf').onchange = e => { loadFiles(e.target.files); };
    $('ja-ct').addEventListener('paste', e => {
        const items = Array.from((e.clipboardData && e.clipboardData.items) || []);
        const imgFiles = [];
        items.forEach(it => {
            if (it.type && it.type.indexOf('image/') === 0) {
                const f = it.getAsFile();
                if (f) imgFiles.push(f);
            }
        });
        if (imgFiles.length) { loadFiles(imgFiles); e.preventDefault(); }
    });
    const dropZone = $('ja-cin');
    if (dropZone) {
        ['dragenter', 'dragover'].forEach(ev => dropZone.addEventListener(ev, e => { e.preventDefault(); dropZone.style.borderColor = 'var(--a1)'; }));
        ['dragleave', 'drop'].forEach(ev => dropZone.addEventListener(ev, e => { e.preventDefault(); dropZone.style.borderColor = ''; }));
        dropZone.addEventListener('drop', e => {
            const files = e.dataTransfer && e.dataTransfer.files;
            if (files && files.length) loadFiles(files);
        });
    }
    $('ja-ccap').onclick = async () => {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) { log('Trình duyệt này không hỗ trợ chụp màn hình (thường gặp trên điện thoại) - hãy dùng nút Ảnh.', 'warn'); return; }
        let stream;
        try {
            stream = await navigator.mediaDevices.getDisplayMedia({ video: true, preferCurrentTab: true, selfBrowserSurface: 'include' });
            const v = document.createElement('video'); v.muted = true; v.srcObject = stream; await v.play();
            root.style.visibility = 'hidden'; await sleep(400);          // ẩn bảng tool để không lọt vào ảnh
            const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight;
            c.getContext('2d').drawImage(v, 0, 0);
            root.style.visibility = '';
            if (gImgs.length < MAX_IMGS) { gImgs.push(await shrink(c.toDataURL('image/png'))); showImg(); }
            else { log('Đã đủ ' + MAX_IMGS + ' ảnh tối đa.', 'warn'); }
        } catch (er) {
            root.style.visibility = '';
            log('Không chụp được màn hình: ' + (er && er.name === 'NotAllowedError' ? 'bạn đã từ chối quyền' : (er && er.message)), 'warn');
        } finally { if (stream) stream.getTracks().forEach(t => t.stop()); root.style.visibility = ''; }
    };
    // tối ưu prompt cục bộ (không tốn thêm lượt gọi API): gọn lại, nhận dạng loại yêu cầu, thêm chỉ dẫn ngắn để AI trả lời đúng và nhanh
    function optPrompt(t, hasImg) {
        t = String(t || '').replace(/\r/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
        if (!t) return hasImg ? 'Đọc kỹ đề trong ảnh rồi giải từng bước; cuối cùng ghi "Đáp án: …".' : t;
        if (t.length > 3500) return t;
        const n = norm(t); let hint = '';
        if (/(phuong trinh|chung minh|rut gon|dao ham|tich phan|bai toan|giai bai|giai (?!thich)|tinh (?:gia tri|dien tich|the tich|chu vi|tong|nong do|khoi luong))/.test(n) || /[=^√∫]|\d\s*[+*×÷]\s*\d/.test(t)) hint = 'Giải từng bước, kiểm tra lại kết quả, ghi "Đáp án: …" ở cuối.';
        else if (/(dich |translate)/.test(n)) hint = 'Chỉ đưa bản dịch tự nhiên, thêm ghi chú ngắn nếu có chỗ khó.';
        else if (/(tom tat|y chinh)/.test(n)) hint = 'Tóm tắt thành các ý chính ngắn gọn, đúng nội dung gốc.';
        else if (/(trac nghiem|cau hoi on tap|tao cau hoi)/.test(n)) hint = 'Mỗi câu có 4 phương án A-D, kèm đáp án đúng và giải thích 1 câu.';
        else if (/(chinh ta|ngu phap|soat loi|sua loi)/.test(n)) hint = 'Liệt kê lỗi cụ thể rồi đưa bản đã sửa.';
        else if (/(giai thich|la gi|tai sao|vi sao)/.test(n)) hint = 'Giải thích dễ hiểu, có 1 ví dụ ngắn.';
        if (hasImg && !/(anh|hinh)/.test(n)) hint = ('Dựa vào ảnh đính kèm. ' + hint).trim();
        return hint ? t + '\n\n[Yêu cầu: ' + hint + ']' : t;
    }
    const gCache = new Map();
    function gParse(j) {
        const c = j.candidates && j.candidates[0];
        const out = c && c.content && c.content.parts ? c.content.parts.map(p => p.text || '').join('') : '';
        return { out: out, cut: !!c && c.finishReason === 'MAX_TOKENS', block: j.promptFeedback && j.promptFeedback.blockReason };
    }
    async function sendChat() {
        if (gBusy) return;
        const raw = $('ja-ct').value.trim(), imgs = gImgs.slice();
        if (!raw && !imgs.length) return;
        if (!gCfg.k || gCfg.k === DEFAULT_KEY) { $('ja-cset').open = true; log('Hãy nhập Gemini API key trong phần Cài đặt AI.', 'warn'); return; }
        gBusy = true; $('ja-csend').disabled = true;
        const imgHtml = imgs.length ? '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px">' +
            imgs.map((s, idx) => '<div style="position:relative"><img src="' + s + '" style="height:55px;width:auto;max-width:85px;object-fit:cover;border-radius:6px;cursor:zoom-in;display:block"><span style="position:absolute;bottom:2px;left:2px;background:rgba(0,0,0,.6);color:#fff;font-size:9px;padding:0 3px;border-radius:3px">#' + (idx + 1) + '</span></div>').join('') +
            '</div>' : '';
        addMsg('u', imgHtml + mdLite(raw));
        $('ja-ct').value = ''; gImgs = []; showImg();
        const wait = addMsg('a', '…');
        const opt = gCfg.o, t = opt ? optPrompt(raw, !!imgs.length) : (raw || 'Hãy xem ảnh và giúp mình.');
        const note = s => '<div style="opacity:.6;font-size:10.5px;margin-top:4px">' + esc(s) + '</div>';
        const ckey = !imgs.length && !gHist.length && opt ? norm(raw) : null;
        if (ckey && gCache.has(ckey)) {   // câu hỏi y hệt ở đầu hội thoại: dùng lại, không tốn lượt
            const c = gCache.get(ckey); wait.innerHTML = mdLite(c[0]) + note('· ' + c[1] + ' · từ bộ nhớ, không tốn lượt');
            gHist.push({ r: 'user', t: raw }, { r: 'model', t: c[0] });
            gBusy = false; $('ja-csend').disabled = false; return;
        }
        // lịch sử gọn hơn khi tối ưu: ít lượt hơn, câu trả lời cũ quá dài bị cắt bớt (nhanh hơn, đỡ tốn token)
        const hist = gHist.slice(opt ? -4 : -10).map(m => ({ role: m.r, parts: [{ text: opt && m.r === 'model' && m.t.length > 800 ? m.t.slice(0, 800) + '…' : m.t }] }));
        const parts = [];
        imgs.forEach((im, idx) => parts.push({ inline_data: { mime_type: 'image/jpeg', data: im.split(',')[1] } }));
        let promptText = t;
        if (imgs.length > 1) {
            promptText = '[Đính kèm ' + imgs.length + ' ảnh (được đánh số từ Ảnh #1 đến Ảnh #' + imgs.length + '). Yêu cầu: Hãy quan sát kỹ và giải lần lượt tất cả các bài tập/câu hỏi trong từng ảnh, không bỏ sót ảnh nào]\n\n' + promptText;
        }
        parts.push({ text: promptText });
        const sys = opt ? GM_SYS_OPT : GM_SYS;
        const mkBody = (m, tuned) => {
            const gemma = /^gemma/.test(m);   // Gemma chưa hỗ trợ systemInstruction: gộp vào tin nhắn
            const body = { contents: hist.concat([{ role: 'user', parts: gemma ? (parts.length > 1 ? [...parts.slice(0, -1), { text: sys + '\n\n' + t }] : [{ text: sys + '\n\n' + t }]) : parts }]) };
            if (!gemma) body.systemInstruction = { parts: [{ text: sys }] };
            if (tuned) body.generationConfig = { temperature: 0.3, topP: 0.85, topK: 20, maxOutputTokens: 4096 };
            return JSON.stringify(body);
        };
        const post = async (m, tuned) => {
            const ac = typeof AbortController === 'function' ? new AbortController() : null, to = setTimeout(() => { if (ac) ac.abort(); }, 20000);
            try { return await fetch(GM_BASE + 'models/' + encodeURIComponent(m) + ':generateContent?key=' + encodeURIComponent(gCfg.k), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: mkBody(m, tuned), signal: ac ? ac.signal : undefined }); }
            finally { clearTimeout(to); }
        };
        if (gProbe) { try { await gProbe; } catch (er) { } }
        askPerm();
        const now = Date.now(), ready = gCfg.ch.filter(m => !(gBad[m] > now)), cool = gCfg.ch.filter(m => gBad[m] > now);
        const order = ready.concat(cool);
        const EMERGENCY_FALLBACKS = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash', 'gemini-1.5-flash'];
        let out = '', used = '', cut = false, lastErr = null, first = order[0];

        async function tryModel(m) {
            try {
                let res = await post(m, opt);
                if (res.status === 400 && opt) res = await post(m, false);
                let j = {}; try { j = await res.json(); } catch (er) { }
                if (res.ok) {
                    const p = gParse(j);
                    if (p.out) return { ok: true, out: p.out, cut: p.cut, used: m };
                    const blk = new Error(p.block ? 'Bị chặn: ' + p.block : 'AI không trả lời');
                    return { ok: false, err: blk, block: !!p.block };
                }
                const msg = (j.error && j.error.message) || ('HTTP ' + res.status);
                const isHighDemand = /high demand|spikes in demand|overloaded/i.test(msg) || res.status === 503;
                if (isHighDemand) {
                    gBad[m] = Date.now() + 180000;
                    log('Model ' + m + ' đang quá tải (' + msg + '), tự động thử model khác...', 'warn');
                } else if (res.status === 429) {
                    gBad[m] = Date.now() + 60000;
                } else if (res.status === 404) {
                    gBad[m] = Date.now() + 600000;
                } else if (res.status >= 500) {
                    gBad[m] = Date.now() + 30000;
                }
                return { ok: false, err: new Error(msg), auth: (res.status === 401 || res.status === 403) };
            } catch (er) {
                gBad[m] = Date.now() + 20000;
                return { ok: false, err: er };
            }
        }

        for (const m of order) {
            const r = await tryModel(m);
            if (r.ok) { out = r.out; cut = r.cut; used = r.used; break; }
            lastErr = r.err;
            if (r.block || r.auth) break;
        }

        // Tự động thử chuỗi model cứu hộ ổn định nếu tất cả model trong danh sách đều bị lỗi hoặc quá tải
        if (!out && (!lastErr || (!lastErr.message.includes('Bị chặn') && !lastErr.message.includes('API_KEY_INVALID')))) {
            const emergencyToTry = EMERGENCY_FALLBACKS.filter(m => !order.includes(m));
            for (const em of emergencyToTry) {
                log('Đang tự động chuyển sang model dự phòng: ' + em, 'warn');
                const r = await tryModel(em);
                if (r.ok) { out = r.out; cut = r.cut; used = r.used; break; }
                lastErr = r.err;
            }
        }

        if (out) {
            if (used !== first) log('Model ' + first + ' lỗi/quá tải, đã chuyển sang ' + used, 'warn');
            wait.innerHTML = mdLite(out) + (cut ? '<div style="color:var(--warn);font-size:11px;margin-top:4px">Câu trả lời bị cắt do dài, hãy gõ “tiếp tục”.</div>' : '') + note('· ' + used);
            gHist.push({ r: 'user', t: (imgs.length ? '[đã gửi ' + imgs.length + ' ảnh] ' : '') + raw }, { r: 'model', t: out });
            if (ckey && !cut) { gCache.set(ckey, [out, used]); if (gCache.size > 20) gCache.delete(gCache.keys().next().value); }

            // Thông báo khi thu nhỏ hoặc chuyển tab
            const isMin = root.classList.contains('min');
            const isHidden = typeof document.visibilityState !== 'undefined' && document.visibilityState !== 'visible';
            if (isMin || isHidden) {
                const cleanAns = out.replace(/[*#`_~>]/g, '').replace(/\s+/g, ' ').trim();
                const shortAns = cleanAns.length > 180 ? cleanAns.slice(0, 177) + '…' : cleanAns;
                notify('AI Trả lời (' + used + ')', shortAns);
                if ($('ja-mini-t')) {
                    $('ja-mini-t').innerHTML = '<span style="color:var(--ok)">✓ AI (' + esc(used) + '): ' + esc(shortAns.slice(0, 32)) + '…</span>';
                }
            }
        } else {
            wait.className = 'ja-m e';
            const tried = order.join(', ');
            wait.textContent = 'Lỗi: ' + (lastErr ? (lastErr.name === 'AbortError' ? 'quá thời gian chờ' : lastErr.message) : 'không có model nào dùng được') + ' (đã thử: ' + tried + '). Có thể chọn model khác trong Cài đặt AI.';
            if (root.classList.contains('min') || (typeof document.visibilityState !== 'undefined' && document.visibilityState !== 'visible')) {
                notify('Lỗi AI (' + tried + ')', lastErr ? lastErr.message : 'Không nhận được câu trả lời');
            }
        }
        gBusy = false; $('ja-csend').disabled = false;
        if ($('ja-cmsg')) $('ja-cmsg').scrollTop = $('ja-cmsg').scrollHeight;
    }
    $('ja-csend').onclick = sendChat;
    $('ja-ct').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(); } e.stopPropagation(); };
    $('ja-cclr').onclick = () => { gHist.length = 0; $('ja-cmsg').innerHTML = ''; gImgs = []; showImg(); };

    // ---- bảng lệnh nhanh (Alt+K) ----
    const switchTab = v => { const b = root.querySelector('.ja-tab[data-v="' + v + '"]'); if (b) b.click(); };
    const openTool = sec => { toolSec = sec; switchTab('tool'); renderTool(); };
    let palSel = 0, palList = [];
    function palItems() {
        const A = [
            [running ? 'Dừng chạy' : 'Bắt đầu chạy', 'Lệnh', () => { askPerm(); running ? stop() : start(); }],
            ['Làm mới danh sách phòng', 'Lệnh', refreshNow],
            ['Thử lại phòng lỗi', 'Lệnh', retryFailed],
            ['Chat AI (Gemini)', 'Công cụ', () => openTool('chat')],
            ['Lịch sử thay đổi', 'Công cụ', () => openTool('tl')],
            ['Báo cáo tuần', 'Công cụ', () => openTool('rep')],
            ['Xuất CSV', 'Xuất', exportCsv],
            ['Xuất nhật ký txt', 'Xuất', exportLogTxt],
            ['Xem kế hoạch của tool (xem trước)', 'Lệnh', dryPlan],
            [cfg.dry ? 'Tắt chế độ xem trước' : 'Bật chế độ xem trước', 'Cài đặt', () => $('ja-s-dry').click()],
            ['Đổi giao diện sáng / tối', 'Cài đặt', () => setTheme(cfg.theme === 'dark' ? 'light' : 'dark')],
            ['Mở tab Nhật ký', 'Tab', () => switchTab('log')], ['Mở tab Phòng', 'Tab', () => switchTab('rooms')],
            ['Mở tab Thống kê', 'Tab', () => switchTab('stat')], ['Mở tab Dữ liệu (localStorage)', 'Tab', () => switchTab('data')], ['Mở tab Cài đặt', 'Tab', () => switchTab('set')]
        ];
        const R = (lastRooms ? lastRooms.rooms : []).map(r => [r.TenBaiHoc || '', (r.TenLop || '') + ' · ' + (r.TenMonHoc || ''), () => { switchTab('rooms'); $('ja-q').value = r.TenBaiHoc || ''; refreshRoomsView(); }]);
        return A.concat(R);
    }
    function palRender() {
        const q = norm($('ja-pali').value.trim());
        palList = palItems().filter(it => !q || norm(it[0] + ' ' + it[1]).indexOf(q) >= 0).slice(0, 40);
        palSel = Math.max(0, Math.min(palSel, palList.length - 1));
        $('ja-pall').innerHTML = palList.length ? palList.map((it, i) => '<div class="ja-pi' + (i === palSel ? ' on' : '') + '" data-i="' + i + '"><span>' + esc(it[0]) + '</span><small>' + esc(it[1]) + '</small></div>').join('') :
            '<div class="ja-empty" style="padding:24px 0">Không có kết quả</div>';
        const el = $('ja-pall').querySelector('.on'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    }
    function palOpen() {
        if (root.style.display === 'none') root.style.display = '';
        setMin(false);
        $('ja-pal').classList.add('show'); $('ja-pali').value = ''; palSel = 0; palRender();
        setTimeout(() => $('ja-pali').focus(), 0);
    }
    const palClose = () => $('ja-pal').classList.remove('show');
    function palRun(i) { const it = palList[i]; if (!it) return; palClose(); try { it[2](); } catch (e) { log('Lỗi lệnh: ' + e.message, 'err'); } }
    $('ja-pb').onclick = palOpen;
    $('ja-pali').oninput = () => { palSel = 0; palRender(); };
    $('ja-pali').onkeydown = e => {
        if (e.key === 'ArrowDown') { palSel = Math.min(palList.length - 1, palSel + 1); palRender(); e.preventDefault(); }
        else if (e.key === 'ArrowUp') { palSel = Math.max(0, palSel - 1); palRender(); e.preventDefault(); }
        else if (e.key === 'Enter') { palRun(palSel); e.preventDefault(); }
        else if (e.key === 'Escape') { palClose(); e.preventDefault(); }
        e.stopPropagation();
    };
    $('ja-pall').onclick = e => { const d = e.target.closest('.ja-pi'); if (d) palRun(parseInt(d.dataset.i)); };
    $('ja-pal').addEventListener('mousedown', e => { if (e.target === $('ja-pal')) palClose(); });


    // ---- tab Dữ liệu: xem / sửa / xóa localStorage mà tool đã lưu ----
    const LS_KEYS = [['ja-cfg', 'Cài đặt giao diện và hoạt động'], ['ja-stats', 'Thống kê theo ngày'], ['ja-done', 'Phòng đã hoàn thành'], ['ja-flags', 'Cờ bỏ qua / ghim từng phòng'],
        ['ja-log', 'Nhật ký lưu lâu dài'], ['ja-snap', 'Ảnh chụp danh sách phòng'], ['ja-tl', 'Lịch sử thay đổi'], ['ja-gm', 'Cài đặt AI (API key, model)'], ['ja-cps', 'Prompt tùy chỉnh'],
        ['ja-pos', 'Vị trí bảng'], ['ja-dig', 'Ngày đã tóm tắt đầu ngày'], ['ja-szmute', 'Tắt cảnh báo kích thước']];
    const LS_TYPE = { 'ja-cfg': 'o', 'ja-stats': 'o', 'ja-done': 'o', 'ja-flags': 'o', 'ja-snap': 'o', 'ja-gm': 'o', 'ja-pos': 'o', 'ja-szmute': 'o', 'ja-log': 'a', 'ja-tl': 'a', 'ja-cps': 'a' };
    let dataSel = null;
    const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
    const lsSize = v => v == null ? 0 : v.length * 2;
    const fmtB = n => n < 1024 ? n + ' B' : (n / 1024).toFixed(1) + ' KB';
    function dataKeys() {
        const set = new Set(LS_KEYS.map(x => x[0]));
        try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf('ja-') === 0 && k.length <= 40) set.add(k); } } catch (e) { }
        return Array.from(set).filter(k => lsGet(k) !== null).sort();
    }
    function dataText(k) {
        const v = lsGet(k); if (v === null) return '';
        if (k === 'ja-dig') return v;
        try { const o = JSON.parse(v); if (k === 'ja-gm' && o && o.k) o.k = '__KEEP__'; return JSON.stringify(o, null, 1); } catch (e) { return v; }
    }
    // nạp lại dữ liệu vừa sửa / xóa vào bộ nhớ đang chạy để tool không ghi đè lại
    function applyKey(k, save) {
        const g = d => loadJSON(k, d);
        const arr = d => { const a = g(d); return Array.isArray(a) ? a : d; };
        try {
            if (k === 'ja-cfg') {
                Object.assign(cfg, DEF, { hideBtn: [], hideTab: [], pc: {} }, sanitizeCfg(g({})));
                if (save) saveCfg();
                syncSettingsUI(); applyLook(); setMin(cfg.min, true); setWake(cfg.wake, true);
            } else if (k === 'ja-stats') {
                const o = g({ days: {} }); st.days = (o.days && typeof o.days === 'object' && !Array.isArray(o.days)) ? o.days : {};
                lastStatHtml = ''; renderStatsTab();
            } else if (k === 'ja-done') {
                Object.keys(doneStore).forEach(i => delete doneStore[i]);
                const o = g({});
                Object.keys(o).slice(0, 5000).forEach(id => { const v = o[id]; if (/^[\w-]{1,40}$/.test(id) && Array.isArray(v) && KINDS.indexOf(v[0]) >= 0 && isFinite(Number(v[1]))) doneStore[id] = [v[0], Number(v[1])]; });
                restored.clear(); done.clear();
                Object.keys(doneStore).forEach(id => restored.set(id, doneStore[id][0]));
                if (lastRooms) lastRooms.rooms.forEach(r => { const kk = restored.get(String(r.BaiHocLopID)); if (kk) done.set(r.BaiHocLopID, kk); });
                failed.clear(); tries = new Map(); wake = true; refreshRoomsView();
            } else if (k === 'ja-flags') {
                flags.ign = {}; flags.pin = {};
                const f = g({});
                ['ign', 'pin'].forEach(t => { const o = f[t]; if (!o || typeof o !== 'object') return; Object.keys(o).slice(0, 3000).forEach(id => { if (/^[\w-]{1,40}$/.test(id) && (o[id] === 0 || o[id] === 1)) flags[t][id] = o[id]; }); });
                flagVer++; wake = true; refreshRoomsView();
            } else if (k === 'ja-log') {
                logStore = arr([]).filter(e => Array.isArray(e) && e.length === 3 && isFinite(e[0]) && typeof e[2] === 'string').slice(-LOGMAX);
                logDirty = false; logBox.innerHTML = ''; restoreLog();
            } else if (k === 'ja-tl') {
                tl = arr([]).filter(e => Array.isArray(e) && e.length === 4 && isFinite(e[0])).slice(-300); tlDirty = false;
            } else if (k === 'ja-snap') {
                snap = g({}); if (Array.isArray(snap)) snap = {}; snapDirty = false;
            } else if (k === 'ja-gm') {
                const m = g({});
                gCfg.k = String(m.k || DEFAULT_KEY).slice(0, 200);
                let ch = Array.isArray(m.ch) ? m.ch.map(cleanM).filter(Boolean) : [];
                if (!ch.length) ch = [cleanM(m.m) || DEF_MODEL].concat(DEF_CHAIN.slice(1));
                gCfg.ch = ch.filter((x, i) => ch.indexOf(x) === i).slice(0, 3); gCfg.m = gCfg.ch[0]; gCfg.o = m.o !== false;
                $('ja-gk').value = gCfg.k; gRender(); gOptLbl();
            } else if (k === 'ja-cps') {
                cps = arr([]).filter(x => Array.isArray(x) && typeof x[0] === 'string' && typeof x[1] === 'string').slice(0, 30); renderPrompts();
            } else if (k === 'ja-pos') {
                const p = g(null);
                if (p && isFinite(p.x) && isFinite(p.y)) placeAt(Number(p.x), Number(p.y)); else dock('reset');
            }
        } catch (er) { log('Không áp dụng được ' + k + ': ' + er.message, 'err'); }
    }
    function renderData() {
        const box = $('ja-data'), sc = box.scrollTop, desc = {};
        LS_KEYS.forEach(x => { desc[x[0]] = x[1]; });
        const ks = dataKeys(); let total = 0;
        const rows = ks.map(k => {
            const v = lsGet(k), sz = lsSize(v); total += sz;
            const ab = (a, ic, t) => '<button data-d="' + a + '" data-k="' + esc(k) + '" title="' + t + '">' + fa(ic) + '</button>';
            return '<div class="ja-room' + (k === dataSel ? ' pin' : '') + '"><b>' + esc(k) + '</b><small><span>' + esc(desc[k] || 'Khác') + '</span><span class="ja-badge">' + fmtB(sz) + '</span></small>' +
                '<div class="ja-act">' + ab('view', 'eye', 'Xem / sửa') + ab('copy', 'copy', 'Sao chép nội dung') + ab('dl', 'down', 'Tải về file json') + ab('del', 'trash', 'Xóa mục này') + '</div></div>';
        }).join('');
        let h = '<div class="ja-note" style="margin-bottom:6px">' + ks.length + ' mục · tổng ' + fmtB(total) + ' (localStorage của trang này). Sửa hoặc xóa sẽ áp dụng ngay vào tool đang chạy.</div>' +
            '<div class="ja-seg wrap" style="margin-bottom:8px"><button data-d="reload">' + fa('sync') + ' Tải lại</button><button data-d="delall" class="dg">' + fa('trash') + ' Xóa tất cả</button></div>';
        if (dataSel && lsGet(dataSel) !== null) {
            h += '<div class="ja-h" style="margin-top:0">Đang sửa: ' + esc(dataSel) + '</div><textarea id="ja-dt" spellcheck="false">' + esc(dataText(dataSel)) + '</textarea>' +
                (dataSel === 'ja-gm' ? '<div class="ja-note">API key được che bằng __KEEP__ (giữ nguyên). Gõ key mới vào đó nếu muốn đổi.</div>' : '') +
                '<div class="ja-seg" style="margin:6px 0 10px"><button data-d="save" class="on">' + fa('check') + ' Lưu thay đổi</button><button data-d="close">Đóng</button></div>';
        } else dataSel = null;
        h += rows || '<div class="ja-empty">Chưa có dữ liệu nào được lưu</div>';
        box.innerHTML = h; box.scrollTop = sc;
    }
    $('ja-data').addEventListener('click', e => {
        const b = e.target.closest('button[data-d]'); if (!b) return;
        const a = b.dataset.d, k = b.dataset.k;
        if (a === 'reload') { renderData(); }
        else if (a === 'view') { persistAll(); dataSel = k; renderData(); }
        else if (a === 'close') { dataSel = null; renderData(); }
        else if (a === 'copy') { const v = lsGet(k); if (v !== null) copyText(v, ['Đã sao chép', k]); }
        else if (a === 'dl') { const v = lsGet(k); if (v !== null) { downloadText(k + '.json', v, 'application/json'); log('Đã tải ' + k + '.json', 'ok'); } }
        else if (a === 'del') {
            if (!window.confirm('Xóa mục "' + k + '" khỏi localStorage? Tool sẽ quay về giá trị mặc định cho phần này.')) return;
            try { localStorage.removeItem(k); } catch (er) { }
            applyKey(k, false); if (dataSel === k) dataSel = null;
            log('Đã xóa ' + k + '.', 'warn'); renderData();
        }
        else if (a === 'delall') {
            if (!window.confirm('Xóa TOÀN BỘ dữ liệu tool (cài đặt, thống kê, phòng đã xong, nhật ký, API key, prompt…)? Không thể hoàn tác.')) return;
            const ks = dataKeys();
            ks.forEach(x => { try { localStorage.removeItem(x); } catch (er) { } });
            LS_KEYS.forEach(x => applyKey(x[0], false)); dataSel = null;
            log('Đã xóa ' + ks.length + ' mục dữ liệu của tool.', 'warn'); renderData();
        }
        else if (a === 'save') {
            const k2 = dataSel, raw = $('ja-dt').value; if (!k2) return;
            let val;
            if (LS_TYPE[k2]) {
                let o;
                try { o = JSON.parse(raw); } catch (er) { log('JSON không hợp lệ: ' + er.message, 'err'); return; }
                const isArr = Array.isArray(o);
                if (LS_TYPE[k2] === 'a' ? !isArr : (isArr || !o || typeof o !== 'object')) { log(k2 + ' phải là ' + (LS_TYPE[k2] === 'a' ? 'mảng [...]' : 'đối tượng {...}') + '.', 'err'); return; }
                if (k2 === 'ja-gm' && o.k === '__KEEP__') o.k = loadJSON('ja-gm', {}).k || '';
                val = JSON.stringify(o);
            } else val = raw.trim();
            try { localStorage.setItem(k2, val); } catch (er) { log('Không lưu được: ' + er.message, 'err'); return; }
            applyKey(k2, true);
            log('Đã lưu và áp dụng ' + k2 + '.', 'ok'); renderData();
        }
    });

    /* ====================== LOGIC GỐC ====================== */
    window.stopJoinAll = function () { stop(); };
    window.JoinAllReport = function () {
        const rows = Array.from(info.values()).map(x => ({ Lop: x.TenLop, Mon: x.TenMonHoc, Bai: x.TenBaiHoc, KetQua: done.get(x.BaiHocLopID) || 'chưa xong', Link: x.link }));
        console.table(rows);
        log('Đã in báo cáo ' + rows.length + ' phòng ra Console (F12).');
        return rows;
    };
    $('ja-report').onclick = () => { window.JoinAllReport(); $('ja-tabs').children[1].click(); };

    const origWSGet = window.WSGet;
    const hook = function (cb, dll, fn, ...args) {
        if (fn === 'HocSinh_BaiHoc_Tools' && args[1] === 'TN26_GetHSPhongHoc') {
            try { noteListCall({ dll: dll, fn: fn, args: args }); } catch (e) { }
        }
        return origWSGet.call(this, cb, dll, fn, ...args);
    };
    window.WSGet = hook;

    function callKey(args) {
        let s; const seen = new WeakSet();
        try { s = JSON.stringify(args, (k, v) => { if (typeof v === 'function') return undefined; if (v && typeof v === 'object') { if (seen.has(v)) return undefined; seen.add(v); } return v; }); } catch (e) { s = 'n' + args.length; }
        // bỏ phần ngày giờ để cùng một bộ lọc không bị coi là nhiều bộ lọc khác nhau
        return String(s).replace(/\d{4}-\d{2}-\d{2}[T ]\d{1,2}:\d{2}(:\d{2})?(\.\d+)?/g, 'D').replace(/\d{1,2}\/\d{1,2}\/\d{4}/g, 'D').slice(0, 3000);
    }
    function noteListCall(c) {
        const k = callKey(c.args), isNew = !listCalls.has(k);
        listCalls.delete(k); listCalls.set(k, c);   // luôn giữ bản mới nhất
        while (listCalls.size > 6) listCalls.delete(listCalls.keys().next().value);
        if (!listCall) { listCall = c; log('Đã bắt được lệnh lấy danh sách phòng.', 'ok'); }
        else if (isNew) log('Bắt thêm 1 bộ lọc danh sách (tổng ' + listCalls.size + ' bộ lọc: Hiện tại / Sắp tới…), tool sẽ quét gộp tất cả.', 'ok');
    }
    // tự bấm qua tab "Sắp tới" (và "Hiện tại") của trang để bắt bộ lọc, rồi trả về tab đang xem
    let probeAt = 0;
    async function probeUpcoming(force) {
        if (!force && Date.now() - probeAt < 20 * 60000) return;
        probeAt = Date.now();
        try {
            const want = [/sắp\s*tới|sắp\s*diễn\s*ra|sắp\s*mở|upcoming/i, /hiện\s*tại|đang\s*(diễn\s*ra|mở)|current/i];
            const vis = el => el.offsetParent !== null || (el.getClientRects && el.getClientRects().length > 0);
            const all = Array.from(document.querySelectorAll('a,button,li,[role=tab],[role=button],label,span,div,h3,h4')).filter(el => !root.contains(el) && vis(el));
            const cls = el => (el.className && el.className.baseVal !== undefined) ? '' : String(el.className || '');
            const isAct = el => { for (let p = el, i = 0; p && i < 3; p = p.parentElement, i++) { if (/(^|\s)(active|selected|current|checked|is-active)(\s|$)/i.test(cls(p)) || p.getAttribute('aria-selected') === 'true') return true; } return false; };
            const found = [];
            want.forEach(re => {
                const cand = all.filter(el => { const t = (el.textContent || '').trim(); return t.length > 0 && t.length < 40 && re.test(t) && !Array.from(el.children).some(ch => re.test(ch.textContent || '')); });
                if (cand.length) found.push(cand[0]);
            });
            if (!found.length) { log('Không thấy tab "Sắp tới" trên trang. Hãy tự bấm sang tab Sắp tới 1 lần để tool bắt bộ lọc.', 'warn'); return; }
            found.sort((a, b) => (isAct(a) ? 1 : 0) - (isAct(b) ? 1 : 0));   // tab đang xem bấm sau cùng để trả về như cũ
            const before = listCalls.size;
            for (const el of found) { (el.closest('a,button,li,[role=tab],label') || el).click(); await sleep(1800); }
            if (listCalls.size === before) log('Đã bấm thử tab Sắp tới nhưng chưa bắt thêm bộ lọc nào. Hãy tự bấm sang tab Sắp tới 1 lần.', 'warn');
        } catch (e) { }
    }

    function wsCall(dll, fn, ...args) {
        return new Promise(resolve => {
            let fin = false;
            const timer = setTimeout(() => { if (!fin) { fin = true; resolve({ ErrorNumber: -1, ErrorMessage: 'Timeout' }); } }, CMD_TIMEOUT_MS);
            try {
                origWSGet(function (rs) { if (fin) return; fin = true; clearTimeout(timer); resolve(rs); }, dll, fn, ...args);
            } catch (e) {
                if (!fin) { fin = true; clearTimeout(timer); resolve({ ErrorNumber: -2, ErrorMessage: e.message }); }
            }
        });
    }

    async function fetchRooms() {
        if (!listCall) return null;
        const calls = Array.from(listCalls.values()); if (!calls.length) calls.push(listCall);
        const results = await Promise.all(calls.map(c => wsCall(c.dll, c.fn, ...c.args)));
        const okRs = results.filter(r => r && r.ErrorNumber == 0);
        if (!okRs.length) { const rs = results[0] || {}; log('Lấy danh sách lỗi: ' + (rs.ErrorMessage || rs.ErrorNumber), 'warn'); noteFail(rs.ErrorMessage || rs.ErrorNumber); return null; }
        if (okRs.length < results.length) log('Có ' + (results.length - okRs.length) + '/' + results.length + ' bộ lọc danh sách bị lỗi, vẫn dùng phần còn lại.', 'warn');
        const rooms = [], seenId = new Set(); let now = null;
        okRs.forEach(rs => {
            try { rs.Data.getTable('Data').toJson().forEach(r => { const k = String(r.BaiHocLopID); if (!seenId.has(k)) { seenId.add(k); rooms.push(r); } }); } catch (e) { }
            if (!now) { try { now = toDate(rs.Data.getTable('ThoiGianLoc').toJson()[0].GioHienTai); } catch (e) { } }
        });
        if (!now) now = new Date();
        lastRooms = { rooms, now, at: Date.now() };
        rooms.forEach(r => { const k = restored.get(String(r.BaiHocLopID)); if (k && !done.has(r.BaiHocLopID)) done.set(r.BaiHocLopID, k); });
        noteOk();
        detectChanges(lastRooms, seeded);
        checkNew(lastRooms);
        dailyDigest(lastRooms);
        return lastRooms;
    }

    // Tìm nút làm mới của chính trang (để tự bấm thay người dùng)
    function findPageRefresh() {
        const re = /refresh|reload|sync|lam.?moi|làm mới|fa-redo|fa-rotate|arrow-clockwise|arrow-repeat|mdi-autorenew/i;
        const els = document.querySelectorAll('button,a,[role=button],i,span,svg');
        for (const el of els) {
            if (root.contains(el) || !el.offsetParent) continue;
            const sig = [el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className, el.title, el.id, el.getAttribute('aria-label'), el.getAttribute('data-original-title'), el.getAttribute('onclick')].join(' ');
            if (re.test(sig)) return el.closest('button,a,[role=button]') || el;
        }
        return null;
    }

    async function refreshNow() {
        const b = $('ja-refresh');
        if (b.classList.contains('spin')) return;
        b.classList.add('spin');
        try {
            if (!listCall) {
                const btn = findPageRefresh();
                if (btn) { log('Đang tự bấm nút làm mới của trang…'); btn.click(); await sleep(2000); }
                if (!listCall) { log('Chưa bắt được lệnh lấy danh sách. Hãy bấm nút làm mới trên trang 1 lần.', 'warn'); return; }
            }
            await probeUpcoming(true);
            const data = await fetchRooms();
            if (!data) return;
            stats.total = data.rooms.length;
            stats.pending = data.rooms.filter(r => isPending(r, data.now)).length;
            log('Đã làm mới: ' + data.rooms.length + ' phòng, cần xử lý: ' + stats.pending, 'ok');
            wake = true; // đánh thức vòng lặp nếu đang nghỉ
            renderStats(); refreshRoomsView();
        } finally { b.classList.remove('spin'); }
    }

    function isPending(r, now) {
        if (isIgnored(r)) return false;
        if (r.LaKiemTra && ktAnswer.get(r.BaiHocLopID) !== true) return false;
        if (notStarted(r, now)) return false;
        if (r.ThoiGianKetThuc && toDate(r.ThoiGianKetThuc) < now) return false;
        return !r.DaVaoPhong || !done.has(r.BaiHocLopID);
    }

    async function hoiKiemTra(r) {
        if (ktAnswer.has(r.BaiHocLopID)) return;
        if (ktAll !== null) { ktAnswer.set(r.BaiHocLopID, ktAll); return; }
        const a = await askModal(r);
        if (a === 'all') ktAll = true;
        else if (a === 'none') ktAll = false;
        const ok = (a === 'y' || a === 'all');
        ktAnswer.set(r.BaiHocLopID, ok);
        log('Kiểm tra "' + r.TenBaiHoc + '" (' + r.TenLop + '): ' + (ok ? 'ĐỒNG Ý vào' : 'bỏ qua'), ok ? 'ok' : '');
    }

    function demTu(html) {
        const d = document.createElement('div'); d.innerHTML = html;
        const text = d.textContent || '';
        return (typeof countWords === 'function') ? countWords(text) : (text.trim() ? text.trim().split(/\s+/).length : 0);
    }

    async function xuLyPhong(r, myLoop) {
        const tag = '[' + r.TenLop + ' | ' + r.TenMonHoc + ']';
        const store = '0', gv = String(r.BaiHocGiaoVienID);
        info.set(r.BaiHocLopID, Object.assign({ link: '#/JoinRoom/' + gv + '/' + r.LopID + '/' + r.BaiHocLopID + '/' + (r.LaKiemTra ? 'true' : 'false') + '/0' }, r));

        const r1 = await wsCall(DLL, 'ElearningCheckRoom', gv, String(r.BaiHocLopID), r.LaKiemTra ? '1' : '0', store, df_DateTime_SQL(new Date()));
        if (r1.ErrorNumber != 0) { stats.err++; log(tag + ' CheckRoom lỗi: ' + (r1.ErrorMessage || r1.ErrorNumber), 'err'); noteFail(r1.ErrorMessage || r1.ErrorNumber); return false; }
        let bhhs = null;
        try {
            const t = r1.Data.getTable('tbVaoPhong');
            if (t) { const rows = t.toJson(); if (rows.length > 0 && !rows[0].DaVaoPhong) { log(tag + ' chưa vào phòng', 'warn'); return false; } }
        } catch (e) { }
        try { if (r1.Data.getTable('BHHS')) bhhs = r1.Data.getTable('BHHS').toJson()[0]; } catch (e) { }

        const r2 = await wsCall(DLL, 'ElearningInit', gv, store);
        if (r2.ErrorNumber != 0) { stats.err++; log(tag + ' Init lỗi: ' + (r2.ErrorMessage || r2.ErrorNumber), 'err'); noteFail(r2.ErrorMessage || r2.ErrorNumber); return false; }
        log(tag + ' ✅ đã vào', 'ok');

        if (r.LaKiemTra) { markDone(r.BaiHocLopID, 'vaophongKT'); log(tag + ' (Kiểm tra) chỉ vào phòng, không làm bài'); return true; }
        if (done.has(r.BaiHocLopID)) return true;
        if (bhhs && bhhs.ThoiGianXemBai > 0) { markDone(r.BaiHocLopID, 'daxacnhan'); log(tag + ' đã xác nhận từ trước'); return true; }

        let bh = null;
        try { bh = r2.Data.getTable('BaiHoc').toJson()[0]; } catch (e) { }
        if (!bh || bh.KhongHienBaiHoc || bh.LaKiemTra || ((bh.NoiDungBaiHoc + '').length == 0) || !bhhs || !bhhs.BaiHocHSID) {
            markDone(r.BaiHocLopID, 'khongcan');
            log(tag + ' không có phần xác nhận đọc');
            return true;
        }

        let thoiGian = demTu(bh.NoiDungBaiHoc + '') / 30 + 5;
        const soGiay = parseInt((new Date(bhhs.GioHienHanh) - new Date(bhhs.GioVao)) / 1000);
        thoiGian = (Number.isNaN(soGiay) || soGiay > thoiGian) ? 5 : thoiGian - soGiay;
        thoiGian = Math.max(5, Math.ceil(thoiGian)) + 1;
        log(tag + ' có phần xác nhận, chờ ' + thoiGian + 's rồi gửi');
        await sleep(thoiGian * 1000);
        if (!running || myLoop !== loopId) return false;

        const dt = generateDatable(["TYPE", "SetThoiGianXemBai", "BaiHocHSID", bhhs.BaiHocHSID]);
        const r3 = await wsCall(DLL, 'SP_ThongKeBaiHoc_HS_ChiTiet', dt);
        if (r3.ErrorNumber != 0) { stats.err++; log(tag + ' Xác nhận lỗi: ' + (r3.ErrorMessage || r3.ErrorNumber), 'err'); noteFail(r3.ErrorMessage || r3.ErrorNumber); return false; }
        markDone(r.BaiHocLopID, 'xacnhan');
        log(tag + ' ✅ đã xác nhận đọc xong', 'ok');
        return true;
    }

    // nghỉ có thể bị đánh thức; khi nghỉ lâu thì ping giữ phiên 4 phút/lần
    async function restWait(sec, myLoop) {
        wake = false;
        for (let i = 1; i <= sec && running && myLoop === loopId && !wake; i++) {
            await sleep(1000);
            if (cfg.keep && i % 240 === 0 && i < sec) {
                const d = await fetchRooms();
                if (d) {
                    stats.total = d.rooms.length; renderStats();
                    if (d.rooms.some(r => isPending(r, d.now) && (tries.get(r.BaiHocLopID) || 0) < MAX_TRY)) wake = true;
                }
            }
        }
        wake = false;
    }
    // xem trước: liệt kê việc tool SẼ làm, không gửi lệnh nào lên máy chủ
    function printPlan(data) {
        const now = data.now, n = now.getTime();
        const open = r => !notStarted(r, now) && (!r.ThoiGianKetThuc || toDate(r.ThoiGianKetThuc) >= now);
        const todo = [], ktGo = [], ask = [];
        let nIgn = 0, nDone = 0, nWait = 0;
        data.rooms.forEach(r => {
            if (done.has(r.BaiHocLopID)) { nDone++; return; }
            if (isIgnored(r)) { nIgn++; return; }
            if (!open(r)) { nWait++; return; }
            if (r.LaKiemTra) {
                if (ktAnswer.get(r.BaiHocLopID) === true) ktGo.push(r);
                else if (!r.DaVaoPhong && !ktAnswer.has(r.BaiHocLopID)) ask.push(r);
                return;
            }
            if (isPending(r, now)) todo.push(r);
        });
        const ord = (a, b) => { const p = (isPinned(b) ? 1 : 0) - (isPinned(a) ? 1 : 0); if (p) return p; const ea = endMs(a), eb = endMs(b); return ea === eb ? 0 : (ea < eb ? -1 : 1); };
        todo.sort(ord); ktGo.sort(ord); ask.sort(ord);
        log('XEM TRƯỚC (không gửi lệnh): ' + todo.length + ' bài học sẽ vào phòng, ' + ktGo.length + ' phòng kiểm tra đã đồng ý, ' + ask.length +
            ' phòng kiểm tra sẽ hỏi bạn; đã xong ' + nDone + ', bỏ qua ' + nIgn + ', chưa mở/hết hạn ' + nWait + '.', 'warn');
        const lines = [].concat(
            todo.map(r => [r, 'vào phòng + xác nhận đọc nếu có']),
            ktGo.map(r => [r, 'vào phòng kiểm tra (không làm bài)']),
            ask.map(r => [r, 'hỏi bạn trước khi vào']));
        lines.slice(0, 25).forEach(l => {
            const r = l[0];
            log('  • ' + (isPinned(r) ? '★ ' : '') + '[' + r.TenLop + ' | ' + r.TenMonHoc + '] ' + r.TenBaiHoc + ' → ' + l[1] +
                (r.ThoiGianKetThuc ? ' (' + fmtLeft(toDate(r.ThoiGianKetThuc).getTime() - n) + ')' : ''));
        });
        if (lines.length > 25) log('  … và ' + (lines.length - 25) + ' phòng nữa.');
    }
    async function dryPlan() {
        if (!listCall) { log('Chưa bắt được lệnh lấy danh sách. Hãy bấm nút làm mới trên trang 1 lần.', 'warn'); return; }
        const d = await fetchRooms();
        if (!d) return;
        stats.total = d.rooms.length; renderStats(); refreshRoomsView(); printPlan(d);
        root.querySelector('.ja-tab[data-v="log"]').click();
    }

    async function main(myLoop) {
        if (typeof origWSGet !== 'function' || typeof df_DateTime_SQL !== 'function' || typeof generateDatable !== 'function') {
            log('Thiếu WSGet / df_DateTime_SQL / generateDatable - hãy chạy trên trang đã đăng nhập.', 'err');
            running = false; setStatus('stop', 'Lỗi môi trường');
            hideVietSchoolFeatures();
            return;
        }
        if (!listCall) {
            setStatus('wait', 'Chờ bạn bấm nút làm mới…');
            log('Đang chờ lệnh lấy danh sách. Hãy bấm nút làm mới 1 lần…', 'warn');
            let nAuto = 0, tAuto = 0;
            while (running && myLoop === loopId && !listCall) {
                await sleep(500);
                if (!listCall && nAuto < 6 && ++tAuto >= 12) {
                    tAuto = 0; nAuto++;
                    const bt = findPageRefresh();
                    if (bt) { log('Tự bấm nút làm mới của trang để lấy lệnh danh sách…'); bt.click(); }
                }
            }
        }
        while (running && myLoop === loopId) {
            setStatus('run', 'Đang chạy');
            await probeUpcoming(false);
            const data = await fetchRooms();
            if (!data) {
                failRun++;
                const wt = Math.min(60, 5 * Math.pow(2, Math.min(failRun - 1, 4)));
                log('Lấy danh sách thất bại (lần ' + failRun + '), thử lại sau ' + wt + ' giây.', 'warn');
                setStatus('wait', 'Lỗi kết nối - thử lại sau ' + wt + 's');
                await restWait(wt, myLoop);
                continue;
            }
            if (failRun > 0) { log('Đã kết nối lại sau ' + failRun + ' lần lỗi.', 'ok'); failRun = 0; }
            stats.total = data.rooms.length;
            if (cfg.dry) {
                const sig = data.rooms.map(r => r.BaiHocLopID + ':' + (done.has(r.BaiHocLopID) ? 1 : 0) + (isIgnored(r) ? 'i' : '') + (isPinned(r) ? 'p' : '') + (r.DaVaoPhong ? 'v' : '')).join(',');
                if (sig !== lastPlanSig) { lastPlanSig = sig; printPlan(data); }
                stats.pending = data.rooms.filter(r => isPending(r, data.now)).length;
                setStatus('wait', 'Xem trước - không gửi lệnh');
                await restWait(cfg.rest, myLoop);
                continue;
            }
            const askList = data.rooms.filter(r => r.LaKiemTra && !isIgnored(r) && !r.DaVaoPhong && !ktAnswer.has(r.BaiHocLopID) &&
                !notStarted(r, data.now) &&
                (!r.ThoiGianKetThuc || toDate(r.ThoiGianKetThuc) >= data.now));
            for (const r of askList) await hoiKiemTra(r);

            const pending = data.rooms.filter(r => isPending(r, data.now) && (tries.get(r.BaiHocLopID) || 0) < MAX_TRY)
                .sort((a, b) => (isPinned(b) ? 1 : 0) - (isPinned(a) ? 1 : 0));
            stats.pending = pending.length;
            log('Tổng ' + data.rooms.length + ' phòng, cần xử lý: ' + pending.length);

            if (pending.length === 0) {
                log('stop ' + cfg.rest + 's');
                setStatus('wait', 'Nghỉ ' + cfg.rest + ' giây rồi quét lại');
                tries = new Map();
                await restWait(cfg.rest, myLoop);
                continue;
            }
            const batch = pending.slice(0, cfg.batch);
            log('Chạy ' + batch.length + ' phòng cùng lúc');
            await Promise.all(batch.map(r => { tries.set(r.BaiHocLopID, (tries.get(r.BaiHocLopID) || 0) + 1); return xuLyPhong(r, myLoop).then(ok => { if (running && myLoop === loopId) { if (ok) failed.delete(r.BaiHocLopID); else failed.add(r.BaiHocLopID); } }); }));
        }
        if (myLoop === loopId) { running = false; setStatus('stop', 'Đã dừng'); }
        log('Đã dừng.');
    }

    // ---- phiên đăng nhập / mạng ----
    const SESSION_RE = /401|403|unauthor|forbidden|login|đăng nhập|token|session|phiên|hết hạn/i;
    function noteFail(msg) {
        if (!navigator.onLine) return;
        failStreak++;
        if (!sessionWarned && (SESSION_RE.test(String(msg)) || failStreak >= 3)) {
            sessionWarned = true;
            notify('Có thể đã hết phiên đăng nhập', 'Nhiều lệnh liên tiếp bị lỗi. Tool đang thử tự phục hồi; nếu không được, hãy tải lại trang, đăng nhập lại rồi dán lại script.');
        }
        if (cfg.recover && !recovering && (SESSION_RE.test(String(msg)) || failStreak >= 3) && Date.now() - lastRecover > 60000) recover();
    }
    // tự phục hồi: lấy lại lệnh danh sách bằng cách bấm nút làm mới của trang, rồi thử lấy danh sách
    async function recover() {
        if (recovering) return false;
        recovering = true; lastRecover = Date.now();
        const old = listCall;
        try {
            log('Đang thử phục hồi kết nối…', 'warn');
            listCall = null;
            const btn = findPageRefresh();
            if (btn) { btn.click(); for (let i = 0; i < 10 && !listCall; i++) await sleep(500); }
            if (!listCall) listCall = old;
            const d = await fetchRooms();
            if (d) { log('Đã phục hồi kết nối.', 'ok'); failRun = 0; wake = true; return true; }
            log('Chưa phục hồi được. Nếu đã hết phiên đăng nhập, hãy tải lại trang, đăng nhập rồi dán lại script.', 'warn');
            return false;
        } finally { recovering = false; }
    }
    function noteOk() { failStreak = 0; sessionWarned = false; }
    const onOffline = () => notify('Mất kết nối mạng', 'Script tạm thời không gọi được máy chủ.');
    const onOnline = () => { notify('Đã có mạng lại', 'Script sẽ tự quét lại.'); wake = true; };
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);

    // ---- giữ màn hình không ngủ ----
    async function setWake(on, quiet) {
        try {
            if (on) {
                if (!('wakeLock' in navigator)) throw new Error('trình duyệt không hỗ trợ');
                if (!wl) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); }
            } else if (wl) { await wl.release(); wl = null; }
        } catch (e) { if (!quiet) log('Wake Lock không khả dụng: ' + e.message, 'warn'); }
    }
    const onVis = () => { if (document.visibilityState === 'visible' && cfg.wake && !wl) setWake(true, true); };
    document.addEventListener('visibilitychange', onVis);
    if (cfg.wake) setWake(true, true);

    // ---- thử lại phòng lỗi / xuất CSV ----
    function retryFailed() {
        const n = failed.size;
        tries = new Map(); failed.clear(); stats.err = 0; wake = true;
        log('Thử lại ' + n + ' phòng lỗi ngay.', 'ok');
        if (!running) start();
    }
    function exportCsv() {
        const rows = lastRooms ? lastRooms.rooms : Array.from(info.values());
        if (!rows.length) { log('Chưa có dữ liệu để xuất - bấm nút làm mới trước.', 'warn'); return; }
        const now = new Date(srvNow());
        const q = v => { let t = String(v == null ? '' : v); if (/^[=+\-@]/.test(t)) t = "'" + t; return '"' + t.replace(/"/g, '""') + '"'; };
        const lines = [['Lớp', 'Môn', 'Bài học', 'Loại', 'Bắt đầu', 'Hạn chót', 'Trạng thái', 'Link'].map(q).join(',')].concat(rows.map(x =>
            [x.TenLop, x.TenMonHoc, x.TenBaiHoc, x.LaKiemTra ? 'Kiểm tra' : 'Bài học', x.ThoiGianBatDau, x.ThoiGianKetThuc, roomStatus(x, now)[0], roomLink(x)].map(q).join(',')));
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }));
        a.download = 'phonghoc_' + new Date().toISOString().slice(0, 10) + '.csv';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        log('Đã xuất CSV ' + rows.length + ' phòng.', 'ok');
    }

    // ---- phím tắt ----
    const onKey = e => {
        if (!e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.code === 'KeyJ') toggleRoot();
        else if (e.code === 'KeyR') refreshNow();
        else if (e.code === 'KeyK') palOpen();
        else if (e.code === 'KeyS') { askPerm(); running ? stop() : start(); }
        else return;
        e.preventDefault();
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('beforeunload', persistAll);

    // ================= MUSIC: phát nhạc / video bằng link =================
    const MU_KEY = 'ja-music';
    // Link file config trên GitHub (raw). Có thể đổi ngay trong tab Music mà không cần sửa script.
    const MU_CFG_URL = 'https://raw.githubusercontent.com/TanhIsMe/VSchoolX/refs/heads/main/music.json';
    const MU_DEF = (() => {
        const a = [];
        for (let i = 1; i <= 17; i++) a.push(['SoundHelix Song ' + i, 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-' + i + '.mp3']);
        [['Big Buck Bunny', 'BigBuckBunny'], ['Elephants Dream', 'ElephantsDream'], ['For Bigger Blazes', 'ForBiggerBlazes'], ['For Bigger Escapes', 'ForBiggerEscapes'],
        ['For Bigger Fun', 'ForBiggerFun'], ['For Bigger Joyrides', 'ForBiggerJoyrides'], ['For Bigger Meltdowns', 'ForBiggerMeltdowns'], ['Sintel', 'Sintel'],
        ['Subaru Outback', 'SubaruOutbackOnStreetAndDirt'], ['Tears of Steel', 'TearsOfSteel'], ['Volkswagen GTI Review', 'VolkswagenGTIReview'],
        ['We Are Going On Bullrun', 'WeAreGoingOnBullrun'], ['What Car Can You Get For A Grand', 'WhatCarCanYouGetForAGrand']
        ].forEach(x => a.push([x[0] + ' (mp4)', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/' + x[1] + '.mp4']));
        return a.map((x, i) => ({ id: 'd' + (i + 1), s: 'r', t: x[0], u: x[1] }));
    })();
    const mu = (() => {
        const d = loadJSON(MU_KEY, null), o = { list: MU_DEF.map(x => Object.assign({}, x)), cur: -1, vol: 80, rep: 'all', sh: false, cu: '', rv: '' };
        if (d && Array.isArray(d.list)) {
            o.list = d.list.filter(x => x && typeof x.u === 'string' && /^https?:\/\//i.test(x.u)).slice(0, 5000).map(x => ({ id: String(x.id || Math.random().toString(36).slice(2)), s: x.s === 'r' ? 'r' : '', t: String(x.t || 'Bài hát').slice(0, 120), u: x.u }));
            if (typeof d.cu === 'string') o.cu = d.cu.slice(0, 300);
            if (typeof d.rv === 'string') o.rv = d.rv.slice(0, 40);
            if (Number.isInteger(d.cur) && d.cur >= -1 && d.cur < o.list.length) o.cur = d.cur;
            if (isFinite(d.vol)) o.vol = Math.max(0, Math.min(100, Math.round(d.vol)));
            if (['off', 'all', 'one'].indexOf(d.rep) >= 0) o.rep = d.rep;
            o.sh = !!d.sh;
        }
        return o;
    })();
    const muSave = () => saveJSON(MU_KEY, mu);
    const mV = document.createElement('video');
    mV.playsInline = true; mV.preload = 'metadata'; mV.controls = false; mV.volume = mu.vol / 100;
    $('ja-m-stage').appendChild(mV);
    let muSeeking = false, muErrRun = 0, muWant = false;
    const muFmt = s => { if (!isFinite(s) || s < 0) return '0:00'; s = Math.floor(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
    const muHost = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
    function muNameFrom(u) {
        try { const seg = decodeURIComponent(new URL(u).pathname.split('/').filter(Boolean).pop() || ''); const n = seg.replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[-_+]+/g, ' ').trim(); if (n) return n.slice(0, 80); } catch (e) { }
        return muHost(u) || 'Bài hát';
    }
    function muSyncCtl() {
        const playing = !mV.paused && !mV.ended;
        $('ja-m-pp').innerHTML = fa(playing ? 'pause' : 'play');
        $('ja-m-sh').classList.toggle('on', mu.sh);
        const r = $('ja-m-rep'); r.classList.toggle('on', mu.rep !== 'off'); r.innerHTML = fa('repeat') + (mu.rep === 'one' ? '<sup style="font-size:9px;font-weight:800">1</sup>' : '');
        r.title = 'Lặp lại: ' + (mu.rep === 'off' ? 'tắt' : mu.rep === 'all' ? 'cả danh sách' : 'một bài');
        $('ja-m-vol').value = mu.vol; $('ja-m-vv').textContent = mu.vol + '%';
        root.querySelectorAll('#ja-m-list .ja-eq').forEach(e => e.classList.toggle('off', !playing));
    }
    function muSyncNow() {
        const t = mu.list[mu.cur];
        $('ja-m-title').textContent = t ? t.t : 'Chưa phát';
        $('ja-m-sub').textContent = t ? ((mu.cur + 1) + ' / ' + mu.list.length + ' · ' + muHost(t.u)) : 'Chọn một bài trong danh sách bên dưới';
        muSyncCtl();
    }
    function muRenderList() {
        const box = $('ja-m-list'); if (!box) return;
        const q = ($('ja-m-q').value || '').trim().toLowerCase(), playing = !mV.paused && !mV.ended;
        $('ja-m-cnt').textContent = mu.list.length + ' bài';
        const rows = [];
        mu.list.forEach((t, i) => {
            if (q && (t.t + ' ' + t.u).toLowerCase().indexOf(q) < 0) return;
            const on = i === mu.cur;
            rows.push('<div class="ja-mi' + (on ? ' on' : '') + '" data-i="' + i + '"><span class="n">' + (on ? '<span class="ja-eq' + (playing ? '' : ' off') + '"><i></i><i></i><i></i></span>' : (i + 1)) + '</span>' +
                '<span class="t">' + esc(t.t) + '<small>' + esc(muHost(t.u) + ' · ' + t.u) + '</small></span>' +
                '<button data-a="cp" title="Sao chép link">' + fa('copy') + '</button><button data-a="rm" title="Xóa khỏi danh sách">' + fa('xmark') + '</button></div>');
        });
        box.innerHTML = rows.join('') || '<div class="ja-empty" style="padding:24px 0">' + (mu.list.length ? 'Không có bài khớp' : 'Danh sách trống - dán link ở trên để thêm bài') + '</div>';
    }
    function muPlay(i) {
        const n = mu.list.length; if (!n) return;
        i = ((i % n) + n) % n; mu.cur = i; const t = mu.list[i];
        muWant = true; mV.src = t.u;
        const pr = mV.play(); if (pr && pr.catch) pr.catch(e => { if (e && e.name === 'AbortError') return; if (e && e.name === 'NotAllowedError') { muWant = false; toast('Music', 'Trình duyệt chặn tự phát - bấm nút ▶ để phát.'); } });
        $('ja-m-stage').classList.remove('vid'); $('ja-m-seek').value = 0; $('ja-m-cur').textContent = '0:00'; $('ja-m-dur').textContent = '0:00';
        muSave(); muSyncNow(); muRenderList();
        try { if ('mediaSession' in navigator && typeof MediaMetadata === 'function') navigator.mediaSession.metadata = new MediaMetadata({ title: t.t, artist: 'VietSchoolTool' }); } catch (e) { }
    }
    function muStep(dir) {
        const n = mu.list.length; if (!n) return;
        if (mu.sh && n > 1) { let k; do { k = Math.floor(Math.random() * n); } while (k === mu.cur); muPlay(k); } else muPlay(mu.cur < 0 ? 0 : mu.cur + dir);
    }
    function muToggle() {
        if (mu.cur < 0 || !mV.src) { muPlay(Math.max(0, mu.cur)); return; }
        if (mV.paused) { muWant = true; const pr = mV.play(); if (pr && pr.catch) pr.catch(() => { }); } else { muWant = false; mV.pause(); }
    }
    mV.addEventListener('play', muSyncCtl); mV.addEventListener('pause', () => { muSyncCtl(); });
    mV.addEventListener('playing', () => { muErrRun = 0; muSyncCtl(); });
    mV.addEventListener('loadedmetadata', () => { $('ja-m-stage').classList.toggle('vid', mV.videoWidth > 0); $('ja-m-dur').textContent = muFmt(mV.duration); });
    mV.addEventListener('durationchange', () => { $('ja-m-dur').textContent = muFmt(mV.duration); });
    mV.addEventListener('timeupdate', () => {
        $('ja-m-cur').textContent = muFmt(mV.currentTime);
        if (!muSeeking && mV.duration > 0 && isFinite(mV.duration)) $('ja-m-seek').value = Math.round(mV.currentTime / mV.duration * 1000);
    });
    mV.addEventListener('ended', () => {
        const n = mu.list.length;
        if (mu.rep === 'one') { mV.currentTime = 0; mV.play().catch(() => { }); return; }
        if (mu.rep === 'off' && !mu.sh && mu.cur >= n - 1) { muWant = false; muSyncCtl(); muRenderList(); return; }
        muStep(1);
    });
    mV.addEventListener('error', () => {
        const t = mu.list[mu.cur]; if (!t || !mV.getAttribute('src')) return;
        muErrRun++;
        toast('Music', 'Không phát được "' + t.t + '" - link hỏng, bị chặn (CORS/CSP) hoặc trình duyệt không hỗ trợ định dạng này.', 'warn');
        if (muWant && muErrRun < Math.min(5, mu.list.length)) later_mu(() => muStep(1), 600);
    });
    let muTimers = [];
    function later_mu(f, ms) { muTimers.push(setTimeout(f, ms)); }
    const sk = $('ja-m-seek');
    sk.addEventListener('pointerdown', () => { muSeeking = true; });
    sk.addEventListener('input', () => { muSeeking = true; if (mV.duration > 0 && isFinite(mV.duration)) $('ja-m-cur').textContent = muFmt(sk.value / 1000 * mV.duration); });
    sk.addEventListener('change', () => { if (mV.duration > 0 && isFinite(mV.duration)) mV.currentTime = sk.value / 1000 * mV.duration; muSeeking = false; });
    $('ja-m-pp').onclick = muToggle;
    $('ja-m-next').onclick = () => muStep(1);
    $('ja-m-prev').onclick = () => { if (mV.currentTime > 4) mV.currentTime = 0; else muStep(-1); };
    $('ja-m-sh').onclick = () => { mu.sh = !mu.sh; muSave(); muSyncCtl(); };
    $('ja-m-rep').onclick = () => { mu.rep = mu.rep === 'off' ? 'all' : mu.rep === 'all' ? 'one' : 'off'; muSave(); muSyncCtl(); };
    $('ja-m-vol').oninput = e => { mu.vol = +e.target.value; mV.volume = mu.vol / 100; $('ja-m-vv').textContent = mu.vol + '%'; muSave(); };
    $('ja-m-q').oninput = muRenderList;
    $('ja-m-add').onclick = () => {
        const urls = $('ja-m-url').value.split(/[\s,]+/).filter(Boolean), nm = $('ja-m-name').value.trim();
        if (!urls.length) { toast('Music', 'Hãy dán link mp3 / mp4 / mov... vào ô trên.'); return; }
        let ok = 0, bad = 0, yt = false;
        urls.forEach(u => {
            if (!/^https?:\/\//i.test(u)) { bad++; return; }
            if (/(^|\.)(youtube\.com|youtu\.be|spotify\.com|soundcloud\.com)\//i.test(u.replace(/^https?:\/\//i, ''))) { bad++; yt = true; return; }
            mu.list.push({ id: 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t: (urls.length === 1 && nm) ? nm.slice(0, 80) : muNameFrom(u), u }); ok++;
        });
        if (ok) { muSave(); $('ja-m-url').value = ''; $('ja-m-name').value = ''; muRenderList(); muSyncNow(); const b = $('ja-m-list'); b.lastElementChild && b.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
        toast('Music', ok ? ('Đã thêm ' + ok + ' bài' + (bad ? ', bỏ qua ' + bad + ' link không hợp lệ' : '') + '.') : (yt ? 'Link YouTube / Spotify / SoundCloud không phát trực tiếp được, cần link file (.mp3, .mp4...).' : 'Link phải bắt đầu bằng http:// hoặc https://.'));
    };
    $('ja-m-reset').onclick = () => {
        if (!confirm('Khôi phục 30 bài mẫu? Danh sách hiện tại sẽ bị thay thế.')) return;
        mV.pause(); mV.removeAttribute('src'); mV.load(); muWant = false;
        mu.list = MU_DEF.map(x => Object.assign({}, x)); mu.cur = -1; mu.rv = ''; muSave(); muSyncNow(); muRenderList(); muSync(false);
    };
    $('ja-m-clr').onclick = () => {
        if (!mu.list.length || !confirm('Xóa toàn bộ danh sách phát?')) return;
        mV.pause(); mV.removeAttribute('src'); mV.load(); muWant = false;
        mu.list = []; mu.cur = -1; muSave(); muSyncNow(); muRenderList();
    };
    $('ja-m-list').addEventListener('click', ev => {
        const row = ev.target.closest('.ja-mi'); if (!row) return;
        const i = +row.dataset.i, b = ev.target.closest('button[data-a]');
        if (b && b.dataset.a === 'cp') { copyText(mu.list[i].u, ['Music', 'Đã sao chép link bài hát.']); return; }
        if (b && b.dataset.a === 'rm') {
            const wasCur = i === mu.cur;
            mu.list.splice(i, 1);
            if (wasCur) { mV.pause(); mV.removeAttribute('src'); mV.load(); muWant = false; mu.cur = -1; } else if (i < mu.cur) mu.cur--;
            muSave(); muSyncNow(); muRenderList(); return;
        }
        if (i === mu.cur && mV.src) muToggle(); else muPlay(i);
    });
    try {
        if ('mediaSession' in navigator) {
            const h = (a, f) => { try { navigator.mediaSession.setActionHandler(a, f); } catch (e) { } };
            h('play', () => { if (mV.paused) muToggle(); }); h('pause', () => { if (!mV.paused) muToggle(); });
            h('previoustrack', () => muStep(-1)); h('nexttrack', () => muStep(1));
        }
    } catch (e) { }
    function musicDestroy() {
        muTimers.forEach(clearTimeout); muWant = false;
        try { mV.pause(); mV.removeAttribute('src'); mV.load(); mV.remove(); } catch (e) { }
        try { if ('mediaSession' in navigator) { ['play', 'pause', 'previoustrack', 'nexttrack'].forEach(a => { try { navigator.mediaSession.setActionHandler(a, null); } catch (e) { } }); navigator.mediaSession.metadata = null; } } catch (e) { }
    }
    async function muSync(manual) {
        const url = (mu.cu || MU_CFG_URL || '').trim();
        if (!/^https?:\/\//i.test(url)) { if (manual) toast('Music', 'Chưa có link config hợp lệ (cần bắt đầu bằng https://).'); return; }
        const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 12000);
        try {
            const r = await fetch(url, { cache: 'no-store', signal: ac.signal });
            if (!r.ok) throw new Error('HTTP ' + r.status);
            const d = await r.json();
            const tr = Array.isArray(d) ? d : d && d.tracks;
            if (!Array.isArray(tr)) throw new Error('thiếu mảng "tracks"');
            const ver = String(d && !Array.isArray(d) && d.version != null ? d.version : '');
            if (!manual && ver && ver === mu.rv) return;   // cùng phiên bản config -> không đổi gì
            const list = tr.filter(x => x && typeof x.u === 'string' && /^https?:\/\//i.test(x.u) && x.enabled !== false).slice(0, 500)
                .map((x, i) => ({ id: 'r' + i, s: 'r', t: String(x.t || x.title || muNameFrom(x.u)).slice(0, 120), u: x.u }));
            if (!list.length) throw new Error('config không có bài hợp lệ');
            const keep = mu.list[mu.cur] && mu.list[mu.cur].u;
            mu.list = list.concat(mu.list.filter(x => x.s !== 'r'));
            mu.cur = keep ? mu.list.findIndex(x => x.u === keep) : -1;
            mu.rv = ver; muSave(); muSyncNow(); muRenderList();
            if (d && d.message) toast('Music', String(d.message).slice(0, 160));
            else if (manual) toast('Music', 'Đã đồng bộ ' + list.length + ' bài từ config.');
        } catch (e) {
            if (manual) toast('Music', 'Không đồng bộ được: ' + ((e && e.message) || e) + '. Giữ nguyên danh sách hiện tại.', 'warn');
        } finally { clearTimeout(tm); }
    }
    $('ja-m-cu').value = mu.cu || MU_CFG_URL;
    $('ja-m-cu').onchange = e => { const v = e.target.value.trim(); mu.cu = (v === MU_CFG_URL) ? '' : v.slice(0, 300); muSave(); };
    $('ja-m-sync').onclick = () => { const v = $('ja-m-cu').value.trim(); mu.cu = (v === MU_CFG_URL) ? '' : v.slice(0, 300); muSave(); muSync(true); };
    later_mu(() => muSync(false), 1500);
    muSyncNow(); muRenderList();

    // ---- đóng & gỡ script ----
    function destroy() {
        running = false; loopId++; persistAll(); runMark = 0;
        window.removeEventListener('beforeunload', persistAll);
        clearInterval(tickTimer);
        document.removeEventListener('keydown', onKey);
        document.removeEventListener('visibilitychange', onVis);
        window.removeEventListener('offline', onOffline);
        window.removeEventListener('online', onOnline);
        window.removeEventListener('resize', onResize);
        try { if (wl) wl.release(); } catch (e) { }
        try { if (actx) actx.close(); } catch (e) { }
        if (window.WSGet === hook) window.WSGet = origWSGet;
        delete window.stopJoinAll; delete window.JoinAllReport;
        closeSzBox(); closeLb();
        root.remove(); style.remove(); tc.remove(); espDestroy(); loginDestroy(); musicDestroy();
        delete window.__joinAllGui;
    }

    function start() {
        if (running) return;
        running = true; loopId++; runMark = Date.now();
        setStatus('run', 'Đang chạy');
        main(loopId);
    }
    function stop() {
        if (!running) return;
        running = false; loopId++; persistAll(); runMark = 0;
        setStatus('stop', 'Đã dừng');
        log('Đã yêu cầu dừng.', 'warn');
    }
    $('ja-refresh').onclick = refreshNow;
    $('ja-retry').onclick = retryFailed;
    $('ja-csv').onclick = exportCsv;
    $('ja-close').onclick = () => smoothOut(root, destroy);
    $('ja-toggle').onclick = () => { askPerm(); running ? stop() : start(); };

    function hideVietSchoolFeatures() {
        const vsIds = ['ja-toggle', 'ja-refresh', 'ja-retry', 'ja-report', 'ja-csv', 'ja-stats', 'ja-bar'];
        vsIds.forEach(id => { const el = $(id); if (el) el.style.display = 'none'; });
        ['rooms', 'stat', 'esp'].forEach(v => {
            const tab = root.querySelector('.ja-tab[data-v="' + v + '"]');
            if (tab) tab.style.display = 'none';
        });
        const toolTab = root.querySelector('.ja-tab[data-v="tool"]');
        if (toolTab && !toolTab.classList.contains('on')) toolTab.click();
        setStatus('stop', 'Lỗi môi trường (chỉ giữ AI & tiện ích)');
    }

    setStatus('idle', 'Sẵn sàng');
    restoreLog();
    if (cfg.dry) log('Chế độ XEM TRƯỚC đang BẬT: tool chỉ liệt kê, không vào phòng. Tắt ở tab Cài đặt.', 'warn');
    const isVSEnv = typeof origWSGet === 'function' && typeof df_DateTime_SQL === 'function' && typeof generateDatable === 'function';
    if (!isVSEnv) {
        log('Không phát hiện môi trường VietSchool (hoặc chưa đăng nhập) - đã tự động ẩn các tính năng VietSchool, chỉ giữ lại AI Chat, Tab Màu, Dữ liệu và Cài đặt.', 'warn');
        hideVietSchoolFeatures();
    } else {
        log('GUI sẵn sàng. Bấm "Bắt đầu" rồi bấm nút làm mới trên trang.', 'ok');
        start(); // giữ hành vi gốc: tự chạy khi dán script
    }
})();
