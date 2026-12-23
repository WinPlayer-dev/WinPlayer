/** 设置 › 实验性。默认关闭的功能，文案里要讲清楚「为什么要谨慎」。 */
export default {
  /** 面板顶部说明 */
  note: "These features are still in development. Their interfaces and behavior may change between versions. Switching them off only hides their entry points; existing data is preserved.",

  /** 分组：录音棚 */
  studio: {
    section: "Recording studio",
    enabled: {
      title: "Show recording studio",
      description:
        "Enable to show Recording Studio in the sidebar and More menu. Record vocals over the current track's backing track and mix them. Disable to hide the entry without deleting recordings",
    },
  },

  /** 分组：听完自动加歌单 */
  autoPlaylist: {
    section: "Auto-add to playlist after listening",
    enabled: {
      title: "Organize tracks after natural playback ends",
      description:
        "When a song finishes naturally, add it to a local playlist according to the rules below. Manual track changes are excluded. Each track is processed only once",
    },
    mode: {
      title: "Add method",
      description: "A fixed playlist collects all finished tracks in one place. Auto-categorization identifies language and genre based on lyrics and artist",
    },
    target: {
      title: "Target playlist",
      description: "Add all finished tracks to this playlist. Choose from local playlists or personal playlists on signed-in platforms",
    },
    groups: {
      title: "Category playlists",
      description:
        "Choose one local or personal platform playlist for each language or genre. Select Do not auto-add to skip a category. Tracks identified as Vocaloid go only to their genre playlist, not language playlists. Without lyrics, classification uses title, artist and album. Platform playlists accept tracks only from the same source",
      language: "Language",
      type: "Genre",
    },
    keywords: {
      title: "Custom Vocaloid keywords",
      description:
        "Add to the built-in list. Case-insensitive substring matches in the track title, artist or album send the track only to the Vocaloid playlist. Separate keywords with commas, enumeration commas or newlines. Changes save automatically",
      placeholder: "e.g. Fukase, v flower, Stardust Infinity",
      saved: "Saved {count} custom keywords",
      tip: "(Used alongside built-in keywords)",
    },
    reset: {
      title: "Processed tracks",
      description: "Total: {count} tracks. Clearing the record leaves playlists unchanged and lets future finished tracks be evaluated again",
      action: "Clear record",
      done: "Auto-playlist processing record cleared",
    },
    options: {
      mode: {
        fixed: "Add to a specific playlist",
        auto: "Auto-categorize by language and genre",
      },
      noPlaylist: "Do not auto-add",
      /** 语种标签 */
      languages: {
        english: "English",
        chinese: "Chinese",
        japanese: "Japanese",
        korean: "Korean",
        other: "Other",
      },
      remotePlaylist: "Platform playlist",
      deletedPlaylist: "Deleted playlist",
    },
    /** 已保存但当前拉不到的目标歌单 */
    unavailable: "{name} (unavailable)",
    loading: "Loading platform playlists…",
    empty: "No playlists available. Create a local playlist in My Music → Playlists, or sign in to a platform account through its plugin.",
    loadFailed: "Failed to load playlists from {sources}. Reopen this page later to retry",
    platformLoadFailed: "Failed to load platform playlists: {message}",
    /** 多个来源名的连接符 */
    listSeparator: ", ",
  },
};
