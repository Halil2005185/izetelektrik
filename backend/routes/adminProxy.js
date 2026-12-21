/* eslint-env node */
import express from "express";
import axios from "axios";
import multer from "multer";
import verifyAdmin from "../middleware/verifyAdmin.js";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";

const router = express.Router();

// ✅ إعداد Multer
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Sadece resim dosyaları kabul edilir"));
    }
  },
});

// ✅ دالة الرفع لـ Cloudinary
const uploadToCloudinary = async (buffer, folder) => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  const base64 = buffer.toString("base64");
  const dataUri = `data:image/jpeg;base64,${base64}`;

  const result = await cloudinary.uploader.upload(dataUri, {
    folder: folder || "products",
  });

  return result;
};

// ✅ Upload image
router.post(
  "/upload",
  verifyAdmin,
  upload.single("files"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "لم يتم إرسال صورة" });
      }

      const result = await uploadToCloudinary(req.file.buffer, "products");

      res.json({
        url: result.secure_url,
        public_id: result.public_id,
      });
    } catch (err) {
      console.log("❌ UPLOAD ERROR:", err.message);
      res.status(500).json({ error: err.message });
    }
  },
);

// ✅ Add product
router.post("/products", verifyAdmin, async (req, res) => {
  const STRAPI_URL = process.env.STRAPI_URL;
  const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;
  try {
    if (!req.body?.data?.name) {
      return res.status(400).json({ error: "Ürün adı zorunludur" });
    }
    if (!req.body?.data?.productCode) {
      return res.status(400).json({ error: "Ürün kodu zorunludur" });
    }
    if (!req.body?.data?.imageUrl) {
      return res.status(400).json({ error: "Ürün resmi zorunludur" });
    }

    const response = await axios.post(`${STRAPI_URL}/api/products`, req.body, {
      headers: { Authorization: `Bearer ${STRAPI_API_TOKEN}` },
    });

    res.json(response.data);
  } catch (err) {
    console.log("❌ PRODUCTS ERROR:", err.response?.data || err.message);
    // لو Strapi فشل احذف الصورة من Cloudinary
    const publicId = req.body?.data?.imagePublicId;
    if (publicId) {
      await cloudinary.uploader.destroy(publicId);
    }
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

// ✅ Edit product
router.put("/products/:id", verifyAdmin, async (req, res) => {
  const STRAPI_URL = process.env.STRAPI_URL;
  const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  let uploadedPublicId = null; // صورة جديدة رُفعت لهذا التعديل فقط

  try {
    if (!req.body?.data?.name) {
      return res.status(400).json({ error: "Ürün adı zorunludur" });
    }
    if (!req.body?.data?.productCode) {
      return res.status(400).json({ error: "Ürün kodu zorunludur" });
    }

    // احصل على الصورة القديمة
    const oldProduct = await axios.get(
      `${STRAPI_URL}/api/products/${req.params.id}?populate=*`,
      { headers: { Authorization: `Bearer ${STRAPI_API_TOKEN}` } },
    );

    const oldPublicId = oldProduct.data?.data?.imagePublicId;
    const newPublicId = req.body?.data?.imagePublicId;
    if (newPublicId && newPublicId !== oldPublicId) uploadedPublicId = newPublicId;

    const response = await axios.put(
      `${STRAPI_URL}/api/products/${req.params.id}`,
      req.body,
      { headers: { Authorization: `Bearer ${STRAPI_API_TOKEN}` } },
    );

    // احذف الصورة القديمة بعد نجاح الحفظ فقط
    if (oldPublicId && oldPublicId !== newPublicId) {
      try {
        await cloudinary.uploader.destroy(oldPublicId);
      } catch (cloudErr) {
        console.log("Cloudinary cleanup error:", cloudErr.message);
      }
    }

    res.json(response.data);
  } catch (err) {
    console.log("❌ EDIT ERROR:", err.response?.data || err.message);
    // لو Strapi فشل احذف الصورة الجديدة من Cloudinary
    if (uploadedPublicId) {
      await cloudinary.uploader.destroy(uploadedPublicId);
    }
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

// ✅ Login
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

// ✅ Delete product
router.delete("/products/:id", verifyAdmin, async (req, res) => {
  const STRAPI_URL = process.env.STRAPI_URL;
  const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  try {
    // احصل على بيانات المنتج
    const product = await axios.get(
      `${STRAPI_URL}/api/products/${req.params.id}?populate=*`,
      { headers: { Authorization: `Bearer ${STRAPI_API_TOKEN}` } },
    );

    // احذف الصورة من Cloudinary
    const publicId = product.data?.data?.imagePublicId;
    if (publicId) {
      await cloudinary.uploader.destroy(publicId);
    }

    const response = await axios.delete(
      `${STRAPI_URL}/api/products/${req.params.id}`,
      { headers: { Authorization: `Bearer ${STRAPI_API_TOKEN}` } },
    );

    res.json(response.data);
  } catch (err) {
    console.log("❌ DELETE ERROR:", err.response?.data || err.message);
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

export default router;
