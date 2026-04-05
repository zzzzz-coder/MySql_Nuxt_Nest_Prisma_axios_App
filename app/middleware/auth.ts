export default defineNuxtRouteMiddleware(async () => {
  const { $axios } = useNuxtApp()
  const res = await $axios.get('/me')

  if (!res.data.auth) {
    return navigateTo('/login')
  }
})