> **Week 4:** This is the historical standalone Week 3 README, retained for reference. For the current integrated application, follow the [root README](../README.md). Older screenshots and Postman files in this subdirectory describe the previous task.


# Student Management REST API

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## Project Overview

A RESTful backend application for managing student records, developed using Node.js, Express.js, and MySQL as part of the **Codomax Full Stack Development Internship — Week 3**.

The application provides CRUD operations, database integration, input validation, structured error handling, and API testing through Postman.

## Features

- Register new students
- Retrieve all student records
- Retrieve individual students by ID
- Update existing student information
- Delete student records
- Validate student registration data
- Prevent duplicate roll numbers and email addresses
- Handle invalid requests and missing records
- Monitor server and database connectivity
- Secure database access using a restricted MySQL account
- Test API endpoints using Postman

## Technology Stack

| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| MySQL | Relational database |
| MySQL2 | Database connectivity and connection pooling |
| Dotenv | Environment variable management |
| CORS | Cross-origin resource sharing |
| Nodemon | Development server monitoring |
| Postman | API testing and documentation |
| Git & GitHub | Version control |

## Project Structure

```text
student-management-api/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── database/
│   └── schema.sql
├── docs/
│   └── screenshots/
├── middleware/
│   └── errorHandler.js
├── postman/
│   └── Student Management REST API/
│       ├── .resources/
│       │   └── definition.yaml
│       └── API request YAML files
├── routes/
│   └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Application Architecture

```mermaid
flowchart TD
    A[Client / Postman] --> B[Express Server]
    B --> C[Student Routes]
    C --> D[Student Controller]
    D --> E[MySQL Connection Pool]
    E --> F[(MySQL Database)]
    F --> E
    E --> D
    D --> G[JSON Response]
    G --> A
    D --> H[Error Handling Middleware]
    H --> A
```

The application follows a modular backend architecture that separates routing, business logic, database connectivity, and error handling.

## Database Design

**Database:** `student_management`

**Table:** `students`

| Column | Data Type | Constraint |
|--------|-----------|------------|
| id | INT | Primary Key, Auto Increment |
| roll_number | VARCHAR(20) | Unique, Not Null |
| name | VARCHAR(100) | Not Null |
| email | VARCHAR(100) | Unique, Not Null |
| phone | VARCHAR(15) | Optional |
| department | VARCHAR(100) | Not Null |
| year | INT | Between 1 and 4 |
| created_at | TIMESTAMP | Default Current Timestamp |
| updated_at | TIMESTAMP | Automatically Updated |

The complete database schema is available in [`database/schema.sql`](database/schema.sql).

## Getting Started

### Prerequisites

Make sure the following software is installed:

- Node.js and npm
- MySQL Server 8.0 or later
- Git
- Postman (optional, for API testing)

### 1. Clone the Repository

```bash
git clone https://github.com/kumarraj0806/student-management-api.git
cd student-management-api
```

### 2. Install Dependencies

```bash
npm ci
```

### 3. Configure the Database

Open MySQL as an administrator:

```bash
mysql -h 127.0.0.1 -P 3306 -u root -p
```

Execute the SQL statements provided in `database/schema.sql`.

Create a dedicated application user:

```sql
CREATE USER 'student_app'@'localhost'
IDENTIFIED BY RANDOM PASSWORD;

GRANT SELECT, INSERT, UPDATE, DELETE
ON student_management.*
TO 'student_app'@'localhost';
```

Save the generated password securely.

These commands assume the application user does not already exist. If it exists, use the existing account or update its credentials as appropriate.

### 4. Configure Environment Variables

Create a `.env` file using `.env.example` as a template.

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

For Linux or macOS:

```bash
cp .env.example .env
```

Update the configuration:

```env
PORT=5000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=student_app
DB_PASSWORD=your_database_password
DB_NAME=student_management
```

Replace the placeholder password with your own database password.

Keep the `.env` file private and never commit it to GitHub.

### 5. Start the Server

Development mode:

```bash
npm run dev
```

Standard mode:

```bash
npm start
```

Expected terminal output:

```text
MySQL database connected successfully
Server running at http://127.0.0.1:5000
```

## API Documentation

Base URL:

```text
http://127.0.0.1:5000
```

### Available Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API welcome message |
| GET | `/api/health` | Server and database health |
| POST | `/api/students` | Register a student |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| PUT | `/api/students/:id` | Update student details |
| DELETE | `/api/students/:id` | Delete a student |

### Register a Student

**Method:** POST

**Endpoint:** `/api/students`

**Content-Type:** `application/json`

Example request:

```json
{
  "roll_number": "STU001",
  "name": "Arjun Kumar",
  "email": "arjun@example.com",
  "phone": "9876543210",
  "department": "CSE",
  "year": 3
}
```

Example response:

```json
{
  "success": true,
  "message": "Student registered successfully",
  "studentId": 1
}
```

**Status Code:** `201 Created`

The generated student ID may differ depending on existing records.

### Retrieve All Students

**Method:** GET

**Endpoint:** `/api/students`

Returns the total number of students and an array of student records.

### Retrieve Student by ID

**Method:** GET

**Endpoint:** `/api/students/1`

Returns the details of the specified student if the record exists.

### Update Student

**Method:** PUT

**Endpoint:** `/api/students/1`

Provide the complete updated student details in the JSON request body.

Example response:

```json
{
  "success": true,
  "message": "Student updated successfully"
}
```

### Delete Student

**Method:** DELETE

**Endpoint:** `/api/students/1`

Example response:

```json
{
  "success": true,
  "message": "Student deleted successfully"
}
```

### Health Check

**Method:** GET

**Endpoint:** `/api/health`

Example response:

```json
{
  "success": true,
  "server": "Running",
  "database": "Connected"
}
```

## Input Validation

The API validates:

- Required student information
- Roll number and field length constraints
- Email address format
- Phone number format when provided
- Academic year between 1 and 4
- Valid positive integer student IDs
- Duplicate roll numbers and email addresses

## HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 OK | Successful request |
| 201 Created | Student registered successfully |
| 400 Bad Request | Invalid request data |
| 404 Not Found | Student or endpoint not found |
| 409 Conflict | Duplicate roll number or email |
| 500 Internal Server Error | Unexpected server error |
| 503 Service Unavailable | Database unavailable during health check |

## API Testing with Postman

The API was tested using Postman for successful operations and error scenarios.

The native file-based Postman collection is available in:

[`postman/Student Management REST API/`](postman/Student%20Management%20REST%20API/)

### Test Scenarios

| Test Case | Expected Status |
|-----------|-----------------|
| Health Check | 200 OK |
| Register Student | 201 Created |
| Get All Students | 200 OK |
| Get Student by ID | 200 OK |
| Update Student | 200 OK |
| Delete Student | 200 OK |
| Invalid Student Data | 400 Bad Request |
| Duplicate Student | 409 Conflict |
| Student Not Found | 404 Not Found |

The collection uses Postman's native YAML request format, including its collection metadata.

Use a compatible Postman local workspace to access these requests, or recreate them using the API documentation above.

Before running requests, update the student IDs and sample registration details as necessary. Duplicate and not-found tests require appropriate database state.

## API Testing Screenshots

The following screenshots demonstrate successful CRUD operations, database connectivity, input validation, and error handling using Postman.

<details>
<summary><b>01. Health Check — 200 OK</b></summary>

![Health Check](docs/screenshots/01-health-check.png)

</details>

<details>
<summary><b>02. Register Student — 201 Created</b></summary>

![Register Student](docs/screenshots/02-register-student.png)

</details>

<details>
<summary><b>03. Get All Students — 200 OK</b></summary>

![Get All Students](docs/screenshots/03-get-all-students.png)

</details>

<details>
<summary><b>04. Get Student by ID — 200 OK</b></summary>

![Get Student by ID](docs/screenshots/04-get-student-by-id.png)

</details>

<details>
<summary><b>05. Update Student — 200 OK</b></summary>

![Update Student](docs/screenshots/05-update-student.png)

</details>

<details>
<summary><b>06. Delete Student — 200 OK</b></summary>

![Delete Student](docs/screenshots/06-delete-student.png)

</details>

<details>
<summary><b>07. Invalid Student Data — 400 Bad Request</b></summary>

![Invalid Student Data](docs/screenshots/07-invalid-student-data.png)

</details>

<details>
<summary><b>08. Duplicate Student — 409 Conflict</b></summary>

![Duplicate Student](docs/screenshots/08-duplicate-student.png)

</details>

<details>
<summary><b>09. Student Not Found — 404 Not Found</b></summary>

![Student Not Found](docs/screenshots/09-student-not-found.png)

</details>


Postman testing screenshots are available in the [`docs/screenshots/`](docs/screenshots/) directory.

## Security Practices

- Environment variables for database credentials
- Restricted MySQL application account
- Parameterized SQL queries
- Database connection pooling
- Input validation
- Unique database constraints
- Centralized error handling
- Sensitive configuration excluded from Git
- Server bound to the local loopback interface

This project is intended for local development and educational purposes. Production deployment would require additional authentication, authorization, HTTPS, restricted CORS policies, and secure database transport.

## Learning Outcomes

Through this project, I gained practical experience in:

- Backend application development
- REST API design
- Express.js routing and middleware
- MySQL database integration
- CRUD operations
- Database security and access control
- API validation and error handling
- Postman testing
- Git and GitHub version control

## Internship Details

| Field | Details |
|-------|---------|
| Organization | Codomax |
| Domain | Full Stack Development |
| Task | Week 3 |
| Project | Student Management REST API |

## Author

**Taddi Kumar Raj**

B.Tech — Computer Science and Engineering (AI & ML)

JNTUH University College of Engineering, Science & Technology Hyderabad

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/kumarraj0806)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/kumarraj0806/)
[![Portfolio](https://img.shields.io/badge/Portfolio-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white)](https://kumarraj0806.github.io/personal-portfolio/)

---

Developed as part of the Codomax Full Stack Development Internship.
