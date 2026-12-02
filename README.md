# Auto Repair Service Website

CSC 330 - Software Design & Development
Southern Connecticut State University

Last updated: December 2, 2026

## Project Description

The Auto Repair Service Website is a web application designed
for a single auto repair shop.

The application allows customers to explore automotive services,
create accounts, submit repair requests, and track the progress
of their vehicle repairs.

Guests can submit repair requests without creating an account
or logging in. Registered customers can access My Requests
to track repairs associated with their accounts.

Administrators can view repair requests, manage job assignments,
monitor mechanic workloads, and create or remove mechanic
and customer accounts.

Mechanics can view assigned repairs, claim available jobs,
and update repair statuses.

The application also includes a functional contact form
that uses SMTP email communication to deliver customer
messages to the repair shop and send confirmation emails.

The application connects the customer, administrator, and
mechanic interfaces to a shared PostgreSQL database.

The core application has been implemented and successfully
tested across all three registered user roles, including
additional guest repair functionality.

## Development Team

- Anna Williams - Frontend development, user interface,
  application testing, and documentation
- Miguel Guzman-Melendez - Backend development, authentication,
  application logic, and email functionality
- Esteban Reyes - Database design, PostgreSQL integration,
  and administrator account management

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
- dotenv

### Database

- PostgreSQL
- pg

### Email Service

- Gmail SMTP
- Google App Password authentication
- TLS email communication

### Testing and Development Tools

- Jest
- Supertest
- Google Chrome Developer Tools
- PostgreSQL Command Line (psql)
- pgAdmin
- Visual Studio Code
- Git
- GitHub

## User Roles

### Guest

Guests can:

- Browse automotive services
- View information about the repair shop
- Access the Contact page
- Submit contact messages
- Submit vehicle repair requests without logging in
- Provide contact and vehicle information
- Select requested repair services
- Access a repair form with a preselected service
- Select a preferred drop-off date and time
- Submit multiple repair requests using the same email address
- Receive an on-screen repair submission confirmation

Guest repair submissions are stored separately from
registered customer accounts.

Guest repairs do not automatically appear in a registered
account after registration or login.

### Customer

Registered customers can:

- Browse automotive services
- Create a customer account
- Log in to an existing account
- Submit vehicle repair requests
- Provide contact and vehicle information
- Select requested repair services
- Access a repair form with a preselected service
- Select a preferred drop-off date and time
- Indicate whether a repair request is urgent
- Attach a vehicle photo through the repair form
- View submitted repair requests
- Track repair status through My Requests
- Submit contact messages
- Request a password reset
- Log out of their account

Permanent storage and retrieval of uploaded photos
require additional implementation and verification.

Password reset email delivery requires final
functional verification.

### Administrator

Administrators can:

- Log in to the administrator interface
- View submitted repair requests
- View available mechanics
- Assign repair jobs to mechanics
- Monitor repair progress
- View mechanic workloads
- View user accounts
- Create mechanic accounts
- Remove mechanic accounts
- Create customer accounts
- Remove customer accounts
- Log out of their account

### Mechanic

Mechanics can:

- Log in to the mechanic interface
- View available repair jobs
- Claim available jobs
- View assigned repair jobs
- Update repair statuses
- Mark repairs as completed
- Log out of their account

## Application Pages

- Home
- About
- Services
- Contact
- Request Repair
- Repair Confirmation
- Customer Registration
- Login
- Forgot Password
- Reset Password
- My Requests
- Mechanic Dashboard
- Administrator Dashboard
- 404 Error Page

## Frontend Implementation

The frontend uses EJS templates, CSS, and JavaScript.

The website was redesigned using a consistent black, red,
and charcoal color scheme appropriate for an automotive
repair business.

Frontend improvements include:

- Redesigned homepage and navigation
- Automotive service images
- Interactive service cards
- Automatic repair service selection
- Consistent page styling
- Improved repair request form
- Improved login and registration forms
- Redesigned repair confirmation page
- Improved contact page
- Contact form success and error notifications
- Improved date and time selection
- Customer repair status interface
- Mechanic dashboard interface
- Administrator dashboard interface
- Administrator account management interface
- Role-based navigation
- Improved form alignment and spacing
- Responsive layout styling
- Consistent buttons and interface components
- Location map and directions functionality

The frontend interfaces are connected to the backend
application and PostgreSQL database.

## Interactive Homepage Service Cards

Date implemented: December 2, 2026

The homepage service cards were updated to provide
functional navigation to the repair request form.

Previously, the service cards displayed hover effects
but did not provide direct navigation.

Customers can now click a service card and open the
Request Repair page with the corresponding service
automatically selected.

The supported services include:

| Homepage Service Card | Preselected Repair Service |
| --------------------- | -------------------------- |
| Oil Changes           | Oil Change                 |
| Brake Repairs         | Brake Repair               |
| Engine Diagnostics    | Engine Diagnostics         |
| Tire Services         | Tire Service               |

The implementation uses URL query parameters and
client-side JavaScript.

Example routes:

    /request?service=oil-change
    /request?service=brake-repair
    /request?service=engine-diagnostics
    /request?service=tire-service

The following frontend files were updated:

    views/index.ejs
    views/request.ejs

The existing card images, styling, layout, and hover
effects were preserved.

Opening Request Repair directly through the navigation
menu continues to display the default service selection.

Manual testing confirmed successful navigation and
automatic service selection.

Result: Passed.

## Backend Implementation

The backend uses Node.js and Express to handle application
routes, authentication, user sessions, repair requests,
and communication with the PostgreSQL database.

Backend functionality includes:

- Customer registration
- User authentication
- Password hashing using bcrypt
- Session-based authentication
- Role-based access restrictions
- Guest repair request processing
- Registered customer repair request processing
- Vehicle information processing
- Photo upload processing
- Administrator job assignments
- Administrator account management
- Mechanic and customer account creation
- Mechanic and customer account removal
- Mechanic job management
- Repair status updates
- Customer repair status retrieval
- Contact form processing
- SMTP email functionality
- Contact confirmation email functionality
- Password reset functionality

The main application entry point is:

    app.js

Protected application routes restrict access based on
the authenticated user's role.

Submitting a repair request does not require authentication.
However, authentication is required to access My Requests.

## Database Implementation

PostgreSQL is used to store and manage application data.

The database supports:

- Customer information
- Guest customer information
- Customer credentials
- Employee information
- Vehicle information
- Repair requests
- Mechanic assignments
- Repair statuses
- Relationships between customers, vehicles, repairs,
  and employees

The database is shared by the customer, administrator,
and mechanic interfaces.

Changes made through one interface are reflected in the
corresponding interfaces when updated data is retrieved.

Updated database schema diagrams were added to the project
documentation on November 30, 2026.

Additional database compatibility updates were applied
on December 2, 2026, to support guest repair submissions
on existing local databases.

## Administrator Account Management

Administrator account management functionality was
integrated and tested on November 30, 2026.

Administrators can manage mechanic and customer accounts
directly through the administrator dashboard.

The account management interface supports:

- Viewing existing user accounts
- Creating mechanic accounts
- Creating customer accounts
- Removing mechanic accounts
- Removing customer accounts
- Confirmation before account removal

The implementation includes an administrator account
management route module located at:

    utils/adminAccountRoutes.js

Account management functionality was integrated into:

    app.js
    views/admin.ejs

Manual testing confirmed successful creation and removal
of temporary mechanic and customer accounts.

Existing repair assignment and mechanic dashboard
functionality were also verified after the changes
were integrated.

## Guest Repair Requests

Guest repair request functionality was added on
November 29, 2026.

Final local verification was performed on
December 2, 2026.

Guests can submit repair requests without logging in.

Login is still required to view My Requests.

Guest submissions are kept separate from registered
customer accounts.

Guest repairs do not automatically appear in an account
after registration or login.

The database uses an is_guest column to distinguish guest
customers from registered customers.

Email uniqueness is enforced for registered customer
accounts through a conditional unique index.

Multiple guest repair requests can use the same email
address without creating a database uniqueness error.

### Required Database Update After Pulling

Existing local databases must receive the guest repair
database migration before guest submissions can be
processed correctly.

The migration file is located at:

    database/guest_repair_support.sql

The migration performs the following operations:

- Adds the is_guest column to the customers table
- Removes the previous unconditional email uniqueness
  constraint
- Creates a conditional unique index for registered
  customer email addresses
- Preserves existing customer records

The migration can be executed through pgAdmin or the
PostgreSQL command line.

### PostgreSQL Command Line Method

From the project directory, execute:

    psql -U postgres -d shop_db -v ON_ERROR_STOP=1 -f database/guest_repair_support.sql

Replace shop_db with the configured database name
if a different database name is used.

Enter the PostgreSQL password when prompted.

For existing databases that do not contain the description
column in the repair_requests table, open PostgreSQL:

    psql -U postgres -d shop_db

Execute the following SQL statement:

    ALTER TABLE repair_requests
    ADD COLUMN IF NOT EXISTS description TEXT NOT NULL DEFAULT '';

Exit PostgreSQL:

    \q

Restart the application:

    node app.js

The migration should be applied to each existing local
database that has not received the required update.

Updating the application code through Git does not
automatically update the local PostgreSQL database.

### Database Compatibility Issues Identified

During local integration testing on December 2, 2026,
the following database compatibility issues were
identified:

- Missing description column in the repair_requests table
- Missing is_guest column in the customers table
- Existing unconditional customer email uniqueness
  constraint

The missing description column was addressed using
an ALTER TABLE statement.

The official guest repair migration was applied to
synchronize the existing local database with the
application's intended database structure.

The original backend guest submission implementation
was preserved.

### Guest Repair Verification

The following functionality was verified:

- Guest access to the repair request form
- Repair submission without authentication
- Successful repair confirmation page
- Visibility of an initial guest repair request in
  the administrator dashboard
- Repeated guest submissions using the same email address
- Successful guest submissions after applying the
  official database migration

Result: Passed for the tested scenarios.

## Installation and Setup

### 1. Clone the Repository

    git clone https://github.com/AnnaWilliamsSCSU/auto-repair-service.git

Open the project directory.

### 2. Install Dependencies

    npm install

This installs the application dependencies and
automated testing dependencies.

### 3. Configure PostgreSQL

Create a PostgreSQL database for the application.

Execute the project database schema and any required
database initialization scripts.

Load the provided test data if needed.

For existing project databases, execute:

    database/guest_repair_support.sql

This update is required for guest repair functionality
if the migration has not already been applied.

Ensure that the repair_requests table contains the
description column.

Refer to the Guest Repair Requests section for the
required PostgreSQL commands.

### 4. Configure Environment Variables

Create a .env file in the project directory.

Configure the environment variables required by the
application for:

- PostgreSQL database connection
- Session secret
- Email service credentials
- Password reset configuration

The current application uses port 3000.

Database credentials, email credentials, and session
secrets should not be committed to GitHub.

### 5. Configure SMTP Email Functionality

The application uses Nodemailer to send email messages.

Gmail SMTP was successfully configured and tested
on December 2, 2026.

To configure Gmail SMTP:

1. Select a Gmail account for application testing.
2. Enable Google 2-Step Verification.
3. Generate a Google App Password.
4. Add the email configuration to the existing .env file.

Google App Password configuration:

    https://myaccount.google.com/apppasswords

Add the following environment variables:

    EMAIL_HOST=smtp.gmail.com
    EMAIL_PORT=587
    EMAIL_USER=your-email@gmail.com
    EMAIL_PASS=your-google-app-password
    EMAIL_FROM=your-email@gmail.com
    EMAIL_TO=your-email@gmail.com

Replace the example values with the appropriate local
email account and generated app password.

The EMAIL_TO variable identifies the email address
that receives customer contact messages.

The EMAIL_FROM variable identifies the sender address.

Do not use the regular Google account password in place
of the generated app password.

Do not remove existing database or session configuration
when adding the email environment variables.

The .env file and all real credentials must remain
outside version control.

Restart the Node.js application after updating the
environment variables.

### 6. Start the Application

    npm start

Alternatively:

    node app.js

Open the application in a web browser:

    http://localhost:3000

After pulling application changes, stop any previously
running Node.js server and restart the application.

This ensures that the updated backend code and frontend
templates are running together.

### 7. Verify the Database Connection

Open:

    http://localhost:3000/db/health

The database health endpoint provides information
about the application's PostgreSQL connection.

### 8. Check the Current Login Session

Open:

    http://localhost:3000/api/me

When a user is logged in, this endpoint returns
the current user's session information.

When no user is logged in, the endpoint returns
a loggedIn value of false.

## Application Workflow

### Guest Repair Request

1. The guest opens the Request Repair page.
2. The guest enters contact and vehicle information.
3. The guest selects the requested repair service.
4. The guest selects a preferred drop-off date and time.
5. The guest submits the repair request.
6. The repair request is stored in PostgreSQL.
7. The guest receives an on-screen repair confirmation.
8. The administrator can view the submitted repair request.

Guest submissions remain separate from registered
customer accounts.

### Homepage Service Selection

1. The visitor opens the homepage.
2. The visitor selects an automotive service card.
3. The application opens the Request Repair page.
4. The corresponding repair service is automatically selected.
5. The visitor completes the remaining form fields.
6. The visitor submits the repair request.

### Registered Customer Repair Request

1. The customer creates an account or logs in.
2. The customer opens the Request Repair page.
3. The customer enters contact and vehicle information.
4. The customer selects the requested repair service.
5. The customer selects a preferred drop-off date and time.
6. The customer submits the repair request.
7. The repair request is stored in PostgreSQL.
8. The customer receives an on-screen repair confirmation.
9. The submitted request becomes available in My Requests.

### Contact Form Communication

1. The visitor opens the Contact page.
2. The visitor enters a name, email address, and message.
3. The visitor submits the contact form.
4. The backend validates the submitted information.
5. Nodemailer sends the message to the configured shop email.
6. The application sends a confirmation email to the visitor.
7. The website displays the appropriate success notification.

If email delivery fails, the application displays
an error message.

### Administrator Job Assignment

1. The administrator logs in.
2. The administrator views submitted repair requests.
3. The administrator selects a repair request.
4. The administrator assigns the repair to a mechanic.
5. The assignment is stored in the database.
6. The assigned repair becomes available to the mechanic.

### Administrator Account Management

1. The administrator logs in.
2. The administrator opens the account management section.
3. The administrator selects the appropriate account type.
4. The administrator enters the required account information.
5. The administrator creates the account.
6. The new account appears in the account management table.
7. The administrator can select an account for removal.
8. The administrator confirms the removal.
9. The account management table reflects the changes.

### Mechanic Repair Management

1. The mechanic logs in.
2. The mechanic views available or assigned repair jobs.
3. The mechanic selects a repair job.
4. The mechanic updates the repair status.
5. The updated status is stored in PostgreSQL.
6. The registered customer can view the updated repair
   status through My Requests.

## Email Functionality

The application uses Nodemailer to support email
communication.

The email service module is located at:

    utils/emailService.js

The email service uses environment variables to
configure the SMTP connection and authentication.

The application supports:

- Customer contact message delivery
- Customer contact confirmation emails
- Password reset email functionality

### SMTP Configuration and Verification

Date: December 2, 2026

Initial contact form testing identified an email
delivery failure.

Environment configuration testing confirmed that
the required SMTP variables were not configured
in the local .env file.

Gmail SMTP was configured using:

- SMTP host: smtp.gmail.com
- SMTP port: 587
- TLS encryption
- Google App Password authentication
- Configured sender and recipient email addresses

The existing email service implementation was preserved.

No permanent changes to the backend email service
module were required.

### Contact Form Testing Results

| Test Scenario                 | Result                     |
| ----------------------------- | -------------------------- |
| SMTP authentication           | Passed                     |
| Contact form submission       | Passed                     |
| Email delivery to shop inbox  | Passed                     |
| Website success notification  | Passed                     |
| Customer confirmation sending | Reported successful        |
| Customer confirmation receipt | Not independently verified |

Actual email delivery to the configured shop inbox
was confirmed through an incoming Gmail notification.

The application also displayed the following
success message:

    Your message was sent! A confirmation email is on its way.

This test confirmed that the contact form communicates
successfully with the backend email service and the
configured SMTP provider.

Repair request confirmation emails are separate from
contact confirmation emails and are not included in
the verified email functionality.

## Password Reset

The application supports password reset functionality.

Users can access the password reset interface from
the login page.

The password reset module is located at:

    utils/passwordReset.js

The SMTP service has been successfully configured
for local email communication.

However, the complete password reset workflow,
including reset email receipt, token validation,
and successful password replacement, has not
received final verification.

Status: Pending final functional verification.

## Photo Upload Functionality

The repair request form supports optional vehicle
photo selection.

The backend uses Multer to process uploaded files.

The maximum permitted upload size is 5 MB.

The current implementation supports file processing
and generation of a photo path associated with a
repair request.

Permanent storage and retrieval of uploaded photos
have not been fully implemented and verified.

Status: Partial implementation.

## Testing

Application testing was performed on November 29,
November 30, and December 2, 2026.

The testing process included:

- Manual integration testing
- Automated integration testing
- Regression testing
- Administrator account management testing
- Guest repair submission testing
- Repeated guest submission testing
- Database migration verification
- Homepage service navigation testing
- Automatic service selection testing
- SMTP configuration testing
- Contact form testing
- Email delivery testing
- Concurrency testing
- Access restriction testing
- CSS availability testing
- Browser performance testing

Automated tests were executed at multiple stages
of development and integration.

Manual functional testing was used to verify
additional features not covered by the current
automated test suites.

## Manual Integration Testing

### November 29, 2026

The complete repair workflow was tested across the
customer, administrator, and mechanic interfaces.

The following workflow was successfully completed:

1. A customer logged into the application.
2. The customer submitted a new vehicle repair request.
3. The repair request was stored in PostgreSQL.
4. The administrator viewed the submitted repair request.
5. The administrator assigned the request to a mechanic.
6. The mechanic viewed the assigned repair job.
7. The mechanic updated the repair status to Completed.
8. The customer opened the My Requests page.
9. The completed repair status was displayed correctly.

Result: Passed.

This test confirmed that the customer, administrator,
and mechanic interfaces communicate successfully with
the backend and the shared PostgreSQL database.

The mechanic job functionality was also verified by
the backend developer on November 29, 2026.

### November 30, 2026

Additional manual integration and regression testing
was performed after pulling the latest administrator
account management changes from GitHub.

The following functionality was verified:

| Test Scenario                   | Result |
| ------------------------------- | ------ |
| Administrator login             | Passed |
| Administrator dashboard loading | Passed |
| Mechanic account creation       | Passed |
| Mechanic account removal        | Passed |
| Customer account management     | Passed |
| Administrator repair assignment | Passed |
| Mechanic dashboard              | Passed |
| Assigned repair job visibility  | Passed |
| Mechanic repair status updates  | Passed |

Temporary accounts were used to verify account creation
and removal.

The existing administrator job assignment and mechanic
repair management functionality continued to operate
successfully after integration of the new account
management features.

No additional code changes were required to complete
these manual tests.

### December 2, 2026

Final local functional testing was performed after
synchronizing the project repository with GitHub.

The local main branch was synchronized with origin/main.

The latest available backend commit at the beginning
of testing was:

    8a3b196

Commit message:

    Added creation of users through admin panel

The application was started locally using:

    node app.js

All three automated integration test suites passed
before additional frontend and configuration
improvements were performed.

Manual testing identified the following issues:

- Homepage service cards did not provide navigation
- Guest repair submissions failed due to missing
  database schema updates
- Repeated guest submissions encountered an outdated
  email uniqueness constraint
- Contact form email delivery failed because the
  local SMTP configuration was missing

The identified issues were addressed through:

- Interactive service card navigation
- Automatic repair service selection
- PostgreSQL schema compatibility updates
- Execution of the official guest repair migration
- Gmail SMTP configuration
- Application restart and manual functional retesting

The following results were recorded:

| Test Scenario                        | Result |
| ------------------------------------ | ------ |
| Homepage service card navigation     | Passed |
| Automatic repair service selection   | Passed |
| Guest repair form access             | Passed |
| Guest repair submission              | Passed |
| Repeated guest email submission      | Passed |
| Initial guest request in admin panel | Passed |
| Repair confirmation page             | Passed |
| Database migration compatibility     | Passed |
| SMTP authentication                  | Passed |
| Contact form submission              | Passed |
| Email delivery to shop inbox         | Passed |
| Contact form success notification    | Passed |

The original backend guest submission and email
implementations were preserved.

The frontend improvements were completed in:

    views/index.ejs
    views/request.ejs

The database and SMTP configuration changes were
applied to the local development environment.

## Automated Testing

Jest and Supertest were used to perform automated
application testing.

The automated tests are located in:

    tests/integration/access.test.js
    tests/integration/concurrency.test.js
    tests/integration/routes.test.js

The automated tests cover website routes, concurrent
requests, access restrictions, and CSS availability.

### Initial Automated Test Results

Date: November 29, 2026

| Measurement        | Result        |
| ------------------ | ------------- |
| Test suites passed | 3             |
| Test suites failed | 0             |
| Tests passed       | 12            |
| Tests failed       | 0             |
| Total tests        | 12            |
| Execution time     | 1.174 seconds |
| Success rate       | 100%          |

All automated tests passed successfully.

### Post-Integration Automated Test Results

Date: November 29, 2026

The automated tests were executed again after pulling
the latest backend changes, including the guest repair
request implementation.

| Measurement        | Result        |
| ------------------ | ------------- |
| Test suites passed | 3             |
| Test suites failed | 0             |
| Tests passed       | 12            |
| Tests failed       | 0             |
| Total tests        | 12            |
| Snapshots          | 0             |
| Execution time     | 0.973 seconds |
| Success rate       | 100%          |

### Account Management Integration Test Results

Date: November 30, 2026

The automated tests were executed again after pulling
the latest administrator account management changes
from GitHub.

The following files were updated in the pulled changes:

    README.md
    app.js
    utils/adminAccountRoutes.js
    views/admin.ejs

| Measurement        | Result        |
| ------------------ | ------------- |
| Test suites passed | 3             |
| Test suites failed | 0             |
| Tests passed       | 12            |
| Tests failed       | 0             |
| Total tests        | 12            |
| Snapshots          | 0             |
| Execution time     | 4.101 seconds |
| Success rate       | 100%          |

All three automated test suites passed successfully
after integration of the administrator account
management changes.

The new account management functionality was verified
separately through manual functional testing.

### Latest Automated Test Results

Date: December 2, 2026

Automated regression testing was performed after
synchronizing the local repository with GitHub.

The application server was started before executing
the automated integration tests.

The following test suites passed:

    PASS tests/integration/concurrency.test.js
    PASS tests/integration/access.test.js
    PASS tests/integration/routes.test.js

| Measurement        | Result        |
| ------------------ | ------------- |
| Test suites passed | 3             |
| Test suites failed | 0             |
| Tests passed       | 12            |
| Tests failed       | 0             |
| Total tests        | 12            |
| Snapshots          | 0             |
| Execution time     | 1.448 seconds |
| Success rate       | 100%          |

The recorded terminal output was:

    Test Suites: 3 passed, 3 total
    Tests:       12 passed, 12 total
    Snapshots:   0 total
    Time:        1.448 s

All three automated integration test suites passed.

These results were recorded before the additional
frontend, database, and SMTP improvements completed
later on December 2.

The subsequent improvements were verified through
manual functional testing.

A final automated regression run after these
improvements remains to be recorded.

### Automated Testing History

| Date              | Testing Stage                  | Passed | Failed | Execution Time |
| ----------------- | ------------------------------ | ------ | ------ | -------------- |
| November 29, 2026 | Initial automated testing      | 12/12  | 0      | 1.174 s        |
| November 29, 2026 | Backend integration            | 12/12  | 0      | 0.973 s        |
| November 30, 2026 | Account management integration | 12/12  | 0      | 4.101 s        |
| December 2, 2026  | Repository regression testing  | 12/12  | 0      | 1.448 s        |

All four recorded successful application testing
sessions achieved a 100% success rate.

Execution times represent individual local testing
sessions and should not be interpreted as a controlled
performance benchmark.

### Results by Test Category

| Test Category               | Passed | Failed |
| --------------------------- | ------ | ------ |
| Website Routes              | 7      | 0      |
| Concurrency                 | 2      | 0      |
| Access Restrictions and CSS | 3      | 0      |
| Total                       | 12     | 0      |

The automated test files and testing dependencies
were successfully committed and pushed to GitHub.

Commit:

    29e2550

Commit message:

    Add automated application tests

## Running Automated Tests

Install the required dependencies:

    npm install

Start the application in the first terminal:

    node app.js

Keep the application server running.

Open a second terminal in the project directory.

Run all automated test suites:

    npm test

Alternatively:

    npx jest

Jest displays the number of passed and failed tests,
test suites, and total execution time.

The existing automated integration tests communicate
with the running application on localhost port 3000.

Running the tests without starting the application
can produce ECONNREFUSED connection errors.

### Running Individual Test Suites

Website route tests:

    npx jest tests/integration/routes.test.js

Concurrency tests:

    npx jest tests/integration/concurrency.test.js

Access restriction and CSS tests:

    npx jest tests/integration/access.test.js

## Website Route Testing

Website route testing was performed to verify that
application routes respond successfully.

Seven automated route tests were executed.

Results:

- Tests passed: 7 out of 7
- Tests failed: 0

All website route tests passed successfully.

## Concurrency Testing

Concurrency testing was performed to evaluate how the
application handles multiple requests during the same
period of time.

Two automated concurrency tests were executed.

Results:

- Tests passed: 2 out of 2
- Tests failed: 0

The application successfully handled the concurrent
requests included in the automated test scenarios.

## Access Restriction and CSS Testing

Access restriction testing was performed to verify
protected application functionality.

Testing also included verification that the
application's CSS resources were accessible.

Results:

- Tests passed: 3 out of 3
- Tests failed: 0

All tests in the combined access restriction and
CSS test suite passed successfully.

## Unit Testing

The current automated testing implementation focuses
on application routes, integration behavior, concurrent
requests, access restrictions, and CSS availability.

Although Jest supports unit testing, the current three
test suites are located in the integration test directory.

Separate isolated unit tests for individual application
functions are not included in the verified test results.

Additional isolated unit testing may be considered
in future development.

## Browser Performance Testing

Browser performance testing was performed using the
Network tab in Google Chrome Developer Tools on
November 29, 2026.

The following loading times were recorded directly
from the browser during local application testing.

| Application Page   | Recorded Loading Time   |
| ------------------ | ----------------------- |
| Home               | 1,180 ms (1.18 seconds) |
| Services           | 154 ms (0.154 seconds)  |
| Contact            | 100 ms (0.100 seconds)  |
| Mechanic Dashboard | 56 ms (0.056 seconds)   |
| Request Repair     | 69 ms (0.069 seconds)   |
| My Requests        | 57 ms (0.057 seconds)   |

The homepage had the longest recorded loading time
at 1.18 seconds.

All other tested pages recorded loading times below
200 milliseconds.

The Mechanic Dashboard had the shortest recorded
loading time at 56 milliseconds.

These measurements demonstrate that the tested
application pages loaded successfully and responded
quickly in the local development environment.

The recorded values represent browser measurements
from the November 29 testing session.

Loading times may vary depending on the device,
network connection, browser cache, and deployment
environment.

Automated test execution times and browser page
loading times represent different measurements
and are documented separately.

## Testing Summary

Last updated: December 2, 2026

| Testing Category                      | Status                          |
| ------------------------------------- | ------------------------------- |
| Customer Repair Request               | Passed                          |
| Administrator Login                   | Passed                          |
| Administrator Dashboard               | Passed                          |
| Administrator Account Management      | Passed                          |
| Mechanic Account Creation and Removal | Passed                          |
| Customer Account Management           | Passed                          |
| Administrator Job Assignment          | Passed                          |
| Mechanic Dashboard                    | Passed                          |
| Mechanic Repair Status Update         | Passed                          |
| Customer Repair Status Retrieval      | Passed                          |
| Database Integration                  | Passed                          |
| Website Route Testing                 | 7/7 Passed                      |
| Concurrency Testing                   | 2/2 Passed                      |
| Access Restrictions and CSS           | 3/3 Passed                      |
| Latest Automated Testing              | 12/12 Passed                    |
| Latest Automated Execution Time       | 1.448 seconds                   |
| Final Post-Change Regression Run      | Pending                         |
| Browser Performance Testing           | Completed                       |
| Homepage Service Card Navigation      | Passed                          |
| Automatic Service Selection           | Passed                          |
| Guest Repair Implementation           | Completed                       |
| Guest Database Migration              | Completed Locally               |
| Guest Repair Local Verification       | Passed                          |
| Repeated Guest Email Submission       | Passed                          |
| Repair Confirmation Page              | Passed                          |
| SMTP Configuration                    | Completed Locally               |
| Contact Form Submission               | Passed                          |
| Contact Email Delivery                | Passed                          |
| Contact Confirmation Email Sending    | Reported Successful             |
| Contact Confirmation Email Receipt    | Not Independently Verified      |
| Repair Confirmation Email             | Not Implemented in Repair Route |
| Preferred Mechanic Selection          | Not Implemented                 |
| Permanent Photo Storage and Retrieval | Partial Implementation          |
| Password Reset Testing                | Pending Verification            |
| Separate Isolated Unit Testing        | Not Included                    |
| Final Responsive Layout Review        | Pending Review                  |

The core repair management workflow was successfully
tested across all three registered application roles.

Administrator account management functionality was
successfully verified through manual testing.

Guest repair functionality was successfully verified
after applying the required database migration.

Repeated guest submissions using the same email
address were successfully completed.

Homepage service card navigation and automatic
service selection were successfully verified.

Actual contact email delivery was confirmed after
configuring Gmail SMTP.

All 12 automated tests passed during the latest
recorded automated regression testing session.

## Security

The application includes the following security features:

- Password hashing using bcrypt
- Session-based authentication
- Role-based authorization
- Protected application routes
- HTTP-only session cookies
- Environment variables for sensitive credentials
- File upload size restrictions
- Parameterized database queries
- Unique email enforcement for registered accounts
- Separation of guest and registered customer records
- Restricted administrator account management
- Account removal confirmation
- Input validation for application forms
- SMTP authentication using an app-specific password
- TLS email communication

Real database credentials, email credentials, app
passwords, and session secrets must not be committed
to the repository.

The official guest database migration preserves unique
email enforcement for registered customer accounts
while allowing repeated guest submissions.

Additional security testing and production-level
security improvements may be considered in future
development.

## Remaining Work

The main application functionality has been implemented
and successfully tested.

The project is currently focused on final documentation,
verification, and presentation preparation.

Remaining verification and development items include:

- Record a final automated regression test after the
  December 2 frontend and configuration improvements
- Independently verify customer contact confirmation
  email receipt
- Complete final password reset functionality testing
- Complete permanent storage and retrieval of uploaded
  vehicle photos
- Review repair request confirmation email functionality
- Review preferred mechanic selection functionality
- Complete final responsive layout review
- Complete final review of application documentation
- Complete final review of the Software Requirements
  Specification
- Prepare the final project presentation and demonstration

Guest repair submission, administrator account
management, homepage service card navigation, and
contact email delivery are no longer listed as
unfinished development tasks.

## Current Project Status

As of December 2, 2026, the core application is
functional.

The customer, administrator, and mechanic interfaces
are connected to the backend and PostgreSQL database.

The complete registered customer repair workflow,
from repair request submission to mechanic completion
and customer status tracking, has been successfully
demonstrated.

Guest repair request functionality has been implemented
and locally verified.

The official database migration has been applied
to support guest repair submissions without login.

Repeated guest repair submissions using the same
email address were successfully tested.

Administrator account management has been implemented
and manually verified, including mechanic and customer
account management.

Existing repair assignment and mechanic repair status
functionality continued to operate successfully during
the recorded integration testing sessions.

Homepage service cards now provide direct navigation
to the repair request form with automatic service
selection.

Gmail SMTP has been configured successfully in the
local development environment.

The contact form has been tested successfully, and
actual email delivery to the configured recipient
was confirmed.

The latest recorded automated test results are:

- Test suites passed: 3 out of 3
- Tests passed: 12 out of 12
- Tests failed: 0
- Execution time: 1.448 seconds
- Success rate: 100%

Browser performance testing was completed on
November 29, 2026, using Google Chrome Developer Tools,
with recorded page loading times ranging from
56 milliseconds to 1.18 seconds.

The automated tests and testing dependencies have
been successfully pushed to GitHub.

The project is currently in its final documentation,
presentation preparation, and demonstration stage.

## Future Improvements

Possible future improvements include:

- Additional isolated unit tests
- Expanded automated integration testing
- Automated administrator account management tests
- Automated guest repair submission tests
- Automated contact form tests
- Expanded security testing
- Improved permanent photo storage management
- Improved password reset verification
- Preferred mechanic selection
- Automated repair confirmation emails
- Extended administrator management features
- Extended repair history functionality
- Additional customer notifications
- Improved form error handling
- Improved responsive layout testing
- Production deployment
- Expanded performance testing in a production
  environment

## Academic Purpose

This application was developed as a team project
for CSC 330 - Software Design & Development at
Southern Connecticut State University.

The project demonstrates frontend development,
backend development, relational database design,
database migration, authentication, role-based
authorization, user account management, software
integration, SMTP email communication, automated
testing, regression testing, concurrency testing,
manual functional testing, and browser performance
evaluation.
