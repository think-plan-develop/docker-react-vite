# Docker Setup for practice_project

This document explains the current Docker setup for the React/Vite app, using `docker-compose.yml`, `dockerfile.dev`, and the Vite build configuration.

## Overview

The current setup uses:

- `docker-compose.yml` to build and run the service
- `dockerfile.dev` to build the app, generate production static files, and serve them with `nginx`
- `vite.config.js` configured to output built files into a `build` folder

> Note: This is a production-style container flow, so it is best used for previewing the final app rather than live development with hot reload.

## Files

### `docker-compose.yml`

```yaml
services:
  react-app:
    build: 
      context: .
      dockerfile: dockerfile.dev
    ports:
      - "3000:80"
    environment:
      - CHOKIDAR_USEPOLLING=true
```

Explanation:

- `build.context: .` uses the project root as the Docker build context
- `dockerfile: dockerfile.dev` uses the custom Dockerfile in the repository
- `ports: ["3000:80"]` maps host port `3000` to container port `80`
- `CHOKIDAR_USEPOLLING=true` is included, but it is only meaningful in Vite dev mode, not the nginx production preview flow

### `dockerfile.dev`

```dockerfile
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# CMD ["npm", "run", "dev"]  used for development, but we will build the app and serve it with nginx

RUN npm run build
# ^ this will create a build folder with the production ready files

# nginx block

FROM nginx:1.23-alpine

WORKDIR /usr/share/nginx/html

RUN rm -rf ./*

COPY --from=build /app/build .

EXPOSE 80

ENTRYPOINT [ "nginx", "-g", "daemon off; " ]
```

Explanation:

1. Build stage:
   - uses `node:22-alpine`
   - installs dependencies
   - copies project files
   - runs `npm run build`
2. Runtime stage:
   - uses `nginx:1.23-alpine`
   - clears default nginx content
   - copies built files from `/app/build`
   - exposes internal port `80`
   - starts nginx in the foreground

### `vite.config.js`

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react()
  ],
  server:{
    port:3000,
    strictPort:true
  },
  build: {
    outDir: 'build'
  }
})
```

Explanation:

- `server.port: 3000` sets the Vite dev server port for local development
- `build.outDir: 'build'` changes the production build output to `build`
- This matches the Dockerfile, which copies from `/app/build`

## How it works

1. `docker compose up --build` builds the container using `dockerfile.dev`
2. `npm run build` runs inside the build stage and produces `build/`
3. The runtime stage launches nginx and serves the built static files
4. The Compose mapping `3000:80` makes the app available at `http://localhost:3000`

## Important notes

- The current `dockerfile.dev` setup is more like a production preview than a live developer environment.
- `EXPOSE 80` is appropriate in `dockerfile.dev` because nginx listens on port `80` inside the container.

## Docker commands

### Build and run

```bash
docker compose up --build
```

### Run in detached mode

```bash
docker compose up --build -d
```

### Stop and remove containers

```bash
docker compose down
```

### Rebuild only

```bash
docker compose build
```

### View logs

```bash
docker compose logs -f
```

### Remove unused images

```bash
docker image prune
```

## Quick cheat sheet

- `localhost:3000` → host port
- container nginx port → `80`
- `build.outDir: 'build'` → output folder copied into nginx image
- `dockerfile.dev` → build + nginx runtime

---
