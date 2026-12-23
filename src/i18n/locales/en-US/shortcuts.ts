/**
 * 快捷键词条：动作目录（设置 → 快捷键）的显示名与说明，以及按键展示名。
 *
 * 动作的 `id` 与默认绑定属于数据，不在这里；这里只有展示文案。
 * 「上一首 / 下一首 / 音量加 / 音量减」等通用动作名如果与别处重复，
 * 优先复用 `common.action.*`——这里保留完整句是为了动作目录能独立成立。
 */
export default {
  /** 单个按键的展示文本（其余按键名如 Esc / Enter 是通用写法，不翻译） */
  key: {
    space: "Space",
  },

  /** 应用内可配置动作 */
  action: {
    prev: {
      label: "Previous track",
      description: "Switch to the previous track in the queue",
    },
    next: {
      label: "Next track",
      description: "Switch to the next track in the queue",
    },
    volumeUp: {
      label: "Volume up",
      description: "Increase playback volume by 5%",
    },
    volumeDown: {
      label: "Volume down",
      description: "Decrease playback volume by 5%",
    },
    cycleMode: {
      label: "Cycle playback mode",
      description: "Switch between sequential, repeat all, repeat one, and shuffle",
    },
  },

  /** 系统级全局快捷键（窗口在后台也生效） */
  global: {
    playPause: {
      label: "Play / pause (global)",
      description: "Play or pause from any app, even while WinPlayer is in the system tray",
    },
    prev: {
      label: "Previous track (global)",
      description: "Switch to the previous track from any app",
    },
    next: {
      label: "Next track (global)",
      description: "Switch to the next track from any app",
    },
  },
};
