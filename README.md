# TaskFlow – Task Management System

TaskFlow is a full-stack MERN (MongoDB, Express.js, React, Node.js) task management application designed to help you organize, prioritize, and track your daily work from a clean, responsive dashboard.

---

## Features

- **Dashboard Overview**: Real-time summary of Total Tasks, Completed Tasks, Pending Tasks, and Task Completion Percentage with a visual progress bar.
- **Full Task Management (CRUD)**:
  - Create new tasks with a title, description, priority (`Low`, `Medium`, `High`), and due date.
  - Edit existing task details and status.
  - Toggle tasks between `Pending` and `Completed` with one click.
  - Delete tasks with a confirmation dialog to prevent accidental removal.
- **Search & Filtering**:
  - Search tasks by title in real time.
  - Filter by status (`All`, `Pending`, `Completed`).
  - Filter by priority (`All`, `Low`, `Medium`, `High`).
- **Responsive UI**: Clean sidebar navigation, mobile-friendly drawer, priority badges, overdue date indicators, and loading/error states.
- **Persistent Storage**: All tasks are stored in MongoDB Atlas using Mongoose with schema validation.

---

## Technology Stack

- **Frontend**: React, Vite, Axios, CSS3
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas, Mongoose
- **Environment & Security**: `dotenv`, `cors`, `.gitignore`

---

## Architecture

TaskFlow follows a clean client-server architecture:

1. **Frontend (`TaskFlow/frontend`)**: A React + Vite single-page application that manages UI state and communicates with the backend REST API via Axios (`src/api/taskApi.js`).
2. **Backend (`TaskFlow/backend`)**: An Express.js REST API server (`server.js`) that handles routing (`routes/taskRoutes.js`), business logic and validation (`controllers/taskController.js`), and database modeling (`models/Task.js`).
3. **Database**: MongoDB Atlas stores the `tasks` collection, connected via Mongoose (`config/db.js`) using the `MONGO_URI` environment variable.

---

## Folder Structure

```text
TaskFlow/
├── .env.example
├── .gitignore
├── README.md
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── package.json
│   └── server.js
└── frontend/
    ├── index.html
    ├── package.json
    └── src/
        ├── api/
        │   └── taskApi.js
        ├── components/
        │   ├── ConfirmDialog.jsx
        │   ├── DashboardStats.jsx
        │   ├── FilterBar.jsx
        │   ├── Sidebar.jsx
        │   ├── TaskCard.jsx
        │   └── TaskModal.jsx
        ├── App.jsx
        ├── index.css
        └── main.jsx
```

---

## Installation Instructions

### 1. Clone or open the project
Navigate to the `TaskFlow` directory:
```bash
cd TaskFlow
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### 4. Configure Environment Variables
Copy `.env.example` to `.env` inside `TaskFlow/` (or `TaskFlow/backend/`):
```bash
cp .env.example .env
```
Update `.env` with your MongoDB Atlas connection string:
```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/taskflow?retryWrites=true&w=majority
```

> **Security Note:** Never commit your `.env` file or hardcode database credentials. `.env` is already listed in `.gitignore`.

---

## MongoDB Atlas Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a new **Cluster** (the free M0 tier works great).
3. Under **Database Access**, create a database user with read/write permissions.
4. Under **Network Access**, add your current IP address (or `0.0.0.0/0` for development).
5. Click **Connect** → **Drivers**, copy the connection string, and paste it into your `.env` file as `MONGO_URI` (replacing `<username>` and `<password>`).

---

## How to Run Frontend and Backend

Open **two terminal windows**:

### Terminal 1 – Start the Backend Server
```bash
cd TaskFlow/backend
npm run dev
```
The API server will run at `http://localhost:5000`.

### Terminal 2 – Start the Frontend Dev Server
```bash
cd TaskFlow/frontend
npm run dev
```
The React app will run at `http://localhost:5173`.

---

## API Endpoint Documentation

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Request Body / Query |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Health check | None |
| `GET` | `/tasks` | Get all tasks | Optional query: `?search=...&status=Pending\|Completed&priority=Low\|Medium\|High` |
| `GET` | `/tasks/:id` | Get a single task by ID | None |
| `POST` | `/tasks` | Create a new task | `{ "title": "string", "description": "string", "priority": "Low\|Medium\|High", "dueDate": "YYYY-MM-DD" }` |
| `PUT` | `/tasks/:id` | Update an existing task | Any of `{ title, description, priority, status, dueDate }` |
| `DELETE` | `/tasks/:id` | Delete a task | None |

---

## Screenshots

### Dashboard & All Tasks
![Dashboard](./screenshots/dashboard.png)

### Create New Task Modal
![Task Modal](./screenshots/task-modal.png)

### Filtered Views (Pending & Completed)
![Pending Tasks](./screenshots/pending-filter.png)
![Completed Tasks](./screenshots/completed-filter.png)

---

## Testing Instructions

1. **Verify Backend Health**:
   Open `http://localhost:5000/api/health` in your browser or run:
   ```bash
   curl http://localhost:5000/api/health
   ```
2. **Verify Frontend Build**:
   ```bash
   cd TaskFlow/frontend
   npm run build
   ```
3. **Verify CRUD Operations in the UI**:
   - Click **+ New Task**, fill in a title, description, priority, and due date, and save.
   - Confirm the task appears in the grid and the **Total Tasks** / **Pending** counters update.
   - Click the circle button on a task card to toggle it to **Completed** and verify the **Completion Rate** updates.
   - Click the edit (✏️) button to modify a task, and the delete (🗑️) button to remove it.
   - Test the search bar and status/priority dropdowns.

---

## AI-Assisted Development Experience

Using AI assistance during development sped up project scaffolding, boilerplate setup, and troubleshooting, while keeping the codebase organized into clear backend (`config`, `models`, `routes`, `controllers`) and frontend (`api`, `components`) layers. Every generated file and endpoint was reviewed and tested locally to ensure proper validation, error handling, and MongoDB Atlas connectivity.

### Examples of How Code0 Assisted Development

1. **Project Scaffolding & Architecture**:
   - **How it helped**: Structured the separation between `TaskFlow/backend` (Express + Mongoose) and `TaskFlow/frontend` (React + Vite), and set up `.env.example` and `.gitignore` so secrets are never committed.
   - **Independently verified**: Checked `package.json` scripts, folder paths, and confirmed `.env` is excluded by `.gitignore`.
   - **Outcome**: Clean, maintainable MERN project structure ready for independent frontend and backend execution.

2. **Mongoose Schema & REST API Validation**:
   - **How it helped**: Drafted `models/Task.js` with `title`, `description`, `priority` (`Low`/`Medium`/`High`), `status` (`Pending`/`Completed`), and `dueDate`, along with `controllers/taskController.js` CRUD handlers.
   - **Independently verified**: Tested `POST`, `GET`, `PUT`, and `DELETE` requests against `/api/tasks` and verified invalid ObjectId and missing-title error responses (`400`/`404`).
   - **Outcome**: Reliable REST API with input validation and consistent JSON error handling.

3. **Frontend Components & Axios Integration**:
   - **How it helped**: Built reusable React components (`DashboardStats`, `FilterBar`, `TaskCard`, `TaskModal`, `ConfirmDialog`, `Sidebar`) and centralized API calls in `src/api/taskApi.js`.
   - **Independently verified**: Ran `npm run build` with Vite to confirm zero bundling errors and verified loading/error states and responsive layout.
   - **Outcome**: Responsive task dashboard with live statistics, search, and status/priority filtering.

4. **Database Connection & Environment Debugging**:
   - **How it helped**: Diagnosed MongoDB Atlas connection failures caused by missing `.env` variables and unwhitelisted IP addresses in Atlas Network Access.
   - **Independently verified**: Configured `TaskFlow/.env`, updated MongoDB Atlas IP Access List, and confirmed `MongoDB Connected` and `/api/health` returned `ok`.
   - **Outcome**: Stable end-to-end connection between the React frontend, Express API, and MongoDB Atlas.
