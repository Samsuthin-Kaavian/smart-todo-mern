import { Router } from "express";
import * as todoController from "../controllers/todoController.js";

const router = Router();

// TODO(ST002): GET / -> list todos (todoController.list)
router.get("/", todoController.list);

// TODO(ST003): POST / -> create todo (todoController.create)
router.post("/", todoController.create);

export default router;
