<template>
  <div class="p-8 max-w-4xl mx-auto">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-white">📊 Performans</h1>
      <p class="text-gray-400 text-sm mt-1">Bu ayki kullanım istatistiklerin</p>
    </div>

    <div v-if="!isPro" class="text-center py-16">
      <div class="text-6xl mb-6">🔒</div>
      <h2 class="text-xl font-bold text-white mb-3">Pro özelliği</h2>
      <p class="text-gray-400 mb-6">Performans dashboard'ı sadece Pro kullanıcılara açık.</p>
      <NuxtLink to="/pricing" class="px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-xl transition-colors">
        Pro'ya Geç →
      </NuxtLink>
    </div>

    <div v-else>
      <div class="grid md:grid-cols-3 gap-6 mb-8">
        <div v-for="stat in stats" :key="stat.label" class="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div class="text-3xl mb-2">{{ stat.icon }}</div>
          <div class="text-3xl font-black text-white mb-1">{{ stat.value }}</div>
          <div class="text-sm text-gray-400">{{ stat.label }}</div>
        </div>
      </div>

      <div class="bg-gray-900 rounded-2xl p-6 border border-gray-800">
        <h3 class="text-white font-semibold mb-4">Araç Kullanımı (Bu Ay)</h3>
        <div class="space-y-3">
          <div v-for="tool in toolStats" :key="tool.name">
            <div class="flex justify-between text-sm mb-1">
              <span class="text-gray-400">{{ tool.name }}</span>
              <span class="text-white">{{ tool.count }}</span>
            </div>
            <div class="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div class="h-full bg-sky-600 rounded-full transition-all" :style="{ width: `${Math.min(tool.count * 10, 100)}%` }"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'

definePageMeta({ layout: 'app', middleware: 'auth' })

const supabase = useSupabaseClient()
const user = useSupabaseUser()
const { usage, fetchUsage } = useUsage()

const isPro = ref(false)
const dealStats = ref({ total: 0, won: 0, active: 0 })

onMounted(async () => {
  if (!user.value) return

  const { data: profile } = await supabase.from('profiles').select('plan').eq('id', user.value.id).single()
  isPro.value = profile?.plan === 'pro'

  if (isPro.value) {
    await fetchUsage()
    const { data: dealsData } = await supabase.from('deals').select('status').eq('user_id', user.value.id)
    dealStats.value.total = dealsData?.length ?? 0
    dealStats.value.won = dealsData?.filter((d: { status: string }) => d.status === 'won').length ?? 0
    dealStats.value.active = dealsData?.filter((d: { status: string }) => d.status === 'active').length ?? 0
  }
})

const totalUsage = computed(() => (usage.value.prep ?? 0) + (usage.value.objection ?? 0) + (usage.value.followup ?? 0))

const stats = computed(() => [
  { icon: '🤖', value: totalUsage.value, label: 'AI Kullanımı' },
  { icon: '💼', value: dealStats.value.active, label: 'Aktif Deal' },
  { icon: '🏆', value: dealStats.value.won, label: 'Kazanılan Deal' },
])

const toolStats = computed(() => [
  { name: '🎯 Görüşme Hazırlık', count: usage.value.prep ?? 0 },
  { name: '🛡️ İtiraz Kırıcı', count: usage.value.objection ?? 0 },
  { name: '📩 Takip Mesajı', count: usage.value.followup ?? 0 },
])
</script>
