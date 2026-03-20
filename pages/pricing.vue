<template>
  <div class="min-h-screen bg-gray-950 py-24 px-8">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-16">
        <h1 class="text-4xl font-black text-white mb-4">Basit Fiyatlandırma</h1>
        <p class="text-gray-400">Ücretsiz başla, işe yararsa yükselt</p>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <!-- Free -->
        <div class="bg-gray-900 rounded-2xl p-8 border border-gray-800">
          <h2 class="text-xl font-bold text-white mb-2">Free</h2>
          <div class="text-4xl font-black text-white mb-6">$0<span class="text-lg text-gray-500 font-normal">/ay</span></div>
          <ul class="space-y-3 mb-8">
            <li v-for="item in freeFeatures" :key="item" class="flex items-center gap-3 text-sm text-gray-300">
              <span class="text-emerald-400">✓</span>{{ item }}
            </li>
          </ul>
          <NuxtLink to="/login" class="block text-center px-6 py-3 border border-gray-700 text-gray-300 hover:border-gray-600 rounded-xl transition-colors">
            Başla
          </NuxtLink>
        </div>

        <!-- Pro -->
        <div class="bg-gradient-to-br from-sky-900/40 to-gray-900 rounded-2xl p-8 border border-sky-700/50 relative">
          <div class="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-sky-600 text-white text-xs font-bold rounded-full">
            POPÜLER
          </div>
          <h2 class="text-xl font-bold text-white mb-2">Pro</h2>
          <div class="text-4xl font-black text-white mb-6">$29<span class="text-lg text-gray-400 font-normal">/ay</span></div>
          <ul class="space-y-3 mb-8">
            <li v-for="item in proFeatures" :key="item" class="flex items-center gap-3 text-sm text-gray-300">
              <span class="text-emerald-400">✓</span>{{ item }}
            </li>
          </ul>
          <button
            @click="checkout"
            :disabled="loading"
            class="w-full px-6 py-3 bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-colors"
          >
            {{ loading ? '...' : "Pro'ya Geç →" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const loading = ref(false)
const user = useSupabaseUser()

const freeFeatures = [
  'Görüşme Hazırlık — 10/ay',
  'İtiraz Kırıcı — 10/ay',
  'Takip Mesajı — 10/ay',
  'Sadece Türkiye kültürü',
  'Maksimum 5 deal',
]

const proFeatures = [
  'Sınırsız Görüşme Hazırlık',
  'Sınırsız İtiraz Kırıcı',
  'Sınırsız Takip Mesajı',
  'Tüm kültür modları (8 ülke)',
  'Sınırsız deal takibi',
  'Performans dashboard',
  'Öncelikli destek',
]

const checkout = async () => {
  if (!user.value) {
    await navigateTo('/login')
    return
  }
  loading.value = true
  try {
    const { url } = await $fetch<{ url: string }>('/api/stripe/checkout', { method: 'POST' })
    if (url) window.location.href = url
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}
</script>
