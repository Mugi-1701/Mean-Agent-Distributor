# Agent Distributor

A MERN Stack application that distributes uploaded tasks/leads among available agents.

## Features

* JWT Authentication
* Secure Login System
* Agent Management

  * Create Agent
  * View Agents
  * Delete Agent
* Upload CSV/XLS/XLSX Files
* Automatic Task Distribution
* Dashboard Statistics
* MongoDB Database Integration
* Protected Routes
* Responsive UI

## Tech Stack

### Frontend

* React
* React Router DOM
* Axios
* CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Multer
* XLSX

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd mean-agent-distributor
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```txt
http://localhost:5000
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

## Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## Default Admin Login

```txt
Email: admin@test.com
Password: <your-configured-password>
```

## API Endpoints

### Authentication

```http
POST /api/auth/login
```

### Agents

```http
GET /api/agents
POST /api/agents
DELETE /api/agents/:id
```

### Upload

```http
POST /api/upload
```

### Distributions

```http
GET /api/distributions
```

## Project Structure

```txt
backend/
frontend/

frontend/src/
├── components/
├── pages/
├── services/
├── styles/
├── App.jsx
└── main.jsx
```

## Author

Mugilan
