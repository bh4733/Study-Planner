# Student Study Planner

A single-page application for organising study tasks, tracking deadlines and managing academic workload. Built with **React** (Vite) on the front end and a **Node/Express** API on the back end.

## Requirements

- **Node.js 20.19+ or 22.12+** (required by Vite)
- npm (comes with Node.js)
- A modern browser such as Chrome, Edge or Firefox

Ports **3000** (API) and **5173** (front end) need to be free.

## Getting started

From the project's root folder:

```bash
npm install      # installs everything and creates the sample data
npm run dev      # starts the API and the front end together
```

Then open **http://localhost:5173** in your browser.

`npm install` only needs to be run once. Its `postinstall` step installs the packages in `server/` and `study-planner-frontend/` as well. If the database is empty, it also adds the test accounts and sample tasks below, so no other setup is needed. An existing database is left alone, so reinstalling won't delete your tasks.

### Test accounts

| Username | Password | Data |
| --- | --- | --- |
| `testuser` | `password123` | Three sample tasks, including one overdue |
| `otheruser` | `password123` | One private task, used to show that users can only see their own data |

You can also create a new account from the **Register** page.

## Scripts

Run these from the project root.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the API (restarts on file changes) and the Vite dev server |
| `npm start` | Starts the API without file watching, plus the Vite dev server |
| `npm run seed` | Resets the sample data: deletes **all** tasks, then adds the sample tasks and creates the test accounts if they're missing. Other user accounts are kept |

Run these from the `study-planner-frontend/` folder.

| Command | What it does |
| --- | --- |
| `npm run lint` | Checks the front-end code with ESLint |
| `npm run build` | Builds a production version into `dist/` |

## Features

- **Accounts:** register, log in and log out. Passwords are hashed with bcrypt, and logging in issues a JSON Web Token that expires after 1 hour.
- **Private data:** every task request is checked against the logged-in user, so users can only see, edit or delete their own tasks.
- **Tasks:** create, edit and delete tasks with a title, module, description, deadline, priority, status and estimated hours. Deleting asks for confirmation first.
- **Status:** mark a task as *not started*, *underway* or *completed* straight from the list.
- **List view:** tasks are grouped by module and ordered by deadline. Badges show priority and status, and overdue tasks are highlighted.
- **Workload summary:** at the top of the task list, cards show the estimated hours left on unfinished tasks, how many are due in the next 7 days and how many are overdue. A "Progress by module" section shows each module's percentage of tasks completed and its hours left.
- **Calendar view:** a month grid showing each task on its deadline, with previous, next and today buttons, and an option to hide completed tasks. Clicking a task opens it for editing. On phones the month is shown as a day-by-day list.
- **Search:** searches the title, description and module of each task.
- **Sorting:** order the list by module (the default, with module headings), deadline (soonest or latest first), priority or title.
- **Filters:** by module, by status (including "not completed"), and by deadline (overdue, due today, next 7 days, next 30 days).
- **Date validation:** deadlines must be real dates and can't be set in the past. This is checked in the browser and again on the server.
- **Feedback:** messages confirm each change, and errors are explained.
- **Responsive layout:** works on phones, tablets and desktops.

## Project structure

```
Study-Planner/
├── package.json                 root scripts (runs both parts together)
├── server/                      Node/Express API
│   ├── app.js                   starts the server on port 3000
│   ├── config.js                port, JWT secret and token lifetime
│   ├── routes/                  /api/users and /api/tasks endpoints
│   ├── models/                  database queries
│   ├── middleware/auth.js       checks the login token on task routes
│   ├── utils/validatetask.js    task and filter validation
│   └── db/                      NeDB database files and seed script
└── study-planner-frontend/      React single-page app (Vite)
    └── src/
        ├── App.jsx              routes
        ├── components/          pages, UI components and custom hooks
        └── utils/               date, status and priority helpers
```

## API

All task routes need the login token in the `Authorization` header.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/users/register` | Create an account |
| POST | `/api/users/login` | Log in and receive a token |
| GET | `/api/tasks` | List your tasks (optional filters: `q`, `module`, `status`, `priority`, `deadlineFrom`, `deadlineTo`) |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH | `/api/tasks/:id/status` | Change only a task's status |
| DELETE | `/api/tasks/:id` | Delete a task |

## Configuration

The API reads two optional environment variables:

- `PORT`: the API port (default `3000`). The front end expects the API at `http://localhost:3000`, so change both if you change this.
- `JWT_SECRET`: the key used to sign login tokens. A development default is built in. Set your own value for anything beyond local testing.

Data is stored in NeDB files in `server/db/` (`users.db` and `tasks.db`), so no separate database server is needed. These files aren't stored in git: `npm install` creates them on each machine.

## Troubleshooting

- **`EADDRINUSE: address already in use :::3000`:** another program, often an earlier `npm run dev` that's still running, is using port 3000. Stop it (for example `fuser -k 3000/tcp` on Linux), then run `npm run dev` again.
- **Can't log in with the test accounts:** run `npm run seed` to recreate them.
- **"Can't reach the server":** the API isn't running. Check the terminal running `npm run dev` for errors.
