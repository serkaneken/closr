export const useUsage = () => {
  const usage = ref<Record<string, number>>({})
  const loading = ref(false)

  const fetchUsage = async () => {
    loading.value = true
    try {
      const data = await $fetch<Record<string, number>>('/api/usage')
      usage.value = data
    } catch (e) {
      console.error('Usage fetch error:', e)
    } finally {
      loading.value = false
    }
  }

  const canUse = (tool: string, plan: string) => {
    if (plan === 'pro') return true
    return (usage.value[tool] ?? 0) < 10
  }

  return { usage, loading, fetchUsage, canUse }
}
