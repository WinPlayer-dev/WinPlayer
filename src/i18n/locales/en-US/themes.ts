/** 主题页词条：主题列表、外观包、导入导出。 */
export default {
  /** 工具栏、空态、市场源对话框 */
  page: {
    refresh: "Refresh marketplace",
    installFromFile: "Install from file",
    marketSource: "Marketplace source",
    officialSource: "Official theme marketplace",
    count: "Themes: {count}",
    applying: "Applying theme…",
    emptyInstalled: "No themes installed",
    marketLoadingIndex: "Loading marketplace index…",
    marketIndexEmpty: "Marketplace index is empty or couldn't load",
    loadFailed: "Couldn't load theme marketplace: {error}",
    sourceDialog: {
      title: "Theme marketplace source",
      namePlaceholder: "Name (optional)",
      urlRequired: "Enter a marketplace source URL",
    },
  },

  /** 分区标题 */
  tab: {
    installed: "Installed",
    market: "Theme Marketplace",
  },

  /** 主题卡片、清单校验、安装 / 应用结果 */
  theme: {
    using: "In use",
    hasComponents: "Includes components",
    unknownAuthor: "Unknown author",
    builtin: "Built-in",
    noDescription: "No description",
    styleOnly: "Styles only",
    installedHint: "Installed",
    fileDialogTitle: "Choose theme package (.zip)",
    filterName: "WinPlayer theme package",
    loadingList: "Couldn't load theme list: {error}",
    installSuccess: "Theme “{name}” installed",
    /** 内置主题的描述（`services/builtinThemes.ts` 里声明，列表页展示） */
    md3Description: "Material Design 3 theme based on MDUI: navigation rail, pill buttons, floating play button, and dynamic colors",
    installFailed: "Couldn't install theme: {error}",
    uninstalled: "Theme “{name}” uninstalled",
    uninstallFailed: "Couldn't uninstall theme: {error}",
    applied: "Applied theme “{name}”",
    applyFailed: "Couldn't apply theme: {message}",
    componentsFailed: "These components weren't applied: {components}",
    notFound: "Theme “{id}” not found. It may have been uninstalled.",
    invalidManifest: "Invalid theme manifest: {problems}",
    uninstallTitle: "Uninstall theme",
    uninstallConfirm: "Uninstalling deletes the theme files. If the theme is active, the default appearance will be restored first.",
    securityTitle: "This theme contains executable code",
    securityConfirm: "Enable anyway",
    securityBody:
      "This theme overrides built-in UI components (Vue single-file components). Once enabled, its code runs in the main UI with full privileges and can access your library, settings, and login credentials. Enable themes only from sources you trust.",
    /** 主题包清单校验（给主题作者看的报错） */
    manifest: {
      missingId: "Missing id",
      missingName: "Missing name",
      missingVersion: "Missing version (semantic versioning recommended, e.g. 1.0.0)",
      missingApiVersion: "Missing apiVersion",
      apiVersionTooHigh: "apiVersion {version} exceeds supported version {supported}; theme may not work correctly",
      invalidComponent: "components.{key} isn't an overridable component (available: {keys})",
      missingComponentFile: "Couldn't find {path} in theme package",
    },
    /** 可被主题覆盖的组件名 */
    component: {
      titleBar: "Title bar",
      sideNav: "Side navigation",
      playerBar: "Player bar",
      mediaCard: "Media card",
      emptyState: "Empty state",
      pageShell: "Page shell (background / content area)",
      button: "Button (primary / secondary)",
      iconButton: "Icon button",
      textBox: "Text box",
      comboBox: "Dropdown",
      toggleSwitch: "Toggle switch",
      slider: "Slider",
      numberBox: "Number box",
      card: "Card container (settings / content blocks)",
      background: "App background layer",
    },
    /** 主题运行时编译错误（给主题作者看的报错） */
    compile: {
      componentFailed: "Couldn't compile theme component “{component}”: {message}",
      invalidRelativePath: "Invalid relative path: {path}",
      unsupportedExport: "Theme components support only `export default` or `<script setup>`, not other export syntax",
      missingTemplate: "Missing <template>",
      noTypeScript: '主题组件暂不支持 lang="ts"（浏览器内没有类型擦除器），请改用普通 JavaScript',
      onlyVueImport: "Only .vue component imports are supported; received: {path}",
      missingDependency: "Dependency file not found: {path}",
      unparsableImport: "Couldn't parse import statement: {clause}",
      circular: "Circular dependency detected: {path}",
      moduleNotAllowed:
        "Importing module “{specifier}” isn't allowed. Themes may use only host-provided modules or .vue files in the theme package. See docs/THEME-DEVELOPMENT.md",
      generateFailed: "Couldn't generate component code: {error}",
      invalidComponentObject: "Compiled output isn't a valid component object. Is the default export missing?",
      contextNotReady: "Theme runtime context isn't initialized yet",
    },
  },

  /** 壁纸 / 环境层（本域暂无独立文案，留给主题背景设置扩展） */
  wallpaper: {},

  /** 主题操作按钮 */
  action: {
    apply: "Apply",
    install: "Install",
    installing: "Installing…",
    update: "Update",
    updating: "Updating…",
    uninstall: "Uninstall",
    homepage: "Homepage",
    source: "Source",
  },
};
