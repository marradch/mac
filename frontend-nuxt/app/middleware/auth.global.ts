export default defineNuxtRouteMiddleware(async () => {
  if (!import.meta.client) {
    return
  }

  const { initAuth, logout, isJwtExpired } = useAuth()
  const { fetchSubscription, clearSubscription } = useSubscription()

  const session = initAuth()

  if (!session?.token) {
    clearSubscription()
    return
  }

  if (isJwtExpired(session.token)) {
    logout()
    return
  }

  try {
    await fetchSubscription(session.token)
  } catch (error: unknown) {
    const status = (error as { statusCode?: number }).statusCode

    if (status === 401) {
      logout()
    }
  }
})
