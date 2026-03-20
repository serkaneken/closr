<template>
  <div v-if="content" class="bg-gray-800 rounded-xl p-5 border border-gray-700">
    <div class="flex items-center justify-between mb-3">
      <h3 class="text-sm font-semibold text-gray-300">{{ title }}</h3>
      <button
        @click="copy"
        class="text-xs text-gray-500 hover:text-sky-400 transition-colors flex items-center gap-1"
      >
        {{ copied ? '✓ Kopyalandı' : '📋 Kopyala' }}
      </button>
    </div>
    <div class="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">{{ content }}</div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string
  content: string
}>()

const copied = ref(false)

const copy = async () => {
  await navigator.clipboard.writeText(props.content)
  copied.value = true
  setTimeout(() => { copied.value = false }, 2000)
}
</script>
