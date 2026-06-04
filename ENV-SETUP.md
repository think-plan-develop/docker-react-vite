# Environment Setup & Server Running Guide

## Overview

This project supports three environments: **Development (Dev)**, **Testing (Test)**, and **Production (Prod)**, each with its own configuration and deployment method.

---

## Environment Files

Three `.env` files are configured for different environments:

### 1. `.env.dev` - Development Environment
```
VITE_APP_ENV=development
VITE_API_URL=http://localhost:3000
VITE_DEBUG=true
VITE_LOG_LEVEL=debug
```
- **Port**: 3000
- **API URL**: localhost:3000
- **Debug Mode**: Enabled (full logging)
- **Purpose**: Local development with hot reload

### 2. `.env.test` - Testing Environment
```
VITE_APP_ENV=test
VITE_API_URL=http://localhost:3001
VITE_DEBUG=true
VITE_LOG_LEVEL=info
```
- **Port**: 3001
- **API URL**: localhost:3001
- **Debug Mode**: Enabled (info level)
- **Purpose**: Testing and QA

### 3. `.env.prod` - Production Environment
```
VITE_APP_ENV=production
VITE_API_URL=https://api.example.com
VITE_DEBUG=false
VITE_LOG_LEVEL=error
```
- **Port**: 80 (Nginx)
- **API URL**: https://api.example.com (update as needed)
- **Debug Mode**: Disabled
- **Purpose**: Production deployment

---

## Running Servers

### Option 1: Local Development (Without Docker)

#### Development Server
```bash
npm run dev
```
- Starts Vite development server on `http://localhost:3000`
- Features: Hot reload, fast refresh, source maps
- Loads environment from `.env.dev`

#### Test Server
```bash
npm run test
```
- Starts Vite dev server on `http://localhost:3001`
- Same features as dev but on different port
- Loads environment from `.env.test`

#### Production Build (Local Preview)
```bash
npm run build:prod
npm run preview:prod
```
- Builds optimized production bundle
- Previews production build on `http://localhost:4173`
- Loads environment from `.env.prod`

Or run directly:
```bash
npm run start:prod
```
- Builds and previews in one command

---

### Option 2: Using Docker

#### Prerequisites
- Docker and Docker Compose installed
- Environment files (`.env.dev`, `.env.test`, `.env.prod`) configured

#### Development Container
```bash
docker-compose --profile dev up react-dev
```
- Port: 3000
- Hot reload enabled via volume mount
- Dependencies:
  - `dockerfile.dev` - Development image
  - Volume: Current directory mounted to `/app`

#### Test Container
```bash
docker-compose --profile test up react-test
```
- Port: 3001
- Hot reload enabled via volume mount
- Dependencies:
  - `dockerfile.test` - Test environment image

#### Production Container
```bash
docker-compose --profile prod up react-prod
```
- Port: 80
- Production-optimized Nginx server
- Multi-stage build (build stage + Nginx runtime)
- Dependencies:
  - `dockerfile.prod` - Production image
  - `nginx.conf` - Nginx configuration

---

## Docker Commands Reference

### Start specific environment
```bash
# Development
docker-compose --profile dev up -d

# Testing
docker-compose --profile test up -d

# Production
docker-compose --profile prod up -d
```

### Stop containers
```bash
docker-compose down
```

### View logs
```bash
docker-compose logs -f react-dev    # Dev logs
docker-compose logs -f react-test   # Test logs
docker-compose logs -f react-prod   # Prod logs
```

### Rebuild images
```bash
docker-compose --profile dev build --no-cache
docker-compose --profile test build --no-cache
docker-compose --profile prod build --no-cache
```

### Run all environments (not recommended for production)
```bash
docker-compose up
```

---

## Environment Variables in Code

Access environment variables in React components using the global `__ENV__`, `__API_URL__`, and `__DEBUG__` constants defined in `vite.config.js`:

```javascript
// Example usage in components
console.log('Current Environment:', __ENV__);      // 'development', 'test', or 'production'
console.log('API URL:', __API_URL__);             // https://api.example.com
console.log('Debug Mode:', __DEBUG__);             // true or false

// Example API call
const apiCall = async () => {
  const response = await fetch(`${__API_URL__}/api/endpoint`);
  if (__DEBUG__) {
    console.log('API Response:', response);
  }
  return response.json();
};
```

Or access through `import.meta.env`:

```javascript
const isDev = import.meta.env.VITE_APP_ENV === 'development';
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## Build Process

### Development Build
```bash
npm run dev
```
- No bundling, raw modules
- Fast refresh
- Source maps enabled
- Development optimizations

### Test Build
```bash
npm run test
```
- Development server on port 3001
- Same as dev but different environment config

### Production Build
```bash
npm run build:prod
```
Generates:
- Minified JavaScript and CSS
- Optimized chunks
- Asset compression
- Output to `/build` directory

### Production Preview
```bash
npm run preview:prod
```
- Local preview of production build
- Serves from `/build` directory
- Default port: 4173

---

## Dockerfile Overview

### dockerfile.dev
- **Base**: Node.js 22-Alpine
- **Purpose**: Local development with hot reload
- **Entry Command**: `npm run dev`
- **Volume Support**: Yes (for hot reload)

### dockerfile.test
- **Base**: Node.js 22-Alpine
- **Purpose**: Testing environment
- **Entry Command**: `npm run test`
- **Port**: 3001
- **Volume Support**: Yes (for hot reload)

### dockerfile.prod
- **Base**: Node.js 22-Alpine (build stage) + Nginx 1.23-Alpine (runtime)
- **Purpose**: Production deployment
- **Build Process**: Multi-stage build
  1. Build stage: Node.js builds the React app
  2. Runtime stage: Nginx serves static files
- **Entry Command**: Nginx server
- **Port**: 80
- **Optimization**: No source maps, minified code only

---

## Nginx Configuration (Production)

The `nginx.conf` file provides:
- **SPA Routing**: All routes redirect to `index.html` for React Router support
- **Caching**: Static assets cached for 1 year
- **Compression**: Gzip enabled for smaller file sizes
- **Security**: Hidden files (dot files) blocked
- **Max Upload**: 20MB file upload limit

---

## Quick Start Scenarios

### Scenario 1: Quick Local Development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

### Scenario 2: Development with Docker
```bash
docker-compose --profile dev up
# Open http://localhost:3000
```

### Scenario 3: Test Environment
```bash
npm run test
# Open http://localhost:3001
```

### Scenario 4: Production Preview
```bash
npm run build:prod
npm run preview:prod
# Open http://localhost:4173
```

### Scenario 5: Full Production Deployment
```bash
docker-compose --profile prod up
# Access http://localhost (port 80)
```

---

## Environment Switching

To switch environments at runtime:

1. **Update the appropriate `.env.*` file** with new values
2. **For local development**: Stop server and restart (`npm run dev`)
3. **For Docker**: Rebuild the image:
   ```bash
   docker-compose --profile <env> build --no-cache
   docker-compose --profile <env> up
   ```

---

## Troubleshooting

### Issue: Port already in use
```bash
# Find and kill process using port 3000
# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On macOS/Linux:
lsof -i :3000
kill -9 <PID>
```

### Issue: Hot reload not working in Docker
Ensure volume mount is correct and `CHOKIDAR_USEPOLLING=true` is set in environment.

### Issue: Environment variables not loading
1. Check `.env.*` file syntax
2. Restart dev server
3. Clear Vite cache: `rm -rf dist build node_modules/.vite`

### Issue: Docker build fails
```bash
# Clear Docker cache and rebuild
docker-compose --profile <env> build --no-cache
```

---

## Security Notes

- ⚠️ **Never commit `.env.prod` with real API credentials to git**
- Add production `.env` files to `.gitignore`
- Use environment variables or secrets management for production
- Keep `VITE_DEBUG=false` in production
- Regularly update base images (Node.js, Nginx)

---

## Next Steps

1. Update `VITE_API_URL` in `.env.prod` to your production API endpoint
2. Customize `nginx.conf` based on your production requirements
3. Set up CI/CD pipeline for automated deployments
4. Configure monitoring and logging for production containers
