/* Yılbaşı teması: ışıklar ve kutlama penceresi.
   1 Aralık - 15 Ocak arasında açılır. Denemek için adrese ?yilbasi ekle.
   Kaldırmak için sayfalardaki <script> satırını sil. */
   (function () {
    var simdi = new Date();
    var ay = simdi.getMonth();
    var deneme = location.search.indexOf("yilbasi") > -1;
    if (!deneme && !(ay === 11 || (ay === 0 && simdi.getDate() <= 15))) return;
  
    var yil = ay === 11 ? simdi.getFullYear() + 1 : simdi.getFullYear();
  
    var stil = document.createElement("style");
    stil.textContent = [
      "#yb-kar{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50}",
      ".yb-isiklar{display:flex;justify-content:space-between;height:22px;overflow:hidden;border-top:2px solid #35412f}",
      ".yb-isiklar i{flex:0 0 9px;height:13px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:#d3f681;animation:yb-yan 2.4s ease-in-out infinite}",
      ".yb-isiklar i:nth-child(3n+2){background:#e4574c;animation-delay:.8s}",
      ".yb-isiklar i:nth-child(3n){background:#f2b84b;animation-delay:1.6s}",
      "@keyframes yb-yan{50%{opacity:.35}}",
      ".yb-pencere{margin:auto;width:min(420px,92vw);max-height:92vh;border:0;border-radius:22px;padding:0;background:#222a22;color:#fff;text-align:center;font-family:Inter,Arial,sans-serif;line-height:1.6;overflow:auto}",
      ".yb-pencere::backdrop{background:rgba(12,20,30,.65)}",
      ".yb-icerik{padding:34px 28px 8px}",
      ".yb-yil{font-size:76px;font-weight:700;line-height:1;color:#d3f681;letter-spacing:-3px}",
      ".yb-pencere h2{font-size:24px;margin:10px 0;color:#fff}",
      ".yb-pencere p{font-size:14px;color:#c3c9c0;margin:0 0 16px}",
      ".yb-sayac{font-variant-numeric:tabular-nums}",
      ".yb-tamam{border:0;border-radius:40px;padding:13px 34px;background:#d3f681;color:#1c221c;font:600 14px Inter,Arial,sans-serif;cursor:pointer}",
      ".yb-tepe{display:block;width:100%;height:70px}",
      ".yb-dugme{position:fixed;right:16px;bottom:16px;z-index:60;border:1px solid #d3f681;border-radius:30px;padding:9px 16px;background:#222a22;color:#fff;font:500 12px Inter,Arial,sans-serif;cursor:pointer}",
      "@media (prefers-reduced-motion:reduce){.yb-isiklar i{animation:none}}"
    ].join("");
    document.head.appendChild(stil);
  
    var isiklar = document.createElement("div");
    isiklar.className = "yb-isiklar";
    isiklar.setAttribute("aria-hidden", "true");
    isiklar.innerHTML = new Array(33).join("<i></i>");
    if (!document.querySelector(".kh-ust")) document.body.prepend(isiklar);
  
    /* Kutlama penceresi: her ziyarette bir kez */
    var goruldu = false;
    try { goruldu = sessionStorage.getItem("yb-pencere") === "1"; } catch (e) {}
    if (goruldu && !deneme) return;
  
    var pencere = document.createElement("dialog");
    if (!pencere.showModal) return;
    pencere.className = "yb-pencere";
    pencere.setAttribute("aria-labelledby", "yb-baslik");
    pencere.innerHTML =
      '<div class="yb-icerik">' +
      '<div class="yb-yil">' + yil + '</div>' +
      '<h2 id="yb-baslik">Yeni yılın kutlu olsun! 🎄</h2>' +
      '<p>' + yil + ' sana sağlık, mutluluk ve bol bol güzel fikir getirsin. Uğradığın için teşekkürler. — Bersi</p>' +
      '<p class="yb-sayac"></p>' +
      '<button type="button" class="yb-tamam">Siteyi gez</button>' +
      '</div>' +
      '<svg class="yb-tepe" viewBox="0 0 420 70" preserveAspectRatio="none" aria-hidden="true">' +
      '<path fill="#5f7a55" d="M60 12 40 52h40zM352 22 336 56h32z"/>' +
      '<path fill="#f4f8fb" d="M0 48Q100 24 210 50T420 40V70H0z"/></svg>';
    document.body.appendChild(pencere);
  
    var sayac = pencere.querySelector(".yb-sayac");
    var hedef = new Date(yil, 0, 1);
    function say() {
      var s = Math.floor((hedef - new Date()) / 1000);
      sayac.textContent = s > 0
        ? "Yeni yıla " + Math.floor(s / 86400) + " gün " + Math.floor(s / 3600) % 24 + " saat " + Math.floor(s / 60) % 60 + " dakika " + s % 60 + " saniye"
        : "Yeni yıl geldi! 🎉";
    }
    say();
    var zaman = setInterval(say, 1000);
  
    pencere.querySelector(".yb-tamam").addEventListener("click", function () { pencere.close(); });
    pencere.addEventListener("close", function () { clearInterval(zaman); });
    pencere.showModal();
    try { sessionStorage.setItem("yb-pencere", "1"); } catch (e) {}
  })();