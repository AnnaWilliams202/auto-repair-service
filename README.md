# Auto Repair Service Website

CSC 330 - Software Design & Development

## Project Description

This project is a website for a single auto repair shop.

Customers can view repair services, create accounts, and
request vehicle repairs. Mechanics will be able to view
their assigned jobs, while administrators will manage
repair requests and mechanic assignments.

The project is currently under development.

## Technologies

- HTML, CSS, JavaScript
- Node.js and Express
- EJS
- PostgreSQL

## Team Responsibilities

### Anna Williams - Frontend Development

- Website layout and design
- EJS pages and forms
- CSS and client-side JavaScript
- Frontend integration

### Esteban Reyes - Database Development

- PostgreSQL database
- Tables and relationships
- Database connection
- Database queries and test data

### Miguel Guzman-Melendez - Backend Development

- Express API endpoints
- Form submission
- Authentication and job assignments
- Email notifications
- Backend integration

## Current Progress

### Frontend

- Homepage, About, Services, and Contact pages created
- Repair Request form created
- Urgent Repair option added
- Login and Customer Registration pages created
- Account Type dropdown removed from Login
- Mechanic Dashboard layout created with sample jobs
- Navigation and CSS styling improved
- Responsive navigation added

### Backend

- Express server and EJS page routes working
- Database connection integrated
- Database health-check endpoint implemented
- Vehicle data API endpoint implemented
- Login and registration backend functionality in progress
- Repair request submission not yet connected

### Database

- PostgreSQL schema created with eight tables
- Tables and relationships defined
- Sample test data provided
- Database connection tested successfully
- Vehicle records retrieved successfully through the API

## Remaining Work

- Connect Login and Registration forms to authentication
- Connect Repair Request form to the backend
- Implement administrator job assignments
- Display actual assigned jobs for mechanics
- Implement email notifications
- Align database fields with Repair Request form
- Complete integration testing

## Node.js Modules

- express - Web framework
- ejs - Template engine
- pg - PostgreSQL connection
- dotenv - Environment variables
- bcrypt - Encryption
- multer - File upload

## External Requirements

- Node.js
- PostgreSQL

## How to Run

### 1. Install Dependencies

From the project root:

npm install

### 2. Set Up PostgreSQL

Connect to PostgreSQL:

psql -U postgres

Create the database:

CREATE DATABASE shop_db;

Connect to the database:

\c shop_db

Create the database tables:

\i database/schema.sql

Load sample data:

\i database/test_data.sql

Run the SQL file commands from the project root.

### 3. Configure Environment Variables

Create a `.env` file in the project root.

Add the following variables:

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
DB_NAME=shop_db
SESSION_SECRET=your_session_secret_from_last_step

The `.env` file is excluded from GitHub through `.gitignore`.

### 4. Start the Application

From the project root:

node app.js

Open the website:

http://localhost:3000

### 5. Test the Database Connection

Database health check:

http://localhost:3000/db/health

Expected result:

{"status":"ok","database":true}

Vehicle data API:

http://localhost:3000/api/db_test

This endpoint returns sample vehicle records
stored in PostgreSQL.

Database test page:

http://localhost:3000/db/db_test

## Notes

- Login and Registration forms are currently disabled
  until authentication is implemented.
- Repair Request submission is currently disabled
  until backend integration is complete.
- Mechanic Dashboard currently displays sample data.
- Database test records are for development purposes.
- The database/drop_everything.sql script deletes all
  database tables and their data. Use only when a full
  database reset is intended.


## Required Setup for Each Team Member

Each team member must generate their own session secret for local development
and add it to their local `.env` file as `SESSION_SECRET`.

1. Open the project terminal in VS Code and run:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

2. Copy the random string that appears.

3. Open .env and add:

SESSION_SECRET=paste_your_generated_string_here

## Why Is This Needed?

Our app uses sessions to remember who is logged in. 
The session secret signs the session cookie so Express can detect if someone has altered it. 
This helps protect login sessions.
