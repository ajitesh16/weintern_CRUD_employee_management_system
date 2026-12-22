# PeopleDesk - CRUD Employee Management System

A full-stack HR employee directory created for **WeIntern Full Stack Development - Week 2, Task 2**.

## Features
- Create, view, edit and delete employee records.
- Search by employee name, department or role.
- Filter by department; sort by name, department, salary and joining date.
- Dashboard metrics for headcount, departments, monthly payroll and new joiners.
- Responsive interface, confirmation before deletion, loading/empty/error feedback.
- Client-side and server-side validation.
- Parameterized MySQL queries.

## Stack
HTML5, CSS3, JavaScript Fetch API, Node.js, Express, MySQL 8 and mysql2.

## Structure
```text
backend/       Express server, routes, controllers, validation and DB pool
database/      MySQL schema
frontend/      HTML, CSS and JavaScript dashboard
postman/       Postman CRUD collection
.env.example   Local database configuration template
```

## Run locally (Windows / VS Code)

1. Start the Windows MySQL80 service and open MySQL Workbench.
2. Run `database/schema.sql` in Workbench. It creates `employee_management` and `employees`, and inserts three optional sample employees. The table is created only if it does not already exist.
3. Copy `.env.example` to a new file named `.env` in the project root. Set `DB_PASSWORD` to the MySQL root password you chose during installation. Never commit `.env`.
4. Open the VS Code terminal in the folder containing `package.json` and run:

```bash
npm install
npm run dev
```

5. Open **http://localhost:3000**. Do not open the HTML file directly; Express serves the frontend and API together.

Use `npm start` instead of `npm run dev` for normal start without nodemon.

## Environment variables
`DB_HOST=localhost`, `DB_PORT=3306`, `DB_USER=root`, `DB_PASSWORD` (your local password), `DB_NAME=employee_management`, `PORT=3000`.

## API
Base path: `/api/employees`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/employees` | List/search/filter/sort employees |
| GET | `/api/employees/:id` | Read one employee |
| POST | `/api/employees` | Create employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |
| GET | `/api/health` | Check API and DB |

Example JSON body:
```json
{"name":"Raj Sharma","department":"Design","role":"Product Designer","salary":72000,"join_date":"2026-09-01"}
```
List query parameters: `search`, `department`, `sortBy`, `order`.

## Postman
Import `postman/Employee-Management.postman_collection.json`. Run the health check and CRUD requests against `http://localhost:3000`. After creating a record, set the `employeeId` collection variable to its returned ID for read/update/delete requests.

## Troubleshooting
- **Access denied**: verify `DB_PASSWORD` in `.env`.
- **ECONNREFUSED**: start MySQL80 and verify port 3306.
- **Unknown database**: run `database/schema.sql`.
- **Port in use**: change `PORT` in `.env`.
- **Cannot find module**: run `npm install` from the project root.

## Design decisions
A deep teal sidebar and restrained teal actions establish a professional HR identity. Neutral backgrounds keep the employee table readable. CSS Grid and responsive breakpoints adapt the dashboard to smaller screens. The frontend is served by Express from the same origin as the REST API, avoiding separate frontend server configuration.

## Scope
*This is an internship demonstration. It does not implement login/roles, production security hardening or real payroll processing. Sample employee records are fictional.*
