# 🏎 Hot Wheels Vault — MERN Stack App

A full-stack diecast car collection tracker built with MongoDB, Express, React, and Node.js.

---

## 📁 Project Structure

```
hotwheels-collection/
├── backend/          ← Express + Node.js API
│   ├── models/       ← Mongoose schemas
│   ├── routes/       ← API endpoints
│   ├── middleware/   ← JWT auth middleware
│   ├── .env          ← Environment variables (MongoDB URI, JWT secret)
│   └── server.js     ← Entry point
└── frontend/         ← React app
    ├── src/
    │   ├── context/  ← Auth context (global state)
    │   ├── pages/    ← Login, Register, Dashboard
    │   ├── components/ ← Navbar, CarModal
    │   └── index.css ← Global styles
    └── public/
```

---

## ⚙️ Prerequisites

Make sure you have installed:
- **Node.js** v18+ → https://nodejs.org
- **npm** v9+

---

## 🚀 Setup & Run Instructions

### Step 1 — Install Backend Dependencies

```bash
cd hotwheels-collection/backend
npm install
```

### Step 2 — Configure Environment (Already Done)

The `.env` file is pre-configured with your MongoDB connection:
```
MONGODB_URI=mongodb+srv://omkar:omkar123@cluster0.j0wdpjr.mongodb.net/hotwheels
JWT_SECRET=hotwheels_super_secret_jwt_key_2024
PORT=5000
```

### Step 3 — Start the Backend Server

```bash
# From the /backend folder:
npm run dev       # (uses nodemon — auto-restarts on changes)
# OR
npm start         # (plain node)
```

✅ You should see:
```
🚀 Server running on http://localhost:5000
✅ MongoDB Connected Successfully
```

### Step 4 — Install Frontend Dependencies

Open a **new terminal**:

```bash
cd hotwheels-collection/frontend
npm install
```

### Step 5 — Start the React Frontend

```bash
npm start
```

✅ App opens at → **http://localhost:3000**

---

## 🌐 API Endpoints

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| POST | /api/auth/register | Register new user | No |
| POST | /api/auth/login | Login | No |
| GET | /api/auth/me | Get current user | Yes |
| GET | /api/cars | Get all cars (with filters) | Yes |
| POST | /api/cars | Add new car | Yes |
| PUT | /api/cars/:id | Update car | Yes |
| DELETE | /api/cars/:id | Delete car | Yes |
| PATCH | /api/cars/:id/favorite | Toggle favorite | Yes |

---

## ✨ Features

- 🔐 **JWT Authentication** — Register & Login with secure tokens
- 🚗 **Full CRUD** — Add, edit, delete cars in your collection
- 📷 **Image Upload** — Upload photos of your cars
- ⭐ **Favorites** — Mark your favorite cars
- 🏷 **For Sale** — Mark cars as available for sale
- 🔍 **Search & Filter** — Filter by category, condition, search by name
- 📊 **Stats Dashboard** — See total, favorites, and for-sale counts
- 🎨 **Racing Theme** — Bold Hot Wheels-inspired red/yellow/black UI

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6 |
| State | React Context API |
| HTTP | Axios |
| Styling | Custom CSS (no framework) |
| Toast | react-hot-toast |
| Backend | Express.js, Node.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Auth | JWT + bcryptjs |
| Upload | Multer |

---

## ❗ Troubleshooting

**MongoDB not connecting?**
- Check your internet connection (MongoDB Atlas requires it)
- Whitelist your IP in Atlas → Network Access

**Port already in use?**
- Change `PORT=5000` in `.env` and update `proxy` in `frontend/package.json`

**npm install fails?**
- Run `npm install --legacy-peer-deps`
