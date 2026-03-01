# MERN Todo Application

A production-ready MERN todo app with clean architecture and modern UI.

## Folder Structure

```bash
.
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend
    ├── src
    │   ├── api
    │   ├── components
    │   ├── context
    │   ├── pages
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    ├── package.json
    └── tailwind.config.js
```

## Backend Setup

1. `cd backend`
2. `cp .env.example .env`
3. Update `MONGO_URI` in `.env`.
4. `npm install`
5. `npm run dev`

API base URL: `http://localhost:5000/api`

## Frontend Setup

1. `cd frontend`
2. `cp .env.example .env`
3. `npm install`
4. `npm run dev`

App URL: `http://localhost:5173`

## Features

- Create / Read / Update / Delete Todos
- Mark pending/completed
- Search + filter by status
- Pagination
- Toast notifications
- Loading/empty states
- Edit modal
- Dark/light mode toggle
- Responsive modern card UI
