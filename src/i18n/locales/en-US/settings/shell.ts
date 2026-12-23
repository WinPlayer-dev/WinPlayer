/**
 * 设置页外壳：分类导航名、移动端副标题、搜索框与空态。
 *
 * 分类的 `key` / `icon` / 深链别名是**代码**，在 `views/settings/categories.ts`；
 * 这里只有显示文案。
 */
export default {
  category: {
    general: "General",
    shortcut: "Shortcuts",
    appearance: "Appearance",
    playback: "Playback",
    plugins: "Plugins",
    data: "Data",
    experimental: "Experimental",
    about: "About",
  },

  categorySubtitle: {
    general: "Startup, window, privacy, updates",
    shortcut: "In-app and global hotkeys",
    appearance: "Colors, materials, themes, fonts",
    playback: "Sources, lyrics, output, audio effects",
    plugins: "Marketplace sources and download mirrors",
    data: "Storage, downloads, backup, sync",
    experimental: "Recording studio, auto-playlists",
    about: "Version, updates and acknowledgments",
  },

  shell: {
    /** 页面大标题 */
    title: "Settings",
    /** 设置搜索框与结果下拉 */
    search: {
      label: "Search settings",
      shortcut: "Search settings (Ctrl+F)",
      placeholder: "Search settings, e.g. tray or lyrics font size",
      empty: "No matching settings. Try different words, such as tray, cache, lyrics or equalizer.",
    },
    /** 桌面端左侧分类导航的无障碍标签 */
    navLabel: "Settings categories",
    /** 移动端分类按钮的无障碍标签 */
    categorySwitch: "Switch settings category",
    /** 分类内分组 chips 的无障碍标签 */
    sectionNavLabel: "Sections on this page",
    /** `?focus=` 指向当前平台不存在的设置项时的提示 */
    focusUnavailable: "This setting is unavailable on the current platform. Jumped to the top of the category",
    /** 移动端底部选择分类的面板 */
    categoryPicker: {
      title: "Choose a settings category",
    },
  },
};
