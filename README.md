# AI Assisted Journal System

Full stack prototype allowing users to write journal entries and analyze emotions using AI.

## Tech Stack

Backend: Node.js + Express
Frontend: React
Database: SQLite
AI Model: HuggingFace

## Run Backend

cd backend
npm install
node server.js

## Run Frontend

cd frontend
npm install
npm start

## APIs

POST /api/journal
GET /api/journal/:userId
POST /api/journal/analyze
GET /api/journal/insights/:userId