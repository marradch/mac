export default defineNuxtRouteMiddleware(async () => {
  if (!import.meta.client) {
    return
  }

  const { initAuth, logout } = useAuth()
  const { fetchSubscription, clearSubscription } = useSubscription()

  const session = initAuth()

  if (!session?.token) {
    clearSubscription()
    return
  }

  try {
    await fetchSubscription(session.token)
  } catch (error: unknown) {
    const status = (error as { statusCode?: number }).statusCode

    if (status === 401) {
      await logout()
      clearSubscription()
    }
  }
})
