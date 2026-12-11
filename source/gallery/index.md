---
title: 足迹
date: 2026-12-11 15:21:00
layout: page
---

去过的地方在地图上，照片在下面。点地图上的标记，能跳到当时拍的照片。


<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css">

<div class="view-toggle" role="tablist" aria-label="足迹视图切换">
<button type="button" class="view-toggle-btn active" data-view="map">地图</button>
<button type="button" class="view-toggle-btn" data-view="sphere">照片球</button>
</div>
<div id="photo-sphere" hidden>
<div id="sphere-stage"><div id="sphere-stars"></div><div id="sphere"></div></div>
<div id="sphere-caption"></div>
<div class="sphere-controls"><button type="button" id="sphere-autoplay">自动播放</button><button type="button" id="sphere-scatter">散开成墙</button></div>
<p class="sphere-hint">拖动旋转 · 双指捏合缩放 · 点照片放大，再点看大图</p>
</div>
<style>
.view-toggle{display:flex;gap:.5rem;margin:1rem 0 .4rem}
.view-toggle-btn{flex:1;padding:.6rem;border:1px solid rgba(76,201,240,.45);background:transparent;color:inherit;border-radius:.6rem;cursor:pointer;font-size:.98em}
.view-toggle-btn.active{background:rgba(76,201,240,.16);color:#4cc9f0;border-color:#4cc9f0}
#photo-sphere{margin:1rem 0 1.6rem}
#sphere-stage{height:460px;overflow:hidden;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;border-radius:12px;background:radial-gradient(circle at 50% 42%,rgba(76,201,240,.14),rgba(0,0,0,0) 65%);touch-action:none;cursor:grab;position:relative}
#sphere-stage:active{cursor:grabbing}
#sphere{position:absolute;inset:0}
.sphere-tile{position:absolute;left:50%;top:50%;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:12px;overflow:hidden;box-shadow:0 12px 30px rgba(0,0,0,.5);cursor:pointer;will-change:transform,opacity}
.sphere-tile img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;user-select:none;-webkit-user-drag:none}
.sphere-hint{text-align:center;opacity:.65;font-size:.9em;margin-top:.6rem}
#sphere-stars{position:absolute;inset:0;overflow:hidden;pointer-events:none}
#sphere-stars i{position:absolute;border-radius:50%;background:#cfefff;opacity:.5;animation:star-drift linear infinite}
@keyframes star-drift{from{transform:translateY(12px)}to{transform:translateY(-28px)}}
#sphere-caption{text-align:center;min-height:1.6em;margin-top:.7rem;font-size:1.02em;color:#9fdcff}
.sphere-controls{display:flex;gap:.5rem;justify-content:center;margin-top:.4rem}
.sphere-controls button{padding:.5rem 1.1rem;border:1px solid rgba(76,201,240,.45);background:transparent;color:inherit;border-radius:999px;cursor:pointer}
.sphere-controls button.active{background:rgba(76,201,240,.16);color:#4cc9f0;border-color:#4cc9f0}
@media (max-width:800px){#sphere-stage{height:400px}.sphere-tile{width:84px;height:84px;margin:-42px 0 0 -42px}}
</style>

<div id="footprint-map"></div>
<style>
#footprint-map{height:420px;border-radius:10px;margin:1.2rem 0 1.6rem;z-index:0}
.fp-dot{width:16px;height:16px;border-radius:50%;background:#4cc9f0;border:3px solid #06222e;box-shadow:0 0 0 5px rgba(76,201,240,.3)}
.fp-dot{position:relative}.fp-dot::after{content:'';position:absolute;inset:-3px;border-radius:50%;border:2px solid rgba(76,201,240,.7);animation:fp-pulse 2s ease-out infinite}@keyframes fp-pulse{0%{transform:scale(.6);opacity:1}100%{transform:scale(2.1);opacity:0}}@media (prefers-reduced-motion: reduce){.fp-dot::after{animation:none}}
.leaflet-popup-content{line-height:1.6}
.tl-item.tl-flash{outline:2px solid #4cc9f0;outline-offset:6px;border-radius:8px;transition:outline-color .3s}
</style>

<div class="gallery-tools">
<input id="gallery-search" type="search" placeholder="搜地点、事情、时间，比如：雪山 / 都江堰 / 2025" autocomplete="off">
<div class="gallery-chips">
<button type="button" class="chip active" data-filter="all">全部</button>
<button type="button" class="chip" data-filter="2026">2026</button>
<button type="button" class="chip" data-filter="2025">2025</button>
<button type="button" class="chip" data-filter="高中">高中</button>
<button type="button" class="chip chip-random" id="gallery-random">随机回忆一张</button>
</div>
<p class="gallery-stats" id="gallery-stats"></p>
<p class="gallery-empty" id="gallery-empty" hidden>没找到符合的照片，换个词试试。</p>
</div>

<div class="timeline" id="gallery-timeline">

<div class="tl-item" data-year="2026" data-text="2026 8月 电子设计竞赛 电赛 熬夜 室友 小车">
<div class="tl-date">2026 年 8 月</div>
<div class="tl-photos">
<a href="/images/gallery-2026-08-elec-contest-1.svg"><img src="/images/gallery-2026-08-elec-contest-1.svg" alt="电赛期间的桌面和小车" loading="lazy"></a>
<a href="/images/gallery-2026-08-elec-contest-2.svg"><img src="/images/gallery-2026-08-elec-contest-2.svg" alt="电子设计竞赛封条" loading="lazy"></a>
</div>
<p class="tl-note">第一次打电子设计竞赛，熬了好几个夜，只有我和我室友两个人。虽然没得奖，但是也学到了很多。</p>
</div>

<div class="tl-item" data-year="2026" data-text="2026 6月 华山 爬山 日出 朋友 旅行 西峰索道">
<div class="tl-date">2026 年 6 月</div>
<div class="tl-photos">
<a href="/images/gallery-2026-06-huashan-1.svg"><img src="/images/gallery-2026-06-huashan-1.svg" alt="华山西峰索道打卡墙前合影" loading="lazy"></a>
<a href="/images/gallery-2026-06-huashan-2.svg"><img src="/images/gallery-2026-06-huashan-2.svg" alt="华山日出" loading="lazy"></a>
<a href="/images/gallery-2026-06-huashan-3.svg"><img src="/images/gallery-2026-06-huashan-3.svg" alt="夜晚的华山门" loading="lazy"></a>
</div>
<p class="tl-note">2026 年 6 月 20 号去爬华山，和朋友一起，看日出。</p>
</div>


<div class="tl-item" data-year="2026" data-text="2026 6月 西安 钟楼 夜景 朋友 旅行">
<div class="tl-date">2026 年 6 月</div>
<div class="tl-photos"><a href="/images/gallery-2026-06-xian-bell-tower.svg"><img src="/images/gallery-2026-06-xian-bell-tower.svg" alt="西安钟楼夜景" loading="lazy"></a></div>
<p class="tl-note">去西安找朋友玩，在钟楼那。</p>
</div>

<div class="tl-item" data-year="2026" data-text="2026 3月 成都动物园 鹦鹉 老虎 犀牛 动物">
<div class="tl-date">2026 年 3 月</div>
<div class="tl-photos">
<a href="/images/gallery-2026-03-zoo-parrot.svg"><img src="/images/gallery-2026-03-zoo-parrot.svg" alt="成都动物园的鹦鹉" loading="lazy"></a>
<a href="/images/gallery-2026-03-zoo-tiger.svg"><img src="/images/gallery-2026-03-zoo-tiger.svg" alt="成都动物园的老虎" loading="lazy"></a>
<a href="/images/gallery-2026-03-zoo-rhino.svg"><img src="/images/gallery-2026-03-zoo-rhino.svg" alt="成都动物园的犀牛" loading="lazy"></a>
</div>
<p class="tl-note">成都动物园。</p>
</div>

<div class="tl-item" data-year="2025" data-text="2025 11月 健身 自拍 日常">
<div class="tl-date">2025 年 11 月</div>
<div class="tl-photos"><a href="/images/gallery-2025-11-gym-selfie.svg"><img src="/images/gallery-2025-11-gym-selfie.svg" alt="健身完后的自拍" loading="lazy"></a></div>
<p class="tl-note">健身完后的自拍。</p>
</div>

<div class="tl-item" data-year="2025" data-text="2025 10月 都江堰 同学 夜景 南桥 旅行">
<div class="tl-date">2025 年 10 月</div>
<div class="tl-photos">
<a href="/images/gallery-2025-10-dujiangyan-1.svg"><img src="/images/gallery-2025-10-dujiangyan-1.svg" alt="都江堰夜景" loading="lazy"></a>
<a href="/images/gallery-2025-10-dujiangyan-2.svg"><img src="/images/gallery-2025-10-dujiangyan-2.svg" alt="都江堰南桥夜景" loading="lazy"></a>
</div>
<p class="tl-note">和同学去都江堰玩，晚上的江水被灯光照成蓝色。</p>
</div>

<div class="tl-item" data-year="2025" data-text="2025 10月 漫展 coser 第一次">
<div class="tl-date">2025 年 10 月</div>
<div class="tl-photos"><a href="/images/gallery-2025-10-comic-con.svg"><img src="/images/gallery-2025-10-comic-con.svg" alt="漫展 coser 合影" loading="lazy"></a></div>
<p class="tl-note">第一次去漫展，碰到的一群 coser。</p>
</div>

<div class="tl-item" data-year="2025" data-text="2025 5月 雪山 别同古 萨武神山 翡翠之眼 爬山 第一次 旅行">
<div class="tl-date">2025 年 5 月</div>
<div class="tl-photos">
<a href="/images/gallery-2025-05-snow-mountain-1.svg"><img src="/images/gallery-2025-05-snow-mountain-1.svg" alt="雪山上抱着爱心雪块" loading="lazy"></a>
<a href="/images/gallery-2025-05-snow-mountain-2.svg"><img src="/images/gallery-2025-05-snow-mountain-2.svg" alt="雪山自拍" loading="lazy"></a>
<a href="/images/gallery-2025-05-snow-mountain-3.svg"><img src="/images/gallery-2025-05-snow-mountain-3.svg" alt="出发前的自拍" loading="lazy"></a>
</div>
<p class="tl-note">第一次爬雪山，爬的是别同古。本来是想爬萨武神山，结果封山了；后面改去爬翡翠之眼，结果要爬的当天晚上也封山了，就来了别同古。</p>
</div>

<div class="tl-item" data-year="2025" data-text="2025 1月 光雾山 家人 旅行 燕子岭">
<div class="tl-date">2025 年 1 月</div>
<div class="tl-photos"><a href="/images/gallery-2025-01-guangwushan.svg"><img src="/images/gallery-2025-01-guangwushan.svg" alt="光雾山燕子岭" loading="lazy"></a></div>
<p class="tl-note">和家人去光雾山。</p>
</div>

<div class="tl-item" data-year="2025" data-text="2025 1月 梵净山 家人 旅行 自拍">
<div class="tl-date">2025 年 1 月</div>
<div class="tl-photos"><a href="/images/gallery-2025-01-fanjingshan.svg"><img src="/images/gallery-2025-01-fanjingshan.svg" alt="梵净山自拍" loading="lazy"></a></div>
<p class="tl-note">和家人去梵净山，山上全是雾。</p>
</div>

<div class="tl-item" data-year="高中" data-text="高中 学校 集体游玩 同学 合影">
<div class="tl-date">高中</div>
<div class="tl-photos"><a href="/images/gallery-high-school-trip.svg"><img src="/images/gallery-high-school-trip.svg" alt="高中集体游玩合影" loading="lazy"></a></div>
<p class="tl-note">高中的一次学校集体游玩。</p>
</div>

</div>

<div class="lightbox" id="gallery-lightbox" hidden>
<button type="button" class="lb-close" aria-label="关闭">×</button>
<button type="button" class="lb-prev" aria-label="上一张">‹</button>
<figure class="lb-figure">
<img class="lb-img" src="" alt="">
<figcaption class="lb-caption"></figcaption>
</figure>
<button type="button" class="lb-next" aria-label="下一张">›</button>
</div>

<style>
.gallery-tools{margin-top:1.4rem}
#gallery-search{width:100%;box-sizing:border-box;padding:.65rem .9rem;border-radius:8px;border:1px solid rgba(128,128,128,.45);background:rgba(128,128,128,.08);color:inherit;font-size:1em}
.gallery-chips{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.7rem}
.chip{padding:.35rem .9rem;border-radius:999px;border:1px solid rgba(128,128,128,.45);background:transparent;color:inherit;cursor:pointer;font-size:.9em}
.chip.active{background:#4cc9f0;border-color:#4cc9f0;color:#06222e;font-weight:700}
.chip-random{margin-left:auto}
.gallery-stats{opacity:.7;font-size:.9em;margin-top:.7rem}
.gallery-empty{opacity:.75;margin-top:1rem}
.timeline{position:relative;margin-top:2rem;padding-left:1.6rem}
.timeline::before{content:"";position:absolute;left:.45rem;top:.4rem;bottom:.4rem;width:2px;background:rgba(128,128,128,.35)}
.tl-item{position:relative;margin-bottom:2.6rem}
.tl-item::before{content:"";position:absolute;left:-1.6rem;top:.35rem;width:.9rem;height:.9rem;margin-left:.03rem;border-radius:50%;background:#4cc9f0;box-shadow:0 0 0 4px rgba(76,201,240,.18)}
.tl-date{font-weight:700;font-size:1.05em;margin-bottom:.6rem}
.tl-photos{display:flex;flex-wrap:wrap;gap:.7rem}
.tl-photos a{display:block}
.tl-photos img{max-width:100%;width:auto;height:auto;max-height:420px;border-radius:8px;display:block;cursor:zoom-in}
.tl-note{margin-top:.6rem;opacity:.85;line-height:1.7}
.lightbox{position:fixed;inset:0;z-index:999;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center}
.lightbox[hidden]{display:none}
.lb-figure{margin:0;max-width:92vw;text-align:center}
.lb-img{max-width:92vw;max-height:82vh;border-radius:8px}
.lb-caption{color:#ddd;margin-top:.8rem;font-size:.95em;line-height:1.6}
.lb-close,.lb-prev,.lb-next{position:absolute;background:rgba(10,20,28,.78);color:#fff;border:1px solid rgba(76,201,240,.65);border-radius:50%;width:2.9rem;height:2.9rem;font-size:1.5rem;cursor:pointer;line-height:1;z-index:2}
.lb-close{top:1rem;right:1rem}
.lb-prev{left:1rem;top:50%;transform:translateY(-50%)}
.lb-next{right:1rem;top:50%;transform:translateY(-50%)}
</style>

<script>
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('#gallery-timeline .tl-item'));
  var search = document.getElementById('gallery-search');
  var empty = document.getElementById('gallery-empty');
  var stats = document.getElementById('gallery-stats');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.gallery-chips .chip[data-filter]'));
  var activeFilter = 'all';

  function photoCount() {
    return document.querySelectorAll('#gallery-timeline .tl-photos img').length;
  }
  stats.textContent = '共 ' + photoCount() + ' 张照片，从高中到 2025 年 11 月。点开任意一张可以大图浏览，左右切换。';

  function applyFilter() {
    var keyword = search.value.trim().toLowerCase();
    var visible = 0;
    items.forEach(function (item) {
      var yearOk = activeFilter === 'all' || item.getAttribute('data-year') === activeFilter;
      var haystack = (item.getAttribute('data-text') + ' ' + item.textContent).toLowerCase();
      var keywordOk = !keyword || haystack.indexOf(keyword) !== -1;
      var show = yearOk && keywordOk;
      item.style.display = show ? '' : 'none';
      if (show) visible += 1;
    });
    empty.hidden = visible !== 0;
  }

  search.addEventListener('input', applyFilter);
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      activeFilter = chip.getAttribute('data-filter');
      applyFilter();
    });
  });

  var photos = [];
  items.forEach(function (item) {
    var date = item.querySelector('.tl-date').textContent.trim();
    var note = item.querySelector('.tl-note').textContent.trim();
    Array.prototype.forEach.call(item.querySelectorAll('.tl-photos img'), function (img) {
      photos.push({ src: img.getAttribute('src'), alt: img.getAttribute('alt') || '', caption: date + ' · ' + note, el: img });
    });
  });

  var lightbox = document.getElementById('gallery-lightbox');
  var lbImg = lightbox.querySelector('.lb-img');
  var lbCaption = lightbox.querySelector('.lb-caption');
  var current = 0;

  function openLightbox(index) {
    current = (index + photos.length) % photos.length;
    lbImg.src = photos[current].src;
    lbImg.alt = photos[current].alt;
    lbCaption.textContent = photos[current].caption + '（' + (current + 1) + ' / ' + photos.length + '）';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  photos.forEach(function (photo, index) {
    photo.el.addEventListener('click', function (event) {
      event.preventDefault();
      openLightbox(index);
    });
  });
  lightbox.querySelector('.lb-close').addEventListener('click', closeLightbox);
  lightbox.querySelector('.lb-prev').addEventListener('click', function () { openLightbox(current - 1); });
  lightbox.querySelector('.lb-next').addEventListener('click', function () { openLightbox(current + 1); });
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (event) {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') openLightbox(current - 1);
    if (event.key === 'ArrowRight') openLightbox(current + 1);
  });

  var touchX = null;
  lightbox.addEventListener('touchstart', function (event) {
    touchX = event.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', function (event) {
    if (touchX === null) return;
    var dx = event.changedTouches[0].clientX - touchX;
    if (dx > 40) openLightbox(current - 1);
    if (dx < -40) openLightbox(current + 1);
    touchX = null;
  }, { passive: true });

  document.getElementById('gallery-random').addEventListener('click', function () {
    openLightbox(Math.floor(Math.random() * photos.length));
  });
})();
</script>

<script src="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
(function () {
  var places = [
    { name: '成都动物园', lat: 30.71, lng: 104.10, date: '2026 年 3 月', note: '鹦鹉、老虎、犀牛。', keyword: '动物园' },
    { name: '西安 · 钟楼', lat: 34.26, lng: 108.94, date: '2026 年 6 月', note: '去西安找朋友玩，在钟楼那。', keyword: '钟楼' },
    { name: '华山', lat: 34.48, lng: 110.09, date: '2026 年 6 月', note: '和朋友一起爬华山，看日出。', keyword: '华山' },
    { name: '都江堰', lat: 30.994, lng: 103.617, date: '2025 年 10 月', note: '和同学去玩，晚上的江水被灯光照成蓝色。', keyword: '都江堰' },
    { name: '成都 · 中国西部国际博览城', lat: 30.425, lng: 104.068, date: '2025 年 10 月', note: '第一次去漫展，碰到的一群 coser。', keyword: '漫展' },
    { name: '别同古（阿坝）', lat: 30.90, lng: 102.60, date: '2025 年 5 月', note: '第一次爬雪山。萨武神山和翡翠之眼都封山了，最后来了别同古。', keyword: '别同古' },
    { name: '光雾山', lat: 32.66, lng: 106.80, date: '2025 年 1 月', note: '和家人去的，燕子岭。', keyword: '光雾山' },
    { name: '梵净山', lat: 27.91, lng: 108.68, date: '2025 年 1 月', note: '和家人去的，山上全是雾。', keyword: '梵净山' }
  ];
  function wgs2gcj(lat, lng) {
    var a = 6378245.0, ee = 0.00669342162296594323;
    function transformLat(x, y) {
      var ret = -100 + 2 * x + 3 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
      ret += (20 * Math.sin(6 * x * Math.PI) + 20 * Math.sin(2 * x * Math.PI)) * 2 / 3;
      ret += (20 * Math.sin(y * Math.PI) + 40 * Math.sin(y / 3 * Math.PI)) * 2 / 3;
      ret += (160 * Math.sin(y / 12 * Math.PI) + 320 * Math.sin(y * Math.PI / 30)) * 2 / 3;
      return ret;
    }
    function transformLng(x, y) {
      var ret = 300 + x + 2 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
      ret += (20 * Math.sin(6 * x * Math.PI) + 20 * Math.sin(2 * x * Math.PI)) * 2 / 3;
      ret += (20 * Math.sin(x * Math.PI) + 40 * Math.sin(x / 3 * Math.PI)) * 2 / 3;
      ret += (150 * Math.sin(x / 12 * Math.PI) + 300 * Math.sin(x / 30 * Math.PI)) * 2 / 3;
      return ret;
    }
    var dLat = transformLat(lng - 105, lat - 35);
    var dLng = transformLng(lng - 105, lat - 35);
    var radLat = lat / 180 * Math.PI;
    var magic = Math.sin(radLat);
    magic = 1 - ee * magic * magic;
    var sqrtMagic = Math.sqrt(magic);
    dLat = (dLat * 180) / ((a * (1 - ee)) / (magic * sqrtMagic) * Math.PI);
    dLng = (dLng * 180) / (a / sqrtMagic * Math.cos(radLat) * Math.PI);
    return [lat + dLat, lng + dLng];
  }
  var map = L.map('footprint-map', { scrollWheelZoom: false });
  L.tileLayer('https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}', {
    subdomains: ['1', '2', '3', '4'],
    attribution: '&copy; 高德地图',
    maxZoom: 18
  }).addTo(map);
  var icon = L.divIcon({ className: '', html: '<div class="fp-dot"></div>', iconSize: [16, 16], iconAnchor: [8, 8] });
  var bounds = [];
  places.forEach(function (place) {
    var pos = wgs2gcj(place.lat, place.lng);
    var marker = L.marker(pos, { icon: icon }).addTo(map);
    marker.bindPopup('<strong>' + place.name + '</strong><br>' + place.date + '<br>' + place.note + '<br><a href="#" data-jump="' + place.keyword + '">看照片 ↓</a>');
    bounds.push(pos);
  });
  map.fitBounds(bounds, { padding: [40, 40] });
  document.getElementById('footprint-map').addEventListener('click', function (event) {
    var link = event.target.closest('[data-jump]');
    if (!link) return;
    event.preventDefault();
    var keyword = link.getAttribute('data-jump');
    var items = document.querySelectorAll('.tl-item');
    for (var i = 0; i < items.length; i++) {
      if ((items[i].getAttribute('data-text') || '').indexOf(keyword) !== -1) {
        items[i].style.display = '';
        items[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
        items[i].classList.add('tl-flash');
        setTimeout(function (el) { el.classList.remove('tl-flash'); }, 2200, items[i]);
        break;
      }
    }
  });
})();
</script>

<script>
(function () {
  var toggleBtns = document.querySelectorAll('.view-toggle-btn');
  var mapEl = document.getElementById('footprint-map');
  var sphereWrap = document.getElementById('photo-sphere');
  var stage = document.getElementById('sphere-stage');
  var sphere = document.getElementById('sphere');
  if (!toggleBtns.length || !sphere) return;
  var built = false, tiles = [], photos = [];
  var rotX = -0.22, rotY = 0, targetRotX = -0.22, targetRotY = 0;
  var velY = 0, velX = 0, zoom = 1, targetZoom = 1;
  var dragging = false, lastX = 0, lastY = 0, moved = 0, pinchDist = 0;
  var pointers = {}, focused = null, idleTime = 0;
  var autoplay = false, autoplayTimer = 0, autoplayIdx = 0, wallMode = false;
  var captionEl = document.getElementById('sphere-caption');
  function build() {
    if (built) return;
    built = true;
    var links = document.querySelectorAll('.tl-photos a');
    links.forEach(function (a, i) {
      var img = a.querySelector('img');
      if (img) photos.push({ src: img.getAttribute('src'), index: i, caption: img.getAttribute('alt') || '' });
    });
    if (!photos.length) return;
    var count = Math.max(42, photos.length * 3);
    var golden = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < count; i++) {
      var y = 1 - (i / (count - 1)) * 2;
      var r = Math.sqrt(Math.max(0, 1 - y * y));
      var theta = golden * i;
      var photo = photos[i % photos.length];
      var tile = document.createElement('div');
      tile.className = 'sphere-tile';
      tile.dataset.photoIndex = photo.index;
      var img = document.createElement('img');
      img.src = photo.src;
      img.alt = '';
      img.loading = 'lazy';
      img.draggable = false;
      tile.appendChild(img);
      sphere.appendChild(tile);
      tiles.push({
        el: tile,
        x: Math.cos(theta) * r,
        y: y,
        z: Math.sin(theta) * r,
        photoIndex: photo.index,
        caption: photo.caption,
        focusAmt: 0,
        wallAmt: 0
      });
    }
    var stars = document.getElementById('sphere-stars');
    if (stars && !stars.children.length) {
      for (var s = 0; s < 70; s++) {
        var dot = document.createElement('i');
        var size = (Math.random() * 2 + 1).toFixed(1);
        dot.style.width = size + 'px';
        dot.style.height = size + 'px';
        dot.style.left = (Math.random() * 100) + '%';
        dot.style.top = (Math.random() * 100) + '%';
        dot.style.opacity = (0.15 + Math.random() * 0.5).toFixed(2);
        dot.style.animationDuration = (6 + Math.random() * 10) + 's';
        dot.style.animationDelay = (-Math.random() * 10) + 's';
        stars.appendChild(dot);
      }
    }
    requestAnimationFrame(tick);
  }
  function tick() {
    if (!sphereWrap.hidden && tiles.length) {
      idleTime += 1;
      if (autoplay && !dragging && !wallMode) {
        autoplayTimer += 1;
        if (autoplayTimer > 170) {
          autoplayTimer = 0;
          var front = tiles.filter(function (t) { return t.depth > 0.72; });
          if (front.length) {
            autoplayIdx = (autoplayIdx + 1) % front.length;
            focused = front[autoplayIdx];
          }
        }
      }
      if (captionEl) {
        var cap = focused ? focused.caption : '';
        if (captionEl.textContent !== cap) captionEl.textContent = cap;
      }
      if (!dragging && !focused && !wallMode) {
        if (Math.abs(velY) > 0.0004 || Math.abs(velX) > 0.0004) {
          targetRotY += velY;
          targetRotX += velX;
          velY *= 0.94;
          velX *= 0.94;
        } else {
          targetRotY += 0.0022;
          targetRotX += (-0.22 + Math.sin(idleTime * 0.004) * 0.08 - targetRotX) * 0.01;
        }
      }
      targetRotX = Math.max(-1.15, Math.min(1.15, targetRotX));
      rotY += (targetRotY - rotY) * 0.16;
      rotX += (targetRotX - rotX) * 0.16;
      zoom += (targetZoom - zoom) * 0.14;
      var radius = Math.min(stage.clientWidth, 460) * 0.34 * zoom;
      var cx = stage.clientWidth / 2, cy = stage.clientHeight / 2;
      var sinY = Math.sin(rotY), cosY = Math.cos(rotY);
      var sinX = Math.sin(rotX), cosX = Math.cos(rotX);
      tiles.forEach(function (t) {
        var x1 = t.x * cosY + t.z * sinY;
        var z1 = -t.x * sinY + t.z * cosY;
        var y2 = t.y * cosX - z1 * sinX;
        var z2 = t.y * sinX + z1 * cosX;
        var depth = (z2 + 1) / 2;
        var scale = 0.42 + depth * 0.78;
        var opacity = 0.16 + depth * 0.84;
        var px = cx + x1 * radius;
        var py = cy + y2 * radius * 0.92;
        var target = (focused === t) ? 1 : 0;
        t.focusAmt += (target - t.focusAmt) * 0.14;
        if (t.focusAmt > 0.003) {
          var f = t.focusAmt;
          px = px + (cx - px) * f;
          py = py + (cy - py) * f;
          scale = scale + (2.6 - scale) * f;
          opacity = opacity + (1 - opacity) * f;
        } else if (focused) {
          opacity *= 0.35;
        }
        var wallTarget = wallMode ? 1 : 0;
        t.wallAmt += (wallTarget - t.wallAmt) * 0.09;
        if (t.wallAmt > 0.003) {
          var cols = stage.clientWidth < 560 ? 5 : 7;
          var rows = Math.ceil(tiles.length / cols);
          var idx = tiles.indexOf(t);
          var col = idx % cols, row = Math.floor(idx / cols);
          var cellW = stage.clientWidth / cols, cellH = stage.clientHeight / rows;
          var wx = cellW * (col + 0.5), wy = cellH * (row + 0.5);
          var wScale = Math.min(cellW, cellH) / 104;
          var w = t.wallAmt;
          px = px + (wx - px) * w;
          py = py + (wy - py) * w;
          scale = scale + (wScale - scale) * w;
          opacity = opacity + (1 - opacity) * w;
          t.el.style.filter = 'none';
        }
        t.el.style.transform = 'translate(' + (px - cx) + 'px,' + (py - cy) + 'px) scale(' + scale.toFixed(3) + ')';
        t.el.style.opacity = opacity.toFixed(3);
        t.el.style.zIndex = focused === t ? 999 : Math.round(depth * 100);
        t.el.style.filter = depth < 0.35 && !focused ? 'blur(1.2px)' : 'none';
        t.depth = depth;
      });
    }
    requestAnimationFrame(tick);
  }
  toggleBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      toggleBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      if (btn.getAttribute('data-view') === 'sphere') {
        mapEl.style.display = 'none';
        sphereWrap.hidden = false;
        build();
      } else {
        sphereWrap.hidden = true;
        focused = null;
        mapEl.style.display = '';
        window.dispatchEvent(new Event('resize'));
      }
    });
  });
  stage.addEventListener('pointerdown', function (e) {
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    dragging = true; moved = 0;
    lastX = e.clientX; lastY = e.clientY;
    velY = 0; velX = 0;
    if (autoplay) { autoplay = false; focused = null; var ab = document.getElementById('sphere-autoplay'); if (ab) { ab.classList.remove('active'); ab.textContent = '自动播放'; } }
    try { stage.setPointerCapture(e.pointerId); } catch (err) {}
  });
  stage.addEventListener('pointermove', function (e) {
    if (!pointers[e.pointerId]) return;
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pointers);
    if (ids.length === 2) {
      var a = pointers[ids[0]], b = pointers[ids[1]];
      var dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchDist) targetZoom = Math.max(0.6, Math.min(1.8, targetZoom * dist / pinchDist));
      pinchDist = dist;
      moved += 4;
      return;
    }
    if (!dragging) return;
    var dx = e.clientX - lastX, dy = e.clientY - lastY;
    moved += Math.abs(dx) + Math.abs(dy);
    if (moved > 6 && focused) focused = null;
    targetRotY += dx * 0.005;
    targetRotX += dy * 0.004;
    velY = dx * 0.005;
    velX = dy * 0.004;
    lastX = e.clientX; lastY = e.clientY;
  });
  function endPointer(e) {
    var wasTap = dragging && moved < 8 && Object.keys(pointers).length === 1;
    delete pointers[e.pointerId];
    if (Object.keys(pointers).length < 2) pinchDist = 0;
    if (Object.keys(pointers).length === 0) dragging = false;
    if (!wasTap) return;
    var hit = document.elementFromPoint(e.clientX, e.clientY);
    var tileEl = hit && hit.closest ? hit.closest('.sphere-tile') : null;
    if (!tileEl) { focused = null; return; }
    var tile = null;
    tiles.forEach(function (t) { if (t.el === tileEl) tile = t; });
    if (!tile) return;
    if (focused === tile) {
      var links = document.querySelectorAll('.tl-photos a');
      var link = links[tile.photoIndex];
      focused = null;
      if (link) link.click();
    } else {
      focused = tile;
    }
  }
  stage.addEventListener('pointerup', endPointer);
  stage.addEventListener('pointercancel', endPointer);
  var autoplayBtn = document.getElementById('sphere-autoplay');
  var scatterBtn = document.getElementById('sphere-scatter');
  if (autoplayBtn) autoplayBtn.addEventListener('click', function () {
    autoplay = !autoplay;
    autoplayTimer = 999;
    if (!autoplay) focused = null;
    autoplayBtn.classList.toggle('active', autoplay);
    autoplayBtn.textContent = autoplay ? '停止播放' : '自动播放';
  });
  if (scatterBtn) scatterBtn.addEventListener('click', function () {
    wallMode = !wallMode;
    if (wallMode) { focused = null; autoplay = false; if (autoplayBtn) { autoplayBtn.classList.remove('active'); autoplayBtn.textContent = '自动播放'; } }
    scatterBtn.classList.toggle('active', wallMode);
    scatterBtn.textContent = wallMode ? '收回成球' : '散开成墙';
  });
  stage.addEventListener('dragstart', function (e) { e.preventDefault(); });
  stage.addEventListener('selectstart', function (e) { e.preventDefault(); });
  stage.addEventListener('wheel', function (e) {
    e.preventDefault();
    targetZoom = Math.max(0.6, Math.min(1.8, targetZoom * (e.deltaY < 0 ? 1.09 : 0.92)));
  }, { passive: false });
})();
</script>
