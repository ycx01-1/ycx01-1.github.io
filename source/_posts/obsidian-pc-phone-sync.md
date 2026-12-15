---
title: 电脑和手机同步 Obsidian，我踩了 11 个坑
date: 2026-12-13 18:39:00
categories:
  - 工具
tags:
  - Obsidian
  - GitSync
  - GitHub
---

笔记库先纳进了 Git，推到 GitHub 私有仓库。手机端一直是空白，电脑端后来也装了 Obsidian Git 插件改自动同步。

这次把手机也接进去。条件就三条：不新建仓库，不动电脑端配置，手机端不启用 Obsidian Git。手机同步全交给 GitSync。两个客户端抢同一个 `.git`，迟早出事。

看起来是装个 App 点几下的事。实际踩了 11 个坑。

## 最终方案

| 位置 | 工具 | 触发方式 |
| --- | --- | --- |
| 手机 | GitSync | 手动立即同步，加每 15 分钟计划同步兜底 |
| 电脑 | Obsidian Git 插件 | 自动同步，启动时拉取 |
| 中间 | GitHub 私有仓库 | 两边只跟 GitHub 打交道 |

## 坑 1：授权完，仓库列表里没有目标仓库

GitSync 里选了限定范围 OAuth。授权完，列表里只有公开仓库，私有仓库不在。

原因简单：限定范围只把勾选的仓库给 App。没勾，就拿不到。

解法：手填 HTTPS 地址。或者直接换「所有仓库」OAuth。我后来换了后者。

## 坑 2：克隆永远卡在 0%

手填地址后克隆。进度停在 0%，等了 6 分钟没动。目录已经建好了，里面一个文件都没有。

token 对私有仓库没权限时，底层不报错、不失败，就一直等。目录能建，是因为建目录不要权限。

识别特征：目录建好了，文件数一直是 0。别等，换授权。

换「所有仓库」重新授权后，30 秒克隆完。

## 坑 3：授权要输数字

点授权后跳到 GitHub 确认访问页。选 GitHub Mobile，网页给一个数字，在手机 GitHub App 里输入批准。

这是 GitHub 的二次验证，和 OAuth 是两回事。按提示来就行。

## 坑 4：直接克隆和嵌套克隆

选文件夹时二选一。直接克隆是把内容铺进你选的文件夹。嵌套克隆是先建一个仓库名文件夹，再放内容。

Android 选嵌套克隆。最终路径是 Documents 下面一个独立的仓库文件夹。一个库等于一个文件夹，不会把整个 Documents 当成库。

## 坑 5：存储授权走两次

GitSync 弹一次，Obsidian 弹一次。Android 按 App 分别授权，没办法，两次都点允许。

Obsidian 引导开的「管理所有文件」可以不开。返回，用系统选择器选文件夹，一样能开库。

## 坑 6：电脑端的插件被同步到手机了

电脑端提交时，把 `.obsidian/plugins/obsidian-git` 和插件启用配置一起推上去了。手机拉下来，插件文件就躺在库里。

解法：手机端保持受限模式。设置里显示「退出受限模式」，就是还在受限模式，社区插件不会加载。Obsidian Git 在手机上根本不跑。

这个开关是设备级的，不写进库，不会影响电脑端。插件配置文件也别动。

## 坑 7：自动同步开关藏在首页底部

全局设置、仓库设置里翻遍了，没有。

GitSync 把同步设置放在首页可滚动区域底部，要往下滑：

| 入口 | 作用 | 要无障碍吗 |
| --- | --- | --- |
| 应用同步 | 打开或关闭指定 App 时同步 | 要 |
| 计划同步 | 定时后台同步，15 分钟起 | 不要 |
| 快速同步 | 快捷开关一键同步 | 不要 |

无障碍在 vivo 上还要过受限设置，麻烦。我最后用计划同步 15 分钟，加手动同步。够了。

## 坑 8：提交时间差了 16 小时

手机提交是 +0800，电脑那条是 -0800。电脑时区设错了，git 把时区一起记进提交。

时刻是对的，标记是错的。电脑时区改回北京。看历史先换算，别当成同步乱了。

## 坑 9：文件修改时间全变了

手机拉取后，几篇笔记的时间全变成同一个时刻。

git 更新文件时，修改时间就是拉取那一刻。判断新旧看提交记录，不看文件管理器。

## 坑 10：同步成功，笔记是空的

提交里出现 0 字节的笔记。

原因：整句话写进了文件名，正文一个字没写。后来改成短文件名，正文补进去，同步正常。

0 字节文件 git 照常提交。不代表同步坏了。

## 坑 11：按钮能点，同步不执行

点立即同步，界面没反应。等 15 分钟定时同步，也没有新提交。

vivo 后台冻结。进程还在，界面能点，git 引擎已经不干活了。

解法：把 GitSync 划掉重开。根治是加电池白名单，允许后台运行。这一步必开。

## 怎么确认真的同步了

不看界面，看 git：

```bash
git log --pretty=format:'%h %ad %s' --date=format:'%m-%d %H:%M' -3
git rev-parse HEAD origin/main
git status --short
```

HEAD 和 origin/main 是同一个哈希，status 为空，就是本地和远端一致。

冒烟测试：手机新建一篇测试笔记，GitSync 立即同步，电脑端 Pull，能看到文件。通了。

## 电脑端：Obsidian Git 自动同步

电脑端插件是后来才装的。目标：自动 commit + pull + push，手机端配置不动。

最终配置五项：

| 界面标签 | `data.json` 键 | 值 |
| --- | --- | --- |
| Auto commit-and-sync interval (minutes) | `autoSaveInterval` | `10` |
| Auto commit-and-sync after stopping file edits | `autoBackupAfterFileChange` | `true` |
| Pull on startup | `autoPullOnBoot` | `true` |
| Pull on commit-and-sync | `pullBeforePush` | `true` |
| Push on commit-and-sync | `disablePush` | `false` |

装的时候又踩了四个坑：

1. **插件根本没装。** `.obsidian/plugins/` 是空的，改 `data.json` 是凭空造配置，Obsidian 不会加载。先确认插件在不在，再改配置。启用还要写 `.obsidian/community-plugins.json` 为 `["obsidian-git"]`。
2. **PowerShell 写 JSON 两个静默坑。** 单元素数组会被降级成字符串；`-Encoding UTF8` 写出的文件带 BOM，`JSON.parse` 不认。两个都不报错，只会「莫名其妙不生效」。给程序读的 JSON，用 `[IO.File]::WriteAllText` 加无 BOM 的 `UTF8Encoding($false)` 写死内容。
3. **「停止编辑后提交」是防抖，不是定时。** 开了这个开关，计时从最后一次文件改动开始算，安静满 10 分钟才提交。改完等 1 分钟没提交，不是坏了。想立刻提交，命令面板跑 `Obsidian Git: Commit-and-sync`；想快，把间隔改成 1 分钟，或者关掉这个开关走纯定时。
4. **schannel missing close_notify 是网络层问题。** 插件调 git 走 Windows 的 schannel，GitHub 直连被中断就报这个。不是认证错，也不是 remote 错。先重试，本地 commit 不受影响。长期让机器稳定走代理。

验证过：重启 Obsidian，手机端的提交被自动拉到本地，Pull on startup 生效。

自动同步能不能跑，看三件事：插件被加载、`data.json` 键名对、调度语义理解对。前两个看文件，第三个看源码。

## 总结

手机端翻车，几乎不是配置没填对。就两件事：授权范围不够，后台被系统冻结。

克隆卡 0%，换授权。按钮点了没反应，重开加白名单。判断成败别看界面，看提交记录。
