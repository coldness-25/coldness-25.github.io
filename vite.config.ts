import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// coldness-25.github.io is a user site, so it is served from the domain root.
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
  server: { port: Number(process.env.PORT) || 5173 },
});
