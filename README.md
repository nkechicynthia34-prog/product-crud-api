# Product CRUD API

A REST API for managing products, built with **Node.js** and **Express.js**. It uses an in-memory JavaScript array for storage, as required by the assignment.

## Features

- Create a product
- Get a product by ID
- Get all products
- Update a product
- Delete a product
- Basic input validation and error handling

## Requirements

- Node.js
- npm

## Installation and running

1. Clone or download this repository.
2. Open a terminal in the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

The API runs on `http://localhost:3000` by default. The hosting platform may provide a different port through the `PORT` environment variable.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/products` | Create a product |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get one product by ID |
| PUT | `/products/:id` | Update a product by ID |
| DELETE | `/products/:id` | Delete a product by ID |

## Example request: create a product

Send a `POST` request to `/products` with a JSON body:

```json
{
  "name": "Notebook",
  "price": 1500,
  "description": "A ruled notebook"
}
```

## Example update request

Send a `PUT` request to `/products/1`:

```json
{
  "name": "Updated Notebook",
  "price": 1800,
  "description": "A larger ruled notebook"
}
```

## Example responses

A successful creation returns HTTP status `201 Created`.

A successful read or update returns HTTP status `200 OK`.

Invalid input returns HTTP status `400 Bad Request`.

A product that does not exist returns HTTP status `404 Not Found`.

## Storage note

Products are stored in an in-memory array. This means all products are cleared whenever the server stops or restarts. This is intentional for this assignment.

## Author

Created as a learning project for a Product CRUD API assignment.
