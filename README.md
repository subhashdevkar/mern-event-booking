# MERN Event Booking Application

A full-stack event booking system built using the **MERN (MongoDB, Express, React, Node.js)** stack with **real-time seat updates** powered by **Socket.io**.

---

## 🎯 Frontend

### 📁 Folder Structure

```
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── lib/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── .env
```

### 🔌 API Layer

- **apiClient.js** – Manages HTTP requests using Axios and automatically attaches the JWT token from local storage.
- **API Services** – Handle authentication, event, and booking requests using centralized service functions.

### 🛠️ Tech Stack

React, React Router DOM, Vite, Axios, Socket.io Client, React Hook Form, Zod, Tailwind CSS, shadcn/ui, Lucide React

### ⚡ Real-time Updates

Real-time communication is implemented using **Socket.io** for live seat availability updates when users book events.

**Socket Events:**

- joinEvent
- leaveEvent
- bookEvent
- seatUpdate

### 🚀 Commands

```bash
npm install        # Install dependencies
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run linter
```

### 📝 Environment Variables

Create a `.env` file in the `frontend/` directory:

```env
VITE_BACKEND_URL=http://localhost:4000
```

---

## 🔧 Backend

### 📁 Folder Structure

```
backend/
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── socket/
├── seed.js
├── index.js
├── postman_collection.json
└── package.json
```

### 🛠️ Tech Stack

Node.js, Express, MongoDB, Mongoose, Socket.io, JWT, bcrypt, CORS, dotenv, nodemon

### 📊 Models

- **User Model** – Stores user information and credentials
- **Event Model** – Manages event details and seat availability
- **Booking Model** – Records user bookings and seat allocations

### 🛡️ Middleware

Includes authentication, validation, and error-handling logic for API routes.

### 🔌 Socket

Socket.io powers real-time seat management and event room communication for live updates across clients.

### 🧩 Seed Data

The `seed.js` file automatically populates the event list data when the server starts.

### 📮 Postman Collection

A complete API documentation is available in `backend/postman_collection.json` for easy testing.

### 📝 Environment Variables

Create a `.env` file in the `backend/` directory:

```env
JWT_KEY=event_booking
MONGODB_URL=your_mongodb_connection_string_here
PORT=4000
```

### 🚀 Run Command

```bash
npm install
npm start
```

Server runs at **[http://localhost:4000](http://localhost:4000)**.

---

## 🌟 Features

- ✅ User authentication (Register/Login)
- ✅ Event listing and details view
- ✅ Real-time seat updates with Socket.io
- ✅ Event booking system
- ✅ Protected routes
- ✅ Toast notifications
- ✅ Form validation

---

**Postman Collection:** `backend/postman_collection.json`
**Seed Data:** `backend/seed.js` (auto-populates events)
