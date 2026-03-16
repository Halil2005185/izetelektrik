/* eslint-env node */
import express from "express";
import axios from "axios";
import multer from "multer";
import FormData from "form-data";
import verifyAdmin from "../middleware/verifyAdmin.js";
import jwt from "jsonwebtoken";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 }, // 20MB
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Sadece resim dosyaları kabul edilir"));
    }
  },
});
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;
const STRAPI_URL = process.env.STRAPI_URL;

// Login
router.post("/login", async (req, res) => {
  try {
    const strapiRes = await axios.post(
      `${process.env.STRAPI_URL}/admin/login`,
      req.body,
    );

    if (!strapiRes.data?.data?.token) {
      return res.status(401).json({ error: "E-posta veya şifre hatalı" });
    }

    const ourToken = jwt.sign(
      { email: req.body.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );
    res.json({ token: ourToken });
  } catch (err) {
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
      const formData = new FormData();
      formData.append("files", req.file.buffer, req.file.originalname);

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
      res.json(response.data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
);

// Add product
router.post("/products", verifyAdmin, async (req, res) => {
  try {
    if (!req.body?.data?.name) {
      return res.status(400).json({ error: "Ürün adı zorunludur" });
    }
    if (!req.body?.data?.productCode) {
      return res.status(400).json({ error: "Ürün kodu zorunludur" });
    }
    if (!req.body?.data?.image?.length) {
      return res.status(400).json({ error: "Ürün resmi zorunludur" });
    }

    const response = await axios.post(
      `${process.env.STRAPI_URL}/api/products`,
      req.body,
      {
        headers: { Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}` },
      },
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Edit product
router.put("/products/:id", verifyAdmin, async (req, res) => {
    try {
        if (!req.body?.data?.name) {
            return res.status(400).json({ error: "Ürün adı zorunludur" })
        }
        if (!req.body?.data?.productCode) {
            return res.status(400).json({ error: "Ürün kodu zorunludur" })
        }

        const response = await axios.put(
            `${process.env.STRAPI_URL}/api/products/${req.params.id}`,
            req.body,
            { headers: { Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}` } }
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
