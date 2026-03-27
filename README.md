# Person Management System

A full-stack CRUD web application built with React, Node.js, Express, PostgreSQL, and Docker Compose.

## Features
- Add a new person
- View all people
- Update a person
- Delete a person

## Technologies
- React
- Node.js
- Express
- PostgreSQL
- Docker Compose

## Project Structure
- docker-compose.yml
- .env.example
- backend/
- frontend/
- db/init.sql
- README.md

## Run
```bash
docker compose up --build
```

## URLs
- Frontend: http://localhost:5173
- Backend: http://localhost:5001/api/people

## API Endpoints
- GET /api/people
- GET /api/people/:id
- POST /api/people
- PUT /api/people/:id
- DELETE /api/people/:id

## Database
Table: people
- id
- full_name
- email