/**
 * 音乐云词条：登录、上传、同步、服务器配置。
 *
 * 服务端（WinPlayer-Server）返回的错误消息是中文原文，客户端**原样展示**，
 * 不在本文件里翻译——除非前端把错误码映射成了自己的文案。
 */
export default {
  session: {
    /** 服务器地址为空 */
    missingUrl: "Enter a server address first",
    notConfigured: "Server address not configured",
    notLoggedIn: "Not signed in to the Tongpin server",
    /** 上传等入口发现未登录时的提示 */
    loginFirst: "Sign in under Settings → Sync first",
    /** 刷新曲库时 token 失效 */
    expired: "Your Tongpin server session has expired. Sign in again",
    /** 曲库面板里的状态文案（比 notLoggedIn 更短） */
    notLoggedInShort: "Not signed in to the Tongpin server",
  },

  upload: {
    inFlight: "This track is already uploading",
    noDirectUrl: "This source didn't return a usable direct link",
    /** `{track}` 为歌名 */
    uploading: "Uploading “{track}”…",
    duplicate: "“{track}” is already on the Tongpin server (identical content, no extra space used)",
    done: "Uploaded “{track}” to the Tongpin server",
    failed: "Upload failed: {error}",
  },

  sync: {},

  server: {
    /** 服务器自己没报名字时的兜底显示名（也用作曲库的文件夹名） */
    defaultName: "Tongpin Server",
  },
};
