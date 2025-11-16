# Sweet Shop Management System – AI Kata Assignment

This project is a backend API implementation for the **Sweet Shop Management System**, built as part of the **AI Kata technical assessment**.  
It demonstrates practical skills in:

- **Test-Driven Development (TDD)**
- **Clean Code**
- **Node.js + Express**
- **JWT Authentication**
- **SQLite database**
- **Modular MVC architecture**

---

## 🚀 Features Implemented

### ✅ Authentication  
- Register user  
- Login user  
- JWT-based authorization  
- Admin role assignment  

### ✅ Sweets Management  
- Add sweet (Admin only)  
- Fetch sweets  
- Purchase sweets (reduces stock)  

### ✅ Middleware  
- `requireAuth` – validates JWT tokens  
- `requireAdmin` – ensures admin access  

### ✅ Database  
- SQLite local database (`sweetshop.db`)  
- Tables: users, sweets  

---

## 🧪 TDD (Test Driven Development)

The `/tests/auth.test.js` file demonstrates TDD for user registration.

Jest + Supertest are used for testing.

Run tests with:

