# MEAN Notes App

## Tasks Completed

### Task 3 – Connect Angular to Custom Express API
Implemented Angular frontend connected with custom Express API and MongoDB.

Completed:
- Express backend setup
- MongoDB integration using Mongoose
- Angular service for API communication
- Display notes list
- Add new note functionality
- CORS configuration
- Data storage in MongoDB

Implemented APIs:

```http
GET /api/notes
POST /api/notes
```

---

### Task 4 – Add CRUD Operations (Edit & Delete)

Extended the Notes application with full CRUD functionality.

Completed:
- Create Notes
- Read Notes
- Update Notes
- Delete Notes
- Live UI updates without page refresh

Implemented APIs:

```http
PUT /api/notes/:id
DELETE /api/notes/:id
```

Frontend Features:
- Edit note
- Delete note
- Confirmation before delete
- Updated data shown immediately

---

### Task 5 – Route Guard & Simple Login

Added authentication and route protection.

Completed:
- Login page
- Session-based authentication
- Protected routes
- Logout functionality
- Redirect unauthenticated users

Authentication:

```text
Username: test
Password: test
```

Implemented APIs:

```http
POST /api/auth/login
POST /api/auth/logout
```

---

# Project Overview

A full-stack Notes Management application built using Angular, Express, and MongoDB.

Users can:
- Login
- Create notes
- View notes
- Edit notes
- Delete notes
- Logout

---

# Technologies Used

## Frontend
- Angular 21
- Angular Forms
- Angular Router
- RxJS
- TypeScript

## Backend
- Node.js
- Express 5
- Express Session
- MongoDB
- Mongoose
- CORS

---

# Note Structure

Each note contains:

```text
title
description
createdAt
```

---

# Project Structure

```plaintext
mean-notes-app/

├── backend/
│   ├── package.json
│   ├── server.js
│   ├── routes/
│   ├── models/
│   └── middleware/
│
├── frontend/
│   ├── src/
│   ├── app/
│   └── package.json
│
└── README.md
```

---

# Setup Instructions

## Backend

```bash
cd backend
npm install
npx nodemon
```

Backend URL:

```text
http://localhost:3000
```

---

## MongoDB

Run local MongoDB:

```text
mongodb://localhost:27017/mean-app
```

---

## Frontend

```bash
cd frontend
npm install
npm start
```

Frontend URL:

```text
http://localhost:4200
```

---

# Application Flow

```text
Login
 ↓
Authenticate User
 ↓
Notes Dashboard
 ↓
Create / Edit / Delete
 ↓
Logout
```

---
