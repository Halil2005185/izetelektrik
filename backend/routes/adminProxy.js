/* eslint-env node */
import express from "express";
import axios from "axios";
import multer from "multer";
import verifyAdmin from "../middleware/verifyAdmin.js";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";
import { Readable } from "stream";
const router = express.Router();
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;
const STRAPI_URL = process.env.STRAPI_URL;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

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

const uploadToCloudinary = (buffer, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      },
    );
    const readable = new Readable();
    readable.push(buffer);
    readable.push(null);
    readable.pipe(stream);
  });
};

// Route
router.post(
  "/upload",
  verifyAdmin,
  upload.single("files"),
  async (req, res) => {
    try {
      // تحقق من وجود صورة
      if (!req.file) {
        return res.status(400).json({ error: "لم يتم إرسال صورة" });
      }

      // ارفع الصورة لـ Cloudinary مباشرة ✅
      const result = await uploadToCloudinary(req.file.buffer, "my-project");

      res.json({
        url: result.secure_url,
        public_id: result.public_id,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
);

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

    const response = await axios.post(`${STRAPI_URL}/api/products`, req.body, {
      headers: { Authorization: `Bearer ${STRAPI_API_TOKEN}` },
    });

    res.json(response.data);
  } catch (err) {
    //if something went wrong delete the image form cloudinary
    const publicId = req.body?.data?.image?.public_id;
    if (publicId) {
      await cloudinary.uploader.destroy(publicId);
    }
    res.status(500).json({ error: err.message });
  }
});

// Edit product
router.put("/products/:id", verifyAdmin, async (req, res) => {
  try {
    if (!req.body?.data?.name) {
      return res.status(400).json({ error: "Ürün adı zorunludur" });
    }
    if (!req.body?.data?.productCode) {
      return res.status(400).json({ error: "Ürün kodu zorunludur" });
    }

    const oldProduct = await axios.get(
      `${STRAPI_URL}/api/products/${req.params.id}?populate=*`,
      { headers: { Authorization: `Bearer ${STRAPI_API_TOKEN}` } },
    );

    const oldPublicId = oldProduct.data?.data?.attributes?.image?.public_id;
    const newPublicId = req.body?.data?.image?.public_id;
    const imageChanged = oldPublicId && oldPublicId !== newPublicId;

    if (imageChanged) {
      await cloudinary.uploader.destroy(oldPublicId);
    }

    const response = await axios.put(
      `${STRAPI_URL}/api/products/${req.params.id}`,
      req.body,
      { headers: { Authorization: `Bearer ${STRAPI_API_TOKEN}` } },
    );

    res.json(response.data);
  } catch (err) {
    const newPublicId = req.body?.data?.image?.public_id;
    if (newPublicId) {
      await cloudinary.uploader.destroy(newPublicId);
    }
    res.status(500).json({ error: err.message });
  }
});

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

// Delete product
router.delete("/products/:id", verifyAdmin, async (req, res) => {
  try {
    //get the products data
    const product = await axios.get(
      `${STRAPI_URL}/api/products/${req.params.id}?populate=*`,
      { headers: { Authorization: `Bearer ${STRAPI_API_TOKEN}` } },
    );

    //delete the image from the cloudinary
    const publicId = product.data?.data?.attributes?.image?.public_id;
    if (publicId) {
      await cloudinary.uploader.destroy(publicId);
    }

    //delete the product from strapi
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
