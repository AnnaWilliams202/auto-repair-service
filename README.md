# Auto Repair Service Website

CSC 330 - Software Design & Development

## Project Description

This project is a website for a single auto repair shop.

Customers can view repair services, create accounts, and
request vehicle repairs. Mechanics will be able to view
their assigned jobs, while administrators will manage
repair requests and mechanic assignments.

The project is currently under development.

Last updated: November 25, 2026

## Remaining Work

### Frontend

- Redesign the Repair Confirmation page
- Redesign the Contact page
- Update Login and Customer Registration page styling
- Improve the Mechanic Dashboard interface
- Coordinate the Admin Panel interface with backend development
- Add customer repair status interface when backend functionality is available
- Improve calendar and date/time picker appearance
- Review dropdown styling and form field alignment
- Complete responsive layout testing
- Complete final frontend and backend integration testing

### Backend

- Complete mechanic and administrator authentication
- Complete administrator account management
- Implement administrator job assignments
- Display actual assigned jobs for mechanics
- Allow repair request submissions without a customer account
- Allow customers to view their repair request status
- Complete and verify email notifications
- Complete actual photo storage and retrieval
- Complete role-based functionality and integration testing

### Database

- Ensure the updated database schema works on all team members' machines
- Verify database fields required by the backend
- Support mechanic assignments and repair status updates
- Review database queries and test data
- Complete final database integration testing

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
- Homepage completely redesigned
- Automotive images added to the website
- Consistent black, charcoal, and red color theme implemented
- Homepage service cards created with images and descriptions
- Interactive Google Maps section added to the homepage
- Get Directions and Contact Us buttons added
- SCSU address used as a demonstration location
- About page redesigned with company information and an image
- Our Commitment section added to the About page
- Services page redesigned with detailed service descriptions
- Repair Request form redesigned
- Customer, vehicle, and repair information organized into separate sections
- Urgent Repair checkbox styling improved
- Date/time and photo upload fields styled
- Login and Customer Registration pages created
- Account Type dropdown removed from Login
- Dynamic navigation implemented using the current user session
- Login and Create Account links hidden after successful authentication
- Customer welcome message and Log Out button added
- Mechanic Jobs navigation restricted to mechanic and administrator roles
- Customer login and logout navigation tested successfully
- Mechanic Dashboard layout created with sample jobs
- Repair Confirmation page created
- Responsive layouts added to redesigned pages
- Existing form fields and backend connections preserved
- Frontend developed using EJS, CSS, and JavaScript without Bootstrap

### Backend

- Express server and EJS page routes working
- Database connection integrated
- Database health-check endpoint implemented
- Vehicle data API endpoint implemented
- Customer registration implemented
- Customer login implemented
- Password hashing implemented using bcrypt
- Session management implemented
- Current user information available to EJS templates
- Logout functionality implemented
- Role-based route protection implemented
- Repair Request form connected to the backend
- Repair request validation implemented
- Vehicle records connected to authenticated customers
- Repair requests successfully stored in PostgreSQL
- Photo upload handling implemented for testing
- Repair Confirmation redirect working
- Mechanic and administrator authentication in progress
- Email notification functionality in progress or pending verification

### Database

- PostgreSQL schema created with eight tables
- Tables and relationships defined
- Sample test data provided
- Database connection tested successfully
- Vehicle records retrieved successfully through the API
- Customer registration tested successfully
- Repair request records saved successfully
- Description and urgent columns added to the repair_requests schema
- Existing local database updated without deleting existing records

## Testing Completed

Testing performed on Windows on November 25, 2026.

- Application started successfully
- Database health check returned successful results
- Vehicle data API returned database records
- Customer registration tested successfully
- Customer login tested successfully
- Session-based navigation tested successfully
- Customer logout tested successfully
- Login and Create Account links hidden after login
- Mechanic Jobs link hidden from regular customers
- Repair Request form tested before frontend redesign
- Repair Request form tested after frontend redesign
- Repair Confirmation page displayed successfully
- Submitted repair request verified directly in PostgreSQL
- Homepage layout checked at different browser window sizes
- About page layout checked at different browser window sizes
- Services page layout checked at different browser window sizes

## Node.js Modules

- express - Web framework
- ejs - Template engine
- pg - PostgreSQL connection
- dotenv - Environment variables
- bcrypt - Password hashing
- express-session - User session management
- multer - File upload handling
- nodemailer

The built-in Node.js crypto module is also used to generate
session secrets and unique identifiers.

## External Requirements

- Node.js
- PostgreSQL
- Internet connection for the embedded Google Maps section

## How to Run

### 1. Install Dependencies

From the project root:

    npm install

### 2. Set Up PostgreSQL

For a new database installation, connect to PostgreSQL:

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

If the database already exists, review the database update
instructions below before resetting or recreating it.

### 3. Configure Environment Variables

Create a `.env` file in the project root.

Add the following variables:

    DB_HOST=localhost
    DB_PORT=5432
    DB_USER=postgres
    DB_PASSWORD=your_postgresql_password
    DB_NAME=shop_db
    SESSION_SECRET=your_generated_session_secret
    PASSWORD_RESET_BASE_URL=http://localhost:3000
    EMAIL_HOST=smtp.gmail.com
    EMAIL_PORT=587
    EMAIL_USER=youraddress@gmail.com
    EMAIL_PASS=your_google_app_password
    EMAIL_FROM=youraddress@gmail.com
    EMAIL_TO=youraddress@gmail.com


Each team member must generate their own session secret
using the instructions provided below.

For PASSWORD_RESET_BASE_URL the user has to either point to the computer that's hosting the nodejs app or if the link is being reset on your own machine, you point to localhost

The `.env` file must not be committed to GitHub.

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

### 6. Check the Current Login Session

Session test endpoint:

http://localhost:3000/api/me

When a customer is logged in, this endpoint returns
the current user's session information.

When no user is logged in, the endpoint returns
a loggedIn value of false.

## Database Update for Existing Installations

During testing on November 25, 2026, the Repair Request
form initially failed because the existing local PostgreSQL
database did not contain the description and urgent columns.

Updating schema.sql does not automatically modify tables
that already exist in PostgreSQL.

The following commands were used to update the existing
local database without deleting existing records.

Connect to the database:

    psql -U postgres -d shop_db

Check the existing table structure:

    \d repair_requests

If the description and urgent columns are missing, run:

    ALTER TABLE repair_requests
    ADD COLUMN description TEXT NOT NULL DEFAULT '';

    ALTER TABLE repair_requests
    ALTER COLUMN description DROP DEFAULT;

    ALTER TABLE repair_requests
    ADD COLUMN urgent BOOL;

Verify the updated table structure:

    \d repair_requests

Only run the commands for columns that are missing.
These changes do not require a full database reset.

After the update, the Repair Request form was submitted
successfully and the new record was verified in PostgreSQL.

To check the most recent repair request:

    SELECT * FROM repair_requests
    ORDER BY request_id DESC LIMIT 1;

Exit PostgreSQL:

    \q

## Required Setup for Each Team Member

Each team member must generate their own session secret
for local development and add it to their local `.env`
file as SESSION_SECRET.

1. Open the project terminal in VS Code and run:

   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

2. Copy the random string that appears.

3. Open `.env` and add:

   SESSION_SECRET=paste_your_generated_string_here

### Why Is This Needed?

Our app uses sessions to remember who is logged in.

The session secret signs the session cookie so Express
can detect if someone has altered it.

This helps protect login sessions.

Do not share session secrets or commit them to GitHub.


## Contact Form Email

The contact form uses Nodemailer to send messages to the shop and automatic confirmation emails to visitors.

The page displays sending, success, and error messages.

### Setup

1. Pull the latest code and run:

   ```bash
   npm install
   ```

2. To test email locally, add these settings to your existing `.env` file:

   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=youraddress@gmail.com
   EMAIL_PASS=your_google_app_password
   EMAIL_FROM=youraddress@gmail.com
   EMAIL_TO=youraddress@gmail.com
   ```

3. Generate a Google app password using the same Gmail account listed in `EMAIL_USER`. 
Use that app password for `EMAIL_PASS`.

4. Save `.env` and restart the server with `npm start`.




## Notes

- Customer Login and Registration forms are active.
- Repair Request submission is active and connected to PostgreSQL.
- Repair requests currently require customer authentication.
- Guest repair submission still needs to be implemented
  according to the original project requirements.
- Mechanic Dashboard currently displays sample data.
- Mechanic and administrator functionality is still under development.
- Photo upload handling is currently used for testing.
  Permanent photo storage still needs to be completed.
- Email notification functionality requires final verification.
- The Google Maps section uses SCSU as a demonstration location.
- Calendar and dropdown controls use native browser styling.
  Additional visual improvements may be considered.
- Database test records are for development purposes.
- The database/drop_everything.sql script deletes all
  database tables and their data. Use only when a full
  database reset is intended.
- Team members should pull the latest changes before
  starting development and coordinate changes before pushing.
