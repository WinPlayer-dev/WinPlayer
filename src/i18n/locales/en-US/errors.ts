/**
 * 错误与警告词条：**前端自己产生的**提示文案。
 *
 * 两类来源不在这里：
 * - Rust 命令返回的错误（原生侧仍是中文，原样透传）
 * - 服务端 / 插件返回的错误消息
 *
 * 词条里不要带「错误：」前缀，展示层会按场景加标题。
 *
 * 说明：服务层 / store 里还有少量「操作成功」类 toast（喜欢、歌单、自动更新），
 * 它们同样由前端直接产生、且没有独立的域文件，统一放在 `generic` 下，
 * 命名按动作描述（`likeAdded` / `updateCanceled` …），不要按页面命名。
 */
export default {
  generic: {
    /** 桌面歌词窗口打开失败 */
    desktopLyricsOpenFailed: "Couldn't open the desktop lyrics window",

    /** 剪贴板复制（`{label}` 由调用方给出，如「歌曲名」） */
    clipboardEmpty: "No {label} to copy",
    clipboardCopied: "Copied {label}",
    clipboardDefaultLabel: "content",

    /** 喜欢 / 取消喜欢（stores/library） */
    likeAdded: "Added to Liked Songs",
    likeRemoved: "Removed from Liked Songs",

    /** 本地歌单创建 / 删除（stores/library） */
    playlistCreated: "Playlist “{name}” created",
    playlistDeleted: "Playlist deleted",

    /**
     * 曲目列表排序菜单（`services/trackQuery.ts` 的 TRACK_SORT_OPTIONS）。
     * 其余字段名复用 `common.column.*`；这两项没有通用词条，暂放这里。
     */
    trackSortDefault: "Default order",
    trackSortName: "Track title",

    /** 自动更新流程（stores/updater、services/updater） */
    update: {
      unsupportedPlatform: "Automatic updates aren't supported on this platform. Download manually from Releases.",
      /** 页面上的平台名取不到时的兜底说法 */
      platformFallback: "Current platform",
      noAssetForPlatform:
        "New version {version} found, but no installer for {target} is available. Visit Releases to download.",
      upToDate: "You're using the latest version: {version}",
      installStarted: "Installation has started. Follow the system prompts to complete the update.",
      canceled: "Update download canceled",
      versionIgnored: "Version {version} ignored. You won't be prompted about it again.",

      /** 安装包类型（services/updater 的 INSTALLER_LABELS） */
      installer: {
        windowsNsis: "Windows installer",
        windowsMsi: "Windows installer (MSI)",
        macosDmg: "macOS disk image",
        linuxAppImage: "Linux AppImage",
        linuxDeb: "Linux deb package",
        linuxRpm: "Linux rpm package",
        androidApk: "Android APK",
      },
    },
  },

  network: {
    /** 响应体 / 错误体无法按 JSON 解析 */
    invalidJson: "Response isn't valid JSON",
    serverInvalidJson: "Server returned invalid JSON",
    /** WebDAV 未配置时点扫描 / 打开曲库 */
    webdavNotConfigured: "No WebDAV server configured",
  },

  audio: {
    /** 引擎未给出错误原文时的兜底 */
    playbackError: "Playback error",
    loadFailed: "Couldn't load audio: {error}",
    outputDeviceFailed: "Couldn't change output device: {error}",
    /** 自动重试用尽（`{message}` 为引擎原文） */
    retryExhausted: "{message} (Retries: {count}; select Play to try again manually)",
    autoRetrying: "Playback error. Retrying automatically ({count}/{total})",
    cannotPlay: "Couldn't play “{track}”: {error}",
    playFailed: "Playback failed: {error}",
  },

  file: {
    /** 文件内容不是合法 JSON（备份与歌单共用） */
    invalidJson: "Not a valid JSON file",

    /** 整库备份（services/backup） */
    backup: {
      saveTitle: "Export WinPlayer backup",
      openTitle: "Select WinPlayer backup file",
      filter: "WinPlayer backup",
      emptyOrUnreadable: "Backup file is empty or unreadable",
      empty: "Backup contains no data",
      notWinPlayer: "This isn't a WinPlayer backup",
      missingVersion: "Backup is missing its version number",
      versionTooNew: "Backup version {version} is newer than supported version {supported}. Update WinPlayer first.",
      /** 还原时跳过的项目说明（写进导入摘要） */
      skipPlaylistExists: "Playlist “{name}” already exists. Tracks merged.",
      skipOrphanTracks: "Skipped a track because its playlist (#{id}) isn't in the backup",
      /** 导入结果 toast */
      exported: "Backup exported",
      restored: "Restored: {parts}",
      nothingToRestore: "Nothing to restore from this backup",
      skippedCount: "Skipped items: {count}: {first}",
      exportFailed: "Export failed: {error}",
      importFailed: "Import failed: {error}",
      /** 恢复摘要里的分项（`{count}` 为条目数） */
      summary: {
        settings: "Settings: {count}",
        liked: "Liked tracks: {count}",
        playlists: "Playlists: {count}",
        playlistTracks: "Playlist tracks: {count}",
        offline: "Offline index entries: {count}",
        history: "Playback history entries: {count}",
        trackMeta: "Custom track info entries: {count}",
        queue: "Play queue",
      },
    },

    /** 单个歌单的导入 / 导出（services/playlistIO） */
    playlist: {
      saveTitle: "Export playlist",
      openTitle: "Import playlist",
      filterWinPlayer: "WinPlayer playlist",
      filterM3u: "M3U8 playlist",
      filterAll: "Playlist files",
      /** 导出空歌单时的提示 */
      noTracksInPlaylist: "This playlist has no tracks yet",
      emptyFile: "File is empty",
      emptyContent: "File contains no data",
      notWinPlayer: "This isn't a WinPlayer playlist file. Import a full library backup in Settings → Backup & Restore.",
      missingVersion: "Playlist file is missing its version number",
      versionTooNew: "Playlist file version {version} is newer than supported version {supported}. Update WinPlayer first.",
      unreadable: "Couldn't read this file. It may not be a text file.",
      noTracksInFile: "No tracks found in the file",
      targetMissing: "Target playlist doesn't exist",
      preparing: "Preparing track info…",
      /**
       * 导入时新建歌单的默认名（会作为**用户数据**写进数据库）。
       * 展示在「我的」页歌单列表里，所以要翻。
       */
      defaultName: "Imported playlist",
    },

    /** 本地音乐：系统目录选择框标题 */
    pickMusicFolder: "Select music folder",
  },

  plugin: {},

  download: {
    /** 单曲下载的分组名 / 曲目名兜底 */
    singleTrack: "Single track",
    unknownTrack: "Unknown track",

    /** 加入下载队列的结果 toast（`skippedSuffix` 接在 `added` 后面） */
    added: "Added to download queue: {count}",
    skippedSuffix: " (already downloaded and skipped: {count})",
    allDownloaded: "All selected tracks are already downloaded",
    nothingToDownload: "No downloadable tracks",

    /** 离线文件操作 */
    deleteFailed: "Couldn't delete file: {error}",
    removed: "Removed from Offline Music",
    exported: "Selected files exported",
    exportFailed: "Export failed: {error}",
  },

  media: {},
};
