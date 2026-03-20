<template>
  <div class="min-h-screen bg-gray-950 flex items-center justify-center px-4">
    <div class="w-full max-w-sm">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="text-3xl font-bold text-sky-400">Closr</NuxtLink>
        <p class="text-gray-400 mt-2 text-sm">Devam etmek için giriş yap</p>
      </div>

      <div class="bg-gray-900 rounded-2xl p-8 border border-gray-800">
        <div v-if="!sent">
          <h2 class="text-lg font-semibold text-white mb-6">
            {{ isSignUp ? 'Hesap Oluştur' : 'Giriş Yap' }}
          </h2>

          <form @submit.prevent="handleSubmit" class="space-y-4">
            <div>
              <label class="block text-xs text-gray-400 mb-1.5">E-posta</label>
              <input
                v-model="email"
                type="email"
                required
                placeholder="ornek@mail.com"
                class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>

            <div>
              <label class="block text-xs text-gray-400 mb-1.5">Şifre</label>
              <input
                v-model="password"
                type="password"
                required
                placeholder="••••••••"
                class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>

            <div v-if="error" class="text-red-400 text-xs bg-red-900/20 border border-red-900/50 rounded-lg px-3 py-2">
              {{ error }}
            </div>

            <button
              type="submit"
              :disabled="loading"
              class="w-full bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              {{ loading ? '...' : (isSignUp ? 'Kayıt Ol' : 'Giriş Yap') }}
            </button>
          </form>

          <div class="mt-6 text-center">
            <button
              @click="isSignUp = !isSignUp"
              class="text-sm text-gray-500 hover:text-gray-300 transition-colors"
            >
              {{ isSignUp ? 'Hesabın var mı? Giriş yap' : 'Hesabın yok mu? Kayıt ol' }}
            </button>
          </div>
        </div>

        <div v-else class="text-center py-4">
          <div class="text-4xl mb-4">📧</div>
          <h3 class="text-white font-semibold mb-2">E-postanı kontrol et</h3>
          <p class="text-gray-400 text-sm">{{ email }} adresine doğrulama linki gönderdik.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: [] })

const supabase = useSupabaseClient()
const router = useRouter()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref<string | null>(null)
const isSignUp = ref(false)
const sent = ref(false)

const handleSubmit = async () => {
  loading.value = true
  error.value = null

  try {
    if (isSignUp.value) {
      const { error: err } = await supabase.auth.signUp({ email: email.value, password: password.value })
      if (err) throw err
      sent.value = true
    } else {
      const { error: err } = await supabase.auth.signInWithPassword({ email: email.value, password: password.value })
      if (err) throw err
      await router.push('/app/prep')
    }
  } catch (e: any) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>
