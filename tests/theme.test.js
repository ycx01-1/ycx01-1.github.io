const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('uses the local tech-dark theme and defines core layouts', () => {
  assert.equal(read('_config.yml').match(/^theme:\s*(.+)$/m)?.[1], 'tech-dark');
  for (const file of ['layout/layout.ejs', 'layout/index.ejs', 'layout/post.ejs', 'layout/page.ejs', 'layout/archive.ejs', 'layout/category.ejs', 'layout/tag.ejs', 'layout/categories.ejs', 'layout/tags.ejs', 'layout/search.ejs', 'source/css/style.styl', 'source/favicon.svg']) {
    assert.ok(fs.existsSync(path.join(root, 'themes/tech-dark', file)), `missing ${file}`);
  }
});

test('resource library exposes delete tooling', () => {
  assert.ok(fs.existsSync(path.join(root, 'tools/delete-resource.js')), 'missing delete script');
  assert.ok(fs.existsSync(path.join(root, '.github/workflows/remove-resource.yml')), 'missing delete workflow');
  // 删除入口用关键词搜索（string 输入 + 脚本模糊匹配），不再写死下拉选项
  assert.match(read('.github/workflows/remove-resource.yml'), /type: string/);
  assert.doesNotMatch(read('.github/workflows/remove-resource.yml'), /type: choice/);
  assert.match(read('tools/delete-resource.js'), /toLowerCase/);
  // 管理页：浏览器直连 GitHub 接口，令牌只存本机
  assert.ok(fs.existsSync(path.join(root, 'source/manage/index.md')), 'missing manage page');
  const manage = read('source/manage/index.md');
  assert.match(manage, /api\.github\.com\/repos\/ycx01-1\/ycx01-1\.github\.io\/actions\/workflows\/remove-resource\.yml\/dispatches/);
  assert.match(manage, /localStorage/);
  assert.match(manage, /admin-search/);
  assert.doesNotMatch(manage, /window\.prompt/);
});

test('generated site exposes the planned routes and content', () => {
  for (const file of ['index.html', 'about/index.html', 'archives/index.html', 'categories/index.html', 'tags/index.html']) {
    assert.ok(fs.existsSync(path.join(root, 'public', file)), `missing public/${file}; run npm run build first`);
  }
  const index = read('public/index.html');
  assert.match(index, /tech-dark|terminal|最新文章/i);
  assert.match(index, /data-theme-toggle/);
  assert.match(read('public/categories/index.html'), /工具实践/);
  assert.match(read('public/tags/index.html'), /FDM/);
  const fdmPost = read('public/2026/08/23/fdm-download-speed/index.html');
  assert.match(fdmPost, /categories\/%E5%B7%A5%E5%85%B7%E5%AE%9E%E8%B7%B5/);
  assert.match(fdmPost, /预计阅读 \d+ 分钟/);
  assert.match(fdmPost, /article-toc-desktop/);
  assert.ok(fs.existsSync(path.join(root, 'public/search/index.html')));
  assert.match(read('public/search.json'), /FDM/);
  assert.match(read('public/feed.xml'), /<rss version="2\.0">/);
  assert.ok(fs.existsSync(path.join(root, 'public/favicon.svg')));
  assert.ok(fs.existsSync(path.join(root, 'public/resources/index.html')), 'missing public/resources/index.html');
  assert.ok(fs.existsSync(path.join(root, 'public/manage/index.html')), 'missing public/manage/index.html');
  assert.match(read('public/manage/index.html'), /admin-results/);
  assert.match(read('public/css/style.css'), /\.admin-confirm-overlay/);
  assert.ok(fs.existsSync(path.join(root, 'public/resources/catalog.json')), 'missing public/resources/catalog.json');
  assert.ok(fs.existsSync(path.join(root, 'public/downloads/docs/kecheng-diangong-review-2024-2026.zip')), 'missing review zip');
  assert.ok(fs.existsSync(path.join(root, 'public/downloads/docs/java-practice-123-answers.docx')), 'missing java answers docx');
  assert.match(read('public/resources/catalog.json'), /科成电工/);
  assert.match(read('public/resources/catalog.json'), /java练习123/);
  assert.match(read('public/index.html'), /资料库/);
  assert.match(read('public/resources/index.html'), /resource-remove/);
  // 移除按钮直接跳转到 GitHub 工作流，不再弹窗要求复制标识
  assert.doesNotMatch(read('public/resources/index.html'), /window\.prompt/);
  assert.match(read('public/css/style.css'), /\.resource-remove/);
  assert.match(read('public/css/style.css'), /scroll-margin-top:\s*96px/);
  assert.match(read('public/index.html'), /style\.css\?v=20260823-2/);
});
