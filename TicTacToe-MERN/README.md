# Tic-Tac-Toe MERN Mini Project

A full-stack Tic-Tac-Toe game with React + Vite frontend and Node.js + Express + MongoDB backend.

## Project structure

```text
TicTacToe-MERN/
├── frontend/                 # React + Vite user interface and gameplay
│   ├── src/
│   ├── index.html
│   └── package.json
├── backend/                  # Express API and MongoDB match-history model
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

## Run locally

### 1. Start the backend

Open a terminal in the `backend` folder:

```bash
npm install
```

Copy `.env.example` to `.env` and set `MONGO_URI` to your MongoDB Atlas connection string. Then run:

```bash
npm run dev
```

If your backend package doesn't have a dev script, run `npm start` instead.

### 2. Start the frontend

Open a second terminal in the `frontend` folder:

```bash
npm install
npm run dev
```

Open the Vite URL shown in terminal (usually http://localhost:5173).

By default, the frontend uses the API at `http://localhost:5000`. For deployment, create a frontend environment variable `VITE_API_URL` containing the deployed backend URL (without a trailing slash).

## Deploy

- Database: MongoDB Atlas
- Backend: Render (set `MONGO_URI` environment variable; start command `npm start`)
- Frontend: Vercel (set `VITE_API_URL` to the backend's deployed URL)

See the README files inside `frontend/` and `backend/` for component-specific notes.
