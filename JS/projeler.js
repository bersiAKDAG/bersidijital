/* Proje sayısını yazar ve kartları ekrana girdikçe gösterir. */
(function () {
  var projeler = document.querySelectorAll(".proje");
  document.getElementById("proje-sayisi").textContent = String(projeler.length).padStart(2, "0");

  if (!("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js");

  var izleyici = new IntersectionObserver(function (girdiler) {
    girdiler.forEach(function (g) {
      if (!g.isIntersecting) return;
      g.target.classList.add("gorundu");
      izleyici.unobserve(g.target);
    });
  }, { threshold: 0.1 });

  projeler.forEach(function (p) { izleyici.observe(p); });
})();
