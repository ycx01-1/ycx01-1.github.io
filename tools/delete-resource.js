const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const catalogPath = path.join(root, 'source', 'resources', 'catalog.json');
const id = process.argv[2];

if (!id) {
  console.error('用法: node tools/delete-resource.js <资料标题 / 关键词 / 文件路径 / 外链>');
  process.exit(1);
}

let catalog;
try {
  catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
} catch (error) {
  console.error('读取 catalog.json 失败:', error.message);
  process.exit(1);
}

let index = catalog.findIndex((item) => item.file === id || item.url === id || item.title === id);

if (index === -1) {
  // 精确匹配不到时，按关键词模糊搜索：标题、路径、外链、标签命中即可
  const needle = id.toLowerCase();
  const matches = catalog.filter((item) => {
    const haystack = [item.title, item.file, item.url, (item.tags || []).join(' ')]
      .filter(Boolean).join(' ').toLowerCase();
    return haystack.indexOf(needle) !== -1;
  });
  if (matches.length === 1) {
    index = catalog.indexOf(matches[0]);
    console.log(`关键词「${id}」匹配到：${matches[0].title}`);
  } else if (matches.length > 1) {
    console.error(`关键词「${id}」匹配到 ${matches.length} 条资料，请写得更具体：`);
    matches.forEach((item) => console.error(`  - ${item.title}`));
    process.exit(1);
  } else {
    console.error(`未找到资料: ${id}`);
    console.error('当前资料列表：');
    catalog.forEach((item) => console.error(`  - ${item.title}  (${item.file || item.url})`));
    process.exit(1);
  }
}

const item = catalog[index];

if (item.file) {
  const relative = item.file.replace(/^\/+/, '');
  const filePath = path.resolve(root, 'source', relative);
  const downloadsRoot = path.resolve(root, 'source', 'downloads');

  if (filePath !== downloadsRoot && !filePath.startsWith(downloadsRoot + path.sep)) {
    console.error('拒绝删除：文件路径不在 source/downloads 目录内');
    process.exit(1);
  }

  if (fs.existsSync(filePath)) {
    fs.rmSync(filePath);
    console.log(`已删除文件: ${path.relative(root, filePath)}`);
  } else {
    console.warn(`文件不存在，跳过: ${path.relative(root, filePath)}`);
  }
}

catalog.splice(index, 1);
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n', 'utf8');
console.log(`已从目录移除: ${item.title}`);
