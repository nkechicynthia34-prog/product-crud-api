const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: allows the API to read JSON request bodies.
app.use(express.json());

// In-memory storage. Products reset when the server restarts.
let products = [];
let nextId = 1;

// CREATE: Add a new product.
app.post("/products", (req, res) => {
  const { name, price, description = "" } = req.body;

  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ message: "Product name is required." });
  }

  if (price === undefined || typeof price !== "number" || price < 0) {
    return res.status(400).json({
      message: "Price must be a number greater than or equal to 0."
    });
  }

  const product = {
    id: nextId++,
    name: name.trim(),
    price,
    description: typeof description === "string" ? description.trim() : ""
  };

  products.push(product);
  return res.status(201).json({
    message: "Product created successfully.",
    product
  });
});

// READ: Get all products.
app.get("/products", (req, res) => {
  return res.status(200).json({
    count: products.length,
    products
  });
});

// READ: Get one product by ID.
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: "A valid product ID is required." });
  }

  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  return res.status(200).json({ product });
});

// UPDATE: Update a product by ID.
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: "A valid product ID is required." });
  }

  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  const { name, price, description } = req.body;

  if (name !== undefined && (typeof name !== "string" || name.trim() === "")) {
    return res.status(400).json({ message: "Product name must be a non-empty string." });
  }

  if (price !== undefined && (typeof price !== "number" || price < 0)) {
    return res.status(400).json({
      message: "Price must be a number greater than or equal to 0."
    });
  }

  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({ message: "Description must be a string." });
  }

  if (name !== undefined) product.name = name.trim();
  if (price !== undefined) product.price = price;
  if (description !== undefined) product.description = description.trim();

  return res.status(200).json({
    message: "Product updated successfully.",
    product
  });
});

// DELETE: Delete a product by ID.
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: "A valid product ID is required." });
  }

  const productIndex = products.findIndex((item) => item.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found." });
  }

  const deletedProduct = products.splice(productIndex, 1)[0];

  return res.status(200).json({
    message: "Product deleted successfully.",
    product: deletedProduct
  });
});

// Handle invalid JSON and other unexpected errors.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body." });
  }

  console.error(err);
  return res.status(500).json({ message: "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Product CRUD API is running on port ${PORT}`);
});
