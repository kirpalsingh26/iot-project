# IOT Project Backend

## Features
- Express.js server
- MongoDB user storage
- Google and Apple OAuth login
- Session-based authentication
- CORS enabled for frontend

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Set up your `.env` file with credentials for Google, Apple, and MongoDB.
3. Start the backend:
   ```bash
   npm start
   ```

## OAuth Endpoints
- `/auth/google` — Google login
- `/auth/apple` — Apple login
- `/api/user` — Get current user
- `/api/logout` — Logout

## MongoDB
- Users are stored in the `iot_users` database.
