# Auto Repair Service Website

CSC 330 - Software Design & Development
Southern Connecticut State University

Last updated: November 29, 2026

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
and monitor mechanic workloads. Mechanics can view assigned
repairs, claim available jobs, and update repair statuses.

The application connects the customer, administrator, and
mechanic interfaces to a shared PostgreSQL database.

The core application has been implemented and successfully
tested across all three user roles.

## Development Team

- Anna Williams - Frontend development, user interface,
  application testing, and documentation
- Miguel Guzman-Melendez - Backend development, authentication,
  application logic, and email functionality
- Esteban Reyes - Database design and PostgreSQL integration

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

### Testing and Development Tools

- Jest
- Supertest
- Google Chrome Developer Tools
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
- Submit vehicle repair requests without logging in
- Provide contact and vehicle information
- Select requested repair services
- Select a preferred drop-off date and time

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
- Select a preferred drop-off date and time
- Indicate whether a repair request is urgent
- Attach a vehicle photo
- View submitted repair requests
- Track repair status through My Requests
- Request a password reset
- Log out of their account

### Administrator

Administrators can:

- Log in to the administrator interface
- View submitted repair requests
- View available mechanics
- Assign repair jobs to mechanics
- Monitor repair progress
- View mechanic workloads
- Create and remove mechanics

### Mechanic

Mechanics can:

Create and remove mechanics
- Log in to the mechanic interface
- View available repair jobs
- Claim available jobs
- View assigned repair jobs
- Update repair statuses
- Mark repairs as completed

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
- Service cards
- Consistent page styling
- Improved repair request form
- Improved login and registration forms
- Redesigned repair confirmation page
- Improved contact page
- Improved date and time selection
- Customer repair status interface
- Mechanic dashboard interface
- Administrator dashboard interface
- Role-based navigation
- Improved form alignment and spacing
- Responsive layout styling
- Consistent buttons and interface components

The frontend interfaces are connected to the backend
application and PostgreSQL database.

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
- Mechanic job management
- Repair status updates
- Customer repair status retrieval
- Email functionality
- Password reset functionality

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

## Guest Repair Requests

Guest repair request functionality was added on
November 29, 2026.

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

### Required Database Update After Pulling

1. Pull the latest code from GitHub.
2. Open pgAdmin and select the existing project database.
3. Open the Query Tool.
4. Load the following SQL file:

   database/guest_repair_support.sql

5. Execute the entire SQL script.
6. Restart the application using:

   npm start

Run this update once on each existing local database.

The script adds guest customer support without deleting
existing customer records.

Updating the application code alone does not update
the PostgreSQL database.

Guest repair functionality has been implemented.
Additional local verification requires the database
migration to be applied.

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

This update is required for guest repair functionality.

### 4. Configure Environment Variables

Create a .env file in the project directory.

Configure the environment variables required by the
application for:

- PostgreSQL database connection
- Application port
- Session secret
- Email service credentials
- Password reset configuration

Database credentials, email credentials, and session
secrets should not be committed to GitHub.

### 5. Start the Application

    npm start

Alternatively:

    node app.js

Open the application in a web browser:

    http://localhost:3000

If a different application port is configured, use
the corresponding local address.

### 6. Verify the Database Connection

Use the application's database health functionality
to verify that PostgreSQL is connected successfully.

### 7. Check the Current Login Session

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
3. The guest selects the requested repair services.
4. The guest selects a preferred drop-off date and time.
5. The guest submits the repair request.
6. The repair request is stored in PostgreSQL.
7. The guest receives a repair confirmation.

Guest submissions remain separate from registered
customer accounts.

### Registered Customer Repair Request

1. The customer creates an account or logs in.
2. The customer opens the Request Repair page.
3. The customer enters contact and vehicle information.
4. The customer selects the requested repair services.
5. The customer selects a preferred drop-off date and time.
6. The customer submits the repair request.
7. The repair request is stored in PostgreSQL.
8. The customer receives a repair confirmation.
9. The submitted request becomes available in My Requests.

### Administrator Job Assignment

1. The administrator logs in.
2. The administrator views submitted repair requests.
3. The administrator selects a repair request.
4. The administrator assigns the repair to a mechanic.
5. The assignment is stored in the database.
6. The assigned repair becomes available to the mechanic.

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

Email configuration is required to test actual
email delivery.

Email functionality includes repair-related communication
and password reset support.

Final verification of actual email delivery depends on
the configured email service and valid credentials.

## Password Reset

The application supports password reset functionality.

Users can access the password reset interface from
the login page.

Actual password reset email delivery requires valid
email service configuration.

## Testing

Testing was performed on November 29, 2026.

The testing process included:

- Manual integration testing
- Automated integration testing
- Concurrency testing
- Access restriction testing
- CSS availability testing
- Browser performance testing

Automated tests were executed before and after the
latest backend changes were integrated.

## Manual Integration Testing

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

### Final Automated Test Results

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

### Results by Test Category

| Test Category               | Passed | Failed |
| --------------------------- | ------ | ------ |
| Website Routes              | 7      | 0      |
| Concurrency                 | 2      | 0      |
| Access Restrictions and CSS | 3      | 0      |
| Total                       | 12     | 0      |

All three automated test suites passed successfully
after integration of the latest backend changes.

The final automated test results were:

    Test Suites: 3 passed, 3 total
    Tests:       12 passed, 12 total
    Snapshots:   0 total
    Time:        0.973 s

The automated test files and testing dependencies
were successfully committed and pushed to GitHub.

Commit: 29e2550

Commit message: Add automated application tests

## Running Automated Tests

Install the required dependencies:

    npm install

Run all automated test suites:

    npx jest

Jest displays the number of passed and failed tests,
test suites, and total execution time.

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

## Browser Performance Testing

Browser performance testing was performed using the
Network tab in Google Chrome Developer Tools on
November 29, 2026.

The following loading times were recorded directly
from the browser during local application testing.

| Application Page   | Recorded Loading Time   |
| ------------------ | ----------------------- |
| Home               | 1,180 ms (1.18 seconds) |
| Services           | 154 ms                  |
| Contact            | 100 ms                  |
| Mechanic Dashboard | 56 ms                   |
| Request Repair     | 69 ms                   |
| My Requests        | 57 ms                   |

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
from the testing session.

Loading times may vary depending on the device,
network connection, browser cache, and deployment
environment.

## Testing Summary

| Testing Category                 | Status                  |
| -------------------------------- | ----------------------- |
| Customer Repair Request          | Passed                  |
| Administrator Job Assignment     | Passed                  |
| Mechanic Repair Status Update    | Passed                  |
| Customer Repair Status Retrieval | Passed                  |
| Database Integration             | Passed                  |
| Website Route Testing            | 7/7 Passed              |
| Concurrency Testing              | 2/2 Passed              |
| Access Restrictions and CSS      | 3/3 Passed              |
| Automated Testing                | 12/12 Passed            |
| Final Automated Execution Time   | 0.973 seconds           |
| Browser Performance Testing      | Completed               |
| Guest Repair Implementation      | Completed               |
| Guest Repair Local Verification  | Pending Database Update |
| Separate Isolated Unit Testing   | Not Included            |
| Final Contact Email Testing      | Pending Verification    |
| Final Password Reset Testing     | Pending Verification    |
| Final Responsive Layout Review   | Pending Review          |

The core repair management workflow was successfully
tested across all three registered application roles.

All 12 automated tests passed after integration of
the latest backend changes.

## Security

The application includes the following security features:

- Password hashing using bcrypt
- Session-based authentication
- Role-based authorization
- Protected application routes
- Environment variables for sensitive credentials
- File upload size restrictions
- Parameterized database queries
- Unique email enforcement for registered accounts
- Separation of guest and registered customer records

Additional security testing and production-level
security improvements may be considered in future
development.

## Remaining Work

The main application functionality has been implemented
and successfully tested.

The remaining items include final verification,
documentation, and presentation preparation.

- Apply the guest repair database update to existing
  local development databases
- Complete local verification of guest repair submissions
- Complete final contact email functionality testing
- Complete final password reset functionality testing
- Review permanent storage and retrieval of uploaded
  vehicle photos
- Review additional administrator account management
  functionality
- Complete final responsive layout review
- Complete final review of application documentation
- Update the Software Requirements Specification
  to reflect the implemented functionality
- Prepare the final project presentation and demonstration

Guest repair request implementation is no longer
listed as an unfinished development task.

## Current Project Status

As of November 29, 2026, the core application is
functional.

The customer, administrator, and mechanic interfaces
are connected to the backend and PostgreSQL database.

The complete repair workflow, from customer request
submission to mechanic completion and customer status
tracking, has been successfully demonstrated.

Guest repair request functionality has been added
to allow repair submissions without authentication.

All 12 automated tests across three test suites
passed successfully after the latest backend changes
were integrated.

The final automated test execution time was
0.973 seconds, with a 100% success rate.

Browser performance testing was completed using
Google Chrome Developer Tools, with recorded page
loading times ranging from 56 milliseconds to
1.18 seconds.

The automated tests and testing dependencies have
been successfully pushed to GitHub.

The project is currently in its final verification,
documentation, and presentation preparation stage.

## Future Improvements

Possible future improvements include:

- Additional isolated unit tests
- Expanded automated integration testing
- Expanded security testing
- Improved photo storage management
- Additional administrator management features
- Extended repair history functionality
- Additional customer notifications
- Production deployment
- Expanded performance testing in a production
  environment

## Academic Purpose

This application was developed as a team project
for CSC 330 - Software Design & Development at
Southern Connecticut State University.

The project demonstrates frontend development,
backend development, relational database design,
authentication, role-based authorization, software
integration, automated testing, concurrency testing,
and browser performance evaluation.
