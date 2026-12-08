# 博客资料库使用说明

资料库页面地址：`/resources/`。它由一个 Hexo 页面、一个 JSON 目录和一个静态文件目录组成，不需要数据库。

## 目录结构

```
source/
├── resources/
│   ├── index.md        # 资料库页面（带搜索和分类筛选）
│   └── catalog.json    # 资料清单，新增资料只需要改这里
└── downloads/          # 资料文件本体，构建后原样发布
    ├── docs/           # 文档类
    └── tools/          # 工具类
themes/tech-dark/
├── _config.yml         # 导航菜单里加了“资料库”
└── source/css/style.styl
```

`source/downloads/` 下的文件会被 Hexo 原样复制到 `public/downloads/`，不会被渲染成文章或页面。

## 新增一份资料

1. 把文件放进 `source/downloads/` 的对应子目录。例如：

   ```
   source/downloads/docs/年度计划模板.xlsx
   ```

   发布后的下载地址就是：

   ```
   https://ycx01-1.github.io/downloads/docs/年度计划模板.xlsx
   ```

2. 在 `source/resources/catalog.json` 的数组里追加一条：

   ```json
   {
     "title": "年度计划模板",
     "description": "简单说明这份资料是做什么的。",
     "category": "模板",
     "file": "/downloads/docs/年度计划模板.xlsx",
     "size": "24 KB",
     "updated": "2026-12-08",
     "tags": ["模板", "计划"]
   }
   ```

3. 提交并推送到 `main`：

   ```bash
   git add .
   git commit -m "docs: 新增资料库条目"
   git push
   ```

   GitHub Actions 会自动重新构建并发布，`/resources/` 页面会立即更新。

## 字段说明

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 卡片标题 |
| `description` | 否 | 卡片描述，建议一句话说清楚用途 |
| `category` | 否 | 分类名，相同分类会自动聚合成筛选按钮 |
| `file` | 二选一 | 本站文件路径，以 `/downloads/` 开头 |
| `url` | 二选一 | 外部链接，填了它就会忽略 `file`，卡片显示“访问链接 ↗” |
| `downloadName` | 否 | 下载时保存的文件名。服务器上的文件建议用英文命名，用这个字段让下载文件保留中文原名 |
| `size` | 否 | 文件大小或来源标记，例如 `2.4 MB` |
| `updated` | 否 | 更新日期，格式 `YYYY-MM-DD` |
| `tags` | 否 | 标签数组，会参与搜索 |

## 约定与注意事项

- **公开可见**：仓库是 public，GitHub Pages 也是公开的。`source/downloads/` 里的任何文件任何人都能访问，不要上传隐私、密钥或未授权内容。
- **文件大小**：GitHub 单文件上限 100 MB，但仓库太大会拖慢构建。建议单个文件控制在 20 MB 以内；更大的资料用网盘、对象存储或 release 附件，然后在 `catalog.json` 里用 `url` 字段引用。
- **文件名**：尽量用英文、数字和短横线（`my-template.xlsx`），避免空格、中文和特殊字符导致 URL 编码问题。中文标题写在 `title` 字段里；想让下载文件保留中文原名，再填 `downloadName` 字段。
- **分类命名**：`category` 字段直接用中文即可，筛选按钮会自动生成。
- **本地预览**：在博客根目录执行 `pnpm install && pnpm run server`，然后访问 `http://localhost:4000/resources/`。
- **删除资料**：同时删除 `source/downloads/` 里的文件和 `catalog.json` 里对应的条目，再推送即可。
