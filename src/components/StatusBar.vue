<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from '../utils/i18n';
import { diagnosticsCounts, requestProblems } from '../utils/diagnostics';
import EmptyState from './selfComponents/emptyState.vue';
import { backendTasks, pruneSettledBackendTasks, type BackendTask } from '../utils/backendTasks';
import {
  activeNotification,
  clearNotifications,
  dismissActiveNotification,
  executeNotificationAction,
  markNotificationsRead,
  notifications,
  unreadNotifications,
  type NotificationItem,
} from '../utils/notifications';

const props = defineProps<{
  engineLabel: string;
  hasUpdate: boolean;
  cursorLine: number;
  cursorCol: number;
  showCursor: boolean;
  pluginItems?: { id: string; text?: string; icon?: string; tooltip?: string; alignment: 'left' | 'right' }[];
}>();

const emit = defineEmits<{
  (e: 'open-interpreter'): void;
  (e: 'navigate-to-update'): void;
  (e: 'open-command-palette'): void;
  (e: 'plugin-item-click', id: string): void;
}>();

const { t, tf } = useI18n();

const rootEl = ref<HTMLElement | null>(null);
const openPanel = ref<'tasks' | 'notifications' | null>(null);

const runningTasks = computed(() => backendTasks.value.filter((task) => task.status === 'running'));
const activeTask = computed(() => runningTasks.value[0] ?? null);
// 有确定进度时底栏改用环形进度指示器，进度未知才回到转动加载器
const activeTaskProgress = computed(() => {
  const progress = activeTask.value?.progress;
  return typeof progress === 'number' ? progress : null;
});
const leftPluginItems = computed(() => (props.pluginItems || []).filter((item) => item.alignment === 'left'));
const rightPluginItems = computed(() => (props.pluginItems || []).filter((item) => item.alignment !== 'left'));

const errorsTitle = computed(() => tf('diagnosticsErrorsHint', { count: diagnosticsCounts.value.errors }));
const warningsTitle = computed(() => tf('diagnosticsWarningsHint', { count: diagnosticsCounts.value.warnings }));

const taskStatusText = computed(() => {
  const task = activeTask.value;
  if (!task) return t('statusIdle');
  const percent = typeof task.progress === 'number' ? ` ${task.progress}%` : '';
  const extra = runningTasks.value.length > 1 ? ` +${runningTasks.value.length - 1}` : '';
  return `${task.label}${percent}${extra}`;
});

const cursorText = computed(() =>
  t('cursorPositionText')
    .replace('{line}', String(props.cursorLine))
    .replace('{col}', String(props.cursorCol)),
);

const statusLabel = (task: BackendTask) =>
  task.status === 'running'
    ? t('backendTaskRunning')
    : task.status === 'done'
      ? t('backendTaskDone')
      : t('backendTaskFailed');

const togglePanel = (panel: 'tasks' | 'notifications') => {
  if (openPanel.value === panel) {
    openPanel.value = null;
    return;
  }
  openPanel.value = panel;
  if (panel === 'notifications') markNotificationsRead();
};

const closePanel = () => {
  openPanel.value = null;
};

// 通知面板打开期间到达的新通知立即视为已读，避免角标和面板内容不同步
watch(unreadNotifications, () => {
  if (openPanel.value === 'notifications') markNotificationsRead();
});

const onNotificationClick = (item: NotificationItem) => {
  if (!item.action) return;
  executeNotificationAction(item);
  closePanel();
};

const onToastAction = (item: NotificationItem) => {
  executeNotificationAction(item);
  dismissActiveNotification();
};

const formatTime = (timestamp: number) =>
  new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const onDocumentMousedown = (e: MouseEvent) => {
  if (!openPanel.value) return;
  if (rootEl.value?.contains(e.target as Node)) return;
  closePanel();
};

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') closePanel();
};

let pruneTimer: ReturnType<typeof setInterval> | null = null;

onMounted(() => {
  document.addEventListener('mousedown', onDocumentMousedown, true);
  document.addEventListener('keydown', onKeydown);
  pruneTimer = setInterval(() => pruneSettledBackendTasks(12000), 4000);
});

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onDocumentMousedown, true);
  document.removeEventListener('keydown', onKeydown);
  if (pruneTimer !== null) clearInterval(pruneTimer);
});
</script>

<template>
  <footer ref="rootEl" class="status-bar">
    <div class="status-left">
      <button class="status-item status-command" :title="t('commandPaletteTitle')"
        @click="emit('open-command-palette')">
        <span class="material-symbols-rounded status-icon">keyboard_command_key</span>
        <span class="status-text">{{ t('commandPaletteTitle') }}</span>
      </button>

      <button class="status-item status-task" :class="{ 'is-active': openPanel === 'tasks' }"
        :title="runningTasks.length > 0 ? taskStatusText : t('backendTasksTitle')"
        :aria-expanded="openPanel === 'tasks'" @click="togglePanel('tasks')">
        <m3e-circular-progress-indicator v-if="activeTaskProgress !== null" class="status-ring"
          :value="activeTaskProgress"></m3e-circular-progress-indicator>
        <m3e-loading-indicator v-else-if="runningTasks.length > 0" class="status-spinner"></m3e-loading-indicator>
        <span v-else class="material-symbols-rounded status-icon">sync</span>
        <span class="status-text">{{ taskStatusText }}</span>
      </button>

      <button class="status-item status-problems status-problems-errors"
        :class="{ 'is-zero': diagnosticsCounts.errors === 0 }" :title="errorsTitle" @click="requestProblems()">
        <span class="material-symbols-rounded status-icon">error</span>
        <span class="status-text">{{ diagnosticsCounts.errors }}</span>
      </button>
      <button class="status-item status-problems status-problems-warnings"
        :class="{ 'is-zero': diagnosticsCounts.warnings === 0 }" :title="warningsTitle" @click="requestProblems()">
        <span class="material-symbols-rounded status-icon">warning</span>
        <span class="status-text">{{ diagnosticsCounts.warnings }}</span>
      </button>

      <button v-for="item in leftPluginItems" :key="item.id" class="status-item" :title="item.tooltip || item.text"
        @click="emit('plugin-item-click', item.id)">
        <span v-if="item.icon" class="material-symbols-rounded status-icon">{{ item.icon }}</span>
        <span v-if="item.text" class="status-text">{{ item.text }}</span>
      </button>
    </div>

    <div class="status-right">
      <span v-if="showCursor" class="status-item status-cursor" :title="cursorText">{{ cursorText }}</span>

      <button v-for="item in rightPluginItems" :key="item.id" class="status-item" :title="item.tooltip || item.text"
        @click="emit('plugin-item-click', item.id)">
        <span v-if="item.icon" class="material-symbols-rounded status-icon">{{ item.icon }}</span>
        <span v-if="item.text" class="status-text">{{ item.text }}</span>
      </button>

      <button class="status-item" :title="t('interpreterSubtitle')" @click="emit('open-interpreter')">
        <span class="material-symbols-rounded status-icon">terminal</span>
        <span class="status-text status-engine">{{ engineLabel || t('engineLabelDefault') }}</span>
        <span class="material-symbols-rounded status-caret">keyboard_arrow_up</span>
      </button>

      <button v-if="hasUpdate" class="status-item is-update" :title="t('updateAvailableShort')"
        @click="emit('navigate-to-update')">
        <span class="material-symbols-rounded status-icon">install_desktop</span>
        <span class="status-text">{{ t('updateAvailableShort') }}</span>
      </button>

      <button class="status-item status-bell" :class="{ 'is-active': openPanel === 'notifications' }"
        :title="t('notificationSectionTitle')" :aria-expanded="openPanel === 'notifications'"
        @click="togglePanel('notifications')">
        <span class="status-icon-wrap">
          <span class="material-symbols-rounded status-icon">notifications</span>
          <m3e-badge v-if="unreadNotifications > 0" class="status-badge">
            {{ unreadNotifications > 99 ? '99+' : unreadNotifications }}
          </m3e-badge>
        </span>
      </button>
    </div>

    <!-- 后台任务浮层：非模态，点击外部或 Esc 关闭 -->
    <Transition name="panel-pop">
      <section v-if="openPanel === 'tasks'" class="status-panel status-panel-left" role="region"
        :aria-label="t('backendTasksTitle')">
        <m3e-list-item class="status-panel-header">
          <span slot="leading" class="material-symbols-rounded">sync</span>
          <span class="status-panel-title">{{ t('backendTasksTitle') }}</span>
        </m3e-list-item>

        <m3e-divider></m3e-divider>

        <div class="status-panel-body">
          <EmptyState v-if="backendTasks.length === 0" icon="task_alt" :text="t('backendTasksEmpty')" />
          <div v-for="task in backendTasks" :key="`task-${task.id}`" class="task-row">
            <span class="task-dot" :class="`is-${task.status}`"></span>
            <div class="task-main">
              <div class="task-line">
                <span class="task-label">{{ task.label }}</span>
                <span class="task-status">{{ task.status === 'running' && typeof task.progress === 'number' ?
                  `${task.progress}%` : statusLabel(task) }}</span>
              </div>
              <m3e-linear-progress-indicator v-if="task.status === 'running' && typeof task.progress === 'number'"
                class="task-progress" :value="task.progress"></m3e-linear-progress-indicator>
            </div>
          </div>
        </div>
      </section>
    </Transition>

    <!-- 通知中心：任务与通知分离，铃铛角标只统计未读数 -->
    <Transition name="panel-pop">
      <section v-if="openPanel === 'notifications'" class="status-panel status-panel-right" role="region"
        :aria-label="t('notificationSectionTitle')">
        <m3e-list-item class="status-panel-header">
          <span slot="leading" class="material-symbols-rounded">notifications</span>
          <span class="status-panel-title">{{ t('notificationSectionTitle') }}</span>
          <button slot="trailing" class="panel-clear-btn" :disabled="notifications.length === 0"
            :title="t('clearNotifications')" :aria-label="t('clearNotifications')" @click="clearNotifications">
            <span class="material-symbols-rounded">delete_sweep</span>
          </button>
        </m3e-list-item>

        <m3e-divider></m3e-divider>

        <div class="status-panel-body">
          <EmptyState v-if="notifications.length === 0" icon="notifications_off" :text="t('notificationsEmpty')" />
          <button v-for="item in notifications.slice(0, 20)" :key="`notif-${item.id}`" class="notify-row"
            :class="{ 'has-action': item.action }" :disabled="!item.action" :title="item.message"
            @click="onNotificationClick(item)">
            <span class="material-symbols-rounded notify-icon">notifications</span>
            <span class="notify-content">
              <span class="notify-text">{{ item.message }}</span>
              <span class="notify-time">{{ formatTime(item.timestamp) }}</span>
            </span>
            <span v-if="item.action" class="notify-action">{{ item.action }}</span>
          </button>
        </div>
      </section>
    </Transition>

    <!-- 全局 toast：替代原先只存在于文件树底栏的通知条 -->
    <Transition name="toast-fade">
      <div v-if="activeNotification" class="status-toast" role="status" @click="dismissActiveNotification()">
        <span class="status-toast-text">{{ activeNotification.message }}</span>
        <button v-if="activeNotification.action" class="status-toast-action"
          @click.stop="onToastAction(activeNotification)">{{ activeNotification.action }}</button>
      </div>
    </Transition>
  </footer>
</template>

<style scoped>
.status-bar {
  position: relative;
  /* 状态栏自身承载两个非模态浮层：面板的层级受父级层叠上下文封顶，
     所以整条栏取浮层层级，面板才能压住任何普通平面上的浮层 */
  z-index: var(--layer-overlay);
  flex-shrink: 0;
  height: var(--statusbar-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 6px;
  background-color: var(--surface-color);
  color: var(--text-secondary);
  font-size: 0.75rem;
  user-select: none;
}

.status-left,
.status-right {
  display: flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
}

.status-right {
  flex-shrink: 0;
}

.status-item {
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  height: 20px;
  min-width: 0;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0 6px;
  border-radius: 8px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--motion-effects-fast), color var(--motion-effects-fast);
}

.status-item:hover,
.status-item.is-active {
  background-color: var(--surface-variant);
  color: var(--text-color);
}

.status-task {
  max-width: min(46vw, 520px);
}

.status-cursor {
  cursor: default;
  font-family: var(--font-mono);
}

.status-cursor:hover {
  background-color: transparent;
  color: inherit;
}

.status-icon {
  font-size: 16px;
  line-height: 1;
  flex-shrink: 0;
}

.status-problems .status-icon {
  font-size: 15px;
}

.status-problems-errors:not(.is-zero),
.status-problems-errors:not(.is-zero) .status-icon {
  color: var(--error);
}

.status-problems-warnings:not(.is-zero),
.status-problems-warnings:not(.is-zero) .status-icon {
  color: var(--tertiary);
}

.status-caret {
  font-size: 14px;
  line-height: 1;
  flex-shrink: 0;
  opacity: 0.7;
}

.status-spinner {
  --m3e-loading-indicator-active-indicator-size: 16px;
  --m3e-loading-indicator-container-size: 16px;
  display: inline-flex;
  flex-shrink: 0;
}

/* 确定进度：16px 环，与转动加载器同占位，避免按钮宽度跳动 */
.status-ring {
  --m3e-circular-flat-progress-indicator-diameter: 16px;
  --m3e-circular-progress-indicator-thickness: 2px;
  display: inline-flex;
  flex-shrink: 0;
}

.status-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.status-engine {
  max-width: 14rem;
}

.status-item.is-update {
  color: var(--primary);
}

.status-bell {
  position: relative;
}

.status-icon-wrap {
  position: relative;
  display: inline-flex;
}

.status-badge {
  /* 未读数用小号 badge 形态，位置仍贴图标右上角 */
  position: absolute;
  top: -4px;
  right: -6px;
  --m3e-badge-container-color: var(--tertiary);
  --m3e-badge-color: var(--on-tertiary);
  --m3e-badge-medium-size: 16px;
  --m3e-badge-medium-font-size: 11px;
  --m3e-badge-medium-font-weight: 600;
  pointer-events: none;
}

/* ---- 浮层 ---- */
.status-panel {
  position: absolute;
  bottom: calc(100% + 6px);
  width: 340px;
  max-height: 320px;
  display: flex;
  flex-direction: column;
  background-color: var(--surface-container);
  color: var(--text-color);
  border-radius: 12px;
  box-shadow:
    color-mix(in srgb, var(--md-sys-color-shadow) 20%, transparent) 0px 3px 3px -2px,
    color-mix(in srgb, var(--md-sys-color-shadow) 14%, transparent) 0px 3px 4px 0px,
    color-mix(in srgb, var(--md-sys-color-shadow) 12%, transparent) 0px 1px 8px 0px;
  overflow: hidden;
  z-index: 40;
}

.status-panel-left {
  left: 4px;
  transform-origin: 0 100%;
}

.status-panel-right {
  right: 4px;
  transform-origin: 100% 100%;
}

/* 打开用 spatial 弹簧（位移/缩放允许轻微过冲）；关闭用 effects 快速收起 */
.panel-pop-enter-active {
  transition: opacity var(--motion-effects-fast), transform var(--motion-spatial-fast);
}

.panel-pop-leave-active {
  transition: opacity var(--motion-effects-fast), transform var(--motion-effects-fast);
}

.panel-pop-enter-from,
.panel-pop-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.96);
}

.status-panel-header {
  --m3e-list-item-one-line-height: 44px;
  --m3e-list-item-leading-space: 12px;
  --m3e-list-item-trailing-space: 8px;
  --m3e-list-item-container-color: var(--md-sys-color-surface-container);
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--text-color);
}

.status-panel-header [slot="leading"] {
  font-size: 18px;
  color: var(--text-secondary);
}

.panel-clear-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  transition: background-color var(--motion-effects-fast), color var(--motion-effects-fast);
}

.panel-clear-btn:hover:not(:disabled) {
  background-color: var(--surface-variant);
  color: var(--text-color);
}

.panel-clear-btn:disabled {
  opacity: 0.38;
  cursor: default;
}

.panel-clear-btn .material-symbols-rounded {
  font-size: 18px;
}

.status-panel-body {
  padding: 6px 4px;
  overflow-y: auto;
  background-color: var(--md-sys-color-surface);
}

/* ---- 任务行 ---- */
.task-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 8px;
}

.task-row:hover {
  background-color: var(--surface-variant);
}

.task-dot {
  width: 8px;
  height: 8px;
  margin-top: 4px;
  border-radius: 50%;
  flex-shrink: 0;
}

.task-dot.is-running {
  background-color: var(--primary);
  animation: status-dot-pulse 1s ease-in-out infinite;
}

.task-dot.is-done {
  background-color: var(--success);
}

.task-dot.is-failed {
  background-color: var(--error);
}

@keyframes status-dot-pulse {

  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.35;
  }
}

.task-main {
  flex: 1;
  min-width: 0;
}

.task-line {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9375rem;
}

.task-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.task-status {
  flex-shrink: 0;
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.task-progress {
  display: block;
  width: 100%;
  margin-top: 4px;
}

/* ---- 通知行 ---- */
.notify-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  padding: 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--text-color);
  font: inherit;
  font-size: 0.9375rem;
  text-align: left;
  cursor: default;
}

.notify-row.has-action {
  cursor: pointer;
}

.notify-row.has-action:hover {
  background-color: var(--surface-variant);
}

.notify-row:disabled {
  opacity: 1;
}

.notify-icon {
  font-size: 18px;
  color: var(--text-tertiary);
  flex-shrink: 0;
  margin-top: 1px;
}

.notify-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.notify-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.notify-time {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  line-height: 1.2;
}

.notify-action {
  flex-shrink: 0;
  align-self: center;
  font-size: 0.875rem;
  color: var(--primary);
  font-weight: 500;
  letter-spacing: 0.1px;
}

/* ---- 全局 toast ---- */
.status-toast {
  position: fixed;
  right: 12px;
  bottom: calc(var(--statusbar-height) + 12px);
  z-index: var(--layer-toast);
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  max-width: min(520px, calc(100vw - 32px));
  padding: 0 16px;
  border-radius: 4px;
  background-color: var(--inverse-surface);
  color: var(--inverse-on-surface);
  /* M3 Level 3 elevation（snackbar token：Level3） */
  box-shadow:
    color-mix(in srgb, var(--md-sys-color-shadow) 20%, transparent) 0px 3px 5px -1px,
    color-mix(in srgb, var(--md-sys-color-shadow) 14%, transparent) 0px 6px 10px 0px,
    color-mix(in srgb, var(--md-sys-color-shadow) 12%, transparent) 0px 1px 18px 0px;
  font-size: 0.875rem;
  line-height: 1.4;
  cursor: pointer;
}

.status-toast-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.status-toast-action {
  flex-shrink: 0;
  align-self: stretch;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 48px;
  margin-right: -8px;
  padding: 0 8px;
  border: 0;
  background: transparent;
  color: var(--md-sys-color-inverse-primary);
  font: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.1px;
  border-radius: 4px;
  cursor: pointer;
}

.status-toast-action:hover {
  background-color: color-mix(in srgb, var(--inverse-on-surface) 12%, transparent);
}

.toast-fade-enter-active {
  transition: opacity var(--motion-effects-fast), transform var(--motion-spatial-fast);
}

.toast-fade-leave-active {
  transition: opacity var(--motion-effects-fast), transform var(--motion-effects-fast);
}

.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
  transform: translateX(24px);
}

@media (prefers-reduced-motion: reduce) {

  .panel-pop-enter-active,
  .panel-pop-leave-active,
  .toast-fade-enter-active,
  .toast-fade-leave-active {
    transition: none;
  }
}
</style>
