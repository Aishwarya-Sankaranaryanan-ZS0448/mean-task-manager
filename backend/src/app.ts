import express from "express";
import cors from "cors";
import taskRoutes from "./routes/taskRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("MEAN Task Manager API Running 🚀");
});
app.use("/api/tasks", taskRoutes);
export default app;