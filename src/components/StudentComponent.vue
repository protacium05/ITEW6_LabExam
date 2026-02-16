<template>
  <div class="student-card">
    <h3 class="student-name">{{ student.name }}</h3>
    <div class="student-info">
      <p><strong>Course:</strong> {{ student.course }}</p>
      <p><strong>Year:</strong> {{ student.year }}</p>
      <p><strong>Email:</strong> {{ student.email }}</p>
    </div>
    <button
      :class="['enroll-btn', { enrolled: isEnrolled }]"
      @click="handleEnrollClick"
    >
      {{ isEnrolled ? '✓ Enrolled' : 'Enroll Now' }}
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  student: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['enroll'])

const isEnrolled = ref(false)

const handleEnrollClick = () => {
  isEnrolled.value = !isEnrolled.value
  emit('enroll', props.student.id)
}
</script>

<style scoped>
.student-card {
  background: #fff;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.student-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.student-name {
  color: #111;
  margin-bottom: 1rem;
  font-size: 1.25rem;
}

.student-info {
  margin-bottom: 1.5rem;
}

.student-info p {
  margin: 0.5rem 0;
  color: #333;
}

.enroll-btn {
  width: 100%;
  padding: 0.75rem;
  border: none;
  border-radius: 4px;
  background-color: #16a34a;
  color: #fff;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

.enroll-btn:hover {
  background-color: #15803d;
}

.enroll-btn.enrolled {
  background-color: #111;
  color: #fff;
  cursor: default;
}

.enroll-btn.enrolled:hover {
  background-color: #111;
}
</style>
