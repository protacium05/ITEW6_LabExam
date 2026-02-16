<template>
  <header class="header">
    <h1>{{ title }}</h1>
    <p class="subtitle">Manage and view student information</p>
  </header>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'Student Info App'
  }
})
</script>

<style scoped>
.header {
  background-color: #16a34a;
  color: #fff;
  padding: 2rem;
  text-align: center;
}

.header h1 {
  margin-bottom: 0.5rem;
  font-size: 2.5rem;
}

.subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
}
</style>
