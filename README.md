# TaskFlow

A task management app (simplified Trello/Asana) built with Node.js, Express and MongoDB.

## Tech stack
- Node.js, Express
- MongoDB Atlas, Mongoose
- JWT authentication, bcrypt

## Features so far
- User registration and login
- JWT-protected routes
- Create projects linked to the logged-in user

## Coming next
- List, update and delete projects
- Tasks, assignments, priorities, statuses and comments
- React frontend

## Run it locally
1. `cd backend`
2. `npm install`
3. Create a `.env` file with `PORT`, `MONGO_URI` and `JWT_SECRET` (see `.env.example`)
4. `npm run dev`