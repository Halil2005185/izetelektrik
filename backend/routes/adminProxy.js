import express from "express";
import axios from "axios";
import multer from "multer";
import FormData from "form-data";
import verifyAdmin from "../middleware/verifyAdmin.js";
import jwt from "jsonwebtoken";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;
    const STRAPI_URL = process.env.STRAPI_URL;

// Login
router.post("/login", async (req, res) => {
  try {
    const STRAPI_URL = process.env.STRAPI_URL;

    console.log("Body received:", req.body);
    console.log("Strapi URL:", STRAPI_URL);
    const strapiRes = await axios.post(`${STRAPI_URL}/admin/login`, req.body);
    console.log("Strapi response:", strapiRes.data);

    const ourToken = jwt.sign(
      { email: req.body.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );
    res.json({ token: ourToken });
  } catch (err) {
    console.log(err);
    res.status(401).json({ error: "E-posta veya şifre hatalı" });
  }
});
// Upload image
router.post(
  "/upload",
  verifyAdmin,
  upload.single("files"),
  async (req, res) => {
    try {
      console.log("File received:", req.file);
      const formData = new FormData();
      formData.append("files", req.file.buffer, req.file.originalname);

      console.log("Sending to Strapi..."); // ← أضف هذا
      const response = await axios.post(
        `${process.env.STRAPI_URL}/api/upload`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
            ...formData.getHeaders(),
          },
        },
      );
      console.log("Strapi response:", response.data); // ← أضف هذا
      res.json(response.data);
    } catch (err) {
      console.log("Upload error:", err.response?.data || err.message); // ← أضف هذا
      res.status(500).json({ error: err.message });
    }
  },
);
// Add product
router.post("/products", verifyAdmin, async (req, res) => {
  try {
    console.log("Product data:", req.body); // ← أضف هذا
    const response = await axios.post(
      `${process.env.STRAPI_URL}/api/products`,
      req.body,
      {
        headers: { Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}` },
      },
    );
    res.json(response.data);
  } catch (err) {
    console.log("Product error:", err.response?.data || err.message); // ← أضف هذا
    res.status(500).json({ error: err.message });
  }
});

// Edit product
router.put("/products/:id", verifyAdmin, async (req, res) => {
  try {
    const response = await axios.put(
      `${STRAPI_URL}/api/products/${req.params.id}`,
      req.body,
      { headers: { Authorization: `Bearer ${STRAPI_API_TOKEN}` } },
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete product
router.delete("/products/:id", verifyAdmin, async (req, res) => {
  try {
    const response = await axios.delete(
      `${STRAPI_URL}/api/products/${req.params.id}`,
      { headers: { Authorization: `Bearer ${STRAPI_API_TOKEN}` } },
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
