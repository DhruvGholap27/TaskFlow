
# TaskFlow – Smart Task Management System

TaskFlow is a full-stack MERN application that helps users organize, manage, and track their daily tasks through a simple and responsive dashboard.

Users can create an account, securely log in, manage their tasks, monitor deadlines, and track their productivity.

## Features

### Authentication
- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Protected routes
- Persistent login sessions

### Task Management
- Create new tasks
- View all personal tasks
- Edit existing tasks
- Delete tasks
- Update task status
- Set task priority and deadlines

### Dashboard
- Total task statistics
- Pending, In Progress, and Completed counts
- Overdue task count
- Search tasks by title or description
- Filter tasks by status and priority
- Sort tasks by creation date, deadline, and priority
- Success and error notifications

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
- JWT
- bcrypt

## Project Structure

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
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account or a local MongoDB instance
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

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own MongoDB connection string and a secure JWT secret.

Start the backend:

```bash
npm run dev
```

The backend runs at:

http://localhost:5000

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at:

http://localhost:5173

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Get current user |

### Tasks

All task endpoints require JWT authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get user's tasks |
| GET | `/api/tasks/:id` | Get a specific task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Screenshots

Screenshots of the application will be added here.

<!-- Add screenshots in a docs/screenshots folder and link them here. -->

## Testing

The application has been manually tested for:

- User registration and login
- Authentication persistence after refreshing
- Protected dashboard access
- Task creation
- Task editing
- Task deletion
- Task status updates
- Search and filtering
- Sorting
- Dashboard statistics
- Responsive layout

Additional testing evidence and development activity documentation will be maintained as part of the project submission.

## Future Improvements

- Task reminders and notifications
- Calendar-based task view
- Analytics and productivity charts
- Deployment with a hosted database
- Automated backend and frontend tests

## Author

**Dhruv Gholap**

GitHub: [DhruvGholap27](https://github.com/DhruvGholap27)
