# Monithor

## Purpose

Monithor is a basic HTTP health checking tool built as a learning project. It periodically makes HTTP requests to configured URLs, performs pattern matching to validate responses, and extracts version information. The application provides a web-based dashboard for monitoring the health status of multiple services.

**Key Features:**
- Scheduled HTTP health checks with configurable intervals
- Pattern matching for response validation
- Version and build timestamp extraction
- Tag-based job organization
- Web-based management interface
- Deployment version checking for SNAPSHOT builds
- Concurrent job execution with configurable thread pools

## Tech Stack

### Backend (monithor-server)
- **Java**: 21
- **Spring Boot**: 4.2.0
- **Spring Framework Components**:
  - Spring Boot Starter Web
  - Spring Boot Starter Data JPA
  - Spring Scheduling (`@EnableScheduling`)
  - Spring Async (`@EnableAsync`)
- **Database**: H2 (embedded, file-based)
- **ORM**: Hibernate with Java 8 support
- **Validation**: Spring Boot Starter Validation (Jakarta EE)
- **HTTP Client**: Apache HttpClient 5 (version managed by Spring Boot)
- **JSON Processing**: Jackson 3 (tools.jackson.core:jackson-databind)
- **Utilities**: Lombok (version managed by Spring Boot)
- **Build Tool**: Maven 3.x
- **Testing**:
  - Spring Boot Starter WebMVC Test (JUnit, AssertJ, Mockito)
  - RestTestClient for the integration tests
  - Maven Failsafe Plugin (managed by Spring Boot parent)

### Frontend (monithor-client)
- **JavaScript Framework**: Vue 3
- **Routing**: vue-router 5
- **HTTP Client**: native fetch (src/api.js)
- **Form Validation**: small hand-written checks in Job.vue
- **Build Tool / Dev Server**: Vite (Node ^20.19 or >=22.12)
- **Testing**: Vitest + jsdom
- **Code Quality**: ESLint (flat config) + eslint-plugin-vue

### Infrastructure
- **CI/CD**: CircleCI (circle.yml configuration)
- **Deployment**: Executable JAR with embedded Tomcat
- **Cross-Platform**: Maven profiles for Windows and Unix environments

## Architecture

The application follows a typical Spring Boot architecture with:
- **JobRunner**: Scheduled service that executes health checks
- **HttpChecker**: Component that performs HTTP requests and validates responses
- **Job Entity**: JPA entity representing monitoring jobs
- **REST Controllers**: API endpoints for job management
- **H2 Database**: Stores job configurations and results
- **Vue.js SPA**: Frontend for job management and monitoring dashboard

## Development Commands

**Server:**
```bash
mvn spring-boot:run
# Runs on port 8090
```

**Client:**
```bash
cd monithor-client
npm install
npm run dev
# Runs on port 8080 with API proxy to 8090
```

**Build & Package:**
```bash
# Client build
cd monithor-client && npm run build

# Server build
mvn clean package

# Run packaged application
java -jar monithor-server/target/monithor-server-1.0.2-SNAPSHOT.jar
```

**Testing:**
```bash
# Client tests
cd monithor-client && npm test

# Server tests
mvn test
mvn failsafe:integration-test
```
