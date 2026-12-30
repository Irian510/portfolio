# 技能 · Skills

这份文档记录：做出这个站点需要哪些能力、每项能力落在哪个文件、以及换一个人怎么复现。

## 一、技能矩阵

| 技能 | 关键点 | 落点 | 难度 |
| --- | --- | --- | --- |
| CSS 3D 变换 | `preserve-3d`、`translateZ` 堆叠、`backface-visibility` | `styles.css` `.disc*` | 中 |
| 椭圆轨道参数方程 | 倾斜椭圆的点坐标、深度与缩放的关系 | `app.js` `render()` | 高 |
| 逐帧状态机 | `requestAnimationFrame` + 目标值追踪 + 吸附 | `app.js` `render()` | 中 |
| 指针事件与动量 | `setPointerCapture`、位移阈值、速度积分 | `app.js` 拖拽段 | 中 |
| CSS 分层合成 | `mix-blend-mode`、`mask` 环形遮罩、渐变阴影 | `styles.css` 光盘层 | 中 |
| 音频交叉淡化 | 双 `<audio>` 交替、音量渐变、段循环 | `app.js` `Music` | 中 |
| 自动播放策略适配 | 首次手势解锁、Promise 拒绝回退 | `app.js` `unlock()` | 低 |
| 单页视图与转场 | `hidden` 属性、`clip-path` 圆形擦除 | `app.js` `jumpTo()` | 低（设计上） |
| 静态部署 | GitHub Pages 子路径、相对路径 | 仓库设置 | 低 |
| 可访问性 | `role`/`tabindex`/`aria-*`、键盘、降低动效 | 全站 | 低（易漏） |

## 二、三个核心算法

### 1. 轨道位置

七张盘均分一圈，第 i 张相对当前角度 `pos` 的偏移：

```js
const SP = (Math.PI * 2) / 7;
const a = (i - pos) * SP;
```

再把这个角度映射到一条倾斜椭圆上（倾角 `TILT = -0.1`）：

```js
const sx = rx * Math.sin(a);
const cyy = ry * Math.cos(a);
const ringX = cx + sx * Math.cos(TILT) - cyy * Math.sin(TILT);
const ringY = cy + sx * Math.sin(TILT) + cyy * Math.cos(TILT);
```

### 2. 「抽出」系数

离正前方越近，抽得越多。用 `SP * 0.54` 作为抽出的角度宽度，再用 smoothstep 抹平：

```js
const pull = smooth(clamp(1 - Math.abs(a) / (SP * 0.54), 0, 1));
```

`pull = 0` 时在轨道上，`pull = 1` 时停在正中央、放大到 1.0 倍。

### 3. 角度折回（最容易错的一步）

`pos` 会随着滚轮无限累加（7、14、−3 都合法）。如果直接把 `(i - pos) * SP` 拿去算 `pull`，滚过一整圈之后角度差会超过 π，`|a|` 永远大于 `SP * 0.54`，**所有盘的 `pull` 恒为 0，再也不会放大**。

正确做法是先折回一个圆周内：

```js
const aRaw = (i - pos) * SP;
const a = ((aRaw + Math.PI) % (Math.PI * 2)) - Math.PI;   // → [-π, π)
```

这一行是「滚了几次之后就不放大了」那个缺陷的修复。

## 三、复现步骤

1. **搭骨架**：`index.html` 里放四个 `section`（首页 / 详情 / 预览 / 关于），用 `hidden` 控制显隐，全部 `position: fixed` 叠在一起。
2. **建数据**：写一个 `WORKS` 数组，一件作品一条，含标题、英文名、类型、封面、描述、承载方式。
3. **渲染盘**：按数据生成 `.disc`，里面依次放厚度层、封面、高光、彩虹边、阴影、中心孔、标签。
4. **算几何**：在 `measure()` 里根据视口算 `dia / rx / ry / cx / cy`，写进 CSS 变量 `--disc`。
5. **跑循环**：`render()` 每帧把 `pos` 推向 `target`，逐盘算角度 → 位置 → 缩放 → 透明度 → 层级。
6. **接交互**：指针拖拽改 `target`，松手加动量并 `Math.round()` 吸附；滚轮与键盘改 `target`。
7. **加视图**：详情、预览、关于各自一个开关函数，`Esc` 按层级回退。
8. **加音频**：两个 `<audio>` 交替，切盘时交叉淡入；首次手势后解锁。
9. **收细节**：颗粒、裁切线、参考线、涟漪、转场、自定义光标。
10. **上线**：推 GitHub，开 Pages，验证子路径下资源正常。

## 四、易踩的坑

| 坑 | 现象 | 解法 |
| --- | --- | --- |
| 角度不折回 | 滚多张后不再放大 | 角度差 wrap 到 [-π, π) |
| 指针捕获吞掉 click | 点击盘没反应 | 在 `pointerup` 里按位移阈值判定点击 |
| `file://` 打开 | 内嵌作品空白、音频无声 | 用静态服务器，线上走 HTTPS |
| 音频元素不在 DOM | 无法调试 | 把 `<audio>` 挂到 `body` 并 `hidden` |
| 段循环与 `loop` 冲突 | 循环回到 0 而不是段起点 | 有截取段时关掉 `loop`，用 `timeupdate` 手动跳回 |
| iframe 遮住自定义光标 | 光标进作品区消失 | 接受（内嵌区域交给作品自己） |
| 中文字体回退 | 标题变成黑体 | 衬线栈显式加 Songti SC / SimSun |
