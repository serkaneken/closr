<template>
  <div v-if="profile" class="px-3 py-2 bg-gray-800 rounded-lg">
    <div class="flex items-center justify-between mb-1">
      <span class="text-xs text-gray-400">Bu ay</span>
      <span
        :class="profile.plan === 'pro' ? 'text-emerald-400' : 'text-amber-400'"
        class="text-xs font-bold uppercase"
      >
        {{ profile.plan }}
      </span>
    </div>
    <div v-if="profile.plan !== 'pro'" class="text-xs text-gray-300">
      {{ totalUsed }}/30 kullanım
    </div>
    <div v-else class="text-xs text-emerald-400">Sınırsız kullanım ✓</div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

const supabase = useSupabaseClient()
const user = useSupabaseUser()
const { usage, fetchUsage } = useUsage()

const profile = ref<{ plan: string } | null>(null)

const totalUsed = computed(() => {
  return (usage.value.prep ?? 0) + (usage.value.objection ?? 0) + (usage.value.followup ?? 0)
})

onMounted(async () => {
  if (!user.value) return
  const { data } = await supabase
    .from('profiles')
    .select('plan')
    .eq('id', user.value.id)
    .single()
  profile.value = data
  await fetchUsage()
})
</script>
