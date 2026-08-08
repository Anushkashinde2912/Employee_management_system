# Employee Management System

## 📌 Project Overview

The **Employee Management System** is a web-based application developed to simplify and manage employee information digitally.

The system allows authorized users to securely manage employee records such as adding new employees, viewing employee details, updating existing information, and deleting employee records.

The project follows a **frontend–backend architecture**, where the frontend communicates with a **Spring Boot REST API**, and employee information is stored in a **MySQL database**.

---

## 🚀 Features

* 🔐 User authentication and authorization
* 👤 Add new employee
* 📋 View all employees
* 🔎 View employee details
* ✏️ Update employee information
* 🗑️ Delete employee
* 💾 Store employee information in MySQL
* 🔒 JWT-based security
* 🌐 RESTful APIs
* 📱 User-friendly web interface

---

## 🛠️ Technologies Used

### Backend

* **Java**
* **Spring Boot**
* **Spring Security**
* **JWT (JSON Web Token)**
* **Spring Data JPA**
* **Hibernate**
* **Maven**

### Database

* **MySQL**

### Frontend

* Web-based frontend connected to the Spring Boot REST APIs

### Development Tools

* **Visual Studio Code / Spring Tool Suite**
* **MySQL**
* **Git**
* **GitHub**
* **Postman** for API testing

---

## 🏗️ Project Architecture

The application follows a layered architecture:

```text
                    Employee Management System
                              │
                              ▼
                         Frontend UI
                              │
                              │ HTTP Requests
                              ▼
                       Spring Boot Backend
                              │
                 ┌────────────┼────────────┐
                 ▼            ▼            ▼
             Controller     Service     Security
                 │            │            │
                 └────────────┼────────────┘
                              ▼
                         Repository
                              │
                              ▼
                          MySQL DB
```

### How it works

1. The user interacts with the frontend.
2. The frontend sends HTTP requests to the Spring Boot backend.
3. Spring Security/JWT verifies the user's authentication.
4. The Controller receives the request.
5. The Service layer handles the business logic.
6. The Repository communicates with the database using JPA/Hibernate.
7. MySQL stores or retrieves the employee information.
8. The backend sends the response back to the frontend.

---

## 📂 Project Structure

### Backend

```text
employee-management-backend/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/ems/
│   │   │       ├── controller/
│   │   │       ├── service/
│   │   │       ├── repository/
│   │   │       ├── entity/
│   │   │       ├── security/
│   │   │       └── ...
│   │   │
│   │   └── resources/
│   │       └── application.properties
│   │
│   └── test/
│
├── pom.xml
└── README.md
```

### Important Backend Components

**Controller**
Handles HTTP requests from the frontend.

**Service**
Contains the main business logic of the application.

**Repository**
Communicates with the MySQL database using Spring Data JPA.

**Entity**
Represents database tables and employee-related data.

**Security**
Handles authentication and JWT-based authorization.

---

## 🗄️ Database

The project uses **MySQL** for storing employee and user information.

The Spring Boot application connects to the MySQL database using the configuration in:

```text
src/main/resources/application.properties
```

Example configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ems_db?useSSL=false&allowPublicKeyRetrieval=true
spring.datasource.username=ems_user
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

> Replace `YOUR_PASSWORD` with your local MySQL password.

The database schema is managed through **Hibernate/JPA**.

---

## 🔐 Authentication and Security

The application uses **Spring Security and JWT** for authentication.

The basic authentication flow is:

```text
User Login
    ↓
Backend verifies credentials
    ↓
JWT Token Generated
    ↓
Token sent to Client
    ↓
Client sends Token with Requests
    ↓
Backend validates Token
    ↓
Access Granted
```

This helps prevent unauthorized users from accessing protected employee-management operations.

---

## ▶️ How to Run the Project

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project directory:

```bash
cd Employee_management_system
```

---

### 2. Configure MySQL

Make sure MySQL Server is installed and running.

Create the required database:

```sql
CREATE DATABASE ems_db;
```

If your project uses a separate MySQL user, create/configure that user and update the credentials in:

```text
application.properties
```

---

### 3. Start the Backend

Open a terminal inside the backend project directory and run:

```bash
mvn spring-boot:run
```

The backend runs on:

```text
http://localhost:8080
```

---

### 4. Start the Frontend

Open the frontend project in your development environment and start it according to the frontend technology used.

Make sure the frontend API URL points to:

```text
http://localhost:8080
```

---

## 🔗 Backend API

The backend provides REST APIs for managing employee information.

Typical operations include:

| Operation | Purpose                   |
| --------- | ------------------------- |
| `POST`    | Add employee              |
| `GET`     | Get employee(s)           |
| `PUT`     | Update employee           |
| `DELETE`  | Delete employee           |
| `POST`    | User login/authentication |

The frontend uses these APIs to communicate with the Spring Boot backend.

---

## 💡 Main Purpose of the Project

The main goal of this project is to provide a centralized system for managing employee records.

Instead of maintaining employee information manually, the system allows users to perform employee management operations through a web interface.

This project also demonstrates practical implementation of:

* REST API development
* Spring Boot
* Spring Security
* JWT authentication
* Database connectivity
* JPA/Hibernate
* CRUD operations
* Frontend–backend integration
* Git and GitHub

---

## 🔮 Future Enhancements

Possible future improvements include:

* Employee profile management
* Search and filtering
* Employee department management
* Role-based access control
* Pagination
* Employee attendance management
* Salary/payroll management
* Dashboard with employee statistics
* Email notifications
* Cloud deployment

---

## 📸 Screenshots

<img width="3200" height="1904" alt="image" src="https://github.com/user-attachments/assets/d0569f6f-be05-4715-801e-32ef82f70bcf" />
<img width="3200" height="1904" alt="image" src="https://github.com/user-attachments/assets/13c0c2f7-d644-4348-87cf-61312b639cba" />
<img width="3200" height="1904" alt="image" src="https://github.com/user-attachments/assets/59bd4b0f-56cc-4954-b207-a162f723f60b" />







## 👩‍💻 Author

**Anushka Shinde**

Computer Engineering Student

---

## ⭐ Conclusion

The **Employee Management System** demonstrates how a modern web application can be developed using **Spring Boot, Spring Security, JWT, JPA/Hibernate, MySQL, and a frontend application**.

The project provides a practical implementation of secure authentication, CRUD operations, REST APIs, database management, and frontend–backend communication.
