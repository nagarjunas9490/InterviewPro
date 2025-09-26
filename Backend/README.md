# Interview Scheduler

Interview Scheduler is a Spring Boot application designed to facilitate the scheduling and management of interviews. It provides a user-friendly interface for candidates and interviewers to create, update, and manage interview appointments. The application is built using Spring Boot and follows a layered architecture, including controllers, services, and repositories.

## Features

- **Interview Management**: Create, update, retrieve, and delete interview records.
- **Candidate Management**: Add, update, and manage candidate information.
- **Interviewer Management**: Manage interviewer details and their availability.
- **RESTful API**: Provides endpoints for managing interviews, candidates, and interviewers.
- **Thymeleaf Templates**: Utilizes Thymeleaf for dynamic HTML rendering.
- **Database Integration**: Uses JPA with a relational database for data persistence.

## Technology Stack

- **Backend**: Spring Boot, Java 17, Spring MVC, Spring Data JPA
- **Frontend**: Thymeleaf, HTML, CSS, JavaScript
- **Database**: MySQL or H2 (in-memory)
- **Build Tool**: Maven

## Prerequisites

Before running this project, ensure you have the following installed:

- Java 17
- MySQL or H2 Database
- Maven

## Setup and Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-repository-url/interview-scheduler.git
   ```

2. Navigate to the project directory:
   ```bash
   cd interview-scheduler
   ```

3. Configure Database:
   - If using MySQL, create a new database.
   - Update `application.properties` with your database credentials:
     ```properties
     spring.datasource.url=jdbc:mysql://localhost:3306/interview_scheduler
     spring.datasource.username=root
     spring.datasource.password=root
     spring.jpa.hibernate.ddl-auto=update
     ```

4. Run the project:
   ```bash
   mvn spring-boot:run
   ```

5. Access the application:
   - Navigate to `http://localhost:8080` in your browser.

## Project Structure

```bash
src/
├── main/
│   ├── java/
│   │   └── com.example.interviewscheduler/
│   │       ├── InterviewSchedulerApplication.java
│   │       ├── controller/
│   │       ├── model/
│   │       ├── repository/
│   │       └── service/
│   ├── resources/
│   │   ├── templates/
│   │   ├── static/
│   │   └── application.properties
└── test/
    └── java/
        └── com.example.interviewscheduler/
            └── InterviewSchedulerApplicationTests.java
```

## License

This project is licensed under the MIT License. See the LICENSE file for details.