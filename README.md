# Docker Fundamentals

## 1. What is Docker?

Docker is a platform that helps you package and run applications consistently across environments.

```text
Developer Laptop
       ↓
   Docker Image
       ↓
 Test Server
       ↓
 Production
```

Benefit: "It works on my machine" becomes "It works everywhere".

---

## 2. Dockerfile

A Dockerfile contains instructions to build an image.

Example:

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

CMD ["npm", "run", "dev"]
```

Flow:

```text
Dockerfile
    ↓
docker build
    ↓
Image
```

---

## 3. What is a Docker Image?

An Image is a blueprint/template.

```text
React Image
├── Node.js
├── Source Code
├── Dependencies
└── Configuration
```

Think:

```text
Recipe
Blueprint
Template
```

An image cannot run by itself.

---

## 3.5. Why It's Called a Blueprint

Imagine building apartments.

### Blueprint

```
2 Bedrooms
1 Kitchen
1 Bathroom
```

The blueprint is not a house.

It only describes how to create a house.

---

### Actual House

```
House #1
House #2
House #3
```

Many houses can be built from the same blueprint.

---

Docker works exactly the same way.

### Image (Blueprint)

```
React App
Node.js 22
Dependencies
Run npm start
```

Not running yet.

---

### Container (Actual House)

```
Container #1
Running React App
```

Created from the image.

---

## 4. What is a Container?

A Container is a running instance of an Image.

```text
Image
  ↓ docker run
Container
```

Example:

```text
React Image
      │
      ├── Container 1
      ├── Container 2
      └── Container 3
```

One image can create many containers.

---

## 5. Complete Docker Flow

```text
Source Code
     ↓
Dockerfile
     ↓
docker build
     ↓
Image
     ↓
docker run
     ↓
Container
     ↓
Running Application
```

---

## 6. Image vs Container

### Image

```text
Blueprint
Read Only
Stored on Disk
```

### Container

```text
Running Process
Uses an Image
Can Start/Stop
```

Visual:

```text
IMAGE
┌────────────┐
│ React App  │
│ Node.js    │
└────────────┘

docker run
      ↓

CONTAINER
┌────────────┐
│ Running    │
│ React App  │
└────────────┘
```

---

## 7. Docker vs Virtual Machine

### Virtual Machine

```text
Laptop
│
├── Host OS
│
├── VM 1
│   ├── Guest OS
│   ├── Node
│   └── App
│
└── VM 2
    ├── Guest OS
    ├── Node
    └── App
```

Each VM contains a full operating system.

### Docker

```text
Laptop
│
├── Host OS
│
└── Docker Engine
     │
     ├── Container 1
     │    └── App
     │
     └── Container 2
          └── App
```

Containers share the host OS kernel.

### Comparison

| VM | Docker |
|----|--------|
| Full OS per VM | Shared OS Kernel |
| Heavy | Lightweight |
| Slow Startup | Fast Startup |
| More Memory | Less Memory |

---

## 8. Docker Compose

Docker Compose manages multiple containers together.

Without Compose:

```bash
docker run frontend
docker run backend
docker run mysql
```

With Compose:

```yaml
services:
  frontend:
  backend:
  database:
```

Run everything:

```bash
docker compose up
```

---

## 9. Common Docker Commands

### Build Image

```bash
docker build -t app .
```

### Run Container

```bash
docker run app
```

### Run with Port Mapping

```bash
docker run -p 3000:80 app
```

### Show Running Containers

```bash
docker ps
```

### Stop Container

```bash
docker stop <container-id>
```

### Start Services from Compose

```bash
docker compose up
```

### Build + Start

```bash
docker compose up --build
```

### Run in Background

```bash
docker compose up -d
```

### Stop Everything

```bash
docker compose down
```

---

## 10. Docker Compose Commands Explained

### docker compose up --build

```text
Build Image
    ↓
Create Container
    ↓
Start Container
```

Use when Dockerfile or application code changed.

### docker compose up -d

```text
Create Container
    ↓
Run in Background
```

Terminal becomes free immediately.

### Most Common Deployment Command

```bash
docker compose up -d --build
```

```text
Build
  ↓
Start
  ↓
Background Mode
```

---

## 11. React + Nginx Production Flow

```text
React Source Code
        ↓
npm run build
        ↓
dist/
        ↓
Copy to Nginx
        ↓
Nginx serves files
        ↓
Users
```

### Why nginx.conf is Needed

Without nginx.conf:

```text
/ dashboard
      ↓
404 Error
```

With nginx.conf:

```text
/ dashboard
      ↓
index.html
      ↓
React Router
      ↓
Dashboard Page
```

Key rule:

```nginx
try_files $uri $uri/ /index.html;
```

This lets React Router handle routes instead of Nginx returning 404.
