/**
 * 设置页**搜索索引**的摘要文案。
 *
 * 与各面板卡片里的 `description` 不是同一句话：卡片描述讲「这个开关做什么」，
 * 这里讲「你这个搜索词为什么命中它」，所以更富关键词（同义词、别名、使用场景）。
 * 分开是**有意为之**——合并会让搜索命中率下降，或者让卡片描述变得又长又像说明书。
 *
 * key 结构：`<分类>.<条目 id 去掉分类段后转小驼峰>`，由
 * `scripts/i18n-settings-index-keys.mjs` 生成，条目 id 改名时记得同步。
 */
export default {
  general: {
    privacyDemoMode: "For screen recordings and screenshots: display all playback sources as Online Music and hide playlists and platform playlist shortcuts in the sidebar and My Music",
    updateAutoCheck: "Check silently for new versions at startup and notify when available; manual updates still work from the About page when disabled",
    updateFrequency: "Every startup checks when opening, Every 24 hours checks daily, and Manual only checks from the About page",
  },
  shortcut: {
  },
  appearance: {
    layoutSongList: "Mobile layout for playlists, albums, artists, liked and offline music. Cloud uses artwork-based gradient headers and white rounded panels",
    lyricsPreview: "Lyrics preview for mobile fullscreen and desktop Now Playing. Adjust any option below to see changes immediately",
    lyricsFontSize: "Font size of fullscreen lyrics. The active line follows the scale factor",
    lyricsAlign: "Center or left-aligned lyrics. Short lines suit centered alignment and long lines or rap suit left alignment",
    lyricsPosition: "Position the active lyrics line at the top, center or bottom of the playback page. Bottom is useful for reviewing previous lines",
    lyricsScroll: "Speed of lyric line movement and easing of scaling, bolding and fading. Higher speeds create snappier transitions",
    lyricsFont: "Lyrics font family: follow app, sans serif, serif, rounded, Kai style, monospace or a custom installed font name",
    lyricsWeight: "Base font weight for all lyric lines: thin, regular, medium, semibold or bold",
    lyricsActiveBold: "Emphasize the current lyric line with heavier font weight",
    lyricsEnlarge: "Disable to keep lyric lines the same size and distinguish the active one by brightness",
    lyricsScale: "Relative size of the active line compared with normal lines; 100% means no enlargement",
    lyricsBlur: "Blur lines farther from the active lyric to simulate visual focus; brightness still varies when disabled",
    lyricsBlurStrength: "Intensity of inactive lyric blur. Higher settings make only the active line sharp",
    lyricsDim: "Opacity of the line next to the active lyric. Farther lines fade proportionally",
    lyricsGap: "Vertical spacing between lyrics. Larger spacing improves readability but shows fewer lines at once",
    lyricsTranslation: "Display translations in smaller text under the original lyrics when available",
    lyricsGlow: "Add a soft shadow to active lyrics for readability over bright artwork. Set to 0 to remove",
    lyricsMask: "Fade lyrics at the top and bottom edges. Disable for sharp clipping",
    lyricsReset: "Restore default lyric appearance without affecting source or time offset",
  },
  playback: {
    sourceSearchFormat: "Keyword template for searching playback and lyric sources again; supports {歌曲名}, {歌手名}, {专辑名}, {别名}",
    gaplessGapless: "Automatically play the next track without a gap when crossfade is disabled",
  },
  plugins: {
    marketMirror: "Speed up GitHub downloads (plugin installation, marketplace index, images), e.g. https://ghproxy.net/",
    marketSources: "Each source is a JSON index URL; the marketplace aggregates all source listings",
  },
  data: {
    cachePolicy: "Choose cached contents (page data or artwork); disabling a type clears its cache immediately",
    cacheClear: "Clear artwork and page data caches; download again on the next visit",
    downloadDir: "Directory for downloaded audio and lyrics; changing it does not affect existing files",
    downloadTemplate: "Use variables in file names; / creates subdirectories (e.g. {artist}/{album}/{name}); invalid characters are removed",
    downloadTags: "Embed title, artist, album, artwork and lyrics in downloaded audio and save a matching .lrc",
    downloadOffline: "View downloaded offline library, export files or open their folder",
    backupExport: "Export settings, playlists, liked music, offline index and playback queue as JSON",
    backupCredentials: "Include plugin cookies or tokens in the backup. Backups are plaintext JSON; disable before sharing",
    backupImport: "Merge playlists by name and deduplicate tracks without deleting existing content or adding duplicates on reimport",
    cloudServer: "Enter the address of your self-hosted server (after Docker deployment, http://IP:3456). Stored locally; changing servers requires signing in again",
    cloudAccount: "Sync liked songs, playlists, playback history and custom track data across devices signed in to the same account",
    cloudLibrary: "Upload local files to the cloud library, see storage usage and uploaded track count",
    cloudSync: "Sync liked songs, playlists (including order), playback history and custom song information",
  },
  experimental: {
    autoPlaylistEnabled: "Add a song after it naturally finishes according to the rules below; manual track changes are excluded",
    autoPlaylistGroups: "Choose a playlist for each language or genre. Select Do not auto-add to skip a category",
    autoPlaylistKeywords: "Extend the built-in keyword list: match substrings in track titles, artists and albums to send matching tracks only to the Vocaloid playlist",
    autoPlaylistReset: "Clear processing history without changing playlist contents; future finished tracks will be classified again",
  },
  about: {
    updateCheck: "Manually check for new versions or download from the Releases page",
    noticesThirdParty: "License information and full notices for main dependencies Tauri and Vue",
  },
};
