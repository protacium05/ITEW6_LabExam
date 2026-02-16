import axios from 'axios'

// const API_BASE_URL = 'https://jsonplaceholder.typicode.com'

// Transform JSONPlaceholder users into student format
const transformToStudent = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  course: ['Computer Science', 'Mathematics', 'Physics', 'Chemistry'][Math.floor(Math.random() * 4)],
  year: Math.floor(Math.random() * 4) + 1 // Random year 1-4
})

export const fetchStudents = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/users`)
    // Take first 6 users and transform them to students
    return response.data.slice(0, 6).map(transformToStudent)
  } catch (err) {
    throw new Error('Failed to fetch students. Please try again later.')
  }
}
