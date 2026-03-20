<template>
  <div class="flex flex-wrap gap-2">
    <button
      v-for="c in countries"
      :key="c.code"
      @click="$emit('update:modelValue', c.code)"
      :class="[
        'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border',
        modelValue === c.code
          ? 'bg-sky-600 border-sky-500 text-white'
          : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600 hover:text-gray-300'
      ]"
    >
      {{ c.flag }} {{ c.name }}
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{ modelValue: string }>()
defineEmits(['update:modelValue'])

const countries = [
  { code: 'TR', flag: '🇹🇷', name: 'Türkiye' },
  { code: 'US', flag: '🇺🇸', name: 'Amerika' },
  { code: 'DE', flag: '🇩🇪', name: 'Almanya' },
  { code: 'AE', flag: '🇦🇪', name: 'BAE' },
  { code: 'JP', flag: '🇯🇵', name: 'Japonya' },
  { code: 'FR', flag: '🇫🇷', name: 'Fransa' },
  { code: 'GB', flag: '🇬🇧', name: 'İngiltere' },
  { code: 'SA', flag: '🇸🇦', name: 'Suudi' },
]
</script>
