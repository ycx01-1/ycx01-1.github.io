---
title: 从买 VPS 到客户端接通：自建 Xray Reality 节点的完整记录
date: 2026-12-11 16:30:00
categories:
  - 工具教程
tags:
  - Xray
  - Reality
  - VPS
  - Clash
  - 网络
---

想要一个稳定、独享、自己说了算的出口，最省事的办法是自己买一台海外 VPS，在上面跑一个代理节点。

我按这个思路从头做了一遍：买机器、装 Xray、配 Reality、调客户端，中间踩了四个坑。这篇把过程完整记下来，包括每个报错的原因和最终能用的配置。

> 本文只讲技术部署，不含任何实际服务器地址、UUID、密钥。所有敏感值一律用 `<占位符>` 表示。

## 1. 先想清楚要什么

自建之前先明确三件事，否则选型会来回摇摆：

| 问题 | 我的答案 | 影响 |
| --- | --- | --- |
| 用途 | 访问境外服务、使用境外 AI 服务 | 需要稳定长连接，不能频繁断 |
| 出口位置 | 美国西海岸 | 延迟 250ms 左右，够用 |
| 预算 | 20 美元/年以内 | 只能选低配 KVM |

明确之后就能排除一堆方案：住宅 IP 代理（贵）、商业机场（共享、不稳）、公网中转（要额外机器）。

## 2. 选机器

低配 KVM VPS 就够，重点看这几点：

- **内存**：512MB 起，1GB 更稳（Xray 本身很轻，主要留给系统更新）
- **流量**：每月 1TB 起步，日常使用完全够
- **线路**：美西（洛杉矶）对中国大陆延迟相对低
- **年付**：年付通常比月付便宜一半以上

我买的是 1GB 内存 / 1 核 / 20GB 硬盘的 KVM，年付 21.99 美元，Ubuntu 24.04。

买完记下三样东西：**IP、root 密码、SSH 端口**。

```bash
ssh root@<服务器IP>
```

## 3. 为什么选 VLESS + Reality

代理协议这几年换了好几代，选 Reality 的理由很实际：

| 方案 | 优点 | 缺点 |
| --- | --- | --- |
| WireGuard | 快、配置简单 | UDP 特征明显，家宽容易被限速 |
| VMess + TLS | 资料多 | 需要域名和证书，握手特征可识别 |
| Trojan | 伪装成 HTTPS | 同样需要真证书 |
| **VLESS + Reality** | **不需要域名、不需要证书**，直接借用目标站的真实 TLS 握手 | 需要 Xray 较新版本 |

Reality 的核心思路：客户端连上来时，服务端把 TLS 握手「转接」给一个真实的大网站（比如 `www.apple.com`），握手结果看起来和访问该网站完全一致。没有域名、没有证书，也就没有证书链可以查。

**不需要域名和证书**这一条，对没有备案域名的人来说省了太多事。

## 4. 安装 Xray

官方一键脚本：

```bash
apt update && apt install -y curl unzip
bash -c "$(curl -L https://github.com/XTLS/Xray-install/raw/main/install-release.sh)" @ install
```

装完确认版本：

```bash
xray version
```

### 4.1 生成密钥

```bash
xray x25519          # 生成 Reality 密钥对
xray uuid            # 生成客户端 UUID
openssl rand -hex 8  # 生成 ShortId
```

保存输出的四样：**私钥**（服务端用）、**公钥**（客户端用）、**UUID**、**ShortId**。

> 注意：不同版本的 Xray 输出字段名不一样。25.x 输出的是 `PrivateKey` / `Password`，更早的版本叫 `PrivateKey` / `PublicKey`。客户端配置时以实际输出为准。

### 4.2 写配置文件

配置文件在 `/usr/local/etc/xray/config.json`，最小可用版本：

```json
{
  "inbounds": [
    {
      "listen": "0.0.0.0",
      "port": 443,
      "protocol": "vless",
      "settings": {
        "clients": [
          { "id": "<UUID>", "flow": "" }
        ],
        "decryption": "none"
      },
      "streamSettings": {
        "network": "tcp",
        "security": "reality",
        "realitySettings": {
          "dest": "www.apple.com:443",
          "serverNames": ["www.apple.com"],
          "privateKey": "<私钥>",
          "shortIds": ["<ShortId>"]
        }
      }
    }
  ],
  "outbounds": [
    { "protocol": "freedom" }
  ]
}
```

关键点：

- `port` 用 443，伪装成 HTTPS 最自然
- `flow` 留空（VLESS 的 XTLS 流控在 Reality 下不是必需，留空兼容性最好）
- `dest` 和 `serverNames` 用同一个真实网站

### 4.3 启动

```bash
systemctl restart xray
systemctl status xray --no-pager
```

看日志：

```bash
journalctl -u xray -n 30 --no-pager
```

看到 `started` 且没有报错，服务端就通了。

## 5. 踩到的四个坑

### 坑一：配置文件权限 600，服务起不来

**现象**：

```text
Failed to start: main: failed to load config files: ... permission denied
xray.service: Main process exited, code=exited, status=23
```

**原因**：`config.json` 权限是 `600`（只有 root 可读），但 Xray 的服务单元以 `nobody` 用户运行，读不到文件。

**解法**：

```bash
chmod 755 /usr/local/etc/xray
chmod 644 /usr/local/etc/xray/config.json
systemctl restart xray
```

**教训**：这不是配置写错，是权限问题。看到 `permission denied` 先查文件属主和权限，别急着改配置内容。

### 坑二：新版本生成密钥对，客户端不认

**现象**：服务端正常跑，客户端连上后立刻报：

```text
REALITY: received real certificate (potential MITM or redirection)
```

**原因**：较新版本的 Xray（当时是 26.11.9）生成的密钥对有问题，客户端用公钥推不出匹配的服务端私钥，握手失败被当成中间人攻击。

**解法**：降到上一个稳定版本，重新生成密钥对：

```bash
for v in 25.9.11 25.6.8 24.12.31; do
  bash -c "$(curl -L https://github.com/XTLS/Xray-install/raw/main/install-release.sh)" @ install -v $v && break
done
xray x25519   # 重新生成，客户端换上新公钥
```

**教训**：「最新版」不等于「最稳版」。代理软件这类依赖协议协商的，出问题先退一个版本试，比逐行查配置快得多。

### 坑三：客户端字段改名了

**现象**：照着旧教程填 `publicKey`，客户端报错或不生效。

**原因**：新版客户端和 Xray 把 Reality 的客户端字段从 `publicKey` 改成了 `password`。

**解法**：填 `password` 字段，值就是服务端 `xray x25519` 输出的公钥。旧版客户端仍叫 `publicKey`。

**教训**：教程和实际版本对不上时，先去官方文档确认字段名，别硬猜。

### 坑四：伪装目标站选错了

**现象**：服务能跑，但 Xray 启动时给警告（大意是该目标站会提高服务器 IP 被识别和封锁的概率）。

**原因**：`dest` 选了一个流量特征太典型、或者在国内本来就被重点关注的站点。

**解法**：换成流量大、国内可正常访问、TLS 配置规范的站点，比如 `www.apple.com`。

**教训**：伪装站点的选择直接影响存活时间。选「访问量大 + 不敏感 + TLS 正常」的。

## 6. 客户端配置

### 6.1 电脑：Clash Verge Rev

新建配置，节点字段这样填：

| 字段 | 值 |
| --- | --- |
| 类型 | vless |
| 地址 | `<服务器IP>` |
| 端口 | 443 |
| UUID | `<UUID>` |
| 流控 flow | 留空 |
| 传输 network | tcp |
| TLS | reality |
| SNI | www.apple.com |
| 公钥 / password | `<公钥>` |
| ShortId | `<ShortId>` |
| Fingerprint | chrome |

**必须打开「虚拟网卡模式」（TUN）**，只用系统代理不够：

- 系统代理只接管遵循代理设置的程序，很多客户端会绕过
- TUN 接管全部流量，能防 WebRTC 泄露真实 IP

打开后浏览器访问 IP 查询站，确认出口已经是服务器 IP。

### 6.2 手机：v2rayNG

扫码或手动添加后，有三处**必须手动核对**，否则连不上：

1. **流控 flow** → 留空（默认可能填了 `xtls-rprx-vision`）
2. **SNI** → 和目标站一致（如 `www.apple.com`）
3. **公钥** → 用服务端重新生成的公钥，别用旧的

其它按默认即可。连上后打开测试页，确认延迟和出口 IP。

## 7. 验证接通

三件事一起验证，缺一不可：

```bash
# 1. 服务在跑
systemctl is-active xray

# 2. 443 在监听
ss -tlnp | grep ':443'

# 3. 真实流量能出去（在服务器本地测）
curl -s -x socks5h://127.0.0.1:1080 --max-time 10 https://ipinfo.io/ip
```

客户端侧看三样：延迟是否正常、IP 查询站显示的出口是否变成服务器 IP、目标服务能不能打开。

## 8. 让节点自己盯着自己

节点挂了不会有人通知你，等要用的时候才发现就晚了。用一个 cron 脚本做定时自检：

```cron
# 每 30 分钟检查一次
*/30 * * * * /root/healthcheck/check.sh
```

脚本检查三件事：Xray 服务是否 active、443 是否在监听、本地 socks5 能否真的访问外网。任何一项失败就推送到手机（我用 Server酱 推微信），恢复后再推一条。

这里有两个容易翻车的点：

- **cron 的 PATH 只有 `/usr/bin:/bin`**，`xray` 在 `/usr/local/bin`，脚本里必须写绝对路径
- **`. env` 不会把变量导出给子进程**，需要变量的话让脚本自己 `source`

手动模拟 cron 环境验证（这一步能省掉大量「明明手动跑得好好的」的困惑）：

```bash
env -i PATH=/usr/bin:/bin HOME=/root /bin/bash -c '/root/healthcheck/check.sh; echo "退出码: $?"'
```

## 9. 成本与取舍

| 项目 | 花费 |
| --- | --- |
| VPS | 约 22 美元/年 |
| 域名 + 证书 | 0（Reality 不需要） |
| 面板 | 0（不需要） |
| 合计 | 约 160 元/年 |

**没做什么，以及为什么**：

- **没装 3X-UI 面板**：单节点用不上，多开一个 Web 服务就多一个攻击面
- **没用住宅 IP**：静态住宅 IP 一年几百到上千元，普通用途下机房 IP 完全够
- **没用 WireGuard**：家宽环境下 UDP 特征容易被限速，TCP + Reality 更稳

## 10. 使用须知

- 本文只是技术记录，不提供任何现成节点或账号
- 自建服务只给自己用，**不要分享给他人**，多人共用会显著提高被封风险
- 遵守所在地法律法规和服务商条款，用途自负
- 服务器一旦不可用，换 IP 或换机房比重装系统更有效
- 密钥、UUID、ShortId 等同于密码，泄露后立即重新生成

---

整套流程走下来，真正花时间的不是安装，是四个坑：**权限、版本、字段名、目标站**。这四个记住了，下次重装半小时能搞定。
