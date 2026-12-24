# Secure User Authentication System

A full-stack user authentication application.

The application allows users to register, log in, access a protected dashboard, and securely log out. It uses JWT authentication with HttpOnly cookies and stores user information in MongoDB.

## Features

- User registration with form validation.
- User login with email and password.
- Password hashing using bcrypt.
- JWT-based authentication.
- Secure HttpOnly cookie handling.
- Protected profile API.
- Angular Auth Guard for dashboard protection.
- User dashboard displaying account information.
- Logout functionality.
- MongoDB database integration.

## Tech Stack

**Frontend**
- Angular
- TypeScript
- HTML
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Cookie Parser

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/tech23use-algo/PRODIGY_FS_01.git
cd PRODIGY_FS_01
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

Start the backend server:

```bash
npm run dev
```

The backend server runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend/auth-frontend
npm install
ng serve
```

Open the application at:

`http://localhost:4200`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in a user |
| GET | `/api/auth/profile` | Get authenticated user profile |
| POST | `/api/auth/logout` | Log out a user |

**Note:** The profile endpoint requires a valid authentication cookie.

## Authentication Workflow

1. A user registers with their name, email, and password.
2. The backend validates the information and hashes the password using bcrypt.
3. The user logs in using their registered credentials.
4. The backend verifies the password and generates a JWT.
5. The JWT is stored in an HttpOnly cookie.
6. Protected routes and APIs verify the authentication token before granting access.
7. Users can log out, which clears the authentication cookie.

## Learning Outcomes

- Building a full-stack application using Angular and Node.js.
- Connecting a frontend application to backend APIs.
- Working with MongoDB and Mongoose.
- Implementing password hashing and JWT authentication.
- Understanding HttpOnly cookies and protected routes.
- Handling API responses and errors.
- Using Git and GitHub for version control.

