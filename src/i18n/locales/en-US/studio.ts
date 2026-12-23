/**
 * 录音棚词条：录音、回放、导出。
 *
 * 「开始 / 结束 / 处理中」这类通用动词走 `common.*`；这里只放录音棚特有的
 * 麦克风、试音、混音术语。
 */
export default {
  /** 页面头部与作品列表 */
  page: {
    title: "Studio",
    experimental: " (Experimental)",
    mobileTitle: "Studio (Experimental)",
    subtitle: "Sing along to your current track and mix your recording into a single audio track",
    recordings: "My Recordings",
    recordingsCount: "Recordings: {count}",
    empty: "No recordings yet. Choose a song and select the button above to start singing.",
  },

  /** 麦克风、试音与录音状态 */
  record: {
    microphone: "Microphone",
    inputLevel: "Input level",
    probe: "Test microphone",
    probing: "Testing…",
    probeBusy: "Listening. Say something into the microphone…",
    probeNoSound: "No sound received. Microphone permission may be disabled or the wrong device selected.",
    probeWeak: "Sound detected but quiet (peak {db}). Try moving closer to the microphone.",
    probeOk: "Microphone working (peak {db})",
    silent: "Mute",
    monitor: "Headphone monitoring",
    monitorHint: "Wear headphones before enabling this to avoid feedback",
    monitorVolume: "Monitor volume",
    openSystemSettings: "Open system settings",
    startHint: "Click to start recording",
    stopWithTime: "Finish and mix · {time}",
    liveWithTime: "Recording · {time}",
    savedWithDuration: "Recording saved · {time}",
    untitled: "Untitled recording",
    acapella: "A cappella",
    acapellaRecording: "A cappella recording",
    deleted: "Recording deleted",
    noVocalTag: "Instrumental backing",
    playbackBlocked: "Playing a recording · Choose another song before recording",
    playbackBlockedShort: "Can't use a recording as backing track",
  },

  /** 作品回放 */
  playback: {
    noTrack: "No backing track selected",
    pickHint: "Choose a song in the player to use it here.",
  },

  /** 混音与文件操作 */
  export: {
    open: "Mix",
    dialogTitle: "Adjust mix",
    regenerate: "Regenerate",
    hint: "Vocals and backing are aligned automatically using recording timestamps. Adjust alignment if vocals sound early or late.",
    offset: "Alignment offset",
    voice: "Vocals",
    song: "Backing track",
    reveal: "Show in folder",
    deleteTitle: "Delete recording",
    deleteConfirm: "Delete “{name}”? This can't be undone.",
    deleteFallbackName: "this recording",
    updated: "Mix updated",
  },

  /** 录音相关的错误提示 */
  error: {
    noSound: "No microphone sound received. Check system microphone permissions or select another input device.",
    playbackAsBacking: "Playing a finished recording. Choose another song to record.",
    appOnly: "Recording is available only within the app",
  },
};
