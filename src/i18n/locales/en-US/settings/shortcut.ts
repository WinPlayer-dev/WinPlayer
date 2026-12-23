/** 设置 › 快捷键。分组与 `panels/ShortcutPanel.vue` 一致。 */
export default {
  /** 录制交互：两个分组共用的按键框文案 */
  record: {
    recording: "Press a key combination…",
    unset: "Not set",
    clearBinding: "Clear binding",
  },

  /** 分组：应用内快捷键 */
  app: {
    section: "Shortcuts",
    hint: "Click the key field on the right and press a key combination to record it. Esc cancels, Backspace or Delete clears it. Only works while the window is in the foreground.",
    // 各动作的显示名与说明在 `shortcuts.ts`（动作目录的唯一真源，
    // types/shortcut.ts 与设置面板共用），这里不再重复一份
  },

  /** 分组：系统级全局快捷键 */
  global: {
    section: "Global shortcuts",
    hint: "System-registered hotkeys work even when the window is in the background or system tray. Combinations must include Ctrl, Alt, Shift or Win. If another app is using a combination, \"{failed}\" appears.",
    /** 搜索索引专用：这一组是若干热键行的集合，页面上没有对应的卡片标题 */
    actionsTitle: "Global playback shortcuts",
    actionsHint: "System-wide hotkeys for play/pause, previous and next track; work even when the window is in the background or tray",
    enabled: {
      title: "Enable global shortcuts",
      description:
        "Disable to unregister all system hotkeys immediately, leaving in-app shortcuts active. Enable again to restore the bindings below",
    },
    status: {
      registered: "Active",
      failed: "Registration failed",
    },
    actions: {
      playPause: {
        title: "Play/pause (global)",
        description: "Play or pause from any app, even when the window is hidden in the system tray",
      },
      prev: {
        title: "Previous track (global)",
        description: "Skip to the previous track from any app",
      },
      next: {
        title: "Next track (global)",
        description: "Skip to the next track from any app",
      },
    },
  },
};
