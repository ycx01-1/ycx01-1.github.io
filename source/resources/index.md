---
title: 资料库
date: 2026-12-08 21:00:00
layout: page
---

这里集中放我整理的工具、模板、文档和常用链接。资料会持续更新；标注“下载”的条目指向本站静态文件，标注“访问链接”的条目会跳转到原始站点。

<div class="resource-toolbar">
  <input id="resource-search" type="search" placeholder="搜索资料名称、描述或标签…" aria-label="搜索资料">
  <div id="resource-filters" class="resource-filters" aria-label="按分类筛选"></div>
</div>

<div id="resource-grid" class="resource-grid" aria-live="polite"></div>

<noscript>
  <p>当前浏览器未启用 JavaScript，无法加载资料卡片。你可以直接查看 <a href="/resources/catalog.json">资料目录（JSON）</a>。</p>
</noscript>

<p class="resource-note">
  想新增一份资料？把文件放进 <code>source/downloads/</code> 对应目录，再在 <code>source/resources/catalog.json</code> 里加一条记录即可。
  注意：仓库是公开的，放在这里的任何文件都可被任何人访问，请不要上传隐私内容。
</p>

<script>
(function () {
  var grid = document.getElementById('resource-grid');
  var filters = document.getElementById('resource-filters');
  var search = document.getElementById('resource-search');
  var items = [];
  var activeCategory = '全部';

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function isExternal(url) {
    return /^https?:\/\//i.test(url);
  }

  function render() {
    var keyword = (search.value || '').trim().toLowerCase();
    var visible = items.filter(function (item) {
      var inCategory = activeCategory === '全部' || item.category === activeCategory;
      var haystack = [item.title, item.description, item.category, (item.tags || []).join(' ')].join(' ').toLowerCase();
      return inCategory && haystack.indexOf(keyword) !== -1;
    });

    grid.innerHTML = '';
    if (!visible.length) {
      var empty = document.createElement('div');
      empty.className = 'resource-empty';
      empty.textContent = '没有找到匹配的资料，换个关键词或分类试试。';
      grid.appendChild(empty);
      return;
    }

    visible.forEach(function (item) {
      var url = item.url || item.file;
      if (!url) return;
      var external = isExternal(url);
      var card = document.createElement('article');
      card.className = 'resource-card';
      var tags = (item.tags || []).map(function (tag) {
        return '<span class="resource-tag">' + escapeHtml(tag) + '</span>';
      }).join('');
      card.innerHTML =
        '<div class="resource-card-top">' +
          '<span class="resource-category">' + escapeHtml(item.category || '未分类') + '</span>' +
          '<time class="resource-date">' + escapeHtml(item.updated || '') + '</time>' +
        '</div>' +
        '<h3>' + escapeHtml(item.title) + '</h3>' +
        (item.description ? '<p class="resource-desc">' + escapeHtml(item.description) + '</p>' : '') +
        (tags ? '<div class="resource-tags">' + tags + '</div>' : '') +
        '<div class="resource-card-footer">' +
          '<span class="resource-size">' + escapeHtml(item.size || '') + '</span>' +
          '<span class="resource-actions">' +
            '<button type="button" class="resource-remove" data-id="' + escapeHtml(item.file || item.url || item.title) + '" title="打开 GitHub 删除页面并复制资料标识">移除</button>' +
            '<span class="resource-action-divider"></span>' +
            '<a class="resource-download" href="' + escapeHtml(url) + '"' +
              (external
                ? ' target="_blank" rel="noopener"'
                : ' download' + (item.downloadName ? '="' + escapeHtml(item.downloadName) + '"' : '')) +
              '>' +
              (external ? '访问链接 ↗' : '下载 ↓') +
            '</a>' +
          '</span>' +
        '</div>';
      grid.appendChild(card);
    });
  }

  function renderFilters() {
    var categories = ['全部'];
    items.forEach(function (item) {
      if (item.category && categories.indexOf(item.category) === -1) categories.push(item.category);
    });
    filters.innerHTML = '';
    categories.forEach(function (category) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'resource-filter' + (category === activeCategory ? ' is-active' : '');
      button.textContent = category;
      button.addEventListener('click', function () {
        activeCategory = category;
        renderFilters();
        render();
      });
      filters.appendChild(button);
    });
  }

  search.addEventListener('input', render);

  grid.addEventListener('click', function (event) {
    var button = event.target.closest('.resource-remove');
    if (!button) return;
    var id = button.getAttribute('data-id');
    var workflowUrl = 'https://github.com/ycx01-1/ycx01-1.github.io/actions/workflows/delete-resource.yml';
    var tip = '标识已复制，已打开 GitHub 页面。\n\n注意：要点页面右侧的「Run workflow」按钮，在弹出的表单里粘贴——不是页面顶部那个搜索框！';
    function reset() { button.textContent = '移除'; }
    function copyFallback() {
      window.prompt('请手动复制下面的标识，到 GitHub 页面点右侧「Run workflow」后粘贴：', id);
    }
    // 先在用户手势内发起复制，再打开新页面，避免页面失焦导致复制被浏览器拒绝
    var copyPromise = (navigator.clipboard && navigator.clipboard.writeText)
      ? navigator.clipboard.writeText(id)
      : null;
    window.open(workflowUrl, '_blank', 'noopener');
    if (copyPromise) {
      copyPromise.then(function () {
        button.textContent = '已复制 ✓';
        window.alert(tip + '\n\n' + id);
        setTimeout(reset, 2000);
      }).catch(copyFallback);
    } else {
      copyFallback();
    }
  });

  // 加时间戳 + no-store，绕过浏览器与 CDN 缓存，部署后刷新即可看到最新目录
  fetch('/resources/catalog.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (response) {
      if (!response.ok) throw new Error('catalog.json ' + response.status);
      return response.json();
    })
    .then(function (data) {
      items = Array.isArray(data) ? data : (data.items || []);
      renderFilters();
      render();
    })
    .catch(function (error) {
      grid.innerHTML = '<div class="resource-empty">资料目录加载失败，请稍后再试。</div>';
      console.error(error);
    });
})();
</script>
