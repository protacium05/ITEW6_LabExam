<template>
  <div class="App">
    <HeaderComponent />
    <nav class="nav-bar">
      <router-link to="/" class="nav-link">Home</router-link>
      <router-link to="/students" class="nav-link">Students</router-link>
    </nav>

    <div class="container">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import HeaderComponent from './components/HeaderComponent.vue'
</script>

<style scoped>
.App {
  min-height: 100vh;
}

.nav-bar {
  background-color: #111;
  padding: 1rem;
  display: flex;
  justify-content: center;
  gap: 2rem;
}

.nav-link {
  color: #fff;
  text-decoration: none;
  font-size: 1.1rem;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.nav-link:hover,
.nav-link.router-link-active {
  background-color: #16a34a;
}
</style>
