export default defineNuxtRouteMiddleware(async () => {
  const { $axios } = useNuxtApp()
  const res = await $axios.get('/me')

  if (!res.data.auth || Number(res.data.user?.role) !== 2) {
    return navigateTo('/')
  }
})