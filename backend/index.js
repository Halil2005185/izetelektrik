/* eslint-env node */
import dotenv from "dotenv";
dotenv.config();
if (!process.env.JWT_SECRET) {
  console.error("❌ JWT_SECRET is missing from .env!");
  process.exit(1);
}

if (!process.env.STRAPI_API_TOKEN) {
  console.error("❌ STRAPI_API_TOKEN is missing from .env!");
  process.exit(1);
}

if (!process.env.STRAPI_URL) {
  console.error("❌ STRAPI_URL is missing from .env!");
  process.exit(1);
}

console.log("JWT_SECRET exists:", !!process.env.JWT_SECRET);
console.log("STRAPI_URL:", process.env.STRAPI_URL);
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import adminProxy from "./routes/adminProxy.js";

const app = express();

// Security
app.use(helmet());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
app.use(limiter);

const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
});
app.use("/api/admin", adminLimiter);

app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL, // https://www.izetelektrik.com
      "http://localhost:5173", // ✅ للتطوير
      "http://localhost:3000", // ✅ احتياطي
    ],
    credentials: true,
  }),
);

app.use(express.json());

app.use("/api/admin", adminProxy);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
