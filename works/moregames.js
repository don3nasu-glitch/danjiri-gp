/* ムーンステップサーガ作品一覧（全ゲーム共通・各アプリに同梱して使う）
   使い方: moregames.js を script タグで読み込み（または inject.py で埋め込み）、ボタンから DonGames.open({self: 自分のApp Store ID, age: 自分の年齢区分})
   - データは works.json（同梱の予備 BUNDLE＋ネットから最新の「データだけ」を読む。プログラムは読まない）
   - 配信前の作品は from（日本時間）まで出さない。値段は出さない（App Store に任せる）
   - 17+ の作品は 17+ のアプリの中だけで出す（だんじり競艇の works.js と同じ決まり）
   - 元: danjiri-gp/works/moregames.src.js → python3 build.py で moregames.js を作る */
(function () {
  var BASE = 'https://don3nasu-glitch.github.io/danjiri-gp/works/';
  var BUNDLE = {"v":1,"title":"ムーンステップサーガ作品一覧","updated":"2026-12-31","works":[{"id":6828413430,"name":"だんじりGP − ムーンステップサーガ","age":12,"desc":"怪獣が乱入する、だんじりのド派手レース","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6828413430.jpg","url":"https://apps.apple.com/jp/app/id6828413430","desc_en":"A wild danjiri race with crashing kaiju"},{"id":6837031727,"name":"だんじり競艇GP","age":4,"desc":"だんじりを乗せたボートで最大6人の水上レース","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6837031727.jpg?v=1231","url":"https://apps.apple.com/jp/app/id6837031727","desc_en":"Danjiri boats racing on water, up to 6 players"},{"id":6842988177,"name":"だんチャリGP","age":9,"desc":"だんじり×自転車で崖沿いの激坂を下るレース","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6842988177.jpg?v=1231","url":"https://apps.apple.com/jp/app/id6842988177","from":"2026-12-12","desc_en":"Danjiri x bicycle racing down cliffside slopes"},{"id":6845341385,"name":"家賃から逃げろ！ヘリ子とプタ夫","age":4,"desc":"だんじりGP外伝の放置ゲーム","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6845341385.jpg","url":"https://apps.apple.com/jp/app/id6845341385","desc_en":"Run from the rent! An idle game with Putao and Heliko"},{"id":6845340967,"name":"神人生すごろく","age":9,"desc":"プタ夫とヘリ子のボケとツッコミ人生すごろく","url":"https://apps.apple.com/jp/app/id6845340967","from":"2027-01-01","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6845340967.jpg","desc_en":"A comedy board game of life with Putao and Heliko"},{"id":6843532739,"name":"ツキホリ","age":9,"desc":"押しっぱなしで止まらない、月を掘り出す作業ゲーム","url":"https://apps.apple.com/jp/app/id6843532739","from":"2026-12-19","icon":"https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d7/db/a5/d7dba56d-5339-0f8a-6f1b-dea5b2e5062b/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/192x192bb.jpg","desc_en":"Hold to dig up the moon. Hard to stop"},{"id":6835316687,"name":"落とし物パニック！","age":4,"desc":"落とし物は持ち主に戻るのか？作戦パズル","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6835316687.jpg","url":"https://apps.apple.com/jp/app/id6835316687","desc_en":"Will the lost item find its owner? A strategy puzzle"},{"id":6837020617,"name":"空耳放送局","age":9,"desc":"英語が日本語に聞こえてまう空耳クイズ","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6837020617.jpg","url":"https://apps.apple.com/jp/app/id6837020617","desc_en":"A quiz where English sounds like Japanese"},{"id":6835306905,"name":"蒼炎弾幕 シューティング","age":9,"desc":"宇宙船で弾幕をくぐる縦スクロールSTG","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6835306905.jpg","url":"https://apps.apple.com/jp/app/id6835306905","desc_en":"A vertical shooter through bullet storms in space"},{"id":6835296731,"name":"月読みの眼 霊感・ESPテスト","age":4,"desc":"5枚から月を当てる直感力テスト","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6835296731.jpg","url":"https://apps.apple.com/jp/app/id6835296731","desc_en":"Find the moon among 5 cards. An intuition test"},{"id":6818454546,"name":"月の道 謎解き","age":4,"desc":"知識ではなく、気づきで解く謎解き","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6818454546.jpg","url":"https://apps.apple.com/jp/app/id6818454546","desc_en":"Puzzles solved by insight, not knowledge"},{"id":6825784940,"name":"Moonstep English","age":4,"desc":"毎日3分、話せる英語へ","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6825784940.jpg","url":"https://apps.apple.com/jp/app/id6825784940","desc_en":"Speak English with 3 minutes a day"},{"id":6791851222,"name":"国家資格 シカクイロ","age":4,"desc":"資格アイドルと覚える国家資格","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6791851222.jpg","url":"https://apps.apple.com/jp/app/id6791851222","desc_en":"Study for national exams with idol singers"},{"id":6798515325,"name":"月夜の歩数計","age":4,"desc":"歩くほど物語が進む歩数計","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6798515325.jpg?v=1231","url":"https://apps.apple.com/jp/app/id6798515325","desc_en":"A pedometer where walking moves the story"},{"id":6837015171,"name":"宛先は爆心地","age":17,"desc":"善意が爆弾を運ぶ爆破パズル","url":"https://apps.apple.com/jp/app/id6837015171","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6837015171.jpg","desc_en":"Good intentions deliver the bomb. A demolition puzzle"},{"id":6837015398,"name":"標的は真下","age":17,"desc":"月光が悪だけを貫く魔導光線パズル","url":"https://apps.apple.com/jp/app/id6837015398","icon":"https://don3nasu-glitch.github.io/danjiri-gp/works/icons/6837015398.jpg","desc_en":"Moonlight strikes only the wicked. A beam puzzle"}],"_memo":"12/09：値段は書かない（App Store の表示に任せる）。配信前の作品は from（日本時間の日付）まで一覧に出さない。12/12：アイコンは works/icons/ に置く（アプリのアイコンを変えたらここも差し替える）。17+の作品は17+のアプリの中だけで出す。全ゲームのタイトル画面から moregames.js で開く。"};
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
      var tx = el('div', 'dgm-tx'), ds = (o.E && a.desc_en) ? a.desc_en : a.desc; tx.appendChild(el('div', 'dgm-nm', a.name)); if (ds) tx.appendChild(el('div', 'dgm-sb', ds));
      var gt = el('div', 'dgm-gt', 'App Store');
      it.appendChild(im); it.appendChild(tx); it.appendChild(gt);
      it.onclick = function () { go(a.id); };
      ls.appendChild(it);
    });
    ls.appendChild(el('div', 'dgm-ft', o.E ? 'Opens the App Store' : 'タップするとApp Storeが開きます'));
  }
  function open(o) {
    o = o || {}; cur = o; load();
    if (!document.getElementById('dgm-css')) { var s = el('style'); s.id = 'dgm-css'; s.textContent = css; document.head.appendChild(s); }
    var old = document.getElementById('dgm'); if (old) old.remove();
    var box = el('div'); box.id = 'dgm'; box.setAttribute('translate', 'no');
    var hd = el('div', 'dgm-hd'); var E = o.lang ? o.lang() === 'en' : (document.documentElement.lang ? /^en/.test(document.documentElement.lang) : en); o.E = E; hd.appendChild(el('div', 'dgm-tt', E ? 'Moonstep Saga Games' : (data.title || 'ムーンステップサーガ作品一覧')));
    var x = el('div', 'dgm-x', E ? 'Close' : 'とじる'); x.onclick = close; hd.appendChild(x);
    box.appendChild(hd); box.appendChild(el('div', 'dgm-ls'));
    ['pointerdown', 'touchstart', 'mousedown', 'keydown'].forEach(function (k) { box.addEventListener(k, function (e) { e.stopPropagation(); }); });
    document.body.appendChild(box); render(o);
  }
  function close() { var b = document.getElementById('dgm'); if (b) b.remove(); cur = null; if (window.DonGames.onclose) window.DonGames.onclose(); }
  /* タイトル画面にボタンを付ける: DonGames.attach({self, age, title:'#title', pos:'bl'|'br'|'tl'|'tr', lang:()=>'ja'|'en'})
     ボタンはタイトル画面の要素の中に置くので、タイトルが消えると一緒に消える */
  function attach(o) {
    if (!document.getElementById('dgb-css')) { var s = el('style'); s.id = 'dgb-css';
      s.textContent = '.dgm-btn{position:absolute;z-index:50;background:rgba(10,14,34,.78);border:1px solid #d9b24c;color:#ffe9a8;font:800 13px/1 "Hiragino Sans","Noto Sans JP",sans-serif;padding:9px 13px;border-radius:999px;letter-spacing:.02em;box-shadow:0 2px 8px rgba(0,0,0,.35);cursor:pointer;-webkit-tap-highlight-color:transparent;white-space:nowrap;margin:0;text-transform:none;width:auto;height:auto;min-width:0;min-height:0;text-align:center}' +
        '.dgm-btn.bl{left:calc(env(safe-area-inset-left) + 12px);bottom:calc(env(safe-area-inset-bottom) + 12px)}.dgm-btn.br{right:calc(env(safe-area-inset-right) + 12px);bottom:calc(env(safe-area-inset-bottom) + 12px)}' +
        '.dgm-btn.tl{left:calc(env(safe-area-inset-left) + 12px);top:calc(env(safe-area-inset-top) + 12px)}.dgm-btn.tr{right:calc(env(safe-area-inset-right) + 12px);top:calc(env(safe-area-inset-top) + 12px)}' +
        '.dgm-btn.inline{position:relative;display:inline-block;margin:10px auto 0}';
      document.head.appendChild(s); }
    var L = function () { var l = o.lang ? o.lang() : ((document.documentElement.lang || (en ? 'en' : 'ja')).slice(0, 2)); return l === 'en' ? 'More games' : 'ほかのゲーム'; };
    function put() {
      var t = typeof o.title === 'string' ? document.querySelector(o.title) : o.title; if (!t) return;
      var b = t.querySelector(':scope > .dgm-btn');
      if (!b) {
        if (o.pos !== 'inline' && getComputedStyle(t).position === 'static') t.style.position = 'relative';
        b = document.createElement('button'); b.type = 'button'; b.className = 'dgm-btn ' + (o.pos || 'bl'); b.setAttribute('translate', 'no'); if (o.css) b.style.cssText += ';' + o.css;
        ['pointerdown', 'touchstart', 'mousedown', 'pointerup', 'touchend', 'mouseup'].forEach(function (k) { b.addEventListener(k, function (e) { e.stopPropagation(); }); });
        b.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); open({ self: o.self, age: o.age, lang: o.lang }); });
        t.appendChild(b);
      }
      var x = L(); if (b.textContent !== x) b.textContent = x;
    }
    put(); setInterval(put, 800);
  }
  /* 評価のお願い（Apple標準の画面。1回だけ。アプリ版でだけ動く）: DonGames.review() を「うれしい場面」で呼ぶ
     minDays: はじめて遊んだ日から何日目以降で出すか */
  function review(o) {
    try {
      o = o || {}; var k = 'dg_rv', f = 'dg_first';
      if (localStorage.getItem(k)) return;
      var now = Date.now(), first = +localStorage.getItem(f) || 0; if (!first) { localStorage.setItem(f, now); first = now; }
      if (o.minDays && now - first < o.minDays * 864e5) return;
      var R = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.InAppReview; if (!R) return;
      localStorage.setItem(k, '1'); setTimeout(function () { try { R.requestReview(); } catch (e) {} }, o.delay || 2000);
    } catch (e) {}
  }
  try { if (!localStorage.getItem('dg_first')) localStorage.setItem('dg_first', Date.now()); } catch (e) {}
  window.DonGames = { open: open, close: close, preload: load, attach: attach, review: review };
})();
