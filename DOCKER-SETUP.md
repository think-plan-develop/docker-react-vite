# Docker Setup Guide

This project uses Docker for containerization and runs a multi-stage build process to create an optimized production-ready React application.

## Overview

The Docker setup consists of two main files:
- **dockerfile.dev** - Multi-stage Dockerfile for building and serving the React app
- **docker-compose.yml** - Docker Compose configuration to orchestrate containers

## Dockerfile.dev Explanation

### Stage 1: Build Stage (Node.js)

```dockerfile  
FROM node:22-alpine AS build
```
- Uses Node.js 22 on Alpine Linux (lightweight, ~150MB)
- Alpine is chosen for minimal image size
- Named as "build" stage for multi-stage build optimization

```dockerfile
WORKDIR /app
```
- Sets the working directory inside the container to `/app`
- All subsequent commands will run from this directory

```dockerfile
COPY package*.json ./
```
- Copies `package.json` and `package-lock.json` (if exists) from host to container
- The `*` pattern matches both files
- Copying separately allows Docker to cache dependencies layer

```dockerfile
RUN npm install
```
- Installs Node.js dependencies
- Dependencies are installed before copying application code for better layer caching

```dockerfile
COPY . .
```
- Copies entire project files into the container's `/app` directory

```dockerfile
RUN npm run build
```
- Builds the React application for production
- Creates an optimized `build` folder with production-ready static files
- This build output will be served by Nginx in the next stage

### Stage 2: Runtime Stage (Nginx)

```dockerfile
FROM nginx:1.23-alpine
```
- Uses lightweight Nginx server for production
- Alpine Linux base for minimal image size
- Nginx is ideal for serving static files efficiently

```dockerfile
WORKDIR /usr/share/nginx/html
```
- Sets Nginx's default HTML serving directory
- This is where static files will be placed

```dockerfile
RUN rm -rf ./*
```
- Clears any default Nginx files
- Ensures clean environment for our application

```dockerfile
COPY --from=build /app/build .
```
- Copies production build artifacts from the first stage to Nginx
- `--from=build` references the first build stage
- Only production files are included (not node_modules, source code, etc.)
- Results in a lean final image (~50MB)

```dockerfile
EXPOSE 80
```
- Documents that the container listens on port 80
- This is the standard HTTP port

```dockerfile
ENTRYPOINT [ "nginx", "-g", "daemon off; " ]
```
- Starts Nginx in foreground mode
- `daemon off;` keeps Nginx running (prevents container exit)
- Uses ENTRYPOINT (not CMD) for stability

## docker-compose.yml Explanation

```yaml
services:
  react-app:
```
- Defines a service named `react-app`
- This is the main React application container

```yaml
    build: 
      context: .
      dockerfile: dockerfile.dev
```
- **context: .** - Uses current directory as build context (where Dockerfile references files)
- **dockerfile: dockerfile.dev** - Specifies the Dockerfile to use
- Docker builds the image from this Dockerfile before running the container

```yaml
    ports:
      - "3000:80"
```
- Maps port 3000 on your host machine to port 80 inside the container
- Access the app at `http://localhost:3000`
- Format: `HOST_PORT:CONTAINER_PORT`

```yaml
    environment:
      - CHOKIDAR_USEPOLLING=true
```
- **CHOKIDAR_USEPOLLING=true** - Enables polling for file changes
- This is useful for development environments where file watching may not work properly
- Ensures React's hot reload works correctly in Docker

## Quick Start

### Prerequisites
- Docker Desktop installed and running
- Windows: [Docker Desktop for Windows](https://docs.docker.com/desktop/install/windows-install/)
- macOS/Linux: [Docker Desktop](https://docs.docker.com/desktop/)

### Running the Application

1. **Build and start the container:**
   ```bash
   docker-compose up --build
   ```
   - `--build` flag forces a rebuild of the image
   - Container will start and Nginx will serve the React app

2. **Access the application:**
   - Open your browser and navigate to `http://localhost:3000`

3. **Stop the container:**
   ```bash
   docker-compose down
   ```
   - Stops and removes the running container
   - Data is not persisted (stateless application)

## Commands Reference

| Command | Description |
|---------|-------------|
| `docker-compose up` | Start containers in foreground |
| `docker-compose up -d` | Start containers in background |
| `docker-compose down` | Stop and remove containers |
| `docker-compose build` | Build images without starting |
| `docker-compose logs` | View container logs |
| `docker-compose ps` | List running containers |
| `docker-compose exec react-app sh` | Access container shell |

## Key Benefits of This Setup

1. **Multi-Stage Build**: Reduces final image size by excluding dev dependencies
   - Build stage: ~1GB (includes node_modules)
   - Final image: ~50MB (only production files)

2. **Production-Ready**: Uses Nginx for efficient static file serving
   - Better performance than Node.js development server
   - Industry standard for production deployments

3. **Consistency**: Same environment across development, testing, and production
   - No "works on my machine" issues

4. **Development Support**: CHOKIDAR_USEPOLLING enables hot-reload
   - Changes reflected immediately in browser

## Troubleshooting

### Port Already in Use
If port 3000 is already in use:
```bash
docker-compose down
# Or change port in docker-compose.yml: "3001:80"
```

### Container Exits Immediately
Check logs with:
```bash
docker-compose logs react-app
```

### Build Fails with npm Error
Ensure `package.json` and `package-lock.json` are in the project root

## File Structure Reference

```
project/
├── dockerfile.dev          # Multi-stage build configuration
├── docker-compose.yml      # Docker Compose orchestration
├── package.json            # Node.js dependencies
├── package-lock.json       # Locked dependency versions
├── vite.config.js          # Vite bundler configuration
└── src/                    # React source code
```

## Next Steps

- **Development**: For local development with hot-reload, use `npm install && npm run dev` directly
- **Production**: Use Docker for deployment to maintain consistency
- **CI/CD**: Integrate Docker builds into your deployment pipeline
