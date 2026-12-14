const CACHE = "workout-tracker-web-app-v308";
const PRECACHE = [
  "./",
  "./index.html",
  "./app.js",
  "./manifest.webmanifest",
  "./muscles.json",
  "./exercises/pull-up.jpg",
  "./exercises/lat-pulldown.jpg",
  "./exercises/seated-row.jpg",
  "./exercises/barbell-row.jpg",
  "./exercises/one-arm-row.jpg",
  "./exercises/shrug.jpg",
  "./exercises/straight-arm.jpg",
  "./exercises/face-pull.jpg",
  "./exercises/bench-press.jpg",
  "./exercises/incline-press.jpg",
  "./exercises/cable-fly.jpg",
  "./exercises/dip.jpg",
  "./exercises/shoulder-press.jpg",
  "./exercises/lateral-raise.jpg",
  "./exercises/curl.jpg",
  "./exercises/pushdown.jpg",
  "./exercises/squat.jpg",
  "./exercises/leg-press.jpg",
  "./exercises/leg-curl.jpg",
  "./exercises/rdl.jpg",
  "./exercises/crunch.jpg",
  "./exercises/hip-thrust.jpg",
  "./bodies/male-front.jpg",
  "./bodies/male-back.jpg",
  "./bodies/female-front.jpg",
  "./bodies/female-back.jpg",
  "./bodies/map-perf-front.svg",
  "./bodies/map-perf-back.svg",
  "./bodies/map-charts-front.svg",
  "./bodies/map-charts-back.svg",
  "./favicon.ico",
  "./favicon-16.png",
  "./favicon-32.png",
  "./apple-touch-icon.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-512-maskable.png",
  "./splash/splash-1170x2532.png",
  "./splash/splash-1179x2556.png",
  "./splash/splash-1290x2796.png",
  "./splash/splash-1125x2436.png",
  "./splash/splash-828x1792.png",
  "./splash/splash-750x1334.png",
  "./splash/splash-1242x2208.png",
  "./splash/splash-1080x1920.png",
  "./vendor/bootstrap-icons.min.css",
  "./vendor/apexcharts.min.js",
  "./vendor/sql-wasm.js",
  "./vendor/sql-wasm.wasm",
  "./vendor/noto-sans-tc.css",
  "./vendor/fonts/bootstrap-icons.woff2",
  "./vendor/fonts/bootstrap-icons.woff",
  "./vendor/fonts/noto-sans-tc-400.woff2",
  "./vendor/fonts/noto-sans-tc-500.woff2",
  "./vendor/fonts/noto-sans-tc-600.woff2",
  "./vendor/fonts/noto-sans-tc-700.woff2",
  "./vendor/fonts/noto-sans-tc-800.woff2"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(PRECACHE.map(function (url) {
        return cache.add(new Request(url, { cache: "reload" })).catch(function () {});
      }));
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (key) {
        return key !== CACHE;
      }).map(function (key) {
        return caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;
  var path = url.pathname;
  var shell = /\/(index\.html|sw\.js)?$/.test(path);
  if (shell) {
    event.respondWith(
      fetch(req, { cache: "no-store" }).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (cached) {
          return cached || caches.match("./index.html");
        });
      })
    );
    return;
  }
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () {
        if (req.mode === "navigate") return caches.match("./index.html");
        return caches.match("./index.html");
      });
    })
  );
});
