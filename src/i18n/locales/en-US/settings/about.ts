/** 设置 › 关于：版本、更新、致谢、第三方许可。 */
export default {
  /** 品牌区：软件名与许可证名不翻，这里只有说明与按钮 */
  hero: {
    tagline: "A plugin-based desktop music player",
    copyVersionTitle: "Click to copy the version number",
    actions: {
      repo: "GitHub repository",
      feedback: "Report an issue",
    },
    specs: {
      plugins: "Installed plugins",
    },
    /**
     * 搜索索引专用。
     *
     * 品牌区没有 `.card-header`（大标题就是应用名），这三条是「版本号」「主页与反馈」
     * 两个入口在搜索结果里显示的名字，以及该分组的归属行文本——页面上不渲染。
     */
    section: "Version information",
    versionTitle: "Version",
    versionHint: "Click to copy the version number for issue reports",
    linksTitle: "GitHub and feedback",
    linksHint: "Open the project repository or submit an issue",
  },

  /** 分组：更新 */
  update: {
    section: "Updates",
    software: {
      title: "Software update",
    },
    /** 更新状态说明 */
    status: {
      checking: "Checking for updates…",
      downloading: "Downloading the latest version…",
      installing: "Installing the update. The app will restart shortly…",
      failed: "Failed to check for updates",
      found: "New version available: {version}",
      foundIgnored: "New version available: {version} (automatic notifications skipped; manual update available)",
      unsupported: "Version {version} is available, but has no installer for {platform}",
      done: "Update complete",
      noAutoUpdate: "Automatic updates are not supported on this platform. Download manually from the Releases page",
      upToDate: "You're up to date · Last checked: {time}",
      unchecked: "Not checked yet",
    },
    actions: {
      check: "Check for updates",
      checking: "Checking…",
      downloading: "Downloading…",
      installing: "Installing…",
      view: "View update",
      releasePage: "Releases page",
      restorePrompt: "Restore notifications",
    },
    /** 版本被忽略时的提示行 */
    ignored: "Automatic notifications for version {version} are disabled",
    copySuccess: "Copied {version}",
    copyFailed: "Copy failed. Select the version number manually",
    /** 平台信息缺失时的兜底名 */
    currentPlatform: "Current platform",
  },

  /** 分组：开源与致谢 */
  notices: {
    section: "Open source and acknowledgments",
    thirdParty: {
      title: "Third-party components",
      description:
        "Main dependencies: Tauri (MIT / Apache-2.0), Vue (MIT). See THIRD_PARTY_NOTICES.md in the repository for the full list and licenses.",
      action: "View full notices",
    },
  },
};
