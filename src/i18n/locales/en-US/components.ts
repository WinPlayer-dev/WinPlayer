/**
 * 公共组件词条（`src/components/common/`）。
 *
 * 这里放**组件自述**的句子：对话框标题、空态说明、右键菜单的分组标题等。
 * 单个名词（「删除」「取消」）一律复用 `common.*`，别在这里再造一份。
 */
export default {
  /** 通用对话框（自动更新） */
  dialog: {
    updatePrompt: "New version available",
    updatePromptPrerelease: "New preview version available",
    downloadAndInstall: "Download and install",
    ignoreVersion: "Ignore this version",
    later: "Later",
    prerelease: "Preview",
    updateNotesMissing: "No release notes available",
    updateDevHint: "Installation is disabled in development mode",
    updateDownloading: "Downloading update",
    updateInstalling: "Installing update",
    updateReady: "Update ready",
    updateInstallingHint: "The installer has started. The app will close automatically to finish updating…",
    updateReadyHint: "The update is ready.",
    updateDownloadedSize: "Downloaded {size}",
    cancelDownload: "Cancel download",
    continueInBackground: "Continue in background",
  },

  /** 歌曲列表 */
  songTable: {
    columnArtist: "Artist",
    columnPlayCount: "Plays",
    dragHandle: "Drag to reorder",
    downloadedToLocal: "Downloaded locally",
    viewArtist: "View artist “{name}”",
    viewAlbum: "View album “{name}”",
    copyTrackNameLabel: "Track title",
    copyTrackAliasLabel: "Track alias",
  },

  /** 右键菜单项（曲目 / 歌单卡片共用同一套动作名） */
  contextMenu: {
    addToPlaylist: "Add to playlist",
    addToQueue: "Add to queue",
    like: "Like",
    unlike: "Unlike",
    downloadToLocal: "Download locally",
    uploadToCloud: "Upload to Tongpin server",
    editTrackMeta: "Edit track info",
    copyTrackName: "Copy track title",
    copyTrackAlias: "Copy track alias",
    copyToLocal: "Copy to local library",
    copyPlaylistName: "Copy playlist name",
  },

  /** 自定义歌曲信息编辑框 */
  trackMeta: {
    unknownArtist: "Unknown artist",
    titleEdit: "Customize track info",
    titleSelectTemplate: "Select a template track",
    titleSearchArtist: "Search artists",
    titleSearchCover: "Search cover art",
    saved: "Track info updated",
    restored: "Original info restored",
    saveFailed: "Couldn't save: {error}",
    restoreFailed: "Couldn't restore: {error}",
    restoreOriginal: "Restore original",
    coverSaved: "Cover art saved locally",
    coverUrlFallback: "Cover download failed. Using its URL instead: {error}",
    coverImported: "Cover art imported",
    coverImportFailed: "Couldn't import cover art: {error}",
    templateApplied: "Template applied. Review it and select Save.",
    noCover: "This track has no cover art",
    pickCoverTitle: "Select cover image",
    pickCoverFilter: "Images",
    noSearchSource: "No available search sources. Install one in Music Sources first.",
    noSearchResult: "No results. Try another keyword.",
    searchFailed: "Search failed: {error}",
    coverPreview: "Cover preview",
    localImage: "Local image",
    searchCover: "Search cover art",
    coverUrlPlaceholder: "Paste an image URL and press Enter",
    nameLabel: "Track title",
    artistsHint: "Separate multiple artists with “ / ”",
    artistLinkNote: "Artist profile linked. Select the artist name after saving to open it.",
    albumPlaceholder: "This single has no album",
    albumLinkNote: "Album page linked. Select the album name after saving to open it.",
    useTemplate: "Use track as template",
    templateHint: "Apply the title, artist, album and cover all at once",
    artistKeywordPlaceholder: "Artist name",
    keywordPlaceholder: "Track / artist",
    searching: "Searching",
    searchInProgress: "Searching…",
    artistSearchHint: "Enter an artist name and select one with a profile",
    templateSearchHint: "Find a track and use its info as a template",
  },

  /** 歌单导入对话框 */
  playlistImport: {
    title: "Import playlist",
    hint: "Supports WinPlayer playlists (.json) and standard playlists (.m3u / .m3u8). Duplicate tracks are skipped; tracks missing source info are searched again across plugins.",
    fileEmpty: "No tracks found in the file",
    nameRequired: "Playlist name is required",
    reading: "Reading…",
    pickFile: "Choose a playlist file…",
    formatJson: "WinPlayer playlist",
    formatM3u: "M3U playlist",
    needsResolve: "Tracks to search again: {count}",
    newPlaylist: "New playlist",
    namePlaceholder: "Playlist name",
    searching: "Searching for tracks again… {percent}%",
    reselect: "Choose another file",
    importing: "Importing…",
    summaryAdded: "Added: {count}",
    summaryDuplicated: "Duplicates skipped: {count}",
    summaryResolved: "Found again: {count}",
    summaryUnresolved: "Not found: {count}",
    summaryToNew: "Imported into a new playlist",
    summaryToExisting: "Merged into playlist",
  },

  /** 「添加到歌单」选择器 */
  trackPicker: {
    title: "Add to playlist",
    localPlaylist: "Local playlist",
    trackCountLocal: "Tracks: {count} · Local",
    loading: "Loading platform playlists…",
    added: "Added to “{name}”",
  },

  /** 空态与占位词 */
  empty: {
    noSongs: "No tracks yet",
    untitled: "Untitled",
    noPlaylists: "No playlists available",
  },

  /** 媒体卡片（歌单 / 专辑 / 歌手） */
  mediaCard: {
    localSource: "Local",
    copyingToLocal: "Copying “{name}” to local library…",
    noTracksToCopy: "No tracks to copy in this playlist",
    copiedToLocal: "Copied {count} tracks to local playlist “{name}”",
    copyPlaylistNameLabel: "Playlist name",
  },

  /** 睡眠定时器 */
  sleepTimer: {
    invalidMinutes: "Enter a number of minutes greater than 0",
    invalidClock: "Use time format 23:30",
    stopsInMinutes: "Playback will stop in {count} min",
    stopsAt: "Playback will stop at {time}",
    stopsAtTomorrow: "Playback will stop tomorrow at {time}",
    afterTrackToast: "Stop playback after the current track",
    canceled: "Sleep timer canceled",
    activeAfterTrack: "Stop after the current track",
    remaining: "Stops in {time}",
    minutesPlaceholder: "Minutes",
    stopAfterMinutes: "Stop after minutes",
    stopAtClock: "Stop at a time",
    pastTimeHint: "That time has passed today. Playback will stop tomorrow.",
    clockHint: "24-hour format, e.g. 23:30",
    afterTrack: "Stop after the current track",
    cancelTimer: "Cancel timer",
  },

  /** 曲目列表工具条 */
  trackToolbar: {
    searchPlaceholder: "Search tracks / artists / albums in this list",
    clearSearch: "Clear search",
    ascendingHint: "{label}: ascending (click for descending)",
    descendingHint: "{label}: descending (click for ascending)",
  },

  /** 桌面歌词窗口 */
  desktopLyrics: {
    unlockTitle: "Unlock (restore mouse input)",
    unlock: "Unlock",
    lockTitle: "Lock: mouse clicks pass through to the window below (unlock in main window)",
    lock: "Lock",
    closeTitle: "Close desktop lyrics",
  },
};
