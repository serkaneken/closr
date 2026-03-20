<template>
  <div class="min-h-screen bg-gray-950">
    <!-- Hero -->
    <header class="relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-sky-900/20 to-gray-950"></div>
      <nav class="relative flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <span class="text-2xl font-bold text-sky-400">Closr</span>
        <div class="flex items-center gap-4">
          <NuxtLink to="/pricing" class="text-sm text-gray-400 hover:text-white">Fiyatlar</NuxtLink>
          <NuxtLink to="/login" class="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-sm rounded-lg transition-colors">
            Başla
          </NuxtLink>
        </div>
      </nav>

      <div class="relative text-center px-8 py-24 max-w-4xl mx-auto">
        <div class="inline-flex items-center gap-2 px-4 py-2 bg-sky-900/30 border border-sky-800/50 rounded-full text-sky-400 text-sm mb-8">
          <span>🚀</span>
          <span>AI destekli satış zekası</span>
        </div>
        <h1 class="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
          Daha az hazırlık,<br>
          <span class="text-sky-400">daha fazla kapanan deal</span>
        </h1>
        <p class="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Closr, satış görüşmelerinizi kültürel zekayla destekler. Hazırlık, itiraz yönetimi ve takip — hepsi saniyeler içinde.
        </p>
        <NuxtLink
          to="/login"
          class="inline-flex items-center gap-2 px-8 py-4 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-xl transition-colors text-lg"
        >
          Ücretsiz Dene →
        </NuxtLink>
        <p class="text-sm text-gray-500 mt-4">Kredi kartı gerekmez · 10 ücretsiz kullanım</p>
      </div>
    </header>

    <!-- Features -->
    <section class="py-24 px-8 max-w-6xl mx-auto">
      <div class="grid md:grid-cols-3 gap-8">
        <div v-for="feat in features" :key="feat.title" class="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-sky-800/50 transition-colors">
          <div class="text-4xl mb-4">{{ feat.icon }}</div>
          <h3 class="text-lg font-bold text-white mb-2">{{ feat.title }}</h3>
          <p class="text-gray-400 text-sm leading-relaxed">{{ feat.desc }}</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-24 px-8 text-center">
      <div class="max-w-2xl mx-auto bg-gradient-to-br from-sky-900/30 to-gray-900 rounded-3xl p-12 border border-sky-800/30">
        <h2 class="text-3xl font-bold text-white mb-4">Bugün başla</h2>
        <p class="text-gray-400 mb-8">Free plan ile hemen dene, işe yararsa Pro'ya geç.</p>
        <NuxtLink to="/login" class="inline-flex items-center gap-2 px-8 py-4 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-xl transition-colors">
          Ücretsiz Hesap Oluştur →
        </NuxtLink>
      </div>
    </section>

    <footer class="text-center py-8 text-gray-600 text-sm border-t border-gray-900">
      © 2025 Closr · <NuxtLink to="/pricing" class="hover:text-gray-400">Fiyatlar</NuxtLink>
    </footer>
  </div>
</template>

<script setup lang="ts">
const features = [
  {
    icon: '🎯',
    title: 'Görüşme Hazırlık',
    desc: 'Müşteri adını, sektörünü ve ülkesini gir. Kültürel ipuçları, itiraz tahminleri ve açılış cümlelerini al.'
  },
  {
    icon: '🛡️',
    title: 'İtiraz Kırıcı',
    desc: '"Pahalı" ya da "şu an bütçemiz yok" gibi itirazlara anında kültüre uygun yanıtlar üret.'
  },
  {
    icon: '📩',
    title: 'Takip Mesajı',
    desc: 'Görüşme sonrası doğru tonda, kişiselleştirilmiş takip e-postası veya WhatsApp mesajı oluştur.'
  }
]
</script>
