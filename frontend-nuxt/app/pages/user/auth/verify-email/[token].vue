<template>
  <section v-if="isVerifying" class="flex min-h-[60vh] items-center justify-center px-4">
    <div      
      class="flex max-w-lg flex-col items-center gap-5 rounded-lg border border-orange-200 bg-orange-50 px-6 py-10 text-center shadow-sm"
    >
      <h1 class="text-2xl font-bold text-orange-900">
        {{ t('auth.verifyEmail.title') }}
      </h1>
      <p class="max-w-md text-gray-600">
        {{ t('auth.verifyEmail.description') }}
      </p>
      <span
          class="h-14 w-14 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500"
          aria-hidden="true"
      />
      <p class="text-lg font-semibold text-orange-800">
        {{ t('auth.verifyEmail.verifying') }}
      </p>
    </div>
  </section>
  <AuthVerifyEmailExpiredModal
    v-if="expiredModalOpen"
    :open="expiredModalOpen"
    :message="t('auth.verifyEmail.errors.tokenExpired')"
    :loading="isResending"
    @close="handleExpiredModalClose"
    @resend="handleResend"
  />

  <GeneralMessageModal
    v-if="modalMessage"
    :modal-message="modalMessage"
    :width-class="'sm:max-w-[450px]'"
    @close="handleModalClose"
  />
</template>

<script setup lang="ts">
import type { VerifyEmailResponse } from '~/types/Auth'

interface FetchError {
  statusCode?: number
  data?: {
    type?: string
    message?: string
  }
}

const route = useRoute()
const { t } = useI18n()
const config = useRuntimeConfig()
const { setAuth } = useAuth()
const { modalMessage, showModalMessage, clearModalMessage } = useModalMessage()

const isVerifying = ref(true)
const expiredModalOpen = ref(false)
const isResending = ref(false)

const verificationErrors = {
  verification_token_missing: {
    modalType: 'error',
    messageKey: 'auth.verifyEmail.errors.tokenMissing',
  },
  verification_token_invalid: {
    modalType: 'error',
    messageKey: 'auth.verifyEmail.errors.tokenInvalid',
  },
  verification_token_expired: {
    modalType: 'expired',
    messageKey: 'auth.verifyEmail.errors.tokenExpired',
  },
  user_email_already_verified: {
    modalType: 'warning',
    messageKey: 'auth.verifyEmail.errors.alreadyVerified',
  },
} as const

const getVerificationError = (type?: string) => {
  if (!type || !(type in verificationErrors)) {
    return {
      modalType: 'warning' as const,
      message: t('auth.verifyEmail.errors.requestFailed'),
    }
  }

  const error = verificationErrors[type as keyof typeof verificationErrors]

  return {
    modalType: error.modalType,
    message: t(error.messageKey),
  }
}

const handleModalClose = async () => {
  clearModalMessage()
  await navigateTo('/')
}

const handleExpiredModalClose = async () => {
  expiredModalOpen.value = false
  await navigateTo('/')
}

const handleResend = async () => {
  isResending.value = true

  try {
    const token = route.params.token

    if (typeof token !== 'string' || !token.trim()) {
      showModalMessage(
        'error',
        t('auth.verifyEmail.title'),
        t('auth.verifyEmail.errors.tokenMissing')
      )
      return
    }

    await $fetch(`/auth/verify-email/resend?token=${encodeURIComponent(token)}`, {
      baseURL: config.public.apiBase,
      method: 'POST',
    })

    showModalMessage(
      'info',
      t('auth.verifyEmail.title'),
      t('auth.verifyEmail.messages.resent')
    )
  } catch (error: unknown) {
    const fetchError = error as FetchError
    const { modalType, message } = getVerificationError(fetchError.data?.type)

    if (modalType === 'expired') {
      expiredModalOpen.value = true
    } else {
      showModalMessage(modalType, t('auth.verifyEmail.title'), message)
    }
  } finally {
    isResending.value = false
  }
}

onMounted(async () => {
  const token = route.params.token

  if (typeof token !== 'string' || !token.trim()) {
    showModalMessage(
      'error',
      t('auth.verifyEmail.title'),
      t('auth.verifyEmail.errors.tokenMissing')
    )
    isVerifying.value = false
    return
  }

  try {
    const response = await $fetch<VerifyEmailResponse>(
      `/auth/verify-email?token=${encodeURIComponent(token)}`,
      {
        baseURL: config.public.apiBase,
        method: 'POST',
      }
    )

    setAuth({
      token: response.token,
      name: response.name,
      hasSubscription: false,
    })

    await navigateTo('/user/payment')
  } catch (error: unknown) {
    const fetchError = error as FetchError
    const { modalType, message } = getVerificationError(fetchError.data?.type)

    if (modalType === 'expired') {
      expiredModalOpen.value = true
    } else {
      showModalMessage(modalType, t('auth.verifyEmail.title'), message)
    }
  } finally {
    isVerifying.value = false
  }
})
</script>
