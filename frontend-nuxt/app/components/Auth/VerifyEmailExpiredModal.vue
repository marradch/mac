<template>
  <GeneralBaseModal
    :open="open"
    bg-class="bg-orange-50"
    width-class="sm:max-w-[450px]"
    @close="$emit('close')"
  >
    <template #header>
      <h3 class="text-xl font-bold text-gray-900">
        {{ $t('auth.verifyEmail.title') }}
      </h3>
    </template>

    <div class="flex flex-col items-center gap-6">
      <div class="flex items-center gap-4">
        <div
          class="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-[6px] border-orange-400 text-4xl font-bold text-orange-400"
          aria-hidden="true"
        >
          !
        </div>

        <div class="flex flex-col items-center gap-6">
            <p class="text-lg font-medium text-gray-800">
                {{ $t('auth.verifyEmail.errors.tokenExpired') }}
            </p>

            <button
                type="button"
                :disabled="loading"
                class="w-fit rounded-lg bg-orange-400 px-6 py-3 font-semibold text-white transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-60"
                @click="$emit('resend')"
            >
                {{ loading ? $t('auth.verifyEmail.resending') : $t('auth.verifyEmail.resend') }}
            </button>
        </div>        
      </div>
    </div>
  </GeneralBaseModal>
</template>

<script setup lang="ts">
defineProps<{
  open: boolean
  loading?: boolean
}>()

defineEmits<{
  (e: 'close'): void
  (e: 'resend'): void
}>()
</script>
