<template>
  <div class="bg-primary shadow-sm border-b fixed top-0 left-0 right-0 z-[9999]">
    <div class="max-w-screen-2xl mx-auto px-4 md:px-8 xl:px-12">
      <header class="flex items-center justify-between py-3 md:py-0 relative">

        <!-- БУРГЕР (mobile) -->
        <button
            ref="mobileButtonRef"
            class="md:hidden text-white text-2xl"
            @click="mobileOpen = !mobileOpen"
        >
          {{ mobileOpen ? '✕' : '☰' }}
        </button>

        <!-- ЛОГОТИП (центр на mobile, слева на desktop) -->
        <NuxtLink
            to="/"
            class="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
        >
          <img src="/logo.png" class="h-16 w-auto" />
        </NuxtLink>

        <!-- КНОПКА РЕГИСТРАЦИИ (mobile) -->
        <!--<button
          type="button"
          @click="isRegModalOpen = !isRegModalOpen"
          class="md:hidden rounded-lg bg-white px-3 py-2 text-md font-semibold text-primary shadow-sm"
        >
          {{ t('header.register') }}
        </button>-->

        <!-- ДЕСКТОП МЕНЮ -->
        <div class="hidden md:flex justify-between items-center w-full ml-6">
          <div class="flex">
            <NuxtLink to="/exercises" class="p-5 text-white hover:bg-primary-hover text-md">
              {{ t('header.exercises') }}
            </NuxtLink>

            <NuxtLink to="/decks" class="p-5 text-white hover:bg-primary-hover text-md">
              {{ t('header.decks') }}
            </NuxtLink>

            <NuxtLink to="/about" class="p-5 text-white hover:bg-primary-hover text-md">
              {{ t('header.about') }}
            </NuxtLink>

            <NuxtLink to="/contacts" class="p-5 text-white hover:bg-primary-hover text-md">
              {{ t('header.contacts') }}
            </NuxtLink>
          </div>

          <!-- RIGHT SIDE -->
          <div class="flex items-center">
            <!-- LANG -->
            <div
              class="relative"
              @mouseenter="localesOpen = true"
              @mouseleave="localesOpen = false"
            >
              <button
                  ref="localesButtonRef"
                  @click.stop="localesOpen = true"
                  class="p-5 text-white hover:bg-primary-hover"
              >
                {{ currentLocale.toUpperCase() }} ▾
              </button>

              <div
                  v-if="localesOpen"
                  class="absolute right-0 bg-primary text-white shadow-lg"
                  ref="localesMenuRef"
              >
                <button
                    v-for="locale in locales"
                    :key="locale.code"
                    @click="changeLocale(locale.code)"
                    class="block w-full text-left px-4 py-2 hover:bg-primary-hover"
                >
                  {{ locale.name }}
                </button>
              </div>
            </div>

            <!-- КНОПКА ВХОДА (desktop) -->
            <button
              v-if="!isAuthenticated"
              type="button"
              @click="isLoginModalOpen = true"
              class="p-5 text-white hover:bg-primary-hover text-md"
            >
              {{ t('header.login') }}
            </button>

            <div v-else class="relative" @mouseenter="accountMenuOpen = true" @mouseleave="accountMenuOpen = false">
              <div class="flex h-full items-center text-white">
                <button
                  ref="accountButtonRef"
                  type="button"
                  @click.stop="accountMenuOpen = true"
                  class="flex h-full items-center px-3 hover:bg-primary-hover"
                  :aria-label="t('header.account')"
                >
                  <span class="relative shrink-0">
                    <UserIcon
                      class="h-6 w-6"
                      :title="t('header.subscriptionActive')"
                      aria-hidden="true"
                    />
                  </span>

                  <span
                    class="h-full max-w-36 truncate px-2 py-5 text-md font-semibold hover:bg-primary-hover"
                  >
                    {{ userName }}
                  </span>

                  <span
                    class="h-full text-white hover:bg-primary-hover"
                  >
                    <span aria-hidden="true">▾</span>
                  </span>
                </button>                                
              </div>

              <div
                v-if="accountMenuOpen"
                ref="accountMenuRef"
                class="absolute right-0 top-full min-w-48 bg-primary text-white shadow-lg"
              >
                <NuxtLink
                  :to="accountPage"
                  @click="accountMenuOpen = false"
                  class="block px-4 py-3 hover:bg-primary-hover"
                >
                  {{ hasSubscription ? t('header.dashboard') : t('header.payment') }}
                </NuxtLink>
                <button
                  type="button"
                  @click="handleLogout"
                  class="block w-full px-4 py-3 text-left hover:bg-primary-hover"
                >
                  {{ t('header.logout') }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- MOBILE MENU -->
        <div
            ref="mobileMenuRef"
            v-if="mobileOpen"
            class="z-1000 text-lg fixed top-14 left-0 right-0 w-full bg-primary md:hidden flex flex-col"
        >
          <NuxtLink to="/" @click="mobileOpen = false" class="p-4 text-white hover:bg-primary-hover">{{ t('header.exercises') }}</NuxtLink>
          <NuxtLink to="/decks" @click="mobileOpen = false" class="p-4 text-white hover:bg-primary-hover">{{ t('header.decks') }}</NuxtLink>
          <NuxtLink to="/about" @click="mobileOpen = false" class="p-4 text-white hover:bg-primary-hover">{{ t('header.about') }}</NuxtLink>
          <NuxtLink to="/contacts" @click="mobileOpen = false" class="p-4 text-white hover:bg-primary-hover">{{ t('header.contacts') }}</NuxtLink>

          <!-- КНОПКА ВХОДА (mobile) -->
          <button
            v-if="!isAuthenticated"
            type="button"
            @click="isLoginModalOpen = true; mobileOpen = false"
            class="p-4 text-left text-white hover:bg-primary-hover"
          >
            {{ t('header.login') }}
          </button>

          <div v-else>
            <NuxtLink
              :to="accountPage"
              @click="mobileOpen = false"
              class="flex items-center gap-3 p-4 text-white hover:bg-primary-hover"
            >
              <span class="relative shrink-0">
                <UserIcon
                  class="h-6 w-6"
                  :title="t('header.subscriptionActive')"
                  aria-hidden="true"
                />
              </span>
              <span class="min-w-0 truncate font-semibold">{{ userName }}</span>
            </NuxtLink>

            <NuxtLink
              :to="accountPage"
              @click="mobileOpen = false"
              class="block p-4 text-white hover:bg-primary-hover"
            >
              {{ hasSubscription ? t('header.dashboard') : t('header.payment') }}
            </NuxtLink>
            <button
              type="button"
              @click="handleLogout"
              class="block w-full p-4 text-left text-white hover:bg-primary-hover"
            >
              {{ t('header.logout') }}
            </button>
          </div>

          <!-- 🌐 LANG SWITCHER -->
          <div class="flex gap-2 px-4 pb-4">
            <button
                v-for="locale in locales"
                :key="locale.code"
                @click="changeLocale(locale.code)"
                class="px-3 py-1 text-white text-sm rounded transition"
                :class="{
                  'bg-primary-hover': currentLocale !== locale.code,
                  'bg-white/20 font-semibold': currentLocale === locale.code
                }"
            >
              {{ locale.code.toUpperCase() }}
            </button>
          </div>
        </div>
      </header>
    </div>
  </div>

  <AuthRegisterModal
    :open="isRegModalOpen"
    @close="isRegModalOpen = false"
  />

  <AuthLoginModal
    :open="isLoginModalOpen"
    @close="isLoginModalOpen = false"
    @submit="handleLoginSubmit"
    @switch-to-register="openRegisterModalFromLogin"
  />
</template>

<script setup lang="ts">
import UserIcon from '~/assets/icons/user.svg'

const { t, locale, locales, setLocale } = useI18n()
const { initAuth, logout, userName, isAuthenticated } = useAuth()
const { hasSubscription } = useSubscription()

type LocaleCode = 'en' | 'uk' | 'ru'

const localesOpen = ref<boolean>(false)
const accountMenuOpen = ref<boolean>(false)
const mobileOpen = ref<boolean>(false)
const isRegModalOpen = ref<boolean>(false)
const isLoginModalOpen = ref<boolean>(false)

const localesMenuRef = ref<HTMLElement | null>(null)
const localesButtonRef = ref<HTMLElement | null>(null)
const accountMenuRef = ref<HTMLElement | null>(null)
const mobileMenuRef = ref<HTMLElement | null>(null)

const accountButtonRef = ref<HTMLElement | null>(null)
const mobileButtonRef = ref<HTMLElement | null>(null)

const currentLocale = locale

const accountPage = computed(() =>
  hasSubscription.value ? '/user/dashboard' : '/user/payment'
)

const openRegisterModalFromLogin = () => {
  isLoginModalOpen.value = false
  isRegModalOpen.value = true
}

const handleLoginSubmit = (payload: { email: string; password: string }) => {
  isLoginModalOpen.value = false
}

const handleLogout = async () => {
  accountMenuOpen.value = false
  mobileOpen.value = false
  logout()
}

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target

  if (!(target instanceof Node)) {
    return
  }

  if (
    mobileMenuRef.value &&
    !mobileMenuRef.value.contains(target) &&
    !mobileButtonRef.value?.contains(target)
  ) {
    mobileOpen.value = false
  }

  if (
    accountMenuOpen.value &&
    accountMenuRef.value &&
    !accountMenuRef.value.contains(target) &&
    !accountButtonRef.value?.contains(target)
  ) {
    accountMenuOpen.value = false
  }

  if (
    localesOpen.value &&
    localesMenuRef.value &&
    !localesMenuRef.value.contains(target) &&
    !localesButtonRef.value?.contains(target)
  ) {
    localesOpen.value = false
  }
}

const changeLocale = async (code: LocaleCode) => {
  await setLocale(code)
  localesOpen.value = false
  mobileOpen.value = false
}

onMounted(() => {
  initAuth()
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
