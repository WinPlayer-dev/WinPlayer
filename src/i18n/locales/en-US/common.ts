/**
 * 通用词条：按钮动词、状态词、单位、时间。
 *
 * 这里是**全站共享**的词汇表，各域迁移时优先复用，别在域文件里另造一份
 * （同一个「删除」出现两种写法会让界面看着像两个人做的）。
 *
 * 命名规范（详见 `docs/I18N.md`）：
 * - 动词短语用祈使或名词短语，不带句号
 * - 带参数的词条用 `{name}` 占位，参数名写全（`{count}` 而不是 `{n}`）
 * - 不写「请点击…」这类客套话，按钮就叫「删除」
 */
export default {
  /** 动作：按钮 / 菜单项 */
  action: {
    confirm: "OK",
    cancel: "Cancel",
    close: "Close",
    save: "Save",
    add: "Add",
    delete: "Delete",
    remove: "Remove",
    clear: "Clear",
    reset: "Reset",
    retry: "Retry",
    refresh: "Refresh",
    import: "Import",
    export: "Export",
    open: "Open",
    play: "Play",
    pause: "Pause",
    next: "Next track",
    previous: "Previous track",
    shuffle: "Shuffle",
    more: "More",
    collapse: "Collapse",
    rename: "Rename",
    back: "Back",
    done: "Done",
    skip: "Skip",
    continue: "Continue",
    search: "Search",
    sort: "Sort",
    restoreDefault: "Restore defaults",
  },

  /** 状态：标签、空态、进度 */
  state: {
    loading: "Loading…",
    processing: "Processing…",
    none: "None",
    unknown: "Unknown",
    unknownArtist: "Unknown artist",
    unknownAlbum: "Unknown album",
    ready: "Ready",
    failed: "Failed",
    warning: "Warning",
    all: "All",
    completed: "Completed",
    downloaded: "Downloaded",
  },

  /** 单位与量词 */
  unit: {
    minute: "{count} min",
    track: { one: "{count} track", other: "{count} tracks" },
    album: { one: "{count} album", other: "{count} albums" },
    artist: { one: "{count} artist", other: "{count} artists" },
  },

  /** 相对时间：列表里的「刚刚 / 3 分钟前」 */
  time: {
  },

  /** 通用提示 */
  hint: {
    noResult: "No matching results",
    copyFailed: "Couldn't copy",
    /** 安卓：再按一次返回键才退出 */
    androidExitHint: "Press Back again to exit",
    /** 初始化部分失败：仍放行首屏，但要告诉用户数据可能不全 */
    initPartialFailed: "Initialization was incomplete. Some data may be unavailable",
  },

  /** 输入校验 / 表单 */
  form: {
  },

  /** 播放器与列表里的通用列名 */
  column: {
    title: "Title",
    artist: "Artist",
    album: "Album",
    duration: "Duration",
    source: "Source",
    addedAt: "Date added",
  },
};
