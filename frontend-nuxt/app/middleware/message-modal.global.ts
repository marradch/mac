export default defineNuxtRouteMiddleware(() => {
  const { clearModalMessage } = useModalMessage()

  clearModalMessage()
})
