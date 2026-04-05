<template>
  <div>
    <nav>
      <NuxtLink to="/">Главная</NuxtLink>
      <NuxtLink to="/inner">Внутренняя страница</NuxtLink>
      <NuxtLink v-if="!isAuth" to="/login">
        Авторизация
      </NuxtLink>
      <button v-else @click="logout">
        Выход
      </button>
      <NuxtLink v-if="Number(role) === 2" to="/admin">
        Страница управления
      </NuxtLink>
    </nav>

    <NuxtPage />
  </div>
</template>

<script setup>
import { ref, onMounted, watchEffect } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const isAuth = ref(false)
const role = ref(null)
const { $axios } = useNuxtApp()
const router = useRouter()
const route = useRoute()
const loadUser = async () => {
  try {
    const res = await $axios.get('/me')
    if (res.data.auth) {
      isAuth.value = true
      role.value = res.data.user.role
      if (route.path === '/login') {
        if (Number(role.value) === 2) {
          router.replace('/admin')
        } else {
          router.replace('/inner')
        }
      }
    }
  } catch (e) {
    console.log(e)
  }
}

const logout = async () => {
  await $axios.post('/logout')
  isAuth.value = false
  role.value = null
  await router.push('/login')
}
onMounted(loadUser)
watchEffect(() => {
  if (isAuth.value && route.path === '/login') {
    if (Number(role.value) === 2) router.replace('/admin')
    else router.replace('/inner')
  }
})
</script>