/* データが読みこめなかったときのお知らせ（書きまちがい・開き方のチェック用） */
if (window.top === window.self && (typeof KOJI_TYPES === "undefined" || !document.querySelector(".choice-card"))) {
  var box = document.createElement("div");
  box.className = "load-error";
  box.innerHTML =
    "<b>レシピが表示できませんでした</b>" +
    "<p>① Safari か Chrome で開いていますか？（Claudeアプリの中の画面では表示できません）</p>" +
    "<p>② recipes.js を書きかえたばかりなら、カンマ忘れや全角の記号がないか確認してね。</p>";
  document.querySelector("main").prepend(box);
}
