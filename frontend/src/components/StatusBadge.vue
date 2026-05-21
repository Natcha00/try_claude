<script setup lang="ts">
defineProps<{ value: string; type: 'severity' | 'status' }>();

const severityColors: Record<string, string> = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-orange-100 text-orange-800',
  critical: 'bg-red-100 text-red-800',
};

const statusColors: Record<string, string> = {
  open: 'bg-blue-100 text-blue-800',
  acknowledged: 'bg-yellow-100 text-yellow-800',
  resolved: 'bg-gray-100 text-gray-600',
};
</script>

<template>
  <span
    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize"
    :class="type === 'severity' ? severityColors[value] : statusColors[value]"
  >
    {{ value }}
  </span>
</template>
