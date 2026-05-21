<script setup lang="ts">
import type { Alert, AlertStatus } from '../types';
import AlertRow from './AlertRow.vue';

defineProps<{ alerts: Alert[] }>();
const emit = defineEmits<{
  statusUpdated: [id: number, status: AlertStatus];
  deleted: [id: number];
}>();
</script>

<template>
  <div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
    <div v-if="alerts.length === 0" class="py-16 text-center text-gray-400 text-sm">
      No alerts match your filters
    </div>
    <div v-else class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Machine</th>
            <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Location</th>
            <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Severity</th>
            <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Message</th>
            <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
            <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Created</th>
            <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-100">
          <AlertRow
            v-for="alert in alerts"
            :key="alert.id"
            :alert="alert"
            @statusUpdated="(id, status) => emit('statusUpdated', id, status)"
            @deleted="(id) => emit('deleted', id)"
          />
        </tbody>
      </table>
    </div>
  </div>
</template>
