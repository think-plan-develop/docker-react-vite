# NPM Scripts Guide - Dev vs Test vs Prod

## Quick Reference Table

| Command | Environment | Port | Purpose | Debug | Source Maps |
|---------|-------------|------|---------|-------|-------------|
| `npm run dev` | Development | 3000 | Active coding with hot reload | ✓ ON | ✓ YES |
| `npm run test` | Test | 3001 | QA testing on separate port | ✓ ON | ✓ YES |
| `npm run start:prod` | Production | 4173 | Build + preview production | ✗ OFF | ✗ NO |
| `npm run build:prod` | Production | - | Build only (no preview) | ✗ OFF | ✗ NO |
| `npm run preview:prod` | Production | 4173 | Preview only (needs build first) | ✗ OFF | ✗ NO |

---

## Detailed Command Breakdown

### 🚀 Development - `npm run dev`

**What it does:**
- Starts Vite development server on `http://localhost:3000`
- Loads `.env.dev` configuration
- Watches files for changes and hot reloads

**Configuration (.env.dev):**
```
VITE_APP_ENV=development
VITE_API_URL=http://localhost:3000
VITE_DEBUG=true
VITE_LOG_LEVEL=debug
```

**Features:**
- ✓ Hot Module Reload (code changes appear instantly)
- ✓ Fast Refresh (preserves component state)
- ✓ Source maps (debug original code)
- ✓ Full logging enabled
- ✓ Large bundle (no minification)

**When to use:**
- Writing and testing code
- Active development
- Debugging issues
- Quick iterations

**Performance:** Very fast startup, slower bundle size (not optimized)

---

### 🧪 Testing - `npm run test`

**What it does:**
- Starts Vite development server on `http://localhost:3001` (different port!)
- Loads `.env.test` configuration
- Runs same as dev but on separate port for QA

**Configuration (.env.test):**
```
VITE_APP_ENV=test
VITE_API_URL=http://localhost:3001
VITE_DEBUG=true
VITE_LOG_LEVEL=info
```

**Features:**
- ✓ Hot Module Reload (code changes appear instantly)
- ✓ Fast Refresh (preserves component state)
- ✓ Source maps (debug original code)
- ✓ Info level logging
- ✓ Separate from dev server (won't interfere)
- ✓ Large bundle (not optimized)

**When to use:**
- QA/testing on separate environment
- Testing without affecting dev server
- Running dev and test simultaneously
- Testing on different API endpoint

**Performance:** Very fast startup, slower bundle size (not optimized)

**Key Difference from Dev:** Different port (3001) and API URL (localhost:3001)

---

### ⚙️ Production - `npm run start:prod`

**What it does:**
1. Builds production bundle (minified, optimized)
2. Previews it locally on `http://localhost:4173`
3. Simulates production environment

**Configuration (.env.prod):**
```
VITE_APP_ENV=production
VITE_API_URL=https://api.example.com
VITE_DEBUG=false
VITE_LOG_LEVEL=error
```

**Features:**
- ✗ NO Hot reload (preview only)
- ✗ NO Fast refresh
- ✗ NO Source maps (production secret)
- ✓ Minified JavaScript & CSS
- ✓ Tree-shaking (dead code removal)
- ✓ Asset compression
- ✓ Small, optimized bundle
- ✓ Only error logging
- ✓ Nginx-ready (SPA routing configured)

**When to use:**
- Before deploying to production
- Testing production build locally
- Performance benchmarking
- Verifying optimizations

**Performance:** Slower build time, FAST runtime (optimized bundle)

**Build Size:** ~5-10x smaller than dev build

---

## Comparison: Dev vs Test vs Prod

### Dev (`npm run dev`)
```
┌─────────────────────────────────────┐
│ LOCAL DEVELOPMENT ENVIRONMENT       │
├─────────────────────────────────────┤
│ Port: 3000                          │
│ Environment: development            │
│ API: http://localhost:3000          │
├─────────────────────────────────────┤
│ Features:                           │
│ ✓ Hot Reload                        │
│ ✓ Source Maps                       │
│ ✓ Full Debug Logging                │
│ ✓ Fast Startup (~1-2 sec)          │
│ ✓ Changes appear instantly          │
├─────────────────────────────────────┤
│ Use: Active development             │
│ When: While coding                  │
│ Best for: Speed of development      │
└─────────────────────────────────────┘
```

### Test (`npm run test`)
```
┌─────────────────────────────────────┐
│ TESTING ENVIRONMENT                 │
├─────────────────────────────────────┤
│ Port: 3001                          │
│ Environment: test                   │
│ API: http://localhost:3001          │
├─────────────────────────────────────┤
│ Features:                           │
│ ✓ Hot Reload (like dev)            │
│ ✓ Source Maps                       │
│ ✓ Debug Logging (info level)        │
│ ✓ Separate Port (no conflicts)      │
│ ✓ Can run alongside dev             │
├─────────────────────────────────────┤
│ Use: QA testing                     │
│ When: Testing in parallel           │
│ Best for: Multiple environments     │
└─────────────────────────────────────┘
```

### Prod (`npm run start:prod`)
```
┌─────────────────────────────────────┐
│ PRODUCTION ENVIRONMENT              │
├─────────────────────────────────────┤
│ Port: 4173                          │
│ Environment: production             │
│ API: https://api.example.com        │
├─────────────────────────────────────┤
│ Features:                           │
│ ✓ Minified Code (80% smaller)      │
│ ✓ Compressed Assets (gzip)          │
│ ✓ Optimized Chunks                  │
│ ✓ No Debug Info (security)          │
│ ✓ Tree-shaken (unused code removed) │
│ ✓ Production-ready                  │
├─────────────────────────────────────┤
│ Use: Before deployment              │
│ When: Ready for production           │
│ Best for: Final verification        │
└─────────────────────────────────────┘
```

---

## Side-by-Side Feature Matrix

```
Feature                 | Dev    | Test   | Prod
------------------------+--------+--------+--------
Hot Reload             | ✓      | ✓      | ✗
Source Maps            | ✓      | ✓      | ✗
Debug Logging          | ✓      | ✓      | ✗
Minification           | ✗      | ✗      | ✓
Tree-shaking           | ✗      | ✗      | ✓
Compression            | ✗      | ✗      | ✓ (gzip)
Bundle Size            | Large  | Large  | Small
Startup Time           | Fast   | Fast   | Medium
Runtime Performance    | Normal | Normal | Optimized
Debugging              | Easy   | Easy   | Hard
Production Ready       | No     | No     | Yes
API Endpoint           | Local  | Local  | Production
Environment File       | .env.dev | .env.test | .env.prod
```

---

## When to Use Each

### Use `npm run dev` When:
- ✓ Writing code
- ✓ Testing features
- ✓ Debugging problems
- ✓ Learning React
- ✓ Iterating rapidly

### Use `npm run test` When:
- ✓ Running QA tests
- ✓ Testing on separate port
- ✓ Running dev and test together
- ✓ Testing different API endpoints
- ✓ Parallel testing environments

### Use `npm run start:prod` When:
- ✓ Before deploying to production
- ✓ Testing production build locally
- ✓ Checking performance optimizations
- ✓ Verifying minification works
- ✓ Testing with production config

---

## Docker Commands (Optional)

If running with Docker:

```bash
# Development (with hot reload)
docker-compose --profile dev up

# Test environment
docker-compose --profile test up

# Production (full optimization)
docker-compose --profile prod up
```

Each Docker environment loads its respective `.env.*` file automatically.

---

## Common Workflows

### Workflow 1: Local Development
```bash
npm run dev
# Open http://localhost:3000
# Edit files, see changes instantly
# Use browser DevTools for debugging
```

### Workflow 2: Parallel Testing
```bash
# Terminal 1
npm run dev
# Open http://localhost:3000

# Terminal 2
npm run test
# Open http://localhost:3001

# Now test in both environments simultaneously
```

### Workflow 3: Production Verification
```bash
npm run start:prod
# Open http://localhost:4173
# Verify build looks correct
# Check performance
# Test with production API
```

### Workflow 4: Full Deployment
```bash
# Option A: Local Docker
docker-compose --profile prod up
# Access http://localhost

# Option B: Build for external server
npm run build:prod
# Copy /build folder to server
# Serve with Nginx
```

---

## Environment Variables in Code

Access the environment in your React components:

```javascript
// Using global constants (defined in vite.config.js)
console.log(__ENV__);        // 'development', 'test', 'production'
console.log(__API_URL__);    // Your API endpoint
console.log(__DEBUG__);      // true or false

// Example: Conditional logging
if (__DEBUG__) {
  console.log('Debug mode enabled');
}

// Example: Different API calls
const response = await fetch(`${__API_URL__}/api/data`);

// Using import.meta.env (Vite standard)
if (import.meta.env.VITE_APP_ENV === 'production') {
  // Production-only code
}
```

---

## Troubleshooting

### Dev server not starting
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

### Port already in use
```bash
# Dev uses port 3000, Test uses port 3001
# Kill existing process on that port
# Windows: netstat -ano | findstr :3000
# Mac/Linux: lsof -i :3000
```

### Environment variables not loading
```bash
# Check .env.* file exists and is properly named
# Restart dev server
npm run dev
```

### Production build looks wrong
```bash
# Clear old build
rm -rf build
npm run start:prod
```

---

## Summary

| Use Case | Command | Port |
|----------|---------|------|
| **Active coding** | `npm run dev` | 3000 |
| **Testing/QA** | `npm run test` | 3001 |
| **Before deployment** | `npm run start:prod` | 4173 |
| **Just build** | `npm run build:prod` | - |
| **Just preview build** | `npm run preview:prod` | 4173 |
