import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// For GitHub Pages project sites set base to "/<repo-name>/" (see README).
export default defineConfig({ plugins: [react()], base: "./" });
