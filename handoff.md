# 交接说明 · Handoff

## 一、当前状态（可直接交付）

| 项目 | 状态 |
| --- | --- |
| 线上地址 | https://irian510.github.io/portfolio/ （HTTP 200） |
| 仓库 | https://github.com/Irian510/portfolio （`main` 分支，Pages legacy 构建） |
| 作品数量 | 7 件，全部可进入 |
| 背景音乐 | 7 首，换盘交叉淡入，可开关 |
| 文档视图 | 5 条（作品 01–04 的文档 / 仓库 + 本作品集） |
| 项目文档 | 8 份（本文件所属的一套，位于仓库根目录） |
| 控制台 | 无报错，无 404 |

最近三次提交：

```
bc5f840  feat: 新增「文档」入口，列出 5 份文档在线地址与对应 GitHub 仓库
e8dbfea  修复：滚轮滚多了之后光盘不再放大 —— 角度差 wrap 到 [-π, π]
078935b  背景音乐：七件作品各配一首，换盘交叉淡入，首次交互解锁自动播放
```

## 二、文件地图

```
portfolio/
├── index.html      # 顶栏 / 首页(index) / 详情(detail) / 预览(viewer) / 关于(about) / 文档(docs)
├── styles.css      # 约 1200 行，设计令牌在 :root（第 7–20 行）
├── app.js          # 数据层 WORKS → 几何 → 渲染循环 → 交互 → 视图 → 音乐
├── assets/
│   ├── covers/     # changan / elastic / huang / monet / nalan（另有两张 -alt 未使用）
│   └── audio/      # 01-testimony … 07-lan，共 7 首 mp3
└── works/
    ├── sleep/          # 01 交互网页（自有 HTML/CSS/JS）
    ├── panopticism/    # 02 Three.js（自带 three.min.js）
    ├── changan/        # 03 主题单页（含 video/final.mp4 + webm）
    ├── elastic/        # 04 WebGL 肖像（单文件）
    └── nalan/          # 07 影像 nalan.mp4
```

三个核心入口在 `app.js` 里：`render()`（每帧渲染）、`openDetail()`（详情）、`Music`（音频）。

## 三、如何继续

```bash
git clone https://github.com/Irian510/portfolio.git
cd portfolio
python -m http.server 8080      # 不要双击 index.html
```

改完推送即上线（Pages 约 1 分钟后重建完成）：

```bash
git add -A
git commit -m "feat: 你的改动"
git push
```

验证构建：`gh api repos/Irian510/portfolio/pages/builds/latest --jq .status` → `built`。

## 四、待办（尚未完成）

1. **第 8 件作品：五子对弈（微信小程序）**
   - 源码在 `Desktop\五子棋联机小程序V1`（微信云开发，11 个云函数）。
   - 小程序无法内嵌进网页，只能以**二维码**形式展示：详情页放「联机版 / AI 版」两个二维码，提示用微信扫码。
   - 接入时需要同步改动：`WORKS` 加一条（`embed: 'qr'`）、`openDetail()` 增加二维码分支、顶栏 `SEVEN DISCS` 文案、首屏简介里的「七件作品」文案、`.disc` 编号总数、`metaKicker` 的 `x / 07`。
   - 相关素材已备好（`assets/qrcodes/gomoku.png`、`gomoku-ai.png`），但未提交到仓库。

2. **未使用的资源**：`assets/covers/monet-alt.jpg`、`nalan-alt.jpg` 目前没有引用，可删可留。

3. **移动端细节**：<820px 时右栏元信息整块隐藏，只剩标题与英文名。若要在手机上也能看到「类型 / 技术」，需要另做一套小屏元信息布局。

4. **作品 05 / 06 依赖外部博客**：链接指向 `irian510.github.io/blog/`，该仓库若改名或调整路由，作品集会失联，需要同步更新 `WORKS` 里的 `href`。

## 五、已知问题与取舍

| 问题 | 说明 | 是否需要处理 |
| --- | --- | --- |
| 内嵌作品遮住自定义光标 | iframe 内是另一个文档，光标事件出不来 | 否，可接受 |
| 音频数量随作品增长 | 每件作品一首，未来作品多了要考虑按需加载 | 暂时不用 |
| 音频版权 | 七首为商业音乐，仅课程展示；公网长期传播有风险 | 观察，必要时换无版权音源（文件名不变即可） |
| 引力/物理是纯视觉模拟 | 光盘的行星明暗是几何计算的渐变，不是真 3D | 故意为之 |

## 六、交接检查表

接手后先确认这几件事，能全部走通说明环境与线上一致：

- [ ] `python -m http.server` 起服务，首屏出现轨道与 7 张盘
- [ ] 拖动转盘，松手后吸附到整数张位
- [ ] 连滚 20 次，正前方那张仍在中央放大（回归 `e8dbfea` 的修复）
- [ ] 点进 01，能看到六页证词；`Esc` 退回
- [ ] 点进 07，视频能播放
- [ ] 顶栏 BGM 可开关，换盘后曲目跟着换
- [ ] 顶栏「文档」能打开五条列表
- [ ] 线上地址与本地表现一致

## 七、联系与归属

作者：Irian · 新闻传播学院 · 2026

本站所有作品为作者独立完成；文中提到的母本（A24 实验站、rameerez.com）仅作视觉与交互参考，未复制其代码与素材。
