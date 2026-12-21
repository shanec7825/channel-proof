# 对版 · Channel Proof

[打开中文演示](https://shanec7825.github.io/channel-proof/)　·　[Try in English](https://shanec7825.github.io/channel-proof/?lang=en)

一场露天放映改了日期，公众号还在写旧时间，活动群贴了上期链接。对版把各渠道的日期、时间、链接和素材版本与同一份定稿比对。你可以直接点原文中的标记改一处，也可以保留渠道差异。

## 试一遍

1. 在公众号里点橙色日期，选「采用定稿」。点「看原稿」对照，也可以撤销。
2. 切到活动群，预览链接和素材版本的两项改动，然后确认。
3. 小红书写了 18:45 入场、19:30 开映。两个时间都有意义，请保留入场时间。工具会单独列出这个决定。
4. 用「新建核对」换成自己的活动。最多 12 个渠道，每份文案限 12,000 个字符。留空的定稿字段不检查。
5. 关闭前导出 TXT。文件会同时包含原稿、当前稿、保留项和未决项，分享前请检查。

## 使用范围

- 单一场次，支持 5月22日、2027-05-22、5/22（月/日）、May 22、19:30、晚上7点半、7:30 PM、HTTP(S) 链接和 v3.1 等常见写法。省略年份时只比对月日。
- 多个候选值、带跟踪参数的原链接和缺项需要人判断。即使全文只有一个时间或链接，遇到入场、截止、导航等常见提示词也会单独列出，供保留或手动编辑。规则只看附近的字词，可能漏掉未标明的用途或多拦下一处修改。它不会解析相对日期、换算时区、读取图片或访问链接。核对后仍需通读全文。
- 纯前端，内置虚构样例，没有模型调用、统计脚本、账号或数据库。刷新即丢弃本页工作。要离线使用，下载并双击 `index.html`。
- 源代码和测试使用 AI 辅助开发。用 Node.js 执行 `node test.cjs` 即可复查规则，无需安装依赖。

## English

Review event announcements against one approved brief. Select a highlighted value to keep it or replace it. See originals, undo changes and export a plain-text report. The three sample messages are fictional. All processing stays in the browser. Save your report before leaving the page.

The matcher uses explicit rules. Nearby labels such as “doors”, “deadline” or “directions” can send even a single match to manual review. The labels are incomplete, and unrelated text can trigger a review. The tool does not convert time zones, read images, test URLs or post messages. Always read the full copy before publishing.

To reproduce the review test, keep the sample brief and replace one channel's text with the following fictional copy.

> May 21. Doors at 6:30 PM. Map: https://example.org/a. Flyer v2.

Preview the two changes. The date and flyer version should change. The doors time and map link should remain available to keep or edit. Run `node test.cjs` to check the rules, including 16 bilingual pairs with identical values used in different roles. These are hand-picked regression examples.
