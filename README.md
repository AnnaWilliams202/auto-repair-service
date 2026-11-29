# Auto Repair Service Website

CSC 330 - Software Design & Development

Last updated: November 29, 2026

## Project Description

The Auto Repair Service Website is a web application designed
for a single auto repair shop.

The application allows customers to explore automotive services,
create accounts, submit repair requests, and track the progress
of their vehicle repairs.

Administrators can view repair requests, manage job assignments,
and monitor mechanic workloads. Mechanics can view assigned
repairs, claim available jobs, and update repair statuses.

The application connects the customer, administrator, and
mechanic interfaces to a shared PostgreSQL database.

The core application is implemented and has successfully
passed integration testing across all three user roles.

## Technologies

### Frontend

- HTML
- CSS
- JavaScript
- EJS

### Backend

- Node.js
- Express
- Express-session
- bcrypt
- Multer
- Nodemailer

### Database

- PostgreSQL
- pg
- SQL

### Development Tools

- Visual Studio Code
- Git
- GitHub

The frontend uses custom CSS and JavaScript without Bootstrap
or additional frontend frameworks.

## Team Responsibilities

### Anna Williams - Frontend Development

- Website design and layout
- EJS templates and reusable page components
- Custom CSS and client-side JavaScript
- Automotive images and consistent visual theme
- Customer-facing pages and forms
- Authentication page interfaces
- Customer repair tracking dashboard
- Administrator and mechanic dashboard interfaces
- Role-based navigation
- Frontend and backend integration
- Repair confirmation route fix
- Interface and integration testing
- Project documentation

### Esteban Reyes - Database Development

- PostgreSQL database design
- Database tables and relationships
- Database connection
- Database queries and sample test data
- Database schema updates
- Customer repair request history
- Password reset functionality and token storage
- Database integration and testing
- Database setup documentation

### Miguel Guzman-Melendez - Backend Development

- Node.js and Express server
- Application routes and API endpoints
- Form submission and server-side validation
- Customer registration and authentication
- Administrator and mechanic authentication
- Session management and route protection
- Repair request processing
- Administrator repair assignments
- Mechanic job claiming
- Repair status updates
- Contact form email functionality
- Backend integration and testing

## Application Features

### Public Website

- Homepage with automotive service information
- About page with company information
- Services page with repair service descriptions
- Contact page with an email submission form
- Customer registration and login pages
- Embedded Google Maps section
- Get Directions and Contact Us buttons
- Consistent black, charcoal, white, and red visual theme
- Responsive page layouts

The Google Maps section uses Southern Connecticut State
University as a demonstration location.

### Customer Account

Customers can:

- Create an account
- Log in using a username or email address
- Log out securely
- Request a password reset
- Submit vehicle repair requests
- Provide vehicle information
- Select a repair service
- Describe vehicle problems
- Select a preferred drop-off date and time
- Mark a repair request as urgent
- Select an optional repair photo
- View a repair request confirmation page
- View their submitted repair requests
- Track repair status through the My Requests dashboard

The customer dashboard displays:

- Total repair requests
- Pending requests
- Repairs in progress
- Completed repairs
- Vehicle information
- Preferred drop-off dates
- Problem descriptions
- Urgent repair indicators
- Color-coded repair statuses

### Administrator Dashboard

Administrators can:

- Log in using administrator credentials
- View all customer repair requests
- View customer and vehicle information
- Review repair descriptions
- Identify urgent repair requests
- View available mechanics
- Monitor mechanic workloads
- Assign repair requests to mechanics
- Reassign eligible repair requests
- Monitor repair statuses

The administrator dashboard displays actual records
retrieved from PostgreSQL.

### Mechanic Dashboard

Mechanics can:

- Log in using mechanic credentials
- View available repair requests
- View assigned repair requests
- Claim available repair jobs
- Review vehicle and repair information
- Identify urgent repair requests
- Mark assigned repairs as in progress
- Mark repairs as completed

The mechanic dashboard displays actual database records
and updates when repairs are assigned, claimed, or completed.

### Authentication and Navigation

The application supports three account roles:

- Customer
- Administrator
- Mechanic

Authentication uses bcrypt password hashing and
Express-session for session management.

Users are redirected to the appropriate interface
after successful authentication.

- Customers are redirected to the homepage.
- Administrators are redirected to the administrator dashboard.
- Mechanics are redirected to the mechanic dashboard.

Navigation changes according to the current user's role.

Protected routes prevent unauthorized users from
accessing restricted pages.

## Repair Request Workflow

1. A customer logs into the website.
2. The customer completes and submits a repair request.
3. Vehicle information and repair details are validated.
4. The repair request is stored in PostgreSQL.
5. The customer receives an on-screen confirmation.
6. The repair request appears in the administrator dashboard.
7. An administrator assigns the repair to a mechanic,
   or a mechanic claims an available repair.
8. The assigned repair appears in the mechanic dashboard.
9. The mechanic changes the repair status to In Progress.
10. The mechanic marks the repair as Completed.
11. The customer can view the updated repair status
    through the My Requests dashboard.

### Repair Statuses

- Pending
- In Progress
- Completed

Repair status changes are stored in PostgreSQL and
displayed in the appropriate user dashboards.

## Database

The application uses PostgreSQL to store customer,
vehicle, repair, mechanic, and authentication information.

The current database schema includes nine tables:

- customers
- customer_credentials
- customer_password_resets
- vehicles
- repair_requests
- mechanics
- mechanic_credentials
- admins
- admin_credentials

Database relationships connect customers to vehicles,
vehicles to repair requests, and repair requests to mechanics.

The database supports:

- Customer registration and authentication
- Administrator authentication
- Mechanic authentication
- Vehicle records
- Repair request records
- Repair descriptions
- Urgent repair indicators
- Mechanic assignments
- Repair status updates
- Password reset token storage
- Sample development records

## Testing Completed

Integration testing was performed on Windows on
November 25 and November 29, 2026.

### Application and Database

- Application started successfully
- PostgreSQL connection verified
- Database health check passed
- Vehicle data API returned database records
- Existing database schema updated successfully
- Repair request records stored successfully
- Database records displayed in user dashboards

### Customer Functionality

- Customer registration
- Customer login
- Customer logout
- Session-based navigation
- Repair request submission
- Repair confirmation page
- Customer repair request history
- Customer repair status tracking
- Completed repair status displayed in customer dashboard

### Administrator Functionality

- Administrator login
- Administrator dashboard access
- Display of actual repair requests
- Display of mechanic information
- Repair assignment to a mechanic

### Mechanic Functionality

- Mechanic login
- Mechanic dashboard access
- Display of available repair requests
- Display of assigned repair requests
- Claiming available repair jobs
- Receiving administrator-assigned repairs
- Repair status updates
- Repair completion

### Frontend Testing

- Homepage layout
- About page layout
- Services page layout
- Contact page interface
- Repair Request form
- Login interface
- Registration interface
- Forgot Password interface
- Customer dashboard
- Administrator dashboard
- Mechanic dashboard
- Repair Confirmation page
- Dynamic navigation
- Responsive layout checks

### Integration Testing Results

The core repair management workflow was successfully
tested across the customer, administrator, and mechanic
interfaces on November 29, 2026.

A customer repair request was submitted, assigned to a
mechanic, and updated to Completed.

The completed status was successfully displayed in the
customer dashboard.

Contact form email and password reset functionality
were successfully tested by a team member before the
latest frontend integration.

Final email and password reset retesting is pending.

## Node.js Modules

- express - Web framework
- ejs - Template engine
- pg - PostgreSQL connection
- dotenv - Environment variables
- bcrypt - Password hashing
- express-session - User session management
- multer - File upload handling
- nodemailer - Email functionality

The built-in Node.js crypto module is also used to
generate session secrets and unique identifiers.

## External Requirements

- Node.js
- npm
- PostgreSQL
- Internet connection for the embedded Google Maps section
- SMTP email configuration for email-related functionality

## How to Run

### 1. Install Dependencies

From the team-project directory:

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

Run the SQL file commands from the team-project directory.

If the database already exists, review the database
update instructions before resetting or recreating it.

### 3. Configure Environment Variables

Create a .env file in the team-project directory.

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
and configure their local PostgreSQL credentials.

PASSWORD_RESET_BASE_URL must point to the computer
hosting the Node.js application.

For local development, use:

    http://localhost:3000

The .env file must not be committed to GitHub.

### 4. Generate a Session Secret

Run the following command in the project terminal:

    node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

Copy the generated string and add it to the .env file:

    SESSION_SECRET=paste_your_generated_string_here

The session secret signs session cookies so Express
can detect unauthorized changes.

Do not share session secrets or commit them to GitHub.

### 5. Start the Application

From the team-project directory:

    node app.js

Open the website:

http://localhost:3000

### 6. Test the Database Connection

Database health check:

http://localhost:3000/db/health

Expected result:

    {"status":"ok","database":true}

Vehicle data API:

http://localhost:3000/api/db_test

This endpoint returns vehicle records stored in PostgreSQL.

Database test page:

http://localhost:3000/db/db_test

These endpoints are intended for development and testing.

### 7. Check the Current Login Session

Session test endpoint:

http://localhost:3000/api/me

When a user is logged in, this endpoint returns
the current user's session information.

When no user is logged in, the endpoint returns
a loggedIn value of false.

## Database Update for Existing Installations

Updating schema.sql does not automatically modify
existing PostgreSQL tables.

During development, additional database fields and
password reset storage were introduced.

Connect to the existing database:

    psql -U postgres -d shop_db

Check the repair_requests table:

    \d repair_requests

If the description and urgent columns are missing,
run the appropriate commands:

    ALTER TABLE repair_requests
    ADD COLUMN description TEXT NOT NULL DEFAULT '';

    ALTER TABLE repair_requests
    ALTER COLUMN description DROP DEFAULT;

    ALTER TABLE repair_requests
    ADD COLUMN urgent BOOL;

Only run the commands for columns that are missing.

Verify the updated table structure:

    \d repair_requests

Existing installations should also verify that the
customer_password_resets table is present.

List the database tables:

    \dt

If the password reset table is missing, review the
latest database/schema.sql file and apply the required
table definition.

These updates do not require deleting existing
database records.

To check the most recent repair request:

    SELECT * FROM repair_requests
    ORDER BY request_id DESC LIMIT 1;

Exit PostgreSQL:

    \q

## Local Test Accounts

Customer accounts can be created through the
registration page.

Administrator and mechanic accounts are stored
in their respective database credential tables.

If the sample SQL data contains placeholder password
hashes, valid bcrypt hashes must be generated for
local administrator and mechanic testing.

Do not use plaintext passwords in database password
hash fields.

Do not commit personal credentials or local test
passwords to GitHub.

## Contact Form Email

The contact form uses Nodemailer to send customer
messages to the repair shop.

The application also sends a confirmation email
to the visitor after a successful contact submission.

The Contact page displays sending, success, and
error messages.

### Email Setup

1. Install the project dependencies:

   npm install

2. Add the email configuration to the .env file:

   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=youraddress@gmail.com
   EMAIL_PASS=your_google_app_password
   EMAIL_FROM=youraddress@gmail.com
   EMAIL_TO=youraddress@gmail.com

3. Enable two-step verification for the Gmail account,
   if required, and generate a Google app password.

4. Use the generated app password for EMAIL_PASS.

5. Save the .env file and restart the server:

   node app.js

Email configuration is required to test actual
email delivery.


## Guest Repair Requests

Guests can submit repair requests without logging in. 
Login is still required to view My Requests. 
Guest submissions are kept separate from registered accounts.

### Required Database Update After Pulling

1. Pull the latest code.
2. Open pgAdmin and select your project database.
3. Open the Query Tool and load `db/guest_repair_support.sql`.
4. Execute the entire script. This preserves existing data.
5. Restart the server with `npm start`.

Run this update once on each existing local database. 
Updating code alone does not update the database.

Guest repairs do not automatically appear in an account after registration or login.


## Password Reset

The application supports password reset functionality
for customer accounts.

Customers can request a password reset using the
Forgot Password page.

The password reset process uses a temporary token
with an expiration time.

The customer can follow the reset link to create
a new password.

The password reset functionality requires:

- The customer_password_resets database table
- A valid PASSWORD_RESET_BASE_URL
- Working SMTP email configuration

## Current Limitations and Remaining Work

The core repair management functionality is implemented
and has passed integration testing.

The following items remain:

- Final contact email and password reset retesting
- Guest repair submission without a customer account
- Permanent repair photo storage and retrieval
- Additional administrator account management functionality
- Final responsive layout review
- Final project documentation and presentation

Repair request submissions currently require
customer authentication.

Photo upload handling is implemented for testing,
but permanent photo storage is not implemented.

The calendar and dropdown controls use native
browser styling.

## Version Control

The project uses Git and GitHub for collaboration.

Team members should:

- Pull the latest changes before starting development.
- Coordinate changes to shared files.
- Use descriptive commit messages.
- Review changes before committing.
- Resolve merge conflicts while preserving team contributions.
- Test integrated functionality after merging changes.
- Never commit the .env file or personal credentials.

The latest frontend and backend changes were
successfully integrated into the main branch
on November 29, 2026.

## Important Notes

- Database test records are for development purposes.
- The application is designed for a single repair shop.
- The Google Maps location is used for demonstration.
- Email functionality requires local SMTP configuration.
- The database/drop_everything.sql script deletes all
  database tables and their data.
- Only use the database reset script when a complete
  database reset is intended.

## Project Status

The core Auto Repair Service Website is implemented.

Customer repair submissions, administrator assignments,
mechanic job claiming, repair status updates, and customer
repair tracking have been successfully integrated and tested.

The project is currently in its final testing,
documentation, and presentation stage.
