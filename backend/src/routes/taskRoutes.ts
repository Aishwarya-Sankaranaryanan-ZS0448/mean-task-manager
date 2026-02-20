import express from "express";
import { createTask, getTasks, deleteTask, updateTask } from "../controllers/taskController";

const router = express.Router();

router.post("/", createTask);
router.get("/", getTasks);
router.delete("/:id", deleteTask);
router.patch("/:id", updateTask);
export default router;