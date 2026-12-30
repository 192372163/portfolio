import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/",
  plugins: [react()],
  server: { host: "0.0.0.0" },
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/node_modules/three/")) return "vendor-three";
          if (id.includes("/node_modules/@react-three/") || id.includes("/node_modules/three-stdlib/")) return "vendor-r3f";
          if (id.includes("/node_modules/framer-motion/")) return "vendor-motion";
          if (id.includes("/node_modules/gsap/")) return "vendor-gsap";
          if (id.includes("/node_modules/lucide-react/")) return "vendor-icons";
        },
      },
    },
  },
});
