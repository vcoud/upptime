// Detecta la plataforma y apunta cada enlace de app a su tienda.
// <html> recibe la clase platform-ios | platform-android | platform-desktop.
(function () {
  var ua = navigator.userAgent || "";
  var isIOS = /iPhone|iPad|iPod/i.test(ua) ||
    (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1); // iPadOS se presenta como Mac
  var isAndroid = /Android/i.test(ua);
  var platform = isIOS ? "ios" : isAndroid ? "android" : "desktop";
  document.documentElement.classList.add("platform-" + platform);

  var labels = { ios: "App Store", android: "Google Play", desktop: "iOS · Android" };

  document.querySelectorAll("[data-ios][data-android]").forEach(function (a) {
    if (platform === "ios") a.href = a.dataset.ios;
    else if (platform === "android") a.href = a.dataset.android;
    else a.removeAttribute("href"); // en desktop se usan los chips de cada tienda
  });
  document.querySelectorAll("[data-store-label]").forEach(function (el) {
    el.textContent = labels[platform];
  });
})();
