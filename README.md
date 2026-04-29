
# 📌 Task Manager App (MERN Stack)

## 1. Project Title
**Task Manager Application (MERN Stack)**

---

## 2. Project Description
The Task Manager App is a full-stack web application that allows users to manage their daily tasks efficiently. Users can create, update, delete, and track tasks, while admins can manage users and permissions.

This application is designed for individuals and teams to organize work and improve productivity. It is built using the MERN stack (MongoDB, Express.js, React.js, Node.js).

---

## 3. Tech Stack

### 🔧 Technologies Used
- MongoDB – Database
- Express.js – Backend Framework
- React.js – Frontend Library
- Node.js – Runtime Environment

### ⚙️ Additional Tools
- Axios – API requests
- JWT (JSON Web Token) – Authentication
- bcrypt – Password hashing
- Bootstrap / Tailwind CSS – UI styling
- Mongoose – MongoDB ODM

---

## 4. Core Features

- ✅ User Authentication (Register/Login)
- ✅ Role-Based Access Control (User/Admin)
- ✅ Task CRUD Operations (Create, Read, Update, Delete)
- ✅ Admin User Management
- ✅ Filtering, Sorting & Pagination
- ✅ Protected Routes (Frontend + Backend)
- ✅ Secure Password Hashing

---

## 5. Roles & Permissions

| Feature                      | User | Admin |
|----------------------------|------|-------|
| Register/Login             | ✓    | ✓     |
| Create Task                | ✓    | ✓     |
| View Own Tasks             | ✓    | ✓     |
| Update/Delete Own Tasks    | ✓    | ✓     |
| View All Users             | ✗    | ✓     |
| Create Users               | ✗    | ✓     |
| Update User Roles          | ✗    | ✓     |
| Delete Users               | ✗    | ✓     |

---

## 6. Folder Structure (Optional)

```

task-manager-mern/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.js
│
└── README.md

```

---

## 7. Local Setup Instructions (VERY IMPORTANT)

### ⚙️ Backend Setup

#### 1. Navigate to backend folder
```

cd backend

```

#### 2. Install dependencies
```

npm install

```

#### 3. Create `.env` file
```

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

```

#### 4. Run backend server
```

npm start

```

#### 5. Backend URL
```

[http://localhost:5000](http://localhost:5000)
```

---

### 💻 Frontend Setup

#### 1. Navigate to frontend folder
```

cd frontend

```

#### 2. Install dependencies
```

npm install

```

#### 3. Create `.env` file
```

REACT_APP_API_URL=[http://localhost:5000/api](http://localhost:5000/api)
```

#### 4. Run frontend
```

npm start

```

#### 5. Frontend URL
```

[http://localhost:3000](http://localhost:3000)
```

---

## 8. Authentication Flow

### 🔐 Step-by-Step Process

1. User submits login/register form  
2. Backend validates credentials  
3. JWT token is generated  
4. Token stored in localStorage or cookies  
5. Token sent in headers for protected routes  
6. Backend middleware verifies token  

**Authorization Header:**
```

Authorization: Bearer <token>

```

---

## 9. API Overview

### 🔑 Auth APIs
```

POST /auth/register
POST /auth/login

```

### 📋 Task APIs
```

GET    /tasks
POST   /tasks
GET    /tasks/:id
PUT    /tasks/:id
DELETE /tasks/:id

```

### 👤 User APIs (Admin Only)
```

GET    /users
POST   /users
PUT    /users/:id
DELETE /users/:id

```

---

## 10. Creating First Admin

### Steps:

1. Register a user:
```

POST /auth/register

```

2. Open MongoDB database  
3. Find the user document  
4. Update role:
```

role: "admin"

```

5. Save changes  

✅ User is now an Admin

---

## 11. Future Enhancements (Optional)

- 🔔 Notifications  
- 📁 File uploads  
- ⚡ Real-time updates (Socket.io)  
- 📊 Dashboard analytics  
- 🌐 Deployment (AWS / Vercel / Render)  
- 📱 Mobile responsiveness  

---

## 🚀 Conclusion

This Task Manager App demonstrates a complete MERN stack application with authentication, role-based access, and CRUD operations. It is scalable and can be enhanced with advanced features like real-time collaboration and analytics.
```

---
