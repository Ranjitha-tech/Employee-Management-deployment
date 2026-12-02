# Employee Management System

A RESTful backend application developed using Java and Spring Boot to manage employee records with MySQL database integration.

## Technologies Used

- Java 21
- Spring Boot 4.1.2
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- REST APIs
- Swagger UI
- Postman

## Features

- Create a new employee
- Retrieve all employees
- Retrieve employee by ID
- Update employee details
- Delete employee records
- Input validation
- Custom exception handling
- Pagination and sorting
- Interactive API documentation using Swagger UI

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/employees` | Create employee |
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/{id}` | Get employee by ID |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |
| GET | `/api/employees/page` | Pagination and sorting |

## Swagger Documentation

After starting the application, visit:

`http://localhost:8080/swagger-ui/index.html`

## Database Configuration

Create a MySQL database named `employee_management_db`.

Configure your MySQL username, password, and database connection in `application.properties`.

Do not upload database passwords or other credentials to GitHub.

## How to Run

1. Clone the repository.
2. Open the project in Eclipse or another Java IDE.
3. Configure the MySQL database connection.
4. Update Maven dependencies.
5. Run `EmployeeManagementSystemApplication.java`.
6. Access the APIs using Postman or Swagger UI.

## Author

Ranjitha N

GitHub: https://github.com/Ranjitha-tech