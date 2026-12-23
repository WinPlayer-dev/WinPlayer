/**
 * 设置 › 数据。分组与 `views/settings/data/` 下的各段一一对应。
 *
 * 卡片统一 `title` + `description`；下拉/分段选项放 `options`；
 * 按钮文案优先复用 `common.action.*` / `common.state.*`，这里只放本页独有的动作词。
 * 带路径或内联 `<code>` 的描述会写成 `…Before` / `…After` 两段，由模板把中间的元素插回去。
 */
export default {
  /** 分组：存储与缓存 */
  cache: {
    section: "Storage and cache",
    /** 缓存项（ComboBox 选择要缓存的内容） */
    policy: {
      title: "Cache contents",
      description: "Choose what to cache (page data or artwork). Disabled cache types are cleared immediately.",
      options: {
        playlist: "Playlists",
        images: "Images",
        both: "Playlists and images",
        none: "Don't cache",
      },
      /** 切换策略后的提示 */
      updated: "Cache settings updated. Disabled cache types have been cleared",
    },
    /** 清除缓存 */
    clear: {
      title: "Clear cache",
      description: "Current usage: {summary}. Cleared contents will be downloaded again the next time you visit.",
      action: "Clear cache",
      done: "Cache cleared",
      failed: "Failed to clear cache: {error}",
    },
    /** 占用摘要：封面图片体积与张数 + 页面数据体积 */
    summary: "Artwork {size} ({count} images) · Page data {dataSize}",
  },

  /** 分组：下载与离线 */
  download: {
    section: "Downloads and offline music",
    /** 下载目录（桌面端可选；移动端固定为应用私有目录） */
    dir: {
      title: "Download directory",
      choose: "Choose directory",
      chooseDialogTitle: "Choose download directory",
      /** 描述被路径 <span> 切成两段 */
      mobileBefore: "Saved in the app's private directory (",
      mobileAfter: "). Export files from the Offline Music page.",
      desktopBefore: "Downloaded audio and lyrics are stored in: ",
      desktopAfter: ". Changing the directory does not affect existing downloads.",
      updated: "Download directory updated. Existing downloaded files will not be moved",
      chooseFailed: "Failed to select directory: {error}",
      resetDone: "Default download directory restored",
    },
    /** 文件名模板（`/` 建子目录，带实时预览） */
    template: {
      title: "Filename template",
      /** 描述里的示例模板用 <code> 强调，切成三段 */
      beforeSlash: "Combine variables to create file names. ",
      afterSlash: " creates subdirectories (for example, ",
      afterExample: "). Invalid characters are removed automatically.",
      varsLabel: "Available variables",
      previewLabel: "Preview",
      /** 预览用示例数据：不是用户数据，跟着界面语言走 */
      sample: {
        name: "Nocturne",
        artist: "Jay Chou",
        album: "November's Chopin",
        source: "Example plugin",
      },
    },
    /** 写入歌曲标签（元数据进文件 vs 只进数据库） */
    writeTags: {
      title: "Write track tags",
      /** 描述里的 `.lrc` 用 <code> 强调，切成两段 */
      beforeLrc: "Embed the title, artist, album, artwork and lyrics in audio files when downloading, and save a matching ",
      afterLrc: ". The offline library reads metadata directly from the files, so it persists across directories and devices. Disable to store metadata only in the database.",
    },
    /** 离线音乐入口 */
    offline: {
      title: "Offline music",
      description: "View downloaded music, export files, or open their folder.",
    },
  },

  /** 分组：备份与还原 */
  backup: {
    section: "Backup and restore",
    /** 导出备份 */
    export: {
      title: "Export backup",
      description: "Export {scope} as JSON. Only offline music index entries are backed up; audio files must be downloaded again.",
      action: "Export backup",
      busy: "Exporting…",
      /** 备份范围：统计未就绪 / 就绪后带数量 */
      scopeFallback: "settings, local library and playback queue",
      scope: "settings, {playlists} playlists, {liked} liked tracks, {offline} offline index entries and playback queue",
    },
    /** 是否包含插件登录凭证 */
    credentials: {
      title: "Include plugin sign-in credentials",
      description: "Include plugin cookies and tokens in the backup. Backups are plain JSON; disable this option before sharing.",
    },
    /** 导入备份（含确认弹窗与结果弹窗） */
    import: {
      title: "Import backup",
      description: "Merge playlists by name and deduplicate tracks. Existing content is preserved, and importing repeatedly won't create duplicates.",
      action: "Choose file to import",
      busy: "Importing…",
      confirmContent:
        "Importing merges playlists and tracks from the backup into your library and overwrites settings with matching names. Existing content is not removed. Continue?",
      confirmPrimary: "Start import",
      doneTitle: "Import complete",
      donePrimary: "Got it",
      reloaded: "Library and queue updated. Reopen the relevant pages to see the changes",
    },
  },

  /** 分组：同步（自建服务器 / 同频） */
  cloud: {
    section: "Sync",
    /** 服务器地址 */
    server: {
      title: "Server address",
      /** 描述里的示例地址用 <code> 强调，切成两段；示例 URL 本身不翻 */
      descriptionBefore: "Enter your self-hosted server address (after Docker deployment, this is ",
      descriptionAfter: "). The address is stored locally. To switch servers, update it here and sign in again.",
      probe: "Test connection",
      probing: "Testing…",
      connected: "Connected",
      registrationOpen: "Registration open",
      registrationClosed: "Registration closed",
      needsInvite: "Invite code required",
      probeConnected: "Connected: {name}",
      probeFailed: "Connection failed: {error}",
      firstUser: "This server has no accounts yet. The first registered user becomes an administrator",
    },
    /** 账号：登录 / 注册 / 已登录态 */
    account: {
      title: "Account",
      login: "Sign in",
      register: "Register",
      admin: "Administrator",
      description: "Signing in with the same account on multiple devices syncs liked tracks, playlists, playback history and custom track information.",
      logout: "Sign out",
      usernamePlaceholder: "Username",
      passwordPlaceholder: "Password (at least 6 characters)",
      invitePlaceholder: "Invite code",
      toRegister: "Register",
      toLogin: "Sign in",
      registrationClosed: "Registration is closed on this server. An administrator must create your account or enable registration.",
      urlRequired: "Enter the server address first",
      invalidInput: "Username is required, and the password must contain at least 6 characters",
      loginSuccess: "Signed in successfully",
      registerSuccess: "Registered and signed in successfully",
      loggedOut: "Signed out of the Sync server",
    },
    /** 云端曲库：统计 / 上传 / 刷新 */
    library: {
      title: "Library",
      description: "{tracks} tracks · {albums} albums · {used} used",
      upload: "Upload local files",
      uploading: "Uploading…",
      uploadingProgress: "Uploading {progress}",
      fetchingProgress: "Fetching audio {progress}",
      preparing: "Preparing…",
      refresh: "Refresh library",
      refreshing: "Refreshing…",
      uploadDialogTitle: "Select audio files to upload to the Sync server",
      /** 文件对话框的过滤器名 */
      audioFilter: "Audio",
      uploadDone: "Uploaded {count} tracks",
      uploadFailed: "{filename}: {error}",
      refreshed: "Library updated: {count} tracks",
    },
    /** 账号数据同步 */
    sync: {
      title: "Account data sync",
      description: "Sync liked tracks, playlists (including order), playback history and custom track information. Last synced: {time}",
      action: "Sync now",
      syncing: "Syncing…",
      reset: "Reset sync state",
      summary: "Pushed {pushed} items · Pulled {pulled} items",
      never: "Never synced",
      notRun: "Sync skipped (not signed in or server not configured)",
      done: "Sync complete",
      failed: "Sync failed: {error}",
      resetDone: "Sync state reset. The next sync will merge data again",
      hint: "Automatic sync runs every 2 minutes after sign-in. Resetting sync state clears only local sync cursors and snapshots; it doesn't delete music or cloud data.",
      resetConfirmTitle: "Reset sync state",
      resetConfirmContent:
        "Local sync cursors and snapshots will be cleared. The next sync performs a full merge (combining records, with newer server records taking precedence). Liked tracks, playlists and cloud library data will be preserved.",
    },
  },
};
