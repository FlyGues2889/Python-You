<script setup lang="ts">
import AppDialog from './AppDialog.vue';
import { computed } from 'vue';
import { useI18n } from '../utils/i18n';
import type { InstalledPlugin, PluginPermission } from '../types/plugin';
import EmptyState from './selfComponents/emptyState.vue';

const props = defineProps<{
  open: boolean;
  plugin: InstalledPlugin | null;
}>();

const emit = defineEmits<{
  (e: 'confirm'): void;
  (e: 'cancel'): void;
}>();

const { t } = useI18n();

const permissions = computed<PluginPermission[]>(() => props.plugin?.manifest.permissions || []);
const permissionLabel = (permission: PluginPermission) => t(`pluginPerm_${permission.replace(':', '_')}` as any);
const permissionIcon = (permission: PluginPermission) => {
  if (permission.startsWith('workspace:')) return 'folder';
  if (permission.startsWith('editor:')) return 'edit_note';
  if (permission.startsWith('ui:')) return 'widgets';
  if (permission.startsWith('theme:')) return 'palette';
  if (permission.startsWith('tutorials:')) return 'school';
  if (permission === 'python:run') return 'play_circle';
  if (permission === 'storage') return 'database';
  return 'extension';
};
</script>

<template>
  <AppDialog class="permission-dialog" :open="open" @cancel="emit('cancel')" @closed="emit('cancel')">
    <template #header>
      <span class="permission-title-row">
        <span class="material-symbols-rounded permission-title-icon">shield_person</span>
        <span class="permission-title">{{ t('pluginEnableTitle') }}</span>
      </span>
    </template>

    <div class="permission-body">
      <p class="permission-lead">
        {{ t('pluginEnableMessage').replace('{name}', plugin?.manifest.name || '') }}
      </p>

      <m3e-list v-if="permissions.length > 0" variant="segmented" class="permission-list">
        <m3e-list-item v-for="permission in permissions" :key="permission">
          <span slot="leading" class="material-symbols-rounded permission-item-icon">{{ permissionIcon(permission) }}</span>
          <span>{{ permissionLabel(permission) }}</span>
          <span slot="supporting-text">{{ permission }}</span>
        </m3e-list-item>
      </m3e-list>
      <EmptyState v-else icon="lock_open" :text="t('pluginNoPermissions')" />

      <m3e-callout variant="error" class="permission-warning">
        <span slot="icon" class="material-symbols-rounded">warning</span>
        <span slot="label">{{ t('pluginTrustedWarningTitle') }}</span>
        {{ t('pluginTrustedWarning') }}
      </m3e-callout>
    </div>

    <template #actions>
      <div class="permission-actions">
        <m3e-button variant="text" size="small" @click="emit('cancel')">{{ t('cancel') }}</m3e-button>
        <m3e-button variant="filled" size="small" @click="emit('confirm')">{{ t('pluginEnableConfirm') }}</m3e-button>
      </div>
    </template>
  </AppDialog>
</template>

<style scoped>
.permission-dialog {
  --m3e-dialog-max-width: 40rem;
}

.permission-title-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.permission-title-icon {
  font-size: 1.25rem;
  color: var(--secondary);
}

.permission-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-color);
}

.permission-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.permission-lead {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.875rem;
  line-height: 1.6;
}

.permission-list {
  max-height: 14rem;
  --m3e-segmented-list-segment-gap: 4px;
  --m3e-segmented-list-item-container-color: var(--surface-container);
}

.permission-item-label {
  font-size: 0.8125rem;
  color: var(--text-color);
}

.permission-item-key {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.permission-warning {
  margin: 0;
  --m3e-callout-content-font-size: 0.75rem;
}

.permission-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
