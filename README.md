# TaskFlow – Smart Task Management System

TaskFlow is a full-stack MERN application that helps users organize, manage, and track their daily tasks through a simple and responsive dashboard.

Users can create an account, securely log in, manage their personal tasks, monitor deadlines, and track their productivity.

## Features

### Authentication

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected routes.
- Persistent login sessions.

### Task Management

- Create new tasks.
- View personal tasks.
- Edit existing tasks.
- Delete tasks.
- Update task status.
- Set task priority and deadlines.

### Dashboard

- Total task statistics.
- Pending, In Progress, and Completed counts.
- Overdue task count.
- Search tasks.
- Filter tasks by status and priority.
- Sort tasks by creation date, deadline, and priority.
- Success and error notifications.

## Tech Stack

**Frontend**

- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React
- React Hot Toast

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- bcrypt

## Application Architecture

TaskFlow follows a client-server architecture.

1. **Frontend:** React provides the user interface, dashboard, authentication pages, and task-management components.
2. **API Layer:** Axios communicates with the Express backend through REST API endpoints.
3. **Authentication:** JWT middleware protects private API routes and identifies authenticated users.
4. **Backend:** Express controllers handle authentication, task operations, validation, and error responses.
5. **Database:** MongoDB stores user accounts and task information through Mongoose models.

### Project Structure

```text
TaskFlow/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── docs/
│   ├── screenshots/
│   └── code0-activities/
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/DhruvGholap27/TaskFlow.git
cd TaskFlow
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Replace the placeholder values with your MongoDB connection string and a secure JWT secret.

Start the backend:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

## API Endpoints

### Authentication

| Method | Endpoint             | Description      |
| ------ | -------------------- | ---------------- |
| POST   | `/api/auth/register` | Register a user  |
| POST   | `/api/auth/login`    | Log in           |
| GET    | `/api/auth/me`       | Get current user |

### Tasks

All task endpoints require JWT authentication.

| Method | Endpoint         | Description         |
| ------ | ---------------- | ------------------- |
| POST   | `/api/tasks`     | Create a task       |
| GET    | `/api/tasks`     | Get user's tasks    |
| GET    | `/api/tasks/:id` | Get a specific task |
| PUT    | `/api/tasks/:id` | Update a task       |
| DELETE | `/api/tasks/:id` | Delete a task       |

## Application Screenshots

Screenshots of the application's main workflows are maintained in `docs/screenshots/`.

### Login Page
![Login Page](docs/screenshots/LoginPage.png)

### Dashboard
![Dashboard](docs/screenshots/DashBoard.png)

### Create Task
![Create Task](docs/screenshots/CreateTask.png)

## AI Development Experience – Code0

Code0, the VS Code extension provided for the assessment, was used during the development of TaskFlow to assist with code understanding, security review, API analysis, frontend review, and debugging.

The suggestions were reviewed before implementation, and relevant changes were examined independently.

### Code0 Development Activities

| No. | Activity                   | Outcome                                                                                        |
| --- | -------------------------- | ---------------------------------------------------------------------------------------------- |
| 01  | Backend Security Review    | Reviewed authentication, task ownership, search handling, and input validation.                |
| 02  | REST API Review            | Reviewed endpoint organization, request handling, validation, and error responses.             |
| 03  | Frontend Code Review       | Reviewed React components, authentication state, API integration, and dashboard functionality. |
| 04  | Bug Analysis and Debugging | Used AI-assisted analysis to investigate application issues and identify improvements.         |

### Detailed Activity Documentation

The individual activity reports include the objectives, reviewed files, findings, improvements, and outcomes.

- [Activity 01 – Backend Security Review](docs/code0-activities/activity-01-security-review.md)
- [Activity 02 – REST API Review](docs/code0-activities/activity-02-api-review.md)
- [Activity 03 – Frontend Code Review](docs/code0-activities/activity-03-frontend-review.md)
- [Activity 04 – Bug Analysis and Debugging](docs/code0-activities/activity-04-debugging-review.md)

### Independent Verification

Code0 was used as an assistance tool rather than treated as an automatic source of truth.

The development process included reviewing suggested code changes, inspecting the implementation, and manually checking the application's authentication and task-management workflows.

Screenshots of actual Code0 interactions and supporting evidence are maintained in `docs/code0-activities/evidence/screenshots/`.

## Testing and Debugging

The application development included manual verification of the following workflows:

- User registration and login.
- Authentication persistence after refreshing.
- Protected dashboard access.
- Task creation.
- Task editing.
- Task deletion.
- Task status updates.

Additional validation and debugging work is documented in the Code0 activity reports.

## Future Improvements

- Task reminders and notifications.
- Calendar-based task view.
- Analytics and productivity charts.
- Deployment with a hosted database.
- Automated backend and frontend tests.

## Author

**Dhruv Gholap**

GitHub: [DhruvGholap27](https://github.com/DhruvGholap27)

Project Repository: [TaskFlow](https://github.com/DhruvGholap27/TaskFlow)
