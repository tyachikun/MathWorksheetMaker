// サービスワーカー（オフライン対応）
const CACHE_NAME = 'math-worksheet-v3';
const urlsToCache = [
    '/',
    '/index.html',
    '/styles/main.css',
    '/js/main.js',
    '/js/problemGenerator.js',
    '/js/worksheetRenderer.js',
    '/manifest.json'
];

// インストール時のキャッシュ
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('キャッシュを開きました');
                return cache.addAll(urlsToCache);
            })
    );
    // 新しいサービスワーカーを即座にアクティブ化
    self.skipWaiting();
});

// フェッチ時のキャッシュ利用
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // キャッシュにあればそれを返す
                if (response) {
                    return response;
                }
                
                // なければネットワークから取得してキャッシュに保存
                return fetch(event.request).then(response => {
                    // レスポンスが有効でない場合はそのまま返す
                    if (!response || response.status !== 200 || response.type !== 'basic') {
                        return response;
                    }

                    // レスポンスをクローンしてキャッシュに保存
                    const responseToCache = response.clone();
                    caches.open(CACHE_NAME)
                        .then(cache => {
                            cache.put(event.request, responseToCache);
                        });

                    return response;
                });
            }
        )
    );
});

// アップデート時の古いキャッシュ削除
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('古いキャッシュを削除:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    // 新しいサービスワーカーを即座に制御開始
    return self.clients.claim();
});
