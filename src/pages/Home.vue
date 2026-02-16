<template>
  <div class="home">
    <h2>Welcome to Student Info App</h2>
    <div class="features">
      <div class="feature-card">
        <h3>View Students</h3>
        <p>Browse through the list of enrolled students</p>
      </div>
      <div class="feature-card">
        <h3>Enroll Now</h3>
        <p>Click the enroll button to register students</p>
      </div>
      <div class="feature-card">
        <h3>Track Progress</h3>
        <p>Monitor student enrollment status</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home {
  padding: 2rem 0;
}

.home h2 {
  text-align: center;
  color: #111;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.feature-card h3 {
  color: #16a34a;
  margin-bottom: 1rem;
}

.feature-card p {
  color: #333;
  line-height: 1.6;
}
</style>
