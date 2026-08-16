# Collaborative To-Do List REST API

A production-ready REST API for a collaborative to-do list application, built with **Node.js**, **Express**, and **MongoDB** (via **Mongoose**).

## Features

- Full CRUD REST API (`POST`, `GET`, `PUT`/`PATCH`, `DELETE`) for a `Task` resource
- Mongoose schema with validation (required `title`, 100-character limit, automatic timestamps)
- Query-parameter filtering (`GET /api/tasks?completed=true`)
- Centralized `express.json()` body parsing middleware
- Global error-handling middleware that returns clean JSON errors (400/404/500) instead of raw stack traces
- Postman collection covering all five endpoints

## Project structure

```
todo-api/
├── config/
│   └── db.js               # MongoDB connection logic
├── controllers/
│   └── taskController.js   # CRUD business logic
├── middleware/
│   ├── asyncHandler.js     # Wraps async routes for centralized error handling
│   ├── notFound.js         # 404 handler for unmatched routes
│   └── errorHandler.js     # Global error handler (400 / 404 / 500)
├── models/
│   └── Task.js             # Mongoose Task schema
├── routes/
│   └── taskRoutes.js       # /api/tasks route definitions
├── demo/
│   └── inmemory-server.js  # In-memory demo server used only to capture
│                            # request/response screenshots in sandboxed
│                            # environments without external DB access
├── .env.example
├── DATABASE_SETUP.md
├── postman_collection.json
├── server.js                # App entry point
└── package.json
```

## Quick start

```bash
npm install
cp .env.example .env   # then edit MONGO_URI
npm run dev
```

See `DATABASE_SETUP.md` for full local and MongoDB Atlas setup instructions.

## API Reference

| Method | Endpoint          | Description                              | Success | Errors        |
|--------|-------------------|-------------------------------------------|---------|----------------|
| POST   | `/api/tasks`      | Create a new task                         | 201     | 400            |
| GET    | `/api/tasks`      | List all tasks (supports `?completed=`)   | 200     | —              |
| GET    | `/api/tasks/:id`  | Get a single task                         | 200     | 404            |
| PUT/PATCH | `/api/tasks/:id` | Update a task                          | 200     | 400, 404       |
| DELETE | `/api/tasks/:id`  | Delete a task                             | 200     | 404            |

## Publishing this project to your own public GitHub repository

1. Create a new **empty** public repository on GitHub (no README/license/gitignore) named e.g. `todo-api`.
2. From inside this project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: REST API for collaborative to-do list"
   git branch -M main
   git remote add origin https://github.com/<your-username>/todo-api.git
   git push -u origin main
   ```
3. Copy the repository URL (e.g. `https://github.com/<your-username>/todo-api`) into the report where indicated, and confirm the repo's visibility is set to **Public** under Settings.

## License

ISC
