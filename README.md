# DevTrack

Developer project and task management, built with MongoDB, Express, React and Node.

## Problem
Developers juggling several projects lose track of what is pending, urgent or finished. DevTrack keeps projects, tasks, priorities and deadlines in one private workspace.

## Features
- User registration and JWT-based authentication
- Project creation, editing and deletion
- Task creation, editing and deletion
- Task priorities, deadlines and status tracking
- Search and filtering
- Dashboard statistics
  
## Run it
Needs Node 20+ and MongoDB (local or Atlas).

    cd server && npm install && cp .env.example .env   # edit JWT_SECRET and MONGO_URI
    npm run dev

    cd client && npm install && npm run dev            # http://localhost:5173

## Structure
- `server/src/models`: Mongoose schemas and validation
- `server/src/routes`: one router per resource
- `server/src/middleware`: authentication and central error handling
- `client/src/components`: one component per screen
- `client/src/api.js`, `useData.js`: all requests, loading and errors

## How a request flows
React component → `api()` adds the JWT → Vite proxy → Express → `requireAuth` sets `req.userId` → the route queries only that owner’s documents → errors go to `errorHandler`.

## API
| Method | Path | Purpose |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | Get a token |
| GET, POST | /api/projects | List, create |
| PATCH, DELETE | /api/projects/:id | Edit, delete with its tasks |
| GET, POST | /api/tasks?search=&status=&priority= | List, create |
| PATCH, DELETE | /api/tasks/:id | Update, delete |
| GET | /api/stats | Dashboard counts |

## Testing
`cd server && npm test` runs API tests against an in-memory MongoDB (downloads a MongoDB binary on first run).

## Known limitations
- Token is kept in localStorage, so an XSS bug could expose it; HttpOnly cookies would be safer.
- Logout only removes the token in the browser; it stays valid until it expires (1 day).
- No rate limiting, password reset or pagination.
- Project deletion is not wrapped in a transaction.
- Tasks can be edited, including title, project, priority and deadline.
- No automated frontend tests; the proxy setup covers development only.
