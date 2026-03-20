export const useClaude = () => {
  const loading = ref(false)
  const error = ref<string | null>(null)

  const generate = async (prompt: string, tool: string, country: string) => {
    loading.value = true
    error.value = null
    try {
      const { text } = await $fetch<{ text: string }>('/api/claude', {
        method: 'POST',
        body: { prompt, tool, country }
      })
      return text
    } catch (e: any) {
      error.value = e.data?.message ?? 'Bir hata oluştu.'
      return null
    } finally {
      loading.value = false
    }
  }

  const parseSection = (text: string, tag: string) => {
    const re = new RegExp(`###\\s*${tag}[\\s\\S]*?(?=###|$)`, 'i')
    const m = text.match(re)
    return m ? m[0].replace(new RegExp(`###\\s*${tag}`, 'i'), '').trim() : ''
  }

  return { generate, parseSection, loading, error }
}
