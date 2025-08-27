# 轮播图 Demo

一个零依赖、响应式、支持无障碍与触控手势的原生 JS 轮播图。

## 使用

- 直接打开 `index.html` 预览；或使用本地静态服务器打开本目录。
- 自定义：
  - 在 `index.html` 的 `.carousel__track` 内增删 `.carousel__slide`。
  - 修改 `styles.css` 控制尺寸/配色。
  - 在 `script.js` 中调整 `AUTOPLAY_INTERVAL_MS`（单位毫秒）。

## 可访问性与交互

- 键盘：左右方向键切换。
- 触控：左右轻扫切换；悬停或聚焦暂停自动播放。
- 屏幕阅读器：包含 `role="region"`、`aria-live`、`aria-current` 等属性。
- 降低动画：遵循 `prefers-reduced-motion`。

## 文件

- `index.html` 页面结构
- `styles.css` 样式
- `script.js` 行为逻辑