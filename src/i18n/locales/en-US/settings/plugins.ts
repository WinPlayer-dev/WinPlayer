/** 设置 › 插件：市场源与下载镜像。 */
export default {
  market: {
    section: "Plugin marketplace",

    /** 卡片：GitHub 镜像源 */
    mirror: {
      title: "GitHub mirror",
      description:
        "Speed up downloads from GitHub (plugin installation, marketplace indexes and images), for example https://ghproxy.net/. Leave blank to connect directly.",
      saved: "GitHub mirror saved",
    },

    /** 卡片：市场源列表 */
    sources: {
      title: "Marketplace sources",
      description:
        "Each source is a JSON index URL (see docs/PLUGIN-DEVELOPMENT.md for its format). The marketplace combines results from all sources.",
      namePlaceholder: "Name (optional)",
      builtin: "Built-in",
    },

    errors: {
      urlRequired: "Enter the marketplace source URL",
    },
  },
};
