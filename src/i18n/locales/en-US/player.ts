/**
 * 播放器词条：播放条、队列、正在播放页、歌词、音质、播放模式。
 *
 * 歌词相关的词条只放**界面文案**；歌词内容本身来自音源，不翻译。
 */
export default {
  bar: {
    /** 睡眠定时器到点后的提示 */
    sleepStopped: "The sleep timer stopped playback",
  },

  queue: {
    /** `{count}` 为本次实际加入的曲目数 */
    added: "Added to queue: {count}",
    alreadyInQueue: "Track already in the queue",
  },

  nowPlaying: {},

  lyrics: {
    loading: "Loading lyrics…",
    empty: "No lyrics available",
  },

  quality: {},

  /** 播放模式名（`types/player.ts` 的 PLAY_MODE_LABEL） */
  mode: {
    sequential: "Sequential",
    loopAll: "Repeat all",
    loopOne: "Repeat one",
    shuffle: "Shuffle",
  },

  /** 均衡器预设名（`constants/eqPresets.ts`） */
  eqPreset: {
    flat: "Flat",
    pop: "Pop",
    rock: "Rock",
    classical: "Classical",
    jazz: "Jazz",
    electronic: "Electronic",
    vocal: "Vocals",
    bass: "Bass boost",
  },
};
