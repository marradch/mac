interface SubscriptionResponse {
  hasSubscription: boolean
}

export const useSubscription = () => {
  const hasSubscription = useState<boolean>('has-subscription', () => false)

  const fetchSubscription = async (token: string): Promise<boolean> => {

    const config = useRuntimeConfig()

    try {
      const response = await $fetch<SubscriptionResponse>('/auth/subscription', {
        baseURL: config.public.apiBase,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      hasSubscription.value = response.hasSubscription

      return response.hasSubscription
    } catch (error: unknown) {
      const status = (error as { statusCode?: number }).statusCode

      if (status === 401) {
        throw error
      }

      hasSubscription.value = false

      throw error
    }
  }

  const clearSubscription = (): void => {
    hasSubscription.value = false
  }

  return {
    hasSubscription,
    fetchSubscription,
    clearSubscription,
  }
}
