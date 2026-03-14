import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import adminProxy from "./routes/adminProxy.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5175",
  }),
);

app.use(express.json());

app.use("/api/admin", adminProxy);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
