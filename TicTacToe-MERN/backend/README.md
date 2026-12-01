# Tic-Tac-Toe Backend (Node.js + Express + MongoDB)

## Setup
1. Install Node.js.
2. Open this folder in VS Code terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and set `MONGO_URI` to your MongoDB Atlas connection string.
5. Run `npm run dev` (or `npm start`). The API runs on port 5000 by default.

## Deploy
Deploy this folder as a Render Web Service. Set Root Directory to this folder's root, Build Command to `npm install`, Start Command to `npm start`, and configure `MONGO_URI` and `PORT` in environment variables. Then set the frontend `VITE_API_URL` to the deployed backend URL.
