<script setup lang="ts">
import { ref } from 'vue';
import { api } from '../api/client';
import type { Machine, Severity } from '../types';

defineProps<{ machines: Machine[] }>();
const emit = defineEmits<{ created: [] }>();

const machineId = ref<number | ''>('');
const severity = ref<Severity | ''>('');
const message = ref('');
const loading = ref(false);
const error = ref('');

async function submit() {
  if (!machineId.value || !severity.value || !message.value.trim()) return;
  loading.value = true;
  error.value = '';
  try {
    await api.createAlert({
      machineId: machineId.value as number,
      severity: severity.value as Severity,
      message: message.value.trim(),
    });
    machineId.value = '';
    severity.value = '';
    message.value = '';
    emit('created');
  } catch {
    error.value = 'Failed to create alert. Please try again.';
  } finally {
    loading.value = false;
  }
}

const isValid = () => Boolean(machineId.value && severity.value && message.value.trim());
</script>

<template>
  <div class="p-4 bg-white rounded-lg border border-gray-200">
    <h2 class="text-base font-semibold text-gray-900 mb-4">Create Alert</h2>

    <div class="flex flex-wrap gap-3 items-end">
      <div class="flex flex-col gap-1">
        <label class="text-xs font-medium text-gray-600">Machine *</label>
        <select
          v-model="machineId"
          class="rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-36"
        >
          <option value="">Select machine</option>
          <option v-for="m in machines" :key="m.id" :value="m.id">{{ m.name }}</option>
        </select>
      </div>

      <div class="flex flex-col gap-1">
        <label class="text-xs font-medium text-gray-600">Severity *</label>
        <select
          v-model="severity"
          class="rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select severity</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
      </div>

      <div class="flex flex-col gap-1 flex-1 min-w-48">
        <label class="text-xs font-medium text-gray-600">Message *</label>
        <input
          v-model="message"
          type="text"
          placeholder="Describe the alert..."
          class="rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          @keyup.enter="submit"
        />
      </div>

      <button
        @click="submit"
        :disabled="!isValid() || loading"
        class="px-4 py-1.5 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {{ loading ? 'Creating...' : 'Create Alert' }}
      </button>
    </div>

    <p v-if="error" class="mt-2 text-sm text-red-600">{{ error }}</p>
  </div>
</template>
