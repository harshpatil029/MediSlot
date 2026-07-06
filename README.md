# MediSlot - Healthcare Management System

A fully-featured, production-ready healthcare management system built with Spring Boot (Secured with JWT) and React (Vite).

## 🚀 Features
- **Secure Authentication**: JWT-based authentication for Patients, Doctors, and Admins.
- **Role-Based Access**: Specialized dashboards and permissions for different user types.
- **Patient Management**: Registration and appointment booking.
- **Doctor Management**: Registration and appointment tracking.
- **Modern UI**: Glassmorphism design system using React-Bootstrap.
- **Database**: Supports H2 (In-memory) for quick setup and MySQL for production.

## 🛠️ Technology Stack
- **Backend**: Java 21, Spring Boot 3.x, Spring Security, JPA Hibernate, MySQL/H2.
- **Frontend**: React 19, Vite, Axios, React Router 7, Bootstrap 5.
- **Documentation**: Swagger/OpenAPI 3.

## 📋 Setup Instructions

### Prerequisites
- JDK 21+
- Node.js 20+
- MySQL (Optional, H2 is default)

### 1. Backend Setup
1. Navigate to `healtcare_backend`.
2. Configure database in `src/main/resources/application.properties` (H2 is pre-configured).
3. Run the application:
   ```bash
   ./mvnw spring-boot:run
   ```
   The server will start on `http://localhost:8080`.

### 2. Frontend Setup
1. Navigate to `healthcare_frontend`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

## 🔐 Credentials (Auto-seeded)
| User Type | Email | Password |
|-----------|-------|----------|
| Admin | `admin@care.sync` | `admin123` |

*Note: Register as a Patient or Doctor via the UI.*

## 🔌 API Documentation
- **Swagger UI**: [http://localhost:8080/swagger-ui/index.html](http://localhost:8080/swagger-ui/index.html)
- **OpenAPI JSON**: [http://localhost:8080/v3/api-docs](http://localhost:8080/v3/api-docs)

## 🧪 Testing
Run backend tests:
```bash
./mvnw test
```
