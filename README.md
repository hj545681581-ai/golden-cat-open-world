# 金渐层大环岛：1猫·7区·48地标·36任务·180收藏的昼夜开放世界

[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/hj545681581-ai/golden-cat-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/hj545681581-ai/golden-cat-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

单文件离线开放世界。扮演戴深蓝小鹿围兜的金渐层猫邮差，步行、骑电驴、驾帆船、
乘滑翔翼与环岛火车穿越港湾镇、向日葵农场、松针森林、红岩峡谷、雪线村、
湿地芦苇海、火山温泉岛 7 个区域，在昼夜与晴雨雾雪彩虹天气中完成 36 个委托
（8 主线+20 支线+8 事件）、打卡 48 处地标、收集 180 件收藏、解锁 18 项升级与 3 种结局。

## 怎么玩

打开 `game/index.html` 即可游玩，无需联网、无需安装。
WASD/方向键移动，Shift 冲刺，E 互动/上下载具/交付任务，G 滑翔，
M 大地图，J 任务日志，U 图鉴升级，B 买升级，H 帮助。进度自动存档。

## 参赛入口

`main.ts`（Node 22+）把 `game/` 与 `screenshots/` 复制到输出目录，
并用 `vendor/makefun-game.ts`（make.fun kit 原样复制）写出 `dossier.json`。
本地自测：`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

本作品为 make.fun 免费比赛
[Make the best open world game](https://make.fun/bounty/best-open-world-game-20261224-0000)
的参赛作品，MIT 许可。仓库 About 已设 homepage 为该比赛页、topics 含 makefun；
上方徽章链接已指向 hj545681581-ai/golden-cat-open-world。
