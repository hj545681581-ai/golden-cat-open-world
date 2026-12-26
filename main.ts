// 《金渐层大环岛：1猫·7区·48地标·36任务·180收藏的昼夜开放世界》
// make.fun "Make the best open world game" 参赛入口（Node 22+，仅标准库）。
// 游戏本体在 game/index.html：单文件 Canvas 2D 开放世界，离线打开即玩，无网络请求。
// 本程序把 game/ 与 screenshots/ 复制到输出目录，并用 kit 的 vendored 库
// vendor/makefun-game.ts（原样复制，未改一字）写出评审读的 dossier.json。
// 本地自测：mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// 与本场 kit 公布的 dossier 上限一致：截图 ≤4 张、每张 ≤256KiB；
// game/ ≤993 个条目、≤48MiB、路径 ≤1000 字节；dossier 文本 ≤160KiB。
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`dossier.json written (${dossier.length} bytes)`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
