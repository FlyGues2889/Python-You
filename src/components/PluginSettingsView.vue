<script setup lang="ts">
import AppDialog from './AppDialog.vue';
import { computed, ref } from 'vue';
import type { AppConfig } from '../types';
import type { InstalledPlugin, PluginPermission, PluginSettingDescriptor } from '../types/plugin';
import { useI18n } from '../utils/i18n';
import { nativeApi } from '../utils/native';
import { pushNotification } from '../utils/notifications';
import {
  getPluginSettings,
  getPluginThemes,
  grantPluginPermissions,
  missingPluginPermissions,
  plugins,
  pluginsDirectoryPath,
  scanPlugins,
  togglePlugin,
  uninstallPlugin,
} from '../utils/pluginManager';
import { getPluginConfigValue, setPluginConfigValue } from '../utils/pluginHost';
import { pluginDiagnosticCounts } from '../utils/pluginDiagnostics';
import PluginPermissionDialog from './PluginPermissionDialog.vue';
import EmptyState from './selfComponents/emptyState.vue';

const props = defineProps<{ config: AppConfig }>();

const { t, tf } = useI18n();

type FilterId = 'all' | 'active' | 'inactive';

const activeFilter = ref<FilterId>('all');
const query = ref('');
const expanded = ref<Set<string>>(new Set());
const isScanning = ref(false);
const pendingEnable = ref<InstalledPlugin | null>(null);
const pendingRemoval = ref<InstalledPlugin | null>(null);

const toast = (message: string) => pushNotification(message);

const pluginList = computed(() => plugins.value);
const enabledCount = computed(() => pluginList.value.filter((plugin) => plugin.enabled).length);
const themeEntries = computed(() => getPluginThemes());
const settingsEntries = computed(() => getPluginSettings());

const filters = computed(() => [
  { id: 'all' as const, label: t('pluginFilterAll'), count: pluginList.value.length },
  { id: 'active' as const, label: t('pluginFilterActive'), count: enabledCount.value },
  { id: 'inactive' as const, label: t('pluginFilterInactive'), count: pluginList.value.length - enabledCount.value },
]);

const filteredPlugins = computed(() => {
  const q = query.value.trim().toLowerCase();
  return pluginList.value.filter((plugin) => {
    if (activeFilter.value === 'active' && !plugin.enabled) return false;
    if (activeFilter.value === 'inactive' && plugin.enabled) return false;
    if (!q) return true;
    return plugin.manifest.name.toLowerCase().includes(q)
      || plugin.manifest.description.toLowerCase().includes(q)
      || plugin.manifest.id.toLowerCase().includes(q);
  });
});

const themesOf = (pluginId: string) => themeEntries.value.filter((entry) => entry.pluginId === pluginId);
const settingsOf = (pluginId: string) => settingsEntries.value.find((entry) => entry.pluginId === pluginId)?.schema || [];

const statusOf = (plugin: InstalledPlugin) => {
  if ((pluginDiagnosticCounts.value[plugin.manifest.id] || 0) > 0) return 'error';
  if (plugin.enabled) return 'active';
  if (missingPluginPermissions(plugin).length > 0) return 'pending';
  return 'disabled';
};

const statusLabel = (status: string) => {
  if (status === 'active') return t('pluginStatusActive');
  if (status === 'error') return t('pluginStatusError');
  if (status === 'pending') return t('pluginStatusPending');
  return t('pluginStatusDisabled');
};

const toggleExpanded = (id: string) => {
  const next = new Set(expanded.value);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  expanded.value = next;
};

const handleScan = async () => {
  if (isScanning.value) return;
  isScanning.value = true;
  try {
    const result = await scanPlugins();
    toast(result.ok
      ? (result.skipped > 0
          ? tf('pluginScannedWithSkipped', { count: result.count, skipped: result.skipped })
          : tf('pluginScanned', { count: result.count }))
      : tf('pluginScanFailed', { error: result.error || '' }));
  } finally {
    isScanning.value = false;
  }
};

const requestToggle = (plugin: InstalledPlugin, enabled: boolean) => {
  if (!enabled) {
    togglePlugin(plugin.manifest.id, false);
    toast(tf('pluginDisabledToast', { name: plugin.manifest.name }));
    return;
  }
  if (missingPluginPermissions(plugin).length > 0) {
    pendingEnable.value = plugin;
    return;
  }
  if (togglePlugin(plugin.manifest.id, true)) {
    toast(tf('pluginEnabledToast', { name: plugin.manifest.name }));
  }
};

const confirmEnable = () => {
  const plugin = pendingEnable.value;
  if (!plugin) return;
  grantPluginPermissions(plugin.manifest.id);
  if (togglePlugin(plugin.manifest.id, true)) {
    toast(tf('pluginEnabledToast', { name: plugin.manifest.name }));
  }
  pendingEnable.value = null;
};

const confirmRemove = () => {
  const plugin = pendingRemoval.value;
  if (!plugin) return;
  if (uninstallPlugin(plugin.manifest.id)) {
    toast(tf('pluginUninstalled', { name: plugin.manifest.name }));
  }
  pendingRemoval.value = null;
};

const reloadPlugin = async (plugin: InstalledPlugin) => {
  await handleScan();
  toast(`${t('pluginReloadedToast')} · ${plugin.manifest.name}`);
};

const openPluginFolder = async (plugin?: InstalledPlugin) => {
  // 目标交给 Rust 解析：根目录未知时它按应用根重新计算并创建，不再依赖扫描是否跑过
  const target = plugin?.dir || pluginsDirectoryPath() || undefined;
  try {
    await nativeApi.openPluginDir(target);
  } catch {
    toast(t('pluginFolderUnavailable'));
  }
};

const onPluginThemeChange = (e: Event) => {
  const value = String((e.target as any).value || '');
  props.config.pluginThemeId = !value || value === '__system__' ? undefined : value;
};

const settingValue = (pluginId: string, setting: PluginSettingDescriptor) =>
  getPluginConfigValue(pluginId, setting.key, setting.default);

const onSettingChange = (pluginId: string, setting: PluginSettingDescriptor, e: Event) => {
  const target = e.target as HTMLInputElement;
  let value: unknown = target.checked;
  if (setting.type === 'number') value = Number(target.value);
  else if (setting.type === 'select' || setting.type === 'string') value = target.value;
  setPluginConfigValue(pluginId, setting.key, value);
};

const resetSetting = (pluginId: string, setting: PluginSettingDescriptor) => {
  setPluginConfigValue(pluginId, setting.key, setting.default);
};

const permissionLabel = (permission: PluginPermission) => t(`pluginPerm_${permission.replace(':', '_')}` as any);

const regrant = (plugin: InstalledPlugin) => {
  grantPluginPermissions(plugin.manifest.id);
  toast(tf('pluginEnabledToast', { name: plugin.manifest.name }));
};
</script>

<template>
  <div class="plugin-settings">
    <header class="plugin-header">
      <div>
        <h2 class="plugin-title">{{ t('pluginSettings') }}</h2>
        <p class="plugin-subtitle">{{ t('pluginSettingsSubtitle') }}</p>
      </div>
      <div class="plugin-header-actions">
        <m3e-button variant="outlined" size="small" :disabled="isScanning" @click="handleScan">
          <span slot="icon" class="material-symbols-rounded">{{ isScanning ? 'progress_activity' : 'refresh' }}</span>
          {{ t('pluginActionScan') }}
        </m3e-button>
        <m3e-button variant="outlined" size="small" @click="openPluginFolder()">
          <span slot="icon" class="material-symbols-rounded">folder_open</span>
          {{ t('pluginActionOpenFolder') }}
        </m3e-button>
      </div>
    </header>

    <m3e-tabs class="plugin-tabs density-3" variant="primary">
      <m3e-tab v-for="filter in filters" :key="filter.id" :selected="activeFilter === filter.id"
        @click="activeFilter = filter.id">
        <span>{{ filter.label }}</span>
        <m3e-badge class="plugin-tab-badge">{{ filter.count }}</m3e-badge>
      </m3e-tab>
    </m3e-tabs>

    <m3e-search-bar class="plugin-search" clearable @clear="query = ''">
      <span slot="leading" class="material-symbols-rounded">search</span>
      <input slot="input" v-model="query" :placeholder="t('pluginSearchPlaceholder')" />
    </m3e-search-bar>

    <EmptyState v-if="filteredPlugins.length === 0"
      :icon="pluginList.length === 0 ? 'extension_off' : 'search_off'"
      :text="pluginList.length === 0 ? t('pluginEmptyHint') : t('pluginEmptyPluginList')" />

    <m3e-list v-else class="plugin-list">
      <m3e-list-item v-for="plugin in filteredPlugins" :key="plugin.manifest.id"
        class="plugin-row" :class="{ 'is-disabled': !plugin.enabled }">
        <span slot="leading" class="material-symbols-rounded plugin-row-icon">{{ plugin.manifest.icon || 'extension' }}</span>
        <div class="plugin-row-title-line">
          <span class="plugin-row-title">{{ plugin.manifest.name }}</span>
          <span class="plugin-version">v{{ plugin.manifest.version }}</span>
          <span class="plugin-status" :class="`is-${statusOf(plugin)}`">{{ statusLabel(statusOf(plugin)) }}</span>
        </div>
        <div class="plugin-row-desc">{{ plugin.manifest.description || '—' }}</div>
        <div slot="supporting-text" class="plugin-row-support">
          <div class="plugin-row-meta">
            <span v-if="plugin.manifest.author">{{ plugin.manifest.author }}</span>
            <span class="plugin-perm-count">{{ tf('pluginPermissionsCount', { count: (plugin.manifest.permissions || []).length }) }}</span>
          </div>

          <div v-if="expanded.has(plugin.manifest.id)" class="plugin-row-details">
            <div class="plugin-detail-line"><span class="plugin-detail-key">id</span><code>{{ plugin.manifest.id }}</code></div>
            <div v-if="plugin.dir" class="plugin-detail-line"><span class="plugin-detail-key">{{ t('pluginSourceDir') }}</span><code>{{ plugin.dir }}</code></div>
            <m3e-chip-set v-if="(plugin.manifest.permissions || []).length > 0" class="plugin-perm-chips">
              <m3e-chip v-for="permission in plugin.manifest.permissions || []" :key="permission"
                :class="{ 'is-missing': !plugin.grantedPermissions.includes(permission) }">
                {{ permissionLabel(permission) }}
              </m3e-chip>
            </m3e-chip-set>
            <span v-else class="plugin-muted">{{ t('pluginNoPermissions') }}</span>
            <div v-if="plugin.manifest.runtime === 'isolated'" class="plugin-note">{{ t('pluginIsolatedNote') }}</div>
            <div v-if="missingPluginPermissions(plugin).length > 0" class="plugin-detail-actions">
              <m3e-button variant="tonal" size="small" @click="regrant(plugin)">{{ t('pluginActionRegrant') }}</m3e-button>
            </div>

            <template v-if="themesOf(plugin.manifest.id).length > 0">
              <div class="plugin-subheading">{{ t('pluginSectionThemes') }}</div>
              <m3e-form-field variant="outlined" class="plugin-theme-field">
                <m3e-select panel-class="theme-select-panel" @change="onPluginThemeChange">
                  <m3e-option value="__system__" :selected="!config.pluginThemeId">{{ t('themeSystem') }}</m3e-option>
                  <m3e-option v-for="entry in themesOf(plugin.manifest.id)" :key="entry.theme.id"
                    :value="`${entry.pluginId}:${entry.theme.id}`"
                    :selected="config.pluginThemeId === `${entry.pluginId}:${entry.theme.id}`">
                    {{ entry.theme.name }}
                  </m3e-option>
                </m3e-select>
              </m3e-form-field>
            </template>

            <template v-if="settingsOf(plugin.manifest.id).length > 0">
              <div class="plugin-subheading">{{ t('pluginSectionSettings') }}</div>
              <m3e-list class="plugin-setting-list">
                <m3e-list-item v-for="setting in settingsOf(plugin.manifest.id)" :key="setting.key" class="plugin-setting-row">
                  <div>{{ setting.label }}</div>
                  <div v-if="setting.description" slot="supporting-text" class="plugin-setting-hint">{{ setting.description }}</div>
                  <span slot="trailing" class="plugin-setting-control">
                    <m3e-switch v-if="setting.type === 'boolean'"
                      :checked="!!settingValue(plugin.manifest.id, setting)"
                      @change="(e: Event) => onSettingChange(plugin.manifest.id, setting, e)" />
                    <m3e-select v-else-if="setting.type === 'select'"
                      @change="(e: Event) => onSettingChange(plugin.manifest.id, setting, e)">
                      <m3e-option v-for="option in setting.options || []" :key="option.value" :value="option.value"
                        :selected="settingValue(plugin.manifest.id, setting) === option.value">{{ option.label }}</m3e-option>
                    </m3e-select>
                    <m3e-form-field v-else-if="setting.type === 'number'" variant="outlined" class="plugin-setting-field">
                      <input type="number" :value="settingValue(plugin.manifest.id, setting)" :aria-label="setting.label"
                        :min="setting.min" :max="setting.max" :step="setting.step"
                        @change="(e: Event) => onSettingChange(plugin.manifest.id, setting, e)" />
                    </m3e-form-field>
                    <m3e-form-field v-else variant="outlined" class="plugin-setting-field">
                      <input type="text" :value="settingValue(plugin.manifest.id, setting)" :placeholder="setting.placeholder"
                        :aria-label="setting.label" @change="(e: Event) => onSettingChange(plugin.manifest.id, setting, e)" />
                    </m3e-form-field>
                    <m3e-icon-button size="extra-small" :title="t('pluginSettingReset')" @click="resetSetting(plugin.manifest.id, setting)">
                      <span class="material-symbols-rounded">restart_alt</span>
                    </m3e-icon-button>
                  </span>
                </m3e-list-item>
              </m3e-list>
            </template>
          </div>
        </div>
        <span slot="trailing" class="plugin-row-actions">
          <m3e-switch :checked="plugin.enabled" @change="(e: Event) => requestToggle(plugin, !!(e.target as any).checked)" />
          <m3e-icon-button v-if="!expanded.has(plugin.manifest.id)" size="extra-small" :title="t('pluginActionReloadOne')" @click="reloadPlugin(plugin)">
            <span class="material-symbols-rounded">refresh</span>
          </m3e-icon-button>
          <m3e-icon-button v-if="!expanded.has(plugin.manifest.id)" size="extra-small" :title="t('pluginActionReveal')" @click="openPluginFolder(plugin)">
            <span class="material-symbols-rounded">folder_open</span>
          </m3e-icon-button>
          <m3e-icon-button v-if="!expanded.has(plugin.manifest.id)" size="extra-small" :title="t('pluginActionRemove')" @click="pendingRemoval = plugin">
            <span class="material-symbols-rounded">delete</span>
          </m3e-icon-button>
          <m3e-icon-button size="extra-small" :title="expanded.has(plugin.manifest.id) ? t('pluginActionCollapse') : t('pluginActionDetails')"
            @click="toggleExpanded(plugin.manifest.id)">
            <span class="material-symbols-rounded">{{ expanded.has(plugin.manifest.id) ? 'expand_less' : 'expand_more' }}</span>
          </m3e-icon-button>
        </span>
      </m3e-list-item>
    </m3e-list>

    <PluginPermissionDialog :open="!!pendingEnable" :plugin="pendingEnable"
      @confirm="confirmEnable" @cancel="pendingEnable = null" />

    <AppDialog :open="!!pendingRemoval" @cancel="pendingRemoval = null" @closed="pendingRemoval = null">
      <template #header>
        <span class="plugin-dialog-title-row">
          <span class="material-symbols-rounded plugin-dialog-icon">extension_off</span>
          <span class="plugin-dialog-title">{{ t('pluginRemoveTitle') }}</span>
        </span>
      </template>
      <p class="plugin-dialog-text">{{ tf('pluginRemoveConfirm', { name: pendingRemoval?.manifest.name || '' }) }}</p>
      <template #actions>
        <div class="plugin-dialog-actions">
          <m3e-button variant="text" size="small" @click="pendingRemoval = null">{{ t('cancel') }}</m3e-button>
          <m3e-button variant="filled" size="small" @click="confirmRemove">{{ t('pluginRemove') }}</m3e-button>
        </div>
      </template>
    </AppDialog>
  </div>
</template>

<style scoped>
.plugin-settings {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.plugin-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.plugin-title {
  margin: 0;
  font-size: 1.125rem;
  color: var(--text-color);
}

.plugin-subtitle {
  margin: 4px 0 0;
  color: var(--text-secondary);
  font-size: 0.8125rem;
}

.plugin-header-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.plugin-tabs {
  margin-bottom: 2px;
}

.plugin-tab-badge {
  --m3e-badge-container-color: var(--secondary-container);
  --m3e-badge-color: var(--on-secondary-container);
  --m3e-badge-medium-size: 18px;
  --m3e-badge-medium-font-size: 0.6875rem;
  --m3e-badge-medium-font-weight: 600;
  vertical-align: middle;
}

.plugin-search {
  --m3e-search-bar-container-color: var(--surface-container);
  width: 100%;
}

.plugin-list {
  gap: 8px;
}

.plugin-row {
  --m3e-list-item-container-color: var(--surface-container);
  --m3e-list-item-container-shape: 14px;
  --m3e-list-item-padding-inline: 14px;
  --m3e-list-item-two-line-top-space: 10px;
  --m3e-list-item-two-line-bottom-space: 10px;
  --m3e-list-item-three-line-top-space: 10px;
  --m3e-list-item-three-line-bottom-space: 10px;
}

.plugin-row.is-disabled {
  opacity: 0.82;
}

.plugin-row-icon {
  font-size: 24px;
  color: var(--secondary);
}

.plugin-row-title-line {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.plugin-row-title {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--text-color);
}

.plugin-version {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.plugin-status {
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 0.6875rem;
  background-color: var(--surface-variant);
  color: var(--text-secondary);
}

.plugin-status.is-active {
  background-color: color-mix(in srgb, var(--success) 16%, transparent);
  color: var(--success);
}

.plugin-status.is-error {
  background-color: color-mix(in srgb, var(--error) 14%, transparent);
  color: var(--error);
}

.plugin-status.is-pending {
  background-color: color-mix(in srgb, var(--tertiary) 14%, transparent);
  color: var(--tertiary);
}

.plugin-row-desc {
  margin-top: 2px;
  color: var(--text-secondary);
  font-size: 0.8125rem;
  line-height: 1.5;
}

.plugin-row-support {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.plugin-row-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  color: var(--text-tertiary);
  font-size: 0.6875rem;
}

.plugin-row-actions {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.plugin-row-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid color-mix(in srgb, var(--text-color) 8%, transparent);
}

.plugin-detail-line {
  display: flex;
  gap: 8px;
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.plugin-detail-key {
  min-width: 3.5rem;
  color: var(--text-tertiary);
}

.plugin-detail-line code {
  font-family: var(--font-mono);
  color: var(--text-secondary);
  word-break: break-all;
}

.plugin-perm-chips {
  --m3e-chip-set-spacing: 4px;
}

.plugin-perm-chips .is-missing {
  --m3e-outlined-chip-outline-color: var(--error);
  --m3e-chip-label-text-color: var(--error);
}

.plugin-muted {
  color: var(--text-tertiary);
  font-size: 0.75rem;
}

.plugin-note {
  padding: 8px 10px;
  border-radius: 8px;
  background-color: color-mix(in srgb, var(--tertiary) 8%, transparent);
  color: var(--text-secondary);
  font-size: 0.75rem;
}

.plugin-detail-actions {
  display: flex;
  gap: 8px;
}

.plugin-subheading {
  margin-top: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.plugin-theme-field {
  width: 100%;
  max-width: 18rem;
}

.plugin-setting-list {
  --m3e-list-block-padding: 0px;
}

.plugin-setting-row {
  --m3e-list-item-container-color: transparent;
  --m3e-list-item-padding-inline: 0px;
  --m3e-list-item-one-line-height: 44px;
  --m3e-list-item-two-line-height: 52px;
  font-size: 0.8125rem;
  color: var(--text-color);
}

.plugin-setting-row + .plugin-setting-row {
  border-top: 1px solid color-mix(in srgb, var(--text-color) 7%, transparent);
}

.plugin-setting-control {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.plugin-setting-field {
  width: 10rem;
}

.plugin-setting-field input {
  width: 100%;
}

.plugin-setting-hint {
  color: var(--text-tertiary);
  font-size: 0.75rem;
}

.plugin-dialog-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.plugin-dialog-icon {
  font-size: 20px;
  color: var(--error);
}

.plugin-dialog-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--text-color);
}

.plugin-dialog-text {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.875rem;
  line-height: 1.6;
}

.plugin-dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
