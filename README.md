# Node.js-KodeCamp-Task5

This repository contains the solution for KodeCamp Stage 5 Node.js task. The project demonstrates how to build a REST API using *NestJS* with a real *PostgreSQL* database, full CRUD operations, pagination, input validation, and interactive API documentation using Swagger.



## Task Included

### Products CRUD API with NestJS and PostgreSQL

A fully functional REST API that allows users to manage a list of products. The API is built using NestJS and stores product data in a real PostgreSQL database using TypeORM. It includes input validation, pagination, and auto-generated Swagger documentation.



## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Get a paginated list of products |
| GET | `/products/{id}` | Get a single product by id |
| POST | `/products` | Create a new product |
| PUT | `/products/{id}` | Update an existing product |
| DELETE | `/products/{id}` | Delete a product |


## Product Object Structure

Each product has the following fields:

```json
{
  "id": 1,
  "name": "Nike Air Force 1",
  "description": "Classic white sneakers",
  "cost": 129.99,
  "picture": [
    "https://example.com/pic1.jpg",
    "https://example.com/pic2.jpg"
  ],
  "createdAt": "2026-07-13T22:00:00.000Z",
  "updatedAt": "2026-07-13T22:00:00.000Z"
}
```

`createdAt` and `updatedAt` are set and managed **automatically by the database** — they are never sent by the client.



## Pagination

The GET /products endpoint supports pagination via query parameters:

```
GET /products?page=1&limit=10
```

Response:

```json
{
  "data": [ ...array of products... ],
  "total": 50,
  "page": 1,
  "limit": 10,
  "totalPages": 5
}
```



## Technologies Used

* TypeScript
* Node.js
* NestJS
* PostgreSQL
* TypeORM
* class-validator
* class-transformer
* Swagger (OpenAPI)
* Git & GitHub



## How to Run the Project

1. Clone the repository

```bash
git clone ithub.com/gracequaye1/Node.js-Kodecamp-Task5.git
```

2. Navigate into the project folder

```bash
cd nestjs-products-api
```

3. Install dependencies

```bash
npm install
```

4. Create a PostgreSQL database called `products_db`

5. Start the development server

```bash
npm run start:dev
```

6. Open the Swagger docs

```
http://localhost:3000/api
```



## Learning Outcomes

Through this project, I learned how to:

* Connect a NestJS application to a real PostgreSQL database
* Use TypeORM to create and manage database tables automatically
* Implement pagination on a GET endpoint
* Use auto-managed timestamps with @CreateDateColumn and @UpdateDateColumn
* Store arrays of strings in a PostgreSQL column
* Validate incoming data using DTOs and class-validator
* Auto-generate API documentation with Swagger



## Author

Grace Okailey Quaye

