---
title: 校园网电脑端连接不弹二维码怎么办
date: 2026-12-13 23:25:00
categories:
  - 网络
tags:
  - 校园网
  - 认证
  - WebRTC
---

连上校园网，浏览器自动弹认证页。没有二维码，只有一句「未查询到本机IP」。刷新几十次也没用。

这事我绕了很久。最后定位到：不是浏览器坏了，是落到了旧认证页，旧页又读不到本机 IP。

## 先判断落到哪个入口

电信宿舍宽带认证走「掌上大学」。2026 年 11 月切了新版扫码认证，但新旧两套入口一直并存，网关把你往哪边跳并不固定。

看地址栏就能判断：

- URL 带 `scan_login.html`，页面报「未查询到本机IP」→ 旧页，没有二维码
- URL 是 `sichuan/campusdial/?wlanuserip=...` → 新页，正常出二维码，电信 APP 扫码即通
- 新页走通后会出现 `scan_success.html`，再到 `connect.html`

新页的地址长这样：

```text
https://wapscbhsw.189.cn/sichuan/campusdial/?wlanuserip=<内网IP>&url=<目标>
```

旧页不带参数，只能靠 WebRTC 读内网 IP。读不到就自己循环刷新。Chrome 历史里同一个旧页十分钟内能被访问好几次，就是它自己在刷。

看到「未查询到本机IP」，先认清：落旧页了。不是你操作有问题。

## 临时办法：重新触发跳转

不想改系统的话，先试这几个：

- F5 刷新，看这次跳新页还是旧页
- 地址栏输 `http://www.baidu.com`，重新触发跳转
- 开无痕窗口再连
- 反复都落旧页，说明这个时段网关就跳旧版。等几分钟再连，别硬扛

运气好跳到新页，扫码就通了。运气不好，下面是根治。

## 根治：WebRTC 被策略锁死了

旧页读不到 IP，教程都让你进 `chrome://flags` 改 WebRTC 开关。没用。那个开关 Chrome 86 之后就移除了，教程页脚自己写着只支持 V105 以下。你在新版浏览器里找 V105 时代的开关，找不到的。

真正的问题在注册表。查出来机器上有这么一条策略：

```text
HKLM\SOFTWARE\Policies\Google\Chrome\WebRtcIPHandlingPolicy = disable_non_proxied_udp
```

Chrome 和 Edge 都有。这条策略把 WebRTC 的非代理 UDP 禁了，等于掐掉本地接口。旧页怎么读都拿不到 IP。它可能是校园网客户端、安全软件，或者早先某次教程留下的。不是浏览器默认行为。

管理员权限打开 PowerShell，跑这几条。只给认证站开白名单，其他网站还是被混淆：

```powershell
# 只给认证站开白名单
New-ItemProperty "HKLM:\SOFTWARE\Policies\Google\Chrome" -Name "WebRtcLocalIpsAllowedUrls" -PropertyType MultiString -Value "https://wapscbhsw.189.cn" -Force
New-ItemProperty "HKLM:\SOFTWARE\Policies\Microsoft\Edge"   -Name "WebRtcLocalIpsAllowedUrls" -PropertyType MultiString -Value "https://wapscbhsw.189.cn" -Force

# 放开被锁死的接口策略
Set-ItemProperty "HKLM:\SOFTWARE\Policies\Google\Chrome" -Name "WebRtcIPHandlingPolicy" -Value "default_public_and_private_interfaces"
Set-ItemProperty "HKLM:\SOFTWARE\Policies\Microsoft\Edge"   -Name "WebRtcIPHandlingPolicy" -Value "default_public_and_private_interfaces"
```

改完重启浏览器。地址栏输 `chrome://policy`，确认两条策略显示已应用。再连校园网，旧页也能读到 IP 了。

## 排查命令

```powershell
# 看浏览器当前 WebRTC 策略
Get-ItemProperty "HKLM:\SOFTWARE\Policies\Google\Chrome" | Select-Object WebRtc*
Get-ItemProperty "HKLM:\SOFTWARE\Policies\Microsoft\Edge"   | Select-Object WebRtc*

# 认证页域名解析，看有没有被劫持
Resolve-DnsName wapscbhsw.189.cn
```

## 后续

- 策略哪天又变回 `disable_non_proxied_udp`，说明有软件在写这个键。大概率校园网客户端，去查它
- Chrome 和 Edge 历史里旧页的记录我清掉了，免得以后又从历史点进旧链接

一句话：不弹二维码，就是旧认证页加 WebRTC 被锁。给认证站开白名单，解放策略。别一遍遍刷新。
