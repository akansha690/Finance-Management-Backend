
# Finance data Processing and Access logic control

## Project Description

```
A financial dashboard backend for multiple users interacting with shared financial data. It supports manual entry of financial records, role-based access control, and dynamic analytics/summary endpoints that serve a frontend dashboard.

```

## Tech Stack 

```
 Runtime             Node.js
 Framework           Express
 Database            MySQL
 ORM                 sequelize
 Authentication      JWT
 Validation          Zod

```

## Folder structure

```
src/
├── controllers/       # Route handlers — receives request, sends response
├── services/          # Business logic — all database queries live here
├── routes/            # Express routers — defines all API endpoints
├── middleware/        # Auth, role checking, error handling
├── validators/        # Zod schemas for request validation
├── utils/             # Helper functions, response and error formatter
└── app.js             # Express app entry point

sequelize/
├── (later)
.env                   # Environment variables (never commit this)


```

## Setup Instructions

```
Prerequisites:

Node.js 
MySQL installed and running
npm
```

## Steps

### 1. Clone the project

```
https://github.com/akansha690/Finance-Management-Backend.git
```

### 2. Move in to the folder structure
```
cd Finance Management Backend
```

### 3. Install npm dependencies
```
npm i
```
 
### 4. Create a new .env file in the root directory and add the PORT env variable
```
PORT=5000
```

### 5. Run database migrations
```

```
### 6. Seed the database with dummy data
```
npm run seed
```

### 7. Start the express server
```
npm run dev
```

-- Server will run at http://localhost:PORT


### steps:

1. express server
2. dotenv configure
3. logger using winston
4. DB design

### Assumptions while designing Database

#### Entities

```
users
roles
permissions
role_permissions
accounts
categories
transactions
audit_logs
```

#### Relationships

```
Assumption: Each user is assigned with one role only.
Role (1)            ────     (Many) Users

Roles (Many)        ────     (Many) Permissions  [via role_permissions]

User (1)            ────     (Many) Transactions

Account (1)         ────     (Many) Transactions

Category (1)        ────     (Many) Transactions

User (1)            ────     (Many) Audit Logs

Transaction (1)     ────     (Many) Audit Logs

```


