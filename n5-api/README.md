# N5 Students REST API

Name: Raven Kristian Abarintos  
Section: IV-BSIT C

Run with `node server.js`. The API uses an in-memory array, so changes reset when the server restarts.

Base URL: `http://localhost:8000/api/students`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | Return all students |
| GET | `/api/students/:id` | Return one student by ID |
| POST | `/api/students` | Add a student. JSON body: `{"name":"Sam Lee","course":"BSIT"}` |
| PUT | `/api/students/:id` | Update a student's name and course |
| DELETE | `/api/students/:id` | Delete a student |

All responses use JSON. Sample records are loaded when the server starts.
