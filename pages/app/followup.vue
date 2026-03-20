<template>
  <div class="p-8 max-w-3xl mx-auto">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-white">📩 Takip Mesajı</h1>
      <p class="text-gray-400 text-sm mt-1">Görüşme sonrası doğru tonda takip yaz</p>
    </div>

    <form @submit.prevent="generate" class="space-y-5 mb-8">
      <div class="grid md:grid-cols-2 gap-5">
        <div>
          <label class="block text-xs text-gray-400 mb-1.5">Müşteri Adı</label>
          <input v-model="form.name" type="text" required placeholder="Ahmet Bey"
            class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-sky-500 transition-colors" />
        </div>
        <div>
          <label class="block text-xs text-gray-400 mb-1.5">Kanal</label>
          <select v-model="form.channel"
            class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-sky-500 transition-colors">
            <option value="email">E-posta</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="linkedin">LinkedIn</option>
          </select>
        </div>
      </div>

      <div>
        <label class="block text-xs text-gray-400 mb-1.5">Görüşme Özeti</label>
        <textarea v-model="form.summary" rows="3" required placeholder="Görüşmede ne konuştunuz? Sonuç ne oldu?"
          class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-sky-500 transition-colors resize-none" />
      </div>

      <div>
        <label class="block text-xs text-gray-400 mb-1.5">Bir Sonraki Adım</label>
        <input v-model="form.nextStep" type="text" placeholder="Demo, teklif, karar..."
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
        {{ loading ? 'Yazılıyor...' : 'Mesaj Oluştur →' }}
      </button>
    </form>

    <div v-if="result" class="space-y-4">
      <OutputBlock title="📝 Takip Mesajı" :content="sections.message" />
      <OutputBlock title="💡 Zamanlama Önerisi" :content="sections.timing" />
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'app', middleware: 'auth' })

const { generate: callClaude, parseSection, loading, error } = useClaude()

const form = reactive({
  name: '',
  channel: 'email',
  summary: '',
  nextStep: '',
  country: 'TR',
})

const result = ref<string | null>(null)
const sections = computed(() => ({
  message: parseSection(result.value ?? '', 'Takip Mesajı'),
  timing: parseSection(result.value ?? '', 'Zamanlama Önerisi'),
}))

const channelNames: Record<string, string> = {
  email: 'e-posta',
  whatsapp: 'WhatsApp mesajı',
  linkedin: 'LinkedIn mesajı',
}

const generate = async () => {
  const prompt = `Satış görüşmesi sonrası ${form.country} kültürüne uygun ${channelNames[form.channel]} yaz.

Müşteri: ${form.name}
Görüşme özeti: ${form.summary}
${form.nextStep ? `Bir sonraki adım: ${form.nextStep}` : ''}

Formatlı yanıt:

### Takip Mesajı
[${channelNames[form.channel]} — hazır, kopyalanabilir]

### Zamanlama Önerisi
[Ne zaman gönderilmeli, neden]`

  result.value = await callClaude(prompt, 'followup', form.country)
}
</script>
