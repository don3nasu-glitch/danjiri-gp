/* ムーンステップサーガ作品一覧（全ゲーム共通・各アプリに同梱して使う）
   使い方: <script src="moregames.js"></script> を入れ、ボタンから DonGames.open({self: 自分のApp Store ID, age: 自分の年齢区分})
   - データは works.json（同梱の予備 BUNDLE＋ネットから最新の「データだけ」を読む。プログラムは読まない）
   - 配信前の作品は from（日本時間）まで出さない。値段は出さない（App Store に任せる）
   - 17+ の作品は 17+ のアプリの中だけで出す（だんじり競艇の works.js と同じ決まり）
   - 元: danjiri-gp/works/moregames.src.js → python3 build.py で moregames.js を作る */
(function () {
  var BASE = 'https://don3nasu-glitch.github.io/danjiri-gp/works/';
  var BUNDLE = __BUNDLE__;
  var data = BUNDLE, tried = false;
  function load() {
    if (tried) return; tried = true;
    try {
      var c = new AbortController(); setTimeout(function () { c.abort(); }, 4000);
      fetch(BASE + 'works.json?t=' + Math.floor(Date.now() / 6e5), { cache: 'no-store', signal: c.signal }).then(function (r) { return r.json(); })
        .then(function (j) { if (j && j.works && j.works.length) { data = j; if (cur) render(cur); } }).catch(function () {});
    } catch (e) {}
  }
  var en = !/^ja/i.test((navigator.language || 'ja'));
  var css = '#dgm,#dgm *{box-sizing:border-box;margin:0;text-align:left;text-transform:none;letter-spacing:normal}#dgm{position:fixed;inset:0;z-index:2147483000;background:rgba(6,8,24,.94);display:flex;flex-direction:column;align-items:center;font-family:"Hiragino Sans","Noto Sans JP",sans-serif;color:#fff;-webkit-user-select:none;user-select:none}' +
    '#dgm .dgm-hd{width:100%;max-width:920px;gap:10px;display:flex;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top) + 10px) 14px 8px;box-sizing:border-box}' +
    '#dgm .dgm-tt{font-weight:900;font-size:clamp(13px,4.3vw,19px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;color:#ffd35a;letter-spacing:.04em;text-shadow:0 2px 0 #5a2a00}' +
    '#dgm .dgm-x{font-size:15px;font-weight:700;color:#fff;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:20px;padding:7px 14px;white-space:nowrap;flex:none}' +
    '#dgm .dgm-ls{width:100%;max-width:920px;flex:1;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:8px;align-content:start;-webkit-overflow-scrolling:touch;padding:4px 12px calc(env(safe-area-inset-bottom) + 14px);box-sizing:border-box}' +
    '#dgm .dgm-it{display:flex;align-items:center;gap:12px;background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.04));border:1px solid rgba(255,215,90,.28);border-radius:14px;padding:9px 10px}' +
    '#dgm .dgm-ic{width:56px;height:56px;border-radius:14px;flex:none;background:#223;object-fit:cover}' +
    '#dgm .dgm-tx{flex:1;min-width:0}#dgm .dgm-nm{font-weight:800;font-size:14.5px;line-height:1.3}' +
    '#dgm .dgm-sb{font-size:12px;color:#c9d2ff;margin-top:3px;line-height:1.3}' +
    '#dgm .dgm-gt{flex:none;font-weight:900;font-size:12px;color:#1a1000;background:linear-gradient(180deg,#ffe27a,#f0a800);border-radius:16px;padding:6px 10px;white-space:nowrap}' +
    '#dgm .dgm-ft{grid-column:1/-1;font-size:11px;color:#8890b8;text-align:center;margin:6px 0 0}';
  var cur = null;
  function today() { var d = new Date(Date.now() + 9 * 3600e3); return d.toISOString().slice(0, 10); }
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.textContent = h; return e; }
  function go(id) {
    var cap = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform();
    if (cap) location.href = 'itms-apps://apps.apple.com/app/id' + id;
    else window.open('https://apps.apple.com/jp/app/id' + id, '_blank', 'noopener');
  }
  function render(o) {
    var box = document.getElementById('dgm'); if (!box) return;
    var ls = box.querySelector('.dgm-ls'); ls.innerHTML = '';
    var age = o.age || 4, td = today();
    data.works.filter(function (a) { var g = a.age || 4; return a.id !== o.self && (!a.from || td >= a.from) && (g < 17 ? g <= Math.max(age, 12) : age >= 17); }).forEach(function (a) {
      var it = el('div', 'dgm-it'), im = el('img', 'dgm-ic');
      im.src = a.icon || (BASE + 'icons/' + a.id + '.jpg'); im.alt = '';
      im.onerror = function () { im.removeAttribute('src'); };
      var tx = el('div', 'dgm-tx'); tx.appendChild(el('div', 'dgm-nm', a.name)); if (a.desc) tx.appendChild(el('div', 'dgm-sb', a.desc));
      var gt = el('div', 'dgm-gt', 'App Store');
      it.appendChild(im); it.appendChild(tx); it.appendChild(gt);
      it.onclick = function () { go(a.id); };
      ls.appendChild(it);
    });
    ls.appendChild(el('div', 'dgm-ft', en ? 'Opens the App Store' : 'タップするとApp Storeが開きます'));
  }
  function open(o) {
    o = o || {}; cur = o; load();
    if (!document.getElementById('dgm-css')) { var s = el('style'); s.id = 'dgm-css'; s.textContent = css; document.head.appendChild(s); }
    var old = document.getElementById('dgm'); if (old) old.remove();
    var box = el('div'); box.id = 'dgm'; box.setAttribute('translate', 'no');
    var hd = el('div', 'dgm-hd'); hd.appendChild(el('div', 'dgm-tt', en ? 'Moonstep Saga Games' : (data.title || 'ムーンステップサーガ作品一覧')));
    var x = el('div', 'dgm-x', en ? 'Close' : 'とじる'); x.onclick = close; hd.appendChild(x);
    box.appendChild(hd); box.appendChild(el('div', 'dgm-ls'));
    ['pointerdown', 'touchstart', 'mousedown', 'keydown'].forEach(function (k) { box.addEventListener(k, function (e) { e.stopPropagation(); }); });
    document.body.appendChild(box); render(o);
  }
  function close() { var b = document.getElementById('dgm'); if (b) b.remove(); cur = null; if (window.DonGames.onclose) window.DonGames.onclose(); }
  window.DonGames = { open: open, close: close, preload: load };
})();
