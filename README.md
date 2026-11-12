# Auto Repair Service Website

CSC 330 - Software Design & Development

## Project Description

This project is a website for a single auto repair shop.
Customers can view mechanical services and submit repair
requests online. Mechanics will be able to view their
assigned repair jobs.

## Technologies

- HTML, CSS, JavaScript
- Node.js and Express
- EJS
- PostgreSQL (planned)

## Team Responsibilities

Anna Williams - Frontend Development

- Website layout and design
- EJS pages and forms
- CSS and client-side JavaScript
- Frontend integration

Esteban Reyes - Database Development

- PostgreSQL database
- Tables and relationships
- Database queries

Miguel Guzman-Melendez - Backend Development

- Express API endpoints
- Form submission
- Authentication and job assignments
- Email notifications

## Current Progress

Frontend pages and basic styling created.
Express server and page routes working.
Repair request and contact forms are layouts only.

## Remaining Work

- Connect forms to the backend
- Create and connect PostgreSQL database
- Add authentication and job assignments
- Implement email notifications
- Test the complete application

## NodeJS Modules 

- express (Framework)
- pg (PostgreSQL) 
- dotenv (Environmental Varaibles)

## External Requirements

- PostgreSQL

## How to Run 

After setting up PostgreSQL with the correct environment variables

- Install the required nodejs modules 
- Run `psql -U postgres`
- Create the database with `CREATE DATABASE shop_db`
- Connect to the database with `\c shop_db`
- Run schema.sql which builds the tables with `\i database/schema.sql` (from project root)
- Run test_data.sql which seeds the database with test data `\i database/test_data.sql` (from project root)
- Finally run application from root with `npm run`
- If you need to restart the database, run `\i database/drop_everything.sql` (from project root) to drop all tables and data

