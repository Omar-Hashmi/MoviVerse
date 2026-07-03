# 🎬 Full-Stack Movie Application

A modern, full-stack movie discovery and management web application. The platform features a responsive user interface, dynamic media catalog fetching via third-party integrations, stateless user authentication, and secure routing.

---

## 🚀 Architecture & Tech Stack

This project is structured as a monorepo containing both the decoupled frontend application and the backend API ecosystem.

### Frontend
* **Core Framework:** React 18 (Vite-powered)
* **Language:** TypeScript (Strict Type Checking)
* **Styling:** Tailwind CSS / HTML / Material UI
* **Network Layer:** Axios (Centralized request/response interceptors with automated JWT injection and 401 session expiration handling)
* **State Management:** React Context API & LocalStorage token synchronization

### Backend
* **Core Framework:** Spring Boot 3.x (Java)
* **Security Layer:** Spring Security 6.x (Stateless JWT Filter Chain with dynamic wildcard CORS policy configurations)
* **Database:** MongoDB (NoSQL document storage mapping users and watchlist data)
* **Integrations:** RestTemplate service framework communicating with The Movie Database (TMDB) API

---

## 🛠️ Local Development & Environment Setup

Follow these system setup protocols to initialize and execute the entire application ecosystem locally.

### 1. Prerequisites
Ensure the following development environments are installed and active on your local infrastructure:
* **Node.js:** v18.0.0 or higher
* **Java Development Kit (JDK):** Version 17 or higher
* **Build Tool:** Maven 3.8+
* **Database Engine:** MongoDB Community Server (Running locally on default port `27017`)

---

### 2. Backend Configuration & Execution

1. Navigate to the backend service engine directory from the repository root:
   ```bash
   cd movie-backend-java

```

2. Generate your local operational properties file by duplicating the public architecture template:
```bash
cp src/main/resources/application.properties.example src/main/resources/application.properties

```


3. Open the newly created `src/main/resources/application.properties` file and supply your local MongoDB database credentials along with your third-party API configurations:
```properties
spring.data.mongodb.uri=mongodb://localhost:27017/your_local_database_name
jwt.secret=your_custom_secure_256_bit_signing_string_here
tmdb.api.key=your_personal_tmdb_api_key_here

```


4. Compile dependencies and execute the Spring Boot application using the Maven wrapper:
```bash
mvn spring-boot:run

```


*The backend gateway server will initialize and begin listening for requests on `http://localhost:8080*`

---

### 3. Frontend Configuration & Execution

1. Navigate to the client application module interface from the repository root:
```bash
cd ../frontend

```


2. Establish your local client environment instance by copying the provided environment example configuration blueprint:
```bash
cp .env.example .env

```


*(Verify that `.env` is safely ignored by your local version control engine to prevent security credential leaks)*
3. Verify the target gateway connection inside your `.env` file points cleanly to your running Spring Boot server instance:
```text
VITE_API_BASE_URL=http://localhost:8080/api

```


4. Install the package tree distributions and initialize the Vite local compilation server:
```bash
npm install
npm run dev

```


*Launch your browser engine and navigate to the local client address provided in the terminal output (typically `http://localhost:5173`)*

---

## 🔒 Security & Data Compliance Note

This repository leverages absolute environment segregation principles. Sensitive data keys, database connectivity configurations, and authentication hashes are injected using local environment variables and decoupled Spring property bindings.

All production configurations, runtime logs, and compilation artifacts (`target/`, `node_modules/`, `.env`, `application.properties`) are structurally isolated from the source tree by Git tracking ignore masks to guarantee secure deployment portability.

---

Developed by Hashmi

```
HASHMI
```