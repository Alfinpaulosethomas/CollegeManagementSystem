# College Management System

Full-stack implementation based on the provided requirement document.

## Modules Implemented
- User registration and login (JWT auth with expiry)
- Course details
- Student marks search
- Fees details

## Stack
- Backend: Node.js, Express, Sequelize (SQLite), JWT, Swagger, Winston, Jest/Supertest
- Frontend: React, React Router, Axios

## Run Backend
```bash
cd backend
npm install
npm run init-db
npm run dev
```

Swagger: `http://localhost:4000/api-docs`

## Run Frontend
```bash
cd frontend
npm install
npm run dev
```

UI: `http://localhost:5173`

## Test Backend
```bash
cd backend
npm test
```
