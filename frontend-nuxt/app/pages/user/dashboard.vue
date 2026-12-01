<template>
  <section class="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm">
    <p class="text-sm font-semibold uppercase tracking-wide text-primary">
      User Dashboard
    </p>
    <h1 class="mt-2 text-3xl font-bold text-gray-900">
      Welcome, {{ userName || 'User' }}
    </h1>
    <p class="mt-3 text-gray-600">
      Your subscription is active. This is a placeholder dashboard page.
    </p>
  </section>
</template>

<script setup lang="ts">
const { initAuth, userName } = useAuth()

onMounted(() => {
  initAuth()
})
</script>
