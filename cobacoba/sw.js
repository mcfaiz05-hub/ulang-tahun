self.addEventListener("install", function(e) {
  e.waitUntil(
    caches.open("birthday-site").then(function(cache) {
      return cache.addAll([
        "/",
        "/index.html",
        "/gallery.html",
        "/ucapan.html",
        "/musik.mp4"
      ]);
    })
  );
});