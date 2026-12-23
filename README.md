<div align="center">

![banner](./docs/imgs/banner.png)
# WinPlayer

**一款遵循 WinUI 设计规范、基于 Tauri 2 构建、以插件驱动播放源的跨平台音乐播放器**

> 这是一坨完全由许愿式编程产出的内容，不过大多数功能均已测试可用

![License](https://img.shields.io/badge/license-MIT-blue)
![Tauri](https://img.shields.io/badge/Tauri-2.x-24C8DB)
![Vue](https://img.shields.io/badge/Vue-3.5-42b883)
[![Release](https://img.shields.io/github/v/release/WinPlayer-dev/WinPlayer)](https://github.com/WinPlayer-dev/WinPlayer/releases/latest)
![Platforms](https://img.shields.io/badge/platform-Windows%20%7C%20Android%20%7C%20macOS%20%7C%20Linux-0078D4)

预览图

![歌单](./docs/imgs/PixPin_2026-10-20_19-26-38.png)

</div>

---

## ✨ 特性

> 当前源码界面支持简体中文与 English (US)，正式版以 Release 中实际包含的版本为准。

- 🎨 **WinUI 设计语言** —— 基于 [WinUIonWeb](https://github.com/Furry-Xiyi/WinUIonWeb) 组件库，完整的 Fluent 动画与材质，无边框自定义标题栏，Mica 风格背景，亮/暗主题跟随系统并可手动切换
- 🖌️ **可深度定制的主题系统** —— 主题包（zip）可替换配色令牌、圆角/密度/字体/动效、壁纸与背景氛围层，还能**重写标题栏 / 侧边栏 / 播放条 / 媒体卡片 / 空状态 / 页面骨架**等界面组件；内置基于 MDUI 的 Material Design 3 主题，支持从主题市场安装、即时切换，详见 [docs/THEME-DEVELOPMENT.md](docs/THEME-DEVELOPMENT.md)
- 🧩 **插件化播放源** —— 播放源完全由插件提供，开箱即可通过插件市场、URL 或本地文件安装；插件在 **Web Worker 沙箱**中运行，网络请求经 Rust 后端代理，与主界面隔离
- 🔌 **统一的插件协议** —— 各来源 API 格式千差万别，插件负责将其适配为统一格式；插件可提供搜索、歌曲直链、歌单、推荐、歌词、用户信息等能力
- 🔍 **聚合搜索** —— 顶栏搜索框同时检索所有已启用的插件源，结果按来源分组展示
- 🎧 **完整播放体验** —— 底部播放控制条、播放队列、播放模式（顺序 / 列表循环 / 单曲循环 / 随机）、LRC 歌词滚动显示，架构预留均衡器扩展点
- 🔊 **输出设备选择** —— 原生音频引擎（Symphonia 解码 + rodio 输出），可在设置 → 播放 → 输出设备中切换音频输出设备，或从播放条「更多」菜单快速切换；切换后从当前位置继续播放
- 📚 **本地曲库** —— 我喜欢的音乐、自定义歌单，数据持久化于本地 SQLite
- 🖥️ **系统媒体控件（SMTC）** —— 播放信息与进度同步到 Windows 系统媒体浮出窗 / 锁屏 / 蓝牙设备，可在系统侧直接播放、暂停、切歌（设置 → 通用 → 窗口与系统 可关闭）
- 🗂 **插件管理** —— 启用 / 禁用、参数配置、卸载，支持配置多个插件市场源
- 🛍 **主题市场** —— 在插件管理页的「主题」标签中浏览 / 安装 / 更新主题，支持自定义市场源

## 📦 下载与安装

直接从 [GitHub 最新正式版](https://github.com/WinPlayer-dev/WinPlayer/releases/latest) 下载对应平台的安装包，无需自行编译。

| 设备 | 安装包 |
| --- | --- |
| Windows x64 | `windows-x64-setup.exe`（推荐）或 `windows-x64.msi` |
| Windows ARM64 | `windows-arm64-setup.exe` |
| Android | `android-universal.apk`（推荐）；另有 x86 / x86_64 专用 APK |
| macOS Apple Silicon | `macos-arm64.dmg` |
| macOS Intel | `macos-x64.dmg` |
| Linux x64 / ARM64 | 对应架构的 AppImage、DEB 或 RPM |

Android 安装 APK 时按系统提示允许安装来自浏览器或文件管理器的应用。Windows 需要 WebView2（Windows 11 通常已预装）。音乐播放源通过插件管理安装自己有权使用的来源，示例插件仅用于开发调试。

## 🎵 开放音频播放源（实验）

以下插件无需账号或 API Key。已通过插件单元测试和真实公开音频接口检查，尚未完成原生客户端的播放验收，因此暂不加入官方插件市场。

| 播放源 | 内容 | 安装 |
| --- | --- | --- |
| [Internet Archive 开放音频](plugins/archive-open-audio) | 开放许可音乐、LibriVox 有声书 | [单文件 JSON](https://raw.githubusercontent.com/WinPlayer-dev/WinPlayer/main/plugins/archive-open-audio/archive-open-audio-1.0.0.json) |
| [Wikimedia Commons 自由音频](plugins/wikimedia-commons-audio) | 古典音乐、环境音、其他开放许可录音 | [单文件 JSON](https://raw.githubusercontent.com/WinPlayer-dev/WinPlayer/main/plugins/wikimedia-commons-audio/wikimedia-commons-audio-1.0.0.json) |

在「插件管理 → 从 URL 安装」粘贴对应 JSON 的链接，或下载 JSON 后从本地安装。查看各插件说明了解搜索类型及许可证。

## 🛠️ 从源码开发

### 环境要求

- [Node.js](https://nodejs.org/) ≥ 20.19（推荐 22+）
- [pnpm](https://pnpm.io/) ≥ 10
- [Rust](https://www.rust-lang.org/tools/install)（Windows 使用 MSVC 工具链）
- 根据目标平台安装 [Tauri 2 系统依赖](https://v2.tauri.app/start/prerequisites/)；Android 还需要 Android SDK 和 NDK。

### 开发

```bash
pnpm install        # 安装前端依赖
pnpm typecheck      # TypeScript 与 Vue 类型检查
pnpm i18n:check     # 国际化文案检查
pnpm tauri dev      # 启动 Tauri 桌面开发模式
```

### 打包

```bash
pnpm tauri build    # 构建当前桌面平台的安装包
pnpm tauri android build  # 构建 Android（需要已配置 Android 开发环境）
```

正式版的多平台构建由 GitHub Actions 的 [Build & Release](https://github.com/WinPlayer-dev/WinPlayer/actions/workflows/build.yml) 工作流完成。

## 🧩 插件开发

插件 = `manifest.json` + JavaScript 模块，实现统一接口即可接入任意音乐来源。

```js
// main.js
export default {
  async init(ctx) { /* 可读取 ctx.settings、使用 ctx.request 发起代理请求 */ },

  async search({ keyword, page }) {
    return { songs: [/* UnifiedTrack */], playlists: [/* UnifiedPlaylist */], hasMore: false };
  },

  async getSongUrl({ id }) {
    return { url: 'https://example.com/song.mp3' };
  },

  async getPlaylist({ id }) { /* 返回歌单及曲目 */ },
  async getRecommendations() { /* 返回推荐内容 */ },
  async getLyrics({ id }) { /* 返回 LRC 歌词 */ },
};
```

完整协议见 [docs/PLUGIN-DEVELOPMENT.md](docs/PLUGIN-DEVELOPMENT.md)。

## 🖌 主题开发

主题包 = `theme.json` + 可选的 `theme.css` / 资源 / `.vue` 组件。

```json
{
  "id": "com.example.midnight",
  "name": "Midnight",
  "version": "1.0.0",
  "apiVersion": 1,
  "tokens": { "dark": { "--wp-accent": "#4cc2ff", "--wp-base": "#0d1420" } },
  "density": { "radiusScale": 2, "fontFamily": "\"Noto Sans SC\", sans-serif" },
  "appearance": { "wallpaper": "assets/bg.jpg", "wallpaperBlur": 24 },
  "css": "theme.css",
  "components": { "PlayerBar": "components/PlayerBar.vue" }
}
```

主题组件是普通 Vue 单文件组件，在运行时编译加载，可重写 6 个核心界面组件。
完整字段、可用模块白名单、MDUI 组件用法与市场索引格式见
[docs/THEME-DEVELOPMENT.md](docs/THEME-DEVELOPMENT.md)。

## 🗂 项目结构

```
WinPlayer/
├── src/                    # 前端（Vue 3 + TypeScript）
│   ├── components/         # UI 组件（标题栏、侧边栏、播放器等）
│   ├── views/              # 页面（推荐、搜索、歌单、插件管理…）
│   ├── stores/             # Pinia 状态（播放器、曲库、插件、设置）
│   ├── plugin-runtime/     # 插件沙箱运行时（Web Worker + RPC）
│   ├── services/           # 音频、数据库、插件安装等服务
│   └── types/              # 统一数据类型与插件协议类型
├── src-tauri/              # Rust 后端（窗口、SQLite、HTTP 代理、插件管理）
├── src/themes/             # 内置主题（Material You / MD3），作为主题开发范本
├── plugins/                # 示例插件（开发调试用，不随应用打包）
└── docs/                   # 插件开发文档等
```

## 🙏 致谢

- 桌面框架 [Tauri](https://tauri.app/)、UI 框架 [Vue](https://vuejs.org/)

## 📄 协议

本项目源代码以 [MIT License](LICENSE) 发布。使用本软件时请注意其中集成的第三方组件各自遵循其原始协议。
