# Hospital Management System

A starter project with HTML/CSS/JavaScript frontend and Java Spring Boot backend using MySQL.

## Backend setup (requires a computer with Java 17+ and Maven)
1. Create a MySQL database: `hospital_db`
2. Update `backend/src/main/resources/application.properties` with your MySQL username/password.
3. From the `backend` folder, run: `mvn spring-boot:run`
4. Backend runs at `http://localhost:8080`

## Frontend
Open `frontend/index.html` in a browser after starting the backend.

## API
- `GET /api/patients`
- `POST /api/patients` JSON: `{"name":"Asha","age":25,"phone":"9876543210"}`
- `GET /api/doctors`
- `POST /api/doctors` JSON: `{"name":"Dr. Kumar","specialization":"Cardiology"}`
- `GET /api/appointments`
- `POST /api/appointments` JSON: `{"patientName":"Asha","doctorName":"Dr. Kumar","date":"2026-12-30","time":"10:30"}`

Note: This is a starter/demo project, not a production-ready medical system. Do not use real patient data.
