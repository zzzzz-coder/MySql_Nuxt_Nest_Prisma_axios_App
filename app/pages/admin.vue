<script setup>
definePageMeta({
  middleware: 'admin'
})

const { $axios } = useNuxtApp()

const data = ref(null)

const loadAdminData = async () => {
  const res = await $axios.get('/admin')
  data.value = res.data
}

onMounted(loadAdminData)
</script>

<template>
  <div>
    <h1>Только для админа</h1>

    <div v-if="data">
      {{ data }}
    </div>
  </div>
</template>