<div align="center">

# Auto Repair Service

### Full-Stack Automotive Service Management System

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black)

Southern Connecticut State University  
CSC 330 · Software Design and Development · Fall 2026

</div>

---

## Overview

A full-stack web application designed to manage automotive repair services, from initial customer requests through mechanic assignment and repair tracking.

The application provides dedicated interfaces for customers, mechanics, and administrators, bringing the repair workflow into a centralized system.

## Application Preview

### Homepage
![Homepage](docs/screenshots/homepage.png)

### Repair Request
![Repair Request](docs/screenshots/request-repair.png)

### Customer Dashboard
![Customer Dashboard](docs/screenshots/customer-dashboard.png)

---

## Key Features

| Customers | Mechanics | Administrators |
|---|---|---|
| Account registration | Mechanic dashboard | Administrative dashboard |
| Repair requests | Claim available jobs | Assign repair jobs |
| Vehicle information | View assigned repairs | Manage mechanics |
| Photo uploads | Update repair status | Manage service requests |
| Guest submissions | Track job progress | Manage user accounts |

## My Contributions

**Anna Williams — Frontend Development & Testing**

- Designed and implemented customer-facing interfaces using EJS, HTML, CSS, and JavaScript.
- Developed page layouts, navigation, and interactive forms.
- Refined the visual design across the application.
- Collaborated with backend and database developers to integrate application functionality.
- Contributed to application testing and technical documentation.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript, EJS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Authentication | bcrypt, Session Management |
| Testing | Jest |
| Version Control | Git, GitHub |

## Project Structure

```text
auto-repair-service/
├── database/       Database schema and SQL scripts
├── public/         Stylesheets, images and static assets
├── tests/          Automated tests
├── utils/          Application utilities
├── views/          EJS templates
├── app.js          Application entry point
└── package.json    Dependencies and scripts
```

## Getting Started

### Prerequisites

- Node.js and npm
- PostgreSQL

### Installation

```bash
git clone https://github.com/AnnaWilliams202/auto-repair-service.git
cd auto-repair-service
npm ci
```

### Database Setup

```bash
createdb shop_db
psql -d shop_db -v ON_ERROR_STOP=1 -f database/schema.sql
psql -d shop_db -v ON_ERROR_STOP=1 -f database/guest_repair_support.sql
```

Configure a local `.env` file with database credentials,
a session secret, and any required email settings.

### Run Locally

```bash
npm start
```

Open http://localhost:3000 in your browser.

## Development Team

| Contributor | Primary Responsibility |
|---|---|
| Anna Williams | Frontend Development & Testing |
| Miguel Guzman-Melendez | Backend Development |
| Esteban Reyes | Database Design & Development |

## Documentation

The complete academic project documentation includes system requirements, database design, implementation details, testing procedures, and future improvements.

[View Full Project Documentation](PROJECT_DOCUMENTATION.md)

---

<div align="center">

Developed as a collaborative software engineering project  
Southern Connecticut State University · 2026

</div>
