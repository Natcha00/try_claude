<script setup lang="ts">
import { ref } from 'vue';
import type { Alert, AlertStatus } from '../types';
import StatusBadge from './StatusBadge.vue';

const props = defineProps<{ alert: Alert }>();
const emit = defineEmits<{
  statusUpdated: [id: number, status: AlertStatus];
  deleted: [id: number];
}>();

type PendingAction = 'acknowledge' | 'resolve' | 'delete';
const pendingAction = ref<PendingAction | null>(null);

const btnBase =
  'inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold shadow-sm border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed';

function formatDate(iso: string) {
  const TH_OFFSET_MS = 7 * 60 * 60 * 1000;
  return new Date(new Date(iso).getTime() + TH_OFFSET_MS).toLocaleString('th-TH', {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'Asia/Bangkok',
  });
}

function cancelPending() {
  pendingAction.value = null;
}

function requestAction(action: PendingAction) {
  if (pendingAction.value === action) {
    if (action === 'delete') {
      emit('deleted', props.alert.id);
    } else if (action === 'acknowledge') {
      emit('statusUpdated', props.alert.id, 'acknowledged');
    } else {
      emit('statusUpdated', props.alert.id, 'resolved');
    }
    pendingAction.value = null;
  } else {
    pendingAction.value = action;
  }
}

const confirmLabels: Record<PendingAction, string> = {
  acknowledge: 'Confirm acknowledge?',
  resolve: 'Confirm resolve?',
  delete: 'Confirm delete?',
};
</script>

<template>
  <tr class="hover:bg-gray-50 transition-colors">
    <td class="px-4 py-3 text-sm font-medium text-gray-900">{{ alert.machine?.name }}</td>
    <td class="px-4 py-3 text-sm text-gray-500">{{ alert.machine?.location }}</td>
    <td class="px-4 py-3">
      <StatusBadge :value="alert.severity" type="severity" />
    </td>
    <td class="px-4 py-3 text-sm text-gray-700 max-w-xs">{{ alert.message }}</td>
    <td class="px-4 py-3">
      <StatusBadge :value="alert.status" type="status" />
    </td>
    <td class="px-4 py-3 text-xs text-gray-400">{{ formatDate(alert.createdAt) }}</td>
    <td class="px-4 py-3">
      <div v-if="pendingAction" class="flex flex-wrap items-center gap-2">
        <span class="text-xs text-gray-600">{{ confirmLabels[pendingAction] }}</span>
        <button
          type="button"
          @click="requestAction(pendingAction)"
          :class="[
            btnBase,
            pendingAction === 'delete'
              ? 'bg-red-600 text-white border-red-600 hover:bg-red-700 focus:ring-red-500'
              : pendingAction === 'acknowledge'
                ? 'bg-amber-500 text-white border-amber-500 hover:bg-amber-600 focus:ring-amber-400'
                : 'bg-green-600 text-white border-green-600 hover:bg-green-700 focus:ring-green-500',
          ]"
        >
          Confirm
        </button>
        <button
          type="button"
          @click="cancelPending"
          :class="[btnBase, 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 focus:ring-gray-400']"
        >
          Cancel
        </button>
      </div>
      <div v-else class="flex flex-wrap items-center gap-2">
        <button
          v-if="alert.status === 'open'"
          type="button"
          @click="requestAction('acknowledge')"
          :class="[btnBase, 'bg-amber-500 text-white border-amber-500 hover:bg-amber-600 focus:ring-amber-400']"
        >
          Acknowledge
        </button>
        <button
          v-if="alert.status === 'acknowledged'"
          type="button"
          @click="requestAction('resolve')"
          :class="[btnBase, 'bg-green-600 text-white border-green-600 hover:bg-green-700 focus:ring-green-500']"
        >
          Resolve
        </button>
        <button
          type="button"
          @click="requestAction('delete')"
          :class="[btnBase, 'bg-white text-red-700 border-red-300 hover:bg-red-50 focus:ring-red-400']"
        >
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Delete
        </button>
      </div>
    </td>
  </tr>
</template>
