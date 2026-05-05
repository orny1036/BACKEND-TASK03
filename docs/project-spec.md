# Project Name
TASK MANAGER CRUD APP (#Task03)

## 1. Overview
A simple in-memory Task Manager REST API built with Node.js and Express.js.
No database. Tasks live in a server-side array. Supports full CRUD with
filtering, sorting, and search.

---

## 2. Tech Stack
- Node.js
- Express.js
- In-memory storage (array)

---

## 3. Task Model

| Field       | Type   | Required | Notes                                                           |
|-------------|--------|----------|-----------------------------------------------------------------|
| id          | Number | Auto     | Generated via `Date.now()`                                      |
| title       | String | Yes      |                                                                 |
| description | String | No       | Defaults to empty string                                        |
| status      | String | No       | `'to-do'`, `'in-progress'`, `'completed'`. Defaults to `'to-do'` |

---

## 4. API Specification

### Get All Tasks
`GET /tasks`

Optional query params:
- `?status=to-do` — filter by status
- `?search=keyword` — search by title or description
- `?sortBy=id` or `?sortBy=title` — sort results

Response:
```json
{
  "success": true,
  "count": 2,
  "data": [...]
}
```

### Get Single Task
`GET /tasks/:id`

### Create Task
`POST /tasks`

Body:
```json
{
  "title": "Learn Express",
  "description": "Understand routing and middleware",
  "status": "to-do"
}
```

### Update Task
`PUT /tasks/:id`

Body (all fields optional):
```json
{
  "title": "Updated title",
  "status": "in-progress"
}
```

### Delete Task
`DELETE /tasks/:id`

---

## 5. Error Handling
- Missing required fields → `400 Bad Request`
- Resource not found → `404 Not Found`
- Invalid query params → `400 Bad Request`
- All unmatched routes → custom 404 middleware
- Centralized error handler as last middleware

---

## 6. Folder Structure
server.js
/routes/taskRoutes.js
/controllers/taskController.js
/middleware/errorHandler.js
/middleware/notFoundHandler.js
/docs/project-spec.md
---

## 7. Storage Note
Tasks are stored in a JavaScript array in memory.
All data resets on server restart. Intentional for this project's scope.