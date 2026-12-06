# FinCore
### Digital Wallet, Ledger & Payment Processing Platform

A full-stack fintech application demonstrating digital wallet management, secure customer authentication, ledger-based transactions, simulated payment processing, and financial operations.

**Live Application:** https://finecore-tau.vercel.app  
**Backend API:** https://fincore-backend-95ij.onrender.com  
**GitHub Repository:** https://github.com/arnav-1208/-finecore

---

## 1. Project Overview

FinCore is a full-stack digital finance platform developed to simulate essential operations of a modern digital wallet and payment processing system.

The application provides a centralized platform for customers to register, authenticate securely, manage financial accounts, maintain beneficiaries, initiate simulated fund transfers, review transaction histories and statements, and raise transaction disputes.

The platform also includes an operations interface for staff-oriented financial activity review and dispute management.

FinCore is designed using a modular architecture that separates frontend presentation, backend business logic, database operations, and analytics functionality.

**Project Type:** Full-Stack Fintech Application  
**Application Domain:** Digital Wallet and Financial Management  
**Database:** PostgreSQL  
**Backend:** Node.js and Express.js  
**Frontend:** Next.js and React  
**Analytics Service:** Python and FastAPI  
**Application Scope:** Educational Financial Simulation

**Important:** FinCore uses simulated funds. It is not connected to real banking systems or payment settlement networks.

---

## 2. Key Features

### Customer Management & Authentication
- Customer registration and login.
- Secure password hashing.
- Database-backed session management.
- Logout and session invalidation.
- Protected application routes.
- Customer-specific data access.
- Server-side authorization.

### Digital Wallet & Account Management
- Customer wallet/account information.
- Wallet balance visibility.
- Customer-linked account records.
- Financial account information management.
- Database-backed account records.

### Beneficiary Management
- Add and view beneficiary records.
- Maintain beneficiary information.
- Associate beneficiary records with the relevant customer.
- Customer-specific beneficiary management.

### Fund Transfer Management
- Simulated customer-to-customer fund transfers.
- Transfer amount validation.
- Balance validation before processing.
- Insufficient-funds handling.
- Debit and credit ledger entries.
- Database-backed transfer records.
- Transaction status management.

### Transaction & Ledger Management
- Transaction history.
- Transaction record persistence.
- Ledger-based financial record tracking.
- Debit and credit entry management.
- Account balance updates through database logic.
- Financial transaction references and timestamps.

### Dispute Management
- Raise transaction-related disputes.
- View dispute records.
- Store dispute information.
- Customer-specific dispute records.
- Operations-oriented dispute investigation support.

### Financial Statements
- Access customer financial statement information.
- Review transaction-related financial records.
- View relevant financial activity.

### Operations Interface
- Staff-oriented operations interface.
- Financial activity review.
- Dispute investigation support.
- Administrative financial information management.

### Analytics Service
- Separate Python-based analytics service.
- Analytics-related backend operations.
- Modular service architecture for financial data processing.

---

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Next.js, TypeScript |
| Styling | Tailwind CSS, CSS |
| Backend | Node.js, Express.js, TypeScript |
| Analytics Service | Python, FastAPI |
| Database | PostgreSQL |
| Database Driver | Node.js `pg` |
| Authentication | Password Hashing, Database-Backed Sessions |
| API Architecture | REST APIs |
| Containerization | Docker, Docker Compose |
| Version Control | Git, GitHub |
| CI/CD | GitHub Actions |
| Frontend Deployment | Vercel |
| Backend Hosting | Render |

---

## 4. System Architecture

FinCore follows a modular, layered application architecture.

```text
                  CUSTOMER / STAFF
                         |
                         v
                  NEXT.JS FRONTEND
                  React + TypeScript
                         |
                         v
                  EXPRESS BACKEND
                 REST API + Business Logic
                         |
                         v
                 AUTHENTICATION LAYER
                  Session Management
                         |
                         v
                    POSTGRESQL
              Customer / Wallet / Account
               Transfer / Ledger Records
                  Dispute Information
                         |
                         v
               DATABASE FUNCTIONS
                   AND TRIGGERS

              PYTHON FASTAPI SERVICE
                  Analytics Layer
```

### Architecture Responsibilities

**Frontend**
- Provides customer-facing and operations interfaces.
- Handles navigation, forms, and user interactions.
- Communicates with the backend through REST API requests.
- Displays wallet and financial information.
- Provides responsive application pages.

**Backend**
- Processes application requests.
- Handles customer authentication and authorization.
- Validates financial operations.
- Performs customer-scoped database queries.
- Coordinates transfer and ledger operations.
- Manages application business logic.

**Database**
- Stores customer and financial records.
- Maintains wallet/account and transaction information.
- Supports relational integrity.
- Uses database functions and triggers for relevant balance updates.

**Analytics Service**
- Maintains a separate Python-based service.
- Provides an independent layer for analytics-related operations.

---

## 5. Database Design

FinCore uses PostgreSQL as its relational database.

The database supports customer management, account management, wallet operations, financial transactions, and dispute records.

### Key Database Entities

- Customers
- Sessions
- Accounts
- Ledger Transactions
- Ledger Entries
- Beneficiaries
- Transfers
- Disputes

### Database Concepts Applied

- Relational database design.
- Primary and foreign key relationships.
- Data integrity constraints.
- Database migrations.
- SQL queries and transactions.
- Database functions and triggers.
- Customer-linked financial records.

### Ledger-Based Transaction Processing

FinCore uses ledger entries to record relevant debit and credit operations.

For a simulated transfer, the application follows this general workflow:

1. Validate the customer and destination account.
2. Verify the available balance.
3. Process the debit and credit operations.
4. Record the corresponding ledger entries.
5. Update the relevant account balances.
6. Persist the transfer record.

The relevant database operations use transactional processing to maintain financial record consistency.

---

## 6. Security & Data Isolation

Security and customer data separation are important aspects of FinCore.

Implemented mechanisms include:

- Password hashing using scrypt.
- Database-backed authentication sessions.
- Session invalidation on logout.
- Protected API operations.
- Server-side customer authorization.
- Customer-scoped database queries.
- Validation of transfer ownership and account access.

Customer data isolation is an important part of the application architecture. Financial records are associated with the relevant customer, and protected operations use server-side authorization.

**Security Notice:** FinCore is an educational simulation and is not designed or certified for production banking or real-money payment processing.

---

## 7. API & Backend

The Express backend exposes REST API operations for the application's financial and customer management functionality.

### Backend Responsibilities

- Customer registration.
- Login and logout.
- Authentication and session verification.
- Wallet/account retrieval.
- Beneficiary management.
- Fund transfer operations.
- Transaction record management.
- Dispute management.
- Statement-related operations.
- Operations-related functionality.

### Backend Health Check

The backend provides a health endpoint:

```http
GET /api/health
```

**Production Health Endpoint:**

https://fincore-backend-95ij.onrender.com/api/health

The health response provides backend service status and database connectivity information.

---

## 8. Project Structure

The project follows a modular folder structure.

```text
FinCore/
|
|-- frontend/
|   |-- src/
|   |   |-- app/
|   |   |-- components/
|   |   |-- lib/
|   |-- package.json
|
|-- backend/
|   |-- src/
|   |-- package.json
|   |-- .env.example
|
|-- analytics/
|   |-- src/
|
|-- database/
|   |-- migrations/
|   |-- seed/
|
|-- infrastructure/
|   |-- docker/
|
|-- docs/
|
|-- tests/
|
|-- README.md
```

*The structure above summarizes the main project areas. Refer to the repository for the complete file structure.*

---

## 9. Installation & Setup

### Prerequisites

Install the following tools before running the application:

- Node.js and npm.
- Python.
- Docker Desktop with Docker Compose.
- Git.
- PostgreSQL-compatible Docker environment.

### Step 1 — Clone the Repository

```bash
git clone https://github.com/arnav-1208/-finecore.git
```

Navigate to the project directory:

```bash
cd -finecore
```

Open the actual cloned project directory containing the frontend, backend, database, and analytics folders.

### Step 2 — Start PostgreSQL

From the directory containing the configured Docker Compose file, start the database service:

```bash
docker compose -p fincore up -d db
```

The FinCore database configuration uses host port `5433` to avoid conflicts with unrelated starter services.

### Step 3 — Configure Backend Environment

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Use the existing `.env.example` file as the reference for required environment variables.

Create and configure a local `.env` file with the appropriate database connection settings and application configuration.

**Never commit actual credentials, passwords, database secrets, or API keys to GitHub.**

### Step 4 — Start the Backend

Run the backend using the startup script configured in the backend `package.json`:

```bash
npm start
```

Verify backend health using the configured local backend address:

```text
http://localhost:3001/api/health
```

### Step 5 — Start the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local frontend address shown in the terminal.

### Step 6 — Analytics Service

The analytics component is maintained separately under the `analytics/` directory.

Refer to its existing service configuration and documentation for the Python environment, dependencies, and startup command.

---

## 10. Testing & Verification

The project has undergone functional and technical verification.

| Test Area | Verification |
|---|---|
| PostgreSQL connection | Successful |
| Database migrations | Successful |
| Backend database read/write | Successful |
| Customer registration | Successful |
| Customer login | Successful |
| Invalid login handling | Verified |
| Logout and session invalidation | Verified |
| Customer data isolation | Verified |
| Wallet/account retrieval | Verified |
| Beneficiary operations | Verified |
| Fund transfers | Successful |
| Insufficient-funds validation | Verified |
| Ledger balance updates | Verified |
| Transaction records | Verified |
| Dispute persistence | Verified |
| Statement-related persistence | Verified |
| Frontend production build | Successful |
| Frontend lint | Successful |
| Backend TypeScript compilation | Successful |
| Page availability | Verified |

### Build and Validation Commands

Frontend production build:

```bash
npm run build
```

Frontend lint:

```bash
npm run lint
```

Backend TypeScript compilation:

```bash
npx tsc
```

These commands should be executed from their respective project directories.

---

## 11. User Interface

FinCore provides a responsive web interface with a light pastel visual theme.

The interface includes:

- Public landing page.
- Customer registration and login.
- Customer dashboard.
- Wallet management.
- Account management.
- Beneficiary management.
- Fund transfers.
- Transaction history.
- Financial statements.
- Dispute management.
- Operations interface.

The visual design uses soft blue, lavender, mint, peach, and other pastel colors with dark readable text.

---

## 12. Engineering Concepts Demonstrated

This project demonstrates the practical application of:

- Full-stack application development.
- Frontend component-based architecture.
- REST API design and integration.
- TypeScript application development.
- Backend business logic.
- PostgreSQL relational database design.
- SQL migrations and database triggers.
- Database transactions and ledger-based accounting concepts.
- Authentication and session management.
- Server-side authorization.
- Customer data isolation.
- Input validation and error handling.
- Docker-based database setup.
- Git and GitHub version control.
- Application deployment.
- Technical documentation.

---

## 13. Deployment

FinCore uses cloud hosting services for its frontend and backend application.

### Frontend Deployment

**Platform:** Vercel

Live Application:

https://finecore-tau.vercel.app

### Backend Deployment

**Platform:** Render

Backend Service:

https://fincore-backend-95ij.onrender.com

Health Endpoint:

https://fincore-backend-95ij.onrender.com/api/health

### Database

**Database:** PostgreSQL

The backend connects to the configured PostgreSQL database for customer, wallet, transaction, ledger, and dispute information.

### Source Code

GitHub Repository:

https://github.com/arnav-1208/-finecore

---

## 14. Project Scope & Completion

The project was developed according to the agreed assessment scope.

| Scope | Status |
|---|---|
| Handbook Sections 1–8 | Completed |
| Handbook Sections 9–15 | Not implemented in this submission scope |

Sections 9–15 are outside the agreed implementation scope. Their requirements are not represented as completed functionality.

---

## 15. Limitations

FinCore is an educational financial simulation.

- Transfers use simulated funds.
- No real bank accounts are connected.
- No real payment-provider settlement takes place.
- The platform is not intended for real banking operations.
- Production-grade financial compliance and deployment certification are outside this project's scope.

---

## 16. Future Improvements

Potential future development directions include:

- Integration with a payment-provider sandbox.
- Advanced transaction monitoring.
- Enhanced analytics and reporting.
- Additional automated integration capabilities.
- Production deployment and monitoring.
- Expanded financial workflow capabilities.

These are potential future improvements and are not claims of currently implemented functionality.

---

## 17. Important Notice

FinCore is developed for educational, demonstration, and portfolio purposes only.

No real funds, banking credentials, or actual payment transactions are involved.

The platform demonstrates financial application architecture and simulated transaction workflows. It is not a real banking or payment processing service.

---

## Developer

**Developed by:** Arnav

**GitHub:** https://github.com/arnav-1208

**Project Repository:** https://github.com/arnav-1208/-finecore

**Live Application:** https://finecore-tau.vercel.app

---

If you find this project useful, feel free to explore the repository and share your feedback.

**Thank you for visiting FinCore!**
