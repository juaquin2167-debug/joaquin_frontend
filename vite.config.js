import { defineConfig } from "vite";

export default defineConfig({
  server: {
    host: true,                    // Permite acceso desde otros dispositivos
    port: 5173,
    allowedHosts: true,            // Importante para ngrok
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8000",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
  preview: {
    host: true,
    port: 4173,
  },
});