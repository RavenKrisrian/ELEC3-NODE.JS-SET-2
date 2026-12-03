# ELEC 3 - Node.js Programming | Set 2

**Name:** Raven Kristian Abarintos  
**Section:** IV-BSIT C  
**Course:** ELEC 3 - Node.js Programming

## Overview

This repository contains the three activities for Node.js Set 2, from N4 to N6.

These activities demonstrate how to create a basic HTTP server, develop REST-style API endpoints, and use middleware to process HTTP requests.

## Activities

### N4 - Basic HTTP Server

Folder: `set2/n4-server`

This activity demonstrates how to create a basic web server using Node.js built-in `http` module.

The server listens on port 8000 and provides different pages based on the requested URL.

**Features:**
- Home page displaying the student's name and section.
- About page containing a short self-introduction.
- Contact page.
- 404 response for unknown URLs.
- Correct HTTP status codes and Content-Type headers.

**Concepts Used:**
- Node.js HTTP module
- HTTP requests and responses
- URL routing
- Status codes
- Response headers

**How to Run:**

```bash
cd set2/n4-server
node server.js
```
<img width="1366" height="768" alt="n4 about" src="https://github.com/user-attachments/assets/eebbd6c8-d0dd-431e-b2e7-a5c3e9de3978" />

Open your browser and visit:

```text
http://localhost:8000/
http://localhost:8000/about
http://localhost:8000/contact
http://localhost:8000/invalid
```

### N5 - REST-style API

Folder: `set2/n5-api`

This activity demonstrates how to create a REST-style API using Node.js. It uses an in-memory array to store sample student records.

**API Endpoints:**
<img width="1366" height="768" alt="n5 students" src="https://github.com/user-attachments/assets/d21ec510-0722-43ee-aa89-b6aa77e2dfd4" /><img width="1366" height="768" alt="n5 students" src="https://github.com/user-attachments/assets/e4210ee8-c093-4195-a1f0-6a1d91048025" />


| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | Display all students |
| GET | `/api/students/:id` | Display one student |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

**Features:**
- Stores at least three sample student records.
- Retrieves all student records.
- Searches for a student using an ID.
- Adds new student records.
- Updates existing student information.
- Deletes student records.
- Returns JSON responses with appropriate HTTP status codes.

**Concepts Used:**
- REST API
- HTTP methods
- JSON data
- CRUD operations
- Request body handling
- Status codes

**How to Run:**

```bash
cd set2/n5-api
node server.js
```

Use Postman to test the five API endpoints.

### N6 - Middleware and API Testing

Folder: `set2/n6-middleware`

This activity extends the N5 REST-style API by adding custom middleware.

It demonstrates how middleware processes incoming requests before they reach the route handlers.

**Features:**
- Custom logger middleware.
- Logs the HTTP method, requested URL, and date and time.
- JSON middleware sets the Content-Type header for API responses.
- Uses `next()` to continue request processing.
- Tests all five API endpoints using Postman.

**Concepts Used:**
- Middleware
- Request and response cycle
- Custom functions
- `next()` function
- HTTP methods
- JSON responses
- Postman API testing

**How to Run:**

```bash
cd set2/n6-middleware
node server.js
```
<img width="1366" height="768" alt="n6 " src="https://github.com/user-attachments/assets/876954f2-3273-4eae-a516-e6ad3289d0f6" />

Use Postman to test the GET, POST, PUT, and DELETE requests.

Check the VS Code terminal to see the logger middleware output.

## Folder Structure

```text
ELEC3-NODE.JS-SET-2/
│
├── set2/
│   ├── n4-server/
│   │   └── server.js
│   │
│   ├── n5-api/
│   │   └── server.js
│   │
│   └── n6-middleware/
│       └── server.js
│
├── .gitignore
└── README.md
```

## Requirements

- Node.js
- Visual Studio Code
- Postman or Thunder Client
- Web browser
- Git and GitHub

## How to Test the Activities

1. Open the project folder in VS Code.
2. Open the terminal.
3. Navigate to the activity folder.
4. Run the server using the appropriate Node.js command.
5. For N4, open
