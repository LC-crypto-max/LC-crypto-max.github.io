---
title: 离线词典里，为什么删掉「工单状态」还能查到它？
date: 2026-12-25 14:15:00
categories:
  - 自建项目
tags:
  - Go
  - 离线词典
  - 后端开发
description: 用三行 CSV 和一组 HTTP 请求，复现从切词、补录到重启、撤销的全过程，分清自定义译法和词典基线。
---

同一个「工单」，在车间排产界面里可能叫 `work order`，在客服系统里又常写成 `ticket`。如果只想让客服页面的「工单状态」显示成 `ticket status`，直接改掉「工单」这个词，别的页面也可能跟着变。

我给自己的离线词典加过补录和撤销功能。这次只补一个完整短语，重启服务，再把短语删掉。最后一次查询依然返回 `200`，但译法换了。

<!-- more -->

## 从一份很小的词表开始

下面用 [Offline Dictionary](https://github.com/LC-crypto-max/offline-dictionary) 的 `26e321b` 版本和 PowerShell。准备好 Go 1.22 或更高版本，在一个新目录里运行。演示服务只监听本机，示例假设没有设置 `WRITE_TOKEN`。

```powershell
git clone https://github.com/LC-crypto-max/offline-dictionary.git
cd offline-dictionary
git switch --detach 26e321b
'word,translation', '工单,work order', '状态,status', '工单号,work order number' |
  Set-Content -Encoding utf8 demo.csv
go build -o dict.exe ./cmd/offline-dictionary
.\dict.exe serve -addr 127.0.0.1:18081 -dict demo.csv -custom-dict work.jsonl
```

词表里有「工单」和「状态」，没有「工单状态」。第三个词「工单号」留着做对照，看看改一个短语会不会影响另一个短语。

另开一个 PowerShell 窗口，后面的请求都在这个窗口执行。

```powershell
$api = 'http://127.0.0.1:18081/api/v1/lookup'
function Lookup($word) {
  $q = [uri]::EscapeDataString($word)
  Invoke-RestMethod "${api}?word=$q&limit=0"
}
Lookup '工单状态'
```

第一次查询就有结果。

```json
{"word":"工单状态","best":"work order status","translations":["work order status"],"fallback":true}
```

这里值得看的是 `fallback`。它告诉调用方，这几个英文单词是服务临时拼出来的。用作查词提示挺方便，直接拿去当产品界面上的固定文案，就容易和团队约定的译法不一致。

## 只改客服界面要用的短语

```powershell
$json = @{ word = '工单状态'; translation = 'ticket status' } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri $api -ContentType 'application/json; charset=utf-8' `
  -Body ([Text.Encoding]::UTF8.GetBytes($json))
Lookup '工单状态'
Lookup '工单'
Lookup '工单号'
```

我拿到的写入状态码是 `201`。刚刚还能查到翻译，为什么现在算新增？因为这是第一次把「工单状态」作为一个完整词头写进词典。

| 查询 | 补录前 | 补录后 |
| --- | --- | --- |
| 工单状态 | work order status | ticket status |
| 工单 | work order | work order |
| 工单号 | work order number | work order number |

补录后再查完整短语，响应里没有 `fallback` 字段。Go 的响应结构给这个布尔值加了 `omitempty`，值为 `false` 时就省略了。写客户端时，我只在 `fallback` 明确为 `true` 时显示「按词拼接」提示。

## 重启以后，再撤销一次

在第一个窗口按 `Ctrl+C` 停掉服务，重新运行刚才的 `serve` 命令，沿用同一份 `work.jsonl`。再回到第二个窗口。

```powershell
Lookup '工单状态'
$q = [uri]::EscapeDataString('工单状态')
Invoke-RestMethod -Method Delete -Uri "${api}?word=$q"
Lookup '工单状态'
```

重启后第一次查，首选译法仍是 `ticket status`。接着，删除接口返回了下面这条记录。

```json
{"word":"工单状态","deleted":true,"restored_base":false}
```

`deleted` 表示自定义词条已经撤销。`restored_base` 为 `false`，因为 CSV 里从来没有「工单状态」这个完整词头。最后一次请求又走了切词，结果回到 `work order status`，`fallback` 也重新出现了。

在第一个窗口停掉服务后，打开 `work.jsonl`，能看到这两行。

```jsonl
{"word":"工单状态","translations":["ticket status"]}
{"op":"delete","word":"工单状态"}
```

服务启动时按顺序读取这份文件。先读到补录，再读到撤销，所以再重启一次，旧的 `ticket status` 也不会重新冒出来。

## 再换一个词试试

我把相同的操作用在「工单」上，先补录 `ticket`，再撤销。这个词原本就在 CSV 里，删除响应的 `restored_base` 变成了 `true`，下一次精确查询直接得到 `work order`。

排查这类问题时，我会先看两个字段。删除时看 `restored_base`，判断原始词表里有没有这个完整词头。查询时看 `fallback`，判断当前译法是否由多个词拼成。只盯着 HTTP 状态码，就会把「撤销成功，仍能切词」误判成删除失败。

还有个使用边界。同一份词库给「工单状态」补录一次，所有查这个完整短语的调用方都会读到新译法。如果车间和客服需要给**同一个短语**指定不同翻译，我会给它们分别配置词表、增量文件和服务端口。

源码里有三处适合接着看，分别是[查询时何时切词](https://github.com/LC-crypto-max/offline-dictionary/blob/26e321bfd6430d8f9b780169508dbf4a3afba8ba/internal/server/handler.go#L175-L221)、[如何给切分路径打分](https://github.com/LC-crypto-max/offline-dictionary/blob/26e321bfd6430d8f9b780169508dbf4a3afba8ba/internal/dict/segment.go#L106-L221)和[撤销后如何恢复原词条](https://github.com/LC-crypto-max/offline-dictionary/blob/26e321bfd6430d8f9b780169508dbf4a3afba8ba/internal/dict/store.go#L313)。

[回到自建项目](/projects/) · [另一篇：在 Agora 搜「PostgreSQL 索引」，为什么完整匹配排第二？](/2026/12/25/agora-search/)
