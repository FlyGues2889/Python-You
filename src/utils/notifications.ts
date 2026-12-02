import { ref } from 'vue';

export interface NotificationItem {
  id: number;
  message: string;
  timestamp: number;
  action?: string;
  actionCallback?: (() => void) | null;
}

const MAX_HISTORY = 50;
const DISPLAY_DURATION = 4000;

export const notifications = ref<NotificationItem[]>([]);
export const activeNotification = ref<NotificationItem | null>(null);
/** 通知中心未读数：状态栏铃铛角标，打开通知面板后清零 */
export const unreadNotifications = ref(0);

let nextId = 1;
let displayTimer: ReturnType<typeof setTimeout> | null = null;
const queue: NotificationItem[] = [];

const showNext = () => {
  if (queue.length === 0) {
    activeNotification.value = null;
    return;
  }
  const item = queue.shift()!;
  activeNotification.value = item;
  // 带操作的 snackbar 保持到用户操作或关闭（M3：可操作 snackbar 不应自动消失）
  if (item.action) return;
  displayTimer = setTimeout(() => {
    displayTimer = null;
    showNext();
  }, DISPLAY_DURATION);
};

export const pushNotification = (message: string, action?: string, actionCallback?: () => void) => {
  const item: NotificationItem = {
    id: nextId++,
    message,
    timestamp: Date.now(),
    action: action || undefined,
    actionCallback: actionCallback || null,
  };

  notifications.value.unshift(item);
  unreadNotifications.value += 1;
  if (notifications.value.length > MAX_HISTORY) {
    notifications.value = notifications.value.slice(0, MAX_HISTORY);
  }

  queue.push(item);
  if (activeNotification.value === null) {
    showNext();
  }
};

export const dismissActiveNotification = () => {
  if (displayTimer !== null) {
    clearTimeout(displayTimer);
    displayTimer = null;
  }
  showNext();
};

export const markNotificationsRead = () => {
  unreadNotifications.value = 0;
};

export const clearNotifications = () => {
  notifications.value = [];
  unreadNotifications.value = 0;
  queue.length = 0;
  if (displayTimer !== null) {
    clearTimeout(displayTimer);
    displayTimer = null;
  }
  activeNotification.value = null;
};

export const executeNotificationAction = (item: NotificationItem) => {
  if (item.actionCallback) {
    item.actionCallback();
  }
};