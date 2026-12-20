# Activity 02 – REST API Review

**Status: Completed**

## 1. Objective

Review the REST API implementation of TaskFlow to improve endpoint consistency, request handling, validation, and error responses.

## 2. Tools Used

- Code0 VS Code Extension
- Express.js
- Node.js
- MongoDB
- Postman

## 3. Files Reviewed

- `backend/routes/authRoutes.js`
- `backend/routes/taskRoutes.js`
- `backend/controllers/authController.js`
- `backend/controllers/taskController.js`

## 4. Review Areas

The API review covered:

- HTTP methods and endpoint organization.
- Request body validation.
- Authentication requirements.
- HTTP status codes.
- Error handling.
- CRUD operations.
- User-specific resource access.

## 5. API Endpoints Reviewed

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Authenticate user |
| GET | `/api/auth/me` | Retrieve current user |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Retrieve tasks |
| GET | `/api/tasks/:id` | Retrieve individual task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

## 6. Improvements Reviewed

The API implementation uses:

- Authentication middleware for protected task endpoints.
- Appropriate HTTP methods for CRUD operations.
- Validation for task inputs.
- Structured JSON responses.
- Error handling for invalid requests and missing resources.
- User-specific filtering for task operations.

## 7. Outcome

The review helped examine the API structure and improve consistency in request processing, validation, and response handling.
