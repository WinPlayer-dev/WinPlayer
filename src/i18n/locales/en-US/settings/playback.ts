/** 设置 › 播放。分组与 `views/settings/playback/` 下的各段一一对应。 */
export default {
  /** 分组：来源偏好 */
  source: {
    section: "Source preferences",
    track: {
      title: "Track information source",
      description: "Results from this plugin are prioritized in aggregated search",
    },
    play: {
      title: "Playback source",
      description: "Search this plugin again for a track's direct playback link. Falls back to the track's original source if unavailable",
    },
    lyrics: {
      title: "Lyrics source",
      description: "Search this plugin again for track lyrics. Falls back to the track's original source if unavailable",
    },
    avatar: {
      title: "Avatar source",
      description: "Prefer this plugin when retrieving the top-right profile avatar; try other plugins if unavailable",
    },
    searchFormat: {
      title: "Search format",
      description:
        "Keyword template for searching tracks again in playback and lyrics sources. Supports {歌曲名}, {歌手名}, {专辑名} and {别名}. Leave blank to use the default \"{placeholder}\".",
    },
    options: {
      default: "Default",
    },
  },

  /** 分组：无缝播放 */
  gapless: {
    section: "Seamless playback",
    crossfade: {
      title: "Crossfade",
      description: "Fade out and fade in during the last 6 seconds before an automatic track transition. Does not apply when changing tracks manually",
    },
    gapless: {
      title: "Gapless",
      description: "Always on: with crossfade disabled, seamlessly transition to the next track without a gap",
      mobileDescription: "Automatic track changes are gapless on mobile. Mixing transitions are not supported",
    },
  },

  /** 分组：桌面歌词（桌面端专属） */
  desktopLyrics: {
    section: "Desktop lyrics",
    enabled: {
      title: "Show desktop lyrics",
      description: "Show an always-on-top lyrics window that can be dragged anywhere. Its position is remembered and it doesn't occupy the taskbar",
    },
    style: {
      title: "Appearance",
      description: "Plain text uses outlines and shadows for readability over bright wallpapers; the track card shows track information over blurred artwork",
      options: {
        plain: "Plain text",
        card: "Track card",
      },
    },
    fontSize: {
      title: "Font size",
      description: "Font size of the active line. Adjacent lines are proportionally smaller",
    },
    lock: {
      title: "Lock (click-through)",
      description: "When locked, clicks pass through to the window underneath. To unlock, return here or use More in the playback bar",
    },
  },

  /** 分组：输出设备（仅桌面端） */
  output: {
    section: "Output device",
    device: {
      title: "Audio output",
      description: "Choose an audio output device. Playback continues on the new device immediately. Click Refresh after connecting a device",
    },
    options: {
      systemDefault: "System default",
    },
    actions: {
      refreshing: "Refreshing…",
    },
  },

  /** 分组：音效（10 段均衡器） */
  equalizer: {
    section: "Audio effects",
    enabled: {
      title: "Equalizer",
      description: "10-band equalizer (31 Hz–16 kHz) adjusts tone in real time. Disable for unmodified output",
    },
    preset: {
      title: "Preset",
      description: "Quickly apply common sound profiles. Adjusting a slider changes the preset to Custom",
    },
    options: {
      custom: "Custom",
    },
  },
};
