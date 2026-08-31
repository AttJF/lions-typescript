
import express from "express";
import { AppError } from "./error/app-error.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import { loggerMiddleware } from "./middleware/logger.middleware.js";
import type { IProduct } from "./model/product.model.js";
import type { IUser } from "./model/user.model.js";
import { ProductService } from "./service/product.service.js";
import { UserService } from "./service/user.service.js";

const PORT = process.env.PORT || 3000;
const app = express();
const productService = new ProductService();
const userService = new UserService();

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isUser(value: unknown): value is IUser {
  if (!isObject(value)) {
    return false;
  }

  return (
    typeof value.id === "number" &&
    typeof value.name === "string" &&
    typeof value.email === "string" &&
    typeof value.isActive === "boolean"
  );
}

function isUserUpdate(value: unknown): value is Partial<IUser> {
  if (!isObject(value)) {
    return false;
  }

  return (
    (value.id === undefined || typeof value.id === "number") &&
    (value.name === undefined || typeof value.name === "string") &&
    (value.email === undefined || typeof value.email === "string") &&
    (value.isActive === undefined || typeof value.isActive === "boolean")
  );
}

function isProduct(value: unknown): value is IProduct {
  if (!isObject(value)) {
    return false;
  }

  return (
    typeof value.id === "number" &&
    Number.isFinite(value.id) &&
    typeof value.name === "string" &&
    typeof value.price === "number" &&
    Number.isFinite(value.price)
  );
}

function isProductUpdate(value: unknown): value is Partial<IProduct> {
  if (!isObject(value)) {
    return false;
  }

  return (
    (value.id === undefined ||
      (typeof value.id === "number" && Number.isFinite(value.id))) &&
    (value.name === undefined || typeof value.name === "string") &&
    (value.price === undefined ||
      (typeof value.price === "number" && Number.isFinite(value.price)))
  );
}

app.use(express.json());
app.use(loggerMiddleware);

app.get("/users", (_req, res) => {
  return res.json(userService.getAll());
});

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    throw new AppError("Invalid user ID", 400);
  }

  const user = userService.getById(id);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return res.json(user);
});

app.post("/users", (req, res) => {
  const body: unknown = req.body;

  if (!isUser(body)) {
    throw new AppError("Invalid user data", 400);
  }

  const newUser = userService.create(body);

  return res.status(201).json(newUser);
});

app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    throw new AppError("Invalid user ID", 400);
  }

  const wasDeleted = userService.delete(id);

  if (!wasDeleted) {
    throw new AppError("User not found", 404);
  }

  return res.status(204).send();
});

app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    throw new AppError("Invalid user ID", 400);
  }

  const body: unknown = req.body;

  if (!isUserUpdate(body)) {
    throw new AppError("Invalid user data", 400);
  }

  const updatedUser = userService.update(id, body);

  if (!updatedUser) {
    throw new AppError("User not found", 404);
  }

  return res.json(updatedUser);
});

app.get("/products", (_req, res) => {
  return res.json(productService.getAll());
});

app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isFinite(id)) {
    throw new AppError("Invalid product ID", 400);
  }

  const product = productService.getById(id);

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  return res.json(product);
});

app.post("/products", (req, res) => {
  const body: unknown = req.body;

  if (!isProduct(body)) {
    throw new AppError("Invalid product data", 400);
  }

  if (body.name.trim().length < 3) {
    throw new AppError("Product name must have at least 3 characters", 400);
  }

  if (body.price < 0) {
    throw new AppError("Product price cannot be negative", 400);
  }

  const newProduct = productService.create(body);

  return res.status(201).json(newProduct);
});

app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isFinite(id)) {
    throw new AppError("Invalid product ID", 400);
  }

  const body: unknown = req.body;

  if (!isProductUpdate(body)) {
    throw new AppError("Invalid product data", 400);
  }

  if (body.name !== undefined && body.name.trim().length < 3) {
    throw new AppError("Product name must have at least 3 characters", 400);
  }

  if (body.price !== undefined && body.price < 0) {
    throw new AppError("Product price cannot be negative", 400);
  }

  const updatedProduct = productService.update(id, body);

  if (!updatedProduct) {
    throw new AppError("Product not found", 404);
  }

  return res.json(updatedProduct);
});

app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isFinite(id)) {
    throw new AppError("Invalid product ID", 400);
  }

  const wasDeleted = productService.delete(id);

  if (!wasDeleted) {
    throw new AppError("Product not found", 404);
  }

  return res.status(204).send();
});

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
