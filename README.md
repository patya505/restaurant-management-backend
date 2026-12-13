# Food Ordering Backend

A REST API backend for a food ordering application built with
**Node.js**, **Express.js**, and **MongoDB**.

## Features

-   User registration and login
-   Password hashing with bcrypt
-   JWT-based authentication
-   Role-based authorization for admin-only operations
-   Food management APIs
-   Restaurant management APIs
-   Category management APIs
-   Place orders and retrieve order information
-   Admin order-status management
-   MongoDB database integration

## Tech Stack

-   Node.js
-   Express.js
-   MongoDB
-   Mongoose
-   JSON Web Token (JWT)
-   bcrypt
-   dotenv
-   CORS

## Getting Started

### 1. Clone the repository

``` bash
git clone <your-repository-url>
cd <your-project-folder>
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

``` env
PORT=8080
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own configuration.

### 4. Start the server

Use the start command configured in your `package.json`. For example:

``` bash
npm start
```

If your project does not have a start script, run the server entry file
directly, for example:

``` bash
node server.js
```

The API will run on the port configured in `.env` (8080 by default, if
configured as above).

## API Testing

You can test the API endpoints using **Postman**.

For protected routes, first log in and copy the JWT token from the
response. In Postman, select:

**Authorization → Bearer Token**

Paste the token there before sending the request.

Admin-only routes require a logged-in account with the admin role.

## Environment File Safety

-   Do not upload your real `.env` file.
-   Keep `.env` and `node_modules/` in `.gitignore`.
-   Commit `.env.example` with placeholder values only.
-   Never publish database credentials or JWT secrets.

## Project Status

This project is being developed as a learning project to practise
backend development, REST APIs, authentication, authorization, and
database operations.

## Author

**Prathmesh**
