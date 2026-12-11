---
title: 相册
date: 2026-12-11 15:21:00
layout: page
---

按时间从近到远，记录一些瞬间。

<div class="gallery-tools">
<input id="gallery-search" type="search" placeholder="搜地点、事情、时间，比如：雪山 / 都江堰 / 2025" autocomplete="off">
<div class="gallery-chips">
<button type="button" class="chip active" data-filter="all">全部</button>
<button type="button" class="chip" data-filter="2025">2025</button>
<button type="button" class="chip" data-filter="高中">高中</button>
<button type="button" class="chip chip-random" id="gallery-random">随机回忆一张</button>
</div>
<p class="gallery-stats" id="gallery-stats"></p>
<p class="gallery-empty" id="gallery-empty" hidden>没找到符合的照片，换个词试试。</p>
</div>

<div class="timeline" id="gallery-timeline">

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
.lb-close,.lb-prev,.lb-next{position:absolute;background:rgba(255,255,255,.12);color:#fff;border:none;border-radius:50%;width:2.6rem;height:2.6rem;font-size:1.5rem;cursor:pointer;line-height:1}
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
