/* ============================================================
   学科地图 × 深度学习 —— 交互脚本
   ============================================================ */
(function () {
  "use strict";

  // 阅读进度条
  var bar = document.querySelector(".read-progress");
  var toTop = document.getElementById("toTop");
  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var p = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (bar) bar.style.width = p + "%";
    if (toTop) toTop.classList.toggle("show", window.scrollY > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 当前章节高亮
  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".chip").forEach(function (a) {
    var href = a.getAttribute("href");
    if (href === path) a.classList.add("on");
  });

  // SVG 图例动画：为长箭头加流动效果（仅 CSS 类，浏览器不支持则忽略）
  document.querySelectorAll(".flow-line").forEach(function (l) {
    var len = l.getTotalLength ? l.getTotalLength() : 0;
    if (len) {
      l.style.strokeDasharray = len;
      l.style.strokeDashoffset = len;
      l.getBoundingClientRect(); // 强制重排
      l.style.transition = "stroke-dashoffset 2.2s ease";
      requestAnimationFrame(function () {
        l.style.strokeDashoffset = "0";
      });
    }
  });

  // 图内浮动标签的呼吸动画由 CSS 控制，此处仅探测支持
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("anim-ok");
  }
})();
