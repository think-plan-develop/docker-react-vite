# Quick Reference - Environment Commands

## 🚀 Local Development (No Docker)

| Command | Environment | Port | Purpose |
|---------|-------------|------|---------|
| `npm run dev` | Development | 3000 | Development server with hot reload |
| `npm run test` | Test | 3001 | Test server with hot reload |
| `npm run build:prod` | Production | - | Build optimized production bundle |
| `npm run preview:prod` | Production | 4173 | Preview production build locally |
| `npm run start:prod` | Production | 4173 | Build + preview production |

## 🐳 Docker Commands

### Start Services
```bash
# Development
docker-compose --profile dev up

# Testing
docker-compose --profile test up

# Production
docker-compose --profile prod up
```

### Stop Services
```bash
docker-compose down
```

### View Logs
```bash
docker-compose logs -f react-dev
docker-compose logs -f react-test
docker-compose logs -f react-prod
```

### Rebuild (Clear Cache)
```bash
docker-compose --profile <env> build --no-cache
```

## 📁 Environment Files

| File | Port | Debug | API URL |
|------|------|-------|---------|
| `.env.dev` | 3000 | ✅ Yes | http://localhost:3000 |
| `.env.test` | 3001 | ✅ Yes | http://localhost:3001 |
| `.env.prod` | 80 | ❌ No | https://api.example.com |

## 🛠️ Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.js` | Vite build configuration |
| `dockerfile.dev` | Development image (Node.js) |
| `dockerfile.test` | Test image (Node.js) |
| `dockerfile.prod` | Production image (Node.js + Nginx) |
| `docker-compose.yml` | Multi-environment orchestration |
| `nginx.conf` | Production Nginx configuration |

## 📊 Access Points

| Environment | URL | Method |
|-------------|-----|--------|
| Development | http://localhost:3000 | Direct or Docker |
| Test | http://localhost:3001 | Direct or Docker |
| Production (Preview) | http://localhost:4173 | Direct |
| Production (Docker) | http://localhost | Docker |

## 🔄 Common Workflows

### Local Development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

### Test Before Build
```bash
npm run test
# Open http://localhost:3001
```

### Build & Test Production Locally
```bash
npm run start:prod
# Open http://localhost:4173
```

### Deploy to Production (Docker)
```bash
docker-compose --profile prod up -d
# Access http://localhost
```

## 📝 Environment Variables

Access in React components:
```javascript
// Global constants (from vite.config.js)
__ENV__      // 'development', 'test', or 'production'
__API_URL__  // Your API endpoint
__DEBUG__    // true or false

// Or use import.meta.env
import.meta.env.VITE_APP_ENV
import.meta.env.VITE_API_URL
import.meta.env.VITE_DEBUG
```

## ⚙️ Ports Used

- **3000** - Development server
- **3001** - Test server
- **4173** - Production preview
- **80** - Production (Docker)

## ✅ Checklist Before Production

- [ ] Update `VITE_API_URL` in `.env.prod` to your production API
- [ ] Set `VITE_DEBUG=false` in `.env.prod`
- [ ] Test production build: `npm run start:prod`
- [ ] Review `nginx.conf` for production requirements
- [ ] Don't commit `.env.prod` to git with credentials
- [ ] Set up environment variables in your deployment platform
