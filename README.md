# ⚡ TaskFlow — DevOps End-to-End Demo App

A Task Manager web application built with **Node.js + Express**, designed as a real-world project to practice all DevOps tools end-to-end.

## 🛠️ Tech Stack
- **Backend**: Node.js, Express
- **Frontend**: HTML, CSS, Vanilla JS
- **Monitoring**: Prometheus (`/metrics`), Grafana
- **Containerization**: Docker
- **Orchestration**: Kubernetes (EKS)
- **CI/CD**: GitHub Actions + Jenkins
- **IaC**: Terraform
- **Config Mgmt**: Ansible
- **Cloud**: AWS (EC2, ECR, S3)

## 📁 Project Structure
```
taskflow/
├── src/
│   ├── app.js                  # Express entry point
│   ├── routes/tasks.js         # API routes
│   ├── controllers/            # Business logic
│   └── public/                 # Frontend (HTML/CSS/JS)
├── tests/tasks.test.js         # Jest + Supertest
├── Dockerfile                  # Multi-stage Docker build
├── .env.example
└── package.json
```

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Copy env file
cp .env.example .env

# Run in development
npm run dev

# Run tests
npm test

# Run in production
npm start
```

App runs at: http://localhost:3000

## 📡 API Endpoints

| Method | Endpoint          | Description        |
|--------|-------------------|--------------------|
| GET    | /api/tasks        | Get all tasks      |
| POST   | /api/tasks        | Create a task      |
| PUT    | /api/tasks/:id    | Update a task      |
| DELETE | /api/tasks/:id    | Delete a task      |
| GET    | /health           | Health check       |
| GET    | /metrics          | Prometheus metrics |

## 🐳 Docker

```bash
# Build image
docker build -t taskflow:latest .

# Run container
docker run -d -p 3000:3000 --name taskflow taskflow:latest
```

## 🗺️ DevOps Pipeline Flow

```
GitHub Push
  → GitHub Actions (test + build + push to ECR)
    → Jenkins (pull + deploy to EC2)
      → Docker container running on EC2
        → Prometheus scraping /metrics
          → Grafana dashboard
```

## 🌍 DevOps Tools Mapping

| Tool             | Usage                                      |
|------------------|--------------------------------------------|
| Linux            | EC2 Ubuntu — server setup, systemd, ufw    |
| Git + GitHub     | Source control, branching strategy         |
| GitHub Actions   | CI — run tests, build Docker image         |
| Jenkins          | CD — deploy to EC2                         |
| Ansible          | Provision EC2 — install Docker, Nginx      |
| Terraform        | Create EC2, VPC, S3, Security Groups       |
| AWS              | EC2, ECR, S3 (Terraform state)             |
| Docker           | Containerize the app                       |
| Kubernetes       | Deploy on EKS with Deployment + Service    |
| Prometheus       | Scrape /metrics endpoint                   |
| Grafana          | Visualize metrics dashboards               |
