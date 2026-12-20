# Activity 01 – Backend Security Review

**Status: Completed**

## 1. Objective

Review the backend authentication, authorization, and task-management implementation to identify potential security issues and improve input validation.

## 2. Tools Used

- Code0 VS Code Extension
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token

## 3. Files Reviewed

- `backend/controllers/taskController.js`
- `backend/routes/taskRoutes.js`
- `backend/middleware/authMiddleware.js`
- `backend/models/Task.js`

## 4. Code0 Review

Code0 was used to inspect the task controller and associated authentication and authorization logic.

The review focused on:

- Task ownership validation.
- JWT authentication.
- Search input handling.
- Request validation.
- Invalid task ID handling.

## 5. Findings and Improvements

### Finding 1: Task Ownership Validation

The review examined whether users could access or modify tasks belonging to other users.

The task controller uses the authenticated user's ID in database queries to restrict task access.

### Finding 2: Search Regular Expression Handling

The original implementation directly used user-provided search input in a MongoDB regular expression.

**Improvement implemented:**

- Escaped regular-expression special characters.
- Restricted search input length to 100 characters.

### Finding 3: Title Input Validation

The original update logic called `.trim()` without checking the input type.

**Improvement implemented:**

- Added string type validation.
- Rejected empty titles.
- Enforced a maximum title length of 100 characters.
- Trimmed whitespace before saving.

### Finding 4: JWT Authentication Middleware

The authentication middleware was improved to:

- Verify JWT signatures.
- Restrict accepted signing algorithms to HS256.
- Validate the decoded user ID.
- Handle missing JWT configuration.
- Reject invalid and expired tokens.

## 6. Files Modified

| File | Improvements |
|---|---|
| `taskController.js` | Search and title validation |
| `taskController.js` | Deadline and ObjectId validation |
| `authMiddleware.js` | JWT verification improvements |
| `authMiddleware.js` | Token payload validation |

## 7. Outcome

The backend security review improved input validation, authentication checks, and task ownership protection.