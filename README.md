<div align="center">

# 捏爆研究所 · SOFT POP LAB

**把压力，捏成汁。**

一款能在微信内置浏览器里直接玩的 3D 解压小游戏：30 种软乎乎好物，捏爆一个随机上一个。

### [▶ 在线试玩：https://jimmysary.github.io/squish-lab/](https://jimmysary.github.io/squish-lab/)

[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-0.180-111111?logo=three.js&logoColor=white)](https://threejs.org/)
[![Live](https://img.shields.io/badge/GitHub%20Pages-live-4b9d3b?logo=github&logoColor=white)](https://jimmysary.github.io/squish-lab/)

<img src="./docs/preview-mobile.png" width="320" alt="捏爆研究所手机画面：水蜜桃在圆盘上等待被捏" />

</div>

> 纯静态站点，无后端、无登录、无广告；游戏进度只保存在本机 `localStorage`。

## 里面有什么

- **30 个可捏 3D 物品**：鲜果 14、蛋蛋 5、肉肉 5、甜点 2、捏捏 4。每个都有独立造型、材质、文案、爆浆颜色和响声配方。
- **四种工具**：徒手（按住捏，约 1.4 秒爆开）、小木锤（敲三下）、擀面杖（按住来回擀）、大铁锤（一锤必爆）。工具有真实的 3D 模型和挥击动画。
- **360° 旋转视角**：在空白处或物品上滑动即可旋转；松手后摄影棚会缓慢自转。
- **会晃的液体与星星**：星河捏捏、蜜桃气泡捏、海盐星星捏里有半透明外壳、流动液体、小星星和上升气泡。滑动时液面倾斜，星星翻跟头，松手后带回弹地晃动。
- **每一口都有自己的声音**：全部由 Web Audio 实时合成。西瓜的脆裂、苹果的爽脆、牛排的生肉拍打、汤圆的黏糯、大铁锤的金属余音……共 30 套不同配方；按住、回弹、敲击、擀压也都有对应音效。
- **6 首原创纯钢琴 BGM**：约 44–51 秒/首，128 kbps MP3，共 4.55 MB，可切歌、暂停、循环播放，支持切到后台自动暂停。
- **软乎乎图鉴**：捏爆即点亮；图鉴按五个品类筛选，已点亮的物品可以点回台上再捏一次。
- **随机循环**：用“洗牌袋”算法保证每一轮 30 个物品都会轮到，不会连续重复同一个。
- **移动端优先**：适配 360×640 到桌面宽屏、刘海安全区、横屏紧凑布局与 `prefers-reduced-motion`。
- **PWA 基础能力**：有 manifest、192/512 图标和离线缓存 Service Worker，可添加到主屏幕。

<div align="center">
  <img src="./docs/preview-start.png" width="170" alt="开场页：把压力，捏成汁" />
  <img src="./docs/preview-collection.png" width="170" alt="软乎乎图鉴：十个已解锁的 3D 物品" />
  <img src="./docs/preview-music.png" width="170" alt="今日歌单：六首原创纯钢琴小曲" />
  <img src="./docs/preview-galaxy.png" width="170" alt="星河捏捏：滑动时液体和小星星会晃动" />
</div>

## 直接玩

本地运行：

```bash
pnpm install
pnpm dev        # 打开 http://localhost:5173
```

生产构建与本地预览：

```bash
pnpm build      # 输出到 dist/
pnpm preview    # http://localhost:4173
```

### 发布到 GitHub Pages

当前线上地址：[https://jimmysary.github.io/squish-lab/](https://jimmysary.github.io/squish-lab/)（仓库：[jimmysary/squish-lab](https://github.com/jimmysary/squish-lab)）。

- `main` 分支：源码。
- `gh-pages` 分支：`dist/` 里的纯静态页面，GitHub Pages 以 **Deploy from a branch → gh-pages / (root)** 发布。

更新线上站点：

```bash
pnpm pages     # = vite build && gh-pages -d dist -b gh-pages --dotfiles
```

想部署到自己的账号：新建一个空仓库 → 把 `main` 推上去 → 运行 `pnpm pages` → 在仓库 **Settings → Pages** 把 Source 选为 **Deploy from a branch**，分支选 `gh-pages`、目录选 `/ (root)`，保存即可。

也可以改用 GitHub Actions 自动部署：把 [deploy/github-pages-workflow.yml](./deploy/github-pages-workflow.yml) 复制成 `.github/workflows/deploy.yml` 再推送，并把 Pages 的 Source 改成 **GitHub Actions**。GitHub 的 OAuth token 如果没有 `workflow` scope，就无法通过命令行推送 workflow 文件；这时可在 GitHub 网页端手动创建该文件。当前线上站点使用的是上面的 `gh-pages` 分支方式。

代码里的资源路径全部是相对路径（Vite `base: "./"`），所以放在仓库子路径下也能正常加载。若绑定了自定义域名，在仓库 Pages 设置里填域名，并把 [index.html](./index.html) 里的 `og:image`、`og:url` 和 canonical 一并改成新地址。

当前线上地址的分享信息已经配置好：`og:image` 指向 `https://jimmysary.github.io/squish-lab/og-cover.png`。若想做“自定义标题 / 描述 / 缩略图”的微信分享，需要一个已认证的微信公众号和微信 JS-SDK 签名服务；本项目只带了标准 Open Graph / description 元信息，没有后端签名。

### 微信里怎么玩

- 把 Pages 链接发到微信聊天或群聊，直接点开即可；安卓微信可以点右上角「在浏览器打开」，iPhone 也可以分享到 Safari。
- 第一次需要点 **开始解压** 才会启动声音，这是 iOS / 微信对自动播放的限制。
- 需要支持 **WebGL 2** 的微信内置浏览器（近几年的手机基本都支持）。极老机型 / 关闭了硬件加速的安卓设备会显示友好的加载失败提示；此时请升级微信或换系统浏览器打开。
- 页面需要 HTTPS，GitHub Pages 默认提供。
- 国内访问 `github.io` 偶尔会慢或波动。若面向大量国内用户，可以把同一个仓库接到 **Cloudflare Pages**（Build command：`pnpm build`，Output directory：`dist`），并绑定已备案的自有域名。

## 操作说明

| 工具 | 操作 | 结果 |
| --- | --- | --- |
| 徒手 | 在物品上按住不放 | 越捏越扁，约 1.4 秒后爆开；中途松开会像果冻一样回弹 |
| 小木锤 | 轻点物品 | 每次 36% 进度，敲三下爆开；每次都有木槌敲击声+挥锤动画 |
| 擀面杖 | 在物品上按住并来回拖 | 拖动距离越长相等于压得越扁，约 530 px 行程后爆开 |
| 大铁锤 | 轻点物品 | 重挥后一锤必爆，带屏幕震动和金属敲击声 |

- **旋转视角**：在空白处（徒手也可以在物品上）按住拖动；上下角度有限制，不会转到桌底。
- **桌面快捷键**：`1` 徒手、`2` 小木锤、`3` 擀面杖、`4` 大铁锤。
- **顶部三个按钮**：图鉴、歌单、玩法说明。歌单里还能分别开关游戏音效和钢琴配乐。
- **怎么重置进度**：浏览器开发者工具 → Application → Local Storage → 删除 `poplab-*` 键；或直接 `localStorage.clear()`。

## 配乐与版权：关于周杰伦的歌

这一版**没有内置周杰伦的歌曲、钢琴翻奏或旋律片段**。周杰伦作品的作曲、录音和改编涉及版权，不能在没有授权的情况下打包进公开仓库；AI 也不应替你做无授权的“扒谱/翻奏”。

我改为内置 **6 首独立创作的原创纯钢琴小曲**（`tools/audio/render_music.py` 从零编写和声、旋律、钢琴合成与混响，MP3 由 ffmpeg libmp3lame 编码）：

| 曲名 | 心情 / 调性 | BPM | 时长 |
| --- | --- | --- | --- |
| 橘子汽水 | 晴朗 / C 大调 | 112 | 51.43 s |
| 云朵来信 | 温柔 / F 大调 | 92 | 46.96 s |
| 夜航 | 夜晚 / D 小调 | 78 | 49.23 s |
| 晚风便利店 | 俏皮 / G 大调 | 120 | 44.00 s |
| 午后阵雨 | 清新 / D 大调 | 100 | 48.00 s |
| 月亮打烊了 | 治愈 / E♭ 大调 | 76 | 44.21 s |

**如果你确实拥有合法的钢琴改编录音授权**，替换非常简单：

1. 把手上的 MP3 放进 `public/music/`（请用英文、数字、短横线命名，例如 `sunny-day.mp3`）。
2. 在 [src/music/tracks.js](./src/music/tracks.js) 里新增或替换一项：

```js
{
  id: "sunny-day",
  title: "晴天（纯钢琴版）",
  subtitle: "Piano Cover",
  mood: "晴朗", key: "C 大调", bpm: 104,
  duration: 50, file: "sunny-day.mp3", accent: "#FFB13B"
}
```

3. `pnpm build` 重新构建即可。请在录音/改编前确认你取得了词曲著作权人的改编授权，以及演奏者、录音制作者的许可。不要从音乐平台直接下载或录屏转码。

## 用了什么工具？需要装 Blender / 音乐软件吗？

**这一版没有安装 Blender、Maya、FL Studio、Logic 等大型桌面软件**——模型与配乐都在代码中程序化完成：

- 3D：Three.js 0.180 的 `LatheGeometry / ExtrudeGeometry / LatheGeometry / InstancedMesh / TubeGeometry` 等，加上 Canvas 2D 实时生成的条纹、油花、木纹、茶渍、奇异果籽等 PBR 贴图与 bump 贴图。
- 贴图 / 图标：Python + Pillow（[tools/generate_assets.py](./tools/generate_assets.py)）。
- 配乐：Python + NumPy 自写加法钢琴合成器；[tools/audio/encode_mp3.mjs](./tools/audio/encode_mp3.mjs) 调用本地安装的 `@ffmpeg-installer/ffmpeg`（装在 `tools/audio/node_modules`，不进主依赖）。
- 构建与测试：Node.js 24、pnpm 11、Vite 7.3.8、Playwright-core + 本机 Edge。

如果把写实度再拔高一档，可以装：

| 用途 | 免费/推荐 | 说明 |
| --- | --- | --- |
| 高精度 3D 模型 | **Blender**（免费） | 建模后用 glTF/GLB 导出（Draco / Meshopt 压缩），用 `GLTFLoader` 替换或补充现在程序化的 builder |
| PBR 材质绘制 | Blender 内置或 **Substance 3D Painter**（付费） | 做果皮、肉纹、布料等更好看的手绘法线/粗糙度贴图 |
| 音乐编曲 | **Reaper**（可试用） / **FL Studio** / Logic Pro / 免费 **Ardour** | 写原创钢琴曲或已获授权的改编 |
| 钢琴音源 | **Spitfire LABS Soft Piano**（免费）、Pianoteq、Native Instruments 等 | 导出 WAV 后压成 128–192 kbps MP3 放进 `public/music/` |
| 音频编码 | 本项目已装的 ffmpeg | `ffmpeg -i in.wav -codec:a libmp3lame -b:a 128k out.mp3` |
| 图标 / 宣传图 | Figma / Photopea / Affinity | 本次图标由 Pillow 程序绘制 |

## 项目结构

```text
捏捏乐/
├─ index.html                    页面骨架、图标、弹层与无障碍标注
├─ src/
│  ├─ main.js                    启动、WebGL 兜底、动画循环
│  ├─ game.js                    状态机、手势、进度、挤压弹簧、液体晃动
│  ├─ stage.js                   Three.js 摄影棚、灯光、圆盘、阴影
│  ├─ fx.js                      爆浆粒子、星星、汁液贴花、冲击波
│  ├─ tools3d.js                 3D 木锤 / 擀面杖 / 大铁锤和命中动画
│  ├─ audio.js                   每件物品的 Web Audio 合成音效
│  ├─ music.js                   钢琴播放器、进度、后台暂停
│  ├─ ui.js                      图鉴、歌单、帮助、开始页与游戏 HUD
│  ├─ style.css                  响应式视觉系统与动效
│  ├─ items/
│  │  ├─ fruit.js                14 种鲜果建模
│  │  ├─ eggs-meat.js            5 种蛋 + 5 种肉
│  │  ├─ sweets-squishy.js       汤圆、布丁、3 种液体捏捏、小熊软糖
│  │  ├─ textures.js             程序化 PBR 贴图
│  │  ├─ utils.js                几何与材质小工具
│  │  └─ index.js                30 个物品的注册表、颜色、音效与爆浆配方
│  └─ music/tracks.js            6 首钢琴曲的元数据
├─ public/
│  ├─ music/*.mp3                6 首原创钢琴曲
│  ├─ icons/                     PWA 图标
│  ├─ favicon.svg、og-cover.png、manifest.webmanifest、sw.js、grain.png
├─ docs/                          README 用的手机端高清截图
├─ tools/
│  ├─ e2e.mjs                    端到端玩法测试（Playwright）
│  ├─ generate_assets.py         图标与纸张颗粒生成
│  ├─ audio/render_music.py      6 首钢琴曲的合成脚本
│  └─ audio/encode_mp3.mjs       WAV → MP3
├─ deploy/github-pages-workflow.yml  可选的 Actions 自动部署模板
├─ pnpm-workspace.yaml            pnpm 11 的 esbuild 构建许可
└─ vite.config.js
```

## 测试

```bash
pnpm build
pnpm preview &      # 必须先在 4173 端口启动，或设置 POPLAB_URL
pnpm test           # 跑 tools/e2e.mjs；Windows 默认用系统 Edge
```

`pnpm test` 覆盖：开始页 → 徒手按住 → 三下木锤 → 擀面杖来回擀 → 大铁锤一锤 → 液体滑动晃荡 + 相机旋转 → 图鉴解锁与点选上台 → 歌单/帮助开关 → 小屏与桌面布局 → 刷新后进度保留，并在 `test-results/` 产出截图与 `report.json`。

如果 Edge 不在默认路径，设置环境变量：`EDGE_PATH="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"`。

## 已知边界与下一步

- 没有后端：次数、图鉴解锁与当前工具只保存在本机；不会跨设备同步，也没有排行榜。
- 配乐是原创曲目，不含周杰伦歌曲；原因与合法替换办法见上文。
- 微信自定义分享卡片需要公众号 JS-SDK 与签名后端，本项目没有做；目前用标准页面标题/描述/OG 图。
- 3D 音效和模型全部是程序生成，风格是“高级软萌手办”而非照片级扫描。要做照片级，请按上面的 Blender + glTF 路线升级 `src/items/` 中对应 builder。
- 页面初次加载（JS gzip 约 184 KB + 首屏音乐约 0.8 MB）在 4G 下一般几秒内；六首 MP3 会按需加载，不会一次性下载。

---

代码以 MIT 许可发布；六首原创钢琴曲与图标图形随项目一并提供。祝你捏得开心，压力清零。
