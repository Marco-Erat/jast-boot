# JAST Stack - Docker Compose Setup

A minimal, ready-to-go Docker Compose configuration implementing the JAST Stack:
- **J**ava (Spring Boot) - Backend API
- **A**ngular - Frontend
- **S**QL (PostgreSQL) - Database
- **T**ypeScript - Frontend language

## Project Structure

```
project/
├── frontend/              # Angular application
│   ├── src/
│   │   ├── app/          # Angular components and services
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   ├── package.json
│   ├── angular.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   └── nginx.conf
├── backend/              # Spring Boot application
│   ├── src/
│   │   └── main/
│   │       ├── java/com/jast/
│   │       │   ├── JastBootApplication.java
│   │       │   ├── controller/
│   │       │   ├── entity/
│   │       │   └── repository/
│   │       └── resources/
│   │           └── application.yml
│   ├── pom.xml
│   └── Dockerfile
├── docker-compose.yml    # Docker Compose orchestration
├── .env                  # Environment variables
└── README.md
```

## Architecture

```
┌─────────────────┐
│  Angular (4200) │
│   (Frontend)    │
└────────┬────────┘
         │ HTTP
         ▼
┌─────────────────────┐
│ Spring Boot (8080)  │
│ (Backend API)       │
└────────┬────────────┘
         │ JDBC
         ▼
┌─────────────────────┐
│ PostgreSQL (5432)   │
│ (Database)          │
└─────────────────────┘
```

## Quick Start

### Prerequisites
- Docker

### Running the Application

1. **Start all services:**
   ```bash
   docker compose up --build
   ```

2. **Access the application:**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:8080/api
   - Health check: http://localhost:8080/actuator/health

3. **Stop the application:**
   ```bash
   docker compose down
   ```

### Available API Endpoints

- `GET /api/hello` - Get hello message
- `GET /api/messages` - List all messages
- `POST /api/messages` - Create a new message
  ```json
  {
    "content": "Your message here"
  }
  ```
- `GET /api/messages/{id}` - Get a specific message

## Features

✅ **Full Stack Integration** - All services connected and working  
✅ **JPA/Hibernate** - Automatic schema generation from entities  
✅ **CORS Enabled** - Frontend can communicate with backend  
✅ **Health Checks** - Services validate dependencies before starting  
✅ **Persistent Database** - PostgreSQL data survives container restarts  
✅ **Development Ready** - Includes all config files for local development  

## Environment Configuration

Edit `.env` to customize:
```bash
DB_USER=postgres         # PostgreSQL username
DB_PASSWORD=postgres     # PostgreSQL password
DB_NAME=jastdb           # Database name
BACKEND_URL=http://localhost:8080
FRONTEND_URL=http://localhost:4200
```

## Development Workflow

### Backend Development (Local)

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### Frontend Development (Local)

```bash
cd frontend
npm install
npm start
# Navigate to http://localhost:4200
```

## Troubleshooting

### Backend won't connect to PostgreSQL
- Ensure PostgreSQL container is running: `docker compose ps`
- Check logs: `docker compose logs postgres`
- Wait for health check to pass (10-30 seconds)

### Frontend can't reach backend
- Verify backend is running: `curl http://localhost:8080/api/hello`
- Check CORS configuration in `JastBootApplication.java`
- In Docker, use service name: `http://backend:8080`

### Database migrations failing
- Delete the volume and restart: `docker compose down -v && docker compose up`
- Check Spring Hibernate logs: `docker compose logs backend`

## Next Steps

- Add authentication (Spring Security + JWT)
- Implement more complex business logic
- Add unit and integration tests
- Set up CI/CD pipeline
- Add API documentation (Swagger/OpenAPI)
- Implement caching strategies
- Add monitoring and logging (ELK Stack)

## License

MIT
