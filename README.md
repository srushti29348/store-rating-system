# ⭐ Store Rating System (Full Stack Web Application)

A role-based full-stack web application that allows users to rate stores from 1 to 5. The system supports Admin, Normal Users, and Store Owners with different permissions and dashboards.

---

## 🚀 Tech Stack

### Frontend:
- React.js
- React Router DOM
- CSS

### Backend:
- Node.js
- Express.js

### Database:
- MySQL (Sequelize ORM)

---

## 👥 User Roles

### 🟢 System Administrator
- Add new users (Admin, Normal User, Store Owner)
- Add new stores
- View dashboard statistics:
  - Total users
  - Total stores
  - Total ratings
- View all users and stores

---

### 🔵 Normal User
- Register and login
- View all stores
- Search stores by name or address
- Submit rating (1–5)
- Update their rating
- View overall store ratings

---

### 🟣 Store Owner
- Login to platform
- View users who rated their store
- View average rating of their store
- Monitor feedback for their store

---

## 🔐 Authentication & Security

- JWT-based authentication
- Role-based access control
- Password encryption using bcrypt
- Protected routes based on user role

---

## ⭐ Core Features

- Role-based login system
- Store rating system (1–5 stars)
- One user → one rating per store
- Admin dashboard with statistics
- Store owner analytics view
- Search functionality for stores
- Secure authentication system

---

## 🧠 Form Validations

### User Validation Rules:
- Name: 20–60 characters
- Address: Maximum 400 characters
- Email: Must be valid format
- Password:
  - 8–16 characters
  - At least 1 uppercase letter
  - At least 1 special character

---

## 📂 Project Structure
store-rating-system/

├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── README.md
