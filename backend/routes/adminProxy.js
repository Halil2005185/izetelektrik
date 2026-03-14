import express from "express";
import axios from "axios";

const router = express.Router();

const STRAPI_URL = process.env.STRAPI_URL;
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

// Upload image
router.post("/upload", async (req, res) => {
  try {
    const response = await axios.post(`${STRAPI_URL}/api/upload`, req.body, {
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        "Content-Type": req.headers["content-type"],
      },
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add product
router.post("/products", async (req, res) => {
  try {
    const response = await axios.post(`${STRAPI_URL}/api/products`, req.body, {
      headers: { Authorization: `Bearer ${STRAPI_API_TOKEN}` },
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Edit product
router.put("/products/:id", async (req, res) => {
  try {
    const response = await axios.put(
      `${STRAPI_URL}/api/products/${req.params.id}`,
      req.body,
      {
        headers: { Authorization: `Bearer ${STRAPI_API_TOKEN}` },
      },
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete product
router.delete("/products/:id", async (req, res) => {
  try {
    const response = await axios.delete(
      `${STRAPI_URL}/api/products/${req.params.id}`,
      {
        headers: { Authorization: `Bearer ${STRAPI_API_TOKEN}` },
      },
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
