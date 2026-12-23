# Internet Archive 开放音频

WinPlayer 播放源插件。通过 Internet Archive 的公开搜索与元数据 API，浏览明确标示开放许可、可直接获取 MP3 的音频条目。

- **开放音频 / 音乐**：从 community audio 中搜索标注 CC BY 系列许可的条目；并再次核验实际元数据。
- **LibriVox 有声书**：从其公开馆藏搜索作者或书名，按章节播放（要求明确开放许可）。
- 搜索结果作为歌单展示；打开条目后可浏览音轨和播放直链。自动消除同一原始音频的不同 MP3 衍生版本。
- 不需登录、Cookie、Token 或密钥；不会请求受限条目或私有文件。不执行第三方页面代码、不从任意地址代理数据。
- 仅使用公开 MP3，不提供付费音乐，也不做绕过访问限制。作者、许可链接和原条目地址随返回结果保留；请遵循各条目许可及所在地版权规定。

## 安装

在 WinPlayer 的「插件管理 → 从本地安装」选择 `archive-open-audio-1.0.0.zip` 或单文件 JSON。

启用后在插件设置中切换分类。搜索标题、作者或关键词；在搜索页选择「歌单」标签。也可在推荐页浏览热门公开条目。大条目最多返回前 300 个音轨。

## 测试

```bash
node --test tests/plugin.test.mjs
node tests/live-smoke.mjs
```

普通测试不访问任何外部服务；可选 live-smoke 使用官方 API、每个分类查询一次目录并请求一小段公开 MP3 字节（HTTP Range），不下载完整音频。尚需在用户真实 WinPlayer 安装环境核验原生播放。

## API 与资料

- [Internet Archive 高级搜索](https://archive.org/advancedsearch.php)
- [Internet Archive 元数据 API](https://ianews.wordpress.com/2013/07/04/the-internet-archive-metadata-api/)
- [LibriVox API 及公版有声书说明](https://librivox.org/api/info)

MIT；播放器及插件协议归 WinPlayer 项目。素材归内容作者，插件不打包任何音频或音频封面。
