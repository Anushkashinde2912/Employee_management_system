Employee Management Portal - Frontend Starter

This is a minimal React frontend starter for the Employee Management Portal.

Quick start:
1. Open a terminal and cd into E:\\Employee_management_system\\frontend
2. Run: npm install
3. Start the app: npm start

The frontend expects the backend to run at http://localhost:8080 (CORS is allowed there in the backend starter).

Files:
- src/api/axios.js - Axios instance with JWT header interceptor
- src/pages/Login.js - Login page that calls /api/auth/login
- src/pages/EmployeeList.js - Simple employee listing (GET /api/employees)
- src/store/* - Redux Toolkit store and auth slice

If you want the full React scaffolding (create-react-app) instead, say so and the generator can run it, but creating via npx is the recommended path for a production-ready setup.
