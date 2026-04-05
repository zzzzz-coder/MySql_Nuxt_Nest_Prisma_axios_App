<template>
  <div class="login-container">
    <h1>Вход</h1>
    <input v-model="login" placeholder="Логин" />
    <input v-model="password" type="password" placeholder="Пароль" />

    <button @click="submit">Войти</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const login = ref('')
const password = ref('')
const { $axios } = useNuxtApp()
import { useRouter } from 'vue-router'

const router = useRouter()

const submit = async () => {
  try {
    const res = await $axios.post('/login', {
      login: login.value,
      password: password.value
    })

    if (res.data.success) {
      if (Number(res.data.role) === 2) {
        window.location.href = '/admin'
      } else {
        window.location.href = '/inner'
      }
    } else {
      alert('Неверный логин или пароль')
    }
  } catch (err) {
    console.error(err)
    alert('Ошибка сервера')
  }
}
</script>