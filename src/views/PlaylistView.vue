<script setup lang="ts">
/**
 * 歌单详情页
 *
 * 两条路径共用一套页面结构：
 * - 本地歌单：/playlist/:id        数据来自 library（SQLite）
 * - 插件歌单：/playlist/:source/:id 数据来自 plugins.getPlaylistDetail()
 */
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ContentDialog, ProgressRing, TextBox } from "@/components/winui";
import { useLibraryStore } from "@/stores/library";
import { usePlayerStore } from "@/stores/player";
import { useDownloadsStore } from "@/stores/downloads";
import { pluginDisplayName, usePluginsStore } from "@/stores/plugins";
import { toast } from "@/services/toast";
import { exportPlaylist, type PlaylistFileFormat } from "@/services/playlistIO";
import { getCachedData, setCachedData } from "@/services/cache";
import SongTable from "@/components/common/SongTable.vue";
import TrackListToolbar from "@/components/common/TrackListToolbar.vue";
import MobilePageHeader from "@/components/layout/MobilePageHeader.vue";
import CachedImage from "@/components/common/CachedImage.vue";
import EmptyState from "@/components/common/EmptyState.vue";
import { useIsMobile, useIsWindows } from "@/composables/useIsMobile";
import { useCloudHeaderGradient, useSongListLayout } from "@/composables/useSongListLayout";
import { useRefreshable } from "@/composables/useRefreshable";
import { useTrackList, trackIdentity } from "@/composables/useTrackList";
import { useI18n } from "@/i18n";
import type { PlaylistDetail, UnifiedTrack } from "@/types/plugin";
import WpButton from "@/components/theme/WpButton.vue";

const route = useRoute();
const router = useRouter();
const { t } = useI18n();
const library = useLibraryStore();
const player = usePlayerStore();
const plugins = usePluginsStore();
const downloads = useDownloadsStore();
/** 移动端判定：用于挂 .is-mobile 类，切换移动端布局 */
const isMobile = useIsMobile();
const isWindows = useIsWindows();
const scrollViewport = ref<HTMLElement | null>(null);
/** 云端布局（设置 → 外观 → 布局）：只有在手机端选中时生效 */
const cloudLayout = useSongListLayout();

/** 插件来源歌单：路由名固定为 sourcePlaylist，多带一段 source */
const isRemote = computed(() => route.name === "sourcePlaylist");
const sourceId = computed(() => (typeof route.params.source === "string" ? route.params.source : ""));
const sourceName = computed(() =>
  sourceId.value ? pluginDisplayName(plugins.records, sourceId.value) : "",
);

/**
 * 平台个人歌单（query.mine=1 标记，来自平台歌单页）：
 * 来源插件声明 myPlaylists 能力时，允许增删歌曲。
 */
const isMine = computed(() => {
  if (!isRemote.value || route.query.mine !== "1" || !sourceId.value) return false;
  const record = plugins.records.find((r) => r.entry.id === sourceId.value);
  return Boolean(record?.enabled && plugins.hasCapability(record, "myPlaylists"));
});

const playlistId = ref(0);
const remote = ref<PlaylistDetail | null>(null);
/** 平台个人歌单且非系统歌单（pinned，如每日日推）时才允许移除曲目 */
const canEditRemote = computed(() => isMine.value && !remote.value?.pinned);
const tracks = ref<UnifiedTrack[]>([]);
const loading = ref(false);
const loadError = ref("");
const renameValue = ref("");
/** 简介是否展开（默认折叠两行，避免长简介撑爆头部） */
const descExpanded = ref(false);

/* ------------------------------ 搜索 + 排序 ------------------------------ */

/** 搜索 + 排序：按当前的 tracks 派生，刷新后自动重算 */
const {
  query: queryText,
  sortKey,
  tracks: visibleTracks,
  filtering,
  toolbarProps,
  clearQuery,
} = useTrackList(() => tracks.value);

/** ContentDialog 通过 ShowAsync() 打开（库没有 IsOpen prop） */
interface DialogRef {
  ShowAsync: () => Promise<string>;
}
const renameDialogRef = ref<DialogRef | null>(null);
const deleteDialogRef = ref<DialogRef | null>(null);
const exportDialogRef = ref<DialogRef | null>(null);
/** 导出格式：默认 JSON（能原样导回），也可选 M3U8 给其他播放器 */
const exportFormat = ref<PlaylistFileFormat>("json");
/** 导出中：避免重复点击 */
const exporting = ref(false);

const localPlaylist = () => library.playlists.find((item) => item.id === playlistId.value);

/** 两种来源归一成一个头部视图模型，模板只写一份 */
const header = computed(() => {
  if (isRemote.value) {
    const detail = remote.value;
    if (!detail) return null;
    const parts = [t("common.unit.track", { count: detail.trackCount ?? tracks.value.length })];
    if (detail.creator) parts.unshift(detail.creator);
    return { cover: detail.cover, name: detail.name, sub: parts.join(" · "), description: detail.description };
  }
  const item = localPlaylist();
  if (!item) return null;
  return {
    cover: item.cover,
    name: item.name,
    sub: t("common.unit.track", { count: item.trackCount ?? tracks.value.length }),
    description: item.description,
  };
});

/** 云端布局的头部渐变底色：取歌单封面主色 */
const cloudStyle = useCloudHeaderGradient(computed(() => header.value?.cover ?? ""));

/** 缓存展示中（后台刷新在线数据），出错时不打扰已显示的缓存内容 */
const fromCache = ref(false);

async function loadRemote(source: string, id: string) {
  // 先渲染缓存内容，再后台拉取在线数据更新
  const cached = await getCachedData<PlaylistDetail>(`playlist.${source}.${id}`);
  if (cached?.data) {
    remote.value = cached.data;
    tracks.value = cached.data.tracks ?? [];
    fromCache.value = true;
  }

  if (!cached) loading.value = true;
  try {
    const detail = await plugins.getPlaylistDetail(source, id);
    if (!detail) {
      if (!cached) loadError.value = t("library.playlist.pluginEmpty");
      return;
    }
    remote.value = detail;
    tracks.value = detail.tracks ?? [];
    fromCache.value = false;
    void setCachedData(`playlist.${source}.${id}`, detail);
  } catch (error) {
    if (!cached) loadError.value = error instanceof Error ? error.message : String(error);
  } finally {
    loading.value = false;
  }
}

async function loadLocal(id: number) {
  loading.value = true;
  try {
    tracks.value = await library.getPlaylistTracks(id);
  } finally {
    loading.value = false;
  }
}

async function loadRoute() {
  loadError.value = "";
  remote.value = null;
  tracks.value = [];
  fromCache.value = false;
  descExpanded.value = false;

  if (isRemote.value) {
    const source = String(route.params.source ?? "");
    const id = String(route.params.id ?? "");
    if (!source || !id) {
      void router.replace("/");
      return;
    }
    await loadRemote(source, id);
    return;
  }

  const id = Number(route.params.id);
  if (Number.isFinite(id) && id > 0) {
    playlistId.value = id;
    renameValue.value = localPlaylist()?.name ?? "";
    await loadLocal(id);
  } else {
    void router.replace("/");
  }
}

watch(() => route.fullPath, () => void loadRoute(), { immediate: true });

/**
 * 当前本地歌单被外部改动（侧边栏拖拽加歌等）时静默刷新曲目。
 *
 * `library.playlists` 里的 trackCount / updatedAt 是侧边栏和选择器共用的
 * 变更信号：只要它们变了，说明库里的曲目有增删。这里不切 loading 态，
 * 避免整页闪一下骨架，拖进来的歌直接出现在列表里。
 */
watch(
  () => {
    if (isRemote.value) return "";
    const item = library.playlists.find((p) => p.id === playlistId.value);
    return item ? `${item.trackCount ?? 0}:${item.updatedAt}` : "";
  },
  async (next, prev) => {
    if (!next || !prev || next === prev) return;
    const id = playlistId.value;
    if (id <= 0) return;
    try {
      tracks.value = await library.getPlaylistTracks(id);
    } catch {
      /* 读库失败时保留当前内容，用户可下拉刷新 */
    }
  },
);

// 下拉刷新：重新拉取歌单详情
useRefreshable(loadRoute);

function playAll() {
  if (visibleTracks.value.length) void player.playTracks(visibleTracks.value, 0);
}

function shufflePlay() {
  const current = visibleTracks.value;
  if (current.length) {
    void player.playTracks(current, Math.floor(Math.random() * current.length));
  }
}

/** 缓存全部到本地（已下载的自动跳过），并记录来源歌单用于离线分组；只缓存当前筛选结果 */
function downloadAll() {
  if (!visibleTracks.value.length) return;
  const name = header.value?.name ?? t("library.playlist.title");
  if (isRemote.value) {
    void downloads.enqueue(visibleTracks.value, [
      { kind: "playlist", sourceId: sourceId.value, id: String(route.params.id ?? ""), name },
    ]);
  } else {
    void downloads.enqueue(visibleTracks.value, [
      { kind: "playlist", id: String(playlistId.value), name },
    ]);
  }
}

async function onRemove(track: UnifiedTrack) {
  // 系统歌单（如每日日推）由平台每天自动生成，不允许手动移除
  if (remote.value?.pinned) {
    toast(t("library.playlist.toast.pinned"), "info");
    return;
  }
  // 平台个人歌单：调用插件把歌曲从平台歌单移除，成功后重新拉取
  if (isMine.value && sourceId.value) {
    try {
      await plugins.removeFromUserPlaylist(sourceId.value, String(route.params.id), track.id);
      toast(
        t("library.playlist.toast.removed", {
          name: header.value?.name ?? t("library.playlist.title"),
        }),
        "success",
      );
    } catch (error) {
      toast(error instanceof Error ? error.message : String(error), "error");
      return;
    }
    await loadRemote(sourceId.value, String(route.params.id));
    return;
  }
  await library.removeTrackFromPlaylist(playlistId.value, track);
  await loadLocal(playlistId.value);
}

/* ------------------------------ 拖拽排序 ------------------------------ */

/** 只有本地自建歌单可以拖拽排序（插件歌单的顺序由平台维护） */
const canReorder = computed(() => !isRemote.value);

/**
 * 拖拽落位：把 from 处的曲目移到 to 处。
 *
 * 注意不能直接用 `visibleTracks` 的下标写库——它可能是搜索 / 排序后的视图，
 * 与数据库里的 position 顺序不一致。这里只操作「无搜索、无自定义排序」时的
 * 全量顺序，其余情况先提示用户切回默认视图（避免产生看不懂的库内顺序）。
 */
async function onReorder(from: number, to: number): Promise<void> {
  if (from === to) return;
  if (queryText.value.trim() || sortKey.value !== "default") {
    toast(t("library.playlist.toast.reorderHint"), "info");
    return;
  }
  const ordered = [...tracks.value];
  const [moved] = ordered.splice(from, 1);
  if (!moved) return;
  ordered.splice(to, 0, moved);
  await library.reorderPlaylistTracks(
    playlistId.value,
    ordered.map((track) => trackIdentity(track)),
  );
  await loadLocal(playlistId.value);
}

async function openRename() {
  renameValue.value = localPlaylist()?.name ?? "";
  const result = await renameDialogRef.value?.ShowAsync();
  if (result !== "Primary") return;
  await library.renamePlaylist(playlistId.value, renameValue.value);
}

/** 打开导出对话框（先选格式，再弹系统保存框） */
async function openExport(): Promise<void> {
  exportFormat.value = "json";
  const result = await exportDialogRef.value?.ShowAsync();
  if (result !== "Primary") return;
  exporting.value = true;
  try {
    const ok = await exportPlaylist(
      header.value?.name ?? t("library.playlist.title"),
      header.value?.description ?? "",
      tracks.value,
      exportFormat.value,
    );
    if (ok) toast(t("library.playlist.toast.exported"), "success");
  } catch (error) {
    toast(t("library.playlist.toast.exportFailed", { error: String(error) }), "error");
  } finally {
    exporting.value = false;
  }
}

async function openDelete() {
  const result = await deleteDialogRef.value?.ShowAsync();
  if (result !== "Primary") return;
  await library.deletePlaylist(playlistId.value);
  void router.replace("/liked");
}
</script>

<template>
  <div
    ref="scrollViewport"
    class="wp-page"
    :class="{ 'is-mobile': isMobile, 'cloud-layout': cloudLayout }"
    :style="cloudStyle"
  >
    <MobilePageHeader />
    <template v-if="header">
      <div class="wp-page-header">
        <div class="header-cover">
          <CachedImage v-if="header.cover" :src="header.cover" class="cover-img" />
          <span v-else class="wp-icon">&#xE852;</span>
        </div>
        <div class="header-meta">
          <h1 class="wp-page-title">{{ header.name }}</h1>
          <div class="header-sub">
            {{ header.sub }}
            <span v-if="header.description && !isMobile" class="header-desc-inline">
              · {{ header.description }}
            </span>
          </div>
          <div v-if="header.description && isMobile" class="header-desc-wrap">
            <p class="header-desc" :class="{ expanded: descExpanded }">{{ header.description }}</p>
            <WpButton class="small desc-toggle" @click="descExpanded = !descExpanded" variant="standard">
              {{
                descExpanded
                  ? t("library.shared.collapseDescription")
                  : t("library.shared.expandDescription")
              }}
            </WpButton>
          </div>
          <div class="header-sub-actions">
            <template v-if="!isRemote">
              <WpButton class="small" @click="openRename" variant="standard">
                <span class="wp-icon">&#xF3DE;</span>{{ t("common.action.rename") }}
              </WpButton>
              <WpButton class="small" :disabled="exporting" @click="openExport" variant="standard">
                <span class="wp-icon">&#xE0C8;</span>{{ t("common.action.export") }}
              </WpButton>
              <WpButton class="small danger" @click="openDelete" variant="standard">
                <span class="wp-icon">&#xF34D;</span>{{ t("library.shared.deletePlaylist") }}
              </WpButton>
            </template>
            <span v-else class="source-badge">
              {{ t("library.shared.fromSource", { source: sourceName }) }}<template v-if="fromCache"> · {{ t("library.playlist.cacheUpdating") }}</template>
            </span>
          </div>
        </div>
        <div class="header-actions with-cache">
          <WpButton :disabled="!visibleTracks.length" @click="playAll" variant="accent">
            <span class="wp-icon filled">&#xF610;</span>{{ t("library.shared.playAll") }}
          </WpButton>
          <WpButton :disabled="!visibleTracks.length" @click="shufflePlay" variant="standard">
            <span class="wp-icon">&#xEF37;</span>{{ t("common.action.shuffle") }}
          </WpButton>
          <WpButton
            class="cache-all-button"
            :disabled="!visibleTracks.length"
            :title="t('library.shared.cacheAll')"
            :aria-label="t('library.shared.cacheAll')"
            @click="downloadAll"
            variant="standard"
          >
            <span class="wp-icon">&#xF151;</span>
          </WpButton>
        </div>
      </div>

      <div v-if="loading" class="loading-wrap">
        <ProgressRing :IsActive="true" :IsIndeterminate="true" :Width="36" :Height="36" />
        <span class="loading-text">{{ t("library.playlist.loading") }}</span>
      </div>

      <EmptyState
        v-else-if="loadError"
        icon="&#xF3F2;"
        :title="t('library.playlist.loadFailed')"
        :description="loadError"
      >
        <WpButton @click="router.back()" variant="standard">{{ t("common.action.back") }}</WpButton>
      </EmptyState>

      <template v-else>
        <!-- 云端布局：白色圆角面板（桌面端 / 默认布局时只是个普通容器） -->
        <div class="list-panel">
          <TrackListToolbar v-bind="toolbarProps" />

          <SongTable
            v-if="visibleTracks.length"
            :tracks="visibleTracks"
            :show-source="!isRemote"
            :removable="!isRemote || canEditRemote"
            :reorderable="canReorder"
            :scroll-viewport="isWindows && !isRemote ? scrollViewport : null"
            @remove="onRemove"
            @reorder="onReorder"
          />

          <EmptyState
            v-else-if="filtering"
            icon="&#xF4A3;"
            :title="t('library.shared.noMatchingSongs')"
            :description="t('library.playlist.noMatchDescription', { keyword: queryText })"
          >
            <WpButton @click="clearQuery" variant="standard">{{ t("components.trackToolbar.clearSearch") }}</WpButton>
          </EmptyState>

          <EmptyState
            v-else
            icon="&#xF4EE;"
            :title="t('library.playlist.empty.title')"
            :description="
              isRemote
                ? t('library.playlist.empty.remoteDescription')
                : t('library.playlist.empty.localDescription')
            "
          />
        </div>
      </template>
    </template>

    <ContentDialog
      ref="exportDialogRef"
      :Title="t('library.playlist.exportDialog.title')"
      :PrimaryButtonText="t('common.action.export')"
      :CloseButtonText="t('common.action.cancel')"
    >
      <div class="export-form">
        <label class="export-option" :class="{ active: exportFormat === 'json' }">
          <input v-model="exportFormat" type="radio" value="json" />
          <span class="export-text">
            <span class="export-name">{{ t("library.playlist.exportDialog.jsonName") }}</span>
            <span class="export-desc">{{ t("library.playlist.exportDialog.jsonDescription") }}</span>
          </span>
        </label>
        <label class="export-option" :class="{ active: exportFormat === 'm3u' }">
          <input v-model="exportFormat" type="radio" value="m3u" />
          <span class="export-text">
            <span class="export-name">{{ t("library.playlist.exportDialog.m3uName") }}</span>
            <span class="export-desc">{{ t("library.playlist.exportDialog.m3uDescription") }}</span>
          </span>
        </label>
      </div>
    </ContentDialog>

    <ContentDialog
      ref="renameDialogRef"
      :Title="t('library.playlist.renameDialog.title')"
      :PrimaryButtonText="t('common.action.save')"
      :CloseButtonText="t('common.action.cancel')"
    >
      <div class="dialog-form">
        <TextBox
          :Text="renameValue"
          :PlaceholderText="t('library.playlist.namePlaceholder')"
          :MaxLength="50"
          @update:Text="renameValue = String($event ?? '')"
        />
      </div>
    </ContentDialog>

    <ContentDialog
      ref="deleteDialogRef"
      :Title="t('library.shared.deletePlaylist')"
      :Content="t('library.playlist.deleteDialog.content')"
      :PrimaryButtonText="t('common.action.delete')"
      :CloseButtonText="t('common.action.cancel')"
    />
  </div>
</template>

<style scoped>
/* 导出格式选择（两个单选项，各带一行说明） */
.export-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm, 8px);
}

.export-option {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm, 8px);
  padding: var(--space-sm, 8px) var(--space-md, 12px);
  border-radius: var(--radius-md);
  cursor: pointer;
}

.export-option:hover {
  background: var(--wp-control-hover);
}

.export-option.active {
  background: var(--wp-accent-subtle, rgba(0, 120, 212, 0.12));
}

.export-option input {
  margin-top: 3px;
}

.export-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.export-name {
  font-size: 13px;
  color: var(--wp-text-primary);
}

.export-desc {
  font-size: 12px;
  color: var(--wp-text-secondary);
}

.header-cover {
  width: 96px;
  height: 96px;
  border-radius: var(--radius-lg);
  background: var(--wp-control-fill-secondary);
  color: var(--wp-text-tertiary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  flex: none;
  overflow: hidden;
  box-shadow: var(--shadow-card);
}

.cover-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.header-meta {
  flex: 1;
  min-width: 0;
}

.header-sub {
  font-size: 13px;
  color: var(--wp-text-secondary);
  margin-top: var(--space-sm);
}

/* 桌面端：简介作为一行内联文本跟随数量显示（保持原有排版） */
.header-desc-inline {
  display: inline;
  word-break: break-all;
}

/* 手机端：简介默认折叠两行，避免长文本撑爆头部 */
.header-desc-wrap {
  margin-top: var(--space-md);
  max-width: 720px;
}

.header-desc {
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--wp-text-tertiary);
  white-space: pre-line;
  word-break: break-word;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.header-desc.expanded {
  -webkit-line-clamp: unset;
  display: block;
  max-height: 260px;
  overflow-y: auto;
}

.desc-toggle {
  height: 24px;
  font-size: 11px;
  padding: 0 10px;
  margin-top: var(--space-sm);
}

.header-sub-actions {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin-top: var(--space-md);
}

.source-badge {
  font-size: 12px;
  color: var(--wp-text-tertiary);
}

.small {
  height: 26px;
  font-size: 12px;
  padding: 0 12px;
}

.header-actions {
  display: flex;
  gap: var(--space-md);
  flex-wrap: wrap;
}

.loading-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-lg);
  padding: 80px 0;
  color: var(--wp-text-secondary);
}

.loading-text {
  font-size: 13px;
}

.dialog-form {
  padding: var(--space-md) 0;
}
</style>
