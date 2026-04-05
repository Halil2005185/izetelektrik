import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ["izetelektrik-production-2557.up.railway.app", "localhost"],
  },
});
