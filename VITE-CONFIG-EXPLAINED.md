# Vite Config & loadEnv Explained

## Overview

The environment system uses Vite's `loadEnv()` function to load different configuration files based on the mode (dev, test, prod). These variables are then defined as global constants available throughout your application.

---

## The Key Line: `const env = loadEnv(mode, process.cwd(), '')`

### What Does It Do?

Loads environment variables from the `.env.{mode}` file and makes them accessible in the Vite config.

### Parameters Breakdown

```javascript
loadEnv(mode, directory, prefix)
```

| Parameter | Value | Meaning |
|-----------|-------|---------|
| `mode` | `'dev'` \| `'test'` \| `'prod'` | The current build mode |
| `directory` | `process.cwd()` | Project root directory |
| `prefix` | `''` | Empty = load all variables starting with `VITE_` |

### Example Execution

```javascript
// When you run: npm run dev
const env = loadEnv('dev', '/project/root', '')

// Vite loads from: .env.dev
// Variables loaded:
// {
//   VITE_APP_ENV: 'development',
//   VITE_API_URL: 'http://localhost:3000',
//   VITE_DEBUG: 'true'
// }
```

---

## Complete vite.config.js Explained

```javascript
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig(({ mode }) => {
  // 1️⃣ LOAD ENVIRONMENT VARIABLES
  const env = loadEnv(mode, process.cwd(), '')
  // This reads from .env.{mode} file
  // mode parameter is automatically passed based on npm script
  
  return {
    // 2️⃣ PLUGINS
    plugins: [
      react()
    ],
    
    // 3️⃣ SERVER CONFIGURATION
    server: {
      // Different ports for dev (3000) and test (3001)
      port: mode === 'test' ? 3001 : 3000,
      strictPort: true,      // Fail if port in use
      host: '0.0.0.0'        // Listen on all IPs
    },
    
    // 4️⃣ BUILD CONFIGURATION
    build: {
      outDir: 'build',       // Output directory
      // Only generate sourcemaps for dev/test (remove for prod)
      sourcemap: mode !== 'prod'
    },
    
    // 5️⃣ DEFINE GLOBAL CONSTANTS
    // These become available as global variables in your code
    define: {
      __ENV__: JSON.stringify(env.VITE_APP_ENV),
      // Converts: 'development' → "development"
      
      __API_URL__: JSON.stringify(env.VITE_API_URL),
      // Converts: 'http://localhost:3000' → "http://localhost:3000"
      
      __DEBUG__: env.VITE_DEBUG === 'true'
      // Converts: 'true' (string) → true (boolean)
    }
  }
})
```

---

## How Environment Variables Flow

### Step 1: You Run a Command
```bash
npm run dev
```

### Step 2: Package.json Routes to Vite
```json
{
  "scripts": {
    "dev": "vite --mode dev"
    // ↑ Tells Vite to use 'dev' mode
  }
}
```

### Step 3: Vite Loads Environment File
```javascript
// In vite.config.js
const env = loadEnv('dev', process.cwd(), '')
// Reads: .env.dev
```

### Step 4: .env.dev Contains
```
VITE_APP_ENV=development
VITE_API_URL=http://localhost:3000
VITE_DEBUG=true
```

### Step 5: Vite Defines Global Constants
```javascript
define: {
  __ENV__: 'development',
  __API_URL__: 'http://localhost:3000',
  __DEBUG__: true
}
```

### Step 6: In Your React Component
```javascript
// You can use directly:
console.log(__ENV__)  // Prints: "development"

// Vite transpiles this at build time to:
console.log("development")
```

---

## Environment Files and Precedence

Vite loads environment files in this order (first match wins):

```
.env.{mode}.local  ← Highest priority (secrets, not in git)
   ↓
.env.{mode}        ← Used for our project (dev, test, prod)
   ↓
.env.local         ← Overrides defaults, not in git
   ↓
.env               ← Lowest priority (defaults)
```

### For Development Mode
```
Priority:
  1. .env.dev.local  (doesn't exist in our setup)
  2. .env.dev        ← Used here ✓
  3. .env.local      (if exists)
  4. .env            (if exists)
```

---

## Variable Naming Convention

### VITE_ Prefix Required

Only variables starting with `VITE_` are exposed to the client:

```
✓ VITE_API_URL        → Exposed (starts with VITE_)
✓ VITE_APP_ENV        → Exposed
✓ VITE_DEBUG          → Exposed
✗ SECRET_KEY          → NOT exposed (no VITE_ prefix)
✗ DATABASE_URL        → NOT exposed
```

**Why?** Security - you don't accidentally leak secrets to the browser

---

## Accessing Environment Variables

### Method 1: Global Constants (Vite Define)
```javascript
console.log(__ENV__)
console.log(__API_URL__)
console.log(__DEBUG__)
```

**Pros:**
- Type-safe with proper IDE completion
- Cleaner code
- Values embedded at build time

**Cons:**
- Can't change at runtime
- Must be defined in vite.config.js

### Method 2: import.meta.env (Vite Standard)
```javascript
console.log(import.meta.env.VITE_APP_ENV)
console.log(import.meta.env.VITE_API_URL)
console.log(import.meta.env.VITE_DEBUG)
```

**Pros:**
- Built-in to Vite
- Access any VITE_ variable
- Standard approach

**Cons:**
- Slightly more verbose
- Need to know variable name

### Method 3: process.env (Node.js style - NOT recommended)
```javascript
process.env.VITE_API_URL  // ✗ Don't use in browser
```

**Don't use:** Only available in Node.js, not in browser

---

## Real-World Example

### Command Flow

```bash
# You type:
npm run dev

# npm executes:
vite --mode dev

# Vite loads vite.config.js with mode='dev'

# loadEnv loads .env.dev:
{
  VITE_APP_ENV: 'development',
  VITE_API_URL: 'http://localhost:3000',
  VITE_DEBUG: 'true'
}

# define creates globals:
__ENV__: 'development'
__API_URL__: 'http://localhost:3000'
__DEBUG__: true

# In your React component:
const App = () => {
  useEffect(() => {
    fetch(`${__API_URL__}/api/data`)
    // → fetch('http://localhost:3000/api/data')
    
    if (__DEBUG__) {
      console.log('Debug mode on')
    }
  }, [])
}
```

---

## Different Environments

### Development Mode
```bash
npm run dev
→ mode = 'dev'
→ Loads .env.dev
→ __ENV__ = 'development'
→ __API_URL__ = 'http://localhost:3000'
```

### Test Mode
```bash
npm run test
→ mode = 'test'
→ Loads .env.test
→ __ENV__ = 'test'
→ __API_URL__ = 'http://localhost:3001'
→ Port = 3001
```

### Production Mode
```bash
npm run build:prod
→ mode = 'prod'
→ Loads .env.prod
→ __ENV__ = 'production'
→ __API_URL__ = 'https://api.example.com'
→ sourcemap = false (security)
```

---

## Common Issues

### Issue 1: Variables Not Loading
**Problem:** `__ENV__` is undefined

**Solution:**
- Check .env file exists
- Check variable name starts with `VITE_`
- Restart dev server
- Clear cache: `rm -rf node_modules/.vite`

### Issue 2: Wrong Environment Loaded
**Problem:** Development but loading production config

**Solution:**
- Check npm script: `npm run dev` should have `--mode dev`
- Check .env file naming: `.env.dev` not `.env.development`

### Issue 3: Variable is String Instead of Boolean
**Problem:** `__DEBUG__` is `"true"` (string) instead of `true` (boolean)

**Solution:**
- Use comparison: `env.VITE_DEBUG === 'true'`
- This is correct in vite.config.js already

### Issue 4: Cannot Access in Browser Console
**Problem:** Typing `__ENV__` in console shows undefined

**Solution:**
- Variables are only available in code, not in console
- Create a function to expose them:

```javascript
// In App.jsx
window.DEBUG = {
  ENV: __ENV__,
  API_URL: __API_URL__,
  DEBUG: __DEBUG__
}

// Then in console:
DEBUG.ENV  // Works!
```

---

## Security Considerations

### ⚠️ Variables ARE Exposed to Browser
Everything in `.env.*` (except `.env*.local`) becomes part of the bundle:

```
Client Side:   Visible in browser (can be seen in Network tab)
Server Side:   Hidden from client
```

### ✓ Best Practices
- Don't put secrets in `.env.dev`, `.env.test`, `.env.prod`
- Use `.env.prod.local` for production secrets (NOT committed to git)
- Use `.env.local` for local secrets (NOT committed to git)
- API keys should be called from backend, not frontend

### Example Secure Setup
```
.env.prod (committed to git):
VITE_API_URL=https://api.example.com

.env.prod.local (NOT in git):
VITE_API_KEY=super_secret_key
```

---

## Checklist for Setup

- [x] `.env.dev` file created with VITE_ variables
- [x] `.env.test` file created with VITE_ variables  
- [x] `.env.prod` file created with VITE_ variables
- [x] `vite.config.js` uses `loadEnv(mode, process.cwd(), '')`
- [x] `define` object exports `__ENV__`, `__API_URL__`, `__DEBUG__`
- [x] `package.json` scripts use `--mode {dev|test|prod}`
- [x] `.env.local` in `.gitignore`
- [x] `.env.*.local` in `.gitignore`

---

## Further Reading

- [Vite Documentation - Env Variables](https://vitejs.dev/guide/env-and-modes.html)
- [Vite loadEnv API](https://vitejs.dev/guide/ssr.html#setting-up-the-dev-server)
- [Vite define Configuration](https://vitejs.dev/config/shared-options.html#define)
