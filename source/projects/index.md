---
title: 自建项目
date: 2026-12-25 14:30:00
description: 两个自己维护的 Go 项目。一个帮人找回讨论，一个让团队在离线环境里维护术语。
comments: false
---

我在做两个和「查找」有关的项目。论坛里，记得回复中的半句话就应该能找到原帖。词典里，哪怕两个字的译法改了，也要说得清改动从哪里来、怎么撤销。

## Agora · 给社区搭一个论坛

成员可以分版讨论、按标签找帖子、筛出还没有人回复的问题。管理员可以置顶常见问题、锁定讨论和管理账号。站内搜索会查到回复里的内容。

**先试一件事**　用演示数据搜索 `postgresql 索引`，看看为什么完整短语出现在第二条结果里。只想读代码的话，运行文章中的 Go 测试就能看到排序规则，无需安装数据库。

[读实测文章](/2026/12/25/agora-search/) · [查看源码](https://github.com/LC-crypto-max/Agora) · [部署指南](https://github.com/LC-crypto-max/Agora/blob/main/deploy/DEPLOY.md)

## Offline Dictionary · 给团队做一份离线术语表

用一份 CSV 启动本地查词服务。可以给团队的专业术语指定译法，保留原词表，遇到误改时单独撤销。运行时只需要本地文件和 Go 编译出的程序。

**先试一件事**　把「工单状态」改成 `ticket status`，重启服务，再撤销这次修改。比较三次查询中的 `best` 和 `fallback`，就能看出结果是从哪儿来的。

[跟着做一遍](/2026/12/25/offline-dictionary-terms/) · [查看源码](https://github.com/LC-crypto-max/offline-dictionary) · [接口说明](https://github.com/LC-crypto-max/offline-dictionary#http-api)
