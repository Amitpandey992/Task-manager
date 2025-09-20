import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { dbConnection } from "./models/index.js";
import authRoutes from "./routes/auth.route.js";
import taskRoutes from "./routes/tasks.route.js";
import userRoutes from "./routes/users.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);


app.get("/api/health", (req, res) => {
    res.json({ message: "Server is running" });
});

dbConnection();
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
