---
title: 给 AI 装一套 51 调试闭环：从 SDCC 编译到串口 shell
date: 2026-12-15 21:55:00
categories:
  - 嵌入式
tags:
  - 51单片机
  - STC89C52
  - SDCC
  - stcgal
  - 串口
  - AI
---

以前调 51 的流程是：我改代码，人肉点「编译」，人肉点「下载」，人肉断电再上电，人肉看串口，最后把现象描述给 AI。AI 全程只能看我转述的截图，改一轮要等十分钟。

这周把这条链接到了 AI 手里：它自己编译、自己烧录、自己往串口发命令、自己读回复，出错自己改。这篇记录工具链的搭法、每个组件的职责，以及几个必须知道的坑。

> 目标芯片：普中 HC6800-ES V2.0 开发板上的 STC89C52RC，11.0592MHz 晶振，USB 转串口是板载 CH340（COM5）。

## 1. 先把「闭环」拆开

一个能自证的调试闭环只有四步，缺一步 AI 就得回头求人：

| 步骤 | 动作 | 谁来干 |
| --- | --- | --- |
| 编译 | 源码 → Intel HEX | CLI 编译器 |
| 烧录 | HEX → 芯片 Flash | CLI 烧录器，自动进 ISP |
| 交互 | 串口发命令、收文本 | 脚本 + 板上的命令解析器 |
| 判断 | 读回复、定位问题、改代码 | AI |

难点不在单步，而在**无人值守**：烧录要按复位、串口要被独占、命令要有可读的文本回答，不能只吐十六进制。

## 2. 选型：三条路，选了最土的一条

| 路线 | 做法 | 优点 | 缺点 |
| --- | --- | --- | --- |
| A 纯仿真 | SDCC + ucsim/sdcdb，跑在模拟器里 | 零硬件、可断点 | 碰不到真实外设，学不到硬件 |
| B 真机闭环 | SDCC + stcgal + 自定义串口 shell | 真实引脚、真实时序，全 CLI | 调试信息靠自己写，没有在线调试器 |
| C Keil + 监控程序 | Keil C51 + MON51 协议 + 串口 gdb 桥 | 能断点、看变量 | 要改板子、烧监控程序，且本机 Keil 没装 C51 |

选了 B。原因很实际：**AI 要的是「证据」，不是「体验」**。真机上电跑出来的字节，比任何模拟器都可信；而断点这类体验，可以用固件里的自测命令补回来。

顺带说个坑：本机装的是 Keil MDK（uVision 5.36），但 `D:\Keil_v5\C51` 根本不存在——MDK 不带 8051 编译器。所以 51 这条线只能用 SDCC。

## 3. 组件清单

| 组件 | 版本 / 位置 | 职责 |
| --- | --- | --- |
| SDCC | 4.5.0，`C:\Program Files\SDCC\bin` | C 编译、链接、packihx 转 HEX |
| stcgal | 1.10，用户级 Python | 走 STC 的 ISP 协议烧录 |
| pyserial | 3.5 | 串口读写 |
| CH340 驱动 | 系统自带 | COM5 对板子 |
| 自写固件 | 1966 字节 | UART shell + 定时器 + 自测命令 |

SDCC 和 stcgal 的安装都很顺：

```powershell
winget install SDCC.SDCC
pip install --user stcgal
```

stcgal 装完不在 PATH 里，实际落在 `%APPDATA%\Python\Python312\Scripts\stcgal.exe`。工程里的脚本直接写全路径，不赌环境变量。

## 4. 三个脚本

### 4.1 build.ps1：一次编译出 HEX

```powershell
# 编译 all.c（单翻译单元），链接，转 HEX
& sdcc -mmcs51 --iram-size 256 --model-small -c all.c -o build/all.rel
& sdcc -mmcs51 --iram-size 256 --model-small build/all.rel -o build/main.ihx
& packihx build/main.ihx > build/main.hex
```

为什么是 `all.c` 而不是逐个 `sdcc -c` 再链接，见第 6 节——这是整条链路里最阴的一个坑。

### 4.2 flash.ps1：自动握手烧录

stcgal 自己会尝试握手：先发 `0x7F`，芯片回 `0x50` 才开始。所以脚本只负责「等」和「提示人」：

```powershell
& "$env:APPDATA\Python\Python312\Scripts\stcgal.exe" `
  -P auto -p COM5 -b 115200 -a build/main.hex
```

实测输出（节选）：

```text
Target: STC89C52RC/LE52RC
Frequency: 10.973 MHz
Flash size: 8 KB
Writing flash: 2176 Bytes [00:00,  2680.29 Bytes/s]
Disconnected!
```

注意 `2176 Bytes` 大于 1966 的固件长度，是因为 HEX 里还带了选项字节和填充。烧完必须**断电再上电**，程序才从新固件启动——stcgal 不会替你复位。

### 4.3 serial_cli.py：发命令和盯输出

两个子命令：

```powershell
python serial_cli.py send p --port COM5      # 发一行，读回复，退出
python serial_cli.py monitor --port COM5     # 持续打印，Ctrl+C 退出
```

`monitor` 会一直占着 COM5；要烧录必须先停掉它，否则 stcgal 打开串口直接 `PermissionError`。

## 5. 固件侧：一个能自证的小 shell

板上的 shell 用查询式命令，不搞转义和二进制协议——**AI 读文本比解帧便宜得多**。

| 命令 | 作用 | 例 |
| --- | --- | --- |
| `?` | 帮助 | 列出全部命令 |
| `i` | 自检：晶振、波特率、运行时长 | `FOSC=11059200 BAUD=9600 UPTIME=3965 ms` |
| `p` | 读四个端口 | `P0=FF P1=FE P2=FF P3=FD` |
| `s <pin> <0/1>` | 写引脚（位寻址） | `s 2 1` → `P1=FE` |
| `l` | LED 翻转 | `LED=1` / `LED=0` |
| `w <ms>` | 阻塞等待 | `waited 500 ms` |
| `e <text>` | 回显，验证收发通路 | 原样返回 |

自检通过的意思很直白：`i` 能回 `FOSC=11059200`，说明时钟、UART 分频、收发全部正确；`p` 的每根引脚都有确定电平，说明 GPIO 没被外设抢走。

UART 中断服务程序里只做两件事：收字节进环形缓冲，发送完成置标志。主循环轮询标志，绝不在 ISR 里阻塞。

## 6. 最坑的一个：中断向量表静默消失

现象很吓人：烧录成功、十六进制全是 `FF` 以外的东西、程序也跑了（引脚电平在变），但**串口一个字节都没有**。

查 `build/main.lk`（SDCC 的链接映射）发现 `_uart_isr` 有地址（0x00F7），但 `main.hex` 里地址 `0x0023`（串口中断向量）放的不是 `ljmp _uart_isr`，而是一条 `reti`。也就是说：中断服务函数被编译、被链接，却没有被挂到向量表上，硬件中断进来直接忽略。

复现后确认根因：**SDCC 的 mcs51 端口只在定义 `main()` 的那个模块里生成中断向量表**（`__interrupt_vect` 段）。工程按文件拆成 `main.c`、`uart.c`、`shell.c` 三个翻译单元，向量表随 `main.c` 生成，`uart.c` 里的 `__interrupt(4)` 就成了孤儿。

解法不优雅但有效：让编译器把三个 `.c` 当成一个翻译单元。

```c
// build/all.c —— 由构建脚本生成
#include "../src/uart.c"
#include "../src/shell.c"
#include "../src/main.c"
```

重编后 `main.hex` 从 1934 字节变成 1966 字节，`0x0023` 处出现 `02 00 F3`，`0x000B`（Timer0）出现 `02 01 9C`，其余空槽全是 `32`（`reti`）。烧进去，`i` 立刻回话。

## 7. 还剩的短板

- **AI 按不了复位键**：换固件后还是得人断电再上电。以后可以接 RTS 到复位，让脚本控制（CH340 的 DTR/RTS 目前没接到 RESET）。
- **没有在线调试器**：看不了变量、下不了断点。现在靠 shell 里的 `peek/poke` 和自测命令凑合，够定位「通不通」，不够定位「算得对不对」。
- **单翻译单元不是长久之计**：文件一多，`all.c` 的 include 顺序会和全局变量打架。更干净的做法是给每个 ISR 模块配 `__interrupt` 包装段，或者等 SDCC 修掉这个行为。

## 8. 一句话总结

让 AI 调试单片机的关键不是「给它一个 IDE」，而是**把每一环都变成可执行、可读回、无交互的命令**：编译一条命令，烧录一条命令，发命令收文本，错误自己看。工具选最土的 CLI，把「等人点按钮」的地方全部消灭，闭环就成立了。