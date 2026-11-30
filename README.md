# Employee Management System

A full-stack Employee Management System built using **React.js, Spring Boot, and MySQL**. This application helps manage employee records through a user-friendly dashboard with CRUD operations, search, filtering, sorting, pagination, and data visualization.

## Project Overview

The Employee Management System provides a centralized platform to manage employee information. It connects a React frontend to a Spring Boot REST API, with MySQL used for data storage.

## Technologies Used

**Frontend**

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Axios
- Recharts
- Vite

**Backend**

- Java 17
- Spring Boot
- Spring Data JPA
- Hibernate
- Maven
- REST APIs

**Database**

- MySQL

**Tools**

- Eclipse IDE
- Visual Studio Code
- Postman
- Git and GitHub

## Features

- Add new employee records
- View all employees
- Update employee details
- Delete employee records
- Search employees
- Filter employees by department
- Sort employees by name and salary
- Pagination for employee records
- Export employee data to CSV
- Dashboard statistics
- Department distribution chart
- Salary overview chart
- Form validation and error handling
- Responsive user interface

## Project Structure

```text
employee-management-system/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       │   └── Sidebar.jsx
│       ├── pages/
│       │   └── Dashboard.jsx
│       ├── assets/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       ├── employeeService.js
│       └── main.jsx
│
├── src/
│   ├── main/
│   │   ├── java/com/employee/employeemanagement/
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   ├── repository/
│   │   │   ├── exception/
│   │   │   ├── Employee.java
│   │   │   └── EmployeeManagementSystemApplication.java
│   │   │
│   │   └── resources/
│   │       └── application-example.properties
│   │
│   └── test/
│
├── pom.xml
├── .gitignore
└── README.md
```

## REST API Endpoints

Base URL: `http://localhost:8080/employees`

| Method | Endpoint                               | Description             |
| ------ | -------------------------------------- | ----------------------- |
| POST   | `/employees`                           | Add employee            |
| GET    | `/employees`                           | Get all employees       |
| GET    | `/employees/{id}`                      | Get employee by ID      |
| PUT    | `/employees/{id}`                      | Update employee         |
| DELETE | `/employees/{id}`                      | Delete employee         |
| GET    | `/employees/department/{department}`   | Filter by department    |
| GET    | `/employees/sort/salary?direction=asc` | Sort by salary          |
| GET    | `/employees/sort/name`                 | Sort by name            |
| GET    | `/employees/page?page=0&size=5`        | Get paginated employees |

## Installation and Setup

### Prerequisites

Install the following:

- JDK 17
- Node.js and npm
- MySQL Server
- Eclipse IDE or another Java IDE
- Visual Studio Code or another frontend editor

### 1. Clone the Repository

```bash
git clone https://github.com/maggie982004/employee-management-system.git
cd employee-management-system
```

### 2. Configure MySQL

Create the database:

```sql
CREATE DATABASE employeedb;
```

Configure your existing employee table according to the project schema.

### 3. Configure the Backend

Navigate to:

`src/main/resources/`

Copy `application-example.properties` and rename the copy to `application.properties`.

Update the MySQL username and password in the new file:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employeedb
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

Use your own MySQL credentials. Never upload your actual database password to GitHub.

### 4. Run the Spring Boot Backend

Open the project in Eclipse and run:

`EmployeeManagementSystemApplication.java`

Backend URL:

`http://localhost:8080`

### 5. Run the React Frontend

Open a terminal and execute:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

## Application Architecture

```text
React Frontend
      |
      | HTTP Requests (Axios)
      |
Spring Boot REST API
      |
      | Spring Data JPA
      |
MySQL Database
```

## Future Enhancements

- User authentication and authorization
- Role-based access control
- Deployment to a cloud platform
- Advanced reporting features

## Author

**Adulapuram Meghana**

B.Tech Graduate | Java Full Stack Developer (Aspiring)

GitHub: [https://github.com/maggie982004](https://github.com/maggie982004)

---

If you find this project useful, feel free to explore the repository.
