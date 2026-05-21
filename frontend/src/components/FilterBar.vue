<script setup lang="ts">
import type { AlertStatus, Machine, Severity } from '../types';

const props = defineProps<{
  machines: Machine[];
  machineId: number | '';
  severity: Severity | '';
  status: AlertStatus | '';
}>();

const emit = defineEmits<{
  'update:machineId': [value: number | ''];
  'update:severity': [value: Severity | ''];
  'update:status': [value: AlertStatus | ''];
}>();
</script>

<template>
  <div class="flex flex-wrap gap-4 p-4 bg-white rounded-lg border border-gray-200">
    <div class="flex items-center gap-2">
      <label class="text-sm font-medium text-gray-700">Machine</label>
      <select
        :key="'machine-' + props.machineId"
        :value="props.machineId"
        @change="emit('update:machineId', ($event.target as HTMLSelectElement).value === '' ? '' : Number(($event.target as HTMLSelectElement).value))"
        class="rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All machines</option>
        <option v-for="m in machines" :key="m.id" :value="m.id">{{ m.name }}</option>
      </select>
    </div>

    <div class="flex items-center gap-2">
      <label class="text-sm font-medium text-gray-700">Severity</label>
      <select
        :key="'severity-' + props.severity"
        :value="props.severity"
        @change="emit('update:severity', ($event.target as HTMLSelectElement).value as Severity | '')"
        class="rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All severities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
        <option value="critical">Critical</option>
      </select>
    </div>

    <div class="flex items-center gap-2">
      <label class="text-sm font-medium text-gray-700">Status</label>
      <select
        :key="'status-' + props.status"
        :value="props.status"
        @change="emit('update:status', ($event.target as HTMLSelectElement).value as AlertStatus | '')"
        class="rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All statuses</option>
        <option value="open">Open</option>
        <option value="acknowledged">Acknowledged</option>
        <option value="resolved">Resolved</option>
      </select>
    </div>

    <button
      v-if="props.machineId !== '' || props.severity !== '' || props.status !== ''"
      @click="emit('update:machineId', ''); emit('update:severity', ''); emit('update:status', '')"
      class="text-sm text-gray-500 hover:text-gray-700 underline"
    >
      Clear filters
    </button>
  </div>
</template>
