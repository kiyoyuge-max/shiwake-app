// 入れ物のページを「インストールできるアプリ」と認めてもらうための最小の部品。何も保存しない。
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* 何もしない（そのまま通信する） */ });
