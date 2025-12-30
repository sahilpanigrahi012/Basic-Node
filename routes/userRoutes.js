import express from "express";
import {
  createUser,
  getUsers,
  updateUser
} from "../controllers/userController.js";

const router = express.Router();

router.post("/users", createUser);
router.get("/users", getUsers);
router.put("/users/:id", updateUser);

export default router;
