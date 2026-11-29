/* TechCam seed loader.
   Load this BEFORE your app bundle:  <script src="/seed-loader.js"></script>
   - Keys missing in localStorage are filled from /data/techcam-data.json
   - Categories: missing ones are added (matched by slug) and empty images are filled
   - Existing products, banners and other data are never overwritten */
(function () {
  try {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", "/data/techcam-data.json", false); // sync, so data exists before the app starts
    xhr.send();
    if (xhr.status !== 200) return;
    var seed = JSON.parse(xhr.responseText);
    var changed = false;

    Object.keys(seed).forEach(function (key) {
      var cur = localStorage.getItem(key);
      if (!cur) { localStorage.setItem(key, JSON.stringify(seed[key])); changed = true; return; }
      if (key !== "techcam:categories") return;

      var list = JSON.parse(cur), bySlug = {};
      list.forEach(function (c) { bySlug[c.slug] = c; });
      seed[key].forEach(function (s) {
        var c = bySlug[s.slug];
        if (!c) { list.push(s); changed = true; }
        else {
          if (!c.image) { c.image = s.image; changed = true; }
          if (!c.icon || c.icon === "\uD83D\uDCE6") { c.icon = s.icon; changed = true; }
        }
      });
      if (changed) localStorage.setItem(key, JSON.stringify(list));
    });
  } catch (e) { console.warn("seed-loader:", e); }
})();
