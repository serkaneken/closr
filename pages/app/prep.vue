<template>
  <div class="p-8 max-w-3xl mx-auto">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-white">🎯 Görüşme Hazırlık</h1>
      <p class="text-gray-400 text-sm mt-1">Görüşme öncesi stratejini saniyeler içinde oluştur</p>
    </div>

    <div v-if="upgraded" class="mb-6 p-4 bg-emerald-900/30 border border-emerald-700/50 rounded-xl text-emerald-400 text-sm">
      🎉 Pro'ya geçiş başarılı! Artık sınırsız kullanıma sahipsin.
    </div>

    <form @submit.prevent="generate" class="space-y-5 mb-8">
      <div class="grid md:grid-cols-2 gap-5">
        <div>
          <label class="block text-xs text-gray-400 mb-1.5">Müşteri / Şirket Adı</label>
          <input v-model="form.name" type="text" required placeholder="Ahmet Bey / Acme Corp"
            class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-sky-500 transition-colors" />
        </div>
        <div>
          <label class="block text-xs text-gray-400 mb-1.5">Sektör</label>
          <input v-model="form.sector" type="text" placeholder="Fintech, SaaS, Perakende..."
            class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-sky-500 transition-colors" />
        </div>
      </div>

      <div>
        <label class="block text-xs text-gray-400 mb-1.5">Ürün / Hizmet</label>
        <input v-model="form.product" type="text" required placeholder="Ne satıyorsun?"
          class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-sky-500 transition-colors" />
      </div>

      <div>
        <label class="block text-xs text-gray-400 mb-2">Hedef Kültür</label>
        <CountryStrip v-model="form.country" />
      </div>

      <div>
        <label class="block text-xs text-gray-400 mb-1.5">Ek Notlar (opsiyonel)</label>
        <textarea v-model="form.notes" rows="3" placeholder="Önceki görüşmeler, özel durumlar..."
          class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-sky-500 transition-colors resize-none" />
      </div>

      <div v-if="error" class="text-red-400 text-sm bg-red-900/20 border border-red-900/50 rounded-lg px-4 py-3">
        {{ error }}
        <NuxtLink v-if="error.includes('limit')" to="/pricing" class="ml-2 underline text-red-300">Upgrade →</NuxtLink>
      </div>

      <button type="submit" :disabled="loading"
        class="w-full bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition-colors">
        {{ loading ? 'Hazırlanıyor...' : 'Strateji Oluştur →' }}
      </button>
    </form>

    <div v-if="result" class="space-y-4">
      <OutputBlock title="🔍 Müşteri Analizi" :content="sections.analysis" />
      <OutputBlock title="💡 Kültürel İpuçları" :content="sections.cultural" />
      <OutputBlock title="🗣️ Açılış Cümleleri" :content="sections.openers" />
      <OutputBlock title="⚠️ Beklenen İtirazlar" :content="sections.objections" />
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'app', middleware: 'auth' })

const route = useRoute()
const { generate: callClaude, parseSection, loading, error } = useClaude()

const upgraded = computed(() => route.query.upgraded === 'true')

const form = reactive({
  name: '',
  sector: '',
  product: '',
  country: 'TR',
  notes: '',
})

const result = ref<string | null>(null)
const sections = computed(() => ({
  analysis: parseSection(result.value ?? '', 'Müşteri Analizi'),
  cultural: parseSection(result.value ?? '', 'Kültürel İpuçları'),
  openers: parseSection(result.value ?? '', 'Açılış Cümleleri'),
  objections: parseSection(result.value ?? '', 'Beklenen İtirazlar'),
}))

const countryNames: Record<string, string> = {
  TR: 'Türk', US: 'Amerikan', DE: 'Alman', AE: 'BAE', JP: 'Japon', FR: 'Fransız', GB: 'İngiliz', SA: 'Suudi'
}

const generate = async () => {
  const prompt = `Sen deneyimli bir satış koçusun. ${form.country} kültürüne göre satış görüşmesi hazırlığı yap.

Müşteri: ${form.name}
Sektör: ${form.sector || 'Belirtilmedi'}
Ürün/Hizmet: ${form.product}
Kültür: ${countryNames[form.country] || form.country}
${form.notes ? `Ek bilgi: ${form.notes}` : ''}

Aşağıdaki formatta yanıt ver:

### Müşteri Analizi
[Müşteri profili ve ihtiyaç analizi]

### Kültürel İpuçları
[Bu kültüre özgü satış ipuçları, dikkat edilmesi gerekenler]

### Açılış Cümleleri
[3-4 farklı açılış cümlesi seçeneği]

### Beklenen İtirazlar
[Muhtemel itirazlar ve kısa yanıt stratejileri]`

  result.value = await callClaude(prompt, 'prep', form.country)
}
</script>
