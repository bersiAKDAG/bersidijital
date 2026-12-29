/* Koyu tema varsayılandır; ay düğmesi açık temaya geçirir. Seçim bütün sayfalarda hatırlanır. */
(function () {
  var tema = document.getElementById("tema");
  function uygula(koyu) {
    document.body.classList.toggle("koyu", koyu);
    tema.setAttribute("aria-pressed", String(koyu));
  }
  var secim = null;
  try { secim = localStorage.getItem("tema"); } catch (e) {}
  uygula(secim !== "acik");

  tema.addEventListener("click", function () {
    var koyu = !document.body.classList.contains("koyu");
    uygula(koyu);
    try { localStorage.setItem("tema", koyu ? "koyu" : "acik"); } catch (e) {}
  });
})();
