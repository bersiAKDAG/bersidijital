/* Dilek tabelası */
(function () {
  var form = document.getElementById("dilek-form");
  var girdi = document.getElementById("dilek-girdi");
  var tabela = document.getElementById("dilek-metni");

  function yaz(dilek) {
    tabela.textContent = dilek;
    tabela.classList.toggle("uzun", dilek.length > 14);
  }
  try {
    if (localStorage.getItem("yb-dilek")) yaz(localStorage.getItem("yb-dilek").slice(0, 24));
  } catch (e) {}

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var dilek = girdi.value.trim();
    if (!dilek) return;
    yaz(dilek);
    girdi.value = "";
    try { localStorage.setItem("yb-dilek", dilek); } catch (e2) {}
  });

  /* Küre içindeki kar; dilek eklenince hızlanır */
  var tuval = document.querySelector(".kh-kar");
  var c = tuval.getContext("2d");
  var azHareket = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hiz = 1, taneler = [];
  for (var i = 0; i < 110; i++) {
    var d = Math.random();
    taneler.push({ x: Math.random() * 480, y: Math.random() * 420, r: 1 + d * d * 4, h: 0.25 + d * 0.8, f: Math.random() * 6.3, kristal: d > 0.93 });
  }
  function kar() {
    c.clearRect(0, 0, 480, 480);
    c.fillStyle = c.strokeStyle = "rgba(255,255,255,.85)";
    c.lineWidth = 1.6;
    taneler.forEach(function (t) {
      t.y += t.h * hiz;
      t.f += 0.02 * hiz;
      t.x += Math.sin(t.f) * 0.5 * hiz;
      if (t.y > 420) { t.y = 0; t.x = Math.random() * 480; }
      c.beginPath();
      if (t.kristal) {
        for (var k = 0; k < 3; k++) {
          var a = t.f / 3 + k * Math.PI / 3, dx = Math.cos(a) * t.r * 2, dy = Math.sin(a) * t.r * 2;
          c.moveTo(t.x - dx, t.y - dy);
          c.lineTo(t.x + dx, t.y + dy);
        }
        c.stroke();
      } else {
        c.arc(t.x, t.y, t.r, 0, 6.3);
        c.fill();
      }
    });
    hiz += (1 - hiz) * 0.02;
    if (!azHareket) requestAnimationFrame(kar);
  }
  kar();
  form.addEventListener("submit", function () { hiz = 7; });
})();
