// عامل الخدمة: التطبيق كله في الكاش، فيفتح من غير شبكة.
const CACHE = 'madrasty-a8c4b99f19';
const SHELL = ["assets/almarai-400-BFOw1b4Z.woff2","assets/almarai-700-RufW5IrK.woff2","assets/almarai-800-q55zvtRO.woff2","assets/cairo-latin-PfPtmrPZ.woff2","assets/index-M9EM0Jnm.js","assets/index-ZxuToFAw.css","data/08d785630900043b.mp3","data/09a8ecc4471cbe93.mp3","data/0f2f693295f96e71.mp3","data/11613063c5b4599c.mp3","data/37dc3c44720b41fb.mp3","data/6ae9b8a57c1d08d8.mp3","data/762c477c146fddab.mp3","data/8c95966c7eaeacd9.mp3","data/973317f479ccd273.mp3","data/9f3fe5e09a93cb1c.mp3","data/aa67c94b3e3b9f6d.mp3","data/b40f19b5d175c6e1.mp3","data/b9b797b0484a310e.mp3","data/c31aa10103c24a87.mp3","data/c45e02bcd52f9f65.mp3","data/c54a6517d3039e51.mp3","data/d624bcb6179b5986.mp3","data/e60dac7d7edc4d58.mp3","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","manifest.webmanifest"];
const AUDIO = ["audio/c00f6b1830f67.mp3","audio/c0639968712c9.mp3","audio/c0ab9d9928148.mp3","audio/c0b60008e200e.mp3","audio/c0baaf0f5439c.mp3","audio/c0cf3d795c475.mp3","audio/c0d8fe634c1a6.mp3","audio/c0ef9166ab2d1.mp3","audio/c0f20a30d109c.mp3","audio/c1390638d23f0.mp3","audio/c18fe59429cf7.mp3","audio/c1d7c065a78e1.mp3","audio/c20e90a0d84f0.mp3","audio/c286ad48ddee7.mp3","audio/c2d8a8116af63.mp3","audio/c2ed75ea625e8.mp3","audio/c3062152e5ffb.mp3","audio/c3224c3b30775.mp3","audio/c39362534dda3.mp3","audio/c3cae6d08977e.mp3","audio/c3d14dc94c489.mp3","audio/c3d1deaa10365.mp3","audio/c3f30563add1e.mp3","audio/c4281f5ba282d.mp3","audio/c4681c9ebec38.mp3","audio/c47b42ab0cf39.mp3","audio/c4a76974f70d6.mp3","audio/c4aa88f98b6c1.mp3","audio/c4c30642e3d76.mp3","audio/c4edd5743d107.mp3","audio/c57401d6d2f5c.mp3","audio/c5ad50a7fb31f.mp3","audio/c5efa41b55229.mp3","audio/c631f195901b9.mp3","audio/c670cf42c29e4.mp3","audio/c67c122826efc.mp3","audio/c68387bfb4f15.mp3","audio/c6917f17cdead.mp3","audio/c6b5116dcff29.mp3","audio/c6b514df43903.mp3","audio/c6e50e0568c1b.mp3","audio/c72f42922ce55.mp3","audio/c74c9fb7baa15.mp3","audio/c77347be21a8b.mp3","audio/c7948c9b5d97b.mp3","audio/c7bb3d4abb9e2.mp3","audio/c7c0657e9bb92.mp3","audio/c7cdb55e29975.mp3","audio/c7d040edea6c2.mp3","audio/c7f2ea531f9c6.mp3","audio/c821761388577.mp3","audio/c83ce20d8aa8b.mp3","audio/c85488c00d631.mp3","audio/c8779ec3605e5.mp3","audio/c894fd4ae3ed0.mp3","audio/c8e6bf7eaf86c.mp3","audio/c94c8c21d0874.mp3","audio/c9af6d502ce5e.mp3","audio/ca489dabd44ea.mp3","audio/ca5dac471b2df.mp3","audio/ca603aeb558a8.mp3","audio/ca69d258a0d85.mp3","audio/caaf2017442c1.mp3","audio/cab4dcb048567.mp3","audio/cab8d2acc7482.mp3","audio/cac3ccff2851f.mp3","audio/cac99167dfdeb.mp3","audio/cacf9b683abd5.mp3","audio/cae919af05c5b.mp3","audio/cae93a45e11c0.mp3","audio/cb0cd44d45d19.mp3","audio/cb74be3bbcaf4.mp3","audio/cb7b4a54432b5.mp3","audio/cba674f8fe5a8.mp3","audio/cbb58ffe50280.mp3","audio/cc2b5787e6f2f.mp3","audio/cc4c4f00a0e62.mp3","audio/cc586811b0a25.mp3","audio/cc99cc6449bd8.mp3","audio/cc9f6c9c13c01.mp3","audio/cd88442aa6116.mp3","audio/cdb8f53086070.mp3","audio/ce1bc74373516.mp3","audio/ce2f6591e9f27.mp3","audio/ce33f7859fb89.mp3","audio/ce55571e66992.mp3","audio/ce5dece94eab8.mp3","audio/ce74615f7a475.mp3","audio/ce75631c2a8df.mp3","audio/ce7b0e8683452.mp3","audio/ce89533181c32.mp3","audio/ce95b1a6776d7.mp3","audio/cedfaca2c736b.mp3","audio/cf1e2713a4cec.mp3","audio/cf21debb848f7.mp3","audio/cf9efd6207d7f.mp3","audio/cfa61050fc0b8.mp3","audio/cfa82b87230f8.mp3"];

self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE);
        await Promise.allSettled(SHELL.map((f) => cache.add(new Request(f, { cache: 'reload' }))));
        self.skipWaiting();
    })());
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const names = await caches.keys();
        await Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n)));
        await self.clients.claim();
        // مقاطع الصوت تنزل في الخلفية بعد ما التطبيق يفتح، مش في وقت التثبيت.
        const cache = await caches.open(CACHE);
        for (const f of AUDIO) {
            try { if (!(await cache.match(f))) await cache.add(new Request(f, { cache: 'reload' })); } catch (e) { /* هنحاول في المرة الجاية */ }
        }
    })());
});

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;
    if (request.mode === 'navigate') {
        // صفحة التطبيق بتتجاب من الشبكة الأول، والكاش بديل وقت ما النت يقطع.
        // الأول كان الكاش هو الأول، فالتليفون كان بيفضل يفتح النسخة القديمة بعد كل نشر.
        event.respondWith((async () => {
            const cache = await caches.open(CACHE);
            try {
                const fresh = await fetch(request, { cache: 'no-store' });
                if (fresh && fresh.ok) await cache.put(new Request('index.html'), fresh.clone());
                return fresh;
            } catch (e) {
                return (await cache.match('index.html')) || (await cache.match('./')) || Response.error();
            }
        })());
        return;
    }
    event.respondWith((async () => {
        const cache = await caches.open(CACHE);
        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) return cached;
        try {
            const response = await fetch(request);
            if (response && response.ok) cache.put(request, response.clone());
            return response;
        } catch (e) {
            return cached || Response.error();
        }
    })());
});
