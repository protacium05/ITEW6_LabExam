<template>
  <div v-if="loading" class="loading">Loading students...</div>

  <div v-else-if="error" class="error">
    <p>{{ error }}</p>
    <button @click="loadStudents" class="retry-btn">Try Again</button>
  </div>

  <div v-else class="students-page">
    <div class="students-header">
      <h2>Student List</h2>
      <div class="stats">
        <p>Total Students: <span class="badge">{{ students.length }}</span></p>
        <p>Enrollments: <span class="badge enrolled-badge">{{ enrolledCount }}</span></p>
      </div>
    </div>

    <div class="students-grid">
      <StudentComponent
        v-for="student in students"
        :key="student.id"
        :student="student"
        @enroll="handleEnroll"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import StudentComponent from '../components/StudentComponent.vue'
import { fetchStudents } from '../services/api.js'

const students = ref([])
const loading = ref(true)
const error = ref(null)
const enrolledCount = ref(0)

const loadStudents = async () => {
  try {
    loading.value = true
    const data = await fetchStudents()
    students.value = data
    error.value = null
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

const handleEnroll = (studentId) => {
  enrolledCount.value += 1
  console.log(`Student ${studentId} enrolled`)
}

onMounted(() => {
  loadStudents()
})
</script>

<style scoped>
.students-page {
  padding: 2rem 0;
}

.students-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.students-header h2 {
  color: #111;
  font-size: 1.8rem;
}

.stats {
  display: flex;
  gap: 2rem;
}

.stats p {
  font-size: 1.1rem;
  color: #333;
}

.badge {
  background-color: #16a34a;
  color: #fff;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  margin-left: 0.5rem;
  font-size: 0.9rem;
}

.enrolled-badge {
  background-color: #111;
}

.students-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.retry-btn {
  margin-top: 1rem;
  padding: 0.75rem 2rem;
  background-color: #16a34a;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

.retry-btn:hover {
  background-color: #15803d;
}
</style>
