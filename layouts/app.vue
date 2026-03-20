<template>
  <div class="min-h-screen bg-gray-950 text-white flex">
    <!-- Sidebar -->
    <aside class="w-64 bg-gray-900 border-r border-gray-800 flex flex-col">
      <div class="p-6 border-b border-gray-800">
        <NuxtLink to="/" class="text-2xl font-bold text-sky-400">Closr</NuxtLink>
        <p class="text-xs text-gray-500 mt-1">Sales Intelligence</p>
      </div>

      <nav class="flex-1 p-4 space-y-1">
        <NuxtLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          active-class="bg-sky-900/50 text-sky-400 hover:bg-sky-900/50 hover:text-sky-400"
        >
          <span class="text-lg">{{ item.icon }}</span>
          <span class="text-sm font-medium">{{ item.label }}</span>
        </NuxtLink>
      </nav>

      <div class="p-4 border-t border-gray-800">
        <UsageBadge />
        <button
          @click="signOut"
          class="mt-3 w-full text-xs text-gray-500 hover:text-gray-300 transition-colors text-left px-3 py-2"
        >
          Çıkış Yap
        </button>
      </div>
    </aside>

    <!-- Main content -->
    <main class="flex-1 overflow-auto">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const { signOut } = useAuth()

const navItems = [
  { path: '/app/prep', icon: '🎯', label: 'Görüşme Hazırlık' },
  { path: '/app/objection', icon: '🛡️', label: 'İtiraz Kırıcı' },
  { path: '/app/followup', icon: '📩', label: 'Takip Mesajı' },
  { path: '/app/deals', icon: '💼', label: "Deal'lerim" },
  { path: '/app/stats', icon: '📊', label: 'Performans' },
]
</script>
