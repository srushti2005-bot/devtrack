# DevTrack – Developer Project & Task Management

DevTrack is a full-stack project and task management application built using the MERN stack. It helps developers organise multiple projects, manage tasks, track priorities and monitor deadlines through a centralised dashboard.

## 1. Problem Statement

Developers managing multiple projects often struggle to keep track of pending tasks, urgent work, deadlines and completed activities.

DevTrack addresses this problem by providing a private workspace where users can create projects, organise tasks, assign priorities, track progress and manage deadlines efficiently.

## 2. Features and Functionality

### Authentication
- User registration and login.
- JWT-based authentication.
- Protected API routes.
- Password hashing.
- User-specific project and task access.

### Project Management
- Create new projects.
- View all projects.
- Edit project details.
- Delete projects.
- Automatically delete associated tasks when a project is deleted.

### Task Management
- Create, edit and delete tasks.
- Assign tasks to projects.
- Set task priorities: High, Medium and Low.
- Set task deadlines.
- Track task status: Pending, In Progress and Completed.
- Search tasks.
- Filter tasks by status and priority.

### Dashboard
- Overview of total projects and tasks.
- Task status statistics.
- Centralised project and task tracking.

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcrypt |
| API | REST APIs |
| Development Tools | VS Code, Git, GitHub, Vite |
| Testing | Node.js test runner, mongodb-memory-server |

## 4. Application Architecture

DevTrack follows a client-server architecture using the MERN stack.

### Frontend
The React application provides the user interface for authentication, project management, task management and dashboard statistics.

### Backend
The Express.js application handles API requests, authentication, validation, business logic and error handling.

### Database
MongoDB stores user accounts, projects and tasks. Mongoose provides schemas, validation and database operations.

### Request Flow

React Component → API Utility → Vite Proxy → Express Server → Authentication Middleware → Route Handler → MongoDB

The backend uses JWT authentication to identify users and restrict access to their own projects and tasks.

### Project Structure

```text
devtrack/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Projects.jsx
│   │   │   └── Tasks.jsx
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   ├── styles.css
│   │   └── useData.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── error.js
│   │   ├── models/
│   │   │   ├── Project.js
│   │   │   ├── Task.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── projects.js
│   │   │   ├── stats.js
│   │   │   └── tasks.js
│   │   ├── app.js
│   │   ├── server.js
│   │   └── utils.js
│   ├── tests/
│   │   └── api.test.js
│   ├── package.json
│   └── .env.example
│
├── docs/
│   ├── screenshots/
│   └── CODE0_LOG.md
│
├── .gitignore
└── README.md
```

## 5. Installation and Setup

### Prerequisites

Install the following:

- Node.js 20 or later.
- npm.
- MongoDB local installation or MongoDB Atlas account.
- Git.

### Clone the Repository

```bash
git clone https://github.com/srushti2005-bot/devtrack.git
cd devtrack
```

### Backend Setup

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file using the example:

```bash
cp .env.example .env
```

On Windows PowerShell, you can alternatively use:

```powershell
Copy-Item .env.example .env
```

Configure the environment variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
PORT=5000
```

Use your own MongoDB connection string and a secure JWT secret. Never commit the `.env` file to GitHub.

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### Frontend Setup

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

Open the application in your browser:

http://localhost:5173

## 6. API Documentation

The backend exposes REST API endpoints for authentication, projects, tasks and dashboard statistics.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/projects` | Retrieve projects |
| POST | `/api/projects` | Create a project |
| PATCH | `/api/projects/:id` | Update a project |
| DELETE | `/api/projects/:id` | Delete a project and its associated tasks |
| GET | `/api/tasks` | Retrieve tasks |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/stats` | Retrieve dashboard statistics |

Task listing supports search and filtering through query parameters:

```text
/api/tasks?search=api&status=In%20Progress&priority=High
```

Protected endpoints require a valid JWT authentication token.

## 7. Testing

Backend API tests are implemented using Node.js testing tools and an in-memory MongoDB instance.

Run the tests:

```bash
cd server
npm test
```

The test suite covers:

- User registration and authentication.
- Duplicate account validation.
- Invalid password handling.
- Missing authentication tokens.
- Project and task workflows.
- Task filtering.
- User ownership restrictions.
- Cascading task deletion.

### Build Verification

The frontend production build can be verified using:

```bash
cd client
npm run build
```

### Testing Results

- Backend API tests: 2 test suites passed.
- Frontend production build: Successful.
- Manual testing: Registration, login, project management, task management, search and filtering.

## 8. Application Screenshots

Screenshots demonstrating the application's functionality are available in:

[`docs/screenshots/`](https://github.com/srushti2005-bot/devtrack/tree/main/docs/screenshots)

The screenshots cover:

- User registration and login.
- Dashboard overview.
- Project creation and listing.
- Task creation and status updates.
- Task editing.
- Search and filtering.
- Responsive mobile interface.
- Backend test results.

## 9. AI Development Experience

AI-assisted development tools were used during the development of DevTrack to support implementation, debugging, code understanding, testing and documentation.

### Tools Used

**Claude**
- Assisted with application development.
- Supported component implementation and code generation.
- Helped review application functionality.

**ChatGPT**
- Assisted with understanding the MERN architecture.
- Supported debugging and implementation guidance.
- Helped with API testing and Git workflows.
- Assisted in preparing documentation.

### Development Activities

| No. | Activity | AI Assistance | Independent Verification |
|---|---|---|---|
| 1 | Application architecture | Assistance with understanding the MERN application structure. | Reviewed frontend, backend and database organisation. |
| 2 | Frontend development | Assistance with React component implementation and task editing. | Ran the application and tested user workflows. |
| 3 | Backend development | Assistance with REST API implementation and integration. | Tested API endpoints and database operations. |
| 4 | Testing and debugging | Assistance with identifying errors and improving implementation. | Executed backend tests and frontend production build. |
| 5 | Documentation and GitHub | Assistance with README preparation and Git commands. | Verified repository contents and screenshots. |

### Code0 Usage Disclosure

The required Code0 VS Code extension was installed, and GitHub Copilot CLI setup was attempted. However, integration and authorisation issues prevented successful completion of Code0-assisted development activities.

Claude and ChatGPT were the AI tools actually used during development. No Code0 activities are claimed as completed.

## 10. Known Limitations

- JWT tokens are stored in browser localStorage.
- Logout removes the token from the browser, but the token remains valid until expiration.
- No rate limiting, password reset or pagination.
- Project deletion is not wrapped in a database transaction.
- Automated frontend tests are not currently implemented.
- The Vite proxy configuration is intended for development.

## 11. Future Improvements

- Implement secure HttpOnly cookie-based authentication.
- Add pagination for large project and task lists.
- Introduce password reset functionality.
- Add automated frontend tests.
- Implement rate limiting.
- Deploy the application to a production hosting environment.

## 12. Repository

**GitHub Repository:**  
https://github.com/srushti2005-bot/devtrack

---

**DevTrack**  
Built with MongoDB, Express.js, React.js and Node.js.
