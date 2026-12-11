---
title: 足迹
date: 2026-12-11 16:05:00
layout: page
---

去过的地方，点标记能看当时记了什么。

<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<div id="footprint-map"></div>

<div class="footprint-list">
<div class="fp-item"><strong>都江堰</strong> · 2025 年 10 月<br>和同学去玩，晚上的江水被灯光照成蓝色。<a href="/gallery/">看照片</a></div>
<div class="fp-item"><strong>成都 · 中国西部国际博览城</strong> · 2025 年 10 月<br>第一次去漫展，碰到的一群 coser。<a href="/gallery/">看照片</a></div>
<div class="fp-item"><strong>别同古（阿坝）</strong> · 2025 年 5 月<br>第一次爬雪山。本来想爬萨武神山，封山了；改去翡翠之眼，也封山了，最后来了别同古。<a href="/gallery/">看照片</a></div>
<div class="fp-item"><strong>光雾山</strong> · 2025 年 1 月<br>和家人去的，燕子岭。<a href="/gallery/">看照片</a></div>
<div class="fp-item"><strong>梵净山</strong> · 2025 年 1 月<br>和家人去的，山上全是雾。<a href="/gallery/">看照片</a></div>
</div>

<style>
#footprint-map{height:460px;border-radius:10px;margin-top:1.4rem;z-index:0}
.fp-dot{width:16px;height:16px;border-radius:50%;background:#4cc9f0;border:3px solid #06222e;box-shadow:0 0 0 5px rgba(76,201,240,.3)}
.footprint-list{margin-top:1.6rem;display:grid;gap:1rem}
.fp-item{line-height:1.7;opacity:.92}
.fp-item a{margin-left:.5rem}
.leaflet-popup-content{line-height:1.6}
</style>

<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
(function () {
  var places = [
    { name: '都江堰', lat: 30.994, lng: 103.617, date: '2025 年 10 月', note: '和同学去玩，晚上的江水被灯光照成蓝色。' },
    { name: '成都 · 中国西部国际博览城', lat: 30.425, lng: 104.068, date: '2025 年 10 月', note: '第一次去漫展，碰到的一群 coser。' },
    { name: '别同古（阿坝）', lat: 30.90, lng: 102.60, date: '2025 年 5 月', note: '第一次爬雪山。萨武神山和翡翠之眼都封山了，最后来了别同古。' },
    { name: '光雾山', lat: 32.66, lng: 106.80, date: '2025 年 1 月', note: '和家人去的，燕子岭。' },
    { name: '梵净山', lat: 27.91, lng: 108.68, date: '2025 年 1 月', note: '和家人去的，山上全是雾。' }
  ];
  var map = L.map('footprint-map', { scrollWheelZoom: false });
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    maxZoom: 18
  }).addTo(map);
  var icon = L.divIcon({ className: '', html: '<div class="fp-dot"></div>', iconSize: [16, 16], iconAnchor: [8, 8] });
  var bounds = [];
  places.forEach(function (place) {
    var marker = L.marker([place.lat, place.lng], { icon: icon }).addTo(map);
    marker.bindPopup('<strong>' + place.name + '</strong><br>' + place.date + '<br>' + place.note + '<br><a href="/gallery/">看照片</a>');
    bounds.push([place.lat, place.lng]);
  });
  map.fitBounds(bounds, { padding: [40, 40] });
})();
</script>
