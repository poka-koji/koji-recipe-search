/* =========================================================
   ページの動き（ふだんは触らなくてOK）
   レシピを増やすときは recipes.js だけを書きかえてください。
   ========================================================= */
(function () {
  "use strict";

  /* ---------- リンクしてよいサイト ----------
     リールのリンクは、ここに書いたサイトのものだけ表示されます。
     増やすときは、https:// からサイト名までを1行足します（最後に / はつけない）
     例： "https://www.youtube.com", */
  var ALLOWED_SITES = [
    "https://www.instagram.com",
    "https://instagram.com",
  ];

  var $ = function (id) { return document.getElementById(id); };

  /* ---------- ほかのサイトに埋めこまれたときの対策 ----------
     このページがほかのサイトの中に表示されていたら、中身を隠して
     「このページを開く」ボタンだけを出します（だまして押させる悪用を防ぐ） */
  if (window.top !== window.self) {
    document.documentElement.classList.add("is-framed");
    var framed = document.createElement("div");
    framed.className = "framed-notice";
    framed.innerHTML = '<p>このページは、ほかのサイトの中では表示できません。</p>';
    var openLink = document.createElement("a");
    openLink.href = location.href;
    openLink.target = "_top";
    openLink.rel = "noopener";
    openLink.textContent = "ぽか　麹レシピを開く";
    framed.appendChild(openLink);
    document.body.appendChild(framed);
    return; // ここから下（レシピの表示）は動かさない
  }
  var SITE = "ぽか　麹レシピ";

  // recipes.js のデータ（書き忘れがあっても止まらないように）
  var KOJI = typeof KOJI_TYPES !== "undefined" ? KOJI_TYPES : [];
  var DISH = typeof DISH_TYPES !== "undefined" ? DISH_TYPES : [];
  var ALL_REELS = typeof REELS !== "undefined" ? REELS : []; // ※ 安全なリンクだけにしぼるのは下の safeLink で
  var ALL_CARDS = typeof CARDS !== "undefined" ? CARDS : [];

  var MODES = {
    koji: { types: KOJI, label: "麹の種類にもどる" },
    dish: { types: DISH, label: "料理の種類にもどる" },
  };

  // 文字をそのまま表示するための安全対策
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // リンクと画像の安全チェック（変なアドレスはページに出さない）
  // リンク：上の ALLOWED_SITES のサイトだけ ／ 画像：images/ フォルダの中のものだけ
  function safeLink(u) {
    try {
      var url = new URL(String(u == null ? "" : u).trim());
      var ok = url.protocol === "https:" && ALLOWED_SITES.indexOf(url.origin) !== -1 && !url.username && !url.password;
      return ok ? url.href : "";
    } catch (e) { return ""; } // アドレスとして読めないもの
  }
  function safeImage(u) {
    u = String(u == null ? "" : u).trim();
    return /^images\/[\w.\-]+\.(jpe?g|png|webp|gif)$/i.test(u) ? u : "";
  }

  // koji: "醤油麹" でも koji: ["醤油麹", "塩麹"] でも読めるようにする
  function names(v) {
    if (v == null) return [];
    return (Array.isArray(v) ? v : [v])
      .map(function (x) { return String(x).trim(); })
      .filter(Boolean);
  }
  function matches(item, mode, name) { return names(item[mode]).indexOf(name) !== -1; }
  function reelsOf(mode, name) { return ALL_REELS.filter(function (r) { return matches(r, mode, name) && safeLink(r.url); }); }
  function cardsOf(mode, name) { return ALL_CARDS.filter(function (c) { return matches(c, mode, name); }); }

  /* ---------- リンクの確認（自分用） ----------
     表示できないリンクのリールがあったら、レシピ名を知らせます。
     パソコンの中のファイルを開いたときか、アドレスの最後に ?check をつけたときだけ出ます */
  if (location.protocol === "file:" || /[?&]check/.test(location.search)) {
    var badReels = ALL_REELS.filter(function (r) { return !safeLink(r.url); });
    if (badReels.length) {
      var warn = document.createElement("div");
      warn.className = "load-error";
      warn.innerHTML = "<b>リンクを確認してください（" + badReels.length + "件）</b>" +
        "<p>Instagram以外のリンクか、書きまちがいがあるため、次のリールは表示していません。</p>" +
        badReels.map(function (r) { return "<p>・" + esc(r.title || "（タイトルなし）") + "</p>"; }).join("");
      document.querySelector("main").prepend(warn);
    }
  }

  /* ---------- お知らせ（Instagramアプリ内だけ表示） ---------- */
  var inInstagram = /Instagram/i.test(navigator.userAgent);
  var forceNotice = /[?&]notice/.test(location.search); // 確認用：アドレスの最後に ?notice
  var noticeClosed = false;
  try { noticeClosed = sessionStorage.getItem("noticeClosed") === "1"; } catch (e) {}
  if ((inInstagram || forceNotice) && !noticeClosed) $("notice").hidden = false;
  $("noticeClose").addEventListener("click", function () {
    $("notice").hidden = true;
    try { sessionStorage.setItem("noticeClosed", "1"); } catch (e) {}
  });

  /* ---------- 料理カードの絵（線画） ---------- */
  var ICONS = {
    bowl:  '<path d="M7 21h26a13 11 0 0 1-26 0Z"/><path d="M14 33h12"/><path d="M15 15c0-2 2-2 2-4M21 15c0-2 2-2 2-4"/>',
    plate: '<ellipse cx="20" cy="24" rx="15" ry="6"/><ellipse cx="20" cy="23" rx="8" ry="2.6"/><path d="M15 16c1-3 4-5 7-4M23 12c2 0 3 1 3 3"/>',
    cup:   '<path d="M9 16h18v8a9 9 0 0 1-18 0Z"/><path d="M27 18h2.5a3.5 3.5 0 0 1 0 7H27"/><path d="M14 11c0-2 2-2 2-4M20 11c0-2 2-2 2-4"/>',
  };
  function icon(key) {
    return '<svg class="dish-icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[key] || ICONS.bowl) + "</svg>";
  }

  /* ---------- STEP1：カードを並べる ---------- */
  function choiceCard(mode, t) {
    var count = reelsOf(mode, t.name).length + cardsOf(mode, t.name).length;
    var mark = mode !== "koji" ? icon(t.icon)
      : safeImage(t.image) ? '<img class="koji-photo" src="' + esc(safeImage(t.image)) + '" alt="" loading="lazy">' // 麹の小さな写真
      : '<span class="koji-dot" aria-hidden="true"></span>';
    var nameHtml = '<span class="choice-name">' + esc(t.name).replace(/・/g, "・<wbr>") + "</span>"; // 「・」のあとで改行
    return (
      '<li><button class="choice-card" data-mode="' + mode + '" data-name="' + esc(t.name) + '"' +
        ' data-accent="' + esc(t.color || "") + '"' + (count ? "" : " disabled") + ">" +
        '<span class="choice-top">' + nameHtml + mark + "</span>" + // 名前は左上・写真（絵）は右上
        (t.memo ? '<span class="choice-memo">' + esc(t.memo) + "</span>" : "") +
        '<span class="choice-count">' + (count ? "レシピ " + count + "件" : "準備中") + "</span>" +
      "</button></li>"
    );
  }
  $("kojiGrid").innerHTML = KOJI.map(function (t) { return choiceCard("koji", t); }).join("");
  $("dishGrid").innerHTML = DISH.map(function (t) { return choiceCard("dish", t); }).join("");
  // カードの色（#から始まる色の書き方だけ使う）
  document.querySelectorAll(".choice-card[data-accent]").forEach(function (el) {
    var c = el.dataset.accent;
    if (/^#[0-9a-f]{3,8}$/i.test(c)) el.style.setProperty("--accent", c);
  });

  var cameFromStep1 = false;
  function onChoice(e) {
    var btn = e.target.closest(".choice-card");
    if (!btn || btn.disabled) return;
    cameFromStep1 = true;
    location.hash = btn.dataset.mode + "/" + encodeURIComponent(btn.dataset.name); // STEP2 へ
  }
  $("kojiGrid").addEventListener("click", onChoice);
  $("dishGrid").addEventListener("click", onChoice);

  // 「麹からえらぶ」「料理からえらぶ」の切りかえ
  function setTab(mode) {
    var isDish = mode === "dish";
    $("tabKoji").setAttribute("aria-selected", String(!isDish));
    $("tabDish").setAttribute("aria-selected", String(isDish));
    $("kojiGrid").hidden = isDish;
    $("dishGrid").hidden = !isDish;
  }
  function chooseTab(mode) {
    // 履歴をふやさずにアドレスだけ変える（戻ったときに同じタブが出るように）
    // ※ パソコンのファイルを直接開いたときも動くように location.replace を使う
    if (location.hash === "#" + mode) setTab(mode);
    else location.replace("#" + mode);
  }
  $("tabKoji").addEventListener("click", function () { chooseTab("koji"); });
  $("tabDish").addEventListener("click", function () { chooseTab("dish"); });

  /* ---------- STEP2：リールとレシピカード ---------- */
  var current = null; // { mode, name, cards }

  function tagFor(item, mode) {
    // 麹からえらんだときは料理の種類、料理からえらんだときは麹の名前を小さく表示
    var other = mode === "koji" ? "dish" : "koji";
    var list = names(item[other]);
    return list.length ? '<span class="item-tag">' + esc(list.join("・")) + "</span>" : "";
  }

  function showStep2(mode, name) {
    var reels = reelsOf(mode, name);
    var cards = cardsOf(mode, name);
    current = { mode: mode, name: name, cards: cards };

    $("step2Title").textContent = name + "のレシピ";
    document.querySelectorAll(".back-label").forEach(function (el) { el.textContent = MODES[mode].label; });

    $("reelBlock").hidden = reels.length === 0;
    $("reelGrid").innerHTML = reels.map(function (r) {
      return (
        '<li><a class="reel-link" href="' + esc(safeLink(r.url)) + '" target="_blank" rel="noopener noreferrer">' +
          '<div class="thumb"><img src="' + esc(safeImage(r.image)) + '" alt="" loading="lazy">' +
          '<span class="thumb-tag">▶ リール</span></div>' +
          '<p class="item-title">' + esc(r.title) + "</p>" +
          tagFor(r, mode) +
        "</a></li>"
      );
    }).join("");

    $("cardBlock").hidden = cards.length === 0;
    $("cardGrid").innerHTML = cards.map(function (c, i) {
      return (
        '<li><button class="card-btn" data-index="' + i + '">' +
          '<div class="thumb"><img src="' + esc(safeImage(c.image)) + '" alt="" loading="lazy"></div>' +
          '<p class="item-title">' + esc(c.title) + "</p>" +
          tagFor(c, mode) +
        "</button></li>"
      );
    }).join("");

    $("emptyMsg").hidden = reels.length + cards.length > 0;
    $("step1").hidden = true;
    $("step2").hidden = false;
    document.title = name + "｜" + SITE;
  }

  function showStep1(mode) {
    current = null;
    closeViewer();
    setTab(mode);
    $("step2").hidden = true;
    $("step1").hidden = false;
    document.title = SITE + "｜レシピ検索";
  }

  // アドレスの「#koji/醤油麹」「#dish/副菜」「#dish」などを見て、出す画面を決める
  function route() {
    var parts = location.hash.replace(/^#/, "").split("/");
    var mode = MODES[parts[0]] ? parts[0] : "koji";
    var name = "";
    try { name = parts[1] ? decodeURIComponent(parts[1]) : ""; }
    catch (e) { name = ""; } // こわれた文字のアドレスは、最初の画面を出す
    var known = MODES[mode].types.some(function (t) { return t.name === name; });
    var step = name && known ? 2 : 1;
    if (step === 2) showStep2(mode, name); else showStep1(mode);
    if (step !== lastStep) window.scrollTo(0, 0); // 画面が切りかわったときだけ上へ
    lastStep = step;
  }
  var lastStep = 0;
  window.addEventListener("hashchange", route);

  function goBack() {
    if (!current) return;
    if (cameFromStep1) {
      // STEP1から来たときは、ブラウザの「戻る」と同じ動き（履歴がふえない）
      cameFromStep1 = false;
      history.back();
    } else {
      // 直接このページを開いたときは、同じ種類のSTEP1へ
      location.replace("#" + current.mode);
    }
  }
  $("backBtn").addEventListener("click", goBack);
  $("backBtn2").addEventListener("click", goBack);

  /* ---------- レシピカードを大きく見る ---------- */
  var viewer = $("viewer");
  var img = $("viewerImg");
  var index = 0;
  var lastFocus = null;

  function cards() { return (current && current.cards) || []; }

  function render() {
    var c = cards()[index];
    if (!c) return;
    img.src = safeImage(c.image);
    img.alt = c.title || "レシピカード";
    $("viewerTitle").textContent = c.title || "";
    $("viewerCount").textContent = (index + 1) + " / " + cards().length;
    $("viewerPrev").disabled = index === 0;
    $("viewerNext").disabled = index === cards().length - 1;
    resetZoom(); // 切りかえたら、もとの大きさから
  }

  function openViewer(i) {
    if (!(i >= 0 && i < cards().length && i === Math.floor(i))) return; // ありえない番号は開かない
    index = i;
    lastFocus = document.activeElement;
    render();
    viewer.hidden = false;
    checkPageZoom();
    document.body.style.overflow = "hidden";
    $("viewerClose").focus();
  }

  function closeViewer() {
    if (viewer.hidden) return;
    viewer.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  function move(step) {
    var next = index + step;
    if (next < 0 || next >= cards().length) { render(); return; }
    index = next;
    render();
  }

  $("cardGrid").addEventListener("click", function (e) {
    var btn = e.target.closest(".card-btn");
    if (btn) openViewer(Number(btn.dataset.index));
  });
  $("viewerClose").addEventListener("click", closeViewer);
  $("viewerPrev").addEventListener("click", function () { move(-1); });
  $("viewerNext").addEventListener("click", function () { move(1); });
  // 画像の外（暗いところ）をタップしても閉じる
  $("viewerStage").addEventListener("click", function (e) {
    if (e.target === this) closeViewer();
  });
  document.addEventListener("keydown", function (e) {
    if (viewer.hidden) return;
    if (e.key === "Escape") closeViewer();
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  });

  /* ズーム：2本の指で広げる、または2回タップ。ズーム中は1本の指で動かせる */
  var stage = $("viewerStage");
  var MAX_ZOOM = 4;
  var zoom = 1, px = 0, py = 0; // 大きさと、ずらした量

  // 画像を置ける場所（×ボタンの下からバーの上まで）と、ズーム前の画像のまん中
  function area() {
    var r = stage.getBoundingClientRect(), st = getComputedStyle(stage);
    var top = r.top + parseFloat(st.paddingTop), bottom = r.bottom - parseFloat(st.paddingBottom);
    return { left: r.left, right: r.right, top: top, bottom: bottom, cx: (r.left + r.right) / 2, cy: (top + bottom) / 2 };
  }
  // 画像が画面の外に行ってしまわないようにする
  function limit(p, size, room) {
    var max = Math.max(0, (size * zoom - room) / 2);
    return Math.min(max, Math.max(-max, p));
  }
  function applyZoom() {
    var a = area();
    px = limit(px, img.offsetWidth, a.right - a.left);
    py = limit(py, img.offsetHeight, a.bottom - a.top);
    img.style.transform = zoom === 1 ? "" : "translate(" + px + "px," + py + "px) scale(" + zoom + ")";
  }
  function resetZoom() { zoom = 1; px = py = 0; img.style.transform = ""; img.style.opacity = ""; }

  function fingers(e) {
    var p = e.touches[0], q = e.touches[1];
    return {
      d: Math.max(1, Math.hypot(p.clientX - q.clientX, p.clientY - q.clientY)),
      x: (p.clientX + q.clientX) / 2, y: (p.clientY + q.clientY) / 2,
    };
  }

  // 一覧をズームしたまま開いたときは、スマホのズームにまかせる（元の大きさに戻せるように）
  var vv = window.visualViewport;
  function checkPageZoom() { viewer.classList.toggle("page-zoomed", !!vv && vv.scale > 1.01); }
  if (vv) vv.addEventListener("resize", checkPageZoom);
  window.addEventListener("resize", function () { if (!viewer.hidden) resetZoom(); });

  // 指の動き：gesture は "swipe"（切りかえ・閉じる）／"pan"（ズーム中の移動）／"pinch"（ズーム）／""（なし）
  var gesture = "", sx = 0, sy = 0, dx = 0, dy = 0, startPx = 0, startPy = 0;
  var pinch = null, lastTap = { time: 0, x: 0, y: 0 };

  function startOne(t, kind) {
    gesture = kind;
    sx = t.clientX; sy = t.clientY; dx = dy = 0;
    startPx = px; startPy = py;
  }
  viewer.addEventListener("touchstart", function (e) {
    if (viewer.classList.contains("page-zoomed")) { gesture = ""; return; }
    img.style.transition = "none";
    if (e.touches.length === 1) {
      startOne(e.touches[0], zoom > 1 ? "pan" : "swipe");
    } else if (e.touches.length === 2) {
      if (gesture === "swipe") resetZoom(); // スワイプの途中で指がふえたら、位置をもどす
      gesture = "pinch";
      lastTap.time = 0;
      pinch = fingers(e);
      pinch.zoom = zoom; pinch.px = px; pinch.py = py;
    }
  }, { passive: true });

  viewer.addEventListener("touchmove", function (e) {
    if (gesture === "pinch" && e.touches.length >= 2) {
      var f = fingers(e), a = area();
      zoom = Math.min(MAX_ZOOM, Math.max(1, pinch.zoom * f.d / pinch.d));
      var k = zoom / pinch.zoom; // 指のまん中にある部分が、ずれないように
      px = f.x - a.cx - (pinch.x - a.cx - pinch.px) * k;
      py = f.y - a.cy - (pinch.y - a.cy - pinch.py) * k;
      applyZoom();
      return;
    }
    if (gesture !== "swipe" && gesture !== "pan") return;
    dx = e.touches[0].clientX - sx;
    dy = e.touches[0].clientY - sy;
    if (gesture === "pan") {
      px = startPx + dx; py = startPy + dy;
      applyZoom();
    } else if (Math.abs(dy) > Math.abs(dx) && dy > 0) {
      img.style.transform = "translateY(" + dy + "px)";
      img.style.opacity = String(Math.max(0.3, 1 - dy / 400));
    } else {
      img.style.transform = "translateX(" + dx + "px)";
    }
  }, { passive: true });

  viewer.addEventListener("touchend", function (e) {
    if (!gesture) return;
    if (gesture === "pinch") {
      if (e.touches.length >= 2) return;
      if (zoom < 1.05) resetZoom();
      // 指が1本残っていたら、そのまま動かせる（ズームしていなければ何もしない）
      if (e.touches.length === 1 && zoom > 1) startOne(e.touches[0], "pan");
      else { gesture = ""; img.style.transition = ""; }
      return;
    }
    var was = gesture;
    gesture = "";
    img.style.transition = "";
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) { // 動かしていない＝タップ
      if (was === "swipe") resetZoom();
      if (e.target === img) tap();
      return;
    }
    lastTap.time = 0;
    if (was === "pan") return;
    if (dy > 90 && Math.abs(dy) > Math.abs(dx)) closeViewer();
    else if (dx < -50) move(1);
    else if (dx > 50) move(-1);
    else resetZoom();
  });
  viewer.addEventListener("touchcancel", function () {
    gesture = "";
    img.style.transition = "";
    if (zoom < 1.05) resetZoom();
  });

  // 2回タップ：その場所を大きくする／もとにもどす
  function tap() {
    var now = Date.now();
    var twice = now - lastTap.time < 350 && Math.hypot(sx - lastTap.x, sy - lastTap.y) < 40;
    lastTap = { time: twice ? 0 : now, x: sx, y: sy };
    if (!twice) return;
    if (zoom > 1) { resetZoom(); return; }
    var a = area();
    zoom = 2.5;
    px = (sx - a.cx) * (1 - zoom);
    py = (sy - a.cy) * (1 - zoom);
    applyZoom();
  }

  route();
})();
