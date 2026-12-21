<div align="center">

<img src="public/images/izetlogo.png" alt="İzet Elektrik logo" width="140" />

# İzet Elektrik — Lighting Store

**A full-stack product catalog for a lighting and chandelier store, with a secure admin panel, headless CMS and cloud image storage.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-izetelektrik.com-C8860A?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.izetelektrik.com)
[![GitHub](https://img.shields.io/badge/Source-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Halil2005185/izetelektrik)

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router_7-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?style=flat-square&logo=express&logoColor=white)
![Strapi](https://img.shields.io/badge/Strapi_5-4945FF?style=flat-square&logo=strapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=flat-square&logo=cloudinary&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Live Demo](#-live-demo)
- [Screenshots](#-screenshots)
- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Reference](#-api-reference)
- [Security](#-security)
- [Author](#-author)

---

## 📖 Overview

**İzet Elektrik** is a production website for a lighting store in Türkiye. Customers browse a catalog of chandeliers, wall lights, floor lamps, table lamps, pendants and ceiling lights. The store owner manages the products from a private admin panel.

The project has three parts:

| Part | Role |
|---|---|
| **Frontend** (`/`) | React + Vite single-page app: the storefront and the admin panel |
| **Backend** (`/backend`) | Express API: admin login, JWT checks, image uploads to Cloudinary, and a secure proxy to Strapi |
| **CMS** (`/strapi`) | Strapi 5 headless CMS on PostgreSQL that stores products and categories |

---

## 🌐 Live Demo

<div align="center">

### 👉 [www.izetelektrik.com](https://www.izetelektrik.com) 👈

</div>

---

## 📸 Screenshots

<div align="center">

<img src="public/images/swp.png" alt="Home page hero banner" width="90%" />

<sub><b>Home page hero slider</b></sub>

<br /><br />

<table>
  <tr>
    <td align="center"><img src="public/images/products/klasik-kristal-avize.jpg" width="220" alt="Crystal chandelier" /><br /><sub>Kristal Avizeler</sub></td>
    <td align="center"><img src="public/images/products/uc-halkali-led-avize.jpg" width="220" alt="LED chandelier" /><br /><sub>LED Avizeler</sub></td>
    <td align="center"><img src="public/images/products/yaprak-vitray-masa-lambasi.jpg" width="220" alt="Stained glass table lamp" /><br /><sub>Masa Lambaları</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="public/images/products/kristal-kureli-galeri-avizesi.jpg" width="220" alt="Gallery chandelier" /><br /><sub>Galeri Boşluğu Avizeleri</sub></td>
    <td align="center"><img src="public/images/products/minimal-led-aplik.jpg" width="220" alt="Wall light" /><br /><sub>Aplikler</sub></td>
    <td align="center"><img src="public/images/products/uc-ayakli-retro-lambader.jpg" width="220" alt="Floor lamp" /><br /><sub>Lambaderler</sub></td>
  </tr>
</table>

📷 More screenshots: [imgur.com/a/xaXLfkO](https://imgur.com/a/xaXLfkO)

</div>

---

## ✨ Features

### 🛍️ Storefront
- **Product catalog** with 100+ products across 9 categories: Avizeler (Normal, LED, Kristal), Galeri Boşluğu Avize, Aplikler, Masa Lambaları, Tekli Sarkıtlar, Lambaderler, Plafonyerler
- **Nested routes** for chandelier sub-categories (`/avizeler/led-avizeler`, …)
- **Hero slider** with autoplay, progress bar and call-to-action links
- **Search** across all products (`/search?q=…`)
- **Favorites** list, saved in the browser with `localStorage`
- **Pagination** (20 products per page) with smooth scroll to the list
- **Campaigns** page, **custom 404** page and a **developer** page
- **Responsive design** for mobile, tablet and desktop
- **Custom design system** in Tailwind: gold brand palette, *Playfair Display* + *Inter* fonts, card shadows

### 🔐 Admin Panel
- **Login** checked against Strapi admin accounts, then a JWT is issued by the backend
- **Protected routes**: the admin pages redirect to login when there is no token
- **Full CRUD**: list, add, edit and delete products
- **Image upload** to Cloudinary (JPEG / PNG / WebP, max 20 MB)
- **Automatic image cleanup**: the old image is deleted from Cloudinary when a product is edited or deleted, and the new image is deleted if saving to Strapi fails
- **Validation**: product name, product code and image are required; duplicate product codes are checked
- **Axios interceptor** logs the admin out on any `401` response

---

## 🛠️ Tech Stack

### 🎨 Frontend
| Technology | Usage |
|---|---|
| **React 19** | UI components and state (hooks) |
| **Vite 7** | Dev server and production build |
| **React Router 7** | Client-side routing, nested and protected routes |
| **Tailwind CSS 3** + PostCSS + Autoprefixer | Styling and the custom theme |
| **Axios** | HTTP requests and interceptors |
| **React Icons** | Icons |
| **Vercel Analytics** | Visitor analytics |
| **ESLint 9** | Code linting (React Hooks and React Refresh rules) |

### ⚙️ Backend
| Technology | Usage |
|---|---|
| **Node.js** + **Express 5** | REST API (ES modules) |
| **JSON Web Token** | Admin authentication |
| **Helmet** | Secure HTTP headers |
| **express-rate-limit** | Rate limiting (general and admin-specific) |
| **CORS** | Only the frontend origin is allowed |
| **Multer** | Multipart file uploads in memory |
| **Cloudinary SDK** | Image hosting and deletion |
| **dotenv** + **cross-env** | Separate development / production config |

### 🗄️ CMS & Database
| Technology | Usage |
|---|---|
| **Strapi 5** | Headless CMS, content types and REST API |
| **PostgreSQL** | Production database |
| **SQLite** (better-sqlite3) | Local development database |

### ☁️ Deployment & Services
| Service | Usage |
|---|---|
| **Vercel** | Frontend hosting with SPA rewrites |
| **Cloudinary** | Product image storage and CDN |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    U["👤 Visitor / Admin<br/>(Browser)"] -->|HTTPS| F["⚛️ React + Vite<br/>Frontend (Vercel)"]
    F -->|"Public reads<br/>(products, categories)"| S["📦 Strapi 5 CMS"]
    F -->|"Admin actions<br/>Bearer JWT"| B["🟢 Express API<br/>Helmet · Rate limit · CORS"]
    B -->|"Server-side API token"| S
    B -->|"Upload / delete images"| C["☁️ Cloudinary"]
    S --> D[("🐘 PostgreSQL")]
```

The admin panel never sees the Strapi API token. All write operations go through the Express backend, which checks the admin's JWT first and then calls Strapi with a token kept on the server.

---

## 📁 Project Structure

```
izetelektrik/
├── src/                      # React frontend
│   ├── components/           # Header, Footer, Card, Pagination, Slider, ProtectedRoute…
│   ├── pages/                # Storefront pages + Admin/ panel pages
│   ├── data/                 # Product catalog data
│   ├── App.jsx               # Routes
│   └── main.jsx              # Entry point, Axios interceptor, Analytics
├── public/images/            # Logos, banners, product images
├── backend/                  # Express API
│   ├── index.js              # Server setup, security middleware
│   ├── middleware/           # verifyAdmin (JWT)
│   └── routes/adminProxy.js  # Login, upload, product CRUD
├── strapi/                   # Strapi 5 CMS
│   ├── config/               # Database, server, admin config
│   └── src/api/              # product & category content types
├── tailwind.config.js        # Custom theme
├── vite.config.js
└── vercel.json               # SPA rewrites
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 20 or later
- **npm**
- A **Cloudinary** account (for image uploads)
- **PostgreSQL** (optional locally: Strapi falls back to SQLite)

### 1. Clone the repository
```bash
git clone https://github.com/Halil2005185/izetelektrik.git
cd izetelektrik
```

### 2. Start the CMS (Strapi)
```bash
cd strapi
cp .env.example .env      # fill in the secrets
npm install
npm run develop           # http://localhost:1337/admin
```
Create an admin account, then create an **API token** in *Settings → API Tokens* for the backend.

### 3. Start the backend
```bash
cd backend
npm install
# create .env.development (see below)
npm run dev               # http://localhost:5000
```

### 4. Start the frontend
```bash
# from the project root
npm install
# create .env (see below)
npm run dev               # http://localhost:5173
```

### Available scripts (frontend)
| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

---

## 🔑 Environment Variables

**Frontend** — `.env`
```env
VITE_BACKEND_URL=http://localhost:5000
VITE_STRAPI_URL=http://localhost:1337
```

**Backend** — `backend/.env.development` / `backend/.env.production`
```env
PORT=5000
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your_jwt_secret
STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=your_strapi_api_token
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**Strapi** — `strapi/.env` (see [`strapi/.env.example`](strapi/.env.example)), plus for PostgreSQL:
```env
DATABASE_CLIENT=postgres
DATABASE_URL=postgres://user:password@host:5432/dbname
```

> The backend stops at startup if `JWT_SECRET`, `STRAPI_URL` or `STRAPI_API_TOKEN` is missing.

---

## 📡 API Reference

Base URL: `/api/admin`

| Method | Endpoint | Auth | Description |
|---|---|:---:|---|
| `POST` | `/login` | — | Checks the credentials with Strapi and returns a JWT |
| `POST` | `/upload` | 🔒 JWT | Uploads an image to Cloudinary and returns `url` and `public_id` |
| `POST` | `/products` | 🔒 JWT | Creates a product |
| `PUT` | `/products/:id` | 🔒 JWT | Updates a product and replaces the old image |
| `DELETE` | `/products/:id` | 🔒 JWT | Deletes a product and its image |

### Data model (Strapi)

| Content type | Fields |
|---|---|
| **Product** | `name`, `productCode`, `imageUrl`, `imagePublicId`, `isNew`, `isFavorite`, `categories` (relation) |
| **Category** | `name`, `slug` (UID) |

---

## 🛡️ Security

- 🔐 **JWT authentication** on every admin write route
- 🪖 **Helmet** for secure HTTP headers
- 🚦 **Rate limiting**: 500 requests / 15 min overall, 100 requests / 10 min on admin routes
- 🌍 **CORS** limited to the frontend's URL
- 🗝️ **Strapi API token kept on the server**, never sent to the browser
- 🖼️ **Upload filtering**: only image types, with a size limit
- ✅ **Startup checks** for required environment variables

---

## 👨‍💻 Author

<div align="center">

**Halil Ismail**

[![GitHub](https://img.shields.io/badge/GitHub-Halil2005185-181717?style=for-the-badge&logo=github)](https://github.com/Halil2005185)

⭐ If you like this project, please give it a star!

</div>
