# Student Info App (Vue)

A Vue 3 application for managing and viewing student information.

## Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **Vue Router** - Client-side routing
- **Vite** - Build tool
- **Axios** - HTTP client for API requests

## Features

- View list of students (fetched from JSONPlaceholder API)
- Enroll students with one click
- Track enrollment count
- Responsive design with loading and error states

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Project Structure

```
student-info-app/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── components/
│   │   ├── HeaderComponent.vue
│   │   └── StudentComponent.vue
│   ├── pages/
│   │   ├── Home.vue
│   │   └── Students.vue
│   ├── services/
│   │   └── api.js
│   ├── router/
│   │   └── index.js
│   ├── App.vue
│   ├── main.js
│   └── index.css
└── README.md
```
