const isJwtExpired = (token: string): boolean => {
  try {
    const payloadPart = token.split('.')[1]

    if (!payloadPart) {
      return true
    }

    const base64 = payloadPart.replace(/-/g, '+').replace(/_/g, '/')
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=')
    const payload = JSON.parse(atob(padded)) as { exp?: number }

    if (typeof payload.exp !== 'number') {
      return true
    }

    return payload.exp * 1000 <= Date.now()
  } catch {
    return true
  }
}

export default defineNuxtRouteMiddleware(async () => {
  if (!import.meta.client) {
    return
  }

  const { initAuth, logout } = useAuth()
  const { clearSubscription } = useSubscription()

  const session = initAuth()

  if (!session?.token) {
    clearSubscription()
    return
  }

  if (isJwtExpired(session.token)) {
    await logout()
    clearSubscription()
  }
})
