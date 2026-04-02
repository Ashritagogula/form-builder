# AI-Powered Conversational Form Builder

## Overview
This project is a full-stack AI-powered application that generates dynamic web forms using natural language.

## Features
- Conversational form generation
- JSON Schema-based UI rendering
- Multi-turn conversation support
- Conditional fields (x-show-when)
- Schema diff panel
- Export functionality (JSON, cURL)
- Dockerized setup

## Tech Stack
- Frontend: React
- Backend: Node.js + Express
- AI: (Optional / Mock logic used)
- Containerization: Docker

## Project Structure
ai-form-builder/
│
├── backend/
├── frontend/
├── docker-compose.yml


## Setup Instructions

### 1. Clone repo

git clone <your-repo-link>
cd ai-form-builder


### 2. Setup environment

cd backend
copy .env.example .env


### 3. Run with Docker

docker-compose up --build


### 4. Access
- Frontend: http://localhost:3000
- Backend: http://localhost:8080/health

## API Endpoint

POST /api/form/generate

Request:

{
"prompt": "Create a form with email"
}


## Author
Ashrita Gogula