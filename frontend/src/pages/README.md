# Employee Management System

A full-stack web application for managing employee records with secure administrator authentication and employee CRUD operations.

## Features

- Secure admin login and logout using JWT authentication
- Protected pages for authenticated users
- Add, view, update, and delete employees
- Search employees by name, email, department, designation, and phone
- Dashboard with employee statistics
- Department-wise employee overview
- Admin profile page
- Form validation and error handling
- Responsive user interface

## Tech Stack

**Frontend:** React, JavaScript, HTML, CSS, Vite  
**Backend:** Java, Spring Boot, Spring Data JPA  
**Database:** MySQL  
**Authentication:** JWT  
**Tools:** Eclipse, VS Code, MySQL Workbench, Postman, Git, GitHub

## Project Structure

```text
employee-management-system/
├── backend/
│   └── Spring Boot application
├── frontend/
│   └── React application
└── README.md
```

## Backend Setup

1. Open the backend project in Eclipse.
2. Create a MySQL database named `employee_management_db`.
3. Configure your database username and password in `application.properties`.
4. Run the Spring Boot application.

The backend runs on:

`http://localhost:8080`

## Frontend Setup

Open a terminal in the frontend folder and run:

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Admin login |
| POST | `/api/auth/register` | Admin registration |
| GET | `/api/employees` | Get employees |
| GET | `/api/employees/page` | Get paginated employees |
| POST | `/api/employees` | Add employee |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |

## Security

The application uses JWT-based authentication to protect employee management features. Authenticated requests include a Bearer token.

## Author

Ranjitha N  
Java Full Stack Developer