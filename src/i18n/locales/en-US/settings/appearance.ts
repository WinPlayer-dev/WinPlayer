/**
 * 设置 › 外观。分组与 `views/settings/appearance/` 下的各段一一对应。
 *
 * 歌词样式的每一项（字号、对齐、缓动…）都有「名称 + 选项标签 + 说明」三件套，
 * 放在 `lyrics.*` 里；预览区的示例文本也在这里（预览要能看见长句折行效果）。
 *
 * 约定：分组名固定 `section`，卡片一律 `title` + `description`，
 * 下拉 / 分段按钮的选项标签放 `options` 子组。
 */
export default {
  /** 分组：配色与材质 */
  colors: {
    section: "Colors and materials",
    scheme: {
      title: "Color mode",
      description: "Choose light or dark appearance. Follows the system by default",
      options: {
        system: "System default",
        light: "Light",
        dark: "Dark",
      },
    },
    material: {
      title: "Window material",
      description: "Use system Mica or Acrylic for the window background. Disable to use a solid color",
      options: {
        mica: "Mica (recommended)",
        acrylic: "Acrylic",
      },
    },
    coverAccent: {
      title: "Artwork-based accent color",
      description: "Extract the dominant color from the current artwork for buttons and progress bars",
    },
    coverNatural: {
      title: "Keep original artwork aspect ratio",
      description:
        "Show artwork at its natural aspect ratio instead of cropping it to a square. The card remains square, with blurred artwork filling the gaps",
      previewNatural: "Show full 16:9 artwork",
      previewSquare: "Crop to a 1:1 square",
    },
  },

  /** 分组：主题 */
  theme: {
    section: "Themes",
    current: {
      title: "Current theme",
      description: "Themes can change colors, corners, backgrounds and even replace components such as the title bar or playback bar. Changes apply immediately",
      /** 内置外观在下拉里的名字，也是「是否切回内置」的判定值 */
      defaultOption: "Default (WinUI)",
    },
    detail: {
      noDescription: "No description provided",
      author: "Author",
      layout: "Custom layout",
      control: "Custom controls",
      fallback: "Fallback active",
    },
    actions: {
      browseMarket: "Browse theme marketplace",
      openMarket: "Open theme marketplace",
    },
    empty: {
      title: "No theme applied",
      description: "The built-in WinUI appearance is active. Install a theme from the marketplace or import a .zip theme package.",
    },
    /** 首次启用含可执行组件的主题前的信任提示 */
    trust: {
      title: "This theme contains executable code",
      confirm: "Enable anyway",
      hint: "This theme overrides built-in UI components (Vue single-file components). Once enabled, its code runs with full access to the main interface and can read your library, settings and sign-in credentials. Only enable themes from trusted sources.",
    },
  },

  /** 分组：布局（仅手机端） */
  layout: {
    section: "Layout",
    songList: {
      title: "Track list layout",
      description:
        "Choose the mobile layout for playlists, albums, artists, favorites and local music. Changes apply immediately and don't affect desktop",
    },
    options: {
      default: {
        name: "Default",
        hint: "Centered artwork and title with a flat track list",
      },
      cloud: {
        name: "Cloud",
        hint: "Gradient header based on artwork, with the list in a rounded white panel",
      },
    },
    /** 预留的空位卡片 */
    placeholder: {
      name: "Coming soon",
      hint: "More layouts will appear here",
    },
  },

  /** 分组：歌词样式 */
  lyrics: {
    section: "Lyrics style",
    preview: {
      title: "Live preview",
      description:
        "Preview lyrics on the immersive Now Playing page. Mobile fullscreen and desktop Now Playing share this appearance (desktop text is scaled by {scale}×). Adjust any option below to see the result immediately",
      /** 示例歌词：故意留一句长句与两句带翻译，能看出折行、对齐与副行效果 */
      lines: {
        first: "The sound of falling rain",
        second: "Turns the whole city a hazy shade of blue",
        third: "I stood outside the convenience store for hours",
        fourth: "Waiting for a goodnight that will never come",
        fifth: "Before the rain stops",
      },
      translations: {
        second: "The rain dissolves the city into blue",
        third: "I waited outside the store",
        fifth: "Before the rain stops",
      },
    },
    fontSize: {
      title: "Lyrics font size",
      description: "Font size for normal lines. The active line can be enlarged using the scale below",
    },
    align: {
      title: "Alignment",
      description: "Center alignment suits short lines, while left alignment suits long lines and rap. Translations follow the same alignment",
      options: {
        center: "Center",
        left: "Left",
      },
    },
    anchor: {
      title: "Active line position",
      options: {
        top: "Top",
        center: "Center",
        bottom: "Bottom",
      },
      hints: {
        top: "Keep the active line near the top, leaving more room to preview upcoming lyrics for singing along",
        center: "Keep the active line centered with equal space above and below for comfortable reading",
        bottom: "Keep the active line near the bottom so you can revisit lyrics you have just heard",
      },
    },
    scroll: {
      title: "Lyrics scrolling",
      description:
        "Control how quickly lines scroll and how scaling, bolding and fading transitions feel. Higher speeds make transitions snappier",
      easingLabel: "Easing curve",
      easingOptions: {
        out: "Ease out",
        inout: "Ease in-out",
      },
      easingHints: {
        out: "Starts fast and slows at the end for responsive sing-along timing",
        inout: "Starts and ends slowly, with a faster middle. Suits slow songs and longer lines",
      },
    },
    font: {
      title: "Lyrics font",
      /** 前半句是所选预设的说明，运行时插值 */
      description: "{hint}; affects only lyrics, not the interface font",
      placeholder: '如 "Noto Serif SC" 或 "HarmonyOS Sans SC"',
      options: {
        default: {
          label: "Follow app",
          hint: "Uses the same font as the interface for reliable rendering",
        },
        sans: {
          label: "Sans serif",
          hint: "Clean and modern fonts such as Source Han Sans or HarmonyOS Sans",
        },
        serif: {
          label: "Serif",
          hint: "Songti or Noto Serif, suitable for ballads and older songs",
        },
        round: {
          label: "Rounded",
          hint: "Soft, rounded letters. Falls back to sans serif if unavailable",
        },
        kai: {
          label: "Kai style",
          hint: "Handwritten appearance. Falls back to Songti if unavailable",
        },
        mono: {
          label: "Monospace",
          hint: "Consistent spacing for numbers and Latin letters, suitable for electronic music and rap",
        },
        custom: {
          label: "Custom",
          hint: "Enter the name of a font installed on your system",
        },
      },
    },
    weight: {
      title: "Font weight",
      description: "Base weight for all lyric lines. Uses the closest available system weight (thin, regular, medium, semibold or bold)",
      options: {
        thin: "Thin",
        normal: "Regular",
        medium: "Medium",
        semibold: "Semibold",
        bold: "Bold",
      },
    },
    activeBold: {
      title: "Bold active line",
      description: "Emphasize the currently playing line with a heavier font (at least 300 weight units above normal)",
    },
    enlarge: {
      title: "Enlarge active line",
      description: "Disable to keep all lines the same size and distinguish the active line by brightness alone",
    },
    scale: {
      title: "Scale factor",
      description: "Size of the active line relative to normal lines; 100% means no enlargement",
    },
    blur: {
      title: "Blur inactive lines",
      description: "Lines farther from the active line become blurrier to simulate visual focus. Brightness still varies when disabled",
    },
    blurStrength: {
      title: "Blur intensity",
      description: "1× is the default. Higher values create a strong focus effect where only the current line stays sharp",
    },
    dim: {
      title: "Inactive line brightness",
      description: "Opacity of the line next to the active line. More distant lines fade proportionally. Lower values create stronger focus",
    },
    lineGap: {
      title: "Line spacing",
      description: "Vertical space around each lyric line. Larger spacing shows fewer lines at a time but gives each line room to breathe",
    },
    translation: {
      title: "Show translations",
      description: "Show translations in smaller text beneath the original lyrics when available. Disable to show only original lyrics",
    },
    glow: {
      title: "Active line shadow",
      description: "Give the active line a soft shadow to improve readability over bright artwork. Set to 0 to disable",
    },
    maskFade: {
      title: "Fade top and bottom edges",
      description: "Fade lyrics at the top and bottom of the lyrics area. Disable for sharply clipped edges",
    },
    reset: {
      title: "Restore defaults",
      description: "Restore all options above to the default appearance without affecting lyric sources, offsets or other settings",
    },
  },

  /** 分组：字体（界面全局字体） */
  font: {
    section: "Font",
    global: {
      title: "Global font",
      description:
        "Enter a CSS font-family value, including fallback fonts if desired. Leave blank to restore the default. Preview updates as you type",
      placeholder: '如 Microsoft YaHei 或 "HarmonyOS Sans SC", sans-serif',
    },
  },

  /** 分组：动效 */
  motion: {
    section: "Animations",
    spring: {
      title: "Spring animations",
      description:
        "Use spring easing for buttons, cards, overlays and page transitions. Disable to return to standard WinUI easing",
    },
    strength: {
      title: "Bounce intensity",
      description: "Control how far animations overshoot before settling. Higher values produce a larger bounce. Try the preview below",
      /** 滑杆当前档位的中文手感描述 */
      options: {
        subtle: "Subtle",
        medium: "Moderate",
        strong: "Strong",
        extreme: "Extra bouncy",
      },
    },
    demo: {
      replay: "Click to replay",
      disabledHint: "Enable spring animations to preview",
    },
  },
};
