import express from "express";
import {
  getAllUsers,
  getUserById,
  addNewUser,
  deleteUser,
  updateUserById,
} from "../controllers/user.js";
export const router = express.Router();

//* routes for hybrid -- /api/...
// get all
router.get("/", getAllUsers);

// get single

router.get("/:id", getUserById);

// post

router.post("/", addNewUser);

// delete
router.delete("/:id", deleteUser);

// Patch

router.patch("/:id", updateUserById);
