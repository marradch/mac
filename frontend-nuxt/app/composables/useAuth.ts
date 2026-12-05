import type { AuthSession, AuthResponse } from '~/types/Auth'

const STORAGE_KEY = 'mac_auth'

export const useAuth = () => {
    const authSession = useState<AuthSession | null>(
        'auth-session',
        () => null
    )

    // Получаем данные из sessionStorage.
    const initAuth = (): AuthSession | null => {
        if (!import.meta.client) {
            return null
        }

        const stored = sessionStorage.getItem(STORAGE_KEY)

        if (!stored) {
            authSession.value = null
            return null
        }

        try {
            const session: AuthSession = JSON.parse(stored)

            authSession.value = session

            return session
        } catch {
            clearAuth()
            return null
        }
    }

    // Сохраняем авторизацию.
    const setAuth = (data: AuthResponse): void => {
        if (!import.meta.client) {
            return
        }

        const session: AuthSession = {
            token: data.token,
            name: data.name
        }

        sessionStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(session)
        )

        authSession.value = session
    }

    // Очищаем авторизацию.
    const clearAuth = (): void => {
        if (!import.meta.client) {
            return
        }

        sessionStorage.removeItem(STORAGE_KEY)

        authSession.value = null
    }

    // Получаем текущего пользователя.
    const userName = computed(() => authSession.value?.name ?? null)

    // Проверяем наличие авторизации.
    const isAuthenticated = computed(
        () => !!authSession.value?.token
    )

    // Проверяем наличие подписки.
    /*const hasSubscription = computed(
        () => authSession.value?.hasSubscription ?? false
    )*/

    // Выход из аккаунта.
    const logout = async (): Promise<void> => {
        clearAuth()

        if (!import.meta.client) {
            return
        }

        const route = useRoute()
        const isUserRoute = /^\/(?:[^/]+\/)?user(?:\/|$)/.test(route.path)

        if (isUserRoute) {
            window.location.assign('/')
            return
        }

        window.location.reload()
    }

    return {
        authSession,
        userName,
        isAuthenticated,
        initAuth,
        setAuth,
        clearAuth,
        logout,
    }
}