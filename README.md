# AgenticCrud

A very simple full-stack CRUD web application for learning purposes.
Stores user names in a MySQL database and allows creating, viewing, editing, and deleting them.

## Technology Stack

- **Backend**: Java 21, Spring Boot, Maven, Spring Web, Spring Data JPA
- **Database**: MySQL (using `mysql-connector-j`)
- **Frontend**: HTML5, Vanilla JavaScript (using Fetch API)

## How to run the application

1. Make sure MySQL is running on your machine.
2. Create a database named `agenticcrud`.
   ```sql
   CREATE DATABASE agenticcrud;
   ```
3. Update the `src/main/resources/application.properties` with your MySQL credentials, if they differ from the defaults (`agenticuser` / `New@Pass1`).
4. Run the application using Maven:
   ```bash
   mvn spring-boot:run
   ```
5. Open your browser and navigate to:
   [http://localhost:8080](http://localhost:8080)
