---
title: 足迹
date: 2026-12-11 16:05:00
layout: page
---

去过的地方，点标记能看当时记了什么。

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css">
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

<script src="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js"></script>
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
  L.tileLayer('https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}', {
    subdomains: ['1', '2', '3', '4'],
    attribution: '&copy; 高德地图',
    maxZoom: 18
  }).addTo(map);

  // 高德底图是 GCJ-02 坐标系，把标记从 WGS-84 转过去，避免偏移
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
  var icon = L.divIcon({ className: '', html: '<div class="fp-dot"></div>', iconSize: [16, 16], iconAnchor: [8, 8] });
  var bounds = [];
  places.forEach(function (place) {
    var pos = wgs2gcj(place.lat, place.lng);
    var marker = L.marker(pos, { icon: icon }).addTo(map);
    marker.bindPopup('<strong>' + place.name + '</strong><br>' + place.date + '<br>' + place.note + '<br><a href="/gallery/">看照片</a>');
    bounds.push(pos);
  });
  map.fitBounds(bounds, { padding: [40, 40] });
})();
</script>
