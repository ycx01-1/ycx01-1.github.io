---
title: 书单
date: 2026-12-11 16:16:00
layout: page
---

读过的书，想到就往里加。按读完的时间先后排，方便以后温故。

<div id="bookshelf-app">
<div class="bs-stats" id="bs-stats"></div>
<div class="bs-controls">
<button type="button" class="bs-chip active" data-year="all">全部</button>
<button type="button" class="bs-chip" data-year="2024">2024</button>
<button type="button" class="bs-chip" data-year="2025">2025</button>
<button type="button" class="bs-chip" data-year="2026">2026</button>
<button type="button" id="bs-random">随手抽一本温故</button>
</div>
<div id="bs-shelves"></div>
<div id="bs-heat"></div>
<div id="bs-detail" hidden><div class="bs-card"><button type="button" id="bs-close" aria-label="关闭">×</button><div id="bs-card-body"></div></div></div>
</div>
<style>
#bookshelf-app{margin:1.2rem 0 2rem}
.bs-stats{display:flex;gap:.7rem;flex-wrap:wrap;margin-bottom:1rem}
.bs-stat{flex:1;min-width:110px;border:1px solid rgba(76,201,240,.25);border-radius:12px;padding:.8rem 1rem;background:rgba(76,201,240,.05)}
.bs-stat b{display:block;font-size:1.5em;color:#4cc9f0;line-height:1.2}
.bs-stat span{opacity:.7;font-size:.88em}
.bs-controls{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1.2rem}
.bs-chip,#bs-random{padding:.45rem 1rem;border:1px solid rgba(76,201,240,.4);background:transparent;color:inherit;border-radius:999px;cursor:pointer}
.bs-chip.active{background:rgba(76,201,240,.16);color:#4cc9f0;border-color:#4cc9f0}
#bs-random{margin-left:auto;border-color:rgba(240,201,76,.55);color:#f0c94c}
.bs-year{margin:1.6rem 0 .4rem;font-size:1.05em;letter-spacing:.15em;opacity:.85}
.bs-shelf{display:flex;align-items:flex-end;gap:3px;padding:0 10px;min-height:196px;perspective:1200px;background:linear-gradient(180deg,rgba(255,255,255,.03),rgba(0,0,0,.18));border-radius:8px 8px 0 0;overflow-x:auto;scrollbar-width:thin}
.bs-board{height:14px;border-radius:3px;background:linear-gradient(180deg,#8a6238,#5c3f22 55%,#3d2812);box-shadow:0 10px 18px rgba(0,0,0,.5);margin-bottom:1.4rem}
.bs-book{position:relative;flex:none;cursor:pointer;transform-style:preserve-3d;transition:transform .45s cubic-bezier(.23,1,.32,1);border-radius:3px 5px 5px 3px}
.bs-book:hover,.bs-book.pulled{transform:translateY(-14px) rotateY(-24deg)}
.bs-spine{position:absolute;inset:0;border-radius:3px 5px 5px 3px;display:flex;align-items:center;justify-content:center;box-shadow:inset 3px 0 5px rgba(255,255,255,.22),inset -4px 0 7px rgba(0,0,0,.42),inset 0 10px 0 rgba(255,240,210,.13),inset 0 -10px 0 rgba(0,0,0,.2)}
.bs-spine::before,.bs-spine::after{content:'';position:absolute;left:15%;right:15%;height:1px;background:rgba(240,220,170,.75)}
.bs-spine::before{top:16px}.bs-spine::after{bottom:16px}
.bs-title{writing-mode:vertical-rl;font-family:Georgia,'Noto Serif SC','Songti SC',serif;letter-spacing:.14em;color:#f3e5c3;text-shadow:0 1px 2px rgba(0,0,0,.65);max-height:88%;overflow:hidden;white-space:nowrap}
.bs-cover{position:absolute;top:0;left:100%;height:100%;width:118px;transform-origin:left center;transform:rotateY(96deg);border-radius:2px 6px 6px 2px;padding:.8rem .7rem;box-sizing:border-box;color:#f7ecd2;font-family:Georgia,'Noto Serif SC',serif;box-shadow:inset 4px 0 8px rgba(0,0,0,.35)}
.bs-cover b{display:block;font-size:.98em;line-height:1.45;margin-bottom:.5rem}
.bs-cover span{font-size:.78em;opacity:.85;line-height:1.6;display:block}
#bs-heat{margin-top:.6rem}
.bs-heat-row{display:flex;align-items:center;gap:.35rem;margin:.3rem 0}
.bs-heat-row em{width:3.2em;font-style:normal;opacity:.75;font-size:.9em}
.bs-cell{width:18px;height:18px;border-radius:4px;background:rgba(255,255,255,.07)}
.bs-cell.l1{background:rgba(76,201,240,.35)}.bs-cell.l2{background:rgba(76,201,240,.65)}.bs-cell.l3{background:#4cc9f0}
#bs-detail{position:fixed;inset:0;z-index:999;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:1rem}
#bs-detail[hidden]{display:none}
.bs-card{position:relative;max-width:420px;width:100%;background:#101c26;border:1px solid rgba(76,201,240,.4);border-radius:14px;padding:1.6rem}
.bs-card h3{margin:.2rem 0 .8rem;font-family:Georgia,'Noto Serif SC',serif}
.bs-card p{margin:.35rem 0;opacity:.9}
#bs-close{position:absolute;top:.6rem;right:.9rem;background:none;border:none;color:inherit;font-size:1.5rem;cursor:pointer}
@media (max-width:800px){.bs-shelf{min-height:172px}.bs-cover{display:none}.bs-book:hover,.bs-book.pulled{transform:translateY(-10px)}}
</style>
<script>
(function () {
  var BOOKS = [{"t": "英语极简学习法", "y": 2024, "m": 11, "min": 131, "note": ""}, {"t": "21天逆袭人生", "y": 2024, "m": 11, "min": 268, "note": ""}, {"t": "微习惯", "y": 2024, "m": 11, "min": 209, "note": "目标小到不可能失败，才容易坚持。"}, {"t": "放弃减肥，我瘦了60斤", "y": 2024, "m": 11, "min": 288, "note": ""}, {"t": "时间管理", "y": 2024, "m": 11, "min": 97, "note": ""}, {"t": "搜索力", "y": 2024, "m": 11, "min": 213, "note": ""}, {"t": "即兴表达", "y": 2024, "m": 11, "min": 158, "note": ""}, {"t": "图解易经（白话图解速断版）", "y": 2024, "m": 12, "min": 184, "note": ""}, {"t": "多维度思考", "y": 2024, "m": 12, "min": 239, "note": ""}, {"t": "好好学习（升级版）", "y": 2024, "m": 12, "min": 384, "note": ""}, {"t": "认知突围：做复杂时代的明白人", "y": 2024, "m": 12, "min": 320, "note": ""}, {"t": "好起来的从来都不是生活，而是你自己", "y": 2025, "m": 2, "min": 123, "note": ""}, {"t": "生活奇奇怪怪，你要可可爱爱", "y": 2025, "m": 2, "min": 343, "note": ""}, {"t": "以幽默的方式过一生", "y": 2025, "m": 2, "min": 495, "note": ""}, {"t": "假装自己很外向", "y": 2025, "m": 2, "min": 157, "note": ""}, {"t": "认知驱动", "y": 2025, "m": 2, "min": 159, "note": ""}, {"t": "认知觉醒（青少年学习版）", "y": 2025, "m": 2, "min": 109, "note": ""}, {"t": "我在100天内自学英文翻转人生", "y": 2025, "m": 2, "min": 44, "note": ""}, {"t": "一日一舍", "y": 2025, "m": 2, "min": 105, "note": ""}, {"t": "蔡志忠的100个成长智慧", "y": 2025, "m": 3, "min": 59, "note": ""}, {"t": "极简生活：断舍离的艺术（2版）", "y": 2025, "m": 3, "min": 22, "note": ""}, {"t": "认知觉醒：开启自我改变的原动力", "y": 2025, "m": 3, "min": 488, "note": ""}, {"t": "这就是人性：人间生存的醒脑指南", "y": 2025, "m": 12, "min": 183, "note": ""}, {"t": "明朝那些事儿（全集）", "y": 2026, "m": 2, "min": 3719, "note": ""}, {"t": "你越淡，人越顺", "y": 2026, "m": 2, "min": 45, "note": ""}, {"t": "活着", "y": 2026, "m": 2, "min": 306, "note": ""}, {"t": "许三观卖血记", "y": 2026, "m": 2, "min": 305, "note": ""}, {"t": "文城", "y": 2026, "m": 2, "min": 575, "note": ""}, {"t": "半小时讲透第一性原理（轻思维）", "y": 2026, "m": 6, "min": 33, "note": ""}, {"t": "大脑开挂", "y": 2026, "m": 6, "min": 257, "note": ""}, {"t": "从“我懂了”到“我做了”", "y": 2026, "m": 7, "min": 27, "note": ""}, {"t": "早起的奇迹", "y": 0, "m": 0, "min": 0, "note": "有些话当时听不懂，过段时间再读，突然就懂了。"}];
  var PALETTE = ['#5b3a4a','#31456b','#3d5a45','#6b4a2f','#4a3a63','#71563a','#2f5d63','#63383a','#44586e','#5d6136','#7a4a3a','#3a4a7a'];
  var shelvesEl = document.getElementById('bs-shelves');
  var detail = document.getElementById('bs-detail');
  var cardBody = document.getElementById('bs-card-body');
  if (!shelvesEl) return;
  function fmt(min) { if (!min) return '未记录'; var h = Math.floor(min/60), m = min%60; return h ? (h + ' 小时' + (m ? ' ' + m + ' 分' : '')) : m + ' 分钟'; }
  var finished = BOOKS.filter(function (b) { return b.y > 0; });
  var totalMin = finished.reduce(function (s, b) { return s + b.min; }, 0);
  var longest = finished.slice().sort(function (a, b) { return b.min - a.min; })[0];
  document.getElementById('bs-stats').innerHTML =
    '<div class="bs-stat"><b>' + finished.length + ' 本</b><span>读完</span></div>' +
    '<div class="bs-stat"><b>' + Math.floor(totalMin/60) + ' 小时 ' + (totalMin%60) + ' 分</b><span>总阅读时长</span></div>' +
    '<div class="bs-stat"><b>' + fmt(Math.round(totalMin/finished.length)) + '</b><span>平均每本</span></div>' +
    '<div class="bs-stat"><b>' + longest.t + '</b><span>最厚的一本 · ' + fmt(longest.min) + '</span></div>';
  function bookEl(b, i) {
    var w = b.min ? Math.max(26, Math.min(64, 22 + Math.sqrt(b.min) * 0.85)) : 34;
    var h = 150 + ((i * 37) % 34);
    var color = PALETTE[i % PALETTE.length];
    var el = document.createElement('div');
    el.className = 'bs-book';
    el.style.width = w + 'px';
    el.style.height = h + 'px';
    el.title = b.t;
    el.innerHTML = '<div class="bs-spine" style="background:linear-gradient(90deg,rgba(0,0,0,.28),rgba(255,255,255,.07) 32%,rgba(0,0,0,.3)),' + color + '"><span class="bs-title" style="font-size:' + (w > 40 ? 15 : 13) + 'px">' + b.t + '</span></div>' +
      '<div class="bs-cover" style="background:linear-gradient(160deg,rgba(255,255,255,.1),rgba(0,0,0,.28)),' + color + '"><b>' + b.t + '</b><span>' + (b.y ? b.y + ' 年 ' + b.m + ' 月读完' : '其他读过') + '</span><span>' + fmt(b.min) + '</span></div>';
    el.addEventListener('click', function () { showDetail(b); });
    return el;
  }
  function render(yearFilter) {
    shelvesEl.innerHTML = '';
    [2026, 2025, 2024, 0].forEach(function (year) {
      if (yearFilter !== 'all' && String(year) !== yearFilter) return;
      var list = BOOKS.filter(function (b) { return b.y === year; });
      if (!list.length) return;
      var title = document.createElement('div');
      title.className = 'bs-year';
      title.textContent = year ? year + ' 年 · ' + list.length + ' 本' : '其他读过';
      shelvesEl.appendChild(title);
      var shelf = document.createElement('div');
      shelf.className = 'bs-shelf';
      list.forEach(function (b) { shelf.appendChild(bookEl(b, BOOKS.indexOf(b))); });
      shelvesEl.appendChild(shelf);
      var board = document.createElement('div');
      board.className = 'bs-board';
      shelvesEl.appendChild(board);
    });
  }
  function showDetail(b) {
    var rank = b.min ? finished.slice().sort(function (a, c) { return c.min - a.min; }).indexOf(b) + 1 : 0;
    cardBody.innerHTML = '<h3>《' + b.t + '》</h3>' +
      '<p>' + (b.y ? b.y + ' 年 ' + b.m + ' 月读完' : '其他读过') + '</p>' +
      '<p>阅读时长：' + fmt(b.min) + (rank ? '（时长第 ' + rank + '）' : '') + '</p>' +
      (b.note ? '<p>' + b.note + '</p>' : '');
    detail.hidden = false;
  }
  document.getElementById('bs-close').addEventListener('click', function () { detail.hidden = true; });
  detail.addEventListener('click', function (e) { if (e.target === detail) detail.hidden = true; });
  document.querySelectorAll('.bs-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      document.querySelectorAll('.bs-chip').forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      render(chip.getAttribute('data-year'));
    });
  });
  document.getElementById('bs-random').addEventListener('click', function () {
    var b = finished[Math.floor(Math.random() * finished.length)];
    showDetail(b);
  });
  var heat = document.getElementById('bs-heat');
  var heatHtml = '<div class="bs-year">阅读热力</div>';
  [2024, 2025, 2026].forEach(function (year) {
    heatHtml += '<div class="bs-heat-row"><em>' + year + '</em>';
    for (var m = 1; m <= 12; m++) {
      var count = finished.filter(function (b) { return b.y === year && b.m === m; }).length;
      var cls = count === 0 ? '' : count <= 2 ? 'l1' : count <= 5 ? 'l2' : 'l3';
      heatHtml += '<div class="bs-cell ' + cls + '" title="' + year + ' 年 ' + m + ' 月 · ' + count + ' 本"></div>';
    }
    heatHtml += '</div>';
  });
  heat.innerHTML = heatHtml;
  render('all');
})();
</script>


## 读完（31 本）

### 2024 年

- **《英语极简学习法》** — 11 月读完，2 小时 11 分钟
- **《21 天逆袭人生》** — 11 月读完，4 小时 28 分钟
- **《微习惯》** — 11 月读完，3 小时 29 分钟。目标小到不可能失败，才容易坚持。
- **《放弃减肥，我瘦了 60 斤》** — 11 月读完，4 小时 48 分钟
- **《时间管理》** — 11 月读完，1 小时 37 分钟
- **《搜索力》** — 11 月读完，3 小时 33 分钟
- **《即兴表达》** — 11 月读完，2 小时 38 分钟
- **《图解易经（白话图解速断版）》** — 12 月读完，3 小时 4 分钟
- **《多维度思考》** — 12 月读完，3 小时 59 分钟
- **《好好学习（升级版）》** — 12 月读完，6 小时 24 分钟
- **《认知突围：做复杂时代的明白人》** — 12 月读完，5 小时 20 分钟

### 2025 年

- **《好起来的从来都不是生活，而是你自己》** — 2 月读完，2 小时 3 分钟
- **《生活奇奇怪怪，你要可可爱爱》** — 2 月读完，5 小时 43 分钟
- **《以幽默的方式过一生》** — 2 月读完，8 小时 15 分钟
- **《假装自己很外向》** — 2 月读完，2 小时 37 分钟
- **《认知驱动》** — 2 月读完，2 小时 39 分钟
- **《认知觉醒（青少年学习版）》** — 2 月读完，1 小时 49 分钟
- **《我在 100 天内自学英文翻转人生》** — 2 月读完，44 分钟
- **《一日一舍》** — 2 月读完，1 小时 45 分钟
- **《蔡志忠的 100 个成长智慧》** — 3 月读完，59 分钟
- **《极简生活：断舍离的艺术（2 版）》** — 3 月读完，22 分钟
- **《认知觉醒：开启自我改变的原动力》** — 3 月读完，8 小时 8 分钟
- **《这就是人性：人间生存的醒脑指南》** — 12 月读完，3 小时 3 分钟

### 2026 年

- **《明朝那些事儿（全集）》** — 2 月读完，61 小时 59 分钟
- **《你越淡，人越顺》** — 2 月读完，45 分钟
- **《活着》** — 2 月读完，5 小时 6 分钟
- **《许三观卖血记》** — 2 月读完，5 小时 5 分钟
- **《文城》** — 2 月读完，9 小时 35 分钟
- **《半小时讲透第一性原理（轻思维）》** — 6 月读完，33 分钟
- **《大脑开挂》** — 6 月读完，4 小时 17 分钟
- **《从“我懂了”到“我做了”》** — 7 月读完，27 分钟

## 其他读过

- **《早起的奇迹》** — 有些话当时听不懂，过段时间再读，突然就懂了。

## 在读

在读的还有很多，不一一列了。读完一本，就往上面加一本。
