# Public Transport Route Optimization System

**Student:** BAHATI Arsene  
**Student ID:** 27189  
**Project:** Public Transport Route Optimization System

React frontend for the Spring Boot and PostgreSQL Public Transport Route Optimization System.

## Requirements covered

- R1: one Axios client and separate services for routes, buses, passengers, drivers, trips and fare receipts
- R2: React Router menu, home page and not-found page
- R3–R6: routes, buses, passengers and passenger search
- R7–R9: drivers, driver details, route assignment and bus assignment
- R10–R12: trip list, status filter, date range, trip creation, status changes and deletion
- R13–R14: trip details, fare receipt creation and passenger receipt history

All record lists are loaded from the Spring Boot API. No sample records are hard-coded.

## Backend repository

Add your actual GitHub backend repository URL here before submission.

## Run the applications

### 1. PostgreSQL and Spring Boot backend

1. Start PostgreSQL and confirm the backend uses the same database containing your mid-term records.
2. Open the backend project in a terminal.
3. Run:

   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

4. Confirm the API is available at `http://localhost:8080`.

### 2. React frontend

1. Open this frontend folder in a second terminal.
2. Install packages:

   ```bash
   npm install
   ```

3. Start Vite:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173`.

The API address is configured only in `src/api/api.js`. If your backend uses another port, update that file or set `VITE_API_BASE_URL`.

## Backend preparation

Create `config/CorsConfig.java` in your backend package and allow React to call the API:

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
  @Override
  public void addCorsMappings(CorsRegistry registry) {
    registry.addMapping("/api/**")
      .allowedOrigins("http://localhost:5173")
      .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS")
      .allowedHeaders("*");
  }
}
```

Add the imports for `Configuration`, `CorsRegistry`, and `WebMvcConfigurer`, then restart Spring Boot.

Before testing the frontend, verify these endpoints in Postman:

- `GET /api/passengers/all`
- `GET /api/trips/all`

Both lists should contain your saved records and every record should include its `id`.

## Important endpoint checks

The frontend follows the endpoint paths in the examination paper. Test each endpoint in Postman first. In particular, confirm the mid-term endpoints for driver route assignment, changing a driver's bus, trip status updates, trip date filtering and fare receipts match your backend controllers.

## Build check

Run:

```bash
npm run build
```

## Git submission

Create a **private** repository named `public-transport-route-optimization-system-frontend`. Do not commit `node_modules`.

Invite `dushimimanapatrick@gmail.com` as a collaborator. Also invite the lecturer to the backend repository if not already done.
