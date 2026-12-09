// Vite is the dev server and bundler. The React plugin lets us write JSX in .jsx files.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Listen on the local network, so other PCs on the same Wi-Fi can open the website
    host: true,
    port: 5173,
    // Requests to /api go to the Match Masala server (run with: npm run server)
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
});
