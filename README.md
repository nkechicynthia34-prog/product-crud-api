# Product CRUD API

A REST API for managing products, built with **Node.js** and **Express.js**. It uses an in-memory JavaScript array for storage, as required by the assignment.

## Features

- Create, read, update and delete products
-Starts with one sample product (Rice, id 1)
-Automatic numeric IDs
-Checks that names and prices are valid
-Logs every request in the terminal
-A root route (/) that confirms the API is running

## GETTING STARTED 
You need Node.js 18 or newer.
- npm install 
- npm start

The server runs on `http://localhost:3000` open it in a browser to see"API is running"

## API endpoints

| Method | Endpoint | Description |Request body|
|Get|/|Check that API is running|none|
| POST | `/products` | Create a product |{"name":"beans","price":4000}
| GET | `/products` | Get all products |none|
| GET | `/products/:id` | Get one product|none|
| PUT | `/products/:id` | Update a product|{"price":8000}|
| DELETE | `/products/:id` | Delete a product|none|

## TESTING WITH POWER SHELL

keep the server running and open a second terminal.The first product you create gets id 2, because Rice already has id 1.

Invoke-RestMethod -Method Post -Uri http://localhost:3000/products -ContentType "application/json" -Body '{"name":"Beans","price":3000}'
Invoke-RestMethod -Uri http://localhost:3000/products
Invoke-RestMethod -Uri http://localhost:3000/products/2
Invoke-RestMethod -Method Put -Uri http://localhost:3000/products/2 -ContentType "application/json" -Body '{"price":3500}'
Invoke-RestMethod -Method Delete -Uri http://localhost:3000/products/2

