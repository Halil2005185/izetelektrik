import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react' // ✅

import './index.css'
import axios from 'axios'

import App from './App.jsx'
import ScrollToTop from './components/ScrollToTop/scrollToTop.jsx'

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("adminToken");
      window.location.href = "/admin/adminLogin";
    }
    return Promise.reject(error);
  }
);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <ScrollToTop />
      <Analytics /> 
    </BrowserRouter>
  </StrictMode>,
)
