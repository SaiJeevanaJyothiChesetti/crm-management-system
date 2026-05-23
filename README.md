# Manufacturing CRM & BDA Management System

A polished mini CRM for manufacturing business development teams. It includes authentication, lead CRUD, task management, a kanban-style pipeline board, activity tracking, dashboard cards, charts, and a responsive sidebar UI.

## Features

- JWT authentication with register/login
- bcrypt password hashing
- Protected frontend routes
- Dashboard metrics: total leads, converted leads, pending follow-ups, revenue, and open tasks
- Lead management CRUD with assigned employee and follow-up dates
- Kanban pipeline with drag-and-drop stage updates
- Task creation, status updates, and completion
- Activity timeline for lead, task, status, and follow-up changes
- Loading states and toast notifications
- Responsive layout for desktop and mobile

## Tech Stack

Frontend:
- React + TypeScript + Vite
- React Router
- Axios
- CSS responsive UI

Backend:
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT
- bcryptjs

## Setup Instructions

Clone the repository:

```bash
git clone <your-repo-url>
cd crm-system
```

Install backend dependencies:

```bash
cd server
npm install
```

Install frontend dependencies:

```bash
cd ../client
npm install
```

## Environment Variables

Create `server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Optional frontend environment file `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Run Locally

Start backend:

```bash
cd server
npm run dev
```

Start frontend:

```bash
cd client
npm run dev
```

Open:

```text
http://localhost:5173
```

## API Routes

Auth:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`

Leads:
- `POST /api/leads`
- `GET /api/leads`
- `PUT /api/leads/:id`
- `DELETE /api/leads/:id`

Tasks:
- `POST /api/tasks`
- `GET /api/tasks`
- `PUT /api/tasks/:id`
- `PATCH /api/tasks/:id/complete`

Dashboard:
- `GET /api/dashboard`

## Screenshots

Add screenshots after running the app:

- Dashboard
- Lead management
- Kanban pipeline
- Task management

## Deployment

Frontend: deploy `client` to Vercel.

Backend: deploy `server` to Render and add environment variables in the Render dashboard.

## Live Demo

Add your deployed frontend URL here.
