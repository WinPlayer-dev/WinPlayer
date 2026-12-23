/**
 * 首次引导词条（`views/WelcomeView.vue`）。
 *
 * 引导页是用户看到的第一个界面，文案量比一般页面大，单独成域。
 * 插件名、插件简介、市场地址属于插件作者，不在这里。
 */
export default {
  /** 第 1 步：开屏 */
  welcome: {
    lead: "Welcome to WinPlayer",
    subtitle: "A plugin-powered music player: you choose where your music comes from and how to play it.",
    start: "Get started",
    hint: "Install just one music source plugin. It takes about a minute.",
  },

  /** 第 2 步：文案骨架 */
  step: {
    badge: "Step {current} of {total}",
    sourceTitle: "Add your first music source",
    sourceDesc: "Plugins determine where your music comes from. Install a plugin that provides direct playback links to search, play, and download tracks.",
  },

  /** 内嵌插件市场 */
  plugin: {
    selectSource: "Choose a music source",
    entering: "Opening WinPlayer…",
    availableCount: "Available plugins: {count}",
    fetchingIndex: "Fetching the plugin marketplace index…",
    loadFailed: "Couldn't load the plugin marketplace: {error}",
    emptyIndex: "The marketplace index is empty. Install from a URL or local file in the Plugin Marketplace.",
    noDescription: "No description",
    installed: "Installed",
    install: "Install",
    installing: "Installing…",
    footHint: "This list comes from the plugin marketplace index. To install from a URL or local file, visit Music Sources later.",
    skipHint: "You can add or change sources in Music Sources anytime.",
  },

  /** 结束引导 */
  finish: {
    saveFailed: "Couldn't save onboarding progress. This page may appear again next time.",
  },
};
