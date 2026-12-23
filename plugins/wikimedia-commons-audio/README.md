# Wikimedia Commons 自由音频 · WinPlayer 播放源

无需注册或 API Key，从 Wikimedia Commons（维基共享资源）搜索和播放具有明确开放许可的音乐、自然环境音及其他录音。

## 安装

在 WinPlayer 的「播放源」管理界面选择「本地安装」，导入 `winplayer-wikimedia-commons-audio-1.0.0.zip`，启用插件后在搜索页切换至「Wikimedia Commons 自由音频」。

示例关键词：`piano`、`Mozart`、`rain`、`birdsong`。维基共享资源不是商业歌曲曲库，搜索结果与语言和实际上传内容有关。

## 实现

- 使用官方 [MediaWiki 搜索 API](https://www.mediawiki.org/wiki/API:Search) 和 [TimedMediaHandler API](https://www.mediawiki.org/wiki/Extension:TimedMediaHandler/API)，不需要登录。
- 每页最多请求 10 个音频文件的信息。照原搜索顺序返回满足许可条件且兼容的录音，自动跳过缺少明确许可、作者信息不足、存在限制标记或不支持的文件。筛选后每页条目数可能少于 10。
- 仅接受包含明确许可证链接的 CC BY、CC BY-SA、CC0 与明确标注公有领域的音频。由于上传者提供的许可信息可能有误，二次创作和对外分发前应查看文件原始页面。
- 作者、许可证放入曲目可见元数据（艺术家、专辑字段），完整归属作者、来源、许可证链接及署名说明保存在插件协议的 `extra` 中。文件详情可通过曲目 ID 使用 `https://commons.wikimedia.org/?curid=数字ID` 查阅；现有 WinPlayer 协议未提供统一的出处专用字段。
- 播放前重新查询文件，拒绝删除、限制状态变化或许可不明确的音频；使用官方 CDN 原始 MP3、FLAC、明确 Vorbis 音频，或 API 返回的已完成 MP3 转码。Opus 和其他不兼容原始格式不会直接交给宿主。支持音质由音源原始文件或官方转码决定，并不伪造音质档位。
- 接口繁忙、限流或网络失败时报告错误，不将网络错误伪装成空搜索，不使用镜像或绕过限流。

## 开发与测试

Node.js 20+：

```sh
npm test
node live-check.mjs # 可选真实 API 与 4 KiB HTTP Range 验证，需要联网
zip -X winplayer-wikimedia-commons-audio-1.0.0.zip manifest.json main.js README.md
```

测试覆盖分页、来源和署名元数据、合法编码、官方转码、危险 URL、无许可/限制许可过滤、重查许可及错误处理。单元测试不依赖网络。真实 API 检查仅获取小批元数据和最多 4 KiB 音频样本，不完整下载录音。

本插件只实现搜索和播放 URL，不提供账号、歌词、私人歌单或原平台同步。
