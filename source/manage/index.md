---
title: 资料管理
date: 2026-12-08 23:35:00
layout: page
---

这个页面用来管理资料库：输入关键词，从匹配的资料里点选一条直接删除。**令牌只保存在你自己的浏览器里**，不会上传到任何服务器；别人打开这个页面看不到你的令牌，也删不了任何东西。

<div class="admin-token-box">
  <div class="admin-token-row">
    <label for="admin-token">GitHub 令牌</label>
    <input id="admin-token" type="password" placeholder="粘贴你的 GitHub Personal Access Token" autocomplete="off">
    <button type="button" id="admin-token-save" class="admin-btn">保存令牌</button>
    <button type="button" id="admin-token-test" class="admin-btn admin-btn-ghost">测试令牌</button>
  </div>
  <p id="admin-token-status" class="admin-status"></p>
  <details class="admin-help" open>
    <summary>怎么获取令牌？需要什么权限？（403 看第 4 步）</summary>
    <ol>
      <li>打开 <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">GitHub 令牌创建页</a>，用你的账号登录。</li>
      <li>Token name 随便填（如 <code>blog-resource-manager</code>），Expiration 建议 90 days。</li>
      <li>Resource owner 选 <code>ycx01-1</code>；Repository access 选 <em>Only select repositories</em>，勾选 <code>ycx01-1.github.io</code>。</li>
      <li>Permissions → Repository permissions 里，点 <strong>Add permission</strong> 添加 <strong>Actions</strong>，然后<strong class="admin-em">务必把它右边的下拉框从默认的 Read-only 改成 Read and write</strong> —— 加权限后默认就是只读，这一步最容易漏，漏了就会报 403。同样把 <strong>Contents</strong> 设为 <strong>Read and write</strong>。</li>
      <li>点 Generate token，复制生成的 <code>github_pat_...</code>，粘贴到上面的输入框并保存，再点一次「测试令牌」确认。</li>
    </ol>
    <p>如果之前生成的令牌没改对权限：回到 <a href="https://github.com/settings/personal-access-tokens" target="_blank" rel="noopener">令牌列表</a> 找到它，把 Actions 改成 Read and write 即可 — <strong>令牌值不变，不用重新生成</strong>。</p>
    <p>令牌只用于调用 GitHub 官方接口触发删除工作流。随时可以点下面的按钮清除本机令牌。</p>
  </details>
  <button type="button" id="admin-token-clear" class="admin-btn admin-btn-ghost">清除本机令牌</button>
</div>

<div class="admin-search-box">
  <label for="admin-search">输入关键词，筛选出要删的资料</label>
  <input id="admin-search" type="search" placeholder="例如：java、电工、练手……">
  <p id="admin-count" class="admin-count"></p>
</div>

<div id="admin-results" class="admin-results"></div>
<p id="admin-message" class="admin-message" aria-live="polite"></p>

<div id="admin-confirm" class="admin-confirm-overlay" hidden>
  <div class="admin-confirm-box">
    <h3>确认删除？</h3>
    <p>即将删除：<strong id="admin-confirm-name"></strong></p>
    <p class="admin-confirm-hint">删除会移除资料文件和目录条目，并自动重新发布站点。此操作不可撤销。</p>
    <div class="admin-confirm-actions">
      <button type="button" id="admin-confirm-cancel" class="admin-btn admin-btn-ghost">取消</button>
      <button type="button" id="admin-confirm-ok" class="admin-btn admin-btn-danger">确认删除</button>
    </div>
  </div>
</div>

<script>
(function () {
  var TOKEN_KEY = 'ycx_blog_resource_token';
  var API_URL = 'https://api.github.com/repos/ycx01-1/ycx01-1.github.io/actions/workflows/remove-resource.yml/dispatches';
  var CATALOG_URL = '/resources/catalog.json';

  var tokenInput = document.getElementById('admin-token');
  var tokenStatus = document.getElementById('admin-token-status');
  var tokenSave = document.getElementById('admin-token-save');
  var tokenTest = document.getElementById('admin-token-test');
  var tokenClear = document.getElementById('admin-token-clear');
  var search = document.getElementById('admin-search');
  var count = document.getElementById('admin-count');
  var results = document.getElementById('admin-results');
  var message = document.getElementById('admin-message');

  var items = [];
  var pending = null;

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function say(text, isError) {
    message.textContent = text || '';
    message.className = 'admin-message' + (text ? (isError ? ' is-error' : ' is-ok') : '');
  }

  function token() {
    try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; }
  }

  function setToken(value) {
    try { localStorage.setItem(TOKEN_KEY, value); return true; }
    catch (e) { return false; }
  }

  function initToken() {
    var saved = token();
    if (saved) {
      tokenInput.value = saved;
      tokenStatus.textContent = '本机已保存令牌。';
      tokenStatus.className = 'admin-status is-ok';
    }
  }

  tokenSave.addEventListener('click', function () {
    var value = tokenInput.value.trim();
    if (!value) {
      tokenStatus.textContent = '请先粘贴令牌。';
      tokenStatus.className = 'admin-status is-error';
      return;
    }
    if (setToken(value)) {
      tokenStatus.textContent = '已保存到本机浏览器，刷新页面也不会丢。';
      tokenStatus.className = 'admin-status is-ok';
    } else {
      tokenStatus.textContent = '浏览器拒绝保存（可能禁用了本地存储），本次会话仍可使用。';
      tokenStatus.className = 'admin-status is-error';
    }
  });

  tokenClear.addEventListener('click', function () {
    try { localStorage.removeItem(TOKEN_KEY); } catch (e) {}
    tokenInput.value = '';
    tokenStatus.textContent = '本机令牌已清除。';
    tokenStatus.className = 'admin-status';
  });

  function apiHeaders(key) {
    return {
      'Authorization': 'Bearer ' + key,
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    };
  }

  tokenTest.addEventListener('click', function () {
    var key = tokenInput.value.trim() || token();
    if (!key) {
      tokenStatus.textContent = '请先粘贴令牌。';
      tokenStatus.className = 'admin-status is-error';
      return;
    }
    tokenTest.disabled = true;
    tokenStatus.textContent = '正在检查令牌…';
    tokenStatus.className = 'admin-status';

    fetch('https://api.github.com/user', { headers: apiHeaders(key), cache: 'no-store' })
      .then(function (response) {
        if (!response.ok) throw new Error('令牌无效或已过期（HTTP ' + response.status + '）。请重新生成。');
        return response.json();
      })
      .then(function (user) {
        return fetch('https://api.github.com/repos/ycx01-1/ycx01-1.github.io', { headers: apiHeaders(key), cache: 'no-store' })
          .then(function (response) {
            if (response.status === 404) throw new Error('令牌没有授权到 ycx01-1.github.io 这个仓库。请检查 Repository access。');
            if (!response.ok) throw new Error('无法访问仓库（HTTP ' + response.status + '）。');
            return user;
          });
      })
      .then(function (user) {
        tokenStatus.textContent = '身份有效（' + user.login + '），仓库可访问。权限是否足够以下次删除为准：若仍报 403，说明 Actions 权限还是 Read-only，去令牌设置页改成 Read and write 即可，令牌值不用变。';
        tokenStatus.className = 'admin-status is-ok';
      })
      .catch(function (error) {
        tokenStatus.textContent = error.message;
        tokenStatus.className = 'admin-status is-error';
      })
      .finally(function () {
        tokenTest.disabled = false;
      });
  });

  function render() {
    var keyword = (search.value || '').trim().toLowerCase();
    var visible = items.filter(function (item) {
      var haystack = [item.title, item.description, item.category, item.file, item.url, (item.tags || []).join(' ')]
        .filter(Boolean).join(' ').toLowerCase();
      return haystack.indexOf(keyword) !== -1;
    });

    count.textContent = keyword
      ? '匹配到 ' + visible.length + ' 条（共 ' + items.length + ' 条）'
      : '共 ' + items.length + ' 条资料';

    if (!visible.length) {
      results.innerHTML = '<p class="admin-empty">' + (keyword ? '没有匹配的资料，换个关键词试试。' : '资料库目前是空的。') + '</p>';
      return;
    }

    var html = '';
    visible.forEach(function (item, index) {
      var target = item.title;
      html += '<div class="admin-item">' +
        '<div class="admin-item-main">' +
          '<h3>' + escapeHtml(item.title) + '</h3>' +
          '<p class="admin-item-meta">' + escapeHtml(item.category || '未分类') +
            ' · ' + escapeHtml(item.file || item.url || '') + '</p>' +
        '</div>' +
        '<button type="button" class="admin-delete" data-index="' + index + '" data-title="' + escapeHtml(target) + '">删除</button>' +
      '</div>';
    });
    results.innerHTML = html;
  }

  search.addEventListener('input', function () {
    say('');
    render();
  });

  results.addEventListener('click', function (event) {
    var button = event.target.closest('.admin-delete');
    if (!button) return;
    pending = {
      title: button.getAttribute('data-title'),
      button: button
    };
    showConfirm();
  });

  function showConfirm() {
    var box = document.getElementById('admin-confirm');
    document.getElementById('admin-confirm-name').textContent = pending.title;
    box.hidden = false;
  }

  function hideConfirm() {
    document.getElementById('admin-confirm').hidden = true;
    pending = null;
  }

  document.getElementById('admin-confirm-cancel').addEventListener('click', hideConfirm);
  document.getElementById('admin-confirm-ok').addEventListener('click', function () {
    if (!pending) return;
    var current = pending;
    var key = tokenInput.value.trim() || token();
    if (!key) {
      hideConfirm();
      say('请先在上方填入并保存 GitHub 令牌。', true);
      document.getElementById('admin-token').focus();
      return;
    }

    var okButton = document.getElementById('admin-confirm-ok');
    okButton.disabled = true;
    okButton.textContent = '提交中…';

    fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + key,
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ref: 'main', inputs: { resource_id: current.title } })
    }).then(function (response) {
      if (response.status === 204) {
        hideConfirm();
        items = items.filter(function (item) { return item.title !== current.title; });
        say('已提交删除「' + current.title + '」，约 1 分钟后生效并自动重新发布。');
        render();
      } else {
        return response.text().then(function (text) {
          throw new Error('HTTP ' + response.status + '：' + text.slice(0, 200));
        });
      }
    }).catch(function (error) {
      hideConfirm();
      var extra = '。若提示 403：令牌里 Actions 权限还是默认的 Read-only，去令牌设置页改成 Read and write 即可（令牌值不变、不用重新生成），然后直接重试。';
      say('提交失败：' + error.message + extra, true);
    }).finally(function () {
      okButton.disabled = false;
      okButton.textContent = '确认删除';
    });
  });

  initToken();
  fetch(CATALOG_URL + '?t=' + Date.now(), { cache: 'no-store' })
    .then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    })
    .then(function (data) {
      items = Array.isArray(data) ? data : (data.items || []);
      render();
    })
    .catch(function (error) {
      results.innerHTML = '<p class="admin-empty">资料列表加载失败：' + escapeHtml(error.message) + '</p>';
    });
})();
</script>
