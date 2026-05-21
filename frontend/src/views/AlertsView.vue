<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { api } from '../api/client';
import type { Alert, AlertStatus, Machine, Severity } from '../types';
import FilterBar from '../components/FilterBar.vue';
import AlertForm from '../components/AlertForm.vue';
import AlertTable from '../components/AlertTable.vue';

const machines = ref<Machine[]>([]);
const alerts = ref<Alert[]>([]);
const loading = ref(false);
const error = ref('');

const filterMachineId = ref<number | ''>('');
const filterSeverity = ref<Severity | ''>('');
const filterStatus = ref<AlertStatus | ''>('');

async function fetchAlerts() {
  loading.value = true;
  error.value = '';
  try {
    alerts.value = await api.getAlerts({
      machineId: filterMachineId.value || undefined,
      severity: filterSeverity.value || undefined,
      status: filterStatus.value || undefined,
    });
  } catch {
    error.value = 'Failed to load alerts.';
  } finally {
    loading.value = false;
  }
}

async function handleStatusUpdate(id: number, status: AlertStatus) {
  try {
    await api.updateStatus(id, status);
    await fetchAlerts();
  } catch {
    error.value = 'Failed to update status.';
  }
}

async function handleDelete(id: number) {
  try {
    await api.deleteAlert(id);
    await fetchAlerts();
  } catch {
    error.value = 'Failed to delete alert.';
  }
}

watch([filterMachineId, filterSeverity, filterStatus], fetchAlerts);

onMounted(async () => {
  try {
    machines.value = await api.getMachines();
  } catch {
    error.value = 'Failed to load machines.';
  }
  await fetchAlerts();
});
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Header -->
    <header class="bg-white border-b border-gray-200 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-3">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span class="text-lg font-semibold text-gray-900">Machine Alert Log</span>
        </div>
        <span class="text-sm text-gray-400">|</span>
        <span class="text-sm text-gray-500">Qonnect IIoT Platform</span>
      </div>
    </header>

    <!-- Main content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-4">
      <AlertForm :machines="machines" @created="fetchAlerts" />
      <FilterBar
        :machines="machines"
        :machineId="filterMachineId"
        :severity="filterSeverity"
        :status="filterStatus"
        @update:machineId="filterMachineId = $event"
        @update:severity="filterSeverity = $event"
        @update:status="filterStatus = $event"
      />

      <!-- Error banner -->
      <div v-if="error" class="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex justify-between items-center">
        {{ error }}
        <button @click="error = ''" class="text-red-400 hover:text-red-600 ml-4">✕</button>
      </div>

      <!-- Alert count -->
      <div class="text-sm text-gray-500">
        <span v-if="loading">Loading...</span>
        <span v-else>{{ alerts.length }} alert{{ alerts.length !== 1 ? 's' : '' }}</span>
      </div>

      <AlertTable
        :alerts="alerts"
        @statusUpdated="handleStatusUpdate"
        @deleted="handleDelete"
      />
    </main>
  </div>
</template>
