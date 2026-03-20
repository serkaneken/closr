<template>
  <div class="p-8 max-w-3xl mx-auto">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-white">🛡️ İtiraz Kırıcı</h1>
      <p class="text-gray-400 text-sm mt-1">Gelen itiraza anında kültüre uygun yanıt üret</p>
    </div>

    <form @submit.prevent="generate" class="space-y-5 mb-8">
      <div>
        <label class="block text-xs text-gray-400 mb-1.5">Gelen İtiraz</label>
        <textarea v-model="form.objection" rows="3" required placeholder='"Şu an bütçemiz yok" veya "Rakibinizle çalışıyoruz"...'
          class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-sky-500 transition-colors resize-none" />
      </div>

      <div>
        <label class="block text-xs text-gray-400 mb-1.5">Ürün / Hizmet</label>
        <input v-model="form.product" type="text" placeholder="Ne satıyorsun?"
          class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-sky-500 transition-colors" />
      </div>

      <div>
        <label class="block text-xs text-gray-400 mb-2">Müşteri Kültürü</label>
        <CountryStrip v-model="form.country" />
      </div>

      <div v-if="error" class="text-red-400 text-sm bg-red-900/20 border border-red-900/50 rounded-lg px-4 py-3">
        {{ error }}
      </div>

      <button type="submit" :disabled="loading"
        class="w-full bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition-colors">
        {{ loading ? 'Yanıt Üretiliyor...' : 'İtirazı Kır →' }}
      </button>
    </form>

    <div v-if="result" class="space-y-4">
      <OutputBlock title="🎯 Hızlı Yanıt" :content="sections.quick" />
      <OutputBlock title="💡 Detaylı Strateji" :content="sections.strategy" />
      <OutputBlock title="🔄 Alternatif Yanıtlar" :content="sections.alternatives" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'

definePageMeta({ layout: 'app', middleware: 'auth' })

const { generate: callClaude, parseSection, loading, error } = useClaude()

const form = reactive({
  objection: '',
  product: '',
  country: 'TR',
})

const result = ref<string | null>(null)
const sections = computed(() => ({
  quick: parseSection(result.value ?? '', 'Hızlı Yanıt'),
  strategy: parseSection(result.value ?? '', 'Detaylı Strateji'),
  alternatives: parseSection(result.value ?? '', 'Alternatif Yanıtlar'),
}))

const generate = async () => {
  const prompt = `Satış uzmanı olarak bu itiraza ${form.country} kültürüne uygun yanıt ver.

İtiraz: "${form.objection}"
${form.product ? `Ürün/Hizmet: ${form.product}` : ''}

Formatlı yanıt:

### Hızlı Yanıt
[Hemen söyleyebileceğin 1-2 cümle]

### Detaylı Strateji
[İtirazın arkasındaki gerçek endişe ve nasıl ele alınacağı]

### Alternatif Yanıtlar
[2-3 farklı yaklaşım seçeneği]`

  result.value = await callClaude(prompt, 'objection', form.country)
}
</script>
