<template>
  <div class="p-8 max-w-4xl mx-auto">
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-white">💼 Deal'lerim</h1>
        <p class="text-gray-400 text-sm mt-1">Aktif fırsatlarını takip et</p>
      </div>
      <button @click="showForm = true" class="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold rounded-lg transition-colors">
        + Yeni Deal
      </button>
    </div>

    <!-- Add Deal Form -->
    <div v-if="showForm" class="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-6">
      <h3 class="text-white font-semibold mb-4">Yeni Deal Ekle</h3>
      <form @submit.prevent="addDeal" class="space-y-4">
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs text-gray-400 mb-1.5">Müşteri / Şirket *</label>
            <input v-model="newDeal.name" type="text" required
              class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-sky-500 transition-colors" />
          </div>
          <div>
            <label class="block text-xs text-gray-400 mb-1.5">Sektör</label>
            <input v-model="newDeal.sector" type="text"
              class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-sky-500 transition-colors" />
          </div>
          <div>
            <label class="block text-xs text-gray-400 mb-1.5">Ürün</label>
            <input v-model="newDeal.product" type="text"
              class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-sky-500 transition-colors" />
          </div>
          <div>
            <label class="block text-xs text-gray-400 mb-1.5">Durum</label>
            <select v-model="newDeal.status"
              class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-sky-500 transition-colors">
              <option value="active">Aktif</option>
              <option value="followup">Takipte</option>
              <option value="won">Kazanıldı</option>
              <option value="lost">Kaybedildi</option>
            </select>
          </div>
        </div>
        <div>
          <label class="block text-xs text-gray-400 mb-1.5">Notlar</label>
          <textarea v-model="newDeal.notes" rows="2"
            class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-sky-500 transition-colors resize-none" />
        </div>
        <div class="flex gap-3">
          <button type="submit" :disabled="adding"
            class="px-4 py-2 bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors">
            {{ adding ? '...' : 'Ekle' }}
          </button>
          <button type="button" @click="showForm = false"
            class="px-4 py-2 border border-gray-700 text-gray-400 hover:text-white text-sm rounded-lg transition-colors">
            İptal
          </button>
        </div>
      </form>
    </div>

    <!-- Deals List -->
    <div v-if="loading" class="text-center py-12 text-gray-500">Yükleniyor...</div>
    <div v-else-if="deals.length === 0" class="text-center py-12 text-gray-500">
      Henüz deal yok. İlk deal'ini ekle!
    </div>
    <div v-else class="space-y-3">
      <div v-for="deal in deals" :key="deal.id"
        class="bg-gray-900 rounded-xl p-5 border border-gray-800 hover:border-gray-700 transition-colors">
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <div class="flex items-center gap-3 mb-1">
              <h3 class="text-white font-semibold">{{ deal.name }}</h3>
              <span :class="statusClasses[deal.status]" class="px-2 py-0.5 rounded-full text-xs font-medium">
                {{ statusLabels[deal.status] }}
              </span>
            </div>
            <p class="text-gray-400 text-sm">{{ [deal.product, deal.sector].filter(Boolean).join(' · ') }}</p>
            <p v-if="deal.notes" class="text-gray-500 text-xs mt-1">{{ deal.notes }}</p>
          </div>
          <button @click="deleteDeal(deal.id)" class="text-gray-600 hover:text-red-400 text-sm transition-colors ml-4">✕</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'app', middleware: 'auth' })

const supabase = useSupabaseClient()
const user = useSupabaseUser()

const deals = ref<any[]>([])
const loading = ref(true)
const showForm = ref(false)
const adding = ref(false)
const newDeal = reactive({ name: '', sector: '', product: '', status: 'active', notes: '' })

const statusLabels: Record<string, string> = {
  active: 'Aktif', followup: 'Takipte', won: 'Kazanıldı', lost: 'Kaybedildi'
}
const statusClasses: Record<string, string> = {
  active: 'bg-sky-900/50 text-sky-400',
  followup: 'bg-amber-900/50 text-amber-400',
  won: 'bg-emerald-900/50 text-emerald-400',
  lost: 'bg-red-900/50 text-red-400',
}

const fetchDeals = async () => {
  loading.value = true
  const { data } = await supabase.from('deals').select('*').eq('user_id', user.value!.id).order('created_at', { ascending: false })
  deals.value = data ?? []
  loading.value = false
}

const addDeal = async () => {
  adding.value = true
  await supabase.from('deals').insert({ ...newDeal, user_id: user.value!.id })
  Object.assign(newDeal, { name: '', sector: '', product: '', status: 'active', notes: '' })
  showForm.value = false
  adding.value = false
  await fetchDeals()
}

const deleteDeal = async (id: string) => {
  await supabase.from('deals').delete().eq('id', id)
  await fetchDeals()
}

onMounted(fetchDeals)
</script>
