import express from "express";
import cors from "cors";
import { json } from "express";
import todoRoutes from "./routes/todoRoutes.js";

const app = express();
app.use(cors());
app.use(json());

// TODO(ST002, ST003): mount /api/todos routes.
app.use("/api/todos", todoRoutes);

// TODO: global error handler
export default app;
