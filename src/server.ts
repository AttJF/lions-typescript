
import express from "express";
import { loggerMiddleware } from "./middleware/logger.middleware.js";
import type { IUser } from "./model/user.model.js";
import { UserService } from "./service/user.service.js";

const PORT = process.env.PORT || 3000;
const app = express();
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

app.use(express.json());
app.use(loggerMiddleware);

app.get("/users", (_req, res) => {
  return res.json(userService.getAll());
});

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  const user = userService.getById(id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.json(user);
});

app.post("/users", (req, res) => {
  const body: unknown = req.body;

  if (!isUser(body)) {
    return res.status(400).json({ message: "Invalid user data" });
  }

  const newUser = userService.create(body);

  if(newUser === undefined){
    return res.status(400).json({ message: `User with id ${body.id} already exists` });
  }

  return res.status(201).json(newUser);
});

app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  const wasDeleted = userService.delete(id);

  if (!wasDeleted) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.status(204).send();
});

app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  const body: unknown = req.body;

  if (!isUserUpdate(body)) {
    return res.status(400).json({ message: "Invalid user data" });
  }

  const updatedUser = userService.update(id, body);

  if (!updatedUser) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.json(updatedUser);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
