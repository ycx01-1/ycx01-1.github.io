const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const catalogPath = path.join(root, 'source', 'resources', 'catalog.json');
const id = process.argv[2];

if (!id) {
  console.error('用法: node tools/delete-resource.js <资料文件路径 / 外链 / 标题>');
  process.exit(1);
}

let catalog;
try {
  catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
} catch (error) {
  console.error('读取 catalog.json 失败:', error.message);
  process.exit(1);
}

const index = catalog.findIndex((item) => item.file === id || item.url === id || item.title === id);

if (index === -1) {
  console.error(`未找到资料: ${id}`);
  console.error('当前资料列表:');
  catalog.forEach((item) => console.error(`  - ${item.title}  (${item.file || item.url})`));
  process.exit(1);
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
