import axios from 'axios'

const API_BASE_URL = 'https://jsonplaceholder.typicode.com'

// Custom names (edit these to change what appears in the student list)
const CUSTOM_NAMES = [
  'Juan Dela Cruz',
  'Maria Santos',
  'Pedro Reyes',
  'Ana Garcia',
  'Carlos Mendoza',
  'Sofia Lopez'
]

// Custom emails (edit these to change what appears in the student list)
const CUSTOM_EMAILS = [
  'juan.delacruz@email.com',
  'maria.santos@email.com',
  'pedro.reyes@email.com',
  'ana.garcia@email.com',
  'carlos.mendoza@email.com',
  'sofia.lopez@email.com'
]

// Transform JSONPlaceholder users into student format
const transformToStudent = (user, index) => ({
  id: user.id,
  name: CUSTOM_NAMES[index] ?? user.name,
  email: CUSTOM_EMAILS[index] ?? user.email,
  course: ['Computer Science', 'Mathematics', 'Physics', 'Chemistry'][Math.floor(Math.random() * 4)],
  year: Math.floor(Math.random() * 4) + 1 // Random year 1-4
})

export const fetchStudents = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/users`)
    // Take first 6 users and transform them to students
    return response.data.slice(0, 6).map((user, index) => transformToStudent(user, index))
  } catch (err) {
    throw new Error('Failed to fetch students. Please try again later.')
  }
}
