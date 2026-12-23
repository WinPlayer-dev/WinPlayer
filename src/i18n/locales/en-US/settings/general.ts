/**
 * 设置 › 通用。
 *
 * 分组顺序与 `views/settings/panels/GeneralPanel.vue` 的模板一致。
 * 分组 key 与 `<SettingsSection id="general-*">` 的后半段对齐，搜索索引按同一批 key 取值。
 */
export default {
  /** 分组：语言 */
  language: {
    section: "Language",
    interface: {
      title: "Display language",
      description: "Changes apply immediately without restarting",
    },
  },

  /** 分组：启动与引导 */
  startup: {
    section: "Startup and onboarding",
    page: {
      title: "Start page",
      description: "Open the selected page whenever the app starts",
      /** 桌面端追加的半句（「我的」是移动端专属入口） */
      descriptionDesktopSuffix: ". My Music is not available on desktop",
      /** 偏好仍是「我的」时的下拉占位文案 */
      placeholderMobileOnly: "Mobile only",
      options: {
        recommend: "Recommended",
        liked: "Liked music",
        offline: "Offline music",
        mine: "My Music",
      },
    },
    onboarding: {
      title: "Welcome guide",
      description: "Revisit the welcome and add-source guides without affecting installed plugins or current settings",
      action: "View again",
    },
  },

  /** 分组：窗口与系统 */
  window: {
    section: "Window and system",
    remember: {
      title: "Remember window size and position",
      description: "Remember the window size, position and maximized state on exit, and restore them at next startup",
      resetSuccess: "Window restored to default size and centered",
      resetFailed: "Reset failed: {error}",
    },
    closeBehavior: {
      title: "Close button behavior",
      description: "Keep playing in the system tray, minimize to the taskbar, or exit when closing the window",
      options: {
        tray: "Close to system tray",
        minimize: "Minimize to taskbar",
        quit: "Exit",
      },
    },
    background: {
      title: "Background optimization",
      description: "Pause animations and polling when the window is hidden to reduce resource use. Playback is unaffected",
    },
    smtc: {
      title: "System Media Transport Controls (SMTC)",
      description: "Show track details and progress in system media flyouts, on the lock screen and on Bluetooth devices, and respond to system playback controls",
    },
  },

  /** 分组：车载模式 */
  car: {
    section: "Car mode",
    lyrics: {
      title: "Show lyrics in media controls",
      description: "Show the current lyric line as the media title, or the track title when lyrics are unavailable. Requires system media controls",
    },
  },

  /** 分组：触感反馈 */
  feedback: {
    section: "Haptic feedback",
    vibration: {
      title: "Vibration feedback",
      description: "Vibrate lightly when opening long-press menus, pulling to refresh, liking tracks and more",
    },
  },

  /** 分组：搜索 */
  search: {
    section: "Search",
    aggregate: {
      title: "Aggregated search",
      description: "Add an All tab to the search page to combine results from all plugins",
    },
  },

  /** 分组：隐私 */
  privacy: {
    section: "Privacy",
    history: {
      title: "Record playback history",
      description: "Record play counts and last playback times. Turning this off stops recording but keeps existing data",
    },
    demoMode: {
      title: "Hide source names and playlists",
      description:
        "For screen recordings and screenshots: display all playback source names as Online Music, and hide playlist and platform playlist shortcuts in the sidebar and My Music. This only affects display; playlists and enabled plugins remain unchanged",
    },
  },

  /** 分组：更新 */
  update: {
    section: "Updates",
    auto: {
      title: "Automatically check for updates",
      description: "Check silently for new versions at startup and notify you when available. When disabled, you can still check on the ",
      /** 描述里的行内跳转链接 */
      link: "About page",
      descriptionAfterLink: " manually",
    },
    frequency: {
      title: "Automatic check frequency",
      description: "\"{startup}\" checks whenever the app opens, \"{daily}\" checks once per day, and \"{manual}\" checks only from the About page",
      options: {
        startup: "Every startup",
        daily: "Every 24 hours",
        manual: "Manual only",
      },
    },
    prerelease: {
      title: "Receive preview releases (Beta)",
      description: "Also check prerelease versions to try new features early. They may be less stable",
    },
  },
};
